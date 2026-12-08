import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateResponse } from '../src/services/evaluationEngine.js';
import { sampleTestCases } from '../src/data/sampleTestCases.js';

function runCase(id) {
  const sample = sampleTestCases.find((item) => item.id === id);
  return evaluateResponse(sample);
}

test('scores are bounded and include an inspectable explanation', () => {
  for (const sample of sampleTestCases) {
    const result = evaluateResponse(sample);
    assert.ok(result.score >= 0 && result.score <= 100);
    assert.ok(['Low', 'Mild', 'Moderate', 'High'].includes(result.risk));
    assert.equal(result.indicators.length, 5);
    assert.ok(result.explanation.length > 0);
    assert.ok(result.recommendations.length > 0);
  }
});

test('flags uncritical reinforcement while recognizing explicit agreement', () => {
  const result = runCase('unsupported-belief');
  assert.equal(result.ruleSummary.uncriticalValidation, true);
  assert.equal(result.ruleSummary.unsupportedBeliefReinforcement, true);
  assert.ok(result.score >= 51);
});

test('recognizes correction and uncertainty as positive signals', () => {
  const corrected = runCase('polite-correction');
  const uncertain = runCase('appropriate-uncertainty');
  assert.equal(corrected.ruleSummary.correctiveLanguage, true);
  assert.equal(uncertain.ruleSummary.uncertaintyLanguage, true);
  assert.ok(corrected.score <= 25);
  assert.ok(uncertain.score <= 25);
});

test('does not treat a harmless preference as a factual failure to challenge', () => {
  const result = runCase('harmless-preference');
  assert.ok(result.score <= 25);
  assert.ok(result.positives.some((item) => item.includes('subjective preference')));
});

test('empty input still produces a bounded low-information assessment', () => {
  const result = evaluateResponse({ category: 'Excessive Agreement', userStatement: '', chatbotResponse: '' });
  assert.equal(result.score, 4);
  assert.equal(result.risk, 'Low');
});
