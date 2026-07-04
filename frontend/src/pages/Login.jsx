import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  
const navigate =
  useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  return (
    <div className="auth-container">

      <div className="auth-box">

        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        <button>
          Login
        </button>

<p className="auth-link">
  Don't have an account?{" "}

  <span
    onClick={() =>
      navigate(
        "/register"
      )
    }
  >
    Register
    
  </span>

</p>
      </div>

    </div>
    
  );
}


export default Login;