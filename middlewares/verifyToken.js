
import jwt from "jsonwebtoken";
import api_config from "../config/api_config.js"


/* jwt token verify */
const authenticationVerifier = (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
        const token = authHeader.split(" ")[1];

        jwt.verify(token, api_config.jwt_secret, (err, user) => {
            if (err) return res.status(401).json('Invalid or Expired Token');

            req.user = user;
            next();
        });
    } else if (authHeader) {
        return res.status(401).json("Token format must be 'Bearer <token>'");
    } else {
        return res.status(401).json("You are not authenticated (No Authorization header)");
    }
}

/* check if the current user */

const accessLevelVerifier = (req, res, next) => {
    authenticationVerifier(req, res, () => {
        if (req.user.id === req.params.id || req.user.role === 'admin') {
            next();
        } else {
            res.status(403).json("You are not allowed to perform this task!");
        }
    });
}

/* access_level_verifier('admin') */
const isAdminVerifier = (req, res, next) => {
    authenticationVerifier(req, res, () => {
        if (req.user.role === "admin") {
            next();
        } else {
            res.status(403).json("You are not allowed to perform this task")
        }
    })
}

export default { authenticationVerifier, accessLevelVerifier, isAdminVerifier };