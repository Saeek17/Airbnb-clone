const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    image: {
        url: {
        type: String,
        default: "https://thumbs.dreamstime.com/b/charming-white-house-nestled-lush-mountain-landscape-serene-nature-scenery-charming-white-house-nestled-lush-mountain-379372774.jpg",
        set: (v) => v === "" ? "https://thumbs.dreamstime.com/b/charming-white-house-nestled-lush-mountain-landscape-serene-nature-scenery-charming-white-house-nestled-lush-mountain-379372774.jpg" : v,
    },
    filename: {
        type: String,
        default: "listing_Image",
    }
},
    price: Number,
    location: String,
    country: String,
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;