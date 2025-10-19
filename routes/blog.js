const express = require("express")
router = express.Router()
blog  = require("../controller/blog")
router.post("/", blog.send_data)
router.get("/",blog.receive_data)
module.exports = router