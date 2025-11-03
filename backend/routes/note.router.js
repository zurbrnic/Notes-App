import express from "express";
import { verifyToken } from "../middleware/verifyToken.js"

import { addNote, deleteNote, getNotes, getSingleNote, updateNote } from "../controllers/note.controller.js";

const router = express.Router();

// GET all notes
router.get("/", verifyToken, getNotes);

// GET single note
router.get("/:id", verifyToken, getSingleNote);

// POST add new note
router.post("/", verifyToken, addNote);

// UPDATE note
router.put("/:id", verifyToken, updateNote);

// DELETE note
router.delete("/:id", verifyToken, deleteNote);

export default router;