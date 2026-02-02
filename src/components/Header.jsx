import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <Link to="/" className="text-xl font-semibold text-gray-900 hover:text-gray-700">
          Exam Addictive
        </Link>
      </div>
    </header>
  )
}

export default Header
