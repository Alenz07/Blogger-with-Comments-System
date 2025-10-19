const express = require("express")
router = express.Router()
comment  = require("../controller/comment")
router.post("/", comment.send_data)

module.exports = router