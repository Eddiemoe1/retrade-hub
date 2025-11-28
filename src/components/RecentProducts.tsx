import ProductCard from "./ProductCard";


const recentProducts = [
  {
    id: 1,
    title: "iPhone 14 Pro Max - 256GB",
    price: 899,
    image: "https://images.unsplash.com/photo-1678652197831-2d180705cd2c?w=400&h=400&fit=crop",
    category: "Electronics",
    condition: "Like New"
  },
  {
    id: 2,
    title: "Designer Leather Jacket",
    price: 150,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
    category: "Apparel",
    condition: "Good"
  },
  {
    id: 3,
    title: "Modern Coffee Table",
    price: 200,
    image: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=400&h=400&fit=crop",
    category: "Furniture",
    condition: "Excellent"
  },
  {
    id: 4,
    title: "Mountain Bike - 21 Speed",
    price: 350,
    image: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=400&h=400&fit=crop",
    category: "Automotive",
    condition: "Good"
  },
  {
    id: 5,
    title: "Organic Fresh Vegetables Box",
    price: 25,
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=400&fit=crop",
    category: "Food Stuff",
    condition: "Fresh"
  },
  {
    id: 6,
    title: "Skincare Bundle Set",
    price: 75,
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop",
    category: "Health & Beauty",
    condition: "New"
  }
];

const RecentProducts = () => {
  return (
    <section className="py-6">
      <h2 className="text-xl font-bold mb-4 px-4">Recent Products</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 px-4">
        {recentProducts.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </section>
  );
};

export default RecentProducts;
