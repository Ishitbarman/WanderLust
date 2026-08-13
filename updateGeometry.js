const mongoose = require("mongoose");
const axios = require("axios");
const Listing = require("./Models/listing.js");

const MONGO_URL = "mongodb://localhost:27017/wanderlust";

async function updateGeometry() {
    await mongoose.connect(MONGO_URL);
    console.log("Connected to DB");

    const listings = await Listing.find({
        geometry: { $exists: false }
    });

    console.log(`Found ${listings.length} listings without geometry`);

    for (let listing of listings) {

        try {
            const response = await axios.get(
                "https://nominatim.openstreetmap.org/search",
                {
                    params: {
                        q: listing.location,
                        format: "json",
                        limit: 1
                    },
                    headers: {
                        "User-Agent": "WanderLust/1.0"
                    }
                }
            );

            if (response.data.length === 0) {
                console.log(`Could not find location: ${listing.location}`);
                continue;
            }

            const result = response.data[0];

            listing.geometry = {
                type: "Point",
                coordinates: [
                    parseFloat(result.lon),
                    parseFloat(result.lat)
                ]
            };

            await listing.save();

            console.log(
                `Updated: ${listing.title} → ${listing.location}`
            );

            // Respect Nominatim's public API rate limit
            await new Promise(resolve => setTimeout(resolve, 1000));

        } catch (err) {
            console.log(
                `Error updating ${listing.title}:`,
                err.message
            );
        }
    }

    await mongoose.connection.close();

    console.log("Done!");
}

updateGeometry();