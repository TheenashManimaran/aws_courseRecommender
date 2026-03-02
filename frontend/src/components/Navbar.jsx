import { useNavigate } from "react-router-dom"

function Navbar() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("token")
    navigate("/")
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => navigate("/dashboard")}>
        <i className="fa-solid fa-graduation-cap"></i>
        <h2>Course AI</h2>
      </div>
      <button className="danger-btn" onClick={handleLogout}>
        <i className="fa-solid fa-arrow-right-from-bracket"></i> Logout
      </button>
    </nav>
  )
}

export default Navbar
