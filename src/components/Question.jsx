function Question({ 
  question, 
  questionNumber, 
  selectedAnswer, 
  onAnswerSelect, 
  isSubmitted,
  onSubmit,
  onNext,
  onPrevious,
  isFirst,
  isLast,
  allAnswered
}) {
  const isCorrect = selectedAnswer === question.correctAnswer
  
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="mb-6">
        <span className="text-sm text-gray-500">Question {questionNumber}</span>
        <p className="text-gray-900 mt-1 text-lg whitespace-pre-line">{question.question}</p>
      </div>
      
      <div className="space-y-3 mb-6">
        {question.options.map(option => {
          const isSelected = selectedAnswer === option.id
          const isCorrectOption = option.id === question.correctAnswer
          
          let optionClasses = "w-full text-left p-4 rounded-lg border transition-all "
          
          if (isSubmitted) {
            if (isCorrectOption) {
              optionClasses += "border-green-500 bg-green-50 text-green-900"
            } else if (isSelected && !isCorrectOption) {
              optionClasses += "border-red-500 bg-red-50 text-red-900"
            } else {
              optionClasses += "border-gray-200 text-gray-500"
            }
          } else {
            if (isSelected) {
              optionClasses += "border-blue-500 bg-blue-50 text-blue-900"
            } else {
              optionClasses += "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
            }
          }
          
          return (
            <button
              key={option.id}
              onClick={() => !isSubmitted && onAnswerSelect(question.id, option.id)}
              disabled={isSubmitted}
              className={optionClasses}
            >
              <span className="font-medium mr-3">{option.id.toUpperCase()}.</span>
              {option.text}
            </button>
          )
        })}
      </div>
      
      {/* Explanation shown after submission */}
      {isSubmitted && (
        <div className={`p-4 rounded-lg mb-6 ${isCorrect ? 'bg-green-50 border border-green-200' : 'bg-amber-50 border border-amber-200'}`}>
          <div className="flex items-center gap-2 mb-2">
            {isCorrect ? (
              <span className="text-green-700 font-medium flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Correct!
              </span>
            ) : (
              <span className="text-amber-700 font-medium flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                Incorrect - Correct answer: {question.correctAnswer.toUpperCase()}
              </span>
            )}
          </div>
          <p className="text-gray-700 text-sm whitespace-pre-line">{question.explanation}</p>
        </div>
      )}
      
      {/* Action buttons */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <button
          onClick={onPrevious}
          disabled={isFirst}
          className="px-4 py-2 text-gray-600 hover:text-gray-900 disabled:text-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          ← Previous
        </button>
        
        <div className="flex gap-3">
          {!isSubmitted && (
            <button
              onClick={() => onSubmit(question.id)}
              disabled={!selectedAnswer}
              className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              Submit Answer
            </button>
          )}
          
          {isSubmitted && !isLast && (
            <button
              onClick={onNext}
              className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              Next Question →
            </button>
          )}
          
          {isSubmitted && isLast && allAnswered && (
            <button
              onClick={onNext}
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              See Results
            </button>
          )}
          
          {!isSubmitted && !isLast && (
            <button
              onClick={onNext}
              className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              Skip →
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default Question
