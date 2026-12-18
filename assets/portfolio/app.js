const filters = document.querySelectorAll('[data-filter]');
const papers = [...document.querySelectorAll('.publication')];
const search = document.querySelector('#search');
let topic = '0';
function updatePublications() {
  const query = search.value.trim().toLowerCase();
  document.querySelector('.publication-list').classList.toggle('topic-filtered', topic !== 'all');
  let count = 0;
  for (const paper of papers) {
    const match = (topic === 'all' || topic.split(',').includes(paper.dataset.topic)) && paper.dataset.search.includes(query);
    paper.hidden = !match;
    if (match) count++;
  }
  for (const group of document.querySelectorAll('.publication-year')) {
    const visible = [...group.querySelectorAll('.publication')].filter(paper => !paper.hidden).length;
    group.hidden = visible === 0;
    group.querySelector('.year-heading span').textContent = `${visible} ${visible === 1 ? 'publication' : 'publications'}`;
  }
  document.querySelector('#result-count').textContent = `${count} ${count === 1 ? 'publication' : 'publications'}`;
  document.querySelector('#empty').hidden = count !== 0;
}
for (const button of filters) button.addEventListener('click', () => {
  topic = button.dataset.filter;
  for (const item of filters) {
    item.classList.toggle('active', item === button);
    item.setAttribute('aria-pressed', String(item === button));
  }
  updatePublications();
});
search.addEventListener('input', updatePublications);
updatePublications();

const collaboratorStrip = document.querySelector('.collaborator-marquee');
const collaboratorMotionButton = document.querySelector('.collaborator-motion-toggle');
if (collaboratorStrip && collaboratorMotionButton) {
  collaboratorMotionButton.addEventListener('click', () => {
    const paused = collaboratorStrip.classList.toggle('is-paused');
    collaboratorMotionButton.setAttribute('aria-pressed', String(paused));
    collaboratorMotionButton.textContent = paused ? 'Resume movement' : 'Pause movement';
  });
}


// Only count loads on the published site, never local previews or file exports.
const pageViewCounter = document.getElementById('page-view-counter');
if (pageViewCounter && window.location.hostname === 'manikandan-ravikiran.github.io') {
  pageViewCounter.addEventListener('load', () => {
    pageViewCounter.hidden = false;
    pageViewCounter.closest('.traffic-link').classList.add('is-loaded');
  }, { once: true });
  pageViewCounter.addEventListener('error', () => { pageViewCounter.hidden = true; }, { once: true });
  pageViewCounter.referrerPolicy = 'no-referrer';
  pageViewCounter.src = 'https://hits.sh/manikandan-ravikiran.github.io.svg?label=Page%20views&color=315f95&labelColor=526171';
}
