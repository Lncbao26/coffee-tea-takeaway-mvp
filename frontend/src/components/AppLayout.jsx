import { Layout, Typography, Button, Space,Badge, Tag } from 'antd'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

const { Header, Content } = Layout

// Khung chung: thanh trên cùng + vùng nội dung. <Outlet /> là chỗ trang con hiện ra.
export default function AppLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  // const cart = useCart()
  // const totalQuantity = cart.totalQuantity
  const { totalQuantity } = useCart()


  const handleLogout = () => {
    logout()
    navigate('/') // đăng xuất xong ở lại thực đơn
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* flexWrap + height auto: màn hình hẹp thì các nút tự xuống dòng */}
      <Header style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', height: 'auto', minHeight: 64, paddingInline: 16 }}>
        <Link to="/">
          <Typography.Title level={4} style={{ color: '#fff', margin: 0 }}>
            Coffee & Tea Takeaway
          </Typography.Title>
        </Link>

        <Space wrap>
          <Badge count={totalQuantity}>
            <Button onClick={() => navigate('/cart')}>Giỏ hàng</Button>
          </Badge>
          {
            user?.role==="ADMIN" && (
              <>
                <Button onClick={()=>navigate("/admin/drinks")}> Quản lý món</Button>
                <Button onClick={()=>navigate("/admin/orders")}> Quản lý đơn</Button>
              </>
            )
          }
          {user ? (
            <>
              <Typography.Text style={{ color: '#fff' }}>Xin chào, {user.full_name}</Typography.Text>
              {user.role === 'CUSTOMER' && <Tag color="gold">{user.points ?? 0} điểm</Tag>}
              <Button onClick={handleLogout}>Đăng xuất</Button>
            </>
          ) : (
            <Button onClick={() => navigate('/login')}>Đăng nhập</Button>
          )}
        </Space>
      </Header>

      <Content style={{ maxWidth: 1100, width: '100%', margin: '0 auto' }}>
        <Outlet />
      </Content>
    </Layout>
  )
}
