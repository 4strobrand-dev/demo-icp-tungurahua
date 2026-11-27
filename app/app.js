/* ICP Tungurahua · Demo de inscripciones y pensiones
   Propuesta de Astrobrand. Solo front-end; datos ficticios en localStorage. */
'use strict';

/* Iconos de línea (Lucide, licencia ISC) */
const ICONS = {
  'arrow-left': '<path d="m12 19-7-7 7-7" /> <path d="M19 12H5" />',
  'arrow-right': '<path d="M5 12h14" /> <path d="m12 5 7 7-7 7" />',
  'baby': '<path d="M9 12h.01" /> <path d="M15 12h.01" /> <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" /> <path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" />',
  'bell': '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /> <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />',
  'calendar-days': '<path d="M8 2v4" /> <path d="M16 2v4" /> <rect width="18" height="18" x="3" y="4" rx="2" /> <path d="M3 10h18" /> <path d="M8 14h.01" /> <path d="M12 14h.01" /> <path d="M16 14h.01" /> <path d="M8 18h.01" /> <path d="M12 18h.01" /> <path d="M16 18h.01" />',
  'calendar': '<path d="M8 2v4" /> <path d="M16 2v4" /> <rect width="18" height="18" x="3" y="4" rx="2" /> <path d="M3 10h18" />',
  'check': '<path d="M20 6 9 17l-5-5" />',
  'circle-check': '<circle cx="12" cy="12" r="10" /> <path d="m9 12 2 2 4-4" />',
  'clock': '<circle cx="12" cy="12" r="10" /> <polyline points="12 6 12 12 16 14" />',
  'filter': '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />',
  'graduation-cap': '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" /> <path d="M22 10v6" /> <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />',
  'hand-coins': '<path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17" /> <path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" /> <path d="m2 16 6 6" /> <circle cx="16" cy="9" r="2.9" /> <circle cx="6" cy="5" r="3" />',
  'id-card': '<path d="M16 10h2" /> <path d="M16 14h2" /> <path d="M6.17 15a3 3 0 0 1 5.66 0" /> <circle cx="9" cy="11" r="2" /> <rect x="2" y="5" width="20" height="14" rx="2" />',
  'image': '<rect width="18" height="18" x="3" y="3" rx="2" ry="2" /> <circle cx="9" cy="9" r="2" /> <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />',
  'info': '<circle cx="12" cy="12" r="10" /> <path d="M12 16v-4" /> <path d="M12 8h.01" />',
  'layout-dashboard': '<rect width="7" height="9" x="3" y="3" rx="1" /> <rect width="7" height="5" x="14" y="3" rx="1" /> <rect width="7" height="9" x="14" y="12" rx="1" /> <rect width="7" height="5" x="3" y="16" rx="1" />',
  'list': '<path d="M3 12h.01" /> <path d="M3 18h.01" /> <path d="M3 6h.01" /> <path d="M8 12h13" /> <path d="M8 18h13" /> <path d="M8 6h13" />',
  'mail': '<rect width="20" height="16" x="2" y="4" rx="2" /> <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />',
  'map-pin': '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /> <circle cx="12" cy="10" r="3" />',
  'message-circle': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />',
  'palette': '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /> <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /> <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" /> <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" /> <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />',
  'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />',
  'receipt': '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" /> <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" /> <path d="M12 17.5v-11" />',
  'refresh-cw': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /> <path d="M21 3v5h-5" /> <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /> <path d="M8 16H3v5" />',
  'scissors': '<circle cx="6" cy="6" r="3" /> <path d="M8.12 8.12 12 12" /> <path d="M20 4 8.12 15.88" /> <circle cx="6" cy="18" r="3" /> <path d="M14.8 14.8 20 20" />',
  'search': '<circle cx="11" cy="11" r="8" /> <path d="m21 21-4.3-4.3" />',
  'sparkles': '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" /> <path d="M20 3v4" /> <path d="M22 5h-4" /> <path d="M4 17v2" /> <path d="M5 18H3" />',
  'stethoscope': '<path d="M11 2v2" /> <path d="M5 2v2" /> <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" /> <path d="M8 15a6 6 0 0 0 12 0v-3" /> <circle cx="20" cy="10" r="2" />',
  'sun': '<circle cx="12" cy="12" r="4" /> <path d="M12 2v2" /> <path d="M12 20v2" /> <path d="m4.93 4.93 1.41 1.41" /> <path d="m17.66 17.66 1.41 1.41" /> <path d="M2 12h2" /> <path d="M20 12h2" /> <path d="m6.34 17.66-1.41 1.41" /> <path d="m19.07 4.93-1.41 1.41" />',
  'sunset': '<path d="M12 10V2" /> <path d="m4.93 10.93 1.41 1.41" /> <path d="M2 18h2" /> <path d="M20 18h2" /> <path d="m19.07 10.93-1.41 1.41" /> <path d="M22 22H2" /> <path d="m16 6-4 4-4-4" /> <path d="M16 18a4 4 0 0 0-8 0" />',
  'trending-up': '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /> <polyline points="16 7 22 7 22 13" />',
  'triangle-alert': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /> <path d="M12 9v4" /> <path d="M12 17h.01" />',
  'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /> <polyline points="17 8 12 3 7 8" /> <line x1="12" x2="12" y1="3" y2="15" />',
  'user-plus': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /> <circle cx="9" cy="7" r="4" /> <line x1="19" x2="19" y1="8" y2="14" /> <line x1="22" x2="16" y1="11" y2="11" />',
  'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /> <circle cx="12" cy="7" r="4" />',
  'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /> <circle cx="9" cy="7" r="4" /> <path d="M22 21v-2a4 4 0 0 0-3-3.87" /> <path d="M16 3.13a4 4 0 0 1 0 7.75" />',
  'wallet': '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" /> <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />',
  'x': '<path d="M18 6 6 18" /> <path d="m6 6 12 12" />',
  'zap': '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />',
};
const WA_PATH = '<title>WhatsApp</title><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>';

/* ---------- Datos base ---------- */
const WA_INSTITUTO = '593984843727';
const STORE_KEY = 'icpDemo.v1';

const CAREERS = [
  { id: 'enf', name: 'Auxiliar de Enfermería', icon: 'stethoscope', matricula: 60, pension: 55 },
  { id: 'bel', name: 'Belleza Integral', icon: 'sparkles', matricula: 50, pension: 45 },
  { id: 'maq', name: 'Maquillaje', icon: 'palette', matricula: 40, pension: 40 },
  { id: 'cor', name: 'Corte y Confección', icon: 'scissors', matricula: 40, pension: 40 },
  { id: 'ele', name: 'Electricidad', icon: 'zap', matricula: 50, pension: 45 },
  { id: 'par', name: 'Auxiliar de Parvularia', icon: 'baby', matricula: 50, pension: 45 },
];
const SCHEDULES = [
  { id: 'manana', name: 'Mañana', meta: 'Lun a vie', icon: 'sun' },
  { id: 'tarde', name: 'Tarde', meta: 'Lun a vie', icon: 'sunset' },
  { id: 'sabados', name: 'Sábados', meta: 'Fin de semana', icon: 'calendar-days' },
];
const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

const careerById = (id) => CAREERS.find((c) => c.id === id) || CAREERS[0];
const scheduleById = (id) => SCHEDULES.find((s) => s.id === id) || SCHEDULES[0];

/* Mes que se está cobrando: desde el día 20 ya se cobra el siguiente */
const NOW = new Date();
const BILL_MONTH = NOW.getDate() >= 20 ? (NOW.getMonth() + 1) % 12 : NOW.getMonth();
const PREV_MONTH = (BILL_MONTH + 11) % 12;
const DUE_DAY = 5;

/* ---------- Utilidades ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const money = (n) => '$' + Number(n).toLocaleString('es-EC', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const firstName = (full) => String(full).trim().split(/\s+/)[0] || '';
const initials = (full) => String(full).trim().split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]).join('').toUpperCase();
const waNumber = (cel) => '593' + String(cel).replace(/\D/g, '').replace(/^0/, '');
const waLink = (num, text) => 'https://wa.me/' + num + '?text=' + encodeURIComponent(text);
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function iconSvg(name) {
  const inner = ICONS[name];
  if (!inner) return '';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
}
const ic = (name) => '<span class="ic">' + iconSvg(name) + '</span>';
const waIc = '<img class="ic ic-wa" src="icons/whatsapp.svg" alt="">';
function paintIcons(root = document) {
  $$('[data-i]', root).forEach((el) => { el.innerHTML = iconSvg(el.dataset.i); el.removeAttribute('data-i'); });
}

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  if (!t) return;
  $('#toastText').textContent = msg;
  t.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('is-on'), 2800);
}

/* ---------- Almacenamiento (localStorage) ---------- */
function seed() {
  const S = [
    ['Ana Lucía Pérez Villacís', '1804567231', '0991234501', 'bel', 'manana', 'pendiente'],
    ['María José Altamirano', '1805123498', '0987654102', 'enf', 'tarde', 'aldia'],
    ['Jessica Paredes Núñez', '1803987456', '0998765103', 'maq', 'sabados', 'aldia'],
    ['Diana Toapanta Caiza', '1806234571', '0961234504', 'par', 'manana', 'atrasado'],
    ['Carlos Masabanda Pilco', '1804871236', '0979876505', 'ele', 'tarde', 'aldia'],
    ['Luis Chicaiza Yánez', '1805567234', '0991237606', 'ele', 'sabados', 'pendiente'],
    ['Gabriela Núñez Sánchez', '1803456712', '0987123407', 'enf', 'manana', 'aldia'],
    ['Andrea Sánchez Lescano', '1806789123', '0998123408', 'bel', 'tarde', 'aldia'],
    ['Paola Lescano Morales', '1804123987', '0961876509', 'cor', 'manana', 'atrasado'],
    ['Johanna Guamán Tisalema', '1805432178', '0979123410', 'enf', 'sabados', 'pendiente'],
    ['Fernanda Barrionuevo', '1803214569', '0991876511', 'maq', 'tarde', 'aldia'],
    ['Daniela Morales Ortiz', '1806543217', '0987456712', 'par', 'tarde', 'aldia'],
    ['Kevin Ortiz Llerena', '1804765432', '0998456713', 'ele', 'manana', 'aldia'],
    ['Marco Tisalema Guevara', '1805987612', '0961456714', 'ele', 'tarde', 'atrasado'],
    ['Verónica Llerena Paredes', '1803765891', '0979456715', 'bel', 'sabados', 'aldia'],
    ['Erika Pilco Masaquiza', '1806123874', '0991654316', 'cor', 'tarde', 'pendiente'],
    ['Cristina Villacís Robalino', '1804987321', '0987654317', 'enf', 'tarde', 'aldia'],
    ['Mayra Caiza Chango', '1805321765', '0998654318', 'bel', 'manana', 'aldia'],
  ];
  const students = S.map((r, i) => ({ id: 'e' + (i + 1), nombres: r[0], cedula: r[1], celular: r[2], carrera: r[3], horario: r[4], estado: r[5] }));
  const day = 86400000;
  const pre = [
    { id: 'p1', code: 'PRE-2026-038', nombres: 'Alexandra Robalino Mera', cedula: '1806654123', celular: '0991112233', correo: '', carrera: 'enf', horario: 'manana', fecha: Date.now() - 2 * day, origen: 'Formulario web' },
    { id: 'p2', code: 'PRE-2026-039', nombres: 'Jhonatan Yánez Freire', cedula: '1805547812', celular: '0984445566', correo: '', carrera: 'ele', horario: 'sabados', fecha: Date.now() - 1 * day, origen: 'Formulario web' },
    { id: 'p3', code: 'PRE-2026-040', nombres: 'Karla Medina Acosta', cedula: '1804478965', celular: '0967778899', correo: 'karla.medina@gmail.com', carrera: 'maq', horario: 'tarde', fecha: Date.now() - 5 * 3600000, origen: 'Formulario web' },
  ];
  /* recaudado de ejemplo: pensiones al día + algunas matrículas del mes */
  const recaudado = students.filter((s) => s.estado === 'aldia').reduce((a, s) => a + careerById(s.carrera).pension, 0) + 150;
  return { v: 1, students, pre, recaudado, nextPre: 41 };
}
function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const d = JSON.parse(raw);
      if (d && d.v === 1 && Array.isArray(d.students)) return d;
    }
  } catch (e) { /* storage bloqueado: seguimos con datos en memoria */ }
  const d = seed();
  save(d);
  return d;
}
function save(d) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(d)); } catch (e) { /* sin storage */ }
}

let DB = load();

/* =========================================================
   INSCRIPCIÓN
   ========================================================= */
function initInscripcion() {
  const form = $('#insForm');
  const state = { step: 1, carrera: null, horario: null, last: null };

  $('#careerTiles').innerHTML = CAREERS.map((c) => `
    <label class="tile">
      <input type="radio" name="carrera" value="${c.id}">
      <span class="tile-body">
        <span class="tile-ico">${ic(c.icon)}</span>
        <span><span class="tile-name">${c.name}</span><br><span class="tile-meta">Pensión ref. ${money(c.pension)} al mes</span></span>
        <span class="tile-check">${ic('check')}</span>
      </span>
    </label>`).join('');
  $('#scheduleTiles').innerHTML = SCHEDULES.map((s) => `
    <label class="tile">
      <input type="radio" name="horario" value="${s.id}">
      <span class="tile-body">
        <span class="tile-ico">${ic(s.icon)}</span>
        <span><span class="tile-name">${s.name}</span><br><span class="tile-meta">${s.meta}</span></span>
        <span class="tile-check">${ic('check')}</span>
      </span>
    </label>`).join('');

  /* preselección desde la web: inscripcion.html?carrera=enf */
  const qp = new URLSearchParams(location.search).get('carrera');
  if (qp) {
    const match = CAREERS.find((c) => c.id === qp || c.name.toLowerCase().includes(qp.toLowerCase()));
    if (match) { const r = $(`input[name=carrera][value=${match.id}]`); r.checked = true; state.carrera = match.id; }
  }

  form.addEventListener('change', (e) => {
    if (e.target.name === 'carrera') state.carrera = e.target.value;
    if (e.target.name === 'horario') state.horario = e.target.value;
    if (state.carrera && state.horario) $('#alert1').classList.remove('is-on');
  });

  const cel = $('#fCelular'), ced = $('#fCedula');
  [cel, ced].forEach((el) => el.addEventListener('input', () => { el.value = el.value.replace(/\D/g, '').slice(0, 10); }));
  $$('.field .input').forEach((el) => el.addEventListener('input', () => el.closest('.field').classList.remove('has-error')));

  function data() {
    return {
      nombres: $('#fNombres').value.trim().replace(/\s+/g, ' '),
      cedula: ced.value.trim(),
      celular: cel.value.trim(),
      correo: $('#fCorreo').value.trim(),
    };
  }
  function validate2() {
    const d = data();
    const bad = {
      nombres: d.nombres.split(' ').length < 2 || d.nombres.length < 5,
      cedula: !/^\d{10}$/.test(d.cedula),
      celular: !/^09\d{8}$/.test(d.celular),
      correo: d.correo !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.correo),
    };
    Object.keys(bad).forEach((k) => $(`.field[data-f=${k}]`).classList.toggle('has-error', bad[k]));
    const firstBad = Object.keys(bad).find((k) => bad[k]);
    if (firstBad) $(`.field[data-f=${firstBad}] .input`).focus();
    return !firstBad;
  }

  function go(step) {
    state.step = step;
    $$('.step', form).forEach((s) => s.classList.toggle('is-active', s.dataset.step === String(step)));
    $$('#stepper li').forEach((li) => {
      const n = Number(li.dataset.s);
      const cur = step === 'ok' ? 4 : step;
      li.classList.toggle('is-active', n === cur);
      li.classList.toggle('is-done', n < cur);
    });
    if (step === 3) renderSummary();
    const top = $('#stepper').getBoundingClientRect().top + window.scrollY - 12;
    if (window.scrollY > top) window.scrollTo({ top, behavior: 'smooth' });
  }

  function renderSummary() {
    const c = careerById(state.carrera), s = scheduleById(state.horario), d = data();
    $('#summary').innerHTML = `
      <div class="sum-row"><span>Carrera</span><b>${c.name}</b></div>
      <div class="sum-row"><span>Horario</span><b>${s.name} · ${s.meta}</b></div>
      <div class="sum-row"><span>Nombre</span><b>${esc(d.nombres)}</b></div>
      <div class="sum-row"><span>Cédula</span><b>${esc(d.cedula)}</b></div>
      <div class="sum-row"><span>Celular</span><b>${esc(d.celular)}</b></div>
      ${d.correo ? `<div class="sum-row"><span>Correo</span><b>${esc(d.correo)}</b></div>` : ''}`;
    $('#money').innerHTML = `
      <div class="sum-row"><span>Matrícula</span><b>${money(c.matricula)}</b></div>
      <div class="sum-row"><span>Pensión mensual</span><b>${money(c.pension)}</b></div>
      <div class="sum-row free"><span>Primera pensión (promo)</span><b>Gratis</b></div>
      <div class="sum-row total"><span>Pagas al matricularte</span><b>${money(c.matricula)}</b></div>`;
  }

  form.addEventListener('click', (e) => {
    const next = e.target.closest('[data-next]');
    const prev = e.target.closest('[data-prev]');
    if (prev) { go(Number(prev.dataset.prev)); return; }
    if (!next) return;
    const to = Number(next.dataset.next);
    if (to === 2 && !(state.carrera && state.horario)) { $('#alert1').classList.add('is-on'); return; }
    if (to === 3 && !validate2()) return;
    go(to);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (state.step !== 3) return;
    const d = data();
    DB = load();
    const num = DB.nextPre || 41;
    const code = 'PRE-' + NOW.getFullYear() + '-' + String(num).padStart(3, '0');
    const rec = { id: 'p' + Date.now(), code, ...d, carrera: state.carrera, horario: state.horario, fecha: Date.now(), origen: 'Formulario web', nueva: true };
    DB.pre.unshift(rec);
    DB.nextPre = num + 1;
    save(DB);
    state.last = rec;
    showSuccess(rec);
  });

  function showSuccess(rec) {
    const c = careerById(rec.carrera), s = scheduleById(rec.horario);
    $('#okTitle').textContent = '¡Listo, ' + firstName(rec.nombres) + '!';
    $('#okText').textContent = 'Recibimos tu pre-inscripción a ' + c.name + ' (' + s.name.toLowerCase() + ').';
    $('#okCode').textContent = rec.code;
    const msg = [
      'Hola ICP Tungurahua, acabo de hacer mi pre-inscripción.',
      '',
      'N.º: ' + rec.code,
      'Nombre: ' + rec.nombres,
      'Cédula: ' + rec.cedula,
      'Carrera: ' + c.name,
      'Horario: ' + s.name,
      'Celular: ' + rec.celular,
      '',
      'Les envío el comprobante del depósito de la matrícula.',
    ].join('\n');
    $('#waSend').href = waLink(WA_INSTITUTO, msg);
    go('ok');
  }

  $('#fFoto').addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      $('#uploadImg').src = r.result;
      $('#uploadName').textContent = f.name;
      $('#uploadPreview').classList.add('is-on');
      toast('Foto lista. Envíala junto con el mensaje de WhatsApp.');
    };
    r.readAsDataURL(f);
  });

  $('#again').addEventListener('click', () => {
    form.reset();
    state.carrera = state.horario = null;
    $('#uploadPreview').classList.remove('is-on');
    go(1);
  });

  /* Atajo para capturas: inscripcion.html?demo=ok muestra la pantalla final */
  const demo = new URLSearchParams(location.search).get('demo');
  if (demo === 'ok' || demo === '3') {
    $('input[name=carrera][value=bel]').checked = true; state.carrera = 'bel';
    $('input[name=horario][value=tarde]').checked = true; state.horario = 'tarde';
    $('#fNombres').value = 'Ana Lucía Pérez Villacís'; ced.value = '1804567231'; cel.value = '0991234567';
    if (demo === '3') go(3);
    else showSuccess({ code: 'PRE-' + NOW.getFullYear() + '-0' + (DB.nextPre || 41), nombres: 'Ana Lucía Pérez Villacís', cedula: '1804567231', celular: '0991234567', carrera: 'bel', horario: 'tarde' });
  }
}

/* =========================================================
   PANEL
   ========================================================= */
function initPanel() {
  const ui = { q: '', carrera: '', estado: '' };
  const STATE_LABEL = { aldia: 'Al día', pendiente: 'Pendiente', atrasado: 'Atrasado' };

  $('#today').textContent = 'Ciclo de ' + MONTHS[NOW.getMonth()] + ' ' + NOW.getFullYear() + ' · cobrando la pensión de ' + MONTHS[BILL_MONTH];
  $('#fCareer').insertAdjacentHTML('beforeend', CAREERS.map((c) => `<option value="${c.id}">${c.name}</option>`).join(''));

  function dueText(st) {
    if (st.estado === 'aldia') return '<span class="muted">' + DUE_DAY + ' de ' + MONTHS[(BILL_MONTH + 1) % 12] + '</span>';
    if (st.estado === 'atrasado') return '<span class="t-late" style="color:var(--late);font-weight:600">' + DUE_DAY + ' de ' + MONTHS[PREV_MONTH] + '</span>';
    return DUE_DAY + ' de ' + MONTHS[BILL_MONTH];
  }
  function reminder(st) {
    const c = careerById(st.carrera);
    const n = firstName(st.nombres);
    if (st.estado === 'atrasado') {
      return `Hola ${n}, te saludamos del ICP Tungurahua. Te recordamos que tu pensión de ${MONTHS[PREV_MONTH]} de ${c.name} venció el ${DUE_DAY}. Si ya pagaste, envíanos el comprobante por aquí. ¡Gracias!`;
    }
    return `Hola ${n}, te recordamos que tu pensión de ${MONTHS[BILL_MONTH]} de ${c.name} vence el ${DUE_DAY}. ¡Gracias!`;
  }

  function renderKpis(flash) {
    const total = DB.students.length;
    const ok = DB.students.filter((s) => s.estado === 'aldia').length;
    const pend = DB.students.filter((s) => s.estado === 'pendiente').length;
    const late = DB.students.filter((s) => s.estado === 'atrasado').length;
    const pct = total ? Math.round((ok / total) * 100) : 0;
    $('#kpis').innerHTML = `
      <div class="card kpi"><div class="kpi-top">Estudiantes activos ${ic('users')}</div><div class="kpi-val">${total}</div><div class="kpi-note">en 6 carreras</div></div>
      <div class="card kpi"><div class="kpi-top">Pre-inscripciones nuevas ${ic('user-plus')}</div><div class="kpi-val">${DB.pre.length}</div><div class="kpi-note">por confirmar matrícula</div></div>
      <div class="card kpi"><div class="kpi-top">Pensiones al día ${ic('circle-check')}</div><div class="kpi-val t-ok">${ok}</div><div class="kpi-bar"><i style="width:${pct}%"></i></div><div class="kpi-note">${pct}% de la cobranza</div></div>
      <div class="card kpi"><div class="kpi-top">Pensiones pendientes ${ic('clock')}</div><div class="kpi-val">${pend + late}</div><div class="kpi-note"><span class="t-late">${late} atrasadas</span> · ${pend} por vencer</div></div>
      <div class="card kpi is-hl" id="kpiMoney"><div class="kpi-top">Recaudado del mes ${ic('wallet')}</div><div class="kpi-val"><small>$</small>${Number(DB.recaudado).toLocaleString('es-EC')}</div><div class="kpi-note">pensiones + matrículas</div></div>`;
    if (flash) $('#kpiMoney').classList.add('flash');
  }

  function renderPre() {
    $('#preCount').textContent = DB.pre.length;
    $('#navPre').textContent = DB.pre.length;
    if (!DB.pre.length) {
      $('#preList').innerHTML = `<div class="empty">${ic('circle-check')}<br>No hay pre-inscripciones pendientes.<br><a href="inscripcion.html">Prueba el formulario público</a></div>`;
      return;
    }
    $('#preList').innerHTML = DB.pre.map((p) => {
      const c = careerById(p.carrera), s = scheduleById(p.horario);
      const when = timeAgo(p.fecha);
      return `<div class="pre ${p.nueva ? 'is-new' : ''}">
        <div class="avatar">${esc(initials(p.nombres))}</div>
        <div>
          <div class="pre-name">${esc(p.nombres)}</div>
          <div class="pre-meta">${c.name} · ${s.name} · ${p.nueva ? '<em>Nueva</em> · ' : ''}${when}</div>
          <div class="pre-meta">${esc(p.code)} · CI ${esc(p.cedula)}</div>
        </div>
        <div class="pre-actions">
          <a class="icon-btn wa" href="${waLink(waNumber(p.celular), `Hola ${firstName(p.nombres)}, te escribimos del ICP Tungurahua por tu pre-inscripción ${p.code} a ${c.name}. ¿Te ayudamos con el pago de la matrícula?`)}" target="_blank" rel="noopener" title="Escribir por WhatsApp" aria-label="Escribir por WhatsApp"><img src="icons/whatsapp.svg" alt=""></a>
          <button class="btn btn-primary btn-sm" data-confirm="${p.id}">${ic('check')}Confirmar matrícula</button>
        </div>
      </div>`;
    }).join('');
  }

  function timeAgo(t) {
    const m = Math.round((Date.now() - t) / 60000);
    if (m < 1) return 'hace un momento';
    if (m < 60) return 'hace ' + m + ' min';
    const h = Math.round(m / 60);
    if (h < 24) return 'hace ' + h + ' h';
    const d = Math.round(h / 24);
    return d === 1 ? 'ayer' : 'hace ' + d + ' días';
  }

  function renderBars() {
    const rows = CAREERS.map((c) => ({
      c,
      m: DB.students.filter((s) => s.carrera === c.id).length,
      p: DB.pre.filter((s) => s.carrera === c.id).length,
    }));
    const max = Math.max(1, ...rows.map((r) => r.m + r.p));
    $('#bars').innerHTML = rows.map((r) => `
      <div class="bar-row">
        <span title="${r.c.name}">${r.c.name}</span>
        <div class="bar-track"><i style="width:${(r.m / max) * 100}%"></i><i class="new" style="width:${(r.p / max) * 100}%"></i></div>
        <b>${r.m + r.p}</b>
      </div>`).join('');
  }

  function renderRows(paidId) {
    const q = ui.q.toLowerCase();
    const list = DB.students.filter((s) =>
      (!ui.carrera || s.carrera === ui.carrera) &&
      (!ui.estado || s.estado === ui.estado) &&
      (!q || s.nombres.toLowerCase().includes(q) || s.cedula.includes(q)));
    const order = { atrasado: 0, pendiente: 1, aldia: 2 };
    list.sort((a, b) => order[a.estado] - order[b.estado] || a.nombres.localeCompare(b.nombres));

    $('#rows').innerHTML = list.length ? list.map((s) => {
      const c = careerById(s.carrera);
      const paid = s.estado === 'aldia';
      return `<tr class="${s.id === paidId ? 'just-paid' : ''}">
        <td><div class="who"><div class="avatar">${esc(initials(s.nombres))}</div><div><b>${esc(s.nombres)}</b><small>CI ${esc(s.cedula)}</small></div></div></td>
        <td><span class="career">${ic(c.icon)}<span>${c.name}<small>${scheduleById(s.horario).name}</small></span></span></td>
        <td class="num">${money(c.pension)}</td>
        <td><span class="badge ${s.estado}">${STATE_LABEL[s.estado]}</span></td>
        <td class="due">${dueText(s)}</td>
        <td><div class="row-actions">
          ${paid
            ? `<span class="btn btn-sm btn-pay done">${ic('check')}Pagado</span>`
            : `<button class="btn btn-sm btn-pay" data-pay="${s.id}">${ic('hand-coins')}Registrar pago</button>
               <a class="btn btn-sm btn-wa" href="${waLink(waNumber(s.celular), reminder(s))}" target="_blank" rel="noopener">${waIc}Recordar por WhatsApp</a>`}
        </div></td>
      </tr>`;
    }).join('') : `<tr><td colspan="6"><div class="empty">${ic('search')}<br>No hay estudiantes con esos filtros.</div></td></tr>`;

    $('#rowsInfo').textContent = 'Mostrando ' + list.length + ' de ' + DB.students.length + ' estudiantes';
    $$('#fState .chip').forEach((ch) => {
      const v = ch.dataset.v;
      const n = v ? DB.students.filter((s) => s.estado === v).length : DB.students.length;
      ch.innerHTML = (ch.dataset.label || (ch.dataset.label = ch.textContent)) + '<i>' + n + '</i>';
    });
  }

  function renderAll(opts = {}) {
    renderKpis(opts.flash);
    renderPre();
    renderBars();
    renderRows(opts.paidId);
  }

  /* Eventos */
  $('#q').addEventListener('input', (e) => { ui.q = e.target.value.trim(); renderRows(); });
  $('#fCareer').addEventListener('change', (e) => { ui.carrera = e.target.value; renderRows(); });
  $('#fState').addEventListener('click', (e) => {
    const ch = e.target.closest('.chip');
    if (!ch) return;
    ui.estado = ch.dataset.v;
    $$('#fState .chip').forEach((c) => c.classList.toggle('is-on', c === ch));
    renderRows();
  });

  document.addEventListener('click', (e) => {
    const pay = e.target.closest('[data-pay]');
    if (pay) {
      const st = DB.students.find((s) => s.id === pay.dataset.pay);
      if (!st) return;
      const c = careerById(st.carrera);
      st.estado = 'aldia';
      DB.recaudado += c.pension;
      save(DB);
      renderAll({ flash: true, paidId: st.id });
      toast('Pago de ' + money(c.pension) + ' registrado · ' + firstName(st.nombres) + ' queda al día');
      return;
    }
    const conf = e.target.closest('[data-confirm]');
    if (conf) {
      const i = DB.pre.findIndex((p) => p.id === conf.dataset.confirm);
      if (i < 0) return;
      const p = DB.pre.splice(i, 1)[0];
      const c = careerById(p.carrera);
      DB.students.push({ id: 'e' + Date.now(), nombres: p.nombres, cedula: p.cedula, celular: p.celular, carrera: p.carrera, horario: p.horario, estado: 'aldia' });
      DB.recaudado += c.matricula;
      save(DB);
      renderAll({ flash: true });
      toast('Matrícula de ' + firstName(p.nombres) + ' confirmada · ' + money(c.matricula) + ' · primera pensión gratis');
    }
  });

  $('#resetDemo').addEventListener('click', () => {
    DB = seed();
    save(DB);
    renderAll();
    toast('Demo restablecida con los datos de ejemplo');
  });

  /* Si se crea una pre-inscripción en otra pestaña, se refleja aquí */
  window.addEventListener('storage', (e) => { if (e.key === STORE_KEY) { DB = load(); renderAll(); toast('Llegó una nueva pre-inscripción'); } });

  /* Menú lateral: resaltar sección */
  $$('.nav a[href^="#"]').forEach((a) => a.addEventListener('click', () => {
    $$('.nav a').forEach((x) => x.classList.toggle('is-active', x === a));
  }));

  renderAll();
}

/* ---------- Arranque ---------- */
document.addEventListener('DOMContentLoaded', () => {
  paintIcons();
  if (document.body.dataset.page === 'inscripcion') initInscripcion();
  if (document.body.dataset.page === 'panel') initPanel();
});
