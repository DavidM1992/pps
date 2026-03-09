<template>
  <div class="container my-5">
    <h1 class="text-center mb-4">Contacto</h1>
    <div class="row justify-content-center">
      <div class="col-12 col-md-6 mb-4">
        <div class="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3111.956754662814!2d-62.090939924764825!3d-31.426965974256852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95cb283d601531b1%3A0x95f253a332bdc76e!2sBelgrano%202066%2C%20X2400%20San%20Francisco%2C%20C%C3%B3rdoba!5e1!3m2!1ses-419!2sar!4v1756419110254!5m2!1ses-419!2sar"
            width="100%"
            height="450"
            style="border:0;"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
      
      <div class="col-12 col-md-6">
        <form @submit.prevent="sendEmail" novalidate>
          <div class="mb-3">
            <label for="name" class="form-label">Nombre</label>
            <input
              v-model="form.name"
              type="text"
              class="form-control"
              id="name"
              name="name"
              required
            >
            <div v-if="errors.name" class="text-danger">{{ errors.name }}</div>
          </div>
          <div class="mb-3">
            <label for="email" class="form-label">Email</label>
            <input
              v-model="form.email"
              type="email"
              class="form-control"
              id="email"
              name="email"
              required
            >
            <div v-if="errors.email" class="text-danger">{{ errors.email }}</div>
          </div>
          <div class="mb-3">
            <label for="phone" class="form-label">Teléfono</label>
            <input
              v-model="form.phone"
              type="tel"
              class="form-control"
              id="phone"
              name="phone"
              required
            >
            <div v-if="errors.phone" class="text-danger">{{ errors.phone }}</div>
          </div>
          <div class="mb-3">
            <label for="message" class="form-label">Consulta</label>
            <p>Si necesitas agregar más detalles o enviarnos un archivo, podés escribirnos directamente a info@neoprint.com.ar o contactarnos directamente por Whatsapp.</p>
            <textarea
              v-model="form.message"
              class="form-control"
              id="message"
              name="message"
              rows="5"
              required
            ></textarea>
            <div v-if="errors.message" class="text-danger">{{ errors.message }}</div>
          </div>
          <button type="submit" class="btn btn-primary">Enviar</button>
          <div v-if="message" class="mt-3" :class="{ 'text-success': success, 'text-danger': !success }">
            {{ message }}
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import emailjs from '@emailjs/browser';

export default {
  setup() {
    const form = ref({
      name: '',
      email: '',
      phone: '',
      message: '',
    });
    const errors = ref({});
    const message = ref('');
    const success = ref(false);
    const router = useRouter();

   
    emailjs.init('TBZ5QlUD_NMz5hKSv');

    const validateForm = () => {
      errors.value = {};
      if (!form.value.name) errors.value.name = 'El nombre es obligatorio';
      if (!form.value.email) errors.value.email = 'El email es obligatorio';
      else if (!/\S+@\S+\.\S+/.test(form.value.email)) errors.value.email = 'El email no es válido';
      if (!form.value.phone) errors.value.phone = 'El teléfono es obligatorio';
      if (!form.value.message) errors.value.message = 'La consulta es obligatoria';
      return Object.keys(errors.value).length === 0;
    };

    const sendEmail = async () => {
      if (!validateForm()) return;

      const btn = document.querySelector('button[type="submit"]');
      btn.textContent = 'Enviando...';

      try {
        const result = await emailjs.send('default_service', 'template_wc54fio', {
          name: form.value.name,
          email: form.value.email,
          telefono: form.value.phone, 
          message: form.value.message,
        });
        message.value = '¡Consulta enviada con éxito!';
        success.value = true;
        form.value = { name: '', email: '', phone: '', message: '' };
      } catch (error) {
        message.value = 'Error al enviar la consulta. Intenta de nuevo.';
        success.value = false;
        console.error('Error:', error);
      } finally {
        btn.textContent = 'Enviar';
      }
    };

    return { form, errors, message, success, sendEmail };
  },
};
</script>


<style scoped>

.map-container {
  position: relative;
  overflow: hidden;
}
.container {
  max-width: 1200px;
}

.map-container {
  width: 100%;
  overflow: hidden;
}

.map-container iframe {
  width: 100%;
  height: 450px;
  border: 0;
}

.btn-primary {
  background-color: #02b302;
  border-color: #02b302;
}

.btn-primary:hover {
  background-color: #42f542;
  border-color: #42b542;
}

@media (max-width: 768px) {
  .map-container iframe {
    height: 300px; 
  }
}

@media (max-width: 480px) {
  .map-container iframe {
    height: 200px;
  }
}
</style>