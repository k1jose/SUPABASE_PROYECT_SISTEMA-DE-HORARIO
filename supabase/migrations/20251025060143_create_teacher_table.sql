
DROP TABLE IF EXISTS teacher;
DROP TYPE IF EXISTS teacher_state;

CREATE TYPE teacher_state AS ENUM ('activo', 'inactivo', 'suspendido');

CREATE TABLE teacher (
  id_teacher BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  created_at TIMESTAMP DEFAULT NOW() NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  state teacher_state DEFAULT 'activo' NOT NULL
);

-- =========================
-- Tabla: course
-- =========================
DROP TABLE IF EXISTS course;
DROP TYPE IF EXISTS course_state;

CREATE TYPE course_state AS ENUM ('activo', 'inactivo');

CREATE TABLE course (
  id_course BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  created_at TIMESTAMP DEFAULT NOW() NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  teacher_id BIGINT REFERENCES teacher(id_teacher) ON DELETE SET NULL,
  state course_state DEFAULT 'activo' NOT NULL
);

-- =========================
-- Tabla: student
-- =========================
DROP TABLE IF EXISTS student;

CREATE TABLE student (
  id_student BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  created_at TIMESTAMP DEFAULT NOW() NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT
);

-- =========================
-- Tabla: enrollment
-- =========================
DROP TABLE IF EXISTS enrollment;

CREATE TABLE enrollment (
  id_enrollment BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  created_at TIMESTAMP DEFAULT NOW() NOT NULL,
  student_id BIGINT REFERENCES student(id_student) ON DELETE CASCADE,
  course_id BIGINT REFERENCES course(id_course) ON DELETE CASCADE,
  status TEXT DEFAULT 'inscrito' NOT NULL
);
