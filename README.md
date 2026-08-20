# DocConvert — Word & PDF Converter

A full-stack document conversion app built with **React**, **Express**, **Tailwind CSS**, and **DaisyUI**.

## Features

- **Landing page** with a "Get Started" button
- **Home page** with a toggle between Word → PDF and PDF → Word
- **Word to PDF** conversion with automatic PDF compression
- **PDF to Word** conversion
- Drag-and-drop file upload
- Download button after successful conversion

## Tech Stack

| Layer    | Technology                          |
| -------- | ----------------------------------- |
| Frontend | React, Vite, React Router, Tailwind CSS, DaisyUI |
| Backend  | Express, Multer, pdf-lib            |
| Conversion | LibreOffice (via libreoffice-convert) |

## Prerequisites

**LibreOffice** must be installed on your system for document conversion:

```bash
# Ubuntu / Debian
sudo apt install libreoffice

# macOS
brew install --cask libreoffice

# Windows — download from https://www.libreoffice.org/
```

Also requires **Node.js 18+**.

## Getting Started

```bash
# Install all dependencies (root, server, client)
npm run install:all

# Run both server and client in development mode
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## Usage

1. Open http://localhost:5173 — you'll see the landing page.
2. Click **Get Started** to go to the converter.
3. Toggle between **Word → PDF** and **PDF → Word**.
4. Upload your file (drag & drop or click).
5. Click **Convert**.
6. Click **Download** when the conversion finishes.

## Project Structure

```
pdf_Converter/
├── client/          # React frontend (Vite)
│   └── src/
│       ├── pages/
│       │   ├── LandingPage.jsx
│       │   └── HomePage.jsx
│       └── App.jsx
├── server/          # Express backend
│   ├── routes/
│   ├── services/
│   └── middleware/
└── package.json     # Root scripts
```

## API Endpoints

| Method | Endpoint                  | Description              |
| ------ | ------------------------- | ------------------------ |
| GET    | `/api/health`             | Health check             |
| POST   | `/api/convert/word-to-pdf`| Upload DOC/DOCX → PDF    |
| POST   | `/api/convert/pdf-to-word`| Upload PDF → DOCX        |

## Production

```bash
npm run build        # Build the React client
npm start            # Start the Express server
```
