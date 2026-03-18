<template>
  <div class="page-container">

    <div class="page-header">
      <h2 class="page-title"><span class="icon-dot"></span> Editar Producto</h2>
    </div>

    <!-- v-if-->
    <div v-if="producto" class="form-card">

      <div class="form-group">
        <label class="form-label">Nombre del producto</label>
        <input v-model="producto.nombre" class="form-input" />
      </div>

     <!-- v-model-->
      <div class="form-group">
        <label class="form-label">Precio ($)</label>
        <input v-model.number="producto.precio" type="number"
               class="form-input" min="0" step="0.01" />
      </div>

      <div class="form-actions">

        <button class="btn btn-primary" @click="guardar">💾 Guardar cambios</button>

        <router-link to="/productos" class="btn btn-outline">Cancelar</router-link>
      </div>

    </div>

    <!-- v-else-->
    <div v-else class="alert alert-danger">Producto no encontrado.</div>

  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { useProductoStore } from '../stores/useProductoStore'

const route         = useRoute()   
const router        = useRouter()  
const productoStore = useProductoStore()

const original = productoStore.obtenerProductoPorId(route.params.id)

const producto = original ? reactive({ ...original }) : null

function guardar() {
  if (!producto.nombre || !producto.precio) return alert('Completa todos los campos')

  productoStore.actualizarProducto(route.params.id, {
    nombre: producto.nombre,
    precio: Number(producto.precio)
  })

  router.push('/productos')
}
</script>
