import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const SignUpPage = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleSignBtn = async () => {
    if (!username.trim() || !email.trim() || !password) {
      alert("Please fill all fields.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: username.trim(),
          email: email.trim(),
          password,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Account created successfully.");
        navigate("/home");
      } else {
        alert(data.error || "Signup failed");
      }
    } catch (err) {
      console.error(err);
      alert("Network error");
    }
  };

  return (
    <div className="signup-container">
      <h1>Sign Up</h1>
      <label htmlFor="Name">Username:</label>
      <input
        type="text"
        value={username}
        placeholder="Enter your name..."
        onChange={(e) => setUsername(e.target.value)}
      />
      <br />
      <label htmlFor="Email">Email:</label>
      <input
        type="email"
        value={email}
        placeholder="Enter your email..."
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <label htmlFor="Password">Create password:</label>
      <input
        type="password"
        value={password}
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <input
        type="password"
        value={confirmPassword}
        placeholder="Confirm password"
        onChange={(e) => setConfirmPassword(e.target.value)}
      />
      <button onClick={handleSignBtn}>Sign Up</button>
      <p>
        Already have an account? <Link to="/loginPage">Login</Link>
      </p>
    </div>
  );
};

export default SignUpPage;
