(() => {
  'use strict';

  const sections = document.getElementById('details-links');
  for (const section of window.DA_PLAN.intro) {
    const link = document.createElement('a');
    link.href = 'da-plan/details/#' + section.id;
    link.textContent = section.title;
    const item = document.createElement('li');
    item.append(link);
    sections.append(item);
  }
})();
