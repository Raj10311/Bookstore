const jwt = require("jsonwebtoken")
const authenciationToken = (req, res, next) => {
    const authHeader = req.headers["authorization"]
    const token = authHeader && authHeader.split(" ")[1];
    if (token === null) {
        return res.status(401).json({
            message: "Authenication token is empty"
        })
    }
    jwt.verify(token, "bookstore123", (err, user) => {
        if (err) {
            console.log(err)
            
            return res.status(403).json({
                message: "Token id expired"
            })
        }
        req.user = user
        next()
    })
}
module.exports = { authenciationToken }
