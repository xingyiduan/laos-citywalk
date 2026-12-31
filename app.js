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
  `<b class="travel">${r.bike ? "骑行" : "步行"}</b> ${r.fast ? "Citywalk 优化" : sources[r.id] ? "<em>" + sources[r.id][0] + "</em>" : "Citywalk 精选"}`;
const meta = (r) =>
  category(r) +
  "　" +
  (roads[r.id + (r.fast ? "fast" : "")][0] / 1000).toFixed(1) +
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
        <b>${fast ? "少绕路" : route.oldTown || route.id === "mekong" ? "LP 原书顺序" : "LP 选段顺序"} · ${(length / 1000).toFixed(1)} km</b>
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
      <small>两版均含 ${points.length} 站 · 短线缩短约 ${saved} 米，由 Citywalk 调整顺序</small>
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
    <p>书页画的是游览示意图，最后还车步行。这里保留 21 站的顺序，由 OSRM 按 OpenStreetMap 的自行车路网串起所有点，连最后一段也按骑行计算。Google Maps 负责显示地图。</p>
    <p>第 11 站凯旋门需要折返，第 21 站酒吧的公开地址又比书图更靠西，最后一段约 1.4 公里。只想看河景，可在第 20 站还车后就近步行到河边。点地图上的「停靠顺序」可对照各站位置，虚线不代表可通行道路。</p></details>`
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
            <button class="photo" data-index="${i}" aria-label="放大照片 · ${p.photo.caption}">
              <img loading="lazy" src="photos/${p.photo.id}.jpg" alt="${p.photo.caption}">
              <span>${p.photo.caption} ↗</span>
            </button>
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
      p.uncertain ? p.en + " Vientiane Laos" : p.lat + "," + p.lng,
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
      '<button class="primary" id="navigate">规划' +
      mode +
      '路线</button><button class="secondary" id="arrived">' +
      (visited.has(p.id) ? "取消到访" : "标记到访") +
      "</button>" +
      (next ? '<button class="secondary" id="next">下一站</button>' : "") +
      '<a class="source" href="https://www.google.com/maps/dir/?api=1&travelmode=' +
      (route.bike ? "bicycling" : "walking") +
      "&destination=" +
      q +
      '" target="_blank" rel="noopener">Google Maps</a>' +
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
    $("navigate").onclick = () => navigate(p);
    $("arrived").onclick = () => {
      if (visited.has(p.id)) visited.delete(p.id);
      else visited.add(p.id);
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
        googleMap.road(roads[roadKey][1], false);
        overview();
        routeNotice(roads[roadKey][0]);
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
    if (selected) select(selected, true);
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
      googleMap.fit(
        points.map(coords).concat(showRoad ? roads[roadKey][1] : []),
      );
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
      "沿道路" +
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
      googleMap.road(
        showRoad ? roads[roadKey][1] : points.map(coords),
        !showRoad,
      );
      $("fullroute").textContent = showRoad ? "停靠顺序" : "全程道路";
      if (showRoad) routeNotice(roads[roadKey][0]);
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
  function locate() {
    if (!map && !googleMap) {
      status("地图加载中，请稍候");
      return;
    }
    if (!navigator.geolocation) {
      status("当前浏览器无法使用定位。");
      return;
    }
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
      if (following) googleMap.focus(current);
    } else {
      if (!userMarker) {
        userMarker = L.marker(current, {
          icon: L.divIcon({
            className: "",
            html: '<div class="userdot"></div>',
            iconSize: [19, 19],
            iconAnchor: [9, 9],
          }),
          zIndexOffset: 1000,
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
        map.setView(current, Math.max(map.getZoom(), 16), {
          animate: false,
        });
    }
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
    if (routeRequest) routeRequest.abort();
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
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const res = await fetch(address, { signal: controller.signal });
      if (!res.ok) throw Error("route");
      const data = await res.json();
      const route = data.routes[0];
      if (!route.geometry) throw Error("route");
      if (routeRequest !== controller) return;
      activePath = route.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
      drawNavigation(activePath);
      $("navstatus").textContent =
        "去 " +
        p.cn +
        " · " +
        (route.distance / 1000).toFixed(2) +
        " km · 约 " +
        Math.max(1, Math.round(route.duration / 60)) +
        " 分钟";
      const directionList = route.legs.flatMap((leg) =>
        leg.steps.map(instruction),
      );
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
    if (showRoad) routeNotice(roads[roadKey][0]);
    else status("虚线连接各停靠点，点击地点可规划实际道路。");
  };
  init();
  return () => {
    routeRequest?.abort();
    routeRequest = null;
    if (watch !== undefined) navigator.geolocation.clearWatch(watch);
    disposed = true;
    authFailure = null;
    googleMap?.remove();
    map?.remove();
  };
}
