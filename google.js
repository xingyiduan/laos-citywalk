// A site-wide key must be restricted to the hosting origin and Maps JavaScript API.
const siteBrowserKey = "";
const keyName = "laos-citywalk.mapsKey";
let mapsSDK;
let authFailure;
let googleUnavailable = false;
function browserKey() {
  try {
    return localStorage.getItem(keyName) || siteBrowserKey;
  } catch {
    return siteBrowserKey;
  }
}
const settings = document.querySelector("#settings");
document.querySelector("#configure").onclick = () => {
  settings.querySelector("form").reset();
  settings.querySelector("output").textContent = browserKey()
    ? "已配置 Google Maps"
    : "当前使用 OpenStreetMap";
  settings.showModal();
};
settings.querySelector("form").onsubmit = (event) => {
  event.preventDefault();
  try {
    if (event.submitter.id === "clearKey") localStorage.removeItem(keyName);
    else
      localStorage.setItem(
        keyName,
        settings.querySelector("input").value.trim(),
      );
    location.reload();
  } catch {
    settings.querySelector("output").textContent =
      "浏览器禁止本地存储，请允许后重试。";
  }
};
function loadGoogle(key) {
  if (!mapsSDK)
    mapsSDK = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      const timer = setTimeout(reject, 12000);
      window.citywalkReady = () => {
        clearTimeout(timer);
        resolve(window.google.maps);
      };
      window.gm_authFailure = () => {
        googleUnavailable = true;
        clearTimeout(timer);
        reject();
        authFailure?.();
      };
      script.onerror = () => {
        clearTimeout(timer);
        reject();
      };
      script.async = true;
      script.src =
        "https://maps.googleapis.com/maps/api/js?" +
        new URLSearchParams({
          key,
          loading: "async",
          callback: "citywalkReady",
          language: "zh-CN",
          v: "quarterly",
        });
      document.head.append(script);
    });
  return mapsSDK;
}
function googleView(g, element, points, onSelect, onDrag) {
  const map = new g.Map(element, {
    center: { lat: points[0].lat, lng: points[0].lng },
    zoom: 15,
    disableDefaultUI: true,
    zoomControl: true,
    clickableIcons: false,
    gestureHandling: "greedy",
  });
  map.addListener("dragstart", onDrag);
  const position = ([lat, lng]) => ({ lat, lng });
  class Stop extends g.OverlayView {
    constructor(p, i) {
      super();
      this.pos = new g.LatLng(p.lat, p.lng);
      this.el = document.createElement("button");
      this.el.title = p.id + " " + p.cn;
      this.el.onclick = () => onSelect(i, true);
      g.OverlayView.preventMapHitsAndGesturesFrom(this.el);
      this.setMap(map);
    }
    onAdd() {
      this.getPanes().overlayMouseTarget.append(this.el);
    }
    draw() {
      const xy = this.getProjection().fromLatLngToDivPixel(this.pos);
      if (xy)
        Object.assign(this.el.style, {
          position: "absolute",
          left: xy.x - 14 + "px",
          top: xy.y - 14 + "px",
          padding: "0",
        });
    }
    onRemove() {
      this.el.remove();
    }
  }
  const stops = points.map((p, i) => new Stop(p, i));
  const range = new g.Circle({
    strokeWeight: 1,
    strokeColor: "#2478e5",
    fillColor: "#2478e5",
    fillOpacity: 0.1,
    clickable: false,
  });
  const dot = new g.Circle({
    strokeWeight: 2,
    strokeColor: "white",
    fillColor: "#2478e5",
    fillOpacity: 1,
    zIndex: 10,
    clickable: false,
  });
  function resizeDot() {
    dot.setRadius(
      (8 * 156543 * Math.cos((dot.getCenter().lat() * Math.PI) / 180)) /
        2 ** map.getZoom(),
    );
  }
  map.addListener("zoom_changed", () => {
    if (dot.getMap()) resizeDot();
  });
  let road, nav;
  function line(path, color, dashed = false) {
    return new g.Polyline({
      map,
      path: path.map(position),
      strokeColor: color,
      strokeWeight: 5,
      clickable: false,
      strokeOpacity: dashed ? 0 : 1,
      zIndex: color === "#2879e1" ? 2 : 1,
      icons: dashed
        ? [
            {
              icon: { path: "M 0,-1 0,1", strokeOpacity: 1, scale: 3 },
              repeat: "14px",
            },
          ]
        : [],
    });
  }
  return {
    update(selected, visited) {
      stops.forEach(({ el }, i) => {
        const p = points[i];
        el.textContent = visited.has(p.id) ? "✓" : p.id;
        el.className =
          "pin" +
          (p.uncertain ? " pending" : "") +
          (selected === i ? " active" : "");
        el.style.zIndex = selected === i ? "2" : "1";
      });
    },
    focus(coords, zoom = 16) {
      map.setZoom(Math.max(zoom, map.getZoom()));
      map.setCenter(position(coords));
    },
    fit(path) {
      const bounds = new g.LatLngBounds();
      path.forEach((p) => bounds.extend(position(p)));
      map.fitBounds(bounds, { top: 65, bottom: 58, left: 32, right: 44 });
    },
    road(path, dashed) {
      road?.setMap(null);
      road = line(path, "#146b52", dashed);
    },
    navigation(path) {
      nav?.setMap(null);
      nav = path ? line(path, "#2879e1") : null;
    },
    locate(coords, radius) {
      range.setOptions({ map, center: position(coords), radius });
      dot.setOptions({ map, center: position(coords) });
      resizeDot();
    },
    remove() {
      stops.forEach((stop) => stop.setMap(null));
      for (const obj of [road, nav, dot, range]) obj?.setMap(null);
      g.event.clearInstanceListeners(map);
    },
  };
}
