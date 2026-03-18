<!-- Página de bienvenida del proyecto-->
<template>
  <div class="page-container">

    <div class="hero-banner">

      <!-- Logo visual de la tienda OXXTEC / TecNM -->
      <div class="hero-logo-wrap">
        <img src="../assets/logo.png" class="hero-logo" alt="OXXTEC" />
      </div>

      <div class="hero-text">
        <span class="hero-badge">🏪 Tienda Virtual · TecNM</span>
        <h1>Bienvenido a <span>OXXTEC</span></h1>
        <p>Tu tienda universitaria en línea. Administra el inventario y realiza compras fácilmente desde cualquier lugar.</p>

        <div class="hero-actions">
          <router-link to="/productos" class="btn btn-warning">🛍️ Ver productos</router-link>
          <router-link to="/carrito" class="btn btn-outline-white">🛒 Ver carrito</router-link>
        </div>
      </div>

    </div>


    <div class="stats-grid">

      <div class="stat-card">
        <div class="stat-num">{{ productoStore.productos.length }}</div>
        <div class="stat-label">Productos disponibles</div>
      </div>

      <div class="stat-card red">
        <div class="stat-num">{{ carritoStore.totalArticulos }}</div>
        <div class="stat-label">Artículos en tu carrito</div>
      </div>

      <div class="stat-card yellow">
        <div class="stat-num">${{ carritoStore.totalPrecio.toFixed(2) }}</div>
        <div class="stat-label">Total del carrito</div>
      </div>

    </div>

  </div>
</template>

<script setup>

import { useProductoStore } from '../stores/useProductoStore'
import { useCarritoStore }  from '../stores/useCarritoStore'

const productoStore = useProductoStore()
const carritoStore  = useCarritoStore()
</script>
