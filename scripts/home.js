const languages = document.querySelectorAll('.languages button');
const commits = document.querySelector('#commits');
const discord = document.querySelector('#discord');
const clock = document.querySelector('.location time');
const timeFormat = new Intl.DateTimeFormat('ru', {
  timeZone: 'Asia/Ashgabat', hour: '2-digit', minute: '2-digit'
});

function updateClock() {
  clock.textContent = timeFormat.format(new Date());
}
updateClock();
setInterval(updateClock, 10000);

const labels = [...document.querySelectorAll('[data-en]')].map(element => ({
  element, ru: element.textContent, en: element.dataset.en
}));

function setLanguage(lang) {
  document.documentElement.lang = lang;
  document.title = lang === 'ru' ? 'iwtsd иислопдел' : 'iwtsd aislopdev';
  discord.title = lang === 'ru' ? 'Скопировать Discord · iwtsd' : 'Copy Discord · iwtsd';
  for (const button of languages) {
    button.setAttribute('aria-pressed', String(button.lang === lang));
  }
  for (const label of labels) label.element.textContent = label[lang];
  formatDates();
}

for (const button of languages) {
  button.addEventListener('click', () => {
    setLanguage(button.lang);
    try { localStorage.setItem('site_lang', button.lang); } catch {}
  });
}
let initialLanguage = 'ru';
try {
  if (localStorage.getItem('site_lang') === 'en') initialLanguage = 'en';
} catch {}
setLanguage(initialLanguage);

let resetLabel;
discord.addEventListener('click', async () => {
  const label = discord.querySelector('span');
  clearTimeout(resetLabel);
  try {
    await navigator.clipboard.writeText('iwtsd');
    label.textContent = document.documentElement.lang === 'ru' ? 'Скопировано' : 'Copied';
  } catch {
    label.textContent = 'iwtsd';
  }
  resetLabel = setTimeout(() => { label.textContent = 'Discord'; }, 2200);
});

function formatDates() {
  const formatter = new Intl.DateTimeFormat(document.documentElement.lang, {
    month: 'short', day: 'numeric'
  });
  for (const date of commits.querySelectorAll('time')) {
    date.textContent = formatter.format(new Date(date.dateTime));
  }
}

async function loadCommits() {
  const response = await fetch('https://api.github.com/search/commits?q=author:iwtsyddd&sort=author-date&order=desc&per_page=4');
  if (!response.ok) return;
  const { items } = await response.json();
  const rows = document.createDocumentFragment();
  for (const { commit, repository, html_url } of items) {
    if (!html_url.startsWith('https://github.com/') || !Number.isFinite(Date.parse(commit.author.date))) continue;
    const link = document.createElement('a');
    link.className = 'commit';
    link.href = html_url;
    link.title = commit.message;
    const summary = document.createElement('span');
    summary.textContent = commit.message.split('\n')[0];
    const repo = document.createElement('small');
    repo.textContent = repository.full_name;
    summary.append(repo);
    const date = document.createElement('time');
    date.dateTime = commit.author.date;
    link.append(summary, date);
    rows.append(link);
  }
  if (rows.childElementCount) {
    commits.replaceChildren(rows);
    formatDates();
  }
}

// Keep the repository link when GitHub is unavailable.
loadCommits().catch(() => {});
