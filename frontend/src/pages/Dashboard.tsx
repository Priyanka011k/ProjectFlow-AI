
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import StatCard from '../components/StatCard'
import ProjectList from '../components/ProjectList'
import AIAssistant from '../components/AIAssistant'
import useAppStore from '../store/useAppStore'
import { useQuery } from '@tanstack/react-query'
import {
  checkBackendHealth,
  getProjects,
  getTasks,
  getTeam,
} from '../services/api'

function Dashboard() {
  const selectedProjectId = useAppStore(
    (state) => state.selectedProjectId,
  )

  const setSelectedProject = useAppStore(
    (state) => state.setSelectedProject,
  )

  const { data: health, isLoading: healthLoading, isError: healthError } =
    useQuery({
      queryKey: ['backend-health'],
      queryFn: checkBackendHealth,
    })

  const {
    data: projects = [],
    isLoading: projectsLoading,
    isError: projectsError,
    error: projectsErrorMessage,
  } = useQuery({
    queryKey: ['projects'],
    queryFn: getProjects,
    staleTime: 0,
    refetchOnMount: 'always',
  })

  const { data: tasks = [], isLoading: tasksLoading } = useQuery({
    queryKey: ['tasks'],
    queryFn: getTasks,
  })

  const { data: team = [], isLoading: teamLoading } = useQuery({
    queryKey: ['team'],
    queryFn: getTeam,
  })

  const completedTasks = tasks.filter(
    (task) => task.status === 'Done',
  ).length

  const statsLoading =
    projectsLoading || tasksLoading || teamLoading

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <main className="ml-64 min-h-screen p-8">
        <Header />

        <div className="mt-6">
          {healthLoading && (
            <p className="text-sm text-slate-500">
              Checking backend connection...
            </p>
          )}

          {healthError && (
            <p className="text-sm text-red-400">
              Backend connection failed
            </p>
          )}

          {health && (
            <p className="text-sm text-green-400">
              🟢 {health.message}
            </p>
          )}
          {projectsError && (
            <p className="mt-3 text-sm text-red-400">
              Failed to load projects: {String(projectsErrorMessage)}
            </p>
          )}
        </div>

        <section className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Projects"
            value={statsLoading ? '...' : projects.length}
            description="Total projects"
          />

          <StatCard
            title="Tasks"
            value={statsLoading ? '...' : tasks.length}
            description="Total tasks"
          />

          <StatCard
            title="Completed"
            value={statsLoading ? '...' : completedTasks}
            description="Tasks marked Done"
          />

          <StatCard
            title="Team Members"
            value={statsLoading ? '...' : team.length}
            description="Total team members"
          />
        </section>

        <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-lg font-semibold">
            Select Active Project
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Choose a project to work with your AI assistant.
          </p>

          <select
            value={selectedProjectId ?? ''}
            onChange={(event) =>
              setSelectedProject(
                event.target.value
                  ? Number(event.target.value)
                  : null,
              )
            }
            disabled={projectsLoading}
            className="mt-4 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-indigo-500"
          >
            <option value="">
              {projectsLoading ? 'Loading projects...' : 'Choose a project'}
            </option>

            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>

          <p className="mt-3 text-xs text-slate-400">
            Selected project:{' '}
            {projects.find(
              (project) => project.id === selectedProjectId,
            )?.name ?? 'None'}
          </p>
        </div>

        <ProjectList />
        <AIAssistant />
      </main>
    </div>
  )
}

export default Dashboard
