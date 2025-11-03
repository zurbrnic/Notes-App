import mongoose from "mongoose";


const notesSchema = new mongoose.Schema({
    id: {
        type: Number,
        unique: true,
    },
    group: {
        type: String,
    },
    class: {
        type: String,
        required: true
    },
    color: {
        type: String,
    },
    title: {
        type: String,
        required: true
    },
    abstract: {
        type: String,
    },
    text: {
        type: String,
        required: true,
    },
    tags: {
        type: Array,
    },
    rating: {
        type: String,
    },
    createdAt: {
        type: Date,
    }
});


const userSchema = new mongoose.Schema({
    id: {
        type: String,
        unique: true
    },
    userName: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
    },
    country: {
        type: String,
    },
    name: {
        type: String,
    },
    profileImage: {
        type: String,
    },
    settings: {
        type: Object,  // Use Object instead of Map
        default: () => ({
            spotlight: ["4","5"],
            theme: 'dark',
        })
    },
    notes: {
        type: [notesSchema],
        default: []
    }
});


// Add a pre-save hook to set the 'id' field equal to the '_id' whenever a new User is saved
userSchema.pre('save', function (next) {
    if (!this.id) {
        this.id = this._id.toString(); // Assign _id to id field as string
    }
    if (!this.createdAt) {
        this.createdAt = Date.now(); // Add current time to createdAt field
    }
    next();
});


export const Note = mongoose.model('Note', notesSchema);
export const User = mongoose.model('User', userSchema);

