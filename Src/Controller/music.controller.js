const musicmodel = require('../Model/music.model')
const jwt = require('jsonwebtoken')
const { uploadFile } = require('../service/storage.service')
const albumModel = require('../Model/album.model')


async function musicCreate(req, res) {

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
                message: "you dont have access to create music"
            })
        }

    }
    catch (e) {
        return res.status(401).json({
            message: " token not verify"
        })
    }

    const { title } = req.body
    const file = req.file

    if (!file) {
        return res.status(400).json({
            message: "No music file provided"
        })
    }

    try {
        const upload = await uploadFile(file.buffer.toString('base64'))

        const music = await musicmodel.create({
            url: upload.url,
            title: title || "Untitled Track", // Fallback for title
            artist: decode.id
        })

        res.status(201).json({
            message: "music created successfully",
            music
        })
    } catch (error) {
        console.error("Error creating music:", error)
        res.status(500).json({
            message: "Failed to create music",
            error: error.message
        })
    }

}

async function ablumCreate(req,res){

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

    }
    catch (e) {
        return res.status(401).json({
            message: " token not verify",
            e
        })
        
    }
    const {title ,musicIds} = req.body
    const ablum = await albumModel.create({
        title,
        artist : decode.id,
        music:musicIds
    })
    res.status(201).json({
        message:"album created suceesfully",
        ablum
    })


}


async function getmusic(req , res) {
  
     const music =  await musicmodel.find().populate("artist")
    res.status(200).json({
        message: " Music fetch suceesfully ",
        music

    })
  

    
    
}

module.exports = { musicCreate,ablumCreate,getmusic }
