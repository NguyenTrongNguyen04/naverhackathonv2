const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
    text: { type: String, required: true },
    completed: { type: Boolean, default: false },
    completedAt: { type: Date },
    estimatedTime: { type: Number, default: 0 }, // in minutes
    actualTime: { type: Number, default: 0 }, // in minutes
});

const timeLogSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    startTime: { type: Date, required: true },
    endTime: { type: Date },
    duration: { type: Number, default: 0 }, // in minutes
    description: { type: String },
});

const taskSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        description: { type: String },
        priority: { type: String, enum: ["Low", "Medium", "High"], default: "Medium" },
        status: { type: String, enum: ["Pending", "In Progress", "Completed"], default: "Pending" },
        dueDate: { type: Date, required: true },
        assignedTo: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
        createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        attachments: [{ type: String }],
        todoChecklist: [todoSchema], 
        progress: { type: Number, default: 0 },
        
        // Time tracking fields
        estimatedTime: { type: Number, default: 0 }, // total estimated time in minutes
        actualTime: { type: Number, default: 0 }, // total actual time in minutes
        timeLogs: [timeLogSchema],
        startedAt: { type: Date },
        completedAt: { type: Date },
        
    },
    { timestamps: true }
);

// Calculate total estimated time from todo checklist
taskSchema.pre('save', function(next) {
    if (this.todoChecklist && this.todoChecklist.length > 0) {
        this.estimatedTime = this.todoChecklist.reduce((total, todo) => total + (todo.estimatedTime || 0), 0);
    }
    next();
});

// Calculate total actual time from time logs
taskSchema.methods.calculateActualTime = function() {
    this.actualTime = this.timeLogs.reduce((total, log) => total + (log.duration || 0), 0);
    return this.actualTime;
};

module.exports = mongoose.model("Task", taskSchema);
