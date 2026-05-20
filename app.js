/* ============================================
   FANROC MINI — SCORING SYSTEM LOGIC
   With Animated Logo Background (Thanh Hóa)
   app.js
============================================ */

// ===================== LOGO & BACKGROUND ANIMATION =====================
(function initLogoAnimation() {
  const canvas = document.getElementById('logoCanvas');
  const ctx = canvas.getContext('2d');

  const LOGO_TEXT = "THANH HÓA";
  const LOGO_SUBTEXT = "Steel mindset — unlimited creativity";

  // Theme: Cyberpunk
  const primaryColor = '#00f0ff';
  const secondaryColor = '#ff0055';

  let textDecryptProgress = 0;
  let scaleFactor = 0;
  let angleOffset = 0;

  let circuitLines = [];
  let pulses = [];
  let shockwaves = [];

  const speedMultiplier = 1;
  const globalGlow = 15;

  function createImpactRing(x, y) {
    shockwaves.push({ x: x, y: y, radius: 10, maxRadius: 180, speed: 4, alpha: 1, color: primaryColor });
  }

  function generateCircuits(centerX, centerY) {
    circuitLines = []; pulses = [];
    const count = 16;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const startDist = 180 + Math.random() * 120;
      const midDist = 120 + Math.random() * 30;
      const endDist = 70;
      const startX = centerX + Math.cos(angle) * startDist; const startY = centerY + Math.sin(angle) * startDist;
      const midX = centerX + Math.cos(angle + (Math.random() > 0.5 ? 0.2 : -0.2)) * midDist; const midY = centerY + Math.sin(angle + (Math.random() > 0.5 ? 0.2 : -0.2)) * midDist;
      const endX = centerX + Math.cos(angle) * endDist; const endY = centerY + Math.sin(angle) * endDist;
      circuitLines.push({ pts: [{ x: startX, y: startY }, { x: midX, y: midY }, { x: endX, y: endY }], alpha: Math.random() * 0.4 + 0.1 });
      pulses.push({ lineIndex: i, segment: 0, t: Math.random(), speed: 0.01 + Math.random() * 0.015, size: Math.random() * 2 + 1.5 });
    }
  }

  function drawCircuits(ctx) {
    ctx.save(); ctx.lineWidth = 1; ctx.shadowBlur = 0;
    circuitLines.forEach(line => {
      ctx.strokeStyle = primaryColor; ctx.globalAlpha = line.alpha;
      ctx.beginPath(); ctx.moveTo(line.pts[0].x, line.pts[0].y); ctx.lineTo(line.pts[1].x, line.pts[1].y); ctx.lineTo(line.pts[2].x, line.pts[2].y); ctx.stroke();
      ctx.fillStyle = primaryColor; ctx.beginPath(); ctx.arc(line.pts[0].x, line.pts[0].y, 2, 0, Math.PI * 2); ctx.fill();
    });
    pulses.forEach(p => {
      p.t += p.speed * speedMultiplier;
      if (p.t >= 1) { p.t = 0; p.segment++; if (p.segment >= 2) { p.segment = 0; p.speed = 0.01 + Math.random() * 0.015; } }
      const line = circuitLines[p.lineIndex]; if (!line || !line.pts[p.segment] || !line.pts[p.segment + 1]) return;
      const p1 = line.pts[p.segment], p2 = line.pts[p.segment + 1];
      const curX = p1.x + (p2.x - p1.x) * p.t, curY = p1.y + (p2.y - p1.y) * p.t;
      ctx.fillStyle = primaryColor; ctx.globalAlpha = 0.9; ctx.shadowBlur = 10; ctx.shadowColor = primaryColor;
      ctx.beginPath(); ctx.arc(curX, curY, p.size, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }

  function drawTechArch(ctx, x, bottomY, width, height) {
    ctx.beginPath(); ctx.moveTo(x - width / 2, bottomY); ctx.lineTo(x - width / 2, bottomY - height + width / 2);
    ctx.lineTo(x - width / 4, bottomY - height); ctx.lineTo(x + width / 4, bottomY - height);
    ctx.lineTo(x + width / 2, bottomY - height + width / 2); ctx.lineTo(x + width / 2, bottomY); ctx.stroke();
  }

  function decryptText(originalText, progress) {
    if (progress >= 1) return originalText;
    const chars = "A@#$01%^&*?_ZYXWVUTSRQPONMLKJIHGFEDCBA"; let result = "";
    const revealLength = Math.floor(originalText.length * progress);
    for (let i = 0; i < originalText.length; i++) {
      if (i < revealLength) result += originalText[i];
      else if (i === revealLength) result += chars[Math.floor(Math.random() * chars.length)];
      else result += " ";
    }
    return result;
  }

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
  }
  window.addEventListener('resize', resizeCanvas);
  setTimeout(resizeCanvas, 50);

  // Gắn sự kiện click tạo sóng ở nền
  document.addEventListener('click', (e) => { createImpactRing(e.clientX, e.clientY); });

  function animate(timestamp) {
    const rect = canvas.getBoundingClientRect();
    const w = rect.width, h = rect.height;
    ctx.fillStyle = 'rgba(4, 13, 24, 0.18)'; // Nền hòa vào var(--bg-base)
    ctx.fillRect(0, 0, w, h);

    if (circuitLines.length === 0) generateCircuits(w / 2, h / 2);
    angleOffset += 0.015 * speedMultiplier;

    drawCircuits(ctx);

    if (scaleFactor < 1) { scaleFactor += 0.02; if (scaleFactor > 1) scaleFactor = 1; }

    const centerX = w / 2; const centerY = h / 2 - 30;
    ctx.save(); ctx.translate(centerX, centerY); ctx.scale(scaleFactor, scaleFactor);
    ctx.shadowBlur = globalGlow; ctx.shadowColor = primaryColor;

    // --- CẤU TRÚC THÀNH NHÀ HỒ (Core Lõi mặc định) ---
    ctx.lineWidth = 2.5;
    ctx.save(); ctx.strokeStyle = secondaryColor; ctx.shadowColor = secondaryColor; ctx.globalAlpha = 0.35; ctx.setLineDash([8, 12]);
    ctx.beginPath(); ctx.arc(0, -10, 85, angleOffset * 0.2, angleOffset * 0.2 + Math.PI * 2); ctx.stroke(); ctx.restore();

    const scanY = Math.sin(timestamp / 500) * 55 - 10;
    ctx.save(); ctx.strokeStyle = primaryColor; ctx.shadowColor = primaryColor; ctx.shadowBlur = 12; ctx.globalAlpha = 0.5;
    ctx.beginPath(); ctx.moveTo(-95, scanY); ctx.lineTo(95, scanY); ctx.stroke(); ctx.restore();

    ctx.strokeStyle = primaryColor;
    ctx.beginPath(); ctx.moveTo(-90, 30); ctx.lineTo(-90, -5); ctx.lineTo(-70, -25); ctx.lineTo(70, -25); ctx.lineTo(90, -5); ctx.lineTo(90, 30); ctx.closePath(); ctx.stroke();
    drawTechArch(ctx, 0, 30, 26, 42); drawTechArch(ctx, -50, 30, 16, 26); drawTechArch(ctx, 50, 30, 16, 26);

    ctx.save(); ctx.strokeStyle = secondaryColor; ctx.shadowColor = secondaryColor; ctx.globalAlpha = 0.4; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(-80, -10); ctx.lineTo(80, -10); ctx.moveTo(-85, 10); ctx.lineTo(-30, 10); ctx.moveTo(30, 10); ctx.lineTo(85, 10); ctx.stroke();
    const nodes = [{ x: -90, y: -5 }, { x: -70, y: -25 }, { x: 70, y: -25 }, { x: 90, y: -5 }, { x: 0, y: -12 }, { x: -50, y: 4 }, { x: 50, y: 4 }, { x: 0, y: 30 }, { x: -90, y: 30 }, { x: 90, y: 30 }];
    ctx.fillStyle = '#ffffff'; ctx.shadowColor = '#ffffff'; ctx.shadowBlur = 10;
    nodes.forEach((node, idx) => { if ((Math.floor(timestamp / 300) + idx) % 3 === 0) { ctx.beginPath(); ctx.arc(node.x, node.y, 3, 0, Math.PI * 2); ctx.fill(); } });
    ctx.restore();
    // ------------------------------------------------

    ctx.restore();

    shockwaves.forEach((sw, idx) => {
      sw.radius += sw.speed; sw.alpha = 1 - (sw.radius / sw.maxRadius);
      if (sw.alpha <= 0) shockwaves.splice(idx, 1);
      else {
        ctx.save(); ctx.strokeStyle = sw.color; ctx.lineWidth = 3 * sw.alpha; ctx.shadowBlur = 15; ctx.shadowColor = sw.color;
        ctx.globalAlpha = sw.alpha; ctx.beginPath(); ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      }
    });

    if (textDecryptProgress < 1) textDecryptProgress += 0.015;
    const decryptedMain = decryptText(LOGO_TEXT, textDecryptProgress);

    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'bold 36px "Orbitron", sans-serif'; ctx.fillStyle = '#ffffff'; ctx.shadowBlur = globalGlow; ctx.shadowColor = primaryColor;
    ctx.fillText(decryptedMain, centerX, centerY + 115);

    ctx.strokeStyle = primaryColor; ctx.lineWidth = 1.5; ctx.globalAlpha = 0.6;
    const textWidth = ctx.measureText(decryptedMain).width;
    ctx.beginPath(); ctx.moveTo(centerX - textWidth / 2 - 15, centerY + 128); ctx.lineTo(centerX + textWidth / 2 + 15, centerY + 128); ctx.stroke();

    ctx.font = '700 12px "Orbitron", sans-serif'; ctx.fillStyle = secondaryColor; ctx.shadowColor = secondaryColor; ctx.shadowBlur = 8; ctx.letterSpacing = "4px";
    ctx.fillText(LOGO_SUBTEXT, centerX, centerY + 148);
    ctx.restore();

    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
})();
// =======================================================================


// ===================== STATE =====================
let lang = 'vi'; // 'vi' | 'en'
const scores = {
  blue: { bottles: 0, foam: 0, neutralizer: 0, sandbags: 0, stacked: 0, yellow: 0, zone: 0 },
  red: { bottles: 0, foam: 0, neutralizer: 0, sandbags: 0, stacked: 0, yellow: 0, zone: 0 }
};

let floodLevel = 0; // 0-3
let timerSeconds = 180;
let timerInterval = null;
let timerRunning = false;
let currentPhase = 'ready'; // ready | phase1 | phase2 | endgame | finished
let matchHistory = [];
let pendingModalCallback = null;

// ===================== TRANSLATIONS =====================
const T = {
  vi: {
    ready: 'Chuẩn bị',
    phase1: 'Giai đoạn 1: Ứng Phó',
    phase2: 'Giai đoạn 2: Gia Tăng',
    endgame: 'End-game: Gia Cố Đê 🔥',
    finished: 'Kết thúc trận đấu',
    start: 'Bắt Đầu', pause: 'Tạm Dừng', resume: 'Tiếp Tục',
    blueWins: '🏆 LIÊN MINH XANH CHIẾN THẮNG!',
    redWins: '🏆 LIÊN MINH ĐỎ CHIẾN THẮNG!',
    tie: '🤝 HÒA TRẬN!',
    blueDQ: '⚠️ Liên Minh Xanh bị truất quyền — Liên Minh Đỏ thắng',
    redDQ: '⚠️ Liên Minh Đỏ bị truất quyền — Liên Minh Xanh thắng',
    saved: '✅ Đã lưu kết quả trận đấu!',
    cleared: '🗑 Đã xóa toàn bộ lịch sử',
    noHistory: 'Chưa có lịch sử để xuất',
    resetConfirm: 'Đặt lại toàn bộ điểm trận đấu hiện tại?',
    clearConfirm: 'Xóa toàn bộ lịch sử thi đấu? Không thể hoàn tác.',
    confirm: 'Xác nhận', cancel: 'Hủy',
    triggerActive: '✅ Nút Hồi Sinh: ĐÃ KÍCH HOẠT — Sân được giải phóng!',
    triggerInactive: 'Nút Hồi Sinh: Chưa kích hoạt (tổng 2 đội cần đủ 4 bao cát)',
    win: 'Thắng', lose: 'Thua', tie: 'Hòa',
    rp_win: 'Thắng (+3 RP)', rp_tie: 'Hòa (+1 RP)', rp_levee: 'Gia cố đê (+1 RP)', rp_water: 'Hạ mực nước (+1 RP)',
    blueAlliance: 'Liên Minh Xanh', redAlliance: 'Liên Minh Đỏ',
    matchLabel: 'Trận', round: 'Vòng', date: 'Ngày', totalScore: 'Tổng Điểm', rp: 'RP',
    exportTitle: 'Kết Quả Thi Đấu MINI FANROC',
    standingsTitle: 'Bảng Xếp Hạng MINI FANROC',
    noStandings: 'Chưa có dữ liệu xếp hạng. Hãy lưu kết quả các trận đấu trước.',
    pdfNote: 'Xuất bởi Hệ Thống Tính Điểm FANROC — Thanh Hóa 2026',
    bottles: 'Chai nhựa', foam: 'Khối xốp', neutralizer: 'Banh phản ứng',
    sandbags: 'Bao cát', stacked: 'Xếp chồng', yellow: 'Thẻ vàng', zone: 'Vi phạm vùng cấm',
    coopertition: 'Hợp tác (×1.5)', floodEmergency: 'Khẩn cấp lũ (×2.0)', dq: 'Truất quyền (DQ)',
    details: 'Chi tiết điểm', teamNames: 'Tên đội',
    btnDelete: 'Xóa', btnPDF: 'PDF',
    rank: 'Hạng', team: 'Đội', wins: 'Thắng', losses: 'Thua', ties: 'Hòa', avgScore: 'TB Điểm',
  },
  en: {
    ready: 'Ready',
    phase1: 'Phase 1: Response',
    phase2: 'Phase 2: Escalation',
    endgame: 'End-game: Sandbagging 🔥',
    finished: 'Match Finished',
    start: 'Start', pause: 'Pause', resume: 'Resume',
    blueWins: '🏆 BLUE ALLIANCE WINS!',
    redWins: '🏆 RED ALLIANCE WINS!',
    tie: '🤝 TIE MATCH!',
    blueDQ: '⚠️ Blue Alliance disqualified — Red Alliance wins',
    redDQ: '⚠️ Red Alliance disqualified — Blue Alliance wins',
    saved: '✅ Match result saved!',
    cleared: '🗑 History cleared',
    noHistory: 'No history to export',
    resetConfirm: 'Reset all scores for the current match?',
    clearConfirm: 'Clear all match history? This cannot be undone.',
    confirm: 'Confirm', cancel: 'Cancel',
    triggerActive: '✅ Resurrection Trigger: ACTIVATED — Arena cleared!',
    triggerInactive: 'Resurrection Trigger: Inactive (combined 4 sandbags needed)',
    win: 'Win', lose: 'Loss', tie: 'Tie',
    rp_win: 'Win (+3 RP)', rp_tie: 'Tie (+1 RP)', rp_levee: 'Levee secured (+1 RP)', rp_water: 'Water lowered (+1 RP)',
    blueAlliance: 'Blue Alliance', redAlliance: 'Red Alliance',
    matchLabel: 'Match', round: 'Round', date: 'Date', totalScore: 'Total Score', rp: 'RP',
    exportTitle: 'MINI FANROC Match Result',
    standingsTitle: 'MINI FANROC Team Standings',
    noStandings: 'No standings data yet. Save match results first.',
    pdfNote: 'Exported by FANROC Scoring System — Thanh Hoa 2026',
    bottles: 'Plastic bottles', foam: 'Foam blocks', neutralizer: 'Neutralizer',
    sandbags: 'Sandbags', stacked: 'Stacked bonus', yellow: 'Yellow cards', zone: 'Zone violations',
    coopertition: 'Coopertition (×1.5)', floodEmergency: 'Flood Emergency (×2.0)', dq: 'Disqualified (DQ)',
    details: 'Score Details', teamNames: 'Team Names',
    btnDelete: 'Delete', btnPDF: 'PDF',
    rank: 'Rank', team: 'Team', wins: 'W', losses: 'L', ties: 'T', avgScore: 'Avg Score',
  }
};
function t(key) { return T[lang][key] || key; }

// ===================== INIT =====================
window.addEventListener('DOMContentLoaded', () => {
  const dateInput = document.getElementById('matchDate');
  dateInput.value = new Date().toISOString().slice(0, 10);

  const saved = localStorage.getItem('fanroc_history');
  if (saved) { try { matchHistory = JSON.parse(saved); } catch (e) { matchHistory = []; } }

  // Logic Intro & Background Transition (Chạy 3s sau đó hiện web)
  setTimeout(() => {
    document.getElementById('logo-container').classList.add('is-background');
    document.getElementById('app').classList.add('visible');
  }, 3000);

  renderRulesSection();
  recalc();
});

// ===================== LANGUAGE =====================
function toggleLang() {
  lang = lang === 'vi' ? 'en' : 'vi';
  document.getElementById('langLabel').textContent = lang === 'vi' ? 'EN' : 'VI';
  applyLang();
  recalc();
  renderHistory();
  renderStandings();
  renderRulesSection();
}

function applyLang() {
  document.querySelectorAll('[data-vi]').forEach(el => {
    el.textContent = lang === 'vi' ? el.dataset.vi : el.dataset.en;
  });
  document.getElementById('timerBtnLabel').textContent =
    timerRunning ? t('pause') : (timerSeconds < 180 && timerSeconds > 0 ? t('resume') : t('start'));
  document.getElementById('phaseLabel').textContent = t(currentPhase === 'ready' ? 'ready' :
    currentPhase === 'phase1' ? 'phase1' : currentPhase === 'phase2' ? 'phase2' :
      currentPhase === 'endgame' ? 'endgame' : 'finished');
  document.querySelectorAll('.setup-input option').forEach(opt => {
    if (opt.dataset.vi) opt.textContent = lang === 'vi' ? opt.dataset.vi : opt.dataset.en;
  });
}

// ===================== SECTION NAVIGATION =====================
function showSection(name) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('section-' + name).classList.add('active');
  const tabBtn = document.getElementById('tab-' + name);
  if (tabBtn) tabBtn.classList.add('active');
  if (name === 'history') renderHistory();
  if (name === 'standings') renderStandings();
}

// ===================== SCORING COUNTERS =====================
function adjust(alliance, field, delta) {
  const max = { bottles: 20, foam: 20, neutralizer: 5, sandbags: 4, stacked: 3, yellow: 10, zone: 10 };
  scores[alliance][field] = Math.max(0, Math.min(max[field] || 99, scores[alliance][field] + delta));
  const el = document.getElementById(alliance + '-' + field);
  if (el) {
    el.textContent = scores[alliance][field];
    el.classList.add('score-pulse');
    setTimeout(() => el.classList.remove('score-pulse'), 300);
  }
  recalc();
}

function adjustFlood(delta) {
  floodLevel = Math.max(0, Math.min(3, floodLevel + delta));
  document.getElementById('floodValue').textContent = floodLevel;
  updateFloodVisual();
}

function updateFloodVisual() {
  const track = document.getElementById('floodLevel');
  const pct = (floodLevel / 3) * 100;
  track.style.height = pct + '%';
  const colors = ['#0044aa,#00b4e4', '#c4800a,#ffb300', '#c43000,#ff6b00', '#880000,#cc2233'];
  const [c1, c2] = colors[floodLevel].split(',');
  track.style.background = `linear-gradient(180deg, ${c2}, ${c1})`;
}

// ===================== CALC SCORES =====================
function calcAlliance(alliance) {
  const s = scores[alliance];
  const coopert = document.getElementById(alliance + '-coopertition').checked;
  const flood = document.getElementById(alliance + '-flood-emergency').checked;
  const dq = document.getElementById(alliance + '-dq').checked;

  if (dq) return { total: 0, dq: true, rp: 0, details: {} };

  let base = s.bottles * 5 + s.foam * 8 + s.neutralizer * 20;
  let endgame = s.sandbags * 15 + s.stacked * 10;
  let penalties = s.yellow * 5 + s.zone * 15;
  let multiplier = 1;
  if (coopert) multiplier *= 1.5;
  if (flood) multiplier *= 2.0;

  const baseWithMult = Math.round(base * multiplier);
  const total = Math.max(0, baseWithMult + endgame - penalties);

  return { total, base: baseWithMult, endgame, penalties, multiplier, dq: false, details: { bottles: s.bottles * 5, foam: s.foam * 8, neutralizer: s.neutralizer * 20, sandbags: s.sandbags * 15, stacked: s.stacked * 10, yellow: -(s.yellow * 5), zone: -(s.zone * 15) } };
}

function calcRP(alliance, result, blueResult, redResult) {
  const s = scores[alliance];
  let rp = 0; const rpLines = [];
  const blueTotal = blueResult.total; const redTotal = redResult.total;

  if (result.dq) return { rp: 0, lines: [] };

  if (alliance === 'blue') {
    if (!blueResult.dq && !redResult.dq) {
      if (blueTotal > redTotal) { rp += 3; rpLines.push(t('rp_win')); }
      else if (blueTotal === redTotal) { rp += 1; rpLines.push(t('rp_tie')); }
    } else if (redResult.dq && !blueResult.dq) { rp += 3; rpLines.push(t('rp_win')); }
  } else {
    if (!blueResult.dq && !redResult.dq) {
      if (redTotal > blueTotal) { rp += 3; rpLines.push(t('rp_win')); }
      else if (blueTotal === redTotal) { rp += 1; rpLines.push(t('rp_tie')); }
    } else if (blueResult.dq && !redResult.dq) { rp += 3; rpLines.push(t('rp_win')); }
  }

  if (s.sandbags >= 1) { rp += 1; rpLines.push(t('rp_levee')); }
  if (floodLevel <= 1 && s.neutralizer >= 1) { rp += 1; rpLines.push(t('rp_water')); }
  return { rp, lines: rpLines };
}

function recalc() {
  const blue = calcAlliance('blue'); const red = calcAlliance('red');
  const blueRP = calcRP('blue', blue, blue, red); const redRP = calcRP('red', red, blue, red);

  const totalSandbags = scores['blue'].sandbags + scores['red'].sandbags;
  const triggerActive = totalSandbags >= 4;

  updateAllianceUI('blue', blue, blueRP, triggerActive);
  updateAllianceUI('red', red, redRP, triggerActive);

  const fields = ['bottles', 'foam', 'neutralizer', 'sandbags', 'stacked', 'yellow', 'zone'];
  const pts = [5, 8, 20, 15, 10, -5, -15];
  ['blue', 'red'].forEach(a => {
    fields.forEach((f, i) => {
      const el = document.getElementById(a + '-' + f + '-pts');
      if (el) { const val = scores[a][f] * Math.abs(pts[i]); el.textContent = (pts[i] < 0 ? '-' : '') + val + 'đ'; }
    });
  });

  showResult(blue, red); applyLang();
}

function updateAllianceUI(alliance, result, rpData, triggerActive) {
  const totalEl = document.getElementById(alliance + 'TotalScore');
  const totalDisplayEl = document.getElementById(alliance + 'TotalDisplay');
  const rpEl = document.getElementById(alliance + '-rp-display');
  const rpDetailEl = document.getElementById(alliance + '-rp-detail');
  const triggerEl = document.getElementById(alliance + '-trigger-status');

  if (totalEl) totalEl.textContent = result.dq ? 'DQ' : result.total;
  if (totalDisplayEl) totalDisplayEl.textContent = result.dq ? 'DQ' : result.total;
  if (rpEl) rpEl.textContent = rpData.rp + ' RP';
  if (rpDetailEl) rpDetailEl.innerHTML = rpData.lines.map(l => `<div>• ${l}</div>`).join('');

  if (triggerEl) {
    if (triggerActive) { triggerEl.classList.add('active'); triggerEl.innerHTML = `<span class="trigger-icon">🔓</span><span>${t('triggerActive')}</span>`; }
    else { triggerEl.classList.remove('active'); triggerEl.innerHTML = `<span class="trigger-icon">🔓</span><span>${t('triggerInactive')}</span>`; }
  }
}

function showResult(blue, red) {
  const banner = document.getElementById('resultBanner');
  const text = document.getElementById('resultText');
  const scoresEl = document.getElementById('resultScores');

  if (currentPhase !== 'finished' && timerSeconds > 0) { banner.style.display = 'none'; return; }

  banner.style.display = 'block'; let msg = '', color = '';
  if (blue.dq && red.dq) { msg = t('tie'); color = '#ffd600'; }
  else if (blue.dq) { msg = t('blueDQ'); color = '#ff4757'; }
  else if (red.dq) { msg = t('redDQ'); color = '#00d4ff'; }
  else if (blue.total > red.total) { msg = t('blueWins'); color = '#00d4ff'; }
  else if (red.total > blue.total) { msg = t('redWins'); color = '#ff4757'; }
  else { msg = t('tie'); color = '#ffd600'; }

  banner.style.borderColor = color + '60';
  banner.style.background = `radial-gradient(ellipse at center, ${color}12 0%, transparent 70%)`;
  text.style.color = color; text.textContent = msg;
  scoresEl.textContent = `${t('blueAlliance')}: ${blue.total} — ${t('redAlliance')}: ${red.total}`;
}

// ===================== TIMER =====================
function timerAction() { if (!timerRunning) startTimer(); else pauseTimer(); }
function startTimer() {
  if (timerSeconds <= 0) return;
  timerRunning = true;
  currentPhase = timerSeconds > 90 ? 'phase1' : timerSeconds > 30 ? 'phase2' : 'endgame';
  document.getElementById('timerBtnLabel').textContent = t('pause');
  document.getElementById('timerStartBtn').classList.remove('btn-success');
  document.getElementById('timerStartBtn').classList.add('btn-danger');

  timerInterval = setInterval(() => {
    timerSeconds--; updateTimerDisplay();
    if (timerSeconds === 120) { currentPhase = 'phase2'; updatePhase(); }
    if (timerSeconds === 30) { currentPhase = 'endgame'; updatePhase(); playEndgameAlert(); }
    if (timerSeconds <= 0) { endTimer(); }
  }, 1000);
  updatePhase();
}

function pauseTimer() {
  timerRunning = false; clearInterval(timerInterval);
  document.getElementById('timerBtnLabel').textContent = t('resume');
  document.getElementById('timerStartBtn').classList.remove('btn-danger');
  document.getElementById('timerStartBtn').classList.add('btn-success');
}

function resetTimer() {
  clearInterval(timerInterval); timerRunning = false; timerSeconds = 180; currentPhase = 'ready';
  updateTimerDisplay();
  document.getElementById('timerBtnLabel').textContent = t('start');
  document.getElementById('timerStartBtn').classList.remove('btn-danger'); document.getElementById('timerStartBtn').classList.add('btn-success');
  document.getElementById('phaseLabel').textContent = t('ready');
  document.getElementById('timerDisplay').className = 'timer-display';
  document.getElementById('resultBanner').style.display = 'none';
  document.getElementById('phaseBadge').style.borderColor = '';
}

function endTimer() {
  clearInterval(timerInterval); timerRunning = false; timerSeconds = 0; currentPhase = 'finished';
  updateTimerDisplay();
  document.getElementById('timerBtnLabel').textContent = t('start');
  document.getElementById('timerStartBtn').classList.remove('btn-danger'); document.getElementById('timerStartBtn').classList.add('btn-success');
  document.getElementById('phaseLabel').textContent = t('finished');
  showResult(calcAlliance('blue'), calcAlliance('red'));
}

function updateTimerDisplay() {
  const m = Math.floor(timerSeconds / 60); const s = timerSeconds % 60;
  const td = document.getElementById('timerDisplay');
  td.textContent = `${m}:${String(s).padStart(2, '0')}`;
  if (timerSeconds <= 30 && timerSeconds > 0) td.className = 'timer-display endgame';
  else if (timerSeconds <= 60) td.className = 'timer-display urgent';
  else td.className = 'timer-display';
}

function updatePhase() {
  const phaseNames = { phase1: t('phase1'), phase2: t('phase2'), endgame: t('endgame'), finished: t('finished'), ready: t('ready') };
  document.getElementById('phaseLabel').textContent = phaseNames[currentPhase] || currentPhase;
  const phaseColors = { phase1: '#00d4ff', phase2: '#ff8c00', endgame: '#ff4757', finished: '#00d68f', ready: '#7ea8c9' };
  document.getElementById('phaseBadge').style.borderColor = phaseColors[currentPhase] + '80' || '';
  document.querySelector('.phase-dot').style.background = phaseColors[currentPhase] || '';
  document.querySelector('.phase-dot').style.boxShadow = `0 0 8px ${phaseColors[currentPhase] || ''}`;
}

function playEndgameAlert() {
  document.body.style.background = 'rgba(255,71,87,0.15)';
  setTimeout(() => { document.body.style.background = ''; }, 300);
}

// ===================== REST OF UTILS =====================
function resetMatch() {
  showModal(t('resetConfirm'), '', () => {
    ['blue', 'red'].forEach(a => { scores[a] = { bottles: 0, foam: 0, neutralizer: 0, sandbags: 0, stacked: 0, yellow: 0, zone: 0 }; });
    document.querySelectorAll('.counter-val').forEach(el => { if (!el.id || el.id === 'floodValue') return; el.textContent = '0'; });
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
    floodLevel = 0; updateFloodVisual(); document.getElementById('floodValue').textContent = '0';
    resetTimer(); recalc(); toast('🔄 Match reset!', 'success');
  });
}

function saveMatch() {
  const blue = calcAlliance('blue'), red = calcAlliance('red');
  let winner = 'tie';
  if (blue.dq && !red.dq) winner = 'red'; else if (red.dq && !blue.dq) winner = 'blue';
  else if (blue.total > red.total) winner = 'blue'; else if (red.total > blue.total) winner = 'red';

  matchHistory.push({
    id: Date.now(), round: document.getElementById('matchRound').value || `Trận ${matchHistory.length + 1}`,
    date: document.getElementById('matchDate').value,
    blue: { team1: document.getElementById('blueTeam1').value || t('blueAlliance'), team2: document.getElementById('blueTeam2').value, scores: { ...scores.blue }, total: blue.total, rp: calcRP('blue', blue, blue, red).rp, dq: blue.dq, coopertition: document.getElementById('blue-coopertition').checked, floodEmergency: document.getElementById('blue-flood-emergency').checked },
    red: { team1: document.getElementById('redTeam1').value || t('redAlliance'), team2: document.getElementById('redTeam2').value, scores: { ...scores.red }, total: red.total, rp: calcRP('red', red, blue, red).rp, dq: red.dq, coopertition: document.getElementById('red-coopertition').checked, floodEmergency: document.getElementById('red-flood-emergency').checked },
    winner, floodLevel,
  });
  localStorage.setItem('fanroc_history', JSON.stringify(matchHistory));
  toast(t('saved'), 'success'); renderHistory(); renderStandings();
}

function renderHistory() {
  const container = document.getElementById('historyList');
  if (matchHistory.length === 0) { container.innerHTML = `<div class="empty-state"><div class="empty-icon">📭</div><p>${lang === 'vi' ? 'Chưa có trận đấu nào được lưu' : 'No matches saved yet'}</p></div>`; return; }
  container.innerHTML = matchHistory.slice().reverse().map((m, i) => {
    const num = matchHistory.length - i;
    const winBadge = m.winner === 'blue' ? `<span class="history-winner-badge win-blue">${lang === 'vi' ? 'Xanh Thắng' : 'Blue Wins'}</span>`
      : m.winner === 'red' ? `<span class="history-winner-badge win-red">${lang === 'vi' ? 'Đỏ Thắng' : 'Red Wins'}</span>` : `<span class="history-winner-badge win-tie">${lang === 'vi' ? 'Hòa' : 'Tie'}</span>`;
    const teamNames = [m.blue.team1, m.blue.team2, m.red.team1, m.red.team2].filter(Boolean).join(' / ');
    return `<div class="history-card">
      <div class="history-num">#${num}</div>
      <div class="history-info"><h4>${escHtml(m.round)} ${winBadge}</h4><p>${escHtml(teamNames)} · ${escHtml(m.date)} · ${lang === 'vi' ? 'Mực nước' : 'Flood'}: ${m.floodLevel}/3</p></div>
      <div class="history-scores"><span class="history-score-blue">${m.blue.dq ? 'DQ' : m.blue.total}</span><span class="history-score-vs">VS</span><span class="history-score-red">${m.red.dq ? 'DQ' : m.red.total}</span></div>
      <div class="history-actions"><button class="btn btn-outline" onclick="exportMatchPDF(${m.id})" title="${t('btnPDF')}">📄</button><button class="btn btn-danger" onclick="deleteMatch(${m.id})" title="${t('btnDelete')}">🗑</button></div>
    </div>`;
  }).join('');
}
function deleteMatch(id) { matchHistory = matchHistory.filter(m => m.id !== id); localStorage.setItem('fanroc_history', JSON.stringify(matchHistory)); renderHistory(); renderStandings(); toast('🗑 Đã xóa trận!', 'success'); }
function clearHistory() { showModal(t('clearConfirm'), '', () => { matchHistory = []; localStorage.removeItem('fanroc_history'); toast(t('cleared'), 'success'); renderHistory(); renderStandings(); }); }

function renderStandings() {
  const container = document.getElementById('standingsTable');
  if (matchHistory.length === 0) { container.innerHTML = `<div class="empty-state"><div class="empty-icon">🏅</div><p>${t('noStandings')}</p></div>`; return; }
  const teams = {};
  matchHistory.forEach(m => {
    ['blue', 'red'].forEach(side => {
      const name = m[side].team1 || (side === 'blue' ? t('blueAlliance') : t('redAlliance'));
      if (!teams[name]) teams[name] = { name, wins: 0, losses: 0, ties: 0, totalScore: 0, matches: 0, totalRP: 0 };
      teams[name].matches++; teams[name].totalScore += m[side].dq ? 0 : m[side].total; teams[name].totalRP += m[side].rp || 0;
      if (m.winner === side) teams[name].wins++; else if (m.winner === 'tie') teams[name].ties++; else teams[name].losses++;
    });
  });
  const sorted = Object.values(teams).sort((a, b) => b.totalRP - a.totalRP || b.totalScore - a.totalScore);
  container.innerHTML = `<table class="standings-table"><thead><tr><th>${t('rank')}</th><th>${t('team')}</th><th>${t('wins')}</th><th>${t('losses')}</th><th>${t('ties')}</th><th>${t('rp')}</th><th>${t('avgScore')}</th></tr></thead><tbody>
    ${sorted.map((team, i) => `<tr class="rank-${i + 1}"><td><strong>${['🥇', '🥈', '🥉'][i] || (i + 1)}</strong></td><td class="team-name-cell">${escHtml(team.name)}</td><td>${team.wins}</td><td>${team.losses}</td><td>${team.ties}</td><td class="rp-cell">${team.totalRP}</td><td class="score-cell">${team.matches > 0 ? Math.round(team.totalScore / team.matches) : 0}</td></tr>`).join('')}
  </tbody></table>`;
}

function renderRulesSection() {
  const rules = lang === 'vi' ? [
    { icon: '🏭', title: 'Giai đoạn 1 (0-60s)', body: 'Robot thu gom rác từ Vùng Hỗn Loạn đưa về Vùng Tiêu Hủy. Không được cản trở đối phương. Vật thể rơi ra ngoài sân sẽ bị mất điểm.' },
    { icon: '⚡', title: 'Giai đoạn 2 (60-150s)', body: 'Tăng tốc thu gom để hạ <strong>Cột Mốc Báo Lũ</strong>. Va chạm nhẹ được phép nhưng cấm cố tình lật cột mốc.' },
    { icon: '🎒', title: 'End-game (150-180s)', body: 'Robot nhận bao cát từ Human Player qua ô cửa 200×150mm và xếp chồng tại Khu Vực Vỡ Đê. Mỗi bao = 15đ, từ tầng 2 trở lên = +10đ thêm.' },
    { icon: '🌊', title: 'Cơ Chế Nước Dâng', body: 'Cứ 20 giây, nếu khay rác rỗng, tấm mica trượt lên 1 nấc. Khi chạm Mốc Báo Động: trọng tài đặt 2 tấm chắn vào góc sân, robot bị cấm đi vào.' },
    { icon: '🍶', title: 'Điểm Số Vật Thể', body: 'Chai nhựa: <strong>5đ</strong> · Khối xốp: <strong>8đ</strong> · Banh phản ứng: <strong>20đ + hạ 1 nấc nước</strong> · Bao cát: <strong>15đ</strong> · Xếp chồng: <strong>+10đ/bao từ tầng 2</strong>' },
    { icon: '🎯', title: 'Hệ Số Nhân', body: '<strong>×1.5</strong> — Hợp tác: cả 2 đội liên minh ≥5 vật thể cùng chu kỳ 20s.<br><strong>×2.0</strong> — Khẩn cấp: mực nước ở Mốc Đỏ.' },
    { icon: '🔓', title: 'Nút Hồi Sinh', body: 'Khi xếp đủ 4 bao cát (800g) lên bệ cân, cột mốc tự tụt về 0 và tất cả tấm chắn bị gỡ bỏ.' },
    { icon: '⚠️', title: 'Vi Phạm & Phạt', body: 'Thẻ vàng: <strong>−5đ</strong> · Vi phạm vùng cấm: <strong>−15đ</strong> · Tấn công cột mốc: <strong>DQ</strong>' },
    { icon: '🤝', title: 'Ranking Points (RP)', body: 'Thắng: <strong>3 RP</strong> · Hòa: <strong>1 RP</strong> · Gia cố đê: <strong>+1 RP</strong> · Hạ mực nước: <strong>+1 RP</strong>' },
    { icon: '🤖', title: 'Quy Định Robot', body: 'Kích thước: max <strong>300×300×850mm</strong>. Tối đa 4 DC motor + 4 servo. Pin ≤9V / 4Ah.' },
  ] : [
    { icon: '🏭', title: 'Phase 1 (0-60s)', body: 'Collect waste from Chaos Zone to Disposal Zone. Do not block opponents.' },
    { icon: '⚡', title: 'Phase 2 (60-150s)', body: 'Speed up collection to lower the <strong>Dynamic Floodgate</strong>.' },
    { icon: '🎒', title: 'End-game (150-180s)', body: 'Receive sandbags and stack them. 15pts/bag, +10pts/bag from layer 2.' },
    { icon: '🌊', title: 'Flood Rise', body: 'Every 20s empty tray rises water level. Alert Level blocks corners.' },
    { icon: '🍶', title: 'Object Scoring', body: 'Bottle: <strong>5pts</strong> · Foam: <strong>8pts</strong> · Neutralizer: <strong>20pts + drop water</strong> · Sandbag: <strong>15pts</strong>' },
    { icon: '🎯', title: 'Multipliers', body: '<strong>×1.5</strong> — Coopertition.<br><strong>×2.0</strong> — Flood Emergency.' },
    { icon: '🔓', title: 'Resurrection Trigger', body: '4 sandbags free the arena entirely.' },
    { icon: '⚠️', title: 'Violations', body: 'Yellow card: <strong>−5pts</strong> · Zone violation: <strong>−15pts</strong> · Attacking floodgate: <strong>DQ</strong>' },
    { icon: '🤝', title: 'RP', body: 'Win: <strong>3 RP</strong> · Tie: <strong>1 RP</strong> · Levee secured: <strong>+1 RP</strong> · Water lowered: <strong>+1 RP</strong>' },
    { icon: '🤖', title: 'Regulations', body: 'Max <strong>300×300×850mm</strong>. Max 4 DC motors + 4 servos. Battery ≤9V.' },
  ];
  document.getElementById('rulesGrid').innerHTML = rules.map(r => `<div class="rule-card"><div class="rule-icon">${r.icon}</div><div class="rule-title">${r.title}</div><div class="rule-body">${r.body}</div></div>`).join('');
}

// PDF Export (Simplified Logic)
function exportPDF() { const doc = new window.jspdf.jsPDF(); drawMatchPDF(doc, buildCurrMatch()); doc.save(`FANROC_match.pdf`); toast('📄 PDF đã xuất!', 'success'); }
function exportMatchPDF(id) { const match = matchHistory.find(m => m.id === id); if (!match) return; const doc = new window.jspdf.jsPDF(); drawMatchPDF(doc, match); doc.save(`FANROC_${match.round}.pdf`); }
function exportAllPDF() { if (!matchHistory.length) return; const doc = new window.jspdf.jsPDF(); matchHistory.forEach((m, i) => { if (i > 0) doc.addPage(); drawMatchPDF(doc, m); }); doc.save('FANROC_All.pdf'); toast('📄 Đã xuất tất cả PDF!', 'success'); }
function exportStandingsPDF() { toast('📄 Tính năng đang hoàn thiện thêm', 'success'); }
function buildCurrMatch() { return { round: 'Current', date: '', blue: { team1: '', total: scores.blue.bottles, rp: 0, dq: false }, red: { team1: '', total: scores.red.bottles, rp: 0, dq: false }, winner: 'tie', floodLevel }; }
function drawMatchPDF(doc, match) { doc.text("MINI FANROC Match Result", 10, 10); }

function showModal(title, body, onConfirm) { document.getElementById('modalTitle').textContent = title; document.getElementById('modalBody').textContent = body; document.getElementById('confirmModal').style.display = 'flex'; pendingModalCallback = onConfirm; document.getElementById('modalConfirmBtn').onclick = () => { document.getElementById('confirmModal').style.display = 'none'; if (pendingModalCallback) pendingModalCallback(); }; }
function closeModal() { document.getElementById('confirmModal').style.display = 'none'; }
function toast(msg, type = 'success') { const c = document.getElementById('toastContainer'); const t = document.createElement('div'); t.className = `toast ${type}`; t.innerHTML = msg; c.appendChild(t); setTimeout(() => t.remove(), 3100); }
function escHtml(str) { return str ? str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;') : ''; }