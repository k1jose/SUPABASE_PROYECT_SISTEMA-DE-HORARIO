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
          created_at: string;
          first_name: string;
          last_name: string;
          email: string;
          phone: string | null;
          state: "activo" | "inactivo" | "suspendido";
        };
        Insert: {
          id_teacher?: number;
          created_at?: string;
          first_name: string;
          last_name: string;
          email: string;
          phone?: string | null;
          state?: "activo" | "inactivo" | "suspendido";
        };
        Update: {
          id_teacher?: number;
          created_at?: string;
          first_name?: string;
          last_name?: string;
          email?: string;
          phone?: string | null;
          state?: "activo" | "inactivo" | "suspendido";
        };
        Relationships: [];
      };
      course: {
        Row: {
          id_course: number;
          created_at: string;
          name: string;
          description: string | null;
          teacher_id: number | null;
          state: "activo" | "inactivo";
        };
        Insert: {
          id_course?: number;
          created_at?: string;
          name: string;
          description?: string | null;
          teacher_id?: number | null;
          state?: "activo" | "inactivo";
        };
        Update: {
          id_course?: number;
          created_at?: string;
          name?: string;
          description?: string | null;
          teacher_id?: number | null;
          state?: "activo" | "inactivo";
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
          created_at: string;
          first_name: string;
          last_name: string;
          email: string;
          phone: string | null;
        };
        Insert: {
          id_student?: number;
          created_at?: string;
          first_name: string;
          last_name: string;
          email: string;
          phone?: string | null;
        };
        Update: {
          id_student?: number;
          created_at?: string;
          first_name?: string;
          last_name?: string;
          email?: string;
          phone?: string | null;
        };
        Relationships: [];
      };
      enrollment: {
        Row: {
          id_enrollment: number;
          created_at: string;
          student_id: number;
          course_id: number;
          status: string;
        };
        Insert: {
          id_enrollment?: number;
          created_at?: string;
          student_id: number;
          course_id: number;
          status?: string;
        };
        Update: {
          id_enrollment?: number;
          created_at?: string;
          student_id?: number;
          course_id?: number;
          status?: string;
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
      teacher_state: "activo" | "inactivo" | "suspendido";
      course_state: "activo" | "inactivo";
    };
    CompositeTypes: Record<string, never>;
  };
};