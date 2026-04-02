let count = 0;
let currentDhikr = '';
let counterCircle = document.getElementById('counter-circle');
let countSpan = document.getElementById('count');

let counterColor = 'pink';
applyCounterColor(counterColor);

function increment() {
  count++;
  countSpan.textContent = count;
}

function reset() {
  count = 0;
  countSpan.textContent = count;
}

function selectDhikr(arabic, english, meaning) {
  currentDhikr = arabic;
  document.getElementById('selected-dhikr').textContent = `${arabic} – ${english} (${meaning})`;
  reset();
}

function openTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(tab => tab.style.display = 'none');
  document.getElementById(tabId).style.display = 'block';
  document.querySelectorAll('#tabs button').forEach(btn => btn.classList.remove('active'));
  document.querySelector(`#tabs button[onclick="openTab('${tabId}')"]`).classList.add('active');
}

function saveNotepad() {
  let text = document.getElementById('notepad-area').value;
  localStorage.setItem('personalDuas', text);
  alert('Duas saved!');
}

document.addEventListener('DOMContentLoaded', () => {
  openTab('counter');
  let saved = localStorage.getItem('personalDuas');
  if(saved) document.getElementById('notepad-area').value = saved;
});

function changeColor(color) {
  counterColor = color;
  applyCounterColor(color);
}

function applyCounterColor(color) {
  let bg, text;
  switch(color){
    case 'pink':
      bg = '#ffb6c1';
      text = '#000';
      document.body.style.backgroundColor = '#ff7fa1';
      break;
    case 'black':
      bg = '#000';
      text = '#fff';
      document.body.style.backgroundColor = '#222';
      break;
    case 'white':
      bg = '#fff';
      text = '#000';
      document.body.style.backgroundColor = '#ccc';
      break;
  }
  counterCircle.style.backgroundColor = bg;
  countSpan.style.color = text;
}