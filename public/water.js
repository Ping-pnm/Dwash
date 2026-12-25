(() => {
  // Add a row per filter and further components as [label, value] pairs in extra.
  const models = {
    D: {
      origin: 'ไส้กรองจากสหรัฐอเมริกา',
      notes: 'เมื่อเทียบกับ M Water ทีมดีวอชมองว่าน้ำจากรุ่นนี้รสชาติดีกว่า และไส้กรองใช้งานได้นานกว่า',
      filters: [], tank: null, pump: null, extra: []
    },
    M: {
      origin: 'ไส้กรองจากจีน',
      notes: 'รุ่นนี้ต้องเปลี่ยนไส้กรองบ่อยกว่ารุ่น D Water',
      filters: [], tank: null, pump: null, extra: []
    }
  };
  const selected = new URLSearchParams(location.search).get('model') || 'D';
  if (!Object.hasOwn(models, selected)) {
    location.replace('products.html#water');
    return;
  }
  const model = models[selected];
  document.title = selected + ' Water | Dwash';
  document.getElementById('water-name').textContent = selected + ' Water';
  document.getElementById('model-' + selected).setAttribute('aria-current', 'page');
  document.getElementById('filter-origin').textContent = model.origin;
  document.getElementById('filter-notes').textContent = model.notes;
  const parts = [
    ...(model.filters.length ? model.filters : [['ประเภทไส้กรอง', null]]),
    ['ถังเก็บน้ำ', model.tank],
    ['ปั๊มน้ำ', model.pump],
    ...model.extra
  ];
  for (const [label, value] of parts) {
    const row = document.createElement('div');
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = label;
    description.textContent = value ?? 'สอบถามทีมงาน';
    row.append(term, description);
    document.getElementById('water-parts').append(row);
  }
})();
