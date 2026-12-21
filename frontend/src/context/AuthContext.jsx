import { createContext, useContext, useState } from 'react'

// Context = "kho chung": đặt dữ liệu vào một lần, component nào cũng lấy được.
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  // Đọc người dùng đã lưu từ localStorage để F5 không bị đăng xuất.
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user')
    return saved ? JSON.parse(saved) : null
  })

  const saveLogin = (userData) => {
    // Tách password ra, không lưu mật khẩu vào trình duyệt.
    const { password, ...safeUser } = userData
    localStorage.setItem('user', JSON.stringify(safeUser))
    setUser(safeUser)
  }

  const logout = () => {
    localStorage.removeItem('user')
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, saveLogin, logout }}>{children}</AuthContext.Provider>
}

// Đường tắt: ở component nào cũng viết const { user } = useAuth()
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext)
