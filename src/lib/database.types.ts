
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "graphql_public": {
          Tables: {
            [_ in never]: never
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "graphql":
{ Args: { "extensions"?: Json,"operationName"?: string,"query"?: string,"variables"?: Json }; Returns: Json
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        },"public": {
          Tables: {
            "attachments": {
                  Row: {
                    "created_at": string,"external_url": string | null,"file_path": string | null,"id": string,"mime_type": string | null,"size_bytes": number | null,"tender_id": string | null,"title": string,"vacancy_id": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"external_url"?: string | null,"file_path"?: string | null,"id"?: string,"mime_type"?: string | null,"size_bytes"?: number | null,"tender_id"?: string | null,"title": string,"vacancy_id"?: string | null
                  }
                  Update: {
                    "created_at"?: string,"external_url"?: string | null,"file_path"?: string | null,"id"?: string,"mime_type"?: string | null,"size_bytes"?: number | null,"tender_id"?: string | null,"title"?: string,"vacancy_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "attachments_tender_id_fkey"
      columns: ["tender_id"]
isOneToOne: false
      referencedRelation: "tenders"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "attachments_vacancy_id_fkey"
      columns: ["vacancy_id"]
isOneToOne: false
      referencedRelation: "vacancies"
      referencedColumns: ["id"]
    }
                  ]
                },"attractions": {
                  Row: {
                    "category": string,"created_at": string,"description": string,"id": string,"image_alt": string | null,"image_credit": string | null,"image_path": string | null,"location": string | null,"name": string,"slug": string,"sort_order": number,"status": Database["public"]['Enums']["publish_status"],"summary": string,"updated_at": string,"website": string | null,"within_municipality": boolean
                  }
                  ComputedFields: never
                  Insert: {
                    "category"?: string,"created_at"?: string,"description"?: string,"id"?: string,"image_alt"?: string | null,"image_credit"?: string | null,"image_path"?: string | null,"location"?: string | null,"name": string,"slug": string,"sort_order"?: number,"status"?: Database["public"]['Enums']["publish_status"],"summary": string,"updated_at"?: string,"website"?: string | null,"within_municipality"?: boolean
                  }
                  Update: {
                    "category"?: string,"created_at"?: string,"description"?: string,"id"?: string,"image_alt"?: string | null,"image_credit"?: string | null,"image_path"?: string | null,"location"?: string | null,"name"?: string,"slug"?: string,"sort_order"?: number,"status"?: Database["public"]['Enums']["publish_status"],"summary"?: string,"updated_at"?: string,"website"?: string | null,"within_municipality"?: boolean
                  }
                  Relationships: [
                    
                  ]
                },"audit_logs": {
                  Row: {
                    "action": string,"actor_id": string | null,"actor_name": string,"actor_role": string | null,"changes": Json | null,"created_at": string,"entity": string,"entity_id": string | null,"id": number,"summary": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "action": string,"actor_id"?: string | null,"actor_name"?: string,"actor_role"?: string | null,"changes"?: Json | null,"created_at"?: string,"entity": string,"entity_id"?: string | null,"id"?: never,"summary"?: string | null
                  }
                  Update: {
                    "action"?: string,"actor_id"?: string | null,"actor_name"?: string,"actor_role"?: string | null,"changes"?: Json | null,"created_at"?: string,"entity"?: string,"entity_id"?: string | null,"id"?: never,"summary"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"complaint_events": {
                  Row: {
                    "complaint_id": string,"created_at": string,"created_by": string | null,"id": string,"internal_summary": string | null,"public_message": string | null,"status": Database["public"]['Enums']["complaint_status"]
                  }
                  ComputedFields: never
                  Insert: {
                    "complaint_id": string,"created_at"?: string,"created_by"?: string | null,"id"?: string,"internal_summary"?: string | null,"public_message"?: string | null,"status": Database["public"]['Enums']["complaint_status"]
                  }
                  Update: {
                    "complaint_id"?: string,"created_at"?: string,"created_by"?: string | null,"id"?: string,"internal_summary"?: string | null,"public_message"?: string | null,"status"?: Database["public"]['Enums']["complaint_status"]
                  }
                  Relationships: [
                    {
      foreignKeyName: "complaint_events_complaint_id_fkey"
      columns: ["complaint_id"]
isOneToOne: false
      referencedRelation: "complaints"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "complaint_events_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"complaint_notes": {
                  Row: {
                    "body": string,"complaint_id": string,"created_at": string,"created_by": string | null,"id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "body": string,"complaint_id": string,"created_at"?: string,"created_by"?: string | null,"id"?: string
                  }
                  Update: {
                    "body"?: string,"complaint_id"?: string,"created_at"?: string,"created_by"?: string | null,"id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "complaint_notes_complaint_id_fkey"
      columns: ["complaint_id"]
isOneToOne: false
      referencedRelation: "complaints"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "complaint_notes_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"complaint_photos": {
                  Row: {
                    "complaint_id": string,"created_at": string,"file_path": string,"id": string,"mime_type": string,"size_bytes": number
                  }
                  ComputedFields: never
                  Insert: {
                    "complaint_id": string,"created_at"?: string,"file_path": string,"id"?: string,"mime_type": string,"size_bytes": number
                  }
                  Update: {
                    "complaint_id"?: string,"created_at"?: string,"file_path"?: string,"id"?: string,"mime_type"?: string,"size_bytes"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "complaint_photos_complaint_id_fkey"
      columns: ["complaint_id"]
isOneToOne: false
      referencedRelation: "complaints"
      referencedColumns: ["id"]
    }
                  ]
                },"complaints": {
                  Row: {
                    "assigned_to": string | null,"category": Database["public"]['Enums']["complaint_category"],"closed_at": string | null,"consent_at": string,"contact_email": string | null,"contact_name": string,"contact_phone": string,"created_at": string,"department_id": string | null,"description": string,"id": string,"is_demo": boolean,"latitude": number | null,"location": string,"longitude": number | null,"priority": Database["public"]['Enums']["complaint_priority"],"reference": string,"resolution_details": string | null,"resolved_at": string | null,"status": Database["public"]['Enums']["complaint_status"],"updated_at": string,"ward_number": number | null
                  }
                  ComputedFields: never
                  Insert: {
                    "assigned_to"?: string | null,"category": Database["public"]['Enums']["complaint_category"],"closed_at"?: string | null,"consent_at"?: string,"contact_email"?: string | null,"contact_name": string,"contact_phone": string,"created_at"?: string,"department_id"?: string | null,"description": string,"id"?: string,"is_demo"?: boolean,"latitude"?: number | null,"location": string,"longitude"?: number | null,"priority"?: Database["public"]['Enums']["complaint_priority"],"reference": string,"resolution_details"?: string | null,"resolved_at"?: string | null,"status"?: Database["public"]['Enums']["complaint_status"],"updated_at"?: string,"ward_number"?: number | null
                  }
                  Update: {
                    "assigned_to"?: string | null,"category"?: Database["public"]['Enums']["complaint_category"],"closed_at"?: string | null,"consent_at"?: string,"contact_email"?: string | null,"contact_name"?: string,"contact_phone"?: string,"created_at"?: string,"department_id"?: string | null,"description"?: string,"id"?: string,"is_demo"?: boolean,"latitude"?: number | null,"location"?: string,"longitude"?: number | null,"priority"?: Database["public"]['Enums']["complaint_priority"],"reference"?: string,"resolution_details"?: string | null,"resolved_at"?: string | null,"status"?: Database["public"]['Enums']["complaint_status"],"updated_at"?: string,"ward_number"?: number | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "complaints_assigned_to_fkey"
      columns: ["assigned_to"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "complaints_department_id_fkey"
      columns: ["department_id"]
isOneToOne: false
      referencedRelation: "departments"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "complaints_ward_number_fkey"
      columns: ["ward_number"]
isOneToOne: false
      referencedRelation: "wards"
      referencedColumns: ["number"]
    }
                  ]
                },"contact_messages": {
                  Row: {
                    "created_at": string,"email": string,"full_name": string,"id": string,"is_handled": boolean,"message": string,"phone": string | null,"subject": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"email": string,"full_name": string,"id"?: string,"is_handled"?: boolean,"message": string,"phone"?: string | null,"subject": string
                  }
                  Update: {
                    "created_at"?: string,"email"?: string,"full_name"?: string,"id"?: string,"is_handled"?: boolean,"message"?: string,"phone"?: string | null,"subject"?: string
                  }
                  Relationships: [
                    
                  ]
                },"contacts": {
                  Row: {
                    "alternative_phone": string | null,"created_at": string,"email": string | null,"hours": string | null,"id": string,"is_emergency": boolean,"name": string,"needs_confirmation": boolean,"note": string | null,"person": string | null,"phone": string | null,"sort_order": number,"source_url": string | null,"status": Database["public"]['Enums']["publish_status"],"topic": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "alternative_phone"?: string | null,"created_at"?: string,"email"?: string | null,"hours"?: string | null,"id"?: string,"is_emergency"?: boolean,"name": string,"needs_confirmation"?: boolean,"note"?: string | null,"person"?: string | null,"phone"?: string | null,"sort_order"?: number,"source_url"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"topic": string,"updated_at"?: string
                  }
                  Update: {
                    "alternative_phone"?: string | null,"created_at"?: string,"email"?: string | null,"hours"?: string | null,"id"?: string,"is_emergency"?: boolean,"name"?: string,"needs_confirmation"?: boolean,"note"?: string | null,"person"?: string | null,"phone"?: string | null,"sort_order"?: number,"source_url"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"topic"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"content_sections": {
                  Row: {
                    "body": string,"created_at": string,"id": string,"image_alt": string | null,"image_path": string | null,"links": NonNullable<Json>,"needs_confirmation": boolean,"page": string,"sort_order": number,"source": string | null,"status": Database["public"]['Enums']["publish_status"],"title": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "body"?: string,"created_at"?: string,"id"?: string,"image_alt"?: string | null,"image_path"?: string | null,"links"?: NonNullable<Json>,"needs_confirmation"?: boolean,"page": string,"sort_order"?: number,"source"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"title": string,"updated_at"?: string
                  }
                  Update: {
                    "body"?: string,"created_at"?: string,"id"?: string,"image_alt"?: string | null,"image_path"?: string | null,"links"?: NonNullable<Json>,"needs_confirmation"?: boolean,"page"?: string,"sort_order"?: number,"source"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"title"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"councillors": {
                  Row: {
                    "confirmation_note": string | null,"created_at": string,"email": string | null,"full_name": string,"id": string,"needs_confirmation": boolean,"party": string | null,"phone": string | null,"seat": string,"source_url": string | null,"updated_at": string,"ward_number": number | null
                  }
                  ComputedFields: never
                  Insert: {
                    "confirmation_note"?: string | null,"created_at"?: string,"email"?: string | null,"full_name": string,"id"?: string,"needs_confirmation"?: boolean,"party"?: string | null,"phone"?: string | null,"seat": string,"source_url"?: string | null,"updated_at"?: string,"ward_number"?: number | null
                  }
                  Update: {
                    "confirmation_note"?: string | null,"created_at"?: string,"email"?: string | null,"full_name"?: string,"id"?: string,"needs_confirmation"?: boolean,"party"?: string | null,"phone"?: string | null,"seat"?: string,"source_url"?: string | null,"updated_at"?: string,"ward_number"?: number | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "councillors_ward_number_fkey"
      columns: ["ward_number"]
isOneToOne: false
      referencedRelation: "wards"
      referencedColumns: ["number"]
    }
                  ]
                },"departments": {
                  Row: {
                    "code": string,"created_at": string,"description": string,"email": string | null,"functions": (string)[],"head_name": string | null,"head_title": string | null,"id": string,"image_alt": string | null,"image_path": string | null,"is_active": boolean,"location": string | null,"name": string,"phone": string | null,"slug": string,"sort_order": number,"summary": string,"units": NonNullable<Json>,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "code": string,"created_at"?: string,"description"?: string,"email"?: string | null,"functions"?: (string)[],"head_name"?: string | null,"head_title"?: string | null,"id"?: string,"image_alt"?: string | null,"image_path"?: string | null,"is_active"?: boolean,"location"?: string | null,"name": string,"phone"?: string | null,"slug": string,"sort_order"?: number,"summary"?: string,"units"?: NonNullable<Json>,"updated_at"?: string
                  }
                  Update: {
                    "code"?: string,"created_at"?: string,"description"?: string,"email"?: string | null,"functions"?: (string)[],"head_name"?: string | null,"head_title"?: string | null,"id"?: string,"image_alt"?: string | null,"image_path"?: string | null,"is_active"?: boolean,"location"?: string | null,"name"?: string,"phone"?: string | null,"slug"?: string,"sort_order"?: number,"summary"?: string,"units"?: NonNullable<Json>,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"document_versions": {
                  Row: {
                    "change_note": string | null,"created_at": string,"created_by": string | null,"document_id": string,"external_url": string | null,"file_path": string | null,"id": string,"is_current": boolean,"mime_type": string | null,"size_bytes": number | null,"version": number
                  }
                  ComputedFields: never
                  Insert: {
                    "change_note"?: string | null,"created_at"?: string,"created_by"?: string | null,"document_id": string,"external_url"?: string | null,"file_path"?: string | null,"id"?: string,"is_current"?: boolean,"mime_type"?: string | null,"size_bytes"?: number | null,"version": number
                  }
                  Update: {
                    "change_note"?: string | null,"created_at"?: string,"created_by"?: string | null,"document_id"?: string,"external_url"?: string | null,"file_path"?: string | null,"id"?: string,"is_current"?: boolean,"mime_type"?: string | null,"size_bytes"?: number | null,"version"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "document_versions_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "document_versions_document_id_fkey"
      columns: ["document_id"]
isOneToOne: false
      referencedRelation: "documents"
      referencedColumns: ["id"]
    }
                  ]
                },"documents": {
                  Row: {
                    "category": Database["public"]['Enums']["document_category"],"created_at": string,"created_by": string | null,"description": string,"financial_year": string | null,"id": string,"published_on": string | null,"slug": string,"source_title": string | null,"status": Database["public"]['Enums']["publish_status"],"title": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "category": Database["public"]['Enums']["document_category"],"created_at"?: string,"created_by"?: string | null,"description"?: string,"financial_year"?: string | null,"id"?: string,"published_on"?: string | null,"slug": string,"source_title"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"title": string,"updated_at"?: string
                  }
                  Update: {
                    "category"?: Database["public"]['Enums']["document_category"],"created_at"?: string,"created_by"?: string | null,"description"?: string,"financial_year"?: string | null,"id"?: string,"published_on"?: string | null,"slug"?: string,"source_title"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"title"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "documents_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"facilities": {
                  Row: {
                    "address": string | null,"area": string | null,"confirmation_note": string | null,"created_at": string,"description": string,"email": string | null,"facility_status": string,"features": (string)[],"hours": string | null,"id": string,"image_alt": string | null,"image_path": string | null,"kind": string,"name": string,"needs_confirmation": boolean,"phone": string | null,"sort_order": number,"source_url": string | null,"status": Database["public"]['Enums']["publish_status"],"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "address"?: string | null,"area"?: string | null,"confirmation_note"?: string | null,"created_at"?: string,"description"?: string,"email"?: string | null,"facility_status"?: string,"features"?: (string)[],"hours"?: string | null,"id"?: string,"image_alt"?: string | null,"image_path"?: string | null,"kind": string,"name": string,"needs_confirmation"?: boolean,"phone"?: string | null,"sort_order"?: number,"source_url"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"updated_at"?: string
                  }
                  Update: {
                    "address"?: string | null,"area"?: string | null,"confirmation_note"?: string | null,"created_at"?: string,"description"?: string,"email"?: string | null,"facility_status"?: string,"features"?: (string)[],"hours"?: string | null,"id"?: string,"image_alt"?: string | null,"image_path"?: string | null,"kind"?: string,"name"?: string,"needs_confirmation"?: boolean,"phone"?: string | null,"sort_order"?: number,"source_url"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"leaders": {
                  Row: {
                    "biography": string | null,"confirmation_note": string | null,"created_at": string,"department_id": string | null,"email": string | null,"full_name": string,"id": string,"image_path": string | null,"leadership_group": string,"needs_confirmation": boolean,"phone": string | null,"position": string,"sort_order": number,"source_url": string | null,"status": Database["public"]['Enums']["publish_status"],"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "biography"?: string | null,"confirmation_note"?: string | null,"created_at"?: string,"department_id"?: string | null,"email"?: string | null,"full_name": string,"id"?: string,"image_path"?: string | null,"leadership_group": string,"needs_confirmation"?: boolean,"phone"?: string | null,"position": string,"sort_order"?: number,"source_url"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"updated_at"?: string
                  }
                  Update: {
                    "biography"?: string | null,"confirmation_note"?: string | null,"created_at"?: string,"department_id"?: string | null,"email"?: string | null,"full_name"?: string,"id"?: string,"image_path"?: string | null,"leadership_group"?: string,"needs_confirmation"?: boolean,"phone"?: string | null,"position"?: string,"sort_order"?: number,"source_url"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "leaders_department_id_fkey"
      columns: ["department_id"]
isOneToOne: false
      referencedRelation: "departments"
      referencedColumns: ["id"]
    }
                  ]
                },"news": {
                  Row: {
                    "body": string,"category": string,"created_at": string,"created_by": string | null,"id": string,"image_alt": string | null,"image_caption": string | null,"image_is_archive": boolean,"image_path": string | null,"image_shape": string,"is_demo": boolean,"is_featured": boolean,"links": Json,"published_at": string | null,"slug": string,"source_url": string | null,"status": Database["public"]['Enums']["publish_status"],"summary": string,"title": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "body"?: string,"category"?: string,"created_at"?: string,"created_by"?: string | null,"id"?: string,"image_alt"?: string | null,"image_caption"?: string | null,"image_is_archive"?: boolean,"image_path"?: string | null,"image_shape"?: string,"is_demo"?: boolean,"is_featured"?: boolean,"links"?: Json,"published_at"?: string | null,"slug": string,"source_url"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"summary": string,"title": string,"updated_at"?: string
                  }
                  Update: {
                    "body"?: string,"category"?: string,"created_at"?: string,"created_by"?: string | null,"id"?: string,"image_alt"?: string | null,"image_caption"?: string | null,"image_is_archive"?: boolean,"image_path"?: string | null,"image_shape"?: string,"is_demo"?: boolean,"is_featured"?: boolean,"links"?: Json,"published_at"?: string | null,"slug"?: string,"source_url"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"summary"?: string,"title"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "news_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"notices": {
                  Row: {
                    "body": string,"category": string,"created_at": string,"created_by": string | null,"expires_on": string | null,"external_url": string | null,"file_path": string | null,"id": string,"is_demo": boolean,"notice_number": string | null,"published_on": string,"slug": string,"status": Database["public"]['Enums']["publish_status"],"summary": string,"title": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "body"?: string,"category"?: string,"created_at"?: string,"created_by"?: string | null,"expires_on"?: string | null,"external_url"?: string | null,"file_path"?: string | null,"id"?: string,"is_demo"?: boolean,"notice_number"?: string | null,"published_on"?: string,"slug": string,"status"?: Database["public"]['Enums']["publish_status"],"summary"?: string,"title": string,"updated_at"?: string
                  }
                  Update: {
                    "body"?: string,"category"?: string,"created_at"?: string,"created_by"?: string | null,"expires_on"?: string | null,"external_url"?: string | null,"file_path"?: string | null,"id"?: string,"is_demo"?: boolean,"notice_number"?: string | null,"published_on"?: string,"slug"?: string,"status"?: Database["public"]['Enums']["publish_status"],"summary"?: string,"title"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "notices_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"participation_events": {
                  Row: {
                    "created_at": string,"description": string,"ends_at": string | null,"external_url": string | null,"id": string,"is_demo": boolean,"kind": string,"starts_at": string,"status": Database["public"]['Enums']["publish_status"],"title": string,"updated_at": string,"venue": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"description"?: string,"ends_at"?: string | null,"external_url"?: string | null,"id"?: string,"is_demo"?: boolean,"kind": string,"starts_at": string,"status"?: Database["public"]['Enums']["publish_status"],"title": string,"updated_at"?: string,"venue"?: string | null
                  }
                  Update: {
                    "created_at"?: string,"description"?: string,"ends_at"?: string | null,"external_url"?: string | null,"id"?: string,"is_demo"?: boolean,"kind"?: string,"starts_at"?: string,"status"?: Database["public"]['Enums']["publish_status"],"title"?: string,"updated_at"?: string,"venue"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"photos": {
                  Row: {
                    "album": string,"created_at": string,"credit": string | null,"height": number | null,"id": string,"image_alt": string,"image_path": string,"rights_confirmed": boolean,"sort_order": number,"source_url": string | null,"status": Database["public"]['Enums']["publish_status"],"title": string,"updated_at": string,"width": number | null
                  }
                  ComputedFields: never
                  Insert: {
                    "album": string,"created_at"?: string,"credit"?: string | null,"height"?: number | null,"id"?: string,"image_alt": string,"image_path": string,"rights_confirmed"?: boolean,"sort_order"?: number,"source_url"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"title": string,"updated_at"?: string,"width"?: number | null
                  }
                  Update: {
                    "album"?: string,"created_at"?: string,"credit"?: string | null,"height"?: number | null,"id"?: string,"image_alt"?: string,"image_path"?: string,"rights_confirmed"?: boolean,"sort_order"?: number,"source_url"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"title"?: string,"updated_at"?: string,"width"?: number | null
                  }
                  Relationships: [
                    
                  ]
                },"profiles": {
                  Row: {
                    "created_at": string,"department_id": string | null,"email": string,"full_name": string,"id": string,"is_active": boolean,"last_sign_in_at": string | null,"must_change_password": boolean,"role": Database["public"]['Enums']["app_role"],"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"department_id"?: string | null,"email": string,"full_name": string,"id": string,"is_active"?: boolean,"last_sign_in_at"?: string | null,"must_change_password"?: boolean,"role": Database["public"]['Enums']["app_role"],"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"department_id"?: string | null,"email"?: string,"full_name"?: string,"id"?: string,"is_active"?: boolean,"last_sign_in_at"?: string | null,"must_change_password"?: boolean,"role"?: Database["public"]['Enums']["app_role"],"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "profiles_department_id_fkey"
      columns: ["department_id"]
isOneToOne: false
      referencedRelation: "departments"
      referencedColumns: ["id"]
    }
                  ]
                },"projects": {
                  Row: {
                    "budget_rand": number | null,"created_at": string,"ends_on": string | null,"financial_year": string | null,"id": string,"is_demo": boolean,"location": string | null,"progress": string,"sector": string,"slug": string,"sort_order": number,"source_url": string | null,"starts_on": string | null,"status": Database["public"]['Enums']["publish_status"],"summary": string,"title": string,"updated_at": string,"ward_number": number | null
                  }
                  ComputedFields: never
                  Insert: {
                    "budget_rand"?: number | null,"created_at"?: string,"ends_on"?: string | null,"financial_year"?: string | null,"id"?: string,"is_demo"?: boolean,"location"?: string | null,"progress"?: string,"sector": string,"slug": string,"sort_order"?: number,"source_url"?: string | null,"starts_on"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"summary"?: string,"title": string,"updated_at"?: string,"ward_number"?: number | null
                  }
                  Update: {
                    "budget_rand"?: number | null,"created_at"?: string,"ends_on"?: string | null,"financial_year"?: string | null,"id"?: string,"is_demo"?: boolean,"location"?: string | null,"progress"?: string,"sector"?: string,"slug"?: string,"sort_order"?: number,"source_url"?: string | null,"starts_on"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"summary"?: string,"title"?: string,"updated_at"?: string,"ward_number"?: number | null
                  }
                  Relationships: [
                    
                  ]
                },"role_permissions": {
                  Row: {
                    "can_write": boolean,"module": string,"role": Database["public"]['Enums']["app_role"]
                  }
                  ComputedFields: never
                  Insert: {
                    "can_write"?: boolean,"module": string,"role": Database["public"]['Enums']["app_role"]
                  }
                  Update: {
                    "can_write"?: boolean,"module"?: string,"role"?: Database["public"]['Enums']["app_role"]
                  }
                  Relationships: [
                    
                  ]
                },"service_alerts": {
                  Row: {
                    "affected_areas": string | null,"created_at": string,"created_by": string | null,"ends_at": string | null,"id": string,"is_demo": boolean,"message": string,"service": string,"severity": Database["public"]['Enums']["alert_severity"],"source_url": string | null,"starts_at": string,"status": Database["public"]['Enums']["publish_status"],"title": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "affected_areas"?: string | null,"created_at"?: string,"created_by"?: string | null,"ends_at"?: string | null,"id"?: string,"is_demo"?: boolean,"message": string,"service": string,"severity"?: Database["public"]['Enums']["alert_severity"],"source_url"?: string | null,"starts_at"?: string,"status"?: Database["public"]['Enums']["publish_status"],"title": string,"updated_at"?: string
                  }
                  Update: {
                    "affected_areas"?: string | null,"created_at"?: string,"created_by"?: string | null,"ends_at"?: string | null,"id"?: string,"is_demo"?: boolean,"message"?: string,"service"?: string,"severity"?: Database["public"]['Enums']["alert_severity"],"source_url"?: string | null,"starts_at"?: string,"status"?: Database["public"]['Enums']["publish_status"],"title"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "service_alerts_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"services": {
                  Row: {
                    "body": string,"contacts": NonNullable<Json>,"created_at": string,"department_id": string | null,"icon": string,"id": string,"image_alt": string | null,"image_path": string | null,"intro": string,"links": NonNullable<Json>,"name": string,"report_category": Database["public"]['Enums']["complaint_category"] | null,"service_group": string,"slug": string,"sort_order": number,"source_url": string | null,"status": Database["public"]['Enums']["publish_status"],"summary": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "body"?: string,"contacts"?: NonNullable<Json>,"created_at"?: string,"department_id"?: string | null,"icon"?: string,"id"?: string,"image_alt"?: string | null,"image_path"?: string | null,"intro"?: string,"links"?: NonNullable<Json>,"name": string,"report_category"?: Database["public"]['Enums']["complaint_category"] | null,"service_group"?: string,"slug": string,"sort_order"?: number,"source_url"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"summary": string,"updated_at"?: string
                  }
                  Update: {
                    "body"?: string,"contacts"?: NonNullable<Json>,"created_at"?: string,"department_id"?: string | null,"icon"?: string,"id"?: string,"image_alt"?: string | null,"image_path"?: string | null,"intro"?: string,"links"?: NonNullable<Json>,"name"?: string,"report_category"?: Database["public"]['Enums']["complaint_category"] | null,"service_group"?: string,"slug"?: string,"sort_order"?: number,"source_url"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"summary"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "services_department_id_fkey"
      columns: ["department_id"]
isOneToOne: false
      referencedRelation: "departments"
      referencedColumns: ["id"]
    }
                  ]
                },"site_settings": {
                  Row: {
                    "help": string | null,"key": string,"label": string,"setting_group": string,"sort_order": number,"updated_at": string,"value": string
                  }
                  ComputedFields: never
                  Insert: {
                    "help"?: string | null,"key": string,"label": string,"setting_group"?: string,"sort_order"?: number,"updated_at"?: string,"value"?: string
                  }
                  Update: {
                    "help"?: string | null,"key"?: string,"label"?: string,"setting_group"?: string,"sort_order"?: number,"updated_at"?: string,"value"?: string
                  }
                  Relationships: [
                    
                  ]
                },"statistics": {
                  Row: {
                    "amount": number | null,"created_at": string,"id": string,"label": string,"needs_confirmation": boolean,"note": string | null,"sort_order": number,"source": string | null,"status": Database["public"]['Enums']["publish_status"],"topic": string,"updated_at": string,"value": string
                  }
                  ComputedFields: never
                  Insert: {
                    "amount"?: number | null,"created_at"?: string,"id"?: string,"label": string,"needs_confirmation"?: boolean,"note"?: string | null,"sort_order"?: number,"source"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"topic": string,"updated_at"?: string,"value": string
                  }
                  Update: {
                    "amount"?: number | null,"created_at"?: string,"id"?: string,"label"?: string,"needs_confirmation"?: boolean,"note"?: string | null,"sort_order"?: number,"source"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"topic"?: string,"updated_at"?: string,"value"?: string
                  }
                  Relationships: [
                    
                  ]
                },"tenders": {
                  Row: {
                    "briefing_at": string | null,"briefing_compulsory": boolean,"briefing_venue": string | null,"category": string,"cidb_grade": string | null,"closing_at": string,"contact_scm": string | null,"contact_technical": string | null,"contract_period": string | null,"created_at": string,"created_by": string | null,"department_id": string | null,"description": string,"id": string,"is_demo": boolean,"published_on": string,"reference": string,"source_url": string | null,"status": Database["public"]['Enums']["publish_status"],"submission_details": string,"tender_status": Database["public"]['Enums']["tender_status"],"title": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "briefing_at"?: string | null,"briefing_compulsory"?: boolean,"briefing_venue"?: string | null,"category"?: string,"cidb_grade"?: string | null,"closing_at": string,"contact_scm"?: string | null,"contact_technical"?: string | null,"contract_period"?: string | null,"created_at"?: string,"created_by"?: string | null,"department_id"?: string | null,"description"?: string,"id"?: string,"is_demo"?: boolean,"published_on"?: string,"reference": string,"source_url"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"submission_details"?: string,"tender_status"?: Database["public"]['Enums']["tender_status"],"title": string,"updated_at"?: string
                  }
                  Update: {
                    "briefing_at"?: string | null,"briefing_compulsory"?: boolean,"briefing_venue"?: string | null,"category"?: string,"cidb_grade"?: string | null,"closing_at"?: string,"contact_scm"?: string | null,"contact_technical"?: string | null,"contract_period"?: string | null,"created_at"?: string,"created_by"?: string | null,"department_id"?: string | null,"description"?: string,"id"?: string,"is_demo"?: boolean,"published_on"?: string,"reference"?: string,"source_url"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"submission_details"?: string,"tender_status"?: Database["public"]['Enums']["tender_status"],"title"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "tenders_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "tenders_department_id_fkey"
      columns: ["department_id"]
isOneToOne: false
      referencedRelation: "departments"
      referencedColumns: ["id"]
    }
                  ]
                },"tourism_listings": {
                  Row: {
                    "created_at": string,"description": string,"email": string | null,"id": string,"kind": string,"location": string | null,"name": string,"needs_confirmation": boolean,"phone": string | null,"sort_order": number,"source_url": string | null,"status": Database["public"]['Enums']["publish_status"],"updated_at": string,"website": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"description"?: string,"email"?: string | null,"id"?: string,"kind": string,"location"?: string | null,"name": string,"needs_confirmation"?: boolean,"phone"?: string | null,"sort_order"?: number,"source_url"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"updated_at"?: string,"website"?: string | null
                  }
                  Update: {
                    "created_at"?: string,"description"?: string,"email"?: string | null,"id"?: string,"kind"?: string,"location"?: string | null,"name"?: string,"needs_confirmation"?: boolean,"phone"?: string | null,"sort_order"?: number,"source_url"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"updated_at"?: string,"website"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"translations": {
                  Row: {
                    "approved_by": string | null,"id": string,"locale": string,"source": string,"source_hash": string,"text": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "approved_by"?: string | null,"id"?: string,"locale": string,"source": string,"source_hash"?: never,"text": string,"updated_at"?: string
                  }
                  Update: {
                    "approved_by"?: string | null,"id"?: string,"locale"?: string,"source"?: string,"source_hash"?: never,"text"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "translations_approved_by_fkey"
      columns: ["approved_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"vacancies": {
                  Row: {
                    "closing_at": string,"created_at": string,"created_by": string | null,"department_id": string | null,"description": string,"employment_type": string,"enquiries": string | null,"how_to_apply": string,"id": string,"is_demo": boolean,"location": string | null,"positions": number,"public_salary": string | null,"published_on": string,"qualifications": (string)[],"reference": string,"requirements": (string)[],"responsibilities": (string)[],"salary_authorised": boolean,"salary_text": string | null,"slug": string,"source_url": string | null,"status": Database["public"]['Enums']["publish_status"],"title": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "closing_at": string,"created_at"?: string,"created_by"?: string | null,"department_id"?: string | null,"description"?: string,"employment_type"?: string,"enquiries"?: string | null,"how_to_apply"?: string,"id"?: string,"is_demo"?: boolean,"location"?: string | null,"positions"?: number,"public_salary"?: never,"published_on"?: string,"qualifications"?: (string)[],"reference": string,"requirements"?: (string)[],"responsibilities"?: (string)[],"salary_authorised"?: boolean,"salary_text"?: string | null,"slug": string,"source_url"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"title": string,"updated_at"?: string
                  }
                  Update: {
                    "closing_at"?: string,"created_at"?: string,"created_by"?: string | null,"department_id"?: string | null,"description"?: string,"employment_type"?: string,"enquiries"?: string | null,"how_to_apply"?: string,"id"?: string,"is_demo"?: boolean,"location"?: string | null,"positions"?: number,"public_salary"?: never,"published_on"?: string,"qualifications"?: (string)[],"reference"?: string,"requirements"?: (string)[],"responsibilities"?: (string)[],"salary_authorised"?: boolean,"salary_text"?: string | null,"slug"?: string,"source_url"?: string | null,"status"?: Database["public"]['Enums']["publish_status"],"title"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "vacancies_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "vacancies_department_id_fkey"
      columns: ["department_id"]
isOneToOne: false
      referencedRelation: "departments"
      referencedColumns: ["id"]
    }
                  ]
                },"wards": {
                  Row: {
                    "areas": string | null,"id": string,"number": number
                  }
                  ComputedFields: never
                  Insert: {
                    "areas"?: string | null,"id"?: string,"number": number
                  }
                  Update: {
                    "areas"?: string | null,"id"?: string,"number"?: number
                  }
                  Relationships: [
                    
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "add_document_version":
{ Args: { "p_change_note": string,"p_document_id": string,"p_file_path": string,"p_mime_type": string,"p_size_bytes": number }; Returns: number
                           },
"complaint_report":
{ Args: { "p_from": string,"p_to": string }; Returns: Json
                           },
"document_counts":
{ Args: Record<PropertyKey, never>; Returns: {
              "category": Database["public"]['Enums']["document_category"],"total": number,"year": number
            }[]
                           },
"hit_rate_limit":
{ Args: { "p_bucket": string,"p_limit": number,"p_window_seconds": number }; Returns: boolean
                           },
"log_event":
{ Args: { "p_action": string,"p_actor": string,"p_entity": string,"p_entity_id": string,"p_summary": string }; Returns: undefined
                           },
"restore_document_version":
{ Args: { "p_version_id": string }; Returns: undefined
                           },
"search_site":
{ Args: { "p_limit"?: number,"p_query": string }; Returns: {
              "dated": string,"href": string,"kind": string,"rank": number,"summary": string,"title": string
            }[]
                           },
"submit_complaint":
{ Args: { "p": Json }; Returns: string
                           },
"track_complaint":
{ Args: { "p_contact": string,"p_reference": string }; Returns: Json
                           },
"update_complaint":
{ Args: { "p_assigned_to": string,"p_department_id": string,"p_id": string,"p_priority": Database["public"]['Enums']["complaint_priority"],"p_public_message": string,"p_resolution": string,"p_status": Database["public"]['Enums']["complaint_status"] }; Returns: undefined
                           }
          }
          Enums: {
            "alert_severity": "information"|"planned"|"disruption"|"emergency","app_role": "super_admin"|"municipal_manager"|"communications_officer"|"hr_officer"|"scm_officer"|"department_manager"|"customer_care_agent","complaint_category": "water"|"electricity"|"roads"|"waste"|"sewerage"|"streetlights"|"illegal_dumping"|"municipal_property"|"other","complaint_priority": "low"|"normal"|"high"|"urgent","complaint_status": "submitted"|"received"|"assigned"|"in_progress"|"resolved"|"closed","document_category": "annual_report"|"budget"|"adjustment_budget"|"idp"|"sdbip"|"policy"|"by_law"|"council_document"|"public_notice"|"performance_report"|"procurement"|"strategic_plan"|"financial_report"|"sector_plan"|"performance_agreement"|"valuation_roll"|"map"|"form"|"publication"|"recruitment"|"tender_advert"|"quotation"|"opening_register"|"bid_award","publish_status": "draft"|"published"|"archived","tender_status": "open"|"closed"|"under_evaluation"|"awarded"|"cancelled"
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R
    }
    ? R
    : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "graphql_public": {
          Enums: {
            
          }
        },"public": {
          Enums: {
            "alert_severity": ["information", "planned", "disruption", "emergency"],"app_role": ["super_admin", "municipal_manager", "communications_officer", "hr_officer", "scm_officer", "department_manager", "customer_care_agent"],"complaint_category": ["water", "electricity", "roads", "waste", "sewerage", "streetlights", "illegal_dumping", "municipal_property", "other"],"complaint_priority": ["low", "normal", "high", "urgent"],"complaint_status": ["submitted", "received", "assigned", "in_progress", "resolved", "closed"],"document_category": ["annual_report", "budget", "adjustment_budget", "idp", "sdbip", "policy", "by_law", "council_document", "public_notice", "performance_report", "procurement", "strategic_plan", "financial_report", "sector_plan", "performance_agreement", "valuation_roll", "map", "form", "publication", "recruitment", "tender_advert", "quotation", "opening_register", "bid_award"],"publish_status": ["draft", "published", "archived"],"tender_status": ["open", "closed", "under_evaluation", "awarded", "cancelled"]
          }
        }
} as const
