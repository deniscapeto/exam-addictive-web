import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const examService = {
  /**
   * Fetch all exams or filter by tags
   * @param {string[]} tags - Optional array of tags to filter by
   * @returns {Promise<Array>} List of exam summaries
   */
  async getExams(tags = []) {
    const params = tags.length > 0 ? { tags: tags.join(',') } : {}
    const response = await api.get('/exams', { params })
    return response.data
  },

  /**
   * Fetch a single exam by ID with all questions
   * @param {string} examId - The exam ID
   * @returns {Promise<Object>} Full exam with questions
   */
  async getExamById(examId) {
    const response = await api.get(`/exams/${examId}`)
    return response.data
  },
}

export default api
