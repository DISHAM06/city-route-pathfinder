import { useState, useEffect, useCallback, useRef } from 'react'
import { stationsAPI, connectionsAPI, routeAPI, analyticsAPI } from './api'
import { useToast } from './useToast'
import GraphView from './components/GraphView'
import StationsPanel from './components/StationsPanel'
import ConnectionsPanel from './components/ConnectionsPanel'
import PathfinderPanel from './components/PathfinderPanel'
import AnalyticsPanel from './components/AnalyticsPanel'
import './App.css'

const TABS = ['Graph', 'Stations', 'Connections', 'Pathfinder', 'Analytics']

export default function App() {
  const [activeTab, setActiveTab] = useState('Graph')
  const [stations, setStations] = useState([])
  const [connections, setConnections] = useState([])
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)
  const { toasts, addToast } = useToast()

  const fetchAll = useCallback(async () => {
    try {
      const [s, c, a] = await Promise.all([
        stationsAPI.getAll(),
        connectionsAPI.getAll(),
        analyticsAPI.get(),
      ])
      setStations(s.data)
      setConnections(c.data)
      setAnalytics(a.data)
    } catch (e) {
      addToast(
  'Unable to connect to the backend. Please ensure the server is running and try again.',
  'error'
)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchAll() }, [fetchAll])

  return (
    <div className="app-shell">
      {/* Header */}
      <header className="app-header">
        <div className="header-left">
          <div className="logo-mark">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <circle cx="7" cy="7" r="4" fill="var(--accent)" opacity="0.9"/>
              <circle cx="21" cy="7" r="4" fill="var(--accent-2)" opacity="0.9"/>
              <circle cx="14" cy="21" r="4" fill="var(--accent-3)" opacity="0.9"/>
              <line x1="7" y1="7" x2="21" y2="7" stroke="var(--border)" strokeWidth="1.5"/>
              <line x1="7" y1="7" x2="14" y2="21" stroke="var(--border)" strokeWidth="1.5"/>
              <line x1="21" y1="7" x2="14" y2="21" stroke="var(--border)" strokeWidth="1.5"/>
            </svg>
          </div>
          <div>
            <h1 className="app-title">City Route Pathfinder</h1>
           <p className="app-subtitle">Find the shortest and most cost-effective routes using Dijkstra's Algorithm</p>
          </div>
        </div>
        <div className="header-stats">
          <Stat label="Stations" value={stations.length} color="var(--accent)" />
          <Stat label="Connections" value={connections.length} color="var(--accent-2)" />
          <Stat label="Avg Cost" value={analytics ? `₹${analytics.avg_cost_inr}` : '—'} color="var(--accent-3)" />
        </div>
      </header>
      
      <div
       style={{
    padding: "12px",
    margin: "15px 0",
    borderRadius: "8px",
    background: "#eef6ff",
    textAlign: "center",
    fontWeight: "500",
  }}
>
  🚀 Welcome! Select a tab to manage stations, connections, or find the best route.
</div>

      {/* Nav */}
      <nav className="app-nav">
        {TABS.map(tab => (
          <button
            key={tab}
            className={`nav-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </nav>

      {/* Content */}
      <main className="app-content">
        {loading ? (
          <div className="loading-screen">
            <div className="spinner" style={{ width: 32, height: 32 }} />
            <div style={{ textAlign: "center" }}>
  <p>Connecting to backend...</p>
  <small style={{ color: "#666" }}>
    Loading stations, connections and analytics...
  </small>
</div>
          </div>
        ) : (
          <>
            {activeTab === 'Graph' && (
              <GraphView stations={stations} connections={connections} />
            )}
            {activeTab === 'Stations' && (
              <StationsPanel
                stations={stations}
                onRefresh={fetchAll}
                addToast={addToast}
              />
            )}
            {activeTab === 'Connections' && (
              <ConnectionsPanel
                stations={stations}
                connections={connections}
                onRefresh={fetchAll}
                addToast={addToast}
              />
            )}
            {activeTab === 'Pathfinder' && (
              <PathfinderPanel
                stations={stations}
                addToast={addToast}
              />
            )}
            {activeTab === 'Analytics' && (
              <AnalyticsPanel analytics={analytics} onRefresh={fetchAll} />
            )}
          </>
        )}
      </main>

      {/* Toast */}
      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className={`toast toast-${t.type}`}>{t.message}</div>
        ))}
      </div>
    </div>
  )
}

function Stat({ label, value, color }) {
  return (
    <div className="header-stat">
      <span className="stat-val" style={{ color }}>{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  )
}
