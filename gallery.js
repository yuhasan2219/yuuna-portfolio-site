const workGallery = document.querySelector('#work');
const categoryButtons = workGallery.querySelectorAll('[data-filter]');
const projects = workGallery.querySelectorAll('[data-category]');

function filterProjects(category) {
  workGallery.dataset.selection = category;
  workGallery.classList.toggle('is-filtered', category !== 'all');
  for (const button of categoryButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  }
  for (const project of projects) {
    project.classList.toggle('faded', category !== 'all' && project.dataset.category !== category);
  }
}

for (const button of categoryButtons) {
  button.addEventListener('click', () => filterProjects(button.dataset.filter));
}
