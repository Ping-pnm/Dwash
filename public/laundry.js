(() => {
  // Enter confirmed floor areas in square metres and equipment counts here.
  const plans = {
    A: { area: null, sample: true, equipment: { washers: 2, dryers: 2, water: 1 } },
    B: { area: null, equipment: null },
    C: { area: null, equipment: null },
    D: { area: null, equipment: null }
  };
  const type = new URLSearchParams(location.search).get('type') || 'A';
  if (!Object.hasOwn(plans, type)) {
    location.replace('products.html#laundry');
    return;
  }
  const plan = plans[type];
  document.title = 'Type ' + type + ' | Dwash Laundromat';
  document.getElementById('plan-name').textContent = 'Type ' + type;
  if (plan.area != null) {
    const unit = document.createElement('span');
    unit.textContent = 'ตร.ม.';
    document.getElementById('area').replaceChildren(plan.area + ' ', unit);
  }
  if (plan.equipment) {
    for (const [name, count] of Object.entries(plan.equipment)) {
      document.getElementById(name).textContent = count;
    }
    document.querySelector('.sample').hidden = !plan.sample;
    document.getElementById('equipment').hidden = false;
    document.getElementById('pending').hidden = true;
  }
})();
