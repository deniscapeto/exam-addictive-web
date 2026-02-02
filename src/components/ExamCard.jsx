import { Link } from 'react-router-dom'

function ExamCard({ exam }) {
  return (
    <Link 
      to={`/exam/${exam.id}`}
      className="block bg-white rounded-lg border border-gray-200 p-6 hover:border-gray-300 hover:shadow-sm transition-all"
    >
      <h2 className="text-lg font-medium text-gray-900 mb-2">
        {exam.title}
      </h2>
      <p className="text-gray-600 text-sm mb-4">
        {exam.description}
      </p>
      <div className="flex flex-wrap gap-2 mb-3">
        {exam.tags.map(tag => (
          <span 
            key={tag}
            className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
          >
            {tag}
          </span>
        ))}
      </div>
      <p className="text-sm text-gray-500">
        {exam.questionCount} questions
      </p>
    </Link>
  )
}

export default ExamCard
