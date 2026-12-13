const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken')
const cookeiParser = require('cookie-parser')

async function registerUser(req,res){
    const {username,email,password} = req.body

    const userExists = await userModel.findOne({
        email : email
    })

    if(userExists){
        res.status(409).json({
            message:'User already exist with this email.'
        })
    }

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

async function getUser(req,res){
    const token = req.cookies.token
    if(!token){
        res.status(401).json({
            message : 'Unauthorized'
        })
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        const user = await userModel.findOne({
            _id : decoded.userid
        })

        res.status(200).json({
            message : 'User fetched successfully',
            data : user
        })
    }
    catch{
        res.status(401).json({
            message : 'Token is invalid'
        })
    }
}

module.exports = {registerUser,getUser}