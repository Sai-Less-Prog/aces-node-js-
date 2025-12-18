const express = require("express")  //  or import exprees from 'express'
const app = express()


app.get("/me", function(req,res){
    res.json({
        name: "John Doe",
        age: 30,
        profession: "Developer"
    })
})

app.get("/abt", function(req,res){
    res.send("Hello Bro! This is about page")
})

app.listen(3000,function(){
    console.log("server started at port 3000")
})
