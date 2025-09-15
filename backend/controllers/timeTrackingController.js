const Task = require("../models/Task");

/**
 * Start time tracking for a task
 * @route POST /api/tasks/:id/time/start
 * @access Private
 */
const startTimeTracking = async (req, res) => {
  try {
    const taskId = req.params.id;
    const userId = req.user._id;
    const { description } = req.body;

    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    // Check if user is assigned to this task
    const isAssigned = task.assignedTo.some(
      (id) => id.toString() === userId.toString()
    );
    
    if (!isAssigned && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to track time for this task" });
    }

    // Check if there's already an active time log
    const activeTimeLog = task.timeLogs.find(
      (log) => log.userId.toString() === userId.toString() && !log.endTime
    );

    if (activeTimeLog) {
      return res.status(400).json({ message: "Time tracking already started for this task" });
    }

    // Create new time log
    const timeLog = {
      userId,
      startTime: new Date(),
      description: description || "Working on task"
    };

    task.timeLogs.push(timeLog);
    
    // Update task status to "In Progress" if it's "Pending"
    if (task.status === "Pending") {
      task.status = "In Progress";
      task.startedAt = new Date();
    }

    await task.save();

    res.json({ 
      message: "Time tracking started", 
      timeLogId: task.timeLogs[task.timeLogs.length - 1]._id 
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

/**
 * Stop time tracking for a task
 * @route POST /api/tasks/:id/time/stop
 * @access Private
 */
const stopTimeTracking = async (req, res) => {
  try {
    const taskId = req.params.id;
    const userId = req.user._id;

    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    // Find active time log
    const activeTimeLog = task.timeLogs.find(
      (log) => log.userId.toString() === userId.toString() && !log.endTime
    );

    if (!activeTimeLog) {
      return res.status(400).json({ message: "No active time tracking found" });
    }

    // Calculate duration
    const endTime = new Date();
    const duration = Math.round((endTime - activeTimeLog.startTime) / (1000 * 60)); // in minutes

    // Update time log
    activeTimeLog.endTime = endTime;
    activeTimeLog.duration = duration;

    // Update task actual time
    task.calculateActualTime();
    await task.save();

    res.json({ 
      message: "Time tracking stopped", 
      duration: duration,
      totalActualTime: task.actualTime
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

/**
 * Get time tracking data for a task
 * @route GET /api/tasks/:id/time
 * @access Private
 */
const getTimeTrackingData = async (req, res) => {
  try {
    const taskId = req.params.id;
    const userId = req.user._id;

    const task = await Task.findById(taskId).populate('timeLogs.userId', 'name email');
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    // Check if user is assigned to this task
    const isAssigned = task.assignedTo.some(
      (id) => id.toString() === userId.toString()
    );
    
    if (!isAssigned && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to view time tracking for this task" });
    }

    // Calculate time statistics
    const totalEstimatedTime = task.estimatedTime;
    const totalActualTime = task.actualTime;
    const timeEfficiency = totalEstimatedTime > 0 ? (totalActualTime / totalEstimatedTime) * 100 : 0;

    // Get user's time logs
    const userTimeLogs = task.timeLogs.filter(
      (log) => log.userId._id.toString() === userId.toString()
    );

    res.json({
      taskId: task._id,
      title: task.title,
      estimatedTime: totalEstimatedTime,
      actualTime: totalActualTime,
      timeEfficiency: Math.round(timeEfficiency),
      timeLogs: userTimeLogs,
      isTracking: userTimeLogs.some(log => !log.endTime)
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

/**
 * Get time tracking analytics for user
 * @route GET /api/time/analytics
 * @access Private
 */
const getTimeAnalytics = async (req, res) => {
  try {
    const userId = req.user._id;
    const { period = 'week' } = req.query; // week, month, year

    // Calculate date range
    const now = new Date();
    let startDate;
    
    switch (period) {
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'month':
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      case 'year':
        startDate = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
        break;
      default:
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    }

    // Get tasks with time logs for the user
    const tasks = await Task.find({
      assignedTo: userId,
      'timeLogs.userId': userId,
      'timeLogs.startTime': { $gte: startDate }
    }).select('title estimatedTime actualTime timeLogs status');

    // Calculate analytics
    let totalEstimatedTime = 0;
    let totalActualTime = 0;
    let completedTasks = 0;
    let totalTasks = tasks.length;

    tasks.forEach(task => {
      totalEstimatedTime += task.estimatedTime || 0;
      totalActualTime += task.actualTime || 0;
      if (task.status === 'Completed') completedTasks++;
    });

    const timeEfficiency = totalEstimatedTime > 0 ? (totalActualTime / totalEstimatedTime) * 100 : 0;
    const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

    res.json({
      period,
      totalTasks,
      completedTasks,
      completionRate: Math.round(completionRate),
      totalEstimatedTime,
      totalActualTime,
      timeEfficiency: Math.round(timeEfficiency),
      averageTaskTime: totalTasks > 0 ? Math.round(totalActualTime / totalTasks) : 0
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  startTimeTracking,
  stopTimeTracking,
  getTimeTrackingData,
  getTimeAnalytics
};
