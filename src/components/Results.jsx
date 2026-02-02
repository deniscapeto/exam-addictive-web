function Results({ score, totalQuestions, onRetry }) {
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
    <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Results</h2>
      
      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-4xl font-bold text-gray-900">{score}</span>
        <span className="text-xl text-gray-500">/ {totalQuestions}</span>
        <span className="text-lg text-gray-500">({percentage}%)</span>
      </div>
      
      <p className={`${messageColor} mb-4`}>{message}</p>
      
      <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
        <div 
          className={`h-2 rounded-full transition-all ${
            percentage >= 70 ? 'bg-green-500' : percentage >= 50 ? 'bg-amber-500' : 'bg-red-500'
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      
      <button
        onClick={onRetry}
        className="px-4 py-2 bg-gray-900 text-white rounded hover:bg-gray-800 transition-colors"
      >
        Try Again
      </button>
    </div>
  )
}

export default Results
