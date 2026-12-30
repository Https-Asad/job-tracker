
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        company: {
            type: String,
            required: true
        },

        position: {
            type: String,
            required: true
        },

        status: {
            type: String,
            enum: ["Applied", "Interview", "Offer", "Rejected"],
            default: "Applied"
        },

        location: String,

        appliedDate: {
            type: Date,
            default: Date.now
        },

        followUpDate: {
            type: Date
        },


        cvVersion: {
            type: String,
            trim: true
        },

        cvFile: {
            filename: String,
            originalName: String,
            path: String,
            uploadedAt: Date
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);
