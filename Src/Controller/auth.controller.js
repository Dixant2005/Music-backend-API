const usermodel = require('../Model/user.model')
const jtw = require('jsonwebtoken')
const bcryptjs = require('bcryptjs')

async function registerUser(req, res) {

   const { username, email, password, role = "user" } = req.body

   const isUserAlreadyexists = await usermodel.findOne({
      $or: [
         { username },
         { email }
      ]
   })

   if (isUserAlreadyexists) {
      return res.status(409).json({
         message: "The user is already exists "
      })
   }

   const hash = await bcryptjs.hash(password, 10)
   const user = await usermodel.create({
      username,
      email,
      password: hash,
      role
   })
   const token = jtw.sign({
      id: user._id,
      role: user.role
   }, process.env.JWT_SECRET)

   res.cookie("token", token)

   res.status(201).json({
      message: "User Created sucessfully",
      user
   })


}



async function loginuser(req,res) {

    const {username , email , password} = req.body

    const user = await usermodel.findOne({
        $or:[
            {username},
            {email}
        ]
    })

    if(!user){
        return res.status(401).json({
            message:"User not found"
        })
    }

    const isVaildPassword = await bcryptjs.compare(password,user.password)

    if(!isVaildPassword){
        return res.status(401).json({
            message:"incorrect password"
        })
    }

       const token = jtw.sign({
      id: user._id,
      role: user.role
   }, process.env.JWT_SECRET)

   res.cookie("token", token)

   res.status(200).json({
      message: "login sucessfully",
      user
   })



    
}

module.exports = { registerUser,loginuser}