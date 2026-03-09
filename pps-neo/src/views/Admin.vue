<template>
  <div class="container my-5">
    <h1 class="text-center mb-4">Panel de Administración</h1>

    <table class="table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Cliente</th>
          <th>Productos</th>
          <th>Fecha</th>
          <th>Total</th>
          <th>Archivos</th>
          <th>Pagado</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="pedido in pedidos" :key="pedido.pedido_id">
          <td>{{ pedido.pedido_id }}</td>
          <td>{{ pedido.cliente_nombre }}</td>
          <td>{{ getProductsNames(pedido.cart) }}</td>
          <td>{{ formatDate(pedido.fecha) }}</td>
          <td>{{ pedido.total }} ARS</td>
          <td>
            <a
              v-for="(file, index) in JSON.parse(pedido.files || '[]')"
              :key="index"
              :href="`/api/download/${pedido.pedido_id}/${index}`"
              target="_blank"
              class="btn btn-success btn-sm me-1"
              v-if="pedido.files && JSON.parse(pedido.files).length"
            >
              {{ file.originalname || `Archivo ${index + 1}` }}
            </a>
          </td>
          <td>
            <input type="checkbox" v-model="pedido.pagado" @change="guardarPagados" class="custom-check"/>
          </td>
        </tr>
      </tbody>
    </table>

    <div v-if="error" class="alert alert-danger mt-3">{{ error }}</div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';

export default {
  setup() {
    const pedidos = ref([]);
    const error = ref(null);

    const getProductsNames = (cartJson) => {
      try {
        const cart = JSON.parse(cartJson || '[]');
        return cart.map(item => item.name).join(', ');
      } catch {
        return 'N/A';
      }
    };

    const formatDate = (dateStr) => {
      return dateStr ? new Date(dateStr).toLocaleString() : 'N/A';
    };

   
    const guardarPagados = () => {
      const estadoPagados = {};
      pedidos.value.forEach(p => {
        estadoPagados[p.pedido_id] = p.pagado;
      });
      localStorage.setItem('pedidosPagados', JSON.stringify(estadoPagados));
    };

    onMounted(async () => {
      try {
        console.log('Cargando pedidos desde: /api/pedidos');
        const response = await fetch('/api/pedidos');
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

        const data = await response.json();
        pedidos.value = data.map(p => ({ ...p, pagado: false }));

        
        const guardados = JSON.parse(localStorage.getItem('pedidosPagados') || '{}');
        pedidos.value.forEach(p => {
          if (guardados[p.pedido_id] !== undefined) {
            p.pagado = guardados[p.pedido_id];
          }
        });

      } catch (err) {
        console.error('Error al cargar pedidos:', err);
        error.value = err.message;
      }
    });

    return { pedidos, getProductsNames, formatDate, error, guardarPagados };
  },
};
</script>

<style scoped>
.table { background-color: #f8f9fa; }
.btn-success { margin-bottom: 5px; }

.custom-check {
  width: 20px;
  height: 20px;
  accent-color: #28a745;
  cursor: pointer;
  transition: 0.2s;
}

.custom-check:checked {
  box-shadow: 0 0 4px #28a745;
}
</style>
