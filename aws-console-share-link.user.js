// ==UserScript==
// @name         AWS console share link
// @description  Adds a button to the AWS console top bar that copies an IAM Identity Center link to the current page, with the same account, role and region
// @version      1.2
// @updateURL    https://raw.githubusercontent.com/aidandeno/userscripts/main/aws-console-share-link.user.js
// @downloadURL  https://raw.githubusercontent.com/aidandeno/userscripts/main/aws-console-share-link.user.js
// @match        https://console.aws.amazon.com/*
// @match        https://*.console.aws.amazon.com/*
// @noframes
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_setClipboard
// @grant        GM_registerMenuCommand
// ==/UserScript==

(function () {
  const KEY = 'startUrl';
  const LINK_ICON = 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71 ' +
    'M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71';
  const CHECK_ICON = 'M20 6L9 17l-5-5';
  const FLOATING = 'position:fixed;right:16px;bottom:48px;z-index:2147483647;padding:6px;' +
    'border:1px solid #888;border-radius:6px;background:#fff;color:#000;cursor:pointer';
  const IN_BAR = 'display:flex;align-items:center;justify-content:center;color:inherit;' +
    'background:none;border:0;cursor:pointer';

  function askStartUrl() {
    const url = prompt(
      'IAM Identity Center start URL (e.g. https://example.awsapps.com/start)',
      GM_getValue(KEY, '')
    );
    if (url) GM_setValue(KEY, url.trim().replace(/[/#]+$/, ''));
    return GM_getValue(KEY, '');
  }

  function shareLink(startUrl) {
    const meta = document.querySelector('meta[name="awsc-session-data"]');
    const session = meta && JSON.parse(meta.content);
    // e.g. arn:aws:sts::123456789012:assumed-role/AWSReservedSSO_<PermissionSet>_<hash>/<user>
    const m = session && session.sessionARN.match(/:assumed-role\/AWSReservedSSO_(.+)_[0-9a-f]+\//);
    if (!m) return null;
    const dest = new URL(location.href);
    // Multi-session hosts start with "<account>-<id>.", which only works in the sender's browser
    dest.host = dest.host.replace(/^\d{12}-[a-z0-9]+\./, '');
    return `${startUrl}/#/console?account_id=${session.accountId}&role_name=${encodeURIComponent(m[1])}` +
      `&destination=${encodeURIComponent(dest.href)}`;
  }

  // Built with createElementNS because the console may enforce Trusted Types, which blocks innerHTML
  function icon(d) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    // 16px with a 1px line, to match the console's own top bar icons
    const attrs = { viewBox: '0 0 24 24', width: 16, height: 16, fill: 'none', stroke: 'currentColor',
      'stroke-width': 1.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
    for (const [k, v] of Object.entries(attrs)) svg.setAttribute(k, v);
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', d);
    svg.append(path);
    return svg;
  }

  GM_registerMenuCommand('Set Identity Center start URL', askStartUrl);

  const btn = document.createElement('button');
  btn.title = 'Copy share link';
  btn.setAttribute('aria-label', 'Copy share link');
  btn.append(icon(LINK_ICON));
  btn.addEventListener('click', () => {
    const start = GM_getValue(KEY, '') || askStartUrl();
    if (!start) return;
    const link = shareLink(start);
    if (!link) return alert('Could not find an IAM Identity Center role for this console session.');
    GM_setClipboard(link);
    btn.replaceChildren(icon(CHECK_ICON));
    setTimeout(() => btn.replaceChildren(icon(LINK_ICON)), 1500);
  });

  // Sits just before the notifications bell. The console re-renders its top bar, so re-place on changes.
  function place() {
    const bell = document.querySelector('div[data-testid="awsc-phd__bell-icon"]');
    if (bell && btn.nextElementSibling !== bell) {
      btn.className = bell.querySelector('button')?.className || '';
      btn.style.cssText = IN_BAR;
      bell.before(btn);
    } else if (!bell && !btn.isConnected) {
      btn.className = '';
      btn.style.cssText = FLOATING;
      document.body.append(btn);
    }
  }

  place();
  new MutationObserver(place).observe(document.body, { childList: true, subtree: true });
})();
