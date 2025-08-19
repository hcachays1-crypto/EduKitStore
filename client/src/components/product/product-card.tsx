import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/context/cart-context";
import { useToast } from "@/hooks/use-toast";
import type { Product, Kit } from "@shared/schema";
import { ShoppingCart } from "lucide-react";

interface ProductCardProps {
  product: Product | Kit;
  isKit?: boolean;
}

export function ProductCard({ product, isKit = false }: ProductCardProps) {
  const { addItem } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    if (isKit) {
      addItem({
        id: product.id,
        name: product.name,
        price: parseFloat(product.price),
        quantity: 1,
        type: 'kit',
      });
    } else {
      addItem({
        id: product.id,
        name: product.name,
        price: parseFloat(product.price),
        quantity: 1,
        type: 'product',
      });
    }

    toast({
      title: "Agregado al carrito",
      description: `${product.name} se agregó a tu carrito.`,
    });
  };

  // Use stock photos for different categories/types
  const getImageUrl = () => {
    if (isKit) {
      const kit = product as Kit;
      switch (kit.level) {
        case 'jr':
          return "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300";
        case 'medio':
          return "https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300";
        case 'master':
          return "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300";
        default:
          return "https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300";
      }
    }

    // For regular products, use generic electronics image
    return "https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300";
  };

  const getBadgeVariant = () => {
    if (isKit) {
      const kit = product as Kit;
      switch (kit.level) {
        case 'jr':
          return 'default';
        case 'medio':
          return 'secondary';
        case 'master':
          return 'destructive';
        default:
          return 'default';
      }
    }
    return 'outline';
  };

  const getBadgeText = () => {
    if (isKit) {
      const kit = product as Kit;
      switch (kit.level) {
        case 'jr':
          return 'Principiante';
        case 'medio':
          return 'Intermedio';
        case 'master':
          return 'Avanzado';
        default:
          return 'Kit';
      }
    }
    return 'Componente';
  };

  return (
    <div className="bg-white rounded-xl shadow-md card-hover p-6 border border-gray-200">
      <img 
        src={getImageUrl()} 
        alt={product.name} 
        className="w-full h-40 object-cover rounded-lg mb-4"
      />
      <div className="mb-2">
        <Badge variant={getBadgeVariant()}>
          {getBadgeText()}
        </Badge>
      </div>
      <h3 className="font-bold text-lg mb-2">{product.name}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {product.description}
      </p>
      <div className="flex justify-between items-center">
        <span className="text-2xl font-bold text-primary-500">
          S/ {parseFloat(product.price).toFixed(2)}
        </span>
        <Button 
          onClick={handleAddToCart}
          className="bg-primary-500 text-white hover:bg-primary-600"
        >
          <ShoppingCart className="w-4 h-4 mr-1" />
          Agregar
        </Button>
      </div>
    </div>
  );
}
