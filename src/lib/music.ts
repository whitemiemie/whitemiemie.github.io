/**
 * 唱片机的曲目：直接读取 asserts/music/ 里的音频文件，按文件名排序。
 *
 * 网站上**不显示歌名**，只显示「第 1 首」「第 2 首」……
 * 仓库和网址都是公开的，所以文件名也请用中性的名字（如 b4.mp3），不要写歌名。
 *
 * 想手动指定顺序、隐藏某首，或者某一首愿意公开名字，可以在同一个文件夹放一个 tracks.json：
 *   [
 *     { "file": "b3.mp3" },
 *     { "file": "b1.mp4", "title": "愿意公开的歌名", "artist": "歌手" },
 *     { "file": "b2.mp3", "hidden": true }
 *   ]
 * 写在 tracks.json 里的按它的顺序排在前面，其余按文件名排在后面。
 */

const files = import.meta.glob<string>(
  '/asserts/music/*.{mp3,m4a,mp4,aac,ogg,oga,opus,wav,flac,webm,MP3,M4A,MP4,WAV}',
  { eager: true, query: '?url', import: 'default' }
);

const metaFiles = import.meta.glob<TrackMeta[]>('/asserts/music/tracks.json', {
  eager: true,
  import: 'default',
});

interface TrackMeta {
  file: string;
  title?: string;
  artist?: string;
  hidden?: boolean;
}

export interface Track {
  src: string;
  /** 只有在 tracks.json 里写了才有；没写就由播放器显示「第 N 首」 */
  title?: string;
  artist?: string;
}

const natural = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

export function getTracks(): Track[] {
  const meta = Object.values(metaFiles)[0] ?? [];
  const byFile = new Map(meta.map((m) => [m.file, m]));
  const entries = Object.entries(files).map(([path, src]) => ({ file: path.split('/').pop()!, src }));

  const listed = meta
    .map((m) => entries.find((e) => e.file === m.file))
    .filter((e): e is { file: string; src: string } => Boolean(e));
  const rest = entries
    .filter((e) => !byFile.has(e.file))
    .sort((a, b) => natural.compare(a.file, b.file));

  return [...listed, ...rest]
    .filter((e) => !byFile.get(e.file)?.hidden)
    .map((e) => {
      const m = byFile.get(e.file);
      return { src: e.src, title: m?.title, artist: m?.artist };
    });
}
