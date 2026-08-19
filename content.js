(function () {
  'use strict';

  // Only ever runs inside the embedded YouTube iframe (see manifest.json matches).
  const INTRO_SKIP_SECONDS = 10;   // seconds of repeated intro to skip on load
  const MIN_RATE = 0.5;
  const MAX_RATE = 4.0;
  const STEP = 0.25;
  const PRESETS = [1, 1.5, 2];

  let video = null;
  let panel = null;
  let speedDisplay = null;
  let introSkipped = false;

  function setRate(rate) {
    if (!video) return;
    const clamped = Math.min(MAX_RATE, Math.max(MIN_RATE, rate));
    video.playbackRate = clamped;
    updateDisplay();
  }

  function updateDisplay() {
    if (!video || !speedDisplay) return;
    speedDisplay.textContent = `${video.playbackRate.toFixed(2).replace(/\.?0+$/, '')}x`;
  }

  function skipIntro() {
    if (introSkipped || !video) return;
    if (video.duration && video.duration > INTRO_SKIP_SECONDS && video.currentTime < INTRO_SKIP_SECONDS) {
      video.currentTime = INTRO_SKIP_SECONDS;
    }
    introSkipped = true;
  }

  function buildPanel() {
    if (document.querySelector('.ds-speed-controller')) return;

    panel = document.createElement('div');
    panel.className = 'ds-speed-controller';

    const decBtn = document.createElement('button');
    decBtn.type = 'button';
    decBtn.textContent = '−';
    decBtn.title = 'Slow down (Shift + <)';
    decBtn.addEventListener('click', () => setRate(video.playbackRate - STEP));

    speedDisplay = document.createElement('span');
    speedDisplay.className = 'ds-speed-display';

    const incBtn = document.createElement('button');
    incBtn.type = 'button';
    incBtn.textContent = '+';
    incBtn.title = 'Speed up (Shift + >)';
    incBtn.addEventListener('click', () => setRate(video.playbackRate + STEP));

    panel.appendChild(decBtn);
    panel.appendChild(speedDisplay);
    panel.appendChild(incBtn);

    PRESETS.forEach((rate) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ds-btn-preset';
      btn.textContent = `${rate}x`;
      btn.addEventListener('click', () => setRate(rate));
      panel.appendChild(btn);
    });

    // The YouTube embed page positions its player container relatively;
    // append to body so the fixed-position CSS anchors to the viewport.
    document.body.appendChild(panel);
  }

  const DEFAULT_RATE = 2.0;

  function attachToVideo(v) {
    video = v;
    buildPanel();
    setRate(DEFAULT_RATE);

    if (video.readyState >= 1) {
      skipIntro();
    } else {
      video.addEventListener('loadedmetadata', skipIntro, { once: true });
    }

    video.addEventListener('ratechange', updateDisplay);

    window.addEventListener('keydown', (e) => {
      if (e.key === '>') {
        setRate(video.playbackRate + STEP);
      } else if (e.key === '<') {
        setRate(video.playbackRate - STEP);
      }
    });
  }

  function init() {
    const existing = document.querySelector('video');
    if (existing) {
      attachToVideo(existing);
      return;
    }
    const observer = new MutationObserver(() => {
      const v = document.querySelector('video');
      if (v) {
        attachToVideo(v);
        observer.disconnect();
      }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();