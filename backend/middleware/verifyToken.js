import jwt from "jsonwebtoken"
import dotenv from 'dotenv';

export const verifyToken = (req, res, next) => {
    const token = req.cookies.token;

    // Check if token in cookie is available
    if (!token) return res.status(401).json({ status: 401, message: "Not Authenticated!" });

    // Verify token in cookie
    jwt.verify(token, process.env.JWT_SECRET_KEY, async (err, payload) => {
        if (err) return res.status(403).json({ status: 403, message: "Token not valid!" });

        // Assign the User id stored in the cookie to the userId property in the req
        req.userId = payload.id;

        // Exit middleware verifyToken and continue with next controller
        next();
    })
}
