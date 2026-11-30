export const id = 64;
export const ids = [64];
export const modules = {
  41920: () => {
    ! function() {
      function ss(Qs) {
        return (ss = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
          return typeof ss
        } : function(ss) {
          return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
        })(Qs)
      }

      function Qs(Qs, fs, Ts) {
        return (fs = function(Qs) {
          var fs = function(Qs) {
            if ("object" != ss(Qs) || !Qs) return Qs;
            var fs = Qs[Symbol.toPrimitive];
            if (void 0 !== fs) {
              var Ts = fs.call(Qs, "string");
              if ("object" != ss(Ts)) return Ts;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(Qs)
          }(Qs);
          return "symbol" == ss(fs) ? fs : fs + ""
        }(fs)) in Qs ? Object.defineProperty(Qs, fs, {
          value: Ts,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : Qs[fs] = Ts, Qs
      }

      function fs(ss, Qs) {
        var fs = Object.keys(ss);
        if (Object.getOwnPropertySymbols) {
          var Ts = Object.getOwnPropertySymbols(ss);
          Qs && (Ts = Ts.filter((function(Qs) {
            return Object.getOwnPropertyDescriptor(ss, Qs).enumerable
          }))), fs.push.apply(fs, Ts)
        }
        return fs
      }

      function Ts(ss) {
        for (var Ts = 1; arguments.length > Ts; Ts++) {
          var ws = null != arguments[Ts] ? arguments[Ts] : {};
          Ts % 2 ? fs(Object(ws), !0).forEach((function(fs) {
            Qs(ss, fs, ws[fs])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(ws)) : fs(Object(ws)).forEach((function(Qs) {
            Object.defineProperty(ss, Qs, Object.getOwnPropertyDescriptor(ws, Qs))
          }))
        }
        return ss
      }

      function ws(ss, Qs, fs, Ts, ws, Ds, Ks) {
        try {
          var ls = ss[Ds](Ks),
            Fs = ls.value
        } catch (ss) {
          return void fs(ss)
        }
        ls.done ? Qs(Fs) : Promise.resolve(Fs).then(Ts, ws)
      }

      function Ds(ss) {
        return function() {
          var Qs = this,
            fs = arguments;
          return new Promise((function(Ts, Ds) {
            var Ks = ss.apply(Qs, fs);

            function ls(ss) {
              ws(Ks, Ts, Ds, ls, Fs, "next", ss)
            }

            function Fs(ss) {
              ws(Ks, Ts, Ds, ls, Fs, "throw", ss)
            }
            ls(void 0)
          }))
        }
      }
      const Ks = ["type"];
      var ls = function(ss) {
          return ss[ss.DomContentLoaded = 0] = "DomContentLoaded", ss[ss.Load = 1] = "Load", ss[ss.FullSnapshot = 2] = "FullSnapshot", ss[ss.IncrementalSnapshot = 3] = "IncrementalSnapshot", ss[ss.Meta = 4] = "Meta", ss[ss.Custom = 5] = "Custom", ss[ss.Plugin = 6] = "Plugin", ss
        }({}),
        Fs = function(ss) {
          return ss[ss.Mutation = 0] = "Mutation", ss[ss.MouseMove = 1] = "MouseMove", ss[ss.MouseInteraction = 2] = "MouseInteraction", ss[ss.Scroll = 3] = "Scroll", ss[ss.ViewportResize = 4] = "ViewportResize", ss[ss.Input = 5] = "Input", ss[ss.TouchMove = 6] = "TouchMove", ss[ss.MediaInteraction = 7] = "MediaInteraction", ss[ss.StyleSheetRule = 8] = "StyleSheetRule", ss[ss.CanvasMutation = 9] = "CanvasMutation", ss[ss.Font = 10] = "Font", ss[ss.Log = 11] = "Log", ss[ss.Drag = 12] = "Drag", ss[ss.StyleDeclaration = 13] = "StyleDeclaration", ss[ss.Selection = 14] = "Selection", ss[ss.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ss[ss.CustomElement = 16] = "CustomElement", ss
        }({}),
        vs = function(ss) {
          return ss[ss.MouseUp = 0] = "MouseUp", ss[ss.MouseDown = 1] = "MouseDown", ss[ss.Click = 2] = "Click", ss[ss.ContextMenu = 3] = "ContextMenu", ss[ss.DblClick = 4] = "DblClick", ss[ss.Focus = 5] = "Focus", ss[ss.Blur = 6] = "Blur", ss[ss.TouchStart = 7] = "TouchStart", ss[ss.TouchMove_Departed = 8] = "TouchMove_Departed", ss[ss.TouchEnd = 9] = "TouchEnd", ss[ss.TouchCancel = 10] = "TouchCancel", ss
        }({}),
        Us = function(ss) {
          return ss[ss.Mouse = 0] = "Mouse", ss[ss.Pen = 1] = "Pen", ss[ss.Touch = 2] = "Touch", ss
        }({}),
        Hs = function(ss) {
          return ss[ss["2D"] = 0] = "2D", ss[ss.WebGL = 1] = "WebGL", ss[ss.WebGL2 = 2] = "WebGL2", ss
        }({}),
        as = function(ss) {
          return ss[ss.Play = 0] = "Play", ss[ss.Pause = 1] = "Pause", ss[ss.Seeked = 2] = "Seeked", ss[ss.VolumeChange = 3] = "VolumeChange", ss[ss.RateChange = 4] = "RateChange", ss
        }({}),
        Bs = function(ss) {
          return ss[ss.Document = 0] = "Document", ss[ss.DocumentType = 1] = "DocumentType", ss[ss.Element = 2] = "Element", ss[ss.Text = 3] = "Text", ss[ss.CDATA = 4] = "CDATA", ss[ss.Comment = 5] = "Comment", ss
        }({});

      function Os(ss, Qs) {
        return -1 !== ss.indexOf(Qs)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var As = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${As.source}`, "i"), new RegExp(As.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Ms = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        ys = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        es = {};

      function ns(ss) {
        if (es[ss]) return es[ss];
        const Qs = function(ss) {
            var Qs, fs;
            const Ts = null === (Qs = globalThis) || void 0 === Qs || null === (Qs = Qs.Zone) || void 0 === Qs || null === (fs = Qs.__symbol__) || void 0 === fs ? void 0 : fs.call(Qs, ss);
            return Ts && globalThis[Ts] ? globalThis[Ts] : void 0
          }(ss) || globalThis[ss],
          fs = Qs.prototype,
          Ts = ss in Ms ? Ms[ss] : void 0,
          ws = Boolean(Ts && Ts.every((ss => {
            var Qs;
            return Boolean(null === (Qs = Object.getOwnPropertyDescriptor(fs, ss)) || void 0 === Qs || null === (Qs = Qs.get) || void 0 === Qs ? void 0 : Qs.toString().includes("[native code]"))
          }))),
          Ds = ss in ys ? ys[ss] : void 0,
          Ks = Boolean(Ds && Ds.every((ss => {
            var Qs;
            return "function" == typeof fs[ss] && (null === (Qs = fs[ss]) || void 0 === Qs ? void 0 : Qs.toString().includes("[native code]"))
          })));
        if (ws && Ks) return es[ss] = Qs.prototype, Qs.prototype;
        const ls = document.createElement("iframe");
        ls.style.display = "none";
        let Fs = !1;
        try {
          document.body.appendChild(ls);
          const Ts = ls.contentWindow;
          if (!Ts) return Qs.prototype;
          const ws = Ts[ss].prototype;
          return ws ? (Os(vs = navigator.userAgent, "AppleWebKit") && !Os(vs, "Chrome") && (ls.classList.add("rr-block", "ph-no-capture"), ls.setAttribute("__rrwebUntaintedPrototype", ss), Fs = !0), es[ss] = ws) : fs
        } catch (ss) {
          return fs
        } finally {
          !Fs && ls.parentNode && document.body.removeChild(ls)
        }
        var vs
      }
      var Ns = Object.create(null);

      function cs(ss, Qs, fs) {
        var Ts;
        const ws = Ns[ss],
          Ds = ws[fs];
        if (Ds) return Ds.call(Qs);
        const Ks = ns(ss),
          ls = null === (Ts = Object.getOwnPropertyDescriptor(Ks, fs)) || void 0 === Ts ? void 0 : Ts.get;
        return ls ? (ws[fs] = ls, ls.call(Qs)) : Qs[fs]
      }
      Ns.Node = Object.create(null), Ns.ShadowRoot = Object.create(null), Ns.MutationObserver = Object.create(null), Ns.Element = Object.create(null);
      var Gs, Cs = {};

      function ks(ss, Qs, fs) {
        const Ts = `${ss}.${String(fs)}`;
        if (Cs[Ts]) return Cs[Ts].bind(Qs);
        const ws = ns(ss)[fs];
        return "function" != typeof ws ? Qs[fs] : (Cs[Ts] = ws, ws.bind(Qs))
      }

      function hs() {
        return ns("MutationObserver").constructor
      }

      function Zs(ss, Qs, fs) {
        try {
          if (!(Qs in ss)) return () => {};
          const Ts = ss[Qs],
            ws = {
              next: Ts
            },
            Ds = fs((function() {
              for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
              return ws.next.apply(this, Qs)
            }));
          return "function" == typeof Ds && (Ds.prototype = Ds.prototype || {}, Object.defineProperties(Ds, {
            __rrweb_original__: {
              enumerable: !1,
              value: Ts
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: ws
            }
          })), ss[Qs] = Ds, () => {
            if (ss[Qs] === Ds) return void(ss[Qs] = ws.next);
            const fs = ss => {
              var Qs;
              return "function" == typeof ss ? null !== (Qs = ss.__rrweb_layer__) && void 0 !== Qs ? Qs : ss.__posthog_layer__ : void 0
            };
            let Ts = ss[Qs],
              Ks = fs(Ts);
            for (; Ks;) {
              if (Ks.next === Ds) return void(Ks.next = ws.next);
              Ts = Ks.next, Ks = fs(Ts)
            }
          }
        } catch (ss) {
          return () => {}
        }
      }
      var Ls = {
        childNodes: ss => cs("Node", ss, "childNodes"),
        parentNode: ss => cs("Node", ss, "parentNode"),
        parentElement: ss => cs("Node", ss, "parentElement"),
        textContent: ss => cs("Node", ss, "textContent"),
        isConnected(ss) {
          if (void 0 === Gs) {
            var Qs;
            const ss = null === (Qs = Object.getOwnPropertyDescriptor(ns("Node"), "isConnected")) || void 0 === Qs ? void 0 : Qs.get;
            Gs = (null == ss ? void 0 : ss.toString().includes("[native code]")) ? ss : null
          }
          return null == Gs ? void 0 : Gs.call(ss)
        },
        contains: (ss, Qs) => ks("Node", ss, "contains")(Qs),
        getRootNode: ss => ks("Node", ss, "getRootNode")(),
        host: ss => ss && "host" in ss ? cs("ShadowRoot", ss, "host") : null,
        styleSheets: ss => ss.styleSheets,
        shadowRoot: ss => ss && "shadowRoot" in ss ? cs("Element", ss, "shadowRoot") : null,
        querySelector: (ss, Qs) => ks("Element", ss, "querySelector")(Qs),
        querySelectorAll: (ss, Qs) => ks("Element", ss, "querySelectorAll")(Qs),
        mutationObserver: hs,
        patch: Zs
      };

      function ds() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (ss) {}
        return Date.now()
      }
      var ts = 0,
        rs = 0;

      function us() {
        ts += 1
      }

      function Is() {
        return ts
      }

      function ps(ss, Qs) {
        return (Qs !== ts || ss > 6e4) && (rs += 1, !0)
      }
      var xs = 0,
        qs = 0,
        ms = 0,
        is = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        Vs = null,
        Es = null,
        zs = [],
        Ys = 0,
        gs = 0,
        bs = {
          slowestBatchMs: 0
        },
        Ws = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function Xs(ss) {
        var Qs;
        (xs += 1) > 1 || (is = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, zs = [], Ys = 0, Es = (Qs = ss) && Qs > 0 ? Qs : null, qs = ds(), ms = ts)
      }

      function Rs() {
        return 0 === xs ? Vs || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (xs -= 1) > 0 ? is : (is.durationMs = ds() - qs, is.deferredStylesheetCount = Ys, Ws.deferredCount += Ys, Es = null, ps(is.durationMs, ms) ? is : Vs = is)
      }

      function Ps(ss, Qs, fs) {
        let Ts = ss.length;
        if (fs >= 32) return Ts;
        for (let ws = 0; ss.length > ws; ws++) {
          const Ds = ss[ws];
          try {
            const ss = Ds.cssRules;
            if (ss && ss.length) Ts += Ps(ss, Qs, fs + 1);
            else if (Qs && Ds.styleSheet) {
              const ss = Ds.styleSheet;
              if (!Qs.has(ss)) {
                Qs.add(ss);
                const ws = ss.rules || ss.cssRules;
                ws && (Ts += Ps(ws, Qs, fs + 1))
              }
            }
          } catch (ss) {}
        }
        return Ts
      }

      function os(ss) {
        if (0 === xs) return;
        const Qs = Ps(ss, null, 0);
        is.cssRuleCount += Qs, gs > 0 && (is.nonDeferrableCssRuleCount += Qs)
      }

      function Ss(ss) {
        gs += 1;
        try {
          return ss()
        } finally {
          gs -= 1
        }
      }

      function sQ(ss) {
        xs > 0 && (is.stylesheetMs += ss)
      }

      function QQ(ss) {
        if (0 === xs || null === Es) return !1;
        const Qs = is.cssRuleCount - is.nonDeferrableCssRuleCount;
        return Qs >= Es || Qs + function(ss) {
          try {
            const Qs = ss && (ss.rules || ss.cssRules);
            if (!Qs) return 0;
            const fs = new WeakSet;
            return fs.add(ss), Ps(Qs, fs, 0)
          } catch (ss) {
            return 0
          }
        }(ss) > Es
      }

      function fQ() {
        const ss = zs;
        return zs = [], ss
      }

      function TQ() {
        Ws.failedCount += 1
      }

      function wQ(ss) {
        ss > 0 && (Ws.abandonedCount += ss)
      }

      function DQ(ss) {
        return DQ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
          return typeof ss
        } : function(ss) {
          return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
        }, DQ(ss)
      }

      function KQ(ss, Qs, fs) {
        return (Qs = function(ss) {
          var Qs = function(ss) {
            if ("object" != DQ(ss) || !ss) return ss;
            var Qs = ss[Symbol.toPrimitive];
            if (void 0 !== Qs) {
              var fs = Qs.call(ss, "string");
              if ("object" != DQ(fs)) return fs;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ss)
          }(ss);
          return "symbol" == DQ(Qs) ? Qs : Qs + ""
        }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
          value: fs,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ss[Qs] = fs, ss
      }

      function lQ(ss) {
        return ss.nodeType === ss.ELEMENT_NODE
      }

      function FQ(ss) {
        const Qs = ss && "host" in ss && "mode" in ss && Ls.host(ss) || null;
        return Boolean(Qs && "shadowRoot" in Qs && Ls.shadowRoot(Qs) === ss)
      }

      function vQ(ss) {
        return "[object ShadowRoot]" === {}.toString.call(ss)
      }

      function UQ(ss) {
        return ss.includes(" background-clip: text;") && !ss.includes(" -webkit-background-clip: text;") && (ss = ss.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), ss
      }

      function HQ(ss) {
        const {
          cssText: Qs
        } = ss;
        if (3 > Qs.split('"').length) return Qs;
        const fs = ["@import", `url(${JSON.stringify(ss.href)})`];
        return "" === ss.layerName ? fs.push("layer") : ss.layerName && fs.push(`layer(${ss.layerName})`), ss.supportsText && fs.push(`supports(${ss.supportsText})`), ss.media.length && fs.push(ss.media.mediaText), fs.join(" ") + ";"
      }
      var aQ = 0;

      function BQ(ss) {
        const Qs = 0 === aQ,
          fs = Qs ? ds() : 0;
        aQ += 1;
        try {
          const Qs = ss.rules || ss.cssRules;
          if (!Qs) return null;
          os(Qs);
          let fs = ss.href;
          return !fs && ss.ownerNode && (fs = ss.ownerNode.baseURI), UQ(Array.from(Qs, (ss => OQ(ss, fs))).join(""))
        } catch (ss) {
          return null
        } finally {
          aQ -= 1, Qs && sQ(ds() - fs)
        }
      }

      function OQ(ss, Qs) {
        if (MQ(ss)) {
          let Qs;
          try {
            Qs = BQ(ss.styleSheet) || HQ(ss)
          } catch (fs) {
            Qs = ss.cssText
          }
          try {
            var fs;
            if (Qs && (null === (fs = ss.styleSheet) || void 0 === fs ? void 0 : fs.href)) return JQ(Qs, ss.styleSheet.href)
          } catch (ss) {}
          return Qs
        } {
          let fs = ss.cssText;
          return yQ(ss) && ss.selectorText.includes(":") && (fs = AQ(fs)), Qs ? JQ(fs, Qs) : fs
        }
      }

      function AQ(ss) {
        return ss.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function MQ(ss) {
        return "styleSheet" in ss
      }

      function yQ(ss) {
        return "selectorText" in ss
      }
      var eQ = /^-?[A-Za-z_][\w-]*$/,
        nQ = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var NQ = class {
        constructor() {
          KQ(this, "idNodeMap", new Map), KQ(this, "nodeMetaMap", new WeakMap)
        }
        getId(ss) {
          var Qs, fs;
          return ss && null !== (Qs = null === (fs = this.getMeta(ss)) || void 0 === fs ? void 0 : fs.id) && void 0 !== Qs ? Qs : -1
        }
        Wws(ss) {
          return this.idNodeMap.get(ss) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(ss) {
          return this.nodeMetaMap.get(ss) || null
        }
        removeNodeFromMap(ss) {
          const Qs = this.getId(ss);
          if (this.idNodeMap.delete(Qs), ss.childNodes && ss.childNodes.forEach((ss => this.removeNodeFromMap(ss))), lQ(ss)) {
            const Qs = Ls.shadowRoot(ss);
            Qs && this.removeNodeFromMap(Qs), "IFRAME" === ss.nodeName && ss.contentDocument && this.removeNodeFromMap(ss.contentDocument)
          }
        }
        has(ss) {
          return this.idNodeMap.has(ss)
        }
        hasNode(ss) {
          return this.nodeMetaMap.has(ss)
        }
        add(ss, Qs) {
          this.idNodeMap.set(Qs.id, ss), this.nodeMetaMap.set(ss, Qs)
        }
        replace(ss, Qs) {
          const fs = this.Wws(ss);
          if (fs) {
            const ss = this.nodeMetaMap.get(fs);
            ss && this.nodeMetaMap.set(Qs, ss)
          }
          this.idNodeMap.set(ss, Qs)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function cQ(ss) {
        let {
          element: Qs,
          maskInputOptions: fs,
          tagName: Ts,
          type: ws,
          value: Ds,
          maskInputFn: Ks
        } = ss, ls = Ds || "";
        const Fs = ws && GQ(ws);
        return (fs[Ts.toLowerCase()] || Fs && fs[Fs]) && (ls = Ks ? Ks(ls, Qs) : "*".repeat(ls.length)), ls
      }

      function GQ(ss) {
        return ss.toLowerCase()
      }
      var jQ = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function CQ(ss) {
        let {
          element: Qs,
          name: fs,
          value: Ts,
          maskAllElementAttributes: ws,
          maskAttributeFn: Ds,
          isGenerated: Ks = !1
        } = ss;
        return Ts ? ws ? Ks && jQ.has(GQ(fs)) ? Ts : "*".repeat(Ts.length) : Ds ? Ds(fs, Ts, Qs) : Ts : Ts
      }
      var kQ = "__rrweb_original__";

      function hQ(ss) {
        try {
          const Qs = ss.type;
          return ss.hasAttribute("data-rr-is-password") ? "password" : Qs ? GQ(Qs) : null
        } catch (ss) {
          return null
        }
      }
      var ZQ = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        LQ = /^(?:[a-z+]+:)?\/\//i,
        dQ = /^www\..*/i,
        tQ = /^(data:)([^,]*),(.*)/i;

      function JQ(ss, Qs) {
        return (ss || "").replace(ZQ, ((ss, fs, Ts, ws, Ds, Ks) => {
          const ls = Ts || Ds || Ks,
            Fs = fs || ws || "";
          if (!ls) return ss;
          if (LQ.test(ls) || dQ.test(ls)) return `url(${Fs}${ls}${Fs})`;
          if (tQ.test(ls)) return `url(${Fs}${ls}${Fs})`;
          if ("/" === ls[0]) return `url(${Fs}${function(ss){let Qs="";return Qs=ss.indexOf("//")>-1?ss.split("/").slice(0,3).join("/"):ss.split("/")[0],Qs=Qs.split("?")[0],Qs}(Qs)+ls}${Fs})`;
          const vs = Qs.split("/"),
            Us = ls.split("/");
          vs.pop();
          for (const Qs of Us) "." !== Qs && (".." === Qs ? vs.pop() : vs.push(Qs));
          return `url(${Fs}${vs.join("/")}${Fs})`
        }))
      }
      var rQ, uQ, IQ = new Map,
        pQ = 1,
        xQ = new RegExp("[^a-z0-9-_:]");

      function qQ() {
        return pQ++
      }
      var mQ = !1,
        iQ = /^[^ \t\n\r\u000c]+/,
        VQ = /^[, \t\n\r\u000c]+/,
        EQ = new WeakMap;

      function zQ(ss, Qs) {
        return Qs && "" !== Qs.trim() ? YQ(ss, Qs) : Qs
      }

      function YQ(ss, Qs) {
        let fs = EQ.get(ss);
        if (fs || (fs = ss.createElement("a"), EQ.set(ss, fs)), Qs) {
          if (Qs.startsWith("blob:") || Qs.startsWith("data:")) return Qs
        } else Qs = "";
        return fs.setAttribute("href", Qs), fs.href
      }

      function gQ(ss, Qs) {
        return (null == Qs ? void 0 : Qs.maxBase64ImageLength) ? function(ss, Qs) {
          return Qs && ss.length > Qs ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : ss
        }(ss, Qs.maxBase64ImageLength) : ss
      }

      function bQ(ss, Qs, fs, Ts, ws, Ds) {
        if (!Ts) return Ts;
        if ("src" === fs || "href" === fs && ("use" !== Qs || "#" !== Ts[0])) {
          if ("link" === Qs && ws) {
            var Ks;
            const ss = null === (Ks = ws.sheet) || void 0 === Ks ? void 0 : Ks.href;
            if (ss) return ss
          }
          const fs = zQ(ss, Ts);
          if (fs.startsWith("data:")) {
            if ("img" === Qs && ws) {
              let ss = fs;
              return ((null == Ds ? void 0 : Ds.type) || void 0 !== (null == Ds ? void 0 : Ds.quality)) && (ss = function(ss, Qs, fs, Ts) {
                if (1e5 > Qs.length) return Qs;
                if (!ss.complete || 0 === ss.naturalWidth) return Qs;
                if (ss.naturalWidth > 4096 || ss.naturalHeight > 4096) return Qs;
                const ws = IQ.get(Qs);
                if (ws && ws.type === fs && ws.quality === Ts) return ws.result;
                try {
                  const ws = document.createElement("canvas");
                  ws.width = ss.naturalWidth, ws.height = ss.naturalHeight;
                  const Ds = ws.getContext("2d");
                  if (!Ds) return Qs;
                  Ds.drawImage(ss, 0, 0);
                  const Ks = ws.toDataURL(fs || "image/webp", null != Ts ? Ts : .4),
                    ls = Qs.length > Ks.length ? Ks : Qs;
                  if (IQ.size >= 10) {
                    const ss = IQ.keys().next().value;
                    void 0 !== ss && IQ.delete(ss)
                  }
                  return IQ.set(Qs, {
                    type: fs,
                    quality: Ts,
                    result: ls
                  }), ls
                } catch (ss) {
                  return Qs
                }
              }(ws, fs, Ds.type, Ds.quality)), gQ(ss, Ds)
            }
            if ("image" === Qs) return gQ(fs, Ds)
          }
          return fs
        }
        if ("xlink:href" === fs && "#" !== Ts[0]) {
          const fs = zQ(ss, Ts);
          return "image" === Qs && fs.startsWith("data:") ? gQ(fs, Ds) : fs
        }
        return "background" !== fs || "table" !== Qs && "td" !== Qs && "th" !== Qs ? "srcset" === fs ? function(ss, Qs) {
          if ("" === Qs.trim()) return Qs;
          let fs = 0;

          function Ts(ss) {
            let Ts;
            const ws = ss.exec(Qs.substring(fs));
            return ws ? (Ts = ws[0], fs += Ts.length, Ts) : ""
          }
          const ws = [];
          for (; Ts(VQ), Qs.length > fs;) {
            let Ds = Ts(iQ);
            if ("," === Ds.slice(-1)) Ds = zQ(ss, Ds.substring(0, Ds.length - 1)), ws.push(Ds);
            else {
              let Ts = "";
              Ds = zQ(ss, Ds);
              let Ks = !1;
              for (;;) {
                const ss = Qs.charAt(fs);
                if ("" === ss) {
                  ws.push((Ds + Ts).trim());
                  break
                }
                if (Ks) ")" === ss && (Ks = !1);
                else {
                  if ("," === ss) {
                    fs += 1, ws.push((Ds + Ts).trim());
                    break
                  }
                  "(" === ss && (Ks = !0)
                }
                Ts += ss, fs += 1
              }
            }
          }
          return ws.join(", ")
        }(ss, Ts) : "style" === fs ? JQ(Ts, YQ(ss)) : "object" === Qs && "data" === fs ? zQ(ss, Ts) : Ts : zQ(ss, Ts)
      }

      function WQ(ss, Qs, fs) {
        return ("video" === ss || "audio" === ss) && "autoplay" === GQ(Qs)
      }

      function XQ(ss) {
        return "string" == typeof ss && GQ(ss).split(/\s+/).includes("stylesheet")
      }

      function RQ(ss, Qs, fs) {
        if (!ss) return !1;
        if (ss.nodeType !== ss.ELEMENT_NODE) return !!fs && RQ(Ls.parentNode(ss), Qs, fs);
        for (let Ts = ss.classList.length; Ts--;)
          if (Qs.test(ss.classList[Ts])) return !0;
        return !!fs && RQ(Ls.parentNode(ss), Qs, fs)
      }

      function PQ(ss, Qs, fs, Ts) {
        let ws;
        if (lQ(ss)) {
          if (ws = ss, !Ls.childNodes(ws).length) return !1
        } else {
          if (null === Ls.parentElement(ss)) return !1;
          ws = Ls.parentElement(ss)
        }
        try {
          if ("string" == typeof Qs) {
            if (Ts) {
              if (ws.closest(`.${Qs}`)) return !0
            } else if (ws.classList.contains(Qs)) return !0
          } else if (RQ(ws, Qs, Ts)) return !0;
          if (fs)
            if (Ts) {
              if (ws.closest(fs)) return !0
            } else if (ws.matches(fs)) return !0
        } catch (ss) {}
        return !1
      }

      function oQ(ss, Qs, fs) {
        const Ts = ss.removeEventListener;
        "function" == typeof Ts && Ts.call(ss, Qs, fs)
      }
      var SQ = new Map;

      function sf(ss, Qs) {
        return Array.from(ss.styleSheets).find((ss => ss.href === Qs))
      }

      function Qf(ss) {
        return null == ss ? "" : ss.toLowerCase()
      }
      var ff = !1,
        Tf = !1;

      function wf(ss, Qs) {
        const {
          doc: fs,
          mirror: Ts,
          blockClass: ws,
          blockSelector: Ds,
          maskTextClass: Ks,
          maskTextSelector: ls,
          skipChild: Fs = !1,
          inlineStylesheet: vs = !0,
          maskInputOptions: Us = {},
          maskTextFn: Hs,
          maskInputFn: as,
          maskAllElementAttributes: Os = !1,
          maskAttributeFn: As,
          slimDOMOptions: Ms,
          dataURLOptions: ys = {},
          inlineImages: es = !1,
          recordCanvas: ns = !1,
          canvasMaskingConfigured: Ns,
          onSerialize: cs,
          onIframeLoad: Gs,
          iframeLoadTimeout: Cs = 5e3,
          onIframeListenerRegistered: ks,
          onStylesheetLoad: hs,
          stylesheetLoadTimeout: Zs = 5e3,
          keepIframeSrcFn: ds = () => !1,
          newlyAddedElement: ts = !1,
          depth: rs = 0,
          maxDepth: us = 50
        } = Qs;
        let {
          needsMask: Is
        } = Qs, {
          preserveWhiteSpace: ps = !0
        } = Qs;
        if (rs >= us) return Tf = !0, ff || (ff = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${us}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        Is || (Is = PQ(ss, Ks, ls, void 0 === Is)), xs > 0 && (is.nodeCount += 1);
        const qs = function(ss, Qs) {
          const {
            doc: fs,
            mirror: Ts,
            blockClass: ws,
            blockSelector: Ds,
            needsMask: Ks,
            inlineStylesheet: ls,
            maskInputOptions: Fs = {},
            maskTextFn: vs,
            maskInputFn: Us,
            maskAllElementAttributes: Hs = !1,
            maskAttributeFn: as,
            dataURLOptions: Os = {},
            inlineImages: As,
            recordCanvas: Ms,
            canvasMaskingConfigured: ys,
            keepIframeSrcFn: es,
            newlyAddedElement: ns = !1
          } = Qs, Ns = function(ss, Qs) {
            if (!Qs.hasNode(ss)) return;
            const fs = Qs.getId(ss);
            return 1 === fs ? void 0 : fs
          }(fs, Ts);
          switch (ss.nodeType) {
            case ss.DOCUMENT_NODE:
              return "CSS1Compat" !== ss.compatMode ? {
                type: Bs.Document,
                childNodes: [],
                compatMode: ss.compatMode
              } : {
                type: Bs.Document,
                childNodes: []
              };
            case ss.DOCUMENT_TYPE_NODE:
              return {
                type: Bs.DocumentType, name: ss.name, publicId: ss.publicId, systemId: ss.systemId, rootId: Ns
              };
            case ss.ELEMENT_NODE:
              return function(ss, Qs) {
                const {
                  doc: fs,
                  blockClass: Ts,
                  blockSelector: ws,
                  inlineStylesheet: Ds,
                  maskInputOptions: Ks = {},
                  maskInputFn: ls,
                  maskAllElementAttributes: Fs = !1,
                  maskAttributeFn: vs,
                  dataURLOptions: Us = {},
                  inlineImages: Hs,
                  recordCanvas: as,
                  canvasMaskingConfigured: Os,
                  keepIframeSrcFn: As,
                  newlyAddedElement: Ms = !1,
                  rootId: ys
                } = Qs, es = function(ss, Qs, fs) {
                  try {
                    if ("string" == typeof Qs) {
                      if (ss.classList.contains(Qs)) return !0
                    } else
                      for (let fs = ss.classList.length; fs--;)
                        if (Qs.test(ss.classList[fs])) return !0;
                    if (fs) return ss.matches(fs)
                  } catch (ss) {}
                  return !1
                }(ss, Ts, ws), ns = function(ss) {
                  if (ss instanceof HTMLFormElement) return "form";
                  const Qs = GQ(ss.tagName);
                  return xQ.test(Qs) ? "div" : Qs
                }(ss), Ns = new Set;
                let cs = {};
                const Gs = ss.attributes.length;
                for (let Bs = 0; Gs > Bs; Bs++) {
                  const Qs = ss.attributes[Bs];
                  WQ(ns, Qs.name) || (cs[Qs.name] = bQ(fs, ns, GQ(Qs.name), Qs.value, ss, Us))
                }
                if ("link" === ns && Ds && !es && XQ(cs.rel)) {
                  let Qs = ss.sheet;
                  if (!Qs) {
                    const Ts = function(ss) {
                      return ss.href
                    }(ss);
                    Ts && (Qs = sf(fs, Ts), !Qs && Ts.includes(".css")) && (Qs = sf(fs, window.location.origin + "/" + Ts.replace(window.location.href, "")))
                  }
                  let Ts = null;
                  Qs && (QQ(Qs) ? xs > 0 && (zs.push(ss), Ys += 1) : Ts = BQ(Qs)), Ts && (delete cs.rel, delete cs.href, cs._cssText = Ts)
                }
                var Cs;
                if ("style" === ns && ss.sheet && !(ss.innerText || Ls.textContent(ss) || "").trim().length) {
                  const Qs = Ss((() => BQ(ss.sheet)));
                  Qs && (cs._cssText = Qs)
                }
                if ("input" === ns || "textarea" === ns || "select" === ns) {
                  const Qs = ss.value,
                    fs = ss.checked;
                  "radio" !== cs.type && "checkbox" !== cs.type && "submit" !== cs.type && "button" !== cs.type && Qs ? cs.value = cQ({
                    element: ss,
                    type: hQ(ss),
                    tagName: ns,
                    value: Qs,
                    maskInputOptions: Ks,
                    maskInputFn: ls
                  }) : fs && (cs.checked = fs)
                }
                if ("option" === ns && (ss.selected && !Ks.select ? cs.selected = !0 : delete cs.selected), "dialog" === ns && ss.open) {
                  try {
                    cs.rr_open_mode = ss.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (ss) {
                    cs.rr_open_mode = "modal", cs.ph_rr_could_not_detect_modal = !0
                  }
                  Ns.add("rr_open_mode")
                }
                if ("canvas" === ns && as && !(null == Os ? void 0 : Os())) try {
                  if ("2d" === ss.__context)(function(ss) {
                    const Qs = ss.getContext("2d");
                    if (!Qs) return !0;
                    for (let fs = 0; ss.width > fs; fs += 50)
                      for (let Ts = 0; ss.height > Ts; Ts += 50) {
                        const ws = Qs.getImageData,
                          Ds = kQ in ws ? ws[kQ] : ws;
                        let Ks;
                        try {
                          Ks = Ds.call(Qs, fs, Ts, Math.min(50, ss.width - fs), Math.min(50, ss.height - Ts))
                        } catch (ss) {
                          return !1
                        }
                        if (new Uint32Array(Ks.data.buffer).some((ss => 0 !== ss))) return !1
                      }
                    return !0
                  })(ss) || (cs.rr_dataURL = ss.toDataURL(Us.type, Us.quality));
                  else if (!("__context" in ss)) {
                    const Qs = ss.toDataURL(Us.type, Us.quality),
                      Ts = fs.createElement("canvas");
                    Ts.width = ss.width, Ts.height = ss.height, Qs !== Ts.toDataURL(Us.type, Us.quality) && (cs.rr_dataURL = Qs)
                  }
                } catch (ss) {
                  "SecurityError" === (null == (Cs = ss) ? void 0 : Cs.name) ? mQ || (mQ = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", Cs)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", Cs)
                }
                let ks, hs = !1;
                if ("img" === ns && Hs) {
                  rQ || (rQ = fs.createElement("canvas"), uQ = rQ.getContext("2d"));
                  const Qs = ss,
                    Ts = Qs.currentSrc || Qs.getAttribute("src") || "<unknown-src>",
                    ws = Qs.crossOrigin,
                    Ds = (Qs, fs) => hs ? CQ({
                      element: ss,
                      name: Qs,
                      value: fs,
                      maskAllElementAttributes: Fs,
                      maskAttributeFn: vs
                    }) : fs,
                    Ks = () => {
                      oQ(Qs, "load", Ks);
                      try {
                        rQ.width = Qs.naturalWidth, rQ.height = Qs.naturalHeight, uQ.drawImage(Qs, 0, 0);
                        const ss = rQ.toDataURL(Us.type, Us.quality);
                        cs.rr_dataURL = Ds("rr_dataURL", ss)
                      } catch (ss) {
                        if ("anonymous" !== Qs.crossOrigin) return Qs.crossOrigin = "anonymous", void(Qs.complete && 0 !== Qs.naturalWidth ? Ks() : Qs.addEventListener("load", Ks));
                        console.warn(`Cannot inline img src=${Ts}! Error: ${ss}`)
                      }
                      "anonymous" === Qs.crossOrigin && (ws ? cs.crossOrigin = Ds("crossOrigin", ws) : Qs.removeAttribute("crossorigin"))
                    };
                  Qs.complete && 0 !== Qs.naturalWidth ? Ks() : Qs.addEventListener("load", Ks)
                }
                if ("audio" === ns || "video" === ns) {
                  const Qs = cs;
                  Qs.rr_mediaState = ss.paused ? "paused" : "played", Ns.add("rr_mediaState"), Qs.rr_mediaCurrentTime = ss.currentTime, Qs.rr_mediaPlaybackRate = ss.playbackRate, Qs.rr_mediaMuted = ss.muted, Qs.rr_mediaLoop = ss.loop, Qs.rr_mediaVolume = ss.volume
                }
                if (Ms || (ss.scrollLeft && (cs.rr_scrollLeft = ss.scrollLeft), ss.scrollTop && (cs.rr_scrollTop = ss.scrollTop)), es) {
                  var Zs, ds, ts;
                  const {
                    width: Qs,
                    height: Ts,
                    left: ws,
                    top: Ds
                  } = ss.getBoundingClientRect(), Ks = null === (Zs = fs.defaultView) || void 0 === Zs ? void 0 : Zs.getComputedStyle(ss);
                  cs = {
                    class: cs.class,
                    rr_width: `${Qs}px`,
                    rr_height: `${Ts}px`,
                    rr_left: `${Math.floor(ws+((null===(ds=fs.defaultView)||void 0===ds?void 0:ds.scrollX)||0))}px`,
                    rr_top: `${Math.floor(Ds+((null===(ts=fs.defaultView)||void 0===ts?void 0:ts.scrollY)||0))}px`
                  }, Ns.add("rr_width"), Ns.add("rr_height"), Ns.add("rr_left"), Ns.add("rr_top"), Ks && (cs.rr_position = Ks.position || "static", Ns.add("rr_position"), Ks.transform && "none" !== Ks.transform && (cs.rr_transform = Ks.transform, Ns.add("rr_transform")), Ks.display && Ks.display.startsWith("inline") && (cs.rr_display = Ks.display, Ns.add("rr_display")))
                }
                if ("iframe" !== ns || As(cs.src) || (ss.contentDocument || (cs.rr_src = cs.src), delete cs.src), Fs || vs)
                  for (const [Bs, Ls] of Object.entries(cs)) "string" != typeof Ls && null !== Ls || (cs[Bs] = CQ({
                    element: ss,
                    name: Bs,
                    value: Ls,
                    maskAllElementAttributes: Fs,
                    maskAttributeFn: vs,
                    isGenerated: Ns.has(Bs)
                  }));
                hs = !0;
                try {
                  customElements.get(ns) && (ks = !0)
                } catch (ss) {}
                return {
                  type: Bs.Element,
                  tagName: ns,
                  attributes: cs,
                  childNodes: [],
                  isSVG: (rs = ss, Boolean("svg" === rs.tagName || rs.ownerSVGElement) || void 0),
                  needBlock: es,
                  rootId: ys,
                  isCustom: ks
                };
                var rs
              }(ss, {
                doc: fs,
                blockClass: ws,
                blockSelector: Ds,
                inlineStylesheet: ls,
                maskInputOptions: Fs,
                maskInputFn: Us,
                maskAllElementAttributes: Hs,
                maskAttributeFn: as,
                dataURLOptions: Os,
                inlineImages: As,
                recordCanvas: Ms,
                canvasMaskingConfigured: ys,
                keepIframeSrcFn: es,
                newlyAddedElement: ns,
                rootId: Ns
              });
            case ss.TEXT_NODE:
              return function(ss, Qs) {
                const {
                  needsMask: fs,
                  maskTextFn: Ts,
                  rootId: ws
                } = Qs, Ds = Ls.parentNode(ss), Ks = Ds && Ds.tagName;
                let ls = Ls.textContent(ss);
                const Fs = "STYLE" === Ks || void 0,
                  vs = "SCRIPT" === Ks || void 0;
                if (Fs && ls) {
                  try {
                    var Us;
                    if (ss.nextSibling || ss.previousSibling);
                    else if (QQ(Ds.sheet));
                    else if (null === (Us = Ds.sheet) || void 0 === Us ? void 0 : Us.cssRules) {
                      const ss = BQ(Ds.sheet);
                      ss && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(ss) && (ls = ss)
                    }
                  } catch (Qs) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${Qs}`, ss)
                  }
                  ls = JQ(ls, YQ(Qs.doc))
                }
                return vs && (ls = "SCRIPT_PLACEHOLDER"), !Fs && !vs && ls && fs && (ls = Ts ? Ts(ls, Ls.parentElement(ss)) : ls.replace(/[\S]/g, "*")), {
                  type: Bs.Text,
                  textContent: ls || "",
                  isStyle: Fs,
                  rootId: ws
                }
              }(ss, {
                doc: fs,
                needsMask: Ks,
                maskTextFn: vs,
                rootId: Ns
              });
            case ss.CDATA_SECTION_NODE:
              return {
                type: Bs.CDATA, textContent: "", rootId: Ns
              };
            case ss.COMMENT_NODE:
              return {
                type: Bs.Comment, textContent: Ls.textContent(ss) || "", rootId: Ns
              };
            default:
              return !1
          }
        }(ss, {
          doc: fs,
          mirror: Ts,
          blockClass: ws,
          blockSelector: Ds,
          needsMask: Is,
          inlineStylesheet: vs,
          maskInputOptions: Us,
          maskTextFn: Hs,
          maskInputFn: as,
          maskAllElementAttributes: Os,
          maskAttributeFn: As,
          dataURLOptions: ys,
          inlineImages: es,
          recordCanvas: ns,
          canvasMaskingConfigured: Ns,
          keepIframeSrcFn: ds,
          newlyAddedElement: ts
        });
        if (!qs) return console.warn(ss, "not serialized"), null;
        let ms;
        ms = Ts.hasNode(ss) ? Ts.getId(ss) : function(ss, Qs) {
          if (Qs.comment && ss.type === Bs.Comment) return !0;
          if (ss.type === Bs.Element) {
            if (Qs.script && ("script" === ss.tagName || "link" === ss.tagName && ("preload" === ss.attributes.rel && "script" === ss.attributes.as || "modulepreload" === ss.attributes.rel) || "link" === ss.tagName && "prefetch" === ss.attributes.rel && "string" == typeof ss.attributes.href && "js" === function(ss) {
                var Qs;
                let fs;
                try {
                  fs = new URL(ss, window.location.href)
                } catch (ss) {
                  return null
                }
                const Ts = fs.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (Qs = null == Ts ? void 0 : Ts[1]) && void 0 !== Qs ? Qs : null
              }(ss.attributes.href))) return !0;
            if (Qs.headFavicon && ("link" === ss.tagName && "shortcut icon" === ss.attributes.rel || "meta" === ss.tagName && (Qf(ss.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === Qf(ss.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(Qf(ss.attributes.rel))))) return !0;
            if ("meta" === ss.tagName) {
              if (Qs.headMetaDescKeywords && Qf(ss.attributes.name).match(/^description|keywords$/)) return !0;
              if (Qs.headMetaSocial && (Qf(ss.attributes.property).match(/^(og|twitter|fb):/) || Qf(ss.attributes.name).match(/^(og|twitter):/) || "pinterest" === Qf(ss.attributes.name))) return !0;
              if (Qs.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(Qf(ss.attributes.name))) return !0;
              if (Qs.headMetaHttpEquiv && void 0 !== ss.attributes["http-equiv"]) return !0;
              if (Qs.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(Qf(ss.attributes.name)) || Qf(ss.attributes.property).match(/^article:/) || Qf(ss.attributes.property).match(/^product:/))) return !0;
              if (Qs.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(Qf(ss.attributes.name))) return !0
            }
          }
          return !1
        }(qs, Ms) || !ps && qs.type === Bs.Text && !qs.isStyle && !qs.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : qQ();
        const Vs = Object.assign(qs, {
          id: ms
        });
        if (Ts.add(ss, Vs), -2 === ms) return null;
        cs && cs(ss);
        let Es = !Fs;
        if (Vs.type === Bs.Element) {
          Es = Es && !Vs.needBlock, delete Vs.needBlock;
          const Qs = Ls.shadowRoot(ss);
          Qs && vQ(Qs) && (Vs.isShadowHost = !0)
        }
        if ((Vs.type === Bs.Document || Vs.type === Bs.Element) && Es) {
          Ms.headWhitespace && Vs.type === Bs.Element && "head" === Vs.tagName && (ps = !1);
          const Qs = {
            doc: fs,
            mirror: Ts,
            blockClass: ws,
            blockSelector: Ds,
            needsMask: Is,
            maskTextClass: Ks,
            maskTextSelector: ls,
            skipChild: Fs,
            inlineStylesheet: vs,
            maskInputOptions: Us,
            maskTextFn: Hs,
            maskInputFn: as,
            maskAllElementAttributes: Os,
            maskAttributeFn: As,
            slimDOMOptions: Ms,
            dataURLOptions: ys,
            inlineImages: es,
            recordCanvas: ns,
            canvasMaskingConfigured: Ns,
            preserveWhiteSpace: ps,
            onSerialize: cs,
            onIframeLoad: Gs,
            iframeLoadTimeout: Cs,
            onIframeListenerRegistered: ks,
            onStylesheetLoad: hs,
            stylesheetLoadTimeout: Zs,
            keepIframeSrcFn: ds,
            depth: rs + 1,
            maxDepth: us
          };
          if (Vs.type === Bs.Element && "textarea" === Vs.tagName && void 0 !== Vs.attributes.value);
          else
            for (const fs of Array.from(Ls.childNodes(ss))) {
              const ss = wf(fs, Qs);
              ss && Vs.childNodes.push(ss)
            }
          let ts = null;
          if (lQ(ss) && (ts = Ls.shadowRoot(ss)))
            for (const ss of Array.from(Ls.childNodes(ts))) {
              const fs = wf(ss, Qs);
              fs && (vQ(ts) && (fs.isShadow = !0), Vs.childNodes.push(fs))
            }
        }
        const gs = Ls.parentNode(ss);
        if (gs && FQ(gs) && vQ(gs) && (Vs.isShadow = !0), Vs.type === Bs.Element && "iframe" === Vs.tagName) {
          const Qs = function(ss, Qs, fs) {
            const Ts = () => {},
              ws = ss.contentWindow;
            if (!ws) return Ts;
            let Ds;
            try {
              Ds = ws.document.readyState
            } catch (ss) {
              return Ts
            }
            const Ks = () => Qs();
            if ("complete" !== Ds) {
              let Ts = !1,
                ws = null;
              const Ds = () => {
                  Ts || (Ts = !0, null !== ws && (clearTimeout(ws), ws = null), oQ(ss, "load", ls), ss.addEventListener("load", Ks), Qs())
                },
                ls = () => Ds();
              return ws = setTimeout(Ds, fs), ss.addEventListener("load", ls), () => {
                null !== ws && (clearTimeout(ws), ws = null), Ts ? oQ(ss, "load", Ks) : (Ts = !0, oQ(ss, "load", ls))
              }
            }
            const ls = "about:blank";
            let Fs;
            try {
              Fs = ws.location.href
            } catch (ss) {
              return Ts
            }
            if (Fs !== ls || ss.src === ls || "" === ss.src) {
              const fs = setTimeout(Qs, 0);
              return ss.addEventListener("load", Ks), () => {
                clearTimeout(fs), oQ(ss, "load", Ks)
              }
            }
            return ss.addEventListener("load", Ks), () => {
              oQ(ss, "load", Ks)
            }
          }(ss, (() => {
            const Qs = ss.contentDocument;
            if (Qs && Gs) {
              const fs = wf(Qs, {
                doc: Qs,
                mirror: Ts,
                blockClass: ws,
                blockSelector: Ds,
                needsMask: Is,
                maskTextClass: Ks,
                maskTextSelector: ls,
                skipChild: !1,
                inlineStylesheet: vs,
                maskInputOptions: Us,
                maskTextFn: Hs,
                maskInputFn: as,
                maskAllElementAttributes: Os,
                maskAttributeFn: As,
                slimDOMOptions: Ms,
                dataURLOptions: ys,
                inlineImages: es,
                recordCanvas: ns,
                canvasMaskingConfigured: Ns,
                preserveWhiteSpace: ps,
                onSerialize: cs,
                onIframeLoad: Gs,
                iframeLoadTimeout: Cs,
                onIframeListenerRegistered: ks,
                onStylesheetLoad: hs,
                stylesheetLoadTimeout: Zs,
                keepIframeSrcFn: ds,
                depth: rs + 1,
                maxDepth: us
              });
              fs && Gs(ss, fs)
            }
          }), Cs);
          null == ks || ks(ss, Qs)
        }
        return Vs.type === Bs.Element && "link" === Vs.tagName && XQ(Vs.attributes.rel) && function(Qs, Fs, Bs) {
          if (SQ.has(Qs)) return;
          let ks;
          try {
            ks = Qs.sheet
          } catch (ss) {
            return
          }
          if (ks) return;
          const Ls = new AbortController;
          let ts = !1;
          const xs = () => {
              if (!ts) {
                ts = !0;
                try {
                  (() => {
                    if (hs) {
                      const Qs = wf(ss, {
                        doc: fs,
                        mirror: Ts,
                        blockClass: ws,
                        blockSelector: Ds,
                        needsMask: Is,
                        maskTextClass: Ks,
                        maskTextSelector: ls,
                        skipChild: !1,
                        inlineStylesheet: vs,
                        maskInputOptions: Us,
                        maskTextFn: Hs,
                        maskInputFn: as,
                        maskAllElementAttributes: Os,
                        maskAttributeFn: As,
                        slimDOMOptions: Ms,
                        dataURLOptions: ys,
                        inlineImages: es,
                        recordCanvas: ns,
                        canvasMaskingConfigured: Ns,
                        preserveWhiteSpace: ps,
                        onSerialize: cs,
                        onIframeLoad: Gs,
                        iframeLoadTimeout: Cs,
                        onStylesheetLoad: hs,
                        stylesheetLoadTimeout: Zs,
                        keepIframeSrcFn: ds,
                        depth: rs,
                        maxDepth: us
                      });
                      Qs && hs(ss, Qs)
                    }
                  })()
                } finally {
                  SQ.delete(Qs), Ls.abort()
                }
              }
            },
            qs = setTimeout(xs, Bs);
          Ls.signal.addEventListener("abort", (() => clearTimeout(qs)), {
            once: !0
          }), Qs.addEventListener("load", xs, {
            signal: Ls.signal,
            once: !0
          }), SQ.set(Qs, Ls)
        }(ss, 0, Zs), Vs
      }

      function Df(ss) {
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
      var Kf = class ss {
        constructor() {
          KQ(this, "parentElement", null), KQ(this, "parentNode", null), KQ(this, "ownerDocument", void 0), KQ(this, "firstChild", null), KQ(this, "lastChild", null), KQ(this, "previousSibling", null), KQ(this, "nextSibling", null), KQ(this, "ELEMENT_NODE", 1), KQ(this, "TEXT_NODE", 3), KQ(this, "nodeType", void 0), KQ(this, "nodeName", void 0), KQ(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const ss = [];
          let Qs = this.firstChild;
          for (; Qs;) ss.push(Qs), Qs = Qs.nextSibling;
          return ss
        }
        contains(Qs) {
          if (!(Qs instanceof ss)) return !1;
          if (Qs.ownerDocument !== this.ownerDocument) return !1;
          if (Qs === this) return !0;
          for (; Qs.parentNode;) {
            if (Qs.parentNode === this) return !0;
            Qs = Qs.parentNode
          }
          return !1
        }
        appendChild(ss) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(ss, Qs) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(ss) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function lf(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const Ts = {
          capture: !0,
          passive: !0
        };
        return fs.addEventListener(ss, Qs, Ts), () => Ff(fs, ss, Qs, Ts)
      }

      function Ff(ss, Qs, fs, Ts) {
        vf((() => {
          const ws = ss.removeEventListener;
          "function" == typeof ws && (void 0 !== Ts ? ws.call(ss, Qs, fs, Ts) : ws.call(ss, Qs, fs))
        }))
      }

      function vf(ss) {
        try {
          ss()
        } catch (ss) {
          if (!(ss instanceof DOMException && "SecurityError" === ss.name)) throw ss
        }
      }

      function Uf(ss) {
        ss.forEach((ss => {
          if ("function" == typeof ss) try {
            ss()
          } catch (ss) {}
        }))
      }
      var Hf = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        af = {
          map: {},
          getId: () => (console.warn(Hf), -1),
          Wws: () => (console.warn(Hf), null),
          removeNodeFromMap() {
            console.warn(Hf)
          },
          has: () => (console.warn(Hf), !1),
          reset() {
            console.warn(Hf)
          }
        };

      function Bf(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          Ts = null,
          ws = 0;
        return function() {
          for (var Ds = arguments.length, Ks = new Array(Ds), ls = 0; ls < Ds; ls++) Ks[ls] = arguments[ls];
          const Fs = Date.now();
          ws || !1 !== fs.leading || (ws = Fs);
          const vs = Qs - (Fs - ws),
            Us = this;
          0 >= vs || vs > Qs ? (Ts && (clearTimeout(Ts), Ts = null), ws = Fs, ss.apply(Us, Ks)) : Ts || !1 === fs.trailing || (Ts = setTimeout((() => {
            ws = !1 === fs.leading ? 0 : Date.now(), Ts = null, ss.apply(Us, Ks)
          }), vs))
        }
      }

      function Of(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const Ds = ws.Object.getOwnPropertyDescriptor(ss, Qs),
          Ks = () => Of(ss, Qs, Ds || {}, !0);
        if (Ts) return ws.Object.defineProperty(ss, Qs, fs), Ks;
        const ls = function(ss) {
          let Qs = "function" == typeof ss.setTimeout ? ss.setTimeout : void 0;
          try {
            var fs, Ts;
            const ws = null === (fs = ss.Zone) || void 0 === fs || null === (Ts = fs.__symbol__) || void 0 === Ts ? void 0 : Ts.call(fs, "setTimeout"),
              Ds = ws ? ss[ws] : void 0;
            "function" == typeof Ds && (Qs = Ds)
          } catch (ss) {}
          if (!Qs) return () => {};
          const ws = Qs;
          return Qs => {
            try {
              ws.call(ss, Qs, 0)
            } catch (ss) {}
          }
        }(ws);
        return ws.Object.defineProperty(ss, Qs, {
          set(ss) {
            if (ls((() => {
                try {
                  fs.set.call(this, ss)
                } catch (ss) {}
              })), Ds && Ds.set) {
              if (Ds.get) try {
                Ds.get.call(this)
              } catch (ss) {
                return
              }
              Ds.set.call(this, ss)
            }
          }
        }), Ks
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (af = new Proxy(af, {
        get: (ss, Qs, fs) => ("map" === Qs && console.warn(Hf), Reflect.get(ss, Qs, fs))
      }));
      var Af = Date.now;

      function Mf(ss) {
        var Qs, fs, Ts, ws;
        const Ds = ss.document;
        return {
          left: Ds.scrollingElement ? Ds.scrollingElement.scrollLeft : void 0 !== ss.pageXOffset ? ss.pageXOffset : Ds.documentElement.scrollLeft || (null == Ds ? void 0 : Ds.body) && (null === (Qs = Ls.parentElement(Ds.body)) || void 0 === Qs ? void 0 : Qs.scrollLeft) || (null == Ds || null === (fs = Ds.body) || void 0 === fs ? void 0 : fs.scrollLeft) || 0,
          top: Ds.scrollingElement ? Ds.scrollingElement.scrollTop : void 0 !== ss.pageYOffset ? ss.pageYOffset : (null == Ds ? void 0 : Ds.documentElement.scrollTop) || (null == Ds ? void 0 : Ds.body) && (null === (Ts = Ls.parentElement(Ds.body)) || void 0 === Ts ? void 0 : Ts.scrollTop) || (null == Ds || null === (ws = Ds.body) || void 0 === ws ? void 0 : ws.scrollTop) || 0
        }
      }

      function yf() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function ef() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function nf(ss) {
        return ss ? ss.nodeType === ss.ELEMENT_NODE ? ss : Ls.parentElement(ss) : null
      }

      function Nf(ss, Qs, fs, Ts) {
        if (!ss) return !1;
        const ws = nf(ss);
        if (!ws) return !1;
        try {
          if ("string" == typeof Qs) {
            if (ws.classList.contains(Qs)) return !0;
            if (Ts && null !== ws.closest("." + Qs)) return !0
          } else if (RQ(ws, Qs, Ts)) return !0
        } catch (ss) {}
        if (fs) {
          if (ws.matches(fs)) return !0;
          if (Ts && null !== ws.closest(fs)) return !0
        }
        return !1
      }

      function Gf(ss, Qs, fs) {
        return !("TITLE" !== ss.tagName || !fs.headTitleMutations) || -2 === Qs.getId(ss)
      }

      function jf(ss, Qs) {
        if (FQ(ss)) return !1;
        const fs = Qs.getId(ss);
        if (!Qs.has(fs)) return !0;
        const Ts = Ls.parentNode(ss);
        return (!Ts || Ts.nodeType !== ss.DOCUMENT_NODE) && (!Ts || jf(Ts, Qs))
      }

      function Cf(ss) {
        return Boolean(ss.changedTouches)
      }

      function kf(ss, Qs) {
        return Boolean("IFRAME" === ss.nodeName && Qs.getMeta(ss))
      }

      function hf(ss, Qs) {
        return Boolean("LINK" === ss.nodeName && ss.nodeType === ss.ELEMENT_NODE && ss.getAttribute && "stylesheet" === ss.getAttribute("rel") && Qs.getMeta(ss))
      }

      function Zf(ss) {
        return !!ss && (ss instanceof Kf && "shadowRoot" in ss ? Boolean(ss.shadowRoot) : Boolean(Ls.shadowRoot(ss)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (Af = () => (new Date).getTime());
      var Lf = class {
        constructor() {
          KQ(this, "id", 1), KQ(this, "styleIDMap", new WeakMap), KQ(this, "idStyleMap", new Map)
        }
        getId(ss) {
          var Qs;
          return null !== (Qs = this.styleIDMap.get(ss)) && void 0 !== Qs ? Qs : -1
        }
        has(ss) {
          return this.styleIDMap.has(ss)
        }
        add(ss, Qs) {
          if (this.has(ss)) return this.getId(ss);
          let fs;
          return fs = void 0 === Qs ? this.id++ : Qs, this.styleIDMap.set(ss, fs), this.idStyleMap.set(fs, ss), fs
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

      function df(ss) {
        var Qs;
        let fs = null;
        return "getRootNode" in ss && (null === (Qs = Ls.getRootNode(ss)) || void 0 === Qs ? void 0 : Qs.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Ls.host(Ls.getRootNode(ss)) && (fs = Ls.host(Ls.getRootNode(ss))), fs
      }

      function tf(ss) {
        const Qs = ss.ownerDocument;
        if (!Qs) return !1;
        if (Ls.contains(Qs, ss)) return !0;
        const fs = Ls.isConnected(ss);
        return "boolean" == typeof fs ? fs : function(ss) {
          const Qs = ss.ownerDocument;
          if (!Qs) return !1;
          const fs = function(ss) {
            let Qs, fs = ss;
            for (; Qs = df(fs);) fs = Qs;
            return fs
          }(ss);
          return Ls.contains(Qs, fs)
        }(ss)
      }

      function Jf(ss) {
        return "__ln" in ss
      }
      var rf, uf = class {
          constructor() {
            KQ(this, "length", 0), KQ(this, "head", null), KQ(this, "tail", null)
          }
          get(ss) {
            if (ss >= this.length) throw new Error("Position outside of list range");
            let Qs = this.head;
            for (let fs = 0; ss > fs; fs++) Qs = (null == Qs ? void 0 : Qs.next) || null;
            return Qs
          }
          addNode(ss) {
            const Qs = {
              value: ss,
              previous: null,
              next: null
            };
            if (ss.__ln = Qs, ss.previousSibling && Jf(ss.previousSibling)) {
              const fs = ss.previousSibling.__ln.next;
              Qs.next = fs, Qs.previous = ss.previousSibling.__ln, ss.previousSibling.__ln.next = Qs, fs && (fs.previous = Qs)
            } else if (ss.nextSibling && Jf(ss.nextSibling) && ss.nextSibling.__ln.previous) {
              const fs = ss.nextSibling.__ln.previous;
              Qs.previous = fs, Qs.next = ss.nextSibling.__ln, ss.nextSibling.__ln.previous = Qs, fs && (fs.next = Qs)
            } else this.head && (this.head.previous = Qs), Qs.next = this.head, this.head = Qs;
            null === Qs.next && (this.tail = Qs), this.length++
          }
          removeNode(ss) {
            const Qs = ss.__ln;
            this.head && (Qs.previous ? (Qs.previous.next = Qs.next, Qs.next ? Qs.next.previous = Qs.previous : this.tail = Qs.previous) : (this.head = Qs.next, this.head ? this.head.previous = null : this.tail = null), ss.__ln && delete ss.__ln, this.length--)
          }
        },
        If = (ss, Qs) => `${ss}@${Qs}`,
        pf = class {
          constructor() {
            KQ(this, "frozen", !1), KQ(this, "locked", !1), KQ(this, "texts", []), KQ(this, "attributes", []), KQ(this, "attributeMap", new WeakMap), KQ(this, "generatedAttributes", new WeakMap), KQ(this, "removes", []), KQ(this, "mapRemoves", new Set), KQ(this, "movedMap", {}), KQ(this, "addedSet", new Set), KQ(this, "movedSet", new Set), KQ(this, "droppedSet", new Set), KQ(this, "removesSubTreeCache", new Set), KQ(this, "mutationCb", void 0), KQ(this, "blockClass", void 0), KQ(this, "blockSelector", void 0), KQ(this, "maskTextClass", void 0), KQ(this, "maskTextSelector", void 0), KQ(this, "inlineStylesheet", void 0), KQ(this, "maskInputOptions", void 0), KQ(this, "maskTextFn", void 0), KQ(this, "maskInputFn", void 0), KQ(this, "maskAllElementAttributes", void 0), KQ(this, "maskAttributeFn", void 0), KQ(this, "keepIframeSrcFn", void 0), KQ(this, "recordCanvas", void 0), KQ(this, "canvasMaskingConfigured", void 0), KQ(this, "inlineImages", void 0), KQ(this, "slimDOMOptions", void 0), KQ(this, "dataURLOptions", void 0), KQ(this, "doc", void 0), KQ(this, "mirror", void 0), KQ(this, "iframeManager", void 0), KQ(this, "stylesheetManager", void 0), KQ(this, "shadowDomManager", void 0), KQ(this, "canvasManager", void 0), KQ(this, "processedNodeManager", void 0), KQ(this, "unattachedDoc", void 0), KQ(this, "canvasManagerReleased", !1), KQ(this, "processMutations", (ss => {
              ss.forEach(this.processMutation), this.emit()
            })), KQ(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const ss = ds(),
                Qs = Is();
              try {
                this.processBufferedMutations()
              } finally {
                fs = ds() - ss, Ts = Qs, xs > 0 || ps(fs, null != Ts ? Ts : ts) || fs > bs.slowestBatchMs && (bs.slowestBatchMs = fs)
              }
              var fs, Ts
            })), KQ(this, "processBufferedMutations", (() => {
              const ss = [],
                Qs = new Set,
                fs = new uf,
                Ts = ss => {
                  let Qs = ss,
                    fs = -2;
                  for (; - 2 === fs;) Qs = Qs && Qs.nextSibling, fs = Qs && this.mirror.getId(Qs);
                  return fs
                };
              let ws;
              const Ds = Ds => {
                var Ks;
                const ls = Ls.parentNode(Ds);
                if (!ls || !tf(Ds) || "TEXTAREA" === ls.tagName) return;
                if (this.isBlockedAtEmission(ls)) return;
                const Fs = FQ(ls) ? this.mirror.getId(df(Ds)) : this.mirror.getId(ls),
                  vs = Ts(Ds);
                if (-1 === Fs || -1 === vs) return fs.addNode(Ds);
                null !== (Ks = ws) && void 0 !== Ks || (ws = {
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
                    kf(ss, this.mirror) && this.iframeManager.addIframe(ss), hf(ss, this.mirror) && this.stylesheetManager.trackLinkElement(ss), Zf(ss) && !Nf(ss, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(Ls.shadowRoot(ss), this.doc)
                  },
                  onIframeLoad: (ss, Qs) => {
                    this.iframeManager.attachIframe(ss, Qs), this.shadowDomManager.observeAttachShadow(ss)
                  },
                  onIframeListenerRegistered: (ss, Qs) => {
                    this.iframeManager.registerLoadListenerDisposer(ss, Qs)
                  },
                  onStylesheetLoad: (ss, Qs) => {
                    this.stylesheetManager.attachLinkElement(ss, Qs)
                  }
                });
                const Us = wf(Ds, ws);
                Us && (ss.push({
                  parentId: Fs,
                  nextId: vs,
                  node: Us
                }), Qs.add(Us.id))
              };
              for (const Fs of this.mapRemoves) this.mapRemoves.delete(Fs), this.mirror.removeNodeFromMap(Fs);
              for (const Fs of this.movedSet) qf(this.removesSubTreeCache, Fs) && !this.movedSet.has(Ls.parentNode(Fs)) || Ds(Fs);
              for (const Fs of this.addedSet) mf(this.droppedSet, Fs) || qf(this.removesSubTreeCache, Fs) ? mf(this.movedSet, Fs) ? Ds(Fs) : this.droppedSet.add(Fs) : Ds(Fs);
              let Ks = null;
              for (; fs.length;) {
                let ss = null;
                if (Ks) {
                  const Qs = this.mirror.getId(Ls.parentNode(Ks.value)),
                    fs = Ts(Ks.value); - 1 !== Qs && -1 !== fs && (ss = Ks)
                }
                if (!ss) {
                  let Qs = fs.tail;
                  for (; Qs;) {
                    const fs = Qs;
                    if (Qs = Qs.previous, fs) {
                      const Qs = this.mirror.getId(Ls.parentNode(fs.value));
                      if (-1 === Ts(fs.value)) continue;
                      if (-1 !== Qs) {
                        ss = fs;
                        break
                      } {
                        const Qs = Ls.parentNode(fs.value);
                        if (Qs && Qs.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const Ts = Ls.host(Qs);
                          if (-1 !== this.mirror.getId(Ts)) {
                            ss = fs;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!ss) {
                  for (; fs.head;) fs.removeNode(fs.head.value);
                  break
                }
                Ks = ss.previous, fs.removeNode(ss.value), Ds(ss.value)
              }
              const ls = {
                texts: this.texts.filter((ss => !this.isBlockedAtEmission(ss.node))).map((ss => {
                  const Qs = ss.node,
                    fs = Ls.parentNode(Qs);
                  return fs && "TEXTAREA" === fs.tagName && this.genTextAreaValueMutation(fs), {
                    id: this.mirror.getId(Qs),
                    value: ss.value
                  }
                })).filter((ss => !Qs.has(ss.id))).filter((ss => this.mirror.has(ss.id))),
                attributes: this.attributes.filter((ss => !this.isBlockedAtEmission(ss.node))).map((ss => {
                  const {
                    attributes: Qs
                  } = ss;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof Qs.style) {
                    const fs = JSON.stringify(ss.styleDiff),
                      Ts = JSON.stringify(ss._unchangedStyles);
                    Qs.style.length > fs.length && (fs + Ts).split("var(").length === Qs.style.split("var(").length && (Qs.style = ss.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [Ts, ws] of Object.entries(Qs))
                      if ("string" == typeof ws || null === ws) {
                        var fs;
                        Qs[Ts] = CQ({
                          element: ss.node,
                          name: Ts,
                          value: ws,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (fs = this.generatedAttributes.get(ss.node)) || void 0 === fs ? void 0 : fs.has(Ts)
                        })
                      } return {
                    id: this.mirror.getId(ss.node),
                    attributes: Qs
                  }
                })).filter((ss => !Qs.has(ss.id))).filter((ss => this.mirror.has(ss.id))),
                removes: this.removes,
                adds: ss
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (ls.texts.length || ls.attributes.length || ls.removes.length || ls.adds.length) && this.mutationCb(ls)
            })), KQ(this, "bufferBelongsToIframe", (ss => this.doc === ss.contentDocument)), KQ(this, "genTextAreaValueMutation", (ss => {
              let Qs = this.attributeMap.get(ss);
              Qs || (Qs = {
                node: ss,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(Qs), this.attributeMap.set(ss, Qs));
              const fs = Array.from(Ls.childNodes(ss), (ss => Ls.textContent(ss) || "")).join("");
              Qs.attributes.value = cQ({
                element: ss,
                maskInputOptions: this.maskInputOptions,
                tagName: ss.tagName,
                type: hQ(ss),
                value: fs,
                maskInputFn: this.maskInputFn
              })
            })), KQ(this, "processMutation", (ss => {
              if (!Gf(ss.target, this.mirror, this.slimDOMOptions)) switch (ss.type) {
                case "characterData": {
                  const Qs = Ls.textContent(ss.target);
                  Nf(ss.target, this.blockClass, this.blockSelector, !1) || Qs === ss.oldValue || this.texts.push({
                    value: PQ(ss.target, this.maskTextClass, this.maskTextSelector, !0) && Qs ? this.maskTextFn ? this.maskTextFn(Qs, nf(ss.target)) : Qs.replace(/[\S]/g, "*") : Qs,
                    node: ss.target
                  });
                  break
                }
                case "attributes": {
                  var Qs;
                  const Ts = ss.target,
                    ws = GQ(Ts.tagName),
                    Ds = ss.attributeName,
                    Ks = null !== (Qs = ss.attributeNamespace) && void 0 !== Qs ? Qs : null;
                  let ls = function(ss, Qs, fs) {
                      if (!fs) return Qs;
                      const Ts = ss.getAttributeNodeNS(fs, Qs);
                      if (Ts) return Ts.name;
                      if ("http://www.w3.org/1999/xlink" === fs) return `xlink:${Qs}`;
                      if ("http://www.w3.org/XML/1998/namespace" === fs) return `xml:${Qs}`;
                      if ("http://www.w3.org/2000/xmlns/" === fs) return "xmlns" === Qs ? Qs : `xmlns:${Qs}`;
                      const ws = ss.lookupPrefix(fs);
                      return ws ? `${ws}:${Qs}` : Qs
                    }(Ts, Ds, Ks),
                    Fs = Ks ? Ts.getAttributeNS(Ks, Ds) : ss.target.getAttribute(Ds);
                  if ("value" === ls) {
                    const ss = Ts,
                      Qs = hQ(ss);
                    Fs = cQ({
                      element: ss,
                      maskInputOptions: this.maskInputOptions,
                      tagName: Ts.tagName,
                      type: Qs,
                      value: Fs,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (Nf(ss.target, this.blockClass, this.blockSelector, !1) || Fs === ss.oldValue) return;
                  let vs = this.attributeMap.get(ss.target);
                  const Us = "iframe" === ws && "src" === ls;
                  if (Us && !this.keepIframeSrcFn(Fs) && Ts.contentDocument) return;
                  if ("type" === ls && "input" === ws && "password" === (ss.oldValue || "").toLowerCase() && Ts.setAttribute("data-rr-is-password", "true"), !WQ(ws, ls)) {
                    var fs;
                    vs || (vs = {
                      node: ss.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(vs), this.attributeMap.set(ss.target, vs));
                    const Qs = bQ(this.doc, ws, GQ(ls), Fs, Ts, this.dataURLOptions);
                    if (Us && !this.keepIframeSrcFn(Fs) && (ls = "rr_src"), vs.attributes[ls] = Qs, null === (fs = this.generatedAttributes.get(ss.target)) || void 0 === fs || fs.delete(ls), "style" === ls) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (ss) {
                        this.unattachedDoc = this.doc
                      }
                      const Qs = this.unattachedDoc.createElement("span"),
                        fs = Ts.style;
                      ss.oldValue && (Qs.style.cssText = ss.oldValue);
                      for (const ss of Array.from(fs)) {
                        const Ts = fs.getPropertyValue(ss),
                          ws = fs.getPropertyPriority(ss);
                        Ts !== Qs.style.getPropertyValue(ss) || ws !== Qs.style.getPropertyPriority(ss) ? vs.styleDiff[ss] = "" === ws ? Ts : [Ts, ws] : vs._unchangedStyles[ss] = [Ts, ws]
                      }
                      for (const ss of Array.from(Qs.style)) "" === fs.getPropertyValue(ss) && (vs.styleDiff[ss] = !1)
                    } else if ("open" === ls && "dialog" === ws) {
                      vs.attributes.rr_open_mode = Ts.matches("dialog:modal") ? "modal" : "non-modal";
                      let Qs = this.generatedAttributes.get(ss.target);
                      Qs || (Qs = new Set, this.generatedAttributes.set(ss.target, Qs)), Qs.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (Nf(ss.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === ss.target.tagName) return void this.genTextAreaValueMutation(ss.target);
                  ss.addedNodes.forEach((Qs => this.genAdds(Qs, ss.target))), ss.removedNodes.forEach((Qs => {
                    const fs = this.mirror.getId(Qs),
                      Ts = FQ(ss.target) ? this.mirror.getId(Ls.host(ss.target)) : this.mirror.getId(ss.target);
                    Nf(ss.target, this.blockClass, this.blockSelector, !1) || Gf(Qs, this.mirror, this.slimDOMOptions) || ! function(ss, Qs) {
                      return -1 !== Qs.getId(ss)
                    }(Qs, this.mirror) || (this.addedSet.has(Qs) ? (xf(this.addedSet, Qs), this.droppedSet.add(Qs)) : this.addedSet.has(ss.target) && -1 === fs || jf(ss.target, this.mirror) || (this.movedSet.has(Qs) && this.movedMap[If(fs, Ts)] ? xf(this.movedSet, Qs) : (this.removes.push({
                      parentId: Ts,
                      id: fs,
                      isShadow: !(!FQ(ss.target) || !vQ(ss.target)) || void 0
                    }), function(ss, Qs) {
                      const fs = [ss];
                      for (; fs.length;) {
                        const ss = fs.pop();
                        Qs.has(ss) || (Qs.add(ss), Ls.childNodes(ss).forEach((ss => fs.push(ss))))
                      }
                    }(Qs, this.removesSubTreeCache))), this.mapRemoves.add(Qs))
                  }))
              }
            })), KQ(this, "genAdds", ((ss, Qs) => {
              if (!this.processedNodeManager.inOtherBuffer(ss, this)) {
                if (this.addedSet.has(ss)) return this.addedSet.delete(ss), void this.addedSet.add(ss);
                if (!this.movedSet.has(ss)) {
                  if (this.mirror.hasNode(ss)) {
                    if (Gf(ss, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(ss);
                    let fs = null;
                    Qs && this.mirror.hasNode(Qs) && (fs = this.mirror.getId(Qs)), fs && -1 !== fs && (this.movedMap[If(this.mirror.getId(ss), fs)] = !0)
                  } else this.addedSet.add(ss), this.droppedSet.delete(ss);
                  if (!Nf(ss, this.blockClass, this.blockSelector, !1)) {
                    if (ss.nodeType === ss.TEXT_NODE) return;
                    const Qs = Ls.childNodes(ss);
                    for (let ss = 0, fs = Qs.length; fs > ss; ss++) {
                      const fs = Qs[ss];
                      fs && this.genAdds(fs)
                    }
                    if (Zf(ss)) {
                      const Qs = Ls.childNodes(Ls.shadowRoot(ss));
                      for (let fs = 0, Ts = Qs.length; Ts > fs; fs++) {
                        const Ts = Qs[fs];
                        Ts && (this.processedNodeManager.add(Ts, this), this.genAdds(Ts, ss))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(ss) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Qs => {
              this[Qs] = ss[Qs]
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
            const Qs = this.blockClass,
              fs = Qs && "string" != typeof Qs && (Qs.global || Qs.sticky) ? new RegExp(Qs) : null;
            for (; ss;) {
              if (fs && (fs.lastIndex = 0), Nf(ss, fs || Qs, this.blockSelector, !0)) return !0;
              const Ts = "getRootNode" in ss ? Ls.getRootNode(ss) : null;
              ss = (null == Ts ? void 0 : Ts.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? Ls.host(Ts) : null
            }
            return !1
          }
        };

      function xf(ss, Qs) {
        const fs = [Qs];
        for (; fs.length;) {
          const Qs = fs.pop();
          if (ss.delete(Qs), Qs.nodeType === Qs.TEXT_NODE) continue;
          const Ts = Ls.childNodes(Qs);
          for (let ss = 0, ws = Ts.length; ws > ss; ss++) {
            const Qs = Ts[ss];
            Qs && fs.push(Qs)
          }
        }
      }

      function qf(ss, Qs, fs) {
        return 0 !== ss.size && function(ss, Qs) {
          const fs = Ls.parentNode(Qs);
          return !!fs && ss.has(fs)
        }(ss, Qs)
      }

      function mf(ss, Qs) {
        if (0 === ss.size) return !1;
        let fs = Ls.parentNode(Qs);
        for (; fs;) {
          if (ss.has(fs)) return !0;
          fs = Ls.parentNode(fs)
        }
        return !1
      }
      var Vf = function(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return rf ? function() {
            try {
              return ss(...arguments)
            } catch (ss) {
              if (rf && !0 === rf(ss, Qs)) return;
              throw ss
            }
          } : ss
        },
        Ef = [];

      function zf(ss) {
        try {
          if ("composedPath" in ss) {
            const Qs = ss.composedPath();
            if (Qs.length) return Qs[0]
          } else if ("path" in ss && ss.path.length) return ss.path[0]
        } catch (ss) {}
        return ss && ss.target
      }

      function Yf(ss, Qs) {
        const fs = new pf;
        let Ts;
        fs.init(ss);
        try {
          Ts = new(hs())(Vf(fs.processMutations.bind(fs)));
          const ws = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return ss.attributeFilter && ss.attributeFilter.length > 0 && (ws.attributeFilter = ss.attributeFilter), Ts.observe(Qs, ws), Ef.push(fs), {
            observer: Ts,
            buffer: fs
          }
        } catch (ss) {
          try {
            null == Ts || Ts.disconnect(), fs.destroy(), fs.reset()
          } catch (ss) {}
          throw ss
        }
      }

      function gf(ss) {
        let {
          scrollCb: Qs,
          doc: fs,
          mirror: Ts,
          blockClass: ws,
          blockSelector: Ds,
          sampling: Ks
        } = ss;
        const ls = new Map,
          Fs = ss => {
            const Ks = zf(ss);
            if (!Ks || Nf(Ks, ws, Ds, !0)) return;
            const Fs = Ts.getId(Ks);
            let vs, Us;
            if (Ks === fs && fs.defaultView) {
              const ss = Mf(fs.defaultView);
              vs = ss.left, Us = ss.top
            } else vs = Ks.scrollLeft, Us = Ks.scrollTop;
            const Hs = `${vs},${Us}`;
            ls.get(Fs) !== Hs && (ls.set(Fs, Hs), Qs({
              id: Fs,
              x: vs,
              y: Us
            }))
          },
          vs = [lf("scroll", Vf(Bf(Vf((ss => Fs(ss))), Ks.scroll || 100)), fs)];
        return "onscrollend" in fs && vs.push(lf("scrollend", Vf(Fs), fs)), () => vs.forEach((ss => ss()))
      }

      function bf(ss, Qs) {
        for (let fs = Ef.length - 1; fs >= 0; fs--) {
          const Ts = Ef[fs];
          if (!Ts) continue;
          let ws = Ts.bufferBelongsToIframe(ss);
          !ws && Qs && Qs.has(Ts.bufferDoc()) && (ws = !0), ws && (Ts.reset(), Ef.splice(fs, 1))
        }
      }
      var Wf = ["INPUT", "TEXTAREA", "SELECT"],
        Xf = new WeakMap;

      function Rf(ss) {
        return function ss(Qs, fs) {
          if (QT("CSSGroupingRule") && Qs.parentRule instanceof CSSGroupingRule || QT("CSSMediaRule") && Qs.parentRule instanceof CSSMediaRule || QT("CSSSupportsRule") && Qs.parentRule instanceof CSSSupportsRule || QT("CSSConditionRule") && Qs.parentRule instanceof CSSConditionRule) {
            const Ts = Array.from(Qs.parentRule.cssRules).indexOf(Qs);
            return fs.unshift(Ts), ss(Qs.parentRule, fs)
          }
          if (Qs.parentStyleSheet) {
            const ss = Array.from(Qs.parentStyleSheet.cssRules).indexOf(Qs);
            fs.unshift(ss)
          }
          return fs
        }(ss, [])
      }

      function Pf(ss, Qs, fs) {
        let Ts, ws;
        return ss ? (ss.ownerNode ? Ts = Qs.getId(ss.ownerNode) : ws = fs.getId(ss), {
          styleId: ws,
          id: Ts
        }) : {}
      }

      function of(ss, Qs) {
        let {
          mirror: fs,
          stylesheetManager: Ts
        } = ss;
        var ws, Ds;
        let Ks = null;
        Ks = fs.getId("#document" === Qs.nodeName ? Qs : Ls.host(Qs));
        const ls = "#document" === Qs.nodeName ? null === (ws = Qs.defaultView) || void 0 === ws ? void 0 : ws.Document : null === (Ds = Qs.ownerDocument) || void 0 === Ds || null === (Ds = Ds.defaultView) || void 0 === Ds ? void 0 : Ds.ShadowRoot,
          Fs = (null == ls ? void 0 : ls.prototype) ? Object.getOwnPropertyDescriptor(null == ls ? void 0 : ls.prototype, "adoptedStyleSheets") : void 0;
        return null !== Ks && -1 !== Ks && ls && Fs ? (Object.defineProperty(Qs, "adoptedStyleSheets", {
          configurable: Fs.configurable,
          enumerable: Fs.enumerable,
          get() {
            var ss;
            return null === (ss = Fs.get) || void 0 === ss ? void 0 : ss.call(this)
          },
          set(ss) {
            let Qs;
            try {
              var fs;
              Qs = null === (fs = Fs.set) || void 0 === fs ? void 0 : fs.call(this, ss)
            } catch (ss) {
              if (ss && "object" == typeof ss && "NotAllowedError" === ss.name) return;
              throw ss
            }
            if (null !== Ks && -1 !== Ks) try {
              Ts.adoptStyleSheets(ss, Ks)
            } catch (ss) {}
            return Qs
          }
        }), Vf((() => {
          Object.defineProperty(Qs, "adoptedStyleSheets", {
            configurable: Fs.configurable,
            enumerable: Fs.enumerable,
            get: Fs.get,
            set: Fs.set
          })
        }))) : () => {}
      }
      var Sf = new Set;

      function sT(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const fs = ss.doc.defaultView;
        if (!fs) return () => {};
        let ws, Ds;
        ! function(ss, Qs) {
          const {
            mutationCb: fs,
            mousemoveCb: Ts,
            mouseInteractionCb: ws,
            scrollCb: Ds,
            viewportResizeCb: Ks,
            inputCb: ls,
            mediaInteractionCb: Fs,
            styleSheetRuleCb: vs,
            styleDeclarationCb: Us,
            canvasMutationCb: Hs,
            fontCb: as,
            selectionCb: Bs,
            customElementCb: Os
          } = ss;
          ss.mutationCb = function() {
            Qs.mutation && Qs.mutation(...arguments), fs(...arguments)
          }, ss.mousemoveCb = function() {
            Qs.mousemove && Qs.mousemove(...arguments), Ts(...arguments)
          }, ss.mouseInteractionCb = function() {
            Qs.mouseInteraction && Qs.mouseInteraction(...arguments), ws(...arguments)
          }, ss.scrollCb = function() {
            Qs.scroll && Qs.scroll(...arguments), Ds(...arguments)
          }, ss.viewportResizeCb = function() {
            Qs.viewportResize && Qs.viewportResize(...arguments), Ks(...arguments)
          }, ss.inputCb = function() {
            Qs.input && Qs.input(...arguments), ls(...arguments)
          }, ss.mediaInteractionCb = function() {
            Qs.mediaInteaction && Qs.mediaInteaction(...arguments), Fs(...arguments)
          }, ss.styleSheetRuleCb = function() {
            Qs.styleSheetRule && Qs.styleSheetRule(...arguments), vs(...arguments)
          }, ss.styleDeclarationCb = function() {
            Qs.styleDeclaration && Qs.styleDeclaration(...arguments), Us(...arguments)
          }, ss.canvasMutationCb = function() {
            Qs.canvasMutation && Qs.canvasMutation(...arguments), Hs(...arguments)
          }, ss.fontCb = function() {
            Qs.font && Qs.font(...arguments), as(...arguments)
          }, ss.selectionCb = function() {
            Qs.selection && Qs.selection(...arguments), Bs(...arguments)
          }, ss.customElementCb = function() {
            Qs.customElement && Qs.customElement(...arguments), Os(...arguments)
          }
        }(ss, Qs);
        const Ks = [],
          ls = Vf((() => {
            try {
              if (Ds) try {
                Ds.destroy(), Ds.reset()
              } finally {
                const ss = Ef.indexOf(Ds); - 1 !== ss && Ef.splice(ss, 1)
              }
              ss.shadowDomManager.resetForDoc(ss.doc), null == ws || ws.disconnect()
            } finally {
              Uf(Ks)
            }
          })),
          Hs = (ss, Qs) => {
            const fs = Vf((() => {
              try {
                return Qs()
              } catch (Qs) {
                throw Sf.add(ss), Qs
              }
            }))();
            "function" == typeof fs && Ks.push(fs)
          };
        try {
          if (ss.recordDOM && Hs("mutation", (() => {
              const Qs = Yf(ss, ss.doc);
              ws = Qs.observer, Ds = Qs.buffer
            })), Hs("move", (() => function(ss) {
              let {
                mousemoveCb: Qs,
                sampling: fs,
                doc: Ts,
                mirror: ws
              } = ss;
              if (!1 === fs.mousemove) return () => {};
              const Ds = "number" == typeof fs.mousemove ? fs.mousemove : 50,
                Ks = "number" == typeof fs.mousemoveCallback ? fs.mousemoveCallback : 500;
              let ls, vs = [];
              const Us = Bf(Vf((ss => {
                  const fs = Date.now() - ls;
                  Qs(vs.map((ss => (ss.timeOffset -= fs, ss))), ss), vs = [], ls = null
                })), Ks),
                Hs = Vf(Bf(Vf((ss => {
                  const Qs = zf(ss),
                    {
                      clientX: fs,
                      clientY: Ts
                    } = Cf(ss) ? ss.changedTouches[0] : ss;
                  ls || (ls = Af()), vs.push({
                    x: fs,
                    y: Ts,
                    id: ws.getId(Qs),
                    timeOffset: Af() - ls
                  }), Us("undefined" != typeof DragEvent && ss instanceof DragEvent ? Fs.Drag : ss instanceof MouseEvent ? Fs.MouseMove : Fs.TouchMove)
                })), Ds, {
                  trailing: !1
                })),
                as = [lf("mousemove", Hs, Ts), lf("touchmove", Hs, Ts), lf("drag", Hs, Ts)];
              return Vf((() => {
                as.forEach((ss => ss()))
              }))
            }(ss))), Hs("mouseInteraction", (() => function(ss) {
              let {
                mouseInteractionCb: Qs,
                doc: fs,
                mirror: ws,
                blockClass: Ds,
                blockSelector: Ks,
                sampling: ls
              } = ss;
              if (!1 === ls.mouseInteraction) return () => {};
              const Fs = !0 === ls.mouseInteraction || void 0 === ls.mouseInteraction ? {} : ls.mouseInteraction,
                Hs = [];
              let as = null;
              return Object.keys(vs).filter((ss => Number.isNaN(Number(ss)) && !ss.endsWith("_Departed") && !1 !== Fs[ss])).forEach((ss => {
                let ls = GQ(ss);
                const Fs = (ss => fs => {
                  const ls = zf(fs);
                  if (Nf(ls, Ds, Ks, !0)) return;
                  let Fs = null,
                    Hs = ss;
                  if ("pointerType" in fs) {
                    switch (fs.pointerType) {
                      case "mouse":
                        Fs = Us.Mouse;
                        break;
                      case "touch":
                        Fs = Us.Touch;
                        break;
                      case "pen":
                        Fs = Us.Pen
                    }
                    Fs === Us.Touch && (vs[ss] === vs.MouseDown ? Hs = "TouchStart" : vs[ss] === vs.MouseUp && (Hs = "TouchEnd"))
                  } else Cf(fs) && (Fs = Us.Touch);
                  null !== Fs ? (as = Fs, (Hs.startsWith("Touch") && Fs === Us.Touch || Hs.startsWith("Mouse") && Fs === Us.Mouse) && (Fs = null)) : vs[ss] === vs.Click && (Fs = as, as = null);
                  const Bs = Cf(fs) ? fs.changedTouches[0] : fs;
                  if (!Bs) return;
                  const Os = ws.getId(ls),
                    {
                      clientX: As,
                      clientY: Ms
                    } = Bs;
                  Vf(Qs)(Ts({
                    type: vs[Hs],
                    id: Os,
                    x: As,
                    y: Ms
                  }, null !== Fs && {
                    pointerType: Fs
                  }))
                })(ss);
                if (window.PointerEvent) switch (vs[ss]) {
                  case vs.MouseDown:
                  case vs.MouseUp:
                    ls = ls.replace("mouse", "pointer");
                    break;
                  case vs.TouchStart:
                  case vs.TouchEnd:
                    return
                }
                Hs.push(lf(ls, Fs, fs))
              })), Vf((() => {
                Hs.forEach((ss => ss()))
              }))
            }(ss))), Hs("scroll", (() => gf(ss))), Hs("viewportResize", (() => function(ss, Qs) {
              let {
                viewportResizeCb: fs
              } = ss, {
                win: Ts
              } = Qs, ws = -1, Ds = -1;
              return lf("resize", Vf(Bf(Vf((() => {
                const ss = yf(),
                  Qs = ef();
                ws === ss && Ds === Qs || (fs({
                  width: Number(Qs),
                  height: Number(ss)
                }), ws = ss, Ds = Qs)
              })), 200)), Ts)
            }(ss, {
              win: fs
            }))), Hs("input", (() => function(ss) {
              let {
                inputCb: Qs,
                doc: fs,
                mirror: ws,
                blockClass: Ds,
                blockSelector: Ks,
                ignoreClass: ls,
                ignoreSelector: Fs,
                maskInputOptions: vs,
                maskInputFn: Us,
                sampling: Hs,
                userTriggeredOnInput: as
              } = ss;

              function Bs(ss) {
                let Qs = zf(ss);
                const Ts = ss.isTrusted,
                  ws = fs.defaultView;
                if (Qs && ws && !(Qs instanceof ws.HTMLElement)) return;
                const Hs = Qs && Qs.tagName;
                if (Qs && "OPTION" === Hs && (Qs = Ls.parentElement(Qs)), !Qs || !Hs || 0 > Wf.indexOf(Hs) || Nf(Qs, Ds, Ks, !0)) return;
                if (Qs.classList.contains(ls) || Fs && Qs.matches(Fs)) return;
                let Bs = Qs.value,
                  As = !1;
                const Ms = hQ(Qs) || "";
                "radio" === Ms || "checkbox" === Ms ? As = Qs.checked : (vs[Hs.toLowerCase()] || vs[Ms]) && (Bs = cQ({
                  element: Qs,
                  maskInputOptions: vs,
                  tagName: Hs,
                  type: Ms,
                  value: Bs,
                  maskInputFn: Us
                })), Os(Qs, as ? {
                  text: Bs,
                  isChecked: As,
                  userTriggered: Ts
                } : {
                  text: Bs,
                  isChecked: As
                });
                const ys = Qs.name;
                "radio" === Ms && ys && As && fs.querySelectorAll(`input[type="radio"][name="${ys}"]`).forEach((ss => {
                  if (ss !== Qs) {
                    const Qs = ss.value;
                    Os(ss, as ? {
                      text: Qs,
                      isChecked: !As,
                      userTriggered: !1
                    } : {
                      text: Qs,
                      isChecked: !As
                    })
                  }
                }))
              }

              function Os(ss, fs) {
                const Ds = Xf.get(ss);
                if (!Ds || Ds.text !== fs.text || Ds.isChecked !== fs.isChecked) {
                  Xf.set(ss, fs);
                  const Ds = ws.getId(ss);
                  Vf(Qs)(Ts(Ts({}, fs), {}, {
                    id: Ds
                  }))
                }
              }
              const As = ("last" === Hs.input ? ["change"] : ["input", "change"]).map((ss => lf(ss, Vf(Bs), fs))),
                Ms = fs.defaultView;
              if (!Ms) return () => {
                As.forEach((ss => ss()))
              };
              const ys = Ms.Object.getOwnPropertyDescriptor(Ms.HTMLInputElement.prototype, "value");
              return ys && ys.set && As.push(...[
                [Ms.HTMLInputElement.prototype, "value"],
                [Ms.HTMLInputElement.prototype, "checked"],
                [Ms.HTMLSelectElement.prototype, "value"],
                [Ms.HTMLTextAreaElement.prototype, "value"],
                [Ms.HTMLSelectElement.prototype, "selectedIndex"],
                [Ms.HTMLOptionElement.prototype, "selected"]
              ].map((ss => Of(ss[0], ss[1], {
                set() {
                  Vf(Bs)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, Ms)))), Vf((() => {
                Uf(As)
              }))
            }(ss))), Hs("mediaInteraction", (() => function(ss) {
              let {
                mediaInteractionCb: Qs,
                blockClass: fs,
                blockSelector: Ts,
                mirror: ws,
                sampling: Ds,
                doc: Ks
              } = ss;
              const ls = Vf((ss => Bf(Vf((Ds => {
                  const Ks = zf(Ds);
                  if (!Ks || Nf(Ks, fs, Ts, !0)) return;
                  const {
                    currentTime: ls,
                    volume: Fs,
                    muted: vs,
                    playbackRate: Us,
                    loop: Hs
                  } = Ks;
                  Qs({
                    type: ss,
                    id: ws.getId(Ks),
                    currentTime: ls,
                    volume: Fs,
                    muted: vs,
                    playbackRate: Us,
                    loop: Hs
                  })
                })), Ds.media || 500))),
                Fs = [lf("play", ls(as.Play), Ks), lf("pause", ls(as.Pause), Ks), lf("seeked", ls(as.Seeked), Ks), lf("volumechange", ls(as.VolumeChange), Ks), lf("ratechange", ls(as.RateChange), Ks)];
              return Vf((() => {
                Fs.forEach((ss => ss()))
              }))
            }(ss))), ss.recordDOM) {
            const Qs = function(ss) {
              const Qs = new Map,
                fs = new Set;
              let Ts = !0;
              const ws = ss => {
                  if (Ts) try {
                    ss()
                  } catch (ss) {}
                },
                Ds = ss => {
                  var fs;
                  const Ts = Qs.get(ss);
                  if (Ts) {
                    for (; null === (fs = Ts[0]) || void 0 === fs ? void 0 : fs.ready;) {
                      const ss = Ts.shift();
                      (null == ss ? void 0 : ss.emit) && ws(ss.emit)
                    }
                    0 === Ts.length && Qs.delete(ss)
                  }
                };
              return {
                queueMutation(ss, fs) {
                  if (!ss) return void ws(fs);
                  const Ts = Qs.get(ss);
                  Ts ? (Ts.push({
                    emit: fs,
                    ready: !0
                  }), Ds(ss)) : ws(fs)
                },
                queuePendingMutation(Ks, ls, Fs) {
                  if (!Ts) return () => {};
                  let vs = Qs.get(Ks);
                  vs || (vs = [], Qs.set(Ks, vs));
                  const Us = {
                    emit: ls,
                    ready: !1
                  };
                  vs.push(Us);
                  let Hs, as = !1,
                    Bs = !1;
                  const Os = () => {
                    as || Bs || (as = !0, void 0 !== Hs && fs.delete(Hs), Us.ready = !0, Us.emit = void 0, Ds(Ks))
                  };
                  try {
                    Hs = ss.setTimeout(Os, 5e3), as || Bs ? ss.clearTimeout(Hs) : fs.add(Hs)
                  } catch (ss) {
                    Os()
                  }
                  return Qs => {
                    !Bs && Ts && (Bs = !0, void 0 !== Hs && (ss.clearTimeout(Hs), fs.delete(Hs)), as ? Qs && ws(Fs) : (Us.ready = !0, Qs || (Us.emit = void 0), Ds(Ks)))
                  }
                },
                reset() {
                  Ts = !1, fs.forEach((Qs => ss.clearTimeout(Qs))), fs.clear(), Qs.clear()
                }
              }
            }(fs);
            Ks.push(Qs.reset), Hs("styleSheet", (() => function(ss, Qs) {
              let {
                styleSheetRuleCb: fs,
                mirror: Ts,
                stylesheetManager: ws
              } = ss, {
                win: Ds,
                mutationQueue: Ks
              } = Qs;
              if (!Ds.CSSStyleSheet || !Ds.CSSStyleSheet.prototype) return () => {};
              const ls = Ds.CSSStyleSheet.prototype.insertRule;
              Ds.CSSStyleSheet.prototype.insertRule = new Proxy(ls, {
                apply: Vf(((ss, Qs, Ds) => {
                  const [ls] = Ds, Fs = ss.apply(Qs, Ds);
                  ws.onCssomSheetMutation(Qs);
                  const {
                    id: vs,
                    styleId: Us
                  } = Pf(Qs, Ts, ws.styleMirror);
                  return (vs && -1 !== vs || Us && -1 !== Us) && Ks.queueMutation(Qs, (() => fs({
                    id: vs,
                    styleId: Us,
                    adds: [{
                      rule: ls,
                      index: Fs
                    }]
                  }))), Fs
                }), "host")
              }), Ds.CSSStyleSheet.prototype.addRule = function(ss, Qs) {
                let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return Ds.CSSStyleSheet.prototype.insertRule.apply(this, [`${ss} { ${Qs} }`, fs])
              };
              const Fs = Ds.CSSStyleSheet.prototype.deleteRule;
              let vs, Us;
              Ds.CSSStyleSheet.prototype.deleteRule = new Proxy(Fs, {
                apply: Vf(((ss, Qs, Ds) => {
                  const [ls] = Ds, Fs = ss.apply(Qs, Ds);
                  ws.onCssomSheetMutation(Qs);
                  const {
                    id: vs,
                    styleId: Us
                  } = Pf(Qs, Ts, ws.styleMirror);
                  return (vs && -1 !== vs || Us && -1 !== Us) && Ks.queueMutation(Qs, (() => fs({
                    id: vs,
                    styleId: Us,
                    removes: [{
                      index: ls
                    }]
                  }))), Fs
                }), "host")
              }), Ds.CSSStyleSheet.prototype.removeRule = function(ss) {
                return Ds.CSSStyleSheet.prototype.deleteRule.apply(this, [ss])
              }, Ds.CSSStyleSheet.prototype.replace && (vs = Ds.CSSStyleSheet.prototype.replace, Ds.CSSStyleSheet.prototype.replace = new Proxy(vs, {
                apply: Vf(((ss, Qs, Ds) => {
                  const [ls] = Ds, Fs = ss.apply(Qs, Ds);
                  try {
                    const ss = null == Fs ? void 0 : Fs.then;
                    if (Qs.ownerNode || !Fs || "function" != typeof ss) return Fs;
                    ws.onCssomSheetMutation(Qs);
                    const {
                      id: Ds,
                      styleId: vs
                    } = Pf(Qs, Ts, ws.styleMirror);
                    if (!(Ds && -1 !== Ds || vs && -1 !== vs)) return Fs;
                    const Us = Ks.queuePendingMutation(Qs, (() => fs({
                      id: Ds,
                      styleId: vs,
                      replace: ls
                    })), (() => {
                      const ss = BQ(Qs);
                      null !== ss && fs({
                        id: Ds,
                        styleId: vs,
                        replace: ss
                      })
                    }));
                    try {
                      ss.call(Fs, (() => Us(!0)), (() => Us(!1)))
                    } catch (fs) {
                      Us(!1)
                    }
                  } catch (fs) {}
                  return Fs
                }), "host")
              })), Ds.CSSStyleSheet.prototype.replaceSync && (Us = Ds.CSSStyleSheet.prototype.replaceSync, Ds.CSSStyleSheet.prototype.replaceSync = new Proxy(Us, {
                apply: Vf(((ss, Qs, Ds) => {
                  const [ls] = Ds, Fs = ss.apply(Qs, Ds);
                  ws.onCssomSheetMutation(Qs);
                  const {
                    id: vs,
                    styleId: Us
                  } = Pf(Qs, Ts, ws.styleMirror);
                  return (vs && -1 !== vs || Us && -1 !== Us) && Ks.queueMutation(Qs, (() => fs({
                    id: vs,
                    styleId: Us,
                    replaceSync: ls
                  }))), Fs
                }), "host")
              }));
              const Hs = {};
              fT("CSSGroupingRule") ? Hs.CSSGroupingRule = Ds.CSSGroupingRule : (fT("CSSMediaRule") && (Hs.CSSMediaRule = Ds.CSSMediaRule), fT("CSSConditionRule") && (Hs.CSSConditionRule = Ds.CSSConditionRule), fT("CSSSupportsRule") && (Hs.CSSSupportsRule = Ds.CSSSupportsRule));
              const as = {};
              return Object.entries(Hs).forEach((ss => {
                let [Qs, Ds] = ss;
                as[Qs] = {
                  insertRule: Ds.prototype.insertRule,
                  deleteRule: Ds.prototype.deleteRule
                }, Ds.prototype.insertRule = new Proxy(as[Qs].insertRule, {
                  apply: Vf(((ss, Qs, Ds) => {
                    const [ls] = Ds, Fs = ss.apply(Qs, Ds);
                    ws.onCssomSheetMutation(Qs.parentStyleSheet);
                    const {
                      id: vs,
                      styleId: Us
                    } = Pf(Qs.parentStyleSheet, Ts, ws.styleMirror);
                    if (Qs.parentStyleSheet && (vs && -1 !== vs || Us && -1 !== Us)) {
                      const ss = [...Rf(Qs), Fs];
                      Ks.queueMutation(Qs.parentStyleSheet, (() => fs({
                        id: vs,
                        styleId: Us,
                        adds: [{
                          rule: ls,
                          index: ss
                        }]
                      })))
                    }
                    return Fs
                  }), "host")
                }), Ds.prototype.deleteRule = new Proxy(as[Qs].deleteRule, {
                  apply: Vf(((ss, Qs, Ds) => {
                    const [ls] = Ds, Fs = ss.apply(Qs, Ds);
                    ws.onCssomSheetMutation(Qs.parentStyleSheet);
                    const {
                      id: vs,
                      styleId: Us
                    } = Pf(Qs.parentStyleSheet, Ts, ws.styleMirror);
                    if (Qs.parentStyleSheet && (vs && -1 !== vs || Us && -1 !== Us)) {
                      const ss = [...Rf(Qs), ls];
                      Ks.queueMutation(Qs.parentStyleSheet, (() => fs({
                        id: vs,
                        styleId: Us,
                        removes: [{
                          index: ss
                        }]
                      })))
                    }
                    return Fs
                  }), "host")
                })
              })), Vf((() => {
                Ds.CSSStyleSheet.prototype.insertRule = ls, Ds.CSSStyleSheet.prototype.deleteRule = Fs, vs && (Ds.CSSStyleSheet.prototype.replace = vs), Us && (Ds.CSSStyleSheet.prototype.replaceSync = Us), Object.entries(Hs).forEach((ss => {
                  let [Qs, fs] = ss;
                  fs.prototype.insertRule = as[Qs].insertRule, fs.prototype.deleteRule = as[Qs].deleteRule
                }))
              }))
            }(ss, {
              win: fs,
              mutationQueue: Qs
            }))), Hs("adoptedStyleSheet", (() => of(ss, ss.doc))), Hs("styleDeclaration", (() => function(ss, Qs) {
              let {
                styleDeclarationCb: fs,
                mirror: Ts,
                ignoreCSSAttributes: ws,
                stylesheetManager: Ds
              } = ss, {
                win: Ks,
                mutationQueue: ls
              } = Qs;
              const Fs = Ks.CSSStyleDeclaration.prototype.setProperty;
              Ks.CSSStyleDeclaration.prototype.setProperty = new Proxy(Fs, {
                apply: Vf(((ss, Qs, Ks) => {
                  var Fs;
                  const [vs, Us, Hs] = Ks, as = ss.apply(Qs, Ks);
                  if (ws.has(vs)) return as;
                  const Bs = null === (Fs = Qs.parentRule) || void 0 === Fs ? void 0 : Fs.parentStyleSheet;
                  Ds.onCssomSheetMutation(Bs);
                  const {
                    id: Os,
                    styleId: As
                  } = Pf(Bs, Ts, Ds.styleMirror);
                  if (Os && -1 !== Os || As && -1 !== As) {
                    const ss = Rf(Qs.parentRule);
                    ls.queueMutation(Bs, (() => fs({
                      id: Os,
                      styleId: As,
                      set: {
                        property: vs,
                        value: Us,
                        priority: Hs
                      },
                      index: ss
                    })))
                  }
                  return as
                }), "host")
              });
              const vs = Ks.CSSStyleDeclaration.prototype.removeProperty;
              return Ks.CSSStyleDeclaration.prototype.removeProperty = new Proxy(vs, {
                apply: Vf(((ss, Qs, Ks) => {
                  var Fs;
                  const [vs] = Ks, Us = ss.apply(Qs, Ks);
                  if (ws.has(vs)) return Us;
                  const Hs = null === (Fs = Qs.parentRule) || void 0 === Fs ? void 0 : Fs.parentStyleSheet;
                  Ds.onCssomSheetMutation(Hs);
                  const {
                    id: as,
                    styleId: Bs
                  } = Pf(Hs, Ts, Ds.styleMirror);
                  if (as && -1 !== as || Bs && -1 !== Bs) {
                    const ss = Rf(Qs.parentRule);
                    ls.queueMutation(Hs, (() => fs({
                      id: as,
                      styleId: Bs,
                      remove: {
                        property: vs
                      },
                      index: ss
                    })))
                  }
                  return Us
                }), "host")
              }), Vf((() => {
                Ks.CSSStyleDeclaration.prototype.setProperty = Fs, Ks.CSSStyleDeclaration.prototype.removeProperty = vs
              }))
            }(ss, {
              win: fs,
              mutationQueue: Qs
            }))), ss.collectFonts && Hs("font", (() => function(ss) {
              let {
                fontCb: Qs,
                doc: fs
              } = ss;
              const Ts = fs.defaultView;
              if (!Ts) return () => {};
              const ws = [],
                Ds = new WeakMap,
                Ks = Ts.FontFace;
              Ts.FontFace = function(ss, Qs, fs) {
                const Ts = new Ks(ss, Qs, fs);
                return Ds.set(Ts, {
                  family: ss,
                  buffer: "string" != typeof Qs,
                  descriptors: fs,
                  fontSource: "string" == typeof Qs ? Qs : JSON.stringify(Array.from(new Uint8Array(Qs)))
                }), Ts
              };
              const ls = Zs(fs.fonts, "add", (function(ss) {
                return function(fs) {
                  return setTimeout(Vf((() => {
                    const ss = Ds.get(fs);
                    ss && (Qs(ss), Ds.delete(fs))
                  })), 0), ss.apply(this, [fs])
                }
              }));
              return ws.push((() => {
                Ts.FontFace = Ks
              })), ws.push(ls), Vf((() => {
                ws.forEach((ss => ss()))
              }))
            }(ss)))
          }
          Hs("selection", (() => function(ss) {
            const {
              doc: Qs,
              mirror: fs,
              blockClass: Ts,
              blockSelector: ws,
              selectionCb: Ds
            } = ss;
            let Ks = !0;
            const ls = Vf((() => {
              const ss = Qs.getSelection();
              if (!ss || Ks && (null == ss ? void 0 : ss.isCollapsed)) return;
              Ks = ss.isCollapsed || !1;
              const ls = [],
                Fs = ss.rangeCount || 0;
              for (let Qs = 0; Fs > Qs; Qs++) {
                const {
                  startContainer: Ds,
                  startOffset: Ks,
                  endContainer: Fs,
                  endOffset: vs
                } = ss.getRangeAt(Qs);
                Nf(Ds, Ts, ws, !0) || Nf(Fs, Ts, ws, !0) || ls.push({
                  start: fs.getId(Ds),
                  startOffset: Ks,
                  end: fs.getId(Fs),
                  endOffset: vs
                })
              }
              Ds({
                DM: ls
              })
            }));
            return ls(), lf("selectionchange", ls)
          }(ss))), Hs("customElement", (() => function(ss) {
            let {
              doc: Qs,
              customElementCb: fs
            } = ss;
            const Ts = Qs.defaultView;
            return Ts && Ts.customElements ? Zs(Ts.customElements, "define", (function(ss) {
              return function(Qs, Ts, ws) {
                try {
                  fs({
                    define: {
                      name: Qs
                    }
                  })
                } catch (ss) {
                  console.warn(`Custom element callback failed for ${Qs}`)
                }
                return ss.apply(this, [Qs, Ts, ws])
              }
            })) : () => {}
          }(ss)));
          for (const Qs of ss.plugins) Hs(`plugin:${Qs.name}`, (() => Qs.observer(Qs.callback, fs, Qs.options)))
        } catch (ss) {
          try {
            ls()
          } catch (ss) {}
          throw ss
        }
        return ls
      }

      function QT(ss) {
        return void 0 !== window[ss]
      }

      function fT(ss) {
        return Boolean(void 0 !== window[ss] && window[ss].prototype && "insertRule" in window[ss].prototype && "deleteRule" in window[ss].prototype)
      }
      var TT = class {
          constructor(ss) {
            KQ(this, "generateIdFn", void 0), KQ(this, "iframeRemoteIdToLocalIdMap", new WeakMap), KQ(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = ss
          }
          getId(ss, Qs, fs, Ts) {
            if (0 > Qs) return Qs;
            const ws = fs || this.getRemoteIdToLocalIdMap(ss),
              Ds = Ts || this.getLocalIdToRemoteIdMap(ss);
            let Ks = ws.get(Qs);
            return void 0 === Ks && (Ks = this.generateIdFn(), ws.set(Qs, Ks), Ds.set(Ks, Qs)), Ks
          }
          getIds(ss, Qs) {
            const fs = this.getRemoteIdToLocalIdMap(ss),
              Ts = this.getLocalIdToRemoteIdMap(ss);
            return Qs.map((Qs => this.getId(ss, Qs, fs, Ts)))
          }
          getRemoteId(ss, Qs, fs) {
            var Ts;
            return "number" != typeof Qs || 0 > Qs ? Qs : null !== (Ts = (fs || this.getLocalIdToRemoteIdMap(ss)).get(Qs)) && void 0 !== Ts ? Ts : -1
          }
          getRemoteIds(ss, Qs) {
            const fs = this.getLocalIdToRemoteIdMap(ss);
            return Qs.map((Qs => this.getRemoteId(ss, Qs, fs)))
          }
          reset(ss) {
            if (!ss) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(ss), this.iframeLocalIdToRemoteIdMap.delete(ss)
          }
          getRemoteIdToLocalIdMap(ss) {
            let Qs = this.iframeRemoteIdToLocalIdMap.get(ss);
            return Qs || (Qs = new Map, this.iframeRemoteIdToLocalIdMap.set(ss, Qs)), Qs
          }
          getLocalIdToRemoteIdMap(ss) {
            let Qs = this.iframeLocalIdToRemoteIdMap.get(ss);
            return Qs || (Qs = new Map, this.iframeLocalIdToRemoteIdMap.set(ss, Qs)), Qs
          }
        },
        wT = class {
          constructor(ss) {
            KQ(this, "iframes", new WeakMap), KQ(this, "crossOriginIframeMap", new WeakMap), KQ(this, "crossOriginIframeMirror", new TT(qQ)), KQ(this, "crossOriginIframeStyleMirror", void 0), KQ(this, "crossOriginIframeRootIdMap", new WeakMap), KQ(this, "mirror", void 0), KQ(this, "mutationCb", void 0), KQ(this, "wrappedEmit", void 0), KQ(this, "loadListener", void 0), KQ(this, "pageHideListener", void 0), KQ(this, "stylesheetManager", void 0), KQ(this, "recordCrossOriginIframes", void 0), KQ(this, "messageHandler", void 0), KQ(this, "nestedIframeListeners", new Map), KQ(this, "attachedWindows", new WeakMap), KQ(this, "attachedDocuments", new WeakMap), KQ(this, "attachedIframes", new Map), KQ(this, "loadListenerDisposers", new WeakMap), KQ(this, "iframeElementsById", new Map), KQ(this, "pageHideHandlers", new WeakMap), this.mutationCb = ss.mutationCb, this.wrappedEmit = ss.wrappedEmit, this.stylesheetManager = ss.stylesheetManager, this.recordCrossOriginIframes = ss.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new TT(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ss.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(ss) {
            this.iframes.set(ss, !0), ss.contentWindow && this.crossOriginIframeMap.set(ss.contentWindow, ss)
          }
          registerLoadListenerDisposer(ss, Qs) {
            let fs = this.loadListenerDisposers.get(ss);
            fs || (fs = new Set, this.loadListenerDisposers.set(ss, fs)), fs.add(Qs);
            const Ts = this.mirror.getId(ss); - 1 !== Ts && this.iframeElementsById.set(Ts, ss)
          }
          getIframeElementById(ss) {
            var Qs, fs, Ts;
            return null !== (Qs = null !== (fs = null === (Ts = this.attachedIframes.get(ss)) || void 0 === Ts ? void 0 : Ts.element) && void 0 !== fs ? fs : this.iframeElementsById.get(ss)) && void 0 !== Qs ? Qs : null
          }
          forgetIframeId(ss) {
            this.attachedIframes.delete(ss), this.iframeElementsById.delete(ss)
          }
          disposeLoadListeners(ss) {
            const Qs = this.loadListenerDisposers.get(ss);
            Qs && (Qs.forEach((ss => vf(ss))), this.loadListenerDisposers.delete(ss))
          }
          removePageHideListener(ss) {
            const Qs = this.pageHideHandlers.get(ss);
            Qs && (Qs.forEach((ss => {
              let {
                win: Qs,
                handler: fs
              } = ss;
              Ff(Qs, "pagehide", fs)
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
          trackIframeContent(ss, Qs) {
            const fs = this.mirror.getId(ss);
            return this.attachedIframes.set(fs, {
              element: ss,
              content: Qs
            }), fs
          }
          attachIframe(ss, Qs) {
            var fs;
            const Ts = this.trackIframeContent(ss, Qs);
            if (ss.contentDocument) {
              let Qs = this.attachedDocuments.get(ss);
              Qs || (Qs = new Set, this.attachedDocuments.set(ss, Qs)), Qs.add(ss.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: Ts,
                nextId: null,
                node: Qs
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const ws = ss.contentWindow;
            if (this.recordCrossOriginIframes && ws && !this.nestedIframeListeners.has(ws)) {
              const Qs = this.handleMessage.bind(this);
              vf((() => {
                ws.addEventListener("message", Qs), this.nestedIframeListeners.set(ws, Qs);
                let fs = this.attachedWindows.get(ss);
                fs || (fs = new Set, this.attachedWindows.set(ss, fs)), fs.add(ws)
              }))
            }
            vf((() => {
              const Qs = ss.contentWindow;
              if (!Qs) return;
              let fs = this.pageHideHandlers.get(ss);
              if (fs)
                for (const ss of fs)
                  if (ss.win === Qs) return;
              const Ts = () => {
                var Qs;
                null === (Qs = this.pageHideListener) || void 0 === Qs || Qs.call(this, ss), ss.contentDocument && this.mirror.removeNodeFromMap(ss.contentDocument)
              };
              Qs.addEventListener("pagehide", Ts), fs || (fs = new Set, this.pageHideHandlers.set(ss, fs)), fs.add({
                win: Qs,
                handler: Ts
              })
            })), null === (fs = this.loadListener) || void 0 === fs || fs.call(this, ss), ss.contentDocument && ss.contentDocument.adoptedStyleSheets && ss.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ss.contentDocument.adoptedStyleSheets, this.mirror.getId(ss.contentDocument))
          }
          handleMessage(ss) {
            const Qs = ss;
            if ("rrweb" !== Qs.data.type || Qs.origin !== Qs.data.origin) return;
            if (!ss.source) return;
            const fs = this.crossOriginIframeMap.get(ss.source);
            if (!fs) return;
            const Ts = this.transformCrossOriginEvent(fs, Qs.data.event);
            Ts && this.wrappedEmit(Ts, Qs.data.isCheckout)
          }
          transformCrossOriginEvent(ss, Qs) {
            switch (Qs.type) {
              case ls.FullSnapshot: {
                this.crossOriginIframeMirror.reset(ss), this.crossOriginIframeStyleMirror.reset(ss), this.replaceIdOnNode(Qs.data.node, ss);
                const fs = Qs.data.node.id;
                return this.crossOriginIframeRootIdMap.set(ss, fs), this.patchRootIdOnNode(Qs.data.node, fs), this.trackIframeContent(ss, Qs.data.node), {
                  timestamp: Qs.timestamp,
                  type: ls.IncrementalSnapshot,
                  data: {
                    source: Fs.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(ss),
                      nextId: null,
                      node: Qs.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case ls.Meta:
              case ls.Load:
              case ls.DomContentLoaded:
                return !1;
              case ls.Plugin:
                return Qs;
              case ls.Custom:
                return this.replaceIds(Qs.data.payload, ss, ["id", "parentId", "previousId", "nextId"]), Qs;
              case ls.IncrementalSnapshot:
                switch (Qs.data.source) {
                  case Fs.Mutation:
                    return Qs.data.adds.forEach((Qs => {
                      this.replaceIds(Qs, ss, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Qs.node, ss);
                      const fs = this.crossOriginIframeRootIdMap.get(ss);
                      fs && this.patchRootIdOnNode(Qs.node, fs)
                    })), Qs.data.removes.forEach((Qs => {
                      this.replaceIds(Qs, ss, ["parentId", "id"])
                    })), Qs.data.attributes.forEach((Qs => {
                      this.replaceIds(Qs, ss, ["id"])
                    })), Qs.data.texts.forEach((Qs => {
                      this.replaceIds(Qs, ss, ["id"])
                    })), Qs;
                  case Fs.Drag:
                  case Fs.TouchMove:
                  case Fs.MouseMove:
                    return Qs.data.positions.forEach((Qs => {
                      this.replaceIds(Qs, ss, ["id"])
                    })), Qs;
                  case Fs.ViewportResize:
                    return !1;
                  case Fs.MediaInteraction:
                  case Fs.MouseInteraction:
                  case Fs.Scroll:
                  case Fs.CanvasMutation:
                  case Fs.Input:
                    return this.replaceIds(Qs.data, ss, ["id"]), Qs;
                  case Fs.StyleSheetRule:
                  case Fs.StyleDeclaration:
                    return this.replaceIds(Qs.data, ss, ["id"]), this.replaceStyleIds(Qs.data, ss, ["styleId"]), Qs;
                  case Fs.Font:
                    return Qs;
                  case Fs.Selection:
                    return Qs.data.DM.forEach((Qs => {
                      this.replaceIds(Qs, ss, ["start", "end"])
                    })), Qs;
                  case Fs.AdoptedStyleSheet:
                    var fs;
                    return this.replaceIds(Qs.data, ss, ["id"]), this.replaceStyleIds(Qs.data, ss, ["styleIds"]), null === (fs = Qs.data.styles) || void 0 === fs || fs.forEach((Qs => {
                      this.replaceStyleIds(Qs, ss, ["styleId"])
                    })), Qs
                }
            }
            return !1
          }
          replace(ss, Qs, fs, Ts) {
            for (const ws of Ts)(Array.isArray(Qs[ws]) || "number" == typeof Qs[ws]) && (Qs[ws] = Array.isArray(Qs[ws]) ? ss.getIds(fs, Qs[ws]) : ss.getId(fs, Qs[ws]));
            return Qs
          }
          replaceIds(ss, Qs, fs) {
            return this.replace(this.crossOriginIframeMirror, ss, Qs, fs)
          }
          replaceStyleIds(ss, Qs, fs) {
            return this.replace(this.crossOriginIframeStyleMirror, ss, Qs, fs)
          }
          replaceIdOnNode(ss, Qs) {
            this.replaceIds(ss, Qs, ["id", "rootId"]), "childNodes" in ss && ss.childNodes.forEach((ss => {
              this.replaceIdOnNode(ss, Qs)
            }))
          }
          patchRootIdOnNode(ss, Qs) {
            ss.type === Bs.Document || ss.rootId || (ss.rootId = Qs), "childNodes" in ss && ss.childNodes.forEach((ss => {
              this.patchRootIdOnNode(ss, Qs)
            }))
          }
          removeIframeById(ss) {
            const Qs = this.attachedIframes.get(ss),
              fs = (null == Qs ? void 0 : Qs.element) || this.iframeElementsById.get(ss) || this.mirror.Wws(ss);
            if (this.iframeElementsById.delete(ss), fs) {
              const ss = fs.contentWindow,
                Qs = this.attachedWindows.get(fs);
              Qs && (Qs.forEach((ss => {
                const Qs = this.nestedIframeListeners.get(ss);
                Qs && (Ff(ss, "message", Qs), this.nestedIframeListeners.delete(ss)), this.crossOriginIframeMap.delete(ss)
              })), this.attachedWindows.delete(fs)), ss && this.nestedIframeListeners.has(ss) && (Ff(ss, "message", this.nestedIframeListeners.get(ss)), this.nestedIframeListeners.delete(ss)), ss && this.crossOriginIframeMap.delete(ss), this.iframes.delete(fs), this.disposeLoadListeners(fs), this.removePageHideListener(fs);
              const Ts = this.attachedDocuments.get(fs);
              Ts && (Ts.forEach((ss => {
                vf((() => this.mirror.removeNodeFromMap(ss)))
              })), vf((() => bf(fs, Ts))), this.attachedDocuments.delete(fs))
            }
            Qs && this.attachedIframes.delete(ss)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const ss = [];
            this.attachedIframes.forEach(((Qs, fs) => {
              this.mirror.has(fs) || ss.push(fs)
            })), ss.forEach((ss => this.removeIframeById(ss)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((ss, Qs) => {
              let {
                content: fs
              } = ss;
              this.mirror.has(Qs) ? this.mutationCb({
                adds: [{
                  parentId: Qs,
                  nextId: null,
                  node: fs
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(Qs)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && Ff(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((ss, Qs) => {
              Ff(Qs, "message", ss)
            })), this.nestedIframeListeners.clear();
            const ss = new Set;
            this.iframeElementsById.forEach((Qs => ss.add(Qs))), this.attachedIframes.forEach((Qs => {
              let {
                element: fs
              } = Qs;
              return ss.add(fs)
            })), ss.forEach((ss => {
              this.disposeLoadListeners(ss), this.removePageHideListener(ss)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        DT = class {
          constructor(ss) {
            KQ(this, "shadowDoms", new WeakSet), KQ(this, "mutationCb", void 0), KQ(this, "scrollCb", void 0), KQ(this, "bypassOptions", void 0), KQ(this, "mirror", void 0), KQ(this, "restoreHandlers", []), this.mutationCb = ss.mutationCb, this.scrollCb = ss.scrollCb, this.bypassOptions = ss.bypassOptions, this.mirror = ss.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(ss, Qs) {
            var fs, ws;
            if (!vQ(ss)) return;
            if (this.shadowDoms.has(ss)) return;
            this.shadowDoms.add(ss);
            const Ds = null !== (fs = null === (ws = Ls.host(ss)) || void 0 === ws ? void 0 : ws.ownerDocument) && void 0 !== fs ? fs : Qs,
              {
                observer: Ks,
                buffer: ls
              } = Yf(Ts(Ts({}, this.bypassOptions), {}, {
                doc: Ds,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), ss);
            this.restoreHandlers.push({
              doc: Ds,
              handler() {
                Ks.disconnect(), ls.destroy(), ls.releaseCanvasManager();
                const ss = Ef.indexOf(ls); - 1 !== ss && Ef.splice(ss, 1)
              }
            }), this.restoreHandlers.push({
              doc: Ds,
              handler: gf(Ts(Ts({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: ss,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              ss.adoptedStyleSheets && ss.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ss.adoptedStyleSheets, this.mirror.getId(Ls.host(ss))), this.restoreHandlers.push({
                doc: Ds,
                handler: of({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, ss)
              })
            }), 0)
          }
          observeAttachShadow(ss) {
            vf((() => {
              const Qs = ss.contentWindow,
                fs = ss.contentDocument;
              Qs && fs && this.patchAttachShadow(Qs.Element, fs)
            }))
          }
          patchAttachShadow(ss, Qs) {
            const fs = this;
            this.restoreHandlers.push({
              doc: Qs,
              handler: Zs(ss.prototype, "attachShadow", (function(ss) {
                return function(Ts) {
                  const ws = ss.call(this, Ts),
                    Ds = Ls.shadowRoot(this);
                  return Ds && tf(this) && fs.addShadowRoot(Ds, Qs), ws
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((ss => {
              let {
                handler: Qs
              } = ss;
              try {
                Qs()
              } catch (Qs) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(ss) {
            const Qs = [];
            for (const fs of this.restoreHandlers)
              if (fs.doc === ss) try {
                fs.handler()
              } catch (ss) {} else Qs.push(fs);
            this.restoreHandlers = Qs
          }
        },
        KT = "skip-frame";

      function lT(ss) {
        if ("object" != typeof ss || null === ss) return !1;
        const {
          x: Qs,
          y: fs,
          width: Ts,
          height: ws
        } = ss;
        return Number.isFinite(Qs) && Number.isFinite(fs) && Number.isFinite(Ts) && Number.isFinite(ws) && Ts >= 0 && ws >= 0
      }
      for (var FT = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", vT = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), UT = 0; 64 > UT; UT++) vT[FT.charCodeAt(UT)] = UT;
      var HT = function(ss) {
          var Qs, fs = new Uint8Array(ss),
            Ts = fs.length,
            ws = "";
          for (Qs = 0; Ts > Qs; Qs += 3) ws += FT[fs[Qs] >> 2], ws += FT[(3 & fs[Qs]) << 4 | fs[Qs + 1] >> 4], ws += FT[(15 & fs[Qs + 1]) << 2 | fs[Qs + 2] >> 6], ws += FT[63 & fs[Qs + 2]];
          return Ts % 3 == 2 ? ws = ws.substring(0, ws.length - 1) + "=" : Ts % 3 == 1 && (ws = ws.substring(0, ws.length - 2) + "=="), ws
        },
        aT = !1,
        BT = new Map,
        OT = (ss, Qs, fs) => {
          if (!ss || !yT(ss, Qs) && "object" != typeof ss) return;
          const Ts = function(ss, Qs) {
            let fs = BT.get(ss);
            return fs || (fs = new Map, BT.set(ss, fs)), fs.has(Qs) || fs.set(Qs, []), fs.get(Qs)
          }(fs, ss.constructor.name);
          let ws = Ts.indexOf(ss);
          return -1 === ws && (ws = Ts.length, Ts.push(ss)), ws
        };

      function AT(ss, Qs, fs, Ts) {
        if (ss instanceof Array) return ss.map((ss => AT(ss, Qs, fs, Ts)));
        if (null === ss) return ss;
        if (ss instanceof Float32Array || ss instanceof Float64Array || ss instanceof Int32Array || ss instanceof Uint32Array || ss instanceof Uint8Array || ss instanceof Uint16Array || ss instanceof Int16Array || ss instanceof Int8Array || ss instanceof Uint8ClampedArray) return {
          rr_type: ss.constructor.name,
          args: [Object.values(ss)]
        };
        if (ss instanceof ArrayBuffer) return {
          rr_type: ss.constructor.name,
          base64: HT(ss)
        };
        if (ss instanceof DataView) return {
          rr_type: ss.constructor.name,
          args: [AT(ss.buffer, Qs, fs, Ts), ss.byteOffset, ss.byteLength]
        };
        if (ss instanceof HTMLImageElement) {
          const Qs = ss.constructor.name,
            {
              src: fs
            } = ss;
          return {
            rr_type: Qs,
            src: fs
          }
        }
        if (ss instanceof HTMLCanvasElement) {
          const Qs = "HTMLImageElement";
          let fs;
          try {
            fs = ss.toDataURL(Ts.type, Ts.quality)
          } catch (ss) {
            throw function(ss) {
              "SecurityError" === (null == ss ? void 0 : ss.name) ? aT || (aT = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", ss)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", ss)
            }(ss), ss
          }
          return {
            rr_type: Qs,
            src: fs
          }
        }
        return ss instanceof ImageData ? {
          rr_type: ss.constructor.name,
          args: [AT(ss.data, Qs, fs, Ts), ss.width, ss.height]
        } : yT(ss, Qs) || "object" == typeof ss ? {
          rr_type: ss.constructor.name,
          index: OT(ss, Qs, fs)
        } : ss
      }
      var MT = (ss, Qs, fs, Ts) => ss.map((ss => AT(ss, Qs, fs, Ts))),
        yT = (ss, Qs) => {
          const fs = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ss => "function" == typeof Qs[ss]));
          return Boolean(fs.find((fs => ss instanceof Qs[fs])))
        },
        eT = ["webgl", "webgl2"];

      function nT(ss) {
        return "nodeType" in ss
      }

      function NT(ss, Qs, fs, ws) {
        const Ds = [];
        try {
          if (ws) {
            const ws = function(ss, Qs, fs) {
              const ws = ss.GPUCanvasContext;
              if ((null == ws ? void 0 : ws.prototype) && "function" == typeof ws.prototype.configure) return Zs(ws.prototype, "configure", (function(ws) {
                return function(Ds) {
                  const Ks = function(ss) {
                    const {
                      canvas: Qs
                    } = ss;
                    return Qs && "object" == typeof Qs ? Qs : null
                  }(this);
                  if (!Ks || nT(Ks) && Nf(Ks, Qs, fs, !0)) return ws.call(this, Ds);
                  nT(Ks) && !("__context" in Ks) && (Ks.__context = "webgpu");
                  const ls = function(ss) {
                    const Qs = ss.GPUTextureUsage;
                    return Qs ? Qs.COPY_SRC | Qs.RENDER_ATTACHMENT : null
                  }(ss);
                  return ws.call(this, null !== ls && Ds ? Ts(Ts({}, Ds), {}, {
                    usage: "number" == typeof Ds.usage ? Ds.usage | ls : ls
                  }) : Ds)
                }
              }))
            }(ss, Qs, fs);
            ws && Ds.push(ws)
          }
          const Ks = Zs(ss.HTMLCanvasElement.prototype, "getContext", (function(ss) {
            return function(Ts) {
              const Ds = function(ss) {
                return "experimental-webgl" === ss ? "webgl" : ss
              }(Ts);
              for (var Ks = arguments.length, ls = new Array(Ks > 1 ? Ks - 1 : 0), Fs = 1; Fs < Ks; Fs++) ls[Fs - 1] = arguments[Fs];
              if (!Nf(this, Qs, fs, !0) && ("__context" in this || (this.__context = Ds), ws && eT.includes(Ds)))
                if (ls[0] && "object" == typeof ls[0]) {
                  const ss = ls[0];
                  ss.preserveDrawingBuffer || (ss.preserveDrawingBuffer = !0)
                } else ls.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return ss.apply(this, [Ts, ...ls])
            }
          }));
          Ds.push(Ks)
        } catch (ss) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          Ds.forEach((ss => ss()))
        }
      }

      function cT(ss, Qs, fs, Ts, ws, Ds, Ks) {
        const ls = [],
          Fs = Object.getOwnPropertyNames(ss);
        for (const vs of Fs)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(vs)) try {
            if ("function" != typeof ss[vs]) continue;
            const Fs = Zs(ss, vs, (function(ss) {
              return function() {
                for (var ls = arguments.length, Fs = new Array(ls), Us = 0; Us < ls; Us++) Fs[Us] = arguments[Us];
                const Hs = ss.apply(this, Fs);
                if (OT(Hs, Ds, this), this.canvas && "tagName" in this.canvas && !Nf(this.canvas, Ts, ws, !0)) {
                  let Ts;
                  try {
                    Ts = MT(Fs, Ds, this, Ks)
                  } catch (ss) {}
                  Ts && fs(this.canvas, {
                    type: Qs,
                    property: vs,
                    args: Ts
                  })
                }
                return Hs
              }
            }));
            ls.push(Fs)
          } catch (Ds) {
            const Ks = Of(ss, vs, {
              set(ss) {
                this.canvas && "tagName" in this.canvas && !Nf(this.canvas, Ts, ws, !0) && fs(this.canvas, {
                  type: Qs,
                  property: vs,
                  args: [ss],
                  setter: !0
                })
              }
            });
            ls.push(Ks)
          }
        return ls
      }
      var GT = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        jT = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", GT], {
          type: "text/javascript;charset=utf-8"
        });

      function CT(ss) {
        let Qs;
        try {
          if (Qs = jT && (self.URL || self.webkitURL).createObjectURL(jT), !Qs) throw "";
          const fs = new Worker(Qs, {
            name: null == ss ? void 0 : ss.name
          });
          return fs.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(Qs)
          })), fs
        } catch (Qs) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(GT), {
            name: null == ss ? void 0 : ss.name
          })
        }
      }
      var kT = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function hT(ss) {
        for (var Qs = arguments.length, fs = new Array(Qs > 1 ? Qs - 1 : 0), Ts = 1; Ts < Qs; Ts++) fs[Ts - 1] = arguments[Ts];
        console.warn(`[replay] canvas capture: ${ss}`, ...fs)
      }
      var ZT, LT, dT, tT = class {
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
            KQ(this, "pendingCanvasMutations", new Map), KQ(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), KQ(this, "mirror", void 0), KQ(this, "mutationCb", void 0), KQ(this, "resetObservers", void 0), KQ(this, "frozen", !1), KQ(this, "locked", !1), KQ(this, "rafIdTimestamp", null), KQ(this, "rafIdFlush", null), KQ(this, "refCount", 0), KQ(this, "torndown", !1), KQ(this, "resetFrameDedup", null), KQ(this, "processMutation", ((ss, Qs) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ss) || this.pendingCanvasMutations.set(ss, []), this.pendingCanvasMutations.get(ss).push(Qs)
            }));
            const {
              sampling: Qs = "all",
              win: fs,
              blockClass: Ts,
              blockSelector: ws,
              recordCanvas: Ds,
              dataURLOptions: Ks,
              resolutionScale: ls,
              canvasMasking: Fs
            } = ss;
            this.mutationCb = ss.mutationCb, this.mirror = ss.mirror, Ds && "all" === Qs && this.initCanvasMutationObserver(fs, Ts, ws, Ks), Ds && "number" == typeof Qs && this.initCanvasFPSObserver(Qs, fs, Ts, ws, {
              dataURLOptions: Ks,
              resolutionScale: ls,
              canvasMasking: Fs
            })
          }
          initCanvasFPSObserver(ss, Qs, fs, Ts, ws) {
            var Ks = this;
            if (!("OffscreenCanvas" in Qs)) return void hT("disabled because this browser does not support OffscreenCanvas");
            const ls = "number" == typeof ws.resolutionScale && Number.isFinite(ws.resolutionScale) ? Math.min(1, Math.max(.1, ws.resolutionScale)) : 1,
              Fs = NT(Qs, fs, Ts, !0),
              vs = new Map;
            let Us;
            try {
              Us = new CT
            } catch (ss) {
              return hT(`disabled because the encode worker did not start. ${kT}`, ss), void Fs()
            }
            let as = !1;
            Us.onerror = ss => {
              var Qs;
              as = !0, hT(`stopped because the encode worker failed. ${kT}`, ss), cancelAnimationFrame(Ms), null === (Qs = Us.terminate) || void 0 === Qs || Qs.call(Us), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              Us.postMessage({
                resetFrameDedup: !0
              })
            }, Us.onmessage = ss => {
              const {
                id: Qs
              } = ss.data;
              if (vs.set(Qs, !1), !("base64" in ss.data)) return;
              const {
                base64: fs,
                type: Ts,
                displayWidth: ws,
                displayHeight: Ds
              } = ss.data;
              this.mutationCb({
                id: Qs,
                type: Hs["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, ws, Ds]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: fs
                      }],
                      type: Ts
                    }]
                  }, 0, 0, ws, Ds]
                }],
                displayWidth: ws,
                displayHeight: Ds
              })
            };
            let Bs = !1,
              Os = !1;
            const As = 1e3 / ss;
            let Ms, ys = 0;
            const es = ss => {
              var Fs;
              as || (ys && As > ss - ys || (ys = ss, (() => {
                const ss = [],
                  ws = Qs => {
                    try {
                      Qs.querySelectorAll("canvas").forEach((Qs => {
                        Nf(Qs, fs, Ts, !0) || ss.push(Qs)
                      })), Qs.querySelectorAll("*").forEach((ss => {
                        ss.shadowRoot && ws(ss.shadowRoot)
                      }))
                    } catch (ss) {}
                  };
                return ws(Qs.document), ss
              })().forEach((Fs = Ds((function*(ss) {
                const Qs = Ks.mirror.getId(ss);
                if (-1 !== Qs && !vs.get(Qs) && 0 !== ss.width && 0 !== ss.height) {
                  vs.set(Qs, !0);
                  try {
                    if (["webgl", "webgl2"].includes(ss.__context)) {
                      var fs, Ts;
                      const ws = ss.getContext(ss.__context);
                      if (null == ws || null === (fs = ws.isContextLost) || void 0 === fs ? void 0 : fs.call(ws)) return void vs.set(Qs, !1);
                      !1 === (null == ws || null === (Ts = ws.getContextAttributes()) || void 0 === Ts ? void 0 : Ts.preserveDrawingBuffer) && ws.clear(ws.COLOR_BUFFER_BIT)
                    }
                    const Ds = ss.clientWidth || ss.width,
                      Ks = ss.clientHeight || ss.height,
                      Fs = Math.max(1, Math.round(Ds * ls)),
                      Hs = Math.max(1, Math.round(Ks * ls)),
                      as = function(ss, Qs, fs, Ts, ws, Ds) {
                        if (!ss || "function" != typeof ss.regionsFn) return;
                        let Ks;
                        try {
                          Ks = ss.regionsFn(Qs)
                        } catch (ss) {
                          return KT
                        }
                        if (void 0 === Ks) return;
                        if (!Array.isArray(Ks) || !Ks.every(lT)) return KT;
                        const ls = fs / ws,
                          Fs = Ts / Ds;
                        return Ks.filter((ss => ss.width > 0 && ss.height > 0)).map((ss => {
                          const Qs = Math.floor(ss.x * ls),
                            fs = Math.floor(ss.y * Fs);
                          return {
                            x: Qs,
                            y: fs,
                            width: Math.ceil((ss.x + ss.width) * ls) - Qs,
                            height: Math.ceil((ss.y + ss.height) * Fs) - fs
                          }
                        }))
                      }(ws.canvasMasking, ss, Fs, Hs, Ds, Ks);
                    if ("skip-frame" === as) return Bs || (Bs = !0, hT("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void vs.set(Qs, !1);
                    const Os = yield createImageBitmap(ss, 1 > ls ? {
                      resizeWidth: Fs,
                      resizeHeight: Hs,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: Fs,
                      resizeHeight: Hs
                    });
                    Us.postMessage({
                      id: Qs,
                      bitmap: Os,
                      width: Fs,
                      height: Hs,
                      displayWidth: Ds,
                      displayHeight: Ks,
                      dataURLOptions: ws.dataURLOptions,
                      maskRegions: as
                    }, [Os])
                  } catch (ss) {
                    Os || (Os = !0, hT("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", ss)), vs.set(Qs, !1)
                  }
                }
              })), function(ss) {
                return Fs.apply(this, arguments)
              }))), Ms = requestAnimationFrame(es))
            };
            Ms = requestAnimationFrame(es), this.resetObservers = () => {
              var ss;
              Fs(), cancelAnimationFrame(Ms), null === (ss = Us.terminate) || void 0 === ss || ss.call(Us), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(ss, Qs, fs, Ts) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const ws = NT(ss, Qs, fs, !1),
              Ds = function(ss, Qs, fs, Ts, ws) {
                const Ds = [],
                  Ks = Object.getOwnPropertyNames(Qs.CanvasRenderingContext2D.prototype);
                for (const ls of Ks) try {
                  if ("function" != typeof Qs.CanvasRenderingContext2D.prototype[ls]) continue;
                  const Ks = Zs(Qs.CanvasRenderingContext2D.prototype, ls, (function(Ds) {
                    return function() {
                      for (var Ks = arguments.length, Fs = new Array(Ks), vs = 0; vs < Ks; vs++) Fs[vs] = arguments[vs];
                      return Nf(this.canvas, fs, Ts, !0) || setTimeout((() => {
                        let fs;
                        try {
                          fs = MT(Fs, Qs, this, ws)
                        } catch (ss) {
                          return
                        }
                        ss(this.canvas, {
                          type: Hs["2D"],
                          property: ls,
                          args: fs
                        })
                      }), 0), Ds.apply(this, Fs)
                    }
                  }));
                  Ds.push(Ks)
                } catch (ws) {
                  const Ks = Of(Qs.CanvasRenderingContext2D.prototype, ls, {
                    set(Qs) {
                      Nf(this.canvas, fs, Ts, !0) || ss(this.canvas, {
                        type: Hs["2D"],
                        property: ls,
                        args: [Qs],
                        setter: !0
                      })
                    }
                  });
                  Ds.push(Ks)
                }
                return () => {
                  Ds.forEach((ss => ss()))
                }
              }(this.processMutation.bind(this), ss, Qs, fs, Ts),
              Ks = function(ss, Qs, fs, Ts, ws) {
                const Ds = [];
                return void 0 !== Qs.WebGLRenderingContext && Ds.push(...cT(Qs.WebGLRenderingContext.prototype, Hs.WebGL, ss, fs, Ts, Qs, ws)), void 0 !== Qs.WebGL2RenderingContext && Ds.push(...cT(Qs.WebGL2RenderingContext.prototype, Hs.WebGL2, ss, fs, Ts, Qs, ws)), () => {
                  Ds.forEach((ss => ss()))
                }
              }(this.processMutation.bind(this), ss, Qs, fs, Ts);
            this.resetObservers = () => {
              ws(), Ds(), Ks()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const ss = Qs => {
              this.rafStamps.latestId = Qs, this.rafIdTimestamp = requestAnimationFrame(ss)
            };
            this.rafIdTimestamp = requestAnimationFrame(ss)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((ss, Qs) => {
              const fs = this.mirror.getId(Qs);
              this.flushPendingCanvasMutationFor(Qs, fs)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(ss, Qs) {
            if (this.frozen || this.locked) return;
            const fs = this.pendingCanvasMutations.get(ss);
            if (!fs || -1 === Qs) return;
            const Ts = fs.map((ss => function(ss, Qs) {
                if (null == ss) return {};
                var fs, Ts, ws = function(ss, Qs) {
                  if (null == ss) return {};
                  var fs = {};
                  for (var Ts in ss)
                    if ({}.hasOwnProperty.call(ss, Ts)) {
                      if (Qs.includes(Ts)) continue;
                      fs[Ts] = ss[Ts]
                    } return fs
                }(ss, Qs);
                if (Object.getOwnPropertySymbols) {
                  var Ds = Object.getOwnPropertySymbols(ss);
                  for (Ts = 0; Ds.length > Ts; Ts++) Qs.includes(fs = Ds[Ts]) || {}.propertyIsEnumerable.call(ss, fs) && (ws[fs] = ss[fs])
                }
                return ws
              }(ss, Ks))),
              {
                type: ws
              } = fs[0];
            this.mutationCb({
              id: Qs,
              type: ws,
              commands: Ts
            }), this.pendingCanvasMutations.delete(ss)
          }
        },
        JT = class {
          constructor(ss) {
            var Qs;
            KQ(this, "trackedLinkElements", new WeakSet), KQ(this, "pendingDeferredSheets", new Set), KQ(this, "mutationCb", void 0), KQ(this, "adoptedStyleSheetCb", void 0), KQ(this, "maskAllElementAttributes", void 0), KQ(this, "maskAttributeFn", void 0), KQ(this, "styleMirror", new Lf), this.mutationCb = ss.mutationCb, this.adoptedStyleSheetCb = ss.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (Qs = ss.maskAllElementAttributes) && void 0 !== Qs && Qs, this.maskAttributeFn = ss.maskAttributeFn
          }
          attachLinkElement(ss, Qs) {
            "_cssText" in Qs.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Qs.id,
                attributes: Qs.attributes
              }]
            }), this.trackLinkElement(ss)
          }
          beginDeferredLinkInlining(ss, Qs) {
            if (-1 === Qs || !ss.isConnected) return null;
            let fs = null,
              Ts = null;
            try {
              Ts = ss.sheet, Ts && (fs = function(ss) {
                const Qs = [];
                let fs = !1,
                  Ts = null;
                const ws = new Map;

                function Ds(ss) {
                  const ws = Qs.pop();
                  if ("group" === ws.kind) {
                    if (null === ss) {
                      for (; Qs.length > 0 && "group" === Qs[Qs.length - 1].kind;) Qs.pop();
                      return void Ds(null)
                    }
                    const fs = Qs[Qs.length - 1];
                    return fs.parts.push(ss), void(fs.index += 1)
                  }
                  if (!ws.importRule) return fs = !0, void(Ts = ss);
                  Ks(Qs[Qs.length - 1], ws.importRule, ss)
                }

                function Ks(ss, Qs, fs) {
                  try {
                    let ws;
                    try {
                      ws = fs || HQ(Qs)
                    } catch (ss) {
                      ws = Qs.cssText
                    }
                    try {
                      var Ts;
                      ws && (null === (Ts = Qs.styleSheet) || void 0 === Ts ? void 0 : Ts.href) && (ws = JQ(ws, Qs.styleSheet.href))
                    } catch (ss) {}
                    ws && ss.parts.push(ws), ss.index += 1
                  } catch (ss) {
                    Ds(null)
                  }
                }

                function ls(ss) {
                  const fs = ss.rules[ss.index];
                  if ("sheet" === ss.kind && MQ(fs)) {
                    const Ts = ws.get(fs);
                    return null === Ts ? (ss.parts.push(fs.cssText), void(ss.index += 1)) : Ts ? void Qs.push({
                      kind: "sheet",
                      sheet: Ts.sheet,
                      rules: Ts.rules,
                      sheetHref: Ts.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: fs
                    }) : void Ks(ss, fs, null)
                  }
                  if (function(ss, fs) {
                      try {
                        const Ts = function(ss) {
                          const Qs = ss;
                          if (!Qs.cssRules || 0 === Qs.cssRules.length) return null;
                          if (Qs.media && "string" == typeof Qs.media.mediaText) return `@media ${Qs.media.mediaText} {`;
                          if (yQ(ss)) {
                            if ("number" == typeof Qs.type && 1 !== Qs.type) return null;
                            const fs = Qs.style ? Qs.style.cssText : "";
                            return `${ss.selectorText} {${fs?" "+fs:""}`
                          }
                          if ("containerName" in Qs) return "string" != typeof Qs.containerQuery || Qs.containerName && !eQ.test(Qs.containerName) ? null : `@container ${Qs.containerName?`${Qs.containerName} `:""}${Qs.containerQuery} {`;
                          if ("string" == typeof Qs.conditionText) {
                            let Ts = "";
                            try {
                              var fs;
                              Ts = (null === (fs = ss.constructor) || void 0 === fs ? void 0 : fs.name) || ""
                            } catch (ss) {
                              return null
                            }
                            return "" === Ts || "Object" === Ts || "CSSSupportsRule" === Ts ? `@supports ${Qs.conditionText} {` : null
                          }
                          return "string" == typeof Qs.name ? "keyText" in Qs.cssRules[0] ? eQ.test(Qs.name) ? `@keyframes ${Qs.name} {` : null : "" === Qs.name ? "@layer {" : nQ.test(Qs.name) ? `@layer ${Qs.name} {` : null : null
                        }(ss);
                        if (null === Ts) return !1;
                        const ws = fs.sheetHref;
                        return Qs.push({
                          kind: "group",
                          rules: Array.from(ss.cssRules),
                          sheetHref: ws,
                          index: 0,
                          parts: [],
                          prelude: ws ? JQ(Ts, ws) : Ts,
                          fixColons: "sheet" === fs.kind && yQ(ss) && ss.selectorText.includes(":")
                        }), !0
                      } catch (ss) {
                        return !1
                      }
                    }(fs, ss)) return;
                  let Ts = fs.cssText;
                  "sheet" === ss.kind && yQ(fs) && fs.selectorText.includes(":") && (Ts = AQ(Ts)), ss.parts.push(ss.sheetHref ? JQ(Ts, ss.sheetHref) : Ts), ss.index += 1
                }
                return function(ss) {
                  try {
                    const fs = ss.rules || ss.cssRules;
                    if (!fs) return !1;
                    os(fs);
                    let Ts = ss.href;
                    !Ts && ss.ownerNode && (Ts = ss.ownerNode.baseURI);
                    const Ds = Array.from(fs);
                    return Qs.push({
                        kind: "sheet",
                        sheet: ss,
                        rules: Ds,
                        sheetHref: Ts,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(ss, Qs) {
                        const fs = [{
                          sheet: Qs,
                          rules: ss,
                          index: 0
                        }];
                        for (; fs.length > 0;) {
                          const Qs = fs[fs.length - 1];
                          if (Qs.index >= Qs.rules.length) {
                            fs.pop();
                            continue
                          }
                          const Ts = Qs.rules[Qs.index];
                          if (Qs.index += 1, !MQ(Ts) || ws.has(Ts)) continue;
                          let Ds = null;
                          try {
                            Ds = Ts.styleSheet
                          } catch (ss) {
                            ws.set(Ts, null);
                            continue
                          }
                          if (Ds && !fs.some((ss => ss.sheet === Ds))) try {
                            const ss = Ds.rules || Ds.cssRules;
                            if (!ss) continue;
                            os(ss);
                            let Qs = Ds.href;
                            !Qs && Ds.ownerNode && (Qs = Ds.ownerNode.baseURI);
                            const Ks = Array.from(ss);
                            ws.set(Ts, {
                              sheet: Ds,
                              rules: Ks,
                              sheetHref: Qs
                            }), fs.push({
                              sheet: Ds,
                              rules: Ks,
                              index: 0
                            })
                          } catch (ss) {}
                        }
                      }(Ds, ss), !0
                  } catch (ss) {
                    return !1
                  }
                }(ss) || (fs = !0), {
                  advance(ss) {
                    if (fs) return !0;
                    const ws = ds();
                    let Ks = ss > 0 ? ss : 1;
                    try {
                      for (; !fs && Ks > 0;) {
                        const fs = Qs[Qs.length - 1];
                        if (fs.index >= fs.rules.length) {
                          let Qs = null;
                          try {
                            if ("group" === fs.kind) {
                              const ss = fs.prelude + fs.parts.join("") + "}";
                              Qs = fs.fixColons ? AQ(ss) : ss
                            } else Qs = UQ(fs.parts.join(""))
                          } catch (ss) {}
                          Ds(Qs)
                        } else {
                          Ks -= 1;
                          try {
                            ls(fs)
                          } catch (ss) {
                            Ds(null)
                          }
                        }
                      }
                    } catch (ss) {
                      fs = !0, Ts = null
                    } finally {
                      sQ(ds() - ws)
                    }
                    return fs
                  },
                  text: () => fs ? Ts : null,
                  remainingRules() {
                    if (fs) return 0;
                    let ss = 0;
                    for (const fs of Qs) ss += fs.rules.length - fs.index;
                    return ss
                  }
                }
              }(Ts))
            } catch (ss) {}
            if (!fs || !Ts) return TQ(), null;
            const ws = fs;
            let Ds = !1;
            const Ks = {
              sheet: Ts,
              invalidate() {
                Ds = !0
              }
            };
            this.pendingDeferredSheets.add(Ks);
            let ls = !1;
            return {
              advance: fs => {
                if (ls) return !0;
                const Fs = ds(),
                  vs = Is();
                let Us = !0;
                try {
                  if (Ds) return ls = !0, TQ(), !0;
                  if (!ws.advance(fs)) return Us = !1, !1;
                  ls = !0;
                  const Ks = ws.text();
                  if (!ss.isConnected) return !0;
                  let Fs = null;
                  try {
                    Fs = ss.sheet
                  } catch (ss) {}
                  return Fs !== Ts ? (TQ(), !0) : Ks ? (this.emitCssTextMutation(ss, Qs, Ks), !0) : (TQ(), !0)
                } finally {
                  Us && this.pendingDeferredSheets.delete(Ks), ps(Hs = ds() - Fs, null != (as = vs) ? as : ts) || (Ws.totalMs += Hs, Hs > Ws.slowestSliceMs && (Ws.slowestSliceMs = Hs))
                }
                var Hs, as
              },
              remainingRules: () => ws.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(Ks)
              }
            }
          }
          onCssomSheetMutation(ss) {
            if (ss && 0 !== this.pendingDeferredSheets.size)
              for (const Qs of this.pendingDeferredSheets) Qs.sheet === ss && (this.pendingDeferredSheets.delete(Qs), Qs.invalidate())
          }
          inlineDeferredLinkElement(ss, Qs) {
            var fs;
            null === (fs = this.beginDeferredLinkInlining(ss, Qs)) || void 0 === fs || fs.advance(1 / 0)
          }
          emitCssTextMutation(ss, Qs, fs) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Qs,
                attributes: {
                  _cssText: CQ({
                    element: ss,
                    name: "_cssText",
                    value: fs,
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
          adoptStyleSheets(ss, Qs) {
            if (0 === ss.length) return;
            const fs = {
                id: Qs,
                styleIds: []
              },
              Ts = [];
            for (const ws of ss) {
              let ss;
              if (this.styleMirror.has(ws)) ss = this.styleMirror.getId(ws);
              else {
                const Qs = this.styleMirror.add(ws);
                ss = Qs;
                const fs = ds();
                try {
                  Ss((() => {
                    try {
                      const ss = ws.rules || ws.cssRules;
                      ss && os(ss)
                    } catch (ss) {}
                    Ts.push({
                      styleId: Qs,
                      rules: Array.from(ws.rules || CSSRule, ((ss, Qs) => ({
                        rule: OQ(ss, ws.href),
                        index: Qs
                      })))
                    })
                  }))
                } finally {
                  sQ(ds() - fs)
                }
              }
              fs.styleIds.push(ss)
            }
            Ts.length > 0 && (fs.styles = Ts), this.adoptedStyleSheetCb(fs)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), SQ.forEach((ss => ss.abort())), SQ.clear()
          }
          trackStylesheetInLinkElement(ss) {}
        },
        rT = class {
          constructor() {
            KQ(this, "nodeMap", new WeakMap), KQ(this, "active", !1)
          }
          inOtherBuffer(ss, Qs) {
            const fs = this.nodeMap.get(ss);
            return fs && Array.from(fs).some((ss => ss !== Qs))
          }
          add(ss, Qs) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(ss, (this.nodeMap.get(ss) || new Set).add(Qs))
          }
          destroy() {}
        },
        uT = !1;
      try {
        if (2 !== Array.from([1], (ss => 2 * ss))[0]) {
          var IT;
          const ss = document.createElement("iframe");
          document.body.appendChild(ss), Array.from = (null === (IT = ss.contentWindow) || void 0 === IT ? void 0 : IT.Array.from) || Array.from, document.body.removeChild(ss)
        }
      } catch (ss) {
        console.debug("Unable to override Array.from", ss)
      }
      var pT = new NQ,
        xT = new Set([Fs.Mutation, Fs.MediaInteraction, Fs.StyleSheetRule, Fs.CanvasMutation, Fs.Font, Fs.Log, Fs.StyleDeclaration, Fs.AdoptedStyleSheet]);

      function qT(ss) {
        const Qs = window;
        if ("function" == typeof Qs.requestIdleCallback) {
          const fs = Qs.requestIdleCallback(ss, {
            timeout: 2e3
          });
          return {
            cancel() {
              var ss;
              return null === (ss = Qs.cancelIdleCallback) || void 0 === ss ? void 0 : ss.call(Qs, fs)
            }
          }
        }
        const fs = setTimeout(ss, 250);
        return {
          cancel: () => clearTimeout(fs)
        }
      }

      function mT() {
        let ss, Qs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          fs = !1,
          ws = !1;
        const {
          emit: Ds,
          checkoutEveryNms: Ks,
          checkoutEveryNth: vs,
          blockClass: Us = "rr-block",
          blockSelector: Hs = null,
          ignoreClass: as = "rr-ignore",
          ignoreSelector: Bs = null,
          maskTextClass: Os = "rr-mask",
          maskTextSelector: As = null,
          inlineStylesheet: Ms = !0,
          inlineStylesheetBudgetRules: ys,
          maskAllInputs: es,
          maskInputOptions: ns,
          slimDOMOptions: Ns,
          maskInputFn: cs,
          maskTextFn: Gs,
          maskAllElementAttributes: Cs = !1,
          maskAttributeFn: ks,
          hooks: hs,
          packFn: Zs,
          sampling: ds = {},
          dataURLOptions: ts = {},
          canvasResolutionScale: rs,
          canvasMasking: Is,
          mousemoveWait: ps,
          recordDOM: xs = !0,
          recordCanvas: qs = !1,
          recordCrossOriginIframes: ms = !1,
          recordAfter: is = ("DOMContentLoaded" === Qs.recordAfter ? Qs.recordAfter : "load"),
          userTriggeredOnInput: Vs = !1,
          collectFonts: Es = !1,
          inlineImages: zs = !1,
          plugins: Ys,
          keepIframeSrcFn: gs = () => !1,
          ignoreCSSAttributes: bs = new Set([]),
          attributeFilter: Ws,
          errorHandler: Ps
        } = Qs;
        ! function(ss) {
          rf = ss
        }(Ps);
        const os = Ts({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, ts),
          Ss = !ms || window.parent === window;
        let sQ = !1;
        if (!Ss) try {
          window.parent.document && (sQ = !1)
        } catch (Qs) {
          sQ = !0
        }
        if (Ss && !Ds) throw new Error("emit function is required");
        if (!Ss && !sQ) return () => {};
        void 0 !== ps && void 0 === ds.mousemove && (ds.mousemove = ps), pT.reset();
        const QQ = !0 === es ? {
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
          } : void 0 !== ns ? ns : {
            password: !0
          },
          TQ = Df(void 0 !== Ns && Ns);
        let DQ;
        ! function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in ss && !ss.NodeList.prototype.forEach && (ss.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in ss && !ss.DOMTokenList.prototype.forEach && (ss.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let KQ = 0;
        const lQ = new Map;
        let FQ, vQ;
        const UQ = ss => {
          for (const Qs of Ys || []) Qs.eventProcessor && (ss = Qs.eventProcessor(ss));
          return Zs && !sQ && (ss = Zs(ss)), ss
        };
        ZT = (ss, Qs) => {
          var fs;
          const Ts = ss;
          if (Ts.timestamp = Af(), !(null === (fs = Ef[0]) || void 0 === fs ? void 0 : fs.isFrozen()) || Ts.type === ls.FullSnapshot || Ts.type === ls.IncrementalSnapshot && xT.has(Ts.data.source) || Ef.forEach((ss => ss.unfreeze())), Ss) null == Ds || Ds(UQ(Ts), Qs);
          else if (sQ) {
            const ss = {
              type: "rrweb",
              event: UQ(Ts),
              origin: window.location.origin,
              isCheckout: Qs
            };
            window.parent.postMessage(ss, "*")
          }
          if (Ts.type === ls.FullSnapshot) DQ = Ts, KQ = 0;
          else if (Ts.type === ls.IncrementalSnapshot) {
            if (Ts.data.source === Fs.Mutation && Ts.data.isAttachIframe) return;
            KQ++, (vs && KQ >= vs || Ks && Ts.timestamp - DQ.timestamp > Ks) && LT(!0)
          }
        };
        const HQ = ss => {
            if (ss.removes && ss.removes.length > 0) {
              const Qs = ss.adds.length > 0 ? new Set(ss.adds.map((ss => ss.node.id))) : null,
                fs = new Set;
              if (ss.adds.length > 0)
                for (const Ts of ss.adds) {
                  const ss = pT.Wws(Ts.node.id);
                  ss && "IFRAME" === ss.nodeName && fs.add(ss)
                }
              ss.removes.forEach((ss => {
                let {
                  id: Ts
                } = ss;
                if (Qs && Qs.has(Ts)) return;
                const ws = AQ.getIframeElementById(Ts);
                ws && fs.has(ws) ? AQ.forgetIframeId(Ts) : (null == FQ || FQ(Ts), AQ.removeIframeById(Ts))
              })), null == vQ || vQ(), AQ.cleanupDetachedIframes()
            }
            ZT({
              type: ls.IncrementalSnapshot,
              data: Ts({
                source: Fs.Mutation
              }, ss)
            })
          },
          aQ = ss => ZT({
            type: ls.IncrementalSnapshot,
            data: Ts({
              source: Fs.Scroll
            }, ss)
          }),
          BQ = ss => ZT({
            type: ls.IncrementalSnapshot,
            data: Ts({
              source: Fs.CanvasMutation
            }, ss)
          }),
          OQ = new JT({
            mutationCb: HQ,
            adoptedStyleSheetCb: ss => ZT({
              type: ls.IncrementalSnapshot,
              data: Ts({
                source: Fs.AdoptedStyleSheet
              }, ss)
            }),
            maskAllElementAttributes: Cs,
            maskAttributeFn: ks
          }),
          AQ = new wT({
            mirror: pT,
            mutationCb: HQ,
            stylesheetManager: OQ,
            recordCrossOriginIframes: ms,
            wrappedEmit: ZT
          });
        for (const Ts of Ys || []) Ts.getMirror && Ts.getMirror({
          nodeMirror: pT,
          crossOriginIframeMirror: AQ.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: AQ.crossOriginIframeStyleMirror
        });
        const MQ = new rT,
          yQ = null == Is ? void 0 : Is.configured;
        dT = new tT({
          recordCanvas: qs,
          mutationCb: BQ,
          win: window,
          blockClass: Us,
          blockSelector: Hs,
          mirror: pT,
          sampling: ds.canvas,
          dataURLOptions: os,
          resolutionScale: rs,
          canvasMasking: Is
        });
        const eQ = new DT({
          mutationCb: HQ,
          scrollCb: aQ,
          bypassOptions: {
            blockClass: Us,
            blockSelector: Hs,
            maskTextClass: Os,
            maskTextSelector: As,
            inlineStylesheet: Ms,
            maskInputOptions: QQ,
            dataURLOptions: os,
            maskTextFn: Gs,
            maskInputFn: cs,
            maskAllElementAttributes: Cs,
            maskAttributeFn: ks,
            recordCanvas: qs,
            canvasMaskingConfigured: yQ,
            inlineImages: zs,
            sampling: ds,
            slimDOMOptions: TQ,
            iframeManager: AQ,
            stylesheetManager: OQ,
            canvasManager: dT,
            keepIframeSrcFn: gs,
            processedNodeManager: MQ,
            attributeFilter: Ws
          },
          mirror: pT
        });
        LT = function() {
          let Qs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (xs) {
            Xs(ys);
            try {
              if (ZT({
                  type: ls.Meta,
                  data: {
                    href: window.location.href,
                    width: ef(),
                    height: yf()
                  }
                }, Qs), fs) return;
              null == ss || ss.cancel(), ss = void 0, OQ.reset(), eQ.init(), Ef.forEach((ss => ss.lock()));
              let Ts = null,
                ws = [];
              try {
                Ts = function(ss, Qs) {
                  const {
                    mirror: fs = new NQ,
                    blockClass: Ts = "rr-block",
                    blockSelector: ws = null,
                    maskTextClass: Ds = "rr-mask",
                    maskTextSelector: Ks = null,
                    inlineStylesheet: ls = !0,
                    inlineImages: Fs = !1,
                    recordCanvas: vs = !1,
                    canvasMaskingConfigured: Us,
                    maskAllInputs: Hs = !1,
                    maskTextFn: as,
                    maskInputFn: Bs,
                    maskAllElementAttributes: Os = !1,
                    maskAttributeFn: As,
                    slimDOM: Ms = !1,
                    dataURLOptions: ys,
                    preserveWhiteSpace: es,
                    onSerialize: ns,
                    onIframeLoad: Ns,
                    iframeLoadTimeout: cs,
                    onIframeListenerRegistered: Gs,
                    onStylesheetLoad: Cs,
                    stylesheetLoadTimeout: ks,
                    keepIframeSrcFn: hs = () => !1,
                    maxDepth: Zs,
                    inlineStylesheetBudgetRules: Ls
                  } = Qs || {}, ds = !0 === Hs ? {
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
                  } : !1 === Hs ? {
                    password: !0
                  } : Hs, ts = Df(Ms);
                  Xs(Ls);
                  try {
                    return wf(ss, {
                      doc: ss,
                      mirror: fs,
                      blockClass: Ts,
                      blockSelector: ws,
                      maskTextClass: Ds,
                      maskTextSelector: Ks,
                      skipChild: !1,
                      inlineStylesheet: ls,
                      maskInputOptions: ds,
                      maskTextFn: as,
                      maskInputFn: Bs,
                      maskAllElementAttributes: Os,
                      maskAttributeFn: As,
                      slimDOMOptions: ts,
                      dataURLOptions: ys,
                      inlineImages: Fs,
                      recordCanvas: vs,
                      canvasMaskingConfigured: Us,
                      preserveWhiteSpace: es,
                      onSerialize: ns,
                      onIframeLoad: Ns,
                      iframeLoadTimeout: cs,
                      onIframeListenerRegistered: Gs,
                      onStylesheetLoad: Cs,
                      stylesheetLoadTimeout: ks,
                      keepIframeSrcFn: hs,
                      newlyAddedElement: !1,
                      maxDepth: Zs
                    })
                  } finally {
                    Rs()
                  }
                }(document, {
                  mirror: pT,
                  blockClass: Us,
                  blockSelector: Hs,
                  maskTextClass: Os,
                  maskTextSelector: As,
                  inlineStylesheet: Ms,
                  maskAllInputs: QQ,
                  inlineStylesheetBudgetRules: ys,
                  maskTextFn: Gs,
                  maskInputFn: cs,
                  maskAllElementAttributes: Cs,
                  maskAttributeFn: ks,
                  slimDOM: TQ,
                  dataURLOptions: os,
                  recordCanvas: qs,
                  canvasMaskingConfigured: yQ,
                  inlineImages: zs,
                  onSerialize(ss) {
                    kf(ss, pT) && AQ.addIframe(ss), hf(ss, pT) && OQ.trackLinkElement(ss), Zf(ss) && eQ.addShadowRoot(Ls.shadowRoot(ss), document)
                  },
                  onIframeLoad(ss, Qs) {
                    AQ.attachIframe(ss, Qs), eQ.observeAttachShadow(ss)
                  },
                  onIframeListenerRegistered(ss, Qs) {
                    AQ.registerLoadListenerDisposer(ss, Qs)
                  },
                  onStylesheetLoad(ss, Qs) {
                    OQ.attachLinkElement(ss, Qs)
                  },
                  keepIframeSrcFn: gs
                })
              } finally {
                ws = fQ()
              }
              if (fs) return;
              if (!Ts) return console.warn("Failed to snapshot the document");
              if (ZT({
                  type: ls.FullSnapshot,
                  data: {
                    node: Ts,
                    initialOffset: Mf(window)
                  }
                }, Qs), fs) return;
              if (Ef.forEach((ss => ss.unlock())), dT.onFullSnapshot(), ws.length) {
                const Qs = function(ss, Qs, fs) {
                  let Ts = !1,
                    ws = null,
                    Ds = 0,
                    Ks = null;
                  const ls = () => null !== Ks || ss.length > Ds,
                    Fs = () => {
                      const fs = ss[Ds];
                      ss[Ds] = null, Ds += 1, fs && vf((() => {
                        Ks = Qs.beginDeferredLinkInlining(fs, pT.getId(fs))
                      }))
                    },
                    vs = () => {
                      if (!Ks) return;
                      const ss = Ks;
                      let Qs = !0;
                      vf((() => {
                        Qs = ss.advance(200)
                      })), Qs && (Ks = null)
                    },
                    Us = ss => {
                      if (ws = null, Ts) return;
                      let Qs = 0;
                      do {
                        try {
                          Ks || Fs(), vs()
                        } catch (ss) {
                          null == Ks || Ks.discard(), Ks = null, wQ(1)
                        }
                        Qs += 1
                      } while (!Ts && ls() && (ss ? !ss.didTimeout && ss.timeRemaining() > 5 : 10 > Qs));
                      Ts || (ls() ? ws = qT(Us) : fs())
                    };
                  return ws = qT(Us), {
                    cancel() {
                      Ts = !0, null == Ks || Ks.discard(), Ks = null, null == ws || ws.cancel(), ws = null
                    },
                    flush() {
                      if (Ts) return;
                      Ts = !0, null == ws || ws.cancel(), ws = null;
                      let Qs = 0,
                        Us = 0;
                      for (; ls() && 50 > Qs;) {
                        Ks || Fs();
                        const fs = Ks;
                        if (fs)
                          if (Math.floor(fs.remainingRules() / 200) + 1 > 50 - Qs) fs.discard(), Ks = null, Us += 1;
                          else {
                            try {
                              vs()
                            } catch (ss) {
                              null == Ks || Ks.discard(), Ks = null, Us += 1
                            }
                            Qs += 1
                          }
                      }
                      if (ls() || Us > 0) {
                        let Qs = Us + (null !== Ks ? 1 : 0);
                        for (let fs = Ds; ss.length > fs; fs++) null !== ss[fs] && (Qs += 1);
                        wQ(Qs), null == Ks || Ks.discard(), Ks = null
                      }
                      fs()
                    }
                  }
                }(ws, OQ, (() => {
                  ss === Qs && (ss = void 0)
                }));
                ss = Qs
              }
              ms && AQ.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && OQ.adoptStyleSheets(document.adoptedStyleSheets, pT.getId(document))
            } finally {
              Rs()
            }
          }
        };
        try {
          const Qs = [];
          Qs.push(lf("pagehide", (() => {
            try {
              null == ss || ss.flush()
            } catch (Qs) {}
            ss = void 0
          }), window));
          for (const ss of ["visibilitychange", "freeze", "resume"]) Qs.push(lf(ss, us, document));
          FQ = ss => {
            const fs = lQ.get(ss);
            fs && (fs.forEach((ss => {
              vf(ss);
              const fs = Qs.indexOf(ss); - 1 !== fs && Qs.splice(fs, 1)
            })), lQ.delete(ss))
          }, vQ = () => {
            for (const [Qs] of lQ) {
              const fs = pT.Wws(Qs);
              if (fs) try {
                fs.contentDocument && fs.contentDocument.defaultView || null == FQ || FQ(Qs)
              } catch (ss) {
                null == FQ || FQ(Qs)
              } else null == FQ || FQ(Qs)
            }
          };
          const Ds = ss => {
            var Qs;
            return Vf(sT)({
              mutationCb: HQ,
              mousemoveCb: (ss, Qs) => ZT({
                type: ls.IncrementalSnapshot,
                data: {
                  source: Qs,
                  positions: ss
                }
              }),
              mouseInteractionCb: ss => ZT({
                type: ls.IncrementalSnapshot,
                data: Ts({
                  source: Fs.MouseInteraction
                }, ss)
              }),
              scrollCb: aQ,
              viewportResizeCb: ss => ZT({
                type: ls.IncrementalSnapshot,
                data: Ts({
                  source: Fs.ViewportResize
                }, ss)
              }),
              inputCb: ss => ZT({
                type: ls.IncrementalSnapshot,
                data: Ts({
                  source: Fs.Input
                }, ss)
              }),
              mediaInteractionCb: ss => ZT({
                type: ls.IncrementalSnapshot,
                data: Ts({
                  source: Fs.MediaInteraction
                }, ss)
              }),
              styleSheetRuleCb: ss => ZT({
                type: ls.IncrementalSnapshot,
                data: Ts({
                  source: Fs.StyleSheetRule
                }, ss)
              }),
              styleDeclarationCb: ss => ZT({
                type: ls.IncrementalSnapshot,
                data: Ts({
                  source: Fs.StyleDeclaration
                }, ss)
              }),
              canvasMutationCb: BQ,
              fontCb: ss => ZT({
                type: ls.IncrementalSnapshot,
                data: Ts({
                  source: Fs.Font
                }, ss)
              }),
              selectionCb(ss) {
                ZT({
                  type: ls.IncrementalSnapshot,
                  data: Ts({
                    source: Fs.Selection
                  }, ss)
                })
              },
              customElementCb(ss) {
                ZT({
                  type: ls.IncrementalSnapshot,
                  data: Ts({
                    source: Fs.CustomElement
                  }, ss)
                })
              },
              blockClass: Us,
              ignoreClass: as,
              ignoreSelector: Bs,
              maskTextClass: Os,
              maskTextSelector: As,
              maskInputOptions: QQ,
              inlineStylesheet: Ms,
              sampling: ds,
              recordDOM: xs,
              recordCanvas: qs,
              canvasMaskingConfigured: yQ,
              inlineImages: zs,
              userTriggeredOnInput: Vs,
              collectFonts: Es,
              doc: ss,
              maskInputFn: cs,
              maskTextFn: Gs,
              maskAllElementAttributes: Cs,
              maskAttributeFn: ks,
              keepIframeSrcFn: gs,
              blockSelector: Hs,
              slimDOMOptions: TQ,
              dataURLOptions: os,
              mirror: pT,
              iframeManager: AQ,
              stylesheetManager: OQ,
              shadowDomManager: eQ,
              processedNodeManager: MQ,
              canvasManager: dT,
              ignoreCSSAttributes: bs,
              attributeFilter: Ws,
              plugins: (null == Ys || null === (Qs = Ys.filter((ss => ss.observer))) || void 0 === Qs ? void 0 : Qs.map((ss => ({
                name: ss.name,
                observer: ss.observer,
                options: ss.options,
                callback: Qs => ZT({
                  type: ls.Plugin,
                  data: {
                    plugin: ss.name,
                    payload: Qs
                  }
                })
              })))) || []
            }, hs)
          };
          AQ.addLoadListener((ss => {
            try {
              const fs = pT.getId(ss),
                Ts = Ds(ss.contentDocument);
              if ("function" == typeof Ts && (Qs.push(Ts), -1 !== fs)) {
                let ss = lQ.get(fs);
                ss || (ss = new Set, lQ.set(fs, ss)), ss.add(Ts)
              }
            } catch (Qs) {
              console.warn(Qs)
            }
          })), AQ.addPageHideListener((ss => {
            const Qs = pT.getId(ss);
            null == FQ || FQ(Qs), bf(ss)
          }));
          let Ks = -1;
          const vs = ss => ZT({
              type: ls.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: ss
              }
            }),
            ys = () => {
              var ss, Qs, fs, Ts;
              const ws = document,
                Ds = null !== (ss = null !== (Qs = null !== (fs = null !== (Ts = ws.fullscreenElement) && void 0 !== Ts ? Ts : ws.webkitFullscreenElement) && void 0 !== fs ? fs : ws.mozFullScreenElement) && void 0 !== Qs ? Qs : ws.msFullscreenElement) && void 0 !== ss ? ss : null,
                ls = Ds ? pT.getId(Ds) : -1;
              ls !== Ks && (-1 !== Ks && vs({
                id: Ks,
                enter: !1
              }), Ks = ls, -1 !== ls && vs({
                id: ls,
                enter: !0
              }))
            },
            es = () => {
              if (fs || ws) return;
              if (ws = !0, LT(), fs) return;
              const ss = Ds(document);
              fs ? "function" == typeof ss && Uf([ss]) : ("function" == typeof ss && Qs.push(ss), Qs.push(lf("fullscreenchange", ys)), Qs.push(lf("webkitfullscreenchange", ys)), Qs.push(lf("mozfullscreenchange", ys)), Qs.push(lf("MSFullscreenChange", ys)), uT = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? es() : (Qs.push(lf("DOMContentLoaded", (() => {
            ZT({
              type: ls.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === is && setTimeout(es, 0)
          }))), Qs.push(lf("load", (() => {
            ZT({
              type: ls.Load,
              data: {}
            }), "load" === is && es()
          }), window))), () => {
            fs = !0;
            try {
              null == ss || ss.flush()
            } catch (Qs) {}
            ss = void 0, Uf(Qs), MQ.destroy(), AQ.removeLoadListener(), AQ.destroy(), lQ.clear(), eQ.reset(), pT.reset(), uT = !1, rf = void 0
          }
        } catch (Qs) {
          console.warn(Qs)
        }
      }
      mT.addCustomEvent = (ss, Qs) => {
        if (!uT) throw new Error("please add custom event after start recording");
        ZT({
          type: ls.Custom,
          data: {
            tag: ss,
            payload: Qs
          }
        })
      }, mT.freezePage = () => {
        Ef.forEach((ss => ss.freeze()))
      }, mT.takeFullSnapshot = ss => {
        if (!uT) throw new Error("please take full snapshot after start recording");
        LT(ss)
      }, mT.isRecording = () => uT, mT.mirror = pT, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var iT = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${iT.source}`, "i"), new RegExp(iT.source, "gi"), "0".repeat(32), "0".repeat(16);
      var VT = Object.create(null);

      function ET(ss) {
        return ET = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
          return typeof ss
        } : function(ss) {
          return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
        }, ET(ss)
      }

      function zT(ss, Qs, fs) {
        return (Qs = function(ss) {
          var Qs = function(ss) {
            if ("object" != ET(ss) || !ss) return ss;
            var Qs = ss[Symbol.toPrimitive];
            if (void 0 !== Qs) {
              var fs = Qs.call(ss, "string");
              if ("object" != ET(fs)) return fs;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ss)
          }(ss);
          return "symbol" == ET(Qs) ? Qs : Qs + ""
        }(Qs)) in ss ? Object.defineProperty(ss, Qs, {
          value: fs,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ss[Qs] = fs, ss
      }
      VT.Node = Object.create(null), VT.ShadowRoot = Object.create(null), VT.MutationObserver = Object.create(null), VT.Element = Object.create(null);
      var YT = class {
          constructor(ss) {
            zT(this, "fileName", void 0), zT(this, "functionName", void 0), zT(this, "lineNumber", void 0), zT(this, "columnNumber", void 0), this.fileName = ss.fileName || "", this.functionName = ss.functionName || "", this.lineNumber = ss.lineNumber, this.columnNumber = ss.columnNumber
          }
          toString() {
            const ss = this.lineNumber || "",
              Qs = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${ss}:${Qs})` : `${this.fileName}:${ss}:${Qs}`
          }
        },
        gT = /(^|@)\S+:\d+/,
        bT = /^\s*at .*(\S+:\d+|\(native\))/m,
        WT = /^(eval@)?(\[native code])?$/,
        XT = {
          parse(ss) {
            return ss ? void 0 !== ss.stacktrace || void 0 !== ss["opera#sourceloc"] ? this.parseOpera(ss) : ss.stack && ss.stack.match(bT) ? this.parseV8OrIE(ss) : ss.stack ? this.parseFFOrSafari(ss) : [] : []
          },
          extractLocation(ss) {
            if (-1 === ss.indexOf(":")) return [ss];
            const Qs = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(ss.replace(/[()]/g, ""));
            if (!Qs) throw new Error(`Cannot parse given url: ${ss}`);
            return [Qs[1], Qs[2] || void 0, Qs[3] || void 0]
          },
          parseV8OrIE(ss) {
            return ss.stack.split("\n").filter((function(ss) {
              return !!ss.match(bT)
            }), this).map((function(ss) {
              ss.indexOf("(eval ") > -1 && (ss = ss.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let Qs = ss.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const fs = Qs.match(/ (\((.+):(\d+):(\d+)\)$)/);
              Qs = fs ? Qs.replace(fs[0], "") : Qs;
              const Ts = Qs.split(/\s+/).slice(1),
                ws = this.extractLocation(fs ? fs[1] : Ts.pop());
              return new YT({
                functionName: Ts.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(ws[0]) > -1 ? void 0 : ws[0],
                lineNumber: ws[1],
                columnNumber: ws[2]
              })
            }), this)
          },
          parseFFOrSafari(ss) {
            return ss.stack.split("\n").filter((function(ss) {
              return !ss.match(WT)
            }), this).map((function(ss) {
              if (ss.indexOf(" > eval") > -1 && (ss = ss.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === ss.indexOf("@") && -1 === ss.indexOf(":")) return new YT({
                functionName: ss
              });
              {
                const Qs = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  fs = ss.match(Qs),
                  Ts = fs && fs[1] ? fs[1] : void 0,
                  ws = this.extractLocation(ss.replace(Qs, ""));
                return new YT({
                  functionName: Ts,
                  fileName: ws[0],
                  lineNumber: ws[1],
                  columnNumber: ws[2]
                })
              }
            }), this)
          },
          parseOpera(ss) {
            return !ss.stacktrace || ss.message.indexOf("\n") > -1 && ss.message.split("\n").length > ss.stacktrace.split("\n").length ? this.parseOpera9(ss) : ss.stack ? this.parseOpera11(ss) : this.parseOpera10(ss)
          },
          parseOpera9(ss) {
            const Qs = /Line (\d+).*script (?:in )?(\S+)/i,
              fs = ss.message.split("\n"),
              Ts = [];
            for (let ws = 2, Ds = fs.length; Ds > ws; ws += 2) {
              const ss = Qs.exec(fs[ws]);
              ss && Ts.push(new YT({
                fileName: ss[2],
                lineNumber: parseFloat(ss[1])
              }))
            }
            return Ts
          },
          parseOpera10(ss) {
            const Qs = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              fs = ss.stacktrace.split("\n"),
              Ts = [];
            for (let ws = 0, Ds = fs.length; Ds > ws; ws += 2) {
              const ss = Qs.exec(fs[ws]);
              ss && Ts.push(new YT({
                functionName: ss[3] || void 0,
                fileName: ss[2],
                lineNumber: parseFloat(ss[1])
              }))
            }
            return Ts
          },
          parseOpera11(ss) {
            return ss.stack.split("\n").filter((function(ss) {
              return !!ss.match(gT) && !ss.match(/^Error created at/)
            }), this).map((function(ss) {
              const Qs = ss.split("@"),
                fs = this.extractLocation(Qs.pop());
              return new YT({
                functionName: (Qs.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: fs[0],
                lineNumber: fs[1],
                columnNumber: fs[2]
              })
            }), this)
          }
        };

      function RT(ss) {
        if (!ss || !ss.outerHTML) return "";
        let Qs = "";
        for (; ss.parentElement;) {
          let fs = ss.localName;
          if (!fs) break;
          fs = fs.toLowerCase();
          const Ts = ss.parentElement,
            ws = [];
          if (Ts.children && Ts.children.length > 0)
            for (let ss = 0; Ts.children.length > ss; ss++) {
              const Qs = Ts.children[ss];
              Qs.localName && Qs.localName.toLowerCase && Qs.localName.toLowerCase() === fs && ws.push(Qs)
            }
          ws.length > 1 && (fs += `:eq(${ws.indexOf(ss)})`), Qs = fs + (Qs ? ">" + Qs : ""), ss = Ts
        }
        return Qs
      }

      function PT(ss) {
        return Array.isArray(ss)
      }

      function oT(ss) {
        return "object" == typeof ss && null !== ss && !PT(ss)
      }

      function ST(ss, Qs) {
        if (0 === Qs) return !0;
        const fs = Object.keys(ss);
        for (const Ts of fs)
          if (oT(ss[Ts]) && ST(ss[Ts], Qs - 1)) return !0;
        return !1
      }

      function sw(ss, Qs) {
        const fs = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(fs, Qs);
        const Ts = [],
          ws = [];
        return JSON.stringify(ss, (function(ss, Qs) {
          if (Ts.length > 0) {
            const fs = Ts.indexOf(this);
            ~fs ? Ts.splice(fs + 1) : Ts.push(this), ~fs ? ws.splice(fs, 1 / 0, ss) : ws.push(ss), ~Ts.indexOf(Qs) && (Qs = Ts[0] === Qs ? "[Circular ~]" : "[Circular ~." + ws.slice(0, Ts.indexOf(Qs)).join(".") + "]")
          } else Ts.push(Qs);
          if (null === Qs) return Qs;
          if (void 0 === Qs) return "undefined";
          if (oT(Ds = Qs) && Object.keys(Ds).length > fs.numOfKeysLimit || "function" == typeof Ds || oT(Ds) && ST(Ds, fs.depthOfLimit)) return function(ss) {
            let Qs = ss.toString();
            return fs.stringLengthLimit && Qs.length > fs.stringLengthLimit && (Qs = `${Qs.slice(0,fs.stringLengthLimit)}...`), Qs
          }(Qs);
          var Ds;
          if ("bigint" == typeof Qs) return Qs.toString() + "n";
          if (Qs instanceof Event) {
            const ss = {};
            for (const fs in Qs) {
              const Ts = Qs[fs];
              ss[fs] = PT(Ts) ? RT(Ts.length ? Ts[0] : null) : Ts
            }
            return ss
          }
          return Qs instanceof Node ? Qs instanceof HTMLElement ? Qs ? Qs.outerHTML : "" : Qs.nodeName : Qs instanceof Error ? Qs.stack ? Qs.stack + "\nEnd of stack for Error object" : Qs.name + ": " + Qs.message : Qs
        }))
      }
      var Qw = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function fw(ss, Qs, fs) {
        const Ts = fs ? Object.assign({}, Qw, fs) : Qw,
          ws = Ts.logger;
        if (!ws) return () => {};
        let Ds;
        Ds = "string" == typeof ws ? Qs[ws] : ws;
        let Ks = 0,
          ls = !1,
          Fs = !0;
        const vs = [];
        if (Ts.level.includes("error")) {
          const fs = Qs => {
            const fs = Qs.message;
            ss({
              level: "error",
              trace: XT.parse(Qs.error).map((ss => ss.toString())),
              payload: [sw(fs, Ts.stringifyOptions)]
            })
          };
          Qs.addEventListener("error", fs), vs.push((() => {
            Qs.removeEventListener("error", fs)
          }));
          const ws = Qs => {
            let fs, ws;
            Qs.reason instanceof Error ? (fs = Qs.reason, ws = [sw(`Uncaught (in promise) ${fs.name}: ${fs.message}`, Ts.stringifyOptions)]) : (fs = new Error, ws = [sw("Uncaught (in promise)", Ts.stringifyOptions), sw(Qs.reason, Ts.stringifyOptions)]), ss({
              level: "error",
              trace: XT.parse(fs).map((ss => ss.toString())),
              payload: ws
            })
          };
          Qs.addEventListener("unhandledrejection", ws), vs.push((() => {
            Qs.removeEventListener("unhandledrejection", ws)
          }))
        }
        for (const Hs of Ts.level) vs.push(Us(Ds, Hs));
        return () => {
          Fs = !1, vs.forEach((ss => ss()))
        };

        function Us(Qs, fs) {
          return Qs[fs] ? function(ws, Ds) {
            try {
              if (!(Ds in ws)) return () => {};
              const vs = ws[Ds],
                Us = {
                  next: vs
                },
                Hs = (ws => function() {
                  for (var Ds = arguments.length, vs = new Array(Ds), Us = 0; Us < Ds; Us++) vs[Us] = arguments[Us];
                  if (ws.apply(Qs, vs), Fs && !("assert" === fs && vs[0] || ls)) {
                    ls = !0;
                    try {
                      const Qs = XT.parse(new Error).map((ss => ss.toString())).splice(1),
                        ws = ("assert" === fs ? vs.slice(1) : vs).map((ss => sw(ss, Ts.stringifyOptions)));
                      Ks++, Ts.lengthThreshold > Ks ? ss({
                        level: fs,
                        trace: Qs,
                        payload: ws
                      }) : Ks === Ts.lengthThreshold && ss({
                        level: "warn",
                        trace: [],
                        payload: [sw("The number of log records reached the threshold.")]
                      })
                    } catch (ss) {
                      ws.apply(Qs, ["rrweb logger error:", ss, ...vs])
                    } finally {
                      ls = !1
                    }
                  }
                })((function() {
                  for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
                  return Us.next.apply(this, Qs)
                }));
              return "function" == typeof Hs && (Hs.prototype = Hs.prototype || {}, Object.defineProperties(Hs, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: vs
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: Us
                }
              })), ws[Ds] = Hs, () => {
                if (ws[Ds] === Hs) return void(ws[Ds] = Us.next);
                const ss = ss => {
                  var Qs;
                  return "function" == typeof ss ? null !== (Qs = ss.__rrweb_layer__) && void 0 !== Qs ? Qs : ss.__posthog_layer__ : void 0
                };
                let Qs = ws[Ds],
                  fs = ss(Qs);
                for (; fs;) {
                  if (fs.next === Hs) return void(fs.next = Us.next);
                  Qs = fs.next, fs = ss(Qs)
                }
              }
            } catch (ss) {
              return () => {}
            }
          }(Qs, fs) : () => {}
        }
      }
      const Tw = "u" > typeof window ? window : void 0,
        ww = "u" > typeof globalThis ? globalThis : Tw,
        Dw = null == ww ? void 0 : ww.document,
        Kw = null == ww ? void 0 : ww.location;
      null != ww && ww.XMLHttpRequest && new ww.XMLHttpRequest;
      const lw = "undefined" != typeof globalThis ? globalThis : Tw;
      lw && "undefined" == typeof self && (lw.self = lw), lw && "undefined" == typeof File && (lw.File = function() {});
      const Fw = null != Tw ? Tw : {},
        vw = Object.prototype,
        Uw = vw.hasOwnProperty,
        Hw = vw.toString,
        aw = Array.isArray || function(ss) {
          return "[object Array]" === Hw.call(ss)
        },
        Bw = ss => "function" == typeof ss,
        Ow = ss => ss === Object(ss) && !aw(ss),
        Aw = ss => void 0 === ss,
        Mw = ss => "[object String]" == Hw.call(ss),
        yw = ss => null === ss,
        ew = ss => Aw(ss) || yw(ss),
        nw = ss => "[object Number]" == Hw.call(ss) && ss == ss,
        Nw = ss => "[object Boolean]" === Hw.call(ss),
        Gw = ss => ss instanceof FormData;

      function jw(ss, Qs, fs, Ts, ws) {
        return Qs > fs && (Ts.warn("min cannot be greater than max."), Qs = fs), nw(ss) ? ss > fs ? (Ts.warn(" cannot be  greater than max: " + fs + ". Using max value instead."), fs) : Qs > ss ? (Ts.warn(" cannot be less than min: " + Qs + ". Using min value instead."), Qs) : ss : (Ts.warn(" must be a number. using max or fallback. max: " + fs + ", fallback: " + ws), jw(null != ws ? ws : fs, Qs, fs, Ts))
      }
      var Cw = class {
        constructor(ss) {
          this.C = {}, this.I = ss.I, this.R = jw(ss.bucketSize, 0, 100, ss.A), this.$ = jw(ss.refillRate, 0, this.R, ss.A), this.O = jw(ss.refillInterval, 0, 864e5, ss.A)
        }
        F(ss, Qs) {
          const fs = Math.floor((Qs - ss.lastAccess) / this.O);
          fs > 0 && (ss.tokens = Math.min(ss.tokens + fs * this.$, this.R), ss.lastAccess = ss.lastAccess + fs * this.O)
        }
        consumeRateLimit(ss) {
          var Qs;
          const fs = Date.now(),
            Ts = String(ss);
          let ws = this.C[Ts];
          return ws ? this.F(ws, fs) : (ws = {
            tokens: this.R,
            lastAccess: fs
          }, this.C[Ts] = ws), 0 === ws.tokens || (ws.tokens--, 0 === ws.tokens && (null === (Qs = this.I) || void 0 === Qs || Qs.call(this, ss)), 0 === ws.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function kw(ss) {
        return ss ? ss.split("#")[0] : ss
      }
      const hw = "NativeGzipValidationError";
      let Zw;
      const Lw = ss => {
          throw function(ss, Qs) {
            const fs = new Error(Qs);
            try {
              Object.defineProperty(fs, "name", {
                value: ss,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (ss) {}
            return fs
          }(hw, `Native gzip produced invalid output: ${ss}`)
        },
        dw = (tw = Ds((function*(ss, Qs) {
          18 > ss.size && Lw("too-short");
          const fs = new Uint8Array(yield ss.slice(0, 10).arrayBuffer());
          var Ts;
          (2 > (Ts = fs).length || 31 !== Ts[0] || 139 !== Ts[1] || 8 !== fs[2]) && Lw("invalid-header");
          const ws = new DataView(yield ss.slice(ss.size - 8).arrayBuffer());
          ws.getUint32(0, !0) !== (ss => {
            const Qs = (() => {
              if (Zw) return Zw;
              Zw = [];
              for (let ss = 0; 256 > ss; ss++) {
                let Qs = ss;
                for (let ss = 0; 8 > ss; ss++) Qs = 1 & Qs ? 3988292384 ^ Qs >>> 1 : Qs >>> 1;
                Zw[ss] = Qs >>> 0
              }
              return Zw
            })();
            let fs = 4294967295;
            for (let Ts = 0; ss.length > Ts; Ts++) fs = Qs[255 & (fs ^ ss[Ts])] ^ fs >>> 8;
            return (4294967295 ^ fs) >>> 0
          })(Qs) && Lw("invalid-crc");
          const Ds = Qs.length >>> 0;
          ws.getUint32(4, !0) !== Ds && Lw("invalid-size")
        })), function(ss, Qs) {
          return tw.apply(this, arguments)
        });
      var tw;

      function Jw() {
        return Jw = Ds((function*(ss) {
          let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            fs = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const Qs = (new TextEncoder).encode(ss),
              fs = new globalThis.CompressionStream("gzip"),
              ws = fs.writable.getWriter(),
              Ks = ws.write(Qs).then((() => ws.close())).catch((Ts = Ds((function*(ss) {
                try {
                  yield ws.abort(ss)
                } catch (ss) {}
                throw ss
              })), function(ss) {
                return Ts.apply(this, arguments)
              })),
              ls = new Response(fs.readable).blob(),
              [Fs] = yield Promise.all([ls, Ks]);
            return yield dw(Fs, Qs), Fs
          } catch (ss) {
            if (null == fs ? void 0 : fs.rethrow) throw ss;
            return Qs && console.error("Failed to gzip compress data", ss), null
          }
          var Ts
        })), Jw.apply(this, arguments)
      }
      const rw = "0.9.4",
        uw = {
          DEBUG: !1,
          LIB_VERSION: rw,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: rw
        },
        Iw = function(ss) {
          let {
            debugEnabled: Qs
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const fs = {
            N(fs) {
              let Ts;
              try {
                Ts = typeof window > "u" ? void 0 : window
              } catch (ss) {
                return
              }
              for (var ws = arguments.length, Ds = new Array(ws > 1 ? ws - 1 : 0), Ks = 1; Ks < ws; Ks++) Ds[Ks - 1] = arguments[Ks];
              Ts && (uw.DEBUG || Ts.POSTHOG_DEBUG || Qs) && !Aw(Ts.console) && Ts.console && ("__rrweb_original__" in Ts.console[fs] ? Ts.console[fs].__rrweb_original__ : Ts.console[fs])(ss, ...Ds)
            },
            debug() {
              for (var ss = arguments.length, Qs = new Array(ss), Ts = 0; Ts < ss; Ts++) Qs[Ts] = arguments[Ts];
              fs.N("debug", ...Qs)
            },
            info() {
              for (var ss = arguments.length, Qs = new Array(ss), Ts = 0; Ts < ss; Ts++) Qs[Ts] = arguments[Ts];
              fs.N("log", ...Qs)
            },
            warn() {
              for (var ss = arguments.length, Qs = new Array(ss), Ts = 0; Ts < ss; Ts++) Qs[Ts] = arguments[Ts];
              fs.N("warn", ...Qs)
            },
            error() {
              for (var ss = arguments.length, Qs = new Array(ss), Ts = 0; Ts < ss; Ts++) Qs[Ts] = arguments[Ts];
              fs.N("error", ...Qs)
            },
            critical() {
              for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
              console.error(ss, ...fs)
            },
            uninitializedWarning(ss) {
              fs.error(`You must initialize PostHog before calling ${ss}`)
            },
            createLogger: (Qs, fs) => Iw(`${ss} ${Qs}`, fs)
          };
          return fs
        },
        pw = Iw("[PostHog.js]"),
        xw = pw.createLogger;

      function qw(ss, Qs) {
        if (!ew(ss))
          if (aw(ss)) ss.forEach(Qs);
          else if (Gw(ss)) ss.forEach(((ss, fs) => Qs(ss, fs)));
        else
          for (const fs in ss) Uw.call(ss, fs) && Qs(ss[fs], fs)
      }

      function mw(ss, Qs, fs, Ts) {
        const {
          capture: ws = !1,
          passive: Ds = !0
        } = null != Ts ? Ts : {};
        null == ss || ss.addEventListener(Qs, fs, {
          capture: ws,
          passive: Ds
        })
      }
      const iw = ["localhost", "127.0.0.1"],
        Vw = ss => {
          const Qs = null == Dw ? void 0 : Dw.createElement("a");
          return Aw(Qs) ? null : (Qs.href = ss, Qs)
        },
        Ew = () => {},
        zw = ss => {
          var Qs;
          if (Bw(ss)) return null !== (Qs = ss.__posthog_layer__) && void 0 !== Qs ? Qs : ss.__rrweb_layer__
        };

      function Yw(ss, Qs, fs) {
        try {
          if (!(Qs in ss)) return Ew;
          const Ts = {
              next: ss[Qs]
            },
            ws = fs((function() {
              for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
              return Ts.next.apply(this, Qs)
            }));
          return Bw(ws) && (ws.prototype = ws.prototype || {}, Object.defineProperties(ws, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: Ts
            }
          })), ss[Qs] = ws, () => {
            if (ss[Qs] === ws) return void(ss[Qs] = Ts.next);
            let fs = ss[Qs],
              Ds = zw(fs);
            for (; Ds;) {
              if (Ds.next === ws) return void(Ds.next = Ts.next);
              fs = Ds.next, Ds = zw(fs)
            }
          }
        } catch (ss) {
          return Ew
        }
      }

      function gw(ss, Qs) {
        var fs;
        const Ts = function(ss) {
            try {
              return "string" == typeof ss ? new URL(ss).hostname : "url" in ss ? new URL(ss.url).hostname : ss.hostname
            } catch (ss) {
              return null
            }
          }(ss),
          ws = {
            hostname: Ts,
            isHostDenied: !1
          };
        if (!(null === (fs = Qs.payloadHostDenyList) || void 0 === fs ? void 0 : fs.length) || !(null == Ts ? void 0 : Ts.trim().length)) return ws;
        for (const Ds of Qs.payloadHostDenyList)
          if (Ts.endsWith(Ds)) return {
            hostname: Ts,
            isHostDenied: !0
          };
        return ws
      }

      function bw(ss) {
        var Qs;
        const fs = null == Tw || null === (Qs = Tw.location) || void 0 === Qs ? void 0 : Qs.href;
        return Aw(fs) ? void 0 : function(ss, Qs) {
          var fs;
          const Ts = null == ss || null === (fs = ss.config) || void 0 === fs ? void 0 : fs.get_current_url;
          if (!Bw(Ts)) return Qs;
          try {
            const ss = Ts(Qs);
            return Mw(ss) && ss ? ss : Qs
          } catch (ss) {
            return pw.error("Error in get_current_url, falling back to window.location.href", ss), Qs
          }
        }(ss, fs)
      }
      const Ww = "$stored_person_properties",
        Xw = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        Rw = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        Pw = [16, 15, 14, 13],
        ow = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        Sw = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        sD = /[0-9A-Za-z_]/;

      function QD(ss) {
        let Qs = 0,
          fs = !1;
        for (let Ts = ss.length - 1; Ts >= 0; Ts--) {
          let ws = ss.charCodeAt(Ts) - 48;
          fs && (ws *= 2, ws > 9 && (ws -= 9)), Qs += ws, fs = !fs
        }
        return Qs % 10 == 0
      }
      const fD = 1e6;

      function TD(ss) {
        var Qs;
        return Math.min(fD, null !== (Qs = ss.payloadSizeLimitBytes) && void 0 !== Qs ? Qs : fD)
      }
      const wD = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: ss => ss,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: fD,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        DD = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        KD = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        lD = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        FD = ss => {
          ew(ss) || qw(Object.keys(ss), (Qs => {
            (ss => {
              const Qs = ss.toLowerCase();
              return DD.includes(Qs) || lD.some((ss => Qs.includes(ss)))
            })(Qs) && (ss[Qs] = "redacted")
          }))
        },
        vD = ["/s/", "/e/", "/i/"];

      function UD(ss, Qs, fs, Ts) {
        if (ew(ss)) return ss;
        let ws = (null == Qs ? void 0 : Qs["content-length"]) || function(ss) {
          return new Blob([ss]).size
        }(ss);
        return Mw(ws) && (ws = parseInt(ws)), ws > fs ? `[SessionRecording] ${Ts} body too large to record (${ws} bytes)` : ss
      }

      function HD(ss, Qs) {
        if (ew(ss)) return ss;
        let fs = ss;
        return function(ss) {
          let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (ew(ss)) return !1;
          if (Mw(ss)) {
            if (ss = ss.trim(), Qs ? Xw.test((ss || "").replace(/[- ]/g, "")) : function(ss) {
                let Qs;
                for (Rw.lastIndex = 0; Qs = Rw.exec(ss);) {
                  const ss = Qs[2];
                  if (!ss) continue;
                  const fs = ss.replace(/[- ]/g, "");
                  for (let Qs = 0; fs.length > Qs; Qs++)
                    for (const ss of Pw) {
                      const Ts = Qs + ss;
                      if (fs.length >= Ts) {
                        const ss = fs.slice(Qs, Ts);
                        if (Xw.test(ss) && QD(ss)) return !0
                      }
                    }
                }
                return !1
              }(ss)) return !1;
            if (Qs ? ow.test(ss) : function(ss) {
                let Qs;
                for (Sw.lastIndex = 0; Qs = Sw.exec(ss);) {
                  const ss = Qs[1],
                    fs = Qs[3];
                  if (!(ss && fs && sD.test(ss) && sD.test(fs))) return !0
                }
                return !1
              }(ss)) return !1
          }
          return !0
        }(fs, !1) || (fs = "[SessionRecording] " + Qs + " body redacted"), qw(KD, (ss => {
          (null == fs ? void 0 : fs.length) && -1 !== (null == fs ? void 0 : fs.indexOf(ss)) && (fs = "[SessionRecording] " + Qs + " body redacted as might contain: " + ss)
        })), fs
      }
      const aD = new WeakSet,
        BD = xw("[Recorder]"),
        OD = ss => "navigation" === ss.entryType,
        AD = ss => "resource" === ss.entryType,
        MD = () => {};

      function yD(ss, Qs) {
        var fs;
        return OD(Qs) && "complete" === (null === (fs = ss.document) || void 0 === fs ? void 0 : fs.readyState) && Qs.loadEventEnd > 0
      }

      function eD(ss, Qs) {
        return Qs.recordInitialRequests ? ss.performance.getEntries().filter((fs => yD(ss, fs) || AD(fs) && Qs.initiatorTypes.includes(fs.initiatorType))) : Qs.performanceEntryTypeToObserve.includes("navigation") ? function(ss) {
          var Qs;
          return "complete" !== (null === (Qs = ss.document) || void 0 === Qs ? void 0 : Qs.readyState) ? [] : ss.performance.getEntriesByType("navigation").filter((Qs => yD(ss, Qs)))
        }(ss) : []
      }

      function nD(ss, Qs) {
        return !!Qs && (Nw(Qs) || Qs[ss])
      }

      function ND(ss) {
        if ("undefined" == typeof Request) return !1;
        if (ss instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(ss)
        } catch (ss) {
          return !1
        }
      }
      const cD = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function GD(ss) {
        let {
          type: Qs,
          recordBody: fs,
          headers: Ts,
          url: ws
        } = ss;

        function Ds(ss) {
          const Qs = Object.keys(Ts).find((ss => "content-type" === ss.toLowerCase())),
            fs = Qs && Ts[Qs];
          return ss.some((ss => null == fs ? void 0 : fs.toLowerCase().includes(ss)))
        }
        if (!fs) return !1;
        if (function ss(Qs) {
            try {
              return "string" == typeof Qs ? Qs.startsWith("blob:") : Qs instanceof URL ? "blob:" === Qs.protocol : !!ND(Qs) && ss(Qs.url)
            } catch (ss) {
              return !1
            }
          }(ws)) return !1;
        if (Ds(cD)) return !1;
        if (Nw(fs)) return !0;
        if (aw(fs)) return Ds(fs);
        const Ks = fs[Qs];
        return Nw(Ks) ? Ks : Ds(Ks)
      }

      function jD(ss, Qs, fs, Ts, ws) {
        return CD.apply(this, arguments)
      }

      function CD() {
        return CD = Ds((function*(ss, Qs, fs, Ts, ws) {
          let Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (Ds > 10) return BD.warn("Failed to get performance entry for request", {
            url: fs,
            initiatorType: Qs
          }), null;
          const Ks = function(ss, Qs) {
            for (let fs = ss.length - 1; fs >= 0; fs -= 1)
              if (Qs(ss[fs])) return ss[fs]
          }(ss.performance.getEntriesByName(fs), (ss => AD(ss) && ss.initiatorType === Qs && (Aw(Ts) || ss.startTime >= Ts) && (Aw(ws) || ws >= ss.startTime)));
          return Ks || (yield new Promise((ss => setTimeout(ss, 50 * Ds))), jD(ss, Qs, fs, Ts, ws, Ds + 1))
        })), CD.apply(this, arguments)
      }

      function kD(ss) {
        let {
          body: Qs,
          options: fs,
          url: Ts
        } = ss;
        if (ew(Qs)) return null;
        const {
          hostname: ws,
          isHostDenied: Ds
        } = gw(Ts, fs);
        if (Ds) return ws + " is in deny list";
        if (Mw(Qs)) return Qs;
        if ((ss => "u" > typeof Document && ss instanceof Document)(Qs)) return Qs.textContent;
        if (Gw(Qs)) return function(ss) {
          let Qs, fs, Ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const ws = [];
          return qw(ss, (function(ss, Ts) {
            Aw(ss) || Aw(Ts) || "undefined" === Ts || (Qs = encodeURIComponent((ss => ss instanceof File)(ss) ? ss.name : ss.toString()), fs = encodeURIComponent(Ts), ws[ws.length] = fs + "=" + Qs)
          })), ws.join(Ts)
        }(Qs);
        if (Ow(Qs)) try {
          return JSON.stringify(Qs)
        } catch (Qs) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(Qs)
      }

      function hD(ss, Qs) {
        let {
          entry: fs,
          method: ws,
          status: Ds,
          networkRequest: Ks,
          isInitial: ls,
          start: Fs,
          end: vs,
          url: Us,
          initiatorType: Hs
        } = Qs;
        Fs = fs ? fs.startTime : Fs, vs = fs ? fs.responseEnd : vs;
        const as = Math.floor(Date.now() - ss.performance.now()),
          Bs = Math.floor(as + (Fs || 0)),
          Os = [Ts(Ts({}, fs ? JSON.parse(JSON.stringify(fs.toJSON())) : {
            name: Us
          }), {}, {
            startTime: Aw(Fs) ? void 0 : Math.round(Fs),
            endTime: Aw(vs) ? void 0 : Math.round(vs),
            timeOrigin: as,
            timestamp: Bs,
            method: ws,
            initiatorType: Hs || (fs ? fs.initiatorType : void 0),
            status: Ds,
            requestHeaders: Ks.requestHeaders,
            requestBody: Ks.requestBody,
            responseHeaders: Ks.responseHeaders,
            responseBody: Ks.responseBody,
            isInitial: ls
          })];
        if ((ss => !yw(ss) && ("navigation" === ss.entryType || "resource" === ss.entryType))(fs))
          for (const Ts of fs.serverTiming || []) Os.push({
            timeOrigin: as,
            timestamp: Bs,
            startTime: Math.round(fs.startTime),
            name: Ts.name,
            duration: Ts.duration,
            entryType: "serverTiming"
          });
        return Os
      }
      const ZD = ["video/", "audio/"];

      function LD(ss) {
        return Ow(ss) && Bw(ss.getReader) && Bw(ss.tee)
      }
      const dD = "[SessionReplay] Timeout while trying to read body",
        tD = "[SessionReplay] Failed to read body";

      function JD(ss) {
        return `${tD}: ${ss}`
      }

      function rD(ss) {
        return `[SessionReplay] Body too large to record (> ${ss} bytes)`
      }

      function uD(ss, Qs) {
        if (!Qs.streamNetworkBody) return function(ss) {
          return new Promise((Qs => {
            const fs = setTimeout((() => Qs(dD)), 500);
            try {
              ss.clone().text().then((ss => Qs(ss)), (ss => Qs(JD(ss)))).finally((() => clearTimeout(fs)))
            } catch (ss) {
              clearTimeout(fs), Qs(tD)
            }
          }))
        }(ss);
        const fs = TD(Qs);
        return function(ss, Qs) {
          try {
            var fs, Ts;
            const ws = null === (fs = ss.headers) || void 0 === fs || null === (Ts = fs.get) || void 0 === Ts ? void 0 : Ts.call(fs, "content-length");
            if (!ws) return !1;
            const Ds = parseInt(ws, 10);
            return Number.isFinite(Ds) && Ds > Qs
          } catch (ss) {
            return !1
          }
        }(ss, fs) ? Promise.resolve(rD(fs)) : function(ss, Qs) {
          return new Promise((fs => {
            let Ts, ws = !1;

            function Ds() {
              try {
                null == Ts || Ts.cancel().catch((() => {}))
              } catch (ss) {}
            }

            function Ks(ss) {
              ws || (ws = !0, clearTimeout(ls), Ds(), fs(ss))
            }
            const ls = setTimeout((() => Ks(dD)), 500);
            let Fs;
            try {
              Fs = ss.clone()
            } catch (ss) {
              return void Ks(tD)
            }
            const vs = Fs.body;
            if (!LD(vs) || "undefined" == typeof TextDecoder) {
              try {
                Fs.text().then((ss => Ks(ss)), (ss => Ks(JD(ss))))
              } catch (ss) {
                Ks(tD)
              }
              return
            }
            try {
              Ts = vs.getReader()
            } catch (ss) {
              return void Ks(tD)
            }
            const Us = [];
            let Hs = 0;
            ! function ss() {
              Ts.read().then((fs => {
                let {
                  done: Ts,
                  value: ls
                } = fs;
                if (ws) Ds();
                else if (Ts) Ks((new TextDecoder).decode(function(ss, Qs) {
                  const fs = new Uint8Array(Qs);
                  let Ts = 0;
                  for (const ws of ss) fs.set(ws, Ts), Ts += ws.byteLength;
                  return fs
                }(Us, Hs)));
                else {
                  if (ls) {
                    if (Hs + ls.byteLength > Qs) return void Ks(rD(Qs));
                    Hs += ls.byteLength, Us.push(ls)
                  }
                  ss()
                }
              }), (ss => Ks(JD(ss))))
            }()
          }))
        }(ss, fs)
      }

      function ID(ss) {
        return pD.apply(this, arguments)
      }

      function pD() {
        return (pD = Ds((function*(ss) {
          let {
            r: Qs,
            options: fs,
            url: Ts
          } = ss;
          const {
            hostname: ws,
            isHostDenied: Ds
          } = gw(Ts, fs);
          return Ds ? Promise.resolve(ws + " is in deny list") : uD(Qs, fs)
        }))).apply(this, arguments)
      }

      function xD(ss) {
        return qD.apply(this, arguments)
      }

      function qD() {
        return (qD = Ds((function*(ss) {
          let {
            r: Qs,
            options: fs,
            url: Ts
          } = ss;
          const ws = function(ss) {
            let {
              r: Qs,
              options: fs,
              url: Ts
            } = ss;
            var ws;
            if ("chunked" === Qs.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const Ds = null === (ws = Qs.headers.get("Content-Type")) || void 0 === ws ? void 0 : ws.toLowerCase(),
              Ks = ZD.some((ss => null == Ds ? void 0 : Ds.startsWith(ss)));
            if (Ds && Ks) return `Content-Type ${Ds} is not supported`;
            const {
              hostname: ls,
              isHostDenied: Fs
            } = gw(Ts, fs);
            return Fs ? ls + " is in deny list" : null
          }({
            r: Qs,
            options: fs,
            url: Ts
          });
          return yw(ws) ? uD(Qs, fs) : Promise.resolve(ws)
        }))).apply(this, arguments)
      }
      let mD = null;

      function iD(ss, Qs, fs) {
        if (!("performance" in Qs)) return () => {};
        if (mD) return BD.warn("Network observer already initialised, doing nothing"), () => {};
        const ws = fs ? Object.assign({}, wD, fs) : wD;
        let Ks = !0,
          ls = !1;
        const Fs = Qs => {
            if (!Ks) return;
            const fs = [];
            let Ds = !1;
            Qs.requests.forEach((ss => {
              const Qs = "serverTiming" === ss.entryType;
              if (Qs && Ds) return;
              let Ts;
              try {
                Ts = ws.maskRequestFn(ss)
              } catch (ss) {
                return ls || (ls = !0, BD.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(Qs || (Ds = !0))
              }
              Qs || (Ds = !Ts || (ss => !!ss && aD.has(ss))(Ts)), Ts && fs.push(Ts)
            })), fs.length > 0 && ss(Ts(Ts({}, Qs), {}, {
              requests: fs
            }))
          },
          vs = function(ss, Qs, fs) {
            try {
              ss({
                requests: eD(Qs, fs).flatMap((ss => hD(Qs, {
                  entry: ss,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (ss) {
              BD.error("Failed to capture initial performance entries for network capture", ss)
            }
            const Ts = Qs.PerformanceObserver,
              ws = null == Ts ? void 0 : Ts.supportedEntryTypes;
            if (!Ts || !aw(ws)) return;
            const Ds = ws.filter((ss => fs.performanceEntryTypeToObserve.includes(ss)));
            if (!Ds.length) return;
            const Ks = new Ts((Ts => {
              ss({
                requests: Ts.getEntries().filter((ss => OD(ss) || AD(ss) && fs.initiatorTypes.includes(ss.initiatorType) && (ss => !fs.recordBody && !fs.recordHeaders || "xmlhttprequest" !== ss.initiatorType && "fetch" !== ss.initiatorType)(ss))).flatMap((ss => hD(Qs, {
                  entry: ss,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return Ks.observe({
              entryTypes: Ds
            }), () => {
              Ks.disconnect()
            }
          }(Fs, Qs, ws),
          Us = ws.recordHeaders || ws.recordBody;
        if (!vs && !Us) return Ks = !1, MD;
        let Hs = () => {},
          as = () => {};
        return Us && (Hs = function(ss, Qs, fs) {
          if (!fs.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const Ts = nD("request", fs.recordHeaders),
            ws = nD("response", fs.recordHeaders),
            Ds = Yw(Qs.XMLHttpRequest.prototype, "open", (Ds => function(Ks, ls) {
              let Fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                vs = arguments.length > 3 ? arguments[3] : void 0,
                Us = arguments.length > 4 ? arguments[4] : void 0;
              const Hs = this;
              try {
                const Ds = new Request(ls),
                  Fs = {};
                let vs, Us;
                const as = {},
                  Bs = Hs.setRequestHeader.bind(Hs);
                Hs.setRequestHeader = (ss, Qs) => (as[ss] = Qs, Bs(ss, Qs)), Ts && (Fs.requestHeaders = as);
                const Os = Hs.send.bind(Hs);
                Hs.send = ss => (GD({
                  type: "request",
                  headers: as,
                  url: ls,
                  recordBody: fs.recordBody
                }) && (Fs.requestBody = kD({
                  body: ss,
                  options: fs,
                  url: ls
                })), vs = Qs.performance.now(), Os(ss));
                const As = () => {
                    Hs.removeEventListener("readystatechange", Ms), Hs.removeEventListener("error", As), Hs.removeEventListener("abort", As), Hs.removeEventListener("timeout", As)
                  },
                  Ms = () => {
                    if (Hs.readyState !== Hs.DONE) return;
                    As(), Us = Qs.performance.now();
                    const Ts = {};
                    Hs.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((ss => {
                      const Qs = ss.split(": "),
                        fs = Qs.shift(),
                        ws = Qs.join(": ");
                      fs && (Ts[fs] = ws)
                    })), ws && (Fs.responseHeaders = Ts), GD({
                      type: "response",
                      headers: Ts,
                      url: ls,
                      recordBody: fs.recordBody
                    }) && (Fs.responseBody = kD({
                      body: Hs.response,
                      options: fs,
                      url: ls
                    })), jD(Qs, "xmlhttprequest", Ds.url, vs, Us).then((fs => {
                      ss({
                        requests: hD(Qs, {
                          entry: fs,
                          method: Ks,
                          status: null == Hs ? void 0 : Hs.status,
                          networkRequest: Fs,
                          start: vs,
                          end: Us,
                          url: ls.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                Hs.addEventListener("readystatechange", Ms), Hs.addEventListener("error", As), Hs.addEventListener("abort", As), Hs.addEventListener("timeout", As)
              } catch (ss) {
                BD.error("Failed to instrument XHR for network capture", ss)
              }
              Ds.call(Hs, Ks, ls.toString(), Fs, vs, Us)
            }));
          return () => {
            Ds()
          }
        }(Fs, Qs, ws), as = !0 === ws.captureFetchSynchronously ? function(ss, Qs, fs) {
          if (!fs.initiatorTypes.includes("fetch")) return () => {};
          const Ts = nD("request", fs.recordHeaders),
            ws = nD("response", fs.recordHeaders),
            Ks = Yw(Qs, "fetch", (Ks => function(ls, Fs) {
              let vs;
              try {
                vs = new Request(ls, Fs)
              } catch (ss) {
                BD.error("Failed to instrument fetch for network capture", ss);
                try {
                  return Promise.resolve(Ks(ls, Fs))
                } catch (ss) {
                  return new Promise(((fs, Ts) => Ts(ss)))
                }
              }
              const Us = {};
              let Hs, as;
              const Bs = Ds((function*() {
                  try {
                    const ss = {};
                    vs.headers.forEach(((Qs, fs) => {
                      ss[fs] = Qs
                    })), Ts && (Us.requestHeaders = ss), !LD(null == Fs ? void 0 : Fs.body) && GD({
                      type: "request",
                      headers: ss,
                      url: ls,
                      recordBody: fs.recordBody
                    }) && (Us.requestBody = yield ID({
                      r: vs,
                      options: fs,
                      url: ls
                    }))
                  } catch (ss) {
                    BD.error("Failed to record fetch request for network capture", ss)
                  }
                }))(),
                Os = (As = Ds((function*(ss) {
                  try {
                    const Qs = {};
                    ss.headers.forEach(((ss, fs) => {
                      Qs[fs] = ss
                    })), ws && (Us.responseHeaders = Qs), GD({
                      type: "response",
                      headers: Qs,
                      url: ls,
                      recordBody: fs.recordBody
                    }) && (Us.responseBody = yield xD({
                      r: ss,
                      options: fs,
                      url: ls
                    }))
                  } catch (ss) {
                    BD.error("Failed to record fetch response for network capture", ss)
                  }
                })), function(ss) {
                  return As.apply(this, arguments)
                });
              var As;
              try {
                Hs = Qs.performance.now()
              } catch (ss) {}
              let Ms;
              try {
                Ms = ND(ls) ? Ks(vs) : Ks(ls, Fs)
              } catch (ss) {
                Ms = new Promise(((fs, Ts) => Ts(ss)))
              }
              const ys = Promise.resolve(Ms).then((ss => {
                try {
                  as = Qs.performance.now()
                } catch (ss) {}
                return {
                  status: "fulfilled",
                  response: ss
                }
              }), (ss => ({
                status: "rejected",
                error: ss
              })));
              return Ds((function*() {
                let fs;
                try {
                  yield Bs;
                  const ss = yield ys;
                  if ("rejected" === ss.status) throw ss.error;
                  return fs = ss.response, yield Os(fs), fs
                } finally {
                  (Ts = fs, jD(Qs, "fetch", vs.url, Hs, as).then((fs => {
                    ss({
                      requests: hD(Qs, {
                        entry: fs,
                        method: vs.method,
                        status: null == Ts ? void 0 : Ts.status,
                        networkRequest: Us,
                        start: Hs,
                        end: as,
                        url: vs.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var Ts
              }))()
            }));
          return () => {
            Ks()
          }
        }(Fs, Qs, ws) : function(ss, Qs, fs) {
          if (!fs.initiatorTypes.includes("fetch")) return () => {};
          const Ts = nD("request", fs.recordHeaders),
            ws = nD("response", fs.recordHeaders),
            Ks = Yw(Qs, "fetch", (Ks => function() {
              var ls = Ds((function*(Ds, ls) {
                let Fs, vs;
                try {
                  Fs = new Request(Ds, ls)
                } catch (ss) {
                  return BD.error("Failed to instrument fetch for network capture", ss), Ks(Ds, ls)
                }
                const Us = {};
                let Hs, as;
                try {
                  try {
                    const ss = {};
                    Fs.headers.forEach(((Qs, fs) => {
                      ss[fs] = Qs
                    })), Ts && (Us.requestHeaders = ss), !LD(null == ls ? void 0 : ls.body) && GD({
                      type: "request",
                      headers: ss,
                      url: Ds,
                      recordBody: fs.recordBody
                    }) && (Us.requestBody = yield ID({
                      r: Fs,
                      options: fs,
                      url: Ds
                    }))
                  } catch (ss) {
                    BD.error("Failed to record fetch request for network capture", ss)
                  }
                  Hs = Qs.performance.now(), vs = ND(Ds) ? yield Ks(Fs): yield Ks(Ds, ls), as = Qs.performance.now();
                  try {
                    const ss = {};
                    vs.headers.forEach(((Qs, fs) => {
                      ss[fs] = Qs
                    })), ws && (Us.responseHeaders = ss), GD({
                      type: "response",
                      headers: ss,
                      url: Ds,
                      recordBody: fs.recordBody
                    }) && (Us.responseBody = yield xD({
                      r: vs,
                      options: fs,
                      url: Ds
                    }))
                  } catch (ss) {
                    BD.error("Failed to record fetch response for network capture", ss)
                  }
                  return vs
                } finally {
                  jD(Qs, "fetch", Fs.url, Hs, as).then((fs => {
                    ss({
                      requests: hD(Qs, {
                        entry: fs,
                        method: Fs.method,
                        status: null == vs ? void 0 : vs.status,
                        networkRequest: Us,
                        start: Hs,
                        end: as,
                        url: Fs.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(ss, Qs) {
                return ls.apply(this, arguments)
              }
            }()));
          return () => {
            Ks()
          }
        }(Fs, Qs, ws)), mD = () => {
          Ks = !1, null == vs || vs(), Hs(), as(), mD = null
        }, mD
      }
      const VD = "$replay_override_sampling",
        ED = "$replay_override_linked_flag",
        zD = "$replay_override_url_trigger",
        YD = "$replay_override_event_trigger",
        gD = "$session_is_sampled",
        bD = "$session_recording_url_trigger_activated_session",
        WD = "$session_recording_event_trigger_activated_session",
        XD = "$posthog_sr_group_event_trigger_",
        RD = "$posthog_sr_group_url_trigger_",
        PD = "$sess_rec_flush_size",
        oD = "$sdk_debug_replay_event_trigger_status",
        SD = "$sdk_debug_replay_linked_flag_trigger_status",
        sK = "$sdk_debug_replay_matched_recording_trigger_groups",
        QK = "$sdk_debug_replay_pending_trigger_conditions",
        fK = "$sdk_debug_replay_remote_trigger_matching_config",
        TK = "$sdk_debug_replay_trigger_groups_count",
        wK = "$sdk_debug_replay_url_trigger_status",
        DK = "$sdk_debug_rrweb_attached",
        KK = "$sdk_debug_rrweb_start_attempted",
        lK = "$session_recording_start_reason",
        FK = "disabled",
        vK = "sampled",
        UK = "active",
        HK = "buffering",
        aK = "paused",
        BK = "rrweb_error",
        OK = "trigger_activated",
        AK = "trigger_pending",
        MK = "trigger_disabled";

      function yK(ss, Qs, fs, Ts, ws, Ds) {
        return 0 === Qs ? MK : (null == ss ? void 0 : ss.get_property(fs ? Ts + fs : ws)) === Ds ? OK : AK
      }

      function eK(ss, Qs, fs) {
        return Qs.some((Qs => {
          var Ts;
          return "regex" === Qs.matching && (null !== (Ts = null == fs ? void 0 : fs.get(Qs.url)) && void 0 !== Ts ? Ts : new RegExp(Qs.url)).test(ss)
        }))
      }

      function nK(ss) {
        return ss.includes("trigger_activated") ? OK : ss.includes("trigger_pending") ? AK : MK
      }

      function NK(ss) {
        const Qs = new Set(ss);
        switch (Qs.delete(MK), Qs.size) {
          case 0:
            return MK;
          case 1:
            return Array.from(Qs)[0];
          default:
            return AK
        }
      }
      var cK = class {
          constructor(ss) {
            this.q = ss
          }
          triggerStatus(ss) {
            return nK(this.q.map((Qs => Qs.triggerStatus(ss))))
          }
          triggerStatusNoSideEffects(ss) {
            return nK(this.q.map((Qs => Qs.triggerStatusNoSideEffects(ss))))
          }
          stop() {
            this.q.forEach((ss => ss.stop()))
          }
        },
        GK = class {
          constructor(ss) {
            this.q = ss
          }
          triggerStatus(ss) {
            return NK(this.q.map((Qs => Qs.triggerStatus(ss))))
          }
          triggerStatusNoSideEffects(ss) {
            return NK(this.q.map((Qs => Qs.triggerStatusNoSideEffects(ss))))
          }
          stop() {
            this.q.forEach((ss => ss.stop()))
          }
        },
        jK = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return OK
          }
          stop() {}
        };
      const CK = ss => "sessionRecording" in ss;
      var kK = class {
          constructor(ss, Qs) {
            this._instance = ss, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = Qs
          }
          onConfig(ss) {
            var Qs, fs;
            this.j = (CK(ss) ? Ow(ss.sessionRecording) ? null === (Qs = ss.sessionRecording) || void 0 === Qs ? void 0 : Qs.urlTriggers : [] : null == ss ? void 0 : ss.urlTriggers) || [], this.B = (CK(ss) ? Ow(ss.sessionRecording) ? null === (fs = ss.sessionRecording) || void 0 === fs ? void 0 : fs.urlBlocklist : [] : null == ss ? void 0 : ss.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const ss of this.j)
              if ("regex" === ss.matching && !this.H.has(ss.url)) try {
                this.H.set(ss.url, new RegExp(ss.url))
              } catch (Qs) {
                pw.error("Invalid URL trigger regex pattern:", ss.url, Qs)
              }
            for (const ss of this.B)
              if ("regex" === ss.matching && !this.U.has(ss.url)) try {
                this.U.set(ss.url, new RegExp(ss.url))
              } catch (Qs) {
                pw.error("Invalid URL blocklist regex pattern:", ss.url, Qs)
              }
          }
          onRemoteConfig(ss) {
            this.onConfig(ss)
          }
          Z(ss) {
            return yK(this._instance, this.j.length, this.V, RD, bD, ss)
          }
          triggerStatus(ss) {
            const Qs = this.triggerStatusNoSideEffects(ss);
            return this._instance.register_for_session({
              [wK]: Qs
            }), Qs
          }
          triggerStatusNoSideEffects(ss) {
            return this.Z(ss)
          }
          isCurrentUrlBlocked() {
            const ss = bw(this._instance);
            if (!ss) return !1;
            try {
              return eK(ss, this.B, this.U)
            } catch (ss) {
              return !0
            }
          }
          checkUrlBlocklist(ss, Qs) {
            const fs = bw(this._instance);
            if (!fs) return;
            if (fs === this.W) return;
            this.W = fs;
            const Ts = this.urlBlocked,
              ws = eK(fs, this.B, this.U);
            Ts && ws || (ws && !Ts ? ss() : !ws && Ts && Qs())
          }
          checkUrlTriggerConditions(ss, Qs, fs, Ts) {
            const ws = bw(this._instance);
            if (!ws) return;
            if (ws === this.W) return;
            this.W = ws;
            const Ds = this.urlBlocked,
              Ks = eK(ws, this.B, this.U);
            Ks && !Ds ? ss() : !Ks && Ds && Qs();
            const ls = this.Z(Ts) === OK,
              Fs = eK(ws, this.j, this.H);
            !ls && Fs && fs("url", ws)
          }
          stop() {
            this.W = ""
          }
        },
        hK = class {
          constructor(ss) {
            this._instance = ss, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const ss = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [SD]: ss
            }), ss
          }
          triggerStatusNoSideEffects() {
            let ss = AK;
            return ew(this.linkedFlag) && (ss = MK), this.linkedFlagSeen && (ss = OK), ss
          }
          onConfig(ss, Qs) {
            var fs;
            if (this.linkedFlag = (CK(ss) ? Ow(ss.sessionRecording) ? null === (fs = ss.sessionRecording) || void 0 === fs ? void 0 : fs.linkedFlag : null : null == ss ? void 0 : ss.linkedFlag) || null, !ew(this.linkedFlag) && !this.linkedFlagSeen) {
              const ss = Mw(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                fs = Mw(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((Ts, ws) => {
                let Ds = !1;
                if (Ow(ws) && ss in ws) {
                  const Qs = ws[ss];
                  Ds = Nw(Qs) ? !0 === Qs : fs ? Qs === fs : !!Qs
                }
                const Ks = Ds && !this.linkedFlagSeen;
                this.linkedFlagSeen = Ds, Ks && Qs(ss, fs)
              }))
            }
          }
          onRemoteConfig(ss, Qs) {
            this.onConfig(ss, Qs)
          }
          stop() {
            this.J()
          }
        },
        ZK = class {
          constructor(ss, Qs) {
            this._instance = ss, this.K = [], this.V = Qs
          }
          onConfig(ss) {
            var Qs;
            this.K = (CK(ss) ? Ow(ss.sessionRecording) ? null === (Qs = ss.sessionRecording) || void 0 === Qs ? void 0 : Qs.eventTriggers : [] : null == ss ? void 0 : ss.eventTriggers) || []
          }
          onRemoteConfig(ss) {
            this.onConfig(ss)
          }
          X(ss) {
            return yK(this._instance, this.K.length, this.V, XD, WD, ss)
          }
          triggerStatus(ss) {
            const Qs = this.triggerStatusNoSideEffects(ss);
            return this._instance.register_for_session({
              [oD]: Qs
            }), Qs
          }
          triggerStatusNoSideEffects(ss) {
            return this.X(ss)
          }
          checkEventTriggerConditions(ss, Qs, fs) {
            if (0 === this.K.length) return;
            const Ts = this.X(fs) === OK,
              ws = this.K.includes(ss);
            !Ts && ws && Qs("event", ss)
          }
          stop() {}
        },
        LK = class {
          constructor(ss, Qs, fs) {
            if (this._instance = ss, this.group = Qs, this.Y = new kK(ss, Qs.id), this.tt = new ZK(ss, Qs.id), this.et = new hK(ss), Qs.conditions.events && Qs.conditions.events.length > 0 || Qs.conditions.urls && Qs.conditions.urls.length > 0 || Qs.conditions.flag) {
              const ss = (Qs.conditions.events || []).map((ss => ss.name)),
                Ts = {
                  urlTriggers: Qs.conditions.urls || [],
                  eventTriggers: ss,
                  linkedFlag: Qs.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(Ts), this.tt.onConfig(Ts), this.et.onConfig(Ts, fs);
              const ws = [this.tt, this.Y, this.et];
              this.nt = "any" === Qs.conditions.matchType ? new cK(ws) : new GK(ws)
            } else this.nt = new jK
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
                status: Qs
              } = ss;
              return Qs === AK
            })).map((ss => {
              let {
                label: Qs
              } = ss;
              return Qs
            }))
          }
          checkEventTriggerConditions(ss, Qs, fs) {
            this.tt.checkEventTriggerConditions(ss, Qs, fs)
          }
          checkUrlTriggerConditions(ss, Qs, fs, Ts) {
            this.Y.checkUrlTriggerConditions(ss, Qs, fs, Ts)
          }
          activateTrigger(ss, Qs) {
            var fs;
            const Ts = "url" === ss ? RD + this.group.id : XD + this.group.id;
            null === (fs = this._instance.persistence) || void 0 === fs || fs.register({
              [Ts]: Qs
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function dK(ss) {
        if (ss.rrwebError) return BK;
        if (!ss.receivedFlags) return HK;
        if (!ss.isRecordingEnabled) return FK;
        if (ss.urlTriggerMatching.urlBlocked) return aK;
        const Qs = !0 === ss.isSampled,
          fs = new cK([ss.eventTriggerMatching, ss.urlTriggerMatching, ss.linkedFlagMatching]).triggerStatus(ss.sessionId);
        return Qs ? vK : "trigger_activated" === fs ? UK : "trigger_pending" === fs ? HK : !1 === ss.isSampled ? FK : UK
      }

      function tK(ss) {
        if (ss.rrwebError) return BK;
        if (!ss.receivedFlags) return HK;
        if (!ss.isRecordingEnabled) return FK;
        if (ss.urlTriggerMatching.urlBlocked) return aK;
        const Qs = new GK([ss.eventTriggerMatching, ss.urlTriggerMatching, ss.linkedFlagMatching]).triggerStatus(ss.sessionId),
          fs = Qs !== MK,
          Ts = Nw(ss.isSampled);
        return fs && "trigger_pending" === Qs ? HK : fs && "trigger_disabled" === Qs || Ts && !ss.isSampled ? FK : !0 === ss.isSampled ? vK : UK
      }

      function JK() {
        const ss = [];
        return function(Qs, fs) {
          if (Ow(fs) || aw(fs)) {
            for (; ss.length > 0 && ss[ss.length - 1] !== this;) ss.pop();
            return ss.includes(fs) ? "[Circular]" : (ss.push(fs), fs)
          }
          return fs
        }
      }

      function rK(ss) {
        try {
          const Qs = JSON.stringify(ss, JK());
          return Qs ? new Blob([Qs]).size : 0
        } catch (ss) {
          return -1
        }
      }

      function uK(ss) {
        if (yw(ss)) return 4;
        if (Aw(ss)) return 0;
        switch (typeof ss) {
          case "string":
            return ss.length + 2;
          case "number":
            return String(ss).length;
          case "boolean":
            return ss ? 4 : 5;
          case "object": {
            if (aw(ss)) {
              let Qs = 2;
              for (let fs = 0; ss.length > fs; fs++) {
                fs > 0 && (Qs += 1);
                const Ts = ss[fs];
                Qs += Aw(Ts) || yw(Ts) ? 4 : uK(Ts)
              }
              return Qs
            }
            const Qs = ss;
            let fs = 2,
              Ts = !0;
            for (const ss in Qs) {
              if (!{}.hasOwnProperty.call(Qs, ss)) continue;
              const ws = Qs[ss];
              Aw(ws) || (Ts || (fs += 1), Ts = !1, fs += ss.length + 3 + uK(ws))
            }
            return fs
          }
          default:
            return 0
        }
      }

      function IK(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (ss.size >= Qs && ss.data.length > 1) {
          const Qs = Math.floor(ss.data.length / 2),
            fs = ss.sizes.slice(0, Qs),
            Ts = ss.sizes.slice(Qs);
          return [IK({
            size: fs.reduce(((ss, Qs) => ss + Qs), 0),
            data: ss.data.slice(0, Qs),
            sizes: fs,
            sessionId: ss.sessionId,
            windowId: ss.windowId
          }), IK({
            size: Ts.reduce(((ss, Qs) => ss + Qs), 0),
            data: ss.data.slice(Qs),
            sizes: Ts,
            sessionId: ss.sessionId,
            windowId: ss.windowId
          })].flatMap((ss => ss))
        }
        return [ss]
      }
      var pK = Uint8Array,
        xK = Uint16Array,
        qK = Uint32Array,
        mK = new pK([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        iK = new pK([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        VK = new pK([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        EK = function(ss, Qs) {
          for (var fs = new xK(31), Ts = 0; 31 > Ts; ++Ts) fs[Ts] = Qs += 1 << ss[Ts - 1];
          var ws = new qK(fs[30]);
          for (Ts = 1; 30 > Ts; ++Ts)
            for (var Ds = fs[Ts]; fs[Ts + 1] > Ds; ++Ds) ws[Ds] = Ds - fs[Ts] << 5 | Ts;
          return [fs, ws]
        },
        zK = EK(mK, 2),
        YK = zK[1];
      zK[0][28] = 258, YK[258] = 28;
      for (var gK = EK(iK, 0)[1], bK = new xK(32768), WK = 0; 32768 > WK; ++WK) {
        var XK = (43690 & WK) >>> 1 | (21845 & WK) << 1;
        bK[WK] = ((65280 & (XK = (61680 & (XK = (52428 & XK) >>> 2 | (13107 & XK) << 2)) >>> 4 | (3855 & XK) << 4)) >>> 8 | (255 & XK) << 8) >>> 1
      }
      var RK = function(ss, Qs, fs) {
          for (var Ts = ss.length, ws = 0, Ds = new xK(Qs); Ts > ws; ++ws) ++Ds[ss[ws] - 1];
          var Ks, ls = new xK(Qs);
          for (ws = 0; Qs > ws; ++ws) ls[ws] = ls[ws - 1] + Ds[ws - 1] << 1;
          if (fs) {
            Ks = new xK(1 << Qs);
            var Fs = 15 - Qs;
            for (ws = 0; Ts > ws; ++ws)
              if (ss[ws])
                for (var vs = ws << 4 | ss[ws], Us = Qs - ss[ws], Hs = ls[ss[ws] - 1]++ << Us, as = Hs | (1 << Us) - 1; as >= Hs; ++Hs) Ks[bK[Hs] >>> Fs] = vs
          } else
            for (Ks = new xK(Ts), ws = 0; Ts > ws; ++ws) Ks[ws] = bK[ls[ss[ws] - 1]++] >>> 15 - ss[ws];
          return Ks
        },
        PK = new pK(288);
      for (WK = 0; 144 > WK; ++WK) PK[WK] = 8;
      for (WK = 144; 256 > WK; ++WK) PK[WK] = 9;
      for (WK = 256; 280 > WK; ++WK) PK[WK] = 7;
      for (WK = 280; 288 > WK; ++WK) PK[WK] = 8;
      var oK = new pK(32);
      for (WK = 0; 32 > WK; ++WK) oK[WK] = 5;
      var SK = RK(PK, 9, 0),
        sl = RK(oK, 5, 0),
        Ql = function(ss) {
          return (ss / 8 | 0) + (7 & ss && 1)
        },
        fl = function(ss, Qs, fs) {
          (null == Qs || 0 > Qs) && (Qs = 0), (null == fs || fs > ss.length) && (fs = ss.length);
          var Ts = new(ss instanceof xK ? xK : ss instanceof qK ? qK : pK)(fs - Qs);
          return Ts.set(ss.subarray(Qs, fs)), Ts
        },
        Tl = function(ss, Qs, fs) {
          var Ts = Qs / 8 | 0;
          ss[Ts] |= fs <<= 7 & Qs, ss[Ts + 1] |= fs >>> 8
        },
        wl = function(ss, Qs, fs) {
          var Ts = Qs / 8 | 0;
          ss[Ts] |= fs <<= 7 & Qs, ss[Ts + 1] |= fs >>> 8, ss[Ts + 2] |= fs >>> 16
        },
        Dl = function(ss, Qs) {
          for (var fs = [], Ts = 0; ss.length > Ts; ++Ts) ss[Ts] && fs.push({
            s: Ts,
            f: ss[Ts]
          });
          var ws = fs.length,
            Ds = fs.slice();
          if (!ws) return [new pK(0), 0];
          if (1 == ws) {
            var Ks = new pK(fs[0].s + 1);
            return Ks[fs[0].s] = 1, [Ks, 1]
          }
          fs.sort((function(ss, Qs) {
            return ss.f - Qs.f
          })), fs.push({
            s: -1,
            f: 25001
          });
          var ls = fs[0],
            Fs = fs[1],
            vs = 0,
            Us = 1,
            Hs = 2;
          for (fs[0] = {
              s: -1,
              f: ls.f + Fs.f,
              l: ls,
              r: Fs
            }; Us != ws - 1;) ls = fs[fs[Hs].f > fs[vs].f ? vs++ : Hs++], Fs = fs[vs != Us && fs[Hs].f > fs[vs].f ? vs++ : Hs++], fs[Us++] = {
            s: -1,
            f: ls.f + Fs.f,
            l: ls,
            r: Fs
          };
          var as = Ds[0].s;
          for (Ts = 1; ws > Ts; ++Ts) Ds[Ts].s > as && (as = Ds[Ts].s);
          var Bs = new xK(as + 1),
            Os = Kl(fs[Us - 1], Bs, 0);
          if (Os > Qs) {
            Ts = 0;
            var As = 0,
              Ms = Os - Qs,
              ys = 1 << Ms;
            for (Ds.sort((function(ss, Qs) {
                return Bs[Qs.s] - Bs[ss.s] || ss.f - Qs.f
              })); ws > Ts; ++Ts) {
              var es = Ds[Ts].s;
              if (Qs >= Bs[es]) break;
              As += ys - (1 << Os - Bs[es]), Bs[es] = Qs
            }
            for (As >>>= Ms; As > 0;) {
              var ns = Ds[Ts].s;
              Qs > Bs[ns] ? As -= 1 << Qs - Bs[ns]++ - 1 : ++Ts
            }
            for (; Ts >= 0 && As; --Ts) {
              var Ns = Ds[Ts].s;
              Bs[Ns] == Qs && (--Bs[Ns], ++As)
            }
            Os = Qs
          }
          return [new pK(Bs), Os]
        },
        Kl = function(ss, Qs, fs) {
          return -1 == ss.s ? Math.max(Kl(ss.l, Qs, fs + 1), Kl(ss.r, Qs, fs + 1)) : Qs[ss.s] = fs
        },
        ll = function(ss) {
          for (var Qs = ss.length; Qs && !ss[--Qs];);
          for (var fs = new xK(++Qs), Ts = 0, ws = ss[0], Ds = 1, Ks = function(ss) {
              fs[Ts++] = ss
            }, ls = 1; Qs >= ls; ++ls)
            if (ss[ls] == ws && ls != Qs) ++Ds;
            else {
              if (!ws && Ds > 2) {
                for (; Ds > 138; Ds -= 138) Ks(32754);
                Ds > 2 && (Ks(Ds > 10 ? Ds - 11 << 5 | 28690 : Ds - 3 << 5 | 12305), Ds = 0)
              } else if (Ds > 3) {
                for (Ks(ws), --Ds; Ds > 6; Ds -= 6) Ks(8304);
                Ds > 2 && (Ks(Ds - 3 << 5 | 8208), Ds = 0)
              }
              for (; Ds--;) Ks(ws);
              Ds = 1, ws = ss[ls]
            } return [fs.subarray(0, Ts), Qs]
        },
        Fl = function(ss, Qs) {
          for (var fs = 0, Ts = 0; Qs.length > Ts; ++Ts) fs += ss[Ts] * Qs[Ts];
          return fs
        },
        vl = function(ss, Qs, fs) {
          var Ts = fs.length,
            ws = Ql(Qs + 2);
          ss[ws] = 255 & Ts, ss[ws + 1] = Ts >>> 8, ss[ws + 2] = 255 ^ ss[ws], ss[ws + 3] = 255 ^ ss[ws + 1];
          for (var Ds = 0; Ts > Ds; ++Ds) ss[ws + Ds + 4] = fs[Ds];
          return 8 * (ws + 4 + Ts)
        },
        Ul = function(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us) {
          Tl(Qs, Us++, fs), ++ws[256];
          for (var Hs = Dl(ws, 15), as = Hs[0], Bs = Hs[1], Os = Dl(Ds, 15), As = Os[0], Ms = Os[1], ys = ll(as), es = ys[0], ns = ys[1], Ns = ll(As), cs = Ns[0], Gs = Ns[1], Cs = new xK(19), ks = 0; es.length > ks; ++ks) Cs[31 & es[ks]]++;
          for (ks = 0; cs.length > ks; ++ks) Cs[31 & cs[ks]]++;
          for (var hs = Dl(Cs, 7), Zs = hs[0], Ls = hs[1], ds = 19; ds > 4 && !Zs[VK[ds - 1]]; --ds);
          var ts, rs, us, Is, ps = vs + 5 << 3,
            xs = Fl(ws, PK) + Fl(Ds, oK) + Ks,
            qs = Fl(ws, as) + Fl(Ds, As) + Ks + 14 + 3 * ds + Fl(Cs, Zs) + (2 * Cs[16] + 3 * Cs[17] + 7 * Cs[18]);
          if (xs >= ps && qs >= ps) return vl(Qs, Us, ss.subarray(Fs, Fs + vs));
          if (Tl(Qs, Us, 1 + (xs > qs)), Us += 2, xs > qs) {
            ts = RK(as, Bs, 0), rs = as, us = RK(As, Ms, 0), Is = As;
            var ms = RK(Zs, Ls, 0);
            for (Tl(Qs, Us, ns - 257), Tl(Qs, Us + 5, Gs - 1), Tl(Qs, Us + 10, ds - 4), Us += 14, ks = 0; ds > ks; ++ks) Tl(Qs, Us + 3 * ks, Zs[VK[ks]]);
            Us += 3 * ds;
            for (var is = [es, cs], Vs = 0; 2 > Vs; ++Vs) {
              var Es = is[Vs];
              for (ks = 0; Es.length > ks; ++ks) Tl(Qs, Us, ms[zs = 31 & Es[ks]]), Us += Zs[zs], zs > 15 && (Tl(Qs, Us, Es[ks] >>> 5 & 127), Us += Es[ks] >>> 12)
            }
          } else ts = SK, rs = PK, us = sl, Is = oK;
          for (ks = 0; ls > ks; ++ks)
            if (Ts[ks] > 255) {
              var zs;
              wl(Qs, Us, ts[257 + (zs = Ts[ks] >>> 18 & 31)]), Us += rs[zs + 257], zs > 7 && (Tl(Qs, Us, Ts[ks] >>> 23 & 31), Us += mK[zs]);
              var Ys = 31 & Ts[ks];
              wl(Qs, Us, us[Ys]), Us += Is[Ys], Ys > 3 && (wl(Qs, Us, Ts[ks] >>> 5 & 8191), Us += iK[Ys])
            } else wl(Qs, Us, ts[Ts[ks]]), Us += rs[Ts[ks]];
          return wl(Qs, Us, ts[256]), Us + rs[256]
        },
        Hl = new qK([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        al = (new pK(0), function() {
          for (var ss = new qK(256), Qs = 0; 256 > Qs; ++Qs) {
            for (var fs = Qs, Ts = 9; --Ts;) fs = (1 & fs && 3988292384) ^ fs >>> 1;
            ss[Qs] = fs
          }
          return ss
        }()),
        Bl = function(ss, Qs, fs) {
          for (; fs; ++Qs) ss[Qs] = fs, fs >>>= 8
        };

      function Ol(ss, Qs) {
        var fs = "";
        if (!Qs && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(ss);
        for (var Ts = 0; ss.length > Ts;) {
          var ws = ss[Ts++];
          128 > ws || Qs ? fs += String.fromCharCode(ws) : 224 > ws ? fs += String.fromCharCode((31 & ws) << 6 | 63 & ss[Ts++]) : 240 > ws ? fs += String.fromCharCode((15 & ws) << 12 | (63 & ss[Ts++]) << 6 | 63 & ss[Ts++]) : (ws = ((15 & ws) << 18 | (63 & ss[Ts++]) << 12 | (63 & ss[Ts++]) << 6 | 63 & ss[Ts++]) - 65536, fs += String.fromCharCode(55296 | ws >> 10, 56320 | 1023 & ws))
        }
        return fs
      }
      var Al = class {
        constructor(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var fs, Ts, ws, Ds;
          this._rrweb = ss, this.it = Qs, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const ss = Date.now(),
              Qs = ss - this.ot;
            Qs > 0 ? (this.ct = Math.min(this.dt, this.ct + Qs / 1e3 * this.ht), this.ot = ss) : this.ot = ss
          }, this.ft = ss => {
            if (!this.rt[ss]) {
              var Qs, fs;
              this.rt[ss] = !0;
              const Ts = this.vt(ss);
              null === (Qs = (fs = this.it).onBlockedNode) || void 0 === Qs || Qs.call(fs, ss, Ts)
            }
          }, this.yt = ss => {
            const Qs = this.vt(ss);
            if ("svg" !== (null == Qs ? void 0 : Qs.nodeName) && Qs instanceof Element) {
              const ss = Qs.closest("svg");
              if (ss) return [this._rrweb.mirror.getId(ss), ss]
            }
            return [ss, Qs]
          }, this.vt = ss => this._rrweb.mirror.Wws(ss), this.bt = ss => {
            var Qs, fs, Ts, ws, Ds, Ks, ls, Fs;
            return (null !== (Qs = null === (fs = ss.removes) || void 0 === fs ? void 0 : fs.length) && void 0 !== Qs ? Qs : 0) + (null !== (Ts = null === (ws = ss.attributes) || void 0 === ws ? void 0 : ws.length) && void 0 !== Ts ? Ts : 0) + (null !== (Ds = null === (Ks = ss.texts) || void 0 === Ks ? void 0 : Ks.length) && void 0 !== Ds ? Ds : 0) + (null !== (ls = null === (Fs = ss.adds) || void 0 === Fs ? void 0 : Fs.length) && void 0 !== ls ? ls : 0)
          }, this.throttleMutations = ss => {
            if (3 !== ss.type || 0 !== ss.data.source) return ss;
            const Qs = ss.data,
              fs = this.bt(Qs);
            if (Qs.attributes) {
              const ss = Qs.attributes.length;
              Qs.attributes = Qs.attributes.filter((ss => {
                const [Qs] = this.yt(ss.id);
                return !this.wt.consumeRateLimit(Qs) && ss
              }));
              const fs = ss - Qs.attributes.length;
              var Ts, ws;
              fs > 0 && (null === (Ts = (ws = this.it).onDroppedAttributeMutations) || void 0 === Ts || Ts.call(ws, fs))
            }
            const Ds = this.bt(Qs);
            if (0 === Ds && fs !== Ds) return;
            if (this.kt) return ss;
            this.ut();
            const Ks = uK(ss);
            var ls, Fs;
            return Ks > this.ct ? (null === (ls = (Fs = this.it).onDroppedOversizedMutation) || void 0 === ls || ls.call(Fs, Ks), void this._t()) : (this.ct -= Ks, ss)
          }, this._t = () => {
            if (this.St) return;
            const ss = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var ss, Qs;
              this.St = void 0, this.st = Date.now(), null === (ss = (Qs = this.it).requestFullSnapshot) || void 0 === ss || ss.call(Qs)
            }), ss)
          }, this.wt = new Cw({
            bucketSize: null !== (fs = this.it.bucketSize) && void 0 !== fs ? fs : 100,
            refillRate: null !== (Ts = this.it.refillRate) && void 0 !== Ts ? Ts : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: pw
          }), this.dt = null !== (ws = this.it.bytesBucketSize) && void 0 !== ws ? ws : 0, this.ht = null !== (Ds = this.it.bytesRefillRate) && void 0 !== Ds ? Ds : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const Ks = this.it.resyncIntervalMs;
          this.xt = nw(Ks) && Number.isFinite(Ks) && Ks > 0 ? Ks : 3e5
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
        return nw(ss) && isFinite(ss) && Math.floor(ss) === ss
      }), Tw && !Aw(Tw.crypto) && crypto;
      let Ml = null;
      const yl = {
        At() {
          if (!yw(Ml)) return Ml;
          if (Ml = !0, Aw(Tw)) Ml = !1;
          else try {
            const ss = "__support__";
            yl.$t(ss, "xyz"), '"xyz"' !== yl.Ot(ss) && (Ml = !1), yl.Pt(ss)
          } catch (ss) {
            Ml = !1
          }
          return Ml
        },
        Lt(ss) {
          pw.error("sessionStorage error: ", ss)
        },
        Ot(ss) {
          try {
            return null == Tw ? void 0 : Tw.sessionStorage.getItem(ss)
          } catch (ss) {
            yl.Lt(ss)
          }
          return null
        },
        Dt(ss) {
          try {
            return JSON.parse(yl.Ot(ss)) || null
          } catch (ss) {}
          return null
        },
        $t(ss, Qs) {
          try {
            return null == Tw || Tw.sessionStorage.setItem(ss, JSON.stringify(Qs)), !0
          } catch (ss) {
            yl.Lt(ss)
          }
          return !1
        },
        Pt(ss) {
          try {
            null == Tw || Tw.sessionStorage.removeItem(ss)
          } catch (ss) {
            yl.Lt(ss)
          }
        }
      };
      uw.DEBUG = !1, uw.LIB_VERSION = "1.438.7", uw.LIB_NAME = "web";
      var el = uw,
        nl = class {
          constructor(ss) {
            if (!ss.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = ss.get_property.bind(ss), this.Nt = ss.persistence.set_property.bind(ss.persistence)
          }
          trackSize(ss, Qs) {
            this.Nt(PD, {
              sessionId: ss,
              size: this.currentTrackedSize(ss) + Qs
            })
          }
          currentTrackedSize(ss) {
            const Qs = this.Ft(PD);
            return Ow(fs = Qs) && Mw(fs.sessionId) && nw(fs.size) && Qs.sessionId === ss ? Qs.size : 0;
            var fs
          }
        };

      function Nl(ss, Qs) {
        return function(ss) {
          let Qs = 0;
          for (let fs = 0; ss.length > fs; fs++) Qs = (Qs << 5) - Qs + ss.charCodeAt(fs), Qs |= 0;
          return Math.abs(Qs)
        }(ss) % 100 < jw(100 * Qs, 0, 100, pw)
      }
      const cl = (ss, Qs) => {
          if (!(ss => {
              try {
                new RegExp(ss)
              } catch (ss) {
                return !1
              }
              return !0
            })(Qs)) return !1;
          try {
            return new RegExp(Qs).test(ss)
          } catch (ss) {
            return !1
          }
        },
        Gl = ss => ss.toLowerCase(),
        jl = {
          exact: (ss, Qs) => Qs.some((Qs => ss.some((ss => Qs === ss)))),
          is_not: (ss, Qs) => Qs.every((Qs => ss.every((ss => Qs !== ss)))),
          regex: (ss, Qs) => Qs.some((Qs => ss.some((ss => cl(Qs, ss))))),
          not_regex: (ss, Qs) => Qs.every((Qs => ss.every((ss => !cl(Qs, ss))))),
          icontains: (ss, Qs) => Qs.map(Gl).some((Qs => ss.map(Gl).some((ss => Qs.includes(ss))))),
          not_icontains: (ss, Qs) => Qs.map(Gl).every((Qs => ss.map(Gl).every((ss => !Qs.includes(ss))))),
          gt: (ss, Qs) => Qs.some((Qs => {
            const fs = parseFloat(Qs);
            return !isNaN(fs) && ss.some((ss => fs > parseFloat(ss)))
          })),
          lt: (ss, Qs) => Qs.some((Qs => {
            const fs = parseFloat(Qs);
            return !isNaN(fs) && ss.some((ss => fs < parseFloat(ss)))
          }))
        },
        Cl = new Set(["is_not", "not_icontains", "not_regex"]);

      function kl(ss, Qs, fs) {
        return !ss || 0 === ss.length || ss.every((ss => {
          const Ts = "person" === ss.type ? fs : Qs,
            ws = null == Ts ? void 0 : Ts[ss.key],
            Ds = ss.operator || "exact";
          if (Aw(ws) || yw(ws)) return Cl.has(Ds);
          const Ks = jl[Ds];
          return !!Ks && !Aw(ss.value) && !yw(ss.value) && Ks(aw(ss.value) ? ss.value.map(String) : [String(ss.value)], aw(ws) ? ws.map(String) : [String(ws)])
        }))
      }
      const hl = xw("[SessionRecording]");

      function Zl(ss, Qs) {
        return Qs ? ss : "!" + ss
      }

      function Ll(ss, Qs) {
        return ss === Qs || ss !== "!" + Qs && null
      }
      var dl = class {
          constructor(ss, Qs, fs, Ts, ws, Ds, Ks) {
            this._instance = ss, this.Y = Qs, this.tt = fs, this.et = Ts, this.qt = ws, this.jt = Ds, this.Bt = Ks, this.zt = null, this.Ht = tK
          }
          onRemoteConfig(ss) {
            this.zt = nw(ss.sampleRate) ? ss.sampleRate : null, "any" === ss.triggerMatchType ? (this.Ut = new cK([this.tt, this.Y]), this.Ht = dK) : (this.Ut = new GK([this.tt, this.Y]), this.Ht = tK), this._instance.register_for_session({
              [fK]: ss.triggerMatchType
            }), this.Y.onConfig(ss), this.tt.onConfig(ss), this.et.onConfig(ss, ((ss, Qs) => {
              this.qt("linked_flag_matched", {
                flag: ss,
                variant: Qs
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
            const Qs = this._instance.get_property("$session_recording_remote_config"),
              fs = null == Qs ? void 0 : Qs.minimumDurationMilliseconds;
            return nw(fs) ? fs : null
          }
          checkUrlTriggers(ss, Qs, fs, Ts) {
            this.Y.checkUrlTriggerConditions(Qs, fs, Ts, ss)
          }
          setupEventTriggerListeners(ss, Qs, fs) {
            if (0 !== this.tt.K.length && ew(this.Wt)) return this.Wt = ss((ss => {
              try {
                this.tt.checkEventTriggerConditions(ss.event, fs, Qs)
              } catch (ss) {
                hl.error("Could not activate event trigger", ss)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ss) {
            var Qs;
            const fs = this.zt;
            var Ts, ws;
            if (!nw(fs)) return null === (Ts = this._instance.persistence) || void 0 === Ts || Ts.unregister("$session_is_sampled"), void(null === (ws = this._instance.persistence) || void 0 === ws || ws.unregister("$replay_sample_rate"));
            const Ds = this._instance.get_property(gD),
              Ks = this._instance.get_property("$replay_sample_rate"),
              ls = Ll(Ds, ss),
              Fs = nw(Ks) && Ks !== fs,
              vs = Aw(Ks) && Ds === ss,
              Us = Fs || vs || !Nw(ls),
              Hs = Us ? Nl(ss, fs) : ls;
            Us && (Hs ? this.qt("sampled") : hl.warn(`Sample rate (${fs}) has determined that this sessionId (${ss}) will not be sent to the server.`)), null === (Qs = this._instance.persistence) || void 0 === Qs || Qs.register({
              $session_is_sampled: Zl(ss, Hs),
              $replay_sample_rate: yw(Ks) && Ds === ss ? null : fs
            })
          }
          ensureSamplingDecision(ss) {
            if (!nw(this.zt)) return;
            const Qs = this._instance.get_property(gD);
            Nw(Ll(Qs, ss)) || this.makeSamplingDecisions(ss)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var ss, Qs, fs, Ts, ws;
            null === (ss = this._instance.persistence) || void 0 === ss || ss.unregister("$session_recording_event_trigger_activated_session"), null === (Qs = this._instance.persistence) || void 0 === Qs || Qs.unregister("$session_recording_url_trigger_activated_session"), null === (fs = this._instance.persistence) || void 0 === fs || fs.unregister("$session_is_sampled"), null === (Ts = this._instance.persistence) || void 0 === Ts || Ts.unregister("$replay_sample_rate"), null === (ws = this._instance.persistence) || void 0 === ws || ws.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(ss) {}
          hasPendingTriggers(ss) {
            var Qs;
            return (null === (Qs = this.Ut) || void 0 === Qs ? void 0 : Qs.triggerStatus(ss)) === AK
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
                status: Qs
              } = ss;
              return Qs === AK
            })).map((ss => {
              let {
                label: Qs
              } = ss;
              return Qs
            }))
          }
          stop() {
            var ss;
            null === (ss = this.Wt) || void 0 === ss || ss.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        tl = class {
          constructor(ss, Qs, fs, Ts, ws) {
            this._instance = ss, this.Y = Qs, this.qt = fs, this.Vt = Ts, this.Bt = ws, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(ss) {
            ss.triggerGroups && 0 !== ss.triggerGroups.length ? (this.Jt(ss.triggerGroups), this._instance.register_for_session({
              [fK]: "v2_trigger_groups",
              [TK]: ss.triggerGroups.length
            }), this.Y.onConfig(ss)) : hl.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(ss) {
            return function(ss) {
              if (ss.rrwebError) return BK;
              if (!ss.receivedFlags) return HK;
              if (!ss.isRecordingEnabled) return FK;
              if (ss.urlTriggerMatching.urlBlocked) return aK;
              const Qs = ss.triggerGroupMatchers,
                fs = ss.triggerGroupSamplingResults;
              if (0 === Qs.length) return FK;
              let Ts = !1,
                ws = !1;
              for (const Ds of Qs) {
                const Qs = Ds.triggerStatus(ss.sessionId);
                if ("trigger_activated" === Qs) {
                  const ss = Ds.group.id,
                    Qs = fs.get(ss);
                  Aw(Qs) ? pw.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: ss
                  }) : !0 === Qs && (ws = !0)
                } else "trigger_pending" === Qs && (Ts = !0)
              }
              return ws ? vK : Ts ? HK : FK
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
            let Qs = null;
            for (const fs of this.Gt)
              if ("trigger_activated" === fs.triggerStatus(ss)) {
                const ss = fs.group.minDurationMs;
                nw(ss) && (yw(Qs) || Qs > ss) && (Qs = ss)
              } return Qs
          }
          checkUrlTriggers(ss, Qs, fs, Ts) {
            this.Y.checkUrlBlocklist(Qs, fs);
            for (const ws of this.Gt) ws.checkUrlTriggerConditions(Qs, fs, (Qs => {
              this.Kt(ws, void 0) && (ws.activateTrigger(Qs, ss), this.updateActiveTriggers(ss), this.Bt(Qs))
            }), ss)
          }
          setupEventTriggerListeners(ss, Qs, fs) {
            return this.Wt = ss((ss => {
              var fs;
              if (this.Zt) return hl.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (fs = this.Wt) || void 0 === fs || fs.call(this), void(this.Wt = void 0);
              try {
                for (const fs of this.Gt) fs.checkEventTriggerConditions(ss.event, (Ts => {
                  if (!this.Kt(fs, ss.properties)) return;
                  const ws = (fs.group.conditions.events || []).filter((Qs => Qs.name === ss.event)),
                    Ds = this._instance.get_property(Ww);
                  ws.some((Qs => !Qs.properties || 0 === Qs.properties.length || kl(Qs.properties, ss.properties, Ds))) && (fs.activateTrigger(Ts, Qs), this.updateActiveTriggers(Qs), this.Bt(Ts))
                }), Qs)
              } catch (ss) {
                hl.error("Could not activate event trigger for trigger groups", ss)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ss) {
            for (const fs of this.Gt) {
              var Qs;
              const Ts = fs.group,
                ws = Ts.id,
                Ds = Ts.sampleRate,
                Ks = "$posthog_sr_group_sampling_" + ws,
                ls = this._instance.get_property(Ks);
              let Fs = null,
                vs = !1,
                Us = !1,
                Hs = !1;
              if (Ow(ls)) {
                const Qs = ls.sessionId,
                  fs = ls.sampleRate,
                  Ts = ls.sampled;
                vs = "string" == typeof Qs && Qs !== ss, Us = nw(fs) && fs !== Ds, Fs = Qs === ss && nw(fs) && fs === Ds && Nw(Ts) ? Ts : null
              } else Fs = ls === ss || null, vs = "string" == typeof ls && ls !== ss, Hs = ls === ss;
              const as = vs || Us || Hs || !Nw(Fs),
                Bs = as ? Nl(ss + ws, Ds) : Fs;
              as && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: ws,
                group_name: Ts.name,
                sampleRate: Ds,
                isSampled: Bs
              }), this.Qt.set(ws, Bs), null === (Qs = this._instance.persistence) || void 0 === Qs || Qs.register({
                [Ks]: {
                  sessionId: ss,
                  sampleRate: Ds,
                  sampled: Bs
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
            var ss, Qs, fs;
            null === (ss = this._instance.persistence) || void 0 === ss || ss.unregister("$session_is_sampled"), null === (Qs = this._instance.persistence) || void 0 === Qs || Qs.unregister("$replay_sample_rate"), null === (fs = this._instance.persistence) || void 0 === fs || fs.unregister("$session_past_minimum_duration");
            for (const Ks of this.Gt) {
              var Ts, ws, Ds;
              const ss = Ks.group.id;
              null === (Ts = this._instance.persistence) || void 0 === Ts || Ts.unregister("$posthog_sr_group_event_trigger_" + ss), null === (ws = this._instance.persistence) || void 0 === ws || ws.unregister("$posthog_sr_group_url_trigger_" + ss), null === (Ds = this._instance.persistence) || void 0 === Ds || Ds.unregister("$posthog_sr_group_sampling_" + ss)
            }
          }
          updateActiveTriggers(ss) {
            const Qs = [];
            for (const fs of this.Gt) {
              const Ts = fs.group,
                ws = Ts.id,
                Ds = "trigger_activated" === fs.triggerStatus(ss),
                Ks = !0 === this.Qt.get(ws);
              Ds && Qs.push({
                id: ws,
                name: Ts.name,
                matched: !0,
                sampled: Ks
              })
            }
            this._instance.register_for_session({
              [sK]: Qs
            })
          }
          hasPendingTriggers(ss) {
            for (const Qs of this.Gt)
              if ("trigger_pending" === Qs.triggerStatus(ss)) return !0;
            return !1
          }
          getPendingTriggerConditions(ss) {
            return this.Gt.flatMap((Qs => "trigger_pending" !== Qs.triggerStatusNoSideEffects(ss) ? [] : Qs.getPendingTriggerConditions(ss).map((ss => `trigger group "${Qs.group.name}": ${ss}`))))
          }
          stop() {
            var ss;
            null === (ss = this.Wt) || void 0 === ss || ss.call(this), this.Wt = void 0, this.Gt.forEach((ss => ss.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(ss, Qs) {
            const fs = ss.group.conditions.properties;
            return !fs || 0 === fs.length || kl(fs, Qs, this._instance.get_property(Ww))
          }
          Jt(ss) {
            this.Gt.forEach((ss => ss.stop())), this.Gt = [], this.Qt.clear();
            for (const Qs of ss) {
              const ss = new LK(this._instance, Qs, ((ss, fs) => {
                this.qt("linked_flag_matched", {
                  flag: ss,
                  variant: fs,
                  group_id: Qs.id,
                  group_name: Qs.name
                }), this.Bt()
              }));
              this.Gt.push(ss)
            }
          }
        };
      const Jl = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        rl = 1e5,
        ul = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        Il = [],
        pl = () => !1,
        xl = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        ql = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        ml = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        il = "Accommodation AdministrativeArea Country Place State".split(" "),
        Vl = {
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
            potentialAction: ql,
            publisher: ml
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
            item: Il
          },
          Offer: {
            seller: ml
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
            manufacturer: ml,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: ml,
            areaServed: il,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: Il
          }
        },
        El = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), Vl.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), Vl.Event],
          [ml, Vl.Organization],
          [il, Vl.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), Vl.Product]
        ];

      function zl(ss, Qs) {
        return Uw.call(ss, Qs) ? ss[Qs] : void 0
      }

      function Yl(ss) {
        const Qs = typeof ss;
        return yw(ss) || "string" === Qs || "number" === Qs || "boolean" === Qs
      }

      function gl(ss, Qs) {
        return Qs && function(ss) {
          return Mw(ss) && /^(https?:\/\/|\/|\.\.?\/)/i.test(ss.trim())
        }(ss) ? Qs(ss.trim()) || void 0 : ss
      }

      function bl(ss, Qs) {
        return aw(ss) && ss.every(Yl) ? ss.map((ss => gl(ss, Qs))).filter((ss => !Aw(ss))) : Yl(ss) ? gl(ss, Qs) : void 0
      }

      function Wl(ss, Qs) {
        if ("string" != typeof ss) return;
        const fs = ss.trim(),
          Ts = fs.indexOf("#"),
          ws = 0 > Ts ? fs : fs.slice(Ts + 1);
        if (ws && !(0 > Ts && (/^[a-z][a-z\d+.-]*:/i.test(fs) || fs.includes("/") || fs.includes("?")))) try {
          return Qs(ws) ? ws : void 0
        } catch (ss) {
          return
        }
      }

      function Xl(ss) {
        if (Uw.call(Vl, ss)) return Vl[ss];
        for (const [Qs, fs] of El)
          if (Qs.includes(ss)) return fs
      }

      function Rl(ss, Qs, fs) {
        Object.defineProperty(ss, Qs, {
          configurable: !0,
          enumerable: !0,
          value: fs,
          writable: !0
        })
      }

      function Pl(ss, Qs, fs, Ts) {
        if (aw(ss)) {
          const ws = ss.map((ss => Pl(ss, Qs, fs, Ts))).filter((ss => !Aw(ss)));
          return ws.length ? ws : void 0
        }
        return ol(ss, Qs, fs, Ts) || void 0
      }

      function ol(ss, Qs, fs, Ts) {
        if (!Ow(ss) || ! function(ss) {
            return ss.remainingNodes ? (ss.remainingNodes--, !0) : (ss.exceeded = !0, !1)
          }(fs)) return null;
        const ws = zl(ss, "@type"),
          Ds = function(ss) {
            const Qs = new Set,
              fs = "string" == typeof ss ? [ss] : aw(ss) ? ss : [],
              Ts = [];
            for (const ws of fs) {
              if ("string" != typeof ws) continue;
              const ss = ws.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= ss.length && ul.test(ss) && !Qs.has(ss) && (Qs.add(ss), Ts.push(ss), 20 === Ts.length)) break
            }
            return Ts
          }(ws),
          Ks = Ds.filter((ss => !!Xl(ss) && (!Ts || !Ts.length || Ts.includes(ss)))),
          ls = {};
        for (const vs of xl) {
          const Ts = "@type" === vs ? Ds.length ? "string" == typeof ws ? Ds[0] : Ds : void 0 : "@id" === vs ? Wl(zl(ss, vs), Qs) : bl(zl(ss, vs), fs.maskUrl);
          Aw(Ts) || Rl(ls, vs, Ts)
        }
        for (const vs of Ks) {
          const Ts = Xl(vs);
          for (const ws of Object.keys(Ts)) {
            const Ds = zl(ss, ws),
              Ks = Ts[ws];
            if (!0 === Ks) {
              const ss = bl(Ds, fs.maskUrl);
              Aw(ss) || Rl(ls, ws, ss)
            } else {
              const ss = Pl(Ds, Qs, fs, Ks);
              Aw(ss) || Rl(ls, ws, ss)
            }
          }
        }
        const Fs = Pl(zl(ss, "@graph"), Qs, fs);
        return Aw(Fs) || Rl(ls, "@graph", Fs), Object.keys(ls).length ? ls : null
      }

      function Sl(ss, Qs, fs) {
        if (!Ow(ss)) return null;
        const ws = zl(ss, "@context");
        if ("string" != typeof ws || !/^https?:\/\/schema\.org\/?$/.test(ws)) return null;
        const Ds = ol(ss, Qs, fs);
        return Ds ? Ts({
          "@context": "https://schema.org"
        }, Ds) : null
      }

      function sF(ss) {
        var Qs;
        return "SCRIPT" === ss.nodeName && "application/ld+json" === (null === (Qs = ss.getAttribute("type")) || void 0 === Qs ? void 0 : Qs.trim().toLowerCase())
      }

      function QF(ss, Qs, fs) {
        if ("string" == typeof Qs ? ss.classList.contains(Qs) : Qs && Array.from(ss.classList).some((ss => (Qs.lastIndex = 0, Qs.test(ss))))) return !0;
        try {
          return !!fs && ss.matches(fs)
        } catch (ss) {
          return !1
        }
      }

      function fF(ss, Qs, fs) {
        for (let Ts = ss; Ts;) {
          if (QF(Ts, Qs, fs)) return !0;
          const ss = Ts.parentNode;
          Ts = Ts.parentElement || (ss && ss.nodeType === ss.DOCUMENT_FRAGMENT_NODE ? ss.host : null)
        }
        return !1
      }

      function TF(ss) {
        return sF(ss) ? [ss] : ss.nodeType !== ss.ELEMENT_NODE ? [] : Array.from(ss.querySelectorAll("script")).filter(sF)
      }

      function wF(ss) {
        return Ow(ss) ? ss.network_timing : ss
      }
      const DF = xw("[SessionRecording]"),
        KF = [1, 2, 3, 4, 5, 6, 7, 12],
        lF = ss => ({
          rrwebMethod: ss,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function FF() {
        var ss;
        return null == Fw || null === (ss = Fw.__PosthogExtensions__) || void 0 === ss ? void 0 : ss.rrweb
      }

      function vF() {
        var ss;
        return null === (ss = FF()) || void 0 === ss ? void 0 : ss.record
      }

      function UF(ss) {
        try {
          return JSON.stringify(ss)
        } catch (Qs) {
          if (Qs instanceof RangeError) throw Qs;
          return JSON.stringify(ss, JK())
        }
      }

      function HF(ss) {
        return Ol(function(ss, Qs) {
          void 0 === Qs && (Qs = {});
          var fs = function() {
              var ss = 4294967295;
              return {
                p(Qs) {
                  for (var fs = ss, Ts = 0; Qs.length > Ts; ++Ts) fs = al[255 & fs ^ Qs[Ts]] ^ fs >>> 8;
                  ss = fs
                },
                d: () => 4294967295 ^ ss
              }
            }(),
            Ts = ss.length;
          fs.p(ss);
          var ws, Ds, Ks, ls, Fs = (ls = 10 + ((ws = Qs).filename && ws.filename.length + 1 || 0), function(ss, Qs, fs, Ts, ws, Ds) {
              var Ks = ss.length,
                ls = new pK(Ts + Ks + 5 * (1 + Math.floor(Ks / 7e3)) + 8),
                Fs = ls.subarray(Ts, ls.length - 8),
                vs = 0;
              if (!Qs || 8 > Ks)
                for (var Us = 0; Ks >= Us; Us += 65535) {
                  var Hs = Us + 65535;
                  Ks > Hs ? vs = vl(Fs, vs, ss.subarray(Us, Hs)) : (Fs[Us] = Ds, vs = vl(Fs, vs, ss.subarray(Us, Ks)))
                } else {
                  for (var as = Hl[Qs - 1], Bs = as >>> 13, Os = 8191 & as, As = (1 << fs) - 1, Ms = new xK(32768), ys = new xK(As + 1), es = Math.ceil(fs / 3), ns = 2 * es, Ns = function(Qs) {
                      return (ss[Qs] ^ ss[Qs + 1] << es ^ ss[Qs + 2] << ns) & As
                    }, cs = new qK(25e3), Gs = new xK(288), Cs = new xK(32), ks = 0, hs = 0, Zs = (Us = 0, 0), Ls = 0, ds = 0; Ks > Us; ++Us) {
                    var ts = Ns(Us),
                      rs = 32767 & Us,
                      us = ys[ts];
                    if (Ms[rs] = us, ys[ts] = rs, Us >= Ls) {
                      var Is = Ks - Us;
                      if ((ks > 7e3 || Zs > 24576) && Is > 423) {
                        vs = Ul(ss, Fs, 0, cs, Gs, Cs, hs, Zs, ds, Us - ds, vs), Zs = ks = hs = 0, ds = Us;
                        for (var ps = 0; 286 > ps; ++ps) Gs[ps] = 0;
                        for (ps = 0; 30 > ps; ++ps) Cs[ps] = 0
                      }
                      var xs = 2,
                        qs = 0,
                        ms = Os,
                        is = rs - us & 32767;
                      if (Is > 2 && ts == Ns(Us - is))
                        for (var Vs = Math.min(Bs, Is) - 1, Es = Math.min(32767, Us), zs = Math.min(258, Is); Es >= is && --ms && rs != us;) {
                          if (ss[Us + xs] == ss[Us + xs - is]) {
                            for (var Ys = 0; zs > Ys && ss[Us + Ys] == ss[Us + Ys - is]; ++Ys);
                            if (Ys > xs) {
                              if (xs = Ys, qs = is, Ys > Vs) break;
                              var gs = Math.min(is, Ys - 2),
                                bs = 0;
                              for (ps = 0; gs > ps; ++ps) {
                                var Ws = Us - is + ps + 32768 & 32767,
                                  Xs = Ws - Ms[Ws] + 32768 & 32767;
                                Xs > bs && (bs = Xs, us = Ws)
                              }
                            }
                          }
                          is += (rs = us) - (us = Ms[rs]) + 32768 & 32767
                        }
                      if (qs) {
                        cs[Zs++] = 268435456 | YK[xs] << 18 | gK[qs];
                        var Rs = 31 & YK[xs],
                          Ps = 31 & gK[qs];
                        hs += mK[Rs] + iK[Ps], ++Gs[257 + Rs], ++Cs[Ps], Ls = Us + xs, ++ks
                      } else cs[Zs++] = ss[Us], ++Gs[ss[Us]]
                    }
                  }
                  vs = Ul(ss, Fs, Ds, cs, Gs, Cs, hs, Zs, ds, Us - ds, vs)
                }
              return fl(ls, 0, Ts + Ql(vs) + 8)
            }(Ds = ss, null == (Ks = Qs).level ? 6 : Ks.level, null == Ks.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Ds.length)))) : 12 + Ks.mem, ls, 0, !0)),
            vs = Fs.length;
          return function(ss, Qs) {
            var fs = Qs.filename;
            if (ss[0] = 31, ss[1] = 139, ss[2] = 8, ss[8] = 2 > Qs.level ? 4 : 9 == Qs.level ? 2 : 0, ss[9] = 3, 0 != Qs.mtime && Bl(ss, 4, Math.floor(new Date(Qs.mtime || Date.now()) / 1e3)), fs) {
              ss[3] = 8;
              for (var Ts = 0; fs.length >= Ts; ++Ts) ss[Ts + 10] = fs.charCodeAt(Ts)
            }
          }(Fs, Qs), Bl(Fs, vs - 8, fs.d()), Bl(Fs, vs - 4, Ts), Fs
        }(function(ss) {
          var Qs = ss.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ss);
          for (var fs = new pK(ss.length + (ss.length >>> 1)), Ts = 0, ws = function(ss) {
              fs[Ts++] = ss
            }, Ds = 0; Qs > Ds; ++Ds) {
            if (Ts + 5 > fs.length) {
              var Ks = new pK(Ts + 8 + (Qs - Ds << 1));
              Ks.set(fs), fs = Ks
            }
            var ls = ss.charCodeAt(Ds);
            128 > ls ? ws(ls) : 2048 > ls ? (ws(192 | ls >>> 6), ws(128 | 63 & ls)) : ls > 55295 && 57344 > ls ? (ws(240 | (ls = 65536 + (1047552 & ls) | 1023 & ss.charCodeAt(++Ds)) >>> 18), ws(128 | ls >>> 12 & 63), ws(128 | ls >>> 6 & 63), ws(128 | 63 & ls)) : (ws(224 | ls >>> 12), ws(128 | ls >>> 6 & 63), ws(128 | 63 & ls))
          }
          return fl(fs, 0, Ts)
        }(UF(ss))), !0)
      }

      function aF(ss) {
        return BF.apply(this, arguments)
      }

      function BF() {
        return BF = Ds((function*(ss) {
          const Qs = yield function(ss) {
            return Jw.apply(this, arguments)
          }(UF(ss), el.DEBUG, {
            rethrow: !0
          });
          return Ol(new Uint8Array(yield Qs.arrayBuffer()), !0)
        })), BF.apply(this, arguments)
      }
      let OF, AF;
      const MF = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let yF = !1;

      function eF(ss) {
        var Qs;
        return aw(ss) && 0 === ss.length ? (OF = null !== (Qs = OF) && void 0 !== Qs ? Qs : HF([]), OF) : HF(ss)
      }

      function nF(ss) {
        return NF.apply(this, arguments)
      }

      function NF() {
        return (NF = Ds((function*(ss) {
          var Qs;
          return aw(ss) && 0 === ss.length ? OF || (AF = null !== (Qs = AF) && void 0 !== Qs ? Qs : aF([]).then((ss => (OF = ss, ss))).catch((ss => {
            throw OF = void 0, AF = void 0, ss
          })), AF) : aF(ss)
        }))).apply(this, arguments)
      }

      function cF(ss) {
        return MF && !yF && function(ss) {
          return 2 === ss.type || 3 === ss.type && (0 === ss.data.source || 8 === ss.data.source)
        }(ss)
      }

      function GF(ss) {
        return {
          event: ss,
          size: uK(ss)
        }
      }

      function jF(ss, Qs) {
        return Ts(Ts({}, ss), {}, {
          data: Qs,
          cv: "2024-10"
        })
      }

      function CF(ss, Qs) {
        return Ts(Ts({}, ss), {}, {
          cv: "2024-10",
          data: Ts(Ts({}, ss.data), Qs)
        })
      }

      function kF(ss) {
        try {
          if (2 === ss.type) return GF(jF(ss, HF(ss.data)));
          if (3 === ss.type && 0 === ss.data.source) return GF(CF(ss, {
            texts: eF(ss.data.texts),
            attributes: eF(ss.data.attributes),
            removes: eF(ss.data.removes),
            adds: eF(ss.data.adds)
          }));
          if (3 === ss.type && 8 === ss.data.source) return GF(CF(ss, {
            adds: ss.data.adds ? HF(ss.data.adds) : void 0,
            removes: ss.data.removes ? HF(ss.data.removes) : void 0
          }))
        } catch (ss) {
          DF.warn("could not compress event - will use uncompressed event", ss)
        }
        return {
          event: ss,
          size: rK(ss)
        }
      }

      function hF() {
        return (hF = Ds((function*(ss) {
          try {
            if (2 === ss.type) return GF(jF(ss, yield aF(ss.data)));
            if (3 === ss.type && 0 === ss.data.source) {
              const [Qs, fs, Ts, ws] = yield Promise.all([nF(ss.data.texts), nF(ss.data.attributes), nF(ss.data.removes), nF(ss.data.adds)]);
              return GF(CF(ss, {
                texts: Qs,
                attributes: fs,
                removes: Ts,
                adds: ws
              }))
            }
            if (3 === ss.type && 8 === ss.data.source) {
              const [Qs, fs] = yield Promise.all([ss.data.adds ? aF(ss.data.adds) : void 0, ss.data.removes ? aF(ss.data.removes) : void 0]);
              return GF(CF(ss, {
                adds: Qs,
                removes: fs
              }))
            }
          } catch (Qs) {
            return (ss => {
              if (!ss || "object" != typeof ss) return !1;
              const Qs = "name" in ss ? String(ss.name) : "";
              return (ss => !(!ss || "object" != typeof ss) && "NotReadableError" === ("name" in ss ? String(ss.name) : ""))(ss) || Qs === hw
            })(Qs) && (yF = !0), DF.warn("could not compress event asynchronously - trying synchronous compression", Qs), kF(ss)
          }
          return {
            event: ss,
            size: rK(ss)
          }
        }))).apply(this, arguments)
      }

      function ZF(ss, Qs) {
        return 5 === ss.type && ss.data.tag === Qs
      }

      function LF(ss) {
        return ZF(ss, "sessionIdle")
      }

      function dF(ss) {
        return ZF(ss, "$session_ending")
      }

      function tF(ss) {
        return ZF(ss, "$session_starting")
      }
      var JF = class {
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
          return Ll(this._instance.get_property(gD), this.sessionId)
        }
        get zt() {
          var ss;
          const Qs = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.sampleRate;
          return nw(Qs) ? Qs : null
        }
        get ie() {
          var ss, Qs;
          return null !== (ss = null === (Qs = this.re) || void 0 === Qs ? void 0 : Qs.getMinimumDuration(this.sessionId)) && void 0 !== ss ? ss : null
        }
        constructor(ss, Qs) {
          this._instance = ss, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (ss, Qs, fs) => {
            var Ts, ws, Ds, Ks;
            if (!fs) return;
            if (ss === this.Xt && Qs === this.je) return;
            const ls = !fs.noSessionId && (fs.activityTimeout || fs.sessionPastMaximumLength),
              Fs = this.Xt,
              vs = this.je;
            var Us;
            if (ls && this.Vt("$session_ending", {
                currentSessionId: Fs,
                currentWindowId: vs,
                nextSessionId: ss,
                nextWindowId: Qs,
                changeReason: fs,
                lastActivityTimestamp: this.le,
                flushed_size: null === (Us = this.Be) || void 0 === Us ? void 0 : Us.currentTrackedSize(Fs)
              }), null === (Ts = this._instance.persistence) || void 0 === Ts || Ts.unregister("$debug_first_full_snapshot_timestamp"), null === (ws = FF()) || void 0 === ws || null === (Ds = ws.resetMaxDepthState) || void 0 === Ds || Ds.call(ws), this.Vt("$session_id_change", {
                sessionId: ss,
                windowId: Qs,
                changeReason: fs
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === ss && this.je === Qs)) {
              const Qs = this.Xt !== ss && !1 !== this.de;
              this.de = "unknown", this.He(Qs)
            }
            ls && this.Vt("$session_starting", {
              previousSessionId: Fs,
              previousWindowId: vs,
              nextSessionId: ss,
              nextWindowId: Qs,
              changeReason: fs,
              lastActivityTimestamp: this.le
            }), null === (Ks = this.re) || void 0 === Ks || Ks.makeSamplingDecisions(ss)
          }, this.Ue = !1, this.We = () => {
            var ss;
            return (null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var ss, Qs;
            if (0 === this.Rt.data.length) return null;
            const fs = null === (ss = this.Rt.data[0]) || void 0 === ss ? void 0 : ss.timestamp,
              Ts = null === (Qs = this.Rt.data[this.Rt.data.length - 1]) || void 0 === Qs ? void 0 : Qs.timestamp;
            return nw(fs) && nw(Ts) ? Ts - fs : null
          }, this.Ge = () => {
            var ss, Qs;
            const fs = this.ie;
            if (!nw(fs)) return !1;
            if (null === (ss = null === (Qs = this._instance.config.session_recording) || void 0 === Qs ? void 0 : Qs.strictMinimumDuration) || void 0 === ss || !ss) {
              const ss = this.Qe;
              return nw(ss) && ss >= 0 && fs > ss
            }
            if (this.We()) return !1;
            const Ts = this.Ve();
            return !!yw(Ts) || fs > Ts || (null === (ws = this._instance.persistence) || void 0 === ws || ws.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var ws
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == Dw ? void 0 : Dw.visibilityState) && ("visible" === Dw.visibilityState && (this.Je = !0), this.Vt("window " + Dw.visibilityState, {}))
          }, this.Je = null == Qs || Qs;
          const {
            sessionId: fs,
            windowId: Ts,
            sessionStartTimestamp: ws
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = fs, this.je = Ts, this._sessionStartTimestamp = ws, this.et = new hK(this._instance), this.Y = new kK(this._instance), this.tt = new ZK(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || DF.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new nl(this._instance)
        }
        setDocumentWasEverVisible(ss) {
          ss && (this.Je = !0)
        }
        get ln() {
          var ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs;
          const vs = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.masking,
            Us = {
              maskAllInputs: null === (Qs = this._instance.config.session_recording) || void 0 === Qs ? void 0 : Qs.maskAllInputs,
              maskTextSelector: null === (fs = this._instance.config.session_recording) || void 0 === fs ? void 0 : fs.maskTextSelector,
              blockSelector: null === (Ts = this._instance.config.session_recording) || void 0 === Ts ? void 0 : Ts.blockSelector,
              maskAllElementAttributes: null === (ws = this._instance.config.session_recording) || void 0 === ws ? void 0 : ws.maskAllElementAttributes
            },
            Hs = null !== (Ds = null == Us ? void 0 : Us.maskAllInputs) && void 0 !== Ds ? Ds : null == vs ? void 0 : vs.maskAllInputs,
            as = null !== (Ks = null == Us ? void 0 : Us.maskTextSelector) && void 0 !== Ks ? Ks : null == vs ? void 0 : vs.maskTextSelector,
            Bs = null !== (ls = null == Us ? void 0 : Us.blockSelector) && void 0 !== ls ? ls : null == vs ? void 0 : vs.blockSelector,
            Os = null !== (Fs = null == Us ? void 0 : Us.maskAllElementAttributes) && void 0 !== Fs ? Fs : null == vs ? void 0 : vs.maskAllElementAttributes;
          return Aw(Hs) && Aw(as) && Aw(Bs) && Aw(Os) ? void 0 : {
            maskAllInputs: null == Hs || Hs,
            maskTextSelector: as,
            blockSelector: Bs,
            maskAllElementAttributes: Os
          }
        }
        un() {
          var ss;
          if (this.xe) return;
          const Qs = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.masking;
          if (ew(Qs)) return;
          const fs = this._instance.config.session_recording,
            Ts = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((ss => {
              const Ts = null == fs ? void 0 : fs[ss],
                ws = Qs[ss];
              return !Aw(Ts) && Ts !== ws
            }));
          0 !== Ts.length && (this.xe = !0, DF.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + Ts.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == fs ? void 0 : fs.maskAllInputs,
              maskTextSelector: null == fs ? void 0 : fs.maskTextSelector,
              blockSelector: null == fs ? void 0 : fs.blockSelector,
              maskAllElementAttributes: null == fs ? void 0 : fs.maskAllElementAttributes
            },
            project: Qs
          }))
        }
        get cn() {
          var ss;
          return jw(null === (ss = this._instance.config.session_recording.canvasCapture) || void 0 === ss ? void 0 : ss.resolutionScale, .1, 1, xw("canvas recording resolution scale"), 1)
        }
        get dn() {
          var ss, Qs, fs, Ts, ws, Ds, Ks;
          const ls = this._instance.config.session_recording.captureCanvas,
            Fs = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.canvasRecording,
            vs = null !== (Qs = null !== (fs = null == ls ? void 0 : ls.recordCanvas) && void 0 !== fs ? fs : null == Fs ? void 0 : Fs.enabled) && void 0 !== Qs && Qs,
            Us = null !== (Ts = null !== (ws = null == ls ? void 0 : ls.canvasFps) && void 0 !== ws ? ws : null == Fs ? void 0 : Fs.fps) && void 0 !== Ts ? Ts : 4;
          let Hs = null !== (Ds = null !== (Ks = null == ls ? void 0 : ls.canvasQuality) && void 0 !== Ks ? Ks : null == Fs ? void 0 : Fs.quality) && void 0 !== Ds ? Ds : .4;
          if ("string" == typeof Hs) {
            const ss = parseFloat(Hs);
            Hs = isNaN(ss) ? .4 : ss
          }
          return {
            enabled: vs,
            fps: jw(Us, 0, 12, xw("canvas recording fps"), 4),
            quality: jw(Hs, 0, 1, xw("canvas recording quality"), .4)
          }
        }
        get hn() {
          var ss;
          const Qs = !!(null === (ss = this.ne) || void 0 === ss ? void 0 : ss.consoleLogRecordingEnabled),
            fs = this._instance.config.enable_recording_console_log;
          return null != fs ? fs : Qs
        }
        get DH() {
          var ss, Qs, fs;
          const Ts = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.networkPayloadCapture,
            ws = {
              recordHeaders: null === (Qs = this._instance.config.session_recording) || void 0 === Qs ? void 0 : Qs.recordHeaders,
              recordBody: null === (fs = this._instance.config.session_recording) || void 0 === fs ? void 0 : fs.recordBody
            },
            Ds = (null == ws ? void 0 : ws.recordHeaders) || (null == Ts ? void 0 : Ts.recordHeaders),
            Ks = (null == ws ? void 0 : ws.recordBody) || (null == Ts ? void 0 : Ts.recordBody),
            ls = wF(this._instance.config.capture_performance),
            Fs = wF(null == Ts ? void 0 : Ts.capturePerformance),
            vs = !!(Nw(ls) ? ls : Fs);
          return Ds || Ks || vs ? {
            recordHeaders: Ds,
            recordBody: Ks,
            recordPerformance: vs
          } : void 0
        }
        vn() {
          var ss, Qs;
          const fs = [],
            ws = null === (ss = Fw.__PosthogExtensions__) || void 0 === ss || null === (ss = ss.rrwebPlugins) || void 0 === ss ? void 0 : ss.getRecordConsolePlugin;
          ws && this.hn && fs.push(ws());
          const Ds = null === (Qs = Fw.__PosthogExtensions__) || void 0 === Qs || null === (Qs = Qs.rrwebPlugins) || void 0 === Qs ? void 0 : Qs.getRecordNetworkPlugin;
          if (this.DH && Bw(Ds))
            if (!iw.includes(Kw.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const ss = Bw(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              fs.push(Ds(Ts(Ts({}, ((ss, Qs, fs) => {
                const ws = {
                    payloadSizeLimitBytes: wD.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...wD.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...Qs.payloadHostDenyList || [], ...wD.payloadHostDenyList]
                  },
                  Ds = !1 !== ss.session_recording.recordHeaders && Qs.recordHeaders,
                  Ks = !1 !== ss.session_recording.recordBody && Qs.recordBody,
                  ls = !1 !== ss.capture_performance && Qs.recordPerformance,
                  Fs = (ss => {
                    const Qs = TD(ss);
                    return ss => ((null == ss ? void 0 : ss.requestBody) && (ss.requestBody = UD(ss.requestBody, ss.requestHeaders, Qs, "Request")), (null == ss ? void 0 : ss.responseBody) && (ss.responseBody = UD(ss.responseBody, ss.responseHeaders, Qs, "Response")), ss)
                  })(ws),
                  vs = Qs => {
                    return Fs(((ss, Qs, fs) => {
                      var Ts;
                      if (null == fs ? void 0 : fs(ss.name)) return;
                      const ws = Vw(ss.name);
                      let Ds = 0 === Qs.indexOf("http") ? null === (Ts = Vw(Qs)) || void 0 === Ts ? void 0 : Ts.pathname : Qs;
                      "/" === Ds && (Ds = "");
                      const Ks = null == ws ? void 0 : ws.pathname.replace(Ds || "", "");
                      return ws && Ks && vD.some((ss => 0 === Ks.indexOf(ss))) ? void 0 : ss
                    })((FD((Ts = Qs).requestHeaders), FD(Ts.responseHeaders), Ts), ss.api_host, fs));
                    var Ts
                  },
                  Us = Bw(ss.session_recording.maskNetworkRequestFn);
                return Us && Bw(ss.session_recording.maskCapturedNetworkRequestFn) ? pw.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : Us && (ss.session_recording.maskCapturedNetworkRequestFn = Qs => {
                  const fs = ss.session_recording.maskNetworkRequestFn({
                    url: Qs.name
                  });
                  return !fs && Qs.isInitial ? fs : Ts(Ts({}, Qs), {}, {
                    name: null == fs ? void 0 : fs.url
                  })
                }), ws.maskRequestFn = Bw(ss.session_recording.maskCapturedNetworkRequestFn) ? Qs => {
                  var fs, Ts;
                  const ws = vs(Qs);
                  if (!ws) return;
                  const Ds = ws.isInitial ? {
                      name: "",
                      entryType: ws.entryType,
                      startTime: ws.startTime,
                      duration: ws.duration,
                      endTime: ws.endTime,
                      timeOrigin: ws.timeOrigin,
                      timestamp: ws.timestamp,
                      isInitial: !0
                    } : void 0,
                    Ks = null === (fs = (Ts = ss.session_recording).maskCapturedNetworkRequestFn) || void 0 === fs ? void 0 : fs.call(Ts, ws);
                  return ew(Ks) && Ds ? (aD.add(Ds), Ds) : null != Ks ? Ks : void 0
                } : ss => function(ss) {
                  if (!Aw(ss)) return ss.requestBody = HD(ss.requestBody, "Request"), ss.responseBody = HD(ss.responseBody, "Response"), ss
                }(vs(ss)), Ts(Ts(Ts({}, wD), ws), {}, {
                  recordHeaders: Ds,
                  recordBody: Ks,
                  recordPerformance: ls,
                  recordInitialRequests: ls,
                  streamNetworkBody: !0 === ss.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.DH, ss)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else DF.info("NetworkCapture not started because we are on localhost.");
          return fs
        }
        pn(ss) {
          return this._instance.config.disable_capture_url_hashes ? kw(ss) : ss
        }
        mn(ss) {
          const Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? kw(ss) : this.pn(ss),
            fs = this._instance.config.mask_personal_data_properties ? [...Jl, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(ss, Qs) {
            if (!ss || !Qs || !Qs.length) return ss;
            const fs = ss.split("#"),
              Ts = fs[1],
              ws = (fs[0] || "").split("?"),
              Ds = ws[1],
              Ks = ws[0],
              ls = (Ds || "").split("&"),
              Fs = [];
            for (let Us = 0; ls.length > Us; Us++) {
              const ss = ls[Us].split("=");
              aw(ss) && (Qs.includes(ss[0]) ? Fs.push(ss[0] + "=<masked>") : Fs.push(ls[Us]))
            }
            let vs = Ks;
            return null != Ds && (vs += "?" + Fs.join("&")), null != Ts && (vs += "#" + Ts), vs
          }(Qs, fs))
        }
        gn(ss) {
          const Qs = this._instance.config.session_recording;
          if (Qs.maskCapturedNetworkRequestFn) {
            var fs;
            const Ts = Qs.maskCapturedNetworkRequestFn({
              name: ss
            });
            return null !== (fs = null == Ts ? void 0 : Ts.name) && void 0 !== fs ? fs : null == Ts ? void 0 : Ts.url
          }
          if (Qs.maskNetworkRequestFn) {
            const fs = Qs.maskNetworkRequestFn({
              url: ss
            });
            return null == fs ? void 0 : fs.url
          }
          return ss
        }
        yn(ss) {
          try {
            return ss.rrwebMethod(), !0
          } catch (Qs) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: ss.enqueuedAt || Date.now(),
              attempt: ss.attempt + 1,
              rrwebMethod: ss.rrwebMethod
            }) : DF.warn("could not emit queued rrweb event.", Qs, ss), !1
          }
        }
        Vt(ss, Qs) {
          return this.yn(lF((() => vF().addCustomEvent(ss, Qs))))
        }
        bn() {
          var ss;
          return this.ae && !0 === (null === (ss = this._instance.config.session_recording) || void 0 === ss ? void 0 : ss.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(ss) {
          if (!this.bn()) return !1;
          try {
            const Qs = vF();
            return !!Qs && (Qs.addCustomEvent("$json_ld", ss), this.bn())
          } catch (ss) {
            return !1
          }
        }
        kn() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var Qs;
            return null === (Qs = this._n) || void 0 === Qs ? void 0 : Qs.scan(ss)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !Tw) return;
            const ss = new URL(Tw.location.href),
              Qs = this.mn(ss.origin + ss.pathname + ss.search);
            this.xn !== Qs && (this.xn = Qs, this.Vt("$url_changed", {
              href: Qs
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
          return this.yn(lF((() => vF().takeFullSnapshot())))
        }
        get In() {
          var ss, Qs, fs;
          if ((null === (ss = this.re) || void 0 === ss ? void 0 : ss.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var Ts;
            const ss = null === (Ts = this._instance.config.session_recording) || void 0 === Ts ? void 0 : Ts.trigger_pending_buffer_interval_millis;
            return nw(ss) && Number.isFinite(ss) && ss >= 1e3 && 36e5 >= ss ? ss : 6e4
          }
          return null !== (Qs = null === (fs = this._instance.config.session_recording) || void 0 === fs ? void 0 : fs.full_snapshot_interval_millis) && void 0 !== Qs ? Qs : 3e5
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
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (ss = this._n) || void 0 === ss || ss.scan(), clearInterval(this.Tn), DF.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var ss;
          this.Y.urlBlocked && (null === (ss = this._n) || void 0 === ss || ss.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), DF.info("recording resumed"))
        }
        $n(ss, Qs) {
          var fs;
          if ("event" === ss && this.Rn(), !this.ue && (null === (fs = this.re) || void 0 === fs ? void 0 : fs.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var Ts, ws;
              const fs = "url" === ss ? bD : WD;
              null === (Ts = this._instance.persistence) || void 0 === Ts || Ts.register({
                [fs]: this.sessionId
              }), null === (ws = this.re) || void 0 === ws || ws.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(ss + "_trigger_matched", {
                ["url" === ss ? "matchedUrl" : "matchedEvent"]: Qs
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
          let Qs;
          try {
            Qs = Ow(ss) ? ss : JSON.parse(ss)
          } catch (ss) {
            return void DF.warn("persisted remote config for session recording is invalid and will be ignored", ss)
          }
          if (!this.isStarted && !this.Ue) {
            var fs;
            const Ts = null !== (fs = Qs.cache_timestamp) && void 0 !== fs ? fs : Date.now();
            if (Date.now() - Ts > 36e5) return void DF.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: Ts,
              persistedConfig: ss
            })
          }
          return Qs
        }
        On(ss, Qs, fs) {
          this._instance.get_property(ss) && (Qs(), fs())
        }
        start(ss) {
          var Qs, fs;
          const Ts = this.ne;
          if (!Ts) return void DF.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const ss = !1 !== this.de && !this.we;
            this.Ke(ss ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = ss, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: ws,
            windowId: Ds,
            sessionStartTimestamp: Ks
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = ws, this.je = Ds, this._sessionStartTimestamp = Ks, this.Ln(), null === (Qs = this._instance.persistence) || void 0 === Qs || Qs.unregister("$debug_first_full_snapshot_timestamp"), (null == Ts ? void 0 : Ts.endpoint) && (this.oe = null == Ts ? void 0 : Ts.endpoint), this.re = 2 === (null == Ts ? void 0 : Ts.version) && (null == Ts ? void 0 : Ts.triggerGroups) && Ts.triggerGroups.length > 0 ? new tl(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new dl(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(Ts), null === (fs = this.Wt) || void 0 === fs || fs.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((ss, Qs) => this.$n(ss, Qs))), this.On(VD, (() => {
            this.overrideSampling()
          }), (() => {
            var ss;
            return null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.unregister(VD)
          })), this.On(ED, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var ss;
            return null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.unregister(ED)
          })), this.On(YD, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var ss;
            return null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.unregister(YD)
          })), this.On(zD, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var ss;
            return null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.unregister(zD)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (mw(Tw, "beforeunload", this.Ze), mw(Tw, "pagehide", this.en), mw(Tw, "offline", this.nn), mw(Tw, "online", this.rn), mw(Dw, "visibilitychange", this.sn), !this.De && Bw(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && Bw(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((ss, Qs, fs) => {
              var Ts;
              null === (Ts = this.Ne) || void 0 === Ts || Ts.call(this), this.Ne = void 0, this.qe(ss, Qs, fs)
            }))
          })) : Bw(this.Yt.on) || DF.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), ew(this.Le) && (this.Le = this._instance.on("eventCaptured", (ss => {
            try {
              if ("$pageview" === ss.event) {
                const Qs = (null == ss ? void 0 : ss.properties.$current_url) ? this.mn(ss.properties.$current_url) : "";
                if (!Qs) return;
                this.Vt("$pageview", {
                  href: Qs
                })
              }
            } catch (ss) {
              DF.error("Could not add $pageview to rrweb session", ss)
            }
          }))), "active" === this.status && this.qt(ss || "recording_initialized"))
        }
        Fn() {
          var ss, Qs, fs, Ts, ws, Ds;
          null == Tw || Tw.removeEventListener("beforeunload", this.Ze), null == Tw || Tw.removeEventListener("pagehide", this.en), null == Tw || Tw.removeEventListener("offline", this.nn), null == Tw || Tw.removeEventListener("online", this.rn), null == Dw || Dw.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (ss = this.Le) || void 0 === ss || ss.call(this), this.Le = void 0, null === (Qs = this.Wt) || void 0 === Qs || Qs.call(this), this.Wt = void 0, null === (fs = this.De) || void 0 === fs || fs.call(this), this.De = void 0, null === (Ts = this.Fe) || void 0 === Ts || Ts.call(this), this.Fe = void 0, null === (ws = this.Ne) || void 0 === ws || ws.call(this), this.Ne = void 0, null === (Ds = this.re) || void 0 === Ds || Ds.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var ss, Qs;
          null === (ss = this.Bn) || void 0 === ss || ss.stop(), this.ce = [], null === (Qs = this._n) || void 0 === Qs || Qs.stop(), this._n = void 0, this.ae = !1;
          try {
            var fs;
            null === (fs = this.se) || void 0 === fs || fs.call(this)
          } catch (ss) {
            DF.warn("could not stop rrweb", ss)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const ss = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            ss === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), DF.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), DF.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), DF.info("stopped")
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
            var Qs, fs;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (Qs = FF()) || void 0 === Qs || null === (fs = Qs.resetSnapshotCostState) || void 0 === fs || fs.call(Qs), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(ss ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(ss) {
          let {
            preserveLogDedup: Qs = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !Aw(ss), this.Hn = ss, Aw(ss)) return void(Qs || (this.Vn = void 0));
          if (this.Ue) return;
          const fs = `${this.sessionId}:${ss}`;
          fs !== this.Vn && (this.Vn = fs, DF.info(`holding buffer: ${ss}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: ss = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, ss && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), DF.info("discarded")
        }
        Qn(ss, Qs, fs, Ts, ws) {
          if (-1 === fs) return this.me += 1, void DF.warn("could not stringify event - dropping it to keep the rest of the recording");
          const Ds = {
            $snapshot_bytes: fs,
            $snapshot_data: Qs,
            $session_id: Ts,
            $window_id: ws
          };
          "disabled" !== this.status ? (this.Zn(ss, Ts), this.Jn(Ds)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (ss) {
            this.Se || (this.Se = !0, DF.error("could not track full snapshot cost", ss))
          }
        }
        Xn() {
          var ss, Qs;
          const fs = null === (ss = FF()) || void 0 === ss || null === (Qs = ss.getLastSnapshotCost) || void 0 === Qs ? void 0 : Qs.call(ss);
          fs && fs !== this.Wn && (this.Wn = fs, 500 > fs.durationMs || DF.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(fs.durationMs),
            stylesheetMs: Math.round(fs.stylesheetMs),
            nodeCount: fs.nodeCount,
            cssRuleCount: fs.cssRuleCount,
            nonDeferrableCssRuleCount: fs.nonDeferrableCssRuleCount,
            deferredStylesheetCount: fs.deferredStylesheetCount
          }))
        }
        Zn(ss, Qs) {
          2 !== ss.type ? 3 === ss.type && (Aw(this.Te) || this.Te === Qs || this.Re === Qs || (this.Re = Qs, DF.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: Qs
          }), this.jt())) : this.Te = Qs
        }
        Yn(ss) {
          ss.counted && ss.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), ss.counted = !1, this.Ae = this.Ae.filter((Qs => Qs !== ss))
        }
        ti(ss, Qs, fs) {
          ss.processed || ss.generation !== this.Oe || (ss.processed = !0, this.Qn(ss.event, Qs, fs, ss.targetSessionId, ss.targetWindowId))
        }
        ei(ss) {
          try {
            let Qs, fs = ss.event;
            if (ss.compressionEnabled) try {
              ({
                event: fs,
                size: Qs
              } = kF(ss.event))
            } catch (ss) {
              DF.warn("could not process queued compression event - will use uncompressed event", ss)
            }
            Aw(Qs) && (Qs = rK(ss.event));
            try {
              this.ti(ss, fs, Qs)
            } catch (ss) {
              DF.warn("could not capture queued compression event", ss)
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
              DF.warn("could not drain queued compression event", ss)
            }
          }))
        }
        ni(ss, Qs, fs, Ts) {
          var ws = this;
          const Ks = {
            event: ss,
            compressionEnabled: Qs,
            targetSessionId: fs,
            targetWindowId: Ts,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(Ks), this.$e += 1;
          const ls = (Fs = Ds((function*() {
            try {
              if (Ks.processed) return;
              let fs, Ts;
              try {
                const ws = Qs ? cF(ss) ? yield function(ss) {
                  return hF.apply(this, arguments)
                }(ss): kF(ss): {
                  event: ss,
                  size: rK(ss)
                };
                fs = ws.event, Ts = ws.size
              } catch (Qs) {
                DF.warn("could not process queued compression event - will use uncompressed event", Qs), fs = ss, Ts = rK(ss)
              }
              ws.ti(Ks, fs, Ts)
            } finally {
              ws.Yn(Ks)
            }
          })), function() {
            return Fs.apply(this, arguments)
          });
          var Fs;
          this.jn = this.jn ? this.jn.catch((() => {})).then(ls) : ls()
        }
        onRRwebEmit(ss) {
          var Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs, as;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !ss || !Ow(ss)) return;
          if (4 === ss.type) {
            const Qs = this.mn(ss.data.href);
            if (this.xn = Qs, !Qs) return;
            ss.data.href = Qs
          } else this.Sn();
          if (null === (Qs = this.re) || void 0 === Qs || Qs.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((ss, Qs) => this.$n(ss, Qs))), this.Y.urlBlocked && (5 !== (Us = ss).type || "recording paused" !== Us.data.tag)) return;
          2 === ss.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (Hs = this.Bn) || void 0 === Hs || Hs.reset(), null === (as = this._instance.persistence) || void 0 === as || as.register_once({
            $debug_first_full_snapshot_timestamp: ss.timestamp
          }, void 0));
          const Bs = 2 === ss.type && (null === (fs = this.re) || void 0 === fs ? void 0 : fs.hasPendingTriggers(this.sessionId));
          Bs && this.ii();
          const Os = this.Bn ? this.Bn.throttleMutations(ss) : ss;
          if (!Os) return void(!0 === this.de && this.he++);
          const As = function(ss) {
              const Qs = ss;
              if (Qs && Ow(Qs) && 6 === Qs.type && Ow(Qs.data) && "rrweb/console@1" === Qs.data.plugin) {
                Qs.data.payload.payload.length > 10 && (Qs.data.payload.payload = Qs.data.payload.payload.slice(0, 10), Qs.data.payload.payload.push("...[truncated]"));
                const fs = [];
                for (let ss = 0; Qs.data.payload.payload.length > ss; ss++) fs.push(Qs.data.payload.payload[ss] && Qs.data.payload.payload[ss].length > 2e3 ? Qs.data.payload.payload[ss].slice(0, 2e3) + "...[truncated]" : Qs.data.payload.payload[ss]);
                return Qs.data.payload.payload = fs, ss
              }
              return ss
            }(Os),
            Ms = function(ss) {
              return dF(ss) ? ss.data.payload : null
            }(As),
            ys = function(ss) {
              return tF(ss) ? ss.data.payload : null
            }(As),
            es = function(ss) {
              return LF(ss) ? ss.data.payload : null
            }(As);
          Ms || ys ? (null == Ms ? void 0 : Ms.lastActivityTimestamp) && (As.timestamp = Ms.lastActivityTimestamp) : (null == es ? void 0 : es.sessionId) || this.ri(As);
          const ns = null !== (Ts = null !== (ws = null !== (Ds = null == Ms ? void 0 : Ms.currentSessionId) && void 0 !== Ds ? Ds : null == ys ? void 0 : ys.nextSessionId) && void 0 !== ws ? ws : null == es ? void 0 : es.sessionId) && void 0 !== Ts ? Ts : this.Xt,
            Ns = null !== (Ks = null !== (ls = null !== (Fs = null == Ms ? void 0 : Ms.currentWindowId) && void 0 !== Fs ? Fs : null == ys ? void 0 : ys.nextWindowId) && void 0 !== ls ? ls : null == es ? void 0 : es.windowId) && void 0 !== Ks ? Ks : this.je;
          if (!0 === this.de && ! function(ss) {
              return LF(ss) || dF(ss) || tF(ss)
            }(As)) return void(function(ss) {
            return 2 === ss.type || 4 === ss.type || 3 === ss.type && 9 !== ss.data.source
          }(As) && this.he++);
          2 === As.type && (this.he = 0), es && (As.timestamp = es.lastActivityTimestamp + es.threshold);
          const cs = this.ae;
          this.ae = !0, Bs ? this.kn(!0) : cs || this.kn();
          const Gs = null === (vs = this._instance.config.session_recording.compress_events) || void 0 === vs || vs;
          if (5 === As.type && "$json_ld" === As.data.tag) {
            let Qs;
            try {
              Qs = Tw ? this.mn(Tw.location.href) : void 0
            } catch (ss) {}
            As.data.href = Qs
          }
          if (this.$e > 0 || Gs && cF(As)) return void this.ni(As, Gs, ns, Ns);
          const {
            event: Cs,
            size: ks
          } = Gs ? kF(As) : {
            event: As,
            size: rK(As)
          };
          this.Qn(As, Cs, ks, ns, Ns)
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
          }) : FK
        }
        log(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var fs;
          null === (fs = this._instance.sessionRecording) || void 0 === fs || fs.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: Qs,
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
            const Qs = null == Tw || null === (ss = Tw.location) || void 0 === ss ? void 0 : ss.href;
            if (!Qs) return;
            const fs = this.mn(Qs);
            if (!fs) return;
            return new URL(fs).hostname || void 0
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((ss => 5 === (null == ss ? void 0 : ss.type) && !dF(ss) && !tF(ss)))
        }
        li() {
          var ss, Qs;
          return null !== (ss = null === (Qs = this.re) || void 0 === Qs ? void 0 : Qs.getPendingTriggerConditions(this.sessionId)) && void 0 !== ss ? ss : []
        }
        ui(ss) {
          if ("buffering" !== ss) return Aw(this.ci) || this._instance.register_for_session({
            [QK]: []
          }), void(this.ci = void 0);
          const Qs = this.li();
          if (0 === Qs.length) return Aw(this.ci) || this._instance.register_for_session({
            [QK]: []
          }), void(this.ci = void 0);
          const fs = Qs.join(", "),
            Ts = `${this.sessionId}:${fs}`;
          Ts !== this.ci && (this.ci = Ts, this._instance.register_for_session({
            [QK]: Qs
          }), DF.info(`buffering: ${fs}`))
        }
        di() {
          var ss;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.hi) && yl.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, yl.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const ss = yl.Dt(this.an);
          yl.Pt(this.an), Ow(ss) && aw(ss.data) && 0 !== ss.data.length && aw(ss.sizes) && ss.sizes.length === ss.data.length && nw(ss.size) && ss.sessionId === this.Xt && ss.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = ss))
        }
        Ye() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var Qs;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (ss && this.fi(), this.Rt);
          const fs = this.Rt;
          null === (Qs = this.re) || void 0 === Qs || Qs.ensureSamplingDecision(this.sessionId);
          const ws = this.Ge(),
            Ds = this.status;
          if (this.ui(Ds), "buffering" === Ds || "paused" === Ds || "disabled" === Ds || ws) return !ss || "active" !== Ds && "sampled" !== Ds || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== fs) return this.Rt;
          if (fs.data.length > 0) {
            var Ks;
            const ss = this.oi();
            IK(fs).forEach((Qs => {
              try {
                var fs;
                null === (fs = this.Be) || void 0 === fs || fs.trackSize(Qs.sessionId, Qs.size), this.mi(Ts(Ts(Ts(Ts({
                  $snapshot_bytes: Qs.size,
                  $snapshot_data: Qs.data,
                  $session_id: Qs.sessionId,
                  $window_id: Qs.windowId,
                  $lib: el.LIB_NAME,
                  $lib_version: el.LIB_VERSION,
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
                DF.warn("could not capture snapshot chunk - skipping it", ss)
              }
            })), Aw(this.pi) || (yl.Pt(this.an), this.pi = void 0), null === (Ks = this.re) || void 0 === Ks || Ks.onFlushComplete()
          }
          return this.tn()
        }
        Jn(ss) {
          var Qs;
          const fs = 2 + ((null === (Qs = this.Rt) || void 0 === Qs ? void 0 : Qs.data.length) || 0),
            Ts = ss.$session_id,
            ws = this.Rt.sessionId !== Ts;
          if (ws || !0 !== this.de && !this.ge && this.Rt.size + ss.$snapshot_bytes + fs > 943718.4) {
            const Qs = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== Qs) return;
            ws && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = Ts, this.Rt.windowId = ss.$window_id
          }
          this.ge && (this.be || this.Rt.size + ss.$snapshot_bytes + fs > 943718.4) ? this.be = !0 : (this.Rt.size += ss.$snapshot_bytes, this.Rt.data.push(ss.$snapshot_data), this.Rt.sizes.push(ss.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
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
          var ss, Qs;
          const fs = null === (ss = this.Rt) || void 0 === ss ? void 0 : ss.data[(null === (Qs = this.Rt) || void 0 === Qs ? void 0 : Qs.data.length) - 1];
          return fs ? fs.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let ss = -1;
          for (let Qs = this.Rt.data.length - 1; Qs >= 0; Qs--)
            if (4 === this.Rt.data[Qs].type) {
              ss = Qs;
              break
            } return 0 > ss ? this.tn() : (this.Rt.data = this.Rt.data.slice(ss), this.Rt.sizes = this.Rt.sizes.slice(ss), this.Rt.size = this.Rt.sizes.reduce(((ss, Qs) => ss + Qs), 0), this.Rt)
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
        qt(ss, Qs) {
          this._instance.register_for_session({
            [lK]: ss
          }), DF.info(ss.replace("_", " "), Qs), "session_id_changed" !== ss && this.Vt("$recording_started", Ts({
            reason: ss
          }, Qs))
        }
        gi(ss) {
          var Qs;
          return 3 === ss.type && -1 !== KF.indexOf(null === (Qs = ss.data) || void 0 === Qs ? void 0 : Qs.source)
        }
        ri(ss) {
          const Qs = this.gi(ss);
          Qs || !0 === this.de || ss.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: ss.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: fs,
            sessionId: Ts
          } = this.Yt.checkAndGetSessionAndWindowId(!Qs, ss.timestamp);
          let ws = !1;
          if (Qs && (this.le = ss.timestamp, this.de)) {
            const Qs = "unknown" === this.de;
            this.de = !1, Qs || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: ss.type
            }), ws = !0)
          }
          const Ds = this.Xt !== Ts,
            Ks = this.je !== fs;
          if (this.je = fs, this.Xt = Ts, Ds || Ks) {
            const ss = Ds && !1 !== this.de;
            ss && (this.de = "unknown"), this.He(ss)
          } else if (Qs && this.Rn(), ws) {
            var ls;
            const ss = ["sampled", "active"].includes(this.status) || (null === (ls = this.re) || void 0 === ls ? void 0 : ls.hasPendingTriggers(this.sessionId));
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
            [DK]: this.yi,
            [KK]: this._e
          }
        }
        get yi() {
          var ss, Qs, fs;
          return !!this.se && (null === (ss = null === (Qs = vF()) || void 0 === Qs || null === (fs = Qs.isRecording) || void 0 === fs ? void 0 : fs.call(Qs)) || void 0 === ss || ss)
        }
        Dn() {
          var ss;
          if (this.se) return;
          this._e = !0;
          const Qs = {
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
            fs = this._instance.config.session_recording;
          for (const [Us, Hs] of Object.entries(fs || {}))
            if (Us in Qs)
              if ("maskInputOptions" === Us) Qs.maskInputOptions = Ts({
                password: !0
              }, Hs);
              else if ("sampling" === Us) {
            const ss = null != Hs ? Hs : {},
              fs = {};
            Aw(ss.mousemove) || (fs.mousemove = ss.mousemove), Aw(ss.mouseInteraction) || (fs.mouseInteraction = ss.mouseInteraction), Qs.sampling = fs
          } else Qs[Us] = Hs;
          var ws, Ds, Ks, ls;
          !0 === (null == fs ? void 0 : fs.captureJsonLd) && !0 !== Qs.slimDOMOptions && "all" !== Qs.slimDOMOptions && (Qs.slimDOMOptions = Ts(Ts({}, Qs.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (Qs.recordCanvas = !0, Qs.sampling = Ts(Ts({}, Qs.sampling), {}, {
            canvas: this.dn.fps
          }), Qs.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, Qs.canvasResolutionScale = this.cn, Qs.canvasMasking = {
            configured: () => {
              var ss;
              return Bw(null === (ss = this._instance.config.session_recording) || void 0 === ss || null === (ss = ss.canvasCapture) || void 0 === ss ? void 0 : ss.maskRegionsFn)
            },
            regionsFn: ss => {
              var Qs;
              const fs = null === (Qs = this._instance.config.session_recording) || void 0 === Qs || null === (Qs = Qs.canvasCapture) || void 0 === Qs ? void 0 : Qs.maskRegionsFn;
              if (Bw(fs)) try {
                var Ts;
                return null !== (Ts = fs(ss)) && void 0 !== Ts ? Ts : null
              } catch (ss) {
                return this.Ie || (this.Ie = !0, DF.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", ss)), null
              }
            }
          }), this.ln && (Qs.maskAllInputs = null === (ws = this.ln.maskAllInputs) || void 0 === ws || ws, Qs.maskTextSelector = null !== (Ds = this.ln.maskTextSelector) && void 0 !== Ds ? Ds : void 0, Qs.blockSelector = null !== (Ks = this.ln.blockSelector) && void 0 !== Ks ? Ks : void 0, Qs.maskAllElementAttributes = null !== (ls = this.ln.maskAllElementAttributes) && void 0 !== ls && ls), Qs.maskAllElementAttributes && Qs.maskAttributeFn && (Qs.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, DF.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const Fs = vF();
          if (!Fs) return void DF.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (ss = this.Bn) && void 0 !== ss ? ss : new Al(Fs, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (ss, Qs) => {
              const fs = `Too many mutations on node '${ss}'. Rate limiting. This could be due to SVG animations or something similar`;
              DF.info(fs, {
                node: Qs
              }), this.log("[SessionRecording] " + fs, "warn")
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
          const vs = this.vn();
          if (this.se = Fs(Ts(Ts({
              emit: ss => {
                this.onRRwebEmit(ss)
              },
              plugins: vs,
              errorHandler: (ss, Qs) => "rrweb" === Qs && (this.Me || (this.Me = !0, DF.error("rrweb internal error - recording will continue but may be incomplete", ss)), !0)
            }, Qs), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void DF.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == fs ? void 0 : fs.captureJsonLd) && Dw && (null == Tw ? void 0 : Tw.MutationObserver) && !this._n && (this._n = function(ss, Qs, fs) {
            const Ts = new WeakMap,
              ws = fs.getCaptureState || (() => !0);
            let Ds = rl;
            const Ks = function(ss, Qs) {
                const fs = Qs.attributeFilter;
                return Qs.maskAllElementAttributes || Qs.maskAttributeFn || (null == fs ? void 0 : fs.length) && !fs.includes("id") ? pl : fs => {
                  const Ts = ss.getElementById(fs);
                  return !!Ts && "SCRIPT" !== Ts.nodeName && (!Qs.isRecordedElement || Qs.isRecordedElement(Ts)) && !fF(Ts, Qs.blockClass, Qs.blockSelector)
                }
              }(ss, fs),
              ls = Qs => {
                try {
                  const ls = ws();
                  if (!Ds || !1 === ls || !Qs.isConnected || Qs.ownerDocument !== ss || function(ss, Qs) {
                      return fF(ss, Qs.blockClass, Qs.blockSelector) || fF(ss, Qs.maskTextClass, Qs.maskTextSelector)
                    }(Qs, fs)) return;
                  const Fs = function(ss) {
                    let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pl,
                      fs = arguments.length > 2 ? arguments[2] : void 0;
                    if (!ss || ss.length > rl) return null;
                    try {
                      const Ts = JSON.parse(ss),
                        ws = {
                          maskUrl: fs,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        Ds = aw(Ts) ? Ts.map((ss => Sl(ss, Qs, ws))) : Sl(Ts, Qs, ws);
                      if (ws.exceeded || yw(Ds) || aw(Ds) && (!Ds.length || Ds.some(yw))) return null;
                      const Ks = JSON.stringify(Ds);
                      return Ks.length > 2e4 ? null : [Ds, Ks]
                    } catch (ss) {
                      return null
                    }
                  }(Qs.text, Ks, fs.maskUrl);
                  if (!Fs) return void Ts.delete(Qs);
                  const [vs, Us] = Fs;
                  if (yw(ls)) return void Ts.set(Qs, Us);
                  if (Ts.get(Qs) !== Us) {
                    if (Us.length > Ds) return void(Ds = 0);
                    fs.emit(vs) && (Ts.set(Qs, Us), Ds -= Us.length)
                  }
                } catch (ss) {
                  return
                }
              };
            try {
              const fs = new Qs((ss => {
                try {
                  if (!Ds || !1 === ws()) return;
                  const Qs = ss => {
                    for (const Qs of TF(ss)) ls(Qs)
                  };
                  for (const fs of ss)
                    if ("childList" === fs.type) sF(fs.target) && ls(fs.target), fs.addedNodes.forEach(Qs);
                    else if ("characterData" === fs.type) {
                    const ss = fs.target.parentNode;
                    ss && sF(ss) && ls(ss)
                  } else "attributes" === fs.type && sF(fs.target) && ls(fs.target)
                } catch (ss) {
                  return
                }
              }));
              return fs.observe(ss, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let Qs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  Ds && !1 !== ws() && TF(ss.documentElement).forEach((ss => {
                    Qs && Ts.delete(ss), ls(ss)
                  }))
                },
                stop: () => fs.disconnect()
              }
            } catch (ss) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(Dw, Tw.MutationObserver, {
            maskUrl: ss => this.mn(ss),
            attributeFilter: Qs.attributeFilter,
            blockClass: Qs.blockClass,
            blockSelector: Qs.blockSelector,
            isRecordedElement: ss => Fs.mirror.getId(ss) > 0,
            maskAllElementAttributes: Qs.maskAllElementAttributes,
            maskAttributeFn: Qs.maskAttributeFn,
            maskTextClass: Qs.maskTextClass,
            maskTextSelector: Qs.maskTextSelector,
            getCaptureState: () => {
              var ss;
              return !0 !== (null === (ss = this._instance.config.session_recording) || void 0 === ss ? void 0 : ss.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: ss => this.wn(ss)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = Nw(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: Qs,
            activePlugins: vs.map((ss => null == ss ? void 0 : ss.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(ss, Qs) {
          return this.Vt(ss, Qs)
        }
      };
      Fw.__PosthogExtensions__ = Fw.__PosthogExtensions__ || {}, Fw.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: ss => ({
          name: "rrweb/console@1",
          observer: fw,
          options: ss
        }),
        getRecordNetworkPlugin: ss => ({
          name: "rrweb/network@1",
          observer: iD,
          options: ss
        })
      }, Fw.__PosthogExtensions__.rrweb = {
        record: mT,
        version: "v2",
        wasMaxDepthReached: () => Tf,
        resetMaxDepthState() {
          Tf = !1, ff = !1
        },
        getLastSnapshotCost: () => Vs,
        getMutationCost: () => Ts({}, bs),
        getDeferredStylesheetStats: () => Ts({}, Ws),
        getDiscardedDurationSamples: () => rs,
        getObserverInitFailures: () => Sf.size ? Array.from(Sf) : void 0,
        resetSnapshotCostState() {
          xs = 0, qs = 0, ms = 0, ts = 0, rs = 0, is = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, Vs = null, Es = null, zs = [], Ys = 0, gs = 0, bs = {
            slowestBatchMs: 0
          }, Ws = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, Fw.__PosthogExtensions__.initSessionRecording = (ss, Qs) => new JF(ss, Qs)
    }()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);