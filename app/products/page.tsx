'use client';

import ProductCard from '@/components/product/ProductCard';
import { useProducts } from '@/lib/hooks/useProducts';

export default function ProductsPage() {
  const { products, loading } = useProducts();

  if (loading) return <p className="text-white text-center py-12">Loading products...</p>;

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center text-white">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            name={p.name}
            description={p.description}
            price={p.price}
            stock={p.stock}
            imageUrl={p.imageUrl}
            category={p.category}
            isActive={p.isActive}
          />
        ))}
      </div>
    </div>
  );
}
