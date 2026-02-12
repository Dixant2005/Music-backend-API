const jwt = require('jsonwebtoken')

async function authArtist(req,res,next){

    const token = req.cookies.token
    
        if (!token) {
            return res.status(401).json({
                message: "Token not found"
            })
        }
    
        let decode;
        try {
            decode = jwt.verify(token, process.env.JWT_SECRET)
            if (decode.role != "artist") {
                return res.status(403).json({
                    message: "you dont have access to create album"
                })
            }
            next()
    
        }
        catch (e) {
            return res.status(401).json({
                message: " token not verify",
                e
            })
            
        }
}


async function Checkuser(req,res,next) {

    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message:"please make a account to use our app function"
        })
    }
    next()
    
}

module.exports = {authArtist,Checkuser}