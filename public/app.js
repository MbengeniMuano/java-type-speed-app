const passages = [
  "The quick brown fox jumps over the lazy dog.",
  "Typing speed tests evaluate both speed and accuracy of input.",
  "Practice daily to improve your typing speed and precision.",
  "Java applications can serve simple static sites with minimal dependencies.",
];

const displayEl = document.getElementById("display");
const inputEl = document.getElementById("input");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const restartBtn = document.getElementById("restart");

let target = "";
let startTime = null;
let timerId = null;
let finished = false;

function choosePassage() {
  target = passages[Math.floor(Math.random() * passages.length)];
  displayEl.innerHTML = target.split("").map(ch => `<span>${ch}</span>`).join("");
  inputEl.value = "";
  inputEl.disabled = false;
  finished = false;
  startTime = null;
  timeEl.textContent = "0.0";
  wpmEl.textContent = "0";
  accuracyEl.textContent = "100%";
}

function updateTimer() {
  if (!startTime || finished) return;
  const elapsed = (performance.now() - startTime) / 1000;
  timeEl.textContent = elapsed.toFixed(1);
  // Realtime WPM: words = typed characters / 5
  const typedChars = inputEl.value.length;
  const words = typedChars / 5;
  const minutes = elapsed / 60;
  const wpm = minutes > 0 ? Math.round(words / minutes) : 0;
  wpmEl.textContent = wpm.toString();
}

function computeAccuracy() {
  const typed = inputEl.value;
  let correct = 0;
  const spans = displayEl.querySelectorAll("span");
  for (let i = 0; i < spans.length; i++) {
    const expected = spans[i].textContent;
    const actual = typed[i] ?? "";
    if (actual === expected) {
      spans[i].className = "correct";
      correct++;
    } else if (typed.length > i) {
      spans[i].className = "wrong";
    } else {
      spans[i].className = "";
    }
  }
  const total = target.length;
  const accuracy = total ? Math.round((correct / total) * 100) : 100;
  accuracyEl.textContent = `${accuracy}%`;
}

function checkCompletion() {
  if (inputEl.value === target) {
    finished = true;
    inputEl.disabled = true;
    clearInterval(timerId);
    const elapsed = (performance.now() - startTime) / 1000;
    const words = target.length / 5;
    const minutes = elapsed / 60;
    const wpm = Math.round(words / minutes);
    wpmEl.textContent = wpm.toString();
  }
}

inputEl.addEventListener("input", () => {
  if (!startTime) {
    startTime = performance.now();
    timerId = setInterval(updateTimer, 100);
  }
  computeAccuracy();
  checkCompletion();
});

restartBtn.addEventListener("click", () => {
  if (timerId) clearInterval(timerId);
  choosePassage();
});

choosePassage();