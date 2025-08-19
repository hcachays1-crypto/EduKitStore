import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/context/cart-context";
import { useToast } from "@/hooks/use-toast";
import type { Kit } from "@shared/schema";
import { Check, ShoppingCart, Plus, Minus } from "lucide-react";

interface KitDetailsProps {
  kit: Kit;
}

export function KitDetails({ kit }: KitDetailsProps) {
  const [selectedTab, setSelectedTab] = useState<'componentes' | 'proyectos' | 'guias'>('componentes');
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addItem({
      id: kit.id,
      name: kit.name,
      price: parseFloat(kit.price),
      quantity,
      type: 'kit',
    });

    toast({
      title: "Agregado al carrito",
      description: `${kit.name} (${quantity} unidad${quantity > 1 ? 'es' : ''}) se agregó a tu carrito.`,
    });
  };

  const getImageUrl = () => {
    switch (kit.level) {
      case 'jr':
        return "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=500";
      case 'medio':
        return "https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=500";
      case 'master':
        return "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=500";
      default:
        return "https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=500";
    }
  };

  const getLevelBadge = () => {
    switch (kit.level) {
      case 'jr':
        return <Badge variant="default">Principiante</Badge>;
      case 'medio':
        return <Badge variant="secondary">Intermedio</Badge>;
      case 'master':
        return <Badge variant="destructive">Avanzado</Badge>;
      default:
        return <Badge>Kit</Badge>;
    }
  };

  const tabs = [
    { id: 'componentes' as const, label: 'Componentes', icon: 'fas fa-microchip' },
    { id: 'proyectos' as const, label: 'Proyectos', icon: 'fas fa-robot' },
    { id: 'guias' as const, label: 'Guías', icon: 'fas fa-book' },
  ];

  const renderContent = () => {
    switch (selectedTab) {
      case 'componentes':
        return (
          <ul className="space-y-2 text-gray-700">
            {kit.components?.map((component, index) => (
              <li key={index} className="flex items-center">
                <Check className="text-green-500 mr-3 h-4 w-4" />
                {component}
              </li>
            ))}
          </ul>
        );
      case 'proyectos':
        return (
          <ul className="space-y-2 text-gray-700">
            {kit.projects?.map((project, index) => (
              <li key={index} className="flex items-center">
                <i className="fas fa-robot text-primary-500 mr-3"></i>
                {project}
              </li>
            ))}
          </ul>
        );
      case 'guias':
        return (
          <ul className="space-y-2 text-gray-700">
            {kit.guides?.map((guide, index) => (
              <li key={index} className="flex items-center">
                <i className="fas fa-book text-primary-500 mr-3"></i>
                {guide}
              </li>
            ))}
          </ul>
        );
    }
  };

  return (
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <div className="mb-4">
          {getLevelBadge()}
        </div>
        <h3 className="text-2xl font-bold mb-4">{kit.name}</h3>
        <p className="text-gray-600 mb-6">{kit.description}</p>
        
        {/* Sub-tabs */}
        <div className="flex space-x-4 mb-6">
          {tabs.map((tab) => (
            <Button
              key={tab.id}
              variant="ghost"
              className={`pb-2 ${
                selectedTab === tab.id 
                  ? "text-primary-500 border-b-2 border-primary-500" 
                  : "text-gray-600"
              }`}
              onClick={() => setSelectedTab(tab.id)}
            >
              <i className={`${tab.icon} mr-2`}></i>
              {tab.label}
            </Button>
          ))}
        </div>

        {/* Content */}
        <div className="mb-8">
          {renderContent()}
        </div>

        {/* Price and Add to Cart */}
        <div className="border-t pt-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-3xl font-bold text-primary-500">
              S/ {parseFloat(kit.price).toFixed(2)}
            </span>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="px-4 py-2 border rounded">{quantity}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <Button 
            onClick={handleAddToCart}
            className="w-full bg-primary-500 text-white hover:bg-primary-600"
            size="lg"
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            Agregar al Carrito
          </Button>
        </div>
      </div>

      <div>
        <img 
          src={getImageUrl()} 
          alt={kit.name} 
          className="rounded-xl shadow-lg w-full"
        />
      </div>
    </div>
  );
}
