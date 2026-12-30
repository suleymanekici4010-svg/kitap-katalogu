(function () {
  function normalizeTr(text) {
    return String(text || "").toLocaleLowerCase("tr-TR").trim();
  }

  function appendMessage(role, text, matchedBooks = []) {
    const container = document.getElementById("ai-messages");
    const msg = document.createElement("div");
    msg.className = `ai-msg ${role}`;

    const textEl = document.createElement("div");
    textEl.textContent = text;
    msg.appendChild(textEl);

    if (matchedBooks.length > 0) {
      const linksWrap = document.createElement("div");
      linksWrap.className = "ai-book-links";

      matchedBooks.slice(0, 3).forEach((book) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ai-book-link";
        btn.textContent = `📖 ${book.title} — ${book.author} (★ ${Number(book.rating).toFixed(1)})`;
        btn.addEventListener("click", () => {
          if (typeof openDetailModal === "function") {
            openDetailModal(book.id);
          }
        });
        linksWrap.appendChild(btn);
      });

      msg.appendChild(linksWrap);
    }

    container.appendChild(msg);
    container.scrollTop = container.scrollHeight;
  }

  function generateAiReply(rawQuery) {
    const q = normalizeTr(rawQuery);
    const allBooks = BookStore.getBooks();

    if (!q) {
      return { text: "Lütfen bir soru veya kitap tercihi yazın.", books: [] };
    }

    if (/^(merhaba|selam|slm|hey|günaydın|iyi akşamlar)/.test(q)) {
      return {
        text: "Merhaba! Ben AI Kitap Asistanınızım. Size kategoriye, sayfa sayısına veya favorilerinize göre kitap önerebilir, katalogdaki kitapları özetleyebilirim.",
        books: []
      };
    }

    if (q.includes("favori")) {
      const favIds = state && state.favorites ? state.favorites : new Set();
      if (favIds.size === 0) {
        const topBooks = [...allBooks].sort((a, b) => b.rating - a.rating).slice(0, 3);
        return {
          text: "Henüz favori kitabınız yok. Başlangıç olarak en yüksek puanlı şu kitapları inceleyebilirsiniz:",
          books: topBooks
        };
      }

      const favCategories = new Set(
        allBooks.filter((b) => favIds.has(b.id)).map((b) => b.category)
      );
      const recs = allBooks
        .filter((b) => !favIds.has(b.id) && favCategories.has(b.category))
        .sort((a, b) => b.rating - a.rating);

      if (recs.length > 0) {
        return {
          text: `Favori kategorilerinize (${[...favCategories].join(", ")}) göre henüz favorilemediğiniz şu kitapları öneririm:`,
          books: recs.slice(0, 3)
        };
      }

      const fallback = allBooks
        .filter((b) => !favIds.has(b.id))
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 3);
      return {
        text: "Favori kategorilerinizdeki tüm kitapları beğenmişsiniz! Katalogdaki en yüksek puanlı diğer öneriler:",
        books: fallback
      };
    }

    if (q.includes("kısa") || q.includes("ince") || q.includes("hızlı")) {
      const shortBooks = [...allBooks]
        .filter((b) => Number(b.pages) <= 300)
        .sort((a, b) => a.pages - b.pages);
      return {
        text: "Hızlıca okuyabileceğiniz 300 sayfa altındaki en iyi kitaplar:",
        books: shortBooks.slice(0, 3)
      };
    }

    if (q.includes("en iyi") || q.includes("yüksek") || q.includes("puan")) {
      const topBooks = [...allBooks].sort((a, b) => b.rating - a.rating).slice(0, 3);
      return {
        text: "Katalogdaki en yüksek puanlı ilk 3 kitap:",
        books: topBooks
      };
    }

    const directMatch = allBooks.find(
      (b) => normalizeTr(b.title).includes(q) || q.includes(normalizeTr(b.title))
    );
    if (directMatch) {
      return {
        text: `"${directMatch.title}" (${directMatch.author}, ${directMatch.year}) — ${directMatch.pages} sayfa, ★ ${Number(directMatch.rating).toFixed(1)}. Özet: ${directMatch.summary}`,
        books: [directMatch]
      };
    }

    const words = q.split(/\s+/).filter((w) => w.length > 2);
    const scored = allBooks
      .map((book) => {
        const haystack = normalizeTr(
          `${book.title} ${book.author} ${book.category} ${book.summary}`
        );
        let score = 0;
        words.forEach((word) => {
          if (haystack.includes(word)) score += 2;
        });
        if (normalizeTr(book.category).includes(q)) score += 3;
        return { book, score };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score || b.book.rating - a.book.rating);

    if (scored.length > 0) {
      return {
        text: "İsteğinize en uygun bulduğum kitaplar:",
        books: scored.slice(0, 3).map((item) => item.book)
      };
    }

    if (q.includes("öner") || q.includes("tavsiye") || q.includes("kitap")) {
      const randomPick = [...allBooks]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 3);
      return {
        text: "Size puanı yüksek şu seçkin kitapları önerebilirim:",
        books: randomPick
      };
    }

    return {
      text: "Bunu tam anlayamadım ama 'Distopya öner', 'Kısa kitaplar' veya bir kitap adı yazarak benden yardım alabilirsiniz.",
      books: []
    };
  }

  document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById("ai-toggle-btn");
    const closeBtn = document.getElementById("ai-close-btn");
    const panel = document.getElementById("ai-chat-panel");
    const form = document.getElementById("ai-chat-form");
    const input = document.getElementById("ai-chat-input");

    appendMessage(
      "bot",
      "Merhaba! Ben AI Kitap Asistanı. Ne tür bir kitap arıyorsunuz? Aşağıdaki hızlı butonları da kullanabilirsiniz."
    );

    function togglePanel(forceOpen) {
      const shouldOpen =
        typeof forceOpen === "boolean" ? forceOpen : panel.classList.contains("hidden");
      panel.classList.toggle("hidden", !shouldOpen);
      toggleBtn.setAttribute("aria-expanded", String(shouldOpen));
      if (shouldOpen) input.focus();
    }

    toggleBtn.addEventListener("click", () => togglePanel());
    closeBtn.addEventListener("click", () => togglePanel(false));

    function sendQuery(text) {
      const trimmed = text.trim();
      if (!trimmed) return;
      appendMessage("user", trimmed);
      const reply = generateAiReply(trimmed);
      appendMessage("bot", reply.text, reply.books);
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      sendQuery(input.value);
      input.value = "";
    });

    document.querySelectorAll(".ai-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        sendQuery(chip.dataset.prompt || chip.textContent);
      });
    });
  });
})();
