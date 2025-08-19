import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import logoPath from "@assets/logo-electrobotics_1755642665471.jpeg";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-500 to-primary-500">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img 
                src={logoPath} 
                alt="Electroboti.CS Logo" 
                className="w-12 h-12 rounded-full border-2 border-white"
              />
              <div>
                <h1 className="text-xl font-bold text-white">Electroboti.CS</h1>
                <p className="text-xs text-white/80">Componentes Educativos</p>
              </div>
            </div>
            
            <Button 
              onClick={() => window.location.href = '/api/login'}
              className="bg-white text-primary-500 hover:bg-gray-100"
            >
              Iniciar Sesión
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Aprende Electrónica con los Mejores Kits Educativos
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Desde Arduino hasta proyectos avanzados con ESP32 y Raspberry Pi. 
              Todo lo que necesitas para desarrollar tus habilidades en robótica y electrónica.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => window.location.href = '/api/login'}
                size="lg"
                className="bg-white text-primary-500 hover:bg-gray-100"
              >
                Comenzar Ahora
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-white text-white hover:bg-white hover:text-primary-500"
              >
                Ver Catálogo
              </Button>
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

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-graduation-cap text-2xl text-yellow-900"></i>
              </div>
              <h3 className="text-xl font-bold mb-2">Kits Educativos</h3>
              <p className="text-white/80">
                Desde nivel principiante hasta avanzado con guías paso a paso
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-microchip text-2xl text-green-900"></i>
              </div>
              <h3 className="text-xl font-bold mb-2">Componentes Individuales</h3>
              <p className="text-white/80">
                Amplía tus proyectos con componentes de alta calidad
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-blue-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-headset text-2xl text-blue-900"></i>
              </div>
              <h3 className="text-xl font-bold mb-2">Soporte Técnico</h3>
              <p className="text-white/80">
                Te ayudamos en cada paso de tu aprendizaje
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* About Section */}
      <div className="bg-white/10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Acerca de Electroboti.CS</h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              "Somos una empresa en crecimiento dedicada a la venta de una amplia variedad de componentes electrónicos, 
              brindando a nuestros clientes las herramientas necesarias para desarrollar proyectos innovadores. 
              Además, ofrecemos soporte especializado para asegurar la correcta ejecución y éxito de cada proyecto."
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white/5 backdrop-blur-md border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-white/80">
            <p>&copy; 2024 Electroboti.CS. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
