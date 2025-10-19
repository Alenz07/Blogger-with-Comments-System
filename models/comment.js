const sequelize = require("../utils/database")

const{DataTypes} = require("sequelize")

const comment = sequelize.define("comment",{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey : true

    },
    name:{
     type:DataTypes.STRING   
    },
    comment:{
        type:DataTypes.STRING
    
    }
})

module.exports = comment