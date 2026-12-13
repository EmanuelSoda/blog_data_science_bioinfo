// Light/dark switch. The page follows the device until the reader picks a side.
// The colours stay in the CSS "prefers-color-scheme" blocks: a choice just forces those blocks on or off.
(function () {
  var device = matchMedia('(prefers-color-scheme: dark)');
  var root = document.documentElement;
  function saved() { try { return localStorage.getItem('theme'); } catch (e) { return null; } }
  function apply(choice) {
    Array.prototype.forEach.call(document.styleSheets, function (sheet) {
      var rules;
      try { rules = sheet.cssRules; } catch (e) { return; } // a stylesheet from another site
      Array.prototype.forEach.call(rules, function (rule) {
        if (!rule.media) return;
        var asWritten = rule.asWritten || rule.media.mediaText;
        if (asWritten.indexOf('prefers-color-scheme') < 0) return;
        rule.asWritten = asWritten;
        rule.media.mediaText = !choice ? asWritten : asWritten.indexOf(choice) > -1 ? 'all' : 'not all';
      });
    });
    var dark = choice ? choice === 'dark' : device.matches;
    root.style.colorScheme = choice || '';
    root.dataset.theme = dark ? 'dark' : 'light';
    var button = document.querySelector('.theme');
    if (button) button.setAttribute('aria-label', root.lang.indexOf('it') === 0 ? (dark ? 'Passa alla modalità chiara' : 'Passa alla modalità scura') : (dark ? 'Switch to light mode' : 'Switch to dark mode'));
  }
  apply(saved()); // before the page is drawn, so it never flashes the wrong colours
  device.addEventListener('change', function () { apply(saved()); });
  document.addEventListener('DOMContentLoaded', function () {
    var button = document.querySelector('.theme');
    apply(saved()); // again, for styles that sit inside a post
    if (!button) return;
    button.hidden = false;
    button.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      var choice = next === (device.matches ? 'dark' : 'light') ? null : next; // same as the device: follow it again
      try { if (choice) localStorage.setItem('theme', choice); else localStorage.removeItem('theme'); } catch (e) {}
      apply(choice);
    });
  });
})();
