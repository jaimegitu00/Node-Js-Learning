const { default: mongoose } = require('mongoose')
const mogoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username:String,
    email:String,
    password:String
})

const userModel = mogoose.model('user',userSchema)

module.exports = userModel;