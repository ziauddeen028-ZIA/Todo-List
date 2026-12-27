require('dotenv').config();
const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
    try {
        const header = req.header("Authorization");
        if (!header || !header.startsWith("Bearer ")) {
            return res.status(403).json({ msg: "Token is Not Provided" });
        }

        const token = header.split(" ")[1];
        if (!token) {
            return res.status(403).json({ msg: "Access Denied" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;
        next();
    } catch (error) {
        res.status(401).json({ msg: error.message });
    }
}


module.exports=auth;