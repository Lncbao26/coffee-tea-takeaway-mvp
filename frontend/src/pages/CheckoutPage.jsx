import { Result, Card, Typography, Form, Input, Radio, Button, Empty, Image, Alert } from "antd"
import { createOrder } from "../api/orderAPI"
import { useAuth } from "../context/AuthContext"
import { useCart } from "../context/CartContext"
import { useState } from "react"
import { Link } from "react-router-dom"


const ORDER_TYPE_OPTIONS = ['Nhận tại quầy', 'Mang đi']
const PAYMENT_OPTIONS = ['VietQR', 'Tiền mặt']

export default function CheckoutPage(){
    const {items, totalAmount, clearCart} = useCart()
    const {user, addPoints} = useAuth()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [result, setResult] = useState(null) // kết quả sau khi đặt xong

    const handleFinish = async (values) => {
        setLoading(true)
        setError('')
        try {
            const data = await createOrder({
                user_id: user?.id ?? null,
                ...values,
                items: items.map(({ name, price, quantity }) => ({ name, price, quantity })),//BE chỉ cần 3 (name, price, quantity)
                total_amount: totalAmount,
            })
            console.log('Kết quả đặt hàng:', data)
            // Cùng công thức với BE: 1.000đ = 1 điểm, chỉ tính khi đã đăng nhập
            const earnedPoints = user ? Math.floor(totalAmount / 1000) : 0
            if (earnedPoints > 0) addPoints(earnedPoints)
            setResult({ ...data, payment_method: values.payment_method, total: totalAmount, earnedPoints })
            clearCart()
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }
    if(result)
        return (
            <Result
                status="success"
                title="Đặt hàng thành công!"
                subTitle={`Mã đơn hàng: ${result.order_code}`}
                extra={
                    <>
                {user?.role === 'CUSTOMER' && result.earnedPoints > 0 && (
                    <Typography.Paragraph strong>
                        Bạn được cộng {result.earnedPoints} điểm. Tổng điểm: {user.points}
                    </Typography.Paragraph>
                )}
                {result.payment_method === 'VietQR' && (
                    <div style={{ marginBottom: 24 }}>
                        <Typography.Paragraph>
                        Quét mã để thanh toán {result.total}đ:
                        </Typography.Paragraph>
                        <Image src={result.qr_url} width={240} />
                    </div>
                )}
                <Link to="/">
                <Button type="primary">Về thực đơn</Button>
                </Link>
                    </>
                }
            />
        )
    // 2) Chưa đặt mà giỏ trống
        if (items.length === 0) {
            return (
            <div style={{ padding: 24 }}>
                <Empty description="Giỏ hàng đang trống">
                <Link to="/">
                    <Button type="primary">Xem thực đơn</Button>
                </Link>
                </Empty>
            </div>
            )
        }
        // 3) Form nhập thông tin
    return (
        <div style={{ padding: 24, display: 'grid', placeItems: 'center' }}>
        <Card style={{ width: 460, maxWidth: '100%' }}>
            <Typography.Title level={3}>Thông tin đặt hàng</Typography.Title>
            <Typography.Paragraph>
            {items.length} món, tổng <b>{totalAmount}đ</b>
            </Typography.Paragraph>
            <Typography.Paragraph type="secondary">
            {user
                ? user.role === 'CUSTOMER' && `Đơn này được cộng ${Math.floor(totalAmount / 1000)} điểm.`
                : <><Link to="/login">Đăng nhập</Link> để tích điểm cho đơn này.</>}
            </Typography.Paragraph>

            {error && <Alert type="error" title={error} showIcon style={{ marginBottom: 16 }} />}

            <Form
            layout="vertical"
            onFinish={handleFinish}
            initialValues={{
                customer_name: user?.full_name,
                customer_phone: user?.phone,
                order_type: ORDER_TYPE_OPTIONS[0],
                payment_method: PAYMENT_OPTIONS[0],
            }}
            >
            <Form.Item 
                label="Họ và tên" 
                name="customer_name" 
                rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}>
                <Input />
            </Form.Item>
            <Form.Item 
                label="Số điện thoại" 
                name="customer_phone" 
                rules={[{ required: true, message: 'Vui lòng nhập số điện thoại' }]}>
                <Input />
            </Form.Item>
            <Form.Item label="Hình thức nhận hàng" name="order_type">
                <Radio.Group options={ORDER_TYPE_OPTIONS} />
            </Form.Item>
            <Form.Item label="Thanh toán" name="payment_method">
                <Radio.Group options={PAYMENT_OPTIONS} />
            </Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
                Xác nhận đặt hàng
            </Button>
            </Form>
        </Card>
        </div>
    )
}