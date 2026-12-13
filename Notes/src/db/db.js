const mongoose = require('mongoose')

async function connectDb(){
    await mongoose.connect('mongodb+srv://node:$WNFFZQMd2!pC-C@nodejs.mvkuwjt.mongodb.net/halley')
    console.log('Connected to Db')
} 

//$WNFFZQMd2!pC-C

module.exports = connectDb