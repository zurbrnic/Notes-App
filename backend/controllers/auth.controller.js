import bcrypt from "bcrypt";
import { User, Note } from '../models/user.model.js';
import jwt from "jsonwebtoken";
import dotenv from 'dotenv';




export const register = async (req, res) => {
    console.log("POST Register: ", req.body)
    const { username, email, password } = req.body;

    try {
        // HASH password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const user = new User({
            userName: username,
            email: email,
            password: hashedPassword,
            profileImage: String(process.env.DEFAULT_PROFILE_IMG),
        });

        await user.save();
        console.log("User created:", user);
        res.status(201).json({ status: 201, message: "User registered successfully" });

    } catch (error) {
        console.error("Error creating user:", error);
        res.status(500).json({ status: 500, message: "Error during registration of new user" });

    }

}


export const login = async (req, res) => {
    console.log("POST Login: ", req.body)
    const { username, password } = req.body;

    try {
        // Check if user exists
        const user = await User.findOne({ userName: username }).exec();
        console.log("user", user)

        if (!user) return res.status(401).json({ status: 401, message: "Invalid credentials" });

        // Check if password is correct
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) return res.status(401).json({ status: 401, message: "Invalid credentials" });

        // Generate cookie token using the user.id and the JWT Secret key (id: user.id will be accessable as payload in the verifyToken middleware)
        const tokenAge = 1000 * 60 * 60; // 1 hour
        // const tokenAge = 1000 * 60 ; // 1 min
        // const tokenAge = 5000 ; // 5sec

        const token = jwt.sign({
            id: user.id
        },
            process.env.JWT_SECRET_KEY,
            { expiresIn: tokenAge }
        )

        // Convert Mongoose document to plain object
        const userObj = user.toObject();

        // Destructure to exclude password and send the remaining data
        const { password: userPassword, ...userInfo } = userObj;

        // Set cookie with the generated JWT user token
        res.cookie("token", token, {
            httpOnly: true,
            maxAge: tokenAge,
            secure: process.env.NODE_ENV === 'production',                      // Ensures cookies are only sent over HTTPS in production // PRODUCTION CHANGE
            sameSite: process.env.NODE_ENV === "production" ? "None" : "Strict",   // PROD: "None", DEV: "Strict"
            // domain: process.env.NODE_ENV === 'production' ? "onrender.com" : "localhost"
            // path: "/",
        }).status(201).json({ status: 201, message: "Login successful", userdata: userInfo });


    } catch (error) {
        console.error("Error logging in:", error);
        res.status(500).json({ status: 500, message: "Error logging in" });
    }

}

export const logout = (req, res) => {
    res.clearCookie("token").status(200).json({ status: 200, message: "Logout successful" })
}