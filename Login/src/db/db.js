const mongoose = require('mongoose')

async function connectDb(){
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Database connected successfully');
    }
    catch(error){
        console.log('Database connection error',error);
        process.exit();
    }
}

module.exports = connectDb