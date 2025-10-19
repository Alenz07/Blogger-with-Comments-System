const db = require("./utils/database")
const express = require("express");
const mysql = require("mysql2"); 
const post = require("./routes/blog")
const comments = require("./routes/comment")
const path = require("path")
const app = express();
const{bus,comment} = require("./models")

app.use(express.json());
app.use(express.static("public"))
app.use("/post",post )
app.use("/comment",comments)

app.get("/", (req, res) => {

res.sendFile(path.join(__dirname,"/views","/index.html"))
});

db.sync({ force: true })
  .then(() => {
    app.listen(2000, () => {
      console.log("✅ Server is running on http://localhost:2000");
    });
  })
  .catch((err) => {
    console.error("❌ Database sync failed:", err);
  });