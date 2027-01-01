let mapsSDK;
let authFailure;
let googleUnavailable = false;

function configuredKey() {
  if (window.citywalkMapsKey) return window.citywalkMapsKey;
  // Keep existing installations usable during the site-wide rollout.
  try {
    return localStorage.getItem("laos-citywalk.mapsKey");
  } catch {
    return null;
  }
}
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
  // The script can load successfully even if Google later denies the map.
  const fail = authFailure;
  const firstTiles = setTimeout(fail, 12000);
  g.event.addListenerOnce(map, "tilesloaded", () => clearTimeout(firstTiles));
  const errors = new MutationObserver(() => {
    if (element.querySelector(".gm-err-container, .gm-err-content")) fail();
  });
  errors.observe(element, { childList: true, subtree: true });
  const position = ([lat, lng]) => ({ lat, lng });
  class Stop extends g.OverlayView {
    constructor(p, i) {
      super();
      this.pos = new g.LatLng(p.lat, p.lng);
      this.offsetX = p.offsetX || 0;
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
          left: xy.x - 14 + this.offsetX + "px",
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
  class LocationDot extends g.OverlayView {
    constructor() {
      super();
      this.el = document.createElement("div");
      this.el.className = "userdot google-userdot";
      this.el.setAttribute("aria-label", "我的位置");
    }
    onAdd() { this.getPanes().floatPane.append(this.el); }
    draw() {
      if (!this.pos) return;
      const xy = this.getProjection()?.fromLatLngToDivPixel(this.pos);
      if (xy) {
        this.el.style.left = xy.x + "px";
        this.el.style.top = xy.y + "px";
      }
    }
    onRemove() { this.el.remove(); }
  }
  const dot = new LocationDot();
  let bearing = null;
  function rotateDot() {
    setLocationBearing(dot.el, bearing === null ? null : bearing - (map.getHeading() || 0));
  }
  map.addListener("heading_changed", rotateDot);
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
      dot.pos = new g.LatLng(coords[0], coords[1]);
      if (!dot.getMap()) dot.setMap(map);
      else dot.draw();
    },
    heading(value) {
      bearing = value;
      rotateDot();
    },
    remove() {
      errors.disconnect();
      clearTimeout(firstTiles);
      stops.forEach((stop) => stop.setMap(null));
      for (const obj of [road, nav, dot, range]) obj?.setMap(null);
      g.event.clearInstanceListeners(map);
    },
  };
}

// Keep each Compute Routes request within ten intermediate stops.
// Shape and directions live only while their Google map is displayed.
let retryGoogleAfter = 0;
async function googleRoad(coordinates, bike, navigation, signal) {
  if (Date.now() < retryGoogleAfter) throw Error("暂不可用");
  const stops = coordinates
    .filter(
      ([lat, lng], i) =>
        !i || lat !== coordinates[i - 1][0] || lng !== coordinates[i - 1][1],
    )
    .map(([lat, lng]) => ({ lat, lng }));
  if (stops.length < 2) throw Error("起终点相同");
  const pending = new AbortController();
  let timer;
  async function plan() {
    const { Route } = await window.google.maps.importLibrary("routes");
    const result = {
      path: [],
      distance: 0,
      seconds: 0,
      legs: [],
      warnings: [],
      instructions: [],
    };
    for (let i = 0; i < stops.length - 1; i += 11) {
      if (signal.aborted || pending.signal.aborted) throw Error("已取消");
      const part = stops.slice(i, i + 12);
      const response = await Route.computeRoutes({
        origin: part[0],
        destination: part.at(-1),
        intermediates: part.slice(1, -1).map((location) => ({ location })),
        travelMode: bike ? "BICYCLING" : "WALKING",
        fields: [
          "path",
          "distanceMeters",
          "durationMillis",
          "warnings",
          "legs",
        ],
      });
      const r = response.routes?.[0];
      if (
        !r?.path?.length ||
        !Number.isFinite(r.distanceMeters) ||
        r.legs?.length !== part.length - 1
      )
        throw Error("无可用路线");
      const path = r.path.map((p) => [
        typeof p.lat === "function" ? p.lat() : p.lat,
        typeof p.lng === "function" ? p.lng() : p.lng,
      ]);
      if (path.length < 2 || path.some((pair) => !pair.every(Number.isFinite)))
        throw Error("无可用路线");
      result.path.push(...path);
      result.distance += r.distanceMeters;
      result.seconds += (r.durationMillis || 0) / 1000;
      result.warnings.push(...(r.warnings || []));
      for (const leg of r.legs) {
        result.legs.push(leg.distanceMeters);
        if (navigation)
          for (const step of leg.steps || []) {
            if (step.instructions)
              result.instructions.push(
                step.instructions +
                  (step.distanceMeters
                    ? " · " + Math.round(step.distanceMeters) + " 米"
                    : ""),
              );
          }
      }
    }
    if (navigation && (!result.instructions.length || !result.seconds))
      throw Error("无导航步骤");
    return result;
  }
  try {
    return await Promise.race([
      plan(),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(Error("请求超时")), 10000);
      }),
    ]);
  } catch (error) {
    const msg = [error?.code, error?.message, error?.name].join(" ");
    const type = /RESOURCE_EXHAUSTED|OVER_QUERY_LIMIT|quota|429/i.test(msg)
      ? "配额受限"
      : /REQUEST_DENIED|PERMISSION_DENIED|API_KEY|not authorized|403|not enabled|SERVICE_DISABLED/i.test(
            msg,
          )
        ? "未获授权"
        : /请求超时/.test(msg)
          ? "请求超时"
          : /无可用路线|ZERO_RESULTS|NOT_FOUND/.test(msg)
            ? "无可用路线"
            : "请求失败";
    if (type === "未获授权" || type === "配额受限")
      retryGoogleAfter = Date.now() + 60000;
    throw Error(type);
  } finally {
    pending.abort();
    clearTimeout(timer);
  }
}
