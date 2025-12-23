const mongoose = require("mongoose")

const env = require('dotenv')
async function connectDB(){
    await mongoose.connect(process.env.MONGO_URI)
    console.log("Database connected successfully")
}


module.exports = connectDB