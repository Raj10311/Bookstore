const router = require("express").Router()
const User = require('../Models/user')
const { authenciationToken } = require('./userauth')
const Book = require('../Models/book')
const Order = require('../Models/order')


router.post('/place-order', authenciationToken, async (req, res) => {
    try {
        const { id } = req.headers
        let { order } = req.body;
        if (!Array.isArray(order)) {
            order = [order];
        }

        for (const orderData of order) {


            const newOrder = new Order({
                user: id,
                book: orderData._id
            });

            const savedOrder = await newOrder.save();

            await User.findByIdAndUpdate(id, {
                $push: { orders: savedOrder._id },
                $pull: { cart: orderData._id }
            });
        }

        res.status(200).json({
            status: "Success",
            message: "Order placed successfully"
        });

    }
    catch (error) {
        console.log(error)
        res.status(500).json({
            message: "Internal server error.."
        })
    }

})
router.get('/get-order-history', authenciationToken, async (req, res) => {
    try {
        const { id } = req.headers;
        const Userdata = await User.findById(id).populate({
            path: "orders",
            populate: {
                path: "book"
            }

        })
        const OrderData = Userdata.orders.reverse()
        return res.json({
            data: OrderData,
            status: "success"
        })
    }
    catch (error) {

        res.status(500).json({
            message: "Internal server error.."
        })
    }

})
router.get('/get-all-orders', authenciationToken, async (req, res) => {
    try {

        const Userdata = await Order.find().populate({
            path: "book"
        }).populate({
            path: "user"
        }).sort({
            createdAt: -1
        })

        return res.json({
            status: "success",
            data: Userdata

        })
    }
    catch (error) {

        res.status(500).json({
            message: "Internal server error.."
        })
    }


})
router.put('/update-orders/:id', authenciationToken, async (req, res) => {
    try {
        const { id } = req.params
        const { status } = req.body



        await Order.findByIdAndUpdate(id)

        return res.json({
            status: "success",
            message: "Data update successfully"

        })



    }
    catch (error) {

        res.status(500).json({
            message: "Internal server error.."
        })
    }


})

module.exports = router
