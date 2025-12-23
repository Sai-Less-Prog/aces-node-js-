const express = require("express")  //  or import exprees from 'express'
const connectDB = require("./database/connection")
const app = express()
const bcrypt = require("bcrypt")
const User = require ("./models/user.model")
const { login, register, update, fetchUser, me, abt } = require("./controllers/user.controller")
const jwt = require("jsonwebtoken")
require('dotenv').config()

app.use(express.json())  //middleware to parse json data

connectDB()


app.get("/me",me)

app.get("/abt",abt)

app.get("/fetch-users",fetchUser)

app.post("/register",register)

app.patch("/update-user/:id",update)
//login

app.post("/login",login)

app.get("/fetch-blog",fetch)





app.listen(3000,function(){
    console.log("server started at port 3000")
})
                                                                   