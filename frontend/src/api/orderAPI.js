import axios from "axios";
import axiosClient from "./axiosClient";

export async function createOrder(order) {
    try {
        const { data } = await axiosClient.post('/api/orders', order)
        return data
    } catch (err) {
        throw new Error(err.response?.data?.error ?? 'Không kết nối được máy chủ.')
    }
}