const Listing = require("../Models/listing.js");
const axios = require("axios");

module.exports.index = async (req,res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
}

module.exports.renderNewForm = (req,res) => {
    res.render("listings/new.ejs");
}

module.exports.showListing = async (req,res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id).populate({path: "reviews", populate: {path: "author"}}).populate("owner");
    if(!listing){
        req.flash("error", "Cannot find that listing!");
        return res.redirect("/listings");
    }
    console.log(listing);
    res.render("listings/show.ejs", { listing});
}

module.exports.createListing = async (req,res, next) => {

    const response = await axios.get(
        "https://nominatim.openstreetmap.org/search",
        {
            params: {
                q: req.body.listing.location,
                format: "json",
                limit: 1
            },
            headers: {
                "User-Agent": "WanderLust/1.0"
            }
        }
    );

    const coordinates = response.data[0];

    const newListing = new Listing(req.body.listing);

    newListing.image = {
        filename: req.file.filename,
        url: req.file.path
    };

    newListing.geometry = {
        type: "Point",
        coordinates: [
            parseFloat(coordinates.lon),
            parseFloat(coordinates.lat)
        ]
    };

    newListing.owner = req.user._id;

    await newListing.save();
    req.flash("success", "Successfully created a new listing!");
    res.redirect("/listings");
}

module.exports.editListing = async (req,res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
        req.flash("error", "Cannot find that listing!");
        return res.redirect("/listings");
    }
    
    let orginalImageUrl = listing.image.url;
    orginalImageUrl = orginalImageUrl.replace("/upload", "/upload/w_300,h_300");
    res.render("listings/edit.ejs", { listing, orginalImageUrl });
}

module.exports.updateListing = async (req,res) => {
    let {id} = req.params;
    let listing = await Listing.findByIdAndUpdate(id, {...req.body.listing});

    if(typeof req.file !== "undefined"){   
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = {
            filename: filename,
            url: url
        };
        await listing.save();
    }
    req.flash("success", "Successfully updated the listing!");
    res.redirect(`/listings/${id}`);
}

module.exports.deleteListing = async (req,res) =>{
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success", "Successfully deleted the listing!");
    res.redirect("/listings");
}