<template>
  <div class="container mt-5" :key="renderKey">
    <h2 class="text-center mb-4">Carrito de Compras</h2>
    <div class="row justify-content-center">
      <div class="col-md-8">
        <div v-if="cartItems.length > 0" class="list-group">
          <div v-for="item in cartItems" :key="item.id" class="list-group-item d-flex justify-content-between align-items-center mb-3">
            <div>
              <h5>{{ item.name }}</h5>
              <p>Cantidad: {{ item.quantity }}</p>
              <p>Precio: ${{ item.price }}</p>
              <div v-if="item.requiresFile" class="mt-2">
                <div class="input-group mb-3">
                  <input
                    type="file"
                    class="form-control"
                    :id="`inputGroupFile-${item.id}`"
                    @change="handleFileChange(item.id, $event)"
                    :class="{ 'is-invalid': errors[item.id]?.file }"
                    ref="fileInput"
                    :style="{ display: item.uploadedFileName ? 'none' : 'block' }"
                  />
                  <label class="input-group-text" :for="`inputGroupFile-${item.id}`">Modificar</label>
                </div>
                
                <div v-if="errors[item.id]?.file" class="invalid-feedback">
                  {{ errors[item.id].file }}
                </div>
                <small v-if="item.uploadedFileName" class="text-success">Archivo cargado: {{ item.uploadedFileName }}</small>
                
              </div>
            </div>
            <div>
              <button @click="removeItem(item.id)" class="btn btn-danger btn-sm">Eliminar</button>
            </div>
          </div>
          <div class="mt-4">
            <h4>Total: ${{ cartTotal }}</h4>
            <button @click="checkout" class="btn btn-primary w-100 mt-2" :disabled="isCheckoutDisabled">
              Finalizar Compra
            </button>
            <div v-if="message" class="mt-3" :class="{ 'text-success': success, 'text-danger': !success }">
              {{ message }}
            </div>
          </div>
        </div>
        <p v-else class="text-center">El carrito está vacío.</p>
      </div>
    </div>
    <div class="info-box">
      <p>Recordá registrarte para poder realizar una compra en nuestra tienda y escribinos a nuestro Whatsapp para coordinar forma de envío en caso de solicitarlo.</p>
    </div>
  </div>
</template>

<script>
import { ref, nextTick, computed, watch } from 'vue';
import { useStore } from '../stores/store.js';

export default {
  setup() {
    const store = useStore();
    const errors = ref({});
    const message = ref('');
    const success = ref(false);
    const renderKey = ref(0);
    const fileInput = ref(null);

    const handleFileChange = (productId, event) => {
      try {
        const file = event.target.files[0];
        if (!file) return;

        if (!['image/jpeg', 'image/png', 'application/pdf'].includes(file.type)) {
          errors.value[productId] = { file: 'Solo se aceptan imágenes (JPEG/PNG) o PDFs.' };
          store.setFileForItem(productId, null, '');
        } else if (file.size > 10 * 1024 * 1024) {
          errors.value[productId] = { file: 'El archivo no puede superar los 10MB.' };
          store.setFileForItem(productId, null, '');
        } else {
          errors.value[productId] = { file: null };
          store.setFileForItem(productId, file, file.name);
          nextTick(() => {
            renderKey.value += 1;
          });
        }
      } catch (error) {
        console.error('Error in handleFileChange:', error);
      }
    };

    const removeItem = async (productId) => {
      store.removeFromCart(productId);
      delete errors.value[productId];
      await nextTick();
    };

    const modifyFile = (productId) => {
      store.setFileForItem(productId, null, '');
      delete errors.value[productId]?.file;
      nextTick(() => {
        renderKey.value += 1;
        const input = fileInput.value.find(input => input.id === `inputGroupFile-${productId}`);
        if (input) input.click();
      });
    };

    const hasMissingFiles = () => {
      return store.cart.some(item => item.requiresFile && !item.uploadedFile);
    };

    const missingItemsList = computed(() => {
      return store.cart
        .filter(item => item.requiresFile && !item.uploadedFile)
        .map(item => item.name)
        .join(', ');
    });

    const isCheckoutDisabled = computed(() => {
      return !store.isAuthenticated || store.cart.length === 0 || hasMissingFiles();
    });

    const checkout = async () => {
      message.value = '';
      success.value = false;

      const missingFiles = store.cart.filter(item => item.requiresFile && !item.uploadedFile);
      if (missingFiles.length > 0) {
        message.value = `Por favor, sube los archivos requeridos para los productos: ${missingItemsList.value}.`;
        success.value = false;
        return;
      }

      if (!store.isAuthenticated) {
        message.value = 'Debes iniciar sesión para finalizar la compra.';
        success.value = false;
        return;
      }

      const formData = new FormData();
      formData.append('userId', store.userId || '');
      const cartData = store.cart.map(item => ({
        id: item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        uploadedFileName: item.uploadedFileName || '',
      }));
      formData.append('cart', JSON.stringify(cartData));

      let hasInvalidFiles = false;
      store.cart.forEach(item => {
        if (item.uploadedFile) {
          const file = item.uploadedFile;
          console.log(`Validando archivo para ${item.name}:`, { type: file.type, size: file.size });
          if (!file || !file.type || !file.size || 
              !['image/jpeg', 'image/png', 'application/pdf'].includes(file.type) || 
              file.size > 10 * 1024 * 1024) {
            hasInvalidFiles = true;
            errors.value[item.id] = { file: 'Archivo inválido o excede 10MB.' };
          } else {
            formData.append('files', file);
          }
        }
      });

      if (hasInvalidFiles) {
        message.value = 'Por favor, corrige los archivos inválidos antes de continuar.';
        success.value = false;
        return;
      }

      console.log('Datos enviados al backend:', { userId: store.userId, cart: cartData });
      try {
        const response = await fetch('/api/finalize-purchase', {method: 'POST', body: formData });
        console.log('Response status:', response.status);
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Error al finalizar la compra');

        console.log('Compra finalizada: Por favor abone al alias: "alias.neoprint" y comparta el comprobante al whatsapp. muchas gracias!', data);
        message.value = data.message;
        success.value = true;
        store.cart = [];
        errors.value = {};
        renderKey.value += 1;
      } catch (err) {
        console.error('Error al finalizar la compra - Detalle:', err);
        message.value = err.message || 'Error al finalizar la compra.';
        success.value = false;
      }
    };

    watch(() => store.cart, (newCart) => {
      nextTick(() => {
        renderKey.value += 1;
      });
    }, { deep: true });

    return { store, cartItems: store.cart, errors, message, success, handleFileChange, removeItem, modifyFile, hasMissingFiles, checkout, cartTotal: store.cartTotal, renderKey, missingItemsList, isCheckoutDisabled, fileInput };
  },
};
</script>


<style scoped>
.container {
  margin: 0 auto;
  padding: 0 20px;
  
}

h2 {
  font-size: 1.875rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
  padding-top: 2rem;
}

.list-group-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem ;
  border-bottom: 1px solid #eef1f5;
}

.list-group-item h5 {
  font-size: 1.125rem;
  font-weight: 600;
}

.list-group-item button {
  color: #c53030;
  background: none;
  border: none;
  cursor: pointer;
}

.list-group-item button:hover {
  color: #9b2c2c;
}

.mt-4 h4 {
  font-size: 1.25rem;
  font-weight: bold;
  margin-top: 1rem;
}

.btn-primary {
  background-color: #02b302;
  border-color: #02b302;
  padding: 10px 20px;
}

.btn-primary:hover {
  background-color: #42f542;
  border-color: #42b542;
}

.btn-primary:disabled {
  background-color: #cccccc;
  border-color: #cccccc;
  cursor: not-allowed;
}

.info-box {
  flex: 90%;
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

@media (max-width: 768px) {
  .list-group-item {
    flex-direction: column;
    align-items: flex-start;
    padding: 0.5rem 0;
  }

  .list-group-item button {
    margin-top: 0.5rem;
  }

  .btn-primary {
    width: 100%;
    padding: 8px;
  }

  .info-box {
    margin-top: 1rem;
    padding: 1rem;
    font-size: 1rem;
  }
}

@media (max-width: 480px) {
  h2 {
    font-size: 1.5rem;
  }

  .list-group-item h5 {
    font-size: 1rem;
  }

  .mt-4 h4 {
    font-size: 1.1rem;
  }

  .btn-primary {
    padding: 6px;
  }
}
</style>