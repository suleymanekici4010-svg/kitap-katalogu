# Yapay Zekâ Kullanım Günlüğü (`ai-log.md`)

## 1. Kullanılan Yapay Zekâ Aracı
- **Araç:** Google Antigravity (AI Kodlama Asistanı)
- **Kullanım Amacı:** Kitap Kataloğu web projesine yapay zekâ destekli akıllı öneri ve sohbet asistanı özelliğinin tasarlanması, kodlanması, test edilmesi ve GitHub Pages uyumlu hale getirilmesi.

## 2. Eklenen Yapay Zekâ Özelliği
- **Özellik Adı:** 🤖 **AI Kitap Asistanı (Akıllı Öneri & Analiz Chatbotu)**
- **Dosyalar:** `index.html`, `style.css`, `ai-assistant.js`
- **Özelliğin İşlevleri:**
  - Sayfanın sağ alt köşesinde açılır/kapanır sohbet penceresi olarak çalışır.
  - Kullanıcının doğal Türkçe sorularını (kategori, sayfa uzunluğu, puan, kitap adı, yazar veya favori tercihleri) analiz ederek katalogdaki en uygun kitapları önerir.
  - Kullanıcının favori listesini (`localStorage`) inceleyerek kişiselleştirilmiş kitap önerileri sunar.
  - Önerilen kitaplara tıklandığında doğrudan kitap detay penceresini açar.
  - Hızlı soru butonları (`Kitap Öner`, `En İyiler`, `Kısa Kitap`, `Favori Önerisi`) ile tek tıkla etkileşim sağlar.
  - Tamamen istemci tarafında (client-side) çalıştığı için API anahtarı gerektirmez ve GitHub Pages üzerinde sorunsuz çalışır.

## 3. Yapay Zekâdan Nasıl Yararlanıldı?
- **Mimari ve Arayüz Tasarımı:** Mevcut sitenin renk paleti ve kart yapısıyla uyumlu yüzen chatbot arayüzünün HTML ve CSS yapısının oluşturulmasında yararlanıldı.
- **Doğal Dil / Niyet Analizi Mantığı:** Türkçe anahtar kelime eşleştirme, puanlama ve favori tabanlı öneri algoritmasının (`ai-assistant.js`) yazımında yararlanıldı.
- **Sürüm Kontrolü ve Yayınlama:** Değişikliklerin açıklayıcı commit mesajlarıyla GitHub'a aktarılması ve GitHub Pages üzerinden canlıya alınması süreçlerinde destek alındı.
