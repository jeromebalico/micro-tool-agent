// Calculator UI. Shared by the home page and every landing page.
// A page can set window.TIPSPLIT_PRESET = {roles:[...], staffRoles:[...]} before loading this file.
(function(){
  const $ = id => document.getElementById(id);
  const KEY = 'tipsplit.v1';
  const CURRENCIES = [['USD','$'],['EUR','€'],['GBP','£'],['PHP','₱'],['CAD','$'],['AUD','$'],['SGD','$'],['INR','₹'],['JPY','¥']];
  const P = window.TIPSPLIT_PRESET || {};
  const DEF_ROLES = P.roles || [{name:'Server',weight:1},{name:'Bartender',weight:1},{name:'Busser',weight:0.5},{name:'Kitchen',weight:0.5}];
  const DEF_STAFF = P.staffRoles || ['Server','Server','Busser'];
  const blank = () => ({cash:'',card:'',cur:'USD',
    roles: DEF_ROLES.map(r => Object.assign({}, r)),
    staff: DEF_STAFF.map(role => ({name:'', role, hours:''}))});
  let s;
  try { s = JSON.parse(localStorage.getItem(KEY)) || blank(); } catch (e) { s = blank(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };

  CURRENCIES.forEach(([c]) => { const o = document.createElement('option'); o.value = o.textContent = c; $('cur').appendChild(o); });
  const fmt = cents => {
    const dec = s.cur === 'JPY' ? 0 : 2;
    try { return new Intl.NumberFormat(undefined,{style:'currency',currency:s.cur,minimumFractionDigits:dec}).format(cents/100); }
    catch (e) { return (cents/100).toFixed(dec); }
  };
  const el = (tag, attrs, kids) => { const e = document.createElement(tag); Object.assign(e, attrs || {}); (kids||[]).forEach(k => e.appendChild(k)); return e; };
  const field = (label, input) => el('div', {}, [el('label', {textContent: label}), input]);

  function drawRoles(){
    const box = $('roles'); box.innerHTML = '';
    s.roles.forEach((r, i) => {
      const name = el('input', {value: r.name, 'aria-label':'Role name'});
      name.oninput = () => { const old = r.name; r.name = name.value; s.staff.forEach(p => { if (p.role === old) p.role = r.name; }); drawStaff(); calc(); };
      const w = el('input', {value: r.weight, inputmode:'decimal', 'aria-label': 'Weight'});
      w.oninput = () => { r.weight = w.value; calc(); };
      const x = el('button', {className:'x', textContent:'×', title:'Remove role'});
      x.onclick = () => { s.roles.splice(i,1); drawRoles(); drawStaff(); calc(); };
      box.appendChild(el('div', {}, [el('div', {style:'display:grid;grid-template-columns:1fr 64px auto;gap:6px'}, [name, w, x])]));
    });
  }
  function drawStaff(){
    const box = $('staff'); box.innerHTML = '';
    s.staff.forEach((p, i) => {
      const name = el('input', {value: p.name, placeholder: 'Person ' + (i+1)}); name.oninput = () => { p.name = name.value; calc(); };
      const role = el('select');
      s.roles.forEach(r => role.appendChild(el('option', {value: r.name, textContent: r.name})));
      if (!s.roles.some(r => r.name === p.role)) p.role = s.roles[0] ? s.roles[0].name : '';
      role.value = p.role; role.onchange = () => { p.role = role.value; calc(); };
      const hours = el('input', {value: p.hours, inputmode:'decimal', placeholder:'0'}); hours.oninput = () => { p.hours = hours.value; calc(); };
      const weight = s.roles.find(r => r.name === p.role);
      const x = el('button', {className:'x', textContent:'×', title:'Remove person'}); x.onclick = () => { s.staff.splice(i,1); drawStaff(); calc(); };
      const row = el('div', {className:'row'}, [field('Name', name), field('Role', role), field('Hours', hours),
        field('Weight', el('input', {value: weight ? weight.weight : '', disabled: true})), x]);
      row.children[3].className = 'wt';
      row.firstChild.className = 'name';
      box.appendChild(row);
    });
  }

  let last = [];
  // Anonymous usage count: one 'calculated' event per page load, no names or amounts.
  let counted = false, tries = 0;
  function countUse(){
    if (counted) return;
    if (!(window.goatcounter && window.goatcounter.count)) { if (++tries < 5) setTimeout(countUse, 1500); return; }
    counted = true;
    window.goatcounter.count({path: 'calculated', title: 'Calculated a split', event: true});
  }

  function calc(){
    const total = TipSplit.toCents(s.cash) + TipSplit.toCents(s.card);
    const people = s.staff.map((p, i) => {
      const r = s.roles.find(r => r.name === p.role);
      return {name: p.name.trim() || ('Person ' + (i+1)), role: p.role, hours: Number(p.hours) || 0, weight: r ? Number(r.weight) || 0 : 0};
    });
    const shares = TipSplit.split(total, people);
    last = people.map((p, i) => Object.assign({}, p, {cents: shares[i]}));
    const body = $('rows'); body.innerHTML = '';
    last.filter(p => p.hours > 0).forEach(p => {
      const tr = el('tr'); [p.name, p.role].forEach(t => tr.appendChild(el('td', {textContent: t})));
      tr.appendChild(el('td', {className:'n', textContent: p.hours}));
      tr.appendChild(el('td', {className:'n', textContent: fmt(p.cents)}));
      body.appendChild(tr);
    });
    const hrs = last.reduce((a, p) => a + p.hours, 0);
    $('totHours').textContent = hrs ? Math.round(hrs*100)/100 : '';
    $('totAmt').textContent = fmt(shares.reduce((a, b) => a + b, 0));
    $('resTitle').textContent = 'Breakdown · ' + new Date().toLocaleDateString();
    const msg = $('msg');
    if (!total) { msg.textContent = 'Enter the tip total above to see each share.'; msg.className = 'note'; }
    else if (!hrs) { msg.textContent = 'Add hours for at least one person.'; msg.className = 'note'; }
    else if (last.some(p => p.hours > 0 && !p.weight)) { msg.textContent = 'Someone has hours but a role weight of 0, so they get nothing. Check the weights.'; msg.className = 'note warn'; }
    else { msg.textContent = 'Shares add up exactly to the total. Rounding cents go to the people with the largest remainders.'; msg.className = 'note'; countUse(); }
    save();
  }

  function asText(){
    return [$('resTitle').textContent, ...last.filter(p => p.hours > 0).map(p => `${p.name} (${p.role}, ${p.hours}h): ${fmt(p.cents)}`), 'Total: ' + $('totAmt').textContent].join('\n');
  }

  ['cash','card'].forEach(k => { $(k).value = s[k]; $(k).oninput = () => { s[k] = $(k).value; calc(); }; });
  $('cur').value = s.cur; $('cur').onchange = () => { s.cur = $('cur').value; calc(); };
  $('addRole').onclick = () => { s.roles.push({name:'Role ' + (s.roles.length+1), weight:1}); drawRoles(); drawStaff(); calc(); };
  $('addStaff').onclick = () => { s.staff.push({name:'', role: s.roles[0] ? s.roles[0].name : '', hours:''}); drawStaff(); calc(); };
  document.querySelectorAll('#fb button').forEach(b => b.onclick = () => {
    if (b.getAttribute('aria-pressed') === 'true') return;
    b.setAttribute('aria-pressed', 'true');
    if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({path: 'feedback-' + b.dataset.fb, title: 'Feedback: ' + b.textContent, event: true});
    $('fbMsg').firstChild.textContent = 'Thanks, noted. Something else? ';
  });
  $('print').onclick = () => window.print();
  $('copy').onclick = async () => {
    try { await navigator.clipboard.writeText(asText()); $('copy').textContent = 'Copied'; }
    catch (e) { $('copy').textContent = 'Copy failed'; }
    setTimeout(() => $('copy').textContent = 'Copy as text', 1500);
  };
  $('csv').onclick = () => {
    const q = v => '"' + String(v).replace(/"/g,'""') + '"';
    const lines = [['Name','Role','Hours','Share'].join(','), ...last.filter(p => p.hours > 0).map(p => [q(p.name), q(p.role), p.hours, (p.cents/100).toFixed(2)].join(','))];
    const a = el('a', {href: URL.createObjectURL(new Blob([lines.join('\n')], {type:'text/csv'})), download: 'tip-split-' + new Date().toISOString().slice(0,10) + '.csv'});
    document.body.appendChild(a); a.click(); a.remove();
  };
  $('reset').onclick = () => { const keep = s.roles; s = blank(); s.roles = keep; s.staff.forEach(p => p.role = keep[0] ? keep[0].name : ''); ['cash','card'].forEach(k => $(k).value = ''); drawRoles(); drawStaff(); calc(); };

  drawRoles(); drawStaff(); calc();
})();
