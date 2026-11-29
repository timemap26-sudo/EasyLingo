'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { tokenize, splitSentences, candidates, lookup } = require('../js/text.js');
const DICTIONARY = require('../js/dictionary.js');
const { STORIES, LEVELS } = require('../js/stories.js');

test('tokenize keeps words, punctuation and offsets', () => {
  const tokens = tokenize('"Can we keep him?" asks Tom\'s brother.');
  const words = tokens.filter((t) => t.type === 'word').map((t) => t.value);
  assert.deepEqual(words, ['Can', 'we', 'keep', 'him', 'asks', "Tom's", 'brother']);
  assert.equal(tokens.map((t) => t.value).join(''), '"Can we keep him?" asks Tom\'s brother.');
  for (const t of tokens) {
    assert.equal('"Can we keep him?" asks Tom\'s brother.'.slice(t.start, t.start + t.value.length), t.value);
  }
});

test('splitSentences splits on sentence punctuation', () => {
  assert.deepEqual(splitSentences('Hello there. How are you?  I am fine!\nBye'), [
    'Hello there.',
    'How are you?',
    'I am fine!',
    'Bye'
  ]);
  assert.deepEqual(splitSentences('   '), []);
});

test('candidates handle common inflections', () => {
  assert.ok(candidates('sandwiches').includes('sandwich'));
  assert.ok(candidates('smiled').includes('smile'));
  assert.ok(candidates('planted').includes('plant'));
  assert.ok(candidates('running').includes('run'));
  assert.ok(candidates('Tom’s').includes('tom'));
});

test('lookup resolves base forms', () => {
  assert.equal(lookup('Looked', DICTIONARY).key, 'look');
  assert.equal(lookup('birds', DICTIONARY).key, 'bird');
  assert.equal(lookup('standing', DICTIONARY).key, 'stand');
  assert.equal(lookup('comes', DICTIONARY).key, 'come');
  assert.equal(lookup('xyzzy', DICTIONARY), null);
});

test('every word in every built-in story has a dictionary entry', () => {
  const missing = [];
  for (const story of STORIES) {
    for (const s of story.sentences) {
      for (const t of tokenize(s.en)) {
        if (t.type === 'word' && !lookup(t.value, DICTIONARY)) missing.push(`${story.id}: ${t.value}`);
      }
    }
  }
  assert.deepEqual(missing, []);
});

test('stories are well formed', () => {
  const ids = new Set();
  for (const story of STORIES) {
    assert.ok(story.id && !ids.has(story.id), `unique id ${story.id}`);
    ids.add(story.id);
    assert.ok(story.title && story.titleZh && story.level);
    assert.ok(story.sentences.length > 0);
    for (const s of story.sentences) assert.ok(s.en && s.zh);
  }
});

test('every story uses a known level and every level has stories', () => {
  const levelIds = LEVELS.map((l) => l.id);
  for (const story of STORIES) assert.ok(levelIds.includes(story.level), `${story.id} level ${story.level}`);
  for (const id of levelIds) assert.ok(STORIES.some((s) => s.level === id), `level ${id} has stories`);
});

test('every story illustration exists and is an SVG', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  for (const story of STORIES) {
    assert.ok(story.image, `${story.id} has an image`);
    assert.ok(story.imageAlt, `${story.id} has alt text`);
    const file = path.join(__dirname, '..', story.image);
    assert.ok(fs.existsSync(file), `${story.image} exists`);
    assert.match(fs.readFileSync(file, 'utf8'), /^<svg[\s>]/);
  }
});
