 1. Why shouldn't you put an API key in a VITE_ variable?

Because Vite puts every VITE_ variable that the code uses into the JavaScript bundle at build time. The bundle is downloaded by the browser, so anyone can open DevTools and read the key. Secret keys should stay on the server, and the front end should call the server, which then uses the key.

2. Why do tests use roles and labels instead of class names?

Because roles and labels are how real users, including screen reader users, find elements on the page. Class names are only for styling and can change without changing how the app works, which would break the tests for no reason. Using roles and labels also helps us notice accessibility problems.

3. What did you learn in this course that you'll use in your next project?

I will write tests for the important logic, like reducers and helper functions. I will check accessibility with Lighthouse, especially color contrast and keyboard use. I will also keep the API address in environment variables, and deploy early so I can find production problems before the end. 