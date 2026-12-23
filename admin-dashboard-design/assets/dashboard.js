'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const records = [
    { id: 'REC-001', name: 'Example project', status: 'active' },
    { id: 'REC-002', name: 'Sample document', status: 'pending' },
    { id: 'REC-003', name: 'Long descriptive record for narrow screen testing', status: 'active' }
  ];
  const names = { active: 'Active', pending: 'Pending' };
  let filter = 'all', selected = null, trigger = null, timer = null;
  const nav = Array.from(document.querySelectorAll('[data-page]'));
  const filters = Array.from(document.querySelectorAll('[data-filter]'));
  function notify(message) {
    $('toast').textContent = message;
    $('toast').classList.add('visible');
    clearTimeout(timer);
    timer = setTimeout(() => $('toast').classList.remove('visible'), 2800);
  }
  function show(page) {
    for (const id of ['overview','records','detail']) $(id).hidden = id !== page;
    for (const button of nav) {
      if (button.dataset.page === (page === 'detail' ? 'records' : page)) button.setAttribute('aria-current','page');
      else button.removeAttribute('aria-current');
    }
    if (page === 'records') render();
    if (page === 'detail') $('detail-name').focus();
    else $('content').focus();
  }
  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function openDetail(record) {
    selected = record;
    $('detail-name').textContent = record.name;
    $('detail-id').textContent = record.id;
    $('detail-status').textContent = names[record.status];
    show('detail');
  }
  function edit(record, opener) {
    selected = record;
    trigger = opener;
    $('dialog-record').textContent = record.name;
    $('edit-status').value = record.status;
    $('edit-dialog').showModal();
    $('edit-status').focus();
  }
  function render() {
    const q = $('search').value.trim().toLowerCase();
    const visible = records.filter(r => (filter === 'all' || r.status === filter) && (r.name+' '+r.id).toLowerCase().includes(q));
    const list = $('record-list');
    list.replaceChildren();
    $('result-count').textContent = visible.length + ' matching records';
    if (!visible.length) {
      list.append(element('p','empty','No matching records. Change the filter or search.'));
      return;
    }
    for (const record of visible) {
      const row = element('div','record-row');
      const main = element('button','row-main'); main.type='button';
      const info = element('span','row-title',record.name);
      info.append(element('span','row-id',record.id));
      main.append(info,element('span','badge '+(record.status==='active'?'good':'warn'),names[record.status]));
      main.addEventListener('click',() => openDetail(record));
      const action = element('button','button','Edit'); action.type='button';
      action.dataset.editId=record.id;
      action.setAttribute('aria-label','Edit '+record.name);
      action.addEventListener('click',()=>edit(record,action));
      row.append(main,action); list.append(row);
    }
  }
  nav.forEach(b=>b.addEventListener('click',()=>show(b.dataset.page)));
  filters.forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()}));
  $('search').addEventListener('input',render);
  $('refresh').addEventListener('click',()=>notify('Demo snapshot refreshed.'));
  $('back').addEventListener('click',()=>show('records'));
  $('detail-edit').addEventListener('click',()=>{if(selected) edit(selected,$('detail-edit'))});
  $('cancel').addEventListener('click',()=>$('edit-dialog').close());
  $('edit-dialog').addEventListener('close',()=>{if(trigger?.isConnected) trigger.focus();else $('search').focus();trigger=null});
  $('edit-form').addEventListener('submit',event=>{
    event.preventDefault();
    if (!selected || !Object.hasOwn(names,$('edit-status').value)) return;
    selected.status=$('edit-status').value;
    $('detail-status').textContent=names[selected.status];
    if (!$('records').hidden) {
      render();
      trigger=Array.from(document.querySelectorAll('[data-edit-id]')).find(b=>b.dataset.editId===selected.id)||$('search');
    }
    $('edit-dialog').close();
    notify('Status saved locally for '+selected.id);
  });
  render();
})();
