Short Note on My Approach :


To convert the static login page into a React.js application, I followed a modular and clean architecture using Vite for project setup due to its speed and simplicity. I created a functional LoginForm component using React Hooks (useState) to manage form messages and handle submission logic via the onSubmit event.

All static HTML was converted to valid JSX, and I moved the CSS into a single global stylesheet (LoginForm.css) for simplicity and responsiveness. I ensured semantic structure and accessibility while keeping the form responsive using pure CSS — without any UI libraries, as required.

This structure makes the app easy to maintain, extend, and integrate with backend authentication later if needed.