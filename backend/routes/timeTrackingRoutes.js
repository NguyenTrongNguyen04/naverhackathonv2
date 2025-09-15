const express = require("express");
const { protect } = require("../middlewares/authMiddleware");
const { 
  startTimeTracking, 
  stopTimeTracking, 
  getTimeTrackingData, 
  getTimeAnalytics 
} = require("../controllers/timeTrackingController");

const router = express.Router();

// Time tracking routes
router.post("/:id/time/start", protect, startTimeTracking);
router.post("/:id/time/stop", protect, stopTimeTracking);
router.get("/:id/time", protect, getTimeTrackingData);
router.get("/analytics", protect, getTimeAnalytics);

module.exports = router;
