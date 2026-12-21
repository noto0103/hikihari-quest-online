// 自動生成ファイル（scripts/build-single.mjs）。直接編集しないでください。
const STATIC_FILES = {"/":["text/html; charset=utf-8","<!DOCTYPE html>\n<html lang=\"ja\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no\">\n<title>ひっぱりクエスト オンライン</title>\n<meta name=\"description\" content=\"最大3人オンライン協力。引っ張って弾いて敵を倒す協力ゲーム。\">\n<link rel=\"stylesheet\" href=\"/styles.css\">\n</head>\n<body>\n<header class=\"topbar\">\n  <h1>ひっぱりクエスト <span class=\"online-tag\">オンライン</span></h1>\n  <span id=\"soundBtns\"></span>\n  <button id=\"homeBtn\" class=\"ghost-btn\" type=\"button\">トップへ</button>\n</header>\n\n<main id=\"app\">\n  <section id=\"screen-home\" class=\"screen\">\n    <p class=\"lead\">最大3人で協力！引っ張って弾いて、<br>味方に当ててコンボ、ボスを倒そう。</p>\n    <div class=\"card\">\n      <h2>オンライン協力</h2>\n      <label class=\"field\">あなたの名前\n        <input id=\"nameInput\" type=\"text\" maxlength=\"12\" placeholder=\"なまえ（12文字まで）\" autocomplete=\"off\">\n      </label>\n      <button id=\"createRoomBtn\" class=\"primary-btn\" type=\"button\">部屋を作る</button>\n      <div class=\"join-row\">\n        <input id=\"joinCode\" type=\"text\" maxlength=\"6\" placeholder=\"部屋コード\" autocomplete=\"off\" autocapitalize=\"characters\">\n        <button id=\"joinRoomBtn\" class=\"secondary-btn\" type=\"button\">部屋に入る</button>\n      </div>\n      <p class=\"hint\">1人でも開始できます。足りない味方はCPUが補います。</p>\n      <button id=\"resumeBtn\" class=\"ghost-btn hidden\" type=\"button\">前回の部屋に戻る</button>\n    </div>\n    <div class=\"card rules\">\n      <h2>ルール</h2>\n      <ul>\n        <li>自分の番に画面を引っ張って離すと、その逆方向へ飛びます。</li>\n        <li>敵に当たるとダメージ。壁で跳ね返ります。</li>\n        <li>味方に当たると友情コンボ（爆発／ビーム／回復）。</li>\n        <li>全員の番が終わると敵ターン。ボスは全体攻撃。</li>\n        <li>全3ステージ。最後のボスを倒せばクリア。</li>\n      </ul>\n    </div>\n  </section>\n\n  <section id=\"screen-lobby\" class=\"screen hidden\">\n    <div class=\"card\">\n      <h2>対戦部屋</h2>\n      <p class=\"room-code-label\">部屋コード</p>\n      <p id=\"roomCode\" class=\"room-code\">------</p>\n      <label class=\"field\">招待リンク\n        <input id=\"inviteLink\" type=\"text\" readonly>\n      </label>\n      <button id=\"copyLinkBtn\" class=\"secondary-btn\" type=\"button\">招待リンクをコピー</button>\n      <p id=\"copyMsg\" class=\"hint\" aria-live=\"polite\"></p>\n      <div id=\"lobbyPlayers\" class=\"lobby-players\"></div>\n      <p id=\"lobbyStatus\" class=\"status\" aria-live=\"polite\"></p>\n      <button id=\"readyBtn\" class=\"primary-btn\" type=\"button\">じゅんびOK</button>\n      <button id=\"startBtn\" class=\"primary-btn hidden\" type=\"button\">冒険を開始する</button>\n      <button id=\"leaveBtn\" class=\"ghost-btn\" type=\"button\">部屋を出る</button>\n    </div>\n  </section>\n\n  <section id=\"screen-game\" class=\"screen hidden\">\n    <div class=\"game-head\">\n      <span id=\"stageLabel\" class=\"stage-label\">ステージ1</span>\n      <span id=\"turnLabel\" class=\"turn-label\"></span>\n    </div>\n    <div id=\"partyRow\" class=\"party-row\"></div>\n    <div class=\"field-wrap\">\n      <canvas id=\"field\" width=\"360\" height=\"520\"></canvas>\n      <div id=\"powerWrap\" class=\"power-wrap hidden\"><div id=\"powerFill\"></div></div>\n    </div>\n    <p id=\"logLine\" class=\"log-line\" aria-live=\"polite\"></p>\n    <div id=\"resultBox\" class=\"result-box hidden\">\n      <p id=\"resultText\" class=\"result-text\"></p>\n      <button id=\"rematchBtn\" class=\"primary-btn\" type=\"button\">もう一度冒険する</button>\n      <p id=\"rematchStatus\" class=\"status\"></p>\n    </div>\n  </section>\n\n  <p id=\"errorMsg\" class=\"error-msg hidden\" role=\"alert\"></p>\n</main>\n<footer class=\"footer\"><p>名前以外の個人情報は扱いません。チャット機能はありません。</p></footer>\n<script type=\"module\" src=\"/app.js\"></script>\n</body>\n</html>\n"],"/index.html":["text/html; charset=utf-8","<!DOCTYPE html>\n<html lang=\"ja\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no\">\n<title>ひっぱりクエスト オンライン</title>\n<meta name=\"description\" content=\"最大3人オンライン協力。引っ張って弾いて敵を倒す協力ゲーム。\">\n<link rel=\"stylesheet\" href=\"/styles.css\">\n</head>\n<body>\n<header class=\"topbar\">\n  <h1>ひっぱりクエスト <span class=\"online-tag\">オンライン</span></h1>\n  <span id=\"soundBtns\"></span>\n  <button id=\"homeBtn\" class=\"ghost-btn\" type=\"button\">トップへ</button>\n</header>\n\n<main id=\"app\">\n  <section id=\"screen-home\" class=\"screen\">\n    <p class=\"lead\">最大3人で協力！引っ張って弾いて、<br>味方に当ててコンボ、ボスを倒そう。</p>\n    <div class=\"card\">\n      <h2>オンライン協力</h2>\n      <label class=\"field\">あなたの名前\n        <input id=\"nameInput\" type=\"text\" maxlength=\"12\" placeholder=\"なまえ（12文字まで）\" autocomplete=\"off\">\n      </label>\n      <button id=\"createRoomBtn\" class=\"primary-btn\" type=\"button\">部屋を作る</button>\n      <div class=\"join-row\">\n        <input id=\"joinCode\" type=\"text\" maxlength=\"6\" placeholder=\"部屋コード\" autocomplete=\"off\" autocapitalize=\"characters\">\n        <button id=\"joinRoomBtn\" class=\"secondary-btn\" type=\"button\">部屋に入る</button>\n      </div>\n      <p class=\"hint\">1人でも開始できます。足りない味方はCPUが補います。</p>\n      <button id=\"resumeBtn\" class=\"ghost-btn hidden\" type=\"button\">前回の部屋に戻る</button>\n    </div>\n    <div class=\"card rules\">\n      <h2>ルール</h2>\n      <ul>\n        <li>自分の番に画面を引っ張って離すと、その逆方向へ飛びます。</li>\n        <li>敵に当たるとダメージ。壁で跳ね返ります。</li>\n        <li>味方に当たると友情コンボ（爆発／ビーム／回復）。</li>\n        <li>全員の番が終わると敵ターン。ボスは全体攻撃。</li>\n        <li>全3ステージ。最後のボスを倒せばクリア。</li>\n      </ul>\n    </div>\n  </section>\n\n  <section id=\"screen-lobby\" class=\"screen hidden\">\n    <div class=\"card\">\n      <h2>対戦部屋</h2>\n      <p class=\"room-code-label\">部屋コード</p>\n      <p id=\"roomCode\" class=\"room-code\">------</p>\n      <label class=\"field\">招待リンク\n        <input id=\"inviteLink\" type=\"text\" readonly>\n      </label>\n      <button id=\"copyLinkBtn\" class=\"secondary-btn\" type=\"button\">招待リンクをコピー</button>\n      <p id=\"copyMsg\" class=\"hint\" aria-live=\"polite\"></p>\n      <div id=\"lobbyPlayers\" class=\"lobby-players\"></div>\n      <p id=\"lobbyStatus\" class=\"status\" aria-live=\"polite\"></p>\n      <button id=\"readyBtn\" class=\"primary-btn\" type=\"button\">じゅんびOK</button>\n      <button id=\"startBtn\" class=\"primary-btn hidden\" type=\"button\">冒険を開始する</button>\n      <button id=\"leaveBtn\" class=\"ghost-btn\" type=\"button\">部屋を出る</button>\n    </div>\n  </section>\n\n  <section id=\"screen-game\" class=\"screen hidden\">\n    <div class=\"game-head\">\n      <span id=\"stageLabel\" class=\"stage-label\">ステージ1</span>\n      <span id=\"turnLabel\" class=\"turn-label\"></span>\n    </div>\n    <div id=\"partyRow\" class=\"party-row\"></div>\n    <div class=\"field-wrap\">\n      <canvas id=\"field\" width=\"360\" height=\"520\"></canvas>\n      <div id=\"powerWrap\" class=\"power-wrap hidden\"><div id=\"powerFill\"></div></div>\n    </div>\n    <p id=\"logLine\" class=\"log-line\" aria-live=\"polite\"></p>\n    <div id=\"resultBox\" class=\"result-box hidden\">\n      <p id=\"resultText\" class=\"result-text\"></p>\n      <button id=\"rematchBtn\" class=\"primary-btn\" type=\"button\">もう一度冒険する</button>\n      <p id=\"rematchStatus\" class=\"status\"></p>\n    </div>\n  </section>\n\n  <p id=\"errorMsg\" class=\"error-msg hidden\" role=\"alert\"></p>\n</main>\n<footer class=\"footer\"><p>名前以外の個人情報は扱いません。チャット機能はありません。</p></footer>\n<script type=\"module\" src=\"/app.js\"></script>\n</body>\n</html>\n"],"/styles.css":["text/css; charset=utf-8","* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }\nhtml, body { margin: 0; padding: 0; }\nbody {\n  font-family: \"Hiragino Kaku Gothic ProN\", \"Hiragino Sans\", \"Noto Sans JP\", sans-serif;\n  background: #eef6e9; color: #22252a; line-height: 1.55; overflow-x: hidden;\n  touch-action: manipulation;\n}\n.topbar {\n  display: flex; align-items: center; gap: 6px;\n  padding: 6px 12px; background: #23402f; color: #fff;\n}\n.topbar h1 { font-size: 16px; margin: 0; flex: 1; white-space: nowrap; }\n.online-tag { background: #e4572e; color: #fff; font-size: 11px; border-radius: 999px; padding: 2px 8px; vertical-align: middle; }\n#soundBtns { display: flex; gap: 4px; }\n#soundBtns button {\n  padding: 4px 8px; border-radius: 999px; font-size: 11px; cursor: pointer;\n  border: 1px solid rgba(255,255,255,.5); background: transparent; color: #fff;\n}\nmain { max-width: 480px; margin: 0 auto; padding: 10px 10px 16px; }\n.hidden { display: none !important; }\n.lead { font-size: 16px; font-weight: 700; text-align: center; margin: 6px 0 14px; }\n.card { background: #fff; border: 2px solid #cfdec4; border-radius: 16px; padding: 16px; margin-bottom: 14px; }\n.card h2 { margin: 0 0 12px; font-size: 19px; }\n.field { display: block; font-size: 14px; font-weight: 700; margin-bottom: 12px; }\n.field input, .join-row input {\n  display: block; width: 100%; margin-top: 6px; padding: 12px;\n  font-size: 17px; border: 2px solid #b3c4a4; border-radius: 10px; background: #fffef6;\n}\n.join-row { display: flex; gap: 8px; margin-top: 12px; }\n.join-row input { flex: 1; margin-top: 0; text-transform: uppercase; letter-spacing: .2em; text-align: center; }\n.primary-btn, .secondary-btn, .ghost-btn {\n  display: block; width: 100%; padding: 13px; margin-top: 10px;\n  font-size: 17px; font-weight: 800; border-radius: 12px; cursor: pointer; border: 2px solid transparent;\n}\n.primary-btn { background: #e4572e; color: #fff; }\n.primary-btn:disabled { background: #c9c2ae; }\n.secondary-btn { background: #fff; color: #23402f; border-color: #23402f; width: auto; padding: 11px 16px; margin-top: 0; white-space: nowrap; }\n.ghost-btn { background: transparent; color: inherit; border-color: #b3c4a4; font-size: 15px; padding: 9px; }\n.topbar .ghost-btn { width: auto; margin: 0; color: #fff; border-color: rgba(255,255,255,.5); font-size: 13px; padding: 6px 10px; }\n.hint { font-size: 13px; color: #66705c; margin: 10px 0 0; }\n.status { font-size: 15px; font-weight: 700; text-align: center; min-height: 1.5em; }\n.rules ul { margin: 0; padding-left: 20px; font-size: 15px; }\n.room-code-label { text-align: center; margin: 0; font-size: 13px; color: #66705c; }\n.room-code { text-align: center; font-size: 38px; font-weight: 900; letter-spacing: .25em; margin: 2px 0 12px; color: #23402f; }\n.lobby-players { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 14px 0 6px; }\n.lobby-player { border: 2px solid #cfdec4; border-radius: 12px; padding: 10px 6px; text-align: center; background: #fffef6; min-height: 86px; }\n.lobby-player .pname { font-size: 15px; font-weight: 800; word-break: break-all; }\n.lobby-player .pchar { font-size: 12px; font-weight: 800; }\n.lobby-player .pstate { font-size: 12px; color: #66705c; }\n.lobby-player.ready { border-color: #2e933c; background: #eef8ee; }\n.lobby-player.empty { color: #a4ad97; display: flex; align-items: center; justify-content: center; font-size: 13px; }\n.error-msg { background: #fdecea; border: 2px solid #d9534f; color: #8c2b28; border-radius: 12px; padding: 12px 14px; font-weight: 700; }\n.game-head { display: flex; gap: 8px; align-items: center; font-weight: 800; font-size: 14px; margin-bottom: 6px; }\n.stage-label { background: #23402f; color: #fff; border-radius: 8px; padding: 3px 10px; }\n.turn-label { color: #e4572e; }\n.party-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-bottom: 6px; }\n.party-chip { background: #fff; border: 2px solid #cfdec4; border-radius: 10px; padding: 4px 6px; font-size: 12px; font-weight: 700; text-align: center; }\n.party-chip.turn { border-color: #e4572e; box-shadow: 0 0 0 2px rgba(228,87,46,.25); }\n.party-chip.dead { opacity: .45; }\n.party-chip .hpbar { height: 7px; background: #e3ddcc; border-radius: 999px; overflow: hidden; margin-top: 3px; }\n.party-chip .hpfill { height: 100%; background: #2e933c; }\n.party-chip .hpfill.low { background: #d9534f; }\n.field-wrap { position: relative; }\n#field {\n  display: block; width: 100%; height: auto; aspect-ratio: 360 / 520;\n  max-height: calc(100dvh - 215px); margin: 0 auto;\n  border: 3px solid #23402f; border-radius: 14px; background: #bfe3f2;\n  touch-action: none;\n}\n.power-wrap {\n  position: absolute; left: 10px; right: 10px; bottom: 10px; height: 14px;\n  background: rgba(255,255,255,.75); border: 2px solid #23402f; border-radius: 999px; overflow: hidden;\n}\n#powerFill { height: 100%; width: 0; background: linear-gradient(90deg, #2e933c, #ffd166, #d9534f); }\n.log-line { font-size: 14px; font-weight: 700; text-align: center; min-height: 1.5em; margin: 6px 0 0; }\n.result-box { text-align: center; margin-top: 8px; }\n.result-text { font-size: 26px; font-weight: 900; color: #e4572e; margin: 6px 0; }\n.footer { text-align: center; font-size: 13px; color: #66705c; padding: 0 12px 20px; }\n@media (max-width: 600px) { .footer { display: none; } main { padding: 8px 8px 10px; } }\n"],"/app.js":["text/javascript; charset=utf-8","import { FIELD, PLAYER_R, CHARACTERS } from \"/game.js\";\n\nconst $ = (id) => document.getElementById(id);\nconst screens = [\"home\", \"lobby\", \"game\"];\nfunction showScreen(name) {\n  for (const s of screens) $(\"screen-\" + s).classList.toggle(\"hidden\", s !== name);\n  window.scrollTo({ top: 0 });\n}\nfunction showError(message) {\n  const el = $(\"errorMsg\");\n  el.textContent = message;\n  el.classList.remove(\"hidden\");\n  clearTimeout(showError._t);\n  showError._t = setTimeout(() => el.classList.add(\"hidden\"), 6000);\n}\nfunction escapeHtml(s) {\n  return String(s).replace(/[&<>\"']/g, (c) => ({ \"&\": \"&amp;\", \"<\": \"&lt;\", \">\": \"&gt;\", '\"': \"&quot;\", \"'\": \"&#39;\" }[c]));\n}\n\n// ---- サウンド（Web Audio合成） ----\nlet audioCtx = null;\nlet soundOn = localStorage.getItem(\"hikihari-sound\") !== \"off\";\nlet bgmOn = localStorage.getItem(\"hikihari-bgm\") !== \"off\";\nfunction ensureAudio() {\n  if (!soundOn && !bgmOn) return null;\n  if (!audioCtx) { try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }\n  if (audioCtx.state === \"suspended\") audioCtx.resume();\n  return audioCtx;\n}\nfunction tone(freq, dur = 0.12, type = \"sine\", vol = 0.14, delay = 0, slideTo = null) {\n  if (!soundOn) return;\n  const ctx = ensureAudio(); if (!ctx) return;\n  const t = ctx.currentTime + delay;\n  const osc = ctx.createOscillator(), gain = ctx.createGain();\n  osc.type = type; osc.frequency.setValueAtTime(freq, t);\n  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);\n  gain.gain.setValueAtTime(vol, t);\n  gain.gain.exponentialRampToValueAtTime(0.001, t + dur);\n  osc.connect(gain).connect(ctx.destination);\n  osc.start(t); osc.stop(t + dur + 0.02);\n}\nfunction noiseBurst(dur = 0.15, vol = 0.2, delay = 0, freq = 900) {\n  if (!soundOn) return;\n  const ctx = ensureAudio(); if (!ctx) return;\n  const t = ctx.currentTime + delay;\n  const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);\n  const data = buf.getChannelData(0);\n  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);\n  const src = ctx.createBufferSource(); src.buffer = buf;\n  const filter = ctx.createBiquadFilter(); filter.type = \"lowpass\"; filter.frequency.value = freq;\n  const gain = ctx.createGain(); gain.gain.value = vol;\n  src.connect(filter).connect(gain).connect(ctx.destination);\n  src.start(t);\n}\nconst sfx = {\n  click: () => tone(660, 0.06, \"triangle\", 0.08),\n  launch: () => tone(300, 0.35, \"sine\", 0.16, 0, 900),\n  wall: () => tone(180, 0.07, \"square\", 0.05),\n  hit: () => { noiseBurst(0.14, 0.22); tone(150, 0.14, \"sine\", 0.2, 0, 70); },\n  combo: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.16, \"sine\", 0.15, i * 0.08)),\n  heal: () => [523, 659, 784].forEach((f, i) => tone(f, 0.2, \"sine\", 0.12, i * 0.1)),\n  down: () => tone(500, 0.4, \"triangle\", 0.14, 0, 120),\n  hurt: () => tone(220, 0.25, \"sawtooth\", 0.09, 0, 140),\n  clear: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, \"triangle\", 0.16, i * 0.13)),\n  win: () => [523, 523, 659, 784, 1047].forEach((f, i) => tone(f, i === 4 ? 0.55 : 0.16, \"triangle\", 0.17, i * 0.15)),\n  lose: () => [494, 440, 392, 330].forEach((f, i) => tone(f, 0.3, \"triangle\", 0.13, i * 0.22)),\n};\n// BGM：明るいループ（コード＋プラック＋軽いキック）\nlet bgmTimer = null, bgmStep = 0, bgmNext = 0;\nconst BGM_CHORDS = [\n  { bass: 130.8, notes: [261.6, 329.6, 392.0] },\n  { bass: 98.0, notes: [246.9, 293.7, 392.0] },\n  { bass: 110.0, notes: [220.0, 261.6, 329.6] },\n  { bass: 87.3, notes: [174.6, 220.0, 261.6] },\n];\nfunction bgmTone(freq, at, dur, type, vol) {\n  const ctx = audioCtx; if (!ctx) return;\n  const osc = ctx.createOscillator(), gain = ctx.createGain(), filter = ctx.createBiquadFilter();\n  osc.type = type; osc.frequency.value = freq;\n  filter.type = \"lowpass\"; filter.frequency.value = 2200;\n  gain.gain.setValueAtTime(0.0001, at);\n  gain.gain.exponentialRampToValueAtTime(vol, at + 0.04);\n  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);\n  osc.connect(filter).connect(gain).connect(ctx.destination);\n  osc.start(at); osc.stop(at + dur + 0.05);\n}\nfunction scheduleBgm() {\n  const ctx = audioCtx; if (!ctx || !bgmOn) return;\n  const beat = 60 / 132;\n  while (bgmNext < ctx.currentTime + 0.6) {\n    const chord = BGM_CHORDS[Math.floor(bgmStep / 4) % 4];\n    const inBar = bgmStep % 4;\n    const at = Math.max(bgmNext, ctx.currentTime + 0.02);\n    if (inBar === 0) { chord.notes.forEach((f) => bgmTone(f * 2, at, beat * 2.4, \"triangle\", 0.03)); bgmTone(chord.bass, at, beat * 1.6, \"sine\", 0.09); }\n    if (inBar === 2) bgmTone(chord.bass * 1.5, at, beat, \"sine\", 0.05);\n    if (Math.random() < 0.6) bgmTone(chord.notes[Math.floor(Math.random() * 3)] * 4, at + beat / 2, beat * 0.8, \"sine\", 0.028);\n    bgmNext += beat; bgmStep++;\n  }\n}\nfunction startBgm() {\n  if (!bgmOn || bgmTimer) return;\n  const ctx = ensureAudio(); if (!ctx) return;\n  bgmNext = ctx.currentTime + 0.1;\n  bgmTimer = setInterval(scheduleBgm, 250);\n  scheduleBgm();\n}\nfunction stopBgm() { if (bgmTimer) clearInterval(bgmTimer); bgmTimer = null; }\ndocument.addEventListener(\"pointerdown\", () => { ensureAudio(); startBgm(); });\ndocument.addEventListener(\"click\", (e) => { if (e.target.closest(\"button\")) sfx.click(); });\nconst bgmBtn = document.createElement(\"button\");\nconst soundBtn = document.createElement(\"button\");\nfunction renderSoundBtns() {\n  bgmBtn.textContent = bgmOn ? \"BGM ON\" : \"BGM OFF\";\n  soundBtn.textContent = soundOn ? \"音 ON\" : \"音 OFF\";\n}\nbgmBtn.onclick = () => { bgmOn = !bgmOn; localStorage.setItem(\"hikihari-bgm\", bgmOn ? \"on\" : \"off\"); renderSoundBtns(); if (bgmOn) startBgm(); else stopBgm(); };\nsoundBtn.onclick = () => { soundOn = !soundOn; localStorage.setItem(\"hikihari-sound\", soundOn ? \"on\" : \"off\"); renderSoundBtns(); if (soundOn) sfx.combo(); };\n$(\"soundBtns\").append(bgmBtn, soundBtn);\nrenderSoundBtns();\n\n// ---- オンライン接続 ----\nlet online = null; // { code, token, slot, name, ws, intentionalClose, reconnects }\nlet state = null;\nlet anim = null; // { slot, frames, events, startAt, doneEvents:Set }\nlet effects = []; // { x, y, text, color, until }\n\nfunction saveSession() {\n  if (online) localStorage.setItem(\"hikihari-online\", JSON.stringify({ code: online.code, token: online.token, slot: online.slot, name: online.name, at: Date.now() }));\n}\nfunction loadSession() {\n  try {\n    const s = JSON.parse(localStorage.getItem(\"hikihari-online\") || \"null\");\n    if (s && Date.now() - s.at < 2 * 60 * 60 * 1000) return s;\n  } catch {}\n  return null;\n}\nasync function createRoom(name) {\n  const res = await fetch(\"/api/rooms\", { method: \"POST\", headers: { \"content-type\": \"application/json\" }, body: JSON.stringify({ name }) });\n  const data = await res.json().catch(() => ({}));\n  if (!res.ok) throw new Error(data.error || \"部屋を作れませんでした。\");\n  return data;\n}\nasync function joinRoom(code, name) {\n  const res = await fetch(`/api/rooms/${encodeURIComponent(code)}/join`, { method: \"POST\", headers: { \"content-type\": \"application/json\" }, body: JSON.stringify({ name }) });\n  const data = await res.json().catch(() => ({}));\n  if (!res.ok) throw new Error(data.error || \"部屋に入れませんでした。\");\n  return data;\n}\nfunction connect(session) {\n  stopOnline();\n  online = { ...session, ws: null, intentionalClose: false, reconnects: 0 };\n  openWs();\n}\nfunction openWs() {\n  const proto = location.protocol === \"https:\" ? \"wss:\" : \"ws:\";\n  const ws = new WebSocket(`${proto}//${location.host}/ws?room=${online.code}&token=${online.token}`);\n  online.ws = ws;\n  ws.addEventListener(\"open\", () => { online.reconnects = 0; });\n  ws.addEventListener(\"message\", (e) => { try { handleMessage(JSON.parse(e.data)); } catch {} });\n  ws.addEventListener(\"close\", () => {\n    if (!online || online.intentionalClose) return;\n    if (online.reconnects >= 8) { showError(\"接続が切れました。トップから前回の部屋に戻ってください。\"); return; }\n    online.reconnects++;\n    setTimeout(() => { if (online && !online.intentionalClose) openWs(); }, Math.min(6000, 700 * online.reconnects));\n  });\n}\nfunction send(msg) { if (online?.ws?.readyState === WebSocket.OPEN) online.ws.send(JSON.stringify(msg)); }\nfunction stopOnline() {\n  if (online) { online.intentionalClose = true; try { online.ws?.close(); } catch {} online = null; }\n  state = null; anim = null;\n}\n\nfunction handleMessage(msg) {\n  if (msg.type === \"error\") { showError(msg.message); return; }\n  if (msg.type === \"welcome\") { online.slot = msg.slot; saveSession(); return; }\n  if (msg.type === \"shot\") {\n    state = msg.state;\n    anim = { slot: msg.slot, frames: msg.frames, events: msg.events, startAt: performance.now(), fired: new Set() };\n    sfx.launch();\n    renderGame();\n    return;\n  }\n  if (msg.type === \"enemyTurn\") {\n    state = msg.state;\n    for (const ev of msg.events) {\n      const p = state.players[ev.slot];\n      if (p) effects.push({ x: p.x, y: p.y - 24, text: \"-\" + ev.damage, color: \"#d9534f\", until: performance.now() + 1100 });\n    }\n    if (msg.events.length) sfx.hurt();\n    renderGame();\n    return;\n  }\n  if (msg.type !== \"state\") return;\n  const prevPhase = state?.phase;\n  state = msg;\n  if (msg.phase === \"lobby\") { anim = null; showScreen(\"lobby\"); renderLobby(); return; }\n  showScreen(\"game\");\n  if (msg.phase === \"finished\" && prevPhase !== \"finished\") {\n    if (msg.result === \"clear\") sfx.win(); else sfx.lose();\n  }\n  renderGame();\n}\n\nfunction renderLobby() {\n  $(\"roomCode\").textContent = state.code;\n  $(\"inviteLink\").value = `${location.origin}${location.pathname}?room=${state.code}`;\n  $(\"lobbyPlayers\").innerHTML = state.players.map((p, slot) => {\n    if (!p) return `<div class=\"lobby-player empty\">参加待ち…<br>（CPUが補完）</div>`;\n    const st = [!p.connected ? \"切断中\" : \"接続中\", p.ready ? \"じゅんびOK\" : \"準備中\"].join(\" / \");\n    return `<div class=\"lobby-player${p.ready ? \" ready\" : \"\"}\">\n      <div class=\"pchar\" style=\"color:${CHARACTERS[slot].color}\">${escapeHtml(p.charName)}</div>\n      <div class=\"pname\">${escapeHtml(p.name)}${slot === online.slot ? \"（あなた）\" : \"\"}${slot === 0 ? \" ・部屋の主\" : \"\"}</div>\n      <div class=\"pstate\">${st}</div></div>`;\n  }).join(\"\");\n  const me = state.players[online.slot];\n  $(\"readyBtn\").textContent = me?.ready ? \"じゅんびOKを取り消す\" : \"じゅんびOK\";\n  const humansReady = state.players.filter((p) => p && !p.cpu).every((p) => p.ready);\n  $(\"startBtn\").classList.toggle(\"hidden\", !(online.slot === 0 && humansReady));\n  $(\"lobbyStatus\").textContent = online.slot === 0\n    ? (humansReady ? \"開始できます。空きはCPU味方が入ります。\" : \"全員じゅんびOKになったら開始できます。\")\n    : \"部屋の主が開始するのを待っています。\";\n}\n\nfunction renderGame() {\n  if (!state) return;\n  $(\"stageLabel\").textContent = state.stageName || `ステージ${state.stage + 1}`;\n  const turnP = state.players[state.turnSlot];\n  $(\"turnLabel\").textContent = state.phase === \"finished\" ? \"\"\n    : state.busy ? \"進行中…\"\n    : state.turnSlot === online.slot ? \"あなたの番！引っ張って離そう\"\n    : `${turnP?.charName || \"\"}の番`;\n  $(\"partyRow\").innerHTML = state.players.map((p, slot) => {\n    if (!p) return `<div class=\"party-chip\">—</div>`;\n    const pct = Math.max(0, (p.hp / p.maxHp) * 100);\n    return `<div class=\"party-chip${slot === state.turnSlot && state.phase === \"battle\" ? \" turn\" : \"\"}${p.hp <= 0 ? \" dead\" : \"\"}\">\n      <span style=\"color:${CHARACTERS[slot].color}\">●</span> ${escapeHtml(p.charName)}${slot === online.slot ? \"（あなた）\" : p.cpu ? \"（CPU）\" : \"\"}\n      <div class=\"hpbar\"><div class=\"hpfill${pct < 30 ? \" low\" : \"\"}\" style=\"width:${pct}%\"></div></div>\n      HP ${p.hp}/${p.maxHp}${p.hp <= 0 ? \" 倒れた\" : \"\"}</div>`;\n  }).join(\"\");\n  $(\"logLine\").textContent = state.log[state.log.length - 1] || \"\";\n  const finished = state.phase === \"finished\";\n  $(\"resultBox\").classList.toggle(\"hidden\", !finished);\n  if (finished) {\n    $(\"resultText\").textContent = state.result === \"clear\" ? \"クエストクリア！\" : \"全滅…\";\n    const humans = state.players.map((p, i) => [p, i]).filter(([p]) => p && !p.cpu);\n    const voted = humans.filter(([, i]) => state.rematch[i]).length;\n    $(\"rematchStatus\").textContent = `再戦投票 ${voted}/${humans.length}`;\n    $(\"rematchBtn\").disabled = Boolean(state.rematch[online.slot]);\n  }\n  draw();\n}\n\n// ---- Canvas描画 ----\nconst canvas = $(\"field\");\nconst ctx2d = canvas.getContext(\"2d\");\nlet drag = null; // { startX, startY, x, y }\n\nfunction drawCircle(x, y, r, color, dark) {\n  ctx2d.beginPath(); ctx2d.arc(x, y, r, 0, Math.PI * 2);\n  ctx2d.fillStyle = color; ctx2d.fill();\n  ctx2d.lineWidth = 2.5; ctx2d.strokeStyle = dark || \"rgba(0,0,0,.25)\"; ctx2d.stroke();\n  // 目\n  ctx2d.fillStyle = \"#fff\";\n  ctx2d.beginPath(); ctx2d.arc(x - r * 0.32, y - r * 0.15, r * 0.2, 0, Math.PI * 2); ctx2d.fill();\n  ctx2d.beginPath(); ctx2d.arc(x + r * 0.32, y - r * 0.15, r * 0.2, 0, Math.PI * 2); ctx2d.fill();\n  ctx2d.fillStyle = \"#22252a\";\n  ctx2d.beginPath(); ctx2d.arc(x - r * 0.32, y - r * 0.12, r * 0.1, 0, Math.PI * 2); ctx2d.fill();\n  ctx2d.beginPath(); ctx2d.arc(x + r * 0.32, y - r * 0.12, r * 0.1, 0, Math.PI * 2); ctx2d.fill();\n}\nfunction hpBar(x, y, w, hp, maxHp) {\n  ctx2d.fillStyle = \"rgba(255,255,255,.8)\";\n  ctx2d.fillRect(x - w / 2, y, w, 6);\n  ctx2d.fillStyle = hp / maxHp < 0.3 ? \"#d9534f\" : \"#2e933c\";\n  ctx2d.fillRect(x - w / 2, y, w * Math.max(0, hp / maxHp), 6);\n  ctx2d.strokeStyle = \"rgba(0,0,0,.3)\"; ctx2d.lineWidth = 1;\n  ctx2d.strokeRect(x - w / 2, y, w, 6);\n}\n\nfunction currentShooterPos() {\n  if (!anim) return null;\n  const idx = Math.min(anim.frames.length - 1, Math.floor((performance.now() - anim.startAt) / 33));\n  // イベント発火（音とエフェクト）\n  anim.events.forEach((ev, i) => {\n    if (ev.frame <= idx && !anim.fired.has(i)) {\n      anim.fired.add(i);\n      if (ev.kind === \"hit\" || ev.kind === \"comboHit\") { sfx.hit(); effects.push({ x: ev.x, y: ev.y - 26, text: \"-\" + ev.damage, color: \"#e4572e\", until: performance.now() + 900 }); }\n      else if (ev.kind === \"combo\") { sfx.combo(); effects.push({ x: ev.x, y: ev.y - 30, text: ev.comboName + \"！\", color: \"#b8860b\", until: performance.now() + 1200 }); }\n      else if (ev.kind === \"heal\") { sfx.heal(); effects.push({ x: FIELD.w / 2, y: 60, text: \"全員 +\" + ev.amount + \" 回復\", color: \"#2e933c\", until: performance.now() + 1200 }); }\n      else if (ev.kind === \"enemyDown\") sfx.down();\n      else if (ev.kind === \"wall\") sfx.wall();\n    }\n  });\n  if (idx >= anim.frames.length - 1 && performance.now() - anim.startAt > anim.frames.length * 33 + 350) {\n    anim = null;\n    return null;\n  }\n  return anim.frames[idx];\n}\n\nfunction draw() {\n  const c = ctx2d;\n  c.clearRect(0, 0, FIELD.w, FIELD.h);\n  const grad = c.createLinearGradient(0, 0, 0, FIELD.h);\n  grad.addColorStop(0, \"#a8dcf5\"); grad.addColorStop(0.55, \"#cdeeda\"); grad.addColorStop(1, \"#e8f3d8\");\n  c.fillStyle = grad; c.fillRect(0, 0, FIELD.w, FIELD.h);\n  c.fillStyle = \"rgba(255,255,255,.55)\";\n  for (const [x, y, r] of [[60, 60, 26], [300, 46, 20], [180, 320, 30], [40, 400, 18]]) {\n    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();\n  }\n  if (!state) return;\n\n  for (const e of state.enemies) {\n    if (e.hp <= 0) continue;\n    drawCircle(e.x, e.y, e.r, e.color);\n    if (e.boss) { c.fillStyle = \"#ffd166\"; c.font = \"bold 15px sans-serif\"; c.textAlign = \"center\"; c.fillText(\"♛\", e.x, e.y - e.r - 14); }\n    c.fillStyle = \"#23402f\"; c.font = \"bold 11px sans-serif\"; c.textAlign = \"center\";\n    c.fillText(e.name, e.x, e.y + e.r + 22);\n    hpBar(e.x, e.y + e.r + 4, Math.max(38, e.r * 1.7), e.hp, e.maxHp);\n  }\n\n  const shooterPos = currentShooterPos();\n  state.players.forEach((p, slot) => {\n    if (!p) return;\n    const pos = (anim && anim.slot === slot && shooterPos) ? shooterPos : p;\n    const ch = CHARACTERS[slot];\n    if (slot === state.turnSlot && state.phase === \"battle\" && !state.busy && p.hp > 0) {\n      c.beginPath(); c.arc(pos.x, pos.y, PLAYER_R + 7 + Math.sin(performance.now() / 180) * 2, 0, Math.PI * 2);\n      c.strokeStyle = \"rgba(228,87,46,.85)\"; c.lineWidth = 3; c.stroke();\n    }\n    c.globalAlpha = p.hp <= 0 ? 0.35 : 1;\n    drawCircle(pos.x, pos.y, PLAYER_R, ch.color, ch.dark);\n    c.globalAlpha = 1;\n    c.fillStyle = \"#23402f\"; c.font = \"bold 11px sans-serif\"; c.textAlign = \"center\";\n    c.fillText(p.charName + (slot === online.slot ? \"（あなた）\" : \"\"), pos.x, pos.y + PLAYER_R + 22);\n    hpBar(pos.x, pos.y + PLAYER_R + 4, 40, p.hp, p.maxHp);\n  });\n\n  // 引っ張りガイド\n  if (drag && state.phase === \"battle\") {\n    const me = state.players[online.slot];\n    const dx = drag.startX - drag.x, dy = drag.startY - drag.y;\n    const len = Math.hypot(dx, dy);\n    if (len > 8) {\n      const ux = dx / len, uy = dy / len;\n      c.fillStyle = \"rgba(228,87,46,.9)\";\n      for (let d = 26; d < 26 + Math.min(150, len * 1.1); d += 16) {\n        let gx = me.x + ux * d, gy = me.y + uy * d;\n        if (gx < PLAYER_R) gx = PLAYER_R * 2 - gx;\n        if (gx > FIELD.w - PLAYER_R) gx = (FIELD.w - PLAYER_R) * 2 - gx;\n        if (gy < PLAYER_R) gy = PLAYER_R * 2 - gy;\n        if (gy > FIELD.h - PLAYER_R) gy = (FIELD.h - PLAYER_R) * 2 - gy;\n        c.beginPath(); c.arc(gx, gy, 4, 0, Math.PI * 2); c.fill();\n      }\n      c.strokeStyle = \"rgba(35,64,47,.6)\"; c.lineWidth = 3;\n      c.beginPath(); c.moveTo(me.x, me.y); c.lineTo(me.x - ux * Math.min(70, len), me.y - uy * Math.min(70, len)); c.stroke();\n    }\n  }\n\n  const now = performance.now();\n  effects = effects.filter((e) => e.until > now);\n  for (const e of effects) {\n    c.font = \"bold 16px sans-serif\"; c.textAlign = \"center\";\n    c.lineWidth = 3; c.strokeStyle = \"rgba(255,255,255,.9)\";\n    c.strokeText(e.text, e.x, e.y);\n    c.fillStyle = e.color; c.fillText(e.text, e.x, e.y);\n  }\n}\nfunction loop() {\n  if (!$(\"screen-game\").classList.contains(\"hidden\")) draw();\n  requestAnimationFrame(loop);\n}\nrequestAnimationFrame(loop);\n\n// ---- 引っ張り操作 ----\nfunction canvasPos(e) {\n  const rect = canvas.getBoundingClientRect();\n  return {\n    x: (e.clientX - rect.left) * (FIELD.w / rect.width),\n    y: (e.clientY - rect.top) * (FIELD.h / rect.height),\n  };\n}\nfunction myTurn() {\n  return state && state.phase === \"battle\" && !state.busy && state.turnSlot === online.slot\n    && state.players[online.slot]?.hp > 0 && !anim;\n}\ncanvas.addEventListener(\"pointerdown\", (e) => {\n  if (!myTurn()) return;\n  const p = canvasPos(e);\n  drag = { startX: p.x, startY: p.y, x: p.x, y: p.y };\n  canvas.setPointerCapture(e.pointerId);\n  $(\"powerWrap\").classList.remove(\"hidden\");\n});\ncanvas.addEventListener(\"pointermove\", (e) => {\n  if (!drag) return;\n  const p = canvasPos(e);\n  drag.x = p.x; drag.y = p.y;\n  const len = Math.hypot(drag.startX - drag.x, drag.startY - drag.y);\n  $(\"powerFill\").style.width = Math.min(100, (len / 160) * 100) + \"%\";\n});\nfunction endDrag(cancel) {\n  if (!drag) return;\n  const dx = drag.startX - drag.x, dy = drag.startY - drag.y;\n  const len = Math.hypot(dx, dy);\n  drag = null;\n  $(\"powerWrap\").classList.add(\"hidden\");\n  if (cancel || len < 18 || !myTurn()) return;\n  send({ type: \"shoot\", angle: Math.atan2(dy, dx), power: Math.min(1, Math.max(0.08, len / 160)) });\n}\ncanvas.addEventListener(\"pointerup\", () => endDrag(false));\ncanvas.addEventListener(\"pointercancel\", () => endDrag(true));\n\n// ---- UIイベント ----\nfunction cleanName(v) { return String(v || \"\").trim().slice(0, 12) || \"プレイヤー\"; }\n$(\"createRoomBtn\").addEventListener(\"click\", async () => {\n  const name = cleanName($(\"nameInput\").value);\n  $(\"createRoomBtn\").disabled = true;\n  try {\n    const data = await createRoom(name);\n    connect({ code: data.code, token: data.token, slot: data.slot, name });\n    saveSession();\n  } catch (e) { showError(e.message); }\n  $(\"createRoomBtn\").disabled = false;\n});\n$(\"joinRoomBtn\").addEventListener(\"click\", async () => {\n  const name = cleanName($(\"nameInput\").value);\n  const code = $(\"joinCode\").value.trim().toUpperCase();\n  if (!/^[A-Z0-9]{6}$/.test(code)) return showError(\"部屋コードは6文字です。\");\n  $(\"joinRoomBtn\").disabled = true;\n  try {\n    const data = await joinRoom(code, name);\n    connect({ code: data.code, token: data.token, slot: data.slot, name });\n    saveSession();\n  } catch (e) { showError(e.message); }\n  $(\"joinRoomBtn\").disabled = false;\n});\n$(\"readyBtn\").addEventListener(\"click\", () => {\n  const me = state?.players[online.slot];\n  send({ type: \"ready\", ready: !me?.ready });\n});\n$(\"startBtn\").addEventListener(\"click\", () => send({ type: \"start\" }));\n$(\"copyLinkBtn\").addEventListener(\"click\", async () => {\n  try { await navigator.clipboard.writeText($(\"inviteLink\").value); $(\"copyMsg\").textContent = \"コピーしました。相手に送ってください。\"; }\n  catch { $(\"inviteLink\").select(); $(\"copyMsg\").textContent = \"リンクを選択しました。コピーしてください。\"; }\n});\n$(\"rematchBtn\").addEventListener(\"click\", () => send({ type: \"rematch\" }));\nfunction goHome() {\n  stopOnline();\n  showScreen(\"home\");\n  refreshResume();\n}\n$(\"leaveBtn\").addEventListener(\"click\", goHome);\n$(\"homeBtn\").addEventListener(\"click\", goHome);\nfunction refreshResume() {\n  $(\"resumeBtn\").classList.toggle(\"hidden\", !loadSession());\n}\n$(\"resumeBtn\").addEventListener(\"click\", () => {\n  const s = loadSession();\n  if (s) connect(s);\n});\nrefreshResume();\nconst roomParam = new URLSearchParams(location.search).get(\"room\");\nif (roomParam) $(\"joinCode\").value = roomParam.toUpperCase().slice(0, 6);\ndraw();\n"],"/game.js":["text/javascript; charset=utf-8","// ひっぱりクエスト オンライン：共有ゲームロジック（物理・ステージ定義）\n// サーバー（Durable Object）がこのシミュレーションで結果を確定し、\n// 軌跡フレームを全クライアントへ送って同期再生する。\n\nexport const FIELD = { w: 360, h: 520 };\nexport const PLAYER_R = 16;\n\nexport const CHARACTERS = [\n  { name: \"アカマル\", color: \"#e4572e\", dark: \"#a83a1c\", hp: 110, atk: 26, combo: \"burst\", comboName: \"ばくはつコンボ\" },\n  { name: \"アオマル\", color: \"#2e86e4\", dark: \"#1c5aa8\", hp: 95, atk: 22, combo: \"beam\", comboName: \"ビームコンボ\" },\n  { name: \"ミドリマル\", color: \"#2ea85c\", dark: \"#1c7a3e\", hp: 100, atk: 18, combo: \"heal\", comboName: \"かいふくコンボ\" },\n];\n\nexport const STAGES = [\n  {\n    name: \"ステージ1 もりの入口\",\n    enemies: [\n      { name: \"スライムン\", x: 90, y: 120, r: 20, hp: 60, atk: 8, color: \"#7bc96f\" },\n      { name: \"スライムン\", x: 270, y: 120, r: 20, hp: 60, atk: 8, color: \"#7bc96f\" },\n      { name: \"キノコロン\", x: 180, y: 210, r: 22, hp: 80, atk: 10, color: \"#c96f9b\" },\n    ],\n  },\n  {\n    name: \"ステージ2 どうくつの奥\",\n    enemies: [\n      { name: \"コウモリン\", x: 70, y: 100, r: 18, hp: 55, atk: 10, color: \"#8a7bd8\" },\n      { name: \"コウモリン\", x: 290, y: 100, r: 18, hp: 55, atk: 10, color: \"#8a7bd8\" },\n      { name: \"イワゴロン\", x: 120, y: 220, r: 24, hp: 110, atk: 12, color: \"#9b9484\" },\n      { name: \"イワゴロン\", x: 245, y: 220, r: 24, hp: 110, atk: 12, color: \"#9b9484\" },\n      { name: \"キノコロン\", x: 180, y: 140, r: 22, hp: 85, atk: 11, color: \"#c96f9b\" },\n    ],\n  },\n  {\n    name: \"ステージ3 ボス戦\",\n    enemies: [\n      { name: \"スライムン\", x: 70, y: 200, r: 20, hp: 70, atk: 10, color: \"#7bc96f\" },\n      { name: \"スライムン\", x: 290, y: 200, r: 20, hp: 70, atk: 10, color: \"#7bc96f\" },\n      { name: \"ドラゴンゴ\", x: 180, y: 130, r: 36, hp: 460, atk: 18, color: \"#d84a4a\", boss: true },\n    ],\n  },\n];\n\nexport function startPositions() {\n  return [\n    { x: 90, y: 440 },\n    { x: 180, y: 465 },\n    { x: 270, y: 440 },\n  ];\n}\n\nconst clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));\n\n// 発射シミュレーション。players/enemies はコピーを渡すこと（内部で書き換える）。\n// 戻り値: { frames: [{x,y}], events: [{frame, kind, ...}], players, enemies }\nexport function simulateShot(players, enemies, slot, angle, power) {\n  const dt = 1 / 60;\n  const shooter = players[slot];\n  const speed0 = 280 + 540 * clamp(power, 0.05, 1);\n  let vx = Math.cos(angle) * speed0;\n  let vy = Math.sin(angle) * speed0;\n  let x = shooter.x, y = shooter.y;\n  const frames = [{ x: Math.round(x), y: Math.round(y) }];\n  const events = [];\n  const comboDone = new Set();\n  const lastHitAt = new Map();\n  let t = 0;\n  let step = 0;\n\n  const damageEnemy = (e, dmg, kind) => {\n    if (e.hp <= 0) return;\n    e.hp = Math.max(0, e.hp - dmg);\n    events.push({ frame: frames.length - 1, kind, enemy: enemies.indexOf(e), damage: dmg, hpAfter: e.hp, x: Math.round(e.x), y: Math.round(e.y) });\n    if (e.hp <= 0) events.push({ frame: frames.length - 1, kind: \"enemyDown\", enemy: enemies.indexOf(e), x: Math.round(e.x), y: Math.round(e.y) });\n  };\n\n  const triggerCombo = (allySlot) => {\n    const ally = players[allySlot];\n    const ch = CHARACTERS[allySlot];\n    events.push({ frame: frames.length - 1, kind: \"combo\", slot: allySlot, combo: ch.combo, comboName: ch.comboName, x: Math.round(ally.x), y: Math.round(ally.y) });\n    if (ch.combo === \"burst\") {\n      for (const e of enemies) {\n        if (e.hp > 0 && Math.hypot(e.x - ally.x, e.y - ally.y) <= 95) damageEnemy(e, 34, \"comboHit\");\n      }\n    } else if (ch.combo === \"beam\") {\n      for (const e of enemies) {\n        if (e.hp > 0 && Math.abs(e.x - ally.x) <= 26 && e.y < ally.y) damageEnemy(e, 30, \"comboHit\");\n      }\n    } else if (ch.combo === \"heal\") {\n      for (const p of players) {\n        if (p.hp > 0) p.hp = Math.min(p.maxHp, p.hp + 22);\n      }\n      events.push({ frame: frames.length - 1, kind: \"heal\", amount: 22 });\n    }\n  };\n\n  while (t < 9) {\n    step++; t += dt;\n    const sp = Math.hypot(vx, vy);\n    if (sp < 42) break;\n    const decel = 250 * dt;\n    const ns = Math.max(0, sp - decel);\n    vx = (vx / sp) * ns; vy = (vy / sp) * ns;\n    x += vx * dt; y += vy * dt;\n\n    // 壁反射\n    if (x < PLAYER_R) { x = PLAYER_R; vx = Math.abs(vx) * 0.94; events.push({ frame: frames.length, kind: \"wall\", x: Math.round(x), y: Math.round(y) }); }\n    if (x > FIELD.w - PLAYER_R) { x = FIELD.w - PLAYER_R; vx = -Math.abs(vx) * 0.94; events.push({ frame: frames.length, kind: \"wall\", x: Math.round(x), y: Math.round(y) }); }\n    if (y < PLAYER_R) { y = PLAYER_R; vy = Math.abs(vy) * 0.94; events.push({ frame: frames.length, kind: \"wall\", x: Math.round(x), y: Math.round(y) }); }\n    if (y > FIELD.h - PLAYER_R) { y = FIELD.h - PLAYER_R; vy = -Math.abs(vy) * 0.94; events.push({ frame: frames.length, kind: \"wall\", x: Math.round(x), y: Math.round(y) }); }\n\n    const collide = (o, r) => {\n      const dx = x - o.x, dy = y - o.y;\n      const d = Math.hypot(dx, dy);\n      if (d === 0 || d >= PLAYER_R + r) return null;\n      const nx = dx / d, ny = dy / d;\n      x = o.x + nx * (PLAYER_R + r);\n      y = o.y + ny * (PLAYER_R + r);\n      const dot = vx * nx + vy * ny;\n      if (dot < 0) { vx -= 2 * dot * nx; vy -= 2 * dot * ny; vx *= 0.93; vy *= 0.93; }\n      return true;\n    };\n\n    enemies.forEach((e, i) => {\n      if (e.hp <= 0) return;\n      if (collide(e, e.r)) {\n        if (t - (lastHitAt.get(i) || -1) >= 0.25) {\n          lastHitAt.set(i, t);\n          const factor = 0.55 + 0.75 * (Math.hypot(vx, vy) / speed0);\n          damageEnemy(e, Math.max(4, Math.round(CHARACTERS[slot].atk * factor)), \"hit\");\n        }\n      }\n    });\n\n    players.forEach((p, i) => {\n      if (i === slot || p.hp <= 0) return;\n      if (collide(p, PLAYER_R) && !comboDone.has(i)) {\n        comboDone.add(i);\n        triggerCombo(i);\n      }\n    });\n\n    if (step % 2 === 0) frames.push({ x: Math.round(x), y: Math.round(y) });\n    if (enemies.every((e) => e.hp <= 0)) break;\n  }\n  frames.push({ x: Math.round(x), y: Math.round(y) });\n  shooter.x = clamp(Math.round(x), PLAYER_R, FIELD.w - PLAYER_R);\n  shooter.y = clamp(Math.round(y), PLAYER_R, FIELD.h - PLAYER_R);\n  return { frames, events, players, enemies };\n}\n"]};

function serveStatic(pathname) {
  const entry = STATIC_FILES[pathname];
  if (!entry) {
    return new Response("見つかりませんでした。", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  }
  return new Response(entry[1], { headers: { "content-type": entry[0], "cache-control": "no-cache" } });
}

// ひっぱりクエスト オンライン：共有ゲームロジック（物理・ステージ定義）
// サーバー（Durable Object）がこのシミュレーションで結果を確定し、
// 軌跡フレームを全クライアントへ送って同期再生する。

const FIELD = { w: 360, h: 520 };
const PLAYER_R = 16;

const CHARACTERS = [
  { name: "アカマル", color: "#e4572e", dark: "#a83a1c", hp: 110, atk: 26, combo: "burst", comboName: "ばくはつコンボ" },
  { name: "アオマル", color: "#2e86e4", dark: "#1c5aa8", hp: 95, atk: 22, combo: "beam", comboName: "ビームコンボ" },
  { name: "ミドリマル", color: "#2ea85c", dark: "#1c7a3e", hp: 100, atk: 18, combo: "heal", comboName: "かいふくコンボ" },
];

const STAGES = [
  {
    name: "ステージ1 もりの入口",
    enemies: [
      { name: "スライムン", x: 90, y: 120, r: 20, hp: 60, atk: 8, color: "#7bc96f" },
      { name: "スライムン", x: 270, y: 120, r: 20, hp: 60, atk: 8, color: "#7bc96f" },
      { name: "キノコロン", x: 180, y: 210, r: 22, hp: 80, atk: 10, color: "#c96f9b" },
    ],
  },
  {
    name: "ステージ2 どうくつの奥",
    enemies: [
      { name: "コウモリン", x: 70, y: 100, r: 18, hp: 55, atk: 10, color: "#8a7bd8" },
      { name: "コウモリン", x: 290, y: 100, r: 18, hp: 55, atk: 10, color: "#8a7bd8" },
      { name: "イワゴロン", x: 120, y: 220, r: 24, hp: 110, atk: 12, color: "#9b9484" },
      { name: "イワゴロン", x: 245, y: 220, r: 24, hp: 110, atk: 12, color: "#9b9484" },
      { name: "キノコロン", x: 180, y: 140, r: 22, hp: 85, atk: 11, color: "#c96f9b" },
    ],
  },
  {
    name: "ステージ3 ボス戦",
    enemies: [
      { name: "スライムン", x: 70, y: 200, r: 20, hp: 70, atk: 10, color: "#7bc96f" },
      { name: "スライムン", x: 290, y: 200, r: 20, hp: 70, atk: 10, color: "#7bc96f" },
      { name: "ドラゴンゴ", x: 180, y: 130, r: 36, hp: 460, atk: 18, color: "#d84a4a", boss: true },
    ],
  },
];

function startPositions() {
  return [
    { x: 90, y: 440 },
    { x: 180, y: 465 },
    { x: 270, y: 440 },
  ];
}

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// 発射シミュレーション。players/enemies はコピーを渡すこと（内部で書き換える）。
// 戻り値: { frames: [{x,y}], events: [{frame, kind, ...}], players, enemies }
function simulateShot(players, enemies, slot, angle, power) {
  const dt = 1 / 60;
  const shooter = players[slot];
  const speed0 = 280 + 540 * clamp(power, 0.05, 1);
  let vx = Math.cos(angle) * speed0;
  let vy = Math.sin(angle) * speed0;
  let x = shooter.x, y = shooter.y;
  const frames = [{ x: Math.round(x), y: Math.round(y) }];
  const events = [];
  const comboDone = new Set();
  const lastHitAt = new Map();
  let t = 0;
  let step = 0;

  const damageEnemy = (e, dmg, kind) => {
    if (e.hp <= 0) return;
    e.hp = Math.max(0, e.hp - dmg);
    events.push({ frame: frames.length - 1, kind, enemy: enemies.indexOf(e), damage: dmg, hpAfter: e.hp, x: Math.round(e.x), y: Math.round(e.y) });
    if (e.hp <= 0) events.push({ frame: frames.length - 1, kind: "enemyDown", enemy: enemies.indexOf(e), x: Math.round(e.x), y: Math.round(e.y) });
  };

  const triggerCombo = (allySlot) => {
    const ally = players[allySlot];
    const ch = CHARACTERS[allySlot];
    events.push({ frame: frames.length - 1, kind: "combo", slot: allySlot, combo: ch.combo, comboName: ch.comboName, x: Math.round(ally.x), y: Math.round(ally.y) });
    if (ch.combo === "burst") {
      for (const e of enemies) {
        if (e.hp > 0 && Math.hypot(e.x - ally.x, e.y - ally.y) <= 95) damageEnemy(e, 34, "comboHit");
      }
    } else if (ch.combo === "beam") {
      for (const e of enemies) {
        if (e.hp > 0 && Math.abs(e.x - ally.x) <= 26 && e.y < ally.y) damageEnemy(e, 30, "comboHit");
      }
    } else if (ch.combo === "heal") {
      for (const p of players) {
        if (p.hp > 0) p.hp = Math.min(p.maxHp, p.hp + 22);
      }
      events.push({ frame: frames.length - 1, kind: "heal", amount: 22 });
    }
  };

  while (t < 9) {
    step++; t += dt;
    const sp = Math.hypot(vx, vy);
    if (sp < 42) break;
    const decel = 250 * dt;
    const ns = Math.max(0, sp - decel);
    vx = (vx / sp) * ns; vy = (vy / sp) * ns;
    x += vx * dt; y += vy * dt;

    // 壁反射
    if (x < PLAYER_R) { x = PLAYER_R; vx = Math.abs(vx) * 0.94; events.push({ frame: frames.length, kind: "wall", x: Math.round(x), y: Math.round(y) }); }
    if (x > FIELD.w - PLAYER_R) { x = FIELD.w - PLAYER_R; vx = -Math.abs(vx) * 0.94; events.push({ frame: frames.length, kind: "wall", x: Math.round(x), y: Math.round(y) }); }
    if (y < PLAYER_R) { y = PLAYER_R; vy = Math.abs(vy) * 0.94; events.push({ frame: frames.length, kind: "wall", x: Math.round(x), y: Math.round(y) }); }
    if (y > FIELD.h - PLAYER_R) { y = FIELD.h - PLAYER_R; vy = -Math.abs(vy) * 0.94; events.push({ frame: frames.length, kind: "wall", x: Math.round(x), y: Math.round(y) }); }

    const collide = (o, r) => {
      const dx = x - o.x, dy = y - o.y;
      const d = Math.hypot(dx, dy);
      if (d === 0 || d >= PLAYER_R + r) return null;
      const nx = dx / d, ny = dy / d;
      x = o.x + nx * (PLAYER_R + r);
      y = o.y + ny * (PLAYER_R + r);
      const dot = vx * nx + vy * ny;
      if (dot < 0) { vx -= 2 * dot * nx; vy -= 2 * dot * ny; vx *= 0.93; vy *= 0.93; }
      return true;
    };

    enemies.forEach((e, i) => {
      if (e.hp <= 0) return;
      if (collide(e, e.r)) {
        if (t - (lastHitAt.get(i) || -1) >= 0.25) {
          lastHitAt.set(i, t);
          const factor = 0.55 + 0.75 * (Math.hypot(vx, vy) / speed0);
          damageEnemy(e, Math.max(4, Math.round(CHARACTERS[slot].atk * factor)), "hit");
        }
      }
    });

    players.forEach((p, i) => {
      if (i === slot || p.hp <= 0) return;
      if (collide(p, PLAYER_R) && !comboDone.has(i)) {
        comboDone.add(i);
        triggerCombo(i);
      }
    });

    if (step % 2 === 0) frames.push({ x: Math.round(x), y: Math.round(y) });
    if (enemies.every((e) => e.hp <= 0)) break;
  }
  frames.push({ x: Math.round(x), y: Math.round(y) });
  shooter.x = clamp(Math.round(x), PLAYER_R, FIELD.w - PLAYER_R);
  shooter.y = clamp(Math.round(y), PLAYER_R, FIELD.h - PLAYER_R);
  return { frames, events, players, enemies };
}


// ひっぱりクエスト オンライン
// Worker: ルーティングと部屋作成/参加API
// Durable Object (Room): 最大3人の協力プレイ状態を保持し、発射シミュレーション・
// 敵ターン・ステージ進行をサーバー側で確定して全員へWebSocketで同期する。


const CODE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const ROOM_TTL_MS = 2 * 60 * 60 * 1000;
const MAX_PLAYERS = 3;

function makeCode() {
  let code = "";
  const buf = new Uint8Array(6);
  crypto.getRandomValues(buf);
  for (const b of buf) code += CODE_CHARS[b % CODE_CHARS.length];
  return code;
}
function makeToken() {
  const buf = new Uint8Array(18);
  crypto.getRandomValues(buf);
  return [...buf].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function sanitizeName(name) {
  const n = String(name ?? "").trim().slice(0, 12);
  return n || "プレイヤー";
}
function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8" } });
}
function newPlayer(name, token, slot) {
  const ch = CHARACTERS[slot];
  const pos = startPositions()[slot];
  return {
    name, token, cpu: false, ready: false, connected: false,
    charName: ch.name, x: pos.x, y: pos.y,
    hp: ch.hp, maxHp: ch.hp,
  };
}
function cpuPlayer(slot) {
  const p = newPlayer("CPU" + CHARACTERS[slot].name, "", slot);
  p.cpu = true; p.ready = true; p.connected = true;
  return p;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/rooms" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const code = makeCode();
      const token = makeToken();
      const stub = env.ROOMS.get(env.ROOMS.idFromName(code));
      const res = await stub.fetch("https://room/init", {
        method: "POST",
        body: JSON.stringify({ code, name: sanitizeName(body.name), token, fast: body.fast === true }),
      });
      if (!res.ok) return json({ error: "部屋を作れませんでした。もう一度お試しください。" }, 500);
      return json({ code, token, slot: 0 });
    }
    const joinMatch = url.pathname.match(/^\/api\/rooms\/([A-Za-z0-9]{6})\/join$/);
    if (joinMatch && request.method === "POST") {
      const code = joinMatch[1].toUpperCase();
      const body = await request.json().catch(() => ({}));
      const token = makeToken();
      const stub = env.ROOMS.get(env.ROOMS.idFromName(code));
      const res = await stub.fetch("https://room/join", {
        method: "POST",
        body: JSON.stringify({ name: sanitizeName(body.name), token }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) return json({ error: data.error || "部屋に入れませんでした。" }, res.status);
      return json({ code, token, slot: data.slot });
    }
    if (url.pathname === "/ws") {
      const code = (url.searchParams.get("room") || "").toUpperCase();
      const token = url.searchParams.get("token") || "";
      if (!/^[A-Z0-9]{6}$/.test(code) || !token) return json({ error: "接続情報が正しくありません。" }, 400);
      const stub = env.ROOMS.get(env.ROOMS.idFromName(code));
      return stub.fetch(request);
    }
    return serveStatic(url.pathname);
  },
};

export class Room {
  constructor(ctx) {
    this.ctx = ctx;
    this.state = null;
    this.sockets = new Map();
    this.timers = new Set();
    this.loaded = false;
  }
  async load() {
    if (this.loaded) return;
    this.state = (await this.ctx.storage.get("state")) || null;
    this.loaded = true;
  }
  async save() { await this.ctx.storage.put("state", this.state); }
  later(ms, fn) {
    const id = setTimeout(() => { this.timers.delete(id); Promise.resolve(fn()).catch(() => {}); }, ms);
    this.timers.add(id);
    return id;
  }
  clearTimers() { for (const id of this.timers) clearTimeout(id); this.timers.clear(); }
  isExpired() { return this.state && Date.now() - this.state.createdAt > ROOM_TTL_MS; }
  delay(ms) { return this.state?.fast ? Math.min(ms, 60) : ms; }

  async fetch(request) {
    const url = new URL(request.url);
    await this.load();
    if (url.pathname === "/init" && request.method === "POST") {
      const { code, name, token, fast } = await request.json();
      if (this.state && !this.isExpired()) return json({ error: "その部屋コードは使用中です。" }, 409);
      this.state = {
        code, createdAt: Date.now(), fast: fast === true,
        phase: "lobby", // lobby | battle | finished
        players: [newPlayer(name, token, 0), null, null],
        stage: 0, enemies: [], turnSlot: 0, busy: false, turnCount: 0,
        rematch: [false, false, false], result: null, log: [],
      };
      await this.save();
      await this.ctx.storage.setAlarm(Date.now() + ROOM_TTL_MS);
      return json({ ok: true });
    }
    if (url.pathname === "/join" && request.method === "POST") {
      if (!this.state) return json({ error: "その部屋コードの部屋は見つかりませんでした。コードを確認してください。" }, 404);
      if (this.isExpired()) return json({ error: "この部屋は期限切れです。新しい部屋を作ってください。" }, 410);
      if (this.state.phase !== "lobby") return json({ error: "この部屋はすでに冒険が始まっています。" }, 409);
      const slot = this.state.players.findIndex((p) => !p);
      if (slot === -1) return json({ error: "この部屋は満員です（3人まで）。" }, 409);
      const { name, token } = await request.json();
      this.state.players[slot] = newPlayer(name, token, slot);
      await this.save();
      this.broadcastState();
      return json({ slot });
    }
    if (url.pathname === "/ws") {
      if (request.headers.get("upgrade") !== "websocket") return json({ error: "WebSocket接続が必要です。" }, 426);
      if (!this.state) return json({ error: "その部屋コードの部屋は見つかりませんでした。" }, 404);
      if (this.isExpired()) return json({ error: "この部屋は期限切れです。新しい部屋を作ってください。" }, 410);
      const token = url.searchParams.get("token") || "";
      const slot = this.state.players.findIndex((p) => p && p.token === token);
      if (slot === -1) return json({ error: "この部屋の参加者として確認できませんでした。" }, 403);
      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair);
      server.accept();
      const old = this.sockets.get(slot);
      if (old) { try { old.close(4000, "replaced"); } catch {} }
      this.sockets.set(slot, server);
      this.state.players[slot].connected = true;
      await this.save();
      server.addEventListener("message", (e) => { this.onMessage(slot, e.data).catch(() => {}); });
      const onClose = async () => {
        if (this.sockets.get(slot) === server) {
          this.sockets.delete(slot);
          if (this.state?.players[slot]) {
            this.state.players[slot].connected = false;
            await this.save();
            this.broadcastState();
            this.maybeCpuTurn();
          }
        }
      };
      server.addEventListener("close", onClose);
      server.addEventListener("error", onClose);
      this.send(slot, { type: "welcome", slot });
      this.sendState(slot);
      return new Response(null, { status: 101, webSocket: client });
    }
    return json({ error: "見つかりませんでした。" }, 404);
  }

  async alarm() {
    this.clearTimers();
    for (const ws of this.sockets.values()) { try { ws.close(4001, "expired"); } catch {} }
    this.sockets.clear();
    this.state = null;
    await this.ctx.storage.deleteAll();
  }

  send(slot, msg) {
    const ws = this.sockets.get(slot);
    if (ws) { try { ws.send(JSON.stringify(msg)); } catch {} }
  }
  broadcast(msg) { for (const slot of this.sockets.keys()) this.send(slot, msg); }

  publicPlayers() {
    return this.state.players.map((p) => p && ({
      name: p.name, cpu: p.cpu, ready: p.ready, connected: p.connected,
      charName: p.charName, x: p.x, y: p.y, hp: p.hp, maxHp: p.maxHp,
    }));
  }
  stateMessage() {
    const s = this.state;
    return {
      type: "state", serverNow: Date.now(), code: s.code, phase: s.phase,
      players: this.publicPlayers(), stage: s.stage,
      stageName: STAGES[s.stage]?.name || "",
      totalStages: STAGES.length,
      enemies: s.enemies, turnSlot: s.turnSlot, busy: s.busy,
      turnCount: s.turnCount, rematch: s.rematch, result: s.result,
      log: s.log.slice(-6), field: FIELD,
    };
  }
  sendState(slot) { if (this.state) this.send(slot, this.stateMessage()); }
  broadcastState() { if (this.state) this.broadcast(this.stateMessage()); }
  addLog(text) { this.state.log.push(text); if (this.state.log.length > 30) this.state.log.shift(); }

  async onMessage(slot, raw) {
    let msg;
    try { msg = JSON.parse(raw); } catch { return; }
    const s = this.state;
    if (!s || !s.players[slot]) return;

    if (msg.type === "ready" && s.phase === "lobby") {
      s.players[slot].ready = Boolean(msg.ready);
      await this.save();
      this.broadcastState();
      return;
    }
    if (msg.type === "start" && s.phase === "lobby") {
      if (slot !== 0) return this.send(slot, { type: "error", message: "冒険を開始できるのは部屋を作った人だけです。" });
      const humans = s.players.filter((p) => p && !p.cpu);
      if (!humans.every((p) => p.ready)) {
        return this.send(slot, { type: "error", message: "全員「じゅんびOK」になってから開始できます。" });
      }
      // 空きスロットはCPU味方で補完
      for (let i = 0; i < MAX_PLAYERS; i++) if (!s.players[i]) s.players[i] = cpuPlayer(i);
      await this.startQuest();
      return;
    }
    if (msg.type === "shoot" && s.phase === "battle") {
      if (s.busy) return;
      if (slot !== s.turnSlot) return this.send(slot, { type: "error", message: "今はあなたの番ではありません。" });
      const angle = Number(msg.angle), power = Number(msg.power);
      if (!Number.isFinite(angle) || !Number.isFinite(power) || power < 0.05 || power > 1) return;
      await this.doShot(slot, angle, power);
      return;
    }
    if (msg.type === "rematch" && s.phase === "finished") {
      s.rematch[slot] = true;
      await this.save();
      this.broadcastState();
      const humans = s.players.map((p, i) => [p, i]).filter(([p]) => p && !p.cpu);
      if (humans.every(([, i]) => s.rematch[i])) {
        this.clearTimers();
        s.phase = "lobby";
        s.enemies = []; s.result = null; s.log = [];
        s.rematch = [false, false, false];
        // CPU味方は外して、人間だけロビーへ戻す
        s.players = s.players.map((p, i) => {
          if (!p || p.cpu) return null;
          const np = newPlayer(p.name, p.token, i);
          np.connected = p.connected;
          return np;
        });
        await this.save();
        this.broadcastState();
      }
    }
  }

  async startQuest() {
    const s = this.state;
    this.clearTimers();
    s.phase = "battle";
    s.stage = 0;
    s.turnCount = 0;
    s.result = null;
    s.log = [];
    for (const p of s.players) { p.hp = p.maxHp; }
    this.setupStage(0);
    this.addLog("冒険スタート！引っ張って弾いて敵を倒そう");
    await this.save();
    this.broadcastState();
    this.maybeCpuTurn();
  }

  setupStage(idx) {
    const s = this.state;
    s.stage = idx;
    s.enemies = STAGES[idx].enemies.map((e) => ({ ...e, maxHp: e.hp }));
    const pos = startPositions();
    s.players.forEach((p, i) => {
      p.x = pos[i].x; p.y = pos[i].y;
      if (p.hp <= 0) p.hp = Math.round(p.maxHp * 0.5); // ステージ移行で復活
      else if (idx > 0) p.hp = Math.min(p.maxHp, p.hp + Math.round(p.maxHp * 0.3));
    });
    s.turnSlot = s.players.findIndex((p) => p.hp > 0);
    s.busy = false;
    this.addLog(STAGES[idx].name + " 開始");
  }

  // CPU味方・切断中プレイヤーの番なら自動で撃つ
  maybeCpuTurn() {
    const s = this.state;
    if (!s || s.phase !== "battle" || s.busy) return;
    const p = s.players[s.turnSlot];
    if (!p || p.hp <= 0) return;
    if (p.cpu || !p.connected) {
      s.busy = true;
      this.later(this.delay(900), async () => {
        if (this.state?.phase !== "battle") return;
        const shot = this.cpuAim(s.turnSlot);
        s.busy = false;
        await this.doShot(s.turnSlot, shot.angle, shot.power);
      });
    } else {
      // 人間の番は60秒で自動発射（放置対策）
      const slot = s.turnSlot, count = s.turnCount;
      this.later(this.delay(60000), async () => {
        if (this.state?.phase === "battle" && !s.busy && s.turnSlot === slot && s.turnCount === count) {
          const shot = this.cpuAim(slot);
          await this.doShot(slot, shot.angle, shot.power);
        }
      });
    }
  }

  cpuAim(slot) {
    const s = this.state;
    const me = s.players[slot];
    const alive = s.enemies.filter((e) => e.hp > 0);
    // 味方経由でコンボを狙うことがある
    const ally = s.players.find((p, i) => i !== slot && p.hp > 0);
    const target = (ally && Math.random() < 0.35) ? ally
      : alive.sort((a, b) => Math.hypot(a.x - me.x, a.y - me.y) - Math.hypot(b.x - me.x, b.y - me.y))[0];
    const angle = Math.atan2(target.y - me.y, target.x - me.x) + (Math.random() - 0.5) * 0.14;
    return { angle, power: 0.65 + Math.random() * 0.3 };
  }

  async doShot(slot, angle, power) {
    const s = this.state;
    if (s.phase !== "battle" || s.busy) return;
    s.busy = true;
    const playersCopy = s.players.map((p) => ({ ...p }));
    const enemiesCopy = s.enemies.map((e) => ({ ...e }));
    const result = simulateShot(playersCopy, enemiesCopy, slot, angle, power);
    // 結果を状態へ反映（位置・HP）
    result.players.forEach((p, i) => { s.players[i].x = p.x; s.players[i].y = p.y; s.players[i].hp = p.hp; });
    s.enemies = result.enemies;
    const hits = result.events.filter((e) => e.kind === "hit" || e.kind === "comboHit").length;
    const combos = result.events.filter((e) => e.kind === "combo").map((e) => e.comboName);
    this.addLog(`${s.players[slot].charName}の攻撃！${hits ? hits + "回ヒット" : "空振り"}${combos.length ? "／" + combos.join("・") : ""}`);
    s.turnCount++;
    await this.save();
    this.broadcast({
      type: "shot", slot, frames: result.frames, events: result.events,
      state: this.stateMessage(),
    });
    const animMs = this.delay(Math.min(5200, result.frames.length * 33 + 500));
    this.later(animMs, async () => {
      if (this.state?.phase !== "battle") return;
      await this.afterShot(slot);
    });
  }

  async afterShot(slot) {
    const s = this.state;
    s.busy = false;
    if (s.enemies.every((e) => e.hp <= 0)) {
      if (s.stage >= STAGES.length - 1) return this.finish(true);
      this.addLog("ステージクリア！");
      this.setupStage(s.stage + 1);
      await this.save();
      this.broadcastState();
      return this.maybeCpuTurn();
    }
    // 次の味方の番へ。1周したら敵ターン
    let next = slot;
    for (let i = 0; i < MAX_PLAYERS; i++) {
      next = (next + 1) % MAX_PLAYERS;
      if (next <= slot) break; // 1周した
      if (s.players[next].hp > 0) {
        s.turnSlot = next;
        await this.save();
        this.broadcastState();
        return this.maybeCpuTurn();
      }
    }
    await this.enemyTurn();
  }

  async enemyTurn() {
    const s = this.state;
    s.busy = true;
    const events = [];
    for (const e of s.enemies) {
      if (e.hp <= 0) continue;
      const alive = s.players.map((p, i) => [p, i]).filter(([p]) => p.hp > 0);
      if (!alive.length) break;
      if (e.boss) {
        for (const [p, i] of alive) {
          p.hp = Math.max(0, p.hp - e.atk);
          events.push({ kind: "enemyHit", enemy: e.name, slot: i, damage: e.atk, hpAfter: p.hp, all: true });
        }
        this.addLog(`${e.name}の全体攻撃！全員に${e.atk}ダメージ`);
      } else {
        const [p, i] = alive[Math.floor(Math.random() * alive.length)];
        p.hp = Math.max(0, p.hp - e.atk);
        events.push({ kind: "enemyHit", enemy: e.name, slot: i, damage: e.atk, hpAfter: p.hp });
        this.addLog(`${e.name}の攻撃！${p.charName}に${e.atk}ダメージ`);
      }
    }
    await this.save();
    this.broadcast({ type: "enemyTurn", events, state: this.stateMessage() });
    this.later(this.delay(1300), async () => {
      if (this.state?.phase !== "battle") return;
      s.busy = false;
      if (s.players.every((p) => p.hp <= 0)) return this.finish(false);
      s.turnSlot = s.players.findIndex((p) => p.hp > 0);
      await this.save();
      this.broadcastState();
      this.maybeCpuTurn();
    });
  }

  async finish(clear) {
    const s = this.state;
    s.phase = "finished";
    s.busy = false;
    s.result = clear ? "clear" : "gameover";
    s.rematch = [false, false, false];
    this.addLog(clear ? "クエストクリア！" : "全滅してしまった…");
    await this.save();
    this.broadcastState();
  }
}

