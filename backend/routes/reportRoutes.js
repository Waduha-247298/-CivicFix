const express = require("express");
const upload = require("../middleware/upload");
const router = express.Router();
const {
    createReport,
    getMyReports,
    getAllReports,
    getReportById,
    updateReport,
    deleteReport,
    updateReportStatus,
    getReportStats,
    getReportHistory
} = require("../controllers/reportController");
const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");
// Create a new report with image
router.post(
    "/",
    protect,
    upload.single("image"),
    createReport
);
// Get citizen's own reports
router.get(
    "/my-reports",
    protect,
    getMyReports
);

// Get all reports (Admin only)
router.get(
    "/",
    protect,
    adminOnly,
    getAllReports
);

// Get report statistics (Admin only)
router.get(
    "/stats",
    protect,
    adminOnly,
    getReportStats
);
// Update report status (Admin only)
router.patch(
    "/:id/status",
    protect,
    adminOnly,
    updateReportStatus
);
// Get report history
router.get(
    "/:id/history",
    protect,
    getReportHistory
);
// Get single report
router.get(
    "/:id",
    protect,
    getReportById
);
// Update report including optional new image
router.put(
    "/:id",
    protect,
    upload.single("image"),
    updateReport
);
// Delete report
router.delete(
    "/:id",
    protect,
    deleteReport
);
module.exports = router;
