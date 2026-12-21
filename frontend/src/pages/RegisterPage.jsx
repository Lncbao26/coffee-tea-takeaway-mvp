import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import { useNavigate, Link } from "react-router-dom"
import { register } from "../api/authApi"
import {Card,Typography,Form,Input,Button, Alert} from "antd"


export default function RegisterPage(){
    const [loading,setLoading] = useState(false)
    const [error,setError] = useState("")
    const {saveLogin} = useAuth()
    const navigate = useNavigate()

    const handleFinish = async ({full_name, phone, password})=>{
        setLoading(true)
        setError('')

        try {
            const newUser = await register(full_name, phone, password)
            saveLogin(newUser) // đăng ký xong tự đăng nhập luôn
            navigate('/')
        } catch (err) {
        setError(err.message) // hiện đúng câu lỗi từ hàm register
        } finally {
        setLoading(false)
        }
    }
    return(
       <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 16 }}>
      <Card style={{ width: 380 }}>
        <Typography.Title level={3}>Đăng ký</Typography.Title>

        {error && <Alert type="error" title={error} showIcon style={{ marginBottom: 16 }} />}

        <Form layout="vertical" onFinish={handleFinish}>
          <Form.Item 
            label="Họ và tên" 
            name="full_name" 
            rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}>
            <Input />
          </Form.Item>

          <Form.Item
            label="Số điện thoại"
            name="phone"
            rules={[
              { required: true, message: 'Vui lòng nhập số điện thoại' },
              { pattern: /^0\d{9}$/, message: 'Số điện thoại gồm 10 chữ số, bắt đầu bằng 0' },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Mật khẩu"
            name="password"
            rules={[
              { required: true, message: 'Vui lòng nhập mật khẩu' },
              { min: 6, message: 'Mật khẩu tối thiểu 6 ký tự' },
            ]}
          >
            <Input.Password />
          </Form.Item>

          <Button type="primary" htmlType="submit" block loading={loading}>
            Đăng ký
          </Button>
        </Form>

        <Typography.Paragraph style={{ marginTop: 16, marginBottom: 0, textAlign: 'center' }}>
          Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
        </Typography.Paragraph>
      </Card>
    </div>
    )
}