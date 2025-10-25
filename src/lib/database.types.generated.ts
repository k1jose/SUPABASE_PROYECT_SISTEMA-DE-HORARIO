export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      teacher: {
        Row: {
          id_teacher: number;
          name: string;
          surname: string;
          email: string | null;
          state: "activo" | "inactivo";
          created_at: string | null;
        };
        Insert: {
          id_teacher?: number;
          name: string;
          surname: string;
          email?: string | null;
          state?: "activo" | "inactivo";
          created_at?: string | null;
        };
        Update: {
          id_teacher?: number;
          name?: string;
          surname?: string;
          email?: string | null;
          state?: "activo" | "inactivo";
          created_at?: string | null;
        };
        Relationships: [];
      };
      course: {
        Row: {
          id_course: number;
          name: string;
          room: string | null;
          schedule: string | null;
          teacher_id: number | null;
          state: "activo" | "inactivo";
          created_at: string | null;
        };
        Insert: {
          id_course?: number;
          name: string;
          room?: string | null;
          schedule?: string | null;
          teacher_id?: number | null;
          state?: "activo" | "inactivo";
          created_at?: string | null;
        };
        Update: {
          id_course?: number;
          name?: string;
          room?: string | null;
          schedule?: string | null;
          teacher_id?: number | null;
          state?: "activo" | "inactivo";
          created_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "course_teacher_id_fkey";
            columns: ["teacher_id"];
            referencedRelation: "teacher";
            referencedColumns: ["id_teacher"];
          }
        ];
      };
      student: {
        Row: {
          id_student: number;
          name: string;
          surname: string;
          email: string | null;
          state: "activo" | "inactivo";
          created_at: string | null;
        };
        Insert: {
          id_student?: number;
          name: string;
          surname: string;
          email?: string | null;
          state?: "activo" | "inactivo";
          created_at?: string | null;
        };
        Update: {
          id_student?: number;
          name?: string;
          surname?: string;
          email?: string | null;
          state?: "activo" | "inactivo";
          created_at?: string | null;
        };
        Relationships: [];
      };
      enrollment: {
        Row: {
          id_enrollment: number;
          student_id: number;
          course_id: number;
          state: "activo" | "inactivo";
          created_at: string | null;
        };
        Insert: {
          id_enrollment?: number;
          student_id: number;
          course_id: number;
          state?: "activo" | "inactivo";
          created_at?: string | null;
        };
        Update: {
          id_enrollment?: number;
          student_id?: number;
          course_id?: number;
          state?: "activo" | "inactivo";
          created_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "enrollment_student_id_fkey";
            columns: ["student_id"];
            referencedRelation: "student";
            referencedColumns: ["id_student"];
          },
          {
            foreignKeyName: "enrollment_course_id_fkey";
            columns: ["course_id"];
            referencedRelation: "course";
            referencedColumns: ["id_course"];
          }
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      teacher_state: "activo" | "inactivo";
      course_state: "activo" | "inactivo";
    };
    CompositeTypes: Record<string, never>;
  };
};