const cloudinary = require("../config/cloudinary");
const Report = require("../models/Report");
const Update = require("../models/Update");
// Upload image to Cloudinary
const uploadToCloudinary = (buffer) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder: "civicfix/reports",
                resource_type: "image"
            },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result);
                }
            }
        );
        stream.end(buffer);
    });
};
// Create a new report
const createReport = async (req, res) => {
    try {
        const { title, category, description, location } = req.body;

        if (!title || !category || !description || !location) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields."
            });
        }

        let imageUrl = "";

        if (req.file) {
            const uploadedImage = await uploadToCloudinary(req.file.buffer);
            imageUrl = uploadedImage.secure_url;
        }

        const report = await Report.create({
            title,
            category,
            description,
            location,
            image: imageUrl,
            reportedBy: req.user.id
        });

        return res.status(201).json({
            success: true,
            message: "Report submitted successfully!",
            report
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
// Get logged-in citizen's reports
const getMyReports = async (req, res) => {
    try {
        const reports = await Report.find({
            reportedBy: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            totalReports: reports.length,
            reports
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
// Get all reports (Admin)
const getAllReports = async (req, res) => {
    try {
        const reports = await Report.find()
            .populate("reportedBy", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            totalReports: reports.length,
            reports
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
// Get single report
const getReportById = async (req, res) => {
    try {
        const report = await Report.findById(req.params.id)
            .populate("reportedBy", "name email");

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found."
            });
        }
        // Admin can access all reports, even if citizen is deleted
        if (
            req.user.role !== "admin" &&
            (
                !report.reportedBy ||
                report.reportedBy._id.toString() !== req.user.id
            )
        ) {
            return res.status(403).json({
                success: false,
                message: "Access denied."
            });
        }

        res.status(200).json({
            success: true,
            report
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
// Update report including optional image
const updateReport = async (req, res) => {
    try {
        const { title, category, description, location } = req.body;

        const report = await Report.findById(req.params.id);

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found."
            });
        }

        if (report.reportedBy.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "You can only update your own reports."
            });
        }

        if (!["Submitted", "Under Review"].includes(report.status)) {
            return res.status(400).json({
                success: false,
                message: "This report can no longer be edited."
            });
        }
        if (title !== undefined) report.title = title;
        if (category !== undefined) report.category = category;
        if (description !== undefined) report.description = description;
        if (location !== undefined) report.location = location;
        // Replace image only when a new image is uploaded
        if (req.file) {
            const uploadedImage = await uploadToCloudinary(req.file.buffer);
            report.image = uploadedImage.secure_url;
        }
        const updatedReport = await report.save();
        return res.status(200).json({
            success: true,
            message: "Report updated successfully!",
            report: updatedReport
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
// Delete report
const deleteReport = async (req, res) => {
    try {
        const report = await Report.findById(req.params.id);

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found."
            });
        }

        if (report.reportedBy.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "You can only delete your own reports."
            });
        }

        await report.deleteOne();

        res.status(200).json({
            success: true,
            message: "Report deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
// Update report status (Admin)
const updateReportStatus = async (req, res) => {
    try {
        const { status, adminRemarks } = req.body;

        const validStatuses = [
            "Submitted",
            "Under Review",
            "In Progress",
            "Resolved"
        ];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid report status"
            });
        }

        const report = await Report.findById(req.params.id);

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found"
            });
        }

        const previousStatus = report.status;

        report.status = status;

        if (adminRemarks !== undefined) {
            report.adminRemarks = adminRemarks;
        }

        await report.save();

        const update = await Update.create({
            report: report._id,
            previousStatus,
            newStatus: status,
            remarks: adminRemarks || "",
            updatedBy: req.user.id
        });

        res.status(200).json({
            success: true,
            message: "Report status updated successfully",
            report,
            update
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error updating report status",
            error: error.message
        });
    }
};
// Get report statistics
const getReportStats = async (req, res) => {
    try {
        const totalReports = await Report.countDocuments();

        const submitted = await Report.countDocuments({
            status: "Submitted"
        });

        const underReview = await Report.countDocuments({
            status: "Under Review"
        });

        const inProgress = await Report.countDocuments({
            status: "In Progress"
        });

        const resolved = await Report.countDocuments({
            status: "Resolved"
        });

        res.status(200).json({
            success: true,
            statistics: {
                totalReports,
                submitted,
                underReview,
                inProgress,
                resolved
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
// Get report update history
const getReportHistory = async (req, res) => {
    try {
        const report = await Report.findById(req.params.id);

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found"
            });
        }
        // Admin can access history even if citizen is deleted
        if (
            req.user.role !== "admin" &&
            (
                !report.reportedBy ||
                report.reportedBy.toString() !== req.user.id
            )
        ) {
            return res.status(403).json({
                success: false,
                message: "Access denied"
            });
        }

        const updates = await Update.find({
            report: req.params.id
        })
            .populate("updatedBy", "name email")
            .sort({ createdAt: 1 });

        res.status(200).json({
            success: true,
            totalUpdates: updates.length,
            history: updates
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching report history",
            error: error.message
        });
    }
};
// Export all controller functions
module.exports = {
    createReport,
    getMyReports,
    getAllReports,
    getReportById,
    updateReport,
    deleteReport,
    updateReportStatus,
    getReportStats,
    getReportHistory
};
