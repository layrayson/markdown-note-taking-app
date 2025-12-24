import { Router } from "express";
import { NotesService } from "../services/notes.service";
import { GrammarService } from "../services/grammar.service";
import multer from "multer";

const router = Router();
const upload = multer();

router.post("/check", upload.single("file"), (req, res) => {
  const content =
    req.body.content || (req.file ? req.file.buffer.toString("utf-8") : "");
  if (!content) {
    return res.status(400).json({ error: "No markdown provided" });
  }

  const issues = GrammarService.checkGrammar(content);

  if (issues.length) return res.status(401).json({ error: issues });

  return res.status(201).json({
    success: true,
    message: "Your grammer is on point!😉",
  });
});

export default router;
