<template>
  <div>
    <div id="carouselExampleSlidesOnly" class="carousel slide" data-bs-ride="carousel">
      <div class="carousel-inner">
        <div class="carousel-item active">
          <img src="@/assets/images/images-carousel/img_domes.png" class="d-block w-100" alt="...">
          
        </div>
        <div class="carousel-item">
          <img src="@/assets/images/images-carousel/img_vinilos.png" class="d-block w-100" alt="...">
          
        </div>
        <div class="carousel-item">
          <img src="@/assets/images/images-carousel/img_corporeas.png" class="d-block w-100" alt="...">
          
        </div>  
        <div class="carousel-item">
          <img src="@/assets/images/images-carousel/img_carteles.png" class="d-block w-100" alt="...">
          
        </div>
        <div class="carousel-item">
          <img src="@/assets/images/images-carousel/img_lonas.png" class="d-block w-100" alt="...">
          
        </div>
      </div>
    </div>

    <section class="about-us-section">
      <div class="container">
        <h2 class="section-title">Sobre Nosotros</h2>
        <div class="about-content">
          <div class="text-column">
            <p>
              Con más de 20 años de trayectoria, neoprint comenzó como un pequeño emprendimiento pionero en la impresión digital de gran formato para material publicitario. Gracias a la confianza de nuestros clientes y la creciente demanda, incorporamos nuevas tecnologías, ampliando nuestra gama de productos. Hoy, somos una empresa especializada en soluciones gráficas para la publicidad y comunicación de tu negocio, con un equipo joven, multidisciplinario y dinámico que impulsa nuestra competitividad en el mercado. Nos destacamos en la creación de gráfica publicitaria de alto impacto, ofreciendo servicios como impresión de pequeño y gran formato en vinilos, lonas, banners personalizados, letras corpóreas, cartelería, rotulación de vehículos, stands para eventos, etc.; todos diseñados con precisión y adaptados a las necesidades de cada cliente. Además, utilizamos técnicas avanzadas como impresión UV y acabados especiales para garantizar durabilidad y calidad excepcional en cada proyecto, posicionándonos como líderes en innovación gráfica.
            </p>
            <a href="InfoProductos" class="learn-more-btn">Conoce más</a>
          </div>
          <div class="image-column">
            <div class="icon-circle">
              <i class="fas fa-print"></i>
            </div>
          </div> 
        </div>
      </div>
    </section>

    <div class="marcas"> <img src="@/assets/images/marcas.png" class="d-block w-100"></div>
  </div>
</template>

<script>
import Header from '../components/Header.vue';
import Footer from '../components/Footer.vue';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

export default {
  components: { Header, Footer },
 
};
</script>

<style scoped>
.carousel {
  width: 100%;
}

.carousel-inner {
  width: 100%;
}

.carousel-item {
  position: relative;
}

.carousel-item img {
  width: 100%;
  height: auto;
  object-fit: cover;
  display: block;
}

.marcas {
 width: 100%;
  height: auto;
  object-fit: cover;
  display: block;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  padding-top: 2rem;
}

.about-us-section {
  padding: 60px 20px;
  background-color: #f1f8e9;
  color: #2f2f2f;
}

.section-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1d9c00;
  text-align: center;
  margin-bottom: 40px;
  position: relative;
}

.section-title::after {
  content: '';
  width: 50px;
  height: 4px;
  background-color: #00c510;
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
}

.about-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 40px;
}

.text-column {
  flex: 2;
  font-size: 1.1rem;
  line-height: 1.6;
  text-align: justify;
  color: #2f2f2f;
}

.learn-more-btn {
  display: inline-block;
  margin-top: 20px;
  padding: 10px 20px;
  background-color: #1d9c00;
  color: white;
  text-decoration: none;
  border-radius: 5px;
  transition: background-color 0.3s ease;
}

.learn-more-btn:hover {
  background-color: #166d00;
}

.image-column {
  flex: 1;
  display: flex;
  justify-content: center;
}

.icon-circle {
  width: 120px;
  height: 120px;
  background-color: #00c510;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: pulse 2s infinite;
}

.icon-circle i {
  font-size: 2.5rem;
  color: white;
}


@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
}

@media (max-width: 768px) {
  .carousel-caption h1 {
    font-size: 1.8rem;
  }

  .carousel-caption p {
    font-size: 1rem;
  }

  .about-content {
    flex-direction: column;
    text-align: center;
  }

  .image-column {
    margin-top: 20px;
  }

  .section-title {
    font-size: 2rem;
  }
}

@media (max-width: 480px) {
  .carousel-caption h1 {
    font-size: 1.5rem;
  }

  .carousel-caption p {
    font-size: 0.9rem;
  }
}
</style>