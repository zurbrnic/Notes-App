import express from "express";
import mongoose from "mongoose";

import path from "path";
import { fileURLToPath } from 'url';

import { User, Note } from '../models/user.model.js';


// Get the current file's directory path using import.meta.url
const __dirname = path.dirname(fileURLToPath(import.meta.url));  // Properly convert URL to a file path
console.log(path.resolve(__dirname, '..', '../frontend'));

const router = express.Router();

// Basic route
router.get('/', (req, res) => {
    console.log("Root Page");
    // res.send('Root Page');
    var options = {
        root: path.join(__dirname, '..', '../frontend'),
        dotfiles: 'deny',
        headers: {
            'x-timestamp': Date.now(),
            'x-sent': true
        }
    }
    console.log(options);
    res.sendFile('index.html', options);
});


// Get all notes
router.get('/getnotes', async (req, res) => {
    console.log("GET to /getnotes");

    const fetchedNotes = await getNote();
    res.status(200).json({success: true, data: fetchedNotes});
    // res.send("GET /getnotes");

})

// Add note
router.post('/addnote', async (req, res) => {
    console.log("POST to /addnote");
    console.log(req.body);
    createNote(req.body);
    res.send("POST to /addnote");
});


// Update note
router.post('/updatenote', async (req, res) => {
    console.log("POST to /updatenote");
    console.log(req.body)
    // createNote()
    res.send("POST to /updatenote");
});





const createUser = async () => {
    try {
        const user = new User({
            userName: "john_two",
            notes: [
                { id: 1, class: "Math", title: "Algebra Notes" },
                { id: 2, class: "Science", title: "Biology Notes" }
            ]
        });

        await user.save();
        console.log("User created:", user);

    } catch (error) {
        console.error("Error creating user:", error);
    }
};


const createNote = async (param) => {
    console.log("Creating Note")
    console.log(param)
    console.log(param.noteclass)
    try {
        const note = new Note({
            id: "1",
            class: param.noteclass,
            title: param.notetitle,
            text: param.notetext
        });

        await note.save();
        console.log("New Note created to the DB:", note);
        console.log("New Note ID:", note._id);

    } catch (error) {
        console.error("Error creating note:", error);

    }
}

const getNote = async (noteid) => {

    try {
        const notes = await Note.find({});
        console.log("Notes: ", notes);
        return notes;

    } catch (error) {
        console.error("Error getting notes from DB:", error);

    }

}




export default router;
