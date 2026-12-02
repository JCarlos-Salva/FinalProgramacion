/* clock.js — Todo el cálculo de horas. Usa Intl.DateTimeFormat con la zona horaria IANA,
   así el horario de verano se resuelve solo (sin sumar horas a mano). */
const Clock = {
  // Devuelve año, mes, día, hora, minuto y segundo de una zona horaria.
  parts(tz, date = new Date()) {
    const f = new Intl.DateTimeFormat('en-CA', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const o = {};
    f.formatToParts(date).forEach(p => { o[p.type] = p.value; });
    return { y: +o.year, mo: +o.month, d: +o.day, h: +o.hour % 24, mi: +o.minute, s: +o.second };
  },

  // Hora como texto "HH:MM:SS" + sufijo AM/PM (para dibujarla con X). Respeta 12/24 h.
  hms(tz, h12, withSeconds = true, date = new Date()) {
    const p = this.parts(tz, date), two = n => String(n).padStart(2, '0');
    let h = p.h, suffix = '';
    if (h12) { suffix = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; }
    return { text: two(h) + ':' + two(p.mi) + (withSeconds ? ':' + two(p.s) : ''), suffix };
  },

  time(tz, h12, withSeconds = true, date = new Date()) {
    return new Intl.DateTimeFormat('es', { timeZone: tz, hour: '2-digit', minute: '2-digit', second: withSeconds ? '2-digit' : undefined, hour12: h12 }).format(date);
  },

  date(tz, style = 'full', date = new Date()) {
    const opts = style === 'full'
      ? { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }
      : { weekday: 'short', day: 'numeric', month: 'short' };
    return new Intl.DateTimeFormat('es', { timeZone: tz, ...opts }).format(date);
  },

  // Desfase de la zona respecto a UTC, en minutos (incluye horario de verano).
  offsetMin(tz, date = new Date()) {
    const p = this.parts(tz, date);
    const asUtc = Date.UTC(p.y, p.mo - 1, p.d, p.h, p.mi, p.s);
    return Math.round((asUtc - Math.floor(date.getTime() / 1000) * 1000) / 60000);
  },

  utcLabel(tz, date = new Date()) {
    const m = this.offsetMin(tz, date), sign = m < 0 ? '−' : '+', a = Math.abs(m);
    const mm = a % 60 ? ':' + String(a % 60).padStart(2, '0') : '';
    return `UTC${sign}${Math.floor(a / 60)}${mm}`;
  },

  // Diferencia con Lima, por ejemplo "+14 h" o "−2 h".
  diffLabel(tz, date = new Date()) {
    const d = (this.offsetMin(tz, date) - this.offsetMin('America/Lima', date)) / 60;
    if (d === 0) return 'Misma hora que Lima';
    return `${d > 0 ? '+' : '−'}${Math.abs(d)} h vs Lima`;
  },

  // Fase del día según la hora local.
  phase(tz, date = new Date()) {
    const h = this.parts(tz, date).h;
    if (h >= 5 && h < 8)   return { name: 'Amanecer',  icon: '🌅', day: true };
    if (h >= 8 && h < 17)  return { name: 'Día',       icon: '☀️', day: true };
    if (h >= 17 && h < 20) return { name: 'Atardecer', icon: '🌇', day: true };
    return { name: 'Noche', icon: '🌙', day: false };
  },

  // Instante en que en la zona tz son las HH:MM de hoy (sirve para cualquier ciudad).
  instant(tz, hhmm) {
    const [h, m] = hhmm.split(':').map(Number), p = this.parts(tz);
    return new Date(Date.UTC(p.y, p.mo - 1, p.d, h, m) - this.offsetMin(tz) * 60000);
  },

  // Instante exacto en que en Lima son las HH:MM de hoy (Lima no tiene horario de verano).
  limaInstant(hhmm) {
    const [h, m] = hhmm.split(':').map(Number);
    const p = this.parts('America/Lima');
    return new Date(Date.UTC(p.y, p.mo - 1, p.d, h, m) - this.offsetMin('America/Lima') * 60000);
  },

  // Diferencia en días del calendario entre una zona y Lima en un mismo instante (-1, 0, +1).
  dayShift(tz, date) {
    const a = this.parts(tz, date), b = this.parts('America/Lima', date);
    return Math.round((Date.UTC(a.y, a.mo - 1, a.d) - Date.UTC(b.y, b.mo - 1, b.d)) / 864e5);
  }
};
