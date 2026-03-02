import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { signupUser } from "../services/api"

function Signup() {
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleSignup = async () => {
    const data = await signupUser({
      full_name: fullName,
      email,
      password
    })

    if (data.user_id) {
      alert("Account created successfully!")
      navigate("/")
    } else {
      alert("Signup failed")
    }
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-left animate-fade-in">
        <h1>Start Your Learning Journey</h1>
        <p>Join our AI-powered platform today and get courses curated precisely for your unique goals and skill level.</p>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <h2>Create Account</h2>
          <p className="subtitle">Fill in your details to get started</p>

          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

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

          <button className="primary-btn" onClick={handleSignup}>
            Signup <i className="fa-solid fa-user-plus"></i>
          </button>

          <div className="auth-link">
            Already have an account? <span onClick={() => navigate("/")}>Sign in here</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signup