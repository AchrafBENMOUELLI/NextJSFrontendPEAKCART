'use client';

import api from '../../lib/utils/axios';
import Button from '@/components/ui/Button';

export default function FormProductCard() {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget as any;

    try {
      await api.post('/product', {
        name: form.name.value,
        description: form.description.value,
        price: Number(form.price.value),
        stock: Number(form.stock.value),
        category: form.category.value,
        imageUrl: form.imageUrl.value || null,  // Send null if empty
        isActive: form.isActive.checked,
      });

      alert('Product created successfully!');
      form.reset(); // reset the form
    } catch (err: any) {
      console.error('Error creating product:', err.message);
      alert('Failed to create product');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-900 text-white p-6 rounded-lg shadow-lg max-w-md mx-auto space-y-4"
    >
      <h2 className="text-xl font-bold">Create Product</h2>

      <input type="text" name="name" placeholder="Name" required className="w-full p-2 rounded bg-gray-800 text-white" />
      <textarea name="description" placeholder="Description" required className="w-full p-2 rounded bg-gray-800 text-white" />
      <input type="number" name="price" placeholder="Price" required className="w-full p-2 rounded bg-gray-800 text-white" />
      <input type="number" name="stock" placeholder="Stock" required className="w-full p-2 rounded bg-gray-800 text-white" />
      <input type="text" name="category" placeholder="Category" required className="w-full p-2 rounded bg-gray-800 text-white" />
      <input type="text" name="imageUrl" placeholder="Image URL" className="w-full p-2 rounded bg-gray-800 text-white" />

      <label className="flex items-center space-x-2">
        <input type="checkbox" name="isActive" defaultChecked />
        <span>Active</span>
      </label>

      <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
        Create Product
      </Button>
    </form>
  );
}
