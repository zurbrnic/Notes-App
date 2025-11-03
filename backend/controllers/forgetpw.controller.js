import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import nodemailer from "nodemailer";
import { User, Note } from '../models/user.model.js';



export const forgetPassword = async (req, res) => {
  console.log("\nForget Password Controller\n")

  try {
    // Find the user by email
    const user = await User.findOne({ email: req.body.email });

    // If user not found, send error message
    if (!user) {
      return res.status(404).json({ status: 404, message: "User email not found!" });
    }

    // Generate a unique JWT token for the user that contains the user's id and expires in 10min
    const tokenAge = "10m";
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET_KEY, { expiresIn: tokenAge, });

    // Send the token to the user's email
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL,
        pass: process.env.PASSWORD_EMAIL,
      },
    });

    // Email configuration
    const mailOptions = {
      from: process.env.EMAIL,
      to: req.body.email,
      subject: "Reset Password",
      html: `<h1>Reset Your Password</h1>
      <p>Click on the following link to reset your password:</p>
      <a href="http://localhost:5173/resetpassword?token=${token}">http://localhost:5173/resetpassword?token=${token}</a>
      <p>The link will expire in 10 minutes.</p>
      <p>If you didn't request a password reset, please ignore this email.</p>`,
    };

    // Send the email
    transporter.sendMail(mailOptions, (err, info) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }
      res.status(200).json({ status: 200, message: "Email sent" });
    });
  } catch (err) {
    res.status(500).json({ status: 500, message: err.message });
  }
};




export const resetPassword = async (req, res) => {
  console.log("\nReset Password Controller\n")

  const { password } = req.body;

  try {
    // Verify the token sent by the user
    const decodedToken = jwt.verify(
      req.params.token,
      process.env.JWT_SECRET_KEY
    );

    console.log(decodedToken)

    // find the user with the id from the token
    const user = await User.findOne({ _id: decodedToken.userId });
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    console.log("User: ", user)

    // // Hash the new password
    // const salt = await bycrypt.genSalt(10);
    // req.body.newPassword = await bycrypt.hash(req.body.newPassword, salt);

    // HASH password
    const hashedPassword = await bcrypt.hash(password, 10);

    // // Update user's password, clear reset token and expiration time
    user.password = hashedPassword;
    await user.save();

    // Send success response
    res.status(200).json({ status: 200, message: "Password updated" });
  } catch (err) {
    // Send error response if any error occurs
    res.status(500).json({ status: 500, message: err.message });
  }
};



export const validateToken = async (req, res) => {
console.log("\nValidate Token Controller\n")
  try {
    // Verify the token sent by the user
    const decodedToken = jwt.verify(
      req.params.token,
      process.env.JWT_SECRET_KEY
    );
    if (decodedToken) {
      res.status(200).json({ status: 200, isValid: true, message: "Token valid" });

    } else {
      res.status(500).json({ status: 500, isValid: false, message: "Token invalid" });

    }

  } catch (err) {
    res.status(500).json({ status: 500, isValid: false, message: err.message });
  }
}

