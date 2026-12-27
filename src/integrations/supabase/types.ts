export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      activity_logs: {
        Row: {
          action: string
          actor_id: string | null
          candidate_id: string | null
          created_at: string
          details: Json | null
          id: string
          record_id: string | null
          table_name: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          candidate_id?: string | null
          created_at?: string
          details?: Json | null
          id?: string
          record_id?: string | null
          table_name: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          candidate_id?: string | null
          created_at?: string
          details?: Json | null
          id?: string
          record_id?: string | null
          table_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "activity_logs_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activity_logs_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      agencies: {
        Row: {
          active: boolean
          address: string | null
          contact_person: string | null
          country: string | null
          created_at: string
          email: string | null
          id: string
          name: string
          notes: string | null
          phone: string | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          address?: string | null
          contact_person?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name: string
          notes?: string | null
          phone?: string | null
          whatsapp?: string | null
        }
        Update: {
          active?: boolean
          address?: string | null
          contact_person?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
          whatsapp?: string | null
        }
        Relationships: []
      }
      attendance: {
        Row: {
          batch_id: string
          candidate_id: string
          created_at: string
          date: string
          id: string
          notes: string | null
          status: string
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          batch_id: string
          candidate_id: string
          created_at?: string
          date?: string
          id?: string
          notes?: string | null
          status: string
          teacher_id: string
        }
        Update: {
          batch_id?: string
          candidate_id?: string
          created_at?: string
          date?: string
          id?: string
          notes?: string | null
          status?: string
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "training_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      brokers: {
        Row: {
          active: boolean
          address: string | null
          created_at: string
          id: string
          name: string
          notes: string | null
          phone: string | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          address?: string | null
          created_at?: string
          id?: string
          name: string
          notes?: string | null
          phone?: string | null
          whatsapp?: string | null
        }
        Update: {
          active?: boolean
          address?: string | null
          created_at?: string
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
          whatsapp?: string | null
        }
        Relationships: []
      }
      candidate_documents: {
        Row: {
          candidate_id: string
          created_at: string
          id: string
          name: string
          storage_path: string
          uploaded_by: string
        }
        ComputedFields: never
        Insert: {
          candidate_id: string
          created_at?: string
          id?: string
          name: string
          storage_path: string
          uploaded_by?: string
        }
        Update: {
          candidate_id?: string
          created_at?: string
          id?: string
          name?: string
          storage_path?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidate_documents_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_returns: {
        Row: {
          agency_id: string | null
          broker_id: string | null
          candidate_id: string
          created_at: string
          id: string
          notes: string | null
          received_by: string
          receiving_contact: string
          return_date: string
          status: string
          verified_by: string
        }
        ComputedFields: never
        Insert: {
          agency_id?: string | null
          broker_id?: string | null
          candidate_id: string
          created_at?: string
          id?: string
          notes?: string | null
          received_by: string
          receiving_contact: string
          return_date: string
          status: string
          verified_by?: string
        }
        Update: {
          agency_id?: string | null
          broker_id?: string | null
          candidate_id?: string
          created_at?: string
          id?: string
          notes?: string | null
          received_by?: string
          receiving_contact?: string
          return_date?: string
          status?: string
          verified_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidate_returns_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_returns_broker_id_fkey"
            columns: ["broker_id"]
            isOneToOne: false
            referencedRelation: "brokers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_returns_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_returns_verified_by_fkey"
            columns: ["verified_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_videos: {
        Row: {
          candidate_id: string
          created_at: string
          id: string
          session_id: string
          storage_path: string
          uploaded_by: string
          version: number
        }
        ComputedFields: never
        Insert: {
          candidate_id: string
          created_at?: string
          id?: string
          session_id: string
          storage_path: string
          uploaded_by?: string
          version: number
        }
        Update: {
          candidate_id?: string
          created_at?: string
          id?: string
          session_id?: string
          storage_path?: string
          uploaded_by?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "candidate_videos_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_videos_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "recording_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_videos_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      candidates: {
        Row: {
          address: string | null
          agency_id: string | null
          batch_id: string | null
          broker_id: string | null
          candidate_code: string
          consent: boolean
          created_at: string
          created_by: string | null
          date_of_birth: string | null
          delivery_status: string
          expected_start_date: string | null
          full_name: string
          id: string
          identity_number: string | null
          labor_id: string | null
          notes: string | null
          phone: string
          photo_path: string | null
          recording_status: string
          registration_date: string
          return_status: string
          training_purpose: string
          training_status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          agency_id?: string | null
          batch_id?: string | null
          broker_id?: string | null
          candidate_code?: string
          consent?: boolean
          created_at?: string
          created_by?: string | null
          date_of_birth?: string | null
          delivery_status?: string
          expected_start_date?: string | null
          full_name: string
          id?: string
          identity_number?: string | null
          labor_id?: string | null
          notes?: string | null
          phone: string
          photo_path?: string | null
          recording_status?: string
          registration_date?: string
          return_status?: string
          training_purpose?: string
          training_status?: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          agency_id?: string | null
          batch_id?: string | null
          broker_id?: string | null
          candidate_code?: string
          consent?: boolean
          created_at?: string
          created_by?: string | null
          date_of_birth?: string | null
          delivery_status?: string
          expected_start_date?: string | null
          full_name?: string
          id?: string
          identity_number?: string | null
          labor_id?: string | null
          notes?: string | null
          phone?: string
          photo_path?: string | null
          recording_status?: string
          registration_date?: string
          return_status?: string
          training_purpose?: string
          training_status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidates_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidates_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "training_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidates_broker_id_fkey"
            columns: ["broker_id"]
            isOneToOne: false
            referencedRelation: "brokers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidates_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      center_settings: {
        Row: {
          capacity: number
          id: number
          name: string
          notification_preferences: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          capacity?: number
          id?: number
          name?: string
          notification_preferences?: NonNullable<Json>
        }
        Update: {
          capacity?: number
          id?: number
          name?: string
          notification_preferences?: NonNullable<Json>
        }
        Relationships: []
      }
      coc_centers: {
        Row: {
          active: boolean
          address: string | null
          contact_person: string | null
          created_at: string
          id: string
          name: string
          notes: string | null
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          address?: string | null
          contact_person?: string | null
          created_at?: string
          id?: string
          name: string
          notes?: string | null
          phone?: string | null
        }
        Update: {
          active?: boolean
          address?: string | null
          contact_person?: string | null
          created_at?: string
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          message: string | null
          read: boolean
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message?: string | null
          read?: boolean
          title: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string | null
          read?: boolean
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          active: boolean
          avatar_path: string | null
          created_at: string
          email: string
          full_name: string
          id: string
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          avatar_path?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id: string
          phone?: string | null
        }
        Update: {
          active?: boolean
          avatar_path?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          phone?: string | null
        }
        Relationships: []
      }
      recording_sessions: {
        Row: {
          candidate_id: string
          created_at: string
          id: string
          notes: string | null
          recorder_id: string | null
          scheduled_at: string
          status: string
        }
        ComputedFields: never
        Insert: {
          candidate_id: string
          created_at?: string
          id?: string
          notes?: string | null
          recorder_id?: string | null
          scheduled_at: string
          status?: string
        }
        Update: {
          candidate_id?: string
          created_at?: string
          id?: string
          notes?: string | null
          recorder_id?: string | null
          scheduled_at?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "recording_sessions_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recording_sessions_recorder_id_fkey"
            columns: ["recorder_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      training_batches: {
        Row: {
          capacity: number
          created_at: string
          curriculum: NonNullable<Json>
          end_date: string
          id: string
          name: string
          notes: string | null
          start_date: string
          status: string
          teacher_id: string | null
        }
        ComputedFields: never
        Insert: {
          capacity?: number
          created_at?: string
          curriculum?: NonNullable<Json>
          end_date: string
          id?: string
          name: string
          notes?: string | null
          start_date: string
          status?: string
          teacher_id?: string | null
        }
        Update: {
          capacity?: number
          created_at?: string
          curriculum?: NonNullable<Json>
          end_date?: string
          id?: string
          name?: string
          notes?: string | null
          start_date?: string
          status?: string
          teacher_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "training_batches_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      training_records: {
        Row: {
          candidate_id: string
          created_at: string
          id: string
          memorization_status: string
          notes: string | null
          progress: number
          ready_for_assessment: boolean
          status: string
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          candidate_id: string
          created_at?: string
          id?: string
          memorization_status?: string
          notes?: string | null
          progress?: number
          ready_for_assessment?: boolean
          status?: string
          teacher_id: string
        }
        Update: {
          candidate_id?: string
          created_at?: string
          id?: string
          memorization_status?: string
          notes?: string | null
          progress?: number
          ready_for_assessment?: boolean
          status?: string
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "training_records_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_records_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      video_deliveries: {
        Row: {
          agency_id: string | null
          broker_id: string | null
          candidate_id: string
          channel: string
          created_at: string
          date_sent: string
          id: string
          notes: string | null
          recipient: string
          recipient_contact: string
          sent_by: string
          status: string
          video_id: string
        }
        ComputedFields: never
        Insert: {
          agency_id?: string | null
          broker_id?: string | null
          candidate_id: string
          channel: string
          created_at?: string
          date_sent: string
          id?: string
          notes?: string | null
          recipient: string
          recipient_contact: string
          sent_by?: string
          status: string
          video_id: string
        }
        Update: {
          agency_id?: string | null
          broker_id?: string | null
          candidate_id?: string
          channel?: string
          created_at?: string
          date_sent?: string
          id?: string
          notes?: string | null
          recipient?: string
          recipient_contact?: string
          sent_by?: string
          status?: string
          video_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_deliveries_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_deliveries_broker_id_fkey"
            columns: ["broker_id"]
            isOneToOne: false
            referencedRelation: "brokers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_deliveries_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_deliveries_sent_by_fkey"
            columns: ["sent_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_deliveries_video_id_fkey"
            columns: ["video_id"]
            isOneToOne: false
            referencedRelation: "candidate_videos"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      can_view_candidate: { Args: { cid: string }; Returns: boolean }
      dashboard_stats: {
        Args: { from_date?: string; to_date?: string }
        Returns: Json
      }
      staff_role: {
        Args: Record<PropertyKey, never>
        Returns: Database["public"]["Enums"]["app_role"]
      }
    }
    Enums: {
      app_role:
        | "director"
        | "registration_officer"
        | "training_officer"
        | "teacher"
        | "recording_officer"
        | "recorder"
        | "agency_coordinator"
        | "operations_officer"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "director",
        "registration_officer",
        "training_officer",
        "teacher",
        "recording_officer",
        "recorder",
        "agency_coordinator",
        "operations_officer",
      ],
    },
  },
} as const
