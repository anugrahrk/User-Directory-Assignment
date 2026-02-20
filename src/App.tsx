import { useEffect } from 'react'
import { useUserStore } from './store/userFetch'
import SearchBar from './components/SearchBar'
import UserList from './components/UserList'
import MapView from './components/MapView'
import './App.css'

function App() {
  const fetchUsers = useUserStore((s) => s.fetchUsers)
  const loading = useUserStore((s) => s.loading)
  const error = useUserStore((s) => s.error)

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-left">
          <div className="header-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <h1 className="header-title">User Directory</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        {/* Sidebar */}
        <aside className="sidebar">
          <SearchBar />
          {loading ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Loading users...</p>
            </div>
          ) : error ? (
            <div className="error-state">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="15" y1="9" x2="9" y2="15" />
                <line x1="9" y1="9" x2="15" y2="15" />
              </svg>
              <p>Failed to load users</p>
              <span>{error}</span>
            </div>
          ) : (
            <UserList />
          )}
        </aside>

        {/* Map */}
        <section className="map-section">
          <MapView />
        </section>
      </main>
    </div>
  )
}

export default App
