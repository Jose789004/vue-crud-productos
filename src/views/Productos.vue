<template>
  <div class="page-container">

    <div class="page-header">
      <h2 class="page-title"><span class="icon-dot"></span> Productos</h2>

      <router-link to="/productos/crear" class="btn btn-primary">＋ Nuevo producto</router-link>
    </div>

    <div v-if="alerta" class="alert alert-success">{{ alerta }}</div>

    <div class="products-table">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>

          <tr v-if="productoStore.productos.length === 0">
            <td colspan="4">
              <div class="empty-state">
                <div class="empty-icon">📦</div>
                <p>No hay productos registrados.</p>
              </div>
            </td>
          </tr>

          <tr v-for="producto in productoStore.productos" :key="producto.id">
            <td>{{ producto.id }}</td>

            <td><span class="product-name">{{ producto.nombre }}</span></td>

            <td><span class="price-tag">${{ producto.precio.toFixed(2) }}</span></td>

            <td>
              <div class="action-buttons">
                
      <!-- botones para agregar y eliminar  -->
                <button class="btn btn-warning btn-sm" @click="agregar(producto)">🛒 Agregar</button>

                <router-link :to="`/productos/${producto.id}`" class="btn btn-outline btn-sm">✏️ Editar</router-link>

                <button class="btn btn-danger btn-sm" @click="eliminar(producto.id)">🗑️ Eliminar</button>

              </div>
            </td>
          </tr>

        </tbody>
      </table>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'

import { useProductoStore } from '../stores/useProductoStore'
import { useCarritoStore }  from '../stores/useCarritoStore'

const productoStore = useProductoStore()
const carritoStore  = useCarritoStore()

const alerta = ref('')

function eliminar(id) {
  if (confirm('¿Eliminar este producto?')) {
    productoStore.eliminarProducto(id)
  }
}

function agregar(producto) {
  carritoStore.agregarAlCarrito(producto)
  alerta.value = `"${producto.nombre}" agregado al carrito ✅`
  setTimeout(() => alerta.value = '', 2500)
}
</script>
