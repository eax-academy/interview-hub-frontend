// Handles bookmarking logic

const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');

document.addEventListener('click', e => {
  if (e.target.classList.contains('btn-bookmark')) {
    const id = e.target.dataset.id;
    toggleBookmark(id);
  }
});

function toggleBookmark(id) {
  const index = bookmarks.indexOf(id);
  if (index === -1) bookmarks.push(id);
  else bookmarks.splice(index, 1);
  localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
}
