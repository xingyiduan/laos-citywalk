const usage = (() => {
  const id = window.citywalkAnalyticsId;
  const endpoint = window.citywalkBasicAnalyticsUrl;
  let context = {};
  let sentVisit = false;
  let basicChoice;
  const basicAllowed = () => {
    if (!endpoint || navigator.globalPrivacyControl || navigator.doNotTrack === "1") return false;
    if (basicChoice !== undefined) return basicChoice;
    try { return localStorage.getItem("citywalk.basicAnalytics") !== "no"; }
    catch { return true; }
  };
  function basicEvent(name, fields = {}) {
    if (!basicAllowed()) return;
    const body = new URLSearchParams({
      event: name,
      city: context.destination || "",
      route: context.route_name || "",
      poi: fields.poi_name || "",
    });
    fetch(endpoint, { method: "POST", mode: "no-cors", credentials: "omit",
      referrerPolicy: "no-referrer", keepalive: true, body }).catch(() => {});
  }
  let started = false;
  const allowed = () => {
    try { return localStorage.getItem("citywalk.analytics") === "yes"; }
    catch { return false; }
  };
  function tag() { window.dataLayer.push(arguments); }
  function event(name, fields = {}) {
    basicEvent(name, fields);
    if (started && allowed()) tag("event", name, { ...context, ...fields });
  }
  function start() {
    if (!id || started || !allowed()) return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    tag("js", new Date());
    tag("config", id, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    document.head.append(script);
  }
  const panel = document.getElementById("analytics-settings");
  if (id) {
    panel.hidden = false;
    const input = panel.querySelector("#ga-consent");
    input.checked = allowed();
    input.onchange = () => {
      try { localStorage.setItem("citywalk.analytics", input.checked ? "yes" : "no"); }
      catch { input.checked = false; return; }
      if (!input.checked) { window["ga-disable-" + id] = true; return; }
      window["ga-disable-" + id] = false;
      start();
      if (started && allowed()) tag("event", "page_view", context);
    };
    start();
  }
  if (endpoint) {
    panel.hidden = false;
    const basic = panel.querySelector("#basic-consent");
    basic.closest("label").hidden = false;
    basic.checked = basicAllowed();
    basic.disabled = !!(navigator.globalPrivacyControl || navigator.doNotTrack === "1");
    basic.onchange = () => {
      try { localStorage.setItem("citywalk.basicAnalytics", basic.checked ? "yes" : "no"); }
      catch { basicChoice = basic.checked; }
    };
  }
  return {
    view(path, title, city, route) {
      context = { page_location: location.origin + location.pathname + path, page_title: title, destination: city, route_name: route };
      if (!sentVisit && basicAllowed()) { basicEvent("visit"); sentVisit = true; }
      event("page_view");
    },
    event
  };
})();
