const adminState = {
  searchQuery: "",
  editingId: null
};

function showToast(message) {
  const container = document.getElementById("admin-toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 2600);
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = String(text);
  return div.innerHTML;
}

function renderDashboard(list) {
  document.getElementById("admin-total-books").textContent = list.length;

  const categories = new Set(list.map((book) => book.category));
  document.getElementById("admin-total-categories").textContent = categories.size;

  const totalPages = list.reduce((sum, book) => sum + Number(book.pages || 0), 0);
  document.getElementById("admin-total-pages").textContent = totalPages.toLocaleString("tr-TR");

  const avgEl = document.getElementById("admin-avg-rating");
  if (list.length === 0) {
    avgEl.textContent = "0.0";
  } else {
    const avg = list.reduce((sum, book) => sum + Number(book.rating || 0), 0) / list.length;
    avgEl.textContent = avg.toFixed(1);
  }

  const recentList = document.getElementById("recent-books-list");
  recentList.innerHTML = "";
  const recentItems = list.slice(0, 5);

  if (recentItems.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "recent-meta";
    emptyLi.textContent = "Henüz kayıt bulunmuyor.";
    recentList.appendChild(emptyLi);
    return;
  }

  recentItems.forEach((book) => {
    const li = document.createElement("li");
    li.className = "recent-item";
    li.innerHTML = `
      <div>
        <strong>#${book.id} — ${escapeHtml(book.title)}</strong>
        <div class="recent-meta">${escapeHtml(book.author)} · ${escapeHtml(book.category)}</div>
      </div>
      <span class="recent-meta">★ ${Number(book.rating).toFixed(1)}</span>
    `;
    recentList.appendChild(li);
  });
}

function renderTable(list) {
  const query = adminState.searchQuery.trim().toLocaleLowerCase("tr-TR");
  const filtered = list.filter((book) => {
    if (!query) return true;
    return (
      String(book.id).includes(query) ||
      book.title.toLocaleLowerCase("tr-TR").includes(query) ||
      book.author.toLocaleLowerCase("tr-TR").includes(query) ||
      book.category.toLocaleLowerCase("tr-TR").includes(query)
    );
  });

  const tbody = document.getElementById("books-table-body");
  const emptyEl = document.getElementById("table-empty");
  document.getElementById("table-count-label").textContent = `${filtered.length} kayıt listeleniyor`;

  tbody.innerHTML = "";
  filtered.forEach((book) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>#${book.id}</td>
      <td><strong>${escapeHtml(book.title)}</strong></td>
      <td>${escapeHtml(book.author)}</td>
      <td>${escapeHtml(book.category)}</td>
      <td>${book.year}</td>
      <td>${book.pages}</td>
      <td>★ ${Number(book.rating).toFixed(1)}</td>
      <td>
        <div class="table-actions">
          <button type="button" class="btn-edit" data-action="edit" data-id="${book.id}">Düzenle</button>
          <button type="button" class="btn-delete" data-action="delete" data-id="${book.id}">Sil</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  emptyEl.classList.toggle("hidden", filtered.length > 0);
}

function refreshAdminUI() {
  const books = BookStore.getBooks();
  renderDashboard(books);
  renderTable(books);
}

function resetFormMode() {
  adminState.editingId = null;
  document.getElementById("book-id").value = "";
  document.getElementById("admin-book-form").reset();
  document.getElementById("form-title").textContent = "Yeni Kitap Ekle";
  document.getElementById("submit-btn").textContent = "Kaydı Ekle";
  document.getElementById("edit-mode-badge").classList.add("hidden");
  document.getElementById("cancel-edit-btn").classList.add("hidden");
  hideFormError();
}

function showFormError(message) {
  const errorEl = document.getElementById("form-error");
  errorEl.textContent = message;
  errorEl.classList.remove("hidden");
}

function hideFormError() {
  const errorEl = document.getElementById("form-error");
  errorEl.textContent = "";
  errorEl.classList.add("hidden");
}

function startEdit(bookId) {
  const book = BookStore.getBooks().find((item) => item.id === bookId);
  if (!book) return;

  adminState.editingId = book.id;
  document.getElementById("book-id").value = book.id;
  document.getElementById("book-title").value = book.title;
  document.getElementById("book-author").value = book.author;
  document.getElementById("book-category").value = book.category;
  document.getElementById("book-year").value = book.year;
  document.getElementById("book-pages").value = book.pages;
  document.getElementById("book-rating").value = book.rating;
  document.getElementById("book-summary").value = book.summary;

  document.getElementById("form-title").textContent = `Kitap Güncelle (ID: #${book.id})`;
  document.getElementById("submit-btn").textContent = "Değişiklikleri Kaydet";
  document.getElementById("edit-mode-badge").classList.remove("hidden");
  document.getElementById("cancel-edit-btn").classList.remove("hidden");
  hideFormError();

  document.getElementById("form-section").scrollIntoView({ behavior: "smooth" });
}

function handleDelete(bookId) {
  const book = BookStore.getBooks().find((item) => item.id === bookId);
  if (!book) return;

  const confirmed = window.confirm(
    `"${book.title}" (ID: #${book.id}) kaydını silmek istediğinize emin misiniz?`
  );
  if (!confirmed) return;

  BookStore.deleteBook(bookId);
  if (adminState.editingId === bookId) {
    resetFormMode();
  }
  refreshAdminUI();
  showToast(`"${book.title}" kaydı silindi.`);
}

function handleFormSubmit(event) {
  event.preventDefault();
  hideFormError();

  const title = document.getElementById("book-title").value.trim();
  const author = document.getElementById("book-author").value.trim();
  const category = document.getElementById("book-category").value.trim();
  const year = Number(document.getElementById("book-year").value);
  const pages = Number(document.getElementById("book-pages").value);
  const rating = Number(document.getElementById("book-rating").value);
  const summary = document.getElementById("book-summary").value.trim();

  if (!title || !author || !category || !summary) {
    showFormError("Lütfen tüm zorunlu metin alanlarını doldurun.");
    return;
  }

  if (!Number.isFinite(year) || year < 1400 || year > 2026) {
    showFormError("Lütfen 1400 ile 2026 arasında geçerli bir yayın yılı girin.");
    return;
  }

  if (!Number.isFinite(pages) || pages < 1) {
    showFormError("Sayfa sayısı en az 1 olmalıdır.");
    return;
  }

  if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
    showFormError("Puan 1.0 ile 5.0 arasında olmalıdır.");
    return;
  }

  const payload = { title, author, category, year, pages, rating, summary };

  if (adminState.editingId !== null) {
    BookStore.updateBook(adminState.editingId, payload);
    showToast(`"${title}" kaydı güncellendi.`);
  } else {
    BookStore.addBook(payload);
    showToast(`"${title}" kataloğa eklendi.`);
  }

  resetFormMode();
  refreshAdminUI();
}

document.addEventListener("DOMContentLoaded", () => {
  refreshAdminUI();

  document.getElementById("admin-book-form").addEventListener("submit", handleFormSubmit);
  document.getElementById("cancel-edit-btn").addEventListener("click", resetFormMode);

  document.getElementById("admin-search").addEventListener("input", (event) => {
    adminState.searchQuery = event.target.value;
    renderTable(BookStore.getBooks());
  });

  document.getElementById("books-table-body").addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-action]");
    if (!btn) return;

    const bookId = Number(btn.dataset.id);
    if (btn.dataset.action === "edit") startEdit(bookId);
    if (btn.dataset.action === "delete") handleDelete(bookId);
  });

  document.querySelectorAll(".sidebar-nav .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".sidebar-nav .nav-link").forEach((item) => {
        item.classList.remove("active");
      });
      link.classList.add("active");
    });
  });
});
