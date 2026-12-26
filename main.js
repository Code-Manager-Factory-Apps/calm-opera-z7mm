import { mount } from './reader.js';
import powder from './stories/powder.js';
import dust from './stories/dust.js';
import watch from './stories/watch.js';
import captain from './stories/captain.js';
import march from './stories/march.js';
import { load } from './engine.js';

const books = { powder, dust, watch, captain, march };
const routes = { powder: './powder.html', dust: './dust.html', watch: './watch.html', captain: './captain.html', march: './march.html', doge: './doge.html', drysea: './drysea.html', eagle: './eagle.html' };
const artAlt = {
  powder: 'An engraved landscape of a powder-age army on campaign',
  dust: 'An engraved desert oil frontier beneath a wide sky',
  watch: 'An engraved patrol ship crossing a field of distant stars',
  captain: 'An engraved standard, ledger, and pikes of a mercenary company',
  march: 'An engraved winter keep, spears, and crown on a northern frontier ridge',
  doge: 'An engraved lagoon republic of domes, canals, galleys, and a council ledger',
  drysea: 'An engraved dry seabed, caravan camel, salt pan, and distant ruins',
  eagle: 'An engraved Roman legionary golden eagle standard above frontier ramparts'
};

function node(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function progressFor(id) {
  if (id === 'drysea') {
    try {
      const st = JSON.parse(localStorage.getItem('dry-sea-state-v1'));
      if (!st || (st.decisions === 0 && st.phase === 'map' && st.day === 1)) return { label: 'Begin', detail: 'Begin this story' };
      if (st.phase === 'end') return { label: 'Read again', detail: 'Story complete · play again' };
      return { label: 'Resume', detail: `Resume · Day ${st.day || 1}` };
    } catch { return { label: 'Begin', detail: 'Begin this story' }; }
  }
  if (id === 'doge') {
    try {
      const raw = localStorage.getItem('doge-ledger-state-v1');
      if (!raw) return { label: 'Begin', detail: 'Begin this story' };
      const st = JSON.parse(raw);
      if (st.phase === 'end') return { label: 'Read again', detail: 'Story complete · play again' };
      if ((st.turn || 0) > 0 || st.phase === 'result') {
        const yr = Math.floor((st.turn || 0) / 3) + 1;
        return { label: 'Resume', detail: `Resume · Year ${yr}` };
      }
      return { label: 'Begin', detail: 'Begin this story' };
    } catch {
      return { label: 'Begin', detail: 'Begin this story' };
    }
  }
  if (id === 'eagle') {
    try {
      const raw = localStorage.getItem('eagle-golden-v1');
      if (!raw) return { label: 'Begin', detail: 'Begin this story' };
      const st = JSON.parse(raw);
      if (st.phase === 'end') return { label: 'Read again', detail: 'Story complete · play again' };
      if ((st.i || 0) > 0 || st.phase === 'result') {
        return { label: 'Resume', detail: `Resume · Chapter ${(st.i || 0) + 1}` };
      }
      return { label: 'Begin', detail: 'Begin this story' };
    } catch {
      return { label: 'Begin', detail: 'Begin this story' };
    }
  }
  const book = books[id];
  const state = load(book);
  const changed = Object.keys(book.initial).some((key) => state.stats[key] !== book.initial[key]);
  const started = state.i > 0 || state.phase !== 'read' || changed || Object.keys(state.flags || {}).length > 0;
  if (!started) return { state, label: 'Begin', detail: 'Begin this story' };
  if (state.phase === 'end') return { state, label: 'Read again', detail: 'Story complete · play again' };
  return {
    state,
    label: 'Resume',
    detail: state.phase === 'result' ? `Continue · ${book.chapters[state.i]?.title || 'Your story'}` : `Resume · ${book.chapters[state.i]?.title || 'Your story'}`
  };
}

function makeCard(item, index) {
  const progress = progressFor(item.id);
  const article = node('article', `book book-${item.id}`);
  article.dataset.game = item.id;
  article.style.setProperty('--book-accent', `var(--accent-${item.id})`);

  const link = node('a', 'book-link');
  link.href = routes[item.id];
  link.setAttribute('aria-label', `${progress.detail}: ${item.name}`);
  const visual = node('div', 'book-art');
  const image = document.createElement('img');
  image.src = item.image;
  image.alt = artAlt[item.id];
  image.width = 800;
  image.height = 500;
  image.loading = index === 0 ? 'eager' : 'lazy';
  visual.append(image);
  const era = node('span', 'era-label', {
    powder: 'The Eastern Campaign · 1793',
    dust: 'The oil frontier · 1920s',
    watch: 'The Outer Reach · Far future',
    captain: 'The Border Duchies · Free Company',
    march: 'The Northern March · Greywatch',
    doge: 'The Lagoon Republic · Valmare',
    drysea: 'The Vanished Sea · 1887',
    eagle: 'The Ister Frontier · Legio XIII Vindex'
  }[item.id]);
  visual.append(era);

  const content = node('div', 'book-copy');
  const heading = node('h3', 'book-title', item.name);
  const hook = node('p', 'book-hook', item.description);
  const action = node('span', 'book-action');
  const arrow = node('span', 'action-arrow', '↗');
  action.append(node('span', 'action-label', progress.label), arrow);
  content.append(heading, hook, action);
  link.append(visual, content);
  article.append(link);
  return article;
}

async function renderLibrary(root) {
  const schema = await fetch('./site.schema.json').then(response => response.json());
  const { meta, hero, sections, footer } = schema;
  document.title = meta.title;
  const section = sections[0];
  const intro = node('section', 'hero');
  intro.setAttribute('aria-labelledby', 'hero-heading');
  const eyebrow = node('p', 'eyebrow');
  eyebrow.append(node('span', 'eyebrow-rule'), document.createTextNode('Original interactive fiction'));
  const title = node('h1', 'hero-title');
  title.id = 'hero-heading';
  hero.headline.split('\n').forEach((line, i) => {
    if (i) title.append(document.createElement('br'));
    title.append(document.createTextNode(line));
  });
  const sub = node('p', 'hero-subtitle', hero.subheadline);
  const cta = node('a', 'hero-cta', hero.cta_label);
  cta.href = hero.cta_href;
  cta.append(node('span', 'cta-arrow', '↓'));
  const aside = node('div', 'hero-index');
  aside.setAttribute('aria-hidden', 'true');
  aside.append(node('span', 'hero-index-number', '08'), node('span', 'hero-index-line'), node('span', 'hero-index-label', 'Stories'));
  intro.append(eyebrow, title, sub, cta, aside);

  const shelf = node('section', 'library-section');
  shelf.id = section.id;
  shelf.setAttribute('aria-labelledby', 'books-heading');
  const sectionHead = node('div', 'section-heading');
  sectionHead.append(node('p', 'eyebrow', 'The collection'), node('h2', '', section.heading), node('span', 'section-count', '01 — 08'));
  const grid = node('div', 'book-grid');
  section.items.forEach((item, index) => grid.append(makeCard(item, index)));
  shelf.append(sectionHead, grid);

  const notes = node('section', 'library-notes');
  notes.setAttribute('aria-labelledby', 'notes-heading');
  const notesHead = node('div', 'section-heading');
  notesHead.append(node('p', 'eyebrow', 'Reader’s guide'), node('h2', '', 'How these stories work'), node('span', 'section-count', '8 VOLUMES'));
  const notesHeading = notesHead.querySelector('h2');
  if (notesHeading) notesHeading.id = 'notes-heading';
  const notesGrid = node('div', 'notes-grid');
  [
    ['Consequence & Check', 'Every decision shifts your standing, coin, crew, or supply—and later chapters or sessions test what you built. Pass a check to seize an advantage; fail it and live with the fallout.'],
    ['Eight Distinct Journeys', 'Lead a powder regiment, survey a desert frontier, steer a starship, command a mercenary company, hold a northern lordship, govern a merchant republic, guide a caravan across a vanished sea, or rise from recruit to centurion on the Danube frontier.'],
    ['Map & Swipe', 'The Dry Sea pairs a hand-drawn route map with swipe-left and swipe-right scene cards. Each road leg costs days of water, and the Chronicle keeps promises that may return later.'],
    ['Multiple Endings', 'Each volume branches toward distinct endings shaped by both your final tallies and the oaths, grudges, alliances, or betrayals recorded along the way.'],
    ['Saved in Your Browser', 'Progress is stored locally on your device chapter by chapter, so you can leave mid-campaign, return to the library, and resume any volume whenever you have a quiet hour.'],
  ].forEach(([heading, copy]) => {
    const item = node('div', 'note-item');
    item.append(node('h3', 'note-title', heading), node('p', 'note-copy', copy));
    notesGrid.append(item);
  });
  notes.append(notesHead, notesGrid);

  root.replaceChildren(intro, shelf, notes);
  const footerNote = document.querySelector('.site-footer span:first-child');
  if (footerNote && footer?.note) footerNote.textContent = footer.note;
}

const root = document.querySelector('#app');
const id = document.body.dataset.game;
if (id === 'library') renderLibrary(root);
else if (books[id]) mount(root, id, books[id]);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }, { once: true });
}
