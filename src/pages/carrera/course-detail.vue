<template>
  <div class="p-5">
    <h1 class="text-2xl font-bold mb-4">Curso: {{ course.name }}</h1>

    <p><strong>Profesor:</strong> {{ course.teacherName || 'No asignado' }}</p>
    <p><strong>Aula:</strong> {{ course.roomName || 'No disponible' }}</p>
    <p><strong>Día y hora:</strong> {{ course.day || '' }} {{ course.start_time || '' }} - {{ course.end_time || '' }}</p>

    <RouterLink to="/" class="text-blue-500 hover:underline mt-4 inline-block">
      ← Volver al dashboard
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { supabase } from '@/lib/supabaseClient'

interface CourseDetail {
  name?: string
  teacherName?: string
  roomName?: string
  day?: string
  start_time?: string
  end_time?: string
}

const route = useRoute()
const course = ref<CourseDetail>({})

// Tipos de relaciones embebidas sin `any`
type TeacherRel = { first_name: string; last_name: string } | { first_name: string; last_name: string }[] | null | undefined

function getTeacherName(teacher: TeacherRel): string | undefined {
  if (!teacher) return undefined
  const t = Array.isArray(teacher) ? teacher[0] : teacher
  return t ? `${t.first_name} ${t.last_name}` : undefined
}

onMounted(async () => {
  const { data, error } = await supabase
    .from('course')
    .select(`
      name,
      teacher:teacher_id(first_name, last_name)
    `)
    .eq('id_course', Number((route.query as Record<string, string>).id))
    .single()

  if (error) {
    console.error('❌ Error al cargar el curso:', error)
    return
  }

  type CourseRow = {
    name: string
    teacher?: TeacherRel
  }
  const row = data as CourseRow

  course.value = {
    name: row.name,
    teacherName: getTeacherName(row.teacher),
  }
})
</script>
