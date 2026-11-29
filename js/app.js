/* EasyLingo — read-along English stories with tap-to-translate words. */
(function () {
  'use strict';

  var Text = window.EasyLingoText;
  var DICT = window.EASYLINGO_DICTIONARY;
  var BUILTIN = window.EASYLINGO_STORIES;
  var LEVELS = window.EASYLINGO_LEVELS;

  var POS_LABELS = {
    'n.': '名詞', 'v.': '動詞', 'adj.': '形容詞', 'adv.': '副詞', 'pron.': '代名詞',
    'prep.': '介系詞', 'conj.': '連接詞', 'art.': '冠詞', 'interj.': '感嘆詞', 'aux.': '助動詞',
    'num.': '數詞', 'phr.': '片語'
  };

  /* ---------------- storage ---------------- */
  var KEYS = {
    words: 'easylingo.words',
    custom: 'easylingo.customStories',
    settings: 'easylingo.settings',
    online: 'easylingo.onlineCache',
    progress: 'easylingo.progress'
  };

  function load(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage full / blocked */ }
  }

  var state = {
    words: load(KEYS.words, []),
    custom: load(KEYS.custom, []),
    settings: Object.assign({ rate: 0.9, voice: '', showZh: false, level: 'all' }, load(KEYS.settings, {})),
    onlineCache: load(KEYS.online, {}),
    progress: Object.assign({ completed: {}, days: [], last: '' }, load(KEYS.progress, {}))
  };

  function saveSettings() { save(KEYS.settings, state.settings); }

  /* ---------------- progress: finished stories & daily streak ---------------- */
  function dayKey(d) {
    var m = d.getMonth() + 1;
    var day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
  }

  function markActive() {
    var today = dayKey(new Date());
    if (state.progress.days.indexOf(today) === -1) {
      state.progress.days.push(today);
      state.progress.days = state.progress.days.slice(-400);
      save(KEYS.progress, state.progress);
    }
  }

  function streak() {
    var days = {};
    state.progress.days.forEach(function (d) { days[d] = true; });
    var d = new Date();
    if (!days[dayKey(d)]) d.setDate(d.getDate() - 1);
    var n = 0;
    while (days[dayKey(d)]) {
      n++;
      d.setDate(d.getDate() - 1);
    }
    return n;
  }

  function isDone(id) { return !!state.progress.completed[id]; }

  function doneCount(list) {
    return list.filter(function (s) { return isDone(s.id); }).length;
  }

  function completeStory(story) {
    markActive();
    var first = !isDone(story.id);
    state.progress.completed[story.id] = Date.now();
    save(KEYS.progress, state.progress);
    celebrate();
    toast(first ? '🎉 讀完了！獲得一顆星 ⭐' : '🎉 又讀完一次，太棒了！');
    var panel = document.getElementById('finish-panel');
    if (panel) panel.replaceWith(finishPanel(story));
  }

  function celebrate() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var colors = ['#F2B33D', '#E8604C', '#4A8FE0', '#5FA38A', '#9B6FD6', '#F06C9B'];
    var box = el('div', { class: 'confetti', 'aria-hidden': 'true' });
    for (var i = 0; i < 70; i++) {
      var piece = el('span');
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = Math.random() * 0.6 + 's';
      piece.style.animationDuration = 1.8 + Math.random() * 1.4 + 's';
      piece.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
      if (i % 3 === 0) piece.style.borderRadius = '50%';
      box.appendChild(piece);
    }
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 3600);
  }

  function levelInfo(levelId) {
    for (var i = 0; i < LEVELS.length; i++) {
      if (LEVELS[i].id === levelId) return { level: LEVELS[i], index: i + 1 };
    }
    return null;
  }

  function stars(n, max) {
    var out = '';
    for (var i = 0; i < max; i++) out += i < n ? '★' : '☆';
    return out;
  }

  /* ---------------- helpers ---------------- */
  var app = document.getElementById('app');

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'text') node.textContent = v;
        else if (k === 'class') node.className = v;
        else if (k.slice(0, 2) === 'on') node.addEventListener(k.slice(2), v);
        else node.setAttribute(k, v === true ? '' : v);
      });
    }
    (children || []).forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  }

  var toastTimer;
  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 1800);
  }

  function posLabel(pos) {
    return String(pos || '').split('/').map(function (p) {
      var key = p.replace(/\.?$/, '.');
      return POS_LABELS[key] ? key + ' ' + POS_LABELS[key] : p;
    }).join(' / ');
  }

  function wordCount(story) {
    return story.sentences.reduce(function (n, s) {
      return n + Text.tokenize(s.en).filter(function (t) { return t.type === 'word'; }).length;
    }, 0);
  }

  function allStories() { return BUILTIN.concat(state.custom); }

  function findStory(id) {
    return allStories().filter(function (s) { return s.id === id; })[0] || null;
  }

  /* ---------------- word book ---------------- */
  function savedKey(key) {
    return state.words.some(function (w) { return w.key === key; });
  }

  function addWord(entry) {
    if (savedKey(entry.key)) return;
    state.words.unshift({
      key: entry.key,
      word: entry.key,
      pos: entry.pos || '',
      zh: entry.zh,
      story: entry.story || '',
      addedAt: Date.now()
    });
    save(KEYS.words, state.words);
    updateWordCount();
  }

  function removeWord(key) {
    state.words = state.words.filter(function (w) { return w.key !== key; });
    save(KEYS.words, state.words);
    updateWordCount();
  }

  function updateWordCount() {
    document.getElementById('word-count').textContent = state.words.length ? String(state.words.length) : '';
  }

  function refreshSavedMarks() {
    app.querySelectorAll('.word[data-key]').forEach(function (w) {
      w.classList.toggle('saved', savedKey(w.getAttribute('data-key')));
    });
  }

  /* ---------------- speech ---------------- */
  var speech = {
    supported: 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window,
    voices: [],
    loadVoices: function () {
      if (!this.supported) return;
      this.voices = window.speechSynthesis.getVoices().filter(function (v) {
        return /^en([-_]|$)/i.test(v.lang);
      });
    },
    voice: function () {
      var list = this.voices;
      return list.filter(function (v) { return v.voiceURI === state.settings.voice; })[0] ||
        list.filter(function (v) { return /en[-_]US/i.test(v.lang) && v.localService; })[0] ||
        list.filter(function (v) { return /en[-_]US/i.test(v.lang); })[0] ||
        list[0] || null;
    },
    speak: function (text, opts) {
      if (!this.supported) return;
      opts = opts || {};
      var u = new SpeechSynthesisUtterance(text);
      var v = this.voice();
      if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = 'en-US'; }
      u.rate = opts.rate || state.settings.rate;
      if (opts.onboundary) u.onboundary = opts.onboundary;
      if (opts.onend) u.onend = opts.onend;
      if (opts.onerror) u.onerror = opts.onerror;
      window.speechSynthesis.speak(u);
    },
    cancel: function () {
      if (this.supported) window.speechSynthesis.cancel();
    }
  };

  if (speech.supported) {
    speech.loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', function () {
      speech.loadVoices();
      var sel = document.getElementById('voice-select');
      if (sel) fillVoiceSelect(sel);
    });
  }

  function fillVoiceSelect(sel) {
    sel.innerHTML = '';
    if (!speech.voices.length) {
      sel.appendChild(el('option', { value: '', text: '預設英文語音' }));
      return;
    }
    var current = speech.voice();
    speech.voices.forEach(function (v) {
      sel.appendChild(el('option', {
        value: v.voiceURI,
        text: v.name + ' (' + v.lang + ')',
        selected: current && current.voiceURI === v.voiceURI
      }));
    });
  }

  /* ---------------- story player ---------------- */
  var player = { story: null, index: 0, playing: false, gen: 0 };

  function clearHighlights() {
    app.querySelectorAll('.sentence.current').forEach(function (n) { n.classList.remove('current'); });
    app.querySelectorAll('.word.speaking').forEach(function (n) { n.classList.remove('speaking'); });
  }

  function highlightSentence(i) {
    clearHighlights();
    var node = app.querySelector('.sentence[data-index="' + i + '"]');
    if (node) {
      node.classList.add('current');
      var r = node.getBoundingClientRect();
      if (r.top < 70 || r.bottom > window.innerHeight - 100) {
        node.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
    }
  }

  function highlightWord(i, charIndex) {
    var words = app.querySelectorAll('.sentence[data-index="' + i + '"] .word');
    var target = null;
    words.forEach(function (w) {
      w.classList.remove('speaking');
      if (Number(w.getAttribute('data-start')) <= charIndex) target = w;
    });
    if (target) target.classList.add('speaking');
  }

  function playFrom(i, single) {
    if (!player.story) return;
    speech.cancel();
    var gen = ++player.gen;
    var sentences = player.story.sentences;
    player.index = i;
    player.playing = true;
    updatePlayerUI();

    function step() {
      if (gen !== player.gen) return;
      if (player.index >= sentences.length) {
        var finished = player.story;
        stopPlayback();
        completeStory(finished);
        return;
      }
      var idx = player.index;
      highlightSentence(idx);
      updatePlayerUI();
      speech.speak(sentences[idx].en, {
        onboundary: function (e) {
          if (gen === player.gen && e.name !== 'sentence') highlightWord(idx, e.charIndex);
        },
        onend: function () {
          if (gen !== player.gen) return;
          if (single) { pausePlayback(); return; }
          player.index = idx + 1;
          step();
        },
        onerror: function (e) {
          if (gen !== player.gen || e.error === 'interrupted' || e.error === 'canceled') return;
          pausePlayback();
          toast('語音播放失敗，請確認裝置有英文語音');
        }
      });
    }
    // Small delay lets cancel() settle (needed on some Chrome versions).
    setTimeout(step, 60);
  }

  function pausePlayback() {
    player.gen++;
    player.playing = false;
    speech.cancel();
    app.querySelectorAll('.word.speaking').forEach(function (n) { n.classList.remove('speaking'); });
    updatePlayerUI();
  }

  function stopPlayback() {
    player.gen++;
    player.playing = false;
    player.index = 0;
    speech.cancel();
    clearHighlights();
    updatePlayerUI();
  }

  function updatePlayerUI() {
    var btn = document.getElementById('play-btn');
    if (!btn || !player.story) return;
    btn.textContent = player.playing ? '⏸' : '▶';
    btn.setAttribute('aria-label', player.playing ? '暫停' : '播放故事');
    var progress = document.getElementById('progress');
    if (progress) {
      progress.textContent = '第 ' + Math.min(player.index + 1, player.story.sentences.length) +
        ' / ' + player.story.sentences.length + ' 句';
    }
  }

  /* ---------------- online translation ---------------- */
  function onlineTranslate(text) {
    var key = text.toLowerCase();
    if (state.onlineCache[key]) return Promise.resolve(state.onlineCache[key]);
    var url = 'https://api.mymemory.translated.net/get?langpair=en|zh-TW&q=' + encodeURIComponent(text);
    return fetch(url)
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (data) {
        var out = data && data.responseData && data.responseData.translatedText;
        if (!out || /MYMEMORY WARNING|INVALID/i.test(out)) throw new Error('no translation');
        state.onlineCache[key] = out;
        var keys = Object.keys(state.onlineCache);
        if (keys.length > 500) delete state.onlineCache[keys[0]];
        save(KEYS.online, state.onlineCache);
        return out;
      });
  }

  /* ---------------- word sheet ---------------- */
  var sheet = {
    node: document.getElementById('sheet'),
    backdrop: document.getElementById('sheet-backdrop'),
    entry: null,
    selected: null,
    reqId: 0
  };

  function openWord(wordNode, storyId) {
    var raw = wordNode.textContent;
    if (sheet.selected) sheet.selected.classList.remove('selected');
    sheet.selected = wordNode;
    wordNode.classList.add('selected');

    if (player.playing) pausePlayback();

    var found = Text.lookup(raw, DICT);
    var reqId = ++sheet.reqId;
    var display = raw.replace(/['’]s$/i, '');

    document.getElementById('sheet-word').textContent = display;
    document.getElementById('sheet-note').textContent = '';

    if (found) {
      sheet.entry = { key: found.key, pos: found.pos, zh: found.zh, story: storyId };
      renderSheetEntry(display);
    } else {
      var key = Text.normalize(display);
      sheet.entry = { key: key, pos: '', zh: '', story: storyId };
      document.getElementById('sheet-lemma').textContent = '';
      document.getElementById('sheet-pos').textContent = '';
      document.getElementById('sheet-zh').textContent = '翻譯中…';
      updateSaveButton(true);
      onlineTranslate(key).then(function (zh) {
        if (reqId !== sheet.reqId) return;
        sheet.entry.zh = zh;
        document.getElementById('sheet-zh').textContent = zh;
        document.getElementById('sheet-note').textContent = '線上翻譯（MyMemory），僅供參考';
        updateSaveButton(false);
      }).catch(function () {
        if (reqId !== sheet.reqId) return;
        document.getElementById('sheet-zh').textContent = '查不到這個字';
        document.getElementById('sheet-note').textContent = '內建字典沒有收錄，且目前無法連線取得線上翻譯。';
        updateSaveButton(true);
      });
    }

    sheet.node.hidden = false;
    sheet.backdrop.hidden = false;
    document.getElementById('sheet-close').focus({ preventScroll: true });
    speech.speak(display, { rate: 0.85 });
  }

  function renderSheetEntry(display) {
    var e = sheet.entry;
    document.getElementById('sheet-lemma').textContent =
      Text.normalize(display) !== e.key ? '原形：' + e.key : '';
    document.getElementById('sheet-pos').innerHTML = '';
    if (e.pos) document.getElementById('sheet-pos').appendChild(el('span', { class: 'badge', text: posLabel(e.pos) }));
    document.getElementById('sheet-zh').textContent = e.zh;
    updateSaveButton(false);
  }

  function updateSaveButton(disabled) {
    var btn = document.getElementById('sheet-save');
    var saved = sheet.entry && savedKey(sheet.entry.key);
    btn.textContent = saved ? '✓ 已加入單字本（點一下移除）' : '⭐ 加入單字本';
    btn.className = 'btn block ' + (saved ? '' : 'primary');
    btn.disabled = !!disabled;
  }

  function closeSheet() {
    sheet.node.hidden = true;
    sheet.backdrop.hidden = true;
    sheet.reqId++;
    if (sheet.selected) {
      sheet.selected.classList.remove('selected');
      sheet.selected.focus({ preventScroll: true });
      sheet.selected = null;
    }
  }

  document.getElementById('sheet-close').addEventListener('click', closeSheet);
  sheet.backdrop.addEventListener('click', closeSheet);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !sheet.node.hidden) closeSheet();
  });
  document.getElementById('sheet-speak').addEventListener('click', function () {
    speech.cancel();
    speech.speak(document.getElementById('sheet-word').textContent, { rate: 0.85 });
  });
  document.getElementById('sheet-save').addEventListener('click', function () {
    var e = sheet.entry;
    if (!e || !e.zh) return;
    if (savedKey(e.key)) {
      removeWord(e.key);
      toast('已從單字本移除');
    } else {
      addWord(e);
      toast('已加入單字本 ⭐');
    }
    updateSaveButton(false);
    refreshSavedMarks();
  });

  /* ---------------- views ---------------- */
  function setActiveTab(name) {
    document.querySelectorAll('.tabs a').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-tab') === name);
    });
  }

  function coverArt(story, cls) {
    var info = levelInfo(story.level);
    var lv = info ? ' lv-' + info.index : ' lv-custom';
    if (story.image) {
      return el('div', { class: cls + lv }, [
        el('img', { src: story.image, alt: story.imageAlt || '', loading: 'lazy', width: '320', height: '200' })
      ]);
    }
    return el('div', { class: cls + lv + ' placeholder', 'aria-hidden': 'true' }, [
      el('span', { text: story.emoji || '📝' })
    ]);
  }

  function storyCard(story) {
    var info = levelInfo(story.level);
    var done = isDone(story.id);
    return el('a', {
      class: 'story-card' + (info ? ' lv-' + info.index : ' lv-custom') + (done ? ' done' : ''),
      href: '#/story/' + encodeURIComponent(story.id)
    }, [
      coverArt(story, 'cover'),
      done ? el('span', { class: 'done-ribbon', text: '✓ 讀完' }) : null,
      el('span', { class: 'card-body' }, [
        el('span', { class: 'title', lang: 'en', text: story.title }),
        story.titleZh ? el('span', { class: 'title-zh', text: story.titleZh }) : null,
        el('span', { class: 'meta' }, [
          el('span', { class: 'badge', text: info ? stars(info.level.stars, LEVELS.length) + ' ' + story.level : story.level }),
          el('span', { text: wordCount(story) + ' 字' })
        ])
      ])
    ]);
  }

  function greeting() {
    var h = new Date().getHours();
    if (h < 5) return '夜深了，來個睡前故事 🌙';
    if (h < 12) return '早安！☀️';
    if (h < 18) return '午安！🌤️';
    return '晚安！🌙';
  }

  function renderHero() {
    var last = state.progress.last && findStory(state.progress.last);
    var streakDays = streak();
    var stat = function (icon, value, label) {
      return el('div', { class: 'stat' }, [
        el('span', { class: 'stat-icon', text: icon }),
        el('span', { class: 'stat-value', text: String(value) }),
        el('span', { class: 'stat-label', text: label })
      ]);
    };
    return el('section', { class: 'hero' }, [
      el('div', { class: 'hero-text' }, [
        el('p', { class: 'greet', text: greeting() }),
        el('h1', { text: '聽故事，輕鬆學英文' }),
        el('p', { class: 'hero-sub', text: '按 ▶ 聽故事，看不懂的單字點一下就有中文。' }),
        el('div', { class: 'stats' }, [
          stat('🔥', streakDays, '天連續'),
          stat('📖', doneCount(BUILTIN) + '/' + BUILTIN.length, '篇讀完'),
          stat('⭐', state.words.length, '個單字')
        ]),
        last
          ? el('a', { class: 'btn hero-btn', href: '#/story/' + encodeURIComponent(last.id) }, ['▶ 繼續讀《' + last.title + '》'])
          : el('a', { class: 'btn hero-btn', href: '#/story/' + encodeURIComponent(BUILTIN[0].id) }, ['▶ 從第一個故事開始'])
      ]),
      el('img', { class: 'hero-art', src: 'img/hero.svg', alt: '', width: '240', height: '180' })
    ]);
  }

  function renderHome() {
    setActiveTab('stories');
    app.innerHTML = '';
    app.appendChild(renderHero());

    var filter = state.settings.level;
    if (filter !== 'all' && !levelInfo(filter)) filter = 'all';

    var chips = el('div', { class: 'level-filter', role: 'group', 'aria-label': '依難度篩選' });
    var options = [{ id: 'all', label: '全部' }].concat(LEVELS.map(function (l) {
      return { id: l.id, label: l.id + ' ' + stars(l.stars, l.stars), cls: 'lv-' + (LEVELS.indexOf(l) + 1) };
    }));
    options.forEach(function (o) {
      chips.appendChild(el('button', {
        type: 'button',
        class: 'chip ' + (o.cls || ''),
        'aria-pressed': String(filter === o.id),
        text: o.label,
        onclick: function () {
          state.settings.level = o.id;
          saveSettings();
          renderHome();
        }
      }));
    });
    app.appendChild(chips);

    LEVELS.forEach(function (level, i) {
      if (filter !== 'all' && filter !== level.id) return;
      var list = BUILTIN.filter(function (s) { return s.level === level.id; });
      if (!list.length) return;
      var done = doneCount(list);
      app.appendChild(el('section', { class: 'level-section lv-' + (i + 1) }, [
        el('div', { class: 'level-head' }, [
          el('div', {}, [
            el('h2', {}, [
              el('span', { class: 'level-stars', text: stars(level.stars, LEVELS.length) }),
              ' ' + level.id + ' ',
              el('span', { class: 'level-en', lang: 'en', text: level.en })
            ]),
            el('p', { class: 'level-desc', text: level.desc })
          ]),
          el('div', { class: 'level-progress', title: '已讀完 ' + done + ' / ' + list.length + ' 篇' }, [
            el('span', { text: done + '/' + list.length }),
            el('span', { class: 'bar' }, [el('span', { style: 'width:' + Math.round(done / list.length * 100) + '%' })])
          ])
        ]),
        el('div', { class: 'card-grid' }, list.map(storyCard))
      ]));
    });

    if (filter === 'all') {
      var mine = state.custom.map(storyCard);
      mine.push(el('a', { class: 'story-card add', href: '#/new' }, [
        el('span', { class: 'add-icon', text: '＋' }),
        el('span', { text: '貼上自己的英文文章' })
      ]));
      app.appendChild(el('section', { class: 'level-section lv-custom' }, [
        el('div', { class: 'level-head' }, [
          el('div', {}, [
            el('h2', { text: '✍️ 我的故事' }),
            el('p', { class: 'level-desc', text: '課文、新聞、歌詞都可以，一樣能朗讀和查單字' })
          ])
        ]),
        el('div', { class: 'card-grid' }, mine)
      ]));
    }
  }

  function nextStory(story) {
    var list = BUILTIN.concat(state.custom);
    var i = list.indexOf(story);
    for (var j = i + 1; j < list.length; j++) {
      if (!isDone(list[j].id)) return list[j];
    }
    return list[i + 1] || null;
  }

  function finishPanel(story) {
    var done = isDone(story.id);
    var next = nextStory(story);
    var btn = el('button', {
      type: 'button',
      class: 'btn ' + (done ? '' : 'primary'),
      text: done ? '🎉 已讀完（再按一次慶祝）' : '✓ 我讀完了！'
    });
    btn.addEventListener('click', function () { completeStory(story); });
    return el('section', { class: 'finish' + (done ? ' is-done' : ''), id: 'finish-panel' }, [
      el('div', { class: 'finish-emoji', text: done ? '🏆' : '🏁' }),
      el('p', { class: 'finish-title', text: done ? '你已經讀完這個故事了！' : '讀到最後了！' }),
      el('p', { class: 'finish-sub', text: done ? '再聽一次可以加深印象，或繼續挑戰下一篇。' : '按下面的按鈕記錄進度，收集星星。' }),
      el('div', { class: 'finish-actions' }, [
        btn,
        next ? el('a', { class: 'btn' + (done ? ' primary' : ''), href: '#/story/' + encodeURIComponent(next.id) }, ['下一篇：' + next.title + ' →']) : null
      ])
    ]);
  }

  function renderSentence(sentence, i, storyId) {
    var body = el('div', { class: 'sentence-body' });
    var line = el('div', { class: 'en-line', lang: 'en' });
    Text.tokenize(sentence.en).forEach(function (t) {
      if (t.type === 'word') {
        var found = Text.lookup(t.value, DICT);
        var key = found ? found.key : Text.normalize(t.value.replace(/['’]s$/i, ''));
        var btn = el('button', {
          type: 'button',
          class: 'word' + (savedKey(key) ? ' saved' : ''),
          'data-start': String(t.start),
          'data-key': key,
          text: t.value
        });
        btn.addEventListener('click', function () { openWord(btn, storyId); });
        line.appendChild(btn);
      } else {
        line.appendChild(document.createTextNode(t.value));
      }
    });
    body.appendChild(line);
    var zh = el('div', { class: 'zh-line', lang: 'zh-Hant', text: sentence.zh || '' });
    body.appendChild(zh);

    var say = el('button', {
      type: 'button',
      class: 'icon-btn say',
      'aria-label': '朗讀第 ' + (i + 1) + ' 句',
      title: '只念這一句',
      text: '🔈'
    });
    say.addEventListener('click', function () { playFrom(i, true); });

    return el('div', { class: 'sentence', 'data-index': String(i) }, [speech.supported ? say : null, body]);
  }

  function translateMissingSentences(story, container) {
    story.sentences.forEach(function (s, i) {
      if (s.zh) return;
      var zhNode = container.querySelector('.sentence[data-index="' + i + '"] .zh-line');
      if (zhNode) zhNode.textContent = '翻譯中…';
      onlineTranslate(s.en).then(function (zh) {
        s.zh = zh;
        if (zhNode) zhNode.textContent = zh;
        save(KEYS.custom, state.custom);
      }).catch(function () {
        if (zhNode) zhNode.textContent = '（無法取得線上翻譯）';
      });
    });
  }

  function renderStory(id) {
    setActiveTab('stories');
    var story = findStory(id);
    if (!story) { renderNotFound(); return; }
    player.story = story;
    player.index = 0;
    player.playing = false;
    var isCustom = state.custom.indexOf(story) !== -1;
    var info = levelInfo(story.level);
    state.progress.last = story.id;
    save(KEYS.progress, state.progress);
    markActive();

    app.innerHTML = '';
    app.appendChild(el('a', { class: 'back-link', href: '#/' }, ['← 所有故事']));
    app.appendChild(coverArt(story, 'reader-cover'));
    app.appendChild(el('div', { class: 'reader-head' + (info ? ' lv-' + info.index : ' lv-custom') }, [
      el('span', { class: 'badge', text: info ? stars(info.level.stars, LEVELS.length) + ' ' + story.level + ' · ' + info.level.en : story.level }),
      el('h1', { lang: 'en', text: story.title }),
      story.titleZh ? el('p', { class: 'title-zh', text: story.titleZh }) : null
    ]));

    var settings = el('div', { class: 'settings' });
    if (speech.supported) {
      var voiceSel = el('select', { id: 'voice-select', 'aria-label': '選擇朗讀語音' });
      fillVoiceSelect(voiceSel);
      voiceSel.addEventListener('change', function () {
        state.settings.voice = voiceSel.value;
        saveSettings();
      });
      settings.appendChild(el('span', { text: '語音' }));
      settings.appendChild(voiceSel);
    }
    if (isCustom) {
      settings.appendChild(el('button', {
        type: 'button',
        class: 'btn danger',
        onclick: function () {
          if (!confirm('確定要刪除「' + story.title + '」嗎？')) return;
          stopPlayback();
          state.custom = state.custom.filter(function (s) { return s !== story; });
          save(KEYS.custom, state.custom);
          location.hash = '#/';
        }
      }, ['🗑 刪除這篇']));
    }

    app.appendChild(el('p', { class: 'hint' }, [
      speech.supported
        ? '💡 按下方 ▶ 聽整篇故事，或按句子前的 🔈 只聽一句。點任何單字可以看中文翻譯並加入單字本。'
        : '💡 你的瀏覽器不支援語音朗讀，但仍然可以點單字看翻譯。'
    ]));
    app.appendChild(settings);

    var text = el('div', { class: 'story-text' + (state.settings.showZh ? ' show-zh' : '') });
    story.sentences.forEach(function (s, i) { text.appendChild(renderSentence(s, i, story.id)); });
    app.appendChild(text);
    app.appendChild(finishPanel(story));

    if (state.settings.showZh) translateMissingSentences(story, text);

    // Player bar
    var zhToggle = el('button', {
      type: 'button',
      class: 'toggle',
      'aria-pressed': String(state.settings.showZh),
      text: '中文'
    });
    zhToggle.addEventListener('click', function () {
      state.settings.showZh = !state.settings.showZh;
      saveSettings();
      zhToggle.setAttribute('aria-pressed', String(state.settings.showZh));
      text.classList.toggle('show-zh', state.settings.showZh);
      if (state.settings.showZh) translateMissingSentences(story, text);
    });

    var bar = el('div', { class: 'player', role: 'region', 'aria-label': '播放控制' });
    if (speech.supported) {
      var playBtn = el('button', { type: 'button', class: 'play', id: 'play-btn' });
      playBtn.addEventListener('click', function () {
        if (player.playing) pausePlayback();
        else playFrom(player.index >= story.sentences.length ? 0 : player.index, false);
      });
      var stopBtn = el('button', { type: 'button', class: 'icon-btn', 'aria-label': '停止', text: '⏹' });
      stopBtn.addEventListener('click', stopPlayback);

      var rate = el('select', { 'aria-label': '朗讀速度' });
      [0.6, 0.75, 0.9, 1, 1.2].forEach(function (r) {
        rate.appendChild(el('option', { value: String(r), text: r + 'x', selected: r === Number(state.settings.rate) }));
      });
      rate.addEventListener('change', function () {
        state.settings.rate = Number(rate.value);
        saveSettings();
        if (player.playing) playFrom(player.index, false);
      });

      bar.appendChild(playBtn);
      bar.appendChild(stopBtn);
      bar.appendChild(el('span', { class: 'progress', id: 'progress' }));
      bar.appendChild(zhToggle);
      bar.appendChild(rate);
    } else {
      bar.appendChild(el('span', { class: 'progress', text: '此瀏覽器不支援語音朗讀' }));
      bar.appendChild(zhToggle);
    }
    app.appendChild(bar);
    updatePlayerUI();
  }

  function renderNewStory() {
    setActiveTab('stories');
    app.innerHTML = '';
    app.appendChild(el('a', { class: 'back-link', href: '#/' }, ['← 所有故事']));
    app.appendChild(el('h1', { text: '新增我的故事' }));
    app.appendChild(el('p', { class: 'subtitle', text: '貼上任何英文文章（課文、新聞、歌詞…），就能用同樣的方式朗讀與查單字。' }));

    var title = el('input', { type: 'text', maxlength: '80', placeholder: '例如：My Summer Vacation', required: true });
    var body = el('textarea', { placeholder: 'Paste your English text here...', required: true, lang: 'en' });
    var form = el('form', { class: 'form' }, [
      el('label', {}, ['標題', title]),
      el('label', {}, ['英文內容', body]),
      el('div', { class: 'actions' }, [
        el('a', { class: 'btn', href: '#/' }, ['取消']),
        el('button', { type: 'submit', class: 'btn primary' }, ['儲存並開始閱讀'])
      ])
    ]);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var sentences = Text.splitSentences(body.value);
      if (!title.value.trim() || !sentences.length) {
        toast('請輸入標題和英文內容');
        return;
      }
      if (!/[A-Za-z]/.test(body.value)) {
        toast('內容裡沒有英文單字喔');
        return;
      }
      var story = {
        id: 'custom-' + Date.now().toString(36),
        title: title.value.trim(),
        titleZh: '',
        level: '自訂',
        emoji: '📝',
        sentences: sentences.map(function (s) { return { en: s, zh: '' }; })
      };
      state.custom.unshift(story);
      save(KEYS.custom, state.custom);
      location.hash = '#/story/' + encodeURIComponent(story.id);
    });
    app.appendChild(form);
    title.focus();
  }

  function renderWords() {
    setActiveTab('words');
    app.innerHTML = '';
    app.appendChild(el('h1', { text: '⭐ 我的單字本' }));

    if (!state.words.length) {
      app.appendChild(el('div', { class: 'empty' }, [
        el('p', { text: '還沒有收藏任何單字。' }),
        el('p', { text: '在故事裡點一下單字，再按「加入單字本」就會出現在這裡。' }),
        el('a', { class: 'btn primary', href: '#/' }, ['去讀故事'])
      ]));
      return;
    }

    app.appendChild(el('p', { class: 'subtitle', text: '共 ' + state.words.length + ' 個單字' }));
    app.appendChild(el('div', { class: 'toolbar' }, [
      el('a', { class: 'btn primary', href: '#/practice' }, ['🃏 閃卡練習'])
    ]));

    var list = el('ul', { class: 'word-list' });
    state.words.forEach(function (w) {
      var item = el('li', { class: 'word-item' }, [
        speech.supported ? el('button', {
          type: 'button',
          class: 'icon-btn',
          'aria-label': '朗讀 ' + w.word,
          text: '🔊',
          onclick: function () { speech.cancel(); speech.speak(w.word, { rate: 0.85 }); }
        }) : null,
        el('div', { class: 'info' }, [
          el('div', {}, [
            el('span', { class: 'en', lang: 'en', text: w.word }),
            w.pos ? el('span', { class: 'pos', text: w.pos }) : null
          ]),
          el('div', { class: 'zh', text: w.zh })
        ]),
        el('button', {
          type: 'button',
          class: 'icon-btn',
          'aria-label': '移除 ' + w.word,
          text: '🗑',
          onclick: function () {
            removeWord(w.key);
            toast('已移除「' + w.word + '」');
            renderWords();
          }
        })
      ]);
      list.appendChild(item);
    });
    app.appendChild(list);
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function renderPractice() {
    setActiveTab('words');
    if (!state.words.length) { location.hash = '#/words'; return; }
    var deck = shuffle(state.words);
    var pos = 0;
    var known = 0;
    var revealed = false;

    function draw() {
      app.innerHTML = '';
      app.appendChild(el('a', { class: 'back-link', href: '#/words' }, ['← 單字本']));

      if (pos >= deck.length) {
        app.appendChild(el('h1', { text: '練習完成 🎉' }));
        app.appendChild(el('p', { class: 'subtitle', text: '記得 ' + known + ' / ' + deck.length + ' 個單字' }));
        app.appendChild(el('div', { class: 'toolbar' }, [
          el('button', {
            type: 'button',
            class: 'btn primary',
            onclick: function () { deck = shuffle(state.words); pos = 0; known = 0; revealed = false; draw(); }
          }, ['再練一次']),
          el('a', { class: 'btn', href: '#/words' }, ['回單字本'])
        ]));
        return;
      }

      var w = deck[pos];
      app.appendChild(el('h1', { text: '閃卡練習' }));
      app.appendChild(el('p', { class: 'subtitle', text: (pos + 1) + ' / ' + deck.length }));

      var card = el('div', { class: 'flashcard', role: 'button', tabindex: '0', 'aria-label': '翻開卡片' }, [
        el('div', {}, [
          el('div', { class: 'en', lang: 'en', text: w.word }),
          revealed ? el('div', { class: 'zh', text: w.zh }) : el('div', { class: 'tap', text: '點一下看中文' }),
          revealed && w.pos ? el('span', { class: 'badge', text: posLabel(w.pos) }) : null
        ])
      ]);
      function flip() {
        revealed = !revealed;
        draw();
      }
      card.addEventListener('click', flip);
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
      });
      app.appendChild(card);

      function next(remembered) {
        if (remembered) known++;
        pos++;
        revealed = false;
        draw();
      }
      app.appendChild(el('div', { class: 'fc-actions' }, [
        el('button', { type: 'button', class: 'btn', onclick: function () { next(false); } }, ['😅 還不熟']),
        el('button', { type: 'button', class: 'btn primary', onclick: function () { next(true); } }, ['😀 記得'])
      ]));
      if (!revealed) {
        speech.cancel();
        speech.speak(w.word, { rate: 0.85 });
      }
    }
    draw();
  }

  function renderNotFound() {
    app.innerHTML = '';
    app.appendChild(el('div', { class: 'empty' }, [
      el('p', { text: '找不到這個頁面。' }),
      el('a', { class: 'btn primary', href: '#/' }, ['回首頁'])
    ]));
  }

  /* ---------------- router ---------------- */
  function route() {
    stopPlayback();
    player.story = null;
    closeSheet();
    var hash = location.hash.replace(/^#/, '') || '/';
    var m;
    if (hash === '/' || hash === '') renderHome();
    else if ((m = hash.match(/^\/story\/(.+)$/))) renderStory(decodeURIComponent(m[1]));
    else if (hash === '/new') renderNewStory();
    else if (hash === '/words') renderWords();
    else if (hash === '/practice') renderPractice();
    else renderNotFound();
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', route);
  window.addEventListener('pagehide', function () { speech.cancel(); });
  updateWordCount();
  route();
})();
