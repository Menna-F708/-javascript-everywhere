 ### 1. What happens to an effect without a cleanup in StrictMode?

In StrictMode (development), React runs the effect twice to help detect bugs. Without a cleanup function, previous side effects may not be removed, which can cause duplicate event listeners or subscriptions.

### 2. Why does `useState(readJson(...))` read storage on every render?

Because JavaScript executes `readJson()` before passing its result to `useState`. So, it runs on every render, even though React only uses the initial value once.

**Solution:**
```jsx
const [data, setData] = useState(() => readJson());
```

### 3. When is `useMemo` not worth it?

When the calculation is simple and doesn't affect performance. Using `useMemo` everywhere can add unnecessary complexity.

It's better to use it only when we have expensive calculations or need to avoid unnecessary re-renders.