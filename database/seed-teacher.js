// seed-full.js
import { faker } from "@faker-js/faker";
import { createClient }  from "@supabase/supabase-js";

const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const SERVICE_ROLE_KEY = process.env.SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
  throw new Error("Faltan variables de entorno: VITE_SUPABASE_URL y/o SERVICE_ROLE_KEY");
}

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY);

const log = (table, err) => console.error(`❌ Error en tabla '${table}':`, err);
const message = (msg) => console.log(msg);

const assertNonEmptyArray = (name, arr) => {
  if (!Array.isArray(arr) || arr.length === 0) {
    throw new Error(`Se requiere ${name} válido: arreglo no vacío.`);
  }
};

// ------------------
// Seeder de Profesores
// ------------------
const seedTeachers = async (num) => {
  const teachers = Array.from({ length: num }).map(() => ({
    first_name: faker.person.firstName(),
    last_name: faker.person.lastName(),
    email: faker.internet.email(),
    phone: faker.phone.number("+51 9########"),
    state: faker.helpers.arrayElement(["activo", "inactivo", "suspendido"]),
    created_at: faker.date.recent().toISOString()
  }));

  const { data, error } = await supabase.from("teacher").insert(teachers).select("id_teacher");
  if (error) {
    log("teacher", error);
    throw new Error("No se pudieron insertar profesores");
  }
  const ids = (data ?? []).map(t => t.id_teacher);
  message(`✅ Profesores insertados: ${ids.length}`);
  return ids;
};

// ------------------
// Seeder de Cursos
// ------------------
const seedCourses = async (num, teacherIds) => {
  assertNonEmptyArray("teacherIds", teacherIds);
  const courses = Array.from({ length: num }).map(() => ({
    name: faker.lorem.word(),
    description: faker.lorem.sentence(),
    teacher_id: faker.helpers.arrayElement(teacherIds),
    state: faker.helpers.arrayElement(["activo", "inactivo"]),
    created_at: faker.date.recent().toISOString()
  }));

  const { data, error } = await supabase.from("course").insert(courses).select("id_course");
  if (error) return log("course", error);
  message(`✅ Cursos insertados: ${data.length}`);
  return data.map(c => c.id_course);
};

// ------------------
// Seeder de Estudiantes
// ------------------
const seedStudents = async (num) => {
  const students = Array.from({ length: num }).map(() => ({
    first_name: faker.person.firstName(),
    last_name: faker.person.lastName(),
    email: faker.internet.email(),
    phone: faker.phone.number("+51 9########"),
    created_at: faker.date.recent().toISOString()
  }));

  const { data, error } = await supabase.from("student").insert(students).select("id_student");
  if (error) return log("student", error);
  message(`✅ Estudiantes insertados: ${data.length}`);
  return data.map(s => s.id_student);
};

// ------------------
// Seeder de Matrículas
// ------------------
const seedEnrollments = async (studentIds, courseIds) => {
  assertNonEmptyArray("studentIds", studentIds);
  assertNonEmptyArray("courseIds", courseIds);
  const enrollments = studentIds.flatMap(student_id =>
    faker.helpers.arrayElements(courseIds, faker.number.int({ min: 1, max: 3 }))
      .map(course_id => ({
        student_id,
        course_id,
        status: "inscrito",
        created_at: faker.date.recent().toISOString()
      }))
  );

  const { error } = await supabase.from("enrollment").insert(enrollments);
  if (error) return log("enrollment", error);
  message(`✅ Matrículas generadas: ${enrollments.length}`);
};

// ------------------
// Seeder de Aulas
// ------------------
const seedRooms = async (num) => {
  const rooms = Array.from({ length: num }).map(() => ({
    name: `Aula ${faker.number.int({ min: 1, max: 20 })}`,
    capacity: faker.number.int({ min: 20, max: 50 })
  }));

  const { data, error } = await supabase.from("room").insert(rooms).select("id_room");
  if (error) return log("room", error);
  message(`✅ Aulas insertadas: ${data.length}`);
  return data.map(r => r.id_room);
};

// ------------------
// Seeder de Horarios
// ------------------
const seedSchedules = async (teacherIds, courseIds, roomIds) => {
  const days = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];
  const schedules = [];

  for (let i = 0; i < 20; i++) { // 20 horarios de prueba
    const startHour = faker.number.int({ min: 8, max: 15 });
    const endHour = startHour + faker.number.int({ min: 1, max: 2 });
    schedules.push({
      teacher_id: faker.helpers.arrayElement(teacherIds),
      course_id: faker.helpers.arrayElement(courseIds),
      room_id: faker.helpers.arrayElement(roomIds),
      day: faker.helpers.arrayElement(days),
      start_time: `${startHour}:00`,
      end_time: `${endHour}:00`
    });
  }

  const { error } = await supabase.from("schedule").insert(schedules);
  if (error) return log("schedule", error);
  message(`✅ Horarios generados: ${schedules.length}`);
};

// ------------------
// Ejecutar Seeder Completo
// ------------------
(async () => {
  try {
    const teacherIds = await seedTeachers(5);      // 5 profesores
    const courseIds = await seedCourses(8, teacherIds); // 8 cursos
    const studentIds = await seedStudents(20);     // 20 estudiantes
    await seedEnrollments(studentIds, courseIds); // generar matrículas
   
    message("🎯 Seeder completo de sistema académico ✅");
  } catch (err) {
    console.error("❌ Error ejecutando seeder:", err);
    process.exitCode = 1;
  }
})();
