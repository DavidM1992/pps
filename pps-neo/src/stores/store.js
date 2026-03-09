import { defineStore } from 'pinia';

export const useStore = defineStore('store', {
  state: () => ({
    products: JSON.parse(localStorage.getItem('product')) || [
      { id: 1, name: 'Fly banner Gota con estructura', price: 142886, image: 'src/assets/images/productos/fly.jpg', description: '2.50 x 0.90 mts. (x2 unidades).', requiresFile: true },
      { id: 2, name: 'Impresion UV pvc 3mm', price: 4800, image: 'src/assets/images/productos/pvc.jpg', description: 'Impresion directa UV de 40x40cm. Consulte por otras medidas, espesores y terminaciones.', requiresFile: true },
      { id: 3, name: 'Cartel corrugado 2mm', price: 8000, image: 'src/assets/images/productos/corrugado.jpg', description: 'Impresion directa UV de 50x67cm con 4 aros metalicos para colgar. Consulte por otras medidas y terminaciones.', requiresFile: true },
      { id: 4, name: 'Stickers', price: 5000, image: 'src/assets/images/productos/sticker.jpg', description: '5x5cm por 100 unid. Consulte por otras medidas, materiales y terminaciones.', requiresFile: true },
      { id: 5, name: 'Domes resinados', price: 13000, image: 'src/assets/images/productos/domes.jpg', description: 'Desde 30 unid. 4,5x2cm. Consulte por otras medidas y formas.', requiresFile: true },
  
   ],
    cart: JSON.parse(localStorage.getItem('cart')) || [],
    searchQuery: '',
    users: JSON.parse(localStorage.getItem('users')) || [],
    isAuthenticated: JSON.parse(localStorage.getItem('isAuthenticated')) || false,
    userId: localStorage.getItem('userId') || null,
  }),
  actions: {
    addToCart(product) {
      this.$patch((state) => {
        const item = state.cart.find(item => item.id === product.id);
        if (item) {
          item.quantity += 1;
        } else {
          state.cart.push({ ...product, quantity: 1, uploadedFile: null, uploadedFileName: '' });
        }
      });
      this.persistData();
    },
    removeFromCart(productId) {
      this.$patch((state) => {
        const index = state.cart.findIndex(item => item.id === productId);
        if (index !== -1) {
          state.cart.splice(index, 1);
        }
      });
      this.persistData();
    },
    setFileForItem(productId, file, fileName) {
      this.$patch((state) => {
        const item = state.cart.find(item => item.id === productId);
        if (item) {
          item.uploadedFile = file;
          item.uploadedFileName = fileName || file.name;
        }
      });
      this.persistData();
    },
    
    addProduct(product) {
      this.$patch((state) => {
        state.products.push(product);
      });
      this.persistData();
    },
    getProductById(id) {
      return this.products.find(product => product.id === parseInt(id));
    },
    setSearchQuery(query) {
      this.$patch((state) => {
        state.searchQuery = query;
      });
    },
    registerUser(userData) {
      this.$patch((state) => {
        userData.id = Date.now();
        state.users.push(userData);
        state.isAuthenticated = true;
        state.userId = userData.id;
      });
      this.persistData();
    },
    login(credentials) {
      const user = this.users.find(u => u.email === credentials.email && u.password === credentials.password);
      if (user) {
        this.$patch((state) => {
          state.isAuthenticated = true;
          state.userId = user.id;
        });
        this.persistData();
        return true;
      } else {
        throw new Error('Credenciales inválidas');
      }
    },
    logout() {
      this.$patch((state) => {
        state.isAuthenticated = false;
        state.userId = null;
        state.cart = [];
      });
      this.persistData();
    },

    setAuthenticated(value) { 
      this.$patch((state) => {
        state.isAuthenticated = value;
        if (!value) state.userId = null;
      });
      this.persistData();
    },
    
    persistData() {
      localStorage.setItem('products', JSON.stringify(this.products));
      localStorage.setItem('cart', JSON.stringify(this.cart));
      localStorage.setItem('users', JSON.stringify(this.users));
      localStorage.setItem('isAuthenticated', JSON.stringify(this.isAuthenticated));
      if (this.isAuthenticated) {
        localStorage.setItem('userId', this.userId);
      } else {
        localStorage.removeItem('userId');
      }
    },
  },
  getters: {
    cartTotal: (state) => {
      return state.cart.reduce((total, item) => total + item.price * item.quantity, 0);
    },
    cartCount: (state) => {
      return state.cart.reduce((count, item) => count + item.quantity, 0);
    },
    filteredProducts: (state) => {
      return state.products.filter(product =>
        product.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(state.searchQuery.toLowerCase())
      );
    },
  },
});