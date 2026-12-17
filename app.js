const books = [
  {
    id: 1,
    title: "Suç ve Ceza",
    author: "Fyodor Dostoyevski",
    category: "Klasik",
    year: 1866,
    pages: 687,
    rating: 4.9,
    summary: "Yoksul bir hukuk öğrencisi olan Raskolnikov'un vicdanı ve ahlaki sınırlarıyla yüzleşmesini konu alır."
  },
  {
    id: 2,
    title: "1984",
    author: "George Orwell",
    category: "Distopya",
    year: 1949,
    pages: 352,
    rating: 4.8,
    summary: "Gözetim toplumunda özgür düşünce ve bireyselliğin nasıl bastırıldığını anlatan çarpıcı bir roman."
  },
  {
    id: 3,
    title: "Dune",
    author: "Frank Herbert",
    category: "Bilim Kurgu",
    year: 1965,
    pages: 712,
    rating: 4.8,
    summary: "Çöl gezegeni Arrakis üzerindeki güç mücadelesini, ekolojiyi ve kaderi işleyen epik bilim kurgu eseri."
  },
  {
    id: 4,
    title: "Kürk Mantolu Madonna",
    author: "Sabahattin Ali",
    category: "Türk Edebiyatı",
    year: 1943,
    pages: 160,
    rating: 4.7,
    summary: "Raif Efendi'nin Berlin'de yaşadığı unutulmaz aşkı ve iç dünyasını zarif bir dille anlatır."
  },
  {
    id: 5,
    title: "Sapiens",
    author: "Yuval Noah Harari",
    category: "Tarih & Bilim",
    year: 2011,
    pages: 412,
    rating: 4.6,
    summary: "İnsan türünün bilişsel, tarımsal ve bilimsel devrimler boyunca geçirdiği dönüşümü inceler."
  },
  {
    id: 6,
    title: "Simyacı",
    author: "Paulo Coelho",
    category: "Roman",
    year: 1988,
    pages: 184,
    rating: 4.5,
    summary: "Endülüslü çoban Santiago'nun kişisel menkıbesini bulmak için çıktığı yolculuğu anlatır."
  },
  {
    id: 7,
    title: "Temiz Kod (Clean Code)",
    author: "Robert C. Martin",
    category: "Yazılım",
    year: 2008,
    pages: 464,
    rating: 4.7,
    summary: "Okunabilir, sürdürülebilir ve kaliteli yazılım geliştirme prensiplerini örneklerle açıklar."
  },
  {
    id: 8,
    title: "Saatleri Ayarlama Enstitüsü",
    author: "Ahmet Hamdi Tanpınar",
    category: "Türk Edebiyatı",
    year: 1961,
    pages: 382,
    rating: 4.8,
    summary: "Modernleşme sürecindeki toplumun Doğu-Batı ikilemini ince bir mizahla ele alır."
  },
  {
    id: 9,
    title: "Cesur Yeni Dünya",
    author: "Aldous Huxley",
    category: "Distopya",
    year: 1932,
    pages: 272,
    rating: 4.6,
    summary: "Teknoloji ve tüketim odaklı yapay mutluluk düzeninin bireyi nasıl şekillendirdiğini sorgular."
  },
  {
    id: 10,
    title: "Atomik Alışkanlıklar",
    author: "James Clear",
    category: "Kişisel Gelişim",
    year: 2018,
    pages: 320,
    rating: 4.7,
    summary: "Küçük günlük değişikliklerin uzun vadede nasıl büyük sonuçlar doğurduğunu bilimsel temellerle anlatır."
  }
];

function renderStats(list) {
  const totalCountEl = document.getElementById("total-count");
  const avgRatingEl = document.getElementById("avg-rating");
  const visibleCountEl = document.getElementById("visible-count");

  totalCountEl.textContent = list.length;
  visibleCountEl.textContent = `${list.length} kitap gösteriliyor`;

  if (list.length === 0) {
    avgRatingEl.textContent = "0.0";
    return;
  }

  const totalRating = list.reduce((sum, book) => sum + book.rating, 0);
  avgRatingEl.textContent = (totalRating / list.length).toFixed(1);
}

function createBookCard(book) {
  const card = document.createElement("article");
  card.className = "book-card";

  card.innerHTML = `
    <div class="card-top">
      <span class="category-tag">${book.category}</span>
      <span class="rating-badge">★ ${book.rating.toFixed(1)}</span>
    </div>
    <div>
      <h3 class="book-title">${book.title}</h3>
      <p class="book-author">${book.author}</p>
    </div>
    <p class="book-summary">${book.summary}</p>
    <div class="card-meta">
      <span>Yayın: ${book.year}</span>
      <span>${book.pages} sayfa</span>
    </div>
  `;

  return card;
}

function renderBooks(list) {
  const grid = document.getElementById("book-grid");
  grid.innerHTML = "";

  list.forEach((book) => {
    grid.appendChild(createBookCard(book));
  });

  renderStats(list);
}

document.addEventListener("DOMContentLoaded", () => {
  renderBooks(books);
});
