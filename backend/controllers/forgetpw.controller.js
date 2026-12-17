
import jwt from "jsonwebtoken";
import crypto from "crypto";
import bcrypt from "bcrypt";
import nodemailer from "nodemailer";
import mongoose from "mongoose";
import { User, Note } from '../models/user.model.js';
import { PasswordResetToken } from "../models/passwordResetToken.model.js";



const isInvalidTokenError = (err) => {
  // Verify error return
  return (
    err.name === "TokenExpiredError" ||
    err.name === "JsonWebTokenError" ||
    err.name === "NotBeforeError"
  );
};

// Generates random token
const generateResetToken = () => {
  return crypto.randomBytes(32).toString("hex");
};

// Generates hash of token to store in DB
const hashResetToken = (token) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};


export const forgetPassword = async (req, res) => {
  console.log("\nForget Password Controller\n")

  let tokenHash;
  
  try {
    // Find the user by email
    const user = await User.findOne({ email: req.body.email });

    // Delete old Reset token in DB
    await PasswordResetToken.deleteOne({
      userId: user._id,
    });

    // Create new token
    const resetToken = generateResetToken();
    tokenHash = hashResetToken(resetToken);

    // Store Token-Hash in MongoDB
    await PasswordResetToken.create({
      userId: user._id,
      tokenHash,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000),
    });

    // Send the token to the user's email
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      // service: "gmail",
      auth: {
        user: process.env.EMAIL,
        pass: process.env.PASSWORD_EMAIL,
      },
      connectionTimeout: 20000,
      greetingTimeout: 20000,
      socketTimeout: 30000,
    });

    // Email configuration
    const frontendUrl = process.env.CLIENT_URL;
    const resetUrl = `${frontendUrl}/resetpassword?token=${resetToken}`;

    await transporter.sendMail({
      from: process.env.EMAIL,
      to: req.body.email,
      subject: "NOTERY - Reset Password",
      html: `<h1>NOTERY - Reset Your Password</h1>
      <p>Click on the following link to reset your password:</p>
      <a href="${resetUrl}">${resetUrl}</a>
      <p>The link will expire in 10 minutes.</p>
      <p>If you didn't request a password reset, please ignore this email.</p>`,
    });

    // Return message
    return res.status(200).json({
      message: "If the email exists, a reset link will be sent.",
    });

  } catch (err) {
    console.error("Forget password error:", err.message);

    // Delete Token if email send fails
    // await PasswordResetToken.deleteOne({ tokenHash });

    // Delete token if email sending or another step fails
    if (tokenHash) {
      try {
        await PasswordResetToken.deleteOne({ tokenHash });
      } catch (deleteError) {
        console.error(
          "Could not delete reset token:",
          deleteError.message
        );
      }
    }
    return res.status(500).json({
      message: "Unable to process password reset request.",
    });
  }
};




export const resetPassword = async (req, res) => {
  console.log("\nReset Password Controller\n")

  let session;

  try {
    // Get token and new password
    const { token, password } = req.body;

    if (!token || typeof token !== "string") {
      return res.status(400).json({
        message: "Reset token is required.",
      });
    }
    if (!password || password.length < 6 || Buffer.byteLength(password, "utf8") > 72) {
      return res.status(400).json({
        message: "Password must contain at least 6 characters."
      });
    }

    // Token hash
    const tokenHash = hashResetToken(token);

    // HASH password
    const hashedPassword = await bcrypt.hash(password, 10);

    session = await mongoose.startSession();

    let resetSuccessful = false;

    await session.withTransaction(async () => {
      // Search token and delete from DB
      const resetRecord = await PasswordResetToken.findOneAndDelete({
        tokenHash,
        expiresAt: { $gt: new Date() },
      }).session(session);

      if (!resetRecord) {
        return;
      }

      // Update password of user
      const result = await User.updateOne(
        { _id: resetRecord.userId },
        { $set: { password: hashedPassword } },
        { session }
      );

      if (result.matchedCount !== 1) {
        throw new Error("USER_NOT_FOUND");
      }

      resetSuccessful = true;
    });

    // // Update user's password, clear reset token and expiration time
    // user.password = hashedPassword;
    // await user.save();

    // Send success response
    res.status(200).json({ status: 200, message: "Password updated successfully" });

  } catch (err) {
    if (isInvalidTokenError(err)) {
      return res.status(400).json({
        message: "Invalid or expired reset link.",
      });
    }

    console.error("Reset password error:", err.message);

    return res.status(500).json({
      message: "Unable to reset password.",
    });
  } finally {
    if (session) {
      await session.endSession();
    }
  }
};



export const validateToken = async (req, res) => {
  console.log("\nValidate Token Controller\n")

  try {
    const { token } = req.params;

    if (!token || typeof token !== "string") {
      return res.status(400).json({
        isValid: false,
        message: "Token is required.",
      });
    }

    const tokenHash = hashResetToken(token);

    const resetRecord = await PasswordResetToken.findOne({
      tokenHash,
      expiresAt: { $gt: new Date() },
    });

    if (!resetRecord) {
      return res.status(400).json({
        isValid: false,
        message: "Invalid, expired or already used reset link.",
      });
    }

    const userExists = await User.exists({
      _id: resetRecord.userId,
    });

    if (!userExists) {
      return res.status(400).json({
        isValid: false,
        message: "Invalid reset link.",
      });
    }

    return res.status(200).json({
      isValid: true,
      message: "Token valid.",
    });

  } catch (err) {
    console.error("Validate token error:", err.message);

    return res.status(500).json({
      isValid: false,
      message: "Unable to validate token.",
    });
  }
}

