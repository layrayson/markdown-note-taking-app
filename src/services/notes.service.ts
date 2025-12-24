import path from "path";
import * as fs from "fs";

const storagePath = path.join(__dirname, "../storage/notes.json");

type Note = {
  id: string;
  content: string;
  createdAt: string;
};

export class NotesService {
  static readNotes(): Note[] {
    if (!fs.existsSync(storagePath)) return [];
    return JSON.parse(fs.readFileSync(storagePath, "utf-8"));
  }

  static writeNotes(notes: Note[]) {
    fs.writeFileSync(storagePath, JSON.stringify(notes, null, 2));
  }

  static saveNote(note: Omit<Note, "id" | "createdAt">) {
    let existingNotes = this.readNotes();
    const createdAt = Date.now().toString();

    const newNote = {
      id: createdAt,
      createdAt,
      ...note,
    };
    existingNotes = [...existingNotes, newNote];
    this.writeNotes(existingNotes);
    return newNote;
  }

  static getNoteById(id: string): Note | undefined {
    return this.readNotes().find((el) => el.id == id);
  }
}
