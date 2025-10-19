const blog = require("../models/blog")
const comments = require("../models/comment")
send_data = async(req,res)=>{
    const{title,author,content} = req.body
    try {
        
        const data  = await blog.create({
            title:title,author:author,content:content
        })
        res.send('info received')
    } catch (error) {
        console.log(error)
    }
}
receive_data = async(req,res)=>{
    try {
        const data = await blog.findAll({
            include:[{model:comments}]
        })
        res.send(data)
    } catch (error) {
        console.log(error)
    }
}
module.exports = {send_data,receive_data}