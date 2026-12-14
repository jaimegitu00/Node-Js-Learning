const musicModel = require('../models/music.model')
const jwt = require('jsonwebtoken')
const uploadFile = require('../services/storage.service')

async function createMusic(req,res){
    const token = req.cookies.token

    if(!token){
        res.status(401).json({
            message:'Unauthorized'
        })
    }

    try{
        const decoded = await jwt.verify(token,process.env.JWT_SECRET)
        if(decoded.role != 'artist'){
            res.status(403).json({
                message : `You don't have access to create music.`
            })
        }

        

        const result = await uploadFile(req.file.buffer.toString('base64'))
        const title = req.body.title
        console.log(decoded.userid)

        const music = await musicModel.create({
            uri:result.url,
            title,
            artist:decoded.userid
        })

        res.status(201).json({
            message:"Music created successfully",
            music:music
        })
    }
    catch(err){
        res.status(401).json({
            message:'Token Invalid'
        })
    }
}

module.exports = {createMusic}