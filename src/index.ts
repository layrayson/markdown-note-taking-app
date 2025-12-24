import express from "express";
import grammerRouter from "../src/routes/grammar.route";
import notesRouter from "../src/routes/notes.route";

const app = express();
app.use(express.json());
app.use("/notes", notesRouter);
app.use("/grammar", grammerRouter);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
