require("dotenv").config()
const mongodb = require("mongoose")
const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

mongodb.connect(process.env.MONGO_URI)
    .then(() => console.log("db is connected"))
    .catch((err)=>console.log(err.message))

app.listen(5000, () => {
    console.log("server is running on the port http://localost:5000/")
})