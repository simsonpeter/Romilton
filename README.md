# Romilton — Tamil Christian Books Website

A modern, beautiful website to showcase Pastor Romilton's Tamil Christian books, allowing users to read previews online and download full books.

## Features

- **Hero Section** — Inspiring introduction with Scripture verse in Tamil, author stats, and calls-to-action
- **About Section** — Pastor Romilton's biography and ministry highlights  
- **Books Gallery** — 6 Tamil Christian books with filterable categories (Prayer, Devotional, Theology, Christian Living)
- **Read Online** — In-browser book reader modal with Tamil chapter previews
- **Download PDF** — One-click book download functionality
- **Testimonials** — Reader stories in Tamil and English
- **Contact Form** — Readers can reach out to the author
- **Fully Responsive** — Works beautifully on mobile, tablet, and desktop

## Tech Stack

- Pure HTML5, CSS3, Vanilla JavaScript
- Google Fonts: Noto Serif Tamil, Noto Sans Tamil, Playfair Display, Inter
- No framework dependencies — fast and lightweight

## Structure

```
index.html    # Main website
styles.css    # All styles (CSS custom properties, responsive grid, animations)
script.js     # Interactivity: reader modal, downloads, filtering, form
```

## To Add Real Books

Replace the placeholder download logic in `script.js` (`downloadBook` function) with links to actual PDF files hosted on your server or a CDN. Place PDF files in a `/books/` directory and update the download links accordingly.

## Live Preview

Open `index.html` in any modern web browser.
