const mongoose = require("mongoose");
const connectDB = () => {
    return mongoose.connect(process.env.MONGO_URI)
        .then(() => {
            console.log("MongoDB Connected Successfully!");
        });
};
module.exports = connectDB;
