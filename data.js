const DEFAULT_BOOKS = [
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

const BOOK_STORAGE_KEY = "kitapKatalogu_books";

const BookStore = {
  getBooks() {
    try {
      const raw = localStorage.getItem(BOOK_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Depolama erişimi kısıtlıysa varsayılan listeyi kullan
    }
    this.saveBooks(DEFAULT_BOOKS);
    return [...DEFAULT_BOOKS];
  },

  saveBooks(list) {
    try {
      localStorage.setItem(BOOK_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Depolama erişimi kısıtlıysa sessizce yoksay
    }
  },

  addBook(bookData) {
    const list = this.getBooks();
    const nextId = list.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
    const newBook = {
      id: nextId,
      ...bookData,
      createdAt: new Date().toISOString()
    };
    list.unshift(newBook);
    this.saveBooks(list);
    return newBook;
  },

  updateBook(id, updatedData) {
    const list = this.getBooks();
    const index = list.findIndex((item) => item.id === id);
    if (index === -1) return null;

    list[index] = { ...list[index], ...updatedData, id };
    this.saveBooks(list);
    return list[index];
  },

  deleteBook(id) {
    const list = this.getBooks();
    const filtered = list.filter((item) => item.id !== id);
    this.saveBooks(filtered);
    return filtered;
  }
};
