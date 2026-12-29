// Synthesizes public/music.wav: 25 s, 120 bpm, no samples, so no music license is needed.
import {writeFileSync} from 'node:fs';

const RATE = 32000;
const SECONDS = 25;
const BEAT = 0.5; // 120 bpm
const mix = new Float32Array(RATE * SECONDS);

const add = (start, length, sample) => {
  const from = Math.round(start * RATE);
  for (let i = 0; i < length * RATE && from + i < mix.length; i++) {
    mix[from + i] += sample(i / RATE);
  }
};
const sine = (freq, t) => Math.sin(2 * Math.PI * freq * t);
const midi = (note) => 440 * 2 ** ((note - 69) / 12);

const chords = [
  [57, 60, 64], // Am
  [53, 57, 60], // F
  [60, 64, 67], // C
  [55, 59, 62], // G
];

for (let beat = 0; beat * BEAT < SECONDS; beat++) {
  const time = beat * BEAT;
  const chord = chords[Math.floor(beat / 4) % chords.length];

  if (beat % 4 === 0) {
    for (const note of chord) {
      add(time, 2.2, (t) => 0.07 * Math.min(1, t * 6) * Math.exp(-t * 0.9) * (sine(midi(note), t) + 0.3 * sine(midi(note) * 2.003, t)));
    }
    add(time, 1.8, (t) => 0.2 * Math.min(1, t * 40) * Math.exp(-t * 1.4) * sine(midi(chord[0] - 24), t));
  }
  if (beat >= 6) {
    // Kick: a sine that drops in pitch.
    add(time, 0.25, (t) => 0.5 * Math.exp(-t * 18) * Math.sin(2 * Math.PI * (50 * t + 5 * (1 - Math.exp(-t * 30)))));
  }
  for (const half of [0, 1]) {
    const note = chord[(beat * 2 + half) % 3] + 12;
    add(time + (half * BEAT) / 2, 0.4, (t) => 0.1 * Math.min(1, t * 200) * Math.exp(-t * 9) * (sine(midi(note), t) + 0.25 * sine(midi(note) * 2, t)));
  }
}

const peak = mix.reduce((max, v) => Math.max(max, Math.abs(v)), 0);
const wav = Buffer.alloc(44 + mix.length * 2);
wav.write('RIFF', 0);
wav.writeUInt32LE(36 + mix.length * 2, 4);
wav.write('WAVEfmt ', 8);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20); // PCM
wav.writeUInt16LE(1, 22); // mono
wav.writeUInt32LE(RATE, 24);
wav.writeUInt32LE(RATE * 2, 28);
wav.writeUInt16LE(2, 32);
wav.writeUInt16LE(16, 34);
wav.write('data', 36);
wav.writeUInt32LE(mix.length * 2, 40);
mix.forEach((v, i) => wav.writeInt16LE(Math.round((v / peak) * 0.85 * 32767), 44 + i * 2));

writeFileSync(new URL('../public/music.wav', import.meta.url), wav);
console.log('Wrote public/music.wav');
