
import { useQuery } from '@tanstack/react-query'
import { getProjects } from '../services/api'

function ProjectList() {
  const {
    data: projects = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['projects'],
    queryFn: getProjects,
  })

  return (
    <section className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Recent Projects</h2>
          <p className="mt-1 text-sm text-slate-500">
            Keep track of your latest projects.
          </p>
        </div>
      </div>

      {isLoading && (
        <p className="mt-6 text-slate-400">Loading projects...</p>
      )}

      {isError && (
        <p className="mt-6 text-red-400">
          Failed to load projects. Please try again.
        </p>
      )}

      {!isLoading && !isError && projects.length === 0 && (
        <p className="mt-6 text-slate-400">
          No projects found. Create your first project!
        </p>
      )}

      <div className="mt-6 space-y-5">
        {projects.map((project) => (
          <div
            key={project.id}
            className="border-b border-slate-800 pb-5 last:border-0 last:pb-0"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-medium">{project.name}</h3>
                <p className="mt-1 text-xs text-slate-500">
                  {project.description || 'No description available'}
                </p>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  project.status === 'Completed'
                    ? 'bg-green-500/10 text-green-400'
                    : project.status === 'In Progress'
                      ? 'bg-blue-500/10 text-blue-400'
                      : 'bg-yellow-500/10 text-yellow-400'
                }`}
              >
                {project.status}
              </span>
            </div>

            <div className="mt-4 flex items-center gap-4">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-indigo-500"
                  style={{ width: `${project.progress}%` }}
                />
              </div>

              <span className="w-10 text-right text-xs text-slate-400">
                {project.progress}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ProjectList
