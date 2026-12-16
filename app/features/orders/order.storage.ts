import type { Order, OrderStatus } from "./order.type";

const ORDERS_STORAGE_KEY = "customer-orders"

export function saveOrder(order: Order): void{
    const orders = getOrders()
    
    const updatedOrders = [...orders, order]

    localStorage.setItem(
        ORDERS_STORAGE_KEY, JSON.stringify(updatedOrders)
    )
}


export function getOrders(): Order[]{
    const storedOrders = localStorage.getItem(ORDERS_STORAGE_KEY)
    if(!storedOrders){
        return []
    }
    try{
        return JSON.parse(storedOrders) as Order[];
    }catch{
        return []
    }
}


export function getOrderById(id: string): Order | undefined {
    const orders = getOrders();
    return orders.find((order)=> order.id === id)
}


export function updateOrderStatus(
    id: string,
    status: OrderStatus
):void {
    const orders = getOrders();
    
    const updatedOrders = orders.map((order) => order.id=== id ? {...order, status} : order);

    localStorage.setItem(
        ORDERS_STORAGE_KEY,
        JSON.stringify(updatedOrders)
    )
}