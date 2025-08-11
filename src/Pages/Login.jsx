import React, { useState } from "react";
import "./css/Login.css";

const Login = () => {
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleClosePopup = () => {
    setShowLoginPopup(false);
  };

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
  };

  const handleLoginFormSubmit = (event) => {
    event.preventDefault();
    // Add your login logic here
    console.log("Email:", email);
    console.log("Password:", password);
    // Reset form fields
    setEmail("");
    setPassword("");
  };

  const handleLoginButtonClick = () => {
    setShowLoginPopup(true);
  };

  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <h1>Sign Up</h1>
        <div className="loginsignup-fields">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Email Address" />
          <input type="password" placeholder="Password" />
        </div>
        <button onClick={handleLoginButtonClick}>Login</button>
        <p className="loginsignup-login">
          Already have an account?{" "}
          <span>Login here</span>
        </p>
        <div className="loginsign-agree">
          <input type="checkbox" name="" id="" />
          <p>
            {" "}
            By continuing, I agree to the terms of use & privacy
          </p>
        </div>
      </div>
      {showLoginPopup && (
        <div className="login-popup">
          <div className="login-popup-content">
            <span className="close-popup" onClick={handleClosePopup}>
              &times;
            </span>
            <h2>Login</h2>
            <form onSubmit={handleLoginFormSubmit}>
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={handleEmailChange}
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={handlePasswordChange}
              />
              <button type="submit">Login</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;

