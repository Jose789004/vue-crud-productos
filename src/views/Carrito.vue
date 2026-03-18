<!--
  VISTA: Carrito.vue
  RUTA: /carrito
  REQUISITO 3️ - Vista con el resumen del carrito
  REQUISITO 5️ - Uso de v-for y v-if
  REQUISITO 6️ - Interfaz del carrito con total y botones
-->
<template>
  <div class="page-container">

    <div class="page-header">
      <h2 class="page-title"><span class="icon-dot"></span> Mi Carrito</h2>
    </div>

    <div class="cart-layout">

      <div>

        <div v-if="carritoStore.carrito.length === 0" class="cart-items">
          <div class="empty-state">
            <div class="empty-icon">🛒</div>
            <p>Tu carrito está vacío.</p>
          </div>
        </div>

        <div v-else class="cart-items">
          <div v-for="item in carritoStore.carrito" :key="item.id" class="cart-item">

            <span class="cart-item-name">{{ item.nombre }}</span>

            <span class="cart-item-price">${{ item.precio.toFixed(2) }}</span>

            <button class="btn btn-danger btn-sm"
                    @click="carritoStore.eliminarDelCarrito(item.id)">🗑️</button>

          </div>
        </div>

      </div>

      <div class="cart-summary">
        <div class="summary-title">Resumen del pedido</div>

        <div class="summary-row">
          <span>Artículos</span>
          <span>{{ carritoStore.totalArticulos }}</span>
        </div>

        <div class="summary-total">
          <span>Total</span>
          <span class="total-amount">${{ carritoStore.totalPrecio.toFixed(2) }}</span>
        </div>

        <div class="cart-actions">

          <button class="btn btn-danger" @click="carritoStore.vaciarCarrito()">
            🗑️ Vaciar carrito
          </button>

          <router-link to="/productos" class="btn btn-outline">← Seguir comprando</router-link>

        </div>
      </div>

    </div>

  </div>
</template>

<script setup>

import { useCarritoStore } from '../stores/useCarritoStore'

const carritoStore = useCarritoStore()
</script>