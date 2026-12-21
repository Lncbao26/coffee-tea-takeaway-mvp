import { Card, Tag, Typography,Button, message } from 'antd'
import CardMeta from 'antd/es/card/CardMeta'
import { useCart } from '../context/CartContext'

const CATEGORY_LABELS = {
  Coffee: 'Cà phê',
  Tea: 'Trà',
  Other: 'Khác',
}
// Hiển thị 1 sản phẩm. Dữ liệu cha truyền xuống qua props: { product }.
export default function ProductCard({ product }) {
   const {addToCart} = useCart()

   const handleAdd = () => {
    addToCart(product)
    message.success(`Đã thêm ${product.name} vào giỏ`)
  }

  return (
    <Card
      hoverable
      cover={<img 
        src={product.image} 
        alt={product.name} 
        style={{ height: 180, objectFit: 'cover' }} 
        
        />}
    >
      <Card.Meta title={product.name} description={product.category === 'Coffee' ? 'Cà phê' : 'Trà'} />
      

      <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography.Text strong>{product.price}đ</Typography.Text>
        <Tag>{CATEGORY_LABELS[product.category] ?? 'Khác'}</Tag>
      </div>

       <Button type="primary" block style={{ marginTop: 12 }} onClick={handleAdd}>
        Thêm vào giỏ
      </Button>

    </Card>
  )
}

