const mongoose = require("mongoose");
const initData = require("./data.js"); 
const Listing = require("../Models/listing.js");

const MONGO_URL = "mongodb://localhost:27017/wanderlust";

main().then(() => {
    console.log("Connected to DB");
}).catch((err) => {
    console.log(err);
})

async function main(){
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({...obj, owner: "6a72dc12c45e4f2a8c8ed5d8"}));
    await Listing.insertMany(initData.data);
    console.log("DB initialized");
}

initDB();
