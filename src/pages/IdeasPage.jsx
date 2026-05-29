import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import ReactMarkdown from 'react-markdown'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Groq from 'groq-sdk'

const callAI = async (prompt) => {
  const groq = new Groq({
    apiKey: import.meta.env.VITE_GROQ_API_KEY,
    dangerouslyAllowBrowser: true,
  })
  const res = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [{ role: 'user', content: prompt }],
  })
  return res.choices[0].message.content
}

export default function IdeasPage() {

  const location = useLocation()
  const navigate = useNavigate()
  const userData = location.state

  const [loading, setLoading] = useState(true)
  const [ideas, setIdeas] = useState([])
  const [selectedPlan, setSelectedPlan] = useState('')
  const [selectedIdea, setSelectedIdea] = useState(null)
  const [planLoading, setPlanLoading] = useState(false)
  const [moreLoading, setMoreLoading] = useState(false)
  const [savedTitles, setSavedTitles] = useState([])

  // Ask AI chat state
  const [chatMessages, setChatMessages] = useState([])
  const [chatInput, setChatInput] = useState('')
  const [chatLoading, setChatLoading] = useState(false)
  const [showChat, setShowChat] = useState(false)

  useEffect(() => {
    generateIdeas()
    const saved = JSON.parse(localStorage.getItem('savedProjects')) || []
    setSavedTitles(saved.map((p) => p.title))
  }, [])

  const generateIdeas = async (append = false) => {
    if (append) setMoreLoading(true)

    try {
      const prompt = `You are an elite hackathon mentor and startup strategist.

Generate 4 modern hackathon project ideas.

Rules:
- No generic AI projects
- No chatbots
- No classifiers
- Ideas must feel like startup products
- Buildable within 24 hours
- Useful for real users
- Modern UI-first concepts

User Interest: ${userData?.interest}
Skill Level: ${userData?.level}

Return ONLY valid JSON. No markdown. No explanation. No code block. Just raw JSON array.

[
  {
    "title": "Project name",
    "pitch": "One-line pitch",
    "problem": "Problem solved",
    "features": ["Feature 1", "Feature 2", "Feature 3"],
    "winningFeature": "Unique feature",
    "techStack": ["React", "Node.js"],
    "uiStyle": "Modern glassmorphism dashboard",
    "difficulty": "Medium",
    "innovationScore": "9/10",
    "winningPotential": "92%",
    "judgeAppeal": "Why judges will love it"
  }
]`

      const text = await callAI(prompt)
      const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim()
      const parsed = JSON.parse(cleaned)

      if (append) {
        setIdeas((prev) => [...prev, ...parsed])
      } else {
        setIdeas(parsed)
      }

    } catch (error) {
      console.log(error)
      setIdeas([])
    } finally {
      setLoading(false)
      setMoreLoading(false)
    }
  }

  const generateFullPlan = async (idea) => {
    setSelectedPlan('')
    setSelectedIdea(idea)
    setChatMessages([])
    setShowChat(false)
    setPlanLoading(true)

    try {
      const prompt = `You are a senior startup architect, UI strategist, and hackathon mentor.

Create a BEAUTIFULLY FORMATTED markdown execution plan for this project.

Project: ${idea.title}
Pitch: ${idea.pitch}
Problem: ${idea.problem}
Features: ${idea.features.join(', ')}

IMPORTANT FORMATTING RULES:
- Use proper markdown headings (#, ##, ###)
- Use **bold** formatting for important terms
- Use bullet points and numbered lists
- Make the output visually beautiful in markdown
- Keep sections clean and professional
- DO NOT return plain text
- DO NOT return JSON
- DO NOT use emojis

Generate these sections:

# Project Overview
## Problem Statement
## Core Features
## Recommended Tech Stack
## Recommended Folder Structure
## Frontend Pages
## Backend APIs
## Database Schema
## Step-by-Step Build Timeline
## Deployment Guide
## Best UI Design Approach
## Extra Winning Features
## Future Scope
## Demo Presentation Tips

Make it look like a premium startup execution document.`

      const text = await callAI(prompt)
      setSelectedPlan(text)

    } catch (error) {
      console.log(error)
    } finally {
      setPlanLoading(false)
    }
  }

  const handleSave = (idea) => {
    const existing = JSON.parse(localStorage.getItem('savedProjects')) || []
    const alreadyExists = existing.some((p) => p.title === idea.title)
    if (alreadyExists) {
      alert('Project already saved')
      return
    }
    const updated = [...existing, idea]
    localStorage.setItem('savedProjects', JSON.stringify(updated))
    setSavedTitles(updated.map((p) => p.title))
    alert('Project saved successfully')
  }

  const downloadPDF = async () => {
    const element = document.getElementById('plan-content')
    const canvas = await html2canvas(element, { scale: 2 })
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF('p', 'mm', 'a4')
    const width = pdf.internal.pageSize.getWidth()
    const height = (canvas.height * width) / canvas.width
    pdf.addImage(imgData, 'PNG', 0, 0, width, height)
    pdf.save(`${selectedIdea?.title || 'execution'}-plan.pdf`)
  }

  const sendChatMessage = async () => {
    if (!chatInput.trim()) return

    const userMsg = { role: 'user', text: chatInput }
    setChatMessages((prev) => [...prev, userMsg])
    setChatInput('')
    setChatLoading(true)

    try {
      const prompt = `You are an expert hackathon mentor. The user is asking about this project:

Project: ${selectedIdea?.title}
Pitch: ${selectedIdea?.pitch}
Problem: ${selectedIdea?.problem}
Features: ${selectedIdea?.features?.join(', ')}
Tech Stack: ${selectedIdea?.techStack?.join(', ')}

User question: ${chatInput}

Give a helpful, concise, practical answer. Keep it under 150 words. Be direct and actionable.`

      const text = await callAI(prompt)
      setChatMessages((prev) => [...prev, { role: 'ai', text }])
    } catch (error) {
      setChatMessages((prev) => [...prev, { role: 'ai', text: 'Sorry, could not get a response. Please try again.' }])
    } finally {
      setChatLoading(false)
    }
  }

  const handleChatKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendChatMessage()
    }
  }

  const closeModal = () => {
    setSelectedPlan('')
    setSelectedIdea(null)
    setChatMessages([])
    setShowChat(false)
  }

  return (
    <>
      <div className="min-h-screen bg-pink-50 px-4 py-6 md:p-8">
        <div className="max-w-6xl mx-auto">

          {/* Navbar */}
          <nav className="bg-white border border-pink-100 rounded-2xl px-4 md:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4 mb-8 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl text-pink-800">CodeSpark</span>
              <span className="font-serif text-2xl text-pink-500">AI</span>
            </div>
            <div className="flex items-center gap-6">
              <button onClick={() => navigate('/dashboard')} className="text-sm text-pink-400 hover:text-pink-600 transition">
                Dashboard
              </button>
              <button onClick={() => navigate('/projects')} className="text-sm text-pink-400 hover:text-pink-600 transition">
                My Projects
              </button>
              <button
                onClick={() => navigate('/assistant')}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-pink-700 text-white text-sm hover:opacity-90 transition"
              >
                AI Assistant
              </button>
            </div>
          </nav>

          {/* Heading */}
          <div className="mb-10">
            <p className="uppercase tracking-[0.3em] text-xs text-pink-400 mb-3">AI Generated Results</p>
            <h1 className="font-serif text-3xl md:text-5xl text-pink-800 mb-4">Your Winning Ideas</h1>
            <p className="text-pink-500 max-w-2xl leading-7">
              AI-curated startup-grade hackathon concepts tailored to your interests and skill level.
            </p>
          </div>

          {/* Loading */}
          {loading ? (
            <div className="bg-white border border-pink-100 rounded-3xl p-16 shadow-sm flex flex-col items-center justify-center">
              <div className="w-14 h-14 border-4 border-pink-200 border-t-pink-600 rounded-full animate-spin mb-6"></div>
              <p className="text-pink-600 text-lg">Generating powerful hackathon ideas...</p>
            </div>

          ) : ideas.length === 0 ? (
            <div className="bg-white border border-pink-100 rounded-3xl p-16 shadow-sm flex flex-col items-center justify-center">
              <p className="text-pink-400 text-lg mb-2">Could not generate ideas.</p>
              <p className="text-pink-300 text-sm mb-6">Check your VITE_GROQ_API_KEY in the .env file.</p>
              <button
                onClick={() => { setLoading(true); generateIdeas() }}
                className="px-6 py-3 bg-gradient-to-r from-pink-500 to-pink-700 text-white rounded-xl text-sm hover:opacity-90 transition"
              >
                Try Again
              </button>
            </div>

          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ideas.map((idea, index) => (
                <div
                  key={index}
                  className="bg-white border border-pink-100 rounded-3xl p-5 md:p-7 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-start justify-between mb-5">
                    <div className="flex-1 pr-3">
                      <h2 className="font-serif text-2xl text-pink-800 mb-2">{idea.title}</h2>
                      <p className="text-pink-500 text-sm leading-7">{idea.pitch}</p>
                    </div>
                    <div className="bg-pink-100 text-pink-700 text-sm px-3 py-1 rounded-full whitespace-nowrap">
                      {idea.winningPotential}
                    </div>
                  </div>

                  <div className="mb-5">
                    <p className="text-xs uppercase tracking-wider text-pink-400 mb-2">Problem Statement</p>
                    <p className="text-sm text-pink-700 leading-7">{idea.problem}</p>
                  </div>

                  <div className="mb-5">
                    <p className="text-xs uppercase tracking-wider text-pink-400 mb-3">Core Features</p>
                    <div className="space-y-2">
                      {idea.features?.map((feature, i) => (
                        <div key={i} className="bg-pink-50 rounded-xl px-4 py-3 text-sm text-pink-700">{feature}</div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-5">
                    <p className="text-xs uppercase tracking-wider text-pink-400 mb-3">Tech Stack</p>
                    <div className="flex flex-wrap gap-2">
                      {idea.techStack?.map((tech, i) => (
                        <span key={i} className="px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-xs">{tech}</span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <p className="text-xs uppercase tracking-wider text-pink-400 mb-2">Why Judges Will Like It</p>
                    <p className="text-sm text-pink-700 leading-7">{idea.judgeAppeal}</p>
                  </div>

                  <div className="flex items-center justify-between pt-5 border-t border-pink-100">
                    <div>
                      <p className="text-xs text-pink-400 mb-1">Innovation Score</p>
                      <p className="text-sm font-medium text-pink-700">{idea.innovationScore}</p>
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleSave(idea)}
                        disabled={savedTitles.includes(idea.title)}
                        className={`px-4 py-2.5 border rounded-xl text-sm transition ${
                          savedTitles.includes(idea.title)
                            ? 'border-pink-100 text-pink-300 bg-pink-50 cursor-not-allowed'
                            : 'border-pink-200 text-pink-700 hover:bg-pink-50'
                        }`}
                      >
                        {savedTitles.includes(idea.title) ? 'Saved' : 'Save Project'}
                      </button>
                      <button
                        onClick={() => generateFullPlan(idea)}
                        className="px-4 py-2.5 bg-gradient-to-r from-pink-500 to-pink-700 text-white rounded-xl text-sm hover:opacity-90 transition"
                      >
                        View Full Plan
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && ideas.length > 0 && (
            <div className="flex justify-center mt-10 mb-6">
              <button
                onClick={() => generateIdeas(true)}
                disabled={moreLoading}
                className="px-8 py-3 rounded-2xl bg-white border border-pink-200 text-pink-700 hover:bg-pink-50 transition shadow-sm"
              >
                {moreLoading ? 'Generating More Ideas...' : 'Load More Ideas'}
              </button>
            </div>
          )}

        </div>
      </div>

      {/* Full Plan Modal */}
      {(selectedPlan || planLoading) && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 md:p-6">
          <div className="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-3xl p-5 md:p-8 relative">

            {/* Close */}
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 text-pink-400 hover:text-pink-700 text-2xl font-light"
            >
              x
            </button>

            <h2 className="font-serif text-2xl md:text-3xl text-pink-800 mb-2">
              Complete Execution Plan
            </h2>
            {selectedIdea && (
              <p className="text-sm text-pink-400 mb-8">{selectedIdea.title}</p>
            )}

            {/* Plan content */}
            {planLoading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="w-12 h-12 border-4 border-pink-200 border-t-pink-600 rounded-full animate-spin mb-5"></div>
                <p className="text-pink-500">Building detailed execution plan...</p>
              </div>
            ) : (
              <>
                <div className="prose max-w-none" id="plan-content">
                  <ReactMarkdown
                    components={{
                      h1: ({ node, ...props }) => (
                        <h1 className="font-serif text-3xl text-pink-800 mt-10 mb-5 pb-2 border-b border-pink-100" {...props} />
                      ),
                      h2: ({ node, ...props }) => (
                        <h2 className="font-serif text-2xl text-pink-700 mt-8 mb-4 pb-2 border-b border-pink-100" {...props} />
                      ),
                      h3: ({ node, ...props }) => (
                        <h3 className="font-serif text-xl text-pink-600 mt-6 mb-3" {...props} />
                      ),
                      p: ({ node, ...props }) => (
                        <p className="text-pink-700 leading-8 mb-4 text-sm" {...props} />
                      ),
                      ul: ({ node, ...props }) => (
                        <ul className="list-disc list-inside mb-4 space-y-1" {...props} />
                      ),
                      ol: ({ node, ...props }) => (
                        <ol className="list-decimal list-inside mb-4 space-y-1" {...props} />
                      ),
                      li: ({ node, ...props }) => (
                        <li className="text-pink-700 text-sm leading-7 ml-2" {...props} />
                      ),
                      strong: ({ node, ...props }) => (
                        <strong className="text-pink-900 font-semibold" {...props} />
                      ),
                      code: ({ inline, ...props }) =>
                        inline ? (
                          <code className="bg-pink-100 text-pink-700 px-2 py-0.5 rounded text-xs" {...props} />
                        ) : (
                          <code className="block bg-pink-50 border border-pink-100 rounded-2xl p-5 text-pink-800 text-xs overflow-x-auto my-5" {...props} />
                        ),
                    }}
                  >
                    {selectedPlan}
                  </ReactMarkdown>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 pt-6 border-t border-pink-100 flex flex-wrap gap-3 justify-end">
                  <button
                    onClick={() => setShowChat(!showChat)}
                    className="px-6 py-3 border border-pink-200 text-pink-700 rounded-xl text-sm hover:bg-pink-50 transition"
                  >
                    {showChat ? 'Hide AI Chat' : 'Ask AI About This Idea'}
                  </button>
                  <button
                    onClick={downloadPDF}
                    className="px-6 py-3 bg-gradient-to-r from-pink-500 to-pink-700 text-white rounded-xl text-sm hover:opacity-90 transition"
                  >
                    Download Plan as PDF
                  </button>
                </div>

                {/* Inline AI Chat */}
                {showChat && (
                  <div className="mt-6 border border-pink-100 rounded-2xl overflow-hidden">
                    <div className="bg-pink-50 px-5 py-3 border-b border-pink-100">
                      <p className="text-sm font-medium text-pink-700">Ask AI about this idea</p>
                      <p className="text-xs text-pink-400">Ask anything — tech, features, demo tips, architecture</p>
                    </div>

                    {/* Messages */}
                    <div className="p-4 space-y-3 max-h-64 overflow-y-auto">
                      {chatMessages.length === 0 && (
                        <p className="text-xs text-pink-300 text-center py-4">
                          Ask a question to get started...
                        </p>
                      )}
                      {chatMessages.map((msg, i) => (
                        <div
                          key={i}
                          className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-xs md:max-w-sm px-4 py-3 rounded-2xl text-sm leading-6 ${
                              msg.role === 'user'
                                ? 'bg-gradient-to-r from-pink-500 to-pink-700 text-white rounded-br-sm'
                                : 'bg-pink-50 border border-pink-100 text-pink-700 rounded-bl-sm'
                            }`}
                          >
                            {msg.text}
                          </div>
                        </div>
                      ))}
                      {chatLoading && (
                        <div className="flex justify-start">
                          <div className="bg-pink-50 border border-pink-100 px-4 py-3 rounded-2xl rounded-bl-sm">
                            <div className="flex gap-1 items-center">
                              <div className="w-2 h-2 rounded-full bg-pink-300 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                              <div className="w-2 h-2 rounded-full bg-pink-300 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                              <div className="w-2 h-2 rounded-full bg-pink-300 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Input */}
                    <div className="border-t border-pink-100 p-3 flex gap-2">
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyDown={handleChatKeyDown}
                        placeholder="e.g. What database should I use for this?"
                        className="flex-1 px-4 py-2.5 border border-pink-200 rounded-xl text-sm text-pink-800 bg-pink-50 focus:outline-none focus:border-pink-400 placeholder-pink-200"
                      />
                      <button
                        onClick={sendChatMessage}
                        disabled={chatLoading || !chatInput.trim()}
                        className="px-5 py-2.5 bg-gradient-to-r from-pink-500 to-pink-700 text-white rounded-xl text-sm hover:opacity-90 transition disabled:opacity-50"
                      >
                        Send
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}