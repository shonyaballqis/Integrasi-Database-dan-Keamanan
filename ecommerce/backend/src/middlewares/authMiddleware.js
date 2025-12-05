import jwt from 'jsonwebtoken';

export const authMiddleware = (req, res, next) => {
    const Header = req.headers.authorization;
    if (!Header) return res.status(401).json({ mesg: "akses ditolak" });

    const token = Header.split(" ")[1];
    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch {
        res.status(400).json({ mesg: "token tidak valid" });
    }
};