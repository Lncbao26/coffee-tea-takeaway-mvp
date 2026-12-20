import { use, useEffect, useState } from 'react'
import { Row, Col, Input, Typography, Empty, Spin, Segmented } from 'antd'
import { getDrinks } from '../api/drinksApi'
import ProductCard from '../components/ProductCard'

// label = chữ hiện cho người dùng, value = giá trị dùng trong code.
// value của "Cà phê" và "Trà" phải khớp với trường category trong db.json.
// 'all' là giá trị riêng của mình, nghĩa là "không lọc".
const CATEGORY_OPTIONS = [
  { label: 'Tất cả', value: 'all' },
  { label: 'Cà phê', value: 'Coffee' },
  { label: 'Trà', value: 'Tea' },
]
const PRICE_OPTIONS =[
  { label: 'tat ca', value:'all'},
  { label: 'duoi 39k', value:'low'},
  { label: 'duoi 49k', value:'mid'},
  { label: 'tren 50k', value:'high'},
]
export default function ProductListPage() {
  const [products, setProducts] = useState([]) // danh sách gốc từ API
  const [loading, setLoading] = useState(true) // đang tải?
  const [keyword, setKeyword] = useState('') // chữ đang gõ trong ô tìm kiếm

  const [selectedCategory, setSelectedCategory] = useState('all') // loại đang chọn

  const [priceRange, setPriceRange] =useState("all")


  // Chạy 1 lần khi trang vừa hiện ra: gọi API lấy sản phẩm.
  useEffect(() => {
    getDrinks()
      .then(setProducts)
      .catch((error) => console.error('Lỗi khi tải sản phẩm:', error))
      .finally(() => setLoading(false))
  }, [])

  // Lọc: món chỉ hiện khi ĐÚNG LOẠI và ĐÚNG TỪ KHÓA.
  const visible = products.filter((p) => 
    (selectedCategory === 'all' || p.category === selectedCategory) &&
    ( priceRange === "all" ||
    (priceRange ==="low" && p.price <39000)||
     (priceRange ==="mid" && p.price >39000 && p.price<49000)||
     (priceRange ==="high" && p.price >49000)) &&
     p.name.toLowerCase().includes(keyword.toLowerCase())
  )

  return (
    <div style={{ padding: 24 }}>
      <Typography.Title level={3}>Thực đơn</Typography.Title>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 24 }}>
        <Input.Search
          placeholder="Tìm đồ uống..."
          allowClear
          onChange={(e) => setKeyword(e.target.value)}
          style={{ maxWidth: 320 }}
        />
        <Segmented
          options={CATEGORY_OPTIONS}
          value={selectedCategory}
          onChange={setSelectedCategory}
        />
        <Segmented
          options={PRICE_OPTIONS}
          value={priceRange}
          onChange={setPriceRange}
        />
      </div>

      {loading && <Spin size="large" />}
      {!loading && visible.length === 0 && <Empty description="Không tìm thấy đồ uống phù hợp" />}

      <Row gutter={[16, 16]}>
        {visible.map((p) => (
          <Col key={p.id} xs={24} sm={12} md={8}>
            <ProductCard product={p} />
          </Col>
        ))}
      </Row>
    </div>
  )
}
