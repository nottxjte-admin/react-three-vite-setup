import { ScrollyScene } from './components/canvas/ScrollyScene'
import './App.css'

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ padding: '1rem', background: '#333', color: 'white', textAlign: 'center', position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 }}>
        <h1>Coffee4Life - Scrollytelling 3D Assets Prototype</h1>
        <p>Auto-playing through narrative sections to demonstrate assets</p>
      </header>
      
      <main style={{ flex: 1, position: 'relative', background: '#1a1a1a' }}>
        <ScrollyScene />
      </main>
    </div>
  )
}

export default App
