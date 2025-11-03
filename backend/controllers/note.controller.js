import bcrypt from "bcrypt";
import { User, Note } from '../models/user.model.js';
import dotenv from 'dotenv';


export const getNotes = async (req, res) => {

    // console.log(req.userId);
    const tokenUserId = req.userId;

    try {
        const users = await User.findById(tokenUserId);
        console.log(users.notes);

        res.status(200).json({ status: 200, message: "Get all notes", data: users.notes });

    } catch (err) {
        console.log(err)
        res.status(500).json({ status: 500, message: "Error getting all notes!" });
    }
}




export const getSingleNote = async (req, res) => {
    try {

        res.status(200).json({ status: 200, message: "Get single note" });

    } catch (err) {
        console.log(err);
        res.status(500).json({ status: 500, message: "Error getting single note!" });
    }
}




export const addNote = async (req, res) => {
    const tokenUserId = req.userId;
    const body = req.body;

    const noteGroup = body.group;
    const noteClass = body.class;
    const noteColor = body.color;
    const noteTitle = body.title;
    const noteAbstract = body.abstract;
    const noteText = body.text;
    const noteTags = body.tags;
    const noteRating = body.rating;

    const timestamp = Date.now();

    try {
        // Create new Note
        const note = new Note({
            group: noteGroup,
            class: noteClass,
            color: noteColor,
            title: noteTitle,
            abstract: noteAbstract,
            text: noteText,
            tags: noteTags,
            rating: noteRating,
            createdAt: timestamp,
        });

        // Get existing notes
        const user = await User.findById(tokenUserId);

        // Concatenate existing with new note
        const updatedNoteObj = user.notes.concat(note);
        console.log("Updated notes: ", updatedNoteObj)

        // Add notes to user in DB
        const options = { returnDocument: 'after' }
        const updatedUser = await User.findByIdAndUpdate(tokenUserId, { notes: updatedNoteObj }, options);

        res.status(200).json({ status: 200, message: "New note added", data: updatedUser });

    } catch (err) {
        console.log(err);
        res.status(500).json({ status: 500, message: "Error adding new note!" });
    }
}




export const updateNote = async (req, res) => {
    console.log("Note ID: ", req.params.id)
    const reqNoteId = req.params.id;
    const tokenUserId = req.userId;
    const updatedData = req.body;

    const updateQuery = {};

    // Dynamically add fields to be updated to the updateQuery
    for (const key in updatedData) {
        updateQuery[`notes.$.${key}`] = updatedData[key];
    }

    console.log("Update Query: ", updateQuery);

    try {
        // Find the user and update the specific note by matching note._id
        const result = await User.updateOne(
            {
                _id: tokenUserId,           // Match the user by their _id
                "notes._id": reqNoteId      // Match the specific note by its _id inside users note array
            },
            {
                $set: updateQuery           // Match all properties stored in updateData and update with new values
            }
        );

        if (result.nModified === 0) {
            console.log('No notes were updated.');
            res.status(200).json({ status: 200, message: "No notes updated" });

        } else {
            console.log('Note updated successfully.');
            res.status(200).json({ status: 200, message: "Note updated successfully" });
        }

        console.log("Result: ", result)
        console.log("Body: ", req.body)

    } catch (err) {
        console.log(err);
        res.status(500).json({ status: 500, message: "Error updating note!" });
    }
}




export const deleteNote = async (req, res) => {
    console.log(req.params)

    // Get Note ID from the req
    const reqNoteId = req.params.id;

    // Get token userId which was stored in the req during verifyToken
    const tokenUserId = req.userId;

    try {
        // Using $pull to remove the note with the specified id from the notes array of the user collection
        const result = await User.updateOne(
            {
                _id: tokenUserId,           // Match the user by their _id
                "notes._id": reqNoteId      // Match the specific note by its _id inside users notes array
            },
            {
                $pull: { "notes": { _id: reqNoteId } }  // Remove the note with the specific _id
            }
        );

        // Check if the note was deleted
        if (result.modifiedCount > 0) {
            return res.status(200).json({ status: 200, message: "Note deleted successfully" });
        } else {
            return res.status(404).json({ status: 404, message: "Note not found" });
        }

    } catch (err) {
        console.log(err);
        res.status(500).json({ status: 500, message: "Error deleting note!" });
    }
}
