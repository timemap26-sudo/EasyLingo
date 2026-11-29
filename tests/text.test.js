'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { tokenize, splitSentences, candidates, lookup } = require('../js/text.js');
const DICTIONARY = require('../js/dictionary.js');
const STORIES = require('../js/stories.js');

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
