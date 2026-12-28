
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AppState {
  selectedProjectId: number | null
  setSelectedProject: (projectId: number | null) => void
}

const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      selectedProjectId: null,

      setSelectedProject: (projectId) =>
        set({
          selectedProjectId: projectId,
        }),
    }),
    {
      name: 'projectflow-storage',
    },
  ),
)

export default useAppStore
