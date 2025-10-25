<template>
  <div class="p-5">
    <h1 class="text-2xl font-bold mb-4">Profesores</h1>

    <RouterLink to="/" class="text-blue-500 hover:underline mb-4 inline-block">
      ← Volver al dashboard
    </RouterLink>

    <ul class="space-y-2">
      <li v-for="t in teachers" :key="t.id_teacher" class="p-2 border rounded shadow-sm">
        <p><strong>{{ t.first_name }} {{ t.last_name }}</strong> ({{ t.state }})</p>
        <p>Email: {{ t.email }}</p>
        <p>Teléfono: {{ t.phone || 'No disponible' }}</p>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { supabase } from '@/lib/supabaseClient'
import type { Database } from '@/lib/database.types'

type Teacher = Database['public']['Tables']['teacher']['Row']

const teachers = ref<Teacher[]>([])

onMounted(async () => {
  const { data, error } = await supabase.from('teacher').select('*')

  if (error) {
    console.error('❌ Error al obtener profesores:', error)
  } else {
    teachers.value = data ?? []
  }
})
</script>
