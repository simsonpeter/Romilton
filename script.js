const books = [
  {
    id: "walking-with-christ",
    title: "Walking with Christ in Daily Life",
    titleTamil: "அன்றாட வாழ்க்கையில் கிறிஸ்துவோடு நடப்பது",
    category: "Devotional",
    theme: "Discipleship",
    featured: true,
    description:
      "A practical devotional book that helps readers build Christ-centered habits in prayer, obedience, and everyday life.",
    accent: "gold",
    download: "public/downloads/walking-with-christ-sample.txt",
    sample: [
      "முன்னுரை",
      "கிறிஸ்துவை பின்பற்றுவது ஞாயிற்றுக்கிழமை மட்டும் நடைபெறும் செயல் அல்ல. அது வீட்டிலும், வேலையிலும், உறவுகளிலும், தனிமையிலும் வெளிப்படும் அன்றாட நடைமுறை.",
      "",
      "Pastor Romilton writes with a pastoral tone, calling believers to a daily life of repentance, Scripture meditation, and joyful obedience.",
      "",
      "அத்தியாயம் 1: காலை நேரத்தில் கர்த்தரைத் தேடுதல்",
      "ஒரு நாளின் திசையை தீர்மானிப்பது முதல் சில நிமிடங்களே. ஜெபத்துடன் தொடங்கும் காலை, தேவனின் சித்தத்திற்கு மனதைத் திருப்புகிறது.",
      "",
      "Chapter Sample",
      "Set apart a daily rhythm: read the Word slowly, pray honestly, and ask how Christ is calling you to live faithfully today.",
    ],
  },
  {
    id: "household-of-prayer",
    title: "A Household of Prayer",
    titleTamil: "ஜெபத்தின் இல்லம்",
    category: "Family Life",
    theme: "Prayer",
    featured: true,
    description:
      "A Tamil resource for families who want to cultivate prayer, worship, and Scripture reading together at home.",
    accent: "blue",
    download: "public/downloads/household-of-prayer-sample.txt",
    sample: [
      "அறிமுகம்",
      "குடும்ப ஜெபம் என்பது பழமையான பழக்கம் மட்டும் அல்ல; அது வீட்டை தேவனுடைய சமுகத்தை எதிர்பார்க்கும் இடமாக மாற்றும் கிருபையின் வழி.",
      "",
      "This book encourages parents, children, and grandparents to gather with expectation and place their burdens before the Lord.",
      "",
      "அத்தியாயம் 2: குடும்ப மேசை ஒரு சாட்சியமாக",
      "உணவு மேசை சுற்றி பேசப்படும் வார்த்தைகள் குடும்பத்தின் ஆன்மிக நிலையை வடிவமைக்கின்றன. நன்றி, ஜெபம், வேதாகம வாசிப்பு இவற்றை மையமாக்குங்கள்.",
      "",
      "Chapter Sample",
      "Even short moments of prayer, repeated faithfully, can become the strongest spiritual memory in a home.",
    ],
  },
  {
    id: "grace-for-the-weary",
    title: "Grace for the Weary Soul",
    titleTamil: "சோர்ந்த ஆத்துமாவுக்கு கிருபை",
    category: "Pastoral Care",
    theme: "Encouragement",
    featured: true,
    description:
      "A pastoral book for readers walking through grief, struggle, or spiritual dryness and longing to be strengthened by God’s promises.",
    accent: "rose",
    download: "public/downloads/grace-for-the-weary-sample.txt",
    sample: [
      "முன்னுரை",
      "சோர்வு என்பது விசுவாசமின்மையின் அடையாளம் அல்ல. சில நேரங்களில் அது நீண்ட போராட்டத்தின் சாட்சி. ஆனால் அங்கு கூட கிருபை நிற்கிறது.",
      "",
      "Romilton points readers to the compassion of Christ and the sustaining hope of Scripture for seasons of emotional and spiritual heaviness.",
      "",
      "அத்தியாயம் 3: கண்ணீரிலுள்ள நம்பிக்கை",
      "தேவன் எங்கள் கண்ணீரைக் காண்கிறார். அவர் தூரத்தில் இல்லை; உடைந்த மனதினருக்கு சமீபமாயிருக்கிறார்.",
      "",
      "Chapter Sample",
      "The weary soul does not need performance first; it needs the gentle reminder that Christ receives the burdened and gives rest.",
    ],
  },
  {
    id: "light-for-young-believers",
    title: "Light for Young Believers",
    titleTamil: "இளம் விசுவாசிகளுக்கான வெளிச்சம்",
    category: "Youth",
    theme: "Foundations",
    featured: false,
    description:
      "A foundational guide for young Christians learning how to read the Bible, resist temptation, and grow in Christian community.",
    accent: "green",
    download: "public/downloads/light-for-young-believers-sample.txt",
    sample: [
      "அறிமுகம்",
      "இளம் வயதில் உருவாகும் ஆன்மிக பழக்கங்கள், எதிர்கால விசுவாச வாழ்க்கைக்கு வலுவான அடித்தளமாகின்றன.",
      "",
      "This book introduces clear biblical practices that help young believers stay rooted in truth and connected to the local church.",
    ],
  },
  {
    id: "truth-that-builds-the-church",
    title: "Truth That Builds the Church",
    titleTamil: "திருச்சபையை எழுப்பும் சத்தியம்",
    category: "Church",
    theme: "Biblical Teaching",
    featured: false,
    description:
      "A teaching resource that highlights sound doctrine, unity, servant leadership, and healthy spiritual growth within the church body.",
    accent: "purple",
    download: "public/downloads/truth-that-builds-the-church-sample.txt",
    sample: [
      "முன்னுரை",
      "சத்தியமில்லாத வளர்ச்சி நீடிக்காது. திருச்சபை தேவனுடைய வார்த்தையில் ஆழமாக வேரூன்றினால் மட்டுமே ஆரோக்கியமாய் வளரும்.",
      "",
      "Romilton calls churches back to biblical clarity, mutual care, and a Christ-exalting vision of ministry.",
    ],
  },
  {
    id: "songs-of-hope",
    title: "Songs of Hope for Prayer Meetings",
    titleTamil: "ஜெபக்கூட்டத்திற்கான நம்பிக்கைப் பாடல்கள்",
    category: "Worship",
    theme: "Prayer Meetings",
    featured: false,
    description:
      "A collection designed for prayer fellowships and small gatherings, combining meditative lyrics, Scripture themes, and worship reflections.",
    accent: "teal",
    download: "public/downloads/songs-of-hope-sample.txt",
    sample: [
      "அறிமுகம்",
      "பாடல்கள் கூட்டத்தைக் கவர்வதற்காக மட்டும் அல்ல; அவை சபையை ஜெபிக்கும் மக்களாக வடிவமைக்க உதவுகின்றன.",
      "",
      "These song reflections support prayer meetings with Scripture-centered themes of repentance, faith, and hope.",
    ],
  },
];

const featuredBooksContainer = document.getElementById("featuredBooks");
const libraryGrid = document.getElementById("libraryGrid");
const bookSearch = document.getElementById("bookSearch");
const resultsText = document.getElementById("resultsText");
const readerCategory = document.getElementById("readerCategory");
const readerTitle = document.getElementById("readerTitle");
const readerDescription = document.getElementById("readerDescription");
const readerContent = document.getElementById("readerContent");
const readerDownload = document.getElementById("readerDownload");

function createBookCard(book, compact = false) {
  const card = document.createElement("article");
  card.className = compact ? "book-card featured-card" : "book-card";
  card.dataset.theme = book.accent;

  const badge = compact
    ? `<p class="book-badge">${book.category}</p>`
    : `<div class="book-meta"><span>${book.category}</span><span>${book.theme}</span></div>`;

  const tagMarkup = compact
    ? ""
    : `<div class="book-tags"><span class="book-tag">${book.category}</span><span class="book-tag">${book.theme}</span></div>`;

  card.innerHTML = `
    ${badge}
    <div class="book-cover book-cover-${book.accent}">
      <span>Romilton</span>
      <strong>${book.title}</strong>
    </div>
    <h3>${book.title}</h3>
    <p class="book-title-tamil">${book.titleTamil}</p>
    <p class="book-description">${book.description}</p>
    ${tagMarkup}
    <div class="book-actions">
      <button class="button button-primary js-read" type="button" data-book-id="${book.id}">
        Read now
      </button>
      <a class="button button-secondary" href="${book.download}" download>
        Download
      </a>
    </div>
  `;

  return card;
}

function renderFeaturedBooks() {
  const featuredBooks = books.filter((book) => book.featured);
  featuredBooksContainer.innerHTML = "";
  featuredBooks.forEach((book) => {
    featuredBooksContainer.appendChild(createBookCard(book, true));
  });
}

function renderLibrary(searchTerm = "") {
  const normalizedQuery = searchTerm.trim().toLowerCase();
  const filteredBooks = books.filter((book) => {
    const haystack = [
      book.title,
      book.titleTamil,
      book.category,
      book.theme,
      book.description,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  libraryGrid.innerHTML = "";

  if (filteredBooks.length === 0) {
    resultsText.textContent = "No books matched your search.";
    const emptyState = document.createElement("div");
    emptyState.className = "empty-state";
    emptyState.innerHTML = `
      <h3>No books found</h3>
      <p>Try a different keyword such as prayer, church, devotional, or youth.</p>
    `;
    libraryGrid.appendChild(emptyState);
    return;
  }

  resultsText.textContent =
    normalizedQuery === ""
      ? "Showing all available books."
      : `Showing ${filteredBooks.length} result${filteredBooks.length === 1 ? "" : "s"} for "${searchTerm}".`;

  filteredBooks.forEach((book) => {
    libraryGrid.appendChild(createBookCard(book));
  });
}

function setReaderBook(bookId) {
  const book = books.find((entry) => entry.id === bookId);

  if (!book) {
    return;
  }

  readerCategory.textContent = `${book.category} • ${book.theme}`;
  readerTitle.textContent = `${book.title} / ${book.titleTamil}`;
  readerDescription.textContent = book.description;
  readerDownload.href = book.download;
  readerDownload.setAttribute("download", "");

  readerContent.innerHTML = "";
  book.sample.forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    readerContent.appendChild(p);
  });

  document.getElementById("reader").scrollIntoView({ behavior: "smooth", block: "start" });
}

document.addEventListener("click", (event) => {
  const trigger = event.target.closest(".js-read");

  if (!trigger) {
    return;
  }

  setReaderBook(trigger.dataset.bookId);
});

bookSearch.addEventListener("input", (event) => {
  renderLibrary(event.target.value);
});

renderFeaturedBooks();
renderLibrary();
setReaderBook(books[0].id);
