const mongoose = require('mongoose')

async function connectDb(){
    await mongoose.connect(process.env.MONGO_URI)
    console.log('Connect to Db')
}

// Image kid Id : ti0kkf6fo

module.exports = connectDb