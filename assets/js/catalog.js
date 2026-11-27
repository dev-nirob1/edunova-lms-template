/* Course catalog: live search + filters + sorting.
   Used by pages/courses.html and pages/search.html.
   Reads ?q=keyword&cat=Category from the URL. Cards carry data-* attributes (title, cat, level, price...). */
(function () {
  var grid = document.getElementById('course-grid');
  if (!grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('[data-title]'));
  var state = { q: '', cat: 'all', level: 'all', price: 'all', sort: 'popular' };
  var sortNames = { popular: 'Most popular', rating: 'Highest rated', newest: 'Newest', 'price-low': 'Price: low to high', 'price-high': 'Price: high to low' };

  var params = new URLSearchParams(location.search);
  if (params.get('q')) state.q = params.get('q').trim().toLowerCase();
  if (params.get('cat')) state.cat = params.get('cat');

  var qInput = document.getElementById('catalog-q');
  if (qInput && params.get('q')) qInput.value = params.get('q');

  function $(id) { return document.getElementById(id); }

  function syncControls() {
    ['cat', 'level', 'price'].forEach(function (key) {
      document.querySelectorAll('[data-filter="' + key + '"]').forEach(function (el) {
        var on = el.getAttribute('data-value') === state[key];
        if (el.type === 'radio') el.checked = on; else el.classList.toggle('active', on);
      });
    });
    if ($('sort-label')) $('sort-label').textContent = sortNames[state.sort];
  }

  function priceOk(p) {
    if (state.price === 'lt30') return p < 30;
    if (state.price === '30-45') return p >= 30 && p <= 45;
    if (state.price === 'gt45') return p > 45;
    return true;
  }

  function render() {
    var list = cards.filter(function (c) {
      var hay = c.dataset.title + ' ' + c.dataset.inst + ' ' + c.dataset.cat.toLowerCase();
      return (!state.q || hay.indexOf(state.q) > -1) &&
        (state.cat === 'all' || c.dataset.cat === state.cat) &&
        (state.level === 'all' || c.dataset.level === state.level) &&
        priceOk(+c.dataset.price);
    });

    var by = {
      popular: function (a, b) { return b.dataset.students - a.dataset.students; },
      rating: function (a, b) { return b.dataset.rating - a.dataset.rating; },
      newest: function (a, b) { return b.dataset.order - a.dataset.order; },
      'price-low': function (a, b) { return a.dataset.price - b.dataset.price; },
      'price-high': function (a, b) { return b.dataset.price - a.dataset.price; }
    };
    list.sort(by[state.sort]);

    cards.forEach(function (c) { c.classList.add('hidden'); });
    list.forEach(function (c) { c.classList.remove('hidden'); grid.appendChild(c); });

    if ($('result-count')) $('result-count').textContent = list.length;
    if ($('empty-state')) $('empty-state').classList.toggle('hidden', list.length > 0);
    if ($('query-wrap')) {
      $('query-wrap').classList.toggle('hidden', !state.q);
      if ($('query-text')) $('query-text').textContent = qInput ? qInput.value : state.q;
    }
    if (window.AOS) setTimeout(function () { AOS.refreshHard(); }, 60);
  }

  document.addEventListener('click', function (e) {
    var f = e.target.closest('button[data-filter]');
    if (f) { state[f.dataset.filter] = f.dataset.value; syncControls(); render(); return; }
    var s = e.target.closest('[data-sort]');
    if (s) { state.sort = s.dataset.sort; syncControls(); render(); return; }
    if (e.target.closest('[data-reset]')) {
      state = { q: '', cat: 'all', level: 'all', price: 'all', sort: 'popular' };
      if (qInput) qInput.value = '';
      syncControls(); render();
    }
  });

  document.addEventListener('change', function (e) {
    var r = e.target.closest('input[data-filter]');
    if (r) { state[r.dataset.filter] = r.dataset.value; render(); }
  });

  if (qInput) qInput.addEventListener('input', function () { state.q = qInput.value.trim().toLowerCase(); render(); });

  syncControls();
  render();
})();
