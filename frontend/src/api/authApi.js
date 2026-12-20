import axiosClient from './axiosClient'

// Gọi /users?email=...&password=... ; tìm thấy thì trả về người dùng, không thì trả về null.
// (Chỉ để học. Backend Spring Boot thật sẽ kiểm tra mật khẩu ở server và trả về token.)
export async function login(phone, password) {
 try {
    const { data } = await axiosClient.post('/api/login', { phone, password })
    return data.user
  } catch (err) {
    if (err.response?.status === 401) return null // sai SĐT hoặc mật khẩu
    throw err // lỗi khác (mất mạng, BE tắt...) để LoginPage xử lý
  }
}

export async function register(full_name,phone,password) {
  const {data} =await axiosClient.post('/api/register',{full_name,phone, password})
  return data.user
}