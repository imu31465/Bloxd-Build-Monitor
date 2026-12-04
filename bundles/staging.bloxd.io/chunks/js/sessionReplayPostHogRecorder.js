export const id = 69;
export const ids = [69];
export const modules = {
  43266: () => {
    ! function() {
      function ss(ds) {
        return (ss = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
          return typeof ss
        } : function(ss) {
          return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
        })(ds)
      }

      function ds(ds, xs, fs) {
        return (xs = function(ds) {
          var xs = function(ds) {
            if ("object" != ss(ds) || !ds) return ds;
            var xs = ds[Symbol.toPrimitive];
            if (void 0 !== xs) {
              var fs = xs.call(ds, "string");
              if ("object" != ss(fs)) return fs;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ds)
          }(ds);
          return "symbol" == ss(xs) ? xs : xs + ""
        }(xs)) in ds ? Object.defineProperty(ds, xs, {
          value: fs,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ds[xs] = fs, ds
      }

      function xs(ss, ds) {
        var xs = Object.keys(ss);
        if (Object.getOwnPropertySymbols) {
          var fs = Object.getOwnPropertySymbols(ss);
          ds && (fs = fs.filter((function(ds) {
            return Object.getOwnPropertyDescriptor(ss, ds).enumerable
          }))), xs.push.apply(xs, fs)
        }
        return xs
      }

      function fs(ss) {
        for (var fs = 1; arguments.length > fs; fs++) {
          var Bs = null != arguments[fs] ? arguments[fs] : {};
          fs % 2 ? xs(Object(Bs), !0).forEach((function(xs) {
            ds(ss, xs, Bs[xs])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Bs)) : xs(Object(Bs)).forEach((function(ds) {
            Object.defineProperty(ss, ds, Object.getOwnPropertyDescriptor(Bs, ds))
          }))
        }
        return ss
      }

      function Bs(ss, ds, xs, fs, Bs, Gs, Ys) {
        try {
          var Xs = ss[Gs](Ys),
            rs = Xs.value
        } catch (ss) {
          return void xs(ss)
        }
        Xs.done ? ds(rs) : Promise.resolve(rs).then(fs, Bs)
      }

      function Gs(ss) {
        return function() {
          var ds = this,
            xs = arguments;
          return new Promise((function(fs, Gs) {
            var Ys = ss.apply(ds, xs);

            function Xs(ss) {
              Bs(Ys, fs, Gs, Xs, rs, "next", ss)
            }

            function rs(ss) {
              Bs(Ys, fs, Gs, Xs, rs, "throw", ss)
            }
            Xs(void 0)
          }))
        }
      }
      const Ys = ["type"];
      var Xs = function(ss) {
          return ss[ss.DomContentLoaded = 0] = "DomContentLoaded", ss[ss.Load = 1] = "Load", ss[ss.FullSnapshot = 2] = "FullSnapshot", ss[ss.IncrementalSnapshot = 3] = "IncrementalSnapshot", ss[ss.Meta = 4] = "Meta", ss[ss.Custom = 5] = "Custom", ss[ss.Plugin = 6] = "Plugin", ss
        }({}),
        rs = function(ss) {
          return ss[ss.Mutation = 0] = "Mutation", ss[ss.MouseMove = 1] = "MouseMove", ss[ss.MouseInteraction = 2] = "MouseInteraction", ss[ss.Scroll = 3] = "Scroll", ss[ss.ViewportResize = 4] = "ViewportResize", ss[ss.Input = 5] = "Input", ss[ss.TouchMove = 6] = "TouchMove", ss[ss.MediaInteraction = 7] = "MediaInteraction", ss[ss.StyleSheetRule = 8] = "StyleSheetRule", ss[ss.CanvasMutation = 9] = "CanvasMutation", ss[ss.Font = 10] = "Font", ss[ss.Log = 11] = "Log", ss[ss.Drag = 12] = "Drag", ss[ss.StyleDeclaration = 13] = "StyleDeclaration", ss[ss.Selection = 14] = "Selection", ss[ss.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ss[ss.CustomElement = 16] = "CustomElement", ss
        }({}),
        Es = function(ss) {
          return ss[ss.MouseUp = 0] = "MouseUp", ss[ss.MouseDown = 1] = "MouseDown", ss[ss.Click = 2] = "Click", ss[ss.ContextMenu = 3] = "ContextMenu", ss[ss.DblClick = 4] = "DblClick", ss[ss.Focus = 5] = "Focus", ss[ss.Blur = 6] = "Blur", ss[ss.TouchStart = 7] = "TouchStart", ss[ss.TouchMove_Departed = 8] = "TouchMove_Departed", ss[ss.TouchEnd = 9] = "TouchEnd", ss[ss.TouchCancel = 10] = "TouchCancel", ss
        }({}),
        qs = function(ss) {
          return ss[ss.Mouse = 0] = "Mouse", ss[ss.Pen = 1] = "Pen", ss[ss.Touch = 2] = "Touch", ss
        }({}),
        Ns = function(ss) {
          return ss[ss["2D"] = 0] = "2D", ss[ss.WebGL = 1] = "WebGL", ss[ss.WebGL2 = 2] = "WebGL2", ss
        }({}),
        Ks = function(ss) {
          return ss[ss.Play = 0] = "Play", ss[ss.Pause = 1] = "Pause", ss[ss.Seeked = 2] = "Seeked", ss[ss.VolumeChange = 3] = "VolumeChange", ss[ss.RateChange = 4] = "RateChange", ss
        }({}),
        ws = function(ss) {
          return ss[ss.Document = 0] = "Document", ss[ss.DocumentType = 1] = "DocumentType", ss[ss.Element = 2] = "Element", ss[ss.Text = 3] = "Text", ss[ss.CDATA = 4] = "CDATA", ss[ss.Comment = 5] = "Comment", ss
        }({});

      function Ls(ss, ds) {
        return -1 !== ss.indexOf(ds)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Vs = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Vs.source}`, "i"), new RegExp(Vs.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Fs = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        is = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        Os = {};

      function ps(ss) {
        if (Os[ss]) return Os[ss];
        const ds = function(ss) {
            var ds, xs;
            const fs = null === (ds = globalThis) || void 0 === ds || null === (ds = ds.Zone) || void 0 === ds || null === (xs = ds.__symbol__) || void 0 === xs ? void 0 : xs.call(ds, ss);
            return fs && globalThis[fs] ? globalThis[fs] : void 0
          }(ss) || globalThis[ss],
          xs = ds.prototype,
          fs = ss in Fs ? Fs[ss] : void 0,
          Bs = Boolean(fs && fs.every((ss => {
            var ds;
            return Boolean(null === (ds = Object.getOwnPropertyDescriptor(xs, ss)) || void 0 === ds || null === (ds = ds.get) || void 0 === ds ? void 0 : ds.toString().includes("[native code]"))
          }))),
          Gs = ss in is ? is[ss] : void 0,
          Ys = Boolean(Gs && Gs.every((ss => {
            var ds;
            return "function" == typeof xs[ss] && (null === (ds = xs[ss]) || void 0 === ds ? void 0 : ds.toString().includes("[native code]"))
          })));
        if (Bs && Ys) return Os[ss] = ds.prototype, ds.prototype;
        const Xs = document.createElement("iframe");
        Xs.style.display = "none";
        let rs = !1;
        try {
          document.body.appendChild(Xs);
          const fs = Xs.contentWindow;
          if (!fs) return ds.prototype;
          const Bs = fs[ss].prototype;
          return Bs ? (Ls(Es = navigator.userAgent, "AppleWebKit") && !Ls(Es, "Chrome") && (Xs.classList.add("rr-block", "ph-no-capture"), Xs.setAttribute("__rrwebUntaintedPrototype", ss), rs = !0), Os[ss] = Bs) : xs
        } catch (ss) {
          return xs
        } finally {
          !rs && Xs.parentNode && document.body.removeChild(Xs)
        }
        var Es
      }
      var us = Object.create(null);

      function gs(ss, ds, xs) {
        var fs;
        const Bs = us[ss],
          Gs = Bs[xs];
        if (Gs) return Gs.call(ds);
        const Ys = ps(ss),
          Xs = null === (fs = Object.getOwnPropertyDescriptor(Ys, xs)) || void 0 === fs ? void 0 : fs.get;
        return Xs ? (Bs[xs] = Xs, Xs.call(ds)) : ds[xs]
      }
      us.Node = Object.create(null), us.ShadowRoot = Object.create(null), us.MutationObserver = Object.create(null), us.Element = Object.create(null);
      var es, Rs = {};

      function Ss(ss, ds, xs) {
        const fs = `${ss}.${String(xs)}`;
        if (Rs[fs]) return Rs[fs].bind(ds);
        const Bs = ps(ss)[xs];
        return "function" != typeof Bs ? ds[xs] : (Rs[fs] = Bs, Bs.bind(ds))
      }

      function bs() {
        return ps("MutationObserver").constructor
      }

      function Ws(ss, ds, xs) {
        try {
          if (!(ds in ss)) return () => {};
          const fs = ss[ds],
            Bs = {
              next: fs
            },
            Gs = xs((function() {
              for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
              return Bs.next.apply(this, ds)
            }));
          return "function" == typeof Gs && (Gs.prototype = Gs.prototype || {}, Object.defineProperties(Gs, {
            __rrweb_original__: {
              enumerable: !1,
              value: fs
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: Bs
            }
          })), ss[ds] = Gs, () => {
            if (ss[ds] === Gs) return void(ss[ds] = Bs.next);
            const xs = ss => {
              var ds;
              return "function" == typeof ss ? null !== (ds = ss.__rrweb_layer__) && void 0 !== ds ? ds : ss.__posthog_layer__ : void 0
            };
            let fs = ss[ds],
              Ys = xs(fs);
            for (; Ys;) {
              if (Ys.next === Gs) return void(Ys.next = Bs.next);
              fs = Ys.next, Ys = xs(fs)
            }
          }
        } catch (ss) {
          return () => {}
        }
      }
      var cs = {
        childNodes: ss => gs("Node", ss, "childNodes"),
        parentNode: ss => gs("Node", ss, "parentNode"),
        parentElement: ss => gs("Node", ss, "parentElement"),
        textContent: ss => gs("Node", ss, "textContent"),
        isConnected(ss) {
          if (void 0 === es) {
            var ds;
            const ss = null === (ds = Object.getOwnPropertyDescriptor(ps("Node"), "isConnected")) || void 0 === ds ? void 0 : ds.get;
            es = (null == ss ? void 0 : ss.toString().includes("[native code]")) ? ss : null
          }
          return null == es ? void 0 : es.call(ss)
        },
        contains: (ss, ds) => Ss("Node", ss, "contains")(ds),
        getRootNode: ss => Ss("Node", ss, "getRootNode")(),
        host: ss => ss && "host" in ss ? gs("ShadowRoot", ss, "host") : null,
        styleSheets: ss => ss.styleSheets,
        shadowRoot: ss => ss && "shadowRoot" in ss ? gs("Element", ss, "shadowRoot") : null,
        querySelector: (ss, ds) => Ss("Element", ss, "querySelector")(ds),
        querySelectorAll: (ss, ds) => Ss("Element", ss, "querySelectorAll")(ds),
        mutationObserver: bs,
        patch: Ws
      };

      function Hs() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (ss) {}
        return Date.now()
      }
      var vs = 0,
        Us = 0;

      function Ts() {
        vs += 1
      }

      function ys() {
        return vs
      }

      function Zs(ss, ds) {
        return (ds !== vs || ss > 6e4) && (Us += 1, !0)
      }
      var Cs = 0,
        As = 0,
        zs = 0,
        as = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        ls = null,
        os = null,
        ms = [],
        Is = 0,
        Qs = 0,
        ks = {
          slowestBatchMs: 0
        },
        Ps = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function ns(ss) {
        var ds;
        (Cs += 1) > 1 || (as = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, ms = [], Is = 0, os = (ds = ss) && ds > 0 ? ds : null, As = Hs(), zs = vs)
      }

      function Ms() {
        return 0 === Cs ? ls || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (Cs -= 1) > 0 ? as : (as.durationMs = Hs() - As, as.deferredStylesheetCount = Is, Ps.deferredCount += Is, os = null, Zs(as.durationMs, zs) ? as : ls = as)
      }

      function ts(ss, ds, xs) {
        let fs = ss.length;
        if (xs >= 32) return fs;
        for (let Bs = 0; ss.length > Bs; Bs++) {
          const Gs = ss[Bs];
          try {
            const ss = Gs.cssRules;
            if (ss && ss.length) fs += ts(ss, ds, xs + 1);
            else if (ds && Gs.styleSheet) {
              const ss = Gs.styleSheet;
              if (!ds.has(ss)) {
                ds.add(ss);
                const Bs = ss.rules || ss.cssRules;
                Bs && (fs += ts(Bs, ds, xs + 1))
              }
            }
          } catch (ss) {}
        }
        return fs
      }

      function hs(ss) {
        if (0 === Cs) return;
        const ds = ts(ss, null, 0);
        as.cssRuleCount += ds, Qs > 0 && (as.nonDeferrableCssRuleCount += ds)
      }

      function Ds(ss) {
        Qs += 1;
        try {
          return ss()
        } finally {
          Qs -= 1
        }
      }

      function sj(ss) {
        Cs > 0 && (as.stylesheetMs += ss)
      }

      function jj(ss) {
        if (0 === Cs || null === os) return !1;
        const ds = as.cssRuleCount - as.nonDeferrableCssRuleCount;
        return ds >= os || ds + function(ss) {
          try {
            const ds = ss && (ss.rules || ss.cssRules);
            if (!ds) return 0;
            const xs = new WeakSet;
            return xs.add(ss), ts(ds, xs, 0)
          } catch (ss) {
            return 0
          }
        }(ss) > os
      }

      function dj() {
        const ss = ms;
        return ms = [], ss
      }

      function xj() {
        Ps.failedCount += 1
      }

      function fj(ss) {
        ss > 0 && (Ps.abandonedCount += ss)
      }

      function Jj(ss) {
        return Jj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
          return typeof ss
        } : function(ss) {
          return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
        }, Jj(ss)
      }

      function Bj(ss, ds, xs) {
        return (ds = function(ss) {
          var ds = function(ss) {
            if ("object" != Jj(ss) || !ss) return ss;
            var ds = ss[Symbol.toPrimitive];
            if (void 0 !== ds) {
              var xs = ds.call(ss, "string");
              if ("object" != Jj(xs)) return xs;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ss)
          }(ss);
          return "symbol" == Jj(ds) ? ds : ds + ""
        }(ds)) in ss ? Object.defineProperty(ss, ds, {
          value: xs,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ss[ds] = xs, ss
      }

      function Gj(ss) {
        return ss.nodeType === ss.ELEMENT_NODE
      }

      function Yj(ss) {
        const ds = ss && "host" in ss && "mode" in ss && cs.host(ss) || null;
        return Boolean(ds && "shadowRoot" in ds && cs.shadowRoot(ds) === ss)
      }

      function Xj(ss) {
        return "[object ShadowRoot]" === {}.toString.call(ss)
      }

      function rj(ss) {
        return ss.includes(" background-clip: text;") && !ss.includes(" -webkit-background-clip: text;") && (ss = ss.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), ss
      }

      function Ej(ss) {
        const {
          cssText: ds
        } = ss;
        if (3 > ds.split('"').length) return ds;
        const xs = ["@import", `url(${JSON.stringify(ss.href)})`];
        return "" === ss.layerName ? xs.push("layer") : ss.layerName && xs.push(`layer(${ss.layerName})`), ss.supportsText && xs.push(`supports(${ss.supportsText})`), ss.media.length && xs.push(ss.media.mediaText), xs.join(" ") + ";"
      }
      var qj = 0;

      function Nj(ss) {
        const ds = 0 === qj,
          xs = ds ? Hs() : 0;
        qj += 1;
        try {
          const ds = ss.rules || ss.cssRules;
          if (!ds) return null;
          hs(ds);
          let xs = ss.href;
          return !xs && ss.ownerNode && (xs = ss.ownerNode.baseURI), rj(Array.from(ds, (ss => Kj(ss, xs))).join(""))
        } catch (ss) {
          return null
        } finally {
          qj -= 1, ds && sj(Hs() - xs)
        }
      }

      function Kj(ss, ds) {
        if (Lj(ss)) {
          let ds;
          try {
            ds = Nj(ss.styleSheet) || Ej(ss)
          } catch (xs) {
            ds = ss.cssText
          }
          try {
            var xs;
            if (ds && (null === (xs = ss.styleSheet) || void 0 === xs ? void 0 : xs.href)) return vj(ds, ss.styleSheet.href)
          } catch (ss) {}
          return ds
        } {
          let xs = ss.cssText;
          return Vj(ss) && ss.selectorText.includes(":") && (xs = wj(xs)), ds ? vj(xs, ds) : xs
        }
      }

      function wj(ss) {
        return ss.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function Lj(ss) {
        return "styleSheet" in ss
      }

      function Vj(ss) {
        return "selectorText" in ss
      }
      var Fj = /^-?[A-Za-z_][\w-]*$/,
        ij = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var Oj = class {
        constructor() {
          Bj(this, "idNodeMap", new Map), Bj(this, "nodeMetaMap", new WeakMap)
        }
        getId(ss) {
          var ds, xs;
          return ss && null !== (ds = null === (xs = this.getMeta(ss)) || void 0 === xs ? void 0 : xs.id) && void 0 !== ds ? ds : -1
        }
        dGs(ss) {
          return this.idNodeMap.get(ss) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(ss) {
          return this.nodeMetaMap.get(ss) || null
        }
        removeNodeFromMap(ss) {
          const ds = this.getId(ss);
          if (this.idNodeMap.delete(ds), ss.childNodes && ss.childNodes.forEach((ss => this.removeNodeFromMap(ss))), Gj(ss)) {
            const ds = cs.shadowRoot(ss);
            ds && this.removeNodeFromMap(ds), "IFRAME" === ss.nodeName && ss.contentDocument && this.removeNodeFromMap(ss.contentDocument)
          }
        }
        has(ss) {
          return this.idNodeMap.has(ss)
        }
        hasNode(ss) {
          return this.nodeMetaMap.has(ss)
        }
        add(ss, ds) {
          this.idNodeMap.set(ds.id, ss), this.nodeMetaMap.set(ss, ds)
        }
        replace(ss, ds) {
          const xs = this.dGs(ss);
          if (xs) {
            const ss = this.nodeMetaMap.get(xs);
            ss && this.nodeMetaMap.set(ds, ss)
          }
          this.idNodeMap.set(ss, ds)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function pj(ss) {
        let {
          element: ds,
          maskInputOptions: xs,
          tagName: fs,
          type: Bs,
          value: Gs,
          maskInputFn: Ys
        } = ss, Xs = Gs || "";
        const rs = Bs && uj(Bs);
        return (xs[fs.toLowerCase()] || rs && xs[rs]) && (Xs = Ys ? Ys(Xs, ds) : "*".repeat(Xs.length)), Xs
      }

      function uj(ss) {
        return ss.toLowerCase()
      }
      var gj = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function ej(ss) {
        let {
          element: ds,
          name: xs,
          value: fs,
          maskAllElementAttributes: Bs,
          maskAttributeFn: Gs,
          isGenerated: Ys = !1
        } = ss;
        return fs ? Bs ? Ys && gj.has(uj(xs)) ? fs : "*".repeat(fs.length) : Gs ? Gs(xs, fs, ds) : fs : fs
      }
      var Rj = "__rrweb_original__";

      function Sj(ss) {
        try {
          const ds = ss.type;
          return ss.hasAttribute("data-rr-is-password") ? "password" : ds ? uj(ds) : null
        } catch (ss) {
          return null
        }
      }
      var bj = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        Wj = /^(?:[a-z+]+:)?\/\//i,
        cj = /^www\..*/i,
        Hj = /^(data:)([^,]*),(.*)/i;

      function vj(ss, ds) {
        return (ss || "").replace(bj, ((ss, xs, fs, Bs, Gs, Ys) => {
          const Xs = fs || Gs || Ys,
            rs = xs || Bs || "";
          if (!Xs) return ss;
          if (Wj.test(Xs) || cj.test(Xs)) return `url(${rs}${Xs}${rs})`;
          if (Hj.test(Xs)) return `url(${rs}${Xs}${rs})`;
          if ("/" === Xs[0]) return `url(${rs}${function(ss){let ds="";return ds=ss.indexOf("//")>-1?ss.split("/").slice(0,3).join("/"):ss.split("/")[0],ds=ds.split("?")[0],ds}(ds)+Xs}${rs})`;
          const Es = ds.split("/"),
            qs = Xs.split("/");
          Es.pop();
          for (const ds of qs) "." !== ds && (".." === ds ? Es.pop() : Es.push(ds));
          return `url(${rs}${Es.join("/")}${rs})`
        }))
      }
      var Uj, Tj, yj = new Map,
        Zj = 1,
        Cj = new RegExp("[^a-z0-9-_:]");

      function Aj() {
        return Zj++
      }
      var zj = !1,
        aj = /^[^ \t\n\r\u000c]+/,
        lj = /^[, \t\n\r\u000c]+/,
        oj = new WeakMap;

      function mj(ss, ds) {
        return ds && "" !== ds.trim() ? Ij(ss, ds) : ds
      }

      function Ij(ss, ds) {
        let xs = oj.get(ss);
        if (xs || (xs = ss.createElement("a"), oj.set(ss, xs)), ds) {
          if (ds.startsWith("blob:") || ds.startsWith("data:")) return ds
        } else ds = "";
        return xs.setAttribute("href", ds), xs.href
      }

      function Qj(ss, ds) {
        return (null == ds ? void 0 : ds.maxBase64ImageLength) ? function(ss, ds) {
          return ds && ss.length > ds ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : ss
        }(ss, ds.maxBase64ImageLength) : ss
      }

      function kj(ss, ds, xs, fs, Bs, Gs) {
        if (!fs) return fs;
        if ("src" === xs || "href" === xs && ("use" !== ds || "#" !== fs[0])) {
          if ("link" === ds && Bs) {
            var Ys;
            const ss = null === (Ys = Bs.sheet) || void 0 === Ys ? void 0 : Ys.href;
            if (ss) return ss
          }
          const xs = mj(ss, fs);
          if (xs.startsWith("data:")) {
            if ("img" === ds && Bs) {
              let ss = xs;
              return ((null == Gs ? void 0 : Gs.type) || void 0 !== (null == Gs ? void 0 : Gs.quality)) && (ss = function(ss, ds, xs, fs) {
                if (1e5 > ds.length) return ds;
                if (!ss.complete || 0 === ss.naturalWidth) return ds;
                if (ss.naturalWidth > 4096 || ss.naturalHeight > 4096) return ds;
                const Bs = yj.get(ds);
                if (Bs && Bs.type === xs && Bs.quality === fs) return Bs.result;
                try {
                  const Bs = document.createElement("canvas");
                  Bs.width = ss.naturalWidth, Bs.height = ss.naturalHeight;
                  const Gs = Bs.getContext("2d");
                  if (!Gs) return ds;
                  Gs.drawImage(ss, 0, 0);
                  const Ys = Bs.toDataURL(xs || "image/webp", null != fs ? fs : .4),
                    Xs = ds.length > Ys.length ? Ys : ds;
                  if (yj.size >= 10) {
                    const ss = yj.keys().next().value;
                    void 0 !== ss && yj.delete(ss)
                  }
                  return yj.set(ds, {
                    type: xs,
                    quality: fs,
                    result: Xs
                  }), Xs
                } catch (ss) {
                  return ds
                }
              }(Bs, xs, Gs.type, Gs.quality)), Qj(ss, Gs)
            }
            if ("image" === ds) return Qj(xs, Gs)
          }
          return xs
        }
        if ("xlink:href" === xs && "#" !== fs[0]) {
          const xs = mj(ss, fs);
          return "image" === ds && xs.startsWith("data:") ? Qj(xs, Gs) : xs
        }
        return "background" !== xs || "table" !== ds && "td" !== ds && "th" !== ds ? "srcset" === xs ? function(ss, ds) {
          if ("" === ds.trim()) return ds;
          let xs = 0;

          function fs(ss) {
            let fs;
            const Bs = ss.exec(ds.substring(xs));
            return Bs ? (fs = Bs[0], xs += fs.length, fs) : ""
          }
          const Bs = [];
          for (; fs(lj), ds.length > xs;) {
            let Gs = fs(aj);
            if ("," === Gs.slice(-1)) Gs = mj(ss, Gs.substring(0, Gs.length - 1)), Bs.push(Gs);
            else {
              let fs = "";
              Gs = mj(ss, Gs);
              let Ys = !1;
              for (;;) {
                const ss = ds.charAt(xs);
                if ("" === ss) {
                  Bs.push((Gs + fs).trim());
                  break
                }
                if (Ys) ")" === ss && (Ys = !1);
                else {
                  if ("," === ss) {
                    xs += 1, Bs.push((Gs + fs).trim());
                    break
                  }
                  "(" === ss && (Ys = !0)
                }
                fs += ss, xs += 1
              }
            }
          }
          return Bs.join(", ")
        }(ss, fs) : "style" === xs ? vj(fs, Ij(ss)) : "object" === ds && "data" === xs ? mj(ss, fs) : fs : mj(ss, fs)
      }

      function Pj(ss, ds, xs) {
        return ("video" === ss || "audio" === ss) && "autoplay" === uj(ds)
      }

      function nj(ss) {
        return "string" == typeof ss && uj(ss).split(/\s+/).includes("stylesheet")
      }

      function Mj(ss, ds, xs) {
        if (!ss) return !1;
        if (ss.nodeType !== ss.ELEMENT_NODE) return !!xs && Mj(cs.parentNode(ss), ds, xs);
        for (let fs = ss.classList.length; fs--;)
          if (ds.test(ss.classList[fs])) return !0;
        return !!xs && Mj(cs.parentNode(ss), ds, xs)
      }

      function tj(ss, ds, xs, fs) {
        let Bs;
        if (Gj(ss)) {
          if (Bs = ss, !cs.childNodes(Bs).length) return !1
        } else {
          if (null === cs.parentElement(ss)) return !1;
          Bs = cs.parentElement(ss)
        }
        try {
          if ("string" == typeof ds) {
            if (fs) {
              if (Bs.closest(`.${ds}`)) return !0
            } else if (Bs.classList.contains(ds)) return !0
          } else if (Mj(Bs, ds, fs)) return !0;
          if (xs)
            if (fs) {
              if (Bs.closest(xs)) return !0
            } else if (Bs.matches(xs)) return !0
        } catch (ss) {}
        return !1
      }

      function hj(ss, ds, xs) {
        const fs = ss.removeEventListener;
        "function" == typeof fs && fs.call(ss, ds, xs)
      }
      var Dj = new Map;

      function sd(ss, ds) {
        return Array.from(ss.styleSheets).find((ss => ss.href === ds))
      }

      function jd(ss) {
        return null == ss ? "" : ss.toLowerCase()
      }
      var dd = !1,
        xd = !1;

      function fd(ss, ds) {
        const {
          doc: xs,
          mirror: fs,
          blockClass: Bs,
          blockSelector: Gs,
          maskTextClass: Ys,
          maskTextSelector: Xs,
          skipChild: rs = !1,
          inlineStylesheet: Es = !0,
          maskInputOptions: qs = {},
          maskTextFn: Ns,
          maskInputFn: Ks,
          maskAllElementAttributes: Ls = !1,
          maskAttributeFn: Vs,
          slimDOMOptions: Fs,
          dataURLOptions: is = {},
          inlineImages: Os = !1,
          recordCanvas: ps = !1,
          canvasMaskingConfigured: us,
          onSerialize: gs,
          onIframeLoad: es,
          iframeLoadTimeout: Rs = 5e3,
          onIframeListenerRegistered: Ss,
          onStylesheetLoad: bs,
          stylesheetLoadTimeout: Ws = 5e3,
          keepIframeSrcFn: Hs = () => !1,
          newlyAddedElement: vs = !1,
          depth: Us = 0,
          maxDepth: Ts = 50
        } = ds;
        let {
          needsMask: ys
        } = ds, {
          preserveWhiteSpace: Zs = !0
        } = ds;
        if (Us >= Ts) return xd = !0, dd || (dd = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${Ts}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        ys || (ys = tj(ss, Ys, Xs, void 0 === ys)), Cs > 0 && (as.nodeCount += 1);
        const As = function(ss, ds) {
          const {
            doc: xs,
            mirror: fs,
            blockClass: Bs,
            blockSelector: Gs,
            needsMask: Ys,
            inlineStylesheet: Xs,
            maskInputOptions: rs = {},
            maskTextFn: Es,
            maskInputFn: qs,
            maskAllElementAttributes: Ns = !1,
            maskAttributeFn: Ks,
            dataURLOptions: Ls = {},
            inlineImages: Vs,
            recordCanvas: Fs,
            canvasMaskingConfigured: is,
            keepIframeSrcFn: Os,
            newlyAddedElement: ps = !1
          } = ds, us = function(ss, ds) {
            if (!ds.hasNode(ss)) return;
            const xs = ds.getId(ss);
            return 1 === xs ? void 0 : xs
          }(xs, fs);
          switch (ss.nodeType) {
            case ss.DOCUMENT_NODE:
              return "CSS1Compat" !== ss.compatMode ? {
                type: ws.Document,
                childNodes: [],
                compatMode: ss.compatMode
              } : {
                type: ws.Document,
                childNodes: []
              };
            case ss.DOCUMENT_TYPE_NODE:
              return {
                type: ws.DocumentType, name: ss.name, publicId: ss.publicId, systemId: ss.systemId, rootId: us
              };
            case ss.ELEMENT_NODE:
              return function(ss, ds) {
                const {
                  doc: xs,
                  blockClass: fs,
                  blockSelector: Bs,
                  inlineStylesheet: Gs,
                  maskInputOptions: Ys = {},
                  maskInputFn: Xs,
                  maskAllElementAttributes: rs = !1,
                  maskAttributeFn: Es,
                  dataURLOptions: qs = {},
                  inlineImages: Ns,
                  recordCanvas: Ks,
                  canvasMaskingConfigured: Ls,
                  keepIframeSrcFn: Vs,
                  newlyAddedElement: Fs = !1,
                  rootId: is
                } = ds, Os = function(ss, ds, xs) {
                  try {
                    if ("string" == typeof ds) {
                      if (ss.classList.contains(ds)) return !0
                    } else
                      for (let xs = ss.classList.length; xs--;)
                        if (ds.test(ss.classList[xs])) return !0;
                    if (xs) return ss.matches(xs)
                  } catch (ss) {}
                  return !1
                }(ss, fs, Bs), ps = function(ss) {
                  if (ss instanceof HTMLFormElement) return "form";
                  const ds = uj(ss.tagName);
                  return Cj.test(ds) ? "div" : ds
                }(ss), us = new Set;
                let gs = {};
                const es = ss.attributes.length;
                for (let ws = 0; es > ws; ws++) {
                  const ds = ss.attributes[ws];
                  Pj(ps, ds.name) || (gs[ds.name] = kj(xs, ps, uj(ds.name), ds.value, ss, qs))
                }
                if ("link" === ps && Gs && !Os && nj(gs.rel)) {
                  let ds = ss.sheet;
                  if (!ds) {
                    const fs = function(ss) {
                      return ss.href
                    }(ss);
                    fs && (ds = sd(xs, fs), !ds && fs.includes(".css")) && (ds = sd(xs, window.location.origin + "/" + fs.replace(window.location.href, "")))
                  }
                  let fs = null;
                  ds && (jj(ds) ? Cs > 0 && (ms.push(ss), Is += 1) : fs = Nj(ds)), fs && (delete gs.rel, delete gs.href, gs._cssText = fs)
                }
                var Rs;
                if ("style" === ps && ss.sheet && !(ss.innerText || cs.textContent(ss) || "").trim().length) {
                  const ds = Ds((() => Nj(ss.sheet)));
                  ds && (gs._cssText = ds)
                }
                if ("input" === ps || "textarea" === ps || "select" === ps) {
                  const ds = ss.value,
                    xs = ss.checked;
                  "radio" !== gs.type && "checkbox" !== gs.type && "submit" !== gs.type && "button" !== gs.type && ds ? gs.value = pj({
                    element: ss,
                    type: Sj(ss),
                    tagName: ps,
                    value: ds,
                    maskInputOptions: Ys,
                    maskInputFn: Xs
                  }) : xs && (gs.checked = xs)
                }
                if ("option" === ps && (ss.selected && !Ys.select ? gs.selected = !0 : delete gs.selected), "dialog" === ps && ss.open) {
                  try {
                    gs.rr_open_mode = ss.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (ss) {
                    gs.rr_open_mode = "modal", gs.ph_rr_could_not_detect_modal = !0
                  }
                  us.add("rr_open_mode")
                }
                if ("canvas" === ps && Ks && !(null == Ls ? void 0 : Ls())) try {
                  if ("2d" === ss.__context)(function(ss) {
                    const ds = ss.getContext("2d");
                    if (!ds) return !0;
                    for (let xs = 0; ss.width > xs; xs += 50)
                      for (let fs = 0; ss.height > fs; fs += 50) {
                        const Bs = ds.getImageData,
                          Gs = Rj in Bs ? Bs[Rj] : Bs;
                        let Ys;
                        try {
                          Ys = Gs.call(ds, xs, fs, Math.min(50, ss.width - xs), Math.min(50, ss.height - fs))
                        } catch (ss) {
                          return !1
                        }
                        if (new Uint32Array(Ys.data.buffer).some((ss => 0 !== ss))) return !1
                      }
                    return !0
                  })(ss) || (gs.rr_dataURL = ss.toDataURL(qs.type, qs.quality));
                  else if (!("__context" in ss)) {
                    const ds = ss.toDataURL(qs.type, qs.quality),
                      fs = xs.createElement("canvas");
                    fs.width = ss.width, fs.height = ss.height, ds !== fs.toDataURL(qs.type, qs.quality) && (gs.rr_dataURL = ds)
                  }
                } catch (ss) {
                  "SecurityError" === (null == (Rs = ss) ? void 0 : Rs.name) ? zj || (zj = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", Rs)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", Rs)
                }
                let Ss, bs = !1;
                if ("img" === ps && Ns) {
                  Uj || (Uj = xs.createElement("canvas"), Tj = Uj.getContext("2d"));
                  const ds = ss,
                    fs = ds.currentSrc || ds.getAttribute("src") || "<unknown-src>",
                    Bs = ds.crossOrigin,
                    Gs = (ds, xs) => bs ? ej({
                      element: ss,
                      name: ds,
                      value: xs,
                      maskAllElementAttributes: rs,
                      maskAttributeFn: Es
                    }) : xs,
                    Ys = () => {
                      hj(ds, "load", Ys);
                      try {
                        Uj.width = ds.naturalWidth, Uj.height = ds.naturalHeight, Tj.drawImage(ds, 0, 0);
                        const ss = Uj.toDataURL(qs.type, qs.quality);
                        gs.rr_dataURL = Gs("rr_dataURL", ss)
                      } catch (ss) {
                        if ("anonymous" !== ds.crossOrigin) return ds.crossOrigin = "anonymous", void(ds.complete && 0 !== ds.naturalWidth ? Ys() : ds.addEventListener("load", Ys));
                        console.warn(`Cannot inline img src=${fs}! Error: ${ss}`)
                      }
                      "anonymous" === ds.crossOrigin && (Bs ? gs.crossOrigin = Gs("crossOrigin", Bs) : ds.removeAttribute("crossorigin"))
                    };
                  ds.complete && 0 !== ds.naturalWidth ? Ys() : ds.addEventListener("load", Ys)
                }
                if ("audio" === ps || "video" === ps) {
                  const ds = gs;
                  ds.rr_mediaState = ss.paused ? "paused" : "played", us.add("rr_mediaState"), ds.rr_mediaCurrentTime = ss.currentTime, ds.rr_mediaPlaybackRate = ss.playbackRate, ds.rr_mediaMuted = ss.muted, ds.rr_mediaLoop = ss.loop, ds.rr_mediaVolume = ss.volume
                }
                if (Fs || (ss.scrollLeft && (gs.rr_scrollLeft = ss.scrollLeft), ss.scrollTop && (gs.rr_scrollTop = ss.scrollTop)), Os) {
                  var Ws, Hs, vs;
                  const {
                    width: ds,
                    height: fs,
                    left: Bs,
                    top: Gs
                  } = ss.getBoundingClientRect(), Ys = null === (Ws = xs.defaultView) || void 0 === Ws ? void 0 : Ws.getComputedStyle(ss);
                  gs = {
                    class: gs.class,
                    rr_width: `${ds}px`,
                    rr_height: `${fs}px`,
                    rr_left: `${Math.floor(Bs+((null===(Hs=xs.defaultView)||void 0===Hs?void 0:Hs.scrollX)||0))}px`,
                    rr_top: `${Math.floor(Gs+((null===(vs=xs.defaultView)||void 0===vs?void 0:vs.scrollY)||0))}px`
                  }, us.add("rr_width"), us.add("rr_height"), us.add("rr_left"), us.add("rr_top"), Ys && (gs.rr_position = Ys.position || "static", us.add("rr_position"), Ys.transform && "none" !== Ys.transform && (gs.rr_transform = Ys.transform, us.add("rr_transform")), Ys.display && Ys.display.startsWith("inline") && (gs.rr_display = Ys.display, us.add("rr_display")))
                }
                if ("iframe" !== ps || Vs(gs.src) || (ss.contentDocument || (gs.rr_src = gs.src), delete gs.src), rs || Es)
                  for (const [ws, cs] of Object.entries(gs)) "string" != typeof cs && null !== cs || (gs[ws] = ej({
                    element: ss,
                    name: ws,
                    value: cs,
                    maskAllElementAttributes: rs,
                    maskAttributeFn: Es,
                    isGenerated: us.has(ws)
                  }));
                bs = !0;
                try {
                  customElements.get(ps) && (Ss = !0)
                } catch (ss) {}
                return {
                  type: ws.Element,
                  tagName: ps,
                  attributes: gs,
                  childNodes: [],
                  isSVG: (Us = ss, Boolean("svg" === Us.tagName || Us.ownerSVGElement) || void 0),
                  needBlock: Os,
                  rootId: is,
                  isCustom: Ss
                };
                var Us
              }(ss, {
                doc: xs,
                blockClass: Bs,
                blockSelector: Gs,
                inlineStylesheet: Xs,
                maskInputOptions: rs,
                maskInputFn: qs,
                maskAllElementAttributes: Ns,
                maskAttributeFn: Ks,
                dataURLOptions: Ls,
                inlineImages: Vs,
                recordCanvas: Fs,
                canvasMaskingConfigured: is,
                keepIframeSrcFn: Os,
                newlyAddedElement: ps,
                rootId: us
              });
            case ss.TEXT_NODE:
              return function(ss, ds) {
                const {
                  needsMask: xs,
                  maskTextFn: fs,
                  rootId: Bs
                } = ds, Gs = cs.parentNode(ss), Ys = Gs && Gs.tagName;
                let Xs = cs.textContent(ss);
                const rs = "STYLE" === Ys || void 0,
                  Es = "SCRIPT" === Ys || void 0;
                if (rs && Xs) {
                  try {
                    var qs;
                    if (ss.nextSibling || ss.previousSibling);
                    else if (jj(Gs.sheet));
                    else if (null === (qs = Gs.sheet) || void 0 === qs ? void 0 : qs.cssRules) {
                      const ss = Nj(Gs.sheet);
                      ss && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(ss) && (Xs = ss)
                    }
                  } catch (ds) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${ds}`, ss)
                  }
                  Xs = vj(Xs, Ij(ds.doc))
                }
                return Es && (Xs = "SCRIPT_PLACEHOLDER"), !rs && !Es && Xs && xs && (Xs = fs ? fs(Xs, cs.parentElement(ss)) : Xs.replace(/[\S]/g, "*")), {
                  type: ws.Text,
                  textContent: Xs || "",
                  isStyle: rs,
                  rootId: Bs
                }
              }(ss, {
                doc: xs,
                needsMask: Ys,
                maskTextFn: Es,
                rootId: us
              });
            case ss.CDATA_SECTION_NODE:
              return {
                type: ws.CDATA, textContent: "", rootId: us
              };
            case ss.COMMENT_NODE:
              return {
                type: ws.Comment, textContent: cs.textContent(ss) || "", rootId: us
              };
            default:
              return !1
          }
        }(ss, {
          doc: xs,
          mirror: fs,
          blockClass: Bs,
          blockSelector: Gs,
          needsMask: ys,
          inlineStylesheet: Es,
          maskInputOptions: qs,
          maskTextFn: Ns,
          maskInputFn: Ks,
          maskAllElementAttributes: Ls,
          maskAttributeFn: Vs,
          dataURLOptions: is,
          inlineImages: Os,
          recordCanvas: ps,
          canvasMaskingConfigured: us,
          keepIframeSrcFn: Hs,
          newlyAddedElement: vs
        });
        if (!As) return console.warn(ss, "not serialized"), null;
        let zs;
        zs = fs.hasNode(ss) ? fs.getId(ss) : function(ss, ds) {
          if (ds.comment && ss.type === ws.Comment) return !0;
          if (ss.type === ws.Element) {
            if (ds.script && ("script" === ss.tagName || "link" === ss.tagName && ("preload" === ss.attributes.rel && "script" === ss.attributes.as || "modulepreload" === ss.attributes.rel) || "link" === ss.tagName && "prefetch" === ss.attributes.rel && "string" == typeof ss.attributes.href && "js" === function(ss) {
                var ds;
                let xs;
                try {
                  xs = new URL(ss, window.location.href)
                } catch (ss) {
                  return null
                }
                const fs = xs.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (ds = null == fs ? void 0 : fs[1]) && void 0 !== ds ? ds : null
              }(ss.attributes.href))) return !0;
            if (ds.headFavicon && ("link" === ss.tagName && "shortcut icon" === ss.attributes.rel || "meta" === ss.tagName && (jd(ss.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === jd(ss.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(jd(ss.attributes.rel))))) return !0;
            if ("meta" === ss.tagName) {
              if (ds.headMetaDescKeywords && jd(ss.attributes.name).match(/^description|keywords$/)) return !0;
              if (ds.headMetaSocial && (jd(ss.attributes.property).match(/^(og|twitter|fb):/) || jd(ss.attributes.name).match(/^(og|twitter):/) || "pinterest" === jd(ss.attributes.name))) return !0;
              if (ds.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(jd(ss.attributes.name))) return !0;
              if (ds.headMetaHttpEquiv && void 0 !== ss.attributes["http-equiv"]) return !0;
              if (ds.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(jd(ss.attributes.name)) || jd(ss.attributes.property).match(/^article:/) || jd(ss.attributes.property).match(/^product:/))) return !0;
              if (ds.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(jd(ss.attributes.name))) return !0
            }
          }
          return !1
        }(As, Fs) || !Zs && As.type === ws.Text && !As.isStyle && !As.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Aj();
        const ls = Object.assign(As, {
          id: zs
        });
        if (fs.add(ss, ls), -2 === zs) return null;
        gs && gs(ss);
        let os = !rs;
        if (ls.type === ws.Element) {
          os = os && !ls.needBlock, delete ls.needBlock;
          const ds = cs.shadowRoot(ss);
          ds && Xj(ds) && (ls.isShadowHost = !0)
        }
        if ((ls.type === ws.Document || ls.type === ws.Element) && os) {
          Fs.headWhitespace && ls.type === ws.Element && "head" === ls.tagName && (Zs = !1);
          const ds = {
            doc: xs,
            mirror: fs,
            blockClass: Bs,
            blockSelector: Gs,
            needsMask: ys,
            maskTextClass: Ys,
            maskTextSelector: Xs,
            skipChild: rs,
            inlineStylesheet: Es,
            maskInputOptions: qs,
            maskTextFn: Ns,
            maskInputFn: Ks,
            maskAllElementAttributes: Ls,
            maskAttributeFn: Vs,
            slimDOMOptions: Fs,
            dataURLOptions: is,
            inlineImages: Os,
            recordCanvas: ps,
            canvasMaskingConfigured: us,
            preserveWhiteSpace: Zs,
            onSerialize: gs,
            onIframeLoad: es,
            iframeLoadTimeout: Rs,
            onIframeListenerRegistered: Ss,
            onStylesheetLoad: bs,
            stylesheetLoadTimeout: Ws,
            keepIframeSrcFn: Hs,
            depth: Us + 1,
            maxDepth: Ts
          };
          if (ls.type === ws.Element && "textarea" === ls.tagName && void 0 !== ls.attributes.value);
          else
            for (const xs of Array.from(cs.childNodes(ss))) {
              const ss = fd(xs, ds);
              ss && ls.childNodes.push(ss)
            }
          let vs = null;
          if (Gj(ss) && (vs = cs.shadowRoot(ss)))
            for (const ss of Array.from(cs.childNodes(vs))) {
              const xs = fd(ss, ds);
              xs && (Xj(vs) && (xs.isShadow = !0), ls.childNodes.push(xs))
            }
        }
        const Qs = cs.parentNode(ss);
        if (Qs && Yj(Qs) && Xj(Qs) && (ls.isShadow = !0), ls.type === ws.Element && "iframe" === ls.tagName) {
          const ds = function(ss, ds, xs) {
            const fs = () => {},
              Bs = ss.contentWindow;
            if (!Bs) return fs;
            let Gs;
            try {
              Gs = Bs.document.readyState
            } catch (ss) {
              return fs
            }
            const Ys = () => ds();
            if ("complete" !== Gs) {
              let fs = !1,
                Bs = null;
              const Gs = () => {
                  fs || (fs = !0, null !== Bs && (clearTimeout(Bs), Bs = null), hj(ss, "load", Xs), ss.addEventListener("load", Ys), ds())
                },
                Xs = () => Gs();
              return Bs = setTimeout(Gs, xs), ss.addEventListener("load", Xs), () => {
                null !== Bs && (clearTimeout(Bs), Bs = null), fs ? hj(ss, "load", Ys) : (fs = !0, hj(ss, "load", Xs))
              }
            }
            const Xs = "about:blank";
            let rs;
            try {
              rs = Bs.location.href
            } catch (ss) {
              return fs
            }
            if (rs !== Xs || ss.src === Xs || "" === ss.src) {
              const xs = setTimeout(ds, 0);
              return ss.addEventListener("load", Ys), () => {
                clearTimeout(xs), hj(ss, "load", Ys)
              }
            }
            return ss.addEventListener("load", Ys), () => {
              hj(ss, "load", Ys)
            }
          }(ss, (() => {
            const ds = ss.contentDocument;
            if (ds && es) {
              const xs = fd(ds, {
                doc: ds,
                mirror: fs,
                blockClass: Bs,
                blockSelector: Gs,
                needsMask: ys,
                maskTextClass: Ys,
                maskTextSelector: Xs,
                skipChild: !1,
                inlineStylesheet: Es,
                maskInputOptions: qs,
                maskTextFn: Ns,
                maskInputFn: Ks,
                maskAllElementAttributes: Ls,
                maskAttributeFn: Vs,
                slimDOMOptions: Fs,
                dataURLOptions: is,
                inlineImages: Os,
                recordCanvas: ps,
                canvasMaskingConfigured: us,
                preserveWhiteSpace: Zs,
                onSerialize: gs,
                onIframeLoad: es,
                iframeLoadTimeout: Rs,
                onIframeListenerRegistered: Ss,
                onStylesheetLoad: bs,
                stylesheetLoadTimeout: Ws,
                keepIframeSrcFn: Hs,
                depth: Us + 1,
                maxDepth: Ts
              });
              xs && es(ss, xs)
            }
          }), Rs);
          null == Ss || Ss(ss, ds)
        }
        return ls.type === ws.Element && "link" === ls.tagName && nj(ls.attributes.rel) && function(ds, rs, ws) {
          if (Dj.has(ds)) return;
          let Ss;
          try {
            Ss = ds.sheet
          } catch (ss) {
            return
          }
          if (Ss) return;
          const cs = new AbortController;
          let vs = !1;
          const Cs = () => {
              if (!vs) {
                vs = !0;
                try {
                  (() => {
                    if (bs) {
                      const ds = fd(ss, {
                        doc: xs,
                        mirror: fs,
                        blockClass: Bs,
                        blockSelector: Gs,
                        needsMask: ys,
                        maskTextClass: Ys,
                        maskTextSelector: Xs,
                        skipChild: !1,
                        inlineStylesheet: Es,
                        maskInputOptions: qs,
                        maskTextFn: Ns,
                        maskInputFn: Ks,
                        maskAllElementAttributes: Ls,
                        maskAttributeFn: Vs,
                        slimDOMOptions: Fs,
                        dataURLOptions: is,
                        inlineImages: Os,
                        recordCanvas: ps,
                        canvasMaskingConfigured: us,
                        preserveWhiteSpace: Zs,
                        onSerialize: gs,
                        onIframeLoad: es,
                        iframeLoadTimeout: Rs,
                        onStylesheetLoad: bs,
                        stylesheetLoadTimeout: Ws,
                        keepIframeSrcFn: Hs,
                        depth: Us,
                        maxDepth: Ts
                      });
                      ds && bs(ss, ds)
                    }
                  })()
                } finally {
                  Dj.delete(ds), cs.abort()
                }
              }
            },
            As = setTimeout(Cs, ws);
          cs.signal.addEventListener("abort", (() => clearTimeout(As)), {
            once: !0
          }), ds.addEventListener("load", Cs, {
            signal: cs.signal,
            once: !0
          }), Dj.set(ds, cs)
        }(ss, 0, Ws), ls
      }

      function Jd(ss) {
        return !0 === ss || "all" === ss ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === ss,
          headMetaDescKeywords: "all" === ss,
          headTitleMutations: "all" === ss
        } : !1 === ss ? {} : ss
      }
      var Bd = class ss {
        constructor() {
          Bj(this, "parentElement", null), Bj(this, "parentNode", null), Bj(this, "ownerDocument", void 0), Bj(this, "firstChild", null), Bj(this, "lastChild", null), Bj(this, "previousSibling", null), Bj(this, "nextSibling", null), Bj(this, "ELEMENT_NODE", 1), Bj(this, "TEXT_NODE", 3), Bj(this, "nodeType", void 0), Bj(this, "nodeName", void 0), Bj(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const ss = [];
          let ds = this.firstChild;
          for (; ds;) ss.push(ds), ds = ds.nextSibling;
          return ss
        }
        contains(ds) {
          if (!(ds instanceof ss)) return !1;
          if (ds.ownerDocument !== this.ownerDocument) return !1;
          if (ds === this) return !0;
          for (; ds.parentNode;) {
            if (ds.parentNode === this) return !0;
            ds = ds.parentNode
          }
          return !1
        }
        appendChild(ss) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(ss, ds) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(ss) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function Gd(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const fs = {
          capture: !0,
          passive: !0
        };
        return xs.addEventListener(ss, ds, fs), () => Yd(xs, ss, ds, fs)
      }

      function Yd(ss, ds, xs, fs) {
        Xd((() => {
          const Bs = ss.removeEventListener;
          "function" == typeof Bs && (void 0 !== fs ? Bs.call(ss, ds, xs, fs) : Bs.call(ss, ds, xs))
        }))
      }

      function Xd(ss) {
        try {
          ss()
        } catch (ss) {
          if (!(ss instanceof DOMException && "SecurityError" === ss.name)) throw ss
        }
      }

      function rd(ss) {
        ss.forEach((ss => {
          if ("function" == typeof ss) try {
            ss()
          } catch (ss) {}
        }))
      }
      var Ed = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        qd = {
          map: {},
          getId: () => (console.warn(Ed), -1),
          dGs: () => (console.warn(Ed), null),
          removeNodeFromMap() {
            console.warn(Ed)
          },
          has: () => (console.warn(Ed), !1),
          reset() {
            console.warn(Ed)
          }
        };

      function Nd(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          fs = null,
          Bs = 0;
        return function() {
          for (var Gs = arguments.length, Ys = new Array(Gs), Xs = 0; Xs < Gs; Xs++) Ys[Xs] = arguments[Xs];
          const rs = Date.now();
          Bs || !1 !== xs.leading || (Bs = rs);
          const Es = ds - (rs - Bs),
            qs = this;
          0 >= Es || Es > ds ? (fs && (clearTimeout(fs), fs = null), Bs = rs, ss.apply(qs, Ys)) : fs || !1 === xs.trailing || (fs = setTimeout((() => {
            Bs = !1 === xs.leading ? 0 : Date.now(), fs = null, ss.apply(qs, Ys)
          }), Es))
        }
      }

      function Kd(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const Gs = Bs.Object.getOwnPropertyDescriptor(ss, ds),
          Ys = () => Kd(ss, ds, Gs || {}, !0);
        if (fs) return Bs.Object.defineProperty(ss, ds, xs), Ys;
        const Xs = function(ss) {
          let ds = "function" == typeof ss.setTimeout ? ss.setTimeout : void 0;
          try {
            var xs, fs;
            const Bs = null === (xs = ss.Zone) || void 0 === xs || null === (fs = xs.__symbol__) || void 0 === fs ? void 0 : fs.call(xs, "setTimeout"),
              Gs = Bs ? ss[Bs] : void 0;
            "function" == typeof Gs && (ds = Gs)
          } catch (ss) {}
          if (!ds) return () => {};
          const Bs = ds;
          return ds => {
            try {
              Bs.call(ss, ds, 0)
            } catch (ss) {}
          }
        }(Bs);
        return Bs.Object.defineProperty(ss, ds, {
          set(ss) {
            if (Xs((() => {
                try {
                  xs.set.call(this, ss)
                } catch (ss) {}
              })), Gs && Gs.set) {
              if (Gs.get) try {
                Gs.get.call(this)
              } catch (ss) {
                return
              }
              Gs.set.call(this, ss)
            }
          }
        }), Ys
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (qd = new Proxy(qd, {
        get: (ss, ds, xs) => ("map" === ds && console.warn(Ed), Reflect.get(ss, ds, xs))
      }));
      var wd = Date.now;

      function Ld(ss) {
        var ds, xs, fs, Bs;
        const Gs = ss.document;
        return {
          left: Gs.scrollingElement ? Gs.scrollingElement.scrollLeft : void 0 !== ss.pageXOffset ? ss.pageXOffset : Gs.documentElement.scrollLeft || (null == Gs ? void 0 : Gs.body) && (null === (ds = cs.parentElement(Gs.body)) || void 0 === ds ? void 0 : ds.scrollLeft) || (null == Gs || null === (xs = Gs.body) || void 0 === xs ? void 0 : xs.scrollLeft) || 0,
          top: Gs.scrollingElement ? Gs.scrollingElement.scrollTop : void 0 !== ss.pageYOffset ? ss.pageYOffset : (null == Gs ? void 0 : Gs.documentElement.scrollTop) || (null == Gs ? void 0 : Gs.body) && (null === (fs = cs.parentElement(Gs.body)) || void 0 === fs ? void 0 : fs.scrollTop) || (null == Gs || null === (Bs = Gs.body) || void 0 === Bs ? void 0 : Bs.scrollTop) || 0
        }
      }

      function Vd() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function Fd() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function Od(ss) {
        return ss ? ss.nodeType === ss.ELEMENT_NODE ? ss : cs.parentElement(ss) : null
      }

      function pd(ss, ds, xs, fs) {
        if (!ss) return !1;
        const Bs = Od(ss);
        if (!Bs) return !1;
        try {
          if ("string" == typeof ds) {
            if (Bs.classList.contains(ds)) return !0;
            if (fs && null !== Bs.closest("." + ds)) return !0
          } else if (Mj(Bs, ds, fs)) return !0
        } catch (ss) {}
        if (xs) {
          if (Bs.matches(xs)) return !0;
          if (fs && null !== Bs.closest(xs)) return !0
        }
        return !1
      }

      function ud(ss, ds, xs) {
        return !("TITLE" !== ss.tagName || !xs.headTitleMutations) || -2 === ds.getId(ss)
      }

      function gd(ss, ds) {
        if (Yj(ss)) return !1;
        const xs = ds.getId(ss);
        if (!ds.has(xs)) return !0;
        const fs = cs.parentNode(ss);
        return (!fs || fs.nodeType !== ss.DOCUMENT_NODE) && (!fs || gd(fs, ds))
      }

      function ed(ss) {
        return Boolean(ss.changedTouches)
      }

      function Rd(ss, ds) {
        return Boolean("IFRAME" === ss.nodeName && ds.getMeta(ss))
      }

      function Sd(ss, ds) {
        return Boolean("LINK" === ss.nodeName && ss.nodeType === ss.ELEMENT_NODE && ss.getAttribute && "stylesheet" === ss.getAttribute("rel") && ds.getMeta(ss))
      }

      function bd(ss) {
        return !!ss && (ss instanceof Bd && "shadowRoot" in ss ? Boolean(ss.shadowRoot) : Boolean(cs.shadowRoot(ss)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (wd = () => (new Date).getTime());
      var Wd = class {
        constructor() {
          Bj(this, "id", 1), Bj(this, "styleIDMap", new WeakMap), Bj(this, "idStyleMap", new Map)
        }
        getId(ss) {
          var ds;
          return null !== (ds = this.styleIDMap.get(ss)) && void 0 !== ds ? ds : -1
        }
        has(ss) {
          return this.styleIDMap.has(ss)
        }
        add(ss, ds) {
          if (this.has(ss)) return this.getId(ss);
          let xs;
          return xs = void 0 === ds ? this.id++ : ds, this.styleIDMap.set(ss, xs), this.idStyleMap.set(xs, ss), xs
        }
        getStyle(ss) {
          return this.idStyleMap.get(ss) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function cd(ss) {
        var ds;
        let xs = null;
        return "getRootNode" in ss && (null === (ds = cs.getRootNode(ss)) || void 0 === ds ? void 0 : ds.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && cs.host(cs.getRootNode(ss)) && (xs = cs.host(cs.getRootNode(ss))), xs
      }

      function Hd(ss) {
        const ds = ss.ownerDocument;
        if (!ds) return !1;
        if (cs.contains(ds, ss)) return !0;
        const xs = cs.isConnected(ss);
        return "boolean" == typeof xs ? xs : function(ss) {
          const ds = ss.ownerDocument;
          if (!ds) return !1;
          const xs = function(ss) {
            let ds, xs = ss;
            for (; ds = cd(xs);) xs = ds;
            return xs
          }(ss);
          return cs.contains(ds, xs)
        }(ss)
      }

      function vd(ss) {
        return "__ln" in ss
      }
      var Ud, Td = class {
          constructor() {
            Bj(this, "length", 0), Bj(this, "head", null), Bj(this, "tail", null)
          }
          get(ss) {
            if (ss >= this.length) throw new Error("Position outside of list range");
            let ds = this.head;
            for (let xs = 0; ss > xs; xs++) ds = (null == ds ? void 0 : ds.next) || null;
            return ds
          }
          addNode(ss) {
            const ds = {
              value: ss,
              previous: null,
              next: null
            };
            if (ss.__ln = ds, ss.previousSibling && vd(ss.previousSibling)) {
              const xs = ss.previousSibling.__ln.next;
              ds.next = xs, ds.previous = ss.previousSibling.__ln, ss.previousSibling.__ln.next = ds, xs && (xs.previous = ds)
            } else if (ss.nextSibling && vd(ss.nextSibling) && ss.nextSibling.__ln.previous) {
              const xs = ss.nextSibling.__ln.previous;
              ds.previous = xs, ds.next = ss.nextSibling.__ln, ss.nextSibling.__ln.previous = ds, xs && (xs.next = ds)
            } else this.head && (this.head.previous = ds), ds.next = this.head, this.head = ds;
            null === ds.next && (this.tail = ds), this.length++
          }
          removeNode(ss) {
            const ds = ss.__ln;
            this.head && (ds.previous ? (ds.previous.next = ds.next, ds.next ? ds.next.previous = ds.previous : this.tail = ds.previous) : (this.head = ds.next, this.head ? this.head.previous = null : this.tail = null), ss.__ln && delete ss.__ln, this.length--)
          }
        },
        yd = (ss, ds) => `${ss}@${ds}`,
        Zd = class {
          constructor() {
            Bj(this, "frozen", !1), Bj(this, "locked", !1), Bj(this, "texts", []), Bj(this, "attributes", []), Bj(this, "attributeMap", new WeakMap), Bj(this, "generatedAttributes", new WeakMap), Bj(this, "removes", []), Bj(this, "mapRemoves", new Set), Bj(this, "movedMap", {}), Bj(this, "addedSet", new Set), Bj(this, "movedSet", new Set), Bj(this, "droppedSet", new Set), Bj(this, "removesSubTreeCache", new Set), Bj(this, "mutationCb", void 0), Bj(this, "blockClass", void 0), Bj(this, "blockSelector", void 0), Bj(this, "maskTextClass", void 0), Bj(this, "maskTextSelector", void 0), Bj(this, "inlineStylesheet", void 0), Bj(this, "maskInputOptions", void 0), Bj(this, "maskTextFn", void 0), Bj(this, "maskInputFn", void 0), Bj(this, "maskAllElementAttributes", void 0), Bj(this, "maskAttributeFn", void 0), Bj(this, "keepIframeSrcFn", void 0), Bj(this, "recordCanvas", void 0), Bj(this, "canvasMaskingConfigured", void 0), Bj(this, "inlineImages", void 0), Bj(this, "slimDOMOptions", void 0), Bj(this, "dataURLOptions", void 0), Bj(this, "doc", void 0), Bj(this, "mirror", void 0), Bj(this, "iframeManager", void 0), Bj(this, "stylesheetManager", void 0), Bj(this, "shadowDomManager", void 0), Bj(this, "canvasManager", void 0), Bj(this, "processedNodeManager", void 0), Bj(this, "unattachedDoc", void 0), Bj(this, "canvasManagerReleased", !1), Bj(this, "processMutations", (ss => {
              ss.forEach(this.processMutation), this.emit()
            })), Bj(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const ss = Hs(),
                ds = ys();
              try {
                this.processBufferedMutations()
              } finally {
                xs = Hs() - ss, fs = ds, Cs > 0 || Zs(xs, null != fs ? fs : vs) || xs > ks.slowestBatchMs && (ks.slowestBatchMs = xs)
              }
              var xs, fs
            })), Bj(this, "processBufferedMutations", (() => {
              const ss = [],
                ds = new Set,
                xs = new Td,
                fs = ss => {
                  let ds = ss,
                    xs = -2;
                  for (; - 2 === xs;) ds = ds && ds.nextSibling, xs = ds && this.mirror.getId(ds);
                  return xs
                };
              let Bs;
              const Gs = Gs => {
                var Ys;
                const Xs = cs.parentNode(Gs);
                if (!Xs || !Hd(Gs) || "TEXTAREA" === Xs.tagName) return;
                if (this.isBlockedAtEmission(Xs)) return;
                const rs = Yj(Xs) ? this.mirror.getId(cd(Gs)) : this.mirror.getId(Xs),
                  Es = fs(Gs);
                if (-1 === rs || -1 === Es) return xs.addNode(Gs);
                null !== (Ys = Bs) && void 0 !== Ys || (Bs = {
                  doc: this.doc,
                  mirror: this.mirror,
                  blockClass: this.blockClass,
                  blockSelector: this.blockSelector,
                  maskTextClass: this.maskTextClass,
                  maskTextSelector: this.maskTextSelector,
                  skipChild: !0,
                  newlyAddedElement: !0,
                  inlineStylesheet: this.inlineStylesheet,
                  maskInputOptions: this.maskInputOptions,
                  maskTextFn: this.maskTextFn,
                  maskInputFn: this.maskInputFn,
                  maskAllElementAttributes: this.maskAllElementAttributes,
                  maskAttributeFn: this.maskAttributeFn,
                  slimDOMOptions: this.slimDOMOptions,
                  dataURLOptions: this.dataURLOptions,
                  recordCanvas: this.recordCanvas,
                  canvasMaskingConfigured: this.canvasMaskingConfigured,
                  inlineImages: this.inlineImages,
                  onSerialize: ss => {
                    Rd(ss, this.mirror) && this.iframeManager.addIframe(ss), Sd(ss, this.mirror) && this.stylesheetManager.trackLinkElement(ss), bd(ss) && !pd(ss, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(cs.shadowRoot(ss), this.doc)
                  },
                  onIframeLoad: (ss, ds) => {
                    this.iframeManager.attachIframe(ss, ds), this.shadowDomManager.observeAttachShadow(ss)
                  },
                  onIframeListenerRegistered: (ss, ds) => {
                    this.iframeManager.registerLoadListenerDisposer(ss, ds)
                  },
                  onStylesheetLoad: (ss, ds) => {
                    this.stylesheetManager.attachLinkElement(ss, ds)
                  }
                });
                const qs = fd(Gs, Bs);
                qs && (ss.push({
                  parentId: rs,
                  nextId: Es,
                  node: qs
                }), ds.add(qs.id))
              };
              for (const rs of this.mapRemoves) this.mapRemoves.delete(rs), this.mirror.removeNodeFromMap(rs);
              for (const rs of this.movedSet) Ad(this.removesSubTreeCache, rs) && !this.movedSet.has(cs.parentNode(rs)) || Gs(rs);
              for (const rs of this.addedSet) zd(this.droppedSet, rs) || Ad(this.removesSubTreeCache, rs) ? zd(this.movedSet, rs) ? Gs(rs) : this.droppedSet.add(rs) : Gs(rs);
              let Ys = null;
              for (; xs.length;) {
                let ss = null;
                if (Ys) {
                  const ds = this.mirror.getId(cs.parentNode(Ys.value)),
                    xs = fs(Ys.value); - 1 !== ds && -1 !== xs && (ss = Ys)
                }
                if (!ss) {
                  let ds = xs.tail;
                  for (; ds;) {
                    const xs = ds;
                    if (ds = ds.previous, xs) {
                      const ds = this.mirror.getId(cs.parentNode(xs.value));
                      if (-1 === fs(xs.value)) continue;
                      if (-1 !== ds) {
                        ss = xs;
                        break
                      } {
                        const ds = cs.parentNode(xs.value);
                        if (ds && ds.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const fs = cs.host(ds);
                          if (-1 !== this.mirror.getId(fs)) {
                            ss = xs;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!ss) {
                  for (; xs.head;) xs.removeNode(xs.head.value);
                  break
                }
                Ys = ss.previous, xs.removeNode(ss.value), Gs(ss.value)
              }
              const Xs = {
                texts: this.texts.filter((ss => !this.isBlockedAtEmission(ss.node))).map((ss => {
                  const ds = ss.node,
                    xs = cs.parentNode(ds);
                  return xs && "TEXTAREA" === xs.tagName && this.genTextAreaValueMutation(xs), {
                    id: this.mirror.getId(ds),
                    value: ss.value
                  }
                })).filter((ss => !ds.has(ss.id))).filter((ss => this.mirror.has(ss.id))),
                attributes: this.attributes.filter((ss => !this.isBlockedAtEmission(ss.node))).map((ss => {
                  const {
                    attributes: ds
                  } = ss;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof ds.style) {
                    const xs = JSON.stringify(ss.styleDiff),
                      fs = JSON.stringify(ss._unchangedStyles);
                    ds.style.length > xs.length && (xs + fs).split("var(").length === ds.style.split("var(").length && (ds.style = ss.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [fs, Bs] of Object.entries(ds))
                      if ("string" == typeof Bs || null === Bs) {
                        var xs;
                        ds[fs] = ej({
                          element: ss.node,
                          name: fs,
                          value: Bs,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (xs = this.generatedAttributes.get(ss.node)) || void 0 === xs ? void 0 : xs.has(fs)
                        })
                      } return {
                    id: this.mirror.getId(ss.node),
                    attributes: ds
                  }
                })).filter((ss => !ds.has(ss.id))).filter((ss => this.mirror.has(ss.id))),
                removes: this.removes,
                adds: ss
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (Xs.texts.length || Xs.attributes.length || Xs.removes.length || Xs.adds.length) && this.mutationCb(Xs)
            })), Bj(this, "bufferBelongsToIframe", (ss => this.doc === ss.contentDocument)), Bj(this, "genTextAreaValueMutation", (ss => {
              let ds = this.attributeMap.get(ss);
              ds || (ds = {
                node: ss,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(ds), this.attributeMap.set(ss, ds));
              const xs = Array.from(cs.childNodes(ss), (ss => cs.textContent(ss) || "")).join("");
              ds.attributes.value = pj({
                element: ss,
                maskInputOptions: this.maskInputOptions,
                tagName: ss.tagName,
                type: Sj(ss),
                value: xs,
                maskInputFn: this.maskInputFn
              })
            })), Bj(this, "processMutation", (ss => {
              if (!ud(ss.target, this.mirror, this.slimDOMOptions)) switch (ss.type) {
                case "characterData": {
                  const ds = cs.textContent(ss.target);
                  pd(ss.target, this.blockClass, this.blockSelector, !1) || ds === ss.oldValue || this.texts.push({
                    value: tj(ss.target, this.maskTextClass, this.maskTextSelector, !0) && ds ? this.maskTextFn ? this.maskTextFn(ds, Od(ss.target)) : ds.replace(/[\S]/g, "*") : ds,
                    node: ss.target
                  });
                  break
                }
                case "attributes": {
                  var ds;
                  const fs = ss.target,
                    Bs = uj(fs.tagName),
                    Gs = ss.attributeName,
                    Ys = null !== (ds = ss.attributeNamespace) && void 0 !== ds ? ds : null;
                  let Xs = function(ss, ds, xs) {
                      if (!xs) return ds;
                      const fs = ss.getAttributeNodeNS(xs, ds);
                      if (fs) return fs.name;
                      if ("http://www.w3.org/1999/xlink" === xs) return `xlink:${ds}`;
                      if ("http://www.w3.org/XML/1998/namespace" === xs) return `xml:${ds}`;
                      if ("http://www.w3.org/2000/xmlns/" === xs) return "xmlns" === ds ? ds : `xmlns:${ds}`;
                      const Bs = ss.lookupPrefix(xs);
                      return Bs ? `${Bs}:${ds}` : ds
                    }(fs, Gs, Ys),
                    rs = Ys ? fs.getAttributeNS(Ys, Gs) : ss.target.getAttribute(Gs);
                  if ("value" === Xs) {
                    const ss = fs,
                      ds = Sj(ss);
                    rs = pj({
                      element: ss,
                      maskInputOptions: this.maskInputOptions,
                      tagName: fs.tagName,
                      type: ds,
                      value: rs,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (pd(ss.target, this.blockClass, this.blockSelector, !1) || rs === ss.oldValue) return;
                  let Es = this.attributeMap.get(ss.target);
                  const qs = "iframe" === Bs && "src" === Xs;
                  if (qs && !this.keepIframeSrcFn(rs) && fs.contentDocument) return;
                  if ("type" === Xs && "input" === Bs && "password" === (ss.oldValue || "").toLowerCase() && fs.setAttribute("data-rr-is-password", "true"), !Pj(Bs, Xs)) {
                    var xs;
                    Es || (Es = {
                      node: ss.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(Es), this.attributeMap.set(ss.target, Es));
                    const ds = kj(this.doc, Bs, uj(Xs), rs, fs, this.dataURLOptions);
                    if (qs && !this.keepIframeSrcFn(rs) && (Xs = "rr_src"), Es.attributes[Xs] = ds, null === (xs = this.generatedAttributes.get(ss.target)) || void 0 === xs || xs.delete(Xs), "style" === Xs) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (ss) {
                        this.unattachedDoc = this.doc
                      }
                      const ds = this.unattachedDoc.createElement("span"),
                        xs = fs.style;
                      ss.oldValue && (ds.style.cssText = ss.oldValue);
                      for (const ss of Array.from(xs)) {
                        const fs = xs.getPropertyValue(ss),
                          Bs = xs.getPropertyPriority(ss);
                        fs !== ds.style.getPropertyValue(ss) || Bs !== ds.style.getPropertyPriority(ss) ? Es.styleDiff[ss] = "" === Bs ? fs : [fs, Bs] : Es._unchangedStyles[ss] = [fs, Bs]
                      }
                      for (const ss of Array.from(ds.style)) "" === xs.getPropertyValue(ss) && (Es.styleDiff[ss] = !1)
                    } else if ("open" === Xs && "dialog" === Bs) {
                      Es.attributes.rr_open_mode = fs.matches("dialog:modal") ? "modal" : "non-modal";
                      let ds = this.generatedAttributes.get(ss.target);
                      ds || (ds = new Set, this.generatedAttributes.set(ss.target, ds)), ds.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (pd(ss.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === ss.target.tagName) return void this.genTextAreaValueMutation(ss.target);
                  ss.addedNodes.forEach((ds => this.genAdds(ds, ss.target))), ss.removedNodes.forEach((ds => {
                    const xs = this.mirror.getId(ds),
                      fs = Yj(ss.target) ? this.mirror.getId(cs.host(ss.target)) : this.mirror.getId(ss.target);
                    pd(ss.target, this.blockClass, this.blockSelector, !1) || ud(ds, this.mirror, this.slimDOMOptions) || ! function(ss, ds) {
                      return -1 !== ds.getId(ss)
                    }(ds, this.mirror) || (this.addedSet.has(ds) ? (Cd(this.addedSet, ds), this.droppedSet.add(ds)) : this.addedSet.has(ss.target) && -1 === xs || gd(ss.target, this.mirror) || (this.movedSet.has(ds) && this.movedMap[yd(xs, fs)] ? Cd(this.movedSet, ds) : (this.removes.push({
                      parentId: fs,
                      id: xs,
                      isShadow: !(!Yj(ss.target) || !Xj(ss.target)) || void 0
                    }), function(ss, ds) {
                      const xs = [ss];
                      for (; xs.length;) {
                        const ss = xs.pop();
                        ds.has(ss) || (ds.add(ss), cs.childNodes(ss).forEach((ss => xs.push(ss))))
                      }
                    }(ds, this.removesSubTreeCache))), this.mapRemoves.add(ds))
                  }))
              }
            })), Bj(this, "genAdds", ((ss, ds) => {
              if (!this.processedNodeManager.inOtherBuffer(ss, this)) {
                if (this.addedSet.has(ss)) return this.addedSet.delete(ss), void this.addedSet.add(ss);
                if (!this.movedSet.has(ss)) {
                  if (this.mirror.hasNode(ss)) {
                    if (ud(ss, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(ss);
                    let xs = null;
                    ds && this.mirror.hasNode(ds) && (xs = this.mirror.getId(ds)), xs && -1 !== xs && (this.movedMap[yd(this.mirror.getId(ss), xs)] = !0)
                  } else this.addedSet.add(ss), this.droppedSet.delete(ss);
                  if (!pd(ss, this.blockClass, this.blockSelector, !1)) {
                    if (ss.nodeType === ss.TEXT_NODE) return;
                    const ds = cs.childNodes(ss);
                    for (let ss = 0, xs = ds.length; xs > ss; ss++) {
                      const xs = ds[ss];
                      xs && this.genAdds(xs)
                    }
                    if (bd(ss)) {
                      const ds = cs.childNodes(cs.shadowRoot(ss));
                      for (let xs = 0, fs = ds.length; fs > xs; xs++) {
                        const fs = ds[xs];
                        fs && (this.processedNodeManager.add(fs, this), this.genAdds(fs, ss))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(ss) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((ds => {
              this[ds] = ss[ds]
            })), this.canvasManager.acquire()
          }
          freeze() {
            this.frozen = !0, this.canvasManager.freeze()
          }
          unfreeze() {
            this.frozen = !1, this.canvasManager.unfreeze(), this.emit()
          }
          isFrozen() {
            return this.frozen
          }
          lock() {
            this.locked = !0, this.canvasManager.lock()
          }
          unlock() {
            this.locked = !1, this.canvasManager.unlock(), this.emit()
          }
          reset() {
            this.releaseCanvasManager()
          }
          releaseCanvasManager() {
            this.canvasManagerReleased || (this.canvasManagerReleased = !0, this.canvasManager.reset())
          }
          bufferDoc() {
            return this.doc
          }
          destroy() {
            for (const ss of this.mapRemoves) this.mapRemoves.delete(ss), this.mirror.removeNodeFromMap(ss)
          }
          isBlockedAtEmission(ss) {
            const ds = this.blockClass,
              xs = ds && "string" != typeof ds && (ds.global || ds.sticky) ? new RegExp(ds) : null;
            for (; ss;) {
              if (xs && (xs.lastIndex = 0), pd(ss, xs || ds, this.blockSelector, !0)) return !0;
              const fs = "getRootNode" in ss ? cs.getRootNode(ss) : null;
              ss = (null == fs ? void 0 : fs.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? cs.host(fs) : null
            }
            return !1
          }
        };

      function Cd(ss, ds) {
        const xs = [ds];
        for (; xs.length;) {
          const ds = xs.pop();
          if (ss.delete(ds), ds.nodeType === ds.TEXT_NODE) continue;
          const fs = cs.childNodes(ds);
          for (let ss = 0, Bs = fs.length; Bs > ss; ss++) {
            const ds = fs[ss];
            ds && xs.push(ds)
          }
        }
      }

      function Ad(ss, ds, xs) {
        return 0 !== ss.size && function(ss, ds) {
          const xs = cs.parentNode(ds);
          return !!xs && ss.has(xs)
        }(ss, ds)
      }

      function zd(ss, ds) {
        if (0 === ss.size) return !1;
        let xs = cs.parentNode(ds);
        for (; xs;) {
          if (ss.has(xs)) return !0;
          xs = cs.parentNode(xs)
        }
        return !1
      }
      var ld = function(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return Ud ? function() {
            try {
              return ss(...arguments)
            } catch (ss) {
              if (Ud && !0 === Ud(ss, ds)) return;
              throw ss
            }
          } : ss
        },
        od = [];

      function md(ss) {
        try {
          if ("composedPath" in ss) {
            const ds = ss.composedPath();
            if (ds.length) return ds[0]
          } else if ("path" in ss && ss.path.length) return ss.path[0]
        } catch (ss) {}
        return ss && ss.target
      }

      function Id(ss, ds) {
        const xs = new Zd;
        let fs;
        xs.init(ss);
        try {
          fs = new(bs())(ld(xs.processMutations.bind(xs)));
          const Bs = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return ss.attributeFilter && ss.attributeFilter.length > 0 && (Bs.attributeFilter = ss.attributeFilter), fs.observe(ds, Bs), od.push(xs), {
            observer: fs,
            buffer: xs
          }
        } catch (ss) {
          try {
            null == fs || fs.disconnect(), xs.destroy(), xs.reset()
          } catch (ss) {}
          throw ss
        }
      }

      function Qd(ss) {
        let {
          scrollCb: ds,
          doc: xs,
          mirror: fs,
          blockClass: Bs,
          blockSelector: Gs,
          sampling: Ys
        } = ss;
        const Xs = new Map,
          rs = ss => {
            const Ys = md(ss);
            if (!Ys || pd(Ys, Bs, Gs, !0)) return;
            const rs = fs.getId(Ys);
            let Es, qs;
            if (Ys === xs && xs.defaultView) {
              const ss = Ld(xs.defaultView);
              Es = ss.left, qs = ss.top
            } else Es = Ys.scrollLeft, qs = Ys.scrollTop;
            const Ns = `${Es},${qs}`;
            Xs.get(rs) !== Ns && (Xs.set(rs, Ns), ds({
              id: rs,
              x: Es,
              y: qs
            }))
          },
          Es = [Gd("scroll", ld(Nd(ld((ss => rs(ss))), Ys.scroll || 100)), xs)];
        return "onscrollend" in xs && Es.push(Gd("scrollend", ld(rs), xs)), () => Es.forEach((ss => ss()))
      }

      function kd(ss, ds) {
        for (let xs = od.length - 1; xs >= 0; xs--) {
          const fs = od[xs];
          if (!fs) continue;
          let Bs = fs.bufferBelongsToIframe(ss);
          !Bs && ds && ds.has(fs.bufferDoc()) && (Bs = !0), Bs && (fs.reset(), od.splice(xs, 1))
        }
      }
      var Pd = ["INPUT", "TEXTAREA", "SELECT"],
        nd = new WeakMap;

      function Md(ss) {
        return function ss(ds, xs) {
          if (jx("CSSGroupingRule") && ds.parentRule instanceof CSSGroupingRule || jx("CSSMediaRule") && ds.parentRule instanceof CSSMediaRule || jx("CSSSupportsRule") && ds.parentRule instanceof CSSSupportsRule || jx("CSSConditionRule") && ds.parentRule instanceof CSSConditionRule) {
            const fs = Array.from(ds.parentRule.cssRules).indexOf(ds);
            return xs.unshift(fs), ss(ds.parentRule, xs)
          }
          if (ds.parentStyleSheet) {
            const ss = Array.from(ds.parentStyleSheet.cssRules).indexOf(ds);
            xs.unshift(ss)
          }
          return xs
        }(ss, [])
      }

      function td(ss, ds, xs) {
        let fs, Bs;
        return ss ? (ss.ownerNode ? fs = ds.getId(ss.ownerNode) : Bs = xs.getId(ss), {
          styleId: Bs,
          id: fs
        }) : {}
      }

      function hd(ss, ds) {
        let {
          mirror: xs,
          stylesheetManager: fs
        } = ss;
        var Bs, Gs;
        let Ys = null;
        Ys = xs.getId("#document" === ds.nodeName ? ds : cs.host(ds));
        const Xs = "#document" === ds.nodeName ? null === (Bs = ds.defaultView) || void 0 === Bs ? void 0 : Bs.Document : null === (Gs = ds.ownerDocument) || void 0 === Gs || null === (Gs = Gs.defaultView) || void 0 === Gs ? void 0 : Gs.ShadowRoot,
          rs = (null == Xs ? void 0 : Xs.prototype) ? Object.getOwnPropertyDescriptor(null == Xs ? void 0 : Xs.prototype, "adoptedStyleSheets") : void 0;
        return null !== Ys && -1 !== Ys && Xs && rs ? (Object.defineProperty(ds, "adoptedStyleSheets", {
          configurable: rs.configurable,
          enumerable: rs.enumerable,
          get() {
            var ss;
            return null === (ss = rs.get) || void 0 === ss ? void 0 : ss.call(this)
          },
          set(ss) {
            let ds;
            try {
              var xs;
              ds = null === (xs = rs.set) || void 0 === xs ? void 0 : xs.call(this, ss)
            } catch (ss) {
              if (ss && "object" == typeof ss && "NotAllowedError" === ss.name) return;
              throw ss
            }
            if (null !== Ys && -1 !== Ys) try {
              fs.adoptStyleSheets(ss, Ys)
            } catch (ss) {}
            return ds
          }
        }), ld((() => {
          Object.defineProperty(ds, "adoptedStyleSheets", {
            configurable: rs.configurable,
            enumerable: rs.enumerable,
            get: rs.get,
            set: rs.set
          })
        }))) : () => {}
      }
      var Dd = new Set;

      function sx(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const xs = ss.doc.defaultView;
        if (!xs) return () => {};
        let Bs, Gs;
        ! function(ss, ds) {
          const {
            mutationCb: xs,
            mousemoveCb: fs,
            mouseInteractionCb: Bs,
            scrollCb: Gs,
            viewportResizeCb: Ys,
            inputCb: Xs,
            mediaInteractionCb: rs,
            styleSheetRuleCb: Es,
            styleDeclarationCb: qs,
            canvasMutationCb: Ns,
            fontCb: Ks,
            selectionCb: ws,
            customElementCb: Ls
          } = ss;
          ss.mutationCb = function() {
            ds.mutation && ds.mutation(...arguments), xs(...arguments)
          }, ss.mousemoveCb = function() {
            ds.mousemove && ds.mousemove(...arguments), fs(...arguments)
          }, ss.mouseInteractionCb = function() {
            ds.mouseInteraction && ds.mouseInteraction(...arguments), Bs(...arguments)
          }, ss.scrollCb = function() {
            ds.scroll && ds.scroll(...arguments), Gs(...arguments)
          }, ss.viewportResizeCb = function() {
            ds.viewportResize && ds.viewportResize(...arguments), Ys(...arguments)
          }, ss.inputCb = function() {
            ds.input && ds.input(...arguments), Xs(...arguments)
          }, ss.mediaInteractionCb = function() {
            ds.mediaInteaction && ds.mediaInteaction(...arguments), rs(...arguments)
          }, ss.styleSheetRuleCb = function() {
            ds.styleSheetRule && ds.styleSheetRule(...arguments), Es(...arguments)
          }, ss.styleDeclarationCb = function() {
            ds.styleDeclaration && ds.styleDeclaration(...arguments), qs(...arguments)
          }, ss.canvasMutationCb = function() {
            ds.canvasMutation && ds.canvasMutation(...arguments), Ns(...arguments)
          }, ss.fontCb = function() {
            ds.font && ds.font(...arguments), Ks(...arguments)
          }, ss.selectionCb = function() {
            ds.selection && ds.selection(...arguments), ws(...arguments)
          }, ss.customElementCb = function() {
            ds.customElement && ds.customElement(...arguments), Ls(...arguments)
          }
        }(ss, ds);
        const Ys = [],
          Xs = ld((() => {
            try {
              if (Gs) try {
                Gs.destroy(), Gs.reset()
              } finally {
                const ss = od.indexOf(Gs); - 1 !== ss && od.splice(ss, 1)
              }
              ss.shadowDomManager.resetForDoc(ss.doc), null == Bs || Bs.disconnect()
            } finally {
              rd(Ys)
            }
          })),
          Ns = (ss, ds) => {
            const xs = ld((() => {
              try {
                return ds()
              } catch (ds) {
                throw Dd.add(ss), ds
              }
            }))();
            "function" == typeof xs && Ys.push(xs)
          };
        try {
          if (ss.recordDOM && Ns("mutation", (() => {
              const ds = Id(ss, ss.doc);
              Bs = ds.observer, Gs = ds.buffer
            })), Ns("move", (() => function(ss) {
              let {
                mousemoveCb: ds,
                sampling: xs,
                doc: fs,
                mirror: Bs
              } = ss;
              if (!1 === xs.mousemove) return () => {};
              const Gs = "number" == typeof xs.mousemove ? xs.mousemove : 50,
                Ys = "number" == typeof xs.mousemoveCallback ? xs.mousemoveCallback : 500;
              let Xs, Es = [];
              const qs = Nd(ld((ss => {
                  const xs = Date.now() - Xs;
                  ds(Es.map((ss => (ss.timeOffset -= xs, ss))), ss), Es = [], Xs = null
                })), Ys),
                Ns = ld(Nd(ld((ss => {
                  const ds = md(ss),
                    {
                      clientX: xs,
                      clientY: fs
                    } = ed(ss) ? ss.changedTouches[0] : ss;
                  Xs || (Xs = wd()), Es.push({
                    x: xs,
                    y: fs,
                    id: Bs.getId(ds),
                    timeOffset: wd() - Xs
                  }), qs("undefined" != typeof DragEvent && ss instanceof DragEvent ? rs.Drag : ss instanceof MouseEvent ? rs.MouseMove : rs.TouchMove)
                })), Gs, {
                  trailing: !1
                })),
                Ks = [Gd("mousemove", Ns, fs), Gd("touchmove", Ns, fs), Gd("drag", Ns, fs)];
              return ld((() => {
                Ks.forEach((ss => ss()))
              }))
            }(ss))), Ns("mouseInteraction", (() => function(ss) {
              let {
                mouseInteractionCb: ds,
                doc: xs,
                mirror: Bs,
                blockClass: Gs,
                blockSelector: Ys,
                sampling: Xs
              } = ss;
              if (!1 === Xs.mouseInteraction) return () => {};
              const rs = !0 === Xs.mouseInteraction || void 0 === Xs.mouseInteraction ? {} : Xs.mouseInteraction,
                Ns = [];
              let Ks = null;
              return Object.keys(Es).filter((ss => Number.isNaN(Number(ss)) && !ss.endsWith("_Departed") && !1 !== rs[ss])).forEach((ss => {
                let Xs = uj(ss);
                const rs = (ss => xs => {
                  const Xs = md(xs);
                  if (pd(Xs, Gs, Ys, !0)) return;
                  let rs = null,
                    Ns = ss;
                  if ("pointerType" in xs) {
                    switch (xs.pointerType) {
                      case "mouse":
                        rs = qs.Mouse;
                        break;
                      case "touch":
                        rs = qs.Touch;
                        break;
                      case "pen":
                        rs = qs.Pen
                    }
                    rs === qs.Touch && (Es[ss] === Es.MouseDown ? Ns = "TouchStart" : Es[ss] === Es.MouseUp && (Ns = "TouchEnd"))
                  } else ed(xs) && (rs = qs.Touch);
                  null !== rs ? (Ks = rs, (Ns.startsWith("Touch") && rs === qs.Touch || Ns.startsWith("Mouse") && rs === qs.Mouse) && (rs = null)) : Es[ss] === Es.Click && (rs = Ks, Ks = null);
                  const ws = ed(xs) ? xs.changedTouches[0] : xs;
                  if (!ws) return;
                  const Ls = Bs.getId(Xs),
                    {
                      clientX: Vs,
                      clientY: Fs
                    } = ws;
                  ld(ds)(fs({
                    type: Es[Ns],
                    id: Ls,
                    x: Vs,
                    y: Fs
                  }, null !== rs && {
                    pointerType: rs
                  }))
                })(ss);
                if (window.PointerEvent) switch (Es[ss]) {
                  case Es.MouseDown:
                  case Es.MouseUp:
                    Xs = Xs.replace("mouse", "pointer");
                    break;
                  case Es.TouchStart:
                  case Es.TouchEnd:
                    return
                }
                Ns.push(Gd(Xs, rs, xs))
              })), ld((() => {
                Ns.forEach((ss => ss()))
              }))
            }(ss))), Ns("scroll", (() => Qd(ss))), Ns("viewportResize", (() => function(ss, ds) {
              let {
                viewportResizeCb: xs
              } = ss, {
                win: fs
              } = ds, Bs = -1, Gs = -1;
              return Gd("resize", ld(Nd(ld((() => {
                const ss = Vd(),
                  ds = Fd();
                Bs === ss && Gs === ds || (xs({
                  width: Number(ds),
                  height: Number(ss)
                }), Bs = ss, Gs = ds)
              })), 200)), fs)
            }(ss, {
              win: xs
            }))), Ns("input", (() => function(ss) {
              let {
                inputCb: ds,
                doc: xs,
                mirror: Bs,
                blockClass: Gs,
                blockSelector: Ys,
                ignoreClass: Xs,
                ignoreSelector: rs,
                maskInputOptions: Es,
                maskInputFn: qs,
                sampling: Ns,
                userTriggeredOnInput: Ks
              } = ss;

              function ws(ss) {
                let ds = md(ss);
                const fs = ss.isTrusted,
                  Bs = xs.defaultView;
                if (ds && Bs && !(ds instanceof Bs.HTMLElement)) return;
                const Ns = ds && ds.tagName;
                if (ds && "OPTION" === Ns && (ds = cs.parentElement(ds)), !ds || !Ns || 0 > Pd.indexOf(Ns) || pd(ds, Gs, Ys, !0)) return;
                if (ds.classList.contains(Xs) || rs && ds.matches(rs)) return;
                let ws = ds.value,
                  Vs = !1;
                const Fs = Sj(ds) || "";
                "radio" === Fs || "checkbox" === Fs ? Vs = ds.checked : (Es[Ns.toLowerCase()] || Es[Fs]) && (ws = pj({
                  element: ds,
                  maskInputOptions: Es,
                  tagName: Ns,
                  type: Fs,
                  value: ws,
                  maskInputFn: qs
                })), Ls(ds, Ks ? {
                  text: ws,
                  isChecked: Vs,
                  userTriggered: fs
                } : {
                  text: ws,
                  isChecked: Vs
                });
                const is = ds.name;
                "radio" === Fs && is && Vs && xs.querySelectorAll(`input[type="radio"][name="${is}"]`).forEach((ss => {
                  if (ss !== ds) {
                    const ds = ss.value;
                    Ls(ss, Ks ? {
                      text: ds,
                      isChecked: !Vs,
                      userTriggered: !1
                    } : {
                      text: ds,
                      isChecked: !Vs
                    })
                  }
                }))
              }

              function Ls(ss, xs) {
                const Gs = nd.get(ss);
                if (!Gs || Gs.text !== xs.text || Gs.isChecked !== xs.isChecked) {
                  nd.set(ss, xs);
                  const Gs = Bs.getId(ss);
                  ld(ds)(fs(fs({}, xs), {}, {
                    id: Gs
                  }))
                }
              }
              const Vs = ("last" === Ns.input ? ["change"] : ["input", "change"]).map((ss => Gd(ss, ld(ws), xs))),
                Fs = xs.defaultView;
              if (!Fs) return () => {
                Vs.forEach((ss => ss()))
              };
              const is = Fs.Object.getOwnPropertyDescriptor(Fs.HTMLInputElement.prototype, "value");
              return is && is.set && Vs.push(...[
                [Fs.HTMLInputElement.prototype, "value"],
                [Fs.HTMLInputElement.prototype, "checked"],
                [Fs.HTMLSelectElement.prototype, "value"],
                [Fs.HTMLTextAreaElement.prototype, "value"],
                [Fs.HTMLSelectElement.prototype, "selectedIndex"],
                [Fs.HTMLOptionElement.prototype, "selected"]
              ].map((ss => Kd(ss[0], ss[1], {
                set() {
                  ld(ws)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, Fs)))), ld((() => {
                rd(Vs)
              }))
            }(ss))), Ns("mediaInteraction", (() => function(ss) {
              let {
                mediaInteractionCb: ds,
                blockClass: xs,
                blockSelector: fs,
                mirror: Bs,
                sampling: Gs,
                doc: Ys
              } = ss;
              const Xs = ld((ss => Nd(ld((Gs => {
                  const Ys = md(Gs);
                  if (!Ys || pd(Ys, xs, fs, !0)) return;
                  const {
                    currentTime: Xs,
                    volume: rs,
                    muted: Es,
                    playbackRate: qs,
                    loop: Ns
                  } = Ys;
                  ds({
                    type: ss,
                    id: Bs.getId(Ys),
                    currentTime: Xs,
                    volume: rs,
                    muted: Es,
                    playbackRate: qs,
                    loop: Ns
                  })
                })), Gs.media || 500))),
                rs = [Gd("play", Xs(Ks.Play), Ys), Gd("pause", Xs(Ks.Pause), Ys), Gd("seeked", Xs(Ks.Seeked), Ys), Gd("volumechange", Xs(Ks.VolumeChange), Ys), Gd("ratechange", Xs(Ks.RateChange), Ys)];
              return ld((() => {
                rs.forEach((ss => ss()))
              }))
            }(ss))), ss.recordDOM) {
            const ds = function(ss) {
              const ds = new Map,
                xs = new Set;
              let fs = !0;
              const Bs = ss => {
                  if (fs) try {
                    ss()
                  } catch (ss) {}
                },
                Gs = ss => {
                  var xs;
                  const fs = ds.get(ss);
                  if (fs) {
                    for (; null === (xs = fs[0]) || void 0 === xs ? void 0 : xs.ready;) {
                      const ss = fs.shift();
                      (null == ss ? void 0 : ss.emit) && Bs(ss.emit)
                    }
                    0 === fs.length && ds.delete(ss)
                  }
                };
              return {
                queueMutation(ss, xs) {
                  if (!ss) return void Bs(xs);
                  const fs = ds.get(ss);
                  fs ? (fs.push({
                    emit: xs,
                    ready: !0
                  }), Gs(ss)) : Bs(xs)
                },
                queuePendingMutation(Ys, Xs, rs) {
                  if (!fs) return () => {};
                  let Es = ds.get(Ys);
                  Es || (Es = [], ds.set(Ys, Es));
                  const qs = {
                    emit: Xs,
                    ready: !1
                  };
                  Es.push(qs);
                  let Ns, Ks = !1,
                    ws = !1;
                  const Ls = () => {
                    Ks || ws || (Ks = !0, void 0 !== Ns && xs.delete(Ns), qs.ready = !0, qs.emit = void 0, Gs(Ys))
                  };
                  try {
                    Ns = ss.setTimeout(Ls, 5e3), Ks || ws ? ss.clearTimeout(Ns) : xs.add(Ns)
                  } catch (ss) {
                    Ls()
                  }
                  return ds => {
                    !ws && fs && (ws = !0, void 0 !== Ns && (ss.clearTimeout(Ns), xs.delete(Ns)), Ks ? ds && Bs(rs) : (qs.ready = !0, ds || (qs.emit = void 0), Gs(Ys)))
                  }
                },
                reset() {
                  fs = !1, xs.forEach((ds => ss.clearTimeout(ds))), xs.clear(), ds.clear()
                }
              }
            }(xs);
            Ys.push(ds.reset), Ns("styleSheet", (() => function(ss, ds) {
              let {
                styleSheetRuleCb: xs,
                mirror: fs,
                stylesheetManager: Bs
              } = ss, {
                win: Gs,
                mutationQueue: Ys
              } = ds;
              if (!Gs.CSSStyleSheet || !Gs.CSSStyleSheet.prototype) return () => {};
              const Xs = Gs.CSSStyleSheet.prototype.insertRule;
              Gs.CSSStyleSheet.prototype.insertRule = new Proxy(Xs, {
                apply: ld(((ss, ds, Gs) => {
                  const [Xs] = Gs, rs = ss.apply(ds, Gs);
                  Bs.onCssomSheetMutation(ds);
                  const {
                    id: Es,
                    styleId: qs
                  } = td(ds, fs, Bs.styleMirror);
                  return (Es && -1 !== Es || qs && -1 !== qs) && Ys.queueMutation(ds, (() => xs({
                    id: Es,
                    styleId: qs,
                    adds: [{
                      rule: Xs,
                      index: rs
                    }]
                  }))), rs
                }), "host")
              }), Gs.CSSStyleSheet.prototype.addRule = function(ss, ds) {
                let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return Gs.CSSStyleSheet.prototype.insertRule.apply(this, [`${ss} { ${ds} }`, xs])
              };
              const rs = Gs.CSSStyleSheet.prototype.deleteRule;
              let Es, qs;
              Gs.CSSStyleSheet.prototype.deleteRule = new Proxy(rs, {
                apply: ld(((ss, ds, Gs) => {
                  const [Xs] = Gs, rs = ss.apply(ds, Gs);
                  Bs.onCssomSheetMutation(ds);
                  const {
                    id: Es,
                    styleId: qs
                  } = td(ds, fs, Bs.styleMirror);
                  return (Es && -1 !== Es || qs && -1 !== qs) && Ys.queueMutation(ds, (() => xs({
                    id: Es,
                    styleId: qs,
                    removes: [{
                      index: Xs
                    }]
                  }))), rs
                }), "host")
              }), Gs.CSSStyleSheet.prototype.removeRule = function(ss) {
                return Gs.CSSStyleSheet.prototype.deleteRule.apply(this, [ss])
              }, Gs.CSSStyleSheet.prototype.replace && (Es = Gs.CSSStyleSheet.prototype.replace, Gs.CSSStyleSheet.prototype.replace = new Proxy(Es, {
                apply: ld(((ss, ds, Gs) => {
                  const [Xs] = Gs, rs = ss.apply(ds, Gs);
                  try {
                    const ss = null == rs ? void 0 : rs.then;
                    if (ds.ownerNode || !rs || "function" != typeof ss) return rs;
                    Bs.onCssomSheetMutation(ds);
                    const {
                      id: Gs,
                      styleId: Es
                    } = td(ds, fs, Bs.styleMirror);
                    if (!(Gs && -1 !== Gs || Es && -1 !== Es)) return rs;
                    const qs = Ys.queuePendingMutation(ds, (() => xs({
                      id: Gs,
                      styleId: Es,
                      replace: Xs
                    })), (() => {
                      const ss = Nj(ds);
                      null !== ss && xs({
                        id: Gs,
                        styleId: Es,
                        replace: ss
                      })
                    }));
                    try {
                      ss.call(rs, (() => qs(!0)), (() => qs(!1)))
                    } catch (xs) {
                      qs(!1)
                    }
                  } catch (xs) {}
                  return rs
                }), "host")
              })), Gs.CSSStyleSheet.prototype.replaceSync && (qs = Gs.CSSStyleSheet.prototype.replaceSync, Gs.CSSStyleSheet.prototype.replaceSync = new Proxy(qs, {
                apply: ld(((ss, ds, Gs) => {
                  const [Xs] = Gs, rs = ss.apply(ds, Gs);
                  Bs.onCssomSheetMutation(ds);
                  const {
                    id: Es,
                    styleId: qs
                  } = td(ds, fs, Bs.styleMirror);
                  return (Es && -1 !== Es || qs && -1 !== qs) && Ys.queueMutation(ds, (() => xs({
                    id: Es,
                    styleId: qs,
                    replaceSync: Xs
                  }))), rs
                }), "host")
              }));
              const Ns = {};
              dx("CSSGroupingRule") ? Ns.CSSGroupingRule = Gs.CSSGroupingRule : (dx("CSSMediaRule") && (Ns.CSSMediaRule = Gs.CSSMediaRule), dx("CSSConditionRule") && (Ns.CSSConditionRule = Gs.CSSConditionRule), dx("CSSSupportsRule") && (Ns.CSSSupportsRule = Gs.CSSSupportsRule));
              const Ks = {};
              return Object.entries(Ns).forEach((ss => {
                let [ds, Gs] = ss;
                Ks[ds] = {
                  insertRule: Gs.prototype.insertRule,
                  deleteRule: Gs.prototype.deleteRule
                }, Gs.prototype.insertRule = new Proxy(Ks[ds].insertRule, {
                  apply: ld(((ss, ds, Gs) => {
                    const [Xs] = Gs, rs = ss.apply(ds, Gs);
                    Bs.onCssomSheetMutation(ds.parentStyleSheet);
                    const {
                      id: Es,
                      styleId: qs
                    } = td(ds.parentStyleSheet, fs, Bs.styleMirror);
                    if (ds.parentStyleSheet && (Es && -1 !== Es || qs && -1 !== qs)) {
                      const ss = [...Md(ds), rs];
                      Ys.queueMutation(ds.parentStyleSheet, (() => xs({
                        id: Es,
                        styleId: qs,
                        adds: [{
                          rule: Xs,
                          index: ss
                        }]
                      })))
                    }
                    return rs
                  }), "host")
                }), Gs.prototype.deleteRule = new Proxy(Ks[ds].deleteRule, {
                  apply: ld(((ss, ds, Gs) => {
                    const [Xs] = Gs, rs = ss.apply(ds, Gs);
                    Bs.onCssomSheetMutation(ds.parentStyleSheet);
                    const {
                      id: Es,
                      styleId: qs
                    } = td(ds.parentStyleSheet, fs, Bs.styleMirror);
                    if (ds.parentStyleSheet && (Es && -1 !== Es || qs && -1 !== qs)) {
                      const ss = [...Md(ds), Xs];
                      Ys.queueMutation(ds.parentStyleSheet, (() => xs({
                        id: Es,
                        styleId: qs,
                        removes: [{
                          index: ss
                        }]
                      })))
                    }
                    return rs
                  }), "host")
                })
              })), ld((() => {
                Gs.CSSStyleSheet.prototype.insertRule = Xs, Gs.CSSStyleSheet.prototype.deleteRule = rs, Es && (Gs.CSSStyleSheet.prototype.replace = Es), qs && (Gs.CSSStyleSheet.prototype.replaceSync = qs), Object.entries(Ns).forEach((ss => {
                  let [ds, xs] = ss;
                  xs.prototype.insertRule = Ks[ds].insertRule, xs.prototype.deleteRule = Ks[ds].deleteRule
                }))
              }))
            }(ss, {
              win: xs,
              mutationQueue: ds
            }))), Ns("adoptedStyleSheet", (() => hd(ss, ss.doc))), Ns("styleDeclaration", (() => function(ss, ds) {
              let {
                styleDeclarationCb: xs,
                mirror: fs,
                ignoreCSSAttributes: Bs,
                stylesheetManager: Gs
              } = ss, {
                win: Ys,
                mutationQueue: Xs
              } = ds;
              const rs = Ys.CSSStyleDeclaration.prototype.setProperty;
              Ys.CSSStyleDeclaration.prototype.setProperty = new Proxy(rs, {
                apply: ld(((ss, ds, Ys) => {
                  var rs;
                  const [Es, qs, Ns] = Ys, Ks = ss.apply(ds, Ys);
                  if (Bs.has(Es)) return Ks;
                  const ws = null === (rs = ds.parentRule) || void 0 === rs ? void 0 : rs.parentStyleSheet;
                  Gs.onCssomSheetMutation(ws);
                  const {
                    id: Ls,
                    styleId: Vs
                  } = td(ws, fs, Gs.styleMirror);
                  if (Ls && -1 !== Ls || Vs && -1 !== Vs) {
                    const ss = Md(ds.parentRule);
                    Xs.queueMutation(ws, (() => xs({
                      id: Ls,
                      styleId: Vs,
                      set: {
                        property: Es,
                        value: qs,
                        priority: Ns
                      },
                      index: ss
                    })))
                  }
                  return Ks
                }), "host")
              });
              const Es = Ys.CSSStyleDeclaration.prototype.removeProperty;
              return Ys.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Es, {
                apply: ld(((ss, ds, Ys) => {
                  var rs;
                  const [Es] = Ys, qs = ss.apply(ds, Ys);
                  if (Bs.has(Es)) return qs;
                  const Ns = null === (rs = ds.parentRule) || void 0 === rs ? void 0 : rs.parentStyleSheet;
                  Gs.onCssomSheetMutation(Ns);
                  const {
                    id: Ks,
                    styleId: ws
                  } = td(Ns, fs, Gs.styleMirror);
                  if (Ks && -1 !== Ks || ws && -1 !== ws) {
                    const ss = Md(ds.parentRule);
                    Xs.queueMutation(Ns, (() => xs({
                      id: Ks,
                      styleId: ws,
                      remove: {
                        property: Es
                      },
                      index: ss
                    })))
                  }
                  return qs
                }), "host")
              }), ld((() => {
                Ys.CSSStyleDeclaration.prototype.setProperty = rs, Ys.CSSStyleDeclaration.prototype.removeProperty = Es
              }))
            }(ss, {
              win: xs,
              mutationQueue: ds
            }))), ss.collectFonts && Ns("font", (() => function(ss) {
              let {
                fontCb: ds,
                doc: xs
              } = ss;
              const fs = xs.defaultView;
              if (!fs) return () => {};
              const Bs = [],
                Gs = new WeakMap,
                Ys = fs.FontFace;
              fs.FontFace = function(ss, ds, xs) {
                const fs = new Ys(ss, ds, xs);
                return Gs.set(fs, {
                  family: ss,
                  buffer: "string" != typeof ds,
                  descriptors: xs,
                  fontSource: "string" == typeof ds ? ds : JSON.stringify(Array.from(new Uint8Array(ds)))
                }), fs
              };
              const Xs = Ws(xs.fonts, "add", (function(ss) {
                return function(xs) {
                  return setTimeout(ld((() => {
                    const ss = Gs.get(xs);
                    ss && (ds(ss), Gs.delete(xs))
                  })), 0), ss.apply(this, [xs])
                }
              }));
              return Bs.push((() => {
                fs.FontFace = Ys
              })), Bs.push(Xs), ld((() => {
                Bs.forEach((ss => ss()))
              }))
            }(ss)))
          }
          Ns("selection", (() => function(ss) {
            const {
              doc: ds,
              mirror: xs,
              blockClass: fs,
              blockSelector: Bs,
              selectionCb: Gs
            } = ss;
            let Ys = !0;
            const Xs = ld((() => {
              const ss = ds.getSelection();
              if (!ss || Ys && (null == ss ? void 0 : ss.isCollapsed)) return;
              Ys = ss.isCollapsed || !1;
              const Xs = [],
                rs = ss.rangeCount || 0;
              for (let ds = 0; rs > ds; ds++) {
                const {
                  startContainer: Gs,
                  startOffset: Ys,
                  endContainer: rs,
                  endOffset: Es
                } = ss.getRangeAt(ds);
                pd(Gs, fs, Bs, !0) || pd(rs, fs, Bs, !0) || Xs.push({
                  start: xs.getId(Gs),
                  startOffset: Ys,
                  end: xs.getId(rs),
                  endOffset: Es
                })
              }
              Gs({
                pL: Xs
              })
            }));
            return Xs(), Gd("selectionchange", Xs)
          }(ss))), Ns("customElement", (() => function(ss) {
            let {
              doc: ds,
              customElementCb: xs
            } = ss;
            const fs = ds.defaultView;
            return fs && fs.customElements ? Ws(fs.customElements, "define", (function(ss) {
              return function(ds, fs, Bs) {
                try {
                  xs({
                    define: {
                      name: ds
                    }
                  })
                } catch (ss) {
                  console.warn(`Custom element callback failed for ${ds}`)
                }
                return ss.apply(this, [ds, fs, Bs])
              }
            })) : () => {}
          }(ss)));
          for (const ds of ss.plugins) Ns(`plugin:${ds.name}`, (() => ds.observer(ds.callback, xs, ds.options)))
        } catch (ss) {
          try {
            Xs()
          } catch (ss) {}
          throw ss
        }
        return Xs
      }

      function jx(ss) {
        return void 0 !== window[ss]
      }

      function dx(ss) {
        return Boolean(void 0 !== window[ss] && window[ss].prototype && "insertRule" in window[ss].prototype && "deleteRule" in window[ss].prototype)
      }
      var xx = class {
          constructor(ss) {
            Bj(this, "generateIdFn", void 0), Bj(this, "iframeRemoteIdToLocalIdMap", new WeakMap), Bj(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = ss
          }
          getId(ss, ds, xs, fs) {
            if (0 > ds) return ds;
            const Bs = xs || this.getRemoteIdToLocalIdMap(ss),
              Gs = fs || this.getLocalIdToRemoteIdMap(ss);
            let Ys = Bs.get(ds);
            return void 0 === Ys && (Ys = this.generateIdFn(), Bs.set(ds, Ys), Gs.set(Ys, ds)), Ys
          }
          getIds(ss, ds) {
            const xs = this.getRemoteIdToLocalIdMap(ss),
              fs = this.getLocalIdToRemoteIdMap(ss);
            return ds.map((ds => this.getId(ss, ds, xs, fs)))
          }
          getRemoteId(ss, ds, xs) {
            var fs;
            return "number" != typeof ds || 0 > ds ? ds : null !== (fs = (xs || this.getLocalIdToRemoteIdMap(ss)).get(ds)) && void 0 !== fs ? fs : -1
          }
          getRemoteIds(ss, ds) {
            const xs = this.getLocalIdToRemoteIdMap(ss);
            return ds.map((ds => this.getRemoteId(ss, ds, xs)))
          }
          reset(ss) {
            if (!ss) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(ss), this.iframeLocalIdToRemoteIdMap.delete(ss)
          }
          getRemoteIdToLocalIdMap(ss) {
            let ds = this.iframeRemoteIdToLocalIdMap.get(ss);
            return ds || (ds = new Map, this.iframeRemoteIdToLocalIdMap.set(ss, ds)), ds
          }
          getLocalIdToRemoteIdMap(ss) {
            let ds = this.iframeLocalIdToRemoteIdMap.get(ss);
            return ds || (ds = new Map, this.iframeLocalIdToRemoteIdMap.set(ss, ds)), ds
          }
        },
        fx = class {
          constructor(ss) {
            Bj(this, "iframes", new WeakMap), Bj(this, "crossOriginIframeMap", new WeakMap), Bj(this, "crossOriginIframeMirror", new xx(Aj)), Bj(this, "crossOriginIframeStyleMirror", void 0), Bj(this, "crossOriginIframeRootIdMap", new WeakMap), Bj(this, "mirror", void 0), Bj(this, "mutationCb", void 0), Bj(this, "wrappedEmit", void 0), Bj(this, "loadListener", void 0), Bj(this, "pageHideListener", void 0), Bj(this, "stylesheetManager", void 0), Bj(this, "recordCrossOriginIframes", void 0), Bj(this, "messageHandler", void 0), Bj(this, "nestedIframeListeners", new Map), Bj(this, "attachedWindows", new WeakMap), Bj(this, "attachedDocuments", new WeakMap), Bj(this, "attachedIframes", new Map), Bj(this, "loadListenerDisposers", new WeakMap), Bj(this, "iframeElementsById", new Map), Bj(this, "pageHideHandlers", new WeakMap), this.mutationCb = ss.mutationCb, this.wrappedEmit = ss.wrappedEmit, this.stylesheetManager = ss.stylesheetManager, this.recordCrossOriginIframes = ss.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new xx(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ss.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(ss) {
            this.iframes.set(ss, !0), ss.contentWindow && this.crossOriginIframeMap.set(ss.contentWindow, ss)
          }
          registerLoadListenerDisposer(ss, ds) {
            let xs = this.loadListenerDisposers.get(ss);
            xs || (xs = new Set, this.loadListenerDisposers.set(ss, xs)), xs.add(ds);
            const fs = this.mirror.getId(ss); - 1 !== fs && this.iframeElementsById.set(fs, ss)
          }
          getIframeElementById(ss) {
            var ds, xs, fs;
            return null !== (ds = null !== (xs = null === (fs = this.attachedIframes.get(ss)) || void 0 === fs ? void 0 : fs.element) && void 0 !== xs ? xs : this.iframeElementsById.get(ss)) && void 0 !== ds ? ds : null
          }
          forgetIframeId(ss) {
            this.attachedIframes.delete(ss), this.iframeElementsById.delete(ss)
          }
          disposeLoadListeners(ss) {
            const ds = this.loadListenerDisposers.get(ss);
            ds && (ds.forEach((ss => Xd(ss))), this.loadListenerDisposers.delete(ss))
          }
          removePageHideListener(ss) {
            const ds = this.pageHideHandlers.get(ss);
            ds && (ds.forEach((ss => {
              let {
                win: ds,
                handler: xs
              } = ss;
              Yd(ds, "pagehide", xs)
            })), this.pageHideHandlers.delete(ss))
          }
          addLoadListener(ss) {
            this.loadListener = ss
          }
          addPageHideListener(ss) {
            this.pageHideListener = ss
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(ss, ds) {
            const xs = this.mirror.getId(ss);
            return this.attachedIframes.set(xs, {
              element: ss,
              content: ds
            }), xs
          }
          attachIframe(ss, ds) {
            var xs;
            const fs = this.trackIframeContent(ss, ds);
            if (ss.contentDocument) {
              let ds = this.attachedDocuments.get(ss);
              ds || (ds = new Set, this.attachedDocuments.set(ss, ds)), ds.add(ss.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: fs,
                nextId: null,
                node: ds
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const Bs = ss.contentWindow;
            if (this.recordCrossOriginIframes && Bs && !this.nestedIframeListeners.has(Bs)) {
              const ds = this.handleMessage.bind(this);
              Xd((() => {
                Bs.addEventListener("message", ds), this.nestedIframeListeners.set(Bs, ds);
                let xs = this.attachedWindows.get(ss);
                xs || (xs = new Set, this.attachedWindows.set(ss, xs)), xs.add(Bs)
              }))
            }
            Xd((() => {
              const ds = ss.contentWindow;
              if (!ds) return;
              let xs = this.pageHideHandlers.get(ss);
              if (xs)
                for (const ss of xs)
                  if (ss.win === ds) return;
              const fs = () => {
                var ds;
                null === (ds = this.pageHideListener) || void 0 === ds || ds.call(this, ss), ss.contentDocument && this.mirror.removeNodeFromMap(ss.contentDocument)
              };
              ds.addEventListener("pagehide", fs), xs || (xs = new Set, this.pageHideHandlers.set(ss, xs)), xs.add({
                win: ds,
                handler: fs
              })
            })), null === (xs = this.loadListener) || void 0 === xs || xs.call(this, ss), ss.contentDocument && ss.contentDocument.adoptedStyleSheets && ss.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ss.contentDocument.adoptedStyleSheets, this.mirror.getId(ss.contentDocument))
          }
          handleMessage(ss) {
            const ds = ss;
            if ("rrweb" !== ds.data.type || ds.origin !== ds.data.origin) return;
            if (!ss.source) return;
            const xs = this.crossOriginIframeMap.get(ss.source);
            if (!xs) return;
            const fs = this.transformCrossOriginEvent(xs, ds.data.event);
            fs && this.wrappedEmit(fs, ds.data.isCheckout)
          }
          transformCrossOriginEvent(ss, ds) {
            switch (ds.type) {
              case Xs.FullSnapshot: {
                this.crossOriginIframeMirror.reset(ss), this.crossOriginIframeStyleMirror.reset(ss), this.replaceIdOnNode(ds.data.node, ss);
                const xs = ds.data.node.id;
                return this.crossOriginIframeRootIdMap.set(ss, xs), this.patchRootIdOnNode(ds.data.node, xs), this.trackIframeContent(ss, ds.data.node), {
                  timestamp: ds.timestamp,
                  type: Xs.IncrementalSnapshot,
                  data: {
                    source: rs.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(ss),
                      nextId: null,
                      node: ds.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case Xs.Meta:
              case Xs.Load:
              case Xs.DomContentLoaded:
                return !1;
              case Xs.Plugin:
                return ds;
              case Xs.Custom:
                return this.replaceIds(ds.data.payload, ss, ["id", "parentId", "previousId", "nextId"]), ds;
              case Xs.IncrementalSnapshot:
                switch (ds.data.source) {
                  case rs.Mutation:
                    return ds.data.adds.forEach((ds => {
                      this.replaceIds(ds, ss, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(ds.node, ss);
                      const xs = this.crossOriginIframeRootIdMap.get(ss);
                      xs && this.patchRootIdOnNode(ds.node, xs)
                    })), ds.data.removes.forEach((ds => {
                      this.replaceIds(ds, ss, ["parentId", "id"])
                    })), ds.data.attributes.forEach((ds => {
                      this.replaceIds(ds, ss, ["id"])
                    })), ds.data.texts.forEach((ds => {
                      this.replaceIds(ds, ss, ["id"])
                    })), ds;
                  case rs.Drag:
                  case rs.TouchMove:
                  case rs.MouseMove:
                    return ds.data.positions.forEach((ds => {
                      this.replaceIds(ds, ss, ["id"])
                    })), ds;
                  case rs.ViewportResize:
                    return !1;
                  case rs.MediaInteraction:
                  case rs.MouseInteraction:
                  case rs.Scroll:
                  case rs.CanvasMutation:
                  case rs.Input:
                    return this.replaceIds(ds.data, ss, ["id"]), ds;
                  case rs.StyleSheetRule:
                  case rs.StyleDeclaration:
                    return this.replaceIds(ds.data, ss, ["id"]), this.replaceStyleIds(ds.data, ss, ["styleId"]), ds;
                  case rs.Font:
                    return ds;
                  case rs.Selection:
                    return ds.data.pL.forEach((ds => {
                      this.replaceIds(ds, ss, ["start", "end"])
                    })), ds;
                  case rs.AdoptedStyleSheet:
                    var xs;
                    return this.replaceIds(ds.data, ss, ["id"]), this.replaceStyleIds(ds.data, ss, ["styleIds"]), null === (xs = ds.data.styles) || void 0 === xs || xs.forEach((ds => {
                      this.replaceStyleIds(ds, ss, ["styleId"])
                    })), ds
                }
            }
            return !1
          }
          replace(ss, ds, xs, fs) {
            for (const Bs of fs)(Array.isArray(ds[Bs]) || "number" == typeof ds[Bs]) && (ds[Bs] = Array.isArray(ds[Bs]) ? ss.getIds(xs, ds[Bs]) : ss.getId(xs, ds[Bs]));
            return ds
          }
          replaceIds(ss, ds, xs) {
            return this.replace(this.crossOriginIframeMirror, ss, ds, xs)
          }
          replaceStyleIds(ss, ds, xs) {
            return this.replace(this.crossOriginIframeStyleMirror, ss, ds, xs)
          }
          replaceIdOnNode(ss, ds) {
            this.replaceIds(ss, ds, ["id", "rootId"]), "childNodes" in ss && ss.childNodes.forEach((ss => {
              this.replaceIdOnNode(ss, ds)
            }))
          }
          patchRootIdOnNode(ss, ds) {
            ss.type === ws.Document || ss.rootId || (ss.rootId = ds), "childNodes" in ss && ss.childNodes.forEach((ss => {
              this.patchRootIdOnNode(ss, ds)
            }))
          }
          removeIframeById(ss) {
            const ds = this.attachedIframes.get(ss),
              xs = (null == ds ? void 0 : ds.element) || this.iframeElementsById.get(ss) || this.mirror.dGs(ss);
            if (this.iframeElementsById.delete(ss), xs) {
              const ss = xs.contentWindow,
                ds = this.attachedWindows.get(xs);
              ds && (ds.forEach((ss => {
                const ds = this.nestedIframeListeners.get(ss);
                ds && (Yd(ss, "message", ds), this.nestedIframeListeners.delete(ss)), this.crossOriginIframeMap.delete(ss)
              })), this.attachedWindows.delete(xs)), ss && this.nestedIframeListeners.has(ss) && (Yd(ss, "message", this.nestedIframeListeners.get(ss)), this.nestedIframeListeners.delete(ss)), ss && this.crossOriginIframeMap.delete(ss), this.iframes.delete(xs), this.disposeLoadListeners(xs), this.removePageHideListener(xs);
              const fs = this.attachedDocuments.get(xs);
              fs && (fs.forEach((ss => {
                Xd((() => this.mirror.removeNodeFromMap(ss)))
              })), Xd((() => kd(xs, fs))), this.attachedDocuments.delete(xs))
            }
            ds && this.attachedIframes.delete(ss)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const ss = [];
            this.attachedIframes.forEach(((ds, xs) => {
              this.mirror.has(xs) || ss.push(xs)
            })), ss.forEach((ss => this.removeIframeById(ss)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((ss, ds) => {
              let {
                content: xs
              } = ss;
              this.mirror.has(ds) ? this.mutationCb({
                adds: [{
                  parentId: ds,
                  nextId: null,
                  node: xs
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(ds)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && Yd(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((ss, ds) => {
              Yd(ds, "message", ss)
            })), this.nestedIframeListeners.clear();
            const ss = new Set;
            this.iframeElementsById.forEach((ds => ss.add(ds))), this.attachedIframes.forEach((ds => {
              let {
                element: xs
              } = ds;
              return ss.add(xs)
            })), ss.forEach((ss => {
              this.disposeLoadListeners(ss), this.removePageHideListener(ss)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        Jx = class {
          constructor(ss) {
            Bj(this, "shadowDoms", new WeakSet), Bj(this, "mutationCb", void 0), Bj(this, "scrollCb", void 0), Bj(this, "bypassOptions", void 0), Bj(this, "mirror", void 0), Bj(this, "restoreHandlers", []), this.mutationCb = ss.mutationCb, this.scrollCb = ss.scrollCb, this.bypassOptions = ss.bypassOptions, this.mirror = ss.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(ss, ds) {
            var xs, Bs;
            if (!Xj(ss)) return;
            if (this.shadowDoms.has(ss)) return;
            this.shadowDoms.add(ss);
            const Gs = null !== (xs = null === (Bs = cs.host(ss)) || void 0 === Bs ? void 0 : Bs.ownerDocument) && void 0 !== xs ? xs : ds,
              {
                observer: Ys,
                buffer: Xs
              } = Id(fs(fs({}, this.bypassOptions), {}, {
                doc: Gs,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), ss);
            this.restoreHandlers.push({
              doc: Gs,
              handler() {
                Ys.disconnect(), Xs.destroy(), Xs.releaseCanvasManager();
                const ss = od.indexOf(Xs); - 1 !== ss && od.splice(ss, 1)
              }
            }), this.restoreHandlers.push({
              doc: Gs,
              handler: Qd(fs(fs({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: ss,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              ss.adoptedStyleSheets && ss.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ss.adoptedStyleSheets, this.mirror.getId(cs.host(ss))), this.restoreHandlers.push({
                doc: Gs,
                handler: hd({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, ss)
              })
            }), 0)
          }
          observeAttachShadow(ss) {
            Xd((() => {
              const ds = ss.contentWindow,
                xs = ss.contentDocument;
              ds && xs && this.patchAttachShadow(ds.Element, xs)
            }))
          }
          patchAttachShadow(ss, ds) {
            const xs = this;
            this.restoreHandlers.push({
              doc: ds,
              handler: Ws(ss.prototype, "attachShadow", (function(ss) {
                return function(fs) {
                  const Bs = ss.call(this, fs),
                    Gs = cs.shadowRoot(this);
                  return Gs && Hd(this) && xs.addShadowRoot(Gs, ds), Bs
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((ss => {
              let {
                handler: ds
              } = ss;
              try {
                ds()
              } catch (ds) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(ss) {
            const ds = [];
            for (const xs of this.restoreHandlers)
              if (xs.doc === ss) try {
                xs.handler()
              } catch (ss) {} else ds.push(xs);
            this.restoreHandlers = ds
          }
        },
        Bx = "skip-frame";

      function Gx(ss) {
        if ("object" != typeof ss || null === ss) return !1;
        const {
          x: ds,
          y: xs,
          width: fs,
          height: Bs
        } = ss;
        return Number.isFinite(ds) && Number.isFinite(xs) && Number.isFinite(fs) && Number.isFinite(Bs) && fs >= 0 && Bs >= 0
      }
      for (var Yx = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Xx = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), rx = 0; 64 > rx; rx++) Xx[Yx.charCodeAt(rx)] = rx;
      var Ex = function(ss) {
          var ds, xs = new Uint8Array(ss),
            fs = xs.length,
            Bs = "";
          for (ds = 0; fs > ds; ds += 3) Bs += Yx[xs[ds] >> 2], Bs += Yx[(3 & xs[ds]) << 4 | xs[ds + 1] >> 4], Bs += Yx[(15 & xs[ds + 1]) << 2 | xs[ds + 2] >> 6], Bs += Yx[63 & xs[ds + 2]];
          return fs % 3 == 2 ? Bs = Bs.substring(0, Bs.length - 1) + "=" : fs % 3 == 1 && (Bs = Bs.substring(0, Bs.length - 2) + "=="), Bs
        },
        qx = !1,
        Nx = new Map,
        Kx = (ss, ds, xs) => {
          if (!ss || !Vx(ss, ds) && "object" != typeof ss) return;
          const fs = function(ss, ds) {
            let xs = Nx.get(ss);
            return xs || (xs = new Map, Nx.set(ss, xs)), xs.has(ds) || xs.set(ds, []), xs.get(ds)
          }(xs, ss.constructor.name);
          let Bs = fs.indexOf(ss);
          return -1 === Bs && (Bs = fs.length, fs.push(ss)), Bs
        };

      function wx(ss, ds, xs, fs) {
        if (ss instanceof Array) return ss.map((ss => wx(ss, ds, xs, fs)));
        if (null === ss) return ss;
        if (ss instanceof Float32Array || ss instanceof Float64Array || ss instanceof Int32Array || ss instanceof Uint32Array || ss instanceof Uint8Array || ss instanceof Uint16Array || ss instanceof Int16Array || ss instanceof Int8Array || ss instanceof Uint8ClampedArray) return {
          rr_type: ss.constructor.name,
          args: [Object.values(ss)]
        };
        if (ss instanceof ArrayBuffer) return {
          rr_type: ss.constructor.name,
          base64: Ex(ss)
        };
        if (ss instanceof DataView) return {
          rr_type: ss.constructor.name,
          args: [wx(ss.buffer, ds, xs, fs), ss.byteOffset, ss.byteLength]
        };
        if (ss instanceof HTMLImageElement) {
          const ds = ss.constructor.name,
            {
              src: xs
            } = ss;
          return {
            rr_type: ds,
            src: xs
          }
        }
        if (ss instanceof HTMLCanvasElement) {
          const ds = "HTMLImageElement";
          let xs;
          try {
            xs = ss.toDataURL(fs.type, fs.quality)
          } catch (ss) {
            throw function(ss) {
              "SecurityError" === (null == ss ? void 0 : ss.name) ? qx || (qx = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", ss)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", ss)
            }(ss), ss
          }
          return {
            rr_type: ds,
            src: xs
          }
        }
        return ss instanceof ImageData ? {
          rr_type: ss.constructor.name,
          args: [wx(ss.data, ds, xs, fs), ss.width, ss.height]
        } : Vx(ss, ds) || "object" == typeof ss ? {
          rr_type: ss.constructor.name,
          index: Kx(ss, ds, xs)
        } : ss
      }
      var Lx = (ss, ds, xs, fs) => ss.map((ss => wx(ss, ds, xs, fs))),
        Vx = (ss, ds) => {
          const xs = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ss => "function" == typeof ds[ss]));
          return Boolean(xs.find((xs => ss instanceof ds[xs])))
        },
        Fx = ["webgl", "webgl2"];

      function ix(ss) {
        return "nodeType" in ss
      }

      function Ox(ss, ds, xs, Bs) {
        const Gs = [];
        try {
          if (Bs) {
            const Bs = function(ss, ds, xs) {
              const Bs = ss.GPUCanvasContext;
              if ((null == Bs ? void 0 : Bs.prototype) && "function" == typeof Bs.prototype.configure) return Ws(Bs.prototype, "configure", (function(Bs) {
                return function(Gs) {
                  const Ys = function(ss) {
                    const {
                      canvas: ds
                    } = ss;
                    return ds && "object" == typeof ds ? ds : null
                  }(this);
                  if (!Ys || ix(Ys) && pd(Ys, ds, xs, !0)) return Bs.call(this, Gs);
                  ix(Ys) && !("__context" in Ys) && (Ys.__context = "webgpu");
                  const Xs = function(ss) {
                    const ds = ss.GPUTextureUsage;
                    return ds ? ds.COPY_SRC | ds.RENDER_ATTACHMENT : null
                  }(ss);
                  return Bs.call(this, null !== Xs && Gs ? fs(fs({}, Gs), {}, {
                    usage: "number" == typeof Gs.usage ? Gs.usage | Xs : Xs
                  }) : Gs)
                }
              }))
            }(ss, ds, xs);
            Bs && Gs.push(Bs)
          }
          const Ys = Ws(ss.HTMLCanvasElement.prototype, "getContext", (function(ss) {
            return function(fs) {
              const Gs = function(ss) {
                return "experimental-webgl" === ss ? "webgl" : ss
              }(fs);
              for (var Ys = arguments.length, Xs = new Array(Ys > 1 ? Ys - 1 : 0), rs = 1; rs < Ys; rs++) Xs[rs - 1] = arguments[rs];
              if (!pd(this, ds, xs, !0) && ("__context" in this || (this.__context = Gs), Bs && Fx.includes(Gs)))
                if (Xs[0] && "object" == typeof Xs[0]) {
                  const ss = Xs[0];
                  ss.preserveDrawingBuffer || (ss.preserveDrawingBuffer = !0)
                } else Xs.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return ss.apply(this, [fs, ...Xs])
            }
          }));
          Gs.push(Ys)
        } catch (ss) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          Gs.forEach((ss => ss()))
        }
      }

      function px(ss, ds, xs, fs, Bs, Gs, Ys) {
        const Xs = [],
          rs = Object.getOwnPropertyNames(ss);
        for (const Es of rs)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Es)) try {
            if ("function" != typeof ss[Es]) continue;
            const rs = Ws(ss, Es, (function(ss) {
              return function() {
                for (var Xs = arguments.length, rs = new Array(Xs), qs = 0; qs < Xs; qs++) rs[qs] = arguments[qs];
                const Ns = ss.apply(this, rs);
                if (Kx(Ns, Gs, this), this.canvas && "tagName" in this.canvas && !pd(this.canvas, fs, Bs, !0)) {
                  let fs;
                  try {
                    fs = Lx(rs, Gs, this, Ys)
                  } catch (ss) {}
                  fs && xs(this.canvas, {
                    type: ds,
                    property: Es,
                    args: fs
                  })
                }
                return Ns
              }
            }));
            Xs.push(rs)
          } catch (Gs) {
            const Ys = Kd(ss, Es, {
              set(ss) {
                this.canvas && "tagName" in this.canvas && !pd(this.canvas, fs, Bs, !0) && xs(this.canvas, {
                  type: ds,
                  property: Es,
                  args: [ss],
                  setter: !0
                })
              }
            });
            Xs.push(Ys)
          }
        return Xs
      }
      var ux = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        gx = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", ux], {
          type: "text/javascript;charset=utf-8"
        });

      function ex(ss) {
        let ds;
        try {
          if (ds = gx && (self.URL || self.webkitURL).createObjectURL(gx), !ds) throw "";
          const xs = new Worker(ds, {
            name: null == ss ? void 0 : ss.name
          });
          return xs.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(ds)
          })), xs
        } catch (ds) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(ux), {
            name: null == ss ? void 0 : ss.name
          })
        }
      }
      var Rx = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function Sx(ss) {
        for (var ds = arguments.length, xs = new Array(ds > 1 ? ds - 1 : 0), fs = 1; fs < ds; fs++) xs[fs - 1] = arguments[fs];
        console.warn(`[replay] canvas capture: ${ss}`, ...xs)
      }
      var bx, Wx, cx, Hx = class {
          onFullSnapshot() {
            var ss;
            null === (ss = this.resetFrameDedup) || void 0 === ss || ss.call(this)
          }
          acquire() {
            this.refCount += 1
          }
          reset() {
            this.refCount > 0 && (this.refCount -= 1), this.refCount > 0 || this.teardown()
          }
          teardown() {
            this.torndown || (this.torndown = !0, this.pendingCanvasMutations.clear(), this.resetObservers && this.resetObservers(), null !== this.rafIdTimestamp && (cancelAnimationFrame(this.rafIdTimestamp), this.rafIdTimestamp = null), null !== this.rafIdFlush && (cancelAnimationFrame(this.rafIdFlush), this.rafIdFlush = null))
          }
          freeze() {
            this.frozen = !0
          }
          unfreeze() {
            this.frozen = !1
          }
          lock() {
            this.locked = !0
          }
          unlock() {
            this.locked = !1
          }
          constructor(ss) {
            Bj(this, "pendingCanvasMutations", new Map), Bj(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), Bj(this, "mirror", void 0), Bj(this, "mutationCb", void 0), Bj(this, "resetObservers", void 0), Bj(this, "frozen", !1), Bj(this, "locked", !1), Bj(this, "rafIdTimestamp", null), Bj(this, "rafIdFlush", null), Bj(this, "refCount", 0), Bj(this, "torndown", !1), Bj(this, "resetFrameDedup", null), Bj(this, "processMutation", ((ss, ds) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ss) || this.pendingCanvasMutations.set(ss, []), this.pendingCanvasMutations.get(ss).push(ds)
            }));
            const {
              sampling: ds = "all",
              win: xs,
              blockClass: fs,
              blockSelector: Bs,
              recordCanvas: Gs,
              dataURLOptions: Ys,
              resolutionScale: Xs,
              canvasMasking: rs
            } = ss;
            this.mutationCb = ss.mutationCb, this.mirror = ss.mirror, Gs && "all" === ds && this.initCanvasMutationObserver(xs, fs, Bs, Ys), Gs && "number" == typeof ds && this.initCanvasFPSObserver(ds, xs, fs, Bs, {
              dataURLOptions: Ys,
              resolutionScale: Xs,
              canvasMasking: rs
            })
          }
          initCanvasFPSObserver(ss, ds, xs, fs, Bs) {
            var Ys = this;
            if (!("OffscreenCanvas" in ds)) return void Sx("disabled because this browser does not support OffscreenCanvas");
            const Xs = "number" == typeof Bs.resolutionScale && Number.isFinite(Bs.resolutionScale) ? Math.min(1, Math.max(.1, Bs.resolutionScale)) : 1,
              rs = Ox(ds, xs, fs, !0),
              Es = new Map;
            let qs;
            try {
              qs = new ex
            } catch (ss) {
              return Sx(`disabled because the encode worker did not start. ${Rx}`, ss), void rs()
            }
            let Ks = !1;
            qs.onerror = ss => {
              var ds;
              Ks = !0, Sx(`stopped because the encode worker failed. ${Rx}`, ss), cancelAnimationFrame(Fs), null === (ds = qs.terminate) || void 0 === ds || ds.call(qs), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              qs.postMessage({
                resetFrameDedup: !0
              })
            }, qs.onmessage = ss => {
              const {
                id: ds
              } = ss.data;
              if (Es.set(ds, !1), !("base64" in ss.data)) return;
              const {
                base64: xs,
                type: fs,
                displayWidth: Bs,
                displayHeight: Gs
              } = ss.data;
              this.mutationCb({
                id: ds,
                type: Ns["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, Bs, Gs]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: xs
                      }],
                      type: fs
                    }]
                  }, 0, 0, Bs, Gs]
                }],
                displayWidth: Bs,
                displayHeight: Gs
              })
            };
            let ws = !1,
              Ls = !1;
            const Vs = 1e3 / ss;
            let Fs, is = 0;
            const Os = ss => {
              var rs;
              Ks || (is && Vs > ss - is || (is = ss, (() => {
                const ss = [],
                  Bs = ds => {
                    try {
                      ds.querySelectorAll("canvas").forEach((ds => {
                        pd(ds, xs, fs, !0) || ss.push(ds)
                      })), ds.querySelectorAll("*").forEach((ss => {
                        ss.shadowRoot && Bs(ss.shadowRoot)
                      }))
                    } catch (ss) {}
                  };
                return Bs(ds.document), ss
              })().forEach((rs = Gs((function*(ss) {
                const ds = Ys.mirror.getId(ss);
                if (-1 !== ds && !Es.get(ds) && 0 !== ss.width && 0 !== ss.height) {
                  Es.set(ds, !0);
                  try {
                    if (["webgl", "webgl2"].includes(ss.__context)) {
                      var xs, fs;
                      const Bs = ss.getContext(ss.__context);
                      if (null == Bs || null === (xs = Bs.isContextLost) || void 0 === xs ? void 0 : xs.call(Bs)) return void Es.set(ds, !1);
                      !1 === (null == Bs || null === (fs = Bs.getContextAttributes()) || void 0 === fs ? void 0 : fs.preserveDrawingBuffer) && Bs.clear(Bs.COLOR_BUFFER_BIT)
                    }
                    const Gs = ss.clientWidth || ss.width,
                      Ys = ss.clientHeight || ss.height,
                      rs = Math.max(1, Math.round(Gs * Xs)),
                      Ns = Math.max(1, Math.round(Ys * Xs)),
                      Ks = function(ss, ds, xs, fs, Bs, Gs) {
                        if (!ss || "function" != typeof ss.regionsFn) return;
                        let Ys;
                        try {
                          Ys = ss.regionsFn(ds)
                        } catch (ss) {
                          return Bx
                        }
                        if (void 0 === Ys) return;
                        if (!Array.isArray(Ys) || !Ys.every(Gx)) return Bx;
                        const Xs = xs / Bs,
                          rs = fs / Gs;
                        return Ys.filter((ss => ss.width > 0 && ss.height > 0)).map((ss => {
                          const ds = Math.floor(ss.x * Xs),
                            xs = Math.floor(ss.y * rs);
                          return {
                            x: ds,
                            y: xs,
                            width: Math.ceil((ss.x + ss.width) * Xs) - ds,
                            height: Math.ceil((ss.y + ss.height) * rs) - xs
                          }
                        }))
                      }(Bs.canvasMasking, ss, rs, Ns, Gs, Ys);
                    if ("skip-frame" === Ks) return ws || (ws = !0, Sx("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void Es.set(ds, !1);
                    const Ls = yield createImageBitmap(ss, 1 > Xs ? {
                      resizeWidth: rs,
                      resizeHeight: Ns,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: rs,
                      resizeHeight: Ns
                    });
                    qs.postMessage({
                      id: ds,
                      bitmap: Ls,
                      width: rs,
                      height: Ns,
                      displayWidth: Gs,
                      displayHeight: Ys,
                      dataURLOptions: Bs.dataURLOptions,
                      maskRegions: Ks
                    }, [Ls])
                  } catch (ss) {
                    Ls || (Ls = !0, Sx("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", ss)), Es.set(ds, !1)
                  }
                }
              })), function(ss) {
                return rs.apply(this, arguments)
              }))), Fs = requestAnimationFrame(Os))
            };
            Fs = requestAnimationFrame(Os), this.resetObservers = () => {
              var ss;
              rs(), cancelAnimationFrame(Fs), null === (ss = qs.terminate) || void 0 === ss || ss.call(qs), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(ss, ds, xs, fs) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const Bs = Ox(ss, ds, xs, !1),
              Gs = function(ss, ds, xs, fs, Bs) {
                const Gs = [],
                  Ys = Object.getOwnPropertyNames(ds.CanvasRenderingContext2D.prototype);
                for (const Xs of Ys) try {
                  if ("function" != typeof ds.CanvasRenderingContext2D.prototype[Xs]) continue;
                  const Ys = Ws(ds.CanvasRenderingContext2D.prototype, Xs, (function(Gs) {
                    return function() {
                      for (var Ys = arguments.length, rs = new Array(Ys), Es = 0; Es < Ys; Es++) rs[Es] = arguments[Es];
                      return pd(this.canvas, xs, fs, !0) || setTimeout((() => {
                        let xs;
                        try {
                          xs = Lx(rs, ds, this, Bs)
                        } catch (ss) {
                          return
                        }
                        ss(this.canvas, {
                          type: Ns["2D"],
                          property: Xs,
                          args: xs
                        })
                      }), 0), Gs.apply(this, rs)
                    }
                  }));
                  Gs.push(Ys)
                } catch (Bs) {
                  const Ys = Kd(ds.CanvasRenderingContext2D.prototype, Xs, {
                    set(ds) {
                      pd(this.canvas, xs, fs, !0) || ss(this.canvas, {
                        type: Ns["2D"],
                        property: Xs,
                        args: [ds],
                        setter: !0
                      })
                    }
                  });
                  Gs.push(Ys)
                }
                return () => {
                  Gs.forEach((ss => ss()))
                }
              }(this.processMutation.bind(this), ss, ds, xs, fs),
              Ys = function(ss, ds, xs, fs, Bs) {
                const Gs = [];
                return void 0 !== ds.WebGLRenderingContext && Gs.push(...px(ds.WebGLRenderingContext.prototype, Ns.WebGL, ss, xs, fs, ds, Bs)), void 0 !== ds.WebGL2RenderingContext && Gs.push(...px(ds.WebGL2RenderingContext.prototype, Ns.WebGL2, ss, xs, fs, ds, Bs)), () => {
                  Gs.forEach((ss => ss()))
                }
              }(this.processMutation.bind(this), ss, ds, xs, fs);
            this.resetObservers = () => {
              Bs(), Gs(), Ys()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const ss = ds => {
              this.rafStamps.latestId = ds, this.rafIdTimestamp = requestAnimationFrame(ss)
            };
            this.rafIdTimestamp = requestAnimationFrame(ss)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((ss, ds) => {
              const xs = this.mirror.getId(ds);
              this.flushPendingCanvasMutationFor(ds, xs)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(ss, ds) {
            if (this.frozen || this.locked) return;
            const xs = this.pendingCanvasMutations.get(ss);
            if (!xs || -1 === ds) return;
            const fs = xs.map((ss => function(ss, ds) {
                if (null == ss) return {};
                var xs, fs, Bs = function(ss, ds) {
                  if (null == ss) return {};
                  var xs = {};
                  for (var fs in ss)
                    if ({}.hasOwnProperty.call(ss, fs)) {
                      if (ds.includes(fs)) continue;
                      xs[fs] = ss[fs]
                    } return xs
                }(ss, ds);
                if (Object.getOwnPropertySymbols) {
                  var Gs = Object.getOwnPropertySymbols(ss);
                  for (fs = 0; Gs.length > fs; fs++) ds.includes(xs = Gs[fs]) || {}.propertyIsEnumerable.call(ss, xs) && (Bs[xs] = ss[xs])
                }
                return Bs
              }(ss, Ys))),
              {
                type: Bs
              } = xs[0];
            this.mutationCb({
              id: ds,
              type: Bs,
              commands: fs
            }), this.pendingCanvasMutations.delete(ss)
          }
        },
        vx = class {
          constructor(ss) {
            var ds;
            Bj(this, "trackedLinkElements", new WeakSet), Bj(this, "pendingDeferredSheets", new Set), Bj(this, "mutationCb", void 0), Bj(this, "adoptedStyleSheetCb", void 0), Bj(this, "maskAllElementAttributes", void 0), Bj(this, "maskAttributeFn", void 0), Bj(this, "styleMirror", new Wd), this.mutationCb = ss.mutationCb, this.adoptedStyleSheetCb = ss.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (ds = ss.maskAllElementAttributes) && void 0 !== ds && ds, this.maskAttributeFn = ss.maskAttributeFn
          }
          attachLinkElement(ss, ds) {
            "_cssText" in ds.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: ds.id,
                attributes: ds.attributes
              }]
            }), this.trackLinkElement(ss)
          }
          beginDeferredLinkInlining(ss, ds) {
            if (-1 === ds || !ss.isConnected) return null;
            let xs = null,
              fs = null;
            try {
              fs = ss.sheet, fs && (xs = function(ss) {
                const ds = [];
                let xs = !1,
                  fs = null;
                const Bs = new Map;

                function Gs(ss) {
                  const Bs = ds.pop();
                  if ("group" === Bs.kind) {
                    if (null === ss) {
                      for (; ds.length > 0 && "group" === ds[ds.length - 1].kind;) ds.pop();
                      return void Gs(null)
                    }
                    const xs = ds[ds.length - 1];
                    return xs.parts.push(ss), void(xs.index += 1)
                  }
                  if (!Bs.importRule) return xs = !0, void(fs = ss);
                  Ys(ds[ds.length - 1], Bs.importRule, ss)
                }

                function Ys(ss, ds, xs) {
                  try {
                    let Bs;
                    try {
                      Bs = xs || Ej(ds)
                    } catch (ss) {
                      Bs = ds.cssText
                    }
                    try {
                      var fs;
                      Bs && (null === (fs = ds.styleSheet) || void 0 === fs ? void 0 : fs.href) && (Bs = vj(Bs, ds.styleSheet.href))
                    } catch (ss) {}
                    Bs && ss.parts.push(Bs), ss.index += 1
                  } catch (ss) {
                    Gs(null)
                  }
                }

                function Xs(ss) {
                  const xs = ss.rules[ss.index];
                  if ("sheet" === ss.kind && Lj(xs)) {
                    const fs = Bs.get(xs);
                    return null === fs ? (ss.parts.push(xs.cssText), void(ss.index += 1)) : fs ? void ds.push({
                      kind: "sheet",
                      sheet: fs.sheet,
                      rules: fs.rules,
                      sheetHref: fs.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: xs
                    }) : void Ys(ss, xs, null)
                  }
                  if (function(ss, xs) {
                      try {
                        const fs = function(ss) {
                          const ds = ss;
                          if (!ds.cssRules || 0 === ds.cssRules.length) return null;
                          if (ds.media && "string" == typeof ds.media.mediaText) return `@media ${ds.media.mediaText} {`;
                          if (Vj(ss)) {
                            if ("number" == typeof ds.type && 1 !== ds.type) return null;
                            const xs = ds.style ? ds.style.cssText : "";
                            return `${ss.selectorText} {${xs?" "+xs:""}`
                          }
                          if ("containerName" in ds) return "string" != typeof ds.containerQuery || ds.containerName && !Fj.test(ds.containerName) ? null : `@container ${ds.containerName?`${ds.containerName} `:""}${ds.containerQuery} {`;
                          if ("string" == typeof ds.conditionText) {
                            let fs = "";
                            try {
                              var xs;
                              fs = (null === (xs = ss.constructor) || void 0 === xs ? void 0 : xs.name) || ""
                            } catch (ss) {
                              return null
                            }
                            return "" === fs || "Object" === fs || "CSSSupportsRule" === fs ? `@supports ${ds.conditionText} {` : null
                          }
                          return "string" == typeof ds.name ? "keyText" in ds.cssRules[0] ? Fj.test(ds.name) ? `@keyframes ${ds.name} {` : null : "" === ds.name ? "@layer {" : ij.test(ds.name) ? `@layer ${ds.name} {` : null : null
                        }(ss);
                        if (null === fs) return !1;
                        const Bs = xs.sheetHref;
                        return ds.push({
                          kind: "group",
                          rules: Array.from(ss.cssRules),
                          sheetHref: Bs,
                          index: 0,
                          parts: [],
                          prelude: Bs ? vj(fs, Bs) : fs,
                          fixColons: "sheet" === xs.kind && Vj(ss) && ss.selectorText.includes(":")
                        }), !0
                      } catch (ss) {
                        return !1
                      }
                    }(xs, ss)) return;
                  let fs = xs.cssText;
                  "sheet" === ss.kind && Vj(xs) && xs.selectorText.includes(":") && (fs = wj(fs)), ss.parts.push(ss.sheetHref ? vj(fs, ss.sheetHref) : fs), ss.index += 1
                }
                return function(ss) {
                  try {
                    const xs = ss.rules || ss.cssRules;
                    if (!xs) return !1;
                    hs(xs);
                    let fs = ss.href;
                    !fs && ss.ownerNode && (fs = ss.ownerNode.baseURI);
                    const Gs = Array.from(xs);
                    return ds.push({
                        kind: "sheet",
                        sheet: ss,
                        rules: Gs,
                        sheetHref: fs,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(ss, ds) {
                        const xs = [{
                          sheet: ds,
                          rules: ss,
                          index: 0
                        }];
                        for (; xs.length > 0;) {
                          const ds = xs[xs.length - 1];
                          if (ds.index >= ds.rules.length) {
                            xs.pop();
                            continue
                          }
                          const fs = ds.rules[ds.index];
                          if (ds.index += 1, !Lj(fs) || Bs.has(fs)) continue;
                          let Gs = null;
                          try {
                            Gs = fs.styleSheet
                          } catch (ss) {
                            Bs.set(fs, null);
                            continue
                          }
                          if (Gs && !xs.some((ss => ss.sheet === Gs))) try {
                            const ss = Gs.rules || Gs.cssRules;
                            if (!ss) continue;
                            hs(ss);
                            let ds = Gs.href;
                            !ds && Gs.ownerNode && (ds = Gs.ownerNode.baseURI);
                            const Ys = Array.from(ss);
                            Bs.set(fs, {
                              sheet: Gs,
                              rules: Ys,
                              sheetHref: ds
                            }), xs.push({
                              sheet: Gs,
                              rules: Ys,
                              index: 0
                            })
                          } catch (ss) {}
                        }
                      }(Gs, ss), !0
                  } catch (ss) {
                    return !1
                  }
                }(ss) || (xs = !0), {
                  advance(ss) {
                    if (xs) return !0;
                    const Bs = Hs();
                    let Ys = ss > 0 ? ss : 1;
                    try {
                      for (; !xs && Ys > 0;) {
                        const xs = ds[ds.length - 1];
                        if (xs.index >= xs.rules.length) {
                          let ds = null;
                          try {
                            if ("group" === xs.kind) {
                              const ss = xs.prelude + xs.parts.join("") + "}";
                              ds = xs.fixColons ? wj(ss) : ss
                            } else ds = rj(xs.parts.join(""))
                          } catch (ss) {}
                          Gs(ds)
                        } else {
                          Ys -= 1;
                          try {
                            Xs(xs)
                          } catch (ss) {
                            Gs(null)
                          }
                        }
                      }
                    } catch (ss) {
                      xs = !0, fs = null
                    } finally {
                      sj(Hs() - Bs)
                    }
                    return xs
                  },
                  text: () => xs ? fs : null,
                  remainingRules() {
                    if (xs) return 0;
                    let ss = 0;
                    for (const xs of ds) ss += xs.rules.length - xs.index;
                    return ss
                  }
                }
              }(fs))
            } catch (ss) {}
            if (!xs || !fs) return xj(), null;
            const Bs = xs;
            let Gs = !1;
            const Ys = {
              sheet: fs,
              invalidate() {
                Gs = !0
              }
            };
            this.pendingDeferredSheets.add(Ys);
            let Xs = !1;
            return {
              advance: xs => {
                if (Xs) return !0;
                const rs = Hs(),
                  Es = ys();
                let qs = !0;
                try {
                  if (Gs) return Xs = !0, xj(), !0;
                  if (!Bs.advance(xs)) return qs = !1, !1;
                  Xs = !0;
                  const Ys = Bs.text();
                  if (!ss.isConnected) return !0;
                  let rs = null;
                  try {
                    rs = ss.sheet
                  } catch (ss) {}
                  return rs !== fs ? (xj(), !0) : Ys ? (this.emitCssTextMutation(ss, ds, Ys), !0) : (xj(), !0)
                } finally {
                  qs && this.pendingDeferredSheets.delete(Ys), Zs(Ns = Hs() - rs, null != (Ks = Es) ? Ks : vs) || (Ps.totalMs += Ns, Ns > Ps.slowestSliceMs && (Ps.slowestSliceMs = Ns))
                }
                var Ns, Ks
              },
              remainingRules: () => Bs.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(Ys)
              }
            }
          }
          onCssomSheetMutation(ss) {
            if (ss && 0 !== this.pendingDeferredSheets.size)
              for (const ds of this.pendingDeferredSheets) ds.sheet === ss && (this.pendingDeferredSheets.delete(ds), ds.invalidate())
          }
          inlineDeferredLinkElement(ss, ds) {
            var xs;
            null === (xs = this.beginDeferredLinkInlining(ss, ds)) || void 0 === xs || xs.advance(1 / 0)
          }
          emitCssTextMutation(ss, ds, xs) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: ds,
                attributes: {
                  _cssText: ej({
                    element: ss,
                    name: "_cssText",
                    value: xs,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(ss) {
            this.trackedLinkElements.has(ss) || (this.trackedLinkElements.add(ss), this.trackStylesheetInLinkElement(ss))
          }
          adoptStyleSheets(ss, ds) {
            if (0 === ss.length) return;
            const xs = {
                id: ds,
                styleIds: []
              },
              fs = [];
            for (const Bs of ss) {
              let ss;
              if (this.styleMirror.has(Bs)) ss = this.styleMirror.getId(Bs);
              else {
                const ds = this.styleMirror.add(Bs);
                ss = ds;
                const xs = Hs();
                try {
                  Ds((() => {
                    try {
                      const ss = Bs.rules || Bs.cssRules;
                      ss && hs(ss)
                    } catch (ss) {}
                    fs.push({
                      styleId: ds,
                      rules: Array.from(Bs.rules || CSSRule, ((ss, ds) => ({
                        rule: Kj(ss, Bs.href),
                        index: ds
                      })))
                    })
                  }))
                } finally {
                  sj(Hs() - xs)
                }
              }
              xs.styleIds.push(ss)
            }
            fs.length > 0 && (xs.styles = fs), this.adoptedStyleSheetCb(xs)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), Dj.forEach((ss => ss.abort())), Dj.clear()
          }
          trackStylesheetInLinkElement(ss) {}
        },
        Ux = class {
          constructor() {
            Bj(this, "nodeMap", new WeakMap), Bj(this, "active", !1)
          }
          inOtherBuffer(ss, ds) {
            const xs = this.nodeMap.get(ss);
            return xs && Array.from(xs).some((ss => ss !== ds))
          }
          add(ss, ds) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(ss, (this.nodeMap.get(ss) || new Set).add(ds))
          }
          destroy() {}
        },
        Tx = !1;
      try {
        if (2 !== Array.from([1], (ss => 2 * ss))[0]) {
          var yx;
          const ss = document.createElement("iframe");
          document.body.appendChild(ss), Array.from = (null === (yx = ss.contentWindow) || void 0 === yx ? void 0 : yx.Array.from) || Array.from, document.body.removeChild(ss)
        }
      } catch (ss) {
        console.debug("Unable to override Array.from", ss)
      }
      var Zx = new Oj,
        Cx = new Set([rs.Mutation, rs.MediaInteraction, rs.StyleSheetRule, rs.CanvasMutation, rs.Font, rs.Log, rs.StyleDeclaration, rs.AdoptedStyleSheet]);

      function Ax(ss) {
        const ds = window;
        if ("function" == typeof ds.requestIdleCallback) {
          const xs = ds.requestIdleCallback(ss, {
            timeout: 2e3
          });
          return {
            cancel() {
              var ss;
              return null === (ss = ds.cancelIdleCallback) || void 0 === ss ? void 0 : ss.call(ds, xs)
            }
          }
        }
        const xs = setTimeout(ss, 250);
        return {
          cancel: () => clearTimeout(xs)
        }
      }

      function zx() {
        let ss, ds = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          xs = !1,
          Bs = !1;
        const {
          emit: Gs,
          checkoutEveryNms: Ys,
          checkoutEveryNth: Es,
          blockClass: qs = "rr-block",
          blockSelector: Ns = null,
          ignoreClass: Ks = "rr-ignore",
          ignoreSelector: ws = null,
          maskTextClass: Ls = "rr-mask",
          maskTextSelector: Vs = null,
          inlineStylesheet: Fs = !0,
          inlineStylesheetBudgetRules: is,
          maskAllInputs: Os,
          maskInputOptions: ps,
          slimDOMOptions: us,
          maskInputFn: gs,
          maskTextFn: es,
          maskAllElementAttributes: Rs = !1,
          maskAttributeFn: Ss,
          hooks: bs,
          packFn: Ws,
          sampling: Hs = {},
          dataURLOptions: vs = {},
          canvasResolutionScale: Us,
          canvasMasking: ys,
          mousemoveWait: Zs,
          recordDOM: Cs = !0,
          recordCanvas: As = !1,
          recordCrossOriginIframes: zs = !1,
          recordAfter: as = ("DOMContentLoaded" === ds.recordAfter ? ds.recordAfter : "load"),
          userTriggeredOnInput: ls = !1,
          collectFonts: os = !1,
          inlineImages: ms = !1,
          plugins: Is,
          keepIframeSrcFn: Qs = () => !1,
          ignoreCSSAttributes: ks = new Set([]),
          attributeFilter: Ps,
          errorHandler: ts
        } = ds;
        ! function(ss) {
          Ud = ss
        }(ts);
        const hs = fs({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, vs),
          Ds = !zs || window.parent === window;
        let sj = !1;
        if (!Ds) try {
          window.parent.document && (sj = !1)
        } catch (ds) {
          sj = !0
        }
        if (Ds && !Gs) throw new Error("emit function is required");
        if (!Ds && !sj) return () => {};
        void 0 !== Zs && void 0 === Hs.mousemove && (Hs.mousemove = Zs), Zx.reset();
        const jj = !0 === Os ? {
            color: !0,
            date: !0,
            "datetime-local": !0,
            email: !0,
            month: !0,
            number: !0,
            range: !0,
            search: !0,
            tel: !0,
            text: !0,
            time: !0,
            url: !0,
            week: !0,
            textarea: !0,
            select: !0,
            password: !0
          } : void 0 !== ps ? ps : {
            password: !0
          },
          xj = Jd(void 0 !== us && us);
        let Jj;
        ! function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in ss && !ss.NodeList.prototype.forEach && (ss.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in ss && !ss.DOMTokenList.prototype.forEach && (ss.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let Bj = 0;
        const Gj = new Map;
        let Yj, Xj;
        const rj = ss => {
          for (const ds of Is || []) ds.eventProcessor && (ss = ds.eventProcessor(ss));
          return Ws && !sj && (ss = Ws(ss)), ss
        };
        bx = (ss, ds) => {
          var xs;
          const fs = ss;
          if (fs.timestamp = wd(), !(null === (xs = od[0]) || void 0 === xs ? void 0 : xs.isFrozen()) || fs.type === Xs.FullSnapshot || fs.type === Xs.IncrementalSnapshot && Cx.has(fs.data.source) || od.forEach((ss => ss.unfreeze())), Ds) null == Gs || Gs(rj(fs), ds);
          else if (sj) {
            const ss = {
              type: "rrweb",
              event: rj(fs),
              origin: window.location.origin,
              isCheckout: ds
            };
            window.parent.postMessage(ss, "*")
          }
          if (fs.type === Xs.FullSnapshot) Jj = fs, Bj = 0;
          else if (fs.type === Xs.IncrementalSnapshot) {
            if (fs.data.source === rs.Mutation && fs.data.isAttachIframe) return;
            Bj++, (Es && Bj >= Es || Ys && fs.timestamp - Jj.timestamp > Ys) && Wx(!0)
          }
        };
        const Ej = ss => {
            if (ss.removes && ss.removes.length > 0) {
              const ds = ss.adds.length > 0 ? new Set(ss.adds.map((ss => ss.node.id))) : null,
                xs = new Set;
              if (ss.adds.length > 0)
                for (const fs of ss.adds) {
                  const ss = Zx.dGs(fs.node.id);
                  ss && "IFRAME" === ss.nodeName && xs.add(ss)
                }
              ss.removes.forEach((ss => {
                let {
                  id: fs
                } = ss;
                if (ds && ds.has(fs)) return;
                const Bs = wj.getIframeElementById(fs);
                Bs && xs.has(Bs) ? wj.forgetIframeId(fs) : (null == Yj || Yj(fs), wj.removeIframeById(fs))
              })), null == Xj || Xj(), wj.cleanupDetachedIframes()
            }
            bx({
              type: Xs.IncrementalSnapshot,
              data: fs({
                source: rs.Mutation
              }, ss)
            })
          },
          qj = ss => bx({
            type: Xs.IncrementalSnapshot,
            data: fs({
              source: rs.Scroll
            }, ss)
          }),
          Nj = ss => bx({
            type: Xs.IncrementalSnapshot,
            data: fs({
              source: rs.CanvasMutation
            }, ss)
          }),
          Kj = new vx({
            mutationCb: Ej,
            adoptedStyleSheetCb: ss => bx({
              type: Xs.IncrementalSnapshot,
              data: fs({
                source: rs.AdoptedStyleSheet
              }, ss)
            }),
            maskAllElementAttributes: Rs,
            maskAttributeFn: Ss
          }),
          wj = new fx({
            mirror: Zx,
            mutationCb: Ej,
            stylesheetManager: Kj,
            recordCrossOriginIframes: zs,
            wrappedEmit: bx
          });
        for (const fs of Is || []) fs.getMirror && fs.getMirror({
          nodeMirror: Zx,
          crossOriginIframeMirror: wj.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: wj.crossOriginIframeStyleMirror
        });
        const Lj = new Ux,
          Vj = null == ys ? void 0 : ys.configured;
        cx = new Hx({
          recordCanvas: As,
          mutationCb: Nj,
          win: window,
          blockClass: qs,
          blockSelector: Ns,
          mirror: Zx,
          sampling: Hs.canvas,
          dataURLOptions: hs,
          resolutionScale: Us,
          canvasMasking: ys
        });
        const Fj = new Jx({
          mutationCb: Ej,
          scrollCb: qj,
          bypassOptions: {
            blockClass: qs,
            blockSelector: Ns,
            maskTextClass: Ls,
            maskTextSelector: Vs,
            inlineStylesheet: Fs,
            maskInputOptions: jj,
            dataURLOptions: hs,
            maskTextFn: es,
            maskInputFn: gs,
            maskAllElementAttributes: Rs,
            maskAttributeFn: Ss,
            recordCanvas: As,
            canvasMaskingConfigured: Vj,
            inlineImages: ms,
            sampling: Hs,
            slimDOMOptions: xj,
            iframeManager: wj,
            stylesheetManager: Kj,
            canvasManager: cx,
            keepIframeSrcFn: Qs,
            processedNodeManager: Lj,
            attributeFilter: Ps
          },
          mirror: Zx
        });
        Wx = function() {
          let ds = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (Cs) {
            ns(is);
            try {
              if (bx({
                  type: Xs.Meta,
                  data: {
                    href: window.location.href,
                    width: Fd(),
                    height: Vd()
                  }
                }, ds), xs) return;
              null == ss || ss.cancel(), ss = void 0, Kj.reset(), Fj.init(), od.forEach((ss => ss.lock()));
              let fs = null,
                Bs = [];
              try {
                fs = function(ss, ds) {
                  const {
                    mirror: xs = new Oj,
                    blockClass: fs = "rr-block",
                    blockSelector: Bs = null,
                    maskTextClass: Gs = "rr-mask",
                    maskTextSelector: Ys = null,
                    inlineStylesheet: Xs = !0,
                    inlineImages: rs = !1,
                    recordCanvas: Es = !1,
                    canvasMaskingConfigured: qs,
                    maskAllInputs: Ns = !1,
                    maskTextFn: Ks,
                    maskInputFn: ws,
                    maskAllElementAttributes: Ls = !1,
                    maskAttributeFn: Vs,
                    slimDOM: Fs = !1,
                    dataURLOptions: is,
                    preserveWhiteSpace: Os,
                    onSerialize: ps,
                    onIframeLoad: us,
                    iframeLoadTimeout: gs,
                    onIframeListenerRegistered: es,
                    onStylesheetLoad: Rs,
                    stylesheetLoadTimeout: Ss,
                    keepIframeSrcFn: bs = () => !1,
                    maxDepth: Ws,
                    inlineStylesheetBudgetRules: cs
                  } = ds || {}, Hs = !0 === Ns ? {
                    color: !0,
                    date: !0,
                    "datetime-local": !0,
                    email: !0,
                    month: !0,
                    number: !0,
                    range: !0,
                    search: !0,
                    tel: !0,
                    text: !0,
                    time: !0,
                    url: !0,
                    week: !0,
                    textarea: !0,
                    select: !0,
                    password: !0
                  } : !1 === Ns ? {
                    password: !0
                  } : Ns, vs = Jd(Fs);
                  ns(cs);
                  try {
                    return fd(ss, {
                      doc: ss,
                      mirror: xs,
                      blockClass: fs,
                      blockSelector: Bs,
                      maskTextClass: Gs,
                      maskTextSelector: Ys,
                      skipChild: !1,
                      inlineStylesheet: Xs,
                      maskInputOptions: Hs,
                      maskTextFn: Ks,
                      maskInputFn: ws,
                      maskAllElementAttributes: Ls,
                      maskAttributeFn: Vs,
                      slimDOMOptions: vs,
                      dataURLOptions: is,
                      inlineImages: rs,
                      recordCanvas: Es,
                      canvasMaskingConfigured: qs,
                      preserveWhiteSpace: Os,
                      onSerialize: ps,
                      onIframeLoad: us,
                      iframeLoadTimeout: gs,
                      onIframeListenerRegistered: es,
                      onStylesheetLoad: Rs,
                      stylesheetLoadTimeout: Ss,
                      keepIframeSrcFn: bs,
                      newlyAddedElement: !1,
                      maxDepth: Ws
                    })
                  } finally {
                    Ms()
                  }
                }(document, {
                  mirror: Zx,
                  blockClass: qs,
                  blockSelector: Ns,
                  maskTextClass: Ls,
                  maskTextSelector: Vs,
                  inlineStylesheet: Fs,
                  maskAllInputs: jj,
                  inlineStylesheetBudgetRules: is,
                  maskTextFn: es,
                  maskInputFn: gs,
                  maskAllElementAttributes: Rs,
                  maskAttributeFn: Ss,
                  slimDOM: xj,
                  dataURLOptions: hs,
                  recordCanvas: As,
                  canvasMaskingConfigured: Vj,
                  inlineImages: ms,
                  onSerialize(ss) {
                    Rd(ss, Zx) && wj.addIframe(ss), Sd(ss, Zx) && Kj.trackLinkElement(ss), bd(ss) && Fj.addShadowRoot(cs.shadowRoot(ss), document)
                  },
                  onIframeLoad(ss, ds) {
                    wj.attachIframe(ss, ds), Fj.observeAttachShadow(ss)
                  },
                  onIframeListenerRegistered(ss, ds) {
                    wj.registerLoadListenerDisposer(ss, ds)
                  },
                  onStylesheetLoad(ss, ds) {
                    Kj.attachLinkElement(ss, ds)
                  },
                  keepIframeSrcFn: Qs
                })
              } finally {
                Bs = dj()
              }
              if (xs) return;
              if (!fs) return console.warn("Failed to snapshot the document");
              if (bx({
                  type: Xs.FullSnapshot,
                  data: {
                    node: fs,
                    initialOffset: Ld(window)
                  }
                }, ds), xs) return;
              if (od.forEach((ss => ss.unlock())), cx.onFullSnapshot(), Bs.length) {
                const ds = function(ss, ds, xs) {
                  let fs = !1,
                    Bs = null,
                    Gs = 0,
                    Ys = null;
                  const Xs = () => null !== Ys || ss.length > Gs,
                    rs = () => {
                      const xs = ss[Gs];
                      ss[Gs] = null, Gs += 1, xs && Xd((() => {
                        Ys = ds.beginDeferredLinkInlining(xs, Zx.getId(xs))
                      }))
                    },
                    Es = () => {
                      if (!Ys) return;
                      const ss = Ys;
                      let ds = !0;
                      Xd((() => {
                        ds = ss.advance(200)
                      })), ds && (Ys = null)
                    },
                    qs = ss => {
                      if (Bs = null, fs) return;
                      let ds = 0;
                      do {
                        try {
                          Ys || rs(), Es()
                        } catch (ss) {
                          null == Ys || Ys.discard(), Ys = null, fj(1)
                        }
                        ds += 1
                      } while (!fs && Xs() && (ss ? !ss.didTimeout && ss.timeRemaining() > 5 : 10 > ds));
                      fs || (Xs() ? Bs = Ax(qs) : xs())
                    };
                  return Bs = Ax(qs), {
                    cancel() {
                      fs = !0, null == Ys || Ys.discard(), Ys = null, null == Bs || Bs.cancel(), Bs = null
                    },
                    flush() {
                      if (fs) return;
                      fs = !0, null == Bs || Bs.cancel(), Bs = null;
                      let ds = 0,
                        qs = 0;
                      for (; Xs() && 50 > ds;) {
                        Ys || rs();
                        const xs = Ys;
                        if (xs)
                          if (Math.floor(xs.remainingRules() / 200) + 1 > 50 - ds) xs.discard(), Ys = null, qs += 1;
                          else {
                            try {
                              Es()
                            } catch (ss) {
                              null == Ys || Ys.discard(), Ys = null, qs += 1
                            }
                            ds += 1
                          }
                      }
                      if (Xs() || qs > 0) {
                        let ds = qs + (null !== Ys ? 1 : 0);
                        for (let xs = Gs; ss.length > xs; xs++) null !== ss[xs] && (ds += 1);
                        fj(ds), null == Ys || Ys.discard(), Ys = null
                      }
                      xs()
                    }
                  }
                }(Bs, Kj, (() => {
                  ss === ds && (ss = void 0)
                }));
                ss = ds
              }
              zs && wj.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Kj.adoptStyleSheets(document.adoptedStyleSheets, Zx.getId(document))
            } finally {
              Ms()
            }
          }
        };
        try {
          const ds = [];
          ds.push(Gd("pagehide", (() => {
            try {
              null == ss || ss.flush()
            } catch (ds) {}
            ss = void 0
          }), window));
          for (const ss of ["visibilitychange", "freeze", "resume"]) ds.push(Gd(ss, Ts, document));
          Yj = ss => {
            const xs = Gj.get(ss);
            xs && (xs.forEach((ss => {
              Xd(ss);
              const xs = ds.indexOf(ss); - 1 !== xs && ds.splice(xs, 1)
            })), Gj.delete(ss))
          }, Xj = () => {
            for (const [ds] of Gj) {
              const xs = Zx.dGs(ds);
              if (xs) try {
                xs.contentDocument && xs.contentDocument.defaultView || null == Yj || Yj(ds)
              } catch (ss) {
                null == Yj || Yj(ds)
              } else null == Yj || Yj(ds)
            }
          };
          const Gs = ss => {
            var ds;
            return ld(sx)({
              mutationCb: Ej,
              mousemoveCb: (ss, ds) => bx({
                type: Xs.IncrementalSnapshot,
                data: {
                  source: ds,
                  positions: ss
                }
              }),
              mouseInteractionCb: ss => bx({
                type: Xs.IncrementalSnapshot,
                data: fs({
                  source: rs.MouseInteraction
                }, ss)
              }),
              scrollCb: qj,
              viewportResizeCb: ss => bx({
                type: Xs.IncrementalSnapshot,
                data: fs({
                  source: rs.ViewportResize
                }, ss)
              }),
              inputCb: ss => bx({
                type: Xs.IncrementalSnapshot,
                data: fs({
                  source: rs.Input
                }, ss)
              }),
              mediaInteractionCb: ss => bx({
                type: Xs.IncrementalSnapshot,
                data: fs({
                  source: rs.MediaInteraction
                }, ss)
              }),
              styleSheetRuleCb: ss => bx({
                type: Xs.IncrementalSnapshot,
                data: fs({
                  source: rs.StyleSheetRule
                }, ss)
              }),
              styleDeclarationCb: ss => bx({
                type: Xs.IncrementalSnapshot,
                data: fs({
                  source: rs.StyleDeclaration
                }, ss)
              }),
              canvasMutationCb: Nj,
              fontCb: ss => bx({
                type: Xs.IncrementalSnapshot,
                data: fs({
                  source: rs.Font
                }, ss)
              }),
              selectionCb(ss) {
                bx({
                  type: Xs.IncrementalSnapshot,
                  data: fs({
                    source: rs.Selection
                  }, ss)
                })
              },
              customElementCb(ss) {
                bx({
                  type: Xs.IncrementalSnapshot,
                  data: fs({
                    source: rs.CustomElement
                  }, ss)
                })
              },
              blockClass: qs,
              ignoreClass: Ks,
              ignoreSelector: ws,
              maskTextClass: Ls,
              maskTextSelector: Vs,
              maskInputOptions: jj,
              inlineStylesheet: Fs,
              sampling: Hs,
              recordDOM: Cs,
              recordCanvas: As,
              canvasMaskingConfigured: Vj,
              inlineImages: ms,
              userTriggeredOnInput: ls,
              collectFonts: os,
              doc: ss,
              maskInputFn: gs,
              maskTextFn: es,
              maskAllElementAttributes: Rs,
              maskAttributeFn: Ss,
              keepIframeSrcFn: Qs,
              blockSelector: Ns,
              slimDOMOptions: xj,
              dataURLOptions: hs,
              mirror: Zx,
              iframeManager: wj,
              stylesheetManager: Kj,
              shadowDomManager: Fj,
              processedNodeManager: Lj,
              canvasManager: cx,
              ignoreCSSAttributes: ks,
              attributeFilter: Ps,
              plugins: (null == Is || null === (ds = Is.filter((ss => ss.observer))) || void 0 === ds ? void 0 : ds.map((ss => ({
                name: ss.name,
                observer: ss.observer,
                options: ss.options,
                callback: ds => bx({
                  type: Xs.Plugin,
                  data: {
                    plugin: ss.name,
                    payload: ds
                  }
                })
              })))) || []
            }, bs)
          };
          wj.addLoadListener((ss => {
            try {
              const xs = Zx.getId(ss),
                fs = Gs(ss.contentDocument);
              if ("function" == typeof fs && (ds.push(fs), -1 !== xs)) {
                let ss = Gj.get(xs);
                ss || (ss = new Set, Gj.set(xs, ss)), ss.add(fs)
              }
            } catch (ds) {
              console.warn(ds)
            }
          })), wj.addPageHideListener((ss => {
            const ds = Zx.getId(ss);
            null == Yj || Yj(ds), kd(ss)
          }));
          let Ys = -1;
          const Es = ss => bx({
              type: Xs.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: ss
              }
            }),
            is = () => {
              var ss, ds, xs, fs;
              const Bs = document,
                Gs = null !== (ss = null !== (ds = null !== (xs = null !== (fs = Bs.fullscreenElement) && void 0 !== fs ? fs : Bs.webkitFullscreenElement) && void 0 !== xs ? xs : Bs.mozFullScreenElement) && void 0 !== ds ? ds : Bs.msFullscreenElement) && void 0 !== ss ? ss : null,
                Xs = Gs ? Zx.getId(Gs) : -1;
              Xs !== Ys && (-1 !== Ys && Es({
                id: Ys,
                enter: !1
              }), Ys = Xs, -1 !== Xs && Es({
                id: Xs,
                enter: !0
              }))
            },
            Os = () => {
              if (xs || Bs) return;
              if (Bs = !0, Wx(), xs) return;
              const ss = Gs(document);
              xs ? "function" == typeof ss && rd([ss]) : ("function" == typeof ss && ds.push(ss), ds.push(Gd("fullscreenchange", is)), ds.push(Gd("webkitfullscreenchange", is)), ds.push(Gd("mozfullscreenchange", is)), ds.push(Gd("MSFullscreenChange", is)), Tx = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? Os() : (ds.push(Gd("DOMContentLoaded", (() => {
            bx({
              type: Xs.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === as && setTimeout(Os, 0)
          }))), ds.push(Gd("load", (() => {
            bx({
              type: Xs.Load,
              data: {}
            }), "load" === as && Os()
          }), window))), () => {
            xs = !0;
            try {
              null == ss || ss.flush()
            } catch (ds) {}
            ss = void 0, rd(ds), Lj.destroy(), wj.removeLoadListener(), wj.destroy(), Gj.clear(), Fj.reset(), Zx.reset(), Tx = !1, Ud = void 0
          }
        } catch (ds) {
          console.warn(ds)
        }
      }
      zx.addCustomEvent = (ss, ds) => {
        if (!Tx) throw new Error("please add custom event after start recording");
        bx({
          type: Xs.Custom,
          data: {
            tag: ss,
            payload: ds
          }
        })
      }, zx.freezePage = () => {
        od.forEach((ss => ss.freeze()))
      }, zx.takeFullSnapshot = ss => {
        if (!Tx) throw new Error("please take full snapshot after start recording");
        Wx(ss)
      }, zx.isRecording = () => Tx, zx.mirror = Zx, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var ax = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${ax.source}`, "i"), new RegExp(ax.source, "gi"), "0".repeat(32), "0".repeat(16);
      var lx = Object.create(null);

      function ox(ss) {
        return ox = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
          return typeof ss
        } : function(ss) {
          return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
        }, ox(ss)
      }

      function mx(ss, ds, xs) {
        return (ds = function(ss) {
          var ds = function(ss) {
            if ("object" != ox(ss) || !ss) return ss;
            var ds = ss[Symbol.toPrimitive];
            if (void 0 !== ds) {
              var xs = ds.call(ss, "string");
              if ("object" != ox(xs)) return xs;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ss)
          }(ss);
          return "symbol" == ox(ds) ? ds : ds + ""
        }(ds)) in ss ? Object.defineProperty(ss, ds, {
          value: xs,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ss[ds] = xs, ss
      }
      lx.Node = Object.create(null), lx.ShadowRoot = Object.create(null), lx.MutationObserver = Object.create(null), lx.Element = Object.create(null);
      var Ix = class {
          constructor(ss) {
            mx(this, "fileName", void 0), mx(this, "functionName", void 0), mx(this, "lineNumber", void 0), mx(this, "columnNumber", void 0), this.fileName = ss.fileName || "", this.functionName = ss.functionName || "", this.lineNumber = ss.lineNumber, this.columnNumber = ss.columnNumber
          }
          toString() {
            const ss = this.lineNumber || "",
              ds = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${ss}:${ds})` : `${this.fileName}:${ss}:${ds}`
          }
        },
        Qx = /(^|@)\S+:\d+/,
        kx = /^\s*at .*(\S+:\d+|\(native\))/m,
        Px = /^(eval@)?(\[native code])?$/,
        nx = {
          parse(ss) {
            return ss ? void 0 !== ss.stacktrace || void 0 !== ss["opera#sourceloc"] ? this.parseOpera(ss) : ss.stack && ss.stack.match(kx) ? this.parseV8OrIE(ss) : ss.stack ? this.parseFFOrSafari(ss) : [] : []
          },
          extractLocation(ss) {
            if (-1 === ss.indexOf(":")) return [ss];
            const ds = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(ss.replace(/[()]/g, ""));
            if (!ds) throw new Error(`Cannot parse given url: ${ss}`);
            return [ds[1], ds[2] || void 0, ds[3] || void 0]
          },
          parseV8OrIE(ss) {
            return ss.stack.split("\n").filter((function(ss) {
              return !!ss.match(kx)
            }), this).map((function(ss) {
              ss.indexOf("(eval ") > -1 && (ss = ss.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let ds = ss.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const xs = ds.match(/ (\((.+):(\d+):(\d+)\)$)/);
              ds = xs ? ds.replace(xs[0], "") : ds;
              const fs = ds.split(/\s+/).slice(1),
                Bs = this.extractLocation(xs ? xs[1] : fs.pop());
              return new Ix({
                functionName: fs.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(Bs[0]) > -1 ? void 0 : Bs[0],
                lineNumber: Bs[1],
                columnNumber: Bs[2]
              })
            }), this)
          },
          parseFFOrSafari(ss) {
            return ss.stack.split("\n").filter((function(ss) {
              return !ss.match(Px)
            }), this).map((function(ss) {
              if (ss.indexOf(" > eval") > -1 && (ss = ss.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === ss.indexOf("@") && -1 === ss.indexOf(":")) return new Ix({
                functionName: ss
              });
              {
                const ds = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  xs = ss.match(ds),
                  fs = xs && xs[1] ? xs[1] : void 0,
                  Bs = this.extractLocation(ss.replace(ds, ""));
                return new Ix({
                  functionName: fs,
                  fileName: Bs[0],
                  lineNumber: Bs[1],
                  columnNumber: Bs[2]
                })
              }
            }), this)
          },
          parseOpera(ss) {
            return !ss.stacktrace || ss.message.indexOf("\n") > -1 && ss.message.split("\n").length > ss.stacktrace.split("\n").length ? this.parseOpera9(ss) : ss.stack ? this.parseOpera11(ss) : this.parseOpera10(ss)
          },
          parseOpera9(ss) {
            const ds = /Line (\d+).*script (?:in )?(\S+)/i,
              xs = ss.message.split("\n"),
              fs = [];
            for (let Bs = 2, Gs = xs.length; Gs > Bs; Bs += 2) {
              const ss = ds.exec(xs[Bs]);
              ss && fs.push(new Ix({
                fileName: ss[2],
                lineNumber: parseFloat(ss[1])
              }))
            }
            return fs
          },
          parseOpera10(ss) {
            const ds = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              xs = ss.stacktrace.split("\n"),
              fs = [];
            for (let Bs = 0, Gs = xs.length; Gs > Bs; Bs += 2) {
              const ss = ds.exec(xs[Bs]);
              ss && fs.push(new Ix({
                functionName: ss[3] || void 0,
                fileName: ss[2],
                lineNumber: parseFloat(ss[1])
              }))
            }
            return fs
          },
          parseOpera11(ss) {
            return ss.stack.split("\n").filter((function(ss) {
              return !!ss.match(Qx) && !ss.match(/^Error created at/)
            }), this).map((function(ss) {
              const ds = ss.split("@"),
                xs = this.extractLocation(ds.pop());
              return new Ix({
                functionName: (ds.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: xs[0],
                lineNumber: xs[1],
                columnNumber: xs[2]
              })
            }), this)
          }
        };

      function Mx(ss) {
        if (!ss || !ss.outerHTML) return "";
        let ds = "";
        for (; ss.parentElement;) {
          let xs = ss.localName;
          if (!xs) break;
          xs = xs.toLowerCase();
          const fs = ss.parentElement,
            Bs = [];
          if (fs.children && fs.children.length > 0)
            for (let ss = 0; fs.children.length > ss; ss++) {
              const ds = fs.children[ss];
              ds.localName && ds.localName.toLowerCase && ds.localName.toLowerCase() === xs && Bs.push(ds)
            }
          Bs.length > 1 && (xs += `:eq(${Bs.indexOf(ss)})`), ds = xs + (ds ? ">" + ds : ""), ss = fs
        }
        return ds
      }

      function tx(ss) {
        return Array.isArray(ss)
      }

      function hx(ss) {
        return "object" == typeof ss && null !== ss && !tx(ss)
      }

      function Dx(ss, ds) {
        if (0 === ds) return !0;
        const xs = Object.keys(ss);
        for (const fs of xs)
          if (hx(ss[fs]) && Dx(ss[fs], ds - 1)) return !0;
        return !1
      }

      function sf(ss, ds) {
        const xs = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(xs, ds);
        const fs = [],
          Bs = [];
        return JSON.stringify(ss, (function(ss, ds) {
          if (fs.length > 0) {
            const xs = fs.indexOf(this);
            ~xs ? fs.splice(xs + 1) : fs.push(this), ~xs ? Bs.splice(xs, 1 / 0, ss) : Bs.push(ss), ~fs.indexOf(ds) && (ds = fs[0] === ds ? "[Circular ~]" : "[Circular ~." + Bs.slice(0, fs.indexOf(ds)).join(".") + "]")
          } else fs.push(ds);
          if (null === ds) return ds;
          if (void 0 === ds) return "undefined";
          if (hx(Gs = ds) && Object.keys(Gs).length > xs.numOfKeysLimit || "function" == typeof Gs || hx(Gs) && Dx(Gs, xs.depthOfLimit)) return function(ss) {
            let ds = ss.toString();
            return xs.stringLengthLimit && ds.length > xs.stringLengthLimit && (ds = `${ds.slice(0,xs.stringLengthLimit)}...`), ds
          }(ds);
          var Gs;
          if ("bigint" == typeof ds) return ds.toString() + "n";
          if (ds instanceof Event) {
            const ss = {};
            for (const xs in ds) {
              const fs = ds[xs];
              ss[xs] = tx(fs) ? Mx(fs.length ? fs[0] : null) : fs
            }
            return ss
          }
          return ds instanceof Node ? ds instanceof HTMLElement ? ds ? ds.outerHTML : "" : ds.nodeName : ds instanceof Error ? ds.stack ? ds.stack + "\nEnd of stack for Error object" : ds.name + ": " + ds.message : ds
        }))
      }
      var jf = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function df(ss, ds, xs) {
        const fs = xs ? Object.assign({}, jf, xs) : jf,
          Bs = fs.logger;
        if (!Bs) return () => {};
        let Gs;
        Gs = "string" == typeof Bs ? ds[Bs] : Bs;
        let Ys = 0,
          Xs = !1,
          rs = !0;
        const Es = [];
        if (fs.level.includes("error")) {
          const xs = ds => {
            const xs = ds.message;
            ss({
              level: "error",
              trace: nx.parse(ds.error).map((ss => ss.toString())),
              payload: [sf(xs, fs.stringifyOptions)]
            })
          };
          ds.addEventListener("error", xs), Es.push((() => {
            ds.removeEventListener("error", xs)
          }));
          const Bs = ds => {
            let xs, Bs;
            ds.reason instanceof Error ? (xs = ds.reason, Bs = [sf(`Uncaught (in promise) ${xs.name}: ${xs.message}`, fs.stringifyOptions)]) : (xs = new Error, Bs = [sf("Uncaught (in promise)", fs.stringifyOptions), sf(ds.reason, fs.stringifyOptions)]), ss({
              level: "error",
              trace: nx.parse(xs).map((ss => ss.toString())),
              payload: Bs
            })
          };
          ds.addEventListener("unhandledrejection", Bs), Es.push((() => {
            ds.removeEventListener("unhandledrejection", Bs)
          }))
        }
        for (const Ns of fs.level) Es.push(qs(Gs, Ns));
        return () => {
          rs = !1, Es.forEach((ss => ss()))
        };

        function qs(ds, xs) {
          return ds[xs] ? function(Bs, Gs) {
            try {
              if (!(Gs in Bs)) return () => {};
              const Es = Bs[Gs],
                qs = {
                  next: Es
                },
                Ns = (Bs => function() {
                  for (var Gs = arguments.length, Es = new Array(Gs), qs = 0; qs < Gs; qs++) Es[qs] = arguments[qs];
                  if (Bs.apply(ds, Es), rs && !("assert" === xs && Es[0] || Xs)) {
                    Xs = !0;
                    try {
                      const ds = nx.parse(new Error).map((ss => ss.toString())).splice(1),
                        Bs = ("assert" === xs ? Es.slice(1) : Es).map((ss => sf(ss, fs.stringifyOptions)));
                      Ys++, fs.lengthThreshold > Ys ? ss({
                        level: xs,
                        trace: ds,
                        payload: Bs
                      }) : Ys === fs.lengthThreshold && ss({
                        level: "warn",
                        trace: [],
                        payload: [sf("The number of log records reached the threshold.")]
                      })
                    } catch (ss) {
                      Bs.apply(ds, ["rrweb logger error:", ss, ...Es])
                    } finally {
                      Xs = !1
                    }
                  }
                })((function() {
                  for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
                  return qs.next.apply(this, ds)
                }));
              return "function" == typeof Ns && (Ns.prototype = Ns.prototype || {}, Object.defineProperties(Ns, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: Es
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: qs
                }
              })), Bs[Gs] = Ns, () => {
                if (Bs[Gs] === Ns) return void(Bs[Gs] = qs.next);
                const ss = ss => {
                  var ds;
                  return "function" == typeof ss ? null !== (ds = ss.__rrweb_layer__) && void 0 !== ds ? ds : ss.__posthog_layer__ : void 0
                };
                let ds = Bs[Gs],
                  xs = ss(ds);
                for (; xs;) {
                  if (xs.next === Ns) return void(xs.next = qs.next);
                  ds = xs.next, xs = ss(ds)
                }
              }
            } catch (ss) {
              return () => {}
            }
          }(ds, xs) : () => {}
        }
      }
      const xf = "u" > typeof window ? window : void 0,
        ff = "u" > typeof globalThis ? globalThis : xf,
        Jf = null == ff ? void 0 : ff.document,
        Bf = null == ff ? void 0 : ff.location;
      null != ff && ff.XMLHttpRequest && new ff.XMLHttpRequest;
      const Gf = "undefined" != typeof globalThis ? globalThis : xf;
      Gf && "undefined" == typeof self && (Gf.self = Gf), Gf && "undefined" == typeof File && (Gf.File = function() {});
      const Yf = null != xf ? xf : {},
        Xf = Object.prototype,
        rf = Xf.hasOwnProperty,
        Ef = Xf.toString,
        qf = Array.isArray || function(ss) {
          return "[object Array]" === Ef.call(ss)
        },
        Nf = ss => "function" == typeof ss,
        Kf = ss => ss === Object(ss) && !qf(ss),
        wf = ss => void 0 === ss,
        Lf = ss => "[object String]" == Ef.call(ss),
        Vf = ss => null === ss,
        Ff = ss => wf(ss) || Vf(ss),
        Of = ss => "[object Number]" == Ef.call(ss) && ss == ss,
        pf = ss => "[object Boolean]" === Ef.call(ss),
        uf = ss => ss instanceof FormData;

      function gf(ss, ds, xs, fs, Bs) {
        return ds > xs && (fs.warn("min cannot be greater than max."), ds = xs), Of(ss) ? ss > xs ? (fs.warn(" cannot be  greater than max: " + xs + ". Using max value instead."), xs) : ds > ss ? (fs.warn(" cannot be less than min: " + ds + ". Using min value instead."), ds) : ss : (fs.warn(" must be a number. using max or fallback. max: " + xs + ", fallback: " + Bs), gf(null != Bs ? Bs : xs, ds, xs, fs))
      }
      var ef = class {
        constructor(ss) {
          this.C = {}, this.I = ss.I, this.R = gf(ss.bucketSize, 0, 100, ss.A), this.$ = gf(ss.refillRate, 0, this.R, ss.A), this.O = gf(ss.refillInterval, 0, 864e5, ss.A)
        }
        F(ss, ds) {
          const xs = Math.floor((ds - ss.lastAccess) / this.O);
          xs > 0 && (ss.tokens = Math.min(ss.tokens + xs * this.$, this.R), ss.lastAccess = ss.lastAccess + xs * this.O)
        }
        consumeRateLimit(ss) {
          var ds;
          const xs = Date.now(),
            fs = String(ss);
          let Bs = this.C[fs];
          return Bs ? this.F(Bs, xs) : (Bs = {
            tokens: this.R,
            lastAccess: xs
          }, this.C[fs] = Bs), 0 === Bs.tokens || (Bs.tokens--, 0 === Bs.tokens && (null === (ds = this.I) || void 0 === ds || ds.call(this, ss)), 0 === Bs.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function Rf(ss) {
        return ss ? ss.split("#")[0] : ss
      }
      const Sf = "NativeGzipValidationError";
      let bf;
      const Wf = ss => {
          throw function(ss, ds) {
            const xs = new Error(ds);
            try {
              Object.defineProperty(xs, "name", {
                value: ss,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (ss) {}
            return xs
          }(Sf, `Native gzip produced invalid output: ${ss}`)
        },
        Hf = (vf = Gs((function*(ss, ds) {
          18 > ss.size && Wf("too-short");
          const xs = new Uint8Array(yield ss.slice(0, 10).arrayBuffer());
          var fs;
          (2 > (fs = xs).length || 31 !== fs[0] || 139 !== fs[1] || 8 !== xs[2]) && Wf("invalid-header");
          const Bs = new DataView(yield ss.slice(ss.size - 8).arrayBuffer());
          Bs.getUint32(0, !0) !== (ss => {
            const ds = (() => {
              if (bf) return bf;
              bf = [];
              for (let ss = 0; 256 > ss; ss++) {
                let ds = ss;
                for (let ss = 0; 8 > ss; ss++) ds = 1 & ds ? 3988292384 ^ ds >>> 1 : ds >>> 1;
                bf[ss] = ds >>> 0
              }
              return bf
            })();
            let xs = 4294967295;
            for (let fs = 0; ss.length > fs; fs++) xs = ds[255 & (xs ^ ss[fs])] ^ xs >>> 8;
            return (4294967295 ^ xs) >>> 0
          })(ds) && Wf("invalid-crc");
          const Gs = ds.length >>> 0;
          Bs.getUint32(4, !0) !== Gs && Wf("invalid-size")
        })), function(ss, ds) {
          return vf.apply(this, arguments)
        });
      var vf;

      function Uf() {
        return Uf = Gs((function*(ss) {
          let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            xs = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const ds = (new TextEncoder).encode(ss),
              xs = new globalThis.CompressionStream("gzip"),
              Bs = xs.writable.getWriter(),
              Ys = Bs.write(ds).then((() => Bs.close())).catch((fs = Gs((function*(ss) {
                try {
                  yield Bs.abort(ss)
                } catch (ss) {}
                throw ss
              })), function(ss) {
                return fs.apply(this, arguments)
              })),
              Xs = new Response(xs.readable).blob(),
              [rs] = yield Promise.all([Xs, Ys]);
            return yield Hf(rs, ds), rs
          } catch (ss) {
            if (null == xs ? void 0 : xs.rethrow) throw ss;
            return ds && console.error("Failed to gzip compress data", ss), null
          }
          var fs
        })), Uf.apply(this, arguments)
      }
      const Tf = "0.9.4",
        yf = {
          DEBUG: !1,
          LIB_VERSION: Tf,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: Tf
        },
        Zf = function(ss) {
          let {
            debugEnabled: ds
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const xs = {
            N(xs) {
              let fs;
              try {
                fs = typeof window > "u" ? void 0 : window
              } catch (ss) {
                return
              }
              for (var Bs = arguments.length, Gs = new Array(Bs > 1 ? Bs - 1 : 0), Ys = 1; Ys < Bs; Ys++) Gs[Ys - 1] = arguments[Ys];
              fs && (yf.DEBUG || fs.POSTHOG_DEBUG || ds) && !wf(fs.console) && fs.console && ("__rrweb_original__" in fs.console[xs] ? fs.console[xs].__rrweb_original__ : fs.console[xs])(ss, ...Gs)
            },
            debug() {
              for (var ss = arguments.length, ds = new Array(ss), fs = 0; fs < ss; fs++) ds[fs] = arguments[fs];
              xs.N("debug", ...ds)
            },
            info() {
              for (var ss = arguments.length, ds = new Array(ss), fs = 0; fs < ss; fs++) ds[fs] = arguments[fs];
              xs.N("log", ...ds)
            },
            warn() {
              for (var ss = arguments.length, ds = new Array(ss), fs = 0; fs < ss; fs++) ds[fs] = arguments[fs];
              xs.N("warn", ...ds)
            },
            error() {
              for (var ss = arguments.length, ds = new Array(ss), fs = 0; fs < ss; fs++) ds[fs] = arguments[fs];
              xs.N("error", ...ds)
            },
            critical() {
              for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
              console.error(ss, ...xs)
            },
            uninitializedWarning(ss) {
              xs.error(`You must initialize PostHog before calling ${ss}`)
            },
            createLogger: (ds, xs) => Zf(`${ss} ${ds}`, xs)
          };
          return xs
        },
        Cf = Zf("[PostHog.js]"),
        Af = Cf.createLogger;

      function zf(ss, ds) {
        if (!Ff(ss))
          if (qf(ss)) ss.forEach(ds);
          else if (uf(ss)) ss.forEach(((ss, xs) => ds(ss, xs)));
        else
          for (const xs in ss) rf.call(ss, xs) && ds(ss[xs], xs)
      }

      function af(ss, ds, xs, fs) {
        const {
          capture: Bs = !1,
          passive: Gs = !0
        } = null != fs ? fs : {};
        null == ss || ss.addEventListener(ds, xs, {
          capture: Bs,
          passive: Gs
        })
      }
      const lf = ["localhost", "127.0.0.1"],
        of = ss => {
          const ds = null == Jf ? void 0 : Jf.createElement("a");
          return wf(ds) ? null : (ds.href = ss, ds)
        },
        mf = () => {},
        If = ss => {
          var ds;
          if (Nf(ss)) return null !== (ds = ss.__posthog_layer__) && void 0 !== ds ? ds : ss.__rrweb_layer__
        };

      function Qf(ss, ds, xs) {
        try {
          if (!(ds in ss)) return mf;
          const fs = {
              next: ss[ds]
            },
            Bs = xs((function() {
              for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
              return fs.next.apply(this, ds)
            }));
          return Nf(Bs) && (Bs.prototype = Bs.prototype || {}, Object.defineProperties(Bs, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: fs
            }
          })), ss[ds] = Bs, () => {
            if (ss[ds] === Bs) return void(ss[ds] = fs.next);
            let xs = ss[ds],
              Gs = If(xs);
            for (; Gs;) {
              if (Gs.next === Bs) return void(Gs.next = fs.next);
              xs = Gs.next, Gs = If(xs)
            }
          }
        } catch (ss) {
          return mf
        }
      }

      function kf(ss, ds) {
        var xs;
        const fs = function(ss) {
            try {
              return "string" == typeof ss ? new URL(ss).hostname : "url" in ss ? new URL(ss.url).hostname : ss.hostname
            } catch (ss) {
              return null
            }
          }(ss),
          Bs = {
            hostname: fs,
            isHostDenied: !1
          };
        if (!(null === (xs = ds.payloadHostDenyList) || void 0 === xs ? void 0 : xs.length) || !(null == fs ? void 0 : fs.trim().length)) return Bs;
        for (const Gs of ds.payloadHostDenyList)
          if (fs.endsWith(Gs)) return {
            hostname: fs,
            isHostDenied: !0
          };
        return Bs
      }

      function Pf(ss) {
        var ds;
        const xs = null == xf || null === (ds = xf.location) || void 0 === ds ? void 0 : ds.href;
        return wf(xs) ? void 0 : function(ss, ds) {
          var xs;
          const fs = null == ss || null === (xs = ss.config) || void 0 === xs ? void 0 : xs.get_current_url;
          if (!Nf(fs)) return ds;
          try {
            const ss = fs(ds);
            return Lf(ss) && ss ? ss : ds
          } catch (ss) {
            return Cf.error("Error in get_current_url, falling back to window.location.href", ss), ds
          }
        }(ss, xs)
      }
      const nf = "$stored_person_properties",
        Mf = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        tf = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        hf = [16, 15, 14, 13],
        Df = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        sJ = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        jJ = /[0-9A-Za-z_]/;

      function dJ(ss) {
        let ds = 0,
          xs = !1;
        for (let fs = ss.length - 1; fs >= 0; fs--) {
          let Bs = ss.charCodeAt(fs) - 48;
          xs && (Bs *= 2, Bs > 9 && (Bs -= 9)), ds += Bs, xs = !xs
        }
        return ds % 10 == 0
      }
      const xJ = 1e6;

      function fJ(ss) {
        var ds;
        return Math.min(xJ, null !== (ds = ss.payloadSizeLimitBytes) && void 0 !== ds ? ds : xJ)
      }
      const JJ = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: ss => ss,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: xJ,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        BJ = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        GJ = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        YJ = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        XJ = ss => {
          Ff(ss) || zf(Object.keys(ss), (ds => {
            (ss => {
              const ds = ss.toLowerCase();
              return BJ.includes(ds) || YJ.some((ss => ds.includes(ss)))
            })(ds) && (ss[ds] = "redacted")
          }))
        },
        rJ = ["/s/", "/e/", "/i/"];

      function EJ(ss, ds, xs, fs) {
        if (Ff(ss)) return ss;
        let Bs = (null == ds ? void 0 : ds["content-length"]) || function(ss) {
          return new Blob([ss]).size
        }(ss);
        return Lf(Bs) && (Bs = parseInt(Bs)), Bs > xs ? `[SessionRecording] ${fs} body too large to record (${Bs} bytes)` : ss
      }

      function qJ(ss, ds) {
        if (Ff(ss)) return ss;
        let xs = ss;
        return function(ss) {
          let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (Ff(ss)) return !1;
          if (Lf(ss)) {
            if (ss = ss.trim(), ds ? Mf.test((ss || "").replace(/[- ]/g, "")) : function(ss) {
                let ds;
                for (tf.lastIndex = 0; ds = tf.exec(ss);) {
                  const ss = ds[2];
                  if (!ss) continue;
                  const xs = ss.replace(/[- ]/g, "");
                  for (let ds = 0; xs.length > ds; ds++)
                    for (const ss of hf) {
                      const fs = ds + ss;
                      if (xs.length >= fs) {
                        const ss = xs.slice(ds, fs);
                        if (Mf.test(ss) && dJ(ss)) return !0
                      }
                    }
                }
                return !1
              }(ss)) return !1;
            if (ds ? Df.test(ss) : function(ss) {
                let ds;
                for (sJ.lastIndex = 0; ds = sJ.exec(ss);) {
                  const ss = ds[1],
                    xs = ds[3];
                  if (!(ss && xs && jJ.test(ss) && jJ.test(xs))) return !0
                }
                return !1
              }(ss)) return !1
          }
          return !0
        }(xs, !1) || (xs = "[SessionRecording] " + ds + " body redacted"), zf(GJ, (ss => {
          (null == xs ? void 0 : xs.length) && -1 !== (null == xs ? void 0 : xs.indexOf(ss)) && (xs = "[SessionRecording] " + ds + " body redacted as might contain: " + ss)
        })), xs
      }
      const NJ = new WeakSet,
        KJ = Af("[Recorder]"),
        wJ = ss => "navigation" === ss.entryType,
        LJ = ss => "resource" === ss.entryType,
        VJ = () => {};

      function FJ(ss, ds) {
        var xs;
        return wJ(ds) && "complete" === (null === (xs = ss.document) || void 0 === xs ? void 0 : xs.readyState) && ds.loadEventEnd > 0
      }

      function iJ(ss, ds) {
        return ds.recordInitialRequests ? ss.performance.getEntries().filter((xs => FJ(ss, xs) || LJ(xs) && ds.initiatorTypes.includes(xs.initiatorType))) : ds.performanceEntryTypeToObserve.includes("navigation") ? function(ss) {
          var ds;
          return "complete" !== (null === (ds = ss.document) || void 0 === ds ? void 0 : ds.readyState) ? [] : ss.performance.getEntriesByType("navigation").filter((ds => FJ(ss, ds)))
        }(ss) : []
      }

      function OJ(ss, ds) {
        return !!ds && (pf(ds) || ds[ss])
      }

      function pJ(ss) {
        if ("undefined" == typeof Request) return !1;
        if (ss instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(ss)
        } catch (ss) {
          return !1
        }
      }
      const uJ = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function gJ(ss) {
        let {
          type: ds,
          recordBody: xs,
          headers: fs,
          url: Bs
        } = ss;

        function Gs(ss) {
          const ds = Object.keys(fs).find((ss => "content-type" === ss.toLowerCase())),
            xs = ds && fs[ds];
          return ss.some((ss => null == xs ? void 0 : xs.toLowerCase().includes(ss)))
        }
        if (!xs) return !1;
        if (function ss(ds) {
            try {
              return "string" == typeof ds ? ds.startsWith("blob:") : ds instanceof URL ? "blob:" === ds.protocol : !!pJ(ds) && ss(ds.url)
            } catch (ss) {
              return !1
            }
          }(Bs)) return !1;
        if (Gs(uJ)) return !1;
        if (pf(xs)) return !0;
        if (qf(xs)) return Gs(xs);
        const Ys = xs[ds];
        return pf(Ys) ? Ys : Gs(Ys)
      }

      function eJ(ss, ds, xs, fs, Bs) {
        return RJ.apply(this, arguments)
      }

      function RJ() {
        return RJ = Gs((function*(ss, ds, xs, fs, Bs) {
          let Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (Gs > 10) return KJ.warn("Failed to get performance entry for request", {
            url: xs,
            initiatorType: ds
          }), null;
          const Ys = function(ss, ds) {
            for (let xs = ss.length - 1; xs >= 0; xs -= 1)
              if (ds(ss[xs])) return ss[xs]
          }(ss.performance.getEntriesByName(xs), (ss => LJ(ss) && ss.initiatorType === ds && (wf(fs) || ss.startTime >= fs) && (wf(Bs) || Bs >= ss.startTime)));
          return Ys || (yield new Promise((ss => setTimeout(ss, 50 * Gs))), eJ(ss, ds, xs, fs, Bs, Gs + 1))
        })), RJ.apply(this, arguments)
      }

      function SJ(ss) {
        let {
          body: ds,
          options: xs,
          url: fs
        } = ss;
        if (Ff(ds)) return null;
        const {
          hostname: Bs,
          isHostDenied: Gs
        } = kf(fs, xs);
        if (Gs) return Bs + " is in deny list";
        if (Lf(ds)) return ds;
        if ((ss => "u" > typeof Document && ss instanceof Document)(ds)) return ds.textContent;
        if (uf(ds)) return function(ss) {
          let ds, xs, fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Bs = [];
          return zf(ss, (function(ss, fs) {
            wf(ss) || wf(fs) || "undefined" === fs || (ds = encodeURIComponent((ss => ss instanceof File)(ss) ? ss.name : ss.toString()), xs = encodeURIComponent(fs), Bs[Bs.length] = xs + "=" + ds)
          })), Bs.join(fs)
        }(ds);
        if (Kf(ds)) try {
          return JSON.stringify(ds)
        } catch (ds) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(ds)
      }

      function bJ(ss, ds) {
        let {
          entry: xs,
          method: Bs,
          status: Gs,
          networkRequest: Ys,
          isInitial: Xs,
          start: rs,
          end: Es,
          url: qs,
          initiatorType: Ns
        } = ds;
        rs = xs ? xs.startTime : rs, Es = xs ? xs.responseEnd : Es;
        const Ks = Math.floor(Date.now() - ss.performance.now()),
          ws = Math.floor(Ks + (rs || 0)),
          Ls = [fs(fs({}, xs ? JSON.parse(JSON.stringify(xs.toJSON())) : {
            name: qs
          }), {}, {
            startTime: wf(rs) ? void 0 : Math.round(rs),
            endTime: wf(Es) ? void 0 : Math.round(Es),
            timeOrigin: Ks,
            timestamp: ws,
            method: Bs,
            initiatorType: Ns || (xs ? xs.initiatorType : void 0),
            status: Gs,
            requestHeaders: Ys.requestHeaders,
            requestBody: Ys.requestBody,
            responseHeaders: Ys.responseHeaders,
            responseBody: Ys.responseBody,
            isInitial: Xs
          })];
        if ((ss => !Vf(ss) && ("navigation" === ss.entryType || "resource" === ss.entryType))(xs))
          for (const fs of xs.serverTiming || []) Ls.push({
            timeOrigin: Ks,
            timestamp: ws,
            startTime: Math.round(xs.startTime),
            name: fs.name,
            duration: fs.duration,
            entryType: "serverTiming"
          });
        return Ls
      }
      const WJ = ["video/", "audio/"];

      function cJ(ss) {
        return Kf(ss) && Nf(ss.getReader) && Nf(ss.tee)
      }
      const HJ = "[SessionReplay] Timeout while trying to read body",
        vJ = "[SessionReplay] Failed to read body";

      function UJ(ss) {
        return `${vJ}: ${ss}`
      }

      function TJ(ss) {
        return `[SessionReplay] Body too large to record (> ${ss} bytes)`
      }

      function yJ(ss, ds) {
        if (!ds.streamNetworkBody) return function(ss) {
          return new Promise((ds => {
            const xs = setTimeout((() => ds(HJ)), 500);
            try {
              ss.clone().text().then((ss => ds(ss)), (ss => ds(UJ(ss)))).finally((() => clearTimeout(xs)))
            } catch (ss) {
              clearTimeout(xs), ds(vJ)
            }
          }))
        }(ss);
        const xs = fJ(ds);
        return function(ss, ds) {
          try {
            var xs, fs;
            const Bs = null === (xs = ss.headers) || void 0 === xs || null === (fs = xs.get) || void 0 === fs ? void 0 : fs.call(xs, "content-length");
            if (!Bs) return !1;
            const Gs = parseInt(Bs, 10);
            return Number.isFinite(Gs) && Gs > ds
          } catch (ss) {
            return !1
          }
        }(ss, xs) ? Promise.resolve(TJ(xs)) : function(ss, ds) {
          return new Promise((xs => {
            let fs, Bs = !1;

            function Gs() {
              try {
                null == fs || fs.cancel().catch((() => {}))
              } catch (ss) {}
            }

            function Ys(ss) {
              Bs || (Bs = !0, clearTimeout(Xs), Gs(), xs(ss))
            }
            const Xs = setTimeout((() => Ys(HJ)), 500);
            let rs;
            try {
              rs = ss.clone()
            } catch (ss) {
              return void Ys(vJ)
            }
            const Es = rs.body;
            if (!cJ(Es) || "undefined" == typeof TextDecoder) {
              try {
                rs.text().then((ss => Ys(ss)), (ss => Ys(UJ(ss))))
              } catch (ss) {
                Ys(vJ)
              }
              return
            }
            try {
              fs = Es.getReader()
            } catch (ss) {
              return void Ys(vJ)
            }
            const qs = [];
            let Ns = 0;
            ! function ss() {
              fs.read().then((xs => {
                let {
                  done: fs,
                  value: Xs
                } = xs;
                if (Bs) Gs();
                else if (fs) Ys((new TextDecoder).decode(function(ss, ds) {
                  const xs = new Uint8Array(ds);
                  let fs = 0;
                  for (const Bs of ss) xs.set(Bs, fs), fs += Bs.byteLength;
                  return xs
                }(qs, Ns)));
                else {
                  if (Xs) {
                    if (Ns + Xs.byteLength > ds) return void Ys(TJ(ds));
                    Ns += Xs.byteLength, qs.push(Xs)
                  }
                  ss()
                }
              }), (ss => Ys(UJ(ss))))
            }()
          }))
        }(ss, xs)
      }

      function ZJ(ss) {
        return CJ.apply(this, arguments)
      }

      function CJ() {
        return (CJ = Gs((function*(ss) {
          let {
            r: ds,
            options: xs,
            url: fs
          } = ss;
          const {
            hostname: Bs,
            isHostDenied: Gs
          } = kf(fs, xs);
          return Gs ? Promise.resolve(Bs + " is in deny list") : yJ(ds, xs)
        }))).apply(this, arguments)
      }

      function AJ(ss) {
        return zJ.apply(this, arguments)
      }

      function zJ() {
        return (zJ = Gs((function*(ss) {
          let {
            r: ds,
            options: xs,
            url: fs
          } = ss;
          const Bs = function(ss) {
            let {
              r: ds,
              options: xs,
              url: fs
            } = ss;
            var Bs;
            if ("chunked" === ds.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const Gs = null === (Bs = ds.headers.get("Content-Type")) || void 0 === Bs ? void 0 : Bs.toLowerCase(),
              Ys = WJ.some((ss => null == Gs ? void 0 : Gs.startsWith(ss)));
            if (Gs && Ys) return `Content-Type ${Gs} is not supported`;
            const {
              hostname: Xs,
              isHostDenied: rs
            } = kf(fs, xs);
            return rs ? Xs + " is in deny list" : null
          }({
            r: ds,
            options: xs,
            url: fs
          });
          return Vf(Bs) ? yJ(ds, xs) : Promise.resolve(Bs)
        }))).apply(this, arguments)
      }
      let aJ = null;

      function lJ(ss, ds, xs) {
        if (!("performance" in ds)) return () => {};
        if (aJ) return KJ.warn("Network observer already initialised, doing nothing"), () => {};
        const Bs = xs ? Object.assign({}, JJ, xs) : JJ;
        let Ys = !0,
          Xs = !1;
        const rs = ds => {
            if (!Ys) return;
            const xs = [];
            let Gs = !1;
            ds.requests.forEach((ss => {
              const ds = "serverTiming" === ss.entryType;
              if (ds && Gs) return;
              let fs;
              try {
                fs = Bs.maskRequestFn(ss)
              } catch (ss) {
                return Xs || (Xs = !0, KJ.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(ds || (Gs = !0))
              }
              ds || (Gs = !fs || (ss => !!ss && NJ.has(ss))(fs)), fs && xs.push(fs)
            })), xs.length > 0 && ss(fs(fs({}, ds), {}, {
              requests: xs
            }))
          },
          Es = function(ss, ds, xs) {
            try {
              ss({
                requests: iJ(ds, xs).flatMap((ss => bJ(ds, {
                  entry: ss,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (ss) {
              KJ.error("Failed to capture initial performance entries for network capture", ss)
            }
            const fs = ds.PerformanceObserver,
              Bs = null == fs ? void 0 : fs.supportedEntryTypes;
            if (!fs || !qf(Bs)) return;
            const Gs = Bs.filter((ss => xs.performanceEntryTypeToObserve.includes(ss)));
            if (!Gs.length) return;
            const Ys = new fs((fs => {
              ss({
                requests: fs.getEntries().filter((ss => wJ(ss) || LJ(ss) && xs.initiatorTypes.includes(ss.initiatorType) && (ss => !xs.recordBody && !xs.recordHeaders || "xmlhttprequest" !== ss.initiatorType && "fetch" !== ss.initiatorType)(ss))).flatMap((ss => bJ(ds, {
                  entry: ss,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return Ys.observe({
              entryTypes: Gs
            }), () => {
              Ys.disconnect()
            }
          }(rs, ds, Bs),
          qs = Bs.recordHeaders || Bs.recordBody;
        if (!Es && !qs) return Ys = !1, VJ;
        let Ns = () => {},
          Ks = () => {};
        return qs && (Ns = function(ss, ds, xs) {
          if (!xs.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const fs = OJ("request", xs.recordHeaders),
            Bs = OJ("response", xs.recordHeaders),
            Gs = Qf(ds.XMLHttpRequest.prototype, "open", (Gs => function(Ys, Xs) {
              let rs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                Es = arguments.length > 3 ? arguments[3] : void 0,
                qs = arguments.length > 4 ? arguments[4] : void 0;
              const Ns = this;
              try {
                const Gs = new Request(Xs),
                  rs = {};
                let Es, qs;
                const Ks = {},
                  ws = Ns.setRequestHeader.bind(Ns);
                Ns.setRequestHeader = (ss, ds) => (Ks[ss] = ds, ws(ss, ds)), fs && (rs.requestHeaders = Ks);
                const Ls = Ns.send.bind(Ns);
                Ns.send = ss => (gJ({
                  type: "request",
                  headers: Ks,
                  url: Xs,
                  recordBody: xs.recordBody
                }) && (rs.requestBody = SJ({
                  body: ss,
                  options: xs,
                  url: Xs
                })), Es = ds.performance.now(), Ls(ss));
                const Vs = () => {
                    Ns.removeEventListener("readystatechange", Fs), Ns.removeEventListener("error", Vs), Ns.removeEventListener("abort", Vs), Ns.removeEventListener("timeout", Vs)
                  },
                  Fs = () => {
                    if (Ns.readyState !== Ns.DONE) return;
                    Vs(), qs = ds.performance.now();
                    const fs = {};
                    Ns.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((ss => {
                      const ds = ss.split(": "),
                        xs = ds.shift(),
                        Bs = ds.join(": ");
                      xs && (fs[xs] = Bs)
                    })), Bs && (rs.responseHeaders = fs), gJ({
                      type: "response",
                      headers: fs,
                      url: Xs,
                      recordBody: xs.recordBody
                    }) && (rs.responseBody = SJ({
                      body: Ns.response,
                      options: xs,
                      url: Xs
                    })), eJ(ds, "xmlhttprequest", Gs.url, Es, qs).then((xs => {
                      ss({
                        requests: bJ(ds, {
                          entry: xs,
                          method: Ys,
                          status: null == Ns ? void 0 : Ns.status,
                          networkRequest: rs,
                          start: Es,
                          end: qs,
                          url: Xs.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                Ns.addEventListener("readystatechange", Fs), Ns.addEventListener("error", Vs), Ns.addEventListener("abort", Vs), Ns.addEventListener("timeout", Vs)
              } catch (ss) {
                KJ.error("Failed to instrument XHR for network capture", ss)
              }
              Gs.call(Ns, Ys, Xs.toString(), rs, Es, qs)
            }));
          return () => {
            Gs()
          }
        }(rs, ds, Bs), Ks = !0 === Bs.captureFetchSynchronously ? function(ss, ds, xs) {
          if (!xs.initiatorTypes.includes("fetch")) return () => {};
          const fs = OJ("request", xs.recordHeaders),
            Bs = OJ("response", xs.recordHeaders),
            Ys = Qf(ds, "fetch", (Ys => function(Xs, rs) {
              let Es;
              try {
                Es = new Request(Xs, rs)
              } catch (ss) {
                KJ.error("Failed to instrument fetch for network capture", ss);
                try {
                  return Promise.resolve(Ys(Xs, rs))
                } catch (ss) {
                  return new Promise(((xs, fs) => fs(ss)))
                }
              }
              const qs = {};
              let Ns, Ks;
              const ws = Gs((function*() {
                  try {
                    const ss = {};
                    Es.headers.forEach(((ds, xs) => {
                      ss[xs] = ds
                    })), fs && (qs.requestHeaders = ss), !cJ(null == rs ? void 0 : rs.body) && gJ({
                      type: "request",
                      headers: ss,
                      url: Xs,
                      recordBody: xs.recordBody
                    }) && (qs.requestBody = yield ZJ({
                      r: Es,
                      options: xs,
                      url: Xs
                    }))
                  } catch (ss) {
                    KJ.error("Failed to record fetch request for network capture", ss)
                  }
                }))(),
                Ls = (Vs = Gs((function*(ss) {
                  try {
                    const ds = {};
                    ss.headers.forEach(((ss, xs) => {
                      ds[xs] = ss
                    })), Bs && (qs.responseHeaders = ds), gJ({
                      type: "response",
                      headers: ds,
                      url: Xs,
                      recordBody: xs.recordBody
                    }) && (qs.responseBody = yield AJ({
                      r: ss,
                      options: xs,
                      url: Xs
                    }))
                  } catch (ss) {
                    KJ.error("Failed to record fetch response for network capture", ss)
                  }
                })), function(ss) {
                  return Vs.apply(this, arguments)
                });
              var Vs;
              try {
                Ns = ds.performance.now()
              } catch (ss) {}
              let Fs;
              try {
                Fs = pJ(Xs) ? Ys(Es) : Ys(Xs, rs)
              } catch (ss) {
                Fs = new Promise(((xs, fs) => fs(ss)))
              }
              const is = Promise.resolve(Fs).then((ss => {
                try {
                  Ks = ds.performance.now()
                } catch (ss) {}
                return {
                  status: "fulfilled",
                  response: ss
                }
              }), (ss => ({
                status: "rejected",
                error: ss
              })));
              return Gs((function*() {
                let xs;
                try {
                  yield ws;
                  const ss = yield is;
                  if ("rejected" === ss.status) throw ss.error;
                  return xs = ss.response, yield Ls(xs), xs
                } finally {
                  (fs = xs, eJ(ds, "fetch", Es.url, Ns, Ks).then((xs => {
                    ss({
                      requests: bJ(ds, {
                        entry: xs,
                        method: Es.method,
                        status: null == fs ? void 0 : fs.status,
                        networkRequest: qs,
                        start: Ns,
                        end: Ks,
                        url: Es.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var fs
              }))()
            }));
          return () => {
            Ys()
          }
        }(rs, ds, Bs) : function(ss, ds, xs) {
          if (!xs.initiatorTypes.includes("fetch")) return () => {};
          const fs = OJ("request", xs.recordHeaders),
            Bs = OJ("response", xs.recordHeaders),
            Ys = Qf(ds, "fetch", (Ys => function() {
              var Xs = Gs((function*(Gs, Xs) {
                let rs, Es;
                try {
                  rs = new Request(Gs, Xs)
                } catch (ss) {
                  return KJ.error("Failed to instrument fetch for network capture", ss), Ys(Gs, Xs)
                }
                const qs = {};
                let Ns, Ks;
                try {
                  try {
                    const ss = {};
                    rs.headers.forEach(((ds, xs) => {
                      ss[xs] = ds
                    })), fs && (qs.requestHeaders = ss), !cJ(null == Xs ? void 0 : Xs.body) && gJ({
                      type: "request",
                      headers: ss,
                      url: Gs,
                      recordBody: xs.recordBody
                    }) && (qs.requestBody = yield ZJ({
                      r: rs,
                      options: xs,
                      url: Gs
                    }))
                  } catch (ss) {
                    KJ.error("Failed to record fetch request for network capture", ss)
                  }
                  Ns = ds.performance.now(), Es = pJ(Gs) ? yield Ys(rs): yield Ys(Gs, Xs), Ks = ds.performance.now();
                  try {
                    const ss = {};
                    Es.headers.forEach(((ds, xs) => {
                      ss[xs] = ds
                    })), Bs && (qs.responseHeaders = ss), gJ({
                      type: "response",
                      headers: ss,
                      url: Gs,
                      recordBody: xs.recordBody
                    }) && (qs.responseBody = yield AJ({
                      r: Es,
                      options: xs,
                      url: Gs
                    }))
                  } catch (ss) {
                    KJ.error("Failed to record fetch response for network capture", ss)
                  }
                  return Es
                } finally {
                  eJ(ds, "fetch", rs.url, Ns, Ks).then((xs => {
                    ss({
                      requests: bJ(ds, {
                        entry: xs,
                        method: rs.method,
                        status: null == Es ? void 0 : Es.status,
                        networkRequest: qs,
                        start: Ns,
                        end: Ks,
                        url: rs.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(ss, ds) {
                return Xs.apply(this, arguments)
              }
            }()));
          return () => {
            Ys()
          }
        }(rs, ds, Bs)), aJ = () => {
          Ys = !1, null == Es || Es(), Ns(), Ks(), aJ = null
        }, aJ
      }
      const oJ = "$replay_override_sampling",
        mJ = "$replay_override_linked_flag",
        IJ = "$replay_override_url_trigger",
        QJ = "$replay_override_event_trigger",
        kJ = "$session_is_sampled",
        PJ = "$session_recording_url_trigger_activated_session",
        nJ = "$session_recording_event_trigger_activated_session",
        MJ = "$posthog_sr_group_event_trigger_",
        tJ = "$posthog_sr_group_url_trigger_",
        hJ = "$sess_rec_flush_size",
        DJ = "$sdk_debug_replay_event_trigger_status",
        sB = "$sdk_debug_replay_linked_flag_trigger_status",
        jB = "$sdk_debug_replay_matched_recording_trigger_groups",
        dB = "$sdk_debug_replay_pending_trigger_conditions",
        xB = "$sdk_debug_replay_remote_trigger_matching_config",
        fB = "$sdk_debug_replay_trigger_groups_count",
        JB = "$sdk_debug_replay_url_trigger_status",
        BB = "$sdk_debug_rrweb_attached",
        GB = "$sdk_debug_rrweb_start_attempted",
        YB = "$session_recording_start_reason",
        XB = "disabled",
        rB = "sampled",
        EB = "active",
        qB = "buffering",
        NB = "paused",
        KB = "rrweb_error",
        wB = "trigger_activated",
        LB = "trigger_pending",
        VB = "trigger_disabled";

      function FB(ss, ds, xs, fs, Bs, Gs) {
        return 0 === ds ? VB : (null == ss ? void 0 : ss.get_property(xs ? fs + xs : Bs)) === Gs ? wB : LB
      }

      function iB(ss, ds, xs) {
        return ds.some((ds => {
          var fs;
          return "regex" === ds.matching && (null !== (fs = null == xs ? void 0 : xs.get(ds.url)) && void 0 !== fs ? fs : new RegExp(ds.url)).test(ss)
        }))
      }

      function OB(ss) {
        return ss.includes("trigger_activated") ? wB : ss.includes("trigger_pending") ? LB : VB
      }

      function pB(ss) {
        const ds = new Set(ss);
        switch (ds.delete(VB), ds.size) {
          case 0:
            return VB;
          case 1:
            return Array.from(ds)[0];
          default:
            return LB
        }
      }
      var uB = class {
          constructor(ss) {
            this.q = ss
          }
          triggerStatus(ss) {
            return OB(this.q.map((ds => ds.triggerStatus(ss))))
          }
          triggerStatusNoSideEffects(ss) {
            return OB(this.q.map((ds => ds.triggerStatusNoSideEffects(ss))))
          }
          stop() {
            this.q.forEach((ss => ss.stop()))
          }
        },
        gB = class {
          constructor(ss) {
            this.q = ss
          }
          triggerStatus(ss) {
            return pB(this.q.map((ds => ds.triggerStatus(ss))))
          }
          triggerStatusNoSideEffects(ss) {
            return pB(this.q.map((ds => ds.triggerStatusNoSideEffects(ss))))
          }
          stop() {
            this.q.forEach((ss => ss.stop()))
          }
        },
        eB = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return wB
          }
          stop() {}
        };
      const RB = ss => "sessionRecording" in ss;
      var SB = class {
          constructor(ss, ds) {
            this._instance = ss, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = ds
          }
          onConfig(ss) {
            var ds, xs;
            this.j = (RB(ss) ? Kf(ss.sessionRecording) ? null === (ds = ss.sessionRecording) || void 0 === ds ? void 0 : ds.urlTriggers : [] : null == ss ? void 0 : ss.urlTriggers) || [], this.B = (RB(ss) ? Kf(ss.sessionRecording) ? null === (xs = ss.sessionRecording) || void 0 === xs ? void 0 : xs.urlBlocklist : [] : null == ss ? void 0 : ss.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const ss of this.j)
              if ("regex" === ss.matching && !this.H.has(ss.url)) try {
                this.H.set(ss.url, new RegExp(ss.url))
              } catch (ds) {
                Cf.error("Invalid URL trigger regex pattern:", ss.url, ds)
              }
            for (const ss of this.B)
              if ("regex" === ss.matching && !this.U.has(ss.url)) try {
                this.U.set(ss.url, new RegExp(ss.url))
              } catch (ds) {
                Cf.error("Invalid URL blocklist regex pattern:", ss.url, ds)
              }
          }
          onRemoteConfig(ss) {
            this.onConfig(ss)
          }
          Z(ss) {
            return FB(this._instance, this.j.length, this.V, tJ, PJ, ss)
          }
          triggerStatus(ss) {
            const ds = this.triggerStatusNoSideEffects(ss);
            return this._instance.register_for_session({
              [JB]: ds
            }), ds
          }
          triggerStatusNoSideEffects(ss) {
            return this.Z(ss)
          }
          isCurrentUrlBlocked() {
            const ss = Pf(this._instance);
            if (!ss) return !1;
            try {
              return iB(ss, this.B, this.U)
            } catch (ss) {
              return !0
            }
          }
          checkUrlBlocklist(ss, ds) {
            const xs = Pf(this._instance);
            if (!xs) return;
            if (xs === this.W) return;
            this.W = xs;
            const fs = this.urlBlocked,
              Bs = iB(xs, this.B, this.U);
            fs && Bs || (Bs && !fs ? ss() : !Bs && fs && ds())
          }
          checkUrlTriggerConditions(ss, ds, xs, fs) {
            const Bs = Pf(this._instance);
            if (!Bs) return;
            if (Bs === this.W) return;
            this.W = Bs;
            const Gs = this.urlBlocked,
              Ys = iB(Bs, this.B, this.U);
            Ys && !Gs ? ss() : !Ys && Gs && ds();
            const Xs = this.Z(fs) === wB,
              rs = iB(Bs, this.j, this.H);
            !Xs && rs && xs("url", Bs)
          }
          stop() {
            this.W = ""
          }
        },
        bB = class {
          constructor(ss) {
            this._instance = ss, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const ss = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [sB]: ss
            }), ss
          }
          triggerStatusNoSideEffects() {
            let ss = LB;
            return Ff(this.linkedFlag) && (ss = VB), this.linkedFlagSeen && (ss = wB), ss
          }
          onConfig(ss, ds) {
            var xs;
            if (this.linkedFlag = (RB(ss) ? Kf(ss.sessionRecording) ? null === (xs = ss.sessionRecording) || void 0 === xs ? void 0 : xs.linkedFlag : null : null == ss ? void 0 : ss.linkedFlag) || null, !Ff(this.linkedFlag) && !this.linkedFlagSeen) {
              const ss = Lf(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                xs = Lf(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((fs, Bs) => {
                let Gs = !1;
                if (Kf(Bs) && ss in Bs) {
                  const ds = Bs[ss];
                  Gs = pf(ds) ? !0 === ds : xs ? ds === xs : !!ds
                }
                const Ys = Gs && !this.linkedFlagSeen;
                this.linkedFlagSeen = Gs, Ys && ds(ss, xs)
              }))
            }
          }
          onRemoteConfig(ss, ds) {
            this.onConfig(ss, ds)
          }
          stop() {
            this.J()
          }
        },
        WB = class {
          constructor(ss, ds) {
            this._instance = ss, this.K = [], this.V = ds
          }
          onConfig(ss) {
            var ds;
            this.K = (RB(ss) ? Kf(ss.sessionRecording) ? null === (ds = ss.sessionRecording) || void 0 === ds ? void 0 : ds.eventTriggers : [] : null == ss ? void 0 : ss.eventTriggers) || []
          }
          onRemoteConfig(ss) {
            this.onConfig(ss)
          }
          X(ss) {
            return FB(this._instance, this.K.length, this.V, MJ, nJ, ss)
          }
          triggerStatus(ss) {
            const ds = this.triggerStatusNoSideEffects(ss);
            return this._instance.register_for_session({
              [DJ]: ds
            }), ds
          }
          triggerStatusNoSideEffects(ss) {
            return this.X(ss)
          }
          checkEventTriggerConditions(ss, ds, xs) {
            if (0 === this.K.length) return;
            const fs = this.X(xs) === wB,
              Bs = this.K.includes(ss);
            !fs && Bs && ds("event", ss)
          }
          stop() {}
        },
        cB = class {
          constructor(ss, ds, xs) {
            if (this._instance = ss, this.group = ds, this.Y = new SB(ss, ds.id), this.tt = new WB(ss, ds.id), this.et = new bB(ss), ds.conditions.events && ds.conditions.events.length > 0 || ds.conditions.urls && ds.conditions.urls.length > 0 || ds.conditions.flag) {
              const ss = (ds.conditions.events || []).map((ss => ss.name)),
                fs = {
                  urlTriggers: ds.conditions.urls || [],
                  eventTriggers: ss,
                  linkedFlag: ds.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(fs), this.tt.onConfig(fs), this.et.onConfig(fs, xs);
              const Bs = [this.tt, this.Y, this.et];
              this.nt = "any" === ds.conditions.matchType ? new uB(Bs) : new gB(Bs)
            } else this.nt = new eB
          }
          triggerStatus(ss) {
            return this.nt.triggerStatus(ss)
          }
          triggerStatusNoSideEffects(ss) {
            return this.nt.triggerStatusNoSideEffects(ss)
          }
          getPendingTriggerConditions(ss) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(ss) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(ss)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(ss)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((ss => {
              let {
                status: ds
              } = ss;
              return ds === LB
            })).map((ss => {
              let {
                label: ds
              } = ss;
              return ds
            }))
          }
          checkEventTriggerConditions(ss, ds, xs) {
            this.tt.checkEventTriggerConditions(ss, ds, xs)
          }
          checkUrlTriggerConditions(ss, ds, xs, fs) {
            this.Y.checkUrlTriggerConditions(ss, ds, xs, fs)
          }
          activateTrigger(ss, ds) {
            var xs;
            const fs = "url" === ss ? tJ + this.group.id : MJ + this.group.id;
            null === (xs = this._instance.persistence) || void 0 === xs || xs.register({
              [fs]: ds
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function HB(ss) {
        if (ss.rrwebError) return KB;
        if (!ss.receivedFlags) return qB;
        if (!ss.isRecordingEnabled) return XB;
        if (ss.urlTriggerMatching.urlBlocked) return NB;
        const ds = !0 === ss.isSampled,
          xs = new uB([ss.eventTriggerMatching, ss.urlTriggerMatching, ss.linkedFlagMatching]).triggerStatus(ss.sessionId);
        return ds ? rB : "trigger_activated" === xs ? EB : "trigger_pending" === xs ? qB : !1 === ss.isSampled ? XB : EB
      }

      function vB(ss) {
        if (ss.rrwebError) return KB;
        if (!ss.receivedFlags) return qB;
        if (!ss.isRecordingEnabled) return XB;
        if (ss.urlTriggerMatching.urlBlocked) return NB;
        const ds = new gB([ss.eventTriggerMatching, ss.urlTriggerMatching, ss.linkedFlagMatching]).triggerStatus(ss.sessionId),
          xs = ds !== VB,
          fs = pf(ss.isSampled);
        return xs && "trigger_pending" === ds ? qB : xs && "trigger_disabled" === ds || fs && !ss.isSampled ? XB : !0 === ss.isSampled ? rB : EB
      }

      function UB() {
        const ss = [];
        return function(ds, xs) {
          if (Kf(xs) || qf(xs)) {
            for (; ss.length > 0 && ss[ss.length - 1] !== this;) ss.pop();
            return ss.includes(xs) ? "[Circular]" : (ss.push(xs), xs)
          }
          return xs
        }
      }

      function TB(ss) {
        try {
          const ds = JSON.stringify(ss, UB());
          return ds ? new Blob([ds]).size : 0
        } catch (ss) {
          return -1
        }
      }

      function yB(ss) {
        if (Vf(ss)) return 4;
        if (wf(ss)) return 0;
        switch (typeof ss) {
          case "string":
            return ss.length + 2;
          case "number":
            return String(ss).length;
          case "boolean":
            return ss ? 4 : 5;
          case "object": {
            if (qf(ss)) {
              let ds = 2;
              for (let xs = 0; ss.length > xs; xs++) {
                xs > 0 && (ds += 1);
                const fs = ss[xs];
                ds += wf(fs) || Vf(fs) ? 4 : yB(fs)
              }
              return ds
            }
            const ds = ss;
            let xs = 2,
              fs = !0;
            for (const ss in ds) {
              if (!{}.hasOwnProperty.call(ds, ss)) continue;
              const Bs = ds[ss];
              wf(Bs) || (fs || (xs += 1), fs = !1, xs += ss.length + 3 + yB(Bs))
            }
            return xs
          }
          default:
            return 0
        }
      }

      function ZB(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (ss.size >= ds && ss.data.length > 1) {
          const ds = Math.floor(ss.data.length / 2),
            xs = ss.sizes.slice(0, ds),
            fs = ss.sizes.slice(ds);
          return [ZB({
            size: xs.reduce(((ss, ds) => ss + ds), 0),
            data: ss.data.slice(0, ds),
            sizes: xs,
            sessionId: ss.sessionId,
            windowId: ss.windowId
          }), ZB({
            size: fs.reduce(((ss, ds) => ss + ds), 0),
            data: ss.data.slice(ds),
            sizes: fs,
            sessionId: ss.sessionId,
            windowId: ss.windowId
          })].flatMap((ss => ss))
        }
        return [ss]
      }
      var CB = Uint8Array,
        AB = Uint16Array,
        zB = Uint32Array,
        aB = new CB([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        lB = new CB([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        oB = new CB([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        mB = function(ss, ds) {
          for (var xs = new AB(31), fs = 0; 31 > fs; ++fs) xs[fs] = ds += 1 << ss[fs - 1];
          var Bs = new zB(xs[30]);
          for (fs = 1; 30 > fs; ++fs)
            for (var Gs = xs[fs]; xs[fs + 1] > Gs; ++Gs) Bs[Gs] = Gs - xs[fs] << 5 | fs;
          return [xs, Bs]
        },
        IB = mB(aB, 2),
        QB = IB[1];
      IB[0][28] = 258, QB[258] = 28;
      for (var kB = mB(lB, 0)[1], PB = new AB(32768), nB = 0; 32768 > nB; ++nB) {
        var MB = (43690 & nB) >>> 1 | (21845 & nB) << 1;
        PB[nB] = ((65280 & (MB = (61680 & (MB = (52428 & MB) >>> 2 | (13107 & MB) << 2)) >>> 4 | (3855 & MB) << 4)) >>> 8 | (255 & MB) << 8) >>> 1
      }
      var tB = function(ss, ds, xs) {
          for (var fs = ss.length, Bs = 0, Gs = new AB(ds); fs > Bs; ++Bs) ++Gs[ss[Bs] - 1];
          var Ys, Xs = new AB(ds);
          for (Bs = 0; ds > Bs; ++Bs) Xs[Bs] = Xs[Bs - 1] + Gs[Bs - 1] << 1;
          if (xs) {
            Ys = new AB(1 << ds);
            var rs = 15 - ds;
            for (Bs = 0; fs > Bs; ++Bs)
              if (ss[Bs])
                for (var Es = Bs << 4 | ss[Bs], qs = ds - ss[Bs], Ns = Xs[ss[Bs] - 1]++ << qs, Ks = Ns | (1 << qs) - 1; Ks >= Ns; ++Ns) Ys[PB[Ns] >>> rs] = Es
          } else
            for (Ys = new AB(fs), Bs = 0; fs > Bs; ++Bs) Ys[Bs] = PB[Xs[ss[Bs] - 1]++] >>> 15 - ss[Bs];
          return Ys
        },
        hB = new CB(288);
      for (nB = 0; 144 > nB; ++nB) hB[nB] = 8;
      for (nB = 144; 256 > nB; ++nB) hB[nB] = 9;
      for (nB = 256; 280 > nB; ++nB) hB[nB] = 7;
      for (nB = 280; 288 > nB; ++nB) hB[nB] = 8;
      var DB = new CB(32);
      for (nB = 0; 32 > nB; ++nB) DB[nB] = 5;
      var sG = tB(hB, 9, 0),
        jG = tB(DB, 5, 0),
        dG = function(ss) {
          return (ss / 8 | 0) + (7 & ss && 1)
        },
        xG = function(ss, ds, xs) {
          (null == ds || 0 > ds) && (ds = 0), (null == xs || xs > ss.length) && (xs = ss.length);
          var fs = new(ss instanceof AB ? AB : ss instanceof zB ? zB : CB)(xs - ds);
          return fs.set(ss.subarray(ds, xs)), fs
        },
        fG = function(ss, ds, xs) {
          var fs = ds / 8 | 0;
          ss[fs] |= xs <<= 7 & ds, ss[fs + 1] |= xs >>> 8
        },
        JG = function(ss, ds, xs) {
          var fs = ds / 8 | 0;
          ss[fs] |= xs <<= 7 & ds, ss[fs + 1] |= xs >>> 8, ss[fs + 2] |= xs >>> 16
        },
        BG = function(ss, ds) {
          for (var xs = [], fs = 0; ss.length > fs; ++fs) ss[fs] && xs.push({
            s: fs,
            f: ss[fs]
          });
          var Bs = xs.length,
            Gs = xs.slice();
          if (!Bs) return [new CB(0), 0];
          if (1 == Bs) {
            var Ys = new CB(xs[0].s + 1);
            return Ys[xs[0].s] = 1, [Ys, 1]
          }
          xs.sort((function(ss, ds) {
            return ss.f - ds.f
          })), xs.push({
            s: -1,
            f: 25001
          });
          var Xs = xs[0],
            rs = xs[1],
            Es = 0,
            qs = 1,
            Ns = 2;
          for (xs[0] = {
              s: -1,
              f: Xs.f + rs.f,
              l: Xs,
              r: rs
            }; qs != Bs - 1;) Xs = xs[xs[Ns].f > xs[Es].f ? Es++ : Ns++], rs = xs[Es != qs && xs[Ns].f > xs[Es].f ? Es++ : Ns++], xs[qs++] = {
            s: -1,
            f: Xs.f + rs.f,
            l: Xs,
            r: rs
          };
          var Ks = Gs[0].s;
          for (fs = 1; Bs > fs; ++fs) Gs[fs].s > Ks && (Ks = Gs[fs].s);
          var ws = new AB(Ks + 1),
            Ls = GG(xs[qs - 1], ws, 0);
          if (Ls > ds) {
            fs = 0;
            var Vs = 0,
              Fs = Ls - ds,
              is = 1 << Fs;
            for (Gs.sort((function(ss, ds) {
                return ws[ds.s] - ws[ss.s] || ss.f - ds.f
              })); Bs > fs; ++fs) {
              var Os = Gs[fs].s;
              if (ds >= ws[Os]) break;
              Vs += is - (1 << Ls - ws[Os]), ws[Os] = ds
            }
            for (Vs >>>= Fs; Vs > 0;) {
              var ps = Gs[fs].s;
              ds > ws[ps] ? Vs -= 1 << ds - ws[ps]++ - 1 : ++fs
            }
            for (; fs >= 0 && Vs; --fs) {
              var us = Gs[fs].s;
              ws[us] == ds && (--ws[us], ++Vs)
            }
            Ls = ds
          }
          return [new CB(ws), Ls]
        },
        GG = function(ss, ds, xs) {
          return -1 == ss.s ? Math.max(GG(ss.l, ds, xs + 1), GG(ss.r, ds, xs + 1)) : ds[ss.s] = xs
        },
        YG = function(ss) {
          for (var ds = ss.length; ds && !ss[--ds];);
          for (var xs = new AB(++ds), fs = 0, Bs = ss[0], Gs = 1, Ys = function(ss) {
              xs[fs++] = ss
            }, Xs = 1; ds >= Xs; ++Xs)
            if (ss[Xs] == Bs && Xs != ds) ++Gs;
            else {
              if (!Bs && Gs > 2) {
                for (; Gs > 138; Gs -= 138) Ys(32754);
                Gs > 2 && (Ys(Gs > 10 ? Gs - 11 << 5 | 28690 : Gs - 3 << 5 | 12305), Gs = 0)
              } else if (Gs > 3) {
                for (Ys(Bs), --Gs; Gs > 6; Gs -= 6) Ys(8304);
                Gs > 2 && (Ys(Gs - 3 << 5 | 8208), Gs = 0)
              }
              for (; Gs--;) Ys(Bs);
              Gs = 1, Bs = ss[Xs]
            } return [xs.subarray(0, fs), ds]
        },
        XG = function(ss, ds) {
          for (var xs = 0, fs = 0; ds.length > fs; ++fs) xs += ss[fs] * ds[fs];
          return xs
        },
        rG = function(ss, ds, xs) {
          var fs = xs.length,
            Bs = dG(ds + 2);
          ss[Bs] = 255 & fs, ss[Bs + 1] = fs >>> 8, ss[Bs + 2] = 255 ^ ss[Bs], ss[Bs + 3] = 255 ^ ss[Bs + 1];
          for (var Gs = 0; fs > Gs; ++Gs) ss[Bs + Gs + 4] = xs[Gs];
          return 8 * (Bs + 4 + fs)
        },
        EG = function(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs) {
          fG(ds, qs++, xs), ++Bs[256];
          for (var Ns = BG(Bs, 15), Ks = Ns[0], ws = Ns[1], Ls = BG(Gs, 15), Vs = Ls[0], Fs = Ls[1], is = YG(Ks), Os = is[0], ps = is[1], us = YG(Vs), gs = us[0], es = us[1], Rs = new AB(19), Ss = 0; Os.length > Ss; ++Ss) Rs[31 & Os[Ss]]++;
          for (Ss = 0; gs.length > Ss; ++Ss) Rs[31 & gs[Ss]]++;
          for (var bs = BG(Rs, 7), Ws = bs[0], cs = bs[1], Hs = 19; Hs > 4 && !Ws[oB[Hs - 1]]; --Hs);
          var vs, Us, Ts, ys, Zs = Es + 5 << 3,
            Cs = XG(Bs, hB) + XG(Gs, DB) + Ys,
            As = XG(Bs, Ks) + XG(Gs, Vs) + Ys + 14 + 3 * Hs + XG(Rs, Ws) + (2 * Rs[16] + 3 * Rs[17] + 7 * Rs[18]);
          if (Cs >= Zs && As >= Zs) return rG(ds, qs, ss.subarray(rs, rs + Es));
          if (fG(ds, qs, 1 + (Cs > As)), qs += 2, Cs > As) {
            vs = tB(Ks, ws, 0), Us = Ks, Ts = tB(Vs, Fs, 0), ys = Vs;
            var zs = tB(Ws, cs, 0);
            for (fG(ds, qs, ps - 257), fG(ds, qs + 5, es - 1), fG(ds, qs + 10, Hs - 4), qs += 14, Ss = 0; Hs > Ss; ++Ss) fG(ds, qs + 3 * Ss, Ws[oB[Ss]]);
            qs += 3 * Hs;
            for (var as = [Os, gs], ls = 0; 2 > ls; ++ls) {
              var os = as[ls];
              for (Ss = 0; os.length > Ss; ++Ss) fG(ds, qs, zs[ms = 31 & os[Ss]]), qs += Ws[ms], ms > 15 && (fG(ds, qs, os[Ss] >>> 5 & 127), qs += os[Ss] >>> 12)
            }
          } else vs = sG, Us = hB, Ts = jG, ys = DB;
          for (Ss = 0; Xs > Ss; ++Ss)
            if (fs[Ss] > 255) {
              var ms;
              JG(ds, qs, vs[257 + (ms = fs[Ss] >>> 18 & 31)]), qs += Us[ms + 257], ms > 7 && (fG(ds, qs, fs[Ss] >>> 23 & 31), qs += aB[ms]);
              var Is = 31 & fs[Ss];
              JG(ds, qs, Ts[Is]), qs += ys[Is], Is > 3 && (JG(ds, qs, fs[Ss] >>> 5 & 8191), qs += lB[Is])
            } else JG(ds, qs, vs[fs[Ss]]), qs += Us[fs[Ss]];
          return JG(ds, qs, vs[256]), qs + Us[256]
        },
        qG = new zB([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        NG = (new CB(0), function() {
          for (var ss = new zB(256), ds = 0; 256 > ds; ++ds) {
            for (var xs = ds, fs = 9; --fs;) xs = (1 & xs && 3988292384) ^ xs >>> 1;
            ss[ds] = xs
          }
          return ss
        }()),
        KG = function(ss, ds, xs) {
          for (; xs; ++ds) ss[ds] = xs, xs >>>= 8
        };

      function wG(ss, ds) {
        var xs = "";
        if (!ds && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(ss);
        for (var fs = 0; ss.length > fs;) {
          var Bs = ss[fs++];
          128 > Bs || ds ? xs += String.fromCharCode(Bs) : 224 > Bs ? xs += String.fromCharCode((31 & Bs) << 6 | 63 & ss[fs++]) : 240 > Bs ? xs += String.fromCharCode((15 & Bs) << 12 | (63 & ss[fs++]) << 6 | 63 & ss[fs++]) : (Bs = ((15 & Bs) << 18 | (63 & ss[fs++]) << 12 | (63 & ss[fs++]) << 6 | 63 & ss[fs++]) - 65536, xs += String.fromCharCode(55296 | Bs >> 10, 56320 | 1023 & Bs))
        }
        return xs
      }
      var LG = class {
        constructor(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var xs, fs, Bs, Gs;
          this._rrweb = ss, this.it = ds, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const ss = Date.now(),
              ds = ss - this.ot;
            ds > 0 ? (this.ct = Math.min(this.dt, this.ct + ds / 1e3 * this.ht), this.ot = ss) : this.ot = ss
          }, this.ft = ss => {
            if (!this.rt[ss]) {
              var ds, xs;
              this.rt[ss] = !0;
              const fs = this.vt(ss);
              null === (ds = (xs = this.it).onBlockedNode) || void 0 === ds || ds.call(xs, ss, fs)
            }
          }, this.yt = ss => {
            const ds = this.vt(ss);
            if ("svg" !== (null == ds ? void 0 : ds.nodeName) && ds instanceof Element) {
              const ss = ds.closest("svg");
              if (ss) return [this._rrweb.mirror.getId(ss), ss]
            }
            return [ss, ds]
          }, this.vt = ss => this._rrweb.mirror.dGs(ss), this.bt = ss => {
            var ds, xs, fs, Bs, Gs, Ys, Xs, rs;
            return (null !== (ds = null === (xs = ss.removes) || void 0 === xs ? void 0 : xs.length) && void 0 !== ds ? ds : 0) + (null !== (fs = null === (Bs = ss.attributes) || void 0 === Bs ? void 0 : Bs.length) && void 0 !== fs ? fs : 0) + (null !== (Gs = null === (Ys = ss.texts) || void 0 === Ys ? void 0 : Ys.length) && void 0 !== Gs ? Gs : 0) + (null !== (Xs = null === (rs = ss.adds) || void 0 === rs ? void 0 : rs.length) && void 0 !== Xs ? Xs : 0)
          }, this.throttleMutations = ss => {
            if (3 !== ss.type || 0 !== ss.data.source) return ss;
            const ds = ss.data,
              xs = this.bt(ds);
            if (ds.attributes) {
              const ss = ds.attributes.length;
              ds.attributes = ds.attributes.filter((ss => {
                const [ds] = this.yt(ss.id);
                return !this.wt.consumeRateLimit(ds) && ss
              }));
              const xs = ss - ds.attributes.length;
              var fs, Bs;
              xs > 0 && (null === (fs = (Bs = this.it).onDroppedAttributeMutations) || void 0 === fs || fs.call(Bs, xs))
            }
            const Gs = this.bt(ds);
            if (0 === Gs && xs !== Gs) return;
            if (this.kt) return ss;
            this.ut();
            const Ys = yB(ss);
            var Xs, rs;
            return Ys > this.ct ? (null === (Xs = (rs = this.it).onDroppedOversizedMutation) || void 0 === Xs || Xs.call(rs, Ys), void this._t()) : (this.ct -= Ys, ss)
          }, this._t = () => {
            if (this.St) return;
            const ss = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var ss, ds;
              this.St = void 0, this.st = Date.now(), null === (ss = (ds = this.it).requestFullSnapshot) || void 0 === ss || ss.call(ds)
            }), ss)
          }, this.wt = new ef({
            bucketSize: null !== (xs = this.it.bucketSize) && void 0 !== xs ? xs : 100,
            refillRate: null !== (fs = this.it.refillRate) && void 0 !== fs ? fs : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: Cf
          }), this.dt = null !== (Bs = this.it.bytesBucketSize) && void 0 !== Bs ? Bs : 0, this.ht = null !== (Gs = this.it.bytesRefillRate) && void 0 !== Gs ? Gs : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const Ys = this.it.resyncIntervalMs;
          this.xt = Of(Ys) && Number.isFinite(Ys) && Ys > 0 ? Ys : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(ss) {
        return 0 > ss ? Math.ceil(ss) : Math.floor(ss)
      }), Number.isInteger || (Number.isInteger = function(ss) {
        return Of(ss) && isFinite(ss) && Math.floor(ss) === ss
      }), xf && !wf(xf.crypto) && crypto;
      let VG = null;
      const FG = {
        At() {
          if (!Vf(VG)) return VG;
          if (VG = !0, wf(xf)) VG = !1;
          else try {
            const ss = "__support__";
            FG.$t(ss, "xyz"), '"xyz"' !== FG.Ot(ss) && (VG = !1), FG.Pt(ss)
          } catch (ss) {
            VG = !1
          }
          return VG
        },
        Lt(ss) {
          Cf.error("sessionStorage error: ", ss)
        },
        Ot(ss) {
          try {
            return null == xf ? void 0 : xf.sessionStorage.getItem(ss)
          } catch (ss) {
            FG.Lt(ss)
          }
          return null
        },
        Dt(ss) {
          try {
            return JSON.parse(FG.Ot(ss)) || null
          } catch (ss) {}
          return null
        },
        $t(ss, ds) {
          try {
            return null == xf || xf.sessionStorage.setItem(ss, JSON.stringify(ds)), !0
          } catch (ss) {
            FG.Lt(ss)
          }
          return !1
        },
        Pt(ss) {
          try {
            null == xf || xf.sessionStorage.removeItem(ss)
          } catch (ss) {
            FG.Lt(ss)
          }
        }
      };
      yf.DEBUG = !1, yf.LIB_VERSION = "1.438.7", yf.LIB_NAME = "web";
      var iG = yf,
        OG = class {
          constructor(ss) {
            if (!ss.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = ss.get_property.bind(ss), this.Nt = ss.persistence.set_property.bind(ss.persistence)
          }
          trackSize(ss, ds) {
            this.Nt(hJ, {
              sessionId: ss,
              size: this.currentTrackedSize(ss) + ds
            })
          }
          currentTrackedSize(ss) {
            const ds = this.Ft(hJ);
            return Kf(xs = ds) && Lf(xs.sessionId) && Of(xs.size) && ds.sessionId === ss ? ds.size : 0;
            var xs
          }
        };

      function pG(ss, ds) {
        return function(ss) {
          let ds = 0;
          for (let xs = 0; ss.length > xs; xs++) ds = (ds << 5) - ds + ss.charCodeAt(xs), ds |= 0;
          return Math.abs(ds)
        }(ss) % 100 < gf(100 * ds, 0, 100, Cf)
      }
      const uG = (ss, ds) => {
          if (!(ss => {
              try {
                new RegExp(ss)
              } catch (ss) {
                return !1
              }
              return !0
            })(ds)) return !1;
          try {
            return new RegExp(ds).test(ss)
          } catch (ss) {
            return !1
          }
        },
        gG = ss => ss.toLowerCase(),
        eG = {
          exact: (ss, ds) => ds.some((ds => ss.some((ss => ds === ss)))),
          is_not: (ss, ds) => ds.every((ds => ss.every((ss => ds !== ss)))),
          regex: (ss, ds) => ds.some((ds => ss.some((ss => uG(ds, ss))))),
          not_regex: (ss, ds) => ds.every((ds => ss.every((ss => !uG(ds, ss))))),
          icontains: (ss, ds) => ds.map(gG).some((ds => ss.map(gG).some((ss => ds.includes(ss))))),
          not_icontains: (ss, ds) => ds.map(gG).every((ds => ss.map(gG).every((ss => !ds.includes(ss))))),
          gt: (ss, ds) => ds.some((ds => {
            const xs = parseFloat(ds);
            return !isNaN(xs) && ss.some((ss => xs > parseFloat(ss)))
          })),
          lt: (ss, ds) => ds.some((ds => {
            const xs = parseFloat(ds);
            return !isNaN(xs) && ss.some((ss => xs < parseFloat(ss)))
          }))
        },
        RG = new Set(["is_not", "not_icontains", "not_regex"]);

      function SG(ss, ds, xs) {
        return !ss || 0 === ss.length || ss.every((ss => {
          const fs = "person" === ss.type ? xs : ds,
            Bs = null == fs ? void 0 : fs[ss.key],
            Gs = ss.operator || "exact";
          if (wf(Bs) || Vf(Bs)) return RG.has(Gs);
          const Ys = eG[Gs];
          return !!Ys && !wf(ss.value) && !Vf(ss.value) && Ys(qf(ss.value) ? ss.value.map(String) : [String(ss.value)], qf(Bs) ? Bs.map(String) : [String(Bs)])
        }))
      }
      const bG = Af("[SessionRecording]");

      function WG(ss, ds) {
        return ds ? ss : "!" + ss
      }

      function cG(ss, ds) {
        return ss === ds || ss !== "!" + ds && null
      }
      var HG = class {
          constructor(ss, ds, xs, fs, Bs, Gs, Ys) {
            this._instance = ss, this.Y = ds, this.tt = xs, this.et = fs, this.qt = Bs, this.jt = Gs, this.Bt = Ys, this.zt = null, this.Ht = vB
          }
          onRemoteConfig(ss) {
            this.zt = Of(ss.sampleRate) ? ss.sampleRate : null, "any" === ss.triggerMatchType ? (this.Ut = new uB([this.tt, this.Y]), this.Ht = HB) : (this.Ut = new gB([this.tt, this.Y]), this.Ht = vB), this._instance.register_for_session({
              [xB]: ss.triggerMatchType
            }), this.Y.onConfig(ss), this.tt.onConfig(ss), this.et.onConfig(ss, ((ss, ds) => {
              this.qt("linked_flag_matched", {
                flag: ss,
                variant: ds
              }), this.Bt()
            }))
          }
          getStatus(ss) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: ss.isSampled,
              rrwebError: ss.rrwebError,
              urlTriggerMatching: ss.urlTriggerMatching,
              eventTriggerMatching: ss.eventTriggerMatching,
              linkedFlagMatching: ss.linkedFlagMatching,
              sessionId: ss.sessionId
            })
          }
          getMinimumDuration(ss) {
            const ds = this._instance.get_property("$session_recording_remote_config"),
              xs = null == ds ? void 0 : ds.minimumDurationMilliseconds;
            return Of(xs) ? xs : null
          }
          checkUrlTriggers(ss, ds, xs, fs) {
            this.Y.checkUrlTriggerConditions(ds, xs, fs, ss)
          }
          setupEventTriggerListeners(ss, ds, xs) {
            if (0 !== this.tt.K.length && Ff(this.Wt)) return this.Wt = ss((ss => {
              try {
                this.tt.checkEventTriggerConditions(ss.event, xs, ds)
              } catch (ss) {
                bG.error("Could not activate event trigger", ss)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ss) {
            var ds;
            const xs = this.zt;
            var fs, Bs;
            if (!Of(xs)) return null === (fs = this._instance.persistence) || void 0 === fs || fs.unregister("$session_is_sampled"), void(null === (Bs = this._instance.persistence) || void 0 === Bs || Bs.unregister("$replay_sample_rate"));
            const Gs = this._instance.get_property(kJ),
              Ys = this._instance.get_property("$replay_sample_rate"),
              Xs = cG(Gs, ss),
              rs = Of(Ys) && Ys !== xs,
              Es = wf(Ys) && Gs === ss,
              qs = rs || Es || !pf(Xs),
              Ns = qs ? pG(ss, xs) : Xs;
            qs && (Ns ? this.qt("sampled") : bG.warn(`Sample rate (${xs}) has determined that this sessionId (${ss}) will not be sent to the server.`)), null === (ds = this._instance.persistence) || void 0 === ds || ds.register({
              $session_is_sampled: WG(ss, Ns),
              $replay_sample_rate: Vf(Ys) && Gs === ss ? null : xs
            })
          }
          ensureSamplingDecision(ss) {
            if (!Of(this.zt)) return;
            const ds = this._instance.get_property(kJ);
            pf(cG(ds, ss)) || this.makeSamplingDecisions(ss)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var ss, ds, xs, fs, Bs;
            null === (ss = this._instance.persistence) || void 0 === ss || ss.unregister("$session_recording_event_trigger_activated_session"), null === (ds = this._instance.persistence) || void 0 === ds || ds.unregister("$session_recording_url_trigger_activated_session"), null === (xs = this._instance.persistence) || void 0 === xs || xs.unregister("$session_is_sampled"), null === (fs = this._instance.persistence) || void 0 === fs || fs.unregister("$replay_sample_rate"), null === (Bs = this._instance.persistence) || void 0 === Bs || Bs.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(ss) {}
          hasPendingTriggers(ss) {
            var ds;
            return (null === (ds = this.Ut) || void 0 === ds ? void 0 : ds.triggerStatus(ss)) === LB
          }
          getPendingTriggerConditions(ss) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(ss)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(ss)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((ss => {
              let {
                status: ds
              } = ss;
              return ds === LB
            })).map((ss => {
              let {
                label: ds
              } = ss;
              return ds
            }))
          }
          stop() {
            var ss;
            null === (ss = this.Wt) || void 0 === ss || ss.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        vG = class {
          constructor(ss, ds, xs, fs, Bs) {
            this._instance = ss, this.Y = ds, this.qt = xs, this.Vt = fs, this.Bt = Bs, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(ss) {
            ss.triggerGroups && 0 !== ss.triggerGroups.length ? (this.Jt(ss.triggerGroups), this._instance.register_for_session({
              [xB]: "v2_trigger_groups",
              [fB]: ss.triggerGroups.length
            }), this.Y.onConfig(ss)) : bG.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(ss) {
            return function(ss) {
              if (ss.rrwebError) return KB;
              if (!ss.receivedFlags) return qB;
              if (!ss.isRecordingEnabled) return XB;
              if (ss.urlTriggerMatching.urlBlocked) return NB;
              const ds = ss.triggerGroupMatchers,
                xs = ss.triggerGroupSamplingResults;
              if (0 === ds.length) return XB;
              let fs = !1,
                Bs = !1;
              for (const Gs of ds) {
                const ds = Gs.triggerStatus(ss.sessionId);
                if ("trigger_activated" === ds) {
                  const ss = Gs.group.id,
                    ds = xs.get(ss);
                  wf(ds) ? Cf.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: ss
                  }) : !0 === ds && (Bs = !0)
                } else "trigger_pending" === ds && (fs = !0)
              }
              return Bs ? rB : fs ? qB : XB
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: ss.isSampled,
              rrwebError: ss.rrwebError,
              urlTriggerMatching: ss.urlTriggerMatching,
              eventTriggerMatching: ss.eventTriggerMatching,
              linkedFlagMatching: ss.linkedFlagMatching,
              sessionId: ss.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(ss.sessionId)
            })
          }
          getMinimumDuration(ss) {
            let ds = null;
            for (const xs of this.Gt)
              if ("trigger_activated" === xs.triggerStatus(ss)) {
                const ss = xs.group.minDurationMs;
                Of(ss) && (Vf(ds) || ds > ss) && (ds = ss)
              } return ds
          }
          checkUrlTriggers(ss, ds, xs, fs) {
            this.Y.checkUrlBlocklist(ds, xs);
            for (const Bs of this.Gt) Bs.checkUrlTriggerConditions(ds, xs, (ds => {
              this.Kt(Bs, void 0) && (Bs.activateTrigger(ds, ss), this.updateActiveTriggers(ss), this.Bt(ds))
            }), ss)
          }
          setupEventTriggerListeners(ss, ds, xs) {
            return this.Wt = ss((ss => {
              var xs;
              if (this.Zt) return bG.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (xs = this.Wt) || void 0 === xs || xs.call(this), void(this.Wt = void 0);
              try {
                for (const xs of this.Gt) xs.checkEventTriggerConditions(ss.event, (fs => {
                  if (!this.Kt(xs, ss.properties)) return;
                  const Bs = (xs.group.conditions.events || []).filter((ds => ds.name === ss.event)),
                    Gs = this._instance.get_property(nf);
                  Bs.some((ds => !ds.properties || 0 === ds.properties.length || SG(ds.properties, ss.properties, Gs))) && (xs.activateTrigger(fs, ds), this.updateActiveTriggers(ds), this.Bt(fs))
                }), ds)
              } catch (ss) {
                bG.error("Could not activate event trigger for trigger groups", ss)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ss) {
            for (const xs of this.Gt) {
              var ds;
              const fs = xs.group,
                Bs = fs.id,
                Gs = fs.sampleRate,
                Ys = "$posthog_sr_group_sampling_" + Bs,
                Xs = this._instance.get_property(Ys);
              let rs = null,
                Es = !1,
                qs = !1,
                Ns = !1;
              if (Kf(Xs)) {
                const ds = Xs.sessionId,
                  xs = Xs.sampleRate,
                  fs = Xs.sampled;
                Es = "string" == typeof ds && ds !== ss, qs = Of(xs) && xs !== Gs, rs = ds === ss && Of(xs) && xs === Gs && pf(fs) ? fs : null
              } else rs = Xs === ss || null, Es = "string" == typeof Xs && Xs !== ss, Ns = Xs === ss;
              const Ks = Es || qs || Ns || !pf(rs),
                ws = Ks ? pG(ss + Bs, Gs) : rs;
              Ks && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: Bs,
                group_name: fs.name,
                sampleRate: Gs,
                isSampled: ws
              }), this.Qt.set(Bs, ws), null === (ds = this._instance.persistence) || void 0 === ds || ds.register({
                [Ys]: {
                  sessionId: ss,
                  sampleRate: Gs,
                  sampled: ws
                }
              })
            }
            this.updateActiveTriggers(ss)
          }
          ensureSamplingDecision(ss) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var ss, ds, xs;
            null === (ss = this._instance.persistence) || void 0 === ss || ss.unregister("$session_is_sampled"), null === (ds = this._instance.persistence) || void 0 === ds || ds.unregister("$replay_sample_rate"), null === (xs = this._instance.persistence) || void 0 === xs || xs.unregister("$session_past_minimum_duration");
            for (const Ys of this.Gt) {
              var fs, Bs, Gs;
              const ss = Ys.group.id;
              null === (fs = this._instance.persistence) || void 0 === fs || fs.unregister("$posthog_sr_group_event_trigger_" + ss), null === (Bs = this._instance.persistence) || void 0 === Bs || Bs.unregister("$posthog_sr_group_url_trigger_" + ss), null === (Gs = this._instance.persistence) || void 0 === Gs || Gs.unregister("$posthog_sr_group_sampling_" + ss)
            }
          }
          updateActiveTriggers(ss) {
            const ds = [];
            for (const xs of this.Gt) {
              const fs = xs.group,
                Bs = fs.id,
                Gs = "trigger_activated" === xs.triggerStatus(ss),
                Ys = !0 === this.Qt.get(Bs);
              Gs && ds.push({
                id: Bs,
                name: fs.name,
                matched: !0,
                sampled: Ys
              })
            }
            this._instance.register_for_session({
              [jB]: ds
            })
          }
          hasPendingTriggers(ss) {
            for (const ds of this.Gt)
              if ("trigger_pending" === ds.triggerStatus(ss)) return !0;
            return !1
          }
          getPendingTriggerConditions(ss) {
            return this.Gt.flatMap((ds => "trigger_pending" !== ds.triggerStatusNoSideEffects(ss) ? [] : ds.getPendingTriggerConditions(ss).map((ss => `trigger group "${ds.group.name}": ${ss}`))))
          }
          stop() {
            var ss;
            null === (ss = this.Wt) || void 0 === ss || ss.call(this), this.Wt = void 0, this.Gt.forEach((ss => ss.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(ss, ds) {
            const xs = ss.group.conditions.properties;
            return !xs || 0 === xs.length || SG(xs, ds, this._instance.get_property(nf))
          }
          Jt(ss) {
            this.Gt.forEach((ss => ss.stop())), this.Gt = [], this.Qt.clear();
            for (const ds of ss) {
              const ss = new cB(this._instance, ds, ((ss, xs) => {
                this.qt("linked_flag_matched", {
                  flag: ss,
                  variant: xs,
                  group_id: ds.id,
                  group_name: ds.name
                }), this.Bt()
              }));
              this.Gt.push(ss)
            }
          }
        };
      const UG = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        TG = 1e5,
        yG = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        ZG = [],
        CG = () => !1,
        AG = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        zG = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        aG = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        lG = "Accommodation AdministrativeArea Country Place State".split(" "),
        oG = {
          AggregateOffer: {
            offers: ["Offer"]
          },
          Brand: {
            name: !0
          },
          BreadcrumbList: {
            itemListElement: ["ListItem"]
          },
          CreativeWork: {
            genre: !0,
            dateCreated: !0,
            dateModified: !0,
            datePublished: !0,
            expires: !0,
            learningResourceType: !0,
            educationalLevel: !0,
            educationalUse: !0,
            interactivityType: !0,
            aggregateRating: ["AggregateRating"],
            potentialAction: zG,
            publisher: aG
          },
          Event: {
            startDate: !0,
            endDate: !0,
            previousStartDate: !0,
            aggregateRating: ["AggregateRating"],
            offers: ["AggregateOffer", "Offer"]
          },
          ItemList: {
            itemListElement: ["ListItem"]
          },
          ListItem: {
            item: ZG
          },
          Offer: {
            seller: aG
          },
          Organization: {
            name: !0,
            legalName: !0,
            foundingDate: !0,
            dissolutionDate: !0,
            aggregateRating: ["AggregateRating"],
            brand: ["Brand"]
          },
          Place: {
            aggregateRating: ["AggregateRating"]
          },
          Product: {
            name: !0,
            sku: !0,
            mpn: !0,
            gtin: !0,
            gtin8: !0,
            gtin12: !0,
            gtin13: !0,
            gtin14: !0,
            productID: !0,
            productGroupID: !0,
            asin: !0,
            model: !0,
            category: !0,
            color: !0,
            material: !0,
            pattern: !0,
            size: !0,
            productionDate: !0,
            releaseDate: !0,
            brand: ["Brand", "Organization"],
            manufacturer: aG,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: aG,
            areaServed: lG,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: ZG
          }
        },
        mG = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), oG.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), oG.Event],
          [aG, oG.Organization],
          [lG, oG.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), oG.Product]
        ];

      function IG(ss, ds) {
        return rf.call(ss, ds) ? ss[ds] : void 0
      }

      function QG(ss) {
        const ds = typeof ss;
        return Vf(ss) || "string" === ds || "number" === ds || "boolean" === ds
      }

      function kG(ss, ds) {
        return ds && function(ss) {
          return Lf(ss) && /^(https?:\/\/|\/|\.\.?\/)/i.test(ss.trim())
        }(ss) ? ds(ss.trim()) || void 0 : ss
      }

      function PG(ss, ds) {
        return qf(ss) && ss.every(QG) ? ss.map((ss => kG(ss, ds))).filter((ss => !wf(ss))) : QG(ss) ? kG(ss, ds) : void 0
      }

      function nG(ss, ds) {
        if ("string" != typeof ss) return;
        const xs = ss.trim(),
          fs = xs.indexOf("#"),
          Bs = 0 > fs ? xs : xs.slice(fs + 1);
        if (Bs && !(0 > fs && (/^[a-z][a-z\d+.-]*:/i.test(xs) || xs.includes("/") || xs.includes("?")))) try {
          return ds(Bs) ? Bs : void 0
        } catch (ss) {
          return
        }
      }

      function MG(ss) {
        if (rf.call(oG, ss)) return oG[ss];
        for (const [ds, xs] of mG)
          if (ds.includes(ss)) return xs
      }

      function tG(ss, ds, xs) {
        Object.defineProperty(ss, ds, {
          configurable: !0,
          enumerable: !0,
          value: xs,
          writable: !0
        })
      }

      function hG(ss, ds, xs, fs) {
        if (qf(ss)) {
          const Bs = ss.map((ss => hG(ss, ds, xs, fs))).filter((ss => !wf(ss)));
          return Bs.length ? Bs : void 0
        }
        return DG(ss, ds, xs, fs) || void 0
      }

      function DG(ss, ds, xs, fs) {
        if (!Kf(ss) || ! function(ss) {
            return ss.remainingNodes ? (ss.remainingNodes--, !0) : (ss.exceeded = !0, !1)
          }(xs)) return null;
        const Bs = IG(ss, "@type"),
          Gs = function(ss) {
            const ds = new Set,
              xs = "string" == typeof ss ? [ss] : qf(ss) ? ss : [],
              fs = [];
            for (const Bs of xs) {
              if ("string" != typeof Bs) continue;
              const ss = Bs.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= ss.length && yG.test(ss) && !ds.has(ss) && (ds.add(ss), fs.push(ss), 20 === fs.length)) break
            }
            return fs
          }(Bs),
          Ys = Gs.filter((ss => !!MG(ss) && (!fs || !fs.length || fs.includes(ss)))),
          Xs = {};
        for (const Es of AG) {
          const fs = "@type" === Es ? Gs.length ? "string" == typeof Bs ? Gs[0] : Gs : void 0 : "@id" === Es ? nG(IG(ss, Es), ds) : PG(IG(ss, Es), xs.maskUrl);
          wf(fs) || tG(Xs, Es, fs)
        }
        for (const Es of Ys) {
          const fs = MG(Es);
          for (const Bs of Object.keys(fs)) {
            const Gs = IG(ss, Bs),
              Ys = fs[Bs];
            if (!0 === Ys) {
              const ss = PG(Gs, xs.maskUrl);
              wf(ss) || tG(Xs, Bs, ss)
            } else {
              const ss = hG(Gs, ds, xs, Ys);
              wf(ss) || tG(Xs, Bs, ss)
            }
          }
        }
        const rs = hG(IG(ss, "@graph"), ds, xs);
        return wf(rs) || tG(Xs, "@graph", rs), Object.keys(Xs).length ? Xs : null
      }

      function sY(ss, ds, xs) {
        if (!Kf(ss)) return null;
        const Bs = IG(ss, "@context");
        if ("string" != typeof Bs || !/^https?:\/\/schema\.org\/?$/.test(Bs)) return null;
        const Gs = DG(ss, ds, xs);
        return Gs ? fs({
          "@context": "https://schema.org"
        }, Gs) : null
      }

      function jY(ss) {
        var ds;
        return "SCRIPT" === ss.nodeName && "application/ld+json" === (null === (ds = ss.getAttribute("type")) || void 0 === ds ? void 0 : ds.trim().toLowerCase())
      }

      function dY(ss, ds, xs) {
        if ("string" == typeof ds ? ss.classList.contains(ds) : ds && Array.from(ss.classList).some((ss => (ds.lastIndex = 0, ds.test(ss))))) return !0;
        try {
          return !!xs && ss.matches(xs)
        } catch (ss) {
          return !1
        }
      }

      function xY(ss, ds, xs) {
        for (let fs = ss; fs;) {
          if (dY(fs, ds, xs)) return !0;
          const ss = fs.parentNode;
          fs = fs.parentElement || (ss && ss.nodeType === ss.DOCUMENT_FRAGMENT_NODE ? ss.host : null)
        }
        return !1
      }

      function fY(ss) {
        return jY(ss) ? [ss] : ss.nodeType !== ss.ELEMENT_NODE ? [] : Array.from(ss.querySelectorAll("script")).filter(jY)
      }

      function JY(ss) {
        return Kf(ss) ? ss.network_timing : ss
      }
      const BY = Af("[SessionRecording]"),
        GY = [1, 2, 3, 4, 5, 6, 7, 12],
        YY = ss => ({
          rrwebMethod: ss,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function XY() {
        var ss;
        return null == Yf || null === (ss = Yf.__PosthogExtensions__) || void 0 === ss ? void 0 : ss.rrweb
      }

      function rY() {
        var ss;
        return null === (ss = XY()) || void 0 === ss ? void 0 : ss.record
      }

      function EY(ss) {
        try {
          return JSON.stringify(ss)
        } catch (ds) {
          if (ds instanceof RangeError) throw ds;
          return JSON.stringify(ss, UB())
        }
      }

      function qY(ss) {
        return wG(function(ss, ds) {
          void 0 === ds && (ds = {});
          var xs = function() {
              var ss = 4294967295;
              return {
                p(ds) {
                  for (var xs = ss, fs = 0; ds.length > fs; ++fs) xs = NG[255 & xs ^ ds[fs]] ^ xs >>> 8;
                  ss = xs
                },
                d: () => 4294967295 ^ ss
              }
            }(),
            fs = ss.length;
          xs.p(ss);
          var Bs, Gs, Ys, Xs, rs = (Xs = 10 + ((Bs = ds).filename && Bs.filename.length + 1 || 0), function(ss, ds, xs, fs, Bs, Gs) {
              var Ys = ss.length,
                Xs = new CB(fs + Ys + 5 * (1 + Math.floor(Ys / 7e3)) + 8),
                rs = Xs.subarray(fs, Xs.length - 8),
                Es = 0;
              if (!ds || 8 > Ys)
                for (var qs = 0; Ys >= qs; qs += 65535) {
                  var Ns = qs + 65535;
                  Ys > Ns ? Es = rG(rs, Es, ss.subarray(qs, Ns)) : (rs[qs] = Gs, Es = rG(rs, Es, ss.subarray(qs, Ys)))
                } else {
                  for (var Ks = qG[ds - 1], ws = Ks >>> 13, Ls = 8191 & Ks, Vs = (1 << xs) - 1, Fs = new AB(32768), is = new AB(Vs + 1), Os = Math.ceil(xs / 3), ps = 2 * Os, us = function(ds) {
                      return (ss[ds] ^ ss[ds + 1] << Os ^ ss[ds + 2] << ps) & Vs
                    }, gs = new zB(25e3), es = new AB(288), Rs = new AB(32), Ss = 0, bs = 0, Ws = (qs = 0, 0), cs = 0, Hs = 0; Ys > qs; ++qs) {
                    var vs = us(qs),
                      Us = 32767 & qs,
                      Ts = is[vs];
                    if (Fs[Us] = Ts, is[vs] = Us, qs >= cs) {
                      var ys = Ys - qs;
                      if ((Ss > 7e3 || Ws > 24576) && ys > 423) {
                        Es = EG(ss, rs, 0, gs, es, Rs, bs, Ws, Hs, qs - Hs, Es), Ws = Ss = bs = 0, Hs = qs;
                        for (var Zs = 0; 286 > Zs; ++Zs) es[Zs] = 0;
                        for (Zs = 0; 30 > Zs; ++Zs) Rs[Zs] = 0
                      }
                      var Cs = 2,
                        As = 0,
                        zs = Ls,
                        as = Us - Ts & 32767;
                      if (ys > 2 && vs == us(qs - as))
                        for (var ls = Math.min(ws, ys) - 1, os = Math.min(32767, qs), ms = Math.min(258, ys); os >= as && --zs && Us != Ts;) {
                          if (ss[qs + Cs] == ss[qs + Cs - as]) {
                            for (var Is = 0; ms > Is && ss[qs + Is] == ss[qs + Is - as]; ++Is);
                            if (Is > Cs) {
                              if (Cs = Is, As = as, Is > ls) break;
                              var Qs = Math.min(as, Is - 2),
                                ks = 0;
                              for (Zs = 0; Qs > Zs; ++Zs) {
                                var Ps = qs - as + Zs + 32768 & 32767,
                                  ns = Ps - Fs[Ps] + 32768 & 32767;
                                ns > ks && (ks = ns, Ts = Ps)
                              }
                            }
                          }
                          as += (Us = Ts) - (Ts = Fs[Us]) + 32768 & 32767
                        }
                      if (As) {
                        gs[Ws++] = 268435456 | QB[Cs] << 18 | kB[As];
                        var Ms = 31 & QB[Cs],
                          ts = 31 & kB[As];
                        bs += aB[Ms] + lB[ts], ++es[257 + Ms], ++Rs[ts], cs = qs + Cs, ++Ss
                      } else gs[Ws++] = ss[qs], ++es[ss[qs]]
                    }
                  }
                  Es = EG(ss, rs, Gs, gs, es, Rs, bs, Ws, Hs, qs - Hs, Es)
                }
              return xG(Xs, 0, fs + dG(Es) + 8)
            }(Gs = ss, null == (Ys = ds).level ? 6 : Ys.level, null == Ys.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Gs.length)))) : 12 + Ys.mem, Xs, 0, !0)),
            Es = rs.length;
          return function(ss, ds) {
            var xs = ds.filename;
            if (ss[0] = 31, ss[1] = 139, ss[2] = 8, ss[8] = 2 > ds.level ? 4 : 9 == ds.level ? 2 : 0, ss[9] = 3, 0 != ds.mtime && KG(ss, 4, Math.floor(new Date(ds.mtime || Date.now()) / 1e3)), xs) {
              ss[3] = 8;
              for (var fs = 0; xs.length >= fs; ++fs) ss[fs + 10] = xs.charCodeAt(fs)
            }
          }(rs, ds), KG(rs, Es - 8, xs.d()), KG(rs, Es - 4, fs), rs
        }(function(ss) {
          var ds = ss.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ss);
          for (var xs = new CB(ss.length + (ss.length >>> 1)), fs = 0, Bs = function(ss) {
              xs[fs++] = ss
            }, Gs = 0; ds > Gs; ++Gs) {
            if (fs + 5 > xs.length) {
              var Ys = new CB(fs + 8 + (ds - Gs << 1));
              Ys.set(xs), xs = Ys
            }
            var Xs = ss.charCodeAt(Gs);
            128 > Xs ? Bs(Xs) : 2048 > Xs ? (Bs(192 | Xs >>> 6), Bs(128 | 63 & Xs)) : Xs > 55295 && 57344 > Xs ? (Bs(240 | (Xs = 65536 + (1047552 & Xs) | 1023 & ss.charCodeAt(++Gs)) >>> 18), Bs(128 | Xs >>> 12 & 63), Bs(128 | Xs >>> 6 & 63), Bs(128 | 63 & Xs)) : (Bs(224 | Xs >>> 12), Bs(128 | Xs >>> 6 & 63), Bs(128 | 63 & Xs))
          }
          return xG(xs, 0, fs)
        }(EY(ss))), !0)
      }

      function NY(ss) {
        return KY.apply(this, arguments)
      }

      function KY() {
        return KY = Gs((function*(ss) {
          const ds = yield function(ss) {
            return Uf.apply(this, arguments)
          }(EY(ss), iG.DEBUG, {
            rethrow: !0
          });
          return wG(new Uint8Array(yield ds.arrayBuffer()), !0)
        })), KY.apply(this, arguments)
      }
      let wY, LY;
      const VY = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let FY = !1;

      function iY(ss) {
        var ds;
        return qf(ss) && 0 === ss.length ? (wY = null !== (ds = wY) && void 0 !== ds ? ds : qY([]), wY) : qY(ss)
      }

      function OY(ss) {
        return pY.apply(this, arguments)
      }

      function pY() {
        return (pY = Gs((function*(ss) {
          var ds;
          return qf(ss) && 0 === ss.length ? wY || (LY = null !== (ds = LY) && void 0 !== ds ? ds : NY([]).then((ss => (wY = ss, ss))).catch((ss => {
            throw wY = void 0, LY = void 0, ss
          })), LY) : NY(ss)
        }))).apply(this, arguments)
      }

      function uY(ss) {
        return VY && !FY && function(ss) {
          return 2 === ss.type || 3 === ss.type && (0 === ss.data.source || 8 === ss.data.source)
        }(ss)
      }

      function gY(ss) {
        return {
          event: ss,
          size: yB(ss)
        }
      }

      function eY(ss, ds) {
        return fs(fs({}, ss), {}, {
          data: ds,
          cv: "2024-10"
        })
      }

      function RY(ss, ds) {
        return fs(fs({}, ss), {}, {
          cv: "2024-10",
          data: fs(fs({}, ss.data), ds)
        })
      }

      function SY(ss) {
        try {
          if (2 === ss.type) return gY(eY(ss, qY(ss.data)));
          if (3 === ss.type && 0 === ss.data.source) return gY(RY(ss, {
            texts: iY(ss.data.texts),
            attributes: iY(ss.data.attributes),
            removes: iY(ss.data.removes),
            adds: iY(ss.data.adds)
          }));
          if (3 === ss.type && 8 === ss.data.source) return gY(RY(ss, {
            adds: ss.data.adds ? qY(ss.data.adds) : void 0,
            removes: ss.data.removes ? qY(ss.data.removes) : void 0
          }))
        } catch (ss) {
          BY.warn("could not compress event - will use uncompressed event", ss)
        }
        return {
          event: ss,
          size: TB(ss)
        }
      }

      function bY() {
        return (bY = Gs((function*(ss) {
          try {
            if (2 === ss.type) return gY(eY(ss, yield NY(ss.data)));
            if (3 === ss.type && 0 === ss.data.source) {
              const [ds, xs, fs, Bs] = yield Promise.all([OY(ss.data.texts), OY(ss.data.attributes), OY(ss.data.removes), OY(ss.data.adds)]);
              return gY(RY(ss, {
                texts: ds,
                attributes: xs,
                removes: fs,
                adds: Bs
              }))
            }
            if (3 === ss.type && 8 === ss.data.source) {
              const [ds, xs] = yield Promise.all([ss.data.adds ? NY(ss.data.adds) : void 0, ss.data.removes ? NY(ss.data.removes) : void 0]);
              return gY(RY(ss, {
                adds: ds,
                removes: xs
              }))
            }
          } catch (ds) {
            return (ss => {
              if (!ss || "object" != typeof ss) return !1;
              const ds = "name" in ss ? String(ss.name) : "";
              return (ss => !(!ss || "object" != typeof ss) && "NotReadableError" === ("name" in ss ? String(ss.name) : ""))(ss) || ds === Sf
            })(ds) && (FY = !0), BY.warn("could not compress event asynchronously - trying synchronous compression", ds), SY(ss)
          }
          return {
            event: ss,
            size: TB(ss)
          }
        }))).apply(this, arguments)
      }

      function WY(ss, ds) {
        return 5 === ss.type && ss.data.tag === ds
      }

      function cY(ss) {
        return WY(ss, "sessionIdle")
      }

      function HY(ss) {
        return WY(ss, "$session_ending")
      }

      function vY(ss) {
        return WY(ss, "$session_starting")
      }
      var UY = class {
        get sessionId() {
          return this.Xt
        }
        get Yt() {
          if (!this._instance.sessionManager) throw new Error("[SessionRecording] must be started with a valid sessionManager.");
          return this._instance.sessionManager
        }
        get te() {
          return this._instance.config.session_recording.session_idle_threshold_ms || 3e5
        }
        get ee() {
          return cG(this._instance.get_property(kJ), this.sessionId)
        }
        get zt() {
          var ss;
          const ds = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.sampleRate;
          return Of(ds) ? ds : null
        }
        get ie() {
          var ss, ds;
          return null !== (ss = null === (ds = this.re) || void 0 === ds ? void 0 : ds.getMinimumDuration(this.sessionId)) && void 0 !== ss ? ss : null
        }
        constructor(ss, ds) {
          this._instance = ss, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (ss, ds, xs) => {
            var fs, Bs, Gs, Ys;
            if (!xs) return;
            if (ss === this.Xt && ds === this.je) return;
            const Xs = !xs.noSessionId && (xs.activityTimeout || xs.sessionPastMaximumLength),
              rs = this.Xt,
              Es = this.je;
            var qs;
            if (Xs && this.Vt("$session_ending", {
                currentSessionId: rs,
                currentWindowId: Es,
                nextSessionId: ss,
                nextWindowId: ds,
                changeReason: xs,
                lastActivityTimestamp: this.le,
                flushed_size: null === (qs = this.Be) || void 0 === qs ? void 0 : qs.currentTrackedSize(rs)
              }), null === (fs = this._instance.persistence) || void 0 === fs || fs.unregister("$debug_first_full_snapshot_timestamp"), null === (Bs = XY()) || void 0 === Bs || null === (Gs = Bs.resetMaxDepthState) || void 0 === Gs || Gs.call(Bs), this.Vt("$session_id_change", {
                sessionId: ss,
                windowId: ds,
                changeReason: xs
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === ss && this.je === ds)) {
              const ds = this.Xt !== ss && !1 !== this.de;
              this.de = "unknown", this.He(ds)
            }
            Xs && this.Vt("$session_starting", {
              previousSessionId: rs,
              previousWindowId: Es,
              nextSessionId: ss,
              nextWindowId: ds,
              changeReason: xs,
              lastActivityTimestamp: this.le
            }), null === (Ys = this.re) || void 0 === Ys || Ys.makeSamplingDecisions(ss)
          }, this.Ue = !1, this.We = () => {
            var ss;
            return (null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var ss, ds;
            if (0 === this.Rt.data.length) return null;
            const xs = null === (ss = this.Rt.data[0]) || void 0 === ss ? void 0 : ss.timestamp,
              fs = null === (ds = this.Rt.data[this.Rt.data.length - 1]) || void 0 === ds ? void 0 : ds.timestamp;
            return Of(xs) && Of(fs) ? fs - xs : null
          }, this.Ge = () => {
            var ss, ds;
            const xs = this.ie;
            if (!Of(xs)) return !1;
            if (null === (ss = null === (ds = this._instance.config.session_recording) || void 0 === ds ? void 0 : ds.strictMinimumDuration) || void 0 === ss || !ss) {
              const ss = this.Qe;
              return Of(ss) && ss >= 0 && xs > ss
            }
            if (this.We()) return !1;
            const fs = this.Ve();
            return !!Vf(fs) || xs > fs || (null === (Bs = this._instance.persistence) || void 0 === Bs || Bs.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var Bs
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == Jf ? void 0 : Jf.visibilityState) && ("visible" === Jf.visibilityState && (this.Je = !0), this.Vt("window " + Jf.visibilityState, {}))
          }, this.Je = null == ds || ds;
          const {
            sessionId: xs,
            windowId: fs,
            sessionStartTimestamp: Bs
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = xs, this.je = fs, this._sessionStartTimestamp = Bs, this.et = new bB(this._instance), this.Y = new SB(this._instance), this.tt = new WB(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || BY.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new OG(this._instance)
        }
        setDocumentWasEverVisible(ss) {
          ss && (this.Je = !0)
        }
        get ln() {
          var ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs;
          const Es = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.masking,
            qs = {
              maskAllInputs: null === (ds = this._instance.config.session_recording) || void 0 === ds ? void 0 : ds.maskAllInputs,
              maskTextSelector: null === (xs = this._instance.config.session_recording) || void 0 === xs ? void 0 : xs.maskTextSelector,
              blockSelector: null === (fs = this._instance.config.session_recording) || void 0 === fs ? void 0 : fs.blockSelector,
              maskAllElementAttributes: null === (Bs = this._instance.config.session_recording) || void 0 === Bs ? void 0 : Bs.maskAllElementAttributes
            },
            Ns = null !== (Gs = null == qs ? void 0 : qs.maskAllInputs) && void 0 !== Gs ? Gs : null == Es ? void 0 : Es.maskAllInputs,
            Ks = null !== (Ys = null == qs ? void 0 : qs.maskTextSelector) && void 0 !== Ys ? Ys : null == Es ? void 0 : Es.maskTextSelector,
            ws = null !== (Xs = null == qs ? void 0 : qs.blockSelector) && void 0 !== Xs ? Xs : null == Es ? void 0 : Es.blockSelector,
            Ls = null !== (rs = null == qs ? void 0 : qs.maskAllElementAttributes) && void 0 !== rs ? rs : null == Es ? void 0 : Es.maskAllElementAttributes;
          return wf(Ns) && wf(Ks) && wf(ws) && wf(Ls) ? void 0 : {
            maskAllInputs: null == Ns || Ns,
            maskTextSelector: Ks,
            blockSelector: ws,
            maskAllElementAttributes: Ls
          }
        }
        un() {
          var ss;
          if (this.xe) return;
          const ds = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.masking;
          if (Ff(ds)) return;
          const xs = this._instance.config.session_recording,
            fs = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((ss => {
              const fs = null == xs ? void 0 : xs[ss],
                Bs = ds[ss];
              return !wf(fs) && fs !== Bs
            }));
          0 !== fs.length && (this.xe = !0, BY.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + fs.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == xs ? void 0 : xs.maskAllInputs,
              maskTextSelector: null == xs ? void 0 : xs.maskTextSelector,
              blockSelector: null == xs ? void 0 : xs.blockSelector,
              maskAllElementAttributes: null == xs ? void 0 : xs.maskAllElementAttributes
            },
            project: ds
          }))
        }
        get cn() {
          var ss;
          return gf(null === (ss = this._instance.config.session_recording.canvasCapture) || void 0 === ss ? void 0 : ss.resolutionScale, .1, 1, Af("canvas recording resolution scale"), 1)
        }
        get dn() {
          var ss, ds, xs, fs, Bs, Gs, Ys;
          const Xs = this._instance.config.session_recording.captureCanvas,
            rs = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.canvasRecording,
            Es = null !== (ds = null !== (xs = null == Xs ? void 0 : Xs.recordCanvas) && void 0 !== xs ? xs : null == rs ? void 0 : rs.enabled) && void 0 !== ds && ds,
            qs = null !== (fs = null !== (Bs = null == Xs ? void 0 : Xs.canvasFps) && void 0 !== Bs ? Bs : null == rs ? void 0 : rs.fps) && void 0 !== fs ? fs : 4;
          let Ns = null !== (Gs = null !== (Ys = null == Xs ? void 0 : Xs.canvasQuality) && void 0 !== Ys ? Ys : null == rs ? void 0 : rs.quality) && void 0 !== Gs ? Gs : .4;
          if ("string" == typeof Ns) {
            const ss = parseFloat(Ns);
            Ns = isNaN(ss) ? .4 : ss
          }
          return {
            enabled: Es,
            fps: gf(qs, 0, 12, Af("canvas recording fps"), 4),
            quality: gf(Ns, 0, 1, Af("canvas recording quality"), .4)
          }
        }
        get hn() {
          var ss;
          const ds = !!(null === (ss = this.ne) || void 0 === ss ? void 0 : ss.consoleLogRecordingEnabled),
            xs = this._instance.config.enable_recording_console_log;
          return null != xs ? xs : ds
        }
        get FE() {
          var ss, ds, xs;
          const fs = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.networkPayloadCapture,
            Bs = {
              recordHeaders: null === (ds = this._instance.config.session_recording) || void 0 === ds ? void 0 : ds.recordHeaders,
              recordBody: null === (xs = this._instance.config.session_recording) || void 0 === xs ? void 0 : xs.recordBody
            },
            Gs = (null == Bs ? void 0 : Bs.recordHeaders) || (null == fs ? void 0 : fs.recordHeaders),
            Ys = (null == Bs ? void 0 : Bs.recordBody) || (null == fs ? void 0 : fs.recordBody),
            Xs = JY(this._instance.config.capture_performance),
            rs = JY(null == fs ? void 0 : fs.capturePerformance),
            Es = !!(pf(Xs) ? Xs : rs);
          return Gs || Ys || Es ? {
            recordHeaders: Gs,
            recordBody: Ys,
            recordPerformance: Es
          } : void 0
        }
        vn() {
          var ss, ds;
          const xs = [],
            Bs = null === (ss = Yf.__PosthogExtensions__) || void 0 === ss || null === (ss = ss.rrwebPlugins) || void 0 === ss ? void 0 : ss.getRecordConsolePlugin;
          Bs && this.hn && xs.push(Bs());
          const Gs = null === (ds = Yf.__PosthogExtensions__) || void 0 === ds || null === (ds = ds.rrwebPlugins) || void 0 === ds ? void 0 : ds.getRecordNetworkPlugin;
          if (this.FE && Nf(Gs))
            if (!lf.includes(Bf.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const ss = Nf(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              xs.push(Gs(fs(fs({}, ((ss, ds, xs) => {
                const Bs = {
                    payloadSizeLimitBytes: JJ.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...JJ.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...ds.payloadHostDenyList || [], ...JJ.payloadHostDenyList]
                  },
                  Gs = !1 !== ss.session_recording.recordHeaders && ds.recordHeaders,
                  Ys = !1 !== ss.session_recording.recordBody && ds.recordBody,
                  Xs = !1 !== ss.capture_performance && ds.recordPerformance,
                  rs = (ss => {
                    const ds = fJ(ss);
                    return ss => ((null == ss ? void 0 : ss.requestBody) && (ss.requestBody = EJ(ss.requestBody, ss.requestHeaders, ds, "Request")), (null == ss ? void 0 : ss.responseBody) && (ss.responseBody = EJ(ss.responseBody, ss.responseHeaders, ds, "Response")), ss)
                  })(Bs),
                  Es = ds => {
                    return rs(((ss, ds, xs) => {
                      var fs;
                      if (null == xs ? void 0 : xs(ss.name)) return;
                      const Bs = of(ss.name);
                      let Gs = 0 === ds.indexOf("http") ? null === (fs = of(ds)) || void 0 === fs ? void 0 : fs.pathname : ds;
                      "/" === Gs && (Gs = "");
                      const Ys = null == Bs ? void 0 : Bs.pathname.replace(Gs || "", "");
                      return Bs && Ys && rJ.some((ss => 0 === Ys.indexOf(ss))) ? void 0 : ss
                    })((XJ((fs = ds).requestHeaders), XJ(fs.responseHeaders), fs), ss.api_host, xs));
                    var fs
                  },
                  qs = Nf(ss.session_recording.maskNetworkRequestFn);
                return qs && Nf(ss.session_recording.maskCapturedNetworkRequestFn) ? Cf.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : qs && (ss.session_recording.maskCapturedNetworkRequestFn = ds => {
                  const xs = ss.session_recording.maskNetworkRequestFn({
                    url: ds.name
                  });
                  return !xs && ds.isInitial ? xs : fs(fs({}, ds), {}, {
                    name: null == xs ? void 0 : xs.url
                  })
                }), Bs.maskRequestFn = Nf(ss.session_recording.maskCapturedNetworkRequestFn) ? ds => {
                  var xs, fs;
                  const Bs = Es(ds);
                  if (!Bs) return;
                  const Gs = Bs.isInitial ? {
                      name: "",
                      entryType: Bs.entryType,
                      startTime: Bs.startTime,
                      duration: Bs.duration,
                      endTime: Bs.endTime,
                      timeOrigin: Bs.timeOrigin,
                      timestamp: Bs.timestamp,
                      isInitial: !0
                    } : void 0,
                    Ys = null === (xs = (fs = ss.session_recording).maskCapturedNetworkRequestFn) || void 0 === xs ? void 0 : xs.call(fs, Bs);
                  return Ff(Ys) && Gs ? (NJ.add(Gs), Gs) : null != Ys ? Ys : void 0
                } : ss => function(ss) {
                  if (!wf(ss)) return ss.requestBody = qJ(ss.requestBody, "Request"), ss.responseBody = qJ(ss.responseBody, "Response"), ss
                }(Es(ss)), fs(fs(fs({}, JJ), Bs), {}, {
                  recordHeaders: Gs,
                  recordBody: Ys,
                  recordPerformance: Xs,
                  recordInitialRequests: Xs,
                  streamNetworkBody: !0 === ss.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.FE, ss)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else BY.info("NetworkCapture not started because we are on localhost.");
          return xs
        }
        pn(ss) {
          return this._instance.config.disable_capture_url_hashes ? Rf(ss) : ss
        }
        mn(ss) {
          const ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? Rf(ss) : this.pn(ss),
            xs = this._instance.config.mask_personal_data_properties ? [...UG, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(ss, ds) {
            if (!ss || !ds || !ds.length) return ss;
            const xs = ss.split("#"),
              fs = xs[1],
              Bs = (xs[0] || "").split("?"),
              Gs = Bs[1],
              Ys = Bs[0],
              Xs = (Gs || "").split("&"),
              rs = [];
            for (let qs = 0; Xs.length > qs; qs++) {
              const ss = Xs[qs].split("=");
              qf(ss) && (ds.includes(ss[0]) ? rs.push(ss[0] + "=<masked>") : rs.push(Xs[qs]))
            }
            let Es = Ys;
            return null != Gs && (Es += "?" + rs.join("&")), null != fs && (Es += "#" + fs), Es
          }(ds, xs))
        }
        gn(ss) {
          const ds = this._instance.config.session_recording;
          if (ds.maskCapturedNetworkRequestFn) {
            var xs;
            const fs = ds.maskCapturedNetworkRequestFn({
              name: ss
            });
            return null !== (xs = null == fs ? void 0 : fs.name) && void 0 !== xs ? xs : null == fs ? void 0 : fs.url
          }
          if (ds.maskNetworkRequestFn) {
            const xs = ds.maskNetworkRequestFn({
              url: ss
            });
            return null == xs ? void 0 : xs.url
          }
          return ss
        }
        yn(ss) {
          try {
            return ss.rrwebMethod(), !0
          } catch (ds) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: ss.enqueuedAt || Date.now(),
              attempt: ss.attempt + 1,
              rrwebMethod: ss.rrwebMethod
            }) : BY.warn("could not emit queued rrweb event.", ds, ss), !1
          }
        }
        Vt(ss, ds) {
          return this.yn(YY((() => rY().addCustomEvent(ss, ds))))
        }
        bn() {
          var ss;
          return this.ae && !0 === (null === (ss = this._instance.config.session_recording) || void 0 === ss ? void 0 : ss.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(ss) {
          if (!this.bn()) return !1;
          try {
            const ds = rY();
            return !!ds && (ds.addCustomEvent("$json_ld", ss), this.bn())
          } catch (ss) {
            return !1
          }
        }
        kn() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var ds;
            return null === (ds = this._n) || void 0 === ds ? void 0 : ds.scan(ss)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !xf) return;
            const ss = new URL(xf.location.href),
              ds = this.mn(ss.origin + ss.pathname + ss.search);
            this.xn !== ds && (this.xn = ds, this.Vt("$url_changed", {
              href: ds
            }))
          } catch (ss) {}
        }
        Cn() {
          if (this.ce.length) {
            const ss = [...this.ce];
            this.ce = [], ss.forEach((ss => {
              Date.now() - ss.enqueuedAt > 2e3 || this.yn(ss)
            }))
          }
        }
        jt() {
          return this.yn(YY((() => rY().takeFullSnapshot())))
        }
        get In() {
          var ss, ds, xs;
          if ((null === (ss = this.re) || void 0 === ss ? void 0 : ss.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var fs;
            const ss = null === (fs = this._instance.config.session_recording) || void 0 === fs ? void 0 : fs.trigger_pending_buffer_interval_millis;
            return Of(ss) && Number.isFinite(ss) && ss >= 1e3 && 36e5 >= ss ? ss : 6e4
          }
          return null !== (ds = null === (xs = this._instance.config.session_recording) || void 0 === xs ? void 0 : xs.full_snapshot_interval_millis) && void 0 !== ds ? ds : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const ss = this.In;
          ss && (this.Tn = setInterval((() => {
            this.jt()
          }), ss))
        }
        Bt(ss) {
          "event" === ss && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var ss;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (ss = this._n) || void 0 === ss || ss.scan(), clearInterval(this.Tn), BY.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var ss;
          this.Y.urlBlocked && (null === (ss = this._n) || void 0 === ss || ss.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), BY.info("recording resumed"))
        }
        $n(ss, ds) {
          var xs;
          if ("event" === ss && this.Rn(), !this.ue && (null === (xs = this.re) || void 0 === xs ? void 0 : xs.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var fs, Bs;
              const xs = "url" === ss ? PJ : nJ;
              null === (fs = this._instance.persistence) || void 0 === fs || fs.register({
                [xs]: this.sessionId
              }), null === (Bs = this.re) || void 0 === Bs || Bs.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(ss + "_trigger_matched", {
                ["url" === ss ? "matchedUrl" : "matchedEvent"]: ds
              })
            } finally {
              this.ue = !1
            }
          }
        }
        get isStarted() {
          return !!this.se
        }
        get ne() {
          const ss = this._instance.get_property("$session_recording_remote_config");
          if (!ss) return;
          let ds;
          try {
            ds = Kf(ss) ? ss : JSON.parse(ss)
          } catch (ss) {
            return void BY.warn("persisted remote config for session recording is invalid and will be ignored", ss)
          }
          if (!this.isStarted && !this.Ue) {
            var xs;
            const fs = null !== (xs = ds.cache_timestamp) && void 0 !== xs ? xs : Date.now();
            if (Date.now() - fs > 36e5) return void BY.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: fs,
              persistedConfig: ss
            })
          }
          return ds
        }
        On(ss, ds, xs) {
          this._instance.get_property(ss) && (ds(), xs())
        }
        start(ss) {
          var ds, xs;
          const fs = this.ne;
          if (!fs) return void BY.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const ss = !1 !== this.de && !this.we;
            this.Ke(ss ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = ss, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: Bs,
            windowId: Gs,
            sessionStartTimestamp: Ys
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Bs, this.je = Gs, this._sessionStartTimestamp = Ys, this.Ln(), null === (ds = this._instance.persistence) || void 0 === ds || ds.unregister("$debug_first_full_snapshot_timestamp"), (null == fs ? void 0 : fs.endpoint) && (this.oe = null == fs ? void 0 : fs.endpoint), this.re = 2 === (null == fs ? void 0 : fs.version) && (null == fs ? void 0 : fs.triggerGroups) && fs.triggerGroups.length > 0 ? new vG(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new HG(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(fs), null === (xs = this.Wt) || void 0 === xs || xs.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((ss, ds) => this.$n(ss, ds))), this.On(oJ, (() => {
            this.overrideSampling()
          }), (() => {
            var ss;
            return null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.unregister(oJ)
          })), this.On(mJ, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var ss;
            return null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.unregister(mJ)
          })), this.On(QJ, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var ss;
            return null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.unregister(QJ)
          })), this.On(IJ, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var ss;
            return null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.unregister(IJ)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (af(xf, "beforeunload", this.Ze), af(xf, "pagehide", this.en), af(xf, "offline", this.nn), af(xf, "online", this.rn), af(Jf, "visibilitychange", this.sn), !this.De && Nf(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && Nf(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((ss, ds, xs) => {
              var fs;
              null === (fs = this.Ne) || void 0 === fs || fs.call(this), this.Ne = void 0, this.qe(ss, ds, xs)
            }))
          })) : Nf(this.Yt.on) || BY.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), Ff(this.Le) && (this.Le = this._instance.on("eventCaptured", (ss => {
            try {
              if ("$pageview" === ss.event) {
                const ds = (null == ss ? void 0 : ss.properties.$current_url) ? this.mn(ss.properties.$current_url) : "";
                if (!ds) return;
                this.Vt("$pageview", {
                  href: ds
                })
              }
            } catch (ss) {
              BY.error("Could not add $pageview to rrweb session", ss)
            }
          }))), "active" === this.status && this.qt(ss || "recording_initialized"))
        }
        Fn() {
          var ss, ds, xs, fs, Bs, Gs;
          null == xf || xf.removeEventListener("beforeunload", this.Ze), null == xf || xf.removeEventListener("pagehide", this.en), null == xf || xf.removeEventListener("offline", this.nn), null == xf || xf.removeEventListener("online", this.rn), null == Jf || Jf.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (ss = this.Le) || void 0 === ss || ss.call(this), this.Le = void 0, null === (ds = this.Wt) || void 0 === ds || ds.call(this), this.Wt = void 0, null === (xs = this.De) || void 0 === xs || xs.call(this), this.De = void 0, null === (fs = this.Fe) || void 0 === fs || fs.call(this), this.Fe = void 0, null === (Bs = this.Ne) || void 0 === Bs || Bs.call(this), this.Ne = void 0, null === (Gs = this.re) || void 0 === Gs || Gs.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var ss, ds;
          null === (ss = this.Bn) || void 0 === ss || ss.stop(), this.ce = [], null === (ds = this._n) || void 0 === ds || ds.stop(), this._n = void 0, this.ae = !1;
          try {
            var xs;
            null === (xs = this.se) || void 0 === xs || xs.call(this)
          } catch (ss) {
            BY.warn("could not stop rrweb", ss)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const ss = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            ss === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), BY.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), BY.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), BY.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(ss) {
          this.Ue = !0, this.le = Date.now();
          try {
            var ds, xs;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (ds = XY()) || void 0 === ds || null === (xs = ds.resetSnapshotCostState) || void 0 === xs || xs.call(ds), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(ss ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(ss) {
          let {
            preserveLogDedup: ds = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !wf(ss), this.Hn = ss, wf(ss)) return void(ds || (this.Vn = void 0));
          if (this.Ue) return;
          const xs = `${this.sessionId}:${ss}`;
          xs !== this.Vn && (this.Vn = xs, BY.info(`holding buffer: ${ss}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: ss = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, ss && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), BY.info("discarded")
        }
        Qn(ss, ds, xs, fs, Bs) {
          if (-1 === xs) return this.me += 1, void BY.warn("could not stringify event - dropping it to keep the rest of the recording");
          const Gs = {
            $snapshot_bytes: xs,
            $snapshot_data: ds,
            $session_id: fs,
            $window_id: Bs
          };
          "disabled" !== this.status ? (this.Zn(ss, fs), this.Jn(Gs)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (ss) {
            this.Se || (this.Se = !0, BY.error("could not track full snapshot cost", ss))
          }
        }
        Xn() {
          var ss, ds;
          const xs = null === (ss = XY()) || void 0 === ss || null === (ds = ss.getLastSnapshotCost) || void 0 === ds ? void 0 : ds.call(ss);
          xs && xs !== this.Wn && (this.Wn = xs, 500 > xs.durationMs || BY.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(xs.durationMs),
            stylesheetMs: Math.round(xs.stylesheetMs),
            nodeCount: xs.nodeCount,
            cssRuleCount: xs.cssRuleCount,
            nonDeferrableCssRuleCount: xs.nonDeferrableCssRuleCount,
            deferredStylesheetCount: xs.deferredStylesheetCount
          }))
        }
        Zn(ss, ds) {
          2 !== ss.type ? 3 === ss.type && (wf(this.Te) || this.Te === ds || this.Re === ds || (this.Re = ds, BY.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: ds
          }), this.jt())) : this.Te = ds
        }
        Yn(ss) {
          ss.counted && ss.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), ss.counted = !1, this.Ae = this.Ae.filter((ds => ds !== ss))
        }
        ti(ss, ds, xs) {
          ss.processed || ss.generation !== this.Oe || (ss.processed = !0, this.Qn(ss.event, ds, xs, ss.targetSessionId, ss.targetWindowId))
        }
        ei(ss) {
          try {
            let ds, xs = ss.event;
            if (ss.compressionEnabled) try {
              ({
                event: xs,
                size: ds
              } = SY(ss.event))
            } catch (ss) {
              BY.warn("could not process queued compression event - will use uncompressed event", ss)
            }
            wf(ds) && (ds = TB(ss.event));
            try {
              this.ti(ss, xs, ds)
            } catch (ss) {
              BY.warn("could not capture queued compression event", ss)
            }
          } finally {
            this.Yn(ss)
          }
        }
        Xe() {
          [...this.Ae].forEach((ss => {
            try {
              this.ei(ss)
            } catch (ss) {
              BY.warn("could not drain queued compression event", ss)
            }
          }))
        }
        ni(ss, ds, xs, fs) {
          var Bs = this;
          const Ys = {
            event: ss,
            compressionEnabled: ds,
            targetSessionId: xs,
            targetWindowId: fs,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(Ys), this.$e += 1;
          const Xs = (rs = Gs((function*() {
            try {
              if (Ys.processed) return;
              let xs, fs;
              try {
                const Bs = ds ? uY(ss) ? yield function(ss) {
                  return bY.apply(this, arguments)
                }(ss): SY(ss): {
                  event: ss,
                  size: TB(ss)
                };
                xs = Bs.event, fs = Bs.size
              } catch (ds) {
                BY.warn("could not process queued compression event - will use uncompressed event", ds), xs = ss, fs = TB(ss)
              }
              Bs.ti(Ys, xs, fs)
            } finally {
              Bs.Yn(Ys)
            }
          })), function() {
            return rs.apply(this, arguments)
          });
          var rs;
          this.jn = this.jn ? this.jn.catch((() => {})).then(Xs) : Xs()
        }
        onRRwebEmit(ss) {
          var ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !ss || !Kf(ss)) return;
          if (4 === ss.type) {
            const ds = this.mn(ss.data.href);
            if (this.xn = ds, !ds) return;
            ss.data.href = ds
          } else this.Sn();
          if (null === (ds = this.re) || void 0 === ds || ds.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((ss, ds) => this.$n(ss, ds))), this.Y.urlBlocked && (5 !== (qs = ss).type || "recording paused" !== qs.data.tag)) return;
          2 === ss.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (Ns = this.Bn) || void 0 === Ns || Ns.reset(), null === (Ks = this._instance.persistence) || void 0 === Ks || Ks.register_once({
            $debug_first_full_snapshot_timestamp: ss.timestamp
          }, void 0));
          const ws = 2 === ss.type && (null === (xs = this.re) || void 0 === xs ? void 0 : xs.hasPendingTriggers(this.sessionId));
          ws && this.ii();
          const Ls = this.Bn ? this.Bn.throttleMutations(ss) : ss;
          if (!Ls) return void(!0 === this.de && this.he++);
          const Vs = function(ss) {
              const ds = ss;
              if (ds && Kf(ds) && 6 === ds.type && Kf(ds.data) && "rrweb/console@1" === ds.data.plugin) {
                ds.data.payload.payload.length > 10 && (ds.data.payload.payload = ds.data.payload.payload.slice(0, 10), ds.data.payload.payload.push("...[truncated]"));
                const xs = [];
                for (let ss = 0; ds.data.payload.payload.length > ss; ss++) xs.push(ds.data.payload.payload[ss] && ds.data.payload.payload[ss].length > 2e3 ? ds.data.payload.payload[ss].slice(0, 2e3) + "...[truncated]" : ds.data.payload.payload[ss]);
                return ds.data.payload.payload = xs, ss
              }
              return ss
            }(Ls),
            Fs = function(ss) {
              return HY(ss) ? ss.data.payload : null
            }(Vs),
            is = function(ss) {
              return vY(ss) ? ss.data.payload : null
            }(Vs),
            Os = function(ss) {
              return cY(ss) ? ss.data.payload : null
            }(Vs);
          Fs || is ? (null == Fs ? void 0 : Fs.lastActivityTimestamp) && (Vs.timestamp = Fs.lastActivityTimestamp) : (null == Os ? void 0 : Os.sessionId) || this.ri(Vs);
          const ps = null !== (fs = null !== (Bs = null !== (Gs = null == Fs ? void 0 : Fs.currentSessionId) && void 0 !== Gs ? Gs : null == is ? void 0 : is.nextSessionId) && void 0 !== Bs ? Bs : null == Os ? void 0 : Os.sessionId) && void 0 !== fs ? fs : this.Xt,
            us = null !== (Ys = null !== (Xs = null !== (rs = null == Fs ? void 0 : Fs.currentWindowId) && void 0 !== rs ? rs : null == is ? void 0 : is.nextWindowId) && void 0 !== Xs ? Xs : null == Os ? void 0 : Os.windowId) && void 0 !== Ys ? Ys : this.je;
          if (!0 === this.de && ! function(ss) {
              return cY(ss) || HY(ss) || vY(ss)
            }(Vs)) return void(function(ss) {
            return 2 === ss.type || 4 === ss.type || 3 === ss.type && 9 !== ss.data.source
          }(Vs) && this.he++);
          2 === Vs.type && (this.he = 0), Os && (Vs.timestamp = Os.lastActivityTimestamp + Os.threshold);
          const gs = this.ae;
          this.ae = !0, ws ? this.kn(!0) : gs || this.kn();
          const es = null === (Es = this._instance.config.session_recording.compress_events) || void 0 === Es || Es;
          if (5 === Vs.type && "$json_ld" === Vs.data.tag) {
            let ds;
            try {
              ds = xf ? this.mn(xf.location.href) : void 0
            } catch (ss) {}
            Vs.data.href = ds
          }
          if (this.$e > 0 || es && uY(Vs)) return void this.ni(Vs, es, ps, us);
          const {
            event: Rs,
            size: Ss
          } = es ? SY(Vs) : {
            event: Vs,
            size: TB(Vs)
          };
          this.Qn(Vs, Rs, Ss, ps, us)
        }
        get status() {
          return this.re ? this.re.getStatus({
            instance: this._instance,
            sessionId: this.sessionId,
            isSampled: this.ee,
            rrwebError: this.ke,
            urlTriggerMatching: this.Y,
            eventTriggerMatching: this.tt,
            linkedFlagMatching: this.et,
            remoteConfig: this.ne
          }) : XB
        }
        log(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var xs;
          null === (xs = this._instance.sessionRecording) || void 0 === xs || xs.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: ds,
                trace: [],
                payload: [JSON.stringify(ss)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var ss;
          null === (ss = this._instance.persistence) || void 0 === ss || ss.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(ss) {
          this.$n(ss), this.Rn()
        }
        oi() {
          try {
            var ss;
            const ds = null == xf || null === (ss = xf.location) || void 0 === ss ? void 0 : ss.href;
            if (!ds) return;
            const xs = this.mn(ds);
            if (!xs) return;
            return new URL(xs).hostname || void 0
          } catch (ss) {
            return
          }
        }
        Nn() {
          this.si && (clearTimeout(this.si), this.si = void 0)
        }
        Gn() {
          this.si || (this.si = setTimeout((() => {
            this.Ye()
          }), 2e3))
        }
        ai() {
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((ss => 5 === (null == ss ? void 0 : ss.type) && !HY(ss) && !vY(ss)))
        }
        li() {
          var ss, ds;
          return null !== (ss = null === (ds = this.re) || void 0 === ds ? void 0 : ds.getPendingTriggerConditions(this.sessionId)) && void 0 !== ss ? ss : []
        }
        ui(ss) {
          if ("buffering" !== ss) return wf(this.ci) || this._instance.register_for_session({
            [dB]: []
          }), void(this.ci = void 0);
          const ds = this.li();
          if (0 === ds.length) return wf(this.ci) || this._instance.register_for_session({
            [dB]: []
          }), void(this.ci = void 0);
          const xs = ds.join(", "),
            fs = `${this.sessionId}:${xs}`;
          fs !== this.ci && (this.ci = fs, this._instance.register_for_session({
            [dB]: ds
          }), BY.info(`buffering: ${xs}`))
        }
        di() {
          var ss;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.hi) && FG.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, FG.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const ss = FG.Dt(this.an);
          FG.Pt(this.an), Kf(ss) && qf(ss.data) && 0 !== ss.data.length && qf(ss.sizes) && ss.sizes.length === ss.data.length && Of(ss.size) && ss.sessionId === this.Xt && ss.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = ss))
        }
        Ye() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var ds;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (ss && this.fi(), this.Rt);
          const xs = this.Rt;
          null === (ds = this.re) || void 0 === ds || ds.ensureSamplingDecision(this.sessionId);
          const Bs = this.Ge(),
            Gs = this.status;
          if (this.ui(Gs), "buffering" === Gs || "paused" === Gs || "disabled" === Gs || Bs) return !ss || "active" !== Gs && "sampled" !== Gs || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== xs) return this.Rt;
          if (xs.data.length > 0) {
            var Ys;
            const ss = this.oi();
            ZB(xs).forEach((ds => {
              try {
                var xs;
                null === (xs = this.Be) || void 0 === xs || xs.trackSize(ds.sessionId, ds.size), this.mi(fs(fs(fs(fs({
                  $snapshot_bytes: ds.size,
                  $snapshot_data: ds.data,
                  $session_id: ds.sessionId,
                  $window_id: ds.windowId,
                  $lib: iG.LIB_NAME,
                  $lib_version: iG.LIB_VERSION,
                  $snapshot_host: ss
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (ss) {
                BY.warn("could not capture snapshot chunk - skipping it", ss)
              }
            })), wf(this.pi) || (FG.Pt(this.an), this.pi = void 0), null === (Ys = this.re) || void 0 === Ys || Ys.onFlushComplete()
          }
          return this.tn()
        }
        Jn(ss) {
          var ds;
          const xs = 2 + ((null === (ds = this.Rt) || void 0 === ds ? void 0 : ds.data.length) || 0),
            fs = ss.$session_id,
            Bs = this.Rt.sessionId !== fs;
          if (Bs || !0 !== this.de && !this.ge && this.Rt.size + ss.$snapshot_bytes + xs > 943718.4) {
            const ds = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== ds) return;
            Bs && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = fs, this.Rt.windowId = ss.$window_id
          }
          this.ge && (this.be || this.Rt.size + ss.$snapshot_bytes + xs > 943718.4) ? this.be = !0 : (this.Rt.size += ss.$snapshot_bytes, this.Rt.data.push(ss.$snapshot_data), this.Rt.sizes.push(ss.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(ss) {
          this._instance.capture("$snapshot", ss, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var ss, ds;
          const xs = null === (ss = this.Rt) || void 0 === ss ? void 0 : ss.data[(null === (ds = this.Rt) || void 0 === ds ? void 0 : ds.data.length) - 1];
          return xs ? xs.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let ss = -1;
          for (let ds = this.Rt.data.length - 1; ds >= 0; ds--)
            if (4 === this.Rt.data[ds].type) {
              ss = ds;
              break
            } return 0 > ss ? this.tn() : (this.Rt.data = this.Rt.data.slice(ss), this.Rt.sizes = this.Rt.sizes.slice(ss), this.Rt.size = this.Rt.sizes.reduce(((ss, ds) => ss + ds), 0), this.Rt)
        }
        tn() {
          return this.Rt = {
            size: 0,
            data: [],
            sizes: [],
            sessionId: this.Xt,
            windowId: this.je
          }, this.Rt
        }
        qt(ss, ds) {
          this._instance.register_for_session({
            [YB]: ss
          }), BY.info(ss.replace("_", " "), ds), "session_id_changed" !== ss && this.Vt("$recording_started", fs({
            reason: ss
          }, ds))
        }
        gi(ss) {
          var ds;
          return 3 === ss.type && -1 !== GY.indexOf(null === (ds = ss.data) || void 0 === ds ? void 0 : ds.source)
        }
        ri(ss) {
          const ds = this.gi(ss);
          ds || !0 === this.de || ss.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: ss.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: xs,
            sessionId: fs
          } = this.Yt.checkAndGetSessionAndWindowId(!ds, ss.timestamp);
          let Bs = !1;
          if (ds && (this.le = ss.timestamp, this.de)) {
            const ds = "unknown" === this.de;
            this.de = !1, ds || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: ss.type
            }), Bs = !0)
          }
          const Gs = this.Xt !== fs,
            Ys = this.je !== xs;
          if (this.je = xs, this.Xt = fs, Gs || Ys) {
            const ss = Gs && !1 !== this.de;
            ss && (this.de = "unknown"), this.He(ss)
          } else if (ds && this.Rn(), Bs) {
            var Xs;
            const ss = ["sampled", "active"].includes(this.status) || (null === (Xs = this.re) || void 0 === Xs ? void 0 : Xs.hasPendingTriggers(this.sessionId));
            this.he > 0 && ss && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var ss;
          null === (ss = this.re) || void 0 === ss || ss.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var ss;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (ss = this.Be) || void 0 === ss ? void 0 : ss.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [BB]: this.yi,
            [GB]: this._e
          }
        }
        get yi() {
          var ss, ds, xs;
          return !!this.se && (null === (ss = null === (ds = rY()) || void 0 === ds || null === (xs = ds.isRecording) || void 0 === xs ? void 0 : xs.call(ds)) || void 0 === ss || ss)
        }
        Dn() {
          var ss;
          if (this.se) return;
          this._e = !0;
          const ds = {
              blockClass: "ph-no-capture",
              blockSelector: void 0,
              ignoreClass: "ph-ignore-input",
              maskTextClass: "ph-mask",
              maskTextSelector: void 0,
              maskTextFn: void 0,
              maskAllInputs: !0,
              maskInputOptions: {
                password: !0
              },
              maskInputFn: void 0,
              maskAllElementAttributes: !1,
              maskAttributeFn: void 0,
              slimDOMOptions: {},
              collectFonts: !1,
              inlineStylesheet: !0,
              inlineStylesheetBudgetRules: 1e4,
              recordCrossOriginIframes: !1,
              sampling: void 0,
              attributeFilter: void 0
            },
            xs = this._instance.config.session_recording;
          for (const [qs, Ns] of Object.entries(xs || {}))
            if (qs in ds)
              if ("maskInputOptions" === qs) ds.maskInputOptions = fs({
                password: !0
              }, Ns);
              else if ("sampling" === qs) {
            const ss = null != Ns ? Ns : {},
              xs = {};
            wf(ss.mousemove) || (xs.mousemove = ss.mousemove), wf(ss.mouseInteraction) || (xs.mouseInteraction = ss.mouseInteraction), ds.sampling = xs
          } else ds[qs] = Ns;
          var Bs, Gs, Ys, Xs;
          !0 === (null == xs ? void 0 : xs.captureJsonLd) && !0 !== ds.slimDOMOptions && "all" !== ds.slimDOMOptions && (ds.slimDOMOptions = fs(fs({}, ds.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (ds.recordCanvas = !0, ds.sampling = fs(fs({}, ds.sampling), {}, {
            canvas: this.dn.fps
          }), ds.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, ds.canvasResolutionScale = this.cn, ds.canvasMasking = {
            configured: () => {
              var ss;
              return Nf(null === (ss = this._instance.config.session_recording) || void 0 === ss || null === (ss = ss.canvasCapture) || void 0 === ss ? void 0 : ss.maskRegionsFn)
            },
            regionsFn: ss => {
              var ds;
              const xs = null === (ds = this._instance.config.session_recording) || void 0 === ds || null === (ds = ds.canvasCapture) || void 0 === ds ? void 0 : ds.maskRegionsFn;
              if (Nf(xs)) try {
                var fs;
                return null !== (fs = xs(ss)) && void 0 !== fs ? fs : null
              } catch (ss) {
                return this.Ie || (this.Ie = !0, BY.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", ss)), null
              }
            }
          }), this.ln && (ds.maskAllInputs = null === (Bs = this.ln.maskAllInputs) || void 0 === Bs || Bs, ds.maskTextSelector = null !== (Gs = this.ln.maskTextSelector) && void 0 !== Gs ? Gs : void 0, ds.blockSelector = null !== (Ys = this.ln.blockSelector) && void 0 !== Ys ? Ys : void 0, ds.maskAllElementAttributes = null !== (Xs = this.ln.maskAllElementAttributes) && void 0 !== Xs && Xs), ds.maskAllElementAttributes && ds.maskAttributeFn && (ds.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, BY.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const rs = rY();
          if (!rs) return void BY.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (ss = this.Bn) && void 0 !== ss ? ss : new LG(rs, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (ss, ds) => {
              const xs = `Too many mutations on node '${ss}'. Rate limiting. This could be due to SVG animations or something similar`;
              BY.info(xs, {
                node: ds
              }), this.log("[SessionRecording] " + xs, "warn")
            },
            onDroppedAttributeMutations: ss => this.fe += ss,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: ss => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += ss
            },
            requestFullSnapshot: () => this.jt()
          });
          const Es = this.vn();
          if (this.se = rs(fs(fs({
              emit: ss => {
                this.onRRwebEmit(ss)
              },
              plugins: Es,
              errorHandler: (ss, ds) => "rrweb" === ds && (this.Me || (this.Me = !0, BY.error("rrweb internal error - recording will continue but may be incomplete", ss)), !0)
            }, ds), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void BY.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == xs ? void 0 : xs.captureJsonLd) && Jf && (null == xf ? void 0 : xf.MutationObserver) && !this._n && (this._n = function(ss, ds, xs) {
            const fs = new WeakMap,
              Bs = xs.getCaptureState || (() => !0);
            let Gs = TG;
            const Ys = function(ss, ds) {
                const xs = ds.attributeFilter;
                return ds.maskAllElementAttributes || ds.maskAttributeFn || (null == xs ? void 0 : xs.length) && !xs.includes("id") ? CG : xs => {
                  const fs = ss.getElementById(xs);
                  return !!fs && "SCRIPT" !== fs.nodeName && (!ds.isRecordedElement || ds.isRecordedElement(fs)) && !xY(fs, ds.blockClass, ds.blockSelector)
                }
              }(ss, xs),
              Xs = ds => {
                try {
                  const Xs = Bs();
                  if (!Gs || !1 === Xs || !ds.isConnected || ds.ownerDocument !== ss || function(ss, ds) {
                      return xY(ss, ds.blockClass, ds.blockSelector) || xY(ss, ds.maskTextClass, ds.maskTextSelector)
                    }(ds, xs)) return;
                  const rs = function(ss) {
                    let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CG,
                      xs = arguments.length > 2 ? arguments[2] : void 0;
                    if (!ss || ss.length > TG) return null;
                    try {
                      const fs = JSON.parse(ss),
                        Bs = {
                          maskUrl: xs,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        Gs = qf(fs) ? fs.map((ss => sY(ss, ds, Bs))) : sY(fs, ds, Bs);
                      if (Bs.exceeded || Vf(Gs) || qf(Gs) && (!Gs.length || Gs.some(Vf))) return null;
                      const Ys = JSON.stringify(Gs);
                      return Ys.length > 2e4 ? null : [Gs, Ys]
                    } catch (ss) {
                      return null
                    }
                  }(ds.text, Ys, xs.maskUrl);
                  if (!rs) return void fs.delete(ds);
                  const [Es, qs] = rs;
                  if (Vf(Xs)) return void fs.set(ds, qs);
                  if (fs.get(ds) !== qs) {
                    if (qs.length > Gs) return void(Gs = 0);
                    xs.emit(Es) && (fs.set(ds, qs), Gs -= qs.length)
                  }
                } catch (ss) {
                  return
                }
              };
            try {
              const xs = new ds((ss => {
                try {
                  if (!Gs || !1 === Bs()) return;
                  const ds = ss => {
                    for (const ds of fY(ss)) Xs(ds)
                  };
                  for (const xs of ss)
                    if ("childList" === xs.type) jY(xs.target) && Xs(xs.target), xs.addedNodes.forEach(ds);
                    else if ("characterData" === xs.type) {
                    const ss = xs.target.parentNode;
                    ss && jY(ss) && Xs(ss)
                  } else "attributes" === xs.type && jY(xs.target) && Xs(xs.target)
                } catch (ss) {
                  return
                }
              }));
              return xs.observe(ss, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let ds = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  Gs && !1 !== Bs() && fY(ss.documentElement).forEach((ss => {
                    ds && fs.delete(ss), Xs(ss)
                  }))
                },
                stop: () => xs.disconnect()
              }
            } catch (ss) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(Jf, xf.MutationObserver, {
            maskUrl: ss => this.mn(ss),
            attributeFilter: ds.attributeFilter,
            blockClass: ds.blockClass,
            blockSelector: ds.blockSelector,
            isRecordedElement: ss => rs.mirror.getId(ss) > 0,
            maskAllElementAttributes: ds.maskAllElementAttributes,
            maskAttributeFn: ds.maskAttributeFn,
            maskTextClass: ds.maskTextClass,
            maskTextSelector: ds.maskTextSelector,
            getCaptureState: () => {
              var ss;
              return !0 !== (null === (ss = this._instance.config.session_recording) || void 0 === ss ? void 0 : ss.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: ss => this.wn(ss)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = pf(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: ds,
            activePlugins: Es.map((ss => null == ss ? void 0 : ss.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(ss, ds) {
          return this.Vt(ss, ds)
        }
      };
      Yf.__PosthogExtensions__ = Yf.__PosthogExtensions__ || {}, Yf.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: ss => ({
          name: "rrweb/console@1",
          observer: df,
          options: ss
        }),
        getRecordNetworkPlugin: ss => ({
          name: "rrweb/network@1",
          observer: lJ,
          options: ss
        })
      }, Yf.__PosthogExtensions__.rrweb = {
        record: zx,
        version: "v2",
        wasMaxDepthReached: () => xd,
        resetMaxDepthState() {
          xd = !1, dd = !1
        },
        getLastSnapshotCost: () => ls,
        getMutationCost: () => fs({}, ks),
        getDeferredStylesheetStats: () => fs({}, Ps),
        getDiscardedDurationSamples: () => Us,
        getObserverInitFailures: () => Dd.size ? Array.from(Dd) : void 0,
        resetSnapshotCostState() {
          Cs = 0, As = 0, zs = 0, vs = 0, Us = 0, as = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, ls = null, os = null, ms = [], Is = 0, Qs = 0, ks = {
            slowestBatchMs: 0
          }, Ps = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, Yf.__PosthogExtensions__.initSessionRecording = (ss, ds) => new UY(ss, ds)
    }()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);