import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { loginUser } from "../services/api"

function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleLogin = async () => {
    const data = await loginUser(email, password)

    if (data.access_token) {
      localStorage.setItem("token", data.access_token)
      navigate("/dashboard")
    } else {
      alert("Invalid credentials")
    }
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-left animate-fade-in">
        <h1>Welcome Back</h1>
        <p>Log in to discover personalized learning paths, AI-driven course recommendations, and advance your career goals.</p>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <h2>Login</h2>
          <p className="subtitle">Enter your credentials to access your account</p>

          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="primary-btn" onClick={handleLogin}>
            Sign In <i className="fa-solid fa-arrow-right"></i>
          </button>

          <div className="auth-link">
            Don't have an account? <span onClick={() => navigate("/signup")}>Sign up here</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
