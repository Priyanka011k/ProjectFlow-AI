
import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  generateAITasks,
  saveAITask,
  generateProjectInsights,
  prioritizeProjectTasks,
} from '../services/api'
import useAppStore from '../store/useAppStore'

function AIAssistant() {
  const queryClient = useQueryClient()

  const [prompt, setPrompt] = useState('')
  const [saved, setSaved] = useState(false)

  const selectedProjectId = useAppStore(
    (state) => state.selectedProjectId,
  )

  // Generate tasks
  const generateMutation = useMutation({
    mutationFn: generateAITasks,
    onSuccess: () => setSaved(false),
  })

  // Save generated tasks
  const saveMutation = useMutation({
    mutationFn: async () => {
      if (selectedProjectId === null) {
        throw new Error('Please select a project first.')
      }

      const tasks = generateMutation.data?.tasks ?? []

      if (tasks.length === 0) {
        throw new Error('No generated tasks to save.')
      }

      for (const task of tasks) {
        await saveAITask(task, selectedProjectId)
      }
    },

    onSuccess: async () => {
      setSaved(true)

      await queryClient.invalidateQueries({
        queryKey: ['tasks'],
      })

      await queryClient.invalidateQueries({
        queryKey: ['projects'],
      })
    },
  })

  // Summarize project progress
  const insightsMutation = useMutation({
    mutationFn: generateProjectInsights,
  })

  // Recommend next tasks
  const prioritizeMutation = useMutation({
    mutationFn: prioritizeProjectTasks,
  })

  const handleAskAI = () => {
    if (!prompt.trim()) return

    if (selectedProjectId === null) {
      alert('Please select a project from the Dashboard first.')
      return
    }

    const normalizedPrompt = prompt.toLowerCase()

    if (normalizedPrompt.includes('summarize')) {
      insightsMutation.mutate(selectedProjectId)
      return
    }

    if (
      normalizedPrompt.includes('work on next') ||
      normalizedPrompt.includes('prioritize')
    ) {
      prioritizeMutation.mutate(selectedProjectId)
      return
    }

    generateMutation.mutate(prompt)
  }

  const generatedTasks = generateMutation.data?.tasks ?? []

  const isPending =
    generateMutation.isPending ||
    insightsMutation.isPending ||
    prioritizeMutation.isPending

  return (
    <section className="mt-8 rounded-xl border border-indigo-500/20 bg-gradient-to-br from-indigo-500/10 to-slate-900 p-6">
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500/20 text-xl">
          🤖
        </div>

        <div>
          <h2 className="text-lg font-semibold">
            AI Project Assistant
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Generate tasks, analyze progress, and get recommendations.
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm text-indigo-300">
        Selected project ID: {selectedProjectId ?? 'None'}
      </p>

      <div className="mt-6">
        <textarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="Describe your project or ask for insights..."
          rows={3}
          className="w-full resize-none rounded-lg border border-slate-700 bg-slate-950 p-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-indigo-500"
        />

        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={handleAskAI}
            disabled={isPending}
            className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:opacity-50"
          >
            {isPending ? 'Working...' : 'Ask AI'}
          </button>
        </div>
      </div>

      {/* Task generation result */}
      {generateMutation.isError && (
        <p className="mt-4 text-sm text-red-400">
          Error: {generateMutation.error.message}
        </p>
      )}

      {generatedTasks.length > 0 && (
        <div className="mt-6 space-y-3">
          <h3 className="font-semibold text-white">
            Generated Tasks ({generatedTasks.length})
          </h3>

          {generatedTasks.map((task, index) => (
            <div
              key={index}
              className="rounded-lg border border-slate-700 bg-slate-950 p-4"
            >
              <div className="flex justify-between gap-3">
                <p className="font-medium text-white">
                  {task.task_name}
                </p>

                <span className="text-xs text-indigo-400">
                  {task.priority}
                </span>
              </div>

              <p className="mt-2 text-sm text-slate-400">
                {task.description}
              </p>
            </div>
          ))}

          <button
            type="button"
            onClick={() => saveMutation.mutate()}
            disabled={
              saveMutation.isPending ||
              saved ||
              selectedProjectId === null
            }
            className="mt-3 rounded-lg bg-green-600 px-5 py-2 text-sm font-medium text-white hover:bg-green-500 disabled:opacity-50"
          >
            {saveMutation.isPending
              ? 'Saving Tasks...'
              : saved
                ? 'Tasks Saved ✓'
                : 'Save All Tasks'}
          </button>
        </div>
      )}

      {saveMutation.isError && (
        <p className="mt-3 text-sm text-red-400">
          Save failed: {saveMutation.error.message}
        </p>
      )}

      {saved && (
        <p className="mt-3 text-sm text-green-400">
          Successfully saved all tasks to your selected project!
        </p>
      )}

      {/* Project insights */}
      {insightsMutation.isError && (
        <p className="mt-4 text-sm text-red-400">
          Insights error: {insightsMutation.error.message}
        </p>
      )}

      {insightsMutation.data && (
        <div className="mt-6 rounded-lg border border-indigo-500/30 bg-slate-950 p-5">
          <h3 className="font-semibold text-indigo-300">
            📊 Project Progress Summary
          </h3>

          <p className="mt-2 text-sm text-slate-300">
            {insightsMutation.data.insights}
          </p>
        </div>
      )}

      {/* Task prioritization */}
      {prioritizeMutation.isError && (
        <p className="mt-4 text-sm text-red-400">
          Recommendation error: {prioritizeMutation.error.message}
        </p>
      )}


      {prioritizeMutation.data && (
        <div className="mt-6 space-y-3">
          <h3 className="font-semibold text-indigo-300">
            🎯 Recommended Next Tasks
          </h3>

          {prioritizeMutation.data.prioritized_tasks.map((task) => (
            <div
              key={task.task_id}
              className="rounded-lg border border-slate-700 bg-slate-950 p-4"
            >
              <div className="flex justify-between gap-3">
                <p className="font-medium text-white">
                  {task.task_name || `Task #${task.task_id}`}
                </p>

                <span className="text-xs font-semibold text-indigo-400">
                  {task.recommended_priority}
                </span>
              </div>

              <p className="mt-2 text-sm text-slate-400">
                {task.reason}
              </p>
            </div>
          ))}
        </div>
      )}


      {/* Suggested prompts */}
      <div className="mt-5">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Suggested prompts
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {[
            'Create tasks for my project',
            'Summarize my project progress',
            'What should I work on next?',
          ].map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => setPrompt(suggestion)}
              className="rounded-full border border-slate-700 px-3 py-1.5 text-xs text-slate-400 hover:border-indigo-500 hover:text-white"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AIAssistant
