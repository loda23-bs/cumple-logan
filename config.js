// ============================================================
//  CONFIGURACIÓN DE LA INVITACIÓN — cambia solo esto
// ============================================================
window.INVITACION = {
  festejado: "Logan David",
  titulo: "Mis 18 años",
  frase: "Gracias a Dios llego a mis 18 años, y me encantaría celebrarlo {contigo}.",

  // Fecha y hora del evento (hora de Ciudad de México, UTC-6)
  inicio: "2026-12-23T14:30:00-06:00",
  fin:    "2026-12-23T18:30:00-06:00",

  lugarNombre: "Mi casa",
  mapsUrl: "https://goo.gl/maps/J3KHE5CEbostUbF1A",

  // Tema de color: "ejecutivo" | "vision" | "ambicion"
  tema: "ejecutivo",

  // Música (dominio público): Bach, "Air" — U.S. Air Force Band, vía Wikimedia Commons
  musicaUrl: "musica.mp3",
  musicaAlterna: "https://upload.wikimedia.org/wikipedia/commons/e/ec/Air_-_Air_Force_Strings_-_United_States_Air_Force_Band.mp3",

  // Base de datos (Supabase). La clave publicable es segura en el navegador:
  // la tabla solo permite AGREGAR confirmaciones; leerlas exige el PIN.
  supabaseUrl: "https://zjqkllhnwaxeznskyvok.supabase.co",
  supabaseKey: "sb_publishable_qxicgEPIwS7hlVfJD7YbCQ_l2ulIa9R"
};

// Paletas (psicología del color)
window.TEMAS = {
  ejecutivo: { // negro + dorado: poder, logro, prestigio
    bg: "#0d0d0f", bg2: "#17161a", card: "rgba(255,255,255,.04)", line: "rgba(201,162,75,.28)",
    text: "#f3eee3", muted: "#a59f93", accent: "#c9a24b", accent2: "#e8cf8f", onAccent: "#141210"
  },
  vision: { // azul medianoche + oro: confianza, inteligencia, serenidad, fe
    bg: "#0a1630", bg2: "#10203f", card: "rgba(255,255,255,.05)", line: "rgba(214,184,110,.30)",
    text: "#eef2fa", muted: "#9eabc4", accent: "#d6b86e", accent2: "#f1dfa8", onAccent: "#0a1630"
  },
  ambicion: { // verde profundo + verde vivo + oro: crecimiento, energía, éxito
    bg: "#0b1f17", bg2: "#11291f", card: "rgba(255,255,255,.045)", line: "rgba(98,196,112,.30)",
    text: "#eef5ef", muted: "#9fb5a6", accent: "#5cc46e", accent2: "#d7bd72", onAccent: "#07150f"
  }
};

window.aplicarTema = function () {
  const q = new URLSearchParams(location.search).get("tema");
  const nombre = (q && TEMAS[q]) ? q : INVITACION.tema;
  const t = TEMAS[nombre] || TEMAS.ejecutivo;
  const r = document.documentElement.style;
  for (const k in t) r.setProperty("--" + k, t[k]);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t.bg);
  return nombre;
};
