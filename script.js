// ==============================
// NAVBAR SCROLL BEHAVIOR
// ==============================
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNavLink();
});

function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

// ==============================
// MOBILE HAMBURGER MENU
// ==============================
const hamburger = document.getElementById('hamburger');
const navLinksContainer = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinksContainer.classList.toggle('open');
  hamburger.classList.toggle('open');
});

// Close on nav link click
navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinksContainer.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    navLinksContainer.classList.remove('open');
    hamburger.classList.remove('open');
  }
});

// ==============================
// BOOK FILTER TABS
// ==============================
const filterTabs = document.querySelectorAll('.filter-tab');
const bookCards = document.querySelectorAll('.book-card');

filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    filterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const filter = tab.dataset.filter;

    bookCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeInUp 0.4s ease forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ==============================
// BOOK CONTENT DATA
// ==============================
const bookData = {
  'prayer-depth': {
    title: 'ஜெபத்தின் ஆழம்',
    titleEn: 'The Depth of Prayer',
    content: `
      <span class="chapter-label">Chapter 1 — Preview</span>
      <h2>ஜெபத்தின் ஆழம்</h2>
      <p class="subtitle">The Depth of Prayer — by Romilton</p>
      <div class="reader-divider"></div>

      <h3>ஜெபம் என்பது என்ன?</h3>
      <p>ஜெபம் வெறும் வார்த்தைகளின் தொகுப்பு அல்ல. ஜெபம் என்பது உயிருள்ள தேவனோடு நடத்தும் உரையாடல் — இரு இதயங்களுக்கிடையே நடக்கும் அன்பின் கலந்தாலோசனை.</p>

      <div class="scripture">
        "நீங்கள் என்னில் நிலைத்திருந்தால், என் வார்த்தைகள் உங்களில் நிலைத்திருந்தால், நீங்கள் கேட்பதெல்லாம் உங்களுக்கு உண்டாகும்."
        <span class="scripture-ref">— யோவான் 15:7</span>
      </div>

      <p>ஜெபம் என்பது கர்த்தரின் மனதை மாற்றுவதற்காக அல்ல, நம் மனதை அவரின் சித்தத்திற்கு ஒத்துப்போக வழிவகுப்பதற்காக. அது ஒரு ஆழமான ஒப்புதல் — "கர்த்தாவே, நீர் சொல்வதே நல்லது" என்று நம் ஆத்துமா கூறும் நேரம்.</p>

      <h3>ஆழமான ஜெபத்தின் அடையாளங்கள்</h3>
      <p>பலர் ஜெபிக்கிறார்கள், ஆனால் சிலரே ஆழமாக ஜெபிக்கிறார்கள். ஆழமான ஜெபம் என்பது நீண்ட நேரம் பேசுவதல்ல — அது நேர்மையான இதயத்தோடு தேவன் சன்னிதியில் அமர்ந்திருப்பது.</p>

      <div class="scripture">
        "கர்த்தர் தாமே உங்களை ஆசீர்வதிக்கட்டும், கர்த்தர் தம் முகத்தை உங்கள்மேல் பிரகாசிக்கச் செய்யட்டும்."
        <span class="scripture-ref">— எண்ணாகமம் 6:24-25</span>
      </div>

      <p>இந்த புத்தகத்தில், ஜெபத்தின் பல்வேறு பரிமாணங்களை நாம் ஒன்றாக ஆராய்வோம் — துதி, மன்றாட்டு, மௌனம், விண்ணப்பம், மற்றும் ஆவியில் ஜெபிப்பது.</p>

      <div class="preview-note">
        <strong>✝ Preview Ends Here</strong><br />
        Download the full book to continue reading all chapters. This book is available as a free PDF — God's Word for everyone.
      </div>
    `
  },
  'walking-with-god': {
    title: 'தேவனோடு நடத்தல்',
    titleEn: 'Walking with God',
    content: `
      <span class="chapter-label">Day 1 — Preview</span>
      <h2>தேவனோடு நடத்தல்</h2>
      <p class="subtitle">Walking with God — 365 Daily Devotions by Romilton</p>
      <div class="reader-divider"></div>

      <h3>ஜனவரி 1 — புதிய காலையில்</h3>
      <div class="scripture">
        "கர்த்தரின் கிருபைகள் தீரவில்லை, அவருடைய இரக்கங்கள் நிறைவடையவில்லை; அவை காலைதோறும் புதியவைகளாயிருக்கின்றன."
        <span class="scripture-ref">— புலம்பல் 3:22-23</span>
      </div>

      <p>ஒவ்வொரு காலையும் தேவன் உங்களுக்கு ஒரு புதிய பரிசை தருகிறார் — இன்று என்ற பரிசு. நேற்றின் தோல்விகளை அவர் மறந்துவிட்டார். நேற்றின் கண்ணீரை அவர் துடைத்துவிட்டார். இன்று புதிதான கிருபையோடு உங்களை எதிர்கொள்கிறார்.</p>

      <p>இந்த புதிய ஆண்டில், தேவனோடு நடக்க தீர்மானியுங்கள். வெறும் ஞாயிற்றுக்கிழமை மட்டும் அல்ல — ஒவ்வொரு காலையிலும், ஒவ்வொரு தீர்மானத்திலும், ஒவ்வொரு சந்தர்ப்பத்திலும் அவருடன் நடையிடுங்கள்.</p>

      <h3>இன்றைய தியானம்</h3>
      <p>இன்று காலை எழுந்திரிக்கும்போது, முதலில் கர்த்தரை நோக்கி திரும்புங்கள். "கர்த்தாவே, இன்றைய நாளை நீரே வழிநடத்தும்" என்று ஒரு எளிய ஜெபம் செய்யுங்கள். அது போதும்.</p>

      <div class="preview-note">
        <strong>✝ Preview Ends Here</strong><br />
        Download the complete 365-day devotional to walk with God every morning of the year.
      </div>
    `
  },
  'love-of-christ': {
    title: 'கிறிஸ்துவின் அன்பு',
    titleEn: 'The Love of Christ',
    content: `
      <span class="chapter-label">Introduction — Preview</span>
      <h2>கிறிஸ்துவின் அன்பு</h2>
      <p class="subtitle">The Love of Christ — by Romilton</p>
      <div class="reader-divider"></div>

      <h3>அன்பின் மூலம்</h3>
      <p>கிறிஸ்துவின் அன்பை அளவிட முடியாது. அது ஆழமானது, உயர்வானது, அகலமானது, நீளமானது. அதை தத்துவஞானம் அளவிட முயன்றது, கவிதை வர்ணிக்க முயன்றது, இறுதியில் சிலுவையே மட்டும் அதை சரியாக காட்ட முடிந்தது.</p>

      <div class="scripture">
        "தேவன் இவ்வளவாய் உலகத்தில் அன்பு கூர்ந்தார், ஒரேபேறான தம்முடைய குமாரனை அனுப்பினார்; அவரை விசுவாசிக்கிறவன் எவனும் கெட்டுப்போகாமல் நித்தியஜீவனை அடையும்படி அவரை அனுப்பினார்."
        <span class="scripture-ref">— யோவான் 3:16</span>
      </div>

      <p>இந்த ஒரு வசனம் மனித இதயத்தில் நோக்கி தேவன் சொன்ன மிக அழகான வார்த்தைகள். "இவ்வளவாய்" என்ற வார்த்தை எத்தனை ஆழமானது! கர்த்தர் சிறிய அன்பல்ல கூர்ந்தார் — அவர் "இவ்வளவாய்" அன்பு கூர்ந்தார்.</p>

      <h3>சிலுவையின் மொழி</h3>
      <p>சிலுவையில் கிறிஸ்து செய்தது ஒரு வேலையல்ல — அது அன்பின் வெளிப்பாடு. ஒவ்வொரு காயமும், ஒவ்வொரு முள்ளும், ஒவ்வொரு அடியும் நமக்காக. உங்களுக்காக. எனக்காக.</p>

      <div class="preview-note">
        <strong>✝ Preview Ends Here</strong><br />
        Download the full book to explore the boundless love of Christ across all chapters.
      </div>
    `
  },
  'way-of-faith': {
    title: 'விசுவாசத்தின் வழி',
    titleEn: 'The Way of Faith',
    content: `
      <span class="chapter-label">Chapter 1 — Preview</span>
      <h2>விசுவாசத்தின் வழி</h2>
      <p class="subtitle">The Way of Faith — Practical Christian Living by Romilton</p>
      <div class="reader-divider"></div>

      <h3>விசுவாசம் என்பது என்ன?</h3>
      <p>விசுவாசம் என்பது கண்களுக்கு தெரியாதவற்றை மனம் ஏற்றுக்கொள்வதல்ல. விசுவாசம் என்பது தெரியாத வழியில் தேவனை நம்பி நடப்பது — "அவர் வழிநடத்துவார்" என்ற உறுதியோடு ஒவ்வொரு அடியும் எடுத்து வைப்பது.</p>

      <div class="scripture">
        "விசுவாசமானது நம்பப்படுகிறவைகளின் உறுதியும், காணப்படாதவைகளின் நிச்சயமுமாயிருக்கிறது."
        <span class="scripture-ref">— எபிரெயர் 11:1</span>
      </div>

      <p>இன்று நம் உலகில் நிச்சயமற்ற தன்மை மிகுந்துள்ளது. வேலை, உடல்நலம், குடும்பம், எதிர்காலம் — எதுவும் உறுதியில்லை. ஆனால் ஒன்று உறுதி: தேவன் மாறாதவர். அவரின் வாக்குத்தத்தங்கள் ஒருபோதும் தவறாது.</p>

      <h3>தினசரி விசுவாசம்</h3>
      <p>விசுவாசம் ஞாயிற்றுக்கிழமை மட்டும் வாழப்படுவதல்ல. அது வாரத்தின் ஒவ்வொரு நாளும், சிறிய முடிவுகளிலும், பெரிய சவால்களிலும் வெளிப்படும் ஒரு வாழ்க்கை முறை.</p>

      <div class="preview-note">
        <strong>✝ Preview Ends Here</strong><br />
        Download the full book for practical guidance on living a faith-filled life every day.
      </div>
    `
  },
  'spiritual-warfare': {
    title: 'ஆவிக்குரிய போர்',
    titleEn: 'Spiritual Warfare',
    content: `
      <span class="chapter-label">Chapter 1 — Preview</span>
      <h2>ஆவிக்குரிய போர்</h2>
      <p class="subtitle">Spiritual Warfare — by Romilton</p>
      <div class="reader-divider"></div>

      <h3>நாம் யாரோடு போரிடுகிறோம்?</h3>
      <p>கிறிஸ்தவ வாழ்க்கை சாந்தமான ஓர் ஆறு அல்ல — அது ஒரு போர்க்களம். ஆனால் நாம் தோற்றோடியதற்கு போரிடவில்லை; நாம் ஏற்கனவே வென்ற கிறிஸ்துவின் பெயரில் போரிடுகிறோம்.</p>

      <div class="scripture">
        "நம்முடைய போராட்டம் மாம்சத்தோடும் இரத்தத்தோடும் அல்ல, துரைத்தனங்களோடும் அதிகாரங்களோடும், இந்த அந்தகார உலகத்தின் அதிபதிகளோடும், வானமண்டலங்களிலுள்ள பொல்லாத ஆவிகளின் சேனைகளோடும் நடக்கிறது."
        <span class="scripture-ref">— எபேசியர் 6:12</span>
      </div>

      <p>இந்த வசனம் நம் போரின் இயல்பை தெளிவாக காட்டுகிறது. நம் எதிரி நம் அண்டை வீட்டார் அல்ல, நம் தொழில்முறை போட்டியாளர் அல்ல — அது ஆவிக்குரிய இருளின் சக்திகள்.</p>

      <h3>தேவனின் யுத்த சாஸ்திரம்</h3>
      <p>தேவன் நம்மை இந்த போருக்காக வெறுங்கையோடு அனுப்பவில்லை. அவர் நமக்கு ஆயுதம் தந்திருக்கிறார் — முழு யுத்தவாய்ப்பு. ஒவ்வொரு ஆயுதமும் ஒரு நோக்கத்திற்காக.</p>

      <div class="preview-note">
        <strong>✝ Preview Ends Here</strong><br />
        Download the complete book to learn how to stand firm in the armor of God.
      </div>
    `
  },
  'voice-of-lord': {
    title: 'கர்த்தரின் சத்தம்',
    titleEn: 'The Voice of the Lord',
    content: `
      <span class="chapter-label">Chapter 1 — Preview</span>
      <h2>கர்த்தரின் சத்தம்</h2>
      <p class="subtitle">The Voice of the Lord — by Romilton</p>
      <div class="reader-divider"></div>

      <h3>தேவன் பேசுகிறாரா?</h3>
      <p>இன்று நிறைய கிறிஸ்தவர்கள் கேட்கிறார்கள்: "தேவன் இன்றும் பேசுகிறாரா?" ஆம், பேசுகிறார். அவர் ஒருபோதும் மௌனமாயிருந்ததில்லை. கேட்கக் காது இல்லாமல் போனோமே.</p>

      <div class="scripture">
        "என் ஆடுகள் என் சத்தத்தைக் கேட்கின்றன; நான் அவைகளை அறிவேன், அவைகள் என்னைப் பின்பற்றுகின்றன."
        <span class="scripture-ref">— யோவான் 10:27</span>
      </div>

      <p>இயேசு "என் ஆடுகள் என் சத்தத்தைக் கேட்கின்றன" என்று சொன்னார் — "கேட்கலாம்" என்று அல்ல, "கேட்கின்றன" என்று. அது ஒரு நிகழ்கால உண்மை. நம்மில் வாழும் ஆவியானவர் கர்த்தரின் சத்தத்தை நமக்கு அறிவிக்கிறார்.</p>

      <h3>எப்படி கேட்பது?</h3>
      <p>கர்த்தரின் சத்தத்தை கேட்பதற்கு முதலில் நம்மை மௌனப்படுத்த வேண்டும். இரைச்சலான உலகில் அமைதியான மனது ஒரு அரிய பொருள். ஆனால் அது சாத்தியம்.</p>

      <div class="preview-note">
        <strong>✝ Preview Ends Here</strong><br />
        Download the full book to learn how to hear and recognize God's voice in your daily life.
      </div>
    `
  }
};

// ==============================
// BOOK READER MODAL
// ==============================
const readerModal = document.getElementById('readerModal');
const modalTitle = document.getElementById('modalTitle');
const readerContent = document.getElementById('readerContent');
const modalDownloadBtn = document.getElementById('modalDownloadBtn');

let currentBookId = '';

function openReader(bookId) {
  const book = bookData[bookId];
  if (!book) return;

  currentBookId = bookId;
  modalTitle.textContent = book.title;
  readerContent.innerHTML = book.content;
  modalDownloadBtn.onclick = () => downloadBook(bookId, book.title);

  readerModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeReader() {
  readerModal.classList.remove('open');
  document.body.style.overflow = '';
}

readerModal.addEventListener('click', (e) => {
  if (e.target === readerModal) {
    closeReader();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeReader();
  }
});

// ==============================
// DOWNLOAD FUNCTIONALITY
// ==============================
function downloadBook(bookId, bookTitle) {
  const toastEl = document.getElementById('downloadToast');
  const toastMsg = document.getElementById('toastMessage');

  toastMsg.textContent = `"${bookTitle}" download starting...`;
  toastEl.classList.add('show');

  setTimeout(() => {
    toastEl.classList.remove('show');
  }, 3500);

  // In a real implementation, this would trigger an actual file download.
  // For demonstration, we create a simple text placeholder.
  const content = generateBookPlaceholder(bookId, bookTitle);
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Romilton-${bookId}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function generateBookPlaceholder(bookId, bookTitle) {
  const book = bookData[bookId];
  return `
✝ ROMILTON — TAMIL CHRISTIAN BOOKS ✝
=====================================

Book: ${bookTitle}
${book ? `English: ${book.titleEn}` : ''}
Author: Pastor Romilton
Publisher: Tamil Christian Ministry

This is a placeholder for the full PDF book.
In the live website, the actual PDF file would be served here.

To receive the full PDF, please contact:
Email: romilton@gmail.com

"உங்கள் வார்த்தை என் கால்களுக்குத் தீபமும், 
என் பாதைக்கு வெளிச்சமுமாயிருக்கிறது."
— சங்கீதம் 119:105

To God be the glory. ✝
`;
}

// ==============================
// CONTACT FORM
// ==============================
function submitForm(e) {
  e.preventDefault();
  const form = document.getElementById('contactForm');
  const successEl = document.getElementById('formSuccess');

  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  setTimeout(() => {
    successEl.classList.add('show');
    form.reset();
    btn.textContent = 'Send Message';
    btn.disabled = false;

    setTimeout(() => {
      successEl.classList.remove('show');
    }, 5000);
  }, 1200);
}

// ==============================
// INTERSECTION OBSERVER (ANIMATIONS)
// ==============================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

function initAnimations() {
  const animatables = document.querySelectorAll(
    '.book-card, .testimonial-card, .highlight-item, .about-grid, .contact-grid'
  );
  animatables.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`;
    observer.observe(el);
  });
}

// ==============================
// INIT
// ==============================
document.addEventListener('DOMContentLoaded', () => {
  initAnimations();
  navbar.classList.add('scrolled');
  updateActiveNavLink();
});
