
require("dotenv").config();

const mongoose = require("mongoose");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const Listing = require("../modles/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/HomeVista";

const geocodingClient = mbxGeocoding({
    accessToken: process.env.MAP_TOKEN,
});

async function fixGeometry() {
    try {
        await mongoose.connect(MONGO_URL);
        console.log("Connected to HomeVista");

        const listings = await Listing.find({});

        for (const listing of listings) {
            const coords = listing.geometry?.coordinates;

            if (
                Array.isArray(coords) &&
                coords.length === 2 &&
                coords.every(Number.isFinite)
            ) {
                console.log("Already valid:", listing.title);
                continue;
            }

            const query = [listing.location, listing.country]
                .filter(Boolean)
                .join(", ");

            if (!query) {
                console.log("Missing location:", listing.title);
                continue;
            }

            try {
                const response = await geocodingClient
                    .forwardGeocode({
                        query,
                        limit: 1,
                    })
                    .send();

                const feature = response.body.features[0];
                const newCoords = feature?.geometry?.coordinates;

                if (
                    !Array.isArray(newCoords) ||
                    newCoords.length !== 2 ||
                    !newCoords.every(Number.isFinite)
                ) {
                    console.log("No coordinates found:", listing.title);
                    continue;
                }

                listing.geometry = feature.geometry;
                await listing.save();

                console.log("Saved:", listing.title, newCoords);
            } catch (error) {
                console.error("Failed:", listing.title, error.message);
            }
        }

        console.log("Finished updating coordinates.");
    } finally {
        await mongoose.disconnect();
    }
}

fixGeometry().catch((error) => {
    console.error("Error:", error.message);
});
