import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://hbpblvfzrypmwopflfug.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjkxMDI3YTQ3LTdlZWItNDdkZC05M2IzLThhMTUzMmI4MzY2ZSJ9.eyJwcm9qZWN0SWQiOiJoYnBibHZmenJ5cG13b3BmbGZ1ZyIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzY0ODQ1OTUyLCJleHAiOjIwODAyMDU5NTIsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.JqqOxv8QlTfzMkAHaGDMoinf7bv-QA4SE8ZDXnBy8s8';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };