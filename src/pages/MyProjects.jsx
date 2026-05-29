import { useEffect, useState } from 'react'

export default function MyProjects() {

  const [projects, setProjects] = useState([])

  useEffect(() => {

    const saved =
      JSON.parse(localStorage.getItem('savedProjects')) || []

    setProjects(saved)

  }, [])

  return (

    <div className="min-h-screen bg-pink-50 p-8">

      <div className="max-w-6xl mx-auto">

        <div className="mb-10">

          <p className="uppercase tracking-[0.3em] text-xs text-pink-400 mb-3">
            Saved Workspace
          </p>

          <h1 className="font-serif text-5xl text-pink-800 mb-4">
            My Projects
          </h1>

          <p className="text-pink-500">
            Your saved hackathon ideas and execution plans.
          </p>

        </div>

        {projects.length === 0 ? (

          <div className="bg-white rounded-3xl border border-pink-100 p-16 text-center">

            <h2 className="font-serif text-3xl text-pink-700 mb-4">
              No Saved Projects Yet
            </h2>

            <p className="text-pink-400">
              Save ideas from the dashboard to view them here.
            </p>

          </div>

        ) : (

          <div className="grid md:grid-cols-2 gap-6">

            {projects.map((idea, index) => (

              <div
                key={index}
                className="bg-white rounded-3xl border border-pink-100 p-7 shadow-sm"
              >

                <div className="flex justify-between items-start mb-5">

                  <div>

                    <h2 className="font-serif text-2xl text-pink-800 mb-2">
                      {idea.title}
                    </h2>

                    <p className="text-pink-500 text-sm leading-7">
                      {idea.pitch}
                    </p>

                  </div>

                  <div className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-sm">
                    {idea.winningPotential}
                  </div>

                </div>

                <div className="mb-5">

                  <p className="text-xs uppercase tracking-wider text-pink-400 mb-2">
                    Problem Solved
                  </p>

                  <p className="text-sm text-pink-700 leading-7">
                    {idea.problem}
                  </p>

                </div>

                <div className="flex flex-wrap gap-2">

                  {idea.techStack?.map((tech, i) => (

                    <span
                      key={i}
                      className="px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-xs"
                    >
                      {tech}
                    </span>

                  ))}

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

  )

}