import { Router } from "express";
import multer from "multer";
import { NotesService } from "../services/notes.service";
import { marked } from "marked";

const router = Router();
const upload = multer();

router.post("/", upload.single("file"), (req, res) => {
  const content =
    req.body.content || (req.file ? req.file.buffer.toString("utf-8") : "");
  if (!content) {
    return res.status(400).json({ error: "No markdown provided" });
  }

  const note = NotesService.saveNote({ content });
  return res.status(201).json(note);
});

router.get("/", (req, res) => {
  return res.status(201).json(NotesService.readNotes());
});

router.get("/:id/render", (req, res) => {
  const id = req.params.id;

  if (!id) return res.status(400).json({ error: "id is required" });

  const note = NotesService.getNoteById(id);
  if (!note) return res.status(401).json({ error: "Note does not exist" });
  const html = marked(note.content);
  return res.status(201).send(html);
});

export default router;
