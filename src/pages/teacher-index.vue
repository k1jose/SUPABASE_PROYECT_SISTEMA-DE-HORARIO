<template>
  <div class="p-5">
    <h1 class="text-2xl font-bold mb-4">Dashboard Académico</h1>

    <RouterLink to="/" class="text-blue-500 hover:underline mb-2 inline-block">
      ← Volver al inicio
    </RouterLink>

    <h2 class="text-xl font-semibold mt-4 mb-2">Cursos Disponibles</h2>
    <ul class="space-y-2">
      <li v-for="course in courses" :key="course.id_course" class="p-2 border rounded shadow-sm">
        <RouterLink
          :to="{ name: '/carrera/course-detail', query: { id: String(course.id_course) } }"
          class="text-blue-600 hover:underline"
        >
           {{ course.name }} - Profesor: {{ course.teacherName || 'No asignado' }}
         </RouterLink>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { supabase } from '@/lib/supabaseClient'

interface Course {
  id_course: number
  name: string
  teacherName?: string
}

// Tipos para la relación embebida de teacher sin usar `any`
type TeacherRel = { first_name: string; last_name: string } | { first_name: string; last_name: string }[] | null | undefined

const courses = ref<Course[]>([])

function getTeacherName(teacher: TeacherRel): string | undefined {
  if (!teacher) return undefined
  const t = Array.isArray(teacher) ? teacher[0] : teacher
  return t ? `${t.first_name} ${t.last_name}` : undefined
}

onMounted(async () => {
  const { data, error } = await supabase
    .from('course')
    .select('id_course, name, teacher:teacher_id(first_name, last_name)')

  if (error) {
    console.error('❌ Error al cargar cursos:', error)
  } else if (data) {
    // Tipar explícitamente el resultado para evitar `any`
    type CourseWithTeacher = {
      id_course: number
      name: string
      teacher?: TeacherRel
    }
    const rows = data as CourseWithTeacher[]
    courses.value = rows.map(c => ({
      id_course: c.id_course,
      name: c.name,
      teacherName: getTeacherName(c.teacher)
    }))
  }
})
</script>
