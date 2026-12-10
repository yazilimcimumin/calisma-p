# Akıllı Yazılı Hazırlayıcı / Smart Exam Prep

## Türkçe

Öğretmenlerin sınav oluşturmasına, öğrencilerin sınavları çözmesine ve sonuçlarını takip etmesine yardımcı olan React tabanlı bir web uygulaması. Soru üretimi, sınav şablonları, PDF çıktısı ve kullanıcı panosu içerir. API bağlantısı için `VITE_API_URL` ayarlanmalıdır; API ayrı `calisma-p-backend` deposundadır.

### Geliştirme

Node.js ve npm ile:

```bash
npm ci
npm run dev
```

Üretim derlemesi için `npm run build` komutunu kullanın. Bazı özellikler API ve harici servis yapılandırması gerektirir.

## English

A React web app that helps teachers create exams and students take them and track results. It includes question creation, exam templates, PDF export, and a user dashboard. Set `VITE_API_URL` to connect to the API, which is maintained separately in the `calisma-p-backend` repository.

### Development

With Node.js and npm:

```bash
npm ci
npm run dev
```

Run `npm run build` for a production build. Some features require the API and external services to be configured.