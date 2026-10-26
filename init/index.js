const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../modles/listing.js");
const MONGO_URL = "mongodb://127.0.0.1:27017/HomeVista";

main()
  .then(() => {
    console.log("connected to db");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});

    initData.data = initData.data.map((obj) => ({
        ...obj,
        owner: "6ac00c3b2ba472d9d5b006e0"
    }));

    await Listing.insertMany(initData.data);

    console.log("data was initialized");
};

initDB();