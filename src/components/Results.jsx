function Results({ score, totalQuestions, answers, questions, onRetry, onReviewQuestion }) {
  const percentage = Math.round((score / totalQuestions) * 100)
  
  let message = ''
  let messageColor = ''
  
  if (percentage >= 90) {
    message = 'Excellent! You have a strong understanding of this topic.'
    messageColor = 'text-green-700'
  } else if (percentage >= 70) {
    message = 'Good job! Review the explanations for questions you missed.'
    messageColor = 'text-blue-700'
  } else if (percentage >= 50) {
    message = 'Keep studying! Review the material and try again.'
    messageColor = 'text-amber-700'
  } else {
    message = 'More practice needed. Read through all explanations carefully.'
    messageColor = 'text-red-700'
  }
  
  return (
    <div>
      {/* Score Summary Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Results</h2>
        
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-4xl font-bold text-gray-900">{score}</span>
          <span className="text-xl text-gray-500">/ {totalQuestions}</span>
          <span className="text-lg text-gray-500">({percentage}%)</span>
        </div>
        
        <p className={`${messageColor} mb-4`}>{message}</p>
        
        <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
          <div 
            className={`h-3 rounded-full transition-all ${
              percentage >= 70 ? 'bg-green-500' : percentage >= 50 ? 'bg-amber-500' : 'bg-red-500'
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>
        
        <button
          onClick={onRetry}
          className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
        >
          Try Again
        </button>
      </div>
      
      {/* Questions Summary */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Question Summary</h3>
        
        <div className="space-y-3">
          {questions.map((question, index) => {
            const userAnswer = answers[question.id]
            const isCorrect = userAnswer === question.correctAnswer
            const wasAnswered = userAnswer !== undefined
            
            return (
              <button
                key={question.id}
                onClick={() => onReviewQuestion(index)}
                className="w-full text-left p-4 rounded-lg border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    !wasAnswered 
                      ? 'bg-gray-100 text-gray-500'
                      : isCorrect 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-red-100 text-red-700'
                  }`}>
                    {!wasAnswered ? (
                      <span>-</span>
                    ) : isCorrect ? (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">
                      Question {index + 1}
                    </p>
                    <p className="text-sm text-gray-500 truncate">
                      {question.question.split('\n')[0]}
                    </p>
                  </div>
                  <div className="flex-shrink-0 text-gray-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Results
