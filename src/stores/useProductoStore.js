// ============================================================
// REQUISITO 4️⃣ - GESTIÓN DE ESTADO CON PINIA
// Store de Productos: useProductoStore.js
// Maneja toda la lógica de productos (CRUD)
// ============================================================

import { defineStore } from 'pinia'

export const useProductoStore = defineStore('productos', {

  // aligual aqui se usa state, en una arreglo previo de la tienda
  state: () => ({
    productos: [
  
      { id: 1, nombre: 'Arroz Morelos 1kg',          precio: 28.50 },
      { id: 2, nombre: 'Aceite Nutrioli 1L',          precio: 52.00 },
      { id: 3, nombre: 'Leche Lala Entera 1L',        precio: 24.00 },
      { id: 4, nombre: 'Jabón Roma 500g',              precio: 18.90 },
      { id: 5, nombre: 'Papel Higiénico Petalo x4',   precio: 45.00 },
      { id: 6, nombre: 'Coca-Cola 2L',                precio: 35.00 },
      { id: 7, nombre: 'Frijol Negro 1kg',            precio: 32.00 },
    ],

    nextId: 8,
  }),


  getters: {

    obtenerProductoPorId: (state) => (id) => {
      return state.productos.find(p => p.id === Number(id))
    },

  },

  actions: {

    crearProducto(producto) {
      this.productos.push({ ...producto, id: this.nextId++ })
    },


    actualizarProducto(id, producto) {
      const index = this.productos.findIndex(p => p.id === Number(id))
      if (index !== -1) {
        this.productos[index] = { ...producto, id: Number(id) }
      }
    },

    eliminarProducto(id) {
      this.productos = this.productos.filter(p => p.id !== Number(id))
    },

  },
})
