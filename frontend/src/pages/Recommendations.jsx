import { useEffect, useState } from "react"
import Navbar from "../components/Navbar"
import { getRecommendations } from "../services/api"
import { rateCourse } from "../services/api"

function Recommendations() {
  const [data, setData] = useState(null)
  // Track hovered star locally (Optional but nice to have in React, fallback logic here)
  const [hoveredStar, setHoveredStar] = useState({})

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token")
      const result = await getRecommendations(token)
      setData(result)
    }
    fetchData()
  }, [])

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Your Recommendations</h1>
          <p className="page-subtitle">Curated courses based on your skills and AI interview</p>
        </div>

        <div className="courses-grid">
          {data?.recommendations?.map((course, index) => (
            <div key={index} className="course-card">
              <div className="course-header">
                <h3>{course.course_title}</h3>
              </div>

              <div className="course-body">
                <div className="tag-list">
                  <span className="tag"><i className="fa-solid fa-book"></i> {course.subject}</span>
                  <span className="tag"><i className="fa-solid fa-layer-group"></i> {course.level}</span>
                </div>

                {course.explanation && (
                  <div className="course-desc">
                    {course.explanation}
                  </div>
                )}
              </div>

              <div className="course-footer">
                <div style={{ fontSize: "0.85rem", fontWeight: "600", color: "var(--text-secondary)" }}>
                  Rate this:
                </div>
                <div className="rating-container rating-stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      style={{
                        cursor: "pointer",
                        color: hoveredStar[index] >= star ? "#f59e0b" : "#cbd5e1"
                      }}
                      onMouseEnter={() => setHoveredStar({ ...hoveredStar, [index]: star })}
                      onMouseLeave={() => setHoveredStar({ ...hoveredStar, [index]: 0 })}
                      onClick={async () => {
                        const token = localStorage.getItem("token")
                        await rateCourse(token, course.course_id, star)
                        alert("Rating submitted!")
                      }}
                    >
                      <i className="fa-solid fa-star"></i>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default Recommendations