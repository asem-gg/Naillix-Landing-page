(function () {
  "use strict";

  /* 1. Apply destination links from config.js to [data-link] elements */
  var links = window.NAILLIX_LINKS || {};
  document.querySelectorAll("[data-link]").forEach(function (el) {
    var target = links[el.getAttribute("data-link")];
    if (target && target !== "#") {
      el.setAttribute("href", target);
    }
  });

  /* 2. Scrollspy: mark the nav link of the section currently in view */
  var spyLinks = Array.prototype.slice.call(document.querySelectorAll("[data-spy]"));
  if (!spyLinks.length || !("IntersectionObserver" in window)) return;

  var byId = {};
  spyLinks.forEach(function (a) {
    var id = (a.getAttribute("href") || "").replace("#", "");
    if (id) byId[id] = a;
  });

  function setActive(id) {
    spyLinks.forEach(function (a) {
      if (byId[id] === a) {
        a.setAttribute("aria-current", "true");
      } else {
        a.removeAttribute("aria-current");
      }
    });
  }

  var visible = {};
  var order = Object.keys(byId);

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        visible[entry.target.getAttribute("data-spy-target")] = entry.isIntersecting;
      });
      var current = null;
      for (var i = 0; i < order.length; i++) {
        if (visible[order[i]]) {
          current = order[i];
          break;
        }
      }
      if (current) setActive(current);
    },
    { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
  );

  order.forEach(function (id) {
    /* "top" is the page itself, so Overview tracks the hero */
    var section = id === "top" ? document.querySelector(".hero") : document.getElementById(id);
    if (!section) return;
    section.setAttribute("data-spy-target", id);
    observer.observe(section);
  });

  /* Overview is active until the visitor scrolls into another section */
  setActive(order[0]);
})();
