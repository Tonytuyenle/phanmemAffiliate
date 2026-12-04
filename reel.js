// Video minh họa dạng hoạt hình (vẽ trên canvas 9:16), có thể tải về.
window.REEL = {
  m3l3: { title: 'Cùng sản phẩm, đổi hook: video 1 so với video 3', scenes: [
    { t: 3, tag: 'VIDEO 1 · HOOK CŨ', icon: '🙂', cap: 'Review đèn cảm ứng', say: '"Hôm nay mình review cái đèn này nha…"', bg: ['#4a4f63', '#2b2e3b'], fx: 'still', note: '800 lượt xem' },
    { t: 1.6, tag: 'VIDEO 3 · HOOK MỚI', icon: '🚪', cap: 'Tủ tối om…', say: '', bg: ['#0d0d12', '#1a1a24'], fx: 'still' },
    { t: 2.4, tag: 'VIDEO 3 · HOOK MỚI', icon: '💡', cap: '…mở ra là tự sáng!', say: '"Mở tủ là đèn tự sáng."', bg: ['#ffe680', '#f2b134'], fx: 'pop' },
    { t: 3, tag: 'KẾT QUẢ', icon: '📈', cap: '12.000 lượt xem · 9 đơn', say: 'Sản phẩm không tệ, hook mới là vấn đề.', bg: ['#0a8f4f', '#06603a'], fx: 'pop' }
  ] },
  m4l0: { title: 'Video 25 giây "máy hút bụi mini" (4 phần)', scenes: [
    { t: 3, tag: 'HOOK 0–3s', icon: '🌀', cap: 'Thứ cứu mình khỏi tóc rụng', say: 'Cận cảnh máy hút sạch đống tóc trên thảm', bg: ['#ff5c7a', '#c4143c'], fx: 'zoom' },
    { t: 4, tag: 'VẤN ĐỀ 3–7s', icon: '🐈', cap: 'Thảm đầy lông mèo', say: '"Ở trọ nuôi mèo, ngày nào thảm cũng đầy lông."', bg: ['#f2b134', '#c27a00'], fx: 'shake' },
    { t: 4.5, tag: 'CHỨNG MINH 7–21s', icon: '🧹', cap: 'Hút thảm', say: 'Hút thảm…', bg: ['#4f86e8', '#2350a8'], fx: 'slide' },
    { t: 4.5, tag: 'CHỨNG MINH 7–21s', icon: '🛏️', cap: 'Gầm giường', say: '…gầm giường…', bg: ['#4f86e8', '#2350a8'], fx: 'slide' },
    { t: 5, tag: 'CHỨNG MINH 7–21s', icon: '⌨️', icon2: '🗑️', cap: 'Bàn phím · hộp bụi đầy', say: '…bàn phím; cận cảnh hộp chứa bụi đầy', bg: ['#4f86e8', '#2350a8'], fx: 'slide' },
    { t: 4, tag: 'CTA 21–25s', icon: '👇', cap: 'Link ở giỏ hàng', say: '"Mình để link ở giỏ hàng, đang có mã giảm nữa nhé."', bg: ['#25c7bd', '#0b8a83'], fx: 'bounce', cart: true }
  ] },
  m4l1: { title: 'Một mẫu hook, ba sản phẩm', scenes: [
    { t: 3, tag: 'MẪU HOOK', icon: '🪝', cap: 'Ai hay bị [vấn đề] thì xem cái này', say: 'Thay [vấn đề] bằng vấn đề của sản phẩm', bg: ['#2b2e3b', '#16161d'], fx: 'pop' },
    { t: 3, tag: 'ĐÈN CẢM ỨNG', icon: '💡', cap: 'Ai hay quên tắt đèn phòng tắm thì xem cái này', say: '', bg: ['#f2b134', '#c27a00'], fx: 'zoom' },
    { t: 3, tag: 'KÊ TAY BÀN PHÍM', icon: '⌨️', cap: 'Ai hay bị tê tay khi gõ phím lâu thì xem cái này', say: '', bg: ['#7a4fd6', '#4b2a9a'], fx: 'zoom' },
    { t: 3, tag: 'NỒI CHỐNG DÍNH', icon: '🍚', cap: 'Ai hay bị nồi cơm cháy đáy thì xem cái này', say: '', bg: ['#ff5c7a', '#c4143c'], fx: 'zoom' }
  ] },
  m4l4: { title: 'Kịch bản 27 giây "Bình giữ nhiệt 500ml – 159.000đ"', scenes: [
    { t: 3, tag: 'HOOK 0–3s', icon: '🧊', icon2: '🥤', cap: 'Để trong xe 8 tiếng', say: '"Đá vẫn còn sau cả ngày trong ô tô nóng."', bg: ['#4fc3f7', '#0277bd'], fx: 'shake' },
    { t: 5, tag: 'VẤN ĐỀ 3–8s', icon: '🥵', icon2: '🧴', cap: 'Nước thường âm ấm', say: '"Mình chán cảnh nước đá mua sáng, trưa đã nóng."', bg: ['#f2b134', '#c27a00'], fx: 'still' },
    { t: 5, tag: 'CHỨNG MINH 8–22s', icon: '🧊', cap: 'Sau 8 tiếng: vẫn còn đá', say: '"Mở ra vẫn còn đá."', bg: ['#4f86e8', '#2350a8'], fx: 'zoom' },
    { t: 4.5, tag: 'CHỨNG MINH 8–22s', icon: '👆', cap: 'Nắp bật một tay', say: '"Nắp bật một tay, không rỉ nước…"', bg: ['#4f86e8', '#2350a8'], fx: 'bounce' },
    { t: 4.5, tag: 'CHỨNG MINH 8–22s', icon: '👜', cap: 'Vừa túi xách', say: '"…vừa túi xách nữa."', bg: ['#4f86e8', '#2350a8'], fx: 'slide' },
    { t: 5, tag: 'CTA 22–27s', icon: '👇', cap: 'Có 4 màu', say: '"Mình gắn ở giỏ hàng nhé, có 4 màu."', bg: ['#25c7bd', '#0b8a83'], fx: 'bounce', cart: true }
  ] },
  m5l1: { title: 'Một vòng live (rút gọn): kẹp tóc càng cua 29k', scenes: [
    { t: 4, tag: 'CHÀO', icon: '👋', cap: '', say: '"Chào cả nhà mới vào nha, cuối buổi có quà cho bạn hỏi hay nhất."', bg: ['#6b3f61', '#3d2238'], fx: 'bounce', live: true, comments: ['Minh: vừa tham gia', 'Hoa: hi chị'] },
    { t: 5, tag: 'GIỚI THIỆU', icon: '💇‍♀️', cap: 'Kẹp thật, lắc đầu: không tuột', say: '"Răng kẹp bo tròn nên không đau da đầu."', bg: ['#6b3f61', '#3d2238'], fx: 'shake', live: true, comments: ['Tú: đẹp quá', 'Vy: màu nâu có ko?'] },
    { t: 5, tag: 'TRẢ LỜI', icon: '💬', cap: 'Đọc tên người hỏi', say: '"Bạn Hoa hỏi tóc mỏng dùng được không? Được nè, mình kẹp thử cho bạn xem."', bg: ['#6b3f61', '#3d2238'], fx: 'still', live: true, comments: ['Hoa: tóc mỏng dùng được ko?'] },
    { t: 4.5, tag: 'CHỐT', icon: '🛒', cap: '29k · mua 2 tặng 1', say: '"Cả nhà bấm vào giỏ hàng, sản phẩm số 1 nha."', bg: ['#6b3f61', '#3d2238'], fx: 'pop', live: true, cart: true, comments: ['An: đã đặt', 'Minh: lấy 2'] },
    { t: 4, tag: 'CHUYỂN', icon: '➡️', cap: 'Sang món số 2', say: '"Ai lấy rồi comment \'xong\' cho Lan biết nha."', bg: ['#6b3f61', '#3d2238'], fx: 'slide', live: true, comments: ['Hoa: xong', 'Tú: xong'] }
  ] },
  m6l1: { title: 'Thử nghiệm A/B: chỉ đổi cảnh mở đầu', scenes: [
    { t: 3, tag: 'BẢN A', icon: '🗣️', cap: 'Món này hay lắm', say: 'Mở đầu bằng mặt người nói', bg: ['#4a4f63', '#2b2e3b'], fx: 'still', note: 'Xem hết 9%' },
    { t: 3, tag: 'BẢN B', icon: '✨', cap: 'Cận cảnh kết quả', say: 'Mở đầu bằng kết quả', bg: ['#25c7bd', '#0b8a83'], fx: 'pop', note: 'Xem hết 21%' },
    { t: 3, tag: 'KẾT LUẬN', icon: '🏆', cap: 'Mở bằng kết quả thắng', say: 'Thử lại 2–3 lần trước khi coi là quy tắc', bg: ['#0a8f4f', '#06603a'], fx: 'pop' }
  ] },
  m7l3: { title: 'Soát checklist trước khi đăng', scenes: [
    { t: 3.5, tag: 'TRƯỚC KHI SOÁT', icon: '🧴', cap: 'Chống nắng tuyệt đối 100%', say: 'Mục 1 (công dụng): không đạt', bg: ['#a33a3a', '#5a1d1d'], fx: 'shake', bad: true },
    { t: 4, tag: 'SAU KHI SỬA', icon: '🧴', cap: 'SPF 50+ theo NSX, đi học cả ngày không bị rát', say: 'Chỉ ghi chỉ số nếu đúng với bao bì', bg: ['#2f8a63', '#17523a'], fx: 'pop' },
    { t: 3.5, tag: 'CHECKLIST', icon: '✅', cap: 'Công dụng · Giá · Bản quyền · Không dẫn ra ngoài · Gắn đúng SP', say: 'Không bấm đăng khi chưa qua 5 mục', bg: ['#2b2e3b', '#16161d'], fx: 'still' }
  ] }
};

(function () {
  const W = 360, H = 640, EMO = "'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif", F = "'Segoe UI',Roboto,Arial,sans-serif";
  function wrap(ctx, text, maxW) { const words = text.split(' '), lines = []; let cur = ''; for (const w of words) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w } else cur = t } if (cur) lines.push(cur); return lines }
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath() }
  function draw(ctx, reel, time) {
    const sc = reel.scenes, total = sc.reduce((a, s) => a + s.t, 0); let t0 = 0, i = 0;
    while (i < sc.length - 1 && time >= t0 + sc[i].t) { t0 += sc[i].t; i++ }
    const s = sc[i], lt = Math.min(time - t0, s.t), p = lt / s.t, ease = Math.min(1, lt / 0.35);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, s.bg[0]); g.addColorStop(1, s.bg[1]); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // icon
    let x = W / 2, y = 330, k = 1;
    if (s.fx === 'zoom') k = 0.8 + 0.35 * p; else if (s.fx === 'pop') k = 0.4 + 0.75 * ease - 0.15 * Math.max(0, ease - 0.8) * 5 * (1 - p); else if (s.fx === 'bounce') y += Math.abs(Math.sin(lt * 5)) * -26; else if (s.fx === 'shake') x += Math.sin(lt * 30) * 6 * (1 - p); else if (s.fx === 'slide') x = W / 2 + (1 - ease) * 220;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `150px ${EMO}`; ctx.fillText(s.icon, s.icon2 ? -50 : 0, 0); if (s.icon2) { ctx.font = `110px ${EMO}`; ctx.fillText(s.icon2, 70, 40) } ctx.restore();
    if (s.bad) { ctx.strokeStyle = '#ff4d4d'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(W / 2, 330, 110, 0, 7); ctx.moveTo(W / 2 - 78, 252); ctx.lineTo(W / 2 + 78, 408); ctx.stroke() }
    // tag
    ctx.textBaseline = 'alphabetic'; ctx.font = `700 13px ${F}`; const tw = ctx.measureText(s.tag).width + 22;
    ctx.fillStyle = 'rgba(0,0,0,.45)'; rr(ctx, 16, s.live ? 58 : 22, tw, 26, 13); ctx.fill(); ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.fillText(s.tag, 27, (s.live ? 58 : 22) + 18);
    if (s.live) { ctx.fillStyle = '#fe2c55'; rr(ctx, 16, 22, 58, 26, 6); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText('● LIVE', 24, 40); ctx.fillStyle = 'rgba(0,0,0,.45)'; rr(ctx, 80, 22, 58, 26, 6); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText('👁 ' + (12 + Math.floor(time)), 88, 40) }
    // on-screen caption
    if (s.cap) { ctx.font = `800 22px ${F}`; const ls = wrap(ctx, s.cap, W - 70), bh = ls.length * 28 + 20, by = 110; ctx.globalAlpha = ease; ctx.fillStyle = '#fff'; rr(ctx, 26, by, W - 52, bh, 12); ctx.fill(); ctx.fillStyle = '#161823'; ctx.textAlign = 'center'; ls.forEach((l, j) => ctx.fillText(l, W / 2, by + 34 + j * 28)); ctx.globalAlpha = 1 }
    if (s.note) { ctx.font = `800 20px ${F}`; ctx.fillStyle = '#ffe680'; ctx.textAlign = 'center'; ctx.globalAlpha = Math.min(1, Math.max(0, (p - 0.4) * 3)); ctx.fillText(s.note, W / 2, 465); ctx.globalAlpha = 1 }
    // comments (live)
    if (s.comments) { ctx.font = `13px ${F}`; ctx.textAlign = 'left'; s.comments.forEach((c, j) => { const a = Math.min(1, Math.max(0, (lt - j * 1.2) * 2)); if (!a) return; ctx.globalAlpha = a; const w = ctx.measureText(c).width + 20, yy = 470 + j * 32; ctx.fillStyle = 'rgba(0,0,0,.45)'; rr(ctx, 16, yy, w, 26, 13); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(c, 26, yy + 17.5) }); ctx.globalAlpha = 1 }
    // subtitle
    if (s.say) { ctx.font = `600 16px ${F}`; ctx.textAlign = 'center'; const ls = wrap(ctx, s.say, W - 60); ls.forEach((l, j) => { const yy = 548 + j * 22 - (ls.length - 1) * 11; ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,.75)'; ctx.strokeText(l, W / 2, yy); ctx.fillStyle = '#fff'; ctx.fillText(l, W / 2, yy) }) }
    // cart
    if (s.cart) { const a = Math.abs(Math.sin(lt * 4)); ctx.fillStyle = '#fff'; rr(ctx, 16, 594, 168, 34, 8); ctx.fill(); ctx.fillStyle = '#fe2c55'; ctx.textAlign = 'left'; ctx.font = `700 14px ${F}`; ctx.fillText('🛒  Xem sản phẩm', 28, 616); ctx.strokeStyle = `rgba(254,44,85,${a})`; ctx.lineWidth = 3; rr(ctx, 13, 591, 174, 40, 10); ctx.stroke() }
    // right rail
    ctx.textAlign = 'center'; ctx.font = `26px ${EMO}`; ['❤️', '💬', '↗️'].forEach((e, j) => ctx.fillText(e, W - 28, 400 + j * 52));
    // progress + watermark
    ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(0, H - 4, W, 4); ctx.fillStyle = '#fff'; ctx.fillRect(0, H - 4, W * Math.min(1, time / total), 4);
    ctx.font = `600 10px ${F}`; ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.textAlign = 'right'; ctx.fillText('Video minh họa · Học viện Vũ Gia', W - 10, H - 12);
    return total;
  }
  const players = new Map();
  window.reelHTML = k => window.REEL[k] ? `<div class="reel" data-reel="${k}"><canvas width="${W}" height="${H}"></canvas><div class="reel-side"><b>🎬 Video minh họa</b><p>${window.REEL[k].title}</p><p class="mute">${window.REEL[k].scenes.length} cảnh · ${window.REEL[k].scenes.reduce((a, s) => a + s.t, 0)} giây. Video hoạt hình mô phỏng để giảng; nên quay lại bằng sản phẩm thật.</p><div class="reel-btns"><button class="btn" data-rp>▶ Phát</button><button class="btn" data-rr>↺ Từ đầu</button><button class="btn" data-rd>⬇ Tải video</button></div><small class="rmsg"></small></div></div>` : '';
  function get(el) {
    let st = players.get(el); if (st) return st;
    const cv = el.querySelector('canvas'), ctx = cv.getContext('2d'), reel = window.REEL[el.dataset.reel];
    st = { cv, ctx, reel, t: 0, playing: false, last: 0, total: draw(ctx, reel, 0) };
    players.set(el, st); return st;
  }
  function loop(el) { const st = get(el); if (!st.playing) return; const now = performance.now(); st.t += (now - st.last) / 1000; st.last = now; if (st.t >= st.total) { st.t = st.total; st.playing = false; draw(st.ctx, st.reel, st.t); st.onend && st.onend(); btn(el); return } draw(st.ctx, st.reel, st.t); setTimeout(() => loop(el), 33) }
  function btn(el) { const st = get(el), b = el.querySelector('[data-rp]'); b.textContent = st.playing ? '⏸ Dừng' : '▶ Phát' }
  function play(el) { const st = get(el); if (st.t >= st.total) st.t = 0; st.playing = true; st.last = performance.now(); btn(el); loop(el) }
  window.initReels = root => root.querySelectorAll('.reel').forEach(el => { if (el._init) return; el._init = 1; get(el);
    el.querySelector('canvas').onclick = el.querySelector('[data-rp]').onclick = () => { const st = get(el); if (st.rec) return; st.playing ? (st.playing = false, btn(el)) : play(el) };
    el.querySelector('[data-rr]').onclick = () => { const st = get(el); if (st.rec) return; st.t = 0; play(el) };
    el.querySelector('[data-rd]').onclick = async e => {
      const st = get(el), b = e.currentTarget, msg = el.querySelector('.rmsg'); if (st.rec) return;
      if (!window.MediaRecorder || !st.cv.captureStream) { msg.textContent = 'Trình duyệt này không hỗ trợ ghi video.'; return }
      const mime = typeof pickMime === 'function' ? pickMime() : ''; const rec = new MediaRecorder(st.cv.captureStream(30), mime ? { mimeType: mime, videoBitsPerSecond: 5e6 } : {}); const parts = [];
      rec.ondataavailable = ev => ev.data.size && parts.push(ev.data); st.rec = rec; b.textContent = 'Đang ghi…'; msg.textContent = `Đang ghi video (${st.total} giây), giữ tab này mở.`;
      const done = new Promise(r => rec.onstop = r); st.t = 0; rec.start(250); st.onend = () => rec.stop(); play(el); await done; st.onend = null; st.rec = null;
      const type = (rec.mimeType || mime || 'video/webm').split(';')[0], blob = new Blob(parts, { type }), name = `video-minh-hoa-${el.dataset.reel}.${type.includes('mp4') ? 'mp4' : 'webm'}`;
      b.textContent = '⬇ Tải video';
      try { if (typeof dl !== 'undefined' && dl) { await dl.save({ filename: name, data: blob }); msg.textContent = 'Đã tải ' + name } else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); msg.textContent = 'Đã tạo ' + name } } catch (err) { msg.textContent = err?.code === 'declined' ? 'Đã hủy tải.' : err?.code === 'host_unavailable' ? 'Mở trên máy tính để tải.' : 'Không tải được, thử lại.' }
    };
  });
})();
