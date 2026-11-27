const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

// Protect all routes below this line
router.use(authMiddleware);


//Import controller functions
const {
    getAllApplications,
    getApplicationById,
    createApplication,
    updateApplication,
    deleteApplication
} = require("../controllers/applicationControllers");

//GET all applications
router.get("/", getAllApplications);

//GET applications by ID
router.get("/:id", getApplicationById);

//POST create application
router.post("/", createApplication);

//PUT update application
router.put("/:id", updateApplication);

//DELETE application
router.delete("/:id", deleteApplication);

module.exports = router;