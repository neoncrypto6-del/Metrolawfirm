import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://gzhpmdyggqlsnrbippgl.supabase.co';
const SUPABASE_ANON_KEY =
'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd6aHBtZHlnZ3Fsc25yYmlwcGdsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk4ODcwODAsImV4cCI6MjA4NTQ2MzA4MH0.kAT9VfecJe3aX-h7bqTiF6CDLgARCsCW1kkVrrxGr0M';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

/* 
SUPABASE SQL SCHEMA REQUIRED FOR THIS PROJECT:

CREATE TABLE teams (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  title TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  photo_url TEXT,
  bio TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE contact_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
*/
