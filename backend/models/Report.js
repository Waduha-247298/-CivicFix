const mongoose = require("mongoose");
const reportSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: [
            "Garbage",
            "Road Damage",
            "Water Problem",
            "Streetlight",
            "Drainage",
            "Other"
        ]
    },
    description: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    image: {
        type: String,
        default: ""
    },
    status: {
        type: String,
        enum: [
            "Submitted",
            "Under Review",
            "In Progress",
            "Resolved"
        ],
        default: "Submitted"
    },
    reportedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    adminRemarks: {
        type: String,
        default: ""
    }
}, { timestamps: true });
const Report = mongoose.model("Report", reportSchema);
module.exports = Report;
