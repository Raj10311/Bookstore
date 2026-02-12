const mongoose = require("mongoose")
let order = new mongoose.Schema({
    user: {
        type: mongoose.Types.ObjectId,
        ref: "user",
    },
    book: {
        type: mongoose.Types.ObjectId,
        ref: "books"

    },
    status: {
        type: String,
        default: "Order placed",
        enum: ["Order placed", "Out of Delivery", "Order Cancel", "Delivered"]

    },},
    {
        timestamps: true
    })







module.exports = mongoose.model("order", order)