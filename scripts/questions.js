import { renderQuestionCard } from './ui.js';

// Dynamic questions array
let questions = [];

// Pagination
let page = 1;
const limit = 10;

// DOM elements
const questionGrid = document.getElementById('question-grid');
const loadMoreBtn = document.getElementById('load-more');

// Placeholder questions if backend has none
const placeholderQuestions = [
  {
    _id: 'placeholder1',
    company: 'Google',
    position: 'Frontend Engineer',
    technology: 'JavaScript',
    difficulty: 'medium',
    question: 'Explain event delegation in JavaScript.',
    answer: 'Event delegation allows handling events at a higher level in the DOM.'
  },
  {
    _id: 'placeholder2',
    company: 'Amazon',
    position: 'Backend Developer',
    technology: 'Node.js',
    difficulty: 'hard',
    question: 'How does Node.js handle asynchronous operations?',
    answer: 'Through event loop and non-blocking I/O.'
  }
];

// Fetch approved questions from backend
async function fetchQuestions(reset = false) {
  if (reset) {
    page = 1;
    questions = [];
    questionGrid.innerHTML = '';
  }

  try {
    const res = await fetch(`http://localhost:5000/api/questions?approved=true&page=${page}&limit=${limit}`);
    const data = await res.json();

    if (!data || data.length === 0) {
      if (page === 1) renderQuestions(placeholderQuestions);
      loadMoreBtn.style.display = 'none';
      return;
    }

    questions = questions.concat(data);
    renderQuestions(data);

    if (data.length < limit) loadMoreBtn.style.display = 'none';
    else loadMoreBtn.style.display = 'block';

  } catch (err) {
    console.error('Failed to fetch questions:', err);
    if (page === 1) renderQuestions(placeholderQuestions);
    loadMoreBtn.style.display = 'none';
  }
}

// Render a list of questions
function renderQuestions(qList) {
  qList.forEach(q => questionGrid.appendChild(renderQuestionCard(q)));
}

// Load More button
loadMoreBtn.addEventListener('click', () => {
  page++;
  fetchQuestions();
});

// Get question by ID for detail view
export function getQuestionById(id) {
  return questions.find(q => q._id === id) || placeholderQuestions.find(q => q._id === id);
}

// Initial fetch
document.addEventListener('DOMContentLoaded', () => fetchQuestions(true));
