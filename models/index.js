const blog = require("./blog")
const comment = require("./comment")
blog.hasMany(comment)
comment.belongsTo(blog)

module.exports = {blog,comment}