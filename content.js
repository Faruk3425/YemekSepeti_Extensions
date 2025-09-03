// YemekSepeti ve Trendyol Go için sipariş PDF indirici
class SiparisPDFIndirici {
  constructor() {
    this.ayarlar = {
      otomatikIndir: true,
      dosyaAdi: 'siparis-{tarih}',
      platform: this.platformTespitEt()
    };
    
    this.init();
  }

  platformTespitEt() {
    if (window.location.hostname.includes('yemeksepeti')) {
      return 'yemeksepeti';
    } else if (window.location.hostname.includes('trendyol')) {
      return 'trendyol';
    }
    return 'bilinmeyen';
  }

  init() {
    console.log('Sipariş PDF İndirici başlatıldı:', this.ayarlar.platform);
    
    // Sayfa yüklendiğinde ve DOM değişikliklerinde çalış
    this.butonlariIzle();
    
    // DOM değişikliklerini dinle
    const observer = new MutationObserver(() => {
      this.butonlariIzle();
    });
    
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  butonlariIzle() {
    if (this.ayarlar.platform === 'yemeksepeti') {
      this.yemeksepetiButonlariniIzle();
    } else if (this.ayarlar.platform === 'trendyol') {
      this.trendyolButonlariniIzle();
    }
  }

  yemeksepetiButonlariniIzle() {
    // YemekSepeti sipariş tamamlama butonları
    const butonlar = [
      'button:contains("Siparişi Tamamla")',
      'button:contains("Tamamla")',
      'button:contains("Onayla")',
      '[data-testid*="complete"]',
      '[data-testid*="confirm"]',
      '.btn-complete',
      '.btn-confirm'
    ];

    butonlar.forEach(selector => {
      const buton = document.querySelector(selector) || 
                   Array.from(document.querySelectorAll('button')).find(btn => 
                     btn.textContent.toLowerCase().includes('tamamla') ||
                     btn.textContent.toLowerCase().includes('onayla') ||
                     btn.textContent.toLowerCase().includes('complete')
                   );
      
      if (buton && !buton.dataset.pdfIndirici) {
        buton.dataset.pdfIndirici = 'true';
        buton.addEventListener('click', (e) => {
          setTimeout(() => this.yemeksepetiPDFIndir(), 1000);
        });
      }
    });
  }

  trendyolButonlariniIzle() {
    // Trendyol sipariş tamamlama butonları
    const butonlar = [
      'button:contains("Siparişi Tamamla")',
      'button:contains("Tamamla")',
      'button:contains("Onayla")',
      '[data-testid*="complete"]',
      '[data-testid*="confirm"]',
      '.btn-complete',
      '.btn-confirm'
    ];

    butonlar.forEach(selector => {
      const buton = document.querySelector(selector) || 
                   Array.from(document.querySelectorAll('button')).find(btn => 
                     btn.textContent.toLowerCase().includes('tamamla') ||
                     btn.textContent.toLowerCase().includes('onayla') ||
                     btn.textContent.toLowerCase().includes('complete')
                   );
      
      if (buton && !buton.dataset.pdfIndirici) {
        buton.dataset.pdfIndirici = 'true';
        buton.addEventListener('click', (e) => {
          setTimeout(() => this.trendyolPDFIndir(), 1000);
        });
      }
    });
  }

  async yemeksepetiPDFIndir() {
    try {
      console.log('YemekSepeti siparişi için PDF indiriliyor...');
      
      // Sipariş bilgilerini topla
      const siparisBilgileri = this.yemeksepetiSiparisBilgileriniTopla();
      
      // PDF oluştur ve indir
      await this.pdfOlusturVeIndir(siparisBilgileri, 'yemeksepeti');
      
    } catch (error) {
      console.error('PDF indirme hatası:', error);
    }
  }

  async trendyolPDFIndir() {
    try {
      console.log('Trendyol siparişi için PDF indiriliyor...');
      
      // Sipariş bilgilerini topla
      const siparisBilgileri = this.trendyolSiparisBilgileriniTopla();
      
      // PDF oluştur ve indir
      await this.pdfOlusturVeIndir(siparisBilgileri, 'trendyol');
      
    } catch (error) {
      console.error('PDF indirme hatası:', error);
    }
  }

  yemeksepetiSiparisBilgileriniTopla() {
    const bilgiler = {
      platform: 'YemekSepeti',
      tarih: new Date().toLocaleDateString('tr-TR'),
      saat: new Date().toLocaleTimeString('tr-TR'),
      siparisNo: this.siparisNoBul('yemeksepeti'),
      musteriAdi: this.musteriAdiBul('yemeksepeti'),
      adres: this.adresBul('yemeksepeti'),
      urunler: this.urunleriBul('yemeksepeti'),
      toplam: this.toplamBul('yemeksepeti')
    };

    return bilgiler;
  }

  trendyolSiparisBilgileriniTopla() {
    const bilgiler = {
      platform: 'Trendyol',
      tarih: new Date().toLocaleDateString('tr-TR'),
      saat: new Date().toLocaleTimeString('tr-TR'),
      siparisNo: this.siparisNoBul('trendyol'),
      musteriAdi: this.musteriAdiBul('trendyol'),
      adres: this.adresBul('trendyol'),
      urunler: this.urunleriBul('trendyol'),
      toplam: this.toplamBul('trendyol')
    };

    return bilgiler;
  }

  siparisNoBul(platform) {
    // Sipariş numarası bulma mantığı
    const siparisNoElement = document.querySelector('[data-testid*="order"]') ||
                            document.querySelector('.order-number') ||
                            document.querySelector('[class*="order"]');
    
    return siparisNoElement ? siparisNoElement.textContent.trim() : 'Bilinmiyor';
  }

  musteriAdiBul(platform) {
    // Müşteri adı bulma mantığı
    const musteriAdiElement = document.querySelector('[data-testid*="customer"]') ||
                             document.querySelector('.customer-name') ||
                             document.querySelector('[class*="customer"]');
    
    return musteriAdiElement ? musteriAdiElement.textContent.trim() : 'Bilinmiyor';
  }

  adresBul(platform) {
    // Adres bulma mantığı
    const adresElement = document.querySelector('[data-testid*="address"]') ||
                        document.querySelector('.address') ||
                        document.querySelector('[class*="address"]');
    
    return adresElement ? adresElement.textContent.trim() : 'Bilinmiyor';
  }

  urunleriBul(platform) {
    // Ürünleri bulma mantığı
    const urunElementleri = document.querySelectorAll('[data-testid*="product"]') ||
                           document.querySelectorAll('.product-item') ||
                           document.querySelectorAll('[class*="product"]');
    
    const urunler = [];
    urunElementleri.forEach(urun => {
      const urunAdi = urun.querySelector('[data-testid*="name"]') ||
                     urun.querySelector('.product-name') ||
                     urun.querySelector('[class*="name"]');
      
      const urunFiyati = urun.querySelector('[data-testid*="price"]') ||
                        urun.querySelector('.product-price') ||
                        urun.querySelector('[class*="price"]');
      
      if (urunAdi) {
        urunler.push({
          ad: urunAdi.textContent.trim(),
          fiyat: urunFiyati ? urunFiyati.textContent.trim() : 'Bilinmiyor'
        });
      }
    });
    
    return urunler;
  }

  toplamBul(platform) {
    // Toplam tutar bulma mantığı
    const toplamElement = document.querySelector('[data-testid*="total"]') ||
                         document.querySelector('.total-amount') ||
                         document.querySelector('[class*="total"]');
    
    return toplamElement ? toplamElement.textContent.trim() : 'Bilinmiyor';
  }

  async pdfOlusturVeIndir(siparisBilgileri, platform) {
    try {
      // PDF içeriğini oluştur
      const pdfContent = this.pdfIcerikOlustur(siparisBilgileri);
      
      // Background script'e PDF oluşturma mesajı gönder
      chrome.runtime.sendMessage({
        action: 'pdfOlustur',
        data: {
          content: pdfContent,
          filename: `${platform}-siparis-${Date.now()}.pdf`,
          siparisBilgileri: siparisBilgileri
        }
      });
      
    } catch (error) {
      console.error('PDF oluşturma hatası:', error);
    }
  }

  pdfIcerikOlustur(siparisBilgileri) {
    // HTML içeriği oluştur
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>Sipariş Detayı</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 20px; margin-bottom: 30px; }
          .info-row { margin: 10px 0; }
          .label { font-weight: bold; color: #333; }
          .products { margin: 20px 0; }
          .product-item { border-bottom: 1px solid #eee; padding: 10px 0; }
          .total { font-size: 18px; font-weight: bold; text-align: right; margin-top: 20px; padding-top: 20px; border-top: 2px solid #333; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>${siparisBilgileri.platform} Sipariş Detayı</h1>
        </div>
        
        <div class="info-row">
          <span class="label">Tarih:</span> ${siparisBilgileri.tarih}
        </div>
        <div class="info-row">
          <span class="label">Saat:</span> ${siparisBilgileri.saat}
        </div>
        <div class="info-row">
          <span class="label">Sipariş No:</span> ${siparisBilgileri.siparisNo}
        </div>
        <div class="info-row">
          <span class="label">Müşteri:</span> ${siparisBilgileri.musteriAdi}
        </div>
        <div class="info-row">
          <span class="label">Adres:</span> ${siparisBilgileri.adres}
        </div>
        
        <div class="products">
          <h3>Ürünler:</h3>
          ${siparisBilgileri.urunler.map(urun => `
            <div class="product-item">
              <span class="label">${urun.ad}</span> - ${urun.fiyat}
            </div>
          `).join('')}
        </div>
        
        <div class="total">
          <span class="label">Toplam:</span> ${siparisBilgileri.toplam}
        </div>
      </body>
      </html>
    `;
    
    return html;
  }
}

// Extension başlat
const siparisPDFIndirici = new SiparisPDFIndirici();
window.siparisPDFIndirici = siparisPDFIndirici;

// Global pdfIcerikOlustur fonksiyonu
window.pdfIcerikOlustur = function(siparisBilgileri) {
  return siparisPDFIndirici.pdfIcerikOlustur(siparisBilgileri);
};

// Mesaj dinleyicisi ekle
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'testPDF') {
    console.log('Test PDF isteği alındı');
    
    // Test PDF'i oluştur
    const testData = {
      platform: 'Test',
      tarih: new Date().toLocaleDateString('tr-TR'),
      saat: new Date().toLocaleTimeString('tr-TR'),
      siparisNo: 'TEST-001',
      musteriAdi: 'Test Müşteri',
      adres: 'Test Adres',
      urunler: [
        { ad: 'Test Ürün 1', fiyat: '25.00 TL' },
        { ad: 'Test Ürün 2', fiyat: '30.00 TL' }
      ],
      toplam: '55.00 TL'
    };
    
    // PDF oluştur ve indir
    const pdfContent = window.pdfIcerikOlustur(testData);
    chrome.runtime.sendMessage({
      action: 'pdfOlustur',
      data: {
        content: pdfContent,
        filename: `test-siparis-${Date.now()}.pdf`,
        siparisBilgileri: testData
      }
    });
    
    sendResponse({ success: true, message: 'Test PDF oluşturuldu' });
  }
  
  if (request.action === 'ayarlarGuncellendi') {
    console.log('Ayarlar güncellendi:', request.settings);
    // Ayarları güncelle
    if (window.siparisPDFIndirici) {
      window.siparisPDFIndirici.ayarlar = {
        ...window.siparisPDFIndirici.ayarlar,
        ...request.settings
      };
    }
  }
});
