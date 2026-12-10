// ==UserScript==
// @name         AWS console share link
// @description  Adds a button that copies an IAM Identity Center link to the current AWS console page, with the same account, role and region
// @version      1.0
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

  GM_registerMenuCommand('Set Identity Center start URL', askStartUrl);

  const btn = document.createElement('button');
  btn.textContent = 'Copy share link';
  btn.style.cssText = 'position:fixed;right:16px;bottom:48px;z-index:2147483647;padding:6px 10px;' +
    'font:13px sans-serif;border:1px solid #888;border-radius:6px;background:#fff;color:#000;cursor:pointer';
  btn.addEventListener('click', () => {
    const start = GM_getValue(KEY, '') || askStartUrl();
    if (!start) return;
    const link = shareLink(start);
    if (!link) return alert('Could not find an IAM Identity Center role for this console session.');
    GM_setClipboard(link);
    btn.textContent = 'Copied';
    setTimeout(() => (btn.textContent = 'Copy share link'), 1500);
  });
  document.body.append(btn);
})();
