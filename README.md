# Tropical Dreams Tours - Sistema de Reservas

Sistema web profesional de cotización y reservas para agencias de turismo. Permite a los clientes crear cotizaciones personalizadas con diferentes opciones de hospedaje, transporte y servicios adicionales, y generar un PDF con el presupuesto detallado.

## 🌟 Características

- **Formulario completo de reserva** con validación
- **Selección de destino** entre múltiples opciones turísticas
- **Tipos de hospedaje**: Económico, Turista, Primera Clase y Lujo
- **Opciones de transporte**: Vuelo aéreo, transporte terrestre y renta de auto
- **Servicios adicionales**: Seguro de viaje, excursiones, desayuno, WiFi y guía turístico
- **Cálculo automático** de cotización con impuestos
- **Generación de PDF** profesional con toda la información de la cotización
- **Diseño responsive** que se adapta a dispositivos móviles
- **Interfaz moderna y profesional** con gradientes y animaciones suaves

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos modernos con diseño responsive
- **JavaScript (ES6+)** - Lógica de negocio y cálculos
- **jsPDF** - Generación de PDFs profesionales

## 📋 Requisitos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Conexión a internet (para cargar la librería jsPDF desde CDN)

## 🚀 Instalación y Uso

1. Descarga o clona este repositorio
2. Abre el archivo `index.html` en tu navegador web
3. ¡Listo! Ya puedes comenzar a crear cotizaciones

No se requiere instalación de dependencias ya que todas las librerías se cargan desde CDN.

## 📝 Uso del Sistema

1. **Completar datos del cliente**: Nombre, email, teléfono y documento
2. **Seleccionar destino**: Elegir entre los destinos disponibles
3. **Configurar viaje**: Número de personas, fechas de salida y regreso
4. **Elegir hospedaje**: Seleccionar el tipo de alojamiento deseado
5. **Seleccionar transporte**: Marcar las opciones de transporte necesarias
6. **Añadir servicios**: Agregar servicios adicionales según necesidad
7. **Observaciones**: Agregar cualquier requisito especial (opcional)
8. **Generar cotización**: El sistema calculará automáticamente el total
9. **Imprimir PDF**: Descargar un PDF profesional con toda la información

## 💰 Sistema de Precios

### Hospedaje (por noche)
- Económico: $50/noche
- Turista: $100/noche
- Primera Clase: $200/noche
- Lujo: $400/noche

### Transporte
- Vuelo Aéreo: $300/persona
- Transporte Terrestre: $50/persona
- Renta de Auto: $80/día

### Servicios Adicionales
- Seguro de Viaje: $50/persona
- Paquete de Excursiones: $150/persona
- Desayuno Incluido: $30/persona/día
- WiFi Internacional: $25/persona
- Guía Turístico: $200/grupo

**Nota**: Se aplica un impuesto del 10% sobre el subtotal.

## 📱 Diseño Responsive

El sitio está completamente optimizado para dispositivos móviles, tablets y escritorio, adaptándose automáticamente al tamaño de pantalla.

## 📄 Estructura del Proyecto

```
reservas/
│
├── index.html      # Página principal con formulario
├── styles.css      # Estilos y diseño responsive
├── script.js       # Lógica de negocio y generación de PDF
└── README.md       # Documentación del proyecto
```

## 🎨 Personalización

Puedes personalizar fácilmente:

- **Colores**: Modifica las variables CSS en `:root` dentro de `styles.css`
- **Precios**: Actualiza el objeto `precios` en `script.js`
- **Destinos**: Agrega más opciones en el select de destino en `index.html`
- **Servicios**: Añade más opciones en las secciones correspondientes

## 📧 Contacto

Para más información sobre este proyecto, puedes modificar la información de contacto en el footer.

## 📜 Licencia

Este proyecto es de código abierto y está disponible para uso en portafolios personales.

## 🎯 Mejoras Futuras

- Integración con backend para guardar reservas
- Sistema de pagos online
- Calendario visual para selección de fechas
- Galería de imágenes por destino
- Sistema de descuentos y promociones
- Historial de cotizaciones

---

Desarrollado con ❤️ para tu portafolio
