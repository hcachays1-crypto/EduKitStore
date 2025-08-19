import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Kit } from "@shared/schema";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { KitDetails } from "@/components/product/kit-details";
import { Button } from "@/components/ui/button";

export default function Kits() {
  const [selectedKit, setSelectedKit] = useState<string>("jr");
  
  const { data: kits = [] } = useQuery<Kit[]>({
    queryKey: ["/api/kits"],
  });

  const activeKit = kits.find((kit) => kit.level === selectedKit);

  const kitTabs = [
    { id: "jr", name: "Kit Jr", level: "Principiante" },
    { id: "medio", name: "Kit Medio", level: "Intermedio" },
    { id: "master", name: "Kit Master", level: "Avanzado" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Kits Educativos</h1>
            <p className="text-gray-600">
              Desde nivel principiante hasta avanzado, encuentra el kit perfecto para tu aprendizaje
            </p>
          </div>

          {/* Kit Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-lg p-1 shadow-sm">
              {kitTabs.map((tab) => (
                <Button
                  key={tab.id}
                  variant={selectedKit === tab.id ? "default" : "ghost"}
                  className={`px-6 py-3 rounded-md font-medium transition-all ${
                    selectedKit === tab.id 
                      ? "bg-primary-500 text-white" 
                      : "text-gray-600 hover:text-primary-500"
                  }`}
                  onClick={() => setSelectedKit(tab.id)}
                >
                  {tab.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Kit Content */}
          {activeKit && <KitDetails kit={activeKit} />}
        </div>
      </section>

      <Footer />
    </div>
  );
}
