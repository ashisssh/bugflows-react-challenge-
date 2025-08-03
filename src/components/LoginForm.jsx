import { useState } from "react";
import "./LoginForm.css"; 

const LoginForm = () => {
  const [loginMessage, setLoginMessage] = useState("Enter your credentials");

  const handleOnSubmit = (e) => {
    e.preventDefault();
    setLoginMessage("Login successful!");
    alert("Logged in!");
  };

  return (
    <div className="login-container">
      <h2>Login to Bugflows</h2>
      <p>{loginMessage}</p>
      <form onSubmit={handleOnSubmit}>
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default LoginForm;
