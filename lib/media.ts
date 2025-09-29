// lib/media.ts (REPLACE)
export function isYouTube(url: string){
  try { const u = new URL(url); return u.hostname.includes('youtube.com') || u.hostname.includes('youtu.be'); } catch { return false; }
  }
  export function youtubeEmbedSrc(url: string){
  const u = new URL(url);
  if (u.hostname.includes('youtu.be')) return `https://www.youtube.com/embed/${u.pathname.slice(1)}`;
  const id = u.searchParams.get('v');
  return id ? `https://www.youtube.com/embed/${id}` : url;
  }
