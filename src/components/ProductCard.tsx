import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  condition: string;
}

const ProductCard = ({ title, price, image, category, condition }: ProductCardProps) => {
  return (
    <Card className="overflow-hidden cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1">
      <div className="aspect-square overflow-hidden bg-muted">
        <img 
          src={image} 
          alt={title} 
          className="h-full w-full object-cover"
        />
      </div>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold line-clamp-2 flex-1">{title}</h3>
          <Badge variant="secondary" className="shrink-0 text-xs">{condition}</Badge>
        </div>
        <p className="text-xs text-muted-foreground mb-2">{category}</p>
      </CardContent>
      <CardFooter className="px-4 pb-4 pt-0">
        <p className="text-xl font-bold text-primary">
          ${price.toLocaleString()}
        </p>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
