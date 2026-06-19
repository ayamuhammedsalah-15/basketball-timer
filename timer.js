// ── Scores ──────────────────────────────────────────────
let homeScore = 0;
let guestScore = 0;

const homeScoreEl  = document.getElementById("home-score");
const guestScoreEl = document.getElementById("guest-score");

function addHome(pts) {
    homeScore += pts;
    homeScoreEl.textContent = String(homeScore).padStart(2, "0");
    checkWinner();
}

function addGuest(pts) {
    guestScore += pts;
    guestScoreEl.textContent = String(guestScore).padStart(2, "0");
    checkWinner();
}

// ── Quarter ──────────────────────────────────────────────
let quarter = 1;
const quarterEl = document.getElementById("qtr-el");

function nextQuarter() {
    if (quarter < 4) {
        quarter++;
        quarterEl.textContent = quarter;
    }
}

// ── Down ─────────────────────────────────────────────────
const downLabels = ["1st", "2nd", "3rd", "4th"];
let downIndex = 0;
const downEl = document.getElementById("down-el");

function nextDown() {
    downIndex = (downIndex + 1) % 4;
    downEl.textContent = downLabels[downIndex];
}

// ── To Go / On ───────────────────────────────────────────
let toGo = 6;
let on   = 6;

const toGoEl = document.getElementById("togo-el");
const onEl   = document.getElementById("on-el");

function incrementToGo() {
    toGo++;
    toGoEl.textContent = toGo;
}

function incrementOn() {
    on++;
    onEl.textContent = on;
}

// ── Timer ─────────────────────────────────────────────────
let totalSeconds = 5 * 60; // default: 5 minutes
let timerInterval = null;
let timerRunning  = false;

const timerEl    = document.getElementById("timer-el");
const timerBtn   = document.getElementById("timer-btn");
const timerInput = document.getElementById("timer-input");

function formatTime(secs) {
    const m = String(Math.floor(secs / 60)).padStart(2, "0");
    const s = String(secs % 60).padStart(2, "0");
    return `${m}:${s}`;
}

timerEl.textContent = formatTime(totalSeconds);

function setTimer() {
    if (timerRunning) return; // don't allow change while running
    const val = parseInt(timerInput.value);
    if (!isNaN(val) && val > 0) {
        totalSeconds = val * 60;
        timerEl.textContent = formatTime(totalSeconds);
    }
}

function toggleTimer() {
    if (timerRunning) {
        clearInterval(timerInterval);
        timerRunning = false;
        timerBtn.textContent = "▶ Start";
    } else {
        if (totalSeconds <= 0) return;
        timerRunning = true;
        timerBtn.textContent = "⏸ Pause";
        timerInterval = setInterval(() => {
            totalSeconds--;
            timerEl.textContent = formatTime(totalSeconds);
            if (totalSeconds <= 0) {
                clearInterval(timerInterval);
                timerRunning = false;
                timerBtn.textContent = "▶ Start";
                announceWinner();
            }
        }, 1000);
    }
}

function resetTimer() {
    clearInterval(timerInterval);
    timerRunning = false;
    timerBtn.textContent = "▶ Start";
    const val = parseInt(timerInput.value);
    totalSeconds = (!isNaN(val) && val > 0) ? val * 60 : 5 * 60;
    timerEl.textContent = formatTime(totalSeconds);
}

// ── Winner ────────────────────────────────────────────────
const winnerEl = document.getElementById("winner");

function checkWinner() {
    // Only show mid-game winner hint if you want — kept silent during play
}

function announceWinner() {
    if (homeScore > guestScore) {
        winnerEl.textContent = "🏆 HOME WINS!";
    } else if (guestScore > homeScore) {
        winnerEl.textContent = "🏆 GUEST WINS!";
    } else {
        winnerEl.textContent = "🤝 IT'S A TIE!";
    }
}

// ── Reset All ─────────────────────────────────────────────
function resetAll() {
    homeScore  = 0;
    guestScore = 0;
    quarter    = 1;
    downIndex  = 0;
    toGo = 6;
    on   = 6;

    homeScoreEl.textContent  = "00";
    guestScoreEl.textContent = "00";
    quarterEl.textContent    = "1";
    downEl.textContent       = "1st";
    toGoEl.textContent       = toGo;
    onEl.textContent         = on;
    winnerEl.textContent     = "THE WINNER IS";

    resetTimer();
}