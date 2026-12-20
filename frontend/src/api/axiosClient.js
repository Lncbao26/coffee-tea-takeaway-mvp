import axios from 'axios'

// Một "người đưa thư" dùng chung. Địa chỉ API đọc từ file .env nên không viết cứng trong code.
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

export default axiosClient
