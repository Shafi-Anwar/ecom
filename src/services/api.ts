import axios from 'axios';

const API = axios.create({ baseURL: 'https://acesoftech.co.in/API/ecom4/products-api.php/' });

export const fetchProducts = () => API.get('/products');