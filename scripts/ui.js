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
    const qId = e.target.dataset.id;
    showDetail(qId);
  }
});

export function showDetail(qId) {
  // Fetch question from backend by ID
  fetch(`http://localhost:5000/api/questions/${qId}`)
    .then(res => res.json())
    .then(q => {
      const detailSection = document.getElementById('detail-section');

      document.getElementById('detail-company').textContent = q.company;
      document.getElementById('detail-position').textContent = q.position;
      document.getElementById('detail-technology').textContent = q.technology;
      document.getElementById('detail-difficulty').textContent = q.difficulty;
      document.getElementById('detail-question').textContent = q.question;
      document.getElementById('detail-answer').textContent = q.answer || 'No answer provided.';

      // Show buttons (placeholders)
      const actions = document.getElementById('detail-actions');
      actions.innerHTML = `
        <button id="btn-upvote">👍 Upvote</button>
        <button id="btn-bookmark">🔖 Bookmark</button>
        <button id="btn-solved">✅ Mark Solved</button>
      `;

      // Switch views
      document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
      detailSection.classList.add('active');
    })
    .catch(err => console.error('Failed to fetch question detail:', err));
}

document.getElementById('btn-back')?.addEventListener('click', () => {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('browse-section').classList.add('active');
});