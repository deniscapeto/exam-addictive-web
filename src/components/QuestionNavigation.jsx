function QuestionNavigation({ 
  currentIndex, 
  totalQuestions, 
  submittedQuestions,
  onNavigate 
}) {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {Array.from({ length: totalQuestions }, (_, index) => {
        const questionNumber = index + 1
        const isCurrentQuestion = index === currentIndex
        const isSubmitted = submittedQuestions.has(index)
        
        let buttonClass = "w-10 h-10 rounded-lg text-sm font-medium transition-all "
        
        if (isCurrentQuestion) {
          buttonClass += "bg-gray-900 text-white"
        } else if (isSubmitted) {
          buttonClass += "bg-green-100 text-green-800 border border-green-300 hover:bg-green-200"
        } else {
          buttonClass += "bg-gray-100 text-gray-600 hover:bg-gray-200"
        }
        
        return (
          <button
            key={index}
            onClick={() => onNavigate(index)}
            className={buttonClass}
            title={isSubmitted ? 'Answered' : 'Not answered'}
          >
            {questionNumber}
          </button>
        )
      })}
    </div>
  )
}

export default QuestionNavigation
