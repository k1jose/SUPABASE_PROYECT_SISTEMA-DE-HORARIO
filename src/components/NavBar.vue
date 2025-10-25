<template>
  <header class="bg-white border-b border-gray-200 sticky top-0 z-50">
    <nav class="max-w-5xl mx-auto px-4 flex items-center justify-between h-14">
      <RouterLink to="/" class="flex items-center gap-2">
        <span class="font-bold text-blue-600 text-lg">Academia</span>
      </RouterLink>
      <div class="flex items-center gap-4">
        <RouterLink to="/" class="text-gray-700 hover:text-blue-600">Inicio</RouterLink>
        <RouterLink to="/teacher-index" class="text-gray-700 hover:text-blue-600">Cursos</RouterLink>
        <RouterLink to="/carrera/teacher-index" class="text-gray-700 hover:text-blue-600">Profesores</RouterLink>
        <RouterLink to="/student-index" class="text-gray-700 hover:text-blue-600">Estudiantes</RouterLink>
        <RouterLink to="/enrollment-index" class="text-gray-700 hover:text-blue-600">Inscripciones</RouterLink>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
// No props needed; simple top nav
</script>

<style scoped>
</style>