(() => {
  const grid = document.querySelector('#heatmap');
  const info = document.querySelector('#activity-info');
  const modes = document.querySelectorAll('.modes button');
  const day = 86400000;
  const today = Math.floor(Date.now() / day);
  const start = today - 364 - new Date(today * day).getUTCDay();
  const iso = n => new Date(n * day).toISOString().slice(0, 10);
  const key = 'iwtsyddd-commits-v1';
  const colors = ['#292c2c', '#334b2b', '#507d38', '#80b953', '#b9f879'];
  let counts;
  let mode = 'daily';
  let failed = false;

  // GitHub Search only exposes the first 1000 matches for each query.
  async function collect(from, to, result) {
    const query = 'author:iwtsyddd author-date:' + iso(from) + '..' + iso(to);
    const url = 'https://api.github.com/search/commits?q=' + encodeURIComponent(query);
    for (let page = 1; ; page++) {
      const response = await fetch(url + '&sort=author-date&order=desc&per_page=100&page=' + page);
      if (!response.ok) throw Error(response.status);
      const data = await response.json();
      if (data.incomplete_results) throw Error('Incomplete GitHub search');
      if (data.total_count > 1000) {
        if (from === to) {
          result[iso(from)] = data.total_count;
          return;
        }
        const middle = Math.floor((from + to) / 2);
        await collect(middle + 1, to, result);
        await collect(from, middle, result);
        return;
      }
      for (const item of data.items) {
        const date = new Date(item.commit.author.date).toISOString().slice(0, 10);
        result[date] = (result[date] || 0) + 1;
      }
      if (page * 100 >= data.total_count) return;
    }
  }

  function render() {
    const lang = document.documentElement.lang;
    const ru = lang === 'ru';
    const scroll = grid.parentElement;
    const first = !grid.childElementCount;
    grid.replaceChildren();
    if (!counts) {
      info.textContent = failed
        ? (ru ? 'не удалось загрузить коммиты с github' : 'could not load commits from github')
        : (ru ? 'загружаю коммиты с github…' : 'loading commits from github…');
      return;
    }
    const format = options => new Intl.DateTimeFormat(lang, { timeZone: 'UTC', ...options });
    const date = format({ day: 'numeric', month: 'short' });
    const month = format({ month: 'short' });
    const weekly = mode === 'weekly';
    const cells = [];
    let sum = 0;
    for (let n = start; n <= today; n++) {
      const col = Math.floor((n - start) / 7) + 1;
      const row = (n - start) % 7 + 1;
      const count = counts[iso(n)] || 0;
      sum += count;
      if (new Date(n * day).getUTCDate() === 1) {
        const label = document.createElement('span');
        label.style.gridArea = '8 / ' + Math.min(col, 51) + ' / 9 / span 3';
        if (col > 51) label.style.textAlign = 'right';
        label.textContent = month.format(n * day).replace('.', '');
        grid.append(label);
      }
      if (weekly && row !== 1) {
        cells.at(-1).value += count;
        cells.at(-1).end = n;
      } else {
        cells.push({ col, row, begin: mode === 'total' ? start : n, end: n, value: mode === 'total' ? sum : count });
      }
    }
    const max = Math.max(1, ...cells.map(c => c.value));
    const prefix = ru ? 'коммитов' : 'commits';
    const summary = prefix + ' · ' + sum + (failed ? (ru ? ' · из кеша' : ' · cached') : '');
    info.textContent = summary;
    for (const cell of cells) {
      const button = document.createElement('button');
      button.style.gridColumn = cell.col;
      button.style.gridRow = weekly ? '1 / 8' : cell.row;
      if (weekly) button.className = 'week';
      const ratio = cell.value / max;
      button.style.backgroundColor = colors[Math.ceil(4 * (mode === 'total' ? ratio : Math.sqrt(ratio)))];
      const range = date.format(cell.begin * day) + (cell.begin === cell.end ? '' : ' – ' + date.format(cell.end * day));
      const detail = range + ' · ' + prefix + ' · ' + cell.value;
      button.setAttribute('aria-label', detail);
      button.tabIndex = cell.end === today ? 0 : -1;
      const show = () => { info.textContent = detail; };
      button.onfocus = button.onclick = button.onpointerenter = show;
      button.onblur = button.onpointerleave = () => { info.textContent = summary; };
      grid.append(button);
    }
    if (first) scroll.scrollLeft = scroll.scrollWidth;
  }

  grid.addEventListener('keydown', event => {
    const step = mode === 'weekly' ? 1 : 7;
    const offset = { ArrowLeft: -step, ArrowRight: step, ArrowUp: -1, ArrowDown: 1 }[event.key];
    if (!offset) return;
    event.preventDefault();
    const buttons = [...grid.querySelectorAll('button')];
    const next = buttons[buttons.indexOf(event.target) + offset];
    if (next) {
      event.target.tabIndex = -1;
      next.tabIndex = 0;
      next.focus();
    }
  });
  for (const button of modes) {
    button.onclick = () => {
      mode = button.dataset.mode;
      for (const option of modes) option.setAttribute('aria-pressed', String(option === button));
      render();
    };
  }
  new MutationObserver(render).observe(document.documentElement, { attributeFilter: ['lang'] });

  async function load() {
    let cache;
    try { cache = JSON.parse(localStorage.getItem(key)); } catch {}
    if (cache?.today === today) counts = cache.counts;
    render();
    if (counts && Date.now() - cache.time < 3600000) return;
    try {
      const result = {};
      await collect(start, today, result);
      counts = result;
      try { localStorage.setItem(key, JSON.stringify({ today, time: Date.now(), counts })); } catch {}
    } catch {
      failed = true;
    }
    render();
  }
  load();
})();
