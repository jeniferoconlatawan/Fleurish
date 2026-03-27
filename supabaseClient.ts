import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://lgidnmatsmmebohpibez.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxnaWRubWF0c21tZWJvaHBpYmV6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ2MTY3MzIsImV4cCI6MjA5MDE5MjczMn0.n9fHvcswbCORorLpL4OOL2_G2pZoRoCLx6zlZ0Omlkk'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);