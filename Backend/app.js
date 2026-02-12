const express =require("express")

const app= express()
app.use(express.json())
const signup = require("./routes/User")
const add_book =require("./routes/book")
const Favourite = require('./routes/favourite')
const Cart  = require('./routes/cart')
const Order = require('./routes/order')
const cors = require('cors')
require('./Connection/mongoose')

app.use(express.json())
app.use(cors())
app.use('/api/bookstore',signup)
app.use('/api/v2/bookstore',add_book)
app.use('/api/v3/bookstore',Favourite)
app.use('/api/v4/bookstore',Cart)
app.use('/api/v5/bookstore',Order)




app.get('/',(req,res)=>{
    res.send("🔥🔥 FINAL  🔥🔥")

})

app.listen(1000,(req,res)=>{
    console.log("Server is listening")
})
