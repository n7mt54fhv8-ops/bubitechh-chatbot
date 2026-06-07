(function () {
  "use strict";

  var config = window.BubitechhChatbotApp || {};
  var endpoint = config.endpoint || "/api/chatbot/reply";
  var visitorEndpoint = config.visitorEndpoint || endpoint.replace("/api/chatbot/reply", "/api/visitors/track");
  var whatsapp = String(config.whatsapp || "905346779100").replace(/\D/g, "");
  var sessionKey = "bubitechh_visitor_session";

  function getSessionId() {
    try {
      var existing = window.localStorage.getItem(sessionKey);
      if (existing) return existing;
      var created = "v-" + Date.now() + "-" + Math.random().toString(16).slice(2);
      window.localStorage.setItem(sessionKey, created);
      return created;
    } catch (error) {
      return "v-" + Date.now() + "-" + Math.random().toString(16).slice(2);
    }
  }

  function trackVisit() {
    fetch(visitorEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId: getSessionId(),
        page: location.href,
        referrer: document.referrer,
        userAgent: navigator.userAgent
      })
    }).catch(function () {});
  }

  function createEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  }

  function addMessage(list, role, text, action) {
    var item = createEl("div", "bta-message bta-message--" + role);
    item.appendChild(createEl("p", "", text));
    if (action && action.actionLabel) {
      var link = createEl("a", "bta-action", action.actionLabel);
      link.href = action.actionUrl === "whatsapp"
        ? "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(text)
        : action.actionUrl;
      link.target = action.actionUrl === "whatsapp" ? "_blank" : "_self";
      link.rel = "noopener";
      item.appendChild(link);
    }
    list.appendChild(item);
    list.scrollTop = list.scrollHeight;
  }

  function boot() {
    trackVisit();

    var style = createEl("style");
    style.textContent = ".bta{position:fixed;right:18px;bottom:18px;z-index:9999;font-family:Arial,sans-serif}.bta-panel{display:none;width:min(360px,calc(100vw - 28px));height:510px;background:#fff;border:1px solid #dce2ea;border-radius:8px;box-shadow:0 24px 70px rgba(16,24,40,.22);overflow:hidden;flex-direction:column}.bta.is-open .bta-panel{display:flex}.bta-head{padding:14px;background:#111827;color:#fff;font-weight:800}.bta-list{flex:1;overflow:auto;padding:14px;background:#f8fafc}.bta-message{max-width:86%;margin:0 0 10px;padding:10px 12px;border-radius:8px;font-size:13px;line-height:1.45}.bta-message p{margin:0 0 8px}.bta-message--bot{background:#fff;border:1px solid #dce2ea}.bta-message--user{margin-left:auto;background:#2563eb;color:#fff}.bta-form{display:flex;gap:8px;padding:12px;border-top:1px solid #dce2ea}.bta-form input{min-width:0;flex:1;border:1px solid #dce2ea;border-radius:7px;padding:10px}.bta-form button,.bta-toggle{border:0;background:#2563eb;color:#fff;border-radius:8px;padding:10px 14px;font-weight:800}.bta-toggle{width:58px;height:58px;border-radius:18px;box-shadow:0 16px 36px rgba(37,99,235,.28);float:right}.bta-action{display:inline-block;color:#2563eb;font-weight:800;text-decoration:none}";
    document.head.appendChild(style);

    var root = createEl("section", "bta");
    var panel = createEl("div", "bta-panel");
    panel.innerHTML = "<div class=\"bta-head\">Bubitechh Asistan</div><div class=\"bta-list\"></div><form class=\"bta-form\"><input placeholder=\"Sorunuzu yazın\" autocomplete=\"off\"><button>Gönder</button></form>";
    var toggle = createEl("button", "bta-toggle", "Chat");
    root.appendChild(panel);
    root.appendChild(toggle);
    document.body.appendChild(root);

    var list = panel.querySelector(".bta-list");
    var form = panel.querySelector("form");
    var input = panel.querySelector("input");
    addMessage(list, "bot", "Merhaba, Bubitechh.com için buradayım. Size nasıl yardımcı olabilirim?");

    toggle.addEventListener("click", function () {
      root.classList.toggle("is-open");
      if (root.classList.contains("is-open")) input.focus();
    });
    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      var message = input.value.trim();
      if (!message) return;
      addMessage(list, "user", message);
      input.value = "";
      try {
        var response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: message })
        });
        var data = await response.json();
        addMessage(list, "bot", data.reply.text, data.reply);
      } catch (error) {
        addMessage(list, "bot", "Şu anda otomatik cevap alınamadı. WhatsApp destek ekibine yazabilirsiniz.", {
          actionLabel: "WhatsApp destek",
          actionUrl: "whatsapp"
        });
      }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
