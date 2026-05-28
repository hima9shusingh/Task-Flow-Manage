const Task = require('../models/Task');

// @desc    Get tasks
// @route   GET /api/tasks
// @access  Private
const getTasks = async (req, res) => {
  const { status, priority, search } = req.query;
  
  let query = { user: req.user._id };

  if (status && status !== 'all') {
    query.status = status;
  }
  
  if (priority && priority !== 'all') {
    query.priority = priority;
  }
  
  if (search) {
    query.title = { $regex: search, $options: 'i' };
  }

  const tasks = await Task.find(query).sort({ createdAt: -1 });
  res.status(200).json(tasks);
};

// @desc    Create task
// @route   POST /api/tasks
// @access  Private
const createTask = async (req, res) => {
  const { title, description, status, priority, dueDate } = req.body;

  if (!title) {
    res.status(400);
    throw new Error('Please add a title field');
  }

  const task = await Task.create({
    title,
    description,
    status,
    priority,
    dueDate,
    user: req.user.id,
  });

  // Emit socket event
  const io = req.app.get('io');
  if (io) {
    io.to(req.user.id.toString()).emit('task:created', task);
  }

  res.status(201).json(task);
};

// @desc    Update task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  // Check for user
  if (task.user.toString() !== req.user.id) {
    res.status(403);
    throw new Error('User not authorized');
  }

  const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  // Emit socket event
  const io = req.app.get('io');
  if (io) {
    io.to(req.user.id.toString()).emit('task:updated', updatedTask);
  }

  res.status(200).json(updatedTask);
};

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  // Check for user
  if (task.user.toString() !== req.user.id) {
    res.status(403);
    throw new Error('User not authorized');
  }

  await task.deleteOne();

  // Emit socket event
  const io = req.app.get('io');
  if (io) {
    io.to(req.user.id.toString()).emit('task:deleted', req.params.id);
  }

  res.status(200).json({ id: req.params.id });
};

// @desc    Update task status
// @route   PATCH /api/tasks/:id/status
// @access  Private
const updateTaskStatus = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  if (task.user.toString() !== req.user.id) {
    res.status(403);
    throw new Error('User not authorized');
  }

  if (!req.body.status) {
    res.status(400);
    throw new Error('Please provide a status');
  }

  task.status = req.body.status;
  const updatedTask = await task.save();

  // Emit socket event
  const io = req.app.get('io');
  if (io) {
    io.to(req.user.id.toString()).emit('task:updated', updatedTask);
  }

  res.status(200).json(updatedTask);
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  updateTaskStatus,
};
