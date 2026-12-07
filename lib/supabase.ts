// Accesso server-side al progetto Supabase del sito (stl-sito). Mai importare da componenti client.
export const supabaseUrl = () => process.env.SUPABASE_URL?.replace(/\/$/, "");
export const supabaseKey = () => process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
// Chiavi nuove (sb_secret_…) solo nell'header apikey; le vecchie chiavi JWT anche come Bearer.
export const authHeaders = (key: string): Record<string, string> =>
  key.startsWith("eyJ") ? { apikey: key, Authorization: `Bearer ${key}` } : { apikey: key };
