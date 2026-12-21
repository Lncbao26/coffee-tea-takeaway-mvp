// Trạng thái đơn hàng. Chuỗi phải khớp đúng với cột `status` trong database.
export const ORDER_STATUS = {
  WAITING_PAYMENT: 'Chờ thanh toán', // đơn VietQR mới đặt
  WAITING: 'Chờ xử lý', // đơn tiền mặt mới đặt
  PAID: 'Đã thanh toán', // VietQR đã nhận được tiền
  APPROVED: 'Đã duyệt',
  DONE: 'Hoàn thành',
  CANCELLED: 'Đã hủy',
}

export const STATUS_COLORS = {
  [ORDER_STATUS.WAITING_PAYMENT]: 'orange',
  [ORDER_STATUS.WAITING]: 'gold',
  [ORDER_STATUS.PAID]: 'cyan',
  [ORDER_STATUS.APPROVED]: 'blue',
  [ORDER_STATUS.DONE]: 'green',
  [ORDER_STATUS.CANCELLED]: 'red',
}

// Ở mỗi trạng thái, admin được chuyển đơn sang bước nào tiếp theo.
export const NEXT_ACTIONS = {
  [ORDER_STATUS.WAITING_PAYMENT]: { label: 'Xác nhận đã trả tiền', status: ORDER_STATUS.PAID },
  [ORDER_STATUS.WAITING]: { label: 'Duyệt đơn', status: ORDER_STATUS.APPROVED },
  [ORDER_STATUS.PAID]: { label: 'Duyệt đơn', status: ORDER_STATUS.APPROVED },
  [ORDER_STATUS.APPROVED]: { label: 'Hoàn thành', status: ORDER_STATUS.DONE },
}
