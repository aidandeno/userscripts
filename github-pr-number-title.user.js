// ==UserScript==
// @name         GitHub PR number first in tab title
// @description  Puts the PR number at the start of the tab title on GitHub pull request pages
// @version      1.0
// @updateURL    https://raw.githubusercontent.com/aidandeno/userscripts/main/github-pr-number-title.user.js
// @downloadURL  https://raw.githubusercontent.com/aidandeno/userscripts/main/github-pr-number-title.user.js
// @match        https://github.com/*
// @grant        none
// ==/UserScript==

(function () {
  const re = /^\/([^/]+)\/([^/]+)\/pull\/(\d+)/;

  function fix() {
    const m = location.pathname.match(re);
    if (!m) return;
    const prefix = `#${m[3]} `;
    let t = document.title.replace(/ · Pull Request #\d+/, '');
    if (!t.startsWith(prefix)) t = prefix + t;
    if (t !== document.title) document.title = t;
  }

  fix();
  // GitHub changes the title on in-page navigation, so re-apply when it does
  new MutationObserver(fix).observe(
    document.querySelector('title'),
    { childList: true, characterData: true, subtree: true }
  );
})();
