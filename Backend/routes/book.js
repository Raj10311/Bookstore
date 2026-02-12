const router = require("express").Router()
const User = require('../Models/user')
const jwt = require('jsonwebtoken')

const { authenciationToken } = require('./userauth')
const Book = require('../Models/book')

router.post('/addbook', authenciationToken, async (req, res) => {
    
    try {
        const { id } = req.headers

        const user = await User.findById(id)
        if (user.role !== "admin") {
            return res.status(400).json({
                message: "you are not a admin so not allowed.."
            })
        }
        const { url, title, author, price, desc, language } = req.body;
        const book = new Book({ url, title, author, price, desc, language });
        await book.save();
        return res.status(200).json({
            message: "New Book added"
        })

    }
    catch (error) {
        console.log(error)
        return res.status(500).json({
            message: "Internal server error"
        })
    }
})
router.put('/updatebook', authenciationToken, async (req, res) => {
    try {
        const bookid = req.headers.bookid;

        await Book.findByIdAndUpdate(bookid, {
            url: req.body.url,
            title: req.body.title,
            author: req.body.author,
            price: req.body.price,
            desc: req.body.desc,
            language: req.body.language
        })
        return res.status(200).json({
            message: "Book updated.."
        })
    }
    catch (error) {
        console.log(error)
        return res.status(500).json({
            message: "Internal server error"
        })
    }
})
router.delete('/deletebook', authenciationToken, async (req, res) => {
    console.log(req.body)
    try {
        const bookid = req.headers.bookid;

        if (!bookid) {
            console.log("Bookid not available..")
            return res.status(400).json({ message: "Book ID is required" });
        }


        await Book.findByIdAndDelete(bookid)
        return res.status(200).json({
            message: "Book deleted successfully .."
        })
    }
    catch (error) {
        console.log(error)

        return res.status(500).json({
            message: "Internal server error"
        })
    }
})
router.get('/get-all-books', async (req, res) => {
    try {
        const books = await Book.find().sort({
            createdAt: -1

        })
        return res.json({
            status: "success",
            data: books
        })

    }
    catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        })

    }
})
router.get('/get-recent-books', async (req, res) => {
    try {
        const books = await Book.find().sort({
            createdAt: -1

        }).limit(4)
        return res.json({
            status: "success",
            data: books
        })

    }
    catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        })

    }
})
router.get('/get-book-by-id/:id', async (req, res) => {
    try {
        const { id } = req.params
        
        const book = await Book.findById(id)
        return res.status(200).json({
            data: book
        })
    }
    catch (error) {
        console.log(error)
        return res.status(500).json({
            message: "Internal server error"
        })

    }
})
module.exports = router;
