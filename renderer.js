const DAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
const WEEKDAYS_LONG = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
const DEFAULT_MAIN = '#FF2E88';
const DEFAULT_SECOND = '#C6F432';
const COLOR_PRESETS = [
  { name: 'Pink und Limette', main: '#FF2E88', second: '#C6F432' },
  { name: 'Blau und Gelb', main: '#2F5BFF', second: '#FFD23F' },
  { name: 'Orange und Mint', main: '#FF6B2C', second: '#7CF2C4' },
  { name: 'Lila und Limette', main: '#8B5CF6', second: '#C6F432' },
  { name: 'Rot und Himmelblau', main: '#E2363B', second: '#9AD7FF' },
  { name: 'Türkis und Rosa', main: '#00A6A6', second: '#FFB3D9' },
];
const COLORS = ['#E6194B', '#1F6FEB', '#F5C400', '#2EAA4A', '#7B2FBF', '#F58231', '#00B8D9', '#F032E6', '#8B5A2B', '#17171A', '#FF9EC4', '#0B1F7A', '#8A8A8F', '#7A0019'];
const DURATIONS = [30, 45, 50, 60];
const RANGE_MONTHS = 3;
const RANGE_STEP = 1;
const PAUSE_PREVIEW_DAYS = 14;
const LOOKBACK_DAYS = 60;
const NORMAL_START = 13 * 60;
const REAL_START = 10 * 60;
const FREE_START = 13 * 60;
const DAY_END = 20 * 60;
const SLOT = 15;
const SLOT_HEIGHT = 19;
const MIN_FREE = 45;

let data = { students: [], settings: { hourlyRate: 24 } };
let canSave = true;
let editingId = null;
let savedTimer = null;
let copyTimer = null;
let currentPage = 'overview';
let holidays = {};
let holidayFailed = [];
let feiertage = {};
let holidayView = 'rows';
let rangeStart = startOfMonth(new Date());
let selected = null;
let scheduleMode = 'normal';
let weekStart = currentWeekStart();
let editingBlocks = false;
let drag = null;
let selectedLesson = null;
let extraOpen = false;
let moving = false;
let invoiceFilter = 'aktuell';
let selectedInvoice = null;
let invoiceYear = new Date().getFullYear();
let regRange = '3m';
let studentTab = 'overview';
let formColor = null;
let examFormOpen = false;
let editingExamId = null;
let examFiles = [];
let examAdded = [];
let examRemoved = [];
let examYear = schoolYear();
let taskFormOpen = false;
let editingTaskId = null;
let taskTags = [];
let taskClasses = [];
const MAX_TASK_FILES = 15;
let taskFiles = [];
let taskFilesAdded = [];
let taskFilesRemoved = [];
let taskClassFilter = null;
let taskTagFilter = [];

const navItems = document.querySelectorAll('.nav-item');
const studentsNav = document.querySelector('[data-page="students"]');
const pages = document.querySelectorAll('.page');
const eyebrow = document.querySelector('.eyebrow');
const title = document.querySelector('h1');
const newStudentBtn = document.getElementById('new-student-btn');
const placeholderText = document.getElementById('placeholder-text');
const todoBlock = document.getElementById('todo-block');
const todoList = document.getElementById('todo-list');
const todoCount = document.getElementById('todo-count');
const nextDaysBlock = document.getElementById('next-days-block');
const nextDaysList = document.getElementById('next-days');
const todayList = document.getElementById('today-list');
const todayFree = document.getElementById('today-free');
const tileMoney = document.getElementById('tile-money');
const tileMoneyMeta = document.getElementById('tile-money-meta');
const tileNachhol = document.getElementById('tile-nachhol');
const tileNachholList = document.getElementById('tile-nachhol-list');
const tileBirthday = document.getElementById('tile-birthday');
const tileExam = document.getElementById('tile-exam');
const tileExamKicker = document.getElementById('tile-exam-kicker');
const tileExamDays = document.getElementById('tile-exam-days');
const tileExamMeta = document.getElementById('tile-exam-meta');
const examsNav = document.querySelector('[data-page="exams"]');
const examCount = document.getElementById('exam-count');
const examNew = document.getElementById('exam-new');
const examForm = document.getElementById('exam-form');
const examFormTitle = document.getElementById('exam-form-title');
const examStudent = document.getElementById('exam-student');
const examGradeHint = document.getElementById('exam-grade-hint');
const examFilesBox = document.getElementById('exam-files');
const examAttach = document.getElementById('exam-attach');
const examDelete = document.getElementById('exam-delete');
const examNext = document.getElementById('exam-next');
const examUpcoming = document.getElementById('exam-upcoming');
const examPast = document.getElementById('exam-past');
const examYearPrev = document.getElementById('exam-year-prev');
const examYearNext = document.getElementById('exam-year-next');
const examYearLabel = document.getElementById('exam-year-label');
const taskSearch = document.getElementById('task-search');
const taskNew = document.getElementById('task-new');
const taskForm = document.getElementById('task-form');
const taskModal = document.getElementById('task-modal');
const taskFormTitle = document.getElementById('task-form-title');
const taskFileBox = document.getElementById('task-file');
const taskAttach = document.getElementById('task-attach');
const taskFileCount = document.getElementById('task-file-count');
const tagChips = document.getElementById('tag-chips');
const tagEntry = document.getElementById('tag-entry');
const tagSuggestions = document.getElementById('tag-suggestions');
const taskClassesBox = document.getElementById('task-classes');
const taskDelete = document.getElementById('task-delete');
const classFilter = document.getElementById('class-filter');
const tagFilter = document.getElementById('tag-filter');
const taskCount = document.getElementById('task-count');
const taskList = document.getElementById('task-list');
const studentExams = document.getElementById('student-exams');
const tileBirthdayList = document.getElementById('tile-birthday-list');
const form = document.getElementById('student-form');
const regionLabel = document.getElementById('region-label');
const regionSelect = document.getElementById('region-select');
const schulformSelect = document.getElementById('schulform-select');
const privatFields = document.getElementById('privat-fields');
const plattformFields = document.getElementById('plattform-fields');
const pricePreview = document.getElementById('price-preview');
const termine = document.getElementById('termine');
const terminTemplate = document.getElementById('termin-template');
const studentTags = document.getElementById('student-tags');
const studentTabButtons = document.querySelectorAll('[data-tab]');
const studentPanels = document.querySelectorAll('[data-panel]');
const studentTabsBar = document.getElementById('student-tabs');
const tabNachhol = document.getElementById('tab-nachhol');
const tabCountExams = document.getElementById('tab-count-exams');
const tabCountNachhol = document.getElementById('tab-count-nachhol');
const profileFacts = document.getElementById('profile-facts');
const profileNotes = document.getElementById('profile-notes');
const profileNotesMeta = document.getElementById('profile-notes-meta');
const profileExams = document.getElementById('profile-exams');
const profileNachholCard = document.getElementById('profile-nachhol-card');
const profileNachhol = document.getElementById('profile-nachhol');
const profileLessonsCard = document.getElementById('profile-lessons-card');
const profileLessons = document.getElementById('profile-lessons');
const profileMonth = document.getElementById('profile-month');
const regValue = document.getElementById('reg-value');
const regDots = document.getElementById('reg-dots');
const regNote = document.getElementById('reg-note');
const regButtons = document.querySelectorAll('[data-reg]');
const lessonHistory = document.getElementById('lesson-history');
const nachholCount = document.getElementById('nachhol-count');
const nachholHistory = document.getElementById('nachhol-history');
const studentList = document.getElementById('student-list');
const studentsEmpty = document.getElementById('students-empty');
const archiveList = document.getElementById('archive-list');
const archiveEmpty = document.getElementById('archive-empty');
const archiveBtn = document.getElementById('archive-btn');
const settingsForm = document.getElementById('settings-form');
const ratePreview = document.getElementById('rate-preview');
const settingsSaved = document.getElementById('settings-saved');
const autostartToggle = document.getElementById('autostart-toggle');
const backupStatus = document.getElementById('backup-status');
const backupFolderText = document.getElementById('backup-folder');
const backupNowBtn = document.getElementById('backup-now');
const colorPresets = document.getElementById('color-presets');
const colorMain = document.getElementById('color-main');
const colorSecond = document.getElementById('color-second');
const plattformToggle = document.getElementById('plattform-toggle');
const plattformHint = document.getElementById('plattform-hint');
const artField = document.getElementById('art-field');
const colorSwatches = document.getElementById('color-swatches');
const modeButtons = document.querySelectorAll('[data-mode]');
const blockToggle = document.getElementById('block-toggle');
const blockHint = document.getElementById('block-hint');
const extraToggle = document.getElementById('extra-toggle');
const extraForm = document.getElementById('extra-form');
const extraStudent = document.getElementById('extra-student');
const extraNachholRow = document.getElementById('extra-nachhol-row') || document.createElement('p');
const weekPrev = document.getElementById('week-prev');
const weekNext = document.getElementById('week-next');
const weekToday = document.getElementById('week-today');
const weekTitle = document.getElementById('week-title');
const weekInfo = document.getElementById('week-info');
const weekGrid = document.getElementById('week-grid');
const scheduleLegend = document.getElementById('schedule-legend');
const lessonDetail = document.getElementById('lesson-detail');
const lessonDetailKicker = document.getElementById('lesson-detail-kicker');
const lessonDetailTitle = document.getElementById('lesson-detail-title');
const lessonDetailMeta = document.getElementById('lesson-detail-meta');
const lessonDetailButtons = document.getElementById('lesson-detail-buttons');
const moveRow = document.getElementById('move-row');
const moveDate = document.getElementById('move-date');
const moveTime = document.getElementById('move-time');
const moveSave = document.getElementById('move-save');
const freeTitle = document.getElementById('free-title');
const freeList = document.getElementById('free-list');
const freeCopy = document.getElementById('free-copy');
const viewButtons = document.querySelectorAll('[data-view]');
const holidayNotice = document.getElementById('holiday-notice');
const rowsView = document.getElementById('holiday-rows-view');
const calendarView = document.getElementById('holiday-calendar-view');
const rangeTitle = document.getElementById('range-title');
const timeline = document.getElementById('timeline');
const holidayDetail = document.getElementById('holiday-detail');
const detailStudent = document.getElementById('detail-student');
const detailTitle = document.getElementById('detail-title');
const detailDates = document.getElementById('detail-dates');
const detailButtons = document.querySelectorAll('.detail-buttons [data-status]');
const detailAllRow = document.getElementById('detail-all-row');
const detailAll = document.getElementById('detail-all');
const detailAllLabel = document.getElementById('detail-all-label');
const calendarLegend = document.getElementById('calendar-legend');
const yearCalendar = document.getElementById('year-calendar');
const invoiceList = document.getElementById('invoice-list');
const invoicesEmpty = document.getElementById('invoices-empty');
const statOffen = document.getElementById('stat-offen');
const statVerschickt = document.getElementById('stat-verschickt');
const statBezahlt = document.getElementById('stat-bezahlt');
const statYear = document.getElementById('stat-year');
const filterButtons = document.querySelectorAll('[data-filter]');
const invoiceToolbarNote = document.getElementById('inv-toolbar-note');
const incomeChart = document.getElementById('income-chart');
const yearLabel = document.getElementById('year-label');
const yearPrev = document.getElementById('year-prev');
const yearNext = document.getElementById('year-next');

function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function addDays(date, days) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

function addMonths(date, months) {
  return new Date(date.getFullYear(), date.getMonth() + months, 1);
}

function mondayOf(date) {
  const day = startOfDay(date);
  return addDays(day, -((day.getDay() + 6) % 7));
}

function currentWeekStart() {
  const today = startOfDay(new Date());
  const monday = mondayOf(today);
  return today.getDay() === 0 || today.getDay() === 6 ? addDays(monday, 7) : monday;
}

function dayDiff(from, to) {
  return Math.round((to - from) / 86400000);
}

function parseDay(text) {
  const [year, month, day] = text.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function dayKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

function toMinutes(time) {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

function nowMinutes() {
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes();
}

function lessonIsOver(datum, zeit, dauer) {
  const todayKey = dayKey(new Date());
  if (datum < todayKey) return true;
  if (datum > todayKey) return false;
  return nowMinutes() >= toMinutes(zeit) + dauer;
}

function formatTime(minutes) {
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;
}

function toTimeString(minutes) {
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}

function isoWeek(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const weekday = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - weekday);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
}

function monthName(date) {
  return date.toLocaleDateString('de-DE', { month: 'long' });
}

function shortMonth(date) {
  return date.toLocaleDateString('de-DE', { month: 'short' }).replace('.', '');
}

function longDate(date) {
  return date.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
}

function shortDate(date) {
  return `${DAYS[date.getDay()]}, ${date.getDate()}. ${shortMonth(date)} ${date.getFullYear()}`;
}

function weekdayName(date) {
  return date.toLocaleDateString('de-DE', { weekday: 'long' });
}

function schoolYearStart(date = new Date()) {
  const year = date.getMonth() >= 7 ? date.getFullYear() : date.getFullYear() - 1;
  return new Date(year, 8, 1);
}

function schoolYear(date = new Date()) {
  return schoolYearStart(date).getFullYear();
}

function schoolYearLabel(year) {
  return `${year}/${String(year + 1).slice(2)}`;
}

function greeting(hour) {
  if (hour < 11) return 'Guten Morgen';
  if (hour < 18) return 'Guten Tag';
  return 'Guten Abend';
}

function formatEuro(value) {
  return value.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
}

function formatDate(isoString) {
  return new Date(isoString).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
}

function rateFor(student) {
  return student && student.art !== 'plattform' && Number(student.stundensatz) > 0 ? Number(student.stundensatz) : data.settings.hourlyRate;
}

function studentPrice(student, minutes) {
  return priceFor(minutes, rateFor(student));
}

function priceFor(minutes, rate = data.settings.hourlyRate) {
  return rate * minutes / 60;
}

function fullName(student) {
  return `${student.vorname} ${student.nachname}`.trim();
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function byFirstName(a, b) {
  return a.vorname.localeCompare(b.vorname, 'de');
}

function activeStudents() {
  return data.students.filter((s) => !s.archiviert).sort(byFirstName);
}

function activeStudent(id) {
  return data.students.find((s) => s.id === id && !s.archiviert) || null;
}

async function persist(change) {
  if (!canSave) {
    showAlert('Deine Daten konnten beim Start nicht geladen werden. Damit nichts überschrieben wird, ist Speichern gerade gesperrt.');
    return false;
  }
  const before = structuredClone(data);
  change();
  try {
    await window.api.saveData(data);
    publishSummary();
    return true;
  } catch (error) {
    data = before;
    showAlert(`Speichern hat nicht geklappt: ${error.message}`);
    return false;
  }
}

const dialog = document.getElementById('dialog');
const dialogKicker = document.getElementById('dialog-kicker');
const dialogText = document.getElementById('dialog-text');
const dialogActions = document.getElementById('dialog-actions');
const dialogQueue = [];
let dialogOpen = false;

function openDialog(options) {
  return new Promise((resolve) => {
    dialogQueue.push({ ...options, resolve });
    if (!dialogOpen) nextDialog();
  });
}

function nextDialog() {
  const current = dialogQueue.shift();
  if (!current) {
    dialogOpen = false;
    dialog.hidden = true;
    return;
  }
  dialogOpen = true;
  const previousFocus = document.activeElement;

  const close = (value) => {
    document.removeEventListener('keydown', onKey, true);
    dialog.hidden = true;
    if (previousFocus && previousFocus.focus) previousFocus.focus();
    current.resolve(value);
    nextDialog();
  };

  const onKey = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      close(current.cancelValue);
    }
  };

  dialogKicker.textContent = current.kicker;
  dialogText.textContent = current.text;
  const buttons = current.buttons.map((b) => {
    const btn = el('button', `btn btn-small ${b.className || ''}`.trim(), b.label);
    btn.type = 'button';
    btn.addEventListener('click', () => close(b.value));
    return btn;
  });
  dialogActions.replaceChildren(...buttons);
  dialog.hidden = false;
  document.addEventListener('keydown', onKey, true);
  buttons[buttons.length - 1].focus();
}

function askConfirm(text, okLabel = 'Okay') {
  return openDialog({
    kicker: 'Bist du sicher?',
    text,
    cancelValue: false,
    buttons: [
      { label: 'Abbrechen', value: false },
      { label: okLabel, value: true, className: 'btn-danger' },
    ],
  });
}

function showAlert(text) {
  return openDialog({
    kicker: 'Hinweis',
    text,
    cancelValue: true,
    buttons: [{ label: 'Okay', value: true, className: 'btn-primary' }],
  });
}

function themeColors() {
  return {
    main: data.settings.farbeHaupt || DEFAULT_MAIN,
    second: data.settings.farbeZweit || DEFAULT_SECOND,
  };
}

function applyTheme(colors = themeColors()) {
  document.documentElement.style.setProperty('--pink', colors.main);
  document.documentElement.style.setProperty('--lime', colors.second);
}

function plattformOn() {
  return data.settings.plattform !== false;
}

function renderColorSettings() {
  const { main, second } = themeColors();
  colorMain.value = main.toLowerCase();
  colorSecond.value = second.toLowerCase();
  colorPresets.replaceChildren(...COLOR_PRESETS.map((preset) => {
    const btn = el('button', 'color-preset');
    btn.type = 'button';
    btn.title = preset.name;
    btn.setAttribute('aria-label', preset.name);
    if (preset.main.toLowerCase() === main.toLowerCase() && preset.second.toLowerCase() === second.toLowerCase()) btn.classList.add('active');
    const a = el('span');
    a.style.background = preset.main;
    const b = el('span');
    b.style.background = preset.second;
    btn.append(a, b);
    btn.addEventListener('click', () => saveColors(preset.main, preset.second));
    return btn;
  }));
}

async function saveColors(main, second) {
  const saved = await persist(() => {
    data.settings.farbeHaupt = main;
    data.settings.farbeZweit = second;
  });
  applyTheme();
  if (saved) renderColorSettings();
}

function renderPlattformSettings() {
  plattformToggle.checked = plattformOn();
  const count = activeStudents().filter((s) => s.art === 'plattform').length;
  plattformHint.hidden = plattformOn() || count === 0;
  plattformHint.textContent = `Du hast noch ${count} Plattformschüler. ${count === 1 ? 'Er bleibt' : 'Sie bleiben'} erhalten, neue kannst du aber nicht mehr anlegen.`;
}

function studentCode(student) {
  return student.region ? apiCode(student.land, student.region) : null;
}

function studentHolidays(student) {
  const code = studentCode(student);
  if (!code) return null;
  return holidays[code] || [];
}

function feiertagFor(student, datum) {
  const code = studentCode(student);
  if (!code) return null;
  return (feiertage[code] || []).find((f) => f.start <= datum && datum <= f.end) || null;
}

function feiertageOn(datum) {
  return [...new Set(activeStudents().map((s) => feiertagFor(s, datum)).filter(Boolean).map((f) => f.name))];
}

function holidayKey(holiday) {
  return `${holiday.start}_${holiday.end}`;
}

function holidayStatus(student, holiday) {
  return (student.ferien && student.ferien[holidayKey(holiday)]) || 'offen';
}

function holidayOn(student, date) {
  const key = dayKey(date);
  return (studentHolidays(student) || []).find((h) => h.start <= key && key <= h.end) || null;
}

function abwesenheiten() {
  return data.abwesenheiten || [];
}

function absenceKind(student, date) {
  const key = dayKey(date);
  const found = abwesenheiten().find((a) => a.von <= key && key <= a.bis && a.wahl && ['vertretung', 'ausfall'].includes(a.wahl[student.id]));
  return found ? found.wahl[student.id] : null;
}

function isPausedOn(student, date) {
  return Boolean(absenceKind(student, date));
}

const FERIEN_NOTES_DAYS = 42;
const ferienNoteTimers = new Map();

function ferienNoteText(student, holiday) {
  const key = holidayKey(holiday);
  const notes = student.ferienNotizen || {};
  if (typeof notes[key] === 'string') return notes[key];
  const old = student.ferien && student.ferien[key];
  if (old === 'pausiert') return 'pausiert';
  if (old === 'weiter') return 'macht weiter';
  return '';
}

function saveFerienNote(studentId, key, value) {
  clearTimeout(ferienNoteTimers.get(`${studentId}|${key}`));
  ferienNoteTimers.delete(`${studentId}|${key}`);
  return persist(() => {
    const target = data.students.find((s) => s.id === studentId);
    if (!target) return;
    target.ferienNotizen = target.ferienNotizen || {};
    target.ferienNotizen[key] = value.trim();
  });
}

function upcomingFerien() {
  const today = startOfDay(new Date());
  const todayKey = dayKey(today);
  const previewKey = dayKey(addDays(today, FERIEN_NOTES_DAYS));
  return activeStudents()
    .map((student) => {
      const holiday = (studentHolidays(student) || [])
        .filter((h) => h.end >= todayKey && h.start <= previewKey)
        .sort((a, b) => a.start.localeCompare(b.start))[0];
      return holiday ? { student, holiday } : null;
    })
    .filter(Boolean)
    .sort((a, b) => (a.student.art === b.student.art ? 0 : a.student.art === 'privat' ? -1 : 1) || byFirstName(a.student, b.student));
}

function shortRange(holiday) {
  const from = parseDay(holiday.start);
  const to = parseDay(holiday.end);
  return `${from.getDate()}.${from.getMonth() + 1}. bis ${to.getDate()}.${to.getMonth() + 1}.`;
}

function renderFerienNotes(box) {
  if (box.contains(document.activeElement)) return;
  const entries = upcomingFerien();
  box.hidden = entries.length === 0;
  if (entries.length === 0) {
    box.replaceChildren();
    return;
  }
  const names = [...new Set(entries.map((e) => e.holiday.name))];
  const title = el('h2', 'ov-title', names.length === 1 ? names[0] : 'Kommende Ferien');
  const list = el('div', 'fn-list');
  entries.forEach(({ student, holiday }) => {
    const key = holidayKey(holiday);
    const row = el('label', 'fn-row');
    const who = el('div', 'fn-who');
    const dot = el('span', 'fn-dot');
    dot.style.background = student.farbe;
    const name = el('div', 'fn-name');
    name.append(dot, student.vorname);
    who.append(name, el('div', 'fn-dates', names.length === 1 ? shortRange(holiday) : `${holiday.name} · ${shortRange(holiday)}`));
    const input = el('input', 'fn-input');
    input.type = 'text';
    input.value = ferienNoteText(student, holiday);
    input.placeholder = 'Notiz';
    input.addEventListener('input', () => {
      const timerKey = `${student.id}|${key}`;
      clearTimeout(ferienNoteTimers.get(timerKey));
      ferienNoteTimers.set(timerKey, setTimeout(() => saveFerienNote(student.id, key, input.value), 800));
    });
    input.addEventListener('change', () => saveFerienNote(student.id, key, input.value));
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') input.blur();
    });
    row.append(who, input);
    list.append(row);
  });
  box.replaceChildren(title, list);
}

function sameRegion(student) {
  const code = studentCode(student);
  return activeStudents().filter((s) => s.id !== student.id && studentCode(s) === code);
}

function lessonDays(student) {
  return student.termine.map((t) => t.tag);
}

function lastLessonBefore(student, startDate) {
  const weekdays = lessonDays(student);
  for (let i = 1; i <= 14; i++) {
    const day = addDays(startDate, -i);
    if (weekdays.includes(day.getDay())) return day;
  }
  return null;
}

function firstLessonAfter(student, endDate) {
  const weekdays = lessonDays(student);
  for (let i = 1; i <= 14; i++) {
    const day = addDays(endDate, i);
    if (weekdays.includes(day.getDay())) return day;
  }
  return null;
}

function stunden() {
  return data.stunden || [];
}

function sonderTermine() {
  return data.sonderTermine || [];
}

function nachholKorrekturen() {
  return data.nachholKorrekturen || [];
}

function rechnungen() {
  return data.rechnungen || [];
}

function cancelText(record) {
  if (record.abgesagtVon === 'nichtErschienen') return 'nicht erschienen';
  return `ausgefallen, abgesagt von ${record.abgesagtVon === 'ich' ? 'mir' : 'Schüler'}`;
}

function schulaufgaben() {
  return data.schulaufgaben || [];
}

function examDate(exam) {
  return parseDay(exam.datum);
}

function daysUntil(exam) {
  return dayDiff(startOfDay(new Date()), examDate(exam));
}

function countdownText(days) {
  if (days === 0) return 'heute';
  if (days === 1) return 'morgen';
  return `in ${days} Tagen`;
}

function upcomingExams() {
  const todayKey = dayKey(new Date());
  return schulaufgaben()
    .filter((e) => e.datum >= todayKey && activeStudent(e.studentId))
    .sort((a, b) => a.datum.localeCompare(b.datum));
}

function pastExams() {
  const todayKey = dayKey(new Date());
  return schulaufgaben()
    .filter((e) => e.datum < todayKey && data.students.some((s) => s.id === e.studentId))
    .sort((a, b) => b.datum.localeCompare(a.datum));
}

function gradeHint(student) {
  if (!student) return '';
  if (student.land === 'CH') return 'Schweiz: 6 ist die beste Note, 1 die schlechteste.';
  if (student.land === 'AT') return 'Österreich: 1 ist die beste Note, 5 die schlechteste.';
  return 'Deutschland: 1 ist die beste Note, 6 die schlechteste. In der Oberstufe kannst du auch Punkte eintragen.';
}

function examLabel(exam) {
  const date = examDate(exam);
  return `${exam.art} am ${date.getDate()}.${date.getMonth() + 1}.`;
}

function findRecord(studentId, datum, zeit) {
  return stunden().find((r) => r.studentId === studentId && r.datum === datum && r.zeit === zeit) || null;
}

function movedTo(studentId, datum, zeit) {
  return sonderTermine().find((s) => s.studentId === studentId && s.ersetzt && s.ersetzt.datum === datum && s.ersetzt.zeit === zeit) || null;
}

function sonderAt(studentId, datum, zeit) {
  return sonderTermine().find((s) => s.studentId === studentId && s.datum === datum && s.zeit === zeit) || null;
}

function isNachholSonder(sonder) {
  if (sonder.ersetzt) return false;
  const student = data.students.find((s) => s.id === sonder.studentId);
  return Boolean(sonder.nachholung) || Boolean(student && student.art === 'plattform');
}

function sonderNote(sonder) {
  if (sonder.ersetzt) return `Ersatz für ${DAYS[parseDay(sonder.ersetzt.datum).getDay()]}`;
  return isNachholSonder(sonder) ? 'Nachholstunde' : 'Zusatzstunde';
}

function nachholNumber(stand) {
  return stand < 0 ? `−${Math.abs(stand)}` : String(stand);
}

function nachholLabel(stand) {
  if (stand < 0) return Math.abs(stand) === 1 ? 'Stunde im Voraus, einmal aussetzen' : `Stunden im Voraus, ${Math.abs(stand)}× aussetzen`;
  return stand === 1 ? 'Stunde nachzuholen' : 'Stunden nachzuholen';
}

function occurrencesOn(date) {
  const weekday = date.getDay();
  const datum = dayKey(date);
  const result = [];

  if (weekday >= 1 && weekday <= 5) {
    activeStudents().forEach((student) => {
      if (isPausedOn(student, date)) return;
      student.termine
        .filter((t) => t.tag === weekday && !movedTo(student.id, datum, t.zeit))
        .forEach((t) => result.push({ student, date, datum, zeit: t.zeit, start: toMinutes(t.zeit), dauer: student.dauer, sonder: null }));
    });
  }

  sonderTermine()
    .filter((s) => s.datum === datum)
    .forEach((s) => {
      const student = activeStudent(s.studentId);
      if (student) result.push({ student, date, datum, zeit: s.zeit, start: toMinutes(s.zeit), dauer: s.dauer, sonder: s });
    });

  return result;
}

function isLastInMonth(student, date) {
  for (let day = addDays(date, 1); day.getMonth() === date.getMonth(); day = addDays(day, 1)) {
    if (occurrencesOn(day).some((o) => o.student.id === student.id)) return false;
  }
  return true;
}

function pendingLessons() {
  const today = startOfDay(new Date());
  const todayKey = dayKey(today);
  const firstDay = data.stundenAb ? parseDay(data.stundenAb) : today;
  const lookback = addDays(today, -LOOKBACK_DAYS);
  const start = firstDay > lookback ? firstDay : lookback;
  const result = [];

  for (let day = start; day <= today; day = addDays(day, 1)) {
    occurrencesOn(day)
      .filter((o) => o.student.art === 'privat')
      .forEach((o) => {
        if (findRecord(o.student.id, o.datum, o.zeit)) return;
        if (o.datum === todayKey && nowMinutes() < o.start + o.dauer) return;
        result.push(o);
      });
  }

  return result.sort((a, b) => a.datum.localeCompare(b.datum) || a.start - b.start);
}

function nachholEvents(student) {
  if (student.art !== 'plattform') return [];
  const events = [];
  const today = startOfDay(new Date());
  const createdKey = student.angelegt ? dayKey(new Date(student.angelegt)) : '0000-00-00';

  stunden()
    .filter((r) => r.studentId === student.id && r.status === 'ausgefallen' && r.abgesagtVon !== 'nichtErschienen' && r.datum >= createdKey)
    .forEach((r) => {
      const sonder = sonderAt(student.id, r.datum, r.zeit);
      if (!sonder) events.push({ datum: r.datum, delta: 1, text: cancelText(r) });
      else if (sonder.ersetzt) events.push({ datum: r.datum, delta: 1, text: `Ersatztermin ${cancelText(r)}` });
    });

  sonderTermine()
    .filter((s) => s.studentId === student.id && !s.ersetzt && s.datum >= createdKey)
    .forEach((s) => {
      const record = findRecord(student.id, s.datum, s.zeit);
      const cancelled = Boolean(record) && record.status === 'ausgefallen';
      if (!cancelled && lessonIsOver(s.datum, s.zeit, s.dauer)) events.push({ datum: s.datum, delta: -1, text: 'Nachholstunde gemacht' });
    });

  const startKeys = [createdKey, data.stundenAb || dayKey(today)].sort();
  const first = parseDay(startKeys[1]);
  for (let day = first; day <= today; day = addDays(day, 1)) {
    if (absenceKind(student, day) !== 'ausfall') continue;
    const datum = dayKey(day);
    student.termine
      .filter((t) => t.tag === day.getDay() && !movedTo(student.id, datum, t.zeit) && !findRecord(student.id, datum, t.zeit))
      .forEach(() => events.push({ datum, delta: 1, text: 'fällt aus, ich war abwesend' }));
  }

  nachholKorrekturen()
    .filter((k) => k.studentId === student.id)
    .forEach((k) => events.push({ datum: k.datum, delta: k.delta, text: 'Korrektur von Hand' }));

  return events.sort((a, b) => b.datum.localeCompare(a.datum));
}

function regStart(student, range) {
  const today = startOfDay(new Date());
  let from;
  if (range === 'jahr') from = schoolYearStart(today);
  else if (range === 'monat') from = new Date(today.getFullYear(), today.getMonth(), 1);
  else from = new Date(today.getFullYear(), today.getMonth() - 3, today.getDate());
  const keys = [
    dayKey(from),
    data.stundenAb || dayKey(today),
    student.angelegt ? dayKey(new Date(student.angelegt)) : '0000-00-00',
  ].sort();
  return parseDay(keys[2]);
}

function lessonLog(student, range) {
  const today = startOfDay(new Date());
  const log = [];

  for (let day = regStart(student, range); day <= today; day = addDays(day, 1)) {
    const datum = dayKey(day);
    const items = [];
    if (day.getDay() >= 1 && day.getDay() <= 5) {
      const paused = isPausedOn(student, day);
      student.termine
        .filter((t) => t.tag === day.getDay() && !movedTo(student.id, datum, t.zeit))
        .forEach((t) => items.push({ zeit: t.zeit, dauer: student.dauer, paused }));
    }
    sonderTermine()
      .filter((s) => s.studentId === student.id && s.datum === datum)
      .forEach((s) => items.push({ zeit: s.zeit, dauer: s.dauer, paused: false }));

    items
      .sort((a, b) => a.zeit.localeCompare(b.zeit))
      .forEach((item) => {
        if (!lessonIsOver(datum, item.zeit, item.dauer)) return;
        let kind;
        if (item.paused) {
          kind = 'ferien';
        } else {
          const record = findRecord(student.id, datum, item.zeit);
          if (record && record.status === 'stattgefunden') kind = 'da';
          else if (record) kind = record.abgesagtVon === 'ich' ? null : 'weg';
          else kind = student.art === 'plattform' ? 'da' : 'offen';
        }
        if (kind) log.push({ date: day, zeit: item.zeit, kind });
      });
  }

  return log;
}

function regularity(student, range) {
  const log = lessonLog(student, range);
  const count = (kind) => log.filter((e) => e.kind === kind).length;
  const da = count('da');
  const weg = count('weg');
  const ferien = count('ferien');
  return {
    log,
    ohne: da + weg > 0 ? Math.round((da / (da + weg)) * 100) : null,
    mit: da + weg + ferien > 0 ? Math.round((da / (da + weg + ferien)) * 100) : null,
  };
}

function nachholStand(student) {
  return (student.nachholStart || 0) + nachholEvents(student).reduce((sum, e) => sum + e.delta, 0);
}

async function changeLessonLength(record, minutes) {
  if (!minutes || minutes === record.dauer) return false;
  const rate = record.preis && record.dauer ? (record.preis * 60) / record.dauer : rateFor(data.students.find((st) => st.id === record.studentId));
  const saved = await persist(() => {
    const target = stunden().find((r) => r.id === record.id);
    if (!target) return;
    target.dauer = minutes;
    const student = data.students.find((st) => st.id === target.studentId);
    if (target.art === 'privat' || (student && student.art === 'privat')) target.preis = priceFor(minutes, rate);
  });
  if (!saved) return false;
  const invoice = rechnungen().find((r) => r.studentId === record.studentId && r.monat === record.datum.slice(0, 7));
  if (invoice && invoice.text) {
    showAlert('Die Stunde ist geändert. Den Rechnungstext für diesen Monat hattest du aber von Hand bearbeitet. Unter Rechnungen kannst du mit „Text neu erstellen“ den neuen Betrag übernehmen.');
  }
  return true;
}

function lengthSelect(record, onChange) {
  const select = el('select', 'length-select');
  const options = [...new Set([...DURATIONS, record.dauer])].sort((a, b) => a - b);
  options.forEach((m) => {
    const option = new Option(`${m} Min`, String(m));
    option.selected = m === record.dauer;
    select.append(option);
  });
  select.title = 'Länge der Stunde ändern';
  select.addEventListener('change', async () => {
    const changed = await changeLessonLength(record, Number(select.value));
    if (changed && onChange) onChange();
  });
  return select;
}

function lessonPrice(art, values, student) {
  if (art !== 'privat') return 0;
  if (values.status === 'stattgefunden') return studentPrice(student, values.dauer);
  if (values.abgesagtVon === 'nichtErschienen') return studentPrice(student, values.dauer) / 2;
  return 0;
}

function saveLesson(occ, values) {
  return persist(() => writeLessonRecord(occ, values));
}

function writeLessonRecord(occ, values) {
  const art = occ.student.art;
  data.stunden = stunden().filter((r) => !(r.studentId === occ.student.id && r.datum === occ.datum && r.zeit === occ.zeit));
  data.stunden.push({
    id: crypto.randomUUID(),
    studentId: occ.student.id,
    datum: occ.datum,
    zeit: occ.zeit,
    art,
    status: values.status,
    dauer: values.dauer,
    preis: lessonPrice(art, values, occ.student),
    thema: values.thema || '',
    hausaufgaben: values.hausaufgaben !== false,
    letzteImMonat: Boolean(values.letzteImMonat),
    abgesagtVon: values.abgesagtVon || null,
    sonderId: occ.sonder ? occ.sonder.id : null,
    erfasst: new Date().toISOString(),
  });
}

function notizen() {
  return data.notizen || [];
}

function lessonKey(studentId, datum, zeit) {
  return `${studentId}|${datum}|${zeit}`;
}

function findNotiz(studentId, datum, zeit) {
  return notizen().find((n) => n.studentId === studentId && n.datum === datum && n.zeit === zeit) || null;
}

function writeNotiz(studentId, datum, zeit, text) {
  data.notizen = notizen().filter((n) => !(n.studentId === studentId && n.datum === datum && n.zeit === zeit));
  if (text) data.notizen.push({ id: crypto.randomUUID(), studentId, datum, zeit, text });
}

function saveNotiz(studentId, datum, zeit, text) {
  return persist(() => writeNotiz(studentId, datum, zeit, text));
}

function heldOrOpen(occ) {
  const record = findRecord(occ.student.id, occ.datum, occ.zeit);
  return !record || record.status === 'stattgefunden';
}

function previousLesson(student, date, start) {
  for (let i = 0; i <= 28; i++) {
    const day = addDays(startOfDay(date), -i);
    const found = occurrencesOn(day)
      .filter((o) => o.student.id === student.id && (i > 0 || o.start < start) && heldOrOpen(o))
      .sort((a, b) => b.start - a.start)[0];
    if (found) return found;
  }
  return null;
}

function homeworkGiven(occ) {
  if (occ.student.art === 'plattform') return true;
  const record = findRecord(occ.student.id, occ.datum, occ.zeit);
  return !record || record.hausaufgaben !== false;
}

function lessonCarry(occ) {
  const prev = previousLesson(occ.student, occ.date, occ.start);
  const note = prev ? findNotiz(prev.student.id, prev.datum, prev.zeit) : null;
  const key = lessonKey(occ.student.id, occ.datum, occ.zeit);
  const due = Boolean(occ.student.hausaufgaben && prev && homeworkGiven(prev));
  return {
    key,
    notiz: note ? note.text : '',
    ha: due ? (data.haKontrolliert || []).includes(key) : null,
  };
}

async function toggleHomework(key) {
  const saved = await persist(() => {
    const list = data.haKontrolliert || [];
    data.haKontrolliert = list.includes(key) ? list.filter((k) => k !== key) : [...list, key];
  });
  if (saved) renderOverview();
}

const notified = new Set();

function checkHomeworkReminders() {
  if (!window.api.notify) return;
  const today = startOfDay(new Date());
  const now = nowMinutes();
  occurrencesOn(today).forEach((o) => {
    if (!o.student.hausaufgaben) return;
    const end = o.start + o.dauer;
    const key = lessonKey(o.student.id, o.datum, o.zeit);
    if (notified.has(key) || now < end - 10 || now >= end) return;
    const record = findRecord(o.student.id, o.datum, o.zeit);
    if (record && record.status === 'ausgefallen') return;
    notified.add(key);
    window.api.notify(`${o.student.vorname}: Hausaufgaben aufgeben`, `Die Stunde endet um ${formatTime(end)} Uhr.`);
  });
}

function resetLesson(occ) {
  return persist(() => {
    data.stunden = stunden().filter((r) => !(r.studentId === occ.student.id && r.datum === occ.datum && r.zeit === occ.zeit));
  });
}

function addSonder(sonder) {
  return persist(() => {
    data.sonderTermine = [...sonderTermine(), { id: crypto.randomUUID(), ...sonder }];
  });
}

function deleteSonder(sonder) {
  return persist(() => {
    data.sonderTermine = sonderTermine().filter((s) => s.id !== sonder.id);
    data.stunden = stunden().filter((r) => !(r.studentId === sonder.studentId && r.datum === sonder.datum && r.zeit === sonder.zeit));
  });
}

function isBillable(record) {
  if (record.art !== 'privat') return false;
  return record.status === 'stattgefunden' || record.abgesagtVon === 'nichtErschienen';
}

function toCents(value) {
  return Math.round(value * 100);
}

function centsText(cents) {
  return cents % 100 === 0 ? `${cents / 100}€` : `${(cents / 100).toFixed(2).replace('.', ',')}€`;
}

function monthKey(date) {
  return dayKey(date).slice(0, 7);
}

function monthDate(monat) {
  const [year, month] = monat.split('-').map(Number);
  return new Date(year, month - 1, 1);
}

function monthLabel(monat) {
  const date = monthDate(monat);
  return `${monthName(date)} ${date.getFullYear()}`;
}

function invoiceKey(studentId, monat) {
  return `${studentId}|${monat}`;
}

function savedInvoice(studentId, monat) {
  return rechnungen().find((r) => r.studentId === studentId && r.monat === monat) || null;
}

function allInvoices() {
  const groups = new Map();
  stunden().filter(isBillable).forEach((record) => {
    const student = data.students.find((s) => s.id === record.studentId);
    if (!student) return;
    const monat = record.datum.slice(0, 7);
    const key = invoiceKey(student.id, monat);
    if (!groups.has(key)) groups.set(key, { key, student, monat, records: [] });
    groups.get(key).records.push(record);
  });

  const currentMonth = monthKey(new Date());
  const pending = pendingLessons();

  return [...groups.values()].map((inv) => {
    inv.records.sort((a, b) => a.datum.localeCompare(b.datum) || a.zeit.localeCompare(b.zeit));
    inv.cents = inv.records.reduce((sum, r) => sum + toCents(r.preis), 0);
    inv.saved = savedInvoice(inv.student.id, inv.monat);
    inv.status = inv.saved ? inv.saved.status : 'offen';
    inv.edited = Boolean(inv.saved) && typeof inv.saved.text === 'string';
    inv.unconfirmed = pending.filter((o) => o.student.id === inv.student.id && o.datum.startsWith(inv.monat)).length;
    const markedLast = stunden().some((r) => r.studentId === inv.student.id && r.datum.startsWith(inv.monat) && r.letzteImMonat);
    inv.ready = markedLast || inv.monat < currentMonth;
    return inv;
  }).sort((a, b) => b.monat.localeCompare(a.monat) || byFirstName(a.student, b.student));
}

function invoiceLine(record) {
  const date = parseDay(record.datum);
  const day = `${String(date.getDate()).padStart(2, '0')}.${String(date.getMonth() + 1).padStart(2, '0')}`;
  const end = toTimeString(toMinutes(record.zeit) + record.dauer);
  const note = record.status === 'stattgefunden' ? (record.thema ? `(${record.thema})` : '') : '(nicht erschienen)';
  return ['•', day, `${record.zeit}-${end} Uhr`, note, centsText(toCents(record.preis))].filter(Boolean).join(' ');
}

function autoInvoiceText(inv) {
  return [
    `${inv.student.vorname} ${monthName(monthDate(inv.monat))}:`,
    ...inv.records.map(invoiceLine),
    `= ${centsText(inv.cents)}`,
  ].join('\n');
}

function invoiceText(inv) {
  return inv.edited ? inv.saved.text : autoInvoiceText(inv);
}

function updateInvoice(inv, change) {
  return persist(() => {
    data.rechnungen = rechnungen();
    let target = data.rechnungen.find((r) => r.studentId === inv.student.id && r.monat === inv.monat);
    if (!target) {
      target = { id: crypto.randomUUID(), studentId: inv.student.id, monat: inv.monat, status: 'offen', text: null };
      data.rechnungen.push(target);
    }
    change(target);
  });
}

function setInvoiceStatus(inv, status) {
  return updateInvoice(inv, (target) => {
    target.status = status;
    const now = new Date().toISOString();
    if (status === 'offen') {
      target.verschicktAm = null;
      target.bezahltAm = null;
    }
    if (status === 'verschickt') {
      target.verschicktAm = target.verschicktAm || now;
      target.bezahltAm = null;
    }
    if (status === 'bezahlt') {
      target.verschicktAm = target.verschicktAm || now;
      target.bezahltAm = now;
    }
  });
}

function invoiceEditor(inv, statuses, refresh) {
  const box = el('div', 'invoice-editor');

  const area = el('textarea', 'invoice-text');
  area.value = invoiceText(inv);
  area.rows = inv.records.length + 3;
  area.spellcheck = false;
  area.addEventListener('change', async () => {
    const value = area.value;
    await updateInvoice(inv, (target) => {
      target.text = value === autoInvoiceText(inv) ? null : value;
    });
  });

  const actions = el('div', 'todo-actions');

  const copy = el('button', 'btn btn-small btn-primary', 'Kopieren');
  let timer = null;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(area.value);
      copy.textContent = 'Kopiert!';
    } catch (error) {
      copy.textContent = 'Hat nicht geklappt';
    }
    clearTimeout(timer);
    timer = setTimeout(() => {
      copy.textContent = 'Kopieren';
    }, 2000);
  });
  actions.append(copy);

  statuses.forEach(([status, label]) => {
    const btn = el('button', 'btn btn-small', label);
    if (inv.status === status) btn.classList.add('chosen');
    btn.addEventListener('click', async () => {
      if (await setInvoiceStatus(inv, status)) refresh();
    });
    actions.append(btn);
  });

  if (inv.edited) {
    const reset = el('button', 'btn btn-small', 'Text neu erstellen');
    reset.addEventListener('click', async () => {
      const saved = await updateInvoice(inv, (target) => {
        target.text = null;
      });
      if (saved) refresh();
    });
    actions.append(reset);
  }

  box.append(area, actions);
  if (inv.edited) box.append(el('div', 'hand invoice-note', 'Text von Hand geändert'));
  if (inv.unconfirmed > 0) {
    box.append(el('div', 'hand invoice-note', `${inv.unconfirmed === 1 ? 'Eine Stunde ist' : `${inv.unconfirmed} Stunden sind`} noch nicht bestätigt`));
  }
  return box;
}

function invoiceCard(inv) {
  const card = el('article', 'todo-card');
  const kicker = el('div', 'eyebrow todo-kicker', 'Rechnung · Bereit zum Verschicken');
  const heading = el('div', 'todo-title', `${fullName(inv.student)} `);
  heading.append(el('em', null, monthLabel(inv.monat)));
  const count = inv.records.length;
  const meta = el('div', 'student-meta', `${count} ${count === 1 ? 'Stunde' : 'Stunden'} · ${formatEuro(inv.cents / 100)}${inv.student.rechnungAn ? ` · an ${inv.student.rechnungAn}` : ''}`);
  card.append(kicker, heading, meta, invoiceEditor(inv, [['verschickt', 'Verschickt'], ['bezahlt', 'Schon bezahlt']], renderOverview));
  return card;
}

function pauseNote() {
  return null;
}

function pauseNoteOld(student) {
  const list = studentHolidays(student);
  if (!list) return null;
  const today = startOfDay(new Date());
  const todayKey = dayKey(today);
  const previewKey = dayKey(addDays(today, PAUSE_PREVIEW_DAYS));

  const paused = list
    .filter((h) => holidayStatus(student, h) === 'pausiert' && h.end >= todayKey && h.start <= previewKey)
    .sort((a, b) => a.start.localeCompare(b.start))[0];
  if (!paused) return null;

  if (paused.start <= todayKey) return `pausiert bis ${longDate(parseDay(paused.end))}`;
  return `pausiert ab ${longDate(parseDay(paused.start))}`;
}

function setHolidayStatus(ids, key, status) {
  return persist(() => {
    ids.forEach((id) => {
      const target = data.students.find((s) => s.id === id);
      target.ferien = target.ferien || {};
      if (status) target.ferien[key] = status;
      else delete target.ferien[key];
    });
  });
}

async function refreshHolidays() {
  const codes = [...new Set(activeStudents().map(studentCode).filter(Boolean))];
  if (codes.length === 0) return;
  try {
    const result = await window.api.loadHolidays(codes);
    holidays = result.holidays;
    feiertage = result.feiertage || {};
    holidayFailed = result.failed;
  } catch (error) {
    holidayFailed = codes;
  }
  if (currentPage === 'holidays') renderHolidays();
  if (currentPage === 'overview') renderOverview();
  if (currentPage === 'students') renderStudents();
  if (currentPage === 'student-form' && editingId) {
    const current = data.students.find((st) => st.id === editingId);
    if (current) renderStudentProfile(current);
  }
  if (currentPage === 'schedule') renderSchedule();
  publishSummary();
}

function setActiveNav(activeItem) {
  navItems.forEach((item) => item.classList.toggle('active', item === activeItem));
}

function showPage(id) {
  currentPage = id;
  pages.forEach((page) => {
    page.hidden = page.id !== `page-${id}`;
  });
  newStudentBtn.hidden = ['student-form', 'settings', 'holidays', 'schedule', 'invoices', 'exams', 'tasks'].includes(id);
}

function openOverview() {
  const now = new Date();
  eyebrow.textContent = `${greeting(now.getHours())}, Darleen`;
  title.innerHTML = `${weekdayName(now)}, <em>${now.getDate()}.</em> ${monthName(now)}`;
  showPage('overview');
  renderOverview();
}

function openPlaceholder(name) {
  eyebrow.textContent = 'Nachhilfe';
  title.innerHTML = `${name}<em>.</em>`;
  placeholderText.textContent = `Hier kommt bald die Seite ${name} hin.`;
  showPage('placeholder');
}

function openStudents() {
  eyebrow.textContent = 'Deine Schüler';
  title.innerHTML = 'Schüler<em>.</em>';
  renderStudents();
  showPage('students');
}

function openSchedule() {
  title.innerHTML = 'Stundenplan<em>.</em>';
  editingBlocks = false;
  extraOpen = false;
  selectedLesson = null;
  moving = false;
  showPage('schedule');
  renderSchedule();
}

function openTasks() {
  eyebrow.textContent = 'Material';
  title.innerHTML = 'Aufgaben<em>.</em>';
  showPage('tasks');
  renderTasks();
}

function openExams() {
  eyebrow.textContent = 'Mathe';
  title.innerHTML = 'Schulaufgaben<em>.</em>';
  setActiveNav(examsNav);
  showPage('exams');
  renderExams();
}

function openInvoices() {
  eyebrow.textContent = 'Privatschüler';
  title.innerHTML = 'Rechnungen<em>.</em>';
  showPage('invoices');
  renderInvoices();
}

function openArchive() {
  eyebrow.textContent = 'Ehemalige Schüler';
  title.innerHTML = 'Archiv<em>.</em>';
  renderArchive();
  showPage('archive');
}

function openHolidays() {
  eyebrow.textContent = `Schuljahr ${schoolYearLabel(schoolYear())}`;
  title.innerHTML = 'Ferien<em>.</em>';
  showPage('holidays');
  renderHolidays();
}

async function openSettings() {
  eyebrow.textContent = 'Deine App';
  title.innerHTML = 'Einstellungen<em>.</em>';
  settingsForm.elements.hourlyRate.value = data.settings.hourlyRate;
  settingsForm.elements.plattformSatz.value = plattformSatz();
  updateRatePreview();
  settingsSaved.hidden = true;
  showPage('settings');
  try {
    autostartToggle.checked = await window.api.getAutostart();
  } catch (error) {
    autostartToggle.disabled = true;
  }
  renderColorSettings();
  renderPlattformSettings();
  renderBackupInfo();
}

function shortFolder(folder) {
  const icloud = folder.indexOf('com~apple~CloudDocs');
  if (icloud >= 0) return `iCloud Drive${folder.slice(icloud + 'com~apple~CloudDocs'.length)}`;
  return folder.replace(/^\/Users\/[^/]+/, '~');
}

async function renderBackupInfo(info = null) {
  try {
    const current = info || await window.api.backupInfo();
    if (current.last) {
      const date = new Date(current.last);
      const time = date.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
      backupStatus.textContent = `Letzte Sicherung: ${longDate(date)} um ${time} Uhr`;
    } else {
      backupStatus.textContent = 'Noch keine Sicherung vorhanden.';
    }
    backupFolderText.textContent = `${shortFolder(current.folder)} · ${current.count} ${current.count === 1 ? 'Datei' : 'Dateien'}`;
  } catch (error) {
    backupStatus.textContent = 'Die Sicherung konnte nicht gelesen werden.';
    backupFolderText.textContent = error.message;
  }
}

function showStudentTab(tab) {
  studentTab = tab;
  studentTabButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.tab === tab));
  studentPanels.forEach((panel) => {
    panel.hidden = panel.dataset.panel !== tab;
  });
  if (tab === 'notes') fitNotes();
}

function birthdayInfo(student) {
  if (!student.geburtstag) return null;
  const today = startOfDay(new Date());
  const born = parseDay(student.geburtstag);
  let next = new Date(today.getFullYear(), born.getMonth(), born.getDate());
  if (next < today) next = new Date(today.getFullYear() + 1, born.getMonth(), born.getDate());
  const age = next.getFullYear() - born.getFullYear() - (dayDiff(today, next) === 0 ? 0 : 1);
  return { born, next, days: dayDiff(today, next), age, nextAge: next.getFullYear() - born.getFullYear() };
}

function fact(label, value) {
  return [el('dt', null, label), el('dd', null, value)];
}

function renderStudentProfile(student) {
  const isPlattform = student.art === 'plattform';
  const birthday = birthdayInfo(student);
  const upcoming = upcomingExams().filter((e) => e.studentId === student.id);

  const tags = [el('span', isPlattform ? 'tag tag-plattform' : 'tag', isPlattform ? 'Plattform' : 'Privat')];
  if (birthday && birthday.days <= 14) {
    tags.push(el('span', 'tag tag-accent', birthday.days === 0 ? `Hat heute Geburtstag, ${birthday.nextAge}!` : `Geburtstag ${countdownText(birthday.days)}`));
  }
  if (upcoming[0] && daysUntil(upcoming[0]) <= 14) {
    examTagTexts(upcoming[0]).forEach((text) => tags.push(el('span', 'tag tag-accent', text)));
  }
  const pause = pauseNote(student);
  if (pause) tags.push(el('span', 'tag', pause));
  if (student.hausaufgaben) tags.push(el('span', 'tag tag-ha', 'Hausaufgaben'));
  studentTags.replaceChildren(...tags);

  const facts = [];
  facts.push(...fact('Schule', [student.klasse ? `Klasse ${student.klasse}` : null, student.schulform].filter(Boolean).join(' · ')));
  facts.push(...fact(LAENDER[student.land].regionLabel, regionName(student)));
  if (birthday) {
    const d = birthday.born;
    facts.push(...fact('Geburtstag', `${d.getDate()}. ${monthName(d)} ${d.getFullYear()} · ${birthday.age} Jahre`));
  }
  facts.push(...fact('Termine', student.termine.length > 0 ? student.termine.map((t) => `${DAYS[t.tag]} ${t.zeit}`).join(' · ') : 'keine festen Termine'));
  if (isPlattform) {
    facts.push(...fact('Unterricht', `Plattform · ${student.dauer} Min`));
    facts.push(...fact('Nachholen', `${nachholNumber(nachholStand(student))} · ${nachholLabel(nachholStand(student))}`));
  } else {
    facts.push(...fact('Unterricht', `${student.dauer} Min · ${formatEuro(studentPrice(student, student.dauer))}${student.stundensatz ? ' · eigener Preis' : ''}`));
    if (student.rechnungAn) facts.push(...fact('Rechnung an', student.rechnungAn));
  }
  if (student.angelegt) facts.push(...fact('Dabei seit', formatDate(student.angelegt)));
  profileFacts.replaceChildren(...facts);

  const notesText = document.getElementById('profile-notes-text');
  notesText.textContent = student.notiz || 'Noch keine Notizen.';
  notesText.classList.toggle('empty-note', !student.notiz);
  document.getElementById('profile-notes-date').textContent = student.notizGeaendert ? `geändert am ${formatDate(student.notizGeaendert)}` : '';
  document.getElementById('profile-notes-link').textContent = student.notiz ? 'Notizen bearbeiten →' : 'Notiz schreiben →';
  profileNotes.value = student.notiz || '';
  fitNotes();
  profileNotesMeta.textContent = student.notizGeaendert ? `zuletzt geändert am ${formatDate(student.notizGeaendert)}` : '';

  const past = pastExams().filter((e) => e.studentId === student.id);
  const examItems = [...upcoming, ...past.slice(0, Math.max(1, 4 - upcoming.length))].slice(0, 4);
  profileExams.replaceChildren(...(examItems.length === 0
    ? [el('div', 'history-empty', 'Noch keine Schulaufgaben eingetragen.')]
    : examItems.map((e) => examRow(e, false))));

  profileNachholCard.hidden = !isPlattform;
  profileLessonsCard.hidden = isPlattform;
  tabNachhol.hidden = !isPlattform;

  if (isPlattform) {
    const stand = nachholStand(student);
    const count = el('div', 'nachhol-count', nachholNumber(stand));
    count.append(el('small', null, nachholLabel(stand)));
    const events = nachholEvents(student).slice(0, 3).map((event) => {
      const row = el('div', 'nachhol-row');
      row.append(
        el('span', `nachhol-delta ${event.delta > 0 ? 'plus' : 'minus'}`, `${event.delta > 0 ? '+' : '−'}${Math.abs(event.delta)}`),
        el('span', 'history-date', shortDate(parseDay(event.datum))),
        el('span', null, event.text),
      );
      return row;
    });
    profileNachhol.replaceChildren(count, ...events);
  } else {
    const records = stunden()
      .filter((r) => r.studentId === student.id)
      .sort((a, b) => b.datum.localeCompare(a.datum) || b.zeit.localeCompare(a.zeit));
    profileLessons.replaceChildren(...(records.length === 0
      ? [el('div', 'history-empty', 'Noch keine Stunden erfasst.')]
      : records.slice(0, 5).map((r) => {
        const row = el('div', 'profile-lesson');
        let text = [`${r.dauer} Min`, r.thema].filter(Boolean).join(' · ');
        if (r.status === 'ausgefallen') text = cancelText(r);
        row.append(
          el('span', 'history-date', shortDate(parseDay(r.datum)).replace(/ \d{4}$/, '')),
          el('span', r.status === 'ausgefallen' ? 'profile-lesson-text cancelled' : 'profile-lesson-text', text),
          el('span', 'history-price', r.preis ? formatEuro(r.preis) : ''),
        );
        return row;
      })));
    const month = monthKey(new Date());
    const cents = records.filter((r) => r.datum.startsWith(month) && isBillable(r)).reduce((sum, r) => sum + toCents(r.preis), 0);
    profileMonth.textContent = `${monthName(new Date())} · ${formatEuro(cents / 100)}`;
  }

  tabCountExams.hidden = upcoming.length === 0;
  tabCountExams.textContent = String(upcoming.length);
  const stand = isPlattform ? nachholStand(student) : 0;
  tabCountNachhol.hidden = stand === 0;
  tabCountNachhol.textContent = nachholNumber(stand);

  renderRegularity(student);
  renderHistory(student);
  renderStudentExams(student);
  if (isPlattform) renderNachhol(student);
}

function openForm(student = null, tab = 'overview') {
  editingId = student ? student.id : null;
  resetForm();
  archiveBtn.hidden = !student;
  studentTabsBar.hidden = !student;
  studentTags.hidden = !student;
  if (student && student.art === 'plattform') artField.hidden = false;
  if (student) {
    fillForm(student);
    renderStudentProfile(student);
    eyebrow.textContent = 'Schüler';
    title.replaceChildren(`${student.vorname} `, el('em', null, student.nachname || ''));
    showStudentTab(tab);
  } else {
    eyebrow.textContent = 'Schüler anlegen';
    title.innerHTML = 'Neuer <em>Schüler.</em>';
    showStudentTab('edit');
  }
  setActiveNav(studentsNav);
  showPage('student-form');
}

function hasLessonIn(student, holiday) {
  const weekdays = lessonDays(student);
  if (weekdays.length === 0) return false;
  const end = parseDay(holiday.end);
  for (let day = parseDay(holiday.start); day <= end; day = addDays(day, 1)) {
    if (weekdays.includes(day.getDay())) return true;
  }
  return false;
}

function holidayTodos() {
  return [];
}

function holidayTodosOld() {
  const today = startOfDay(new Date());
  const todayKey = dayKey(today);
  const groups = new Map();

  activeStudents().forEach((student) => {
    const list = studentHolidays(student);
    if (!list) return;

    list.forEach((holiday) => {
      if (holiday.end < todayKey) return;
      if (holidayStatus(student, holiday) !== 'offen') return;
      if (!hasLessonIn(student, holiday)) return;

      const from = parseDay(holiday.start);
      const lastLesson = lastLessonBefore(student, from);
      const askFrom = lastLesson || addDays(from, -7);
      if (today < askFrom) return;

      const groupKey = `${studentCode(student)}|${holidayKey(holiday)}`;
      if (!groups.has(groupKey)) {
        groups.set(groupKey, { holiday, region: regionName(student), entries: [] });
      }
      groups.get(groupKey).entries.push({ student, lastLesson });
    });
  });

  return [...groups.values()].sort((a, b) => a.holiday.start.localeCompare(b.holiday.start));
}

function summerEnd(student, year) {
  const list = studentHolidays(student);
  if (!list) return null;
  const summer = list.find((h) => h.name.includes('Sommer') && h.end >= `${year}-07-01` && h.end <= `${year}-10-31`);
  return summer ? parseDay(summer.end) : null;
}

function classTodos() {
  const today = startOfDay(new Date());
  const year = schoolYear(today);

  return activeStudents().filter((student) => {
    if (student.schuljahrGeprueft >= year) return false;
    const end = summerEnd(student, year) || new Date(year, 7, 31);
    const askFrom = firstLessonAfter(student, end) || addDays(end, 1);
    return today >= askFrom;
  });
}

function lessonHint(lastLesson) {
  if (!lastLesson) return 'kein Termin vorher';
  const diff = dayDiff(startOfDay(new Date()), lastLesson);
  if (diff === 0) return 'heute letzte Stunde';
  if (diff < 0) return `letzte Stunde war am ${weekdayName(lastLesson)}`;
  return `letzte Stunde am ${weekdayName(lastLesson)}`;
}

function statusButtons(ids, key) {
  const actions = el('div', 'todo-actions');
  [['weiter', 'Macht weiter'], ['pausiert', 'Pausiert']].forEach(([status, label]) => {
    const btn = el('button', 'btn btn-small', label);
    btn.addEventListener('click', async () => {
      const saved = await setHolidayStatus(ids, key, status);
      if (saved) renderOverview();
    });
    actions.append(btn);
  });
  return actions;
}

function todoCard(group) {
  const { holiday, region, entries } = group;
  const key = holidayKey(holiday);
  const card = el('article', 'todo-card');

  const kicker = el('div', 'eyebrow todo-kicker', 'Ferien · Wie geht es weiter?');
  const heading = el('div', 'todo-title', `${holiday.name} `);
  heading.append(el('em', null, region));
  const dates = el('div', 'student-meta', `${longDate(parseDay(holiday.start))} bis ${longDate(parseDay(holiday.end))}`);

  const rows = el('div', 'todo-rows');
  entries.forEach(({ student, lastLesson }) => {
    const row = el('div', 'todo-row');
    const name = el('div', 'todo-name', fullName(student));
    name.append(el('small', null, lessonHint(lastLesson)));
    row.append(name, statusButtons([student.id], key));
    rows.append(row);
  });

  if (entries.length > 1) {
    const row = el('div', 'todo-row');
    row.append(el('div', 'todo-name', 'Für alle'), statusButtons(entries.map((e) => e.student.id), key));
    rows.append(row);
  }

  card.append(kicker, heading, dates, rows);
  return card;
}

async function markClassChecked(student, newClass) {
  const year = schoolYear();
  return persist(() => {
    const target = data.students.find((s) => s.id === student.id);
    target.schuljahrGeprueft = year;
    if (newClass !== undefined) target.klasse = newClass;
  });
}

function classCard(students) {
  const year = schoolYear();
  const card = el('article', 'todo-card');

  const kicker = el('div', 'eyebrow todo-kicker', 'Neues Schuljahr');
  const heading = el('div', 'todo-title', 'Klassen prüfen ');
  heading.append(el('em', null, schoolYearLabel(year)));
  const hint = el('div', 'student-meta', 'Die Sommerferien sind vorbei. Stimmen die Klassen noch?');

  const rows = el('div', 'todo-rows');
  students.forEach((student) => {
    const row = el('div', 'todo-row');
    const name = el('div', 'todo-name', fullName(student));
    name.append(el('small', null, student.klasse ? `bisher Klasse ${student.klasse}` : 'keine Klasse eingetragen'));

    const actions = el('div', 'todo-actions');
    if (student.klasse) {
      const up = el('button', 'btn btn-small btn-primary', `Auf ${student.klasse + 1} setzen`);
      up.addEventListener('click', async () => {
        if (await markClassChecked(student, student.klasse + 1)) renderOverview();
      });
      actions.append(up);
    }

    const keep = el('button', 'btn btn-small', 'Passt so');
    keep.addEventListener('click', async () => {
      if (await markClassChecked(student)) renderOverview();
    });

    const edit = el('button', 'btn btn-small', 'Bearbeiten');
    edit.addEventListener('click', async () => {
      if (await markClassChecked(student)) openForm(data.students.find((s) => s.id === student.id));
    });

    actions.append(keep, edit);
    row.append(name, actions);
    rows.append(row);
  });

  card.append(kicker, heading, hint, rows);
  return card;
}

function lessonCard(occ) {
  const card = el('article', 'todo-card');
  const kicker = el('div', 'eyebrow todo-kicker', 'Stunde · Hat sie stattgefunden?');
  const heading = el('div', 'todo-title', `${fullName(occ.student)} `);
  heading.append(el('em', null, `${weekdayName(occ.date)}, ${occ.date.getDate()}. ${monthName(occ.date)}`));
  const extraText = occ.sonder ? ` · ${sonderNote(occ.sonder)}` : '';
  const meta = el('div', 'student-meta', `${formatTime(occ.start)} Uhr · ${occ.dauer} Minuten · ${formatEuro(studentPrice(occ.student, occ.dauer))}${extraText}`);

  const fields = el('div', 'lesson-fields');
  const topic = el('input', 'lesson-topic');
  topic.type = 'text';
  topic.placeholder = 'Thema (optional)';
  const checkLabel = el('label', 'check-label');
  const check = el('input');
  check.type = 'checkbox';
  check.checked = isLastInMonth(occ.student, occ.date);
  checkLabel.append(check, 'Letzte Stunde im Monat');
  const note = el('input', 'lesson-topic');
  note.type = 'text';
  note.placeholder = 'Notiz fürs nächste Mal (optional)';
  const existingNote = findNotiz(occ.student.id, occ.datum, occ.zeit);
  if (existingNote) note.value = existingNote.text;
  fields.append(topic, note, checkLabel);
  const homework = el('input');
  homework.type = 'checkbox';
  homework.checked = true;
  if (occ.student.hausaufgaben) {
    const homeworkLabel = el('label', 'check-label');
    homeworkLabel.append(homework, 'Hausaufgaben aufgegeben');
    fields.append(homeworkLabel);
  }

  const extra = el('div', 'lesson-extra');
  extra.hidden = true;
  let extraMode = null;

  const values = () => ({ thema: topic.value.trim(), letzteImMonat: check.checked, hausaufgaben: homework.checked });

  async function save(extraValues) {
    const all = { ...values(), ...extraValues };
    const saved = await persist(() => {
      writeLessonRecord(occ, all);
      writeNotiz(occ.student.id, occ.datum, occ.zeit, all.status === 'stattgefunden' ? note.value.trim() : '');
    });
    if (saved) renderOverview();
  }

  function showExtra(mode) {
    if (extraMode === mode) {
      extra.hidden = true;
      extraMode = null;
      return;
    }
    extraMode = mode;
    extra.hidden = false;
    if (mode === 'anders') {
      const label = el('span', 'lesson-extra-label', 'Tatsächliche Länge:');
      const buttons = DURATIONS.map((minutes) => {
        const btn = el('button', 'btn btn-small', `${minutes} Min · ${formatEuro(studentPrice(occ.student, minutes))}`);
        if (minutes === occ.dauer) btn.classList.add('chosen');
        btn.addEventListener('click', () => save({ status: 'stattgefunden', dauer: minutes }));
        return btn;
      });
      extra.replaceChildren(label, ...buttons);
    } else {
      const label = el('span', 'lesson-extra-label', 'Wer hat abgesagt?');
      const pupil = el('button', 'btn btn-small', 'Schüler');
      pupil.addEventListener('click', () => save({ status: 'ausgefallen', dauer: occ.dauer, abgesagtVon: 'schueler' }));
      const me = el('button', 'btn btn-small', 'Ich');
      me.addEventListener('click', () => save({ status: 'ausgefallen', dauer: occ.dauer, abgesagtVon: 'ich' }));
      const noShow = el('button', 'btn btn-small', `Nicht erschienen · ${formatEuro(studentPrice(occ.student, occ.dauer) / 2)}`);
      noShow.addEventListener('click', () => save({ status: 'ausgefallen', dauer: occ.dauer, abgesagtVon: 'nichtErschienen' }));
      extra.replaceChildren(label, pupil, me, noShow);
    }
  }

  const actions = el('div', 'lesson-fields');
  const yes = el('button', 'btn btn-small btn-primary', 'Ja');
  yes.addEventListener('click', () => save({ status: 'stattgefunden', dauer: occ.dauer }));
  const other = el('button', 'btn btn-small', 'Anders');
  other.addEventListener('click', () => showExtra('anders'));
  const cancelled = el('button', 'btn btn-small', 'Ausgefallen');
  cancelled.addEventListener('click', () => showExtra('ausgefallen'));
  const buttons = el('div', 'todo-actions');
  buttons.append(yes, other, cancelled);
  actions.append(buttons);

  card.append(kicker, heading, meta, fields, actions, extra);
  return card;
}

function todayLessons() {
  const today = startOfDay(new Date());
  const now = nowMinutes();
  return occurrencesOn(today)
    .sort((a, b) => a.start - b.start)
    .map((o) => {
      const record = findRecord(o.student.id, o.datum, o.zeit);
      const end = o.start + o.dauer;
      let kind = 'upcoming';
      let status = '';
      if (record && record.status === 'stattgefunden') {
        kind = 'done';
        status = 'stattgefunden';
      } else if (record) {
        kind = 'cancelled';
        status = record.abgesagtVon === 'nichtErschienen' ? 'nicht erschienen' : 'ausgefallen';
      } else if (now >= end) {
        kind = o.student.art === 'plattform' ? 'done' : 'pending';
        status = o.student.art === 'plattform' ? 'vorbei' : 'noch bestätigen';
      } else if (now >= o.start) {
        kind = 'now';
        status = 'läuft gerade';
      }
      const art = o.student.art === 'plattform' ? 'Plattform' : 'Privat';
      const carry = kind === 'cancelled' ? { key: '', notiz: '', ha: null } : lessonCarry(o);
      const lastExam = kind === 'cancelled' ? null : lastLessonExam(o);
      return {
        examNote: lastExam ? `${lastExam.art} am ${DAYS[examDate(lastExam).getDay()]}, letzte Stunde davor` : '',
        key: carry.key,
        notiz: carry.notiz,
        ha: carry.ha,
        zeit: formatTime(o.start),
        ende: formatTime(end),
        endMinutes: end,
        name: fullName(o.student),
        vorname: o.student.vorname,
        farbe: o.student.farbe,
        meta: `${art} · ${o.dauer} Min${o.sonder ? ` · ${sonderNote(o.sonder)}` : ''}${feiertagFor(o.student, o.datum) ? ` · ${feiertagFor(o.student, o.datum).name}` : ''}`,
        kind,
        status,
      };
    });
}

function freeText(lessons) {
  const active = lessons.filter((l) => l.kind !== 'cancelled');
  if (lessons.length === 0) return 'Heute keine Stunden.';
  if (active.length === 0) return 'Heute fällt alles aus.';
  const lastEnd = Math.max(...active.map((l) => l.endMinutes));
  if (nowMinutes() >= lastEnd) return 'Für heute geschafft!';
  return `Frei ab ${formatTime(lastEnd)}.`;
}

function pausedToday() {
  const today = startOfDay(new Date());
  if (today.getDay() === 0 || today.getDay() === 6) return [];
  return activeStudents()
    .filter((s) => s.termine.some((t) => t.tag === today.getDay()) && isPausedOn(s, today))
    .map((s) => s.vorname);
}

function upcomingBirthdays() {
  const today = startOfDay(new Date());
  return activeStudents()
    .filter((s) => s.geburtstag)
    .map((s) => {
      const born = parseDay(s.geburtstag);
      let next = new Date(today.getFullYear(), born.getMonth(), born.getDate());
      if (next < today) next = new Date(today.getFullYear() + 1, born.getMonth(), born.getDate());
      const days = dayDiff(today, next);
      const age = next.getFullYear() - born.getFullYear();
      let when = `in ${days} Tagen`;
      if (days === 0) when = 'heute';
      if (days === 1) when = 'morgen';
      return { name: s.vorname, age, days, text: `${s.vorname} wird ${when} ${age}!` };
    })
    .filter((b) => b.days <= 7)
    .sort((a, b) => a.days - b.days);
}

function todoTexts() {
  const texts = [];
  const classStudents = classTodos();
  if (classStudents.length > 0) texts.push(`Klassen prüfen: ${classStudents.map((s) => s.vorname).join(', ')}`);
  pendingLessons().forEach((o) => texts.push(`Stunde ${o.student.vorname}, ${DAYS[o.date.getDay()]} ${formatTime(o.start)} bestätigen`));
  allInvoices()
    .filter((inv) => inv.status === 'offen' && inv.ready && inv.unconfirmed === 0)
    .forEach((inv) => texts.push(`Rechnung ${inv.student.vorname}, ${monthName(monthDate(inv.monat))} verschicken`));
  holidayTodos().forEach((group) => {
    group.entries.forEach(({ student }) => texts.push(`${group.holiday.name}: macht ${student.vorname} weiter?`));
  });
  return texts;
}

function lessonsBeforeExam(exam, fromDay = startOfDay(new Date()), fromMinutes = nowMinutes()) {
  const student = activeStudent(exam.studentId);
  if (!student) return null;
  const examDay = examDate(exam);
  let count = 0;
  for (let day = fromDay; day < examDay; day = addDays(day, 1)) {
    occurrencesOn(day).forEach((o) => {
      if (o.student.id !== student.id) return;
      if (day.getTime() === fromDay.getTime() && o.start + o.dauer <= fromMinutes) return;
      const record = findRecord(o.student.id, o.datum, o.zeit);
      if (record && record.status === 'ausgefallen') return;
      count += 1;
    });
  }
  return count;
}

function lessonsBeforeText(count) {
  if (count === null) return '';
  if (count === 0) return 'keine Stunde mehr davor';
  return count === 1 ? 'noch 1 Stunde davor' : `noch ${count} Stunden davor`;
}

function examTagTexts(exam) {
  const lessons = daysUntil(exam) === 0 ? '' : lessonsBeforeText(lessonsBeforeExam(exam));
  return [`${exam.art} ${countdownText(daysUntil(exam))}`, lessons].filter(Boolean);
}

function lastLessonExam(occ) {
  const todayKey = dayKey(new Date());
  const exam = upcomingExams().find((e) => e.studentId === occ.student.id && e.datum > todayKey);
  if (!exam) return null;
  return lessonsBeforeExam(exam, startOfDay(occ.date), occ.start + occ.dauer) === 0 ? exam : null;
}

function nextExamSummary() {
  const exam = upcomingExams()[0];
  if (!exam || daysUntil(exam) > 14) return null;
  const student = activeStudent(exam.studentId);
  const date = examDate(exam);
  return {
    art: exam.art,
    name: student.vorname,
    days: daysUntil(exam),
    when: countdownText(daysUntil(exam)),
    date: `${DAYS[date.getDay()]}, ${date.getDate()}. ${shortMonth(date)}`,
    themen: exam.themen || '',
    stunden: daysUntil(exam) === 0 ? '' : lessonsBeforeText(lessonsBeforeExam(exam)),
  };
}

function buildSummary() {
  const unpaid = allInvoices().filter((inv) => inv.status !== 'bezahlt');
  const texts = todoTexts();
  return {
    theme: themeColors(),
    exam: nextExamSummary(),
    count: texts.length,
    todos: texts,
    lessons: todayLessons(),
    free: freeText(todayLessons()),
    paused: pausedToday(),
    unpaidCents: unpaid.reduce((sum, inv) => sum + inv.cents, 0),
    unsentCents: unpaid.filter((inv) => inv.status === 'offen').reduce((sum, inv) => sum + inv.cents, 0),
    unpaidNames: [...new Set(unpaid.map((inv) => inv.student.vorname))],
    nachhol: activeStudents()
      .filter((s) => s.art === 'plattform')
      .map((s) => ({ name: s.vorname, stand: nachholStand(s) }))
      .filter((n) => n.stand !== 0),
    birthdays: upcomingBirthdays(),
  };
}

function setNavBadge(page, text, kind) {
  const badge = document.getElementById(`nav-badge-${page}`);
  if (!badge) return;
  badge.hidden = !text;
  badge.textContent = text || '';
  badge.className = `nav-badge ${kind || ''}`;
}

function updateNavBadges(summary) {
  setNavBadge('overview', summary.count > 0 ? String(summary.count) : '', 'alert');
  const students = activeStudents().length;
  setNavBadge('students', students > 0 ? String(students) : '', 'info');
  const exams = upcomingExams().length;
  setNavBadge('exams', exams > 0 ? String(exams) : '', 'info');
  const unsent = allInvoices().filter((inv) => inv.status === 'offen' && inv.ready && inv.unconfirmed === 0).length;
  setNavBadge('invoices', unsent > 0 ? `${unsent} offen` : '', 'soft-alert');
  const holidays = holidayTodos().length;
  setNavBadge('holidays', holidays > 0 ? `${holidays} offen` : '', 'soft-alert');
}

function publishSummary() {
  try {
    const summary = buildSummary();
    updateNavBadges(summary);
    window.api.sendSummary(summary);
  } catch (error) {
    console.error(error);
  }
}

function renderToday(summary) {
  if (summary.lessons.length === 0) {
    todayList.replaceChildren(el('div', 'today-empty', 'Keine Stunden heute.'));
  } else {
    todayList.replaceChildren(...summary.lessons.map((lesson) => {
      const row = el('div', `today-row ${lesson.kind}`);
      row.style.setProperty('--c', lesson.farbe);
      const info = el('div');
      const name = el('div', 'today-name', lesson.name);
      if (lesson.kind === 'done') name.append(el('span', 'wg-check', '✓'));
      info.append(name, el('div', 'student-meta', lesson.meta));
      const time = el('div', 'today-time', lesson.zeit);
      time.append(el('small', null, `bis ${lesson.ende}`));
      row.append(time, el('span', 'today-bar'), info);
      const side = el('div', 'today-side');
      if (lesson.status && lesson.kind !== 'done') side.append(el('div', 'hand today-status', lesson.status));
      if (lesson.ha !== null && lesson.ha !== undefined) {
        const ha = el('button', `ha-check${lesson.ha ? ' done' : ''}`);
        ha.type = 'button';
        ha.append(el('span', 'ha-box', lesson.ha ? '✓' : ''), el('span', 'ha-text', 'Hausaufgaben kontrollieren'));
        ha.addEventListener('click', () => toggleHomework(lesson.key));
        side.append(ha);
      }
      if (lesson.examNote) side.append(el('div', 'hand today-exam', lesson.examNote));
      if (lesson.notiz) {
        const note = el('div', 'today-note');
        note.append(el('span', 'today-note-label', 'Notiz:'), el('span', 'hand', lesson.notiz));
        side.append(note);
      }
      if (side.childNodes.length > 0) row.append(side);
      return row;
    }));
  }

  const freeNodes = [summary.free];
  if (summary.paused.length > 0) freeNodes.push(el('span', 'hand today-paused', `${summary.paused.join(', ')} heute nicht bei dir`));
  todayFree.replaceChildren(...freeNodes);

  renderPlattformTile();
  const monthKey = dayKey(new Date()).slice(0, 7);
  const privatRecords = stunden().filter((rec) => {
    if (!rec.datum.startsWith(monthKey) || !(Number(rec.preis) > 0)) return false;
    const student = data.students.find((s) => s.id === rec.studentId);
    return rec.art === 'privat' || (student && student.art === 'privat');
  });
  const privatSum = privatRecords.reduce((sum, rec) => sum + Number(rec.preis), 0);
  document.getElementById('tile-money-kicker').textContent = `Privat im ${new Date().toLocaleDateString('de-DE', { month: 'long' })}`;
  tileMoney.textContent = formatEuro(privatSum);
  tileMoneyMeta.textContent = privatRecords.length === 1 ? '1 Stunde bisher' : `${privatRecords.length} Stunden bisher`;

  tileNachhol.hidden = !activeStudents().some((s) => s.art === 'plattform');
  tileNachholList.replaceChildren(...(summary.nachhol.length === 0
    ? [el('div', 'student-meta', 'Nichts nachzuholen.')]
    : summary.nachhol.map((n) => {
      const row = el('div', 'tile-row');
      row.append(el('span', null, n.stand < 0 ? `${n.name} · aussetzen` : n.name), el('span', 'tile-count', nachholNumber(n.stand)));
      return row;
    })));

  tileExam.hidden = !summary.exam;
  if (summary.exam) {
    tileExamKicker.textContent = `${summary.exam.art} · ${summary.exam.name}`;
    tileExamDays.replaceChildren(
      summary.exam.days <= 1 ? summary.exam.when : String(summary.exam.days),
      summary.exam.days <= 1 ? '' : el('small', null, 'Tage'),
    );
    tileExamMeta.textContent = [summary.exam.date, summary.exam.stunden, summary.exam.themen].filter(Boolean).join(' · ');
  }

  tileBirthday.hidden = summary.birthdays.length === 0;
  tileBirthdayList.replaceChildren(...summary.birthdays.map((b) => el('div', 'hand tile-birthday-text', b.text)));
}

const NEXT_DAYS = 3;
const NEXT_DAYS_RANGE = 14;

function nextLessonDays() {
  const today = startOfDay(new Date());
  const result = [];
  for (let i = 1; i <= NEXT_DAYS_RANGE && result.length < NEXT_DAYS; i++) {
    const date = addDays(today, i);
    const datum = dayKey(date);
    const lessons = occurrencesOn(date)
      .filter((o) => {
        const record = findRecord(o.student.id, o.datum, o.zeit);
        return !(record && record.status === 'ausgefallen');
      })
      .sort((a, b) => a.start - b.start);
    const exams = schulaufgaben().filter((e) => e.datum === datum && activeStudent(e.studentId));
    if (lessons.length === 0 && exams.length === 0) continue;
    result.push({ date, datum, lessons, exams, feiertage: feiertageOn(datum) });
  }
  return result;
}

function renderNextDays() {
  const days = nextLessonDays();
  nextDaysBlock.hidden = days.length === 0;
  const tomorrow = dayKey(addDays(startOfDay(new Date()), 1));
  nextDaysList.replaceChildren(...days.map((day) => {
    const row = el('div', 'next-day');
    const label = day.datum === tomorrow ? 'Morgen' : `${DAYS[day.date.getDay()]}, ${day.date.getDate()}.`;
    const items = el('div', 'next-day-items');
    day.lessons.forEach((o) => {
      const chip = el('span', 'next-chip');
      const dot = el('i', 'next-dot');
      dot.style.background = o.student.farbe;
      chip.append(dot, `${formatTime(o.start)} ${o.student.vorname}`);
      if (o.sonder) chip.title = sonderNote(o.sonder);
      items.append(chip);
    });
    day.exams.forEach((e) => {
      items.append(el('span', 'next-note', `${e.art} ${activeStudent(e.studentId).vorname}`));
    });
    day.feiertage.forEach((name) => items.append(el('span', 'next-note', name)));
    row.append(el('span', 'next-day-label', label), items);
    return row;
  }));
}

function plattformSatz() {
  const value = Number(data.settings.plattformSatz);
  return Number.isFinite(value) && value >= 0 && data.settings.plattformSatz !== undefined ? value : 15;
}

function renderPlattformTile() {
  const tile = document.getElementById('tile-plattform');
  const students = data.students.filter((s) => s.art === 'plattform' && !s.archiviert);
  tile.hidden = students.length === 0;
  if (students.length === 0) return;
  const count = students.reduce((sum, s) => sum + lessonLog(s, 'monat').filter((e) => e.kind === 'da').length, 0);
  const monthKey = dayKey(new Date()).slice(0, 7);
  const ids = new Set(students.map((s) => s.id));
  const noShows = stunden().filter((rec) => ids.has(rec.studentId) && rec.datum.startsWith(monthKey) && rec.abgesagtVon === 'nichtErschienen').length;
  const today = new Date();
  document.getElementById('tile-plattform-kicker').textContent = `Plattform im ${today.toLocaleDateString('de-DE', { month: 'long' })}`;
  document.getElementById('tile-plattform-value').textContent = formatEuro((count + noShows / 2) * plattformSatz());
  const unitText = count === 1 ? '1 Einheit bisher' : `${count} Einheiten bisher`;
  document.getElementById('tile-plattform-meta').textContent = noShows > 0 ? `${unitText}, ${noShows} nicht erschienen` : unitText;
}

function renderOverview() {
  renderFerienNotes(document.getElementById('ov-ferien-notes'));
  const summary = buildSummary();
  renderToday(summary);
  updateNavBadges(summary);
  window.api.sendSummary(summary);

  const cards = [
    ...pendingLessons().map(lessonCard),
    ...allInvoices().filter((inv) => inv.status === 'offen' && inv.ready && inv.unconfirmed === 0).map(invoiceCard),
    ...holidayTodos().map(todoCard),
  ];
  const classStudents = classTodos();
  if (classStudents.length > 0) cards.unshift(classCard(classStudents));

  todoList.replaceChildren(...cards);
  todoBlock.hidden = cards.length === 0;
  document.getElementById('todo-empty').hidden = cards.length > 0;
  todoCount.textContent = String(cards.length);
  const todayCount = document.getElementById('today-count');
  todayCount.hidden = summary.lessons.length === 0;
  todayCount.textContent = summary.lessons.length === 1 ? '1 Stunde' : `${summary.lessons.length} Stunden`;
  renderNextDays();
}

function viewStart() {
  return scheduleMode === 'real' ? REAL_START : NORMAL_START;
}

function gridY(minutes) {
  return ((minutes - viewStart()) / SLOT) * SLOT_HEIGHT;
}

function snapMinutes(pixels) {
  const slot = Math.floor(pixels / SLOT_HEIGHT);
  const minutes = viewStart() + slot * SLOT;
  return Math.min(Math.max(minutes, viewStart()), DAY_END - SLOT);
}

function blockedTimes() {
  return data.blockiert || [];
}

function mergeBlocks(blocks) {
  const merged = [];
  [...blocks]
    .sort((a, b) => a.tag - b.tag || toMinutes(a.von) - toMinutes(b.von))
    .forEach((block) => {
      const last = merged[merged.length - 1];
      if (last && last.tag === block.tag && toMinutes(block.von) <= toMinutes(last.bis)) {
        if (toMinutes(block.bis) > toMinutes(last.bis)) last.bis = block.bis;
      } else {
        merged.push({ ...block });
      }
    });
  return merged;
}

function weekDays() {
  return scheduleMode === 'real' ? [1, 2, 3, 4, 5, 6, 0] : [1, 2, 3, 4, 5];
}

function dateForTag(tag) {
  return addDays(weekStart, tag === 0 ? 6 : tag - 1);
}

function weekLessons() {
  const lessons = [];
  const sunday = addDays(weekStart, 6);

  activeStudents().forEach((student) => {
    student.termine.forEach((termin) => {
      const date = dateForTag(termin.tag);
      const lesson = {
        student,
        tag: termin.tag,
        date,
        datum: dayKey(date),
        zeit: termin.zeit,
        start: toMinutes(termin.zeit),
        dauer: student.dauer,
        kind: 'normal',
        note: '',
        record: null,
        sonder: null,
        movedTo: null,
      };
      if (scheduleMode === 'real') {
        const moved = movedTo(student.id, lesson.datum, lesson.zeit);
        if (isPausedOn(student, date)) {
          lesson.kind = 'paused';
          lesson.note = absenceKind(student, date) === 'vertretung' ? 'Vertretung' : 'fällt aus';
        } else if (moved) {
          lesson.kind = 'moved';
          lesson.movedTo = moved;
          lesson.note = `verschoben → ${DAYS[parseDay(moved.datum).getDay()]}`;
        } else {
          lesson.record = findRecord(student.id, lesson.datum, lesson.zeit);
          if (lesson.record && lesson.record.status === 'ausgefallen') {
            lesson.kind = 'cancelled';
            lesson.note = lesson.record.abgesagtVon === 'nichtErschienen' ? 'nicht erschienen' : 'ausgefallen';
          }
        }
      }
      lessons.push(lesson);
    });
  });

  if (scheduleMode === 'real') {
    sonderTermine()
      .filter((s) => s.datum >= dayKey(weekStart) && s.datum <= dayKey(sunday))
      .forEach((sonder) => {
        const student = activeStudent(sonder.studentId);
        if (!student) return;
        const date = parseDay(sonder.datum);
        const record = findRecord(student.id, sonder.datum, sonder.zeit);
        const cancelled = record && record.status === 'ausgefallen';
        lessons.push({
          student,
          tag: date.getDay(),
          date,
          datum: sonder.datum,
          zeit: sonder.zeit,
          start: toMinutes(sonder.zeit),
          dauer: sonder.dauer,
          kind: cancelled ? 'cancelled' : 'extra',
          note: cancelled ? 'ausgefallen' : sonderNote(sonder),
          record,
          sonder,
          movedTo: null,
        });
      });
  }

  if (scheduleMode === 'real') {
    lessons
      .filter((l) => l.kind === 'normal' || l.kind === 'extra')
      .forEach((l) => {
        const exam = examAfterLesson(l);
        const feiertag = feiertagFor(l.student, l.datum);
        if (feiertag) l.note = 'Feiertag';
        if (exam) l.note = examLabel(exam);
        if (feiertag) l.feiertag = feiertag.name;
      });
  }

  return lessons;
}

function examAfterLesson(lesson) {
  const exam = schulaufgaben()
    .filter((e) => e.studentId === lesson.student.id && e.datum > lesson.datum && dayDiff(lesson.date, examDate(e)) <= 14)
    .sort((a, b) => a.datum.localeCompare(b.datum))[0];
  if (!exam) return null;
  for (let day = addDays(lesson.date, 1); dayKey(day) < exam.datum; day = addDays(day, 1)) {
    if (occurrencesOn(day).some((o) => o.student.id === lesson.student.id)) return null;
  }
  return exam;
}

function weekHolidayInfo() {
  const friday = addDays(weekStart, 4);
  const names = new Set();
  activeStudents().forEach((student) => {
    (studentHolidays(student) || []).forEach((h) => {
      if (h.start <= dayKey(friday) && h.end >= dayKey(weekStart)) {
        names.add(`${h.name} in ${regionName(student)}`);
      }
    });
  });
  return [...names].join(', ');
}

function renderWeekNav() {
  const isReal = scheduleMode === 'real';
  [weekPrev, weekNext, weekToday, weekInfo].forEach((node) => {
    node.hidden = !isReal;
  });

  if (!isReal) {
    weekTitle.replaceChildren('Deine ', el('em', null, 'normale'), ' Woche');
    return;
  }

  const sunday = addDays(weekStart, 6);
  const fromText = weekStart.getMonth() === sunday.getMonth() ? `${weekStart.getDate()}.` : `${weekStart.getDate()}. ${monthName(weekStart)}`;
  weekTitle.replaceChildren(`${fromText} `, el('em', null, 'bis'), ` ${sunday.getDate()}. ${monthName(sunday)}`);
  weekInfo.textContent = `KW ${isoWeek(weekStart)}`;
}

function startDrag(event, body, tag) {
  if (!editingBlocks || event.target.closest('.wg-blocked')) return;
  const rect = body.getBoundingClientRect();
  const anchor = snapMinutes(event.clientY - rect.top);
  const draft = el('div', 'wg-draft');
  body.append(draft);
  drag = { body, tag, anchor, from: anchor, to: anchor + SLOT, draft };
  body.setPointerCapture(event.pointerId);
  drawDraft();
}

function moveDrag(event) {
  if (!drag) return;
  const rect = drag.body.getBoundingClientRect();
  const current = snapMinutes(event.clientY - rect.top);
  drag.from = Math.min(drag.anchor, current);
  drag.to = Math.max(drag.anchor, current) + SLOT;
  drawDraft();
}

function drawDraft() {
  drag.draft.style.top = `${gridY(drag.from)}px`;
  drag.draft.style.height = `${gridY(drag.to) - gridY(drag.from)}px`;
}

async function endDrag() {
  if (!drag) return;
  const { tag, from, to } = drag;
  drag = null;
  await persist(() => {
    data.blockiert = mergeBlocks([...blockedTimes(), { tag, von: toTimeString(from), bis: toTimeString(to) }]);
  });
  renderSchedule();
}

async function removeBlock(block) {
  const saved = await persist(() => {
    data.blockiert = blockedTimes().filter((b) => !(b.tag === block.tag && b.von === block.von && b.bis === block.bis));
  });
  if (saved) renderSchedule();
}

function isSelectedLesson(lesson) {
  return Boolean(selectedLesson)
    && selectedLesson.studentId === lesson.student.id
    && selectedLesson.datum === lesson.datum
    && selectedLesson.zeit === lesson.zeit;
}

function lessonBlock(lesson) {
  const top = Math.max(lesson.start, viewStart());
  const bottom = Math.min(lesson.start + lesson.dauer, DAY_END);
  const box = el('div', `wg-lesson ${lesson.kind}`);
  box.style.setProperty('--c', lesson.student.farbe);
  box.style.top = `${gridY(top)}px`;
  box.style.height = `${gridY(bottom) - gridY(top)}px`;
  box.title = `${fullName(lesson.student)}, ${formatTime(lesson.start)} Uhr, ${lesson.dauer} Minuten${lesson.note ? `, ${lesson.note}` : ''}${lesson.feiertag ? `, ${lesson.feiertag}` : ''}`;

  const name = el('div', 'wg-lesson-name', lesson.student.vorname);
  if (lesson.record && lesson.record.status === 'stattgefunden') name.append(el('span', 'wg-check', '✓'));
  box.append(name, el('div', 'wg-lesson-time', `${formatTime(lesson.start)} · ${lesson.dauer} Min`));
  if (lesson.note) box.append(el('div', 'hand wg-lesson-note', lesson.note));

  if (scheduleMode === 'real' && lesson.kind !== 'paused') {
    box.classList.add('clickable');
    if (isSelectedLesson(lesson)) box.classList.add('selected');
    box.addEventListener('click', () => {
      selectedLesson = isSelectedLesson(lesson) ? null : { studentId: lesson.student.id, datum: lesson.datum, zeit: lesson.zeit };
      moving = false;
      renderSchedule();
    });
  }
  return box;
}

const EXAM_SHORT = { Schulaufgabe: 'SA', Klassenarbeit: 'KA' };

function examsOn(datum) {
  return schulaufgaben()
    .filter((e) => e.datum === datum && activeStudent(e.studentId))
    .sort((a, b) => byFirstName(activeStudent(a.studentId), activeStudent(b.studentId)));
}

function examChip(exam) {
  const student = activeStudent(exam.studentId);
  const chip = el('button', 'wg-exam', `${EXAM_SHORT[exam.art] || exam.art} ${student.vorname}`);
  chip.type = 'button';
  chip.style.setProperty('--c', student.farbe);
  chip.title = `${exam.art} ${fullName(student)}${exam.themen ? `: ${exam.themen}` : ''}`;
  chip.addEventListener('click', () => openExamForm(exam));
  return chip;
}

function renderWeekGrid(lessons) {
  const start = viewStart();
  const height = `${gridY(DAY_END)}px`;
  const todayKey = dayKey(new Date());

  const times = el('div', 'wg-times');
  const timesBody = el('div', 'wg-body');
  timesBody.style.height = height;
  for (let m = start; m <= DAY_END; m += 60) {
    const label = el('div', 'wg-time-label', formatTime(m));
    label.style.top = `${gridY(m)}px`;
    timesBody.append(label);
  }
  times.append(el('div', 'wg-head'), timesBody);

  const examRows = scheduleMode === 'real'
    ? Math.max(0, ...weekDays().map((tag) => examsOn(dayKey(dateForTag(tag))).length))
    : 0;
  weekGrid.style.setProperty('--exam-rows', String(examRows));
  const hasFeiertag = scheduleMode === 'real' && weekDays().some((tag) => feiertageOn(dayKey(dateForTag(tag))).length > 0);
  weekGrid.style.setProperty('--feiertag-row', hasFeiertag ? '1' : '0');

  const columns = weekDays().map((tag) => {
    const date = dateForTag(tag);
    const isWeekend = tag === 0 || tag === 6;
    const column = el('div', isWeekend ? 'wg-day weekend' : 'wg-day');

    const head = el('div', 'wg-head');
    head.append(el('div', 'wg-day-name', DAYS[tag]));
    if (scheduleMode === 'real') {
      const dateLine = el('div', 'wg-day-date', `${date.getDate()}. ${shortMonth(date)}`);
      head.append(dateLine);
      const names = feiertageOn(dayKey(date));
      if (names.length > 0) {
        const feiertag = el('div', 'wg-feiertag', names.join(', '));
        feiertag.title = names.join(', ');
        head.append(feiertag);
        head.classList.add('feiertag');
      }
      const ferienStudents = activeStudents()
        .map((student) => ({ student, ferien: holidayOn(student, date) }))
        .filter((x) => x.ferien);
      if (ferienStudents.length > 0) {
        const step = 100 / ferienStudents.length;
        const stops = ferienStudents.map((x, i) => `${x.student.farbe} ${i * step}% ${(i + 1) * step}%`);
        head.style.setProperty('--ferien-bar', `linear-gradient(90deg, ${stops.join(', ')})`);
        head.classList.add('ferien');
        head.title = ferienStudents.map((x) => `${x.student.vorname}: ${x.ferien.name}`).join('\n');
      }
      const exams = examsOn(dayKey(date));
      if (exams.length > 0) {
        const examBox = el('div', 'wg-exams');
        examBox.append(...exams.map(examChip));
        head.append(examBox);
      }
      if (dayKey(date) === todayKey) head.classList.add('today');
    }

    const body = el('div', 'wg-body');
    body.style.height = height;
    for (let m = start; m <= DAY_END; m += 60) {
      const line = el('div', 'wg-hour');
      line.style.top = `${gridY(m)}px`;
      body.append(line);
    }

    blockedTimes()
      .filter((b) => b.tag === tag)
      .forEach((block) => {
        const from = Math.max(toMinutes(block.von), start);
        const to = Math.min(toMinutes(block.bis), DAY_END);
        if (to <= from) return;
        const box = el('div', 'wg-blocked', 'blockiert');
        box.style.top = `${gridY(from)}px`;
        box.style.height = `${gridY(to) - gridY(from)}px`;
        box.title = `blockiert ${formatTime(from)} bis ${formatTime(to)}`;
        box.addEventListener('click', () => {
          if (editingBlocks) removeBlock(block);
        });
        body.append(box);
      });

    lessons
      .filter((l) => l.tag === tag && l.start < DAY_END && l.start + l.dauer > start)
      .forEach((lesson) => body.append(lessonBlock(lesson)));

    if (!isWeekend) {
      body.addEventListener('pointerdown', (event) => startDrag(event, body, tag));
      body.addEventListener('pointermove', moveDrag);
      body.addEventListener('pointerup', endDrag);
    }

    column.append(head, body);
    return column;
  });

  weekGrid.classList.toggle('editing', editingBlocks);
  weekGrid.replaceChildren(times, ...columns);
}

function renderScheduleLegend() {
  const items = scheduleMode === 'real'
    ? [['sw-normal', 'findet statt'], ['sw-dashed', 'pausiert, verschoben oder ausgefallen'], ['sw-extra', 'Ersatz- oder Zusatzstunde'], ['sw-blocked', 'blockiert']]
    : [['sw-normal', 'feste Termine'], ['sw-blocked', 'blockiert']];
  scheduleLegend.replaceChildren(...items.map(([cls, text]) => {
    const item = el('span');
    item.append(el('span', `legend-swatch ${cls}`), text);
    return item;
  }));
}

function lessonActionButton(label, className, action) {
  const btn = el('button', `btn btn-small ${className}`.trim(), label);
  btn.addEventListener('click', async () => {
    if (await action()) {
      moving = false;
      renderSchedule();
    }
  });
  return btn;
}

function updateLessonTopic(record, thema) {
  return persist(() => {
    const target = stunden().find((r) => r.id === record.id);
    if (target) target.thema = thema;
  });
}

function topicInput(record) {
  const input = el('input', 'lesson-topic');
  input.type = 'text';
  input.placeholder = 'Thema (optional)';
  input.value = record ? record.thema || '' : '';
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') input.blur();
  });
  if (record) {
    input.addEventListener('change', () => updateLessonTopic(record, input.value.trim()));
  }
  return input;
}

function renderLessonDetail(lessons) {
  const lesson = scheduleMode === 'real' ? lessons.find(isSelectedLesson) : null;
  lessonDetail.hidden = !lesson;
  if (!lesson) {
    moving = false;
    return;
  }

  const { student, date, record } = lesson;
  const isPrivat = student.art === 'privat';
  lessonDetailKicker.textContent = fullName(student);
  lessonDetailTitle.replaceChildren(`${weekdayName(date)}, `, el('em', null, `${date.getDate()}. ${monthName(date)}`));

  const buttons = [];
  let status;

  if (lesson.kind === 'moved') {
    const target = parseDay(lesson.movedTo.datum);
    status = `verschoben auf ${longDate(target)}, ${formatTime(toMinutes(lesson.movedTo.zeit))} Uhr`;
    buttons.push(lessonActionButton('Verschiebung aufheben', '', () => deleteSonder(lesson.movedTo)));
  } else {
    if (!record) status = isPrivat ? 'noch nicht bestätigt' : 'findet statt';
    else if (record.status === 'ausgefallen') status = cancelText(record);
    else status = `stattgefunden, ${record.dauer} Minuten${record.thema ? `, Thema: ${record.thema}` : ''}`;
    if (lesson.sonder) status = `${sonderNote(lesson.sonder)} · ${status}`;

    const carry = lessonCarry(lesson);
    if (carry.notiz) status = `${status} · Notiz von letzter Stunde: ${carry.notiz}`;

    if (!record || record.status === 'stattgefunden') {
      const noteInput = el('input', 'lesson-topic lesson-note');
      noteInput.type = 'text';
      noteInput.placeholder = 'Notiz fürs nächste Mal';
      const existing = findNotiz(student.id, lesson.datum, lesson.zeit);
      noteInput.value = existing ? existing.text : '';
      noteInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') noteInput.blur();
      });
      noteInput.addEventListener('change', () => saveNotiz(student.id, lesson.datum, lesson.zeit, noteInput.value.trim()));
      buttons.push(noteInput);
    }

    if (record && record.status === 'stattgefunden' && isPrivat && student.hausaufgaben) {
      const haLabel = el('label', 'check-label');
      const haBox = el('input');
      haBox.type = 'checkbox';
      haBox.checked = record.hausaufgaben !== false;
      haBox.addEventListener('change', () => persist(() => {
        const target = stunden().find((r) => r.id === record.id);
        if (target) target.hausaufgaben = haBox.checked;
      }));
      haLabel.append(haBox, 'Hausaufgaben aufgegeben');
      buttons.push(haLabel);
    }

    if (record) {
      if (record.status === 'stattgefunden' && isPrivat) {
        const lengthBox = el('label', 'length-field');
        lengthBox.append('Länge', lengthSelect(record, () => renderSchedule()));
        buttons.push(lengthBox);
      }
      if (record.status === 'stattgefunden') buttons.push(topicInput(record));
      buttons.push(lessonActionButton('Zurücksetzen', '', () => resetLesson(lesson)));
    } else {
      if (isPrivat) {
        const topic = topicInput(null);
        buttons.push(topic);
        buttons.push(lessonActionButton('Stattgefunden', 'btn-primary', () => saveLesson(lesson, {
          status: 'stattgefunden',
          dauer: lesson.dauer,
          thema: topic.value.trim(),
          letzteImMonat: isLastInMonth(student, date),
        })));
      }
      const last = isLastInMonth(student, date);
      buttons.push(lessonActionButton('Ausgefallen: Schüler', '', () => saveLesson(lesson, { status: 'ausgefallen', dauer: lesson.dauer, abgesagtVon: 'schueler', letzteImMonat: last })));
      buttons.push(lessonActionButton('Ausgefallen: ich', '', () => saveLesson(lesson, { status: 'ausgefallen', dauer: lesson.dauer, abgesagtVon: 'ich', letzteImMonat: last })));
      buttons.push(lessonActionButton('Nicht erschienen', '', () => saveLesson(lesson, { status: 'ausgefallen', dauer: lesson.dauer, abgesagtVon: 'nichtErschienen', letzteImMonat: last })));
      if (!lesson.sonder) {
        const moveBtn = el('button', 'btn btn-small', 'Verschieben');
        moveBtn.addEventListener('click', () => {
          moving = !moving;
          moveDate.value = lesson.datum;
          moveTime.value = lesson.zeit;
          moveRow.hidden = !moving;
        });
        buttons.push(moveBtn);
      }
    }
    if (lesson.sonder) {
      buttons.push(lessonActionButton('Löschen', 'btn-archive', () => deleteSonder(lesson.sonder)));
    }
  }

  lessonDetailMeta.textContent = `${formatTime(lesson.start)} Uhr · ${lesson.dauer} Minuten · ${status}`;
  lessonDetailButtons.replaceChildren(...buttons);
  moveRow.hidden = !moving;

  moveSave.onclick = async () => {
    if (!moveDate.value || !moveTime.value) return;
    if (moveDate.value === lesson.datum && moveTime.value === lesson.zeit) return;
    const saved = await addSonder({
      studentId: student.id,
      datum: moveDate.value,
      zeit: moveTime.value,
      dauer: lesson.dauer,
      nachholung: false,
      ersetzt: { datum: lesson.datum, zeit: lesson.zeit },
    });
    if (saved) {
      moving = false;
      selectedLesson = null;
      renderSchedule();
    }
  };
}

function freeTimes(lessons) {
  const result = [];
  [1, 2, 3, 4, 5].forEach((tag) => {
    const busy = [
      ...blockedTimes().filter((b) => b.tag === tag).map((b) => [toMinutes(b.von), toMinutes(b.bis)]),
      ...lessons.filter((l) => l.tag === tag && (l.kind === 'normal' || l.kind === 'extra')).map((l) => [l.start, l.start + l.dauer]),
    ].sort((a, b) => a[0] - b[0]);

    let cursor = FREE_START;
    const gaps = [];
    busy.forEach(([from, to]) => {
      if (from > cursor) gaps.push([cursor, Math.min(from, DAY_END)]);
      cursor = Math.max(cursor, to);
    });
    if (cursor < DAY_END) gaps.push([cursor, DAY_END]);

    gaps
      .filter(([from, to]) => to - from >= MIN_FREE)
      .forEach(([from, to]) => {
        const reasons = lessons
          .filter((l) => l.tag === tag && ['paused', 'moved', 'cancelled'].includes(l.kind) && l.start < to && l.start + l.dauer > from)
          .map((l) => `${l.student.vorname} ${l.kind === 'moved' ? 'verschoben' : l.note}`);
        result.push({ tag, from, to, reasons });
      });
  });
  return result;
}

function renderFreeTimes(lessons) {
  const list = freeTimes(lessons);
  freeTitle.textContent = scheduleMode === 'real' ? 'Diese Woche' : 'Jede Woche';

  if (list.length === 0) {
    freeList.replaceChildren(el('div', 'free-empty', 'Keine freien Zeiten.'));
  } else {
    freeList.replaceChildren(...list.map((slot) => {
      const row = el('div', 'free-row');
      const time = el('span', 'free-time', `${formatTime(slot.from)} bis ${formatTime(slot.to)}`);
      slot.reasons.forEach((reason) => time.append(el('span', 'hand free-reason', reason)));
      row.append(el('span', 'free-day', DAYS[slot.tag]), time);
      return row;
    }));
  }

  freeCopy.disabled = list.length === 0;
  freeCopy.onclick = async () => {
    const heading = scheduleMode === 'real'
      ? `Freie Zeiten vom ${weekStart.getDate()}. ${monthName(weekStart)} bis ${addDays(weekStart, 4).getDate()}. ${monthName(addDays(weekStart, 4))}:`
      : 'Meine freien Zeiten:';
    const lines = list.map((slot) => `${WEEKDAYS_LONG[slot.tag]} ${formatTime(slot.from)} bis ${formatTime(slot.to)} Uhr`);
    try {
      await navigator.clipboard.writeText([heading, ...lines].join('\n'));
      freeCopy.textContent = 'Kopiert!';
    } catch (error) {
      freeCopy.textContent = 'Hat nicht geklappt';
    }
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      freeCopy.textContent = 'Kopieren';
    }, 2000);
  };
}

function updateExtraStudent() {
  const student = activeStudent(extraStudent.value);
  if (!student) return;
  const isPlattform = student.art === 'plattform';
  extraForm.elements.dauer.value = String(student.dauer);
  extraNachholRow.hidden = !isPlattform;
}

function renderExtraForm() {
  extraToggle.classList.toggle('active', extraOpen);
  extraForm.hidden = !extraOpen;
  if (!extraOpen) return;
  if (extraStudent.options.length === 0 || extraStudent.dataset.filled !== 'yes') {
    fillSelect(extraStudent, activeStudents().map((s) => ({ value: s.id, text: fullName(s) })), false);
    extraStudent.dataset.filled = 'yes';
    const today = startOfDay(new Date());
    const base = scheduleMode === 'real' && (today < weekStart || today > addDays(weekStart, 6)) ? weekStart : today;
    extraForm.elements.datum.value = dayKey(base);
    updateExtraStudent();
  }
}

function yearDayCell(date, todayKey) {
  const key = dayKey(date);
  const weekday = date.getDay();
  const cell = el('button', 'yd');
  cell.type = 'button';
  if (weekday === 0 || weekday === 6) cell.classList.add('weekend');
  if (key === todayKey) cell.classList.add('today');
  cell.append(el('span', 'yd-num', String(date.getDate())));

  const occs = occurrencesOn(date).sort((a, b) => a.start - b.start);
  if (occs.length > 0) {
    const dots = el('div', 'yd-dots');
    occs.forEach((occ) => {
      const record = findRecord(occ.student.id, occ.datum, occ.zeit);
      const dot = el('span', record && record.status === 'ausgefallen' ? 'yd-dot cancelled' : 'yd-dot');
      dot.style.setProperty('--c', occ.student.farbe);
      dots.append(dot);
    });
    cell.append(dots);
  }

  examsOn(key).forEach((exam) => {
    const chip = examChip(exam);
    chip.classList.add('yd-exam');
    chip.addEventListener('click', (event) => event.stopPropagation());
    cell.append(chip);
  });

  activeStudents()
    .filter((s) => s.geburtstag && s.geburtstag.slice(5) === key.slice(5))
    .forEach((s) => cell.append(el('span', 'yd-birthday', `🎂 ${s.vorname}`)));

  const names = feiertageOn(key);
  if (names.length > 0) {
    const holiday = el('span', 'yd-feiertag', names.join(', '));
    holiday.title = names.join(', ');
    cell.append(holiday);
  }

  const ferien = activeStudents().map((student) => ({ student, ferien: holidayOn(student, date) })).filter((x) => x.ferien);
  if (ferien.length > 0) {
    const step = 100 / ferien.length;
    const bar = el('span', 'yd-bar');
    bar.style.background = `linear-gradient(90deg, ${ferien.map((x, i) => `${x.student.farbe} ${i * step}% ${(i + 1) * step}%`).join(', ')})`;
    cell.append(bar);
  }

  const tips = [
    ...occs.map((o) => `${formatTime(o.start)} ${o.student.vorname}`),
    ...ferien.map((x) => `${x.student.vorname}: ${x.ferien.name}`),
  ];
  cell.title = `${DAYS[weekday]}, ${date.getDate()}. ${monthName(date)}${tips.length ? `\n${tips.join('\n')}` : ''}`;
  cell.addEventListener('click', () => {
    scheduleMode = 'real';
    weekStart = mondayOf(date);
    selectedLesson = null;
    renderSchedule();
    document.getElementById('page-schedule').scrollIntoView({ block: 'start' });
  });
  return cell;
}

function renderYear() {
  const today = startOfDay(new Date());
  const todayKey = dayKey(today);
  const months = [];
  for (let i = 0; i < 12; i += 1) {
    const first = new Date(today.getFullYear(), today.getMonth() + i, 1);
    const card = el('div', 'year-month');
    card.append(el('h2', 'year-month-title', `${monthName(first)} ${first.getFullYear()}`));
    const grid = el('div', 'year-grid');
    ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].forEach((d) => grid.append(el('div', 'yd-head', d)));
    const offset = (first.getDay() + 6) % 7;
    for (let k = 0; k < offset; k += 1) grid.append(el('div', 'yd empty'));
    const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    for (let d = 1; d <= days; d += 1) grid.append(yearDayCell(new Date(first.getFullYear(), first.getMonth(), d), todayKey));
    card.append(grid);
    months.push(card);
  }
  document.getElementById('year-months').replaceChildren(...months);

  const legend = [el('div', 'year-legend-title', 'Schüler')];
  [['privat', 'Privat'], ['plattform', 'Plattform']].forEach(([art, label]) => {
    const group = activeStudents().filter((s) => s.art === art);
    if (group.length === 0) return;
    legend.push(el('div', 'year-legend-group', label));
    group.forEach((s) => {
      const row = el('div', 'year-legend-row');
      const dot = el('span', 'yd-dot big');
      dot.style.setProperty('--c', s.farbe);
      row.append(dot, s.vorname);
      legend.push(row);
    });
  });
  document.getElementById('year-legend').replaceChildren(...legend);
}

function renderSchedule() {
  const isYear = scheduleMode === 'year';
  document.querySelector('#page-schedule .range-nav').hidden = isYear;
  document.querySelector('#page-schedule .schedule-layout').hidden = isYear;
  document.getElementById('year-view').hidden = !isYear;
  if (isYear) {
    editingBlocks = false;
    eyebrow.textContent = 'Die nächsten 12 Monate';
    modeButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.mode === scheduleMode));
    blockToggle.classList.remove('active');
    blockToggle.textContent = 'Zeiten blockieren';
    blockHint.hidden = true;
    renderExtraForm();
    renderYear();
    return;
  }
  eyebrow.textContent = `${formatTime(viewStart())} bis ${formatTime(DAY_END)} Uhr`;
  modeButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.mode === scheduleMode));
  blockToggle.classList.toggle('active', editingBlocks);
  blockToggle.textContent = editingBlocks ? 'Fertig' : 'Zeiten blockieren';
  blockHint.hidden = !editingBlocks;
  renderExtraForm();

  const lessons = weekLessons();
  renderWeekNav();
  renderWeekGrid(lessons);
  renderScheduleLegend();
  renderLessonDetail(lessons);
  renderFreeTimes(lessons);
}

function invoiceRow(inv) {
  const row = el('div', 'invoice-row');
  row.tabIndex = 0;
  if (selectedInvoice === inv.key) row.classList.add('selected');

  const nameCell = el('div');
  const name = el('div', 'student-name');
  const dot = el('span', 'tl-dot');
  dot.style.background = inv.student.farbe;
  name.append(dot, fullName(inv.student));
  nameCell.append(name, el('div', 'student-meta', monthLabel(inv.monat)));
  if (!inv.ready) nameCell.append(el('div', 'hand', 'Monat läuft noch'));

  const count = inv.records.length;
  const countCell = el('div', 'student-meta', `${count} ${count === 1 ? 'Stunde' : 'Stunden'}`);
  const sumCell = el('div', 'student-time', formatEuro(inv.cents / 100));
  const labels = { offen: 'offen', verschickt: 'verschickt', bezahlt: 'bezahlt' };
  const statusCell = el('div');
  statusCell.append(el('span', `inv-status ${inv.status}`, labels[inv.status]));

  row.append(nameCell, countCell, sumCell, statusCell);

  const toggle = () => {
    selectedInvoice = selectedInvoice === inv.key ? null : inv.key;
    renderInvoices();
  };
  row.addEventListener('click', toggle);
  row.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') toggle();
  });
  return row;
}

function paidDate(inv) {
  return inv.status === 'bezahlt' && inv.saved && inv.saved.bezahltAm ? new Date(inv.saved.bezahltAm) : null;
}

function invoiceYears(list) {
  const current = new Date().getFullYear();
  const years = list.flatMap((inv) => [Number(inv.monat.slice(0, 4)), paidDate(inv) ? paidDate(inv).getFullYear() : current]);
  return { min: Math.min(current, ...years), max: current };
}

function renderIncomeChart(list) {
  const months = Array.from({ length: 12 }, () => 0);
  list.forEach((inv) => {
    const paid = paidDate(inv);
    if (paid && paid.getFullYear() === invoiceYear) months[paid.getMonth()] += inv.cents;
  });
  const max = Math.max(...months, 1);
  const now = new Date();
  incomeChart.replaceChildren(...months.map((cents, index) => {
    const col = el('div', 'income-col');
    if (invoiceYear === now.getFullYear() && index === now.getMonth()) col.classList.add('current');
    const date = new Date(invoiceYear, index, 1);
    col.title = `${monthName(date)} ${invoiceYear}: ${formatEuro(cents / 100)}`;
    const value = el('span', 'income-value', cents > 0 ? formatEuro(Math.round(cents / 100)).replace(',00', '') : '');
    const track = el('div', 'income-track');
    const bar = el('div', 'income-bar');
    bar.style.height = `${(cents / max) * 100}%`;
    track.append(bar);
    col.append(value, track, el('span', 'income-month', shortMonth(date)));
    return col;
  }));
}

function renderInvoices() {
  const list = allInvoices();
  const sum = (items) => formatEuro(items.reduce((total, inv) => total + inv.cents, 0) / 100);
  const range = invoiceYears(list);
  invoiceYear = Math.min(Math.max(invoiceYear, range.min), range.max);

  statOffen.textContent = sum(list.filter((inv) => inv.status === 'offen'));
  statVerschickt.textContent = sum(list.filter((inv) => inv.status === 'verschickt'));
  statBezahlt.textContent = sum(list.filter((inv) => paidDate(inv) && paidDate(inv).getFullYear() === invoiceYear));
  statYear.textContent = String(invoiceYear);
  yearLabel.textContent = String(invoiceYear);
  yearPrev.disabled = invoiceYear <= range.min;
  yearNext.disabled = invoiceYear >= range.max;
  renderIncomeChart(list);

  filterButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.filter === invoiceFilter));

  const nodes = [];
  const section = (title, items, hint) => {
    if (items.length === 0) return;
    const head = el('div', 'inv-section-head');
    head.append(el('span', 'inv-section-title', title), el('span', 'ov-count', String(items.length)));
    if (hint) head.append(el('span', 'inv-section-hint', hint));
    head.append(el('span', 'inv-section-sum', sum(items)));
    const box = el('div', 'inv-section');
    items.forEach((inv) => {
      box.append(invoiceRow(inv));
      if (selectedInvoice === inv.key) {
        const holder = el('div', 'invoice-open');
        holder.append(invoiceEditor(inv, [['offen', 'Offen'], ['verschickt', 'Verschickt'], ['bezahlt', 'Bezahlt']], renderInvoices));
        box.append(holder);
      }
    });
    nodes.push(head, box);
  };

  let shownCount = 0;
  if (invoiceFilter === 'bezahlt') {
    const paid = list.filter((inv) => inv.status === 'bezahlt' && (paidDate(inv) ? paidDate(inv).getFullYear() : Number(inv.monat.slice(0, 4))) === invoiceYear);
    const months = [...new Set(paid.map((inv) => inv.monat))].sort((a, b) => b.localeCompare(a));
    months.forEach((monat) => section(monthLabel(monat), paid.filter((inv) => inv.monat === monat)));
    shownCount = paid.length;
    invoicesEmpty.textContent = `Keine bezahlten Rechnungen in ${invoiceYear}.`;
  } else {
    const toSend = list.filter((inv) => inv.status === 'offen' && inv.ready);
    const waiting = list.filter((inv) => inv.status === 'verschickt');
    const running = list.filter((inv) => inv.status === 'offen' && !inv.ready);
    section('Zu verschicken', toSend, 'Monat ist abgeschlossen');
    section('Warten auf Zahlung', waiting, 'schon verschickt');
    section('Laufender Monat', running, 'kommt noch dazu');
    shownCount = toSend.length + waiting.length + running.length;
    invoicesEmpty.textContent = list.length === 0
      ? 'Noch keine Rechnungen. Sobald du Privatstunden bestätigst, erscheinen sie hier.'
      : 'Alles bezahlt. Gerade ist keine Rechnung offen.';
  }

  invoiceList.replaceChildren(...nodes);
  invoiceList.hidden = shownCount === 0;
  invoicesEmpty.hidden = shownCount > 0;
}

function renderRegularity(student) {
  const reg = regularity(student, regRange);
  regButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.reg === regRange));

  if (reg.ohne === null && reg.mit === null) {
    regValue.replaceChildren(el('span', 'reg-none', 'Noch keine Stunden'), el('small', null, 'Sobald Stunden vorbei sind, siehst du hier, wie regelmäßig sie stattfinden.'));
  } else {
    const main = reg.ohne === null ? 'keine Angabe' : `${reg.ohne} %`;
    const second = reg.mit === null ? '' : ` · mit Ferien ${reg.mit} %`;
    regValue.replaceChildren(main, el('small', null, `regelmäßig ohne Ferien${second}`));
  }

  const labels = { da: 'stattgefunden', weg: 'vom Schüler abgesagt', ferien: 'Ferien pausiert', offen: 'noch nicht bestätigt' };
  regDots.replaceChildren(...reg.log.map((entry) => {
    const dot = el('span', `reg-dot ${entry.kind}`);
    dot.dataset.tip = `${shortDate(entry.date)}, ${entry.zeit} Uhr: ${labels[entry.kind]}`;
    return dot;
  }));

  const start = regStart(student, regRange);
  regNote.textContent = `Gezählt ab ${longDate(start)} ${start.getFullYear()}. Absagen von dir zählen nicht gegen den Schüler.`;
}

function examRow(exam, showName) {
  const student = data.students.find((s) => s.id === exam.studentId);
  const date = examDate(exam);
  const row = el('div', 'exam-row');
  row.tabIndex = 0;

  const dateCell = el('div', 'exam-date');
  dateCell.append(el('strong', null, String(date.getDate())), el('small', null, `${shortMonth(date)} ${date.getFullYear()}`));

  const info = el('div');
  const head = el('div', 'student-name');
  if (showName && student) {
    const dot = el('span', 'tl-dot');
    dot.style.background = student.farbe;
    head.append(dot, `${student.vorname} · `);
  }
  head.append(exam.art);
  const metaParts = [weekdayName(date), exam.themen].filter(Boolean);
  if (exam.dateien && exam.dateien.length > 0) metaParts.push(`📎 ${exam.dateien.length}`);
  info.append(head, el('div', 'student-meta', metaParts.join(' · ')));

  const right = el('div', 'exam-right');
  if (exam.note) {
    right.append(el('span', 'exam-grade', exam.note));
  } else if (exam.datum >= dayKey(new Date())) {
    right.append(el('span', 'hand exam-countdown', countdownText(daysUntil(exam))));
  } else {
    right.append(el('span', 'student-meta', 'Note fehlt'));
  }

  row.append(dateCell, info, right);
  const open = () => openExamForm(exam);
  row.addEventListener('click', open);
  row.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') open();
  });
  return row;
}

function renderExamFiles() {
  examFilesBox.replaceChildren(...examFiles.map((f) => {
    const row = el('div', 'exam-file');
    const name = el('button', 'exam-file-name', `📎 ${f.name}`);
    name.type = 'button';
    name.addEventListener('click', async () => {
      const error = await window.api.openFile(f.file);
      if (error) showAlert(`Die Datei konnte nicht geöffnet werden: ${error}`);
    });
    const remove = el('button', 'btn-icon', '×');
    remove.type = 'button';
    remove.setAttribute('aria-label', `${f.name} entfernen`);
    remove.addEventListener('click', () => {
      examFiles = examFiles.filter((x) => x.file !== f.file);
      if (examAdded.includes(f.file)) {
        examAdded = examAdded.filter((x) => x !== f.file);
        window.api.deleteFile(f.file);
      } else {
        examRemoved.push(f.file);
      }
      renderExamFiles();
    });
    row.append(name, remove);
    return row;
  }));
}

function updateExamHint() {
  examGradeHint.textContent = gradeHint(activeStudent(examStudent.value) || data.students.find((s) => s.id === examStudent.value));
}

function openExamForm(exam = null, studentId = null) {
  if (currentPage !== 'exams') openExams();
  examFormOpen = true;
  editingExamId = exam ? exam.id : null;
  examFiles = exam && exam.dateien ? [...exam.dateien] : [];
  examAdded = [];
  examRemoved = [];

  const options = activeStudents().map((s) => ({ value: s.id, text: fullName(s) }));
  if (exam && !activeStudent(exam.studentId)) {
    const old = data.students.find((s) => s.id === exam.studentId);
    if (old) options.push({ value: old.id, text: `${fullName(old)} (Archiv)` });
  }
  fillSelect(examStudent, options, false);

  const f = examForm.elements;
  examForm.reset();
  f.studentId.value = exam ? exam.studentId : (studentId || (options[0] && options[0].value) || '');
  f.datum.value = exam ? exam.datum : '';
  f.art.value = exam ? exam.art : 'Schulaufgabe';
  f.note.value = exam ? exam.note || '' : '';
  f.themen.value = exam ? exam.themen || '' : '';
  f.notiz.value = exam ? exam.notiz || '' : '';

  examFormTitle.textContent = exam ? 'Schulaufgabe bearbeiten' : 'Schulaufgabe eintragen';
  examDelete.hidden = !exam;
  updateExamHint();
  renderExamFiles();
  renderExams();
  examForm.scrollIntoView({ block: 'nearest' });
}

function closeExamForm() {
  examFormOpen = false;
  editingExamId = null;
  examFiles = [];
  examAdded = [];
  examRemoved = [];
  renderExams();
}

function renderExams() {
  examForm.hidden = !examFormOpen;
  examNew.classList.toggle('active', examFormOpen && !editingExamId);

  const upcoming = upcomingExams();
  const past = pastExams();
  examCount.textContent = '';

  const next = upcoming[0];
  examNext.hidden = !next;
  if (next) {
    const student = activeStudent(next.studentId);
    const date = examDate(next);
    const days = daysUntil(next);
    const big = el('div', 'exam-next-days', days <= 1 ? countdownText(days) : String(days));
    if (days > 1) big.append(el('small', null, 'Tage'));
    const text = el('div', 'exam-next-text');
    const heading = el('div', 'detail-title', `${student.vorname} `);
    heading.append(el('em', null, next.art));
    text.append(
      el('div', 'eyebrow', 'Nächste Schulaufgabe'),
      heading,
      el('div', 'student-meta', `${longDate(date)}${next.themen ? ` · ${next.themen}` : ''}`),
    );
    if (next.notiz) text.append(el('div', 'hand exam-next-note', next.notiz));
    if (next.dateien && next.dateien.length > 0) {
      const files = el('div', 'exam-files');
      next.dateien.forEach((f) => {
        const btn = el('button', 'exam-file-name', `📎 ${f.name}`);
        btn.addEventListener('click', async () => {
          const error = await window.api.openFile(f.file);
          if (error) showAlert(`Die Datei konnte nicht geöffnet werden: ${error}`);
        });
        files.append(btn);
      });
      text.append(files);
    }
    examNext.replaceChildren(big, text);
  }

  examUpcoming.replaceChildren(...(upcoming.length === 0
    ? [el('div', 'history-empty', 'Gerade steht keine Schulaufgabe an.')]
    : upcoming.map((e) => examRow(e, true))));
  renderPastExams(past);
}

function renderPastExams(past) {
  const current = schoolYear();
  const years = past.map((e) => schoolYear(examDate(e)));
  const minYear = Math.min(current, ...years);
  examYear = Math.min(Math.max(examYear, minYear), current);
  examYearLabel.textContent = `Schuljahr ${schoolYearLabel(examYear)}`;
  examYearPrev.disabled = examYear <= minYear;
  examYearNext.disabled = examYear >= current;

  const groups = new Map();
  past
    .filter((e) => schoolYear(examDate(e)) === examYear)
    .forEach((e) => {
      if (!groups.has(e.studentId)) groups.set(e.studentId, []);
      groups.get(e.studentId).push(e);
    });

  const blocks = [...groups.entries()]
    .map(([id, exams]) => ({ student: data.students.find((s) => s.id === id), exams }))
    .filter((g) => g.student)
    .sort((a, b) => byFirstName(a.student, b.student))
    .map(({ student, exams }) => {
      const block = el('div', 'past-block');
      const head = el('div', 'past-block-head');
      const name = el('div', 'past-block-name');
      const dot = el('span', 'tl-dot');
      dot.style.background = student.farbe;
      name.append(dot, fullName(student));
      const meta = examYear === current
        ? [student.klasse ? `Klasse ${student.klasse}` : null, student.schulform, student.archiviert ? 'archiviert' : null]
        : [student.archiviert ? 'archiviert' : null];
      head.append(name);
      const metaText = meta.filter(Boolean).join(' · ');
      if (metaText) head.append(el('div', 'student-meta', metaText));
      const list = el('div', 'exam-list');
      [...exams].sort((a, b) => a.datum.localeCompare(b.datum)).forEach((e) => list.append(examRow(e, false)));
      block.append(head, list);
      return block;
    });

  examPast.replaceChildren(...(blocks.length === 0
    ? [el('div', 'history-empty', `Keine vergangenen Schulaufgaben im Schuljahr ${schoolYearLabel(examYear)}.`)]
    : blocks));
}

function renderStudentExams(student) {
  const list = schulaufgaben()
    .filter((e) => e.studentId === student.id)
    .sort((a, b) => b.datum.localeCompare(a.datum));
  studentExams.replaceChildren(...(list.length === 0
    ? [el('div', 'history-empty', 'Noch keine Schulaufgaben eingetragen.')]
    : list.map((e) => examRow(e, false))));
}

const CLASS_LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];

function aufgaben() {
  return data.aufgaben || [];
}

function normalize(text) {
  return text.toLocaleLowerCase('de-DE').trim();
}

function allTags() {
  const tags = new Map();
  aufgaben().forEach((a) => a.tags.forEach((t) => {
    const key = normalize(t);
    if (!tags.has(key)) tags.set(key, { name: t, count: 0 });
    tags.get(key).count += 1;
  }));
  return [...tags.values()].sort((a, b) => a.name.localeCompare(b.name, 'de'));
}

const NO_THEME = '__sonstiges__';
let taskView = 'sammlung';

function isArchiv(task) {
  return Boolean(task.hausaufgabe);
}

function viewOf(task) {
  if (task.merkblatt) return 'merkblatt';
  return isArchiv(task) ? 'archiv' : 'sammlung';
}

function viewTasks() {
  return aufgaben().filter((a) => viewOf(a) === taskView);
}

function matchesSearch(task, words) {
  const haystack = normalize([task.titel, ...task.tags, task.notiz || '', task.url || '', ...taskDateien(task).map((f) => f.name)].join(' '));
  return words.every((w) => haystack.includes(w));
}

function themenList() {
  const source = Array.isArray(data.themen) ? data.themen : allTags().map((t) => t.name);
  return [...source].sort((a, b) => a.localeCompare(b, 'de'));
}

function hasTheme(task, name) {
  return task.tags.some((t) => normalize(t) === normalize(name));
}

function themeCount(name) {
  return aufgaben().filter((a) => hasTheme(a, name)).length;
}

function classText(klassen) {
  if (klassen.length === 0) return '';
  const sorted = [...klassen].sort((a, b) => a - b);
  const isRange = sorted.length > 2 && sorted.every((k, i) => i === 0 || k === sorted[i - 1] + 1);
  if (isRange) return `Klasse ${sorted[0]} bis ${sorted[sorted.length - 1]}`;
  return `Klasse ${sorted.join(', ')}`;
}

function searchWords() {
  return normalize(taskSearch.value).split(/\s+/).filter(Boolean);
}

function passesFilters(a) {
  return (taskClassFilter === null || a.klassen.length === 0 || a.klassen.includes(taskClassFilter))
    && taskTagFilter.every((tag) => (tag === NO_THEME ? a.tags.length === 0 : a.tags.some((t) => normalize(t) === tag)));
}

function filteredTasks() {
  const words = searchWords();
  const list = viewTasks().filter((a) => passesFilters(a) && matchesSearch(a, words));
  if (taskView === 'merkblatt') return viewTasks().filter((a) => matchesSearch(a, words)).sort((a, b) => a.titel.localeCompare(b.titel, 'de'));
  if (taskView === 'archiv') return list.sort((a, b) => (b.angelegt || '').localeCompare(a.angelegt || ''));
  return list.sort((a, b) => a.titel.localeCompare(b.titel, 'de'));
}

function otherViewHits() {
  const words = searchWords();
  if (taskView === 'merkblatt') return 0;
  if (words.length === 0 && taskClassFilter === null && taskTagFilter.length === 0) return 0;
  const counterpart = taskView === 'archiv' ? 'sammlung' : 'archiv';
  return aufgaben().filter((a) => viewOf(a) === counterpart && passesFilters(a) && matchesSearch(a, words)).length;
}

function archivRow(task) {
  const row = el('div', 'archiv-row');
  const files = taskDateien(task);
  const type = el('div', 'task-type file', files[0] ? fileKind(files[0].name) : 'PDF');
  const info = el('div', 'archiv-info');
  info.append(el('div', 'archiv-title', task.titel));
  const chips = el('div', 'task-card-tags');
  [...task.klassen].sort((a, b) => a - b).forEach((k) => chips.append(el('span', 'task-chip class', `Kl. ${k}`)));
  task.tags.forEach((t) => chips.append(el('span', 'task-chip', t)));
  if (task.tags.length === 0) chips.append(el('span', 'task-chip none', 'Sonstiges'));
  if (files.length > 1) chips.append(el('span', 'task-chip none', `${files.length} Dateien`));
  info.append(chips);

  const actions = el('div', 'archiv-actions');
  if (files.length > 0) {
    const open = el('button', 'btn btn-small btn-primary', 'Öffnen');
    open.addEventListener('click', () => openTaskFile(files[0]));
    actions.append(open);
  }
  const edit = el('button', 'btn btn-small', 'Bearbeiten');
  edit.addEventListener('click', () => openTaskForm(task));
  const promote = el('button', 'btn btn-small btn-quiet', 'In Sammlung übernehmen');
  promote.addEventListener('click', async () => {
    const saved = await persist(() => {
      const target = aufgaben().find((a) => a.id === task.id);
      if (target) delete target.hausaufgabe;
    });
    if (saved) renderTasks();
  });
  actions.append(edit, promote);

  row.append(type, info, actions);
  return row;
}

function merkblattRow(task) {
  const row = el('div', 'archiv-row merkblatt-row');
  const files = taskDateien(task);
  const type = el('div', 'task-type file', files[0] ? fileKind(files[0].name) : 'LINK');
  const info = el('div', 'archiv-info');
  info.append(el('div', 'archiv-title', task.titel));
  if (files.length > 1) {
    const chips = el('div', 'task-card-tags');
    chips.append(el('span', 'task-chip none', `${files.length} Dateien`));
    info.append(chips);
  }
  const actions = el('div', 'archiv-actions');
  if (files.length > 0 || task.url) {
    const open = el('button', 'btn btn-small btn-primary', 'Öffnen');
    open.addEventListener('click', () => (files.length > 0 ? openTaskFile(files[0]) : window.api.openLink(task.url)));
    actions.append(open);
  }
  const edit = el('button', 'btn btn-small', 'Bearbeiten');
  edit.addEventListener('click', () => openTaskForm(task));
  actions.append(edit);
  row.append(type, info, actions);
  return row;
}

function archivList(list) {
  const nodes = [];
  let current = null;
  let box = null;
  list.forEach((task) => {
    const key = (task.angelegt || '').slice(0, 7) || 'ohne';
    if (key !== current) {
      current = key;
      const label = key === 'ohne' ? 'Ohne Datum' : monthLabel(key);
      nodes.push(el('div', 'archiv-month', label));
      box = el('div', 'archiv-box');
      nodes.push(box);
    }
    box.append(archivRow(task));
  });
  return nodes;
}

function pill(text, active, onClick) {
  const btn = el('button', 'class-pill', text);
  btn.type = 'button';
  if (active) btn.classList.add('active');
  btn.addEventListener('click', onClick);
  return btn;
}

function renderTaskFilters() {
  const used = new Set(viewTasks().flatMap((a) => a.klassen));
  const lowest = Math.min(5, ...used);
  const levels = CLASS_LEVELS.filter((k) => k >= lowest);
  classFilter.replaceChildren(...levels.map((k) => {
    const btn = el('button', 'class-cell', String(k));
    btn.type = 'button';
    btn.classList.toggle('active', taskClassFilter === k);
    btn.classList.toggle('unused', !used.has(k));
    btn.addEventListener('click', () => {
      taskClassFilter = taskClassFilter === k ? null : k;
      renderTasks();
    });
    return btn;
  }));

  const tags = themenList().map((name) => ({ name, count: viewTasks().filter((a) => hasTheme(a, name)).length }));
  const noTheme = viewTasks().filter((a) => a.tags.length === 0).length;
  const topic = (label, count, active, onClick) => {
    const btn = el('button', `topic-item${active ? ' active' : ''}`);
    btn.type = 'button';
    btn.append(el('span', null, label), el('small', null, String(count)));
    btn.addEventListener('click', onClick);
    return btn;
  };
  tagFilter.replaceChildren(...(tags.length === 0 && noTheme === 0
    ? [el('div', 'student-meta', 'Noch keine Themen.')]
    : [
      topic('Alle Themen', viewTasks().length, taskTagFilter.length === 0, () => {
        taskTagFilter = [];
        renderTasks();
      }),
      ...tags.map((tag) => {
        const key = normalize(tag.name);
        return topic(tag.name, tag.count, taskTagFilter.includes(key), () => {
          taskTagFilter = taskTagFilter.includes(key) ? taskTagFilter.filter((t) => t !== key && t !== NO_THEME) : [...taskTagFilter.filter((t) => t !== NO_THEME), key];
          renderTasks();
        });
      }),
      ...(noTheme > 0 ? [topic('Sonstiges', noTheme, taskTagFilter.includes(NO_THEME), () => {
        taskTagFilter = taskTagFilter.includes(NO_THEME) ? [] : [NO_THEME];
        renderTasks();
      })] : []),
    ]));
}

function filterChip(text, onRemove) {
  const chip = el('button', 'filter-chip');
  chip.type = 'button';
  chip.append(text, el('b', null, '×'));
  chip.addEventListener('click', onRemove);
  return chip;
}

function renderTaskActive(count, total) {
  const nodes = [];
  const archiv = taskView === 'archiv';
  if (taskView === 'merkblatt') {
    if (total === 0) nodes.push('Noch keine Merkblätter.');
    else nodes.push(`${count} ${count === 1 ? 'Merkblatt' : 'Merkblätter'}`);
  } else if (total === 0) {
    nodes.push(archiv ? 'Noch keine Hausaufgaben abgelegt. Mit „+ Hausaufgabe“ legst du dein erstes PDF ab.' : 'Noch keine Aufgaben gespeichert.');
  } else {
    nodes.push(archiv ? `${count} ${count === 1 ? 'Hausaufgabe' : 'Hausaufgaben'}` : `${count} ${count === 1 ? 'Aufgabe' : 'Aufgaben'}`);
    if (taskClassFilter !== null || taskTagFilter.length > 0) {
      nodes.push(' für');
      if (taskClassFilter !== null) {
        nodes.push(filterChip(`Klasse ${taskClassFilter}`, () => {
          taskClassFilter = null;
          renderTasks();
        }));
      }
      taskTagFilter.forEach((key) => {
        const tag = allTags().find((t) => normalize(t.name) === key);
        nodes.push(filterChip(key === NO_THEME ? 'Sonstiges' : (tag ? tag.name : key), () => {
          taskTagFilter = taskTagFilter.filter((t) => t !== key);
          renderTasks();
        }));
      });
    }
  }
  const other = otherViewHits();
  if (other > 0) {
    const link = el('button', 'other-hits', archiv
      ? `Auch ${other} ${other === 1 ? 'Treffer' : 'Treffer'} in der Sammlung ›`
      : `Auch ${other} ${other === 1 ? 'Treffer' : 'Treffer'} im Hausaufgaben-Archiv ›`);
    link.type = 'button';
    link.addEventListener('click', () => setTaskView(archiv ? 'sammlung' : 'archiv'));
    nodes.push(link);
  }
  taskCount.replaceChildren(...nodes);
}

function fileKind(name) {
  const ext = (name.split('.').pop() || '').toLowerCase();
  if (['png', 'jpg', 'jpeg', 'heic', 'gif', 'webp'].includes(ext)) return 'BILD';
  if (['doc', 'docx', 'pages'].includes(ext)) return 'DOC';
  if (ext === 'pdf') return 'PDF';
  return ext ? ext.slice(0, 4).toUpperCase() : 'DATEI';
}

function linkIcon() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2.2');
  svg.setAttribute('stroke-linecap', 'round');
  ['M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1', 'M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1'].forEach((d) => {
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', d);
    svg.append(path);
  });
  return svg;
}

function hostName(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch (error) {
    return url;
  }
}

function cleanUrl(text) {
  if (!text) return null;
  const withProtocol = /^https?:\/\//i.test(text) ? text : `https://${text}`;
  try {
    return new URL(withProtocol).href;
  } catch (error) {
    return undefined;
  }
}

function taskDateien(task) {
  if (task.dateien) return task.dateien;
  return task.datei ? [task.datei] : [];
}

async function openTaskFile(file) {
  const error = await window.api.openFile(file.file);
  if (error) showAlert(`Die Datei konnte nicht geöffnet werden: ${error}`);
}

function taskCard(task) {
  const card = el('article', 'task-card');
  const files = taskDateien(task);

  const head = el('div', 'task-card-head');
  let type;
  let sub;
  if (files.length > 1) {
    type = el('div', 'task-type multi', String(files.length));
    sub = `${files.length} Dateien`;
  } else if (files.length === 1 && !task.url) {
    type = el('div', 'task-type file', fileKind(files[0].name));
    sub = files[0].name;
  } else {
    type = el('div', 'task-type link');
    type.append(linkIcon());
    sub = hostName(task.url);
    if (files.length === 1) sub = `${sub} · 1 Datei`;
  }
  const titleBox = el('div', 'task-card-text');
  titleBox.append(el('div', 'task-card-title', task.titel), el('div', 'task-card-sub', sub));
  head.append(type, titleBox);
  card.append(head);

  const tags = el('div', 'task-card-tags');
  if (task.tags.length === 0) tags.append(el('span', 'task-chip none', 'Sonstiges'));
  [...task.klassen].sort((a, b) => a - b).forEach((k) => tags.append(el('span', 'task-chip class', `Kl. ${k}`)));
  task.tags.forEach((t) => {
    const chip = el('button', 'task-chip', t);
    chip.type = 'button';
    chip.addEventListener('click', () => {
      const key = normalize(t);
      if (!taskTagFilter.includes(key)) taskTagFilter = [...taskTagFilter, key];
      renderTasks();
    });
    tags.append(chip);
  });
  card.append(tags);

  if (task.notiz) card.append(el('div', 'task-card-note', task.notiz));

  const fileList = el('div', 'task-card-files');
  fileList.hidden = true;
  files.forEach((f) => {
    const btn = el('button', 'exam-file-name', `📎 ${f.name}`);
    btn.type = 'button';
    btn.addEventListener('click', () => openTaskFile(f));
    fileList.append(btn);
  });

  const foot = el('div', 'task-card-foot');
  const showFiles = files.length > 1 || (files.length === 1 && task.url);
  if (task.url || files.length === 1) {
    const open = el('button', 'btn btn-small btn-primary', 'Öffnen');
    open.addEventListener('click', async () => {
      try {
        if (task.url) await window.api.openLink(task.url);
        else await openTaskFile(files[0]);
      } catch (error) {
        showAlert(`Konnte nicht geöffnet werden: ${error.message}`);
      }
    });
    foot.append(open);
  }
  if (showFiles) {
    const toggle = el('button', `btn btn-small${task.url ? '' : ' btn-primary'}`, 'Dateien ›');
    toggle.addEventListener('click', () => {
      fileList.hidden = !fileList.hidden;
      toggle.textContent = fileList.hidden ? 'Dateien ›' : 'Dateien ⌄';
    });
    foot.append(toggle);
  }
  const edit = el('button', 'btn btn-small', 'Bearbeiten');
  edit.addEventListener('click', () => openTaskForm(task));
  foot.append(edit);
  if (task.url) {
    const copy = el('button', 'btn btn-small btn-quiet', 'Link kopieren');
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(task.url);
        copy.textContent = 'Kopiert!';
      } catch (error) {
        copy.textContent = 'Hat nicht geklappt';
      }
      setTimeout(() => {
        copy.textContent = 'Link kopieren';
      }, 2000);
    });
    foot.append(copy);
  }

  card.append(fileList, foot);
  return card;
}

function renderTasks() {
  taskForm.hidden = !taskFormOpen;
  taskModal.hidden = !taskFormOpen;
  renderTaskFilters();

  const archiv = taskView === 'archiv';
  document.querySelectorAll('[data-taskview]').forEach((btn) => btn.classList.toggle('active', btn.dataset.taskview === taskView));
  const merkblatt = taskView === 'merkblatt';
  taskNew.textContent = merkblatt ? '+ Merkblatt' : (archiv ? '+ Hausaufgabe' : '+ Aufgabe');
  taskList.classList.toggle('archiv-mode', archiv || merkblatt);
  document.querySelector('.tasks-layout').classList.toggle('no-sidebar', merkblatt);
  taskSearch.placeholder = merkblatt ? 'Merkblatt suchen' : 'Suchen nach Titel, Thema oder Dateiname';

  const list = filteredTasks();
  const total = viewTasks().length;
  renderTaskActive(list.length, total);

  let nodes;
  if (list.length === 0 && total > 0) nodes = [el('div', 'history-empty', 'Nichts gefunden. Probier ein anderes Wort oder nimm einen Filter weg.')];
  else if (merkblatt) {
    const box = el('div', 'archiv-box');
    box.append(...list.map(merkblattRow));
    nodes = list.length > 0 ? [box] : [];
  }
  else nodes = archiv ? archivList(list) : list.map(taskCard);
  taskList.replaceChildren(...nodes);
}

function setTaskView(view) {
  taskView = view;
  taskClassFilter = null;
  taskTagFilter = [];
  renderTasks();
}

document.querySelectorAll('[data-taskview]').forEach((btn) => btn.addEventListener('click', () => setTaskView(btn.dataset.taskview)));

function renderTagChips() {
  const names = [...themenList()];
  taskTags.forEach((t) => {
    if (!names.some((n) => normalize(n) === normalize(t))) names.push(t);
  });
  names.sort((a, b) => a.localeCompare(b, 'de'));
  tagChips.replaceChildren(...(names.length === 0
    ? [el('span', 'student-meta', 'Noch keine Themen. Leg sie unter „Themen verwalten“ an.')]
    : names.map((name) => {
      const on = taskTags.some((x) => normalize(x) === normalize(name));
      const btn = el('button', `theme-pick${on ? ' active' : ''}`, name);
      btn.type = 'button';
      btn.addEventListener('click', () => {
        taskTags = on ? taskTags.filter((x) => normalize(x) !== normalize(name)) : [...taskTags, name];
        renderTagChips();
      });
      return btn;
    })));
}

const themeModal = document.getElementById('theme-modal');
const themeListBox = document.getElementById('theme-list');
const themeNew = document.getElementById('theme-new');

function afterThemeChange() {
  renderThemeList();
  renderTasks();
  if (taskFormOpen) renderTagChips();
}

function renderThemeList() {
  const names = themenList();
  themeListBox.replaceChildren(...(names.length === 0
    ? [el('div', 'student-meta', 'Noch keine Themen angelegt.')]
    : names.map((name) => {
      const row = el('div', 'theme-row');
      const input = el('input', 'theme-name');
      input.type = 'text';
      input.value = name;
      input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          input.blur();
        }
        if (event.key === 'Escape') {
          event.stopPropagation();
          input.value = name;
          input.blur();
        }
      });
      input.addEventListener('change', () => renameTheme(name, input.value.trim()));
      const count = themeCount(name);
      const remove = el('button', 'btn-icon', '×');
      remove.type = 'button';
      remove.title = 'Thema löschen';
      remove.addEventListener('click', () => deleteTheme(name));
      row.append(input, el('span', 'student-meta', count === 1 ? '1 Aufgabe' : `${count} Aufgaben`), remove);
      return row;
    })));
}

function swapKey(list, oldKey, newKey) {
  return [...new Set(list.map((k) => (k === oldKey ? newKey : k)))];
}

async function renameTheme(oldName, newName) {
  if (!newName || newName === oldName) {
    renderThemeList();
    return;
  }
  const target = themenList().find((n) => n !== oldName && normalize(n) === normalize(newName));
  if (target) {
    const ok = await askConfirm(`„${oldName}“ und „${target}“ zusammenlegen? Alle Aufgaben mit „${oldName}“ bekommen dann „${target}“.`, 'Zusammenlegen');
    if (!ok) {
      renderThemeList();
      return;
    }
  }
  const finalName = target || newName;
  const saved = await persist(() => {
    const list = themenList().filter((n) => n !== oldName && normalize(n) !== normalize(finalName));
    data.themen = [...list, finalName];
    aufgaben().forEach((a) => {
      if (!hasTheme(a, oldName)) return;
      a.tags = [...a.tags.filter((t) => normalize(t) !== normalize(oldName) && normalize(t) !== normalize(finalName)), finalName];
    });
  });
  if (saved) {
    taskTagFilter = swapKey(taskTagFilter, normalize(oldName), normalize(finalName));
    taskTags = swapKey(taskTags.map((t) => (normalize(t) === normalize(oldName) ? finalName : t)), finalName, finalName);
  }
  afterThemeChange();
}

async function deleteTheme(name) {
  const count = themeCount(name);
  if (count > 0) {
    const ok = await askConfirm(`Thema „${name}“ löschen? Es wird bei ${count === 1 ? '1 Aufgabe' : `${count} Aufgaben`} entfernt. Die Aufgaben selbst bleiben.`, 'Löschen');
    if (!ok) return;
  }
  const saved = await persist(() => {
    data.themen = themenList().filter((n) => n !== name);
    aufgaben().forEach((a) => {
      if (hasTheme(a, name)) a.tags = a.tags.filter((t) => normalize(t) !== normalize(name));
    });
  });
  if (saved) {
    taskTagFilter = taskTagFilter.filter((k) => k !== normalize(name));
    taskTags = taskTags.filter((t) => normalize(t) !== normalize(name));
  }
  afterThemeChange();
}

async function addTheme() {
  const name = themeNew.value.trim();
  if (!name) return;
  if (themenList().some((n) => normalize(n) === normalize(name))) {
    themeNew.value = '';
    return;
  }
  const saved = await persist(() => {
    data.themen = [...themenList(), name];
  });
  if (saved) themeNew.value = '';
  afterThemeChange();
  themeNew.focus();
}

function openThemeManager() {
  themeNew.value = '';
  renderThemeList();
  themeModal.hidden = false;
  themeNew.focus();
}

function closeThemeManager() {
  themeModal.hidden = true;
}

document.getElementById('theme-manage').addEventListener('click', openThemeManager);
document.getElementById('theme-manage-form').addEventListener('click', openThemeManager);
document.getElementById('theme-close').addEventListener('click', closeThemeManager);
document.getElementById('theme-add').addEventListener('click', addTheme);
themeNew.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    addTheme();
  }
});
async function resetAllThemes() {
  const count = aufgaben().filter((a) => a.tags.length > 0).length;
  const question = `Alle Themen zurücksetzen? Die Themen werden bei ${count === 1 ? '1 Aufgabe' : `${count} Aufgaben`} entfernt und die Themenliste wird geleert. Deine Aufgaben mit Dateien, Links und Notizen bleiben alle erhalten und stehen danach unter „Sonstiges“. Vorher legt die App eine eigene Sicherung an.`;
  if (!(await askConfirm(question, 'Zurücksetzen'))) return;
  let file;
  try {
    file = await window.api.backupSnapshot('themen-reset');
  } catch (error) {
    showAlert(`Die Sicherung hat nicht geklappt, deshalb wurde nichts geändert: ${error.message}`);
    return;
  }
  const saved = await persist(() => {
    data.themen = [];
    aufgaben().forEach((a) => {
      a.tags = [];
    });
  });
  if (!saved) return;
  taskTagFilter = [];
  taskTags = [];
  afterThemeChange();
  const name = String(file).split('/').pop();
  showAlert(`Erledigt. Alle Aufgaben stehen jetzt unter „Sonstiges“. Die Sicherung von vorher heißt „${name}“ und liegt in deinem Backup-Ordner.`);
}

document.getElementById('theme-reset').addEventListener('click', resetAllThemes);

themeModal.addEventListener('mousedown', (event) => {
  if (event.target === themeModal) closeThemeManager();
});

function addTagFromEntry() {
  const parts = tagEntry.value.split(',').map((p) => p.trim()).filter(Boolean);
  parts.forEach((part) => {
    const existing = allTags().find((t) => normalize(t.name) === normalize(part));
    const name = existing ? existing.name : part;
    if (!taskTags.some((x) => normalize(x) === normalize(name))) taskTags.push(name);
  });
  tagEntry.value = '';
  renderTagChips();
}

function renderTaskClasses() {
  taskClassesBox.replaceChildren(...CLASS_LEVELS.map((k) => pill(String(k), taskClasses.includes(k), () => {
    taskClasses = taskClasses.includes(k) ? taskClasses.filter((x) => x !== k) : [...taskClasses, k];
    renderTaskClasses();
  })));
}

function renderTaskFile() {
  taskAttach.hidden = taskFiles.length >= MAX_TASK_FILES;
  taskFileCount.textContent = taskFiles.length > 0 ? `${taskFiles.length} von ${MAX_TASK_FILES}` : '';
  taskFileBox.replaceChildren(...taskFiles.map((file) => {
    const row = el('div', 'exam-file');
    const name = el('button', 'exam-file-name', `📎 ${file.name}`);
    name.type = 'button';
    name.addEventListener('click', () => openTaskFile(file));
    const remove = el('button', 'btn-icon', '×');
    remove.type = 'button';
    remove.setAttribute('aria-label', 'Datei entfernen');
    remove.addEventListener('click', () => {
      if (taskFilesAdded.includes(file.file)) {
        window.api.deleteFile(file.file);
        taskFilesAdded = taskFilesAdded.filter((f) => f !== file.file);
      } else {
        taskFilesRemoved.push(file.file);
      }
      taskFiles = taskFiles.filter((f) => f.file !== file.file);
      renderTaskFile();
    });
    row.append(name, remove);
    return row;
  }));
}

function openTaskForm(task = null) {
  taskFormOpen = true;
  editingTaskId = task ? task.id : null;
  taskTags = task ? [...task.tags] : [];
  taskClasses = task ? [...task.klassen] : [];
  taskFiles = task ? taskDateien(task).map((f) => ({ ...f })) : [];
  taskFilesAdded = [];
  taskFilesRemoved = [];

  taskForm.reset();
  const f = taskForm.elements;
  f.titel.value = task ? task.titel : '';
  f.url.value = task ? task.url || '' : '';
  f.notiz.value = task ? task.notiz || '' : '';
  tagEntry.value = '';

  const formView = task ? viewOf(task) : taskView;
  const asMerkblatt = formView === 'merkblatt';
  document.getElementById('task-theme-field').hidden = asMerkblatt;
  document.getElementById('task-class-field').hidden = asMerkblatt;
  if (asMerkblatt) taskFormTitle.textContent = task ? 'Merkblatt bearbeiten' : 'Merkblatt ablegen';
  else taskFormTitle.textContent = formView === 'archiv'
    ? (task ? 'Hausaufgabe bearbeiten' : 'Hausaufgabe ablegen')
    : (task ? 'Aufgabe bearbeiten' : 'Aufgabe hinzufügen');
  taskDelete.hidden = !task;
  renderTagChips();
  renderTaskClasses();
  renderTaskFile();
  renderTasks();
  f.titel.focus();
}

function closeTaskForm() {
  taskFormOpen = false;
  editingTaskId = null;
  renderTasks();
}

function renderHistory(student) {
  const records = stunden()
    .filter((r) => r.studentId === student.id)
    .sort((a, b) => b.datum.localeCompare(a.datum) || b.zeit.localeCompare(a.zeit));

  if (records.length === 0) {
    lessonHistory.replaceChildren(el('div', 'history-empty', 'Noch keine Stunden erfasst.'));
    return;
  }

  lessonHistory.replaceChildren(...records.map((record) => {
    const row = el('div', 'history-row');
    let statusText = `${record.dauer} Min`;
    if (record.abgesagtVon === 'nichtErschienen') statusText = 'nicht erschienen';
    else if (record.status === 'ausgefallen') statusText = `ausgefallen (${record.abgesagtVon === 'ich' ? 'ich' : 'Schüler'})`;
    row.append(
      el('span', 'history-date', shortDate(parseDay(record.datum))),
      record.status === 'stattgefunden' && (record.art === 'privat' || student.art === 'privat')
        ? lengthSelect(record, () => renderHistory(student))
        : el('span', `history-status ${record.status}`, statusText),
      record.status === 'stattgefunden' ? topicInput(record) : el('span', null, record.thema || ''),
      el('span', 'history-price', record.preis ? formatEuro(record.preis) : ''),
    );
    return row;
  }));
}

function renderNachhol(student) {
  const stand = nachholStand(student);
  nachholCount.replaceChildren(nachholNumber(stand), el('small', null, nachholLabel(stand)));

  const rows = nachholEvents(student).map((event) => {
    const row = el('div', 'nachhol-row');
    const sign = event.delta > 0 ? '+' : '−';
    row.append(
      el('span', `nachhol-delta ${event.delta > 0 ? 'plus' : 'minus'}`, `${sign}${Math.abs(event.delta)}`),
      el('span', 'history-date', shortDate(parseDay(event.datum))),
      el('span', null, event.text),
    );
    return row;
  });

  const startRow = el('div', 'nachhol-row');
  startRow.append(
    el('span', 'nachhol-delta', String(student.nachholStart || 0)),
    el('span', 'history-date', 'Start'),
    el('span', null, 'beim Anlegen eingetragen'),
  );

  nachholHistory.replaceChildren(...rows, startRow);
}

async function addNachholKorrektur(delta) {
  const student = data.students.find((s) => s.id === editingId);
  if (!student) return;
  const saved = await persist(() => {
    data.nachholKorrekturen = [...nachholKorrekturen(), {
      id: crypto.randomUUID(),
      studentId: student.id,
      datum: dayKey(new Date()),
      delta,
    }];
  });
  if (saved) renderStudentProfile(data.students.find((s) => s.id === editingId));
}

function fillSelect(select, options, withEmpty) {
  select.replaceChildren();
  if (withEmpty) select.append(new Option('keine Angabe', ''));
  options.forEach((option) => select.append(new Option(option.text, option.value)));
}

function updateLand() {
  const info = LAENDER[form.elements.land.value];
  regionLabel.textContent = info.regionLabel;
  fillSelect(regionSelect, info.regionen.map((r) => ({ value: r.code, text: r.name })), true);
  fillSelect(schulformSelect, info.schulformen.map((s) => ({ value: s, text: s })), false);
}

function updateArt() {
  const isPrivat = form.elements.art.value === 'privat';
  privatFields.hidden = !isPrivat;
  plattformFields.hidden = isPrivat;
  if (!editingId) form.elements.hausaufgaben.checked = !isPrivat;
}

function updatePrice() {
  const minutes = Number(form.elements.dauer.value);
  const own = Number(form.elements.stundensatz.value);
  const rate = own > 0 ? own : data.settings.hourlyRate;
  form.elements.stundensatz.placeholder = `${String(data.settings.hourlyRate).replace('.', ',')} € Standard`;
  pricePreview.textContent = `${formatEuro(priceFor(minutes, rate))} pro Stunde`;
}

form.elements.stundensatz.addEventListener('input', updatePrice);

function updateRatePreview() {
  const rate = Number(settingsForm.elements.hourlyRate.value);
  if (!Number.isFinite(rate) || rate < 0) {
    ratePreview.textContent = 'Bitte gib einen gültigen Betrag ein.';
    return;
  }
  ratePreview.textContent = `Eine 50-Minuten-Stunde kostet damit ${formatEuro(priceFor(50, rate))}, eine 45-Minuten-Stunde ${formatEuro(priceFor(45, rate))}.`;
}

function addTermin(termin = null) {
  const row = terminTemplate.content.firstElementChild.cloneNode(true);
  if (termin) {
    row.querySelector('[name="tag"]').value = String(termin.tag);
    row.querySelector('[name="zeit"]').value = termin.zeit;
  }
  row.querySelector('.remove-termin').addEventListener('click', () => row.remove());
  termine.append(row);
}

function nextFreeColor() {
  const used = activeStudents().filter((s) => s.id !== editingId).map((s) => s.farbe.toLowerCase());
  return COLORS.find((c) => !used.includes(c.toLowerCase())) || COLORS[activeStudents().length % COLORS.length];
}

async function redistributeColors() {
  const students = activeStudents().sort((a, b) => (a.art === b.art ? 0 : a.art === 'privat' ? -1 : 1) || byFirstName(a, b));
  if (students.length === 0) return;
  const ok = await askConfirm(`Alle ${students.length} Schüler bekommen neue, gut unterscheidbare Farben. Danach kannst du einzelne Farben wie gewohnt im Schülerformular ändern. Vorher wird automatisch eine Sicherung angelegt.`, 'Neu verteilen');
  if (!ok) return;
  try {
    await window.api.backupSnapshot('farben');
  } catch (error) {
    showAlert(`Die Sicherung hat nicht geklappt, deshalb wurde nichts geändert: ${error.message}`);
    return;
  }
  const saved = await persist(() => {
    students.forEach((s, i) => {
      const target = data.students.find((t) => t.id === s.id);
      if (target) target.farbe = COLORS[i % COLORS.length];
    });
  });
  if (saved) showAlert('Die neuen Farben sind gespeichert.');
}

function renderColorSwatches() {
  const used = activeStudents().filter((s) => s.id !== editingId);
  const buttons = COLORS.map((color) => {
    const btn = el('button', 'color-swatch');
    btn.type = 'button';
    btn.style.setProperty('--c', color);
    const owner = used.find((s) => s.farbe.toLowerCase() === color.toLowerCase());
    btn.title = owner ? `schon bei ${owner.vorname}` : 'frei';
    if (owner) btn.classList.add('taken');
    if (formColor && formColor.toLowerCase() === color.toLowerCase()) btn.classList.add('active');
    btn.addEventListener('click', () => {
      formColor = color;
      renderColorSwatches();
    });
    return btn;
  });
  const custom = el('label', 'color-swatch custom');
  custom.title = 'Eigene Farbe';
  const input = el('input');
  input.type = 'color';
  input.value = formColor || '#000000';
  if (formColor && !COLORS.some((c) => c.toLowerCase() === formColor.toLowerCase())) {
    custom.classList.add('active');
    custom.style.setProperty('--c', formColor);
  }
  input.addEventListener('input', () => {
    formColor = input.value;
    custom.classList.add('active');
    custom.style.setProperty('--c', formColor);
    colorSwatches.querySelectorAll('.color-swatch:not(.custom)').forEach((b) => b.classList.remove('active'));
  });
  custom.append(input);
  colorSwatches.replaceChildren(...buttons, custom);
}

function resetForm() {
  form.reset();
  formColor = nextFreeColor();
  renderColorSwatches();
  termine.replaceChildren();
  addTermin();
  updateLand();
  updateArt();
  updatePrice();
  artField.hidden = !plattformOn();
}

function fillForm(student) {
  const f = form.elements;
  f.vorname.value = student.vorname;
  f.nachname.value = student.nachname;
  f.geburtstag.value = student.geburtstag || '';
  formColor = student.farbe;
  renderColorSwatches();
  f.land.value = student.land;
  updateLand();
  f.region.value = student.region || '';
  f.schulform.value = student.schulform;
  f.klasse.value = student.klasse ?? '';
  f.art.value = student.art;
  updateArt();
  f.hausaufgaben.checked = Boolean(student.hausaufgaben);
  if (student.art === 'privat') {
    f.dauer.value = String(student.dauer);
    f.rechnungAn.value = student.rechnungAn || '';
    f.stundensatz.value = student.stundensatz || '';
  } else {
    f.nachholStart.value = student.nachholStart;
  }
  updatePrice();
  termine.replaceChildren();
  student.termine.forEach((termin) => addTermin(termin));
  if (student.termine.length === 0) addTermin();
}

function readTermine() {
  return [...termine.querySelectorAll('.termin-row')]
    .map((row) => ({
      tag: Number(row.querySelector('[name="tag"]').value),
      zeit: row.querySelector('[name="zeit"]').value,
    }))
    .filter((termin) => termin.zeit);
}

function readForm() {
  const f = form.elements;
  const art = f.art.value;
  return {
    vorname: f.vorname.value.trim(),
    nachname: f.nachname.value.trim(),
    geburtstag: f.geburtstag.value || null,
    land: f.land.value,
    region: f.region.value || null,
    schulform: f.schulform.value,
    klasse: f.klasse.value ? Number(f.klasse.value) : null,
    art,
    dauer: art === 'privat' ? Number(f.dauer.value) : 45,
    rechnungAn: art === 'privat' ? f.rechnungAn.value.trim() : null,
    stundensatz: art === 'privat' && Number(f.stundensatz.value) > 0 ? Number(f.stundensatz.value) : null,
    nachholStart: art === 'plattform' ? Number(f.nachholStart.value) : 0,
    termine: readTermine(),
    hausaufgaben: f.hausaufgaben.checked,
    farbe: formColor || nextFreeColor(),
  };
}

function regionName(student) {
  const land = LAENDER[student.land];
  const region = land.regionen.find((r) => r.code === student.region);
  return region ? region.name : land.name;
}

function nameCell(student) {
  const cell = el('div');
  const meta = [student.klasse ? `Klasse ${student.klasse}` : null, student.schulform, regionName(student)]
    .filter(Boolean)
    .join(' · ');
  cell.append(el('div', 'student-name', fullName(student)), el('div', 'student-meta', meta));
  return cell;
}

function artCell(student) {
  const cell = el('div');
  if (!plattformOn() && student.art !== 'plattform') return cell;
  const isPlattform = student.art === 'plattform';
  cell.append(el('span', isPlattform ? 'tag tag-plattform' : 'tag', isPlattform ? 'Plattform' : 'Privat'));
  return cell;
}

function studentRow(student) {
  const row = el('div', 'student-row');
  row.tabIndex = 0;
  row.addEventListener('click', () => openForm(student));
  row.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') openForm(student);
  });

  const first = nameCell(student);
  const pause = pauseNote(student);
  if (pause) first.append(el('div', 'hand', pause));

  const timeCell = el('div');
  const times = student.termine.map((t) => `${DAYS[t.tag]} ${t.zeit}`).join(', ');
  const regValueShort = regularity(student, '3m').ohne;
  const regText = regValueShort === null ? '' : ` · ${regValueShort} % regelmäßig`;
  timeCell.append(el('div', 'student-time', times || 'kein Termin'), el('div', 'student-meta', `${student.dauer} Minuten${regText}`));

  const lastCell = el('div');
  if (student.art === 'plattform') {
    lastCell.append(el('div', 'student-time', nachholNumber(nachholStand(student))), el('div', 'student-meta', nachholStand(student) < 0 ? 'im Voraus' : 'nachzuholen'));
  } else {
    lastCell.append(el('div', 'student-time', formatEuro(studentPrice(student, student.dauer))), el('div', 'student-meta', 'pro Stunde'));
  }

  row.append(first, artCell(student), timeCell, lastCell);
  return row;
}

function archivedRow(student) {
  const row = el('div', 'student-row archived');

  const dateCell = el('div');
  dateCell.append(el('div', 'student-meta', 'archiviert am'), el('div', 'student-time', formatDate(student.archiviertAm)));

  const actionCell = el('div');
  const restoreBtn = el('button', 'btn btn-small', 'Wiederherstellen');
  restoreBtn.addEventListener('click', async () => {
    const saved = await persist(() => {
      const target = data.students.find((s) => s.id === student.id);
      target.archiviert = false;
      delete target.archiviertAm;
    });
    if (saved) {
      renderArchive();
      refreshHolidays();
    }
  });
  const deleteBtn = el('button', 'btn btn-small btn-archive', 'Endgültig löschen');
  deleteBtn.addEventListener('click', () => deleteStudentForever(student));
  actionCell.classList.add('archive-actions');
  actionCell.append(restoreBtn, deleteBtn);

  row.append(nameCell(student), artCell(student), dateCell, actionCell);
  return row;
}

function studentCard(student) {
  const card = el('article', 'student-card');
  card.style.setProperty('--c', student.farbe);
  card.tabIndex = 0;
  card.addEventListener('click', () => openForm(student));
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') openForm(student);
  });

  const head = el('div', 'sc-head');
  const info = el('div', 'sc-info');
  const meta = [student.klasse ? `Klasse ${student.klasse}` : null, student.schulform, regionName(student)]
    .filter(Boolean)
    .join(' · ');
  info.append(el('div', 'sc-name', fullName(student)), el('div', 'student-meta sc-meta', meta));
  head.append(info);

  if (student.art === 'plattform') {
    const stand = nachholStand(student);
    const num = el('div', `sc-num${stand === 0 ? ' zero' : ''}`);
    num.append(el('strong', null, nachholNumber(stand)), el('small', null, stand < 0 ? 'im Voraus' : 'nachholen'));
    head.append(num);
  }

  const times = el('div', 'sc-times', student.termine.map((t) => `${DAYS[t.tag]} ${t.zeit}`).join(', ') || 'kein Termin');
  if (student.art !== 'plattform') {
    times.append(el('span', 'sc-times-meta', ` · ${student.dauer} Min · ${formatEuro(studentPrice(student, student.dauer))}`));
  }

  const tags = el('div', 'sc-tags');
  if (student.hausaufgaben) tags.append(el('span', 'tag tag-ha', 'Hausaufgaben'));
  const exam = upcomingExams().find((e) => e.studentId === student.id);
  if (exam && daysUntil(exam) <= 14) examTagTexts(exam).forEach((text) => tags.append(el('span', 'tag tag-alert', text)));
  const pause = pauseNote(student);
  if (pause) tags.append(el('span', 'tag tag-alert', pause));

  card.append(head, times);
  if (tags.childNodes.length > 0) card.append(tags);
  return card;
}

async function deleteStudentForever(student) {
  const question = `${fullName(student)} endgültig löschen? Alle Stunden, Rechnungen, Schulaufgaben mit Dateien und Notizen werden auch gelöscht und tauchen nicht mehr in den Einnahmen auf. Das lässt sich nicht rückgängig machen.`;
  if (!(await askConfirm(question, 'Endgültig löschen'))) return;
  const id = student.id;
  const files = schulaufgaben()
    .filter((e) => e.studentId === id)
    .flatMap((e) => (e.dateien || []).map((f) => f.file));
  const saved = await persist(() => {
    data.students = data.students.filter((s) => s.id !== id);
    data.stunden = stunden().filter((r) => r.studentId !== id);
    data.sonderTermine = sonderTermine().filter((s) => s.studentId !== id);
    data.nachholKorrekturen = nachholKorrekturen().filter((k) => k.studentId !== id);
    data.rechnungen = rechnungen().filter((r) => r.studentId !== id);
    data.schulaufgaben = schulaufgaben().filter((e) => e.studentId !== id);
    data.notizen = notizen().filter((n) => n.studentId !== id);
    data.haKontrolliert = (data.haKontrolliert || []).filter((k) => !k.startsWith(`${id}|`));
  });
  if (saved) {
    files.forEach((file) => window.api.deleteFile(file));
    renderArchive();
  }
}

function renderStudents() {
  const active = activeStudents();
  const plattform = active.filter((s) => s.art === 'plattform');
  const privat = active.filter((s) => s.art !== 'plattform');
  const groups = plattform.length > 0 ? [['Privat', privat], ['Plattform', plattform]] : [[null, privat]];

  const nodes = [];
  groups.forEach(([label, list]) => {
    if (list.length === 0) return;
    if (label) {
      const headRow = el('div', 'sc-group-head');
      headRow.append(el('span', 'sc-group-title', label), el('span', 'student-meta', list.length === 1 ? '1 Schüler' : `${list.length} Schüler`));
      nodes.push(headRow);
    }
    const grid = el('div', 'student-cards');
    grid.append(...list.map(studentCard));
    nodes.push(grid);
  });

  studentList.replaceChildren(...nodes);
  studentList.hidden = active.length === 0;
  studentsEmpty.hidden = active.length > 0;
}

function renderArchive() {
  const archived = data.students.filter((s) => s.archiviert).sort(byFirstName);
  archiveList.replaceChildren(...archived.map(archivedRow));
  archiveList.hidden = archived.length === 0;
  archiveEmpty.hidden = archived.length > 0;
}

function renderHolidays() {
  holidayNotice.hidden = holidayFailed.length === 0;
  holidayNotice.textContent = 'Die Ferien konnten gerade nicht aus dem Internet geladen werden. Du siehst den zuletzt gespeicherten Stand.';
  renderFerienNotes(document.getElementById('holiday-ferien-notes'));
  viewButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.view === holidayView));
  rowsView.hidden = holidayView !== 'rows';
  calendarView.hidden = holidayView !== 'calendar';
  if (holidayView === 'rows') {
    renderTimeline();
    renderDetail();
  } else {
    renderCalendar();
  }
}

function trackBackground(track, start, end, total) {
  for (let day = start; day < end; day = addDays(day, 1)) {
    const left = (dayDiff(start, day) / total) * 100;
    if (day.getDay() === 0 || day.getDay() === 6) {
      const weekend = el('div', 'tl-weekend');
      weekend.style.left = `${left}%`;
      weekend.style.width = `${100 / total}%`;
      track.append(weekend);
    }
    if (day.getDay() === 1) {
      const week = el('div', 'tl-week');
      week.style.left = `${left}%`;
      track.append(week);
    }
  }
  const today = startOfDay(new Date());
  if (today >= start && today < end) {
    const line = el('div', 'tl-today');
    line.style.left = `${(dayDiff(start, today) / total) * 100}%`;
    track.append(line);
  }
}

function renderTimeline() {
  const start = rangeStart;
  const end = addMonths(start, RANGE_MONTHS);
  const last = addDays(end, -1);
  const total = dayDiff(start, end);
  const percent = (date) => (dayDiff(start, date) / total) * 100;

  const sameYear = start.getFullYear() === last.getFullYear();
  rangeTitle.replaceChildren(
    `${monthName(start)}${sameYear ? '' : ` ${start.getFullYear()}`} `,
    el('em', null, 'bis'),
    ` ${monthName(last)} ${last.getFullYear()}`,
  );

  const monthsLine = el('div', 'tl-line');
  const monthsTrack = el('div', 'tl-track tl-months');
  for (let month = start; month < end; month = addMonths(month, 1)) {
    const label = el('div', 'tl-month', `${monthName(month)} ${month.getFullYear()}`);
    label.style.left = `${percent(month)}%`;
    monthsTrack.append(label);
  }
  monthsLine.append(el('div', 'tl-name'), monthsTrack);

  const weeksLine = el('div', 'tl-line');
  const weeksTrack = el('div', 'tl-track tl-weeks');
  for (let day = start; day < end; day = addDays(day, 1)) {
    if (day.getDay() !== 1) continue;
    const label = el('div', 'tl-week-label');
    label.style.left = `${percent(day)}%`;
    label.append(el('strong', null, `${day.getDate()}. ${shortMonth(day)}`), el('small', null, `KW ${isoWeek(day)}`));
    weeksTrack.append(label);
  }
  weeksLine.append(el('div', 'tl-name'), weeksTrack);

  const rows = activeStudents().map((student) => {
    const row = el('div', 'tl-line tl-row');
    const name = el('div', 'tl-name');
    const nameLine = el('div', 'tl-student');
    const dot = el('span', 'tl-dot');
    dot.style.background = student.farbe;
    nameLine.append(dot, fullName(student));
    const metaText = student.region ? regionName(student) : `${LAENDER[student.land].regionLabel} fehlt`;
    name.append(nameLine, el('div', 'student-meta tl-student-meta', metaText));

    const track = el('div', 'tl-track');
    trackBackground(track, start, end, total);

    const list = studentHolidays(student);
    if (list === null) {
      track.append(el('div', 'hand tl-missing', `${LAENDER[student.land].regionLabel} eintragen, dann erscheinen hier die Ferien`));
    } else {
      list.forEach((holiday) => {
        const from = parseDay(holiday.start);
        const to = addDays(parseDay(holiday.end), 1);
        if (to <= start || from >= end) return;
        const visibleFrom = from < start ? start : from;
        const visibleTo = to > end ? end : to;
        const bar = el('button', 'tl-bar status-weiter');
        bar.style.setProperty('--c', student.farbe);
        bar.style.left = `${percent(visibleFrom)}%`;
        bar.style.width = `${percent(visibleTo) - percent(visibleFrom)}%`;
        const note = ferienNoteText(student, holiday);
        bar.title = `${holiday.name}: ${longDate(from)} bis ${longDate(addDays(to, -1))}${note ? `\n${note}` : ''}`;
        bar.setAttribute('aria-label', `${fullName(student)}, ${bar.title}`);
        if (selected && selected.studentId === student.id && selected.key === holidayKey(holiday)) {
          bar.classList.add('selected');
        }
        bar.addEventListener('click', () => {
          selected = { studentId: student.id, key: holidayKey(holiday) };
          renderTimeline();
          renderDetail();
        });
        track.append(bar);
      });
    }

    row.append(name, track);
    return row;
  });

  timeline.replaceChildren(monthsLine, weeksLine, ...rows);
}

function selectedInfo() {
  if (!selected) return null;
  const student = data.students.find((s) => s.id === selected.studentId);
  if (!student) return null;
  const holiday = (studentHolidays(student) || []).find((h) => holidayKey(h) === selected.key);
  if (!holiday) return null;
  return { student, holiday };
}

function renderDetail() {
  const info = selectedInfo();
  holidayDetail.hidden = !info;
  if (!info) return;
  const { student, holiday } = info;
  const from = parseDay(holiday.start);
  const to = parseDay(holiday.end);
  const lastLesson = lastLessonBefore(student, from);

  detailStudent.textContent = `Ausgewählt · ${fullName(student)}`;
  detailTitle.replaceChildren(`${holiday.name} `, el('em', null, regionName(student)));
  detailDates.textContent = `${longDate(from)} bis ${longDate(to)}${lastLesson ? ` · letzte Stunde vorher: ${longDate(lastLesson)}` : ''}`;

  detailDates.textContent = `${longDate(from)} bis ${longDate(to)}`;
  const key = holidayKey(holiday);
  let noteInput = document.getElementById('detail-note');
  if (!noteInput) {
    noteInput = el('input', 'fn-input detail-note');
    noteInput.id = 'detail-note';
    noteInput.type = 'text';
    noteInput.placeholder = 'Notiz zu diesen Ferien';
    document.querySelector('.detail-actions').prepend(noteInput);
    noteInput.addEventListener('change', async () => {
      const current = selectedInfo();
      if (!current) return;
      const saved = await saveFerienNote(current.student.id, holidayKey(current.holiday), noteInput.value);
      if (saved) {
        renderTimeline();
        renderFerienNotes(document.getElementById('holiday-ferien-notes'));
      }
    });
    noteInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') noteInput.blur();
    });
  }
  noteInput.value = ferienNoteText(student, holiday);
  noteInput.dataset.key = key;

  const others = sameRegion(student);
  detailAllRow.hidden = true;
  detailAllLabel.textContent = `Für alle aus ${regionName(student)} übernehmen (${others.map((s) => s.vorname).join(', ')})`;
}

const REGION_COLORS = ['#3D8BF2', '#FF2E88', '#F5A623', '#22B573', '#9B6BFF', '#00B8D9', '#A0522D', '#6E6E76'];

function calendarRegions() {
  const groups = new Map();
  activeStudents().forEach((student) => {
    const code = studentCode(student);
    if (!code || studentHolidays(student) === null) return;
    if (!groups.has(code)) groups.set(code, { code, name: regionName(student), students: [] });
    groups.get(code).students.push(student.vorname);
  });
  return [...groups.values()]
    .sort((a, b) => b.students.length - a.students.length || a.name.localeCompare(b.name, 'de'))
    .map((region, index) => ({
      ...region,
      color: REGION_COLORS[index % REGION_COLORS.length],
      ferien: holidays[region.code] || [],
      feiertage: feiertage[region.code] || [],
    }));
}

function renderCalendar() {
  const regions = calendarRegions();
  const missing = activeStudents().filter((s) => studentHolidays(s) === null);

  const legendItems = regions.map((region) => {
    const item = el('span', 'cal-legend-item');
    const line = el('span', 'cal-legend-line');
    line.style.background = region.color;
    item.append(line, el('strong', null, region.name), ` ${region.students.join(', ')}`);
    return item;
  });
  const holidayItem = el('span', 'cal-legend-item');
  holidayItem.append(el('span', 'cal-legend-feiertag'), 'Feiertag');
  legendItems.push(holidayItem);
  if (missing.length > 0) {
    legendItems.push(el('span', 'student-meta', `Ohne Bundesland bzw. Kanton: ${missing.map((s) => s.vorname).join(', ')}`));
  }
  calendarLegend.replaceChildren(...legendItems);

  const todayKey = dayKey(new Date());
  const start = schoolYearStart();
  const months = [];

  for (let i = 0; i < 12; i++) {
    const month = addMonths(start, i);
    const box = el('div', 'cal-month');
    const heading = el('div', 'cal-month-title', `${monthName(month)} `);
    heading.append(el('small', null, String(month.getFullYear())));

    const weekdays = el('div', 'cal-weekdays');
    ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].forEach((d) => weekdays.append(el('span', null, d)));

    const days = el('div', 'cal-days');
    const offset = (month.getDay() + 6) % 7;
    for (let j = 0; j < offset; j++) days.append(el('div'));

    for (let day = month; day.getMonth() === month.getMonth(); day = addDays(day, 1)) {
      const key = dayKey(day);
      const cell = el('div', 'cal-day');
      if (day.getDay() === 0 || day.getDay() === 6) cell.classList.add('weekend');
      if (key === todayKey) cell.classList.add('today');

      const num = el('span', 'cal-num', String(day.getDate()));
      const dayHolidays = regions
        .map((region) => ({ region, feiertag: region.feiertage.find((f) => f.start <= key && key <= f.end) }))
        .filter((x) => x.feiertag);
      if (dayHolidays.length > 0) {
        num.classList.add('feiertag');
        num.style.setProperty('--c', dayHolidays[0].region.color);
        num.title = dayHolidays.map((x) => `${x.feiertag.name} (${x.region.name})`).join('\n');
      }
      cell.append(num);

      const active = regions
        .map((region) => ({ region, ferien: region.ferien.find((h) => h.start <= key && key <= h.end) }))
        .filter((x) => x.ferien);
      if (active.length > 0) {
        cell.classList.add('ferien');
        const step = 100 / active.length;
        const stops = active.map((x, i) => `color-mix(in srgb, ${x.region.color} 30%, #FFFFFF) ${i * step}% ${(i + 1) * step}%`);
        cell.style.background = `linear-gradient(90deg, ${stops.join(', ')})`;
        cell.title = active.map((x) => `${x.ferien.name} in ${x.region.name}: ${x.region.students.join(', ')}`).join('\n');
      }
      days.append(cell);
    }

    box.append(heading, weekdays, days);
    months.push(box);
  }

  yearCalendar.replaceChildren(...months);
}

navItems.forEach((item) => {
  item.addEventListener('click', () => {
    setActiveNav(item);
    const page = item.dataset.page;
    if (page === 'overview') openOverview();
    else if (page === 'students') openStudents();
    else if (page === 'schedule') openSchedule();
    else if (page === 'holidays') openHolidays();
    else if (page === 'invoices') openInvoices();
    else if (page === 'exams') openExams();
    else if (page === 'tasks') openTasks();
    else if (page === 'archive') openArchive();
    else if (page === 'settings') openSettings();
    else openPlaceholder(item.lastChild.textContent.trim());
  });
});

newStudentBtn.addEventListener('click', () => openForm());
document.getElementById('add-termin').addEventListener('click', () => addTermin());
document.querySelectorAll('[data-nachhol]').forEach((btn) => {
  btn.addEventListener('click', () => addNachholKorrektur(Number(btn.dataset.nachhol)));
});

studentTabButtons.forEach((btn) => {
  btn.addEventListener('click', () => showStudentTab(btn.dataset.tab));
});

document.querySelectorAll('[data-goto]').forEach((btn) => {
  btn.addEventListener('click', () => showStudentTab(btn.dataset.goto));
});

document.getElementById('profile-exam-add').addEventListener('click', () => {
  if (editingId) openExamForm(null, editingId);
});

document.getElementById('cancel-form').addEventListener('click', () => {
  const student = data.students.find((s) => s.id === editingId);
  if (student) {
    openForm(student, 'overview');
    return;
  }
  setActiveNav(studentsNav);
  openStudents();
});

archiveBtn.addEventListener('click', async () => {
  const student = data.students.find((s) => s.id === editingId);
  if (!student) return;
  if (!(await askConfirm(`${fullName(student)} ins Archiv verschieben? Du kannst den Schüler dort jederzeit wiederherstellen.`, 'Archivieren'))) return;

  const saved = await persist(() => {
    const target = data.students.find((s) => s.id === editingId);
    target.archiviert = true;
    target.archiviertAm = new Date().toISOString();
  });
  if (saved) {
    setActiveNav(studentsNav);
    openStudents();
  }
});

form.addEventListener('change', (event) => {
  if (event.target.name === 'land') updateLand();
  if (event.target.name === 'art') updateArt();
  if (event.target.name === 'dauer') updatePrice();
});

function fitNotes() {
  profileNotes.style.height = 'auto';
  profileNotes.style.height = `${Math.max(profileNotes.scrollHeight, 360)}px`;
}

let notesTimer = null;

async function saveNotes(id, value) {
  clearTimeout(notesTimer);
  const student = data.students.find((s) => s.id === id);
  if (!student) return;
  const text = value.trim();
  if (text === (student.notiz || '')) return;
  const saved = await persist(() => {
    const target = data.students.find((s) => s.id === id);
    target.notiz = text;
    target.notizGeaendert = new Date().toISOString();
  });
  if (saved && editingId === id) profileNotesMeta.textContent = 'gespeichert';
}

profileNotes.addEventListener('input', () => {
  fitNotes();
  const id = editingId;
  const value = profileNotes.value;
  clearTimeout(notesTimer);
  notesTimer = setTimeout(() => saveNotes(id, value), 800);
});

profileNotes.addEventListener('change', () => saveNotes(editingId, profileNotes.value));

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const values = readForm();

  const saved = await persist(() => {
    if (editingId) {
      const student = data.students.find((s) => s.id === editingId);
      Object.assign(student, values);
    } else {
      data.students.push({
        id: crypto.randomUUID(),
        ...values,
        archiviert: false,
        schuljahrGeprueft: schoolYear(),
        angelegt: new Date().toISOString(),
      });
    }
  });

  if (saved) {
    const student = data.students.find((s) => s.id === editingId);
    if (student) openForm(student, 'overview');
    else {
      setActiveNav(studentsNav);
      openStudents();
    }
    refreshHolidays();
  }
});

settingsForm.addEventListener('input', () => {
  updateRatePreview();
  settingsSaved.hidden = true;
});

settingsForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const rate = Number(settingsForm.elements.hourlyRate.value);
  if (!Number.isFinite(rate) || rate < 0) return;
  const satz = Number(settingsForm.elements.plattformSatz.value);
  if (!Number.isFinite(satz) || satz < 0) return;

  const oldRate = data.settings.hourlyRate;
  const affected = data.students.filter((s) => !s.archiviert && s.art !== 'plattform' && !(Number(s.stundensatz) > 0));
  let keepOld = false;
  if (rate !== oldRate && affected.length > 0) {
    const choice = await openDialog({
      kicker: 'Neuer Stundensatz',
      text: `Sollen deine bisherigen Privatschüler (${affected.map((s) => s.vorname).join(', ')}) weiter ${formatEuro(oldRate)} zahlen? Dann gilt ${formatEuro(rate)} nur für neue Schüler.`,
      cancelValue: 'abbrechen',
      buttons: [
        { label: 'Abbrechen', value: 'abbrechen' },
        { label: 'Für alle ändern', value: 'alle' },
        { label: 'Nur für neue Schüler', value: 'neu', className: 'btn-primary' },
      ],
    });
    if (choice === 'abbrechen') return;
    keepOld = choice === 'neu';
  }

  const saved = await persist(() => {
    if (keepOld) {
      affected.forEach((s) => {
        const target = data.students.find((t) => t.id === s.id);
        target.stundensatz = oldRate;
      });
    }
    data.settings.hourlyRate = rate;
    data.settings.plattformSatz = satz;
  });
  renderOverview();

  if (saved) {
    settingsSaved.hidden = false;
    clearTimeout(savedTimer);
    savedTimer = setTimeout(() => {
      settingsSaved.hidden = true;
    }, 2500);
  }
});

document.getElementById('student-colors-redistribute').addEventListener('click', redistributeColors);

colorMain.addEventListener('input', () => applyTheme({ main: colorMain.value, second: colorSecond.value }));
colorSecond.addEventListener('input', () => applyTheme({ main: colorMain.value, second: colorSecond.value }));
colorMain.addEventListener('change', () => saveColors(colorMain.value, colorSecond.value));
colorSecond.addEventListener('change', () => saveColors(colorMain.value, colorSecond.value));
document.getElementById('color-reset').addEventListener('click', () => saveColors(DEFAULT_MAIN, DEFAULT_SECOND));

plattformToggle.addEventListener('change', async () => {
  await persist(() => {
    data.settings.plattform = plattformToggle.checked;
  });
  renderPlattformSettings();
});

document.getElementById('notify-test').addEventListener('click', async () => {
  const result = await window.api.notify('Testmitteilung', 'So sehen die Hausaufgaben-Erinnerungen aus.');
  const lines = [];
  if (result.via === 'app') lines.push('macOS hat die Mitteilung der App angenommen.');
  if (result.via === 'unbekannt') lines.push('macOS hat nicht geantwortet, ob die Mitteilung angezeigt wurde.');
  if (result.appError) lines.push(`macOS hat die Mitteilung der App abgelehnt: ${result.appError}`);
  if (result.via === 'skript') {
    lines.push(result.ok ? 'Die Mitteilung wurde ersatzweise über den Skripteditor geschickt.' : `Auch der Ersatzweg hat nicht geklappt: ${result.error}`);
  }
  showAlert(lines.join(' '));
});

backupNowBtn.addEventListener('click', async () => {
  try {
    await renderBackupInfo(await window.api.backupNow());
    backupNowBtn.textContent = 'Gesichert!';
  } catch (error) {
    showAlert(`Die Sicherung hat nicht geklappt: ${error.message}`);
  }
  setTimeout(() => {
    backupNowBtn.textContent = 'Jetzt sichern';
  }, 2000);
});

document.getElementById('backup-open').addEventListener('click', async () => {
  const error = await window.api.openBackupFolder();
  if (error) showAlert(`Der Ordner konnte nicht geöffnet werden: ${error}`);
});

document.getElementById('backup-choose').addEventListener('click', async () => {
  const result = await window.api.chooseBackupFolder();
  if (!result) return;
  if (result.error) {
    showAlert(result.error);
    return;
  }
  const saved = await persist(() => {
    data.settings.backupOrdner = result.folder;
  });
  if (saved) renderBackupInfo(await window.api.backupNow());
});

autostartToggle.addEventListener('change', async () => {
  try {
    autostartToggle.checked = await window.api.setAutostart(autostartToggle.checked);
  } catch (error) {
    autostartToggle.checked = !autostartToggle.checked;
    showAlert(`Der Autostart konnte nicht geändert werden: ${error.message}`);
  }
});

modeButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    scheduleMode = btn.dataset.mode;
    selectedLesson = null;
    moving = false;
    renderSchedule();
  });
});

blockToggle.addEventListener('click', () => {
  editingBlocks = !editingBlocks;
  selectedLesson = null;
  moving = false;
  renderSchedule();
});

extraToggle.addEventListener('click', () => {
  extraOpen = !extraOpen;
  extraStudent.dataset.filled = 'no';
  renderSchedule();
});

extraStudent.addEventListener('change', updateExtraStudent);

document.getElementById('extra-cancel').addEventListener('click', () => {
  extraOpen = false;
  renderSchedule();
});

extraForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const f = extraForm.elements;
  const student = activeStudent(f.studentId.value);
  if (!student || !f.datum.value || !f.zeit.value) return;

  const saved = await addSonder({
    studentId: student.id,
    datum: f.datum.value,
    zeit: f.zeit.value,
    dauer: Number(f.dauer.value),
    nachholung: student.art === 'plattform',
    ersetzt: null,
  });

  if (saved) {
    extraOpen = false;
    scheduleMode = 'real';
    weekStart = mondayOf(parseDay(f.datum.value));
    selectedLesson = null;
    renderSchedule();
  }
});

weekPrev.addEventListener('click', () => {
  weekStart = addDays(weekStart, -7);
  selectedLesson = null;
  moving = false;
  renderSchedule();
});

weekNext.addEventListener('click', () => {
  weekStart = addDays(weekStart, 7);
  selectedLesson = null;
  moving = false;
  renderSchedule();
});

weekToday.addEventListener('click', () => {
  weekStart = currentWeekStart();
  selectedLesson = null;
  moving = false;
  renderSchedule();
});

taskSearch.addEventListener('input', renderTasks);

taskNew.addEventListener('click', () => {
  if (taskFormOpen && !editingTaskId) closeTaskForm();
  else openTaskForm();
});

tagEntry.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ',') {
    event.preventDefault();
    addTagFromEntry();
  } else if (event.key === 'Backspace' && tagEntry.value === '' && taskTags.length > 0) {
    taskTags.pop();
    renderTagChips();
  }
});

tagEntry.addEventListener('change', () => {
  if (allTags().some((t) => t.name === tagEntry.value)) addTagFromEntry();
});

document.getElementById('tag-input').addEventListener('click', () => tagEntry.focus());

function addTaskFiles(files) {
  const free = MAX_TASK_FILES - taskFiles.length;
  const kept = files.slice(0, free);
  const dropped = files.slice(free);
  dropped.forEach((f) => window.api.deleteFile(f.file));
  taskFiles = [...taskFiles, ...kept];
  const titleInput = taskForm.elements.titel;
  if (!titleInput.value.trim() && kept[0]) titleInput.value = kept[0].name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
  taskFilesAdded = [...taskFilesAdded, ...kept.map((f) => f.file)];
  renderTaskFile();
  if (dropped.length > 0) {
    showAlert(`Pro Aufgabe gehen höchstens ${MAX_TASK_FILES} Dateien. ${dropped.length === 1 ? '1 Datei wurde' : `${dropped.length} Dateien wurden`} nicht angehängt.`);
  }
}

const tasksPage = document.getElementById('page-tasks');
let dragDepth = 0;

function hasFiles(event) {
  return Boolean(event.dataTransfer) && Array.from(event.dataTransfer.types || []).includes('Files');
}

document.addEventListener('dragover', (event) => {
  if (hasFiles(event)) event.preventDefault();
});

document.addEventListener('drop', (event) => {
  if (hasFiles(event)) event.preventDefault();
});

tasksPage.addEventListener('dragenter', (event) => {
  if (!hasFiles(event)) return;
  dragDepth += 1;
  tasksPage.classList.add('drop-active');
});

tasksPage.addEventListener('dragleave', (event) => {
  if (!hasFiles(event)) return;
  dragDepth = Math.max(0, dragDepth - 1);
  if (dragDepth === 0) tasksPage.classList.remove('drop-active');
});

tasksPage.addEventListener('drop', async (event) => {
  if (!hasFiles(event)) return;
  event.preventDefault();
  dragDepth = 0;
  tasksPage.classList.remove('drop-active');
  const dropped = event.dataTransfer.files;
  if (!dropped || dropped.length === 0) return;
  try {
    const files = await window.api.importDropped(dropped);
    if (files.length === 0) return;
    if (!taskFormOpen) openTaskForm();
    addTaskFiles(files);
  } catch (error) {
    showAlert(`Die Datei konnte nicht übernommen werden: ${error.message}`);
  }
});

taskAttach.addEventListener('click', async () => {
  try {
    const files = await window.api.pickFiles();
    if (files.length === 0) return;
    addTaskFiles(files);
  } catch (error) {
    showAlert(`Die Datei konnte nicht angehängt werden: ${error.message}`);
  }
});

taskModal.addEventListener('mousedown', (event) => {
  if (event.target === taskModal) document.getElementById('task-cancel').click();
});

const absenceModal = document.getElementById('absence-modal');
const absenceFrom = document.getElementById('absence-from');
const absenceTo = document.getElementById('absence-to');
const absenceDelete = document.getElementById('absence-delete');
const ABSENCE_KINDS = [['selbst', 'mache ich selbst'], ['vertretung', 'Vertretung'], ['ausfall', 'fällt aus']];
let absenceEditing = null;
let absenceChoice = {};

function absenceRange(a) {
  const from = parseDay(a.von);
  const to = parseDay(a.bis);
  return `${from.getDate()}.${from.getMonth() + 1}. bis ${to.getDate()}.${to.getMonth() + 1}.${to.getFullYear()}`;
}

function upcomingAbsences() {
  const todayKey = dayKey(startOfDay(new Date()));
  return abwesenheiten().filter((a) => a.bis >= todayKey).sort((a, b) => a.von.localeCompare(b.von));
}

function loadAbsence(absence) {
  absenceEditing = absence ? absence.id : null;
  absenceChoice = absence ? { ...absence.wahl } : {};
  absenceFrom.value = absence ? absence.von : '';
  absenceTo.value = absence ? absence.bis : '';
  absenceDelete.hidden = !absence;
  renderAbsence();
}

function renderAbsence() {
  const list = document.getElementById('absence-list');
  const saved = upcomingAbsences();
  const chips = saved.map((a) => {
    const chip = el('button', `btn btn-small${a.id === absenceEditing ? ' active' : ''}`, absenceRange(a));
    chip.type = 'button';
    chip.addEventListener('click', () => loadAbsence(a));
    return chip;
  });
  if (saved.length > 0) {
    const fresh = el('button', `btn btn-small${absenceEditing ? '' : ' active'}`, '+ Neue');
    fresh.type = 'button';
    fresh.addEventListener('click', () => loadAbsence(null));
    chips.push(fresh);
  }
  list.replaceChildren(...chips);
  list.hidden = saved.length === 0;

  const students = activeStudents()
    .filter((s) => s.termine.length > 0)
    .sort((a, b) => (a.art === b.art ? 0 : a.art === 'privat' ? -1 : 1) || byFirstName(a, b));
  document.getElementById('absence-rows').replaceChildren(...students.map((student) => {
    const row = el('div', 'absence-row');
    const who = el('div', 'absence-who');
    const name = el('div', 'fn-name');
    const dot = el('span', 'fn-dot');
    dot.style.background = student.farbe;
    name.append(dot, student.vorname);
    who.append(name, el('div', 'fn-dates', student.art === 'plattform' ? 'Plattform' : 'Privat'));
    const current = absenceChoice[student.id] || 'selbst';
    const switcher = el('div', 'view-switch absence-switch');
    ABSENCE_KINDS.forEach(([kind, label]) => {
      const btn = el('button', `btn btn-small${kind === current ? ' active' : ''}`, label);
      btn.type = 'button';
      btn.addEventListener('click', () => {
        if (kind === 'selbst') delete absenceChoice[student.id];
        else absenceChoice[student.id] = kind;
        renderAbsence();
      });
      switcher.append(btn);
    });
    row.append(who, switcher);
    return row;
  }));
}

function openAbsence() {
  loadAbsence(upcomingAbsences()[0] || null);
  absenceModal.hidden = false;
}

function closeAbsence() {
  absenceModal.hidden = true;
}

document.getElementById('absence-toggle').addEventListener('click', openAbsence);
document.getElementById('absence-close').addEventListener('click', closeAbsence);
absenceModal.addEventListener('click', (event) => {
  if (event.target === absenceModal) closeAbsence();
});

document.getElementById('absence-save').addEventListener('click', async () => {
  const von = absenceFrom.value;
  const bis = absenceTo.value;
  if (!von || !bis) {
    showAlert('Bitte gib an, von wann bis wann du weg bist.');
    return;
  }
  if (bis < von) {
    showAlert('Das Ende liegt vor dem Anfang.');
    return;
  }
  const wahl = { ...absenceChoice };
  const saved = await persist(() => {
    data.abwesenheiten = abwesenheiten();
    const existing = data.abwesenheiten.find((a) => a.id === absenceEditing);
    if (existing) Object.assign(existing, { von, bis, wahl });
    else data.abwesenheiten.push({ id: crypto.randomUUID(), von, bis, wahl });
  });
  if (saved) {
    closeAbsence();
    renderSchedule();
  }
});

absenceDelete.addEventListener('click', async () => {
  const absence = abwesenheiten().find((a) => a.id === absenceEditing);
  if (!absence) return;
  if (!(await askConfirm(`Abwesenheit ${absenceRange(absence)} löschen? Alle Stunden in der Zeit gelten dann wieder normal.`, 'Löschen'))) return;
  const saved = await persist(() => {
    data.abwesenheiten = abwesenheiten().filter((a) => a.id !== absence.id);
  });
  if (saved) {
    closeAbsence();
    renderSchedule();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !dialog.hidden) return;
  if (!absenceModal.hidden) closeAbsence();
  else if (!themeModal.hidden) closeThemeManager();
  else if (!taskModal.hidden) document.getElementById('task-cancel').click();
});

document.getElementById('task-cancel').addEventListener('click', () => {
  taskFilesAdded.forEach((file) => window.api.deleteFile(file));
  taskFilesAdded = [];
  closeTaskForm();
});

taskDelete.addEventListener('click', async () => {
  const task = aufgaben().find((a) => a.id === editingTaskId);
  if (!task) return;
  if (!(await askConfirm(`„${task.titel}“ wirklich löschen?`, 'Löschen'))) return;
  const saved = await persist(() => {
    data.aufgaben = aufgaben().filter((a) => a.id !== task.id);
  });
  if (saved) {
    taskDateien(task).forEach((f) => window.api.deleteFile(f.file));
    taskFilesAdded.forEach((file) => window.api.deleteFile(file));
    taskFilesAdded = [];
    closeTaskForm();
  }
});

taskForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (tagEntry.value.trim()) addTagFromEntry();
  const f = taskForm.elements;
  const url = cleanUrl(f.url.value.trim());
  if (url === undefined) {
    showAlert('Der Link sieht nicht richtig aus. Kopiere ihn am besten direkt aus dem Browser.');
    return;
  }
  if (!url && taskFiles.length === 0) {
    showAlert('Bitte gib einen Link ein oder hänge eine Datei an.');
    return;
  }
  const values = {
    titel: f.titel.value.trim(),
    url: url || null,
    dateien: taskFiles,
    tags: taskTags,
    klassen: [...taskClasses].sort((a, b) => a - b),
    notiz: f.notiz.value.trim(),
  };
  const saved = await persist(() => {
    data.aufgaben = aufgaben();
    const existing = data.aufgaben.find((a) => a.id === editingTaskId);
    if (existing) {
      Object.assign(existing, values);
      delete existing.datei;
    }
    else {
      const entry = { id: crypto.randomUUID(), ...values, angelegt: new Date().toISOString() };
      if (taskView === 'archiv') entry.hausaufgabe = true;
      if (taskView === 'merkblatt') entry.merkblatt = true;
      data.aufgaben.push(entry);
    }
  });
  if (saved) {
    taskFilesRemoved.forEach((file) => window.api.deleteFile(file));
    taskFilesRemoved = [];
    taskFilesAdded = [];
    closeTaskForm();
  }
});

examYearPrev.addEventListener('click', () => {
  examYear -= 1;
  renderExams();
});

examYearNext.addEventListener('click', () => {
  examYear += 1;
  renderExams();
});

examNew.addEventListener('click', () => {
  if (examFormOpen && !editingExamId) closeExamForm();
  else openExamForm();
});

examStudent.addEventListener('change', updateExamHint);

examAttach.addEventListener('click', async () => {
  try {
    const files = await window.api.pickFiles();
    examFiles = [...examFiles, ...files];
    examAdded = [...examAdded, ...files.map((f) => f.file)];
    renderExamFiles();
  } catch (error) {
    showAlert(`Die Dateien konnten nicht angehängt werden: ${error.message}`);
  }
});

document.getElementById('exam-cancel').addEventListener('click', () => {
  examAdded.forEach((file) => window.api.deleteFile(file));
  closeExamForm();
});

examDelete.addEventListener('click', async () => {
  const exam = schulaufgaben().find((e) => e.id === editingExamId);
  if (!exam) return;
  if (!(await askConfirm(`${exam.art} am ${longDate(examDate(exam))} wirklich löschen? Angehängte Dateien werden auch gelöscht.`, 'Löschen'))) return;
  const saved = await persist(() => {
    data.schulaufgaben = schulaufgaben().filter((e) => e.id !== exam.id);
  });
  if (saved) {
    [...(exam.dateien || []).map((f) => f.file), ...examAdded].forEach((file) => window.api.deleteFile(file));
    closeExamForm();
  }
});

examForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const f = examForm.elements;
  if (!f.studentId.value || !f.datum.value) return;
  const values = {
    studentId: f.studentId.value,
    datum: f.datum.value,
    art: f.art.value,
    note: f.note.value.trim(),
    themen: f.themen.value.trim(),
    notiz: f.notiz.value.trim(),
    dateien: examFiles,
  };
  const saved = await persist(() => {
    data.schulaufgaben = schulaufgaben();
    const existing = data.schulaufgaben.find((e) => e.id === editingExamId);
    if (existing) Object.assign(existing, values);
    else data.schulaufgaben.push({ id: crypto.randomUUID(), ...values, angelegt: new Date().toISOString() });
  });
  if (saved) {
    examRemoved.forEach((file) => window.api.deleteFile(file));
    examAdded = [];
    closeExamForm();
  }
});

document.getElementById('student-exam-add').addEventListener('click', () => {
  if (editingId) openExamForm(null, editingId);
});

regButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    regRange = btn.dataset.reg;
    const student = data.students.find((s) => s.id === editingId);
    if (student) renderRegularity(student);
  });
});

yearPrev.addEventListener('click', () => {
  invoiceYear -= 1;
  selectedInvoice = null;
  renderInvoices();
});

yearNext.addEventListener('click', () => {
  invoiceYear += 1;
  selectedInvoice = null;
  renderInvoices();
});

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    invoiceFilter = btn.dataset.filter;
    selectedInvoice = null;
    renderInvoices();
  });
});

viewButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    holidayView = btn.dataset.view;
    renderHolidays();
  });
});

document.getElementById('range-prev').addEventListener('click', () => {
  rangeStart = addMonths(rangeStart, -RANGE_STEP);
  renderTimeline();
});

document.getElementById('range-next').addEventListener('click', () => {
  rangeStart = addMonths(rangeStart, RANGE_STEP);
  renderTimeline();
});

document.getElementById('range-today').addEventListener('click', () => {
  rangeStart = startOfMonth(new Date());
  renderTimeline();
});

detailButtons.forEach((btn) => {
  btn.addEventListener('click', async () => {
    const info = selectedInfo();
    if (!info) return;
    const { student, holiday } = info;
    const clicked = btn.dataset.status;
    const newStatus = holidayStatus(student, holiday) === clicked ? null : clicked;
    const ids = [student.id];

    const saved = await setHolidayStatus(ids, holidayKey(holiday), newStatus);
    if (saved) {
      renderTimeline();
      renderDetail();
    }
  });
});

setInterval(() => {
  checkHomeworkReminders();
  if (currentPage === 'overview' && !todoList.contains(document.activeElement) && !document.getElementById('ov-ferien-notes').contains(document.activeElement)) openOverview();
  else publishSummary();
}, 30000);

async function init() {
  try {
    data = await window.api.loadData();
  } catch (error) {
    canSave = false;
    showAlert(`Deine Daten konnten nicht geladen werden: ${error.message}`);
  }

  const year = schoolYear();
  const missing = data.students.filter((s) => s.schuljahrGeprueft === undefined);
  if (canSave && (missing.length > 0 || !data.stundenAb)) {
    await persist(() => {
      missing.forEach((s) => {
        data.students.find((t) => t.id === s.id).schuljahrGeprueft = year;
      });
      if (!data.stundenAb) data.stundenAb = dayKey(new Date());
    });
  }

  applyTheme();
  openOverview();
  refreshHolidays();
  checkHomeworkReminders();
}

init();
