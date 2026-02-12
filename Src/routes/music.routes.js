const express = require('express')
const routes = express.Router()
const MusicController = require('../Controller/music.controller')
const astistMiddleware  = require('../middleware/auth.middleware')

const multer = require('multer')
const upload = multer({
    storage:multer.memoryStorage()
})

routes.post('/upload',astistMiddleware.authArtist ,upload.single('music'),MusicController.musicCreate)
routes.post('/album',astistMiddleware.authArtist ,MusicController.ablumCreate)
routes.get('/',astistMiddleware.Checkuser,MusicController.getmusic)


module.exports = routes