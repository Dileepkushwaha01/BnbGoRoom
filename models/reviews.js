const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./reviews");


const reviewSchema = new Schema({
    comment: String,
    rating: {
        type: Number,
        min: 1,
        max: 5,
    },
    createdAt: {
        type: Date, // fixed: was 'Data'
        default: Date.now // pass function, don't call it here
    },
    author: {
        type: Schema.Types.ObjectId,
        ref: "User",
    }
});

module.exports = mongoose.model("Review", reviewSchema); // fixed: was mongoose.module