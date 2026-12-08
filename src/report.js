/**
 * Kiểm tra giá trị có phải đối tượng Date hợp lệ hay không.
 * @param {unknown} value giá trị cần kiểm tra
 * @returns {boolean} true nếu là Date hợp lệ
 */
function isValidDate(value) {
  if (Object.prototype.toString.call(value) !== '[object Date]') {
    return false;
  }
  try {
    return Number.isFinite(Date.prototype.getTime.call(value));
  } catch {
    return false;
  }
}

/**
 * Định dạng ngày theo giờ máy dạng YYYY-MM-DD.
 * @param {Date} date đối tượng Date hợp lệ
 * @returns {string} chuỗi ngày YYYY-MM-DD
 */
function toLocalDateString(date) {
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Kiểm tra chuỗi hạn hoàn thành có đúng định dạng YYYY-MM-DD và là ngày hợp lệ.
 * @param {unknown} due giá trị trường due
 * @returns {boolean} true nếu hợp lệ
 */
function isValidDueDate(due) {
  if (typeof due !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(due)) {
    return false;
  }
  const [year, month, day] = due.split('-').map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  parsed.setUTCFullYear(year);
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

/**
 * Chuẩn hóa tên người phụ trách; dùng 'Chưa giao' nếu thiếu hoặc chỉ có khoảng trắng.
 * @param {unknown} assignee tên người phụ trách
 * @returns {string} tên đã chuẩn hóa
 */
function normalizeAssignee(assignee) {
  if (typeof assignee !== 'string') {
    return 'Chưa giao';
  }
  const trimmed = assignee.trim();
  return trimmed === '' ? 'Chưa giao' : trimmed;
}

/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!isValidDate(now)) {
    throw new Error('Thời điểm không hợp lệ');
  }
  if (!Array.isArray(tasks)) {
    return {};
  }

  const today = toLocalDateString(now);
  const counts = new Map();

  for (const task of tasks) {
    if (!task || typeof task !== 'object') {
      continue;
    }
    if (task.done === true || !isValidDueDate(task.due) || task.due >= today) {
      continue;
    }
    const assignee = normalizeAssignee(task.assignee);
    counts.set(assignee, (counts.get(assignee) || 0) + 1);
  }

  return Object.fromEntries(counts);
}

module.exports = { countOverdueByAssignee };
