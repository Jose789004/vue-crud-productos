
// aqui usamos las NAVEGACIÓN CON VUE ROUTER Y el (SPA)
// se importan las vistas

import { createRouter, createWebHashHistory } from 'vue-router'

import Inicio        from '../views/Inicio.vue'
import Productos     from '../views/Productos.vue'
import CrearProducto from '../views/CrearProducto.vue'
import EditarProducto from '../views/EditarProducto.vue'
import Carrito       from '../views/Carrito.vue'

// aqui se definen las rutas requeridas por el proyecto todas estan en orden

const routes = [

  { path: '/',                 component: Inicio },

  { path: '/productos',        component: Productos },

  { path: '/productos/crear',  component: CrearProducto },

  { path: '/productos/:id',    component: EditarProducto },

  { path: '/carrito',          component: Carrito },

]

// Se usa createWebHashHistory para compatibilidad con GitHub Pages

export default createRouter({
  history: createWebHashHistory(),
  routes,
})
