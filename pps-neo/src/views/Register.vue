<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-6">
        <h2 class="text-center mb-4">Registrarse</h2>
        <form @submit.prevent="handleSubmit" class="needs-validation" novalidate>
          <div class="mb-3">
            <label for="nombre" class="form-label">Nombre y apellido</label>
            <input
              type="text"
              v-model="form.nombre"
              id="nombre"
              class="form-control"
              required
              :class="{ 'is-invalid': errors.nombre }"
            />
            <div v-if="errors.nombre" class="invalid-feedback">{{ errors.nombre }}</div>
          </div>

          <div class="mb-3">
            <label for="mail" class="form-label">Email</label>
            <input
              type="email"
              v-model="form.mail"
              id="mail"
              class="form-control"
              required
              :class="{ 'is-invalid': errors.mail }"
            />
            <div v-if="errors.mail" class="invalid-feedback">{{ errors.mail }}</div>
          </div>

          <div class="mb-3">
            <label for="telefono" class="form-label">Teléfono</label>
            <input
              type="tel"
              v-model="form.telefono"
              id="telefono"
              class="form-control"
              required
              :class="{ 'is-invalid': errors.telefono }"
            />
            <div v-if="errors.telefono" class="invalid-feedback">{{ errors.telefono }}</div>
          </div>

          <div class="mb-3">
            <label for="contraseña" class="form-label">Contraseña</label>
            <input
              type="password"
              v-model="form.contraseña"
              id="contraseña"
              class="form-control"
              required
              :class="{ 'is-invalid': errors.contraseña }"
            />
            <div v-if="errors.contraseña" class="invalid-feedback">{{ errors.contraseña }}</div>
          </div>

          <div class="mb-3">
            <label for="confirmarContraseña" class="form-label">Confirmar Contraseña</label>
            <input
              type="password"
              v-model="form.confirmarContraseña"
              id="confirmarContraseña"
              class="form-control"
              required
              :class="{ 'is-invalid': errors.confirmarContraseña }"
            />
            <div v-if="errors.confirmarContraseña" class="invalid-feedback">{{ errors.confirmarContraseña }}</div>
          </div>

          <button type="submit" class="btn btn-primary w-100">Registrarse</button>
          <div v-if="errors.general" class="mt-3 text-danger">{{ errors.general }}</div>
        </form>
        <p class="text-center mt-3">
          ¿Ya tienes cuenta? <router-link to="/login">Inicia sesión aquí</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { reactive } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from '@/stores/store.js';

export default {
  setup() {
    const router = useRouter();
    const store = useStore();

    const form = reactive({
      nombre: '',
      mail: '',
      telefono: '',
      contraseña: '',
      confirmarContraseña: ''
    });

    const errors = reactive({
      nombre: '',
      mail: '',
      telefono: '',
      contraseña: '',
      confirmarContraseña: '',
      general: ''
    });

    const validateForm = () => {
      let isValid = true;
      for (let key in errors) errors[key] = '';

      if (!form.nombre.trim()) {
        errors.nombre = 'El nombre es obligatorio';
        isValid = false;
      }
      if (!form.mail.trim()) {
        errors.mail = 'El mail es obligatorio';
        isValid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.mail)) {
        errors.mail = 'Mail inválido';
        isValid = false;
      }
      if (!form.telefono.trim()) {
        errors.telefono = 'El teléfono es obligatorio';
        isValid = false;
      }
      if (!form.contraseña) {
        errors.contraseña = 'La contraseña es obligatoria';
        isValid = false;
      } else if (form.contraseña.length < 6) {
        errors.contraseña = 'Mínimo 6 caracteres';
        isValid = false;
      }
      if (form.contraseña !== form.confirmarContraseña) {
        errors.confirmarContraseña = 'Las contraseñas no coinciden';
        isValid = false;
      }

      return isValid;
    };

    const handleSubmit = async () => {
      errors.general = '';

      if (!validateForm()) return;

      const payload = {
        nombre: form.nombre,
        mail: form.mail,
        telefono: form.telefono,
        contraseña: form.contraseña
      };
      console.log('Enviando payload:', payload);

      try {
        const response = await fetch('/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Error al registrar');

        console.log('Registro exitoso:', data);
        store.setAuthenticated(true); 
        store.userId = data.userId; 
        store.persistData();
        console.log('App: isAuthenticated changed to:', store.isAuthenticated); 
        router.push('/home');
      } catch (err) {
        console.error('Error en el registro:', err);
        errors.general = err.message || 'Error desconocido';
      }
    };

    return { form, errors, handleSubmit };
  }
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