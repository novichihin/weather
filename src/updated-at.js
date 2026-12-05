const pad = (value) => String(value).padStart(2, '0');

export function formatUpdatedAt(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new TypeError('A valid Date is required');
  }
  return `Обновлено в ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function showUpdatedAt(element, date) {
  element.textContent = formatUpdatedAt(date);
  element.hidden = false;
}
