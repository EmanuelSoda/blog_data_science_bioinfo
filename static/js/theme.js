// Light/dark switch. The page is dark until the reader picks light.
// The colours stay in the CSS "prefers-color-scheme" blocks: a choice just forces those blocks on or off.
(function () {
  var root = document.documentElement;
  function saved() { try { return localStorage.getItem('theme') || 'dark'; } catch (e) { return 'dark'; } }
  function apply(choice) {
    Array.prototype.forEach.call(document.styleSheets, function (sheet) {
      var rules;
      try { rules = sheet.cssRules; } catch (e) { return; } // a stylesheet from another site
      Array.prototype.forEach.call(rules, function (rule) {
        if (!rule.media) return;
        var asWritten = rule.asWritten || rule.media.mediaText;
        if (asWritten.indexOf('prefers-color-scheme') < 0) return;
        rule.asWritten = asWritten;
        rule.media.mediaText = asWritten.indexOf(choice) > -1 ? 'all' : 'not all';
      });
    });
    var dark = choice === 'dark';
    root.style.colorScheme = choice;
    root.dataset.theme = choice;
    var button = document.querySelector('.theme');
    if (button) button.setAttribute('aria-label', root.lang.indexOf('it') === 0 ? (dark ? 'Passa alla modalità chiara' : 'Passa alla modalità scura') : (dark ? 'Switch to light mode' : 'Switch to dark mode'));
  }
  apply(saved()); // before the page is drawn, so it never flashes the wrong colours
  document.addEventListener('DOMContentLoaded', function () {
    var button = document.querySelector('.theme');
    apply(saved()); // again, for styles that sit inside a post
    if (!button) return;
    button.hidden = false;
    button.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', next); } catch (e) {}
      apply(next);
    });
  });
})();
