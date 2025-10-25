<template>
  <div class="flex flex-col items-center justify-center h-screen bg-gray-100">
    <h1 class="text-5xl font-bold text-red-600 mb-4">❌ Error</h1>
    <p class="text-lg mb-6">La página que buscas no existe o ocurrió un problema.</p>
    <RouterLink to="/" class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
      Volver al Dashboard
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
// Aquí no necesitas lógica extra por ahora, pero puedes agregar tracking de errores o logging.
</script>

<style scoped>
/* Puedes agregar estilos adicionales si quieres personalizar más */
</style>
