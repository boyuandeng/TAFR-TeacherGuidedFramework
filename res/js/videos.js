(() => {
  'use strict';

  // Only the native player controls start playback. Returning to a paused
  // experiment never restarts it automatically.
  const videos = Array.from(document.querySelectorAll('video'));

  function pause(video) {
    if (video !== document.pictureInPictureElement && !video.paused) video.pause();
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting && document.fullscreenElement !== target) pause(target);
      }
    });
    videos.forEach(video => observer.observe(video));
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) videos.forEach(pause);
  });
})();
