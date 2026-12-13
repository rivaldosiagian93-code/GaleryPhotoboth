const screens = {
  home: document.querySelector("#homeScreen"),
  choice: document.querySelector("#choiceScreen"),
  frames: document.querySelector("#frameScreen"),
  camera: document.querySelector("#cameraScreen"),
  editor: document.querySelector("#editorScreen")
};

const frameInfo = {
  receipt: { name: "Thermal Receipt", slots: 4, background: "#f4f1ea", accent: "#1d1d1b", line: "#8a857c", text: "#181816", subtext: "#5e5b54", category: "Popular 2026", tagline: "total: priceless", variant: "receipt", icon: "▤" },
  newspaper: { name: "Daily Chronicle", slots: 3, background: "#efe7d6", accent: "#6e2222", line: "#2b2620", text: "#1c1915", subtext: "#575046", category: "Popular 2026", tagline: "the daily stars", variant: "newspaper", icon: "❖" },
  chrome: { name: "Y2K Chrome", slots: 4, background: "#171b26", accent: "#88e6ff", line: "#dce6f5", text: "#f2f7ff", subtext: "#b7c9e2", category: "Popular 2026", tagline: "cyber starlight", variant: "chrome", icon: "★" },
  auraglow: { name: "Aura Glow", slots: 4, background: "#1c142e", accent: "#ffb4d6", line: "#c7a8ff", text: "#fff4fb", subtext: "#e2c9f5", category: "Popular 2026", tagline: "your energy today", variant: "aura", icon: "◎" },
  filmroll: { name: "35mm Film Roll", slots: 4, background: "#141312", accent: "#f2b85c", line: "#e8decb", text: "#f7efe0", subtext: "#d3bfa0", category: "Popular 2026", tagline: "kodak moments", variant: "film", icon: "▥" },
  cherryclub: { name: "Cherry Cola", slots: 3, background: "#460f1c", accent: "#fbe9d7", line: "#e39aa5", text: "#fff1e6", subtext: "#f0c2c9", category: "Popular 2026", tagline: "sweet & iconic", variant: "cherry", icon: "♥" },
  matchaclub: { name: "Matcha Cream", slots: 3, background: "#ebe4d3", accent: "#395234", line: "#7e9972", text: "#263822", subtext: "#5b7053", category: "Popular 2026", tagline: "slow mornings", variant: "matcha", icon: "❀" },
  wrapped26: { name: "2026 Wrapped", slots: 5, background: "#14163a", accent: "#c9ff76", line: "#ff7eb6", text: "#ffffff", subtext: "#c9d4ff", category: "Popular 2026", tagline: "top memories", variant: "wrapped", icon: "✦" },
  digicam: { name: "2000s Digicam", slots: 4, background: "#191d23", accent: "#86f7d6", line: "#6a768a", text: "#eef6f4", subtext: "#9cd6c5", category: "Popular 2026", tagline: "2026.12.13 rec", variant: "digicam", icon: "◉" },
  photocard: { name: "Idol Photocard", slots: 1, background: "#f2ebfb", accent: "#563b87", line: "#b59ae6", text: "#2b1d45", subtext: "#6c5694", category: "Popular 2026", tagline: "limited edition", variant: "photocard", icon: "◈" },
  instaxFriends: { name: "Instax Friends", slots: 3, background: "#fffaf5", accent: "#8d2537", line: "#8d2537", category: "Dari ZIP", tagline: "little things are coming", asset: "/assets/frames/imported/92746073573929107.jpeg", regions: [{ x: .318, y: .255, width: .395, height: .19 }, { x: .318, y: .45, width: .395, height: .19 }, { x: .318, y: .642, width: .395, height: .18 }] },
  loveStory: { name: "Story of Love", slots: 3, background: "#260d13", accent: "#f1d7cb", line: "#842334", category: "Dari ZIP", tagline: "favorite person", asset: "/assets/frames/imported/1125899975627951977.jpeg", regions: [{ x: .315, y: .078, width: .37, height: .225 }, { x: .315, y: .33, width: .37, height: .23 }, { x: .315, y: .58, width: .37, height: .215 }] },
  blueMemory: { name: "Blue Memory", slots: 3, background: "#dce9f5", accent: "#172d70", line: "#5c80dc", category: "Dari ZIP", tagline: "a little memory book", asset: "/assets/frames/imported/895583075909593055.jpeg", regions: [{ x: .285, y: .08, width: .43, height: .18 }, { x: .285, y: .275, width: .43, height: .39 }, { x: .285, y: .675, width: .43, height: .18 }] },
  denimStars: { name: "Denim Stars", slots: 3, background: "#172744", accent: "#fffaf2", line: "#d2dce9", category: "Dari ZIP", tagline: "everyone is a star", asset: "/assets/frames/imported/strip-de-fotos-5sos-eas-tour.jpeg", regions: [{ x: .32, y: .125, width: .36, height: .22 }, { x: .32, y: .345, width: .36, height: .22 }, { x: .32, y: .565, width: .36, height: .22 }] },
  pinkScrapbook: { name: "Pink Scrapbook", slots: 3, background: "#ffd1e1", accent: "#a62670", line: "#df75ac", category: "Dari ZIP", tagline: "love you in every universe", asset: "/assets/frames/imported/photobooth-design.jpeg", regions: [{ x: .285, y: .15, width: .42, height: .15 }, { x: .285, y: .36, width: .42, height: .15 }, { x: .285, y: .575, width: .42, height: .15 }] },
  BloomingPolaroid: { name: "Blooming Polaroid", slots: 1, background: "#f9e9e9", accent: "#b75e78", line: "#e5bfcc", category: "Dari ZIP", tagline: "collect beautiful moments", asset: "/assets/frames/imported/1109996639449832989.jpeg", regions: [{ x: .25, y: .205, width: .55, height: .43 }] },
  GinghamCuties: { name: "Gingham Cuties", slots: 3, background: "#fff8fb", accent: "#d765a3", line: "#d9adc7", category: "Dari ZIP", tagline: "sweet little memories", asset: "/assets/frames/imported/690598924151337115.jpeg", regions: [{ x: .32, y: .055, width: .37, height: .22 }, { x: .32, y: .355, width: .37, height: .22 }, { x: .32, y: .655, width: .37, height: .22 }] },
  RetroMemory: { name: "Retro Memory", slots: 1, background: "#171717", accent: "#ffa927", line: "#ffa927", category: "Dari ZIP", tagline: "memory 2026", asset: "/assets/frames/imported/black-and-yellow-retro-photo-booths-instagram-post-1.png", regions: [{ x: .19, y: .225, width: .62, height: .55 }] },
  stardust: { name: "Stardust", slots: 3, background: "#201d36", accent: "#efcf97", line: "#d9c28f", category: "Galaxy", tagline: "your moment" },
  aurora: { name: "Aurora", slots: 4, background: "#132e37", accent: "#b7d7ca", line: "#98c8bd", category: "Galaxy", tagline: "under the same sky" },
  nebula: { name: "Nebula", slots: 5, background: "#291d38", accent: "#e5c0ef", line: "#c496d2", category: "Galaxy", tagline: "made of starlight" },
  moonlight: { name: "Moonlight", slots: 3, background: "#18213c", accent: "#d6c9ff", line: "#c4b8f5", category: "Galaxy", tagline: "one last dance" },
  milkyway: { name: "Milky Way", slots: 4, background: "#10152d", accent: "#d7c8ff", line: "#9d91d8", category: "Galaxy", tagline: "lost in the stars" },
  cosmicdust: { name: "Cosmic Dust", slots: 3, background: "#251a3a", accent: "#e5b9e9", line: "#bb8bd1", category: "Galaxy", tagline: "dust to stardust" },
  purplehaze: { name: "Purple Haze", slots: 4, background: "#2b1744", accent: "#e7c8ff", line: "#bd8be8", category: "Galaxy", tagline: "a purple kind of night" },
  stargazer: { name: "Stargazer", slots: 5, background: "#101d37", accent: "#b9d9f4", line: "#83b5df", category: "Galaxy", tagline: "wish upon a star" },
  polaroid: { name: "Polaroid Days", slots: 3, background: "#eee7dc", accent: "#554766", line: "#b9a9c4", text: "#3b2f4a", subtext: "#6f627e", category: "Aesthetic", tagline: "little things matter" },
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
let selectedStickerId = null;
let draggingStickerId = null;
let draggingPhotoIndex = null;
let lastPhotoPointerPoint = null;
let stickerSequence = 0;
let previewRenderScheduled = false;
let captureBusy = false;
let googleIdentityReady = false;

const driveSetupPromise = fetch("/api/config")
  .then(response => {
    if (!response.ok) throw new Error("Konfigurasi Google Drive tidak dapat dibaca.");
    return response.json();
  })
  .then(config => {
    if (!config.google_drive_client_id) return config;
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.onload = () => {
        googleIdentityReady = Boolean(window.google?.accounts?.oauth2);
        resolve(config);
      };
      script.onerror = () => reject(new Error("Layanan login Google tidak dapat dimuat."));
      document.head.append(script);
    });
  })
  .catch(error => ({ setupError: error.message }));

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

function getFrameIcon(frame) {
  if (frame.icon) return frame.icon;
  if (frame.category === "Christmas") return "❄";
  if (frame.category === "End Year") return "✦";
  if (frame.category === "Retro") return "▣";
  return "✧";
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
      sample.dataset.variant = frame.variant || "default";
      sample.style.setProperty("--frame-bg", frame.background);
      sample.style.setProperty("--frame-accent", frame.accent);
      sample.style.setProperty("--frame-line", frame.line);
      sample.style.background = `radial-gradient(ellipse at 50% 35%, ${frame.accent}3a, transparent 56%), ${frame.background}`;
      sample.style.color = frame.text || frame.accent;
      if (frame.asset) {
        sample.style.background = frame.background;
        const image = document.createElement("img");
        image.src = frame.asset;
        image.alt = "";
        sample.append(image);
      } else if (key === "christmas") {
        sample.classList.add("frame-christmas");
        sample.innerHTML = `<img src="/assets/frames/merry-christmas-2026.png" alt="Frame Merry Christmas 2026"><span class="frame-christmas-label">MERRY CHRISTMAS<br><b>2026</b></span>`;
      } else {
        const slotLabel = frame.slots === 1 ? "1 PHOTO PORTRAIT" : `${frame.slots} PHOTO STRIP`;
        sample.innerHTML = `<i>${getFrameIcon(frame)}</i><b>${frame.tagline}</b><small>${slotLabel}</small>`;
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
  preview.dataset.variant = frame.variant || "default";
  preview.style.setProperty("--frame-bg", frame.background);
  preview.style.setProperty("--frame-accent", frame.accent);
  preview.style.setProperty("--frame-line", frame.line);
  preview.style.setProperty("--frame-text", frame.text || frame.accent);
  preview.classList.toggle("single-photo", frame.slots === 1);
  if (frame.asset) {
    const image = document.createElement("img");
    image.className = "frame-detail-asset";
    image.src = frame.asset;
    image.alt = "";
    preview.append(image);
  }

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
  selectedStickerId = null;
  draggingStickerId = null;
  updateStickerButtons();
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
    imageWidth: captureCanvas.width,
    imageHeight: captureCanvas.height,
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

function getPhotoRegion(frame, index) {
  if (frame.asset) {
    if (frame.slots === 1 && index !== selectedPhotoIndex) return null;
    const region = frame.regions[frame.slots === 1 ? 0 : index];
    if (!region) return null;
    return {
      x: region.x * canvas.width,
      y: region.y * canvas.height,
      width: region.width * canvas.width,
      height: region.height * canvas.height
    };
  }
  if (chosenFrame === "christmas") return { x: 0, y: 0, width: canvas.width, height: canvas.height };
  if (chosenFrame === "photocard") return { x: 58, y: 148, width: 604, height: 710 };
  const inset = (frame.variant || "default") === "film" ? 48 : 36;
  return {
    x: inset,
    y: 166 + index * 440,
    width: canvas.width - inset * 2,
    height: 416
  };
}

function findPhotoAt(point) {
  if (chosenFrame === "christmas" || chosenFrame === "photocard") {
    const region = getPhotoRegion(frameInfo[chosenFrame], selectedPhotoIndex);
    if (
      point.x >= region.x && point.x <= region.x + region.width &&
      point.y >= region.y && point.y <= region.y + region.height
    ) return selectedPhotoIndex;
    return null;
  }
  const frame = frameInfo[chosenFrame];
  for (let index = shots.length - 1; index >= 0; index -= 1) {
    const region = getPhotoRegion(frame, index);
    if (!region) continue;
    if (
      point.x >= region.x && point.x <= region.x + region.width &&
      point.y >= region.y && point.y <= region.y + region.height
    ) return index;
  }
  return null;
}

function moveSelectedPhoto(point) {
  if (draggingPhotoIndex === null || !lastPhotoPointerPoint) return;
  const shot = shots[draggingPhotoIndex];
  if (!shot) return;
  const region = getPhotoRegion(frameInfo[chosenFrame], draggingPhotoIndex);
  const adjustment = getPhotoAdjustment(shot);
  const scale = Math.max(region.width / shot.imageWidth, region.height / shot.imageHeight) * adjustment.zoom;
  const overflowX = Math.max(0, shot.imageWidth * scale - region.width) / 2;
  const overflowY = Math.max(0, shot.imageHeight * scale - region.height) / 2;
  if (overflowX) adjustment.offsetX = Math.round(Math.max(-100, Math.min(100, adjustment.offsetX + (point.x - lastPhotoPointerPoint.x) / overflowX * 100)));
  if (overflowY) adjustment.offsetY = Math.round(Math.max(-100, Math.min(100, adjustment.offsetY + (point.y - lastPhotoPointerPoint.y) / overflowY * 100)));
  lastPhotoPointerPoint = point;
  updatePhotoAdjustmentControls();
  schedulePreviewRender();
}

function drawPhotoStickers(width, height, accent) {
  stickers.forEach(sticker => {
    context.save();
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = '38px "Apple Color Emoji", "Segoe UI Emoji", Arial';
    context.fillStyle = accent;
    context.shadowColor = "rgba(0,0,0,.65)";
    context.shadowBlur = 7;
    context.fillText(sticker.symbol, sticker.x * width, sticker.y * height);
    context.restore();
  });
}

function getStickerPosition() {
  if (chosenFrame === "christmas" || chosenFrame === "photocard") return { x: .5, y: .5 };
  const frame = frameInfo[chosenFrame];
  if (frame.asset) {
    const region = frame.regions[frame.slots === 1 ? 0 : selectedPhotoIndex];
    if (region) return { x: region.x + region.width / 2, y: region.y + region.height / 2 };
  }
  const slotTop = 166 + selectedPhotoIndex * 440;
  return {
    x: .5,
    y: (slotTop + 208) / canvas.height
  };
}

function updateStickerButtons() {
  stickerButtons.forEach(button => {
    const active = stickers.some(sticker => sticker.symbol === button.dataset.sticker);
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  const selectedSticker = stickers.find(sticker => sticker.id === selectedStickerId);
  document.querySelector("#stickerInstructions").textContent = selectedSticker
    ? `Stiker ${selectedSticker.symbol} dipilih. Seret ke posisi mana saja di seluruh frame.`
    : "Klik stiker di pratinjau lalu seret ke posisi mana saja di seluruh frame.";
  updateStickerMarker();
}

function updateStickerMarker() {
  const marker = document.querySelector("#stickerSelectionMarker");
  const sticker = stickers.find(item => item.id === selectedStickerId);
  const canvasBounds = canvas.getBoundingClientRect();
  if (!sticker || !canvasBounds.width) {
    marker.classList.add("hidden");
    return;
  }
  const wrapperBounds = canvas.parentElement.getBoundingClientRect();
  marker.style.left = `${canvasBounds.left - wrapperBounds.left + sticker.x * canvasBounds.width}px`;
  marker.style.top = `${canvasBounds.top - wrapperBounds.top + sticker.y * canvasBounds.height}px`;
  marker.classList.remove("hidden");
}

function schedulePreviewRender() {
  if (previewRenderScheduled) return;
  previewRenderScheduled = true;
  window.requestAnimationFrame(() => {
    previewRenderScheduled = false;
    renderPreview();
  });
}

function getCanvasPoint(event) {
  const bounds = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - bounds.left) * canvas.width / bounds.width,
    y: (event.clientY - bounds.top) * canvas.height / bounds.height
  };
}

function findStickerAt(point) {
  const hitRadius = 34 * canvas.width / 720;
  for (let index = stickers.length - 1; index >= 0; index -= 1) {
    const sticker = stickers[index];
    const x = sticker.x * canvas.width;
    const y = sticker.y * canvas.height;
    if (Math.hypot(point.x - x, point.y - y) <= hitRadius) return sticker;
  }
  return null;
}

function moveSticker(sticker, point) {
  const margin = 26 * canvas.width / 720;
  sticker.x = Math.min(canvas.width - margin, Math.max(margin, point.x)) / canvas.width;
  sticker.y = Math.min(canvas.height - margin, Math.max(margin, point.y)) / canvas.height;
}

function updatePhotoAdjustmentControls() {
  const shot = shots[selectedPhotoIndex];
  if (!shot) return;
  const adjustment = getPhotoAdjustment(shot);
  document.querySelector("#selectedPhotoLabel").textContent = `Foto ${selectedPhotoIndex + 1} dari ${shots.length} dipilih · seret foto atau gunakan slider`;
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
  updateStickerButtons();
}

function updateSelectedPhotoAdjustment(key, value) {
  const shot = shots[selectedPhotoIndex];
  if (!shot) return;
  getPhotoAdjustment(shot)[key] = Number(value);
  updatePhotoAdjustmentControls();
  renderPreview();
}

function drawBarcode(x, y, width, height, color) {
  context.save();
  context.fillStyle = color;
  let cursor = x;
  let index = 0;
  while (cursor < x + width) {
    const barWidth = (index % 5 === 0 ? 5 : index % 3 === 0 ? 3 : 2);
    const gap = (index % 4 === 0 ? 4 : 2);
    if (cursor + barWidth <= x + width) {
      context.fillRect(cursor, y, barWidth, height);
    }
    cursor += barWidth + gap;
    index += 1;
  }
  context.restore();
}

function drawFilmSprockets(width, height, color) {
  context.save();
  context.fillStyle = color;
  context.globalAlpha = .86;
  for (let y = 32; y < height - 42; y += 54) {
    context.fillRect(10, y, 14, 24);
    context.fillRect(width - 24, y, 14, 24);
  }
  context.restore();
}

function drawCornerBrackets(x, y, width, height, color, length = 18) {
  context.save();
  context.strokeStyle = color;
  context.lineWidth = 2.5;
  const corners = [
    [x, y + length, x, y, x + length, y],
    [x + width - length, y, x + width, y, x + width, y + length],
    [x, y + height - length, x, y + height, x + length, y + height],
    [x + width - length, y + height, x + width, y + height, x + width, y + height - length]
  ];
  corners.forEach(([x1, y1, x2, y2, x3, y3]) => {
    context.beginPath();
    context.moveTo(x1, y1);
    context.lineTo(x2, y2);
    context.lineTo(x3, y3);
    context.stroke();
  });
  context.restore();
}

function drawAuraBackdrop(width, height) {
  const blobs = [
    [width * .24, height * .22, 340, "rgba(255, 134, 182, .42)"],
    [width * .78, height * .46, 360, "rgba(143, 128, 255, .4)"],
    [width * .32, height * .78, 360, "rgba(255, 200, 145, .36)"]
  ];
  blobs.forEach(([cx, cy, radius, color]) => {
    const grad = context.createRadialGradient(cx, cy, 12, cx, cy, radius);
    grad.addColorStop(0, color);
    grad.addColorStop(1, "rgba(28, 20, 46, 0)");
    context.fillStyle = grad;
    context.fillRect(0, 0, width, height);
  });
}

function drawFrameBackdrop(frame, width, height) {
  const variant = frame.variant || "default";
  context.fillStyle = frame.background;
  context.fillRect(0, 0, width, height);

  if (variant === "aura") {
    drawAuraBackdrop(width, height);
  } else if (variant === "chrome") {
    const sheen = context.createLinearGradient(0, 0, width, height);
    sheen.addColorStop(0, "rgba(220, 232, 250, .18)");
    sheen.addColorStop(.5, "rgba(136, 230, 255, .07)");
    sheen.addColorStop(1, "rgba(220, 232, 250, .18)");
    context.fillStyle = sheen;
    context.fillRect(0, 0, width, height);
  } else if (variant === "wrapped") {
    const stripe = context.createLinearGradient(0, 0, width, 240);
    stripe.addColorStop(0, "rgba(255, 126, 182, .35)");
    stripe.addColorStop(.55, "rgba(122, 118, 255, .24)");
    stripe.addColorStop(1, "rgba(201, 255, 118, .28)");
    context.fillStyle = stripe;
    context.fillRect(0, 0, width, 166);
    context.fillRect(0, height - 116, width, 116);
  } else if (variant !== "receipt" && variant !== "newspaper") {
    const glow = context.createRadialGradient(width / 2, 180, 10, width / 2, 180, 490);
    glow.addColorStop(0, `${frame.accent}25`);
    glow.addColorStop(1, `${frame.background}00`);
    context.fillStyle = glow;
    context.fillRect(0, 0, width, height);
  }

  context.save();
  context.strokeStyle = frame.line;
  context.globalAlpha = variant === "newspaper" || variant === "matcha" || variant === "cherry" ? .88 : .68;
  context.lineWidth = variant === "chrome" || variant === "wrapped" ? 3 : 2;
  if (variant === "receipt") {
    context.setLineDash([8, 6]);
    context.strokeRect(20, 20, width - 40, height - 40);
    context.setLineDash([]);
  } else if (variant !== "film") {
    context.strokeRect(18, 18, width - 36, height - 36);
    if (variant === "newspaper" || variant === "cherry") {
      context.lineWidth = 1;
      context.strokeRect(25, 25, width - 50, height - 50);
    }
  }
  context.restore();

  if (variant === "film") {
    drawFilmSprockets(width, height, "#eae2d3");
    return;
  }

  if (variant === "receipt" || variant === "newspaper" || variant === "digicam") {
    return;
  }

  for (let index = 0; index < 38; index += 1) {
    const x = (index * 157 + 43) % width;
    const y = (index * 283 + 51) % height;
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
      const y = (i * 181 + 17) % height;
      context.beginPath();
      context.arc(x, y, i % 3 === 0 ? 3 : 1.5, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }
}

function drawFrameHeader(frame, width) {
  const variant = frame.variant || "default";
  const textColor = frame.text || "#f4eadb";
  context.save();
  context.textAlign = "center";

  if (variant === "receipt") {
    context.fillStyle = textColor;
    context.font = "bold 26px 'Courier New', monospace";
    context.fillText("STARS PHOTOBOOTH RECEIPT", width / 2, 66);
    context.fillStyle = frame.subtext || textColor;
    context.font = "14px 'Courier New', monospace";
    context.fillText("ORD #2026-1213  ·  CASHIER: GALAXY", width / 2, 98);
    context.fillText("------------------------------------------------", width / 2, 128);
    context.font = "bold 14px 'Courier New', monospace";
    context.fillText(`QTY: ${shots.length} MEMORIES   TOTAL: PRICELESS`, width / 2, 150);
  } else if (variant === "newspaper") {
    context.fillStyle = frame.accent;
    context.font = "bold 12px Arial";
    context.fillText("EXTRA EDITION  ·  VOL. 2026  ·  PRICE: 1 SMILE", width / 2, 52);
    context.fillStyle = textColor;
    context.font = "bold 44px Georgia";
    context.fillText("The Daily Stars", width / 2, 102);
    context.strokeStyle = frame.line;
    context.lineWidth = 1.5;
    context.beginPath();
    context.moveTo(46, 118);
    context.lineTo(width - 46, 118);
    context.moveTo(46, 124);
    context.lineTo(width - 46, 124);
    context.stroke();
    context.fillStyle = frame.subtext || textColor;
    context.font = "italic 14px Georgia";
    context.fillText(`"${frame.tagline}" — Featured in 2026`, width / 2, 148);
  } else if (variant === "digicam") {
    context.textAlign = "left";
    context.fillStyle = "#ff5c72";
    context.font = "bold 18px 'Courier New', monospace";
    context.fillText("● REC", 44, 62);
    context.textAlign = "right";
    context.fillStyle = frame.accent;
    context.fillText("[100% BAT]  ISO 400", width - 44, 62);
    context.textAlign = "center";
    context.fillStyle = textColor;
    context.font = "bold 32px 'Courier New', monospace";
    context.fillText("DIGICAM 2000s", width / 2, 112);
    context.fillStyle = frame.subtext || frame.accent;
    context.font = "13px 'Courier New', monospace";
    context.fillText("FLASH AUTO  ·  STARS PHOTOBOOTH  ·  2026", width / 2, 144);
  } else if (variant === "wrapped") {
    context.fillStyle = frame.accent;
    context.font = "bold 14px Arial";
    context.fillText("★  YEAR IN REVIEW  ★", width / 2, 54);
    context.fillStyle = textColor;
    context.font = "bold 42px Arial";
    context.fillText("2026 WRAPPED", width / 2, 106);
    context.fillStyle = frame.line;
    context.font = "bold 13px Arial";
    context.fillText("TOP GENRE: BESTIE MOMENTS  ·  100% REAL", width / 2, 140);
  } else {
    context.fillStyle = frame.accent;
    context.font = "26px Georgia";
    context.fillText(getFrameIcon(frame), width / 2, 57);
    context.fillStyle = textColor;
    context.font = variant === "chrome" ? "bold 38px Arial" : "italic 42px Georgia";
    context.fillText(frame.tagline || `under the ${frame.name.toLowerCase()}`, width / 2, 111);
    context.fillStyle = frame.subtext || `${frame.accent}cc`;
    context.font = "12px Arial";
    context.fillText(`${frame.category.toUpperCase()}  ·  STARS PHOTOBOOTH  ·  2026`, width / 2, 142);
  }
  context.restore();
}

function drawFrameFooter(frame, width, height) {
  const variant = frame.variant || "default";
  const textColor = frame.text || "#f4eadb";
  const subColor = frame.subtext || "#d6cede";
  context.save();
  context.textAlign = "center";

  if (variant === "receipt") {
    drawBarcode(width / 2 - 140, height - 98, 280, 36, textColor);
    context.fillStyle = subColor;
    context.font = "12px 'Courier New', monospace";
    context.fillText("THANK YOU FOR MAKING MEMORIES · 2026", width / 2, height - 38);
  } else if (variant === "digicam") {
    context.fillStyle = "#ffcb77";
    context.font = "bold 20px 'Courier New', monospace";
    context.fillText("2026 / 12 / 13   00:00:01", width / 2, height - 62);
    context.fillStyle = subColor;
    context.font = "12px 'Courier New', monospace";
    context.fillText("STARS DIGICAM ARCHIVE", width / 2, height - 36);
  } else {
    const quote = frame.category === "Christmas"
      ? "✧  MERRY CHRISTMAS & HAPPY HOLIDAYS  ✧"
      : frame.category === "End Year"
        ? "✧  THE END OF A YEAR, THE START OF A STORY  ✧"
        : variant === "wrapped"
          ? "✦  YOUR 2026 SOUNDTRACK OF MEMORIES  ✦"
          : variant === "newspaper"
            ? "❖  ALL MEMORIES FIT TO PRINT  ❖"
            : "✧  COLLECT MOMENTS, NOT THINGS  ✧";
    context.fillStyle = frame.accent;
    context.font = variant === "wrapped" || variant === "chrome" ? "bold 16px Arial" : "17px Georgia";
    context.fillText(quote, width / 2, height - 63);
    context.fillStyle = subColor;
    context.font = "12px Arial";
    context.fillText("STARS PHOTOBOOTH  ·  DECEMBER 2026", width / 2, height - 39);
  }
  context.restore();
}

async function renderSinglePortraitPhotocard(frame) {
  const width = 720;
  const height = 1040;
  canvas.width = width;
  canvas.height = height;
  drawFrameBackdrop(frame, width, height);

  const grad = context.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, "rgba(181, 154, 230, .28)");
  grad.addColorStop(.5, "rgba(255, 198, 229, .24)");
  grad.addColorStop(1, "rgba(148, 224, 255, .28)");
  context.fillStyle = grad;
  context.fillRect(26, 26, width - 52, height - 52);

  context.textAlign = "center";
  context.fillStyle = frame.accent;
  context.font = "bold 13px Arial";
  context.fillText("◈  COLLECTOR'S EDITION  ·  2026  ◈", width / 2, 68);
  context.fillStyle = frame.text || frame.accent;
  context.font = "italic 36px Georgia";
  context.fillText("Starlight Photocard", width / 2, 114);

  const shot = shots[selectedPhotoIndex] || shots[0];
  const image = await loadImage(shot.data);
  const inset = 58;
  const photoY = 148;
  const photoW = width - inset * 2;
  const photoH = 710;
  context.fillStyle = "#ffffff";
  context.fillRect(inset - 8, photoY - 8, photoW + 16, photoH + 16);
  context.save();
  context.beginPath();
  context.rect(inset, photoY, photoW, photoH);
  context.clip();
  context.filter = filters[chosenFilter].css;
  drawCoverImage(image, inset, photoY, photoW, photoH, getPhotoAdjustment(shot));
  context.restore();

  context.strokeStyle = frame.line;
  context.lineWidth = 2;
  context.strokeRect(inset - 8, photoY - 8, photoW + 16, photoH + 16);

  drawPhotoStickers(width, height, frame.accent);
  context.textAlign = "center";
  context.fillStyle = frame.text || frame.accent;
  context.font = "italic 22px Georgia";
  context.fillText("limited edition  ·  01 / 01", width / 2, height - 104);
  context.strokeStyle = frame.line;
  context.beginPath();
  context.moveTo(width / 2 - 120, height - 76);
  context.lineTo(width / 2 + 120, height - 76);
  context.stroke();
  context.fillStyle = frame.subtext || frame.accent;
  context.font = "12px Arial";
  context.fillText("STARS PHOTOBOOTH  ·  OFFICIAL MEMORY CARD", width / 2, height - 48);
  updateStickerMarker();
}

async function renderPreview() {
  if (!shots.length) return;
  const frame = frameInfo[chosenFrame];
  if (frame.asset) {
    const overlay = await loadImage(frame.asset);
    const width = 720;
    const height = Math.round(width * overlay.naturalHeight / overlay.naturalWidth);
    canvas.width = width;
    canvas.height = height;
    const placements = frame.regions.map((region, index) => {
      const shotIndex = frame.slots === 1 ? selectedPhotoIndex : index;
      return shots[shotIndex] ? { region, shot: shots[shotIndex] } : null;
    }).filter(Boolean);
    const images = await Promise.all(placements.map(placement => loadImage(placement.shot.data)));
    const regions = frame.regions;
    images.forEach((image, index) => {
      const region = placements[index].region;
      const x = region.x * width;
      const y = region.y * height;
      const photoWidth = region.width * width;
      const photoHeight = region.height * height;
      context.save();
      context.beginPath();
      context.rect(x, y, photoWidth, photoHeight);
      context.clip();
      context.filter = filters[chosenFilter].css;
      drawCoverImage(image, x, y, photoWidth, photoHeight, getPhotoAdjustment(placements[index].shot));
      context.restore();
    });
    context.save();
    context.beginPath();
    context.rect(0, 0, width, height);
    regions.forEach(region => context.rect(region.x * width, region.y * height, region.width * width, region.height * height));
    context.clip("evenodd");
    context.drawImage(overlay, 0, 0, width, height);
    context.restore();
    drawPhotoStickers(width, height, frame.accent);
    updateStickerMarker();
    return;
  }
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
    drawPhotoStickers(width, height, frame.accent);
    updateStickerMarker();
    return;
  }
  if (chosenFrame === "photocard") {
    await renderSinglePortraitPhotocard(frame);
    return;
  }

  const variant = frame.variant || "default";
  const width = 720;
  const slotHeight = 440;
  const headerHeight = 166;
  const footerHeight = 116;
  canvas.width = width;
  canvas.height = headerHeight + shots.length * slotHeight + footerHeight;

  drawFrameBackdrop(frame, width, canvas.height);
  drawFrameHeader(frame, width);

  const images = await Promise.all(shots.map(shot => loadImage(shot.data)));
  const inset = variant === "film" ? 48 : 36;
  images.forEach((image, index) => {
    const y = headerHeight + index * slotHeight;
    const photoWidth = width - inset * 2;
    const photoHeight = slotHeight - 24;
    context.fillStyle = variant === "receipt" || variant === "newspaper" || variant === "matcha"
      ? "rgba(0,0,0,.08)"
      : "rgba(255,255,255,.09)";
    context.fillRect(inset - 5, y - 5, photoWidth + 10, photoHeight + 10);
    context.save();
    context.beginPath();
    context.rect(inset, y, photoWidth, photoHeight);
    context.clip();
    context.filter = filters[chosenFilter].css;
    drawCoverImage(image, inset, y, photoWidth, photoHeight, getPhotoAdjustment(shots[index]));
    context.restore();

    if (variant === "digicam") {
      drawCornerBrackets(inset + 12, y + 12, photoWidth - 24, photoHeight - 24, "rgba(134, 247, 214, .85)");
    } else if (variant === "film") {
      context.save();
      context.fillStyle = frame.accent;
      context.font = "bold 12px 'Courier New', monospace";
      context.textAlign = "right";
      context.fillText(`0${index + 1}A  ▶`, width - 54, y + photoHeight + 14);
      context.restore();
    }
  });

  drawPhotoStickers(width, canvas.height, frame.accent);
  drawFrameFooter(frame, width, canvas.height);
  updateStickerMarker();
}

async function renderEditor() {
  releaseCamera();
  renderFrameChoices(document.querySelector("#editorFrames"), chosenFrame, true);
  renderFilters();
  renderPhotoStrip();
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

function renderPhotoStrip() {
  const frame = frameInfo[chosenFrame];
  const visibleShots = frame.asset && frame.slots > 1
    ? shots.slice(0, frame.regions.length)
    : shots;
  document.querySelector("#photoStrip").replaceChildren(...visibleShots.map((shot, index) => {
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

async function getDriveAccessToken() {
  const config = await driveSetupPromise;
  if (config.setupError) throw new Error(config.setupError);
  if (!config.google_drive_client_id) {
    throw new Error("Upload Drive belum dikonfigurasi. Admin perlu mengisi GOOGLE_DRIVE_CLIENT_ID pada pengaturan aplikasi.");
  }
  if (!googleIdentityReady) throw new Error("Login Google belum siap. Muat ulang halaman lalu coba lagi.");

  return new Promise((resolve, reject) => {
    const tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: config.google_drive_client_id,
      scope: "https://www.googleapis.com/auth/drive",
      callback: result => {
        if (result.error) {
          reject(new Error(result.error_description || "Izin Google Drive tidak diberikan."));
          return;
        }
        resolve(result.access_token);
      },
      error_callback: result => reject(new Error(result.message || "Jendela login Google tidak dapat dibuka."))
    });
    tokenClient.requestAccessToken();
  });
}

async function uploadPhotoToDrive(accessToken, folderId, name, dataUrl) {
  const image = await fetch(dataUrl).then(response => response.blob());
  const boundary = `photobooth_${Date.now()}_${Math.random().toString(16).slice(2)}`;
  const metadata = JSON.stringify({ name, mimeType: "image/jpeg", parents: [folderId] });
  const body = new Blob([
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${metadata}\r\n`,
    `--${boundary}\r\nContent-Type: image/jpeg\r\n\r\n`,
    image,
    `\r\n--${boundary}--`
  ], { type: `multipart/related; boundary=${boundary}` });
  const response = await fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": `multipart/related; boundary=${boundary}`
    },
    body
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail = result.error?.message;
    throw new Error(detail || "Google Drive menolak unggahan. Pastikan akun memiliki akses editor ke folder tujuan.");
  }
}

async function createPhotoQr() {
  const button = document.querySelector("#shareButton");
  const error = document.querySelector("#shareError");
  error.classList.add("hidden");
  button.disabled = true;
  button.querySelector("span").textContent = "…";
  let uploadedCount = 0;
  let files = [];
  try {
    const accessToken = await getDriveAccessToken();
    const config = await driveSetupPromise;
    const folderId = config.google_drive_folder_id;
    if (!/^[A-Za-z0-9_-]+$/.test(folderId || "")) {
      throw new Error("ID folder Google Drive belum valid. Periksa GOOGLE_DRIVE_FOLDER_ID.");
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    files = shots.map((shot, index) => ({
      name: `StarsPhotobooth_${timestamp}_Foto-${String(index + 1).padStart(2, "0")}.jpg`,
      data: shot.data
    }));
    files.push({
      name: `StarsPhotobooth_${timestamp}_Hasil-Frame.jpg`,
      data: canvas.toDataURL("image/jpeg", .9)
    });

    for (let index = 0; index < files.length; index += 1) {
      button.querySelector("span").textContent = `${index + 1}/${files.length}`;
      await uploadPhotoToDrive(accessToken, folderId, files[index].name, files[index].data);
      uploadedCount += 1;
    }

    const response = await fetch("/api/drive-qr", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "QR belum dapat dibuat.");
    document.querySelector("#shareQr").src = result.qr_data_url;
    const shareLink = document.querySelector("#shareLink");
    shareLink.href = result.folder_url;
    document.querySelector("#shareDialog").showModal();
  } catch (errorResult) {
    const message = errorResult.message || "Upload belum selesai. Coba lagi.";
    error.textContent = uploadedCount
      ? `${message} ${uploadedCount} dari ${files.length} file sudah masuk ke Drive.`
      : message;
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
  selectedStickerId = null;
  draggingStickerId = null;
  updateStickerButtons();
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
  const existing = stickers.find(item => item.symbol === sticker);
  if (existing) {
    stickers = stickers.filter(item => item !== existing);
    if (selectedStickerId === existing.id) selectedStickerId = null;
  } else {
    const position = getStickerPosition();
    const added = { id: ++stickerSequence, symbol: sticker, ...position };
    stickers.push(added);
    selectedStickerId = added.id;
  }
  updateStickerButtons();
  renderPreview();
}));
canvas.addEventListener("pointerdown", event => {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  const point = getCanvasPoint(event);
  const sticker = findStickerAt(point);
  if (sticker) {
    selectedStickerId = sticker.id;
    draggingStickerId = sticker.id;
    canvas.setPointerCapture(event.pointerId);
    canvas.classList.add("sticker-dragging");
    updateStickerButtons();
    event.preventDefault();
    return;
  }
  const photoIndex = findPhotoAt(point);
  if (photoIndex === null) return;
  selectedPhotoIndex = photoIndex;
  draggingPhotoIndex = photoIndex;
  lastPhotoPointerPoint = point;
  canvas.setPointerCapture(event.pointerId);
  canvas.classList.add("photo-dragging");
  updatePhotoAdjustmentControls();
  event.preventDefault();
});
canvas.addEventListener("pointermove", event => {
  const point = getCanvasPoint(event);
  if (draggingStickerId !== null) {
    const sticker = stickers.find(item => item.id === draggingStickerId);
    if (!sticker) return;
    moveSticker(sticker, point);
    schedulePreviewRender();
    return;
  }
  if (draggingPhotoIndex !== null) {
    moveSelectedPhoto(point);
    return;
  }
  const overSticker = Boolean(findStickerAt(point));
  canvas.classList.toggle("sticker-hover", overSticker);
  canvas.classList.toggle("photo-hover", !overSticker && findPhotoAt(point) !== null);
});
function stopCanvasDrag(event) {
  if (draggingStickerId === null && draggingPhotoIndex === null) return;
  draggingStickerId = null;
  draggingPhotoIndex = null;
  lastPhotoPointerPoint = null;
  canvas.classList.remove("sticker-dragging");
  canvas.classList.remove("photo-dragging");
  if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
}
canvas.addEventListener("pointerup", stopCanvasDrag);
canvas.addEventListener("pointercancel", stopCanvasDrag);
document.querySelector("#editorFrames").addEventListener("click", event => {
  if (!event.target.closest("[data-frame]")) return;
  const frame = frameInfo[chosenFrame];
  if (frame.asset && frame.slots > 1 && selectedPhotoIndex >= frame.regions.length) selectedPhotoIndex = 0;
  renderPhotoStrip();
  updatePhotoAdjustmentControls();
  renderPreview();
});
document.querySelectorAll("[data-go-home]").forEach(button => button.addEventListener("click", event => {
  event.preventDefault();
  resetToHome();
}));

window.addEventListener("beforeunload", releaseCamera);
window.addEventListener("resize", updateStickerMarker);
updateStickerButtons();
