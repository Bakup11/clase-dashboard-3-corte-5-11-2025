import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://qnksiijogycybzhgdgna.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFua3NpaWpvZ3ljeWJ6aGdkZ25hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIzODIwNDMsImV4cCI6MjA3Nzk1ODA0M30.zEgWG45Yrf9FDHFZC6zRJxXYhVlP51Pa44DtgEXqWhA';
export const supabase = createClient(supabaseUrl, supabaseKey);