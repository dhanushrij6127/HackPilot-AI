import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function LoginPage() {

  const [tab, setTab] = useState('login')

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  })

  const [errors, setErrors] = useState({})

  const navigate = useNavigate()

  const validate = () => {

    let newErrors = {}

    if (tab === 'signup' && !form.name.trim()) {
      newErrors.name = 'Full name is required'
    }

    if (!form.email.trim()) {

      newErrors.email = 'Email is required'

    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)
    ) {

      newErrors.email = 'Invalid email address'

    }

    if (!form.password.trim()) {

      newErrors.password = 'Password is required'

    } else if (form.password.length < 6) {

      newErrors.password = 'Password must be at least 6 characters'

    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {

    e.preventDefault()

    if (!validate()) return

    localStorage.setItem(
      'codespark-user',
      JSON.stringify({
        name: form.name || 'User',
        email: form.email,
      })
    )

    navigate('/dashboard')
  }

  const handleGoogleLogin = () => {

    localStorage.setItem(
      'codespark-user',
      JSON.stringify({
        name: 'Google User',
        email: 'googleuser@gmail.com',
      })
    )

    navigate('/dashboard')
  }

  return (

    <div className="min-h-screen bg-pink-50 flex items-center justify-center px-4 py-8">

      <div className="w-full max-w-6xl bg-white rounded-[40px] shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* LEFT BOX */}

        <div className="bg-gradient-to-br from-pink-100 via-pink-200 to-pink-300 p-8 md:p-14 flex flex-col justify-center relative overflow-hidden min-h-[400px]">

          <div className="absolute w-60 h-60 rounded-full bg-white/20 -top-16 -right-16" />

          <div className="absolute w-40 h-40 rounded-full bg-white/10 -bottom-10 -left-10" />

          <div className="relative z-10">

            <h1 className="font-serif text-4xl font-semibold text-pink-900 mb-2">
              HackPilot <span className="text-pink-600">AI</span>
            </h1>

            <p className="text-xs tracking-[0.3em] uppercase text-pink-700 mb-10">
              Hackathon Brain And Builder
            </p>

            {[
              {
                title: 'Idea Generator',
                desc: 'Tailored to your interests and skill level',
              },
              {
                title: 'Build Plan Generator',
                desc: 'Architecture, features, step-by-step roadmap',
              },
              {
                title: 'Tech Stack Advisor',
                desc: 'Smart suggestions for frontend, backend, APIs',
              },
              {
                title: 'Winner Score Predictor',
                desc: 'Feasibility and innovation scoring',
              },
            ].map((f) => (

              <div key={f.title} className="flex gap-3 mb-6">

                <div className="w-2 h-2 rounded-full bg-pink-700 mt-2 shrink-0" />

                <div>

                  <p className="text-sm font-semibold text-pink-800">
                    {f.title}
                  </p>

                  <p className="text-sm text-pink-900/70 leading-6">
                    {f.desc}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* RIGHT BOX */}

        <div className="flex items-center justify-center px-6 sm:px-10 md:px-14 py-12 bg-white">

          <div className="w-full max-w-md">

            {/* Tabs */}

            <div className="flex border-b border-pink-100 mb-8 overflow-x-auto">

              {['login', 'signup'].map((t) => (

                <button
                  key={t}
                  onClick={() => {
                    setTab(t)
                    setErrors({})
                  }}
                  className={`px-5 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap ${
                    tab === t
                      ? 'border-pink-500 text-pink-700'
                      : 'border-transparent text-pink-300 hover:text-pink-500'
                  }`}
                >

                  {t === 'login'
                    ? 'Sign In'
                    : 'Create Account'}

                </button>

              ))}

            </div>

            {/* Heading */}

            <h2 className="font-serif text-3xl font-semibold text-pink-900 mb-2">

              {tab === 'login'
                ? 'Welcome back'
                : 'Create your account'}

            </h2>

            <p className="text-sm text-pink-400 mb-8 leading-6">

              {tab === 'login'
                ? 'Sign in to continue building your winning project'
                : 'Start building hackathon-winning projects today'}

            </p>

            {/* Form */}

            <form
              onSubmit={handleSubmit}
              className="w-full"
            >

              {/* Name */}

              {tab === 'signup' && (

                <div className="mb-4">

                  <label className="block text-xs font-medium text-pink-600 uppercase tracking-wider mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        name: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 border border-pink-200 rounded-xl text-sm bg-pink-50/50 text-pink-900 placeholder-pink-300 focus:outline-none focus:border-pink-400 transition"
                  />

                  {errors.name && (

                    <p className="text-red-500 text-xs mt-1">
                      {errors.name}
                    </p>

                  )}

                </div>

              )}

              {/* Email */}

              <div className="mb-4">

                <label className="block text-xs font-medium text-pink-600 uppercase tracking-wider mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      email: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 border border-pink-200 rounded-xl text-sm bg-pink-50/50 text-pink-900 placeholder-pink-300 focus:outline-none focus:border-pink-400 transition"
                />

                {errors.email && (

                  <p className="text-red-500 text-xs mt-1">
                    {errors.email}
                  </p>

                )}

              </div>

              {/* Password */}

              <div className="mb-5">

                <label className="block text-xs font-medium text-pink-600 uppercase tracking-wider mb-2">
                  Password
                </label>

                <input
                  type="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      password: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 border border-pink-200 rounded-xl text-sm bg-pink-50/50 text-pink-900 placeholder-pink-300 focus:outline-none focus:border-pink-400 transition"
                />

                {errors.password && (

                  <p className="text-red-500 text-xs mt-1">
                    {errors.password}
                  </p>

                )}

              </div>

              {/* Login extras */}

              {tab === 'login' && (

                <div className="flex justify-between items-center mb-6 text-sm flex-wrap gap-3">

                  <label className="flex items-center gap-2 text-pink-400 cursor-pointer">

                    <input
                      type="checkbox"
                      className="accent-pink-500"
                    />

                    Remember me

                  </label>

                  <button
                    type="button"
                    className="text-pink-500 hover:text-pink-700"
                  >
                    Forgot password?
                  </button>

                </div>

              )}

              {/* Submit */}

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-pink-500 to-pink-700 text-white rounded-xl text-sm font-medium hover:opacity-90 transition"
              >

                {tab === 'login'
                  ? 'Sign In'
                  : 'Create Account'}

              </button>

              {/* Divider */}

              <div className="flex items-center gap-3 my-6">

                <div className="flex-1 h-px bg-pink-100" />

                <span className="text-xs text-pink-300 tracking-wide">
                  or continue with
                </span>

                <div className="flex-1 h-px bg-pink-100" />

              </div>

              {/* Google */}

              <button
                type="button"
                onClick={handleGoogleLogin}
                className="w-full py-3 border border-pink-200 rounded-xl text-sm text-pink-800 hover:bg-pink-50 transition flex items-center justify-center gap-2"
              >

                <svg width="16" height="16" viewBox="0 0 18 18">

                  <path
                    d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 0 0 2.38-5.88c0-.57-.05-.66-.15-1.17z"
                    fill="#4285F4"
                  />

                  <path
                    d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2.01c-.72.48-1.63.77-2.7.77-2.08 0-3.84-1.4-4.47-3.29H1.8v2.07A8 8 0 0 0 8.98 17z"
                    fill="#34A853"
                  />

                  <path
                    d="M4.51 10.53A4.8 4.8 0 0 1 4.26 9c0-.53.09-1.04.25-1.53V5.4H1.8A8 8 0 0 0 .98 9c0 1.29.31 2.51.82 3.6l2.71-2.07z"
                    fill="#FBBC05"
                  />

                  <path
                    d="M8.98 3.58c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 0 0 1.8 5.4l2.71 2.07C5.14 5 6.9 3.58 8.98 3.58z"
                    fill="#EA4335"
                  />

                </svg>

                Continue with Google

              </button>

            </form>

            {/* Bottom text */}

            <p className="text-sm text-pink-400 mt-6">

              {tab === 'login'
                ? 'New to CodeSpark? '
                : 'Already have an account? '}

              <button
                onClick={() =>
                  setTab(
                    tab === 'login'
                      ? 'signup'
                      : 'login'
                  )
                }
                className="text-pink-500 font-medium hover:text-pink-700"
              >

                {tab === 'login'
                  ? 'Create a free account'
                  : 'Sign in'}

              </button>

            </p>

          </div>

        </div>

      </div>

    </div>

  )

}