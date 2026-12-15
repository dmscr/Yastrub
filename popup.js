(function () {
  'use strict';

  var ENGINES = {
    google:     { name: 'Google',     url: 'https://www.google.com/search?q=' },
    duckduckgo: { name: 'DuckDuckGo', url: 'https://duckduckgo.com/?q=' },
    brave:      { name: 'Brave',      url: 'https://search.brave.com/search?q=' },
    bing:       { name: 'Bing',       url: 'https://www.bing.com/search?q=' },
    ecosia:     { name: 'Ecosia',     url: 'https://www.ecosia.org/search?q=' },
    startpage:  { name: 'Startpage',  url: 'https://www.startpage.com/sp/search?q=' },
    mojeek:     { name: 'Mojeek',     url: 'https://www.mojeek.com/search?q=' }
  };

  var STORAGE_KEY = 'yastrub.selectedEngine';
  var DEFAULT_ENGINE = 'google';

  var selectEl = document.getElementById('engineSelect');
  var formEl = document.getElementById('searchForm');
  var inputEl = document.getElementById('queryInput');

  selectEl.innerHTML = '';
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
    var validKey = ENGINES[engineKey] ? engineKey : DEFAULT_ENGINE;
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      try {
        chrome.storage.local.set({ [STORAGE_KEY]: validKey });
        return;
      } catch (e) {}
    }
    try {
      localStorage.setItem(STORAGE_KEY, validKey);
    } catch (e) {}
  }

  function loadEngine(callback) {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      try {
        chrome.storage.local.get([STORAGE_KEY], function (res) {
          var saved = !chrome.runtime.lastError && res && res[STORAGE_KEY];
          callback(ENGINES[saved] ? saved : DEFAULT_ENGINE);
        });
        return;
      } catch (e) {}
    }
    var fallback = DEFAULT_ENGINE;
    try {
      var ls = localStorage.getItem(STORAGE_KEY);
      if (ENGINES[ls]) fallback = ls;
    } catch (e) {}
    callback(fallback);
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
      try {
        chrome.tabs.create({ url: targetUrl });
        return;
      } catch (err) {}
    }
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  });

  loadEngine(function (engineKey) {
    selectEl.value = engineKey;
    updatePlaceholder();
    inputEl.focus();
  });
})();
