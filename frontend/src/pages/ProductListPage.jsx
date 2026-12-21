import { useEffect, useState } from 'react'
import { Row, Col, Input, Typography, Empty, Spin, Segmented, Select } from 'antd'
import { getDrinks } from '../api/drinksApi'
import ProductCard from '../components/ProductCard'
import { CATEGORY_OPTIONS } from '../constants/categories'

const CATEGORY_FILTERS = [{ label: 'Tất cả', value: 'all' }, ...CATEGORY_OPTIONS]

const PRICE_OPTIONS = [
  { label: 'Tất cả', value: 'all' },
  { label: 'Dưới 39k', value: 'low' },
  { label: '39k – 49k', value: 'mid' },
  { label: 'Từ 49k', value: 'high' },
]

// [min, max): giá >= min và < max
const PRICE_RANGES = {
  all: [0, Infinity],
  low: [0, 39000],
  mid: [39000, 49000],
  high: [49000, Infinity],
}

const SORT_OPTIONS = [
  { label: 'Mặc định', value: 'default' },
  { label: 'Giá thấp đến cao', value: 'price-asc' },
  { label: 'Giá cao đến thấp', value: 'price-desc' },
  { label: 'Tên A-Z', value: 'name' },
]

const SORTERS = {
  default: () => 0,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name),
}

export default function ProductListPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [keyword, setKeyword] = useState('')
  const [category, setCategory] = useState('all')
  const [priceRange, setPriceRange] = useState('all')
  const [sortBy, setSortBy] = useState('default')

  useEffect(() => {
    getDrinks()
      .then(setProducts)
      .catch((error) => console.error('Lỗi khi tải sản phẩm:', error))
      .finally(() => setLoading(false))
  }, [])

  const [minPrice, maxPrice] = PRICE_RANGES[priceRange]

  const visible = products
    .filter((p) =>
      (category === 'all' || p.category === category) &&
      p.price >= minPrice && p.price < maxPrice &&
      p.name.toLowerCase().includes(keyword.toLowerCase())
    )
    .sort(SORTERS[sortBy])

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
        <div style={{ maxWidth: '100%', overflowX: 'auto' }}>
          <Segmented 
          options={CATEGORY_FILTERS} 
          value={category} 
          onChange={setCategory} />
        </div>
        <div style={{ maxWidth: '100%', overflowX: 'auto' }}>
          <Segmented 
          options={PRICE_OPTIONS} 
          value={priceRange} 
          onChange={setPriceRange} />
        </div>
        <Select options={SORT_OPTIONS} value={sortBy} onChange={setSortBy} />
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