<template>
  <div>
    <div class="flex items-center justify-between mb-4">
      <h1 class="text-2xl font-bold">Inscripciones</h1>
      <RouterLink to="/" class="text-blue-600 hover:underline">← Volver al inicio</RouterLink>
    </div>

    <div class="mb-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
      <input v-model="query" placeholder="Buscar por estudiante o curso" class="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600" />
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex items-center justify-between">
        <span class="text-sm text-gray-600">Total: {{ filteredEnrollments.length }}</span>
        <span v-if="loading" class="text-sm text-gray-500">Cargando...</span>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div v-for="e in filteredEnrollments" :key="e.key" class="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <p class="font-semibold">{{ e.studentName }}</p>
        <p class="text-sm text-gray-600">Curso: {{ e.courseName }}</p>
        <p class="text-sm">Estado: {{ e.status }}</p>
        <p class="text-xs text-gray-500 mt-2">Fecha: {{ formatDate(e.created_at) }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { supabase } from '@/lib/supabaseClient'

interface StudentRel { first_name: string; last_name: string; email?: string }
interface CourseRel { name: string }

type StudentRelMaybe = StudentRel | StudentRel[] | null | undefined

type EnrollmentRow = {
  student_id: number
  course_id: number
  status: string
  created_at: string
  student?: StudentRelMaybe
  course?: CourseRel | CourseRel[] | null
}

interface EnrollmentItem {
  key: string
  studentName: string
  courseName: string
  status: string
  created_at: string
}

const enrollments = ref<EnrollmentItem[]>([])
const loading = ref(false)
const query = ref('')

function getStudentName(rel: StudentRelMaybe): string {
  if (!rel) return '—'
  const s = Array.isArray(rel) ? rel[0] : rel
  return s ? `${s.first_name} ${s.last_name}` : '—'
}

function getCourseName(rel: CourseRel | CourseRel[] | null | undefined): string {
  if (!rel) return '—'
  const c = Array.isArray(rel) ? rel[0] : rel
  return c ? c.name : '—'
}

const filteredEnrollments = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return enrollments.value
  return enrollments.value.filter(e =>
    e.studentName.toLowerCase().includes(q) ||
    e.courseName.toLowerCase().includes(q)
  )
})

function formatDate(ts: string) {
  try { return new Date(ts).toLocaleString() } catch { return ts }
}

onMounted(async () => {
  loading.value = true
  const { data, error } = await supabase
    .from('enrollment')
    .select('student_id, course_id, status, created_at, student:student_id(first_name,last_name,email), course:course_id(name)')
  loading.value = false

  if (error) {
    console.error('❌ Error al obtener inscripciones:', error)
    return
  }

  const rows = (data ?? []) as EnrollmentRow[]
  enrollments.value = rows.map(r => ({
    key: `${r.student_id}-${r.course_id}-${r.created_at}`,
    studentName: getStudentName(r.student),
    courseName: getCourseName(r.course),
    status: r.status,
    created_at: r.created_at,
  }))
})
</script>