import {createClient} from "@supabase/supabase-js"

const SUPABASE_URL="https://hcqgjfntfgdbrxakiyxx.supabase.co"
const SUPABASE_KEY="sb_publishable_fpAzhZCwM6EBPwdGGnZOvw_7utv_9wp"

export const supabase=createClient (SUPABASE_URL, SUPABASE_KEY ) 