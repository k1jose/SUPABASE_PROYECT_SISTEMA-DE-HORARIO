<template>
  <div>
    <div class="flex items-center justify-between mb-4">
      <h1 class="text-2xl font-bold">Dashboard Académico</h1>
      <RouterLink to="/" class="text-blue-600 hover:underline">← Volver al inicio</RouterLink>
    </div>

    <h2 class="text-xl font-semibold mt-4 mb-2">Cursos Disponibles</h2>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div v-for="course in courses" :key="course.id_course" class="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <h3 class="font-semibold mb-1">{{ course.name }}</h3>
        <p class="text-sm text-gray-600">Profesor: {{ course.teacherName || 'No asignado' }}</p>
        <RouterLink
          :to="{ name: '/carrera/course-detail', query: { id: String(course.id_course) } }"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition mt-3"
        >
          Ver detalle
        </RouterLink>
      </div>
    </div>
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
