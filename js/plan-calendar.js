(() => {
  'use strict';

  const progressKey = 'da30-plan-progress-v1';

  function freshProgress() {
    return { v: 1, startDate: '', ui: { introOpen: {}, openDay: null, week: 1 }, days: {} };
  }

  function localDateKey(date) {
    return [
      String(date.getFullYear()).padStart(4, '0'),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0')
    ].join('-');
  }

  function parseLocalDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    const [year, month, day] = value.split('-').map(Number);
    if (year < 1) return null;
    const date = new Date(0);
    date.setHours(12, 0, 0, 0);
    date.setFullYear(year, month - 1, day);
    return localDateKey(date) === value ? date : null;
  }

  function dateAfter(start, offset) {
    const date = new Date(start);
    date.setDate(date.getDate() + offset);
    return date;
  }

  function syncDatePicker(input, warning, value) {
    input.value = value;
    const date = parseLocalDate(value);
    warning.hidden = !date || date.getDay() === 1;
  }

  function readStartDate() {
    const saved = JSON.parse(localStorage.getItem(progressKey));
    return saved?.v === 1 && parseLocalDate(saved.startDate) ? saved.startDate : '';
  }

  function writeStartDate(startDate) {
    const saved = JSON.parse(localStorage.getItem(progressKey)) ?? freshProgress();
    if (saved.v !== 1 || !saved.ui || !saved.days) throw new Error('Invalid plan progress');
    localStorage.setItem(progressKey, JSON.stringify({ ...saved, startDate }));
  }

  window.StudyCalendar = {
    progressKey, freshProgress, localDateKey, parseLocalDate, dateAfter, syncDatePicker, readStartDate, writeStartDate
  };
})();
