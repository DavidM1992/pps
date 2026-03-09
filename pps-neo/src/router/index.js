import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import Tienda from '../views/Tienda.vue';
import Contacto from '../views/Contacto.vue';
import ComoComprar from '../views/ComoComprar.vue';
import Admin from '../views/Admin.vue';
import InfoProductos from '../views/InfoProductos.vue';
import Cart from '../views/Cart.vue';
import Register from '../views/Register.vue';
import Login from '../views/Login.vue';

const routes = [
  { path: '/', redirect: '/home' },
  {path: '/Home', component: Home},
  { path: '/Tienda', component: Tienda },
  { path: '/contacto', component: Contacto },
  { path: '/como-comprar', component: ComoComprar },
  { path: '/Admin', component: Admin},
  { path: '/InfoProductos', component: InfoProductos },
  { path: '/cart', component: Cart },
  { path: '/Register', component: Register},
  { path: '/Login', component: Login},
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;