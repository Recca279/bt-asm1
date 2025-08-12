const productGrid = document.getElementById('productGrid');
const resultsCount = document.getElementById('results-count');
const pagination = document.getElementById('pagination');

const perPage = 8;
let currentPage = 1;
let items = [];

function stars(rate) {
  const full = Math.floor(rate);
  const half = rate % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

function renderPagination() {
  pagination.innerHTML = '';
  const totalPages = Math.ceil(items.length / perPage);
  for (let i = 1; i <= totalPages; i++) {
    const li = document.createElement('li');
    li.className = `page-item${i === currentPage ? ' active' : ''}`;
    li.innerHTML = `<button class="page-link">${i}</button>`;
    li.onclick = () => { currentPage = i; render(); };
    pagination.appendChild(li);
  }
}

function render() {
  productGrid.innerHTML = '';
  const start = (currentPage - 1) * perPage;
  const pageItems = items.slice(start, start + perPage);
  resultsCount.textContent = `Showing ${start + 1}–${start + pageItems.length} of ${items.length} results`;

  pageItems.forEach(p => {
    productGrid.innerHTML += `
      <div class="col-6 col-md-4 col-lg-3">
        <div class="card h-100">
          <img src="${p.image}" class="card-img-top" alt="${p.title}" onerror="this.src='https://via.placeholder.com/300x400?text=No+Image';">
          <div class="card-body d-flex flex-column">
            <h6 class="card-title">${p.title}</h6>
