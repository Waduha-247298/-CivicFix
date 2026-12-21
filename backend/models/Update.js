const mongoose = require("mongoose");
const updateSchema = new mongoose.Schema(
    {
        report: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Report",
            required: true
        },

        previousStatus: {
            type: String,
            default: ""
        },

        newStatus: {
            type: String,
            enum: [
                "Submitted",
                "Under Review",
                "In Progress",
                "Resolved"
            ],
            required: true
        },

        remarks: {
            type: String,
            default: ""
        },

        updatedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);
const Update = mongoose.model("Update", updateSchema);
module.exports = Update;
