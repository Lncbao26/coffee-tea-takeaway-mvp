# Coffee & Tea Takeaway – Frontend (MVP)

## Chạy dự án
```bash
npm install
npm start        # chạy cùng lúc API giả (cổng 3001) và web (cổng 5173)
```
Mở http://localhost:5173 → đăng nhập bằng `demo@cafe.com` / `123456`.

## Thư viện dùng
| Thư viện | Dùng để |
|---|---|
| react-router-dom | chuyển trang (/login, /) |
| antd (Ant Design) | form, card, nút... có sẵn, đỡ viết CSS |
| axios | gọi API |
| json-server | tạo API giả từ file `db.json` |

## Cấu trúc
```
src/
  api/          gọi API (axiosClient, authApi, productApi)
  context/      AuthContext – lưu người đang đăng nhập
  components/   AppLayout, ProtectedRoute, ProductCard
  pages/        LoginPage, ProductListPage
  App.jsx       khai báo các route
```
Đổi địa chỉ API ở file `.env` (`VITE_API_URL`). Thêm/sửa sản phẩm trong `db.json`.

> Lưu ý: đăng nhập bằng json-server chỉ để học. Khi có backend thật, sửa `authApi.js` để gọi API đăng nhập và lưu token.
