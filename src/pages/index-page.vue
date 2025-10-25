<template>
  <section class="py-8">
    <div class="text-center mb-8">
      <h1 class="text-3xl font-bold">Bienvenido al Dashboard Académico</h1>
      <p class="mt-2 text-gray-600">Explora cursos y profesores con una interfaz más agradable.</p>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <RouterLink to="/teacher-index" class="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md">
        <h2 class="text-xl font-semibold mb-1">Cursos</h2>
        <p class="text-gray-600">Listado de cursos disponibles y sus profesores.</p>
      </RouterLink>
      <RouterLink to="/carrera/teacher-index" class="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md">
        <h2 class="text-xl font-semibold mb-1">Profesores</h2>
        <p class="text-gray-600">Consulta información de los profesores registrados.</p>
      </RouterLink>
      <RouterLink to="/student-index" class="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md">
        <h2 class="text-xl font-semibold mb-1">Estudiantes</h2>
        <p class="text-gray-600">Listado y búsqueda de estudiantes registrados.</p>
      </RouterLink>
      <RouterLink to="/enrollment-index" class="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md">
        <h2 class="text-xl font-semibold mb-1">Inscripciones</h2>
        <p class="text-gray-600">Relación estudiante-curso y estado de inscripción.</p>
      </RouterLink>
    </div>
  </section>
</template>

<script setup lang="ts">
// Página de inicio simple
</script>