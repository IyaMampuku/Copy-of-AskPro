import type { User as SupabaseUser } from '@supabase/supabase-js';

// The Supabase user object is complex, this interface simplifies it for our app's needs.
export type User = SupabaseUser;

export interface UserProfile {
  id: string; // Corresponds to auth.users.id
  display_name: string;
  email: string;
  photo_url: string;
  bio?: string;
  reputation: number; // Added for reputation system
  role: string; // Added for verified users ('user', 'verified_engineer')
}

export interface Question {
  id: string;
  title: string;
  description: string;
  category: string;
  author_id: string;
  created_at: string; // ISO 8601 string
  image_url?: string;
  answers: { count: number }[];
  // Joined data from 'profiles' table
  profiles: {
    display_name: string;
    role: string; // Added role
  } | null;
}

export interface Answer {
  id: string;
  question_id: string;
  content: string;
  author_id: string;
  created_at: string; // ISO 8601 string
  image_url?: string;
  // Joined data from 'profiles' table
  profiles: {
    display_name: string;
    role: string; // Added role
  } | null;
  // Live count of hearts for this answer
  answer_hearts: {
      count: number;
  }[];
}

// Type for the "My Answers" list on the Account page
export interface UserAnswer extends Answer {
  questions: {
    id: string;
    title: string;
  } | null;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
}