const $ = s => document.querySelector(s);
const href = u => encodeURI(u.startsWith('http') ? u : FILES + u);
const files = list => list.map(f => `<a class="file" href="${href(f.url)}" target="_blank" rel="noopener">${f.name}${f.size ? `<span>${f.size}</span>` : ''}</a>`).join('');
const facts = rows => `<dl class="facts">${rows.filter(r => r[1]).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
// Пробелы, дефисы, «№» и регистр при поиске не важны
const norm = s => s.toLowerCase().replace(/[^0-9a-zа-яё]/g, '');

const pieces = n => `${n} ${n % 10 === 1 && n % 100 !== 11 ? 'изделие' : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? 'изделия' : 'изделий'}`;

function serialItem(c, s, hit) {
  const cls = hit ? ' class="hit"' : '';
  if (!c.units) return `<li${cls}>${s}</li>`;
  const sn = c.units[s];
  return `<li${cls}><details${hit ? ' open' : ''}><summary>${s}</summary><ul>${c.parts.map((p, i) => `<li>${p}${sn[i] ? `<span>S/N ${sn[i]}</span>` : ''}</li>`).join('')}</ul></details></li>`;
}

function render(query) {
  const q = norm(query);
  const list = CONTRACTS.map(c => {
    const byNo = q && [c.no, c.eis, c.ikz].some(n => n && norm(n).includes(q));
    const hits = q ? c.serials.filter(s => norm(s).includes(q)) : [];
    return { c, hits, show: !q || byNo || hits.length };
  }).filter(x => x.show);

  $('#contracts').innerHTML = list.map(({ c, hits }) => `
    <details class="con"${q && list.length < 3 ? ' open' : ''}>
      <summary><span class="con-no">№ ${c.no}</span><span>${c.item}</span><span class="con-n">${pieces(c.serials.length)}</span></summary>
      <div class="con-in">
        ${facts([['Дата контракта', c.date], ['Заказчик', c.customer], ['Произведено', c.made], ['Гарантия', c.warranty], ['Номер в ЕИС', c.eis], ['ИКЗ', c.ikz]])}
        ${c.files.length ? `<div class="files">${files(c.files)}</div>` : ''}
        <h3>Серийные номера</h3>
        <ul class="sn${c.units ? ' sn-units' : ''}">${c.serials.map(s => serialItem(c, s, hits.includes(s))).join('')}</ul>
      </div>
    </details>`).join('');

  $('#found').textContent = !q ? '' : list.length
    ? `По запросу «${query.trim()}» найдено контрактов: ${list.length}`
    : `По запросу «${query.trim()}» ничего нет. Проверьте номер или напишите на warranty@kmnw.ru`;
}

$('#servers').innerHTML = SERVERS.map(s => `
  <article class="srv"><img src="${href(s.photo)}" alt="${s.name}" loading="lazy">
    <div><h3>${s.name}</h3>${facts(s.spec)}<div class="files">${files(s.files)}</div></div></article>`).join('');
$('#common').innerHTML = files(COMMON);

const ru = d => d.split('-').reverse().join('.');
const card = c => `<a class="crt" href="${href(c.img)}" target="_blank" rel="noopener"><img src="${href(c.img)}" alt="" loading="lazy">
  <span><strong>${c.title}</strong><span>${c.no}</span><span>${c.till ? `${c.from} – ${ru(c.till)}` : `Выдан ${c.from}`}</span></span></a>`;
const now = new Date();
const valid = c => !c.till || new Date(`${c.till}T23:59:59`) >= now;
$('#certs').innerHTML = CERTS.filter(valid).map(card).join('');
$('#certs-old').innerHTML = CERTS.filter(c => !valid(c)).map(card).join('');

const q = $('#q');
q.value = new URLSearchParams(location.search).get('q') ?? '';
q.addEventListener('input', () => render(q.value));
$('#find').addEventListener('submit', e => { e.preventDefault(); $('#kontrakty').scrollIntoView(); });
render(q.value);
