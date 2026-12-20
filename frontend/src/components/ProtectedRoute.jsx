import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Bọc quanh trang cần đăng nhập. Chưa đăng nhập thì chuyển về /login.
// (Hiện chưa dùng vì khách xem thực đơn tự do; để dành cho giỏ hàng, đơn hàng.)
export default function ProtectedRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}
