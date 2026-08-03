# Ikhwan Library

## Overview

A public digital library publishing works by prominent Muslim Brotherhood (Ikhwan) authors in English. The library collects books across four source languages — Arabic, English, Bahasa Indonesia, and Bahasa Malaysia — and publishes them on a web reader (Next.js static site, Vercel-deployed).

## Mission

To make the foundational literature of the modern Islamic revivalist movement accessible to English-speaking readers, whether through existing translations or newly commissioned translations.

## Authors

See `content/authors.yaml` for the full roster. Core authors include:

- Fathi Yakan (Lebanon) — pioneer of the Islamic Action Front
- Said Hawwa (Syria) — spiritual educator, author of the Jund Allah series
- Mustafa Sibai (Syria) — founder of the Syrian Muslim Brotherhood
- Muhammad al-Ghazali (Egypt) — revivalist preacher and civilizational critic
- Zainab al-Ghazali (Egypt) — women's leader of the Egyptian Ikhwan
- Muhammad Ahmad al-Rashid (Iraq) — author of *Making of Life*
- Muhammad Qutb (Egypt) — thinker, brother of Sayyid Qutb
- Hassan al-Banna (Egypt) — founder of the Muslim Brotherhood
- Rashid al-Ghannouchi (Tunisia) — founder of Ennahda
- Abd al-Rahman al-Kawakibi (Syria) — precursor, author of *Nature of Despotism*
- Wahbah al-Zuhayli (Syria) — scholar of fiqh and tafsir
- Abd al-Karim Zaidan (Iraq) — scholar of Islamic law
- Jumuah Amin (Egypt) — early MB chronicler

## Language Strategy

| Language | Role | Action |
|----------|------|--------|
| **English** | Publish as-is | Maintain existing translations, import from Archive.org or publishers |
| **Arabic** | Translate to English | OCR (if scanned) → translate → publish |
| **Bahasa Indonesia** | Publish or translate | If an English version exists, maintain it; if only BI, translate to English |
| **Bahasa Malaysia** | Publish or translate | Same rule as Indonesia |
| **French** | Intermediary only | Used as a bridge for works like Kawakibi's |

## Workflow

```
Discovery → Acquisition (Archive.org / local file) → OCR (if needed)
    → Translation → Editorial review → Ingest into content/books/
    → Build (Next.js static export) → Deploy to Vercel
```

## Directory Structure

```
/root/projects/ikhwan-library/
├── content/
│   ├── authors.yaml          # Author registry with metadata
│   ├── books.yaml            # Book registry with acquisition status
│   └── books/                # Published books (markdown chapters)
│       └── [book-slug]/
│           ├── chapters/
│           │   ├── 001-introduction.md
│           │   └── ...
│           └── metadata.json
├── src/
│   ├── app/
│   │   ├── page.tsx          # Homepage: author/book grid
│   │   ├── book/[slug]/
│   │   │   └── page.tsx      # Book landing: chapters list
│   │   └── chapter/[bookSlug]/[chapterNum]/
│   │       └── page.tsx      # Chapter reader
│   ├── components/
│   │   ├── BookCard.tsx
│   │   ├── ChapterReader.tsx
│   │   └── Layout.tsx
│   ├── lib/
│   │   └── books.ts          # Content layer: load books/chapters
│   └── data/
│       └── books.yaml        # Build-time data copy
├── scripts/
│   └── ingest-book.ts        # Ingest a book into the content layer
├── public/covers/            # Book cover images
├── next.config.js
├── package.json
├── site-config.json
└── PROJECT.md                # This file
```

## Tech Stack

- **Framework:** Next.js 14 (App Router) with static export
- **Content:** YAML registry + Markdown chapters (gray-matter for frontmatter)
- **Styling:** Tailwind CSS
- **Deploy:** Vercel (GitHub-connected or CLI-linked)

## Status

See `content/books.yaml` for per-book status tracking (discovered / acquired / ocr / translated / ingested / published).

## Acquisition Roadmap (2026-08-03)

All 17 pending books have downloadable soft copies on Archive.org. No lending-library blocks. Processing order: Tier A → Tier B → Tier C.

### Tier A — Has `_text.pdf` (extractable text, no OCR needed)
Process these **one by one**:

| # | Book | Author | Archive ID |
|---|------|--------|-----------|
| 1 | Our Spiritual Education | Said Hawwa | BBib-Alex-17457 |
| 2 | Secret of Arab-Muslim Backwardness | Muhammad al-Ghazali | kutub_004 |
| 3 | Islam Slandered | Muhammad al-Ghazali | kutub_017 |
| 4 | Are We Muslims? | Muhammad Qutb | BBib-Alex-13195 |
| 5 | Memoirs of the Call | Hassan al-Banna | AAlexandrina-281392 |
| 6 | Collected Messages | Hassan al-Banna | AAlexandrina-194583 |
| 7 | Democracy & Human Rights in Islam | Rashid Ghannouchi | ghanooshi |
| 8 | Public Freedoms in the Islamic State | Rashid Ghannouchi | elshandawily7911 |

### Tier B — Has `Text PDF` (selectable text layer)

| # | Book | Author | Archive ID |
|---|------|--------|-----------|
| 9 | Nature of Despotism | Kawakibi | Istibdad_201906 |
| 10 | How to Call to Islam | Fathi Yakan | 20210502_20210502_0448 |

### Tier C — Image Container PDF only (needs Arabic OCR)

| # | Book | Author | Archive ID |
|---|------|--------|-----------|
| 11 | God's Soldiers: Planning | Said Hawwa | AAskZad-1142814 |
| 12 | God's Soldiers: Organization | Said Hawwa | AAskZad-1142891 |
| 13 | Making of Life | Muhammad al-Rashid | AAskZad-1130531 |

### - **How to Call to Islam** (Fathi Yakan) — PAUSED: source was misattributed blog post, not the actual 1972 book. Switched to Tier A #1.

### Currently in progress
- **Our Spiritual Education** (Said Hawwa) — Tier A #1, downloading _text.pdf from Archive.org
