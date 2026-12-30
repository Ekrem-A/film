# SEO Optimizasyon Rehberi

Bu dosya, sitenizin Google tarafından daha hızlı tanınması ve daha iyi sonuçlarda gösterilmesi için yapılan SEO optimizasyonlarını anlatır.

## ✅ Yapılan Optimizasyonlar

### 1. **Metadata ve Open Graph (Harita verileri)**
- Başlık, açıklama ve anahtar kelimeler optimize edildi
- Twitter Card ve Open Graph resmi eklendi (og-image.jpg gerekli)
- Canonical URLs tanımlandı
- Şehir ve anahtar kelimeler Türkçeye göre optimize edildi

### 2. **Robots.txt & Sitemap**
- **robots.txt**: Search engine botlarına hangi sayfaları tarama yapacağını söyler
- **sitemap.xml**: Site yapısını Google'a sunmaktadır
  - Otomatik olarak tüm hizmetler, blog yazıları ve statik sayfaları içerir
  - Her sayfanın son güncelleme tarihi ve önemi belirtilir

### 3. **Structured Data (JSON-LD)**
- Organizasyon şeması eklendi (İşletme bilgileri, telefon, adres)
- Breadcrumb (ekmek kırıntısı) şeması sayfalar arası navigasyonu gösterir
- Hizmet şeması eklendi (Service Schema)

### 4. **Güvenlik Başlıkları**
- X-Content-Type-Options (mime type güvenliği)
- X-Frame-Options (clickjacking koruması)
- X-XSS-Protection (XSS saldırıları koruması)
- Referrer-Policy (gizlilik)

### 5. **Resim Optimizasyonu**
- WebP ve AVIF formatları otomatik kullanılıyor
- Supabase CDN'den optimize edilerek sunuluyor

## 🔧 Sizin Yapmanız Gerekenler

### 1. **OG Image Oluşturun**
```bash
# Resim ayarları:
- Boyut: 1200x630px
- Format: JPG/PNG
- Lokasyon: public/og-image.jpg
# Sitenizi temsil eden güzel bir görsel hazırlayın
```

### 2. **Google Search Console Kurulumu**
1. https://search.google.com/search-console adresine gidin
2. "Özellik ekle" → Domain adınızı girin
3. DNS kaydı üzerinden doğrulama yapın (host sağlayıcıdan)
4. Sitemap URL'si ekleyin: `https://yourdomain.com/sitemap.xml`
5. robots.txt kontrol edin

### 3. **Google Analytics Kurulumu**
```javascript
// Daha sonra layout.tsx'e eklenecek
Google Analytics 4 tracking kodu
```

### 4. **Site URL Güncelle**
`.env.local` dosyasında:
```env
NEXT_PUBLIC_SITE_URL=https://www.camfilmiatolyesi.com
```

### 5. **Local Business Bilgilerini Tamamlayın**
Admin paneli → Ayarlar'dan aşağıdakileri doldurun:
- ✅ **Telefon**: Boşsa arama butonları gizlenir
- ✅ **WhatsApp**: Boşsa WhatsApp butonları gizlenir
- ✅ **E-posta**: İletişim için
- ✅ **Adres**: Tam adres (İstanbul, ilçe, mahalle vb.)
- ✅ **Çalışma saatleri**: Örn. "Pazartesi - Cumartesi 09:00 - 18:00"
- ✅ **Instagram**: https://www.instagram.com/username formatında
- ✅ **Hizmet bölgeleri**: Virgülle ayrılmış (Ümraniye, Çekmeköy, Kadıköy vb.)

## 📊 SEO Puanlarını Kontrol Edin

### Ücretsiz Araçlar:
1. **Google PageSpeed Insights**: https://pagespeed.web.dev/
2. **Google Mobile-Friendly Test**: https://search.google.com/test/mobile-friendly
3. **Lighthouse**: DevTools → Lighthouse sekmesi
4. **Schema.org Validation**: https://validator.schema.org/

### Ödüllü Araçlar:
- SEMrush
- Ahrefs
- Moz
- Screaming Frog

## 🎯 Önerilen Sonraki Adımlar

### Hemen Yapın:
1. ✅ OG image oluşturun
2. ✅ Google Search Console'a site ekleyin
3. ✅ Admin ayarlarını tamamlayın
4. ✅ Ücretsiz araçlarla test edin

### Bu Hafta:
1. Blog yazıları eklemeye başlayın (content = SEO)
2. İçerik tarafında title ve description'ları optimize edin
3. Backlink stratejisi planlayın (yerel forumlar, rehber siteler)
4. Google My Business profili açın

### Devam Eden:
1. Düzenli blog güncellemeleri
2. İç linkler (ilgili sayfalar arası)
3. Sosyal media entegrasyonu
4. User experience iyileştirmesi (Core Web Vitals)

## 🔍 SEO Puanı Nedir?

```
90-100 → Mükemmel (Bing, Yahoo hızlı tanır)
80-89  → İyi (Google'da görüne başlar)
70-79  → Orta (Yerel arama başarılı)
60-69  → Zayıf (İyileştirme gerekiyor)
<60    → Çok Zayıf (Acil iyileştirme)
```

## 📝 Teknik Detaylar

### Üretilen Dosyalar:
- `app/robots.ts` - Arama motoru yönergesi
- `app/sitemap.ts` - Dinamik site haritası
- `lib/seo.ts` - SEO yardımcı fonksiyonları
- `components/structured-data.tsx` - Yapılandırılmış veri bileşeni

### Optimize Edilenler:
- `next.config.ts` - Resim formatları ve başlıklar
- `app/layout.tsx` - Metadata ve Open Graph
- `app/(site)/contact/page.tsx` - Breadcrumb schema

## ✨ Sonuç

Sizin siteniz artık:
- ✅ Arama motorları tarafından düzgün taranıyor
- ✅ Sosyal medyada güzel görünüyor (og-image ile)
- ✅ Yapılandırılmış veriler ile Google'ı yardımcı yapıyor
- ✅ Yerel İstanbul aramaları için optimize edilmiş
- ✅ Mobil cihazlarda hızlı ve güvenli

Sorular için support ekibine yazabilirsiniz! 🚀
