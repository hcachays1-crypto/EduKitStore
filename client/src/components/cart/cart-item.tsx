import { Button } from "@/components/ui/button";
import logoPath from "@assets/logo-electrobotics_1755642665471.jpeg";

interface CartItemProps {
  item: any;
  onUpdateQuantity: (quantity: number) => void;
  onRemove: () => void;
  compact?: boolean;
}

export function CartItem({ item, onUpdateQuantity, onRemove, compact = false }: CartItemProps) {
  const product = item.product || item.kit;
  const price = parseFloat(product?.price || 0);
  const total = price * item.quantity;

  const getDefaultImage = () => {
    // Use Electroboti.CS logo for all items
    return logoPath;
  };

  if (compact) {
    return (
      <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
        <img
          src={product?.imageUrl || getDefaultImage()}
          alt={product?.name}
          className="w-16 h-16 bg-gray-200 rounded object-cover"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-sm truncate">{product?.name}</h3>
          <p className="text-gray-600 text-sm">S/ {price.toFixed(2)}</p>
          <div className="flex items-center space-x-2 mt-1">
            <Button
              variant="outline"
              size="sm"
              className="w-6 h-6 p-0"
              onClick={() => onUpdateQuantity(Math.max(1, item.quantity - 1))}
            >
              -
            </Button>
            <span className="text-sm">{item.quantity}</span>
            <Button
              variant="outline"
              size="sm"
              className="w-6 h-6 p-0"
              onClick={() => onUpdateQuantity(item.quantity + 1)}
            >
              +
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-6 h-6 p-0 text-red-500 hover:text-red-700"
              onClick={onRemove}
            >
              <i className="fas fa-trash text-xs"></i>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
      <img
        src={product?.imageUrl || getDefaultImage()}
        alt={product?.name}
        className="w-20 h-20 bg-gray-200 rounded object-cover"
      />
      <div className="flex-1">
        <h3 className="font-medium">{product?.name}</h3>
        <p className="text-gray-600 text-sm">{product?.description}</p>
        <p className="text-primary-500 font-bold">S/ {price.toFixed(2)}</p>
      </div>
      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onUpdateQuantity(Math.max(1, item.quantity - 1))}
        >
          -
        </Button>
        <span className="w-8 text-center">{item.quantity}</span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onUpdateQuantity(item.quantity + 1)}
        >
          +
        </Button>
      </div>
      <div className="text-right">
        <p className="font-bold">S/ {total.toFixed(2)}</p>
        <Button
          variant="ghost"
          size="sm"
          className="text-red-500 hover:text-red-700"
          onClick={onRemove}
        >
          <i className="fas fa-trash"></i>
        </Button>
      </div>
    </div>
  );
}
