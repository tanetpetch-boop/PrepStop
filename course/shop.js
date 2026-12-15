/* ===== PrepStop Course Shop — ตั้งค่าที่เดียว ===== */

// วาง URL ของ Web App (ลงท้ายด้วย /exec) ไว้ในเครื่องหมายคำพูดด้านล่าง
const API_URL = 'https://script.google.com/macros/s/AKfycbxD-NNWjR7nIiiXKQc3ZzR_LLt2jHSp5QyYmCFoGW7uzj1dwaZHddmt0vkBRMYQd-QAlw/exec';

/* ===== ฟังก์ชันที่ทุกหน้าใช้ร่วมกัน (ไม่ต้องแก้) ===== */

async function api(action, data) {
  if (API_URL.indexOf('PASTE_') === 0) throw new Error('ยังไม่ได้ใส่ API_URL ในไฟล์ shop.js');
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(Object.assign({ action: action }, data || {}))
  });
  const j = await res.json();
  if (!j.ok) throw new Error(j.error || 'เกิดข้อผิดพลาด');
  return j;
}

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function money(n) {
  n = Number(n) || 0;
  return n.toLocaleString('th-TH', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

function qs(k) { return new URLSearchParams(location.search).get(k); }

function ytEmbed(id) {
  return '<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(id) +
    '?rel=0&modestbranding=1" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>';
}

function store(k, v) {
  try {
    if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null');
    if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v));
  } catch (e) { return null; }
}

function showError(el, err) {
  el.innerHTML = '<div class="alert">⚠️ ' + esc(err.message || err) + '</div>';
}

function busy(btn, on, text) {
  if (on) { btn.dataset.t = btn.innerHTML; btn.innerHTML = text || 'กำลังดำเนินการ…'; btn.disabled = true; }
  else { btn.innerHTML = btn.dataset.t || btn.innerHTML; btn.disabled = false; }
}

/* แถบเมนูด้านบน (ภาษาอังกฤษตาม PrepStop) */
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('nav');
  if (!nav) return;
  const here = location.pathname.split('/').pop() || 'courses.html';
  const link = (href, label) => '<a href="' + href + '"' + (here === href ? ' class="on"' : '') + '>' + label + '</a>';
  nav.innerHTML = '<a class="brand" href="../index.html">Prep<b>Stop</b></a><div class="links">' +
    link('courses.html', 'Courses') + link('learn.html', 'My Course') + '</div>';
});
