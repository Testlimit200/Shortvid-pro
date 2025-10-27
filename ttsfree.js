import fetch from 'node-fetch';
export default async function handler(req, res) {
  try {
    const { text, voice = 0, lang = 'id-ID' } = req.query || {};
    if (!text) return res.status(400).json({ error: "Parameter 'text' wajib diisi" });
    const ttsUrl = `https://api.ttsfree.com/api/tts?text=${encodeURIComponent(text)}&voice=${voice}&lang=${lang}`;
    const r = await fetch(ttsUrl);
    if (!r.ok) return res.status(502).json({ error: 'Gagal memanggil TTSFree' });
    const arrayBuffer = await r.arrayBuffer();
    res.setHeader('Content-Type', 'audio/mpeg');
    res.status(200).send(Buffer.from(arrayBuffer));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
}