(function (root) {
  function parseVideo(value) {
    try {
      const url = new URL(value);
      if (!['https:', 'http:'].includes(url.protocol)) return null;
      const host = url.hostname.toLowerCase().replace(/^www\./, '');
      let provider, id;
      if (host === 'youtu.be') { provider = 'youtube'; id = url.pathname.split('/')[1]; }
      if (['youtube.com', 'm.youtube.com', 'youtube-nocookie.com'].includes(host)) {
        provider = 'youtube';
        id = url.pathname === '/watch' ? url.searchParams.get('v') : /^\/(shorts|embed|live)\//.test(url.pathname) ? url.pathname.split('/')[2] : '';
      }
      if (['vimeo.com', 'player.vimeo.com'].includes(host)) {
        provider = 'vimeo';
        id = url.pathname.match(/(?:^|\/)(\d+)(?:\/|$)/)?.[1];
      }
      if (provider === 'youtube' && /^[\w-]{11}$/.test(id)) return { provider, id, url: 'https://www.youtube.com/watch?v=' + id };
      if (provider === 'vimeo' && /^\d{1,15}$/.test(id)) return { provider, id, url: 'https://vimeo.com/' + id };
    } catch {}
    return null;
  }
  if (typeof module !== 'undefined') module.exports = { parseVideo };
  else root.parseVideo = parseVideo;
})(globalThis);
