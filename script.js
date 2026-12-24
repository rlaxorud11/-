const setupPanel = document.getElementById('setupPanel');
const gamePanel = document.getElementById('gamePanel');
const resultPanel = document.getElementById('resultPanel');
const danSelect = document.getElementById('danSelect');
const startBtn = document.getElementById('startBtn');
const answerForm = document.getElementById('answerForm');
const answerInput = document.getElementById('answerInput');
const feedback = document.getElementById('feedback');

let questions = [];
let current = 0;
let correct = 0;
let wrong = 0;
let selectedDan = 'random';
let history = [];

function makeQuestions(choice) {
  const list = [];
  for (let i = 0; i < 5; i++) {
    const dan = choice === 'random' ? Math.floor(Math.random() * 8) + 2 : Number(choice);
    const multiplier = Math.floor(Math.random() * 9) + 1;
    list.push({ dan, multiplier, answer: dan * multiplier });
  }
  return list;
}

function startGame() {
  selectedDan = danSelect.value;
  questions = makeQuestions(selectedDan);
  current = 0; correct = 0; wrong = 0; history = [];
  setupPanel.classList.add('hidden');
  resultPanel.classList.add('hidden');
  gamePanel.classList.remove('hidden');
  updateQuestion();
  answerInput.focus();
}

function updateQuestion() {
  const q = questions[current];
  document.getElementById('roundTag').textContent = `문제 ${current + 1} / 5`;
  document.getElementById('danTag').textContent = selectedDan === 'random' ? `${q.dan}단` : `${q.dan}단 도전`;
  document.getElementById('questionText').textContent = `${q.dan} × ${q.multiplier} = ?`;
  document.getElementById('progressFill').style.width = `${(current / 5) * 100}%`;
  document.getElementById('correctCount').textContent = correct;
  document.getElementById('wrongCount').textContent = wrong;
  document.getElementById('remainingCount').textContent = 5 - current;
  feedback.textContent = '정답을 입력하고 확인 버튼을 눌러 주세요.';
  feedback.className = 'feedback';
  answerInput.value = '';
  answerInput.disabled = false;
  document.getElementById('submitBtn').disabled = false;
  answerInput.focus();
}

answerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (current >= 5 || answerInput.value.trim() === '') return;
  const q = questions[current];
  const userAnswer = Number(answerInput.value);
  const isCorrect = userAnswer === q.answer;
  if (isCorrect) {
    correct++;
    feedback.textContent = '정답이에요! 잘했어요.';
    feedback.className = 'feedback good';
  } else {
    wrong++;
    feedback.textContent = `아쉬워요. 정답은 ${q.answer}이에요.`;
    feedback.className = 'feedback bad';
  }
  history.push({ ...q, userAnswer, isCorrect });
  document.getElementById('correctCount').textContent = correct;
  document.getElementById('wrongCount').textContent = wrong;
  document.getElementById('remainingCount').textContent = 4 - current;
  document.getElementById('progressFill').style.width = `${((current + 1) / 5) * 100}%`;
  current++;
  answerInput.disabled = true;
  document.getElementById('submitBtn').disabled = true;
  setTimeout(() => {
    if (current < 5) updateQuestion();
    else showResult();
  }, 850);
});

function showResult() {
  gamePanel.classList.add('hidden');
  resultPanel.classList.remove('hidden');
  document.getElementById('finalScore').textContent = correct;
  document.getElementById('finalCorrect').textContent = correct;
  document.getElementById('finalWrong').textContent = wrong;
  document.getElementById('resultTitle').textContent = correct === 5 ? '완벽해요!' : correct >= 3 ? '잘했어요!' : '다시 도전해 봐요!';
  document.getElementById('resultIcon').textContent = correct === 5 ? '★' : '✦';
  document.getElementById('reviewList').innerHTML = history.map((item, index) =>
    `<li><span>${index + 1}. ${item.dan} × ${item.multiplier} = ${item.answer}</span><span class="${item.isCorrect ? 'right' : 'wrong'}">${item.isCorrect ? '정답' : `내 답: ${item.userAnswer}`}</span></li>`
  ).join('');
}

startBtn.addEventListener('click', startGame);
document.getElementById('retryBtn').addEventListener('click', startGame);
document.getElementById('homeBtn').addEventListener('click', () => {
  resultPanel.classList.add('hidden');
  setupPanel.classList.remove('hidden');
});
document.getElementById('quitBtn').addEventListener('click', () => {
  gamePanel.classList.add('hidden');
  setupPanel.classList.remove('hidden');
});
