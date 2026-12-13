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

### Task 3 — Deployment Plan

I will deploy the React frontend to Vercel and host the Node.js API separately on Render.

I will use environment variables to configure the API URL for production instead of hardcoding localhost URLs.

I will also configure routing fallback so that refreshing deep links like `/dashboard` works correctly.