// Handles UI rendering and dynamic interactions
import { getQuestionById } from './questions.js';

export function renderQuestionCard(q) {
  const card = document.createElement('div');
  card.className = 'question-card';
  card.innerHTML = `
    <h3>${q.company}</h3>
    <p><strong>Position:</strong> ${q.position}</p>
    <p><strong>Tech:</strong> ${q.technology}</p>
    <p><strong>Difficulty:</strong> ${q.difficulty}</p>
    <button class="btn-view" data-id="${q.id}">View</button>
    <button class="btn-bookmark" data-id="${q.id}">Bookmark</button>
  `;
  return card;
}

// View detail
document.addEventListener('click', e => {
  if (e.target.classList.contains('btn-view')) {
    const id = e.target.dataset.id;
    const q = getQuestionById(id);
    showDetail(q);
  }
});

function showDetail(q) {
  document.getElementById('detail-company').textContent = q.company;
  document.getElementById('detail-position').textContent = q.position;
  document.getElementById('detail-technology').textContent = q.technology;
  document.getElementById('detail-difficulty').textContent = q.difficulty;
  document.getElementById('detail-question').textContent = q.question;
  document.getElementById('detail-answer').textContent = q.answer || 'No answer provided.';
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('detail-section').classList.add('active');
}
