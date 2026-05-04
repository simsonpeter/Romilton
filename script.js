const books = [
  {
    id: "grace-for-the-home",
    title: "Grace for the Home",
    category: "Family discipleship",
    format: "Sample PDF",
    description:
      "A practical Tamil Christian guide for building prayer, peace, and Scripture-centered habits at home.",
    tags: ["Family prayer", "Marriage", "Daily devotion"],
    excerptTitle: "Chapter 1: Building a Christ-centered home",
    excerpt: [
      "A home becomes strong when prayer is more than a routine. It becomes the language of trust, repentance, and thanksgiving before God.",
      "Romilton encourages families to begin with simple faithfulness: reading a short Scripture passage together, sharing burdens honestly, and asking the Lord to guide each decision.",
      "When Christ is welcomed into ordinary days, even quiet homes become places of healing, unity, and spiritual growth."
    ],
    downloadFile: "romilton-grace-for-the-home-sample.txt"
  },
  {
    id: "walking-in-prayer",
    title: "Walking in Prayer",
    category: "Prayer and devotion",
    format: "Sample PDF",
    description:
      "An encouraging resource that teaches believers how to grow in personal prayer with biblical confidence and consistency.",
    tags: ["Prayer", "Faith", "Spiritual growth"],
    excerptTitle: "Chapter 2: Prayer that stays close to Scripture",
    excerpt: [
      "Prayer deepens when it is shaped by the Word of God. Scripture gives language for praise, confession, dependence, and hope.",
      "Instead of approaching God with fear, believers can pray with assurance because Christ has opened the way to the Father.",
      "This book helps readers form a daily prayer life that is sincere, disciplined, and rooted in biblical promises."
    ],
    downloadFile: "romilton-walking-in-prayer-sample.txt"
  },
  {
    id: "anchored-in-the-word",
    title: "Anchored in the Word",
    category: "Bible study",
    format: "Study guide",
    description:
      "A readable introduction to studying the Bible faithfully and applying its truth in church life and personal discipleship.",
    tags: ["Bible study", "Teaching", "Church"],
    excerptTitle: "Chapter 3: Reading the Bible with attention and reverence",
    excerpt: [
      "The Bible is not only read for information; it is received as God's living Word. That changes the attitude of the reader.",
      "Romilton leads believers to observe carefully, interpret humbly, and apply truth prayerfully so that study becomes worship.",
      "A believer anchored in Scripture is steadier in hardship and wiser in service."
    ],
    downloadFile: "romilton-anchored-in-the-word-sample.txt"
  },
  {
    id: "hope-for-weary-hearts",
    title: "Hope for Weary Hearts",
    category: "Pastoral encouragement",
    format: "Devotional sample",
    description:
      "Short reflective readings for believers who need comfort, endurance, and renewed confidence in God's care.",
    tags: ["Comfort", "Encouragement", "Devotional"],
    excerptTitle: "Reading 5: Christ meets the weary",
    excerpt: [
      "Weariness is not a sign that God has left His people. Often it is the place where His kindness is discovered more deeply.",
      "This devotional reminds readers that Jesus welcomes the burdened, strengthens the weak, and restores those who wait on Him.",
      "Hope grows when believers remember not only what they feel, but who God has promised to be."
    ],
    downloadFile: "romilton-hope-for-weary-hearts-sample.txt"
  }
];

const bookGrid = document.getElementById("book-grid");
const readerList = document.getElementById("reader-list");
const readerTitle = document.getElementById("reader-title");
const readerCategory = document.getElementById("reader-category");
const readerFormat = document.getElementById("reader-format");
const readerSummary = document.getElementById("reader-summary");
const readerChips = document.getElementById("reader-chips");
const readerBody = document.getElementById("reader-body");
const primaryDownload = document.getElementById("primary-download");

function createDownloadContent(book) {
  return [
    `${book.title} - Sample Download`,
    "",
    `Category: ${book.category}`,
    `Format: ${book.format}`,
    "",
    book.description,
    "",
    `${book.excerptTitle}`,
    "",
    ...book.excerpt
  ].join("\n");
}

function downloadBook(book) {
  const blob = new Blob([createDownloadContent(book)], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = book.downloadFile;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function setActiveBook(book) {
  readerTitle.textContent = book.title;
  readerCategory.textContent = book.category;
  readerFormat.textContent = book.format;
  readerSummary.textContent = `${book.description} ${book.excerptTitle}.`;

  readerChips.innerHTML = "";
  book.tags.forEach((tag) => {
    const chip = document.createElement("span");
    chip.textContent = tag;
    readerChips.appendChild(chip);
  });

  readerBody.innerHTML = "";
  const heading = document.createElement("h4");
  heading.textContent = book.excerptTitle;
  readerBody.appendChild(heading);

  book.excerpt.forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    readerBody.appendChild(p);
  });

  primaryDownload.onclick = () => downloadBook(book);

  document.querySelectorAll(".reader-list button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.bookId === book.id);
  });
}

function renderBooks() {
  books.forEach((book) => {
    const card = document.createElement("article");
    card.className = "book-card";
    card.innerHTML = `
      <div class="book-card-top">
        <span class="book-category">${book.category}</span>
        <span class="book-format">${book.format}</span>
      </div>
      <h3>${book.title}</h3>
      <p>${book.description}</p>
      <div class="book-tags">
        ${book.tags.map((tag) => `<span>${tag}</span>`).join("")}
      </div>
      <div class="book-actions">
        <button class="button button-primary" type="button">Read online</button>
        <button class="button button-secondary" type="button">Download</button>
      </div>
    `;

    const [readButton, downloadButton] = card.querySelectorAll("button");
    readButton.addEventListener("click", () => {
      setActiveBook(book);
      document.getElementById("reader").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    downloadButton.addEventListener("click", () => downloadBook(book));

    bookGrid.appendChild(card);

    const readerButton = document.createElement("button");
    readerButton.type = "button";
    readerButton.dataset.bookId = book.id;
    readerButton.innerHTML = `
      <strong>${book.title}</strong>
      <span>${book.category}</span>
    `;
    readerButton.addEventListener("click", () => setActiveBook(book));
    readerList.appendChild(readerButton);
  });

  setActiveBook(books[0]);
}

renderBooks();
