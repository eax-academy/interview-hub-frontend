// Manages question data and rendering

import { renderQuestionCard } from './ui.js';

const questions = [
  {
    id: 1,
    company: 'Google',
    position: 'Frontend Engineer',
    technology: 'JavaScript',
    difficulty: 'Medium',
    question: 'Explain event delegation in JavaScript.',
    answer: 'Event delegation allows handling events at a higher level in the DOM.'
  },
  {
    id: 2,
    company: 'Amazon',
    position: 'Backend Developer',
    technology: 'Node.js',
    difficulty: 'Hard',
    question: 'How does Node.js handle asynchronous operations?',
    answer: 'Through event loop and non-blocking I/O.'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('question-grid');
  questions.forEach(q => grid.appendChild(renderQuestionCard(q)));
});

export function getQuestionById(id) {
  return questions.find(q => q.id == id);
}
