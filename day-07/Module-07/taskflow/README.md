 ## Lighthouse audit

I ran Lighthouse on the deployed site (Chrome DevTools → Lighthouse, Mobile).

| Category | Before | After |
|---|---|---|
| Performance | __ | __ |
| Accessibility | __ | __ |
| Best Practices | __ | __ |
| SEO | __ | __ |

![Lighthouse final score](docs/lighthouse-accessibility.png)

### Accessibility fixes

- **Color contrast:** darkened the soft gray text (`--ink-soft`) and the primary purple (`--primary`) so text reaches at least a 4.5:1 ratio. The avatar and primary buttons use the new purple.
- **Status colors:** darker text for the To Do / In Progress / Done buttons, form choices and the details page.
- **Badges and warnings:** darker colors for priority badges, delete and log out buttons, late due dates, error messages and the character counter.
- **No due date text:** removed the `opacity` that was making the text too light.
- **Search input:** added an accessible name with `aria-label`.
- **Small targets:** made the close button of the undo dialog bigger.
- **Keyboard focus:** added a visible focus outline for links.

### Performance and SEO fixes

- **Fonts:** replaced the Google Fonts `@import` with the self-hosted `@fontsource/plus-jakarta-sans`. This removes a render-blocking request and a third-party origin.
- **Code splitting:** the details, login and profile pages load with `React.lazy`, so the first bundle is smaller.
- **Animations:** the progress bar no longer animates `width` and the skeleton shimmer uses `transform`, so no animation runs on the main thread.
- **SEO:** added a `<meta name="description">` and a valid `public/robots.txt`.