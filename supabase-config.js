
/* ==========================================
   CECyTO VIAL - CONEXIÓN CON SUPABASE
========================================== */

(() => {

  // Dirección del proyecto Supabase
  const SUPABASE_URL = "https://qqeprsvnwfamqtpfcwve.supabase.co";

  // Clave pública del proyecto
  const SUPABASE_KEY = "sb_publishable_DRhNPYGfthsPYCOAYS8RVw_uHUsCYTN";

  // Comprobar que Supabase esté cargado
  if (!window.supabase || !window.supabase.createClient) {
    console.error("Error: no se pudo cargar Supabase.");
    return;
  }

  // Crear conexión
  window.cecytoSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );

  console.log("CECyTO Vial: conexión con Supabase preparada correctamente.");

})();
