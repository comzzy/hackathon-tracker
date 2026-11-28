(() => {
  "use strict";

  const DURATION = 32.2;
  const SCENES = [
    { id: "intro", start: 0, end: 2.8, label: "Opening", sfx: "intro" },
    { id: "handoff", start: 2.8, end: 5.2, label: "Ask CyOps", sfx: "select" },
    { id: "operator", start: 5.2, end: 8.1, label: "Meet the operator", sfx: "reveal" },
    { id: "skills", start: 8.1, end: 11.4, label: "Skills", sfx: "pop" },
    { id: "work", start: 11.4, end: 15.6, label: "Work", sfx: "task" },
    { id: "schedule", start: 15.6, end: 19.4, label: "Schedule", sfx: "clack" },
    { id: "integrations", start: 19.4, end: 23.4, label: "Plugins", sfx: "connect" },
    { id: "workspace", start: 23.4, end: 26.4, label: "Workspace", sfx: "open" },
    { id: "approval", start: 26.4, end: 29.4, label: "Approvals", sfx: "approve" },
    { id: "hero", start: 29.4, end: DURATION, label: "CyOps", sfx: "hero" },
  ];

  const stage = document.getElementById("stage");
  const sceneElements = [...document.querySelectorAll(".scene")];
  const timelineItems = [...document.querySelectorAll(".timeline__item")];
  const progressBar = document.getElementById("progressBar");
  const currentTime = document.getElementById("currentTime");
  const sceneStatus = document.getElementById("sceneStatus");
  const playPause = document.getElementById("playPause");
  const soundToggle = document.getElementById("soundToggle");
  const replayButton = document.getElementById("replayButton");
  const toast = document.getElementById("toast");
  const topTime = document.getElementById("topTime");
  const taskPercent = document.querySelector("[data-task-percent]");
  const taskCount = document.querySelector("[data-task-count]");
  const flapGroups = {
    day: [...document.querySelectorAll('[data-flap-group="day"] .flap')],
    time: [...document.querySelectorAll('[data-flap-group="time"] .flap')],
  };

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const query = new URLSearchParams(window.location.search);
  const queryTime = Number(query.get("t"));
  const startsPaused = query.has("t") || query.get("paused") === "1";

  if (query.get("qa") === "1") {
    document.documentElement.classList.add("qa-mode");
  }

  let elapsed = Number.isFinite(queryTime) ? Math.min(Math.max(queryTime, 0), DURATION) : 0;
  let playing = !reducedMotion && !startsPaused;
  let previousFrame = performance.now();
  let activeSceneIndex = -1;
  let lastScheduleStep = -1;
  let toastTimer = 0;

  class SoundEngine {
    constructor() {
      this.context = null;
      this.master = null;
      this.compressor = null;
      this.enabled = false;
      this.step = 0;
      this.nextStepTime = 0;
      this.timer = 0;
      this.noiseBuffer = null;
    }

    async enable() {
      if (!this.context) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) {
          showToast("Audio is not supported in this browser.");
          return false;
        }

        this.context = new AudioContext();
        this.master = this.context.createGain();
        this.master.gain.value = 0.22;
        this.compressor = this.context.createDynamicsCompressor();
        this.compressor.threshold.value = -18;
        this.compressor.knee.value = 18;
        this.compressor.ratio.value = 4;
        this.compressor.attack.value = 0.01;
        this.compressor.release.value = 0.22;
        this.master.connect(this.compressor);
        this.compressor.connect(this.context.destination);
        this.noiseBuffer = this.createNoiseBuffer();
      }

      if (this.context.state === "suspended") {
        await this.context.resume();
      }

      this.enabled = true;
      this.nextStepTime = this.context.currentTime + 0.06;
      this.startScheduler();
      return true;
    }

    disable() {
      this.enabled = false;
      window.clearInterval(this.timer);
      this.timer = 0;
      if (this.master && this.context) {
        const now = this.context.currentTime;
        this.master.gain.cancelScheduledValues(now);
        this.master.gain.setTargetAtTime(0.0001, now, 0.05);
      }
    }

    createNoiseBuffer() {
      const length = Math.floor(this.context.sampleRate * 0.5);
      const buffer = this.context.createBuffer(1, length, this.context.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i += 1) {
        data[i] = Math.random() * 2 - 1;
      }
      return buffer;
    }

    startScheduler() {
      window.clearInterval(this.timer);
      this.timer = window.setInterval(() => this.scheduleMusic(), 25);
    }

    scheduleMusic() {
      if (!this.enabled || !this.context) return;

      const stepDuration = 60 / 94 / 4;
      while (this.nextStepTime < this.context.currentTime + 0.12) {
        this.scheduleStep(this.nextStepTime, this.step);
        this.nextStepTime += stepDuration;
        this.step = (this.step + 1) % 64;
      }
    }

    scheduleStep(time, step) {
      if (step % 4 === 0) this.kick(time);
      if (step % 2 === 1) this.hat(time, step % 4 === 3 ? 0.025 : 0.014);
      if (step % 2 === 0) {
        const bassNotes = [55, 55, 65.41, 49];
        this.tone(bassNotes[(step / 2) % bassNotes.length], time, 0.24, "triangle", 0.045);
      }
      if (step % 8 === 4) this.tone(880, time, 0.08, "sine", 0.018);
      if (step === 0 || step === 32) {
        this.pad([110, 164.81, 220], time, 1.9, 0.013);
      }
    }

    kick(time) {
      const oscillator = this.context.createOscillator();
      const gain = this.context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(128, time);
      oscillator.frequency.exponentialRampToValueAtTime(43, time + 0.13);
      gain.gain.setValueAtTime(0.32, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.18);
      oscillator.connect(gain);
      gain.connect(this.master);
      oscillator.start(time);
      oscillator.stop(time + 0.2);
    }

    hat(time, volume) {
      const source = this.context.createBufferSource();
      const filter = this.context.createBiquadFilter();
      const gain = this.context.createGain();
      source.buffer = this.noiseBuffer;
      filter.type = "highpass";
      filter.frequency.value = 6200;
      gain.gain.setValueAtTime(volume, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.045);
      source.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);
      source.start(time);
      source.stop(time + 0.06);
    }

    tone(frequency, time, duration, type = "sine", volume = 0.05, destination = null) {
      const oscillator = this.context.createOscillator();
      const gain = this.context.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, time);
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.exponentialRampToValueAtTime(volume, time + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
      oscillator.connect(gain);
      gain.connect(destination || this.master);
      oscillator.start(time);
      oscillator.stop(time + duration + 0.03);
      return oscillator;
    }

    pad(frequencies, time, duration, volume) {
      const filter = this.context.createBiquadFilter();
      const gain = this.context.createGain();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(520, time);
      filter.frequency.linearRampToValueAtTime(1100, time + duration * 0.45);
      filter.frequency.linearRampToValueAtTime(520, time + duration);
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(volume, time + 0.35);
      gain.gain.linearRampToValueAtTime(0.0001, time + duration);
      filter.connect(gain);
      gain.connect(this.master);
      frequencies.forEach((frequency, index) => {
        const oscillator = this.context.createOscillator();
        oscillator.type = index === 1 ? "triangle" : "sine";
        oscillator.frequency.value = frequency;
        oscillator.detune.value = index * 2 - 2;
        oscillator.connect(filter);
        oscillator.start(time);
        oscillator.stop(time + duration + 0.05);
      });
    }

    noiseBurst(time, duration, volume, frequency, type = "bandpass") {
      const source = this.context.createBufferSource();
      const filter = this.context.createBiquadFilter();
      const gain = this.context.createGain();
      source.buffer = this.noiseBuffer;
      filter.type = type;
      filter.frequency.setValueAtTime(frequency, time);
      filter.frequency.exponentialRampToValueAtTime(Math.max(180, frequency * 0.28), time + duration);
      gain.gain.setValueAtTime(volume, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
      source.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);
      source.start(time);
      source.stop(time + duration + 0.02);
    }

    playSfx(name) {
      if (!this.enabled || !this.context) return;
      const now = this.context.currentTime + 0.01;

      switch (name) {
        case "intro":
          this.noiseBurst(now, 0.34, 0.07, 1600, "highpass");
          break;
        case "select":
          this.tone(980, now, 0.055, "sine", 0.08);
          this.tone(620, now + 0.035, 0.07, "sine", 0.045);
          break;
        case "reveal":
          this.noiseBurst(now, 0.28, 0.08, 1200);
          this.tone(330, now + 0.08, 0.28, "sine", 0.045);
          this.tone(660, now + 0.13, 0.25, "sine", 0.025);
          break;
        case "pop":
          this.tone(540, now, 0.08, "sine", 0.05);
          this.tone(810, now + 0.07, 0.09, "sine", 0.038);
          this.tone(1080, now + 0.14, 0.1, "sine", 0.028);
          break;
        case "task":
          this.tone(1200, now, 0.035, "square", 0.025);
          this.tone(1600, now + 0.05, 0.03, "sine", 0.018);
          break;
        case "clack":
          this.noiseBurst(now, 0.05, 0.075, 2800, "highpass");
          this.tone(260, now, 0.045, "square", 0.028);
          break;
        case "connect":
          this.tone(440, now, 0.16, "sine", 0.038);
          this.tone(660, now + 0.08, 0.2, "sine", 0.034);
          this.tone(880, now + 0.16, 0.24, "sine", 0.03);
          break;
        case "open":
          this.noiseBurst(now, 0.36, 0.055, 950);
          this.tone(220, now + 0.08, 0.2, "triangle", 0.035);
          break;
        case "approve":
          this.tone(150, now, 0.12, "sine", 0.13);
          this.noiseBurst(now + 0.02, 0.12, 0.09, 1900);
          this.tone(523.25, now + 0.12, 0.26, "sine", 0.045);
          this.tone(659.25, now + 0.15, 0.28, "sine", 0.04);
          this.tone(783.99, now + 0.18, 0.3, "sine", 0.036);
          break;
        case "hero":
          this.pad([130.81, 196, 261.63, 392], now, 1.8, 0.022);
          this.tone(1046.5, now + 0.12, 0.3, "sine", 0.035);
          break;
        default:
          break;
      }
    }
  }

  const sound = new SoundEngine();

  function findSceneIndex(time) {
    const index = SCENES.findIndex((scene) => time >= scene.start && time < scene.end);
    return index === -1 ? SCENES.length - 1 : index;
  }

  function setScene(index, withSound = true) {
    if (index === activeSceneIndex) return;
    const previousIndex = activeSceneIndex;
    activeSceneIndex = index;

    sceneElements.forEach((element, sceneIndex) => {
      const active = sceneIndex === index;
      element.classList.toggle("is-active", active);
      element.setAttribute("aria-hidden", active ? "false" : "true");
    });

    timelineItems.forEach((item, itemIndex) => {
      item.classList.toggle("is-active", itemIndex === index);
    });

    const scene = SCENES[index];
    sceneStatus.textContent = scene.label;

    if (withSound && previousIndex !== -1) {
      sound.playSfx(scene.sfx);
    }

    if (scene.id === "schedule") {
      lastScheduleStep = -1;
    }
  }

  function setPlaying(nextPlaying) {
    playing = nextPlaying;
    playPause.classList.toggle("is-paused", !playing);
    playPause.setAttribute("aria-label", playing ? "Pause presentation" : "Play presentation");
  }

  function seek(time) {
    elapsed = Math.min(Math.max(time, 0), DURATION);
    previousFrame = performance.now();
    const nextIndex = findSceneIndex(elapsed);
    setScene(nextIndex, sound.enabled);
    updateInterface();
  }

  function formatTime(time) {
    const seconds = Math.min(Math.floor(time), 32);
    return `00:${String(seconds).padStart(2, "0")}`;
  }

  function updateInterface() {
    progressBar.style.transform = `scaleX(${Math.min(elapsed / DURATION, 1)})`;
    currentTime.textContent = formatTime(elapsed);
    if (topTime) topTime.textContent = `${formatTime(elapsed)} / 00:32`;

    const workScene = SCENES.find((scene) => scene.id === "work");
    if (taskPercent && elapsed >= workScene.start && elapsed < workScene.end) {
      const local = elapsed - workScene.start;
      const percent = Math.min(68, Math.round(12 + local * 12));
      taskPercent.textContent = `${percent}%`;
    }
  }

  function updateSchedule() {
    const scene = SCENES.find((entry) => entry.id === "schedule");
    if (elapsed < scene.start || elapsed >= scene.end) {
      lastScheduleStep = -1;
      return;
    }

    const local = elapsed - scene.start;
    const step = Math.floor(local / 0.72);
    if (step === lastScheduleStep) return;
    lastScheduleStep = step;

    const days = ["MON", "TUE", "WED", "THU", "FRI"];
    const times = ["08:00", "09:30", "10:15", "11:45", "13:00"];
    const day = days[Math.floor(step / 2) % days.length];
    const time = times[step % times.length];
    updateFlaps(flapGroups.day, day);
    updateFlaps(flapGroups.time, time);

    if (taskCount) {
      const count = Math.min(12, Math.max(0, Math.floor(local * 1.35)));
      taskCount.textContent = String(count).padStart(2, "0");
    }
  }

  function updateFlaps(elements, value) {
    [...value].forEach((character, index) => {
      const element = elements[index];
      if (!element) return;
      element.textContent = character;
      element.classList.remove("is-flipping");
      void element.offsetWidth;
      element.classList.add("is-flipping");
      window.setTimeout(() => element.classList.remove("is-flipping"), 340);
    });
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  function toggleSound() {
    if (sound.enabled) {
      sound.disable();
      soundToggle.setAttribute("aria-pressed", "false");
      soundToggle.querySelector(".sound-button__label").textContent = "Sound off";
      showToast("Sound off");
      return;
    }

    sound.enable().then((enabled) => {
      if (!enabled) return;
      soundToggle.setAttribute("aria-pressed", "true");
      soundToggle.querySelector(".sound-button__label").textContent = "Sound on";
      showToast("Original CyOps score enabled");
      sound.playSfx(activeSceneIndex >= 0 ? SCENES[activeSceneIndex].sfx : "intro");
    });
  }

  function replay() {
    elapsed = 0;
    lastScheduleStep = -1;
    previousFrame = performance.now();
    setScene(0, sound.enabled);
    setPlaying(true);
    showToast("Playing from the top");
  }

  function frame(now) {
    const delta = Math.min((now - previousFrame) / 1000, 0.1);
    previousFrame = now;

    if (playing) {
      elapsed += delta;
      if (elapsed >= DURATION) {
        elapsed = DURATION;
        setPlaying(false);
      }
    }

    const nextIndex = findSceneIndex(elapsed);
    if (nextIndex !== activeSceneIndex) {
      setScene(nextIndex, sound.enabled);
    }

    updateInterface();
    updateSchedule();
    window.requestAnimationFrame(frame);
  }

  playPause.addEventListener("click", () => {
    if (!playing && elapsed >= DURATION) {
      replay();
      return;
    }
    setPlaying(!playing);
  });

  soundToggle.addEventListener("click", toggleSound);
  replayButton.addEventListener("click", replay);

  timelineItems.forEach((item) => {
    item.addEventListener("click", () => {
      seek(Number(item.dataset.seek));
      setPlaying(true);
    });
  });

  window.addEventListener("keydown", (event) => {
    const activeTag = document.activeElement?.tagName;
    if (activeTag === "BUTTON" || activeTag === "A" || activeTag === "INPUT") return;

    if (event.code === "Space") {
      event.preventDefault();
      if (!playing && elapsed >= DURATION) replay();
      else setPlaying(!playing);
    }

    if (event.code === "ArrowRight") {
      event.preventDefault();
      seek(elapsed + 1.5);
    }

    if (event.code === "ArrowLeft") {
      event.preventDefault();
      seek(elapsed - 1.5);
    }

    if (event.key.toLowerCase() === "s") {
      toggleSound();
    }
  });

  document.addEventListener("visibilitychange", () => {
    previousFrame = performance.now();
  });

  if (query.get("debug") === "1") {
    window.setTimeout(() => {
      const skill = document.querySelector(".skill-unit");
      const title = document.querySelector(".scene--skills .scene-title");
      const row = document.querySelector(".skills-row");
      const inspect = (element) => {
        if (!element) return null;
        const style = getComputedStyle(element);
        const rect = element.getBoundingClientRect();
        return {
          className: element.className,
          opacity: style.opacity,
          display: style.display,
          visibility: style.visibility,
          animationName: style.animationName,
          animationDelay: style.animationDelay,
          animationDuration: style.animationDuration,
          animationPlayState: style.animationPlayState,
          transform: style.transform,
          rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
        };
      };
      document.body.dataset.debug = JSON.stringify({ skill: inspect(skill), title: inspect(title), row: inspect(row) });
    }, 250);
  }

  setScene(findSceneIndex(elapsed), false);
  setPlaying(playing);
  updateInterface();
  updateSchedule();
  window.requestAnimationFrame(frame);
})();
