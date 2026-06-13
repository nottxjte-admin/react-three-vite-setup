import { Scene } from './components/canvas/Scene'
import './App.css'

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ padding: '1rem', background: '#333', color: 'white', textAlign: 'center' }}>
        <h1>React + Three.js + Vite</h1>
        <p>Project initialized and ready for 3D component development</p>
      </header>
      
      <main style={{ flex: 1, position: 'relative' }}>
        <Scene />
      </main>
    </div>
  )
}

export default App
