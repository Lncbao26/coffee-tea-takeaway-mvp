import { Routes, Route } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import LoginPage from './pages/LoginPage'
import ProductListPage from './pages/ProductListPage'
import RegisterPage from './pages/RegisterPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import AdminDrinksPage from './pages/AdminDrinksPage'
import AdminOrdersPage from './pages/AdminOrdersPage'
import ProtectedRoute from './components/ProtectedRoute'

// "Bản đồ" các trang: URL nào thì hiện trang nào.
export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path='/register' element={<RegisterPage />}/>
      {/* AppLayout là khung chung (thanh trên cùng). Các trang con hiện trong <Outlet /> của nó. */}
      <Route element={<AppLayout />}>
        <Route path="/" element={<ProductListPage />} />
        <Route path='/cart' element={<CartPage/>}/>
        <Route path='/checkout' element={<CheckoutPage/>}/>
        <Route path="/admin/drinks" element={<ProtectedRoute role="ADMIN"><AdminDrinksPage /></ProtectedRoute>} />
        <Route path="/admin/orders" element={<ProtectedRoute role="ADMIN"><AdminOrdersPage /></ProtectedRoute>} />
      </Route>
    </Routes>
  )
}
