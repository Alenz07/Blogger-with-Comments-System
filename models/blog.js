const sequelize = require("../utils/database")

const{DataTypes} = require("sequelize")

const blog = sequelize.define("blog",{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey : true

    },
    title:{
        type:DataTypes.STRING
    
    },
    author:{
        type: DataTypes.STRING
    },
    content:{
        type: DataTypes.STRING
}
})

module.exports = blog