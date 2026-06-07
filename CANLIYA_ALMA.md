# Bubitechh Chatbot Canlıya Alma

## Ideasoft kodu nereye eklenecek?

Ideasoft panelinde:

`Ayarlar > Genel Ayarlar > Özel Script Kodları > Site İzleme & Remarketing Kodu`

## Sunucu ayarı

1. Bu klasörü sunucuya yükle.
2. `.env.production.example` dosyasını `.env` olarak kopyala.
3. `PUBLIC_BASE_URL` değerini canlı domain ile ayarla.
4. Uygulamayı başlat:

```bash
npm install
npm install -g pm2
pm2 start ecosystem.config.cjs
pm2 save
```

## Nginx

`nginx-chatbot.conf` içeriğini Nginx site dosyasına ekle, sonra SSL kur:

```bash
sudo nginx -t
sudo systemctl reload nginx
sudo certbot --nginx -d chatbot.bubitechh.com
```

## Ideasoft'a eklenecek kod

Canlı domain açıldıktan sonra şu adrese gir:

`https://chatbot.bubitechh.com/api/chatbot/install-code`

JSON içindeki `code` alanını Ideasoft'taki `Site İzleme & Remarketing Kodu` bölümüne yapıştır.

Not: `127.0.0.1`, `localhost` veya `file://` içeren kod canlı sitede çalışmaz.

