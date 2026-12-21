// The welcome post, pinned at the top of the subreddit. The bot publishes it once.
import { SITE } from './format.js';

export const WELCOME_TITLE = 'Welcome to r/freemoneyheckyeah: start here';

export const WELCOME_BODY = `Hi! This is the community for **[FreeMoneyHeckYeah](${SITE})**, a free directory of legit ways to make a bit of extra money ("beer money"), save on what you buy and get things for free.

**What gets posted here**

* Every time sites are added to the directory, or removed because they closed or stopped paying, a post goes up automatically.
* Your payout proofs, tips, questions and closure reports.

**How sites are picked**

Every listed site is legal, never asks you to pay or deposit, and has paid real users for months or is run by a known company. When in doubt, it is left out.

**Help us keep it accurate**

Did a site stop paying? Found one we missed? Comment or post with a source.

Start here: **${SITE}**
`;
