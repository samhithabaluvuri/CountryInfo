const mongoose = require("mongoose");

const countrySchema = new mongoose.Schema({

    countryName:{
        type:String,
        required:true
    },

    capital:{
        type:String,
        required:true
    },

    primeMinister:{
        type:String,
        required:true
    },

    currency:{
        type:String,
        required:true
    },

    language:{
        type:String,
        required:true
    },

    famousPlaces:[String],

    flagImage:String

},{
    timestamps:true
});

module.exports = mongoose.model("Country",countrySchema);