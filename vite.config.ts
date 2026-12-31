import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { getVideoDetails } from 'youtube-caption-extractor';

function youtubeTranscriptPlugin(): Plugin {
  return {
    name: 'youtube-transcript-api',
    configureServer(server) {
      server.middlewares.use('/api/youtube-transcript', async (req, res) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        try {
          const urlObj = new URL(req.url || '', 'http://localhost');
          const videoId = urlObj.searchParams.get('v')?.trim() || '';
          if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
            res.statusCode = 400;
            res.end(JSON.stringify({ ok: false, error: 'ID de vídeo inválido.' }));
            return;
          }

          let details = await getVideoDetails({ videoID: videoId, lang: 'en' }).catch(
            () => null
          );

          if (!details || !details.subtitles || details.subtitles.length === 0) {
            details = await getVideoDetails({ videoID: videoId }).catch(() => null);
          }

          if (!details) {
            res.end(
              JSON.stringify({
                ok: false,
                error: 'Não foi possível obter legendas deste vídeo.',
              })
            );
            return;
          }

          const transcript = (details.subtitles || [])
            .map((s) => s.text.replace(/\s+/g, ' ').trim())
            .filter(
              (line) =>
                line.length > 0 &&
                !/^(transcriber|reviewer|subtitles by):/i.test(line)
            )
            .join(' ')
            .replace(/\s+/g, ' ')
            .trim();

          res.end(
            JSON.stringify({
              ok: Boolean(transcript),
              title: details.title || '',
              language: 'en',
              transcript,
            })
          );
        } catch (err: any) {
          res.statusCode = 500;
          res.end(
            JSON.stringify({
              ok: false,
              error: err?.message || 'Erro ao buscar legendas do YouTube.',
            })
          );
        }
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), youtubeTranscriptPlugin()],
  server: {
    port: 3000,
    host: true,
  },
});
