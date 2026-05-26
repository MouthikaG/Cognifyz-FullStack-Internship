const mongoose=require("mongoose");

const applicationSchema=

new mongoose.Schema({

name:String,

email:String,

phone:String,

college:String,

domain:String,

skills:String,

experience:String

});

module.exports=

mongoose.model(
"Application",
applicationSchema
);