(() => {
  const montage = document.querySelector("#montage");
  if (!montage) return;

  const moods = {
    calm: {
      zoom: 1,
      rotation: 0,
      colorShift: 0,
      saturation: 1,
      contrast: 1,
      brightness: 1,
      layerX: 0,
      layerY: 0,
      tileOpacity: 1,
      turbulence: false,
    },
    fracture: {
      zoom: 1.08,
      rotation: 1.5,
      colorShift: 18,
      saturation: 1.35,
      contrast: 1.2,
      brightness: 0.92,
      layerX: -10,
      layerY: 6,
      tileOpacity: 0.78,
      turbulence: true,
    },
    void: {
      zoom: 1.22,
      rotation: -2,
      colorShift: -24,
      saturation: 0.45,
      contrast: 0.78,
      brightness: 0.58,
      layerX: 18,
      layerY: -12,
      tileOpacity: 0.15,
      turbulence: false,
    },
  };

  const sequence = [
    { name: "Grunnbilde", duration: 3500, zoom: 1, rotation: 0, skew: 0, colorShift: 0, saturation: 1, contrast: 1, brightness: 1, layerX: 0, layerY: 0, tileOpacity: 1, scatterX: 0, scatterY: 0, turbulence: false },
    { name: "Speilflate", duration: 4200, zoom: 1.04, rotation: 180, skew: 0, colorShift: 0, saturation: 0.92, contrast: 1.05, brightness: 1, layerX: 0, layerY: 0, tileOpacity: 1, scatterX: 0, scatterY: 0, turbulence: false },
    { name: "Zoomlag", duration: 4200, zoom: 1.42, rotation: 2, skew: 0, colorShift: 8, saturation: 1.2, contrast: 1.12, brightness: 0.92, layerX: -24, layerY: 8, tileOpacity: 0.92, scatterX: 5, scatterY: 2, turbulence: false },
    { name: "Fargefelt", duration: 4200, zoom: 1.16, rotation: -8, skew: 4, colorShift: 72, saturation: 1.55, contrast: 1.28, brightness: 1.08, layerX: 18, layerY: -12, tileOpacity: 0.88, scatterX: 10, scatterY: 6, turbulence: true },
    { name: "Skjært trykk", duration: 4200, zoom: 1.08, rotation: 12, skew: -9, colorShift: -32, saturation: 0.7, contrast: 1.45, brightness: 0.78, layerX: -16, layerY: 18, tileOpacity: 0.72, scatterX: 18, scatterY: -8, turbulence: true },
    { name: "Brudd", duration: 4200, zoom: 1.28, rotation: -3, skew: 12, colorShift: 28, saturation: 1.38, contrast: 1.22, brightness: 0.9, layerX: 32, layerY: -5, tileOpacity: 0.64, scatterX: 34, scatterY: 14, turbulence: true },
    { name: "Tomrom", duration: 4200, zoom: 1.5, rotation: 6, skew: -3, colorShift: -48, saturation: 0.25, contrast: 0.66, brightness: 0.42, layerX: -28, layerY: 20, tileOpacity: 0.12, scatterX: 52, scatterY: -18, turbulence: false },
    { name: "Ny ordning", duration: 4500, zoom: 0.94, rotation: -360, skew: 0, colorShift: 12, saturation: 1.08, contrast: 1.02, brightness: 0.96, layerX: 0, layerY: 0, tileOpacity: 1, scatterX: 0, scatterY: 0, turbulence: false }
  ];

  let state = { ...moods.calm, mood: "calm" };
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const extensions = ["jpg", "jpeg", "png", "webp"];
  let sequenceIndex = 0;
  let sequencePlaying = !reducedMotion.matches;
  let transitionStart = performance.now();
  let transitionDuration = sequence[0].duration;
  let previousFrame = { ...sequence[sequence.length - 1], mood: "sequence" };
  let currentFrame = { ...sequence[0], mood: "sequence" };
  const sequenceToggle = document.querySelector("#sequence-toggle");
  const sequenceName = document.querySelector("#sequence-name");
  const sequenceCount = document.querySelector("#sequence-count");
  const sequenceBar = document.querySelector("#sequence-bar");
  const sequenceValues = document.querySelector("#sequence-values");

  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 6; col++) {
      const tile = document.createElement("div");
      const image = document.createElement("img");
      let extensionIndex = 0;

      tile.className = "tile";
      image.alt = "picture_1, speilvendt repetisjon";
      image.style.setProperty("--flip-x", col % 2 ? "-1" : "1");
      image.style.setProperty("--flip-y", row % 2 ? "-1" : "1");
      image.onerror = () => {
        extensionIndex++;
        if (extensionIndex < extensions.length) {
          image.src = `Image/picture_1.${extensions[extensionIndex]}`;
        }
      };
      image.src = `Image/picture_1.${extensions[extensionIndex]}`;
      tile.appendChild(image);
      montage.appendChild(tile);
    }
  }

  function setState(nextState) {
    state = { ...state, ...nextState };

    montage.dataset.mood = state.mood;
    montage.dataset.turbulence = String(state.turbulence);
    montage.style.setProperty("--zoom", state.zoom);
    montage.style.setProperty(
      "--rotation",
      `${reducedMotion.matches ? 0 : state.rotation}deg`,
    );
    montage.style.setProperty("--color-shift", `${state.colorShift}deg`);
    montage.style.setProperty("--saturation", state.saturation);
    montage.style.setProperty("--contrast", state.contrast);
    montage.style.setProperty("--brightness", state.brightness);
    montage.style.setProperty(
      "--layer-x",
      `${reducedMotion.matches ? 0 : state.layerX}px`,
    );
    montage.style.setProperty(
      "--layer-y",
      `${reducedMotion.matches ? 0 : state.layerY}px`,
    );
    montage.style.setProperty("--tile-opacity", state.tileOpacity);
    montage.style.setProperty(
      "--skew",
      `${reducedMotion.matches ? 0 : state.skew || 0}deg`,
    );
    montage.style.setProperty(
      "--scatter-x",
      `${reducedMotion.matches ? 0 : state.scatterX || 0}px`,
    );
    montage.style.setProperty(
      "--scatter-y",
      `${reducedMotion.matches ? 0 : state.scatterY || 0}px`,
    );
    montage.style.setProperty(
      "--turbulence-x",
      state.turbulence ? "12px" : "0px",
    );
    montage.style.setProperty(
      "--turbulence-y",
      state.turbulence ? "-7px" : "0px",
    );

    document.querySelectorAll("[data-mood]").forEach((control) => {
      if (
        control.classList.contains("controls") ||
        control.tagName !== "BUTTON"
      )
        return;
      control.setAttribute(
        "aria-pressed",
        String(control.dataset.mood === state.mood),
      );
    });
  }

  document.querySelectorAll(".controls button[data-mood]").forEach((button) => {
    button.addEventListener("click", () => {
      sequencePlaying = false;
      sequenceToggle.textContent = "Spill";
      sequenceToggle.setAttribute("aria-label", "Spill sekvens");
      const mood = button.dataset.mood;
      setState({ ...moods[mood], mood });
    });
  });

  function easeInOut(value) {
    return value < 0.5
      ? 4 * value * value * value
      : 1 - Math.pow(-2 * value + 2, 3) / 2;
  }

  function interpolate(from, to, progress) {
    const eased = easeInOut(progress);
    const numericKeys = [
      "zoom",
      "rotation",
      "skew",
      "colorShift",
      "saturation",
      "contrast",
      "brightness",
      "layerX",
      "layerY",
      "tileOpacity",
      "scatterX",
      "scatterY",
    ];
    const result = { mood: "sequence" };

    numericKeys.forEach((key) => {
      result[key] = (from[key] ?? 0) + ((to[key] ?? 0) - (from[key] ?? 0)) * eased;
    });
    result.turbulence =
      progress < 0.5 ? Boolean(from.turbulence) : Boolean(to.turbulence);
    return result;
  }

  function goToFrame(index) {
    sequenceIndex = (index + sequence.length) % sequence.length;
    const nextFrame = sequence[sequenceIndex];
    previousFrame = { ...state, mood: "sequence" };
    currentFrame = { ...nextFrame, mood: "sequence" };
    transitionStart = performance.now();
    transitionDuration = reducedMotion.matches ? 1 : nextFrame.duration;
    setState(currentFrame);

    sequenceName.textContent = nextFrame.name;
    sequenceCount.textContent =
      `${String(sequenceIndex + 1).padStart(2, "0")} / ${String(sequence.length).padStart(2, "0")}`;
  }

  function updateSequence(now) {
    if (sequencePlaying) {
      const progress = Math.min(
        1,
        (now - transitionStart) / transitionDuration,
      );
      setState(interpolate(previousFrame, currentFrame, progress));
      sequenceBar.style.transform = `scaleX(${progress})`;

      if (progress >= 1) goToFrame(sequenceIndex + 1);
    }

    const values = [
      `zoom ${state.zoom.toFixed(2)}`,
      `rot ${state.rotation.toFixed(1)}deg`,
      `skew ${state.skew?.toFixed(1) || "0.0"}deg`,
      `hue ${state.colorShift.toFixed(1)}deg`,
      `sat ${state.saturation.toFixed(2)}`,
    ];
    sequenceValues.textContent = values.join("  /  ");

    window.requestAnimationFrame(updateSequence);
  }

  sequenceToggle?.addEventListener("click", () => {
    sequencePlaying = !sequencePlaying;
    sequenceToggle.textContent = sequencePlaying ? "Pause" : "Spill";
    sequenceToggle.setAttribute(
      "aria-label",
      sequencePlaying ? "Pause sekvens" : "Spill sekvens",
    );
    if (sequencePlaying) goToFrame(sequenceIndex);
  });

  document.querySelector("#sequence-prev")?.addEventListener("click", () => {
    sequencePlaying = false;
    sequenceToggle.textContent = "Spill";
    goToFrame(sequenceIndex - 1);
  });

  document.querySelector("#sequence-next")?.addEventListener("click", () => {
    sequencePlaying = false;
    sequenceToggle.textContent = "Spill";
    goToFrame(sequenceIndex + 1);
  });

  window.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    sequencePlaying = false;
    sequenceToggle.textContent = "Spill";
    sequenceToggle.setAttribute("aria-label", "Spill sekvens");

    const names = Object.keys(moods);
    const currentIndex = names.indexOf(state.mood);
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (currentIndex + direction + names.length) % names.length;
    const mood = names[nextIndex];
    setState({ ...moods[mood], mood });
  });

  goToFrame(0);
  if (!reducedMotion.matches) {
    sequencePlaying = true;
  } else {
    sequencePlaying = false;
  }
  window.requestAnimationFrame(updateSequence);
})();
