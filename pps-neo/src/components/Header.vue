<template> 
  <div class="logo" :key="store.isAuthenticated">
    <img src="@/assets/images/logo_neo.png" alt="Logo" @click="redirectToHome"/>
    <div class="btn-group">
      <router-link v-if="!store.isAuthenticated" 
                   to="/register" 
                   class="btn btn-dark" 
                   active-class="active-btn">
        Registrarse
      </router-link>
      <router-link v-if="!store.isAuthenticated" 
                   to="/login" 
                   class="btn btn-dark" 
                   active-class="active-btn">
        Iniciar sesión
      </router-link>
      <button v-else @click="handleLogout" class="btn btn-dark">Cerrar sesión</button>
    </div>
  </div>

  <header>
    <div class="container">
      <div class="right-section">
        <button class="hamburger-btn" @click="isMenuOpen = !isMenuOpen" v-show="isMobile">
          <i class="bi bi-list"></i>
        </button>
        <nav class="nav-container">
          <ul class="nav nav-pills nav-fill gap-2 p-1 small rounded-5 shadow-sm" 
              id="pillNav2" 
              role="tablist" 
              style="--bs-nav-link-color: var(--bs-white); --bs-nav-pills-link-active-color: #42f542; --bs-nav-pills-link-active-bg: var(--bs-white);" 
              :class="{ 'mobile-nav': isMobile, 'open': isMenuOpen && isMobile }">
            <li class="nav-item" role="presentation">
              <router-link to="/home" class="nav-link rounded-5" role="tab" @click="closeMenu">Inicio</router-link>
            </li>
            <li class="nav-item" role="presentation">
              <router-link to="/InfoProductos" class="nav-link rounded-5" role="tab" @click="closeMenu">Productos</router-link>
            </li>
            <li class="nav-item" role="presentation">
              <router-link to="/tienda" class="nav-link rounded-5" role="tab" @click="closeMenu">Tienda</router-link>
            </li>
            <li class="nav-item" role="presentation">
              <router-link to="/contacto" class="nav-link rounded-5" role="tab" @click="closeMenu">Contacto</router-link>
            </li>
          </ul>
        </nav>
        <div class="search-cart">
          <div class="btn-group">
            <div class="search-container">
              <input
                type="text"
                v-model="searchQuery"
                @input="updateSearch"
                @keyup.enter="handleSearch"
                placeholder="Buscar productos..."
                class="form-control"
              />
              <i class="bi bi-search"></i>
            </div>
            <router-link to="/cart" class="cart-icon">
              <i class="bi bi-cart"></i>
              <span>{{ store.cartCount }}</span>
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script>
import { useStore } from '../stores/store.js';
import { ref, onUnmounted, computed } from 'vue';
import { useRouter } from 'vue-router';

export default {
  setup() {
    const store = useStore();
    const router = useRouter();
    const isMenuOpen = ref(false);
    const isMobile = ref(window.innerWidth <= 768);

  
    const searchQuery = computed({
      get: () => store.searchQuery,
      set: (value) => store.setSearchQuery(value),
    });
    const redirectToHome = () => {
      router.push('/home');
    };

    const updateSearch = () => {
      console.log('updateSearch triggered with:', searchQuery.value);
    };

    const handleSearch = () => {
      console.log('Enter pressed with query:', searchQuery.value);
      if (router.currentRoute.value.path !== '/tienda') {
        router.push('/tienda');
      }
    };

    const handleLogout = () => {
      store.logout();
      router.push('/home');
    };

    const closeMenu = () => {
      if (isMobile.value) isMenuOpen.value = false;
    };

    const handleResize = () => {
      isMobile.value = window.innerWidth <= 768;
      if (!isMobile.value) isMenuOpen.value = false; 
    };

    window.addEventListener('resize', handleResize);
    onUnmounted(() => {
      window.removeEventListener('resize', handleResize);
    });

    return { store, searchQuery, updateSearch, handleSearch, handleLogout, isMenuOpen, isMobile, closeMenu, redirectToHome };
  },
};
</script>

<style scoped>
header {
  background-color: #000000;
  color: #fff;
  padding: 10px;
  position: relative;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  align-items: center;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 5px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  position: relative;
  width: 100%;
}

.logo {
  background-color: rgb(240, 255, 241);
  height: 80px;
  width: auto;
  position: relative;
  display: flex;
  align-items: center;
  padding: 15px;
  justify-content: space-between;
  flex-grow: 0;
}

.logo img {
  position: relative;
  margin: 15px;
  height: 50px;
  width: auto;
  
}

.logo .btn-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo .btn {
  margin: 0;
  font-size: 0.9rem;
  background-color: #343a40;
  color: #fff;
  border: none;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
}

.logo .btn:hover {
  background-color: #23272b;
}


.active-btn {
  background-color: #42f542 !important;
  color: #000 !important;
}

.right-section {
  display: flex;
  align-items: center;
  width: 100%;
  justify-content: space-between;
  gap: 1rem;
}

.hamburger-btn {
  display: none;
  background: none;
  border: none;
  color: #fff;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 5px;
  z-index: 1001;
}

.nav-container {
  flex-grow: 1;
}

.nav {
  background-color: #02b302;
  margin: 0;
  width: 100%;
  display: flex;
  align-items: center;
  padding: 0.5rem 1rem;
  flex-grow: 1;
  justify-content: space-around;
}

.nav-item {
  flex: 1;
  text-align: center;
}

.nav-link {
  color: var(--bs-white);
  padding: 0.5rem;
  font-size: 0.9rem;
  white-space: nowrap;
  border-radius: 0.375rem;
  width: 100%;
}

.router-link-active {
  background-color: var(--bs-white);
  color: #000000 !important;
}

.search-cart {
  display: flex;
  align-items: center;
  margin-right: 0;
}

.search-container {
  position: relative;
  display: flex;
  align-items: center;
  flex-grow: 1;
  max-width: 300px;
}

.search-container input {
  padding: 0.5rem 2.5rem 0.5rem 1rem;
  border-radius: 4px;
  border: none;
  background-color: #fff;
  color: #333;
  font-size: 0.9rem;
  width: 100%;
}

.search-container input:focus {
  outline: none;
  box-shadow: 0 0 0 2px #42a5f5;
}

.search-container .bi-search {
  position: absolute;
  right: 0.5rem;
  top: 50%;
  transform: translateY(-50%);
  width: 1.25rem;
  height: 1.25rem;
  color: #666;
}

.cart-icon {
  color: #fff;
  text-decoration: none;
  display: flex;
  align-items: center;
  margin-left: 1rem;
}

.cart-icon i {
  font-size: 1.5rem;
}

.cart-icon span {
  background-color: #d32f2f;
  color: #ffffff;
  border-radius: 50%;
  padding: 0.2rem 0.5rem;
  font-size: 0.8rem;
  margin-left: 0.3rem;
}


.nav.mobile-nav {
  display: none;
}

.nav.mobile-nav.open {
  display: flex;
  flex-direction: column;
  position: absolute;
  top: 60px;
  left: 5px;
  width: 200px;
  background-color: #02b302;
  padding: 1rem;
  border-radius: 0 0 5px 5px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
  z-index: 1000;
}

.nav.mobile-nav.open .nav-item {
  width: 100%;
  margin-bottom: 0.5rem;
}

.nav.mobile-nav.open .nav-link {
  padding: 0.5rem;
  width: 100%;
  text-align: left;
}


@media (max-width: 768px) {
  .hamburger-btn {
    display: block;
  }

  .nav.mobile-nav {
    display: none;
  }

  .right-section {
    flex-direction: column;
    align-items: flex-start;
    width: 100%;
  }

  .search-cart {
    width: 100%;
    justify-content: center;
    margin-bottom: 0.5rem;
  }

  .search-container input {
    width: 100%;
    padding: 0.4rem 1.5rem 0.4rem 0.5rem;
  }

  .container {
    flex-direction: column;
    gap: 1rem;
  }

  .logo {
    flex-direction: row;
    align-items: center;
    height: auto;
    padding: 10px;
    width: 100%;
    justify-content: space-between;
  }

  .logo .btn-group {
    flex-direction: row;
    align-items: center;
  }

  .logo .btn {
    margin: 5px;
    padding: 4px 8px;
    font-size: 0.8rem;
  }
}

@media (max-width: 480px) {
  .logo img {
    height: 40px;
  }

  .logo .btn {
    font-size: 0.7rem;
    padding: 3px 6px;
  }

  .search-container input {
    width: 100%;
    padding: 0.3rem 1rem 0.3rem 0.5rem;
  }

  .nav-link {
    font-size: 0.85rem;
    padding: 0.4rem 1rem;
  }
}
</style>
