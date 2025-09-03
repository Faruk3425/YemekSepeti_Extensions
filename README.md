# 🍕 Sipariş PDF İndirici

YemekSepeti ve Trendyol Go'da sipariş tamamlandığında otomatik olarak PDF indirme işlemini gerçekleştiren Chrome extension.

## ✨ Özellikler

- **Otomatik PDF İndirme**: Sipariş tamamlandığında yazdır sayfası açılmadan direkt PDF indirme
- **Çoklu Platform Desteği**: YemekSepeti ve Trendyol Go için uyumlu
- **Akıllı Buton Tespiti**: Sipariş tamamlama butonlarını otomatik tespit etme
- **Özelleştirilebilir Ayarlar**: Dosya adı formatı, bildirimler ve otomatik indirme seçenekleri
- **Modern Arayüz**: Kullanıcı dostu popup arayüzü
- **Gerçek Zamanlı Durum**: Platform durumlarını canlı takip etme

## 🚀 Kurulum

### 1. Dosyaları İndirin
Bu repository'yi bilgisayarınıza indirin veya ZIP olarak indirin.

### 2. Chrome'da Extension'ı Yükleyin
1. Chrome tarayıcınızı açın
2. Adres çubuğuna `chrome://extensions/` yazın
3. Sağ üst köşedeki **"Geliştirici modu"** düğmesini açın
4. **"Paketlenmemiş öğe yükle"** butonuna tıklayın
5. İndirdiğiniz klasörü seçin
6. Extension başarıyla yüklenecektir

### 3. Extension'ı Etkinleştirin
- Extension yüklendikten sonra Chrome toolbar'ında görünecektir
- Extension ikonuna tıklayarak popup'ı açabilirsiniz

## 📱 Kullanım

### Otomatik Kullanım
1. YemekSepeti veya Trendyol Go'da sipariş sayfasına gidin
2. **"Siparişi Tamamla"** butonuna tıklayın
3. Extension otomatik olarak sipariş bilgilerini toplayacak
4. PDF dosyası otomatik olarak indirilecektir

### Manuel Test
1. Extension popup'ını açın
2. **"Test Et"** butonuna tıklayın
3. Mevcut sayfada test PDF'i oluşturulacaktır

### Ayarlar
- **Otomatik PDF İndirme**: Açık/kapalı
- **Dosya Adı Formatı**: `siparis-{platform}-{tarih}` formatında özelleştirilebilir
- **Bildirimler**: Açık/kapalı

## 🔧 Teknik Detaylar

### Dosya Yapısı
```
├── manifest.json          # Extension manifest dosyası
├── content.js            # Ana content script
├── background.js         # Background service worker
├── popup.html           # Popup arayüzü
├── popup.js             # Popup JavaScript
├── icons/               # Extension ikonları
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md            # Bu dosya
```

### Desteklenen Platformlar
- **YemekSepeti**: `*.yemeksepeti.com`
- **Trendyol Go**: `*.trendyol.com`, `*.trendyolgo.com`

### İzinler
- `activeTab`: Aktif tab'a erişim
- `scripting`: Script çalıştırma
- `downloads`: Dosya indirme
- `storage`: Ayar saklama

## 🎯 Nasıl Çalışır

1. **Platform Tespiti**: Extension hangi platformda olduğunu otomatik tespit eder
2. **Buton İzleme**: Sipariş tamamlama butonları DOM'da izlenir
3. **Veri Toplama**: Butona tıklandığında sipariş bilgileri toplanır
4. **PDF Oluşturma**: HTML içeriği PDF formatına çevrilir
5. **Otomatik İndirme**: PDF dosyası otomatik olarak indirilir

## 🐛 Sorun Giderme

### Extension Çalışmıyor
- Chrome'u yeniden başlatın
- Extension'ı devre dışı bırakıp tekrar etkinleştirin
- Geliştirici konsolunda hata mesajlarını kontrol edin

### PDF İndirilmiyor
- İndirme klasörünüzü kontrol edin
- Chrome indirme ayarlarını kontrol edin
- Extension popup'ında "Test Et" butonunu deneyin

### Buton Tespit Edilmiyor
- Sayfayı yenileyin
- Extension'ı yeniden yükleyin
- Platform URL'ini kontrol edin

## 🔄 Güncellemeler

### v1.0
- İlk sürüm
- YemekSepeti ve Trendyol Go desteği
- Otomatik PDF indirme
- Temel ayar yönetimi

## 📞 Destek

Herhangi bir sorun yaşarsanız:
1. GitHub Issues'da sorun bildirin
2. Geliştirici konsolunda hata mesajlarını kontrol edin
3. Extension popup'ında test fonksiyonunu kullanın

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

---

**Not**: Bu extension eğitim amaçlı geliştirilmiştir. Gerçek kullanımda platformların kullanım şartlarını kontrol ediniz.
