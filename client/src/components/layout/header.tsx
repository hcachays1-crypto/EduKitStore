import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, User, ShoppingCart, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/context/cart-context";
import { CartSidebar } from "@/components/cart/cart-sidebar";
import logoPath from "@assets/logo-electrobotics_1755642665471.jpeg";

export function Header() {
  const [location] = useLocation();
  const { user, isAuthenticated } = useAuth();
  const { items } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { href: "/", label: "Inicio" },
    { href: "/kits", label: "Kits Educativos" },
    { href: "/componentes", label: "Componentes" },
    { href: "/contact", label: "Contacto" },
  ];

  return (
    <>
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Brand */}
            <Link href="/">
              <div className="flex items-center space-x-3 cursor-pointer">
                <img 
                  src={logoPath} 
                  alt="Electroboti.CS Logo" 
                  className="w-12 h-12 rounded-full border-2 border-primary-500"
                />
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Electroboti.CS</h1>
                  <p className="text-xs text-gray-600">Componentes Educativos</p>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <a className={`font-medium transition-colors ${
                    location === link.href 
                      ? "text-primary-500" 
                      : "text-gray-700 hover:text-primary-500"
                  }`}>
                    {link.label}
                  </a>
                </Link>
              ))}
            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              {/* Search Icon */}
              <Button variant="ghost" size="sm">
                <Search className="h-5 w-5" />
              </Button>
              
              {/* User Account */}
              {isAuthenticated ? (
                <div className="flex items-center space-x-2">
                  {user?.profileImageUrl ? (
                    <img 
                      src={user.profileImageUrl} 
                      alt="Profile" 
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  ) : (
                    <Button variant="ghost" size="sm">
                      <User className="h-5 w-5" />
                    </Button>
                  )}
                  <Link href="/orders">
                    <Button variant="ghost" size="sm">
                      Pedidos
                    </Button>
                  </Link>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => window.location.href = '/api/logout'}
                  >
                    Salir
                  </Button>
                </div>
              ) : (
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => window.location.href = '/api/login'}
                >
                  <User className="h-5 w-5" />
                </Button>
              )}
              
              {/* Shopping Cart */}
              <Button 
                variant="ghost" 
                size="sm" 
                className="relative"
                onClick={() => setCartOpen(true)}
              >
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Button>

              {/* Mobile Menu Toggle */}
              <Button 
                variant="ghost" 
                size="sm"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-2 space-y-1">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <a 
                    className={`block py-2 transition-colors ${
                      location === link.href 
                        ? "text-primary-500" 
                        : "text-gray-700 hover:text-primary-500"
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Cart Sidebar */}
      <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
