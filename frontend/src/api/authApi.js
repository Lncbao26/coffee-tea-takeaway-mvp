import axiosClient from './axiosClient'

// Gửi SĐT + mật khẩu lên server. Đúng thì trả về người dùng, sai thì trả về null.
export async function login(phone, password) {
 try {
    const { data } = await axiosClient.post('/api/login', { phone, password })
    return data.user
  } catch (err) {
    if (err.response?.status === 401) return null // sai SĐT hoặc mật khẩu
    throw err // lỗi khác (mất mạng, BE tắt...) để LoginPage xử lý
  }
}

export async function register(full_name, phone, password) {
  try {
    const { data } = await axiosClient.post('/api/register', { full_name, phone, password })
    return data.user
  } catch (err) {
    // lấy đúng câu lỗi server trả về, ví dụ "Số điện thoại này đã được đăng ký!"
    throw new Error(err.response?.data?.error ?? 'Không kết nối được máy chủ.')
  }
}
