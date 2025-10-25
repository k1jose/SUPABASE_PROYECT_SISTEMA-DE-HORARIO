<template>
  <div>
    <div class="flex items-center justify-between mb-4">
      <h1 class="text-2xl font-bold">Estudiantes</h1>
      <RouterLink to="/" class="text-blue-600 hover:underline">← Volver al inicio</RouterLink>
    </div>

    <div class="mb-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
      <input v-model="query" placeholder="Buscar por nombre o email" class="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600" />
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex items-center justify-between">
        <span class="text-sm text-gray-600">Total: {{ filteredStudents.length }}</span>
        <span v-if="loading" class="text-sm text-gray-500">Cargando...</span>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div v-for="s in filteredStudents" :key="s.id_student ?? `${s.email}-${s.created_at}`" class="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <p class="font-semibold">{{ s.first_name }} {{ s.last_name }}</p>
        <p class="text-sm text-gray-600 mb-2">Email: {{ s.email }}</p>
        <p class="text-sm">Teléfono: {{ s.phone || 'No disponible' }}</p>
        <p class="text-xs text-gray-500 mt-2">Creado: {{ formatDate(s.created_at) }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { supabase } from '@/lib/supabaseClient'
import type { Database } from '@/lib/database.types'

type Student = Database['public']['Tables']['student']['Row']

const students = ref<Student[]>([])
const loading = ref(false)
const query = ref('')

const filteredStudents = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return students.value
  return students.value.filter(s =>
    `${s.first_name} ${s.last_name}`.toLowerCase().includes(q) ||
    (s.email?.toLowerCase().includes(q))
  )
})

function formatDate(ts: string) {
  try { return new Date(ts).toLocaleString() } catch { return ts }
}

onMounted(async () => {
  loading.value = true
  const { data, error } = await supabase
    .from('student')
    .select('*')
    .returns<Student[]>()
  loading.value = false

  if (error) {
    console.error('❌ Error al obtener estudiantes:', error)
  } else {
    students.value = data ?? []
  }
})
</script>