const mongoose = require("mongoose")

const user = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,

    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    address: {
        type: String,
        required: true,

    },
    avatar: {
        type: String,
        default: 'https://img.myloview.com/posters/default-avatar-profile-icon-transparent-png-social-media-user-png-icon-700-359863962.jpg'

    },
    role: {
        type: String,
        default: "user",
        enum: ['admin', 'user']
    },
    favourites: [{
        type: mongoose.Types.ObjectId,
        ref: "books"

    }],
    cart: [{
        type: mongoose.Types.ObjectId,
        ref: "books"

    }],
    orders: [{
        type: mongoose.Types.ObjectId,
        ref: "order"

    },],
},
    {
        timestamps: true
    }


)
module.exports = mongoose.model("user", user)