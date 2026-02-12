require('dotenv').config()
const app = require('./Src/app')
const connectDb = require('./Src/db/db')
connectDb()
app.listen(3000,()=>{
    console.log("Server is running")
})
