const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken')
const cookeiParser = require('cookie-parser')

async function registerUser(req,res){
    const {username,email,password} = req.body
    const user = await userModel.create({
        username,email,password
    })

    const token = jwt.sign({
        userid : user._id
    },process.env.JWT_SECRET)

    res.cookie('token',token);

    res.status(201).json({
        message:'User created successfully',
        user:user,
    })

}

module.exports = {registerUser}