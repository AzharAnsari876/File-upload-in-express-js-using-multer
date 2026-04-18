import express from "express";
import multer from "multer";
import path from "path";
const app = express();
const PORT = 5000;

//Store Configure
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

//Upload Middleware
const upload = multer({ storage: storage });

//Create upload folder if no exists
import fs from "fs";
if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}

//Create Routes
app.get("/", (req, res) => {
  res.send(`
    <h1>File Upload Server</h1>
    <form method="POST" action="/upload" enctype="multipart/form-data">
    <input type="file" name="myfile" />
    <button type="submit">Upload File</button>
    </form>
    `);
});

//File upload Endpoint
app.post("/upload", upload.single("myfile"), (req, res) => {
  console.log(req.file);
  res.send("File uploaded successfully: " + req.file.filename);
});

//Start the Server
app.listen(PORT, () => {
  console.log(`Server is running on: ${PORT}`);
});
