import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const previews = [
  ['soft-wooden-click.wav', 0.13],
  ['gentle-toggle.wav', 0.24],
  ['panel-open-whoosh.wav', 0.36]
];

test('original audio audition prototypes are valid small mono PCM WAVs outside runtime assets', async () => {
  for (const [filename, expectedSeconds] of previews) {
    const path = new URL('../docs/audio-prototypes/' + filename, import.meta.url);
    const wav = await readFile(path);
    assert.equal(wav.toString('ascii', 0, 4), 'RIFF', filename + ' RIFF');
    assert.equal(wav.toString('ascii', 8, 12), 'WAVE', filename + ' WAVE');
    assert.equal(wav.toString('ascii', 12, 16), 'fmt ', filename + ' fmt chunk');
    assert.equal(wav.readUInt16LE(20), 1, filename + ' PCM encoding');
    assert.equal(wav.readUInt16LE(22), 1, filename + ' mono');
    assert.equal(wav.readUInt32LE(24), 44100, filename + ' sample rate');
    assert.equal(wav.readUInt16LE(34), 16, filename + ' bit depth');
    assert.equal(wav.toString('ascii', 36, 40), 'data', filename + ' data chunk');
    assert.equal(wav.readUInt32LE(40), wav.length - 44, filename + ' data length');
    const seconds = wav.readUInt32LE(40) / (44100 * 2);
    assert.ok(Math.abs(seconds - expectedSeconds) < 1 / 44100, filename + ' duration');
    let peak = 0;
    for (let offset = 44; offset < wav.length; offset += 2) {
      peak = Math.max(peak, Math.abs(wav.readInt16LE(offset)));
    }
    assert.ok(peak > 0 && peak <= 32767, filename + ' non-silent bounded peak');
    assert.ok(!path.pathname.includes('/public/audio/'), filename + ' must remain preview-only');
  }
});
