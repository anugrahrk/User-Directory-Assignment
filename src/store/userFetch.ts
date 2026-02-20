import { create } from 'zustand'

interface UserStore {
  users: User[]
  searchTerm: string
  selectedUser: User | null
  loading: boolean
  error: string | null
  setUsers: (users: User[]) => void
  setSearchTerm: (term: string) => void
  setSelectedUser: (user: User | null) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  fetchUsers: () => Promise<void>
}

export const useUserStore = create<UserStore>((set) => ({
  users: [],
  searchTerm: '',
  selectedUser: null,
  loading: false,
  error: null,
  setUsers: (users) => set({ users }),
  setSearchTerm: (searchTerm) => set({ searchTerm }),
  setSelectedUser: (selectedUser) => set({ selectedUser }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  fetchUsers: async () => {
    set({ loading: true, error: null })
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      if (!response.ok) throw new Error('Failed to fetch users')
      const data = await response.json()
      set({ users: data, loading: false })
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : 'An error occurred',
        loading: false,
      })
    }
  },
}))