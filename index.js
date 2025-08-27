const express = require("express");
const cors = require("cors");
const multer = require("multer");
require("dotenv").config();

const upload = multer({ dest: "uploads/" });
const app = express();

app.use(cors());

app.use("/public", express.static(process.cwd() + "/public"));

app.get("/", function (req, res) {
  res.sendFile(process.cwd() + "/views/index.html");
});

app.post("/api/fileanalyse", upload.single("upfile"), (req, res) => {
  console.log("File upload request received");
  console.log("req.file:", req.file);

  if (req.file) {
    const file = req.file;
    const response = {
      name: file.originalname,
      type: file.mimetype,
      size: file.size,
    };

    console.log("Sending response:", response);
    res.json(response);
  } else {
    console.log("No file received");
    res.status(400).json({ error: "file is missing" });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log("Your app is listening on port " + port);
});
