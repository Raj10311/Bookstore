const mongoose = require("mongoose")
const url =
    async function () {

        try {
            await mongoose.connect(`mongodb+srv://book_store:raj1208@cluster0.go2dipx.mongodb.net/Book_store`).then(
                () => { console.log("Mongoose Connected") })
        }
        catch (error) {
            {
                console.log(error)

            }

        }
    }




url()





