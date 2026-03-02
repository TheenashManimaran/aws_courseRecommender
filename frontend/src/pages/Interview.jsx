import { useEffect, useState, useRef } from "react"
import Navbar from "../components/Navbar"
import { getInterviewQuestions, submitInterview } from "../services/api"
import { useNavigate } from "react-router-dom"

function Interview() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    const fetchQuestions = async () => {
      const token = localStorage.getItem("token")
      const data = await getInterviewQuestions(token)

      if (data.questions) {
        setMessages([{ type: "ai", text: data.questions }])
      }

      setLoading(false)
    }

    fetchQuestions()
  }, [])

  const handleSend = async () => {
    if (!input.trim()) return

    const updatedMessages = [
      ...messages,
      { type: "user", text: input }
    ]

    setMessages(updatedMessages)
    setInput("")
    setLoading(true)

    const token = localStorage.getItem("token")

    await submitInterview(token, input)

    setMessages([
      ...updatedMessages,
      { type: "ai", text: "Preferences saved! Redirecting to recommendations..." }
    ])
    setLoading(false)

    setTimeout(() => {
      navigate("/recommendations")
    }, 2000)
  }

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="chat-wrapper animate-fade-in">
          <div className="chat-header">
            <div className="chat-header-icon">
              <i className="fa-solid fa-robot"></i>
            </div>
            <div className="chat-header-info">
              <h3>AI Career Assistant</h3>
              <p>Online</p>
            </div>
          </div>

          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`message ${msg.type}`}
              >
                {msg.text}
              </div>
            ))}
            {loading && (
              <div className="message ai" style={{ opacity: 0.7 }}>
                <i className="fa-solid fa-circle-notch fa-spin"></i> Typing...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-input-area">
            <div className="input-wrapper">
              <input
                type="text"
                placeholder="Type your answer here..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSend()
                }}
                disabled={loading}
              />
              <button className="send-btn" onClick={handleSend} disabled={loading}>
                <i className="fa-solid fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Interview