'use strict';

const byId = id => document.getElementById(id);
const outline = byId('outline');
const links = Array.from(outline.querySelectorAll('a'));
const sections = links.map(link => byId(link.hash.slice(1)));

function setupContents() {
  const fold = byId('fold');
  fold.addEventListener('click', () => {
    outline.hidden = !outline.hidden;
    fold.textContent = outline.hidden ? 'show' : 'hide';
    fold.setAttribute('aria-expanded', String(!outline.hidden));
  });

  let active = links[0];
  function highlightSection() {
    if (!outline.getClientRects().length) return;
    let index = sections.length - 1;
    while (index && sections[index].getBoundingClientRect().top > 62) index--;
    if (active === links[index]) return;
    active.classList.remove('here');
    active.removeAttribute('aria-current');
    active = links[index];
    active.classList.add('here');
    active.setAttribute('aria-current', 'location');
  }
  window.addEventListener('scroll', highlightSection, { passive: true });
  window.addEventListener('resize', highlightSection);
  highlightSection();
}

function setupSearch() {
  const input = byId('search');
  const menu = byId('matches');
  const finder = input.closest('.finder');
  // Index the article before duplicating client names into the sortable view.
  const index = sections.map((section, i) => {
    const range = document.createRange();
    range.setStartBefore(i ? section : byId('inquiries'));
    if (sections[i + 1]) range.setEndBefore(sections[i + 1]);
    else range.setEndBefore(document.querySelector('.cats'));
    return {
      id: section.id,
      title: i ? links[i].textContent : 'Chris Hall',
      text: range.toString().replaceAll('[edit]', '').replace(/\s+/g, ' ')
    };
  });

  function search() {
    const query = input.value.trim().toLowerCase();
    menu.replaceChildren();
    menu.hidden = false;
    for (const { id, title, text } of index) {
      const position = text.toLowerCase().indexOf(query);
      if (position < 0 && !title.toLowerCase().includes(query)) continue;
      const result = document.createElement('button');
      result.textContent = title;
      if (query && position >= 0) {
        const snippet = document.createElement('small');
        snippet.textContent = (position > 25 ? '…' : '') + text.slice(Math.max(0, position - 25), position + 48);
        result.append(snippet);
      }
      result.addEventListener('click', () => {
        menu.hidden = true;
        input.value = '';
        const target = byId(id);
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
        if (location.hash === '#' + id) target.scrollIntoView();
        else location.hash = id;
      });
      menu.append(result);
    }
    if (!menu.childElementCount) {
      const empty = document.createElement('div');
      empty.textContent = 'No matching sections';
      menu.append(empty);
    }
  }

  function submit() {
    search();
    if (input.value.trim()) menu.querySelector('button')?.click();
  }
  byId('find').addEventListener('click', submit);
  input.addEventListener('input', () => {
    if (input.value) search();
    else menu.hidden = true;
  });
  finder.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      menu.hidden = true;
      input.focus();
    } else if (event.target === input && event.key === 'Enter') {
      submit();
    } else if (event.key === 'ArrowDown' && !menu.hidden) {
      event.preventDefault();
      const next = event.target === input ? menu.firstElementChild : event.target.nextElementSibling;
      next?.focus();
    } else if (event.key === 'ArrowUp' && menu.contains(event.target)) {
      event.preventDefault();
      (event.target.previousElementSibling || input).focus();
    }
  });
  document.addEventListener('click', event => {
    if (!finder.contains(event.target)) menu.hidden = true;
  });
  finder.addEventListener('focusout', event => {
    if (event.relatedTarget && !finder.contains(event.relatedTarget)) menu.hidden = true;
  });
}

function setupClients() {
  const table = document.querySelector('.clients');
  const dated = table.tBodies[0];
  // Both views share one set of credits. Undated clients stay below the sorted rows.
  for (const item of document.querySelectorAll('#timeline .line > li')) {
    const row = (item.classList.contains('last') ? table.tFoot : dated).insertRow();
    const years = document.createElement('th');
    years.scope = 'row';
    years.textContent = item.querySelector('.when').textContent;
    row.append(years);
    const content = item.querySelector('div');
    const cell = row.insertCell();
    cell.className = content.className;
    for (const child of content.childNodes) cell.append(child.cloneNode(true));
  }
  const switches = document.querySelectorAll('.switch button');
  for (const button of switches) {
    button.addEventListener('click', () => {
      for (const option of switches) {
        const selected = option === button;
        option.setAttribute('aria-pressed', String(selected));
        byId(option.getAttribute('aria-controls')).hidden = !selected;
      }
    });
  }
  const sort = byId('sort');
  sort.addEventListener('click', () => {
    for (const row of Array.from(dated.rows).reverse()) dated.append(row);
    const header = sort.closest('th');
    const ascending = header.getAttribute('aria-sort') === 'descending';
    header.setAttribute('aria-sort', ascending ? 'ascending' : 'descending');
    sort.querySelector('span').textContent = ascending ? '↑' : '↓';
  });
}

function setupGallery() {
  const gallery = byId('gallery');
  const photo = gallery.querySelector('.photo');
  const cover = gallery.querySelector('.cover');
  for (const button of document.querySelectorAll('[data-image]')) {
    button.addEventListener('click', () => {
      const poster = button.dataset.image === 'cover';
      photo.hidden = poster;
      cover.hidden = !poster;
      photo.replaceChildren();
      if (!poster) {
        const image = new Image();
        image.alt = button.querySelector('img').alt;
        image.src = button.dataset.full;
        photo.append(image);
      }
      byId('gallery-title').textContent = poster ? 'Chris Hall · Film poster' :
        button.dataset.image === 'portrait' ? 'Chris Hall in 2026' : 'Chris Hall';
      gallery.showModal();
    });
  }
  gallery.addEventListener('click', event => {
    if (event.target === gallery || event.target.closest('.close, a[href^="#"]')) gallery.close();
  });
}

setupContents();
setupSearch();
setupClients();
setupGallery();
document.documentElement.classList.add('interactive');
