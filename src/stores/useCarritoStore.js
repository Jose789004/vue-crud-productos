// aqui gestionamos el ESTADO CON PINIA

import { defineStore } from 'pinia'

export const useCarritoStore = defineStore('carrito', {

  //  nuestros productos añadidos al carrito
  state: () => ({
    carrito: [],
  }),

  // GETTERS para devolver total precios y prod
 
  getters: {

    totalArticulos: (state) => state.carrito.length,

    totalPrecio: (state) => state.carrito.reduce((sum, p) => sum + p.precio, 0),

  },

  // con actions podemos manipular el carrito

  actions: {

    agregarAlCarrito(producto) {
      this.carrito.push({ ...producto })
    },

    eliminarDelCarrito(id) {
      const index = this.carrito.findIndex(p => p.id === id)
      if (index !== -1) this.carrito.splice(index, 1)
    },

    vaciarCarrito() {
      this.carrito = []
    },

  },
})
