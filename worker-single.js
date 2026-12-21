// 自動生成ファイル（scripts/build-single.mjs）。直接編集しないでください。
const STATIC_FILES = {"/":["text/html; charset=utf-8","<!DOCTYPE html>\n<html lang=\"ja\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no\">\n<title>ひっぱりクエスト オンライン Version2</title>\n<meta name=\"description\" content=\"最大3人オンライン協力。引っ張って弾いて敵を倒す協力ゲーム。\">\n<link rel=\"stylesheet\" href=\"/styles.css\">\n</head>\n<body>\n<header class=\"topbar\">\n  <span class=\"dots\" aria-hidden=\"true\"><i></i><i></i><i></i><i></i></span>\n  <h1>ひっぱりクエスト <span class=\"online-tag\">Version2</span></h1>\n  <span id=\"soundBtns\"></span>\n  <button id=\"homeBtn\" class=\"ghost-btn\" type=\"button\">トップへ</button>\n</header>\n\n<main id=\"app\">\n  <section id=\"screen-home\" class=\"screen\">\n    <p class=\"lead\">最大3人で協力！引っ張って弾いて、<br>味方に当ててコンボ、ボスを倒そう。</p>\n    <div class=\"version-toggle\" role=\"group\" aria-label=\"バージョン選択\">\n      <span class=\"version-btn selected\">Version2<br><span>貫通タイプ・新デザイン</span></span>\n      <a class=\"version-btn\" href=\"/v1/\">Version1（v1.0）<br><span>旧バージョンで遊ぶ</span></a>\n    </div>\n    <div class=\"card\">\n      <h2>オンライン協力</h2>\n      <label class=\"field\">あなたの名前\n        <input id=\"nameInput\" type=\"text\" maxlength=\"12\" placeholder=\"なまえ（12文字まで）\" autocomplete=\"off\">\n      </label>\n      <button id=\"createRoomBtn\" class=\"primary-btn\" type=\"button\">部屋を作る</button>\n      <div class=\"join-row\">\n        <input id=\"joinCode\" type=\"text\" maxlength=\"6\" placeholder=\"部屋コード\" autocomplete=\"off\" autocapitalize=\"characters\">\n        <button id=\"joinRoomBtn\" class=\"secondary-btn\" type=\"button\">部屋に入る</button>\n      </div>\n      <p class=\"hint\">1人でも開始できます。足りない味方はCPUが補います。</p>\n      <button id=\"resumeBtn\" class=\"ghost-btn hidden\" type=\"button\">前回の部屋に戻る</button>\n    </div>\n    <div class=\"card rules\">\n      <h2>ルール</h2>\n      <ul>\n        <li>自分の番に画面を引っ張って離すと、その逆方向へ飛びます。</li>\n        <li>敵に当たるとダメージ。反射タイプは壁や敵で跳ね返ります。</li>\n        <li>アオマルは貫通タイプ。敵をすり抜けて連続ヒットします。</li>\n        <li>味方に当たると友情コンボ（爆発／ビーム／回復）。</li>\n        <li>全員の番が終わると敵ターン。ボスは全体攻撃。</li>\n        <li>全3ステージ。最後のボスを倒せばクリア。</li>\n      </ul>\n    </div>\n  </section>\n\n  <section id=\"screen-lobby\" class=\"screen hidden\">\n    <div class=\"card\">\n      <h2>対戦部屋</h2>\n      <p class=\"room-code-label\">部屋コード</p>\n      <p id=\"roomCode\" class=\"room-code\">------</p>\n      <label class=\"field\">招待リンク\n        <input id=\"inviteLink\" type=\"text\" readonly>\n      </label>\n      <button id=\"copyLinkBtn\" class=\"secondary-btn\" type=\"button\">招待リンクをコピー</button>\n      <p id=\"copyMsg\" class=\"hint\" aria-live=\"polite\"></p>\n      <div id=\"lobbyPlayers\" class=\"lobby-players\"></div>\n      <p id=\"lobbyStatus\" class=\"status\" aria-live=\"polite\"></p>\n      <button id=\"readyBtn\" class=\"primary-btn\" type=\"button\">じゅんびOK</button>\n      <button id=\"startBtn\" class=\"primary-btn hidden\" type=\"button\">冒険を開始する</button>\n      <button id=\"leaveBtn\" class=\"ghost-btn\" type=\"button\">部屋を出る</button>\n    </div>\n  </section>\n\n  <section id=\"screen-game\" class=\"screen hidden\">\n    <div class=\"game-head\">\n      <span id=\"stageLabel\" class=\"stage-label\">ステージ1</span>\n      <span id=\"turnLabel\" class=\"turn-label\"></span>\n    </div>\n    <div id=\"partyRow\" class=\"party-row\"></div>\n    <div class=\"field-wrap\">\n      <canvas id=\"field\" width=\"360\" height=\"520\"></canvas>\n      <div id=\"powerWrap\" class=\"power-wrap hidden\"><div id=\"powerFill\"></div></div>\n    </div>\n    <p id=\"logLine\" class=\"log-line\" aria-live=\"polite\"></p>\n    <div id=\"resultBox\" class=\"result-box hidden\">\n      <p id=\"resultText\" class=\"result-text\"></p>\n      <button id=\"rematchBtn\" class=\"primary-btn\" type=\"button\">もう一度冒険する</button>\n      <p id=\"rematchStatus\" class=\"status\"></p>\n    </div>\n  </section>\n\n  <p id=\"errorMsg\" class=\"error-msg hidden\" role=\"alert\"></p>\n</main>\n<footer class=\"footer\"><p>名前以外の個人情報は扱いません。チャット機能はありません。</p></footer>\n<script type=\"module\" src=\"/app.js\"></script>\n</body>\n</html>\n"],"/index.html":["text/html; charset=utf-8","<!DOCTYPE html>\n<html lang=\"ja\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no\">\n<title>ひっぱりクエスト オンライン Version2</title>\n<meta name=\"description\" content=\"最大3人オンライン協力。引っ張って弾いて敵を倒す協力ゲーム。\">\n<link rel=\"stylesheet\" href=\"/styles.css\">\n</head>\n<body>\n<header class=\"topbar\">\n  <span class=\"dots\" aria-hidden=\"true\"><i></i><i></i><i></i><i></i></span>\n  <h1>ひっぱりクエスト <span class=\"online-tag\">Version2</span></h1>\n  <span id=\"soundBtns\"></span>\n  <button id=\"homeBtn\" class=\"ghost-btn\" type=\"button\">トップへ</button>\n</header>\n\n<main id=\"app\">\n  <section id=\"screen-home\" class=\"screen\">\n    <p class=\"lead\">最大3人で協力！引っ張って弾いて、<br>味方に当ててコンボ、ボスを倒そう。</p>\n    <div class=\"version-toggle\" role=\"group\" aria-label=\"バージョン選択\">\n      <span class=\"version-btn selected\">Version2<br><span>貫通タイプ・新デザイン</span></span>\n      <a class=\"version-btn\" href=\"/v1/\">Version1（v1.0）<br><span>旧バージョンで遊ぶ</span></a>\n    </div>\n    <div class=\"card\">\n      <h2>オンライン協力</h2>\n      <label class=\"field\">あなたの名前\n        <input id=\"nameInput\" type=\"text\" maxlength=\"12\" placeholder=\"なまえ（12文字まで）\" autocomplete=\"off\">\n      </label>\n      <button id=\"createRoomBtn\" class=\"primary-btn\" type=\"button\">部屋を作る</button>\n      <div class=\"join-row\">\n        <input id=\"joinCode\" type=\"text\" maxlength=\"6\" placeholder=\"部屋コード\" autocomplete=\"off\" autocapitalize=\"characters\">\n        <button id=\"joinRoomBtn\" class=\"secondary-btn\" type=\"button\">部屋に入る</button>\n      </div>\n      <p class=\"hint\">1人でも開始できます。足りない味方はCPUが補います。</p>\n      <button id=\"resumeBtn\" class=\"ghost-btn hidden\" type=\"button\">前回の部屋に戻る</button>\n    </div>\n    <div class=\"card rules\">\n      <h2>ルール</h2>\n      <ul>\n        <li>自分の番に画面を引っ張って離すと、その逆方向へ飛びます。</li>\n        <li>敵に当たるとダメージ。反射タイプは壁や敵で跳ね返ります。</li>\n        <li>アオマルは貫通タイプ。敵をすり抜けて連続ヒットします。</li>\n        <li>味方に当たると友情コンボ（爆発／ビーム／回復）。</li>\n        <li>全員の番が終わると敵ターン。ボスは全体攻撃。</li>\n        <li>全3ステージ。最後のボスを倒せばクリア。</li>\n      </ul>\n    </div>\n  </section>\n\n  <section id=\"screen-lobby\" class=\"screen hidden\">\n    <div class=\"card\">\n      <h2>対戦部屋</h2>\n      <p class=\"room-code-label\">部屋コード</p>\n      <p id=\"roomCode\" class=\"room-code\">------</p>\n      <label class=\"field\">招待リンク\n        <input id=\"inviteLink\" type=\"text\" readonly>\n      </label>\n      <button id=\"copyLinkBtn\" class=\"secondary-btn\" type=\"button\">招待リンクをコピー</button>\n      <p id=\"copyMsg\" class=\"hint\" aria-live=\"polite\"></p>\n      <div id=\"lobbyPlayers\" class=\"lobby-players\"></div>\n      <p id=\"lobbyStatus\" class=\"status\" aria-live=\"polite\"></p>\n      <button id=\"readyBtn\" class=\"primary-btn\" type=\"button\">じゅんびOK</button>\n      <button id=\"startBtn\" class=\"primary-btn hidden\" type=\"button\">冒険を開始する</button>\n      <button id=\"leaveBtn\" class=\"ghost-btn\" type=\"button\">部屋を出る</button>\n    </div>\n  </section>\n\n  <section id=\"screen-game\" class=\"screen hidden\">\n    <div class=\"game-head\">\n      <span id=\"stageLabel\" class=\"stage-label\">ステージ1</span>\n      <span id=\"turnLabel\" class=\"turn-label\"></span>\n    </div>\n    <div id=\"partyRow\" class=\"party-row\"></div>\n    <div class=\"field-wrap\">\n      <canvas id=\"field\" width=\"360\" height=\"520\"></canvas>\n      <div id=\"powerWrap\" class=\"power-wrap hidden\"><div id=\"powerFill\"></div></div>\n    </div>\n    <p id=\"logLine\" class=\"log-line\" aria-live=\"polite\"></p>\n    <div id=\"resultBox\" class=\"result-box hidden\">\n      <p id=\"resultText\" class=\"result-text\"></p>\n      <button id=\"rematchBtn\" class=\"primary-btn\" type=\"button\">もう一度冒険する</button>\n      <p id=\"rematchStatus\" class=\"status\"></p>\n    </div>\n  </section>\n\n  <p id=\"errorMsg\" class=\"error-msg hidden\" role=\"alert\"></p>\n</main>\n<footer class=\"footer\"><p>名前以外の個人情報は扱いません。チャット機能はありません。</p></footer>\n<script type=\"module\" src=\"/app.js\"></script>\n</body>\n</html>\n"],"/styles.css":["text/css; charset=utf-8","* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }\nhtml, body { margin: 0; padding: 0; }\nbody {\n  font-family: \"Hiragino Kaku Gothic ProN\", \"Hiragino Sans\", \"Noto Sans JP\", sans-serif;\n  background:\n    radial-gradient(120% 70% at 50% 0%, #0a3d47 0%, #062a33 45%, #03141f 100%);\n  background-attachment: fixed;\n  color: #eef6f7; line-height: 1.55; overflow-x: hidden;\n  touch-action: manipulation; min-height: 100dvh;\n}\n.topbar {\n  display: flex; align-items: center; gap: 8px;\n  padding: 8px 12px; background: transparent; color: #fff;\n}\n.dots { display: flex; gap: 5px; align-items: center; }\n.dots i { width: 7px; height: 7px; border-radius: 50%; display: block; }\n.dots i:nth-child(1) { background: #ffb340; }\n.dots i:nth-child(2) { background: #57c7e3; }\n.dots i:nth-child(3) { background: #2f7fb8; }\n.dots i:nth-child(4) { background: #7fd4ff; }\n.topbar h1 { font-size: 15px; margin: 0; flex: 1; white-space: nowrap; letter-spacing: .04em; }\n.online-tag {\n  background: transparent; color: #9fd8de; font-size: 10px; font-weight: 700;\n  border: 1px solid rgba(127,212,222,.45); border-radius: 3px; padding: 1px 5px; vertical-align: middle;\n}\n#soundBtns { display: flex; gap: 4px; }\n#soundBtns button {\n  min-width: 40px; height: 26px; padding: 2px 5px; border-radius: 4px;\n  font-size: 9px; font-weight: 700; letter-spacing: .03em; cursor: pointer;\n  border: 1px solid rgba(159,216,222,.4); background: rgba(6,42,51,.55); color: #bfe6ea;\n}\nmain { max-width: 480px; margin: 0 auto; padding: 8px 12px 16px; }\n.hidden { display: none !important; }\n.lead { font-size: 16px; font-weight: 700; text-align: center; margin: 10px 0 16px; color: #fff; }\n.card {\n  background: rgba(4, 30, 39, .72); border: 1px solid rgba(64, 122, 133, .45);\n  border-radius: 8px; padding: 16px; margin-bottom: 14px;\n}\n.card h2 { margin: 0 0 12px; font-size: 17px; color: #fff; }\n.field { display: block; font-size: 13px; font-weight: 700; margin-bottom: 12px; color: #bfe6ea; }\n.field input, .join-row input {\n  display: block; width: 100%; margin-top: 6px; padding: 12px;\n  font-size: 17px; border: 1px solid rgba(95, 160, 170, .55); border-radius: 6px;\n  background: rgba(3, 20, 31, .8); color: #fff;\n}\n.field input::placeholder, .join-row input::placeholder { color: #6f9aa3; }\n.join-row { display: flex; gap: 8px; margin-top: 12px; }\n.join-row input { flex: 1; margin-top: 0; text-transform: uppercase; letter-spacing: .2em; text-align: center; }\n.primary-btn, .secondary-btn, .ghost-btn {\n  display: block; width: 100%; padding: 13px; margin-top: 10px;\n  font-size: 17px; font-weight: 800; border-radius: 999px; cursor: pointer; border: 1px solid transparent;\n}\n.primary-btn { background: #e23b3b; color: #fff; box-shadow: 0 4px 18px rgba(226,59,59,.35); }\n.primary-btn:disabled { background: #5b3a3a; color: #c9a9a9; box-shadow: none; }\n.secondary-btn {\n  background: transparent; color: #bfe6ea; border-color: rgba(127,212,222,.55);\n  width: auto; padding: 11px 16px; margin-top: 0; white-space: nowrap; border-radius: 8px;\n}\n.ghost-btn { background: transparent; color: #9fc6cc; border-color: rgba(95,160,170,.4); font-size: 14px; padding: 9px; border-radius: 8px; }\n.topbar .ghost-btn { width: auto; margin: 0; color: #bfe6ea; font-size: 11px; padding: 5px 8px; border-radius: 4px; }\n.hint { font-size: 12px; color: #8fb8be; margin: 10px 0 0; }\n.status { font-size: 14px; font-weight: 700; text-align: center; min-height: 1.5em; color: #d9f0f2; }\n.rules ul { margin: 0; padding-left: 20px; font-size: 14px; color: #d5e9eb; }\n.room-code-label { text-align: center; margin: 0; font-size: 12px; color: #8fb8be; }\n.room-code { text-align: center; font-size: 38px; font-weight: 900; letter-spacing: .25em; margin: 2px 0 12px; color: #fff; }\n.lobby-players { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 14px 0 6px; }\n.lobby-player {\n  border: 1px solid rgba(64,122,133,.5); border-radius: 6px; padding: 10px 6px;\n  text-align: center; background: rgba(3,20,31,.65); min-height: 86px;\n}\n.lobby-player .pname { font-size: 14px; font-weight: 800; word-break: break-all; color: #fff; }\n.lobby-player .pchar { font-size: 11px; font-weight: 800; }\n.lobby-player .pstate { font-size: 11px; color: #8fb8be; }\n.lobby-player.ready { border-color: rgba(87,199,227,.8); }\n.lobby-player.empty { color: #6f9aa3; display: flex; align-items: center; justify-content: center; font-size: 12px; }\n.error-msg { background: rgba(80,18,18,.85); border: 1px solid #d9534f; color: #ffd9d6; border-radius: 8px; padding: 12px 14px; font-weight: 700; }\n.game-head { display: flex; gap: 10px; align-items: baseline; font-weight: 800; font-size: 13px; margin-bottom: 4px; }\n.stage-label { color: #fff; font-size: 17px; letter-spacing: .03em; }\n.turn-label { color: #ffd166; font-size: 12px; }\n.party-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 6px; }\n.party-chip {\n  background: transparent; border: none; border-radius: 0; padding: 2px 2px;\n  font-size: 11px; font-weight: 700; text-align: left; color: #d9f0f2;\n}\n.party-chip.turn { color: #fff; }\n.party-chip.dead { opacity: .4; }\n.party-chip .hpbar { height: 4px; background: rgba(255,255,255,.16); border-radius: 999px; overflow: hidden; margin-top: 3px; }\n.party-chip .hpfill { height: 100%; background: #43d17c; }\n.party-chip .hpfill.low { background: #e23b3b; }\n.field-wrap { position: relative; }\n#field {\n  display: block; width: 100%; height: auto; aspect-ratio: 360 / 520;\n  max-height: calc(100dvh - 205px); margin: 0 auto;\n  border: none; border-radius: 6px; background: #062a33;\n  touch-action: none;\n}\n.power-wrap {\n  position: absolute; left: 14px; right: 14px; bottom: 12px; height: 6px;\n  background: rgba(255,255,255,.18); border: none; border-radius: 999px; overflow: hidden;\n}\n#powerFill { height: 100%; width: 0; background: linear-gradient(90deg, #57c7e3, #ffd166, #e23b3b); }\n.log-line { font-size: 13px; font-weight: 700; text-align: center; min-height: 1.5em; margin: 8px 0 0; color: #eef6f7; }\n.result-box { text-align: center; margin-top: 8px; }\n.result-text { font-size: 26px; font-weight: 900; color: #fff; margin: 6px 0; }\n.footer { text-align: center; font-size: 12px; color: #6f9aa3; padding: 0 12px 20px; }\n@media (max-width: 600px) { .footer { display: none; } main { padding: 6px 8px 10px; } }\n\n.version-toggle { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 14px; }\n.version-btn {\n  display: block; text-align: center; text-decoration: none; padding: 10px;\n  font-size: 15px; font-weight: 800; border-radius: 6px; line-height: 1.35;\n  border: 1px solid rgba(64,122,133,.5); background: rgba(4,30,39,.6); color: #8fb8be;\n}\n.version-btn span { font-size: 11px; font-weight: 700; }\n.version-btn.selected { border-color: rgba(87,199,227,.85); background: rgba(8,52,63,.85); color: #fff; box-shadow: inset 0 -3px 0 #e23b3b; }\n.type-tag {\n  display: inline-block; margin-left: 3px; padding: 0 4px; border-radius: 3px;\n  border: 1px solid rgba(255,209,102,.55); color: #ffd166; font-size: 9px; font-weight: 800;\n}\n"],"/app.js":["text/javascript; charset=utf-8","import { FIELD, PLAYER_R, CHARACTERS } from \"/game.js\";\n\nconst $ = (id) => document.getElementById(id);\nconst screens = [\"home\", \"lobby\", \"game\"];\nfunction showScreen(name) {\n  for (const s of screens) $(\"screen-\" + s).classList.toggle(\"hidden\", s !== name);\n  window.scrollTo({ top: 0 });\n}\nfunction showError(message) {\n  const el = $(\"errorMsg\");\n  el.textContent = message;\n  el.classList.remove(\"hidden\");\n  clearTimeout(showError._t);\n  showError._t = setTimeout(() => el.classList.add(\"hidden\"), 6000);\n}\nfunction escapeHtml(s) {\n  return String(s).replace(/[&<>\"']/g, (c) => ({ \"&\": \"&amp;\", \"<\": \"&lt;\", \">\": \"&gt;\", '\"': \"&quot;\", \"'\": \"&#39;\" }[c]));\n}\n\n// ---- サウンド（Web Audio合成） ----\nlet audioCtx = null, masterGain = null, cachedNoise = null;\nlet soundOn = localStorage.getItem(\"hikihari-sound\") !== \"off\";\nlet bgmOn = localStorage.getItem(\"hikihari-bgm\") !== \"off\";\nfunction ensureAudio() {\n  if (!soundOn && !bgmOn) return null;\n  if (!audioCtx) {\n    try {\n      audioCtx = new (window.AudioContext || window.webkitAudioContext)();\n      const comp = audioCtx.createDynamicsCompressor();\n      comp.threshold.value = -16; comp.ratio.value = 8; comp.attack.value = 0.002; comp.release.value = 0.18;\n      masterGain = audioCtx.createGain(); masterGain.gain.value = 0.95;\n      masterGain.connect(comp).connect(audioCtx.destination);\n      cachedNoise = audioCtx.createBuffer(1, audioCtx.sampleRate * 0.25, audioCtx.sampleRate);\n      const d = cachedNoise.getChannelData(0);\n      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;\n    } catch { return null; }\n  }\n  if (audioCtx.state === \"suspended\") audioCtx.resume();\n  return audioCtx;\n}\nfunction tone(freq, dur = 0.12, type = \"sine\", vol = 0.14, delay = 0, slideTo = null) {\n  if (!soundOn) return;\n  const ctx = ensureAudio(); if (!ctx) return;\n  const t = ctx.currentTime + delay;\n  const osc = ctx.createOscillator(), gain = ctx.createGain();\n  osc.type = type; osc.frequency.setValueAtTime(freq, t);\n  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);\n  gain.gain.setValueAtTime(vol, t);\n  gain.gain.exponentialRampToValueAtTime(0.001, t + dur);\n  osc.connect(gain).connect(masterGain || ctx.destination);\n  osc.start(t); osc.stop(t + dur + 0.02);\n}\nfunction noiseBurst(dur = 0.15, vol = 0.2, delay = 0, freq = 900) {\n  if (!soundOn) return;\n  const ctx = ensureAudio(); if (!ctx) return;\n  const t = ctx.currentTime + delay;\n  const src = ctx.createBufferSource(); src.buffer = cachedNoise;\n  const filter = ctx.createBiquadFilter(); filter.type = \"lowpass\"; filter.frequency.value = freq;\n  const gain = ctx.createGain();\n  gain.gain.setValueAtTime(vol, t);\n  gain.gain.exponentialRampToValueAtTime(0.001, t + dur);\n  src.connect(filter).connect(gain).connect(masterGain || ctx.destination);\n  src.start(t); src.stop(t + dur + 0.02);\n}\nconst PENTA = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.7, 1318.5, 1568.0, 1760.0];\nconst sfx = {\n  click: () => tone(660, 0.06, \"triangle\", 0.08),\n  launch: () => { tone(280, 0.32, \"sine\", 0.16, 0, 980); noiseBurst(0.18, 0.05, 0, 2400); },\n  wall: (seq = 0) => { const f = 320 + Math.min(seq, 8) * 45; tone(f, 0.1, \"sine\", 0.13, 0, f * 1.9); noiseBurst(0.05, 0.06, 0, 1600); },\n  hit: (seq = 0, pierce = false) => {\n    const f = PENTA[Math.min(seq, PENTA.length - 1)];\n    noiseBurst(0.13, 0.24, 0, 1100);\n    tone(160 + seq * 12, 0.15, \"sine\", 0.24, 0, 65);\n    tone(f, 0.16, \"triangle\", 0.15);\n    tone(f * 2, 0.1, \"sine\", 0.07, 0.015);\n    if (pierce) tone(f * 1.5, 0.14, \"sine\", 0.1, 0.03, f * 2.4);\n  },\n  combo: (seq = 0) => { const base = Math.min(seq, 5); [0, 2, 4, 6].forEach((n, i) => tone(PENTA[Math.min(base + n, PENTA.length - 1)], 0.17, \"triangle\", 0.15, i * 0.055)); noiseBurst(0.16, 0.1, 0, 2000); },\n  heal: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, \"sine\", 0.11, i * 0.09)),\n  down: () => { tone(720, 0.35, \"triangle\", 0.15, 0, 140); noiseBurst(0.25, 0.16, 0, 800); [1047, 1319, 1568].forEach((f, i) => tone(f, 0.14, \"sine\", 0.1, 0.05 + i * 0.06)); },\n  hurt: () => tone(220, 0.25, \"sawtooth\", 0.09, 0, 140),\n  clear: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, \"triangle\", 0.16, i * 0.13)),\n  win: () => [523, 523, 659, 784, 1047].forEach((f, i) => tone(f, i === 4 ? 0.55 : 0.16, \"triangle\", 0.17, i * 0.15)),\n  lose: () => [494, 440, 392, 330].forEach((f, i) => tone(f, 0.3, \"triangle\", 0.13, i * 0.22)),\n};\n// BGM：明るいループ（コード＋プラック＋軽いキック）\nlet bgmTimer = null, bgmStep = 0, bgmNext = 0;\nconst BGM_CHORDS = [\n  { bass: 130.8, notes: [261.6, 329.6, 392.0] },\n  { bass: 98.0, notes: [246.9, 293.7, 392.0] },\n  { bass: 110.0, notes: [220.0, 261.6, 329.6] },\n  { bass: 87.3, notes: [174.6, 220.0, 261.6] },\n];\nfunction bgmTone(freq, at, dur, type, vol) {\n  const ctx = audioCtx; if (!ctx) return;\n  const osc = ctx.createOscillator(), gain = ctx.createGain(), filter = ctx.createBiquadFilter();\n  osc.type = type; osc.frequency.value = freq;\n  filter.type = \"lowpass\"; filter.frequency.value = 2200;\n  gain.gain.setValueAtTime(0.0001, at);\n  gain.gain.exponentialRampToValueAtTime(vol, at + 0.04);\n  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);\n  osc.connect(filter).connect(gain).connect(masterGain || ctx.destination);\n  osc.start(at); osc.stop(at + dur + 0.05);\n}\nfunction scheduleBgm() {\n  const ctx = audioCtx; if (!ctx || !bgmOn) return;\n  const beat = 60 / 132;\n  while (bgmNext < ctx.currentTime + 1.4) {\n    const chord = BGM_CHORDS[Math.floor(bgmStep / 4) % 4];\n    const inBar = bgmStep % 4;\n    const at = Math.max(bgmNext, ctx.currentTime + 0.02);\n    if (inBar === 0) { chord.notes.forEach((f) => bgmTone(f * 2, at, beat * 2.4, \"triangle\", 0.03)); bgmTone(chord.bass, at, beat * 1.6, \"sine\", 0.09); }\n    if (inBar === 2) bgmTone(chord.bass * 1.5, at, beat, \"sine\", 0.05);\n    if (Math.random() < 0.6) bgmTone(chord.notes[Math.floor(Math.random() * 3)] * 4, at + beat / 2, beat * 0.8, \"sine\", 0.028);\n    bgmNext += beat; bgmStep++;\n  }\n}\nfunction startBgm() {\n  if (!bgmOn || bgmTimer) return;\n  const ctx = ensureAudio(); if (!ctx) return;\n  bgmNext = ctx.currentTime + 0.1;\n  bgmTimer = setInterval(scheduleBgm, 200);\n  scheduleBgm();\n}\nfunction stopBgm() { if (bgmTimer) clearInterval(bgmTimer); bgmTimer = null; }\ndocument.addEventListener(\"pointerdown\", () => { ensureAudio(); startBgm(); });\ndocument.addEventListener(\"click\", (e) => { if (e.target.closest(\"button\")) sfx.click(); });\nconst bgmBtn = document.createElement(\"button\");\nconst soundBtn = document.createElement(\"button\");\nfunction renderSoundBtns() {\n  bgmBtn.textContent = bgmOn ? \"BGM ON\" : \"BGM OFF\";\n  soundBtn.textContent = soundOn ? \"音 ON\" : \"音 OFF\";\n}\nbgmBtn.onclick = () => { bgmOn = !bgmOn; localStorage.setItem(\"hikihari-bgm\", bgmOn ? \"on\" : \"off\"); renderSoundBtns(); if (bgmOn) startBgm(); else stopBgm(); };\nsoundBtn.onclick = () => { soundOn = !soundOn; localStorage.setItem(\"hikihari-sound\", soundOn ? \"on\" : \"off\"); renderSoundBtns(); if (soundOn) sfx.combo(); };\n$(\"soundBtns\").append(bgmBtn, soundBtn);\nrenderSoundBtns();\n\n// ---- オンライン接続 ----\nlet online = null; // { code, token, slot, name, ws, intentionalClose, reconnects }\nlet state = null;\nlet anim = null; // { slot, frames, events, startAt, doneEvents:Set }\nlet effects = []; // { x, y, text, color, until, born }\nlet sparks = []; // { x, y, vx, vy, born, life }\nfunction spawnSparks(x, y, n = 10) {\n  for (let i = 0; i < n; i++) {\n    const a = Math.random() * Math.PI * 2, sp = 40 + Math.random() * 130;\n    sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 30, born: performance.now(), life: 380 + Math.random() * 320 });\n  }\n}\nlet reactions = new Map(); // \"e{idx}\"/\"p{slot}\" -> { until, dx, dy }\nfunction react(key, dx = 0, dy = -1) {\n  reactions.set(key, { until: performance.now() + 380, dx, dy, born: performance.now() });\n}\n\nfunction saveSession() {\n  if (online) localStorage.setItem(\"hikihari-online\", JSON.stringify({ code: online.code, token: online.token, slot: online.slot, name: online.name, at: Date.now() }));\n}\nfunction loadSession() {\n  try {\n    const s = JSON.parse(localStorage.getItem(\"hikihari-online\") || \"null\");\n    if (s && Date.now() - s.at < 2 * 60 * 60 * 1000) return s;\n  } catch {}\n  return null;\n}\nasync function createRoom(name) {\n  const res = await fetch(\"/api/rooms\", { method: \"POST\", headers: { \"content-type\": \"application/json\" }, body: JSON.stringify({ name }) });\n  const data = await res.json().catch(() => ({}));\n  if (!res.ok) throw new Error(data.error || \"部屋を作れませんでした。\");\n  return data;\n}\nasync function joinRoom(code, name) {\n  const res = await fetch(`/api/rooms/${encodeURIComponent(code)}/join`, { method: \"POST\", headers: { \"content-type\": \"application/json\" }, body: JSON.stringify({ name }) });\n  const data = await res.json().catch(() => ({}));\n  if (!res.ok) throw new Error(data.error || \"部屋に入れませんでした。\");\n  return data;\n}\nfunction connect(session) {\n  stopOnline();\n  online = { ...session, ws: null, intentionalClose: false, reconnects: 0 };\n  openWs();\n}\nfunction openWs() {\n  const proto = location.protocol === \"https:\" ? \"wss:\" : \"ws:\";\n  const ws = new WebSocket(`${proto}//${location.host}/ws?room=${online.code}&token=${online.token}`);\n  online.ws = ws;\n  ws.addEventListener(\"open\", () => { online.reconnects = 0; });\n  ws.addEventListener(\"message\", (e) => { try { handleMessage(JSON.parse(e.data)); } catch {} });\n  ws.addEventListener(\"close\", () => {\n    if (!online || online.intentionalClose) return;\n    if (online.reconnects >= 8) { showError(\"接続が切れました。トップから前回の部屋に戻ってください。\"); return; }\n    online.reconnects++;\n    setTimeout(() => { if (online && !online.intentionalClose) openWs(); }, Math.min(6000, 700 * online.reconnects));\n  });\n}\nfunction send(msg) { if (online?.ws?.readyState === WebSocket.OPEN) online.ws.send(JSON.stringify(msg)); }\nfunction stopOnline() {\n  if (online) { online.intentionalClose = true; try { online.ws?.close(); } catch {} online = null; }\n  state = null; anim = null;\n}\n\nfunction handleMessage(msg) {\n  if (msg.type === \"error\") { showError(msg.message); return; }\n  if (msg.type === \"welcome\") { online.slot = msg.slot; saveSession(); return; }\n  if (msg.type === \"shot\") {\n    state = msg.state;\n    anim = { slot: msg.slot, frames: msg.frames, events: msg.events, startAt: performance.now(), fired: new Set() };\n    sfx.launch();\n    renderGame();\n    return;\n  }\n  if (msg.type === \"enemyTurn\") {\n    state = msg.state;\n    for (const ev of msg.events) {\n      const p = state.players[ev.slot];\n      if (p) { react(\"p\" + ev.slot, 0, 1); effects.push({ x: p.x, y: p.y - 28, text: \"-\" + ev.damage, color: \"#ff5a4e\", until: performance.now() + 1100, born: performance.now() }); }\n    }\n    if (msg.events.length) sfx.hurt();\n    renderGame();\n    return;\n  }\n  if (msg.type !== \"state\") return;\n  const prevPhase = state?.phase;\n  state = msg;\n  if (msg.phase === \"lobby\") { anim = null; showScreen(\"lobby\"); renderLobby(); return; }\n  showScreen(\"game\");\n  if (msg.phase === \"finished\" && prevPhase !== \"finished\") {\n    if (msg.result === \"clear\") sfx.win(); else sfx.lose();\n  }\n  renderGame();\n}\n\nfunction renderLobby() {\n  $(\"roomCode\").textContent = state.code;\n  $(\"inviteLink\").value = `${location.origin}${location.pathname}?room=${state.code}`;\n  $(\"lobbyPlayers\").innerHTML = state.players.map((p, slot) => {\n    if (!p) return `<div class=\"lobby-player empty\">参加待ち…<br>（CPUが補完）</div>`;\n    const st = [!p.connected ? \"切断中\" : \"接続中\", p.ready ? \"じゅんびOK\" : \"準備中\"].join(\" / \");\n    return `<div class=\"lobby-player${p.ready ? \" ready\" : \"\"}\">\n      <div class=\"pchar\" style=\"color:${CHARACTERS[slot].color}\">${escapeHtml(p.charName)}・${CHARACTERS[slot].typeName}</div>\n      <div class=\"pname\">${escapeHtml(p.name)}${slot === online.slot ? \"（あなた）\" : \"\"}${slot === 0 ? \" ・部屋の主\" : \"\"}</div>\n      <div class=\"pstate\">${st}</div></div>`;\n  }).join(\"\");\n  const me = state.players[online.slot];\n  $(\"readyBtn\").textContent = me?.ready ? \"じゅんびOKを取り消す\" : \"じゅんびOK\";\n  const humansReady = state.players.filter((p) => p && !p.cpu).every((p) => p.ready);\n  $(\"startBtn\").classList.toggle(\"hidden\", !(online.slot === 0 && humansReady));\n  $(\"lobbyStatus\").textContent = online.slot === 0\n    ? (humansReady ? \"開始できます。空きはCPU味方が入ります。\" : \"全員じゅんびOKになったら開始できます。\")\n    : \"部屋の主が開始するのを待っています。\";\n}\n\nfunction renderGame() {\n  if (!state) return;\n  $(\"stageLabel\").textContent = state.stageName || `ステージ${state.stage + 1}`;\n  const turnP = state.players[state.turnSlot];\n  $(\"turnLabel\").textContent = state.phase === \"finished\" ? \"\"\n    : state.busy ? \"進行中…\"\n    : state.turnSlot === online.slot ? \"あなたの番！引っ張って離そう\"\n    : `${turnP?.charName || \"\"}の番`;\n  $(\"partyRow\").innerHTML = state.players.map((p, slot) => {\n    if (!p) return `<div class=\"party-chip\">—</div>`;\n    const pct = Math.max(0, (p.hp / p.maxHp) * 100);\n    return `<div class=\"party-chip${slot === state.turnSlot && state.phase === \"battle\" ? \" turn\" : \"\"}${p.hp <= 0 ? \" dead\" : \"\"}\">\n      <span style=\"color:${CHARACTERS[slot].color}\">●</span> ${escapeHtml(p.charName)}<span class=\"type-tag\">${CHARACTERS[slot].typeName.replace(\"タイプ\", \"\")}</span>${slot === online.slot ? \"（あなた）\" : p.cpu ? \"（CPU）\" : \"\"}\n      <div class=\"hpbar\"><div class=\"hpfill${pct < 30 ? \" low\" : \"\"}\" style=\"width:${pct}%;background:${pct < 30 ? \"#e23b3b\" : CHARACTERS[slot].color}\"></div></div>\n      HP ${p.hp}/${p.maxHp}${p.hp <= 0 ? \" 倒れた\" : \"\"}</div>`;\n  }).join(\"\");\n  $(\"logLine\").textContent = state.log[state.log.length - 1] || \"\";\n  const finished = state.phase === \"finished\";\n  $(\"resultBox\").classList.toggle(\"hidden\", !finished);\n  if (finished) {\n    $(\"resultText\").textContent = state.result === \"clear\" ? \"クエストクリア！\" : \"全滅…\";\n    const humans = state.players.map((p, i) => [p, i]).filter(([p]) => p && !p.cpu);\n    const voted = humans.filter(([, i]) => state.rematch[i]).length;\n    $(\"rematchStatus\").textContent = `再戦投票 ${voted}/${humans.length}`;\n    $(\"rematchBtn\").disabled = Boolean(state.rematch[online.slot]);\n  }\n  draw();\n}\n\n// ---- Canvas描画 ----\nconst canvas = $(\"field\");\nconst ctx2d = canvas.getContext(\"2d\");\nlet drag = null; // { startX, startY, x, y }\n\nfunction drawEyes(x, y, r, lookX = 0, lookY = 0, blink = false) {\n  const c = ctx2d;\n  c.save();\n  c.shadowColor = \"rgba(255,255,255,.9)\"; c.shadowBlur = 5;\n  c.fillStyle = \"#fff\";\n  for (const side of [-1, 1]) {\n    const ex = x + side * r * 0.32 + lookX * r * 0.06, ey = y - r * 0.1 + lookY * r * 0.06;\n    c.beginPath();\n    c.ellipse(ex, ey, r * 0.11, blink ? r * 0.025 : r * 0.14, 0, 0, Math.PI * 2);\n    c.fill();\n  }\n  c.restore();\n}\nfunction reactionTransform(key) {\n  const r = reactions.get(key);\n  if (!r) return { ox: 0, oy: 0, sx: 1, sy: 1, flash: 0 };\n  const t = (performance.now() - r.born) / 380;\n  if (t >= 1) { reactions.delete(key); return { ox: 0, oy: 0, sx: 1, sy: 1, flash: 0 }; }\n  const decay = Math.exp(-4.5 * t);\n  const squash = Math.sin(t * Math.PI * 3) * 0.22 * decay;\n  return {\n    ox: r.dx * 13 * decay, oy: r.dy * 13 * decay - Math.sin(t * Math.PI) * 4,\n    sx: 1 + squash, sy: 1 - squash, flash: Math.max(0, 1 - t * 3.2),\n  };\n}\n// ROUNDS風：丸い体＋大きな目＋細い手足\nfunction drawPlayer(x, y, r, ch, opts = {}) {\n  const c = ctx2d;\n  const tr = reactionTransform(opts.key);\n  x += tr.ox; y += tr.oy;\n  const bob = opts.moving ? 0 : Math.sin(performance.now() / 320 + (opts.phase || 0)) * 1.6;\n  y += bob;\n  c.save();\n  c.translate(x, y); c.scale(tr.sx, tr.sy); c.translate(-x, -y);\n  // 細い足\n  c.strokeStyle = \"rgba(3,20,31,.85)\"; c.lineWidth = 2.6; c.lineCap = \"round\";\n  const step = opts.moving ? Math.sin(performance.now() / 55) * 5 : 0;\n  c.beginPath(); c.moveTo(x - r * 0.35, y + r * 0.8); c.lineTo(x - r * 0.45, y + r * 1.28 + step * 0.4); c.stroke();\n  c.beginPath(); c.moveTo(x + r * 0.35, y + r * 0.8); c.lineTo(x + r * 0.45, y + r * 1.28 - step * 0.4); c.stroke();\n  // 細い腕\n  const armSwing = opts.moving ? Math.sin(performance.now() / 55) * 6 : Math.sin(performance.now() / 420 + (opts.phase || 0)) * 2;\n  c.beginPath(); c.moveTo(x - r * 0.85, y + r * 0.1); c.lineTo(x - r * 1.25, y + r * 0.55 + armSwing); c.stroke();\n  c.beginPath(); c.moveTo(x + r * 0.85, y + r * 0.1); c.lineTo(x + r * 1.25, y + r * 0.55 - armSwing); c.stroke();\n  // 丸い体\n  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);\n  c.fillStyle = ch.color; c.fill();\n  if (tr.flash > 0) {\n    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);\n    c.fillStyle = `rgba(255,255,255,${tr.flash * 0.75})`; c.fill();\n  }\n  drawEyes(x, y, r, opts.lookX || 0, opts.lookY || 0, opts.blink);\n  // 口\n  c.strokeStyle = \"rgba(3,20,31,.75)\"; c.lineWidth = 1.8;\n  c.beginPath(); c.arc(x, y + r * 0.3, r * 0.16, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();\n  // 貫通タイプの目印：頭上の矢印\n  if (ch.type === \"pierce\") {\n    c.fillStyle = \"#ffd166\";\n    c.beginPath();\n    c.moveTo(x, y - r - 13); c.lineTo(x + 7, y - r - 4); c.lineTo(x + 2.5, y - r - 4);\n    c.lineTo(x + 2.5, y - r + 1); c.lineTo(x - 2.5, y - r + 1); c.lineTo(x - 2.5, y - r - 4);\n    c.lineTo(x - 7, y - r - 4); c.closePath(); c.fill();\n  }\n  c.restore();\n}\nfunction shapePath(shape, x, y, r) {\n  const c = ctx2d;\n  c.beginPath();\n  if (shape === \"rock\") {\n    const pts = [[-0.85,-0.55],[-0.35,-0.95],[0.45,-0.9],[0.95,-0.3],[0.8,0.65],[0.1,0.95],[-0.7,0.8],[-1,0.1]];\n    pts.forEach(([px, py], i) => i ? c.lineTo(x + px * r, y + py * r) : c.moveTo(x + px * r, y + py * r));\n    c.closePath();\n  } else if (shape === \"star\" || shape === \"spiky\" || shape === \"boss\") {\n    const spikes = shape === \"boss\" ? 12 : shape === \"spiky\" ? 14 : 5;\n    const inner = shape === \"star\" ? 0.55 : 0.78;\n    for (let i = 0; i < spikes * 2; i++) {\n      const a = (i / (spikes * 2)) * Math.PI * 2 - Math.PI / 2;\n      const rr = i % 2 ? r * inner : r * 1.12;\n      const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;\n      i ? c.lineTo(px, py) : c.moveTo(px, py);\n    }\n    c.closePath();\n  } else if (shape === \"ghost\") {\n    c.arc(x, y - r * 0.1, r, Math.PI, 0);\n    c.lineTo(x + r, y + r * 0.85);\n    for (let i = 0; i < 4; i++) {\n      const wx = x + r - (i + 0.5) * (r * 0.5);\n      c.quadraticCurveTo(wx, y + r * 0.45, x + r - (i + 1) * (r * 0.5), y + r * 0.85);\n    }\n    c.closePath();\n  } else if (shape === \"slime\") {\n    c.ellipse(x, y + r * 0.12, r * 1.05, r * 0.88, 0, 0, Math.PI * 2);\n  } else {\n    c.arc(x, y, r, 0, Math.PI * 2);\n  }\n}\nfunction drawEnemy(e, idx) {\n  const c = ctx2d;\n  const tr = reactionTransform(\"e\" + idx);\n  const x = e.x + tr.ox, y = e.y + tr.oy + Math.sin(performance.now() / 480 + idx * 1.7) * 2;\n  const r = e.r;\n  c.save();\n  c.translate(x, y); c.scale(tr.sx, tr.sy); c.translate(-x, -y);\n  if (e.shape === \"bat\") {\n    const flap = Math.sin(performance.now() / 130 + idx) * 7;\n    c.fillStyle = e.dark;\n    for (const side of [-1, 1]) {\n      c.beginPath();\n      c.moveTo(x + side * r * 0.6, y);\n      c.quadraticCurveTo(x + side * r * 1.7, y - r * 0.9 - flap, x + side * r * 1.85, y + r * 0.25 - flap * 0.4);\n      c.quadraticCurveTo(x + side * r * 1.2, y + r * 0.15, x + side * r * 0.7, y + r * 0.55);\n      c.closePath(); c.fill();\n    }\n    // 耳\n    c.beginPath(); c.moveTo(x - r * 0.55, y - r * 0.7); c.lineTo(x - r * 0.35, y - r * 1.25); c.lineTo(x - r * 0.05, y - r * 0.8); c.closePath(); c.fill();\n    c.beginPath(); c.moveTo(x + r * 0.55, y - r * 0.7); c.lineTo(x + r * 0.35, y - r * 1.25); c.lineTo(x + r * 0.05, y - r * 0.8); c.closePath(); c.fill();\n  }\n  if (e.shape === \"mushroom\") {\n    c.fillStyle = \"#fff4e0\";\n    c.beginPath(); c.ellipse(x, y + r * 0.35, r * 0.62, r * 0.62, 0, 0, Math.PI * 2); c.fill();\n    c.beginPath(); c.arc(x, y + r * 0.05, r * 1.08, Math.PI, 0); c.closePath();\n    c.fillStyle = e.color; c.fill();\n    c.fillStyle = \"rgba(255,255,255,.9)\";\n    for (const [dx, dy, rr] of [[-0.45,-0.5,0.2],[0.1,-0.72,0.26],[0.55,-0.38,0.17]]) {\n      c.beginPath(); c.arc(x + dx * r, y + dy * r, rr * r, 0, Math.PI * 2); c.fill();\n    }\n  } else {\n    shapePath(e.shape, x, y, r);\n    c.fillStyle = e.color; c.fill();\n  }\n  if (e.shape === \"boss\") {\n    // 角と王冠\n    c.fillStyle = \"#ffd166\";\n    c.beginPath();\n    c.moveTo(x - r * 0.42, y - r * 1.02); c.lineTo(x - r * 0.42, y - r * 1.38);\n    c.lineTo(x - r * 0.14, y - r * 1.14); c.lineTo(x, y - r * 1.45);\n    c.lineTo(x + r * 0.14, y - r * 1.14); c.lineTo(x + r * 0.42, y - r * 1.38);\n    c.lineTo(x + r * 0.42, y - r * 1.02); c.closePath(); c.fill();\n  }\n  if (tr.flash > 0) {\n    shapePath(e.shape, x, y, r);\n    c.fillStyle = `rgba(255,255,255,${tr.flash * 0.8})`; c.fill();\n  }\n  const angry = e.boss || e.shape === \"spiky\" || e.shape === \"rock\";\n  drawEyes(x, y + (e.shape === \"mushroom\" ? r * 0.3 : 0), r * (e.boss ? 0.9 : 1), 0, 0.25);\n  if (angry) {\n    c.strokeStyle = \"rgba(3,20,31,.8)\"; c.lineWidth = 2.4; c.lineCap = \"round\";\n    c.beginPath(); c.moveTo(x - r * 0.52, y - r * 0.42); c.lineTo(x - r * 0.16, y - r * 0.28); c.stroke();\n    c.beginPath(); c.moveTo(x + r * 0.52, y - r * 0.42); c.lineTo(x + r * 0.16, y - r * 0.28); c.stroke();\n  }\n  // 口（牙つき）\n  c.strokeStyle = \"rgba(3,20,31,.75)\"; c.lineWidth = 1.8;\n  const my = y + r * (e.shape === \"mushroom\" ? 0.62 : 0.34);\n  c.beginPath(); c.arc(x, my, r * 0.22, 0.1 * Math.PI, 0.9 * Math.PI); c.stroke();\n  c.fillStyle = \"#fff\";\n  c.beginPath(); c.moveTo(x - r * 0.14, my + r * 0.12); c.lineTo(x - r * 0.05, my + r * 0.3); c.lineTo(x + r * 0.03, my + r * 0.12); c.closePath(); c.fill();\n  c.restore();\n}\nfunction hpBar(x, y, w, hp, maxHp) {\n  ctx2d.fillStyle = \"rgba(255,255,255,.18)\";\n  ctx2d.fillRect(x - w / 2, y, w, 3);\n  ctx2d.fillStyle = hp / maxHp < 0.3 ? \"#e23b3b\" : \"#ff5a4e\";\n  ctx2d.fillRect(x - w / 2, y, w * Math.max(0, hp / maxHp), 3);\n}\nfunction currentShooterPos() {\n  if (!anim) return null;\n  const idx = Math.min(anim.frames.length - 1, Math.floor((performance.now() - anim.startAt) / 33));\n  // イベント発火（音とエフェクト）\n  anim.events.forEach((ev, i) => {\n    if (ev.frame <= idx && !anim.fired.has(i)) {\n      anim.fired.add(i);\n      const nowMs = performance.now();\n      if (ev.kind === \"hit\" || ev.kind === \"comboHit\") {\n        sfx.hit(ev.seq || 0, ev.pierce);\n        react(\"e\" + ev.enemy, ev.dirX || 0, ev.dirY || -1);\n        spawnSparks(ev.x, ev.y, ev.pierce ? 14 : 10);\n        effects.push({ x: ev.x, y: ev.y - 28, text: \"-\" + ev.damage, color: \"#ffb340\", until: nowMs + 900, born: nowMs });\n        anim.startAt += 55; // ヒットストップ\n      }\n      else if (ev.kind === \"combo\") {\n        sfx.combo(ev.seq || 0);\n        react(\"p\" + ev.slot, 0, -1);\n        spawnSparks(ev.x, ev.y, 18);\n        effects.push({ x: ev.x, y: ev.y - 34, text: ev.comboName + \"！\", color: \"#ffd166\", until: nowMs + 1200, born: nowMs });\n        anim.startAt += 70;\n      }\n      else if (ev.kind === \"heal\") { sfx.heal(); effects.push({ x: FIELD.w / 2, y: 60, text: \"全員 +\" + ev.amount + \" 回復\", color: \"#43d17c\", until: nowMs + 1200, born: nowMs }); }\n      else if (ev.kind === \"enemyDown\") { sfx.down(); spawnSparks(ev.x, ev.y, 26); effects.push({ x: ev.x, y: ev.y - 20, text: \"たおした！\", color: \"#ff5a4e\", until: nowMs + 1100, born: nowMs }); }\n      else if (ev.kind === \"wall\") { sfx.wall(ev.seq || 0); spawnSparks(ev.x, ev.y, 5); }\n    }\n  });\n  if (idx >= anim.frames.length - 1 && performance.now() - anim.startAt > anim.frames.length * 33 + 350) {\n    anim = null;\n    return null;\n  }\n  return anim.frames[idx];\n}\n\n// 赤茶の足場ブロック＋長い影（見た目のみ。物理は従来通り）\nfunction drawPlatform(x, y, w, pillarH = 64) {\n  const c = ctx2d;\n  // 長い影（左下へ）\n  c.fillStyle = \"rgba(2,16,32,.55)\";\n  c.beginPath();\n  c.moveTo(x, y + 11); c.lineTo(x + w, y + 11);\n  c.lineTo(x + w - 52, y + 11 + 86); c.lineTo(x - 52, y + 11 + 86);\n  c.closePath(); c.fill();\n  // 支柱\n  c.fillStyle = \"#2b1d22\";\n  c.fillRect(x + w / 2 - 9, y + 11, 18, pillarH);\n  // 足場\n  c.fillStyle = \"#9c3d33\";\n  c.fillRect(x, y, w, 11);\n  c.fillStyle = \"rgba(255,255,255,.10)\";\n  c.fillRect(x, y, w, 2);\n}\nfunction drawFieldBackground() {\n  const c = ctx2d;\n  const grad = c.createLinearGradient(0, 0, 0, FIELD.h);\n  grad.addColorStop(0, \"#0a3d47\"); grad.addColorStop(0.45, \"#062a33\"); grad.addColorStop(1, \"#03141f\");\n  c.fillStyle = grad; c.fillRect(0, 0, FIELD.w, FIELD.h);\n  // うっすらした縦線\n  c.strokeStyle = \"rgba(159,216,222,.07)\"; c.lineWidth = 1;\n  for (const x of [36, 180, 324]) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, FIELD.h); c.stroke(); }\n  // 装飾の小ブロック\n  drawPlatform(14, 300, 22, 0);\n  drawPlatform(324, 356, 22, 0);\n  drawPlatform(28, 392, 64, 46);\n  drawPlatform(268, 392, 64, 46);\n}\n\nfunction draw() {\n  const c = ctx2d;\n  c.clearRect(0, 0, FIELD.w, FIELD.h);\n  drawFieldBackground();\n  if (!state) {\n    // トップ表示前でも世界観が見えるよう、足場とキャラだけ置く\n    drawPlatform(110, 486, 140, 30);\n    CHARACTERS.forEach((ch, i) => drawPlayer(90 + i * 90, 466, 13, ch, { key: \"idle\" + i, phase: i * 2.1 }));\n    return;\n  }\n\n  // 敵の足場（敵の真下）\n  state.enemies.forEach((e) => {\n    if (e.hp <= 0) return;\n    const w = Math.max(64, e.r * 3.4);\n    drawPlatform(e.x - w / 2, e.y + e.r * 0.92, w, e.boss ? 92 : 58);\n  });\n  // 味方の足場（下段の長い足場）\n  drawPlatform(28, 486, 304, 30);\n\n  state.enemies.forEach((e, idx) => {\n    if (e.hp <= 0) return;\n    drawEnemy({ ...e, r: e.r * 0.84 }, idx);\n    hpBar(e.x, e.y - e.r - 14, Math.max(36, e.r * 1.6), e.hp, e.maxHp);\n    c.fillStyle = \"rgba(238,246,247,.85)\"; c.font = \"bold 10px sans-serif\"; c.textAlign = \"center\";\n    c.fillText(e.name, e.x, e.y - e.r - 20);\n  });\n\n  const shooterPos = currentShooterPos();\n\n  // 発射中の光る軌跡\n  if (anim && shooterPos) {\n    const idx = Math.min(anim.frames.length - 1, Math.floor((performance.now() - anim.startAt) / 33));\n    const from = Math.max(0, idx - 16);\n    c.save();\n    c.lineCap = \"round\"; c.lineJoin = \"round\";\n    c.shadowColor = \"rgba(255,180,40,.95)\"; c.shadowBlur = 16;\n    c.strokeStyle = \"rgba(255,214,90,.95)\"; c.lineWidth = 5;\n    c.beginPath();\n    for (let i = from; i <= idx; i++) {\n      const f = anim.frames[i];\n      i === from ? c.moveTo(f.x, f.y) : c.lineTo(f.x, f.y);\n    }\n    c.stroke();\n    c.shadowBlur = 22; c.fillStyle = \"#ffe9a8\";\n    c.beginPath(); c.arc(shooterPos.x, shooterPos.y, 9, 0, Math.PI * 2); c.fill();\n    c.restore();\n    if (Math.random() < 0.7) spawnSparks(shooterPos.x, shooterPos.y, 2);\n  }\n\n  state.players.forEach((p, slot) => {\n    if (!p) return;\n    const pos = (anim && anim.slot === slot && shooterPos) ? shooterPos : p;\n    const ch = CHARACTERS[slot];\n    if (slot === state.turnSlot && state.phase === \"battle\" && !state.busy && p.hp > 0) {\n      c.beginPath(); c.arc(pos.x, pos.y, 21 + Math.sin(performance.now() / 180) * 2, 0, Math.PI * 2);\n      c.strokeStyle = \"rgba(255,255,255,.75)\"; c.lineWidth = 1.6; c.stroke();\n    }\n    c.globalAlpha = p.hp <= 0 ? 0.35 : 1;\n    const moving = Boolean(anim && anim.slot === slot && shooterPos);\n    drawPlayer(pos.x, pos.y, 13, ch, {\n      key: \"p\" + slot, phase: slot * 2.1, moving,\n      blink: p.hp <= 0 || (performance.now() + slot * 900) % 3400 < 110,\n    });\n    c.globalAlpha = 1;\n    c.fillStyle = \"rgba(238,246,247,.9)\"; c.font = \"bold 10px sans-serif\"; c.textAlign = \"center\";\n    c.fillText(p.charName + \"・\" + ch.typeName.replace(\"タイプ\", \"\") + (slot === online.slot ? \"（あなた）\" : \"\"), pos.x, pos.y - 30);\n    hpBar(pos.x, pos.y - 26, 38, p.hp, p.maxHp);\n  });\n\n  // 引っ張りガイド：細い白い点線＋照準\n  if (drag && state.phase === \"battle\") {\n    const me = state.players[online.slot];\n    const dx = drag.startX - drag.x, dy = drag.startY - drag.y;\n    const len = Math.hypot(dx, dy);\n    if (len > 8) {\n      const ux = dx / len, uy = dy / len;\n      const dist = 24 + Math.min(190, len * 1.25);\n      let gx = me.x + ux * dist, gy = me.y + uy * dist;\n      if (gx < PLAYER_R) gx = PLAYER_R * 2 - gx;\n      if (gx > FIELD.w - PLAYER_R) gx = (FIELD.w - PLAYER_R) * 2 - gx;\n      if (gy < PLAYER_R) gy = PLAYER_R * 2 - gy;\n      if (gy > FIELD.h - PLAYER_R) gy = (FIELD.h - PLAYER_R) * 2 - gy;\n      c.save();\n      c.strokeStyle = \"rgba(255,255,255,.92)\"; c.lineWidth = 1.6;\n      c.setLineDash([1.5, 6]); c.lineCap = \"round\";\n      c.beginPath(); c.moveTo(me.x + ux * 20, me.y + uy * 20); c.lineTo(gx, gy); c.stroke();\n      c.setLineDash([]);\n      c.beginPath(); c.arc(gx, gy, 7, 0, Math.PI * 2); c.stroke();\n      c.beginPath(); c.arc(gx, gy, 2, 0, Math.PI * 2);\n      c.fillStyle = \"#fff\"; c.fill();\n      // 引っ張り側の線\n      c.strokeStyle = \"rgba(255,255,255,.35)\"; c.lineWidth = 1.4;\n      c.beginPath(); c.moveTo(me.x, me.y); c.lineTo(me.x - ux * Math.min(64, len), me.y - uy * Math.min(64, len)); c.stroke();\n      c.restore();\n    }\n  }\n\n  // 火花\n  const now = performance.now();\n  sparks = sparks.filter((sp) => now - sp.born < sp.life);\n  c.save();\n  c.shadowColor = \"rgba(255,180,40,.9)\"; c.shadowBlur = 6;\n  for (const sp of sparks) {\n    const age = (now - sp.born) / 1000;\n    const x = sp.x + sp.vx * age, y = sp.y + sp.vy * age + 160 * age * age;\n    c.globalAlpha = Math.max(0, 1 - (now - sp.born) / sp.life);\n    c.fillStyle = \"#ffd166\";\n    c.fillRect(x - 1.4, y - 1.4, 2.8, 2.8);\n  }\n  c.restore();\n  c.globalAlpha = 1;\n\n  effects = effects.filter((e) => e.until > now);\n  for (const e of effects) {\n    const age = (now - (e.born || now)) / 900;\n    const pop = 1 + Math.max(0, 0.55 - age * 2.2);\n    c.font = `bold ${Math.round(16 * pop)}px sans-serif`; c.textAlign = \"center\";\n    c.lineWidth = 4; c.strokeStyle = \"rgba(3,20,31,.9)\";\n    const ey = e.y - age * 26;\n    c.strokeText(e.text, e.x, ey);\n    c.fillStyle = e.color; c.fillText(e.text, e.x, ey);\n  }\n}\nfunction loop() {\n  if (!$(\"screen-game\").classList.contains(\"hidden\")) draw();\n  requestAnimationFrame(loop);\n}\nrequestAnimationFrame(loop);\n\n// ---- 引っ張り操作 ----\nfunction canvasPos(e) {\n  const rect = canvas.getBoundingClientRect();\n  return {\n    x: (e.clientX - rect.left) * (FIELD.w / rect.width),\n    y: (e.clientY - rect.top) * (FIELD.h / rect.height),\n  };\n}\nfunction myTurn() {\n  return state && state.phase === \"battle\" && !state.busy && state.turnSlot === online.slot\n    && state.players[online.slot]?.hp > 0 && !anim;\n}\ncanvas.addEventListener(\"pointerdown\", (e) => {\n  if (!myTurn()) return;\n  const p = canvasPos(e);\n  drag = { startX: p.x, startY: p.y, x: p.x, y: p.y };\n  canvas.setPointerCapture(e.pointerId);\n  $(\"powerWrap\").classList.remove(\"hidden\");\n});\ncanvas.addEventListener(\"pointermove\", (e) => {\n  if (!drag) return;\n  const p = canvasPos(e);\n  drag.x = p.x; drag.y = p.y;\n  const len = Math.hypot(drag.startX - drag.x, drag.startY - drag.y);\n  $(\"powerFill\").style.width = Math.min(100, (len / 160) * 100) + \"%\";\n});\nfunction endDrag(cancel) {\n  if (!drag) return;\n  const dx = drag.startX - drag.x, dy = drag.startY - drag.y;\n  const len = Math.hypot(dx, dy);\n  drag = null;\n  $(\"powerWrap\").classList.add(\"hidden\");\n  if (cancel || len < 18 || !myTurn()) return;\n  send({ type: \"shoot\", angle: Math.atan2(dy, dx), power: Math.min(1, Math.max(0.08, len / 160)) });\n}\ncanvas.addEventListener(\"pointerup\", () => endDrag(false));\ncanvas.addEventListener(\"pointercancel\", () => endDrag(true));\n\n// ---- UIイベント ----\nfunction cleanName(v) { return String(v || \"\").trim().slice(0, 12) || \"プレイヤー\"; }\n$(\"createRoomBtn\").addEventListener(\"click\", async () => {\n  const name = cleanName($(\"nameInput\").value);\n  $(\"createRoomBtn\").disabled = true;\n  try {\n    const data = await createRoom(name);\n    connect({ code: data.code, token: data.token, slot: data.slot, name });\n    saveSession();\n  } catch (e) { showError(e.message); }\n  $(\"createRoomBtn\").disabled = false;\n});\n$(\"joinRoomBtn\").addEventListener(\"click\", async () => {\n  const name = cleanName($(\"nameInput\").value);\n  const code = $(\"joinCode\").value.trim().toUpperCase();\n  if (!/^[A-Z0-9]{6}$/.test(code)) return showError(\"部屋コードは6文字です。\");\n  $(\"joinRoomBtn\").disabled = true;\n  try {\n    const data = await joinRoom(code, name);\n    connect({ code: data.code, token: data.token, slot: data.slot, name });\n    saveSession();\n  } catch (e) { showError(e.message); }\n  $(\"joinRoomBtn\").disabled = false;\n});\n$(\"readyBtn\").addEventListener(\"click\", () => {\n  const me = state?.players[online.slot];\n  send({ type: \"ready\", ready: !me?.ready });\n});\n$(\"startBtn\").addEventListener(\"click\", () => send({ type: \"start\" }));\n$(\"copyLinkBtn\").addEventListener(\"click\", async () => {\n  try { await navigator.clipboard.writeText($(\"inviteLink\").value); $(\"copyMsg\").textContent = \"コピーしました。相手に送ってください。\"; }\n  catch { $(\"inviteLink\").select(); $(\"copyMsg\").textContent = \"リンクを選択しました。コピーしてください。\"; }\n});\n$(\"rematchBtn\").addEventListener(\"click\", () => send({ type: \"rematch\" }));\nfunction goHome() {\n  stopOnline();\n  showScreen(\"home\");\n  refreshResume();\n}\n$(\"leaveBtn\").addEventListener(\"click\", goHome);\n$(\"homeBtn\").addEventListener(\"click\", goHome);\nfunction refreshResume() {\n  $(\"resumeBtn\").classList.toggle(\"hidden\", !loadSession());\n}\n$(\"resumeBtn\").addEventListener(\"click\", () => {\n  const s = loadSession();\n  if (s) connect(s);\n});\nrefreshResume();\nconst roomParam = new URLSearchParams(location.search).get(\"room\");\nif (roomParam) $(\"joinCode\").value = roomParam.toUpperCase().slice(0, 6);\ndraw();\n"],"/game.js":["text/javascript; charset=utf-8","// ひっぱりクエスト オンライン：共有ゲームロジック（物理・ステージ定義）\n// サーバー（Durable Object）がこのシミュレーションで結果を確定し、\n// 軌跡フレームを全クライアントへ送って同期再生する。\n\nexport const FIELD = { w: 360, h: 520 };\nexport const PLAYER_R = 16;\n\nexport const CHARACTERS = [\n  { name: \"アカマル\", color: \"#f2604c\", dark: \"#b23a2a\", hp: 110, atk: 26, combo: \"burst\", comboName: \"ばくはつコンボ\", type: \"reflect\", typeName: \"反射タイプ\" },\n  { name: \"アオマル\", color: \"#3d9be9\", dark: \"#1f639e\", hp: 95, atk: 22, combo: \"beam\", comboName: \"ビームコンボ\", type: \"pierce\", typeName: \"貫通タイプ\" },\n  { name: \"ミドリマル\", color: \"#43b96b\", dark: \"#247a42\", hp: 100, atk: 18, combo: \"heal\", comboName: \"かいふくコンボ\", type: \"reflect\", typeName: \"反射タイプ\" },\n];\n\nexport const STAGES_V1 = [\n  {\n    name: \"ステージ1 もりの入口\",\n    enemies: [\n      { name: \"スライムン\", x: 90, y: 120, r: 20, hp: 60, atk: 8, color: \"#7bc96f\" },\n      { name: \"スライムン\", x: 270, y: 120, r: 20, hp: 60, atk: 8, color: \"#7bc96f\" },\n      { name: \"キノコロン\", x: 180, y: 210, r: 22, hp: 80, atk: 10, color: \"#c96f9b\" },\n    ],\n  },\n  {\n    name: \"ステージ2 どうくつの奥\",\n    enemies: [\n      { name: \"コウモリン\", x: 70, y: 100, r: 18, hp: 55, atk: 10, color: \"#8a7bd8\" },\n      { name: \"コウモリン\", x: 290, y: 100, r: 18, hp: 55, atk: 10, color: \"#8a7bd8\" },\n      { name: \"イワゴロン\", x: 120, y: 220, r: 24, hp: 110, atk: 12, color: \"#9b9484\" },\n      { name: \"イワゴロン\", x: 245, y: 220, r: 24, hp: 110, atk: 12, color: \"#9b9484\" },\n      { name: \"キノコロン\", x: 180, y: 140, r: 22, hp: 85, atk: 11, color: \"#c96f9b\" },\n    ],\n  },\n  {\n    name: \"ステージ3 ボス戦\",\n    enemies: [\n      { name: \"スライムン\", x: 70, y: 200, r: 20, hp: 70, atk: 10, color: \"#7bc96f\" },\n      { name: \"スライムン\", x: 290, y: 200, r: 20, hp: 70, atk: 10, color: \"#7bc96f\" },\n      { name: \"ドラゴンゴ\", x: 180, y: 130, r: 36, hp: 460, atk: 18, color: \"#d84a4a\", boss: true },\n    ],\n  },\n];\n\nexport const STAGES = [\n  {\n    name: \"ステージ1 もりの入口\",\n    enemies: [\n      { name: \"スライムン\", shape: \"slime\", x: 80, y: 110, r: 20, hp: 60, atk: 8, color: \"#7bc96f\", dark: \"#4a8a42\" },\n      { name: \"ホシッコ\", shape: \"star\", x: 280, y: 110, r: 19, hp: 55, atk: 9, color: \"#f2c94c\", dark: \"#c79a1e\" },\n      { name: \"キノコロン\", shape: \"mushroom\", x: 180, y: 205, r: 22, hp: 80, atk: 10, color: \"#e58bb1\", dark: \"#b85a84\" },\n      { name: \"スライムン\", shape: \"slime\", x: 180, y: 95, r: 18, hp: 50, atk: 8, color: \"#5da86a\", dark: \"#4a8a42\" },\n    ],\n  },\n  {\n    name: \"ステージ2 どうくつの奥\",\n    enemies: [\n      { name: \"コウモリン\", shape: \"bat\", x: 65, y: 95, r: 18, hp: 55, atk: 10, color: \"#8a7bd8\", dark: \"#5d4fa8\" },\n      { name: \"コウモリン\", shape: \"bat\", x: 295, y: 95, r: 18, hp: 55, atk: 10, color: \"#7a68c9\", dark: \"#5d4fa8\" },\n      { name: \"イワゴロン\", shape: \"rock\", x: 115, y: 225, r: 24, hp: 110, atk: 12, color: \"#6e6a63\", dark: \"#6f6a60\" },\n      { name: \"オバケーヌ\", shape: \"ghost\", x: 245, y: 225, r: 21, hp: 75, atk: 12, color: \"#7e93ad\", dark: \"#8aa5bd\" },\n      { name: \"トゲマル\", shape: \"spiky\", x: 180, y: 140, r: 20, hp: 85, atk: 11, color: \"#e08a3c\", dark: \"#a85e1e\" },\n    ],\n  },\n  {\n    name: \"ステージ3 ボス戦\",\n    enemies: [\n      { name: \"ホシッコ\", shape: \"star\", x: 65, y: 205, r: 19, hp: 70, atk: 10, color: \"#f2c94c\", dark: \"#c79a1e\" },\n      { name: \"オバケーヌ\", shape: \"ghost\", x: 295, y: 205, r: 21, hp: 80, atk: 11, color: \"#7e93ad\", dark: \"#8aa5bd\" },\n      { name: \"ドラゴンゴ\", shape: \"boss\", x: 180, y: 125, r: 38, hp: 460, atk: 18, color: \"#e05252\", dark: \"#9e2b2b\", boss: true },\n    ],\n  },\n];\n\nexport function startPositions() {\n  return [\n    { x: 90, y: 440 },\n    { x: 180, y: 465 },\n    { x: 270, y: 440 },\n  ];\n}\n\nconst clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));\n\n// 発射シミュレーション。players/enemies はコピーを渡すこと（内部で書き換える）。\n// 戻り値: { frames: [{x,y}], events: [{frame, kind, ...}], players, enemies }\nexport function simulateShot(players, enemies, slot, angle, power, opts = {}) {\n  const pierce = opts.version !== 1 && CHARACTERS[slot].type === \"pierce\";\n  let hitSeq = 0;\n  const dt = 1 / 60;\n  const shooter = players[slot];\n  const speed0 = (280 + 540 * clamp(power, 0.05, 1)) * (pierce ? 1.22 : 1); // 貫通タイプは速い\n  let vx = Math.cos(angle) * speed0;\n  let vy = Math.sin(angle) * speed0;\n  let x = shooter.x, y = shooter.y;\n  const frames = [{ x: Math.round(x), y: Math.round(y) }];\n  const events = [];\n  const comboDone = new Set();\n  const lastHitAt = new Map();\n  let t = 0;\n  let step = 0;\n\n  const damageEnemy = (e, dmg, kind) => {\n    if (e.hp <= 0) return;\n    e.hp = Math.max(0, e.hp - dmg);\n    const sp = Math.hypot(vx, vy) || 1;\n    events.push({ frame: frames.length - 1, kind, enemy: enemies.indexOf(e), damage: dmg, hpAfter: e.hp, x: Math.round(e.x), y: Math.round(e.y), seq: hitSeq++, pierce, dirX: vx / sp, dirY: vy / sp });\n    if (e.hp <= 0) events.push({ frame: frames.length - 1, kind: \"enemyDown\", enemy: enemies.indexOf(e), x: Math.round(e.x), y: Math.round(e.y) });\n  };\n\n  const triggerCombo = (allySlot) => {\n    const ally = players[allySlot];\n    const ch = CHARACTERS[allySlot];\n    events.push({ frame: frames.length - 1, kind: \"combo\", slot: allySlot, combo: ch.combo, comboName: ch.comboName, x: Math.round(ally.x), y: Math.round(ally.y), seq: hitSeq++, pierce });\n    if (ch.combo === \"burst\") {\n      for (const e of enemies) {\n        if (e.hp > 0 && Math.hypot(e.x - ally.x, e.y - ally.y) <= 95) damageEnemy(e, 34, \"comboHit\");\n      }\n    } else if (ch.combo === \"beam\") {\n      for (const e of enemies) {\n        if (e.hp > 0 && Math.abs(e.x - ally.x) <= 26 && e.y < ally.y) damageEnemy(e, 30, \"comboHit\");\n      }\n    } else if (ch.combo === \"heal\") {\n      for (const p of players) {\n        if (p.hp > 0) p.hp = Math.min(p.maxHp, p.hp + 22);\n      }\n      events.push({ frame: frames.length - 1, kind: \"heal\", amount: 22 });\n    }\n  };\n\n  while (t < 9) {\n    step++; t += dt;\n    const sp = Math.hypot(vx, vy);\n    if (sp < 42) break;\n    const decel = (pierce ? 175 : 250) * dt; // 貫通タイプは減速も緩やかで長く走る\n    const ns = Math.max(0, sp - decel);\n    vx = (vx / sp) * ns; vy = (vy / sp) * ns;\n    x += vx * dt; y += vy * dt;\n\n    // 壁反射\n    if (x < PLAYER_R) { x = PLAYER_R; vx = Math.abs(vx) * 0.94; events.push({ frame: frames.length, kind: \"wall\", seq: hitSeq++, x: Math.round(x), y: Math.round(y) }); }\n    if (x > FIELD.w - PLAYER_R) { x = FIELD.w - PLAYER_R; vx = -Math.abs(vx) * 0.94; events.push({ frame: frames.length, kind: \"wall\", seq: hitSeq++, x: Math.round(x), y: Math.round(y) }); }\n    if (y < PLAYER_R) { y = PLAYER_R; vy = Math.abs(vy) * 0.94; events.push({ frame: frames.length, kind: \"wall\", seq: hitSeq++, x: Math.round(x), y: Math.round(y) }); }\n    if (y > FIELD.h - PLAYER_R) { y = FIELD.h - PLAYER_R; vy = -Math.abs(vy) * 0.94; events.push({ frame: frames.length, kind: \"wall\", seq: hitSeq++, x: Math.round(x), y: Math.round(y) }); }\n\n    const collide = (o, r) => {\n      const dx = x - o.x, dy = y - o.y;\n      const d = Math.hypot(dx, dy);\n      if (d === 0 || d >= PLAYER_R + r) return null;\n      const nx = dx / d, ny = dy / d;\n      x = o.x + nx * (PLAYER_R + r);\n      y = o.y + ny * (PLAYER_R + r);\n      const dot = vx * nx + vy * ny;\n      if (dot < 0) { vx -= 2 * dot * nx; vy -= 2 * dot * ny; vx *= 0.93; vy *= 0.93; }\n      return true;\n    };\n\n    enemies.forEach((e, i) => {\n      if (e.hp <= 0) return;\n      const touching = Math.hypot(x - e.x, y - e.y) < PLAYER_R + e.r;\n      if (pierce) {\n        // 貫通タイプ：跳ね返らずすり抜け、入った瞬間にヒット（連続ヒット）\n        if (touching && t - (lastHitAt.get(i) || -1) >= 0.4) {\n          lastHitAt.set(i, t);\n          const factor = 0.55 + 0.75 * (Math.hypot(vx, vy) / speed0);\n          damageEnemy(e, Math.max(4, Math.round(CHARACTERS[slot].atk * factor)), \"hit\");\n          vx *= 0.97; vy *= 0.97;\n        }\n      } else if (collide(e, e.r)) {\n        if (t - (lastHitAt.get(i) || -1) >= 0.25) {\n          lastHitAt.set(i, t);\n          const factor = 0.55 + 0.75 * (Math.hypot(vx, vy) / speed0);\n          damageEnemy(e, Math.max(4, Math.round(CHARACTERS[slot].atk * factor)), \"hit\");\n        }\n      }\n    });\n\n    players.forEach((p, i) => {\n      if (i === slot || p.hp <= 0) return;\n      const touching = Math.hypot(x - p.x, y - p.y) < PLAYER_R * 2;\n      if (pierce) {\n        if (touching && !comboDone.has(i)) { comboDone.add(i); triggerCombo(i); }\n      } else if (collide(p, PLAYER_R) && !comboDone.has(i)) {\n        comboDone.add(i);\n        triggerCombo(i);\n      }\n    });\n\n    if (step % 2 === 0) frames.push({ x: Math.round(x), y: Math.round(y) });\n    if (enemies.every((e) => e.hp <= 0)) break;\n  }\n  frames.push({ x: Math.round(x), y: Math.round(y) });\n  shooter.x = clamp(Math.round(x), PLAYER_R, FIELD.w - PLAYER_R);\n  shooter.y = clamp(Math.round(y), PLAYER_R, FIELD.h - PLAYER_R);\n  return { frames, events, players, enemies };\n}\n"],"/v1/":["text/html; charset=utf-8","<!DOCTYPE html>\n<html lang=\"ja\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no\">\n<title>ひっぱりクエスト オンライン v1.0</title>\n<meta name=\"description\" content=\"最大3人オンライン協力。引っ張って弾いて敵を倒す協力ゲーム。\">\n<link rel=\"stylesheet\" href=\"/v1/styles.css\">\n</head>\n<body>\n<header class=\"topbar\">\n  <h1>ひっぱりクエスト <span class=\"online-tag\">v1.0</span></h1>\n  <span id=\"soundBtns\"></span>\n  <button id=\"homeBtn\" class=\"ghost-btn\" type=\"button\">トップへ</button>\n</header>\n\n<main id=\"app\">\n  <section id=\"screen-home\" class=\"screen\">\n    <p class=\"lead\"><a href=\"/\">Version2で遊ぶ</a><br>最大3人で協力！引っ張って弾いて、<br>味方に当ててコンボ、ボスを倒そう。</p>\n    <div class=\"card\">\n      <h2>オンライン協力</h2>\n      <label class=\"field\">あなたの名前\n        <input id=\"nameInput\" type=\"text\" maxlength=\"12\" placeholder=\"なまえ（12文字まで）\" autocomplete=\"off\">\n      </label>\n      <button id=\"createRoomBtn\" class=\"primary-btn\" type=\"button\">部屋を作る</button>\n      <div class=\"join-row\">\n        <input id=\"joinCode\" type=\"text\" maxlength=\"6\" placeholder=\"部屋コード\" autocomplete=\"off\" autocapitalize=\"characters\">\n        <button id=\"joinRoomBtn\" class=\"secondary-btn\" type=\"button\">部屋に入る</button>\n      </div>\n      <p class=\"hint\">1人でも開始できます。足りない味方はCPUが補います。</p>\n      <button id=\"resumeBtn\" class=\"ghost-btn hidden\" type=\"button\">前回の部屋に戻る</button>\n    </div>\n    <div class=\"card rules\">\n      <h2>ルール</h2>\n      <ul>\n        <li>自分の番に画面を引っ張って離すと、その逆方向へ飛びます。</li>\n        <li>敵に当たるとダメージ。壁で跳ね返ります。</li>\n        <li>味方に当たると友情コンボ（爆発／ビーム／回復）。</li>\n        <li>全員の番が終わると敵ターン。ボスは全体攻撃。</li>\n        <li>全3ステージ。最後のボスを倒せばクリア。</li>\n      </ul>\n    </div>\n  </section>\n\n  <section id=\"screen-lobby\" class=\"screen hidden\">\n    <div class=\"card\">\n      <h2>対戦部屋</h2>\n      <p class=\"room-code-label\">部屋コード</p>\n      <p id=\"roomCode\" class=\"room-code\">------</p>\n      <label class=\"field\">招待リンク\n        <input id=\"inviteLink\" type=\"text\" readonly>\n      </label>\n      <button id=\"copyLinkBtn\" class=\"secondary-btn\" type=\"button\">招待リンクをコピー</button>\n      <p id=\"copyMsg\" class=\"hint\" aria-live=\"polite\"></p>\n      <div id=\"lobbyPlayers\" class=\"lobby-players\"></div>\n      <p id=\"lobbyStatus\" class=\"status\" aria-live=\"polite\"></p>\n      <button id=\"readyBtn\" class=\"primary-btn\" type=\"button\">じゅんびOK</button>\n      <button id=\"startBtn\" class=\"primary-btn hidden\" type=\"button\">冒険を開始する</button>\n      <button id=\"leaveBtn\" class=\"ghost-btn\" type=\"button\">部屋を出る</button>\n    </div>\n  </section>\n\n  <section id=\"screen-game\" class=\"screen hidden\">\n    <div class=\"game-head\">\n      <span id=\"stageLabel\" class=\"stage-label\">ステージ1</span>\n      <span id=\"turnLabel\" class=\"turn-label\"></span>\n    </div>\n    <div id=\"partyRow\" class=\"party-row\"></div>\n    <div class=\"field-wrap\">\n      <canvas id=\"field\" width=\"360\" height=\"520\"></canvas>\n      <div id=\"powerWrap\" class=\"power-wrap hidden\"><div id=\"powerFill\"></div></div>\n    </div>\n    <p id=\"logLine\" class=\"log-line\" aria-live=\"polite\"></p>\n    <div id=\"resultBox\" class=\"result-box hidden\">\n      <p id=\"resultText\" class=\"result-text\"></p>\n      <button id=\"rematchBtn\" class=\"primary-btn\" type=\"button\">もう一度冒険する</button>\n      <p id=\"rematchStatus\" class=\"status\"></p>\n    </div>\n  </section>\n\n  <p id=\"errorMsg\" class=\"error-msg hidden\" role=\"alert\"></p>\n</main>\n<footer class=\"footer\"><p>名前以外の個人情報は扱いません。チャット機能はありません。</p></footer>\n<script type=\"module\" src=\"/v1/app.js\"></script>\n</body>\n</html>\n"],"/v1/index.html":["text/html; charset=utf-8","<!DOCTYPE html>\n<html lang=\"ja\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no\">\n<title>ひっぱりクエスト オンライン v1.0</title>\n<meta name=\"description\" content=\"最大3人オンライン協力。引っ張って弾いて敵を倒す協力ゲーム。\">\n<link rel=\"stylesheet\" href=\"/v1/styles.css\">\n</head>\n<body>\n<header class=\"topbar\">\n  <h1>ひっぱりクエスト <span class=\"online-tag\">v1.0</span></h1>\n  <span id=\"soundBtns\"></span>\n  <button id=\"homeBtn\" class=\"ghost-btn\" type=\"button\">トップへ</button>\n</header>\n\n<main id=\"app\">\n  <section id=\"screen-home\" class=\"screen\">\n    <p class=\"lead\"><a href=\"/\">Version2で遊ぶ</a><br>最大3人で協力！引っ張って弾いて、<br>味方に当ててコンボ、ボスを倒そう。</p>\n    <div class=\"card\">\n      <h2>オンライン協力</h2>\n      <label class=\"field\">あなたの名前\n        <input id=\"nameInput\" type=\"text\" maxlength=\"12\" placeholder=\"なまえ（12文字まで）\" autocomplete=\"off\">\n      </label>\n      <button id=\"createRoomBtn\" class=\"primary-btn\" type=\"button\">部屋を作る</button>\n      <div class=\"join-row\">\n        <input id=\"joinCode\" type=\"text\" maxlength=\"6\" placeholder=\"部屋コード\" autocomplete=\"off\" autocapitalize=\"characters\">\n        <button id=\"joinRoomBtn\" class=\"secondary-btn\" type=\"button\">部屋に入る</button>\n      </div>\n      <p class=\"hint\">1人でも開始できます。足りない味方はCPUが補います。</p>\n      <button id=\"resumeBtn\" class=\"ghost-btn hidden\" type=\"button\">前回の部屋に戻る</button>\n    </div>\n    <div class=\"card rules\">\n      <h2>ルール</h2>\n      <ul>\n        <li>自分の番に画面を引っ張って離すと、その逆方向へ飛びます。</li>\n        <li>敵に当たるとダメージ。壁で跳ね返ります。</li>\n        <li>味方に当たると友情コンボ（爆発／ビーム／回復）。</li>\n        <li>全員の番が終わると敵ターン。ボスは全体攻撃。</li>\n        <li>全3ステージ。最後のボスを倒せばクリア。</li>\n      </ul>\n    </div>\n  </section>\n\n  <section id=\"screen-lobby\" class=\"screen hidden\">\n    <div class=\"card\">\n      <h2>対戦部屋</h2>\n      <p class=\"room-code-label\">部屋コード</p>\n      <p id=\"roomCode\" class=\"room-code\">------</p>\n      <label class=\"field\">招待リンク\n        <input id=\"inviteLink\" type=\"text\" readonly>\n      </label>\n      <button id=\"copyLinkBtn\" class=\"secondary-btn\" type=\"button\">招待リンクをコピー</button>\n      <p id=\"copyMsg\" class=\"hint\" aria-live=\"polite\"></p>\n      <div id=\"lobbyPlayers\" class=\"lobby-players\"></div>\n      <p id=\"lobbyStatus\" class=\"status\" aria-live=\"polite\"></p>\n      <button id=\"readyBtn\" class=\"primary-btn\" type=\"button\">じゅんびOK</button>\n      <button id=\"startBtn\" class=\"primary-btn hidden\" type=\"button\">冒険を開始する</button>\n      <button id=\"leaveBtn\" class=\"ghost-btn\" type=\"button\">部屋を出る</button>\n    </div>\n  </section>\n\n  <section id=\"screen-game\" class=\"screen hidden\">\n    <div class=\"game-head\">\n      <span id=\"stageLabel\" class=\"stage-label\">ステージ1</span>\n      <span id=\"turnLabel\" class=\"turn-label\"></span>\n    </div>\n    <div id=\"partyRow\" class=\"party-row\"></div>\n    <div class=\"field-wrap\">\n      <canvas id=\"field\" width=\"360\" height=\"520\"></canvas>\n      <div id=\"powerWrap\" class=\"power-wrap hidden\"><div id=\"powerFill\"></div></div>\n    </div>\n    <p id=\"logLine\" class=\"log-line\" aria-live=\"polite\"></p>\n    <div id=\"resultBox\" class=\"result-box hidden\">\n      <p id=\"resultText\" class=\"result-text\"></p>\n      <button id=\"rematchBtn\" class=\"primary-btn\" type=\"button\">もう一度冒険する</button>\n      <p id=\"rematchStatus\" class=\"status\"></p>\n    </div>\n  </section>\n\n  <p id=\"errorMsg\" class=\"error-msg hidden\" role=\"alert\"></p>\n</main>\n<footer class=\"footer\"><p>名前以外の個人情報は扱いません。チャット機能はありません。</p></footer>\n<script type=\"module\" src=\"/v1/app.js\"></script>\n</body>\n</html>\n"],"/v1/styles.css":["text/css; charset=utf-8","* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }\nhtml, body { margin: 0; padding: 0; }\nbody {\n  font-family: \"Hiragino Kaku Gothic ProN\", \"Hiragino Sans\", \"Noto Sans JP\", sans-serif;\n  background: #eef6e9; color: #22252a; line-height: 1.55; overflow-x: hidden;\n  touch-action: manipulation;\n}\n.topbar {\n  display: flex; align-items: center; gap: 6px;\n  padding: 6px 12px; background: #23402f; color: #fff;\n}\n.topbar h1 { font-size: 16px; margin: 0; flex: 1; white-space: nowrap; }\n.online-tag { background: #e4572e; color: #fff; font-size: 11px; border-radius: 999px; padding: 2px 8px; vertical-align: middle; }\n#soundBtns { display: flex; gap: 4px; }\n#soundBtns button {\n  padding: 4px 8px; border-radius: 999px; font-size: 11px; cursor: pointer;\n  border: 1px solid rgba(255,255,255,.5); background: transparent; color: #fff;\n}\nmain { max-width: 480px; margin: 0 auto; padding: 10px 10px 16px; }\n.hidden { display: none !important; }\n.lead { font-size: 16px; font-weight: 700; text-align: center; margin: 6px 0 14px; }\n.card { background: #fff; border: 2px solid #cfdec4; border-radius: 16px; padding: 16px; margin-bottom: 14px; }\n.card h2 { margin: 0 0 12px; font-size: 19px; }\n.field { display: block; font-size: 14px; font-weight: 700; margin-bottom: 12px; }\n.field input, .join-row input {\n  display: block; width: 100%; margin-top: 6px; padding: 12px;\n  font-size: 17px; border: 2px solid #b3c4a4; border-radius: 10px; background: #fffef6;\n}\n.join-row { display: flex; gap: 8px; margin-top: 12px; }\n.join-row input { flex: 1; margin-top: 0; text-transform: uppercase; letter-spacing: .2em; text-align: center; }\n.primary-btn, .secondary-btn, .ghost-btn {\n  display: block; width: 100%; padding: 13px; margin-top: 10px;\n  font-size: 17px; font-weight: 800; border-radius: 12px; cursor: pointer; border: 2px solid transparent;\n}\n.primary-btn { background: #e4572e; color: #fff; }\n.primary-btn:disabled { background: #c9c2ae; }\n.secondary-btn { background: #fff; color: #23402f; border-color: #23402f; width: auto; padding: 11px 16px; margin-top: 0; white-space: nowrap; }\n.ghost-btn { background: transparent; color: inherit; border-color: #b3c4a4; font-size: 15px; padding: 9px; }\n.topbar .ghost-btn { width: auto; margin: 0; color: #fff; border-color: rgba(255,255,255,.5); font-size: 13px; padding: 6px 10px; }\n.hint { font-size: 13px; color: #66705c; margin: 10px 0 0; }\n.status { font-size: 15px; font-weight: 700; text-align: center; min-height: 1.5em; }\n.rules ul { margin: 0; padding-left: 20px; font-size: 15px; }\n.room-code-label { text-align: center; margin: 0; font-size: 13px; color: #66705c; }\n.room-code { text-align: center; font-size: 38px; font-weight: 900; letter-spacing: .25em; margin: 2px 0 12px; color: #23402f; }\n.lobby-players { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 14px 0 6px; }\n.lobby-player { border: 2px solid #cfdec4; border-radius: 12px; padding: 10px 6px; text-align: center; background: #fffef6; min-height: 86px; }\n.lobby-player .pname { font-size: 15px; font-weight: 800; word-break: break-all; }\n.lobby-player .pchar { font-size: 12px; font-weight: 800; }\n.lobby-player .pstate { font-size: 12px; color: #66705c; }\n.lobby-player.ready { border-color: #2e933c; background: #eef8ee; }\n.lobby-player.empty { color: #a4ad97; display: flex; align-items: center; justify-content: center; font-size: 13px; }\n.error-msg { background: #fdecea; border: 2px solid #d9534f; color: #8c2b28; border-radius: 12px; padding: 12px 14px; font-weight: 700; }\n.game-head { display: flex; gap: 8px; align-items: center; font-weight: 800; font-size: 14px; margin-bottom: 6px; }\n.stage-label { background: #23402f; color: #fff; border-radius: 8px; padding: 3px 10px; }\n.turn-label { color: #e4572e; }\n.party-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-bottom: 6px; }\n.party-chip { background: #fff; border: 2px solid #cfdec4; border-radius: 10px; padding: 4px 6px; font-size: 12px; font-weight: 700; text-align: center; }\n.party-chip.turn { border-color: #e4572e; box-shadow: 0 0 0 2px rgba(228,87,46,.25); }\n.party-chip.dead { opacity: .45; }\n.party-chip .hpbar { height: 7px; background: #e3ddcc; border-radius: 999px; overflow: hidden; margin-top: 3px; }\n.party-chip .hpfill { height: 100%; background: #2e933c; }\n.party-chip .hpfill.low { background: #d9534f; }\n.field-wrap { position: relative; }\n#field {\n  display: block; width: 100%; height: auto; aspect-ratio: 360 / 520;\n  max-height: calc(100dvh - 215px); margin: 0 auto;\n  border: 3px solid #23402f; border-radius: 14px; background: #bfe3f2;\n  touch-action: none;\n}\n.power-wrap {\n  position: absolute; left: 10px; right: 10px; bottom: 10px; height: 14px;\n  background: rgba(255,255,255,.75); border: 2px solid #23402f; border-radius: 999px; overflow: hidden;\n}\n#powerFill { height: 100%; width: 0; background: linear-gradient(90deg, #2e933c, #ffd166, #d9534f); }\n.log-line { font-size: 14px; font-weight: 700; text-align: center; min-height: 1.5em; margin: 6px 0 0; }\n.result-box { text-align: center; margin-top: 8px; }\n.result-text { font-size: 26px; font-weight: 900; color: #e4572e; margin: 6px 0; }\n.footer { text-align: center; font-size: 13px; color: #66705c; padding: 0 12px 20px; }\n@media (max-width: 600px) { .footer { display: none; } main { padding: 8px 8px 10px; } }\n"],"/v1/app.js":["text/javascript; charset=utf-8","import { FIELD, PLAYER_R, CHARACTERS } from \"/v1/game.js\";\n\nconst $ = (id) => document.getElementById(id);\nconst screens = [\"home\", \"lobby\", \"game\"];\nfunction showScreen(name) {\n  for (const s of screens) $(\"screen-\" + s).classList.toggle(\"hidden\", s !== name);\n  window.scrollTo({ top: 0 });\n}\nfunction showError(message) {\n  const el = $(\"errorMsg\");\n  el.textContent = message;\n  el.classList.remove(\"hidden\");\n  clearTimeout(showError._t);\n  showError._t = setTimeout(() => el.classList.add(\"hidden\"), 6000);\n}\nfunction escapeHtml(s) {\n  return String(s).replace(/[&<>\"']/g, (c) => ({ \"&\": \"&amp;\", \"<\": \"&lt;\", \">\": \"&gt;\", '\"': \"&quot;\", \"'\": \"&#39;\" }[c]));\n}\n\n// ---- サウンド（Web Audio合成） ----\nlet audioCtx = null;\nlet soundOn = localStorage.getItem(\"hikihari-sound\") !== \"off\";\nlet bgmOn = localStorage.getItem(\"hikihari-bgm\") !== \"off\";\nfunction ensureAudio() {\n  if (!soundOn && !bgmOn) return null;\n  if (!audioCtx) { try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }\n  if (audioCtx.state === \"suspended\") audioCtx.resume();\n  return audioCtx;\n}\nfunction tone(freq, dur = 0.12, type = \"sine\", vol = 0.14, delay = 0, slideTo = null) {\n  if (!soundOn) return;\n  const ctx = ensureAudio(); if (!ctx) return;\n  const t = ctx.currentTime + delay;\n  const osc = ctx.createOscillator(), gain = ctx.createGain();\n  osc.type = type; osc.frequency.setValueAtTime(freq, t);\n  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);\n  gain.gain.setValueAtTime(vol, t);\n  gain.gain.exponentialRampToValueAtTime(0.001, t + dur);\n  osc.connect(gain).connect(ctx.destination);\n  osc.start(t); osc.stop(t + dur + 0.02);\n}\nfunction noiseBurst(dur = 0.15, vol = 0.2, delay = 0, freq = 900) {\n  if (!soundOn) return;\n  const ctx = ensureAudio(); if (!ctx) return;\n  const t = ctx.currentTime + delay;\n  const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);\n  const data = buf.getChannelData(0);\n  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);\n  const src = ctx.createBufferSource(); src.buffer = buf;\n  const filter = ctx.createBiquadFilter(); filter.type = \"lowpass\"; filter.frequency.value = freq;\n  const gain = ctx.createGain(); gain.gain.value = vol;\n  src.connect(filter).connect(gain).connect(ctx.destination);\n  src.start(t);\n}\nconst sfx = {\n  click: () => tone(660, 0.06, \"triangle\", 0.08),\n  launch: () => tone(300, 0.35, \"sine\", 0.16, 0, 900),\n  wall: () => tone(180, 0.07, \"square\", 0.05),\n  hit: () => { noiseBurst(0.14, 0.22); tone(150, 0.14, \"sine\", 0.2, 0, 70); },\n  combo: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.16, \"sine\", 0.15, i * 0.08)),\n  heal: () => [523, 659, 784].forEach((f, i) => tone(f, 0.2, \"sine\", 0.12, i * 0.1)),\n  down: () => tone(500, 0.4, \"triangle\", 0.14, 0, 120),\n  hurt: () => tone(220, 0.25, \"sawtooth\", 0.09, 0, 140),\n  clear: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, \"triangle\", 0.16, i * 0.13)),\n  win: () => [523, 523, 659, 784, 1047].forEach((f, i) => tone(f, i === 4 ? 0.55 : 0.16, \"triangle\", 0.17, i * 0.15)),\n  lose: () => [494, 440, 392, 330].forEach((f, i) => tone(f, 0.3, \"triangle\", 0.13, i * 0.22)),\n};\n// BGM：明るいループ（コード＋プラック＋軽いキック）\nlet bgmTimer = null, bgmStep = 0, bgmNext = 0;\nconst BGM_CHORDS = [\n  { bass: 130.8, notes: [261.6, 329.6, 392.0] },\n  { bass: 98.0, notes: [246.9, 293.7, 392.0] },\n  { bass: 110.0, notes: [220.0, 261.6, 329.6] },\n  { bass: 87.3, notes: [174.6, 220.0, 261.6] },\n];\nfunction bgmTone(freq, at, dur, type, vol) {\n  const ctx = audioCtx; if (!ctx) return;\n  const osc = ctx.createOscillator(), gain = ctx.createGain(), filter = ctx.createBiquadFilter();\n  osc.type = type; osc.frequency.value = freq;\n  filter.type = \"lowpass\"; filter.frequency.value = 2200;\n  gain.gain.setValueAtTime(0.0001, at);\n  gain.gain.exponentialRampToValueAtTime(vol, at + 0.04);\n  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);\n  osc.connect(filter).connect(gain).connect(ctx.destination);\n  osc.start(at); osc.stop(at + dur + 0.05);\n}\nfunction scheduleBgm() {\n  const ctx = audioCtx; if (!ctx || !bgmOn) return;\n  const beat = 60 / 132;\n  while (bgmNext < ctx.currentTime + 0.6) {\n    const chord = BGM_CHORDS[Math.floor(bgmStep / 4) % 4];\n    const inBar = bgmStep % 4;\n    const at = Math.max(bgmNext, ctx.currentTime + 0.02);\n    if (inBar === 0) { chord.notes.forEach((f) => bgmTone(f * 2, at, beat * 2.4, \"triangle\", 0.03)); bgmTone(chord.bass, at, beat * 1.6, \"sine\", 0.09); }\n    if (inBar === 2) bgmTone(chord.bass * 1.5, at, beat, \"sine\", 0.05);\n    if (Math.random() < 0.6) bgmTone(chord.notes[Math.floor(Math.random() * 3)] * 4, at + beat / 2, beat * 0.8, \"sine\", 0.028);\n    bgmNext += beat; bgmStep++;\n  }\n}\nfunction startBgm() {\n  if (!bgmOn || bgmTimer) return;\n  const ctx = ensureAudio(); if (!ctx) return;\n  bgmNext = ctx.currentTime + 0.1;\n  bgmTimer = setInterval(scheduleBgm, 250);\n  scheduleBgm();\n}\nfunction stopBgm() { if (bgmTimer) clearInterval(bgmTimer); bgmTimer = null; }\ndocument.addEventListener(\"pointerdown\", () => { ensureAudio(); startBgm(); });\ndocument.addEventListener(\"click\", (e) => { if (e.target.closest(\"button\")) sfx.click(); });\nconst bgmBtn = document.createElement(\"button\");\nconst soundBtn = document.createElement(\"button\");\nfunction renderSoundBtns() {\n  bgmBtn.textContent = bgmOn ? \"BGM ON\" : \"BGM OFF\";\n  soundBtn.textContent = soundOn ? \"音 ON\" : \"音 OFF\";\n}\nbgmBtn.onclick = () => { bgmOn = !bgmOn; localStorage.setItem(\"hikihari-bgm\", bgmOn ? \"on\" : \"off\"); renderSoundBtns(); if (bgmOn) startBgm(); else stopBgm(); };\nsoundBtn.onclick = () => { soundOn = !soundOn; localStorage.setItem(\"hikihari-sound\", soundOn ? \"on\" : \"off\"); renderSoundBtns(); if (soundOn) sfx.combo(); };\n$(\"soundBtns\").append(bgmBtn, soundBtn);\nrenderSoundBtns();\n\n// ---- オンライン接続 ----\nlet online = null; // { code, token, slot, name, ws, intentionalClose, reconnects }\nlet state = null;\nlet anim = null; // { slot, frames, events, startAt, doneEvents:Set }\nlet effects = []; // { x, y, text, color, until }\n\nfunction saveSession() {\n  if (online) localStorage.setItem(\"hikihari-online-v1\", JSON.stringify({ code: online.code, token: online.token, slot: online.slot, name: online.name, at: Date.now() }));\n}\nfunction loadSession() {\n  try {\n    const s = JSON.parse(localStorage.getItem(\"hikihari-online-v1\") || \"null\");\n    if (s && Date.now() - s.at < 2 * 60 * 60 * 1000) return s;\n  } catch {}\n  return null;\n}\nasync function createRoom(name) {\n  const res = await fetch(\"/v1/api/rooms\", { method: \"POST\", headers: { \"content-type\": \"application/json\" }, body: JSON.stringify({ name }) });\n  const data = await res.json().catch(() => ({}));\n  if (!res.ok) throw new Error(data.error || \"部屋を作れませんでした。\");\n  return data;\n}\nasync function joinRoom(code, name) {\n  const res = await fetch(`/v1/api/rooms/${encodeURIComponent(code)}/join`, { method: \"POST\", headers: { \"content-type\": \"application/json\" }, body: JSON.stringify({ name }) });\n  const data = await res.json().catch(() => ({}));\n  if (!res.ok) throw new Error(data.error || \"部屋に入れませんでした。\");\n  return data;\n}\nfunction connect(session) {\n  stopOnline();\n  online = { ...session, ws: null, intentionalClose: false, reconnects: 0 };\n  openWs();\n}\nfunction openWs() {\n  const proto = location.protocol === \"https:\" ? \"wss:\" : \"ws:\";\n  const ws = new WebSocket(`${proto}//${location.host}/v1/ws?room=${online.code}&token=${online.token}`);\n  online.ws = ws;\n  ws.addEventListener(\"open\", () => { online.reconnects = 0; });\n  ws.addEventListener(\"message\", (e) => { try { handleMessage(JSON.parse(e.data)); } catch {} });\n  ws.addEventListener(\"close\", () => {\n    if (!online || online.intentionalClose) return;\n    if (online.reconnects >= 8) { showError(\"接続が切れました。トップから前回の部屋に戻ってください。\"); return; }\n    online.reconnects++;\n    setTimeout(() => { if (online && !online.intentionalClose) openWs(); }, Math.min(6000, 700 * online.reconnects));\n  });\n}\nfunction send(msg) { if (online?.ws?.readyState === WebSocket.OPEN) online.ws.send(JSON.stringify(msg)); }\nfunction stopOnline() {\n  if (online) { online.intentionalClose = true; try { online.ws?.close(); } catch {} online = null; }\n  state = null; anim = null;\n}\n\nfunction handleMessage(msg) {\n  if (msg.type === \"error\") { showError(msg.message); return; }\n  if (msg.type === \"welcome\") { online.slot = msg.slot; saveSession(); return; }\n  if (msg.type === \"shot\") {\n    state = msg.state;\n    anim = { slot: msg.slot, frames: msg.frames, events: msg.events, startAt: performance.now(), fired: new Set() };\n    sfx.launch();\n    renderGame();\n    return;\n  }\n  if (msg.type === \"enemyTurn\") {\n    state = msg.state;\n    for (const ev of msg.events) {\n      const p = state.players[ev.slot];\n      if (p) effects.push({ x: p.x, y: p.y - 24, text: \"-\" + ev.damage, color: \"#d9534f\", until: performance.now() + 1100 });\n    }\n    if (msg.events.length) sfx.hurt();\n    renderGame();\n    return;\n  }\n  if (msg.type !== \"state\") return;\n  const prevPhase = state?.phase;\n  state = msg;\n  if (msg.phase === \"lobby\") { anim = null; showScreen(\"lobby\"); renderLobby(); return; }\n  showScreen(\"game\");\n  if (msg.phase === \"finished\" && prevPhase !== \"finished\") {\n    if (msg.result === \"clear\") sfx.win(); else sfx.lose();\n  }\n  renderGame();\n}\n\nfunction renderLobby() {\n  $(\"roomCode\").textContent = state.code;\n  $(\"inviteLink\").value = `${location.origin}${location.pathname}?room=${state.code}`;\n  $(\"lobbyPlayers\").innerHTML = state.players.map((p, slot) => {\n    if (!p) return `<div class=\"lobby-player empty\">参加待ち…<br>（CPUが補完）</div>`;\n    const st = [!p.connected ? \"切断中\" : \"接続中\", p.ready ? \"じゅんびOK\" : \"準備中\"].join(\" / \");\n    return `<div class=\"lobby-player${p.ready ? \" ready\" : \"\"}\">\n      <div class=\"pchar\" style=\"color:${CHARACTERS[slot].color}\">${escapeHtml(p.charName)}</div>\n      <div class=\"pname\">${escapeHtml(p.name)}${slot === online.slot ? \"（あなた）\" : \"\"}${slot === 0 ? \" ・部屋の主\" : \"\"}</div>\n      <div class=\"pstate\">${st}</div></div>`;\n  }).join(\"\");\n  const me = state.players[online.slot];\n  $(\"readyBtn\").textContent = me?.ready ? \"じゅんびOKを取り消す\" : \"じゅんびOK\";\n  const humansReady = state.players.filter((p) => p && !p.cpu).every((p) => p.ready);\n  $(\"startBtn\").classList.toggle(\"hidden\", !(online.slot === 0 && humansReady));\n  $(\"lobbyStatus\").textContent = online.slot === 0\n    ? (humansReady ? \"開始できます。空きはCPU味方が入ります。\" : \"全員じゅんびOKになったら開始できます。\")\n    : \"部屋の主が開始するのを待っています。\";\n}\n\nfunction renderGame() {\n  if (!state) return;\n  $(\"stageLabel\").textContent = state.stageName || `ステージ${state.stage + 1}`;\n  const turnP = state.players[state.turnSlot];\n  $(\"turnLabel\").textContent = state.phase === \"finished\" ? \"\"\n    : state.busy ? \"進行中…\"\n    : state.turnSlot === online.slot ? \"あなたの番！引っ張って離そう\"\n    : `${turnP?.charName || \"\"}の番`;\n  $(\"partyRow\").innerHTML = state.players.map((p, slot) => {\n    if (!p) return `<div class=\"party-chip\">—</div>`;\n    const pct = Math.max(0, (p.hp / p.maxHp) * 100);\n    return `<div class=\"party-chip${slot === state.turnSlot && state.phase === \"battle\" ? \" turn\" : \"\"}${p.hp <= 0 ? \" dead\" : \"\"}\">\n      <span style=\"color:${CHARACTERS[slot].color}\">●</span> ${escapeHtml(p.charName)}${slot === online.slot ? \"（あなた）\" : p.cpu ? \"（CPU）\" : \"\"}\n      <div class=\"hpbar\"><div class=\"hpfill${pct < 30 ? \" low\" : \"\"}\" style=\"width:${pct}%\"></div></div>\n      HP ${p.hp}/${p.maxHp}${p.hp <= 0 ? \" 倒れた\" : \"\"}</div>`;\n  }).join(\"\");\n  $(\"logLine\").textContent = state.log[state.log.length - 1] || \"\";\n  const finished = state.phase === \"finished\";\n  $(\"resultBox\").classList.toggle(\"hidden\", !finished);\n  if (finished) {\n    $(\"resultText\").textContent = state.result === \"clear\" ? \"クエストクリア！\" : \"全滅…\";\n    const humans = state.players.map((p, i) => [p, i]).filter(([p]) => p && !p.cpu);\n    const voted = humans.filter(([, i]) => state.rematch[i]).length;\n    $(\"rematchStatus\").textContent = `再戦投票 ${voted}/${humans.length}`;\n    $(\"rematchBtn\").disabled = Boolean(state.rematch[online.slot]);\n  }\n  draw();\n}\n\n// ---- Canvas描画 ----\nconst canvas = $(\"field\");\nconst ctx2d = canvas.getContext(\"2d\");\nlet drag = null; // { startX, startY, x, y }\n\nfunction drawCircle(x, y, r, color, dark) {\n  ctx2d.beginPath(); ctx2d.arc(x, y, r, 0, Math.PI * 2);\n  ctx2d.fillStyle = color; ctx2d.fill();\n  ctx2d.lineWidth = 2.5; ctx2d.strokeStyle = dark || \"rgba(0,0,0,.25)\"; ctx2d.stroke();\n  // 目\n  ctx2d.fillStyle = \"#fff\";\n  ctx2d.beginPath(); ctx2d.arc(x - r * 0.32, y - r * 0.15, r * 0.2, 0, Math.PI * 2); ctx2d.fill();\n  ctx2d.beginPath(); ctx2d.arc(x + r * 0.32, y - r * 0.15, r * 0.2, 0, Math.PI * 2); ctx2d.fill();\n  ctx2d.fillStyle = \"#22252a\";\n  ctx2d.beginPath(); ctx2d.arc(x - r * 0.32, y - r * 0.12, r * 0.1, 0, Math.PI * 2); ctx2d.fill();\n  ctx2d.beginPath(); ctx2d.arc(x + r * 0.32, y - r * 0.12, r * 0.1, 0, Math.PI * 2); ctx2d.fill();\n}\nfunction hpBar(x, y, w, hp, maxHp) {\n  ctx2d.fillStyle = \"rgba(255,255,255,.8)\";\n  ctx2d.fillRect(x - w / 2, y, w, 6);\n  ctx2d.fillStyle = hp / maxHp < 0.3 ? \"#d9534f\" : \"#2e933c\";\n  ctx2d.fillRect(x - w / 2, y, w * Math.max(0, hp / maxHp), 6);\n  ctx2d.strokeStyle = \"rgba(0,0,0,.3)\"; ctx2d.lineWidth = 1;\n  ctx2d.strokeRect(x - w / 2, y, w, 6);\n}\n\nfunction currentShooterPos() {\n  if (!anim) return null;\n  const idx = Math.min(anim.frames.length - 1, Math.floor((performance.now() - anim.startAt) / 33));\n  // イベント発火（音とエフェクト）\n  anim.events.forEach((ev, i) => {\n    if (ev.frame <= idx && !anim.fired.has(i)) {\n      anim.fired.add(i);\n      if (ev.kind === \"hit\" || ev.kind === \"comboHit\") { sfx.hit(); effects.push({ x: ev.x, y: ev.y - 26, text: \"-\" + ev.damage, color: \"#e4572e\", until: performance.now() + 900 }); }\n      else if (ev.kind === \"combo\") { sfx.combo(); effects.push({ x: ev.x, y: ev.y - 30, text: ev.comboName + \"！\", color: \"#b8860b\", until: performance.now() + 1200 }); }\n      else if (ev.kind === \"heal\") { sfx.heal(); effects.push({ x: FIELD.w / 2, y: 60, text: \"全員 +\" + ev.amount + \" 回復\", color: \"#2e933c\", until: performance.now() + 1200 }); }\n      else if (ev.kind === \"enemyDown\") sfx.down();\n      else if (ev.kind === \"wall\") sfx.wall();\n    }\n  });\n  if (idx >= anim.frames.length - 1 && performance.now() - anim.startAt > anim.frames.length * 33 + 350) {\n    anim = null;\n    return null;\n  }\n  return anim.frames[idx];\n}\n\nfunction draw() {\n  const c = ctx2d;\n  c.clearRect(0, 0, FIELD.w, FIELD.h);\n  const grad = c.createLinearGradient(0, 0, 0, FIELD.h);\n  grad.addColorStop(0, \"#a8dcf5\"); grad.addColorStop(0.55, \"#cdeeda\"); grad.addColorStop(1, \"#e8f3d8\");\n  c.fillStyle = grad; c.fillRect(0, 0, FIELD.w, FIELD.h);\n  c.fillStyle = \"rgba(255,255,255,.55)\";\n  for (const [x, y, r] of [[60, 60, 26], [300, 46, 20], [180, 320, 30], [40, 400, 18]]) {\n    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();\n  }\n  if (!state) return;\n\n  for (const e of state.enemies) {\n    if (e.hp <= 0) continue;\n    drawCircle(e.x, e.y, e.r, e.color);\n    if (e.boss) { c.fillStyle = \"#ffd166\"; c.font = \"bold 15px sans-serif\"; c.textAlign = \"center\"; c.fillText(\"♛\", e.x, e.y - e.r - 14); }\n    c.fillStyle = \"#23402f\"; c.font = \"bold 11px sans-serif\"; c.textAlign = \"center\";\n    c.fillText(e.name, e.x, e.y + e.r + 22);\n    hpBar(e.x, e.y + e.r + 4, Math.max(38, e.r * 1.7), e.hp, e.maxHp);\n  }\n\n  const shooterPos = currentShooterPos();\n  state.players.forEach((p, slot) => {\n    if (!p) return;\n    const pos = (anim && anim.slot === slot && shooterPos) ? shooterPos : p;\n    const ch = CHARACTERS[slot];\n    if (slot === state.turnSlot && state.phase === \"battle\" && !state.busy && p.hp > 0) {\n      c.beginPath(); c.arc(pos.x, pos.y, PLAYER_R + 7 + Math.sin(performance.now() / 180) * 2, 0, Math.PI * 2);\n      c.strokeStyle = \"rgba(228,87,46,.85)\"; c.lineWidth = 3; c.stroke();\n    }\n    c.globalAlpha = p.hp <= 0 ? 0.35 : 1;\n    drawCircle(pos.x, pos.y, PLAYER_R, ch.color, ch.dark);\n    c.globalAlpha = 1;\n    c.fillStyle = \"#23402f\"; c.font = \"bold 11px sans-serif\"; c.textAlign = \"center\";\n    c.fillText(p.charName + (slot === online.slot ? \"（あなた）\" : \"\"), pos.x, pos.y + PLAYER_R + 22);\n    hpBar(pos.x, pos.y + PLAYER_R + 4, 40, p.hp, p.maxHp);\n  });\n\n  // 引っ張りガイド\n  if (drag && state.phase === \"battle\") {\n    const me = state.players[online.slot];\n    const dx = drag.startX - drag.x, dy = drag.startY - drag.y;\n    const len = Math.hypot(dx, dy);\n    if (len > 8) {\n      const ux = dx / len, uy = dy / len;\n      c.fillStyle = \"rgba(228,87,46,.9)\";\n      for (let d = 26; d < 26 + Math.min(150, len * 1.1); d += 16) {\n        let gx = me.x + ux * d, gy = me.y + uy * d;\n        if (gx < PLAYER_R) gx = PLAYER_R * 2 - gx;\n        if (gx > FIELD.w - PLAYER_R) gx = (FIELD.w - PLAYER_R) * 2 - gx;\n        if (gy < PLAYER_R) gy = PLAYER_R * 2 - gy;\n        if (gy > FIELD.h - PLAYER_R) gy = (FIELD.h - PLAYER_R) * 2 - gy;\n        c.beginPath(); c.arc(gx, gy, 4, 0, Math.PI * 2); c.fill();\n      }\n      c.strokeStyle = \"rgba(35,64,47,.6)\"; c.lineWidth = 3;\n      c.beginPath(); c.moveTo(me.x, me.y); c.lineTo(me.x - ux * Math.min(70, len), me.y - uy * Math.min(70, len)); c.stroke();\n    }\n  }\n\n  const now = performance.now();\n  effects = effects.filter((e) => e.until > now);\n  for (const e of effects) {\n    c.font = \"bold 16px sans-serif\"; c.textAlign = \"center\";\n    c.lineWidth = 3; c.strokeStyle = \"rgba(255,255,255,.9)\";\n    c.strokeText(e.text, e.x, e.y);\n    c.fillStyle = e.color; c.fillText(e.text, e.x, e.y);\n  }\n}\nfunction loop() {\n  if (!$(\"screen-game\").classList.contains(\"hidden\")) draw();\n  requestAnimationFrame(loop);\n}\nrequestAnimationFrame(loop);\n\n// ---- 引っ張り操作 ----\nfunction canvasPos(e) {\n  const rect = canvas.getBoundingClientRect();\n  return {\n    x: (e.clientX - rect.left) * (FIELD.w / rect.width),\n    y: (e.clientY - rect.top) * (FIELD.h / rect.height),\n  };\n}\nfunction myTurn() {\n  return state && state.phase === \"battle\" && !state.busy && state.turnSlot === online.slot\n    && state.players[online.slot]?.hp > 0 && !anim;\n}\ncanvas.addEventListener(\"pointerdown\", (e) => {\n  if (!myTurn()) return;\n  const p = canvasPos(e);\n  drag = { startX: p.x, startY: p.y, x: p.x, y: p.y };\n  canvas.setPointerCapture(e.pointerId);\n  $(\"powerWrap\").classList.remove(\"hidden\");\n});\ncanvas.addEventListener(\"pointermove\", (e) => {\n  if (!drag) return;\n  const p = canvasPos(e);\n  drag.x = p.x; drag.y = p.y;\n  const len = Math.hypot(drag.startX - drag.x, drag.startY - drag.y);\n  $(\"powerFill\").style.width = Math.min(100, (len / 160) * 100) + \"%\";\n});\nfunction endDrag(cancel) {\n  if (!drag) return;\n  const dx = drag.startX - drag.x, dy = drag.startY - drag.y;\n  const len = Math.hypot(dx, dy);\n  drag = null;\n  $(\"powerWrap\").classList.add(\"hidden\");\n  if (cancel || len < 18 || !myTurn()) return;\n  send({ type: \"shoot\", angle: Math.atan2(dy, dx), power: Math.min(1, Math.max(0.08, len / 160)) });\n}\ncanvas.addEventListener(\"pointerup\", () => endDrag(false));\ncanvas.addEventListener(\"pointercancel\", () => endDrag(true));\n\n// ---- UIイベント ----\nfunction cleanName(v) { return String(v || \"\").trim().slice(0, 12) || \"プレイヤー\"; }\n$(\"createRoomBtn\").addEventListener(\"click\", async () => {\n  const name = cleanName($(\"nameInput\").value);\n  $(\"createRoomBtn\").disabled = true;\n  try {\n    const data = await createRoom(name);\n    connect({ code: data.code, token: data.token, slot: data.slot, name });\n    saveSession();\n  } catch (e) { showError(e.message); }\n  $(\"createRoomBtn\").disabled = false;\n});\n$(\"joinRoomBtn\").addEventListener(\"click\", async () => {\n  const name = cleanName($(\"nameInput\").value);\n  const code = $(\"joinCode\").value.trim().toUpperCase();\n  if (!/^[A-Z0-9]{6}$/.test(code)) return showError(\"部屋コードは6文字です。\");\n  $(\"joinRoomBtn\").disabled = true;\n  try {\n    const data = await joinRoom(code, name);\n    connect({ code: data.code, token: data.token, slot: data.slot, name });\n    saveSession();\n  } catch (e) { showError(e.message); }\n  $(\"joinRoomBtn\").disabled = false;\n});\n$(\"readyBtn\").addEventListener(\"click\", () => {\n  const me = state?.players[online.slot];\n  send({ type: \"ready\", ready: !me?.ready });\n});\n$(\"startBtn\").addEventListener(\"click\", () => send({ type: \"start\" }));\n$(\"copyLinkBtn\").addEventListener(\"click\", async () => {\n  try { await navigator.clipboard.writeText($(\"inviteLink\").value); $(\"copyMsg\").textContent = \"コピーしました。相手に送ってください。\"; }\n  catch { $(\"inviteLink\").select(); $(\"copyMsg\").textContent = \"リンクを選択しました。コピーしてください。\"; }\n});\n$(\"rematchBtn\").addEventListener(\"click\", () => send({ type: \"rematch\" }));\nfunction goHome() {\n  stopOnline();\n  showScreen(\"home\");\n  refreshResume();\n}\n$(\"leaveBtn\").addEventListener(\"click\", goHome);\n$(\"homeBtn\").addEventListener(\"click\", goHome);\nfunction refreshResume() {\n  $(\"resumeBtn\").classList.toggle(\"hidden\", !loadSession());\n}\n$(\"resumeBtn\").addEventListener(\"click\", () => {\n  const s = loadSession();\n  if (s) connect(s);\n});\nrefreshResume();\nconst roomParam = new URLSearchParams(location.search).get(\"room\");\nif (roomParam) $(\"joinCode\").value = roomParam.toUpperCase().slice(0, 6);\ndraw();\n"],"/v1/game.js":["text/javascript; charset=utf-8","// ひっぱりクエスト オンライン：共有ゲームロジック（物理・ステージ定義）\n// サーバー（Durable Object）がこのシミュレーションで結果を確定し、\n// 軌跡フレームを全クライアントへ送って同期再生する。\n\nexport const FIELD = { w: 360, h: 520 };\nexport const PLAYER_R = 16;\n\nexport const CHARACTERS = [\n  { name: \"アカマル\", color: \"#e4572e\", dark: \"#a83a1c\", hp: 110, atk: 26, combo: \"burst\", comboName: \"ばくはつコンボ\" },\n  { name: \"アオマル\", color: \"#2e86e4\", dark: \"#1c5aa8\", hp: 95, atk: 22, combo: \"beam\", comboName: \"ビームコンボ\" },\n  { name: \"ミドリマル\", color: \"#2ea85c\", dark: \"#1c7a3e\", hp: 100, atk: 18, combo: \"heal\", comboName: \"かいふくコンボ\" },\n];\n\nexport const STAGES = [\n  {\n    name: \"ステージ1 もりの入口\",\n    enemies: [\n      { name: \"スライムン\", x: 90, y: 120, r: 20, hp: 60, atk: 8, color: \"#7bc96f\" },\n      { name: \"スライムン\", x: 270, y: 120, r: 20, hp: 60, atk: 8, color: \"#7bc96f\" },\n      { name: \"キノコロン\", x: 180, y: 210, r: 22, hp: 80, atk: 10, color: \"#c96f9b\" },\n    ],\n  },\n  {\n    name: \"ステージ2 どうくつの奥\",\n    enemies: [\n      { name: \"コウモリン\", x: 70, y: 100, r: 18, hp: 55, atk: 10, color: \"#8a7bd8\" },\n      { name: \"コウモリン\", x: 290, y: 100, r: 18, hp: 55, atk: 10, color: \"#8a7bd8\" },\n      { name: \"イワゴロン\", x: 120, y: 220, r: 24, hp: 110, atk: 12, color: \"#9b9484\" },\n      { name: \"イワゴロン\", x: 245, y: 220, r: 24, hp: 110, atk: 12, color: \"#9b9484\" },\n      { name: \"キノコロン\", x: 180, y: 140, r: 22, hp: 85, atk: 11, color: \"#c96f9b\" },\n    ],\n  },\n  {\n    name: \"ステージ3 ボス戦\",\n    enemies: [\n      { name: \"スライムン\", x: 70, y: 200, r: 20, hp: 70, atk: 10, color: \"#7bc96f\" },\n      { name: \"スライムン\", x: 290, y: 200, r: 20, hp: 70, atk: 10, color: \"#7bc96f\" },\n      { name: \"ドラゴンゴ\", x: 180, y: 130, r: 36, hp: 460, atk: 18, color: \"#d84a4a\", boss: true },\n    ],\n  },\n];\n\nexport function startPositions() {\n  return [\n    { x: 90, y: 440 },\n    { x: 180, y: 465 },\n    { x: 270, y: 440 },\n  ];\n}\n\nconst clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));\n\n// 発射シミュレーション。players/enemies はコピーを渡すこと（内部で書き換える）。\n// 戻り値: { frames: [{x,y}], events: [{frame, kind, ...}], players, enemies }\nexport function simulateShot(players, enemies, slot, angle, power) {\n  const dt = 1 / 60;\n  const shooter = players[slot];\n  const speed0 = 280 + 540 * clamp(power, 0.05, 1);\n  let vx = Math.cos(angle) * speed0;\n  let vy = Math.sin(angle) * speed0;\n  let x = shooter.x, y = shooter.y;\n  const frames = [{ x: Math.round(x), y: Math.round(y) }];\n  const events = [];\n  const comboDone = new Set();\n  const lastHitAt = new Map();\n  let t = 0;\n  let step = 0;\n\n  const damageEnemy = (e, dmg, kind) => {\n    if (e.hp <= 0) return;\n    e.hp = Math.max(0, e.hp - dmg);\n    events.push({ frame: frames.length - 1, kind, enemy: enemies.indexOf(e), damage: dmg, hpAfter: e.hp, x: Math.round(e.x), y: Math.round(e.y) });\n    if (e.hp <= 0) events.push({ frame: frames.length - 1, kind: \"enemyDown\", enemy: enemies.indexOf(e), x: Math.round(e.x), y: Math.round(e.y) });\n  };\n\n  const triggerCombo = (allySlot) => {\n    const ally = players[allySlot];\n    const ch = CHARACTERS[allySlot];\n    events.push({ frame: frames.length - 1, kind: \"combo\", slot: allySlot, combo: ch.combo, comboName: ch.comboName, x: Math.round(ally.x), y: Math.round(ally.y) });\n    if (ch.combo === \"burst\") {\n      for (const e of enemies) {\n        if (e.hp > 0 && Math.hypot(e.x - ally.x, e.y - ally.y) <= 95) damageEnemy(e, 34, \"comboHit\");\n      }\n    } else if (ch.combo === \"beam\") {\n      for (const e of enemies) {\n        if (e.hp > 0 && Math.abs(e.x - ally.x) <= 26 && e.y < ally.y) damageEnemy(e, 30, \"comboHit\");\n      }\n    } else if (ch.combo === \"heal\") {\n      for (const p of players) {\n        if (p.hp > 0) p.hp = Math.min(p.maxHp, p.hp + 22);\n      }\n      events.push({ frame: frames.length - 1, kind: \"heal\", amount: 22 });\n    }\n  };\n\n  while (t < 9) {\n    step++; t += dt;\n    const sp = Math.hypot(vx, vy);\n    if (sp < 42) break;\n    const decel = 250 * dt;\n    const ns = Math.max(0, sp - decel);\n    vx = (vx / sp) * ns; vy = (vy / sp) * ns;\n    x += vx * dt; y += vy * dt;\n\n    // 壁反射\n    if (x < PLAYER_R) { x = PLAYER_R; vx = Math.abs(vx) * 0.94; events.push({ frame: frames.length, kind: \"wall\", x: Math.round(x), y: Math.round(y) }); }\n    if (x > FIELD.w - PLAYER_R) { x = FIELD.w - PLAYER_R; vx = -Math.abs(vx) * 0.94; events.push({ frame: frames.length, kind: \"wall\", x: Math.round(x), y: Math.round(y) }); }\n    if (y < PLAYER_R) { y = PLAYER_R; vy = Math.abs(vy) * 0.94; events.push({ frame: frames.length, kind: \"wall\", x: Math.round(x), y: Math.round(y) }); }\n    if (y > FIELD.h - PLAYER_R) { y = FIELD.h - PLAYER_R; vy = -Math.abs(vy) * 0.94; events.push({ frame: frames.length, kind: \"wall\", x: Math.round(x), y: Math.round(y) }); }\n\n    const collide = (o, r) => {\n      const dx = x - o.x, dy = y - o.y;\n      const d = Math.hypot(dx, dy);\n      if (d === 0 || d >= PLAYER_R + r) return null;\n      const nx = dx / d, ny = dy / d;\n      x = o.x + nx * (PLAYER_R + r);\n      y = o.y + ny * (PLAYER_R + r);\n      const dot = vx * nx + vy * ny;\n      if (dot < 0) { vx -= 2 * dot * nx; vy -= 2 * dot * ny; vx *= 0.93; vy *= 0.93; }\n      return true;\n    };\n\n    enemies.forEach((e, i) => {\n      if (e.hp <= 0) return;\n      if (collide(e, e.r)) {\n        if (t - (lastHitAt.get(i) || -1) >= 0.25) {\n          lastHitAt.set(i, t);\n          const factor = 0.55 + 0.75 * (Math.hypot(vx, vy) / speed0);\n          damageEnemy(e, Math.max(4, Math.round(CHARACTERS[slot].atk * factor)), \"hit\");\n        }\n      }\n    });\n\n    players.forEach((p, i) => {\n      if (i === slot || p.hp <= 0) return;\n      if (collide(p, PLAYER_R) && !comboDone.has(i)) {\n        comboDone.add(i);\n        triggerCombo(i);\n      }\n    });\n\n    if (step % 2 === 0) frames.push({ x: Math.round(x), y: Math.round(y) });\n    if (enemies.every((e) => e.hp <= 0)) break;\n  }\n  frames.push({ x: Math.round(x), y: Math.round(y) });\n  shooter.x = clamp(Math.round(x), PLAYER_R, FIELD.w - PLAYER_R);\n  shooter.y = clamp(Math.round(y), PLAYER_R, FIELD.h - PLAYER_R);\n  return { frames, events, players, enemies };\n}\n"]};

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
  { name: "アカマル", color: "#f2604c", dark: "#b23a2a", hp: 110, atk: 26, combo: "burst", comboName: "ばくはつコンボ", type: "reflect", typeName: "反射タイプ" },
  { name: "アオマル", color: "#3d9be9", dark: "#1f639e", hp: 95, atk: 22, combo: "beam", comboName: "ビームコンボ", type: "pierce", typeName: "貫通タイプ" },
  { name: "ミドリマル", color: "#43b96b", dark: "#247a42", hp: 100, atk: 18, combo: "heal", comboName: "かいふくコンボ", type: "reflect", typeName: "反射タイプ" },
];

const STAGES_V1 = [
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

const STAGES = [
  {
    name: "ステージ1 もりの入口",
    enemies: [
      { name: "スライムン", shape: "slime", x: 80, y: 110, r: 20, hp: 60, atk: 8, color: "#7bc96f", dark: "#4a8a42" },
      { name: "ホシッコ", shape: "star", x: 280, y: 110, r: 19, hp: 55, atk: 9, color: "#f2c94c", dark: "#c79a1e" },
      { name: "キノコロン", shape: "mushroom", x: 180, y: 205, r: 22, hp: 80, atk: 10, color: "#e58bb1", dark: "#b85a84" },
      { name: "スライムン", shape: "slime", x: 180, y: 95, r: 18, hp: 50, atk: 8, color: "#5da86a", dark: "#4a8a42" },
    ],
  },
  {
    name: "ステージ2 どうくつの奥",
    enemies: [
      { name: "コウモリン", shape: "bat", x: 65, y: 95, r: 18, hp: 55, atk: 10, color: "#8a7bd8", dark: "#5d4fa8" },
      { name: "コウモリン", shape: "bat", x: 295, y: 95, r: 18, hp: 55, atk: 10, color: "#7a68c9", dark: "#5d4fa8" },
      { name: "イワゴロン", shape: "rock", x: 115, y: 225, r: 24, hp: 110, atk: 12, color: "#6e6a63", dark: "#6f6a60" },
      { name: "オバケーヌ", shape: "ghost", x: 245, y: 225, r: 21, hp: 75, atk: 12, color: "#7e93ad", dark: "#8aa5bd" },
      { name: "トゲマル", shape: "spiky", x: 180, y: 140, r: 20, hp: 85, atk: 11, color: "#e08a3c", dark: "#a85e1e" },
    ],
  },
  {
    name: "ステージ3 ボス戦",
    enemies: [
      { name: "ホシッコ", shape: "star", x: 65, y: 205, r: 19, hp: 70, atk: 10, color: "#f2c94c", dark: "#c79a1e" },
      { name: "オバケーヌ", shape: "ghost", x: 295, y: 205, r: 21, hp: 80, atk: 11, color: "#7e93ad", dark: "#8aa5bd" },
      { name: "ドラゴンゴ", shape: "boss", x: 180, y: 125, r: 38, hp: 460, atk: 18, color: "#e05252", dark: "#9e2b2b", boss: true },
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
function simulateShot(players, enemies, slot, angle, power, opts = {}) {
  const pierce = opts.version !== 1 && CHARACTERS[slot].type === "pierce";
  let hitSeq = 0;
  const dt = 1 / 60;
  const shooter = players[slot];
  const speed0 = (280 + 540 * clamp(power, 0.05, 1)) * (pierce ? 1.22 : 1); // 貫通タイプは速い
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
    const sp = Math.hypot(vx, vy) || 1;
    events.push({ frame: frames.length - 1, kind, enemy: enemies.indexOf(e), damage: dmg, hpAfter: e.hp, x: Math.round(e.x), y: Math.round(e.y), seq: hitSeq++, pierce, dirX: vx / sp, dirY: vy / sp });
    if (e.hp <= 0) events.push({ frame: frames.length - 1, kind: "enemyDown", enemy: enemies.indexOf(e), x: Math.round(e.x), y: Math.round(e.y) });
  };

  const triggerCombo = (allySlot) => {
    const ally = players[allySlot];
    const ch = CHARACTERS[allySlot];
    events.push({ frame: frames.length - 1, kind: "combo", slot: allySlot, combo: ch.combo, comboName: ch.comboName, x: Math.round(ally.x), y: Math.round(ally.y), seq: hitSeq++, pierce });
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
    const decel = (pierce ? 175 : 250) * dt; // 貫通タイプは減速も緩やかで長く走る
    const ns = Math.max(0, sp - decel);
    vx = (vx / sp) * ns; vy = (vy / sp) * ns;
    x += vx * dt; y += vy * dt;

    // 壁反射
    if (x < PLAYER_R) { x = PLAYER_R; vx = Math.abs(vx) * 0.94; events.push({ frame: frames.length, kind: "wall", seq: hitSeq++, x: Math.round(x), y: Math.round(y) }); }
    if (x > FIELD.w - PLAYER_R) { x = FIELD.w - PLAYER_R; vx = -Math.abs(vx) * 0.94; events.push({ frame: frames.length, kind: "wall", seq: hitSeq++, x: Math.round(x), y: Math.round(y) }); }
    if (y < PLAYER_R) { y = PLAYER_R; vy = Math.abs(vy) * 0.94; events.push({ frame: frames.length, kind: "wall", seq: hitSeq++, x: Math.round(x), y: Math.round(y) }); }
    if (y > FIELD.h - PLAYER_R) { y = FIELD.h - PLAYER_R; vy = -Math.abs(vy) * 0.94; events.push({ frame: frames.length, kind: "wall", seq: hitSeq++, x: Math.round(x), y: Math.round(y) }); }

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
      const touching = Math.hypot(x - e.x, y - e.y) < PLAYER_R + e.r;
      if (pierce) {
        // 貫通タイプ：跳ね返らずすり抜け、入った瞬間にヒット（連続ヒット）
        if (touching && t - (lastHitAt.get(i) || -1) >= 0.4) {
          lastHitAt.set(i, t);
          const factor = 0.55 + 0.75 * (Math.hypot(vx, vy) / speed0);
          damageEnemy(e, Math.max(4, Math.round(CHARACTERS[slot].atk * factor)), "hit");
          vx *= 0.97; vy *= 0.97;
        }
      } else if (collide(e, e.r)) {
        if (t - (lastHitAt.get(i) || -1) >= 0.25) {
          lastHitAt.set(i, t);
          const factor = 0.55 + 0.75 * (Math.hypot(vx, vy) / speed0);
          damageEnemy(e, Math.max(4, Math.round(CHARACTERS[slot].atk * factor)), "hit");
        }
      }
    });

    players.forEach((p, i) => {
      if (i === slot || p.hp <= 0) return;
      const touching = Math.hypot(x - p.x, y - p.y) < PLAYER_R * 2;
      if (pierce) {
        if (touching && !comboDone.has(i)) { comboDone.add(i); triggerCombo(i); }
      } else if (collide(p, PLAYER_R) && !comboDone.has(i)) {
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

const stagesFor = (state) => (state?.version === 1 ? STAGES_V1 : STAGES);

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
    const version = url.pathname.startsWith("/v1/") ? 1 : 2;
    const path = version === 1 ? url.pathname.slice(3) : url.pathname;
    const roomStub = (code) => env.ROOMS.get(env.ROOMS.idFromName((version === 1 ? "v1:" : "v2:") + code));
    if (path === "/api/rooms" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const code = makeCode();
      const token = makeToken();
      const stub = roomStub(code);
      const res = await stub.fetch("https://room/init", {
        method: "POST",
        body: JSON.stringify({ code, name: sanitizeName(body.name), token, fast: body.fast === true, version }),
      });
      if (!res.ok) return json({ error: "部屋を作れませんでした。もう一度お試しください。" }, 500);
      return json({ code, token, slot: 0, version });
    }
    const joinMatch = path.match(/^\/api\/rooms\/([A-Za-z0-9]{6})\/join$/);
    if (joinMatch && request.method === "POST") {
      const code = joinMatch[1].toUpperCase();
      const body = await request.json().catch(() => ({}));
      const token = makeToken();
      const stub = roomStub(code);
      const res = await stub.fetch("https://room/join", {
        method: "POST",
        body: JSON.stringify({ name: sanitizeName(body.name), token }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) return json({ error: data.error || "部屋に入れませんでした。" }, res.status);
      return json({ code, token, slot: data.slot });
    }
    if (path === "/ws") {
      const code = (url.searchParams.get("room") || "").toUpperCase();
      const token = url.searchParams.get("token") || "";
      if (!/^[A-Z0-9]{6}$/.test(code) || !token) return json({ error: "接続情報が正しくありません。" }, 400);
      const stub = roomStub(code);
      const wsUrl = new URL(request.url);
      wsUrl.pathname = "/ws";
      return stub.fetch(new Request(wsUrl, request));
    }
    if (version === 1 && (path === "/" || path === "")) {
      url.pathname = "/v1/index.html";
      return serveStatic(url.pathname);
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
      const { code, name, token, fast, version } = await request.json();
      if (this.state && !this.isExpired()) return json({ error: "その部屋コードは使用中です。" }, 409);
      this.state = {
        code, createdAt: Date.now(), fast: fast === true, version: version === 1 ? 1 : 2,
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
      stageName: stagesFor(s)[s.stage]?.name || "",
      totalStages: stagesFor(s).length, version: s.version || 2,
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
    s.enemies = stagesFor(s)[idx].enemies.map((e) => ({ ...e, maxHp: e.hp }));
    const pos = startPositions();
    s.players.forEach((p, i) => {
      p.x = pos[i].x; p.y = pos[i].y;
      if (p.hp <= 0) p.hp = Math.round(p.maxHp * 0.5); // ステージ移行で復活
      else if (idx > 0) p.hp = Math.min(p.maxHp, p.hp + Math.round(p.maxHp * 0.3));
    });
    s.turnSlot = s.players.findIndex((p) => p.hp > 0);
    s.busy = false;
    this.addLog(stagesFor(s)[idx].name + " 開始");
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
    const result = simulateShot(playersCopy, enemiesCopy, slot, angle, power, { version: s.version || 2 });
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
      if (s.stage >= stagesFor(s).length - 1) return this.finish(true);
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

