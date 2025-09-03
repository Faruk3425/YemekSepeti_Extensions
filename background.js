// Background service worker - PDF oluşturma ve indirme işlemleri
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'pdfOlustur') {
    pdfOlusturVeIndir(request.data);
  }
});

async function pdfOlusturVeIndir(data) {
  try {
    console.log('PDF oluşturuluyor:', data.filename);
    
    // HTML içeriğini PDF'e çevir
    const pdfBlob = await htmlToPdf(data.content);
    
    // PDF'i indir
    const url = URL.createObjectURL(pdfBlob);
    
    chrome.downloads.download({
      url: url,
      filename: data.filename,
      saveAs: false
    }, (downloadId) => {
      if (chrome.runtime.lastError) {
        console.error('İndirme hatası:', chrome.runtime.lastError);
      } else {
        console.log('PDF başarıyla indirildi, ID:', downloadId);
        // URL'i temizle
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }
    });
    
  } catch (error) {
    console.error('PDF oluşturma hatası:', error);
  }
}

async function htmlToPdf(htmlContent) {
  try {
    // HTML'i PDF'e çevirmek için jsPDF kullan
    // Eğer jsPDF yüklü değilse, alternatif yöntem kullan
    
    // Yöntem 1: jsPDF ile (eğer yüklüyse)
    if (typeof jsPDF !== 'undefined') {
      return await jsPDFToPdf(htmlContent);
    }
    
    // Yöntem 2: Print API ile
    return await printApiToPdf(htmlContent);
    
  } catch (error) {
    console.error('HTML to PDF hatası:', error);
    // Hata durumunda basit HTML dosyası olarak indir
    return new Blob([htmlContent], { type: 'text/html' });
  }
}

async function jsPDFToPdf(htmlContent) {
  // jsPDF kullanarak PDF oluştur
  const { jsPDF } = await import('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
  
  const doc = new jsPDF();
  
  // HTML'i PDF'e ekle
  doc.html(htmlContent, {
    callback: function (doc) {
      return doc.output('blob');
    },
    x: 10,
    y: 10
  });
  
  return doc.output('blob');
}

async function printApiToPdf(htmlContent) {
  // Print API kullanarak PDF oluştur
  return new Promise((resolve, reject) => {
    try {
      // HTML içeriğini yeni bir tab'da aç
      chrome.tabs.create({
        url: 'data:text/html;charset=utf-8,' + encodeURIComponent(htmlContent),
        active: false
      }, (tab) => {
        // Tab yüklendiğinde print komutunu çalıştır
        chrome.tabs.onUpdated.addListener(function listener(tabId, changeInfo) {
          if (tabId === tab.id && changeInfo.status === 'complete') {
            chrome.tabs.onUpdated.removeListener(listener);
            
            // Print komutunu çalıştır
            chrome.tabs.sendMessage(tab.id, { action: 'print' }, (response) => {
              if (chrome.runtime.lastError) {
                // Print mesajı başarısız olursa, tab'ı kapat ve hata ver
                chrome.tabs.remove(tab.id);
                reject(new Error('Print komutu çalıştırılamadı'));
              }
            });
            
            // Tab'ı kapat
            setTimeout(() => {
              chrome.tabs.remove(tab.id);
            }, 2000);
          }
        });
      });
      
      // Şimdilik basit HTML blob döndür
      resolve(new Blob([htmlContent], { type: 'text/html' }));
      
    } catch (error) {
      reject(error);
    }
  });
}

// Extension yüklendiğinde
chrome.runtime.onInstalled.addListener(() => {
  console.log('Sipariş PDF İndirici extension yüklendi');
});

// Extension güncellendiğinde
chrome.runtime.onUpdateAvailable.addListener(() => {
  console.log('Extension güncellemesi mevcut');
});
