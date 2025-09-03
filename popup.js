// Popup JavaScript - Arayüz etkileşimleri ve ayar yönetimi
document.addEventListener('DOMContentLoaded', function() {
  // DOM elementleri
  const autoDownloadToggle = document.getElementById('autoDownload');
  const filenameFormatInput = document.getElementById('filenameFormat');
  const notificationsToggle = document.getElementById('notifications');
  const testBtn = document.getElementById('testBtn');
  const settingsBtn = document.getElementById('settingsBtn');
  
  // Status elementleri
  const yemeksepetiStatus = document.getElementById('yemeksepeti-status');
  const yemeksepetiValue = document.getElementById('yemeksepeti-value');
  const trendyolStatus = document.getElementById('trendyol-status');
  const trendyolValue = document.getElementById('trendyol-value');
  const extensionStatus = document.getElementById('extension-status');
  const extensionValue = document.getElementById('extension-value');
  
  // Ayarları yükle
  loadSettings();
  
  // Status güncelle
  updateStatus();
  
  // Event listeners
  autoDownloadToggle.addEventListener('change', saveSettings);
  filenameFormatInput.addEventListener('input', saveSettings);
  notificationsToggle.addEventListener('change', saveSettings);
  
  testBtn.addEventListener('click', testExtension);
  settingsBtn.addEventListener('click', saveSettings);
  
  // Ayarları yükle
  function loadSettings() {
    chrome.storage.sync.get({
      autoDownload: true,
      filenameFormat: 'siparis-{platform}-{tarih}',
      notifications: true
    }, function(items) {
      autoDownloadToggle.checked = items.autoDownload;
      filenameFormatInput.value = items.filenameFormat;
      notificationsToggle.checked = items.notifications;
    });
  }
  
  // Ayarları kaydet
  function saveSettings() {
    const settings = {
      autoDownload: autoDownloadToggle.checked,
      filenameFormat: filenameFormatInput.value,
      notifications: notificationsToggle.checked
    };
    
    chrome.storage.sync.set(settings, function() {
      showNotification('Ayarlar kaydedildi!');
      
      // Content script'e ayar güncellemesi gönder
      chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        if (tabs[0]) {
          chrome.tabs.sendMessage(tabs[0].id, {
            action: 'ayarlarGuncellendi',
            settings: settings
          });
        }
      });
    });
  }
  
  // Status güncelle
  function updateStatus() {
    // Extension status
    extensionStatus.className = 'status-indicator active';
    extensionValue.textContent = 'Aktif';
    
    // Platform status'ları kontrol et
    checkPlatformStatus();
  }
  
  // Platform status'larını kontrol et
  function checkPlatformStatus() {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
      if (tabs[0]) {
        const url = tabs[0].url;
        
        if (url.includes('yemeksepeti')) {
          yemeksepetiStatus.className = 'status-indicator active';
          yemeksepetiValue.textContent = 'Aktif';
        } else {
          yemeksepetiStatus.className = 'status-indicator inactive';
          yemeksepetiValue.textContent = 'Pasif';
        }
        
        if (url.includes('trendyol')) {
          trendyolStatus.className = 'status-indicator active';
          trendyolValue.textContent = 'Aktif';
        } else {
          trendyolStatus.className = 'status-indicator inactive';
          trendyolValue.textContent = 'Pasif';
        }
      }
    });
  }
  
  // Test fonksiyonu
  function testExtension() {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, {
          action: 'testPDF'
        }, function(response) {
          if (chrome.runtime.lastError) {
            showNotification('Test başarısız: Sayfa yüklenmedi');
          } else {
            showNotification('Test başarılı! PDF oluşturuluyor...');
          }
        });
      } else {
        showNotification('Aktif tab bulunamadı');
      }
    });
  }
  
  // Bildirim göster
  function showNotification(message) {
    // Basit toast notification
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: rgba(0,0,0,0.8);
      color: white;
      padding: 12px 20px;
      border-radius: 6px;
      font-size: 14px;
      z-index: 1000;
      animation: slideIn 0.3s ease;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // CSS animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
    `;
    document.head.appendChild(style);
    
    // 3 saniye sonra kaldır
    setTimeout(() => {
      notification.remove();
      style.remove();
    }, 3000);
  }
  
  // Sayfa yüklendiğinde status güncelle
  window.addEventListener('focus', updateStatus);
  
  // Storage değişikliklerini dinle
  chrome.storage.onChanged.addListener(function(changes, namespace) {
    if (namespace === 'sync') {
      loadSettings();
    }
  });
});
