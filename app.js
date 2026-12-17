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

const STORAGE_KEYS = {
  favorites: "kitapKatalogu_favorites",
  read: "kitapKatalogu_read",
  customBooks: "kitapKatalogu_customBooks"
};

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Depolama erişimi kısıtlıysa sessizce yoksay
  }
}

const catalogBooks = [...books, ...loadJson(STORAGE_KEYS.customBooks, [])];

const state = {
  searchQuery: "",
  selectedCategory: "all",
  sortBy: "default",
  onlyFavorites: false,
  favorites: new Set(loadJson(STORAGE_KEYS.favorites, [])),
  readBooks: new Set(loadJson(STORAGE_KEYS.read, [])),
  activeDetailId: null
};

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = String(text);
  return div.innerHTML;
}

function showToast(message) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 2600);
}

function populateCategories() {
  const categorySelect = document.getElementById("category-filter");
  const currentValue = categorySelect.value;
  categorySelect.innerHTML = '<option value="all">Tüm Kategoriler</option>';

  const categories = [...new Set(catalogBooks.map((book) => book.category))].sort((a, b) =>
    a.localeCompare(b, "tr-TR")
  );

  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categorySelect.appendChild(option);
  });

  if (categories.includes(currentValue)) {
    categorySelect.value = currentValue;
  }
}

function getFilteredAndSortedBooks() {
  const query = state.searchQuery.trim().toLocaleLowerCase("tr-TR");

  const filtered = catalogBooks.filter((book) => {
    if (state.onlyFavorites && !state.favorites.has(book.id)) {
      return false;
    }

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
  document.getElementById("total-count").textContent = catalogBooks.length;
  document.getElementById("visible-count").textContent = `${list.length} kitap gösteriliyor`;
  document.getElementById("fav-count").textContent = state.favorites.size;
  document.getElementById("read-count").textContent = state.readBooks.size;

  const avgRatingEl = document.getElementById("avg-rating");
  if (list.length === 0) {
    avgRatingEl.textContent = "0.0";
    return;
  }

  const totalRating = list.reduce((sum, book) => sum + book.rating, 0);
  avgRatingEl.textContent = (totalRating / list.length).toFixed(1);
}

function toggleFavorite(bookId) {
  const book = catalogBooks.find((item) => item.id === bookId);
  if (!book) return;

  if (state.favorites.has(bookId)) {
    state.favorites.delete(bookId);
    showToast(`"${book.title}" favorilerden çıkarıldı.`);
  } else {
    state.favorites.add(bookId);
    showToast(`"${book.title}" favorilere eklendi.`);
  }

  saveJson(STORAGE_KEYS.favorites, [...state.favorites]);
  renderBooks();
  if (state.activeDetailId === bookId) {
    openDetailModal(bookId);
  }
}

function toggleReadStatus(bookId) {
  const book = catalogBooks.find((item) => item.id === bookId);
  if (!book) return;

  if (state.readBooks.has(bookId)) {
    state.readBooks.delete(bookId);
    showToast(`"${book.title}" okunacak olarak işaretlendi.`);
  } else {
    state.readBooks.add(bookId);
    showToast(`"${book.title}" okundu olarak işaretlendi.`);
  }

  saveJson(STORAGE_KEYS.read, [...state.readBooks]);
  renderBooks();
  if (state.activeDetailId === bookId) {
    openDetailModal(bookId);
  }
}

function createBookCard(book) {
  const card = document.createElement("article");
  card.className = "book-card";

  const isFav = state.favorites.has(book.id);
  const isRead = state.readBooks.has(book.id);

  card.innerHTML = `
    <div class="card-top">
      <span class="category-tag">${escapeHtml(book.category)}</span>
      <div class="card-badges">
        ${isRead ? '<span class="read-pill">✓ Okundu</span>' : ""}
        <span class="rating-badge">★ ${book.rating.toFixed(1)}</span>
      </div>
    </div>
    <div>
      <h3 class="book-title">${escapeHtml(book.title)}</h3>
      <p class="book-author">${escapeHtml(book.author)}</p>
    </div>
    <p class="book-summary">${escapeHtml(book.summary)}</p>
    <div class="card-meta">
      <span>Yayın: ${book.year}</span>
      <span>${book.pages} sayfa</span>
    </div>
    <div class="card-actions">
      <button type="button" class="action-btn ${isFav ? "is-favorite" : ""}" data-action="fav" data-id="${book.id}">
        ${isFav ? "♥ Favoride" : "♡ Favori"}
      </button>
      <button type="button" class="action-btn ${isRead ? "is-read" : ""}" data-action="read" data-id="${book.id}">
        ${isRead ? "✓ Okundu" : "Okudum"}
      </button>
      <button type="button" class="action-btn" data-action="detail" data-id="${book.id}">
        İncele
      </button>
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

function openModal(modalId) {
  document.getElementById(modalId).classList.remove("hidden");
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.add("hidden");
  if (modalId === "detail-modal") {
    state.activeDetailId = null;
  }
}

function openDetailModal(bookId) {
  const book = catalogBooks.find((item) => item.id === bookId);
  if (!book) return;

  state.activeDetailId = bookId;
  const isFav = state.favorites.has(bookId);
  const isRead = state.readBooks.has(bookId);

  document.getElementById("detail-modal-category").textContent = book.category;
  document.getElementById("detail-modal-title").textContent = book.title;
  document.getElementById("detail-modal-author").textContent = book.author;
  document.getElementById("detail-modal-rating").textContent = `★ ${book.rating.toFixed(1)}`;
  document.getElementById("detail-modal-year").textContent = `Yayın: ${book.year}`;
  document.getElementById("detail-modal-pages").textContent = `${book.pages} sayfa`;
  document.getElementById("detail-modal-summary").textContent = book.summary;

  const favBtn = document.getElementById("detail-fav-btn");
  favBtn.textContent = isFav ? "♥ Favorilerden Çıkar" : "♡ Favorilere Ekle";

  const readBtn = document.getElementById("detail-read-btn");
  readBtn.textContent = isRead ? "✓ Okundu İşaretini Kaldır" : "Okundu Olarak İşaretle";

  openModal("detail-modal");
}

function handleAddBookSubmit(event) {
  event.preventDefault();

  const title = document.getElementById("new-title").value.trim();
  const author = document.getElementById("new-author").value.trim();
  const category = document.getElementById("new-category").value.trim();
  const year = Number(document.getElementById("new-year").value);
  const pages = Number(document.getElementById("new-pages").value);
  const rating = Number(document.getElementById("new-rating").value);
  const summary = document.getElementById("new-summary").value.trim();

  if (!title || !author || !category || !summary) {
    return;
  }

  const nextId = catalogBooks.reduce((max, item) => Math.max(max, item.id), 0) + 1;
  const newBook = { id: nextId, title, author, category, year, pages, rating, summary };

  catalogBooks.unshift(newBook);
  const savedCustom = loadJson(STORAGE_KEYS.customBooks, []);
  savedCustom.unshift(newBook);
  saveJson(STORAGE_KEYS.customBooks, savedCustom);

  populateCategories();
  renderBooks();
  event.target.reset();
  closeModal("add-book-modal");
  showToast(`"${newBook.title}" kataloğa eklendi.`);
}

function resetFilters() {
  state.searchQuery = "";
  state.selectedCategory = "all";
  state.sortBy = "default";
  state.onlyFavorites = false;

  document.getElementById("search-input").value = "";
  document.getElementById("category-filter").value = "all";
  document.getElementById("sort-select").value = "default";

  const favToggleBtn = document.getElementById("favorites-toggle-btn");
  favToggleBtn.classList.remove("is-active");
  favToggleBtn.setAttribute("aria-pressed", "false");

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

  document.getElementById("favorites-toggle-btn").addEventListener("click", (event) => {
    state.onlyFavorites = !state.onlyFavorites;
    event.currentTarget.classList.toggle("is-active", state.onlyFavorites);
    event.currentTarget.setAttribute("aria-pressed", String(state.onlyFavorites));
    renderBooks();
  });

  document.getElementById("book-grid").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const bookId = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "fav") toggleFavorite(bookId);
    if (action === "read") toggleReadStatus(bookId);
    if (action === "detail") openDetailModal(bookId);
  });

  document.getElementById("detail-fav-btn").addEventListener("click", () => {
    if (state.activeDetailId !== null) toggleFavorite(state.activeDetailId);
  });

  document.getElementById("detail-read-btn").addEventListener("click", () => {
    if (state.activeDetailId !== null) toggleReadStatus(state.activeDetailId);
  });

  document.getElementById("open-add-modal-btn").addEventListener("click", () => {
    openModal("add-book-modal");
  });

  document.getElementById("add-book-form").addEventListener("submit", handleAddBookSubmit);

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) {
        closeModal(backdrop.id);
      }
    });
  });

  document.getElementById("reset-filters-btn").addEventListener("click", resetFilters);
  document.getElementById("empty-reset-btn").addEventListener("click", resetFilters);
});
