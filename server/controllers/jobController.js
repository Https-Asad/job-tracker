
const Job = require("../models/Job");

// GET: Get logged-in user's jobs
const getJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ user: req.user.id });

        res.status(200).json({
            success: true,
            count: jobs.length,
            data: jobs
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// POST: Create job for logged-in user
const createJob = async (req, res) => {
    try {
        const { company, position, status, location, followUpDate, cvVersion } = req.body;

        if (!company || !position) {
            return res.status(400).json({
                success: false,
                message: "Company and position are required"
            });
        }

        const job = await Job.create({
            company,
            position,
            status,
            location,
            followUpDate,
            cvVersion,
            user: req.user.id
        });

        res.status(201).json({
            success: true,
            data: job
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// PUT: Update only logged-in user's job
const updateJob = async (req, res) => {
    try {

        const {
            company,
            position,
            status,
            location,
            followUpDate,
            cvVersion
        } = req.body;

        const updates = {};

        if (company !== undefined) updates.company = company;
        if (position !== undefined) updates.position = position;
        if (status !== undefined) updates.status = status;
        if (location !== undefined) updates.location = location;
        if (followUpDate !== undefined) updates.followUpDate = followUpDate;
        if (cvVersion !== undefined) updates.cvVersion = cvVersion;
        const job = await Job.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
              updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        res.status(200).json({
            success: true,
            data: job
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// DELETE: Delete only logged-in user's job
const deleteJob = async (req, res) => {
    try {
        const job = await Job.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Job deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    getJobs,
    createJob,
    updateJob,
    deleteJob
};
