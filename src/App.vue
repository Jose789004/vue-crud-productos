      <!--este es nustro componente raiz la parte donde se une todo -->
<template>
  <nav class="navbar">
    <router-link to="/" class="navbar-brand">
      <img src="./assets/logo.png" class="navbar-logo-img" alt="OXXTEC Logo" />
      <div class="navbar-name">OXX<span>TEC</span></div>
    </router-link>
    <router-link to="/" class="nav-link">Inicio</router-link>
    <router-link to="/productos" class="nav-link">Productos</router-link>
    <div class="navbar-cart-badge">
      <router-link to="/carrito">
        🛒 Carrito
        <span class="badge-num">{{ carritoStore.totalArticulos }}</span>
      </router-link>
    </div>
  </nav>
  <router-view />
</template>

<script setup>
import { useCarritoStore } from './stores/useCarritoStore'
const carritoStore = useCarritoStore()
</script>
