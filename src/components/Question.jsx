function Question({ question, questionNumber, selectedAnswer, onAnswerSelect, showResults }) {
  const isCorrect = selectedAnswer === question.correctAnswer
  
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mb-4">
      <div className="mb-4">
        <span className="text-sm text-gray-500">Question {questionNumber}</span>
        <p className="text-gray-900 mt-1 whitespace-pre-line">{question.question}</p>
      </div>
      
      <div className="space-y-2">
        {question.options.map(option => {
          const isSelected = selectedAnswer === option.id
          const isCorrectOption = option.id === question.correctAnswer
          
          let optionClasses = "w-full text-left p-3 rounded border transition-all "
          
          if (showResults) {
            if (isCorrectOption) {
              optionClasses += "border-green-500 bg-green-50 text-green-900"
            } else if (isSelected && !isCorrectOption) {
              optionClasses += "border-red-500 bg-red-50 text-red-900"
            } else {
              optionClasses += "border-gray-200 text-gray-600"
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
              onClick={() => !showResults && onAnswerSelect(question.id, option.id)}
              disabled={showResults}
              className={optionClasses}
            >
              <span className="font-medium mr-2">{option.id.toUpperCase()}.</span>
              {option.text}
            </button>
          )
        })}
      </div>
      
      {showResults && (
        <div className={`mt-4 p-4 rounded ${isCorrect ? 'bg-green-50 border border-green-200' : 'bg-amber-50 border border-amber-200'}`}>
          <div className="flex items-center gap-2 mb-2">
            {isCorrect ? (
              <span className="text-green-700 font-medium">Correct!</span>
            ) : (
              <span className="text-amber-700 font-medium">
                {selectedAnswer ? 'Incorrect' : 'Not answered'} - Correct answer: {question.correctAnswer.toUpperCase()}
              </span>
            )}
          </div>
          <p className="text-gray-700 text-sm whitespace-pre-line">{question.explanation}</p>
        </div>
      )}
    </div>
  )
}

export default Question
