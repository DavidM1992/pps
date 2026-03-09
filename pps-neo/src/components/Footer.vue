<template>
  <footer class="bg-dark text-white py-4">
    <div class="container">
      <div class="row">
        <div class="col-md-3 mb-3 text-center">
          <div class="iso">
            <img src="@/assets/images/iso-neo.png" alt="ISO Neo">
          </div>
        </div>
        <div class="col-md-3 mb-3 text-center">
          <h5>Enlaces Útiles</h5>
          <ul class="list-unstyled">
            <li><router-link to="/tienda" class="text-white text-decoration-none">Tienda</router-link></li>
            <li><router-link to="/contacto" class="text-white text-decoration-none">Contacto</router-link></li>
            <li><router-link to="/como-comprar" class="text-white text-decoration-none">¿Cómo comprar?</router-link></li>
          </ul>
        </div>
        <div class="col-md-3 mb-3 text-center">
          <h5>Contacto</h5>
          <p>Email: info@neoprint.com.ar</p>
          <p>Teléfono: +54 9 3564 427041</p>
          <p><i class="bi bi-whatsapp"></i> +54 9 3564 52-4981</p>
          <p>Dirección: Belgrano 2066 San Francisco, Córdoba, Argentina</p>
        </div>
        <div class="col-md-3 mb-3 text-center">
          <h5>Síguenos</h5>
          <div class="d-flex gap-3 justify-content-center">
            <a href="https://www.facebook.com/NeoPrintSF" class="text-white"><i class="bi bi-facebook"></i></a>
            <a href="https://www.instagram.com/neoprintsf/" class="text-white"><i class="bi bi-instagram"></i></a>
          </div>
        </div>
      </div>
      <hr class="bg-light">
      <div class="text-center">
        <p class="mb-0">&copy; 2025 Neoprint. Todos los derechos reservados.</p>
      </div>
    </div>
  </footer>
</template>


<style scoped>
footer {
  color: #ffffff;
  margin-top: 20px;
}

footer a:hover {
  color: #42f542;
}

footer .bi {
  font-size: 1.5rem;
}

.iso img {
  height: 80px;
  width: auto;
  max-height: 80px;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .row {
    flex-direction: column;
    text-align: center;
  }

  .col-md-3 {
    margin-bottom: 1.5rem;
  }

  .iso img {
    height: 40px;
    max-height: 40px;
  }

  footer .bi {
    font-size: 1.2rem;
  }
}
</style>