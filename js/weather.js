/* weather.js — Clima actual y hora de amanecer/atardecer de cada ciudad (API gratuita Open-Meteo, sin clave).
   Si no hay internet, simplemente no se muestran esos datos. */
const Weather = {
  cache: {},

  // Código de clima de Open-Meteo -> [emoji, descripción]
  describe(code) {
    if (code === 0) return ['☀️', 'Despejado'];
    if (code <= 2) return ['🌤️', 'Poco nublado'];
    if (code === 3) return ['☁️', 'Nublado'];
    if (code <= 48) return ['🌫️', 'Niebla'];
    if (code <= 57) return ['🌦️', 'Llovizna'];
    if (code <= 67) return ['🌧️', 'Lluvia'];
    if (code <= 77) return ['🌨️', 'Nieve'];
    if (code <= 82) return ['🌦️', 'Chubascos'];
    if (code <= 86) return ['🌨️', 'Nevada'];
    if (code >= 95) return ['⛈️', 'Tormenta'];
    return ['🌡️', 'Variable'];
  },

  async load(city) {
    const hit = this.cache[city.id];
    if (hit && Date.now() - hit.t < 600000) return hit.data;          // se reutiliza 10 minutos
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lng}` +
      '&current=temperature_2m,weather_code&daily=sunrise,sunset&timezone=auto&forecast_days=1';
    const res = await fetch(url);
    if (!res.ok) throw new Error('Sin respuesta del clima');
    const j = await res.json();
    const data = {
      temp: Math.round(j.current.temperature_2m), code: j.current.weather_code,
      sunrise: j.daily.sunrise[0].slice(11, 16), sunset: j.daily.sunset[0].slice(11, 16)
    };
    this.cache[city.id] = { t: Date.now(), data };
    return data;
  },

  async show(city) {
    const w = $('#h-weather'), s = $('#h-sun');
    w.hidden = true; s.hidden = true;
    try {
      const d = await this.load(city);
      if (state.cityId !== city.id) return;                           // el usuario ya cambió de ciudad
      const [icon, text] = this.describe(d.code);
      w.textContent = `${icon} ${d.temp}°C · ${text}`;
      s.textContent = `🌅 ${d.sunrise} · 🌇 ${d.sunset}`;
      w.hidden = false; s.hidden = false;
    } catch (e) { /* sin internet: no se muestra */ }
  }
};
