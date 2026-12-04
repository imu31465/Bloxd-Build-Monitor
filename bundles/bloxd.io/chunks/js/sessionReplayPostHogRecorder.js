export const id = 69;
export const ids = [69];
export const modules = {
  43051: () => {
    ! function() {
      function ss(Ms) {
        return (ss = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
          return typeof ss
        } : function(ss) {
          return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
        })(Ms)
      }

      function Ms(Ms, qs, Ps) {
        return (qs = function(Ms) {
          var qs = function(Ms) {
            if ("object" != ss(Ms) || !Ms) return Ms;
            var qs = Ms[Symbol.toPrimitive];
            if (void 0 !== qs) {
              var Ps = qs.call(Ms, "string");
              if ("object" != ss(Ps)) return Ps;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(Ms)
          }(Ms);
          return "symbol" == ss(qs) ? qs : qs + ""
        }(qs)) in Ms ? Object.defineProperty(Ms, qs, {
          value: Ps,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : Ms[qs] = Ps, Ms
      }

      function qs(ss, Ms) {
        var qs = Object.keys(ss);
        if (Object.getOwnPropertySymbols) {
          var Ps = Object.getOwnPropertySymbols(ss);
          Ms && (Ps = Ps.filter((function(Ms) {
            return Object.getOwnPropertyDescriptor(ss, Ms).enumerable
          }))), qs.push.apply(qs, Ps)
        }
        return qs
      }

      function Ps(ss) {
        for (var Ps = 1; arguments.length > Ps; Ps++) {
          var as = null != arguments[Ps] ? arguments[Ps] : {};
          Ps % 2 ? qs(Object(as), !0).forEach((function(qs) {
            Ms(ss, qs, as[qs])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(as)) : qs(Object(as)).forEach((function(Ms) {
            Object.defineProperty(ss, Ms, Object.getOwnPropertyDescriptor(as, Ms))
          }))
        }
        return ss
      }

      function as(ss, Ms, qs, Ps, as, Ys, bs) {
        try {
          var gs = ss[Ys](bs),
            vs = gs.value
        } catch (ss) {
          return void qs(ss)
        }
        gs.done ? Ms(vs) : Promise.resolve(vs).then(Ps, as)
      }

      function Ys(ss) {
        return function() {
          var Ms = this,
            qs = arguments;
          return new Promise((function(Ps, Ys) {
            var bs = ss.apply(Ms, qs);

            function gs(ss) {
              as(bs, Ps, Ys, gs, vs, "next", ss)
            }

            function vs(ss) {
              as(bs, Ps, Ys, gs, vs, "throw", ss)
            }
            gs(void 0)
          }))
        }
      }
      const bs = ["type"];
      var gs = function(ss) {
          return ss[ss.DomContentLoaded = 0] = "DomContentLoaded", ss[ss.Load = 1] = "Load", ss[ss.FullSnapshot = 2] = "FullSnapshot", ss[ss.IncrementalSnapshot = 3] = "IncrementalSnapshot", ss[ss.Meta = 4] = "Meta", ss[ss.Custom = 5] = "Custom", ss[ss.Plugin = 6] = "Plugin", ss
        }({}),
        vs = function(ss) {
          return ss[ss.Mutation = 0] = "Mutation", ss[ss.MouseMove = 1] = "MouseMove", ss[ss.MouseInteraction = 2] = "MouseInteraction", ss[ss.Scroll = 3] = "Scroll", ss[ss.ViewportResize = 4] = "ViewportResize", ss[ss.Input = 5] = "Input", ss[ss.TouchMove = 6] = "TouchMove", ss[ss.MediaInteraction = 7] = "MediaInteraction", ss[ss.StyleSheetRule = 8] = "StyleSheetRule", ss[ss.CanvasMutation = 9] = "CanvasMutation", ss[ss.Font = 10] = "Font", ss[ss.Log = 11] = "Log", ss[ss.Drag = 12] = "Drag", ss[ss.StyleDeclaration = 13] = "StyleDeclaration", ss[ss.Selection = 14] = "Selection", ss[ss.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ss[ss.CustomElement = 16] = "CustomElement", ss
        }({}),
        Fs = function(ss) {
          return ss[ss.MouseUp = 0] = "MouseUp", ss[ss.MouseDown = 1] = "MouseDown", ss[ss.Click = 2] = "Click", ss[ss.ContextMenu = 3] = "ContextMenu", ss[ss.DblClick = 4] = "DblClick", ss[ss.Focus = 5] = "Focus", ss[ss.Blur = 6] = "Blur", ss[ss.TouchStart = 7] = "TouchStart", ss[ss.TouchMove_Departed = 8] = "TouchMove_Departed", ss[ss.TouchEnd = 9] = "TouchEnd", ss[ss.TouchCancel = 10] = "TouchCancel", ss
        }({}),
        zs = function(ss) {
          return ss[ss.Mouse = 0] = "Mouse", ss[ss.Pen = 1] = "Pen", ss[ss.Touch = 2] = "Touch", ss
        }({}),
        Xs = function(ss) {
          return ss[ss["2D"] = 0] = "2D", ss[ss.WebGL = 1] = "WebGL", ss[ss.WebGL2 = 2] = "WebGL2", ss
        }({}),
        ds = function(ss) {
          return ss[ss.Play = 0] = "Play", ss[ss.Pause = 1] = "Pause", ss[ss.Seeked = 2] = "Seeked", ss[ss.VolumeChange = 3] = "VolumeChange", ss[ss.RateChange = 4] = "RateChange", ss
        }({}),
        os = function(ss) {
          return ss[ss.Document = 0] = "Document", ss[ss.DocumentType = 1] = "DocumentType", ss[ss.Element = 2] = "Element", ss[ss.Text = 3] = "Text", ss[ss.CDATA = 4] = "CDATA", ss[ss.Comment = 5] = "Comment", ss
        }({});

      function Bs(ss, Ms) {
        return -1 !== ss.indexOf(Ms)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Os = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Os.source}`, "i"), new RegExp(Os.source, "gi"), "0".repeat(32), "0".repeat(16);
      var is = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        Ds = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        ts = {};

      function Gs(ss) {
        if (ts[ss]) return ts[ss];
        const Ms = function(ss) {
            var Ms, qs;
            const Ps = null === (Ms = globalThis) || void 0 === Ms || null === (Ms = Ms.Zone) || void 0 === Ms || null === (qs = Ms.__symbol__) || void 0 === qs ? void 0 : qs.call(Ms, ss);
            return Ps && globalThis[Ps] ? globalThis[Ps] : void 0
          }(ss) || globalThis[ss],
          qs = Ms.prototype,
          Ps = ss in is ? is[ss] : void 0,
          as = Boolean(Ps && Ps.every((ss => {
            var Ms;
            return Boolean(null === (Ms = Object.getOwnPropertyDescriptor(qs, ss)) || void 0 === Ms || null === (Ms = Ms.get) || void 0 === Ms ? void 0 : Ms.toString().includes("[native code]"))
          }))),
          Ys = ss in Ds ? Ds[ss] : void 0,
          bs = Boolean(Ys && Ys.every((ss => {
            var Ms;
            return "function" == typeof qs[ss] && (null === (Ms = qs[ss]) || void 0 === Ms ? void 0 : Ms.toString().includes("[native code]"))
          })));
        if (as && bs) return ts[ss] = Ms.prototype, Ms.prototype;
        const gs = document.createElement("iframe");
        gs.style.display = "none";
        let vs = !1;
        try {
          document.body.appendChild(gs);
          const Ps = gs.contentWindow;
          if (!Ps) return Ms.prototype;
          const as = Ps[ss].prototype;
          return as ? (Bs(Fs = navigator.userAgent, "AppleWebKit") && !Bs(Fs, "Chrome") && (gs.classList.add("rr-block", "ph-no-capture"), gs.setAttribute("__rrwebUntaintedPrototype", ss), vs = !0), ts[ss] = as) : qs
        } catch (ss) {
          return qs
        } finally {
          !vs && gs.parentNode && document.body.removeChild(gs)
        }
        var Fs
      }
      var Zs = Object.create(null);

      function Us(ss, Ms, qs) {
        var Ps;
        const as = Zs[ss],
          Ys = as[qs];
        if (Ys) return Ys.call(Ms);
        const bs = Gs(ss),
          gs = null === (Ps = Object.getOwnPropertyDescriptor(bs, qs)) || void 0 === Ps ? void 0 : Ps.get;
        return gs ? (as[qs] = gs, gs.call(Ms)) : Ms[qs]
      }
      Zs.Node = Object.create(null), Zs.ShadowRoot = Object.create(null), Zs.MutationObserver = Object.create(null), Zs.Element = Object.create(null);
      var Qs, Ws = {};

      function Es(ss, Ms, qs) {
        const Ps = `${ss}.${String(qs)}`;
        if (Ws[Ps]) return Ws[Ps].bind(Ms);
        const as = Gs(ss)[qs];
        return "function" != typeof as ? Ms[qs] : (Ws[Ps] = as, as.bind(Ms))
      }

      function cs() {
        return Gs("MutationObserver").constructor
      }

      function Ss(ss, Ms, qs) {
        try {
          if (!(Ms in ss)) return () => {};
          const Ps = ss[Ms],
            as = {
              next: Ps
            },
            Ys = qs((function() {
              for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
              return as.next.apply(this, Ms)
            }));
          return "function" == typeof Ys && (Ys.prototype = Ys.prototype || {}, Object.defineProperties(Ys, {
            __rrweb_original__: {
              enumerable: !1,
              value: Ps
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: as
            }
          })), ss[Ms] = Ys, () => {
            if (ss[Ms] === Ys) return void(ss[Ms] = as.next);
            const qs = ss => {
              var Ms;
              return "function" == typeof ss ? null !== (Ms = ss.__rrweb_layer__) && void 0 !== Ms ? Ms : ss.__posthog_layer__ : void 0
            };
            let Ps = ss[Ms],
              bs = qs(Ps);
            for (; bs;) {
              if (bs.next === Ys) return void(bs.next = as.next);
              Ps = bs.next, bs = qs(Ps)
            }
          }
        } catch (ss) {
          return () => {}
        }
      }
      var ps = {
        childNodes: ss => Us("Node", ss, "childNodes"),
        parentNode: ss => Us("Node", ss, "parentNode"),
        parentElement: ss => Us("Node", ss, "parentElement"),
        textContent: ss => Us("Node", ss, "textContent"),
        isConnected(ss) {
          if (void 0 === Qs) {
            var Ms;
            const ss = null === (Ms = Object.getOwnPropertyDescriptor(Gs("Node"), "isConnected")) || void 0 === Ms ? void 0 : Ms.get;
            Qs = (null == ss ? void 0 : ss.toString().includes("[native code]")) ? ss : null
          }
          return null == Qs ? void 0 : Qs.call(ss)
        },
        contains: (ss, Ms) => Es("Node", ss, "contains")(Ms),
        getRootNode: ss => Es("Node", ss, "getRootNode")(),
        host: ss => ss && "host" in ss ? Us("ShadowRoot", ss, "host") : null,
        styleSheets: ss => ss.styleSheets,
        shadowRoot: ss => ss && "shadowRoot" in ss ? Us("Element", ss, "shadowRoot") : null,
        querySelector: (ss, Ms) => Es("Element", ss, "querySelector")(Ms),
        querySelectorAll: (ss, Ms) => Es("Element", ss, "querySelectorAll")(Ms),
        mutationObserver: cs,
        patch: Ss
      };

      function Hs() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (ss) {}
        return Date.now()
      }
      var Ks = 0,
        ns = 0;

      function Is() {
        Ks += 1
      }

      function ks() {
        return Ks
      }

      function xs(ss, Ms) {
        return (Ms !== Ks || ss > 6e4) && (ns += 1, !0)
      }
      var Ls = 0,
        Ts = 0,
        ls = 0,
        As = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        fs = null,
        Rs = null,
        ys = [],
        Cs = 0,
        es = 0,
        hs = {
          slowestBatchMs: 0
        },
        Ns = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function us(ss) {
        var Ms;
        (Ls += 1) > 1 || (As = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, ys = [], Cs = 0, Rs = (Ms = ss) && Ms > 0 ? Ms : null, Ts = Hs(), ls = Ks)
      }

      function Vs() {
        return 0 === Ls ? fs || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (Ls -= 1) > 0 ? As : (As.durationMs = Hs() - Ts, As.deferredStylesheetCount = Cs, Ns.deferredCount += Cs, Rs = null, xs(As.durationMs, ls) ? As : fs = As)
      }

      function ws(ss, Ms, qs) {
        let Ps = ss.length;
        if (qs >= 32) return Ps;
        for (let as = 0; ss.length > as; as++) {
          const Ys = ss[as];
          try {
            const ss = Ys.cssRules;
            if (ss && ss.length) Ps += ws(ss, Ms, qs + 1);
            else if (Ms && Ys.styleSheet) {
              const ss = Ys.styleSheet;
              if (!Ms.has(ss)) {
                Ms.add(ss);
                const as = ss.rules || ss.cssRules;
                as && (Ps += ws(as, Ms, qs + 1))
              }
            }
          } catch (ss) {}
        }
        return Ps
      }

      function rs(ss) {
        if (0 === Ls) return;
        const Ms = ws(ss, null, 0);
        As.cssRuleCount += Ms, es > 0 && (As.nonDeferrableCssRuleCount += Ms)
      }

      function ms(ss) {
        es += 1;
        try {
          return ss()
        } finally {
          es -= 1
        }
      }

      function sM(ss) {
        Ls > 0 && (As.stylesheetMs += ss)
      }

      function MM(ss) {
        if (0 === Ls || null === Rs) return !1;
        const Ms = As.cssRuleCount - As.nonDeferrableCssRuleCount;
        return Ms >= Rs || Ms + function(ss) {
          try {
            const Ms = ss && (ss.rules || ss.cssRules);
            if (!Ms) return 0;
            const qs = new WeakSet;
            return qs.add(ss), ws(Ms, qs, 0)
          } catch (ss) {
            return 0
          }
        }(ss) > Rs
      }

      function qM() {
        const ss = ys;
        return ys = [], ss
      }

      function PM() {
        Ns.failedCount += 1
      }

      function aM(ss) {
        ss > 0 && (Ns.abandonedCount += ss)
      }

      function YM(ss) {
        return YM = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
          return typeof ss
        } : function(ss) {
          return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
        }, YM(ss)
      }

      function bM(ss, Ms, qs) {
        return (Ms = function(ss) {
          var Ms = function(ss) {
            if ("object" != YM(ss) || !ss) return ss;
            var Ms = ss[Symbol.toPrimitive];
            if (void 0 !== Ms) {
              var qs = Ms.call(ss, "string");
              if ("object" != YM(qs)) return qs;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ss)
          }(ss);
          return "symbol" == YM(Ms) ? Ms : Ms + ""
        }(Ms)) in ss ? Object.defineProperty(ss, Ms, {
          value: qs,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ss[Ms] = qs, ss
      }

      function gM(ss) {
        return ss.nodeType === ss.ELEMENT_NODE
      }

      function vM(ss) {
        const Ms = ss && "host" in ss && "mode" in ss && ps.host(ss) || null;
        return Boolean(Ms && "shadowRoot" in Ms && ps.shadowRoot(Ms) === ss)
      }

      function FM(ss) {
        return "[object ShadowRoot]" === {}.toString.call(ss)
      }

      function zM(ss) {
        return ss.includes(" background-clip: text;") && !ss.includes(" -webkit-background-clip: text;") && (ss = ss.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), ss
      }

      function XM(ss) {
        const {
          cssText: Ms
        } = ss;
        if (3 > Ms.split('"').length) return Ms;
        const qs = ["@import", `url(${JSON.stringify(ss.href)})`];
        return "" === ss.layerName ? qs.push("layer") : ss.layerName && qs.push(`layer(${ss.layerName})`), ss.supportsText && qs.push(`supports(${ss.supportsText})`), ss.media.length && qs.push(ss.media.mediaText), qs.join(" ") + ";"
      }
      var dM = 0;

      function oM(ss) {
        const Ms = 0 === dM,
          qs = Ms ? Hs() : 0;
        dM += 1;
        try {
          const Ms = ss.rules || ss.cssRules;
          if (!Ms) return null;
          rs(Ms);
          let qs = ss.href;
          return !qs && ss.ownerNode && (qs = ss.ownerNode.baseURI), zM(Array.from(Ms, (ss => BM(ss, qs))).join(""))
        } catch (ss) {
          return null
        } finally {
          dM -= 1, Ms && sM(Hs() - qs)
        }
      }

      function BM(ss, Ms) {
        if (JM(ss)) {
          let Ms;
          try {
            Ms = oM(ss.styleSheet) || XM(ss)
          } catch (qs) {
            Ms = ss.cssText
          }
          try {
            var qs;
            if (Ms && (null === (qs = ss.styleSheet) || void 0 === qs ? void 0 : qs.href)) return nM(Ms, ss.styleSheet.href)
          } catch (ss) {}
          return Ms
        } {
          let qs = ss.cssText;
          return iM(ss) && ss.selectorText.includes(":") && (qs = OM(qs)), Ms ? nM(qs, Ms) : qs
        }
      }

      function OM(ss) {
        return ss.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function JM(ss) {
        return "styleSheet" in ss
      }

      function iM(ss) {
        return "selectorText" in ss
      }
      var DM = /^-?[A-Za-z_][\w-]*$/,
        tM = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var GM = class {
        constructor() {
          bM(this, "idNodeMap", new Map), bM(this, "nodeMetaMap", new WeakMap)
        }
        getId(ss) {
          var Ms, qs;
          return ss && null !== (Ms = null === (qs = this.getMeta(ss)) || void 0 === qs ? void 0 : qs.id) && void 0 !== Ms ? Ms : -1
        }
        Gbs(ss) {
          return this.idNodeMap.get(ss) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(ss) {
          return this.nodeMetaMap.get(ss) || null
        }
        removeNodeFromMap(ss) {
          const Ms = this.getId(ss);
          if (this.idNodeMap.delete(Ms), ss.childNodes && ss.childNodes.forEach((ss => this.removeNodeFromMap(ss))), gM(ss)) {
            const Ms = ps.shadowRoot(ss);
            Ms && this.removeNodeFromMap(Ms), "IFRAME" === ss.nodeName && ss.contentDocument && this.removeNodeFromMap(ss.contentDocument)
          }
        }
        has(ss) {
          return this.idNodeMap.has(ss)
        }
        hasNode(ss) {
          return this.nodeMetaMap.has(ss)
        }
        add(ss, Ms) {
          this.idNodeMap.set(Ms.id, ss), this.nodeMetaMap.set(ss, Ms)
        }
        replace(ss, Ms) {
          const qs = this.Gbs(ss);
          if (qs) {
            const ss = this.nodeMetaMap.get(qs);
            ss && this.nodeMetaMap.set(Ms, ss)
          }
          this.idNodeMap.set(ss, Ms)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function ZM(ss) {
        let {
          element: Ms,
          maskInputOptions: qs,
          tagName: Ps,
          type: as,
          value: Ys,
          maskInputFn: bs
        } = ss, gs = Ys || "";
        const vs = as && UM(as);
        return (qs[Ps.toLowerCase()] || vs && qs[vs]) && (gs = bs ? bs(gs, Ms) : "*".repeat(gs.length)), gs
      }

      function UM(ss) {
        return ss.toLowerCase()
      }
      var QM = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function WM(ss) {
        let {
          element: Ms,
          name: qs,
          value: Ps,
          maskAllElementAttributes: as,
          maskAttributeFn: Ys,
          isGenerated: bs = !1
        } = ss;
        return Ps ? as ? bs && QM.has(UM(qs)) ? Ps : "*".repeat(Ps.length) : Ys ? Ys(qs, Ps, Ms) : Ps : Ps
      }
      var EM = "__rrweb_original__";

      function cM(ss) {
        try {
          const Ms = ss.type;
          return ss.hasAttribute("data-rr-is-password") ? "password" : Ms ? UM(Ms) : null
        } catch (ss) {
          return null
        }
      }
      var SM = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        pM = /^(?:[a-z+]+:)?\/\//i,
        HM = /^www\..*/i,
        KM = /^(data:)([^,]*),(.*)/i;

      function nM(ss, Ms) {
        return (ss || "").replace(SM, ((ss, qs, Ps, as, Ys, bs) => {
          const gs = Ps || Ys || bs,
            vs = qs || as || "";
          if (!gs) return ss;
          if (pM.test(gs) || HM.test(gs)) return `url(${vs}${gs}${vs})`;
          if (KM.test(gs)) return `url(${vs}${gs}${vs})`;
          if ("/" === gs[0]) return `url(${vs}${function(ss){let Ms="";return Ms=ss.indexOf("//")>-1?ss.split("/").slice(0,3).join("/"):ss.split("/")[0],Ms=Ms.split("?")[0],Ms}(Ms)+gs}${vs})`;
          const Fs = Ms.split("/"),
            zs = gs.split("/");
          Fs.pop();
          for (const Ms of zs) "." !== Ms && (".." === Ms ? Fs.pop() : Fs.push(Ms));
          return `url(${vs}${Fs.join("/")}${vs})`
        }))
      }
      var IM, kM, xM = new Map,
        LM = 1,
        TM = new RegExp("[^a-z0-9-_:]");

      function lM() {
        return LM++
      }
      var AM = !1,
        fM = /^[^ \t\n\r\u000c]+/,
        RM = /^[, \t\n\r\u000c]+/,
        yM = new WeakMap;

      function CM(ss, Ms) {
        return Ms && "" !== Ms.trim() ? eM(ss, Ms) : Ms
      }

      function eM(ss, Ms) {
        let qs = yM.get(ss);
        if (qs || (qs = ss.createElement("a"), yM.set(ss, qs)), Ms) {
          if (Ms.startsWith("blob:") || Ms.startsWith("data:")) return Ms
        } else Ms = "";
        return qs.setAttribute("href", Ms), qs.href
      }

      function hM(ss, Ms) {
        return (null == Ms ? void 0 : Ms.maxBase64ImageLength) ? function(ss, Ms) {
          return Ms && ss.length > Ms ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : ss
        }(ss, Ms.maxBase64ImageLength) : ss
      }

      function NM(ss, Ms, qs, Ps, as, Ys) {
        if (!Ps) return Ps;
        if ("src" === qs || "href" === qs && ("use" !== Ms || "#" !== Ps[0])) {
          if ("link" === Ms && as) {
            var bs;
            const ss = null === (bs = as.sheet) || void 0 === bs ? void 0 : bs.href;
            if (ss) return ss
          }
          const qs = CM(ss, Ps);
          if (qs.startsWith("data:")) {
            if ("img" === Ms && as) {
              let ss = qs;
              return ((null == Ys ? void 0 : Ys.type) || void 0 !== (null == Ys ? void 0 : Ys.quality)) && (ss = function(ss, Ms, qs, Ps) {
                if (1e5 > Ms.length) return Ms;
                if (!ss.complete || 0 === ss.naturalWidth) return Ms;
                if (ss.naturalWidth > 4096 || ss.naturalHeight > 4096) return Ms;
                const as = xM.get(Ms);
                if (as && as.type === qs && as.quality === Ps) return as.result;
                try {
                  const as = document.createElement("canvas");
                  as.width = ss.naturalWidth, as.height = ss.naturalHeight;
                  const Ys = as.getContext("2d");
                  if (!Ys) return Ms;
                  Ys.drawImage(ss, 0, 0);
                  const bs = as.toDataURL(qs || "image/webp", null != Ps ? Ps : .4),
                    gs = Ms.length > bs.length ? bs : Ms;
                  if (xM.size >= 10) {
                    const ss = xM.keys().next().value;
                    void 0 !== ss && xM.delete(ss)
                  }
                  return xM.set(Ms, {
                    type: qs,
                    quality: Ps,
                    result: gs
                  }), gs
                } catch (ss) {
                  return Ms
                }
              }(as, qs, Ys.type, Ys.quality)), hM(ss, Ys)
            }
            if ("image" === Ms) return hM(qs, Ys)
          }
          return qs
        }
        if ("xlink:href" === qs && "#" !== Ps[0]) {
          const qs = CM(ss, Ps);
          return "image" === Ms && qs.startsWith("data:") ? hM(qs, Ys) : qs
        }
        return "background" !== qs || "table" !== Ms && "td" !== Ms && "th" !== Ms ? "srcset" === qs ? function(ss, Ms) {
          if ("" === Ms.trim()) return Ms;
          let qs = 0;

          function Ps(ss) {
            let Ps;
            const as = ss.exec(Ms.substring(qs));
            return as ? (Ps = as[0], qs += Ps.length, Ps) : ""
          }
          const as = [];
          for (; Ps(RM), Ms.length > qs;) {
            let Ys = Ps(fM);
            if ("," === Ys.slice(-1)) Ys = CM(ss, Ys.substring(0, Ys.length - 1)), as.push(Ys);
            else {
              let Ps = "";
              Ys = CM(ss, Ys);
              let bs = !1;
              for (;;) {
                const ss = Ms.charAt(qs);
                if ("" === ss) {
                  as.push((Ys + Ps).trim());
                  break
                }
                if (bs) ")" === ss && (bs = !1);
                else {
                  if ("," === ss) {
                    qs += 1, as.push((Ys + Ps).trim());
                    break
                  }
                  "(" === ss && (bs = !0)
                }
                Ps += ss, qs += 1
              }
            }
          }
          return as.join(", ")
        }(ss, Ps) : "style" === qs ? nM(Ps, eM(ss)) : "object" === Ms && "data" === qs ? CM(ss, Ps) : Ps : CM(ss, Ps)
      }

      function uM(ss, Ms, qs) {
        return ("video" === ss || "audio" === ss) && "autoplay" === UM(Ms)
      }

      function VM(ss) {
        return "string" == typeof ss && UM(ss).split(/\s+/).includes("stylesheet")
      }

      function wM(ss, Ms, qs) {
        if (!ss) return !1;
        if (ss.nodeType !== ss.ELEMENT_NODE) return !!qs && wM(ps.parentNode(ss), Ms, qs);
        for (let Ps = ss.classList.length; Ps--;)
          if (Ms.test(ss.classList[Ps])) return !0;
        return !!qs && wM(ps.parentNode(ss), Ms, qs)
      }

      function rM(ss, Ms, qs, Ps) {
        let as;
        if (gM(ss)) {
          if (as = ss, !ps.childNodes(as).length) return !1
        } else {
          if (null === ps.parentElement(ss)) return !1;
          as = ps.parentElement(ss)
        }
        try {
          if ("string" == typeof Ms) {
            if (Ps) {
              if (as.closest(`.${Ms}`)) return !0
            } else if (as.classList.contains(Ms)) return !0
          } else if (wM(as, Ms, Ps)) return !0;
          if (qs)
            if (Ps) {
              if (as.closest(qs)) return !0
            } else if (as.matches(qs)) return !0
        } catch (ss) {}
        return !1
      }

      function jM(ss, Ms, qs) {
        const Ps = ss.removeEventListener;
        "function" == typeof Ps && Ps.call(ss, Ms, qs)
      }
      var mM = new Map;

      function sq(ss, Ms) {
        return Array.from(ss.styleSheets).find((ss => ss.href === Ms))
      }

      function Mq(ss) {
        return null == ss ? "" : ss.toLowerCase()
      }
      var qq = !1,
        Pq = !1;

      function aq(ss, Ms) {
        const {
          doc: qs,
          mirror: Ps,
          blockClass: as,
          blockSelector: Ys,
          maskTextClass: bs,
          maskTextSelector: gs,
          skipChild: vs = !1,
          inlineStylesheet: Fs = !0,
          maskInputOptions: zs = {},
          maskTextFn: Xs,
          maskInputFn: ds,
          maskAllElementAttributes: Bs = !1,
          maskAttributeFn: Os,
          slimDOMOptions: is,
          dataURLOptions: Ds = {},
          inlineImages: ts = !1,
          recordCanvas: Gs = !1,
          canvasMaskingConfigured: Zs,
          onSerialize: Us,
          onIframeLoad: Qs,
          iframeLoadTimeout: Ws = 5e3,
          onIframeListenerRegistered: Es,
          onStylesheetLoad: cs,
          stylesheetLoadTimeout: Ss = 5e3,
          keepIframeSrcFn: Hs = () => !1,
          newlyAddedElement: Ks = !1,
          depth: ns = 0,
          maxDepth: Is = 50
        } = Ms;
        let {
          needsMask: ks
        } = Ms, {
          preserveWhiteSpace: xs = !0
        } = Ms;
        if (ns >= Is) return Pq = !0, qq || (qq = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${Is}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        ks || (ks = rM(ss, bs, gs, void 0 === ks)), Ls > 0 && (As.nodeCount += 1);
        const Ts = function(ss, Ms) {
          const {
            doc: qs,
            mirror: Ps,
            blockClass: as,
            blockSelector: Ys,
            needsMask: bs,
            inlineStylesheet: gs,
            maskInputOptions: vs = {},
            maskTextFn: Fs,
            maskInputFn: zs,
            maskAllElementAttributes: Xs = !1,
            maskAttributeFn: ds,
            dataURLOptions: Bs = {},
            inlineImages: Os,
            recordCanvas: is,
            canvasMaskingConfigured: Ds,
            keepIframeSrcFn: ts,
            newlyAddedElement: Gs = !1
          } = Ms, Zs = function(ss, Ms) {
            if (!Ms.hasNode(ss)) return;
            const qs = Ms.getId(ss);
            return 1 === qs ? void 0 : qs
          }(qs, Ps);
          switch (ss.nodeType) {
            case ss.DOCUMENT_NODE:
              return "CSS1Compat" !== ss.compatMode ? {
                type: os.Document,
                childNodes: [],
                compatMode: ss.compatMode
              } : {
                type: os.Document,
                childNodes: []
              };
            case ss.DOCUMENT_TYPE_NODE:
              return {
                type: os.DocumentType, name: ss.name, publicId: ss.publicId, systemId: ss.systemId, rootId: Zs
              };
            case ss.ELEMENT_NODE:
              return function(ss, Ms) {
                const {
                  doc: qs,
                  blockClass: Ps,
                  blockSelector: as,
                  inlineStylesheet: Ys,
                  maskInputOptions: bs = {},
                  maskInputFn: gs,
                  maskAllElementAttributes: vs = !1,
                  maskAttributeFn: Fs,
                  dataURLOptions: zs = {},
                  inlineImages: Xs,
                  recordCanvas: ds,
                  canvasMaskingConfigured: Bs,
                  keepIframeSrcFn: Os,
                  newlyAddedElement: is = !1,
                  rootId: Ds
                } = Ms, ts = function(ss, Ms, qs) {
                  try {
                    if ("string" == typeof Ms) {
                      if (ss.classList.contains(Ms)) return !0
                    } else
                      for (let qs = ss.classList.length; qs--;)
                        if (Ms.test(ss.classList[qs])) return !0;
                    if (qs) return ss.matches(qs)
                  } catch (ss) {}
                  return !1
                }(ss, Ps, as), Gs = function(ss) {
                  if (ss instanceof HTMLFormElement) return "form";
                  const Ms = UM(ss.tagName);
                  return TM.test(Ms) ? "div" : Ms
                }(ss), Zs = new Set;
                let Us = {};
                const Qs = ss.attributes.length;
                for (let os = 0; Qs > os; os++) {
                  const Ms = ss.attributes[os];
                  uM(Gs, Ms.name) || (Us[Ms.name] = NM(qs, Gs, UM(Ms.name), Ms.value, ss, zs))
                }
                if ("link" === Gs && Ys && !ts && VM(Us.rel)) {
                  let Ms = ss.sheet;
                  if (!Ms) {
                    const Ps = function(ss) {
                      return ss.href
                    }(ss);
                    Ps && (Ms = sq(qs, Ps), !Ms && Ps.includes(".css")) && (Ms = sq(qs, window.location.origin + "/" + Ps.replace(window.location.href, "")))
                  }
                  let Ps = null;
                  Ms && (MM(Ms) ? Ls > 0 && (ys.push(ss), Cs += 1) : Ps = oM(Ms)), Ps && (delete Us.rel, delete Us.href, Us._cssText = Ps)
                }
                var Ws;
                if ("style" === Gs && ss.sheet && !(ss.innerText || ps.textContent(ss) || "").trim().length) {
                  const Ms = ms((() => oM(ss.sheet)));
                  Ms && (Us._cssText = Ms)
                }
                if ("input" === Gs || "textarea" === Gs || "select" === Gs) {
                  const Ms = ss.value,
                    qs = ss.checked;
                  "radio" !== Us.type && "checkbox" !== Us.type && "submit" !== Us.type && "button" !== Us.type && Ms ? Us.value = ZM({
                    element: ss,
                    type: cM(ss),
                    tagName: Gs,
                    value: Ms,
                    maskInputOptions: bs,
                    maskInputFn: gs
                  }) : qs && (Us.checked = qs)
                }
                if ("option" === Gs && (ss.selected && !bs.select ? Us.selected = !0 : delete Us.selected), "dialog" === Gs && ss.open) {
                  try {
                    Us.rr_open_mode = ss.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (ss) {
                    Us.rr_open_mode = "modal", Us.ph_rr_could_not_detect_modal = !0
                  }
                  Zs.add("rr_open_mode")
                }
                if ("canvas" === Gs && ds && !(null == Bs ? void 0 : Bs())) try {
                  if ("2d" === ss.__context)(function(ss) {
                    const Ms = ss.getContext("2d");
                    if (!Ms) return !0;
                    for (let qs = 0; ss.width > qs; qs += 50)
                      for (let Ps = 0; ss.height > Ps; Ps += 50) {
                        const as = Ms.getImageData,
                          Ys = EM in as ? as[EM] : as;
                        let bs;
                        try {
                          bs = Ys.call(Ms, qs, Ps, Math.min(50, ss.width - qs), Math.min(50, ss.height - Ps))
                        } catch (ss) {
                          return !1
                        }
                        if (new Uint32Array(bs.data.buffer).some((ss => 0 !== ss))) return !1
                      }
                    return !0
                  })(ss) || (Us.rr_dataURL = ss.toDataURL(zs.type, zs.quality));
                  else if (!("__context" in ss)) {
                    const Ms = ss.toDataURL(zs.type, zs.quality),
                      Ps = qs.createElement("canvas");
                    Ps.width = ss.width, Ps.height = ss.height, Ms !== Ps.toDataURL(zs.type, zs.quality) && (Us.rr_dataURL = Ms)
                  }
                } catch (ss) {
                  "SecurityError" === (null == (Ws = ss) ? void 0 : Ws.name) ? AM || (AM = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", Ws)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", Ws)
                }
                let Es, cs = !1;
                if ("img" === Gs && Xs) {
                  IM || (IM = qs.createElement("canvas"), kM = IM.getContext("2d"));
                  const Ms = ss,
                    Ps = Ms.currentSrc || Ms.getAttribute("src") || "<unknown-src>",
                    as = Ms.crossOrigin,
                    Ys = (Ms, qs) => cs ? WM({
                      element: ss,
                      name: Ms,
                      value: qs,
                      maskAllElementAttributes: vs,
                      maskAttributeFn: Fs
                    }) : qs,
                    bs = () => {
                      jM(Ms, "load", bs);
                      try {
                        IM.width = Ms.naturalWidth, IM.height = Ms.naturalHeight, kM.drawImage(Ms, 0, 0);
                        const ss = IM.toDataURL(zs.type, zs.quality);
                        Us.rr_dataURL = Ys("rr_dataURL", ss)
                      } catch (ss) {
                        if ("anonymous" !== Ms.crossOrigin) return Ms.crossOrigin = "anonymous", void(Ms.complete && 0 !== Ms.naturalWidth ? bs() : Ms.addEventListener("load", bs));
                        console.warn(`Cannot inline img src=${Ps}! Error: ${ss}`)
                      }
                      "anonymous" === Ms.crossOrigin && (as ? Us.crossOrigin = Ys("crossOrigin", as) : Ms.removeAttribute("crossorigin"))
                    };
                  Ms.complete && 0 !== Ms.naturalWidth ? bs() : Ms.addEventListener("load", bs)
                }
                if ("audio" === Gs || "video" === Gs) {
                  const Ms = Us;
                  Ms.rr_mediaState = ss.paused ? "paused" : "played", Zs.add("rr_mediaState"), Ms.rr_mediaCurrentTime = ss.currentTime, Ms.rr_mediaPlaybackRate = ss.playbackRate, Ms.rr_mediaMuted = ss.muted, Ms.rr_mediaLoop = ss.loop, Ms.rr_mediaVolume = ss.volume
                }
                if (is || (ss.scrollLeft && (Us.rr_scrollLeft = ss.scrollLeft), ss.scrollTop && (Us.rr_scrollTop = ss.scrollTop)), ts) {
                  var Ss, Hs, Ks;
                  const {
                    width: Ms,
                    height: Ps,
                    left: as,
                    top: Ys
                  } = ss.getBoundingClientRect(), bs = null === (Ss = qs.defaultView) || void 0 === Ss ? void 0 : Ss.getComputedStyle(ss);
                  Us = {
                    class: Us.class,
                    rr_width: `${Ms}px`,
                    rr_height: `${Ps}px`,
                    rr_left: `${Math.floor(as+((null===(Hs=qs.defaultView)||void 0===Hs?void 0:Hs.scrollX)||0))}px`,
                    rr_top: `${Math.floor(Ys+((null===(Ks=qs.defaultView)||void 0===Ks?void 0:Ks.scrollY)||0))}px`
                  }, Zs.add("rr_width"), Zs.add("rr_height"), Zs.add("rr_left"), Zs.add("rr_top"), bs && (Us.rr_position = bs.position || "static", Zs.add("rr_position"), bs.transform && "none" !== bs.transform && (Us.rr_transform = bs.transform, Zs.add("rr_transform")), bs.display && bs.display.startsWith("inline") && (Us.rr_display = bs.display, Zs.add("rr_display")))
                }
                if ("iframe" !== Gs || Os(Us.src) || (ss.contentDocument || (Us.rr_src = Us.src), delete Us.src), vs || Fs)
                  for (const [os, ps] of Object.entries(Us)) "string" != typeof ps && null !== ps || (Us[os] = WM({
                    element: ss,
                    name: os,
                    value: ps,
                    maskAllElementAttributes: vs,
                    maskAttributeFn: Fs,
                    isGenerated: Zs.has(os)
                  }));
                cs = !0;
                try {
                  customElements.get(Gs) && (Es = !0)
                } catch (ss) {}
                return {
                  type: os.Element,
                  tagName: Gs,
                  attributes: Us,
                  childNodes: [],
                  isSVG: (ns = ss, Boolean("svg" === ns.tagName || ns.ownerSVGElement) || void 0),
                  needBlock: ts,
                  rootId: Ds,
                  isCustom: Es
                };
                var ns
              }(ss, {
                doc: qs,
                blockClass: as,
                blockSelector: Ys,
                inlineStylesheet: gs,
                maskInputOptions: vs,
                maskInputFn: zs,
                maskAllElementAttributes: Xs,
                maskAttributeFn: ds,
                dataURLOptions: Bs,
                inlineImages: Os,
                recordCanvas: is,
                canvasMaskingConfigured: Ds,
                keepIframeSrcFn: ts,
                newlyAddedElement: Gs,
                rootId: Zs
              });
            case ss.TEXT_NODE:
              return function(ss, Ms) {
                const {
                  needsMask: qs,
                  maskTextFn: Ps,
                  rootId: as
                } = Ms, Ys = ps.parentNode(ss), bs = Ys && Ys.tagName;
                let gs = ps.textContent(ss);
                const vs = "STYLE" === bs || void 0,
                  Fs = "SCRIPT" === bs || void 0;
                if (vs && gs) {
                  try {
                    var zs;
                    if (ss.nextSibling || ss.previousSibling);
                    else if (MM(Ys.sheet));
                    else if (null === (zs = Ys.sheet) || void 0 === zs ? void 0 : zs.cssRules) {
                      const ss = oM(Ys.sheet);
                      ss && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(ss) && (gs = ss)
                    }
                  } catch (Ms) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${Ms}`, ss)
                  }
                  gs = nM(gs, eM(Ms.doc))
                }
                return Fs && (gs = "SCRIPT_PLACEHOLDER"), !vs && !Fs && gs && qs && (gs = Ps ? Ps(gs, ps.parentElement(ss)) : gs.replace(/[\S]/g, "*")), {
                  type: os.Text,
                  textContent: gs || "",
                  isStyle: vs,
                  rootId: as
                }
              }(ss, {
                doc: qs,
                needsMask: bs,
                maskTextFn: Fs,
                rootId: Zs
              });
            case ss.CDATA_SECTION_NODE:
              return {
                type: os.CDATA, textContent: "", rootId: Zs
              };
            case ss.COMMENT_NODE:
              return {
                type: os.Comment, textContent: ps.textContent(ss) || "", rootId: Zs
              };
            default:
              return !1
          }
        }(ss, {
          doc: qs,
          mirror: Ps,
          blockClass: as,
          blockSelector: Ys,
          needsMask: ks,
          inlineStylesheet: Fs,
          maskInputOptions: zs,
          maskTextFn: Xs,
          maskInputFn: ds,
          maskAllElementAttributes: Bs,
          maskAttributeFn: Os,
          dataURLOptions: Ds,
          inlineImages: ts,
          recordCanvas: Gs,
          canvasMaskingConfigured: Zs,
          keepIframeSrcFn: Hs,
          newlyAddedElement: Ks
        });
        if (!Ts) return console.warn(ss, "not serialized"), null;
        let ls;
        ls = Ps.hasNode(ss) ? Ps.getId(ss) : function(ss, Ms) {
          if (Ms.comment && ss.type === os.Comment) return !0;
          if (ss.type === os.Element) {
            if (Ms.script && ("script" === ss.tagName || "link" === ss.tagName && ("preload" === ss.attributes.rel && "script" === ss.attributes.as || "modulepreload" === ss.attributes.rel) || "link" === ss.tagName && "prefetch" === ss.attributes.rel && "string" == typeof ss.attributes.href && "js" === function(ss) {
                var Ms;
                let qs;
                try {
                  qs = new URL(ss, window.location.href)
                } catch (ss) {
                  return null
                }
                const Ps = qs.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (Ms = null == Ps ? void 0 : Ps[1]) && void 0 !== Ms ? Ms : null
              }(ss.attributes.href))) return !0;
            if (Ms.headFavicon && ("link" === ss.tagName && "shortcut icon" === ss.attributes.rel || "meta" === ss.tagName && (Mq(ss.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === Mq(ss.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(Mq(ss.attributes.rel))))) return !0;
            if ("meta" === ss.tagName) {
              if (Ms.headMetaDescKeywords && Mq(ss.attributes.name).match(/^description|keywords$/)) return !0;
              if (Ms.headMetaSocial && (Mq(ss.attributes.property).match(/^(og|twitter|fb):/) || Mq(ss.attributes.name).match(/^(og|twitter):/) || "pinterest" === Mq(ss.attributes.name))) return !0;
              if (Ms.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(Mq(ss.attributes.name))) return !0;
              if (Ms.headMetaHttpEquiv && void 0 !== ss.attributes["http-equiv"]) return !0;
              if (Ms.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(Mq(ss.attributes.name)) || Mq(ss.attributes.property).match(/^article:/) || Mq(ss.attributes.property).match(/^product:/))) return !0;
              if (Ms.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(Mq(ss.attributes.name))) return !0
            }
          }
          return !1
        }(Ts, is) || !xs && Ts.type === os.Text && !Ts.isStyle && !Ts.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : lM();
        const fs = Object.assign(Ts, {
          id: ls
        });
        if (Ps.add(ss, fs), -2 === ls) return null;
        Us && Us(ss);
        let Rs = !vs;
        if (fs.type === os.Element) {
          Rs = Rs && !fs.needBlock, delete fs.needBlock;
          const Ms = ps.shadowRoot(ss);
          Ms && FM(Ms) && (fs.isShadowHost = !0)
        }
        if ((fs.type === os.Document || fs.type === os.Element) && Rs) {
          is.headWhitespace && fs.type === os.Element && "head" === fs.tagName && (xs = !1);
          const Ms = {
            doc: qs,
            mirror: Ps,
            blockClass: as,
            blockSelector: Ys,
            needsMask: ks,
            maskTextClass: bs,
            maskTextSelector: gs,
            skipChild: vs,
            inlineStylesheet: Fs,
            maskInputOptions: zs,
            maskTextFn: Xs,
            maskInputFn: ds,
            maskAllElementAttributes: Bs,
            maskAttributeFn: Os,
            slimDOMOptions: is,
            dataURLOptions: Ds,
            inlineImages: ts,
            recordCanvas: Gs,
            canvasMaskingConfigured: Zs,
            preserveWhiteSpace: xs,
            onSerialize: Us,
            onIframeLoad: Qs,
            iframeLoadTimeout: Ws,
            onIframeListenerRegistered: Es,
            onStylesheetLoad: cs,
            stylesheetLoadTimeout: Ss,
            keepIframeSrcFn: Hs,
            depth: ns + 1,
            maxDepth: Is
          };
          if (fs.type === os.Element && "textarea" === fs.tagName && void 0 !== fs.attributes.value);
          else
            for (const qs of Array.from(ps.childNodes(ss))) {
              const ss = aq(qs, Ms);
              ss && fs.childNodes.push(ss)
            }
          let Ks = null;
          if (gM(ss) && (Ks = ps.shadowRoot(ss)))
            for (const ss of Array.from(ps.childNodes(Ks))) {
              const qs = aq(ss, Ms);
              qs && (FM(Ks) && (qs.isShadow = !0), fs.childNodes.push(qs))
            }
        }
        const es = ps.parentNode(ss);
        if (es && vM(es) && FM(es) && (fs.isShadow = !0), fs.type === os.Element && "iframe" === fs.tagName) {
          const Ms = function(ss, Ms, qs) {
            const Ps = () => {},
              as = ss.contentWindow;
            if (!as) return Ps;
            let Ys;
            try {
              Ys = as.document.readyState
            } catch (ss) {
              return Ps
            }
            const bs = () => Ms();
            if ("complete" !== Ys) {
              let Ps = !1,
                as = null;
              const Ys = () => {
                  Ps || (Ps = !0, null !== as && (clearTimeout(as), as = null), jM(ss, "load", gs), ss.addEventListener("load", bs), Ms())
                },
                gs = () => Ys();
              return as = setTimeout(Ys, qs), ss.addEventListener("load", gs), () => {
                null !== as && (clearTimeout(as), as = null), Ps ? jM(ss, "load", bs) : (Ps = !0, jM(ss, "load", gs))
              }
            }
            const gs = "about:blank";
            let vs;
            try {
              vs = as.location.href
            } catch (ss) {
              return Ps
            }
            if (vs !== gs || ss.src === gs || "" === ss.src) {
              const qs = setTimeout(Ms, 0);
              return ss.addEventListener("load", bs), () => {
                clearTimeout(qs), jM(ss, "load", bs)
              }
            }
            return ss.addEventListener("load", bs), () => {
              jM(ss, "load", bs)
            }
          }(ss, (() => {
            const Ms = ss.contentDocument;
            if (Ms && Qs) {
              const qs = aq(Ms, {
                doc: Ms,
                mirror: Ps,
                blockClass: as,
                blockSelector: Ys,
                needsMask: ks,
                maskTextClass: bs,
                maskTextSelector: gs,
                skipChild: !1,
                inlineStylesheet: Fs,
                maskInputOptions: zs,
                maskTextFn: Xs,
                maskInputFn: ds,
                maskAllElementAttributes: Bs,
                maskAttributeFn: Os,
                slimDOMOptions: is,
                dataURLOptions: Ds,
                inlineImages: ts,
                recordCanvas: Gs,
                canvasMaskingConfigured: Zs,
                preserveWhiteSpace: xs,
                onSerialize: Us,
                onIframeLoad: Qs,
                iframeLoadTimeout: Ws,
                onIframeListenerRegistered: Es,
                onStylesheetLoad: cs,
                stylesheetLoadTimeout: Ss,
                keepIframeSrcFn: Hs,
                depth: ns + 1,
                maxDepth: Is
              });
              qs && Qs(ss, qs)
            }
          }), Ws);
          null == Es || Es(ss, Ms)
        }
        return fs.type === os.Element && "link" === fs.tagName && VM(fs.attributes.rel) && function(Ms, vs, os) {
          if (mM.has(Ms)) return;
          let Es;
          try {
            Es = Ms.sheet
          } catch (ss) {
            return
          }
          if (Es) return;
          const ps = new AbortController;
          let Ks = !1;
          const Ls = () => {
              if (!Ks) {
                Ks = !0;
                try {
                  (() => {
                    if (cs) {
                      const Ms = aq(ss, {
                        doc: qs,
                        mirror: Ps,
                        blockClass: as,
                        blockSelector: Ys,
                        needsMask: ks,
                        maskTextClass: bs,
                        maskTextSelector: gs,
                        skipChild: !1,
                        inlineStylesheet: Fs,
                        maskInputOptions: zs,
                        maskTextFn: Xs,
                        maskInputFn: ds,
                        maskAllElementAttributes: Bs,
                        maskAttributeFn: Os,
                        slimDOMOptions: is,
                        dataURLOptions: Ds,
                        inlineImages: ts,
                        recordCanvas: Gs,
                        canvasMaskingConfigured: Zs,
                        preserveWhiteSpace: xs,
                        onSerialize: Us,
                        onIframeLoad: Qs,
                        iframeLoadTimeout: Ws,
                        onStylesheetLoad: cs,
                        stylesheetLoadTimeout: Ss,
                        keepIframeSrcFn: Hs,
                        depth: ns,
                        maxDepth: Is
                      });
                      Ms && cs(ss, Ms)
                    }
                  })()
                } finally {
                  mM.delete(Ms), ps.abort()
                }
              }
            },
            Ts = setTimeout(Ls, os);
          ps.signal.addEventListener("abort", (() => clearTimeout(Ts)), {
            once: !0
          }), Ms.addEventListener("load", Ls, {
            signal: ps.signal,
            once: !0
          }), mM.set(Ms, ps)
        }(ss, 0, Ss), fs
      }

      function Yq(ss) {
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
      var bq = class ss {
        constructor() {
          bM(this, "parentElement", null), bM(this, "parentNode", null), bM(this, "ownerDocument", void 0), bM(this, "firstChild", null), bM(this, "lastChild", null), bM(this, "previousSibling", null), bM(this, "nextSibling", null), bM(this, "ELEMENT_NODE", 1), bM(this, "TEXT_NODE", 3), bM(this, "nodeType", void 0), bM(this, "nodeName", void 0), bM(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const ss = [];
          let Ms = this.firstChild;
          for (; Ms;) ss.push(Ms), Ms = Ms.nextSibling;
          return ss
        }
        contains(Ms) {
          if (!(Ms instanceof ss)) return !1;
          if (Ms.ownerDocument !== this.ownerDocument) return !1;
          if (Ms === this) return !0;
          for (; Ms.parentNode;) {
            if (Ms.parentNode === this) return !0;
            Ms = Ms.parentNode
          }
          return !1
        }
        appendChild(ss) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(ss, Ms) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(ss) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function gq(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const Ps = {
          capture: !0,
          passive: !0
        };
        return qs.addEventListener(ss, Ms, Ps), () => vq(qs, ss, Ms, Ps)
      }

      function vq(ss, Ms, qs, Ps) {
        Fq((() => {
          const as = ss.removeEventListener;
          "function" == typeof as && (void 0 !== Ps ? as.call(ss, Ms, qs, Ps) : as.call(ss, Ms, qs))
        }))
      }

      function Fq(ss) {
        try {
          ss()
        } catch (ss) {
          if (!(ss instanceof DOMException && "SecurityError" === ss.name)) throw ss
        }
      }

      function zq(ss) {
        ss.forEach((ss => {
          if ("function" == typeof ss) try {
            ss()
          } catch (ss) {}
        }))
      }
      var Xq = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        dq = {
          map: {},
          getId: () => (console.warn(Xq), -1),
          Gbs: () => (console.warn(Xq), null),
          removeNodeFromMap() {
            console.warn(Xq)
          },
          has: () => (console.warn(Xq), !1),
          reset() {
            console.warn(Xq)
          }
        };

      function oq(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          Ps = null,
          as = 0;
        return function() {
          for (var Ys = arguments.length, bs = new Array(Ys), gs = 0; gs < Ys; gs++) bs[gs] = arguments[gs];
          const vs = Date.now();
          as || !1 !== qs.leading || (as = vs);
          const Fs = Ms - (vs - as),
            zs = this;
          0 >= Fs || Fs > Ms ? (Ps && (clearTimeout(Ps), Ps = null), as = vs, ss.apply(zs, bs)) : Ps || !1 === qs.trailing || (Ps = setTimeout((() => {
            as = !1 === qs.leading ? 0 : Date.now(), Ps = null, ss.apply(zs, bs)
          }), Fs))
        }
      }

      function Bq(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const Ys = as.Object.getOwnPropertyDescriptor(ss, Ms),
          bs = () => Bq(ss, Ms, Ys || {}, !0);
        if (Ps) return as.Object.defineProperty(ss, Ms, qs), bs;
        const gs = function(ss) {
          let Ms = "function" == typeof ss.setTimeout ? ss.setTimeout : void 0;
          try {
            var qs, Ps;
            const as = null === (qs = ss.Zone) || void 0 === qs || null === (Ps = qs.__symbol__) || void 0 === Ps ? void 0 : Ps.call(qs, "setTimeout"),
              Ys = as ? ss[as] : void 0;
            "function" == typeof Ys && (Ms = Ys)
          } catch (ss) {}
          if (!Ms) return () => {};
          const as = Ms;
          return Ms => {
            try {
              as.call(ss, Ms, 0)
            } catch (ss) {}
          }
        }(as);
        return as.Object.defineProperty(ss, Ms, {
          set(ss) {
            if (gs((() => {
                try {
                  qs.set.call(this, ss)
                } catch (ss) {}
              })), Ys && Ys.set) {
              if (Ys.get) try {
                Ys.get.call(this)
              } catch (ss) {
                return
              }
              Ys.set.call(this, ss)
            }
          }
        }), bs
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (dq = new Proxy(dq, {
        get: (ss, Ms, qs) => ("map" === Ms && console.warn(Xq), Reflect.get(ss, Ms, qs))
      }));
      var Oq = Date.now;

      function Jq(ss) {
        var Ms, qs, Ps, as;
        const Ys = ss.document;
        return {
          left: Ys.scrollingElement ? Ys.scrollingElement.scrollLeft : void 0 !== ss.pageXOffset ? ss.pageXOffset : Ys.documentElement.scrollLeft || (null == Ys ? void 0 : Ys.body) && (null === (Ms = ps.parentElement(Ys.body)) || void 0 === Ms ? void 0 : Ms.scrollLeft) || (null == Ys || null === (qs = Ys.body) || void 0 === qs ? void 0 : qs.scrollLeft) || 0,
          top: Ys.scrollingElement ? Ys.scrollingElement.scrollTop : void 0 !== ss.pageYOffset ? ss.pageYOffset : (null == Ys ? void 0 : Ys.documentElement.scrollTop) || (null == Ys ? void 0 : Ys.body) && (null === (Ps = ps.parentElement(Ys.body)) || void 0 === Ps ? void 0 : Ps.scrollTop) || (null == Ys || null === (as = Ys.body) || void 0 === as ? void 0 : as.scrollTop) || 0
        }
      }

      function iq() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function Dq() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function tq(ss) {
        return ss ? ss.nodeType === ss.ELEMENT_NODE ? ss : ps.parentElement(ss) : null
      }

      function Gq(ss, Ms, qs, Ps) {
        if (!ss) return !1;
        const as = tq(ss);
        if (!as) return !1;
        try {
          if ("string" == typeof Ms) {
            if (as.classList.contains(Ms)) return !0;
            if (Ps && null !== as.closest("." + Ms)) return !0
          } else if (wM(as, Ms, Ps)) return !0
        } catch (ss) {}
        if (qs) {
          if (as.matches(qs)) return !0;
          if (Ps && null !== as.closest(qs)) return !0
        }
        return !1
      }

      function Zq(ss, Ms, qs) {
        return !("TITLE" !== ss.tagName || !qs.headTitleMutations) || -2 === Ms.getId(ss)
      }

      function Uq(ss, Ms) {
        if (vM(ss)) return !1;
        const qs = Ms.getId(ss);
        if (!Ms.has(qs)) return !0;
        const Ps = ps.parentNode(ss);
        return (!Ps || Ps.nodeType !== ss.DOCUMENT_NODE) && (!Ps || Uq(Ps, Ms))
      }

      function Qq(ss) {
        return Boolean(ss.changedTouches)
      }

      function Wq(ss, Ms) {
        return Boolean("IFRAME" === ss.nodeName && Ms.getMeta(ss))
      }

      function Eq(ss, Ms) {
        return Boolean("LINK" === ss.nodeName && ss.nodeType === ss.ELEMENT_NODE && ss.getAttribute && "stylesheet" === ss.getAttribute("rel") && Ms.getMeta(ss))
      }

      function cq(ss) {
        return !!ss && (ss instanceof bq && "shadowRoot" in ss ? Boolean(ss.shadowRoot) : Boolean(ps.shadowRoot(ss)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (Oq = () => (new Date).getTime());
      var Sq = class {
        constructor() {
          bM(this, "id", 1), bM(this, "styleIDMap", new WeakMap), bM(this, "idStyleMap", new Map)
        }
        getId(ss) {
          var Ms;
          return null !== (Ms = this.styleIDMap.get(ss)) && void 0 !== Ms ? Ms : -1
        }
        has(ss) {
          return this.styleIDMap.has(ss)
        }
        add(ss, Ms) {
          if (this.has(ss)) return this.getId(ss);
          let qs;
          return qs = void 0 === Ms ? this.id++ : Ms, this.styleIDMap.set(ss, qs), this.idStyleMap.set(qs, ss), qs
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

      function pq(ss) {
        var Ms;
        let qs = null;
        return "getRootNode" in ss && (null === (Ms = ps.getRootNode(ss)) || void 0 === Ms ? void 0 : Ms.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && ps.host(ps.getRootNode(ss)) && (qs = ps.host(ps.getRootNode(ss))), qs
      }

      function Hq(ss) {
        const Ms = ss.ownerDocument;
        if (!Ms) return !1;
        if (ps.contains(Ms, ss)) return !0;
        const qs = ps.isConnected(ss);
        return "boolean" == typeof qs ? qs : function(ss) {
          const Ms = ss.ownerDocument;
          if (!Ms) return !1;
          const qs = function(ss) {
            let Ms, qs = ss;
            for (; Ms = pq(qs);) qs = Ms;
            return qs
          }(ss);
          return ps.contains(Ms, qs)
        }(ss)
      }

      function Kq(ss) {
        return "__ln" in ss
      }
      var nq, Iq = class {
          constructor() {
            bM(this, "length", 0), bM(this, "head", null), bM(this, "tail", null)
          }
          get(ss) {
            if (ss >= this.length) throw new Error("Position outside of list range");
            let Ms = this.head;
            for (let qs = 0; ss > qs; qs++) Ms = (null == Ms ? void 0 : Ms.next) || null;
            return Ms
          }
          addNode(ss) {
            const Ms = {
              value: ss,
              previous: null,
              next: null
            };
            if (ss.__ln = Ms, ss.previousSibling && Kq(ss.previousSibling)) {
              const qs = ss.previousSibling.__ln.next;
              Ms.next = qs, Ms.previous = ss.previousSibling.__ln, ss.previousSibling.__ln.next = Ms, qs && (qs.previous = Ms)
            } else if (ss.nextSibling && Kq(ss.nextSibling) && ss.nextSibling.__ln.previous) {
              const qs = ss.nextSibling.__ln.previous;
              Ms.previous = qs, Ms.next = ss.nextSibling.__ln, ss.nextSibling.__ln.previous = Ms, qs && (qs.next = Ms)
            } else this.head && (this.head.previous = Ms), Ms.next = this.head, this.head = Ms;
            null === Ms.next && (this.tail = Ms), this.length++
          }
          removeNode(ss) {
            const Ms = ss.__ln;
            this.head && (Ms.previous ? (Ms.previous.next = Ms.next, Ms.next ? Ms.next.previous = Ms.previous : this.tail = Ms.previous) : (this.head = Ms.next, this.head ? this.head.previous = null : this.tail = null), ss.__ln && delete ss.__ln, this.length--)
          }
        },
        kq = (ss, Ms) => `${ss}@${Ms}`,
        xq = class {
          constructor() {
            bM(this, "frozen", !1), bM(this, "locked", !1), bM(this, "texts", []), bM(this, "attributes", []), bM(this, "attributeMap", new WeakMap), bM(this, "generatedAttributes", new WeakMap), bM(this, "removes", []), bM(this, "mapRemoves", new Set), bM(this, "movedMap", {}), bM(this, "addedSet", new Set), bM(this, "movedSet", new Set), bM(this, "droppedSet", new Set), bM(this, "removesSubTreeCache", new Set), bM(this, "mutationCb", void 0), bM(this, "blockClass", void 0), bM(this, "blockSelector", void 0), bM(this, "maskTextClass", void 0), bM(this, "maskTextSelector", void 0), bM(this, "inlineStylesheet", void 0), bM(this, "maskInputOptions", void 0), bM(this, "maskTextFn", void 0), bM(this, "maskInputFn", void 0), bM(this, "maskAllElementAttributes", void 0), bM(this, "maskAttributeFn", void 0), bM(this, "keepIframeSrcFn", void 0), bM(this, "recordCanvas", void 0), bM(this, "canvasMaskingConfigured", void 0), bM(this, "inlineImages", void 0), bM(this, "slimDOMOptions", void 0), bM(this, "dataURLOptions", void 0), bM(this, "doc", void 0), bM(this, "mirror", void 0), bM(this, "iframeManager", void 0), bM(this, "stylesheetManager", void 0), bM(this, "shadowDomManager", void 0), bM(this, "canvasManager", void 0), bM(this, "processedNodeManager", void 0), bM(this, "unattachedDoc", void 0), bM(this, "canvasManagerReleased", !1), bM(this, "processMutations", (ss => {
              ss.forEach(this.processMutation), this.emit()
            })), bM(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const ss = Hs(),
                Ms = ks();
              try {
                this.processBufferedMutations()
              } finally {
                qs = Hs() - ss, Ps = Ms, Ls > 0 || xs(qs, null != Ps ? Ps : Ks) || qs > hs.slowestBatchMs && (hs.slowestBatchMs = qs)
              }
              var qs, Ps
            })), bM(this, "processBufferedMutations", (() => {
              const ss = [],
                Ms = new Set,
                qs = new Iq,
                Ps = ss => {
                  let Ms = ss,
                    qs = -2;
                  for (; - 2 === qs;) Ms = Ms && Ms.nextSibling, qs = Ms && this.mirror.getId(Ms);
                  return qs
                };
              let as;
              const Ys = Ys => {
                var bs;
                const gs = ps.parentNode(Ys);
                if (!gs || !Hq(Ys) || "TEXTAREA" === gs.tagName) return;
                if (this.isBlockedAtEmission(gs)) return;
                const vs = vM(gs) ? this.mirror.getId(pq(Ys)) : this.mirror.getId(gs),
                  Fs = Ps(Ys);
                if (-1 === vs || -1 === Fs) return qs.addNode(Ys);
                null !== (bs = as) && void 0 !== bs || (as = {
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
                    Wq(ss, this.mirror) && this.iframeManager.addIframe(ss), Eq(ss, this.mirror) && this.stylesheetManager.trackLinkElement(ss), cq(ss) && !Gq(ss, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(ps.shadowRoot(ss), this.doc)
                  },
                  onIframeLoad: (ss, Ms) => {
                    this.iframeManager.attachIframe(ss, Ms), this.shadowDomManager.observeAttachShadow(ss)
                  },
                  onIframeListenerRegistered: (ss, Ms) => {
                    this.iframeManager.registerLoadListenerDisposer(ss, Ms)
                  },
                  onStylesheetLoad: (ss, Ms) => {
                    this.stylesheetManager.attachLinkElement(ss, Ms)
                  }
                });
                const zs = aq(Ys, as);
                zs && (ss.push({
                  parentId: vs,
                  nextId: Fs,
                  node: zs
                }), Ms.add(zs.id))
              };
              for (const vs of this.mapRemoves) this.mapRemoves.delete(vs), this.mirror.removeNodeFromMap(vs);
              for (const vs of this.movedSet) Tq(this.removesSubTreeCache, vs) && !this.movedSet.has(ps.parentNode(vs)) || Ys(vs);
              for (const vs of this.addedSet) lq(this.droppedSet, vs) || Tq(this.removesSubTreeCache, vs) ? lq(this.movedSet, vs) ? Ys(vs) : this.droppedSet.add(vs) : Ys(vs);
              let bs = null;
              for (; qs.length;) {
                let ss = null;
                if (bs) {
                  const Ms = this.mirror.getId(ps.parentNode(bs.value)),
                    qs = Ps(bs.value); - 1 !== Ms && -1 !== qs && (ss = bs)
                }
                if (!ss) {
                  let Ms = qs.tail;
                  for (; Ms;) {
                    const qs = Ms;
                    if (Ms = Ms.previous, qs) {
                      const Ms = this.mirror.getId(ps.parentNode(qs.value));
                      if (-1 === Ps(qs.value)) continue;
                      if (-1 !== Ms) {
                        ss = qs;
                        break
                      } {
                        const Ms = ps.parentNode(qs.value);
                        if (Ms && Ms.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const Ps = ps.host(Ms);
                          if (-1 !== this.mirror.getId(Ps)) {
                            ss = qs;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!ss) {
                  for (; qs.head;) qs.removeNode(qs.head.value);
                  break
                }
                bs = ss.previous, qs.removeNode(ss.value), Ys(ss.value)
              }
              const gs = {
                texts: this.texts.filter((ss => !this.isBlockedAtEmission(ss.node))).map((ss => {
                  const Ms = ss.node,
                    qs = ps.parentNode(Ms);
                  return qs && "TEXTAREA" === qs.tagName && this.genTextAreaValueMutation(qs), {
                    id: this.mirror.getId(Ms),
                    value: ss.value
                  }
                })).filter((ss => !Ms.has(ss.id))).filter((ss => this.mirror.has(ss.id))),
                attributes: this.attributes.filter((ss => !this.isBlockedAtEmission(ss.node))).map((ss => {
                  const {
                    attributes: Ms
                  } = ss;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof Ms.style) {
                    const qs = JSON.stringify(ss.styleDiff),
                      Ps = JSON.stringify(ss._unchangedStyles);
                    Ms.style.length > qs.length && (qs + Ps).split("var(").length === Ms.style.split("var(").length && (Ms.style = ss.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [Ps, as] of Object.entries(Ms))
                      if ("string" == typeof as || null === as) {
                        var qs;
                        Ms[Ps] = WM({
                          element: ss.node,
                          name: Ps,
                          value: as,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (qs = this.generatedAttributes.get(ss.node)) || void 0 === qs ? void 0 : qs.has(Ps)
                        })
                      } return {
                    id: this.mirror.getId(ss.node),
                    attributes: Ms
                  }
                })).filter((ss => !Ms.has(ss.id))).filter((ss => this.mirror.has(ss.id))),
                removes: this.removes,
                adds: ss
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (gs.texts.length || gs.attributes.length || gs.removes.length || gs.adds.length) && this.mutationCb(gs)
            })), bM(this, "bufferBelongsToIframe", (ss => this.doc === ss.contentDocument)), bM(this, "genTextAreaValueMutation", (ss => {
              let Ms = this.attributeMap.get(ss);
              Ms || (Ms = {
                node: ss,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(Ms), this.attributeMap.set(ss, Ms));
              const qs = Array.from(ps.childNodes(ss), (ss => ps.textContent(ss) || "")).join("");
              Ms.attributes.value = ZM({
                element: ss,
                maskInputOptions: this.maskInputOptions,
                tagName: ss.tagName,
                type: cM(ss),
                value: qs,
                maskInputFn: this.maskInputFn
              })
            })), bM(this, "processMutation", (ss => {
              if (!Zq(ss.target, this.mirror, this.slimDOMOptions)) switch (ss.type) {
                case "characterData": {
                  const Ms = ps.textContent(ss.target);
                  Gq(ss.target, this.blockClass, this.blockSelector, !1) || Ms === ss.oldValue || this.texts.push({
                    value: rM(ss.target, this.maskTextClass, this.maskTextSelector, !0) && Ms ? this.maskTextFn ? this.maskTextFn(Ms, tq(ss.target)) : Ms.replace(/[\S]/g, "*") : Ms,
                    node: ss.target
                  });
                  break
                }
                case "attributes": {
                  var Ms;
                  const Ps = ss.target,
                    as = UM(Ps.tagName),
                    Ys = ss.attributeName,
                    bs = null !== (Ms = ss.attributeNamespace) && void 0 !== Ms ? Ms : null;
                  let gs = function(ss, Ms, qs) {
                      if (!qs) return Ms;
                      const Ps = ss.getAttributeNodeNS(qs, Ms);
                      if (Ps) return Ps.name;
                      if ("http://www.w3.org/1999/xlink" === qs) return `xlink:${Ms}`;
                      if ("http://www.w3.org/XML/1998/namespace" === qs) return `xml:${Ms}`;
                      if ("http://www.w3.org/2000/xmlns/" === qs) return "xmlns" === Ms ? Ms : `xmlns:${Ms}`;
                      const as = ss.lookupPrefix(qs);
                      return as ? `${as}:${Ms}` : Ms
                    }(Ps, Ys, bs),
                    vs = bs ? Ps.getAttributeNS(bs, Ys) : ss.target.getAttribute(Ys);
                  if ("value" === gs) {
                    const ss = Ps,
                      Ms = cM(ss);
                    vs = ZM({
                      element: ss,
                      maskInputOptions: this.maskInputOptions,
                      tagName: Ps.tagName,
                      type: Ms,
                      value: vs,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (Gq(ss.target, this.blockClass, this.blockSelector, !1) || vs === ss.oldValue) return;
                  let Fs = this.attributeMap.get(ss.target);
                  const zs = "iframe" === as && "src" === gs;
                  if (zs && !this.keepIframeSrcFn(vs) && Ps.contentDocument) return;
                  if ("type" === gs && "input" === as && "password" === (ss.oldValue || "").toLowerCase() && Ps.setAttribute("data-rr-is-password", "true"), !uM(as, gs)) {
                    var qs;
                    Fs || (Fs = {
                      node: ss.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(Fs), this.attributeMap.set(ss.target, Fs));
                    const Ms = NM(this.doc, as, UM(gs), vs, Ps, this.dataURLOptions);
                    if (zs && !this.keepIframeSrcFn(vs) && (gs = "rr_src"), Fs.attributes[gs] = Ms, null === (qs = this.generatedAttributes.get(ss.target)) || void 0 === qs || qs.delete(gs), "style" === gs) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (ss) {
                        this.unattachedDoc = this.doc
                      }
                      const Ms = this.unattachedDoc.createElement("span"),
                        qs = Ps.style;
                      ss.oldValue && (Ms.style.cssText = ss.oldValue);
                      for (const ss of Array.from(qs)) {
                        const Ps = qs.getPropertyValue(ss),
                          as = qs.getPropertyPriority(ss);
                        Ps !== Ms.style.getPropertyValue(ss) || as !== Ms.style.getPropertyPriority(ss) ? Fs.styleDiff[ss] = "" === as ? Ps : [Ps, as] : Fs._unchangedStyles[ss] = [Ps, as]
                      }
                      for (const ss of Array.from(Ms.style)) "" === qs.getPropertyValue(ss) && (Fs.styleDiff[ss] = !1)
                    } else if ("open" === gs && "dialog" === as) {
                      Fs.attributes.rr_open_mode = Ps.matches("dialog:modal") ? "modal" : "non-modal";
                      let Ms = this.generatedAttributes.get(ss.target);
                      Ms || (Ms = new Set, this.generatedAttributes.set(ss.target, Ms)), Ms.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (Gq(ss.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === ss.target.tagName) return void this.genTextAreaValueMutation(ss.target);
                  ss.addedNodes.forEach((Ms => this.genAdds(Ms, ss.target))), ss.removedNodes.forEach((Ms => {
                    const qs = this.mirror.getId(Ms),
                      Ps = vM(ss.target) ? this.mirror.getId(ps.host(ss.target)) : this.mirror.getId(ss.target);
                    Gq(ss.target, this.blockClass, this.blockSelector, !1) || Zq(Ms, this.mirror, this.slimDOMOptions) || ! function(ss, Ms) {
                      return -1 !== Ms.getId(ss)
                    }(Ms, this.mirror) || (this.addedSet.has(Ms) ? (Lq(this.addedSet, Ms), this.droppedSet.add(Ms)) : this.addedSet.has(ss.target) && -1 === qs || Uq(ss.target, this.mirror) || (this.movedSet.has(Ms) && this.movedMap[kq(qs, Ps)] ? Lq(this.movedSet, Ms) : (this.removes.push({
                      parentId: Ps,
                      id: qs,
                      isShadow: !(!vM(ss.target) || !FM(ss.target)) || void 0
                    }), function(ss, Ms) {
                      const qs = [ss];
                      for (; qs.length;) {
                        const ss = qs.pop();
                        Ms.has(ss) || (Ms.add(ss), ps.childNodes(ss).forEach((ss => qs.push(ss))))
                      }
                    }(Ms, this.removesSubTreeCache))), this.mapRemoves.add(Ms))
                  }))
              }
            })), bM(this, "genAdds", ((ss, Ms) => {
              if (!this.processedNodeManager.inOtherBuffer(ss, this)) {
                if (this.addedSet.has(ss)) return this.addedSet.delete(ss), void this.addedSet.add(ss);
                if (!this.movedSet.has(ss)) {
                  if (this.mirror.hasNode(ss)) {
                    if (Zq(ss, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(ss);
                    let qs = null;
                    Ms && this.mirror.hasNode(Ms) && (qs = this.mirror.getId(Ms)), qs && -1 !== qs && (this.movedMap[kq(this.mirror.getId(ss), qs)] = !0)
                  } else this.addedSet.add(ss), this.droppedSet.delete(ss);
                  if (!Gq(ss, this.blockClass, this.blockSelector, !1)) {
                    if (ss.nodeType === ss.TEXT_NODE) return;
                    const Ms = ps.childNodes(ss);
                    for (let ss = 0, qs = Ms.length; qs > ss; ss++) {
                      const qs = Ms[ss];
                      qs && this.genAdds(qs)
                    }
                    if (cq(ss)) {
                      const Ms = ps.childNodes(ps.shadowRoot(ss));
                      for (let qs = 0, Ps = Ms.length; Ps > qs; qs++) {
                        const Ps = Ms[qs];
                        Ps && (this.processedNodeManager.add(Ps, this), this.genAdds(Ps, ss))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(ss) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Ms => {
              this[Ms] = ss[Ms]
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
            const Ms = this.blockClass,
              qs = Ms && "string" != typeof Ms && (Ms.global || Ms.sticky) ? new RegExp(Ms) : null;
            for (; ss;) {
              if (qs && (qs.lastIndex = 0), Gq(ss, qs || Ms, this.blockSelector, !0)) return !0;
              const Ps = "getRootNode" in ss ? ps.getRootNode(ss) : null;
              ss = (null == Ps ? void 0 : Ps.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? ps.host(Ps) : null
            }
            return !1
          }
        };

      function Lq(ss, Ms) {
        const qs = [Ms];
        for (; qs.length;) {
          const Ms = qs.pop();
          if (ss.delete(Ms), Ms.nodeType === Ms.TEXT_NODE) continue;
          const Ps = ps.childNodes(Ms);
          for (let ss = 0, as = Ps.length; as > ss; ss++) {
            const Ms = Ps[ss];
            Ms && qs.push(Ms)
          }
        }
      }

      function Tq(ss, Ms, qs) {
        return 0 !== ss.size && function(ss, Ms) {
          const qs = ps.parentNode(Ms);
          return !!qs && ss.has(qs)
        }(ss, Ms)
      }

      function lq(ss, Ms) {
        if (0 === ss.size) return !1;
        let qs = ps.parentNode(Ms);
        for (; qs;) {
          if (ss.has(qs)) return !0;
          qs = ps.parentNode(qs)
        }
        return !1
      }
      var Aq = function(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return nq ? function() {
            try {
              return ss(...arguments)
            } catch (ss) {
              if (nq && !0 === nq(ss, Ms)) return;
              throw ss
            }
          } : ss
        },
        fq = [];

      function Rq(ss) {
        try {
          if ("composedPath" in ss) {
            const Ms = ss.composedPath();
            if (Ms.length) return Ms[0]
          } else if ("path" in ss && ss.path.length) return ss.path[0]
        } catch (ss) {}
        return ss && ss.target
      }

      function yq(ss, Ms) {
        const qs = new xq;
        let Ps;
        qs.init(ss);
        try {
          Ps = new(cs())(Aq(qs.processMutations.bind(qs)));
          const as = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return ss.attributeFilter && ss.attributeFilter.length > 0 && (as.attributeFilter = ss.attributeFilter), Ps.observe(Ms, as), fq.push(qs), {
            observer: Ps,
            buffer: qs
          }
        } catch (ss) {
          try {
            null == Ps || Ps.disconnect(), qs.destroy(), qs.reset()
          } catch (ss) {}
          throw ss
        }
      }

      function Cq(ss) {
        let {
          scrollCb: Ms,
          doc: qs,
          mirror: Ps,
          blockClass: as,
          blockSelector: Ys,
          sampling: bs
        } = ss;
        const gs = new Map,
          vs = ss => {
            const bs = Rq(ss);
            if (!bs || Gq(bs, as, Ys, !0)) return;
            const vs = Ps.getId(bs);
            let Fs, zs;
            if (bs === qs && qs.defaultView) {
              const ss = Jq(qs.defaultView);
              Fs = ss.left, zs = ss.top
            } else Fs = bs.scrollLeft, zs = bs.scrollTop;
            const Xs = `${Fs},${zs}`;
            gs.get(vs) !== Xs && (gs.set(vs, Xs), Ms({
              id: vs,
              x: Fs,
              y: zs
            }))
          },
          Fs = [gq("scroll", Aq(oq(Aq((ss => vs(ss))), bs.scroll || 100)), qs)];
        return "onscrollend" in qs && Fs.push(gq("scrollend", Aq(vs), qs)), () => Fs.forEach((ss => ss()))
      }

      function eq(ss, Ms) {
        for (let qs = fq.length - 1; qs >= 0; qs--) {
          const Ps = fq[qs];
          if (!Ps) continue;
          let as = Ps.bufferBelongsToIframe(ss);
          !as && Ms && Ms.has(Ps.bufferDoc()) && (as = !0), as && (Ps.reset(), fq.splice(qs, 1))
        }
      }
      var hq = ["INPUT", "TEXTAREA", "SELECT"],
        Nq = new WeakMap;

      function uq(ss) {
        return function ss(Ms, qs) {
          if (mq("CSSGroupingRule") && Ms.parentRule instanceof CSSGroupingRule || mq("CSSMediaRule") && Ms.parentRule instanceof CSSMediaRule || mq("CSSSupportsRule") && Ms.parentRule instanceof CSSSupportsRule || mq("CSSConditionRule") && Ms.parentRule instanceof CSSConditionRule) {
            const Ps = Array.from(Ms.parentRule.cssRules).indexOf(Ms);
            return qs.unshift(Ps), ss(Ms.parentRule, qs)
          }
          if (Ms.parentStyleSheet) {
            const ss = Array.from(Ms.parentStyleSheet.cssRules).indexOf(Ms);
            qs.unshift(ss)
          }
          return qs
        }(ss, [])
      }

      function Vq(ss, Ms, qs) {
        let Ps, as;
        return ss ? (ss.ownerNode ? Ps = Ms.getId(ss.ownerNode) : as = qs.getId(ss), {
          styleId: as,
          id: Ps
        }) : {}
      }

      function wq(ss, Ms) {
        let {
          mirror: qs,
          stylesheetManager: Ps
        } = ss;
        var as, Ys;
        let bs = null;
        bs = qs.getId("#document" === Ms.nodeName ? Ms : ps.host(Ms));
        const gs = "#document" === Ms.nodeName ? null === (as = Ms.defaultView) || void 0 === as ? void 0 : as.Document : null === (Ys = Ms.ownerDocument) || void 0 === Ys || null === (Ys = Ys.defaultView) || void 0 === Ys ? void 0 : Ys.ShadowRoot,
          vs = (null == gs ? void 0 : gs.prototype) ? Object.getOwnPropertyDescriptor(null == gs ? void 0 : gs.prototype, "adoptedStyleSheets") : void 0;
        return null !== bs && -1 !== bs && gs && vs ? (Object.defineProperty(Ms, "adoptedStyleSheets", {
          configurable: vs.configurable,
          enumerable: vs.enumerable,
          get() {
            var ss;
            return null === (ss = vs.get) || void 0 === ss ? void 0 : ss.call(this)
          },
          set(ss) {
            let Ms;
            try {
              var qs;
              Ms = null === (qs = vs.set) || void 0 === qs ? void 0 : qs.call(this, ss)
            } catch (ss) {
              if (ss && "object" == typeof ss && "NotAllowedError" === ss.name) return;
              throw ss
            }
            if (null !== bs && -1 !== bs) try {
              Ps.adoptStyleSheets(ss, bs)
            } catch (ss) {}
            return Ms
          }
        }), Aq((() => {
          Object.defineProperty(Ms, "adoptedStyleSheets", {
            configurable: vs.configurable,
            enumerable: vs.enumerable,
            get: vs.get,
            set: vs.set
          })
        }))) : () => {}
      }
      var rq = new Set;

      function jq(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const qs = ss.doc.defaultView;
        if (!qs) return () => {};
        let as, Ys;
        ! function(ss, Ms) {
          const {
            mutationCb: qs,
            mousemoveCb: Ps,
            mouseInteractionCb: as,
            scrollCb: Ys,
            viewportResizeCb: bs,
            inputCb: gs,
            mediaInteractionCb: vs,
            styleSheetRuleCb: Fs,
            styleDeclarationCb: zs,
            canvasMutationCb: Xs,
            fontCb: ds,
            selectionCb: os,
            customElementCb: Bs
          } = ss;
          ss.mutationCb = function() {
            Ms.mutation && Ms.mutation(...arguments), qs(...arguments)
          }, ss.mousemoveCb = function() {
            Ms.mousemove && Ms.mousemove(...arguments), Ps(...arguments)
          }, ss.mouseInteractionCb = function() {
            Ms.mouseInteraction && Ms.mouseInteraction(...arguments), as(...arguments)
          }, ss.scrollCb = function() {
            Ms.scroll && Ms.scroll(...arguments), Ys(...arguments)
          }, ss.viewportResizeCb = function() {
            Ms.viewportResize && Ms.viewportResize(...arguments), bs(...arguments)
          }, ss.inputCb = function() {
            Ms.input && Ms.input(...arguments), gs(...arguments)
          }, ss.mediaInteractionCb = function() {
            Ms.mediaInteaction && Ms.mediaInteaction(...arguments), vs(...arguments)
          }, ss.styleSheetRuleCb = function() {
            Ms.styleSheetRule && Ms.styleSheetRule(...arguments), Fs(...arguments)
          }, ss.styleDeclarationCb = function() {
            Ms.styleDeclaration && Ms.styleDeclaration(...arguments), zs(...arguments)
          }, ss.canvasMutationCb = function() {
            Ms.canvasMutation && Ms.canvasMutation(...arguments), Xs(...arguments)
          }, ss.fontCb = function() {
            Ms.font && Ms.font(...arguments), ds(...arguments)
          }, ss.selectionCb = function() {
            Ms.selection && Ms.selection(...arguments), os(...arguments)
          }, ss.customElementCb = function() {
            Ms.customElement && Ms.customElement(...arguments), Bs(...arguments)
          }
        }(ss, Ms);
        const bs = [],
          gs = Aq((() => {
            try {
              if (Ys) try {
                Ys.destroy(), Ys.reset()
              } finally {
                const ss = fq.indexOf(Ys); - 1 !== ss && fq.splice(ss, 1)
              }
              ss.shadowDomManager.resetForDoc(ss.doc), null == as || as.disconnect()
            } finally {
              zq(bs)
            }
          })),
          Xs = (ss, Ms) => {
            const qs = Aq((() => {
              try {
                return Ms()
              } catch (Ms) {
                throw rq.add(ss), Ms
              }
            }))();
            "function" == typeof qs && bs.push(qs)
          };
        try {
          if (ss.recordDOM && Xs("mutation", (() => {
              const Ms = yq(ss, ss.doc);
              as = Ms.observer, Ys = Ms.buffer
            })), Xs("move", (() => function(ss) {
              let {
                mousemoveCb: Ms,
                sampling: qs,
                doc: Ps,
                mirror: as
              } = ss;
              if (!1 === qs.mousemove) return () => {};
              const Ys = "number" == typeof qs.mousemove ? qs.mousemove : 50,
                bs = "number" == typeof qs.mousemoveCallback ? qs.mousemoveCallback : 500;
              let gs, Fs = [];
              const zs = oq(Aq((ss => {
                  const qs = Date.now() - gs;
                  Ms(Fs.map((ss => (ss.timeOffset -= qs, ss))), ss), Fs = [], gs = null
                })), bs),
                Xs = Aq(oq(Aq((ss => {
                  const Ms = Rq(ss),
                    {
                      clientX: qs,
                      clientY: Ps
                    } = Qq(ss) ? ss.changedTouches[0] : ss;
                  gs || (gs = Oq()), Fs.push({
                    x: qs,
                    y: Ps,
                    id: as.getId(Ms),
                    timeOffset: Oq() - gs
                  }), zs("undefined" != typeof DragEvent && ss instanceof DragEvent ? vs.Drag : ss instanceof MouseEvent ? vs.MouseMove : vs.TouchMove)
                })), Ys, {
                  trailing: !1
                })),
                ds = [gq("mousemove", Xs, Ps), gq("touchmove", Xs, Ps), gq("drag", Xs, Ps)];
              return Aq((() => {
                ds.forEach((ss => ss()))
              }))
            }(ss))), Xs("mouseInteraction", (() => function(ss) {
              let {
                mouseInteractionCb: Ms,
                doc: qs,
                mirror: as,
                blockClass: Ys,
                blockSelector: bs,
                sampling: gs
              } = ss;
              if (!1 === gs.mouseInteraction) return () => {};
              const vs = !0 === gs.mouseInteraction || void 0 === gs.mouseInteraction ? {} : gs.mouseInteraction,
                Xs = [];
              let ds = null;
              return Object.keys(Fs).filter((ss => Number.isNaN(Number(ss)) && !ss.endsWith("_Departed") && !1 !== vs[ss])).forEach((ss => {
                let gs = UM(ss);
                const vs = (ss => qs => {
                  const gs = Rq(qs);
                  if (Gq(gs, Ys, bs, !0)) return;
                  let vs = null,
                    Xs = ss;
                  if ("pointerType" in qs) {
                    switch (qs.pointerType) {
                      case "mouse":
                        vs = zs.Mouse;
                        break;
                      case "touch":
                        vs = zs.Touch;
                        break;
                      case "pen":
                        vs = zs.Pen
                    }
                    vs === zs.Touch && (Fs[ss] === Fs.MouseDown ? Xs = "TouchStart" : Fs[ss] === Fs.MouseUp && (Xs = "TouchEnd"))
                  } else Qq(qs) && (vs = zs.Touch);
                  null !== vs ? (ds = vs, (Xs.startsWith("Touch") && vs === zs.Touch || Xs.startsWith("Mouse") && vs === zs.Mouse) && (vs = null)) : Fs[ss] === Fs.Click && (vs = ds, ds = null);
                  const os = Qq(qs) ? qs.changedTouches[0] : qs;
                  if (!os) return;
                  const Bs = as.getId(gs),
                    {
                      clientX: Os,
                      clientY: is
                    } = os;
                  Aq(Ms)(Ps({
                    type: Fs[Xs],
                    id: Bs,
                    x: Os,
                    y: is
                  }, null !== vs && {
                    pointerType: vs
                  }))
                })(ss);
                if (window.PointerEvent) switch (Fs[ss]) {
                  case Fs.MouseDown:
                  case Fs.MouseUp:
                    gs = gs.replace("mouse", "pointer");
                    break;
                  case Fs.TouchStart:
                  case Fs.TouchEnd:
                    return
                }
                Xs.push(gq(gs, vs, qs))
              })), Aq((() => {
                Xs.forEach((ss => ss()))
              }))
            }(ss))), Xs("scroll", (() => Cq(ss))), Xs("viewportResize", (() => function(ss, Ms) {
              let {
                viewportResizeCb: qs
              } = ss, {
                win: Ps
              } = Ms, as = -1, Ys = -1;
              return gq("resize", Aq(oq(Aq((() => {
                const ss = iq(),
                  Ms = Dq();
                as === ss && Ys === Ms || (qs({
                  width: Number(Ms),
                  height: Number(ss)
                }), as = ss, Ys = Ms)
              })), 200)), Ps)
            }(ss, {
              win: qs
            }))), Xs("input", (() => function(ss) {
              let {
                inputCb: Ms,
                doc: qs,
                mirror: as,
                blockClass: Ys,
                blockSelector: bs,
                ignoreClass: gs,
                ignoreSelector: vs,
                maskInputOptions: Fs,
                maskInputFn: zs,
                sampling: Xs,
                userTriggeredOnInput: ds
              } = ss;

              function os(ss) {
                let Ms = Rq(ss);
                const Ps = ss.isTrusted,
                  as = qs.defaultView;
                if (Ms && as && !(Ms instanceof as.HTMLElement)) return;
                const Xs = Ms && Ms.tagName;
                if (Ms && "OPTION" === Xs && (Ms = ps.parentElement(Ms)), !Ms || !Xs || 0 > hq.indexOf(Xs) || Gq(Ms, Ys, bs, !0)) return;
                if (Ms.classList.contains(gs) || vs && Ms.matches(vs)) return;
                let os = Ms.value,
                  Os = !1;
                const is = cM(Ms) || "";
                "radio" === is || "checkbox" === is ? Os = Ms.checked : (Fs[Xs.toLowerCase()] || Fs[is]) && (os = ZM({
                  element: Ms,
                  maskInputOptions: Fs,
                  tagName: Xs,
                  type: is,
                  value: os,
                  maskInputFn: zs
                })), Bs(Ms, ds ? {
                  text: os,
                  isChecked: Os,
                  userTriggered: Ps
                } : {
                  text: os,
                  isChecked: Os
                });
                const Ds = Ms.name;
                "radio" === is && Ds && Os && qs.querySelectorAll(`input[type="radio"][name="${Ds}"]`).forEach((ss => {
                  if (ss !== Ms) {
                    const Ms = ss.value;
                    Bs(ss, ds ? {
                      text: Ms,
                      isChecked: !Os,
                      userTriggered: !1
                    } : {
                      text: Ms,
                      isChecked: !Os
                    })
                  }
                }))
              }

              function Bs(ss, qs) {
                const Ys = Nq.get(ss);
                if (!Ys || Ys.text !== qs.text || Ys.isChecked !== qs.isChecked) {
                  Nq.set(ss, qs);
                  const Ys = as.getId(ss);
                  Aq(Ms)(Ps(Ps({}, qs), {}, {
                    id: Ys
                  }))
                }
              }
              const Os = ("last" === Xs.input ? ["change"] : ["input", "change"]).map((ss => gq(ss, Aq(os), qs))),
                is = qs.defaultView;
              if (!is) return () => {
                Os.forEach((ss => ss()))
              };
              const Ds = is.Object.getOwnPropertyDescriptor(is.HTMLInputElement.prototype, "value");
              return Ds && Ds.set && Os.push(...[
                [is.HTMLInputElement.prototype, "value"],
                [is.HTMLInputElement.prototype, "checked"],
                [is.HTMLSelectElement.prototype, "value"],
                [is.HTMLTextAreaElement.prototype, "value"],
                [is.HTMLSelectElement.prototype, "selectedIndex"],
                [is.HTMLOptionElement.prototype, "selected"]
              ].map((ss => Bq(ss[0], ss[1], {
                set() {
                  Aq(os)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, is)))), Aq((() => {
                zq(Os)
              }))
            }(ss))), Xs("mediaInteraction", (() => function(ss) {
              let {
                mediaInteractionCb: Ms,
                blockClass: qs,
                blockSelector: Ps,
                mirror: as,
                sampling: Ys,
                doc: bs
              } = ss;
              const gs = Aq((ss => oq(Aq((Ys => {
                  const bs = Rq(Ys);
                  if (!bs || Gq(bs, qs, Ps, !0)) return;
                  const {
                    currentTime: gs,
                    volume: vs,
                    muted: Fs,
                    playbackRate: zs,
                    loop: Xs
                  } = bs;
                  Ms({
                    type: ss,
                    id: as.getId(bs),
                    currentTime: gs,
                    volume: vs,
                    muted: Fs,
                    playbackRate: zs,
                    loop: Xs
                  })
                })), Ys.media || 500))),
                vs = [gq("play", gs(ds.Play), bs), gq("pause", gs(ds.Pause), bs), gq("seeked", gs(ds.Seeked), bs), gq("volumechange", gs(ds.VolumeChange), bs), gq("ratechange", gs(ds.RateChange), bs)];
              return Aq((() => {
                vs.forEach((ss => ss()))
              }))
            }(ss))), ss.recordDOM) {
            const Ms = function(ss) {
              const Ms = new Map,
                qs = new Set;
              let Ps = !0;
              const as = ss => {
                  if (Ps) try {
                    ss()
                  } catch (ss) {}
                },
                Ys = ss => {
                  var qs;
                  const Ps = Ms.get(ss);
                  if (Ps) {
                    for (; null === (qs = Ps[0]) || void 0 === qs ? void 0 : qs.ready;) {
                      const ss = Ps.shift();
                      (null == ss ? void 0 : ss.emit) && as(ss.emit)
                    }
                    0 === Ps.length && Ms.delete(ss)
                  }
                };
              return {
                queueMutation(ss, qs) {
                  if (!ss) return void as(qs);
                  const Ps = Ms.get(ss);
                  Ps ? (Ps.push({
                    emit: qs,
                    ready: !0
                  }), Ys(ss)) : as(qs)
                },
                queuePendingMutation(bs, gs, vs) {
                  if (!Ps) return () => {};
                  let Fs = Ms.get(bs);
                  Fs || (Fs = [], Ms.set(bs, Fs));
                  const zs = {
                    emit: gs,
                    ready: !1
                  };
                  Fs.push(zs);
                  let Xs, ds = !1,
                    os = !1;
                  const Bs = () => {
                    ds || os || (ds = !0, void 0 !== Xs && qs.delete(Xs), zs.ready = !0, zs.emit = void 0, Ys(bs))
                  };
                  try {
                    Xs = ss.setTimeout(Bs, 5e3), ds || os ? ss.clearTimeout(Xs) : qs.add(Xs)
                  } catch (ss) {
                    Bs()
                  }
                  return Ms => {
                    !os && Ps && (os = !0, void 0 !== Xs && (ss.clearTimeout(Xs), qs.delete(Xs)), ds ? Ms && as(vs) : (zs.ready = !0, Ms || (zs.emit = void 0), Ys(bs)))
                  }
                },
                reset() {
                  Ps = !1, qs.forEach((Ms => ss.clearTimeout(Ms))), qs.clear(), Ms.clear()
                }
              }
            }(qs);
            bs.push(Ms.reset), Xs("styleSheet", (() => function(ss, Ms) {
              let {
                styleSheetRuleCb: qs,
                mirror: Ps,
                stylesheetManager: as
              } = ss, {
                win: Ys,
                mutationQueue: bs
              } = Ms;
              if (!Ys.CSSStyleSheet || !Ys.CSSStyleSheet.prototype) return () => {};
              const gs = Ys.CSSStyleSheet.prototype.insertRule;
              Ys.CSSStyleSheet.prototype.insertRule = new Proxy(gs, {
                apply: Aq(((ss, Ms, Ys) => {
                  const [gs] = Ys, vs = ss.apply(Ms, Ys);
                  as.onCssomSheetMutation(Ms);
                  const {
                    id: Fs,
                    styleId: zs
                  } = Vq(Ms, Ps, as.styleMirror);
                  return (Fs && -1 !== Fs || zs && -1 !== zs) && bs.queueMutation(Ms, (() => qs({
                    id: Fs,
                    styleId: zs,
                    adds: [{
                      rule: gs,
                      index: vs
                    }]
                  }))), vs
                }), "host")
              }), Ys.CSSStyleSheet.prototype.addRule = function(ss, Ms) {
                let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return Ys.CSSStyleSheet.prototype.insertRule.apply(this, [`${ss} { ${Ms} }`, qs])
              };
              const vs = Ys.CSSStyleSheet.prototype.deleteRule;
              let Fs, zs;
              Ys.CSSStyleSheet.prototype.deleteRule = new Proxy(vs, {
                apply: Aq(((ss, Ms, Ys) => {
                  const [gs] = Ys, vs = ss.apply(Ms, Ys);
                  as.onCssomSheetMutation(Ms);
                  const {
                    id: Fs,
                    styleId: zs
                  } = Vq(Ms, Ps, as.styleMirror);
                  return (Fs && -1 !== Fs || zs && -1 !== zs) && bs.queueMutation(Ms, (() => qs({
                    id: Fs,
                    styleId: zs,
                    removes: [{
                      index: gs
                    }]
                  }))), vs
                }), "host")
              }), Ys.CSSStyleSheet.prototype.removeRule = function(ss) {
                return Ys.CSSStyleSheet.prototype.deleteRule.apply(this, [ss])
              }, Ys.CSSStyleSheet.prototype.replace && (Fs = Ys.CSSStyleSheet.prototype.replace, Ys.CSSStyleSheet.prototype.replace = new Proxy(Fs, {
                apply: Aq(((ss, Ms, Ys) => {
                  const [gs] = Ys, vs = ss.apply(Ms, Ys);
                  try {
                    const ss = null == vs ? void 0 : vs.then;
                    if (Ms.ownerNode || !vs || "function" != typeof ss) return vs;
                    as.onCssomSheetMutation(Ms);
                    const {
                      id: Ys,
                      styleId: Fs
                    } = Vq(Ms, Ps, as.styleMirror);
                    if (!(Ys && -1 !== Ys || Fs && -1 !== Fs)) return vs;
                    const zs = bs.queuePendingMutation(Ms, (() => qs({
                      id: Ys,
                      styleId: Fs,
                      replace: gs
                    })), (() => {
                      const ss = oM(Ms);
                      null !== ss && qs({
                        id: Ys,
                        styleId: Fs,
                        replace: ss
                      })
                    }));
                    try {
                      ss.call(vs, (() => zs(!0)), (() => zs(!1)))
                    } catch (qs) {
                      zs(!1)
                    }
                  } catch (qs) {}
                  return vs
                }), "host")
              })), Ys.CSSStyleSheet.prototype.replaceSync && (zs = Ys.CSSStyleSheet.prototype.replaceSync, Ys.CSSStyleSheet.prototype.replaceSync = new Proxy(zs, {
                apply: Aq(((ss, Ms, Ys) => {
                  const [gs] = Ys, vs = ss.apply(Ms, Ys);
                  as.onCssomSheetMutation(Ms);
                  const {
                    id: Fs,
                    styleId: zs
                  } = Vq(Ms, Ps, as.styleMirror);
                  return (Fs && -1 !== Fs || zs && -1 !== zs) && bs.queueMutation(Ms, (() => qs({
                    id: Fs,
                    styleId: zs,
                    replaceSync: gs
                  }))), vs
                }), "host")
              }));
              const Xs = {};
              sP("CSSGroupingRule") ? Xs.CSSGroupingRule = Ys.CSSGroupingRule : (sP("CSSMediaRule") && (Xs.CSSMediaRule = Ys.CSSMediaRule), sP("CSSConditionRule") && (Xs.CSSConditionRule = Ys.CSSConditionRule), sP("CSSSupportsRule") && (Xs.CSSSupportsRule = Ys.CSSSupportsRule));
              const ds = {};
              return Object.entries(Xs).forEach((ss => {
                let [Ms, Ys] = ss;
                ds[Ms] = {
                  insertRule: Ys.prototype.insertRule,
                  deleteRule: Ys.prototype.deleteRule
                }, Ys.prototype.insertRule = new Proxy(ds[Ms].insertRule, {
                  apply: Aq(((ss, Ms, Ys) => {
                    const [gs] = Ys, vs = ss.apply(Ms, Ys);
                    as.onCssomSheetMutation(Ms.parentStyleSheet);
                    const {
                      id: Fs,
                      styleId: zs
                    } = Vq(Ms.parentStyleSheet, Ps, as.styleMirror);
                    if (Ms.parentStyleSheet && (Fs && -1 !== Fs || zs && -1 !== zs)) {
                      const ss = [...uq(Ms), vs];
                      bs.queueMutation(Ms.parentStyleSheet, (() => qs({
                        id: Fs,
                        styleId: zs,
                        adds: [{
                          rule: gs,
                          index: ss
                        }]
                      })))
                    }
                    return vs
                  }), "host")
                }), Ys.prototype.deleteRule = new Proxy(ds[Ms].deleteRule, {
                  apply: Aq(((ss, Ms, Ys) => {
                    const [gs] = Ys, vs = ss.apply(Ms, Ys);
                    as.onCssomSheetMutation(Ms.parentStyleSheet);
                    const {
                      id: Fs,
                      styleId: zs
                    } = Vq(Ms.parentStyleSheet, Ps, as.styleMirror);
                    if (Ms.parentStyleSheet && (Fs && -1 !== Fs || zs && -1 !== zs)) {
                      const ss = [...uq(Ms), gs];
                      bs.queueMutation(Ms.parentStyleSheet, (() => qs({
                        id: Fs,
                        styleId: zs,
                        removes: [{
                          index: ss
                        }]
                      })))
                    }
                    return vs
                  }), "host")
                })
              })), Aq((() => {
                Ys.CSSStyleSheet.prototype.insertRule = gs, Ys.CSSStyleSheet.prototype.deleteRule = vs, Fs && (Ys.CSSStyleSheet.prototype.replace = Fs), zs && (Ys.CSSStyleSheet.prototype.replaceSync = zs), Object.entries(Xs).forEach((ss => {
                  let [Ms, qs] = ss;
                  qs.prototype.insertRule = ds[Ms].insertRule, qs.prototype.deleteRule = ds[Ms].deleteRule
                }))
              }))
            }(ss, {
              win: qs,
              mutationQueue: Ms
            }))), Xs("adoptedStyleSheet", (() => wq(ss, ss.doc))), Xs("styleDeclaration", (() => function(ss, Ms) {
              let {
                styleDeclarationCb: qs,
                mirror: Ps,
                ignoreCSSAttributes: as,
                stylesheetManager: Ys
              } = ss, {
                win: bs,
                mutationQueue: gs
              } = Ms;
              const vs = bs.CSSStyleDeclaration.prototype.setProperty;
              bs.CSSStyleDeclaration.prototype.setProperty = new Proxy(vs, {
                apply: Aq(((ss, Ms, bs) => {
                  var vs;
                  const [Fs, zs, Xs] = bs, ds = ss.apply(Ms, bs);
                  if (as.has(Fs)) return ds;
                  const os = null === (vs = Ms.parentRule) || void 0 === vs ? void 0 : vs.parentStyleSheet;
                  Ys.onCssomSheetMutation(os);
                  const {
                    id: Bs,
                    styleId: Os
                  } = Vq(os, Ps, Ys.styleMirror);
                  if (Bs && -1 !== Bs || Os && -1 !== Os) {
                    const ss = uq(Ms.parentRule);
                    gs.queueMutation(os, (() => qs({
                      id: Bs,
                      styleId: Os,
                      set: {
                        property: Fs,
                        value: zs,
                        priority: Xs
                      },
                      index: ss
                    })))
                  }
                  return ds
                }), "host")
              });
              const Fs = bs.CSSStyleDeclaration.prototype.removeProperty;
              return bs.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Fs, {
                apply: Aq(((ss, Ms, bs) => {
                  var vs;
                  const [Fs] = bs, zs = ss.apply(Ms, bs);
                  if (as.has(Fs)) return zs;
                  const Xs = null === (vs = Ms.parentRule) || void 0 === vs ? void 0 : vs.parentStyleSheet;
                  Ys.onCssomSheetMutation(Xs);
                  const {
                    id: ds,
                    styleId: os
                  } = Vq(Xs, Ps, Ys.styleMirror);
                  if (ds && -1 !== ds || os && -1 !== os) {
                    const ss = uq(Ms.parentRule);
                    gs.queueMutation(Xs, (() => qs({
                      id: ds,
                      styleId: os,
                      remove: {
                        property: Fs
                      },
                      index: ss
                    })))
                  }
                  return zs
                }), "host")
              }), Aq((() => {
                bs.CSSStyleDeclaration.prototype.setProperty = vs, bs.CSSStyleDeclaration.prototype.removeProperty = Fs
              }))
            }(ss, {
              win: qs,
              mutationQueue: Ms
            }))), ss.collectFonts && Xs("font", (() => function(ss) {
              let {
                fontCb: Ms,
                doc: qs
              } = ss;
              const Ps = qs.defaultView;
              if (!Ps) return () => {};
              const as = [],
                Ys = new WeakMap,
                bs = Ps.FontFace;
              Ps.FontFace = function(ss, Ms, qs) {
                const Ps = new bs(ss, Ms, qs);
                return Ys.set(Ps, {
                  family: ss,
                  buffer: "string" != typeof Ms,
                  descriptors: qs,
                  fontSource: "string" == typeof Ms ? Ms : JSON.stringify(Array.from(new Uint8Array(Ms)))
                }), Ps
              };
              const gs = Ss(qs.fonts, "add", (function(ss) {
                return function(qs) {
                  return setTimeout(Aq((() => {
                    const ss = Ys.get(qs);
                    ss && (Ms(ss), Ys.delete(qs))
                  })), 0), ss.apply(this, [qs])
                }
              }));
              return as.push((() => {
                Ps.FontFace = bs
              })), as.push(gs), Aq((() => {
                as.forEach((ss => ss()))
              }))
            }(ss)))
          }
          Xs("selection", (() => function(ss) {
            const {
              doc: Ms,
              mirror: qs,
              blockClass: Ps,
              blockSelector: as,
              selectionCb: Ys
            } = ss;
            let bs = !0;
            const gs = Aq((() => {
              const ss = Ms.getSelection();
              if (!ss || bs && (null == ss ? void 0 : ss.isCollapsed)) return;
              bs = ss.isCollapsed || !1;
              const gs = [],
                vs = ss.rangeCount || 0;
              for (let Ms = 0; vs > Ms; Ms++) {
                const {
                  startContainer: Ys,
                  startOffset: bs,
                  endContainer: vs,
                  endOffset: Fs
                } = ss.getRangeAt(Ms);
                Gq(Ys, Ps, as, !0) || Gq(vs, Ps, as, !0) || gs.push({
                  start: qs.getId(Ys),
                  startOffset: bs,
                  end: qs.getId(vs),
                  endOffset: Fs
                })
              }
              Ys({
                GJ: gs
              })
            }));
            return gs(), gq("selectionchange", gs)
          }(ss))), Xs("customElement", (() => function(ss) {
            let {
              doc: Ms,
              customElementCb: qs
            } = ss;
            const Ps = Ms.defaultView;
            return Ps && Ps.customElements ? Ss(Ps.customElements, "define", (function(ss) {
              return function(Ms, Ps, as) {
                try {
                  qs({
                    define: {
                      name: Ms
                    }
                  })
                } catch (ss) {
                  console.warn(`Custom element callback failed for ${Ms}`)
                }
                return ss.apply(this, [Ms, Ps, as])
              }
            })) : () => {}
          }(ss)));
          for (const Ms of ss.plugins) Xs(`plugin:${Ms.name}`, (() => Ms.observer(Ms.callback, qs, Ms.options)))
        } catch (ss) {
          try {
            gs()
          } catch (ss) {}
          throw ss
        }
        return gs
      }

      function mq(ss) {
        return void 0 !== window[ss]
      }

      function sP(ss) {
        return Boolean(void 0 !== window[ss] && window[ss].prototype && "insertRule" in window[ss].prototype && "deleteRule" in window[ss].prototype)
      }
      var MP = class {
          constructor(ss) {
            bM(this, "generateIdFn", void 0), bM(this, "iframeRemoteIdToLocalIdMap", new WeakMap), bM(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = ss
          }
          getId(ss, Ms, qs, Ps) {
            if (0 > Ms) return Ms;
            const as = qs || this.getRemoteIdToLocalIdMap(ss),
              Ys = Ps || this.getLocalIdToRemoteIdMap(ss);
            let bs = as.get(Ms);
            return void 0 === bs && (bs = this.generateIdFn(), as.set(Ms, bs), Ys.set(bs, Ms)), bs
          }
          getIds(ss, Ms) {
            const qs = this.getRemoteIdToLocalIdMap(ss),
              Ps = this.getLocalIdToRemoteIdMap(ss);
            return Ms.map((Ms => this.getId(ss, Ms, qs, Ps)))
          }
          getRemoteId(ss, Ms, qs) {
            var Ps;
            return "number" != typeof Ms || 0 > Ms ? Ms : null !== (Ps = (qs || this.getLocalIdToRemoteIdMap(ss)).get(Ms)) && void 0 !== Ps ? Ps : -1
          }
          getRemoteIds(ss, Ms) {
            const qs = this.getLocalIdToRemoteIdMap(ss);
            return Ms.map((Ms => this.getRemoteId(ss, Ms, qs)))
          }
          reset(ss) {
            if (!ss) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(ss), this.iframeLocalIdToRemoteIdMap.delete(ss)
          }
          getRemoteIdToLocalIdMap(ss) {
            let Ms = this.iframeRemoteIdToLocalIdMap.get(ss);
            return Ms || (Ms = new Map, this.iframeRemoteIdToLocalIdMap.set(ss, Ms)), Ms
          }
          getLocalIdToRemoteIdMap(ss) {
            let Ms = this.iframeLocalIdToRemoteIdMap.get(ss);
            return Ms || (Ms = new Map, this.iframeLocalIdToRemoteIdMap.set(ss, Ms)), Ms
          }
        },
        qP = class {
          constructor(ss) {
            bM(this, "iframes", new WeakMap), bM(this, "crossOriginIframeMap", new WeakMap), bM(this, "crossOriginIframeMirror", new MP(lM)), bM(this, "crossOriginIframeStyleMirror", void 0), bM(this, "crossOriginIframeRootIdMap", new WeakMap), bM(this, "mirror", void 0), bM(this, "mutationCb", void 0), bM(this, "wrappedEmit", void 0), bM(this, "loadListener", void 0), bM(this, "pageHideListener", void 0), bM(this, "stylesheetManager", void 0), bM(this, "recordCrossOriginIframes", void 0), bM(this, "messageHandler", void 0), bM(this, "nestedIframeListeners", new Map), bM(this, "attachedWindows", new WeakMap), bM(this, "attachedDocuments", new WeakMap), bM(this, "attachedIframes", new Map), bM(this, "loadListenerDisposers", new WeakMap), bM(this, "iframeElementsById", new Map), bM(this, "pageHideHandlers", new WeakMap), this.mutationCb = ss.mutationCb, this.wrappedEmit = ss.wrappedEmit, this.stylesheetManager = ss.stylesheetManager, this.recordCrossOriginIframes = ss.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new MP(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ss.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(ss) {
            this.iframes.set(ss, !0), ss.contentWindow && this.crossOriginIframeMap.set(ss.contentWindow, ss)
          }
          registerLoadListenerDisposer(ss, Ms) {
            let qs = this.loadListenerDisposers.get(ss);
            qs || (qs = new Set, this.loadListenerDisposers.set(ss, qs)), qs.add(Ms);
            const Ps = this.mirror.getId(ss); - 1 !== Ps && this.iframeElementsById.set(Ps, ss)
          }
          getIframeElementById(ss) {
            var Ms, qs, Ps;
            return null !== (Ms = null !== (qs = null === (Ps = this.attachedIframes.get(ss)) || void 0 === Ps ? void 0 : Ps.element) && void 0 !== qs ? qs : this.iframeElementsById.get(ss)) && void 0 !== Ms ? Ms : null
          }
          forgetIframeId(ss) {
            this.attachedIframes.delete(ss), this.iframeElementsById.delete(ss)
          }
          disposeLoadListeners(ss) {
            const Ms = this.loadListenerDisposers.get(ss);
            Ms && (Ms.forEach((ss => Fq(ss))), this.loadListenerDisposers.delete(ss))
          }
          removePageHideListener(ss) {
            const Ms = this.pageHideHandlers.get(ss);
            Ms && (Ms.forEach((ss => {
              let {
                win: Ms,
                handler: qs
              } = ss;
              vq(Ms, "pagehide", qs)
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
          trackIframeContent(ss, Ms) {
            const qs = this.mirror.getId(ss);
            return this.attachedIframes.set(qs, {
              element: ss,
              content: Ms
            }), qs
          }
          attachIframe(ss, Ms) {
            var qs;
            const Ps = this.trackIframeContent(ss, Ms);
            if (ss.contentDocument) {
              let Ms = this.attachedDocuments.get(ss);
              Ms || (Ms = new Set, this.attachedDocuments.set(ss, Ms)), Ms.add(ss.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: Ps,
                nextId: null,
                node: Ms
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const as = ss.contentWindow;
            if (this.recordCrossOriginIframes && as && !this.nestedIframeListeners.has(as)) {
              const Ms = this.handleMessage.bind(this);
              Fq((() => {
                as.addEventListener("message", Ms), this.nestedIframeListeners.set(as, Ms);
                let qs = this.attachedWindows.get(ss);
                qs || (qs = new Set, this.attachedWindows.set(ss, qs)), qs.add(as)
              }))
            }
            Fq((() => {
              const Ms = ss.contentWindow;
              if (!Ms) return;
              let qs = this.pageHideHandlers.get(ss);
              if (qs)
                for (const ss of qs)
                  if (ss.win === Ms) return;
              const Ps = () => {
                var Ms;
                null === (Ms = this.pageHideListener) || void 0 === Ms || Ms.call(this, ss), ss.contentDocument && this.mirror.removeNodeFromMap(ss.contentDocument)
              };
              Ms.addEventListener("pagehide", Ps), qs || (qs = new Set, this.pageHideHandlers.set(ss, qs)), qs.add({
                win: Ms,
                handler: Ps
              })
            })), null === (qs = this.loadListener) || void 0 === qs || qs.call(this, ss), ss.contentDocument && ss.contentDocument.adoptedStyleSheets && ss.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ss.contentDocument.adoptedStyleSheets, this.mirror.getId(ss.contentDocument))
          }
          handleMessage(ss) {
            const Ms = ss;
            if ("rrweb" !== Ms.data.type || Ms.origin !== Ms.data.origin) return;
            if (!ss.source) return;
            const qs = this.crossOriginIframeMap.get(ss.source);
            if (!qs) return;
            const Ps = this.transformCrossOriginEvent(qs, Ms.data.event);
            Ps && this.wrappedEmit(Ps, Ms.data.isCheckout)
          }
          transformCrossOriginEvent(ss, Ms) {
            switch (Ms.type) {
              case gs.FullSnapshot: {
                this.crossOriginIframeMirror.reset(ss), this.crossOriginIframeStyleMirror.reset(ss), this.replaceIdOnNode(Ms.data.node, ss);
                const qs = Ms.data.node.id;
                return this.crossOriginIframeRootIdMap.set(ss, qs), this.patchRootIdOnNode(Ms.data.node, qs), this.trackIframeContent(ss, Ms.data.node), {
                  timestamp: Ms.timestamp,
                  type: gs.IncrementalSnapshot,
                  data: {
                    source: vs.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(ss),
                      nextId: null,
                      node: Ms.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case gs.Meta:
              case gs.Load:
              case gs.DomContentLoaded:
                return !1;
              case gs.Plugin:
                return Ms;
              case gs.Custom:
                return this.replaceIds(Ms.data.payload, ss, ["id", "parentId", "previousId", "nextId"]), Ms;
              case gs.IncrementalSnapshot:
                switch (Ms.data.source) {
                  case vs.Mutation:
                    return Ms.data.adds.forEach((Ms => {
                      this.replaceIds(Ms, ss, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Ms.node, ss);
                      const qs = this.crossOriginIframeRootIdMap.get(ss);
                      qs && this.patchRootIdOnNode(Ms.node, qs)
                    })), Ms.data.removes.forEach((Ms => {
                      this.replaceIds(Ms, ss, ["parentId", "id"])
                    })), Ms.data.attributes.forEach((Ms => {
                      this.replaceIds(Ms, ss, ["id"])
                    })), Ms.data.texts.forEach((Ms => {
                      this.replaceIds(Ms, ss, ["id"])
                    })), Ms;
                  case vs.Drag:
                  case vs.TouchMove:
                  case vs.MouseMove:
                    return Ms.data.positions.forEach((Ms => {
                      this.replaceIds(Ms, ss, ["id"])
                    })), Ms;
                  case vs.ViewportResize:
                    return !1;
                  case vs.MediaInteraction:
                  case vs.MouseInteraction:
                  case vs.Scroll:
                  case vs.CanvasMutation:
                  case vs.Input:
                    return this.replaceIds(Ms.data, ss, ["id"]), Ms;
                  case vs.StyleSheetRule:
                  case vs.StyleDeclaration:
                    return this.replaceIds(Ms.data, ss, ["id"]), this.replaceStyleIds(Ms.data, ss, ["styleId"]), Ms;
                  case vs.Font:
                    return Ms;
                  case vs.Selection:
                    return Ms.data.GJ.forEach((Ms => {
                      this.replaceIds(Ms, ss, ["start", "end"])
                    })), Ms;
                  case vs.AdoptedStyleSheet:
                    var qs;
                    return this.replaceIds(Ms.data, ss, ["id"]), this.replaceStyleIds(Ms.data, ss, ["styleIds"]), null === (qs = Ms.data.styles) || void 0 === qs || qs.forEach((Ms => {
                      this.replaceStyleIds(Ms, ss, ["styleId"])
                    })), Ms
                }
            }
            return !1
          }
          replace(ss, Ms, qs, Ps) {
            for (const as of Ps)(Array.isArray(Ms[as]) || "number" == typeof Ms[as]) && (Ms[as] = Array.isArray(Ms[as]) ? ss.getIds(qs, Ms[as]) : ss.getId(qs, Ms[as]));
            return Ms
          }
          replaceIds(ss, Ms, qs) {
            return this.replace(this.crossOriginIframeMirror, ss, Ms, qs)
          }
          replaceStyleIds(ss, Ms, qs) {
            return this.replace(this.crossOriginIframeStyleMirror, ss, Ms, qs)
          }
          replaceIdOnNode(ss, Ms) {
            this.replaceIds(ss, Ms, ["id", "rootId"]), "childNodes" in ss && ss.childNodes.forEach((ss => {
              this.replaceIdOnNode(ss, Ms)
            }))
          }
          patchRootIdOnNode(ss, Ms) {
            ss.type === os.Document || ss.rootId || (ss.rootId = Ms), "childNodes" in ss && ss.childNodes.forEach((ss => {
              this.patchRootIdOnNode(ss, Ms)
            }))
          }
          removeIframeById(ss) {
            const Ms = this.attachedIframes.get(ss),
              qs = (null == Ms ? void 0 : Ms.element) || this.iframeElementsById.get(ss) || this.mirror.Gbs(ss);
            if (this.iframeElementsById.delete(ss), qs) {
              const ss = qs.contentWindow,
                Ms = this.attachedWindows.get(qs);
              Ms && (Ms.forEach((ss => {
                const Ms = this.nestedIframeListeners.get(ss);
                Ms && (vq(ss, "message", Ms), this.nestedIframeListeners.delete(ss)), this.crossOriginIframeMap.delete(ss)
              })), this.attachedWindows.delete(qs)), ss && this.nestedIframeListeners.has(ss) && (vq(ss, "message", this.nestedIframeListeners.get(ss)), this.nestedIframeListeners.delete(ss)), ss && this.crossOriginIframeMap.delete(ss), this.iframes.delete(qs), this.disposeLoadListeners(qs), this.removePageHideListener(qs);
              const Ps = this.attachedDocuments.get(qs);
              Ps && (Ps.forEach((ss => {
                Fq((() => this.mirror.removeNodeFromMap(ss)))
              })), Fq((() => eq(qs, Ps))), this.attachedDocuments.delete(qs))
            }
            Ms && this.attachedIframes.delete(ss)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const ss = [];
            this.attachedIframes.forEach(((Ms, qs) => {
              this.mirror.has(qs) || ss.push(qs)
            })), ss.forEach((ss => this.removeIframeById(ss)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((ss, Ms) => {
              let {
                content: qs
              } = ss;
              this.mirror.has(Ms) ? this.mutationCb({
                adds: [{
                  parentId: Ms,
                  nextId: null,
                  node: qs
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(Ms)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && vq(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((ss, Ms) => {
              vq(Ms, "message", ss)
            })), this.nestedIframeListeners.clear();
            const ss = new Set;
            this.iframeElementsById.forEach((Ms => ss.add(Ms))), this.attachedIframes.forEach((Ms => {
              let {
                element: qs
              } = Ms;
              return ss.add(qs)
            })), ss.forEach((ss => {
              this.disposeLoadListeners(ss), this.removePageHideListener(ss)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        PP = class {
          constructor(ss) {
            bM(this, "shadowDoms", new WeakSet), bM(this, "mutationCb", void 0), bM(this, "scrollCb", void 0), bM(this, "bypassOptions", void 0), bM(this, "mirror", void 0), bM(this, "restoreHandlers", []), this.mutationCb = ss.mutationCb, this.scrollCb = ss.scrollCb, this.bypassOptions = ss.bypassOptions, this.mirror = ss.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(ss, Ms) {
            var qs, as;
            if (!FM(ss)) return;
            if (this.shadowDoms.has(ss)) return;
            this.shadowDoms.add(ss);
            const Ys = null !== (qs = null === (as = ps.host(ss)) || void 0 === as ? void 0 : as.ownerDocument) && void 0 !== qs ? qs : Ms,
              {
                observer: bs,
                buffer: gs
              } = yq(Ps(Ps({}, this.bypassOptions), {}, {
                doc: Ys,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), ss);
            this.restoreHandlers.push({
              doc: Ys,
              handler() {
                bs.disconnect(), gs.destroy(), gs.releaseCanvasManager();
                const ss = fq.indexOf(gs); - 1 !== ss && fq.splice(ss, 1)
              }
            }), this.restoreHandlers.push({
              doc: Ys,
              handler: Cq(Ps(Ps({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: ss,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              ss.adoptedStyleSheets && ss.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ss.adoptedStyleSheets, this.mirror.getId(ps.host(ss))), this.restoreHandlers.push({
                doc: Ys,
                handler: wq({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, ss)
              })
            }), 0)
          }
          observeAttachShadow(ss) {
            Fq((() => {
              const Ms = ss.contentWindow,
                qs = ss.contentDocument;
              Ms && qs && this.patchAttachShadow(Ms.Element, qs)
            }))
          }
          patchAttachShadow(ss, Ms) {
            const qs = this;
            this.restoreHandlers.push({
              doc: Ms,
              handler: Ss(ss.prototype, "attachShadow", (function(ss) {
                return function(Ps) {
                  const as = ss.call(this, Ps),
                    Ys = ps.shadowRoot(this);
                  return Ys && Hq(this) && qs.addShadowRoot(Ys, Ms), as
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((ss => {
              let {
                handler: Ms
              } = ss;
              try {
                Ms()
              } catch (Ms) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(ss) {
            const Ms = [];
            for (const qs of this.restoreHandlers)
              if (qs.doc === ss) try {
                qs.handler()
              } catch (ss) {} else Ms.push(qs);
            this.restoreHandlers = Ms
          }
        },
        aP = "skip-frame";

      function YP(ss) {
        if ("object" != typeof ss || null === ss) return !1;
        const {
          x: Ms,
          y: qs,
          width: Ps,
          height: as
        } = ss;
        return Number.isFinite(Ms) && Number.isFinite(qs) && Number.isFinite(Ps) && Number.isFinite(as) && Ps >= 0 && as >= 0
      }
      for (var bP = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", gP = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), vP = 0; 64 > vP; vP++) gP[bP.charCodeAt(vP)] = vP;
      var FP = function(ss) {
          var Ms, qs = new Uint8Array(ss),
            Ps = qs.length,
            as = "";
          for (Ms = 0; Ps > Ms; Ms += 3) as += bP[qs[Ms] >> 2], as += bP[(3 & qs[Ms]) << 4 | qs[Ms + 1] >> 4], as += bP[(15 & qs[Ms + 1]) << 2 | qs[Ms + 2] >> 6], as += bP[63 & qs[Ms + 2]];
          return Ps % 3 == 2 ? as = as.substring(0, as.length - 1) + "=" : Ps % 3 == 1 && (as = as.substring(0, as.length - 2) + "=="), as
        },
        zP = !1,
        XP = new Map,
        dP = (ss, Ms, qs) => {
          if (!ss || !OP(ss, Ms) && "object" != typeof ss) return;
          const Ps = function(ss, Ms) {
            let qs = XP.get(ss);
            return qs || (qs = new Map, XP.set(ss, qs)), qs.has(Ms) || qs.set(Ms, []), qs.get(Ms)
          }(qs, ss.constructor.name);
          let as = Ps.indexOf(ss);
          return -1 === as && (as = Ps.length, Ps.push(ss)), as
        };

      function oP(ss, Ms, qs, Ps) {
        if (ss instanceof Array) return ss.map((ss => oP(ss, Ms, qs, Ps)));
        if (null === ss) return ss;
        if (ss instanceof Float32Array || ss instanceof Float64Array || ss instanceof Int32Array || ss instanceof Uint32Array || ss instanceof Uint8Array || ss instanceof Uint16Array || ss instanceof Int16Array || ss instanceof Int8Array || ss instanceof Uint8ClampedArray) return {
          rr_type: ss.constructor.name,
          args: [Object.values(ss)]
        };
        if (ss instanceof ArrayBuffer) return {
          rr_type: ss.constructor.name,
          base64: FP(ss)
        };
        if (ss instanceof DataView) return {
          rr_type: ss.constructor.name,
          args: [oP(ss.buffer, Ms, qs, Ps), ss.byteOffset, ss.byteLength]
        };
        if (ss instanceof HTMLImageElement) {
          const Ms = ss.constructor.name,
            {
              src: qs
            } = ss;
          return {
            rr_type: Ms,
            src: qs
          }
        }
        if (ss instanceof HTMLCanvasElement) {
          const Ms = "HTMLImageElement";
          let qs;
          try {
            qs = ss.toDataURL(Ps.type, Ps.quality)
          } catch (ss) {
            throw function(ss) {
              "SecurityError" === (null == ss ? void 0 : ss.name) ? zP || (zP = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", ss)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", ss)
            }(ss), ss
          }
          return {
            rr_type: Ms,
            src: qs
          }
        }
        return ss instanceof ImageData ? {
          rr_type: ss.constructor.name,
          args: [oP(ss.data, Ms, qs, Ps), ss.width, ss.height]
        } : OP(ss, Ms) || "object" == typeof ss ? {
          rr_type: ss.constructor.name,
          index: dP(ss, Ms, qs)
        } : ss
      }
      var BP = (ss, Ms, qs, Ps) => ss.map((ss => oP(ss, Ms, qs, Ps))),
        OP = (ss, Ms) => {
          const qs = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ss => "function" == typeof Ms[ss]));
          return Boolean(qs.find((qs => ss instanceof Ms[qs])))
        },
        JP = ["webgl", "webgl2"];

      function iP(ss) {
        return "nodeType" in ss
      }

      function DP(ss, Ms, qs, as) {
        const Ys = [];
        try {
          if (as) {
            const as = function(ss, Ms, qs) {
              const as = ss.GPUCanvasContext;
              if ((null == as ? void 0 : as.prototype) && "function" == typeof as.prototype.configure) return Ss(as.prototype, "configure", (function(as) {
                return function(Ys) {
                  const bs = function(ss) {
                    const {
                      canvas: Ms
                    } = ss;
                    return Ms && "object" == typeof Ms ? Ms : null
                  }(this);
                  if (!bs || iP(bs) && Gq(bs, Ms, qs, !0)) return as.call(this, Ys);
                  iP(bs) && !("__context" in bs) && (bs.__context = "webgpu");
                  const gs = function(ss) {
                    const Ms = ss.GPUTextureUsage;
                    return Ms ? Ms.COPY_SRC | Ms.RENDER_ATTACHMENT : null
                  }(ss);
                  return as.call(this, null !== gs && Ys ? Ps(Ps({}, Ys), {}, {
                    usage: "number" == typeof Ys.usage ? Ys.usage | gs : gs
                  }) : Ys)
                }
              }))
            }(ss, Ms, qs);
            as && Ys.push(as)
          }
          const bs = Ss(ss.HTMLCanvasElement.prototype, "getContext", (function(ss) {
            return function(Ps) {
              const Ys = function(ss) {
                return "experimental-webgl" === ss ? "webgl" : ss
              }(Ps);
              for (var bs = arguments.length, gs = new Array(bs > 1 ? bs - 1 : 0), vs = 1; vs < bs; vs++) gs[vs - 1] = arguments[vs];
              if (!Gq(this, Ms, qs, !0) && ("__context" in this || (this.__context = Ys), as && JP.includes(Ys)))
                if (gs[0] && "object" == typeof gs[0]) {
                  const ss = gs[0];
                  ss.preserveDrawingBuffer || (ss.preserveDrawingBuffer = !0)
                } else gs.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return ss.apply(this, [Ps, ...gs])
            }
          }));
          Ys.push(bs)
        } catch (ss) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          Ys.forEach((ss => ss()))
        }
      }

      function tP(ss, Ms, qs, Ps, as, Ys, bs) {
        const gs = [],
          vs = Object.getOwnPropertyNames(ss);
        for (const Fs of vs)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Fs)) try {
            if ("function" != typeof ss[Fs]) continue;
            const vs = Ss(ss, Fs, (function(ss) {
              return function() {
                for (var gs = arguments.length, vs = new Array(gs), zs = 0; zs < gs; zs++) vs[zs] = arguments[zs];
                const Xs = ss.apply(this, vs);
                if (dP(Xs, Ys, this), this.canvas && "tagName" in this.canvas && !Gq(this.canvas, Ps, as, !0)) {
                  let Ps;
                  try {
                    Ps = BP(vs, Ys, this, bs)
                  } catch (ss) {}
                  Ps && qs(this.canvas, {
                    type: Ms,
                    property: Fs,
                    args: Ps
                  })
                }
                return Xs
              }
            }));
            gs.push(vs)
          } catch (Ys) {
            const bs = Bq(ss, Fs, {
              set(ss) {
                this.canvas && "tagName" in this.canvas && !Gq(this.canvas, Ps, as, !0) && qs(this.canvas, {
                  type: Ms,
                  property: Fs,
                  args: [ss],
                  setter: !0
                })
              }
            });
            gs.push(bs)
          }
        return gs
      }
      var GP = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        ZP = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", GP], {
          type: "text/javascript;charset=utf-8"
        });

      function UP(ss) {
        let Ms;
        try {
          if (Ms = ZP && (self.URL || self.webkitURL).createObjectURL(ZP), !Ms) throw "";
          const qs = new Worker(Ms, {
            name: null == ss ? void 0 : ss.name
          });
          return qs.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(Ms)
          })), qs
        } catch (Ms) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(GP), {
            name: null == ss ? void 0 : ss.name
          })
        }
      }
      var QP = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function WP(ss) {
        for (var Ms = arguments.length, qs = new Array(Ms > 1 ? Ms - 1 : 0), Ps = 1; Ps < Ms; Ps++) qs[Ps - 1] = arguments[Ps];
        console.warn(`[replay] canvas capture: ${ss}`, ...qs)
      }
      var EP, cP, SP, pP = class {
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
            bM(this, "pendingCanvasMutations", new Map), bM(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), bM(this, "mirror", void 0), bM(this, "mutationCb", void 0), bM(this, "resetObservers", void 0), bM(this, "frozen", !1), bM(this, "locked", !1), bM(this, "rafIdTimestamp", null), bM(this, "rafIdFlush", null), bM(this, "refCount", 0), bM(this, "torndown", !1), bM(this, "resetFrameDedup", null), bM(this, "processMutation", ((ss, Ms) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ss) || this.pendingCanvasMutations.set(ss, []), this.pendingCanvasMutations.get(ss).push(Ms)
            }));
            const {
              sampling: Ms = "all",
              win: qs,
              blockClass: Ps,
              blockSelector: as,
              recordCanvas: Ys,
              dataURLOptions: bs,
              resolutionScale: gs,
              canvasMasking: vs
            } = ss;
            this.mutationCb = ss.mutationCb, this.mirror = ss.mirror, Ys && "all" === Ms && this.initCanvasMutationObserver(qs, Ps, as, bs), Ys && "number" == typeof Ms && this.initCanvasFPSObserver(Ms, qs, Ps, as, {
              dataURLOptions: bs,
              resolutionScale: gs,
              canvasMasking: vs
            })
          }
          initCanvasFPSObserver(ss, Ms, qs, Ps, as) {
            var bs = this;
            if (!("OffscreenCanvas" in Ms)) return void WP("disabled because this browser does not support OffscreenCanvas");
            const gs = "number" == typeof as.resolutionScale && Number.isFinite(as.resolutionScale) ? Math.min(1, Math.max(.1, as.resolutionScale)) : 1,
              vs = DP(Ms, qs, Ps, !0),
              Fs = new Map;
            let zs;
            try {
              zs = new UP
            } catch (ss) {
              return WP(`disabled because the encode worker did not start. ${QP}`, ss), void vs()
            }
            let ds = !1;
            zs.onerror = ss => {
              var Ms;
              ds = !0, WP(`stopped because the encode worker failed. ${QP}`, ss), cancelAnimationFrame(is), null === (Ms = zs.terminate) || void 0 === Ms || Ms.call(zs), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              zs.postMessage({
                resetFrameDedup: !0
              })
            }, zs.onmessage = ss => {
              const {
                id: Ms
              } = ss.data;
              if (Fs.set(Ms, !1), !("base64" in ss.data)) return;
              const {
                base64: qs,
                type: Ps,
                displayWidth: as,
                displayHeight: Ys
              } = ss.data;
              this.mutationCb({
                id: Ms,
                type: Xs["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, as, Ys]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: qs
                      }],
                      type: Ps
                    }]
                  }, 0, 0, as, Ys]
                }],
                displayWidth: as,
                displayHeight: Ys
              })
            };
            let os = !1,
              Bs = !1;
            const Os = 1e3 / ss;
            let is, Ds = 0;
            const ts = ss => {
              var vs;
              ds || (Ds && Os > ss - Ds || (Ds = ss, (() => {
                const ss = [],
                  as = Ms => {
                    try {
                      Ms.querySelectorAll("canvas").forEach((Ms => {
                        Gq(Ms, qs, Ps, !0) || ss.push(Ms)
                      })), Ms.querySelectorAll("*").forEach((ss => {
                        ss.shadowRoot && as(ss.shadowRoot)
                      }))
                    } catch (ss) {}
                  };
                return as(Ms.document), ss
              })().forEach((vs = Ys((function*(ss) {
                const Ms = bs.mirror.getId(ss);
                if (-1 !== Ms && !Fs.get(Ms) && 0 !== ss.width && 0 !== ss.height) {
                  Fs.set(Ms, !0);
                  try {
                    if (["webgl", "webgl2"].includes(ss.__context)) {
                      var qs, Ps;
                      const as = ss.getContext(ss.__context);
                      if (null == as || null === (qs = as.isContextLost) || void 0 === qs ? void 0 : qs.call(as)) return void Fs.set(Ms, !1);
                      !1 === (null == as || null === (Ps = as.getContextAttributes()) || void 0 === Ps ? void 0 : Ps.preserveDrawingBuffer) && as.clear(as.COLOR_BUFFER_BIT)
                    }
                    const Ys = ss.clientWidth || ss.width,
                      bs = ss.clientHeight || ss.height,
                      vs = Math.max(1, Math.round(Ys * gs)),
                      Xs = Math.max(1, Math.round(bs * gs)),
                      ds = function(ss, Ms, qs, Ps, as, Ys) {
                        if (!ss || "function" != typeof ss.regionsFn) return;
                        let bs;
                        try {
                          bs = ss.regionsFn(Ms)
                        } catch (ss) {
                          return aP
                        }
                        if (void 0 === bs) return;
                        if (!Array.isArray(bs) || !bs.every(YP)) return aP;
                        const gs = qs / as,
                          vs = Ps / Ys;
                        return bs.filter((ss => ss.width > 0 && ss.height > 0)).map((ss => {
                          const Ms = Math.floor(ss.x * gs),
                            qs = Math.floor(ss.y * vs);
                          return {
                            x: Ms,
                            y: qs,
                            width: Math.ceil((ss.x + ss.width) * gs) - Ms,
                            height: Math.ceil((ss.y + ss.height) * vs) - qs
                          }
                        }))
                      }(as.canvasMasking, ss, vs, Xs, Ys, bs);
                    if ("skip-frame" === ds) return os || (os = !0, WP("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void Fs.set(Ms, !1);
                    const Bs = yield createImageBitmap(ss, 1 > gs ? {
                      resizeWidth: vs,
                      resizeHeight: Xs,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: vs,
                      resizeHeight: Xs
                    });
                    zs.postMessage({
                      id: Ms,
                      bitmap: Bs,
                      width: vs,
                      height: Xs,
                      displayWidth: Ys,
                      displayHeight: bs,
                      dataURLOptions: as.dataURLOptions,
                      maskRegions: ds
                    }, [Bs])
                  } catch (ss) {
                    Bs || (Bs = !0, WP("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", ss)), Fs.set(Ms, !1)
                  }
                }
              })), function(ss) {
                return vs.apply(this, arguments)
              }))), is = requestAnimationFrame(ts))
            };
            is = requestAnimationFrame(ts), this.resetObservers = () => {
              var ss;
              vs(), cancelAnimationFrame(is), null === (ss = zs.terminate) || void 0 === ss || ss.call(zs), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(ss, Ms, qs, Ps) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const as = DP(ss, Ms, qs, !1),
              Ys = function(ss, Ms, qs, Ps, as) {
                const Ys = [],
                  bs = Object.getOwnPropertyNames(Ms.CanvasRenderingContext2D.prototype);
                for (const gs of bs) try {
                  if ("function" != typeof Ms.CanvasRenderingContext2D.prototype[gs]) continue;
                  const bs = Ss(Ms.CanvasRenderingContext2D.prototype, gs, (function(Ys) {
                    return function() {
                      for (var bs = arguments.length, vs = new Array(bs), Fs = 0; Fs < bs; Fs++) vs[Fs] = arguments[Fs];
                      return Gq(this.canvas, qs, Ps, !0) || setTimeout((() => {
                        let qs;
                        try {
                          qs = BP(vs, Ms, this, as)
                        } catch (ss) {
                          return
                        }
                        ss(this.canvas, {
                          type: Xs["2D"],
                          property: gs,
                          args: qs
                        })
                      }), 0), Ys.apply(this, vs)
                    }
                  }));
                  Ys.push(bs)
                } catch (as) {
                  const bs = Bq(Ms.CanvasRenderingContext2D.prototype, gs, {
                    set(Ms) {
                      Gq(this.canvas, qs, Ps, !0) || ss(this.canvas, {
                        type: Xs["2D"],
                        property: gs,
                        args: [Ms],
                        setter: !0
                      })
                    }
                  });
                  Ys.push(bs)
                }
                return () => {
                  Ys.forEach((ss => ss()))
                }
              }(this.processMutation.bind(this), ss, Ms, qs, Ps),
              bs = function(ss, Ms, qs, Ps, as) {
                const Ys = [];
                return void 0 !== Ms.WebGLRenderingContext && Ys.push(...tP(Ms.WebGLRenderingContext.prototype, Xs.WebGL, ss, qs, Ps, Ms, as)), void 0 !== Ms.WebGL2RenderingContext && Ys.push(...tP(Ms.WebGL2RenderingContext.prototype, Xs.WebGL2, ss, qs, Ps, Ms, as)), () => {
                  Ys.forEach((ss => ss()))
                }
              }(this.processMutation.bind(this), ss, Ms, qs, Ps);
            this.resetObservers = () => {
              as(), Ys(), bs()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const ss = Ms => {
              this.rafStamps.latestId = Ms, this.rafIdTimestamp = requestAnimationFrame(ss)
            };
            this.rafIdTimestamp = requestAnimationFrame(ss)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((ss, Ms) => {
              const qs = this.mirror.getId(Ms);
              this.flushPendingCanvasMutationFor(Ms, qs)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(ss, Ms) {
            if (this.frozen || this.locked) return;
            const qs = this.pendingCanvasMutations.get(ss);
            if (!qs || -1 === Ms) return;
            const Ps = qs.map((ss => function(ss, Ms) {
                if (null == ss) return {};
                var qs, Ps, as = function(ss, Ms) {
                  if (null == ss) return {};
                  var qs = {};
                  for (var Ps in ss)
                    if ({}.hasOwnProperty.call(ss, Ps)) {
                      if (Ms.includes(Ps)) continue;
                      qs[Ps] = ss[Ps]
                    } return qs
                }(ss, Ms);
                if (Object.getOwnPropertySymbols) {
                  var Ys = Object.getOwnPropertySymbols(ss);
                  for (Ps = 0; Ys.length > Ps; Ps++) Ms.includes(qs = Ys[Ps]) || {}.propertyIsEnumerable.call(ss, qs) && (as[qs] = ss[qs])
                }
                return as
              }(ss, bs))),
              {
                type: as
              } = qs[0];
            this.mutationCb({
              id: Ms,
              type: as,
              commands: Ps
            }), this.pendingCanvasMutations.delete(ss)
          }
        },
        HP = class {
          constructor(ss) {
            var Ms;
            bM(this, "trackedLinkElements", new WeakSet), bM(this, "pendingDeferredSheets", new Set), bM(this, "mutationCb", void 0), bM(this, "adoptedStyleSheetCb", void 0), bM(this, "maskAllElementAttributes", void 0), bM(this, "maskAttributeFn", void 0), bM(this, "styleMirror", new Sq), this.mutationCb = ss.mutationCb, this.adoptedStyleSheetCb = ss.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (Ms = ss.maskAllElementAttributes) && void 0 !== Ms && Ms, this.maskAttributeFn = ss.maskAttributeFn
          }
          attachLinkElement(ss, Ms) {
            "_cssText" in Ms.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Ms.id,
                attributes: Ms.attributes
              }]
            }), this.trackLinkElement(ss)
          }
          beginDeferredLinkInlining(ss, Ms) {
            if (-1 === Ms || !ss.isConnected) return null;
            let qs = null,
              Ps = null;
            try {
              Ps = ss.sheet, Ps && (qs = function(ss) {
                const Ms = [];
                let qs = !1,
                  Ps = null;
                const as = new Map;

                function Ys(ss) {
                  const as = Ms.pop();
                  if ("group" === as.kind) {
                    if (null === ss) {
                      for (; Ms.length > 0 && "group" === Ms[Ms.length - 1].kind;) Ms.pop();
                      return void Ys(null)
                    }
                    const qs = Ms[Ms.length - 1];
                    return qs.parts.push(ss), void(qs.index += 1)
                  }
                  if (!as.importRule) return qs = !0, void(Ps = ss);
                  bs(Ms[Ms.length - 1], as.importRule, ss)
                }

                function bs(ss, Ms, qs) {
                  try {
                    let as;
                    try {
                      as = qs || XM(Ms)
                    } catch (ss) {
                      as = Ms.cssText
                    }
                    try {
                      var Ps;
                      as && (null === (Ps = Ms.styleSheet) || void 0 === Ps ? void 0 : Ps.href) && (as = nM(as, Ms.styleSheet.href))
                    } catch (ss) {}
                    as && ss.parts.push(as), ss.index += 1
                  } catch (ss) {
                    Ys(null)
                  }
                }

                function gs(ss) {
                  const qs = ss.rules[ss.index];
                  if ("sheet" === ss.kind && JM(qs)) {
                    const Ps = as.get(qs);
                    return null === Ps ? (ss.parts.push(qs.cssText), void(ss.index += 1)) : Ps ? void Ms.push({
                      kind: "sheet",
                      sheet: Ps.sheet,
                      rules: Ps.rules,
                      sheetHref: Ps.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: qs
                    }) : void bs(ss, qs, null)
                  }
                  if (function(ss, qs) {
                      try {
                        const Ps = function(ss) {
                          const Ms = ss;
                          if (!Ms.cssRules || 0 === Ms.cssRules.length) return null;
                          if (Ms.media && "string" == typeof Ms.media.mediaText) return `@media ${Ms.media.mediaText} {`;
                          if (iM(ss)) {
                            if ("number" == typeof Ms.type && 1 !== Ms.type) return null;
                            const qs = Ms.style ? Ms.style.cssText : "";
                            return `${ss.selectorText} {${qs?" "+qs:""}`
                          }
                          if ("containerName" in Ms) return "string" != typeof Ms.containerQuery || Ms.containerName && !DM.test(Ms.containerName) ? null : `@container ${Ms.containerName?`${Ms.containerName} `:""}${Ms.containerQuery} {`;
                          if ("string" == typeof Ms.conditionText) {
                            let Ps = "";
                            try {
                              var qs;
                              Ps = (null === (qs = ss.constructor) || void 0 === qs ? void 0 : qs.name) || ""
                            } catch (ss) {
                              return null
                            }
                            return "" === Ps || "Object" === Ps || "CSSSupportsRule" === Ps ? `@supports ${Ms.conditionText} {` : null
                          }
                          return "string" == typeof Ms.name ? "keyText" in Ms.cssRules[0] ? DM.test(Ms.name) ? `@keyframes ${Ms.name} {` : null : "" === Ms.name ? "@layer {" : tM.test(Ms.name) ? `@layer ${Ms.name} {` : null : null
                        }(ss);
                        if (null === Ps) return !1;
                        const as = qs.sheetHref;
                        return Ms.push({
                          kind: "group",
                          rules: Array.from(ss.cssRules),
                          sheetHref: as,
                          index: 0,
                          parts: [],
                          prelude: as ? nM(Ps, as) : Ps,
                          fixColons: "sheet" === qs.kind && iM(ss) && ss.selectorText.includes(":")
                        }), !0
                      } catch (ss) {
                        return !1
                      }
                    }(qs, ss)) return;
                  let Ps = qs.cssText;
                  "sheet" === ss.kind && iM(qs) && qs.selectorText.includes(":") && (Ps = OM(Ps)), ss.parts.push(ss.sheetHref ? nM(Ps, ss.sheetHref) : Ps), ss.index += 1
                }
                return function(ss) {
                  try {
                    const qs = ss.rules || ss.cssRules;
                    if (!qs) return !1;
                    rs(qs);
                    let Ps = ss.href;
                    !Ps && ss.ownerNode && (Ps = ss.ownerNode.baseURI);
                    const Ys = Array.from(qs);
                    return Ms.push({
                        kind: "sheet",
                        sheet: ss,
                        rules: Ys,
                        sheetHref: Ps,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(ss, Ms) {
                        const qs = [{
                          sheet: Ms,
                          rules: ss,
                          index: 0
                        }];
                        for (; qs.length > 0;) {
                          const Ms = qs[qs.length - 1];
                          if (Ms.index >= Ms.rules.length) {
                            qs.pop();
                            continue
                          }
                          const Ps = Ms.rules[Ms.index];
                          if (Ms.index += 1, !JM(Ps) || as.has(Ps)) continue;
                          let Ys = null;
                          try {
                            Ys = Ps.styleSheet
                          } catch (ss) {
                            as.set(Ps, null);
                            continue
                          }
                          if (Ys && !qs.some((ss => ss.sheet === Ys))) try {
                            const ss = Ys.rules || Ys.cssRules;
                            if (!ss) continue;
                            rs(ss);
                            let Ms = Ys.href;
                            !Ms && Ys.ownerNode && (Ms = Ys.ownerNode.baseURI);
                            const bs = Array.from(ss);
                            as.set(Ps, {
                              sheet: Ys,
                              rules: bs,
                              sheetHref: Ms
                            }), qs.push({
                              sheet: Ys,
                              rules: bs,
                              index: 0
                            })
                          } catch (ss) {}
                        }
                      }(Ys, ss), !0
                  } catch (ss) {
                    return !1
                  }
                }(ss) || (qs = !0), {
                  advance(ss) {
                    if (qs) return !0;
                    const as = Hs();
                    let bs = ss > 0 ? ss : 1;
                    try {
                      for (; !qs && bs > 0;) {
                        const qs = Ms[Ms.length - 1];
                        if (qs.index >= qs.rules.length) {
                          let Ms = null;
                          try {
                            if ("group" === qs.kind) {
                              const ss = qs.prelude + qs.parts.join("") + "}";
                              Ms = qs.fixColons ? OM(ss) : ss
                            } else Ms = zM(qs.parts.join(""))
                          } catch (ss) {}
                          Ys(Ms)
                        } else {
                          bs -= 1;
                          try {
                            gs(qs)
                          } catch (ss) {
                            Ys(null)
                          }
                        }
                      }
                    } catch (ss) {
                      qs = !0, Ps = null
                    } finally {
                      sM(Hs() - as)
                    }
                    return qs
                  },
                  text: () => qs ? Ps : null,
                  remainingRules() {
                    if (qs) return 0;
                    let ss = 0;
                    for (const qs of Ms) ss += qs.rules.length - qs.index;
                    return ss
                  }
                }
              }(Ps))
            } catch (ss) {}
            if (!qs || !Ps) return PM(), null;
            const as = qs;
            let Ys = !1;
            const bs = {
              sheet: Ps,
              invalidate() {
                Ys = !0
              }
            };
            this.pendingDeferredSheets.add(bs);
            let gs = !1;
            return {
              advance: qs => {
                if (gs) return !0;
                const vs = Hs(),
                  Fs = ks();
                let zs = !0;
                try {
                  if (Ys) return gs = !0, PM(), !0;
                  if (!as.advance(qs)) return zs = !1, !1;
                  gs = !0;
                  const bs = as.text();
                  if (!ss.isConnected) return !0;
                  let vs = null;
                  try {
                    vs = ss.sheet
                  } catch (ss) {}
                  return vs !== Ps ? (PM(), !0) : bs ? (this.emitCssTextMutation(ss, Ms, bs), !0) : (PM(), !0)
                } finally {
                  zs && this.pendingDeferredSheets.delete(bs), xs(Xs = Hs() - vs, null != (ds = Fs) ? ds : Ks) || (Ns.totalMs += Xs, Xs > Ns.slowestSliceMs && (Ns.slowestSliceMs = Xs))
                }
                var Xs, ds
              },
              remainingRules: () => as.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(bs)
              }
            }
          }
          onCssomSheetMutation(ss) {
            if (ss && 0 !== this.pendingDeferredSheets.size)
              for (const Ms of this.pendingDeferredSheets) Ms.sheet === ss && (this.pendingDeferredSheets.delete(Ms), Ms.invalidate())
          }
          inlineDeferredLinkElement(ss, Ms) {
            var qs;
            null === (qs = this.beginDeferredLinkInlining(ss, Ms)) || void 0 === qs || qs.advance(1 / 0)
          }
          emitCssTextMutation(ss, Ms, qs) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Ms,
                attributes: {
                  _cssText: WM({
                    element: ss,
                    name: "_cssText",
                    value: qs,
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
          adoptStyleSheets(ss, Ms) {
            if (0 === ss.length) return;
            const qs = {
                id: Ms,
                styleIds: []
              },
              Ps = [];
            for (const as of ss) {
              let ss;
              if (this.styleMirror.has(as)) ss = this.styleMirror.getId(as);
              else {
                const Ms = this.styleMirror.add(as);
                ss = Ms;
                const qs = Hs();
                try {
                  ms((() => {
                    try {
                      const ss = as.rules || as.cssRules;
                      ss && rs(ss)
                    } catch (ss) {}
                    Ps.push({
                      styleId: Ms,
                      rules: Array.from(as.rules || CSSRule, ((ss, Ms) => ({
                        rule: BM(ss, as.href),
                        index: Ms
                      })))
                    })
                  }))
                } finally {
                  sM(Hs() - qs)
                }
              }
              qs.styleIds.push(ss)
            }
            Ps.length > 0 && (qs.styles = Ps), this.adoptedStyleSheetCb(qs)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), mM.forEach((ss => ss.abort())), mM.clear()
          }
          trackStylesheetInLinkElement(ss) {}
        },
        KP = class {
          constructor() {
            bM(this, "nodeMap", new WeakMap), bM(this, "active", !1)
          }
          inOtherBuffer(ss, Ms) {
            const qs = this.nodeMap.get(ss);
            return qs && Array.from(qs).some((ss => ss !== Ms))
          }
          add(ss, Ms) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(ss, (this.nodeMap.get(ss) || new Set).add(Ms))
          }
          destroy() {}
        },
        nP = !1;
      try {
        if (2 !== Array.from([1], (ss => 2 * ss))[0]) {
          var IP;
          const ss = document.createElement("iframe");
          document.body.appendChild(ss), Array.from = (null === (IP = ss.contentWindow) || void 0 === IP ? void 0 : IP.Array.from) || Array.from, document.body.removeChild(ss)
        }
      } catch (ss) {
        console.debug("Unable to override Array.from", ss)
      }
      var kP = new GM,
        xP = new Set([vs.Mutation, vs.MediaInteraction, vs.StyleSheetRule, vs.CanvasMutation, vs.Font, vs.Log, vs.StyleDeclaration, vs.AdoptedStyleSheet]);

      function LP(ss) {
        const Ms = window;
        if ("function" == typeof Ms.requestIdleCallback) {
          const qs = Ms.requestIdleCallback(ss, {
            timeout: 2e3
          });
          return {
            cancel() {
              var ss;
              return null === (ss = Ms.cancelIdleCallback) || void 0 === ss ? void 0 : ss.call(Ms, qs)
            }
          }
        }
        const qs = setTimeout(ss, 250);
        return {
          cancel: () => clearTimeout(qs)
        }
      }

      function TP() {
        let ss, Ms = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          qs = !1,
          as = !1;
        const {
          emit: Ys,
          checkoutEveryNms: bs,
          checkoutEveryNth: Fs,
          blockClass: zs = "rr-block",
          blockSelector: Xs = null,
          ignoreClass: ds = "rr-ignore",
          ignoreSelector: os = null,
          maskTextClass: Bs = "rr-mask",
          maskTextSelector: Os = null,
          inlineStylesheet: is = !0,
          inlineStylesheetBudgetRules: Ds,
          maskAllInputs: ts,
          maskInputOptions: Gs,
          slimDOMOptions: Zs,
          maskInputFn: Us,
          maskTextFn: Qs,
          maskAllElementAttributes: Ws = !1,
          maskAttributeFn: Es,
          hooks: cs,
          packFn: Ss,
          sampling: Hs = {},
          dataURLOptions: Ks = {},
          canvasResolutionScale: ns,
          canvasMasking: ks,
          mousemoveWait: xs,
          recordDOM: Ls = !0,
          recordCanvas: Ts = !1,
          recordCrossOriginIframes: ls = !1,
          recordAfter: As = ("DOMContentLoaded" === Ms.recordAfter ? Ms.recordAfter : "load"),
          userTriggeredOnInput: fs = !1,
          collectFonts: Rs = !1,
          inlineImages: ys = !1,
          plugins: Cs,
          keepIframeSrcFn: es = () => !1,
          ignoreCSSAttributes: hs = new Set([]),
          attributeFilter: Ns,
          errorHandler: ws
        } = Ms;
        ! function(ss) {
          nq = ss
        }(ws);
        const rs = Ps({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, Ks),
          ms = !ls || window.parent === window;
        let sM = !1;
        if (!ms) try {
          window.parent.document && (sM = !1)
        } catch (Ms) {
          sM = !0
        }
        if (ms && !Ys) throw new Error("emit function is required");
        if (!ms && !sM) return () => {};
        void 0 !== xs && void 0 === Hs.mousemove && (Hs.mousemove = xs), kP.reset();
        const MM = !0 === ts ? {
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
          } : void 0 !== Gs ? Gs : {
            password: !0
          },
          PM = Yq(void 0 !== Zs && Zs);
        let YM;
        ! function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in ss && !ss.NodeList.prototype.forEach && (ss.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in ss && !ss.DOMTokenList.prototype.forEach && (ss.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let bM = 0;
        const gM = new Map;
        let vM, FM;
        const zM = ss => {
          for (const Ms of Cs || []) Ms.eventProcessor && (ss = Ms.eventProcessor(ss));
          return Ss && !sM && (ss = Ss(ss)), ss
        };
        EP = (ss, Ms) => {
          var qs;
          const Ps = ss;
          if (Ps.timestamp = Oq(), !(null === (qs = fq[0]) || void 0 === qs ? void 0 : qs.isFrozen()) || Ps.type === gs.FullSnapshot || Ps.type === gs.IncrementalSnapshot && xP.has(Ps.data.source) || fq.forEach((ss => ss.unfreeze())), ms) null == Ys || Ys(zM(Ps), Ms);
          else if (sM) {
            const ss = {
              type: "rrweb",
              event: zM(Ps),
              origin: window.location.origin,
              isCheckout: Ms
            };
            window.parent.postMessage(ss, "*")
          }
          if (Ps.type === gs.FullSnapshot) YM = Ps, bM = 0;
          else if (Ps.type === gs.IncrementalSnapshot) {
            if (Ps.data.source === vs.Mutation && Ps.data.isAttachIframe) return;
            bM++, (Fs && bM >= Fs || bs && Ps.timestamp - YM.timestamp > bs) && cP(!0)
          }
        };
        const XM = ss => {
            if (ss.removes && ss.removes.length > 0) {
              const Ms = ss.adds.length > 0 ? new Set(ss.adds.map((ss => ss.node.id))) : null,
                qs = new Set;
              if (ss.adds.length > 0)
                for (const Ps of ss.adds) {
                  const ss = kP.Gbs(Ps.node.id);
                  ss && "IFRAME" === ss.nodeName && qs.add(ss)
                }
              ss.removes.forEach((ss => {
                let {
                  id: Ps
                } = ss;
                if (Ms && Ms.has(Ps)) return;
                const as = OM.getIframeElementById(Ps);
                as && qs.has(as) ? OM.forgetIframeId(Ps) : (null == vM || vM(Ps), OM.removeIframeById(Ps))
              })), null == FM || FM(), OM.cleanupDetachedIframes()
            }
            EP({
              type: gs.IncrementalSnapshot,
              data: Ps({
                source: vs.Mutation
              }, ss)
            })
          },
          dM = ss => EP({
            type: gs.IncrementalSnapshot,
            data: Ps({
              source: vs.Scroll
            }, ss)
          }),
          oM = ss => EP({
            type: gs.IncrementalSnapshot,
            data: Ps({
              source: vs.CanvasMutation
            }, ss)
          }),
          BM = new HP({
            mutationCb: XM,
            adoptedStyleSheetCb: ss => EP({
              type: gs.IncrementalSnapshot,
              data: Ps({
                source: vs.AdoptedStyleSheet
              }, ss)
            }),
            maskAllElementAttributes: Ws,
            maskAttributeFn: Es
          }),
          OM = new qP({
            mirror: kP,
            mutationCb: XM,
            stylesheetManager: BM,
            recordCrossOriginIframes: ls,
            wrappedEmit: EP
          });
        for (const Ps of Cs || []) Ps.getMirror && Ps.getMirror({
          nodeMirror: kP,
          crossOriginIframeMirror: OM.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: OM.crossOriginIframeStyleMirror
        });
        const JM = new KP,
          iM = null == ks ? void 0 : ks.configured;
        SP = new pP({
          recordCanvas: Ts,
          mutationCb: oM,
          win: window,
          blockClass: zs,
          blockSelector: Xs,
          mirror: kP,
          sampling: Hs.canvas,
          dataURLOptions: rs,
          resolutionScale: ns,
          canvasMasking: ks
        });
        const DM = new PP({
          mutationCb: XM,
          scrollCb: dM,
          bypassOptions: {
            blockClass: zs,
            blockSelector: Xs,
            maskTextClass: Bs,
            maskTextSelector: Os,
            inlineStylesheet: is,
            maskInputOptions: MM,
            dataURLOptions: rs,
            maskTextFn: Qs,
            maskInputFn: Us,
            maskAllElementAttributes: Ws,
            maskAttributeFn: Es,
            recordCanvas: Ts,
            canvasMaskingConfigured: iM,
            inlineImages: ys,
            sampling: Hs,
            slimDOMOptions: PM,
            iframeManager: OM,
            stylesheetManager: BM,
            canvasManager: SP,
            keepIframeSrcFn: es,
            processedNodeManager: JM,
            attributeFilter: Ns
          },
          mirror: kP
        });
        cP = function() {
          let Ms = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (Ls) {
            us(Ds);
            try {
              if (EP({
                  type: gs.Meta,
                  data: {
                    href: window.location.href,
                    width: Dq(),
                    height: iq()
                  }
                }, Ms), qs) return;
              null == ss || ss.cancel(), ss = void 0, BM.reset(), DM.init(), fq.forEach((ss => ss.lock()));
              let Ps = null,
                as = [];
              try {
                Ps = function(ss, Ms) {
                  const {
                    mirror: qs = new GM,
                    blockClass: Ps = "rr-block",
                    blockSelector: as = null,
                    maskTextClass: Ys = "rr-mask",
                    maskTextSelector: bs = null,
                    inlineStylesheet: gs = !0,
                    inlineImages: vs = !1,
                    recordCanvas: Fs = !1,
                    canvasMaskingConfigured: zs,
                    maskAllInputs: Xs = !1,
                    maskTextFn: ds,
                    maskInputFn: os,
                    maskAllElementAttributes: Bs = !1,
                    maskAttributeFn: Os,
                    slimDOM: is = !1,
                    dataURLOptions: Ds,
                    preserveWhiteSpace: ts,
                    onSerialize: Gs,
                    onIframeLoad: Zs,
                    iframeLoadTimeout: Us,
                    onIframeListenerRegistered: Qs,
                    onStylesheetLoad: Ws,
                    stylesheetLoadTimeout: Es,
                    keepIframeSrcFn: cs = () => !1,
                    maxDepth: Ss,
                    inlineStylesheetBudgetRules: ps
                  } = Ms || {}, Hs = !0 === Xs ? {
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
                  } : !1 === Xs ? {
                    password: !0
                  } : Xs, Ks = Yq(is);
                  us(ps);
                  try {
                    return aq(ss, {
                      doc: ss,
                      mirror: qs,
                      blockClass: Ps,
                      blockSelector: as,
                      maskTextClass: Ys,
                      maskTextSelector: bs,
                      skipChild: !1,
                      inlineStylesheet: gs,
                      maskInputOptions: Hs,
                      maskTextFn: ds,
                      maskInputFn: os,
                      maskAllElementAttributes: Bs,
                      maskAttributeFn: Os,
                      slimDOMOptions: Ks,
                      dataURLOptions: Ds,
                      inlineImages: vs,
                      recordCanvas: Fs,
                      canvasMaskingConfigured: zs,
                      preserveWhiteSpace: ts,
                      onSerialize: Gs,
                      onIframeLoad: Zs,
                      iframeLoadTimeout: Us,
                      onIframeListenerRegistered: Qs,
                      onStylesheetLoad: Ws,
                      stylesheetLoadTimeout: Es,
                      keepIframeSrcFn: cs,
                      newlyAddedElement: !1,
                      maxDepth: Ss
                    })
                  } finally {
                    Vs()
                  }
                }(document, {
                  mirror: kP,
                  blockClass: zs,
                  blockSelector: Xs,
                  maskTextClass: Bs,
                  maskTextSelector: Os,
                  inlineStylesheet: is,
                  maskAllInputs: MM,
                  inlineStylesheetBudgetRules: Ds,
                  maskTextFn: Qs,
                  maskInputFn: Us,
                  maskAllElementAttributes: Ws,
                  maskAttributeFn: Es,
                  slimDOM: PM,
                  dataURLOptions: rs,
                  recordCanvas: Ts,
                  canvasMaskingConfigured: iM,
                  inlineImages: ys,
                  onSerialize(ss) {
                    Wq(ss, kP) && OM.addIframe(ss), Eq(ss, kP) && BM.trackLinkElement(ss), cq(ss) && DM.addShadowRoot(ps.shadowRoot(ss), document)
                  },
                  onIframeLoad(ss, Ms) {
                    OM.attachIframe(ss, Ms), DM.observeAttachShadow(ss)
                  },
                  onIframeListenerRegistered(ss, Ms) {
                    OM.registerLoadListenerDisposer(ss, Ms)
                  },
                  onStylesheetLoad(ss, Ms) {
                    BM.attachLinkElement(ss, Ms)
                  },
                  keepIframeSrcFn: es
                })
              } finally {
                as = qM()
              }
              if (qs) return;
              if (!Ps) return console.warn("Failed to snapshot the document");
              if (EP({
                  type: gs.FullSnapshot,
                  data: {
                    node: Ps,
                    initialOffset: Jq(window)
                  }
                }, Ms), qs) return;
              if (fq.forEach((ss => ss.unlock())), SP.onFullSnapshot(), as.length) {
                const Ms = function(ss, Ms, qs) {
                  let Ps = !1,
                    as = null,
                    Ys = 0,
                    bs = null;
                  const gs = () => null !== bs || ss.length > Ys,
                    vs = () => {
                      const qs = ss[Ys];
                      ss[Ys] = null, Ys += 1, qs && Fq((() => {
                        bs = Ms.beginDeferredLinkInlining(qs, kP.getId(qs))
                      }))
                    },
                    Fs = () => {
                      if (!bs) return;
                      const ss = bs;
                      let Ms = !0;
                      Fq((() => {
                        Ms = ss.advance(200)
                      })), Ms && (bs = null)
                    },
                    zs = ss => {
                      if (as = null, Ps) return;
                      let Ms = 0;
                      do {
                        try {
                          bs || vs(), Fs()
                        } catch (ss) {
                          null == bs || bs.discard(), bs = null, aM(1)
                        }
                        Ms += 1
                      } while (!Ps && gs() && (ss ? !ss.didTimeout && ss.timeRemaining() > 5 : 10 > Ms));
                      Ps || (gs() ? as = LP(zs) : qs())
                    };
                  return as = LP(zs), {
                    cancel() {
                      Ps = !0, null == bs || bs.discard(), bs = null, null == as || as.cancel(), as = null
                    },
                    flush() {
                      if (Ps) return;
                      Ps = !0, null == as || as.cancel(), as = null;
                      let Ms = 0,
                        zs = 0;
                      for (; gs() && 50 > Ms;) {
                        bs || vs();
                        const qs = bs;
                        if (qs)
                          if (Math.floor(qs.remainingRules() / 200) + 1 > 50 - Ms) qs.discard(), bs = null, zs += 1;
                          else {
                            try {
                              Fs()
                            } catch (ss) {
                              null == bs || bs.discard(), bs = null, zs += 1
                            }
                            Ms += 1
                          }
                      }
                      if (gs() || zs > 0) {
                        let Ms = zs + (null !== bs ? 1 : 0);
                        for (let qs = Ys; ss.length > qs; qs++) null !== ss[qs] && (Ms += 1);
                        aM(Ms), null == bs || bs.discard(), bs = null
                      }
                      qs()
                    }
                  }
                }(as, BM, (() => {
                  ss === Ms && (ss = void 0)
                }));
                ss = Ms
              }
              ls && OM.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && BM.adoptStyleSheets(document.adoptedStyleSheets, kP.getId(document))
            } finally {
              Vs()
            }
          }
        };
        try {
          const Ms = [];
          Ms.push(gq("pagehide", (() => {
            try {
              null == ss || ss.flush()
            } catch (Ms) {}
            ss = void 0
          }), window));
          for (const ss of ["visibilitychange", "freeze", "resume"]) Ms.push(gq(ss, Is, document));
          vM = ss => {
            const qs = gM.get(ss);
            qs && (qs.forEach((ss => {
              Fq(ss);
              const qs = Ms.indexOf(ss); - 1 !== qs && Ms.splice(qs, 1)
            })), gM.delete(ss))
          }, FM = () => {
            for (const [Ms] of gM) {
              const qs = kP.Gbs(Ms);
              if (qs) try {
                qs.contentDocument && qs.contentDocument.defaultView || null == vM || vM(Ms)
              } catch (ss) {
                null == vM || vM(Ms)
              } else null == vM || vM(Ms)
            }
          };
          const Ys = ss => {
            var Ms;
            return Aq(jq)({
              mutationCb: XM,
              mousemoveCb: (ss, Ms) => EP({
                type: gs.IncrementalSnapshot,
                data: {
                  source: Ms,
                  positions: ss
                }
              }),
              mouseInteractionCb: ss => EP({
                type: gs.IncrementalSnapshot,
                data: Ps({
                  source: vs.MouseInteraction
                }, ss)
              }),
              scrollCb: dM,
              viewportResizeCb: ss => EP({
                type: gs.IncrementalSnapshot,
                data: Ps({
                  source: vs.ViewportResize
                }, ss)
              }),
              inputCb: ss => EP({
                type: gs.IncrementalSnapshot,
                data: Ps({
                  source: vs.Input
                }, ss)
              }),
              mediaInteractionCb: ss => EP({
                type: gs.IncrementalSnapshot,
                data: Ps({
                  source: vs.MediaInteraction
                }, ss)
              }),
              styleSheetRuleCb: ss => EP({
                type: gs.IncrementalSnapshot,
                data: Ps({
                  source: vs.StyleSheetRule
                }, ss)
              }),
              styleDeclarationCb: ss => EP({
                type: gs.IncrementalSnapshot,
                data: Ps({
                  source: vs.StyleDeclaration
                }, ss)
              }),
              canvasMutationCb: oM,
              fontCb: ss => EP({
                type: gs.IncrementalSnapshot,
                data: Ps({
                  source: vs.Font
                }, ss)
              }),
              selectionCb(ss) {
                EP({
                  type: gs.IncrementalSnapshot,
                  data: Ps({
                    source: vs.Selection
                  }, ss)
                })
              },
              customElementCb(ss) {
                EP({
                  type: gs.IncrementalSnapshot,
                  data: Ps({
                    source: vs.CustomElement
                  }, ss)
                })
              },
              blockClass: zs,
              ignoreClass: ds,
              ignoreSelector: os,
              maskTextClass: Bs,
              maskTextSelector: Os,
              maskInputOptions: MM,
              inlineStylesheet: is,
              sampling: Hs,
              recordDOM: Ls,
              recordCanvas: Ts,
              canvasMaskingConfigured: iM,
              inlineImages: ys,
              userTriggeredOnInput: fs,
              collectFonts: Rs,
              doc: ss,
              maskInputFn: Us,
              maskTextFn: Qs,
              maskAllElementAttributes: Ws,
              maskAttributeFn: Es,
              keepIframeSrcFn: es,
              blockSelector: Xs,
              slimDOMOptions: PM,
              dataURLOptions: rs,
              mirror: kP,
              iframeManager: OM,
              stylesheetManager: BM,
              shadowDomManager: DM,
              processedNodeManager: JM,
              canvasManager: SP,
              ignoreCSSAttributes: hs,
              attributeFilter: Ns,
              plugins: (null == Cs || null === (Ms = Cs.filter((ss => ss.observer))) || void 0 === Ms ? void 0 : Ms.map((ss => ({
                name: ss.name,
                observer: ss.observer,
                options: ss.options,
                callback: Ms => EP({
                  type: gs.Plugin,
                  data: {
                    plugin: ss.name,
                    payload: Ms
                  }
                })
              })))) || []
            }, cs)
          };
          OM.addLoadListener((ss => {
            try {
              const qs = kP.getId(ss),
                Ps = Ys(ss.contentDocument);
              if ("function" == typeof Ps && (Ms.push(Ps), -1 !== qs)) {
                let ss = gM.get(qs);
                ss || (ss = new Set, gM.set(qs, ss)), ss.add(Ps)
              }
            } catch (Ms) {
              console.warn(Ms)
            }
          })), OM.addPageHideListener((ss => {
            const Ms = kP.getId(ss);
            null == vM || vM(Ms), eq(ss)
          }));
          let bs = -1;
          const Fs = ss => EP({
              type: gs.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: ss
              }
            }),
            Ds = () => {
              var ss, Ms, qs, Ps;
              const as = document,
                Ys = null !== (ss = null !== (Ms = null !== (qs = null !== (Ps = as.fullscreenElement) && void 0 !== Ps ? Ps : as.webkitFullscreenElement) && void 0 !== qs ? qs : as.mozFullScreenElement) && void 0 !== Ms ? Ms : as.msFullscreenElement) && void 0 !== ss ? ss : null,
                gs = Ys ? kP.getId(Ys) : -1;
              gs !== bs && (-1 !== bs && Fs({
                id: bs,
                enter: !1
              }), bs = gs, -1 !== gs && Fs({
                id: gs,
                enter: !0
              }))
            },
            ts = () => {
              if (qs || as) return;
              if (as = !0, cP(), qs) return;
              const ss = Ys(document);
              qs ? "function" == typeof ss && zq([ss]) : ("function" == typeof ss && Ms.push(ss), Ms.push(gq("fullscreenchange", Ds)), Ms.push(gq("webkitfullscreenchange", Ds)), Ms.push(gq("mozfullscreenchange", Ds)), Ms.push(gq("MSFullscreenChange", Ds)), nP = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? ts() : (Ms.push(gq("DOMContentLoaded", (() => {
            EP({
              type: gs.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === As && setTimeout(ts, 0)
          }))), Ms.push(gq("load", (() => {
            EP({
              type: gs.Load,
              data: {}
            }), "load" === As && ts()
          }), window))), () => {
            qs = !0;
            try {
              null == ss || ss.flush()
            } catch (Ms) {}
            ss = void 0, zq(Ms), JM.destroy(), OM.removeLoadListener(), OM.destroy(), gM.clear(), DM.reset(), kP.reset(), nP = !1, nq = void 0
          }
        } catch (Ms) {
          console.warn(Ms)
        }
      }
      TP.addCustomEvent = (ss, Ms) => {
        if (!nP) throw new Error("please add custom event after start recording");
        EP({
          type: gs.Custom,
          data: {
            tag: ss,
            payload: Ms
          }
        })
      }, TP.freezePage = () => {
        fq.forEach((ss => ss.freeze()))
      }, TP.takeFullSnapshot = ss => {
        if (!nP) throw new Error("please take full snapshot after start recording");
        cP(ss)
      }, TP.isRecording = () => nP, TP.mirror = kP, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var lP = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${lP.source}`, "i"), new RegExp(lP.source, "gi"), "0".repeat(32), "0".repeat(16);
      var AP = Object.create(null);

      function fP(ss) {
        return fP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
          return typeof ss
        } : function(ss) {
          return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
        }, fP(ss)
      }

      function RP(ss, Ms, qs) {
        return (Ms = function(ss) {
          var Ms = function(ss) {
            if ("object" != fP(ss) || !ss) return ss;
            var Ms = ss[Symbol.toPrimitive];
            if (void 0 !== Ms) {
              var qs = Ms.call(ss, "string");
              if ("object" != fP(qs)) return qs;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ss)
          }(ss);
          return "symbol" == fP(Ms) ? Ms : Ms + ""
        }(Ms)) in ss ? Object.defineProperty(ss, Ms, {
          value: qs,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ss[Ms] = qs, ss
      }
      AP.Node = Object.create(null), AP.ShadowRoot = Object.create(null), AP.MutationObserver = Object.create(null), AP.Element = Object.create(null);
      var yP = class {
          constructor(ss) {
            RP(this, "fileName", void 0), RP(this, "functionName", void 0), RP(this, "lineNumber", void 0), RP(this, "columnNumber", void 0), this.fileName = ss.fileName || "", this.functionName = ss.functionName || "", this.lineNumber = ss.lineNumber, this.columnNumber = ss.columnNumber
          }
          toString() {
            const ss = this.lineNumber || "",
              Ms = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${ss}:${Ms})` : `${this.fileName}:${ss}:${Ms}`
          }
        },
        CP = /(^|@)\S+:\d+/,
        eP = /^\s*at .*(\S+:\d+|\(native\))/m,
        hP = /^(eval@)?(\[native code])?$/,
        NP = {
          parse(ss) {
            return ss ? void 0 !== ss.stacktrace || void 0 !== ss["opera#sourceloc"] ? this.parseOpera(ss) : ss.stack && ss.stack.match(eP) ? this.parseV8OrIE(ss) : ss.stack ? this.parseFFOrSafari(ss) : [] : []
          },
          extractLocation(ss) {
            if (-1 === ss.indexOf(":")) return [ss];
            const Ms = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(ss.replace(/[()]/g, ""));
            if (!Ms) throw new Error(`Cannot parse given url: ${ss}`);
            return [Ms[1], Ms[2] || void 0, Ms[3] || void 0]
          },
          parseV8OrIE(ss) {
            return ss.stack.split("\n").filter((function(ss) {
              return !!ss.match(eP)
            }), this).map((function(ss) {
              ss.indexOf("(eval ") > -1 && (ss = ss.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let Ms = ss.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const qs = Ms.match(/ (\((.+):(\d+):(\d+)\)$)/);
              Ms = qs ? Ms.replace(qs[0], "") : Ms;
              const Ps = Ms.split(/\s+/).slice(1),
                as = this.extractLocation(qs ? qs[1] : Ps.pop());
              return new yP({
                functionName: Ps.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(as[0]) > -1 ? void 0 : as[0],
                lineNumber: as[1],
                columnNumber: as[2]
              })
            }), this)
          },
          parseFFOrSafari(ss) {
            return ss.stack.split("\n").filter((function(ss) {
              return !ss.match(hP)
            }), this).map((function(ss) {
              if (ss.indexOf(" > eval") > -1 && (ss = ss.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === ss.indexOf("@") && -1 === ss.indexOf(":")) return new yP({
                functionName: ss
              });
              {
                const Ms = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  qs = ss.match(Ms),
                  Ps = qs && qs[1] ? qs[1] : void 0,
                  as = this.extractLocation(ss.replace(Ms, ""));
                return new yP({
                  functionName: Ps,
                  fileName: as[0],
                  lineNumber: as[1],
                  columnNumber: as[2]
                })
              }
            }), this)
          },
          parseOpera(ss) {
            return !ss.stacktrace || ss.message.indexOf("\n") > -1 && ss.message.split("\n").length > ss.stacktrace.split("\n").length ? this.parseOpera9(ss) : ss.stack ? this.parseOpera11(ss) : this.parseOpera10(ss)
          },
          parseOpera9(ss) {
            const Ms = /Line (\d+).*script (?:in )?(\S+)/i,
              qs = ss.message.split("\n"),
              Ps = [];
            for (let as = 2, Ys = qs.length; Ys > as; as += 2) {
              const ss = Ms.exec(qs[as]);
              ss && Ps.push(new yP({
                fileName: ss[2],
                lineNumber: parseFloat(ss[1])
              }))
            }
            return Ps
          },
          parseOpera10(ss) {
            const Ms = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              qs = ss.stacktrace.split("\n"),
              Ps = [];
            for (let as = 0, Ys = qs.length; Ys > as; as += 2) {
              const ss = Ms.exec(qs[as]);
              ss && Ps.push(new yP({
                functionName: ss[3] || void 0,
                fileName: ss[2],
                lineNumber: parseFloat(ss[1])
              }))
            }
            return Ps
          },
          parseOpera11(ss) {
            return ss.stack.split("\n").filter((function(ss) {
              return !!ss.match(CP) && !ss.match(/^Error created at/)
            }), this).map((function(ss) {
              const Ms = ss.split("@"),
                qs = this.extractLocation(Ms.pop());
              return new yP({
                functionName: (Ms.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: qs[0],
                lineNumber: qs[1],
                columnNumber: qs[2]
              })
            }), this)
          }
        };

      function uP(ss) {
        if (!ss || !ss.outerHTML) return "";
        let Ms = "";
        for (; ss.parentElement;) {
          let qs = ss.localName;
          if (!qs) break;
          qs = qs.toLowerCase();
          const Ps = ss.parentElement,
            as = [];
          if (Ps.children && Ps.children.length > 0)
            for (let ss = 0; Ps.children.length > ss; ss++) {
              const Ms = Ps.children[ss];
              Ms.localName && Ms.localName.toLowerCase && Ms.localName.toLowerCase() === qs && as.push(Ms)
            }
          as.length > 1 && (qs += `:eq(${as.indexOf(ss)})`), Ms = qs + (Ms ? ">" + Ms : ""), ss = Ps
        }
        return Ms
      }

      function VP(ss) {
        return Array.isArray(ss)
      }

      function wP(ss) {
        return "object" == typeof ss && null !== ss && !VP(ss)
      }

      function rP(ss, Ms) {
        if (0 === Ms) return !0;
        const qs = Object.keys(ss);
        for (const Ps of qs)
          if (wP(ss[Ps]) && rP(ss[Ps], Ms - 1)) return !0;
        return !1
      }

      function jP(ss, Ms) {
        const qs = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(qs, Ms);
        const Ps = [],
          as = [];
        return JSON.stringify(ss, (function(ss, Ms) {
          if (Ps.length > 0) {
            const qs = Ps.indexOf(this);
            ~qs ? Ps.splice(qs + 1) : Ps.push(this), ~qs ? as.splice(qs, 1 / 0, ss) : as.push(ss), ~Ps.indexOf(Ms) && (Ms = Ps[0] === Ms ? "[Circular ~]" : "[Circular ~." + as.slice(0, Ps.indexOf(Ms)).join(".") + "]")
          } else Ps.push(Ms);
          if (null === Ms) return Ms;
          if (void 0 === Ms) return "undefined";
          if (wP(Ys = Ms) && Object.keys(Ys).length > qs.numOfKeysLimit || "function" == typeof Ys || wP(Ys) && rP(Ys, qs.depthOfLimit)) return function(ss) {
            let Ms = ss.toString();
            return qs.stringLengthLimit && Ms.length > qs.stringLengthLimit && (Ms = `${Ms.slice(0,qs.stringLengthLimit)}...`), Ms
          }(Ms);
          var Ys;
          if ("bigint" == typeof Ms) return Ms.toString() + "n";
          if (Ms instanceof Event) {
            const ss = {};
            for (const qs in Ms) {
              const Ps = Ms[qs];
              ss[qs] = VP(Ps) ? uP(Ps.length ? Ps[0] : null) : Ps
            }
            return ss
          }
          return Ms instanceof Node ? Ms instanceof HTMLElement ? Ms ? Ms.outerHTML : "" : Ms.nodeName : Ms instanceof Error ? Ms.stack ? Ms.stack + "\nEnd of stack for Error object" : Ms.name + ": " + Ms.message : Ms
        }))
      }
      var mP = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function sa(ss, Ms, qs) {
        const Ps = qs ? Object.assign({}, mP, qs) : mP,
          as = Ps.logger;
        if (!as) return () => {};
        let Ys;
        Ys = "string" == typeof as ? Ms[as] : as;
        let bs = 0,
          gs = !1,
          vs = !0;
        const Fs = [];
        if (Ps.level.includes("error")) {
          const qs = Ms => {
            const qs = Ms.message;
            ss({
              level: "error",
              trace: NP.parse(Ms.error).map((ss => ss.toString())),
              payload: [jP(qs, Ps.stringifyOptions)]
            })
          };
          Ms.addEventListener("error", qs), Fs.push((() => {
            Ms.removeEventListener("error", qs)
          }));
          const as = Ms => {
            let qs, as;
            Ms.reason instanceof Error ? (qs = Ms.reason, as = [jP(`Uncaught (in promise) ${qs.name}: ${qs.message}`, Ps.stringifyOptions)]) : (qs = new Error, as = [jP("Uncaught (in promise)", Ps.stringifyOptions), jP(Ms.reason, Ps.stringifyOptions)]), ss({
              level: "error",
              trace: NP.parse(qs).map((ss => ss.toString())),
              payload: as
            })
          };
          Ms.addEventListener("unhandledrejection", as), Fs.push((() => {
            Ms.removeEventListener("unhandledrejection", as)
          }))
        }
        for (const Xs of Ps.level) Fs.push(zs(Ys, Xs));
        return () => {
          vs = !1, Fs.forEach((ss => ss()))
        };

        function zs(Ms, qs) {
          return Ms[qs] ? function(as, Ys) {
            try {
              if (!(Ys in as)) return () => {};
              const Fs = as[Ys],
                zs = {
                  next: Fs
                },
                Xs = (as => function() {
                  for (var Ys = arguments.length, Fs = new Array(Ys), zs = 0; zs < Ys; zs++) Fs[zs] = arguments[zs];
                  if (as.apply(Ms, Fs), vs && !("assert" === qs && Fs[0] || gs)) {
                    gs = !0;
                    try {
                      const Ms = NP.parse(new Error).map((ss => ss.toString())).splice(1),
                        as = ("assert" === qs ? Fs.slice(1) : Fs).map((ss => jP(ss, Ps.stringifyOptions)));
                      bs++, Ps.lengthThreshold > bs ? ss({
                        level: qs,
                        trace: Ms,
                        payload: as
                      }) : bs === Ps.lengthThreshold && ss({
                        level: "warn",
                        trace: [],
                        payload: [jP("The number of log records reached the threshold.")]
                      })
                    } catch (ss) {
                      as.apply(Ms, ["rrweb logger error:", ss, ...Fs])
                    } finally {
                      gs = !1
                    }
                  }
                })((function() {
                  for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
                  return zs.next.apply(this, Ms)
                }));
              return "function" == typeof Xs && (Xs.prototype = Xs.prototype || {}, Object.defineProperties(Xs, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: Fs
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: zs
                }
              })), as[Ys] = Xs, () => {
                if (as[Ys] === Xs) return void(as[Ys] = zs.next);
                const ss = ss => {
                  var Ms;
                  return "function" == typeof ss ? null !== (Ms = ss.__rrweb_layer__) && void 0 !== Ms ? Ms : ss.__posthog_layer__ : void 0
                };
                let Ms = as[Ys],
                  qs = ss(Ms);
                for (; qs;) {
                  if (qs.next === Xs) return void(qs.next = zs.next);
                  Ms = qs.next, qs = ss(Ms)
                }
              }
            } catch (ss) {
              return () => {}
            }
          }(Ms, qs) : () => {}
        }
      }
      const Ma = "u" > typeof window ? window : void 0,
        qa = "u" > typeof globalThis ? globalThis : Ma,
        Pa = null == qa ? void 0 : qa.document,
        aa = null == qa ? void 0 : qa.location;
      null != qa && qa.XMLHttpRequest && new qa.XMLHttpRequest;
      const Ya = "undefined" != typeof globalThis ? globalThis : Ma;
      Ya && "undefined" == typeof self && (Ya.self = Ya), Ya && "undefined" == typeof File && (Ya.File = function() {});
      const ba = null != Ma ? Ma : {},
        ga = Object.prototype,
        va = ga.hasOwnProperty,
        Fa = ga.toString,
        za = Array.isArray || function(ss) {
          return "[object Array]" === Fa.call(ss)
        },
        Xa = ss => "function" == typeof ss,
        da = ss => ss === Object(ss) && !za(ss),
        oa = ss => void 0 === ss,
        Ba = ss => "[object String]" == Fa.call(ss),
        Oa = ss => null === ss,
        Ja = ss => oa(ss) || Oa(ss),
        ia = ss => "[object Number]" == Fa.call(ss) && ss == ss,
        Da = ss => "[object Boolean]" === Fa.call(ss),
        ta = ss => ss instanceof FormData;

      function Ga(ss, Ms, qs, Ps, as) {
        return Ms > qs && (Ps.warn("min cannot be greater than max."), Ms = qs), ia(ss) ? ss > qs ? (Ps.warn(" cannot be  greater than max: " + qs + ". Using max value instead."), qs) : Ms > ss ? (Ps.warn(" cannot be less than min: " + Ms + ". Using min value instead."), Ms) : ss : (Ps.warn(" must be a number. using max or fallback. max: " + qs + ", fallback: " + as), Ga(null != as ? as : qs, Ms, qs, Ps))
      }
      var Za = class {
        constructor(ss) {
          this.C = {}, this.I = ss.I, this.R = Ga(ss.bucketSize, 0, 100, ss.A), this.$ = Ga(ss.refillRate, 0, this.R, ss.A), this.O = Ga(ss.refillInterval, 0, 864e5, ss.A)
        }
        F(ss, Ms) {
          const qs = Math.floor((Ms - ss.lastAccess) / this.O);
          qs > 0 && (ss.tokens = Math.min(ss.tokens + qs * this.$, this.R), ss.lastAccess = ss.lastAccess + qs * this.O)
        }
        consumeRateLimit(ss) {
          var Ms;
          const qs = Date.now(),
            Ps = String(ss);
          let as = this.C[Ps];
          return as ? this.F(as, qs) : (as = {
            tokens: this.R,
            lastAccess: qs
          }, this.C[Ps] = as), 0 === as.tokens || (as.tokens--, 0 === as.tokens && (null === (Ms = this.I) || void 0 === Ms || Ms.call(this, ss)), 0 === as.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function Ua(ss) {
        return ss ? ss.split("#")[0] : ss
      }
      const Qa = "NativeGzipValidationError";
      let Wa;
      const Ea = ss => {
          throw function(ss, Ms) {
            const qs = new Error(Ms);
            try {
              Object.defineProperty(qs, "name", {
                value: ss,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (ss) {}
            return qs
          }(Qa, `Native gzip produced invalid output: ${ss}`)
        },
        ca = (Sa = Ys((function*(ss, Ms) {
          18 > ss.size && Ea("too-short");
          const qs = new Uint8Array(yield ss.slice(0, 10).arrayBuffer());
          var Ps;
          (2 > (Ps = qs).length || 31 !== Ps[0] || 139 !== Ps[1] || 8 !== qs[2]) && Ea("invalid-header");
          const as = new DataView(yield ss.slice(ss.size - 8).arrayBuffer());
          as.getUint32(0, !0) !== (ss => {
            const Ms = (() => {
              if (Wa) return Wa;
              Wa = [];
              for (let ss = 0; 256 > ss; ss++) {
                let Ms = ss;
                for (let ss = 0; 8 > ss; ss++) Ms = 1 & Ms ? 3988292384 ^ Ms >>> 1 : Ms >>> 1;
                Wa[ss] = Ms >>> 0
              }
              return Wa
            })();
            let qs = 4294967295;
            for (let Ps = 0; ss.length > Ps; Ps++) qs = Ms[255 & (qs ^ ss[Ps])] ^ qs >>> 8;
            return (4294967295 ^ qs) >>> 0
          })(Ms) && Ea("invalid-crc");
          const Ys = Ms.length >>> 0;
          as.getUint32(4, !0) !== Ys && Ea("invalid-size")
        })), function(ss, Ms) {
          return Sa.apply(this, arguments)
        });
      var Sa;

      function pa() {
        return pa = Ys((function*(ss) {
          let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            qs = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const Ms = (new TextEncoder).encode(ss),
              qs = new globalThis.CompressionStream("gzip"),
              as = qs.writable.getWriter(),
              bs = as.write(Ms).then((() => as.close())).catch((Ps = Ys((function*(ss) {
                try {
                  yield as.abort(ss)
                } catch (ss) {}
                throw ss
              })), function(ss) {
                return Ps.apply(this, arguments)
              })),
              gs = new Response(qs.readable).blob(),
              [vs] = yield Promise.all([gs, bs]);
            return yield ca(vs, Ms), vs
          } catch (ss) {
            if (null == qs ? void 0 : qs.rethrow) throw ss;
            return Ms && console.error("Failed to gzip compress data", ss), null
          }
          var Ps
        })), pa.apply(this, arguments)
      }
      const Ha = "0.9.4",
        Ka = {
          DEBUG: !1,
          LIB_VERSION: Ha,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: Ha
        },
        na = function(ss) {
          let {
            debugEnabled: Ms
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const qs = {
            N(qs) {
              let Ps;
              try {
                Ps = typeof window > "u" ? void 0 : window
              } catch (ss) {
                return
              }
              for (var as = arguments.length, Ys = new Array(as > 1 ? as - 1 : 0), bs = 1; bs < as; bs++) Ys[bs - 1] = arguments[bs];
              Ps && (Ka.DEBUG || Ps.POSTHOG_DEBUG || Ms) && !oa(Ps.console) && Ps.console && ("__rrweb_original__" in Ps.console[qs] ? Ps.console[qs].__rrweb_original__ : Ps.console[qs])(ss, ...Ys)
            },
            debug() {
              for (var ss = arguments.length, Ms = new Array(ss), Ps = 0; Ps < ss; Ps++) Ms[Ps] = arguments[Ps];
              qs.N("debug", ...Ms)
            },
            info() {
              for (var ss = arguments.length, Ms = new Array(ss), Ps = 0; Ps < ss; Ps++) Ms[Ps] = arguments[Ps];
              qs.N("log", ...Ms)
            },
            warn() {
              for (var ss = arguments.length, Ms = new Array(ss), Ps = 0; Ps < ss; Ps++) Ms[Ps] = arguments[Ps];
              qs.N("warn", ...Ms)
            },
            error() {
              for (var ss = arguments.length, Ms = new Array(ss), Ps = 0; Ps < ss; Ps++) Ms[Ps] = arguments[Ps];
              qs.N("error", ...Ms)
            },
            critical() {
              for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
              console.error(ss, ...qs)
            },
            uninitializedWarning(ss) {
              qs.error(`You must initialize PostHog before calling ${ss}`)
            },
            createLogger: (Ms, qs) => na(`${ss} ${Ms}`, qs)
          };
          return qs
        },
        Ia = na("[PostHog.js]"),
        ka = Ia.createLogger;

      function xa(ss, Ms) {
        if (!Ja(ss))
          if (za(ss)) ss.forEach(Ms);
          else if (ta(ss)) ss.forEach(((ss, qs) => Ms(ss, qs)));
        else
          for (const qs in ss) va.call(ss, qs) && Ms(ss[qs], qs)
      }

      function La(ss, Ms, qs, Ps) {
        const {
          capture: as = !1,
          passive: Ys = !0
        } = null != Ps ? Ps : {};
        null == ss || ss.addEventListener(Ms, qs, {
          capture: as,
          passive: Ys
        })
      }
      const Ta = ["localhost", "127.0.0.1"],
        la = ss => {
          const Ms = null == Pa ? void 0 : Pa.createElement("a");
          return oa(Ms) ? null : (Ms.href = ss, Ms)
        },
        Aa = () => {},
        fa = ss => {
          var Ms;
          if (Xa(ss)) return null !== (Ms = ss.__posthog_layer__) && void 0 !== Ms ? Ms : ss.__rrweb_layer__
        };

      function Ra(ss, Ms, qs) {
        try {
          if (!(Ms in ss)) return Aa;
          const Ps = {
              next: ss[Ms]
            },
            as = qs((function() {
              for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
              return Ps.next.apply(this, Ms)
            }));
          return Xa(as) && (as.prototype = as.prototype || {}, Object.defineProperties(as, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: Ps
            }
          })), ss[Ms] = as, () => {
            if (ss[Ms] === as) return void(ss[Ms] = Ps.next);
            let qs = ss[Ms],
              Ys = fa(qs);
            for (; Ys;) {
              if (Ys.next === as) return void(Ys.next = Ps.next);
              qs = Ys.next, Ys = fa(qs)
            }
          }
        } catch (ss) {
          return Aa
        }
      }

      function ya(ss, Ms) {
        var qs;
        const Ps = function(ss) {
            try {
              return "string" == typeof ss ? new URL(ss).hostname : "url" in ss ? new URL(ss.url).hostname : ss.hostname
            } catch (ss) {
              return null
            }
          }(ss),
          as = {
            hostname: Ps,
            isHostDenied: !1
          };
        if (!(null === (qs = Ms.payloadHostDenyList) || void 0 === qs ? void 0 : qs.length) || !(null == Ps ? void 0 : Ps.trim().length)) return as;
        for (const Ys of Ms.payloadHostDenyList)
          if (Ps.endsWith(Ys)) return {
            hostname: Ps,
            isHostDenied: !0
          };
        return as
      }

      function Ca(ss) {
        var Ms;
        const qs = null == Ma || null === (Ms = Ma.location) || void 0 === Ms ? void 0 : Ms.href;
        return oa(qs) ? void 0 : function(ss, Ms) {
          var qs;
          const Ps = null == ss || null === (qs = ss.config) || void 0 === qs ? void 0 : qs.get_current_url;
          if (!Xa(Ps)) return Ms;
          try {
            const ss = Ps(Ms);
            return Ba(ss) && ss ? ss : Ms
          } catch (ss) {
            return Ia.error("Error in get_current_url, falling back to window.location.href", ss), Ms
          }
        }(ss, qs)
      }
      const ea = "$stored_person_properties",
        ha = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        Na = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        ua = [16, 15, 14, 13],
        Va = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        wa = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        ra = /[0-9A-Za-z_]/;

      function ja(ss) {
        let Ms = 0,
          qs = !1;
        for (let Ps = ss.length - 1; Ps >= 0; Ps--) {
          let as = ss.charCodeAt(Ps) - 48;
          qs && (as *= 2, as > 9 && (as -= 9)), Ms += as, qs = !qs
        }
        return Ms % 10 == 0
      }
      const ma = 1e6;

      function sY(ss) {
        var Ms;
        return Math.min(ma, null !== (Ms = ss.payloadSizeLimitBytes) && void 0 !== Ms ? Ms : ma)
      }
      const MY = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: ss => ss,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: ma,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        qY = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        PY = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        aY = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        YY = ss => {
          Ja(ss) || xa(Object.keys(ss), (Ms => {
            (ss => {
              const Ms = ss.toLowerCase();
              return qY.includes(Ms) || aY.some((ss => Ms.includes(ss)))
            })(Ms) && (ss[Ms] = "redacted")
          }))
        },
        bY = ["/s/", "/e/", "/i/"];

      function gY(ss, Ms, qs, Ps) {
        if (Ja(ss)) return ss;
        let as = (null == Ms ? void 0 : Ms["content-length"]) || function(ss) {
          return new Blob([ss]).size
        }(ss);
        return Ba(as) && (as = parseInt(as)), as > qs ? `[SessionRecording] ${Ps} body too large to record (${as} bytes)` : ss
      }

      function vY(ss, Ms) {
        if (Ja(ss)) return ss;
        let qs = ss;
        return function(ss) {
          let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (Ja(ss)) return !1;
          if (Ba(ss)) {
            if (ss = ss.trim(), Ms ? ha.test((ss || "").replace(/[- ]/g, "")) : function(ss) {
                let Ms;
                for (Na.lastIndex = 0; Ms = Na.exec(ss);) {
                  const ss = Ms[2];
                  if (!ss) continue;
                  const qs = ss.replace(/[- ]/g, "");
                  for (let Ms = 0; qs.length > Ms; Ms++)
                    for (const ss of ua) {
                      const Ps = Ms + ss;
                      if (qs.length >= Ps) {
                        const ss = qs.slice(Ms, Ps);
                        if (ha.test(ss) && ja(ss)) return !0
                      }
                    }
                }
                return !1
              }(ss)) return !1;
            if (Ms ? Va.test(ss) : function(ss) {
                let Ms;
                for (wa.lastIndex = 0; Ms = wa.exec(ss);) {
                  const ss = Ms[1],
                    qs = Ms[3];
                  if (!(ss && qs && ra.test(ss) && ra.test(qs))) return !0
                }
                return !1
              }(ss)) return !1
          }
          return !0
        }(qs, !1) || (qs = "[SessionRecording] " + Ms + " body redacted"), xa(PY, (ss => {
          (null == qs ? void 0 : qs.length) && -1 !== (null == qs ? void 0 : qs.indexOf(ss)) && (qs = "[SessionRecording] " + Ms + " body redacted as might contain: " + ss)
        })), qs
      }
      const FY = new WeakSet,
        zY = ka("[Recorder]"),
        XY = ss => "navigation" === ss.entryType,
        dY = ss => "resource" === ss.entryType,
        oY = () => {};

      function BY(ss, Ms) {
        var qs;
        return XY(Ms) && "complete" === (null === (qs = ss.document) || void 0 === qs ? void 0 : qs.readyState) && Ms.loadEventEnd > 0
      }

      function OY(ss, Ms) {
        return Ms.recordInitialRequests ? ss.performance.getEntries().filter((qs => BY(ss, qs) || dY(qs) && Ms.initiatorTypes.includes(qs.initiatorType))) : Ms.performanceEntryTypeToObserve.includes("navigation") ? function(ss) {
          var Ms;
          return "complete" !== (null === (Ms = ss.document) || void 0 === Ms ? void 0 : Ms.readyState) ? [] : ss.performance.getEntriesByType("navigation").filter((Ms => BY(ss, Ms)))
        }(ss) : []
      }

      function JY(ss, Ms) {
        return !!Ms && (Da(Ms) || Ms[ss])
      }

      function iY(ss) {
        if ("undefined" == typeof Request) return !1;
        if (ss instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(ss)
        } catch (ss) {
          return !1
        }
      }
      const DY = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function tY(ss) {
        let {
          type: Ms,
          recordBody: qs,
          headers: Ps,
          url: as
        } = ss;

        function Ys(ss) {
          const Ms = Object.keys(Ps).find((ss => "content-type" === ss.toLowerCase())),
            qs = Ms && Ps[Ms];
          return ss.some((ss => null == qs ? void 0 : qs.toLowerCase().includes(ss)))
        }
        if (!qs) return !1;
        if (function ss(Ms) {
            try {
              return "string" == typeof Ms ? Ms.startsWith("blob:") : Ms instanceof URL ? "blob:" === Ms.protocol : !!iY(Ms) && ss(Ms.url)
            } catch (ss) {
              return !1
            }
          }(as)) return !1;
        if (Ys(DY)) return !1;
        if (Da(qs)) return !0;
        if (za(qs)) return Ys(qs);
        const bs = qs[Ms];
        return Da(bs) ? bs : Ys(bs)
      }

      function GY(ss, Ms, qs, Ps, as) {
        return ZY.apply(this, arguments)
      }

      function ZY() {
        return ZY = Ys((function*(ss, Ms, qs, Ps, as) {
          let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (Ys > 10) return zY.warn("Failed to get performance entry for request", {
            url: qs,
            initiatorType: Ms
          }), null;
          const bs = function(ss, Ms) {
            for (let qs = ss.length - 1; qs >= 0; qs -= 1)
              if (Ms(ss[qs])) return ss[qs]
          }(ss.performance.getEntriesByName(qs), (ss => dY(ss) && ss.initiatorType === Ms && (oa(Ps) || ss.startTime >= Ps) && (oa(as) || as >= ss.startTime)));
          return bs || (yield new Promise((ss => setTimeout(ss, 50 * Ys))), GY(ss, Ms, qs, Ps, as, Ys + 1))
        })), ZY.apply(this, arguments)
      }

      function UY(ss) {
        let {
          body: Ms,
          options: qs,
          url: Ps
        } = ss;
        if (Ja(Ms)) return null;
        const {
          hostname: as,
          isHostDenied: Ys
        } = ya(Ps, qs);
        if (Ys) return as + " is in deny list";
        if (Ba(Ms)) return Ms;
        if ((ss => "u" > typeof Document && ss instanceof Document)(Ms)) return Ms.textContent;
        if (ta(Ms)) return function(ss) {
          let Ms, qs, Ps = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const as = [];
          return xa(ss, (function(ss, Ps) {
            oa(ss) || oa(Ps) || "undefined" === Ps || (Ms = encodeURIComponent((ss => ss instanceof File)(ss) ? ss.name : ss.toString()), qs = encodeURIComponent(Ps), as[as.length] = qs + "=" + Ms)
          })), as.join(Ps)
        }(Ms);
        if (da(Ms)) try {
          return JSON.stringify(Ms)
        } catch (Ms) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(Ms)
      }

      function QY(ss, Ms) {
        let {
          entry: qs,
          method: as,
          status: Ys,
          networkRequest: bs,
          isInitial: gs,
          start: vs,
          end: Fs,
          url: zs,
          initiatorType: Xs
        } = Ms;
        vs = qs ? qs.startTime : vs, Fs = qs ? qs.responseEnd : Fs;
        const ds = Math.floor(Date.now() - ss.performance.now()),
          os = Math.floor(ds + (vs || 0)),
          Bs = [Ps(Ps({}, qs ? JSON.parse(JSON.stringify(qs.toJSON())) : {
            name: zs
          }), {}, {
            startTime: oa(vs) ? void 0 : Math.round(vs),
            endTime: oa(Fs) ? void 0 : Math.round(Fs),
            timeOrigin: ds,
            timestamp: os,
            method: as,
            initiatorType: Xs || (qs ? qs.initiatorType : void 0),
            status: Ys,
            requestHeaders: bs.requestHeaders,
            requestBody: bs.requestBody,
            responseHeaders: bs.responseHeaders,
            responseBody: bs.responseBody,
            isInitial: gs
          })];
        if ((ss => !Oa(ss) && ("navigation" === ss.entryType || "resource" === ss.entryType))(qs))
          for (const Ps of qs.serverTiming || []) Bs.push({
            timeOrigin: ds,
            timestamp: os,
            startTime: Math.round(qs.startTime),
            name: Ps.name,
            duration: Ps.duration,
            entryType: "serverTiming"
          });
        return Bs
      }
      const WY = ["video/", "audio/"];

      function EY(ss) {
        return da(ss) && Xa(ss.getReader) && Xa(ss.tee)
      }
      const cY = "[SessionReplay] Timeout while trying to read body",
        SY = "[SessionReplay] Failed to read body";

      function pY(ss) {
        return `${SY}: ${ss}`
      }

      function HY(ss) {
        return `[SessionReplay] Body too large to record (> ${ss} bytes)`
      }

      function KY(ss, Ms) {
        if (!Ms.streamNetworkBody) return function(ss) {
          return new Promise((Ms => {
            const qs = setTimeout((() => Ms(cY)), 500);
            try {
              ss.clone().text().then((ss => Ms(ss)), (ss => Ms(pY(ss)))).finally((() => clearTimeout(qs)))
            } catch (ss) {
              clearTimeout(qs), Ms(SY)
            }
          }))
        }(ss);
        const qs = sY(Ms);
        return function(ss, Ms) {
          try {
            var qs, Ps;
            const as = null === (qs = ss.headers) || void 0 === qs || null === (Ps = qs.get) || void 0 === Ps ? void 0 : Ps.call(qs, "content-length");
            if (!as) return !1;
            const Ys = parseInt(as, 10);
            return Number.isFinite(Ys) && Ys > Ms
          } catch (ss) {
            return !1
          }
        }(ss, qs) ? Promise.resolve(HY(qs)) : function(ss, Ms) {
          return new Promise((qs => {
            let Ps, as = !1;

            function Ys() {
              try {
                null == Ps || Ps.cancel().catch((() => {}))
              } catch (ss) {}
            }

            function bs(ss) {
              as || (as = !0, clearTimeout(gs), Ys(), qs(ss))
            }
            const gs = setTimeout((() => bs(cY)), 500);
            let vs;
            try {
              vs = ss.clone()
            } catch (ss) {
              return void bs(SY)
            }
            const Fs = vs.body;
            if (!EY(Fs) || "undefined" == typeof TextDecoder) {
              try {
                vs.text().then((ss => bs(ss)), (ss => bs(pY(ss))))
              } catch (ss) {
                bs(SY)
              }
              return
            }
            try {
              Ps = Fs.getReader()
            } catch (ss) {
              return void bs(SY)
            }
            const zs = [];
            let Xs = 0;
            ! function ss() {
              Ps.read().then((qs => {
                let {
                  done: Ps,
                  value: gs
                } = qs;
                if (as) Ys();
                else if (Ps) bs((new TextDecoder).decode(function(ss, Ms) {
                  const qs = new Uint8Array(Ms);
                  let Ps = 0;
                  for (const as of ss) qs.set(as, Ps), Ps += as.byteLength;
                  return qs
                }(zs, Xs)));
                else {
                  if (gs) {
                    if (Xs + gs.byteLength > Ms) return void bs(HY(Ms));
                    Xs += gs.byteLength, zs.push(gs)
                  }
                  ss()
                }
              }), (ss => bs(pY(ss))))
            }()
          }))
        }(ss, qs)
      }

      function nY(ss) {
        return IY.apply(this, arguments)
      }

      function IY() {
        return (IY = Ys((function*(ss) {
          let {
            r: Ms,
            options: qs,
            url: Ps
          } = ss;
          const {
            hostname: as,
            isHostDenied: Ys
          } = ya(Ps, qs);
          return Ys ? Promise.resolve(as + " is in deny list") : KY(Ms, qs)
        }))).apply(this, arguments)
      }

      function kY(ss) {
        return xY.apply(this, arguments)
      }

      function xY() {
        return (xY = Ys((function*(ss) {
          let {
            r: Ms,
            options: qs,
            url: Ps
          } = ss;
          const as = function(ss) {
            let {
              r: Ms,
              options: qs,
              url: Ps
            } = ss;
            var as;
            if ("chunked" === Ms.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const Ys = null === (as = Ms.headers.get("Content-Type")) || void 0 === as ? void 0 : as.toLowerCase(),
              bs = WY.some((ss => null == Ys ? void 0 : Ys.startsWith(ss)));
            if (Ys && bs) return `Content-Type ${Ys} is not supported`;
            const {
              hostname: gs,
              isHostDenied: vs
            } = ya(Ps, qs);
            return vs ? gs + " is in deny list" : null
          }({
            r: Ms,
            options: qs,
            url: Ps
          });
          return Oa(as) ? KY(Ms, qs) : Promise.resolve(as)
        }))).apply(this, arguments)
      }
      let LY = null;

      function TY(ss, Ms, qs) {
        if (!("performance" in Ms)) return () => {};
        if (LY) return zY.warn("Network observer already initialised, doing nothing"), () => {};
        const as = qs ? Object.assign({}, MY, qs) : MY;
        let bs = !0,
          gs = !1;
        const vs = Ms => {
            if (!bs) return;
            const qs = [];
            let Ys = !1;
            Ms.requests.forEach((ss => {
              const Ms = "serverTiming" === ss.entryType;
              if (Ms && Ys) return;
              let Ps;
              try {
                Ps = as.maskRequestFn(ss)
              } catch (ss) {
                return gs || (gs = !0, zY.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(Ms || (Ys = !0))
              }
              Ms || (Ys = !Ps || (ss => !!ss && FY.has(ss))(Ps)), Ps && qs.push(Ps)
            })), qs.length > 0 && ss(Ps(Ps({}, Ms), {}, {
              requests: qs
            }))
          },
          Fs = function(ss, Ms, qs) {
            try {
              ss({
                requests: OY(Ms, qs).flatMap((ss => QY(Ms, {
                  entry: ss,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (ss) {
              zY.error("Failed to capture initial performance entries for network capture", ss)
            }
            const Ps = Ms.PerformanceObserver,
              as = null == Ps ? void 0 : Ps.supportedEntryTypes;
            if (!Ps || !za(as)) return;
            const Ys = as.filter((ss => qs.performanceEntryTypeToObserve.includes(ss)));
            if (!Ys.length) return;
            const bs = new Ps((Ps => {
              ss({
                requests: Ps.getEntries().filter((ss => XY(ss) || dY(ss) && qs.initiatorTypes.includes(ss.initiatorType) && (ss => !qs.recordBody && !qs.recordHeaders || "xmlhttprequest" !== ss.initiatorType && "fetch" !== ss.initiatorType)(ss))).flatMap((ss => QY(Ms, {
                  entry: ss,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return bs.observe({
              entryTypes: Ys
            }), () => {
              bs.disconnect()
            }
          }(vs, Ms, as),
          zs = as.recordHeaders || as.recordBody;
        if (!Fs && !zs) return bs = !1, oY;
        let Xs = () => {},
          ds = () => {};
        return zs && (Xs = function(ss, Ms, qs) {
          if (!qs.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const Ps = JY("request", qs.recordHeaders),
            as = JY("response", qs.recordHeaders),
            Ys = Ra(Ms.XMLHttpRequest.prototype, "open", (Ys => function(bs, gs) {
              let vs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                Fs = arguments.length > 3 ? arguments[3] : void 0,
                zs = arguments.length > 4 ? arguments[4] : void 0;
              const Xs = this;
              try {
                const Ys = new Request(gs),
                  vs = {};
                let Fs, zs;
                const ds = {},
                  os = Xs.setRequestHeader.bind(Xs);
                Xs.setRequestHeader = (ss, Ms) => (ds[ss] = Ms, os(ss, Ms)), Ps && (vs.requestHeaders = ds);
                const Bs = Xs.send.bind(Xs);
                Xs.send = ss => (tY({
                  type: "request",
                  headers: ds,
                  url: gs,
                  recordBody: qs.recordBody
                }) && (vs.requestBody = UY({
                  body: ss,
                  options: qs,
                  url: gs
                })), Fs = Ms.performance.now(), Bs(ss));
                const Os = () => {
                    Xs.removeEventListener("readystatechange", is), Xs.removeEventListener("error", Os), Xs.removeEventListener("abort", Os), Xs.removeEventListener("timeout", Os)
                  },
                  is = () => {
                    if (Xs.readyState !== Xs.DONE) return;
                    Os(), zs = Ms.performance.now();
                    const Ps = {};
                    Xs.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((ss => {
                      const Ms = ss.split(": "),
                        qs = Ms.shift(),
                        as = Ms.join(": ");
                      qs && (Ps[qs] = as)
                    })), as && (vs.responseHeaders = Ps), tY({
                      type: "response",
                      headers: Ps,
                      url: gs,
                      recordBody: qs.recordBody
                    }) && (vs.responseBody = UY({
                      body: Xs.response,
                      options: qs,
                      url: gs
                    })), GY(Ms, "xmlhttprequest", Ys.url, Fs, zs).then((qs => {
                      ss({
                        requests: QY(Ms, {
                          entry: qs,
                          method: bs,
                          status: null == Xs ? void 0 : Xs.status,
                          networkRequest: vs,
                          start: Fs,
                          end: zs,
                          url: gs.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                Xs.addEventListener("readystatechange", is), Xs.addEventListener("error", Os), Xs.addEventListener("abort", Os), Xs.addEventListener("timeout", Os)
              } catch (ss) {
                zY.error("Failed to instrument XHR for network capture", ss)
              }
              Ys.call(Xs, bs, gs.toString(), vs, Fs, zs)
            }));
          return () => {
            Ys()
          }
        }(vs, Ms, as), ds = !0 === as.captureFetchSynchronously ? function(ss, Ms, qs) {
          if (!qs.initiatorTypes.includes("fetch")) return () => {};
          const Ps = JY("request", qs.recordHeaders),
            as = JY("response", qs.recordHeaders),
            bs = Ra(Ms, "fetch", (bs => function(gs, vs) {
              let Fs;
              try {
                Fs = new Request(gs, vs)
              } catch (ss) {
                zY.error("Failed to instrument fetch for network capture", ss);
                try {
                  return Promise.resolve(bs(gs, vs))
                } catch (ss) {
                  return new Promise(((qs, Ps) => Ps(ss)))
                }
              }
              const zs = {};
              let Xs, ds;
              const os = Ys((function*() {
                  try {
                    const ss = {};
                    Fs.headers.forEach(((Ms, qs) => {
                      ss[qs] = Ms
                    })), Ps && (zs.requestHeaders = ss), !EY(null == vs ? void 0 : vs.body) && tY({
                      type: "request",
                      headers: ss,
                      url: gs,
                      recordBody: qs.recordBody
                    }) && (zs.requestBody = yield nY({
                      r: Fs,
                      options: qs,
                      url: gs
                    }))
                  } catch (ss) {
                    zY.error("Failed to record fetch request for network capture", ss)
                  }
                }))(),
                Bs = (Os = Ys((function*(ss) {
                  try {
                    const Ms = {};
                    ss.headers.forEach(((ss, qs) => {
                      Ms[qs] = ss
                    })), as && (zs.responseHeaders = Ms), tY({
                      type: "response",
                      headers: Ms,
                      url: gs,
                      recordBody: qs.recordBody
                    }) && (zs.responseBody = yield kY({
                      r: ss,
                      options: qs,
                      url: gs
                    }))
                  } catch (ss) {
                    zY.error("Failed to record fetch response for network capture", ss)
                  }
                })), function(ss) {
                  return Os.apply(this, arguments)
                });
              var Os;
              try {
                Xs = Ms.performance.now()
              } catch (ss) {}
              let is;
              try {
                is = iY(gs) ? bs(Fs) : bs(gs, vs)
              } catch (ss) {
                is = new Promise(((qs, Ps) => Ps(ss)))
              }
              const Ds = Promise.resolve(is).then((ss => {
                try {
                  ds = Ms.performance.now()
                } catch (ss) {}
                return {
                  status: "fulfilled",
                  response: ss
                }
              }), (ss => ({
                status: "rejected",
                error: ss
              })));
              return Ys((function*() {
                let qs;
                try {
                  yield os;
                  const ss = yield Ds;
                  if ("rejected" === ss.status) throw ss.error;
                  return qs = ss.response, yield Bs(qs), qs
                } finally {
                  (Ps = qs, GY(Ms, "fetch", Fs.url, Xs, ds).then((qs => {
                    ss({
                      requests: QY(Ms, {
                        entry: qs,
                        method: Fs.method,
                        status: null == Ps ? void 0 : Ps.status,
                        networkRequest: zs,
                        start: Xs,
                        end: ds,
                        url: Fs.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var Ps
              }))()
            }));
          return () => {
            bs()
          }
        }(vs, Ms, as) : function(ss, Ms, qs) {
          if (!qs.initiatorTypes.includes("fetch")) return () => {};
          const Ps = JY("request", qs.recordHeaders),
            as = JY("response", qs.recordHeaders),
            bs = Ra(Ms, "fetch", (bs => function() {
              var gs = Ys((function*(Ys, gs) {
                let vs, Fs;
                try {
                  vs = new Request(Ys, gs)
                } catch (ss) {
                  return zY.error("Failed to instrument fetch for network capture", ss), bs(Ys, gs)
                }
                const zs = {};
                let Xs, ds;
                try {
                  try {
                    const ss = {};
                    vs.headers.forEach(((Ms, qs) => {
                      ss[qs] = Ms
                    })), Ps && (zs.requestHeaders = ss), !EY(null == gs ? void 0 : gs.body) && tY({
                      type: "request",
                      headers: ss,
                      url: Ys,
                      recordBody: qs.recordBody
                    }) && (zs.requestBody = yield nY({
                      r: vs,
                      options: qs,
                      url: Ys
                    }))
                  } catch (ss) {
                    zY.error("Failed to record fetch request for network capture", ss)
                  }
                  Xs = Ms.performance.now(), Fs = iY(Ys) ? yield bs(vs): yield bs(Ys, gs), ds = Ms.performance.now();
                  try {
                    const ss = {};
                    Fs.headers.forEach(((Ms, qs) => {
                      ss[qs] = Ms
                    })), as && (zs.responseHeaders = ss), tY({
                      type: "response",
                      headers: ss,
                      url: Ys,
                      recordBody: qs.recordBody
                    }) && (zs.responseBody = yield kY({
                      r: Fs,
                      options: qs,
                      url: Ys
                    }))
                  } catch (ss) {
                    zY.error("Failed to record fetch response for network capture", ss)
                  }
                  return Fs
                } finally {
                  GY(Ms, "fetch", vs.url, Xs, ds).then((qs => {
                    ss({
                      requests: QY(Ms, {
                        entry: qs,
                        method: vs.method,
                        status: null == Fs ? void 0 : Fs.status,
                        networkRequest: zs,
                        start: Xs,
                        end: ds,
                        url: vs.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(ss, Ms) {
                return gs.apply(this, arguments)
              }
            }()));
          return () => {
            bs()
          }
        }(vs, Ms, as)), LY = () => {
          bs = !1, null == Fs || Fs(), Xs(), ds(), LY = null
        }, LY
      }
      const lY = "$replay_override_sampling",
        AY = "$replay_override_linked_flag",
        fY = "$replay_override_url_trigger",
        RY = "$replay_override_event_trigger",
        yY = "$session_is_sampled",
        CY = "$session_recording_url_trigger_activated_session",
        eY = "$session_recording_event_trigger_activated_session",
        hY = "$posthog_sr_group_event_trigger_",
        NY = "$posthog_sr_group_url_trigger_",
        uY = "$sess_rec_flush_size",
        VY = "$sdk_debug_replay_event_trigger_status",
        wY = "$sdk_debug_replay_linked_flag_trigger_status",
        rY = "$sdk_debug_replay_matched_recording_trigger_groups",
        jY = "$sdk_debug_replay_pending_trigger_conditions",
        mY = "$sdk_debug_replay_remote_trigger_matching_config",
        sb = "$sdk_debug_replay_trigger_groups_count",
        Mb = "$sdk_debug_replay_url_trigger_status",
        qb = "$sdk_debug_rrweb_attached",
        Pb = "$sdk_debug_rrweb_start_attempted",
        ab = "$session_recording_start_reason",
        Yb = "disabled",
        bb = "sampled",
        gb = "active",
        vb = "buffering",
        Fb = "paused",
        zb = "rrweb_error",
        Xb = "trigger_activated",
        db = "trigger_pending",
        ob = "trigger_disabled";

      function Bb(ss, Ms, qs, Ps, as, Ys) {
        return 0 === Ms ? ob : (null == ss ? void 0 : ss.get_property(qs ? Ps + qs : as)) === Ys ? Xb : db
      }

      function Ob(ss, Ms, qs) {
        return Ms.some((Ms => {
          var Ps;
          return "regex" === Ms.matching && (null !== (Ps = null == qs ? void 0 : qs.get(Ms.url)) && void 0 !== Ps ? Ps : new RegExp(Ms.url)).test(ss)
        }))
      }

      function Jb(ss) {
        return ss.includes("trigger_activated") ? Xb : ss.includes("trigger_pending") ? db : ob
      }

      function ib(ss) {
        const Ms = new Set(ss);
        switch (Ms.delete(ob), Ms.size) {
          case 0:
            return ob;
          case 1:
            return Array.from(Ms)[0];
          default:
            return db
        }
      }
      var Db = class {
          constructor(ss) {
            this.q = ss
          }
          triggerStatus(ss) {
            return Jb(this.q.map((Ms => Ms.triggerStatus(ss))))
          }
          triggerStatusNoSideEffects(ss) {
            return Jb(this.q.map((Ms => Ms.triggerStatusNoSideEffects(ss))))
          }
          stop() {
            this.q.forEach((ss => ss.stop()))
          }
        },
        tb = class {
          constructor(ss) {
            this.q = ss
          }
          triggerStatus(ss) {
            return ib(this.q.map((Ms => Ms.triggerStatus(ss))))
          }
          triggerStatusNoSideEffects(ss) {
            return ib(this.q.map((Ms => Ms.triggerStatusNoSideEffects(ss))))
          }
          stop() {
            this.q.forEach((ss => ss.stop()))
          }
        },
        Gb = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return Xb
          }
          stop() {}
        };
      const Zb = ss => "sessionRecording" in ss;
      var Ub = class {
          constructor(ss, Ms) {
            this._instance = ss, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = Ms
          }
          onConfig(ss) {
            var Ms, qs;
            this.j = (Zb(ss) ? da(ss.sessionRecording) ? null === (Ms = ss.sessionRecording) || void 0 === Ms ? void 0 : Ms.urlTriggers : [] : null == ss ? void 0 : ss.urlTriggers) || [], this.B = (Zb(ss) ? da(ss.sessionRecording) ? null === (qs = ss.sessionRecording) || void 0 === qs ? void 0 : qs.urlBlocklist : [] : null == ss ? void 0 : ss.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const ss of this.j)
              if ("regex" === ss.matching && !this.H.has(ss.url)) try {
                this.H.set(ss.url, new RegExp(ss.url))
              } catch (Ms) {
                Ia.error("Invalid URL trigger regex pattern:", ss.url, Ms)
              }
            for (const ss of this.B)
              if ("regex" === ss.matching && !this.U.has(ss.url)) try {
                this.U.set(ss.url, new RegExp(ss.url))
              } catch (Ms) {
                Ia.error("Invalid URL blocklist regex pattern:", ss.url, Ms)
              }
          }
          onRemoteConfig(ss) {
            this.onConfig(ss)
          }
          Z(ss) {
            return Bb(this._instance, this.j.length, this.V, NY, CY, ss)
          }
          triggerStatus(ss) {
            const Ms = this.triggerStatusNoSideEffects(ss);
            return this._instance.register_for_session({
              [Mb]: Ms
            }), Ms
          }
          triggerStatusNoSideEffects(ss) {
            return this.Z(ss)
          }
          isCurrentUrlBlocked() {
            const ss = Ca(this._instance);
            if (!ss) return !1;
            try {
              return Ob(ss, this.B, this.U)
            } catch (ss) {
              return !0
            }
          }
          checkUrlBlocklist(ss, Ms) {
            const qs = Ca(this._instance);
            if (!qs) return;
            if (qs === this.W) return;
            this.W = qs;
            const Ps = this.urlBlocked,
              as = Ob(qs, this.B, this.U);
            Ps && as || (as && !Ps ? ss() : !as && Ps && Ms())
          }
          checkUrlTriggerConditions(ss, Ms, qs, Ps) {
            const as = Ca(this._instance);
            if (!as) return;
            if (as === this.W) return;
            this.W = as;
            const Ys = this.urlBlocked,
              bs = Ob(as, this.B, this.U);
            bs && !Ys ? ss() : !bs && Ys && Ms();
            const gs = this.Z(Ps) === Xb,
              vs = Ob(as, this.j, this.H);
            !gs && vs && qs("url", as)
          }
          stop() {
            this.W = ""
          }
        },
        Qb = class {
          constructor(ss) {
            this._instance = ss, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const ss = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [wY]: ss
            }), ss
          }
          triggerStatusNoSideEffects() {
            let ss = db;
            return Ja(this.linkedFlag) && (ss = ob), this.linkedFlagSeen && (ss = Xb), ss
          }
          onConfig(ss, Ms) {
            var qs;
            if (this.linkedFlag = (Zb(ss) ? da(ss.sessionRecording) ? null === (qs = ss.sessionRecording) || void 0 === qs ? void 0 : qs.linkedFlag : null : null == ss ? void 0 : ss.linkedFlag) || null, !Ja(this.linkedFlag) && !this.linkedFlagSeen) {
              const ss = Ba(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                qs = Ba(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((Ps, as) => {
                let Ys = !1;
                if (da(as) && ss in as) {
                  const Ms = as[ss];
                  Ys = Da(Ms) ? !0 === Ms : qs ? Ms === qs : !!Ms
                }
                const bs = Ys && !this.linkedFlagSeen;
                this.linkedFlagSeen = Ys, bs && Ms(ss, qs)
              }))
            }
          }
          onRemoteConfig(ss, Ms) {
            this.onConfig(ss, Ms)
          }
          stop() {
            this.J()
          }
        },
        Wb = class {
          constructor(ss, Ms) {
            this._instance = ss, this.K = [], this.V = Ms
          }
          onConfig(ss) {
            var Ms;
            this.K = (Zb(ss) ? da(ss.sessionRecording) ? null === (Ms = ss.sessionRecording) || void 0 === Ms ? void 0 : Ms.eventTriggers : [] : null == ss ? void 0 : ss.eventTriggers) || []
          }
          onRemoteConfig(ss) {
            this.onConfig(ss)
          }
          X(ss) {
            return Bb(this._instance, this.K.length, this.V, hY, eY, ss)
          }
          triggerStatus(ss) {
            const Ms = this.triggerStatusNoSideEffects(ss);
            return this._instance.register_for_session({
              [VY]: Ms
            }), Ms
          }
          triggerStatusNoSideEffects(ss) {
            return this.X(ss)
          }
          checkEventTriggerConditions(ss, Ms, qs) {
            if (0 === this.K.length) return;
            const Ps = this.X(qs) === Xb,
              as = this.K.includes(ss);
            !Ps && as && Ms("event", ss)
          }
          stop() {}
        },
        Eb = class {
          constructor(ss, Ms, qs) {
            if (this._instance = ss, this.group = Ms, this.Y = new Ub(ss, Ms.id), this.tt = new Wb(ss, Ms.id), this.et = new Qb(ss), Ms.conditions.events && Ms.conditions.events.length > 0 || Ms.conditions.urls && Ms.conditions.urls.length > 0 || Ms.conditions.flag) {
              const ss = (Ms.conditions.events || []).map((ss => ss.name)),
                Ps = {
                  urlTriggers: Ms.conditions.urls || [],
                  eventTriggers: ss,
                  linkedFlag: Ms.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(Ps), this.tt.onConfig(Ps), this.et.onConfig(Ps, qs);
              const as = [this.tt, this.Y, this.et];
              this.nt = "any" === Ms.conditions.matchType ? new Db(as) : new tb(as)
            } else this.nt = new Gb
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
                status: Ms
              } = ss;
              return Ms === db
            })).map((ss => {
              let {
                label: Ms
              } = ss;
              return Ms
            }))
          }
          checkEventTriggerConditions(ss, Ms, qs) {
            this.tt.checkEventTriggerConditions(ss, Ms, qs)
          }
          checkUrlTriggerConditions(ss, Ms, qs, Ps) {
            this.Y.checkUrlTriggerConditions(ss, Ms, qs, Ps)
          }
          activateTrigger(ss, Ms) {
            var qs;
            const Ps = "url" === ss ? NY + this.group.id : hY + this.group.id;
            null === (qs = this._instance.persistence) || void 0 === qs || qs.register({
              [Ps]: Ms
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function cb(ss) {
        if (ss.rrwebError) return zb;
        if (!ss.receivedFlags) return vb;
        if (!ss.isRecordingEnabled) return Yb;
        if (ss.urlTriggerMatching.urlBlocked) return Fb;
        const Ms = !0 === ss.isSampled,
          qs = new Db([ss.eventTriggerMatching, ss.urlTriggerMatching, ss.linkedFlagMatching]).triggerStatus(ss.sessionId);
        return Ms ? bb : "trigger_activated" === qs ? gb : "trigger_pending" === qs ? vb : !1 === ss.isSampled ? Yb : gb
      }

      function Sb(ss) {
        if (ss.rrwebError) return zb;
        if (!ss.receivedFlags) return vb;
        if (!ss.isRecordingEnabled) return Yb;
        if (ss.urlTriggerMatching.urlBlocked) return Fb;
        const Ms = new tb([ss.eventTriggerMatching, ss.urlTriggerMatching, ss.linkedFlagMatching]).triggerStatus(ss.sessionId),
          qs = Ms !== ob,
          Ps = Da(ss.isSampled);
        return qs && "trigger_pending" === Ms ? vb : qs && "trigger_disabled" === Ms || Ps && !ss.isSampled ? Yb : !0 === ss.isSampled ? bb : gb
      }

      function pb() {
        const ss = [];
        return function(Ms, qs) {
          if (da(qs) || za(qs)) {
            for (; ss.length > 0 && ss[ss.length - 1] !== this;) ss.pop();
            return ss.includes(qs) ? "[Circular]" : (ss.push(qs), qs)
          }
          return qs
        }
      }

      function Hb(ss) {
        try {
          const Ms = JSON.stringify(ss, pb());
          return Ms ? new Blob([Ms]).size : 0
        } catch (ss) {
          return -1
        }
      }

      function Kb(ss) {
        if (Oa(ss)) return 4;
        if (oa(ss)) return 0;
        switch (typeof ss) {
          case "string":
            return ss.length + 2;
          case "number":
            return String(ss).length;
          case "boolean":
            return ss ? 4 : 5;
          case "object": {
            if (za(ss)) {
              let Ms = 2;
              for (let qs = 0; ss.length > qs; qs++) {
                qs > 0 && (Ms += 1);
                const Ps = ss[qs];
                Ms += oa(Ps) || Oa(Ps) ? 4 : Kb(Ps)
              }
              return Ms
            }
            const Ms = ss;
            let qs = 2,
              Ps = !0;
            for (const ss in Ms) {
              if (!{}.hasOwnProperty.call(Ms, ss)) continue;
              const as = Ms[ss];
              oa(as) || (Ps || (qs += 1), Ps = !1, qs += ss.length + 3 + Kb(as))
            }
            return qs
          }
          default:
            return 0
        }
      }

      function nb(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (ss.size >= Ms && ss.data.length > 1) {
          const Ms = Math.floor(ss.data.length / 2),
            qs = ss.sizes.slice(0, Ms),
            Ps = ss.sizes.slice(Ms);
          return [nb({
            size: qs.reduce(((ss, Ms) => ss + Ms), 0),
            data: ss.data.slice(0, Ms),
            sizes: qs,
            sessionId: ss.sessionId,
            windowId: ss.windowId
          }), nb({
            size: Ps.reduce(((ss, Ms) => ss + Ms), 0),
            data: ss.data.slice(Ms),
            sizes: Ps,
            sessionId: ss.sessionId,
            windowId: ss.windowId
          })].flatMap((ss => ss))
        }
        return [ss]
      }
      var Ib = Uint8Array,
        kb = Uint16Array,
        xb = Uint32Array,
        Lb = new Ib([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        Tb = new Ib([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        lb = new Ib([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        Ab = function(ss, Ms) {
          for (var qs = new kb(31), Ps = 0; 31 > Ps; ++Ps) qs[Ps] = Ms += 1 << ss[Ps - 1];
          var as = new xb(qs[30]);
          for (Ps = 1; 30 > Ps; ++Ps)
            for (var Ys = qs[Ps]; qs[Ps + 1] > Ys; ++Ys) as[Ys] = Ys - qs[Ps] << 5 | Ps;
          return [qs, as]
        },
        fb = Ab(Lb, 2),
        Rb = fb[1];
      fb[0][28] = 258, Rb[258] = 28;
      for (var yb = Ab(Tb, 0)[1], Cb = new kb(32768), eb = 0; 32768 > eb; ++eb) {
        var hb = (43690 & eb) >>> 1 | (21845 & eb) << 1;
        Cb[eb] = ((65280 & (hb = (61680 & (hb = (52428 & hb) >>> 2 | (13107 & hb) << 2)) >>> 4 | (3855 & hb) << 4)) >>> 8 | (255 & hb) << 8) >>> 1
      }
      var Nb = function(ss, Ms, qs) {
          for (var Ps = ss.length, as = 0, Ys = new kb(Ms); Ps > as; ++as) ++Ys[ss[as] - 1];
          var bs, gs = new kb(Ms);
          for (as = 0; Ms > as; ++as) gs[as] = gs[as - 1] + Ys[as - 1] << 1;
          if (qs) {
            bs = new kb(1 << Ms);
            var vs = 15 - Ms;
            for (as = 0; Ps > as; ++as)
              if (ss[as])
                for (var Fs = as << 4 | ss[as], zs = Ms - ss[as], Xs = gs[ss[as] - 1]++ << zs, ds = Xs | (1 << zs) - 1; ds >= Xs; ++Xs) bs[Cb[Xs] >>> vs] = Fs
          } else
            for (bs = new kb(Ps), as = 0; Ps > as; ++as) bs[as] = Cb[gs[ss[as] - 1]++] >>> 15 - ss[as];
          return bs
        },
        ub = new Ib(288);
      for (eb = 0; 144 > eb; ++eb) ub[eb] = 8;
      for (eb = 144; 256 > eb; ++eb) ub[eb] = 9;
      for (eb = 256; 280 > eb; ++eb) ub[eb] = 7;
      for (eb = 280; 288 > eb; ++eb) ub[eb] = 8;
      var Vb = new Ib(32);
      for (eb = 0; 32 > eb; ++eb) Vb[eb] = 5;
      var wb = Nb(ub, 9, 0),
        rb = Nb(Vb, 5, 0),
        jb = function(ss) {
          return (ss / 8 | 0) + (7 & ss && 1)
        },
        mb = function(ss, Ms, qs) {
          (null == Ms || 0 > Ms) && (Ms = 0), (null == qs || qs > ss.length) && (qs = ss.length);
          var Ps = new(ss instanceof kb ? kb : ss instanceof xb ? xb : Ib)(qs - Ms);
          return Ps.set(ss.subarray(Ms, qs)), Ps
        },
        sg = function(ss, Ms, qs) {
          var Ps = Ms / 8 | 0;
          ss[Ps] |= qs <<= 7 & Ms, ss[Ps + 1] |= qs >>> 8
        },
        Mg = function(ss, Ms, qs) {
          var Ps = Ms / 8 | 0;
          ss[Ps] |= qs <<= 7 & Ms, ss[Ps + 1] |= qs >>> 8, ss[Ps + 2] |= qs >>> 16
        },
        qg = function(ss, Ms) {
          for (var qs = [], Ps = 0; ss.length > Ps; ++Ps) ss[Ps] && qs.push({
            s: Ps,
            f: ss[Ps]
          });
          var as = qs.length,
            Ys = qs.slice();
          if (!as) return [new Ib(0), 0];
          if (1 == as) {
            var bs = new Ib(qs[0].s + 1);
            return bs[qs[0].s] = 1, [bs, 1]
          }
          qs.sort((function(ss, Ms) {
            return ss.f - Ms.f
          })), qs.push({
            s: -1,
            f: 25001
          });
          var gs = qs[0],
            vs = qs[1],
            Fs = 0,
            zs = 1,
            Xs = 2;
          for (qs[0] = {
              s: -1,
              f: gs.f + vs.f,
              l: gs,
              r: vs
            }; zs != as - 1;) gs = qs[qs[Xs].f > qs[Fs].f ? Fs++ : Xs++], vs = qs[Fs != zs && qs[Xs].f > qs[Fs].f ? Fs++ : Xs++], qs[zs++] = {
            s: -1,
            f: gs.f + vs.f,
            l: gs,
            r: vs
          };
          var ds = Ys[0].s;
          for (Ps = 1; as > Ps; ++Ps) Ys[Ps].s > ds && (ds = Ys[Ps].s);
          var os = new kb(ds + 1),
            Bs = Pg(qs[zs - 1], os, 0);
          if (Bs > Ms) {
            Ps = 0;
            var Os = 0,
              is = Bs - Ms,
              Ds = 1 << is;
            for (Ys.sort((function(ss, Ms) {
                return os[Ms.s] - os[ss.s] || ss.f - Ms.f
              })); as > Ps; ++Ps) {
              var ts = Ys[Ps].s;
              if (Ms >= os[ts]) break;
              Os += Ds - (1 << Bs - os[ts]), os[ts] = Ms
            }
            for (Os >>>= is; Os > 0;) {
              var Gs = Ys[Ps].s;
              Ms > os[Gs] ? Os -= 1 << Ms - os[Gs]++ - 1 : ++Ps
            }
            for (; Ps >= 0 && Os; --Ps) {
              var Zs = Ys[Ps].s;
              os[Zs] == Ms && (--os[Zs], ++Os)
            }
            Bs = Ms
          }
          return [new Ib(os), Bs]
        },
        Pg = function(ss, Ms, qs) {
          return -1 == ss.s ? Math.max(Pg(ss.l, Ms, qs + 1), Pg(ss.r, Ms, qs + 1)) : Ms[ss.s] = qs
        },
        ag = function(ss) {
          for (var Ms = ss.length; Ms && !ss[--Ms];);
          for (var qs = new kb(++Ms), Ps = 0, as = ss[0], Ys = 1, bs = function(ss) {
              qs[Ps++] = ss
            }, gs = 1; Ms >= gs; ++gs)
            if (ss[gs] == as && gs != Ms) ++Ys;
            else {
              if (!as && Ys > 2) {
                for (; Ys > 138; Ys -= 138) bs(32754);
                Ys > 2 && (bs(Ys > 10 ? Ys - 11 << 5 | 28690 : Ys - 3 << 5 | 12305), Ys = 0)
              } else if (Ys > 3) {
                for (bs(as), --Ys; Ys > 6; Ys -= 6) bs(8304);
                Ys > 2 && (bs(Ys - 3 << 5 | 8208), Ys = 0)
              }
              for (; Ys--;) bs(as);
              Ys = 1, as = ss[gs]
            } return [qs.subarray(0, Ps), Ms]
        },
        Yg = function(ss, Ms) {
          for (var qs = 0, Ps = 0; Ms.length > Ps; ++Ps) qs += ss[Ps] * Ms[Ps];
          return qs
        },
        bg = function(ss, Ms, qs) {
          var Ps = qs.length,
            as = jb(Ms + 2);
          ss[as] = 255 & Ps, ss[as + 1] = Ps >>> 8, ss[as + 2] = 255 ^ ss[as], ss[as + 3] = 255 ^ ss[as + 1];
          for (var Ys = 0; Ps > Ys; ++Ys) ss[as + Ys + 4] = qs[Ys];
          return 8 * (as + 4 + Ps)
        },
        gg = function(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs) {
          sg(Ms, zs++, qs), ++as[256];
          for (var Xs = qg(as, 15), ds = Xs[0], os = Xs[1], Bs = qg(Ys, 15), Os = Bs[0], is = Bs[1], Ds = ag(ds), ts = Ds[0], Gs = Ds[1], Zs = ag(Os), Us = Zs[0], Qs = Zs[1], Ws = new kb(19), Es = 0; ts.length > Es; ++Es) Ws[31 & ts[Es]]++;
          for (Es = 0; Us.length > Es; ++Es) Ws[31 & Us[Es]]++;
          for (var cs = qg(Ws, 7), Ss = cs[0], ps = cs[1], Hs = 19; Hs > 4 && !Ss[lb[Hs - 1]]; --Hs);
          var Ks, ns, Is, ks, xs = Fs + 5 << 3,
            Ls = Yg(as, ub) + Yg(Ys, Vb) + bs,
            Ts = Yg(as, ds) + Yg(Ys, Os) + bs + 14 + 3 * Hs + Yg(Ws, Ss) + (2 * Ws[16] + 3 * Ws[17] + 7 * Ws[18]);
          if (Ls >= xs && Ts >= xs) return bg(Ms, zs, ss.subarray(vs, vs + Fs));
          if (sg(Ms, zs, 1 + (Ls > Ts)), zs += 2, Ls > Ts) {
            Ks = Nb(ds, os, 0), ns = ds, Is = Nb(Os, is, 0), ks = Os;
            var ls = Nb(Ss, ps, 0);
            for (sg(Ms, zs, Gs - 257), sg(Ms, zs + 5, Qs - 1), sg(Ms, zs + 10, Hs - 4), zs += 14, Es = 0; Hs > Es; ++Es) sg(Ms, zs + 3 * Es, Ss[lb[Es]]);
            zs += 3 * Hs;
            for (var As = [ts, Us], fs = 0; 2 > fs; ++fs) {
              var Rs = As[fs];
              for (Es = 0; Rs.length > Es; ++Es) sg(Ms, zs, ls[ys = 31 & Rs[Es]]), zs += Ss[ys], ys > 15 && (sg(Ms, zs, Rs[Es] >>> 5 & 127), zs += Rs[Es] >>> 12)
            }
          } else Ks = wb, ns = ub, Is = rb, ks = Vb;
          for (Es = 0; gs > Es; ++Es)
            if (Ps[Es] > 255) {
              var ys;
              Mg(Ms, zs, Ks[257 + (ys = Ps[Es] >>> 18 & 31)]), zs += ns[ys + 257], ys > 7 && (sg(Ms, zs, Ps[Es] >>> 23 & 31), zs += Lb[ys]);
              var Cs = 31 & Ps[Es];
              Mg(Ms, zs, Is[Cs]), zs += ks[Cs], Cs > 3 && (Mg(Ms, zs, Ps[Es] >>> 5 & 8191), zs += Tb[Cs])
            } else Mg(Ms, zs, Ks[Ps[Es]]), zs += ns[Ps[Es]];
          return Mg(Ms, zs, Ks[256]), zs + ns[256]
        },
        vg = new xb([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        Fg = (new Ib(0), function() {
          for (var ss = new xb(256), Ms = 0; 256 > Ms; ++Ms) {
            for (var qs = Ms, Ps = 9; --Ps;) qs = (1 & qs && 3988292384) ^ qs >>> 1;
            ss[Ms] = qs
          }
          return ss
        }()),
        zg = function(ss, Ms, qs) {
          for (; qs; ++Ms) ss[Ms] = qs, qs >>>= 8
        };

      function Xg(ss, Ms) {
        var qs = "";
        if (!Ms && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(ss);
        for (var Ps = 0; ss.length > Ps;) {
          var as = ss[Ps++];
          128 > as || Ms ? qs += String.fromCharCode(as) : 224 > as ? qs += String.fromCharCode((31 & as) << 6 | 63 & ss[Ps++]) : 240 > as ? qs += String.fromCharCode((15 & as) << 12 | (63 & ss[Ps++]) << 6 | 63 & ss[Ps++]) : (as = ((15 & as) << 18 | (63 & ss[Ps++]) << 12 | (63 & ss[Ps++]) << 6 | 63 & ss[Ps++]) - 65536, qs += String.fromCharCode(55296 | as >> 10, 56320 | 1023 & as))
        }
        return qs
      }
      var dg = class {
        constructor(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var qs, Ps, as, Ys;
          this._rrweb = ss, this.it = Ms, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const ss = Date.now(),
              Ms = ss - this.ot;
            Ms > 0 ? (this.ct = Math.min(this.dt, this.ct + Ms / 1e3 * this.ht), this.ot = ss) : this.ot = ss
          }, this.ft = ss => {
            if (!this.rt[ss]) {
              var Ms, qs;
              this.rt[ss] = !0;
              const Ps = this.vt(ss);
              null === (Ms = (qs = this.it).onBlockedNode) || void 0 === Ms || Ms.call(qs, ss, Ps)
            }
          }, this.yt = ss => {
            const Ms = this.vt(ss);
            if ("svg" !== (null == Ms ? void 0 : Ms.nodeName) && Ms instanceof Element) {
              const ss = Ms.closest("svg");
              if (ss) return [this._rrweb.mirror.getId(ss), ss]
            }
            return [ss, Ms]
          }, this.vt = ss => this._rrweb.mirror.Gbs(ss), this.bt = ss => {
            var Ms, qs, Ps, as, Ys, bs, gs, vs;
            return (null !== (Ms = null === (qs = ss.removes) || void 0 === qs ? void 0 : qs.length) && void 0 !== Ms ? Ms : 0) + (null !== (Ps = null === (as = ss.attributes) || void 0 === as ? void 0 : as.length) && void 0 !== Ps ? Ps : 0) + (null !== (Ys = null === (bs = ss.texts) || void 0 === bs ? void 0 : bs.length) && void 0 !== Ys ? Ys : 0) + (null !== (gs = null === (vs = ss.adds) || void 0 === vs ? void 0 : vs.length) && void 0 !== gs ? gs : 0)
          }, this.throttleMutations = ss => {
            if (3 !== ss.type || 0 !== ss.data.source) return ss;
            const Ms = ss.data,
              qs = this.bt(Ms);
            if (Ms.attributes) {
              const ss = Ms.attributes.length;
              Ms.attributes = Ms.attributes.filter((ss => {
                const [Ms] = this.yt(ss.id);
                return !this.wt.consumeRateLimit(Ms) && ss
              }));
              const qs = ss - Ms.attributes.length;
              var Ps, as;
              qs > 0 && (null === (Ps = (as = this.it).onDroppedAttributeMutations) || void 0 === Ps || Ps.call(as, qs))
            }
            const Ys = this.bt(Ms);
            if (0 === Ys && qs !== Ys) return;
            if (this.kt) return ss;
            this.ut();
            const bs = Kb(ss);
            var gs, vs;
            return bs > this.ct ? (null === (gs = (vs = this.it).onDroppedOversizedMutation) || void 0 === gs || gs.call(vs, bs), void this._t()) : (this.ct -= bs, ss)
          }, this._t = () => {
            if (this.St) return;
            const ss = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var ss, Ms;
              this.St = void 0, this.st = Date.now(), null === (ss = (Ms = this.it).requestFullSnapshot) || void 0 === ss || ss.call(Ms)
            }), ss)
          }, this.wt = new Za({
            bucketSize: null !== (qs = this.it.bucketSize) && void 0 !== qs ? qs : 100,
            refillRate: null !== (Ps = this.it.refillRate) && void 0 !== Ps ? Ps : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: Ia
          }), this.dt = null !== (as = this.it.bytesBucketSize) && void 0 !== as ? as : 0, this.ht = null !== (Ys = this.it.bytesRefillRate) && void 0 !== Ys ? Ys : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const bs = this.it.resyncIntervalMs;
          this.xt = ia(bs) && Number.isFinite(bs) && bs > 0 ? bs : 3e5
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
        return ia(ss) && isFinite(ss) && Math.floor(ss) === ss
      }), Ma && !oa(Ma.crypto) && crypto;
      let og = null;
      const Bg = {
        At() {
          if (!Oa(og)) return og;
          if (og = !0, oa(Ma)) og = !1;
          else try {
            const ss = "__support__";
            Bg.$t(ss, "xyz"), '"xyz"' !== Bg.Ot(ss) && (og = !1), Bg.Pt(ss)
          } catch (ss) {
            og = !1
          }
          return og
        },
        Lt(ss) {
          Ia.error("sessionStorage error: ", ss)
        },
        Ot(ss) {
          try {
            return null == Ma ? void 0 : Ma.sessionStorage.getItem(ss)
          } catch (ss) {
            Bg.Lt(ss)
          }
          return null
        },
        Dt(ss) {
          try {
            return JSON.parse(Bg.Ot(ss)) || null
          } catch (ss) {}
          return null
        },
        $t(ss, Ms) {
          try {
            return null == Ma || Ma.sessionStorage.setItem(ss, JSON.stringify(Ms)), !0
          } catch (ss) {
            Bg.Lt(ss)
          }
          return !1
        },
        Pt(ss) {
          try {
            null == Ma || Ma.sessionStorage.removeItem(ss)
          } catch (ss) {
            Bg.Lt(ss)
          }
        }
      };
      Ka.DEBUG = !1, Ka.LIB_VERSION = "1.438.7", Ka.LIB_NAME = "web";
      var Og = Ka,
        Jg = class {
          constructor(ss) {
            if (!ss.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = ss.get_property.bind(ss), this.Nt = ss.persistence.set_property.bind(ss.persistence)
          }
          trackSize(ss, Ms) {
            this.Nt(uY, {
              sessionId: ss,
              size: this.currentTrackedSize(ss) + Ms
            })
          }
          currentTrackedSize(ss) {
            const Ms = this.Ft(uY);
            return da(qs = Ms) && Ba(qs.sessionId) && ia(qs.size) && Ms.sessionId === ss ? Ms.size : 0;
            var qs
          }
        };

      function ig(ss, Ms) {
        return function(ss) {
          let Ms = 0;
          for (let qs = 0; ss.length > qs; qs++) Ms = (Ms << 5) - Ms + ss.charCodeAt(qs), Ms |= 0;
          return Math.abs(Ms)
        }(ss) % 100 < Ga(100 * Ms, 0, 100, Ia)
      }
      const Dg = (ss, Ms) => {
          if (!(ss => {
              try {
                new RegExp(ss)
              } catch (ss) {
                return !1
              }
              return !0
            })(Ms)) return !1;
          try {
            return new RegExp(Ms).test(ss)
          } catch (ss) {
            return !1
          }
        },
        tg = ss => ss.toLowerCase(),
        Gg = {
          exact: (ss, Ms) => Ms.some((Ms => ss.some((ss => Ms === ss)))),
          is_not: (ss, Ms) => Ms.every((Ms => ss.every((ss => Ms !== ss)))),
          regex: (ss, Ms) => Ms.some((Ms => ss.some((ss => Dg(Ms, ss))))),
          not_regex: (ss, Ms) => Ms.every((Ms => ss.every((ss => !Dg(Ms, ss))))),
          icontains: (ss, Ms) => Ms.map(tg).some((Ms => ss.map(tg).some((ss => Ms.includes(ss))))),
          not_icontains: (ss, Ms) => Ms.map(tg).every((Ms => ss.map(tg).every((ss => !Ms.includes(ss))))),
          gt: (ss, Ms) => Ms.some((Ms => {
            const qs = parseFloat(Ms);
            return !isNaN(qs) && ss.some((ss => qs > parseFloat(ss)))
          })),
          lt: (ss, Ms) => Ms.some((Ms => {
            const qs = parseFloat(Ms);
            return !isNaN(qs) && ss.some((ss => qs < parseFloat(ss)))
          }))
        },
        Zg = new Set(["is_not", "not_icontains", "not_regex"]);

      function Ug(ss, Ms, qs) {
        return !ss || 0 === ss.length || ss.every((ss => {
          const Ps = "person" === ss.type ? qs : Ms,
            as = null == Ps ? void 0 : Ps[ss.key],
            Ys = ss.operator || "exact";
          if (oa(as) || Oa(as)) return Zg.has(Ys);
          const bs = Gg[Ys];
          return !!bs && !oa(ss.value) && !Oa(ss.value) && bs(za(ss.value) ? ss.value.map(String) : [String(ss.value)], za(as) ? as.map(String) : [String(as)])
        }))
      }
      const Qg = ka("[SessionRecording]");

      function Wg(ss, Ms) {
        return Ms ? ss : "!" + ss
      }

      function Eg(ss, Ms) {
        return ss === Ms || ss !== "!" + Ms && null
      }
      var cg = class {
          constructor(ss, Ms, qs, Ps, as, Ys, bs) {
            this._instance = ss, this.Y = Ms, this.tt = qs, this.et = Ps, this.qt = as, this.jt = Ys, this.Bt = bs, this.zt = null, this.Ht = Sb
          }
          onRemoteConfig(ss) {
            this.zt = ia(ss.sampleRate) ? ss.sampleRate : null, "any" === ss.triggerMatchType ? (this.Ut = new Db([this.tt, this.Y]), this.Ht = cb) : (this.Ut = new tb([this.tt, this.Y]), this.Ht = Sb), this._instance.register_for_session({
              [mY]: ss.triggerMatchType
            }), this.Y.onConfig(ss), this.tt.onConfig(ss), this.et.onConfig(ss, ((ss, Ms) => {
              this.qt("linked_flag_matched", {
                flag: ss,
                variant: Ms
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
            const Ms = this._instance.get_property("$session_recording_remote_config"),
              qs = null == Ms ? void 0 : Ms.minimumDurationMilliseconds;
            return ia(qs) ? qs : null
          }
          checkUrlTriggers(ss, Ms, qs, Ps) {
            this.Y.checkUrlTriggerConditions(Ms, qs, Ps, ss)
          }
          setupEventTriggerListeners(ss, Ms, qs) {
            if (0 !== this.tt.K.length && Ja(this.Wt)) return this.Wt = ss((ss => {
              try {
                this.tt.checkEventTriggerConditions(ss.event, qs, Ms)
              } catch (ss) {
                Qg.error("Could not activate event trigger", ss)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ss) {
            var Ms;
            const qs = this.zt;
            var Ps, as;
            if (!ia(qs)) return null === (Ps = this._instance.persistence) || void 0 === Ps || Ps.unregister("$session_is_sampled"), void(null === (as = this._instance.persistence) || void 0 === as || as.unregister("$replay_sample_rate"));
            const Ys = this._instance.get_property(yY),
              bs = this._instance.get_property("$replay_sample_rate"),
              gs = Eg(Ys, ss),
              vs = ia(bs) && bs !== qs,
              Fs = oa(bs) && Ys === ss,
              zs = vs || Fs || !Da(gs),
              Xs = zs ? ig(ss, qs) : gs;
            zs && (Xs ? this.qt("sampled") : Qg.warn(`Sample rate (${qs}) has determined that this sessionId (${ss}) will not be sent to the server.`)), null === (Ms = this._instance.persistence) || void 0 === Ms || Ms.register({
              $session_is_sampled: Wg(ss, Xs),
              $replay_sample_rate: Oa(bs) && Ys === ss ? null : qs
            })
          }
          ensureSamplingDecision(ss) {
            if (!ia(this.zt)) return;
            const Ms = this._instance.get_property(yY);
            Da(Eg(Ms, ss)) || this.makeSamplingDecisions(ss)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var ss, Ms, qs, Ps, as;
            null === (ss = this._instance.persistence) || void 0 === ss || ss.unregister("$session_recording_event_trigger_activated_session"), null === (Ms = this._instance.persistence) || void 0 === Ms || Ms.unregister("$session_recording_url_trigger_activated_session"), null === (qs = this._instance.persistence) || void 0 === qs || qs.unregister("$session_is_sampled"), null === (Ps = this._instance.persistence) || void 0 === Ps || Ps.unregister("$replay_sample_rate"), null === (as = this._instance.persistence) || void 0 === as || as.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(ss) {}
          hasPendingTriggers(ss) {
            var Ms;
            return (null === (Ms = this.Ut) || void 0 === Ms ? void 0 : Ms.triggerStatus(ss)) === db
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
                status: Ms
              } = ss;
              return Ms === db
            })).map((ss => {
              let {
                label: Ms
              } = ss;
              return Ms
            }))
          }
          stop() {
            var ss;
            null === (ss = this.Wt) || void 0 === ss || ss.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        Sg = class {
          constructor(ss, Ms, qs, Ps, as) {
            this._instance = ss, this.Y = Ms, this.qt = qs, this.Vt = Ps, this.Bt = as, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(ss) {
            ss.triggerGroups && 0 !== ss.triggerGroups.length ? (this.Jt(ss.triggerGroups), this._instance.register_for_session({
              [mY]: "v2_trigger_groups",
              [sb]: ss.triggerGroups.length
            }), this.Y.onConfig(ss)) : Qg.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(ss) {
            return function(ss) {
              if (ss.rrwebError) return zb;
              if (!ss.receivedFlags) return vb;
              if (!ss.isRecordingEnabled) return Yb;
              if (ss.urlTriggerMatching.urlBlocked) return Fb;
              const Ms = ss.triggerGroupMatchers,
                qs = ss.triggerGroupSamplingResults;
              if (0 === Ms.length) return Yb;
              let Ps = !1,
                as = !1;
              for (const Ys of Ms) {
                const Ms = Ys.triggerStatus(ss.sessionId);
                if ("trigger_activated" === Ms) {
                  const ss = Ys.group.id,
                    Ms = qs.get(ss);
                  oa(Ms) ? Ia.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: ss
                  }) : !0 === Ms && (as = !0)
                } else "trigger_pending" === Ms && (Ps = !0)
              }
              return as ? bb : Ps ? vb : Yb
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
            let Ms = null;
            for (const qs of this.Gt)
              if ("trigger_activated" === qs.triggerStatus(ss)) {
                const ss = qs.group.minDurationMs;
                ia(ss) && (Oa(Ms) || Ms > ss) && (Ms = ss)
              } return Ms
          }
          checkUrlTriggers(ss, Ms, qs, Ps) {
            this.Y.checkUrlBlocklist(Ms, qs);
            for (const as of this.Gt) as.checkUrlTriggerConditions(Ms, qs, (Ms => {
              this.Kt(as, void 0) && (as.activateTrigger(Ms, ss), this.updateActiveTriggers(ss), this.Bt(Ms))
            }), ss)
          }
          setupEventTriggerListeners(ss, Ms, qs) {
            return this.Wt = ss((ss => {
              var qs;
              if (this.Zt) return Qg.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (qs = this.Wt) || void 0 === qs || qs.call(this), void(this.Wt = void 0);
              try {
                for (const qs of this.Gt) qs.checkEventTriggerConditions(ss.event, (Ps => {
                  if (!this.Kt(qs, ss.properties)) return;
                  const as = (qs.group.conditions.events || []).filter((Ms => Ms.name === ss.event)),
                    Ys = this._instance.get_property(ea);
                  as.some((Ms => !Ms.properties || 0 === Ms.properties.length || Ug(Ms.properties, ss.properties, Ys))) && (qs.activateTrigger(Ps, Ms), this.updateActiveTriggers(Ms), this.Bt(Ps))
                }), Ms)
              } catch (ss) {
                Qg.error("Could not activate event trigger for trigger groups", ss)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ss) {
            for (const qs of this.Gt) {
              var Ms;
              const Ps = qs.group,
                as = Ps.id,
                Ys = Ps.sampleRate,
                bs = "$posthog_sr_group_sampling_" + as,
                gs = this._instance.get_property(bs);
              let vs = null,
                Fs = !1,
                zs = !1,
                Xs = !1;
              if (da(gs)) {
                const Ms = gs.sessionId,
                  qs = gs.sampleRate,
                  Ps = gs.sampled;
                Fs = "string" == typeof Ms && Ms !== ss, zs = ia(qs) && qs !== Ys, vs = Ms === ss && ia(qs) && qs === Ys && Da(Ps) ? Ps : null
              } else vs = gs === ss || null, Fs = "string" == typeof gs && gs !== ss, Xs = gs === ss;
              const ds = Fs || zs || Xs || !Da(vs),
                os = ds ? ig(ss + as, Ys) : vs;
              ds && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: as,
                group_name: Ps.name,
                sampleRate: Ys,
                isSampled: os
              }), this.Qt.set(as, os), null === (Ms = this._instance.persistence) || void 0 === Ms || Ms.register({
                [bs]: {
                  sessionId: ss,
                  sampleRate: Ys,
                  sampled: os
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
            var ss, Ms, qs;
            null === (ss = this._instance.persistence) || void 0 === ss || ss.unregister("$session_is_sampled"), null === (Ms = this._instance.persistence) || void 0 === Ms || Ms.unregister("$replay_sample_rate"), null === (qs = this._instance.persistence) || void 0 === qs || qs.unregister("$session_past_minimum_duration");
            for (const bs of this.Gt) {
              var Ps, as, Ys;
              const ss = bs.group.id;
              null === (Ps = this._instance.persistence) || void 0 === Ps || Ps.unregister("$posthog_sr_group_event_trigger_" + ss), null === (as = this._instance.persistence) || void 0 === as || as.unregister("$posthog_sr_group_url_trigger_" + ss), null === (Ys = this._instance.persistence) || void 0 === Ys || Ys.unregister("$posthog_sr_group_sampling_" + ss)
            }
          }
          updateActiveTriggers(ss) {
            const Ms = [];
            for (const qs of this.Gt) {
              const Ps = qs.group,
                as = Ps.id,
                Ys = "trigger_activated" === qs.triggerStatus(ss),
                bs = !0 === this.Qt.get(as);
              Ys && Ms.push({
                id: as,
                name: Ps.name,
                matched: !0,
                sampled: bs
              })
            }
            this._instance.register_for_session({
              [rY]: Ms
            })
          }
          hasPendingTriggers(ss) {
            for (const Ms of this.Gt)
              if ("trigger_pending" === Ms.triggerStatus(ss)) return !0;
            return !1
          }
          getPendingTriggerConditions(ss) {
            return this.Gt.flatMap((Ms => "trigger_pending" !== Ms.triggerStatusNoSideEffects(ss) ? [] : Ms.getPendingTriggerConditions(ss).map((ss => `trigger group "${Ms.group.name}": ${ss}`))))
          }
          stop() {
            var ss;
            null === (ss = this.Wt) || void 0 === ss || ss.call(this), this.Wt = void 0, this.Gt.forEach((ss => ss.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(ss, Ms) {
            const qs = ss.group.conditions.properties;
            return !qs || 0 === qs.length || Ug(qs, Ms, this._instance.get_property(ea))
          }
          Jt(ss) {
            this.Gt.forEach((ss => ss.stop())), this.Gt = [], this.Qt.clear();
            for (const Ms of ss) {
              const ss = new Eb(this._instance, Ms, ((ss, qs) => {
                this.qt("linked_flag_matched", {
                  flag: ss,
                  variant: qs,
                  group_id: Ms.id,
                  group_name: Ms.name
                }), this.Bt()
              }));
              this.Gt.push(ss)
            }
          }
        };
      const pg = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        Hg = 1e5,
        Kg = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        ng = [],
        Ig = () => !1,
        kg = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        xg = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        Lg = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        Tg = "Accommodation AdministrativeArea Country Place State".split(" "),
        lg = {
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
            potentialAction: xg,
            publisher: Lg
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
            item: ng
          },
          Offer: {
            seller: Lg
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
            manufacturer: Lg,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: Lg,
            areaServed: Tg,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: ng
          }
        },
        Ag = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), lg.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), lg.Event],
          [Lg, lg.Organization],
          [Tg, lg.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), lg.Product]
        ];

      function fg(ss, Ms) {
        return va.call(ss, Ms) ? ss[Ms] : void 0
      }

      function Rg(ss) {
        const Ms = typeof ss;
        return Oa(ss) || "string" === Ms || "number" === Ms || "boolean" === Ms
      }

      function yg(ss, Ms) {
        return Ms && function(ss) {
          return Ba(ss) && /^(https?:\/\/|\/|\.\.?\/)/i.test(ss.trim())
        }(ss) ? Ms(ss.trim()) || void 0 : ss
      }

      function Cg(ss, Ms) {
        return za(ss) && ss.every(Rg) ? ss.map((ss => yg(ss, Ms))).filter((ss => !oa(ss))) : Rg(ss) ? yg(ss, Ms) : void 0
      }

      function eg(ss, Ms) {
        if ("string" != typeof ss) return;
        const qs = ss.trim(),
          Ps = qs.indexOf("#"),
          as = 0 > Ps ? qs : qs.slice(Ps + 1);
        if (as && !(0 > Ps && (/^[a-z][a-z\d+.-]*:/i.test(qs) || qs.includes("/") || qs.includes("?")))) try {
          return Ms(as) ? as : void 0
        } catch (ss) {
          return
        }
      }

      function hg(ss) {
        if (va.call(lg, ss)) return lg[ss];
        for (const [Ms, qs] of Ag)
          if (Ms.includes(ss)) return qs
      }

      function Ng(ss, Ms, qs) {
        Object.defineProperty(ss, Ms, {
          configurable: !0,
          enumerable: !0,
          value: qs,
          writable: !0
        })
      }

      function ug(ss, Ms, qs, Ps) {
        if (za(ss)) {
          const as = ss.map((ss => ug(ss, Ms, qs, Ps))).filter((ss => !oa(ss)));
          return as.length ? as : void 0
        }
        return Vg(ss, Ms, qs, Ps) || void 0
      }

      function Vg(ss, Ms, qs, Ps) {
        if (!da(ss) || ! function(ss) {
            return ss.remainingNodes ? (ss.remainingNodes--, !0) : (ss.exceeded = !0, !1)
          }(qs)) return null;
        const as = fg(ss, "@type"),
          Ys = function(ss) {
            const Ms = new Set,
              qs = "string" == typeof ss ? [ss] : za(ss) ? ss : [],
              Ps = [];
            for (const as of qs) {
              if ("string" != typeof as) continue;
              const ss = as.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= ss.length && Kg.test(ss) && !Ms.has(ss) && (Ms.add(ss), Ps.push(ss), 20 === Ps.length)) break
            }
            return Ps
          }(as),
          bs = Ys.filter((ss => !!hg(ss) && (!Ps || !Ps.length || Ps.includes(ss)))),
          gs = {};
        for (const Fs of kg) {
          const Ps = "@type" === Fs ? Ys.length ? "string" == typeof as ? Ys[0] : Ys : void 0 : "@id" === Fs ? eg(fg(ss, Fs), Ms) : Cg(fg(ss, Fs), qs.maskUrl);
          oa(Ps) || Ng(gs, Fs, Ps)
        }
        for (const Fs of bs) {
          const Ps = hg(Fs);
          for (const as of Object.keys(Ps)) {
            const Ys = fg(ss, as),
              bs = Ps[as];
            if (!0 === bs) {
              const ss = Cg(Ys, qs.maskUrl);
              oa(ss) || Ng(gs, as, ss)
            } else {
              const ss = ug(Ys, Ms, qs, bs);
              oa(ss) || Ng(gs, as, ss)
            }
          }
        }
        const vs = ug(fg(ss, "@graph"), Ms, qs);
        return oa(vs) || Ng(gs, "@graph", vs), Object.keys(gs).length ? gs : null
      }

      function wg(ss, Ms, qs) {
        if (!da(ss)) return null;
        const as = fg(ss, "@context");
        if ("string" != typeof as || !/^https?:\/\/schema\.org\/?$/.test(as)) return null;
        const Ys = Vg(ss, Ms, qs);
        return Ys ? Ps({
          "@context": "https://schema.org"
        }, Ys) : null
      }

      function rg(ss) {
        var Ms;
        return "SCRIPT" === ss.nodeName && "application/ld+json" === (null === (Ms = ss.getAttribute("type")) || void 0 === Ms ? void 0 : Ms.trim().toLowerCase())
      }

      function jg(ss, Ms, qs) {
        if ("string" == typeof Ms ? ss.classList.contains(Ms) : Ms && Array.from(ss.classList).some((ss => (Ms.lastIndex = 0, Ms.test(ss))))) return !0;
        try {
          return !!qs && ss.matches(qs)
        } catch (ss) {
          return !1
        }
      }

      function mg(ss, Ms, qs) {
        for (let Ps = ss; Ps;) {
          if (jg(Ps, Ms, qs)) return !0;
          const ss = Ps.parentNode;
          Ps = Ps.parentElement || (ss && ss.nodeType === ss.DOCUMENT_FRAGMENT_NODE ? ss.host : null)
        }
        return !1
      }

      function sv(ss) {
        return rg(ss) ? [ss] : ss.nodeType !== ss.ELEMENT_NODE ? [] : Array.from(ss.querySelectorAll("script")).filter(rg)
      }

      function Mv(ss) {
        return da(ss) ? ss.network_timing : ss
      }
      const qv = ka("[SessionRecording]"),
        Pv = [1, 2, 3, 4, 5, 6, 7, 12],
        av = ss => ({
          rrwebMethod: ss,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function Yv() {
        var ss;
        return null == ba || null === (ss = ba.__PosthogExtensions__) || void 0 === ss ? void 0 : ss.rrweb
      }

      function bv() {
        var ss;
        return null === (ss = Yv()) || void 0 === ss ? void 0 : ss.record
      }

      function gv(ss) {
        try {
          return JSON.stringify(ss)
        } catch (Ms) {
          if (Ms instanceof RangeError) throw Ms;
          return JSON.stringify(ss, pb())
        }
      }

      function vv(ss) {
        return Xg(function(ss, Ms) {
          void 0 === Ms && (Ms = {});
          var qs = function() {
              var ss = 4294967295;
              return {
                p(Ms) {
                  for (var qs = ss, Ps = 0; Ms.length > Ps; ++Ps) qs = Fg[255 & qs ^ Ms[Ps]] ^ qs >>> 8;
                  ss = qs
                },
                d: () => 4294967295 ^ ss
              }
            }(),
            Ps = ss.length;
          qs.p(ss);
          var as, Ys, bs, gs, vs = (gs = 10 + ((as = Ms).filename && as.filename.length + 1 || 0), function(ss, Ms, qs, Ps, as, Ys) {
              var bs = ss.length,
                gs = new Ib(Ps + bs + 5 * (1 + Math.floor(bs / 7e3)) + 8),
                vs = gs.subarray(Ps, gs.length - 8),
                Fs = 0;
              if (!Ms || 8 > bs)
                for (var zs = 0; bs >= zs; zs += 65535) {
                  var Xs = zs + 65535;
                  bs > Xs ? Fs = bg(vs, Fs, ss.subarray(zs, Xs)) : (vs[zs] = Ys, Fs = bg(vs, Fs, ss.subarray(zs, bs)))
                } else {
                  for (var ds = vg[Ms - 1], os = ds >>> 13, Bs = 8191 & ds, Os = (1 << qs) - 1, is = new kb(32768), Ds = new kb(Os + 1), ts = Math.ceil(qs / 3), Gs = 2 * ts, Zs = function(Ms) {
                      return (ss[Ms] ^ ss[Ms + 1] << ts ^ ss[Ms + 2] << Gs) & Os
                    }, Us = new xb(25e3), Qs = new kb(288), Ws = new kb(32), Es = 0, cs = 0, Ss = (zs = 0, 0), ps = 0, Hs = 0; bs > zs; ++zs) {
                    var Ks = Zs(zs),
                      ns = 32767 & zs,
                      Is = Ds[Ks];
                    if (is[ns] = Is, Ds[Ks] = ns, zs >= ps) {
                      var ks = bs - zs;
                      if ((Es > 7e3 || Ss > 24576) && ks > 423) {
                        Fs = gg(ss, vs, 0, Us, Qs, Ws, cs, Ss, Hs, zs - Hs, Fs), Ss = Es = cs = 0, Hs = zs;
                        for (var xs = 0; 286 > xs; ++xs) Qs[xs] = 0;
                        for (xs = 0; 30 > xs; ++xs) Ws[xs] = 0
                      }
                      var Ls = 2,
                        Ts = 0,
                        ls = Bs,
                        As = ns - Is & 32767;
                      if (ks > 2 && Ks == Zs(zs - As))
                        for (var fs = Math.min(os, ks) - 1, Rs = Math.min(32767, zs), ys = Math.min(258, ks); Rs >= As && --ls && ns != Is;) {
                          if (ss[zs + Ls] == ss[zs + Ls - As]) {
                            for (var Cs = 0; ys > Cs && ss[zs + Cs] == ss[zs + Cs - As]; ++Cs);
                            if (Cs > Ls) {
                              if (Ls = Cs, Ts = As, Cs > fs) break;
                              var es = Math.min(As, Cs - 2),
                                hs = 0;
                              for (xs = 0; es > xs; ++xs) {
                                var Ns = zs - As + xs + 32768 & 32767,
                                  us = Ns - is[Ns] + 32768 & 32767;
                                us > hs && (hs = us, Is = Ns)
                              }
                            }
                          }
                          As += (ns = Is) - (Is = is[ns]) + 32768 & 32767
                        }
                      if (Ts) {
                        Us[Ss++] = 268435456 | Rb[Ls] << 18 | yb[Ts];
                        var Vs = 31 & Rb[Ls],
                          ws = 31 & yb[Ts];
                        cs += Lb[Vs] + Tb[ws], ++Qs[257 + Vs], ++Ws[ws], ps = zs + Ls, ++Es
                      } else Us[Ss++] = ss[zs], ++Qs[ss[zs]]
                    }
                  }
                  Fs = gg(ss, vs, Ys, Us, Qs, Ws, cs, Ss, Hs, zs - Hs, Fs)
                }
              return mb(gs, 0, Ps + jb(Fs) + 8)
            }(Ys = ss, null == (bs = Ms).level ? 6 : bs.level, null == bs.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Ys.length)))) : 12 + bs.mem, gs, 0, !0)),
            Fs = vs.length;
          return function(ss, Ms) {
            var qs = Ms.filename;
            if (ss[0] = 31, ss[1] = 139, ss[2] = 8, ss[8] = 2 > Ms.level ? 4 : 9 == Ms.level ? 2 : 0, ss[9] = 3, 0 != Ms.mtime && zg(ss, 4, Math.floor(new Date(Ms.mtime || Date.now()) / 1e3)), qs) {
              ss[3] = 8;
              for (var Ps = 0; qs.length >= Ps; ++Ps) ss[Ps + 10] = qs.charCodeAt(Ps)
            }
          }(vs, Ms), zg(vs, Fs - 8, qs.d()), zg(vs, Fs - 4, Ps), vs
        }(function(ss) {
          var Ms = ss.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ss);
          for (var qs = new Ib(ss.length + (ss.length >>> 1)), Ps = 0, as = function(ss) {
              qs[Ps++] = ss
            }, Ys = 0; Ms > Ys; ++Ys) {
            if (Ps + 5 > qs.length) {
              var bs = new Ib(Ps + 8 + (Ms - Ys << 1));
              bs.set(qs), qs = bs
            }
            var gs = ss.charCodeAt(Ys);
            128 > gs ? as(gs) : 2048 > gs ? (as(192 | gs >>> 6), as(128 | 63 & gs)) : gs > 55295 && 57344 > gs ? (as(240 | (gs = 65536 + (1047552 & gs) | 1023 & ss.charCodeAt(++Ys)) >>> 18), as(128 | gs >>> 12 & 63), as(128 | gs >>> 6 & 63), as(128 | 63 & gs)) : (as(224 | gs >>> 12), as(128 | gs >>> 6 & 63), as(128 | 63 & gs))
          }
          return mb(qs, 0, Ps)
        }(gv(ss))), !0)
      }

      function Fv(ss) {
        return zv.apply(this, arguments)
      }

      function zv() {
        return zv = Ys((function*(ss) {
          const Ms = yield function(ss) {
            return pa.apply(this, arguments)
          }(gv(ss), Og.DEBUG, {
            rethrow: !0
          });
          return Xg(new Uint8Array(yield Ms.arrayBuffer()), !0)
        })), zv.apply(this, arguments)
      }
      let Xv, dv;
      const ov = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let Bv = !1;

      function Ov(ss) {
        var Ms;
        return za(ss) && 0 === ss.length ? (Xv = null !== (Ms = Xv) && void 0 !== Ms ? Ms : vv([]), Xv) : vv(ss)
      }

      function Jv(ss) {
        return iv.apply(this, arguments)
      }

      function iv() {
        return (iv = Ys((function*(ss) {
          var Ms;
          return za(ss) && 0 === ss.length ? Xv || (dv = null !== (Ms = dv) && void 0 !== Ms ? Ms : Fv([]).then((ss => (Xv = ss, ss))).catch((ss => {
            throw Xv = void 0, dv = void 0, ss
          })), dv) : Fv(ss)
        }))).apply(this, arguments)
      }

      function Dv(ss) {
        return ov && !Bv && function(ss) {
          return 2 === ss.type || 3 === ss.type && (0 === ss.data.source || 8 === ss.data.source)
        }(ss)
      }

      function tv(ss) {
        return {
          event: ss,
          size: Kb(ss)
        }
      }

      function Gv(ss, Ms) {
        return Ps(Ps({}, ss), {}, {
          data: Ms,
          cv: "2024-10"
        })
      }

      function Zv(ss, Ms) {
        return Ps(Ps({}, ss), {}, {
          cv: "2024-10",
          data: Ps(Ps({}, ss.data), Ms)
        })
      }

      function Uv(ss) {
        try {
          if (2 === ss.type) return tv(Gv(ss, vv(ss.data)));
          if (3 === ss.type && 0 === ss.data.source) return tv(Zv(ss, {
            texts: Ov(ss.data.texts),
            attributes: Ov(ss.data.attributes),
            removes: Ov(ss.data.removes),
            adds: Ov(ss.data.adds)
          }));
          if (3 === ss.type && 8 === ss.data.source) return tv(Zv(ss, {
            adds: ss.data.adds ? vv(ss.data.adds) : void 0,
            removes: ss.data.removes ? vv(ss.data.removes) : void 0
          }))
        } catch (ss) {
          qv.warn("could not compress event - will use uncompressed event", ss)
        }
        return {
          event: ss,
          size: Hb(ss)
        }
      }

      function Qv() {
        return (Qv = Ys((function*(ss) {
          try {
            if (2 === ss.type) return tv(Gv(ss, yield Fv(ss.data)));
            if (3 === ss.type && 0 === ss.data.source) {
              const [Ms, qs, Ps, as] = yield Promise.all([Jv(ss.data.texts), Jv(ss.data.attributes), Jv(ss.data.removes), Jv(ss.data.adds)]);
              return tv(Zv(ss, {
                texts: Ms,
                attributes: qs,
                removes: Ps,
                adds: as
              }))
            }
            if (3 === ss.type && 8 === ss.data.source) {
              const [Ms, qs] = yield Promise.all([ss.data.adds ? Fv(ss.data.adds) : void 0, ss.data.removes ? Fv(ss.data.removes) : void 0]);
              return tv(Zv(ss, {
                adds: Ms,
                removes: qs
              }))
            }
          } catch (Ms) {
            return (ss => {
              if (!ss || "object" != typeof ss) return !1;
              const Ms = "name" in ss ? String(ss.name) : "";
              return (ss => !(!ss || "object" != typeof ss) && "NotReadableError" === ("name" in ss ? String(ss.name) : ""))(ss) || Ms === Qa
            })(Ms) && (Bv = !0), qv.warn("could not compress event asynchronously - trying synchronous compression", Ms), Uv(ss)
          }
          return {
            event: ss,
            size: Hb(ss)
          }
        }))).apply(this, arguments)
      }

      function Wv(ss, Ms) {
        return 5 === ss.type && ss.data.tag === Ms
      }

      function Ev(ss) {
        return Wv(ss, "sessionIdle")
      }

      function cv(ss) {
        return Wv(ss, "$session_ending")
      }

      function Sv(ss) {
        return Wv(ss, "$session_starting")
      }
      var pv = class {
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
          return Eg(this._instance.get_property(yY), this.sessionId)
        }
        get zt() {
          var ss;
          const Ms = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.sampleRate;
          return ia(Ms) ? Ms : null
        }
        get ie() {
          var ss, Ms;
          return null !== (ss = null === (Ms = this.re) || void 0 === Ms ? void 0 : Ms.getMinimumDuration(this.sessionId)) && void 0 !== ss ? ss : null
        }
        constructor(ss, Ms) {
          this._instance = ss, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (ss, Ms, qs) => {
            var Ps, as, Ys, bs;
            if (!qs) return;
            if (ss === this.Xt && Ms === this.je) return;
            const gs = !qs.noSessionId && (qs.activityTimeout || qs.sessionPastMaximumLength),
              vs = this.Xt,
              Fs = this.je;
            var zs;
            if (gs && this.Vt("$session_ending", {
                currentSessionId: vs,
                currentWindowId: Fs,
                nextSessionId: ss,
                nextWindowId: Ms,
                changeReason: qs,
                lastActivityTimestamp: this.le,
                flushed_size: null === (zs = this.Be) || void 0 === zs ? void 0 : zs.currentTrackedSize(vs)
              }), null === (Ps = this._instance.persistence) || void 0 === Ps || Ps.unregister("$debug_first_full_snapshot_timestamp"), null === (as = Yv()) || void 0 === as || null === (Ys = as.resetMaxDepthState) || void 0 === Ys || Ys.call(as), this.Vt("$session_id_change", {
                sessionId: ss,
                windowId: Ms,
                changeReason: qs
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === ss && this.je === Ms)) {
              const Ms = this.Xt !== ss && !1 !== this.de;
              this.de = "unknown", this.He(Ms)
            }
            gs && this.Vt("$session_starting", {
              previousSessionId: vs,
              previousWindowId: Fs,
              nextSessionId: ss,
              nextWindowId: Ms,
              changeReason: qs,
              lastActivityTimestamp: this.le
            }), null === (bs = this.re) || void 0 === bs || bs.makeSamplingDecisions(ss)
          }, this.Ue = !1, this.We = () => {
            var ss;
            return (null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var ss, Ms;
            if (0 === this.Rt.data.length) return null;
            const qs = null === (ss = this.Rt.data[0]) || void 0 === ss ? void 0 : ss.timestamp,
              Ps = null === (Ms = this.Rt.data[this.Rt.data.length - 1]) || void 0 === Ms ? void 0 : Ms.timestamp;
            return ia(qs) && ia(Ps) ? Ps - qs : null
          }, this.Ge = () => {
            var ss, Ms;
            const qs = this.ie;
            if (!ia(qs)) return !1;
            if (null === (ss = null === (Ms = this._instance.config.session_recording) || void 0 === Ms ? void 0 : Ms.strictMinimumDuration) || void 0 === ss || !ss) {
              const ss = this.Qe;
              return ia(ss) && ss >= 0 && qs > ss
            }
            if (this.We()) return !1;
            const Ps = this.Ve();
            return !!Oa(Ps) || qs > Ps || (null === (as = this._instance.persistence) || void 0 === as || as.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var as
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == Pa ? void 0 : Pa.visibilityState) && ("visible" === Pa.visibilityState && (this.Je = !0), this.Vt("window " + Pa.visibilityState, {}))
          }, this.Je = null == Ms || Ms;
          const {
            sessionId: qs,
            windowId: Ps,
            sessionStartTimestamp: as
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = qs, this.je = Ps, this._sessionStartTimestamp = as, this.et = new Qb(this._instance), this.Y = new Ub(this._instance), this.tt = new Wb(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || qv.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new Jg(this._instance)
        }
        setDocumentWasEverVisible(ss) {
          ss && (this.Je = !0)
        }
        get ln() {
          var ss, Ms, qs, Ps, as, Ys, bs, gs, vs;
          const Fs = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.masking,
            zs = {
              maskAllInputs: null === (Ms = this._instance.config.session_recording) || void 0 === Ms ? void 0 : Ms.maskAllInputs,
              maskTextSelector: null === (qs = this._instance.config.session_recording) || void 0 === qs ? void 0 : qs.maskTextSelector,
              blockSelector: null === (Ps = this._instance.config.session_recording) || void 0 === Ps ? void 0 : Ps.blockSelector,
              maskAllElementAttributes: null === (as = this._instance.config.session_recording) || void 0 === as ? void 0 : as.maskAllElementAttributes
            },
            Xs = null !== (Ys = null == zs ? void 0 : zs.maskAllInputs) && void 0 !== Ys ? Ys : null == Fs ? void 0 : Fs.maskAllInputs,
            ds = null !== (bs = null == zs ? void 0 : zs.maskTextSelector) && void 0 !== bs ? bs : null == Fs ? void 0 : Fs.maskTextSelector,
            os = null !== (gs = null == zs ? void 0 : zs.blockSelector) && void 0 !== gs ? gs : null == Fs ? void 0 : Fs.blockSelector,
            Bs = null !== (vs = null == zs ? void 0 : zs.maskAllElementAttributes) && void 0 !== vs ? vs : null == Fs ? void 0 : Fs.maskAllElementAttributes;
          return oa(Xs) && oa(ds) && oa(os) && oa(Bs) ? void 0 : {
            maskAllInputs: null == Xs || Xs,
            maskTextSelector: ds,
            blockSelector: os,
            maskAllElementAttributes: Bs
          }
        }
        un() {
          var ss;
          if (this.xe) return;
          const Ms = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.masking;
          if (Ja(Ms)) return;
          const qs = this._instance.config.session_recording,
            Ps = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((ss => {
              const Ps = null == qs ? void 0 : qs[ss],
                as = Ms[ss];
              return !oa(Ps) && Ps !== as
            }));
          0 !== Ps.length && (this.xe = !0, qv.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + Ps.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == qs ? void 0 : qs.maskAllInputs,
              maskTextSelector: null == qs ? void 0 : qs.maskTextSelector,
              blockSelector: null == qs ? void 0 : qs.blockSelector,
              maskAllElementAttributes: null == qs ? void 0 : qs.maskAllElementAttributes
            },
            project: Ms
          }))
        }
        get cn() {
          var ss;
          return Ga(null === (ss = this._instance.config.session_recording.canvasCapture) || void 0 === ss ? void 0 : ss.resolutionScale, .1, 1, ka("canvas recording resolution scale"), 1)
        }
        get dn() {
          var ss, Ms, qs, Ps, as, Ys, bs;
          const gs = this._instance.config.session_recording.captureCanvas,
            vs = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.canvasRecording,
            Fs = null !== (Ms = null !== (qs = null == gs ? void 0 : gs.recordCanvas) && void 0 !== qs ? qs : null == vs ? void 0 : vs.enabled) && void 0 !== Ms && Ms,
            zs = null !== (Ps = null !== (as = null == gs ? void 0 : gs.canvasFps) && void 0 !== as ? as : null == vs ? void 0 : vs.fps) && void 0 !== Ps ? Ps : 4;
          let Xs = null !== (Ys = null !== (bs = null == gs ? void 0 : gs.canvasQuality) && void 0 !== bs ? bs : null == vs ? void 0 : vs.quality) && void 0 !== Ys ? Ys : .4;
          if ("string" == typeof Xs) {
            const ss = parseFloat(Xs);
            Xs = isNaN(ss) ? .4 : ss
          }
          return {
            enabled: Fs,
            fps: Ga(zs, 0, 12, ka("canvas recording fps"), 4),
            quality: Ga(Xs, 0, 1, ka("canvas recording quality"), .4)
          }
        }
        get hn() {
          var ss;
          const Ms = !!(null === (ss = this.ne) || void 0 === ss ? void 0 : ss.consoleLogRecordingEnabled),
            qs = this._instance.config.enable_recording_console_log;
          return null != qs ? qs : Ms
        }
        get jz() {
          var ss, Ms, qs;
          const Ps = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.networkPayloadCapture,
            as = {
              recordHeaders: null === (Ms = this._instance.config.session_recording) || void 0 === Ms ? void 0 : Ms.recordHeaders,
              recordBody: null === (qs = this._instance.config.session_recording) || void 0 === qs ? void 0 : qs.recordBody
            },
            Ys = (null == as ? void 0 : as.recordHeaders) || (null == Ps ? void 0 : Ps.recordHeaders),
            bs = (null == as ? void 0 : as.recordBody) || (null == Ps ? void 0 : Ps.recordBody),
            gs = Mv(this._instance.config.capture_performance),
            vs = Mv(null == Ps ? void 0 : Ps.capturePerformance),
            Fs = !!(Da(gs) ? gs : vs);
          return Ys || bs || Fs ? {
            recordHeaders: Ys,
            recordBody: bs,
            recordPerformance: Fs
          } : void 0
        }
        vn() {
          var ss, Ms;
          const qs = [],
            as = null === (ss = ba.__PosthogExtensions__) || void 0 === ss || null === (ss = ss.rrwebPlugins) || void 0 === ss ? void 0 : ss.getRecordConsolePlugin;
          as && this.hn && qs.push(as());
          const Ys = null === (Ms = ba.__PosthogExtensions__) || void 0 === Ms || null === (Ms = Ms.rrwebPlugins) || void 0 === Ms ? void 0 : Ms.getRecordNetworkPlugin;
          if (this.jz && Xa(Ys))
            if (!Ta.includes(aa.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const ss = Xa(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              qs.push(Ys(Ps(Ps({}, ((ss, Ms, qs) => {
                const as = {
                    payloadSizeLimitBytes: MY.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...MY.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...Ms.payloadHostDenyList || [], ...MY.payloadHostDenyList]
                  },
                  Ys = !1 !== ss.session_recording.recordHeaders && Ms.recordHeaders,
                  bs = !1 !== ss.session_recording.recordBody && Ms.recordBody,
                  gs = !1 !== ss.capture_performance && Ms.recordPerformance,
                  vs = (ss => {
                    const Ms = sY(ss);
                    return ss => ((null == ss ? void 0 : ss.requestBody) && (ss.requestBody = gY(ss.requestBody, ss.requestHeaders, Ms, "Request")), (null == ss ? void 0 : ss.responseBody) && (ss.responseBody = gY(ss.responseBody, ss.responseHeaders, Ms, "Response")), ss)
                  })(as),
                  Fs = Ms => {
                    return vs(((ss, Ms, qs) => {
                      var Ps;
                      if (null == qs ? void 0 : qs(ss.name)) return;
                      const as = la(ss.name);
                      let Ys = 0 === Ms.indexOf("http") ? null === (Ps = la(Ms)) || void 0 === Ps ? void 0 : Ps.pathname : Ms;
                      "/" === Ys && (Ys = "");
                      const bs = null == as ? void 0 : as.pathname.replace(Ys || "", "");
                      return as && bs && bY.some((ss => 0 === bs.indexOf(ss))) ? void 0 : ss
                    })((YY((Ps = Ms).requestHeaders), YY(Ps.responseHeaders), Ps), ss.api_host, qs));
                    var Ps
                  },
                  zs = Xa(ss.session_recording.maskNetworkRequestFn);
                return zs && Xa(ss.session_recording.maskCapturedNetworkRequestFn) ? Ia.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : zs && (ss.session_recording.maskCapturedNetworkRequestFn = Ms => {
                  const qs = ss.session_recording.maskNetworkRequestFn({
                    url: Ms.name
                  });
                  return !qs && Ms.isInitial ? qs : Ps(Ps({}, Ms), {}, {
                    name: null == qs ? void 0 : qs.url
                  })
                }), as.maskRequestFn = Xa(ss.session_recording.maskCapturedNetworkRequestFn) ? Ms => {
                  var qs, Ps;
                  const as = Fs(Ms);
                  if (!as) return;
                  const Ys = as.isInitial ? {
                      name: "",
                      entryType: as.entryType,
                      startTime: as.startTime,
                      duration: as.duration,
                      endTime: as.endTime,
                      timeOrigin: as.timeOrigin,
                      timestamp: as.timestamp,
                      isInitial: !0
                    } : void 0,
                    bs = null === (qs = (Ps = ss.session_recording).maskCapturedNetworkRequestFn) || void 0 === qs ? void 0 : qs.call(Ps, as);
                  return Ja(bs) && Ys ? (FY.add(Ys), Ys) : null != bs ? bs : void 0
                } : ss => function(ss) {
                  if (!oa(ss)) return ss.requestBody = vY(ss.requestBody, "Request"), ss.responseBody = vY(ss.responseBody, "Response"), ss
                }(Fs(ss)), Ps(Ps(Ps({}, MY), as), {}, {
                  recordHeaders: Ys,
                  recordBody: bs,
                  recordPerformance: gs,
                  recordInitialRequests: gs,
                  streamNetworkBody: !0 === ss.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.jz, ss)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else qv.info("NetworkCapture not started because we are on localhost.");
          return qs
        }
        pn(ss) {
          return this._instance.config.disable_capture_url_hashes ? Ua(ss) : ss
        }
        mn(ss) {
          const Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? Ua(ss) : this.pn(ss),
            qs = this._instance.config.mask_personal_data_properties ? [...pg, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(ss, Ms) {
            if (!ss || !Ms || !Ms.length) return ss;
            const qs = ss.split("#"),
              Ps = qs[1],
              as = (qs[0] || "").split("?"),
              Ys = as[1],
              bs = as[0],
              gs = (Ys || "").split("&"),
              vs = [];
            for (let zs = 0; gs.length > zs; zs++) {
              const ss = gs[zs].split("=");
              za(ss) && (Ms.includes(ss[0]) ? vs.push(ss[0] + "=<masked>") : vs.push(gs[zs]))
            }
            let Fs = bs;
            return null != Ys && (Fs += "?" + vs.join("&")), null != Ps && (Fs += "#" + Ps), Fs
          }(Ms, qs))
        }
        gn(ss) {
          const Ms = this._instance.config.session_recording;
          if (Ms.maskCapturedNetworkRequestFn) {
            var qs;
            const Ps = Ms.maskCapturedNetworkRequestFn({
              name: ss
            });
            return null !== (qs = null == Ps ? void 0 : Ps.name) && void 0 !== qs ? qs : null == Ps ? void 0 : Ps.url
          }
          if (Ms.maskNetworkRequestFn) {
            const qs = Ms.maskNetworkRequestFn({
              url: ss
            });
            return null == qs ? void 0 : qs.url
          }
          return ss
        }
        yn(ss) {
          try {
            return ss.rrwebMethod(), !0
          } catch (Ms) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: ss.enqueuedAt || Date.now(),
              attempt: ss.attempt + 1,
              rrwebMethod: ss.rrwebMethod
            }) : qv.warn("could not emit queued rrweb event.", Ms, ss), !1
          }
        }
        Vt(ss, Ms) {
          return this.yn(av((() => bv().addCustomEvent(ss, Ms))))
        }
        bn() {
          var ss;
          return this.ae && !0 === (null === (ss = this._instance.config.session_recording) || void 0 === ss ? void 0 : ss.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(ss) {
          if (!this.bn()) return !1;
          try {
            const Ms = bv();
            return !!Ms && (Ms.addCustomEvent("$json_ld", ss), this.bn())
          } catch (ss) {
            return !1
          }
        }
        kn() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var Ms;
            return null === (Ms = this._n) || void 0 === Ms ? void 0 : Ms.scan(ss)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !Ma) return;
            const ss = new URL(Ma.location.href),
              Ms = this.mn(ss.origin + ss.pathname + ss.search);
            this.xn !== Ms && (this.xn = Ms, this.Vt("$url_changed", {
              href: Ms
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
          return this.yn(av((() => bv().takeFullSnapshot())))
        }
        get In() {
          var ss, Ms, qs;
          if ((null === (ss = this.re) || void 0 === ss ? void 0 : ss.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var Ps;
            const ss = null === (Ps = this._instance.config.session_recording) || void 0 === Ps ? void 0 : Ps.trigger_pending_buffer_interval_millis;
            return ia(ss) && Number.isFinite(ss) && ss >= 1e3 && 36e5 >= ss ? ss : 6e4
          }
          return null !== (Ms = null === (qs = this._instance.config.session_recording) || void 0 === qs ? void 0 : qs.full_snapshot_interval_millis) && void 0 !== Ms ? Ms : 3e5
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
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (ss = this._n) || void 0 === ss || ss.scan(), clearInterval(this.Tn), qv.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var ss;
          this.Y.urlBlocked && (null === (ss = this._n) || void 0 === ss || ss.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), qv.info("recording resumed"))
        }
        $n(ss, Ms) {
          var qs;
          if ("event" === ss && this.Rn(), !this.ue && (null === (qs = this.re) || void 0 === qs ? void 0 : qs.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var Ps, as;
              const qs = "url" === ss ? CY : eY;
              null === (Ps = this._instance.persistence) || void 0 === Ps || Ps.register({
                [qs]: this.sessionId
              }), null === (as = this.re) || void 0 === as || as.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(ss + "_trigger_matched", {
                ["url" === ss ? "matchedUrl" : "matchedEvent"]: Ms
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
          let Ms;
          try {
            Ms = da(ss) ? ss : JSON.parse(ss)
          } catch (ss) {
            return void qv.warn("persisted remote config for session recording is invalid and will be ignored", ss)
          }
          if (!this.isStarted && !this.Ue) {
            var qs;
            const Ps = null !== (qs = Ms.cache_timestamp) && void 0 !== qs ? qs : Date.now();
            if (Date.now() - Ps > 36e5) return void qv.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: Ps,
              persistedConfig: ss
            })
          }
          return Ms
        }
        On(ss, Ms, qs) {
          this._instance.get_property(ss) && (Ms(), qs())
        }
        start(ss) {
          var Ms, qs;
          const Ps = this.ne;
          if (!Ps) return void qv.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const ss = !1 !== this.de && !this.we;
            this.Ke(ss ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = ss, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: as,
            windowId: Ys,
            sessionStartTimestamp: bs
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = as, this.je = Ys, this._sessionStartTimestamp = bs, this.Ln(), null === (Ms = this._instance.persistence) || void 0 === Ms || Ms.unregister("$debug_first_full_snapshot_timestamp"), (null == Ps ? void 0 : Ps.endpoint) && (this.oe = null == Ps ? void 0 : Ps.endpoint), this.re = 2 === (null == Ps ? void 0 : Ps.version) && (null == Ps ? void 0 : Ps.triggerGroups) && Ps.triggerGroups.length > 0 ? new Sg(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new cg(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(Ps), null === (qs = this.Wt) || void 0 === qs || qs.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((ss, Ms) => this.$n(ss, Ms))), this.On(lY, (() => {
            this.overrideSampling()
          }), (() => {
            var ss;
            return null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.unregister(lY)
          })), this.On(AY, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var ss;
            return null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.unregister(AY)
          })), this.On(RY, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var ss;
            return null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.unregister(RY)
          })), this.On(fY, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var ss;
            return null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.unregister(fY)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (La(Ma, "beforeunload", this.Ze), La(Ma, "pagehide", this.en), La(Ma, "offline", this.nn), La(Ma, "online", this.rn), La(Pa, "visibilitychange", this.sn), !this.De && Xa(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && Xa(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((ss, Ms, qs) => {
              var Ps;
              null === (Ps = this.Ne) || void 0 === Ps || Ps.call(this), this.Ne = void 0, this.qe(ss, Ms, qs)
            }))
          })) : Xa(this.Yt.on) || qv.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), Ja(this.Le) && (this.Le = this._instance.on("eventCaptured", (ss => {
            try {
              if ("$pageview" === ss.event) {
                const Ms = (null == ss ? void 0 : ss.properties.$current_url) ? this.mn(ss.properties.$current_url) : "";
                if (!Ms) return;
                this.Vt("$pageview", {
                  href: Ms
                })
              }
            } catch (ss) {
              qv.error("Could not add $pageview to rrweb session", ss)
            }
          }))), "active" === this.status && this.qt(ss || "recording_initialized"))
        }
        Fn() {
          var ss, Ms, qs, Ps, as, Ys;
          null == Ma || Ma.removeEventListener("beforeunload", this.Ze), null == Ma || Ma.removeEventListener("pagehide", this.en), null == Ma || Ma.removeEventListener("offline", this.nn), null == Ma || Ma.removeEventListener("online", this.rn), null == Pa || Pa.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (ss = this.Le) || void 0 === ss || ss.call(this), this.Le = void 0, null === (Ms = this.Wt) || void 0 === Ms || Ms.call(this), this.Wt = void 0, null === (qs = this.De) || void 0 === qs || qs.call(this), this.De = void 0, null === (Ps = this.Fe) || void 0 === Ps || Ps.call(this), this.Fe = void 0, null === (as = this.Ne) || void 0 === as || as.call(this), this.Ne = void 0, null === (Ys = this.re) || void 0 === Ys || Ys.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var ss, Ms;
          null === (ss = this.Bn) || void 0 === ss || ss.stop(), this.ce = [], null === (Ms = this._n) || void 0 === Ms || Ms.stop(), this._n = void 0, this.ae = !1;
          try {
            var qs;
            null === (qs = this.se) || void 0 === qs || qs.call(this)
          } catch (ss) {
            qv.warn("could not stop rrweb", ss)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const ss = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            ss === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), qv.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), qv.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), qv.info("stopped")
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
            var Ms, qs;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (Ms = Yv()) || void 0 === Ms || null === (qs = Ms.resetSnapshotCostState) || void 0 === qs || qs.call(Ms), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(ss ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(ss) {
          let {
            preserveLogDedup: Ms = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !oa(ss), this.Hn = ss, oa(ss)) return void(Ms || (this.Vn = void 0));
          if (this.Ue) return;
          const qs = `${this.sessionId}:${ss}`;
          qs !== this.Vn && (this.Vn = qs, qv.info(`holding buffer: ${ss}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: ss = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, ss && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), qv.info("discarded")
        }
        Qn(ss, Ms, qs, Ps, as) {
          if (-1 === qs) return this.me += 1, void qv.warn("could not stringify event - dropping it to keep the rest of the recording");
          const Ys = {
            $snapshot_bytes: qs,
            $snapshot_data: Ms,
            $session_id: Ps,
            $window_id: as
          };
          "disabled" !== this.status ? (this.Zn(ss, Ps), this.Jn(Ys)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (ss) {
            this.Se || (this.Se = !0, qv.error("could not track full snapshot cost", ss))
          }
        }
        Xn() {
          var ss, Ms;
          const qs = null === (ss = Yv()) || void 0 === ss || null === (Ms = ss.getLastSnapshotCost) || void 0 === Ms ? void 0 : Ms.call(ss);
          qs && qs !== this.Wn && (this.Wn = qs, 500 > qs.durationMs || qv.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(qs.durationMs),
            stylesheetMs: Math.round(qs.stylesheetMs),
            nodeCount: qs.nodeCount,
            cssRuleCount: qs.cssRuleCount,
            nonDeferrableCssRuleCount: qs.nonDeferrableCssRuleCount,
            deferredStylesheetCount: qs.deferredStylesheetCount
          }))
        }
        Zn(ss, Ms) {
          2 !== ss.type ? 3 === ss.type && (oa(this.Te) || this.Te === Ms || this.Re === Ms || (this.Re = Ms, qv.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: Ms
          }), this.jt())) : this.Te = Ms
        }
        Yn(ss) {
          ss.counted && ss.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), ss.counted = !1, this.Ae = this.Ae.filter((Ms => Ms !== ss))
        }
        ti(ss, Ms, qs) {
          ss.processed || ss.generation !== this.Oe || (ss.processed = !0, this.Qn(ss.event, Ms, qs, ss.targetSessionId, ss.targetWindowId))
        }
        ei(ss) {
          try {
            let Ms, qs = ss.event;
            if (ss.compressionEnabled) try {
              ({
                event: qs,
                size: Ms
              } = Uv(ss.event))
            } catch (ss) {
              qv.warn("could not process queued compression event - will use uncompressed event", ss)
            }
            oa(Ms) && (Ms = Hb(ss.event));
            try {
              this.ti(ss, qs, Ms)
            } catch (ss) {
              qv.warn("could not capture queued compression event", ss)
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
              qv.warn("could not drain queued compression event", ss)
            }
          }))
        }
        ni(ss, Ms, qs, Ps) {
          var as = this;
          const bs = {
            event: ss,
            compressionEnabled: Ms,
            targetSessionId: qs,
            targetWindowId: Ps,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(bs), this.$e += 1;
          const gs = (vs = Ys((function*() {
            try {
              if (bs.processed) return;
              let qs, Ps;
              try {
                const as = Ms ? Dv(ss) ? yield function(ss) {
                  return Qv.apply(this, arguments)
                }(ss): Uv(ss): {
                  event: ss,
                  size: Hb(ss)
                };
                qs = as.event, Ps = as.size
              } catch (Ms) {
                qv.warn("could not process queued compression event - will use uncompressed event", Ms), qs = ss, Ps = Hb(ss)
              }
              as.ti(bs, qs, Ps)
            } finally {
              as.Yn(bs)
            }
          })), function() {
            return vs.apply(this, arguments)
          });
          var vs;
          this.jn = this.jn ? this.jn.catch((() => {})).then(gs) : gs()
        }
        onRRwebEmit(ss) {
          var Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs, ds;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !ss || !da(ss)) return;
          if (4 === ss.type) {
            const Ms = this.mn(ss.data.href);
            if (this.xn = Ms, !Ms) return;
            ss.data.href = Ms
          } else this.Sn();
          if (null === (Ms = this.re) || void 0 === Ms || Ms.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((ss, Ms) => this.$n(ss, Ms))), this.Y.urlBlocked && (5 !== (zs = ss).type || "recording paused" !== zs.data.tag)) return;
          2 === ss.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (Xs = this.Bn) || void 0 === Xs || Xs.reset(), null === (ds = this._instance.persistence) || void 0 === ds || ds.register_once({
            $debug_first_full_snapshot_timestamp: ss.timestamp
          }, void 0));
          const os = 2 === ss.type && (null === (qs = this.re) || void 0 === qs ? void 0 : qs.hasPendingTriggers(this.sessionId));
          os && this.ii();
          const Bs = this.Bn ? this.Bn.throttleMutations(ss) : ss;
          if (!Bs) return void(!0 === this.de && this.he++);
          const Os = function(ss) {
              const Ms = ss;
              if (Ms && da(Ms) && 6 === Ms.type && da(Ms.data) && "rrweb/console@1" === Ms.data.plugin) {
                Ms.data.payload.payload.length > 10 && (Ms.data.payload.payload = Ms.data.payload.payload.slice(0, 10), Ms.data.payload.payload.push("...[truncated]"));
                const qs = [];
                for (let ss = 0; Ms.data.payload.payload.length > ss; ss++) qs.push(Ms.data.payload.payload[ss] && Ms.data.payload.payload[ss].length > 2e3 ? Ms.data.payload.payload[ss].slice(0, 2e3) + "...[truncated]" : Ms.data.payload.payload[ss]);
                return Ms.data.payload.payload = qs, ss
              }
              return ss
            }(Bs),
            is = function(ss) {
              return cv(ss) ? ss.data.payload : null
            }(Os),
            Ds = function(ss) {
              return Sv(ss) ? ss.data.payload : null
            }(Os),
            ts = function(ss) {
              return Ev(ss) ? ss.data.payload : null
            }(Os);
          is || Ds ? (null == is ? void 0 : is.lastActivityTimestamp) && (Os.timestamp = is.lastActivityTimestamp) : (null == ts ? void 0 : ts.sessionId) || this.ri(Os);
          const Gs = null !== (Ps = null !== (as = null !== (Ys = null == is ? void 0 : is.currentSessionId) && void 0 !== Ys ? Ys : null == Ds ? void 0 : Ds.nextSessionId) && void 0 !== as ? as : null == ts ? void 0 : ts.sessionId) && void 0 !== Ps ? Ps : this.Xt,
            Zs = null !== (bs = null !== (gs = null !== (vs = null == is ? void 0 : is.currentWindowId) && void 0 !== vs ? vs : null == Ds ? void 0 : Ds.nextWindowId) && void 0 !== gs ? gs : null == ts ? void 0 : ts.windowId) && void 0 !== bs ? bs : this.je;
          if (!0 === this.de && ! function(ss) {
              return Ev(ss) || cv(ss) || Sv(ss)
            }(Os)) return void(function(ss) {
            return 2 === ss.type || 4 === ss.type || 3 === ss.type && 9 !== ss.data.source
          }(Os) && this.he++);
          2 === Os.type && (this.he = 0), ts && (Os.timestamp = ts.lastActivityTimestamp + ts.threshold);
          const Us = this.ae;
          this.ae = !0, os ? this.kn(!0) : Us || this.kn();
          const Qs = null === (Fs = this._instance.config.session_recording.compress_events) || void 0 === Fs || Fs;
          if (5 === Os.type && "$json_ld" === Os.data.tag) {
            let Ms;
            try {
              Ms = Ma ? this.mn(Ma.location.href) : void 0
            } catch (ss) {}
            Os.data.href = Ms
          }
          if (this.$e > 0 || Qs && Dv(Os)) return void this.ni(Os, Qs, Gs, Zs);
          const {
            event: Ws,
            size: Es
          } = Qs ? Uv(Os) : {
            event: Os,
            size: Hb(Os)
          };
          this.Qn(Os, Ws, Es, Gs, Zs)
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
          }) : Yb
        }
        log(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var qs;
          null === (qs = this._instance.sessionRecording) || void 0 === qs || qs.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: Ms,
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
            const Ms = null == Ma || null === (ss = Ma.location) || void 0 === ss ? void 0 : ss.href;
            if (!Ms) return;
            const qs = this.mn(Ms);
            if (!qs) return;
            return new URL(qs).hostname || void 0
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((ss => 5 === (null == ss ? void 0 : ss.type) && !cv(ss) && !Sv(ss)))
        }
        li() {
          var ss, Ms;
          return null !== (ss = null === (Ms = this.re) || void 0 === Ms ? void 0 : Ms.getPendingTriggerConditions(this.sessionId)) && void 0 !== ss ? ss : []
        }
        ui(ss) {
          if ("buffering" !== ss) return oa(this.ci) || this._instance.register_for_session({
            [jY]: []
          }), void(this.ci = void 0);
          const Ms = this.li();
          if (0 === Ms.length) return oa(this.ci) || this._instance.register_for_session({
            [jY]: []
          }), void(this.ci = void 0);
          const qs = Ms.join(", "),
            Ps = `${this.sessionId}:${qs}`;
          Ps !== this.ci && (this.ci = Ps, this._instance.register_for_session({
            [jY]: Ms
          }), qv.info(`buffering: ${qs}`))
        }
        di() {
          var ss;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.hi) && Bg.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, Bg.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const ss = Bg.Dt(this.an);
          Bg.Pt(this.an), da(ss) && za(ss.data) && 0 !== ss.data.length && za(ss.sizes) && ss.sizes.length === ss.data.length && ia(ss.size) && ss.sessionId === this.Xt && ss.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = ss))
        }
        Ye() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var Ms;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (ss && this.fi(), this.Rt);
          const qs = this.Rt;
          null === (Ms = this.re) || void 0 === Ms || Ms.ensureSamplingDecision(this.sessionId);
          const as = this.Ge(),
            Ys = this.status;
          if (this.ui(Ys), "buffering" === Ys || "paused" === Ys || "disabled" === Ys || as) return !ss || "active" !== Ys && "sampled" !== Ys || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== qs) return this.Rt;
          if (qs.data.length > 0) {
            var bs;
            const ss = this.oi();
            nb(qs).forEach((Ms => {
              try {
                var qs;
                null === (qs = this.Be) || void 0 === qs || qs.trackSize(Ms.sessionId, Ms.size), this.mi(Ps(Ps(Ps(Ps({
                  $snapshot_bytes: Ms.size,
                  $snapshot_data: Ms.data,
                  $session_id: Ms.sessionId,
                  $window_id: Ms.windowId,
                  $lib: Og.LIB_NAME,
                  $lib_version: Og.LIB_VERSION,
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
                qv.warn("could not capture snapshot chunk - skipping it", ss)
              }
            })), oa(this.pi) || (Bg.Pt(this.an), this.pi = void 0), null === (bs = this.re) || void 0 === bs || bs.onFlushComplete()
          }
          return this.tn()
        }
        Jn(ss) {
          var Ms;
          const qs = 2 + ((null === (Ms = this.Rt) || void 0 === Ms ? void 0 : Ms.data.length) || 0),
            Ps = ss.$session_id,
            as = this.Rt.sessionId !== Ps;
          if (as || !0 !== this.de && !this.ge && this.Rt.size + ss.$snapshot_bytes + qs > 943718.4) {
            const Ms = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== Ms) return;
            as && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = Ps, this.Rt.windowId = ss.$window_id
          }
          this.ge && (this.be || this.Rt.size + ss.$snapshot_bytes + qs > 943718.4) ? this.be = !0 : (this.Rt.size += ss.$snapshot_bytes, this.Rt.data.push(ss.$snapshot_data), this.Rt.sizes.push(ss.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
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
          var ss, Ms;
          const qs = null === (ss = this.Rt) || void 0 === ss ? void 0 : ss.data[(null === (Ms = this.Rt) || void 0 === Ms ? void 0 : Ms.data.length) - 1];
          return qs ? qs.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let ss = -1;
          for (let Ms = this.Rt.data.length - 1; Ms >= 0; Ms--)
            if (4 === this.Rt.data[Ms].type) {
              ss = Ms;
              break
            } return 0 > ss ? this.tn() : (this.Rt.data = this.Rt.data.slice(ss), this.Rt.sizes = this.Rt.sizes.slice(ss), this.Rt.size = this.Rt.sizes.reduce(((ss, Ms) => ss + Ms), 0), this.Rt)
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
        qt(ss, Ms) {
          this._instance.register_for_session({
            [ab]: ss
          }), qv.info(ss.replace("_", " "), Ms), "session_id_changed" !== ss && this.Vt("$recording_started", Ps({
            reason: ss
          }, Ms))
        }
        gi(ss) {
          var Ms;
          return 3 === ss.type && -1 !== Pv.indexOf(null === (Ms = ss.data) || void 0 === Ms ? void 0 : Ms.source)
        }
        ri(ss) {
          const Ms = this.gi(ss);
          Ms || !0 === this.de || ss.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: ss.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: qs,
            sessionId: Ps
          } = this.Yt.checkAndGetSessionAndWindowId(!Ms, ss.timestamp);
          let as = !1;
          if (Ms && (this.le = ss.timestamp, this.de)) {
            const Ms = "unknown" === this.de;
            this.de = !1, Ms || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: ss.type
            }), as = !0)
          }
          const Ys = this.Xt !== Ps,
            bs = this.je !== qs;
          if (this.je = qs, this.Xt = Ps, Ys || bs) {
            const ss = Ys && !1 !== this.de;
            ss && (this.de = "unknown"), this.He(ss)
          } else if (Ms && this.Rn(), as) {
            var gs;
            const ss = ["sampled", "active"].includes(this.status) || (null === (gs = this.re) || void 0 === gs ? void 0 : gs.hasPendingTriggers(this.sessionId));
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
            [qb]: this.yi,
            [Pb]: this._e
          }
        }
        get yi() {
          var ss, Ms, qs;
          return !!this.se && (null === (ss = null === (Ms = bv()) || void 0 === Ms || null === (qs = Ms.isRecording) || void 0 === qs ? void 0 : qs.call(Ms)) || void 0 === ss || ss)
        }
        Dn() {
          var ss;
          if (this.se) return;
          this._e = !0;
          const Ms = {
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
            qs = this._instance.config.session_recording;
          for (const [zs, Xs] of Object.entries(qs || {}))
            if (zs in Ms)
              if ("maskInputOptions" === zs) Ms.maskInputOptions = Ps({
                password: !0
              }, Xs);
              else if ("sampling" === zs) {
            const ss = null != Xs ? Xs : {},
              qs = {};
            oa(ss.mousemove) || (qs.mousemove = ss.mousemove), oa(ss.mouseInteraction) || (qs.mouseInteraction = ss.mouseInteraction), Ms.sampling = qs
          } else Ms[zs] = Xs;
          var as, Ys, bs, gs;
          !0 === (null == qs ? void 0 : qs.captureJsonLd) && !0 !== Ms.slimDOMOptions && "all" !== Ms.slimDOMOptions && (Ms.slimDOMOptions = Ps(Ps({}, Ms.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (Ms.recordCanvas = !0, Ms.sampling = Ps(Ps({}, Ms.sampling), {}, {
            canvas: this.dn.fps
          }), Ms.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, Ms.canvasResolutionScale = this.cn, Ms.canvasMasking = {
            configured: () => {
              var ss;
              return Xa(null === (ss = this._instance.config.session_recording) || void 0 === ss || null === (ss = ss.canvasCapture) || void 0 === ss ? void 0 : ss.maskRegionsFn)
            },
            regionsFn: ss => {
              var Ms;
              const qs = null === (Ms = this._instance.config.session_recording) || void 0 === Ms || null === (Ms = Ms.canvasCapture) || void 0 === Ms ? void 0 : Ms.maskRegionsFn;
              if (Xa(qs)) try {
                var Ps;
                return null !== (Ps = qs(ss)) && void 0 !== Ps ? Ps : null
              } catch (ss) {
                return this.Ie || (this.Ie = !0, qv.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", ss)), null
              }
            }
          }), this.ln && (Ms.maskAllInputs = null === (as = this.ln.maskAllInputs) || void 0 === as || as, Ms.maskTextSelector = null !== (Ys = this.ln.maskTextSelector) && void 0 !== Ys ? Ys : void 0, Ms.blockSelector = null !== (bs = this.ln.blockSelector) && void 0 !== bs ? bs : void 0, Ms.maskAllElementAttributes = null !== (gs = this.ln.maskAllElementAttributes) && void 0 !== gs && gs), Ms.maskAllElementAttributes && Ms.maskAttributeFn && (Ms.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, qv.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const vs = bv();
          if (!vs) return void qv.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (ss = this.Bn) && void 0 !== ss ? ss : new dg(vs, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (ss, Ms) => {
              const qs = `Too many mutations on node '${ss}'. Rate limiting. This could be due to SVG animations or something similar`;
              qv.info(qs, {
                node: Ms
              }), this.log("[SessionRecording] " + qs, "warn")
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
          const Fs = this.vn();
          if (this.se = vs(Ps(Ps({
              emit: ss => {
                this.onRRwebEmit(ss)
              },
              plugins: Fs,
              errorHandler: (ss, Ms) => "rrweb" === Ms && (this.Me || (this.Me = !0, qv.error("rrweb internal error - recording will continue but may be incomplete", ss)), !0)
            }, Ms), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void qv.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == qs ? void 0 : qs.captureJsonLd) && Pa && (null == Ma ? void 0 : Ma.MutationObserver) && !this._n && (this._n = function(ss, Ms, qs) {
            const Ps = new WeakMap,
              as = qs.getCaptureState || (() => !0);
            let Ys = Hg;
            const bs = function(ss, Ms) {
                const qs = Ms.attributeFilter;
                return Ms.maskAllElementAttributes || Ms.maskAttributeFn || (null == qs ? void 0 : qs.length) && !qs.includes("id") ? Ig : qs => {
                  const Ps = ss.getElementById(qs);
                  return !!Ps && "SCRIPT" !== Ps.nodeName && (!Ms.isRecordedElement || Ms.isRecordedElement(Ps)) && !mg(Ps, Ms.blockClass, Ms.blockSelector)
                }
              }(ss, qs),
              gs = Ms => {
                try {
                  const gs = as();
                  if (!Ys || !1 === gs || !Ms.isConnected || Ms.ownerDocument !== ss || function(ss, Ms) {
                      return mg(ss, Ms.blockClass, Ms.blockSelector) || mg(ss, Ms.maskTextClass, Ms.maskTextSelector)
                    }(Ms, qs)) return;
                  const vs = function(ss) {
                    let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ig,
                      qs = arguments.length > 2 ? arguments[2] : void 0;
                    if (!ss || ss.length > Hg) return null;
                    try {
                      const Ps = JSON.parse(ss),
                        as = {
                          maskUrl: qs,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        Ys = za(Ps) ? Ps.map((ss => wg(ss, Ms, as))) : wg(Ps, Ms, as);
                      if (as.exceeded || Oa(Ys) || za(Ys) && (!Ys.length || Ys.some(Oa))) return null;
                      const bs = JSON.stringify(Ys);
                      return bs.length > 2e4 ? null : [Ys, bs]
                    } catch (ss) {
                      return null
                    }
                  }(Ms.text, bs, qs.maskUrl);
                  if (!vs) return void Ps.delete(Ms);
                  const [Fs, zs] = vs;
                  if (Oa(gs)) return void Ps.set(Ms, zs);
                  if (Ps.get(Ms) !== zs) {
                    if (zs.length > Ys) return void(Ys = 0);
                    qs.emit(Fs) && (Ps.set(Ms, zs), Ys -= zs.length)
                  }
                } catch (ss) {
                  return
                }
              };
            try {
              const qs = new Ms((ss => {
                try {
                  if (!Ys || !1 === as()) return;
                  const Ms = ss => {
                    for (const Ms of sv(ss)) gs(Ms)
                  };
                  for (const qs of ss)
                    if ("childList" === qs.type) rg(qs.target) && gs(qs.target), qs.addedNodes.forEach(Ms);
                    else if ("characterData" === qs.type) {
                    const ss = qs.target.parentNode;
                    ss && rg(ss) && gs(ss)
                  } else "attributes" === qs.type && rg(qs.target) && gs(qs.target)
                } catch (ss) {
                  return
                }
              }));
              return qs.observe(ss, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let Ms = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  Ys && !1 !== as() && sv(ss.documentElement).forEach((ss => {
                    Ms && Ps.delete(ss), gs(ss)
                  }))
                },
                stop: () => qs.disconnect()
              }
            } catch (ss) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(Pa, Ma.MutationObserver, {
            maskUrl: ss => this.mn(ss),
            attributeFilter: Ms.attributeFilter,
            blockClass: Ms.blockClass,
            blockSelector: Ms.blockSelector,
            isRecordedElement: ss => vs.mirror.getId(ss) > 0,
            maskAllElementAttributes: Ms.maskAllElementAttributes,
            maskAttributeFn: Ms.maskAttributeFn,
            maskTextClass: Ms.maskTextClass,
            maskTextSelector: Ms.maskTextSelector,
            getCaptureState: () => {
              var ss;
              return !0 !== (null === (ss = this._instance.config.session_recording) || void 0 === ss ? void 0 : ss.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: ss => this.wn(ss)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = Da(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: Ms,
            activePlugins: Fs.map((ss => null == ss ? void 0 : ss.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(ss, Ms) {
          return this.Vt(ss, Ms)
        }
      };
      ba.__PosthogExtensions__ = ba.__PosthogExtensions__ || {}, ba.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: ss => ({
          name: "rrweb/console@1",
          observer: sa,
          options: ss
        }),
        getRecordNetworkPlugin: ss => ({
          name: "rrweb/network@1",
          observer: TY,
          options: ss
        })
      }, ba.__PosthogExtensions__.rrweb = {
        record: TP,
        version: "v2",
        wasMaxDepthReached: () => Pq,
        resetMaxDepthState() {
          Pq = !1, qq = !1
        },
        getLastSnapshotCost: () => fs,
        getMutationCost: () => Ps({}, hs),
        getDeferredStylesheetStats: () => Ps({}, Ns),
        getDiscardedDurationSamples: () => ns,
        getObserverInitFailures: () => rq.size ? Array.from(rq) : void 0,
        resetSnapshotCostState() {
          Ls = 0, Ts = 0, ls = 0, Ks = 0, ns = 0, As = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, fs = null, Rs = null, ys = [], Cs = 0, es = 0, hs = {
            slowestBatchMs: 0
          }, Ns = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, ba.__PosthogExtensions__.initSessionRecording = (ss, Ms) => new pv(ss, Ms)
    }()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);