require("dotenv").config();
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const fs = require("fs");
const pinataSDK = require("@pinata/sdk");


const app = express();
app.use(cors());

// Pinata proxy route
const pinataProxy = require('./pinataProxy');
app.use('/api/pinata', pinataProxy);

const upload = multer({ dest: "uploads/" });
const pinata = new pinataSDK({ pinataJWTKey: process.env.PINATA_JWT });

app.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const stream = fs.createReadStream(req.file.path);
    const result = await pinata.pinFileToIPFS(stream, {
      pinataMetadata: { name: req.file.originalname },
    });
    fs.unlinkSync(req.file.path); // delete temp file
    res.json({ ipfsHash: result.IpfsHash });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));
