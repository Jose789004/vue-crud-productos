<template>
  <div class="page-container">

    <div class="page-header">
      <h2 class="page-title"><span class="icon-dot"></span> Nuevo Producto</h2>
    </div>

    <div class="form-card">

      <!-- v-model -->
      <div class="form-group">
        <label class="form-label">Nombre del producto</label>
        <input v-model="producto.nombre" class="form-input" placeholder="Ej. Arroz 1kg" />
      </div>

      <!--  v-model -->
      <div class="form-group">
        <label class="form-label">Precio ($)</label>
        <input v-model.number="producto.precio" type="number" class="form-input"
               placeholder="0.00" min="0" step="0.01" />
      </div>

      <div class="form-actions">

        <button class="btn btn-primary" @click="guardar">💾 Guardar</button>

        <router-link to="/productos" class="btn btn-outline">Cancelar</router-link>
      </div>

    </div>

  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'

import { useProductoStore } from '../stores/useProductoStore'

const router        = useRouter()
const productoStore = useProductoStore()

const producto = reactive({ nombre: '', precio: '' })

function guardar() {
  if (!producto.nombre || !producto.precio) return alert('Completa todos los campos')

  productoStore.crearProducto({ nombre: producto.nombre, precio: Number(producto.precio) })

  router.push('/productos')
}
</script>
