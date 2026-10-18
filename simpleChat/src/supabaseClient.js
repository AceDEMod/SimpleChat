import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://zcvlebcxqbtuioaszgcm.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpjdmxlYmN4cWJ0dWlvYXN6Z2NtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTIzNDE2MjksImV4cCI6MjEwNzkxNzYyOX0.w87bNQgA9piVTBJ5jFF7_NPQkx3N7PlBVZOhur0L7rM'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)