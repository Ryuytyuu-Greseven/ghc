import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ProblemSolution from './components/ProblemSolution'
import ModuleExplorer from './components/ModuleExplorer'
import NetworkImpact from './components/NetworkImpact'
import VoiceFirstOps from './components/VoiceFirstOps'
import AICapabilities from './components/AICapabilities'
import Awards from './components/Awards'
import Team from './components/Team'
import DemoCTA from './components/DemoCTA'
import Footer from './components/Footer'
import DemoRequestModal from './components/DemoRequestModal'

function App() {
  const [demoModalOpen, setDemoModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Header onRequestDemo={() => setDemoModalOpen(true)} />
      <main>
        <Hero />
        <ProblemSolution />
        <ModuleExplorer />
        <NetworkImpact />
        <VoiceFirstOps />
        <AICapabilities />
        <Awards />
        <Team />
        <DemoCTA onRequestDemo={() => setDemoModalOpen(true)} />
      </main>
      <Footer />
      <DemoRequestModal open={demoModalOpen} onClose={() => setDemoModalOpen(false)} />
    </div>
  )
}

export default App
