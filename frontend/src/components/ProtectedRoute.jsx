import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Bọc quanh trang cần đăng nhập. Chưa đăng nhập thì chuyển về /login.
// (Hiện chưa dùng vì khách xem thực đơn tự do; để dành cho giỏ hàng, đơn hàng.)
// Truyền thêm role="ADMIN" nếu trang chỉ dành cho admin.
export default function ProtectedRoute({ children, role }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (role && user.role !== role) return <Navigate to="/" replace />
  return children
}
