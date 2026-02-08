'use client';

interface ProductCardProps {
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  imageUrl?: string; // optional
  isActive: boolean;
}

export default function ProductCard({
  name,
  description,
  price,
  stock,
  category,
  imageUrl,
  isActive,
}: ProductCardProps) {
  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-lg text-white w-full max-w-sm mx-auto">
      {/* Display product image or fallback */}
      <img
        src={imageUrl || 'https://placehold.co/400x300'}
        alt={name}
        className="w-full h-48 object-cover rounded mb-4"
      />

      <h3 className="text-xl font-bold mb-2">{name}</h3>
      <p className="text-gray-300 mb-2">{description}</p>
      <p className="font-semibold mb-1">Price: ${price}</p>
      <p className="mb-1">Stock: {stock}</p>
      <p className="mb-2">Category: {category}</p>
      <span className={`font-medium ${isActive ? 'text-green-500' : 'text-red-500'}`}>
        {isActive ? 'Active' : 'Inactive'}
      </span>

      <button
        className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded"
        onClick={() => console.log(`Order clicked for product: ${name}`)}
      >
        Order
      </button>
    </div>
  );
}
