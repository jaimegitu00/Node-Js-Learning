const { default: mongoose } = require('mongoose')
const mogoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username:String,
    email:{type:String,unique:true},
    password:String
})

const userModel = mogoose.model('user',userSchema)

module.exports = userModel;