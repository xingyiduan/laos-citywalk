const usage = (() => {
  const id = window.citywalkAnalyticsId;
  let context = {};
  let started = false;
  const allowed = () => {
    try { return localStorage.getItem("citywalk.analytics") === "yes"; }
    catch { return false; }
  };
  function tag() { window.dataLayer.push(arguments); }
  function event(name, fields = {}) {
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
    const input = panel.querySelector("input");
    input.checked = allowed();
    input.onchange = () => {
      try { localStorage.setItem("citywalk.analytics", input.checked ? "yes" : "no"); }
      catch { input.checked = false; return; }
      if (!input.checked) { window["ga-disable-" + id] = true; return; }
      window["ga-disable-" + id] = false;
      start();
      event("page_view");
    };
    start();
  }
  return {
    view(path, title, city, route) {
      context = { page_location: location.origin + location.pathname + path, page_title: title, destination: city, route_name: route };
      event("page_view");
    },
    event
  };
})();
