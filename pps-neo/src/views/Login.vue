<template>
  <div class="container mt-5" v-if="!store.isAuthenticated">
    <div class="row justify-content-center">
      <div class="col-md-6">
        <h2 class="text-center mb-4">Iniciar Sesión</h2>
        <form @submit.prevent="handleSubmit" class="needs-validation" novalidate>
          <div class="mb-3">
            <label for="email" class="form-label">Email</label>
            <input
              type="email"
              v-model="form.email"
              id="email"
              class="form-control"
              required
              :class="{ 'is-invalid': errors.email }"
            />
            <div v-if="errors.email" class="invalid-feedback">
              {{ errors.email }}
            </div>
          </div>
          <div class="mb-3">
            <label for="password" class="form-label">Contraseña</label>
            <input
              type="password"
              v-model="form.password"
              id="password"
              class="form-control"
              required
              :class="{ 'is-invalid': errors.password }"
            />
            <div v-if="errors.password" class="invalid-feedback">
              {{ errors.password }}
            </div>
          </div>
          <button type="submit" class="btn btn-primary w-100">Iniciar Sesión</button>
          <div v-if="message" class="mt-3" :class="{ 'text-success': success, 'text-danger': !success }">
            {{ message }}
          </div>
        </form>
        <p class="text-center mt-3">
          ¿No tienes cuenta? <router-link to="/register">Regístrate aquí</router-link>
        </p>
      </div>
    </div>
  </div>
  <div v-else class="text-center mt-5">
    <h3>¡Ya estás autenticado!</h3>
    <p>Redirigiendo...</p>
  </div>
</template>

<script>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from '@/stores/store.js';

export default {
  setup() {
    const store = useStore();
    const router = useRouter();
    const form = ref({
      email: '',
      password: '',
    });
    const errors = ref({});
    const message = ref('');
    const success = ref(false);

    const handleSubmit = async () => {
  errors.value = {};
  message.value = '';
  success.value = false;

  
  if (!form.value.email) errors.value.email = 'El email es requerido.';
  else if (!/^\S+@\S+\.\S+$/.test(form.value.email)) errors.value.email = 'El email no es válido.';
  
  if (!form.value.password) errors.value.password = 'La contraseña es requerida.';
  else if (form.value.password.length < 6) errors.value.password = 'La contraseña debe tener al menos 6 caracteres.';

  if (Object.keys(errors.value).length === 0) {
    try {
      const response = await fetch('http://localhost:3000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mail: form.value.email,
          contraseña: form.value.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.error || 'Error al iniciar sesión');

      
      if (data.role === 'admin') {
        store.setAuthenticated(true);
        store.userId = data.userId;
        store.role = 'admin';
        store.persistData();
        router.push('/admin'); 
        
      } else {
        store.setAuthenticated(true);
        store.userId = data.userId;
        store.role = 'user';
        store.persistData();
        setTimeout(() => {router.push('/home')}, 1000);
      }

      message.value = '¡Inicio de sesión exitoso!';
      success.value = true;
     

    } catch (err) {
      console.error('Error en el login - Detalle:', err);
      message.value = err.message || 'Error al iniciar sesión. Verifica tus credenciales.';
      success.value = false;
    }
  }
};

    return { store, form, errors, message, success, handleSubmit };
  },
};
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin-top: 80px; 
}

.form-control.is-invalid {
  border-color: #dc3545;
}

.invalid-feedback {
  color: #dc3545;
}

.btn-primary {
  background-color: #42f542;
  border-color: #42f542;
}

.btn-primary:hover {
  background-color: #33cc33;
  border-color: #33cc33;
}

a {
  color: #42f542;
}

a:hover {
  color: #33cc33;
}
</style>