const ALL_QUESTIONS = [
  {
    q: "Which keyword declares a block-scoped variable in JavaScript?",
    opts: ["var", "let", "define", "dim"],
    ans: 1
  },
  {
    q: "What does the `typeof null` expression return in JavaScript?",
    opts: ["'null'", "'undefined'", "'object'", "'boolean'"],
    ans: 2
  },
  {
    q: "Which array method creates a new array with the results of calling a function on every element?",
    opts: ["forEach()", "filter()", "reduce()", "map()"],
    ans: 3
  },
  {
    q: "What is the output of `[] == false` in JavaScript?",
    opts: ["false", "true", "TypeError", "undefined"],
    ans: 1
  },
  {
    q: "Which of these correctly creates a Promise that resolves immediately?",
    opts: ["new Promise(resolve => resolve())", "Promise.done()", "Promise.finish()", "new Promise().resolve()"],
    ans: 0
  },
  {
    q: "What does the spread operator `...` do when used with an array?",
    opts: ["Multiplies each element", "Expands the array into individual elements", "Creates a deep copy only", "Flattens nested arrays by default"],
    ans: 1
  },
  {
    q: "Which method is used to add an element at the END of a JavaScript array?",
    opts: ["unshift()", "push()", "concat()", "append()"],
    ans: 1
  },
  {
    q: "What does `===` check in JavaScript compared to `==`?",
    opts: ["It checks only value", "It assigns instead of comparing", "It checks both value AND type (strict equality)", "It checks only type"],
    ans: 2
  },
  {
    q: "Which of the following is NOT a falsy value in JavaScript?",
    opts: ["0", '""', "[]", "null"],
    ans: 2
  },
  {
    q: "What is a closure in JavaScript?",
    opts: ["A way to close the browser window", "A function with access to its outer scope's variables", "A method that ends the event loop", "A type of for-loop"],
    ans: 1
  },
  {
    q: "Which built-in method removes the LAST element from an array and returns it?",
    opts: ["shift()", "splice()", "slice()", "pop()"],
    ans: 3
  },
  {
    q: "What does `async/await` syntax fundamentally rely on under the hood?",
    opts: ["Callbacks", "Generators", "Promises", "Event emitters"],
    ans: 2
  },
  {
    q: "What is the result of `typeof function(){}` in JavaScript?",
    opts: ["'object'", "'class'", "'callable'", "'function'"],
    ans: 3
  },
  {
    q: "Which statement correctly describes `let` vs `var`?",
    opts: ["`let` is function-scoped, `var` is block-scoped", "`let` is block-scoped, `var` is function-scoped", "Both are block-scoped", "There is no functional difference"],
    ans: 1
  },
  {
    q: "What will `console.log(0.1 + 0.2 === 0.3)` output?",
    opts: ["true", "false", "NaN", "undefined"],
    ans: 1
  }
];
 
const TOTAL = 10;
const TIME = 30;
const CIRCUMFERENCE = 2 * Math.PI * 18; // ≈ 113.1
 
let questions = [];
let current = 0;
let score = 0;
let correct = 0;
let wrong = 0;
let timerInterval = null;
let timeLeft = TIME;
let answered = false;
 
const letters = ['A','B','C','D'];
 
// Elements
const progressFill  = document.getElementById('progress-fill');
const progressLabel = document.getElementById('progress-label');
const liveScore     = document.getElementById('live-score');
const questionText  = document.getElementById('question-text');
const optionsEl     = document.getElementById('options');
const timerNum      = document.getElementById('timer-num');
const timerRing     = document.getElementById('timer-ring');
const quizScreen    = document.getElementById('quiz-screen');
const resultScreen  = document.getElementById('result-screen');
const quizCard      = document.getElementById('quiz-card');
 
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
 
function startQuiz() {
  questions = shuffle(ALL_QUESTIONS).slice(0, TOTAL);
  current = 0; score = 0; correct = 0; wrong = 0;
  liveScore.textContent = 0;
  quizScreen.classList.remove('hidden');
  resultScreen.classList.add('hidden');
  loadQuestion();
}
 
function loadQuestion() {
  answered = false;
  clearInterval(timerInterval);
  timeLeft = TIME;
 
  const q = questions[current];
  const pct = (current / TOTAL) * 100;
  progressFill.style.width = pct + '%';
  progressLabel.textContent = `${current + 1} / ${TOTAL}`;
  questionText.textContent = q.q;
 
  // Build options
  optionsEl.innerHTML = '';
  q.opts.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option';
    btn.innerHTML = `<span class="opt-letter">${letters[i]}</span>${opt}`;
    btn.addEventListener('click', () => handleAnswer(i, btn));
    optionsEl.appendChild(btn);
  });
 
  // Reset timer ring
  timerRing.style.stroke = 'var(--accent)';
  updateRing(TIME);
  timerNum.textContent = TIME;
 
  startTimer();
}
 
function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;
    timerNum.textContent = timeLeft;
    updateRing(timeLeft);
 
    if (timeLeft <= 10) timerRing.style.stroke = 'var(--timer-warn)';
    if (timeLeft <= 5)  timerRing.style.stroke = 'var(--wrong)';
 
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      if (!answered) timeUp();
    }
  }, 1000);
}
 
function updateRing(t) {
  const offset = CIRCUMFERENCE * (1 - t / TIME);
  timerRing.style.strokeDashoffset = offset;
}
 
function timeUp() {
  answered = true;
  wrong++;
  // Reveal correct answer
  const btns = optionsEl.querySelectorAll('.option');
  btns.forEach((btn, i) => {
    btn.disabled = true;
    if (i === questions[current].ans) btn.classList.add('correct');
  });
  quizCard.classList.add('shake');
  setTimeout(() => { quizCard.classList.remove('shake'); nextOrEnd(); }, 1500);
}
 
function handleAnswer(selected, btn) {
  if (answered) return;
  answered = true;
  clearInterval(timerInterval);
 
  const correctIdx = questions[current].ans;
  const btns = optionsEl.querySelectorAll('.option');
  btns.forEach(b => b.disabled = true);
 
  if (selected === correctIdx) {
    btn.classList.add('correct');
    score += 10;
    correct++;
    liveScore.textContent = score;
    quizCard.classList.add('pop');
    setTimeout(() => quizCard.classList.remove('pop'), 250);
  } else {
    btn.classList.add('wrong');
    btns[correctIdx].classList.add('correct');
    wrong++;
    quizCard.classList.add('shake');
    setTimeout(() => quizCard.classList.remove('shake'), 400);
  }
 
  setTimeout(nextOrEnd, 1400);
}
 
function nextOrEnd() {
  current++;
  if (current < TOTAL) {
    loadQuestion();
  } else {
    showResult();
  }
}
 
function showResult() {
  progressFill.style.width = '100%';
  progressLabel.textContent = `${TOTAL} / ${TOTAL}`;
  quizScreen.classList.add('hidden');
  resultScreen.classList.remove('hidden');
 
  const pct = Math.round((correct / TOTAL) * 100);
  let emoji, title, sub;
 
  if (pct >= 90) {
    emoji = '🏆'; title = 'Excellent!'; sub = "Outstanding performance — you know your JavaScript cold.";
  } else if (pct >= 70) {
    emoji = '👍'; title = 'Good Job!'; sub = "Solid understanding. A bit more practice and you'll ace it!";
  } else if (pct >= 50) {
    emoji = '📚'; title = 'Keep Going!'; sub = "You're on the right track. Review the tricky parts and try again.";
  } else {
    emoji = '💡'; title = 'Try Again!'; sub = "Don't give up — revisit the basics and come back stronger.";
  }
 
  document.getElementById('result-emoji').textContent = emoji;
  document.getElementById('result-title').textContent = title;
  document.getElementById('result-sub').textContent = sub;
  document.getElementById('stat-score').textContent = score;
  document.getElementById('stat-pct').textContent = pct + '%';
  document.getElementById('stat-correct').textContent = correct;
  document.getElementById('stat-wrong').textContent = wrong;
}
 
function restartQuiz() {
  startQuiz();
}
 
// Kick off
startQuiz();