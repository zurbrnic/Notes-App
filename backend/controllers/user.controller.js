import bcrypt from "bcrypt";
import { User, Note } from '../models/user.model.js';
import dotenv from 'dotenv';


export const getUsers = async (req, res) => {
    console.log("Get All users endpoint")
    try {

        const users = await User.find()

        res.status(200).json({ status: 200, message: users })
    } catch (err) {
        console.error("Error getting all users: ", err);
        res.status(500).json({ status: 500, message: "Error getting all users!" });
    }
}




export const getSingleUser = async (req, res) => {
    console.log("Get user endpoint")

    // Get user ID from the req
    const reqId = req.params.id;

    // Get token userId which was stored in the req during verifyToken
    const tokenUserId = req.userId;

    // Verify that the user id from the request equals the user id verified/stored from the token
    if (reqId !== tokenUserId) {
        return res.status(403).json({ status: 403, message: "Not authorized!" })
    }

    try {
        const user = await User.findById(reqId);

        res.status(200).json({ status: 200, message: user });


    } catch (err) {
        console.error("Error getting user: ", err);
        res.status(500).json({ status: 500, message: "Error getting user!" });
    }
}




export const updateUser = async (req, res) => {
    console.log("Update user endpoint")

    // Get user ID from the req
    const reqId = req.params.id;

    // Get token userId which was stored in the req during verifyToken
    const tokenUserId = req.userId;

    // Get req body
    const { password, ...newUserInfo } = req.body;
    console.log("PUT Update user:  ", newUserInfo)

    // Verify that the user id from the request equals the user id verified/stored from the token
    if (reqId !== tokenUserId) {
        return res.status(403).json({ status: 403, message: "Not authorized!" });
    }

    let updatedPassword = null;

    // Update user in the DB
    try {
        // Check if password is to be updated and HASH new password
        if (password) {
            updatedPassword = await bcrypt.hash(password, 10);
        }

        const query = { id: reqId }
        const updatedData = {
            ...newUserInfo,
            ...(updatedPassword && { password: updatedPassword }),
        }

        const options = { returnDocument: 'after' }
        const updatedUser = await User.findOneAndUpdate(query, updatedData, options)

        // Convert Mongoose document to plain object
        const updatedUserObj = updatedUser.toObject();

        // Destructure to exclude password and send the remaining data as response
        const { password: userPassword, ...updatedUserInfo } = updatedUserObj;

        res.status(200).json({ status: 200, message: "User Updated", data: updatedUserInfo });

    } catch (err) {
        console.error("Error updating user: ", err);
        res.status(500).json({ status: 500, message: "Error updating user!" });
    }
}




export const deleteUser = async (req, res) => {
    console.log("Delete user endpoint")

    // Get user ID from the req
    const reqId = req.params.id;

    // Get token userId which was stored in the req during verifyToken
    const tokenUserId = req.userId;

    // Verify that the user id from the request equals the user id verified/stored from the token
    if (reqId !== tokenUserId) {
        return res.status(403).json({ status: 403, message: "Not authorized!" })
    }

    // Delete user in the DB
    try {
        const query = { id: reqId }
        await User.findOneAndDelete(query)

        res.status(200).json({ status: 200, message: "User deleted" });


    } catch (err) {
        console.error("Error deleting user: ", err);
        res.status(500).json({ status: 500, message: "Error deleting user!" });
    }
}