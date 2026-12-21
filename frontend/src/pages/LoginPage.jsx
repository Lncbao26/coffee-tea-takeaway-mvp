import { useState } from 'react'
import { Card, Form, Input, Button, Alert, Typography} from 'antd'
import { useNavigate, Link } from 'react-router-dom'
import { login } from '../api/authApi'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const { saveLogin } = useAuth() // hook phải nằm TRONG hàm component
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Form của Ant Design kiểm tra dữ liệu xong mới gọi hàm này.
  const handleFinish = async ({ phone, password }) => {
    setLoading(true)
    setError('')
    try {
      const found = await login(phone, password)
      if (!found) {
        setError('SĐT hoặc mật khẩu không đúng.')
        return
      }
      saveLogin(found) // lưu người dùng vào kho chung
      navigate('/') // rồi chuyển về thực đơn
    } catch (err) {
      console.error(err) // để xem lỗi thật trong Console (F12)
      setError('Không kết nối được máy chủ.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 16 }}>
      <Card style={{ width: 380 }}>
        <Typography.Title level={3}>Đăng nhập</Typography.Title>
        <Typography.Paragraph type="secondary">Thử: admin / 123456</Typography.Paragraph>

        {error && <Alert type="error" title={error} showIcon style={{ marginBottom: 16 }} />}

        <Form layout="vertical" onFinish={handleFinish}>
          <Form.Item
            label="so dien thoai"
            name="phone"
            rules={[
              { required: true, message: 'Vui lòng nhập SĐT' },
              //{ type: 'email', message: 'Email chưa đúng định dạng' },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Mật khẩu"
            name="password"
            rules={[{ required: true, message: 'Vui lòng nhập mật khẩu' }]}
          >
            <Input.Password />
          </Form.Item>
          <Button type="primary" htmlType="submit" block loading={loading}>
            Đăng nhập
          </Button>
         
        </Form>
         <Typography.Paragraph style={{ marginTop: 16, marginBottom: 0, textAlign: 'center' }}>
            Chưa có tài khoản? <Link to="/register">Đăng ký</Link>
          </Typography.Paragraph>
      </Card>
    </div>
  )
}
