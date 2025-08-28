import React, { useState } from "react";
import logo from "../../assets/logo.png";
import "./Login.css";

const Login = () => {
  const [signState, setSignState] = useState("Sign in");

  return (
    <div className="Login">
      <img src={logo} alt="" className="logo-login" />
      <div className="login-form">
        <h1>{signState}</h1>
        <form>
          {signState === "Sign UP" ?
            <input type="text" placeholder="Your Name" /> : <></>}
          <input type="email" placeholder="Your Email" />
          <input type="password" placeholder="Your Password" />
          <button>{signState}</button>
          <div className="form-help">
            <div className="remember">
              <input type="checkbox" />
              <label htmlFor="">Remember Me</label>
            </div>
            <p>Need Help</p>
          </div>
        </form>
        <div className="form-switch">
          {signState === "Sign in" ? (
            <p>
              New TO Netflix?{" "}
              <span
                onClick={() => {
                  setSignState("Sign UP");
                }}
              >
                Sign UP Now
              </span>
            </p>
          ) : (
            <p>
              Already have account?{" "}
              <span
                onClick={() => {
                  setSignState("Sign in");
                }}
              >
                Sign In
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
