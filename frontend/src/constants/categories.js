// Danh sách loại món dùng chung cho cả trang khách và trang admin.
// `value` phải khớp đúng với cột `category` trong database. Thêm loại mới thì chỉ sửa ở đây.
export const CATEGORY_OPTIONS = [
  { label: 'Cà phê', value: 'Coffee' },
  { label: 'Trà', value: 'Tea' },
  { label: 'Bánh mỳ', value: 'Bánh mỳ' },
  { label: 'Bánh ngọt', value: 'Bánh ngọt' },
  { label: 'Đồ ăn nhanh', value: 'Đồ ăn nhanh' },
]

export const getCategoryLabel = (value) =>
  CATEGORY_OPTIONS.find((c) => c.value === value)?.label ?? value
