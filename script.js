const btn = document.querySelector(".toggle-btn");

btn.addEventListener("click", () => {

  document.body.classList.toggle("dark");

  btn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";

});

// Typing Tester

const textDisplay = document.getElementById("textDisplay");

const textInput = document.getElementById("textInput");

const timeLeftEl = document.getElementById("timeLeft");

const wpmEl = document.getElementById("wpm");

const correctEl = document.getElementById("correct");

const wrongEl = document.getElementById("wrong");

const accuracyEl = document.getElementById("accuracy");

const startBtn = document.getElementById("startBtn");

const restartBtn = document.getElementById("restartBtn");

const difficultyEl = document.getElementById("difficulty");

const timeEl = document.getElementById("time");

let timer;

let timeLeft;

let correct = 0;

let wrong = 0;

let totalTyped = 0;

let words = [];

let currentIndex = 0;

const wordSets = {

  easy: ["cat", "dog", "sun", "book", "pen", "hat", "cup", "tree", "car", "ball"],

  medium: ["orange", "school", "friend", "market", "laptop", "planet", "summer", "winter"],

  hard: ["javascript", "portfolio", "university", "development", "electricity", "technology"]

};

function loadWords() {

  const difficulty = difficultyEl.value;

  const list = wordSets[difficulty];

  words = [];

  for (let i = 0; i < 20; i++) {

    words.push(list[Math.floor(Math.random() * list.length)]);

  }

  displayWords();

}

function displayWords() {

  textDisplay.innerHTML = words

    .map((word, i) => (i === currentIndex ? `<span class="highlight">${word}</span>` : word))

    .join(" ");

}

function startTest() {

  loadWords();

  textInput.disabled = false;

  textInput.value = "";

  textInput.focus();

  timeLeft = parseInt(timeEl.value);

  timeLeftEl.textContent = timeLeft;

  correct = wrong = totalTyped = currentIndex = 0;

  updateResults();

  startBtn.disabled = true;

  restartBtn.disabled = false;

  timer = setInterval(() => {

    timeLeft--;

    timeLeftEl.textContent = timeLeft;

    if (timeLeft <= 0) {

      endTest();

    }

  }, 1000);

}

function checkInput() {

  const input = textInput.value.trim();

  if (input.endsWith(" ")) {

    const word = input.trim();

    if (word === words[currentIndex]) {

      correct++;

    } else {

      wrong++;

    }

    totalTyped++;

    currentIndex++;

    textInput.value = "";

    if (currentIndex >= words.length) {

      loadWords();

      currentIndex = 0;

    }

    updateResults();

    displayWords();

  }

}

function updateResults() {

  const wpm = Math.round((correct / (parseInt(timeEl.value) - timeLeft)) * 60) || 0;

  const accuracy = totalTyped > 0 ? Math.round((correct / totalTyped) * 100) : 0;

  wpmEl.textContent = wpm;

  correctEl.textContent = correct;

  wrongEl.textContent = wrong;

  accuracyEl.textContent = accuracy;

}

function endTest() {

  clearInterval(timer);

  textInput.disabled = true;

  startBtn.disabled = false;

  restartBtn.disabled = true;

}

startBtn.addEventListener("click", startTest);

restartBtn.addEventListener("click", () => {

  clearInterval(timer);

  startTest();

});

textInput.addEventListener("input", checkInput);