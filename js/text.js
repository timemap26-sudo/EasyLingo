/*
 * Text utilities: tokenizing story text into words, splitting sentences,
 * and looking words up in the dictionary (handles simple inflections such as
 * plurals, -ed, -ing and possessive 's).
 * Works both in the browser (window.EasyLingoText) and in Node (module.exports).
 */
(function (root) {
  'use strict';

  var WORD_RE = /[A-Za-z]+(?:['’][A-Za-z]+)*/g;

  /** Split text into word / non-word tokens, keeping character offsets. */
  function tokenize(text) {
    var tokens = [];
    var last = 0;
    var m;
    WORD_RE.lastIndex = 0;
    while ((m = WORD_RE.exec(text)) !== null) {
      if (m.index > last) {
        tokens.push({ type: 'text', value: text.slice(last, m.index), start: last });
      }
      tokens.push({ type: 'word', value: m[0], start: m.index });
      last = m.index + m[0].length;
    }
    if (last < text.length) {
      tokens.push({ type: 'text', value: text.slice(last), start: last });
    }
    return tokens;
  }

  /** Split a block of free text into sentences. */
  function splitSentences(text) {
    var clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    var parts = clean.match(/[^.!?]+(?:[.!?]+["'”’)]*|$)/g) || [clean];
    return parts.map(function (s) { return s.trim(); }).filter(Boolean);
  }

  function normalize(word) {
    return String(word).toLowerCase().replace(/’/g, "'");
  }

  /** Possible dictionary keys for a word, most likely first. */
  function candidates(word) {
    var w = normalize(word);
    var out = [w];
    function add(c) {
      if (c && c.length > 1 && out.indexOf(c) === -1) out.push(c);
    }

    var b = w;
    if (/'s$/.test(w)) {
      b = w.slice(0, -2);
      add(b);
    } else if (/s'$/.test(w)) {
      b = w.slice(0, -1);
      add(b);
    }

    if (/s$/.test(b) && !/ss$/.test(b)) add(b.slice(0, -1));
    if (/ies$/.test(b)) add(b.slice(0, -3) + 'y');
    if (/es$/.test(b)) add(b.slice(0, -2));
    if (/ied$/.test(b)) add(b.slice(0, -3) + 'y');
    if (/ed$/.test(b)) {
      add(b.slice(0, -1));
      add(b.slice(0, -2));
      if (/([^aeiou])\1ed$/.test(b)) add(b.slice(0, -3));
    }
    if (/ing$/.test(b)) {
      var stem = b.slice(0, -3);
      add(stem);
      add(stem + 'e');
      if (/([^aeiou])\1$/.test(stem)) add(stem.slice(0, -1));
    }
    if (/ily$/.test(b)) add(b.slice(0, -3) + 'y');
    if (/ly$/.test(b)) add(b.slice(0, -2));
    return out;
  }

  /**
   * Look a word up. Returns { word, key, pos, zh } or null.
   * Dictionary values are [pos, zh] pairs.
   */
  function lookup(word, dict) {
    var list = candidates(word);
    for (var i = 0; i < list.length; i++) {
      var key = list[i];
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        return { word: word, key: key, pos: dict[key][0], zh: dict[key][1] };
      }
    }
    return null;
  }

  var api = {
    tokenize: tokenize,
    splitSentences: splitSentences,
    normalize: normalize,
    candidates: candidates,
    lookup: lookup
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.EasyLingoText = api;
})(typeof window !== 'undefined' ? window : globalThis);
