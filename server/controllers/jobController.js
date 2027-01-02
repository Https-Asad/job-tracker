
const Job = require("../models/Job");
const path = require("path");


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

        if (!company?.trim() || !position?.trim()) {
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
                user: req.user.id,
                status: { $ne: "Rejected" }
            },
              updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!job) {
            const existingJob = await Job.findOne({
                _id: req.params.id,
                user: req.user.id
            });

            if (existingJob?.status === "Rejected") {
                return res.status(409).json({
                    success: false,
                    message: "Rejected applications cannot be edited"
                });
            }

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




// POST: Upload CV for logged-in user's job
const uploadJobCV = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select a PDF file"
            });
        }

        const job = await Job.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        if (job.status === "Rejected") {
            return res.status(409).json({
                success: false,
                message: "Rejected applications cannot be edited"
            });
        }

        job.cvFile = {
            filename: req.file.filename,
            originalName: req.file.originalname,
            path: `uploads/cvs/${req.file.filename}`,
            uploadedAt: new Date()
        };

        await job.save();

        res.status(200).json({
            success: true,
            message: "CV uploaded successfully",
            data: job
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET: Download CV belonging to logged-in user's job
const downloadJobCV = async (req, res) => {
    try {
        const job = await Job.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!job || !job.cvFile || !job.cvFile.path) {
            return res.status(404).json({
                success: false,
                message: "CV not found"
            });
        }

        const filePath = path.resolve(
            __dirname,
            "..",
            job.cvFile.path
        );

        return res.download(filePath, job.cvFile.originalName);

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    getJobs,
    createJob,
    updateJob,
    deleteJob,
    uploadJobCV,
    downloadJobCV
};
