
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "./Login.css";


function Login() {

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [pass, setPass] = useState("");
  const [showPassword, setShowPassword]= useState(false);
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    if (value && !value.endsWith("@gmail.com")) {
      setEmailError("Error in Email");
    }
    else {
      setEmailError("");
    }
  };
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.endsWith("@gmail.com")) {
      setEmailError("Please enter a valid Email");
    }
    else {
      setEmailError("");
    }
    const userData = {
      email: email,
      password: pass,
    }
    try {
      const response = await fetch("http://localhost:8080/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(userData),
      });

      const token = await response.text();

      if(token === "Invalid"){
        setEmailError("Email or Password is wrong");
      }else{
        localStorage.setItem("token",token);
        localStorage.setItem("email",email);

        navigate("/HomePage");
      }

    } catch (error) {
      console.log("Error:", error);
    }
  };

  return (
    <div className="Login-container">
      <header className="mainheader">
        <div className="app-header">
          <img src={require("./imgss/Inventory img.png")} alt="logo" className="logo-img" />
        </div>
        <div className="app-header2">
          <h2 className="logo">Ezio's</h2><h2 className="logo2">Inventory</h2>
        </div>
      </header>
      <div className="left-section">
        <h1 id="head">Your Inventory</h1> <h1>Organized And</h1> <h1>Optimized</h1> <p>keep track of all your products can add new items, check what's in stock, handle customer orders, and keep things organized</p>
      </div>

      <div className="right-section">
        <h2>Log in to Your Account</h2>

        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="Email" value={email} onChange={handleEmailChange} required />
          <div className="cpassword-container">
            <input type={showPassword ? "text" : "password"} placeholder="Password" value={pass} onChange={(e) => setPass(e.target.value)} required />
            <span className="eye-icon" onClick={togglePasswordVisibility}>
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
          {emailError && <small className="error-text">{emailError}</small>}
          <button type="submit">Log In</button>
        </form>

        <p className="Signup-link">
          Create New Account <a href="/Signup">Sign Up</a>
        </p>
      </div>
    </div>
  );
}

export default Login;