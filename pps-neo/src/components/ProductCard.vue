<template>
  <div class="product-card">
    <img :src="product.image" :alt="product.name" class="product-image" />
    <div class="product-details">
      <h3 class="product-name">{{ product.name }}</h3>
      <p>{{ product.description }}</p>
      <p class="product-price"> ${{ product.price }}</p>
    </div>
    <button @click="addToCart" class="add-to-cart-btn">Agregar al carrito</button>
  </div>
</template>

<script>
import { useStore } from '@/stores/store.js';

export default {
  props: {
    product: Object,
  },
  setup(props) {
    const store = useStore();
    const addToCart = () => {
      if (props.product) store.addToCart(props.product);
    };
    const imageError = (event) => {
      event.target.src = 'src/assets/images/default.jpg';
    };
    return { addToCart, imageError };
  },
};
</script>

<style scoped>
.product-card {
  border: 1px solid #ddd;
  border-radius: 0.5rem;
  overflow: hidden;
  display: flex;
  flex-direction: column; 
  justify-content: space-between;
  height: 100%; 
  transition: transform 0.2s;
}

.product-card:hover {
  transform: scale(1.05);
}

.product-image {
  width: 100%;
  height: auto;
  object-fit: cover;
}

.product-details {
  padding: 1rem;
  text-align: center;
  flex-grow: 1; 
}

.product-name {
  margin: 0.5rem 0;
  font-size: 1.1rem;
  color: #333;
}

.product-price {
  margin: 0.5rem 0;
  font-size: 1.5rem;
  color: #28a745;
  font-weight: bold;
}

.add-to-cart-btn {
  background-color: #343a40;
  color: #fff;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 0.25rem;
  cursor: pointer;
  width: 100%;
  margin-top: auto;
}

.add-to-cart-btn:hover {
  background-color: #00c817;
}
</style>