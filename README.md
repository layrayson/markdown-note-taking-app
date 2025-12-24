# Markdown Note-Taking API

A simple RESTful API built with **Node.js and TypeScript** that allows users to upload Markdown notes, check grammar, save notes, list saved notes, and render Markdown content as HTML.

This project is part of the **roadmap.sh backend projects**.

🔗 Project reference: [https://roadmap.sh/projects/markdown-note-taking-app](https://roadmap.sh/projects/markdown-note-taking-app)

---

## Features

- Upload Markdown as text or `.md` file
- Check grammar of Markdown content
- Save Markdown notes
- List all saved notes
- Render Markdown notes as HTML

---

## Tech Stack

- Node.js
- TypeScript
- Express.js
- Multer (file uploads)
- Marked (Markdown → HTML)

---

## Installation

```bash
git clone <your-repo-url>
cd markdown-notes-api
npm install
```

---

## Running the Project

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

Server runs on:

```
http://localhost:3000
```

---

## API Endpoints

### Check Grammar

```http
POST /grammar/check
```

**Body (JSON):**

```json
{
  "content": "# Hello world"
}
```

Or upload a `.md` file using `form-data` with key `file`.

---

### Save Note

```http
POST /notes
```

---

### List Notes

```http
GET /notes
```

---

### Render Note as HTML

```http
GET /notes/:id/render
```

Returns rendered HTML output.

---

## Notes

- Grammar checking is implemented with a simple rule-based approach.
- Notes are stored locally in a JSON file for simplicity.
- No authentication is required.

---

## License

MIT
