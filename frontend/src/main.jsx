import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ConfigProvider } from 'antd'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { CartProvider } from './context/CartContext.jsx'

// ConfigProvider: đổi màu chủ đạo của toàn bộ Ant Design ở MỘT chỗ duy nhất.
const theme = { token: { colorPrimary: '#2f5d50', borderRadius: 8 } }

createRoot(document.getElementById('root')).render(
  <ConfigProvider theme={theme}>
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
        <App />
      </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  </ConfigProvider>,
  
)
