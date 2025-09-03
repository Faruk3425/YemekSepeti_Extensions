# 🚀 Kurulum Rehberi

## 📋 Gereksinimler

- Google Chrome tarayıcısı (en son sürüm)
- Windows, macOS veya Linux işletim sistemi
- İnternet bağlantısı

## 🔧 Adım Adım Kurulum

### 1. Dosyaları Hazırlayın
- Bu klasördeki tüm dosyaların mevcut olduğundan emin olun
- `manifest.json`, `content.js`, `background.js`, `popup.html`, `popup.js` dosyaları olmalı
- `icons` klasörü ve içindeki icon dosyaları olmalı

### 2. Chrome'u Açın
- Google Chrome tarayıcınızı açın
- Adres çubuğuna `chrome://extensions/` yazın ve Enter'a basın

### 3. Geliştirici Modunu Açın
- Sayfanın sağ üst köşesinde **"Geliştirici modu"** düğmesini bulun
- Bu düğmeyi **açık** konuma getirin

### 4. Extension'ı Yükleyin
- **"Paketlenmemiş öğe yükle"** butonuna tıklayın
- Açılan dosya seçici penceresinde, bu extension'ın bulunduğu klasörü seçin
- **"Klasör Seç"** butonuna tıklayın

### 5. Kurulumu Tamamlayın
- Extension başarıyla yüklendiğinde yeşil bir onay mesajı göreceksiniz
- Chrome toolbar'ında extension ikonu görünecektir

## ✅ Kurulum Kontrolü

### Extension Aktif mi?
- Chrome toolbar'ında 🍕 ikonunu görüyor musunuz?
- İkona tıkladığınızda popup açılıyor mu?

### Test Edin
1. Extension ikonuna tıklayın
2. Popup'ta **"Test Et"** butonuna tıklayın
3. Test PDF'i indiriliyor mu kontrol edin

## 🎯 İlk Kullanım

### YemekSepeti'de
1. YemekSepeti'de sipariş sayfasına gidin
2. **"Siparişi Tamamla"** butonuna tıklayın
3. Extension otomatik olarak PDF indirecektir

### Trendyol Go'da
1. Trendyol Go'da sipariş sayfasına gidin
2. **"Siparişi Tamamla"** butonuna tıklayın
3. Extension otomatik olarak PDF indirecektir

## ⚙️ Ayarlar

### Popup'tan Ayarları Değiştirin
- Extension ikonuna tıklayın
- **"Otomatik PDF İndirme"** açık/kapalı
- **"Dosya Adı Formatı"** özelleştirin
- **"Bildirimler"** açık/kapalı

### Ayarları Kaydedin
- Değişiklik yaptıktan sonra **"Ayarları Kaydet"** butonuna tıklayın

## 🐛 Sorun Giderme

### Extension Yüklenmedi
- **Geliştirici modu** açık mı kontrol edin
- Dosya yolu doğru mu kontrol edin
- Chrome'u yeniden başlatın

### PDF İndirilmiyor
- İndirme klasörünüzü kontrol edin
- Chrome indirme ayarlarını kontrol edin
- Extension popup'ında **"Test Et"** butonunu deneyin

### Buton Tespit Edilmiyor
- Sayfayı yenileyin
- Extension'ı yeniden yükleyin
- Platform URL'ini kontrol edin

## 🔄 Güncelleme

### Extension'ı Güncelleyin
1. `chrome://extensions/` sayfasına gidin
2. Extension'ın yanındaki **"Yenile"** butonuna tıklayın
3. Veya klasörü yeniden yükleyin

## 📞 Destek

### Hata Mesajları
- Chrome'da **F12** tuşuna basın
- **Console** sekmesine gidin
- Hata mesajlarını kontrol edin

### Test Fonksiyonu
- Extension popup'ında **"Test Et"** butonunu kullanın
- Test PDF'i oluşturuluyor mu kontrol edin

---

**Başarılı kurulum!** 🎉

Extension artık YemekSepeti ve Trendyol Go'da otomatik olarak çalışacak.
Sipariş tamamlandığında PDF dosyaları otomatik olarak indirilecektir.
