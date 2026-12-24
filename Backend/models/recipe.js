const mongoose = require('mongoose');


const recipeSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    Ingredients:{
        type:[String],
        required:true
    },
    Instructions:{
        type:String,
        required:true,
        alias:'Instruction'
    },
    Time:{
        type:String,
        
    }, 
    Coverimg:{
        type:String,
        
    }
},{ timestamps:true});

module.exports = mongoose.model("Recipe",recipeSchema);



