# Task 1: More tests

Plan:

- The reducer is a plain function, so I will call it directly with a state and an action and compare the returned state. No rendering at all.
- TaskFilters needs a render: I will pass mock callbacks, change the selects with userEvent, and check each callback is called with the right value.
- I will write the reducer tests first (one test per action type), then extract TaskFilters and test it.

# Task 2: Accessibility audit

Plan:

- Run Lighthouse (Accessibility only) on the deployed site and read the list of failed audits.
- Fix them one group at a time, starting with color contrast because it affects the most elements, then re-run Lighthouse after each group.
- Stop when the score is 90 or higher, then take a screenshot and list the fixes in the README.

# Task 3: Deploy

Plan:

- Deploy the API first (json-server on Render) to get its public URL, then deploy the front end (Vercel) with that URL in VITE_API_URL.
- Read the API address from an environment variable only, with no hard-coded localhost in the code, so the production build has no localhost URL.
- Add a rewrite so every path serves index.html, then test a deep link and a refresh in the browser.

# Task 4: Project README

Plan:

- Write the README for someone who has never seen the project: what it is, how to run the API and the app, how to run the tests, and where it is deployed.
- Put every command in a code block, then follow the README on a clean copy of the repo to check it works with nothing else.
- Take the screenshot from the running app and save it in `docs/`.
