import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { examService } from '../services/api'
import Question from '../components/Question'
import Results from '../components/Results'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'

function ExamPage() {
  const { examId } = useParams()
  const [exam, setExam] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const fetchExam = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await examService.getExamById(examId)
      setExam(data)
    } catch (err) {
      console.error('Failed to fetch exam:', err)
      if (err.response?.status === 404) {
        setError('Exam not found.')
      } else {
        setError(
          err.response?.data?.message || 
          err.message || 
          'Failed to load exam. Please make sure the backend server is running.'
        )
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchExam()
  }, [examId])
  
  const handleAnswerSelect = (questionId, answerId) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerId
    }))
  }
  
  const handleSubmit = () => {
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  
  const handleRetry = () => {
    setAnswers({})
    setSubmitted(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  
  const calculateScore = () => {
    if (!exam) return 0
    return exam.questions.reduce((score, question) => {
      return answers[question.id] === question.correctAnswer ? score + 1 : score
    }, 0)
  }

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="text-gray-600 hover:text-gray-900 text-sm mb-4 inline-block">
          ← Back to exams
        </Link>
        <Loading message="Loading exam..." />
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="text-gray-600 hover:text-gray-900 text-sm mb-4 inline-block">
          ← Back to exams
        </Link>
        <ErrorMessage 
          title="Unable to Load Exam"
          message={error}
          onRetry={error !== 'Exam not found.' ? fetchExam : null}
        />
      </div>
    )
  }

  if (!exam) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600 mb-4">Exam not found.</p>
        <Link to="/" className="text-blue-600 hover:underline">
          Back to exams
        </Link>
      </div>
    )
  }
  
  const answeredCount = Object.keys(answers).length
  const totalQuestions = exam.questions.length
  
  return (
    <div className="max-w-3xl mx-auto">
      <Link to="/" className="text-gray-600 hover:text-gray-900 text-sm mb-4 inline-block">
        ← Back to exams
      </Link>
      
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">
          {exam.title}
        </h1>
        <div className="flex flex-wrap gap-2">
          {exam.tags.map(tag => (
            <span 
              key={tag}
              className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      
      {submitted && (
        <Results 
          score={calculateScore()} 
          totalQuestions={totalQuestions}
          onRetry={handleRetry}
        />
      )}
      
      <div className="mb-6">
        {exam.questions.map((question, index) => (
          <Question
            key={question.id}
            question={question}
            questionNumber={index + 1}
            selectedAnswer={answers[question.id]}
            onAnswerSelect={handleAnswerSelect}
            showResults={submitted}
          />
        ))}
      </div>
      
      {!submitted && (
        <div className="sticky bottom-4 bg-white border border-gray-200 rounded-lg p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">
              {answeredCount} of {totalQuestions} questions answered
            </span>
            <button
              onClick={handleSubmit}
              className="px-6 py-2 bg-gray-900 text-white rounded hover:bg-gray-800 transition-colors disabled:bg-gray-400"
            >
              Submit Exam
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ExamPage
