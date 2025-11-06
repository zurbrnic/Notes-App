import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';

import { User, Note } from './models/user.model.js';
import userRoutes from './routes/user.router.js';
import rootRoutes from './routes/root.router.js';
import noteRoutes from './routes/note.router.js';
import authRoutes from './routes/auth.router.js';
import forgetPwRoutes from './routes/forgetpw.router.js'

// Configure dotenv to load environment variables
dotenv.config();

// Express app
const app = express();
const PORT = process.env.PORT || 3000;


// Middleware setup
app.use(cors({origin: process.env.CLIENT_URL, credentials: true}))
app.use(express.json());      // Allows json in the req body 
app.use(express.urlencoded());
app.use(cookieParser());

// Routes setup
app.use("/api/", rootRoutes);
app.use("/api/user", userRoutes);
app.use("/api/note", noteRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/forgetpassword", forgetPwRoutes);



app.listen(PORT, () => {
  connectDB();
  // console.log("Create user")
  // createUser()
  console.log(`Server started on Port ${PORT}`);
});

//

