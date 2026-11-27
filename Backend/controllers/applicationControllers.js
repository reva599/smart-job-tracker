const applicationService = require("../services/applicationService");

// GET all applications for logged-in user
async function getAllApplications(req, res, next) {
    try {
        const userId = req.user.id;

        const applications = await applicationService.getAllApplications(userId);

        res.status(200).json(applications);
    } catch (error) {
        next(error);
    }
}

// GET application by ID for logged-in user
async function getApplicationById(req, res, next) {
    try {
        const userId = req.user.id;

        const application = await applicationService.getApplicationById(
            req.params.id,
            userId
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json(application);
    } catch (error) {
        next(error);
    }
}

// POST create application for logged-in user
async function createApplication(req, res, next) {
    try {
        const userId = req.user.id;

        const application = await applicationService.createApplication(
            req.body,
            userId
        );

        res.status(201).json({
            message: "Application created successfully",
            application
        });
    } catch (error) {
        next(error);
    }
}

// PUT update application for logged-in user
async function updateApplication(req, res, next) {
    try {
        const userId = req.user.id;

        const application = await applicationService.updateApplication(
            req.params.id,
            userId,
            req.body
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json({
            message: "Application updated successfully",
            application
        });
    } catch (error) {
        next(error);
    }
}

// DELETE application for logged-in user
async function deleteApplication(req, res, next) {
    try {
        const userId = req.user.id;

        const application = await applicationService.deleteApplication(
            req.params.id,
            userId
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json({
            message: "Application deleted successfully",
            application
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getAllApplications,
    getApplicationById,
    createApplication,
    updateApplication,
    deleteApplication
};