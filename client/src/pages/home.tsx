import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import logoPath from "@assets/logo-electrobotics_1755642665471.jpeg";
import { useQuery } from "@tanstack/react-query";
import type { Product, Kit } from "@shared/schema";

export default function Home() {
  const { data: featuredProducts = [] } = useQuery<Product[]>({
    queryKey: ["/api/products", { limit: 4 }],
  });

  const { data: featuredKits = [] } = useQuery<Kit[]>({
    queryKey: ["/api/kits"],
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Aprende Electrónica con los Mejores Kits Educativos
              </h1>
              <p className="text-xl mb-8 text-gray-200">
                Desde Arduino hasta proyectos avanzados con ESP32 y Raspberry Pi. 
                Todo lo que necesitas para desarrollar tus habilidades en robótica y electrónica.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/kits">
                  <Button size="lg" className="bg-white text-primary-500 hover:bg-gray-100">
                    Ver Kits Educativos
                  </Button>
                </Link>
                <Link href="/componentes">
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="border-white text-white hover:bg-white hover:text-primary-500"
                  >
                    Componentes Individuales
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img 
                src={logoPath} 
                alt="Electroboti.CS - Componentes electrónicos educativos" 
                className="rounded-xl shadow-2xl w-full h-96 object-cover"
              />
              <div className="absolute -bottom-4 -left-4 bg-yellow-400 text-yellow-900 px-4 py-2 rounded-lg font-bold">
                <i className="fas fa-star mr-2"></i>
                +500 Estudiantes
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Productos Destacados</h2>
            <p className="text-gray-600">Los kits y componentes más populares entre nuestros estudiantes</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Kits */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Kits Educativos</h2>
            <p className="text-gray-600">Desde nivel principiante hasta avanzado</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredKits.slice(0, 3).map((kit) => (
              <ProductCard key={kit.id} product={kit} isKit />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/kits">
              <Button size="lg" className="bg-primary-500 text-white hover:bg-primary-600">
                Ver Todos los Kits
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
