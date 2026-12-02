/* sun.js — Posición real del Sol y línea que separa el día de la noche (terminador).
   Fórmulas astronómicas simplificadas (precisión de ~1°, de sobra para un mapa). */
const Sun = {
  rad: Math.PI / 180,

  // Devuelve la latitud (declinación) y la longitud donde el Sol está justo sobre la cabeza.
  position(date = new Date()) {
    const d = date.getTime() / 86400000 + 2440587.5 - 2451545.0;            // días desde el año 2000
    const L = (280.460 + 0.9856474 * d) % 360;                              // longitud media del Sol
    const g = ((357.528 + 0.9856003 * d) % 360) * this.rad;                 // anomalía media
    const lambda = (L + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * this.rad;
    const eps = (23.439 - 0.0000004 * d) * this.rad;                        // inclinación de la Tierra
    const dec = Math.asin(Math.sin(eps) * Math.sin(lambda));
    const ra = Math.atan2(Math.cos(eps) * Math.sin(lambda), Math.cos(lambda)) / this.rad;
    const gmst = (280.46061837 + 360.98564736629 * d) % 360;                // giro de la Tierra
    const lon = (((ra - gmst) + 540) % 360) - 180;
    return { lat: dec / this.rad, lon };
  },

  // Polígono [lat, lon] de la zona que está de noche ahora mismo.
  terminator(date = new Date()) {
    const s = this.position(date);
    const dec = s.lat * this.rad, safe = Math.abs(dec) < 1e-4 ? 1e-4 : dec;
    const points = [];
    for (let lon = -180; lon <= 180; lon += 2) {
      points.push([Math.atan(-Math.cos((lon - s.lon) * this.rad) / Math.tan(safe)) / this.rad, lon]);
    }
    const pole = s.lat >= 0 ? -90 : 90;        // la noche queda hacia el polo opuesto al Sol
    return [...points, [pole, 180], [pole, -180]];
  }
};
