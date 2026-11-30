/* @ds-bundle: {"format":4,"namespace":"PSMC","components":[{"name":"Button"},{"name":"IconButton"},{"name":"TechTag"},{"name":"SectionLabel"},{"name":"Card"}]} */
(function () {
  function h() { return window.React.createElement.apply(null, arguments); }
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(" "); }
  var PATHS = {"arrow-right": ["M5 12h14", "M13 6l6 6-6 6"], "arrow-up": ["M12 19V5", "M6 11l6-6 6 6"], "arrow-down": ["M12 5v14", "M6 13l6 6 6-6"], "arrow-up-right": ["M7 17L17 7", "M8 7h9v9"], "download": ["M12 4v11", "M7 10l5 5 5-5", "M5 20h14"], "upload": ["M12 20V9", "M7 14l5-5 5 5", "M5 4h14"], "at": ["M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"], "plus": ["M12 5v14", "M5 12h14"], "minus": ["M5 12h14"], "check": ["M5 12.5l4.5 4.5L19 7.5"], "close": ["M6 6l12 12", "M18 6L6 18"], "chevron-down": ["M6 9l6 6 6-6"], "chevron-up": ["M6 15l6-6 6 6"], "chevron-left": ["M15 6l-6 6 6 6"], "chevron-right": ["M9 6l6 6-6 6"], "search": ["M20 20l-4.5-4.5"], "calendar": ["M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z", "M4 10h16", "M8 3v4", "M16 3v4"], "clock": ["M12 8v4l3 2"], "info": ["M12 11v5", "M12 8h.01"], "alert": ["M10.3 4.6L2.6 18a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 4.6a2 2 0 0 0-3.4 0z", "M12 10v4", "M12 17h.01"], "check-circle": ["M8 12.5l3 3 5-6"], "more": ["M5 12h.01", "M12 12h.01", "M19 12h.01"], "list": ["M9 6h11", "M9 12h11", "M9 18h11", "M4 6h.01", "M4 12h.01", "M4 18h.01"], "grid": ["M4 4h7v7H4z", "M13 4h7v7h-7z", "M4 13h7v7H4z", "M13 13h7v7h-7z"], "file": ["M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z", "M14 3v5h5"], "folder": ["M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"], "align-left": ["M4 6h16", "M4 12h10", "M4 18h14"], "align-center": ["M4 6h16", "M7 12h10", "M5 18h14"], "home": ["M4 11l8-7 8 7", "M6 9.5V20h12V9.5"], "settings": ["M4 7h10", "M18 7h2", "M4 17h2", "M10 17h10"]};
  var CIRCLES = {"at": [[12, 12, 4]], "search": [[11, 11, 6.5]], "clock": [[12, 12, 8.5]], "info": [[12, 12, 9]], "check-circle": [[12, 12, 9]], "settings": [[16, 7, 2], [8, 17, 2]]};
  function Icon(props) {
    var name = props.name;
    var kids = (PATHS[name] || []).map(function (d, i) { return h("path", { key: i, d: d }); });
    (CIRCLES[name] || []).forEach(function (c, i) { kids.unshift(h("circle", { key: "c" + i, cx: c[0], cy: c[1], r: c[2] })); });
    return h("svg", { className: cx("psmc-icon", props.className), viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, kids);
  }
  function Button(props) {
    var variant = props.variant || "primary", size = props.size || "md", startIcon = props.startIcon, endIcon = props.endIcon, href = props.href;
    var disabled = !!props.disabled, loading = !!props.loading && !disabled;
    var rest = Object.assign({}, props);
    ["variant", "size", "startIcon", "endIcon", "children", "className", "loading", "loadingLabel"].forEach(function (k) { delete rest[k]; });
    var lead = loading ? h("span", { key: "s", className: "psmc-spinner", "aria-hidden": "true" }) : (startIcon ? h("span", { key: "i", className: "psmc-btn-icon", "aria-hidden": "true" }, startIcon) : null);
    var content = [lead, h("span", { key: "t" }, props.children), endIcon ? h("span", { key: "e", className: "psmc-btn-icon", "aria-hidden": "true" }, endIcon) : null,
      loading ? h("span", { key: "l", className: "psmc-sr-only" }, " " + (props.loadingLabel || "Loading")) : null];
    var cls = cx("psmc-btn", "psmc-btn-" + variant, size !== "md" ? "psmc-btn-" + size : null, props.className);
    if (loading) {
      delete rest.onClick; delete rest.href;
      rest["aria-busy"] = "true"; rest["aria-disabled"] = "true";
      return h(href ? "a" : "button", Object.assign(href ? { role: "link" } : { type: "button" }, rest, { className: cls, onClick: function (e) { e.preventDefault(); } }), content);
    }
    if (href) {
      delete rest.disabled;
      if (disabled) { delete rest.href; delete rest.onClick; return h("a", Object.assign({}, rest, { role: "link", "aria-disabled": "true", className: cls }), content); }
      return h("a", Object.assign({}, rest, { className: cls }), content);
    }
    return h("button", Object.assign({ type: "button" }, rest, { className: cls }), content);
  }
  function IconButton(props) {
    var variant = props.variant || "secondary", size = props.size || "md", href = props.href;
    var disabled = !!props.disabled, loading = !!props.loading && !disabled;
    var rest = Object.assign({}, props);
    ["variant", "size", "label", "children", "className", "loading", "loadingLabel"].forEach(function (k) { delete rest[k]; });
    var cls = cx("psmc-btn", "psmc-btn-" + variant, size !== "md" ? "psmc-btn-" + size : null, "psmc-iconbtn", props.className);
    var name = loading ? props.label + ", " + (props.loadingLabel || "Loading") : props.label;
    var inner = loading ? h("span", { className: "psmc-spinner", "aria-hidden": "true" }) : h("span", { className: "psmc-btn-icon", "aria-hidden": "true" }, props.children);
    var base = { className: cls, "aria-label": name, title: props.label };
    if (loading) {
      delete rest.onClick; delete rest.href;
      return h(href ? "a" : "button", Object.assign(href ? { role: "link" } : { type: "button" }, rest, base, { "aria-busy": "true", "aria-disabled": "true", onClick: function (e) { e.preventDefault(); } }), inner);
    }
    if (href) {
      delete rest.disabled;
      if (disabled) { delete rest.href; delete rest.onClick; return h("a", Object.assign({}, rest, base, { role: "link", "aria-disabled": "true" }), inner); }
      return h("a", Object.assign({}, rest, base), inner);
    }
    return h("button", Object.assign({ type: "button" }, rest, base), inner);
  }
  function TechTag(props) {
    return h("span", { className: "psmc-tag" }, props.icon || null, props.children);
  }
  function SectionLabel(props) {
    return h(props.as || "h2", { className: "psmc-section" }, props.children);
  }
  function Card(props) {
    return h("article", { className: "psmc-card" },
      h("div", { className: "psmc-card-head" },
        props.media ? h("div", { className: "psmc-card-media", "aria-hidden": "true" }, props.media) : null,
        h("div", { className: "psmc-card-titles" },
          h(props.as || "h3", { className: "psmc-card-title" }, props.title),
          props.meta ? h("p", { className: "psmc-card-meta" }, props.meta) : null)),
      props.description ? h("p", { className: "psmc-card-desc" }, props.description) : null,
      props.points && props.points.length ? h("ul", { className: "psmc-card-list" }, props.points.map(function (p, i) { return h("li", { key: i }, p); })) : null,
      props.tags && props.tags.length ? h("div", { className: "psmc-card-tags" }, props.tags.map(function (t, i) { return h(TechTag, { key: i }, t); })) : null,
      props.action ? h(Button, { className: "psmc-card-action", href: props.action.href, onClick: props.action.onClick, endIcon: h(Icon, { name: "arrow-right" }) }, props.action.label) : null);
  }
  window.PSMC = Object.assign(window.PSMC || {}, { Button: Button, IconButton: IconButton, TechTag: TechTag, SectionLabel: SectionLabel, Card: Card, Icon: Icon });
})();
