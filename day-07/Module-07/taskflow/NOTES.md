# Task 1: More tests

Plan:
- The reducer is a plain function, so I will call it directly with a state and an action and compare the returned state. No rendering at all.
- TaskFilters needs a render: I will pass mock callbacks, change the selects with userEvent, and check each callback is called with the right value.
- I will write the reducer tests first (one test per action type), then extract TaskFilters and test it. 