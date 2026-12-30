(() => {
  'use strict';

  // Playback always requires a user gesture, even after scrolling back.
  const videos = Array.from(document.querySelectorAll('video'));

  for (const video of videos) {
    const player = document.createElement('div');
    player.className = 'player';
    video.before(player);
    player.append(video);

    const play = document.createElement('button');
    play.type = 'button';
    play.className = 'play-cover';
    play.setAttribute('aria-label', 'Play ' + video.getAttribute('aria-label'));
    player.append(play);
    play.addEventListener('click', () => {
      video.play().catch(() => { play.hidden = false; });
    });
    video.addEventListener('play', () => {
      if (document.activeElement === play) video.focus({preventScroll: true});
      play.hidden = true;
    });
    video.addEventListener('pause', () => { play.hidden = false; });
  }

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
