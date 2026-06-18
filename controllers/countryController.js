const Country = require("../models/countrymodel");
const cloudinary = require("../config/cloudinary");

const addCountry = async(req,res)=>{

    try{

        let imageUrl = "";

        if(req.file){

            const result =
            await cloudinary.uploader.upload(
                req.file.path
            );

            imageUrl = result.secure_url;
        }

        const country =
        await Country.create({

            countryName:req.body.countryName,

            capital:req.body.capital,

            primeMinister:req.body.primeMinister,

            currency:req.body.currency,

            language:req.body.language,

            famousPlaces:
            req.body.famousPlaces
            ? req.body.famousPlaces.split(",")
            : [],

            flagImage:imageUrl

        });

        res.status(201).json(country);

    }
    catch(error){
        res.status(500).json(error);
    }
};

const getCountries = async(req,res)=>{
    const countries = await Country.find();
    res.json(countries);
};

const getCountry = async(req,res)=>{
    const country = await Country.findById(req.params.id);
    res.json(country);
};

const updateCountry = async(req,res)=>{
    const country =
    await Country.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );

    res.json(country);
};

const deleteCountry = async(req,res)=>{
    await Country.findByIdAndDelete(req.params.id);

    res.json({
        message:"Deleted"
    });
};

module.exports = {
    addCountry,
    getCountries,
    getCountry,
    updateCountry,
    deleteCountry
};