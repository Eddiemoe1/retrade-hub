import { 
  Smartphone, 
  Shirt, 
  UtensilsCrossed, 
  Sofa, 
  Car, 
  Heart, 
  Home,
  MoreHorizontal
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const categories = [
  { name: "Electronics", icon: Smartphone, color: "bg-blue-100 text-blue-600" },
  { name: "Apparel", icon: Shirt, color: "bg-purple-100 text-purple-600" },
  { name: "Food Stuff", icon: UtensilsCrossed, color: "bg-green-100 text-green-600" },
  { name: "Furniture", icon: Sofa, color: "bg-amber-100 text-amber-600" },
  { name: "Automotive", icon: Car, color: "bg-red-100 text-red-600" },
  { name: "Health & Beauty", icon: Heart, color: "bg-pink-100 text-pink-600" },
  { name: "Rentals", icon: Home, color: "bg-indigo-100 text-indigo-600" },
  { name: "Others", icon: MoreHorizontal, color: "bg-gray-100 text-gray-600" },
];

const CategoryGrid = () => {
  return (
    <section className="py-6">
      <h2 className="text-xl font-bold mb-4 px-4">Popular Categories</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 px-4">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <Card 
              key={category.name} 
              className="cursor-pointer transition-all hover:shadow-md hover:-translate-y-1"
            >
              <CardContent className="flex flex-col items-center justify-center p-6 gap-2">
                <div className={`p-3 rounded-full ${category.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium text-center">{category.name}</span>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
};

export default CategoryGrid;
