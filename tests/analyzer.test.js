import test from 'node:test';
import assert from 'node:assert/strict';
import { SlopAnalyzer } from '../js/analyzer.js';
import { SAMPLE_TEXTS } from '../js/samples.js';

const analyzer = new SlopAnalyzer();

test('empty input returns clean default score', () => {
  const res = analyzer.analyze('');
  assert.equal(res.score.total, 100);
  assert.equal(res.stats.wordCount, 0);
  assert.equal(res.violations.length, 0);
});

test('flags corporate AI slop sample lower than authentic human sample', () => {
  const slop = analyzer.analyze(SAMPLE_TEXTS.corporate_slop.text);
  const human = analyzer.analyze(SAMPLE_TEXTS.authentic_human.text);
  assert.ok(slop.score.total < human.score.total, `Expected slop (${slop.score.total}) < human (${human.score.total})`);
  assert.ok(slop.violations.length > 0);
});

test('detects em dashes and en dashes as punctuation violations', () => {
  const res = analyzer.analyze('This sentence uses an em dash \u2014 and an en dash \u2013 inside prose for testing purposes.');
  assert.equal(res.punctuation.emDashCount, 1);
  assert.equal(res.punctuation.enDashCount, 1);
  assert.ok(res.violations.some(v => v.type === 'punctuation'));
});

test('detects 17-23 word consecutive cadence trap run', () => {
  const s = 'one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen.';
  const res = analyzer.analyze(`${s} ${s} ${s}`);
  assert.equal(res.cadence.traps.length, 1);
  assert.equal(res.cadence.traps[0].length, 3);
});

test('detects Bahasa Indonesia AI slop phrases', () => {
  const res = analyzer.analyze(SAMPLE_TEXTS.indonesian_slop.text);
  assert.ok(res.violations.some(v => v.category.includes('Indonesian') || v.category.includes('Bahasa Indonesia')));
});
