const bands = [
  { name: "Exceptional Distinction", value: 100, class: "Distinction", colour: "bg-purple-700" },
  { name: "Very High Distinction", value: 98, class: "Distinction", colour: "bg-purple-700" },
  { name: "Very High Distinction", value: 95, class: "Distinction", colour: "bg-purple-700" },
  { name: "Very High Distinction", value: 92, class: "Distinction", colour: "bg-purple-700" },
  { name: "High Distinction", value: 88, class: "Distinction", colour: "bg-purple-700" },
  { name: "Mid Distinction", value: 85, class: "Distinction", colour: "bg-blue-600" },
  { name: "Mid Distinction", value: 82, class: "Distinction", colour: "bg-blue-600" },
  { name: "Distinction", value: 78, class: "Distinction", colour: "bg-blue-600" },
  { name: "Distinction", value: 75, class: "Distinction", colour: "bg-blue-600" },
  { name: "Distinction", value: 72, class: "Distinction", colour: "bg-blue-600" },

  { name: "High Merit", value: 68, class: "Merit", colour: "bg-green-800" },
  { name: "Mid Merit", value: 65, class: "Merit", colour: "bg-green-800" },
  { name: "Merit", value: 62, class: "Merit", colour: "bg-green-800" },

  { name: "High Pass", value: 58, class: "Pass", colour: "bg-yellow-600" },
  { name: "Mid+ Pass", value: 55, class: "Pass", colour: "bg-yellow-600" },
  { name: "Mid Pass", value: 52, class: "Pass", colour: "bg-yellow-600" },
  { name: "Low+ Pass", value: 48, class: "Pass", colour: "bg-amber-700" },
  { name: "Low Pass", value: 45, class: "Pass", colour: "bg-amber-700" },
  { name: "Pass", value: 42, class: "Pass", colour: "bg-amber-700" },
  { name: "Minimum Pass/Capped Mark", value: 40, displayValue: "40**", class: "Pass", colour: "bg-amber-700" },

  { name: "Marginal Fail", value: 35, displayValue: "35*", class: "Fail", colour: "bg-red-600" },
  { name: "Mid Fail", value: 30, displayValue: "30*", class: "Fail", colour: "bg-red-600" },
  { name: "Fail", value: 25, class: "Fail", colour: "bg-red-600" },
  { name: "Fail", value: 20, class: "Fail", colour: "bg-red-600" },
  { name: "Fail", value: 15, class: "Fail", colour: "bg-red-600" },
  { name: "Fail", value: 10, class: "Fail", colour: "bg-red-600" },

  { name: "Non-submission/Penalty/No Academic Merit", value: 0, class: "No credit", colour: "bg-red-900" }
];

const mscBands = [
  { name: "Exceptional Distinction", value: 100, class: "Distinction", colour: "bg-purple-700" },
  { name: "Very High Distinction", value: 98, class: "Distinction", colour: "bg-purple-700" },
  { name: "Very High Distinction", value: 95, class: "Distinction", colour: "bg-purple-700" },
  { name: "Very High Distinction", value: 92, class: "Distinction", colour: "bg-purple-700" },
  { name: "High Distinction", value: 88, class: "Distinction", colour: "bg-purple-700" },
  { name: "Mid Distinction", value: 85, class: "Distinction", colour: "bg-blue-600" },
  { name: "Mid Distinction", value: 82, class: "Distinction", colour: "bg-blue-600" },
  { name: "Distinction", value: 78, class: "Distinction", colour: "bg-blue-600" },
  { name: "Distinction", value: 75, class: "Distinction", colour: "bg-blue-600" },
  { name: "Distinction", value: 72, class: "Distinction", colour: "bg-blue-600" },

  { name: "High Merit", value: 68, class: "Merit", colour: "bg-green-800" },
  { name: "Mid Merit", value: 65, class: "Merit", colour: "bg-green-800" },
  { name: "Merit", value: 62, class: "Merit", colour: "bg-green-800" },

  { name: "High Pass", value: 58, class: "Pass", colour: "bg-yellow-600" },
  { name: "Mid Pass", value: 55, class: "Pass", colour: "bg-yellow-600" },
  { name: "Pass", value: 52, class: "Pass", colour: "bg-yellow-600" },
  { name: "(Minimum Pass/Capped Mark)", value: 50, displayValue: "50**", class: "Pass", colour: "bg-amber-700" },

  { name: "Marginal Fail", value: 48, class: "Fail", colour: "bg-red-600" },
  { name: "Mid+ Fail", value: 45, class: "Fail", colour: "bg-red-600" },
  { name: "Mid Fail", value: 42, class: "Fail", colour: "bg-red-600" },
  { name: "Fail", value: 40, displayValue: "40**", class: "Fail", colour: "bg-red-600" },
  { name: "Fail", value: 35, displayValue: "35*", class: "Fail", colour: "bg-red-600" },
  { name: "Fail", value: 30, displayValue: "30*", class: "Fail", colour: "bg-red-600" },
  { name: "Fail", value: 25, class: "Fail", colour: "bg-red-600" },
  { name: "Fail", value: 20, class: "Fail", colour: "bg-red-600" },
  { name: "Fail", value: 15, class: "Fail", colour: "bg-red-600" },
  { name: "Fail", value: 10, class: "Fail", colour: "bg-red-600" },

  { name: "Non-submission/Penalty/No Academic Merit", value: 0, class: "No credit", colour: "bg-red-900" }
];

function findBand(raw, bandUpwards = false, bandList = bands) {
  if (bandUpwards) {
    const upwards = bandList.filter(b => b.value >= raw);
    if (upwards.length > 0) {
      return upwards.reduce((lowest, current) =>
        current.value < lowest.value ? current : lowest
      );
    }
    return bandList.reduce((highest, current) =>
      current.value > highest.value ? current : highest
    );
  }
  return bandList.reduce((best, current) => {
    const d1 = Math.abs(raw - best.value);
    const d2 = Math.abs(raw - current.value);
    if (d2 < d1 || (d2 === d1 && current.value > best.value)) return current;
    return best;
  });
}

function getSelectedBandList() {
  const el = document.getElementById('levelSelect');
  return el && el.value === 'msc' ? mscBands : bands;
}

function setCookie(name, value, days = 365) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

function getCookie(name) {
  const prefix = `${encodeURIComponent(name)}=`;
  const parts = document.cookie ? document.cookie.split('; ') : [];
  for (const part of parts) {
    if (part.startsWith(prefix)) {
      return decodeURIComponent(part.slice(prefix.length));
    }
  }
  return null;
}

function isBandUpwardsEnabled() {
  const el = document.getElementById('bandMode');
  if (el) return el.value === 'upwards';
  return getCookie('bandMode') === 'upwards';
}

function initBandModeSelect(onChangeCallback) {
  const el = document.getElementById('bandMode');
  if (!el) return;
  const saved = getCookie('bandMode');
  if (saved === 'upwards' || saved === 'closest') {
    el.value = saved;
  }
  el.addEventListener('change', () => {
    setCookie('bandMode', el.value, 365);
    if (typeof onChangeCallback === 'function') onChangeCallback(el.value === 'upwards');
  });
}
