import { useState, useEffect } from 'react';

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '' });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    { icon: '🎨', title: 'Diseños Únicos', desc: 'Mates artesanales con estilo argentino' },
    { icon: '🌿', title: '100% Natural', desc: 'Calabaza y madera de primera calidad' },
    { icon: '🇦🇷', title: 'Hecho en Argentina', desc: 'Tradición y artesanía local' }
  ];

  const products = [
    { name: 'Mate Imperial', price: '$12.500', img: '🧉', desc: 'Calabaza curada premium' },
    { name: 'Mate Camionero', price: '$8.900', img: '🥤', desc: 'Ideal para viajes' },
    { name: 'Mate de Madera', price: '$15.300', img: '🪵', desc: 'Algarrobo tallado' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`¡Gracias ${formData.name}! Te contactaremos pronto 😊`);
    setFormData({ name: '', email: '' });
  };

  return (
    <div className="landing-container">
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          overflow-x: hidden;
        }

        .landing-container {
          width: 100%;
          min-height: 100vh;
        }

        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 1.5rem 5%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: all 0.3s ease;
        }

        .navbar.scrolled {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        }

        .logo {
          font-size: 1.5rem;
          font-weight: 800;
          color: #2d5016;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .nav-links {
          display: flex;
          gap: 2rem;
          list-style: none;
        }

        .nav-links a {
          text-decoration: none;
          color: #333;
          font-weight: 500;
          transition: color 0.3s ease;
          cursor: pointer;
        }

        .nav-links a:hover {
          color: #5a8f3a;
        }

        .hero {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          position: relative;
          overflow: hidden;
        }

        .hero::before {
          content: '';
          position: absolute;
          width: 500px;
          height: 500px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          top: -200px;
          right: -200px;
          animation: float 6s ease-in-out infinite;
        }

        .hero::after {
          content: '';
          position: absolute;
          width: 300px;
          height: 300px;
          background: rgba(255, 255, 255, 0.08);
          border-radius: 50%;
          bottom: -100px;
          left: -100px;
          animation: float 8s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(30px); }
        }

        .hero-content {
          text-align: center;
          color: white;
          max-width: 800px;
          z-index: 1;
        }

        .hero h1 {
          font-size: 4rem;
          margin-bottom: 1rem;
          animation: fadeInUp 1s ease;
          line-height: 1.2;
        }

        .hero p {
          font-size: 1.5rem;
          margin-bottom: 2rem;
          opacity: 0.95;
          animation: fadeInUp 1s ease 0.2s backwards;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .cta-button {
          padding: 1rem 3rem;
          font-size: 1.1rem;
          font-weight: 600;
          border: none;
          border-radius: 50px;
          background: white;
          color: #667eea;
          cursor: pointer;
          transition: all 0.3s ease;
          animation: fadeInUp 1s ease 0.4s backwards;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }

        .cta-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
        }

        .cta-button:active {
          transform: translateY(-1px);
        }

        .section {
          padding: 5rem 5%;
        }

        .section-title {
          text-align: center;
          font-size: 2.5rem;
          margin-bottom: 3rem;
          color: #333;
          position: relative;
        }

        .section-title::after {
          content: '';
          display: block;
          width: 80px;
          height: 4px;
          background: linear-gradient(90deg, #667eea, #764ba2);
          margin: 1rem auto;
          border-radius: 2px;
        }

        .features {
          background: #f8f9fa;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .feature-card {
          background: white;
          padding: 2.5rem;
          border-radius: 20px;
          text-align: center;
          transition: all 0.3s ease;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
          cursor: pointer;
        }

        .feature-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
        }

        .feature-card.active {
          transform: scale(1.05);
          box-shadow: 0 20px 50px rgba(102, 126, 234, 0.3);
        }

        .feature-icon {
          font-size: 4rem;
          margin-bottom: 1rem;
          display: block;
        }

        .feature-card h3 {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
          color: #333;
        }

        .feature-card p {
          color: #666;
          line-height: 1.6;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .product-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
        }

        .product-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
        }

        .product-image {
          height: 200px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 5rem;
        }

        .product-info {
          padding: 1.5rem;
        }

        .product-info h3 {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
          color: #333;
        }

        .product-info p {
          color: #666;
          margin-bottom: 1rem;
        }

        .product-price {
          font-size: 1.8rem;
          font-weight: 700;
          color: #5a8f3a;
          margin-bottom: 1rem;
        }

        .buy-button {
          width: 100%;
          padding: 0.8rem;
          border: none;
          border-radius: 10px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .buy-button:hover {
          transform: scale(1.02);
          box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
        }

        .contact {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .contact .section-title {
          color: white;
        }

        .contact .section-title::after {
          background: white;
        }

        .contact-form {
          max-width: 500px;
          margin: 0 auto;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 500;
        }

        .form-group input {
          width: 100%;
          padding: 1rem;
          border: none;
          border-radius: 10px;
          font-size: 1rem;
          background: rgba(255, 255, 255, 0.9);
          transition: all 0.3s ease;
        }

        .form-group input:focus {
          outline: none;
          background: white;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
        }

        .submit-button {
          width: 100%;
          padding: 1rem;
          border: 2px solid white;
          border-radius: 50px;
          background: transparent;
          color: white;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .submit-button:hover {
          background: white;
          color: #667eea;
          transform: translateY(-2px);
        }

        .footer {
          background: #1a1a1a;
          color: white;
          text-align: center;
          padding: 2rem;
        }

        .footer p {
          opacity: 0.7;
        }

        @media (max-width: 768px) {
          .hero h1 {
            font-size: 2.5rem;
          }

          .hero p {
            font-size: 1.2rem;
          }

          .nav-links {
            display: none;
          }

          .section {
            padding: 3rem 5%;
          }
        }
      `}</style>

      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="logo">🧉 MateArtesanal</div>
        <ul className="nav-links">
          <li><a href="#productos">Productos</a></li>
          <li><a href="#caracteristicas">Características</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>Mates Artesanales 🇦🇷</h1>
          <p>La tradición argentina en cada sorbo. Mates únicos hechos a mano</p>
          <button className="cta-button" onClick={() => document.getElementById('productos')?.scrollIntoView({ behavior: 'smooth' })}>
            Ver Catálogo
          </button>
        </div>
      </section>

      <section id="caracteristicas" className="section features">
        <h2 className="section-title">¿Por qué elegirnos?</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`feature-card ${activeFeature === index ? 'active' : ''}`}
              onMouseEnter={() => setActiveFeature(index)}
            >
              <span className="feature-icon">{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="productos" className="section">
        <h2 className="section-title">Nuestros Mates</h2>
        <div className="products-grid">
          {products.map((product, index) => (
            <div key={index} className="product-card">
              <div className="product-image">{product.img}</div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.desc}</p>
                <div className="product-price">{product.price}</div>
                <button className="buy-button">Comprar Ahora</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contacto" className="section contact">
        <h2 className="section-title">Contactanos</h2>
        <div className="contact-form">
          <div className="form-group">
            <label htmlFor="name">Nombre</label>
            <input
              id="name"
              type="text"
              placeholder="Tu nombre"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="tu@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <button className="submit-button" onClick={handleSubmit}>
            Enviar Consulta
          </button>
        </div>
      </section>

      <footer className="footer">
        <p>© 2024 MateArtesanal - Tradición Argentina</p>
      </footer>
    </div>
  );
}