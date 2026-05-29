import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {

  const [form, setForm] = useState({
    interest: '',
    level: '',
  })

  const navigate = useNavigate()

  const interests = [
    'AI & Machine Learning',
    'Healthcare',
    'Education',
    'Gaming',
    'Finance',
    'Environment',
    'Social Impact',
    'Productivity',
  ]

  const levels = [
    'Beginner',
    'Intermediate',
    'Advanced',
  ]

  const handleGenerate = () => {

    if (!form.interest || !form.level) return

    navigate('/ideas', {
      state: form,
    })

  }

  return (

    <div className="min-h-screen bg-pink-50">

      {/* Navbar */}

      <nav className="bg-white border-b border-pink-100 px-5 md:px-8 py-5 flex items-center justify-between">

        <div className="flex items-center gap-2">

          <span className="font-serif text-3xl md:text-4xl font-semibold text-pink-800">
            HackPilot
          </span>

          <span className="font-serif text-3xl md:text-4xl font-semibold text-pink-500">
            AI
          </span>

        </div>

        <div className="flex items-center gap-4 md:gap-6">

          <span className="text-sm md:text-base text-pink-400">
            Dashboard
          </span>

          <span className="text-sm md:text-base text-pink-300 cursor-pointer hover:text-pink-500">
            My Projects
          </span>

          <div className="w-9 h-9 rounded-full bg-pink-200 flex items-center justify-center text-pink-700 text-sm font-medium">
            You
          </div>

        </div>

      </nav>

      {/* Hero */}

      <div className="text-center pt-16 md:pt-20 pb-12 px-4">

        <p className="text-sm tracking-[0.25em] text-pink-400 uppercase mb-4">

          Your Hackathon Co-Pilot

        </p>

        <h1 className="font-serif text-5xl md:text-6xl font-semibold text-pink-900 mb-6 leading-tight">

          What will you build today?

        </h1>

        <p className="text-lg md:text-xl text-pink-500 max-w-3xl mx-auto leading-8">

          Tell us your interest and skill level. We will generate
          tailored hackathon ideas with full build plans,
          tech stacks, and winner scores.

        </p>

      </div>

      {/* Main Card */}

      <div className="max-w-4xl mx-auto px-4 pb-20">

        <div className="bg-white rounded-3xl border border-pink-100 shadow-sm p-8 md:p-14">

          {/* Interest */}

          <div className="mb-10">

            <label className="block text-sm font-semibold text-pink-600 uppercase tracking-wider mb-5">

              Choose your interest area

            </label>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">

              {interests.map((item) => (

                <button
                  key={item}
                  onClick={() =>
                    setForm({
                      ...form,
                      interest: item,
                    })
                  }
                  className={`py-4 px-4 rounded-2xl text-sm font-medium border transition-all ${
                    form.interest === item
                      ? 'bg-pink-500 text-white border-pink-500'
                      : 'bg-white text-pink-600 border-pink-200 hover:border-pink-400 hover:bg-pink-50'
                  }`}
                >

                  {item}

                </button>

              ))}

            </div>

          </div>

          {/* Skill Level */}

          <div className="mb-10">

            <label className="block text-sm font-semibold text-pink-600 uppercase tracking-wider mb-5">

              Your skill level

            </label>

            <div className="grid grid-cols-3 gap-4">

              {levels.map((lvl) => (

                <button
                  key={lvl}
                  onClick={() =>
                    setForm({
                      ...form,
                      level: lvl,
                    })
                  }
                  className={`py-4 rounded-2xl text-base font-medium border transition-all ${
                    form.level === lvl
                      ? 'bg-pink-500 text-white border-pink-500'
                      : 'bg-white text-pink-600 border-pink-200 hover:border-pink-400 hover:bg-pink-50'
                  }`}
                >

                  {lvl}

                </button>

              ))}

            </div>

          </div>

          {/* Divider */}

          <div className="border-t border-pink-50 mb-8" />

          {/* Selected summary */}

          {(form.interest || form.level) && (

            <div className="bg-pink-50 rounded-2xl px-6 py-4 mb-7 flex items-center gap-3">

              <div className="w-2.5 h-2.5 rounded-full bg-pink-400 shrink-0" />

              <p className="text-base text-pink-600">

                {form.interest && (

                  <span className="font-medium">
                    {form.interest}
                  </span>

                )}

                {form.interest && form.level && (

                  <span className="text-pink-300 mx-2">
                    /
                  </span>

                )}

                {form.level && (
                  <span>{form.level}</span>
                )}

              </p>

            </div>

          )}

          {/* Generate Button */}

          <button
            onClick={handleGenerate}
            disabled={!form.interest || !form.level}
            className={`w-full py-5 rounded-2xl text-lg font-semibold transition-all ${
              form.interest && form.level
                ? 'bg-gradient-to-r from-pink-500 to-pink-700 text-white hover:opacity-90'
                : 'bg-pink-100 text-pink-300 cursor-not-allowed'
            }`}
          >

            Generate Hackathon Ideas

          </button>

        </div>

        {/* Stats row */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-7">

          {[
            {
              label: 'Ideas Generated',
              value: '5 per run',
            },
            {
              label: 'Build Plans',
              value: 'Full roadmap',
            },
            {
              label: 'Winner Score',
              value: 'AI powered',
            },
          ].map((s) => (

            <div
              key={s.label}
              className="bg-white rounded-2xl border border-pink-100 p-6 text-center"
            >

              <p className="text-lg font-semibold text-pink-700 mb-2">

                {s.value}

              </p>

              <p className="text-sm text-pink-300">

                {s.label}

              </p>

            </div>

          ))}

        </div>

      </div>

    </div>

  )

}