const express = require("express")  //  or import exprees from 'express'
const connectDB = require("./database/connection")
const app = express()

connectDB()


app.get("/me", function(req,res){
    res.json({
        name: "Sai Less",
        age: 20,
        profession: "Developer"
    })
})

app.get("/abt", function(req,res){
    res.send("Hello Bro! This is about page")
})

app.get("/fetch-users",async function(req,res){
    //User table ma vako data sent garna paryo
    const data = await User.find()  // select * from users;
    res.json({
        users: data   //data:data xa vane simply data vanera pani lekhn sakincha
    })
})

app.get("/fetch-blogs",async function(req,res){
    const bData = await Blog.find()
    res.json({
        blogs: bData
    })
})

app.listen(3000,function(){
    console.log("server started at port 3000")
})
