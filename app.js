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

const state = {
  searchQuery: "",
  selectedCategory: "all",
  sortBy: "default"
};

function populateCategories() {
  const categorySelect = document.getElementById("category-filter");
  const categories = [...new Set(books.map((book) => book.category))].sort((a, b) =>
    a.localeCompare(b, "tr-TR")
  );

  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categorySelect.appendChild(option);
  });
}

function getFilteredAndSortedBooks() {
  const query = state.searchQuery.trim().toLocaleLowerCase("tr-TR");

  const filtered = books.filter((book) => {
    const matchesCategory =
      state.selectedCategory === "all" || book.category === state.selectedCategory;

    if (!matchesCategory) {
      return false;
    }

    if (!query) {
      return true;
    }

    const titleMatch = book.title.toLocaleLowerCase("tr-TR").includes(query);
    const authorMatch = book.author.toLocaleLowerCase("tr-TR").includes(query);
    return titleMatch || authorMatch;
  });

  const sorted = [...filtered];
  switch (state.sortBy) {
    case "rating-desc":
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case "rating-asc":
      sorted.sort((a, b) => a.rating - b.rating);
      break;
    case "year-desc":
      sorted.sort((a, b) => b.year - a.year);
      break;
    case "year-asc":
      sorted.sort((a, b) => a.year - b.year);
      break;
    case "title-asc":
      sorted.sort((a, b) => a.title.localeCompare(b.title, "tr-TR"));
      break;
    default:
      break;
  }

  return sorted;
}

function renderStats(list) {
  const totalCountEl = document.getElementById("total-count");
  const avgRatingEl = document.getElementById("avg-rating");
  const visibleCountEl = document.getElementById("visible-count");

  totalCountEl.textContent = books.length;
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

function renderBooks() {
  const list = getFilteredAndSortedBooks();
  const grid = document.getElementById("book-grid");
  const emptyState = document.getElementById("empty-state");

  grid.innerHTML = "";
  list.forEach((book) => {
    grid.appendChild(createBookCard(book));
  });

  emptyState.classList.toggle("hidden", list.length > 0);
  renderStats(list);
}

function resetFilters() {
  state.searchQuery = "";
  state.selectedCategory = "all";
  state.sortBy = "default";

  document.getElementById("search-input").value = "";
  document.getElementById("category-filter").value = "all";
  document.getElementById("sort-select").value = "default";

  renderBooks();
}

document.addEventListener("DOMContentLoaded", () => {
  populateCategories();
  renderBooks();

  document.getElementById("search-input").addEventListener("input", (event) => {
    state.searchQuery = event.target.value;
    renderBooks();
  });

  document.getElementById("category-filter").addEventListener("change", (event) => {
    state.selectedCategory = event.target.value;
    renderBooks();
  });

  document.getElementById("sort-select").addEventListener("change", (event) => {
    state.sortBy = event.target.value;
    renderBooks();
  });

  document.getElementById("reset-filters-btn").addEventListener("click", resetFilters);
  document.getElementById("empty-reset-btn").addEventListener("click", resetFilters);
});
