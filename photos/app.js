const $ = (id) => document.getElementById(id);

function setText(id, value, fallback = "未保留") {
  const node = $(id);
  if (node) node.textContent = value === undefined || value === null || value === "" ? fallback : value;
}

function formatDate(date) {
  if (!date) return "未保留";
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric", month: "long", day: "numeric", weekday: "long", timeZone: "Asia/Shanghai",
  }).format(new Date(`${date}T12:00:00+08:00`));
}

function formatCoordinate(value, positive, negative) {
  if (!Number.isFinite(value)) return "未保留";
  return `${Math.abs(value).toFixed(5)}° ${value >= 0 ? positive : negative}`;
}

function countdown() {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Shanghai" }));
  const next = new Date(now);
  next.setHours(23, 0, 0, 0);
  if (next <= now) next.setDate(next.getDate() + 1);
  const seconds = Math.max(0, Math.floor((next - now) / 1000));
  setText("countdown", [Math.floor(seconds / 3600), Math.floor((seconds % 3600) / 60), seconds % 60]
    .map((x) => String(x).padStart(2, "0")).join(":"));
}

function render(photo) {
  document.title = `${photo.title} · 每日一张`;
  $("hero-image").src = photo.image;
  $("hero-image").hidden = false;
  $("hero-image").classList.toggle("is-portrait", photo.height > photo.width);
  $("hero-image").alt = `${photo.place || photo.albumLocation || "旅途"}的旅行照片`;

  setText("kicker", photo.kicker, "DAILY FRAME");
  setText("title", photo.title);
  setText("description", photo.description);
  setText("location-line", [photo.country, photo.province, photo.city].filter((value) => value && value !== "未保留").join(" · "));
  setText("hero-date", `${formatDate(photo.takenDate)} ${photo.takenTime || ""}`);
  setText("hero-place", photo.place || photo.albumLocation);
  setText("place-heading", [photo.place, photo.city, photo.country].filter((value, index, list) => value && value !== "未保留" && list.indexOf(value) === index).join(" · "));
  setText("archive-label", selectedArchiveDate ? "ARCHIVE PHOTO · 历史照片" : "TODAY'S PHOTO · 今日照片");

  setText("taken-date", formatDate(photo.takenDate));
  setText("taken-time", photo.takenTime);
  setText("timezone", photo.timezone);
  setText("album-location", photo.albumLocation);
  setText("location-confidence", photo.place !== photo.albumLocation ? photo.place : "", "");
  setText("english-line", photo.englishLine, "A photograph is a quiet way of saying: this mattered.");
  setText("line-translation", photo.lineTranslation, "照片是一种安静的表达：这一刻很重要。");
  setText("camera", photo.camera);
  setText("lens", photo.lens);
  setText("resolution", [photo.resolution, photo.aspectRatio].filter(Boolean).join(" · "));
  setText(
    "original-resolution",
    [photo.originalFileName, photo.originalResolution, photo.originalFileSize].filter(Boolean).join(" · "),
    "原始文件信息未保留",
  );
  setText("focal-length", photo.focalLength);
  setText("aperture", photo.aperture);
  setText("shutter-speed", photo.shutterSpeed);
  setText("iso", photo.iso);
  setText("source", photo.source);
  setText("location-note", photo.locationPrecision);

  const hasGps = Number.isFinite(photo.latitude) && Number.isFinite(photo.longitude);
  const mapLocation = hasGps ? photo : photo.mapReference;
  const latitude = mapLocation?.latitude, longitude = mapLocation?.longitude;
  setText("map-place", mapLocation?.label || photo.place || photo.albumLocation);
  setText("detail-label", hasGps ? "拍摄坐标" : "国家或地区参考范围，非拍摄 GPS");
  setText("map-precision", [photo.locationPrecision, mapLocation?.note].filter(Boolean).join(" "));
  setText("latitude", formatCoordinate(latitude, "N", "S"));
  setText("longitude", formatCoordinate(longitude, "E", "W"));
  $("map-reference-source").hidden = !mapLocation?.sourceUrl;
  if (mapLocation?.sourceUrl) $("map-reference-source").href = mapLocation.sourceUrl;
  else $("map-reference-source").removeAttribute("href");

  const hasMap = Number.isFinite(latitude) && Number.isFinite(longitude);
  document.querySelector(".maps-section").hidden = !hasMap;
  if (hasMap) {
    const marker = `${latitude}%2C${longitude}`;
    $("world-map").src = `https://www.openstreetmap.org/export/embed.html?bbox=-180%2C-55%2C180%2C80&layer=mapnik&marker=${marker}`;
    const longitudeSpan = mapLocation?.longitudeSpan || 0.22;
    const latitudeSpan = mapLocation?.latitudeSpan || 0.16;
    const bbox = [longitude - longitudeSpan, latitude - latitudeSpan, longitude + longitudeSpan, latitude + latitudeSpan].join("%2C");
    $("detail-map").src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${marker}`;
  } else {
    $("world-map").removeAttribute("src");
    $("detail-map").removeAttribute("src");
  }
}

countdown();
setInterval(countdown, 1000);

let loadedEdition = null;
let loadedMetadata = null;
let loading = false;
let loadedImageUrl = null;
let selectedArchiveDate = /^\d{4}-\d{2}-\d{2}$/.test(new URLSearchParams(location.search).get("date") || "")
  ? new URLSearchParams(location.search).get("date")
  : null;
let archiveIndex = null;
let calendarMonth = null;

function monthKey(date) {
  return date.slice(0, 7);
}

function shiftMonth(value, delta) {
  const [year, month] = value.split("-").map(Number);
  const shifted = new Date(Date.UTC(year, month - 1 + delta, 1));
  return `${shifted.getUTCFullYear()}-${String(shifted.getUTCMonth() + 1).padStart(2, "0")}`;
}

function renderCalendar() {
  if (!archiveIndex || !calendarMonth) return;
  const available = new Set(archiveIndex.dates);
  const [year, month] = calendarMonth.split("-").map(Number);
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const firstWeekday = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
  const grid = $("calendar-grid");
  grid.replaceChildren();
  setText("calendar-month", `${year}年 ${month}月`);
  setText("calendar-range", `${archiveIndex.firstDate} 起 · 已发布 ${archiveIndex.dates.length} 张`);

  for (let index = 0; index < firstWeekday; index++) {
    const blank = document.createElement("span");
    blank.className = "calendar-day blank";
    grid.append(blank);
  }
  for (let day = 1; day <= days; day++) {
    const date = `${calendarMonth}-${String(day).padStart(2, "0")}`;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "calendar-day";
    button.textContent = String(day);
    button.disabled = !available.has(date);
    button.setAttribute("aria-label", available.has(date) ? `查看 ${date} 的照片` : `${date} 尚无已发布照片`);
    if (available.has(date)) {
      button.classList.add("available");
      button.addEventListener("click", () => selectArchiveDate(date));
    }
    if (date === selectedArchiveDate) button.classList.add("selected");
    if (date === archiveIndex.today) button.classList.add("today");
    grid.append(button);
  }

  $("calendar-prev").disabled = calendarMonth <= monthKey(archiveIndex.firstDate);
  $("calendar-next").disabled = calendarMonth >= monthKey(archiveIndex.lastDate);
}

async function openCalendar() {
  const dialog = $("calendar-dialog");
  if (!archiveIndex) {
    const response = await fetch(`/photos/data/archive.json?v=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) return;
    archiveIndex = await response.json();
  }
  calendarMonth = monthKey(selectedArchiveDate || archiveIndex.lastDate);
  renderCalendar();
  if (!dialog.open) dialog.showModal();
}

function selectArchiveDate(date) {
  selectedArchiveDate = date;
  const url = new URL(location.href);
  url.searchParams.set("date", date);
  history.pushState({ date }, "", url);
  $("calendar-dialog").close();
  loadedEdition = null;
  loadPhoto();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function returnToToday(push = true) {
  selectedArchiveDate = null;
  const url = new URL(location.href);
  url.searchParams.delete("date");
  if (push) history.pushState({}, "", url);
  if ($("calendar-dialog").open) $("calendar-dialog").close();
  loadedEdition = null;
  loadPhoto();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showUnavailable(message) {
  loadedEdition = null;
  loadedMetadata = null;
  $("hero-image").hidden = true;
  if (loadedImageUrl) URL.revokeObjectURL(loadedImageUrl);
  loadedImageUrl = null;
  setText("title", "今日照片待补充");
  setText("location-line", "暂不重复播放历史照片");
  setText("hero-date", "", "");
  setText("hero-place", "", "");
  setText("description", message);
  document.querySelector(".primary-facts").hidden = true;
  document.querySelector(".technical-details").hidden = true;
  document.querySelector(".daily-english").hidden = true;
  document.querySelector(".source-note").hidden = true;
  document.querySelector(".maps-section").hidden = true;
  setText("place-heading", "资料核对完成后恢复展示");
}

async function loadPhoto() {
  if (loading) return;
  loading = true;
  try {
    // Retry once if 23:00 falls between the metadata and image requests.
    for (let attempt = 0; attempt < 2; attempt++) {
      const endpoint = selectedArchiveDate
        ? `/photos/data/${encodeURIComponent(selectedArchiveDate)}.json?v=${Date.now()}`
        : `/photos/data/today.json?v=${Date.now()}`;
      const response = await fetch(endpoint, { cache: "no-store" });
      if (!response.ok) throw new Error("今日尚无可读取的已核验新照片，请稍后再试。");
      const photo = await response.json();
      if (!photo.takenDate || !photo.takenTime || !photo.albumLocation) throw new Error("这张照片的日期、时间或定位待核对，暂不展示。");
      const metadata = JSON.stringify(photo);
      if (photo.edition === loadedEdition && metadata === loadedMetadata) return;
      let imageUrl;
      try {
        const imageResponse = await fetch(photo.image, { cache: "no-store" });
        if (imageResponse.status === 409 && attempt === 0) continue;
        if (!imageResponse.ok) throw new Error("高清照片暂时无法读取，请稍后再试。");
        imageUrl = URL.createObjectURL(await imageResponse.blob());
        const image = new Image();
        await new Promise((resolve, reject) => {
          image.onload = resolve;
          image.onerror = () => reject(new Error("高清照片暂时无法读取，请稍后再试。"));
          image.src = imageUrl;
        });
      } catch (error) {
        if (imageUrl) URL.revokeObjectURL(imageUrl);
        if (attempt === 0) continue;
        throw error;
      }
      document.querySelector(".primary-facts").hidden = false;
      document.querySelector(".technical-details").hidden = false;
      document.querySelector(".daily-english").hidden = false;
      document.querySelector(".source-note").hidden = false;
      render({ ...photo, image: imageUrl });
      if (loadedImageUrl) URL.revokeObjectURL(loadedImageUrl);
      loadedImageUrl = imageUrl;
      loadedEdition = photo.edition;
      loadedMetadata = metadata;
      return;
    }
  } catch (error) {
    showUnavailable(error.message);
  } finally {
    loading = false;
  }
}

loadPhoto();
setInterval(() => { if (!selectedArchiveDate) loadPhoto(); }, 60_000);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && !selectedArchiveDate) loadPhoto();
});
$("calendar-open").addEventListener("click", openCalendar);
$("calendar-close").addEventListener("click", () => $("calendar-dialog").close());
$("calendar-prev").addEventListener("click", () => { calendarMonth = shiftMonth(calendarMonth, -1); renderCalendar(); });
$("calendar-next").addEventListener("click", () => { calendarMonth = shiftMonth(calendarMonth, 1); renderCalendar(); });
$("calendar-today").addEventListener("click", () => returnToToday());
$("calendar-dialog").addEventListener("click", (event) => {
  if (event.target === $("calendar-dialog")) $("calendar-dialog").close();
});
window.addEventListener("popstate", () => {
  const date = new URLSearchParams(location.search).get("date");
  selectedArchiveDate = /^\d{4}-\d{2}-\d{2}$/.test(date || "") ? date : null;
  loadedEdition = null;
  loadPhoto();
});
