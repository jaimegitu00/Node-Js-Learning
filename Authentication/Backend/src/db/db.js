const mongoose = require('mongoose')

async function connectDb(){
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Db connected successfully');
    }
    catch(error){
        console.log('Db connection error',error);
    }
}

module.exports = connectDb