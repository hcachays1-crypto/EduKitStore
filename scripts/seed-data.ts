import { db } from "../server/db";
import { categories, products, kits } from "../shared/schema";

async function seedData() {
  console.log("🌱 Sembrando datos de ejemplo...");

  // Crear categorías
  const categoriesData = [
    {
      name: "Arduino",
      slug: "arduino",
      description: "Placas y componentes Arduino para proyectos básicos e intermedios"
    },
    {
      name: "Sensores", 
      slug: "sensores",
      description: "Sensores para detección de temperatura, distancia, movimiento y más"
    },
    {
      name: "Motores",
      slug: "motores", 
      description: "Motores servo, paso a paso y DC para proyectos de robótica"
    },
    {
      name: "Pantallas",
      slug: "pantallas",
      description: "LCD, OLED y otros displays para mostrar información"
    },
    {
      name: "Componentes Básicos",
      slug: "basicos",
      description: "Resistencias, condensadores, LEDs y componentes esenciales"
    }
  ];

  const createdCategories = await db.insert(categories).values(categoriesData).returning();
  console.log(`✅ ${createdCategories.length} categorías creadas`);

  // Crear productos individuales
  const productsData = [
    // Arduino
    {
      name: "Arduino UNO R3",
      slug: "arduino-uno-r3",
      description: "Placa microcontroladora perfecta para comenzar en el mundo de la electrónica",
      price: "45.99",
      categoryId: createdCategories.find(c => c.slug === "arduino")?.id,
      stock: 50
    },
    {
      name: "ESP32 DevKit V1",
      slug: "esp32-devkit-v1", 
      description: "Microcontrolador con WiFi y Bluetooth integrado para proyectos IoT",
      price: "25.50",
      categoryId: createdCategories.find(c => c.slug === "arduino")?.id,
      stock: 30
    },
    // Sensores
    {
      name: "Sensor Ultrasónico HC-SR04",
      slug: "sensor-ultrasonico-hc-sr04",
      description: "Sensor de distancia por ultrasonido, ideal para robots evita-obstáculos",
      price: "8.99",
      categoryId: createdCategories.find(c => c.slug === "sensores")?.id,
      stock: 25
    },
    {
      name: "Sensor DHT22",
      slug: "sensor-dht22",
      description: "Sensor de temperatura y humedad de alta precisión",
      price: "12.50",
      categoryId: createdCategories.find(c => c.slug === "sensores")?.id,
      stock: 20
    },
    {
      name: "Sensor PIR HC-SR501", 
      slug: "sensor-pir-hc-sr501",
      description: "Sensor de movimiento infrarrojo para sistemas de seguridad",
      price: "6.75",
      categoryId: createdCategories.find(c => c.slug === "sensores")?.id,
      stock: 35
    },
    // Motores
    {
      name: "Servomotor SG90",
      slug: "servomotor-sg90",
      description: "Servo de 9g perfecto para proyectos de robótica pequeña",
      price: "7.99",
      categoryId: createdCategories.find(c => c.slug === "motores")?.id,
      stock: 40
    },
    {
      name: "Motor Paso a Paso 28BYJ-48",
      slug: "motor-paso-a-paso-28byj-48",
      description: "Motor paso a paso con driver ULN2003 incluido",
      price: "15.25",
      categoryId: createdCategories.find(c => c.slug === "motores")?.id,
      stock: 18
    },
    // Pantallas
    {
      name: "Pantalla LCD 16x2 I2C",
      slug: "pantalla-lcd-16x2-i2c",
      description: "Display LCD con módulo I2C para fácil conexión",
      price: "18.99",
      categoryId: createdCategories.find(c => c.slug === "pantallas")?.id,
      stock: 15
    },
    {
      name: "Pantalla OLED 0.96\" 128x64",
      slug: "pantalla-oled-096-128x64",
      description: "Pantalla OLED compacta con excelente contraste",
      price: "22.50",
      categoryId: createdCategories.find(c => c.slug === "pantallas")?.id,
      stock: 22
    },
    // Básicos
    {
      name: "Kit de Resistencias Surtidas",
      slug: "kit-resistencias-surtidas",
      description: "Pack de 600 resistencias de diferentes valores",
      price: "9.99",
      categoryId: createdCategories.find(c => c.slug === "basicos")?.id,
      stock: 50
    },
    {
      name: "Protoboard 830 puntos",
      slug: "protoboard-830-puntos",
      description: "Placa de prototipado sin soldadura de alta calidad",
      price: "12.99",
      categoryId: createdCategories.find(c => c.slug === "basicos")?.id,
      stock: 30
    },
    {
      name: "Jumpers Macho-Macho 40 piezas",
      slug: "jumpers-macho-macho-40-piezas",
      description: "Cables puente de colores para conexiones en protoboard",
      price: "5.50",
      categoryId: createdCategories.find(c => c.slug === "basicos")?.id,
      stock: 60
    }
  ];

  const createdProducts = await db.insert(products).values(productsData).returning();
  console.log(`✅ ${createdProducts.length} productos creados`);

  // Crear kits educativos
  const kitsData = [
    {
      name: "Kit Arduino Jr - Nivel Principiante",
      slug: "kit-arduino-jr",
      description: "Kit ideal para estudiantes que se inician en electrónica y programación con Arduino",
      level: "jr",
      price: "89.99",
      stock: 15,
      components: [
        "Arduino UNO R3",
        "Protoboard 400 puntos", 
        "Resistencias variadas (50 piezas)",
        "LEDs de colores (20 piezas)",
        "LED RGB (2 piezas)",
        "Pulsadores (4 piezas)",
        "Buzzer (1 pieza)",
        "Sensor LDR (2 piezas)",
        "Servomotor SG90 (1 pieza)",
        "Jumpers macho-macho (40 piezas)",
        "Cable USB",
        "Manual de proyectos"
      ],
      projects: [
        "Semáforo con LEDs",
        "Control de LEDs con botones", 
        "Brazo robótico básico con servo",
        "Sistema de alarma con sensor LDR",
        "Control de LEDs RGB"
      ],
      guides: [
        "Introducción a Arduino IDE",
        "Conceptos básicos de electrónica",
        "Programación básica en C++",
        "Conexión de componentes en protoboard",
        "Proyectos paso a paso con código"
      ]
    },
    {
      name: "Kit ESP32 Medio - Nivel Intermedio", 
      slug: "kit-esp32-medio",
      description: "Kit avanzado con ESP32 para proyectos con conectividad WiFi y sensores",
      level: "medio",
      price: "149.99",
      stock: 12,
      components: [
        "ESP32 DevKit V1",
        "Protoboard 830 puntos",
        "Resistencias y condensadores surtidos",
        "Sensor ultrasónico HC-SR04",
        "Sensor DHT22 (temperatura y humedad)",
        "Sensor PIR de movimiento",
        "Pantalla LCD 16x2 con I2C",
        "LEDs y LED RGB",
        "Motor DC con driver L298N",
        "Servomotor de alto torque",
        "Módulo relé de 2 canales",
        "Buzzer activo y pasivo",
        "Jumpers y cables diversos",
        "Fuente de alimentación"
      ],
      projects: [
        "Estación meteorológica con WiFi",
        "Robot evita-obstáculos inteligente",
        "Sistema de monitoreo IoT",
        "Control de hogar inteligente",
        "Estación de carga automática"
      ],
      guides: [
        "Programación de ESP32 con Arduino IDE",
        "Conectividad WiFi y protocolos de comunicación",
        "Integración con servicios en la nube",
        "Uso avanzado de sensores",
        "Desarrollo de interfaces web"
      ]
    },
    {
      name: "Kit Master - Nivel Avanzado",
      slug: "kit-master", 
      description: "El kit más completo con ESP32, Raspberry Pi y módulos avanzados para proyectos profesionales",
      level: "master",
      price: "299.99",
      stock: 8,
      components: [
        "ESP32 DevKit V1 (2 unidades)",
        "Raspberry Pi 4 Model B (4GB)",
        "Tarjeta microSD (32GB)",
        "Cámara para Raspberry Pi",
        "Módulo GPS NEO-8M", 
        "Módulo GSM/GPRS SIM800L",
        "Pantalla táctil 3.5\" para Raspberry Pi",
        "Sensores avanzados (acelerómetro, giroscopio, magnetómetro)",
        "Módulo de carga inalámbrica",
        "Driver de motores paso a paso A4988",
        "Motores NEMA 17",
        "Módulo RTC (reloj tiempo real)",
        "Conversor ADC de 16 bits",
        "Kit completo de componentes pasivos",
        "Cables y conectores profesionales",
        "Case para Raspberry Pi"
      ],
      projects: [
        "Robot autónomo con visión por computadora",
        "Sistema de monitoreo remoto con GPS y GSM", 
        "Estación meteorológica IoT completa",
        "Sistema de automatización industrial",
        "Drone básico con ESP32"
      ],
      guides: [
        "Configuración avanzada de Raspberry Pi",
        "Procesamiento de imágenes con OpenCV",
        "Comunicación entre microcontroladores",
        "Implementación de algoritmos de IA básicos",
        "Desarrollo de sistemas distribuidos IoT"
      ]
    }
  ];

  const createdKits = await db.insert(kits).values(kitsData).returning();
  console.log(`✅ ${createdKits.length} kits educativos creados`);

  console.log("🎉 ¡Datos de ejemplo agregados exitosamente!");
  console.log("💡 Ahora puedes ver productos y kits en tu aplicación de Electroboti.CS");
}

// Ejecutar automáticamente
seedData().catch(console.error);

export { seedData };