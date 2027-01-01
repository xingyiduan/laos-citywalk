const page = document.getElementById("page");
const cityPhoto = {
  lp: "lp.jpg",
  v: "v.jpg",
  bkk: "photos/30.jpg",
  cnx: "photos/41.jpg",
  sgn: "photos/53.jpg",
  han: "photos/58.jpg",
};
const coverCredits = [30, 41, 53, 58]
  .map((id) => {
    const { photo, cn } = places[id];
    return `<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(photo.file)}">${cn} · ${photo.author}</a> · <a href="https://creativecommons.org/${photo.license}/">CC ${photo.license.split("/")[1].toUpperCase()} ${photo.license.split("/")[2]}</a><br>`;
  })
  .join("");
const cityRoutes = (city) => routes.filter((r) => r.city === city);
const category = (r) =>
  `<b class="travel">${r.bike ? "骑行" : "步行"}</b> ${r.fast ? "Citywalk 优化" : sources[r.id] ? "<em>" + sources[r.id][0] + "</em>" : (r.badge ? `<em class="author-badge">${r.badge}</em>` : "Citywalk 精选")}`;
const meta = (r, distance) =>
  category(r) +
  "　" +
  (distance == null ? "约 " : "") +
  ((distance ?? roads[r.id + (r.fast ? "fast" : "")][0]) / 1000).toFixed(1) +
  " km　·　" +
  r.time +
  "　·　" +
  r.stops.length +
  " 站";
let dispose;
function render() {
  dispose?.();
  dispose = null;
  const [key, id, variant] = location.hash.slice(1).split("/");
  const city = Object.hasOwn(cities, key) ? key : null;
  const original =
    city === "lp" && id === "lpwalkbank"
      ? oldTownRoute(true)
      : cityRoutes(city).find((r) => r.id === id);
  const country = countries.find((c) => c[2].includes(city));
  const fast = original && shorter[id] && variant === "short";
  const route = fast
    ? {
        ...original,
        fast: true,
        desc: original.fastDesc,
        stops: shorter[id].map((n, i) => ({
          ...original.stops[n],
          originalId: n + 1,
          id: i + 1,
        })),
      }
    : original;
  document.getElementById("nav").innerHTML =
    '<a href="#">东南亚</a>' +
    (city
      ? ` / <a href="#country-${country[1]}">${country[0]}</a> / <a href="#${city}">${cities[city][0]}</a>`
      : "");
  document.title =
    (route?.name || cities[city]?.[0] || "东南亚城市漫游") + " · Citywalk";
  usage.view(city ? "#" + city + (route ? "/" + route.id + (fast ? "/short" : "") : "") : "", document.title, cities[city]?.[0], route?.name);
  page.className = route ? "trip" : "browse";
  window.scrollTo(0, 0);
  if (route) {
    page.replaceChildren(
      document.getElementById("trip").content.cloneNode(true),
    );
    dispose = openRoute(route);
    return;
  }
  if (!city) {
    page.innerHTML =
      '<h1>想去哪里走走？</h1><div class="country-links">' +
      countries
        .map(([cn, en]) => `<a href="#country-${en}">${cn}</a>`)
        .join("") +
      "</div>" +
      countries
        .map(
          ([cn, en, keys]) =>
            `<h2 id="country-${en}">${cn} <small>${en}</small></h2><div class="grid">` +
            keys
              .map((k) => [k, cities[k]])
              .map(
                ([k, [name, en]]) =>
                  '<a class="city" href="#' +
                  k +
                  '"><img alt="" src="' +
                  cityPhoto[k] +
                  '"><div><small>' +
                  en +
                  "</small><h2>" +
                  name +
                  "</h2></div><b>" +
                  cityRoutes(k).length +
                  " 条路线</b></a>",
              )
              .join("") +
            "</div>",
        )
        .join("") +
      "<footer><details><summary>照片与地图来源</summary>" +
      coverCredits +
      '<a href="https://commons.wikimedia.org/wiki/File:Luang_Prabang_banner_Bank_of_Mekong_river.jpg">琅勃拉邦 · Axel / Jjtkk</a> · <a href="https://creativecommons.org/licenses/by/2.5/">CC BY 2.5</a><br><a href="https://commons.wikimedia.org/wiki/File:Vientiane_(Laos)_banner_Pha_That_Luang.jpg">万象 · Benh LIEU SONG / Jjtkk</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a><br>路线数据 © OpenStreetMap contributors · OSRM / FOSSGIS</details></footer>';
    if (countries.some((c) => key === "country-" + c[1]))
      document.getElementById(key).scrollIntoView();
    return;
  }
  page.innerHTML =
    '<div class="hero"><img src="' +
    cityPhoto[city] +
    '" alt=""><h1>' +
    cities[city][0] +
    "<small>" +
    cities[city][1] +
    "</small></h1></div><h2>经典路线</h2>" +
    cityRoutes(city)
      .map(
        (r) =>
          '<a class="card" href="#' +
          city +
          "/" +
          r.id +
          '"><small>' +
          meta(r) +
          (shorter[r.id] ? " · 可切换短线" : "") +
          "</small><h2>" +
          r.name +
          "</h2><p>" +
          r.desc.split("。")[0] +
          "。</p><strong>" +
          r.stops[0].cn +
          "　至　" +
          (r.oldTown ? "Dyen Sabai 或 Utopia 旧址" : r.stops.at(-1).cn) +
          "</strong></a>",
      )
      .join("") +
    '<footer><a href="#">返回目的地 · 查看照片与地图来源</a></footer>';
}
window.addEventListener("hashchange", render);
render();
function setLocationBearing(el, bearing) {
  if (!el) return;
  el.classList.toggle("has-bearing", Number.isFinite(bearing));
  if (Number.isFinite(bearing)) el.style.setProperty("--bearing", bearing + "deg");
}
function openRoute(route) {
  const points = route.stops;
  const roadKey = route.id + (route.fast ? "fast" : "");
  const original = route.oldTown
    ? oldTownRoute(route.bank)
    : routes.find((r) => r.id === route.id);
  const source = sources[route.id];
  function variants() {
    if (!source) return "";
    const choices = [false, true].map((fast) => {
      const length = roads[route.id + (fast ? "fast" : "")][0];
      const first = original.stops[fast ? shorter[route.id][0] : 0];
      return `<a href="#${route.city}/${route.id}${fast ? "/short" : ""}" ${fast === !!route.fast ? 'aria-current="true"' : ""}>
        <b>${fast ? "少绕路" : route.oldTown || route.id === "mekong" ? "LP 原书顺序" : "LP 选段顺序"} · 约 ${(length / 1000).toFixed(1)} km</b>
        <span>从${first.cn}出发</span></a>`;
    });
    const saved =
      Math.round((roads[route.id][0] - roads[route.id + "fast"][0]) / 10) * 10;
    const endings = route.oldTown
      ? `<div class="ends" aria-label="选择终点">
      <a href="#lp/lpwalk${route.fast ? "/short" : ""}" ${!route.bank ? 'aria-current="true"' : ""}>过河 · Dyen Sabai</a>
      <a href="#lp/lpwalkbank${route.fast ? "/short" : ""}" ${route.bank ? 'aria-current="true"' : ""}>不过河 · Utopia 旧址</a>
      </div><small>${route.bank ? "原书第 12、13 站 · Utopia 已停业，可在 Lao Lao Garden 结束。" : "原书第 11 站 · 按季节性竹桥可通行计算，过河前请现场确认。"}</small>`
      : "";
    return (
      endings +
      `<div class="variants">${choices.join("")}</div>
      <small>两版均含 ${points.length} 站 · 按 OSRM 估算短线少约 ${saved} 米，实际以地图为准</small>
      <div class="route-credit">${source[2] ? `来源 · <a href="${source[2]}" target="_blank" rel="noopener">${source[1]} ↗</a>` : source[1]}</div>`
    );
  }
  const mode = route.bike ? "骑行" : "步行";
  const storageKey = route.oldTown
    ? "visited-lpwalk"
    : route.id === "mekong"
      ? "vientiane-visited"
      : "visited-" + route.id;
  document.getElementById("intro").innerHTML =
    "<small>" +
    meta(route) +
    "</small><h1>" +
    route.name +
    "</h1>" +
    variants() +
    "<p>" +
    route.desc.split("\n\n")[0] +
    "</p>" +
    (route.fast
      ? ""
      : "<details><summary>沿途怎么逛</summary><p>" +
        route.desc.split("\n\n").slice(1).join("</p><p>") +
        "</p></details>") +
    (route.id === "mekong" && !route.fast
      ? `<details><summary>为什么比原书的 5 公里长？</summary>
    <p>书页画的是游览示意图，最后还车步行。这里保留 21 站的顺序，按自行车路网串起所有点，连最后一段也按骑行计算。</p>
    <p>第 11 站凯旋门需要折返，第 21 站酒吧的公开地址又比书图更靠西，备用路线最后一段约 1.4 公里。只想看河景，可在第 20 站还车后就近步行到河边。点地图上的「停靠顺序」可对照各站位置，虚线不代表可通行道路。</p></details>`
      : "");
  const viewer = document.createElement("dialog");
  viewer.className = "viewer";
  viewer.setAttribute("aria-label", "实景照片与署名");
  page.append(viewer);
  function showPhoto(photo) {
    const license = photo.license.startsWith("publicdomain")
      ? "CC0 1.0"
      : "CC " +
        photo.license.split("/")[1].toUpperCase() +
        " " +
        photo.license.split("/")[2];
    viewer.innerHTML = `<form method="dialog"><button>关闭</button></form>
      <img src="photos/${photo.id}.jpg" alt="${photo.caption}">
      <strong>${photo.caption}</strong><br>
      <small>摄影 ▸ ${photo.author} · <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(photo.file)}" target="_blank" rel="noopener">Wikimedia Commons</a> · <a href="https://creativecommons.org/${photo.license}/" target="_blank" rel="noopener">${license}</a></small>`;
    viewer.showModal();
  }
  const $ = (id) => document.getElementById(id);
  let googleMap,
    disposed = false;
  let selected = 0,
    map,
    userMarker,
    accuracy,
    current,
    watch,
    navLine,
    routeRequest,
    fullLine,
    overviewLine,
    showRoad = true,
    following = false;
  const fullRequest = new AbortController();
  let road = roads[roadKey],
    provider = "OSRM",
    googleNav = false;
  let firstLegInfo = "",
    routeWarnings = [],
    navWarnings = [],
    fallbackReason = "";
  function routingInfo() {
    const warnings = [...new Set([...routeWarnings, ...navWarnings])];
    $("routingInfo").textContent = [firstLegInfo, fallbackReason, ...warnings]
      .filter(Boolean)
      .join(" ");
  }
  function setRoad(result, reason = "") {
    road = result ? [result.distance, result.path] : roads[roadKey];
    provider = result ? "Google Routes" : "OSRM";
    fallbackReason = reason;
    routeWarnings = result?.warnings || [];
    $("intro").querySelector("small").innerHTML = meta(route, road[0]);
    if (route.id === "atelier") {
      const firstLeg = result?.legs[0] ?? 563;
      firstLegInfo =
        "Le Trio → Her Works · " +
        provider +
        " 约 " +
        Math.round(firstLeg) +
        " 米。";
    }
    routingInfo();
  }
  async function loadRoad() {
    let result,
      reason = "";
    try {
      result = await googleRoad(
        points.map(coords),
        route.bike,
        false,
        fullRequest.signal,
      );
    } catch (error) {
      reason = "Google Routes " + error.message + "，使用 OSRM 备用路线。";
    }
    if (disposed || !googleMap || fullRequest.signal.aborted) return;
    setRoad(result, reason);
    if (showRoad) googleMap.road(road[1], false);
    if (!routeRequest && !following && !activePath && showRoad && !current) {
      if (!expanded) overview();
      routeNotice(road[0]);
    }
  }
  let visited = new Set();
  const progressId = (p) => p.book || p.originalId || p.id;
  let otherBranch = [];
  try {
    const savedIds = new Set(
      JSON.parse(localStorage.getItem(storageKey) || "[]"),
    );
    if (route.oldTown)
      otherBranch = [...savedIds].filter(
        (id) => !points.some((p) => progressId(p) === id),
      );
    visited = new Set(
      points.filter((p) => savedIds.has(progressId(p))).map((p) => p.id),
    );
  } catch {}
  const save = () => {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify(
          [...visited]
            .map((id) => progressId(points[id - 1]))
            .concat(otherBranch),
        ),
      );
    } catch {}
  };
  const markers = [];
  const coords = (p) => [p.lat, p.lng];
  const label = (p) => p.cn;
  function renderList() {
    $("progress").textContent =
      "已到访 " + visited.size + " / " + points.length;
    $("list").innerHTML = points
      .map(
        (p, i) =>
          `<article class="stop${selected === i ? " highlighted" : ""}">
            <button class="poi${selected === i ? " active" : ""}" data-index="${i}" ${selected === i ? 'aria-current="step"' : ""}>
              <span class="names"><span class="num ${visited.has(p.id) ? "done" : ""}">${visited.has(p.id) ? "✓" : p.id}</span>
              <strong>${label(p)}</strong> ${p.book === 13 ? '<span class="tag">已停业</span>' : p.uncertain ? '<span class="tag">待核对</span>' : ""}
              <small>${p.en}${p.book ? " · 原书 " + p.book : ""}</small></span>
              ${p.slot ? `<span class="visit-time">${p.slot}${p.highlight ? "<b>★ 推荐</b>" : ""}</span>` : ""}
              <span class="desc">${p.description}</span>
            </button>
            ${p.photo ? `<button class="photo" data-index="${i}" aria-label="放大照片 · ${p.photo.caption}">
              <img loading="lazy" src="photos/${p.photo.id}.jpg" alt="${p.photo.caption}">
              <span>${p.photo.caption} ↗</span>
            </button>` : ""}
          </article>`,
      )
      .join("");
    $("list")
      .querySelectorAll(".poi")
      .forEach(
        (b) => (b.onclick = () => select(Number(b.dataset.index), true)),
      );
    $("list")
      .querySelectorAll(".photo")
      .forEach(
        (b) => (b.onclick = () => showPhoto(points[b.dataset.index].photo)),
      );
  }
  function pin(p, i) {
    return L.divIcon({
      className: "",
      html:
        '<span class="pin ' +
        (p.uncertain ? "pending " : "") +
        (selected === i ? "active" : "") +
        '">' +
        (visited.has(p.id) ? "✓" : p.id) +
        "</span>",
      iconSize: [27, 27],
      iconAnchor: [13 - (p.offsetX || 0), 13],
    });
  }
  let expanded = false;
  function select(i, fromList = false) {
    if (fromList) usage.event("poi_open", { poi_name: points[i].cn, stop_number: i + 1 });
    if (selected !== i) $("stopnav").click();
    selected = i;
    renderList();
    if (fromList) expanded = true;
    if (expanded) renderActions();
    if (fromList) $("list").children[i].scrollIntoView({ block: "start" });
    if (!map && !googleMap) return;
    if (googleMap) {
      googleMap.update(selected, visited);
      following = false;
      if (fromList) googleMap.focus(coords(points[i]));
      return;
    }
    markers.forEach((marker, j) => {
      marker.setIcon(pin(points[j], j));
      marker.setZIndexOffset(j === i ? 500 : 0);
    });
    following = false;
    if (fromList) {
      map.setView(coords(points[i]), Math.max(map.getZoom(), 16), {
        animate: false,
      });
    }
  }
  function updateDistance() {
    if (!current || !$("distance")) return;
    const metres = Math.round(
      L.latLng(current).distanceTo(coords(points[selected])),
    );
    $("distance").textContent =
      "距我直线 " +
      (metres >= 1000 ? (metres / 1000).toFixed(1) + " km" : metres + " m");
  }
  function renderActions() {
    const p = points[selected],
      next = points[selected + 1];
    const q = encodeURIComponent(
      p.searchName || (p.uncertain ? p.en + " Vientiane Laos" : p.lat + "," + p.lng),
    );
    const row = $("list").children[selected];
    row
      .querySelector(".names")
      .insertAdjacentHTML("beforeend", '<small id="distance"></small>');
    updateDistance();
    const actions = document.createElement("div");
    actions.className = "actions";
    row.after(actions);
    actions.innerHTML =
      `<a class="secondary primary" id="google-navigation" href="https://www.google.com/maps/dir/?api=1&dir_action=navigate&travelmode=${route.bike ? "bicycling" : "walking"}&destination=${q}" target="_blank" rel="noopener">打开 Google 地图导航</a>` +
      '<button class="secondary" id="arrived">' +
      (visited.has(p.id) ? "取消到访" : "标记到访") +
      "</button>" +
      (next ? '<button class="secondary" id="next">下一站</button>' : "") +
      '<button class="secondary" id="navigate">站内导航</button>' +
      '<a class="source" href="' +
      p.source +
      '" target="_blank" rel="noopener">资料</a>';
    if (p.slot && p.id !== 4 && p.id !== 8) {
      const shop = document.createElement("a");
      shop.className = "source";
      shop.href =
        "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(p.cn + " Vientiane Laos");
      shop.target = "_blank";
      shop.rel = "noopener";
      shop.textContent = "查看门店";
      actions.append(shop);
    }
    $("google-navigation").onclick = () => usage.event("navigation_request", { poi_name: p.cn, provider: "google_maps" });
    $("navigate").onclick = () => { usage.event("navigation_request", { poi_name: p.cn }); navigate(p); };
    $("arrived").onclick = () => {
      if (visited.has(p.id)) visited.delete(p.id);
      else { visited.add(p.id); usage.event("poi_visit_marked", { poi_name: p.cn }); }
      save();
      select(selected);
    };
    if (next) $("next").onclick = () => select(selected + 1, true);
  }
  function status(message) {
    $("notice").textContent = message;
  }
  async function init() {
    renderList();
    if (!window.L) {
      $("maperror").hidden = false;
      return;
    }
    const key = configuredKey();
    if (key && !googleUnavailable) {
      status("正在加载 Google Maps…");
      try {
        const g = await loadGoogle(key);
        if (disposed) return;
        if (googleUnavailable) throw Error();
        authFailure = () => {
          if (disposed || map) return;
          googleUnavailable = true;
          fallback();
        };
        googleMap = googleView(
          g,
          $("map"),
          points,
          select,
          () => (following = false),
        );
        googleMap.update(selected, visited);
        googleMap.road(road[1], false);
        overview();
        status("正在用 Google Routes 规划全程…");
        loadRoad();
        return;
      } catch {
        if (disposed) return;
        googleUnavailable = true;
      }
    }
    fallback();
  }
  function fallback() {
    if (disposed || map) return;
    fullRequest.abort();
    if (googleNav) $("stopnav").click();
    setRoad(null);
    authFailure = null;
    if (googleMap) {
      googleMap.remove();
      googleMap = null;
    }
    const container = $("map").cloneNode(false);
    container.removeAttribute("style");
    container.removeAttribute("class");
    $("map").replaceWith(container);
    map = L.map("map", { zoomControl: false, preferCanvas: true });
    L.control.zoom({ position: "topright" }).addTo(map);
    const tiles = L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors · <a href="https://routing.openstreetmap.de/about.html">OSRM/FOSSGIS</a> · <a href="https://www.openstreetmap.org/edit#map=16/17.965/102.608">修正地图</a>',
      },
    );
    tiles.addTo(map);
    let tileLoaded = false;
    tiles.on("tileload", () => {
      tileLoaded = true;
    });
    tiles.on("tileerror", () => {
      if (!tileLoaded) status("底图未加载，地点与顺序仍可浏览；请检查网络。");
    });
    overviewLine = L.polyline(points.map(coords), {
      color: "#176b53",
      weight: 4,
      opacity: 0.75,
      dashArray: "7 7",
    }).addTo(map);
    points.forEach((p, i) => {
      const marker = L.marker(coords(p), {
        icon: pin(p, i),
        title: p.id + " " + p.cn,
      }).addTo(map);
      marker.on("click", () => {
        select(i, true);
      });
      markers.push(marker);
    });
    fullRoute(false);
    if (!showRoad) {
      showRoad = true;
      toggleRoad();
    } else overview();
    if (selected) select(selected);
    if (lastFix) updatePosition(lastFix);
    if (activePath) drawNavigation(activePath);
    if (googleUnavailable)
      status("Google 地图暂不可用，已切换至 OpenStreetMap。");
    map.on("dragstart", () => (following = false));
  }
  function overview() {
    if (!map && !googleMap) return;
    following = false;
    if (googleMap) {
      googleMap.fit(points.map(coords).concat(showRoad ? road[1] : []));
      return;
    }
    const bounds = L.latLngBounds(points.map(coords));
    if (showRoad) bounds.extend(fullLine.getBounds());
    map.fitBounds(bounds, {
      paddingTopLeft: [30, 60],
      paddingBottomRight: [40, 55],
      maxZoom: 17,
      animate: false,
    });
  }
  function routeNotice(distance) {
    status(
      provider +
        " · " +
        mode +
        "约 " +
        (distance / 1000).toFixed(1) +
        " km" +
        (route.fast
          ? " · 少绕路"
          : route.id === "mekong"
            ? " · 原书 5 km"
            : ""),
    );
  }
  function fullRoute() {
    const [distance, path] = roads[roadKey];
    fullLine = L.polyline(path, { color: "#146b52", weight: 5 }).addTo(map);
    fullLine.routeDistance = distance;
    map.removeLayer(overviewLine);
    routeNotice(distance);
  }
  function toggleRoad() {
    if (!map && !googleMap) return;
    if (googleMap) {
      showRoad = !showRoad;
      googleMap.road(showRoad ? road[1] : points.map(coords), !showRoad);
      $("fullroute").textContent = showRoad ? "停靠顺序" : "全程道路";
      if (showRoad) routeNotice(road[0]);
      else status("虚线表示停靠顺序");
      overview();
      return;
    }
    if (!fullLine) {
      fullRoute(true);
      return;
    }
    showRoad = !showRoad;
    if (showRoad) {
      map.removeLayer(overviewLine);
      fullLine.addTo(map).bringToBack();
      routeNotice(fullLine.routeDistance);
    } else {
      map.removeLayer(fullLine);
      overviewLine.addTo(map).bringToBack();
      status("虚线表示书中停靠顺序，实际道路可切回绿实线。");
    }
    $("fullroute").textContent = showRoad ? "停靠顺序" : "全程道路";
    overview();
  }
  let lastFix, activePath;
  let compassActive = false, compassTime = 0, compassBearing = null;
  function refreshBearing() {
    const course = lastFix?.coords.heading;
    const bearing = Date.now() - compassTime < 10000 ? compassBearing :
      Number.isFinite(course) && lastFix.coords.speed !== 0 ? course : null;
    if (googleMap) googleMap.heading(bearing);
    else setLocationBearing(userMarker?.getElement()?.querySelector(".userdot"), bearing);
  }
  function onOrientation(event) {
    const ios = event.webkitCompassHeading;
    const heading = Number.isFinite(ios) && ios >= 0 ? ios :
      (event.absolute || event.type === "deviceorientationabsolute") && Number.isFinite(event.alpha) ? -event.alpha : null;
    if (heading === null) return;
    compassBearing = heading + (screen.orientation?.angle ?? window.orientation ?? 0);
    compassTime = Date.now();
    refreshBearing();
  }
  async function startCompass() {
    if (compassActive || !window.DeviceOrientationEvent) return;
    compassActive = true;
    try {
      if (typeof DeviceOrientationEvent.requestPermission === "function" &&
          await DeviceOrientationEvent.requestPermission() !== "granted") return;
      if (disposed) return;
      window.addEventListener("deviceorientationabsolute", onOrientation);
      window.addEventListener("deviceorientation", onOrientation);
    } catch { /* Location still works without compass access. */ }
  }
  function locate() {
    if (!map && !googleMap) {
      status("地图加载中，请稍候");
      return;
    }
    if (!navigator.geolocation) {
      status("当前浏览器无法使用定位。");
      return;
    }
    startCompass();
    if (watch !== undefined) {
      if (current) {
        following = true;
        if (googleMap) googleMap.focus(current, 17);
        else map.setView(current, 17);
      } else status("正在等待手机定位…");
      return;
    }
    status("正在定位，请允许浏览器访问位置。");
    following = true;
    watch = navigator.geolocation.watchPosition(
      updatePosition,
      (err) => {
        if (disposed) return;
        status(
          err.code === 1
            ? "定位权限未开启，请在浏览器设置中允许。"
            : "暂时无法获取定位，请稍后重试。",
        );
        navigator.geolocation.clearWatch(watch);
        watch = undefined;
        following = false;
      },
      { enableHighAccuracy: true, timeout: 16000, maximumAge: 5000 },
    );
  }
  function updatePosition(pos) {
    lastFix = pos;
    current = [pos.coords.latitude, pos.coords.longitude];
    if (disposed) return;
    if (googleMap) {
      googleMap.locate(current, pos.coords.accuracy);
      if (following) googleMap.focus(current, 17);
    } else {
      if (!userMarker) {
        userMarker = L.marker(current, {
          icon: L.divIcon({
            className: "",
            html: '<div class="userdot"></div>',
            iconSize: [19, 19],
            iconAnchor: [9, 9],
          }),
          interactive: false,
          keyboard: false,
          zIndexOffset: 10000,
        }).addTo(map);
        accuracy = L.circle(current, {
          radius: pos.coords.accuracy,
          color: "#2478e5",
          fillOpacity: 0.1,
          weight: 1,
        }).addTo(map);
      }
      userMarker.setLatLng(current);
      accuracy.setLatLng(current).setRadius(pos.coords.accuracy);
      if (following)
        map.setView(current, Math.max(map.getZoom(), 17), {
          animate: false,
        });
    }
    refreshBearing();
    $("location").classList.add("tracking");
    status("位置已更新 · 精度约 " + Math.round(pos.coords.accuracy) + " m");
    updateDistance();
  }
  function instruction(step) {
    const m = step.maneuver,
      road = step.name ? " · " + step.name : "";
    const direction =
      {
        left: "左转",
        right: "右转",
        "slight left": "向左前方",
        "slight right": "向右前方",
        "sharp left": "向左急转",
        "sharp right": "向右急转",
        straight: "直行",
        uturn: "掉头",
      }[m.modifier] || "继续前行";
    const action =
      m.type === "depart"
        ? "出发"
        : m.type === "arrive"
          ? "到达目的地"
          : m.type.includes("roundabout")
            ? "进入环岛" + (m.exit ? "，从第 " + m.exit + " 个出口驶出" : "")
            : direction;
    return (
      action +
      road +
      (step.distance > 0 ? " · " + Math.round(step.distance) + " 米" : "")
    );
  }
  function drawNavigation(path) {
    if (googleMap) {
      googleMap.navigation(path);
      googleMap.fit(path);
      return;
    }
    navLine = L.polyline(path, {
      color: "#2879e1",
      weight: 6,
      opacity: 0.95,
    }).addTo(map);
    map.fitBounds(navLine.getBounds(), { padding: [30, 50], maxZoom: 17 });
  }
  async function navigate(p) {
    if (
      p.book === 11 &&
      !confirm("步行路线可能经过季节性竹桥。请先确认现场通行情况，继续规划？")
    )
      return;
    if (
      p.book === 13 &&
      !confirm("Utopia 已停业，仍要规划到旧址附近的路线吗？")
    )
      return;
    if (!map && !googleMap) return;
    if (
      p.uncertain &&
      !confirm("此地点的旧址或现址仍需核实。按当前参考坐标规划路线？")
    )
      return;
    if (!current) {
      locate();
      status("请先取得当前位置，再点击规划" + mode + "路线。");
      return;
    }
    if (routeRequest) $("stopnav").click();
    const controller = new AbortController();
    routeRequest = controller;
    $("navbox").hidden = false;
    $("navbox").scrollIntoView({ block: "start" });
    $("navstatus").textContent = "正在规划至 " + p.cn + " 的" + mode + "道路…";
    $("directions").textContent = "";
    following = false;
    activePath = null;
    googleMap?.navigation(null);
    if (navLine) {
      map.removeLayer(navLine);
      navLine = null;
    }
    const address =
      "https://routing.openstreetmap.de/routed-" +
      (route.bike ? "bike" : "foot") +
      "/route/v1/driving/" +
      current[1] +
      "," +
      current[0] +
      ";" +
      p.lng +
      "," +
      p.lat +
      "?overview=full&geometries=geojson&steps=true&generate_hints=false";
    let timeout;
    try {
      let plan;
      if (googleMap) {
        try {
          plan = await googleRoad(
            [current, coords(p)],
            route.bike,
            true,
            controller.signal,
          );
        } catch {
          plan = null;
        }
      }
      if (disposed || routeRequest !== controller) return;
      googleNav = !!(plan && googleMap);
      if (!googleNav) {
        $("navstatus").textContent = "正在用 OSRM 规划备用路线…";
        timeout = setTimeout(() => controller.abort(), 20000);
        const res = await fetch(address, { signal: controller.signal });
        if (!res.ok) throw Error("route");
        const data = await res.json(),
          osrm = data.routes?.[0];
        if (!osrm?.geometry || disposed || routeRequest !== controller)
          throw Error("route");
        plan = {
          path: osrm.geometry.coordinates.map(([lng, lat]) => [lat, lng]),
          distance: osrm.distance,
          seconds: osrm.duration,
          instructions: osrm.legs.flatMap((leg) => leg.steps.map(instruction)),
          warnings: [],
        };
      }
      activePath = plan.path;
      navWarnings = plan.warnings;
      routingInfo();
      drawNavigation(activePath);
      $("navstatus").textContent =
        (googleNav ? "Google Routes" : "OSRM 备用") +
        " · 去 " +
        p.cn +
        " · " +
        (plan.distance / 1000).toFixed(2) +
        " km · 约 " +
        Math.max(1, Math.round(plan.seconds / 60)) +
        " 分钟";
      const directionList = plan.instructions;
      $("directions").replaceChildren(
        ...directionList.map((s, i) => {
          const d = document.createElement("div");
          d.textContent = i + 1 + ". " + s;
          return d;
        }),
      );
      status(
        "蓝线为到所选地点的路线，可随时点击我的位置查看自己与路线的关系。",
      );
    } catch (e) {
      if (routeRequest !== controller) return;
      $("navstatus").textContent = "暂时无法获取道路";
      $("directions").textContent =
        "请检查网络，或使用地点下方的 Google Maps 查看导航。";
      status("导航服务暂时不可用，可打开 Google Maps。");
    } finally {
      clearTimeout(timeout);
    }
  }
  $("overview").onclick = overview;
  const toggleMap = $("toggle-map");
  toggleMap.onclick = () => {
    const collapsed = page.classList.toggle("map-collapsed");
    toggleMap.textContent = collapsed ? "展开地图" : "收起地图";
    toggleMap.setAttribute("aria-expanded", String(!collapsed));
    if (!collapsed && map) map.invalidateSize({ pan: false });
  };
  $("fullroute").onclick = toggleRoad;
  $("location").onclick = locate;
  $("reset").onclick = () => {
    if (confirm("清除所有到访记录？")) {
      otherBranch = [];
      visited.clear();
      save();
      select(selected);
    }
  };
  $("stopnav").onclick = () => {
    googleNav = false;
    navWarnings = [];
    routingInfo();
    if (routeRequest) {
      routeRequest.abort();
      routeRequest = null;
    }
    activePath = null;
    googleMap?.navigation(null);
    if (navLine) {
      map.removeLayer(navLine);
      navLine = null;
    }
    $("navbox").hidden = true;
    if (showRoad) routeNotice(road[0]);
    else status("虚线连接各停靠点，点击地点可规划实际道路。");
  };
  init();
  return () => {
    fullRequest.abort();
    routeRequest?.abort();
    routeRequest = null;
    if (watch !== undefined) navigator.geolocation.clearWatch(watch);
    window.removeEventListener("deviceorientationabsolute", onOrientation);
    window.removeEventListener("deviceorientation", onOrientation);
    disposed = true;
    authFailure = null;
    googleMap?.remove();
    map?.remove();
  };
}
