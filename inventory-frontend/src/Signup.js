import React, { useState } from "react";
import "./Signup.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { signupUser } from "./services/UserService";

function Signup() {

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [fullname, setFullName] = useState("");
  const [pass, setPass] = useState("");
  const [cpass, setcPass] = useState("");
  const [passError, SetPassError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passSuccess, setPassSuccess] = useState("");
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    if (value && !value.endsWith("@gmail.com")) {
      setEmailError("Error in Email");
    }
    else {
      setEmailError("");
    }
  }
  const handlePassChange = (e) => {
    setPass(e.target.value);
  };
  const handlecPassChange = (e) => {
    setcPass(e.target.value);
  };
  const handleFullName = (e) => {
    setFullName(e.target.value);
  };
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.endsWith("@gmail.com")) {
      setEmailError("Please enter a valid Email");
    }
    else {
      setEmailError("");
    }

    const number = /[0-9]/;
    const letter = /[A-Za-z]/;
    const specialChar = /[!@#$%^&*(),.?":{}|<>]/;

    if (!number.test(pass) || !letter.test(pass) || !specialChar.test(pass) || pass.length < 8) {
      SetPassError("Password must contain letter,number,special character length greater than 8");
      return;
    }
    else if (pass !== cpass) {
      SetPassError("Password do not match");
    }
    else {
      SetPassError("");
    }

    const userData = {
      email: email,
      password: pass,
      fullname: fullname
    };

    try {
      const response = await signupUser(userData);
      setPassSuccess("Signup Successful");
      console.log("Server response:", response.data);
    } catch (error) {
      alert("Signup failed. Server error.");
      console.error(error);
    }
  };

  return (
    <div className="signup-container">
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
        <h2>Set Up Your Account</h2>

        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Full Name" value={fullname} onChange={handleFullName} required />
          <input type="email" placeholder="Email" value={email} onChange={handleEmailChange} required />
          {emailError && <small className="error-text">{emailError}</small>}
          
          <div className="password-container">
            <input type={showPassword ? "text" : "password"} placeholder="Password" value={pass} onChange={handlePassChange} />
            <span className="eye-icon" onClick={togglePasswordVisibility}>
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <div className="cpassword-container">
            <input type={showPassword ? "text" : "password"} placeholder="Confirm Password" value={cpass} onChange={handlecPassChange} />
            <span className="eye-icon" onClick={togglePasswordVisibility}>
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {passError && <small className="error-text">{passError}</small>}
          <button type="submit">Sign Up</button>
          {passSuccess && <small className="error-text2">{passSuccess}</small>}
        </form>

        <p className="login-link">
          Already have an account? <a href="/Login">Login</a>
        </p>
      </div>
    </div>
  );
}

export default Signup;
