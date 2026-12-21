# Hướng dẫn tìm code (FE)

## 1. Chức năng nằm ở đâu
Mọi đường dẫn đều nằm trong `src/`.

| Chức năng | Giao diện | Gọi API |
|---|---|---|
| Thực đơn, tìm kiếm, lọc, sắp xếp | `pages/ProductListPage.jsx` | `api/drinksApi.js` |
| Thẻ món | `components/ProductCard.jsx` | |
| Giỏ hàng | `pages/CartPage.jsx`, `context/CartContext.jsx` | |
| Đặt hàng, VietQR | `pages/CheckoutPage.jsx` | `api/orderAPI.js` |
| Đăng nhập, đăng ký | `pages/LoginPage.jsx`, `pages/RegisterPage.jsx` | `api/authApi.js` |
| Phiên đăng nhập, điểm | `context/AuthContext.jsx` | |
| Admin: thêm, sửa, xóa món | `pages/AdminDrinksPage.jsx` | `api/drinksApi.js` |
| Admin: duyệt đơn | `pages/AdminOrdersPage.jsx`, `constants/orderStatus.js` | `api/orderAPI.js` |
| Đường dẫn trang | `App.jsx` | |

Luồng chung: trang (`pages`) gọi hàm trong `api` → server → `setState` → giao diện vẽ lại.

## 2. Thêm loại sản phẩm
Mở `constants/categories.js`, thêm một dòng vào `CATEGORY_OPTIONS`:

    { label: 'Sinh tố', value: 'Sinh tố' },

Bộ lọc, thẻ món và form admin tự cập nhật. Không cần sửa database vì `category` là chữ tự do.

## 3. Thêm kiểu sắp xếp (`pages/ProductListPage.jsx`)
Thêm vào `SORT_OPTIONS`:

    { label: 'Tên Z-A', value: 'name-desc' },

Thêm vào `SORTERS`, cùng `value`:

    'name-desc': (a, b) => b.name.localeCompare(a.name),

## 4. Thêm khoảng giá (`pages/ProductListPage.jsx`)
Thêm vào `PRICE_OPTIONS`:

    { label: 'Dưới 20k', value: 'cheap' },

Thêm vào `PRICE_RANGES` (từ 0 đến dưới 20000):

    cheap: [0, 20000],

## 5. Tìm kiếm, lọc, sắp xếp trong bảng admin (`pages/AdminDrinksPage.jsx`)
Tìm theo tên:

    // 1) cạnh các useState khác
    const [keyword, setKeyword] = useState('')

    // 2) trong phần return, phía trên <Table>
    <Input.Search placeholder="Tìm món" allowClear onChange={(e) => setKeyword(e.target.value)} />

    // 3) sửa dataSource của <Table>
    dataSource={drinks.filter((d) => d.name.toLowerCase().includes(keyword.toLowerCase()))}

Sắp xếp theo giá: thêm vào cột `Giá`:

    sorter: (a, b) => a.price - b.price,

Lọc theo loại: thêm vào cột `Loại` (nhớ import `CATEGORY_OPTIONS`, file này đã có sẵn):

    filters: CATEGORY_OPTIONS.map((c) => ({ text: c.label, value: c.value })),
    onFilter: (value, drink) => drink.category === value,

## 6. CRUD món
| Thao tác | Hàm trong `api/drinksApi.js` | Nơi gọi trong `AdminDrinksPage.jsx` |
|---|---|---|
| Xem | `getDrinks` | `loadDrinks` |
| Thêm | `createDrink` | `handleSave` |
| Sửa | `updateDrink` | `handleSave` |
| Xóa | `deleteDrink` | `handleDelete` |

Thêm một trường mới (ví dụ "mô tả") thì BE phải thêm cột trong database và sửa API trước.
Sau đó FE thêm một `<Form.Item>` và một cột trong `columns`.
