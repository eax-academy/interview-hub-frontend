// Filter dropdown logic
document.addEventListener('DOMContentLoaded', () => {
  const companySelect = document.getElementById('filter-company');
  const techSelect = document.getElementById('filter-tech');

  // Temporary placeholder options
  companySelect.innerHTML += '<option value="Google">Google</option>';
  companySelect.innerHTML += '<option value="Amazon">Amazon</option>';
  techSelect.innerHTML += '<option value="JavaScript">JavaScript</option>';
  techSelect.innerHTML += '<option value="Node.js">Node.js</option>';
});
