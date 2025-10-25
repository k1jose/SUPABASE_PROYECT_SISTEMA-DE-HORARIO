<template>
  <div>
    <div class="flex items-center justify-between mb-4">
      <h1 class="text-2xl font-bold">Profesores</h1>
      <RouterLink to="/" class="text-blue-600 hover:underline">← Volver al inicio</RouterLink>
    </div>

    <div class="mb-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
      <input v-model="query" placeholder="Buscar por nombre o email" class="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600" />
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex items-center justify-between">
        <span class="text-sm text-gray-600">Total: {{ filteredTeachers.length }}</span>
        <span v-if="loading" class="text-sm text-gray-500">Cargando...</span>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div v-for="t in filteredTeachers" :key="t.id_teacher" class="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <p class="font-semibold">{{ t.first_name }} {{ t.last_name }}</p>
        <p class="text-sm text-gray-600 mb-2">Estado: <span :class="stateClass(t.state)">{{ t.state }}</span></p>
        <p class="text-sm">Email: {{ t.email }}</p>
        <p class="text-sm">Teléfono: {{ t.phone || 'No disponible' }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { supabase } from '@/lib/supabaseClient'
import type { Database } from '@/lib/database.types'

type Teacher = Database['public']['Tables']['teacher']['Row']

const teachers = ref<Teacher[]>([])
const loading = ref(false)
const query = ref('')

const filteredTeachers = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return teachers.value
  return teachers.value.filter(t =>
    `${t.first_name} ${t.last_name}`.toLowerCase().includes(q) ||
    (t.email?.toLowerCase().includes(q))
  )
})

function stateClass(state: Teacher['state']) {
  return state === 'activo' ? 'text-green-600' : state === 'inactivo' ? 'text-gray-600' : 'text-yellow-600'
}

onMounted(async () => {
  loading.value = true
  const { data, error } = await supabase
    .from('teacher')
    .select('*')
    .returns<Teacher[]>()
  loading.value = false

  if (error) {
    console.error('❌ Error al obtener profesores:', error)
  } else {
    teachers.value = data ?? []
  }
})
</script>
