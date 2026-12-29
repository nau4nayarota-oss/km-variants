const MAIL = 'netdept@kmnw.ru';
const KINDS = {
  pc:   { title: 'Компьютеры', forms: ['компьютер', 'компьютера', 'компьютеров'] },
  mono: { title: 'Моноблоки',  forms: ['моноблок', 'моноблока', 'моноблоков'] },
  srv:  { title: 'Серверы',    forms: ['сервер', 'сервера', 'серверов'] },
  mfp:  { title: 'МФУ и принтеры', forms: ['МФУ', 'МФУ', 'МФУ'] },
};
const qty = { pc: 20, mono: 12, srv: 4, mfp: 5 };
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const plural = (n, [one, few, many]) => {
  const a = n % 100, b = n % 10;
  if (a > 10 && a < 20) return many;
  return b === 1 ? one : b > 1 && b < 5 ? few : many;
};

/* ---------- Рисунки техники: начало координат внизу по центру ---------- */
const r = (x, y, w, h, f, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${rx}"/>`;
const TONES = [
  { body: '#ffffff', side: '#c4d8ea', dark: '#00305e', lit: '#2f7cc0' },
  { body: '#a9c8e4', side: '#86afd4', dark: '#00407c', lit: '#2f7cc0' },
  { body: '#6699c8', side: '#4f86ba', dark: '#004889', lit: '#1f69ad' },
];
const DRAW = {
  pc: t => r(-58, -92, 34, 92, t.body, 3) + r(-51, -84, 20, 4, t.side) + r(-51, -76, 20, 4, t.side) + r(-45, -20, 8, 8, t.lit, 4)
    + r(12, -22, 12, 18, t.side) + r(-4, -5, 44, 5, t.side, 2) + r(-18, -88, 76, 66, t.body, 3) + r(-13, -83, 66, 52, t.dark) + r(-13, -83, 28, 52, t.lit),
  mono: t => `<path d="M-10-26h20l6 26h-32z" fill="${t.side}"/>` + r(-28, -5, 56, 5, t.side, 2) + r(-54, -100, 108, 78, t.body, 4)
    + r(-48, -94, 96, 56, t.dark) + r(-48, -94, 40, 56, t.lit) + r(-4, -33, 8, 4, t.side, 2),
  srv: (t, filled = 8) => {
    let s = r(-58, -236, 116, 236, t.body, 4) + r(-49, -227, 98, 212, t.dark);
    for (let i = 0; i < 8; i++) {
      if (i >= filled) continue;
      const y = -42 - i * 26;
      s += r(-46, y, 92, 22, t.side, 1) + r(-41, y + 5, 14, 12, t.lit) + r(-24, y + 5, 14, 12, t.lit) + r(-7, y + 5, 14, 12, t.lit) + r(34, y + 8, 6, 6, '#fbb034', 3);
    }
    return s;
  },
  mfp: t => r(-46, -138, 92, 14, t.body, 3) + r(-40, -124, 80, 8, t.side) + r(-50, -116, 100, 116, t.body, 4) + r(-40, -106, 58, 18, t.dark)
    + r(-34, -96, 46, 5, '#fff') + r(25, -108, 18, 14, t.lit, 1) + [-74, -50, -26].map(y => r(-42, y, 84, 19, t.side, 1) + r(-12, y + 7, 24, 4, t.dark, 2)).join(''),
};

/* ---------- Сцена: клин и наклон взяты из логотипа ---------- */
const SLOPE = 57 / 563;
const ZONES = { pc: [0, .28], mono: [.28, .56], srv: [.56, .78], mfp: [.78, 1] };
const SIZE = { pc: 126, mono: 116, srv: 136, mfp: 100 };
const scene = $('#scene');
const narrow = matchMedia('(max-width: 40rem)');
let shown = new Set();

function drawScene() {
  const W = narrow.matches ? 760 : 1480, H = narrow.matches ? 430 : 440, pad = narrow.matches ? 10 : 50;
  const k = narrow.matches ? .95 : 1;
  const floor = x => H - 30 - x * SLOPE;
  const units = [];
  for (const kind in ZONES) {
    const [a, b] = ZONES[kind].map(f => pad + f * (W - pad * 2));
    const rack = kind === 'srv';
    const total = rack ? Math.ceil(qty.srv / 8) : qty[kind];
    const cols = Math.max(1, Math.min(total, Math.floor((b - a) / (SIZE[kind] * k))));
    const count = Math.min(total, rack ? cols : cols * 3);
    for (let i = 0; i < count; i++) {
      const row = Math.floor(i / cols), col = i % cols;
      const step = (b - a) / cols;
      const x = a + step * (col + .5) + (row % 2 ? step * .3 : 0);
      units.push({ id: `${kind}${i}`, row, x, y: floor(x) + 14 - row * 54 * k,
        art: rack ? DRAW.srv(TONES[0], Math.min(8, qty.srv - i * 8)) : DRAW[kind](TONES[row]) });
    }
  }
  units.sort((p, q) => q.row - p.row || p.x - q.x);
  scene.setAttribute('viewBox', `0 0 ${W} ${H}`);
  scene.innerHTML = units.map(u =>
    `<g transform="translate(${u.x.toFixed(1)} ${u.y.toFixed(1)}) scale(${k})"><g class="unit${shown.has(u.id) ? '' : ' in'}" style="--d:${shown.size ? 0 : Math.round(u.x / W * 450 + u.row * 90)}ms">${u.art}</g></g>`
  ).join('') + `<path fill="#fbb034" d="M0 ${H}V${floor(0)}L${W} ${floor(W)}V${H}z"/>`;
  shown = new Set(units.map(u => u.id));
}

$$('[data-pic]').forEach(el => {
  const kind = el.dataset.pic;
  el.setAttribute('viewBox', kind === 'srv' ? '-150 -268 300 300' : kind === 'mfp' ? '-100 -169 200 200' : '-85 -132 170 170');
  el.innerHTML = DRAW[kind](TONES[0]);
});

/* ---------- Количества: заголовок, заявка и сцена работают с одним состоянием ---------- */
$('#spec').innerHTML = Object.entries(KINDS).map(([k, v]) => `
  <div class="line"><span>${v.title}</span><span class="qty">
    <button type="button" data-step="-1" data-for="${k}" aria-label="${v.title}: убавить">−</button>
    <input data-k="${k}" inputmode="numeric" maxlength="3" aria-label="${v.title}: количество">
    <button type="button" data-step="1" data-for="${k}" aria-label="${v.title}: прибавить">+</button>
  </span></div>`).join('');

const form = $('#form');
const status = $('#status');

function letterText() {
  const f = Object.fromEntries(new FormData(form));
  const items = Object.keys(KINDS).filter(k => qty[k]).map(k => `${KINDS[k].title}: ${qty[k]} шт.`);
  const sign = [f.name, f.org, f.tel].map(s => s.trim()).filter(Boolean);
  return [
    'Здравствуйте!',
    items.length ? `Просим подготовить коммерческое предложение на поставку:\n${items.join('\n')}` : 'Просим подготовить коммерческое предложение.',
    f.law && `Вид закупки: ${f.law}`,
    f.note.trim() && `Требования и сроки: ${f.note.trim()}`,
    sign.join('\n'),
  ].filter(Boolean).join('\n\n');
}
const renderLetter = () => { $('#letter').textContent = letterText(); };

function setQty(k, n, from) {
  qty[k] = Math.min(999, Math.max(0, n || 0));
  render(from);
}
function render(from) {
  $$('input[data-k]').forEach(i => {
    // Поле, в котором печатают, не перезаписываем: иначе его нельзя очистить
    if (i !== from) i.value = qty[i.dataset.k];
    if (i.closest('.need')) i.style.width = `${Math.max(1, i.value.length) + .25}ch`;
  });
  $$('[data-w]').forEach(s => { s.textContent = plural(qty[s.dataset.w], KINDS[s.dataset.w].forms); });
  drawScene();
  renderLetter();
}

$$('input[data-k]').forEach(i => {
  i.addEventListener('focus', () => i.select());
  i.addEventListener('input', () => { i.value = i.value.replace(/\D/g, ''); setQty(i.dataset.k, +i.value, i); });
  i.addEventListener('blur', () => render());
  i.addEventListener('keydown', e => {
    const d = { ArrowUp: 1, ArrowDown: -1 }[e.key];
    if (d) { e.preventDefault(); setQty(i.dataset.k, qty[i.dataset.k] + d); }
  });
});
$$('[data-step]').forEach(b => b.addEventListener('click', () => setQty(b.dataset.for, qty[b.dataset.for] + +b.dataset.step)));
$$('[data-add]').forEach(b => b.addEventListener('click', () => {
  const k = b.dataset.add;
  if (!qty[k]) setQty(k, 1);
  $('#zayavka').scrollIntoView();
  $(`#spec input[data-k=${k}]`).focus({ preventScroll: true });
}));

form.addEventListener('input', renderLetter);
form.addEventListener('submit', e => {
  e.preventDefault();
  location.href = `mailto:${MAIL}?subject=${encodeURIComponent('Запрос коммерческого предложения')}&body=${encodeURIComponent(letterText().replace(/\n/g, '\r\n'))}`;
  status.textContent = `Письмо готово в вашей почтовой программе: приложите техзадание и отправьте. Если программа не открылась, скопируйте текст и пришлите на ${MAIL}`;
});
$('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(letterText());
    status.textContent = `Текст скопирован. Отправьте его на ${MAIL}`;
  } catch {
    getSelection().selectAllChildren($('#letter'));
    status.textContent = `Текст выделен. Нажмите Ctrl+C и отправьте его на ${MAIL}`;
  }
});

/* ---------- Проекты ---------- */
const SECTORS = { all: 'Все', gov: 'Госструктуры', edu: 'Образование и наука', med: 'Медицина', ind: 'Энергетика и промышленность', biz: 'Банки и бизнес', cul: 'Культура и церковь' };
const PROJECTS = [
  ['gov', 'Росприроднадзор', 'Модернизировали ИТ-инфраструктуру ведомства, внедрили электронный документооборот и хранение документов, построили изолированную локальную сеть.'],
  ['edu', 'Санкт-Петербургский университет ГПС МЧС России', 'Спроектировали и оборудовали 9 учебных центров: компьютерная и мультимедийная техника, локальная сеть.'],
  ['ind', 'Петроэлектросбыт', 'Обновили всю ИТ-инфраструктуру: 150 км кабельных трасс, более 1000 портов, оборудование для нескольких серверных.'],
  ['med', 'Центр имени В. А. Алмазова Минздрава России', 'Поставили и смонтировали компьютерное оборудование.'],
  ['ind', 'МРСК Северо-Запада', 'Поставили и смонтировали компьютеры, серверы, видеоконференцсвязь и печатающую технику.'],
  ['edu', 'Московский центр качества образования', 'Поставили компьютерную технику и периферийное оборудование.'],
  ['gov', 'Генеральное консульство Республики Индия', 'К саммиту G20 развернули в двух отелях 60 рабочих мест с режимом работы 24/7 и печатающее оборудование для большого потока документов.'],
  ['edu', 'Российская академия наук', 'Поставили компьютерную технику и периферийное оборудование.'],
  ['med', 'Дорожная клиническая больница', 'Создали медицинскую информационную систему, установили серверы и систему хранения данных.'],
  ['biz', 'Банк «Советский»', 'За 2 месяца подключили 1676 портов в головном офисе, спроектировали и смонтировали сети в 34 отделениях.'],
  ['biz', 'ВТБ24', 'Построили кабельные и электрические сети в отделениях банка.'],
  ['ind', 'Ижорский трубный завод', 'Поставили оргтехнику, комплектующие и расходные материалы.'],
  ['ind', 'Государственный проектный специализированный институт', 'Поставили компьютерную технику и периферийное оборудование.'],
  ['cul', 'Киностудия «Ленфильм»', 'Обновили базовую ИТ-инфраструктуру, поставили и смонтировали серверы.'],
  ['cul', 'Ново-Иерусалимский монастырь', 'Выполнили электрооборудование и освещение, пожарную сигнализацию, видеонаблюдение, связь и диспетчеризацию в палатах XVII века.'],
  ['biz', 'Гипермаркеты Prisma и «Карусель»', 'Спроектировали и смонтировали кабельные сети, телефонию, видеонаблюдение и контроль доступа.'],
  ['biz', 'Ростелеком', 'Поставили расходные материалы.'],
  ['biz', 'Авиакомпания «Россия»', 'Поставили расходные материалы.'],
];
const FIRST = 7;
let sector = 'all', open = false;
$('#filter').innerHTML = Object.entries(SECTORS).map(([k, v]) => `<button type="button" data-s="${k}">${v}</button>`).join('');
function renderProjects() {
  const list = PROJECTS.filter(p => sector === 'all' || p[0] === sector);
  const cut = open ? list : list.slice(0, FIRST);
  $('#proj').innerHTML = cut.map(([, name, text]) => `<li><h3>${name}</h3><p>${text}</p></li>`).join('');
  $$('#filter button').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === sector));
  $('#more').hidden = cut.length === list.length;
  $('#more').textContent = `Показать ещё ${list.length - cut.length}`;
}
$('#filter').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) { sector = b.dataset.s; open = false; renderProjects(); }
});
$('#more').addEventListener('click', () => { open = true; renderProjects(); });

narrow.addEventListener('change', drawScene);
render();
renderProjects();
