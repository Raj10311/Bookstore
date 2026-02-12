const router = require("express").Router()
const User = require('../Models/user')
const { authenciationToken } = require('./userauth')

router.put('/add-to-cart', authenciationToken, async (req, res) => {
    try {
        const { bookid, id } = req.headers;
        const userData = await User.findById(id)
        const isBookinCart = userData.cart.includes(bookid)
        if (isBookinCart) {
            res.status(200).json({
                message: "Book is already in added in cart.."
            })
        }
        await User.findByIdAndUpdate(id, {
            $addToSet: {
                cart: bookid
            }
        })
        return res.status(200).json({
            message: "Book is added to cart.."
        })
    }
    catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Internal server error.."
        })
    }
})
router.put('/remove-book-from-cart/:bookid', authenciationToken, async (req, res) => {
    try {
        const { bookid } = req.params;
        const { id } = req.headers;
        const userData = await User.findById(id)
        const isBooktoCart = userData.cart.includes(bookid)
        if (isBooktoCart) {
            await User.findByIdAndUpdate(id, {
                $pull: {
                    cart: bookid
                }
            })
        }
        return res.status(200).json({
            message: "Book is removed from Cart.."
        })
    }
    catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Internal server error.."
        })
    }
})
router.get('/get-user-cart', authenciationToken, async (req, res) => {
    try {

        const { id } = req.headers;

        const userData = await User.findById(id).populate("cart")
        const cart = userData.cart.reverse()
        return res.json({
            status: "success",
            data: cart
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