import { useEffect, useState } from 'react'
import { Table, Button, Typography, Tag, Space, Popconfirm, Segmented, message } from 'antd'
import { getOrders, updateOrderStatus } from '../api/orderAPI'
import { ORDER_STATUS, STATUS_COLORS, NEXT_ACTIONS } from '../constants/orderStatus'

const FILTERS = ['Tất cả', ...Object.values(ORDER_STATUS)]
const REFRESH_MS = 10000 // tự tải lại để thấy đơn mới và đơn vừa thanh toán

const formatMoney = (value) => `${Number(value).toLocaleString('vi-VN')}đ`
// SQLite lưu giờ UTC dạng "YYYY-MM-DD HH:mm:ss" -> đổi sang giờ máy người xem
const formatTime = (value) => new Date(`${value.replace(' ', 'T')}Z`).toLocaleString('vi-VN')

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState(FILTERS[0])
  const [updatingId, setUpdatingId] = useState(null)

  const loadOrders = async () => {
    try {
      setOrders(await getOrders())
    } catch (err) {
      console.error(err)
      message.error({ content: 'Không tải được danh sách đơn', key: 'load-orders' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadOrders()
    const timer = setInterval(loadOrders, REFRESH_MS)
    return () => clearInterval(timer) // rời trang thì dừng tự tải
  }, [])

  const changeStatus = async (order, status) => {
    setUpdatingId(order.id)
    try {
      await updateOrderStatus(order.id, status)
      message.success(`Đơn ${order.order_code}: ${status}`)
      await loadOrders()
    } catch (err) {
      console.error(err)
      message.error('Không cập nhật được trạng thái đơn')
    } finally {
      setUpdatingId(null)
    }
  }

  const columns = [
    { title: 'Mã đơn', dataIndex: 'order_code' },
    { title: 'Thời gian', dataIndex: 'created_at', render: formatTime },
    {
      title: 'Khách hàng',
      render: (_, order) => (
        <>
          <div>{order.customer_name}</div>
          <Typography.Text type="secondary">{order.customer_phone}</Typography.Text>
        </>
      ),
    },
    { title: 'Nhận hàng', dataIndex: 'order_type' },
    { title: 'Thanh toán', dataIndex: 'payment_method' },
    { title: 'Tổng tiền', dataIndex: 'total_amount', render: formatMoney },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      render: (status) => <Tag color={STATUS_COLORS[status]}>{status}</Tag>,
    },
    {
      title: 'Thao tác',
      fixed: 'end', // luôn thấy nút duyệt dù bảng phải cuộn ngang
      render: (_, order) => {
        const next = NEXT_ACTIONS[order.status]
        if (!next) return null // đơn đã hoàn thành hoặc đã hủy
        const busy = updatingId === order.id
        return (
          <Space>
            <Button type="primary" loading={busy} onClick={() => changeStatus(order, next.status)}>
              {next.label}
            </Button>
            <Popconfirm
              title={`Hủy đơn ${order.order_code}?`}
              okText="Hủy đơn"
              cancelText="Không"
              onConfirm={() => changeStatus(order, ORDER_STATUS.CANCELLED)}
            >
              <Button danger disabled={busy}>Hủy</Button>
            </Popconfirm>
          </Space>
        )
      },
    },
  ]

  const itemColumns = [
    { title: 'Tên món', dataIndex: 'drink_name' },
    { title: 'Số lượng', dataIndex: 'quantity' },
    { title: 'Đơn giá', dataIndex: 'price', render: formatMoney },
    { title: 'Thành tiền', render: (_, item) => formatMoney(item.price * item.quantity) },
  ]

  const visible = filter === FILTERS[0] ? orders : orders.filter((o) => o.status === filter)

  return (
    <div style={{ padding: 24 }}>
      <Typography.Title level={3}>Quản lý đơn hàng</Typography.Title>
      <Space wrap style={{ marginBottom: 16 }}>
        <Segmented options={FILTERS} value={filter} onChange={setFilter} />
        <Button onClick={loadOrders}>Tải lại</Button>
      </Space>
      <Table
        columns={columns}
        dataSource={visible}
        rowKey="id"
        loading={loading}
        pagination={{ pageSize: 10 }}
        scroll={{ x: 'max-content' }}
        expandable={{
          expandedRowRender: (order) => (
            <Table columns={itemColumns} dataSource={order.items} rowKey="id" pagination={false} size="small" />
          ),
        }}
      />
    </div>
  )
}
