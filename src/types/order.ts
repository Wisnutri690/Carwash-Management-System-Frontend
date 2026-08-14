import type { Customer } from "./customer";

export type OrderStatus = "WAITING" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
export type PaymentStatus = "UNPAID" | "PAID";
export type PaymentMethod = "CASH" | "QRIS" | "TRANSFER";

export interface Vehicle {
    id: number;
    plateNumber: string;
    brand: string;
    model: string;
    color?: string;
    year?: number;
    customerId: number;
}

export interface Staff {
    id: number;
    name: string;
    phone?: string;
    isActive: boolean;
}

export interface Service {
    id: number;
    name: string;
    description?: string;
    price: number;
    duration: number;
    isActive: boolean;
}

export interface OrderItem {
    id: number;
    orderId: number;
    serviceId: number;
    quantity: number;
    price: number;
    subtotal: number;
    service: Service;
}
export interface Order {
    id: number;
    customerId: number;
    customer: Customer;
    vehicleId: number;
    vehicle: Vehicle;
    adminId: number;
    staffId: number;
    staff: Staff;
    orderItems: OrderItem[];
    status: OrderStatus;
    paymentStatus: PaymentStatus;
    paymentMethod?: PaymentMethod;
    totalPrice: number;
    notes?: string;
    checkInTime: string;
    completedAt?: string;
    createdAt: string;
    updatedAt: string;
}
export interface OrderResponse {
    success: boolean;
    message: string;
    data: Order[];
}
