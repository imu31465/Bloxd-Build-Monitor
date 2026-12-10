export const id = 69;
export const ids = [69];
export const modules = {
  44041: () => {
    ! function() {
      function ss(ws) {
        return (ss = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
          return typeof ss
        } : function(ss) {
          return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
        })(ws)
      }

      function ws(ws, Gs, us) {
        return (Gs = function(ws) {
          var Gs = function(ws) {
            if ("object" != ss(ws) || !ws) return ws;
            var Gs = ws[Symbol.toPrimitive];
            if (void 0 !== Gs) {
              var us = Gs.call(ws, "string");
              if ("object" != ss(us)) return us;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ws)
          }(ws);
          return "symbol" == ss(Gs) ? Gs : Gs + ""
        }(Gs)) in ws ? Object.defineProperty(ws, Gs, {
          value: us,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ws[Gs] = us, ws
      }

      function Gs(ss, ws) {
        var Gs = Object.keys(ss);
        if (Object.getOwnPropertySymbols) {
          var us = Object.getOwnPropertySymbols(ss);
          ws && (us = us.filter((function(ws) {
            return Object.getOwnPropertyDescriptor(ss, ws).enumerable
          }))), Gs.push.apply(Gs, us)
        }
        return Gs
      }

      function us(ss) {
        for (var us = 1; arguments.length > us; us++) {
          var ns = null != arguments[us] ? arguments[us] : {};
          us % 2 ? Gs(Object(ns), !0).forEach((function(Gs) {
            ws(ss, Gs, ns[Gs])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(ns)) : Gs(Object(ns)).forEach((function(ws) {
            Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(ns, ws))
          }))
        }
        return ss
      }

      function ns(ss, ws, Gs, us, ns, cs, Es) {
        try {
          var Ks = ss[cs](Es),
            bs = Ks.value
        } catch (ss) {
          return void Gs(ss)
        }
        Ks.done ? ws(bs) : Promise.resolve(bs).then(us, ns)
      }

      function cs(ss) {
        return function() {
          var ws = this,
            Gs = arguments;
          return new Promise((function(us, cs) {
            var Es = ss.apply(ws, Gs);

            function Ks(ss) {
              ns(Es, us, cs, Ks, bs, "next", ss)
            }

            function bs(ss) {
              ns(Es, us, cs, Ks, bs, "throw", ss)
            }
            Ks(void 0)
          }))
        }
      }
      const Es = ["type"];
      var Ks = function(ss) {
          return ss[ss.DomContentLoaded = 0] = "DomContentLoaded", ss[ss.Load = 1] = "Load", ss[ss.FullSnapshot = 2] = "FullSnapshot", ss[ss.IncrementalSnapshot = 3] = "IncrementalSnapshot", ss[ss.Meta = 4] = "Meta", ss[ss.Custom = 5] = "Custom", ss[ss.Plugin = 6] = "Plugin", ss
        }({}),
        bs = function(ss) {
          return ss[ss.Mutation = 0] = "Mutation", ss[ss.MouseMove = 1] = "MouseMove", ss[ss.MouseInteraction = 2] = "MouseInteraction", ss[ss.Scroll = 3] = "Scroll", ss[ss.ViewportResize = 4] = "ViewportResize", ss[ss.Input = 5] = "Input", ss[ss.TouchMove = 6] = "TouchMove", ss[ss.MediaInteraction = 7] = "MediaInteraction", ss[ss.StyleSheetRule = 8] = "StyleSheetRule", ss[ss.CanvasMutation = 9] = "CanvasMutation", ss[ss.Font = 10] = "Font", ss[ss.Log = 11] = "Log", ss[ss.Drag = 12] = "Drag", ss[ss.StyleDeclaration = 13] = "StyleDeclaration", ss[ss.Selection = 14] = "Selection", ss[ss.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ss[ss.CustomElement = 16] = "CustomElement", ss
        }({}),
        os = function(ss) {
          return ss[ss.MouseUp = 0] = "MouseUp", ss[ss.MouseDown = 1] = "MouseDown", ss[ss.Click = 2] = "Click", ss[ss.ContextMenu = 3] = "ContextMenu", ss[ss.DblClick = 4] = "DblClick", ss[ss.Focus = 5] = "Focus", ss[ss.Blur = 6] = "Blur", ss[ss.TouchStart = 7] = "TouchStart", ss[ss.TouchMove_Departed = 8] = "TouchMove_Departed", ss[ss.TouchEnd = 9] = "TouchEnd", ss[ss.TouchCancel = 10] = "TouchCancel", ss
        }({}),
        Zs = function(ss) {
          return ss[ss.Mouse = 0] = "Mouse", ss[ss.Pen = 1] = "Pen", ss[ss.Touch = 2] = "Touch", ss
        }({}),
        Us = function(ss) {
          return ss[ss["2D"] = 0] = "2D", ss[ss.WebGL = 1] = "WebGL", ss[ss.WebGL2 = 2] = "WebGL2", ss
        }({}),
        Ps = function(ss) {
          return ss[ss.Play = 0] = "Play", ss[ss.Pause = 1] = "Pause", ss[ss.Seeked = 2] = "Seeked", ss[ss.VolumeChange = 3] = "VolumeChange", ss[ss.RateChange = 4] = "RateChange", ss
        }({}),
        xs = function(ss) {
          return ss[ss.Document = 0] = "Document", ss[ss.DocumentType = 1] = "DocumentType", ss[ss.Element = 2] = "Element", ss[ss.Text = 3] = "Text", ss[ss.CDATA = 4] = "CDATA", ss[ss.Comment = 5] = "Comment", ss
        }({});

      function qs(ss, ws) {
        return -1 !== ss.indexOf(ws)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var ks = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${ks.source}`, "i"), new RegExp(ks.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Qs = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        Ms = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        ls = {};

      function Cs(ss) {
        if (ls[ss]) return ls[ss];
        const ws = function(ss) {
            var ws, Gs;
            const us = null === (ws = globalThis) || void 0 === ws || null === (ws = ws.Zone) || void 0 === ws || null === (Gs = ws.__symbol__) || void 0 === Gs ? void 0 : Gs.call(ws, ss);
            return us && globalThis[us] ? globalThis[us] : void 0
          }(ss) || globalThis[ss],
          Gs = ws.prototype,
          us = ss in Qs ? Qs[ss] : void 0,
          ns = Boolean(us && us.every((ss => {
            var ws;
            return Boolean(null === (ws = Object.getOwnPropertyDescriptor(Gs, ss)) || void 0 === ws || null === (ws = ws.get) || void 0 === ws ? void 0 : ws.toString().includes("[native code]"))
          }))),
          cs = ss in Ms ? Ms[ss] : void 0,
          Es = Boolean(cs && cs.every((ss => {
            var ws;
            return "function" == typeof Gs[ss] && (null === (ws = Gs[ss]) || void 0 === ws ? void 0 : ws.toString().includes("[native code]"))
          })));
        if (ns && Es) return ls[ss] = ws.prototype, ws.prototype;
        const Ks = document.createElement("iframe");
        Ks.style.display = "none";
        let bs = !1;
        try {
          document.body.appendChild(Ks);
          const us = Ks.contentWindow;
          if (!us) return ws.prototype;
          const ns = us[ss].prototype;
          return ns ? (qs(os = navigator.userAgent, "AppleWebKit") && !qs(os, "Chrome") && (Ks.classList.add("rr-block", "ph-no-capture"), Ks.setAttribute("__rrwebUntaintedPrototype", ss), bs = !0), ls[ss] = ns) : Gs
        } catch (ss) {
          return Gs
        } finally {
          !bs && Ks.parentNode && document.body.removeChild(Ks)
        }
        var os
      }
      var ms = Object.create(null);

      function gs(ss, ws, Gs) {
        var us;
        const ns = ms[ss],
          cs = ns[Gs];
        if (cs) return cs.call(ws);
        const Es = Cs(ss),
          Ks = null === (us = Object.getOwnPropertyDescriptor(Es, Gs)) || void 0 === us ? void 0 : us.get;
        return Ks ? (ns[Gs] = Ks, Ks.call(ws)) : ws[Gs]
      }
      ms.Node = Object.create(null), ms.ShadowRoot = Object.create(null), ms.MutationObserver = Object.create(null), ms.Element = Object.create(null);
      var rs, Ds = {};

      function ys(ss, ws, Gs) {
        const us = `${ss}.${String(Gs)}`;
        if (Ds[us]) return Ds[us].bind(ws);
        const ns = Cs(ss)[Gs];
        return "function" != typeof ns ? ws[Gs] : (Ds[us] = ns, ns.bind(ws))
      }

      function Fs() {
        return Cs("MutationObserver").constructor
      }

      function zs(ss, ws, Gs) {
        try {
          if (!(ws in ss)) return () => {};
          const us = ss[ws],
            ns = {
              next: us
            },
            cs = Gs((function() {
              for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
              return ns.next.apply(this, ws)
            }));
          return "function" == typeof cs && (cs.prototype = cs.prototype || {}, Object.defineProperties(cs, {
            __rrweb_original__: {
              enumerable: !1,
              value: us
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: ns
            }
          })), ss[ws] = cs, () => {
            if (ss[ws] === cs) return void(ss[ws] = ns.next);
            const Gs = ss => {
              var ws;
              return "function" == typeof ss ? null !== (ws = ss.__rrweb_layer__) && void 0 !== ws ? ws : ss.__posthog_layer__ : void 0
            };
            let us = ss[ws],
              Es = Gs(us);
            for (; Es;) {
              if (Es.next === cs) return void(Es.next = ns.next);
              us = Es.next, Es = Gs(us)
            }
          }
        } catch (ss) {
          return () => {}
        }
      }
      var Os = {
        childNodes: ss => gs("Node", ss, "childNodes"),
        parentNode: ss => gs("Node", ss, "parentNode"),
        parentElement: ss => gs("Node", ss, "parentElement"),
        textContent: ss => gs("Node", ss, "textContent"),
        isConnected(ss) {
          if (void 0 === rs) {
            var ws;
            const ss = null === (ws = Object.getOwnPropertyDescriptor(Cs("Node"), "isConnected")) || void 0 === ws ? void 0 : ws.get;
            rs = (null == ss ? void 0 : ss.toString().includes("[native code]")) ? ss : null
          }
          return null == rs ? void 0 : rs.call(ss)
        },
        contains: (ss, ws) => ys("Node", ss, "contains")(ws),
        getRootNode: ss => ys("Node", ss, "getRootNode")(),
        host: ss => ss && "host" in ss ? gs("ShadowRoot", ss, "host") : null,
        styleSheets: ss => ss.styleSheets,
        shadowRoot: ss => ss && "shadowRoot" in ss ? gs("Element", ss, "shadowRoot") : null,
        querySelector: (ss, ws) => ys("Element", ss, "querySelector")(ws),
        querySelectorAll: (ss, ws) => ys("Element", ss, "querySelectorAll")(ws),
        mutationObserver: Fs,
        patch: zs
      };

      function Is() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (ss) {}
        return Date.now()
      }
      var es = 0,
        Bs = 0;

      function Hs() {
        es += 1
      }

      function Ts() {
        return es
      }

      function hs(ss, ws) {
        return (ws !== es || ss > 6e4) && (Bs += 1, !0)
      }
      var Ss = 0,
        ts = 0,
        Rs = 0,
        Ws = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        Vs = null,
        Ls = null,
        ps = [],
        vs = 0,
        Ys = 0,
        as = {
          slowestBatchMs: 0
        },
        fs = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function Ns(ss) {
        var ws;
        (Ss += 1) > 1 || (Ws = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, ps = [], vs = 0, Ls = (ws = ss) && ws > 0 ? ws : null, ts = Is(), Rs = es)
      }

      function Xs() {
        return 0 === Ss ? Vs || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (Ss -= 1) > 0 ? Ws : (Ws.durationMs = Is() - ts, Ws.deferredStylesheetCount = vs, fs.deferredCount += vs, Ls = null, hs(Ws.durationMs, Rs) ? Ws : Vs = Ws)
      }

      function As(ss, ws, Gs) {
        let us = ss.length;
        if (Gs >= 32) return us;
        for (let ns = 0; ss.length > ns; ns++) {
          const cs = ss[ns];
          try {
            const ss = cs.cssRules;
            if (ss && ss.length) us += As(ss, ws, Gs + 1);
            else if (ws && cs.styleSheet) {
              const ss = cs.styleSheet;
              if (!ws.has(ss)) {
                ws.add(ss);
                const ns = ss.rules || ss.cssRules;
                ns && (us += As(ns, ws, Gs + 1))
              }
            }
          } catch (ss) {}
        }
        return us
      }

      function ds(ss) {
        if (0 === Ss) return;
        const ws = As(ss, null, 0);
        Ws.cssRuleCount += ws, Ys > 0 && (Ws.nonDeferrableCssRuleCount += ws)
      }

      function is(ss) {
        Ys += 1;
        try {
          return ss()
        } finally {
          Ys -= 1
        }
      }

      function sw(ss) {
        Ss > 0 && (Ws.stylesheetMs += ss)
      }

      function ww(ss) {
        if (0 === Ss || null === Ls) return !1;
        const ws = Ws.cssRuleCount - Ws.nonDeferrableCssRuleCount;
        return ws >= Ls || ws + function(ss) {
          try {
            const ws = ss && (ss.rules || ss.cssRules);
            if (!ws) return 0;
            const Gs = new WeakSet;
            return Gs.add(ss), As(ws, Gs, 0)
          } catch (ss) {
            return 0
          }
        }(ss) > Ls
      }

      function Gw() {
        const ss = ps;
        return ps = [], ss
      }

      function uw() {
        fs.failedCount += 1
      }

      function nw(ss) {
        ss > 0 && (fs.abandonedCount += ss)
      }

      function Ew(ss) {
        return Ew = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
          return typeof ss
        } : function(ss) {
          return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
        }, Ew(ss)
      }

      function Jw(ss, ws, Gs) {
        return (ws = function(ss) {
          var ws = function(ss) {
            if ("object" != Ew(ss) || !ss) return ss;
            var ws = ss[Symbol.toPrimitive];
            if (void 0 !== ws) {
              var Gs = ws.call(ss, "string");
              if ("object" != Ew(Gs)) return Gs;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ss)
          }(ss);
          return "symbol" == Ew(ws) ? ws : ws + ""
        }(ws)) in ss ? Object.defineProperty(ss, ws, {
          value: Gs,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ss[ws] = Gs, ss
      }

      function Kw(ss) {
        return ss.nodeType === ss.ELEMENT_NODE
      }

      function jw(ss) {
        const ws = ss && "host" in ss && "mode" in ss && Os.host(ss) || null;
        return Boolean(ws && "shadowRoot" in ws && Os.shadowRoot(ws) === ss)
      }

      function bw(ss) {
        return "[object ShadowRoot]" === {}.toString.call(ss)
      }

      function ow(ss) {
        return ss.includes(" background-clip: text;") && !ss.includes(" -webkit-background-clip: text;") && (ss = ss.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), ss
      }

      function Zw(ss) {
        const {
          cssText: ws
        } = ss;
        if (3 > ws.split('"').length) return ws;
        const Gs = ["@import", `url(${JSON.stringify(ss.href)})`];
        return "" === ss.layerName ? Gs.push("layer") : ss.layerName && Gs.push(`layer(${ss.layerName})`), ss.supportsText && Gs.push(`supports(${ss.supportsText})`), ss.media.length && Gs.push(ss.media.mediaText), Gs.join(" ") + ";"
      }
      var Uw = 0;

      function Pw(ss) {
        const ws = 0 === Uw,
          Gs = ws ? Is() : 0;
        Uw += 1;
        try {
          const ws = ss.rules || ss.cssRules;
          if (!ws) return null;
          ds(ws);
          let Gs = ss.href;
          return !Gs && ss.ownerNode && (Gs = ss.ownerNode.baseURI), ow(Array.from(ws, (ss => xw(ss, Gs))).join(""))
        } catch (ss) {
          return null
        } finally {
          Uw -= 1, ws && sw(Is() - Gs)
        }
      }

      function xw(ss, ws) {
        if (kw(ss)) {
          let ws;
          try {
            ws = Pw(ss.styleSheet) || Zw(ss)
          } catch (Gs) {
            ws = ss.cssText
          }
          try {
            var Gs;
            if (ws && (null === (Gs = ss.styleSheet) || void 0 === Gs ? void 0 : Gs.href)) return Bw(ws, ss.styleSheet.href)
          } catch (ss) {}
          return ws
        } {
          let Gs = ss.cssText;
          return Qw(ss) && ss.selectorText.includes(":") && (Gs = qw(Gs)), ws ? Bw(Gs, ws) : Gs
        }
      }

      function qw(ss) {
        return ss.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function kw(ss) {
        return "styleSheet" in ss
      }

      function Qw(ss) {
        return "selectorText" in ss
      }
      var Mw = /^-?[A-Za-z_][\w-]*$/,
        lw = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var Cw = class {
        constructor() {
          Jw(this, "idNodeMap", new Map), Jw(this, "nodeMetaMap", new WeakMap)
        }
        getId(ss) {
          var ws, Gs;
          return ss && null !== (ws = null === (Gs = this.getMeta(ss)) || void 0 === Gs ? void 0 : Gs.id) && void 0 !== ws ? ws : -1
        }
        WEs(ss) {
          return this.idNodeMap.get(ss) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(ss) {
          return this.nodeMetaMap.get(ss) || null
        }
        removeNodeFromMap(ss) {
          const ws = this.getId(ss);
          if (this.idNodeMap.delete(ws), ss.childNodes && ss.childNodes.forEach((ss => this.removeNodeFromMap(ss))), Kw(ss)) {
            const ws = Os.shadowRoot(ss);
            ws && this.removeNodeFromMap(ws), "IFRAME" === ss.nodeName && ss.contentDocument && this.removeNodeFromMap(ss.contentDocument)
          }
        }
        has(ss) {
          return this.idNodeMap.has(ss)
        }
        hasNode(ss) {
          return this.nodeMetaMap.has(ss)
        }
        add(ss, ws) {
          this.idNodeMap.set(ws.id, ss), this.nodeMetaMap.set(ss, ws)
        }
        replace(ss, ws) {
          const Gs = this.WEs(ss);
          if (Gs) {
            const ss = this.nodeMetaMap.get(Gs);
            ss && this.nodeMetaMap.set(ws, ss)
          }
          this.idNodeMap.set(ss, ws)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function mw(ss) {
        let {
          element: ws,
          maskInputOptions: Gs,
          tagName: us,
          type: ns,
          value: cs,
          maskInputFn: Es
        } = ss, Ks = cs || "";
        const bs = ns && gw(ns);
        return (Gs[us.toLowerCase()] || bs && Gs[bs]) && (Ks = Es ? Es(Ks, ws) : "*".repeat(Ks.length)), Ks
      }

      function gw(ss) {
        return ss.toLowerCase()
      }
      var rw = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function Dw(ss) {
        let {
          element: ws,
          name: Gs,
          value: us,
          maskAllElementAttributes: ns,
          maskAttributeFn: cs,
          isGenerated: Es = !1
        } = ss;
        return us ? ns ? Es && rw.has(gw(Gs)) ? us : "*".repeat(us.length) : cs ? cs(Gs, us, ws) : us : us
      }
      var yw = "__rrweb_original__";

      function Fw(ss) {
        try {
          const ws = ss.type;
          return ss.hasAttribute("data-rr-is-password") ? "password" : ws ? gw(ws) : null
        } catch (ss) {
          return null
        }
      }
      var zw = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        Ow = /^(?:[a-z+]+:)?\/\//i,
        Iw = /^www\..*/i,
        ew = /^(data:)([^,]*),(.*)/i;

      function Bw(ss, ws) {
        return (ss || "").replace(zw, ((ss, Gs, us, ns, cs, Es) => {
          const Ks = us || cs || Es,
            bs = Gs || ns || "";
          if (!Ks) return ss;
          if (Ow.test(Ks) || Iw.test(Ks)) return `url(${bs}${Ks}${bs})`;
          if (ew.test(Ks)) return `url(${bs}${Ks}${bs})`;
          if ("/" === Ks[0]) return `url(${bs}${function(ss){let ws="";return ws=ss.indexOf("//")>-1?ss.split("/").slice(0,3).join("/"):ss.split("/")[0],ws=ws.split("?")[0],ws}(ws)+Ks}${bs})`;
          const os = ws.split("/"),
            Zs = Ks.split("/");
          os.pop();
          for (const ws of Zs) "." !== ws && (".." === ws ? os.pop() : os.push(ws));
          return `url(${bs}${os.join("/")}${bs})`
        }))
      }
      var Hw, Tw, hw = new Map,
        Sw = 1,
        tw = new RegExp("[^a-z0-9-_:]");

      function Rw() {
        return Sw++
      }
      var Ww = !1,
        Vw = /^[^ \t\n\r\u000c]+/,
        Lw = /^[, \t\n\r\u000c]+/,
        pw = new WeakMap;

      function vw(ss, ws) {
        return ws && "" !== ws.trim() ? Yw(ss, ws) : ws
      }

      function Yw(ss, ws) {
        let Gs = pw.get(ss);
        if (Gs || (Gs = ss.createElement("a"), pw.set(ss, Gs)), ws) {
          if (ws.startsWith("blob:") || ws.startsWith("data:")) return ws
        } else ws = "";
        return Gs.setAttribute("href", ws), Gs.href
      }

      function aw(ss, ws) {
        return (null == ws ? void 0 : ws.maxBase64ImageLength) ? function(ss, ws) {
          return ws && ss.length > ws ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : ss
        }(ss, ws.maxBase64ImageLength) : ss
      }

      function fw(ss, ws, Gs, us, ns, cs) {
        if (!us) return us;
        if ("src" === Gs || "href" === Gs && ("use" !== ws || "#" !== us[0])) {
          if ("link" === ws && ns) {
            var Es;
            const ss = null === (Es = ns.sheet) || void 0 === Es ? void 0 : Es.href;
            if (ss) return ss
          }
          const Gs = vw(ss, us);
          if (Gs.startsWith("data:")) {
            if ("img" === ws && ns) {
              let ss = Gs;
              return ((null == cs ? void 0 : cs.type) || void 0 !== (null == cs ? void 0 : cs.quality)) && (ss = function(ss, ws, Gs, us) {
                if (1e5 > ws.length) return ws;
                if (!ss.complete || 0 === ss.naturalWidth) return ws;
                if (ss.naturalWidth > 4096 || ss.naturalHeight > 4096) return ws;
                const ns = hw.get(ws);
                if (ns && ns.type === Gs && ns.quality === us) return ns.result;
                try {
                  const ns = document.createElement("canvas");
                  ns.width = ss.naturalWidth, ns.height = ss.naturalHeight;
                  const cs = ns.getContext("2d");
                  if (!cs) return ws;
                  cs.drawImage(ss, 0, 0);
                  const Es = ns.toDataURL(Gs || "image/webp", null != us ? us : .4),
                    Ks = ws.length > Es.length ? Es : ws;
                  if (hw.size >= 10) {
                    const ss = hw.keys().next().value;
                    void 0 !== ss && hw.delete(ss)
                  }
                  return hw.set(ws, {
                    type: Gs,
                    quality: us,
                    result: Ks
                  }), Ks
                } catch (ss) {
                  return ws
                }
              }(ns, Gs, cs.type, cs.quality)), aw(ss, cs)
            }
            if ("image" === ws) return aw(Gs, cs)
          }
          return Gs
        }
        if ("xlink:href" === Gs && "#" !== us[0]) {
          const Gs = vw(ss, us);
          return "image" === ws && Gs.startsWith("data:") ? aw(Gs, cs) : Gs
        }
        return "background" !== Gs || "table" !== ws && "td" !== ws && "th" !== ws ? "srcset" === Gs ? function(ss, ws) {
          if ("" === ws.trim()) return ws;
          let Gs = 0;

          function us(ss) {
            let us;
            const ns = ss.exec(ws.substring(Gs));
            return ns ? (us = ns[0], Gs += us.length, us) : ""
          }
          const ns = [];
          for (; us(Lw), ws.length > Gs;) {
            let cs = us(Vw);
            if ("," === cs.slice(-1)) cs = vw(ss, cs.substring(0, cs.length - 1)), ns.push(cs);
            else {
              let us = "";
              cs = vw(ss, cs);
              let Es = !1;
              for (;;) {
                const ss = ws.charAt(Gs);
                if ("" === ss) {
                  ns.push((cs + us).trim());
                  break
                }
                if (Es) ")" === ss && (Es = !1);
                else {
                  if ("," === ss) {
                    Gs += 1, ns.push((cs + us).trim());
                    break
                  }
                  "(" === ss && (Es = !0)
                }
                us += ss, Gs += 1
              }
            }
          }
          return ns.join(", ")
        }(ss, us) : "style" === Gs ? Bw(us, Yw(ss)) : "object" === ws && "data" === Gs ? vw(ss, us) : us : vw(ss, us)
      }

      function Nw(ss, ws, Gs) {
        return ("video" === ss || "audio" === ss) && "autoplay" === gw(ws)
      }

      function Xw(ss) {
        return "string" == typeof ss && gw(ss).split(/\s+/).includes("stylesheet")
      }

      function Aw(ss, ws, Gs) {
        if (!ss) return !1;
        if (ss.nodeType !== ss.ELEMENT_NODE) return !!Gs && Aw(Os.parentNode(ss), ws, Gs);
        for (let us = ss.classList.length; us--;)
          if (ws.test(ss.classList[us])) return !0;
        return !!Gs && Aw(Os.parentNode(ss), ws, Gs)
      }

      function dw(ss, ws, Gs, us) {
        let ns;
        if (Kw(ss)) {
          if (ns = ss, !Os.childNodes(ns).length) return !1
        } else {
          if (null === Os.parentElement(ss)) return !1;
          ns = Os.parentElement(ss)
        }
        try {
          if ("string" == typeof ws) {
            if (us) {
              if (ns.closest(`.${ws}`)) return !0
            } else if (ns.classList.contains(ws)) return !0
          } else if (Aw(ns, ws, us)) return !0;
          if (Gs)
            if (us) {
              if (ns.closest(Gs)) return !0
            } else if (ns.matches(Gs)) return !0
        } catch (ss) {}
        return !1
      }

      function iw(ss, ws, Gs) {
        const us = ss.removeEventListener;
        "function" == typeof us && us.call(ss, ws, Gs)
      }
      var sG = new Map;

      function wG(ss, ws) {
        return Array.from(ss.styleSheets).find((ss => ss.href === ws))
      }

      function GG(ss) {
        return null == ss ? "" : ss.toLowerCase()
      }
      var uG = !1,
        nG = !1;

      function cG(ss, ws) {
        const {
          doc: Gs,
          mirror: us,
          blockClass: ns,
          blockSelector: cs,
          maskTextClass: Es,
          maskTextSelector: Ks,
          skipChild: bs = !1,
          inlineStylesheet: os = !0,
          maskInputOptions: Zs = {},
          maskTextFn: Us,
          maskInputFn: Ps,
          maskAllElementAttributes: qs = !1,
          maskAttributeFn: ks,
          slimDOMOptions: Qs,
          dataURLOptions: Ms = {},
          inlineImages: ls = !1,
          recordCanvas: Cs = !1,
          canvasMaskingConfigured: ms,
          onSerialize: gs,
          onIframeLoad: rs,
          iframeLoadTimeout: Ds = 5e3,
          onIframeListenerRegistered: ys,
          onStylesheetLoad: Fs,
          stylesheetLoadTimeout: zs = 5e3,
          keepIframeSrcFn: Is = () => !1,
          newlyAddedElement: es = !1,
          depth: Bs = 0,
          maxDepth: Hs = 50
        } = ws;
        let {
          needsMask: Ts
        } = ws, {
          preserveWhiteSpace: hs = !0
        } = ws;
        if (Bs >= Hs) return nG = !0, uG || (uG = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${Hs}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        Ts || (Ts = dw(ss, Es, Ks, void 0 === Ts)), Ss > 0 && (Ws.nodeCount += 1);
        const ts = function(ss, ws) {
          const {
            doc: Gs,
            mirror: us,
            blockClass: ns,
            blockSelector: cs,
            needsMask: Es,
            inlineStylesheet: Ks,
            maskInputOptions: bs = {},
            maskTextFn: os,
            maskInputFn: Zs,
            maskAllElementAttributes: Us = !1,
            maskAttributeFn: Ps,
            dataURLOptions: qs = {},
            inlineImages: ks,
            recordCanvas: Qs,
            canvasMaskingConfigured: Ms,
            keepIframeSrcFn: ls,
            newlyAddedElement: Cs = !1
          } = ws, ms = function(ss, ws) {
            if (!ws.hasNode(ss)) return;
            const Gs = ws.getId(ss);
            return 1 === Gs ? void 0 : Gs
          }(Gs, us);
          switch (ss.nodeType) {
            case ss.DOCUMENT_NODE:
              return "CSS1Compat" !== ss.compatMode ? {
                type: xs.Document,
                childNodes: [],
                compatMode: ss.compatMode
              } : {
                type: xs.Document,
                childNodes: []
              };
            case ss.DOCUMENT_TYPE_NODE:
              return {
                type: xs.DocumentType, name: ss.name, publicId: ss.publicId, systemId: ss.systemId, rootId: ms
              };
            case ss.ELEMENT_NODE:
              return function(ss, ws) {
                const {
                  doc: Gs,
                  blockClass: us,
                  blockSelector: ns,
                  inlineStylesheet: cs,
                  maskInputOptions: Es = {},
                  maskInputFn: Ks,
                  maskAllElementAttributes: bs = !1,
                  maskAttributeFn: os,
                  dataURLOptions: Zs = {},
                  inlineImages: Us,
                  recordCanvas: Ps,
                  canvasMaskingConfigured: qs,
                  keepIframeSrcFn: ks,
                  newlyAddedElement: Qs = !1,
                  rootId: Ms
                } = ws, ls = function(ss, ws, Gs) {
                  try {
                    if ("string" == typeof ws) {
                      if (ss.classList.contains(ws)) return !0
                    } else
                      for (let Gs = ss.classList.length; Gs--;)
                        if (ws.test(ss.classList[Gs])) return !0;
                    if (Gs) return ss.matches(Gs)
                  } catch (ss) {}
                  return !1
                }(ss, us, ns), Cs = function(ss) {
                  if (ss instanceof HTMLFormElement) return "form";
                  const ws = gw(ss.tagName);
                  return tw.test(ws) ? "div" : ws
                }(ss), ms = new Set;
                let gs = {};
                const rs = ss.attributes.length;
                for (let xs = 0; rs > xs; xs++) {
                  const ws = ss.attributes[xs];
                  Nw(Cs, ws.name) || (gs[ws.name] = fw(Gs, Cs, gw(ws.name), ws.value, ss, Zs))
                }
                if ("link" === Cs && cs && !ls && Xw(gs.rel)) {
                  let ws = ss.sheet;
                  if (!ws) {
                    const us = function(ss) {
                      return ss.href
                    }(ss);
                    us && (ws = wG(Gs, us), !ws && us.includes(".css")) && (ws = wG(Gs, window.location.origin + "/" + us.replace(window.location.href, "")))
                  }
                  let us = null;
                  ws && (ww(ws) ? Ss > 0 && (ps.push(ss), vs += 1) : us = Pw(ws)), us && (delete gs.rel, delete gs.href, gs._cssText = us)
                }
                var Ds;
                if ("style" === Cs && ss.sheet && !(ss.innerText || Os.textContent(ss) || "").trim().length) {
                  const ws = is((() => Pw(ss.sheet)));
                  ws && (gs._cssText = ws)
                }
                if ("input" === Cs || "textarea" === Cs || "select" === Cs) {
                  const ws = ss.value,
                    Gs = ss.checked;
                  "radio" !== gs.type && "checkbox" !== gs.type && "submit" !== gs.type && "button" !== gs.type && ws ? gs.value = mw({
                    element: ss,
                    type: Fw(ss),
                    tagName: Cs,
                    value: ws,
                    maskInputOptions: Es,
                    maskInputFn: Ks
                  }) : Gs && (gs.checked = Gs)
                }
                if ("option" === Cs && (ss.selected && !Es.select ? gs.selected = !0 : delete gs.selected), "dialog" === Cs && ss.open) {
                  try {
                    gs.rr_open_mode = ss.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (ss) {
                    gs.rr_open_mode = "modal", gs.ph_rr_could_not_detect_modal = !0
                  }
                  ms.add("rr_open_mode")
                }
                if ("canvas" === Cs && Ps && !(null == qs ? void 0 : qs())) try {
                  if ("2d" === ss.__context)(function(ss) {
                    const ws = ss.getContext("2d");
                    if (!ws) return !0;
                    for (let Gs = 0; ss.width > Gs; Gs += 50)
                      for (let us = 0; ss.height > us; us += 50) {
                        const ns = ws.getImageData,
                          cs = yw in ns ? ns[yw] : ns;
                        let Es;
                        try {
                          Es = cs.call(ws, Gs, us, Math.min(50, ss.width - Gs), Math.min(50, ss.height - us))
                        } catch (ss) {
                          return !1
                        }
                        if (new Uint32Array(Es.data.buffer).some((ss => 0 !== ss))) return !1
                      }
                    return !0
                  })(ss) || (gs.rr_dataURL = ss.toDataURL(Zs.type, Zs.quality));
                  else if (!("__context" in ss)) {
                    const ws = ss.toDataURL(Zs.type, Zs.quality),
                      us = Gs.createElement("canvas");
                    us.width = ss.width, us.height = ss.height, ws !== us.toDataURL(Zs.type, Zs.quality) && (gs.rr_dataURL = ws)
                  }
                } catch (ss) {
                  "SecurityError" === (null == (Ds = ss) ? void 0 : Ds.name) ? Ww || (Ww = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", Ds)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", Ds)
                }
                let ys, Fs = !1;
                if ("img" === Cs && Us) {
                  Hw || (Hw = Gs.createElement("canvas"), Tw = Hw.getContext("2d"));
                  const ws = ss,
                    us = ws.currentSrc || ws.getAttribute("src") || "<unknown-src>",
                    ns = ws.crossOrigin,
                    cs = (ws, Gs) => Fs ? Dw({
                      element: ss,
                      name: ws,
                      value: Gs,
                      maskAllElementAttributes: bs,
                      maskAttributeFn: os
                    }) : Gs,
                    Es = () => {
                      iw(ws, "load", Es);
                      try {
                        Hw.width = ws.naturalWidth, Hw.height = ws.naturalHeight, Tw.drawImage(ws, 0, 0);
                        const ss = Hw.toDataURL(Zs.type, Zs.quality);
                        gs.rr_dataURL = cs("rr_dataURL", ss)
                      } catch (ss) {
                        if ("anonymous" !== ws.crossOrigin) return ws.crossOrigin = "anonymous", void(ws.complete && 0 !== ws.naturalWidth ? Es() : ws.addEventListener("load", Es));
                        console.warn(`Cannot inline img src=${us}! Error: ${ss}`)
                      }
                      "anonymous" === ws.crossOrigin && (ns ? gs.crossOrigin = cs("crossOrigin", ns) : ws.removeAttribute("crossorigin"))
                    };
                  ws.complete && 0 !== ws.naturalWidth ? Es() : ws.addEventListener("load", Es)
                }
                if ("audio" === Cs || "video" === Cs) {
                  const ws = gs;
                  ws.rr_mediaState = ss.paused ? "paused" : "played", ms.add("rr_mediaState"), ws.rr_mediaCurrentTime = ss.currentTime, ws.rr_mediaPlaybackRate = ss.playbackRate, ws.rr_mediaMuted = ss.muted, ws.rr_mediaLoop = ss.loop, ws.rr_mediaVolume = ss.volume
                }
                if (Qs || (ss.scrollLeft && (gs.rr_scrollLeft = ss.scrollLeft), ss.scrollTop && (gs.rr_scrollTop = ss.scrollTop)), ls) {
                  var zs, Is, es;
                  const {
                    width: ws,
                    height: us,
                    left: ns,
                    top: cs
                  } = ss.getBoundingClientRect(), Es = null === (zs = Gs.defaultView) || void 0 === zs ? void 0 : zs.getComputedStyle(ss);
                  gs = {
                    class: gs.class,
                    rr_width: `${ws}px`,
                    rr_height: `${us}px`,
                    rr_left: `${Math.floor(ns+((null===(Is=Gs.defaultView)||void 0===Is?void 0:Is.scrollX)||0))}px`,
                    rr_top: `${Math.floor(cs+((null===(es=Gs.defaultView)||void 0===es?void 0:es.scrollY)||0))}px`
                  }, ms.add("rr_width"), ms.add("rr_height"), ms.add("rr_left"), ms.add("rr_top"), Es && (gs.rr_position = Es.position || "static", ms.add("rr_position"), Es.transform && "none" !== Es.transform && (gs.rr_transform = Es.transform, ms.add("rr_transform")), Es.display && Es.display.startsWith("inline") && (gs.rr_display = Es.display, ms.add("rr_display")))
                }
                if ("iframe" !== Cs || ks(gs.src) || (ss.contentDocument || (gs.rr_src = gs.src), delete gs.src), bs || os)
                  for (const [xs, Os] of Object.entries(gs)) "string" != typeof Os && null !== Os || (gs[xs] = Dw({
                    element: ss,
                    name: xs,
                    value: Os,
                    maskAllElementAttributes: bs,
                    maskAttributeFn: os,
                    isGenerated: ms.has(xs)
                  }));
                Fs = !0;
                try {
                  customElements.get(Cs) && (ys = !0)
                } catch (ss) {}
                return {
                  type: xs.Element,
                  tagName: Cs,
                  attributes: gs,
                  childNodes: [],
                  isSVG: (Bs = ss, Boolean("svg" === Bs.tagName || Bs.ownerSVGElement) || void 0),
                  needBlock: ls,
                  rootId: Ms,
                  isCustom: ys
                };
                var Bs
              }(ss, {
                doc: Gs,
                blockClass: ns,
                blockSelector: cs,
                inlineStylesheet: Ks,
                maskInputOptions: bs,
                maskInputFn: Zs,
                maskAllElementAttributes: Us,
                maskAttributeFn: Ps,
                dataURLOptions: qs,
                inlineImages: ks,
                recordCanvas: Qs,
                canvasMaskingConfigured: Ms,
                keepIframeSrcFn: ls,
                newlyAddedElement: Cs,
                rootId: ms
              });
            case ss.TEXT_NODE:
              return function(ss, ws) {
                const {
                  needsMask: Gs,
                  maskTextFn: us,
                  rootId: ns
                } = ws, cs = Os.parentNode(ss), Es = cs && cs.tagName;
                let Ks = Os.textContent(ss);
                const bs = "STYLE" === Es || void 0,
                  os = "SCRIPT" === Es || void 0;
                if (bs && Ks) {
                  try {
                    var Zs;
                    if (ss.nextSibling || ss.previousSibling);
                    else if (ww(cs.sheet));
                    else if (null === (Zs = cs.sheet) || void 0 === Zs ? void 0 : Zs.cssRules) {
                      const ss = Pw(cs.sheet);
                      ss && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(ss) && (Ks = ss)
                    }
                  } catch (ws) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${ws}`, ss)
                  }
                  Ks = Bw(Ks, Yw(ws.doc))
                }
                return os && (Ks = "SCRIPT_PLACEHOLDER"), !bs && !os && Ks && Gs && (Ks = us ? us(Ks, Os.parentElement(ss)) : Ks.replace(/[\S]/g, "*")), {
                  type: xs.Text,
                  textContent: Ks || "",
                  isStyle: bs,
                  rootId: ns
                }
              }(ss, {
                doc: Gs,
                needsMask: Es,
                maskTextFn: os,
                rootId: ms
              });
            case ss.CDATA_SECTION_NODE:
              return {
                type: xs.CDATA, textContent: "", rootId: ms
              };
            case ss.COMMENT_NODE:
              return {
                type: xs.Comment, textContent: Os.textContent(ss) || "", rootId: ms
              };
            default:
              return !1
          }
        }(ss, {
          doc: Gs,
          mirror: us,
          blockClass: ns,
          blockSelector: cs,
          needsMask: Ts,
          inlineStylesheet: os,
          maskInputOptions: Zs,
          maskTextFn: Us,
          maskInputFn: Ps,
          maskAllElementAttributes: qs,
          maskAttributeFn: ks,
          dataURLOptions: Ms,
          inlineImages: ls,
          recordCanvas: Cs,
          canvasMaskingConfigured: ms,
          keepIframeSrcFn: Is,
          newlyAddedElement: es
        });
        if (!ts) return console.warn(ss, "not serialized"), null;
        let Rs;
        Rs = us.hasNode(ss) ? us.getId(ss) : function(ss, ws) {
          if (ws.comment && ss.type === xs.Comment) return !0;
          if (ss.type === xs.Element) {
            if (ws.script && ("script" === ss.tagName || "link" === ss.tagName && ("preload" === ss.attributes.rel && "script" === ss.attributes.as || "modulepreload" === ss.attributes.rel) || "link" === ss.tagName && "prefetch" === ss.attributes.rel && "string" == typeof ss.attributes.href && "js" === function(ss) {
                var ws;
                let Gs;
                try {
                  Gs = new URL(ss, window.location.href)
                } catch (ss) {
                  return null
                }
                const us = Gs.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (ws = null == us ? void 0 : us[1]) && void 0 !== ws ? ws : null
              }(ss.attributes.href))) return !0;
            if (ws.headFavicon && ("link" === ss.tagName && "shortcut icon" === ss.attributes.rel || "meta" === ss.tagName && (GG(ss.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === GG(ss.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(GG(ss.attributes.rel))))) return !0;
            if ("meta" === ss.tagName) {
              if (ws.headMetaDescKeywords && GG(ss.attributes.name).match(/^description|keywords$/)) return !0;
              if (ws.headMetaSocial && (GG(ss.attributes.property).match(/^(og|twitter|fb):/) || GG(ss.attributes.name).match(/^(og|twitter):/) || "pinterest" === GG(ss.attributes.name))) return !0;
              if (ws.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(GG(ss.attributes.name))) return !0;
              if (ws.headMetaHttpEquiv && void 0 !== ss.attributes["http-equiv"]) return !0;
              if (ws.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(GG(ss.attributes.name)) || GG(ss.attributes.property).match(/^article:/) || GG(ss.attributes.property).match(/^product:/))) return !0;
              if (ws.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(GG(ss.attributes.name))) return !0
            }
          }
          return !1
        }(ts, Qs) || !hs && ts.type === xs.Text && !ts.isStyle && !ts.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Rw();
        const Vs = Object.assign(ts, {
          id: Rs
        });
        if (us.add(ss, Vs), -2 === Rs) return null;
        gs && gs(ss);
        let Ls = !bs;
        if (Vs.type === xs.Element) {
          Ls = Ls && !Vs.needBlock, delete Vs.needBlock;
          const ws = Os.shadowRoot(ss);
          ws && bw(ws) && (Vs.isShadowHost = !0)
        }
        if ((Vs.type === xs.Document || Vs.type === xs.Element) && Ls) {
          Qs.headWhitespace && Vs.type === xs.Element && "head" === Vs.tagName && (hs = !1);
          const ws = {
            doc: Gs,
            mirror: us,
            blockClass: ns,
            blockSelector: cs,
            needsMask: Ts,
            maskTextClass: Es,
            maskTextSelector: Ks,
            skipChild: bs,
            inlineStylesheet: os,
            maskInputOptions: Zs,
            maskTextFn: Us,
            maskInputFn: Ps,
            maskAllElementAttributes: qs,
            maskAttributeFn: ks,
            slimDOMOptions: Qs,
            dataURLOptions: Ms,
            inlineImages: ls,
            recordCanvas: Cs,
            canvasMaskingConfigured: ms,
            preserveWhiteSpace: hs,
            onSerialize: gs,
            onIframeLoad: rs,
            iframeLoadTimeout: Ds,
            onIframeListenerRegistered: ys,
            onStylesheetLoad: Fs,
            stylesheetLoadTimeout: zs,
            keepIframeSrcFn: Is,
            depth: Bs + 1,
            maxDepth: Hs
          };
          if (Vs.type === xs.Element && "textarea" === Vs.tagName && void 0 !== Vs.attributes.value);
          else
            for (const Gs of Array.from(Os.childNodes(ss))) {
              const ss = cG(Gs, ws);
              ss && Vs.childNodes.push(ss)
            }
          let es = null;
          if (Kw(ss) && (es = Os.shadowRoot(ss)))
            for (const ss of Array.from(Os.childNodes(es))) {
              const Gs = cG(ss, ws);
              Gs && (bw(es) && (Gs.isShadow = !0), Vs.childNodes.push(Gs))
            }
        }
        const Ys = Os.parentNode(ss);
        if (Ys && jw(Ys) && bw(Ys) && (Vs.isShadow = !0), Vs.type === xs.Element && "iframe" === Vs.tagName) {
          const ws = function(ss, ws, Gs) {
            const us = () => {},
              ns = ss.contentWindow;
            if (!ns) return us;
            let cs;
            try {
              cs = ns.document.readyState
            } catch (ss) {
              return us
            }
            const Es = () => ws();
            if ("complete" !== cs) {
              let us = !1,
                ns = null;
              const cs = () => {
                  us || (us = !0, null !== ns && (clearTimeout(ns), ns = null), iw(ss, "load", Ks), ss.addEventListener("load", Es), ws())
                },
                Ks = () => cs();
              return ns = setTimeout(cs, Gs), ss.addEventListener("load", Ks), () => {
                null !== ns && (clearTimeout(ns), ns = null), us ? iw(ss, "load", Es) : (us = !0, iw(ss, "load", Ks))
              }
            }
            const Ks = "about:blank";
            let bs;
            try {
              bs = ns.location.href
            } catch (ss) {
              return us
            }
            if (bs !== Ks || ss.src === Ks || "" === ss.src) {
              const Gs = setTimeout(ws, 0);
              return ss.addEventListener("load", Es), () => {
                clearTimeout(Gs), iw(ss, "load", Es)
              }
            }
            return ss.addEventListener("load", Es), () => {
              iw(ss, "load", Es)
            }
          }(ss, (() => {
            const ws = ss.contentDocument;
            if (ws && rs) {
              const Gs = cG(ws, {
                doc: ws,
                mirror: us,
                blockClass: ns,
                blockSelector: cs,
                needsMask: Ts,
                maskTextClass: Es,
                maskTextSelector: Ks,
                skipChild: !1,
                inlineStylesheet: os,
                maskInputOptions: Zs,
                maskTextFn: Us,
                maskInputFn: Ps,
                maskAllElementAttributes: qs,
                maskAttributeFn: ks,
                slimDOMOptions: Qs,
                dataURLOptions: Ms,
                inlineImages: ls,
                recordCanvas: Cs,
                canvasMaskingConfigured: ms,
                preserveWhiteSpace: hs,
                onSerialize: gs,
                onIframeLoad: rs,
                iframeLoadTimeout: Ds,
                onIframeListenerRegistered: ys,
                onStylesheetLoad: Fs,
                stylesheetLoadTimeout: zs,
                keepIframeSrcFn: Is,
                depth: Bs + 1,
                maxDepth: Hs
              });
              Gs && rs(ss, Gs)
            }
          }), Ds);
          null == ys || ys(ss, ws)
        }
        return Vs.type === xs.Element && "link" === Vs.tagName && Xw(Vs.attributes.rel) && function(ws, bs, xs) {
          if (sG.has(ws)) return;
          let ys;
          try {
            ys = ws.sheet
          } catch (ss) {
            return
          }
          if (ys) return;
          const Os = new AbortController;
          let es = !1;
          const Ss = () => {
              if (!es) {
                es = !0;
                try {
                  (() => {
                    if (Fs) {
                      const ws = cG(ss, {
                        doc: Gs,
                        mirror: us,
                        blockClass: ns,
                        blockSelector: cs,
                        needsMask: Ts,
                        maskTextClass: Es,
                        maskTextSelector: Ks,
                        skipChild: !1,
                        inlineStylesheet: os,
                        maskInputOptions: Zs,
                        maskTextFn: Us,
                        maskInputFn: Ps,
                        maskAllElementAttributes: qs,
                        maskAttributeFn: ks,
                        slimDOMOptions: Qs,
                        dataURLOptions: Ms,
                        inlineImages: ls,
                        recordCanvas: Cs,
                        canvasMaskingConfigured: ms,
                        preserveWhiteSpace: hs,
                        onSerialize: gs,
                        onIframeLoad: rs,
                        iframeLoadTimeout: Ds,
                        onStylesheetLoad: Fs,
                        stylesheetLoadTimeout: zs,
                        keepIframeSrcFn: Is,
                        depth: Bs,
                        maxDepth: Hs
                      });
                      ws && Fs(ss, ws)
                    }
                  })()
                } finally {
                  sG.delete(ws), Os.abort()
                }
              }
            },
            ts = setTimeout(Ss, xs);
          Os.signal.addEventListener("abort", (() => clearTimeout(ts)), {
            once: !0
          }), ws.addEventListener("load", Ss, {
            signal: Os.signal,
            once: !0
          }), sG.set(ws, Os)
        }(ss, 0, zs), Vs
      }

      function EG(ss) {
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
      var JG = class ss {
        constructor() {
          Jw(this, "parentElement", null), Jw(this, "parentNode", null), Jw(this, "ownerDocument", void 0), Jw(this, "firstChild", null), Jw(this, "lastChild", null), Jw(this, "previousSibling", null), Jw(this, "nextSibling", null), Jw(this, "ELEMENT_NODE", 1), Jw(this, "TEXT_NODE", 3), Jw(this, "nodeType", void 0), Jw(this, "nodeName", void 0), Jw(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const ss = [];
          let ws = this.firstChild;
          for (; ws;) ss.push(ws), ws = ws.nextSibling;
          return ss
        }
        contains(ws) {
          if (!(ws instanceof ss)) return !1;
          if (ws.ownerDocument !== this.ownerDocument) return !1;
          if (ws === this) return !0;
          for (; ws.parentNode;) {
            if (ws.parentNode === this) return !0;
            ws = ws.parentNode
          }
          return !1
        }
        appendChild(ss) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(ss, ws) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(ss) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function KG(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const us = {
          capture: !0,
          passive: !0
        };
        return Gs.addEventListener(ss, ws, us), () => jG(Gs, ss, ws, us)
      }

      function jG(ss, ws, Gs, us) {
        bG((() => {
          const ns = ss.removeEventListener;
          "function" == typeof ns && (void 0 !== us ? ns.call(ss, ws, Gs, us) : ns.call(ss, ws, Gs))
        }))
      }

      function bG(ss) {
        try {
          ss()
        } catch (ss) {
          if (!(ss instanceof DOMException && "SecurityError" === ss.name)) throw ss
        }
      }

      function oG(ss) {
        ss.forEach((ss => {
          if ("function" == typeof ss) try {
            ss()
          } catch (ss) {}
        }))
      }
      var ZG = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        UG = {
          map: {},
          getId: () => (console.warn(ZG), -1),
          WEs: () => (console.warn(ZG), null),
          removeNodeFromMap() {
            console.warn(ZG)
          },
          has: () => (console.warn(ZG), !1),
          reset() {
            console.warn(ZG)
          }
        };

      function PG(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          us = null,
          ns = 0;
        return function() {
          for (var cs = arguments.length, Es = new Array(cs), Ks = 0; Ks < cs; Ks++) Es[Ks] = arguments[Ks];
          const bs = Date.now();
          ns || !1 !== Gs.leading || (ns = bs);
          const os = ws - (bs - ns),
            Zs = this;
          0 >= os || os > ws ? (us && (clearTimeout(us), us = null), ns = bs, ss.apply(Zs, Es)) : us || !1 === Gs.trailing || (us = setTimeout((() => {
            ns = !1 === Gs.leading ? 0 : Date.now(), us = null, ss.apply(Zs, Es)
          }), os))
        }
      }

      function xG(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const cs = ns.Object.getOwnPropertyDescriptor(ss, ws),
          Es = () => xG(ss, ws, cs || {}, !0);
        if (us) return ns.Object.defineProperty(ss, ws, Gs), Es;
        const Ks = function(ss) {
          let ws = "function" == typeof ss.setTimeout ? ss.setTimeout : void 0;
          try {
            var Gs, us;
            const ns = null === (Gs = ss.Zone) || void 0 === Gs || null === (us = Gs.__symbol__) || void 0 === us ? void 0 : us.call(Gs, "setTimeout"),
              cs = ns ? ss[ns] : void 0;
            "function" == typeof cs && (ws = cs)
          } catch (ss) {}
          if (!ws) return () => {};
          const ns = ws;
          return ws => {
            try {
              ns.call(ss, ws, 0)
            } catch (ss) {}
          }
        }(ns);
        return ns.Object.defineProperty(ss, ws, {
          set(ss) {
            if (Ks((() => {
                try {
                  Gs.set.call(this, ss)
                } catch (ss) {}
              })), cs && cs.set) {
              if (cs.get) try {
                cs.get.call(this)
              } catch (ss) {
                return
              }
              cs.set.call(this, ss)
            }
          }
        }), Es
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (UG = new Proxy(UG, {
        get: (ss, ws, Gs) => ("map" === ws && console.warn(ZG), Reflect.get(ss, ws, Gs))
      }));
      var qG = Date.now;

      function kG(ss) {
        var ws, Gs, us, ns;
        const cs = ss.document;
        return {
          left: cs.scrollingElement ? cs.scrollingElement.scrollLeft : void 0 !== ss.pageXOffset ? ss.pageXOffset : cs.documentElement.scrollLeft || (null == cs ? void 0 : cs.body) && (null === (ws = Os.parentElement(cs.body)) || void 0 === ws ? void 0 : ws.scrollLeft) || (null == cs || null === (Gs = cs.body) || void 0 === Gs ? void 0 : Gs.scrollLeft) || 0,
          top: cs.scrollingElement ? cs.scrollingElement.scrollTop : void 0 !== ss.pageYOffset ? ss.pageYOffset : (null == cs ? void 0 : cs.documentElement.scrollTop) || (null == cs ? void 0 : cs.body) && (null === (us = Os.parentElement(cs.body)) || void 0 === us ? void 0 : us.scrollTop) || (null == cs || null === (ns = cs.body) || void 0 === ns ? void 0 : ns.scrollTop) || 0
        }
      }

      function QG() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function MG() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function lG(ss) {
        return ss ? ss.nodeType === ss.ELEMENT_NODE ? ss : Os.parentElement(ss) : null
      }

      function CG(ss, ws, Gs, us) {
        if (!ss) return !1;
        const ns = lG(ss);
        if (!ns) return !1;
        try {
          if ("string" == typeof ws) {
            if (ns.classList.contains(ws)) return !0;
            if (us && null !== ns.closest("." + ws)) return !0
          } else if (Aw(ns, ws, us)) return !0
        } catch (ss) {}
        if (Gs) {
          if (ns.matches(Gs)) return !0;
          if (us && null !== ns.closest(Gs)) return !0
        }
        return !1
      }

      function mG(ss, ws, Gs) {
        return !("TITLE" !== ss.tagName || !Gs.headTitleMutations) || -2 === ws.getId(ss)
      }

      function gG(ss, ws) {
        if (jw(ss)) return !1;
        const Gs = ws.getId(ss);
        if (!ws.has(Gs)) return !0;
        const us = Os.parentNode(ss);
        return (!us || us.nodeType !== ss.DOCUMENT_NODE) && (!us || gG(us, ws))
      }

      function rG(ss) {
        return Boolean(ss.changedTouches)
      }

      function DG(ss, ws) {
        return Boolean("IFRAME" === ss.nodeName && ws.getMeta(ss))
      }

      function yG(ss, ws) {
        return Boolean("LINK" === ss.nodeName && ss.nodeType === ss.ELEMENT_NODE && ss.getAttribute && "stylesheet" === ss.getAttribute("rel") && ws.getMeta(ss))
      }

      function FG(ss) {
        return !!ss && (ss instanceof JG && "shadowRoot" in ss ? Boolean(ss.shadowRoot) : Boolean(Os.shadowRoot(ss)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (qG = () => (new Date).getTime());
      var zG = class {
        constructor() {
          Jw(this, "id", 1), Jw(this, "styleIDMap", new WeakMap), Jw(this, "idStyleMap", new Map)
        }
        getId(ss) {
          var ws;
          return null !== (ws = this.styleIDMap.get(ss)) && void 0 !== ws ? ws : -1
        }
        has(ss) {
          return this.styleIDMap.has(ss)
        }
        add(ss, ws) {
          if (this.has(ss)) return this.getId(ss);
          let Gs;
          return Gs = void 0 === ws ? this.id++ : ws, this.styleIDMap.set(ss, Gs), this.idStyleMap.set(Gs, ss), Gs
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

      function OG(ss) {
        var ws;
        let Gs = null;
        return "getRootNode" in ss && (null === (ws = Os.getRootNode(ss)) || void 0 === ws ? void 0 : ws.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Os.host(Os.getRootNode(ss)) && (Gs = Os.host(Os.getRootNode(ss))), Gs
      }

      function IG(ss) {
        const ws = ss.ownerDocument;
        if (!ws) return !1;
        if (Os.contains(ws, ss)) return !0;
        const Gs = Os.isConnected(ss);
        return "boolean" == typeof Gs ? Gs : function(ss) {
          const ws = ss.ownerDocument;
          if (!ws) return !1;
          const Gs = function(ss) {
            let ws, Gs = ss;
            for (; ws = OG(Gs);) Gs = ws;
            return Gs
          }(ss);
          return Os.contains(ws, Gs)
        }(ss)
      }

      function eG(ss) {
        return "__ln" in ss
      }
      var BG, HG = class {
          constructor() {
            Jw(this, "length", 0), Jw(this, "head", null), Jw(this, "tail", null)
          }
          get(ss) {
            if (ss >= this.length) throw new Error("Position outside of list range");
            let ws = this.head;
            for (let Gs = 0; ss > Gs; Gs++) ws = (null == ws ? void 0 : ws.next) || null;
            return ws
          }
          addNode(ss) {
            const ws = {
              value: ss,
              previous: null,
              next: null
            };
            if (ss.__ln = ws, ss.previousSibling && eG(ss.previousSibling)) {
              const Gs = ss.previousSibling.__ln.next;
              ws.next = Gs, ws.previous = ss.previousSibling.__ln, ss.previousSibling.__ln.next = ws, Gs && (Gs.previous = ws)
            } else if (ss.nextSibling && eG(ss.nextSibling) && ss.nextSibling.__ln.previous) {
              const Gs = ss.nextSibling.__ln.previous;
              ws.previous = Gs, ws.next = ss.nextSibling.__ln, ss.nextSibling.__ln.previous = ws, Gs && (Gs.next = ws)
            } else this.head && (this.head.previous = ws), ws.next = this.head, this.head = ws;
            null === ws.next && (this.tail = ws), this.length++
          }
          removeNode(ss) {
            const ws = ss.__ln;
            this.head && (ws.previous ? (ws.previous.next = ws.next, ws.next ? ws.next.previous = ws.previous : this.tail = ws.previous) : (this.head = ws.next, this.head ? this.head.previous = null : this.tail = null), ss.__ln && delete ss.__ln, this.length--)
          }
        },
        TG = (ss, ws) => `${ss}@${ws}`,
        hG = class {
          constructor() {
            Jw(this, "frozen", !1), Jw(this, "locked", !1), Jw(this, "texts", []), Jw(this, "attributes", []), Jw(this, "attributeMap", new WeakMap), Jw(this, "generatedAttributes", new WeakMap), Jw(this, "removes", []), Jw(this, "mapRemoves", new Set), Jw(this, "movedMap", {}), Jw(this, "addedSet", new Set), Jw(this, "movedSet", new Set), Jw(this, "droppedSet", new Set), Jw(this, "removesSubTreeCache", new Set), Jw(this, "mutationCb", void 0), Jw(this, "blockClass", void 0), Jw(this, "blockSelector", void 0), Jw(this, "maskTextClass", void 0), Jw(this, "maskTextSelector", void 0), Jw(this, "inlineStylesheet", void 0), Jw(this, "maskInputOptions", void 0), Jw(this, "maskTextFn", void 0), Jw(this, "maskInputFn", void 0), Jw(this, "maskAllElementAttributes", void 0), Jw(this, "maskAttributeFn", void 0), Jw(this, "keepIframeSrcFn", void 0), Jw(this, "recordCanvas", void 0), Jw(this, "canvasMaskingConfigured", void 0), Jw(this, "inlineImages", void 0), Jw(this, "slimDOMOptions", void 0), Jw(this, "dataURLOptions", void 0), Jw(this, "doc", void 0), Jw(this, "mirror", void 0), Jw(this, "iframeManager", void 0), Jw(this, "stylesheetManager", void 0), Jw(this, "shadowDomManager", void 0), Jw(this, "canvasManager", void 0), Jw(this, "processedNodeManager", void 0), Jw(this, "unattachedDoc", void 0), Jw(this, "canvasManagerReleased", !1), Jw(this, "processMutations", (ss => {
              ss.forEach(this.processMutation), this.emit()
            })), Jw(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const ss = Is(),
                ws = Ts();
              try {
                this.processBufferedMutations()
              } finally {
                Gs = Is() - ss, us = ws, Ss > 0 || hs(Gs, null != us ? us : es) || Gs > as.slowestBatchMs && (as.slowestBatchMs = Gs)
              }
              var Gs, us
            })), Jw(this, "processBufferedMutations", (() => {
              const ss = [],
                ws = new Set,
                Gs = new HG,
                us = ss => {
                  let ws = ss,
                    Gs = -2;
                  for (; - 2 === Gs;) ws = ws && ws.nextSibling, Gs = ws && this.mirror.getId(ws);
                  return Gs
                };
              let ns;
              const cs = cs => {
                var Es;
                const Ks = Os.parentNode(cs);
                if (!Ks || !IG(cs) || "TEXTAREA" === Ks.tagName) return;
                if (this.isBlockedAtEmission(Ks)) return;
                const bs = jw(Ks) ? this.mirror.getId(OG(cs)) : this.mirror.getId(Ks),
                  os = us(cs);
                if (-1 === bs || -1 === os) return Gs.addNode(cs);
                null !== (Es = ns) && void 0 !== Es || (ns = {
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
                    DG(ss, this.mirror) && this.iframeManager.addIframe(ss), yG(ss, this.mirror) && this.stylesheetManager.trackLinkElement(ss), FG(ss) && !CG(ss, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(Os.shadowRoot(ss), this.doc)
                  },
                  onIframeLoad: (ss, ws) => {
                    this.iframeManager.attachIframe(ss, ws), this.shadowDomManager.observeAttachShadow(ss)
                  },
                  onIframeListenerRegistered: (ss, ws) => {
                    this.iframeManager.registerLoadListenerDisposer(ss, ws)
                  },
                  onStylesheetLoad: (ss, ws) => {
                    this.stylesheetManager.attachLinkElement(ss, ws)
                  }
                });
                const Zs = cG(cs, ns);
                Zs && (ss.push({
                  parentId: bs,
                  nextId: os,
                  node: Zs
                }), ws.add(Zs.id))
              };
              for (const bs of this.mapRemoves) this.mapRemoves.delete(bs), this.mirror.removeNodeFromMap(bs);
              for (const bs of this.movedSet) tG(this.removesSubTreeCache, bs) && !this.movedSet.has(Os.parentNode(bs)) || cs(bs);
              for (const bs of this.addedSet) RG(this.droppedSet, bs) || tG(this.removesSubTreeCache, bs) ? RG(this.movedSet, bs) ? cs(bs) : this.droppedSet.add(bs) : cs(bs);
              let Es = null;
              for (; Gs.length;) {
                let ss = null;
                if (Es) {
                  const ws = this.mirror.getId(Os.parentNode(Es.value)),
                    Gs = us(Es.value); - 1 !== ws && -1 !== Gs && (ss = Es)
                }
                if (!ss) {
                  let ws = Gs.tail;
                  for (; ws;) {
                    const Gs = ws;
                    if (ws = ws.previous, Gs) {
                      const ws = this.mirror.getId(Os.parentNode(Gs.value));
                      if (-1 === us(Gs.value)) continue;
                      if (-1 !== ws) {
                        ss = Gs;
                        break
                      } {
                        const ws = Os.parentNode(Gs.value);
                        if (ws && ws.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const us = Os.host(ws);
                          if (-1 !== this.mirror.getId(us)) {
                            ss = Gs;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!ss) {
                  for (; Gs.head;) Gs.removeNode(Gs.head.value);
                  break
                }
                Es = ss.previous, Gs.removeNode(ss.value), cs(ss.value)
              }
              const Ks = {
                texts: this.texts.filter((ss => !this.isBlockedAtEmission(ss.node))).map((ss => {
                  const ws = ss.node,
                    Gs = Os.parentNode(ws);
                  return Gs && "TEXTAREA" === Gs.tagName && this.genTextAreaValueMutation(Gs), {
                    id: this.mirror.getId(ws),
                    value: ss.value
                  }
                })).filter((ss => !ws.has(ss.id))).filter((ss => this.mirror.has(ss.id))),
                attributes: this.attributes.filter((ss => !this.isBlockedAtEmission(ss.node))).map((ss => {
                  const {
                    attributes: ws
                  } = ss;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof ws.style) {
                    const Gs = JSON.stringify(ss.styleDiff),
                      us = JSON.stringify(ss._unchangedStyles);
                    ws.style.length > Gs.length && (Gs + us).split("var(").length === ws.style.split("var(").length && (ws.style = ss.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [us, ns] of Object.entries(ws))
                      if ("string" == typeof ns || null === ns) {
                        var Gs;
                        ws[us] = Dw({
                          element: ss.node,
                          name: us,
                          value: ns,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (Gs = this.generatedAttributes.get(ss.node)) || void 0 === Gs ? void 0 : Gs.has(us)
                        })
                      } return {
                    id: this.mirror.getId(ss.node),
                    attributes: ws
                  }
                })).filter((ss => !ws.has(ss.id))).filter((ss => this.mirror.has(ss.id))),
                removes: this.removes,
                adds: ss
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (Ks.texts.length || Ks.attributes.length || Ks.removes.length || Ks.adds.length) && this.mutationCb(Ks)
            })), Jw(this, "bufferBelongsToIframe", (ss => this.doc === ss.contentDocument)), Jw(this, "genTextAreaValueMutation", (ss => {
              let ws = this.attributeMap.get(ss);
              ws || (ws = {
                node: ss,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(ws), this.attributeMap.set(ss, ws));
              const Gs = Array.from(Os.childNodes(ss), (ss => Os.textContent(ss) || "")).join("");
              ws.attributes.value = mw({
                element: ss,
                maskInputOptions: this.maskInputOptions,
                tagName: ss.tagName,
                type: Fw(ss),
                value: Gs,
                maskInputFn: this.maskInputFn
              })
            })), Jw(this, "processMutation", (ss => {
              if (!mG(ss.target, this.mirror, this.slimDOMOptions)) switch (ss.type) {
                case "characterData": {
                  const ws = Os.textContent(ss.target);
                  CG(ss.target, this.blockClass, this.blockSelector, !1) || ws === ss.oldValue || this.texts.push({
                    value: dw(ss.target, this.maskTextClass, this.maskTextSelector, !0) && ws ? this.maskTextFn ? this.maskTextFn(ws, lG(ss.target)) : ws.replace(/[\S]/g, "*") : ws,
                    node: ss.target
                  });
                  break
                }
                case "attributes": {
                  var ws;
                  const us = ss.target,
                    ns = gw(us.tagName),
                    cs = ss.attributeName,
                    Es = null !== (ws = ss.attributeNamespace) && void 0 !== ws ? ws : null;
                  let Ks = function(ss, ws, Gs) {
                      if (!Gs) return ws;
                      const us = ss.getAttributeNodeNS(Gs, ws);
                      if (us) return us.name;
                      if ("http://www.w3.org/1999/xlink" === Gs) return `xlink:${ws}`;
                      if ("http://www.w3.org/XML/1998/namespace" === Gs) return `xml:${ws}`;
                      if ("http://www.w3.org/2000/xmlns/" === Gs) return "xmlns" === ws ? ws : `xmlns:${ws}`;
                      const ns = ss.lookupPrefix(Gs);
                      return ns ? `${ns}:${ws}` : ws
                    }(us, cs, Es),
                    bs = Es ? us.getAttributeNS(Es, cs) : ss.target.getAttribute(cs);
                  if ("value" === Ks) {
                    const ss = us,
                      ws = Fw(ss);
                    bs = mw({
                      element: ss,
                      maskInputOptions: this.maskInputOptions,
                      tagName: us.tagName,
                      type: ws,
                      value: bs,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (CG(ss.target, this.blockClass, this.blockSelector, !1) || bs === ss.oldValue) return;
                  let os = this.attributeMap.get(ss.target);
                  const Zs = "iframe" === ns && "src" === Ks;
                  if (Zs && !this.keepIframeSrcFn(bs) && us.contentDocument) return;
                  if ("type" === Ks && "input" === ns && "password" === (ss.oldValue || "").toLowerCase() && us.setAttribute("data-rr-is-password", "true"), !Nw(ns, Ks)) {
                    var Gs;
                    os || (os = {
                      node: ss.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(os), this.attributeMap.set(ss.target, os));
                    const ws = fw(this.doc, ns, gw(Ks), bs, us, this.dataURLOptions);
                    if (Zs && !this.keepIframeSrcFn(bs) && (Ks = "rr_src"), os.attributes[Ks] = ws, null === (Gs = this.generatedAttributes.get(ss.target)) || void 0 === Gs || Gs.delete(Ks), "style" === Ks) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (ss) {
                        this.unattachedDoc = this.doc
                      }
                      const ws = this.unattachedDoc.createElement("span"),
                        Gs = us.style;
                      ss.oldValue && (ws.style.cssText = ss.oldValue);
                      for (const ss of Array.from(Gs)) {
                        const us = Gs.getPropertyValue(ss),
                          ns = Gs.getPropertyPriority(ss);
                        us !== ws.style.getPropertyValue(ss) || ns !== ws.style.getPropertyPriority(ss) ? os.styleDiff[ss] = "" === ns ? us : [us, ns] : os._unchangedStyles[ss] = [us, ns]
                      }
                      for (const ss of Array.from(ws.style)) "" === Gs.getPropertyValue(ss) && (os.styleDiff[ss] = !1)
                    } else if ("open" === Ks && "dialog" === ns) {
                      os.attributes.rr_open_mode = us.matches("dialog:modal") ? "modal" : "non-modal";
                      let ws = this.generatedAttributes.get(ss.target);
                      ws || (ws = new Set, this.generatedAttributes.set(ss.target, ws)), ws.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (CG(ss.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === ss.target.tagName) return void this.genTextAreaValueMutation(ss.target);
                  ss.addedNodes.forEach((ws => this.genAdds(ws, ss.target))), ss.removedNodes.forEach((ws => {
                    const Gs = this.mirror.getId(ws),
                      us = jw(ss.target) ? this.mirror.getId(Os.host(ss.target)) : this.mirror.getId(ss.target);
                    CG(ss.target, this.blockClass, this.blockSelector, !1) || mG(ws, this.mirror, this.slimDOMOptions) || ! function(ss, ws) {
                      return -1 !== ws.getId(ss)
                    }(ws, this.mirror) || (this.addedSet.has(ws) ? (SG(this.addedSet, ws), this.droppedSet.add(ws)) : this.addedSet.has(ss.target) && -1 === Gs || gG(ss.target, this.mirror) || (this.movedSet.has(ws) && this.movedMap[TG(Gs, us)] ? SG(this.movedSet, ws) : (this.removes.push({
                      parentId: us,
                      id: Gs,
                      isShadow: !(!jw(ss.target) || !bw(ss.target)) || void 0
                    }), function(ss, ws) {
                      const Gs = [ss];
                      for (; Gs.length;) {
                        const ss = Gs.pop();
                        ws.has(ss) || (ws.add(ss), Os.childNodes(ss).forEach((ss => Gs.push(ss))))
                      }
                    }(ws, this.removesSubTreeCache))), this.mapRemoves.add(ws))
                  }))
              }
            })), Jw(this, "genAdds", ((ss, ws) => {
              if (!this.processedNodeManager.inOtherBuffer(ss, this)) {
                if (this.addedSet.has(ss)) return this.addedSet.delete(ss), void this.addedSet.add(ss);
                if (!this.movedSet.has(ss)) {
                  if (this.mirror.hasNode(ss)) {
                    if (mG(ss, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(ss);
                    let Gs = null;
                    ws && this.mirror.hasNode(ws) && (Gs = this.mirror.getId(ws)), Gs && -1 !== Gs && (this.movedMap[TG(this.mirror.getId(ss), Gs)] = !0)
                  } else this.addedSet.add(ss), this.droppedSet.delete(ss);
                  if (!CG(ss, this.blockClass, this.blockSelector, !1)) {
                    if (ss.nodeType === ss.TEXT_NODE) return;
                    const ws = Os.childNodes(ss);
                    for (let ss = 0, Gs = ws.length; Gs > ss; ss++) {
                      const Gs = ws[ss];
                      Gs && this.genAdds(Gs)
                    }
                    if (FG(ss)) {
                      const ws = Os.childNodes(Os.shadowRoot(ss));
                      for (let Gs = 0, us = ws.length; us > Gs; Gs++) {
                        const us = ws[Gs];
                        us && (this.processedNodeManager.add(us, this), this.genAdds(us, ss))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(ss) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((ws => {
              this[ws] = ss[ws]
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
            const ws = this.blockClass,
              Gs = ws && "string" != typeof ws && (ws.global || ws.sticky) ? new RegExp(ws) : null;
            for (; ss;) {
              if (Gs && (Gs.lastIndex = 0), CG(ss, Gs || ws, this.blockSelector, !0)) return !0;
              const us = "getRootNode" in ss ? Os.getRootNode(ss) : null;
              ss = (null == us ? void 0 : us.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? Os.host(us) : null
            }
            return !1
          }
        };

      function SG(ss, ws) {
        const Gs = [ws];
        for (; Gs.length;) {
          const ws = Gs.pop();
          if (ss.delete(ws), ws.nodeType === ws.TEXT_NODE) continue;
          const us = Os.childNodes(ws);
          for (let ss = 0, ns = us.length; ns > ss; ss++) {
            const ws = us[ss];
            ws && Gs.push(ws)
          }
        }
      }

      function tG(ss, ws, Gs) {
        return 0 !== ss.size && function(ss, ws) {
          const Gs = Os.parentNode(ws);
          return !!Gs && ss.has(Gs)
        }(ss, ws)
      }

      function RG(ss, ws) {
        if (0 === ss.size) return !1;
        let Gs = Os.parentNode(ws);
        for (; Gs;) {
          if (ss.has(Gs)) return !0;
          Gs = Os.parentNode(Gs)
        }
        return !1
      }
      var WG = function(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return BG ? function() {
            try {
              return ss(...arguments)
            } catch (ss) {
              if (BG && !0 === BG(ss, ws)) return;
              throw ss
            }
          } : ss
        },
        VG = [];

      function LG(ss) {
        try {
          if ("composedPath" in ss) {
            const ws = ss.composedPath();
            if (ws.length) return ws[0]
          } else if ("path" in ss && ss.path.length) return ss.path[0]
        } catch (ss) {}
        return ss && ss.target
      }

      function pG(ss, ws) {
        const Gs = new hG;
        let us;
        Gs.init(ss);
        try {
          us = new(Fs())(WG(Gs.processMutations.bind(Gs)));
          const ns = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return ss.attributeFilter && ss.attributeFilter.length > 0 && (ns.attributeFilter = ss.attributeFilter), us.observe(ws, ns), VG.push(Gs), {
            observer: us,
            buffer: Gs
          }
        } catch (ss) {
          try {
            null == us || us.disconnect(), Gs.destroy(), Gs.reset()
          } catch (ss) {}
          throw ss
        }
      }

      function vG(ss) {
        let {
          scrollCb: ws,
          doc: Gs,
          mirror: us,
          blockClass: ns,
          blockSelector: cs,
          sampling: Es
        } = ss;
        const Ks = new Map,
          bs = ss => {
            const Es = LG(ss);
            if (!Es || CG(Es, ns, cs, !0)) return;
            const bs = us.getId(Es);
            let os, Zs;
            if (Es === Gs && Gs.defaultView) {
              const ss = kG(Gs.defaultView);
              os = ss.left, Zs = ss.top
            } else os = Es.scrollLeft, Zs = Es.scrollTop;
            const Us = `${os},${Zs}`;
            Ks.get(bs) !== Us && (Ks.set(bs, Us), ws({
              id: bs,
              x: os,
              y: Zs
            }))
          },
          os = [KG("scroll", WG(PG(WG((ss => bs(ss))), Es.scroll || 100)), Gs)];
        return "onscrollend" in Gs && os.push(KG("scrollend", WG(bs), Gs)), () => os.forEach((ss => ss()))
      }

      function YG(ss, ws) {
        for (let Gs = VG.length - 1; Gs >= 0; Gs--) {
          const us = VG[Gs];
          if (!us) continue;
          let ns = us.bufferBelongsToIframe(ss);
          !ns && ws && ws.has(us.bufferDoc()) && (ns = !0), ns && (us.reset(), VG.splice(Gs, 1))
        }
      }
      var aG = ["INPUT", "TEXTAREA", "SELECT"],
        fG = new WeakMap;

      function NG(ss) {
        return function ss(ws, Gs) {
          if (su("CSSGroupingRule") && ws.parentRule instanceof CSSGroupingRule || su("CSSMediaRule") && ws.parentRule instanceof CSSMediaRule || su("CSSSupportsRule") && ws.parentRule instanceof CSSSupportsRule || su("CSSConditionRule") && ws.parentRule instanceof CSSConditionRule) {
            const us = Array.from(ws.parentRule.cssRules).indexOf(ws);
            return Gs.unshift(us), ss(ws.parentRule, Gs)
          }
          if (ws.parentStyleSheet) {
            const ss = Array.from(ws.parentStyleSheet.cssRules).indexOf(ws);
            Gs.unshift(ss)
          }
          return Gs
        }(ss, [])
      }

      function XG(ss, ws, Gs) {
        let us, ns;
        return ss ? (ss.ownerNode ? us = ws.getId(ss.ownerNode) : ns = Gs.getId(ss), {
          styleId: ns,
          id: us
        }) : {}
      }

      function AG(ss, ws) {
        let {
          mirror: Gs,
          stylesheetManager: us
        } = ss;
        var ns, cs;
        let Es = null;
        Es = Gs.getId("#document" === ws.nodeName ? ws : Os.host(ws));
        const Ks = "#document" === ws.nodeName ? null === (ns = ws.defaultView) || void 0 === ns ? void 0 : ns.Document : null === (cs = ws.ownerDocument) || void 0 === cs || null === (cs = cs.defaultView) || void 0 === cs ? void 0 : cs.ShadowRoot,
          bs = (null == Ks ? void 0 : Ks.prototype) ? Object.getOwnPropertyDescriptor(null == Ks ? void 0 : Ks.prototype, "adoptedStyleSheets") : void 0;
        return null !== Es && -1 !== Es && Ks && bs ? (Object.defineProperty(ws, "adoptedStyleSheets", {
          configurable: bs.configurable,
          enumerable: bs.enumerable,
          get() {
            var ss;
            return null === (ss = bs.get) || void 0 === ss ? void 0 : ss.call(this)
          },
          set(ss) {
            let ws;
            try {
              var Gs;
              ws = null === (Gs = bs.set) || void 0 === Gs ? void 0 : Gs.call(this, ss)
            } catch (ss) {
              if (ss && "object" == typeof ss && "NotAllowedError" === ss.name) return;
              throw ss
            }
            if (null !== Es && -1 !== Es) try {
              us.adoptStyleSheets(ss, Es)
            } catch (ss) {}
            return ws
          }
        }), WG((() => {
          Object.defineProperty(ws, "adoptedStyleSheets", {
            configurable: bs.configurable,
            enumerable: bs.enumerable,
            get: bs.get,
            set: bs.set
          })
        }))) : () => {}
      }
      var dG = new Set;

      function iG(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Gs = ss.doc.defaultView;
        if (!Gs) return () => {};
        let ns, cs;
        ! function(ss, ws) {
          const {
            mutationCb: Gs,
            mousemoveCb: us,
            mouseInteractionCb: ns,
            scrollCb: cs,
            viewportResizeCb: Es,
            inputCb: Ks,
            mediaInteractionCb: bs,
            styleSheetRuleCb: os,
            styleDeclarationCb: Zs,
            canvasMutationCb: Us,
            fontCb: Ps,
            selectionCb: xs,
            customElementCb: qs
          } = ss;
          ss.mutationCb = function() {
            ws.mutation && ws.mutation(...arguments), Gs(...arguments)
          }, ss.mousemoveCb = function() {
            ws.mousemove && ws.mousemove(...arguments), us(...arguments)
          }, ss.mouseInteractionCb = function() {
            ws.mouseInteraction && ws.mouseInteraction(...arguments), ns(...arguments)
          }, ss.scrollCb = function() {
            ws.scroll && ws.scroll(...arguments), cs(...arguments)
          }, ss.viewportResizeCb = function() {
            ws.viewportResize && ws.viewportResize(...arguments), Es(...arguments)
          }, ss.inputCb = function() {
            ws.input && ws.input(...arguments), Ks(...arguments)
          }, ss.mediaInteractionCb = function() {
            ws.mediaInteaction && ws.mediaInteaction(...arguments), bs(...arguments)
          }, ss.styleSheetRuleCb = function() {
            ws.styleSheetRule && ws.styleSheetRule(...arguments), os(...arguments)
          }, ss.styleDeclarationCb = function() {
            ws.styleDeclaration && ws.styleDeclaration(...arguments), Zs(...arguments)
          }, ss.canvasMutationCb = function() {
            ws.canvasMutation && ws.canvasMutation(...arguments), Us(...arguments)
          }, ss.fontCb = function() {
            ws.font && ws.font(...arguments), Ps(...arguments)
          }, ss.selectionCb = function() {
            ws.selection && ws.selection(...arguments), xs(...arguments)
          }, ss.customElementCb = function() {
            ws.customElement && ws.customElement(...arguments), qs(...arguments)
          }
        }(ss, ws);
        const Es = [],
          Ks = WG((() => {
            try {
              if (cs) try {
                cs.destroy(), cs.reset()
              } finally {
                const ss = VG.indexOf(cs); - 1 !== ss && VG.splice(ss, 1)
              }
              ss.shadowDomManager.resetForDoc(ss.doc), null == ns || ns.disconnect()
            } finally {
              oG(Es)
            }
          })),
          Us = (ss, ws) => {
            const Gs = WG((() => {
              try {
                return ws()
              } catch (ws) {
                throw dG.add(ss), ws
              }
            }))();
            "function" == typeof Gs && Es.push(Gs)
          };
        try {
          if (ss.recordDOM && Us("mutation", (() => {
              const ws = pG(ss, ss.doc);
              ns = ws.observer, cs = ws.buffer
            })), Us("move", (() => function(ss) {
              let {
                mousemoveCb: ws,
                sampling: Gs,
                doc: us,
                mirror: ns
              } = ss;
              if (!1 === Gs.mousemove) return () => {};
              const cs = "number" == typeof Gs.mousemove ? Gs.mousemove : 50,
                Es = "number" == typeof Gs.mousemoveCallback ? Gs.mousemoveCallback : 500;
              let Ks, os = [];
              const Zs = PG(WG((ss => {
                  const Gs = Date.now() - Ks;
                  ws(os.map((ss => (ss.timeOffset -= Gs, ss))), ss), os = [], Ks = null
                })), Es),
                Us = WG(PG(WG((ss => {
                  const ws = LG(ss),
                    {
                      clientX: Gs,
                      clientY: us
                    } = rG(ss) ? ss.changedTouches[0] : ss;
                  Ks || (Ks = qG()), os.push({
                    x: Gs,
                    y: us,
                    id: ns.getId(ws),
                    timeOffset: qG() - Ks
                  }), Zs("undefined" != typeof DragEvent && ss instanceof DragEvent ? bs.Drag : ss instanceof MouseEvent ? bs.MouseMove : bs.TouchMove)
                })), cs, {
                  trailing: !1
                })),
                Ps = [KG("mousemove", Us, us), KG("touchmove", Us, us), KG("drag", Us, us)];
              return WG((() => {
                Ps.forEach((ss => ss()))
              }))
            }(ss))), Us("mouseInteraction", (() => function(ss) {
              let {
                mouseInteractionCb: ws,
                doc: Gs,
                mirror: ns,
                blockClass: cs,
                blockSelector: Es,
                sampling: Ks
              } = ss;
              if (!1 === Ks.mouseInteraction) return () => {};
              const bs = !0 === Ks.mouseInteraction || void 0 === Ks.mouseInteraction ? {} : Ks.mouseInteraction,
                Us = [];
              let Ps = null;
              return Object.keys(os).filter((ss => Number.isNaN(Number(ss)) && !ss.endsWith("_Departed") && !1 !== bs[ss])).forEach((ss => {
                let Ks = gw(ss);
                const bs = (ss => Gs => {
                  const Ks = LG(Gs);
                  if (CG(Ks, cs, Es, !0)) return;
                  let bs = null,
                    Us = ss;
                  if ("pointerType" in Gs) {
                    switch (Gs.pointerType) {
                      case "mouse":
                        bs = Zs.Mouse;
                        break;
                      case "touch":
                        bs = Zs.Touch;
                        break;
                      case "pen":
                        bs = Zs.Pen
                    }
                    bs === Zs.Touch && (os[ss] === os.MouseDown ? Us = "TouchStart" : os[ss] === os.MouseUp && (Us = "TouchEnd"))
                  } else rG(Gs) && (bs = Zs.Touch);
                  null !== bs ? (Ps = bs, (Us.startsWith("Touch") && bs === Zs.Touch || Us.startsWith("Mouse") && bs === Zs.Mouse) && (bs = null)) : os[ss] === os.Click && (bs = Ps, Ps = null);
                  const xs = rG(Gs) ? Gs.changedTouches[0] : Gs;
                  if (!xs) return;
                  const qs = ns.getId(Ks),
                    {
                      clientX: ks,
                      clientY: Qs
                    } = xs;
                  WG(ws)(us({
                    type: os[Us],
                    id: qs,
                    x: ks,
                    y: Qs
                  }, null !== bs && {
                    pointerType: bs
                  }))
                })(ss);
                if (window.PointerEvent) switch (os[ss]) {
                  case os.MouseDown:
                  case os.MouseUp:
                    Ks = Ks.replace("mouse", "pointer");
                    break;
                  case os.TouchStart:
                  case os.TouchEnd:
                    return
                }
                Us.push(KG(Ks, bs, Gs))
              })), WG((() => {
                Us.forEach((ss => ss()))
              }))
            }(ss))), Us("scroll", (() => vG(ss))), Us("viewportResize", (() => function(ss, ws) {
              let {
                viewportResizeCb: Gs
              } = ss, {
                win: us
              } = ws, ns = -1, cs = -1;
              return KG("resize", WG(PG(WG((() => {
                const ss = QG(),
                  ws = MG();
                ns === ss && cs === ws || (Gs({
                  width: Number(ws),
                  height: Number(ss)
                }), ns = ss, cs = ws)
              })), 200)), us)
            }(ss, {
              win: Gs
            }))), Us("input", (() => function(ss) {
              let {
                inputCb: ws,
                doc: Gs,
                mirror: ns,
                blockClass: cs,
                blockSelector: Es,
                ignoreClass: Ks,
                ignoreSelector: bs,
                maskInputOptions: os,
                maskInputFn: Zs,
                sampling: Us,
                userTriggeredOnInput: Ps
              } = ss;

              function xs(ss) {
                let ws = LG(ss);
                const us = ss.isTrusted,
                  ns = Gs.defaultView;
                if (ws && ns && !(ws instanceof ns.HTMLElement)) return;
                const Us = ws && ws.tagName;
                if (ws && "OPTION" === Us && (ws = Os.parentElement(ws)), !ws || !Us || 0 > aG.indexOf(Us) || CG(ws, cs, Es, !0)) return;
                if (ws.classList.contains(Ks) || bs && ws.matches(bs)) return;
                let xs = ws.value,
                  ks = !1;
                const Qs = Fw(ws) || "";
                "radio" === Qs || "checkbox" === Qs ? ks = ws.checked : (os[Us.toLowerCase()] || os[Qs]) && (xs = mw({
                  element: ws,
                  maskInputOptions: os,
                  tagName: Us,
                  type: Qs,
                  value: xs,
                  maskInputFn: Zs
                })), qs(ws, Ps ? {
                  text: xs,
                  isChecked: ks,
                  userTriggered: us
                } : {
                  text: xs,
                  isChecked: ks
                });
                const Ms = ws.name;
                "radio" === Qs && Ms && ks && Gs.querySelectorAll(`input[type="radio"][name="${Ms}"]`).forEach((ss => {
                  if (ss !== ws) {
                    const ws = ss.value;
                    qs(ss, Ps ? {
                      text: ws,
                      isChecked: !ks,
                      userTriggered: !1
                    } : {
                      text: ws,
                      isChecked: !ks
                    })
                  }
                }))
              }

              function qs(ss, Gs) {
                const cs = fG.get(ss);
                if (!cs || cs.text !== Gs.text || cs.isChecked !== Gs.isChecked) {
                  fG.set(ss, Gs);
                  const cs = ns.getId(ss);
                  WG(ws)(us(us({}, Gs), {}, {
                    id: cs
                  }))
                }
              }
              const ks = ("last" === Us.input ? ["change"] : ["input", "change"]).map((ss => KG(ss, WG(xs), Gs))),
                Qs = Gs.defaultView;
              if (!Qs) return () => {
                ks.forEach((ss => ss()))
              };
              const Ms = Qs.Object.getOwnPropertyDescriptor(Qs.HTMLInputElement.prototype, "value");
              return Ms && Ms.set && ks.push(...[
                [Qs.HTMLInputElement.prototype, "value"],
                [Qs.HTMLInputElement.prototype, "checked"],
                [Qs.HTMLSelectElement.prototype, "value"],
                [Qs.HTMLTextAreaElement.prototype, "value"],
                [Qs.HTMLSelectElement.prototype, "selectedIndex"],
                [Qs.HTMLOptionElement.prototype, "selected"]
              ].map((ss => xG(ss[0], ss[1], {
                set() {
                  WG(xs)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, Qs)))), WG((() => {
                oG(ks)
              }))
            }(ss))), Us("mediaInteraction", (() => function(ss) {
              let {
                mediaInteractionCb: ws,
                blockClass: Gs,
                blockSelector: us,
                mirror: ns,
                sampling: cs,
                doc: Es
              } = ss;
              const Ks = WG((ss => PG(WG((cs => {
                  const Es = LG(cs);
                  if (!Es || CG(Es, Gs, us, !0)) return;
                  const {
                    currentTime: Ks,
                    volume: bs,
                    muted: os,
                    playbackRate: Zs,
                    loop: Us
                  } = Es;
                  ws({
                    type: ss,
                    id: ns.getId(Es),
                    currentTime: Ks,
                    volume: bs,
                    muted: os,
                    playbackRate: Zs,
                    loop: Us
                  })
                })), cs.media || 500))),
                bs = [KG("play", Ks(Ps.Play), Es), KG("pause", Ks(Ps.Pause), Es), KG("seeked", Ks(Ps.Seeked), Es), KG("volumechange", Ks(Ps.VolumeChange), Es), KG("ratechange", Ks(Ps.RateChange), Es)];
              return WG((() => {
                bs.forEach((ss => ss()))
              }))
            }(ss))), ss.recordDOM) {
            const ws = function(ss) {
              const ws = new Map,
                Gs = new Set;
              let us = !0;
              const ns = ss => {
                  if (us) try {
                    ss()
                  } catch (ss) {}
                },
                cs = ss => {
                  var Gs;
                  const us = ws.get(ss);
                  if (us) {
                    for (; null === (Gs = us[0]) || void 0 === Gs ? void 0 : Gs.ready;) {
                      const ss = us.shift();
                      (null == ss ? void 0 : ss.emit) && ns(ss.emit)
                    }
                    0 === us.length && ws.delete(ss)
                  }
                };
              return {
                queueMutation(ss, Gs) {
                  if (!ss) return void ns(Gs);
                  const us = ws.get(ss);
                  us ? (us.push({
                    emit: Gs,
                    ready: !0
                  }), cs(ss)) : ns(Gs)
                },
                queuePendingMutation(Es, Ks, bs) {
                  if (!us) return () => {};
                  let os = ws.get(Es);
                  os || (os = [], ws.set(Es, os));
                  const Zs = {
                    emit: Ks,
                    ready: !1
                  };
                  os.push(Zs);
                  let Us, Ps = !1,
                    xs = !1;
                  const qs = () => {
                    Ps || xs || (Ps = !0, void 0 !== Us && Gs.delete(Us), Zs.ready = !0, Zs.emit = void 0, cs(Es))
                  };
                  try {
                    Us = ss.setTimeout(qs, 5e3), Ps || xs ? ss.clearTimeout(Us) : Gs.add(Us)
                  } catch (ss) {
                    qs()
                  }
                  return ws => {
                    !xs && us && (xs = !0, void 0 !== Us && (ss.clearTimeout(Us), Gs.delete(Us)), Ps ? ws && ns(bs) : (Zs.ready = !0, ws || (Zs.emit = void 0), cs(Es)))
                  }
                },
                reset() {
                  us = !1, Gs.forEach((ws => ss.clearTimeout(ws))), Gs.clear(), ws.clear()
                }
              }
            }(Gs);
            Es.push(ws.reset), Us("styleSheet", (() => function(ss, ws) {
              let {
                styleSheetRuleCb: Gs,
                mirror: us,
                stylesheetManager: ns
              } = ss, {
                win: cs,
                mutationQueue: Es
              } = ws;
              if (!cs.CSSStyleSheet || !cs.CSSStyleSheet.prototype) return () => {};
              const Ks = cs.CSSStyleSheet.prototype.insertRule;
              cs.CSSStyleSheet.prototype.insertRule = new Proxy(Ks, {
                apply: WG(((ss, ws, cs) => {
                  const [Ks] = cs, bs = ss.apply(ws, cs);
                  ns.onCssomSheetMutation(ws);
                  const {
                    id: os,
                    styleId: Zs
                  } = XG(ws, us, ns.styleMirror);
                  return (os && -1 !== os || Zs && -1 !== Zs) && Es.queueMutation(ws, (() => Gs({
                    id: os,
                    styleId: Zs,
                    adds: [{
                      rule: Ks,
                      index: bs
                    }]
                  }))), bs
                }), "host")
              }), cs.CSSStyleSheet.prototype.addRule = function(ss, ws) {
                let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return cs.CSSStyleSheet.prototype.insertRule.apply(this, [`${ss} { ${ws} }`, Gs])
              };
              const bs = cs.CSSStyleSheet.prototype.deleteRule;
              let os, Zs;
              cs.CSSStyleSheet.prototype.deleteRule = new Proxy(bs, {
                apply: WG(((ss, ws, cs) => {
                  const [Ks] = cs, bs = ss.apply(ws, cs);
                  ns.onCssomSheetMutation(ws);
                  const {
                    id: os,
                    styleId: Zs
                  } = XG(ws, us, ns.styleMirror);
                  return (os && -1 !== os || Zs && -1 !== Zs) && Es.queueMutation(ws, (() => Gs({
                    id: os,
                    styleId: Zs,
                    removes: [{
                      index: Ks
                    }]
                  }))), bs
                }), "host")
              }), cs.CSSStyleSheet.prototype.removeRule = function(ss) {
                return cs.CSSStyleSheet.prototype.deleteRule.apply(this, [ss])
              }, cs.CSSStyleSheet.prototype.replace && (os = cs.CSSStyleSheet.prototype.replace, cs.CSSStyleSheet.prototype.replace = new Proxy(os, {
                apply: WG(((ss, ws, cs) => {
                  const [Ks] = cs, bs = ss.apply(ws, cs);
                  try {
                    const ss = null == bs ? void 0 : bs.then;
                    if (ws.ownerNode || !bs || "function" != typeof ss) return bs;
                    ns.onCssomSheetMutation(ws);
                    const {
                      id: cs,
                      styleId: os
                    } = XG(ws, us, ns.styleMirror);
                    if (!(cs && -1 !== cs || os && -1 !== os)) return bs;
                    const Zs = Es.queuePendingMutation(ws, (() => Gs({
                      id: cs,
                      styleId: os,
                      replace: Ks
                    })), (() => {
                      const ss = Pw(ws);
                      null !== ss && Gs({
                        id: cs,
                        styleId: os,
                        replace: ss
                      })
                    }));
                    try {
                      ss.call(bs, (() => Zs(!0)), (() => Zs(!1)))
                    } catch (Gs) {
                      Zs(!1)
                    }
                  } catch (Gs) {}
                  return bs
                }), "host")
              })), cs.CSSStyleSheet.prototype.replaceSync && (Zs = cs.CSSStyleSheet.prototype.replaceSync, cs.CSSStyleSheet.prototype.replaceSync = new Proxy(Zs, {
                apply: WG(((ss, ws, cs) => {
                  const [Ks] = cs, bs = ss.apply(ws, cs);
                  ns.onCssomSheetMutation(ws);
                  const {
                    id: os,
                    styleId: Zs
                  } = XG(ws, us, ns.styleMirror);
                  return (os && -1 !== os || Zs && -1 !== Zs) && Es.queueMutation(ws, (() => Gs({
                    id: os,
                    styleId: Zs,
                    replaceSync: Ks
                  }))), bs
                }), "host")
              }));
              const Us = {};
              wu("CSSGroupingRule") ? Us.CSSGroupingRule = cs.CSSGroupingRule : (wu("CSSMediaRule") && (Us.CSSMediaRule = cs.CSSMediaRule), wu("CSSConditionRule") && (Us.CSSConditionRule = cs.CSSConditionRule), wu("CSSSupportsRule") && (Us.CSSSupportsRule = cs.CSSSupportsRule));
              const Ps = {};
              return Object.entries(Us).forEach((ss => {
                let [ws, cs] = ss;
                Ps[ws] = {
                  insertRule: cs.prototype.insertRule,
                  deleteRule: cs.prototype.deleteRule
                }, cs.prototype.insertRule = new Proxy(Ps[ws].insertRule, {
                  apply: WG(((ss, ws, cs) => {
                    const [Ks] = cs, bs = ss.apply(ws, cs);
                    ns.onCssomSheetMutation(ws.parentStyleSheet);
                    const {
                      id: os,
                      styleId: Zs
                    } = XG(ws.parentStyleSheet, us, ns.styleMirror);
                    if (ws.parentStyleSheet && (os && -1 !== os || Zs && -1 !== Zs)) {
                      const ss = [...NG(ws), bs];
                      Es.queueMutation(ws.parentStyleSheet, (() => Gs({
                        id: os,
                        styleId: Zs,
                        adds: [{
                          rule: Ks,
                          index: ss
                        }]
                      })))
                    }
                    return bs
                  }), "host")
                }), cs.prototype.deleteRule = new Proxy(Ps[ws].deleteRule, {
                  apply: WG(((ss, ws, cs) => {
                    const [Ks] = cs, bs = ss.apply(ws, cs);
                    ns.onCssomSheetMutation(ws.parentStyleSheet);
                    const {
                      id: os,
                      styleId: Zs
                    } = XG(ws.parentStyleSheet, us, ns.styleMirror);
                    if (ws.parentStyleSheet && (os && -1 !== os || Zs && -1 !== Zs)) {
                      const ss = [...NG(ws), Ks];
                      Es.queueMutation(ws.parentStyleSheet, (() => Gs({
                        id: os,
                        styleId: Zs,
                        removes: [{
                          index: ss
                        }]
                      })))
                    }
                    return bs
                  }), "host")
                })
              })), WG((() => {
                cs.CSSStyleSheet.prototype.insertRule = Ks, cs.CSSStyleSheet.prototype.deleteRule = bs, os && (cs.CSSStyleSheet.prototype.replace = os), Zs && (cs.CSSStyleSheet.prototype.replaceSync = Zs), Object.entries(Us).forEach((ss => {
                  let [ws, Gs] = ss;
                  Gs.prototype.insertRule = Ps[ws].insertRule, Gs.prototype.deleteRule = Ps[ws].deleteRule
                }))
              }))
            }(ss, {
              win: Gs,
              mutationQueue: ws
            }))), Us("adoptedStyleSheet", (() => AG(ss, ss.doc))), Us("styleDeclaration", (() => function(ss, ws) {
              let {
                styleDeclarationCb: Gs,
                mirror: us,
                ignoreCSSAttributes: ns,
                stylesheetManager: cs
              } = ss, {
                win: Es,
                mutationQueue: Ks
              } = ws;
              const bs = Es.CSSStyleDeclaration.prototype.setProperty;
              Es.CSSStyleDeclaration.prototype.setProperty = new Proxy(bs, {
                apply: WG(((ss, ws, Es) => {
                  var bs;
                  const [os, Zs, Us] = Es, Ps = ss.apply(ws, Es);
                  if (ns.has(os)) return Ps;
                  const xs = null === (bs = ws.parentRule) || void 0 === bs ? void 0 : bs.parentStyleSheet;
                  cs.onCssomSheetMutation(xs);
                  const {
                    id: qs,
                    styleId: ks
                  } = XG(xs, us, cs.styleMirror);
                  if (qs && -1 !== qs || ks && -1 !== ks) {
                    const ss = NG(ws.parentRule);
                    Ks.queueMutation(xs, (() => Gs({
                      id: qs,
                      styleId: ks,
                      set: {
                        property: os,
                        value: Zs,
                        priority: Us
                      },
                      index: ss
                    })))
                  }
                  return Ps
                }), "host")
              });
              const os = Es.CSSStyleDeclaration.prototype.removeProperty;
              return Es.CSSStyleDeclaration.prototype.removeProperty = new Proxy(os, {
                apply: WG(((ss, ws, Es) => {
                  var bs;
                  const [os] = Es, Zs = ss.apply(ws, Es);
                  if (ns.has(os)) return Zs;
                  const Us = null === (bs = ws.parentRule) || void 0 === bs ? void 0 : bs.parentStyleSheet;
                  cs.onCssomSheetMutation(Us);
                  const {
                    id: Ps,
                    styleId: xs
                  } = XG(Us, us, cs.styleMirror);
                  if (Ps && -1 !== Ps || xs && -1 !== xs) {
                    const ss = NG(ws.parentRule);
                    Ks.queueMutation(Us, (() => Gs({
                      id: Ps,
                      styleId: xs,
                      remove: {
                        property: os
                      },
                      index: ss
                    })))
                  }
                  return Zs
                }), "host")
              }), WG((() => {
                Es.CSSStyleDeclaration.prototype.setProperty = bs, Es.CSSStyleDeclaration.prototype.removeProperty = os
              }))
            }(ss, {
              win: Gs,
              mutationQueue: ws
            }))), ss.collectFonts && Us("font", (() => function(ss) {
              let {
                fontCb: ws,
                doc: Gs
              } = ss;
              const us = Gs.defaultView;
              if (!us) return () => {};
              const ns = [],
                cs = new WeakMap,
                Es = us.FontFace;
              us.FontFace = function(ss, ws, Gs) {
                const us = new Es(ss, ws, Gs);
                return cs.set(us, {
                  family: ss,
                  buffer: "string" != typeof ws,
                  descriptors: Gs,
                  fontSource: "string" == typeof ws ? ws : JSON.stringify(Array.from(new Uint8Array(ws)))
                }), us
              };
              const Ks = zs(Gs.fonts, "add", (function(ss) {
                return function(Gs) {
                  return setTimeout(WG((() => {
                    const ss = cs.get(Gs);
                    ss && (ws(ss), cs.delete(Gs))
                  })), 0), ss.apply(this, [Gs])
                }
              }));
              return ns.push((() => {
                us.FontFace = Es
              })), ns.push(Ks), WG((() => {
                ns.forEach((ss => ss()))
              }))
            }(ss)))
          }
          Us("selection", (() => function(ss) {
            const {
              doc: ws,
              mirror: Gs,
              blockClass: us,
              blockSelector: ns,
              selectionCb: cs
            } = ss;
            let Es = !0;
            const Ks = WG((() => {
              const ss = ws.getSelection();
              if (!ss || Es && (null == ss ? void 0 : ss.isCollapsed)) return;
              Es = ss.isCollapsed || !1;
              const Ks = [],
                bs = ss.rangeCount || 0;
              for (let ws = 0; bs > ws; ws++) {
                const {
                  startContainer: cs,
                  startOffset: Es,
                  endContainer: bs,
                  endOffset: os
                } = ss.getRangeAt(ws);
                CG(cs, us, ns, !0) || CG(bs, us, ns, !0) || Ks.push({
                  start: Gs.getId(cs),
                  startOffset: Es,
                  end: Gs.getId(bs),
                  endOffset: os
                })
              }
              cs({
                Sq: Ks
              })
            }));
            return Ks(), KG("selectionchange", Ks)
          }(ss))), Us("customElement", (() => function(ss) {
            let {
              doc: ws,
              customElementCb: Gs
            } = ss;
            const us = ws.defaultView;
            return us && us.customElements ? zs(us.customElements, "define", (function(ss) {
              return function(ws, us, ns) {
                try {
                  Gs({
                    define: {
                      name: ws
                    }
                  })
                } catch (ss) {
                  console.warn(`Custom element callback failed for ${ws}`)
                }
                return ss.apply(this, [ws, us, ns])
              }
            })) : () => {}
          }(ss)));
          for (const ws of ss.plugins) Us(`plugin:${ws.name}`, (() => ws.observer(ws.callback, Gs, ws.options)))
        } catch (ss) {
          try {
            Ks()
          } catch (ss) {}
          throw ss
        }
        return Ks
      }

      function su(ss) {
        return void 0 !== window[ss]
      }

      function wu(ss) {
        return Boolean(void 0 !== window[ss] && window[ss].prototype && "insertRule" in window[ss].prototype && "deleteRule" in window[ss].prototype)
      }
      var Gu = class {
          constructor(ss) {
            Jw(this, "generateIdFn", void 0), Jw(this, "iframeRemoteIdToLocalIdMap", new WeakMap), Jw(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = ss
          }
          getId(ss, ws, Gs, us) {
            if (0 > ws) return ws;
            const ns = Gs || this.getRemoteIdToLocalIdMap(ss),
              cs = us || this.getLocalIdToRemoteIdMap(ss);
            let Es = ns.get(ws);
            return void 0 === Es && (Es = this.generateIdFn(), ns.set(ws, Es), cs.set(Es, ws)), Es
          }
          getIds(ss, ws) {
            const Gs = this.getRemoteIdToLocalIdMap(ss),
              us = this.getLocalIdToRemoteIdMap(ss);
            return ws.map((ws => this.getId(ss, ws, Gs, us)))
          }
          getRemoteId(ss, ws, Gs) {
            var us;
            return "number" != typeof ws || 0 > ws ? ws : null !== (us = (Gs || this.getLocalIdToRemoteIdMap(ss)).get(ws)) && void 0 !== us ? us : -1
          }
          getRemoteIds(ss, ws) {
            const Gs = this.getLocalIdToRemoteIdMap(ss);
            return ws.map((ws => this.getRemoteId(ss, ws, Gs)))
          }
          reset(ss) {
            if (!ss) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(ss), this.iframeLocalIdToRemoteIdMap.delete(ss)
          }
          getRemoteIdToLocalIdMap(ss) {
            let ws = this.iframeRemoteIdToLocalIdMap.get(ss);
            return ws || (ws = new Map, this.iframeRemoteIdToLocalIdMap.set(ss, ws)), ws
          }
          getLocalIdToRemoteIdMap(ss) {
            let ws = this.iframeLocalIdToRemoteIdMap.get(ss);
            return ws || (ws = new Map, this.iframeLocalIdToRemoteIdMap.set(ss, ws)), ws
          }
        },
        uu = class {
          constructor(ss) {
            Jw(this, "iframes", new WeakMap), Jw(this, "crossOriginIframeMap", new WeakMap), Jw(this, "crossOriginIframeMirror", new Gu(Rw)), Jw(this, "crossOriginIframeStyleMirror", void 0), Jw(this, "crossOriginIframeRootIdMap", new WeakMap), Jw(this, "mirror", void 0), Jw(this, "mutationCb", void 0), Jw(this, "wrappedEmit", void 0), Jw(this, "loadListener", void 0), Jw(this, "pageHideListener", void 0), Jw(this, "stylesheetManager", void 0), Jw(this, "recordCrossOriginIframes", void 0), Jw(this, "messageHandler", void 0), Jw(this, "nestedIframeListeners", new Map), Jw(this, "attachedWindows", new WeakMap), Jw(this, "attachedDocuments", new WeakMap), Jw(this, "attachedIframes", new Map), Jw(this, "loadListenerDisposers", new WeakMap), Jw(this, "iframeElementsById", new Map), Jw(this, "pageHideHandlers", new WeakMap), this.mutationCb = ss.mutationCb, this.wrappedEmit = ss.wrappedEmit, this.stylesheetManager = ss.stylesheetManager, this.recordCrossOriginIframes = ss.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Gu(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ss.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(ss) {
            this.iframes.set(ss, !0), ss.contentWindow && this.crossOriginIframeMap.set(ss.contentWindow, ss)
          }
          registerLoadListenerDisposer(ss, ws) {
            let Gs = this.loadListenerDisposers.get(ss);
            Gs || (Gs = new Set, this.loadListenerDisposers.set(ss, Gs)), Gs.add(ws);
            const us = this.mirror.getId(ss); - 1 !== us && this.iframeElementsById.set(us, ss)
          }
          getIframeElementById(ss) {
            var ws, Gs, us;
            return null !== (ws = null !== (Gs = null === (us = this.attachedIframes.get(ss)) || void 0 === us ? void 0 : us.element) && void 0 !== Gs ? Gs : this.iframeElementsById.get(ss)) && void 0 !== ws ? ws : null
          }
          forgetIframeId(ss) {
            this.attachedIframes.delete(ss), this.iframeElementsById.delete(ss)
          }
          disposeLoadListeners(ss) {
            const ws = this.loadListenerDisposers.get(ss);
            ws && (ws.forEach((ss => bG(ss))), this.loadListenerDisposers.delete(ss))
          }
          removePageHideListener(ss) {
            const ws = this.pageHideHandlers.get(ss);
            ws && (ws.forEach((ss => {
              let {
                win: ws,
                handler: Gs
              } = ss;
              jG(ws, "pagehide", Gs)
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
          trackIframeContent(ss, ws) {
            const Gs = this.mirror.getId(ss);
            return this.attachedIframes.set(Gs, {
              element: ss,
              content: ws
            }), Gs
          }
          attachIframe(ss, ws) {
            var Gs;
            const us = this.trackIframeContent(ss, ws);
            if (ss.contentDocument) {
              let ws = this.attachedDocuments.get(ss);
              ws || (ws = new Set, this.attachedDocuments.set(ss, ws)), ws.add(ss.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: us,
                nextId: null,
                node: ws
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const ns = ss.contentWindow;
            if (this.recordCrossOriginIframes && ns && !this.nestedIframeListeners.has(ns)) {
              const ws = this.handleMessage.bind(this);
              bG((() => {
                ns.addEventListener("message", ws), this.nestedIframeListeners.set(ns, ws);
                let Gs = this.attachedWindows.get(ss);
                Gs || (Gs = new Set, this.attachedWindows.set(ss, Gs)), Gs.add(ns)
              }))
            }
            bG((() => {
              const ws = ss.contentWindow;
              if (!ws) return;
              let Gs = this.pageHideHandlers.get(ss);
              if (Gs)
                for (const ss of Gs)
                  if (ss.win === ws) return;
              const us = () => {
                var ws;
                null === (ws = this.pageHideListener) || void 0 === ws || ws.call(this, ss), ss.contentDocument && this.mirror.removeNodeFromMap(ss.contentDocument)
              };
              ws.addEventListener("pagehide", us), Gs || (Gs = new Set, this.pageHideHandlers.set(ss, Gs)), Gs.add({
                win: ws,
                handler: us
              })
            })), null === (Gs = this.loadListener) || void 0 === Gs || Gs.call(this, ss), ss.contentDocument && ss.contentDocument.adoptedStyleSheets && ss.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ss.contentDocument.adoptedStyleSheets, this.mirror.getId(ss.contentDocument))
          }
          handleMessage(ss) {
            const ws = ss;
            if ("rrweb" !== ws.data.type || ws.origin !== ws.data.origin) return;
            if (!ss.source) return;
            const Gs = this.crossOriginIframeMap.get(ss.source);
            if (!Gs) return;
            const us = this.transformCrossOriginEvent(Gs, ws.data.event);
            us && this.wrappedEmit(us, ws.data.isCheckout)
          }
          transformCrossOriginEvent(ss, ws) {
            switch (ws.type) {
              case Ks.FullSnapshot: {
                this.crossOriginIframeMirror.reset(ss), this.crossOriginIframeStyleMirror.reset(ss), this.replaceIdOnNode(ws.data.node, ss);
                const Gs = ws.data.node.id;
                return this.crossOriginIframeRootIdMap.set(ss, Gs), this.patchRootIdOnNode(ws.data.node, Gs), this.trackIframeContent(ss, ws.data.node), {
                  timestamp: ws.timestamp,
                  type: Ks.IncrementalSnapshot,
                  data: {
                    source: bs.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(ss),
                      nextId: null,
                      node: ws.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case Ks.Meta:
              case Ks.Load:
              case Ks.DomContentLoaded:
                return !1;
              case Ks.Plugin:
                return ws;
              case Ks.Custom:
                return this.replaceIds(ws.data.payload, ss, ["id", "parentId", "previousId", "nextId"]), ws;
              case Ks.IncrementalSnapshot:
                switch (ws.data.source) {
                  case bs.Mutation:
                    return ws.data.adds.forEach((ws => {
                      this.replaceIds(ws, ss, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(ws.node, ss);
                      const Gs = this.crossOriginIframeRootIdMap.get(ss);
                      Gs && this.patchRootIdOnNode(ws.node, Gs)
                    })), ws.data.removes.forEach((ws => {
                      this.replaceIds(ws, ss, ["parentId", "id"])
                    })), ws.data.attributes.forEach((ws => {
                      this.replaceIds(ws, ss, ["id"])
                    })), ws.data.texts.forEach((ws => {
                      this.replaceIds(ws, ss, ["id"])
                    })), ws;
                  case bs.Drag:
                  case bs.TouchMove:
                  case bs.MouseMove:
                    return ws.data.positions.forEach((ws => {
                      this.replaceIds(ws, ss, ["id"])
                    })), ws;
                  case bs.ViewportResize:
                    return !1;
                  case bs.MediaInteraction:
                  case bs.MouseInteraction:
                  case bs.Scroll:
                  case bs.CanvasMutation:
                  case bs.Input:
                    return this.replaceIds(ws.data, ss, ["id"]), ws;
                  case bs.StyleSheetRule:
                  case bs.StyleDeclaration:
                    return this.replaceIds(ws.data, ss, ["id"]), this.replaceStyleIds(ws.data, ss, ["styleId"]), ws;
                  case bs.Font:
                    return ws;
                  case bs.Selection:
                    return ws.data.Sq.forEach((ws => {
                      this.replaceIds(ws, ss, ["start", "end"])
                    })), ws;
                  case bs.AdoptedStyleSheet:
                    var Gs;
                    return this.replaceIds(ws.data, ss, ["id"]), this.replaceStyleIds(ws.data, ss, ["styleIds"]), null === (Gs = ws.data.styles) || void 0 === Gs || Gs.forEach((ws => {
                      this.replaceStyleIds(ws, ss, ["styleId"])
                    })), ws
                }
            }
            return !1
          }
          replace(ss, ws, Gs, us) {
            for (const ns of us)(Array.isArray(ws[ns]) || "number" == typeof ws[ns]) && (ws[ns] = Array.isArray(ws[ns]) ? ss.getIds(Gs, ws[ns]) : ss.getId(Gs, ws[ns]));
            return ws
          }
          replaceIds(ss, ws, Gs) {
            return this.replace(this.crossOriginIframeMirror, ss, ws, Gs)
          }
          replaceStyleIds(ss, ws, Gs) {
            return this.replace(this.crossOriginIframeStyleMirror, ss, ws, Gs)
          }
          replaceIdOnNode(ss, ws) {
            this.replaceIds(ss, ws, ["id", "rootId"]), "childNodes" in ss && ss.childNodes.forEach((ss => {
              this.replaceIdOnNode(ss, ws)
            }))
          }
          patchRootIdOnNode(ss, ws) {
            ss.type === xs.Document || ss.rootId || (ss.rootId = ws), "childNodes" in ss && ss.childNodes.forEach((ss => {
              this.patchRootIdOnNode(ss, ws)
            }))
          }
          removeIframeById(ss) {
            const ws = this.attachedIframes.get(ss),
              Gs = (null == ws ? void 0 : ws.element) || this.iframeElementsById.get(ss) || this.mirror.WEs(ss);
            if (this.iframeElementsById.delete(ss), Gs) {
              const ss = Gs.contentWindow,
                ws = this.attachedWindows.get(Gs);
              ws && (ws.forEach((ss => {
                const ws = this.nestedIframeListeners.get(ss);
                ws && (jG(ss, "message", ws), this.nestedIframeListeners.delete(ss)), this.crossOriginIframeMap.delete(ss)
              })), this.attachedWindows.delete(Gs)), ss && this.nestedIframeListeners.has(ss) && (jG(ss, "message", this.nestedIframeListeners.get(ss)), this.nestedIframeListeners.delete(ss)), ss && this.crossOriginIframeMap.delete(ss), this.iframes.delete(Gs), this.disposeLoadListeners(Gs), this.removePageHideListener(Gs);
              const us = this.attachedDocuments.get(Gs);
              us && (us.forEach((ss => {
                bG((() => this.mirror.removeNodeFromMap(ss)))
              })), bG((() => YG(Gs, us))), this.attachedDocuments.delete(Gs))
            }
            ws && this.attachedIframes.delete(ss)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const ss = [];
            this.attachedIframes.forEach(((ws, Gs) => {
              this.mirror.has(Gs) || ss.push(Gs)
            })), ss.forEach((ss => this.removeIframeById(ss)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((ss, ws) => {
              let {
                content: Gs
              } = ss;
              this.mirror.has(ws) ? this.mutationCb({
                adds: [{
                  parentId: ws,
                  nextId: null,
                  node: Gs
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(ws)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && jG(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((ss, ws) => {
              jG(ws, "message", ss)
            })), this.nestedIframeListeners.clear();
            const ss = new Set;
            this.iframeElementsById.forEach((ws => ss.add(ws))), this.attachedIframes.forEach((ws => {
              let {
                element: Gs
              } = ws;
              return ss.add(Gs)
            })), ss.forEach((ss => {
              this.disposeLoadListeners(ss), this.removePageHideListener(ss)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        nu = class {
          constructor(ss) {
            Jw(this, "shadowDoms", new WeakSet), Jw(this, "mutationCb", void 0), Jw(this, "scrollCb", void 0), Jw(this, "bypassOptions", void 0), Jw(this, "mirror", void 0), Jw(this, "restoreHandlers", []), this.mutationCb = ss.mutationCb, this.scrollCb = ss.scrollCb, this.bypassOptions = ss.bypassOptions, this.mirror = ss.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(ss, ws) {
            var Gs, ns;
            if (!bw(ss)) return;
            if (this.shadowDoms.has(ss)) return;
            this.shadowDoms.add(ss);
            const cs = null !== (Gs = null === (ns = Os.host(ss)) || void 0 === ns ? void 0 : ns.ownerDocument) && void 0 !== Gs ? Gs : ws,
              {
                observer: Es,
                buffer: Ks
              } = pG(us(us({}, this.bypassOptions), {}, {
                doc: cs,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), ss);
            this.restoreHandlers.push({
              doc: cs,
              handler() {
                Es.disconnect(), Ks.destroy(), Ks.releaseCanvasManager();
                const ss = VG.indexOf(Ks); - 1 !== ss && VG.splice(ss, 1)
              }
            }), this.restoreHandlers.push({
              doc: cs,
              handler: vG(us(us({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: ss,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              ss.adoptedStyleSheets && ss.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ss.adoptedStyleSheets, this.mirror.getId(Os.host(ss))), this.restoreHandlers.push({
                doc: cs,
                handler: AG({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, ss)
              })
            }), 0)
          }
          observeAttachShadow(ss) {
            bG((() => {
              const ws = ss.contentWindow,
                Gs = ss.contentDocument;
              ws && Gs && this.patchAttachShadow(ws.Element, Gs)
            }))
          }
          patchAttachShadow(ss, ws) {
            const Gs = this;
            this.restoreHandlers.push({
              doc: ws,
              handler: zs(ss.prototype, "attachShadow", (function(ss) {
                return function(us) {
                  const ns = ss.call(this, us),
                    cs = Os.shadowRoot(this);
                  return cs && IG(this) && Gs.addShadowRoot(cs, ws), ns
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((ss => {
              let {
                handler: ws
              } = ss;
              try {
                ws()
              } catch (ws) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(ss) {
            const ws = [];
            for (const Gs of this.restoreHandlers)
              if (Gs.doc === ss) try {
                Gs.handler()
              } catch (ss) {} else ws.push(Gs);
            this.restoreHandlers = ws
          }
        },
        cu = "skip-frame";

      function Eu(ss) {
        if ("object" != typeof ss || null === ss) return !1;
        const {
          x: ws,
          y: Gs,
          width: us,
          height: ns
        } = ss;
        return Number.isFinite(ws) && Number.isFinite(Gs) && Number.isFinite(us) && Number.isFinite(ns) && us >= 0 && ns >= 0
      }
      for (var Ju = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Ku = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), ju = 0; 64 > ju; ju++) Ku[Ju.charCodeAt(ju)] = ju;
      var bu = function(ss) {
          var ws, Gs = new Uint8Array(ss),
            us = Gs.length,
            ns = "";
          for (ws = 0; us > ws; ws += 3) ns += Ju[Gs[ws] >> 2], ns += Ju[(3 & Gs[ws]) << 4 | Gs[ws + 1] >> 4], ns += Ju[(15 & Gs[ws + 1]) << 2 | Gs[ws + 2] >> 6], ns += Ju[63 & Gs[ws + 2]];
          return us % 3 == 2 ? ns = ns.substring(0, ns.length - 1) + "=" : us % 3 == 1 && (ns = ns.substring(0, ns.length - 2) + "=="), ns
        },
        ou = !1,
        Zu = new Map,
        Uu = (ss, ws, Gs) => {
          if (!ss || !qu(ss, ws) && "object" != typeof ss) return;
          const us = function(ss, ws) {
            let Gs = Zu.get(ss);
            return Gs || (Gs = new Map, Zu.set(ss, Gs)), Gs.has(ws) || Gs.set(ws, []), Gs.get(ws)
          }(Gs, ss.constructor.name);
          let ns = us.indexOf(ss);
          return -1 === ns && (ns = us.length, us.push(ss)), ns
        };

      function Pu(ss, ws, Gs, us) {
        if (ss instanceof Array) return ss.map((ss => Pu(ss, ws, Gs, us)));
        if (null === ss) return ss;
        if (ss instanceof Float32Array || ss instanceof Float64Array || ss instanceof Int32Array || ss instanceof Uint32Array || ss instanceof Uint8Array || ss instanceof Uint16Array || ss instanceof Int16Array || ss instanceof Int8Array || ss instanceof Uint8ClampedArray) return {
          rr_type: ss.constructor.name,
          args: [Object.values(ss)]
        };
        if (ss instanceof ArrayBuffer) return {
          rr_type: ss.constructor.name,
          base64: bu(ss)
        };
        if (ss instanceof DataView) return {
          rr_type: ss.constructor.name,
          args: [Pu(ss.buffer, ws, Gs, us), ss.byteOffset, ss.byteLength]
        };
        if (ss instanceof HTMLImageElement) {
          const ws = ss.constructor.name,
            {
              src: Gs
            } = ss;
          return {
            rr_type: ws,
            src: Gs
          }
        }
        if (ss instanceof HTMLCanvasElement) {
          const ws = "HTMLImageElement";
          let Gs;
          try {
            Gs = ss.toDataURL(us.type, us.quality)
          } catch (ss) {
            throw function(ss) {
              "SecurityError" === (null == ss ? void 0 : ss.name) ? ou || (ou = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", ss)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", ss)
            }(ss), ss
          }
          return {
            rr_type: ws,
            src: Gs
          }
        }
        return ss instanceof ImageData ? {
          rr_type: ss.constructor.name,
          args: [Pu(ss.data, ws, Gs, us), ss.width, ss.height]
        } : qu(ss, ws) || "object" == typeof ss ? {
          rr_type: ss.constructor.name,
          index: Uu(ss, ws, Gs)
        } : ss
      }
      var xu = (ss, ws, Gs, us) => ss.map((ss => Pu(ss, ws, Gs, us))),
        qu = (ss, ws) => {
          const Gs = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ss => "function" == typeof ws[ss]));
          return Boolean(Gs.find((Gs => ss instanceof ws[Gs])))
        },
        ku = ["webgl", "webgl2"];

      function Qu(ss) {
        return "nodeType" in ss
      }

      function Mu(ss, ws, Gs, ns) {
        const cs = [];
        try {
          if (ns) {
            const ns = function(ss, ws, Gs) {
              const ns = ss.GPUCanvasContext;
              if ((null == ns ? void 0 : ns.prototype) && "function" == typeof ns.prototype.configure) return zs(ns.prototype, "configure", (function(ns) {
                return function(cs) {
                  const Es = function(ss) {
                    const {
                      canvas: ws
                    } = ss;
                    return ws && "object" == typeof ws ? ws : null
                  }(this);
                  if (!Es || Qu(Es) && CG(Es, ws, Gs, !0)) return ns.call(this, cs);
                  Qu(Es) && !("__context" in Es) && (Es.__context = "webgpu");
                  const Ks = function(ss) {
                    const ws = ss.GPUTextureUsage;
                    return ws ? ws.COPY_SRC | ws.RENDER_ATTACHMENT : null
                  }(ss);
                  return ns.call(this, null !== Ks && cs ? us(us({}, cs), {}, {
                    usage: "number" == typeof cs.usage ? cs.usage | Ks : Ks
                  }) : cs)
                }
              }))
            }(ss, ws, Gs);
            ns && cs.push(ns)
          }
          const Es = zs(ss.HTMLCanvasElement.prototype, "getContext", (function(ss) {
            return function(us) {
              const cs = function(ss) {
                return "experimental-webgl" === ss ? "webgl" : ss
              }(us);
              for (var Es = arguments.length, Ks = new Array(Es > 1 ? Es - 1 : 0), bs = 1; bs < Es; bs++) Ks[bs - 1] = arguments[bs];
              if (!CG(this, ws, Gs, !0) && ("__context" in this || (this.__context = cs), ns && ku.includes(cs)))
                if (Ks[0] && "object" == typeof Ks[0]) {
                  const ss = Ks[0];
                  ss.preserveDrawingBuffer || (ss.preserveDrawingBuffer = !0)
                } else Ks.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return ss.apply(this, [us, ...Ks])
            }
          }));
          cs.push(Es)
        } catch (ss) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          cs.forEach((ss => ss()))
        }
      }

      function lu(ss, ws, Gs, us, ns, cs, Es) {
        const Ks = [],
          bs = Object.getOwnPropertyNames(ss);
        for (const os of bs)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(os)) try {
            if ("function" != typeof ss[os]) continue;
            const bs = zs(ss, os, (function(ss) {
              return function() {
                for (var Ks = arguments.length, bs = new Array(Ks), Zs = 0; Zs < Ks; Zs++) bs[Zs] = arguments[Zs];
                const Us = ss.apply(this, bs);
                if (Uu(Us, cs, this), this.canvas && "tagName" in this.canvas && !CG(this.canvas, us, ns, !0)) {
                  let us;
                  try {
                    us = xu(bs, cs, this, Es)
                  } catch (ss) {}
                  us && Gs(this.canvas, {
                    type: ws,
                    property: os,
                    args: us
                  })
                }
                return Us
              }
            }));
            Ks.push(bs)
          } catch (cs) {
            const Es = xG(ss, os, {
              set(ss) {
                this.canvas && "tagName" in this.canvas && !CG(this.canvas, us, ns, !0) && Gs(this.canvas, {
                  type: ws,
                  property: os,
                  args: [ss],
                  setter: !0
                })
              }
            });
            Ks.push(Es)
          }
        return Ks
      }
      var Cu = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        mu = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Cu], {
          type: "text/javascript;charset=utf-8"
        });

      function gu(ss) {
        let ws;
        try {
          if (ws = mu && (self.URL || self.webkitURL).createObjectURL(mu), !ws) throw "";
          const Gs = new Worker(ws, {
            name: null == ss ? void 0 : ss.name
          });
          return Gs.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(ws)
          })), Gs
        } catch (ws) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Cu), {
            name: null == ss ? void 0 : ss.name
          })
        }
      }
      var ru = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function Du(ss) {
        for (var ws = arguments.length, Gs = new Array(ws > 1 ? ws - 1 : 0), us = 1; us < ws; us++) Gs[us - 1] = arguments[us];
        console.warn(`[replay] canvas capture: ${ss}`, ...Gs)
      }
      var yu, Fu, zu, Ou = class {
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
            Jw(this, "pendingCanvasMutations", new Map), Jw(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), Jw(this, "mirror", void 0), Jw(this, "mutationCb", void 0), Jw(this, "resetObservers", void 0), Jw(this, "frozen", !1), Jw(this, "locked", !1), Jw(this, "rafIdTimestamp", null), Jw(this, "rafIdFlush", null), Jw(this, "refCount", 0), Jw(this, "torndown", !1), Jw(this, "resetFrameDedup", null), Jw(this, "processMutation", ((ss, ws) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ss) || this.pendingCanvasMutations.set(ss, []), this.pendingCanvasMutations.get(ss).push(ws)
            }));
            const {
              sampling: ws = "all",
              win: Gs,
              blockClass: us,
              blockSelector: ns,
              recordCanvas: cs,
              dataURLOptions: Es,
              resolutionScale: Ks,
              canvasMasking: bs
            } = ss;
            this.mutationCb = ss.mutationCb, this.mirror = ss.mirror, cs && "all" === ws && this.initCanvasMutationObserver(Gs, us, ns, Es), cs && "number" == typeof ws && this.initCanvasFPSObserver(ws, Gs, us, ns, {
              dataURLOptions: Es,
              resolutionScale: Ks,
              canvasMasking: bs
            })
          }
          initCanvasFPSObserver(ss, ws, Gs, us, ns) {
            var Es = this;
            if (!("OffscreenCanvas" in ws)) return void Du("disabled because this browser does not support OffscreenCanvas");
            const Ks = "number" == typeof ns.resolutionScale && Number.isFinite(ns.resolutionScale) ? Math.min(1, Math.max(.1, ns.resolutionScale)) : 1,
              bs = Mu(ws, Gs, us, !0),
              os = new Map;
            let Zs;
            try {
              Zs = new gu
            } catch (ss) {
              return Du(`disabled because the encode worker did not start. ${ru}`, ss), void bs()
            }
            let Ps = !1;
            Zs.onerror = ss => {
              var ws;
              Ps = !0, Du(`stopped because the encode worker failed. ${ru}`, ss), cancelAnimationFrame(Qs), null === (ws = Zs.terminate) || void 0 === ws || ws.call(Zs), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              Zs.postMessage({
                resetFrameDedup: !0
              })
            }, Zs.onmessage = ss => {
              const {
                id: ws
              } = ss.data;
              if (os.set(ws, !1), !("base64" in ss.data)) return;
              const {
                base64: Gs,
                type: us,
                displayWidth: ns,
                displayHeight: cs
              } = ss.data;
              this.mutationCb({
                id: ws,
                type: Us["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, ns, cs]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: Gs
                      }],
                      type: us
                    }]
                  }, 0, 0, ns, cs]
                }],
                displayWidth: ns,
                displayHeight: cs
              })
            };
            let xs = !1,
              qs = !1;
            const ks = 1e3 / ss;
            let Qs, Ms = 0;
            const ls = ss => {
              var bs;
              Ps || (Ms && ks > ss - Ms || (Ms = ss, (() => {
                const ss = [],
                  ns = ws => {
                    try {
                      ws.querySelectorAll("canvas").forEach((ws => {
                        CG(ws, Gs, us, !0) || ss.push(ws)
                      })), ws.querySelectorAll("*").forEach((ss => {
                        ss.shadowRoot && ns(ss.shadowRoot)
                      }))
                    } catch (ss) {}
                  };
                return ns(ws.document), ss
              })().forEach((bs = cs((function*(ss) {
                const ws = Es.mirror.getId(ss);
                if (-1 !== ws && !os.get(ws) && 0 !== ss.width && 0 !== ss.height) {
                  os.set(ws, !0);
                  try {
                    if (["webgl", "webgl2"].includes(ss.__context)) {
                      var Gs, us;
                      const ns = ss.getContext(ss.__context);
                      if (null == ns || null === (Gs = ns.isContextLost) || void 0 === Gs ? void 0 : Gs.call(ns)) return void os.set(ws, !1);
                      !1 === (null == ns || null === (us = ns.getContextAttributes()) || void 0 === us ? void 0 : us.preserveDrawingBuffer) && ns.clear(ns.COLOR_BUFFER_BIT)
                    }
                    const cs = ss.clientWidth || ss.width,
                      Es = ss.clientHeight || ss.height,
                      bs = Math.max(1, Math.round(cs * Ks)),
                      Us = Math.max(1, Math.round(Es * Ks)),
                      Ps = function(ss, ws, Gs, us, ns, cs) {
                        if (!ss || "function" != typeof ss.regionsFn) return;
                        let Es;
                        try {
                          Es = ss.regionsFn(ws)
                        } catch (ss) {
                          return cu
                        }
                        if (void 0 === Es) return;
                        if (!Array.isArray(Es) || !Es.every(Eu)) return cu;
                        const Ks = Gs / ns,
                          bs = us / cs;
                        return Es.filter((ss => ss.width > 0 && ss.height > 0)).map((ss => {
                          const ws = Math.floor(ss.x * Ks),
                            Gs = Math.floor(ss.y * bs);
                          return {
                            x: ws,
                            y: Gs,
                            width: Math.ceil((ss.x + ss.width) * Ks) - ws,
                            height: Math.ceil((ss.y + ss.height) * bs) - Gs
                          }
                        }))
                      }(ns.canvasMasking, ss, bs, Us, cs, Es);
                    if ("skip-frame" === Ps) return xs || (xs = !0, Du("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void os.set(ws, !1);
                    const qs = yield createImageBitmap(ss, 1 > Ks ? {
                      resizeWidth: bs,
                      resizeHeight: Us,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: bs,
                      resizeHeight: Us
                    });
                    Zs.postMessage({
                      id: ws,
                      bitmap: qs,
                      width: bs,
                      height: Us,
                      displayWidth: cs,
                      displayHeight: Es,
                      dataURLOptions: ns.dataURLOptions,
                      maskRegions: Ps
                    }, [qs])
                  } catch (ss) {
                    qs || (qs = !0, Du("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", ss)), os.set(ws, !1)
                  }
                }
              })), function(ss) {
                return bs.apply(this, arguments)
              }))), Qs = requestAnimationFrame(ls))
            };
            Qs = requestAnimationFrame(ls), this.resetObservers = () => {
              var ss;
              bs(), cancelAnimationFrame(Qs), null === (ss = Zs.terminate) || void 0 === ss || ss.call(Zs), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(ss, ws, Gs, us) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const ns = Mu(ss, ws, Gs, !1),
              cs = function(ss, ws, Gs, us, ns) {
                const cs = [],
                  Es = Object.getOwnPropertyNames(ws.CanvasRenderingContext2D.prototype);
                for (const Ks of Es) try {
                  if ("function" != typeof ws.CanvasRenderingContext2D.prototype[Ks]) continue;
                  const Es = zs(ws.CanvasRenderingContext2D.prototype, Ks, (function(cs) {
                    return function() {
                      for (var Es = arguments.length, bs = new Array(Es), os = 0; os < Es; os++) bs[os] = arguments[os];
                      return CG(this.canvas, Gs, us, !0) || setTimeout((() => {
                        let Gs;
                        try {
                          Gs = xu(bs, ws, this, ns)
                        } catch (ss) {
                          return
                        }
                        ss(this.canvas, {
                          type: Us["2D"],
                          property: Ks,
                          args: Gs
                        })
                      }), 0), cs.apply(this, bs)
                    }
                  }));
                  cs.push(Es)
                } catch (ns) {
                  const Es = xG(ws.CanvasRenderingContext2D.prototype, Ks, {
                    set(ws) {
                      CG(this.canvas, Gs, us, !0) || ss(this.canvas, {
                        type: Us["2D"],
                        property: Ks,
                        args: [ws],
                        setter: !0
                      })
                    }
                  });
                  cs.push(Es)
                }
                return () => {
                  cs.forEach((ss => ss()))
                }
              }(this.processMutation.bind(this), ss, ws, Gs, us),
              Es = function(ss, ws, Gs, us, ns) {
                const cs = [];
                return void 0 !== ws.WebGLRenderingContext && cs.push(...lu(ws.WebGLRenderingContext.prototype, Us.WebGL, ss, Gs, us, ws, ns)), void 0 !== ws.WebGL2RenderingContext && cs.push(...lu(ws.WebGL2RenderingContext.prototype, Us.WebGL2, ss, Gs, us, ws, ns)), () => {
                  cs.forEach((ss => ss()))
                }
              }(this.processMutation.bind(this), ss, ws, Gs, us);
            this.resetObservers = () => {
              ns(), cs(), Es()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const ss = ws => {
              this.rafStamps.latestId = ws, this.rafIdTimestamp = requestAnimationFrame(ss)
            };
            this.rafIdTimestamp = requestAnimationFrame(ss)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((ss, ws) => {
              const Gs = this.mirror.getId(ws);
              this.flushPendingCanvasMutationFor(ws, Gs)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(ss, ws) {
            if (this.frozen || this.locked) return;
            const Gs = this.pendingCanvasMutations.get(ss);
            if (!Gs || -1 === ws) return;
            const us = Gs.map((ss => function(ss, ws) {
                if (null == ss) return {};
                var Gs, us, ns = function(ss, ws) {
                  if (null == ss) return {};
                  var Gs = {};
                  for (var us in ss)
                    if ({}.hasOwnProperty.call(ss, us)) {
                      if (ws.includes(us)) continue;
                      Gs[us] = ss[us]
                    } return Gs
                }(ss, ws);
                if (Object.getOwnPropertySymbols) {
                  var cs = Object.getOwnPropertySymbols(ss);
                  for (us = 0; cs.length > us; us++) ws.includes(Gs = cs[us]) || {}.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
                }
                return ns
              }(ss, Es))),
              {
                type: ns
              } = Gs[0];
            this.mutationCb({
              id: ws,
              type: ns,
              commands: us
            }), this.pendingCanvasMutations.delete(ss)
          }
        },
        Iu = class {
          constructor(ss) {
            var ws;
            Jw(this, "trackedLinkElements", new WeakSet), Jw(this, "pendingDeferredSheets", new Set), Jw(this, "mutationCb", void 0), Jw(this, "adoptedStyleSheetCb", void 0), Jw(this, "maskAllElementAttributes", void 0), Jw(this, "maskAttributeFn", void 0), Jw(this, "styleMirror", new zG), this.mutationCb = ss.mutationCb, this.adoptedStyleSheetCb = ss.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (ws = ss.maskAllElementAttributes) && void 0 !== ws && ws, this.maskAttributeFn = ss.maskAttributeFn
          }
          attachLinkElement(ss, ws) {
            "_cssText" in ws.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: ws.id,
                attributes: ws.attributes
              }]
            }), this.trackLinkElement(ss)
          }
          beginDeferredLinkInlining(ss, ws) {
            if (-1 === ws || !ss.isConnected) return null;
            let Gs = null,
              us = null;
            try {
              us = ss.sheet, us && (Gs = function(ss) {
                const ws = [];
                let Gs = !1,
                  us = null;
                const ns = new Map;

                function cs(ss) {
                  const ns = ws.pop();
                  if ("group" === ns.kind) {
                    if (null === ss) {
                      for (; ws.length > 0 && "group" === ws[ws.length - 1].kind;) ws.pop();
                      return void cs(null)
                    }
                    const Gs = ws[ws.length - 1];
                    return Gs.parts.push(ss), void(Gs.index += 1)
                  }
                  if (!ns.importRule) return Gs = !0, void(us = ss);
                  Es(ws[ws.length - 1], ns.importRule, ss)
                }

                function Es(ss, ws, Gs) {
                  try {
                    let ns;
                    try {
                      ns = Gs || Zw(ws)
                    } catch (ss) {
                      ns = ws.cssText
                    }
                    try {
                      var us;
                      ns && (null === (us = ws.styleSheet) || void 0 === us ? void 0 : us.href) && (ns = Bw(ns, ws.styleSheet.href))
                    } catch (ss) {}
                    ns && ss.parts.push(ns), ss.index += 1
                  } catch (ss) {
                    cs(null)
                  }
                }

                function Ks(ss) {
                  const Gs = ss.rules[ss.index];
                  if ("sheet" === ss.kind && kw(Gs)) {
                    const us = ns.get(Gs);
                    return null === us ? (ss.parts.push(Gs.cssText), void(ss.index += 1)) : us ? void ws.push({
                      kind: "sheet",
                      sheet: us.sheet,
                      rules: us.rules,
                      sheetHref: us.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: Gs
                    }) : void Es(ss, Gs, null)
                  }
                  if (function(ss, Gs) {
                      try {
                        const us = function(ss) {
                          const ws = ss;
                          if (!ws.cssRules || 0 === ws.cssRules.length) return null;
                          if (ws.media && "string" == typeof ws.media.mediaText) return `@media ${ws.media.mediaText} {`;
                          if (Qw(ss)) {
                            if ("number" == typeof ws.type && 1 !== ws.type) return null;
                            const Gs = ws.style ? ws.style.cssText : "";
                            return `${ss.selectorText} {${Gs?" "+Gs:""}`
                          }
                          if ("containerName" in ws) return "string" != typeof ws.containerQuery || ws.containerName && !Mw.test(ws.containerName) ? null : `@container ${ws.containerName?`${ws.containerName} `:""}${ws.containerQuery} {`;
                          if ("string" == typeof ws.conditionText) {
                            let us = "";
                            try {
                              var Gs;
                              us = (null === (Gs = ss.constructor) || void 0 === Gs ? void 0 : Gs.name) || ""
                            } catch (ss) {
                              return null
                            }
                            return "" === us || "Object" === us || "CSSSupportsRule" === us ? `@supports ${ws.conditionText} {` : null
                          }
                          return "string" == typeof ws.name ? "keyText" in ws.cssRules[0] ? Mw.test(ws.name) ? `@keyframes ${ws.name} {` : null : "" === ws.name ? "@layer {" : lw.test(ws.name) ? `@layer ${ws.name} {` : null : null
                        }(ss);
                        if (null === us) return !1;
                        const ns = Gs.sheetHref;
                        return ws.push({
                          kind: "group",
                          rules: Array.from(ss.cssRules),
                          sheetHref: ns,
                          index: 0,
                          parts: [],
                          prelude: ns ? Bw(us, ns) : us,
                          fixColons: "sheet" === Gs.kind && Qw(ss) && ss.selectorText.includes(":")
                        }), !0
                      } catch (ss) {
                        return !1
                      }
                    }(Gs, ss)) return;
                  let us = Gs.cssText;
                  "sheet" === ss.kind && Qw(Gs) && Gs.selectorText.includes(":") && (us = qw(us)), ss.parts.push(ss.sheetHref ? Bw(us, ss.sheetHref) : us), ss.index += 1
                }
                return function(ss) {
                  try {
                    const Gs = ss.rules || ss.cssRules;
                    if (!Gs) return !1;
                    ds(Gs);
                    let us = ss.href;
                    !us && ss.ownerNode && (us = ss.ownerNode.baseURI);
                    const cs = Array.from(Gs);
                    return ws.push({
                        kind: "sheet",
                        sheet: ss,
                        rules: cs,
                        sheetHref: us,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(ss, ws) {
                        const Gs = [{
                          sheet: ws,
                          rules: ss,
                          index: 0
                        }];
                        for (; Gs.length > 0;) {
                          const ws = Gs[Gs.length - 1];
                          if (ws.index >= ws.rules.length) {
                            Gs.pop();
                            continue
                          }
                          const us = ws.rules[ws.index];
                          if (ws.index += 1, !kw(us) || ns.has(us)) continue;
                          let cs = null;
                          try {
                            cs = us.styleSheet
                          } catch (ss) {
                            ns.set(us, null);
                            continue
                          }
                          if (cs && !Gs.some((ss => ss.sheet === cs))) try {
                            const ss = cs.rules || cs.cssRules;
                            if (!ss) continue;
                            ds(ss);
                            let ws = cs.href;
                            !ws && cs.ownerNode && (ws = cs.ownerNode.baseURI);
                            const Es = Array.from(ss);
                            ns.set(us, {
                              sheet: cs,
                              rules: Es,
                              sheetHref: ws
                            }), Gs.push({
                              sheet: cs,
                              rules: Es,
                              index: 0
                            })
                          } catch (ss) {}
                        }
                      }(cs, ss), !0
                  } catch (ss) {
                    return !1
                  }
                }(ss) || (Gs = !0), {
                  advance(ss) {
                    if (Gs) return !0;
                    const ns = Is();
                    let Es = ss > 0 ? ss : 1;
                    try {
                      for (; !Gs && Es > 0;) {
                        const Gs = ws[ws.length - 1];
                        if (Gs.index >= Gs.rules.length) {
                          let ws = null;
                          try {
                            if ("group" === Gs.kind) {
                              const ss = Gs.prelude + Gs.parts.join("") + "}";
                              ws = Gs.fixColons ? qw(ss) : ss
                            } else ws = ow(Gs.parts.join(""))
                          } catch (ss) {}
                          cs(ws)
                        } else {
                          Es -= 1;
                          try {
                            Ks(Gs)
                          } catch (ss) {
                            cs(null)
                          }
                        }
                      }
                    } catch (ss) {
                      Gs = !0, us = null
                    } finally {
                      sw(Is() - ns)
                    }
                    return Gs
                  },
                  text: () => Gs ? us : null,
                  remainingRules() {
                    if (Gs) return 0;
                    let ss = 0;
                    for (const Gs of ws) ss += Gs.rules.length - Gs.index;
                    return ss
                  }
                }
              }(us))
            } catch (ss) {}
            if (!Gs || !us) return uw(), null;
            const ns = Gs;
            let cs = !1;
            const Es = {
              sheet: us,
              invalidate() {
                cs = !0
              }
            };
            this.pendingDeferredSheets.add(Es);
            let Ks = !1;
            return {
              advance: Gs => {
                if (Ks) return !0;
                const bs = Is(),
                  os = Ts();
                let Zs = !0;
                try {
                  if (cs) return Ks = !0, uw(), !0;
                  if (!ns.advance(Gs)) return Zs = !1, !1;
                  Ks = !0;
                  const Es = ns.text();
                  if (!ss.isConnected) return !0;
                  let bs = null;
                  try {
                    bs = ss.sheet
                  } catch (ss) {}
                  return bs !== us ? (uw(), !0) : Es ? (this.emitCssTextMutation(ss, ws, Es), !0) : (uw(), !0)
                } finally {
                  Zs && this.pendingDeferredSheets.delete(Es), hs(Us = Is() - bs, null != (Ps = os) ? Ps : es) || (fs.totalMs += Us, Us > fs.slowestSliceMs && (fs.slowestSliceMs = Us))
                }
                var Us, Ps
              },
              remainingRules: () => ns.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(Es)
              }
            }
          }
          onCssomSheetMutation(ss) {
            if (ss && 0 !== this.pendingDeferredSheets.size)
              for (const ws of this.pendingDeferredSheets) ws.sheet === ss && (this.pendingDeferredSheets.delete(ws), ws.invalidate())
          }
          inlineDeferredLinkElement(ss, ws) {
            var Gs;
            null === (Gs = this.beginDeferredLinkInlining(ss, ws)) || void 0 === Gs || Gs.advance(1 / 0)
          }
          emitCssTextMutation(ss, ws, Gs) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: ws,
                attributes: {
                  _cssText: Dw({
                    element: ss,
                    name: "_cssText",
                    value: Gs,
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
          adoptStyleSheets(ss, ws) {
            if (0 === ss.length) return;
            const Gs = {
                id: ws,
                styleIds: []
              },
              us = [];
            for (const ns of ss) {
              let ss;
              if (this.styleMirror.has(ns)) ss = this.styleMirror.getId(ns);
              else {
                const ws = this.styleMirror.add(ns);
                ss = ws;
                const Gs = Is();
                try {
                  is((() => {
                    try {
                      const ss = ns.rules || ns.cssRules;
                      ss && ds(ss)
                    } catch (ss) {}
                    us.push({
                      styleId: ws,
                      rules: Array.from(ns.rules || CSSRule, ((ss, ws) => ({
                        rule: xw(ss, ns.href),
                        index: ws
                      })))
                    })
                  }))
                } finally {
                  sw(Is() - Gs)
                }
              }
              Gs.styleIds.push(ss)
            }
            us.length > 0 && (Gs.styles = us), this.adoptedStyleSheetCb(Gs)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), sG.forEach((ss => ss.abort())), sG.clear()
          }
          trackStylesheetInLinkElement(ss) {}
        },
        eu = class {
          constructor() {
            Jw(this, "nodeMap", new WeakMap), Jw(this, "active", !1)
          }
          inOtherBuffer(ss, ws) {
            const Gs = this.nodeMap.get(ss);
            return Gs && Array.from(Gs).some((ss => ss !== ws))
          }
          add(ss, ws) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(ss, (this.nodeMap.get(ss) || new Set).add(ws))
          }
          destroy() {}
        },
        Bu = !1;
      try {
        if (2 !== Array.from([1], (ss => 2 * ss))[0]) {
          var Hu;
          const ss = document.createElement("iframe");
          document.body.appendChild(ss), Array.from = (null === (Hu = ss.contentWindow) || void 0 === Hu ? void 0 : Hu.Array.from) || Array.from, document.body.removeChild(ss)
        }
      } catch (ss) {
        console.debug("Unable to override Array.from", ss)
      }
      var Tu = new Cw,
        hu = new Set([bs.Mutation, bs.MediaInteraction, bs.StyleSheetRule, bs.CanvasMutation, bs.Font, bs.Log, bs.StyleDeclaration, bs.AdoptedStyleSheet]);

      function Su(ss) {
        const ws = window;
        if ("function" == typeof ws.requestIdleCallback) {
          const Gs = ws.requestIdleCallback(ss, {
            timeout: 2e3
          });
          return {
            cancel() {
              var ss;
              return null === (ss = ws.cancelIdleCallback) || void 0 === ss ? void 0 : ss.call(ws, Gs)
            }
          }
        }
        const Gs = setTimeout(ss, 250);
        return {
          cancel: () => clearTimeout(Gs)
        }
      }

      function tu() {
        let ss, ws = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Gs = !1,
          ns = !1;
        const {
          emit: cs,
          checkoutEveryNms: Es,
          checkoutEveryNth: os,
          blockClass: Zs = "rr-block",
          blockSelector: Us = null,
          ignoreClass: Ps = "rr-ignore",
          ignoreSelector: xs = null,
          maskTextClass: qs = "rr-mask",
          maskTextSelector: ks = null,
          inlineStylesheet: Qs = !0,
          inlineStylesheetBudgetRules: Ms,
          maskAllInputs: ls,
          maskInputOptions: Cs,
          slimDOMOptions: ms,
          maskInputFn: gs,
          maskTextFn: rs,
          maskAllElementAttributes: Ds = !1,
          maskAttributeFn: ys,
          hooks: Fs,
          packFn: zs,
          sampling: Is = {},
          dataURLOptions: es = {},
          canvasResolutionScale: Bs,
          canvasMasking: Ts,
          mousemoveWait: hs,
          recordDOM: Ss = !0,
          recordCanvas: ts = !1,
          recordCrossOriginIframes: Rs = !1,
          recordAfter: Ws = ("DOMContentLoaded" === ws.recordAfter ? ws.recordAfter : "load"),
          userTriggeredOnInput: Vs = !1,
          collectFonts: Ls = !1,
          inlineImages: ps = !1,
          plugins: vs,
          keepIframeSrcFn: Ys = () => !1,
          ignoreCSSAttributes: as = new Set([]),
          attributeFilter: fs,
          errorHandler: As
        } = ws;
        ! function(ss) {
          BG = ss
        }(As);
        const ds = us({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, es),
          is = !Rs || window.parent === window;
        let sw = !1;
        if (!is) try {
          window.parent.document && (sw = !1)
        } catch (ws) {
          sw = !0
        }
        if (is && !cs) throw new Error("emit function is required");
        if (!is && !sw) return () => {};
        void 0 !== hs && void 0 === Is.mousemove && (Is.mousemove = hs), Tu.reset();
        const ww = !0 === ls ? {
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
          } : void 0 !== Cs ? Cs : {
            password: !0
          },
          uw = EG(void 0 !== ms && ms);
        let Ew;
        ! function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in ss && !ss.NodeList.prototype.forEach && (ss.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in ss && !ss.DOMTokenList.prototype.forEach && (ss.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let Jw = 0;
        const Kw = new Map;
        let jw, bw;
        const ow = ss => {
          for (const ws of vs || []) ws.eventProcessor && (ss = ws.eventProcessor(ss));
          return zs && !sw && (ss = zs(ss)), ss
        };
        yu = (ss, ws) => {
          var Gs;
          const us = ss;
          if (us.timestamp = qG(), !(null === (Gs = VG[0]) || void 0 === Gs ? void 0 : Gs.isFrozen()) || us.type === Ks.FullSnapshot || us.type === Ks.IncrementalSnapshot && hu.has(us.data.source) || VG.forEach((ss => ss.unfreeze())), is) null == cs || cs(ow(us), ws);
          else if (sw) {
            const ss = {
              type: "rrweb",
              event: ow(us),
              origin: window.location.origin,
              isCheckout: ws
            };
            window.parent.postMessage(ss, "*")
          }
          if (us.type === Ks.FullSnapshot) Ew = us, Jw = 0;
          else if (us.type === Ks.IncrementalSnapshot) {
            if (us.data.source === bs.Mutation && us.data.isAttachIframe) return;
            Jw++, (os && Jw >= os || Es && us.timestamp - Ew.timestamp > Es) && Fu(!0)
          }
        };
        const Zw = ss => {
            if (ss.removes && ss.removes.length > 0) {
              const ws = ss.adds.length > 0 ? new Set(ss.adds.map((ss => ss.node.id))) : null,
                Gs = new Set;
              if (ss.adds.length > 0)
                for (const us of ss.adds) {
                  const ss = Tu.WEs(us.node.id);
                  ss && "IFRAME" === ss.nodeName && Gs.add(ss)
                }
              ss.removes.forEach((ss => {
                let {
                  id: us
                } = ss;
                if (ws && ws.has(us)) return;
                const ns = qw.getIframeElementById(us);
                ns && Gs.has(ns) ? qw.forgetIframeId(us) : (null == jw || jw(us), qw.removeIframeById(us))
              })), null == bw || bw(), qw.cleanupDetachedIframes()
            }
            yu({
              type: Ks.IncrementalSnapshot,
              data: us({
                source: bs.Mutation
              }, ss)
            })
          },
          Uw = ss => yu({
            type: Ks.IncrementalSnapshot,
            data: us({
              source: bs.Scroll
            }, ss)
          }),
          Pw = ss => yu({
            type: Ks.IncrementalSnapshot,
            data: us({
              source: bs.CanvasMutation
            }, ss)
          }),
          xw = new Iu({
            mutationCb: Zw,
            adoptedStyleSheetCb: ss => yu({
              type: Ks.IncrementalSnapshot,
              data: us({
                source: bs.AdoptedStyleSheet
              }, ss)
            }),
            maskAllElementAttributes: Ds,
            maskAttributeFn: ys
          }),
          qw = new uu({
            mirror: Tu,
            mutationCb: Zw,
            stylesheetManager: xw,
            recordCrossOriginIframes: Rs,
            wrappedEmit: yu
          });
        for (const us of vs || []) us.getMirror && us.getMirror({
          nodeMirror: Tu,
          crossOriginIframeMirror: qw.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: qw.crossOriginIframeStyleMirror
        });
        const kw = new eu,
          Qw = null == Ts ? void 0 : Ts.configured;
        zu = new Ou({
          recordCanvas: ts,
          mutationCb: Pw,
          win: window,
          blockClass: Zs,
          blockSelector: Us,
          mirror: Tu,
          sampling: Is.canvas,
          dataURLOptions: ds,
          resolutionScale: Bs,
          canvasMasking: Ts
        });
        const Mw = new nu({
          mutationCb: Zw,
          scrollCb: Uw,
          bypassOptions: {
            blockClass: Zs,
            blockSelector: Us,
            maskTextClass: qs,
            maskTextSelector: ks,
            inlineStylesheet: Qs,
            maskInputOptions: ww,
            dataURLOptions: ds,
            maskTextFn: rs,
            maskInputFn: gs,
            maskAllElementAttributes: Ds,
            maskAttributeFn: ys,
            recordCanvas: ts,
            canvasMaskingConfigured: Qw,
            inlineImages: ps,
            sampling: Is,
            slimDOMOptions: uw,
            iframeManager: qw,
            stylesheetManager: xw,
            canvasManager: zu,
            keepIframeSrcFn: Ys,
            processedNodeManager: kw,
            attributeFilter: fs
          },
          mirror: Tu
        });
        Fu = function() {
          let ws = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (Ss) {
            Ns(Ms);
            try {
              if (yu({
                  type: Ks.Meta,
                  data: {
                    href: window.location.href,
                    width: MG(),
                    height: QG()
                  }
                }, ws), Gs) return;
              null == ss || ss.cancel(), ss = void 0, xw.reset(), Mw.init(), VG.forEach((ss => ss.lock()));
              let us = null,
                ns = [];
              try {
                us = function(ss, ws) {
                  const {
                    mirror: Gs = new Cw,
                    blockClass: us = "rr-block",
                    blockSelector: ns = null,
                    maskTextClass: cs = "rr-mask",
                    maskTextSelector: Es = null,
                    inlineStylesheet: Ks = !0,
                    inlineImages: bs = !1,
                    recordCanvas: os = !1,
                    canvasMaskingConfigured: Zs,
                    maskAllInputs: Us = !1,
                    maskTextFn: Ps,
                    maskInputFn: xs,
                    maskAllElementAttributes: qs = !1,
                    maskAttributeFn: ks,
                    slimDOM: Qs = !1,
                    dataURLOptions: Ms,
                    preserveWhiteSpace: ls,
                    onSerialize: Cs,
                    onIframeLoad: ms,
                    iframeLoadTimeout: gs,
                    onIframeListenerRegistered: rs,
                    onStylesheetLoad: Ds,
                    stylesheetLoadTimeout: ys,
                    keepIframeSrcFn: Fs = () => !1,
                    maxDepth: zs,
                    inlineStylesheetBudgetRules: Os
                  } = ws || {}, Is = !0 === Us ? {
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
                  } : !1 === Us ? {
                    password: !0
                  } : Us, es = EG(Qs);
                  Ns(Os);
                  try {
                    return cG(ss, {
                      doc: ss,
                      mirror: Gs,
                      blockClass: us,
                      blockSelector: ns,
                      maskTextClass: cs,
                      maskTextSelector: Es,
                      skipChild: !1,
                      inlineStylesheet: Ks,
                      maskInputOptions: Is,
                      maskTextFn: Ps,
                      maskInputFn: xs,
                      maskAllElementAttributes: qs,
                      maskAttributeFn: ks,
                      slimDOMOptions: es,
                      dataURLOptions: Ms,
                      inlineImages: bs,
                      recordCanvas: os,
                      canvasMaskingConfigured: Zs,
                      preserveWhiteSpace: ls,
                      onSerialize: Cs,
                      onIframeLoad: ms,
                      iframeLoadTimeout: gs,
                      onIframeListenerRegistered: rs,
                      onStylesheetLoad: Ds,
                      stylesheetLoadTimeout: ys,
                      keepIframeSrcFn: Fs,
                      newlyAddedElement: !1,
                      maxDepth: zs
                    })
                  } finally {
                    Xs()
                  }
                }(document, {
                  mirror: Tu,
                  blockClass: Zs,
                  blockSelector: Us,
                  maskTextClass: qs,
                  maskTextSelector: ks,
                  inlineStylesheet: Qs,
                  maskAllInputs: ww,
                  inlineStylesheetBudgetRules: Ms,
                  maskTextFn: rs,
                  maskInputFn: gs,
                  maskAllElementAttributes: Ds,
                  maskAttributeFn: ys,
                  slimDOM: uw,
                  dataURLOptions: ds,
                  recordCanvas: ts,
                  canvasMaskingConfigured: Qw,
                  inlineImages: ps,
                  onSerialize(ss) {
                    DG(ss, Tu) && qw.addIframe(ss), yG(ss, Tu) && xw.trackLinkElement(ss), FG(ss) && Mw.addShadowRoot(Os.shadowRoot(ss), document)
                  },
                  onIframeLoad(ss, ws) {
                    qw.attachIframe(ss, ws), Mw.observeAttachShadow(ss)
                  },
                  onIframeListenerRegistered(ss, ws) {
                    qw.registerLoadListenerDisposer(ss, ws)
                  },
                  onStylesheetLoad(ss, ws) {
                    xw.attachLinkElement(ss, ws)
                  },
                  keepIframeSrcFn: Ys
                })
              } finally {
                ns = Gw()
              }
              if (Gs) return;
              if (!us) return console.warn("Failed to snapshot the document");
              if (yu({
                  type: Ks.FullSnapshot,
                  data: {
                    node: us,
                    initialOffset: kG(window)
                  }
                }, ws), Gs) return;
              if (VG.forEach((ss => ss.unlock())), zu.onFullSnapshot(), ns.length) {
                const ws = function(ss, ws, Gs) {
                  let us = !1,
                    ns = null,
                    cs = 0,
                    Es = null;
                  const Ks = () => null !== Es || ss.length > cs,
                    bs = () => {
                      const Gs = ss[cs];
                      ss[cs] = null, cs += 1, Gs && bG((() => {
                        Es = ws.beginDeferredLinkInlining(Gs, Tu.getId(Gs))
                      }))
                    },
                    os = () => {
                      if (!Es) return;
                      const ss = Es;
                      let ws = !0;
                      bG((() => {
                        ws = ss.advance(200)
                      })), ws && (Es = null)
                    },
                    Zs = ss => {
                      if (ns = null, us) return;
                      let ws = 0;
                      do {
                        try {
                          Es || bs(), os()
                        } catch (ss) {
                          null == Es || Es.discard(), Es = null, nw(1)
                        }
                        ws += 1
                      } while (!us && Ks() && (ss ? !ss.didTimeout && ss.timeRemaining() > 5 : 10 > ws));
                      us || (Ks() ? ns = Su(Zs) : Gs())
                    };
                  return ns = Su(Zs), {
                    cancel() {
                      us = !0, null == Es || Es.discard(), Es = null, null == ns || ns.cancel(), ns = null
                    },
                    flush() {
                      if (us) return;
                      us = !0, null == ns || ns.cancel(), ns = null;
                      let ws = 0,
                        Zs = 0;
                      for (; Ks() && 50 > ws;) {
                        Es || bs();
                        const Gs = Es;
                        if (Gs)
                          if (Math.floor(Gs.remainingRules() / 200) + 1 > 50 - ws) Gs.discard(), Es = null, Zs += 1;
                          else {
                            try {
                              os()
                            } catch (ss) {
                              null == Es || Es.discard(), Es = null, Zs += 1
                            }
                            ws += 1
                          }
                      }
                      if (Ks() || Zs > 0) {
                        let ws = Zs + (null !== Es ? 1 : 0);
                        for (let Gs = cs; ss.length > Gs; Gs++) null !== ss[Gs] && (ws += 1);
                        nw(ws), null == Es || Es.discard(), Es = null
                      }
                      Gs()
                    }
                  }
                }(ns, xw, (() => {
                  ss === ws && (ss = void 0)
                }));
                ss = ws
              }
              Rs && qw.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && xw.adoptStyleSheets(document.adoptedStyleSheets, Tu.getId(document))
            } finally {
              Xs()
            }
          }
        };
        try {
          const ws = [];
          ws.push(KG("pagehide", (() => {
            try {
              null == ss || ss.flush()
            } catch (ws) {}
            ss = void 0
          }), window));
          for (const ss of ["visibilitychange", "freeze", "resume"]) ws.push(KG(ss, Hs, document));
          jw = ss => {
            const Gs = Kw.get(ss);
            Gs && (Gs.forEach((ss => {
              bG(ss);
              const Gs = ws.indexOf(ss); - 1 !== Gs && ws.splice(Gs, 1)
            })), Kw.delete(ss))
          }, bw = () => {
            for (const [ws] of Kw) {
              const Gs = Tu.WEs(ws);
              if (Gs) try {
                Gs.contentDocument && Gs.contentDocument.defaultView || null == jw || jw(ws)
              } catch (ss) {
                null == jw || jw(ws)
              } else null == jw || jw(ws)
            }
          };
          const cs = ss => {
            var ws;
            return WG(iG)({
              mutationCb: Zw,
              mousemoveCb: (ss, ws) => yu({
                type: Ks.IncrementalSnapshot,
                data: {
                  source: ws,
                  positions: ss
                }
              }),
              mouseInteractionCb: ss => yu({
                type: Ks.IncrementalSnapshot,
                data: us({
                  source: bs.MouseInteraction
                }, ss)
              }),
              scrollCb: Uw,
              viewportResizeCb: ss => yu({
                type: Ks.IncrementalSnapshot,
                data: us({
                  source: bs.ViewportResize
                }, ss)
              }),
              inputCb: ss => yu({
                type: Ks.IncrementalSnapshot,
                data: us({
                  source: bs.Input
                }, ss)
              }),
              mediaInteractionCb: ss => yu({
                type: Ks.IncrementalSnapshot,
                data: us({
                  source: bs.MediaInteraction
                }, ss)
              }),
              styleSheetRuleCb: ss => yu({
                type: Ks.IncrementalSnapshot,
                data: us({
                  source: bs.StyleSheetRule
                }, ss)
              }),
              styleDeclarationCb: ss => yu({
                type: Ks.IncrementalSnapshot,
                data: us({
                  source: bs.StyleDeclaration
                }, ss)
              }),
              canvasMutationCb: Pw,
              fontCb: ss => yu({
                type: Ks.IncrementalSnapshot,
                data: us({
                  source: bs.Font
                }, ss)
              }),
              selectionCb(ss) {
                yu({
                  type: Ks.IncrementalSnapshot,
                  data: us({
                    source: bs.Selection
                  }, ss)
                })
              },
              customElementCb(ss) {
                yu({
                  type: Ks.IncrementalSnapshot,
                  data: us({
                    source: bs.CustomElement
                  }, ss)
                })
              },
              blockClass: Zs,
              ignoreClass: Ps,
              ignoreSelector: xs,
              maskTextClass: qs,
              maskTextSelector: ks,
              maskInputOptions: ww,
              inlineStylesheet: Qs,
              sampling: Is,
              recordDOM: Ss,
              recordCanvas: ts,
              canvasMaskingConfigured: Qw,
              inlineImages: ps,
              userTriggeredOnInput: Vs,
              collectFonts: Ls,
              doc: ss,
              maskInputFn: gs,
              maskTextFn: rs,
              maskAllElementAttributes: Ds,
              maskAttributeFn: ys,
              keepIframeSrcFn: Ys,
              blockSelector: Us,
              slimDOMOptions: uw,
              dataURLOptions: ds,
              mirror: Tu,
              iframeManager: qw,
              stylesheetManager: xw,
              shadowDomManager: Mw,
              processedNodeManager: kw,
              canvasManager: zu,
              ignoreCSSAttributes: as,
              attributeFilter: fs,
              plugins: (null == vs || null === (ws = vs.filter((ss => ss.observer))) || void 0 === ws ? void 0 : ws.map((ss => ({
                name: ss.name,
                observer: ss.observer,
                options: ss.options,
                callback: ws => yu({
                  type: Ks.Plugin,
                  data: {
                    plugin: ss.name,
                    payload: ws
                  }
                })
              })))) || []
            }, Fs)
          };
          qw.addLoadListener((ss => {
            try {
              const Gs = Tu.getId(ss),
                us = cs(ss.contentDocument);
              if ("function" == typeof us && (ws.push(us), -1 !== Gs)) {
                let ss = Kw.get(Gs);
                ss || (ss = new Set, Kw.set(Gs, ss)), ss.add(us)
              }
            } catch (ws) {
              console.warn(ws)
            }
          })), qw.addPageHideListener((ss => {
            const ws = Tu.getId(ss);
            null == jw || jw(ws), YG(ss)
          }));
          let Es = -1;
          const os = ss => yu({
              type: Ks.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: ss
              }
            }),
            Ms = () => {
              var ss, ws, Gs, us;
              const ns = document,
                cs = null !== (ss = null !== (ws = null !== (Gs = null !== (us = ns.fullscreenElement) && void 0 !== us ? us : ns.webkitFullscreenElement) && void 0 !== Gs ? Gs : ns.mozFullScreenElement) && void 0 !== ws ? ws : ns.msFullscreenElement) && void 0 !== ss ? ss : null,
                Ks = cs ? Tu.getId(cs) : -1;
              Ks !== Es && (-1 !== Es && os({
                id: Es,
                enter: !1
              }), Es = Ks, -1 !== Ks && os({
                id: Ks,
                enter: !0
              }))
            },
            ls = () => {
              if (Gs || ns) return;
              if (ns = !0, Fu(), Gs) return;
              const ss = cs(document);
              Gs ? "function" == typeof ss && oG([ss]) : ("function" == typeof ss && ws.push(ss), ws.push(KG("fullscreenchange", Ms)), ws.push(KG("webkitfullscreenchange", Ms)), ws.push(KG("mozfullscreenchange", Ms)), ws.push(KG("MSFullscreenChange", Ms)), Bu = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? ls() : (ws.push(KG("DOMContentLoaded", (() => {
            yu({
              type: Ks.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === Ws && setTimeout(ls, 0)
          }))), ws.push(KG("load", (() => {
            yu({
              type: Ks.Load,
              data: {}
            }), "load" === Ws && ls()
          }), window))), () => {
            Gs = !0;
            try {
              null == ss || ss.flush()
            } catch (ws) {}
            ss = void 0, oG(ws), kw.destroy(), qw.removeLoadListener(), qw.destroy(), Kw.clear(), Mw.reset(), Tu.reset(), Bu = !1, BG = void 0
          }
        } catch (ws) {
          console.warn(ws)
        }
      }
      tu.addCustomEvent = (ss, ws) => {
        if (!Bu) throw new Error("please add custom event after start recording");
        yu({
          type: Ks.Custom,
          data: {
            tag: ss,
            payload: ws
          }
        })
      }, tu.freezePage = () => {
        VG.forEach((ss => ss.freeze()))
      }, tu.takeFullSnapshot = ss => {
        if (!Bu) throw new Error("please take full snapshot after start recording");
        Fu(ss)
      }, tu.isRecording = () => Bu, tu.mirror = Tu, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Ru = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Ru.source}`, "i"), new RegExp(Ru.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Wu = Object.create(null);

      function Vu(ss) {
        return Vu = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
          return typeof ss
        } : function(ss) {
          return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
        }, Vu(ss)
      }

      function Lu(ss, ws, Gs) {
        return (ws = function(ss) {
          var ws = function(ss) {
            if ("object" != Vu(ss) || !ss) return ss;
            var ws = ss[Symbol.toPrimitive];
            if (void 0 !== ws) {
              var Gs = ws.call(ss, "string");
              if ("object" != Vu(Gs)) return Gs;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ss)
          }(ss);
          return "symbol" == Vu(ws) ? ws : ws + ""
        }(ws)) in ss ? Object.defineProperty(ss, ws, {
          value: Gs,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ss[ws] = Gs, ss
      }
      Wu.Node = Object.create(null), Wu.ShadowRoot = Object.create(null), Wu.MutationObserver = Object.create(null), Wu.Element = Object.create(null);
      var pu = class {
          constructor(ss) {
            Lu(this, "fileName", void 0), Lu(this, "functionName", void 0), Lu(this, "lineNumber", void 0), Lu(this, "columnNumber", void 0), this.fileName = ss.fileName || "", this.functionName = ss.functionName || "", this.lineNumber = ss.lineNumber, this.columnNumber = ss.columnNumber
          }
          toString() {
            const ss = this.lineNumber || "",
              ws = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${ss}:${ws})` : `${this.fileName}:${ss}:${ws}`
          }
        },
        vu = /(^|@)\S+:\d+/,
        Yu = /^\s*at .*(\S+:\d+|\(native\))/m,
        au = /^(eval@)?(\[native code])?$/,
        fu = {
          parse(ss) {
            return ss ? void 0 !== ss.stacktrace || void 0 !== ss["opera#sourceloc"] ? this.parseOpera(ss) : ss.stack && ss.stack.match(Yu) ? this.parseV8OrIE(ss) : ss.stack ? this.parseFFOrSafari(ss) : [] : []
          },
          extractLocation(ss) {
            if (-1 === ss.indexOf(":")) return [ss];
            const ws = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(ss.replace(/[()]/g, ""));
            if (!ws) throw new Error(`Cannot parse given url: ${ss}`);
            return [ws[1], ws[2] || void 0, ws[3] || void 0]
          },
          parseV8OrIE(ss) {
            return ss.stack.split("\n").filter((function(ss) {
              return !!ss.match(Yu)
            }), this).map((function(ss) {
              ss.indexOf("(eval ") > -1 && (ss = ss.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let ws = ss.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const Gs = ws.match(/ (\((.+):(\d+):(\d+)\)$)/);
              ws = Gs ? ws.replace(Gs[0], "") : ws;
              const us = ws.split(/\s+/).slice(1),
                ns = this.extractLocation(Gs ? Gs[1] : us.pop());
              return new pu({
                functionName: us.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(ns[0]) > -1 ? void 0 : ns[0],
                lineNumber: ns[1],
                columnNumber: ns[2]
              })
            }), this)
          },
          parseFFOrSafari(ss) {
            return ss.stack.split("\n").filter((function(ss) {
              return !ss.match(au)
            }), this).map((function(ss) {
              if (ss.indexOf(" > eval") > -1 && (ss = ss.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === ss.indexOf("@") && -1 === ss.indexOf(":")) return new pu({
                functionName: ss
              });
              {
                const ws = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  Gs = ss.match(ws),
                  us = Gs && Gs[1] ? Gs[1] : void 0,
                  ns = this.extractLocation(ss.replace(ws, ""));
                return new pu({
                  functionName: us,
                  fileName: ns[0],
                  lineNumber: ns[1],
                  columnNumber: ns[2]
                })
              }
            }), this)
          },
          parseOpera(ss) {
            return !ss.stacktrace || ss.message.indexOf("\n") > -1 && ss.message.split("\n").length > ss.stacktrace.split("\n").length ? this.parseOpera9(ss) : ss.stack ? this.parseOpera11(ss) : this.parseOpera10(ss)
          },
          parseOpera9(ss) {
            const ws = /Line (\d+).*script (?:in )?(\S+)/i,
              Gs = ss.message.split("\n"),
              us = [];
            for (let ns = 2, cs = Gs.length; cs > ns; ns += 2) {
              const ss = ws.exec(Gs[ns]);
              ss && us.push(new pu({
                fileName: ss[2],
                lineNumber: parseFloat(ss[1])
              }))
            }
            return us
          },
          parseOpera10(ss) {
            const ws = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              Gs = ss.stacktrace.split("\n"),
              us = [];
            for (let ns = 0, cs = Gs.length; cs > ns; ns += 2) {
              const ss = ws.exec(Gs[ns]);
              ss && us.push(new pu({
                functionName: ss[3] || void 0,
                fileName: ss[2],
                lineNumber: parseFloat(ss[1])
              }))
            }
            return us
          },
          parseOpera11(ss) {
            return ss.stack.split("\n").filter((function(ss) {
              return !!ss.match(vu) && !ss.match(/^Error created at/)
            }), this).map((function(ss) {
              const ws = ss.split("@"),
                Gs = this.extractLocation(ws.pop());
              return new pu({
                functionName: (ws.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: Gs[0],
                lineNumber: Gs[1],
                columnNumber: Gs[2]
              })
            }), this)
          }
        };

      function Nu(ss) {
        if (!ss || !ss.outerHTML) return "";
        let ws = "";
        for (; ss.parentElement;) {
          let Gs = ss.localName;
          if (!Gs) break;
          Gs = Gs.toLowerCase();
          const us = ss.parentElement,
            ns = [];
          if (us.children && us.children.length > 0)
            for (let ss = 0; us.children.length > ss; ss++) {
              const ws = us.children[ss];
              ws.localName && ws.localName.toLowerCase && ws.localName.toLowerCase() === Gs && ns.push(ws)
            }
          ns.length > 1 && (Gs += `:eq(${ns.indexOf(ss)})`), ws = Gs + (ws ? ">" + ws : ""), ss = us
        }
        return ws
      }

      function Xu(ss) {
        return Array.isArray(ss)
      }

      function Au(ss) {
        return "object" == typeof ss && null !== ss && !Xu(ss)
      }

      function du(ss, ws) {
        if (0 === ws) return !0;
        const Gs = Object.keys(ss);
        for (const us of Gs)
          if (Au(ss[us]) && du(ss[us], ws - 1)) return !0;
        return !1
      }

      function iu(ss, ws) {
        const Gs = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(Gs, ws);
        const us = [],
          ns = [];
        return JSON.stringify(ss, (function(ss, ws) {
          if (us.length > 0) {
            const Gs = us.indexOf(this);
            ~Gs ? us.splice(Gs + 1) : us.push(this), ~Gs ? ns.splice(Gs, 1 / 0, ss) : ns.push(ss), ~us.indexOf(ws) && (ws = us[0] === ws ? "[Circular ~]" : "[Circular ~." + ns.slice(0, us.indexOf(ws)).join(".") + "]")
          } else us.push(ws);
          if (null === ws) return ws;
          if (void 0 === ws) return "undefined";
          if (Au(cs = ws) && Object.keys(cs).length > Gs.numOfKeysLimit || "function" == typeof cs || Au(cs) && du(cs, Gs.depthOfLimit)) return function(ss) {
            let ws = ss.toString();
            return Gs.stringLengthLimit && ws.length > Gs.stringLengthLimit && (ws = `${ws.slice(0,Gs.stringLengthLimit)}...`), ws
          }(ws);
          var cs;
          if ("bigint" == typeof ws) return ws.toString() + "n";
          if (ws instanceof Event) {
            const ss = {};
            for (const Gs in ws) {
              const us = ws[Gs];
              ss[Gs] = Xu(us) ? Nu(us.length ? us[0] : null) : us
            }
            return ss
          }
          return ws instanceof Node ? ws instanceof HTMLElement ? ws ? ws.outerHTML : "" : ws.nodeName : ws instanceof Error ? ws.stack ? ws.stack + "\nEnd of stack for Error object" : ws.name + ": " + ws.message : ws
        }))
      }
      var sn = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function wn(ss, ws, Gs) {
        const us = Gs ? Object.assign({}, sn, Gs) : sn,
          ns = us.logger;
        if (!ns) return () => {};
        let cs;
        cs = "string" == typeof ns ? ws[ns] : ns;
        let Es = 0,
          Ks = !1,
          bs = !0;
        const os = [];
        if (us.level.includes("error")) {
          const Gs = ws => {
            const Gs = ws.message;
            ss({
              level: "error",
              trace: fu.parse(ws.error).map((ss => ss.toString())),
              payload: [iu(Gs, us.stringifyOptions)]
            })
          };
          ws.addEventListener("error", Gs), os.push((() => {
            ws.removeEventListener("error", Gs)
          }));
          const ns = ws => {
            let Gs, ns;
            ws.reason instanceof Error ? (Gs = ws.reason, ns = [iu(`Uncaught (in promise) ${Gs.name}: ${Gs.message}`, us.stringifyOptions)]) : (Gs = new Error, ns = [iu("Uncaught (in promise)", us.stringifyOptions), iu(ws.reason, us.stringifyOptions)]), ss({
              level: "error",
              trace: fu.parse(Gs).map((ss => ss.toString())),
              payload: ns
            })
          };
          ws.addEventListener("unhandledrejection", ns), os.push((() => {
            ws.removeEventListener("unhandledrejection", ns)
          }))
        }
        for (const Us of us.level) os.push(Zs(cs, Us));
        return () => {
          bs = !1, os.forEach((ss => ss()))
        };

        function Zs(ws, Gs) {
          return ws[Gs] ? function(ns, cs) {
            try {
              if (!(cs in ns)) return () => {};
              const os = ns[cs],
                Zs = {
                  next: os
                },
                Us = (ns => function() {
                  for (var cs = arguments.length, os = new Array(cs), Zs = 0; Zs < cs; Zs++) os[Zs] = arguments[Zs];
                  if (ns.apply(ws, os), bs && !("assert" === Gs && os[0] || Ks)) {
                    Ks = !0;
                    try {
                      const ws = fu.parse(new Error).map((ss => ss.toString())).splice(1),
                        ns = ("assert" === Gs ? os.slice(1) : os).map((ss => iu(ss, us.stringifyOptions)));
                      Es++, us.lengthThreshold > Es ? ss({
                        level: Gs,
                        trace: ws,
                        payload: ns
                      }) : Es === us.lengthThreshold && ss({
                        level: "warn",
                        trace: [],
                        payload: [iu("The number of log records reached the threshold.")]
                      })
                    } catch (ss) {
                      ns.apply(ws, ["rrweb logger error:", ss, ...os])
                    } finally {
                      Ks = !1
                    }
                  }
                })((function() {
                  for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
                  return Zs.next.apply(this, ws)
                }));
              return "function" == typeof Us && (Us.prototype = Us.prototype || {}, Object.defineProperties(Us, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: os
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: Zs
                }
              })), ns[cs] = Us, () => {
                if (ns[cs] === Us) return void(ns[cs] = Zs.next);
                const ss = ss => {
                  var ws;
                  return "function" == typeof ss ? null !== (ws = ss.__rrweb_layer__) && void 0 !== ws ? ws : ss.__posthog_layer__ : void 0
                };
                let ws = ns[cs],
                  Gs = ss(ws);
                for (; Gs;) {
                  if (Gs.next === Us) return void(Gs.next = Zs.next);
                  ws = Gs.next, Gs = ss(ws)
                }
              }
            } catch (ss) {
              return () => {}
            }
          }(ws, Gs) : () => {}
        }
      }
      const Gn = "u" > typeof window ? window : void 0,
        un = "u" > typeof globalThis ? globalThis : Gn,
        nn = null == un ? void 0 : un.document,
        cn = null == un ? void 0 : un.location;
      null != un && un.XMLHttpRequest && new un.XMLHttpRequest;
      const En = "undefined" != typeof globalThis ? globalThis : Gn;
      En && "undefined" == typeof self && (En.self = En), En && "undefined" == typeof File && (En.File = function() {});
      const Jn = null != Gn ? Gn : {},
        Kn = Object.prototype,
        jn = Kn.hasOwnProperty,
        bn = Kn.toString,
        Zn = Array.isArray || function(ss) {
          return "[object Array]" === bn.call(ss)
        },
        Un = ss => "function" == typeof ss,
        Pn = ss => ss === Object(ss) && !Zn(ss),
        xn = ss => void 0 === ss,
        qn = ss => "[object String]" == bn.call(ss),
        kn = ss => null === ss,
        Qn = ss => xn(ss) || kn(ss),
        Mn = ss => "[object Number]" == bn.call(ss) && ss == ss,
        Cn = ss => "[object Boolean]" === bn.call(ss),
        mn = ss => ss instanceof FormData;

      function gn(ss, ws, Gs, us, ns) {
        return ws > Gs && (us.warn("min cannot be greater than max."), ws = Gs), Mn(ss) ? ss > Gs ? (us.warn(" cannot be  greater than max: " + Gs + ". Using max value instead."), Gs) : ws > ss ? (us.warn(" cannot be less than min: " + ws + ". Using min value instead."), ws) : ss : (us.warn(" must be a number. using max or fallback. max: " + Gs + ", fallback: " + ns), gn(null != ns ? ns : Gs, ws, Gs, us))
      }
      var rn = class {
        constructor(ss) {
          this.C = {}, this.I = ss.I, this.R = gn(ss.bucketSize, 0, 100, ss.A), this.$ = gn(ss.refillRate, 0, this.R, ss.A), this.O = gn(ss.refillInterval, 0, 864e5, ss.A)
        }
        F(ss, ws) {
          const Gs = Math.floor((ws - ss.lastAccess) / this.O);
          Gs > 0 && (ss.tokens = Math.min(ss.tokens + Gs * this.$, this.R), ss.lastAccess = ss.lastAccess + Gs * this.O)
        }
        consumeRateLimit(ss) {
          var ws;
          const Gs = Date.now(),
            us = String(ss);
          let ns = this.C[us];
          return ns ? this.F(ns, Gs) : (ns = {
            tokens: this.R,
            lastAccess: Gs
          }, this.C[us] = ns), 0 === ns.tokens || (ns.tokens--, 0 === ns.tokens && (null === (ws = this.I) || void 0 === ws || ws.call(this, ss)), 0 === ns.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function Dn(ss) {
        return ss ? ss.split("#")[0] : ss
      }
      const yn = "NativeGzipValidationError";
      let Fn;
      const zn = ss => {
          throw function(ss, ws) {
            const Gs = new Error(ws);
            try {
              Object.defineProperty(Gs, "name", {
                value: ss,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (ss) {}
            return Gs
          }(yn, `Native gzip produced invalid output: ${ss}`)
        },
        On = (In = cs((function*(ss, ws) {
          18 > ss.size && zn("too-short");
          const Gs = new Uint8Array(yield ss.slice(0, 10).arrayBuffer());
          var us;
          (2 > (us = Gs).length || 31 !== us[0] || 139 !== us[1] || 8 !== Gs[2]) && zn("invalid-header");
          const ns = new DataView(yield ss.slice(ss.size - 8).arrayBuffer());
          ns.getUint32(0, !0) !== (ss => {
            const ws = (() => {
              if (Fn) return Fn;
              Fn = [];
              for (let ss = 0; 256 > ss; ss++) {
                let ws = ss;
                for (let ss = 0; 8 > ss; ss++) ws = 1 & ws ? 3988292384 ^ ws >>> 1 : ws >>> 1;
                Fn[ss] = ws >>> 0
              }
              return Fn
            })();
            let Gs = 4294967295;
            for (let us = 0; ss.length > us; us++) Gs = ws[255 & (Gs ^ ss[us])] ^ Gs >>> 8;
            return (4294967295 ^ Gs) >>> 0
          })(ws) && zn("invalid-crc");
          const cs = ws.length >>> 0;
          ns.getUint32(4, !0) !== cs && zn("invalid-size")
        })), function(ss, ws) {
          return In.apply(this, arguments)
        });
      var In;

      function en() {
        return en = cs((function*(ss) {
          let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Gs = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const ws = (new TextEncoder).encode(ss),
              Gs = new globalThis.CompressionStream("gzip"),
              ns = Gs.writable.getWriter(),
              Es = ns.write(ws).then((() => ns.close())).catch((us = cs((function*(ss) {
                try {
                  yield ns.abort(ss)
                } catch (ss) {}
                throw ss
              })), function(ss) {
                return us.apply(this, arguments)
              })),
              Ks = new Response(Gs.readable).blob(),
              [bs] = yield Promise.all([Ks, Es]);
            return yield On(bs, ws), bs
          } catch (ss) {
            if (null == Gs ? void 0 : Gs.rethrow) throw ss;
            return ws && console.error("Failed to gzip compress data", ss), null
          }
          var us
        })), en.apply(this, arguments)
      }
      const Bn = "0.9.4",
        Hn = {
          DEBUG: !1,
          LIB_VERSION: Bn,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: Bn
        },
        Tn = function(ss) {
          let {
            debugEnabled: ws
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Gs = {
            N(Gs) {
              let us;
              try {
                us = typeof window > "u" ? void 0 : window
              } catch (ss) {
                return
              }
              for (var ns = arguments.length, cs = new Array(ns > 1 ? ns - 1 : 0), Es = 1; Es < ns; Es++) cs[Es - 1] = arguments[Es];
              us && (Hn.DEBUG || us.POSTHOG_DEBUG || ws) && !xn(us.console) && us.console && ("__rrweb_original__" in us.console[Gs] ? us.console[Gs].__rrweb_original__ : us.console[Gs])(ss, ...cs)
            },
            debug() {
              for (var ss = arguments.length, ws = new Array(ss), us = 0; us < ss; us++) ws[us] = arguments[us];
              Gs.N("debug", ...ws)
            },
            info() {
              for (var ss = arguments.length, ws = new Array(ss), us = 0; us < ss; us++) ws[us] = arguments[us];
              Gs.N("log", ...ws)
            },
            warn() {
              for (var ss = arguments.length, ws = new Array(ss), us = 0; us < ss; us++) ws[us] = arguments[us];
              Gs.N("warn", ...ws)
            },
            error() {
              for (var ss = arguments.length, ws = new Array(ss), us = 0; us < ss; us++) ws[us] = arguments[us];
              Gs.N("error", ...ws)
            },
            critical() {
              for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
              console.error(ss, ...Gs)
            },
            uninitializedWarning(ss) {
              Gs.error(`You must initialize PostHog before calling ${ss}`)
            },
            createLogger: (ws, Gs) => Tn(`${ss} ${ws}`, Gs)
          };
          return Gs
        },
        hn = Tn("[PostHog.js]"),
        Sn = hn.createLogger;

      function tn(ss, ws) {
        if (!Qn(ss))
          if (Zn(ss)) ss.forEach(ws);
          else if (mn(ss)) ss.forEach(((ss, Gs) => ws(ss, Gs)));
        else
          for (const Gs in ss) jn.call(ss, Gs) && ws(ss[Gs], Gs)
      }

      function Rn(ss, ws, Gs, us) {
        const {
          capture: ns = !1,
          passive: cs = !0
        } = null != us ? us : {};
        null == ss || ss.addEventListener(ws, Gs, {
          capture: ns,
          passive: cs
        })
      }
      const Wn = ["localhost", "127.0.0.1"],
        Vn = ss => {
          const ws = null == nn ? void 0 : nn.createElement("a");
          return xn(ws) ? null : (ws.href = ss, ws)
        },
        Ln = () => {},
        pn = ss => {
          var ws;
          if (Un(ss)) return null !== (ws = ss.__posthog_layer__) && void 0 !== ws ? ws : ss.__rrweb_layer__
        };

      function vn(ss, ws, Gs) {
        try {
          if (!(ws in ss)) return Ln;
          const us = {
              next: ss[ws]
            },
            ns = Gs((function() {
              for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
              return us.next.apply(this, ws)
            }));
          return Un(ns) && (ns.prototype = ns.prototype || {}, Object.defineProperties(ns, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: us
            }
          })), ss[ws] = ns, () => {
            if (ss[ws] === ns) return void(ss[ws] = us.next);
            let Gs = ss[ws],
              cs = pn(Gs);
            for (; cs;) {
              if (cs.next === ns) return void(cs.next = us.next);
              Gs = cs.next, cs = pn(Gs)
            }
          }
        } catch (ss) {
          return Ln
        }
      }

      function Yn(ss, ws) {
        var Gs;
        const us = function(ss) {
            try {
              return "string" == typeof ss ? new URL(ss).hostname : "url" in ss ? new URL(ss.url).hostname : ss.hostname
            } catch (ss) {
              return null
            }
          }(ss),
          ns = {
            hostname: us,
            isHostDenied: !1
          };
        if (!(null === (Gs = ws.payloadHostDenyList) || void 0 === Gs ? void 0 : Gs.length) || !(null == us ? void 0 : us.trim().length)) return ns;
        for (const cs of ws.payloadHostDenyList)
          if (us.endsWith(cs)) return {
            hostname: us,
            isHostDenied: !0
          };
        return ns
      }

      function an(ss) {
        var ws;
        const Gs = null == Gn || null === (ws = Gn.location) || void 0 === ws ? void 0 : ws.href;
        return xn(Gs) ? void 0 : function(ss, ws) {
          var Gs;
          const us = null == ss || null === (Gs = ss.config) || void 0 === Gs ? void 0 : Gs.get_current_url;
          if (!Un(us)) return ws;
          try {
            const ss = us(ws);
            return qn(ss) && ss ? ss : ws
          } catch (ss) {
            return hn.error("Error in get_current_url, falling back to window.location.href", ss), ws
          }
        }(ss, Gs)
      }
      const fn = "$stored_person_properties",
        Nn = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        Xn = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        An = [16, 15, 14, 13],
        dn = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        sc = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        wc = /[0-9A-Za-z_]/;

      function Gc(ss) {
        let ws = 0,
          Gs = !1;
        for (let us = ss.length - 1; us >= 0; us--) {
          let ns = ss.charCodeAt(us) - 48;
          Gs && (ns *= 2, ns > 9 && (ns -= 9)), ws += ns, Gs = !Gs
        }
        return ws % 10 == 0
      }
      const uc = 1e6;

      function nc(ss) {
        var ws;
        return Math.min(uc, null !== (ws = ss.payloadSizeLimitBytes) && void 0 !== ws ? ws : uc)
      }
      const cc = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: ss => ss,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: uc,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        Ec = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        Jc = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        Kc = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        jc = ss => {
          Qn(ss) || tn(Object.keys(ss), (ws => {
            (ss => {
              const ws = ss.toLowerCase();
              return Ec.includes(ws) || Kc.some((ss => ws.includes(ss)))
            })(ws) && (ss[ws] = "redacted")
          }))
        },
        bc = ["/s/", "/e/", "/i/"];

      function oc(ss, ws, Gs, us) {
        if (Qn(ss)) return ss;
        let ns = (null == ws ? void 0 : ws["content-length"]) || function(ss) {
          return new Blob([ss]).size
        }(ss);
        return qn(ns) && (ns = parseInt(ns)), ns > Gs ? `[SessionRecording] ${us} body too large to record (${ns} bytes)` : ss
      }

      function Zc(ss, ws) {
        if (Qn(ss)) return ss;
        let Gs = ss;
        return function(ss) {
          let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (Qn(ss)) return !1;
          if (qn(ss)) {
            if (ss = ss.trim(), ws ? Nn.test((ss || "").replace(/[- ]/g, "")) : function(ss) {
                let ws;
                for (Xn.lastIndex = 0; ws = Xn.exec(ss);) {
                  const ss = ws[2];
                  if (!ss) continue;
                  const Gs = ss.replace(/[- ]/g, "");
                  for (let ws = 0; Gs.length > ws; ws++)
                    for (const ss of An) {
                      const us = ws + ss;
                      if (Gs.length >= us) {
                        const ss = Gs.slice(ws, us);
                        if (Nn.test(ss) && Gc(ss)) return !0
                      }
                    }
                }
                return !1
              }(ss)) return !1;
            if (ws ? dn.test(ss) : function(ss) {
                let ws;
                for (sc.lastIndex = 0; ws = sc.exec(ss);) {
                  const ss = ws[1],
                    Gs = ws[3];
                  if (!(ss && Gs && wc.test(ss) && wc.test(Gs))) return !0
                }
                return !1
              }(ss)) return !1
          }
          return !0
        }(Gs, !1) || (Gs = "[SessionRecording] " + ws + " body redacted"), tn(Jc, (ss => {
          (null == Gs ? void 0 : Gs.length) && -1 !== (null == Gs ? void 0 : Gs.indexOf(ss)) && (Gs = "[SessionRecording] " + ws + " body redacted as might contain: " + ss)
        })), Gs
      }
      const Uc = new WeakSet,
        Pc = Sn("[Recorder]"),
        xc = ss => "navigation" === ss.entryType,
        qc = ss => "resource" === ss.entryType,
        kc = () => {};

      function Qc(ss, ws) {
        var Gs;
        return xc(ws) && "complete" === (null === (Gs = ss.document) || void 0 === Gs ? void 0 : Gs.readyState) && ws.loadEventEnd > 0
      }

      function Mc(ss, ws) {
        return ws.recordInitialRequests ? ss.performance.getEntries().filter((Gs => Qc(ss, Gs) || qc(Gs) && ws.initiatorTypes.includes(Gs.initiatorType))) : ws.performanceEntryTypeToObserve.includes("navigation") ? function(ss) {
          var ws;
          return "complete" !== (null === (ws = ss.document) || void 0 === ws ? void 0 : ws.readyState) ? [] : ss.performance.getEntriesByType("navigation").filter((ws => Qc(ss, ws)))
        }(ss) : []
      }

      function lc(ss, ws) {
        return !!ws && (Cn(ws) || ws[ss])
      }

      function Cc(ss) {
        if ("undefined" == typeof Request) return !1;
        if (ss instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(ss)
        } catch (ss) {
          return !1
        }
      }
      const mc = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function gc(ss) {
        let {
          type: ws,
          recordBody: Gs,
          headers: us,
          url: ns
        } = ss;

        function cs(ss) {
          const ws = Object.keys(us).find((ss => "content-type" === ss.toLowerCase())),
            Gs = ws && us[ws];
          return ss.some((ss => null == Gs ? void 0 : Gs.toLowerCase().includes(ss)))
        }
        if (!Gs) return !1;
        if (function ss(ws) {
            try {
              return "string" == typeof ws ? ws.startsWith("blob:") : ws instanceof URL ? "blob:" === ws.protocol : !!Cc(ws) && ss(ws.url)
            } catch (ss) {
              return !1
            }
          }(ns)) return !1;
        if (cs(mc)) return !1;
        if (Cn(Gs)) return !0;
        if (Zn(Gs)) return cs(Gs);
        const Es = Gs[ws];
        return Cn(Es) ? Es : cs(Es)
      }

      function rc(ss, ws, Gs, us, ns) {
        return Dc.apply(this, arguments)
      }

      function Dc() {
        return Dc = cs((function*(ss, ws, Gs, us, ns) {
          let cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (cs > 10) return Pc.warn("Failed to get performance entry for request", {
            url: Gs,
            initiatorType: ws
          }), null;
          const Es = function(ss, ws) {
            for (let Gs = ss.length - 1; Gs >= 0; Gs -= 1)
              if (ws(ss[Gs])) return ss[Gs]
          }(ss.performance.getEntriesByName(Gs), (ss => qc(ss) && ss.initiatorType === ws && (xn(us) || ss.startTime >= us) && (xn(ns) || ns >= ss.startTime)));
          return Es || (yield new Promise((ss => setTimeout(ss, 50 * cs))), rc(ss, ws, Gs, us, ns, cs + 1))
        })), Dc.apply(this, arguments)
      }

      function yc(ss) {
        let {
          body: ws,
          options: Gs,
          url: us
        } = ss;
        if (Qn(ws)) return null;
        const {
          hostname: ns,
          isHostDenied: cs
        } = Yn(us, Gs);
        if (cs) return ns + " is in deny list";
        if (qn(ws)) return ws;
        if ((ss => "u" > typeof Document && ss instanceof Document)(ws)) return ws.textContent;
        if (mn(ws)) return function(ss) {
          let ws, Gs, us = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const ns = [];
          return tn(ss, (function(ss, us) {
            xn(ss) || xn(us) || "undefined" === us || (ws = encodeURIComponent((ss => ss instanceof File)(ss) ? ss.name : ss.toString()), Gs = encodeURIComponent(us), ns[ns.length] = Gs + "=" + ws)
          })), ns.join(us)
        }(ws);
        if (Pn(ws)) try {
          return JSON.stringify(ws)
        } catch (ws) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(ws)
      }

      function Fc(ss, ws) {
        let {
          entry: Gs,
          method: ns,
          status: cs,
          networkRequest: Es,
          isInitial: Ks,
          start: bs,
          end: os,
          url: Zs,
          initiatorType: Us
        } = ws;
        bs = Gs ? Gs.startTime : bs, os = Gs ? Gs.responseEnd : os;
        const Ps = Math.floor(Date.now() - ss.performance.now()),
          xs = Math.floor(Ps + (bs || 0)),
          qs = [us(us({}, Gs ? JSON.parse(JSON.stringify(Gs.toJSON())) : {
            name: Zs
          }), {}, {
            startTime: xn(bs) ? void 0 : Math.round(bs),
            endTime: xn(os) ? void 0 : Math.round(os),
            timeOrigin: Ps,
            timestamp: xs,
            method: ns,
            initiatorType: Us || (Gs ? Gs.initiatorType : void 0),
            status: cs,
            requestHeaders: Es.requestHeaders,
            requestBody: Es.requestBody,
            responseHeaders: Es.responseHeaders,
            responseBody: Es.responseBody,
            isInitial: Ks
          })];
        if ((ss => !kn(ss) && ("navigation" === ss.entryType || "resource" === ss.entryType))(Gs))
          for (const us of Gs.serverTiming || []) qs.push({
            timeOrigin: Ps,
            timestamp: xs,
            startTime: Math.round(Gs.startTime),
            name: us.name,
            duration: us.duration,
            entryType: "serverTiming"
          });
        return qs
      }
      const zc = ["video/", "audio/"];

      function Oc(ss) {
        return Pn(ss) && Un(ss.getReader) && Un(ss.tee)
      }
      const Ic = "[SessionReplay] Timeout while trying to read body",
        ec = "[SessionReplay] Failed to read body";

      function Bc(ss) {
        return `${ec}: ${ss}`
      }

      function Hc(ss) {
        return `[SessionReplay] Body too large to record (> ${ss} bytes)`
      }

      function Tc(ss, ws) {
        if (!ws.streamNetworkBody) return function(ss) {
          return new Promise((ws => {
            const Gs = setTimeout((() => ws(Ic)), 500);
            try {
              ss.clone().text().then((ss => ws(ss)), (ss => ws(Bc(ss)))).finally((() => clearTimeout(Gs)))
            } catch (ss) {
              clearTimeout(Gs), ws(ec)
            }
          }))
        }(ss);
        const Gs = nc(ws);
        return function(ss, ws) {
          try {
            var Gs, us;
            const ns = null === (Gs = ss.headers) || void 0 === Gs || null === (us = Gs.get) || void 0 === us ? void 0 : us.call(Gs, "content-length");
            if (!ns) return !1;
            const cs = parseInt(ns, 10);
            return Number.isFinite(cs) && cs > ws
          } catch (ss) {
            return !1
          }
        }(ss, Gs) ? Promise.resolve(Hc(Gs)) : function(ss, ws) {
          return new Promise((Gs => {
            let us, ns = !1;

            function cs() {
              try {
                null == us || us.cancel().catch((() => {}))
              } catch (ss) {}
            }

            function Es(ss) {
              ns || (ns = !0, clearTimeout(Ks), cs(), Gs(ss))
            }
            const Ks = setTimeout((() => Es(Ic)), 500);
            let bs;
            try {
              bs = ss.clone()
            } catch (ss) {
              return void Es(ec)
            }
            const os = bs.body;
            if (!Oc(os) || "undefined" == typeof TextDecoder) {
              try {
                bs.text().then((ss => Es(ss)), (ss => Es(Bc(ss))))
              } catch (ss) {
                Es(ec)
              }
              return
            }
            try {
              us = os.getReader()
            } catch (ss) {
              return void Es(ec)
            }
            const Zs = [];
            let Us = 0;
            ! function ss() {
              us.read().then((Gs => {
                let {
                  done: us,
                  value: Ks
                } = Gs;
                if (ns) cs();
                else if (us) Es((new TextDecoder).decode(function(ss, ws) {
                  const Gs = new Uint8Array(ws);
                  let us = 0;
                  for (const ns of ss) Gs.set(ns, us), us += ns.byteLength;
                  return Gs
                }(Zs, Us)));
                else {
                  if (Ks) {
                    if (Us + Ks.byteLength > ws) return void Es(Hc(ws));
                    Us += Ks.byteLength, Zs.push(Ks)
                  }
                  ss()
                }
              }), (ss => Es(Bc(ss))))
            }()
          }))
        }(ss, Gs)
      }

      function hc(ss) {
        return Sc.apply(this, arguments)
      }

      function Sc() {
        return (Sc = cs((function*(ss) {
          let {
            r: ws,
            options: Gs,
            url: us
          } = ss;
          const {
            hostname: ns,
            isHostDenied: cs
          } = Yn(us, Gs);
          return cs ? Promise.resolve(ns + " is in deny list") : Tc(ws, Gs)
        }))).apply(this, arguments)
      }

      function tc(ss) {
        return Rc.apply(this, arguments)
      }

      function Rc() {
        return (Rc = cs((function*(ss) {
          let {
            r: ws,
            options: Gs,
            url: us
          } = ss;
          const ns = function(ss) {
            let {
              r: ws,
              options: Gs,
              url: us
            } = ss;
            var ns;
            if ("chunked" === ws.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const cs = null === (ns = ws.headers.get("Content-Type")) || void 0 === ns ? void 0 : ns.toLowerCase(),
              Es = zc.some((ss => null == cs ? void 0 : cs.startsWith(ss)));
            if (cs && Es) return `Content-Type ${cs} is not supported`;
            const {
              hostname: Ks,
              isHostDenied: bs
            } = Yn(us, Gs);
            return bs ? Ks + " is in deny list" : null
          }({
            r: ws,
            options: Gs,
            url: us
          });
          return kn(ns) ? Tc(ws, Gs) : Promise.resolve(ns)
        }))).apply(this, arguments)
      }
      let Wc = null;

      function Vc(ss, ws, Gs) {
        if (!("performance" in ws)) return () => {};
        if (Wc) return Pc.warn("Network observer already initialised, doing nothing"), () => {};
        const ns = Gs ? Object.assign({}, cc, Gs) : cc;
        let Es = !0,
          Ks = !1;
        const bs = ws => {
            if (!Es) return;
            const Gs = [];
            let cs = !1;
            ws.requests.forEach((ss => {
              const ws = "serverTiming" === ss.entryType;
              if (ws && cs) return;
              let us;
              try {
                us = ns.maskRequestFn(ss)
              } catch (ss) {
                return Ks || (Ks = !0, Pc.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(ws || (cs = !0))
              }
              ws || (cs = !us || (ss => !!ss && Uc.has(ss))(us)), us && Gs.push(us)
            })), Gs.length > 0 && ss(us(us({}, ws), {}, {
              requests: Gs
            }))
          },
          os = function(ss, ws, Gs) {
            try {
              ss({
                requests: Mc(ws, Gs).flatMap((ss => Fc(ws, {
                  entry: ss,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (ss) {
              Pc.error("Failed to capture initial performance entries for network capture", ss)
            }
            const us = ws.PerformanceObserver,
              ns = null == us ? void 0 : us.supportedEntryTypes;
            if (!us || !Zn(ns)) return;
            const cs = ns.filter((ss => Gs.performanceEntryTypeToObserve.includes(ss)));
            if (!cs.length) return;
            const Es = new us((us => {
              ss({
                requests: us.getEntries().filter((ss => xc(ss) || qc(ss) && Gs.initiatorTypes.includes(ss.initiatorType) && (ss => !Gs.recordBody && !Gs.recordHeaders || "xmlhttprequest" !== ss.initiatorType && "fetch" !== ss.initiatorType)(ss))).flatMap((ss => Fc(ws, {
                  entry: ss,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return Es.observe({
              entryTypes: cs
            }), () => {
              Es.disconnect()
            }
          }(bs, ws, ns),
          Zs = ns.recordHeaders || ns.recordBody;
        if (!os && !Zs) return Es = !1, kc;
        let Us = () => {},
          Ps = () => {};
        return Zs && (Us = function(ss, ws, Gs) {
          if (!Gs.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const us = lc("request", Gs.recordHeaders),
            ns = lc("response", Gs.recordHeaders),
            cs = vn(ws.XMLHttpRequest.prototype, "open", (cs => function(Es, Ks) {
              let bs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                os = arguments.length > 3 ? arguments[3] : void 0,
                Zs = arguments.length > 4 ? arguments[4] : void 0;
              const Us = this;
              try {
                const cs = new Request(Ks),
                  bs = {};
                let os, Zs;
                const Ps = {},
                  xs = Us.setRequestHeader.bind(Us);
                Us.setRequestHeader = (ss, ws) => (Ps[ss] = ws, xs(ss, ws)), us && (bs.requestHeaders = Ps);
                const qs = Us.send.bind(Us);
                Us.send = ss => (gc({
                  type: "request",
                  headers: Ps,
                  url: Ks,
                  recordBody: Gs.recordBody
                }) && (bs.requestBody = yc({
                  body: ss,
                  options: Gs,
                  url: Ks
                })), os = ws.performance.now(), qs(ss));
                const ks = () => {
                    Us.removeEventListener("readystatechange", Qs), Us.removeEventListener("error", ks), Us.removeEventListener("abort", ks), Us.removeEventListener("timeout", ks)
                  },
                  Qs = () => {
                    if (Us.readyState !== Us.DONE) return;
                    ks(), Zs = ws.performance.now();
                    const us = {};
                    Us.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((ss => {
                      const ws = ss.split(": "),
                        Gs = ws.shift(),
                        ns = ws.join(": ");
                      Gs && (us[Gs] = ns)
                    })), ns && (bs.responseHeaders = us), gc({
                      type: "response",
                      headers: us,
                      url: Ks,
                      recordBody: Gs.recordBody
                    }) && (bs.responseBody = yc({
                      body: Us.response,
                      options: Gs,
                      url: Ks
                    })), rc(ws, "xmlhttprequest", cs.url, os, Zs).then((Gs => {
                      ss({
                        requests: Fc(ws, {
                          entry: Gs,
                          method: Es,
                          status: null == Us ? void 0 : Us.status,
                          networkRequest: bs,
                          start: os,
                          end: Zs,
                          url: Ks.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                Us.addEventListener("readystatechange", Qs), Us.addEventListener("error", ks), Us.addEventListener("abort", ks), Us.addEventListener("timeout", ks)
              } catch (ss) {
                Pc.error("Failed to instrument XHR for network capture", ss)
              }
              cs.call(Us, Es, Ks.toString(), bs, os, Zs)
            }));
          return () => {
            cs()
          }
        }(bs, ws, ns), Ps = !0 === ns.captureFetchSynchronously ? function(ss, ws, Gs) {
          if (!Gs.initiatorTypes.includes("fetch")) return () => {};
          const us = lc("request", Gs.recordHeaders),
            ns = lc("response", Gs.recordHeaders),
            Es = vn(ws, "fetch", (Es => function(Ks, bs) {
              let os;
              try {
                os = new Request(Ks, bs)
              } catch (ss) {
                Pc.error("Failed to instrument fetch for network capture", ss);
                try {
                  return Promise.resolve(Es(Ks, bs))
                } catch (ss) {
                  return new Promise(((Gs, us) => us(ss)))
                }
              }
              const Zs = {};
              let Us, Ps;
              const xs = cs((function*() {
                  try {
                    const ss = {};
                    os.headers.forEach(((ws, Gs) => {
                      ss[Gs] = ws
                    })), us && (Zs.requestHeaders = ss), !Oc(null == bs ? void 0 : bs.body) && gc({
                      type: "request",
                      headers: ss,
                      url: Ks,
                      recordBody: Gs.recordBody
                    }) && (Zs.requestBody = yield hc({
                      r: os,
                      options: Gs,
                      url: Ks
                    }))
                  } catch (ss) {
                    Pc.error("Failed to record fetch request for network capture", ss)
                  }
                }))(),
                qs = (ks = cs((function*(ss) {
                  try {
                    const ws = {};
                    ss.headers.forEach(((ss, Gs) => {
                      ws[Gs] = ss
                    })), ns && (Zs.responseHeaders = ws), gc({
                      type: "response",
                      headers: ws,
                      url: Ks,
                      recordBody: Gs.recordBody
                    }) && (Zs.responseBody = yield tc({
                      r: ss,
                      options: Gs,
                      url: Ks
                    }))
                  } catch (ss) {
                    Pc.error("Failed to record fetch response for network capture", ss)
                  }
                })), function(ss) {
                  return ks.apply(this, arguments)
                });
              var ks;
              try {
                Us = ws.performance.now()
              } catch (ss) {}
              let Qs;
              try {
                Qs = Cc(Ks) ? Es(os) : Es(Ks, bs)
              } catch (ss) {
                Qs = new Promise(((Gs, us) => us(ss)))
              }
              const Ms = Promise.resolve(Qs).then((ss => {
                try {
                  Ps = ws.performance.now()
                } catch (ss) {}
                return {
                  status: "fulfilled",
                  response: ss
                }
              }), (ss => ({
                status: "rejected",
                error: ss
              })));
              return cs((function*() {
                let Gs;
                try {
                  yield xs;
                  const ss = yield Ms;
                  if ("rejected" === ss.status) throw ss.error;
                  return Gs = ss.response, yield qs(Gs), Gs
                } finally {
                  (us = Gs, rc(ws, "fetch", os.url, Us, Ps).then((Gs => {
                    ss({
                      requests: Fc(ws, {
                        entry: Gs,
                        method: os.method,
                        status: null == us ? void 0 : us.status,
                        networkRequest: Zs,
                        start: Us,
                        end: Ps,
                        url: os.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var us
              }))()
            }));
          return () => {
            Es()
          }
        }(bs, ws, ns) : function(ss, ws, Gs) {
          if (!Gs.initiatorTypes.includes("fetch")) return () => {};
          const us = lc("request", Gs.recordHeaders),
            ns = lc("response", Gs.recordHeaders),
            Es = vn(ws, "fetch", (Es => function() {
              var Ks = cs((function*(cs, Ks) {
                let bs, os;
                try {
                  bs = new Request(cs, Ks)
                } catch (ss) {
                  return Pc.error("Failed to instrument fetch for network capture", ss), Es(cs, Ks)
                }
                const Zs = {};
                let Us, Ps;
                try {
                  try {
                    const ss = {};
                    bs.headers.forEach(((ws, Gs) => {
                      ss[Gs] = ws
                    })), us && (Zs.requestHeaders = ss), !Oc(null == Ks ? void 0 : Ks.body) && gc({
                      type: "request",
                      headers: ss,
                      url: cs,
                      recordBody: Gs.recordBody
                    }) && (Zs.requestBody = yield hc({
                      r: bs,
                      options: Gs,
                      url: cs
                    }))
                  } catch (ss) {
                    Pc.error("Failed to record fetch request for network capture", ss)
                  }
                  Us = ws.performance.now(), os = Cc(cs) ? yield Es(bs): yield Es(cs, Ks), Ps = ws.performance.now();
                  try {
                    const ss = {};
                    os.headers.forEach(((ws, Gs) => {
                      ss[Gs] = ws
                    })), ns && (Zs.responseHeaders = ss), gc({
                      type: "response",
                      headers: ss,
                      url: cs,
                      recordBody: Gs.recordBody
                    }) && (Zs.responseBody = yield tc({
                      r: os,
                      options: Gs,
                      url: cs
                    }))
                  } catch (ss) {
                    Pc.error("Failed to record fetch response for network capture", ss)
                  }
                  return os
                } finally {
                  rc(ws, "fetch", bs.url, Us, Ps).then((Gs => {
                    ss({
                      requests: Fc(ws, {
                        entry: Gs,
                        method: bs.method,
                        status: null == os ? void 0 : os.status,
                        networkRequest: Zs,
                        start: Us,
                        end: Ps,
                        url: bs.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(ss, ws) {
                return Ks.apply(this, arguments)
              }
            }()));
          return () => {
            Es()
          }
        }(bs, ws, ns)), Wc = () => {
          Es = !1, null == os || os(), Us(), Ps(), Wc = null
        }, Wc
      }
      const Lc = "$replay_override_sampling",
        pc = "$replay_override_linked_flag",
        vc = "$replay_override_url_trigger",
        Yc = "$replay_override_event_trigger",
        ac = "$session_is_sampled",
        fc = "$session_recording_url_trigger_activated_session",
        Nc = "$session_recording_event_trigger_activated_session",
        Xc = "$posthog_sr_group_event_trigger_",
        Ac = "$posthog_sr_group_url_trigger_",
        dc = "$sess_rec_flush_size",
        ic = "$sdk_debug_replay_event_trigger_status",
        sE = "$sdk_debug_replay_linked_flag_trigger_status",
        wE = "$sdk_debug_replay_matched_recording_trigger_groups",
        GE = "$sdk_debug_replay_pending_trigger_conditions",
        uE = "$sdk_debug_replay_remote_trigger_matching_config",
        nE = "$sdk_debug_replay_trigger_groups_count",
        cE = "$sdk_debug_replay_url_trigger_status",
        EE = "$sdk_debug_rrweb_attached",
        JE = "$sdk_debug_rrweb_start_attempted",
        KE = "$session_recording_start_reason",
        jE = "disabled",
        bE = "sampled",
        oE = "active",
        ZE = "buffering",
        UE = "paused",
        PE = "rrweb_error",
        xE = "trigger_activated",
        qE = "trigger_pending",
        kE = "trigger_disabled";

      function QE(ss, ws, Gs, us, ns, cs) {
        return 0 === ws ? kE : (null == ss ? void 0 : ss.get_property(Gs ? us + Gs : ns)) === cs ? xE : qE
      }

      function ME(ss, ws, Gs) {
        return ws.some((ws => {
          var us;
          return "regex" === ws.matching && (null !== (us = null == Gs ? void 0 : Gs.get(ws.url)) && void 0 !== us ? us : new RegExp(ws.url)).test(ss)
        }))
      }

      function lE(ss) {
        return ss.includes("trigger_activated") ? xE : ss.includes("trigger_pending") ? qE : kE
      }

      function CE(ss) {
        const ws = new Set(ss);
        switch (ws.delete(kE), ws.size) {
          case 0:
            return kE;
          case 1:
            return Array.from(ws)[0];
          default:
            return qE
        }
      }
      var mE = class {
          constructor(ss) {
            this.q = ss
          }
          triggerStatus(ss) {
            return lE(this.q.map((ws => ws.triggerStatus(ss))))
          }
          triggerStatusNoSideEffects(ss) {
            return lE(this.q.map((ws => ws.triggerStatusNoSideEffects(ss))))
          }
          stop() {
            this.q.forEach((ss => ss.stop()))
          }
        },
        gE = class {
          constructor(ss) {
            this.q = ss
          }
          triggerStatus(ss) {
            return CE(this.q.map((ws => ws.triggerStatus(ss))))
          }
          triggerStatusNoSideEffects(ss) {
            return CE(this.q.map((ws => ws.triggerStatusNoSideEffects(ss))))
          }
          stop() {
            this.q.forEach((ss => ss.stop()))
          }
        },
        rE = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return xE
          }
          stop() {}
        };
      const DE = ss => "sessionRecording" in ss;
      var yE = class {
          constructor(ss, ws) {
            this._instance = ss, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = ws
          }
          onConfig(ss) {
            var ws, Gs;
            this.j = (DE(ss) ? Pn(ss.sessionRecording) ? null === (ws = ss.sessionRecording) || void 0 === ws ? void 0 : ws.urlTriggers : [] : null == ss ? void 0 : ss.urlTriggers) || [], this.B = (DE(ss) ? Pn(ss.sessionRecording) ? null === (Gs = ss.sessionRecording) || void 0 === Gs ? void 0 : Gs.urlBlocklist : [] : null == ss ? void 0 : ss.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const ss of this.j)
              if ("regex" === ss.matching && !this.H.has(ss.url)) try {
                this.H.set(ss.url, new RegExp(ss.url))
              } catch (ws) {
                hn.error("Invalid URL trigger regex pattern:", ss.url, ws)
              }
            for (const ss of this.B)
              if ("regex" === ss.matching && !this.U.has(ss.url)) try {
                this.U.set(ss.url, new RegExp(ss.url))
              } catch (ws) {
                hn.error("Invalid URL blocklist regex pattern:", ss.url, ws)
              }
          }
          onRemoteConfig(ss) {
            this.onConfig(ss)
          }
          Z(ss) {
            return QE(this._instance, this.j.length, this.V, Ac, fc, ss)
          }
          triggerStatus(ss) {
            const ws = this.triggerStatusNoSideEffects(ss);
            return this._instance.register_for_session({
              [cE]: ws
            }), ws
          }
          triggerStatusNoSideEffects(ss) {
            return this.Z(ss)
          }
          isCurrentUrlBlocked() {
            const ss = an(this._instance);
            if (!ss) return !1;
            try {
              return ME(ss, this.B, this.U)
            } catch (ss) {
              return !0
            }
          }
          checkUrlBlocklist(ss, ws) {
            const Gs = an(this._instance);
            if (!Gs) return;
            if (Gs === this.W) return;
            this.W = Gs;
            const us = this.urlBlocked,
              ns = ME(Gs, this.B, this.U);
            us && ns || (ns && !us ? ss() : !ns && us && ws())
          }
          checkUrlTriggerConditions(ss, ws, Gs, us) {
            const ns = an(this._instance);
            if (!ns) return;
            if (ns === this.W) return;
            this.W = ns;
            const cs = this.urlBlocked,
              Es = ME(ns, this.B, this.U);
            Es && !cs ? ss() : !Es && cs && ws();
            const Ks = this.Z(us) === xE,
              bs = ME(ns, this.j, this.H);
            !Ks && bs && Gs("url", ns)
          }
          stop() {
            this.W = ""
          }
        },
        FE = class {
          constructor(ss) {
            this._instance = ss, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const ss = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [sE]: ss
            }), ss
          }
          triggerStatusNoSideEffects() {
            let ss = qE;
            return Qn(this.linkedFlag) && (ss = kE), this.linkedFlagSeen && (ss = xE), ss
          }
          onConfig(ss, ws) {
            var Gs;
            if (this.linkedFlag = (DE(ss) ? Pn(ss.sessionRecording) ? null === (Gs = ss.sessionRecording) || void 0 === Gs ? void 0 : Gs.linkedFlag : null : null == ss ? void 0 : ss.linkedFlag) || null, !Qn(this.linkedFlag) && !this.linkedFlagSeen) {
              const ss = qn(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                Gs = qn(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((us, ns) => {
                let cs = !1;
                if (Pn(ns) && ss in ns) {
                  const ws = ns[ss];
                  cs = Cn(ws) ? !0 === ws : Gs ? ws === Gs : !!ws
                }
                const Es = cs && !this.linkedFlagSeen;
                this.linkedFlagSeen = cs, Es && ws(ss, Gs)
              }))
            }
          }
          onRemoteConfig(ss, ws) {
            this.onConfig(ss, ws)
          }
          stop() {
            this.J()
          }
        },
        zE = class {
          constructor(ss, ws) {
            this._instance = ss, this.K = [], this.V = ws
          }
          onConfig(ss) {
            var ws;
            this.K = (DE(ss) ? Pn(ss.sessionRecording) ? null === (ws = ss.sessionRecording) || void 0 === ws ? void 0 : ws.eventTriggers : [] : null == ss ? void 0 : ss.eventTriggers) || []
          }
          onRemoteConfig(ss) {
            this.onConfig(ss)
          }
          X(ss) {
            return QE(this._instance, this.K.length, this.V, Xc, Nc, ss)
          }
          triggerStatus(ss) {
            const ws = this.triggerStatusNoSideEffects(ss);
            return this._instance.register_for_session({
              [ic]: ws
            }), ws
          }
          triggerStatusNoSideEffects(ss) {
            return this.X(ss)
          }
          checkEventTriggerConditions(ss, ws, Gs) {
            if (0 === this.K.length) return;
            const us = this.X(Gs) === xE,
              ns = this.K.includes(ss);
            !us && ns && ws("event", ss)
          }
          stop() {}
        },
        OE = class {
          constructor(ss, ws, Gs) {
            if (this._instance = ss, this.group = ws, this.Y = new yE(ss, ws.id), this.tt = new zE(ss, ws.id), this.et = new FE(ss), ws.conditions.events && ws.conditions.events.length > 0 || ws.conditions.urls && ws.conditions.urls.length > 0 || ws.conditions.flag) {
              const ss = (ws.conditions.events || []).map((ss => ss.name)),
                us = {
                  urlTriggers: ws.conditions.urls || [],
                  eventTriggers: ss,
                  linkedFlag: ws.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(us), this.tt.onConfig(us), this.et.onConfig(us, Gs);
              const ns = [this.tt, this.Y, this.et];
              this.nt = "any" === ws.conditions.matchType ? new mE(ns) : new gE(ns)
            } else this.nt = new rE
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
                status: ws
              } = ss;
              return ws === qE
            })).map((ss => {
              let {
                label: ws
              } = ss;
              return ws
            }))
          }
          checkEventTriggerConditions(ss, ws, Gs) {
            this.tt.checkEventTriggerConditions(ss, ws, Gs)
          }
          checkUrlTriggerConditions(ss, ws, Gs, us) {
            this.Y.checkUrlTriggerConditions(ss, ws, Gs, us)
          }
          activateTrigger(ss, ws) {
            var Gs;
            const us = "url" === ss ? Ac + this.group.id : Xc + this.group.id;
            null === (Gs = this._instance.persistence) || void 0 === Gs || Gs.register({
              [us]: ws
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function IE(ss) {
        if (ss.rrwebError) return PE;
        if (!ss.receivedFlags) return ZE;
        if (!ss.isRecordingEnabled) return jE;
        if (ss.urlTriggerMatching.urlBlocked) return UE;
        const ws = !0 === ss.isSampled,
          Gs = new mE([ss.eventTriggerMatching, ss.urlTriggerMatching, ss.linkedFlagMatching]).triggerStatus(ss.sessionId);
        return ws ? bE : "trigger_activated" === Gs ? oE : "trigger_pending" === Gs ? ZE : !1 === ss.isSampled ? jE : oE
      }

      function eE(ss) {
        if (ss.rrwebError) return PE;
        if (!ss.receivedFlags) return ZE;
        if (!ss.isRecordingEnabled) return jE;
        if (ss.urlTriggerMatching.urlBlocked) return UE;
        const ws = new gE([ss.eventTriggerMatching, ss.urlTriggerMatching, ss.linkedFlagMatching]).triggerStatus(ss.sessionId),
          Gs = ws !== kE,
          us = Cn(ss.isSampled);
        return Gs && "trigger_pending" === ws ? ZE : Gs && "trigger_disabled" === ws || us && !ss.isSampled ? jE : !0 === ss.isSampled ? bE : oE
      }

      function BE() {
        const ss = [];
        return function(ws, Gs) {
          if (Pn(Gs) || Zn(Gs)) {
            for (; ss.length > 0 && ss[ss.length - 1] !== this;) ss.pop();
            return ss.includes(Gs) ? "[Circular]" : (ss.push(Gs), Gs)
          }
          return Gs
        }
      }

      function HE(ss) {
        try {
          const ws = JSON.stringify(ss, BE());
          return ws ? new Blob([ws]).size : 0
        } catch (ss) {
          return -1
        }
      }

      function TE(ss) {
        if (kn(ss)) return 4;
        if (xn(ss)) return 0;
        switch (typeof ss) {
          case "string":
            return ss.length + 2;
          case "number":
            return String(ss).length;
          case "boolean":
            return ss ? 4 : 5;
          case "object": {
            if (Zn(ss)) {
              let ws = 2;
              for (let Gs = 0; ss.length > Gs; Gs++) {
                Gs > 0 && (ws += 1);
                const us = ss[Gs];
                ws += xn(us) || kn(us) ? 4 : TE(us)
              }
              return ws
            }
            const ws = ss;
            let Gs = 2,
              us = !0;
            for (const ss in ws) {
              if (!{}.hasOwnProperty.call(ws, ss)) continue;
              const ns = ws[ss];
              xn(ns) || (us || (Gs += 1), us = !1, Gs += ss.length + 3 + TE(ns))
            }
            return Gs
          }
          default:
            return 0
        }
      }

      function hE(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (ss.size >= ws && ss.data.length > 1) {
          const ws = Math.floor(ss.data.length / 2),
            Gs = ss.sizes.slice(0, ws),
            us = ss.sizes.slice(ws);
          return [hE({
            size: Gs.reduce(((ss, ws) => ss + ws), 0),
            data: ss.data.slice(0, ws),
            sizes: Gs,
            sessionId: ss.sessionId,
            windowId: ss.windowId
          }), hE({
            size: us.reduce(((ss, ws) => ss + ws), 0),
            data: ss.data.slice(ws),
            sizes: us,
            sessionId: ss.sessionId,
            windowId: ss.windowId
          })].flatMap((ss => ss))
        }
        return [ss]
      }
      var SE = Uint8Array,
        tE = Uint16Array,
        RE = Uint32Array,
        WE = new SE([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        VE = new SE([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        LE = new SE([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        pE = function(ss, ws) {
          for (var Gs = new tE(31), us = 0; 31 > us; ++us) Gs[us] = ws += 1 << ss[us - 1];
          var ns = new RE(Gs[30]);
          for (us = 1; 30 > us; ++us)
            for (var cs = Gs[us]; Gs[us + 1] > cs; ++cs) ns[cs] = cs - Gs[us] << 5 | us;
          return [Gs, ns]
        },
        vE = pE(WE, 2),
        YE = vE[1];
      vE[0][28] = 258, YE[258] = 28;
      for (var aE = pE(VE, 0)[1], fE = new tE(32768), NE = 0; 32768 > NE; ++NE) {
        var XE = (43690 & NE) >>> 1 | (21845 & NE) << 1;
        fE[NE] = ((65280 & (XE = (61680 & (XE = (52428 & XE) >>> 2 | (13107 & XE) << 2)) >>> 4 | (3855 & XE) << 4)) >>> 8 | (255 & XE) << 8) >>> 1
      }
      var AE = function(ss, ws, Gs) {
          for (var us = ss.length, ns = 0, cs = new tE(ws); us > ns; ++ns) ++cs[ss[ns] - 1];
          var Es, Ks = new tE(ws);
          for (ns = 0; ws > ns; ++ns) Ks[ns] = Ks[ns - 1] + cs[ns - 1] << 1;
          if (Gs) {
            Es = new tE(1 << ws);
            var bs = 15 - ws;
            for (ns = 0; us > ns; ++ns)
              if (ss[ns])
                for (var os = ns << 4 | ss[ns], Zs = ws - ss[ns], Us = Ks[ss[ns] - 1]++ << Zs, Ps = Us | (1 << Zs) - 1; Ps >= Us; ++Us) Es[fE[Us] >>> bs] = os
          } else
            for (Es = new tE(us), ns = 0; us > ns; ++ns) Es[ns] = fE[Ks[ss[ns] - 1]++] >>> 15 - ss[ns];
          return Es
        },
        dE = new SE(288);
      for (NE = 0; 144 > NE; ++NE) dE[NE] = 8;
      for (NE = 144; 256 > NE; ++NE) dE[NE] = 9;
      for (NE = 256; 280 > NE; ++NE) dE[NE] = 7;
      for (NE = 280; 288 > NE; ++NE) dE[NE] = 8;
      var iE = new SE(32);
      for (NE = 0; 32 > NE; ++NE) iE[NE] = 5;
      var sJ = AE(dE, 9, 0),
        wJ = AE(iE, 5, 0),
        GJ = function(ss) {
          return (ss / 8 | 0) + (7 & ss && 1)
        },
        uJ = function(ss, ws, Gs) {
          (null == ws || 0 > ws) && (ws = 0), (null == Gs || Gs > ss.length) && (Gs = ss.length);
          var us = new(ss instanceof tE ? tE : ss instanceof RE ? RE : SE)(Gs - ws);
          return us.set(ss.subarray(ws, Gs)), us
        },
        nJ = function(ss, ws, Gs) {
          var us = ws / 8 | 0;
          ss[us] |= Gs <<= 7 & ws, ss[us + 1] |= Gs >>> 8
        },
        cJ = function(ss, ws, Gs) {
          var us = ws / 8 | 0;
          ss[us] |= Gs <<= 7 & ws, ss[us + 1] |= Gs >>> 8, ss[us + 2] |= Gs >>> 16
        },
        EJ = function(ss, ws) {
          for (var Gs = [], us = 0; ss.length > us; ++us) ss[us] && Gs.push({
            s: us,
            f: ss[us]
          });
          var ns = Gs.length,
            cs = Gs.slice();
          if (!ns) return [new SE(0), 0];
          if (1 == ns) {
            var Es = new SE(Gs[0].s + 1);
            return Es[Gs[0].s] = 1, [Es, 1]
          }
          Gs.sort((function(ss, ws) {
            return ss.f - ws.f
          })), Gs.push({
            s: -1,
            f: 25001
          });
          var Ks = Gs[0],
            bs = Gs[1],
            os = 0,
            Zs = 1,
            Us = 2;
          for (Gs[0] = {
              s: -1,
              f: Ks.f + bs.f,
              l: Ks,
              r: bs
            }; Zs != ns - 1;) Ks = Gs[Gs[Us].f > Gs[os].f ? os++ : Us++], bs = Gs[os != Zs && Gs[Us].f > Gs[os].f ? os++ : Us++], Gs[Zs++] = {
            s: -1,
            f: Ks.f + bs.f,
            l: Ks,
            r: bs
          };
          var Ps = cs[0].s;
          for (us = 1; ns > us; ++us) cs[us].s > Ps && (Ps = cs[us].s);
          var xs = new tE(Ps + 1),
            qs = JJ(Gs[Zs - 1], xs, 0);
          if (qs > ws) {
            us = 0;
            var ks = 0,
              Qs = qs - ws,
              Ms = 1 << Qs;
            for (cs.sort((function(ss, ws) {
                return xs[ws.s] - xs[ss.s] || ss.f - ws.f
              })); ns > us; ++us) {
              var ls = cs[us].s;
              if (ws >= xs[ls]) break;
              ks += Ms - (1 << qs - xs[ls]), xs[ls] = ws
            }
            for (ks >>>= Qs; ks > 0;) {
              var Cs = cs[us].s;
              ws > xs[Cs] ? ks -= 1 << ws - xs[Cs]++ - 1 : ++us
            }
            for (; us >= 0 && ks; --us) {
              var ms = cs[us].s;
              xs[ms] == ws && (--xs[ms], ++ks)
            }
            qs = ws
          }
          return [new SE(xs), qs]
        },
        JJ = function(ss, ws, Gs) {
          return -1 == ss.s ? Math.max(JJ(ss.l, ws, Gs + 1), JJ(ss.r, ws, Gs + 1)) : ws[ss.s] = Gs
        },
        KJ = function(ss) {
          for (var ws = ss.length; ws && !ss[--ws];);
          for (var Gs = new tE(++ws), us = 0, ns = ss[0], cs = 1, Es = function(ss) {
              Gs[us++] = ss
            }, Ks = 1; ws >= Ks; ++Ks)
            if (ss[Ks] == ns && Ks != ws) ++cs;
            else {
              if (!ns && cs > 2) {
                for (; cs > 138; cs -= 138) Es(32754);
                cs > 2 && (Es(cs > 10 ? cs - 11 << 5 | 28690 : cs - 3 << 5 | 12305), cs = 0)
              } else if (cs > 3) {
                for (Es(ns), --cs; cs > 6; cs -= 6) Es(8304);
                cs > 2 && (Es(cs - 3 << 5 | 8208), cs = 0)
              }
              for (; cs--;) Es(ns);
              cs = 1, ns = ss[Ks]
            } return [Gs.subarray(0, us), ws]
        },
        jJ = function(ss, ws) {
          for (var Gs = 0, us = 0; ws.length > us; ++us) Gs += ss[us] * ws[us];
          return Gs
        },
        bJ = function(ss, ws, Gs) {
          var us = Gs.length,
            ns = GJ(ws + 2);
          ss[ns] = 255 & us, ss[ns + 1] = us >>> 8, ss[ns + 2] = 255 ^ ss[ns], ss[ns + 3] = 255 ^ ss[ns + 1];
          for (var cs = 0; us > cs; ++cs) ss[ns + cs + 4] = Gs[cs];
          return 8 * (ns + 4 + us)
        },
        oJ = function(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs) {
          nJ(ws, Zs++, Gs), ++ns[256];
          for (var Us = EJ(ns, 15), Ps = Us[0], xs = Us[1], qs = EJ(cs, 15), ks = qs[0], Qs = qs[1], Ms = KJ(Ps), ls = Ms[0], Cs = Ms[1], ms = KJ(ks), gs = ms[0], rs = ms[1], Ds = new tE(19), ys = 0; ls.length > ys; ++ys) Ds[31 & ls[ys]]++;
          for (ys = 0; gs.length > ys; ++ys) Ds[31 & gs[ys]]++;
          for (var Fs = EJ(Ds, 7), zs = Fs[0], Os = Fs[1], Is = 19; Is > 4 && !zs[LE[Is - 1]]; --Is);
          var es, Bs, Hs, Ts, hs = os + 5 << 3,
            Ss = jJ(ns, dE) + jJ(cs, iE) + Es,
            ts = jJ(ns, Ps) + jJ(cs, ks) + Es + 14 + 3 * Is + jJ(Ds, zs) + (2 * Ds[16] + 3 * Ds[17] + 7 * Ds[18]);
          if (Ss >= hs && ts >= hs) return bJ(ws, Zs, ss.subarray(bs, bs + os));
          if (nJ(ws, Zs, 1 + (Ss > ts)), Zs += 2, Ss > ts) {
            es = AE(Ps, xs, 0), Bs = Ps, Hs = AE(ks, Qs, 0), Ts = ks;
            var Rs = AE(zs, Os, 0);
            for (nJ(ws, Zs, Cs - 257), nJ(ws, Zs + 5, rs - 1), nJ(ws, Zs + 10, Is - 4), Zs += 14, ys = 0; Is > ys; ++ys) nJ(ws, Zs + 3 * ys, zs[LE[ys]]);
            Zs += 3 * Is;
            for (var Ws = [ls, gs], Vs = 0; 2 > Vs; ++Vs) {
              var Ls = Ws[Vs];
              for (ys = 0; Ls.length > ys; ++ys) nJ(ws, Zs, Rs[ps = 31 & Ls[ys]]), Zs += zs[ps], ps > 15 && (nJ(ws, Zs, Ls[ys] >>> 5 & 127), Zs += Ls[ys] >>> 12)
            }
          } else es = sJ, Bs = dE, Hs = wJ, Ts = iE;
          for (ys = 0; Ks > ys; ++ys)
            if (us[ys] > 255) {
              var ps;
              cJ(ws, Zs, es[257 + (ps = us[ys] >>> 18 & 31)]), Zs += Bs[ps + 257], ps > 7 && (nJ(ws, Zs, us[ys] >>> 23 & 31), Zs += WE[ps]);
              var vs = 31 & us[ys];
              cJ(ws, Zs, Hs[vs]), Zs += Ts[vs], vs > 3 && (cJ(ws, Zs, us[ys] >>> 5 & 8191), Zs += VE[vs])
            } else cJ(ws, Zs, es[us[ys]]), Zs += Bs[us[ys]];
          return cJ(ws, Zs, es[256]), Zs + Bs[256]
        },
        ZJ = new RE([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        UJ = (new SE(0), function() {
          for (var ss = new RE(256), ws = 0; 256 > ws; ++ws) {
            for (var Gs = ws, us = 9; --us;) Gs = (1 & Gs && 3988292384) ^ Gs >>> 1;
            ss[ws] = Gs
          }
          return ss
        }()),
        PJ = function(ss, ws, Gs) {
          for (; Gs; ++ws) ss[ws] = Gs, Gs >>>= 8
        };

      function xJ(ss, ws) {
        var Gs = "";
        if (!ws && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(ss);
        for (var us = 0; ss.length > us;) {
          var ns = ss[us++];
          128 > ns || ws ? Gs += String.fromCharCode(ns) : 224 > ns ? Gs += String.fromCharCode((31 & ns) << 6 | 63 & ss[us++]) : 240 > ns ? Gs += String.fromCharCode((15 & ns) << 12 | (63 & ss[us++]) << 6 | 63 & ss[us++]) : (ns = ((15 & ns) << 18 | (63 & ss[us++]) << 12 | (63 & ss[us++]) << 6 | 63 & ss[us++]) - 65536, Gs += String.fromCharCode(55296 | ns >> 10, 56320 | 1023 & ns))
        }
        return Gs
      }
      var qJ = class {
        constructor(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var Gs, us, ns, cs;
          this._rrweb = ss, this.it = ws, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const ss = Date.now(),
              ws = ss - this.ot;
            ws > 0 ? (this.ct = Math.min(this.dt, this.ct + ws / 1e3 * this.ht), this.ot = ss) : this.ot = ss
          }, this.ft = ss => {
            if (!this.rt[ss]) {
              var ws, Gs;
              this.rt[ss] = !0;
              const us = this.vt(ss);
              null === (ws = (Gs = this.it).onBlockedNode) || void 0 === ws || ws.call(Gs, ss, us)
            }
          }, this.yt = ss => {
            const ws = this.vt(ss);
            if ("svg" !== (null == ws ? void 0 : ws.nodeName) && ws instanceof Element) {
              const ss = ws.closest("svg");
              if (ss) return [this._rrweb.mirror.getId(ss), ss]
            }
            return [ss, ws]
          }, this.vt = ss => this._rrweb.mirror.WEs(ss), this.bt = ss => {
            var ws, Gs, us, ns, cs, Es, Ks, bs;
            return (null !== (ws = null === (Gs = ss.removes) || void 0 === Gs ? void 0 : Gs.length) && void 0 !== ws ? ws : 0) + (null !== (us = null === (ns = ss.attributes) || void 0 === ns ? void 0 : ns.length) && void 0 !== us ? us : 0) + (null !== (cs = null === (Es = ss.texts) || void 0 === Es ? void 0 : Es.length) && void 0 !== cs ? cs : 0) + (null !== (Ks = null === (bs = ss.adds) || void 0 === bs ? void 0 : bs.length) && void 0 !== Ks ? Ks : 0)
          }, this.throttleMutations = ss => {
            if (3 !== ss.type || 0 !== ss.data.source) return ss;
            const ws = ss.data,
              Gs = this.bt(ws);
            if (ws.attributes) {
              const ss = ws.attributes.length;
              ws.attributes = ws.attributes.filter((ss => {
                const [ws] = this.yt(ss.id);
                return !this.wt.consumeRateLimit(ws) && ss
              }));
              const Gs = ss - ws.attributes.length;
              var us, ns;
              Gs > 0 && (null === (us = (ns = this.it).onDroppedAttributeMutations) || void 0 === us || us.call(ns, Gs))
            }
            const cs = this.bt(ws);
            if (0 === cs && Gs !== cs) return;
            if (this.kt) return ss;
            this.ut();
            const Es = TE(ss);
            var Ks, bs;
            return Es > this.ct ? (null === (Ks = (bs = this.it).onDroppedOversizedMutation) || void 0 === Ks || Ks.call(bs, Es), void this._t()) : (this.ct -= Es, ss)
          }, this._t = () => {
            if (this.St) return;
            const ss = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var ss, ws;
              this.St = void 0, this.st = Date.now(), null === (ss = (ws = this.it).requestFullSnapshot) || void 0 === ss || ss.call(ws)
            }), ss)
          }, this.wt = new rn({
            bucketSize: null !== (Gs = this.it.bucketSize) && void 0 !== Gs ? Gs : 100,
            refillRate: null !== (us = this.it.refillRate) && void 0 !== us ? us : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: hn
          }), this.dt = null !== (ns = this.it.bytesBucketSize) && void 0 !== ns ? ns : 0, this.ht = null !== (cs = this.it.bytesRefillRate) && void 0 !== cs ? cs : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const Es = this.it.resyncIntervalMs;
          this.xt = Mn(Es) && Number.isFinite(Es) && Es > 0 ? Es : 3e5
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
        return Mn(ss) && isFinite(ss) && Math.floor(ss) === ss
      }), Gn && !xn(Gn.crypto) && crypto;
      let kJ = null;
      const QJ = {
        At() {
          if (!kn(kJ)) return kJ;
          if (kJ = !0, xn(Gn)) kJ = !1;
          else try {
            const ss = "__support__";
            QJ.$t(ss, "xyz"), '"xyz"' !== QJ.Ot(ss) && (kJ = !1), QJ.Pt(ss)
          } catch (ss) {
            kJ = !1
          }
          return kJ
        },
        Lt(ss) {
          hn.error("sessionStorage error: ", ss)
        },
        Ot(ss) {
          try {
            return null == Gn ? void 0 : Gn.sessionStorage.getItem(ss)
          } catch (ss) {
            QJ.Lt(ss)
          }
          return null
        },
        Dt(ss) {
          try {
            return JSON.parse(QJ.Ot(ss)) || null
          } catch (ss) {}
          return null
        },
        $t(ss, ws) {
          try {
            return null == Gn || Gn.sessionStorage.setItem(ss, JSON.stringify(ws)), !0
          } catch (ss) {
            QJ.Lt(ss)
          }
          return !1
        },
        Pt(ss) {
          try {
            null == Gn || Gn.sessionStorage.removeItem(ss)
          } catch (ss) {
            QJ.Lt(ss)
          }
        }
      };
      Hn.DEBUG = !1, Hn.LIB_VERSION = "1.438.7", Hn.LIB_NAME = "web";
      var MJ = Hn,
        lJ = class {
          constructor(ss) {
            if (!ss.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = ss.get_property.bind(ss), this.Nt = ss.persistence.set_property.bind(ss.persistence)
          }
          trackSize(ss, ws) {
            this.Nt(dc, {
              sessionId: ss,
              size: this.currentTrackedSize(ss) + ws
            })
          }
          currentTrackedSize(ss) {
            const ws = this.Ft(dc);
            return Pn(Gs = ws) && qn(Gs.sessionId) && Mn(Gs.size) && ws.sessionId === ss ? ws.size : 0;
            var Gs
          }
        };

      function CJ(ss, ws) {
        return function(ss) {
          let ws = 0;
          for (let Gs = 0; ss.length > Gs; Gs++) ws = (ws << 5) - ws + ss.charCodeAt(Gs), ws |= 0;
          return Math.abs(ws)
        }(ss) % 100 < gn(100 * ws, 0, 100, hn)
      }
      const mJ = (ss, ws) => {
          if (!(ss => {
              try {
                new RegExp(ss)
              } catch (ss) {
                return !1
              }
              return !0
            })(ws)) return !1;
          try {
            return new RegExp(ws).test(ss)
          } catch (ss) {
            return !1
          }
        },
        gJ = ss => ss.toLowerCase(),
        rJ = {
          exact: (ss, ws) => ws.some((ws => ss.some((ss => ws === ss)))),
          is_not: (ss, ws) => ws.every((ws => ss.every((ss => ws !== ss)))),
          regex: (ss, ws) => ws.some((ws => ss.some((ss => mJ(ws, ss))))),
          not_regex: (ss, ws) => ws.every((ws => ss.every((ss => !mJ(ws, ss))))),
          icontains: (ss, ws) => ws.map(gJ).some((ws => ss.map(gJ).some((ss => ws.includes(ss))))),
          not_icontains: (ss, ws) => ws.map(gJ).every((ws => ss.map(gJ).every((ss => !ws.includes(ss))))),
          gt: (ss, ws) => ws.some((ws => {
            const Gs = parseFloat(ws);
            return !isNaN(Gs) && ss.some((ss => Gs > parseFloat(ss)))
          })),
          lt: (ss, ws) => ws.some((ws => {
            const Gs = parseFloat(ws);
            return !isNaN(Gs) && ss.some((ss => Gs < parseFloat(ss)))
          }))
        },
        DJ = new Set(["is_not", "not_icontains", "not_regex"]);

      function yJ(ss, ws, Gs) {
        return !ss || 0 === ss.length || ss.every((ss => {
          const us = "person" === ss.type ? Gs : ws,
            ns = null == us ? void 0 : us[ss.key],
            cs = ss.operator || "exact";
          if (xn(ns) || kn(ns)) return DJ.has(cs);
          const Es = rJ[cs];
          return !!Es && !xn(ss.value) && !kn(ss.value) && Es(Zn(ss.value) ? ss.value.map(String) : [String(ss.value)], Zn(ns) ? ns.map(String) : [String(ns)])
        }))
      }
      const FJ = Sn("[SessionRecording]");

      function zJ(ss, ws) {
        return ws ? ss : "!" + ss
      }

      function OJ(ss, ws) {
        return ss === ws || ss !== "!" + ws && null
      }
      var IJ = class {
          constructor(ss, ws, Gs, us, ns, cs, Es) {
            this._instance = ss, this.Y = ws, this.tt = Gs, this.et = us, this.qt = ns, this.jt = cs, this.Bt = Es, this.zt = null, this.Ht = eE
          }
          onRemoteConfig(ss) {
            this.zt = Mn(ss.sampleRate) ? ss.sampleRate : null, "any" === ss.triggerMatchType ? (this.Ut = new mE([this.tt, this.Y]), this.Ht = IE) : (this.Ut = new gE([this.tt, this.Y]), this.Ht = eE), this._instance.register_for_session({
              [uE]: ss.triggerMatchType
            }), this.Y.onConfig(ss), this.tt.onConfig(ss), this.et.onConfig(ss, ((ss, ws) => {
              this.qt("linked_flag_matched", {
                flag: ss,
                variant: ws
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
            const ws = this._instance.get_property("$session_recording_remote_config"),
              Gs = null == ws ? void 0 : ws.minimumDurationMilliseconds;
            return Mn(Gs) ? Gs : null
          }
          checkUrlTriggers(ss, ws, Gs, us) {
            this.Y.checkUrlTriggerConditions(ws, Gs, us, ss)
          }
          setupEventTriggerListeners(ss, ws, Gs) {
            if (0 !== this.tt.K.length && Qn(this.Wt)) return this.Wt = ss((ss => {
              try {
                this.tt.checkEventTriggerConditions(ss.event, Gs, ws)
              } catch (ss) {
                FJ.error("Could not activate event trigger", ss)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ss) {
            var ws;
            const Gs = this.zt;
            var us, ns;
            if (!Mn(Gs)) return null === (us = this._instance.persistence) || void 0 === us || us.unregister("$session_is_sampled"), void(null === (ns = this._instance.persistence) || void 0 === ns || ns.unregister("$replay_sample_rate"));
            const cs = this._instance.get_property(ac),
              Es = this._instance.get_property("$replay_sample_rate"),
              Ks = OJ(cs, ss),
              bs = Mn(Es) && Es !== Gs,
              os = xn(Es) && cs === ss,
              Zs = bs || os || !Cn(Ks),
              Us = Zs ? CJ(ss, Gs) : Ks;
            Zs && (Us ? this.qt("sampled") : FJ.warn(`Sample rate (${Gs}) has determined that this sessionId (${ss}) will not be sent to the server.`)), null === (ws = this._instance.persistence) || void 0 === ws || ws.register({
              $session_is_sampled: zJ(ss, Us),
              $replay_sample_rate: kn(Es) && cs === ss ? null : Gs
            })
          }
          ensureSamplingDecision(ss) {
            if (!Mn(this.zt)) return;
            const ws = this._instance.get_property(ac);
            Cn(OJ(ws, ss)) || this.makeSamplingDecisions(ss)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var ss, ws, Gs, us, ns;
            null === (ss = this._instance.persistence) || void 0 === ss || ss.unregister("$session_recording_event_trigger_activated_session"), null === (ws = this._instance.persistence) || void 0 === ws || ws.unregister("$session_recording_url_trigger_activated_session"), null === (Gs = this._instance.persistence) || void 0 === Gs || Gs.unregister("$session_is_sampled"), null === (us = this._instance.persistence) || void 0 === us || us.unregister("$replay_sample_rate"), null === (ns = this._instance.persistence) || void 0 === ns || ns.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(ss) {}
          hasPendingTriggers(ss) {
            var ws;
            return (null === (ws = this.Ut) || void 0 === ws ? void 0 : ws.triggerStatus(ss)) === qE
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
                status: ws
              } = ss;
              return ws === qE
            })).map((ss => {
              let {
                label: ws
              } = ss;
              return ws
            }))
          }
          stop() {
            var ss;
            null === (ss = this.Wt) || void 0 === ss || ss.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        eJ = class {
          constructor(ss, ws, Gs, us, ns) {
            this._instance = ss, this.Y = ws, this.qt = Gs, this.Vt = us, this.Bt = ns, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(ss) {
            ss.triggerGroups && 0 !== ss.triggerGroups.length ? (this.Jt(ss.triggerGroups), this._instance.register_for_session({
              [uE]: "v2_trigger_groups",
              [nE]: ss.triggerGroups.length
            }), this.Y.onConfig(ss)) : FJ.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(ss) {
            return function(ss) {
              if (ss.rrwebError) return PE;
              if (!ss.receivedFlags) return ZE;
              if (!ss.isRecordingEnabled) return jE;
              if (ss.urlTriggerMatching.urlBlocked) return UE;
              const ws = ss.triggerGroupMatchers,
                Gs = ss.triggerGroupSamplingResults;
              if (0 === ws.length) return jE;
              let us = !1,
                ns = !1;
              for (const cs of ws) {
                const ws = cs.triggerStatus(ss.sessionId);
                if ("trigger_activated" === ws) {
                  const ss = cs.group.id,
                    ws = Gs.get(ss);
                  xn(ws) ? hn.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: ss
                  }) : !0 === ws && (ns = !0)
                } else "trigger_pending" === ws && (us = !0)
              }
              return ns ? bE : us ? ZE : jE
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
            let ws = null;
            for (const Gs of this.Gt)
              if ("trigger_activated" === Gs.triggerStatus(ss)) {
                const ss = Gs.group.minDurationMs;
                Mn(ss) && (kn(ws) || ws > ss) && (ws = ss)
              } return ws
          }
          checkUrlTriggers(ss, ws, Gs, us) {
            this.Y.checkUrlBlocklist(ws, Gs);
            for (const ns of this.Gt) ns.checkUrlTriggerConditions(ws, Gs, (ws => {
              this.Kt(ns, void 0) && (ns.activateTrigger(ws, ss), this.updateActiveTriggers(ss), this.Bt(ws))
            }), ss)
          }
          setupEventTriggerListeners(ss, ws, Gs) {
            return this.Wt = ss((ss => {
              var Gs;
              if (this.Zt) return FJ.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (Gs = this.Wt) || void 0 === Gs || Gs.call(this), void(this.Wt = void 0);
              try {
                for (const Gs of this.Gt) Gs.checkEventTriggerConditions(ss.event, (us => {
                  if (!this.Kt(Gs, ss.properties)) return;
                  const ns = (Gs.group.conditions.events || []).filter((ws => ws.name === ss.event)),
                    cs = this._instance.get_property(fn);
                  ns.some((ws => !ws.properties || 0 === ws.properties.length || yJ(ws.properties, ss.properties, cs))) && (Gs.activateTrigger(us, ws), this.updateActiveTriggers(ws), this.Bt(us))
                }), ws)
              } catch (ss) {
                FJ.error("Could not activate event trigger for trigger groups", ss)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ss) {
            for (const Gs of this.Gt) {
              var ws;
              const us = Gs.group,
                ns = us.id,
                cs = us.sampleRate,
                Es = "$posthog_sr_group_sampling_" + ns,
                Ks = this._instance.get_property(Es);
              let bs = null,
                os = !1,
                Zs = !1,
                Us = !1;
              if (Pn(Ks)) {
                const ws = Ks.sessionId,
                  Gs = Ks.sampleRate,
                  us = Ks.sampled;
                os = "string" == typeof ws && ws !== ss, Zs = Mn(Gs) && Gs !== cs, bs = ws === ss && Mn(Gs) && Gs === cs && Cn(us) ? us : null
              } else bs = Ks === ss || null, os = "string" == typeof Ks && Ks !== ss, Us = Ks === ss;
              const Ps = os || Zs || Us || !Cn(bs),
                xs = Ps ? CJ(ss + ns, cs) : bs;
              Ps && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: ns,
                group_name: us.name,
                sampleRate: cs,
                isSampled: xs
              }), this.Qt.set(ns, xs), null === (ws = this._instance.persistence) || void 0 === ws || ws.register({
                [Es]: {
                  sessionId: ss,
                  sampleRate: cs,
                  sampled: xs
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
            var ss, ws, Gs;
            null === (ss = this._instance.persistence) || void 0 === ss || ss.unregister("$session_is_sampled"), null === (ws = this._instance.persistence) || void 0 === ws || ws.unregister("$replay_sample_rate"), null === (Gs = this._instance.persistence) || void 0 === Gs || Gs.unregister("$session_past_minimum_duration");
            for (const Es of this.Gt) {
              var us, ns, cs;
              const ss = Es.group.id;
              null === (us = this._instance.persistence) || void 0 === us || us.unregister("$posthog_sr_group_event_trigger_" + ss), null === (ns = this._instance.persistence) || void 0 === ns || ns.unregister("$posthog_sr_group_url_trigger_" + ss), null === (cs = this._instance.persistence) || void 0 === cs || cs.unregister("$posthog_sr_group_sampling_" + ss)
            }
          }
          updateActiveTriggers(ss) {
            const ws = [];
            for (const Gs of this.Gt) {
              const us = Gs.group,
                ns = us.id,
                cs = "trigger_activated" === Gs.triggerStatus(ss),
                Es = !0 === this.Qt.get(ns);
              cs && ws.push({
                id: ns,
                name: us.name,
                matched: !0,
                sampled: Es
              })
            }
            this._instance.register_for_session({
              [wE]: ws
            })
          }
          hasPendingTriggers(ss) {
            for (const ws of this.Gt)
              if ("trigger_pending" === ws.triggerStatus(ss)) return !0;
            return !1
          }
          getPendingTriggerConditions(ss) {
            return this.Gt.flatMap((ws => "trigger_pending" !== ws.triggerStatusNoSideEffects(ss) ? [] : ws.getPendingTriggerConditions(ss).map((ss => `trigger group "${ws.group.name}": ${ss}`))))
          }
          stop() {
            var ss;
            null === (ss = this.Wt) || void 0 === ss || ss.call(this), this.Wt = void 0, this.Gt.forEach((ss => ss.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(ss, ws) {
            const Gs = ss.group.conditions.properties;
            return !Gs || 0 === Gs.length || yJ(Gs, ws, this._instance.get_property(fn))
          }
          Jt(ss) {
            this.Gt.forEach((ss => ss.stop())), this.Gt = [], this.Qt.clear();
            for (const ws of ss) {
              const ss = new OE(this._instance, ws, ((ss, Gs) => {
                this.qt("linked_flag_matched", {
                  flag: ss,
                  variant: Gs,
                  group_id: ws.id,
                  group_name: ws.name
                }), this.Bt()
              }));
              this.Gt.push(ss)
            }
          }
        };
      const BJ = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        HJ = 1e5,
        TJ = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        hJ = [],
        SJ = () => !1,
        tJ = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        RJ = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        WJ = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        VJ = "Accommodation AdministrativeArea Country Place State".split(" "),
        LJ = {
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
            potentialAction: RJ,
            publisher: WJ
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
            item: hJ
          },
          Offer: {
            seller: WJ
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
            manufacturer: WJ,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: WJ,
            areaServed: VJ,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: hJ
          }
        },
        pJ = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), LJ.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), LJ.Event],
          [WJ, LJ.Organization],
          [VJ, LJ.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), LJ.Product]
        ];

      function vJ(ss, ws) {
        return jn.call(ss, ws) ? ss[ws] : void 0
      }

      function YJ(ss) {
        const ws = typeof ss;
        return kn(ss) || "string" === ws || "number" === ws || "boolean" === ws
      }

      function aJ(ss, ws) {
        return ws && function(ss) {
          return qn(ss) && /^(https?:\/\/|\/|\.\.?\/)/i.test(ss.trim())
        }(ss) ? ws(ss.trim()) || void 0 : ss
      }

      function fJ(ss, ws) {
        return Zn(ss) && ss.every(YJ) ? ss.map((ss => aJ(ss, ws))).filter((ss => !xn(ss))) : YJ(ss) ? aJ(ss, ws) : void 0
      }

      function NJ(ss, ws) {
        if ("string" != typeof ss) return;
        const Gs = ss.trim(),
          us = Gs.indexOf("#"),
          ns = 0 > us ? Gs : Gs.slice(us + 1);
        if (ns && !(0 > us && (/^[a-z][a-z\d+.-]*:/i.test(Gs) || Gs.includes("/") || Gs.includes("?")))) try {
          return ws(ns) ? ns : void 0
        } catch (ss) {
          return
        }
      }

      function XJ(ss) {
        if (jn.call(LJ, ss)) return LJ[ss];
        for (const [ws, Gs] of pJ)
          if (ws.includes(ss)) return Gs
      }

      function AJ(ss, ws, Gs) {
        Object.defineProperty(ss, ws, {
          configurable: !0,
          enumerable: !0,
          value: Gs,
          writable: !0
        })
      }

      function dJ(ss, ws, Gs, us) {
        if (Zn(ss)) {
          const ns = ss.map((ss => dJ(ss, ws, Gs, us))).filter((ss => !xn(ss)));
          return ns.length ? ns : void 0
        }
        return iJ(ss, ws, Gs, us) || void 0
      }

      function iJ(ss, ws, Gs, us) {
        if (!Pn(ss) || ! function(ss) {
            return ss.remainingNodes ? (ss.remainingNodes--, !0) : (ss.exceeded = !0, !1)
          }(Gs)) return null;
        const ns = vJ(ss, "@type"),
          cs = function(ss) {
            const ws = new Set,
              Gs = "string" == typeof ss ? [ss] : Zn(ss) ? ss : [],
              us = [];
            for (const ns of Gs) {
              if ("string" != typeof ns) continue;
              const ss = ns.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= ss.length && TJ.test(ss) && !ws.has(ss) && (ws.add(ss), us.push(ss), 20 === us.length)) break
            }
            return us
          }(ns),
          Es = cs.filter((ss => !!XJ(ss) && (!us || !us.length || us.includes(ss)))),
          Ks = {};
        for (const os of tJ) {
          const us = "@type" === os ? cs.length ? "string" == typeof ns ? cs[0] : cs : void 0 : "@id" === os ? NJ(vJ(ss, os), ws) : fJ(vJ(ss, os), Gs.maskUrl);
          xn(us) || AJ(Ks, os, us)
        }
        for (const os of Es) {
          const us = XJ(os);
          for (const ns of Object.keys(us)) {
            const cs = vJ(ss, ns),
              Es = us[ns];
            if (!0 === Es) {
              const ss = fJ(cs, Gs.maskUrl);
              xn(ss) || AJ(Ks, ns, ss)
            } else {
              const ss = dJ(cs, ws, Gs, Es);
              xn(ss) || AJ(Ks, ns, ss)
            }
          }
        }
        const bs = dJ(vJ(ss, "@graph"), ws, Gs);
        return xn(bs) || AJ(Ks, "@graph", bs), Object.keys(Ks).length ? Ks : null
      }

      function sK(ss, ws, Gs) {
        if (!Pn(ss)) return null;
        const ns = vJ(ss, "@context");
        if ("string" != typeof ns || !/^https?:\/\/schema\.org\/?$/.test(ns)) return null;
        const cs = iJ(ss, ws, Gs);
        return cs ? us({
          "@context": "https://schema.org"
        }, cs) : null
      }

      function wK(ss) {
        var ws;
        return "SCRIPT" === ss.nodeName && "application/ld+json" === (null === (ws = ss.getAttribute("type")) || void 0 === ws ? void 0 : ws.trim().toLowerCase())
      }

      function GK(ss, ws, Gs) {
        if ("string" == typeof ws ? ss.classList.contains(ws) : ws && Array.from(ss.classList).some((ss => (ws.lastIndex = 0, ws.test(ss))))) return !0;
        try {
          return !!Gs && ss.matches(Gs)
        } catch (ss) {
          return !1
        }
      }

      function uK(ss, ws, Gs) {
        for (let us = ss; us;) {
          if (GK(us, ws, Gs)) return !0;
          const ss = us.parentNode;
          us = us.parentElement || (ss && ss.nodeType === ss.DOCUMENT_FRAGMENT_NODE ? ss.host : null)
        }
        return !1
      }

      function nK(ss) {
        return wK(ss) ? [ss] : ss.nodeType !== ss.ELEMENT_NODE ? [] : Array.from(ss.querySelectorAll("script")).filter(wK)
      }

      function cK(ss) {
        return Pn(ss) ? ss.network_timing : ss
      }
      const EK = Sn("[SessionRecording]"),
        JK = [1, 2, 3, 4, 5, 6, 7, 12],
        KK = ss => ({
          rrwebMethod: ss,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function jK() {
        var ss;
        return null == Jn || null === (ss = Jn.__PosthogExtensions__) || void 0 === ss ? void 0 : ss.rrweb
      }

      function bK() {
        var ss;
        return null === (ss = jK()) || void 0 === ss ? void 0 : ss.record
      }

      function oK(ss) {
        try {
          return JSON.stringify(ss)
        } catch (ws) {
          if (ws instanceof RangeError) throw ws;
          return JSON.stringify(ss, BE())
        }
      }

      function ZK(ss) {
        return xJ(function(ss, ws) {
          void 0 === ws && (ws = {});
          var Gs = function() {
              var ss = 4294967295;
              return {
                p(ws) {
                  for (var Gs = ss, us = 0; ws.length > us; ++us) Gs = UJ[255 & Gs ^ ws[us]] ^ Gs >>> 8;
                  ss = Gs
                },
                d: () => 4294967295 ^ ss
              }
            }(),
            us = ss.length;
          Gs.p(ss);
          var ns, cs, Es, Ks, bs = (Ks = 10 + ((ns = ws).filename && ns.filename.length + 1 || 0), function(ss, ws, Gs, us, ns, cs) {
              var Es = ss.length,
                Ks = new SE(us + Es + 5 * (1 + Math.floor(Es / 7e3)) + 8),
                bs = Ks.subarray(us, Ks.length - 8),
                os = 0;
              if (!ws || 8 > Es)
                for (var Zs = 0; Es >= Zs; Zs += 65535) {
                  var Us = Zs + 65535;
                  Es > Us ? os = bJ(bs, os, ss.subarray(Zs, Us)) : (bs[Zs] = cs, os = bJ(bs, os, ss.subarray(Zs, Es)))
                } else {
                  for (var Ps = ZJ[ws - 1], xs = Ps >>> 13, qs = 8191 & Ps, ks = (1 << Gs) - 1, Qs = new tE(32768), Ms = new tE(ks + 1), ls = Math.ceil(Gs / 3), Cs = 2 * ls, ms = function(ws) {
                      return (ss[ws] ^ ss[ws + 1] << ls ^ ss[ws + 2] << Cs) & ks
                    }, gs = new RE(25e3), rs = new tE(288), Ds = new tE(32), ys = 0, Fs = 0, zs = (Zs = 0, 0), Os = 0, Is = 0; Es > Zs; ++Zs) {
                    var es = ms(Zs),
                      Bs = 32767 & Zs,
                      Hs = Ms[es];
                    if (Qs[Bs] = Hs, Ms[es] = Bs, Zs >= Os) {
                      var Ts = Es - Zs;
                      if ((ys > 7e3 || zs > 24576) && Ts > 423) {
                        os = oJ(ss, bs, 0, gs, rs, Ds, Fs, zs, Is, Zs - Is, os), zs = ys = Fs = 0, Is = Zs;
                        for (var hs = 0; 286 > hs; ++hs) rs[hs] = 0;
                        for (hs = 0; 30 > hs; ++hs) Ds[hs] = 0
                      }
                      var Ss = 2,
                        ts = 0,
                        Rs = qs,
                        Ws = Bs - Hs & 32767;
                      if (Ts > 2 && es == ms(Zs - Ws))
                        for (var Vs = Math.min(xs, Ts) - 1, Ls = Math.min(32767, Zs), ps = Math.min(258, Ts); Ls >= Ws && --Rs && Bs != Hs;) {
                          if (ss[Zs + Ss] == ss[Zs + Ss - Ws]) {
                            for (var vs = 0; ps > vs && ss[Zs + vs] == ss[Zs + vs - Ws]; ++vs);
                            if (vs > Ss) {
                              if (Ss = vs, ts = Ws, vs > Vs) break;
                              var Ys = Math.min(Ws, vs - 2),
                                as = 0;
                              for (hs = 0; Ys > hs; ++hs) {
                                var fs = Zs - Ws + hs + 32768 & 32767,
                                  Ns = fs - Qs[fs] + 32768 & 32767;
                                Ns > as && (as = Ns, Hs = fs)
                              }
                            }
                          }
                          Ws += (Bs = Hs) - (Hs = Qs[Bs]) + 32768 & 32767
                        }
                      if (ts) {
                        gs[zs++] = 268435456 | YE[Ss] << 18 | aE[ts];
                        var Xs = 31 & YE[Ss],
                          As = 31 & aE[ts];
                        Fs += WE[Xs] + VE[As], ++rs[257 + Xs], ++Ds[As], Os = Zs + Ss, ++ys
                      } else gs[zs++] = ss[Zs], ++rs[ss[Zs]]
                    }
                  }
                  os = oJ(ss, bs, cs, gs, rs, Ds, Fs, zs, Is, Zs - Is, os)
                }
              return uJ(Ks, 0, us + GJ(os) + 8)
            }(cs = ss, null == (Es = ws).level ? 6 : Es.level, null == Es.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(cs.length)))) : 12 + Es.mem, Ks, 0, !0)),
            os = bs.length;
          return function(ss, ws) {
            var Gs = ws.filename;
            if (ss[0] = 31, ss[1] = 139, ss[2] = 8, ss[8] = 2 > ws.level ? 4 : 9 == ws.level ? 2 : 0, ss[9] = 3, 0 != ws.mtime && PJ(ss, 4, Math.floor(new Date(ws.mtime || Date.now()) / 1e3)), Gs) {
              ss[3] = 8;
              for (var us = 0; Gs.length >= us; ++us) ss[us + 10] = Gs.charCodeAt(us)
            }
          }(bs, ws), PJ(bs, os - 8, Gs.d()), PJ(bs, os - 4, us), bs
        }(function(ss) {
          var ws = ss.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ss);
          for (var Gs = new SE(ss.length + (ss.length >>> 1)), us = 0, ns = function(ss) {
              Gs[us++] = ss
            }, cs = 0; ws > cs; ++cs) {
            if (us + 5 > Gs.length) {
              var Es = new SE(us + 8 + (ws - cs << 1));
              Es.set(Gs), Gs = Es
            }
            var Ks = ss.charCodeAt(cs);
            128 > Ks ? ns(Ks) : 2048 > Ks ? (ns(192 | Ks >>> 6), ns(128 | 63 & Ks)) : Ks > 55295 && 57344 > Ks ? (ns(240 | (Ks = 65536 + (1047552 & Ks) | 1023 & ss.charCodeAt(++cs)) >>> 18), ns(128 | Ks >>> 12 & 63), ns(128 | Ks >>> 6 & 63), ns(128 | 63 & Ks)) : (ns(224 | Ks >>> 12), ns(128 | Ks >>> 6 & 63), ns(128 | 63 & Ks))
          }
          return uJ(Gs, 0, us)
        }(oK(ss))), !0)
      }

      function UK(ss) {
        return PK.apply(this, arguments)
      }

      function PK() {
        return PK = cs((function*(ss) {
          const ws = yield function(ss) {
            return en.apply(this, arguments)
          }(oK(ss), MJ.DEBUG, {
            rethrow: !0
          });
          return xJ(new Uint8Array(yield ws.arrayBuffer()), !0)
        })), PK.apply(this, arguments)
      }
      let xK, qK;
      const kK = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let QK = !1;

      function MK(ss) {
        var ws;
        return Zn(ss) && 0 === ss.length ? (xK = null !== (ws = xK) && void 0 !== ws ? ws : ZK([]), xK) : ZK(ss)
      }

      function lK(ss) {
        return CK.apply(this, arguments)
      }

      function CK() {
        return (CK = cs((function*(ss) {
          var ws;
          return Zn(ss) && 0 === ss.length ? xK || (qK = null !== (ws = qK) && void 0 !== ws ? ws : UK([]).then((ss => (xK = ss, ss))).catch((ss => {
            throw xK = void 0, qK = void 0, ss
          })), qK) : UK(ss)
        }))).apply(this, arguments)
      }

      function mK(ss) {
        return kK && !QK && function(ss) {
          return 2 === ss.type || 3 === ss.type && (0 === ss.data.source || 8 === ss.data.source)
        }(ss)
      }

      function gK(ss) {
        return {
          event: ss,
          size: TE(ss)
        }
      }

      function rK(ss, ws) {
        return us(us({}, ss), {}, {
          data: ws,
          cv: "2024-10"
        })
      }

      function DK(ss, ws) {
        return us(us({}, ss), {}, {
          cv: "2024-10",
          data: us(us({}, ss.data), ws)
        })
      }

      function yK(ss) {
        try {
          if (2 === ss.type) return gK(rK(ss, ZK(ss.data)));
          if (3 === ss.type && 0 === ss.data.source) return gK(DK(ss, {
            texts: MK(ss.data.texts),
            attributes: MK(ss.data.attributes),
            removes: MK(ss.data.removes),
            adds: MK(ss.data.adds)
          }));
          if (3 === ss.type && 8 === ss.data.source) return gK(DK(ss, {
            adds: ss.data.adds ? ZK(ss.data.adds) : void 0,
            removes: ss.data.removes ? ZK(ss.data.removes) : void 0
          }))
        } catch (ss) {
          EK.warn("could not compress event - will use uncompressed event", ss)
        }
        return {
          event: ss,
          size: HE(ss)
        }
      }

      function FK() {
        return (FK = cs((function*(ss) {
          try {
            if (2 === ss.type) return gK(rK(ss, yield UK(ss.data)));
            if (3 === ss.type && 0 === ss.data.source) {
              const [ws, Gs, us, ns] = yield Promise.all([lK(ss.data.texts), lK(ss.data.attributes), lK(ss.data.removes), lK(ss.data.adds)]);
              return gK(DK(ss, {
                texts: ws,
                attributes: Gs,
                removes: us,
                adds: ns
              }))
            }
            if (3 === ss.type && 8 === ss.data.source) {
              const [ws, Gs] = yield Promise.all([ss.data.adds ? UK(ss.data.adds) : void 0, ss.data.removes ? UK(ss.data.removes) : void 0]);
              return gK(DK(ss, {
                adds: ws,
                removes: Gs
              }))
            }
          } catch (ws) {
            return (ss => {
              if (!ss || "object" != typeof ss) return !1;
              const ws = "name" in ss ? String(ss.name) : "";
              return (ss => !(!ss || "object" != typeof ss) && "NotReadableError" === ("name" in ss ? String(ss.name) : ""))(ss) || ws === yn
            })(ws) && (QK = !0), EK.warn("could not compress event asynchronously - trying synchronous compression", ws), yK(ss)
          }
          return {
            event: ss,
            size: HE(ss)
          }
        }))).apply(this, arguments)
      }

      function zK(ss, ws) {
        return 5 === ss.type && ss.data.tag === ws
      }

      function OK(ss) {
        return zK(ss, "sessionIdle")
      }

      function IK(ss) {
        return zK(ss, "$session_ending")
      }

      function eK(ss) {
        return zK(ss, "$session_starting")
      }
      var BK = class {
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
          return OJ(this._instance.get_property(ac), this.sessionId)
        }
        get zt() {
          var ss;
          const ws = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.sampleRate;
          return Mn(ws) ? ws : null
        }
        get ie() {
          var ss, ws;
          return null !== (ss = null === (ws = this.re) || void 0 === ws ? void 0 : ws.getMinimumDuration(this.sessionId)) && void 0 !== ss ? ss : null
        }
        constructor(ss, ws) {
          this._instance = ss, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (ss, ws, Gs) => {
            var us, ns, cs, Es;
            if (!Gs) return;
            if (ss === this.Xt && ws === this.je) return;
            const Ks = !Gs.noSessionId && (Gs.activityTimeout || Gs.sessionPastMaximumLength),
              bs = this.Xt,
              os = this.je;
            var Zs;
            if (Ks && this.Vt("$session_ending", {
                currentSessionId: bs,
                currentWindowId: os,
                nextSessionId: ss,
                nextWindowId: ws,
                changeReason: Gs,
                lastActivityTimestamp: this.le,
                flushed_size: null === (Zs = this.Be) || void 0 === Zs ? void 0 : Zs.currentTrackedSize(bs)
              }), null === (us = this._instance.persistence) || void 0 === us || us.unregister("$debug_first_full_snapshot_timestamp"), null === (ns = jK()) || void 0 === ns || null === (cs = ns.resetMaxDepthState) || void 0 === cs || cs.call(ns), this.Vt("$session_id_change", {
                sessionId: ss,
                windowId: ws,
                changeReason: Gs
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === ss && this.je === ws)) {
              const ws = this.Xt !== ss && !1 !== this.de;
              this.de = "unknown", this.He(ws)
            }
            Ks && this.Vt("$session_starting", {
              previousSessionId: bs,
              previousWindowId: os,
              nextSessionId: ss,
              nextWindowId: ws,
              changeReason: Gs,
              lastActivityTimestamp: this.le
            }), null === (Es = this.re) || void 0 === Es || Es.makeSamplingDecisions(ss)
          }, this.Ue = !1, this.We = () => {
            var ss;
            return (null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var ss, ws;
            if (0 === this.Rt.data.length) return null;
            const Gs = null === (ss = this.Rt.data[0]) || void 0 === ss ? void 0 : ss.timestamp,
              us = null === (ws = this.Rt.data[this.Rt.data.length - 1]) || void 0 === ws ? void 0 : ws.timestamp;
            return Mn(Gs) && Mn(us) ? us - Gs : null
          }, this.Ge = () => {
            var ss, ws;
            const Gs = this.ie;
            if (!Mn(Gs)) return !1;
            if (null === (ss = null === (ws = this._instance.config.session_recording) || void 0 === ws ? void 0 : ws.strictMinimumDuration) || void 0 === ss || !ss) {
              const ss = this.Qe;
              return Mn(ss) && ss >= 0 && Gs > ss
            }
            if (this.We()) return !1;
            const us = this.Ve();
            return !!kn(us) || Gs > us || (null === (ns = this._instance.persistence) || void 0 === ns || ns.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var ns
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == nn ? void 0 : nn.visibilityState) && ("visible" === nn.visibilityState && (this.Je = !0), this.Vt("window " + nn.visibilityState, {}))
          }, this.Je = null == ws || ws;
          const {
            sessionId: Gs,
            windowId: us,
            sessionStartTimestamp: ns
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Gs, this.je = us, this._sessionStartTimestamp = ns, this.et = new FE(this._instance), this.Y = new yE(this._instance), this.tt = new zE(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || EK.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new lJ(this._instance)
        }
        setDocumentWasEverVisible(ss) {
          ss && (this.Je = !0)
        }
        get ln() {
          var ss, ws, Gs, us, ns, cs, Es, Ks, bs;
          const os = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.masking,
            Zs = {
              maskAllInputs: null === (ws = this._instance.config.session_recording) || void 0 === ws ? void 0 : ws.maskAllInputs,
              maskTextSelector: null === (Gs = this._instance.config.session_recording) || void 0 === Gs ? void 0 : Gs.maskTextSelector,
              blockSelector: null === (us = this._instance.config.session_recording) || void 0 === us ? void 0 : us.blockSelector,
              maskAllElementAttributes: null === (ns = this._instance.config.session_recording) || void 0 === ns ? void 0 : ns.maskAllElementAttributes
            },
            Us = null !== (cs = null == Zs ? void 0 : Zs.maskAllInputs) && void 0 !== cs ? cs : null == os ? void 0 : os.maskAllInputs,
            Ps = null !== (Es = null == Zs ? void 0 : Zs.maskTextSelector) && void 0 !== Es ? Es : null == os ? void 0 : os.maskTextSelector,
            xs = null !== (Ks = null == Zs ? void 0 : Zs.blockSelector) && void 0 !== Ks ? Ks : null == os ? void 0 : os.blockSelector,
            qs = null !== (bs = null == Zs ? void 0 : Zs.maskAllElementAttributes) && void 0 !== bs ? bs : null == os ? void 0 : os.maskAllElementAttributes;
          return xn(Us) && xn(Ps) && xn(xs) && xn(qs) ? void 0 : {
            maskAllInputs: null == Us || Us,
            maskTextSelector: Ps,
            blockSelector: xs,
            maskAllElementAttributes: qs
          }
        }
        un() {
          var ss;
          if (this.xe) return;
          const ws = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.masking;
          if (Qn(ws)) return;
          const Gs = this._instance.config.session_recording,
            us = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((ss => {
              const us = null == Gs ? void 0 : Gs[ss],
                ns = ws[ss];
              return !xn(us) && us !== ns
            }));
          0 !== us.length && (this.xe = !0, EK.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + us.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == Gs ? void 0 : Gs.maskAllInputs,
              maskTextSelector: null == Gs ? void 0 : Gs.maskTextSelector,
              blockSelector: null == Gs ? void 0 : Gs.blockSelector,
              maskAllElementAttributes: null == Gs ? void 0 : Gs.maskAllElementAttributes
            },
            project: ws
          }))
        }
        get cn() {
          var ss;
          return gn(null === (ss = this._instance.config.session_recording.canvasCapture) || void 0 === ss ? void 0 : ss.resolutionScale, .1, 1, Sn("canvas recording resolution scale"), 1)
        }
        get dn() {
          var ss, ws, Gs, us, ns, cs, Es;
          const Ks = this._instance.config.session_recording.captureCanvas,
            bs = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.canvasRecording,
            os = null !== (ws = null !== (Gs = null == Ks ? void 0 : Ks.recordCanvas) && void 0 !== Gs ? Gs : null == bs ? void 0 : bs.enabled) && void 0 !== ws && ws,
            Zs = null !== (us = null !== (ns = null == Ks ? void 0 : Ks.canvasFps) && void 0 !== ns ? ns : null == bs ? void 0 : bs.fps) && void 0 !== us ? us : 4;
          let Us = null !== (cs = null !== (Es = null == Ks ? void 0 : Ks.canvasQuality) && void 0 !== Es ? Es : null == bs ? void 0 : bs.quality) && void 0 !== cs ? cs : .4;
          if ("string" == typeof Us) {
            const ss = parseFloat(Us);
            Us = isNaN(ss) ? .4 : ss
          }
          return {
            enabled: os,
            fps: gn(Zs, 0, 12, Sn("canvas recording fps"), 4),
            quality: gn(Us, 0, 1, Sn("canvas recording quality"), .4)
          }
        }
        get hn() {
          var ss;
          const ws = !!(null === (ss = this.ne) || void 0 === ss ? void 0 : ss.consoleLogRecordingEnabled),
            Gs = this._instance.config.enable_recording_console_log;
          return null != Gs ? Gs : ws
        }
        get ko() {
          var ss, ws, Gs;
          const us = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.networkPayloadCapture,
            ns = {
              recordHeaders: null === (ws = this._instance.config.session_recording) || void 0 === ws ? void 0 : ws.recordHeaders,
              recordBody: null === (Gs = this._instance.config.session_recording) || void 0 === Gs ? void 0 : Gs.recordBody
            },
            cs = (null == ns ? void 0 : ns.recordHeaders) || (null == us ? void 0 : us.recordHeaders),
            Es = (null == ns ? void 0 : ns.recordBody) || (null == us ? void 0 : us.recordBody),
            Ks = cK(this._instance.config.capture_performance),
            bs = cK(null == us ? void 0 : us.capturePerformance),
            os = !!(Cn(Ks) ? Ks : bs);
          return cs || Es || os ? {
            recordHeaders: cs,
            recordBody: Es,
            recordPerformance: os
          } : void 0
        }
        vn() {
          var ss, ws;
          const Gs = [],
            ns = null === (ss = Jn.__PosthogExtensions__) || void 0 === ss || null === (ss = ss.rrwebPlugins) || void 0 === ss ? void 0 : ss.getRecordConsolePlugin;
          ns && this.hn && Gs.push(ns());
          const cs = null === (ws = Jn.__PosthogExtensions__) || void 0 === ws || null === (ws = ws.rrwebPlugins) || void 0 === ws ? void 0 : ws.getRecordNetworkPlugin;
          if (this.ko && Un(cs))
            if (!Wn.includes(cn.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const ss = Un(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              Gs.push(cs(us(us({}, ((ss, ws, Gs) => {
                const ns = {
                    payloadSizeLimitBytes: cc.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...cc.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...ws.payloadHostDenyList || [], ...cc.payloadHostDenyList]
                  },
                  cs = !1 !== ss.session_recording.recordHeaders && ws.recordHeaders,
                  Es = !1 !== ss.session_recording.recordBody && ws.recordBody,
                  Ks = !1 !== ss.capture_performance && ws.recordPerformance,
                  bs = (ss => {
                    const ws = nc(ss);
                    return ss => ((null == ss ? void 0 : ss.requestBody) && (ss.requestBody = oc(ss.requestBody, ss.requestHeaders, ws, "Request")), (null == ss ? void 0 : ss.responseBody) && (ss.responseBody = oc(ss.responseBody, ss.responseHeaders, ws, "Response")), ss)
                  })(ns),
                  os = ws => {
                    return bs(((ss, ws, Gs) => {
                      var us;
                      if (null == Gs ? void 0 : Gs(ss.name)) return;
                      const ns = Vn(ss.name);
                      let cs = 0 === ws.indexOf("http") ? null === (us = Vn(ws)) || void 0 === us ? void 0 : us.pathname : ws;
                      "/" === cs && (cs = "");
                      const Es = null == ns ? void 0 : ns.pathname.replace(cs || "", "");
                      return ns && Es && bc.some((ss => 0 === Es.indexOf(ss))) ? void 0 : ss
                    })((jc((us = ws).requestHeaders), jc(us.responseHeaders), us), ss.api_host, Gs));
                    var us
                  },
                  Zs = Un(ss.session_recording.maskNetworkRequestFn);
                return Zs && Un(ss.session_recording.maskCapturedNetworkRequestFn) ? hn.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : Zs && (ss.session_recording.maskCapturedNetworkRequestFn = ws => {
                  const Gs = ss.session_recording.maskNetworkRequestFn({
                    url: ws.name
                  });
                  return !Gs && ws.isInitial ? Gs : us(us({}, ws), {}, {
                    name: null == Gs ? void 0 : Gs.url
                  })
                }), ns.maskRequestFn = Un(ss.session_recording.maskCapturedNetworkRequestFn) ? ws => {
                  var Gs, us;
                  const ns = os(ws);
                  if (!ns) return;
                  const cs = ns.isInitial ? {
                      name: "",
                      entryType: ns.entryType,
                      startTime: ns.startTime,
                      duration: ns.duration,
                      endTime: ns.endTime,
                      timeOrigin: ns.timeOrigin,
                      timestamp: ns.timestamp,
                      isInitial: !0
                    } : void 0,
                    Es = null === (Gs = (us = ss.session_recording).maskCapturedNetworkRequestFn) || void 0 === Gs ? void 0 : Gs.call(us, ns);
                  return Qn(Es) && cs ? (Uc.add(cs), cs) : null != Es ? Es : void 0
                } : ss => function(ss) {
                  if (!xn(ss)) return ss.requestBody = Zc(ss.requestBody, "Request"), ss.responseBody = Zc(ss.responseBody, "Response"), ss
                }(os(ss)), us(us(us({}, cc), ns), {}, {
                  recordHeaders: cs,
                  recordBody: Es,
                  recordPerformance: Ks,
                  recordInitialRequests: Ks,
                  streamNetworkBody: !0 === ss.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.ko, ss)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else EK.info("NetworkCapture not started because we are on localhost.");
          return Gs
        }
        pn(ss) {
          return this._instance.config.disable_capture_url_hashes ? Dn(ss) : ss
        }
        mn(ss) {
          const ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? Dn(ss) : this.pn(ss),
            Gs = this._instance.config.mask_personal_data_properties ? [...BJ, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(ss, ws) {
            if (!ss || !ws || !ws.length) return ss;
            const Gs = ss.split("#"),
              us = Gs[1],
              ns = (Gs[0] || "").split("?"),
              cs = ns[1],
              Es = ns[0],
              Ks = (cs || "").split("&"),
              bs = [];
            for (let Zs = 0; Ks.length > Zs; Zs++) {
              const ss = Ks[Zs].split("=");
              Zn(ss) && (ws.includes(ss[0]) ? bs.push(ss[0] + "=<masked>") : bs.push(Ks[Zs]))
            }
            let os = Es;
            return null != cs && (os += "?" + bs.join("&")), null != us && (os += "#" + us), os
          }(ws, Gs))
        }
        gn(ss) {
          const ws = this._instance.config.session_recording;
          if (ws.maskCapturedNetworkRequestFn) {
            var Gs;
            const us = ws.maskCapturedNetworkRequestFn({
              name: ss
            });
            return null !== (Gs = null == us ? void 0 : us.name) && void 0 !== Gs ? Gs : null == us ? void 0 : us.url
          }
          if (ws.maskNetworkRequestFn) {
            const Gs = ws.maskNetworkRequestFn({
              url: ss
            });
            return null == Gs ? void 0 : Gs.url
          }
          return ss
        }
        yn(ss) {
          try {
            return ss.rrwebMethod(), !0
          } catch (ws) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: ss.enqueuedAt || Date.now(),
              attempt: ss.attempt + 1,
              rrwebMethod: ss.rrwebMethod
            }) : EK.warn("could not emit queued rrweb event.", ws, ss), !1
          }
        }
        Vt(ss, ws) {
          return this.yn(KK((() => bK().addCustomEvent(ss, ws))))
        }
        bn() {
          var ss;
          return this.ae && !0 === (null === (ss = this._instance.config.session_recording) || void 0 === ss ? void 0 : ss.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(ss) {
          if (!this.bn()) return !1;
          try {
            const ws = bK();
            return !!ws && (ws.addCustomEvent("$json_ld", ss), this.bn())
          } catch (ss) {
            return !1
          }
        }
        kn() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var ws;
            return null === (ws = this._n) || void 0 === ws ? void 0 : ws.scan(ss)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !Gn) return;
            const ss = new URL(Gn.location.href),
              ws = this.mn(ss.origin + ss.pathname + ss.search);
            this.xn !== ws && (this.xn = ws, this.Vt("$url_changed", {
              href: ws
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
          return this.yn(KK((() => bK().takeFullSnapshot())))
        }
        get In() {
          var ss, ws, Gs;
          if ((null === (ss = this.re) || void 0 === ss ? void 0 : ss.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var us;
            const ss = null === (us = this._instance.config.session_recording) || void 0 === us ? void 0 : us.trigger_pending_buffer_interval_millis;
            return Mn(ss) && Number.isFinite(ss) && ss >= 1e3 && 36e5 >= ss ? ss : 6e4
          }
          return null !== (ws = null === (Gs = this._instance.config.session_recording) || void 0 === Gs ? void 0 : Gs.full_snapshot_interval_millis) && void 0 !== ws ? ws : 3e5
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
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (ss = this._n) || void 0 === ss || ss.scan(), clearInterval(this.Tn), EK.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var ss;
          this.Y.urlBlocked && (null === (ss = this._n) || void 0 === ss || ss.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), EK.info("recording resumed"))
        }
        $n(ss, ws) {
          var Gs;
          if ("event" === ss && this.Rn(), !this.ue && (null === (Gs = this.re) || void 0 === Gs ? void 0 : Gs.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var us, ns;
              const Gs = "url" === ss ? fc : Nc;
              null === (us = this._instance.persistence) || void 0 === us || us.register({
                [Gs]: this.sessionId
              }), null === (ns = this.re) || void 0 === ns || ns.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(ss + "_trigger_matched", {
                ["url" === ss ? "matchedUrl" : "matchedEvent"]: ws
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
          let ws;
          try {
            ws = Pn(ss) ? ss : JSON.parse(ss)
          } catch (ss) {
            return void EK.warn("persisted remote config for session recording is invalid and will be ignored", ss)
          }
          if (!this.isStarted && !this.Ue) {
            var Gs;
            const us = null !== (Gs = ws.cache_timestamp) && void 0 !== Gs ? Gs : Date.now();
            if (Date.now() - us > 36e5) return void EK.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: us,
              persistedConfig: ss
            })
          }
          return ws
        }
        On(ss, ws, Gs) {
          this._instance.get_property(ss) && (ws(), Gs())
        }
        start(ss) {
          var ws, Gs;
          const us = this.ne;
          if (!us) return void EK.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const ss = !1 !== this.de && !this.we;
            this.Ke(ss ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = ss, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: ns,
            windowId: cs,
            sessionStartTimestamp: Es
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = ns, this.je = cs, this._sessionStartTimestamp = Es, this.Ln(), null === (ws = this._instance.persistence) || void 0 === ws || ws.unregister("$debug_first_full_snapshot_timestamp"), (null == us ? void 0 : us.endpoint) && (this.oe = null == us ? void 0 : us.endpoint), this.re = 2 === (null == us ? void 0 : us.version) && (null == us ? void 0 : us.triggerGroups) && us.triggerGroups.length > 0 ? new eJ(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new IJ(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(us), null === (Gs = this.Wt) || void 0 === Gs || Gs.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((ss, ws) => this.$n(ss, ws))), this.On(Lc, (() => {
            this.overrideSampling()
          }), (() => {
            var ss;
            return null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.unregister(Lc)
          })), this.On(pc, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var ss;
            return null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.unregister(pc)
          })), this.On(Yc, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var ss;
            return null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.unregister(Yc)
          })), this.On(vc, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var ss;
            return null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.unregister(vc)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (Rn(Gn, "beforeunload", this.Ze), Rn(Gn, "pagehide", this.en), Rn(Gn, "offline", this.nn), Rn(Gn, "online", this.rn), Rn(nn, "visibilitychange", this.sn), !this.De && Un(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && Un(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((ss, ws, Gs) => {
              var us;
              null === (us = this.Ne) || void 0 === us || us.call(this), this.Ne = void 0, this.qe(ss, ws, Gs)
            }))
          })) : Un(this.Yt.on) || EK.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), Qn(this.Le) && (this.Le = this._instance.on("eventCaptured", (ss => {
            try {
              if ("$pageview" === ss.event) {
                const ws = (null == ss ? void 0 : ss.properties.$current_url) ? this.mn(ss.properties.$current_url) : "";
                if (!ws) return;
                this.Vt("$pageview", {
                  href: ws
                })
              }
            } catch (ss) {
              EK.error("Could not add $pageview to rrweb session", ss)
            }
          }))), "active" === this.status && this.qt(ss || "recording_initialized"))
        }
        Fn() {
          var ss, ws, Gs, us, ns, cs;
          null == Gn || Gn.removeEventListener("beforeunload", this.Ze), null == Gn || Gn.removeEventListener("pagehide", this.en), null == Gn || Gn.removeEventListener("offline", this.nn), null == Gn || Gn.removeEventListener("online", this.rn), null == nn || nn.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (ss = this.Le) || void 0 === ss || ss.call(this), this.Le = void 0, null === (ws = this.Wt) || void 0 === ws || ws.call(this), this.Wt = void 0, null === (Gs = this.De) || void 0 === Gs || Gs.call(this), this.De = void 0, null === (us = this.Fe) || void 0 === us || us.call(this), this.Fe = void 0, null === (ns = this.Ne) || void 0 === ns || ns.call(this), this.Ne = void 0, null === (cs = this.re) || void 0 === cs || cs.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var ss, ws;
          null === (ss = this.Bn) || void 0 === ss || ss.stop(), this.ce = [], null === (ws = this._n) || void 0 === ws || ws.stop(), this._n = void 0, this.ae = !1;
          try {
            var Gs;
            null === (Gs = this.se) || void 0 === Gs || Gs.call(this)
          } catch (ss) {
            EK.warn("could not stop rrweb", ss)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const ss = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            ss === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), EK.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), EK.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), EK.info("stopped")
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
            var ws, Gs;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (ws = jK()) || void 0 === ws || null === (Gs = ws.resetSnapshotCostState) || void 0 === Gs || Gs.call(ws), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(ss ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(ss) {
          let {
            preserveLogDedup: ws = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !xn(ss), this.Hn = ss, xn(ss)) return void(ws || (this.Vn = void 0));
          if (this.Ue) return;
          const Gs = `${this.sessionId}:${ss}`;
          Gs !== this.Vn && (this.Vn = Gs, EK.info(`holding buffer: ${ss}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: ss = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, ss && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), EK.info("discarded")
        }
        Qn(ss, ws, Gs, us, ns) {
          if (-1 === Gs) return this.me += 1, void EK.warn("could not stringify event - dropping it to keep the rest of the recording");
          const cs = {
            $snapshot_bytes: Gs,
            $snapshot_data: ws,
            $session_id: us,
            $window_id: ns
          };
          "disabled" !== this.status ? (this.Zn(ss, us), this.Jn(cs)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (ss) {
            this.Se || (this.Se = !0, EK.error("could not track full snapshot cost", ss))
          }
        }
        Xn() {
          var ss, ws;
          const Gs = null === (ss = jK()) || void 0 === ss || null === (ws = ss.getLastSnapshotCost) || void 0 === ws ? void 0 : ws.call(ss);
          Gs && Gs !== this.Wn && (this.Wn = Gs, 500 > Gs.durationMs || EK.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(Gs.durationMs),
            stylesheetMs: Math.round(Gs.stylesheetMs),
            nodeCount: Gs.nodeCount,
            cssRuleCount: Gs.cssRuleCount,
            nonDeferrableCssRuleCount: Gs.nonDeferrableCssRuleCount,
            deferredStylesheetCount: Gs.deferredStylesheetCount
          }))
        }
        Zn(ss, ws) {
          2 !== ss.type ? 3 === ss.type && (xn(this.Te) || this.Te === ws || this.Re === ws || (this.Re = ws, EK.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: ws
          }), this.jt())) : this.Te = ws
        }
        Yn(ss) {
          ss.counted && ss.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), ss.counted = !1, this.Ae = this.Ae.filter((ws => ws !== ss))
        }
        ti(ss, ws, Gs) {
          ss.processed || ss.generation !== this.Oe || (ss.processed = !0, this.Qn(ss.event, ws, Gs, ss.targetSessionId, ss.targetWindowId))
        }
        ei(ss) {
          try {
            let ws, Gs = ss.event;
            if (ss.compressionEnabled) try {
              ({
                event: Gs,
                size: ws
              } = yK(ss.event))
            } catch (ss) {
              EK.warn("could not process queued compression event - will use uncompressed event", ss)
            }
            xn(ws) && (ws = HE(ss.event));
            try {
              this.ti(ss, Gs, ws)
            } catch (ss) {
              EK.warn("could not capture queued compression event", ss)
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
              EK.warn("could not drain queued compression event", ss)
            }
          }))
        }
        ni(ss, ws, Gs, us) {
          var ns = this;
          const Es = {
            event: ss,
            compressionEnabled: ws,
            targetSessionId: Gs,
            targetWindowId: us,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(Es), this.$e += 1;
          const Ks = (bs = cs((function*() {
            try {
              if (Es.processed) return;
              let Gs, us;
              try {
                const ns = ws ? mK(ss) ? yield function(ss) {
                  return FK.apply(this, arguments)
                }(ss): yK(ss): {
                  event: ss,
                  size: HE(ss)
                };
                Gs = ns.event, us = ns.size
              } catch (ws) {
                EK.warn("could not process queued compression event - will use uncompressed event", ws), Gs = ss, us = HE(ss)
              }
              ns.ti(Es, Gs, us)
            } finally {
              ns.Yn(Es)
            }
          })), function() {
            return bs.apply(this, arguments)
          });
          var bs;
          this.jn = this.jn ? this.jn.catch((() => {})).then(Ks) : Ks()
        }
        onRRwebEmit(ss) {
          var ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs, Us, Ps;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !ss || !Pn(ss)) return;
          if (4 === ss.type) {
            const ws = this.mn(ss.data.href);
            if (this.xn = ws, !ws) return;
            ss.data.href = ws
          } else this.Sn();
          if (null === (ws = this.re) || void 0 === ws || ws.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((ss, ws) => this.$n(ss, ws))), this.Y.urlBlocked && (5 !== (Zs = ss).type || "recording paused" !== Zs.data.tag)) return;
          2 === ss.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (Us = this.Bn) || void 0 === Us || Us.reset(), null === (Ps = this._instance.persistence) || void 0 === Ps || Ps.register_once({
            $debug_first_full_snapshot_timestamp: ss.timestamp
          }, void 0));
          const xs = 2 === ss.type && (null === (Gs = this.re) || void 0 === Gs ? void 0 : Gs.hasPendingTriggers(this.sessionId));
          xs && this.ii();
          const qs = this.Bn ? this.Bn.throttleMutations(ss) : ss;
          if (!qs) return void(!0 === this.de && this.he++);
          const ks = function(ss) {
              const ws = ss;
              if (ws && Pn(ws) && 6 === ws.type && Pn(ws.data) && "rrweb/console@1" === ws.data.plugin) {
                ws.data.payload.payload.length > 10 && (ws.data.payload.payload = ws.data.payload.payload.slice(0, 10), ws.data.payload.payload.push("...[truncated]"));
                const Gs = [];
                for (let ss = 0; ws.data.payload.payload.length > ss; ss++) Gs.push(ws.data.payload.payload[ss] && ws.data.payload.payload[ss].length > 2e3 ? ws.data.payload.payload[ss].slice(0, 2e3) + "...[truncated]" : ws.data.payload.payload[ss]);
                return ws.data.payload.payload = Gs, ss
              }
              return ss
            }(qs),
            Qs = function(ss) {
              return IK(ss) ? ss.data.payload : null
            }(ks),
            Ms = function(ss) {
              return eK(ss) ? ss.data.payload : null
            }(ks),
            ls = function(ss) {
              return OK(ss) ? ss.data.payload : null
            }(ks);
          Qs || Ms ? (null == Qs ? void 0 : Qs.lastActivityTimestamp) && (ks.timestamp = Qs.lastActivityTimestamp) : (null == ls ? void 0 : ls.sessionId) || this.ri(ks);
          const Cs = null !== (us = null !== (ns = null !== (cs = null == Qs ? void 0 : Qs.currentSessionId) && void 0 !== cs ? cs : null == Ms ? void 0 : Ms.nextSessionId) && void 0 !== ns ? ns : null == ls ? void 0 : ls.sessionId) && void 0 !== us ? us : this.Xt,
            ms = null !== (Es = null !== (Ks = null !== (bs = null == Qs ? void 0 : Qs.currentWindowId) && void 0 !== bs ? bs : null == Ms ? void 0 : Ms.nextWindowId) && void 0 !== Ks ? Ks : null == ls ? void 0 : ls.windowId) && void 0 !== Es ? Es : this.je;
          if (!0 === this.de && ! function(ss) {
              return OK(ss) || IK(ss) || eK(ss)
            }(ks)) return void(function(ss) {
            return 2 === ss.type || 4 === ss.type || 3 === ss.type && 9 !== ss.data.source
          }(ks) && this.he++);
          2 === ks.type && (this.he = 0), ls && (ks.timestamp = ls.lastActivityTimestamp + ls.threshold);
          const gs = this.ae;
          this.ae = !0, xs ? this.kn(!0) : gs || this.kn();
          const rs = null === (os = this._instance.config.session_recording.compress_events) || void 0 === os || os;
          if (5 === ks.type && "$json_ld" === ks.data.tag) {
            let ws;
            try {
              ws = Gn ? this.mn(Gn.location.href) : void 0
            } catch (ss) {}
            ks.data.href = ws
          }
          if (this.$e > 0 || rs && mK(ks)) return void this.ni(ks, rs, Cs, ms);
          const {
            event: Ds,
            size: ys
          } = rs ? yK(ks) : {
            event: ks,
            size: HE(ks)
          };
          this.Qn(ks, Ds, ys, Cs, ms)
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
          }) : jE
        }
        log(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var Gs;
          null === (Gs = this._instance.sessionRecording) || void 0 === Gs || Gs.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: ws,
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
            const ws = null == Gn || null === (ss = Gn.location) || void 0 === ss ? void 0 : ss.href;
            if (!ws) return;
            const Gs = this.mn(ws);
            if (!Gs) return;
            return new URL(Gs).hostname || void 0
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((ss => 5 === (null == ss ? void 0 : ss.type) && !IK(ss) && !eK(ss)))
        }
        li() {
          var ss, ws;
          return null !== (ss = null === (ws = this.re) || void 0 === ws ? void 0 : ws.getPendingTriggerConditions(this.sessionId)) && void 0 !== ss ? ss : []
        }
        ui(ss) {
          if ("buffering" !== ss) return xn(this.ci) || this._instance.register_for_session({
            [GE]: []
          }), void(this.ci = void 0);
          const ws = this.li();
          if (0 === ws.length) return xn(this.ci) || this._instance.register_for_session({
            [GE]: []
          }), void(this.ci = void 0);
          const Gs = ws.join(", "),
            us = `${this.sessionId}:${Gs}`;
          us !== this.ci && (this.ci = us, this._instance.register_for_session({
            [GE]: ws
          }), EK.info(`buffering: ${Gs}`))
        }
        di() {
          var ss;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.hi) && QJ.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, QJ.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const ss = QJ.Dt(this.an);
          QJ.Pt(this.an), Pn(ss) && Zn(ss.data) && 0 !== ss.data.length && Zn(ss.sizes) && ss.sizes.length === ss.data.length && Mn(ss.size) && ss.sessionId === this.Xt && ss.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = ss))
        }
        Ye() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var ws;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (ss && this.fi(), this.Rt);
          const Gs = this.Rt;
          null === (ws = this.re) || void 0 === ws || ws.ensureSamplingDecision(this.sessionId);
          const ns = this.Ge(),
            cs = this.status;
          if (this.ui(cs), "buffering" === cs || "paused" === cs || "disabled" === cs || ns) return !ss || "active" !== cs && "sampled" !== cs || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== Gs) return this.Rt;
          if (Gs.data.length > 0) {
            var Es;
            const ss = this.oi();
            hE(Gs).forEach((ws => {
              try {
                var Gs;
                null === (Gs = this.Be) || void 0 === Gs || Gs.trackSize(ws.sessionId, ws.size), this.mi(us(us(us(us({
                  $snapshot_bytes: ws.size,
                  $snapshot_data: ws.data,
                  $session_id: ws.sessionId,
                  $window_id: ws.windowId,
                  $lib: MJ.LIB_NAME,
                  $lib_version: MJ.LIB_VERSION,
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
                EK.warn("could not capture snapshot chunk - skipping it", ss)
              }
            })), xn(this.pi) || (QJ.Pt(this.an), this.pi = void 0), null === (Es = this.re) || void 0 === Es || Es.onFlushComplete()
          }
          return this.tn()
        }
        Jn(ss) {
          var ws;
          const Gs = 2 + ((null === (ws = this.Rt) || void 0 === ws ? void 0 : ws.data.length) || 0),
            us = ss.$session_id,
            ns = this.Rt.sessionId !== us;
          if (ns || !0 !== this.de && !this.ge && this.Rt.size + ss.$snapshot_bytes + Gs > 943718.4) {
            const ws = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== ws) return;
            ns && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = us, this.Rt.windowId = ss.$window_id
          }
          this.ge && (this.be || this.Rt.size + ss.$snapshot_bytes + Gs > 943718.4) ? this.be = !0 : (this.Rt.size += ss.$snapshot_bytes, this.Rt.data.push(ss.$snapshot_data), this.Rt.sizes.push(ss.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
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
          var ss, ws;
          const Gs = null === (ss = this.Rt) || void 0 === ss ? void 0 : ss.data[(null === (ws = this.Rt) || void 0 === ws ? void 0 : ws.data.length) - 1];
          return Gs ? Gs.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let ss = -1;
          for (let ws = this.Rt.data.length - 1; ws >= 0; ws--)
            if (4 === this.Rt.data[ws].type) {
              ss = ws;
              break
            } return 0 > ss ? this.tn() : (this.Rt.data = this.Rt.data.slice(ss), this.Rt.sizes = this.Rt.sizes.slice(ss), this.Rt.size = this.Rt.sizes.reduce(((ss, ws) => ss + ws), 0), this.Rt)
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
        qt(ss, ws) {
          this._instance.register_for_session({
            [KE]: ss
          }), EK.info(ss.replace("_", " "), ws), "session_id_changed" !== ss && this.Vt("$recording_started", us({
            reason: ss
          }, ws))
        }
        gi(ss) {
          var ws;
          return 3 === ss.type && -1 !== JK.indexOf(null === (ws = ss.data) || void 0 === ws ? void 0 : ws.source)
        }
        ri(ss) {
          const ws = this.gi(ss);
          ws || !0 === this.de || ss.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: ss.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: Gs,
            sessionId: us
          } = this.Yt.checkAndGetSessionAndWindowId(!ws, ss.timestamp);
          let ns = !1;
          if (ws && (this.le = ss.timestamp, this.de)) {
            const ws = "unknown" === this.de;
            this.de = !1, ws || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: ss.type
            }), ns = !0)
          }
          const cs = this.Xt !== us,
            Es = this.je !== Gs;
          if (this.je = Gs, this.Xt = us, cs || Es) {
            const ss = cs && !1 !== this.de;
            ss && (this.de = "unknown"), this.He(ss)
          } else if (ws && this.Rn(), ns) {
            var Ks;
            const ss = ["sampled", "active"].includes(this.status) || (null === (Ks = this.re) || void 0 === Ks ? void 0 : Ks.hasPendingTriggers(this.sessionId));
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
            [EE]: this.yi,
            [JE]: this._e
          }
        }
        get yi() {
          var ss, ws, Gs;
          return !!this.se && (null === (ss = null === (ws = bK()) || void 0 === ws || null === (Gs = ws.isRecording) || void 0 === Gs ? void 0 : Gs.call(ws)) || void 0 === ss || ss)
        }
        Dn() {
          var ss;
          if (this.se) return;
          this._e = !0;
          const ws = {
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
            Gs = this._instance.config.session_recording;
          for (const [Zs, Us] of Object.entries(Gs || {}))
            if (Zs in ws)
              if ("maskInputOptions" === Zs) ws.maskInputOptions = us({
                password: !0
              }, Us);
              else if ("sampling" === Zs) {
            const ss = null != Us ? Us : {},
              Gs = {};
            xn(ss.mousemove) || (Gs.mousemove = ss.mousemove), xn(ss.mouseInteraction) || (Gs.mouseInteraction = ss.mouseInteraction), ws.sampling = Gs
          } else ws[Zs] = Us;
          var ns, cs, Es, Ks;
          !0 === (null == Gs ? void 0 : Gs.captureJsonLd) && !0 !== ws.slimDOMOptions && "all" !== ws.slimDOMOptions && (ws.slimDOMOptions = us(us({}, ws.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (ws.recordCanvas = !0, ws.sampling = us(us({}, ws.sampling), {}, {
            canvas: this.dn.fps
          }), ws.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, ws.canvasResolutionScale = this.cn, ws.canvasMasking = {
            configured: () => {
              var ss;
              return Un(null === (ss = this._instance.config.session_recording) || void 0 === ss || null === (ss = ss.canvasCapture) || void 0 === ss ? void 0 : ss.maskRegionsFn)
            },
            regionsFn: ss => {
              var ws;
              const Gs = null === (ws = this._instance.config.session_recording) || void 0 === ws || null === (ws = ws.canvasCapture) || void 0 === ws ? void 0 : ws.maskRegionsFn;
              if (Un(Gs)) try {
                var us;
                return null !== (us = Gs(ss)) && void 0 !== us ? us : null
              } catch (ss) {
                return this.Ie || (this.Ie = !0, EK.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", ss)), null
              }
            }
          }), this.ln && (ws.maskAllInputs = null === (ns = this.ln.maskAllInputs) || void 0 === ns || ns, ws.maskTextSelector = null !== (cs = this.ln.maskTextSelector) && void 0 !== cs ? cs : void 0, ws.blockSelector = null !== (Es = this.ln.blockSelector) && void 0 !== Es ? Es : void 0, ws.maskAllElementAttributes = null !== (Ks = this.ln.maskAllElementAttributes) && void 0 !== Ks && Ks), ws.maskAllElementAttributes && ws.maskAttributeFn && (ws.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, EK.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const bs = bK();
          if (!bs) return void EK.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (ss = this.Bn) && void 0 !== ss ? ss : new qJ(bs, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (ss, ws) => {
              const Gs = `Too many mutations on node '${ss}'. Rate limiting. This could be due to SVG animations or something similar`;
              EK.info(Gs, {
                node: ws
              }), this.log("[SessionRecording] " + Gs, "warn")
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
          const os = this.vn();
          if (this.se = bs(us(us({
              emit: ss => {
                this.onRRwebEmit(ss)
              },
              plugins: os,
              errorHandler: (ss, ws) => "rrweb" === ws && (this.Me || (this.Me = !0, EK.error("rrweb internal error - recording will continue but may be incomplete", ss)), !0)
            }, ws), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void EK.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == Gs ? void 0 : Gs.captureJsonLd) && nn && (null == Gn ? void 0 : Gn.MutationObserver) && !this._n && (this._n = function(ss, ws, Gs) {
            const us = new WeakMap,
              ns = Gs.getCaptureState || (() => !0);
            let cs = HJ;
            const Es = function(ss, ws) {
                const Gs = ws.attributeFilter;
                return ws.maskAllElementAttributes || ws.maskAttributeFn || (null == Gs ? void 0 : Gs.length) && !Gs.includes("id") ? SJ : Gs => {
                  const us = ss.getElementById(Gs);
                  return !!us && "SCRIPT" !== us.nodeName && (!ws.isRecordedElement || ws.isRecordedElement(us)) && !uK(us, ws.blockClass, ws.blockSelector)
                }
              }(ss, Gs),
              Ks = ws => {
                try {
                  const Ks = ns();
                  if (!cs || !1 === Ks || !ws.isConnected || ws.ownerDocument !== ss || function(ss, ws) {
                      return uK(ss, ws.blockClass, ws.blockSelector) || uK(ss, ws.maskTextClass, ws.maskTextSelector)
                    }(ws, Gs)) return;
                  const bs = function(ss) {
                    let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SJ,
                      Gs = arguments.length > 2 ? arguments[2] : void 0;
                    if (!ss || ss.length > HJ) return null;
                    try {
                      const us = JSON.parse(ss),
                        ns = {
                          maskUrl: Gs,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        cs = Zn(us) ? us.map((ss => sK(ss, ws, ns))) : sK(us, ws, ns);
                      if (ns.exceeded || kn(cs) || Zn(cs) && (!cs.length || cs.some(kn))) return null;
                      const Es = JSON.stringify(cs);
                      return Es.length > 2e4 ? null : [cs, Es]
                    } catch (ss) {
                      return null
                    }
                  }(ws.text, Es, Gs.maskUrl);
                  if (!bs) return void us.delete(ws);
                  const [os, Zs] = bs;
                  if (kn(Ks)) return void us.set(ws, Zs);
                  if (us.get(ws) !== Zs) {
                    if (Zs.length > cs) return void(cs = 0);
                    Gs.emit(os) && (us.set(ws, Zs), cs -= Zs.length)
                  }
                } catch (ss) {
                  return
                }
              };
            try {
              const Gs = new ws((ss => {
                try {
                  if (!cs || !1 === ns()) return;
                  const ws = ss => {
                    for (const ws of nK(ss)) Ks(ws)
                  };
                  for (const Gs of ss)
                    if ("childList" === Gs.type) wK(Gs.target) && Ks(Gs.target), Gs.addedNodes.forEach(ws);
                    else if ("characterData" === Gs.type) {
                    const ss = Gs.target.parentNode;
                    ss && wK(ss) && Ks(ss)
                  } else "attributes" === Gs.type && wK(Gs.target) && Ks(Gs.target)
                } catch (ss) {
                  return
                }
              }));
              return Gs.observe(ss, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let ws = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  cs && !1 !== ns() && nK(ss.documentElement).forEach((ss => {
                    ws && us.delete(ss), Ks(ss)
                  }))
                },
                stop: () => Gs.disconnect()
              }
            } catch (ss) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(nn, Gn.MutationObserver, {
            maskUrl: ss => this.mn(ss),
            attributeFilter: ws.attributeFilter,
            blockClass: ws.blockClass,
            blockSelector: ws.blockSelector,
            isRecordedElement: ss => bs.mirror.getId(ss) > 0,
            maskAllElementAttributes: ws.maskAllElementAttributes,
            maskAttributeFn: ws.maskAttributeFn,
            maskTextClass: ws.maskTextClass,
            maskTextSelector: ws.maskTextSelector,
            getCaptureState: () => {
              var ss;
              return !0 !== (null === (ss = this._instance.config.session_recording) || void 0 === ss ? void 0 : ss.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: ss => this.wn(ss)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = Cn(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: ws,
            activePlugins: os.map((ss => null == ss ? void 0 : ss.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(ss, ws) {
          return this.Vt(ss, ws)
        }
      };
      Jn.__PosthogExtensions__ = Jn.__PosthogExtensions__ || {}, Jn.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: ss => ({
          name: "rrweb/console@1",
          observer: wn,
          options: ss
        }),
        getRecordNetworkPlugin: ss => ({
          name: "rrweb/network@1",
          observer: Vc,
          options: ss
        })
      }, Jn.__PosthogExtensions__.rrweb = {
        record: tu,
        version: "v2",
        wasMaxDepthReached: () => nG,
        resetMaxDepthState() {
          nG = !1, uG = !1
        },
        getLastSnapshotCost: () => Vs,
        getMutationCost: () => us({}, as),
        getDeferredStylesheetStats: () => us({}, fs),
        getDiscardedDurationSamples: () => Bs,
        getObserverInitFailures: () => dG.size ? Array.from(dG) : void 0,
        resetSnapshotCostState() {
          Ss = 0, ts = 0, Rs = 0, es = 0, Bs = 0, Ws = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, Vs = null, Ls = null, ps = [], vs = 0, Ys = 0, as = {
            slowestBatchMs: 0
          }, fs = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, Jn.__PosthogExtensions__.initSessionRecording = (ss, ws) => new BK(ss, ws)
    }()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);