const ImageKit = require("@imagekit/nodejs")
const imagekitclient = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY ? process.env.IMAGEKIT_PUBLIC_KEY.trim() : "",
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY ? process.env.IMAGEKIT_PRIVATE_KEY.trim() : "",
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT ? process.env.IMAGEKIT_URL_ENDPOINT.trim() : ""
})

async function uploadFile(file) {
    try {
        const response = await imagekitclient.files.upload({
            file,
            fileName: "music" + Date.now(),
            folder: "music"
        })
        return response
    } catch (error) {
        console.error("ImageKit Upload Error:", error);
        throw error;
    }
}

module.exports = { uploadFile }
