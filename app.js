const STORE_KEY = "omega-civilization-max-v1";
const defaults = {
  tasks: [
    {id:1,title:"Пройти исходную диагностику математики",area:"Academy",due:"",done:false},
    {id:2,title:"Создать первую карту знаний",area:"Knowledge",due:"",done:false},
    {id:3,title:"Запустить первый когнитивный эксперимент",area:"Human",due:"",done:false}
  ],
  metrics: [],
  notes: [],
  projects: [
    {id:1,title:"Computational Intelligence Laboratory",field:"Когнитивная наука + программирование",status:"Planning",description:"Создать среду для сравнения методов обучения, измерения удержания знаний и анализа результатов."},
    {id:2,title:"N-body Simulator",field:"Математика + физика + CS",status:"Backlog",description:"Смоделировать гравитационное движение нескольких тел и проверить численную устойчивость."}
  ],
  experiments: [
    {id:1,title:"Retrieval practice vs rereading",hypothesis:"Активное воспроизведение улучшит отсроченное удержание по сравнению с повторным чтением.",metric:"Точность через 7 и 30 дней",status:"Design"}
  ],
  goals: {weeklyHours:14, completedHours:0},
  profile: {name:"OMEGA Operator",focus:"Foundation"}
};
let state = loadState();
let currentPage = "overview";
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function loadState(){try{return {...defaults,...JSON.parse(localStorage.getItem(STORE_KEY)||"{}")}}catch{return structuredClone(defaults)}}
function save(){localStorage.setItem(STORE_KEY,JSON.stringify(state));}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2400)}
function today(){return new Intl.DateTimeFormat("ru-RU",{day:"numeric",month:"long",year:"numeric"}).format(new Date())}
$("#today").textContent=today();

const pages = {
 overview:"Command Center",human:"Human Intelligence",academy:"Academy",metrics:"Metrics & Benchmarks",
 research:"Research Lab",agents:"AI Agents",knowledge:"Knowledge System",roadmap:"Civilization Roadmap",
 tasks:"Daily Operations",settings:"System Settings"
};
function go(page){currentPage=page;document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===page));$("#pageTitle").textContent=pages[page];$("#sidebar").classList.remove("open");render();}
$("#navigation").addEventListener("click",e=>{const b=e.target.closest("[data-page]");if(b)go(b.dataset.page)});
$("#mobileMenu").onclick=()=>$("#sidebar").classList.toggle("open");
$("#quickAdd").onclick=()=>openTaskModal();

function header(kicker,title,desc,action=""){return `<div class="module-header"><div><div class="eyebrow">${kicker}</div><h1>${title}</h1><p>${desc}</p></div>${action}</div>`}
function card(title,body,extra=""){return `<section class="card"><div class="card-head"><h3>${title}</h3>${extra}</div>${body}</section>`}
function progress(p){return `<div class="progress"><span style="width:${Math.max(0,Math.min(100,p))}%"></span></div>`}
function taskRows(limit=6){const list=state.tasks.filter(t=>!t.done).slice(0,limit);if(!list.length)return `<div class="empty">Нет активных задач. Добавь следующую цель.</div>`;return `<div class="list">${list.map(t=>`<div class="list-row"><input type="checkbox" aria-label="Выполнено" onchange="toggleTask(${t.id})"><div class="grow"><b>${esc(t.title)}</b><small>${esc(t.area)}${t.due?" · "+esc(t.due):""}</small></div><span class="tag">${esc(t.area)}</span></div>`).join("")}</div>`}
function render(){
 const c=$("#content");
 const views={
 overview:()=>overview(),human:()=>human(),academy:()=>academy(),metrics:()=>metrics(),research:()=>research(),agents:()=>agents(),knowledge:()=>knowledge(),roadmap:()=>roadmap(),tasks:()=>tasks(),settings:()=>settings()
 };
 c.innerHTML=(views[currentPage]||overview)();
}
function overview(){
 const done=state.tasks.filter(t=>t.done).length,total=state.tasks.length,projects=state.projects.length;
 return `<div class="hero"><div class="hero-row"><div><div class="eyebrow">PERSONAL INTELLIGENCE OPERATING SYSTEM</div><h1>Build beyond your limits.</h1><p>Единая среда для развития человеческих способностей, освоения наук, исследований и создания собственной AI-инфраструктуры. Не просто учись — измеряй, проверяй, создавай.</p></div><div class="hero-tag">◉ CIVILIZATION-MAX ACTIVE</div></div></div>
 <div class="grid grid-4">
 ${card("SYSTEM STATUS",`<div class="metric green">ONLINE</div><div class="metric-label">Локальная версия работает</div><div class="metric-foot">Офлайн-доступ после первого открытия</div>`)}
 ${card("ACTIVE TASKS",`<div class="metric">${total-done}</div><div class="metric-label">Открытых задач</div><div class="metric-foot">${done} выполнено всего</div>`)}
 ${card("RESEARCH PROJECTS",`<div class="metric">${projects}</div><div class="metric-label">Проектов в лаборатории</div><div class="metric-foot">Гипотезы и результаты фиксируются отдельно</div>`)}
 ${card("WEEKLY TARGET",`<div class="metric">${state.goals.completedHours}<small style="font-size:12px;color:#91a4bf"> / ${state.goals.weeklyHours} ч</small></div><div class="metric-label">Учебная нагрузка</div>${progress(state.goals.completedHours/state.goals.weeklyHours*100)}<div class="metric-foot">Записывай фактическое время в настройках</div>`)}
 </div>
 <div class="section-title">Operational overview <small>Текущее состояние системы</small></div>
 <div class="grid grid-2">
 ${card("PRIORITY QUEUE",taskRows(5),`<button class="btn ghost" onclick="go('tasks')">Все задачи →</button>`)}
 ${card("OMEGA ARCHITECTURE",`<div class="list">
 ${[['Human Intelligence','Когнитивные навыки и обучение','cyan'],['AI Intelligence','Специализированные агенты','violet'],['Knowledge System','Внешняя память и источники','green'],['OMEGA Lab','Эксперименты и симуляции','amber'],['Evaluation','Метрики и контроль качества','cyan']].map(x=>`<div class="list-row"><span class="dot" style="background:var(--${x[2]})"></span><div class="grow"><b>${x[0]}</b><small>${x[1]}</small></div><span class="tag">CORE</span></div>`).join("")}</div>`)}
 </div>
 <div class="section-title">Research pipeline <small>От вопроса до проверяемого результата</small></div>
 <div class="grid grid-3">
 ${["Literature map","Question & hypothesis","Baseline","Experiment","Validation & replication","External review"].map((x,i)=>card(`<span class="muted">0${i+1}</span> ${x}`,`<div class="metric accent" style="font-size:17px">${["SEARCH","DEFINE","REPRODUCE","TEST","VERIFY","REVIEW"][i]}</div><div class="metric-label">${["Собрать источники","Поставить вопрос","Повторить известное","Проверить гипотезу","Проверить устойчивость","Независимая критика"][i]}</div>`)).join("")}
 </div>`;
}
function human(){
 return `${header("BIOLOGICAL INTELLIGENCE","Human Intelligence","Развитие памяти, внимания, рассуждения, пространственного мышления и метакогниции. Тренируй реальные навыки и проверяй перенос на новых задачах.",`<button class="btn primary" onclick="openMetricModal()">＋ Записать результат</button>`)}
 <div class="grid grid-3">
 ${[
 ["MEMORY","Долговременное запоминание","Активное воспроизведение, интервальное повторение, отсроченные тесты."],
 ["WORKING MEMORY","Рабочая память","Удержание и преобразование информации. Измеряй точность, не только скорость."],
 ["ATTENTION","Внимание","Устойчивость, переключение и контроль отвлечений."],
 ["REASONING","Рассуждение","Логика, контрпримеры, причинно-следственные модели."],
 ["SPATIAL","Пространственное мышление","Геометрия, мысленное вращение и визуализация механизмов."],
 ["METACOGNITION","Метапознание","Калибровка уверенности и анализ собственных ошибок."]
 ].map((x,i)=>card(`<span class="accent">0${i+1}</span> ${x[0]}`,`<b>${x[1]}</b><p class="muted small" style="line-height:1.7">${x[2]}</p><button class="btn ghost" onclick="openExperimentModal('${x[0]}')">Создать эксперимент</button>`)).join("")}
 </div>
 <div class="section-title">Когнитивные эксперименты <small>Твои протоколы</small></div>
 ${state.experiments.length?`<div class="grid grid-2">${state.experiments.map(e=>card(esc(e.title),`<p class="small muted">${esc(e.hypothesis)}</p><div class="metric-label">Метрика: ${esc(e.metric)}</div><div class="btn-row" style="margin-top:12px"><span class="tag amber">${esc(e.status)}</span><button class="btn ghost" onclick="editExperiment(${e.id})">Открыть</button></div>`)).join("")}</div>`:`<div class="empty">Экспериментов пока нет.</div>`}
 <div class="danger-note" style="margin-top:16px">Важно: когнитивные тренировки не гарантируют повышения общего IQ. Оценивай конкретные навыки и перенос на незнакомые задачи. Не используй недосып или перегрузку как метод тренировки.</div>`;
}
const curriculum=[
 ["MATHEMATICS","Математика","Арифметика → алгебра → геометрия → precalculus → calculus → линейная алгебра → дискретная математика → вероятность и статистика → анализ → абстрактная алгебра → топология."],
 ["PHYSICS","Физика","Механика → электричество и магнетизм → волны → термодинамика → специальная относительность → квантовая механика → продвинутые специализации."],
 ["COMPUTER SCIENCE","Информатика","Python → алгоритмы и структуры данных → архитектура компьютеров → ОС и сети → базы данных → ML → Deep Learning → AI agents."],
 ["BIOLOGY","Биология","Клеточная биология → генетика → эволюция → физиология → нейронаука → системная биология."],
 ["CHEMISTRY","Химия","Общая → физическая → органическая → неорганическая → биохимия."],
 ["ENGINEERING","Инженерия","Механика → электроника → системы управления → робототехника → материалы."],
 ["ECONOMICS","Экономика","Микроэкономика → макроэкономика → статистика → эконометрика → теория игр."],
 ["PHILOSOPHY","Философия","Логика → эпистемология → философия науки → этика → философия сознания."],
 ["LANGUAGES","Языки","Фонетика → грамматика → лексика → аудирование → говорение → чтение и письмо."]
];
function academy(){
 return `${header("KNOWLEDGE & MASTERY","OMEGA Academy","Многоуровневая программа: от фундаментальных основ до исследовательской самостоятельности. Отмечай освоенные этапы и прикрепляй доказательства мастерства.")}
 <div class="danger-note">Прогресс в учебной карте — личная отметка, а не подтверждение компетентности. Переходи дальше после решения новых задач, объяснения материала и независимой проверки.</div>
 <div class="section-title">Дисциплины <small>Фундаментальная карта OMEGA</small></div>
 <div class="grid grid-2">${curriculum.map((x,i)=>card(`<span class="accent">${String(i+1).padStart(2,"0")}</span> ${x[1]}`,`<div class="tag">${x[0]}</div><p class="small muted" style="line-height:1.8">${x[2]}</p><button class="btn ghost" onclick="addTask('${x[1]}: определить следующий учебный этап','Academy')">＋ Добавить учебную задачу</button>`)).join("")}</div>
 <div class="section-title">Правило мастерства</div>
 <div class="grid grid-3">${["Объяснить без учебника","Решить новые задачи","Найти ограничения метода"].map((x,i)=>card(`GATE 0${i+1}`,`<b>${x}</b><p class="small muted">Обязательный критерий перед переходом к следующему уровню.</p>`)).join("")}</div>`;
}
function metrics(){
 const rows=state.metrics.slice().reverse();
 return `${header("MEASUREMENT & VALIDATION","Metrics & Benchmarks","Отдельные показатели по навыкам. Не своди интеллект к одному искусственному числу.",`<button class="btn primary" onclick="openMetricModal()">＋ Добавить измерение</button>`)}
 <div class="grid grid-4">${["Математика","Память","Программирование","Языки"].map((x,i)=>card(x,`<div class="metric">${rows.filter(r=>r.area===x).length}</div><div class="metric-label">Записей измерений</div>`)).join("")}</div>
 <div class="section-title">Журнал измерений <small>Новые задачи и отсроченные проверки</small></div>
 ${rows.length?`<div class="card table-wrap"><table class="table"><thead><tr><th>Навык</th><th>Тест</th><th>Результат</th><th>Дата</th><th>Заметка</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r.area)}</td><td>${esc(r.test)}</td><td>${esc(r.result)}</td><td>${esc(r.date)}</td><td>${esc(r.note||"—")}</td></tr>`).join("")}</tbody></table></div>`:`<div class="empty">Пока нет измерений. Зафиксируй исходный уровень — не пытайся угадывать его.</div>`}
 <div class="section-title">Рекомендуемый протокол</div><div class="grid grid-3">${[["Baseline","Исходное измерение до обучения."],["Delayed test","Повтор через 7, 30 и 90 дней."],["Transfer","Новые задачи, которых не было в тренировке."]].map(x=>card(x[0],`<p class="small muted">${x[1]}</p>`)).join("")}</div>`;
}
function research(){
 return `${header("SCIENTIFIC OUTPUT","Research Lab","Формулируй вопросы, фиксируй гипотезы, воспроизводи базовые результаты и создавай проверяемые артефакты.",`<button class="btn primary" onclick="openProjectModal()">＋ Новый проект</button>`)}
 <div class="grid grid-3">${state.projects.map(p=>card(esc(p.title),`<div class="tag">${esc(p.field)}</div><p class="small muted" style="line-height:1.6">${esc(p.description)}</p><div class="btn-row"><span class="tag ${p.status==="Active"?"green":"amber"}">${esc(p.status)}</span><button class="btn ghost" onclick="editProject(${p.id})">Управление</button></div>`)).join("")}</div>
 <div class="section-title">Research pipeline</div><div class="grid grid-3">${["Literature mapping","Research question","Baseline replication","Hypothesis","Experiment / model","Validation","Replication","External review","Publication"].map((x,i)=>card(`0${i+1} · ${x}`,`<p class="small muted">Документируй входные данные, метод, ограничения и критерии приёмки.</p>`)).join("")}</div>
 <div class="section-title">Исследовательские принципы</div><div class="grid grid-2">${card("Reproducibility","<p class='small muted'>Код, версии, параметры, данные и метод должны позволять повторить результат.</p>")}${card("Skepticism","<p class='small muted'>Ищи альтернативные объяснения, контрпримеры и отрицательные результаты.</p>")}</div>`;
}
const agentData=[
 ["ORCHESTRATOR","Планирование","Декомпозирует запросы, назначает задачи, следит за бюджетом и зависимостями."],
 ["RESEARCHER","Научный поиск","Ищет первичные источники, строит карту литературы и фиксирует цитаты."],
 ["TUTOR","Обучение","Объясняет концепции, подбирает последовательность и адаптирует упражнения."],
 ["EXAMINER","Проверка","Создаёт независимые тесты без подсказок из обучающего материала."],
 ["MATHEMATICIAN","Математика","Проверяет выводы, строит доказательства и ищет контрпримеры."],
 ["ENGINEER","Разработка","Создаёт код, симуляторы и инструменты; работает через тесты и ревью."],
 ["SCIENTIST","Эксперименты","Проектирует протоколы, переменные, контрольные условия и измерения."],
 ["SKEPTIC","Критика","Ищет логические ошибки, слабые допущения и альтернативные объяснения."],
 ["STATISTICIAN","Статистика","Планирует анализ, оценивает неопределённость и ограничения выборки."],
 ["LIBRARIAN","Знания","Управляет источниками, заметками, происхождением утверждений и связями."]
];
function agents(){
 return `${header("MULTI-AGENT INTELLIGENCE","AI Agents","Специализированные роли OMEGA. Сейчас это спецификация и диспетчер задач, а не подключённые автономные модели.",`<button class="btn primary" onclick="openTaskModal('AI Agent')">＋ Назначить задачу</button>`)}
 <div class="danger-note">AI-агенты не подключены к облачным моделям в этой версии. Для реального выполнения нужны backend, выбранные модели, API-ключи и безопасная система прав. Не вставляй секретные ключи в клиентское приложение.</div>
 <div class="grid grid-2" style="margin-top:15px">${agentData.map((a,i)=>`<section class="card"><div class="agent-card"><div class="agent-icon">${["◎","⌕","✧","✓","∑","⌘","⌬","⚑","σ","▤"][i]}</div><div><h3>${a[0]}</h3><span class="tag">${a[1]}</span><p>${a[2]}</p><button class="btn ghost" onclick="assignAgent('${a[0]}')">Создать задачу агенту</button></div></div></section>`).join("")}</div>
 <div class="section-title">Архитектурные требования</div><div class="grid grid-3">${["Разные критерии проверки","Ограниченные права и доступ","Журнал действий и ошибок"].map(x=>card("CONTROL",`<p class="small muted">${x}</p>`)).join("")}</div>`;
}
function knowledge(){
 return `${header("EXTERNAL MEMORY","Knowledge System","Внешняя память OMEGA. Сохраняй концепции, источники, гипотезы и связи между дисциплинами.",`<button class="btn primary" onclick="openNoteModal()">＋ Новая запись</button>`)}
 <div class="grid grid-4">${["Concepts","Theorems","Papers","Questions"].map(x=>card(x,`<div class="metric">${state.notes.filter(n=>n.type===x).length}</div><div class="metric-label">Записей</div>`)).join("")}</div>
 <div class="section-title">Knowledge entries</div>
 ${state.notes.length?`<div class="grid grid-2">${state.notes.slice().reverse().map(n=>`<div class="knowledge-node"><div class="tag">${esc(n.type)}</div><b>${esc(n.title)}</b><small>${esc(n.body)}</small><small>Источник: ${esc(n.source||"не указан")}</small></div>`).join("")}</div>`:`<div class="empty">База знаний пока пуста. Добавь первую концепцию или научный источник.</div>`}
 <div class="section-title">Структура каждой записи</div><div class="grid grid-3">${["Содержание + область","Источник + дата проверки","Связи + статус уверенности"].map(x=>card("RECORD SCHEMA",`<p class="small muted">${x}</p>`)).join("")}</div>`;
}
function roadmap(){
 const phases=[
 ["0–90 DAYS","Foundation build","Аудит, базовые измерения, PWA/knowledge system, первые агенты, первый воспроизводимый проект."],
 ["3–12 MONTHS","Foundational mastery","Математическая база, основы физики и CS, систематическая практика, первые вычислительные исследования."],
 ["1–3 YEARS","University depth","Продвинутые курсы, доказательства, алгоритмы, научная методология, глубокие специализации."],
 ["3–5 YEARS","Research independence","Самостоятельное воспроизведение исследований, собственные модели, внешнее ревью."],
 ["5–10 YEARS","Interdisciplinary innovation","Устойчивые исследовательские направления, инженерные прототипы, научные публикации."],
 ["10+ YEARS","Scientific contribution","Долгосрочный вклад в реальные научные, инженерные и интеллектуальные задачи."]
 ];
 return `${header("LONG-TERM STRATEGY","Civilization Roadmap","Дорожная карта на десятилетия. Переход определяется мастерством и проверяемыми результатами, а не календарём.")}
 <div class="card"><div class="timeline">${phases.map((p,i)=>`<div class="phase"><div class="eyebrow">${p[0]}</div><h4>${p[1]}</h4><p>${p[2]}</p></div>`).join("")}</div></div>
 <div class="section-title">Mastery gates</div><div class="grid grid-2">${["Объяснить тему без подсказок","Решить незнакомые задачи","Самостоятельно построить модель","Найти слабые места гипотезы","Воспроизвести результат","Получить независимую оценку"].map((x,i)=>card(`GATE 0${i+1}`,`<p class="small muted">${x}</p>`)).join("")}</div>`;
}
function tasks(){
 return `${header("EXECUTION SYSTEM","Daily Operations","Планируй работу, фиксируй выполнение и сохраняй контекст. Небольшой устойчивый прогресс важнее перегрузки.",`<button class="btn primary" onclick="openTaskModal()">＋ Новая задача</button>`)}
 <div class="grid grid-3">${card("OPEN",`<div class="metric">${state.tasks.filter(t=>!t.done).length}</div><div class="metric-label">Активные задачи</div>`)}${card("COMPLETED",`<div class="metric green">${state.tasks.filter(t=>t.done).length}</div><div class="metric-label">Выполненные задачи</div>`)}${card("TOTAL",`<div class="metric">${state.tasks.length}</div><div class="metric-label">Всего задач</div>`)}</div>
 <div class="section-title">Task board</div>
 <div class="grid grid-2">${["Open","Completed"].map((status,i)=>card(status,`<div class="list">${state.tasks.filter(t=>t.done===!!i).map(t=>`<div class="list-row"><input type="checkbox" ${t.done?"checked":""} onchange="toggleTask(${t.id})"><div class="grow"><b style="${t.done?"text-decoration:line-through;color:#71839b":""}">${esc(t.title)}</b><small>${esc(t.area)} ${t.due?"· "+esc(t.due):""}</small></div><button class="btn ghost" onclick="deleteTask(${t.id})">×</button></div>`).join("")||'<div class="empty">Пусто</div>'}</div>`)).join("")}</div>`;
}
function settings(){
 return `${header("SYSTEM CONFIGURATION","System Settings","Управление профилем, недельной нагрузкой, резервной копией и локальными данными.")}
 <div class="grid grid-2">
 ${card("OPERATOR PROFILE",`<div class="field"><label>Название профиля</label><input id="profileName" value="${esc(state.profile.name)}"></div><div class="field"><label>Текущий фокус</label><select id="profileFocus">${["Foundation","Mathematics","AI & CS","Theoretical Physics","Neuroscience","Research"].map(x=>`<option ${state.profile.focus===x?"selected":""}>${x}</option>`).join("")}</select></div><button class="btn primary" onclick="saveProfile()">Сохранить профиль</button>`)}
 ${card("WEEKLY LOAD",`<div class="field"><label>Цель часов в неделю</label><input id="weeklyHours" type="number" min="1" max="40" value="${state.goals.weeklyHours}"></div><div class="field"><label>Фактически выполнено</label><input id="completedHours" type="number" min="0" max="80" step=".5" value="${state.goals.completedHours}"></div><button class="btn primary" onclick="saveGoals()">Сохранить нагрузку</button><p class="small muted">Нагрузка должна оставаться совместимой со сном, учёбой, отдыхом и здоровьем.</p>`)}
 ${card("DATA BACKUP",`<p class="small muted">Экспортируй все локальные задачи, измерения, проекты, эксперименты и заметки в JSON-файл.</p><div class="btn-row"><button class="btn primary" onclick="exportData()">Экспорт JSON</button><label class="btn ghost" for="importFile">Импорт JSON</label><input id="importFile" type="file" accept="application/json" hidden onchange="importData(event)"></div>`)}
 ${card("SYSTEM LIMITATIONS",`<p class="small muted">Данные хранятся в localStorage текущего браузера. Очистка данных браузера может удалить их. Экспортируй резервные копии.</p><p class="small muted">Нет облачной синхронизации, серверной БД, реальных AI API или многопользовательских аккаунтов.</p><button class="btn danger" onclick="resetData()">Сбросить локальные данные</button>`)}
 </div>`;
}
function openModal(html){$("#modal").innerHTML=html;$("#modalBackdrop").classList.add("open")}
function closeModal(){$("#modalBackdrop").classList.remove("open")}
$("#modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal()});
function openTaskModal(area="General"){openModal(`<h2>Новая задача</h2><p>Добавь конкретное действие, которое можно проверить.</p><div class="field"><label>Название</label><input id="taskTitle" placeholder="Например: решить 10 задач по функциям"></div><div class="two-fields"><div class="field"><label>Направление</label><select id="taskArea">${["General","Academy","Human","Research","AI Agent","Knowledge","Engineering"].map(x=>`<option ${x===area?"selected":""}>${x}</option>`).join("")}</select></div><div class="field"><label>Срок</label><input id="taskDue" type="date"></div></div><div class="modal-actions"><button class="btn ghost" onclick="closeModal()">Отмена</button><button class="btn primary" onclick="saveTask()">Создать задачу</button></div>`)}
function saveTask(){const title=$("#taskTitle").value.trim();if(!title)return toast("Введи название задачи");state.tasks.push({id:Date.now(),title,area:$("#taskArea").value,due:$("#taskDue").value,done:false});save();closeModal();render();toast("Задача добавлена")}
function addTask(title,area){state.tasks.push({id:Date.now(),title,area,done:false,due:""});save();render();toast("Добавлено в Daily Operations")}
function toggleTask(id){const t=state.tasks.find(x=>x.id===id);if(t)t.done=!t.done;save();render()}
function deleteTask(id){state.tasks=state.tasks.filter(t=>t.id!==id);save();render();toast("Задача удалена")}
function openMetricModal(){openModal(`<h2>Новое измерение</h2><p>Фиксируй проверяемый результат, а не субъективное ощущение прогресса.</p><div class="field"><label>Навык</label><select id="mArea">${["Математика","Память","Программирование","Языки","Физика","Внимание","Шахматы","Научное чтение","Другое"].map(x=>`<option>${x}</option>`).join("")}</select></div><div class="field"><label>Тест / протокол</label><input id="mTest" placeholder="20 новых задач, тест через 7 дней..."></div><div class="two-fields"><div class="field"><label>Результат</label><input id="mResult" placeholder="16/20, 82%, 34 мин"></div><div class="field"><label>Дата</label><input id="mDate" type="date" value="${new Date().toISOString().slice(0,10)}"></div></div><div class="field"><label>Заметка / условия</label><textarea id="mNote" placeholder="Условия, сложность, ошибки, уверенность..."></textarea></div><div class="modal-actions"><button class="btn ghost" onclick="closeModal()">Отмена</button><button class="btn primary" onclick="saveMetric()">Сохранить</button></div>`)}
function saveMetric(){const test=$("#mTest").value.trim();if(!test)return toast("Укажи протокол теста");state.metrics.push({id:Date.now(),area:$("#mArea").value,test,result:$("#mResult").value,date:$("#mDate").value,note:$("#mNote").value});save();closeModal();render();toast("Измерение сохранено")}
function openExperimentModal(area="General"){openModal(`<h2>Новый когнитивный эксперимент</h2><div class="field"><label>Направление</label><input id="eArea" value="${esc(area)}"></div><div class="field"><label>Название</label><input id="eTitle" placeholder="Например: active recall vs rereading"></div><div class="field"><label>Гипотеза</label><textarea id="eHyp" placeholder="Какой эффект ожидаешь и почему?"></textarea></div><div class="field"><label>Основная метрика</label><input id="eMetric" placeholder="Точность через 7/30 дней"></div><div class="modal-actions"><button class="btn ghost" onclick="closeModal()">Отмена</button><button class="btn primary" onclick="saveExperiment()">Создать</button></div>`)}
function saveExperiment(){const title=$("#eTitle").value.trim();if(!title)return toast("Добавь название");state.experiments.push({id:Date.now(),title,hypothesis:$("#eHyp").value,metric:$("#eMetric").value,status:"Design",area:$("#eArea").value});save();closeModal();render();toast("Эксперимент создан")}
function editExperiment(id){const e=state.experiments.find(x=>x.id===id);if(!e)return;openModal(`<h2>${esc(e.title)}</h2><p>${esc(e.hypothesis)}</p><div class="field"><label>Статус</label><select id="eStatus">${["Design","Active","Analysis","Completed","Paused"].map(x=>`<option ${e.status===x?"selected":""}>${x}</option>`).join("")}</select></div><div class="field"><label>Метрика</label><input id="eEditMetric" value="${esc(e.metric)}"></div><div class="modal-actions"><button class="btn danger" onclick="deleteExperiment(${id})">Удалить</button><button class="btn ghost" onclick="closeModal()">Закрыть</button><button class="btn primary" onclick="updateExperiment(${id})">Сохранить</button></div>`)}
function updateExperiment(id){const e=state.experiments.find(x=>x.id===id);e.status=$("#eStatus").value;e.metric=$("#eEditMetric").value;save();closeModal();render()}
function deleteExperiment(id){state.experiments=state.experiments.filter(x=>x.id!==id);save();closeModal();render()}
function openProjectModal(){openModal(`<h2>Новый исследовательский проект</h2><div class="field"><label>Название</label><input id="pTitle"></div><div class="field"><label>Дисциплины</label><input id="pField" placeholder="Математика + физика + CS"></div><div class="field"><label>Исследовательский вопрос / описание</label><textarea id="pDesc"></textarea></div><div class="modal-actions"><button class="btn ghost" onclick="closeModal()">Отмена</button><button class="btn primary" onclick="saveProject()">Создать</button></div>`)}
function saveProject(){const title=$("#pTitle").value.trim();if(!title)return toast("Укажи название проекта");state.projects.push({id:Date.now(),title,field:$("#pField").value,description:$("#pDesc").value,status:"Planning"});save();closeModal();render();toast("Проект добавлен")}
function editProject(id){const p=state.projects.find(x=>x.id===id);if(!p)return;openModal(`<h2>${esc(p.title)}</h2><div class="field"><label>Статус</label><select id="pStatus">${["Backlog","Planning","Active","Review","Completed","Paused"].map(x=>`<option ${p.status===x?"selected":""}>${x}</option>`).join("")}</select></div><div class="field"><label>Описание</label><textarea id="pDescription">${esc(p.description)}</textarea></div><div class="modal-actions"><button class="btn ghost" onclick="closeModal()">Закрыть</button><button class="btn primary" onclick="updateProject(${id})">Сохранить</button></div>`)}
function updateProject(id){const p=state.projects.find(x=>x.id===id);p.status=$("#pStatus").value;p.description=$("#pDescription").value;save();closeModal();render()}
function assignAgent(agent){openTaskModal("AI Agent");setTimeout(()=>{$("#taskTitle").value=`[${agent}] `},0)}
function openNoteModal(){openModal(`<h2>Новая запись базы знаний</h2><div class="field"><label>Тип</label><select id="nType">${["Concepts","Theorems","Papers","Questions","Models","Experiments"].map(x=>`<option>${x}</option>`).join("")}</select></div><div class="field"><label>Заголовок</label><input id="nTitle"></div><div class="field"><label>Содержание</label><textarea id="nBody"></textarea></div><div class="field"><label>Источник / ссылка</label><input id="nSource" placeholder="Автор, книга, DOI или URL"></div><div class="modal-actions"><button class="btn ghost" onclick="closeModal()">Отмена</button><button class="btn primary" onclick="saveNote()">Сохранить</button></div>`)}
function saveNote(){const title=$("#nTitle").value.trim();if(!title)return toast("Добавь заголовок");state.notes.push({id:Date.now(),type:$("#nType").value,title,body:$("#nBody").value,source:$("#nSource").value});save();closeModal();render();toast("Запись добавлена")}
function saveProfile(){state.profile.name=$("#profileName").value;state.profile.focus=$("#profileFocus").value;save();toast("Профиль сохранён")}
function saveGoals(){state.goals.weeklyHours=Math.max(1,Number($("#weeklyHours").value)||14);state.goals.completedHours=Math.max(0,Number($("#completedHours").value)||0);save();render();toast("Нагрузка сохранена")}
function exportData(){const blob=new Blob([JSON.stringify({version:1,exportedAt:new Date().toISOString(),data:state},null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="omega-backup-"+new Date().toISOString().slice(0,10)+".json";a.click();URL.revokeObjectURL(a.href);toast("Резервная копия подготовлена")}
function importData(ev){const file=ev.target.files[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const parsed=JSON.parse(reader.result);const d=parsed.data||parsed;if(!d.tasks||!d.projects)throw Error();state={...defaults,...d};save();render();toast("Данные импортированы")}catch{toast("Не удалось прочитать резервную копию")}};reader.readAsText(file)}
function resetData(){if(!confirm("Удалить все локальные данные OMEGA? Сначала экспортируй резервную копию."))return;localStorage.removeItem(STORE_KEY);state=structuredClone(defaults);render();toast("Локальные данные сброшены")}
render();