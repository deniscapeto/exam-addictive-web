import { useState, useEffect } from 'react'
import { examService } from '../services/api'
import ExamCard from '../components/ExamCard'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'

function Home() {
  const [exams, setExams] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchExams = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await examService.getExams()
      setExams(data)
    } catch (err) {
      console.error('Failed to fetch exams:', err)
      setError(
        err.response?.data?.message || 
        err.message || 
        'Failed to load exams. Please make sure the backend server is running.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchExams()
  }, [])

  if (loading) {
    return <Loading message="Loading exams..." />
  }

  if (error) {
    return (
      <ErrorMessage 
        title="Unable to Load Exams"
        message={error}
        onRetry={fetchExams}
      />
    )
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">
          Available Exams
        </h1>
        <p className="text-gray-600">
          Select an exam to test your knowledge. Each exam includes detailed explanations to help you learn.
        </p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {exams.map(exam => (
          <ExamCard key={exam.id} exam={exam} />
        ))}
      </div>
      
      {exams.length === 0 && (
        <p className="text-gray-500 text-center py-8">
          No exams available yet.
        </p>
      )}
    </div>
  )
}

export default Home
