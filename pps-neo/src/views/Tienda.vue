<template>
  <div class="main-container">
    <div class="container">
      <div class="category-grid">
        <ProductCard v-for="product in products" :key="product.id" :product="product" />
      </div>
    </div>
    <div class="info-box">
      <p>Recordá registrarte para poder realizar una compra en nuestra tienda y escribinos a nuestro Whatsapp para coordinar forma de envío en caso de solicitarlo.</p>
    </div>
  </div>
</template>

<script>
import Header from '../components/Header.vue';
import ProductCard from '../components/ProductCard.vue';
import { useStore } from '../stores/store.js';
import { computed } from 'vue'; 
import Footer from '../components/Footer.vue';

export default {
  components: { Header, ProductCard, Footer },
  setup() {
    const store = useStore();

    const products = computed(() => store.filteredProducts);

    return {
      products,
    };
  },
};
</script>

<style scoped>
.main-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}

.container {
  flex: 3;
  width: 100%;
  margin: 0 auto;
  padding: 0 20px;
  padding-top: 2rem;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 1.5rem;
  padding-bottom: 2rem;
  align-items: stretch;
}

.info-box {
  flex: 100%; 
  background-color: #28a745; 
  color: #fff;
  padding: 1.5rem;
  border-radius: 0.5rem;
  margin-top: 1.5rem;
  text-align: center;
  font-size: 1.1rem;
}

.info-box p {
  margin: 0;
}

@media (max-width: 1200px) {
  .category-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (max-width: 992px) {
  .category-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .main-container {
    flex-direction: column;
  }

  .container {
    flex: 100%;
  }

  .category-grid {
    grid-template-columns: 1fr;
    align-items: stretch;
  }

  .info-box {
    margin-top: 1rem;
    padding: 1rem;
    font-size: 1rem;
  }
}

@media (max-width: 576px) {
  .category-grid {
    grid-template-columns: 1fr;
  }
}
</style>