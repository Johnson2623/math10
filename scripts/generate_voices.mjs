#!/usr/bin/env node
/**
 * Batch-generate studio-grade Taiwanese Mandarin Senior High School Tutor
 * ("高中家教／學測解題老師語氣") MP3 voice clips using Google Gemini 3.8 Flash TTS
 * with single voice Aoede (zh-TW) and -16 LUFS loudness normalization via ffmpeg.
 *
 * Usage:
 *   GEMINI_TTS_API_KEY="your-key" FORCE_REGEN=1 node scripts/generate_voices.mjs
 *
 * Optional env vars:
 *   GEMINI_TTS_MODEL  (default: gemini-3.8-flash-tts)
 *   FORCE_REGEN=1     (overwrite existing MP3 files)
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(__dirname, 'voice_manifest.json');
const AUDIO_DIR = path.join(ROOT, 'audio');

const API_KEY = process.env.GEMINI_TTS_API_KEY || process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error('Error: Missing GEMINI_TTS_API_KEY or GEMINI_API_KEY environment variable.');
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
const MODEL = process.env.GEMINI_TTS_MODEL || manifest.persona.model || 'gemini-3.8-flash-tts';
// Preserve Aoede single voice per configuration
const VOICE = manifest.persona.defaultVoice || 'Aoede';
const STYLE = manifest.persona.style;
const LANG = manifest.persona.languageCode || 'zh-TW';
const TARGET_LUFS = Number(manifest.persona.loudnessTargetLufs) || -16;
const FORCE = process.env.FORCE_REGEN === '1';

fs.mkdirSync(AUDIO_DIR, { recursive: true });

function addWavHeaderIfRawPcm(buf, sampleRate = 24000, channels = 1, bitDepth = 16) {
  if (buf.length >= 4 && buf.subarray(0, 4).toString('ascii') === 'RIFF') {
    return buf;
  }
  const byteRate = (sampleRate * channels * bitDepth) / 8;
  const blockAlign = (channels * bitDepth) / 8;
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + buf.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitDepth, 34);
  header.write('data', 36);
  header.writeUInt32LE(buf.length, 40);
  return Buffer.concat([header, buf]);
}

function normalizeAndConvertWavToMp3(wavBuf, outMp3Path) {
  const tmpWav = `${outMp3Path}.tmp.wav`;
  fs.writeFileSync(tmpWav, wavBuf);
  try {
    // Apply EBU R128 loudness normalization (-16 LUFS, -1.5 dBTP) for consistent voice clarity
    execFileSync('ffmpeg', [
      '-y',
      '-loglevel',
      'error',
      '-i',
      tmpWav,
      '-af',
      `loudnorm=I=${TARGET_LUFS}:TP=-1.5:LRA=11`,
      '-codec:a',
      'libmp3lame',
      '-b:a',
      '96k',
      '-ac',
      '1',
      outMp3Path,
    ]);
  } finally {
    if (fs.existsSync(tmpWav)) fs.unlinkSync(tmpWav);
  }
}

async function synthesizeWithInteractions(modelName, clip, voiceId) {
  const endpoint = 'https://generativelanguage.googleapis.com/v1beta/interactions';
  const body = {
    model: modelName,
    input: [
      {
        type: 'user_input',
        content: [
          {
            type: 'text',
            text: clip.text,
            annotations: [
              {
                type: 'speech_metadata',
                style: STYLE,
              },
            ],
          },
        ],
      },
    ],
    response_format: { type: 'audio', mime_type: 'audio/wav' },
    generation_config: {
      speech_config: {
        language_code: LANG,
        speakers: [{ speaker: 'Tutor', voice: voiceId }],
      },
    },
  };

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': API_KEY,
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Interactions (${modelName}) HTTP ${res.status}: ${errText.slice(0, 220)}`);
  }
  const data = await res.json();
  const outputs = data?.outputs || data?.steps || [];
  for (const item of outputs) {
    if (item?.type === 'audio' && item?.data) {
      return { buf: Buffer.from(item.data, 'base64'), mime: (item.mime_type || 'audio/wav').toLowerCase() };
    }
    for (const c of item?.content || []) {
      if (c?.type === 'audio' && c?.data) {
        return { buf: Buffer.from(c.data, 'base64'), mime: (c.mime_type || 'audio/wav').toLowerCase() };
      }
    }
  }
  throw new Error('No audio output returned from Interactions API');
}

async function synthesizeWithGenerateContent(modelName, clip, voiceId) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent`;
  const body = {
    contents: [
      {
        parts: [
          {
            text: clip.text,
            speechMetadata: { style: STYLE },
          },
        ],
      },
    ],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        languageCode: LANG,
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: voiceId },
        },
      },
    },
  };

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': API_KEY,
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`generateContent (${modelName}) HTTP ${res.status}: ${errText.slice(0, 220)}`);
  }
  const data = await res.json();
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const audioPart = parts.find((p) => p.inlineData && p.inlineData.data);
  if (!audioPart) {
    throw new Error(`No inlineData audio returned for clip ${clip.id}`);
  }
  return {
    buf: Buffer.from(audioPart.inlineData.data, 'base64'),
    mime: (audioPart.inlineData.mimeType || 'audio/wav').toLowerCase(),
  };
}

async function synthesizeClip(clip, voiceId) {
  try {
    return await synthesizeWithInteractions(MODEL, clip, voiceId);
  } catch (err1) {
    console.warn(`\n  [info] Interactions primary failed (${err1.message}), trying generateContent...`);
    try {
      return await synthesizeWithGenerateContent(MODEL, clip, voiceId);
    } catch (err2) {
      const liteModel = 'gemini-3.8-flash-lite-tts';
      console.warn(`  [info] Falling back to ${liteModel} (${err2.message})`);
      return await synthesizeWithGenerateContent(liteModel, clip, voiceId);
    }
  }
}

async function main() {
  console.log(
    `Synthesizing ${manifest.clips.length} Senior High clips | model=${MODEL} | voice=${VOICE} (single) | lang=${LANG} | loudnorm=${TARGET_LUFS} LUFS`
  );

  const catalog = {
    generatedAt: new Date().toISOString(),
    stage: manifest.persona.stage || 'senior-high',
    model: MODEL,
    persona: manifest.persona.description,
    voice: VOICE,
    languageCode: LANG,
    loudnessTargetLufs: TARGET_LUFS,
    clips: {},
  };

  for (let i = 0; i < manifest.clips.length; i += 1) {
    const clip = manifest.clips[i];
    const mp3Path = path.join(AUDIO_DIR, `${clip.id}.mp3`);
    const wavPath = path.join(AUDIO_DIR, `${clip.id}.wav`);

    if (!FORCE && fs.existsSync(mp3Path) && fs.statSync(mp3Path).size > 1000) {
      console.log(`[${i + 1}/${manifest.clips.length}] Skipping existing ${clip.id}.mp3`);
      catalog.clips[clip.id] = `audio/${clip.id}.mp3`;
      continue;
    }

    process.stdout.write(`[${i + 1}/${manifest.clips.length}] Generating ${clip.id} (${clip.title})... `);
    const { buf, mime } = await synthesizeClip(clip, VOICE);

    const wavBuf = mime.includes('mpeg') || mime.includes('mp3') ? buf : addWavHeaderIfRawPcm(buf);
    try {
      normalizeAndConvertWavToMp3(wavBuf, mp3Path);
      const sz = fs.statSync(mp3Path).size;
      catalog.clips[clip.id] = `audio/${clip.id}.mp3`;
      console.log(`OK (${(sz / 1024).toFixed(1)} KB mp3, loudnorm ${TARGET_LUFS} LUFS)`);
    } catch (_) {
      const extPath = mime.includes('mpeg') || mime.includes('mp3') ? mp3Path : wavPath;
      fs.writeFileSync(extPath, wavBuf);
      catalog.clips[clip.id] = `audio/${path.basename(extPath)}`;
      console.log(`OK (${(wavBuf.length / 1024).toFixed(1)} KB raw without ffmpeg)`);
    }
  }

  fs.writeFileSync(path.join(AUDIO_DIR, 'voices.json'), JSON.stringify(catalog, null, 2), 'utf8');
  console.log('\nAll Senior High Gemini 3.8 Flash TTS (Aoede) clips saved to audio/ and indexed in audio/voices.json!');
}

main().catch((err) => {
  console.error('\nFailed:', err.message);
  process.exit(1);
});
