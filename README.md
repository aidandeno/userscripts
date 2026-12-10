# Userscripts

Browser userscripts for [Tampermonkey](https://www.tampermonkey.net/). Anyone can install them. This repo does not accept issues or pull requests.

## Scripts

| Script | What it does | Install |
| --- | --- | --- |
| `github-pr-number-title.user.js` | Puts the PR number at the start of the tab title on GitHub pull request pages | [Install](https://raw.githubusercontent.com/aidandeno/userscripts/main/github-pr-number-title.user.js) |
| `aws-console-share-link.user.js` | Adds a "Copy share link" button to the AWS console top bar, next to the notifications bell. The link opens the same page with the same account, role and region through IAM Identity Center. It asks for your Identity Center start URL on first use; change it from the Tampermonkey menu. | [Install](https://raw.githubusercontent.com/aidandeno/userscripts/main/aws-console-share-link.user.js) |

## Installing

1. Install [Tampermonkey](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo) in Chrome.
2. In `chrome://extensions`, open Tampermonkey's details and turn on "Allow User Scripts".
3. Click a script's install link above and click "Install" in Tampermonkey.

## Updates

Tampermonkey installs new versions of a script automatically unless you turn this off. An automatic update runs code you have not reviewed, so turn it off after installing:

1. Open the Tampermonkey dashboard and click the script's name.
2. Open the script's "Settings" tab and untick "Check for updates".

To update by hand, click the script's install link again. Tampermonkey shows the changes and asks you to confirm.

To turn automatic updates back on, tick "Check for updates" again. Tampermonkey then checks once a day and installs a new copy when the script's `@version` goes up.
