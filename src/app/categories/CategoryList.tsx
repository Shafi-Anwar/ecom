"use client";

import { useDispatch, useSelector } from "react-redux";
import { deleteCategory, fetchCategories } from "@/redux/categorySlice";
import { RootState, AppDispatch } from "@/app/store";
import { useEffect } from "react";

type Props = {
  onEdit: (category: any) => void;
};

export default function CategoryList({ onEdit }: Props) {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading, error } = useSelector(
    (state: RootState) => state.categories
  );

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this category?")) {
      dispatch(deleteCategory(id));
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 to-white p-6 rounded-xl shadow-md">
      <h3 className="text-2xl font-semibold text-slate-800 mb-6 flex items-center gap-2">
        📋 Category List
      </h3>

      {loading && (
        <div className="text-gray-600 animate-pulse">Loading categories...</div>
      )}

      {error && (
        <div className="text-red-500 font-semibold">Error: {error}</div>
      )}

      {!loading && items.length === 0 && (
        <p className="text-gray-500 italic">No categories found. Try adding one!</p>
      )}

      <ul className="grid gap-4">
        {items.map((cat: any) => (
          <li
            key={cat.id}
            className="flex justify-between items-start p-5 bg-white border border-slate-200 rounded-2xl shadow hover:shadow-lg transition duration-300"
          >
            <div className="space-y-1">
              <p className="text-lg font-medium text-gray-800">{cat.name}</p>
              <p className="text-sm text-gray-500">Slug: {cat.slug}</p>
              {cat.description && (
                <p className="text-sm text-gray-600 italic">{cat.description}</p>
              )}
              {cat.parent_id && (
                <p className="text-xs text-gray-400">
                  Parent ID: {cat.parent_id}
                </p>
              )}
              <p className="text-xs text-gray-400">
                Active: <span className={cat.active === 1 ? "text-green-600" : "text-red-600"}>{cat.active === 1 ? "Yes" : "No"}</span>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:items-center mt-3 sm:mt-0">
              <button
                onClick={() => onEdit(cat)}
                className="px-4 py-2 text-sm font-semibold bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 transition"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(cat.id)}
                className="px-4 py-2 text-sm font-semibold bg-red-500 text-white rounded-xl hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
