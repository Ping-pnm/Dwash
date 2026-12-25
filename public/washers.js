(() => {
  // Set models by capacity when confirmed, e.g. { 12: { loads: [], dimensions: null, price: null, warranty: null } }.
  const types = {
    top: { name: 'ฝาบน', models: null },
    front: { name: 'ฝาหน้า', models: null },
    commercial: { name: 'Commercial (กึ่งอุตสาหกรรม)', models: null }
  };
  const inquirySizes = ['10', '12', '13', '15', '17', '18'];
  const image = type => '../public/images/washer-' + type + '.svg';
  const url = type => 'washer.html?type=' + type;
  const template = document.getElementById('washer-card');
  if (template) {
    const track = document.getElementById('washers-cards');
    for (const [type, category] of Object.entries(types)) {
      const card = template.content.firstElementChild.cloneNode(true);
      card.querySelector('img').src = image(type);
      const title = card.querySelector('h3');
      title.textContent = category.name;
      title.id = 'washer-' + type;
      const link = card.querySelector('a');
      link.href = url(type);
      link.firstElementChild.id = 'details-' + type;
      link.setAttribute('aria-labelledby', link.firstElementChild.id + ' ' + title.id);
      track.append(card);
    }
    return;
  }

  const params = new URLSearchParams(location.search);
  const type = params.get('type');
  if (!Object.hasOwn(types, type)) {
    location.replace('products.html#washers');
    return;
  }
  const category = types[type];
  const sizes = category.models ? Object.keys(category.models) : inquirySizes;
  const selected = sizes.includes(params.get('kg')) ? params.get('kg') : sizes[0];
  const model = category.models?.[selected] ?? {};
  document.title = 'Dwash | ' + type.toUpperCase() + ' | ' + selected + ' kg';
  document.getElementById('washer-type').textContent = category.name;
  document.getElementById('washer-art').src = image(type);
  if (!category.models) {
    document.getElementById('size-label').textContent = 'เลือกความจุที่สนใจ';
    document.getElementById('size-note').hidden = false;
  }
  const options = document.getElementById('washer-sizes');
  for (const size of sizes) {
    const link = document.createElement('a');
    link.href = url(type) + '&kg=' + size;
    link.textContent = size + ' kg';
    if (size === selected) link.setAttribute('aria-current', 'page');
    options.append(link);
  }
  const loads = document.getElementById('washer-loads');
  if (model.loads?.length) {
    loads.replaceChildren();
    for (const load of model.loads) {
      const item = document.createElement('li');
      item.textContent = load;
      loads.append(item);
    }
  }
  const fields = [
    [category.models ? 'ความจุถังซัก' : 'ความจุที่สนใจ', selected + ' kg'],
    ['ขนาดเครื่อง (กว้าง × ลึก × สูง)', model.dimensions],
    ['ราคาพร้อมกล่องหยอดเหรียญ', model.price ?? 'สอบถามราคา'],
    ['การรับประกัน', model.warranty],
    ...(model.extra ?? [])
  ];
  for (const [label, value] of fields) {
    const row = document.createElement('div');
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = label;
    description.textContent = value ?? 'สอบถามทีมงาน';
    row.append(term, description);
    document.getElementById('washer-data').append(row);
  }
})();
