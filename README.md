# Romilton — Tamil Christian Books

A website for Pastor Romilton to showcase his Tamil Christian books. Visitors can browse the collection, read books online, and download them.

## Features

- **Book Showcase** — Browse the full collection with cover art and descriptions
- **Category Filtering** — Filter by Devotional, Bible Study, Inspirational, or Theology
- **Online Reader** — Read books directly in the browser with chapter navigation
- **Download** — Download any book as a text file for offline reading
- **Responsive Design** — Works beautifully on desktop, tablet, and mobile
- **Bilingual** — Tamil and English content throughout

## Structure

```
├── index.html        # Main page
├── styles.css        # Styles (responsive, modern design)
├── app.js            # Application logic (reader, filters, downloads)
├── books-data.js     # Book content and metadata
└── assets/
    ├── images/       # Site images
    └── books/        # Book assets
```

## Getting Started

This is a static website — no build tools or servers required.

1. Clone the repository
2. Open `index.html` in a browser

To deploy, host on any static hosting service (GitHub Pages, Netlify, Vercel, etc.).

### GitHub Pages

1. Go to **Settings → Pages**
2. Set source to **Deploy from a branch**
3. Select `main` branch, root folder
4. Save — the site will be live at `https://<username>.github.io/<repo>/`

## Adding New Books

Edit `books-data.js` to add new books. Each book entry follows this structure:

```javascript
{
  id: 9,
  title: "தமிழ் தலைப்பு",
  titleEn: "English Title",
  category: "devotional",       // devotional | bible-study | inspirational | theology
  description: "தமிழ் விளக்கம்.",
  descriptionEn: "English description.",
  year: 2025,
  pages: 150,
  coverColor: "#6d4930",        // Cover background color
  content: [
    {
      title: "Chapter Title",
      text: "Chapter content in Tamil..."
    }
  ]
}
```

## License

All book content © Pastor Romilton. All rights reserved.
