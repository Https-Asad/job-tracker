const express = require("express");

const {
    getJobs,
    createJob,
    updateJob,
    deleteJob,
    uploadJobCV,
    downloadJobCV
} = require("../controllers/jobController");

const protect = require("../middleware/authMiddleware");
const uploadCV = require("../middleware/uploadMiddleware");

const router = express.Router();


router.get("/", protect, getJobs);
router.post("/", protect,createJob);
router.put("/:id",protect, updateJob);
router.delete("/:id", protect, deleteJob);

router.post("/:id/cv", protect, uploadCV, uploadJobCV);
router.get("/:id/cv", protect, downloadJobCV);

module.exports = router;
