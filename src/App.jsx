import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ExamPage from './pages/ExamPage'
import Header from './components/Header'

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/exam/:examId" element={<ExamPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
