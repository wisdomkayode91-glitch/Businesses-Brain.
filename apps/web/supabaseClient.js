// Paste your real values from: Supabase Dashboard → Project Settings → API
const SUPABASE_URL = "https://qrsdwopokhqnjuskutoq.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_cwPnwoPH1GWNkMUzrXxJ9g_0Kexbr9e";

let supabaseClient;
try {
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      // Using sessionStorage instead of the default localStorage means the
      // login session only survives while this browser tab/app stays open.
      // Closing the tab or the app fully clears it — the next visit always
      // asks for email and password again, even if you forgot to log out.
      storage: window.sessionStorage,
      persistSession: true,
      autoRefreshToken: true
    }
  });
} catch (err) {
  console.warn('Supabase not connected yet — check your URL and key are correct.');
}
