<template>
  <div>
    <div class="tab-container">
      <button
        v-for="(tab, index) in tabs"
        :key="index"
        class="tab-button"
        @click="activeTab = tab.id"
        :class="{ active: activeTab === tab.id }"
      >
        {{ tab.title }}
        <span class="toggle-icon">{{ tab.isVisible ? '▲' : '▼' }}</span>
      </button>
    </div>

    <div class="tab-content">
      <div class="product-content" v-show="activeTab === 'gran-formato'">
        <div class="text-column">
          <h3>¿Qué es?</h3>
          <p>
            Es todo material impreso desde impresoras de gran tamaño llamadas plotters de impresión. Se utilizan tintas de impresión amigables con el medio ambiente llamadas Eco Solventes, las cuales tienen la particularidad de ser resistentes al exterior por largo tiempo. Los materiales más comúnmente utilizados son: Vinilos de impresión (en sus diferentes opciones) los cuales normalmente se adhieren a la superficie que se necesite cubrir. Lonas Vinílicas (en varios tipos) utilizadas mayormente tensadas sobre bastidores para cartelería o en banners.
          </p>
          <h3>Materiales</h3>
          <ul>
            <li>Vinilo blanco</li>
            <li>Vinilo cristal</li>
            <li>Vinilo vehicular</li>
            <li>Efecto esmerilado</li>
            <li>Microperforado</li>
            <li>Vinilo color</li>
            <li>Tela bandera</li>
            <li>Lona frontlight</li>
            <li>Lona backlight</li>
            <li>Block out</li>
          </ul>
        </div>
        <div class="image-column">
          <div class="icon-circle">
            <i class="fas fa-print"></i>
          </div>
        </div>
      </div>

      <div class="product-content" v-show="activeTab === 'digital-rotulacion'">
        <div class="text-column">
          <h3>¿Qué es?</h3>
          <p>
            La impresión digital y la rotulación permite la realización de elementos como calcos, etiquetas, rótulos, etc., de manera rápida, sin cantidades mínimas y sin la necesidad de matrices de impresión, lo que permite realizar infinitas opciones y posibilidades.
          </p>
          <h3>Materiales</h3>
          <ul>
            <li>Vinilos Brillosos</li>
            <li>Vinilos matte</li>
            <li>Vinilos traslúcidos</li>
            <li>Efecto esmerilado</li>
            <li>Lona</li>
            <li>Vinilos fluor</li>
            <li>Vinilos reflectivos</li>
            <li>Vinilos efectos especiales</li>
          </ul>
          
          <h3>Opciones principales</h3>
          <p>
            Existen para esto 2 opciones principales: <br>
            <strong>Impresión y corte:</strong> permite imprimir full color en distintos materiales con la posibilidad de realizar un corte con la forma deseada y en prácticamente cualquier tamaño. <br>
            <strong>Rotulación:</strong> partiendo de materiales de color (vinilos de corte) permite cortar textos, logos, y cualquier forma que se necesite pudiéndose incluso combinar varios tipos de vinilos (como traslúcidos, fluor, reflectivos, etc.) y varios colores.
          </p>
        </div>
        <div class="image-column">
          <div class="icon-circle">
            <i class="fas fa-pen-fancy"></i>
          </div>
        </div>
      </div>

      <div class="product-content" v-show="activeTab === 'grafica-corporea'">
        <div class="text-column">
          <h3>¿Qué es?</h3>
          <p>
            La gráfica corpórea se basa en la confección de textos, logos, etc., en materiales con cuerpo o profundidad. Existe una gran variedad de materiales utilizables que van desde milímetros de espesor hasta varios centímetros, entre los más comunes se encuentran: polyfan (poliestireno de alta densidad), acrílico, chapa, aluminio, aceros de todo tipo, MDF, maderas, PVC, PAI, PET, entre otros.
          </p>
          <h3>Materiales</h3>
          <ul>
            <li>Polyfan</li>
            <li>PVC</li>
            <li>Plásticos</li>
            <li>Vidrio</li>
            <li>Metales de todo tipo</li>
            <li>Maderas</li>
            <li>Telgopor</li>
            <li>Acrílico y policarbonato</li>
            <li>Aluminio compuesto</li>
          </ul>
          
          <h3>Características y aplicaciones</h3>
          <p>
            A su vez, dependiendo del material, pueden utilizarse en su color original, pintados, rotulados con diferentes materiales y efectos. Pueden ser colocadas directamente sobre materiales existentes (como pared, mampostería, etc.) o combinarse con cartelería de todo tipo. Además, algunos materiales pueden ser iluminados desde su interior generando un impactante efecto.
          </p>
        </div>
        <div class="image-column">
          <div class="icon-circle">
            <i class="fas fa-cube"></i>
          </div>
        </div>
      </div>

      <div class="product-content" v-show="activeTab === 'otros'">
        <div class="text-column">
          <h3>Domes</h3>
          <p>
            Los domes o calcos resinados están compuestos por una resina cristal aplicada sobre una etiqueta adhesiva, dándole volumen y brillo. Este sistema también ofrece versatilidad y durabilidad, siendo ideal para personalización de marcas y productos. Se puede aplicar sobre etiquetas de diferentes formas y tamaños, haciendo de este un sistema versátil pudiéndole dar infinidad de usos, gracias a su gran resistencia y durabilidad tanto en interiores como al exterior. El sistema permite realizar domes letra por letra, o con figuras con formas separadas, full color, excelente para la aplicación de marcas de electrodomésticos, vehículos, cartelería, etc.
          </p>
          <h3>Artículos publicitarios</h3>
          <ul>
            <li>Artículos para promociones</li>
            <li>Regalería</li>
            <li>Regalos Empresariales</li>
            <li>etc.</li>
          </ul>
          <p>
            Prácticamente cualquier artículo de uso cotidiano puede ser personalizado mediante impresión, ya sea para uso personal como para entregar en eventos, utilización en oficinas, empresas o negocios, etc.
          </p>
          <h3>Policarbonato Lexan</h3>
          <p>El Policarbonato Lexan impreso en UV es un material resistente y versátil, ideal para tableros de máquinas, paneles de control y aplicaciones industriales. Combina la durabilidad del policarbonato Lexan, con alta resistencia al impacto y estabilidad, con la impresión UV directa, que ofrece diseños vibrantes, duraderos y resistentes a la luz y productos químicos. Perfecto para entornos exigentes, permite personalización con acabados mate o brillante, recortes y fácil instalación, siendo también útil para señalizaciones y carcasas protectoras.</p>
          <h3>Neón LED</h3>
          <p>Los Neón LED con base de policarbonato son carteles luminosos que combinan la estética del neón tradicional con tecnología LED eficiente. Fabricados con policarbonato resistente y ligero, ofrecen difusión uniforme de luz, resistencia a impactos y rayos UV, y un acabado impermeable. Ideales para publicidad y decoración, destacan por su diseño personalizado, durabilidad y bajo consumo energético, transformando espacios con un toque moderno.</p>
          <h3>Impresión directa UV sobre rígidos</h3>
          <p>La impresión directa UV sobre rígidos es una técnica avanzada que aplica tintas curadas por luz ultravioleta directamente sobre materiales rígidos como policarbonato, acrílico, madera, etc. Este proceso ofrece impresiones de alta resolución con colores vibrantes y detalles precisos, ideales para carteles, señalizaciones y paneles decorativos.
Resistente a rayos UV, arañazos y condiciones climáticas, garantiza durabilidad excepcional en interiores y exteriores. Su versatilidad permite personalización en diversos espesores y acabados, con secado instantáneo que reduce tiempos de producción. Perfecta para proyectos publicitarios o industriales, combina calidad profesional con eficiencia, adaptándose a las necesidades específicas de cada cliente</p>
          <h3>Serigrafía</h3>
          <p>
            La serigrafía es una técnica de impresión que consiste en estampar con tintas que pasan a través de una matriz con micropuntos. Este sistema es ideal para tiradas altas, con un bajo costo en muy alta calidad y con gran durabilidad. Existe una gran variedad de tintas, desde flexibles, fluorescentes, con cuerpo, reflectivas, entre otras. Otra ventaja de este sistema es que puede realizarse prácticamente sobre cualquier tipo de material, ya sea rígido o flexible.
          </p>
          
        </div>
        <div class="image-column">
          <div class="icon-circle">
            <i class="fas fa-tools"></i>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue';

export default {
  name: 'InfoProductos',
  setup() {
    const activeTab = ref('gran-formato'); 
    const tabs = [
      { id: 'gran-formato', title: 'Impresión Gran Formato' },
      { id: 'digital-rotulacion', title: 'Impresión Digital y Rotulación' },
      { id: 'grafica-corporea', title: 'Gráfica Corpórea' },
      { id: 'otros', title: 'Otros' },
    ];

    return { activeTab, tabs };
  },
};
</script>

<style scoped>
.product-section {
  padding: 60px 20px;
  background-color: #f1f8e9;
  color: #2f2f2f;
}

.tab-container {
  display: flex;
  width: 100%;
  background-color: #e6f3e6;
  border-bottom: 1px solid #d0e7d0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.tab-button {
  flex: 1;
  padding: 12px 20px;
  font-size: 1.3rem;
  font-weight: 600; 
  color: #2f2f2f;
  background-color: transparent;
  border: none;
  cursor: pointer;
  text-align: center;
  transition: background-color 0.3s ease, color 0.3s ease;
  position: relative;
}

.tab-button.active {
  background-color: #a9d6a9; 
  color: #1d9c00;
}

.tab-button.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: #1d9c00;
}

.toggle-icon {
  margin-left: 8px;
  font-size: 1rem;
  transition: transform 0.3s ease;
}

.tab-content {
  padding: 20px;
}

.product-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 40px;
  transition: opacity 0.3s ease;
}

.product-content[v-cloak] {
  opacity: 0;
}

.text-column {
  flex: 2;
  font-size: 1.1rem;
  line-height: 1.6;
  text-align: justify;
}

.text-column h3 {
  font-size: 1.5rem;
  color: #2c3e50;
  margin-top: 20px;
  margin-bottom: 10px;
}

.text-column ul {
  list-style-type: disc;
  padding-left: 20px;
  margin-bottom: 20px;
}

.text-column li {
  margin-bottom: 5px;
}

.image-column {
  flex: 1;
  display: flex;
  justify-content: center;
}

.icon-circle {
  width: 120px;
  height: 120px;
  background-color: #a9d6a9;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: pulse 2s infinite;
}

.icon-circle i {
  font-size: 2.5rem;
  color: #1d9c00;
}

@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
}

@media (max-width: 768px) {
  .tab-container {
    flex-direction: column;
  }

  .tab-button {
    width: 100%;
    margin-bottom: 5px;
    border-radius: 5px;
  }

  .product-content {
    flex-direction: column;
    text-align: center;
  }

  .image-column {
    margin-top: 20px;
  }

  .tab-button {
    font-size: 1.2rem;
  }
}
</style>