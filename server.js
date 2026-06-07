import { createServer } from "node:http";
import { cp, mkdir, readdir, readFile, rm, unlink, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const root = fileURLToPath(new URL(".", import.meta.url));
const execFileAsync = promisify(execFile);
const pythonPath = "/Users/bubitechh/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3";

async function loadEnv() {
  const envPath = join(root, ".env");
  if (!existsSync(envPath)) return;
  const content = await readFile(envPath, "utf8");
  content.split(/\r?\n/).forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) return;
    const separatorIndex = trimmed.indexOf("=");
    if (separatorIndex === -1) return;
    const key = trimmed.slice(0, separatorIndex).trim();
    const rawValue = trimmed.slice(separatorIndex + 1).trim();
    const value = rawValue.replace(/^["']|["']$/g, "");
    if (key && process.env[key] === undefined) {
      process.env[key] = value;
    }
  });
}

await loadEnv();

const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || "127.0.0.1";
const publicBaseUrl = String(process.env.PUBLIC_BASE_URL || "").replace(/\/+$/, "");
const visitorDataPath = join(root, "data", "visitors.json");
let visitorSaveTimer = null;
const visitorState = {
  total: 0,
  sessions: new Map(),
  recent: []
};

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml"
};

function sendJson(response, status, payload) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS"
  });
  response.end(JSON.stringify(payload, null, 2));
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function stripTags(value) {
  return String(value || "").replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function getTagAttribute(tag, name) {
  const match = String(tag || "").match(new RegExp(`${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"));
  return match ? (match[2] || match[3] || match[4] || "").trim() : "";
}

function uniqueItems(items) {
  return [...new Set(items.filter(Boolean))];
}

async function readRequestJson(request) {
  let body = "";
  for await (const chunk of request) {
    body += chunk;
    if (body.length > 8_000_000) {
      throw new Error("İstek gövdesi çok büyük.");
    }
  }
  return body ? JSON.parse(body) : {};
}

function envStatus() {
  return {
    trendyol: Boolean(process.env.TRENDYOL_SUPPLIER_ID && process.env.TRENDYOL_API_KEY && process.env.TRENDYOL_API_SECRET),
    hepsiburada: Boolean(process.env.HEPSIBURADA_MERCHANT_ID && process.env.HEPSIBURADA_SERVICE_KEY),
    n11: Boolean(process.env.N11_APP_KEY && process.env.N11_APP_SECRET)
  };
}

async function readJson(path) {
  const content = await readFile(join(root, path), "utf8");
  return JSON.parse(content);
}

async function loadVisitorState() {
  if (!existsSync(visitorDataPath)) return;
  try {
    const data = JSON.parse(await readFile(visitorDataPath, "utf8"));
    visitorState.total = Number(data.total || 0);
    visitorState.sessions = new Map(Object.entries(data.sessions || {}));
    visitorState.recent = Array.isArray(data.recent) ? data.recent : [];
  } catch (error) {
    console.warn(`Ziyaretçi verisi okunamadı: ${error.message}`);
  }
}

async function saveVisitorState() {
  await mkdir(join(root, "data"), { recursive: true });
  await writeFile(visitorDataPath, JSON.stringify({
    total: visitorState.total,
    sessions: Object.fromEntries(visitorState.sessions.entries()),
    recent: visitorState.recent.slice(0, 80)
  }, null, 2), "utf8");
}

function scheduleVisitorSave() {
  clearTimeout(visitorSaveTimer);
  visitorSaveTimer = setTimeout(() => {
    saveVisitorState().catch((error) => console.warn(`Ziyaretçi verisi yazılamadı: ${error.message}`));
  }, 300);
}

function formatEnvValue(value) {
  return String(value || "").replace(/\r?\n/g, "").trim();
}

function normalizeChatbotText(value) {
  return String(value || "")
    .toLocaleLowerCase("tr-TR")
    .replace(/[ıİ]/g, "i")
    .replace(/[ğĞ]/g, "g")
    .replace(/[üÜ]/g, "u")
    .replace(/[şŞ]/g, "s")
    .replace(/[öÖ]/g, "o")
    .replace(/[çÇ]/g, "c");
}

function buildChatbotReply(message) {
  const rules = [
    {
      keys: ["kargo", "teslimat", "takip", "ne zaman"],
      text: "Siparişiniz hazırlandıktan sonra kargoya verilir. Kargo takip bilgileri üyelik hesabınızda ve SMS/e-posta bildirimlerinde görünür.",
      actionLabel: "Kargo takibi",
      actionUrl: "/kargo-takibi"
    },
    {
      keys: ["iade", "degisim", "değişim", "iptal"],
      text: "İade ve değişim talepleri için ürünün fatura bilgisiyle birlikte destek ekibine ulaşabilirsiniz. Detaylı koşulları iade sayfasından kontrol edebilirsiniz.",
      actionLabel: "İade koşulları",
      actionUrl: "/sayfa/iptal-ve-iade-sartlari"
    },
    {
      keys: ["garanti", "servis", "ariza", "arıza", "tamir"],
      text: "Garanti ve servis süreci ürün tipine göre ilerler. Arıza veya kurulum desteği için WhatsApp üzerinden sipariş ya da ürün bilgisini paylaşmanız yeterli.",
      actionLabel: "WhatsApp destek",
      actionUrl: "whatsapp"
    },
    {
      keys: ["akilli saat", "akıllı saat", "saat", "sim"],
      text: "Akıllı saatlerde yaş, renk, batarya ve SIM destek ihtiyacına göre seçim yapmak en doğrusu. Size uygun modelleri listeleyebilirim.",
      actionLabel: "Akıllı saat ara",
      actionUrl: "/arama?q=akilli%20saat"
    },
    {
      keys: ["kamera", "cocuk kamera", "çocuk kamera", "fotograf", "fotoğraf"],
      text: "Çocuk kameraları için hafıza kartı desteği, pil süresi ve dayanıklılık önemli. Stokta olan modelleri birlikte inceleyebiliriz.",
      actionLabel: "Kamera ara",
      actionUrl: "/arama?q=cocuk%20kamera"
    }
  ];
  const normalized = normalizeChatbotText(message);
  const rule = rules.find((item) => item.keys.some((key) => normalized.includes(normalizeChatbotText(key))));
  return rule || {
    text: "Bu konuda sizi hızlıca doğru yere yönlendirebilirim. İsterseniz sitede arama açayım ya da WhatsApp destek ekibine aktaralım.",
    actionLabel: "WhatsApp'a aktar",
    actionUrl: "whatsapp"
  };
}

function getClientIp(request) {
  const forwarded = request.headers["x-forwarded-for"];
  return String(Array.isArray(forwarded) ? forwarded[0] : forwarded || request.socket.remoteAddress || "")
    .split(",")[0]
    .trim();
}

function getVisitorStats() {
  const now = Date.now();
  const activeWindow = 5 * 60 * 1000;
  return {
    total: visitorState.total,
    active: [...visitorState.sessions.values()].filter((item) => now - item.lastSeen <= activeWindow).length,
    recent: visitorState.recent.slice(0, 12)
  };
}

function trackVisitor(request, body = {}) {
  const now = new Date();
  const sessionId = formatEnvValue(body.sessionId) || `${getClientIp(request)}-${formatEnvValue(body.userAgent || request.headers["user-agent"])}`;
  const existing = visitorState.sessions.get(sessionId);
  const page = formatEnvValue(body.page) || "/";
  const referrer = formatEnvValue(body.referrer);
  const visitor = {
    sessionId,
    page,
    referrer,
    ip: getClientIp(request),
    userAgent: formatEnvValue(body.userAgent || request.headers["user-agent"]),
    firstSeen: existing?.firstSeen || now.toISOString(),
    lastSeen: now.toISOString()
  };

  if (!existing) {
    visitorState.total += 1;
    visitorState.recent.unshift(visitor);
    visitorState.recent = visitorState.recent.slice(0, 40);
  } else {
    const recentIndex = visitorState.recent.findIndex((item) => item.sessionId === sessionId);
    if (recentIndex >= 0) visitorState.recent[recentIndex] = visitor;
  }

  visitorState.sessions.set(sessionId, {
    ...visitor,
    lastSeen: now.getTime()
  });
  scheduleVisitorSave();

  return {
    isNew: !existing,
    stats: getVisitorStats()
  };
}

function getRequestBaseUrl(request) {
  if (publicBaseUrl) return publicBaseUrl;
  const proto = request.headers["x-forwarded-proto"] || "http";
  const requestHost = request.headers["x-forwarded-host"] || request.headers.host || `${host}:${port}`;
  return `${proto}://${requestHost}`.replace(/\/+$/, "");
}

function buildInstallCode(request) {
  const baseUrl = getRequestBaseUrl(request);
  return `<script>
window.BubitechhChatbotApp = {
  "app": "Bubitechh Chatbot",
  "endpoint": "${baseUrl}/api/chatbot/reply",
  "visitorEndpoint": "${baseUrl}/api/visitors/track",
  "whatsapp": "905346779100"
};
</script>
<script src="${baseUrl}/chatbot-client.js"></script>`;
}

async function updateEnv(updates) {
  const envPath = join(root, ".env");
  const existing = existsSync(envPath) ? await readFile(envPath, "utf8") : "";
  const lines = existing.split(/\r?\n/);
  const seen = new Set();
  const updatedLines = lines.map((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) return line;
    const key = trimmed.slice(0, trimmed.indexOf("=")).trim();
    if (!(key in updates)) return line;
    seen.add(key);
    return `${key}=${formatEnvValue(updates[key])}`;
  });

  Object.entries(updates).forEach(([key, value]) => {
    if (!seen.has(key)) {
      updatedLines.push(`${key}=${formatEnvValue(value)}`);
    }
    process.env[key] = formatEnvValue(value);
  });

  await writeFile(envPath, `${updatedLines.filter((line, index, array) => !(line === "" && index === array.length - 1)).join("\n")}\n`, "utf8");
}

async function saveUploadedImage({ dataUrl, filename, seoName }) {
  const match = String(dataUrl || "").match(/^data:(image\/(?:png|jpe?g|webp));base64,(.+)$/);
  if (!match) {
    throw new Error("Sadece PNG, JPG veya WEBP görsel yüklenebilir.");
  }
  const extensionByMime = {
    "image/png": ".png",
    "image/jpeg": ".jpg",
    "image/jpg": ".jpg",
    "image/webp": ".webp"
  };
  const extension = extensionByMime[match[1]];
  const safeName = String(seoName || filename || "product-image")
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/\.(png|jpe?g|webp)$/i, "");
  const finalName = `${Date.now()}-${safeName}${extension}`;
  const uploadDir = join(root, "uploads");
  await mkdir(uploadDir, { recursive: true });
  await writeFile(join(uploadDir, finalName), Buffer.from(match[2], "base64"));
  return `/uploads/${finalName}`;
}

async function parseCommissionImportFile({ dataUrl, filename }) {
  const match = String(dataUrl || "").match(/^data:([^;]+);base64,(.+)$/);
  if (!match) throw new Error("Dosya okunamadı.");
  const extension = extname(String(filename || "")).toLowerCase();
  if (![".csv", ".txt", ".xlsx", ".xlsm"].includes(extension)) {
    throw new Error("Sadece CSV, TXT veya XLSX dosyası yüklenebilir.");
  }
  const uploadDir = join(root, "uploads");
  await mkdir(uploadDir, { recursive: true });
  const tempPath = join(uploadDir, `${Date.now()}-commission-import${extension}`);
  await writeFile(tempPath, Buffer.from(match[2], "base64"));
  try {
    const scriptPath = join(root, "scripts", "parse_commission_import.py");
    const { stdout } = await execFileAsync(pythonPath, [scriptPath, tempPath], {
      maxBuffer: 12 * 1024 * 1024
    });
    return JSON.parse(stdout || "[]");
  } finally {
    unlink(tempPath).catch(() => {});
  }
}

async function saveWeeklyCommissionImport({ filename, rows }) {
  const dataDir = join(root, "data");
  await mkdir(dataDir, { recursive: true });
  await writeFile(join(dataDir, "weekly-commission-import.json"), JSON.stringify({
    filename,
    updatedAt: new Date().toISOString(),
    rows
  }, null, 2), "utf8");
}

async function readWeeklyCommissionImport() {
  const path = join(root, "data", "weekly-commission-import.json");
  if (!existsSync(path)) {
    return {
      filename: "",
      updatedAt: "",
      rows: []
    };
  }
  return JSON.parse(await readFile(path, "utf8"));
}

function normalizeAuditUrl(rawUrl) {
  const trimmed = String(rawUrl || "").trim();
  if (!trimmed) throw new Error("Tarama için URL zorunlu.");
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  const url = new URL(withProtocol);
  if (!["http:", "https:"].includes(url.protocol)) {
    throw new Error("Sadece HTTP veya HTTPS URL taranabilir.");
  }
  url.hash = "";
  return url;
}

function issue({ title, type, severity = "warning", impact, effort = "Orta", fix, owner = "SEOFix", count = 1 }) {
  return { title, type, severity, impact, effort, fix, owner, count };
}

function getMetaContent(html, selector) {
  const tag = html.match(new RegExp(`<meta\\b(?=[^>]*${selector})[^>]*>`, "i"))?.[0] || "";
  return getTagAttribute(tag, "content");
}

function buildSeoFixes({ html, url, title, description, h1Text, canonical, images }) {
  const siteName = url.hostname.replace(/^www\./, "");
  const fallbackTitle = h1Text || title || `${siteName} | SEOFix optimized page`;
  const expandedTitle = fallbackTitle.length < 30
    ? `${fallbackTitle} | ${siteName} SEO ve e-ticaret kontrol paneli`
    : fallbackTitle;
  const cleanTitle = expandedTitle.length > 60 ? expandedTitle.slice(0, 57).trim() : expandedTitle;
  const cleanDescription = description && description.length >= 80
    ? description.slice(0, 158).trim()
    : `${siteName} sayfası için ürün, kategori ve içerik sinyallerini güçlendiren SEO açıklaması. Detayları inceleyin ve doğru sayfaya hızlıca ulaşın.`;
  const canonicalUrl = canonical || url.href;
  const headInsert = [
    `<title>${escapeHtml(cleanTitle)}</title>`,
    `<meta name="description" content="${escapeHtml(cleanDescription)}">`,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}">`,
    `<meta property="og:title" content="${escapeHtml(cleanTitle)}">`,
    `<meta property="og:description" content="${escapeHtml(cleanDescription)}">`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}">`,
    `<script type="application/ld+json">${JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: cleanTitle,
      description: cleanDescription,
      url: canonicalUrl
    })}</script>`
  ].join("\n    ");

  let optimized = html;
  optimized = optimized.replace(/<title[\s\S]*?<\/title>/i, "");
  optimized = optimized.replace(/<meta\b[^>]*(?:name=["']description["']|name=description)[^>]*>/gi, "");
  optimized = optimized.replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, "");
  optimized = optimized.replace(/<head([^>]*)>/i, `<head$1>\n    ${headInsert}`);
  if (!/<h1\b/i.test(optimized)) {
    optimized = optimized.replace(/<body([^>]*)>/i, `<body$1>\n    <h1>${escapeHtml(cleanTitle)}</h1>`);
  }
  images.filter((image) => !image.alt).slice(0, 30).forEach((image, index) => {
    const alt = `${cleanTitle} görsel ${index + 1}`;
    const escapedTag = image.tag.replace(/<img\b/i, `<img alt="${escapeHtml(alt)}"`);
    optimized = optimized.replace(image.tag, escapedTag);
  });

  return {
    title: cleanTitle,
    description: cleanDescription,
    canonical: canonicalUrl,
    html: optimized
  };
}

async function runSeoAudit({ targetUrl, applyFixes = true }) {
  const url = normalizeAuditUrl(targetUrl);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  let response;
  try {
    response = await fetch(url, {
      headers: {
        "User-Agent": "SEOFixSuiteBot/1.0 (+local-audit)",
        Accept: "text/html,application/xhtml+xml"
      },
      redirect: "follow",
      signal: controller.signal
    });
  } finally {
    clearTimeout(timeout);
  }

  const contentType = response.headers.get("content-type") || "";
  const html = await response.text();
  if (!response.ok) {
    throw new Error(`Sayfa alınamadı: HTTP ${response.status}`);
  }
  if (!contentType.includes("text/html") && !html.trim().startsWith("<")) {
    throw new Error("Taranan adres HTML sayfası döndürmedi.");
  }
  if (html.length > 2_500_000) {
    throw new Error("Sayfa çok büyük. İlk sürüm 2.5 MB altı HTML sayfaları tarar.");
  }

  const title = stripTags(html.match(/<title[\s\S]*?<\/title>/i)?.[0] || "");
  const description = getMetaContent(html, "name=[\"']description[\"']|name=description");
  const canonicalTag = html.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/i)?.[0] || "";
  const canonical = getTagAttribute(canonicalTag, "href");
  const h1Tags = html.match(/<h1\b[\s\S]*?<\/h1>/gi) || [];
  const h1Text = stripTags(h1Tags[0] || "");
  const h2Count = (html.match(/<h2\b/gi) || []).length;
  const imageTags = html.match(/<img\b[^>]*>/gi) || [];
  const images = imageTags.map((tag) => ({
    tag,
    src: getTagAttribute(tag, "src") || getTagAttribute(tag, "data-src"),
    alt: getTagAttribute(tag, "alt"),
    loading: getTagAttribute(tag, "loading")
  }));
  const links = (html.match(/<a\b[^>]*href\s*=/gi) || []).length;
  const internalLinks = (html.match(new RegExp(`href=["'](?:/|${url.origin.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi")) || []).length;
  const schemaBlocks = html.match(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi) || [];
  const wordCount = stripTags(html).split(/\s+/).filter((word) => word.length > 2).length;
  const noindex = /<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html);
  const viewport = /<meta\b[^>]*name=["']viewport["']/i.test(html);
  const openGraph = /<meta\b[^>]*property=["']og:/i.test(html);

  const issues = [];
  if (!title) issues.push(issue({ title: "Title etiketi eksik", type: "content", severity: "critical", impact: 95, effort: "Düşük", fix: "Sayfa H1 ve domain bilgisinden SEO başlığı oluştur", count: 1 }));
  if (title && (title.length < 30 || title.length > 65)) issues.push(issue({ title: `Title uzunluğu ideal değil (${title.length} karakter)`, type: "content", impact: 74, effort: "Düşük", fix: "30-65 karakter aralığında yeni başlık üret", count: 1 }));
  if (!description) issues.push(issue({ title: "Meta description eksik", type: "content", severity: "critical", impact: 90, effort: "Düşük", fix: "Sayfa içeriğinden 140-160 karakter açıklama üret", count: 1 }));
  if (description && (description.length < 80 || description.length > 170)) issues.push(issue({ title: `Meta description uzunluğu zayıf (${description.length} karakter)`, type: "content", impact: 68, effort: "Düşük", fix: "Arama sonucuna uygun açıklama oluştur", count: 1 }));
  if (!canonical) issues.push(issue({ title: "Canonical etiketi eksik", type: "technical", severity: "critical", impact: 86, effort: "Düşük", fix: "Kendini işaret eden canonical ekle", count: 1 }));
  if (canonical && !canonical.startsWith("http")) issues.push(issue({ title: "Canonical mutlak URL değil", type: "technical", impact: 62, effort: "Düşük", fix: "Canonical değerini mutlak URL yap", count: 1 }));
  if (h1Tags.length === 0) issues.push(issue({ title: "H1 başlığı eksik", type: "content", severity: "critical", impact: 82, effort: "Düşük", fix: "Sayfa başlığından tek H1 ekle", count: 1 }));
  if (h1Tags.length > 1) issues.push(issue({ title: `${h1Tags.length} adet H1 var`, type: "content", impact: 66, effort: "Orta", fix: "Tek ana H1 bırak, diğerlerini H2/H3 yap", count: h1Tags.length }));
  const missingAlt = images.filter((image) => !image.alt).length;
  if (missingAlt) issues.push(issue({ title: `${missingAlt} görselde alt metin eksik`, type: "marketplace", impact: Math.min(88, 48 + missingAlt), effort: "Düşük", fix: "Başlık ve görsel sırasına göre alt metinleri otomatik ekle", count: missingAlt }));
  const lazyMissing = images.filter((image) => image.src && !image.loading).length;
  if (lazyMissing > 3) issues.push(issue({ title: `${lazyMissing} görselde lazy loading yok`, type: "technical", impact: 64, effort: "Düşük", fix: "Kat altı görsellere loading=lazy ekle", count: lazyMissing }));
  if (!schemaBlocks.length) issues.push(issue({ title: "Schema markup bulunamadı", type: "technical", severity: "critical", impact: 80, effort: "Orta", fix: "WebPage/Product schema taslağı ekle", count: 1 }));
  if (!viewport) issues.push(issue({ title: "Mobil viewport etiketi eksik", type: "technical", severity: "critical", impact: 84, effort: "Düşük", fix: "Responsive viewport meta etiketi ekle", count: 1 }));
  if (noindex) issues.push(issue({ title: "Robots noindex sinyali var", type: "technical", severity: "critical", impact: 98, effort: "Orta", fix: "Yayın sayfalarında noindex kuralını kaldır", count: 1 }));
  if (!openGraph) issues.push(issue({ title: "Open Graph sosyal paylaşım etiketleri eksik", type: "content", impact: 52, effort: "Düşük", fix: "OG title, description ve URL etiketlerini ekle", count: 1 }));
  if (wordCount < 250) issues.push(issue({ title: `İçerik zayıf (${wordCount} kelime)`, type: "content", impact: 70, effort: "Orta", fix: "Arama niyetine uygun açıklama ve SSS bloğu ekle", count: 1 }));
  if (links < 5 || internalLinks < 3) issues.push(issue({ title: "İç linkleme zayıf", type: "technical", impact: 58, effort: "Orta", fix: "Kategori, ürün ve destek sayfalarına iç link öner", count: 1 }));

  const score = Math.max(0, 100 - issues.reduce((sum, item) => sum + Math.round(item.impact / (item.severity === "critical" ? 8 : 13)), 0));
  const fixes = buildSeoFixes({ html, url, title, description, h1Text, canonical, images });
  let outputUrl = "";
  let outputPath = "";
  if (applyFixes) {
    const outputDir = join(root, "outputs", "seo");
    await mkdir(outputDir, { recursive: true });
    const safeName = `${Date.now()}-${url.hostname.replace(/[^a-z0-9.-]/gi, "-")}.optimized.html`;
    outputPath = join(outputDir, safeName);
    await writeFile(outputPath, fixes.html, "utf8");
    outputUrl = `/outputs/seo/${safeName}`;
  }

  const gaps = uniqueItems([
    h1Text,
    title,
    ...(stripTags(html).toLocaleLowerCase("tr-TR").match(/[a-zçğıöşü0-9]{4,}(?:\s+[a-zçğıöşü0-9]{4,})?/gi) || [])
  ]).slice(0, 4).map((keyword, index) => ({
    keyword: keyword.slice(0, 54),
    competitor: index % 2 ? "Organik rakip" : "SERP lideri",
    volume: Math.max(900, 6400 - (index * 930)),
    difficulty: 28 + (index * 7)
  }));

  return {
    ok: true,
    targetUrl: url.href,
    finalUrl: response.url,
    status: response.status,
    scannedAt: new Date().toISOString(),
    score,
    htmlBytes: html.length,
    metrics: {
      titleLength: title.length,
      descriptionLength: description.length,
      h1Count: h1Tags.length,
      h2Count,
      imageCount: images.length,
      missingAlt,
      linkCount: links,
      internalLinks,
      schemaCount: schemaBlocks.length,
      wordCount
    },
    issues,
    queue: issues.slice(0, 8).map((item) => ({
      task: item.fix,
      status: item.severity === "critical" ? "Onay bekliyor" : "Hazır",
      count: item.count || 1
    })),
    gaps,
    fixes: {
      title: fixes.title,
      description: fixes.description,
      canonical: fixes.canonical,
      outputUrl,
      outputPath: outputPath.replace(root, "")
    }
  };
}

async function packageIdeasoftTheme() {
  const outputDir = join(root, "outputs", "seo");
  await mkdir(outputDir, { recursive: true });
  const stamp = Date.now();
  const preferredVybeZip = "/Users/bubitechh/Downloads/theme_download_tpl-vybe_1780759419201.zip";
  const sourceZip = existsSync(preferredVybeZip) ? preferredVybeZip : join(root, "bubitechh-ideasoft-apple-ready.zip");
  const stageDir = join(outputDir, `ideasoft-stage-${stamp}`);
  const filename = `ideasoft-seo-vybe-theme-${Date.now()}.zip`;
  const outputPath = join(outputDir, filename);
  if (existsSync(sourceZip)) {
    await rm(stageDir, { recursive: true, force: true });
    await mkdir(stageDir, { recursive: true });
    await execFileAsync("unzip", ["-oq", sourceZip, "-d", stageDir], {
      cwd: root,
      maxBuffer: 8 * 1024 * 1024
    });
    const stageItems = await readdir(stageDir, { withFileTypes: true });
    const themeRoot = stageItems.find((item) => item.isDirectory())?.name;
    if (!themeRoot) throw new Error("Ideasoft kaynak tema klasörü bulunamadı.");
    const themeDir = join(stageDir, themeRoot);
    await cp(join(root, "bubitechh-apple-theme", "html", "snippets", "seo-head.twig"), join(themeDir, "html", "snippets", "seo-head.twig"));
    await cp(join(root, "bubitechh-apple-theme", "html", "snippets", "performance-head.twig"), join(themeDir, "html", "snippets", "performance-head.twig"));
    const settingsDataPath = join(themeDir, "configs", "settings_data.json");
    if (existsSync(settingsDataPath)) {
      const settings = JSON.parse(await readFile(settingsDataPath, "utf8"));
      const preferAsset = (current, preferred) => existsSync(join(themeDir, "assets", preferred)) ? preferred : current;
      const sharp = await import("sharp");
      const optimizeImage = async (source, target, maxWidth, quality = 72) => {
        const sourcePath = join(themeDir, "assets", source || "");
        const targetPath = join(themeDir, "assets", target);
        if (!source || !existsSync(sourcePath)) return source;
        await sharp.default(sourcePath)
          .resize({ width: maxWidth, withoutEnlargement: true })
          .webp({ quality, effort: 5 })
          .toFile(targetPath);
        return target;
      };
      settings.slider_url_1 = preferAsset(settings.slider_url_1, "uploads/slider_1.webp");
      settings.slider_url_1 = await optimizeImage(settings.slider_url_1, "uploads/slider_1.mobile.seofix.webp", 640, 72);
      settings.full_banner_image = preferAsset(settings.full_banner_image, "uploads/full_banner_image.avif");
      settings.full_banner_image = await optimizeImage(settings.full_banner_image, "uploads/full_banner_image.seofix.webp", 900, 74);
      settings.popular_banner_image = await optimizeImage(settings.popular_banner_image, "uploads/popular_banner_image.seofix.webp", 520, 74);
      for (let index = 1; index <= 4; index += 1) {
        const key = `instagram_banner_image_${index}`;
        settings[key] = await optimizeImage(settings[key], `uploads/instagram_banner_image_${index}.seofix.webp`, 420, 72);
      }
      for (let index = 2; index <= 10; index += 1) {
        settings[`slider_status_${index}`] = 0;
      }
      settings.slider_padding_top_1 = Math.min(Number(settings.slider_padding_top_1 || 258), 92);
      settings.slider_padding_bottom_1 = Math.min(Number(settings.slider_padding_bottom_1 || 258), 92);
      settings.theme_banner_double_status = 0;
      settings.theme_banner_single_status = 0;
      settings.video_banner_check = 0;
      settings.instagram_title = "";
      for (let index = 1; index <= 4; index += 1) {
        settings[`instagram_banner_check_${index}`] = 0;
      }
      settings.popular_banner_check = 0;
      settings.slide_speed = Math.min(Number(settings.slide_speed || 1000), 450);
      settings.slide_delay = Math.max(Number(settings.slide_delay || 6000), 7000);
      await writeFile(settingsDataPath, JSON.stringify(settings), "utf8");
    }
    const layoutDir = join(themeDir, "html", "layouts");
    const layoutFiles = (await readdir(layoutDir)).filter((file) => file.endsWith(".twig"));
    await Promise.all(layoutFiles.map(async (file) => {
      const filePath = join(layoutDir, file);
      let content = await readFile(filePath, "utf8");
      if (!content.includes("html/snippets/seo-head.twig")) {
        content = content.replace(
          /<head>/i,
          `<head>\n\t\t<meta charset="UTF-8">\n\t\t<meta name="viewport" content="width=device-width, initial-scale=1">\n\t\t{% include 'html/snippets/seo-head.twig' %}\n\t\t{% include 'html/snippets/performance-head.twig' %}`
        );
        await writeFile(filePath, content, "utf8");
      }
    }));
    const themeSliderPath = join(themeDir, "html", "snippets", "theme-slider.twig");
    if (existsSync(themeSliderPath)) {
      let slider = await readFile(themeSliderPath, "utf8");
      slider = slider
        .replace(
          `<img loading="lazy" decoding="async" src="{{ themeAsset(theme.settings['slider_picture_' ~ slide]) }}" />`,
          `<img loading="{{ loop.first ? 'eager' : 'lazy' }}" fetchpriority="{{ loop.first ? 'high' : 'auto' }}" decoding="async" src="{{ themeAsset(theme.settings['slider_picture_' ~ slide]) }}" alt="{{ theme.settings['slider_title_' ~ slide]|default(site.name) }}" />`
        )
        .replace(
          `<img loading="lazy" decoding="async" src="{{ themeAsset(theme.settings['slider_url_' ~ slide]) }}" />`,
          `<img loading="{{ loop.first ? 'eager' : 'lazy' }}" fetchpriority="{{ loop.first ? 'high' : 'auto' }}" decoding="async" src="{{ themeAsset(theme.settings['slider_url_' ~ slide]) }}" alt="{{ theme.settings['slider_title_' ~ slide]|default(site.name) }}" />`
        );
      await writeFile(themeSliderPath, slider, "utf8");
    }
    const entryPath = join(themeDir, "html", "templates", "default", "entry.twig");
    if (existsSync(entryPath)) {
      let entry = await readFile(entryPath, "utf8");
      entry = entry
        .replaceAll("getProducts('new', {'limit': 20})", "getProducts('new', {'limit': 8})")
        .replaceAll("getProducts('featured', {'limit': 20})", "getProducts('featured', {'limit': 8})")
        .replaceAll("getProducts('category', {'limit': 20", "getProducts('category', {'limit': 8");
      await writeFile(entryPath, entry, "utf8");
    }
    const productDetailPath = join(themeDir, "html", "templates", "product", "detail.twig");
    if (existsSync(productDetailPath)) {
      let detail = await readFile(productDetailPath, "utf8");
      detail = detail
        .replace(/alt="{{ product\.primaryImage\.alt \| default\(product\.fullName\) }}"/g, `alt="{{ product.primaryImage.alt | default(product.fullName ~ ' ana ürün görseli') }}"`)
        .replace(/alt="{{ image\.alt \| default\(product\.fullName\) }}"/g, `alt="{{ image.alt | default(product.fullName ~ ' ürün görseli ' ~ loop.index) }}"`);
      await writeFile(productDetailPath, detail, "utf8");
    }
    await execFileAsync("zip", ["-qr", outputPath, themeRoot, "-x", "*/.DS_Store", "__MACOSX/*"], {
      cwd: stageDir,
      maxBuffer: 8 * 1024 * 1024
    });
    await rm(stageDir, { recursive: true, force: true });
  } else {
    await execFileAsync("zip", ["-qr", outputPath, "bubitechh-apple-theme", "-x", "*/.DS_Store", "__MACOSX/*"], {
      cwd: root,
      maxBuffer: 4 * 1024 * 1024
    });
  }
  return {
    url: `/outputs/seo/${filename}`,
    path: `outputs/seo/${filename}`
  };
}

async function createGoogleGrowthKit() {
  const outputDir = join(root, "outputs", "seo");
  await mkdir(outputDir, { recursive: true });
  const stamp = Date.now();
  const kitDirName = `google-growth-kit-${stamp}`;
  const kitDir = join(outputDir, kitDirName);
  await rm(kitDir, { recursive: true, force: true });
  await mkdir(kitDir, { recursive: true });

  const files = {
    "README.md": `# SEOFix Google Gorunurluk Kiti

Bu klasor Ideasoft magazasi icin Google gorunurlugunu artirmaya yonelik uygulanabilir dosyalari icerir.

Uygulama sirasi:
1. Search Console kurulumu ve sitemap gonderimi
2. robots.txt kontrolu
3. kategori title/description ve aciklama metinleri
4. urun aciklama sablonlari
5. canonical ve schema kontrolu
6. PageSpeed gorsel/JS iyilestirmeleri
7. blog ve kategori icerik plani
`,
    "robots.txt": `User-agent: *
Allow: /
Disallow: /sepet
Disallow: /uye
Disallow: /arama
Disallow: /*?*

Sitemap: https://DOMAIN-ADINIZ/sitemap.xml
`,
    "search-console-kurulum.md": `# Google Search Console Kurulumu

1. Google Search Console'a girin.
2. Domain property ekleyin.
3. DNS TXT kaydi ile dogrulayin.
4. Sitemap alanina su adresi ekleyin: https://DOMAIN-ADINIZ/sitemap.xml
5. Kapsam, Sayfa Deneyimi ve Zengin Sonuclar raporlarini haftalik kontrol edin.
6. SEOFix tarama skorunu Search Console tiklama/gosterim verileriyle karsilastirin.
`,
    "keyword-title-description.csv": `sayfa_tipi,anahtar_kelime,title_sablonu,description_sablonu
kategori,kablosuz kulaklik,Kablosuz Kulaklik Modelleri ve Fiyatlari,Kablosuz kulaklik modellerini fiyat performans secenekleriyle inceleyin. Hemen siparis verin.
kategori,laptop standi,Laptop Standi Modelleri ve Ergonomik Cozumler,Calisma alaniniz icin laptop standi modellerini karsilastirin ve hizli teslimatla satin alin.
urun,{urun_adi},{marka} {urun_adi} - Orijinal ve Garantili,{urun_adi} ozellikleri fiyat ve stok bilgisiyle. Guvenli odeme ve hizli teslimat avantajiyla satin alin.
blog,{kategori} nasil secilir,{kategori} Nasil Secilir? Satın Alma Rehberi,{kategori} seciminde dikkat edilmesi gereken ozellikler fiyat ve kullanim onerileri.
`,
    "kategori-icerik-plan.md": `# Kategori Icerik Plani

Her kategori sayfasina 300-500 kelimelik ozgun aciklama ekleyin.

Sablon:
- Ilk paragraf: kategori ve temel fayda
- Ikinci paragraf: secim kriterleri
- Ucuncu paragraf: fiyat, garanti, teslimat ve kullanim alanlari
- SSS: 3 soru ve cevap

Ornek SSS:
1. Bu kategoride hangi urunu secmeliyim?
2. Fiyat farklari neden olusur?
3. Siparis ve teslimat sureci nasil ilerler?
`,
    "urun-aciklama-sablonu.csv": `alan,sablon
kisa_aciklama,{urun_adi}, {ana_fayda} sunan {kategori} urunudur.
detay_aciklama,{urun_adi}; {ozellik_1}, {ozellik_2} ve {ozellik_3} ozellikleriyle gunluk kullanim icin uygundur. {hedef_kitle} icin pratik bir cozum sunar.
teknik_ozellikler,Marka: {marka} | Model: {model} | Garanti: {garanti} | Kutu Icerigi: {kutu_icerigi}
seo_alt_text,{marka} {urun_adi} {renk} {kategori} urun gorseli
`,
    "pagespeed-checklist.md": `# PageSpeed Kontrol Listesi

- Slider ve banner gorsellerini WebP/AVIF olarak yukleyin.
- 250 KB uzeri gorselleri sikistirin.
- Kat alti gorsellerde lazy loading kullanin.
- Gereksiz ucuncu parti scriptleri kaldirin.
- Ana sayfa LCP gorselini preload etmeyi degerlendirin.
- Mobil PageSpeed skoru 75 altindaysa banner boyutlarini kucultun.
`,
    "canonical-sitemap-kontrol.md": `# Canonical ve Sitemap Kontrolu

Kontrol edilecekler:
- Urun sayfasi canonical kendisini gostermeli.
- Kategori sayfasi canonical kategori URL'ini gostermeli.
- Filtreli ve siralamali URL'ler indexlenmemeli veya canonical ana kategoriye donmeli.
- Sitemap 200 donmeli.
- Sitemap icindeki URL'ler 200 donmeli ve noindex olmamali.
`,
    "blog-plan.md": `# 30 Gunluk Blog ve Kategori Icerik Plani

Hafta 1:
- En cok ciro getiren 5 kategoriye SEO aciklamasi
- En cok satan 20 urune ozgun aciklama

Hafta 2:
- 4 satin alma rehberi blog yazisi
- Urun karsilastirma icerikleri

Hafta 3:
- SSS bloklari
- Kategori ici linkleme

Hafta 4:
- Search Console performans analizi
- Dusuk CTR alan sayfalarda title/description revizyonu
`
  };

  await Promise.all(Object.entries(files).map(([filename, content]) => writeFile(join(kitDir, filename), content, "utf8")));
  const zipName = `${kitDirName}.zip`;
  const zipPath = join(outputDir, zipName);
  await execFileAsync("zip", ["-qr", zipPath, kitDirName, "-x", "*/.DS_Store", "__MACOSX/*"], {
    cwd: outputDir,
    maxBuffer: 4 * 1024 * 1024
  });
  return {
    url: `/outputs/seo/${zipName}`,
    path: `outputs/seo/${zipName}`,
    folder: `outputs/seo/${kitDirName}`
  };
}

function getTrendyolAuthHeaders() {
  const token = Buffer.from(`${process.env.TRENDYOL_API_KEY}:${process.env.TRENDYOL_API_SECRET}`).toString("base64");
  return {
    Authorization: `Basic ${token}`,
    "User-Agent": `${process.env.TRENDYOL_SUPPLIER_ID} - SelfIntegration`,
    Accept: "application/json"
  };
}

async function fetchTrendyolOrders(requestUrl) {
  const url = new URL(requestUrl, `http://${host}:${port}`);
  const now = Date.now();
  const sevenDaysAgo = now - (7 * 24 * 60 * 60 * 1000);
  const startDate = Number(url.searchParams.get("startDate") || sevenDaysAgo);
  const endDate = Number(url.searchParams.get("endDate") || now);
  const size = Number(url.searchParams.get("size") || 50);
  const status = url.searchParams.get("status");
  const params = new URLSearchParams({
    startDate: String(startDate),
    endDate: String(endDate),
    size: String(size),
    page: url.searchParams.get("page") || "0",
    orderByField: "PackageLastModifiedDate",
    orderByDirection: "DESC"
  });
  if (status) params.set("status", status);

  const endpoint = `https://api.trendyol.com/sapigw/suppliers/${process.env.TRENDYOL_SUPPLIER_ID}/orders?${params.toString()}`;
  const response = await fetch(endpoint, {
    method: "GET",
    headers: getTrendyolAuthHeaders()
  });
  const text = await response.text();
  let payload;
  try {
    payload = JSON.parse(text);
  } catch {
    payload = { raw: text.slice(0, 1200) };
  }

  if (!response.ok) {
    return {
      ok: false,
      status: response.status,
      message: "Trendyol sipariş isteği başarısız oldu.",
      detail: payload
    };
  }

  return {
    ok: true,
    status: response.status,
    count: Array.isArray(payload.content) ? payload.content.length : 0,
    totalElements: payload.totalElements ?? null,
    totalPages: payload.totalPages ?? null,
    page: payload.pageable?.pageNumber ?? payload.number ?? null,
    size: payload.pageable?.pageSize ?? payload.size ?? null,
    data: payload
  };
}

async function fetchTrendyolProducts(requestUrl) {
  const url = new URL(requestUrl, `http://${host}:${port}`);
  const params = new URLSearchParams({
    size: url.searchParams.get("size") || "100",
    page: url.searchParams.get("page") || "0"
  });
  const status = url.searchParams.get("status");
  const barcode = url.searchParams.get("barcode");
  const stockCode = url.searchParams.get("stockCode");
  if (status) params.set("status", status);
  if (barcode) params.set("barcode", barcode);
  if (stockCode) params.set("stockCode", stockCode);

  const endpoint = `https://apigw.trendyol.com/integration/product/sellers/${process.env.TRENDYOL_SUPPLIER_ID}/products/approved?${params.toString()}`;
  const response = await fetch(endpoint, {
    method: "GET",
    headers: getTrendyolAuthHeaders()
  });
  const text = await response.text();
  let payload;
  try {
    payload = JSON.parse(text);
  } catch {
    payload = { raw: text.slice(0, 1200) };
  }

  if (!response.ok) {
    return {
      ok: false,
      status: response.status,
      message: "Trendyol ürün isteği başarısız oldu.",
      detail: payload
    };
  }

  return {
    ok: true,
    status: response.status,
    count: Array.isArray(payload.content) ? payload.content.length : 0,
    totalElements: payload.totalElements ?? null,
    totalPages: payload.totalPages ?? null,
    page: payload.page ?? payload.pageable?.pageNumber ?? null,
    size: payload.size ?? payload.pageable?.pageSize ?? null,
    data: payload
  };
}

async function fetchTrendyolBrands(requestUrl) {
  const url = new URL(requestUrl, `http://${host}:${port}`);
  const name = formatEnvValue(url.searchParams.get("name"));
  const page = url.searchParams.get("page") || "0";
  const size = url.searchParams.get("size") || "20";
  const params = new URLSearchParams({ page, size });
  const endpoint = name
    ? `https://apigw.trendyol.com/integration/product/brands/by-name?name=${encodeURIComponent(name)}`
    : `https://apigw.trendyol.com/integration/product/brands?${params.toString()}`;
  const response = await fetch(endpoint, {
    method: "GET",
    headers: getTrendyolAuthHeaders()
  });
  const text = await response.text();
  let payload;
  try {
    payload = JSON.parse(text);
  } catch {
    payload = { raw: text.slice(0, 1200) };
  }

  return {
    ok: response.ok,
    status: response.status,
    message: response.ok ? "Trendyol markaları alındı." : "Trendyol marka isteği başarısız oldu.",
    data: payload
  };
}

function flattenTrendyolCategories(categories, parents = []) {
  return categories.flatMap((category) => {
    const path = [...parents, category.name].filter(Boolean);
    const children = Array.isArray(category.subCategories) ? category.subCategories : [];
    return [
      {
        id: category.id,
        name: category.name,
        path: path.join(" > "),
        leaf: children.length === 0
      },
      ...flattenTrendyolCategories(children, path)
    ];
  });
}

async function fetchTrendyolCategories(requestUrl) {
  const url = new URL(requestUrl, `http://${host}:${port}`);
  const q = formatEnvValue(url.searchParams.get("q")).toLocaleLowerCase("tr-TR");
  const response = await fetch("https://apigw.trendyol.com/integration/product/product-categories", {
    method: "GET",
    headers: getTrendyolAuthHeaders()
  });
  const text = await response.text();
  let payload;
  try {
    payload = JSON.parse(text);
  } catch {
    payload = { raw: text.slice(0, 1200) };
  }

  if (!response.ok) {
    return {
      ok: false,
      status: response.status,
      message: "Trendyol kategori isteği başarısız oldu.",
      data: payload
    };
  }

  const rootCategories = Array.isArray(payload.categories) ? payload.categories : [];
  const categories = flattenTrendyolCategories(rootCategories)
    .filter((category) => !q || category.path.toLocaleLowerCase("tr-TR").includes(q))
    .slice(0, 50);
  return {
    ok: true,
    status: response.status,
    message: "Trendyol kategorileri alındı.",
    count: categories.length,
    data: categories
  };
}

function normalizeTrendyolAttributes(payload) {
  const attributes = Array.isArray(payload.categoryAttributes) ? payload.categoryAttributes : [];
  return attributes.map((item) => ({
    categoryId: item.categoryId || payload.id,
    attributeId: item.attribute?.id || item.attributeId,
    name: item.attribute?.name || item.name || "",
    required: Boolean(item.required),
    allowCustom: Boolean(item.allowCustom),
    varianter: Boolean(item.varianter),
    slicer: Boolean(item.slicer),
    allowMultiple: Boolean(item.allowMultipleAttributeValues),
    values: Array.isArray(item.attributeValues)
      ? item.attributeValues.map((value) => ({
          id: value.id,
          name: value.name
        }))
      : []
  })).filter((item) => item.attributeId && item.name);
}

async function fetchTrendyolCategoryAttributes(requestUrl) {
  const url = new URL(requestUrl, `http://${host}:${port}`);
  const categoryId = Number(url.searchParams.get("categoryId"));
  if (!categoryId) {
    return {
      ok: false,
      status: 400,
      message: "Kategori özellikleri için categoryId zorunlu.",
      data: []
    };
  }

  const endpoint = `https://apigw.trendyol.com/integration/product/product-categories/${categoryId}/attributes`;
  const response = await fetch(endpoint, {
    method: "GET",
    headers: getTrendyolAuthHeaders()
  });
  const text = await response.text();
  let payload;
  try {
    payload = JSON.parse(text);
  } catch {
    payload = { raw: text.slice(0, 1200) };
  }

  if (!response.ok) {
    return {
      ok: false,
      status: response.status,
      message: "Trendyol kategori özellik isteği başarısız oldu.",
      data: payload
    };
  }

  const attributes = normalizeTrendyolAttributes(payload);
  return {
    ok: true,
    status: response.status,
    message: "Trendyol kategori özellikleri alındı.",
    category: {
      id: payload.id,
      name: payload.name,
      displayName: payload.displayName
    },
    count: attributes.length,
    requiredCount: attributes.filter((item) => item.required).length,
    data: attributes
  };
}

async function fetchTrendyolSettlements(requestUrl) {
  const url = new URL(requestUrl, `http://${host}:${port}`);
  const now = Date.now();
  const days = Math.min(Math.max(Number(url.searchParams.get("days") || 7), 1), 15);
  const startDate = Number(url.searchParams.get("startDate") || (now - (days * 24 * 60 * 60 * 1000)));
  const endDate = Number(url.searchParams.get("endDate") || now);
  const transactionTypes = formatEnvValue(url.searchParams.get("transactionTypes"))
    || "Sale,Return,Discount,DiscountCancel,Coupon,CouponCancel,TYDiscount,TYDiscountCancel,TYCoupon,TYCouponCancel,CommissionPositive,CommissionNegative,CommissionPositiveCancel,CommissionNegativeCancel";
  const params = new URLSearchParams({
    startDate: String(startDate),
    endDate: String(endDate),
    transactionTypes,
    page: url.searchParams.get("page") || "0",
    size: url.searchParams.get("size") || "500"
  });
  const endpoint = `https://apigw.trendyol.com/integration/finance/che/sellers/${process.env.TRENDYOL_SUPPLIER_ID}/settlements?${params.toString()}`;
  const response = await fetch(endpoint, {
    method: "GET",
    headers: getTrendyolAuthHeaders()
  });
  const text = await response.text();
  let payload;
  try {
    payload = JSON.parse(text);
  } catch {
    payload = { raw: text.slice(0, 1200) };
  }

  if (!response.ok) {
    return {
      ok: false,
      status: response.status,
      message: "Trendyol finans ekstresi isteği başarısız oldu.",
      detail: payload
    };
  }

  return {
    ok: true,
    status: response.status,
    message: "Trendyol finans ekstresi alındı.",
    count: Array.isArray(payload.content) ? payload.content.length : 0,
    totalElements: payload.totalElements ?? null,
    totalPages: payload.totalPages ?? null,
    page: payload.page ?? null,
    size: payload.size ?? null,
    data: payload
  };
}

async function postTrendyolPriceAndInventory(items) {
  const endpoint = `https://apigw.trendyol.com/integration/inventory/sellers/${process.env.TRENDYOL_SUPPLIER_ID}/products/price-and-inventory`;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      ...getTrendyolAuthHeaders(),
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ items })
  });
  const text = await response.text();
  let payload;
  try {
    payload = JSON.parse(text);
  } catch {
    payload = { raw: text.slice(0, 1200) };
  }
  return {
    ok: response.ok,
    status: response.status,
    message: response.ok ? "Trendyol stok/fiyat güncelleme kuyruğa alındı." : "Trendyol stok/fiyat güncelleme başarısız oldu.",
    data: payload
  };
}

async function postTrendyolContentUpdate(items) {
  const endpoint = `https://apigw.trendyol.com/integration/product/sellers/${process.env.TRENDYOL_SUPPLIER_ID}/products/content-bulk-update`;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      ...getTrendyolAuthHeaders(),
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ items })
  });
  const text = await response.text();
  let payload;
  try {
    payload = JSON.parse(text);
  } catch {
    payload = { raw: text.slice(0, 1200) };
  }
  return {
    ok: response.ok,
    status: response.status,
    message: response.ok ? "Trendyol içerik güncelleme kuyruğa alındı." : "Trendyol içerik güncelleme başarısız oldu.",
    data: payload
  };
}

async function handleApi(request, response) {
  if (request.url === "/api/health") {
    sendJson(response, 200, {
      ok: true,
      service: "SEOFix Suite",
      integrations: envStatus()
    });
    return true;
  }

  if (request.url === "/api/chatbot/reply" && request.method === "POST") {
    const body = await readRequestJson(request);
    const message = formatEnvValue(body.message);
    if (!message) {
      sendJson(response, 400, { ok: false, message: "Mesaj zorunlu." });
      return true;
    }
    sendJson(response, 200, {
      ok: true,
      reply: buildChatbotReply(message)
    });
    return true;
  }

  if (request.url === "/api/visitors/track" && request.method === "POST") {
    const body = await readRequestJson(request);
    const result = trackVisitor(request, body);
    sendJson(response, 200, {
      ok: true,
      ...result
    });
    return true;
  }

  if (request.url === "/api/visitors/stats" && request.method === "GET") {
    sendJson(response, 200, {
      ok: true,
      stats: getVisitorStats()
    });
    return true;
  }

  if (request.url === "/api/chatbot/install-code" && request.method === "GET") {
    sendJson(response, 200, {
      ok: true,
      baseUrl: getRequestBaseUrl(request),
      code: buildInstallCode(request)
    });
    return true;
  }

  if (request.url === "/api/bootstrap") {
    sendJson(response, 200, await readJson("data/demo-store.json"));
    return true;
  }

  if (request.url === "/api/seo/audit" && request.method === "POST") {
    const body = await readRequestJson(request);
    try {
      const result = await runSeoAudit({
        targetUrl: body.url,
        applyFixes: body.applyFixes !== false
      });
      sendJson(response, 200, result);
    } catch (error) {
      sendJson(response, 400, {
        ok: false,
        message: error.message || "SEO taraması tamamlanamadı."
      });
    }
    return true;
  }

  if (request.url === "/api/seo/ideasoft/package" && request.method === "POST") {
    try {
      const result = await packageIdeasoftTheme();
      sendJson(response, 200, {
        ok: true,
        message: "Ideasoft SEO tema paketi oluşturuldu.",
        ...result
      });
    } catch (error) {
      sendJson(response, 500, {
        ok: false,
        message: "Ideasoft tema paketi oluşturulamadı.",
        detail: error.message
      });
    }
    return true;
  }

  if (request.url === "/api/seo/google-growth-kit" && request.method === "POST") {
    try {
      const result = await createGoogleGrowthKit();
      sendJson(response, 200, {
        ok: true,
        message: "Google görünürlük kiti oluşturuldu.",
        ...result
      });
    } catch (error) {
      sendJson(response, 500, {
        ok: false,
        message: "Google görünürlük kiti oluşturulamadı.",
        detail: error.message
      });
    }
    return true;
  }

  if (request.url === "/api/uploads/image" && request.method === "POST") {
    const body = await readRequestJson(request);
    const url = await saveUploadedImage(body);
    sendJson(response, 200, {
      ok: true,
      url,
      message: "Görsel yerel panele yüklendi."
    });
    return true;
  }

  if (request.url === "/api/commission-tariffs/import" && request.method === "POST") {
    const body = await readRequestJson(request);
    try {
      const rows = await parseCommissionImportFile(body);
      await saveWeeklyCommissionImport({
        filename: body.filename || "",
        rows
      });
      sendJson(response, 200, {
        ok: true,
        filename: body.filename || "",
        count: rows.length,
        rows
      });
    } catch (error) {
      sendJson(response, 400, {
        ok: false,
        message: error.message || "Haftalık komisyon listesi içeri alınamadı."
      });
    }
    return true;
  }

  if (request.url === "/api/commission-tariffs/current" && request.method === "GET") {
    const current = await readWeeklyCommissionImport();
    sendJson(response, 200, {
      ok: true,
      count: Array.isArray(current.rows) ? current.rows.length : 0,
      ...current
    });
    return true;
  }

  if (request.url === "/api/integrations/trendyol/config" && request.method === "GET") {
    sendJson(response, 200, {
      ok: true,
      configured: envStatus().trendyol,
      supplierId: process.env.TRENDYOL_SUPPLIER_ID || "",
      hasApiKey: Boolean(process.env.TRENDYOL_API_KEY),
      hasApiSecret: Boolean(process.env.TRENDYOL_API_SECRET)
    });
    return true;
  }

  if (request.url === "/api/integrations/trendyol/config" && request.method === "POST") {
    const body = await readRequestJson(request);
    const updates = {
      TRENDYOL_SUPPLIER_ID: body.supplierId,
      TRENDYOL_API_KEY: body.apiKey,
      TRENDYOL_API_SECRET: body.apiSecret
    };
    const missing = Object.entries(updates).filter(([, value]) => !formatEnvValue(value)).map(([key]) => key);
    if (missing.length) {
      sendJson(response, 400, {
        ok: false,
        message: "Trendyol için Supplier ID, API Key ve API Secret zorunlu.",
        missing
      });
      return true;
    }

    await updateEnv(updates);
    sendJson(response, 200, {
      ok: true,
      message: "Trendyol API bilgileri yerel .env dosyasına kaydedildi.",
      configured: envStatus().trendyol
    });
    return true;
  }

  if (request.url?.startsWith("/api/trendyol/orders")) {
    if (!envStatus().trendyol) {
      sendJson(response, 412, {
        ok: false,
        message: "Trendyol API bilgileri .env dosyasında tanımlı değil.",
        required: ["TRENDYOL_SUPPLIER_ID", "TRENDYOL_API_KEY", "TRENDYOL_API_SECRET"]
      });
      return true;
    }

    const result = await fetchTrendyolOrders(request.url);
    sendJson(response, result.ok ? 200 : 502, result);
    return true;
  }

  if (request.method === "GET" && (request.url === "/api/trendyol/products" || request.url?.startsWith("/api/trendyol/products?"))) {
    if (!envStatus().trendyol) {
      sendJson(response, 412, {
        ok: false,
        message: "Trendyol API bilgileri .env dosyasında tanımlı değil.",
        required: ["TRENDYOL_SUPPLIER_ID", "TRENDYOL_API_KEY", "TRENDYOL_API_SECRET"]
      });
      return true;
    }

    const result = await fetchTrendyolProducts(request.url);
    sendJson(response, result.ok ? 200 : 502, result);
    return true;
  }

  if (request.method === "GET" && (request.url === "/api/trendyol/brands" || request.url?.startsWith("/api/trendyol/brands?"))) {
    if (!envStatus().trendyol) {
      sendJson(response, 412, { ok: false, message: "Trendyol API bilgileri tanımlı değil." });
      return true;
    }
    const result = await fetchTrendyolBrands(request.url);
    sendJson(response, result.ok ? 200 : 502, result);
    return true;
  }

  if (request.method === "GET" && (request.url === "/api/trendyol/categories" || request.url?.startsWith("/api/trendyol/categories?"))) {
    if (!envStatus().trendyol) {
      sendJson(response, 412, { ok: false, message: "Trendyol API bilgileri tanımlı değil." });
      return true;
    }
    const result = await fetchTrendyolCategories(request.url);
    sendJson(response, result.ok ? 200 : 502, result);
    return true;
  }

  if (request.method === "GET" && (request.url === "/api/trendyol/category-attributes" || request.url?.startsWith("/api/trendyol/category-attributes?"))) {
    if (!envStatus().trendyol) {
      sendJson(response, 412, { ok: false, message: "Trendyol API bilgileri tanımlı değil." });
      return true;
    }
    const result = await fetchTrendyolCategoryAttributes(request.url);
    sendJson(response, result.ok ? 200 : result.status === 400 ? 400 : 502, result);
    return true;
  }

  if (request.method === "GET" && (request.url === "/api/trendyol/finance/settlements" || request.url?.startsWith("/api/trendyol/finance/settlements?"))) {
    if (!envStatus().trendyol) {
      sendJson(response, 412, { ok: false, message: "Trendyol API bilgileri tanımlı değil." });
      return true;
    }
    const result = await fetchTrendyolSettlements(request.url);
    sendJson(response, result.ok ? 200 : 502, result);
    return true;
  }

  if (request.url === "/api/trendyol/products/stock-price" && request.method === "POST") {
    if (!envStatus().trendyol) {
      sendJson(response, 412, { ok: false, message: "Trendyol API bilgileri tanımlı değil." });
      return true;
    }
    const body = await readRequestJson(request);
    const item = {
      barcode: formatEnvValue(body.barcode),
      quantity: Number(body.quantity),
      salePrice: Number(body.salePrice),
      listPrice: Number(body.listPrice || body.salePrice)
    };
    if (!item.barcode || Number.isNaN(item.quantity) || Number.isNaN(item.salePrice) || item.listPrice < item.salePrice) {
      sendJson(response, 400, {
        ok: false,
        message: "Barkod, stok, satış fiyatı zorunlu; liste fiyatı satış fiyatından düşük olamaz."
      });
      return true;
    }
    const result = await postTrendyolPriceAndInventory([item]);
    sendJson(response, result.ok ? 200 : 502, result);
    return true;
  }

  if (request.url === "/api/trendyol/products/content" && request.method === "POST") {
    if (!envStatus().trendyol) {
      sendJson(response, 412, { ok: false, message: "Trendyol API bilgileri tanımlı değil." });
      return true;
    }
    const body = await readRequestJson(request);
    const item = {
      contentId: Number(body.contentId),
      title: formatEnvValue(body.title),
      description: String(body.description || "").trim()
    };
    const imageUrls = Array.isArray(body.images)
      ? body.images.map(formatEnvValue).filter(Boolean).slice(0, 10)
      : [formatEnvValue(body.image)].filter(Boolean);
    const attributes = Array.isArray(body.attributes)
      ? body.attributes
          .filter((attribute) => attribute?.attributeId && (attribute.attributeValueId || attribute.customAttributeValue))
          .map((attribute) => {
            const itemAttribute = { attributeId: Number(attribute.attributeId) };
            if (attribute.attributeValueId) itemAttribute.attributeValueId = Number(attribute.attributeValueId);
            if (attribute.customAttributeValue) itemAttribute.customAttributeValue = formatEnvValue(attribute.customAttributeValue);
            return itemAttribute;
          })
      : [];
    const localImage = imageUrls.find((url) => url.startsWith("/uploads/") || url.startsWith("http://127.0.0.1") || url.startsWith("http://localhost"));
    if (localImage) {
      sendJson(response, 400, {
        ok: false,
        message: "Trendyol görsel güncellemesi için herkese açık görsel URL gerekir. Yerel panel dosyası gönderilemez.",
        localImage
      });
      return true;
    }
    if (imageUrls.length) item.images = imageUrls.map((url) => ({ url }));
    if (attributes.length) item.attributes = attributes;
    if (!item.contentId || (!item.title && !item.description && !imageUrls.length && !attributes.length)) {
      sendJson(response, 400, {
        ok: false,
        message: "İçerik güncellemesi için contentId ve en az bir içerik alanı zorunlu."
      });
      return true;
    }
    const result = await postTrendyolContentUpdate([item]);
    sendJson(response, result.ok ? 200 : 502, result);
    return true;
  }

  return false;
}

async function serveStatic(request, response) {
  const url = new URL(request.url, `http://${host}:${port}`);
  const requestedPath = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
  const safePath = normalize(requestedPath).replace(/^(\.\.[/\\])+/, "");
  const filePath = join(root, safePath);

  if (!filePath.startsWith(root) || !existsSync(filePath)) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Dosya bulunamadı.");
    return;
  }

  const extension = extname(filePath);
  const content = await readFile(filePath);
  response.writeHead(200, {
    "Content-Type": mimeTypes[extension] || "application/octet-stream",
    "Cache-Control": "no-store"
  });
  response.end(content);
}

const server = createServer(async (request, response) => {
  try {
    if (request.method === "OPTIONS") {
      response.writeHead(204, {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "GET,POST,OPTIONS"
      });
      response.end();
      return;
    }

    if (request.url?.startsWith("/api/")) {
      const handled = await handleApi(request, response);
      if (handled) return;
    }

    await serveStatic(request, response);
  } catch (error) {
    sendJson(response, 500, {
      ok: false,
      message: "Sunucu hatası",
      detail: error.message
    });
  }
});

await loadVisitorState();

server.listen(port, host, () => {
  console.log(`SEOFix Suite: http://${host}:${port}`);
});
