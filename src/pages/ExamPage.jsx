import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { examService } from '../services/api'
import Question from '../components/Question'
import Results from '../components/Results'
import ProgressBar from '../components/ProgressBar'
import QuestionNavigation from '../components/QuestionNavigation'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'

function ExamPage() {
  const { examId } = useParams()
  const [exam, setExam] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  // Current question index
  const [currentIndex, setCurrentIndex] = useState(0)
  
  // Answers selected but not yet submitted
  const [selectedAnswers, setSelectedAnswers] = useState({})
  
  // Answers that have been submitted (locked in)
  const [submittedAnswers, setSubmittedAnswers] = useState({})
  
  // Set of question indices that have been submitted
  const [submittedQuestions, setSubmittedQuestions] = useState(new Set())
  
  // Whether to show final results
  const [showResults, setShowResults] = useState(false)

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
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: answerId
    }))
  }
  
  const handleSubmitAnswer = (questionId) => {
    const answer = selectedAnswers[questionId]
    if (answer) {
      setSubmittedAnswers(prev => ({
        ...prev,
        [questionId]: answer
      }))
      setSubmittedQuestions(prev => new Set([...prev, currentIndex]))
    }
  }
  
  const handleNavigate = (index) => {
    if (index >= 0 && index < exam.questions.length) {
      setCurrentIndex(index)
      setShowResults(false)
    }
  }
  
  const handleNext = () => {
    if (currentIndex < exam.questions.length - 1) {
      setCurrentIndex(prev => prev + 1)
    } else if (allQuestionsAnswered) {
      setShowResults(true)
    }
  }
  
  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1)
    }
  }
  
  const handleRetry = () => {
    setSelectedAnswers({})
    setSubmittedAnswers({})
    setSubmittedQuestions(new Set())
    setCurrentIndex(0)
    setShowResults(false)
  }
  
  const handleReviewQuestion = (index) => {
    setCurrentIndex(index)
    setShowResults(false)
  }
  
  const calculateScore = () => {
    if (!exam) return 0
    return exam.questions.reduce((score, question) => {
      return submittedAnswers[question.id] === question.correctAnswer ? score + 1 : score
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
  
  const currentQuestion = exam.questions[currentIndex]
  const totalQuestions = exam.questions.length
  const allQuestionsAnswered = submittedQuestions.size === totalQuestions
  
  // Get the answer for current question (submitted or selected)
  const currentAnswer = submittedAnswers[currentQuestion.id] || selectedAnswers[currentQuestion.id]
  const isCurrentSubmitted = submittedQuestions.has(currentIndex)
  
  return (
    <div className="max-w-3xl mx-auto">
      <Link to="/" className="text-gray-600 hover:text-gray-900 text-sm mb-4 inline-block">
        ← Back to exams
      </Link>
      
      {/* Exam Header */}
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
      
      {/* Show Results or Question */}
      {showResults ? (
        <Results 
          score={calculateScore()} 
          totalQuestions={totalQuestions}
          answers={submittedAnswers}
          questions={exam.questions}
          onRetry={handleRetry}
          onReviewQuestion={handleReviewQuestion}
        />
      ) : (
        <>
          {/* Progress Bar */}
          <ProgressBar 
            current={currentIndex + 1}
            total={totalQuestions}
            submittedCount={submittedQuestions.size}
          />
          
          {/* Question Navigation */}
          <QuestionNavigation
            currentIndex={currentIndex}
            totalQuestions={totalQuestions}
            submittedQuestions={submittedQuestions}
            onNavigate={handleNavigate}
          />
          
          {/* Current Question */}
          <Question
            question={currentQuestion}
            questionNumber={currentIndex + 1}
            selectedAnswer={currentAnswer}
            onAnswerSelect={handleAnswerSelect}
            isSubmitted={isCurrentSubmitted}
            onSubmit={handleSubmitAnswer}
            onNext={handleNext}
            onPrevious={handlePrevious}
            isFirst={currentIndex === 0}
            isLast={currentIndex === totalQuestions - 1}
            allAnswered={allQuestionsAnswered}
          />
          
          {/* Show "See Results" button if all answered but not on last question */}
          {allQuestionsAnswered && !showResults && (
            <div className="mt-4 text-center">
              <button
                onClick={() => setShowResults(true)}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                See Final Results
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default ExamPage
