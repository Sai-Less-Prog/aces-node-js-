const User = require ("../models/user.model")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const dotenv = require('dotenv')
dotenv.config()

exports.login = async function(req,res){
    const email = req.body.email
    const password = req.body.password

    const data = await User.findOne({email: email})
    if(!data){
        res.json({
            message: "User not found"

        })
    }
    else{
        const isPasswordMatch = bcrypt.compareSync(password, data.password)
        if(isPasswordMatch){
           const token=  jwt.sign("Sailesh",process.env.JWT_SECRET) 
           console.log(token)
            res.json({
                message: "Login successful"
            })
        }
        else{
            res.json({
                message: "Chala ja BSDK"
            })
        }
    }
}

exports.update =  async function(req,res){
    
    const id = req.params.id
    const name = req.params.name
    const email = req.params.email
    const password = req.params.password
    await User.findByIdAndUpdate(id,{
        name: name,
        email: email,
        password: bcrypt.hashSync(password,10)
    })
    res.json({
        message: "User updated successfully"
    })

}

exports.register =  async function(req,res){
    const Name = req.body.name
    const email = req.body.email
    const password = req.body.password

    await User.create({
        name: Name,
        email: email,
        password: bcrypt.hashSync(password,10)  ,
    })

    res.json({
        message: "User created successfully",
        
    })



}

exports.fetchUser = async function(req,res){
    //User table ma vako data sent garna paryo
    const data = await User.findById(req.params.id).select("-password -__v")  // select * from users;
    res.json({
        users: data   //data:data xa vane simply data vanera pani lekhn sakincha
    })
}

exports.me =  function(req,res){
    res.json({
        name: "Sai Less",
        age: 20,
        profession: "Developer"
    })
}

exports.abt =  function(req,res){
    res.send("Hello Bro! This is about page")
}

