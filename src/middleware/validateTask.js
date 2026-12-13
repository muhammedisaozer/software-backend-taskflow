const { STATUSES, PRIORITIES } = require('../utils/constants');

function validateTask(isUpdate = false) {
  return (req, res, next) => {
    const body = req.body;
    const errors = [];

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return res.status(400).json({
        success: false,
        message: 'İstek gövdesi JSON nesnesi olmalıdır',
      });
    }

    const { title, description, priority, assignee, status, dueDate } = body;

    if (isUpdate && Object.keys(body).length === 0) {
      errors.push('Güncellemek için en az bir alan gönderilmelidir');
    }

    if (!isUpdate || title !== undefined) {
      if (typeof title !== 'string' || title.trim() === '') {
        errors.push('title zorunludur ve boş olmayan bir metin olmalıdır');
      } else if (title.trim().length < 3 || title.trim().length > 100) {
        errors.push('title 3 ile 100 karakter arasında olmalıdır');
      }
    }

    if (description !== undefined) {
      if (typeof description !== 'string') {
        errors.push('description metin olmalıdır');
      } else if (description.length > 500) {
        errors.push('description en fazla 500 karakter olabilir');
      }
    }

    if (priority !== undefined && !PRIORITIES.includes(priority)) {
      errors.push(`priority şu değerlerden biri olmalıdır: ${PRIORITIES.join(', ')}`);
    }

    if (!isUpdate || assignee !== undefined) {
      if (typeof assignee !== 'string' || assignee.trim() === '') {
        errors.push('assignee zorunludur ve boş olmayan bir metin olmalıdır');
      }
    }

    if (status !== undefined && !STATUSES.includes(status)) {
      errors.push(`status şu değerlerden biri olmalıdır: ${STATUSES.join(', ')}`);
    }

    if (dueDate !== undefined && dueDate !== null && Number.isNaN(Date.parse(dueDate))) {
      errors.push('dueDate geçerli bir tarih olmalıdır (örn: 2026-12-31)');
    }

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Doğrulama hatası',
        errors,
      });
    }

    next();
  };
}

module.exports = validateTask;
