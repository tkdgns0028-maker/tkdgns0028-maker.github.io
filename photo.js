{
  // 사진 큰 창: 누르거나 휠·두 손가락으로 확대하고, 끌어서 옮기고, 화살표나 밀기로 이전·다음 사진을 봅니다.
  const MAX = 4, TAP = 2.5;
  const icon = d => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const button = (id, name, d) => `<button id="photo-${id}" aria-label="${tr(name)}">${icon(d)}</button>`;
  const box = document.querySelector('#photo');
  box.innerHTML = `<div class="stage"><img alt="" draggable="false"></div>${button('prev', 'Previous photo', 'M15 5l-7 7 7 7')}${button('next', 'Next photo', 'M9 5l7 7-7 7')}
    <div class="bar"><p aria-live="polite"></p><span class="soft"></span>${button('out', 'Zoom out', 'M5 12h14')}${button('in', 'Zoom in', 'M5 12h14M12 5v14')}<button id="photo-close">${tr('Close')}</button></div>`;
  const $ = s => box.querySelector(s), stage = $('.stage'), img = $('img');
  let set = [], at = 0, s = 1, x = 0, y = 0;

  const draw = () => {
    // 사진이 창 밖으로 벗어나지 않게 옮길 수 있는 범위를 제한합니다.
    const lx = Math.max(0, (img.offsetWidth * s - stage.clientWidth) / 2), ly = Math.max(0, (img.offsetHeight * s - stage.clientHeight) / 2);
    x = Math.min(lx, Math.max(-lx, x)); y = Math.min(ly, Math.max(-ly, y));
    img.style.transform = `translate(${x}px,${y}px) scale(${s})`;
    stage.classList.toggle('zoomed', s > 1);
    $('#photo-out').disabled = s <= 1; $('#photo-in').disabled = s >= MAX;
  };
  const middle = (px, py) => { const r = stage.getBoundingClientRect(); return [px - r.left - r.width / 2, py - r.top - r.height / 2]; };
  // 가리킨 곳(창 가운데 기준 px, py)이 제자리에 있도록 확대합니다.
  const zoom = (to, [px, py] = [0, 0]) => { to = Math.min(MAX, Math.max(1, to)); x = px - (px - x) * to / s; y = py - (py - y) * to / s; s = to; draw(); };
  const show = i => {
    at = (i + set.length) % set.length; s = 1; x = y = 0;
    const b = set[at];
    img.style.opacity = 0; img.src = b.querySelector('img').src; img.alt = $('p').textContent = b.dataset.text;
    $('.bar span').textContent = set.length > 1 ? `${at + 1} / ${set.length}` : '';
    $('#photo-prev').hidden = $('#photo-next').hidden = set.length < 2;
    draw();
  };
  img.addEventListener('load', () => { img.style.opacity = 1; draw(); });
  addEventListener('resize', () => { if (box.open) draw(); });

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-photo]');
    if (!b || !b.querySelector('img')) return;
    // 같은 목록에 있는 사진끼리 넘겨 봅니다.
    set = [...(b.closest('.photos') || b.parentNode).querySelectorAll('[data-photo]')].filter(p => p.querySelector('img'));
    box.showModal(); show(set.indexOf(b));
  });
  $('#photo-prev').addEventListener('click', () => show(at - 1));
  $('#photo-next').addEventListener('click', () => show(at + 1));
  $('#photo-in').addEventListener('click', () => zoom(s * 1.6));
  $('#photo-out').addEventListener('click', () => zoom(s / 1.6));
  $('#photo-close').addEventListener('click', () => box.close());
  // 사진을 끌다가 바깥에서 손을 떼어도 닫히지 않게, 바깥에서 누르기 시작했을 때만 닫습니다.
  let outside = false;
  box.addEventListener('pointerdown', e => { outside = e.target === box; });
  box.addEventListener('click', e => { if (outside && e.target === box) box.close(); });
  box.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'ArrowLeft' && set.length > 1) show(at - 1);
    else if (e.key === 'ArrowRight' && set.length > 1) show(at + 1);
    else if (e.key === '+' || e.key === '=') zoom(s * 1.6);
    else if (e.key === '-') zoom(s / 1.6);
    else return;
    e.preventDefault();
  });
  stage.addEventListener('wheel', e => { e.preventDefault(); zoom(s * Math.exp(-Math.max(-100, Math.min(100, e.deltaY * (e.deltaMode ? 30 : 1))) * (e.ctrlKey ? .01 : .002)), middle(e.clientX, e.clientY)); }, { passive: false });

  // 손가락과 마우스: 하나면 옮기기나 밀기, 둘이면 확대
  const on = new Map(); let moved = false, pinched = false, startX = 0, startY = 0;
  stage.addEventListener('pointerdown', e => {
    if (e.button) return;
    stage.setPointerCapture(e.pointerId);
    if (!on.size) { moved = pinched = false; startX = e.clientX; startY = e.clientY; } else pinched = true;
    on.set(e.pointerId, [e.clientX, e.clientY]);
  });
  stage.addEventListener('pointermove', e => {
    const was = on.get(e.pointerId);
    if (!was) return;
    const now = [e.clientX, e.clientY];
    if (on.size === 2) {
      const other = [...on].find(([id]) => id !== e.pointerId)[1], gap = p => Math.hypot(p[0] - other[0], p[1] - other[1]) || 1;
      x += (now[0] - was[0]) / 2; y += (now[1] - was[1]) / 2;
      zoom(s * gap(now) / gap(was), middle((now[0] + other[0]) / 2, (now[1] + other[1]) / 2));
    } else {
      if (Math.hypot(now[0] - startX, now[1] - startY) > 8) moved = true;
      if (s > 1) { x += now[0] - was[0]; y += now[1] - was[1]; draw(); }
    }
    on.set(e.pointerId, now);
  });
  stage.addEventListener('pointerup', e => {
    if (!on.delete(e.pointerId) || on.size || pinched) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    if (!moved) zoom(s > 1 ? 1 : TAP, middle(e.clientX, e.clientY));
    else if (s === 1 && set.length > 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(at + (dx < 0 ? 1 : -1));
  });
  stage.addEventListener('pointercancel', e => on.delete(e.pointerId));
  box.addEventListener('close', () => on.clear());
}
