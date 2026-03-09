<template>
  <div>

    <Header />

    <router-view />

    <Footer />

    <a
      href="https://wa.link/0u4uu7"
      target="_blank"
      class="btn btn-success rounded-circle position-fixed"
      style="bottom: 20px; right: 20px; width: 50px; height: 50px; padding: 0; display: flex; justify-content: center; align-items: center; z-index: 1000;"
      title="WhatsApp"
    >
      <i class="fab fa-whatsapp" style="font-size: 24px;"></i>
    </a>
  </div>
</template>

<script>
import { useStore } from './stores/store.js';
import { watch, ref } from 'vue';
import { useRouter } from 'vue-router';
import Header from './components/Header.vue';
import Footer from './components/Footer.vue';

export default {
  components: { Header, Footer },
  setup() {
    const store = useStore();
    const router = useRouter();
    const forceUpdate = ref(0);

    const goToRegister = () => {
      router.push('/register');
    };

    const goToLogin = () => {
      router.push('/login');
    };

    const handleLogout = () => {
      store.logout();
    };

    
    watch(() => store.isAuthenticated, (newValue) => {
      console.log('App: isAuthenticated changed to:', newValue, 'Store state:', store.$state);
      forceUpdate.value += 1;
    }, { immediate: true });

    return { store, goToRegister, goToLogin, handleLogout, forceUpdate };
  },
};
</script>

<style scoped>
#app {
  min-height: 100vh;
}

.auth-section {
  background-color: #000000;
  color: #fff;
  padding: 10px;
  position: relative;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  background-color: aliceblue;
  height: 80px;
  width: auto;
  position: relative;
  display: flex;
  align-items: center;
  padding: 15px;
}

.logo img {
  position: relative;
  margin: 15px;
  height: 50px;
  width: auto;
}

.btn-group {
  display: flex;
  align-items: center;
}

.btn {
  margin-right: 10px;
  margin: 10px;
  font-size: 0.9rem;
  position: relative;
  background-color: #343a40;
  color: #fff;
  border: none;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;
}

.btn:hover {
  background-color: #23272b;
}

.btn-success {
  background-color: #25d366 !important;
  border-color: #25d366 !important;
}

.btn-success:hover {
  background-color: #1da851 !important;
  transform: scale(1.1);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.4);
}

@media (max-width: 768px) {
  .auth-section {
    flex-direction: column;
    gap: 1rem;
  }

  .logo {
    flex-direction: column;
    align-items: center;
    height: auto;
    padding: 10px;
    justify-content: center;
  }

  .btn-group {
    flex-direction: column;
    align-items: center;
  }

  .btn {
    margin: 5px 0;
    width: 100%;
    text-align: center;
  }

  .btn-success {
    bottom: 10px;
    right: 10px;
    width: 40px;
    height: 40px;
  }

  .btn-success .fab {
    font-size: 20px;
  }
}

@media (max-width: 480px) {
  .logo img {
    height: 40px;
  }
}
</style>
