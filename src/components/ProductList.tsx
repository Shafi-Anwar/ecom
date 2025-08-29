import React, { useEffect, useState } from 'react';
import { fetchProducts } from '../services/api';
import { addToCart } from '@/redux/cartSlice';
import { useDispatch } from 'react-redux';
type Product = {
  _id: string;
  name: string;
  price: number;
};

const ProductList = () => {
const dispatch = useDispatch(); 
  const [products, setProducts] = useState<Product[]>([]);
  const handleAddToCart = (productId: string) => {
      dispatch(addToCart(productId)); 
    }
  useEffect(() => {
    const getProducts = async () => {
      const { data } = await fetchProducts();
      setProducts(data);
    };
    getProducts();
  }, []);

  return (
    <div>
      {products.map((product) => (
        <div key={product._id}>
          <h3>{product.name}</h3>
          <p>{product.price}</p>
          <button className='bg-black p-4 rounded-lg focus:bg-gray-800 cursor-pointer' onClick={()=> handleAddToCart(product._id)}>Add To Cart</button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;