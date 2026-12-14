const userModel = require('../models/user.model')
const cookie = require('cookie-parser')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')

async function registerUser(req,res){
    const {username,email,password,role='user'} = req.body
    const userAlreadyExists = await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })
    if(userAlreadyExists){
        res.status(409).json({
            message:'User already exist with this username or email.'
        })
    }

    const hash = await bcrypt.hash(password,10)

    const user = await userModel.create({
        username,email,password:hash,role
    })

    const token = await jwt.sign({
        userid:user._id,
        role:user.role
    },process.env.JWT_SECRET)

    res.cookie('token',token)

    res.status(201).json({
        message:'User registered successfully',
        data:{
            username:user.username,
            email:user.email,
            role:user.role
        }
    })
}

async function loginUser(req,res){
    const {username,email,password} = req.body

    const user = await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })
    if(!user){
        res.status(401).json({
            messsage:'Invalid credentials'
        })
    }

    const isPasswordMatch = await bcrypt.compare(password,user.password);

    if(!isPasswordMatch){
        res.status(401).json({
            message:'Invalid Password.'
        })
    }

    const token = await jwt.sign({
        userid:user._id,
        role:user.role
    },process.env.JWT_SECRET)

    res.cookie('token',token)
    
    res.status(200).json({
        message:'User logged in successfully',
        user:{
            username:user.username,
            email:user.email,
            role:user.role,
            id:user._id
        }
    })
}

module.exports = {registerUser,loginUser}