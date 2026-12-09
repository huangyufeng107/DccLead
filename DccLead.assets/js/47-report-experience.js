/* Move only existing controls. Filtering, KPI calculation and export stay with the report. */
(() => {
  if(window.parent!==window)document.body.classList.add('is-embedded-report');
  const overview=document.getElementById('sec-overview'),navigation=document.querySelector('.wrap > .nav');
  if(overview&&navigation)overview.after(navigation);
  const grid=document.querySelector('#filters .fgrid');if(!grid||document.getElementById('employeeExtraFilters'))return;
  const fields=[...grid.children].filter(e=>e.classList.contains('fitem')&&!e.classList.contains('time-range-filter'));
  const details=document.createElement('details');details.id='employeeExtraFilters';
  const summary=document.createElement('summary');summary.textContent='更多筛选维度';
  const body=document.createElement('div');body.id='employeeExtraFiltersBody';fields.forEach(e=>body.append(e));
  details.append(summary,body);grid.append(details);
  const active=()=>fields.filter(e=>[...e.querySelectorAll('select,input')].some(c=>
    c.type==='radio'?c.checked&&c.value!=='all':!c.hidden&&c.value!=='' )).length;
  const update=()=>{const count=active();summary.textContent=`更多筛选维度${count ? `（${count} 项已设置）` : ''}`;};
  body.addEventListener('change',update);document.getElementById('btnReset')?.addEventListener('click',()=>{details.open=false;update()});
  update();
})();
