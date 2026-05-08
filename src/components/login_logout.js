import React, { useState, useEffect } from "react";

function LoginLogout() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [storedUser, setStoredUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState("");
  const [isSignup, setIsSignup] = useState(false);

  // Load saved user
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) {
      setStoredUser(savedUser);
    }
  }, []);

  // 🆕 Signup (Create account)
  const handleSignup = () => {
    if (!username || !password) {
      setError("Please enter username and password");
      return;
    }

    const newUser = { username, password };
    localStorage.setItem("user", JSON.stringify(newUser));
    setStoredUser(newUser);
    setError("Account created! Now login.");
    setIsSignup(false);
    setUsername("");
    setPassword("");
  };

  // 🔐 Login
  const handleLogin = () => {
    if (
      storedUser &&
      username === storedUser.username &&
      password === storedUser.password
    ) {
      setIsLoggedIn(true);
      setError("");
    } else {
      setError("Invalid credentials");
    }
  };

  // 🚪 Logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
    setPassword("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>{isSignup ? "Signup" : "Login"}</h2>

      {!isLoggedIn ? (
        <div>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <br /><br />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <br /><br />

          {isSignup ? (
            <button onClick={handleSignup}>Create Account</button>
          ) : (
            <button onClick={handleLogin}>Login</button>
          )}

          <br /><br />

          <button onClick={() => setIsSignup(!isSignup)}>
            {isSignup ? "Go to Login" : "Create Account"}
          </button>

          {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
      ) : (
        <div>
          <h3>Welcome {username}!</h3>
          <p>You are logged in.</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </div>
  );
}

export default LoginLogout;