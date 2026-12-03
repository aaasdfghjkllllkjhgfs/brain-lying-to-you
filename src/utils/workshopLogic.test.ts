import assert from 'node:assert/strict';
import test from 'node:test';
import {
  clampVolume,
  DEFAULT_LOFI_VOLUME,
  formatVolumePercent,
  LOFI_CHORD_PROGRESSION,
  volumeToGain,
} from './lofiLogic.ts';
import {
  clampSlideIndex,
  formatScriptWithTrainerNames,
  formatTimer,
  generateMismatchedStroopDeck,
  getStationIndexForSlide,
  shouldAutoHideMemoryBoard,
} from './workshopLogic.ts';

test('generateMismatchedStroopDeck never matches word text with ink color label', () => {
  for (let i = 0; i < 20; i++) {
    const deck = generateMismatchedStroopDeck();
    assert.equal(deck.length, 6);
    for (const card of deck) {
      assert.notEqual(card.word, card.inkLabel);
    }
  }
});

test('formatTimer formats mm:ss cleanly', () => {
  assert.equal(formatTimer(60), '01:00');
  assert.equal(formatTimer(20), '00:20');
  assert.equal(formatTimer(0), '00:00');
  assert.equal(formatTimer(-5), '00:00');
});

test('shouldAutoHideMemoryBoard triggers only when running reaches 0', () => {
  assert.equal(shouldAutoHideMemoryBoard(0, true), true);
  assert.equal(shouldAutoHideMemoryBoard(1, true), false);
  assert.equal(shouldAutoHideMemoryBoard(0, false), false);
});

test('formatScriptWithTrainerNames replaces trainer placeholders cleanly', () => {
  const names = ['أحمد', 'سارة', '', 'منى', 'كريم', 'هنا'];
  assert.equal(
    formatScriptWithTrainerNames('شكرًا يا [المدرب 1]، الدور على [المدرب 3] و[المدرب 6].', names),
    'شكرًا يا أحمد، الدور على المدرب 3 وهنا.'
  );
});

test('clampSlideIndex and getStationIndexForSlide behave within bounds for 6 trainers across 16 slides', () => {
  assert.equal(clampSlideIndex(-1, 16), 0);
  assert.equal(clampSlideIndex(99, 16), 15);
  assert.equal(clampSlideIndex(6, 16), 6);
  assert.equal(getStationIndexForSlide(0), 0);
  assert.equal(getStationIndexForSlide(1), 0);
  assert.equal(getStationIndexForSlide(2), 0);
  assert.equal(getStationIndexForSlide(3), 0);
  assert.equal(getStationIndexForSlide(4), 0);
  assert.equal(getStationIndexForSlide(5), 1);
  assert.equal(getStationIndexForSlide(6), 1);
  assert.equal(getStationIndexForSlide(7), 2);
  assert.equal(getStationIndexForSlide(8), 2);
  assert.equal(getStationIndexForSlide(9), 2);
  assert.equal(getStationIndexForSlide(10), 3);
  assert.equal(getStationIndexForSlide(11), 3);
  assert.equal(getStationIndexForSlide(12), 4);
  assert.equal(getStationIndexForSlide(13), 4);
  assert.equal(getStationIndexForSlide(14), 5);
  assert.equal(getStationIndexForSlide(15), 5);
});

test('lofi volume helpers clamp, scale perceptually, and format percentages cleanly', () => {
  assert.equal(clampVolume(-0.4), 0);
  assert.equal(clampVolume(1.8), 1);
  assert.equal(clampVolume(Number.NaN), DEFAULT_LOFI_VOLUME);
  assert.equal(clampVolume(0.45), 0.45);

  assert.equal(volumeToGain(0.8, true), 0);
  assert.equal(volumeToGain(0, false), 0);
  assert.equal(volumeToGain(1, false), 0.65);
  assert.ok(volumeToGain(0.5, false) < volumeToGain(1, false));

  assert.equal(formatVolumePercent(0.35, false), '35%');
  assert.equal(formatVolumePercent(0.35, true), '0%');
  assert.equal(LOFI_CHORD_PROGRESSION.length, 4);
});
