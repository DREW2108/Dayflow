/* ==========================================
   DAYFLOW
   Personal organization application
========================================== */

const STORAGE_KEY = "dayflow_data_v1";

const DAY_NAMES = [
    "Domingo",
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado"
];

const DAY_SHORT = [
    "DOM", "LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB"
];

const CATEGORIES = [
    "Personal",
    "Higiene",
    "Hogar",
    "Estudios",
    "Ejercicio",
    "Salud",
    "Mascotas",
    "Familia",
    "Alimentación"
];

const APPEARANCE_PALETTES = {
    rose: {
        swatch: "#a86162",
        light: { bg: "#f2e9e2", surface: "rgba(255,249,244,.9)", deep: "rgba(237,222,213,.86)", text: "#493a36", muted: "#806e65", accent: "#a86162", accentSurface: "rgba(168,97,98,.12)", glow: "rgba(204,133,119,.3)", secondary: "rgba(218,180,131,.23)", banner: ["#ecddd3", "#f4e8df"], bannerBorder: "rgba(168,97,98,.2)" },
        dark: { bg: "#211b1a", surface: "rgba(54,41,38,.9)", deep: "rgba(37,29,28,.9)", text: "#f2e7df", muted: "#b7a39a", accent: "#d59a91", accentSurface: "rgba(213,154,145,.14)", glow: "rgba(190,105,95,.32)", secondary: "rgba(213,170,113,.2)", banner: ["#49312f", "#30282d"], bannerBorder: "rgba(213,154,145,.22)" }
    },
    sage: {
        swatch: "#667b59",
        light: { bg: "#eaeee4", surface: "rgba(249,250,242,.9)", deep: "rgba(222,230,213,.86)", text: "#3d4639", muted: "#707b69", accent: "#667b59", accentSurface: "rgba(102,123,89,.12)", glow: "rgba(126,157,101,.3)", secondary: "rgba(190,180,125,.22)", banner: ["#dce7d7", "#edf0df"], bannerBorder: "rgba(102,123,89,.2)" },
        dark: { bg: "#1b221c", surface: "rgba(43,55,43,.9)", deep: "rgba(30,40,31,.9)", text: "#e9eee3", muted: "#aab6a2", accent: "#a5bb91", accentSurface: "rgba(165,187,145,.13)", glow: "rgba(103,153,99,.3)", secondary: "rgba(186,174,103,.18)", banner: ["#293d31", "#29352e"], bannerBorder: "rgba(165,187,145,.2)" }
    },
    ocean: {
        swatch: "#557d80",
        light: { bg: "#e8efed", surface: "rgba(247,251,249,.9)", deep: "rgba(216,231,228,.86)", text: "#394746", muted: "#6d7d79", accent: "#557d80", accentSurface: "rgba(85,125,128,.12)", glow: "rgba(100,166,157,.28)", secondary: "rgba(198,176,132,.2)", banner: ["#d4e6e1", "#e7ece1"], bannerBorder: "rgba(85,125,128,.2)" },
        dark: { bg: "#1a2323", surface: "rgba(40,56,56,.9)", deep: "rgba(27,39,39,.9)", text: "#e6efec", muted: "#a4b8b2", accent: "#94bbb3", accentSurface: "rgba(148,187,179,.13)", glow: "rgba(82,157,149,.3)", secondary: "rgba(196,166,112,.18)", banner: ["#25403d", "#293b3a"], bannerBorder: "rgba(148,187,179,.2)" }
    },
    honey: {
        swatch: "#9e7439",
        light: { bg: "#f1ecdf", surface: "rgba(255,251,241,.91)", deep: "rgba(235,224,200,.86)", text: "#494132", muted: "#817660", accent: "#9e7439", accentSurface: "rgba(158,116,57,.12)", glow: "rgba(198,157,87,.3)", secondary: "rgba(180,120,105,.18)", banner: ["#eee2c9", "#f5eddc"], bannerBorder: "rgba(158,116,57,.2)" },
        dark: { bg: "#242016", surface: "rgba(55,47,32,.91)", deep: "rgba(38,33,23,.9)", text: "#f2ebd9", muted: "#b8aa8c", accent: "#d5b078", accentSurface: "rgba(213,176,120,.13)", glow: "rgba(184,134,55,.28)", secondary: "rgba(176,110,94,.18)", banner: ["#493a25", "#373126"], bannerBorder: "rgba(213,176,120,.2)" }
    },
    lavender: {
        swatch: "#826d91",
        light: { bg: "#eee9f0", surface: "rgba(251,247,252,.91)", deep: "rgba(229,219,234,.86)", text: "#453e49", muted: "#807486", accent: "#826d91", accentSurface: "rgba(130,109,145,.12)", glow: "rgba(156,126,170,.28)", secondary: "rgba(204,174,133,.2)", banner: ["#e6ddeb", "#f0e5e4"], bannerBorder: "rgba(130,109,145,.2)" },
        dark: { bg: "#201b24", surface: "rgba(49,41,56,.91)", deep: "rgba(34,29,39,.9)", text: "#eee7f1", muted: "#b2a6b9", accent: "#bba8c8", accentSurface: "rgba(187,168,200,.13)", glow: "rgba(137,105,159,.29)", secondary: "rgba(197,157,115,.18)", banner: ["#3b3047", "#332b37"], bannerBorder: "rgba(187,168,200,.2)" }
    }
};

const LEGACY_PALETTES = {
    "#a78bfa": "lavender",
    "#34d399": "sage",
    "#60a5fa": "ocean",
    "#f59e0b": "honey",
    "#fb7185": "rose"
};

const FONT_FAMILIES = {
    system: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    rounded: '"Trebuchet MS", "Arial Rounded MT Bold", system-ui, sans-serif',
    serif: 'Georgia, "Times New Roman", serif',
    mono: '"Courier New", Consolas, monospace'
};

function getTodayKey() {
    return dateKey(new Date());
}

function dateKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");

    return `${y}-${m}-${d}`;
}

function createTask(name, category, time, period, options = {}) {
    return {
        id: crypto.randomUUID(),
        name,
        category,
        time,
        period,
        completed: false,
        optional: false,
        ...options
    };
}


/* ==========================================
   DEFAULT ROUTINE
========================================== */

function createDefaultData() {

    const routines = {};

    for (let day = 0; day < 7; day++) {

        const tasks = [];

        // MORNING

        tasks.push(
            createTask("Levantarse", "Personal", "06:00", "Mañana"),
            createTask("Lavarse la cara", "Higiene", "06:10", "Mañana"),
            createTask("Cepillarse los dientes", "Higiene", "06:15", "Mañana"),
            createTask("Tender la cama", "Hogar", "06:20", "Mañana"),
            createTask("Abrir ventanas y ventilar", "Hogar", "06:30", "Mañana"),
            createTask("Organizar la habitación", "Hogar", "06:40", "Mañana"),
            createTask("Tomar agua", "Salud", "07:00", "Mañana"),
            createTask("Desayunar", "Alimentación", "07:30", "Mañana"),
            createTask("Bañarse", "Higiene", "08:00", "Mañana"),
            createTask("Vestirse y alistarse", "Personal", "08:30", "Mañana")
        );


        // SUNDAY SPECIAL ROUTINE

        if (day === 0) {

            tasks.length = 0;

            tasks.push(
                createTask("Levantarse temprano", "Personal", "06:00", "Mañana"),
                createTask("Lavarse la cara y cepillarse", "Higiene", "06:10", "Mañana"),
                createTask("Tender la cama", "Hogar", "06:20", "Mañana"),
                createTask("Organizar la casa", "Hogar", "06:30", "Mañana"),
                createTask("Barrer y limpiar áreas principales", "Hogar", "07:15", "Mañana"),
                createTask("Preparar el desayuno", "Alimentación", "07:45", "Mañana"),
                createTask("Desayunar", "Alimentación", "08:10", "Mañana"),
                createTask("Bañarse y alistarse", "Higiene", "08:25", "Mañana"),
                createTask("Asistir a la iglesia", "Personal", "09:00", "Mañana", {
                    endTime: "12:00"
                }),
                createTask("Preparar el almuerzo", "Alimentación", "12:30", "Tarde"),
                createTask("Almorzar", "Alimentación", "13:30", "Tarde")
            );

        } else {

            // NORMAL DAYS

            tasks.push(
                createTask("Estudiar programación", "Estudios", "09:00", "Mañana"),
                createTask("Practicar inglés", "Estudios", "10:30", "Mañana"),
                createTask("Preparar el almuerzo", "Alimentación", "12:00", "Mediodía"),
                createTask("Almorzar", "Alimentación", "13:00", "Mediodía"),
                createTask("Lavar los platos", "Hogar", "13:30", "Mediodía"),
                createTask("Limpiar la cocina", "Hogar", "13:45", "Mediodía"),
                createTask("Sacar a pasear los perros", "Mascotas", "14:30", "Tarde"),
                createTask("Hacer ejercicio físico", "Ejercicio", "16:00", "Tarde"),
                createTask("Estirar el cuerpo", "Ejercicio", "16:40", "Tarde"),
                createTask("Trabajar en proyectos personales", "Estudios", "17:00", "Tarde"),
                createTask("Preparar la cena", "Alimentación", "19:00", "Noche"),
                createTask("Lavar los platos", "Hogar", "19:30", "Noche"),
                createTask("Organizar la sala", "Hogar", "20:00", "Noche"),
                createTask("Lavarse la cara", "Higiene", "21:00", "Noche"),
                createTask("Cepillarse los dientes", "Higiene", "21:10", "Noche"),
                createTask("Revisar las actividades del día", "Personal", "21:20", "Noche"),
                createTask("Dormir", "Personal", "22:00", "Noche")
            );

        }


        // WATER REMINDER

        tasks.push(
            createTask("Tomar agua", "Salud", "10:00", "Mañana"),
            createTask("Tomar agua", "Salud", "11:30", "Mañana"),
            createTask("Tomar agua", "Salud", "15:30", "Tarde"),
            createTask("Tomar agua", "Salud", "18:00", "Tarde")
        );


        // PETS

        tasks.push(
            createTask("Dar comida a los perros", "Mascotas", "07:00", "Mañana"),
            createTask("Cambiar el agua de los perros", "Mascotas", "07:05", "Mañana"),
            createTask("Dar comida a los perros", "Mascotas", "18:30", "Noche")
        );


        // WEEKLY LAUNDRY: MONDAY AND THURSDAY

        if (day === 1 || day === 4) {

            tasks.push(
                createTask("Separar la ropa blanca y de color", "Hogar", "09:00", "Mañana"),
                createTask("Lavar la ropa", "Hogar", "09:15", "Mañana"),
                createTask("Tender la ropa", "Hogar", "10:00", "Mañana"),
                createTask("Recoger la ropa seca", "Hogar", "17:30", "Tarde")
            );

        }


        // TRASH AND BATHROOM: TUESDAY, THURSDAY, SATURDAY

        if ([2, 4, 6].includes(day)) {

            tasks.push(
                createTask("Sacar la basura", "Hogar", "08:30", "Mañana"),
                createTask("Limpiar el sanitario", "Hogar", "09:00", "Mañana"),
                createTask("Lavar el lavamanos", "Hogar", "09:15", "Mañana"),
                createTask("Limpiar los espejos", "Hogar", "09:25", "Mañana"),
                createTask("Lavar la ducha", "Hogar", "09:35", "Mañana"),
                createTask("Barrer y trapear el baño", "Hogar", "09:50", "Mañana"),
                createTask("Cambiar las toallas", "Hogar", "10:00", "Mañana")
            );

        }


        // OTHER HOUSE TASKS

        if (day === 1) {
            tasks.push(
                createTask("Barrer y trapear toda la casa", "Hogar", "11:00", "Mañana"),
                createTask("Limpiar espejos", "Hogar", "11:30", "Mañana")
            );
        }

        if (day === 3) {
            tasks.push(
                createTask("Organizar habitaciones", "Hogar", "10:00", "Mañana"),
                createTask("Cambiar sábanas", "Hogar", "10:30", "Mañana"),
                createTask("Limpiar muebles", "Hogar", "11:00", "Mañana")
            );
        }

        if (day === 5) {
            tasks.push(
                createTask("Limpiar la nevera", "Hogar", "10:00", "Mañana"),
                createTask("Limpiar la estufa", "Hogar", "10:30", "Mañana"),
                createTask("Limpiar gabinetes", "Hogar", "11:00", "Mañana")
            );
        }


        // FAMILY

        if (day === 0 || day === 6) {
            tasks.push(
                createTask("Compartir tiempo con mi abuela", "Familia", "15:00", "Tarde", {
                    optional: true
                })
            );
        }


        // WEEKLY CLEANING

        routines[day] = tasks;

    }

    return {
        routines,
        records: {},
        water: {},
        personalActivities: [],
        accent: "#a86162",
        palette: "rose",
        theme: "light",
        font: "serif"
    };

}


/* ==========================================
   STORAGE
========================================== */

function loadData() {

    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
        try {
            return JSON.parse(saved);
        } catch (error) {
            console.error("Error leyendo los datos", error);
        }
    }

    return createDefaultData();

}

let data = loadData();

function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}


/* ==========================================
   DATE MANAGEMENT
========================================== */

let selectedDate = new Date();

let calendarDate = new Date();

function getDayTasks(date) {

    const day = date.getDay();
    const key = dateKey(date);

    const tasks = JSON.parse(JSON.stringify(data.routines[day] || []));

    const customTasks = data.personalActivities.filter(
        task => task.date === key
    );

    tasks.push(...customTasks);

    const records = data.records[key] || {};

    return tasks.map(task => ({
        ...task,
        completed: records[task.id] !== undefined
            ? records[task.id]
            : task.completed
    }));

}


/* ==========================================
   NAVIGATION
========================================== */

function navigate(page) {

    document.querySelectorAll(".page").forEach(section => {
        section.classList.remove("active");
    });

    document.querySelectorAll("[data-page]").forEach(button => {
        const mobileMorePage = button.classList.contains("mobile-nav")
            && button.dataset.page === "more"
            && ["house", "statistics", "settings"].includes(page);
        const isCurrent = button.dataset.page === page || mobileMorePage;
        button.classList.toggle("active", isCurrent);
        if (isCurrent) button.setAttribute("aria-current", "page");
        else button.removeAttribute("aria-current");
    });

    const target = document.getElementById(`page-${page}`);

    if (target) {
        target.classList.add("active");
    }

    const names = {
        home: "Inicio",
        routine: "Mi rutina",
        house: "Mi hogar",
        personal: "Mi espacio",
        calendar: "Calendario",
        statistics: "Estadísticas",
        settings: "Configuración",
        more: "Más opciones"
    };

    document.getElementById("page-name").textContent = names[page] || page;

    if (page === "routine") renderRoutine();
    if (page === "house") renderHouse();
    if (page === "personal") renderPersonal();
    if (page === "calendar") renderCalendar();
    if (page === "statistics") renderStatistics();

    window.scrollTo({ top: 0, behavior: "smooth" });

    lucide.createIcons();

}

document.querySelectorAll("[data-page]").forEach(button => {
    button.addEventListener("click", () => navigate(button.dataset.page));
});

document.querySelectorAll("[data-goto]").forEach(button => {
    button.addEventListener("click", () => navigate(button.dataset.goto));
});

const glassSurfaces = ".card, .mobile-navigation, .topbar, .modal";

document.addEventListener("pointermove", event => {
    const surface = event.target.closest(glassSurfaces);
    if (!surface) return;

    const bounds = surface.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;

    surface.style.setProperty("--glass-x", `${Math.max(0, Math.min(100, x))}%`);
    surface.style.setProperty("--glass-y", `${Math.max(0, Math.min(100, y))}%`);
    surface.classList.add("glass-active");
});

document.addEventListener("pointerout", event => {
    const surface = event.target.closest(glassSurfaces);
    if (!surface || (event.relatedTarget instanceof Node && surface.contains(event.relatedTarget))) return;
    surface.classList.remove("glass-active");
});


/* ==========================================
   HEADER
========================================== */

function renderHeader() {

    const now = new Date();

    document.getElementById("header-date").textContent =
        now.toLocaleDateString("es-CO", {
            weekday: "long",
            day: "numeric",
            month: "long"
        });

    document.getElementById("today-day").textContent =
        DAY_NAMES[now.getDay()];

    document.getElementById("today-number").textContent =
        now.getDate();

    document.getElementById("today-month").textContent =
        now.toLocaleDateString("es-CO", { month: "long" });

}


/* ==========================================
   TASK RENDERING
========================================== */

function taskHTML(task, date) {

    return `
        <div class="task-item ${task.completed ? "completed" : ""}">

            <button
                class="task-check ${task.completed ? "checked" : ""}"
                data-task-id="${task.id}"
                data-task-date="${dateKey(date)}"
                aria-label="Marcar actividad">

                ${task.completed ? '<i data-lucide="check"></i>' : ""}

            </button>

            <div class="task-info">
                <strong>${escapeHTML(task.name)}</strong>
                <small>${escapeHTML(task.category)}</small>
            </div>

            <span class="task-time">${task.time || ""}</span>

        </div>
    `;

}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function bindTaskButtons(container) {

    container.querySelectorAll("[data-task-id]").forEach(button => {

        button.addEventListener("click", () => {

            const id = button.dataset.taskId;
            const key = button.dataset.taskDate;

            if (!data.records[key]) {
                data.records[key] = {};
            }

            data.records[key][id] = !data.records[key][id];

            saveData();

            renderHome();

            if (document.getElementById("page-routine").classList.contains("active")) {
                renderRoutine();
            }

            if (document.getElementById("page-house").classList.contains("active")) {
                renderHouse();
            }

            if (document.getElementById("page-calendar").classList.contains("active")) {
                renderCalendar();
            }

            if (document.getElementById("page-statistics").classList.contains("active")) {
                renderStatistics();
            }

        });

    });

    lucide.createIcons();

}


/* ==========================================
   HOME DASHBOARD
========================================== */

function renderHome() {

    const today = new Date();

    const tasks = getDayTasks(today);

    const completed = tasks.filter(task => task.completed).length;

    const total = tasks.length;

    const pending = total - completed;

    const percentage = total
        ? Math.round((completed / total) * 100)
        : 0;

    document.getElementById("progress-number").textContent = percentage + "%";

    document.getElementById("completed-count").textContent = completed;

    document.getElementById("pending-count").textContent = pending;

    document.getElementById("total-count").textContent = total;

    document.getElementById("progress-circle").style.background =
        `conic-gradient(var(--accent) ${percentage * 3.6}deg, var(--track) 0deg)`;

    document.getElementById("daily-percentage").textContent = percentage + "%";

    document.getElementById("daily-progress").style.width = percentage + "%";

    document.getElementById("daily-summary").textContent =
        `${completed} de ${total} actividades completadas`;

    const container = document.getElementById("home-tasks");

    const nextTasks = tasks
        .sort((a, b) => (a.time || "").localeCompare(b.time || ""))
        .slice(0, 8);

    container.innerHTML = nextTasks.length
        ? nextTasks.map(task => taskHTML(task, today)).join("")
        : '<div class="empty-state">No tienes actividades programadas.</div>';

    bindTaskButtons(container);

    renderWater();

}


/* ==========================================
   WATER TRACKER
========================================== */

function getWaterCount(date = new Date()) {
    return data.water[dateKey(date)] || 0;
}

function renderWater() {

    const count = getWaterCount();

    document.getElementById("water-count").textContent = count;

    const container = document.getElementById("water-glasses");

    container.innerHTML = Array.from({ length: 8 }, (_, index) => `
        <div class="glass ${index < count ? "filled" : ""}">
            ${index < count ? "✓" : ""}
        </div>
    `).join("");

}

document.getElementById("add-water").addEventListener("click", () => {

    const key = getTodayKey();

    data.water[key] = Math.min(8, getWaterCount() + 1);

    saveData();

    renderWater();

});

document.getElementById("water-glasses").addEventListener("click", () => {

    const key = getTodayKey();

    data.water[key] = Math.max(0, getWaterCount() - 1);

    saveData();

    renderWater();

});


/* ==========================================
   WEEKDAY SELECTOR
========================================== */

function renderWeekdays() {

    const container = document.getElementById("weekday-selector");

    const start = new Date(selectedDate);

    start.setDate(start.getDate() - start.getDay());

    container.innerHTML = "";

    for (let i = 0; i < 7; i++) {

        const date = new Date(start);

        date.setDate(start.getDate() + i);

        const button = document.createElement("button");

        button.className =
            "weekday-button " +
            (dateKey(date) === dateKey(selectedDate) ? "active" : "");

        button.innerHTML = `
            <span>${DAY_SHORT[date.getDay()]}</span>
            <strong>${date.getDate()}</strong>
        `;

        button.addEventListener("click", () => {
            selectedDate = date;
            renderRoutine();
        });

        container.appendChild(button);

    }

}


/* ==========================================
   ROUTINE PAGE
========================================== */

function renderRoutine() {

    renderWeekdays();

    const date = new Date(selectedDate);

    document.getElementById("routine-date-title").textContent =
        date.toLocaleDateString("es-CO", {
            weekday: "long",
            day: "numeric",
            month: "long"
        });

    const tasks = getDayTasks(date);

    const periods = ["Mañana", "Mediodía", "Tarde", "Noche"];

    const container = document.getElementById("routine-tasks");

    container.innerHTML = periods.map(period => {

        const filtered = tasks.filter(task => task.period === period);

        if (!filtered.length) return "";

        return `
            <div class="routine-group">

                <h3>${period}</h3>

                <div class="card">
                    ${filtered
                .sort((a, b) => (a.time || "").localeCompare(b.time || ""))
                .map(task => taskHTML(task, date))
                .join("")}
                </div>

            </div>
        `;

    }).join("");

    bindTaskButtons(container);

}


/* ==========================================
   ADD CUSTOM TASK
========================================== */

const modal = document.getElementById("task-modal");

document.getElementById("add-task-btn").addEventListener("click", () => {
    modal.classList.add("open");
});

document.getElementById("close-modal").addEventListener("click", () => {
    modal.classList.remove("open");
});

modal.addEventListener("click", event => {
    if (event.target === modal) {
        modal.classList.remove("open");
    }
});

document.getElementById("task-form").addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("task-name").value.trim();

    const category = document.getElementById("task-category").value;

    const time = document.getElementById("task-time").value;

    const frequency = document.getElementById("task-frequency").value;

    if (!name) return;

    const date = new Date(selectedDate);

    const period = time < "12:00"
        ? "Mañana"
        : time < "14:00"
            ? "Mediodía"
            : time < "19:00"
                ? "Tarde"
                : "Noche";

    const task = createTask(name, category, time, period);

    if (frequency === "daily") {

        for (let day = 0; day < 7; day++) {
            data.routines[day].push({
                ...task,
                id: crypto.randomUUID()
            });
        }

    } else {

        data.personalActivities.push({
            ...task,
            date: dateKey(date)
        });

    }

    saveData();

    modal.classList.remove("open");

    event.target.reset();

    renderRoutine();

    renderHome();

});


/* ==========================================
   HOUSE PAGE
========================================== */

const houseSchedule = [
    {
        day: 1,
        title: "Lunes",
        description: "Limpieza general y lavandería.",
        activities: [
            "Lavar ropa",
            "Barrer y trapear la casa",
            "Limpiar espejos",
            "Tender y recoger la ropa"
        ]
    },
    {
        day: 2,
        title: "Martes",
        description: "Basura y limpieza del baño.",
        activities: [
            "Sacar la basura",
            "Limpiar el sanitario",
            "Lavar el lavamanos",
            "Limpiar los espejos",
            "Lavar la ducha",
            "Trapear el baño"
        ]
    },
    {
        day: 3,
        title: "Miércoles",
        description: "Organización de habitaciones.",
        activities: [
            "Organizar habitaciones",
            "Cambiar sábanas",
            "Limpiar muebles",
            "Quitar el polvo"
        ]
    },
    {
        day: 4,
        title: "Jueves",
        description: "Lavandería, basura y baño.",
        activities: [
            "Lavar ropa",
            "Sacar la basura",
            "Limpiar el sanitario",
            "Lavar el lavamanos",
            "Limpiar espejos",
            "Lavar la ducha",
            "Tender la ropa"
        ]
    },
    {
        day: 5,
        title: "Viernes",
        description: "Limpieza de la cocina.",
        activities: [
            "Limpiar la nevera",
            "Limpiar la estufa",
            "Limpiar gabinetes",
            "Desinfectar el lavaplatos",
            "Barrer y trapear"
        ]
    },
    {
        day: 6,
        title: "Sábado",
        description: "Limpieza general del baño y basura.",
        activities: [
            "Sacar la basura",
            "Lavar el sanitario",
            "Lavar la ducha",
            "Limpiar lavamanos",
            "Cambiar toallas",
            "Trapear el baño",
            "Organizar la casa"
        ]
    },
    {
        day: 0,
        title: "Domingo",
        description: "Organizar la casa antes de ir a la iglesia.",
        activities: [
            "Tender la cama",
            "Organizar la casa",
            "Barrer áreas principales",
            "Limpiar superficies",
            "Preparar el desayuno"
        ]
    }
];

function renderHouse() {

    const container = document.getElementById("house-grid");

    const today = new Date();

    container.innerHTML = houseSchedule.map(day => {

        const tasks = getDayTasks(
            new Date(today.getFullYear(), today.getMonth(), today.getDate() + ((day.day - today.getDay() + 7) % 7))
        );

        return `
            <div class="house-day">

                <span class="eyebrow">${day.title.toUpperCase()}</span>

                <h3>${day.description}</h3>

                ${day.activities.map((activity, index) => {

            const existing = tasks.find(task =>
                task.name.toLowerCase() === activity.toLowerCase()
            );

            if (!existing) {
                return `
                            <div class="task-item">
                                <div class="task-info">
                                    <strong>${escapeHTML(activity)}</strong>
                                </div>
                            </div>
                        `;
            }

            return taskHTML(existing, new Date(
                today.getFullYear(),
                today.getMonth(),
                today.getDate() + ((day.day - today.getDay() + 7) % 7)
            ));

        }).join("")}

            </div>
        `;

    }).join("");

    bindTaskButtons(container);

}


/* ==========================================
   PERSONAL SPACE
========================================== */

const personalCategories = [
    {
        title: "Creatividad",
        description: "Expresa tus ideas.",
        icon: "palette",
        color: "purple"
    },
    {
        title: "Entretenimiento",
        description: "Disfruta tus favoritos.",
        icon: "clapperboard",
        color: "blue"
    },
    {
        title: "Autocuidado",
        description: "Dedica tiempo a ti.",
        icon: "flower-2",
        color: "green"
    },
    {
        title: "Tranquilidad",
        description: "Desconecta y descansa.",
        icon: "moon-star",
        color: "purple"
    },
    {
        title: "Experiencias",
        description: "Descubre cosas nuevas.",
        icon: "compass",
        color: "blue"
    },
    {
        title: "Pasatiempos",
        description: "Haz lo que te gusta.",
        icon: "sparkles",
        color: "green"
    }
];

const personalActivities = [
    ["Dibujar y hacer bocetos", "Creatividad"],
    ["Crear canciones", "Creatividad"],
    ["Diseñar aplicaciones", "Creatividad"],
    ["Escribir historias", "Creatividad"],
    ["Escuchar música", "Entretenimiento"],
    ["Ver una película", "Entretenimiento"],
    ["Ver una serie", "Entretenimiento"],
    ["Leer una novela", "Entretenimiento"],
    ["Jugar videojuegos", "Entretenimiento"],
    ["Hacer una rutina facial", "Autocuidado"],
    ["Tomar un baño relajante", "Autocuidado"],
    ["Cuidar mi cabello", "Autocuidado"],
    ["Meditar", "Tranquilidad"],
    ["Salir a caminar", "Tranquilidad"],
    ["Descansar sin celular", "Tranquilidad"],
    ["Visitar un lugar nuevo", "Experiencias"],
    ["Salir a tomar un café", "Experiencias"],
    ["Probar algo diferente", "Experiencias"],
    ["Aprender a tocar un instrumento", "Pasatiempos"]
];

function renderPersonal() {

    document.getElementById("personal-categories").innerHTML =
        personalCategories.map(category => `
            <div class="personal-category">

                <div class="small-icon ${category.color}">
                    <i data-lucide="${category.icon}"></i>
                </div>

                <h3>${category.title}</h3>

                <p>${category.description}</p>

            </div>
        `).join("");

    document.getElementById("personal-activities").innerHTML =
        personalActivities.map(activity => `
            <div class="personal-activity">

                <span class="eyebrow">${activity[1]}</span>

                <h3>${activity[0]}</h3>

                <button
                    data-personal="${escapeHTML(activity[0])}">
                    Agregar a mi día +
                </button>

            </div>
        `).join("");

    document.querySelectorAll("[data-personal]").forEach(button => {

        button.addEventListener("click", () => {

            const name = button.dataset.personal;

            const task = createTask(
                name,
                "Personal",
                "17:00",
                "Tarde",
                { optional: true }
            );

            data.personalActivities.push({
                ...task,
                date: getTodayKey()
            });

            saveData();

            button.textContent = "Agregada ✓";

            button.disabled = true;

        });

    });

    lucide.createIcons();

}


/* ==========================================
   CALENDAR
========================================== */

let calendarSelectedDate = new Date();

function renderCalendar() {

    const year = calendarDate.getFullYear();

    const month = calendarDate.getMonth();

    document.getElementById("calendar-month").textContent =
        calendarDate.toLocaleDateString("es-CO", {
            month: "long",
            year: "numeric"
        });

    const firstDay = new Date(year, month, 1).getDay();

    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const todayKey = getTodayKey();

    let html = "";

    ["D", "L", "M", "M", "J", "V", "S"].forEach(day => {
        html += `<div class="calendar-day">${day}</div>`;
    });

    for (let i = 0; i < firstDay; i++) {
        html += "<div></div>";
    }

    for (let day = 1; day <= daysInMonth; day++) {

        const date = new Date(year, month, day);

        const key = dateKey(date);

        const tasks = getDayTasks(date);

        const completed = tasks.filter(task => task.completed).length;

        const hasTasks = tasks.length > 0;

        html += `
            <button class="calendar-date
                ${key === todayKey ? "today" : ""}
                ${key === dateKey(calendarSelectedDate) ? "selected" : ""}
                ${hasTasks ? "has-tasks" : ""}"
                data-date="${key}">

                ${day}

            </button>
        `;

    }

    const container = document.getElementById("calendar-grid");

    container.innerHTML = html;

    container.querySelectorAll("[data-date]").forEach(button => {

        button.addEventListener("click", () => {

            calendarSelectedDate = new Date(button.dataset.date + "T12:00:00");

            renderCalendar();

        });

    });

    const selectedTasks = getDayTasks(calendarSelectedDate);

    const taskContainer = document.getElementById("calendar-tasks");

    taskContainer.innerHTML = selectedTasks.length
        ? selectedTasks.map(task => taskHTML(task, calendarSelectedDate)).join("")
        : '<div class="empty-state">No hay actividades programadas.</div>';

    bindTaskButtons(taskContainer);

}

document.getElementById("prev-month").addEventListener("click", () => {

    calendarDate.setMonth(calendarDate.getMonth() - 1);

    renderCalendar();

});

document.getElementById("next-month").addEventListener("click", () => {

    calendarDate.setMonth(calendarDate.getMonth() + 1);

    renderCalendar();

});


/* ==========================================
   STATISTICS
========================================== */

function drawChart(canvas, labels, values, color, horizontal = false) {
    const context = canvas.getContext("2d");
    const styles = getComputedStyle(document.documentElement);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const ratio = window.devicePixelRatio || 1;

    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.scale(ratio, ratio);
    context.clearRect(0, 0, width, height);
    context.font = `12px ${styles.getPropertyValue("--app-font").trim()}`;
    context.fillStyle = styles.getPropertyValue("--muted").trim();
    context.strokeStyle = styles.getPropertyValue("--chart-grid").trim();

    if (horizontal) {
        const labelWidth = Math.min(110, width * 0.32);
        const chartWidth = width - labelWidth - 12;
        const rowHeight = height / Math.max(values.length, 1);
        values.forEach((value, index) => {
            const y = index * rowHeight + rowHeight / 2;
            context.textAlign = "right";
            context.fillText(labels[index].slice(0, 14), labelWidth - 10, y + 4);
            context.fillStyle = styles.getPropertyValue("--chart-track").trim();
            context.fillRect(labelWidth, y - 5, chartWidth, 10);
            context.fillStyle = color;
            context.fillRect(labelWidth, y - 5, chartWidth * value / 100, 10);
            context.fillStyle = styles.getPropertyValue("--muted").trim();
        });
        return;
    }

    const left = 32;
    const right = 8;
    const top = 14;
    const bottom = 28;
    const chartHeight = height - top - bottom;
    const chartWidth = width - left - right;

    for (let tick = 0; tick <= 100; tick += 25) {
        const y = top + chartHeight * (1 - tick / 100);
        context.beginPath();
        context.moveTo(left, y);
        context.lineTo(width - right, y);
        context.stroke();
        context.textAlign = "right";
        context.fillText(`${tick}%`, left - 6, y + 4);
    }

    const slot = chartWidth / Math.max(values.length, 1);
    values.forEach((value, index) => {
        const barWidth = Math.min(28, slot * 0.58);
        const barHeight = chartHeight * value / 100;
        const x = left + slot * index + (slot - barWidth) / 2;
        const y = top + chartHeight - barHeight;
        context.fillStyle = color;
        context.fillRect(x, y, barWidth, barHeight);
        context.fillStyle = styles.getPropertyValue("--muted").trim();
        context.textAlign = "center";
        context.fillText(labels[index], x + barWidth / 2, height - 8);
    });
}

function renderStatistics() {

    const labels = [];

    const percentages = [];

    let completedTotal = 0;

    let totalTasks = 0;

    let bestDay = "-";

    let bestPercentage = -1;

    const categories = {};

    const today = new Date();

    for (let i = 6; i >= 0; i--) {

        const date = new Date(today);

        date.setDate(today.getDate() - i);

        const tasks = getDayTasks(date);

        const completed = tasks.filter(task => task.completed).length;

        const total = tasks.length;

        const percentage = total
            ? Math.round(completed / total * 100)
            : 0;

        labels.push(
            date.toLocaleDateString("es-CO", { weekday: "short" })
        );

        percentages.push(percentage);

        completedTotal += completed;

        totalTasks += total;

        if (percentage > bestPercentage) {
            bestPercentage = percentage;
            bestDay = DAY_NAMES[date.getDay()];
        }

        tasks.forEach(task => {

            if (!categories[task.category]) {
                categories[task.category] = {
                    completed: 0,
                    total: 0
                };
            }

            categories[task.category].total++;

            if (task.completed) {
                categories[task.category].completed++;
            }

        });

    }

    const average = totalTasks
        ? Math.round(completedTotal / totalTasks * 100)
        : 0;

    document.getElementById("stat-completed").textContent = completedTotal;

    document.getElementById("stat-average").textContent = average + "%";

    document.getElementById("stat-best").textContent = bestDay;

    const categoryNames = Object.keys(categories);

    const categoryValues = categoryNames.map(category => {

        const item = categories[category];

        return item.total
            ? Math.round(item.completed / item.total * 100)
            : 0;

    });

    drawChart(
        document.getElementById("weekly-chart"),
        labels.map(label => label.slice(0, 3)),
        percentages,
        getComputedStyle(document.documentElement).getPropertyValue("--accent").trim()
    );
    drawChart(
        document.getElementById("category-chart"),
        categoryNames,
        categoryValues,
        getComputedStyle(document.documentElement).getPropertyValue("--blue").trim(),
        true
    );

}


/* ==========================================
   SETTINGS
========================================== */

function loadAppearance() {
    const root = document.documentElement;
    const theme = data.theme === "dark" ? "dark" : "light";
    const font = Object.prototype.hasOwnProperty.call(FONT_FAMILIES, data.font)
        ? data.font
        : "serif";
    const paletteId = APPEARANCE_PALETTES[data.palette]
        ? data.palette
        : LEGACY_PALETTES[data.accent] || "rose";
    const palette = APPEARANCE_PALETTES[paletteId];
    const colors = palette[theme];
    const semantic = theme === "light"
        ? { green: "#648064", blue: "#617d91", pink: "#a96770", orange: "#a6783e" }
        : { green: "#9bb69a", blue: "#91acbd", pink: "#d59a91", orange: "#d4ae75" };
    const shared = theme === "light"
        ? { track: "#ded7cf", hole: "#fffaf5", grid: "rgba(70,58,51,.13)", chartTrack: "rgba(70,58,51,.1)" }
        : { track: "#3d3532", hole: "#2a2322", grid: "rgba(255,255,255,.1)", chartTrack: "rgba(255,255,255,.08)" };

    data.palette = paletteId;
    data.accent = palette.swatch;
    root.dataset.theme = theme;
    root.dataset.palette = paletteId;
    root.dataset.font = font;
    root.style.setProperty("--app-font", FONT_FAMILIES[font]);
    root.style.setProperty("--bg", colors.bg);
    root.style.setProperty("--surface", colors.surface);
    root.style.setProperty("--surface-deep", colors.deep);
    root.style.setProperty("--surface-light", theme === "light"
        ? "rgba(255,255,255,.72)"
        : "rgba(255,255,255,.075)");
    root.style.setProperty("--border", theme === "light"
        ? "rgba(70,58,51,.14)"
        : "rgba(255,255,255,.11)");
    root.style.setProperty("--text", colors.text);
    root.style.setProperty("--muted", colors.muted);
    root.style.setProperty("--accent", colors.accent);
    root.style.setProperty("--accent-on", theme === "light" ? "#fffaf5" : "#302623");
    root.style.setProperty("--accent-surface", colors.accentSurface);
    root.style.setProperty("--theme-glow", colors.glow);
    root.style.setProperty("--theme-glow-secondary", colors.secondary);
    root.style.setProperty("--banner-start", colors.banner[0]);
    root.style.setProperty("--banner-end", colors.banner[1]);
    root.style.setProperty("--banner-border", colors.bannerBorder);
    root.style.setProperty("--track", shared.track);
    root.style.setProperty("--progress-hole", shared.hole);
    root.style.setProperty("--chart-grid", shared.grid);
    root.style.setProperty("--chart-track", shared.chartTrack);
    Object.entries(semantic).forEach(([name, value]) => {
        root.style.setProperty(`--${name}`, value);
    });
    document.querySelector('meta[name="theme-color"]').content =
        theme === "light" ? "#f1f4fa" : "#101018";

    document.querySelectorAll(".theme-option").forEach(button => {
        const selected = button.dataset.theme === theme;
        button.classList.toggle("selected", selected);
        button.setAttribute("aria-pressed", String(selected));
    });

    document.querySelectorAll(".font-option").forEach(button => {
        const selected = button.dataset.font === font;
        button.classList.toggle("selected", selected);
        button.setAttribute("aria-pressed", String(selected));
    });

    document.querySelectorAll(".color-option").forEach(button => {
        const selected = button.dataset.palette === paletteId;
        button.classList.toggle("selected", selected);
        button.setAttribute("aria-pressed", String(selected));
    });
}

document.querySelectorAll(".theme-option").forEach(button => {
    button.addEventListener("click", () => {
        data.theme = button.dataset.theme;
        loadAppearance();
        saveData();
    });
});

document.querySelectorAll(".color-option").forEach(button => {
    button.addEventListener("click", () => {
        data.palette = button.dataset.palette;
        data.accent = APPEARANCE_PALETTES[data.palette].swatch;
        loadAppearance();
        saveData();
    });
});

document.querySelectorAll(".font-option").forEach(button => {
    button.addEventListener("click", () => {
        data.font = button.dataset.font;
        loadAppearance();
        saveData();
    });
});


/* ==========================================
   EXPORT DATA
========================================== */

document.getElementById("export-data").addEventListener("click", () => {

    const file = new Blob(
        [JSON.stringify(data, null, 2)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(file);

    const link = document.createElement("a");

    link.href = url;

    link.download = "dayflow-backup.json";

    link.click();

    URL.revokeObjectURL(url);

});

let installPrompt = null;
const installButton = document.getElementById("install-app");

window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    installPrompt = event;
});

window.addEventListener("appinstalled", () => {
    installPrompt = null;
    installButton.hidden = true;
});

installButton.addEventListener("click", async () => {
    if (!installPrompt) {
        alert("Para instalarla, abre el menú de tu navegador y elige «Añadir a pantalla de inicio».");
        return;
    }

    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
});


/* ==========================================
   NOTIFICATIONS
========================================== */

document.getElementById("notification-btn").addEventListener("click", async () => {

    if (!("Notification" in window)) {
        alert("Este navegador no admite notificaciones.");
        return;
    }

    const permission = await Notification.requestPermission();

    if (permission === "granted") {
        alert("Permiso de notificaciones concedido.");
    } else {
        alert("No se concedió el permiso de notificaciones.");
    }

});


/* ==========================================
   INITIALIZATION
========================================== */

function initialize() {

    renderHeader();

    renderHome();

    renderWeekdays();

    loadAppearance();

    lucide.createIcons();

}

initialize();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("./sw.js")
        .catch(error => console.error("No se pudo preparar el modo sin conexión:", error));
}