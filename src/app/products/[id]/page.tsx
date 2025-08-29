'use client';

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/app/store";
import { fetchProductById } from "@/redux/productSlice";

const ProductDetailPage = () => {
  const { id } = useParams(); 
  const dispatch = useDispatch<AppDispatch>();
  const { product, loading, error } = useSelector(
    (state: RootState) => state.products
  );

  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(Number(id)));
    }
  }, [dispatch, id]);

  if (loading) return <p className="text-center mt-10">Loading product...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;
  if (!product) return <p className="text-center mt-10">Product not found</p>;

  return (
    <div className="container mx-auto p-4">
      <div className="flex flex-col md:flex-row gap-6">
        <img
          src={product.image}
          alt={product.name}
          className="w-full md:w-1/2 h-auto object-cover rounded"
        />
        <div className="md:w-1/2">
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="mt-4 text-gray-700">{product.description}</p>
          <p className="mt-6 text-2xl font-semibold">${product.price}</p>
        </div>

      </div>
        <button className="bg-black cursor-pointer text-white font-bold py-2 px-4 rounded mt-8">Add To Cart</button>
    </div>
  );
};

export default ProductDetailPage;
