const SUPABASE_URL = "https://xczfrbsbtmgujtzkxock.supabase.co";
const SUPABASE_KEY = "sb_publishable_DNj6mpkgbUJUpyR_acRKlg_9sE-JGFk";
const EMAIL = "wisdomkayode91@gmail.com";
const WHATSAPP_USERNAME = "wisdomkayode91";
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const fileUrl = path => db.storage.from("portfolio").getPublicUrl(path).data.publicUrl;
