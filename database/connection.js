const mongoose = require("mongoose")


async function connectDB(){
    await mongoose.connect("mongodb+srv://sailess:nodejs@cluster0.bx90u0e.mongodb.net/?appName=Cluster0")
    console.log("Database connected successfully")
}


module.exports = connectDB