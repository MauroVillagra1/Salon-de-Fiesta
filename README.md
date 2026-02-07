# 🎉 Salón Elegance - Página Web Profesional

Página web moderna y responsive para salón de fiestas con servicios de catering.

## ✨ Características del Salón

### Capacidad y Equipamiento
- **Capacidad**: 40 personas
- **Mobiliario**: 4 tablones, 1 mesa redonda, 100 sillas de plástico
- **Vajilla**: 100 copas, 30 tablas de madera, 30 platos, 20 bowls pequeños
- **Instalaciones**: Asador, pileta, 4 ventiladores
- **Extras opcionales**: Equipo de música, máquina de panchuques

### Combos Disponibles

1. **Combo 1 - Salón Básico** ($15,000)
   - Salón para 40 personas, asador, ventiladores

2. **Combo 2 - Salón + Pileta** ($20,000)
   - Todo lo anterior + pileta

3. **Combo 3 - Salón + Mobiliario** ($28,000)
   - Todo lo anterior + tablones, mesa, sillas

4. **Combo 4 - Paquete Completo** ($35,000)
   - Todo incluido: salón, pileta, mobiliario y vajilla completa

### Servicios de Catering
- Prepizzas (variedad de sabores)
- Donas artesanales
- Cupcakes decorados
- Lemon Pie
- Tarta de Coco
- Tarta Cabsha

## 🎨 Características de la Web

- **Diseño Moderno**: Colores elegantes (dorado, violeta, bordó) que combinan celebración y gastronomía
- **Totalmente Responsive**: Optimizado para móvil, tablet y PC
- **Animaciones Suaves**: Efectos al hacer scroll y hover
- **Carruseles Interactivos**: 
  - Hero con 6 imágenes (auto-avance)
  - Combos (navegación manual)
  - Catering con 6 productos (navegación manual)
- **Secciones Completas**:
  - Navbar fijo con navegación suave
  - Hero con carrusel de imágenes
  - Detalles del Salón (3 bloques de información)
  - Combos con precios y detalles (incluye/no incluye en verde/rojo)
  - Catering con imágenes y descripciones
  - Footer elegante con información de contacto

## 🚀 Instalación y Ejecución

### Requisitos previos
- Node.js instalado (versión 14 o superior)

### Pasos para ejecutar

1. Instalar dependencias:
```bash
npm install
```

2. Iniciar el servidor de desarrollo:
```bash
npm run dev
```

3. Abrir el navegador en la URL que aparece en la consola (generalmente `http://localhost:5173`)

## 🎨 Personalización

### Cambiar imágenes
Las imágenes están definidas en `src/App.jsx`:
- `heroImages`: Imágenes del carrusel principal del salón
- `extrasImages`: Imágenes del carrusel de servicios extras

Puedes reemplazar las URLs de Unsplash con tus propias imágenes.

### Modificar colores
Los colores están definidos en `src/App.css` en las variables CSS:
```css
:root {
  --color-primary: #d4af37; /* Dorado */
  --color-secondary: #8b4789; /* Violeta */
  --color-accent: #c9302c; /* Bordó */
  --color-orange: #ff8c42;
  --color-cream: #fef5e7;
}
```

### Actualizar información de contacto
Edita la sección del footer en `src/App.jsx` con tus datos reales.

## 📱 Responsive Design

La página se adapta automáticamente a:
- **Desktop**: Vista completa con todos los elementos
- **Tablet** (< 968px): Diseño adaptado
- **Mobile** (< 640px): Menú simplificado y diseño vertical

## 🛠️ Tecnologías Utilizadas

- React 18
- Vite
- CSS3 (Flexbox, Grid, Animations)
- JavaScript ES6+

## 📦 Build para Producción

Para crear una versión optimizada para producción:

```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist/`.

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso personal y comercial.
