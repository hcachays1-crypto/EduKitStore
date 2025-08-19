import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="hero-gradient text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <i className="fas fa-microchip text-white"></i>
              </div>
              <h3 className="text-lg font-bold">Electroboti.CS</h3>
            </div>
            <p className="text-gray-200 text-sm mb-4">
              Empresa especializada en componentes electrónicos educativos y kits de aprendizaje para robótica y programación.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.instagram.com/electroboti.CS" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-gray-200"
              >
                <i className="fab fa-instagram text-xl"></i>
              </a>
              <a 
                href="https://wa.me/c/51908636549" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-gray-200"
              >
                <i className="fab fa-whatsapp text-xl"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-gray-200">
              <li>
                <Link href="/">
                  <a className="hover:text-white transition-colors">Inicio</a>
                </Link>
              </li>
              <li>
                <Link href="/kits">
                  <a className="hover:text-white transition-colors">Kits Educativos</a>
                </Link>
              </li>
              <li>
                <Link href="/componentes">
                  <a className="hover:text-white transition-colors">Componentes</a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="hover:text-white transition-colors">Contacto</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-bold mb-4">Productos</h4>
            <ul className="space-y-2 text-gray-200">
              <li><a href="#" className="hover:text-white transition-colors">Kit Arduino Jr</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kit ESP32 Medio</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kit Master</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Componentes Individuales</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4">Contacto</h4>
            <ul className="space-y-2 text-gray-200 text-sm">
              <li className="flex items-center">
                <i className="fas fa-envelope mr-2"></i>
                hjhcscorporation@outlook.com
              </li>
              <li className="flex items-center">
                <i className="fas fa-phone mr-2"></i>
                +51 908 636 549
              </li>
              <li className="flex items-center">
                <i className="fas fa-map-marker-alt mr-2"></i>
                Lima, Perú
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-gray-400 my-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-200 text-sm">
            © 2024 Electroboti.CS. Todos los derechos reservados.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-200 hover:text-white text-sm transition-colors">Política de Privacidad</a>
            <a href="#" className="text-gray-200 hover:text-white text-sm transition-colors">Términos de Servicio</a>
            <a href="#" className="text-gray-200 hover:text-white text-sm transition-colors">Garantía</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
