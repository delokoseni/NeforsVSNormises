/*
    ПУБЛИЧНЫЙ РЕЙТИНГ + АНОНИМНОЕ ГОЛОСОВАНИЕ

    Основной рейтинг ниже задаётся владельцем сайта вручную.
    Пользовательские оценки сохраняются отдельно в Supabase.
    Посетители не могут менять основной рейтинг.
*/

// --------------------------------------------------
// SUPABASE
// --------------------------------------------------

const SUPABASE_URL = "https://riuzxnxcmeaxdtbbwwtl.supabase.co";
const SUPABASE_KEY = "sb_publishable_SrCS7TsUKwRGcKOPf2kb0Q_jBYgLMIQ";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

let currentUser = null;

async function initAnonymousAuth() {
    try {
        const { data: sessionData, error: sessionError } =
            await supabaseClient.auth.getSession();

        if (sessionError) throw sessionError;

        if (sessionData.session) {
            currentUser = sessionData.session.user;
            return currentUser;
        }

        const { data, error } =
            await supabaseClient.auth.signInAnonymously();

        if (error) throw error;

        currentUser = data.user;
        return currentUser;
    } catch (error) {
        console.error("Ошибка анонимной авторизации:", error);
        return null;
    }
}

// Обещание используется при отправке голоса, чтобы не отправить его до входа.
const authReady = initAnonymousAuth();

// --------------------------------------------------
// ОСНОВНОЙ РЕЙТИНГ
// --------------------------------------------------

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

// --------------------------------------------------
// ЭЛЕМЕНТЫ СТРАНИЦЫ
// --------------------------------------------------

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

// Элементы формы голосования
const votePerson = document.getElementById("vote-person");
const voteScore = document.getElementById("vote-score");
const voteScoreValue = document.getElementById("vote-score-value");
const voteReason = document.getElementById("vote-reason");
const voteSubmit = document.getElementById("vote-submit");
const voteStatus = document.getElementById("vote-status");

// Элементы альтернативного рейтинга по пользовательским голосам
const communityMarkers = document.getElementById("community-scale-markers");
const communityScaleArea = document.getElementById("community-scale-area");
const communityVoteTotal = document.getElementById("community-vote-total");
const communityRatingStatus = document.getElementById("community-rating-status");

let selectedId = people[0]?.id ?? null;

// --------------------------------------------------
// ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ РЕЙТИНГА
// --------------------------------------------------

function formatScore(score) {
    return score > 0 ? `+${score}` : String(score);
}

function getCategory(score) {
    if (score <= -80) return "Абсолютный нормис";
    if (score <= -50) return "Типичный нормис";
    if (score <= -20) return "Скорее нормис";
    if (score < 20) return "На грани";
    if (score < 50) return "Скорее нефор";
    if (score < 80) return "Типичный нефор";
    return "Абсолютный нефор";
}

function getColor(score) {
    if (score <= -20) return "#ff5570";
    if (score >= 20) return "#478bff";
    return "#b17cff";
}

// Сортировка списка зависит от выбранного пользователем порядка.
function getSortedPeople() {
    return [...people].sort((a, b) => {
        if (sortSelect.value === "desc") {
            return b.score - a.score;
        }
        return a.score - b.score;
    });
}

// Порядок навигации всегда слева направо по шкале: -100 -> +100.
function getNavigationPeople() {
    return [...people].sort((a, b) => a.score - b.score);
}

function getSelectedPerson() {
    return people.find(person => person.id === selectedId);
}

// --------------------------------------------------
// ШКАЛА
// --------------------------------------------------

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

function renderScale() {
    markersContainer.innerHTML = "";

    const positionedPeople = calculateLanes();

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

        const stem = document.createElement("div");
        stem.className = "marker-stem";
        stem.style.top = `${markerY + 9}px`;
        stem.style.height = `${Math.max(0, lineTop - markerY - 9)}px`;

        const dot = document.createElement("button");
        dot.className = "marker-dot";
        dot.type = "button";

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

// --------------------------------------------------
// ВЫБОР И ОТОБРАЖЕНИЕ УЧАСТНИКА
// --------------------------------------------------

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

function renderSelected() {
    const person = getSelectedPerson();
    if (!person) return;

    const sorted = getNavigationPeople();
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

function renderList() {
    peopleList.innerHTML = "";

    const sorted = getSortedPeople();

    sorted.forEach(person => {
        const card = document.createElement("button");
        card.className = "person-card";
        card.type = "button";

        if (person.id === selectedId) {
            card.classList.add("active");
        }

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

function navigatePerson(direction) {
    const sorted = getNavigationPeople();

    const currentIndex = sorted.findIndex(
        person => person.id === selectedId
    );

    const nextIndex = currentIndex + direction;

    if (nextIndex < 0 || nextIndex >= sorted.length) return;

    selectPerson(sorted[nextIndex].id);
}

prevButton.addEventListener("click", () => navigatePerson(-1));
nextButton.addEventListener("click", () => navigatePerson(1));
sortSelect.addEventListener("change", render);

// --------------------------------------------------
// АНОНИМНОЕ ГОЛОСОВАНИЕ
// --------------------------------------------------

function initVotingForm() {
    votePerson.innerHTML = "";

    people.forEach(person => {
        const option = document.createElement("option");
        option.value = person.id;
        option.textContent = person.name;
        votePerson.appendChild(option);
    });

    // Если пользователь нажал «оценить» после выбора участника,
    // форма автоматически выбирает этого человека.
    votePerson.value = selectedId;
}

voteScore.addEventListener("input", () => {
    voteScoreValue.textContent = formatScore(Number(voteScore.value));
});

votePerson.addEventListener("change", async () => {
    voteStatus.textContent = "";
    await loadExistingVote();
});

async function loadExistingVote() {
    voteStatus.textContent = "";

    try {
        await authReady;
        if (!currentUser) return;

        const { data, error } = await supabaseClient
            .from("votes")
            .select("score, reason")
            .eq("person_id", votePerson.value)
            .eq("user_id", currentUser.id)
            .maybeSingle();

        if (error) throw error;

        if (data) {
            voteScore.value = data.score;
            voteScoreValue.textContent = formatScore(data.score);
            voteReason.value = data.reason || "";
            voteStatus.textContent = "Твоя предыдущая оценка загружена. Её можно изменить.";
        } else {
            voteScore.value = 0;
            voteScoreValue.textContent = "0";
            voteReason.value = "";
        }
    } catch (error) {
        console.error("Не удалось загрузить предыдущий голос:", error);
        voteStatus.textContent = "Не удалось проверить предыдущую оценку.";
    }
}

async function submitVote() {
    voteSubmit.disabled = true;
    voteStatus.textContent = "Отправляем голос...";

    try {
        await authReady;

        if (!currentUser) {
            throw new Error(
                "Не удалось выполнить анонимный вход. Обнови страницу и попробуй снова."
            );
        }

        const personId = votePerson.value;
        const score = Number(voteScore.value);
        const reason = voteReason.value.trim();

        if (!people.some(person => person.id === personId)) {
            throw new Error("Выбран неизвестный участник.");
        }

        if (!Number.isInteger(score) || score < -100 || score > 100) {
            throw new Error("Оценка должна быть целым числом от -100 до 100.");
        }

        const { error } = await supabaseClient
            .from("votes")
            .upsert(
                {
                    person_id: personId,
                    user_id: currentUser.id,
                    score,
                    reason,
                    updated_at: new Date().toISOString()
                },
                {
                    onConflict: "user_id,person_id"
                }
            );

        if (error) throw error;

        voteStatus.textContent = "Голос успешно сохранён!";
        await loadCommunityRatings();
    } catch (error) {
        console.error("Ошибка голосования:", error);
        voteStatus.textContent = `Не удалось сохранить голос: ${error.message}`;
    } finally {
        voteSubmit.disabled = false;
    }
}

voteSubmit.addEventListener("click", submitVote);

// --------------------------------------------------
// АЛЬТЕРНАТИВНЫЙ РЕЙТИНГ ПО ГОЛОСАМ ПОЛЬЗОВАТЕЛЕЙ
// --------------------------------------------------

let communityRatings = [];

async function loadCommunityRatings() {
    if (!communityRatingStatus || !communityMarkers) return;
    communityRatingStatus.textContent = "Загружаем пользовательские оценки...";

    try {
        await authReady;
        if (!currentUser) throw new Error("Не удалось выполнить анонимный вход.");

        const { data, error } = await supabaseClient
            .from("votes")
            .select("person_id, score");
        if (error) throw error;

        const totals = new Map();
        (data || []).forEach(vote => {
            if (!Number.isFinite(Number(vote.score))) return;
            const current = totals.get(vote.person_id) || { sum: 0, count: 0 };
            current.sum += Number(vote.score);
            current.count += 1;
            totals.set(vote.person_id, current);
        });

        communityRatings = people.map(person => {
            const result = totals.get(person.id) || { sum: 0, count: 0 };
            return {
                ...person,
                voteCount: result.count,
                average: result.count ? result.sum / result.count : 0
            };
        });

        const totalVotes = (data || []).length;
        communityVoteTotal.textContent = `${totalVotes} ${getWord(totalVotes)} в голосовании`;
        renderCommunityScale();
        communityRatingStatus.textContent =
            "Позиция рассчитывается по среднему арифметическому всех оценок участника.";
    } catch (error) {
        console.error("Не удалось загрузить пользовательский рейтинг:", error);
        communityVoteTotal.textContent = "Нет данных";
        communityRatingStatus.textContent =
            "Не удалось загрузить голоса. Обнови страницу или проверь подключение к Supabase.";
    }
}

function renderCommunityScale() {
    if (!communityMarkers || !communityScaleArea) return;
    communityMarkers.innerHTML = "";

    const positionedPeople = [...communityRatings].sort(
        (a, b) => a.average - b.average || a.name.localeCompare(b.name, "ru")
    );
    const laneLastPosition = [];

    positionedPeople.forEach(person => {
        const position = (person.average + 100) / 2;
        let lane = 0;
        while (laneLastPosition[lane] !== undefined && position - laneLastPosition[lane] < 6) lane++;
        laneLastPosition[lane] = position;
        person.position = position;
        person.lane = lane;
    });

    const maxLane = Math.max(0, ...positionedPeople.map(person => person.lane));
    const topOffset = 12;
    const lineTop = 145;
    const laneSpacing = 24;
    communityScaleArea.style.height =
        `${Math.max(190, topOffset + maxLane * laneSpacing + 35)}px`;

    positionedPeople.forEach(person => {
        const marker = document.createElement("div");
        marker.className = "community-scale-marker";
        marker.style.left = `${person.position}%`;
        const markerY = topOffset + person.lane * laneSpacing;
        const color = getColor(person.average);

        const stem = document.createElement("div");
        stem.className = "community-marker-stem";
        stem.style.top = `${markerY + 9}px`;
        stem.style.height = `${Math.max(0, lineTop - markerY - 9)}px`;

        const dot = document.createElement("button");
        dot.className = "community-marker-dot";
        dot.type = "button";
        dot.style.top = `${markerY}px`;
        dot.style.background = color;
        dot.style.color = color;

        const averageText = person.voteCount
            ? (person.average > 0 ? "+" : "") + person.average.toFixed(1)
            : "0 (нет голосов)";
        dot.title = `${person.name}: ${averageText}; голосов: ${person.voteCount}`;
        dot.setAttribute("aria-label", dot.title);

        dot.addEventListener("click", () => {
            votePerson.value = person.id;
            loadExistingVote();
            document.getElementById("voting-section").scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });

        marker.append(stem, dot);
        communityMarkers.appendChild(marker);
    });
}

// --------------------------------------------------
// ОБЩАЯ ОТРИСОВКА
// --------------------------------------------------

function getWord(number) {
    const n = Math.abs(number) % 100;
    const last = n % 10;

    if (n > 10 && n < 20) return "человек";
    if (last === 1) return "человек";
    if (last >= 2 && last <= 4) return "человека";
    return "человек";
}

function render() {
    totalCount.textContent = `${people.length} ${getWord(people.length)}`;
    renderScale();
    renderSelected();
    renderList();
}

// Первоначальный запуск
initVotingForm();
render();

// После загрузки анонимной сессии проверяем, есть ли голос за выбранного участника.
authReady.then(() => {
    if (currentUser) {
        loadExistingVote();
        loadCommunityRatings();
    } else {
        voteStatus.textContent =
            "Не удалось подключиться к голосованию. Попробуй обновить страницу.";
        loadCommunityRatings();
    }
});
