<template>
  <div>
    <div class="container">
      <div v-if="product" class="product-detail">
        <img :src="product.image" :alt="product.name" />
        <div class="content">
          <h2>{{ product.name }}</h2>
          <p>${{ product.price }}</p>
          <p>{{ product.description }}</p>
          <button @click="addToCart">Añadir al carrito</button>
        </div>
      </div>
      <div v-else>
        <p>Producto no encontrado.</p>
      </div>
    </div>
  </div>
</template>

<script>
import Header from '../components/Header.vue'
import { useStore } from '../stores/store.js'
import { useRoute } from 'vue-router'
import Footer from '../components/Footer.vue'

export default {
  components: { Header, Footer },
  setup() {
    const store = useStore()
    const route = useRoute()
    const product = store.getProductById(route.params.id)
    const addToCart = () => {
      if (product) store.addToCart(product)
    }
    return { product, addToCart }
  },
}
</script>
<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.product-detail {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  padding: 2rem 0;
}

.product-detail img {
  width: 100%;
  max-width: 500px;
  height: 16rem;
  object-fit: cover;
  border-radius: 0.5rem;
}

.content {
  flex: 1;
}

h2 {
  font-size: 1.875rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

p {
  margin-bottom: 1rem;
}

button {
  background-color: #2b6cb0;
  color: #fff;
  padding: 0.5rem 1.5rem;
  border: none;
  border-radius: 0.25rem;
  cursor: pointer;
}

button:hover {
  background-color: #2c5282;
}

@media (max-width: 768px) {
  .product-detail {
    flex-direction: column;
  }

  .product-detail img {
    max-width: 100%;
  }
}
</style>