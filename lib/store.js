import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import content from './content';

// Project photos are whatever is in public/images/projects/. The file name becomes the caption:
// "residential-society--mira-road.jpg" shows "Residential Society" with "Mira Road" under it.
function projectPhotos() {
  const dir = path.join(process.cwd(), 'public', 'images', 'projects');
  let files = [];
  try { files = fs.readdirSync(dir); } catch { return []; }
  const words = (v) => v.replace(/[-_]+/g, ' ').trim().replace(/\b\w/g, (c) => c.toUpperCase());
  return files
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    .sort()
    .map((f) => {
      const [title, location = ''] = f.replace(/\.[^.]+$/, '').replace(/^\d+[-_ ]+/, '').split('--');
      return { title: words(title), location: words(location), image: `/images/projects/${encodeURIComponent(f)}` };
    });
}

export async function getContent() {
  return { ...content, projects: projectPhotos() };
}
