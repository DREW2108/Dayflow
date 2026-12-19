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
        accent: "#a78bfa"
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

let weeklyChart = null;
let categoryChart = null;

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
        button.classList.toggle(
            "active",
            button.dataset.page === page
        );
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
        settings: "Configuración"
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

    const hour = now.getHours();

    let greeting = "Buenas noches.";

    if (hour < 12) greeting = "Buenos días.";
    else if (hour < 19) greeting = "Buenas tardes.";

    document.getElementById("greeting").textContent = greeting;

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
        `conic-gradient(var(--accent) ${percentage * 3.6}deg, #292d39 0deg)`;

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

    // WEEKLY CHART

    const chartCanvas = document.getElementById("weekly-chart");

    if (weeklyChart) weeklyChart.destroy();

    weeklyChart = new Chart(chartCanvas, {

        type: "bar",

        data: {
            labels,

            datasets: [{
                label: "Cumplimiento",
                data: percentages,
                backgroundColor: "#a78bfa",
                borderRadius: 7,
                barThickness: 28
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        color: "#858b9b",
                        callback: value => value + "%"
                    },
                    grid: {
                        color: "rgba(255,255,255,.06)"
                    }
                },

                x: {
                    ticks: { color: "#858b9b" },
                    grid: { display: false }
                }
            },

            plugins: {
                legend: { display: false }
            }

        }

    });


    // CATEGORY CHART

    const categoryNames = Object.keys(categories);

    const categoryValues = categoryNames.map(category => {

        const item = categories[category];

        return item.total
            ? Math.round(item.completed / item.total * 100)
            : 0;

    });

    const categoryCanvas = document.getElementById("category-chart");

    if (categoryChart) categoryChart.destroy();

    categoryChart = new Chart(categoryCanvas, {

        type: "bar",

        data: {

            labels: categoryNames,

            datasets: [{
                label: "Cumplimiento",
                data: categoryValues,
                backgroundColor: "#60a5fa",
                borderRadius: 6
            }]

        },

        options: {

            indexAxis: "y",

            responsive: true,

            maintainAspectRatio: false,

            scales: {

                x: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        color: "#858b9b",
                        callback: value => value + "%"
                    },
                    grid: {
                        color: "rgba(255,255,255,.06)"
                    }
                },

                y: {
                    ticks: { color: "#858b9b" },
                    grid: { display: false }
                }

            },

            plugins: {
                legend: { display: false }
            }

        }

    });

}


/* ==========================================
   SETTINGS
========================================== */

document.querySelectorAll(".color-option").forEach(button => {

    button.addEventListener("click", () => {

        const color = button.dataset.color;

        data.accent = color;

        document.documentElement.style.setProperty("--accent", color);

        document.querySelectorAll(".color-option").forEach(option => {
            option.classList.remove("selected");
        });

        button.classList.add("selected");

        saveData();

    });

});

function loadAppearance() {

    if (data.accent) {
        document.documentElement.style.setProperty("--accent", data.accent);
    }

    document.querySelectorAll(".color-option").forEach(button => {

        button.classList.toggle(
            "selected",
            button.dataset.color === data.accent
        );

    });

}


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