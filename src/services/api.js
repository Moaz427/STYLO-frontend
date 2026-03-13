import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:8000/api',
});

export const getFeaturedProducts = () => API.get('/products/featured');
export const getProducts = (params) => API.get('/products', { params });
export const getProduct = (id) => API.get(`/products/${id}`);
export const getCategories = () => API.get('/categories');
export const placeOrder = (data) => API.post('/orders', data);