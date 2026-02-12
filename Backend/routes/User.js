const router = require("express").Router()
const User = require('../Models/user')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const {authenciationToken} = require('./userauth')
router.post('/signup', async (req, res) => {
    try {
        const {
            username, email, password, address
        } = req.body;
        if (username.length < 4) {
            return res.status(400).json({
                message: "Username should be greater then 3"
            })
        }
        const exitingUser = await User.findOne({
            username: username
        })
        if (exitingUser) {
            return res.status(400).json({
                message: "Username already exist"
            })
        }
        const exitingEmail = await User.findOne({
            email: email
        })
        if (exitingEmail) {
            return res.status(400).json({
                message: "Email already exist"
            })
        }
        if (password.length > 8) {
            return res.status(400).json({
                message: "Password not more than 8 characters"
            })
        }
        const hashPassword = await bcrypt.hash(password, 10)
        const newUser = new User(
            {
                username: username, email: email, password: hashPassword, address: address

            }
        )
        await newUser.save();
        return res.status(200).json({
            message: "New user added"
        })
    }
    catch (error) {

        console.log("Catch error")
        return res.status(400).json({
            message: "Server error or something went wrong "
        })

    }
})
router.post('/signin', async (req, res) => {
    try {
        const {
            email, password
        } = req.body;
        const exitingEmail = await User.findOne({
            email
        })
        if (!exitingEmail) {
            res.status(400).json({
                message: "User not found..."
            })
        }
        await bcrypt.compare(password, exitingEmail.password, (err, data) => {
            if (data) {
                const authclaims = [
                    { email: exitingEmail.email },
                    { role: exitingEmail.role },];
                const token = jwt.sign({
                    authclaims
                }, "bookstore123", {
                    expiresIn: "30d"
                })
                res.status(200).json({
                    id: exitingEmail._id,
                    role: exitingEmail.role,
                    token: token
                })
            }
            else {
                res.status(400).json({
                    message: "Password not matched"
                })
            }
        })
    } catch (error) {
        return res.status(400).json({
            message: "Signin fail "
        })
    }
})
router.get('/get-user-information',authenciationToken,async(req,res)=>{
    
    try{
        const id= req.headers.id;

        const data = await User.findById(id)
        res.status(200).json({
            data
        })
    }
    catch(error){
        
        
        res.status(500).json({
            message:"Internal Server Error"
        })

    }
})
router.put('/update-address',authenciationToken,async(req,res)=>{
    
    try{
        const {id} = req.headers
        const {address}=req.body
        await User.findByIdAndUpdate(id,{
            address:address
        })
        return res.status(200).json({
            message:"Update Successfully Now.."
        })
    }
    catch(error){
        
        
        return res.status(500).json({
            message:"Internal Server Error"
        })

    }
})
module.exports = router