const screens = {
  home: document.querySelector("#homeScreen"),
  choice: document.querySelector("#choiceScreen"),
  frames: document.querySelector("#frameScreen"),
  camera: document.querySelector("#cameraScreen"),
  editor: document.querySelector("#editorScreen")
};

const frameInfo = {
  stardust: { name: "Stardust", slots: 3, background: "#201d36", accent: "#efcf97", line: "#d9c28f", category: "Galaxy", tagline: "your moment" },
  aurora: { name: "Aurora", slots: 4, background: "#132e37", accent: "#b7d7ca", line: "#98c8bd", category: "Galaxy", tagline: "under the same sky" },
  nebula: { name: "Nebula", slots: 5, background: "#291d38", accent: "#e5c0ef", line: "#c496d2", category: "Galaxy", tagline: "made of starlight" },
  moonlight: { name: "Moonlight", slots: 3, background: "#18213c", accent: "#d6c9ff", line: "#c4b8f5", category: "Galaxy", tagline: "one last dance" },
  milkyway: { name: "Milky Way", slots: 4, background: "#10152d", accent: "#d7c8ff", line: "#9d91d8", category: "Galaxy", tagline: "lost in the stars" },
  cosmicdust: { name: "Cosmic Dust", slots: 3, background: "#251a3a", accent: "#e5b9e9", line: "#bb8bd1", category: "Galaxy", tagline: "dust to stardust" },
  purplehaze: { name: "Purple Haze", slots: 4, background: "#2b1744", accent: "#e7c8ff", line: "#bd8be8", category: "Galaxy", tagline: "a purple kind of night" },
  stargazer: { name: "Stargazer", slots: 5, background: "#101d37", accent: "#b9d9f4", line: "#83b5df", category: "Galaxy", tagline: "wish upon a star" },
  polaroid: { name: "Polaroid Days", slots: 3, background: "#eee7dc", accent: "#554766", line: "#b9a9c4", category: "Aesthetic", tagline: "little things matter" },
  softpink: { name: "Soft Pink", slots: 4, background: "#4a263f", accent: "#ffd6e8", line: "#e8a9c9", category: "Aesthetic", tagline: "pretty little memories" },
  coquette: { name: "Coquette", slots: 3, background: "#49283f", accent: "#ffe0ed", line: "#e8b7cf", category: "Aesthetic", tagline: "made with love" },
  minimal: { name: "Minimal Muse", slots: 4, background: "#25252e", accent: "#f1eee8", line: "#aaa5a0", category: "Aesthetic", tagline: "less, but lovely" },
  besties: { name: "Besties Club", slots: 4, background: "#252b48", accent: "#f5d4a7", line: "#d8b8a1", category: "Friends", tagline: "better together" },
  forever: { name: "Forever Us", slots: 5, background: "#35223c", accent: "#f0c7dd", line: "#d69fbe", category: "Friends", tagline: "you + me + memories" },
  silly: { name: "Silly Hours", slots: 4, background: "#273b43", accent: "#c7f0e4", line: "#91c9b9", category: "Friends", tagline: "no serious faces" },
  scrapbook: { name: "Scrapbook", slots: 3, background: "#493a32", accent: "#f2d9b5", line: "#c7a77d", category: "Friends", tagline: "our little archive" },
  y2k: { name: "Y2K Flash", slots: 4, background: "#28243d", accent: "#d9c8ff", line: "#a99be8", category: "Retro", tagline: "digital daydream" },
  vhs: { name: "VHS Tape", slots: 3, background: "#20252d", accent: "#b9e9df", line: "#84b6ad", category: "Retro", tagline: "rewind this moment" },
  vintage: { name: "Vintage Film", slots: 4, background: "#443329", accent: "#e8c99d", line: "#c49b6e", category: "Retro", tagline: "a little out of time" },
  flash: { name: "Flash Diary", slots: 5, background: "#292632", accent: "#f4e8d8", line: "#c7b8a9", category: "Retro", tagline: "caught on camera" },
  goodbye: { name: "Goodbye 2026", slots: 4, background: "#171b35", accent: "#f0d39c", line: "#c7a96f", category: "End Year", tagline: "thank you, 2026" },
  golden: { name: "Golden Memories", slots: 5, background: "#352719", accent: "#f5d58f", line: "#d3ad65", category: "End Year", tagline: "the year in gold" },
  midnight: { name: "Midnight 2027", slots: 3, background: "#10172d", accent: "#d9dfff", line: "#aab9e8", category: "End Year", tagline: "hello, 2027" },
  fireworks: { name: "Fireworks", slots: 4, background: "#21152d", accent: "#f7c9a0", line: "#d99c83", category: "End Year", tagline: "a bright new beginning" },
  christmas: { name: "Merry Christmas 2026", slots: 1, background: "#17352f", accent: "#f7dfb5", line: "#c85c68", category: "Christmas", tagline: "merry & bright" },
  redvelvet: { name: "Red Velvet", slots: 3, background: "#451d2b", accent: "#ffe0c8", line: "#d49b70", category: "Christmas", tagline: "season of wonder" },
  snowfall: { name: "Snowfall", slots: 5, background: "#1d3048", accent: "#e4f1ff", line: "#a9c9e8", category: "Christmas", tagline: "let it snow" },
  winter: { name: "Winter Magic", slots: 4, background: "#26334c", accent: "#d8e4ff", line: "#a6bde8", category: "Christmas", tagline: "warm wishes, cold nights" }
};

const filters = [
  { name: "Normal", css: "none" },
  { name: "Hitam Putih", css: "grayscale(1)" },
  { name: "Sepia Hangat", css: "sepia(.65) saturate(1.1)" },
  { name: "Thermal Hijau", css: "hue-rotate(82deg) saturate(1.35) contrast(1.1)" },
  { name: "Negatif/X-Ray", css: "invert(1)" },
  { name: "Pixelated Retro", css: "contrast(1.35) saturate(.7)" },
  { name: "Warm Nusantara", css: "sepia(.3) saturate(1.35)" },
  { name: "Soft Glow", css: "brightness(1.16) saturate(.9)" },
  { name: "KD TX 400", css: "grayscale(.55) contrast(1.4) brightness(1.03)" }
];

const stickerButtons = [...document.querySelectorAll("[data-sticker]")];
const frameCategoryButtons = [...document.querySelectorAll("[data-frame-category]")];
const video = document.querySelector("#cameraVideo");
const canvas = document.querySelector("#resultCanvas");
const context = canvas.getContext("2d");
let stream = null;
let recorder = null;
let recordedChunks = [];
let clipUrl = null;
let sessionMode = "direct";
let sessionLimit = 5;
let chosenFrame = "stardust";
let chosenCategory = "All";
let chosenFilter = 0;
let selectedPhotoIndex = 0;
let timerSeconds = 3;
let mirror = true;
let facingMode = "user";
let shots = [];
let stickers = [];
let captureBusy = false;

function showScreen(name) {
  Object.entries(screens).forEach(([key, screen]) => screen.classList.toggle("hidden", key !== name));
  document.querySelector("#topStatus").textContent = name === "camera" ? "CAMERA SESSION IN PROGRESS" : "YOUR YEAR, IN A CONSTELLATION";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function releaseCamera() {
  if (stream) stream.getTracks().forEach(track => track.stop());
  stream = null;
  video.srcObject = null;
}

function discardClip() {
  if (recorder && recorder.state === "recording") recorder.stop();
  recorder = null;
  recordedChunks = [];
  if (clipUrl) URL.revokeObjectURL(clipUrl);
  clipUrl = null;
  document.querySelector("#recordButton").classList.remove("recording");
  document.querySelector("#recordButton").innerHTML = "<span>●</span> Rekam klip";
  document.querySelector("#downloadClipButton").disabled = true;
}

async function startCamera() {
  const message = document.querySelector("#cameraMessage");
  const error = document.querySelector("#cameraError");
  const shutter = document.querySelector("#shutterButton");
  message.classList.remove("hidden");
  message.querySelector("strong").textContent = "Menunggu izin kamera…";
  error.classList.add("hidden");
  shutter.disabled = true;
  releaseCamera();

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showCameraError("Browser ini belum mendukung kamera. Buka aplikasi melalui localhost atau koneksi HTTPS.");
    return;
  }

  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode, width: { ideal: 1280 }, height: { ideal: 720 } },
      audio: false
    });
    video.srcObject = stream;
    video.style.transform = mirror && facingMode === "user" ? "scaleX(-1)" : "none";
    await video.play();
    message.classList.add("hidden");
    shutter.disabled = false;
  } catch (cameraError) {
    const text = cameraError.name === "NotAllowedError"
      ? "Izin kamera belum diberikan. Izinkan kamera di pengaturan browser, lalu coba lagi."
      : cameraError.name === "NotFoundError"
        ? "Kamera tidak ditemukan. Sambungkan kamera atau gunakan perangkat lain."
        : "Kamera tidak dapat dibuka. Pastikan kamera tidak sedang digunakan aplikasi lain.";
    showCameraError(text);
    message.querySelector("strong").textContent = "Kamera belum tersedia";
  }
}

function showCameraError(message) {
  const error = document.querySelector("#cameraError");
  error.textContent = message;
  error.classList.remove("hidden");
}

function renderFilters() {
  const cameraFilters = document.querySelector("#cameraFilters");
  cameraFilters.replaceChildren(...filters.map((filter, index) => {
    const button = document.createElement("button");
    button.className = `filter-choice${chosenFilter === index ? " active" : ""}`;
    button.type = "button";
    button.innerHTML = `<span class="filter-swatch"></span>${filter.name}`;
    button.addEventListener("click", () => selectFilter(index));
    return button;
  }));
  video.style.filter = filters[chosenFilter].css;

  const editorFilters = document.querySelector("#editorFilters");
  editorFilters.replaceChildren(...filters.map((filter, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `editor-filter${chosenFilter === index ? " active" : ""}`;
    button.textContent = filter.name;
    button.addEventListener("click", () => {
      selectFilter(index);
      renderPreview();
    });
    return button;
  }));
}

function selectFilter(index) {
  chosenFilter = index;
  video.style.filter = filters[index].css;
  document.querySelectorAll(".filter-choice").forEach((button, position) => button.classList.toggle("active", position === index));
  document.querySelectorAll(".editor-filter").forEach((button, position) => button.classList.toggle("active", position === index));
}

function renderFrameChoices(container, selected, compact = false) {
  const search = compact ? "" : document.querySelector("#frameSearch")?.value.trim().toLowerCase() || "";
  const category = compact ? "All" : chosenCategory;
  const entries = Object.entries(frameInfo).filter(([key, frame]) =>
    (category === "All" || frame.category === category) &&
    (!search || `${frame.name} ${frame.category} ${frame.tagline}`.toLowerCase().includes(search))
  );
  container.replaceChildren(...entries.map(([key, frame]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.frame = key;
    button.className = `${compact ? "editor-frame" : "frame-choice"}${selected === key ? " active" : ""}`;
    if (compact) {
      button.innerHTML = `<span class="editor-frame-swatch" style="--frame-bg:${frame.background};--frame-accent:${frame.accent}"></span><span>${frame.name}</span>`;
    } else {
      const sample = document.createElement("span");
      sample.className = `frame-preview frame-${key}`;
      sample.style.background = `radial-gradient(ellipse at 50% 35%, ${frame.accent}55, transparent 52%), ${frame.background}`;
      sample.style.color = frame.accent;
      if (key === "christmas") {
        sample.classList.add("frame-christmas");
        sample.innerHTML = `<img src="/assets/frames/merry-christmas-2026.png" alt="Frame Merry Christmas 2026"><span class="frame-christmas-label">MERRY CHRISTMAS<br><b>2026</b></span>`;
      } else {
        sample.innerHTML = `<i>${frame.category === "Christmas" ? "❄" : frame.category === "End Year" ? "✦" : frame.category === "Retro" ? "▣" : "✧"}</i><b>${frame.tagline}</b><small>${frame.slots} PHOTO STRIP</small>`;
      }
      const name = document.createElement("strong");
      name.textContent = frame.name;
      const detail = document.createElement("small");
      detail.textContent = `${frame.category.toUpperCase()} · ${frame.slots} FOTO`;
      button.append(sample, name, detail);
    }
    button.addEventListener("click", () => {
      chosenFrame = key;
      container.querySelectorAll("button").forEach(item => item.classList.toggle("active", item.dataset.frame === key));
      if (compact) {
        document.querySelector("#editorFrameName").textContent = frame.name;
      } else {
        renderFrameDetails(key);
      }
    });
    return button;
  }));
  const empty = container.parentElement.querySelector(".frame-empty");
  if (empty) empty.classList.toggle("hidden", entries.length > 0);
}

function renderFrameDetails(key) {
  const frame = frameInfo[key];
  const preview = document.querySelector("#frameDetailVisual");
  preview.replaceChildren();
  preview.style.setProperty("--frame-bg", frame.background);
  preview.style.setProperty("--frame-accent", frame.accent);
  preview.style.setProperty("--frame-line", frame.line);
  preview.classList.toggle("single-photo", frame.slots === 1);

  const brand = document.createElement("span");
  brand.className = "frame-detail-brand";
  brand.textContent = "STARS PHOTOBOOTH";
  const slots = document.createElement("div");
  slots.className = "frame-detail-slots";
  for (let index = 0; index < frame.slots; index += 1) {
    const slot = document.createElement("span");
    slot.textContent = String(index + 1);
    slots.append(slot);
  }
  const tagline = document.createElement("span");
  tagline.className = "frame-detail-tagline";
  tagline.textContent = frame.tagline;
  preview.append(brand, slots, tagline);
  if (key === "christmas") {
    const overlay = document.createElement("img");
    overlay.src = "/assets/frames/merry-christmas-2026.png";
    overlay.alt = "";
    preview.append(overlay);
  }

  document.querySelector("#frameDetailCategory").textContent = frame.category.toUpperCase();
  document.querySelector("#frameDetailName").textContent = frame.name;
  document.querySelector("#frameDetailDescription").textContent = frame.tagline;
  document.querySelector("#frameDetailMeta").textContent = frame.slots === 1
    ? "Portrait · 1 foto"
    : `Strip portrait · ${frame.slots} slot`;
}

async function beginSession(mode, frame = chosenFrame) {
  discardClip();
  sessionMode = mode;
  chosenFrame = frame;
  sessionLimit = mode === "framed" ? frameInfo[frame].slots : 5;
  shots = [];
  selectedPhotoIndex = 0;
  stickers = [];
  stickerButtons.forEach(button => button.classList.remove("active"));
  chosenFilter = 0;
  document.querySelector("#shotCounter").textContent = `0 / ${sessionLimit}`;
  document.querySelector("#cameraStep").textContent = mode === "framed" ? "01 / FRAME YOUR MOMENT" : "01 / CAPTURE YOUR DIFFERENCE";
  document.querySelector("#cameraHint").textContent = mode === "framed"
    ? `${frameInfo[frame].slots} foto sesuai bingkaimu. Satu pose untuk setiap slot.`
    : "5 pose bebas. Pilih efek favoritmu, lalu mulai sesi.";
  document.querySelector("#captureProgress").innerHTML = `<span>${sessionLimit} FOTO + LIVE CLIPS</span><small>${timerSeconds} detik hitung mundur / pose</small>`;
  document.querySelector("#shotList").replaceChildren(...Array.from({ length: sessionLimit }, (_, index) => {
    const placeholder = document.createElement("div");
    placeholder.className = "shot-placeholder";
    placeholder.innerHTML = `✧<small>POSE 0${index + 1}</small>`;
    return placeholder;
  }));
  document.querySelector("#cameraFilters").replaceChildren();
  renderFilters();
  showScreen("camera");
  await startCamera();
}

function makeCapture() {
  if (!video.videoWidth || !video.videoHeight || captureBusy || shots.length >= sessionLimit) return;
  const captureCanvas = document.createElement("canvas");
  captureCanvas.width = video.videoWidth;
  captureCanvas.height = video.videoHeight;
  const captureContext = captureCanvas.getContext("2d");
  captureContext.filter = filters[chosenFilter].css;
  if (mirror && facingMode === "user") {
    captureContext.translate(captureCanvas.width, 0);
    captureContext.scale(-1, 1);
  }
  captureContext.drawImage(video, 0, 0, captureCanvas.width, captureCanvas.height);
  shots.push({
    data: captureCanvas.toDataURL("image/jpeg", .9),
    filter: chosenFilter,
    adjustment: { zoom: 1, offsetX: 0, offsetY: 0 }
  });
  updateShotList();
  if (shots.length >= sessionLimit) {
    releaseCamera();
    renderEditor();
  }
}

function startCountdown() {
  if (captureBusy || !stream) return;
  captureBusy = true;
  const shutter = document.querySelector("#shutterButton");
  const countdown = document.querySelector("#countdown");
  shutter.disabled = true;
  let number = timerSeconds;
  countdown.textContent = number > 0 ? number : "✦";
  countdown.classList.remove("hidden");

  const finish = () => {
    countdown.classList.add("hidden");
    captureBusy = false;
    makeCapture();
    if (stream) shutter.disabled = false;
  };
  if (number === 0) {
    window.setTimeout(finish, 350);
    return;
  }

  const tick = () => {
    number -= 1;
    if (number > 0) {
      countdown.textContent = number;
      window.setTimeout(tick, 1000);
    } else {
      countdown.textContent = "✦";
      window.setTimeout(finish, 350);
    }
  };
  window.setTimeout(tick, 1000);
}

function updateShotList() {
  document.querySelector("#shotCounter").textContent = `${shots.length} / ${sessionLimit}`;
  document.querySelector("#shotList").replaceChildren(...Array.from({ length: sessionLimit }, (_, index) => {
    if (shots[index]) {
      const image = document.createElement("img");
      image.className = "shot-thumb";
      image.alt = `Pose ${index + 1}`;
      image.src = shots[index].data;
      return image;
    }
    const placeholder = document.createElement("div");
    placeholder.className = "shot-placeholder";
    placeholder.innerHTML = `✧<small>POSE 0${index + 1}</small>`;
    return placeholder;
  }));
}

function loadImage(source) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Foto tidak dapat dimuat."));
    image.src = source;
  });
}

function getPhotoAdjustment(shot) {
  if (!shot.adjustment) shot.adjustment = { zoom: 1, offsetX: 0, offsetY: 0 };
  return shot.adjustment;
}

function drawCoverImage(image, x, y, width, height, adjustment) {
  const scale = Math.max(width / image.width, height / image.height) * adjustment.zoom;
  const drawWidth = image.width * scale;
  const drawHeight = image.height * scale;
  const overflowX = Math.max(0, drawWidth - width) / 2;
  const overflowY = Math.max(0, drawHeight - height) / 2;
  const offsetX = overflowX * adjustment.offsetX / 100;
  const offsetY = overflowY * adjustment.offsetY / 100;
  context.drawImage(
    image,
    x + (width - drawWidth) / 2 + offsetX,
    y + (height - drawHeight) / 2 + offsetY,
    drawWidth,
    drawHeight
  );
}

function drawPhotoStickers(photoSlots, accent) {
  stickers.forEach((sticker, index) => {
    const slot = photoSlots[index % photoSlots.length];
    const cycle = Math.floor(index / photoSlots.length);
    const row = Math.floor(cycle / 2);
    const onRight = cycle % 2 === 0;
    const x = onRight ? slot.x + slot.width - 44 : slot.x + 44;
    const y = Math.min(slot.y + 52 + row * 46, slot.y + slot.height - 18);
    context.save();
    context.textAlign = onRight ? "right" : "left";
    context.font = '38px "Apple Color Emoji", "Segoe UI Emoji", Arial';
    context.fillStyle = accent;
    context.shadowColor = "rgba(0,0,0,.65)";
    context.shadowBlur = 7;
    context.fillText(sticker, x, y);
    context.restore();
  });
}

function updatePhotoAdjustmentControls() {
  const shot = shots[selectedPhotoIndex];
  if (!shot) return;
  const adjustment = getPhotoAdjustment(shot);
  document.querySelector("#selectedPhotoLabel").textContent = `Foto ${selectedPhotoIndex + 1} dari ${shots.length} dipilih`;
  document.querySelector("#photoZoom").value = String(adjustment.zoom);
  document.querySelector("#photoOffsetX").value = String(adjustment.offsetX);
  document.querySelector("#photoOffsetY").value = String(adjustment.offsetY);
  document.querySelector("#photoZoomValue").textContent = `${Math.round(adjustment.zoom * 100)}%`;
  document.querySelector("#photoOffsetXValue").textContent = `${adjustment.offsetX}%`;
  document.querySelector("#photoOffsetYValue").textContent = `${adjustment.offsetY}%`;
  document.querySelectorAll(".photo-strip-item").forEach((button, index) => {
    const selected = index === selectedPhotoIndex;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

function updateSelectedPhotoAdjustment(key, value) {
  const shot = shots[selectedPhotoIndex];
  if (!shot) return;
  getPhotoAdjustment(shot)[key] = Number(value);
  updatePhotoAdjustmentControls();
  renderPreview();
}

async function renderPreview() {
  if (!shots.length) return;
  const frame = frameInfo[chosenFrame];
  if (chosenFrame === "christmas") {
    const width = 720;
    const height = 1080;
    canvas.width = width;
    canvas.height = height;
    const christmasShot = shots[selectedPhotoIndex] || shots[0];
    const image = await loadImage(christmasShot.data);
    context.save();
    context.beginPath();
    context.rect(0, 0, width, height);
    context.clip();
    context.filter = filters[chosenFilter].css;
    drawCoverImage(image, 0, 0, width, height, getPhotoAdjustment(christmasShot));
    context.restore();
    const overlay = await loadImage("/assets/frames/merry-christmas-2026.png");
    context.drawImage(overlay, 0, 0, width, height);
    context.save();
    context.textAlign = "center";
    context.fillStyle = "rgba(255,231,174,.96)";
    context.shadowColor = "rgba(0,0,0,.75)";
    context.shadowBlur = 7;
    context.font = "bold 17px Arial";
    context.fillText("STARS PHOTOBOOTH", width / 2, 73);
    context.restore();
    drawPhotoStickers([{ x: 0, y: 0, width, height }], frame.accent);
    return;
  }
  const width = 720;
  const slotHeight = 440;
  const headerHeight = 166;
  const footerHeight = 116;
  canvas.width = width;
  canvas.height = headerHeight + shots.length * slotHeight + footerHeight;
  context.fillStyle = frame.background;
  context.fillRect(0, 0, canvas.width, canvas.height);
  const glow = context.createRadialGradient(width / 2, 180, 10, width / 2, 180, 490);
  glow.addColorStop(0, `${frame.accent}25`);
  glow.addColorStop(1, `${frame.background}00`);
  context.fillStyle = glow;
  context.fillRect(0, 0, width, canvas.height);
  context.strokeStyle = frame.line;
  context.globalAlpha = .68;
  context.lineWidth = 2;
  context.strokeRect(18, 18, width - 36, canvas.height - 36);
  context.globalAlpha = 1;

  for (let index = 0; index < 38; index += 1) {
    const x = (index * 157 + 43) % width;
    const y = (index * 283 + 51) % canvas.height;
    context.globalAlpha = .35 + (index % 4) * .12;
    context.fillStyle = frame.accent;
    context.beginPath();
    context.arc(x, y, index % 8 === 0 ? 2 : 1, 0, Math.PI * 2);
    context.fill();
  }
  context.globalAlpha = 1;
  if (frame.category === "Christmas") {
    context.save();
    context.fillStyle = frame.accent;
    context.globalAlpha = .82;
    for (let i = 0; i < 28; i += 1) {
      const x = (i * 97 + 29) % width;
      const y = (i * 181 + 17) % canvas.height;
      context.beginPath();
      context.arc(x, y, i % 3 === 0 ? 3 : 1.5, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }
  context.textAlign = "center";
  context.fillStyle = frame.accent;
  context.font = "26px Georgia";
  context.fillText("✦", width / 2, 57);
  context.fillStyle = "#f4eadb";
  context.font = "italic 42px Georgia";
  context.fillText(frame.tagline || `under the ${frame.name.toLowerCase()}`, width / 2, 111);
  context.fillStyle = `${frame.accent}cc`;
  context.font = "12px Arial";
  context.fillText(`${frame.category.toUpperCase()}  ·  STARS PHOTOBOOTH  ·  2026`, width / 2, 142);

  const images = await Promise.all(shots.map(shot => loadImage(shot.data)));
  const photoSlots = [];
  images.forEach((image, index) => {
    const inset = 36;
    const y = headerHeight + index * slotHeight;
    const photoWidth = width - inset * 2;
    const photoHeight = slotHeight - 24;
    photoSlots.push({ x: inset, y, width: photoWidth, height: photoHeight });
    context.fillStyle = "rgba(255,255,255,.09)";
    context.fillRect(inset - 5, y - 5, width - (inset * 2) + 10, slotHeight - 14);
    context.save();
    context.beginPath();
    context.rect(inset, y, width - inset * 2, slotHeight - 24);
    context.clip();
    context.filter = filters[chosenFilter].css;
    drawCoverImage(image, inset, y, photoWidth, photoHeight, getPhotoAdjustment(shots[index]));
    context.restore();
  });
  drawPhotoStickers(photoSlots, frame.accent);
  context.textAlign = "center";
  context.fillStyle = frame.accent;
  context.font = "17px Georgia";
  context.fillText(frame.category === "Christmas" ? "✧  MERRY CHRISTMAS & HAPPY HOLIDAYS  ✧" : frame.category === "End Year" ? "✧  THE END OF A YEAR, THE START OF A STORY  ✧" : "✧  COLLECT MOMENTS, NOT THINGS  ✧", width / 2, canvas.height - 63);
  context.fillStyle = "#d6cede";
  context.font = "12px Arial";
  context.fillText("STARS PHOTOBOOTH  ·  DECEMBER 2026", width / 2, canvas.height - 39);
}

async function renderEditor() {
  releaseCamera();
  renderFrameChoices(document.querySelector("#editorFrames"), chosenFrame, true);
  renderFilters();
  document.querySelector("#photoStrip").replaceChildren(...shots.map((shot, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "photo-strip-item";
    button.setAttribute("aria-label", `Pilih foto ${index + 1}`);
    button.dataset.photoIndex = String(index);
    const image = document.createElement("img");
    image.src = shot.data;
    image.alt = `Foto ${index + 1}`;
    button.append(image);
    button.addEventListener("click", () => {
      selectedPhotoIndex = index;
      updatePhotoAdjustmentControls();
      renderPreview();
    });
    return button;
  }));
  selectedPhotoIndex = Math.min(selectedPhotoIndex, shots.length - 1);
  updatePhotoAdjustmentControls();
  document.querySelector("#downloadClipButton").disabled = !clipUrl;
  document.querySelector("#editorFrameName").textContent = frameInfo[chosenFrame].name;
  showScreen("editor");
  await renderPreview();
}

function downloadCanvas() {
  const link = document.createElement("a");
  link.download = "stars-photobooth-kenangan.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

async function createGif() {
  const button = document.querySelector("#gifButton");
  const error = document.querySelector("#gifError");
  error.classList.add("hidden");
  button.disabled = true;
  button.querySelector("span").textContent = "…";
  try {
    const gifPhotos = await Promise.all(shots.map(async shot => {
      const image = await loadImage(shot.data);
      const resized = document.createElement("canvas");
      const scale = Math.min(1, 320 / Math.max(image.naturalWidth, image.naturalHeight));
      resized.width = Math.round(image.naturalWidth * scale);
      resized.height = Math.round(image.naturalHeight * scale);
      resized.getContext("2d").drawImage(image, 0, 0, resized.width, resized.height);
      return resized.toDataURL("image/jpeg", .68);
    }));
    const response = await fetch("/api/gif", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ photos: gifPhotos })
    });
    if (!response.ok) {
      const result = await response.json();
      throw new Error(result.error || "GIF belum dapat dibuat.");
    }
    const blob = await response.blob();
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "stars-photobooth.gif";
    link.click();
    URL.revokeObjectURL(link.href);
  } catch (errorResult) {
    error.textContent = errorResult.message || "GIF belum dapat dibuat. Coba lagi.";
    error.classList.remove("hidden");
  } finally {
    button.disabled = false;
    button.querySelector("span").textContent = "✦";
  }
}

async function createPhotoQr() {
  const button = document.querySelector("#shareButton");
  const error = document.querySelector("#shareError");
  error.classList.add("hidden");
  button.disabled = true;
  button.querySelector("span").textContent = "…";
  try {
    const response = await fetch("/api/share", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ photo: canvas.toDataURL("image/jpeg", .88) })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "QR belum dapat dibuat.");
    document.querySelector("#shareQr").src = result.qr_data_url;
    const shareLink = document.querySelector("#shareLink");
    shareLink.href = result.download_url;
    document.querySelector("#shareDialog").showModal();
  } catch (errorResult) {
    error.textContent = errorResult.message || "QR belum dapat dibuat. Coba lagi.";
    error.classList.remove("hidden");
  } finally {
    button.disabled = false;
    button.querySelector("span").textContent = "▦";
  }
}

function recordClip() {
  if (!stream) return;
  const button = document.querySelector("#recordButton");
  if (recorder && recorder.state === "recording") {
    recorder.stop();
    return;
  }
  if (!window.MediaRecorder) {
    showCameraError("Browser ini belum mendukung perekaman klip.");
    return;
  }
  recordedChunks = [];
  try {
    const mimeType = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"].find(type => MediaRecorder.isTypeSupported(type));
    const activeRecorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
    recorder = activeRecorder;
    activeRecorder.addEventListener("dataavailable", event => {
      if (event.data.size) recordedChunks.push(event.data);
    });
    activeRecorder.addEventListener("stop", () => {
      if (recorder !== activeRecorder) return;
      if (clipUrl) URL.revokeObjectURL(clipUrl);
      clipUrl = URL.createObjectURL(new Blob(recordedChunks, { type: activeRecorder.mimeType || "video/webm" }));
      button.classList.remove("recording");
      button.innerHTML = "<span>●</span> Rekam klip";
      document.querySelector("#downloadClipButton").disabled = false;
    }, { once: true });
    recorder.start();
    button.classList.add("recording");
    button.innerHTML = "<span>■</span> Hentikan klip";
    window.setTimeout(() => {
      if (activeRecorder.state === "recording") activeRecorder.stop();
    }, 10000);
  } catch (_error) {
    showCameraError("Klip belum bisa direkam di browser ini.");
  }
}

function resetToHome() {
  releaseCamera();
  shots = [];
  stickers = [];
  stickerButtons.forEach(button => button.classList.remove("active"));
  discardClip();
  showScreen("home");
}

document.querySelector("#startButton").addEventListener("click", () => showScreen("choice"));
document.querySelector("#directMode").addEventListener("click", () => beginSession("direct"));
document.querySelector("#frameMode").addEventListener("click", () => {
  chosenCategory = "All";
  frameCategoryButtons.forEach(button => {
    const active = button.dataset.frameCategory === chosenCategory;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.querySelector("#frameSearch").value = "";
  renderFrameChoices(document.querySelector("#frameScreen .frame-picker"), chosenFrame);
  renderFrameDetails(chosenFrame);
  showScreen("frames");
});
document.querySelector("#frameSearch").addEventListener("input", () => renderFrameChoices(document.querySelector("#frameScreen .frame-picker"), chosenFrame));
frameCategoryButtons.forEach(button => button.addEventListener("click", () => {
  chosenCategory = button.dataset.frameCategory;
  frameCategoryButtons.forEach(item => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  renderFrameChoices(document.querySelector("#frameScreen .frame-picker"), chosenFrame);
}));
document.querySelector("#backToChoices").addEventListener("click", () => showScreen("choice"));
document.querySelector("#frameContinue").addEventListener("click", () => beginSession("framed", chosenFrame));
document.querySelector("#frameContinueAside").addEventListener("click", () => beginSession("framed", chosenFrame));
document.querySelector("#frameSkip").addEventListener("click", () => beginSession("direct"));
document.querySelector("#shutterButton").addEventListener("click", startCountdown);
document.querySelector("#mirrorButton").addEventListener("click", event => {
  mirror = !mirror;
  video.style.transform = mirror && facingMode === "user" ? "scaleX(-1)" : "none";
  event.currentTarget.setAttribute("aria-pressed", String(mirror));
  event.currentTarget.innerHTML = `<span>↔</span> Cermin: ${mirror ? "ON" : "OFF"}`;
});
document.querySelector("#timerButton").addEventListener("click", event => {
  timerSeconds = timerSeconds === 3 ? 5 : timerSeconds === 5 ? 0 : 3;
  event.currentTarget.innerHTML = `<span>◷</span> Timer: ${timerSeconds ? `${timerSeconds} dtk` : "OFF"}`;
  document.querySelector("#captureProgress").querySelector("small").textContent = `${timerSeconds} detik hitung mundur / pose`;
});
document.querySelector("#flipButton").addEventListener("click", async () => {
  facingMode = facingMode === "user" ? "environment" : "user";
  await startCamera();
});
document.querySelector("#recordButton").addEventListener("click", recordClip);
document.querySelector("#cameraBack").addEventListener("click", () => {
  releaseCamera();
  showScreen(sessionMode === "framed" ? "frames" : "choice");
});
document.querySelector("#cameraHelp").addEventListener("click", () => showCameraError("Klik tombol bulat untuk mengambil foto. Atur timer, cermin, atau filter sebelum jepret."));
document.querySelector("#retakeButton").addEventListener("click", () => beginSession(sessionMode, chosenFrame));
document.querySelector("#downloadButton").addEventListener("click", downloadCanvas);
document.querySelector("#gifButton").addEventListener("click", createGif);
document.querySelector("#shareButton").addEventListener("click", createPhotoQr);
document.querySelector("#closeShareDialog").addEventListener("click", () => document.querySelector("#shareDialog").close());
document.querySelector("#downloadClipButton").addEventListener("click", () => {
  if (!clipUrl) return;
  const link = document.createElement("a");
  link.href = clipUrl;
  link.download = "stars-photobooth-live-clip.webm";
  link.click();
});
document.querySelector("#newSessionButton").addEventListener("click", resetToHome);
document.querySelector("#photoZoom").addEventListener("input", event => updateSelectedPhotoAdjustment("zoom", event.currentTarget.value));
document.querySelector("#photoOffsetX").addEventListener("input", event => updateSelectedPhotoAdjustment("offsetX", event.currentTarget.value));
document.querySelector("#photoOffsetY").addEventListener("input", event => updateSelectedPhotoAdjustment("offsetY", event.currentTarget.value));
document.querySelector("#resetPhotoAdjustment").addEventListener("click", () => {
  const shot = shots[selectedPhotoIndex];
  if (!shot) return;
  shot.adjustment = { zoom: 1, offsetX: 0, offsetY: 0 };
  updatePhotoAdjustmentControls();
  renderPreview();
});
stickerButtons.forEach(button => button.addEventListener("click", () => {
  const sticker = button.dataset.sticker;
  stickers = stickers.includes(sticker) ? stickers.filter(item => item !== sticker) : [...stickers, sticker];
  button.classList.toggle("active", stickers.includes(sticker));
  renderPreview();
}));
document.querySelector("#editorFrames").addEventListener("click", event => {
  if (event.target.closest("[data-frame]")) renderPreview();
});
document.querySelectorAll("[data-go-home]").forEach(button => button.addEventListener("click", event => {
  event.preventDefault();
  resetToHome();
}));

window.addEventListener("beforeunload", releaseCamera);
