import api from "./api";

const createOrder = (items) => {
    // Items should be an array of { productId, quantity }
    return api.post("/orders", { items });
};

const getMyOrders = () => {
    return api.get("/orders");
};

const OrderService = {
    createOrder,
    getMyOrders,
};

export default OrderService;
