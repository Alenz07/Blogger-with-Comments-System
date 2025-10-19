const comments = require("../models/comment")

send_data = async(req,res)=>{

    const{name,comment,blogId} = req.body
    console.log(name,comment,blogId)
    try {
        const data  = await comments.create({
          name:name,comment:comment,blogId:blogId
        })
        res.send('info received')
    } catch (error) {
        console.log(error)
    }
}
module.exports = {send_data}