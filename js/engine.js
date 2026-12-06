/* ============================================================
 * 《樱色回声》 Sakura Echo —— 视觉小说引擎
 * 打字机对白 / 立绘演出 / 分支选项 / 好感判定 / 存档读档 /
 * CG回想 / 自动播放 / 快进 / 设置 / 花瓣特效 / 响应式
 * ============================================================ */
(function () {
  'use strict';

  /* ---------------- 常量与状态 ---------------- */
  const ASSET = {
    bg: (id) => `assets/bg/${id}.png`,
    char: (name, expr) => `assets/chars/cut/${name}_${expr}.png`,
    cg: (id) => `assets/cg/${id}.png`,
    bgm: (id) => `assets/bgm/${id}.mp3`
  };
  const CHAR_NAMES = { koharu: '樱井小春', mio: '早坂澪' };
  const EXPRS = { koharu: ['normal', 'shy', 'happy'], mio: ['normal', 'serious', 'shy'] };
  const CG_LIST = [
    { id: 'title', name: '樱色回声 · 主视觉', always: true },
    { id: 'koharu_end', name: '小春线 · 你画中的春天' },
    { id: 'mio_end', name: '澪线 · 书页间的春风' },
    { id: 'graduation', name: '普通结局 · 樱祭合影' }
  ];

  const S = {
    screen: 'title',
    label: null, idx: 0,
    vars: { koharu: 0, mio: 0 },
    chars: {},            // {koharu:{expr,pos}, mio:{...}}
    bg: null, bgm: null,
    playerName: '悠斗',
    chapterTitle: '',
    typing: false, typeTimer: null, fullText: '', shownText: '',
    waitingChoice: false, waitingEnding: false,
    auto: false, autoTimer: null, skip: false,
    hidden: false,
    currentPreview: ''
  };

  const CFG = Object.assign(
    { textSpeed: 28, bgmVolume: 0.55, autoDelay: 2200 },
    JSON.parse(localStorage.getItem('se_config') || '{}')
  );
  let UNLOCK = JSON.parse(localStorage.getItem('se_unlock') || '{}');

  /* ---------------- DOM ---------------- */
  const $ = (id) => document.getElementById(id);
  const el = {
    title: $('title-screen'), game: $('game-screen'), ending: $('ending-screen'),
    bgA: $('bg-a'), bgB: $('bg-b'),
    charLayer: $('char-layer'), cgLayer: $('cg-layer'),
    chapterCard: $('chapter-card'),
    dialog: $('dialog-box'), dName: $('dialog-name'), dText: $('dialog-text'), dNext: $('next-indicator'),
    choiceBox: $('choice-box'), toolbar: $('toolbar'),
    modal: $('modal'), modalContent: $('modal-content'),
    endBg: $('ending-bg'), endTitle: $('ending-title'), endText: $('ending-text'),
    petalsTitle: $('petals-title'), petalsGame: $('petals-game')
  };

  const bgmAudio = new Audio();
  bgmAudio.loop = true;
  let audioUnlocked = false;

  /* ---------------- 工具 ---------------- */
  function saveCfg() { localStorage.setItem('se_config', JSON.stringify(CFG)); }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function playerName() { return S.playerName || '悠斗'; }
  function fillName(text) { return text.replace(/悠斗/g, playerName()); }

  function playBGM(id) {
    if (S.bgm === id) return;
    S.bgm = id;
    if (!id) { bgmAudio.pause(); return; }
    bgmAudio.src = ASSET.bgm(id);
    bgmAudio.volume = CFG.bgmVolume;
    if (audioUnlocked) bgmAudio.play().catch(() => {});
  }
  document.addEventListener('pointerdown', () => {
    if (!audioUnlocked) {
      audioUnlocked = true;
      if (S.bgm) bgmAudio.play().catch(() => {});
    }
  }, { once: false });

  /* ---------------- 花瓣特效 ---------------- */
  function makePetals(canvas, count) {
    const ctx = canvas.getContext('2d');
    let W, H, parts = [];
    function resize() {
      W = canvas.width = canvas.clientWidth;
      H = canvas.height = canvas.clientHeight;
    }
    function spawn(init) {
      return {
        x: Math.random() * W,
        y: init ? Math.random() * H : -20,
        r: 4 + Math.random() * 7,
        vy: 0.4 + Math.random() * 0.9,
        vx: -0.3 - Math.random() * 0.6,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.02,
        sway: Math.random() * Math.PI * 2,
        alpha: 0.5 + Math.random() * 0.5
      };
    }
    resize();
    for (let i = 0; i < count; i++) parts.push(spawn(true));
    window.addEventListener('resize', resize);
    (function tick() {
      if (canvas.clientWidth && canvas.offsetParent !== null) {
        ctx.clearRect(0, 0, W, H);
        parts.forEach(p => {
          p.sway += 0.015;
          p.x += p.vx + Math.sin(p.sway) * 0.5;
          p.y += p.vy;
          p.rot += p.vr;
          if (p.y > H + 20 || p.x < -30) Object.assign(p, spawn(false), { x: Math.random() * W + 60 });
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = p.alpha;
          const g = ctx.createLinearGradient(0, -p.r, 0, p.r);
          g.addColorStop(0, '#ffe3ee');
          g.addColorStop(1, '#f7a8c4');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r, p.r * 0.62, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      }
      requestAnimationFrame(tick);
    })();
  }

  /* ---------------- 背景 / 立绘 / CG 渲染 ---------------- */
  let bgActive = el.bgA;
  function renderBG(id, instant) {
    if (!id) return;
    const next = bgActive === el.bgA ? el.bgB : el.bgA;
    next.style.backgroundImage = `url("${ASSET.bg(id)}")`;
    if (instant) {
      next.style.transition = 'none'; bgActive.style.transition = 'none';
      next.style.opacity = 1; bgActive.style.opacity = 0;
      requestAnimationFrame(() => { next.style.transition = ''; bgActive.style.transition = ''; });
    } else {
      next.style.opacity = 1; bgActive.style.opacity = 0;
    }
    bgActive = next;
    updateGamePetals(id);
  }
  let gamePetalsOn = false;
  function updateGamePetals(bgId) {
    const need = bgId === 'sakura_road' || bgId === 'night_sakura';
    if (need && !gamePetalsOn) { el.petalsGame.style.display = 'block'; gamePetalsOn = true; }
    if (!need) { el.petalsGame.style.display = 'none'; gamePetalsOn = false; }
  }

  function renderChars() {
    ['koharu', 'mio'].forEach(name => {
      let node = $('char-' + name);
      const info = S.chars[name];
      if (!info) {
        if (node) { node.classList.add('char-out'); setTimeout(() => node.remove(), 450); }
        return;
      }
      const src = ASSET.char(name, info.expr);
      if (!node) {
        node = document.createElement('img');
        node.id = 'char-' + name;
        node.className = 'char-sprite char-in';
        node.src = src;
        el.charLayer.appendChild(node);
        setTimeout(() => node.classList.remove('char-in'), 500);
      } else if (node.getAttribute('src') !== src) {
        node.style.opacity = 0.35;
        const img = new Image();
        img.onload = () => { node.src = src; node.style.opacity = ''; };
        img.src = src;
      }
      node.dataset.pos = info.pos || 'center';
    });
  }

  function highlightSpeaker(who) {
    ['koharu', 'mio'].forEach(name => {
      const node = $('char-' + name);
      if (!node) return;
      node.classList.toggle('dim', who !== name && who !== 'narr' ? true : (who === 'narr' ? false : false));
      if (who === 'narr') node.classList.remove('dim');
      else node.classList.toggle('dim', who !== name);
    });
  }

  function showCG(id) {
    if (!id) { el.cgLayer.classList.remove('visible'); return; }
    el.cgLayer.style.backgroundImage = `url("${ASSET.cg(id)}")`;
    el.cgLayer.classList.add('visible');
  }

  /* ---------------- 打字机 ---------------- */
  function typeText(text) {
    clearInterval(S.typeTimer);
    S.typing = true;
    S.fullText = text;
    S.shownText = '';
    el.dText.textContent = '';
    el.dNext.style.visibility = 'hidden';
    let i = 0;
    const speed = S.skip ? 4 : CFG.textSpeed;
    S.typeTimer = setInterval(() => {
      i++;
      el.dText.textContent = text.slice(0, i);
      if (i >= text.length) finishType();
    }, speed);
  }
  function finishType() {
    clearInterval(S.typeTimer);
    S.typing = false;
    el.dText.textContent = S.fullText;
    el.dNext.style.visibility = 'visible';
  }

  /* ---------------- 指令执行 ---------------- */
  function curLabel() { return STORY.labels[S.label]; }

  function run() {
    if (S.screen !== 'game') return;
    const cmds = curLabel();
    if (!cmds) { console.error('未知章节', S.label); return; }
    while (S.idx < cmds.length) {
      const c = cmds[S.idx];
      if (c.say) {
        renderSay(c);
        S.idx++;
        quickSave();
        return; // 阻塞等待点击
      }
      S.idx++;
      if (c.bg) renderBG(c.bg), S.bg = c.bg;
      else if (c.bgm !== undefined) playBGM(c.bgm);
      else if (c.show) {
        const prev = S.chars[c.show] || {};
        S.chars[c.show] = { expr: c.expr || prev.expr || 'normal', pos: c.pos || prev.pos || 'center' };
        renderChars();
      }
      else if (c.hide) { delete S.chars[c.hide]; renderChars(); }
      else if (c.chapter) { showChapter(c.chapter, c.title); S.chapterTitle = c.chapter + ' · ' + c.title; }
      else if (c.choice) { renderChoice(c.choice); return; }
      else if (c.goto) { S.label = c.goto; S.idx = 0; return run(); }
      else if (c.route) {
        const k = S.vars.koharu, m = S.vars.mio;
        if (k >= 4 && k > m) S.label = 'route_koharu';
        else if (m >= 4 && m > k) S.label = 'route_mio';
        else S.label = 'route_normal';
        S.idx = 0; return run();
      }
      else if (c.cg !== undefined) showCG(c.cg);
      else if (c.ending) { showEnding(c.ending); return; }
    }
  }

  function renderSay(c) {
    el.choiceBox.classList.remove('visible');
    el.dialog.classList.remove('hidden-ui');
    S.hidden = false;
    let name = '';
    if (c.say === 'koharu' || c.say === 'mio') name = CHAR_NAMES[c.say];
    else if (c.say === 'yuuto') name = playerName();
    else if (c.say === '???') name = '？？？';
    el.dName.textContent = name;
    el.dName.style.display = name ? '' : 'none';
    el.dName.dataset.who = c.say;
    highlightSpeaker(c.say);
    S.currentPreview = fillName(c.text).slice(0, 40);
    typeText(fillName(c.text));
    if (c.say === 'narr') { /* 旁白时立绘不变暗 */ }
  }

  function advance() {
    if (S.screen !== 'game' || S.waitingChoice || S.waitingEnding) return;
    if (S.typing) { finishType(); return; }
    run();
    if (S.auto) scheduleAuto();
  }

  function scheduleAuto() {
    clearTimeout(S.autoTimer);
    if (!S.auto) return;
    S.autoTimer = setTimeout(() => {
      if (S.auto && !S.typing && !S.waitingChoice && S.screen === 'game') advance();
      else if (S.auto) scheduleAuto();
    }, CFG.autoDelay);
  }

  function renderChoice(options) {
    S.waitingChoice = true;
    el.dNext.style.visibility = 'hidden';
    el.choiceBox.innerHTML = '';
    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.textContent = fillName(opt.text);
      btn.onclick = (e) => {
        e.stopPropagation();
        if (opt.add) Object.keys(opt.add).forEach(k => S.vars[k] = (S.vars[k] || 0) + opt.add[k]);
        S.waitingChoice = false;
        el.choiceBox.classList.remove('visible');
        if (opt.goto) { S.label = opt.goto; S.idx = 0; }
        run();
      };
      el.choiceBox.appendChild(btn);
    });
    el.choiceBox.classList.add('visible');
  }

  function showChapter(ch, title) {
    el.chapterCard.innerHTML = `<div class="chapter-jp">${esc(ch)}</div><div class="chapter-name">${esc(title)}</div><div class="chapter-line"></div>`;
    el.chapterCard.classList.add('visible');
    setTimeout(() => el.chapterCard.classList.remove('visible'), 2400);
  }

  /* ---------------- 结局 ---------------- */
  function showEnding(ed) {
    S.waitingEnding = true;
    UNLOCK[ed.cg] = true;
    localStorage.setItem('se_unlock', JSON.stringify(UNLOCK));
    playBGM('love');
    el.endBg.style.backgroundImage = `url("${ASSET.cg(ed.cg)}")`;
    el.endTitle.textContent = ed.title;
    el.endText.textContent = fillName(ed.text);
    switchScreen('ending');
    localStorage.removeItem('se_auto');
    S.waitingEnding = false;
  }

  /* ---------------- 存档 ---------------- */
  function snapshot() {
    return {
      label: S.label, idx: S.idx, vars: S.vars, chars: S.chars,
      bg: S.bg, bgm: S.bgm, playerName: S.playerName,
      chapterTitle: S.chapterTitle, preview: S.currentPreview,
      time: new Date().toLocaleString('zh-CN', { hour12: false })
    };
  }
  function quickSave() {
    if (S.label) localStorage.setItem('se_auto', JSON.stringify(snapshot()));
  }
  function restore(data) {
    stopAuto();
    S.label = data.label; S.idx = data.idx;
    S.vars = data.vars; S.chars = data.chars || {};
    S.bg = data.bg; S.playerName = data.playerName || '悠斗';
    S.chapterTitle = data.chapterTitle || '';
    S.waitingChoice = false; S.waitingEnding = false;
    switchScreen('game');
    el.charLayer.innerHTML = '';
    renderChars();
    if (S.bg) renderBG(S.bg, true);
    S.bgm = null; playBGM(data.bgm);
    showCG(null);
    el.dialog.classList.remove('hidden-ui');
    run();
  }
  function saveSlot(i) {
    localStorage.setItem('se_save_' + i, JSON.stringify(snapshot()));
    closeModal();
  }

  /* ---------------- 弹窗：存档/读档/设置/回想/名字 ---------------- */
  function openModal(html) {
    el.modalContent.innerHTML = html;
    el.modal.classList.add('visible');
  }
  function closeModal() { el.modal.classList.remove('visible'); }

  function slotHTML(mode) {
    let rows = '';
    for (let i = 1; i <= 6; i++) {
      const raw = localStorage.getItem('se_save_' + i);
      const d = raw ? JSON.parse(raw) : null;
      rows += `<div class="slot ${d ? '' : 'empty'}" data-slot="${i}">
        <div class="slot-no">${String(i).padStart(2, '0')}</div>
        <div class="slot-info">
          <div class="slot-chapter">${d ? esc(d.chapterTitle || '未知章节') : '—— 空存档 ——'}</div>
          <div class="slot-preview">${d ? esc(d.preview || '') : ''}</div>
          <div class="slot-time">${d ? d.time : ''}</div>
        </div></div>`;
    }
    return `<div class="modal-title">${mode === 'save' ? '保存进度' : '读取进度'}</div>
      <div class="slot-list">${rows}</div>
      <button class="modal-close" onclick="SE.closeModal()">关闭</button>`;
  }
  function openSlots(mode) {
    openModal(slotHTML(mode));
    el.modalContent.querySelectorAll('.slot').forEach(node => {
      node.onclick = () => {
        const i = node.dataset.slot;
        if (mode === 'save') {
          if (!S.label) return;
          saveSlot(i);
        } else {
          const raw = localStorage.getItem('se_save_' + i);
          if (raw) { closeModal(); restore(JSON.parse(raw)); }
        }
      };
    });
  }

  function openConfig() {
    openModal(`<div class="modal-title">设置</div>
      <div class="cfg-row"><span>文字速度</span>
        <input id="cfg-speed" type="range" min="8" max="80" value="${CFG.textSpeed}">
        <span id="cfg-speed-v">${CFG.textSpeed}ms</span></div>
      <div class="cfg-row"><span>音乐音量</span>
        <input id="cfg-vol" type="range" min="0" max="100" value="${Math.round(CFG.bgmVolume * 100)}">
        <span id="cfg-vol-v">${Math.round(CFG.bgmVolume * 100)}%</span></div>
      <div class="cfg-row"><span>自动播放间隔</span>
        <input id="cfg-auto" type="range" min="800" max="6000" step="200" value="${CFG.autoDelay}">
        <span id="cfg-auto-v">${(CFG.autoDelay / 1000).toFixed(1)}s</span></div>
      <button class="modal-close" onclick="SE.closeModal()">关闭</button>`);
    $('cfg-speed').oninput = (e) => { CFG.textSpeed = +e.target.value; $('cfg-speed-v').textContent = CFG.textSpeed + 'ms'; saveCfg(); };
    $('cfg-vol').oninput = (e) => { CFG.bgmVolume = e.target.value / 100; bgmAudio.volume = CFG.bgmVolume; $('cfg-vol-v').textContent = e.target.value + '%'; saveCfg(); };
    $('cfg-auto').oninput = (e) => { CFG.autoDelay = +e.target.value; $('cfg-auto-v').textContent = (CFG.autoDelay / 1000).toFixed(1) + 's'; saveCfg(); };
  }

  function openGallery() {
    const cards = CG_LIST.map(cg => {
      const unlocked = cg.always || UNLOCK[cg.id];
      return `<div class="cg-card ${unlocked ? '' : 'locked'}" data-cg="${unlocked ? cg.id : ''}">
        ${unlocked
          ? `<img src="${ASSET.cg(cg.id)}" alt="${cg.name}"><div class="cg-name">${cg.name}</div>`
          : `<div class="cg-lock">🔒<br>未解锁</div>`}
      </div>`;
    }).join('');
    openModal(`<div class="modal-title">CG 回想</div><div class="cg-grid">${cards}</div>
      <button class="modal-close" onclick="SE.closeModal()">关闭</button>`);
    el.modalContent.querySelectorAll('.cg-card').forEach(node => {
      const id = node.dataset.cg;
      if (!id) return;
      node.onclick = () => {
        openModal(`<img class="cg-full" src="${ASSET.cg(id)}">
          <button class="modal-close" onclick="SE.closeModal()">关闭</button>`);
      };
    });
  }

  function openNameInput() {
    openModal(`<div class="modal-title">新的开始</div>
      <div class="name-tip">为主角取一个名字吧（默认：悠斗）</div>
      <input id="name-input" maxlength="8" placeholder="悠斗" value="">
      <button class="modal-close primary" id="name-ok">开始游戏</button>
      <button class="modal-close" onclick="SE.closeModal()">返回</button>`);
    $('name-ok').onclick = () => {
      const v = $('name-input').value.trim();
      S.playerName = v || '悠斗';
      closeModal();
      newGame();
    };
  }

  /* ---------------- 流程控制 ---------------- */
  function switchScreen(name) {
    S.screen = name;
    el.title.classList.toggle('visible', name === 'title');
    el.game.classList.toggle('visible', name === 'game');
    el.ending.classList.toggle('visible', name === 'ending');
    if (name !== 'game') stopAuto();
  }

  function newGame() {
    S.label = STORY.start; S.idx = 0;
    S.vars = { koharu: 0, mio: 0 };
    S.chars = {}; S.bg = null; S.chapterTitle = '';
    S.waitingChoice = false; S.waitingEnding = false;
    el.charLayer.innerHTML = '';
    switchScreen('game');
    playBGM(null);
    showCG(null);
    run();
  }

  function toTitle() {
    stopAuto();
    switchScreen('title');
    playBGM('title');
  }

  function stopAuto() {
    S.auto = false; S.skip = false;
    clearTimeout(S.autoTimer);
    $('btn-auto').classList.remove('active');
    $('btn-skip').classList.remove('active');
  }

  /* ---------------- 事件绑定 ---------------- */
  $('btn-start').onclick = openNameInput;
  $('btn-continue').onclick = () => {
    const raw = localStorage.getItem('se_auto');
    if (raw) restore(JSON.parse(raw));
  };
  $('btn-load').onclick = () => openSlots('load');
  $('btn-gallery').onclick = openGallery;
  $('btn-config').onclick = openConfig;

  $('t-save').onclick = (e) => { e.stopPropagation(); openSlots('save'); };
  $('t-load').onclick = (e) => { e.stopPropagation(); openSlots('load'); };
  $('t-config').onclick = (e) => { e.stopPropagation(); openConfig(); };
  $('t-title').onclick = (e) => { e.stopPropagation(); quickSave(); toTitle(); };
  $('btn-auto').onclick = (e) => {
    e.stopPropagation();
    S.auto = !S.auto;
    $('btn-auto').classList.toggle('active', S.auto);
    if (S.auto) scheduleAuto(); else clearTimeout(S.autoTimer);
  };
  $('btn-skip').onclick = (e) => {
    e.stopPropagation();
    S.skip = !S.skip;
    $('btn-skip').classList.toggle('active', S.skip);
    if (S.skip) { S.auto = true; CFG.autoDelay = 260; $('btn-auto').classList.add('active'); scheduleAuto(); }
    else { stopAuto(); }
  };
  $('t-hide').onclick = (e) => {
    e.stopPropagation();
    S.hidden = !S.hidden;
    el.dialog.classList.toggle('hidden-ui', S.hidden);
    el.toolbar.classList.toggle('hidden-ui', S.hidden);
  };

  el.game.addEventListener('click', (e) => {
    if (e.target.closest('#toolbar') || e.target.closest('#choice-box') || e.target.closest('#modal')) return;
    if (S.hidden) { S.hidden = false; el.dialog.classList.remove('hidden-ui'); el.toolbar.classList.remove('hidden-ui'); return; }
    advance();
  });
  el.modal.addEventListener('click', (e) => { if (e.target === el.modal) closeModal(); });

  $('end-restart').onclick = () => { openNameInput(); };
  $('end-title-btn').onclick = toTitle;

  document.addEventListener('keydown', (e) => {
    if (S.screen !== 'game') return;
    if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); advance(); }
    if (e.key === 'Control') { S.skip = true; }
  });
  document.addEventListener('keyup', (e) => {
    if (e.key === 'Control') S.skip = false;
  });

  /* ---------------- 启动 ---------------- */
  // 预加载立绘与背景
  Object.keys(EXPRS).forEach(n => EXPRS[n].forEach(ex => { const i = new Image(); i.src = ASSET.char(n, ex); }));
  ['sakura_road', 'classroom', 'artroom', 'library', 'rooftop', 'night_sakura', 'festival'].forEach(b => { const i = new Image(); i.src = ASSET.bg(b); });

  makePetals(el.petalsTitle, 26);
  makePetals(el.petalsGame, 16);
  el.petalsGame.style.display = 'none';

  $('btn-continue').classList.toggle('disabled', !localStorage.getItem('se_auto'));
  switchScreen('title');
  playBGM('title');

  // 暴露给弹窗内联事件
  window.SE = { closeModal };
})();
