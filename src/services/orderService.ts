import api from "../config/api";
import type { Order, OrderResponse } from "../types/order";

export const getOrders = async (): Promise<Order[]> => {
    const response = await api.get<OrderResponse>("/orders");
    return response.data.data;
};