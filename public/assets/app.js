const screens = {
  home: document.querySelector("#homeScreen"),
  choice: document.querySelector("#choiceScreen"),
  frames: document.querySelector("#frameScreen"),
  camera: document.querySelector("#cameraScreen"),
  editor: document.querySelector("#editorScreen")
};

const frameInfo = {
  stardust: { name: "Stardust", slots: 3, background: "#201d36", accent: "#efcf97", line: "#d9c28f" },
  aurora: { name: "Aurora", slots: 4, background: "#132e37", accent: "#b7d7ca", line: "#98c8bd" },
  nebula: { name: "Nebula", slots: 5, background: "#291d38", accent: "#e5c0ef", line: "#c496d2" },
  moonlight: { name: "Moonlight", slots: 3, background: "#18213c", accent: "#d6c9ff", line: "#c4b8f5" }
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
let chosenFilter = 0;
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
  container.replaceChildren(...Object.entries(frameInfo).map(([key, frame]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.frame = key;
    button.className = `${compact ? "editor-frame" : "frame-choice"}${selected === key ? " active" : ""}`;
    if (compact) {
      button.textContent = frame.name;
    } else {
      const sample = document.createElement("span");
      sample.className = `frame-preview frame-${key}`;
      sample.innerHTML = `<i>${key === "moonlight" ? "☾" : "✦"}</i><b>${key === "aurora" ? "under the<br>same sky" : key === "nebula" ? "made of<br>starlight" : key === "moonlight" ? "one last<br>dance" : "your<br>moment"}</b><small>${frame.slots} PHOTO STRIP</small>`;
      const name = document.createElement("strong");
      name.textContent = frame.name;
      const detail = document.createElement("small");
      detail.textContent = `${frame.slots} FOTO · PILIHANMU`;
      button.append(sample, name, detail);
    }
    button.addEventListener("click", () => {
      chosenFrame = key;
      container.querySelectorAll("button").forEach(item => item.classList.toggle("active", item.dataset.frame === key));
    });
    return button;
  }));
}

async function beginSession(mode, frame = chosenFrame) {
  discardClip();
  sessionMode = mode;
  chosenFrame = frame;
  sessionLimit = mode === "framed" ? frameInfo[frame].slots : 5;
  shots = [];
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
  shots.push({ data: captureCanvas.toDataURL("image/jpeg", .9), filter: chosenFilter });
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

async function renderPreview() {
  if (!shots.length) return;
  const frame = frameInfo[chosenFrame];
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
  context.textAlign = "center";
  context.fillStyle = frame.accent;
  context.font = "26px Georgia";
  context.fillText("✦", width / 2, 57);
  context.fillStyle = "#f4eadb";
  context.font = "italic 42px Georgia";
  context.fillText(frame.name === "Stardust" ? "your year in stars" : `under the ${frame.name.toLowerCase()}`, width / 2, 111);
  context.fillStyle = `${frame.accent}cc`;
  context.font = "12px Arial";
  context.fillText("A LITTLE GALAXY OF MEMORIES  ·  2026", width / 2, 142);

  const images = await Promise.all(shots.map(shot => loadImage(shot.data)));
  images.forEach((image, index) => {
    const inset = 36;
    const y = headerHeight + index * slotHeight;
    context.fillStyle = "rgba(255,255,255,.09)";
    context.fillRect(inset - 5, y - 5, width - (inset * 2) + 10, slotHeight - 14);
    context.save();
    context.beginPath();
    context.rect(inset, y, width - inset * 2, slotHeight - 24);
    context.clip();
    context.filter = filters[chosenFilter].css;
    const scale = Math.max((width - inset * 2) / image.width, (slotHeight - 24) / image.height);
    const drawWidth = image.width * scale;
    const drawHeight = image.height * scale;
    context.drawImage(image, (width - drawWidth) / 2, y + ((slotHeight - 24) - drawHeight) / 2, drawWidth, drawHeight);
    context.restore();
  });
  if (stickers.length) {
    context.textAlign = "right";
    context.font = "34px Georgia";
    context.fillStyle = frame.accent;
    context.fillText(stickers.join("  "), width - 38, headerHeight - 17);
  }
  context.textAlign = "center";
  context.fillStyle = frame.accent;
  context.font = "17px Georgia";
  context.fillText("✧  THE END OF A YEAR, THE START OF A STORY  ✧", width / 2, canvas.height - 63);
  context.fillStyle = "#d6cede";
  context.font = "12px Arial";
  context.fillText("STARS PHOTOBOOTH  ·  DECEMBER 2026", width / 2, canvas.height - 39);
}

async function renderEditor() {
  releaseCamera();
  renderFrameChoices(document.querySelector("#editorFrames"), chosenFrame, true);
  renderFilters();
  document.querySelector("#photoStrip").replaceChildren(...shots.map((shot, index) => {
    const image = document.createElement("img");
    image.src = shot.data;
    image.alt = `Foto ${index + 1}`;
    return image;
  }));
  document.querySelector("#downloadClipButton").disabled = !clipUrl;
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
  renderFrameChoices(document.querySelector("#frameScreen .frame-picker"), chosenFrame);
  showScreen("frames");
});
document.querySelector("#backToChoices").addEventListener("click", () => showScreen("choice"));
document.querySelector("#frameContinue").addEventListener("click", () => beginSession("framed", chosenFrame));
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
