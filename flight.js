(() => {
  const dialog = document.querySelector(".flight");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const mission = dialog.querySelector(".mission");
  const screen = dialog.querySelector(".flight-screen");
  const surface = dialog.querySelector(".flight-surface");
  const sound = dialog.querySelector("[data-flight-audio]");
  const audioToggle = dialog.querySelector("[data-audio-toggle]");
  const overlayToggle = dialog.querySelector("[data-hud-toggle]");
  const typingFields = [...screen.querySelectorAll("[data-typing-pending]")];
  const hudClock = screen.querySelector("time");
  const prompt = screen.querySelector(".flight-prompt");
  const keySound = new Audio("media/type.mp3");
  keySound.preload = "auto";
  keySound.volume = .45;
  const videos = Object.fromEntries([...dialog.querySelectorAll("[data-video]")]
    .map((video) => [video.dataset.video, video]));
  const clocks = [...dialog.querySelectorAll("[data-clock]")];
  const jordanTime = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Amman",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  let phase = "control";
  let sequence = 0;
  let sceneTimer;
  let clockTimer;
  let typingTimer;
  let typingAudio;
  let typingGain;
  let typingSample;
  let clockLabel;
  let orbitSourceController;
  let orbitObjectUrl;
  let unbindScene = () => {};

  function updateClocks() {
    const now = new Date();
    clockLabel = jordanTime.format(now);
    for (const clock of clocks) {
      clock.dateTime = now.toISOString();
      if (!clock.hasAttribute("data-typing")) clock.textContent = clockLabel;
    }
  }

  function syncTypingAudio() {
    const silent = sound.muted || dialog.hasAttribute("data-clean");
    keySound.muted = silent;
    if (typingGain) typingGain.gain.value = silent ? 0 : .45;
  }

  function enableTypingAudio() {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context || location.protocol === "file:") return;
    if (!typingAudio) {
      try {
        const player = new Context();
        typingAudio = player;
        typingGain = player.createGain();
        typingGain.connect(player.destination);
        syncTypingAudio();
        fetch(keySound.src)
          .then((response) => response.ok ? response.arrayBuffer() : Promise.reject())
          .then((bytes) => player.decodeAudioData(bytes))
          .then((sample) => { if (typingAudio === player) typingSample = sample; })
          .catch(() => {});
      } catch {
        return;
      }
    }
    typingAudio.resume().catch(() => {});
  }

  function playKeySound() {
    if (keySound.muted) return;
    const rate = .92 + Math.random() * .18;
    if (typingSample && typingAudio?.state === "running") {
      const key = typingAudio.createBufferSource();
      key.buffer = typingSample;
      key.playbackRate.value = rate;
      key.connect(typingGain);
      key.addEventListener("ended", () => key.disconnect(), { once: true });
      key.start();
      return;
    }
    keySound.playbackRate = rate;
    keySound.currentTime = 0;
    keySound.play().catch(() => {});
  }

  function typeAnnotations() {
    const lines = typingFields.values();
    function nextLine() {
      const { value: field, done } = lines.next();
      if (done) return;
      const touchPrompt = field === prompt && matchMedia("(max-width: 35rem)").matches;
      const label = touchPrompt ? "Tap anywhere to enter" : field.textContent;
      const characters = Array.from(label);
      const reserve = document.createElement("span");
      reserve.className = "flight-typing-reserve";
      reserve.textContent = label;
      const visible = document.createElement("span");
      visible.className = "flight-typing-text";
      visible.setAttribute("aria-hidden", "true");
      field.setAttribute("data-typing", "");
      field.removeAttribute("data-typing-pending");
      field.replaceChildren(reserve, visible);
      let index = 0;
      function nextCharacter() {
        if (index === characters.length) {
          field.replaceChildren(field === hudClock ? clockLabel : label);
          field.removeAttribute("data-typing");
          typingTimer = setTimeout(nextLine, field === hudClock ? 320 : 95);
          return;
        }
        visible.textContent += characters[index++];
        playKeySound();
        typingTimer = setTimeout(nextCharacter, 50 + Math.random() * 50);
      }
      nextCharacter();
    }
    typingTimer = setTimeout(nextLine, 150);
  }

  function stopTyping() {
    clearTimeout(typingTimer);
    keySound.pause();
    if (typingAudio) {
      typingAudio.close().catch(() => {});
      typingAudio = undefined;
      typingGain = undefined;
      typingSample = undefined;
    }
  }

  const canvas = dialog.querySelector(".flight-stars");
  const context = canvas.getContext("2d");
  const stars = Array.from({ length: 1250 }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: .27 + Math.random() ** 5 * .96,
    alpha: .13 + Math.random() ** 3 * .68,
  }));

  function drawStars() {
    if (!context || phase !== "control" || !dialog.open) return;
    const { width, height } = dialog.getBoundingClientRect();
    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    for (const star of stars) {
      context.fillStyle = `rgba(197,206,224,${star.alpha})`;
      context.beginPath();
      context.arc(star.x * width, star.y * height, star.size, 0, Math.PI * 2);
      context.fill();
    }
  }

  function clearScene() {
    clearTimeout(sceneTimer);
    unbindScene();
    unbindScene = () => {};
  }

  function selectVideo(selected) {
    for (const video of Object.values(videos)) {
      video.removeAttribute("data-idle-blend");
      video.toggleAttribute("data-playing", video === selected);
      if (video !== selected) video.pause();
    }
  }

  function loadSeekableOrbit() {
    if (location.protocol === "file:") return;
    orbitSourceController = new AbortController();
    const { signal } = orbitSourceController;
    // A complete local copy can seek even when the host ignores byte-range requests.
    fetch(videos.orbit.src, { signal, priority: "low" })
      .then((response) => response.ok ? response.blob() : null)
      .then((clip) => {
        if (clip && !signal.aborted) orbitObjectUrl = URL.createObjectURL(clip);
      })
      .catch(() => {});
  }

  function showAnnotations() {
    if (phase !== "pan") return;
    phase = "idle";
    dialog.dataset.phase = phase;
    typeAnnotations();
  }

  function continueOrbit(first) {
    // The opening blend ends at 5.2 seconds in this clip.
    const annotationTime = 5.3;
    const cuts = [[75.6, 12.1], [77.4, 17.2], [77.7, 44.9]];
    const fadeMs = 1200;
    const layers = [first, videos["orbit-buffer"]];
    let [active, standby] = layers;
    let cutIndex = 0;
    let switching = false;
    let disposed = false;
    let settleTimer;
    let retryTimer;
    screen.style.setProperty("--idle-fade-duration", `${fadeMs}ms`);

    function advance() {
      if (disposed || switching || retryTimer || !Number.isFinite(active.duration)) return;
      if (phase === "pan" && active.currentTime >= annotationTime) showAnnotations();
      const [outPoint, inPoint] = cuts[cutIndex];
      if (active.currentTime < outPoint - 6 && !active.ended) return;
      if (orbitObjectUrl && standby.src !== orbitObjectUrl) standby.src = orbitObjectUrl;
      if (standby.preload === "none") standby.preload = "auto";
      if (active.currentTime < outPoint && !active.ended) return;

      switching = true;
      const outgoing = active;
      const incoming = standby;
      incoming.currentTime = inPoint;
      incoming.play().then(() => {
        if (disposed) {
          incoming.pause();
          return;
        }
        incoming.setAttribute("data-idle-blend", "");
        incoming.setAttribute("data-playing", "");
        settleTimer = setTimeout(() => {
          outgoing.removeAttribute("data-playing");
          outgoing.pause();
          incoming.removeAttribute("data-idle-blend");
          [active, standby] = [incoming, outgoing];
          cutIndex = (cutIndex + 1) % cuts.length;
          switching = false;
        }, fadeMs + 50);
      }, () => {
        switching = false;
        if (!disposed) {
          retryTimer = setTimeout(() => {
            retryTimer = undefined;
            advance();
          }, 750);
        }
      });
    }

    for (const video of layers) {
      video.addEventListener("timeupdate", advance);
      video.addEventListener("ended", advance);
    }
    return () => {
      disposed = true;
      clearTimeout(settleTimer);
      clearTimeout(retryTimer);
      for (const video of layers) {
        video.removeEventListener("timeupdate", advance);
        video.removeEventListener("ended", advance);
      }
    };
  }

  function finish() {
    if (!dialog.open) return;
    sequence++;
    clearScene();
    stopTyping();
    clearInterval(clockTimer);
    window.removeEventListener("resize", drawStars);
    sound.pause();
    selectVideo(null);
    orbitSourceController?.abort();
    if (orbitObjectUrl) URL.revokeObjectURL(orbitObjectUrl);
    document.body.dataset.entered = "";
    dialog.close();
    document.querySelector("#hero").focus({ preventScroll: true });
  }

  function playPhase(next) {
    if (motion.matches) {
      finish();
      return;
    }
    clearScene();
    phase = next;
    dialog.dataset.phase = phase;
    const isOrbit = next === "pan";
    const ticket = ++sequence;
    const video = isOrbit ? videos.orbit : videos.enter;
    if (!isOrbit) {
      stopTyping();
      video.playbackRate = .88;
    }
    let failed = false;
    const advance = () => {
      if (ticket === sequence) finish();
    };
    const fallback = () => {
      if (ticket !== sequence || failed) return;
      failed = true;
      clearScene();
      selectVideo(null);
      dialog.dataset.fallback = "";
      if (isOrbit) showAnnotations();
      else sceneTimer = setTimeout(advance, 1300);
    };
    if (!isOrbit) video.addEventListener("ended", advance);
    video.addEventListener("error", fallback);
    unbindScene = () => {
      video.removeEventListener("ended", advance);
      video.removeEventListener("error", fallback);
    };
    sceneTimer = setTimeout(isOrbit ? () => {
      // Keep the pending video alive so it can replace the still when ready.
      dialog.dataset.fallback = "";
    } : fallback, 4600);
    video.play().then(() => {
      if (ticket !== sequence || failed) return;
      clearTimeout(sceneTimer);
      delete dialog.dataset.fallback;
      selectVideo(video);
      if (isOrbit) {
        loadSeekableOrbit();
        unbindScene();
        unbindScene = continueOrbit(video);
      } else {
        const maximum = Number.isFinite(video.duration) ? Math.min(18, video.duration / video.playbackRate + 2.5) : 15;
        sceneTimer = setTimeout(advance, maximum * 1000);
      }
    }, fallback);
  }

  function launch() {
    if (motion.matches) {
      finish();
      return;
    }
    mission.hidden = true;
    screen.hidden = false;
    sound.volume = .55;
    enableTypingAudio();
    sound.play().catch(() => {});
    playPhase("pan");
    surface.focus({ preventScroll: true, focusVisible: false });
  }

  function updateIcon(button, name, label) {
    button.querySelector("use").setAttribute("href", `#icon-${name}`);
    button.setAttribute("aria-label", label);
  }

  dialog.querySelector(".mission-launch").addEventListener("click", launch);
  dialog.querySelector(".flight-skip").addEventListener("click", finish);
  surface.addEventListener("click", () => {
    if (phase === "pan" || phase === "idle") playPhase("enter");
  });
  audioToggle.addEventListener("click", () => {
    sound.muted = !sound.muted;
    syncTypingAudio();
    if (!sound.muted) enableTypingAudio();
    if (!sound.muted && sound.paused) sound.play().catch(() => {});
    updateIcon(audioToggle, sound.muted ? "muted" : "audio", sound.muted ? "Unmute intro" : "Mute intro");
  });
  overlayToggle.addEventListener("click", () => {
    const hidden = dialog.toggleAttribute("data-clean");
    syncTypingAudio();
    overlayToggle.setAttribute("aria-pressed", String(hidden));
    updateIcon(overlayToggle, hidden ? "eye" : "eye-off", hidden ? "Show text overlays" : "Hide text overlays");
  });
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    finish();
  });
  motion.addEventListener("change", () => {
    if (motion.matches && phase !== "control") finish();
  });

  if (!location.hash && typeof dialog.showModal === "function") {
    dialog.showModal();
    if (!motion.matches) videos.orbit.preload = "auto";
    updateClocks();
    drawStars();
    clockTimer = setInterval(updateClocks, 1000);
    window.addEventListener("resize", drawStars, { passive: true });
  }
})();
