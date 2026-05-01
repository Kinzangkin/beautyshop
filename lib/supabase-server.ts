import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error("Missing Supabase Service Role environment variables");
}

// Server client (service role key) — untuk server actions & admin ops
// TIDAK BOLEH DIAKSES DARI BROWSER/CLIENT COMPONENT
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    persistSession: false, // Karena ini server-side admin client
  }
});
