/*
    ПУБЛИЧНЫЙ РЕЙТИНГ

    Чтобы добавить человека:
    1. Добавьте новый объект в массив people.
    2. Укажите уникальный id.
    3. Укажите имя.
    4. Укажите балл от -100 до 100.
    5. Заполните обоснование.

    Посетители сайта могут только просматривать рейтинг.
*/

const SUPABASE_URL = "https://riuzxnxcmeaxdtbbwwtl.supabase.co";
const SUPABASE_KEY = "sb_publishable_SrCS7TsUKwRGcKOPf2kb0Q_jBYgLMIQ";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

let currentUser = null;

async function initAnonymousAuth() {
    // Проверяем существующую сессию
    const { data: sessionData, error: sessionError } =
        await supabaseClient.auth.getSession();

    if (sessionError) {
        console.error("Ошибка получения сессии:", sessionError);
        return;
    }

    if (sessionData.session) {
        currentUser = sessionData.session.user;
        return;
    }

    // Создаём анонимного пользователя
    const { data, error } =
        await supabaseClient.auth.signInAnonymously();

    if (error) {
        console.error("Ошибка анонимной авторизации:", error);
        return;
    }

    currentUser = data.user;
}

initAnonymousAuth();

const people = [
    {
        id: "3255beac-3db4-4cd7-9525-55c626e40041",
        name: "Илья Симонов",
        score: -80,
        reason: ""
    },
    {
        id: "f8e48d40-d786-4f40-8069-e44821408c53",
        name: "Константин Воробьев",
        score: -90,
        reason: ""
    },
    {
        id: "680f7bbd-a353-42ce-8104-bf37b2685f96",
        name: "Илья Власов",
        score: -70,
        reason: ""
    },
    {
        id: "28786223-6f51-4c9e-bc76-190ff4853fff",
        name: "Денис Анисифоров",
        score: -75,
        reason: ""
    },
    {
        id: "1f12a3d1-5fe5-48d0-a73c-1e641b0f04c4",
        name: "Максим Тимонин",
        score: 20,
        reason: ""
    },
    {
        id: "d06fc6fd-aae5-4f9d-a0dd-5640c78d7418",
        name: "Артем Крысенко",
        score: 25,
        reason: ""
    },
    {
        id: "97f54028-7619-44a3-bca5-fa2756396ab6",
        name: "Данил Ковалев",
        score: 5,
        reason: ""
    },
    {
        id: "61f1bf86-f138-40e9-9b95-9696638650cd",
        name: "Георгий Саларев",
        score: 35,
        reason: ""
    },
    {
        id: "b8b696f6-86a1-4ce2-90fb-245e613d0b96",
        name: "Тимофей Набоков",
        score: -98,
        reason: ""
    },
    {
        id: "1f2e09f0-9e5d-4280-8623-f3ca6116af68",
        name: "Даниил Сеньшин",
        score: -98,
        reason: ""
    },
    {
        id: "0085bba8-5614-4288-9d58-4943352ed2cb",
        name: "Артур Бельш",
        score: 27,
        reason: ""
    },
    {
        id: "d3f6ccb0-a68b-49c9-a896-ca1ee601bc6c",
        name: "Олег Рудыко",
        score: 50,
        reason: ""
    },
    {
        id: "e3db03b4-48b9-4875-a0f2-4810bdcf5ba4",
        name: "Артем Ларин",
        score: -78,
        reason: ""
    },
    {
        id: "d093643b-7ce3-4c6b-bb09-0d71f1f3f052",
        name: "Кирилл Жигалин",
        score: -60,
        reason: ""
    },
    {
        id: "e6f38ba6-dc63-499c-b90a-54224132e151",
        name: "Кирилл Корнев",
        score: 0,
        reason: ""
    },
    {
        id: "c30d2710-e813-46c0-b0b4-ae9231909996",
        name: "Никита Ошурков",
        score: -50,
        reason: ""
    },
    {
        id: "66c4d2b1-f98a-4ba0-a0ea-f200dc544e88",
        name: "Данила Стариков",
        score: -35,
        reason: ""
    },
    {
        id: "865f3f96-18df-4092-b0f2-734052b2f02a",
        name: "Артур Гусев",
        score: 52,
        reason: "Это все благодаря ворованным деньгам."
    },
    {
        id: "007f6d5d-13b4-404c-900a-0f37f3219c66",
        name: "Macan",
        score: -97,
        reason: ""
    },
    {
        id: "06bbb98e-43dc-4b64-b4f8-d8067fde1667",
        name: "madk1d",
        score: 67,
        reason: ""
    }
];

// Элементы страницы
const markersContainer = document.getElementById("scale-markers");
const scaleArea = document.getElementById("scale-area");

const peopleList = document.getElementById("people-list");
const totalCount = document.getElementById("total-count");

const selectedName = document.getElementById("selected-name");
const selectedScore = document.getElementById("selected-score");
const selectedCategory = document.getElementById("selected-category");
const selectedReason = document.getElementById("selected-reason");
const selectedPosition = document.getElementById("selected-position");

const selectedSection = document.getElementById("selected-section");

const sortSelect = document.getElementById("sort-select");
const prevButton = document.getElementById("prev-button");
const nextButton = document.getElementById("next-button");

let selectedId = people[0]?.id ?? null;

// Форматирование балла
function formatScore(score) {
    return score > 0 ? `+${score}` : String(score);
}

// Категории
function getCategory(score) {
    if (score <= -80) return "Абсолютный нормис";
    if (score <= -50) return "Типичный нормис";
    if (score <= -20) return "Скорее нормис";
    if (score < 20) return "На грани";
    if (score < 50) return "Скорее нефор";
    if (score < 80) return "Типичный нефор";

    return "Абсолютный нефор";
}

// Цвет точки
function getColor(score) {
    if (score <= -20) return "#ff5570";
    if (score >= 20) return "#478bff";

    return "#b17cff";
}

// Сортировка
function getSortedPeople() {
    return [...people].sort((a, b) => {
        if (sortSelect.value === "desc") {
            return b.score - a.score;
        }

        return a.score - b.score;
    });
}

// Поиск выбранного человека
function getSelectedPerson() {
    return people.find(person => person.id === selectedId);
}

// Вертикальное распределение точек.
// Близкие точки получают разные уровни,
// чтобы не накладываться друг на друга.
function calculateLanes() {
    const sorted = [...people].sort((a, b) => a.score - b.score);

    const laneLastPosition = [];
    const result = [];

    sorted.forEach(person => {
        const position = (person.score + 100) / 2;

        let lane = 0;

        while (
            laneLastPosition[lane] !== undefined &&
            position - laneLastPosition[lane] < 6
        ) {
            lane++;
        }

        laneLastPosition[lane] = position;

        result.push({
            ...person,
            position,
            lane
        });
    });

    return result;
}

// Отрисовка общей шкалы
function renderScale() {
    markersContainer.innerHTML = "";

    const positionedPeople = calculateLanes();

    // Уровни располагаются над градиентной полосой.
    const maxLane = Math.max(
        0,
        ...positionedPeople.map(person => person.lane)
    );

    const lineTop = 145;
    const laneSpacing = 24;
    const topOffset = 12;

    const requiredHeight = Math.max(
        190,
        topOffset + maxLane * laneSpacing + 35
    );

    scaleArea.style.height = `${requiredHeight}px`;

    positionedPeople.forEach(person => {
        const marker = document.createElement("div");
        marker.className = "scale-marker";
        marker.style.left = `${person.position}%`;

        const markerY = topOffset + person.lane * laneSpacing;
        const color = getColor(person.score);

        // Соединительная линия
        const stem = document.createElement("div");
        stem.className = "marker-stem";
        stem.style.top = `${markerY + 9}px`;
        stem.style.height = `${Math.max(0, lineTop - markerY - 9)}px`;

        // Точка
        const dot = document.createElement("button");
        dot.className = "marker-dot";

        if (person.id === selectedId) {
            dot.classList.add("active");
        }

        dot.style.top = `${markerY}px`;
        dot.style.background = color;
        dot.style.color = color;

        dot.title = `${person.name}: ${formatScore(person.score)}`;
        dot.setAttribute(
            "aria-label",
            `Выбрать ${person.name}, балл ${formatScore(person.score)}`
        );

        dot.addEventListener("click", () => {
            selectPerson(person.id);
        });

        marker.append(stem, dot);
        markersContainer.appendChild(marker);
    });
}

// Выбор человека
function selectPerson(id) {
    selectedId = id;

    render();

    selectedSection.classList.remove("highlight");

    void selectedSection.offsetWidth;

    selectedSection.classList.add("highlight");

    selectedSection.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}

// Отображение выбранного человека
function renderSelected() {
    const person = getSelectedPerson();

    if (!person) return;

    const sorted = getSortedPeople();
    const position = sorted.findIndex(p => p.id === person.id);

    selectedName.textContent = person.name;

    selectedScore.textContent = formatScore(person.score);
    selectedScore.style.color = getColor(person.score);

    selectedCategory.textContent = getCategory(person.score);
    selectedCategory.style.color = getColor(person.score);

    selectedReason.textContent =
        person.reason.trim() || "Обоснование пока не добавлено.";

    selectedPosition.textContent =
        `${position + 1} / ${people.length}`;

    prevButton.disabled = position <= 0;
    nextButton.disabled = position >= sorted.length - 1;
}

// Список участников
function renderList() {
    peopleList.innerHTML = "";

    const sorted = getSortedPeople();

    sorted.forEach(person => {
        const card = document.createElement("button");
        card.className = "person-card";

        if (person.id === selectedId) {
            card.classList.add("active");
        }

        card.type = "button";

        const info = document.createElement("div");
        info.className = "person-info";

        const name = document.createElement("div");
        name.className = "person-name";
        name.textContent = person.name;

        const category = document.createElement("div");
        category.className = "person-category";
        category.textContent = getCategory(person.score);
        category.style.color = getColor(person.score);

        info.append(name, category);

        const score = document.createElement("div");
        score.className = "person-score";
        score.textContent = formatScore(person.score);
        score.style.color = getColor(person.score);

        card.append(info, score);

        card.addEventListener("click", () => {
            selectPerson(person.id);
        });

        peopleList.appendChild(card);
    });
}

// Переключение участников
function navigatePerson(direction) {
    const sorted = getSortedPeople();

    const currentIndex = sorted.findIndex(
        person => person.id === selectedId
    );

    const nextIndex = currentIndex + direction;

    if (nextIndex < 0 || nextIndex >= sorted.length) {
        return;
    }

    selectPerson(sorted[nextIndex].id);
}

prevButton.addEventListener("click", () => {
    navigatePerson(-1);
});

nextButton.addEventListener("click", () => {
    navigatePerson(1);
});

// Изменение порядка сортировки
sortSelect.addEventListener("change", render);

// Полная отрисовка
function render() {
    totalCount.textContent = `${people.length} ${getWord(people.length)}`;

    renderScale();
    renderSelected();
    renderList();
}

// Склонение слова "человек"
function getWord(number) {
    const n = Math.abs(number) % 100;
    const last = n % 10;

    if (n > 10 && n < 20) return "человек";
    if (last === 1) return "человек";
    if (last >= 2 && last <= 4) return "человека";

    return "человек";
}

// Первоначальный запуск
render();
