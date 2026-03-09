<template>
  <div class="container">
    <h1 class="text-center mb-4 title">Cómo Realizar una Compra</h1>
    <ol class="instruction-list">
      <li class="instruction-item">
        <i class="bi bi-person-plus-fill"></i>
        <strong>Regístrate o Inicia Sesión:</strong> Accede a la página principal y haz clic en "Registrarse" o "Iniciar sesión" para crear una cuenta o ingresar con tu usuario. Esto es necesario para realizar compras.
      </li>
      <li class="instruction-item">
        <i class="bi bi-search"></i>
        <strong>Explora los Productos:</strong> Navega a la sección "Tienda" para ver todos los productos disponibles. Usa la barra de búsqueda si necesitas encontrar algo específico.
      </li>
      <li class="instruction-item">
        <i class="bi bi-cart-plus"></i>
        <strong>Agrega Productos al Carrito:</strong> Haz clic en "Agregar al carrito" en la tarjeta de cada producto que desees comprar. Puedes revisar tu carrito en cualquier momento.
      </li>
      <li class="instruction-item">
        <i class="bi bi-cart-check"></i>
        <strong>Revisa y Confirma tu Carrito:</strong> Ve a la sección de carrito (ícono de carrito en la esquina) para verificar los productos seleccionados. Ajusta cantidades, carga los archivos o elimina ítems si es necesario.
      </li>
      <li class="instruction-item">
        <i class="bi bi-truck"></i>
        <strong>Coordina el Envío:</strong> Una vez listo, contáctanos por Whatsapp (número disponible en la sección de contacto) para coordinar la forma de envío y confirmar los detalles.
      </li>
      <li class="instruction-item">
        <i class="bi bi-credit-card"></i>
        <strong>Realiza el Pago:</strong> Una vez que oprimas el botón "Finalizar compra" te saldrá el alias al que debes hacer la transferencia".
      </li>
      <li class="instruction-item">
        <i class="bi bi-box-seam"></i>
        <strong>Recibe tu Compra:</strong> Una vez confirmado el pago, te notificaremos y coordinaremos la entrega según lo acordado.
      </li>
    </ol>
  </div>
</template>

<script>
export default {
  setup() {
    return {};
  },
};
</script>

<style scoped>
.container {
  max-width: 600px;
  margin: 80px auto;
  padding: 20px;
  background: linear-gradient(135deg, #ffffff 0%, #06bc00 100%);
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  border: 2px solid #09b600;
}

.title {
  color: #343a40;
  font-size: 1.8rem;
  font-weight: 700;
  text-transform: uppercase;
  background: linear-gradient(90deg, #28a745, #000000);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.instruction-list {
  list-style-type: none;
  padding-left: 0;
}

.instruction-item {
  margin-bottom: 1.5rem;
  padding: 15px;
  background: #fff;
  border-left: 4px solid #28a745;
  border-radius: 5px;
  transition: transform 0.3s, box-shadow 0.3s;
  position: relative;
}

.instruction-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 15px rgba(40, 167, 69, 0.2);
}

.instruction-item i {
  color: #ff6f61;
  margin-right: 10px;
  font-size: 1.2rem;
}

.instruction-item strong {
  color: #00ab00;
  font-weight: 600;
}

.instruction-item p {
  margin: 0.5rem 0 0;
  color: #333;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .container {
    margin: 40px auto;
    padding: 15px;
  }

  .title {
    font-size: 1.4rem;
  }

  .instruction-item {
    padding: 10px;
    margin-bottom: 1rem;
  }

  .instruction-item i {
    font-size: 1rem;
  }
}
</style>