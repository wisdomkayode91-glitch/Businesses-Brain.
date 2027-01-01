const SUPABASE_URL = "PASTE-YOUR-PROJECT-URL";
const SUPABASE_KEY = "PASTE-YOUR-PUBLISHABLE-OR-ANON-KEY";
const EMAIL = "wisdomkayode91@gmail.com";
const WHATSAPP_USERNAME = "wisdomkayode91";
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const fileUrl = path => db.storage.from("portfolio").getPublicUrl(path).data.publicUrl;
