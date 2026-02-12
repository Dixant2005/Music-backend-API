require('dotenv').config();
const ImageKit = require("@imagekit/nodejs");

console.log("Running auth verification...");
console.log("Public Key:", process.env.IMAGEKIT_PUBLIC_KEY ? "Found" : "Missing");
console.log("Private Key:", process.env.IMAGEKIT_PRIVATE_KEY ? "Found" : "Missing");
console.log("Endpoint:", process.env.IMAGEKIT_URL_ENDPOINT ? "Found" : "Missing");

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY ? process.env.IMAGEKIT_PUBLIC_KEY.trim() : "",
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY ? process.env.IMAGEKIT_PRIVATE_KEY.trim() : "",
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT ? process.env.IMAGEKIT_URL_ENDPOINT.trim() : ""
});

async function verify() {
    try {
        console.log("Testing Upload...");
        const result = await imagekit.files.upload({
            file: Buffer.from("test content").toString('base64'),
            fileName: "test_upload.txt"
        });
        console.log("Success! File uploaded:", result.url);
        console.log("Auth verified successfully.");
    } catch (error) {
        console.error("Auth Failed:", error.message);
        if (error.help) console.error("Help:", error.help);
        if (error.response) console.error("Response:", error.response);
    }
}

verify();
