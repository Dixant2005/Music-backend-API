const mongoose = require('mongoose')

async function  connectDb() {

    try{
       
        await mongoose.connect(process.env.MONGO_URL)
        console.log("Database connected succesfuly")
    }
    catch(e){
        
        console.log("There are some error in connection: "+e)
    }
    
}

module.exports = connectDb