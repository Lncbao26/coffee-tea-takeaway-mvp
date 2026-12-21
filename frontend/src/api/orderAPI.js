import axiosClient from "./axiosClient";

export async function createOrder(order) {
    try {
        const { data } = await axiosClient.post('/api/orders', order)
        return data
    } catch (err) {
        throw new Error(err.response?.data?.error ?? 'Không kết nối được máy chủ.')
    }
}

export async function getOrders() {
    const { data } = await axiosClient.get('/api/orders')
    return data
}

export async function updateOrderStatus(id, status) {
    const { data } = await axiosClient.put(`/api/orders/${id}/status`, { status })
    return data
}
