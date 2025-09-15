/**
 * Input validation middleware for various endpoints
 */

// Validation for user registration
const validateUserRegistration = (req, res, next) => {
  const { name, email, password } = req.body;
  const errors = [];

  // Name validation
  if (!name || name.trim().length < 2) {
    errors.push("Name must be at least 2 characters long");
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.push("Please provide a valid email address");
  }

  // Password validation
  if (!password || password.length < 8) {
    errors.push("Password must be at least 8 characters long");
  }

  if (errors.length > 0) {
    return res.status(400).json({ 
      message: "Validation failed", 
      errors 
    });
  }

  next();
};

// Validation for user login
const validateUserLogin = (req, res, next) => {
  const { email, password } = req.body;
  const errors = [];

  if (!email || !password) {
    errors.push("Email and password are required");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email && !emailRegex.test(email)) {
    errors.push("Please provide a valid email address");
  }

  if (errors.length > 0) {
    return res.status(400).json({ 
      message: "Validation failed", 
      errors 
    });
  }

  next();
};

// Validation for task creation (strict)
const validateTaskCreate = (req, res, next) => {
  const { title, description, priority, dueDate, assignedTo, todoChecklist } = req.body;
  const errors = [];

  // Title validation (required)
  if (!title || title.trim().length < 3) {
    errors.push("Title must be at least 3 characters long");
  }

  // Description validation (required)
  if (!description || description.trim().length < 10) {
    errors.push("Description must be at least 10 characters long");
  }

  // Priority validation (optional but must be valid)
  const validPriorities = ["Low", "Medium", "High"];
  if (priority && !validPriorities.includes(priority)) {
    errors.push("Priority must be Low, Medium, or High");
  }

  // Due date validation (required and must be in the future)
  if (!dueDate) {
    errors.push("Due date is required");
  } else {
    const dueDateObj = new Date(dueDate);
    const now = new Date();
    if (isNaN(dueDateObj.getTime()) || dueDateObj <= now) {
      errors.push("Due date must be a valid date in the future");
    }
  }

  // assignedTo validation (required array)
  if (!Array.isArray(assignedTo) || assignedTo.length === 0) {
    errors.push("assignedTo must be a non-empty array");
  }

  // todoChecklist validation (optional but if provided must be array)
  if (todoChecklist && !Array.isArray(todoChecklist)) {
    errors.push("todoChecklist must be an array");
  }

  if (errors.length > 0) {
    return res.status(400).json({ message: "Validation failed", errors });
  }

  next();
};

// Validation for task update (partial)
const validateTaskUpdate = (req, res, next) => {
  const { title, description, priority, dueDate, assignedTo, status, todoChecklist, progress } = req.body;
  const errors = [];

  // If no updatable fields provided, reject
  if (
    title === undefined &&
    description === undefined &&
    priority === undefined &&
    dueDate === undefined &&
    assignedTo === undefined &&
    status === undefined &&
    todoChecklist === undefined &&
    progress === undefined
  ) {
    return res.status(400).json({ message: "No valid fields provided for update" });
  }

  // Title (optional)
  if (title !== undefined && title.trim().length < 3) {
    errors.push("Title must be at least 3 characters long");
  }

  // Description (optional)
  if (description !== undefined && description.trim().length < 10) {
    errors.push("Description must be at least 10 characters long");
  }

  // Priority (optional)
  const validPriorities = ["Low", "Medium", "High"];
  if (priority !== undefined && !validPriorities.includes(priority)) {
    errors.push("Priority must be Low, Medium, or High");
  }

  // Status (optional)
  const validStatuses = ["Pending", "In Progress", "Completed"];
  if (status !== undefined && !validStatuses.includes(status)) {
    errors.push("Status must be Pending, In Progress, or Completed");
  }

  // Due date (optional)
  if (dueDate !== undefined) {
    const dueDateObj = new Date(dueDate);
    if (isNaN(dueDateObj.getTime())) {
      errors.push("Due date must be a valid date");
    }
  }

  // assignedTo (optional)
  if (assignedTo !== undefined && !Array.isArray(assignedTo)) {
    errors.push("assignedTo must be an array");
  }

  // progress (optional)
  if (progress !== undefined && (typeof progress !== 'number' || progress < 0 || progress > 100)) {
    errors.push("progress must be a number between 0 and 100");
  }

  // todoChecklist (optional loose check)
  if (todoChecklist !== undefined && !Array.isArray(todoChecklist)) {
    errors.push("todoChecklist must be an array");
  }

  if (errors.length > 0) {
    return res.status(400).json({ message: "Validation failed", errors });
  }

  next();
};

// Validation for todo checklist update (partial items allowed)
const validateTodoChecklist = (req, res, next) => {
  const { todoChecklist } = req.body;
  const errors = [];

  if (!Array.isArray(todoChecklist)) {
    errors.push("todoChecklist must be an array");
  } else {
    todoChecklist.forEach((item, index) => {
      if (item.text !== undefined && item.text.trim().length === 0) {
        errors.push(`Todo item ${index + 1} text cannot be empty`);
      }
      if (item.completed !== undefined && typeof item.completed !== 'boolean') {
        errors.push(`Todo item ${index + 1} completed status must be boolean if provided`);
      }
    });
  }

  if (errors.length > 0) {
    return res.status(400).json({ 
      message: "Validation failed", 
      errors 
    });
  }

  next();
};

module.exports = {
  validateUserRegistration,
  validateUserLogin,
  validateTaskCreate,
  validateTaskUpdate,
  validateTodoChecklist
};
