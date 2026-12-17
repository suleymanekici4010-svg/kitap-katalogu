# Kitap Kataloğu Uygulaması

Modern ve sade bir kitap ve okuma listesi kataloğu web uygulaması.

## Özellikler
- **Kitap Kataloğu:** Kitapları yazar, kategori, yayın yılı, sayfa sayısı ve puan bilgisiyle listeler.
- **Arama:** Kitap adı ve yazar adına göre büyük/küçük harf duyarsız anlık arama (`feature/arama-ve-filtreleme`).
- **Filtreleme ve Sıralama:** Kategoriye göre filtreleme; puan, yayın yılı ve başlığa (A-Z) göre sıralama (`feature/arama-ve-filtreleme`).
- **Kullanıcı Etkileşimi:** Favorilere ekleme, "Sadece Favoriler" filtresi, okundu durumu takibi, kitap detay modalı, yeni kitap ekleme formu, `localStorage` kalıcılığı ve toast bildirimleri (`feature/kullanici-etkilesimi`).

## Branch Yapısı
- `main`: Ana kararlı sürüm
- `feature/arama-ve-filtreleme`: Arama, kategori filtreleme ve sıralama özellikleri
- `feature/kullanici-etkilesimi`: Favoriler, okundu takibi, detay/ekleme modalları ve dokümantasyon güncellemesi

## Çalıştırma
`index.html` dosyasını tarayıcıda açarak uygulamayı doğrudan çalıştırabilirsiniz.
