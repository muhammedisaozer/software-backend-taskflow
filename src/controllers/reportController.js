const { readTasks } = require('../utils/fileStore');
const { STATUSES, PRIORITIES } = require('../utils/constants');

function completedReport(req, res) {
  const completed = readTasks().filter((t) => t.status === 'completed');
  res.json({ success: true, completedCount: completed.length, data: completed });
}

function pendingReport(req, res) {
  const pending = readTasks().filter((t) => t.status !== 'completed');
  res.json({ success: true, pendingCount: pending.length, data: pending });
}

function summaryReport(req, res) {
  const tasks = readTasks();
  const today = new Date().toISOString().slice(0, 10);

  const countBy = (field, values) =>
    values.reduce((acc, value) => {
      acc[value] = tasks.filter((t) => t[field] === value).length;
      return acc;
    }, {});

  const byAssignee = tasks.reduce((acc, t) => {
    acc[t.assignee] = (acc[t.assignee] || 0) + 1;
    return acc;
  }, {});

  const completedCount = tasks.filter((t) => t.status === 'completed').length;
  const overdue = tasks.filter(
    (t) => t.status !== 'completed' && t.dueDate && t.dueDate.slice(0, 10) < today
  ).length;

  res.json({
    success: true,
    data: {
      totalTasks: tasks.length,
      byStatus: countBy('status', STATUSES),
      byPriority: countBy('priority', PRIORITIES),
      byAssignee,
      overdueTasks: overdue,
      completionRate: tasks.length ? `%${Math.round((completedCount / tasks.length) * 100)}` : '%0',
    },
  });
}

module.exports = { completedReport, pendingReport, summaryReport };
