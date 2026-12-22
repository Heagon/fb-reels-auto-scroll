(() => {
  if (window.__fbReelsAutoScrollV2Initialized) {
    return;
  }
  window.__fbReelsAutoScrollV2Initialized = true;

  const STORAGE_KEY = "autoScrollEnabled";
  const TICK_MS = 250;
  const ADVANCE_COOLDOWN_MS = 2500;
  const FALLBACK_DELAY_MS = 700;

  const NEXT_SELECTORS = [
    '[aria-label="Thẻ tiếp theo"]',
    '[aria-label="Next Card"]',
    '[aria-label="Video tiếp theo"]',
    '[aria-label="Next video"]',
    '[aria-label="Thước phim tiếp theo"]',
    '[aria-label="Next reel"]',
    '[aria-label="Next Reel"]',
    '[aria-label="Reel tiếp theo"]',
  ];

  let enabled = true;
  let lastAdvanceAt = 0;

  const lastTimeMap = new WeakMap();
  const boundVideos = new WeakSet();
  let pipHandoffTimer = null;
  let bridgeVideo = null;
  let bridgeCanvas = null;
  let bridgeCtx = null;

  function isBridgeVideo(v) {
    return Boolean(v && v.dataset && v.dataset.fbAutoscrollBridge === "1");
  }

  function drawBridgeFrame() {
    if (!bridgeCtx || !bridgeCanvas) {
      return;
    }
    bridgeCtx.fillStyle = "#0f0f0f";
    bridgeCtx.fillRect(0, 0, bridgeCanvas.width, bridgeCanvas.height);
  }

  function getBridgeVideo() {
    if (bridgeVideo && bridgeVideo.isConnected) {
      return bridgeVideo;
    }

    bridgeCanvas = document.createElement("canvas");
    bridgeCanvas.width = 360;
    bridgeCanvas.height = 640;
    bridgeCtx = bridgeCanvas.getContext("2d");
    drawBridgeFrame();

    bridgeVideo = document.createElement("video");
    bridgeVideo.dataset.fbAutoscrollBridge = "1";
    bridgeVideo.muted = true;
    bridgeVideo.playsInline = true;
    Object.assign(bridgeVideo.style, {
      position: "fixed",
      bottom: "0",
      right: "0",
      width: "1px",
      height: "1px",
      opacity: "0.001",
      pointerEvents: "none",
      zIndex: "-1",
    });

    if (typeof bridgeCanvas.captureStream === "function") {
      bridgeVideo.srcObject = bridgeCanvas.captureStream(1);
    }

    const host = document.documentElement || document.body;
    if (host) {
      host.appendChild(bridgeVideo);
    }
    return bridgeVideo;
  }

  async function holdPiPWithBridge() {
    const bridge = getBridgeVideo();
    drawBridgeFrame();
    await bridge.play();

    let waited = 0;
    while (bridge.readyState < 2 && waited < 500) {
      await new Promise((resolve) => setTimeout(resolve, 25));
      waited += 25;
      drawBridgeFrame();
    }

    if (typeof bridge.requestPictureInPicture === "function") {
      await bridge.requestPictureInPicture();
    }
  }

  function isReelsPage() {
    return /\/reel(s)?(\/|$|\?)/i.test(window.location.pathname);
  }

  function isUserTyping() {
    const active = document.activeElement;
    if (!active) {
      return false;
    }
    const tag = active.tagName;
    return (
      tag === "INPUT" ||
      tag === "TEXTAREA" ||
      active.isContentEditable === true
    );
  }

  function isElementVisible(el) {
    if (!el) {
      return false;
    }
    const style = window.getComputedStyle(el);
    if (
      style.display === "none" ||
      style.visibility === "hidden" ||
      style.opacity === "0"
    ) {
      return false;
    }
    if (el.offsetParent === null && style.position !== "fixed") {
      return false;
    }
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  function getActiveVideo() {
    const pipVideo = document.pictureInPictureElement;
    if (
      pipVideo instanceof HTMLVideoElement &&
      !isBridgeVideo(pipVideo) &&
      !pipVideo.paused &&
      pipVideo.readyState >= 2
    ) {
      return pipVideo;
    }

    const videos = document.querySelectorAll("video");
    let bestPlaying = null;
    let bestPlayingArea = 0;
    let bestAny = null;
    let bestAnyArea = 0;

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    for (const video of videos) {
      if (isBridgeVideo(video)) {
        continue;
      }

      const rect = video.getBoundingClientRect();
      if (rect.width < 100 || rect.height < 100) {
        continue;
      }

      const interW = Math.max(
        0,
        Math.min(rect.right, vw) - Math.max(rect.left, 0)
      );
      const interH = Math.max(
        0,
        Math.min(rect.bottom, vh) - Math.max(rect.top, 0)
      );
      const area = interW * interH;
      if (area <= 0) {
        continue;
      }

      if (!video.paused && video.readyState >= 2) {
        if (area > bestPlayingArea) {
          bestPlayingArea = area;
          bestPlaying = video;
        }
      } else if (area > bestAnyArea) {
        bestAnyArea = area;
        bestAny = video;
      }
    }

    if (bestPlaying) {
      return bestPlaying;
    }

    for (const video of videos) {
      if (isBridgeVideo(video)) {
        continue;
      }
      if (
        !video.paused &&
        video.readyState >= 2 &&
        Number.isFinite(video.duration) &&
        video.duration > 1.5
      ) {
        return video;
      }
    }

    if (
      pipVideo instanceof HTMLVideoElement &&
      !isBridgeVideo(pipVideo) &&
      pipVideo.ended
    ) {
      return pipVideo;
    }

    return bestAny;
  }

  function isButtonEnabled(el) {
    return Boolean(
      el && !el.disabled && el.getAttribute("aria-disabled") !== "true"
    );
  }

  function findNextButton() {
    for (const selector of NEXT_SELECTORS) {
      const candidates = document.querySelectorAll(selector);
      for (const el of candidates) {
        if (isElementVisible(el) && isButtonEnabled(el)) {
          return el;
        }
      }
    }

    if (document.hidden) {
      for (const selector of NEXT_SELECTORS) {
        const candidates = document.querySelectorAll(selector);
        for (const el of candidates) {
          if (!isButtonEnabled(el)) {
            continue;
          }
          const style = window.getComputedStyle(el);
          if (style.display !== "none" && style.visibility !== "hidden") {
            return el;
          }
        }
      }
    }

    return null;
  }

  function dispatchArrowDown() {
    const target = document.activeElement || document.body || document;

    const eventInit = {
      key: "ArrowDown",
      code: "ArrowDown",
      keyCode: 40,
      which: 40,
      bubbles: true,
      cancelable: true,
    };

    target.dispatchEvent(new KeyboardEvent("keydown", eventInit));
    target.dispatchEvent(new KeyboardEvent("keyup", eventInit));
  }

  function schedulePiPHandoff(prevVideo, prevSrc) {
    if (pipHandoffTimer) {
      clearTimeout(pipHandoffTimer);
      pipHandoffTimer = null;
    }

    let attempts = 0;
    const maxAttempts = 34;

    async function tryHandoff() {
      pipHandoffTimer = null;
      if (!enabled || !isReelsPage() || !document.pictureInPictureElement) {
        if (bridgeVideo) {
          bridgeVideo.pause();
        }
        return;
      }

      const videos = document.querySelectorAll("video");
      for (const candidate of videos) {
        if (isBridgeVideo(candidate)) {
          continue;
        }
        const isNextCandidate =
          candidate !== prevVideo ||
          Boolean(prevSrc && candidate.currentSrc && candidate.currentSrc !== prevSrc);

        if (isNextCandidate && !candidate.paused && candidate.readyState >= 2) {
          if (typeof candidate.requestPictureInPicture === "function") {
            try {
              await candidate.requestPictureInPicture();
              if (bridgeVideo && document.pictureInPictureElement !== bridgeVideo) {
                bridgeVideo.pause();
              }
              return;
            } catch (_err) {
              // Retry until the new video is ready or PiP is closed.
            }
          }
        }
      }

      attempts += 1;
      if (attempts < maxAttempts && document.pictureInPictureElement) {
        pipHandoffTimer = setTimeout(tryHandoff, 150);
      } else if (bridgeVideo && document.pictureInPictureElement !== bridgeVideo) {
        bridgeVideo.pause();
      }
    }

    pipHandoffTimer = setTimeout(tryHandoff, 150);
  }

  async function goToNextReel(activeVideo) {
    const prevUrl = window.location.href;
    const prevSrc = activeVideo ? activeVideo.currentSrc : "";
    const wasInPiP = Boolean(
      activeVideo && document.pictureInPictureElement === activeVideo
    );

    if (wasInPiP) {
      try {
        await holdPiPWithBridge();
      } catch (_err) {
        // Ignore PiP bridge errors so auto-scroll still advances.
      }
    }

    const nextBtn = findNextButton();
    if (nextBtn) {
      nextBtn.click();
    } else {
      dispatchArrowDown();
    }

    if (wasInPiP) {
      schedulePiPHandoff(activeVideo, prevSrc);
    }

    setTimeout(() => {
      if (!enabled || !isReelsPage()) {
        return;
      }
      const currentActive = getActiveVideo();
      const stillSameUrl = window.location.href === prevUrl;
      const stillSameVideo =
        activeVideo &&
        activeVideo.isConnected &&
        currentActive === activeVideo &&
        currentActive.currentSrc === prevSrc;

      if (stillSameUrl && stillSameVideo) {
        activeVideo.dispatchEvent(
          new WheelEvent("wheel", {
            deltaY: 450,
            bubbles: true,
            cancelable: true,
          })
        );
      }
    }, FALLBACK_DELAY_MS);
  }

  function canAutoAdvance() {
    if (!enabled || !isReelsPage()) {
      return false;
    }
    if (Date.now() - lastAdvanceAt < ADVANCE_COOLDOWN_MS) {
      return false;
    }
    if (!document.hidden && isUserTyping()) {
      return false;
    }
    return true;
  }

  function triggerAdvance(video) {
    if (!canAutoAdvance()) {
      return;
    }
    lastAdvanceAt = Date.now();
    goToNextReel(video);
  }

  function checkVideoProgress(video) {
    if (!video || video !== getActiveVideo()) {
      return;
    }

    const duration = video.duration;
    const currentTime = video.currentTime;
    const prevTime = lastTimeMap.get(video);

    if (canAutoAdvance() && Number.isFinite(duration) && duration > 1.5) {
      if (video.ended) {
        lastTimeMap.set(video, currentTime);
        triggerAdvance(video);
        return;
      }

      if (prevTime !== undefined && !video.paused) {
        const nearEnd =
          duration - currentTime <= 0.45 &&
          prevTime > 0 &&
          currentTime >= prevTime;
        const justLooped =
          prevTime > duration * 0.75 && currentTime < 0.8;

        if (nearEnd || justLooped) {
          lastTimeMap.set(video, currentTime);
          triggerAdvance(video);
          return;
        }
      }
    }

    lastTimeMap.set(video, currentTime);
  }

  function bindVideoListeners(video) {
    if (!video || isBridgeVideo(video) || boundVideos.has(video)) {
      return;
    }
    boundVideos.add(video);

    video.addEventListener("ended", () => {
      if (!isBridgeVideo(video) && video === getActiveVideo()) {
        triggerAdvance(video);
      }
    });

    video.addEventListener("timeupdate", () => {
      checkVideoProgress(video);
    });
  }

  function bindAllVideos() {
    const videos = document.querySelectorAll("video");
    for (const video of videos) {
      bindVideoListeners(video);
    }
  }

  function tick() {
    if (!isReelsPage()) {
      return;
    }

    bindAllVideos();

    const video = getActiveVideo();
    if (!video) {
      return;
    }

    checkVideoProgress(video);
  }

  if (chrome?.storage?.local) {
    chrome.storage.local.get({ [STORAGE_KEY]: true }, (result) => {
      enabled = result[STORAGE_KEY] !== false;
    });

    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName === "local" && changes[STORAGE_KEY]) {
        enabled = changes[STORAGE_KEY].newValue !== false;
      }
    });
  }

  if (document.documentElement) {
    const observer = new MutationObserver(() => {
      if (isReelsPage()) {
        bindAllVideos();
      }
    });
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
    });
  }

  setInterval(tick, TICK_MS);
})();
