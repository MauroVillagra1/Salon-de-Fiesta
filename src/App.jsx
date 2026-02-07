import { useState, useEffect } from 'react';
import './App.css';

function App() {
  // Estado para el carrusel del hero
  const [heroIndex, setHeroIndex] = useState(0);
  const [cateringIndex, setCateringIndex] = useState(0);

  // Imágenes del hero (salón)
  const heroImages = [
    'https://images.unsplash.com/photo-1519167758481-83f29da8c2b0?w=1200&h=600&fit=crop',
    'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200&h=600&fit=crop',
    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200&h=600&fit=crop',
    'https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=1200&h=600&fit=crop',
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&h=600&fit=crop',
    'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&h=600&fit=crop'
  ];

  // Combos del salón
  const combos = [
    {
      titulo: 'Estándar',
      subtitulo: 'Lo Básico para tu Evento',
      precio: '$15.000',
      incluye: ['Salón para 40 personas', 'Pileta', 'Asador', '4 Ventiladores'],
      noIncluye: ['Tablones', 'Mesa', 'Sillas', 'Vajilla']
    },
    {
      titulo: 'Plus',
      subtitulo: 'Con Mobiliario Incluido',
      precio: '$22.000',
      incluye: ['Salón para 40 personas', 'Pileta', 'Asador', '4 Ventiladores', '4 Tablones', '1 Mesa redonda', '100 Sillas de plástico'],
      noIncluye: ['Vajilla']
    },
    {
      titulo: 'Premium',
      subtitulo: 'Todo lo que Necesitás',
      precio: '$28.000',
      incluye: ['Salón para 40 personas', 'Pileta', 'Asador', '4 Ventiladores', '4 Tablones', '1 Mesa redonda', '100 Sillas de plástico', '100 Copas', '30 Tablas de madera', '30 Platos', '20 Bowls pequeños'],
      noIncluye: []
    }
  ];

  // Extras disponibles
  const extras = [
    {
      nombre: 'Equipo de Música',
      precio: '$5,000',
      descripcion: 'Sistema de sonido profesional'
    },
    {
      nombre: 'Máquina de Panchuques',
      precio: '$3,500',
      descripcion: 'Incluye mezcla para 100 panchuques'
    }
  ];

  // Servicios de catering
  const cateringItems = [
    {
      nombre: 'Prepizzas',
      imagen: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=400&fit=crop',
      descripcion: 'Prepizzas bien cargadas con variedad de sabores: muzza, jamón y morrones, napolitana. Ideales para picar y compartir con los pibes.'
    },
    {
      nombre: 'Donas',
      imagen: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&h=400&fit=crop',
      descripcion: 'Donas artesanales glaseadas con chocolate, vainilla, frutilla y decoraciones re coloridas. Un manjar que vuela de la mesa.'
    },
    {
      nombre: 'Cupcakes',
      imagen: 'https://images.unsplash.com/photo-1426869884541-df7117556757?w=600&h=400&fit=crop',
      descripcion: 'Cupcakes decorados con buttercream en sabores vainilla, chocolate y red velvet. Presentación de primera para tu evento.'
    },
    {
      nombre: 'Lemon Pie',
      imagen: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=600&h=400&fit=crop',
      descripcion: 'El clásico lemon pie con base crocante, relleno de limón bien cremoso y merengue italiano tostadito. Fresco y riquísimo.'
    },
    {
      nombre: 'Tarta de Coco',
      imagen: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600&h=400&fit=crop',
      descripcion: 'Tarta de coco casera con dulce de leche y coco rallado. Un clásico argento que no puede faltar en ninguna mesa.'
    },
    {
      nombre: 'Tarta Cabsha',
      imagen: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=400&fit=crop',
      descripcion: 'La exquisita tarta cabsha con capas de hojaldre, dulce de leche y merengue. Una delicia única que te va a volar la cabeza.'
    }
  ];

  // Auto-avance de carruseles
  useEffect(() => {
    const heroTimer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(heroTimer);
  }, []);

  // Funciones de navegación
  const nextHero = () => setHeroIndex((prev) => (prev + 1) % heroImages.length);
  const prevHero = () => setHeroIndex((prev) => (prev - 1 + heroImages.length) % heroImages.length);

  const nextCatering = () => setCateringIndex((prev) => (prev + 1) % cateringItems.length);
  const prevCatering = () => setCateringIndex((prev) => (prev - 1 + cateringItems.length) % cateringItems.length);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="App">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <span className="logo-icon">🎉</span>
            <span className="logo-text">Salón de Fiesta</span>
          </div>
          <ul className="nav-menu">
            <li><a onClick={() => scrollToSection('inicio')}>Inicio</a></li>
            <li><a onClick={() => scrollToSection('salon')}>Detalles del Salón</a></li>
            <li><a onClick={() => scrollToSection('combos')}>Combos</a></li>
            <li><a onClick={() => scrollToSection('catering')}>Catering</a></li>
          </ul>
          <button className="btn-reservar" onClick={() => window.open('https://wa.me/5493816680339?text=Hola!%20Quiero%20consultar%20por%20el%20alquiler%20del%20salón', '_blank')}>
            Reservar Ahora
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="inicio" className="hero-section">
        <div className="carousel">
          <img src={heroImages[heroIndex]} alt="Salón de fiestas" className="carousel-image" />
          <button className="carousel-btn prev" onClick={prevHero}>‹</button>
          <button className="carousel-btn next" onClick={nextHero}>›</button>
          <div className="carousel-indicators">
            {heroImages.map((_, idx) => (
              <span
                key={idx}
                className={`indicator ${idx === heroIndex ? 'active' : ''}`}
                onClick={() => setHeroIndex(idx)}
              />
            ))}
          </div>
          <div className="hero-overlay">
            <h1 className="hero-title">Tu Fiesta Perfecta</h1>
            <p className="hero-subtitle">Salón de eventos + Catering de primera</p>
          </div>
        </div>
      </section>

      {/* DETALLES DEL SALÓN */}
      <section id="salon" className="details-section">
        <h2 className="section-title">Nuestro Salón</h2>
        
        {/* Bloque 1 */}
        <div className="info-block">
          <div className="info-image">
            <img src="https://images.unsplash.com/photo-1519167758481-83f29da8c2b0?w=600&h=400&fit=crop" alt="Capacidad" />
          </div>
          <div className="info-text">
            <h3>Capacidad y Comodidad</h3>
            <p>
              Nuestro salón tiene lugar para hasta 40 personas, con espacios amplios y cómodos 
              para que todos tus invitados la pasen bomba. Diseñado con onda y funcionalidad 
              para que cada festejo sea inolvidable. Incluye 4 ventiladores para mantener el ambiente 
              fresco y agradable todo el día.
            </p>
          </div>
        </div>

        {/* Bloque 2 - Invertido */}
        <div className="info-block reverse">
          <div className="info-image">
            <img src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=600&h=400&fit=crop" alt="Pileta" />
          </div>
          <div className="info-text">
            <h3>Pileta y Espacio al Aire Libre</h3>
            <p>
              Disfrutá de nuestra pileta, ideal para los eventos de verano y juntadas al aire libre. 
              Un espacio perfecto para que los chicos se diviertan mientras los grandes disfrutan del asador 
              y todas las comodidades del salón. ¡La rompen todos!
            </p>
          </div>
        </div>

        {/* Bloque 3 */}
        <div className="info-block">
          <div className="info-image">
            <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=400&fit=crop" alt="Asador" />
          </div>
          <div className="info-text">
            <h3>Asador y Equipamiento</h3>
            <p>
              Tenemos un asador completo para que hagas las mejores parrilladas. 
              El salón viene con todo lo necesario: tablones, mesa redonda, sillas de plástico, 
              y si querés, vajilla completa (copas, platos, tablas de madera y bowls). 
              Todo listo para que vos solo te preocupes por pasarla bien.
            </p>
          </div>
        </div>
      </section>

      {/* SECCIÓN COMBOS */}
      <section id="combos" className="combos-section">
        <h2 className="section-title">Nuestros Combos</h2>
        
        <div className="combos-grid">
          {combos.map((combo, idx) => (
            <div key={idx} className="combo-card">
              <div className="combo-header">
                <h3>{combo.titulo}</h3>
                <p className="combo-subtitle">{combo.subtitulo}</p>
              </div>
              
              <div className="combo-body">
                <div className="combo-incluye">
                  <h4>✓ Incluye:</h4>
                  <ul>
                    {combo.incluye.map((item, itemIdx) => (
                      <li key={itemIdx} className="incluido">{item}</li>
                    ))}
                  </ul>
                </div>
                
                {combo.noIncluye.length > 0 && (
                  <div className="combo-no-incluye">
                    <h4>✗ No incluye:</h4>
                    <ul>
                      {combo.noIncluye.map((item, itemIdx) => (
                        <li key={itemIdx} className="no-incluido">{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              
              <div className="combo-footer">
                <span className="combo-precio">{combo.precio}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Extras disponibles */}
        <div className="extras-disponibles">
          <h3 className="extras-title">Extras Disponibles</h3>
          <div className="extras-grid">
            {extras.map((extra, idx) => (
              <div key={idx} className="extra-card">
                <h4>{extra.nombre}</h4>
                <p>{extra.descripcion}</p>
                <span className="extra-precio">{extra.precio}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECCIÓN CATERING */}
      <section id="catering" className="catering-section">
        <h2 className="section-title">Servicio de Catering</h2>
        <p className="catering-intro">
          Sumá a tu evento nuestro servicio de catering de primera. 
          Tenemos opciones dulces y saladas preparadas con ingredientes de calidad que van a dejar a todos re contentos.
        </p>

        <div className="catering-carousel">
          <button className="carousel-btn prev" onClick={prevCatering}>‹</button>
          
          <div className="catering-card">
            <div className="catering-image">
              <img src={cateringItems[cateringIndex].imagen} alt={cateringItems[cateringIndex].nombre} />
            </div>
            <div className="catering-content">
              <h3>{cateringItems[cateringIndex].nombre}</h3>
              <p>{cateringItems[cateringIndex].descripcion}</p>
            </div>
          </div>
          
          <button className="carousel-btn next" onClick={nextCatering}>›</button>
        </div>

        <div className="catering-indicators">
          {cateringItems.map((_, idx) => (
            <span
              key={idx}
              className={`indicator ${idx === cateringIndex ? 'active' : ''}`}
              onClick={() => setCateringIndex(idx)}
            />
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-column">
            <h4>Contacto</h4>
            <p>📞 +54 381 668-0339</p>
            <p>💬 WhatsApp: +54 381 668-0339</p>
          </div>
          <div className="footer-column">
            <h4>Redes Sociales</h4>
            <p>📷 Instagram: @salondefiesta</p>
            <p>📘 Facebook: /salondefiesta</p>
          </div>
          <div className="footer-column">
            <h4>Ubicación</h4>
            <p>📍 Av. Principal 1234</p>
            <p>Buenos Aires, Argentina</p>
          </div>
          <div className="footer-column">
            <h4>Horarios</h4>
            <p>Lunes a Viernes: 9:00 - 20:00</p>
            <p>Sábados: 10:00 - 18:00</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Salón de Fiesta. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
