const books = [
  {
    id: 1,
    title: "உயிர்த்தெழும் நம்பிக்கை",
    category: "devotional",
    description:
      "A devotional guide to grow in hope, prayer, and trust in Christ during daily challenges.",
    excerpt:
      "When faith feels weak, God's promises remain strong. This devotional helps readers return to scripture, prayer, and steady hope in every season.",
    downloadUrl: "#"
  },
  {
    id: 2,
    title: "வேதப்பயணம்",
    category: "bible-study",
    description:
      "Practical Bible study lessons that explain key passages for churches, families, and youth groups.",
    excerpt:
      "Scripture is not only to be read, but lived. This book offers easy study patterns, reflection questions, and Tamil examples for group discussions.",
    downloadUrl: "#"
  },
  {
    id: 3,
    title: "குடும்ப ஜெப வழிகாட்டி",
    category: "family",
    description:
      "A family-focused book with prayer patterns and biblical counsel for marriage and parenting.",
    excerpt:
      "Homes become stronger when families pray together. This title provides weekly prayer themes and short readings to build unity in Christ.",
    downloadUrl: "#"
  },
  {
    id: 4,
    title: "ஜெபத்தின் ஆழம்",
    category: "prayer",
    description:
      "An inspiring book on personal prayer life, intercession, and waiting on God with faith.",
    excerpt:
      "Prayer is the breath of spiritual life. This book leads readers from routine prayer to a deeper and more obedient walk with God.",
    downloadUrl: "#"
  },
  {
    id: 5,
    title: "இளைஞருக்கான கிருபை",
    category: "devotional",
    description:
      "Short devotionals for students and young adults who want to follow Jesus with courage.",
    excerpt:
      "Young believers face many decisions. This book encourages them to pursue holiness, wisdom, and purpose through biblical truth.",
    downloadUrl: "#"
  },
  {
    id: 6,
    title: "சங்கீதங்களின் செல்வம்",
    category: "bible-study",
    description:
      "Study reflections from Psalms with emphasis on worship, lament, and thanksgiving.",
    excerpt:
      "The Psalms give language for every emotion. These reflections guide readers into worship and trust through both joy and sorrow.",
    downloadUrl: "#"
  }
];

const categoryLabels = {
  devotional: "Devotional",
  "bible-study": "Bible Study",
  family: "Family",
  prayer: "Prayer"
};

const bookGrid = document.querySelector("#bookGrid");
const searchInput = document.querySelector("#searchInput");
const categoryFilter = document.querySelector("#categoryFilter");
const emptyState = document.querySelector("#emptyState");
const readerModal = document.querySelector("#readerModal");
const readerTitle = document.querySelector("#readerTitle");
const readerExcerpt = document.querySelector("#readerExcerpt");
const closeReaderButton = document.querySelector("#closeReader");
const year = document.querySelector("#year");

const normalize = (value) => value.trim().toLowerCase();

const buildBookCard = (book) => {
  const card = document.createElement("article");
  card.className = "book-card";

  const category = document.createElement("p");
  category.className = "book-category";
  category.textContent = categoryLabels[book.category];

  const title = document.createElement("h3");
  title.textContent = book.title;

  const description = document.createElement("p");
  description.textContent = book.description;

  const actions = document.createElement("div");
  actions.className = "book-actions";

  const readButton = document.createElement("button");
  readButton.className = "btn secondary";
  readButton.type = "button";
  readButton.textContent = "Read";
  readButton.addEventListener("click", () => {
    readerTitle.textContent = book.title;
    readerExcerpt.textContent = book.excerpt;
    readerModal.showModal();
  });

  const downloadLink = document.createElement("a");
  downloadLink.className = "btn primary";
  downloadLink.href = book.downloadUrl;
  downloadLink.textContent = "Download";
  downloadLink.setAttribute("download", "");

  actions.append(readButton, downloadLink);
  card.append(category, title, description, actions);
  return card;
};

const renderBooks = () => {
  const searchTerm = normalize(searchInput.value);
  const selectedCategory = categoryFilter.value;

  const filteredBooks = books.filter((book) => {
    const inCategory =
      selectedCategory === "all" || book.category === selectedCategory;

    const text = `${book.title} ${book.description} ${book.category}`;
    const inSearch = normalize(text).includes(searchTerm);

    return inCategory && inSearch;
  });

  bookGrid.innerHTML = "";

  filteredBooks.forEach((book) => {
    bookGrid.append(buildBookCard(book));
  });

  emptyState.hidden = filteredBooks.length !== 0;
};

searchInput.addEventListener("input", renderBooks);
categoryFilter.addEventListener("change", renderBooks);

closeReaderButton.addEventListener("click", () => readerModal.close());
readerModal.addEventListener("click", (event) => {
  if (event.target === readerModal) {
    readerModal.close();
  }
});

year.textContent = new Date().getFullYear();
renderBooks();
