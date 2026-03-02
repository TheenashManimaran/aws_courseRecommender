import Navbar from "../components/Navbar"
import { useNavigate } from "react-router-dom"

function Dashboard() {
  const navigate = useNavigate()

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Your Dashboard</h1>
          <p className="page-subtitle">Navigate your AI-powered learning experience</p>
        </div>

        <div className="dashboard-layout">
          <div className="card">
            <div className="card-icon">
              <i className="fa-solid fa-wand-magic-sparkles"></i>
            </div>
            <h3>Get AI Recommendations</h3>
            <p>Discover hand-picked courses tailored specifically to your goals, current level, and industry needs.</p>
            <button className="primary-btn" onClick={() => navigate("/recommendations")}>
              View Recommendations <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>

          <div className="card">
            <div className="card-icon">
              <i className="fa-solid fa-comments"></i>
            </div>
            <h3>Refine Your Profile</h3>
            <p>Take an interactive AI interview so we can better understand your skill gaps and refine future course suggestions.</p>
            <button className="primary-btn" onClick={() => navigate("/interview")}>
              Take AI Interview <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Dashboard