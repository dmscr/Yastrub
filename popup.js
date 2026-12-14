(function () {
  'use strict';

  var ENGINES = {
    google:     { name: 'Google',     url: 'https://www.google.com/search?q=' },
    duckduckgo: { name: 'DuckDuckGo', url: 'https://duckduckgo.com/?q=' },
    brave:      { name: 'Brave',      url: 'https://search.brave.com/search?q=' },
    bing:       { name: 'Bing',       url: 'https://www.bing.com/search?q=' }
  };

  var STORAGE_KEY = 'yastrub.selectedEngine';
  var DEFAULT_ENGINE = 'google';

  var selectEl = document.getElementById('engineSelect');
  var formEl = document.getElementById('searchForm');
  var inputEl = document.getElementById('queryInput');

  Object.keys(ENGINES).forEach(function (key) {
    var opt = document.createElement('option');
    opt.value = key;
    opt.textContent = ENGINES[key].name;
    selectEl.appendChild(opt);
  });

  function updatePlaceholder() {
    var engine = ENGINES[selectEl.value] || ENGINES[DEFAULT_ENGINE];
    inputEl.placeholder = 'Search ' + engine.name + '...';
  }

  function saveEngine(engineKey) {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ [STORAGE_KEY]: engineKey });
    } else {
      try { localStorage.setItem(STORAGE_KEY, engineKey); } catch (e) {}
    }
  }

  function loadEngine(callback) {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      chrome.storage.local.get([STORAGE_KEY], function (res) {
        var saved = res && res[STORAGE_KEY];
        callback(ENGINES[saved] ? saved : DEFAULT_ENGINE);
      });
    } else {
      var fallback = DEFAULT_ENGINE;
      try {
        var ls = localStorage.getItem(STORAGE_KEY);
        if (ENGINES[ls]) fallback = ls;
      } catch (e) {}
      callback(fallback);
    }
  }

  selectEl.addEventListener('change', function () {
    saveEngine(selectEl.value);
    updatePlaceholder();
    inputEl.focus();
  });

  formEl.addEventListener('submit', function (e) {
    e.preventDefault();
    var query = inputEl.value.trim();
    if (!query) return;

    var engine = ENGINES[selectEl.value] || ENGINES[DEFAULT_ENGINE];
    var targetUrl = engine.url + encodeURIComponent(query);

    if (typeof chrome !== 'undefined' && chrome.tabs && chrome.tabs.create) {
      chrome.tabs.create({ url: targetUrl });
    } else {
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
    }
  });

  loadEngine(function (engineKey) {
    selectEl.value = engineKey;
    updatePlaceholder();
    inputEl.focus();
  });
})();