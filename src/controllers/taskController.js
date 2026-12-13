const { readTasks, writeTasks, getNextId } = require('../utils/fileStore');

const EDITABLE_FIELDS = ['title', 'description', 'status', 'priority', 'assignee', 'project', 'dueDate'];

function findTaskIndex(tasks, idParam) {
  const id = Number(idParam);
  return tasks.findIndex((t) => t.id === id);
}

function createTask(req, res) {
  const tasks = readTasks();
  const now = new Date().toISOString();

  const newTask = {
    id: getNextId(tasks),
    title: req.body.title.trim(),
    description: req.body.description || '',
    status: req.body.status || 'pending',
    priority: req.body.priority || 'medium',
    assignee: req.body.assignee.trim(),
    project: req.body.project || null,
    dueDate: req.body.dueDate || null,
    createdAt: now,
    updatedAt: now,
  };

  tasks.push(newTask);
  writeTasks(tasks);

  res.status(201).json({
    success: true,
    message: 'Görev oluşturuldu',
    data: newTask,
  });
}

function getTasks(req, res) {
  let tasks = readTasks();
  const { status, priority, assignee, project, sort, order, page, limit } = req.query;

  if (status) tasks = tasks.filter((t) => t.status === status);
  if (priority) tasks = tasks.filter((t) => t.priority === priority);
  if (assignee) tasks = tasks.filter((t) => t.assignee.toLowerCase() === assignee.toLowerCase());
  if (project) tasks = tasks.filter((t) => (t.project || '').toLowerCase() === project.toLowerCase());

  if (sort) {
    const direction = order === 'desc' ? -1 : 1;
    const priorityRank = { low: 1, medium: 2, high: 3 };

    tasks.sort((a, b) => {
      let x = a[sort];
      let y = b[sort];
      if (sort === 'priority') {
        x = priorityRank[x];
        y = priorityRank[y];
      }
      if (x === undefined || x === null) return 1;
      if (y === undefined || y === null) return -1;
      if (x < y) return -1 * direction;
      if (x > y) return 1 * direction;
      return 0;
    });
  }

  const total = tasks.length;

  if (page || limit) {
    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.max(parseInt(limit, 10) || 10, 1);
    const start = (pageNum - 1) * limitNum;

    return res.json({
      success: true,
      count: tasks.slice(start, start + limitNum).length,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum),
      data: tasks.slice(start, start + limitNum),
    });
  }

  res.json({ success: true, count: total, data: tasks });
}

function getTaskById(req, res) {
  const tasks = readTasks();
  const index = findTaskIndex(tasks, req.params.id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: `${req.params.id} numaralı görev bulunamadı` });
  }

  res.json({ success: true, data: tasks[index] });
}

function updateTask(req, res) {
  const tasks = readTasks();
  const index = findTaskIndex(tasks, req.params.id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: `${req.params.id} numaralı görev bulunamadı` });
  }

  const updates = {};
  for (const field of EDITABLE_FIELDS) {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  }

  tasks[index] = {
    ...tasks[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  writeTasks(tasks);

  res.json({ success: true, message: 'Görev güncellendi', data: tasks[index] });
}

function deleteTask(req, res) {
  const tasks = readTasks();
  const index = findTaskIndex(tasks, req.params.id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: `${req.params.id} numaralı görev bulunamadı` });
  }

  const [deleted] = tasks.splice(index, 1);
  writeTasks(tasks);

  res.json({ success: true, message: 'Görev silindi', data: deleted });
}

function searchTasks(req, res) {
  const keyword = (req.query.keyword || '').trim().toLowerCase();

  if (!keyword) {
    return res.status(400).json({ success: false, message: 'keyword parametresi zorunludur' });
  }

  const results = readTasks().filter(
    (t) =>
      t.title.toLowerCase().includes(keyword) ||
      (t.description || '').toLowerCase().includes(keyword)
  );

  res.json({ success: true, count: results.length, data: results });
}

function getTasksByAssignee(req, res) {
  const name = req.params.name.toLowerCase();
  const results = readTasks().filter((t) => t.assignee.toLowerCase() === name);

  res.json({ success: true, count: results.length, data: results });
}

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  searchTasks,
  getTasksByAssignee,
};
