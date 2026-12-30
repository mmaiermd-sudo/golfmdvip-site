/* Beat the GolfDoc week tabs. Call signs only. */
(function (root) {
  var HASH_TO_TAB = {
    '#standings': 'bowl-week',
    '#bowl-week-standings': 'bowl-week',
    '#week-16-results': 'current',
    '#week-16-winners': 'current',
    '#team-standings': 'current',
    '#season-standings': 'season',
    '#week-15-results': 'week-15',
    '#week-15-teams': 'week-15',
    '#week-14-results': 'week-14',
    '#week-13-results': 'week-13',
    '#southwest-durham-turkey-bowl': 'week-13',
    '#week-12-results': 'week-12'
  };
  var TAB_TO_HASH = {
    'bowl-week': '#bowl-week-standings',
    current: '#week-16-results',
    season: '#season-standings',
    'week-15': '#week-15-results',
    'week-14': '#week-14-results',
    'week-13': '#week-13-results',
    'week-12': '#week-12-results'
  };

  function $(sel, el) {
    return (el || document).querySelector(sel);
  }
  function $all(sel, el) {
    return Array.prototype.slice.call((el || document).querySelectorAll(sel));
  }

  function cloneSeason(standings) {
    var panel = $('#panel-season', standings);
    if (!panel || panel.getAttribute('data-cloned') === '1') return;
    var individual = $('#season-standings-source', standings);
    var teams = $('#season-team-standings-source', standings);
    var mountInd = $('[data-btg-clone="season-individual"]', panel);
    var mountTeams = $('[data-btg-clone="season-teams"]', panel);
    function cloneClean(node) {
      var copy = node.cloneNode(true);
      if (copy.removeAttribute) copy.removeAttribute('id');
      Array.prototype.forEach.call(copy.querySelectorAll('[id]'), function (el) {
        el.removeAttribute('id');
      });
      return copy;
    }
    if (individual && mountInd) mountInd.appendChild(cloneClean(individual));
    if (teams && mountTeams) mountTeams.appendChild(cloneClean(teams));
    panel.setAttribute('data-cloned', '1');
  }

  function activate(standings, tabId, opts) {
    var options = opts || {};
    var tabs = $all('[role="tab"]', standings);
    var panels = $all('[role="tabpanel"]', standings);
    var found = false;
    tabs.forEach(function (tab) {
      var selected = tab.getAttribute('data-tab') === tabId;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      tab.tabIndex = selected ? 0 : -1;
      tab.classList.toggle('is-active', selected);
      if (selected) found = true;
    });
    if (!found) return;
    if (tabId === 'season') cloneSeason(standings);
    panels.forEach(function (panel) {
      var on = panel.getAttribute('data-tab') === tabId;
      panel.classList.toggle('is-active', on);
      panel.hidden = !on;
    });
    standings.setAttribute('data-active-tab', tabId);
    if (options.updateHash) {
      var next = TAB_TO_HASH[tabId] || '#standings';
      if (history.replaceState) history.replaceState(null, '', next);
      else location.hash = next;
    }
    if (options.focusTab) {
      var active = $('[role="tab"][data-tab="' + tabId + '"]', standings);
      if (active) active.focus();
    }
    if (options.scrollTarget) {
      var target = document.querySelector(options.scrollTarget);
      if (target && target.scrollIntoView) target.scrollIntoView({ block: 'start', behavior: 'auto' });
    }
  }

  function tabFromHash(hash) {
    return HASH_TO_TAB[hash] || '';
  }

  function start() {
    var standings = document.getElementById('standings');
    if (!standings || standings.getAttribute('data-btg-tabs') === '1') return;
    standings.setAttribute('data-btg-tabs', '1');
    standings.classList.add('js-ready');

    var initial = tabFromHash(location.hash) || 'bowl-week';
    activate(standings, initial);

    standings.addEventListener('click', function (event) {
      var tab = event.target.closest && event.target.closest('[role="tab"]');
      if (!tab || !standings.contains(tab)) return;
      event.preventDefault();
      activate(standings, tab.getAttribute('data-tab'), { updateHash: true });
    });

    standings.addEventListener('keydown', function (event) {
      var tab = event.target.closest && event.target.closest('[role="tab"]');
      if (!tab || !standings.contains(tab)) return;
      var tabs = $all('[role="tab"]', standings);
      var index = tabs.indexOf(tab);
      var next = -1;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      if (next < 0) return;
      event.preventDefault();
      activate(standings, tabs[next].getAttribute('data-tab'), { updateHash: true, focusTab: true });
    });

    document.addEventListener('click', function (event) {
      var link = event.target.closest && event.target.closest('a[href^="#"]');
      if (!link) return;
      var hash = link.getAttribute('href');
      var tabId = tabFromHash(hash);
      if (!tabId) return;
      activate(standings, tabId);
    });

    window.addEventListener('hashchange', function () {
      var tabId = tabFromHash(location.hash);
      if (tabId) activate(standings, tabId, { scrollTarget: location.hash });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();

  root.BTGWeekTabs = {
    hashToTab: HASH_TO_TAB,
    start: start,
    activate: activate
  };
})(typeof window !== 'undefined' ? window : this);
