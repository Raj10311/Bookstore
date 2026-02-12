const router = require("express").Router()
const User = require('../Models/user')
const Order = require('../Models/order')
const jwt = require('jsonwebtoken')
const { authenciationToken } = require('./userauth')

router.put('/add-book-to-favourite', authenciationToken, async (req, res) => {
    try {
        const { bookid, id } = req.headers;
        const userData = await User.findById(id)
        const isBookFavourite = userData.favourites.includes(bookid)
        if (isBookFavourite) {
            res.status(200).json({
                message: "Book is already in favourites.."
            })
        }
        await User.findByIdAndUpdate(id, {
            $addToSet: {
                favourites: bookid
            }
        })
        return res.status(200).json({
            message: "Book is added to favourite.."
        })
    }
    catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Internal server error.."
        })
    }
})
router.put('/remove-book-from-favourite', authenciationToken, async (req, res) => {
    try {
        const { bookid, id } = req.headers;
        const userData = await User.findById(id)
        const isBookFavourite = userData.favourites.includes(bookid)
        if (isBookFavourite) {
            await User.findByIdAndUpdate(id,{$pull:{
                favourites: bookid
            }
            })
        }
        return res.status(200).json({
            message: "Book is removed from favourite.."
        })
    }
    catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Internal server error.."
        })
    }
})
router.get('/get-favourite-books', authenciationToken, async (req, res) => {
    try {
        const { id } = req.headers;
        const userData = await User.findById(id).populate("favourites")
        const favouritesbooks = userData.favourites        
        return res.json({
            status:"success",
            data:favouritesbooks
        })
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal server error.."
        })
    }
})
module.exports = router

