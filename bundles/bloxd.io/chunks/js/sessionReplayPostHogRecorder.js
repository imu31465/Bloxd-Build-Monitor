export const id = 69;
export const ids = [69];
export const modules = {
  43134: () => {
    ! function() {
      function ss(Cs) {
        return (ss = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
          return typeof ss
        } : function(ss) {
          return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
        })(Cs)
      }

      function Cs(Cs, ts, ks) {
        return (ts = function(Cs) {
          var ts = function(Cs) {
            if ("object" != ss(Cs) || !Cs) return Cs;
            var ts = Cs[Symbol.toPrimitive];
            if (void 0 !== ts) {
              var ks = ts.call(Cs, "string");
              if ("object" != ss(ks)) return ks;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(Cs)
          }(Cs);
          return "symbol" == ss(ts) ? ts : ts + ""
        }(ts)) in Cs ? Object.defineProperty(Cs, ts, {
          value: ks,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : Cs[ts] = ks, Cs
      }

      function ts(ss, Cs) {
        var ts = Object.keys(ss);
        if (Object.getOwnPropertySymbols) {
          var ks = Object.getOwnPropertySymbols(ss);
          Cs && (ks = ks.filter((function(Cs) {
            return Object.getOwnPropertyDescriptor(ss, Cs).enumerable
          }))), ts.push.apply(ts, ks)
        }
        return ts
      }

      function ks(ss) {
        for (var ks = 1; arguments.length > ks; ks++) {
          var os = null != arguments[ks] ? arguments[ks] : {};
          ks % 2 ? ts(Object(os), !0).forEach((function(ts) {
            Cs(ss, ts, os[ts])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(os)) : ts(Object(os)).forEach((function(Cs) {
            Object.defineProperty(ss, Cs, Object.getOwnPropertyDescriptor(os, Cs))
          }))
        }
        return ss
      }

      function os(ss, Cs, ts, ks, os, Es, Ps) {
        try {
          var Os = ss[Es](Ps),
            zs = Os.value
        } catch (ss) {
          return void ts(ss)
        }
        Os.done ? Cs(zs) : Promise.resolve(zs).then(ks, os)
      }

      function Es(ss) {
        return function() {
          var Cs = this,
            ts = arguments;
          return new Promise((function(ks, Es) {
            var Ps = ss.apply(Cs, ts);

            function Os(ss) {
              os(Ps, ks, Es, Os, zs, "next", ss)
            }

            function zs(ss) {
              os(Ps, ks, Es, Os, zs, "throw", ss)
            }
            Os(void 0)
          }))
        }
      }
      const Ps = ["type"];
      var Os = function(ss) {
          return ss[ss.DomContentLoaded = 0] = "DomContentLoaded", ss[ss.Load = 1] = "Load", ss[ss.FullSnapshot = 2] = "FullSnapshot", ss[ss.IncrementalSnapshot = 3] = "IncrementalSnapshot", ss[ss.Meta = 4] = "Meta", ss[ss.Custom = 5] = "Custom", ss[ss.Plugin = 6] = "Plugin", ss
        }({}),
        zs = function(ss) {
          return ss[ss.Mutation = 0] = "Mutation", ss[ss.MouseMove = 1] = "MouseMove", ss[ss.MouseInteraction = 2] = "MouseInteraction", ss[ss.Scroll = 3] = "Scroll", ss[ss.ViewportResize = 4] = "ViewportResize", ss[ss.Input = 5] = "Input", ss[ss.TouchMove = 6] = "TouchMove", ss[ss.MediaInteraction = 7] = "MediaInteraction", ss[ss.StyleSheetRule = 8] = "StyleSheetRule", ss[ss.CanvasMutation = 9] = "CanvasMutation", ss[ss.Font = 10] = "Font", ss[ss.Log = 11] = "Log", ss[ss.Drag = 12] = "Drag", ss[ss.StyleDeclaration = 13] = "StyleDeclaration", ss[ss.Selection = 14] = "Selection", ss[ss.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ss[ss.CustomElement = 16] = "CustomElement", ss
        }({}),
        hs = function(ss) {
          return ss[ss.MouseUp = 0] = "MouseUp", ss[ss.MouseDown = 1] = "MouseDown", ss[ss.Click = 2] = "Click", ss[ss.ContextMenu = 3] = "ContextMenu", ss[ss.DblClick = 4] = "DblClick", ss[ss.Focus = 5] = "Focus", ss[ss.Blur = 6] = "Blur", ss[ss.TouchStart = 7] = "TouchStart", ss[ss.TouchMove_Departed = 8] = "TouchMove_Departed", ss[ss.TouchEnd = 9] = "TouchEnd", ss[ss.TouchCancel = 10] = "TouchCancel", ss
        }({}),
        ps = function(ss) {
          return ss[ss.Mouse = 0] = "Mouse", ss[ss.Pen = 1] = "Pen", ss[ss.Touch = 2] = "Touch", ss
        }({}),
        xs = function(ss) {
          return ss[ss["2D"] = 0] = "2D", ss[ss.WebGL = 1] = "WebGL", ss[ss.WebGL2 = 2] = "WebGL2", ss
        }({}),
        Ds = function(ss) {
          return ss[ss.Play = 0] = "Play", ss[ss.Pause = 1] = "Pause", ss[ss.Seeked = 2] = "Seeked", ss[ss.VolumeChange = 3] = "VolumeChange", ss[ss.RateChange = 4] = "RateChange", ss
        }({}),
        qs = function(ss) {
          return ss[ss.Document = 0] = "Document", ss[ss.DocumentType = 1] = "DocumentType", ss[ss.Element = 2] = "Element", ss[ss.Text = 3] = "Text", ss[ss.CDATA = 4] = "CDATA", ss[ss.Comment = 5] = "Comment", ss
        }({});

      function fs(ss, Cs) {
        return -1 !== ss.indexOf(Cs)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Hs = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Hs.source}`, "i"), new RegExp(Hs.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Ts = {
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
        ws = {};

      function Xs(ss) {
        if (ws[ss]) return ws[ss];
        const Cs = function(ss) {
            var Cs, ts;
            const ks = null === (Cs = globalThis) || void 0 === Cs || null === (Cs = Cs.Zone) || void 0 === Cs || null === (ts = Cs.__symbol__) || void 0 === ts ? void 0 : ts.call(Cs, ss);
            return ks && globalThis[ks] ? globalThis[ks] : void 0
          }(ss) || globalThis[ss],
          ts = Cs.prototype,
          ks = ss in Ts ? Ts[ss] : void 0,
          os = Boolean(ks && ks.every((ss => {
            var Cs;
            return Boolean(null === (Cs = Object.getOwnPropertyDescriptor(ts, ss)) || void 0 === Cs || null === (Cs = Cs.get) || void 0 === Cs ? void 0 : Cs.toString().includes("[native code]"))
          }))),
          Es = ss in Ms ? Ms[ss] : void 0,
          Ps = Boolean(Es && Es.every((ss => {
            var Cs;
            return "function" == typeof ts[ss] && (null === (Cs = ts[ss]) || void 0 === Cs ? void 0 : Cs.toString().includes("[native code]"))
          })));
        if (os && Ps) return ws[ss] = Cs.prototype, Cs.prototype;
        const Os = document.createElement("iframe");
        Os.style.display = "none";
        let zs = !1;
        try {
          document.body.appendChild(Os);
          const ks = Os.contentWindow;
          if (!ks) return Cs.prototype;
          const os = ks[ss].prototype;
          return os ? (fs(hs = navigator.userAgent, "AppleWebKit") && !fs(hs, "Chrome") && (Os.classList.add("rr-block", "ph-no-capture"), Os.setAttribute("__rrwebUntaintedPrototype", ss), zs = !0), ws[ss] = os) : ts
        } catch (ss) {
          return ts
        } finally {
          !zs && Os.parentNode && document.body.removeChild(Os)
        }
        var hs
      }
      var As = Object.create(null);

      function Ss(ss, Cs, ts) {
        var ks;
        const os = As[ss],
          Es = os[ts];
        if (Es) return Es.call(Cs);
        const Ps = Xs(ss),
          Os = null === (ks = Object.getOwnPropertyDescriptor(Ps, ts)) || void 0 === ks ? void 0 : ks.get;
        return Os ? (os[ts] = Os, Os.call(Cs)) : Cs[ts]
      }
      As.Node = Object.create(null), As.ShadowRoot = Object.create(null), As.MutationObserver = Object.create(null), As.Element = Object.create(null);
      var us, ns = {};

      function vs(ss, Cs, ts) {
        const ks = `${ss}.${String(ts)}`;
        if (ns[ks]) return ns[ks].bind(Cs);
        const os = Xs(ss)[ts];
        return "function" != typeof os ? Cs[ts] : (ns[ks] = os, os.bind(Cs))
      }

      function ls() {
        return Xs("MutationObserver").constructor
      }

      function Vs(ss, Cs, ts) {
        try {
          if (!(Cs in ss)) return () => {};
          const ks = ss[Cs],
            os = {
              next: ks
            },
            Es = ts((function() {
              for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
              return os.next.apply(this, Cs)
            }));
          return "function" == typeof Es && (Es.prototype = Es.prototype || {}, Object.defineProperties(Es, {
            __rrweb_original__: {
              enumerable: !1,
              value: ks
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: os
            }
          })), ss[Cs] = Es, () => {
            if (ss[Cs] === Es) return void(ss[Cs] = os.next);
            const ts = ss => {
              var Cs;
              return "function" == typeof ss ? null !== (Cs = ss.__rrweb_layer__) && void 0 !== Cs ? Cs : ss.__posthog_layer__ : void 0
            };
            let ks = ss[Cs],
              Ps = ts(ks);
            for (; Ps;) {
              if (Ps.next === Es) return void(Ps.next = os.next);
              ks = Ps.next, Ps = ts(ks)
            }
          }
        } catch (ss) {
          return () => {}
        }
      }
      var Gs = {
        childNodes: ss => Ss("Node", ss, "childNodes"),
        parentNode: ss => Ss("Node", ss, "parentNode"),
        parentElement: ss => Ss("Node", ss, "parentElement"),
        textContent: ss => Ss("Node", ss, "textContent"),
        isConnected(ss) {
          if (void 0 === us) {
            var Cs;
            const ss = null === (Cs = Object.getOwnPropertyDescriptor(Xs("Node"), "isConnected")) || void 0 === Cs ? void 0 : Cs.get;
            us = (null == ss ? void 0 : ss.toString().includes("[native code]")) ? ss : null
          }
          return null == us ? void 0 : us.call(ss)
        },
        contains: (ss, Cs) => vs("Node", ss, "contains")(Cs),
        getRootNode: ss => vs("Node", ss, "getRootNode")(),
        host: ss => ss && "host" in ss ? Ss("ShadowRoot", ss, "host") : null,
        styleSheets: ss => ss.styleSheets,
        shadowRoot: ss => ss && "shadowRoot" in ss ? Ss("Element", ss, "shadowRoot") : null,
        querySelector: (ss, Cs) => vs("Element", ss, "querySelector")(Cs),
        querySelectorAll: (ss, Cs) => vs("Element", ss, "querySelectorAll")(Cs),
        mutationObserver: ls,
        patch: Vs
      };

      function as() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (ss) {}
        return Date.now()
      }
      var Fs = 0,
        Bs = 0;

      function bs() {
        Fs += 1
      }

      function cs() {
        return Fs
      }

      function Ks(ss, Cs) {
        return (Cs !== Fs || ss > 6e4) && (Bs += 1, !0)
      }
      var Rs = 0,
        Ls = 0,
        gs = 0,
        Us = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        ys = null,
        Ws = null,
        is = [],
        rs = 0,
        Zs = 0,
        Qs = {
          slowestBatchMs: 0
        },
        Is = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function Ys(ss) {
        var Cs;
        (Rs += 1) > 1 || (Us = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, is = [], rs = 0, Ws = (Cs = ss) && Cs > 0 ? Cs : null, Ls = as(), gs = Fs)
      }

      function ds() {
        return 0 === Rs ? ys || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (Rs -= 1) > 0 ? Us : (Us.durationMs = as() - Ls, Us.deferredStylesheetCount = rs, Is.deferredCount += rs, Ws = null, Ks(Us.durationMs, gs) ? Us : ys = Us)
      }

      function es(ss, Cs, ts) {
        let ks = ss.length;
        if (ts >= 32) return ks;
        for (let os = 0; ss.length > os; os++) {
          const Es = ss[os];
          try {
            const ss = Es.cssRules;
            if (ss && ss.length) ks += es(ss, Cs, ts + 1);
            else if (Cs && Es.styleSheet) {
              const ss = Es.styleSheet;
              if (!Cs.has(ss)) {
                Cs.add(ss);
                const os = ss.rules || ss.cssRules;
                os && (ks += es(os, Cs, ts + 1))
              }
            }
          } catch (ss) {}
        }
        return ks
      }

      function Ns(ss) {
        if (0 === Rs) return;
        const Cs = es(ss, null, 0);
        Us.cssRuleCount += Cs, Zs > 0 && (Us.nonDeferrableCssRuleCount += Cs)
      }

      function ms(ss) {
        Zs += 1;
        try {
          return ss()
        } finally {
          Zs -= 1
        }
      }

      function sC(ss) {
        Rs > 0 && (Us.stylesheetMs += ss)
      }

      function CC(ss) {
        if (0 === Rs || null === Ws) return !1;
        const Cs = Us.cssRuleCount - Us.nonDeferrableCssRuleCount;
        return Cs >= Ws || Cs + function(ss) {
          try {
            const Cs = ss && (ss.rules || ss.cssRules);
            if (!Cs) return 0;
            const ts = new WeakSet;
            return ts.add(ss), es(Cs, ts, 0)
          } catch (ss) {
            return 0
          }
        }(ss) > Ws
      }

      function tC() {
        const ss = is;
        return is = [], ss
      }

      function kC() {
        Is.failedCount += 1
      }

      function oC(ss) {
        ss > 0 && (Is.abandonedCount += ss)
      }

      function EC(ss) {
        return EC = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
          return typeof ss
        } : function(ss) {
          return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
        }, EC(ss)
      }

      function PC(ss, Cs, ts) {
        return (Cs = function(ss) {
          var Cs = function(ss) {
            if ("object" != EC(ss) || !ss) return ss;
            var Cs = ss[Symbol.toPrimitive];
            if (void 0 !== Cs) {
              var ts = Cs.call(ss, "string");
              if ("object" != EC(ts)) return ts;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ss)
          }(ss);
          return "symbol" == EC(Cs) ? Cs : Cs + ""
        }(Cs)) in ss ? Object.defineProperty(ss, Cs, {
          value: ts,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ss[Cs] = ts, ss
      }

      function OC(ss) {
        return ss.nodeType === ss.ELEMENT_NODE
      }

      function zC(ss) {
        const Cs = ss && "host" in ss && "mode" in ss && Gs.host(ss) || null;
        return Boolean(Cs && "shadowRoot" in Cs && Gs.shadowRoot(Cs) === ss)
      }

      function hC(ss) {
        return "[object ShadowRoot]" === {}.toString.call(ss)
      }

      function pC(ss) {
        return ss.includes(" background-clip: text;") && !ss.includes(" -webkit-background-clip: text;") && (ss = ss.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), ss
      }

      function xC(ss) {
        const {
          cssText: Cs
        } = ss;
        if (3 > Cs.split('"').length) return Cs;
        const ts = ["@import", `url(${JSON.stringify(ss.href)})`];
        return "" === ss.layerName ? ts.push("layer") : ss.layerName && ts.push(`layer(${ss.layerName})`), ss.supportsText && ts.push(`supports(${ss.supportsText})`), ss.media.length && ts.push(ss.media.mediaText), ts.join(" ") + ";"
      }
      var DC = 0;

      function qC(ss) {
        const Cs = 0 === DC,
          ts = Cs ? as() : 0;
        DC += 1;
        try {
          const Cs = ss.rules || ss.cssRules;
          if (!Cs) return null;
          Ns(Cs);
          let ts = ss.href;
          return !ts && ss.ownerNode && (ts = ss.ownerNode.baseURI), pC(Array.from(Cs, (ss => fC(ss, ts))).join(""))
        } catch (ss) {
          return null
        } finally {
          DC -= 1, Cs && sC(as() - ts)
        }
      }

      function fC(ss, Cs) {
        if (TC(ss)) {
          let Cs;
          try {
            Cs = qC(ss.styleSheet) || xC(ss)
          } catch (ts) {
            Cs = ss.cssText
          }
          try {
            var ts;
            if (Cs && (null === (ts = ss.styleSheet) || void 0 === ts ? void 0 : ts.href)) return bC(Cs, ss.styleSheet.href)
          } catch (ss) {}
          return Cs
        } {
          let ts = ss.cssText;
          return MC(ss) && ss.selectorText.includes(":") && (ts = HC(ts)), Cs ? bC(ts, Cs) : ts
        }
      }

      function HC(ss) {
        return ss.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function TC(ss) {
        return "styleSheet" in ss
      }

      function MC(ss) {
        return "selectorText" in ss
      }
      var wC = /^-?[A-Za-z_][\w-]*$/,
        XC = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var AC = class {
        constructor() {
          PC(this, "idNodeMap", new Map), PC(this, "nodeMetaMap", new WeakMap)
        }
        getId(ss) {
          var Cs, ts;
          return ss && null !== (Cs = null === (ts = this.getMeta(ss)) || void 0 === ts ? void 0 : ts.id) && void 0 !== Cs ? Cs : -1
        }
        RPs(ss) {
          return this.idNodeMap.get(ss) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(ss) {
          return this.nodeMetaMap.get(ss) || null
        }
        removeNodeFromMap(ss) {
          const Cs = this.getId(ss);
          if (this.idNodeMap.delete(Cs), ss.childNodes && ss.childNodes.forEach((ss => this.removeNodeFromMap(ss))), OC(ss)) {
            const Cs = Gs.shadowRoot(ss);
            Cs && this.removeNodeFromMap(Cs), "IFRAME" === ss.nodeName && ss.contentDocument && this.removeNodeFromMap(ss.contentDocument)
          }
        }
        has(ss) {
          return this.idNodeMap.has(ss)
        }
        hasNode(ss) {
          return this.nodeMetaMap.has(ss)
        }
        add(ss, Cs) {
          this.idNodeMap.set(Cs.id, ss), this.nodeMetaMap.set(ss, Cs)
        }
        replace(ss, Cs) {
          const ts = this.RPs(ss);
          if (ts) {
            const ss = this.nodeMetaMap.get(ts);
            ss && this.nodeMetaMap.set(Cs, ss)
          }
          this.idNodeMap.set(ss, Cs)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function SC(ss) {
        let {
          element: Cs,
          maskInputOptions: ts,
          tagName: ks,
          type: os,
          value: Es,
          maskInputFn: Ps
        } = ss, Os = Es || "";
        const zs = os && uC(os);
        return (ts[ks.toLowerCase()] || zs && ts[zs]) && (Os = Ps ? Ps(Os, Cs) : "*".repeat(Os.length)), Os
      }

      function uC(ss) {
        return ss.toLowerCase()
      }
      var nC = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function vC(ss) {
        let {
          element: Cs,
          name: ts,
          value: ks,
          maskAllElementAttributes: os,
          maskAttributeFn: Es,
          isGenerated: Ps = !1
        } = ss;
        return ks ? os ? Ps && nC.has(uC(ts)) ? ks : "*".repeat(ks.length) : Es ? Es(ts, ks, Cs) : ks : ks
      }
      var lC = "__rrweb_original__";

      function VC(ss) {
        try {
          const Cs = ss.type;
          return ss.hasAttribute("data-rr-is-password") ? "password" : Cs ? uC(Cs) : null
        } catch (ss) {
          return null
        }
      }
      var GC = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        aC = /^(?:[a-z+]+:)?\/\//i,
        FC = /^www\..*/i,
        BC = /^(data:)([^,]*),(.*)/i;

      function bC(ss, Cs) {
        return (ss || "").replace(GC, ((ss, ts, ks, os, Es, Ps) => {
          const Os = ks || Es || Ps,
            zs = ts || os || "";
          if (!Os) return ss;
          if (aC.test(Os) || FC.test(Os)) return `url(${zs}${Os}${zs})`;
          if (BC.test(Os)) return `url(${zs}${Os}${zs})`;
          if ("/" === Os[0]) return `url(${zs}${function(ss){let Cs="";return Cs=ss.indexOf("//")>-1?ss.split("/").slice(0,3).join("/"):ss.split("/")[0],Cs=Cs.split("?")[0],Cs}(Cs)+Os}${zs})`;
          const hs = Cs.split("/"),
            ps = Os.split("/");
          hs.pop();
          for (const Cs of ps) "." !== Cs && (".." === Cs ? hs.pop() : hs.push(Cs));
          return `url(${zs}${hs.join("/")}${zs})`
        }))
      }
      var cC, KC, RC = new Map,
        LC = 1,
        gC = new RegExp("[^a-z0-9-_:]");

      function UC() {
        return LC++
      }
      var yC = !1,
        WC = /^[^ \t\n\r\u000c]+/,
        iC = /^[, \t\n\r\u000c]+/,
        rC = new WeakMap;

      function ZC(ss, Cs) {
        return Cs && "" !== Cs.trim() ? QC(ss, Cs) : Cs
      }

      function QC(ss, Cs) {
        let ts = rC.get(ss);
        if (ts || (ts = ss.createElement("a"), rC.set(ss, ts)), Cs) {
          if (Cs.startsWith("blob:") || Cs.startsWith("data:")) return Cs
        } else Cs = "";
        return ts.setAttribute("href", Cs), ts.href
      }

      function JC(ss, Cs) {
        return (null == Cs ? void 0 : Cs.maxBase64ImageLength) ? function(ss, Cs) {
          return Cs && ss.length > Cs ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : ss
        }(ss, Cs.maxBase64ImageLength) : ss
      }

      function IC(ss, Cs, ts, ks, os, Es) {
        if (!ks) return ks;
        if ("src" === ts || "href" === ts && ("use" !== Cs || "#" !== ks[0])) {
          if ("link" === Cs && os) {
            var Ps;
            const ss = null === (Ps = os.sheet) || void 0 === Ps ? void 0 : Ps.href;
            if (ss) return ss
          }
          const ts = ZC(ss, ks);
          if (ts.startsWith("data:")) {
            if ("img" === Cs && os) {
              let ss = ts;
              return ((null == Es ? void 0 : Es.type) || void 0 !== (null == Es ? void 0 : Es.quality)) && (ss = function(ss, Cs, ts, ks) {
                if (1e5 > Cs.length) return Cs;
                if (!ss.complete || 0 === ss.naturalWidth) return Cs;
                if (ss.naturalWidth > 4096 || ss.naturalHeight > 4096) return Cs;
                const os = RC.get(Cs);
                if (os && os.type === ts && os.quality === ks) return os.result;
                try {
                  const os = document.createElement("canvas");
                  os.width = ss.naturalWidth, os.height = ss.naturalHeight;
                  const Es = os.getContext("2d");
                  if (!Es) return Cs;
                  Es.drawImage(ss, 0, 0);
                  const Ps = os.toDataURL(ts || "image/webp", null != ks ? ks : .4),
                    Os = Cs.length > Ps.length ? Ps : Cs;
                  if (RC.size >= 10) {
                    const ss = RC.keys().next().value;
                    void 0 !== ss && RC.delete(ss)
                  }
                  return RC.set(Cs, {
                    type: ts,
                    quality: ks,
                    result: Os
                  }), Os
                } catch (ss) {
                  return Cs
                }
              }(os, ts, Es.type, Es.quality)), JC(ss, Es)
            }
            if ("image" === Cs) return JC(ts, Es)
          }
          return ts
        }
        if ("xlink:href" === ts && "#" !== ks[0]) {
          const ts = ZC(ss, ks);
          return "image" === Cs && ts.startsWith("data:") ? JC(ts, Es) : ts
        }
        return "background" !== ts || "table" !== Cs && "td" !== Cs && "th" !== Cs ? "srcset" === ts ? function(ss, Cs) {
          if ("" === Cs.trim()) return Cs;
          let ts = 0;

          function ks(ss) {
            let ks;
            const os = ss.exec(Cs.substring(ts));
            return os ? (ks = os[0], ts += ks.length, ks) : ""
          }
          const os = [];
          for (; ks(iC), Cs.length > ts;) {
            let Es = ks(WC);
            if ("," === Es.slice(-1)) Es = ZC(ss, Es.substring(0, Es.length - 1)), os.push(Es);
            else {
              let ks = "";
              Es = ZC(ss, Es);
              let Ps = !1;
              for (;;) {
                const ss = Cs.charAt(ts);
                if ("" === ss) {
                  os.push((Es + ks).trim());
                  break
                }
                if (Ps) ")" === ss && (Ps = !1);
                else {
                  if ("," === ss) {
                    ts += 1, os.push((Es + ks).trim());
                    break
                  }
                  "(" === ss && (Ps = !0)
                }
                ks += ss, ts += 1
              }
            }
          }
          return os.join(", ")
        }(ss, ks) : "style" === ts ? bC(ks, QC(ss)) : "object" === Cs && "data" === ts ? ZC(ss, ks) : ks : ZC(ss, ks)
      }

      function YC(ss, Cs, ts) {
        return ("video" === ss || "audio" === ss) && "autoplay" === uC(Cs)
      }

      function dC(ss) {
        return "string" == typeof ss && uC(ss).split(/\s+/).includes("stylesheet")
      }

      function eC(ss, Cs, ts) {
        if (!ss) return !1;
        if (ss.nodeType !== ss.ELEMENT_NODE) return !!ts && eC(Gs.parentNode(ss), Cs, ts);
        for (let ks = ss.classList.length; ks--;)
          if (Cs.test(ss.classList[ks])) return !0;
        return !!ts && eC(Gs.parentNode(ss), Cs, ts)
      }

      function NC(ss, Cs, ts, ks) {
        let os;
        if (OC(ss)) {
          if (os = ss, !Gs.childNodes(os).length) return !1
        } else {
          if (null === Gs.parentElement(ss)) return !1;
          os = Gs.parentElement(ss)
        }
        try {
          if ("string" == typeof Cs) {
            if (ks) {
              if (os.closest(`.${Cs}`)) return !0
            } else if (os.classList.contains(Cs)) return !0
          } else if (eC(os, Cs, ks)) return !0;
          if (ts)
            if (ks) {
              if (os.closest(ts)) return !0
            } else if (os.matches(ts)) return !0
        } catch (ss) {}
        return !1
      }

      function mC(ss, Cs, ts) {
        const ks = ss.removeEventListener;
        "function" == typeof ks && ks.call(ss, Cs, ts)
      }
      var jC = new Map;

      function st(ss, Cs) {
        return Array.from(ss.styleSheets).find((ss => ss.href === Cs))
      }

      function Ct(ss) {
        return null == ss ? "" : ss.toLowerCase()
      }
      var tt = !1,
        kt = !1;

      function ot(ss, Cs) {
        const {
          doc: ts,
          mirror: ks,
          blockClass: os,
          blockSelector: Es,
          maskTextClass: Ps,
          maskTextSelector: Os,
          skipChild: zs = !1,
          inlineStylesheet: hs = !0,
          maskInputOptions: ps = {},
          maskTextFn: xs,
          maskInputFn: Ds,
          maskAllElementAttributes: fs = !1,
          maskAttributeFn: Hs,
          slimDOMOptions: Ts,
          dataURLOptions: Ms = {},
          inlineImages: ws = !1,
          recordCanvas: Xs = !1,
          canvasMaskingConfigured: As,
          onSerialize: Ss,
          onIframeLoad: us,
          iframeLoadTimeout: ns = 5e3,
          onIframeListenerRegistered: vs,
          onStylesheetLoad: ls,
          stylesheetLoadTimeout: Vs = 5e3,
          keepIframeSrcFn: as = () => !1,
          newlyAddedElement: Fs = !1,
          depth: Bs = 0,
          maxDepth: bs = 50
        } = Cs;
        let {
          needsMask: cs
        } = Cs, {
          preserveWhiteSpace: Ks = !0
        } = Cs;
        if (Bs >= bs) return kt = !0, tt || (tt = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${bs}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        cs || (cs = NC(ss, Ps, Os, void 0 === cs)), Rs > 0 && (Us.nodeCount += 1);
        const Ls = function(ss, Cs) {
          const {
            doc: ts,
            mirror: ks,
            blockClass: os,
            blockSelector: Es,
            needsMask: Ps,
            inlineStylesheet: Os,
            maskInputOptions: zs = {},
            maskTextFn: hs,
            maskInputFn: ps,
            maskAllElementAttributes: xs = !1,
            maskAttributeFn: Ds,
            dataURLOptions: fs = {},
            inlineImages: Hs,
            recordCanvas: Ts,
            canvasMaskingConfigured: Ms,
            keepIframeSrcFn: ws,
            newlyAddedElement: Xs = !1
          } = Cs, As = function(ss, Cs) {
            if (!Cs.hasNode(ss)) return;
            const ts = Cs.getId(ss);
            return 1 === ts ? void 0 : ts
          }(ts, ks);
          switch (ss.nodeType) {
            case ss.DOCUMENT_NODE:
              return "CSS1Compat" !== ss.compatMode ? {
                type: qs.Document,
                childNodes: [],
                compatMode: ss.compatMode
              } : {
                type: qs.Document,
                childNodes: []
              };
            case ss.DOCUMENT_TYPE_NODE:
              return {
                type: qs.DocumentType, name: ss.name, publicId: ss.publicId, systemId: ss.systemId, rootId: As
              };
            case ss.ELEMENT_NODE:
              return function(ss, Cs) {
                const {
                  doc: ts,
                  blockClass: ks,
                  blockSelector: os,
                  inlineStylesheet: Es,
                  maskInputOptions: Ps = {},
                  maskInputFn: Os,
                  maskAllElementAttributes: zs = !1,
                  maskAttributeFn: hs,
                  dataURLOptions: ps = {},
                  inlineImages: xs,
                  recordCanvas: Ds,
                  canvasMaskingConfigured: fs,
                  keepIframeSrcFn: Hs,
                  newlyAddedElement: Ts = !1,
                  rootId: Ms
                } = Cs, ws = function(ss, Cs, ts) {
                  try {
                    if ("string" == typeof Cs) {
                      if (ss.classList.contains(Cs)) return !0
                    } else
                      for (let ts = ss.classList.length; ts--;)
                        if (Cs.test(ss.classList[ts])) return !0;
                    if (ts) return ss.matches(ts)
                  } catch (ss) {}
                  return !1
                }(ss, ks, os), Xs = function(ss) {
                  if (ss instanceof HTMLFormElement) return "form";
                  const Cs = uC(ss.tagName);
                  return gC.test(Cs) ? "div" : Cs
                }(ss), As = new Set;
                let Ss = {};
                const us = ss.attributes.length;
                for (let qs = 0; us > qs; qs++) {
                  const Cs = ss.attributes[qs];
                  YC(Xs, Cs.name) || (Ss[Cs.name] = IC(ts, Xs, uC(Cs.name), Cs.value, ss, ps))
                }
                if ("link" === Xs && Es && !ws && dC(Ss.rel)) {
                  let Cs = ss.sheet;
                  if (!Cs) {
                    const ks = function(ss) {
                      return ss.href
                    }(ss);
                    ks && (Cs = st(ts, ks), !Cs && ks.includes(".css")) && (Cs = st(ts, window.location.origin + "/" + ks.replace(window.location.href, "")))
                  }
                  let ks = null;
                  Cs && (CC(Cs) ? Rs > 0 && (is.push(ss), rs += 1) : ks = qC(Cs)), ks && (delete Ss.rel, delete Ss.href, Ss._cssText = ks)
                }
                var ns;
                if ("style" === Xs && ss.sheet && !(ss.innerText || Gs.textContent(ss) || "").trim().length) {
                  const Cs = ms((() => qC(ss.sheet)));
                  Cs && (Ss._cssText = Cs)
                }
                if ("input" === Xs || "textarea" === Xs || "select" === Xs) {
                  const Cs = ss.value,
                    ts = ss.checked;
                  "radio" !== Ss.type && "checkbox" !== Ss.type && "submit" !== Ss.type && "button" !== Ss.type && Cs ? Ss.value = SC({
                    element: ss,
                    type: VC(ss),
                    tagName: Xs,
                    value: Cs,
                    maskInputOptions: Ps,
                    maskInputFn: Os
                  }) : ts && (Ss.checked = ts)
                }
                if ("option" === Xs && (ss.selected && !Ps.select ? Ss.selected = !0 : delete Ss.selected), "dialog" === Xs && ss.open) {
                  try {
                    Ss.rr_open_mode = ss.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (ss) {
                    Ss.rr_open_mode = "modal", Ss.ph_rr_could_not_detect_modal = !0
                  }
                  As.add("rr_open_mode")
                }
                if ("canvas" === Xs && Ds && !(null == fs ? void 0 : fs())) try {
                  if ("2d" === ss.__context)(function(ss) {
                    const Cs = ss.getContext("2d");
                    if (!Cs) return !0;
                    for (let ts = 0; ss.width > ts; ts += 50)
                      for (let ks = 0; ss.height > ks; ks += 50) {
                        const os = Cs.getImageData,
                          Es = lC in os ? os[lC] : os;
                        let Ps;
                        try {
                          Ps = Es.call(Cs, ts, ks, Math.min(50, ss.width - ts), Math.min(50, ss.height - ks))
                        } catch (ss) {
                          return !1
                        }
                        if (new Uint32Array(Ps.data.buffer).some((ss => 0 !== ss))) return !1
                      }
                    return !0
                  })(ss) || (Ss.rr_dataURL = ss.toDataURL(ps.type, ps.quality));
                  else if (!("__context" in ss)) {
                    const Cs = ss.toDataURL(ps.type, ps.quality),
                      ks = ts.createElement("canvas");
                    ks.width = ss.width, ks.height = ss.height, Cs !== ks.toDataURL(ps.type, ps.quality) && (Ss.rr_dataURL = Cs)
                  }
                } catch (ss) {
                  "SecurityError" === (null == (ns = ss) ? void 0 : ns.name) ? yC || (yC = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", ns)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", ns)
                }
                let vs, ls = !1;
                if ("img" === Xs && xs) {
                  cC || (cC = ts.createElement("canvas"), KC = cC.getContext("2d"));
                  const Cs = ss,
                    ks = Cs.currentSrc || Cs.getAttribute("src") || "<unknown-src>",
                    os = Cs.crossOrigin,
                    Es = (Cs, ts) => ls ? vC({
                      element: ss,
                      name: Cs,
                      value: ts,
                      maskAllElementAttributes: zs,
                      maskAttributeFn: hs
                    }) : ts,
                    Ps = () => {
                      mC(Cs, "load", Ps);
                      try {
                        cC.width = Cs.naturalWidth, cC.height = Cs.naturalHeight, KC.drawImage(Cs, 0, 0);
                        const ss = cC.toDataURL(ps.type, ps.quality);
                        Ss.rr_dataURL = Es("rr_dataURL", ss)
                      } catch (ss) {
                        if ("anonymous" !== Cs.crossOrigin) return Cs.crossOrigin = "anonymous", void(Cs.complete && 0 !== Cs.naturalWidth ? Ps() : Cs.addEventListener("load", Ps));
                        console.warn(`Cannot inline img src=${ks}! Error: ${ss}`)
                      }
                      "anonymous" === Cs.crossOrigin && (os ? Ss.crossOrigin = Es("crossOrigin", os) : Cs.removeAttribute("crossorigin"))
                    };
                  Cs.complete && 0 !== Cs.naturalWidth ? Ps() : Cs.addEventListener("load", Ps)
                }
                if ("audio" === Xs || "video" === Xs) {
                  const Cs = Ss;
                  Cs.rr_mediaState = ss.paused ? "paused" : "played", As.add("rr_mediaState"), Cs.rr_mediaCurrentTime = ss.currentTime, Cs.rr_mediaPlaybackRate = ss.playbackRate, Cs.rr_mediaMuted = ss.muted, Cs.rr_mediaLoop = ss.loop, Cs.rr_mediaVolume = ss.volume
                }
                if (Ts || (ss.scrollLeft && (Ss.rr_scrollLeft = ss.scrollLeft), ss.scrollTop && (Ss.rr_scrollTop = ss.scrollTop)), ws) {
                  var Vs, as, Fs;
                  const {
                    width: Cs,
                    height: ks,
                    left: os,
                    top: Es
                  } = ss.getBoundingClientRect(), Ps = null === (Vs = ts.defaultView) || void 0 === Vs ? void 0 : Vs.getComputedStyle(ss);
                  Ss = {
                    class: Ss.class,
                    rr_width: `${Cs}px`,
                    rr_height: `${ks}px`,
                    rr_left: `${Math.floor(os+((null===(as=ts.defaultView)||void 0===as?void 0:as.scrollX)||0))}px`,
                    rr_top: `${Math.floor(Es+((null===(Fs=ts.defaultView)||void 0===Fs?void 0:Fs.scrollY)||0))}px`
                  }, As.add("rr_width"), As.add("rr_height"), As.add("rr_left"), As.add("rr_top"), Ps && (Ss.rr_position = Ps.position || "static", As.add("rr_position"), Ps.transform && "none" !== Ps.transform && (Ss.rr_transform = Ps.transform, As.add("rr_transform")), Ps.display && Ps.display.startsWith("inline") && (Ss.rr_display = Ps.display, As.add("rr_display")))
                }
                if ("iframe" !== Xs || Hs(Ss.src) || (ss.contentDocument || (Ss.rr_src = Ss.src), delete Ss.src), zs || hs)
                  for (const [qs, Gs] of Object.entries(Ss)) "string" != typeof Gs && null !== Gs || (Ss[qs] = vC({
                    element: ss,
                    name: qs,
                    value: Gs,
                    maskAllElementAttributes: zs,
                    maskAttributeFn: hs,
                    isGenerated: As.has(qs)
                  }));
                ls = !0;
                try {
                  customElements.get(Xs) && (vs = !0)
                } catch (ss) {}
                return {
                  type: qs.Element,
                  tagName: Xs,
                  attributes: Ss,
                  childNodes: [],
                  isSVG: (Bs = ss, Boolean("svg" === Bs.tagName || Bs.ownerSVGElement) || void 0),
                  needBlock: ws,
                  rootId: Ms,
                  isCustom: vs
                };
                var Bs
              }(ss, {
                doc: ts,
                blockClass: os,
                blockSelector: Es,
                inlineStylesheet: Os,
                maskInputOptions: zs,
                maskInputFn: ps,
                maskAllElementAttributes: xs,
                maskAttributeFn: Ds,
                dataURLOptions: fs,
                inlineImages: Hs,
                recordCanvas: Ts,
                canvasMaskingConfigured: Ms,
                keepIframeSrcFn: ws,
                newlyAddedElement: Xs,
                rootId: As
              });
            case ss.TEXT_NODE:
              return function(ss, Cs) {
                const {
                  needsMask: ts,
                  maskTextFn: ks,
                  rootId: os
                } = Cs, Es = Gs.parentNode(ss), Ps = Es && Es.tagName;
                let Os = Gs.textContent(ss);
                const zs = "STYLE" === Ps || void 0,
                  hs = "SCRIPT" === Ps || void 0;
                if (zs && Os) {
                  try {
                    var ps;
                    if (ss.nextSibling || ss.previousSibling);
                    else if (CC(Es.sheet));
                    else if (null === (ps = Es.sheet) || void 0 === ps ? void 0 : ps.cssRules) {
                      const ss = qC(Es.sheet);
                      ss && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(ss) && (Os = ss)
                    }
                  } catch (Cs) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${Cs}`, ss)
                  }
                  Os = bC(Os, QC(Cs.doc))
                }
                return hs && (Os = "SCRIPT_PLACEHOLDER"), !zs && !hs && Os && ts && (Os = ks ? ks(Os, Gs.parentElement(ss)) : Os.replace(/[\S]/g, "*")), {
                  type: qs.Text,
                  textContent: Os || "",
                  isStyle: zs,
                  rootId: os
                }
              }(ss, {
                doc: ts,
                needsMask: Ps,
                maskTextFn: hs,
                rootId: As
              });
            case ss.CDATA_SECTION_NODE:
              return {
                type: qs.CDATA, textContent: "", rootId: As
              };
            case ss.COMMENT_NODE:
              return {
                type: qs.Comment, textContent: Gs.textContent(ss) || "", rootId: As
              };
            default:
              return !1
          }
        }(ss, {
          doc: ts,
          mirror: ks,
          blockClass: os,
          blockSelector: Es,
          needsMask: cs,
          inlineStylesheet: hs,
          maskInputOptions: ps,
          maskTextFn: xs,
          maskInputFn: Ds,
          maskAllElementAttributes: fs,
          maskAttributeFn: Hs,
          dataURLOptions: Ms,
          inlineImages: ws,
          recordCanvas: Xs,
          canvasMaskingConfigured: As,
          keepIframeSrcFn: as,
          newlyAddedElement: Fs
        });
        if (!Ls) return console.warn(ss, "not serialized"), null;
        let gs;
        gs = ks.hasNode(ss) ? ks.getId(ss) : function(ss, Cs) {
          if (Cs.comment && ss.type === qs.Comment) return !0;
          if (ss.type === qs.Element) {
            if (Cs.script && ("script" === ss.tagName || "link" === ss.tagName && ("preload" === ss.attributes.rel && "script" === ss.attributes.as || "modulepreload" === ss.attributes.rel) || "link" === ss.tagName && "prefetch" === ss.attributes.rel && "string" == typeof ss.attributes.href && "js" === function(ss) {
                var Cs;
                let ts;
                try {
                  ts = new URL(ss, window.location.href)
                } catch (ss) {
                  return null
                }
                const ks = ts.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (Cs = null == ks ? void 0 : ks[1]) && void 0 !== Cs ? Cs : null
              }(ss.attributes.href))) return !0;
            if (Cs.headFavicon && ("link" === ss.tagName && "shortcut icon" === ss.attributes.rel || "meta" === ss.tagName && (Ct(ss.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === Ct(ss.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(Ct(ss.attributes.rel))))) return !0;
            if ("meta" === ss.tagName) {
              if (Cs.headMetaDescKeywords && Ct(ss.attributes.name).match(/^description|keywords$/)) return !0;
              if (Cs.headMetaSocial && (Ct(ss.attributes.property).match(/^(og|twitter|fb):/) || Ct(ss.attributes.name).match(/^(og|twitter):/) || "pinterest" === Ct(ss.attributes.name))) return !0;
              if (Cs.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(Ct(ss.attributes.name))) return !0;
              if (Cs.headMetaHttpEquiv && void 0 !== ss.attributes["http-equiv"]) return !0;
              if (Cs.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(Ct(ss.attributes.name)) || Ct(ss.attributes.property).match(/^article:/) || Ct(ss.attributes.property).match(/^product:/))) return !0;
              if (Cs.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(Ct(ss.attributes.name))) return !0
            }
          }
          return !1
        }(Ls, Ts) || !Ks && Ls.type === qs.Text && !Ls.isStyle && !Ls.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : UC();
        const ys = Object.assign(Ls, {
          id: gs
        });
        if (ks.add(ss, ys), -2 === gs) return null;
        Ss && Ss(ss);
        let Ws = !zs;
        if (ys.type === qs.Element) {
          Ws = Ws && !ys.needBlock, delete ys.needBlock;
          const Cs = Gs.shadowRoot(ss);
          Cs && hC(Cs) && (ys.isShadowHost = !0)
        }
        if ((ys.type === qs.Document || ys.type === qs.Element) && Ws) {
          Ts.headWhitespace && ys.type === qs.Element && "head" === ys.tagName && (Ks = !1);
          const Cs = {
            doc: ts,
            mirror: ks,
            blockClass: os,
            blockSelector: Es,
            needsMask: cs,
            maskTextClass: Ps,
            maskTextSelector: Os,
            skipChild: zs,
            inlineStylesheet: hs,
            maskInputOptions: ps,
            maskTextFn: xs,
            maskInputFn: Ds,
            maskAllElementAttributes: fs,
            maskAttributeFn: Hs,
            slimDOMOptions: Ts,
            dataURLOptions: Ms,
            inlineImages: ws,
            recordCanvas: Xs,
            canvasMaskingConfigured: As,
            preserveWhiteSpace: Ks,
            onSerialize: Ss,
            onIframeLoad: us,
            iframeLoadTimeout: ns,
            onIframeListenerRegistered: vs,
            onStylesheetLoad: ls,
            stylesheetLoadTimeout: Vs,
            keepIframeSrcFn: as,
            depth: Bs + 1,
            maxDepth: bs
          };
          if (ys.type === qs.Element && "textarea" === ys.tagName && void 0 !== ys.attributes.value);
          else
            for (const ts of Array.from(Gs.childNodes(ss))) {
              const ss = ot(ts, Cs);
              ss && ys.childNodes.push(ss)
            }
          let Fs = null;
          if (OC(ss) && (Fs = Gs.shadowRoot(ss)))
            for (const ss of Array.from(Gs.childNodes(Fs))) {
              const ts = ot(ss, Cs);
              ts && (hC(Fs) && (ts.isShadow = !0), ys.childNodes.push(ts))
            }
        }
        const Zs = Gs.parentNode(ss);
        if (Zs && zC(Zs) && hC(Zs) && (ys.isShadow = !0), ys.type === qs.Element && "iframe" === ys.tagName) {
          const Cs = function(ss, Cs, ts) {
            const ks = () => {},
              os = ss.contentWindow;
            if (!os) return ks;
            let Es;
            try {
              Es = os.document.readyState
            } catch (ss) {
              return ks
            }
            const Ps = () => Cs();
            if ("complete" !== Es) {
              let ks = !1,
                os = null;
              const Es = () => {
                  ks || (ks = !0, null !== os && (clearTimeout(os), os = null), mC(ss, "load", Os), ss.addEventListener("load", Ps), Cs())
                },
                Os = () => Es();
              return os = setTimeout(Es, ts), ss.addEventListener("load", Os), () => {
                null !== os && (clearTimeout(os), os = null), ks ? mC(ss, "load", Ps) : (ks = !0, mC(ss, "load", Os))
              }
            }
            const Os = "about:blank";
            let zs;
            try {
              zs = os.location.href
            } catch (ss) {
              return ks
            }
            if (zs !== Os || ss.src === Os || "" === ss.src) {
              const ts = setTimeout(Cs, 0);
              return ss.addEventListener("load", Ps), () => {
                clearTimeout(ts), mC(ss, "load", Ps)
              }
            }
            return ss.addEventListener("load", Ps), () => {
              mC(ss, "load", Ps)
            }
          }(ss, (() => {
            const Cs = ss.contentDocument;
            if (Cs && us) {
              const ts = ot(Cs, {
                doc: Cs,
                mirror: ks,
                blockClass: os,
                blockSelector: Es,
                needsMask: cs,
                maskTextClass: Ps,
                maskTextSelector: Os,
                skipChild: !1,
                inlineStylesheet: hs,
                maskInputOptions: ps,
                maskTextFn: xs,
                maskInputFn: Ds,
                maskAllElementAttributes: fs,
                maskAttributeFn: Hs,
                slimDOMOptions: Ts,
                dataURLOptions: Ms,
                inlineImages: ws,
                recordCanvas: Xs,
                canvasMaskingConfigured: As,
                preserveWhiteSpace: Ks,
                onSerialize: Ss,
                onIframeLoad: us,
                iframeLoadTimeout: ns,
                onIframeListenerRegistered: vs,
                onStylesheetLoad: ls,
                stylesheetLoadTimeout: Vs,
                keepIframeSrcFn: as,
                depth: Bs + 1,
                maxDepth: bs
              });
              ts && us(ss, ts)
            }
          }), ns);
          null == vs || vs(ss, Cs)
        }
        return ys.type === qs.Element && "link" === ys.tagName && dC(ys.attributes.rel) && function(Cs, zs, qs) {
          if (jC.has(Cs)) return;
          let vs;
          try {
            vs = Cs.sheet
          } catch (ss) {
            return
          }
          if (vs) return;
          const Gs = new AbortController;
          let Fs = !1;
          const Rs = () => {
              if (!Fs) {
                Fs = !0;
                try {
                  (() => {
                    if (ls) {
                      const Cs = ot(ss, {
                        doc: ts,
                        mirror: ks,
                        blockClass: os,
                        blockSelector: Es,
                        needsMask: cs,
                        maskTextClass: Ps,
                        maskTextSelector: Os,
                        skipChild: !1,
                        inlineStylesheet: hs,
                        maskInputOptions: ps,
                        maskTextFn: xs,
                        maskInputFn: Ds,
                        maskAllElementAttributes: fs,
                        maskAttributeFn: Hs,
                        slimDOMOptions: Ts,
                        dataURLOptions: Ms,
                        inlineImages: ws,
                        recordCanvas: Xs,
                        canvasMaskingConfigured: As,
                        preserveWhiteSpace: Ks,
                        onSerialize: Ss,
                        onIframeLoad: us,
                        iframeLoadTimeout: ns,
                        onStylesheetLoad: ls,
                        stylesheetLoadTimeout: Vs,
                        keepIframeSrcFn: as,
                        depth: Bs,
                        maxDepth: bs
                      });
                      Cs && ls(ss, Cs)
                    }
                  })()
                } finally {
                  jC.delete(Cs), Gs.abort()
                }
              }
            },
            Ls = setTimeout(Rs, qs);
          Gs.signal.addEventListener("abort", (() => clearTimeout(Ls)), {
            once: !0
          }), Cs.addEventListener("load", Rs, {
            signal: Gs.signal,
            once: !0
          }), jC.set(Cs, Gs)
        }(ss, 0, Vs), ys
      }

      function Et(ss) {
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
      var Pt = class ss {
        constructor() {
          PC(this, "parentElement", null), PC(this, "parentNode", null), PC(this, "ownerDocument", void 0), PC(this, "firstChild", null), PC(this, "lastChild", null), PC(this, "previousSibling", null), PC(this, "nextSibling", null), PC(this, "ELEMENT_NODE", 1), PC(this, "TEXT_NODE", 3), PC(this, "nodeType", void 0), PC(this, "nodeName", void 0), PC(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const ss = [];
          let Cs = this.firstChild;
          for (; Cs;) ss.push(Cs), Cs = Cs.nextSibling;
          return ss
        }
        contains(Cs) {
          if (!(Cs instanceof ss)) return !1;
          if (Cs.ownerDocument !== this.ownerDocument) return !1;
          if (Cs === this) return !0;
          for (; Cs.parentNode;) {
            if (Cs.parentNode === this) return !0;
            Cs = Cs.parentNode
          }
          return !1
        }
        appendChild(ss) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(ss, Cs) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(ss) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function Ot(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const ks = {
          capture: !0,
          passive: !0
        };
        return ts.addEventListener(ss, Cs, ks), () => zt(ts, ss, Cs, ks)
      }

      function zt(ss, Cs, ts, ks) {
        ht((() => {
          const os = ss.removeEventListener;
          "function" == typeof os && (void 0 !== ks ? os.call(ss, Cs, ts, ks) : os.call(ss, Cs, ts))
        }))
      }

      function ht(ss) {
        try {
          ss()
        } catch (ss) {
          if (!(ss instanceof DOMException && "SecurityError" === ss.name)) throw ss
        }
      }

      function pt(ss) {
        ss.forEach((ss => {
          if ("function" == typeof ss) try {
            ss()
          } catch (ss) {}
        }))
      }
      var xt = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        Dt = {
          map: {},
          getId: () => (console.warn(xt), -1),
          RPs: () => (console.warn(xt), null),
          removeNodeFromMap() {
            console.warn(xt)
          },
          has: () => (console.warn(xt), !1),
          reset() {
            console.warn(xt)
          }
        };

      function qt(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          ks = null,
          os = 0;
        return function() {
          for (var Es = arguments.length, Ps = new Array(Es), Os = 0; Os < Es; Os++) Ps[Os] = arguments[Os];
          const zs = Date.now();
          os || !1 !== ts.leading || (os = zs);
          const hs = Cs - (zs - os),
            ps = this;
          0 >= hs || hs > Cs ? (ks && (clearTimeout(ks), ks = null), os = zs, ss.apply(ps, Ps)) : ks || !1 === ts.trailing || (ks = setTimeout((() => {
            os = !1 === ts.leading ? 0 : Date.now(), ks = null, ss.apply(ps, Ps)
          }), hs))
        }
      }

      function ft(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const Es = os.Object.getOwnPropertyDescriptor(ss, Cs),
          Ps = () => ft(ss, Cs, Es || {}, !0);
        if (ks) return os.Object.defineProperty(ss, Cs, ts), Ps;
        const Os = function(ss) {
          let Cs = "function" == typeof ss.setTimeout ? ss.setTimeout : void 0;
          try {
            var ts, ks;
            const os = null === (ts = ss.Zone) || void 0 === ts || null === (ks = ts.__symbol__) || void 0 === ks ? void 0 : ks.call(ts, "setTimeout"),
              Es = os ? ss[os] : void 0;
            "function" == typeof Es && (Cs = Es)
          } catch (ss) {}
          if (!Cs) return () => {};
          const os = Cs;
          return Cs => {
            try {
              os.call(ss, Cs, 0)
            } catch (ss) {}
          }
        }(os);
        return os.Object.defineProperty(ss, Cs, {
          set(ss) {
            if (Os((() => {
                try {
                  ts.set.call(this, ss)
                } catch (ss) {}
              })), Es && Es.set) {
              if (Es.get) try {
                Es.get.call(this)
              } catch (ss) {
                return
              }
              Es.set.call(this, ss)
            }
          }
        }), Ps
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (Dt = new Proxy(Dt, {
        get: (ss, Cs, ts) => ("map" === Cs && console.warn(xt), Reflect.get(ss, Cs, ts))
      }));
      var Ht = Date.now;

      function Tt(ss) {
        var Cs, ts, ks, os;
        const Es = ss.document;
        return {
          left: Es.scrollingElement ? Es.scrollingElement.scrollLeft : void 0 !== ss.pageXOffset ? ss.pageXOffset : Es.documentElement.scrollLeft || (null == Es ? void 0 : Es.body) && (null === (Cs = Gs.parentElement(Es.body)) || void 0 === Cs ? void 0 : Cs.scrollLeft) || (null == Es || null === (ts = Es.body) || void 0 === ts ? void 0 : ts.scrollLeft) || 0,
          top: Es.scrollingElement ? Es.scrollingElement.scrollTop : void 0 !== ss.pageYOffset ? ss.pageYOffset : (null == Es ? void 0 : Es.documentElement.scrollTop) || (null == Es ? void 0 : Es.body) && (null === (ks = Gs.parentElement(Es.body)) || void 0 === ks ? void 0 : ks.scrollTop) || (null == Es || null === (os = Es.body) || void 0 === os ? void 0 : os.scrollTop) || 0
        }
      }

      function Mt() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function wt() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function Xt(ss) {
        return ss ? ss.nodeType === ss.ELEMENT_NODE ? ss : Gs.parentElement(ss) : null
      }

      function At(ss, Cs, ts, ks) {
        if (!ss) return !1;
        const os = Xt(ss);
        if (!os) return !1;
        try {
          if ("string" == typeof Cs) {
            if (os.classList.contains(Cs)) return !0;
            if (ks && null !== os.closest("." + Cs)) return !0
          } else if (eC(os, Cs, ks)) return !0
        } catch (ss) {}
        if (ts) {
          if (os.matches(ts)) return !0;
          if (ks && null !== os.closest(ts)) return !0
        }
        return !1
      }

      function St(ss, Cs, ts) {
        return !("TITLE" !== ss.tagName || !ts.headTitleMutations) || -2 === Cs.getId(ss)
      }

      function ut(ss, Cs) {
        if (zC(ss)) return !1;
        const ts = Cs.getId(ss);
        if (!Cs.has(ts)) return !0;
        const ks = Gs.parentNode(ss);
        return (!ks || ks.nodeType !== ss.DOCUMENT_NODE) && (!ks || ut(ks, Cs))
      }

      function nt(ss) {
        return Boolean(ss.changedTouches)
      }

      function vt(ss, Cs) {
        return Boolean("IFRAME" === ss.nodeName && Cs.getMeta(ss))
      }

      function lt(ss, Cs) {
        return Boolean("LINK" === ss.nodeName && ss.nodeType === ss.ELEMENT_NODE && ss.getAttribute && "stylesheet" === ss.getAttribute("rel") && Cs.getMeta(ss))
      }

      function Vt(ss) {
        return !!ss && (ss instanceof Pt && "shadowRoot" in ss ? Boolean(ss.shadowRoot) : Boolean(Gs.shadowRoot(ss)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (Ht = () => (new Date).getTime());
      var Gt = class {
        constructor() {
          PC(this, "id", 1), PC(this, "styleIDMap", new WeakMap), PC(this, "idStyleMap", new Map)
        }
        getId(ss) {
          var Cs;
          return null !== (Cs = this.styleIDMap.get(ss)) && void 0 !== Cs ? Cs : -1
        }
        has(ss) {
          return this.styleIDMap.has(ss)
        }
        add(ss, Cs) {
          if (this.has(ss)) return this.getId(ss);
          let ts;
          return ts = void 0 === Cs ? this.id++ : Cs, this.styleIDMap.set(ss, ts), this.idStyleMap.set(ts, ss), ts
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

      function Ft(ss) {
        var Cs;
        let ts = null;
        return "getRootNode" in ss && (null === (Cs = Gs.getRootNode(ss)) || void 0 === Cs ? void 0 : Cs.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Gs.host(Gs.getRootNode(ss)) && (ts = Gs.host(Gs.getRootNode(ss))), ts
      }

      function Bt(ss) {
        const Cs = ss.ownerDocument;
        if (!Cs) return !1;
        if (Gs.contains(Cs, ss)) return !0;
        const ts = Gs.isConnected(ss);
        return "boolean" == typeof ts ? ts : function(ss) {
          const Cs = ss.ownerDocument;
          if (!Cs) return !1;
          const ts = function(ss) {
            let Cs, ts = ss;
            for (; Cs = Ft(ts);) ts = Cs;
            return ts
          }(ss);
          return Gs.contains(Cs, ts)
        }(ss)
      }

      function bt(ss) {
        return "__ln" in ss
      }
      var ct, Kt = class {
          constructor() {
            PC(this, "length", 0), PC(this, "head", null), PC(this, "tail", null)
          }
          get(ss) {
            if (ss >= this.length) throw new Error("Position outside of list range");
            let Cs = this.head;
            for (let ts = 0; ss > ts; ts++) Cs = (null == Cs ? void 0 : Cs.next) || null;
            return Cs
          }
          addNode(ss) {
            const Cs = {
              value: ss,
              previous: null,
              next: null
            };
            if (ss.__ln = Cs, ss.previousSibling && bt(ss.previousSibling)) {
              const ts = ss.previousSibling.__ln.next;
              Cs.next = ts, Cs.previous = ss.previousSibling.__ln, ss.previousSibling.__ln.next = Cs, ts && (ts.previous = Cs)
            } else if (ss.nextSibling && bt(ss.nextSibling) && ss.nextSibling.__ln.previous) {
              const ts = ss.nextSibling.__ln.previous;
              Cs.previous = ts, Cs.next = ss.nextSibling.__ln, ss.nextSibling.__ln.previous = Cs, ts && (ts.next = Cs)
            } else this.head && (this.head.previous = Cs), Cs.next = this.head, this.head = Cs;
            null === Cs.next && (this.tail = Cs), this.length++
          }
          removeNode(ss) {
            const Cs = ss.__ln;
            this.head && (Cs.previous ? (Cs.previous.next = Cs.next, Cs.next ? Cs.next.previous = Cs.previous : this.tail = Cs.previous) : (this.head = Cs.next, this.head ? this.head.previous = null : this.tail = null), ss.__ln && delete ss.__ln, this.length--)
          }
        },
        Rt = (ss, Cs) => `${ss}@${Cs}`,
        Lt = class {
          constructor() {
            PC(this, "frozen", !1), PC(this, "locked", !1), PC(this, "texts", []), PC(this, "attributes", []), PC(this, "attributeMap", new WeakMap), PC(this, "generatedAttributes", new WeakMap), PC(this, "removes", []), PC(this, "mapRemoves", new Set), PC(this, "movedMap", {}), PC(this, "addedSet", new Set), PC(this, "movedSet", new Set), PC(this, "droppedSet", new Set), PC(this, "removesSubTreeCache", new Set), PC(this, "mutationCb", void 0), PC(this, "blockClass", void 0), PC(this, "blockSelector", void 0), PC(this, "maskTextClass", void 0), PC(this, "maskTextSelector", void 0), PC(this, "inlineStylesheet", void 0), PC(this, "maskInputOptions", void 0), PC(this, "maskTextFn", void 0), PC(this, "maskInputFn", void 0), PC(this, "maskAllElementAttributes", void 0), PC(this, "maskAttributeFn", void 0), PC(this, "keepIframeSrcFn", void 0), PC(this, "recordCanvas", void 0), PC(this, "canvasMaskingConfigured", void 0), PC(this, "inlineImages", void 0), PC(this, "slimDOMOptions", void 0), PC(this, "dataURLOptions", void 0), PC(this, "doc", void 0), PC(this, "mirror", void 0), PC(this, "iframeManager", void 0), PC(this, "stylesheetManager", void 0), PC(this, "shadowDomManager", void 0), PC(this, "canvasManager", void 0), PC(this, "processedNodeManager", void 0), PC(this, "unattachedDoc", void 0), PC(this, "canvasManagerReleased", !1), PC(this, "processMutations", (ss => {
              ss.forEach(this.processMutation), this.emit()
            })), PC(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const ss = as(),
                Cs = cs();
              try {
                this.processBufferedMutations()
              } finally {
                ts = as() - ss, ks = Cs, Rs > 0 || Ks(ts, null != ks ? ks : Fs) || ts > Qs.slowestBatchMs && (Qs.slowestBatchMs = ts)
              }
              var ts, ks
            })), PC(this, "processBufferedMutations", (() => {
              const ss = [],
                Cs = new Set,
                ts = new Kt,
                ks = ss => {
                  let Cs = ss,
                    ts = -2;
                  for (; - 2 === ts;) Cs = Cs && Cs.nextSibling, ts = Cs && this.mirror.getId(Cs);
                  return ts
                };
              let os;
              const Es = Es => {
                var Ps;
                const Os = Gs.parentNode(Es);
                if (!Os || !Bt(Es) || "TEXTAREA" === Os.tagName) return;
                if (this.isBlockedAtEmission(Os)) return;
                const zs = zC(Os) ? this.mirror.getId(Ft(Es)) : this.mirror.getId(Os),
                  hs = ks(Es);
                if (-1 === zs || -1 === hs) return ts.addNode(Es);
                null !== (Ps = os) && void 0 !== Ps || (os = {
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
                    vt(ss, this.mirror) && this.iframeManager.addIframe(ss), lt(ss, this.mirror) && this.stylesheetManager.trackLinkElement(ss), Vt(ss) && !At(ss, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(Gs.shadowRoot(ss), this.doc)
                  },
                  onIframeLoad: (ss, Cs) => {
                    this.iframeManager.attachIframe(ss, Cs), this.shadowDomManager.observeAttachShadow(ss)
                  },
                  onIframeListenerRegistered: (ss, Cs) => {
                    this.iframeManager.registerLoadListenerDisposer(ss, Cs)
                  },
                  onStylesheetLoad: (ss, Cs) => {
                    this.stylesheetManager.attachLinkElement(ss, Cs)
                  }
                });
                const ps = ot(Es, os);
                ps && (ss.push({
                  parentId: zs,
                  nextId: hs,
                  node: ps
                }), Cs.add(ps.id))
              };
              for (const zs of this.mapRemoves) this.mapRemoves.delete(zs), this.mirror.removeNodeFromMap(zs);
              for (const zs of this.movedSet) Ut(this.removesSubTreeCache, zs) && !this.movedSet.has(Gs.parentNode(zs)) || Es(zs);
              for (const zs of this.addedSet) yt(this.droppedSet, zs) || Ut(this.removesSubTreeCache, zs) ? yt(this.movedSet, zs) ? Es(zs) : this.droppedSet.add(zs) : Es(zs);
              let Ps = null;
              for (; ts.length;) {
                let ss = null;
                if (Ps) {
                  const Cs = this.mirror.getId(Gs.parentNode(Ps.value)),
                    ts = ks(Ps.value); - 1 !== Cs && -1 !== ts && (ss = Ps)
                }
                if (!ss) {
                  let Cs = ts.tail;
                  for (; Cs;) {
                    const ts = Cs;
                    if (Cs = Cs.previous, ts) {
                      const Cs = this.mirror.getId(Gs.parentNode(ts.value));
                      if (-1 === ks(ts.value)) continue;
                      if (-1 !== Cs) {
                        ss = ts;
                        break
                      } {
                        const Cs = Gs.parentNode(ts.value);
                        if (Cs && Cs.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const ks = Gs.host(Cs);
                          if (-1 !== this.mirror.getId(ks)) {
                            ss = ts;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!ss) {
                  for (; ts.head;) ts.removeNode(ts.head.value);
                  break
                }
                Ps = ss.previous, ts.removeNode(ss.value), Es(ss.value)
              }
              const Os = {
                texts: this.texts.filter((ss => !this.isBlockedAtEmission(ss.node))).map((ss => {
                  const Cs = ss.node,
                    ts = Gs.parentNode(Cs);
                  return ts && "TEXTAREA" === ts.tagName && this.genTextAreaValueMutation(ts), {
                    id: this.mirror.getId(Cs),
                    value: ss.value
                  }
                })).filter((ss => !Cs.has(ss.id))).filter((ss => this.mirror.has(ss.id))),
                attributes: this.attributes.filter((ss => !this.isBlockedAtEmission(ss.node))).map((ss => {
                  const {
                    attributes: Cs
                  } = ss;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof Cs.style) {
                    const ts = JSON.stringify(ss.styleDiff),
                      ks = JSON.stringify(ss._unchangedStyles);
                    Cs.style.length > ts.length && (ts + ks).split("var(").length === Cs.style.split("var(").length && (Cs.style = ss.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [ks, os] of Object.entries(Cs))
                      if ("string" == typeof os || null === os) {
                        var ts;
                        Cs[ks] = vC({
                          element: ss.node,
                          name: ks,
                          value: os,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (ts = this.generatedAttributes.get(ss.node)) || void 0 === ts ? void 0 : ts.has(ks)
                        })
                      } return {
                    id: this.mirror.getId(ss.node),
                    attributes: Cs
                  }
                })).filter((ss => !Cs.has(ss.id))).filter((ss => this.mirror.has(ss.id))),
                removes: this.removes,
                adds: ss
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (Os.texts.length || Os.attributes.length || Os.removes.length || Os.adds.length) && this.mutationCb(Os)
            })), PC(this, "bufferBelongsToIframe", (ss => this.doc === ss.contentDocument)), PC(this, "genTextAreaValueMutation", (ss => {
              let Cs = this.attributeMap.get(ss);
              Cs || (Cs = {
                node: ss,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(Cs), this.attributeMap.set(ss, Cs));
              const ts = Array.from(Gs.childNodes(ss), (ss => Gs.textContent(ss) || "")).join("");
              Cs.attributes.value = SC({
                element: ss,
                maskInputOptions: this.maskInputOptions,
                tagName: ss.tagName,
                type: VC(ss),
                value: ts,
                maskInputFn: this.maskInputFn
              })
            })), PC(this, "processMutation", (ss => {
              if (!St(ss.target, this.mirror, this.slimDOMOptions)) switch (ss.type) {
                case "characterData": {
                  const Cs = Gs.textContent(ss.target);
                  At(ss.target, this.blockClass, this.blockSelector, !1) || Cs === ss.oldValue || this.texts.push({
                    value: NC(ss.target, this.maskTextClass, this.maskTextSelector, !0) && Cs ? this.maskTextFn ? this.maskTextFn(Cs, Xt(ss.target)) : Cs.replace(/[\S]/g, "*") : Cs,
                    node: ss.target
                  });
                  break
                }
                case "attributes": {
                  var Cs;
                  const ks = ss.target,
                    os = uC(ks.tagName),
                    Es = ss.attributeName,
                    Ps = null !== (Cs = ss.attributeNamespace) && void 0 !== Cs ? Cs : null;
                  let Os = function(ss, Cs, ts) {
                      if (!ts) return Cs;
                      const ks = ss.getAttributeNodeNS(ts, Cs);
                      if (ks) return ks.name;
                      if ("http://www.w3.org/1999/xlink" === ts) return `xlink:${Cs}`;
                      if ("http://www.w3.org/XML/1998/namespace" === ts) return `xml:${Cs}`;
                      if ("http://www.w3.org/2000/xmlns/" === ts) return "xmlns" === Cs ? Cs : `xmlns:${Cs}`;
                      const os = ss.lookupPrefix(ts);
                      return os ? `${os}:${Cs}` : Cs
                    }(ks, Es, Ps),
                    zs = Ps ? ks.getAttributeNS(Ps, Es) : ss.target.getAttribute(Es);
                  if ("value" === Os) {
                    const ss = ks,
                      Cs = VC(ss);
                    zs = SC({
                      element: ss,
                      maskInputOptions: this.maskInputOptions,
                      tagName: ks.tagName,
                      type: Cs,
                      value: zs,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (At(ss.target, this.blockClass, this.blockSelector, !1) || zs === ss.oldValue) return;
                  let hs = this.attributeMap.get(ss.target);
                  const ps = "iframe" === os && "src" === Os;
                  if (ps && !this.keepIframeSrcFn(zs) && ks.contentDocument) return;
                  if ("type" === Os && "input" === os && "password" === (ss.oldValue || "").toLowerCase() && ks.setAttribute("data-rr-is-password", "true"), !YC(os, Os)) {
                    var ts;
                    hs || (hs = {
                      node: ss.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(hs), this.attributeMap.set(ss.target, hs));
                    const Cs = IC(this.doc, os, uC(Os), zs, ks, this.dataURLOptions);
                    if (ps && !this.keepIframeSrcFn(zs) && (Os = "rr_src"), hs.attributes[Os] = Cs, null === (ts = this.generatedAttributes.get(ss.target)) || void 0 === ts || ts.delete(Os), "style" === Os) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (ss) {
                        this.unattachedDoc = this.doc
                      }
                      const Cs = this.unattachedDoc.createElement("span"),
                        ts = ks.style;
                      ss.oldValue && (Cs.style.cssText = ss.oldValue);
                      for (const ss of Array.from(ts)) {
                        const ks = ts.getPropertyValue(ss),
                          os = ts.getPropertyPriority(ss);
                        ks !== Cs.style.getPropertyValue(ss) || os !== Cs.style.getPropertyPriority(ss) ? hs.styleDiff[ss] = "" === os ? ks : [ks, os] : hs._unchangedStyles[ss] = [ks, os]
                      }
                      for (const ss of Array.from(Cs.style)) "" === ts.getPropertyValue(ss) && (hs.styleDiff[ss] = !1)
                    } else if ("open" === Os && "dialog" === os) {
                      hs.attributes.rr_open_mode = ks.matches("dialog:modal") ? "modal" : "non-modal";
                      let Cs = this.generatedAttributes.get(ss.target);
                      Cs || (Cs = new Set, this.generatedAttributes.set(ss.target, Cs)), Cs.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (At(ss.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === ss.target.tagName) return void this.genTextAreaValueMutation(ss.target);
                  ss.addedNodes.forEach((Cs => this.genAdds(Cs, ss.target))), ss.removedNodes.forEach((Cs => {
                    const ts = this.mirror.getId(Cs),
                      ks = zC(ss.target) ? this.mirror.getId(Gs.host(ss.target)) : this.mirror.getId(ss.target);
                    At(ss.target, this.blockClass, this.blockSelector, !1) || St(Cs, this.mirror, this.slimDOMOptions) || ! function(ss, Cs) {
                      return -1 !== Cs.getId(ss)
                    }(Cs, this.mirror) || (this.addedSet.has(Cs) ? (gt(this.addedSet, Cs), this.droppedSet.add(Cs)) : this.addedSet.has(ss.target) && -1 === ts || ut(ss.target, this.mirror) || (this.movedSet.has(Cs) && this.movedMap[Rt(ts, ks)] ? gt(this.movedSet, Cs) : (this.removes.push({
                      parentId: ks,
                      id: ts,
                      isShadow: !(!zC(ss.target) || !hC(ss.target)) || void 0
                    }), function(ss, Cs) {
                      const ts = [ss];
                      for (; ts.length;) {
                        const ss = ts.pop();
                        Cs.has(ss) || (Cs.add(ss), Gs.childNodes(ss).forEach((ss => ts.push(ss))))
                      }
                    }(Cs, this.removesSubTreeCache))), this.mapRemoves.add(Cs))
                  }))
              }
            })), PC(this, "genAdds", ((ss, Cs) => {
              if (!this.processedNodeManager.inOtherBuffer(ss, this)) {
                if (this.addedSet.has(ss)) return this.addedSet.delete(ss), void this.addedSet.add(ss);
                if (!this.movedSet.has(ss)) {
                  if (this.mirror.hasNode(ss)) {
                    if (St(ss, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(ss);
                    let ts = null;
                    Cs && this.mirror.hasNode(Cs) && (ts = this.mirror.getId(Cs)), ts && -1 !== ts && (this.movedMap[Rt(this.mirror.getId(ss), ts)] = !0)
                  } else this.addedSet.add(ss), this.droppedSet.delete(ss);
                  if (!At(ss, this.blockClass, this.blockSelector, !1)) {
                    if (ss.nodeType === ss.TEXT_NODE) return;
                    const Cs = Gs.childNodes(ss);
                    for (let ss = 0, ts = Cs.length; ts > ss; ss++) {
                      const ts = Cs[ss];
                      ts && this.genAdds(ts)
                    }
                    if (Vt(ss)) {
                      const Cs = Gs.childNodes(Gs.shadowRoot(ss));
                      for (let ts = 0, ks = Cs.length; ks > ts; ts++) {
                        const ks = Cs[ts];
                        ks && (this.processedNodeManager.add(ks, this), this.genAdds(ks, ss))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(ss) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Cs => {
              this[Cs] = ss[Cs]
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
            const Cs = this.blockClass,
              ts = Cs && "string" != typeof Cs && (Cs.global || Cs.sticky) ? new RegExp(Cs) : null;
            for (; ss;) {
              if (ts && (ts.lastIndex = 0), At(ss, ts || Cs, this.blockSelector, !0)) return !0;
              const ks = "getRootNode" in ss ? Gs.getRootNode(ss) : null;
              ss = (null == ks ? void 0 : ks.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? Gs.host(ks) : null
            }
            return !1
          }
        };

      function gt(ss, Cs) {
        const ts = [Cs];
        for (; ts.length;) {
          const Cs = ts.pop();
          if (ss.delete(Cs), Cs.nodeType === Cs.TEXT_NODE) continue;
          const ks = Gs.childNodes(Cs);
          for (let ss = 0, os = ks.length; os > ss; ss++) {
            const Cs = ks[ss];
            Cs && ts.push(Cs)
          }
        }
      }

      function Ut(ss, Cs, ts) {
        return 0 !== ss.size && function(ss, Cs) {
          const ts = Gs.parentNode(Cs);
          return !!ts && ss.has(ts)
        }(ss, Cs)
      }

      function yt(ss, Cs) {
        if (0 === ss.size) return !1;
        let ts = Gs.parentNode(Cs);
        for (; ts;) {
          if (ss.has(ts)) return !0;
          ts = Gs.parentNode(ts)
        }
        return !1
      }
      var Wt = function(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return ct ? function() {
            try {
              return ss(...arguments)
            } catch (ss) {
              if (ct && !0 === ct(ss, Cs)) return;
              throw ss
            }
          } : ss
        },
        it = [];

      function rt(ss) {
        try {
          if ("composedPath" in ss) {
            const Cs = ss.composedPath();
            if (Cs.length) return Cs[0]
          } else if ("path" in ss && ss.path.length) return ss.path[0]
        } catch (ss) {}
        return ss && ss.target
      }

      function Zt(ss, Cs) {
        const ts = new Lt;
        let ks;
        ts.init(ss);
        try {
          ks = new(ls())(Wt(ts.processMutations.bind(ts)));
          const os = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return ss.attributeFilter && ss.attributeFilter.length > 0 && (os.attributeFilter = ss.attributeFilter), ks.observe(Cs, os), it.push(ts), {
            observer: ks,
            buffer: ts
          }
        } catch (ss) {
          try {
            null == ks || ks.disconnect(), ts.destroy(), ts.reset()
          } catch (ss) {}
          throw ss
        }
      }

      function Qt(ss) {
        let {
          scrollCb: Cs,
          doc: ts,
          mirror: ks,
          blockClass: os,
          blockSelector: Es,
          sampling: Ps
        } = ss;
        const Os = new Map,
          zs = ss => {
            const Ps = rt(ss);
            if (!Ps || At(Ps, os, Es, !0)) return;
            const zs = ks.getId(Ps);
            let hs, ps;
            if (Ps === ts && ts.defaultView) {
              const ss = Tt(ts.defaultView);
              hs = ss.left, ps = ss.top
            } else hs = Ps.scrollLeft, ps = Ps.scrollTop;
            const xs = `${hs},${ps}`;
            Os.get(zs) !== xs && (Os.set(zs, xs), Cs({
              id: zs,
              x: hs,
              y: ps
            }))
          },
          hs = [Ot("scroll", Wt(qt(Wt((ss => zs(ss))), Ps.scroll || 100)), ts)];
        return "onscrollend" in ts && hs.push(Ot("scrollend", Wt(zs), ts)), () => hs.forEach((ss => ss()))
      }

      function Jt(ss, Cs) {
        for (let ts = it.length - 1; ts >= 0; ts--) {
          const ks = it[ts];
          if (!ks) continue;
          let os = ks.bufferBelongsToIframe(ss);
          !os && Cs && Cs.has(ks.bufferDoc()) && (os = !0), os && (ks.reset(), it.splice(ts, 1))
        }
      }
      var It = ["INPUT", "TEXTAREA", "SELECT"],
        Yt = new WeakMap;

      function dt(ss) {
        return function ss(Cs, ts) {
          if (sk("CSSGroupingRule") && Cs.parentRule instanceof CSSGroupingRule || sk("CSSMediaRule") && Cs.parentRule instanceof CSSMediaRule || sk("CSSSupportsRule") && Cs.parentRule instanceof CSSSupportsRule || sk("CSSConditionRule") && Cs.parentRule instanceof CSSConditionRule) {
            const ks = Array.from(Cs.parentRule.cssRules).indexOf(Cs);
            return ts.unshift(ks), ss(Cs.parentRule, ts)
          }
          if (Cs.parentStyleSheet) {
            const ss = Array.from(Cs.parentStyleSheet.cssRules).indexOf(Cs);
            ts.unshift(ss)
          }
          return ts
        }(ss, [])
      }

      function et(ss, Cs, ts) {
        let ks, os;
        return ss ? (ss.ownerNode ? ks = Cs.getId(ss.ownerNode) : os = ts.getId(ss), {
          styleId: os,
          id: ks
        }) : {}
      }

      function Nt(ss, Cs) {
        let {
          mirror: ts,
          stylesheetManager: ks
        } = ss;
        var os, Es;
        let Ps = null;
        Ps = ts.getId("#document" === Cs.nodeName ? Cs : Gs.host(Cs));
        const Os = "#document" === Cs.nodeName ? null === (os = Cs.defaultView) || void 0 === os ? void 0 : os.Document : null === (Es = Cs.ownerDocument) || void 0 === Es || null === (Es = Es.defaultView) || void 0 === Es ? void 0 : Es.ShadowRoot,
          zs = (null == Os ? void 0 : Os.prototype) ? Object.getOwnPropertyDescriptor(null == Os ? void 0 : Os.prototype, "adoptedStyleSheets") : void 0;
        return null !== Ps && -1 !== Ps && Os && zs ? (Object.defineProperty(Cs, "adoptedStyleSheets", {
          configurable: zs.configurable,
          enumerable: zs.enumerable,
          get() {
            var ss;
            return null === (ss = zs.get) || void 0 === ss ? void 0 : ss.call(this)
          },
          set(ss) {
            let Cs;
            try {
              var ts;
              Cs = null === (ts = zs.set) || void 0 === ts ? void 0 : ts.call(this, ss)
            } catch (ss) {
              if (ss && "object" == typeof ss && "NotAllowedError" === ss.name) return;
              throw ss
            }
            if (null !== Ps && -1 !== Ps) try {
              ks.adoptStyleSheets(ss, Ps)
            } catch (ss) {}
            return Cs
          }
        }), Wt((() => {
          Object.defineProperty(Cs, "adoptedStyleSheets", {
            configurable: zs.configurable,
            enumerable: zs.enumerable,
            get: zs.get,
            set: zs.set
          })
        }))) : () => {}
      }
      var mt = new Set;

      function jt(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const ts = ss.doc.defaultView;
        if (!ts) return () => {};
        let os, Es;
        ! function(ss, Cs) {
          const {
            mutationCb: ts,
            mousemoveCb: ks,
            mouseInteractionCb: os,
            scrollCb: Es,
            viewportResizeCb: Ps,
            inputCb: Os,
            mediaInteractionCb: zs,
            styleSheetRuleCb: hs,
            styleDeclarationCb: ps,
            canvasMutationCb: xs,
            fontCb: Ds,
            selectionCb: qs,
            customElementCb: fs
          } = ss;
          ss.mutationCb = function() {
            Cs.mutation && Cs.mutation(...arguments), ts(...arguments)
          }, ss.mousemoveCb = function() {
            Cs.mousemove && Cs.mousemove(...arguments), ks(...arguments)
          }, ss.mouseInteractionCb = function() {
            Cs.mouseInteraction && Cs.mouseInteraction(...arguments), os(...arguments)
          }, ss.scrollCb = function() {
            Cs.scroll && Cs.scroll(...arguments), Es(...arguments)
          }, ss.viewportResizeCb = function() {
            Cs.viewportResize && Cs.viewportResize(...arguments), Ps(...arguments)
          }, ss.inputCb = function() {
            Cs.input && Cs.input(...arguments), Os(...arguments)
          }, ss.mediaInteractionCb = function() {
            Cs.mediaInteaction && Cs.mediaInteaction(...arguments), zs(...arguments)
          }, ss.styleSheetRuleCb = function() {
            Cs.styleSheetRule && Cs.styleSheetRule(...arguments), hs(...arguments)
          }, ss.styleDeclarationCb = function() {
            Cs.styleDeclaration && Cs.styleDeclaration(...arguments), ps(...arguments)
          }, ss.canvasMutationCb = function() {
            Cs.canvasMutation && Cs.canvasMutation(...arguments), xs(...arguments)
          }, ss.fontCb = function() {
            Cs.font && Cs.font(...arguments), Ds(...arguments)
          }, ss.selectionCb = function() {
            Cs.selection && Cs.selection(...arguments), qs(...arguments)
          }, ss.customElementCb = function() {
            Cs.customElement && Cs.customElement(...arguments), fs(...arguments)
          }
        }(ss, Cs);
        const Ps = [],
          Os = Wt((() => {
            try {
              if (Es) try {
                Es.destroy(), Es.reset()
              } finally {
                const ss = it.indexOf(Es); - 1 !== ss && it.splice(ss, 1)
              }
              ss.shadowDomManager.resetForDoc(ss.doc), null == os || os.disconnect()
            } finally {
              pt(Ps)
            }
          })),
          xs = (ss, Cs) => {
            const ts = Wt((() => {
              try {
                return Cs()
              } catch (Cs) {
                throw mt.add(ss), Cs
              }
            }))();
            "function" == typeof ts && Ps.push(ts)
          };
        try {
          if (ss.recordDOM && xs("mutation", (() => {
              const Cs = Zt(ss, ss.doc);
              os = Cs.observer, Es = Cs.buffer
            })), xs("move", (() => function(ss) {
              let {
                mousemoveCb: Cs,
                sampling: ts,
                doc: ks,
                mirror: os
              } = ss;
              if (!1 === ts.mousemove) return () => {};
              const Es = "number" == typeof ts.mousemove ? ts.mousemove : 50,
                Ps = "number" == typeof ts.mousemoveCallback ? ts.mousemoveCallback : 500;
              let Os, hs = [];
              const ps = qt(Wt((ss => {
                  const ts = Date.now() - Os;
                  Cs(hs.map((ss => (ss.timeOffset -= ts, ss))), ss), hs = [], Os = null
                })), Ps),
                xs = Wt(qt(Wt((ss => {
                  const Cs = rt(ss),
                    {
                      clientX: ts,
                      clientY: ks
                    } = nt(ss) ? ss.changedTouches[0] : ss;
                  Os || (Os = Ht()), hs.push({
                    x: ts,
                    y: ks,
                    id: os.getId(Cs),
                    timeOffset: Ht() - Os
                  }), ps("undefined" != typeof DragEvent && ss instanceof DragEvent ? zs.Drag : ss instanceof MouseEvent ? zs.MouseMove : zs.TouchMove)
                })), Es, {
                  trailing: !1
                })),
                Ds = [Ot("mousemove", xs, ks), Ot("touchmove", xs, ks), Ot("drag", xs, ks)];
              return Wt((() => {
                Ds.forEach((ss => ss()))
              }))
            }(ss))), xs("mouseInteraction", (() => function(ss) {
              let {
                mouseInteractionCb: Cs,
                doc: ts,
                mirror: os,
                blockClass: Es,
                blockSelector: Ps,
                sampling: Os
              } = ss;
              if (!1 === Os.mouseInteraction) return () => {};
              const zs = !0 === Os.mouseInteraction || void 0 === Os.mouseInteraction ? {} : Os.mouseInteraction,
                xs = [];
              let Ds = null;
              return Object.keys(hs).filter((ss => Number.isNaN(Number(ss)) && !ss.endsWith("_Departed") && !1 !== zs[ss])).forEach((ss => {
                let Os = uC(ss);
                const zs = (ss => ts => {
                  const Os = rt(ts);
                  if (At(Os, Es, Ps, !0)) return;
                  let zs = null,
                    xs = ss;
                  if ("pointerType" in ts) {
                    switch (ts.pointerType) {
                      case "mouse":
                        zs = ps.Mouse;
                        break;
                      case "touch":
                        zs = ps.Touch;
                        break;
                      case "pen":
                        zs = ps.Pen
                    }
                    zs === ps.Touch && (hs[ss] === hs.MouseDown ? xs = "TouchStart" : hs[ss] === hs.MouseUp && (xs = "TouchEnd"))
                  } else nt(ts) && (zs = ps.Touch);
                  null !== zs ? (Ds = zs, (xs.startsWith("Touch") && zs === ps.Touch || xs.startsWith("Mouse") && zs === ps.Mouse) && (zs = null)) : hs[ss] === hs.Click && (zs = Ds, Ds = null);
                  const qs = nt(ts) ? ts.changedTouches[0] : ts;
                  if (!qs) return;
                  const fs = os.getId(Os),
                    {
                      clientX: Hs,
                      clientY: Ts
                    } = qs;
                  Wt(Cs)(ks({
                    type: hs[xs],
                    id: fs,
                    x: Hs,
                    y: Ts
                  }, null !== zs && {
                    pointerType: zs
                  }))
                })(ss);
                if (window.PointerEvent) switch (hs[ss]) {
                  case hs.MouseDown:
                  case hs.MouseUp:
                    Os = Os.replace("mouse", "pointer");
                    break;
                  case hs.TouchStart:
                  case hs.TouchEnd:
                    return
                }
                xs.push(Ot(Os, zs, ts))
              })), Wt((() => {
                xs.forEach((ss => ss()))
              }))
            }(ss))), xs("scroll", (() => Qt(ss))), xs("viewportResize", (() => function(ss, Cs) {
              let {
                viewportResizeCb: ts
              } = ss, {
                win: ks
              } = Cs, os = -1, Es = -1;
              return Ot("resize", Wt(qt(Wt((() => {
                const ss = Mt(),
                  Cs = wt();
                os === ss && Es === Cs || (ts({
                  width: Number(Cs),
                  height: Number(ss)
                }), os = ss, Es = Cs)
              })), 200)), ks)
            }(ss, {
              win: ts
            }))), xs("input", (() => function(ss) {
              let {
                inputCb: Cs,
                doc: ts,
                mirror: os,
                blockClass: Es,
                blockSelector: Ps,
                ignoreClass: Os,
                ignoreSelector: zs,
                maskInputOptions: hs,
                maskInputFn: ps,
                sampling: xs,
                userTriggeredOnInput: Ds
              } = ss;

              function qs(ss) {
                let Cs = rt(ss);
                const ks = ss.isTrusted,
                  os = ts.defaultView;
                if (Cs && os && !(Cs instanceof os.HTMLElement)) return;
                const xs = Cs && Cs.tagName;
                if (Cs && "OPTION" === xs && (Cs = Gs.parentElement(Cs)), !Cs || !xs || 0 > It.indexOf(xs) || At(Cs, Es, Ps, !0)) return;
                if (Cs.classList.contains(Os) || zs && Cs.matches(zs)) return;
                let qs = Cs.value,
                  Hs = !1;
                const Ts = VC(Cs) || "";
                "radio" === Ts || "checkbox" === Ts ? Hs = Cs.checked : (hs[xs.toLowerCase()] || hs[Ts]) && (qs = SC({
                  element: Cs,
                  maskInputOptions: hs,
                  tagName: xs,
                  type: Ts,
                  value: qs,
                  maskInputFn: ps
                })), fs(Cs, Ds ? {
                  text: qs,
                  isChecked: Hs,
                  userTriggered: ks
                } : {
                  text: qs,
                  isChecked: Hs
                });
                const Ms = Cs.name;
                "radio" === Ts && Ms && Hs && ts.querySelectorAll(`input[type="radio"][name="${Ms}"]`).forEach((ss => {
                  if (ss !== Cs) {
                    const Cs = ss.value;
                    fs(ss, Ds ? {
                      text: Cs,
                      isChecked: !Hs,
                      userTriggered: !1
                    } : {
                      text: Cs,
                      isChecked: !Hs
                    })
                  }
                }))
              }

              function fs(ss, ts) {
                const Es = Yt.get(ss);
                if (!Es || Es.text !== ts.text || Es.isChecked !== ts.isChecked) {
                  Yt.set(ss, ts);
                  const Es = os.getId(ss);
                  Wt(Cs)(ks(ks({}, ts), {}, {
                    id: Es
                  }))
                }
              }
              const Hs = ("last" === xs.input ? ["change"] : ["input", "change"]).map((ss => Ot(ss, Wt(qs), ts))),
                Ts = ts.defaultView;
              if (!Ts) return () => {
                Hs.forEach((ss => ss()))
              };
              const Ms = Ts.Object.getOwnPropertyDescriptor(Ts.HTMLInputElement.prototype, "value");
              return Ms && Ms.set && Hs.push(...[
                [Ts.HTMLInputElement.prototype, "value"],
                [Ts.HTMLInputElement.prototype, "checked"],
                [Ts.HTMLSelectElement.prototype, "value"],
                [Ts.HTMLTextAreaElement.prototype, "value"],
                [Ts.HTMLSelectElement.prototype, "selectedIndex"],
                [Ts.HTMLOptionElement.prototype, "selected"]
              ].map((ss => ft(ss[0], ss[1], {
                set() {
                  Wt(qs)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, Ts)))), Wt((() => {
                pt(Hs)
              }))
            }(ss))), xs("mediaInteraction", (() => function(ss) {
              let {
                mediaInteractionCb: Cs,
                blockClass: ts,
                blockSelector: ks,
                mirror: os,
                sampling: Es,
                doc: Ps
              } = ss;
              const Os = Wt((ss => qt(Wt((Es => {
                  const Ps = rt(Es);
                  if (!Ps || At(Ps, ts, ks, !0)) return;
                  const {
                    currentTime: Os,
                    volume: zs,
                    muted: hs,
                    playbackRate: ps,
                    loop: xs
                  } = Ps;
                  Cs({
                    type: ss,
                    id: os.getId(Ps),
                    currentTime: Os,
                    volume: zs,
                    muted: hs,
                    playbackRate: ps,
                    loop: xs
                  })
                })), Es.media || 500))),
                zs = [Ot("play", Os(Ds.Play), Ps), Ot("pause", Os(Ds.Pause), Ps), Ot("seeked", Os(Ds.Seeked), Ps), Ot("volumechange", Os(Ds.VolumeChange), Ps), Ot("ratechange", Os(Ds.RateChange), Ps)];
              return Wt((() => {
                zs.forEach((ss => ss()))
              }))
            }(ss))), ss.recordDOM) {
            const Cs = function(ss) {
              const Cs = new Map,
                ts = new Set;
              let ks = !0;
              const os = ss => {
                  if (ks) try {
                    ss()
                  } catch (ss) {}
                },
                Es = ss => {
                  var ts;
                  const ks = Cs.get(ss);
                  if (ks) {
                    for (; null === (ts = ks[0]) || void 0 === ts ? void 0 : ts.ready;) {
                      const ss = ks.shift();
                      (null == ss ? void 0 : ss.emit) && os(ss.emit)
                    }
                    0 === ks.length && Cs.delete(ss)
                  }
                };
              return {
                queueMutation(ss, ts) {
                  if (!ss) return void os(ts);
                  const ks = Cs.get(ss);
                  ks ? (ks.push({
                    emit: ts,
                    ready: !0
                  }), Es(ss)) : os(ts)
                },
                queuePendingMutation(Ps, Os, zs) {
                  if (!ks) return () => {};
                  let hs = Cs.get(Ps);
                  hs || (hs = [], Cs.set(Ps, hs));
                  const ps = {
                    emit: Os,
                    ready: !1
                  };
                  hs.push(ps);
                  let xs, Ds = !1,
                    qs = !1;
                  const fs = () => {
                    Ds || qs || (Ds = !0, void 0 !== xs && ts.delete(xs), ps.ready = !0, ps.emit = void 0, Es(Ps))
                  };
                  try {
                    xs = ss.setTimeout(fs, 5e3), Ds || qs ? ss.clearTimeout(xs) : ts.add(xs)
                  } catch (ss) {
                    fs()
                  }
                  return Cs => {
                    !qs && ks && (qs = !0, void 0 !== xs && (ss.clearTimeout(xs), ts.delete(xs)), Ds ? Cs && os(zs) : (ps.ready = !0, Cs || (ps.emit = void 0), Es(Ps)))
                  }
                },
                reset() {
                  ks = !1, ts.forEach((Cs => ss.clearTimeout(Cs))), ts.clear(), Cs.clear()
                }
              }
            }(ts);
            Ps.push(Cs.reset), xs("styleSheet", (() => function(ss, Cs) {
              let {
                styleSheetRuleCb: ts,
                mirror: ks,
                stylesheetManager: os
              } = ss, {
                win: Es,
                mutationQueue: Ps
              } = Cs;
              if (!Es.CSSStyleSheet || !Es.CSSStyleSheet.prototype) return () => {};
              const Os = Es.CSSStyleSheet.prototype.insertRule;
              Es.CSSStyleSheet.prototype.insertRule = new Proxy(Os, {
                apply: Wt(((ss, Cs, Es) => {
                  const [Os] = Es, zs = ss.apply(Cs, Es);
                  os.onCssomSheetMutation(Cs);
                  const {
                    id: hs,
                    styleId: ps
                  } = et(Cs, ks, os.styleMirror);
                  return (hs && -1 !== hs || ps && -1 !== ps) && Ps.queueMutation(Cs, (() => ts({
                    id: hs,
                    styleId: ps,
                    adds: [{
                      rule: Os,
                      index: zs
                    }]
                  }))), zs
                }), "host")
              }), Es.CSSStyleSheet.prototype.addRule = function(ss, Cs) {
                let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return Es.CSSStyleSheet.prototype.insertRule.apply(this, [`${ss} { ${Cs} }`, ts])
              };
              const zs = Es.CSSStyleSheet.prototype.deleteRule;
              let hs, ps;
              Es.CSSStyleSheet.prototype.deleteRule = new Proxy(zs, {
                apply: Wt(((ss, Cs, Es) => {
                  const [Os] = Es, zs = ss.apply(Cs, Es);
                  os.onCssomSheetMutation(Cs);
                  const {
                    id: hs,
                    styleId: ps
                  } = et(Cs, ks, os.styleMirror);
                  return (hs && -1 !== hs || ps && -1 !== ps) && Ps.queueMutation(Cs, (() => ts({
                    id: hs,
                    styleId: ps,
                    removes: [{
                      index: Os
                    }]
                  }))), zs
                }), "host")
              }), Es.CSSStyleSheet.prototype.removeRule = function(ss) {
                return Es.CSSStyleSheet.prototype.deleteRule.apply(this, [ss])
              }, Es.CSSStyleSheet.prototype.replace && (hs = Es.CSSStyleSheet.prototype.replace, Es.CSSStyleSheet.prototype.replace = new Proxy(hs, {
                apply: Wt(((ss, Cs, Es) => {
                  const [Os] = Es, zs = ss.apply(Cs, Es);
                  try {
                    const ss = null == zs ? void 0 : zs.then;
                    if (Cs.ownerNode || !zs || "function" != typeof ss) return zs;
                    os.onCssomSheetMutation(Cs);
                    const {
                      id: Es,
                      styleId: hs
                    } = et(Cs, ks, os.styleMirror);
                    if (!(Es && -1 !== Es || hs && -1 !== hs)) return zs;
                    const ps = Ps.queuePendingMutation(Cs, (() => ts({
                      id: Es,
                      styleId: hs,
                      replace: Os
                    })), (() => {
                      const ss = qC(Cs);
                      null !== ss && ts({
                        id: Es,
                        styleId: hs,
                        replace: ss
                      })
                    }));
                    try {
                      ss.call(zs, (() => ps(!0)), (() => ps(!1)))
                    } catch (ts) {
                      ps(!1)
                    }
                  } catch (ts) {}
                  return zs
                }), "host")
              })), Es.CSSStyleSheet.prototype.replaceSync && (ps = Es.CSSStyleSheet.prototype.replaceSync, Es.CSSStyleSheet.prototype.replaceSync = new Proxy(ps, {
                apply: Wt(((ss, Cs, Es) => {
                  const [Os] = Es, zs = ss.apply(Cs, Es);
                  os.onCssomSheetMutation(Cs);
                  const {
                    id: hs,
                    styleId: ps
                  } = et(Cs, ks, os.styleMirror);
                  return (hs && -1 !== hs || ps && -1 !== ps) && Ps.queueMutation(Cs, (() => ts({
                    id: hs,
                    styleId: ps,
                    replaceSync: Os
                  }))), zs
                }), "host")
              }));
              const xs = {};
              Ck("CSSGroupingRule") ? xs.CSSGroupingRule = Es.CSSGroupingRule : (Ck("CSSMediaRule") && (xs.CSSMediaRule = Es.CSSMediaRule), Ck("CSSConditionRule") && (xs.CSSConditionRule = Es.CSSConditionRule), Ck("CSSSupportsRule") && (xs.CSSSupportsRule = Es.CSSSupportsRule));
              const Ds = {};
              return Object.entries(xs).forEach((ss => {
                let [Cs, Es] = ss;
                Ds[Cs] = {
                  insertRule: Es.prototype.insertRule,
                  deleteRule: Es.prototype.deleteRule
                }, Es.prototype.insertRule = new Proxy(Ds[Cs].insertRule, {
                  apply: Wt(((ss, Cs, Es) => {
                    const [Os] = Es, zs = ss.apply(Cs, Es);
                    os.onCssomSheetMutation(Cs.parentStyleSheet);
                    const {
                      id: hs,
                      styleId: ps
                    } = et(Cs.parentStyleSheet, ks, os.styleMirror);
                    if (Cs.parentStyleSheet && (hs && -1 !== hs || ps && -1 !== ps)) {
                      const ss = [...dt(Cs), zs];
                      Ps.queueMutation(Cs.parentStyleSheet, (() => ts({
                        id: hs,
                        styleId: ps,
                        adds: [{
                          rule: Os,
                          index: ss
                        }]
                      })))
                    }
                    return zs
                  }), "host")
                }), Es.prototype.deleteRule = new Proxy(Ds[Cs].deleteRule, {
                  apply: Wt(((ss, Cs, Es) => {
                    const [Os] = Es, zs = ss.apply(Cs, Es);
                    os.onCssomSheetMutation(Cs.parentStyleSheet);
                    const {
                      id: hs,
                      styleId: ps
                    } = et(Cs.parentStyleSheet, ks, os.styleMirror);
                    if (Cs.parentStyleSheet && (hs && -1 !== hs || ps && -1 !== ps)) {
                      const ss = [...dt(Cs), Os];
                      Ps.queueMutation(Cs.parentStyleSheet, (() => ts({
                        id: hs,
                        styleId: ps,
                        removes: [{
                          index: ss
                        }]
                      })))
                    }
                    return zs
                  }), "host")
                })
              })), Wt((() => {
                Es.CSSStyleSheet.prototype.insertRule = Os, Es.CSSStyleSheet.prototype.deleteRule = zs, hs && (Es.CSSStyleSheet.prototype.replace = hs), ps && (Es.CSSStyleSheet.prototype.replaceSync = ps), Object.entries(xs).forEach((ss => {
                  let [Cs, ts] = ss;
                  ts.prototype.insertRule = Ds[Cs].insertRule, ts.prototype.deleteRule = Ds[Cs].deleteRule
                }))
              }))
            }(ss, {
              win: ts,
              mutationQueue: Cs
            }))), xs("adoptedStyleSheet", (() => Nt(ss, ss.doc))), xs("styleDeclaration", (() => function(ss, Cs) {
              let {
                styleDeclarationCb: ts,
                mirror: ks,
                ignoreCSSAttributes: os,
                stylesheetManager: Es
              } = ss, {
                win: Ps,
                mutationQueue: Os
              } = Cs;
              const zs = Ps.CSSStyleDeclaration.prototype.setProperty;
              Ps.CSSStyleDeclaration.prototype.setProperty = new Proxy(zs, {
                apply: Wt(((ss, Cs, Ps) => {
                  var zs;
                  const [hs, ps, xs] = Ps, Ds = ss.apply(Cs, Ps);
                  if (os.has(hs)) return Ds;
                  const qs = null === (zs = Cs.parentRule) || void 0 === zs ? void 0 : zs.parentStyleSheet;
                  Es.onCssomSheetMutation(qs);
                  const {
                    id: fs,
                    styleId: Hs
                  } = et(qs, ks, Es.styleMirror);
                  if (fs && -1 !== fs || Hs && -1 !== Hs) {
                    const ss = dt(Cs.parentRule);
                    Os.queueMutation(qs, (() => ts({
                      id: fs,
                      styleId: Hs,
                      set: {
                        property: hs,
                        value: ps,
                        priority: xs
                      },
                      index: ss
                    })))
                  }
                  return Ds
                }), "host")
              });
              const hs = Ps.CSSStyleDeclaration.prototype.removeProperty;
              return Ps.CSSStyleDeclaration.prototype.removeProperty = new Proxy(hs, {
                apply: Wt(((ss, Cs, Ps) => {
                  var zs;
                  const [hs] = Ps, ps = ss.apply(Cs, Ps);
                  if (os.has(hs)) return ps;
                  const xs = null === (zs = Cs.parentRule) || void 0 === zs ? void 0 : zs.parentStyleSheet;
                  Es.onCssomSheetMutation(xs);
                  const {
                    id: Ds,
                    styleId: qs
                  } = et(xs, ks, Es.styleMirror);
                  if (Ds && -1 !== Ds || qs && -1 !== qs) {
                    const ss = dt(Cs.parentRule);
                    Os.queueMutation(xs, (() => ts({
                      id: Ds,
                      styleId: qs,
                      remove: {
                        property: hs
                      },
                      index: ss
                    })))
                  }
                  return ps
                }), "host")
              }), Wt((() => {
                Ps.CSSStyleDeclaration.prototype.setProperty = zs, Ps.CSSStyleDeclaration.prototype.removeProperty = hs
              }))
            }(ss, {
              win: ts,
              mutationQueue: Cs
            }))), ss.collectFonts && xs("font", (() => function(ss) {
              let {
                fontCb: Cs,
                doc: ts
              } = ss;
              const ks = ts.defaultView;
              if (!ks) return () => {};
              const os = [],
                Es = new WeakMap,
                Ps = ks.FontFace;
              ks.FontFace = function(ss, Cs, ts) {
                const ks = new Ps(ss, Cs, ts);
                return Es.set(ks, {
                  family: ss,
                  buffer: "string" != typeof Cs,
                  descriptors: ts,
                  fontSource: "string" == typeof Cs ? Cs : JSON.stringify(Array.from(new Uint8Array(Cs)))
                }), ks
              };
              const Os = Vs(ts.fonts, "add", (function(ss) {
                return function(ts) {
                  return setTimeout(Wt((() => {
                    const ss = Es.get(ts);
                    ss && (Cs(ss), Es.delete(ts))
                  })), 0), ss.apply(this, [ts])
                }
              }));
              return os.push((() => {
                ks.FontFace = Ps
              })), os.push(Os), Wt((() => {
                os.forEach((ss => ss()))
              }))
            }(ss)))
          }
          xs("selection", (() => function(ss) {
            const {
              doc: Cs,
              mirror: ts,
              blockClass: ks,
              blockSelector: os,
              selectionCb: Es
            } = ss;
            let Ps = !0;
            const Os = Wt((() => {
              const ss = Cs.getSelection();
              if (!ss || Ps && (null == ss ? void 0 : ss.isCollapsed)) return;
              Ps = ss.isCollapsed || !1;
              const Os = [],
                zs = ss.rangeCount || 0;
              for (let Cs = 0; zs > Cs; Cs++) {
                const {
                  startContainer: Es,
                  startOffset: Ps,
                  endContainer: zs,
                  endOffset: hs
                } = ss.getRangeAt(Cs);
                At(Es, ks, os, !0) || At(zs, ks, os, !0) || Os.push({
                  start: ts.getId(Es),
                  startOffset: Ps,
                  end: ts.getId(zs),
                  endOffset: hs
                })
              }
              Es({
                LT: Os
              })
            }));
            return Os(), Ot("selectionchange", Os)
          }(ss))), xs("customElement", (() => function(ss) {
            let {
              doc: Cs,
              customElementCb: ts
            } = ss;
            const ks = Cs.defaultView;
            return ks && ks.customElements ? Vs(ks.customElements, "define", (function(ss) {
              return function(Cs, ks, os) {
                try {
                  ts({
                    define: {
                      name: Cs
                    }
                  })
                } catch (ss) {
                  console.warn(`Custom element callback failed for ${Cs}`)
                }
                return ss.apply(this, [Cs, ks, os])
              }
            })) : () => {}
          }(ss)));
          for (const Cs of ss.plugins) xs(`plugin:${Cs.name}`, (() => Cs.observer(Cs.callback, ts, Cs.options)))
        } catch (ss) {
          try {
            Os()
          } catch (ss) {}
          throw ss
        }
        return Os
      }

      function sk(ss) {
        return void 0 !== window[ss]
      }

      function Ck(ss) {
        return Boolean(void 0 !== window[ss] && window[ss].prototype && "insertRule" in window[ss].prototype && "deleteRule" in window[ss].prototype)
      }
      var tk = class {
          constructor(ss) {
            PC(this, "generateIdFn", void 0), PC(this, "iframeRemoteIdToLocalIdMap", new WeakMap), PC(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = ss
          }
          getId(ss, Cs, ts, ks) {
            if (0 > Cs) return Cs;
            const os = ts || this.getRemoteIdToLocalIdMap(ss),
              Es = ks || this.getLocalIdToRemoteIdMap(ss);
            let Ps = os.get(Cs);
            return void 0 === Ps && (Ps = this.generateIdFn(), os.set(Cs, Ps), Es.set(Ps, Cs)), Ps
          }
          getIds(ss, Cs) {
            const ts = this.getRemoteIdToLocalIdMap(ss),
              ks = this.getLocalIdToRemoteIdMap(ss);
            return Cs.map((Cs => this.getId(ss, Cs, ts, ks)))
          }
          getRemoteId(ss, Cs, ts) {
            var ks;
            return "number" != typeof Cs || 0 > Cs ? Cs : null !== (ks = (ts || this.getLocalIdToRemoteIdMap(ss)).get(Cs)) && void 0 !== ks ? ks : -1
          }
          getRemoteIds(ss, Cs) {
            const ts = this.getLocalIdToRemoteIdMap(ss);
            return Cs.map((Cs => this.getRemoteId(ss, Cs, ts)))
          }
          reset(ss) {
            if (!ss) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(ss), this.iframeLocalIdToRemoteIdMap.delete(ss)
          }
          getRemoteIdToLocalIdMap(ss) {
            let Cs = this.iframeRemoteIdToLocalIdMap.get(ss);
            return Cs || (Cs = new Map, this.iframeRemoteIdToLocalIdMap.set(ss, Cs)), Cs
          }
          getLocalIdToRemoteIdMap(ss) {
            let Cs = this.iframeLocalIdToRemoteIdMap.get(ss);
            return Cs || (Cs = new Map, this.iframeLocalIdToRemoteIdMap.set(ss, Cs)), Cs
          }
        },
        kk = class {
          constructor(ss) {
            PC(this, "iframes", new WeakMap), PC(this, "crossOriginIframeMap", new WeakMap), PC(this, "crossOriginIframeMirror", new tk(UC)), PC(this, "crossOriginIframeStyleMirror", void 0), PC(this, "crossOriginIframeRootIdMap", new WeakMap), PC(this, "mirror", void 0), PC(this, "mutationCb", void 0), PC(this, "wrappedEmit", void 0), PC(this, "loadListener", void 0), PC(this, "pageHideListener", void 0), PC(this, "stylesheetManager", void 0), PC(this, "recordCrossOriginIframes", void 0), PC(this, "messageHandler", void 0), PC(this, "nestedIframeListeners", new Map), PC(this, "attachedWindows", new WeakMap), PC(this, "attachedDocuments", new WeakMap), PC(this, "attachedIframes", new Map), PC(this, "loadListenerDisposers", new WeakMap), PC(this, "iframeElementsById", new Map), PC(this, "pageHideHandlers", new WeakMap), this.mutationCb = ss.mutationCb, this.wrappedEmit = ss.wrappedEmit, this.stylesheetManager = ss.stylesheetManager, this.recordCrossOriginIframes = ss.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new tk(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ss.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(ss) {
            this.iframes.set(ss, !0), ss.contentWindow && this.crossOriginIframeMap.set(ss.contentWindow, ss)
          }
          registerLoadListenerDisposer(ss, Cs) {
            let ts = this.loadListenerDisposers.get(ss);
            ts || (ts = new Set, this.loadListenerDisposers.set(ss, ts)), ts.add(Cs);
            const ks = this.mirror.getId(ss); - 1 !== ks && this.iframeElementsById.set(ks, ss)
          }
          getIframeElementById(ss) {
            var Cs, ts, ks;
            return null !== (Cs = null !== (ts = null === (ks = this.attachedIframes.get(ss)) || void 0 === ks ? void 0 : ks.element) && void 0 !== ts ? ts : this.iframeElementsById.get(ss)) && void 0 !== Cs ? Cs : null
          }
          forgetIframeId(ss) {
            this.attachedIframes.delete(ss), this.iframeElementsById.delete(ss)
          }
          disposeLoadListeners(ss) {
            const Cs = this.loadListenerDisposers.get(ss);
            Cs && (Cs.forEach((ss => ht(ss))), this.loadListenerDisposers.delete(ss))
          }
          removePageHideListener(ss) {
            const Cs = this.pageHideHandlers.get(ss);
            Cs && (Cs.forEach((ss => {
              let {
                win: Cs,
                handler: ts
              } = ss;
              zt(Cs, "pagehide", ts)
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
          trackIframeContent(ss, Cs) {
            const ts = this.mirror.getId(ss);
            return this.attachedIframes.set(ts, {
              element: ss,
              content: Cs
            }), ts
          }
          attachIframe(ss, Cs) {
            var ts;
            const ks = this.trackIframeContent(ss, Cs);
            if (ss.contentDocument) {
              let Cs = this.attachedDocuments.get(ss);
              Cs || (Cs = new Set, this.attachedDocuments.set(ss, Cs)), Cs.add(ss.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: ks,
                nextId: null,
                node: Cs
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const os = ss.contentWindow;
            if (this.recordCrossOriginIframes && os && !this.nestedIframeListeners.has(os)) {
              const Cs = this.handleMessage.bind(this);
              ht((() => {
                os.addEventListener("message", Cs), this.nestedIframeListeners.set(os, Cs);
                let ts = this.attachedWindows.get(ss);
                ts || (ts = new Set, this.attachedWindows.set(ss, ts)), ts.add(os)
              }))
            }
            ht((() => {
              const Cs = ss.contentWindow;
              if (!Cs) return;
              let ts = this.pageHideHandlers.get(ss);
              if (ts)
                for (const ss of ts)
                  if (ss.win === Cs) return;
              const ks = () => {
                var Cs;
                null === (Cs = this.pageHideListener) || void 0 === Cs || Cs.call(this, ss), ss.contentDocument && this.mirror.removeNodeFromMap(ss.contentDocument)
              };
              Cs.addEventListener("pagehide", ks), ts || (ts = new Set, this.pageHideHandlers.set(ss, ts)), ts.add({
                win: Cs,
                handler: ks
              })
            })), null === (ts = this.loadListener) || void 0 === ts || ts.call(this, ss), ss.contentDocument && ss.contentDocument.adoptedStyleSheets && ss.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ss.contentDocument.adoptedStyleSheets, this.mirror.getId(ss.contentDocument))
          }
          handleMessage(ss) {
            const Cs = ss;
            if ("rrweb" !== Cs.data.type || Cs.origin !== Cs.data.origin) return;
            if (!ss.source) return;
            const ts = this.crossOriginIframeMap.get(ss.source);
            if (!ts) return;
            const ks = this.transformCrossOriginEvent(ts, Cs.data.event);
            ks && this.wrappedEmit(ks, Cs.data.isCheckout)
          }
          transformCrossOriginEvent(ss, Cs) {
            switch (Cs.type) {
              case Os.FullSnapshot: {
                this.crossOriginIframeMirror.reset(ss), this.crossOriginIframeStyleMirror.reset(ss), this.replaceIdOnNode(Cs.data.node, ss);
                const ts = Cs.data.node.id;
                return this.crossOriginIframeRootIdMap.set(ss, ts), this.patchRootIdOnNode(Cs.data.node, ts), this.trackIframeContent(ss, Cs.data.node), {
                  timestamp: Cs.timestamp,
                  type: Os.IncrementalSnapshot,
                  data: {
                    source: zs.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(ss),
                      nextId: null,
                      node: Cs.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case Os.Meta:
              case Os.Load:
              case Os.DomContentLoaded:
                return !1;
              case Os.Plugin:
                return Cs;
              case Os.Custom:
                return this.replaceIds(Cs.data.payload, ss, ["id", "parentId", "previousId", "nextId"]), Cs;
              case Os.IncrementalSnapshot:
                switch (Cs.data.source) {
                  case zs.Mutation:
                    return Cs.data.adds.forEach((Cs => {
                      this.replaceIds(Cs, ss, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Cs.node, ss);
                      const ts = this.crossOriginIframeRootIdMap.get(ss);
                      ts && this.patchRootIdOnNode(Cs.node, ts)
                    })), Cs.data.removes.forEach((Cs => {
                      this.replaceIds(Cs, ss, ["parentId", "id"])
                    })), Cs.data.attributes.forEach((Cs => {
                      this.replaceIds(Cs, ss, ["id"])
                    })), Cs.data.texts.forEach((Cs => {
                      this.replaceIds(Cs, ss, ["id"])
                    })), Cs;
                  case zs.Drag:
                  case zs.TouchMove:
                  case zs.MouseMove:
                    return Cs.data.positions.forEach((Cs => {
                      this.replaceIds(Cs, ss, ["id"])
                    })), Cs;
                  case zs.ViewportResize:
                    return !1;
                  case zs.MediaInteraction:
                  case zs.MouseInteraction:
                  case zs.Scroll:
                  case zs.CanvasMutation:
                  case zs.Input:
                    return this.replaceIds(Cs.data, ss, ["id"]), Cs;
                  case zs.StyleSheetRule:
                  case zs.StyleDeclaration:
                    return this.replaceIds(Cs.data, ss, ["id"]), this.replaceStyleIds(Cs.data, ss, ["styleId"]), Cs;
                  case zs.Font:
                    return Cs;
                  case zs.Selection:
                    return Cs.data.LT.forEach((Cs => {
                      this.replaceIds(Cs, ss, ["start", "end"])
                    })), Cs;
                  case zs.AdoptedStyleSheet:
                    var ts;
                    return this.replaceIds(Cs.data, ss, ["id"]), this.replaceStyleIds(Cs.data, ss, ["styleIds"]), null === (ts = Cs.data.styles) || void 0 === ts || ts.forEach((Cs => {
                      this.replaceStyleIds(Cs, ss, ["styleId"])
                    })), Cs
                }
            }
            return !1
          }
          replace(ss, Cs, ts, ks) {
            for (const os of ks)(Array.isArray(Cs[os]) || "number" == typeof Cs[os]) && (Cs[os] = Array.isArray(Cs[os]) ? ss.getIds(ts, Cs[os]) : ss.getId(ts, Cs[os]));
            return Cs
          }
          replaceIds(ss, Cs, ts) {
            return this.replace(this.crossOriginIframeMirror, ss, Cs, ts)
          }
          replaceStyleIds(ss, Cs, ts) {
            return this.replace(this.crossOriginIframeStyleMirror, ss, Cs, ts)
          }
          replaceIdOnNode(ss, Cs) {
            this.replaceIds(ss, Cs, ["id", "rootId"]), "childNodes" in ss && ss.childNodes.forEach((ss => {
              this.replaceIdOnNode(ss, Cs)
            }))
          }
          patchRootIdOnNode(ss, Cs) {
            ss.type === qs.Document || ss.rootId || (ss.rootId = Cs), "childNodes" in ss && ss.childNodes.forEach((ss => {
              this.patchRootIdOnNode(ss, Cs)
            }))
          }
          removeIframeById(ss) {
            const Cs = this.attachedIframes.get(ss),
              ts = (null == Cs ? void 0 : Cs.element) || this.iframeElementsById.get(ss) || this.mirror.RPs(ss);
            if (this.iframeElementsById.delete(ss), ts) {
              const ss = ts.contentWindow,
                Cs = this.attachedWindows.get(ts);
              Cs && (Cs.forEach((ss => {
                const Cs = this.nestedIframeListeners.get(ss);
                Cs && (zt(ss, "message", Cs), this.nestedIframeListeners.delete(ss)), this.crossOriginIframeMap.delete(ss)
              })), this.attachedWindows.delete(ts)), ss && this.nestedIframeListeners.has(ss) && (zt(ss, "message", this.nestedIframeListeners.get(ss)), this.nestedIframeListeners.delete(ss)), ss && this.crossOriginIframeMap.delete(ss), this.iframes.delete(ts), this.disposeLoadListeners(ts), this.removePageHideListener(ts);
              const ks = this.attachedDocuments.get(ts);
              ks && (ks.forEach((ss => {
                ht((() => this.mirror.removeNodeFromMap(ss)))
              })), ht((() => Jt(ts, ks))), this.attachedDocuments.delete(ts))
            }
            Cs && this.attachedIframes.delete(ss)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const ss = [];
            this.attachedIframes.forEach(((Cs, ts) => {
              this.mirror.has(ts) || ss.push(ts)
            })), ss.forEach((ss => this.removeIframeById(ss)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((ss, Cs) => {
              let {
                content: ts
              } = ss;
              this.mirror.has(Cs) ? this.mutationCb({
                adds: [{
                  parentId: Cs,
                  nextId: null,
                  node: ts
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(Cs)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && zt(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((ss, Cs) => {
              zt(Cs, "message", ss)
            })), this.nestedIframeListeners.clear();
            const ss = new Set;
            this.iframeElementsById.forEach((Cs => ss.add(Cs))), this.attachedIframes.forEach((Cs => {
              let {
                element: ts
              } = Cs;
              return ss.add(ts)
            })), ss.forEach((ss => {
              this.disposeLoadListeners(ss), this.removePageHideListener(ss)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        Ek = class {
          constructor(ss) {
            PC(this, "shadowDoms", new WeakSet), PC(this, "mutationCb", void 0), PC(this, "scrollCb", void 0), PC(this, "bypassOptions", void 0), PC(this, "mirror", void 0), PC(this, "restoreHandlers", []), this.mutationCb = ss.mutationCb, this.scrollCb = ss.scrollCb, this.bypassOptions = ss.bypassOptions, this.mirror = ss.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(ss, Cs) {
            var ts, os;
            if (!hC(ss)) return;
            if (this.shadowDoms.has(ss)) return;
            this.shadowDoms.add(ss);
            const Es = null !== (ts = null === (os = Gs.host(ss)) || void 0 === os ? void 0 : os.ownerDocument) && void 0 !== ts ? ts : Cs,
              {
                observer: Ps,
                buffer: Os
              } = Zt(ks(ks({}, this.bypassOptions), {}, {
                doc: Es,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), ss);
            this.restoreHandlers.push({
              doc: Es,
              handler() {
                Ps.disconnect(), Os.destroy(), Os.releaseCanvasManager();
                const ss = it.indexOf(Os); - 1 !== ss && it.splice(ss, 1)
              }
            }), this.restoreHandlers.push({
              doc: Es,
              handler: Qt(ks(ks({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: ss,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              ss.adoptedStyleSheets && ss.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ss.adoptedStyleSheets, this.mirror.getId(Gs.host(ss))), this.restoreHandlers.push({
                doc: Es,
                handler: Nt({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, ss)
              })
            }), 0)
          }
          observeAttachShadow(ss) {
            ht((() => {
              const Cs = ss.contentWindow,
                ts = ss.contentDocument;
              Cs && ts && this.patchAttachShadow(Cs.Element, ts)
            }))
          }
          patchAttachShadow(ss, Cs) {
            const ts = this;
            this.restoreHandlers.push({
              doc: Cs,
              handler: Vs(ss.prototype, "attachShadow", (function(ss) {
                return function(ks) {
                  const os = ss.call(this, ks),
                    Es = Gs.shadowRoot(this);
                  return Es && Bt(this) && ts.addShadowRoot(Es, Cs), os
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((ss => {
              let {
                handler: Cs
              } = ss;
              try {
                Cs()
              } catch (Cs) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(ss) {
            const Cs = [];
            for (const ts of this.restoreHandlers)
              if (ts.doc === ss) try {
                ts.handler()
              } catch (ss) {} else Cs.push(ts);
            this.restoreHandlers = Cs
          }
        },
        Pk = "skip-frame";

      function Ok(ss) {
        if ("object" != typeof ss || null === ss) return !1;
        const {
          x: Cs,
          y: ts,
          width: ks,
          height: os
        } = ss;
        return Number.isFinite(Cs) && Number.isFinite(ts) && Number.isFinite(ks) && Number.isFinite(os) && ks >= 0 && os >= 0
      }
      for (var zk = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", hk = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), pk = 0; 64 > pk; pk++) hk[zk.charCodeAt(pk)] = pk;
      var xk = function(ss) {
          var Cs, ts = new Uint8Array(ss),
            ks = ts.length,
            os = "";
          for (Cs = 0; ks > Cs; Cs += 3) os += zk[ts[Cs] >> 2], os += zk[(3 & ts[Cs]) << 4 | ts[Cs + 1] >> 4], os += zk[(15 & ts[Cs + 1]) << 2 | ts[Cs + 2] >> 6], os += zk[63 & ts[Cs + 2]];
          return ks % 3 == 2 ? os = os.substring(0, os.length - 1) + "=" : ks % 3 == 1 && (os = os.substring(0, os.length - 2) + "=="), os
        },
        Dk = !1,
        qk = new Map,
        fk = (ss, Cs, ts) => {
          if (!ss || !Mk(ss, Cs) && "object" != typeof ss) return;
          const ks = function(ss, Cs) {
            let ts = qk.get(ss);
            return ts || (ts = new Map, qk.set(ss, ts)), ts.has(Cs) || ts.set(Cs, []), ts.get(Cs)
          }(ts, ss.constructor.name);
          let os = ks.indexOf(ss);
          return -1 === os && (os = ks.length, ks.push(ss)), os
        };

      function Hk(ss, Cs, ts, ks) {
        if (ss instanceof Array) return ss.map((ss => Hk(ss, Cs, ts, ks)));
        if (null === ss) return ss;
        if (ss instanceof Float32Array || ss instanceof Float64Array || ss instanceof Int32Array || ss instanceof Uint32Array || ss instanceof Uint8Array || ss instanceof Uint16Array || ss instanceof Int16Array || ss instanceof Int8Array || ss instanceof Uint8ClampedArray) return {
          rr_type: ss.constructor.name,
          args: [Object.values(ss)]
        };
        if (ss instanceof ArrayBuffer) return {
          rr_type: ss.constructor.name,
          base64: xk(ss)
        };
        if (ss instanceof DataView) return {
          rr_type: ss.constructor.name,
          args: [Hk(ss.buffer, Cs, ts, ks), ss.byteOffset, ss.byteLength]
        };
        if (ss instanceof HTMLImageElement) {
          const Cs = ss.constructor.name,
            {
              src: ts
            } = ss;
          return {
            rr_type: Cs,
            src: ts
          }
        }
        if (ss instanceof HTMLCanvasElement) {
          const Cs = "HTMLImageElement";
          let ts;
          try {
            ts = ss.toDataURL(ks.type, ks.quality)
          } catch (ss) {
            throw function(ss) {
              "SecurityError" === (null == ss ? void 0 : ss.name) ? Dk || (Dk = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", ss)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", ss)
            }(ss), ss
          }
          return {
            rr_type: Cs,
            src: ts
          }
        }
        return ss instanceof ImageData ? {
          rr_type: ss.constructor.name,
          args: [Hk(ss.data, Cs, ts, ks), ss.width, ss.height]
        } : Mk(ss, Cs) || "object" == typeof ss ? {
          rr_type: ss.constructor.name,
          index: fk(ss, Cs, ts)
        } : ss
      }
      var Tk = (ss, Cs, ts, ks) => ss.map((ss => Hk(ss, Cs, ts, ks))),
        Mk = (ss, Cs) => {
          const ts = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ss => "function" == typeof Cs[ss]));
          return Boolean(ts.find((ts => ss instanceof Cs[ts])))
        },
        wk = ["webgl", "webgl2"];

      function Xk(ss) {
        return "nodeType" in ss
      }

      function Ak(ss, Cs, ts, os) {
        const Es = [];
        try {
          if (os) {
            const os = function(ss, Cs, ts) {
              const os = ss.GPUCanvasContext;
              if ((null == os ? void 0 : os.prototype) && "function" == typeof os.prototype.configure) return Vs(os.prototype, "configure", (function(os) {
                return function(Es) {
                  const Ps = function(ss) {
                    const {
                      canvas: Cs
                    } = ss;
                    return Cs && "object" == typeof Cs ? Cs : null
                  }(this);
                  if (!Ps || Xk(Ps) && At(Ps, Cs, ts, !0)) return os.call(this, Es);
                  Xk(Ps) && !("__context" in Ps) && (Ps.__context = "webgpu");
                  const Os = function(ss) {
                    const Cs = ss.GPUTextureUsage;
                    return Cs ? Cs.COPY_SRC | Cs.RENDER_ATTACHMENT : null
                  }(ss);
                  return os.call(this, null !== Os && Es ? ks(ks({}, Es), {}, {
                    usage: "number" == typeof Es.usage ? Es.usage | Os : Os
                  }) : Es)
                }
              }))
            }(ss, Cs, ts);
            os && Es.push(os)
          }
          const Ps = Vs(ss.HTMLCanvasElement.prototype, "getContext", (function(ss) {
            return function(ks) {
              const Es = function(ss) {
                return "experimental-webgl" === ss ? "webgl" : ss
              }(ks);
              for (var Ps = arguments.length, Os = new Array(Ps > 1 ? Ps - 1 : 0), zs = 1; zs < Ps; zs++) Os[zs - 1] = arguments[zs];
              if (!At(this, Cs, ts, !0) && ("__context" in this || (this.__context = Es), os && wk.includes(Es)))
                if (Os[0] && "object" == typeof Os[0]) {
                  const ss = Os[0];
                  ss.preserveDrawingBuffer || (ss.preserveDrawingBuffer = !0)
                } else Os.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return ss.apply(this, [ks, ...Os])
            }
          }));
          Es.push(Ps)
        } catch (ss) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          Es.forEach((ss => ss()))
        }
      }

      function Sk(ss, Cs, ts, ks, os, Es, Ps) {
        const Os = [],
          zs = Object.getOwnPropertyNames(ss);
        for (const hs of zs)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(hs)) try {
            if ("function" != typeof ss[hs]) continue;
            const zs = Vs(ss, hs, (function(ss) {
              return function() {
                for (var Os = arguments.length, zs = new Array(Os), ps = 0; ps < Os; ps++) zs[ps] = arguments[ps];
                const xs = ss.apply(this, zs);
                if (fk(xs, Es, this), this.canvas && "tagName" in this.canvas && !At(this.canvas, ks, os, !0)) {
                  let ks;
                  try {
                    ks = Tk(zs, Es, this, Ps)
                  } catch (ss) {}
                  ks && ts(this.canvas, {
                    type: Cs,
                    property: hs,
                    args: ks
                  })
                }
                return xs
              }
            }));
            Os.push(zs)
          } catch (Es) {
            const Ps = ft(ss, hs, {
              set(ss) {
                this.canvas && "tagName" in this.canvas && !At(this.canvas, ks, os, !0) && ts(this.canvas, {
                  type: Cs,
                  property: hs,
                  args: [ss],
                  setter: !0
                })
              }
            });
            Os.push(Ps)
          }
        return Os
      }
      var uk = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        nk = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", uk], {
          type: "text/javascript;charset=utf-8"
        });

      function vk(ss) {
        let Cs;
        try {
          if (Cs = nk && (self.URL || self.webkitURL).createObjectURL(nk), !Cs) throw "";
          const ts = new Worker(Cs, {
            name: null == ss ? void 0 : ss.name
          });
          return ts.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(Cs)
          })), ts
        } catch (Cs) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(uk), {
            name: null == ss ? void 0 : ss.name
          })
        }
      }
      var lk = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function Vk(ss) {
        for (var Cs = arguments.length, ts = new Array(Cs > 1 ? Cs - 1 : 0), ks = 1; ks < Cs; ks++) ts[ks - 1] = arguments[ks];
        console.warn(`[replay] canvas capture: ${ss}`, ...ts)
      }
      var Gk, ak, Fk, Bk = class {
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
            PC(this, "pendingCanvasMutations", new Map), PC(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), PC(this, "mirror", void 0), PC(this, "mutationCb", void 0), PC(this, "resetObservers", void 0), PC(this, "frozen", !1), PC(this, "locked", !1), PC(this, "rafIdTimestamp", null), PC(this, "rafIdFlush", null), PC(this, "refCount", 0), PC(this, "torndown", !1), PC(this, "resetFrameDedup", null), PC(this, "processMutation", ((ss, Cs) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ss) || this.pendingCanvasMutations.set(ss, []), this.pendingCanvasMutations.get(ss).push(Cs)
            }));
            const {
              sampling: Cs = "all",
              win: ts,
              blockClass: ks,
              blockSelector: os,
              recordCanvas: Es,
              dataURLOptions: Ps,
              resolutionScale: Os,
              canvasMasking: zs
            } = ss;
            this.mutationCb = ss.mutationCb, this.mirror = ss.mirror, Es && "all" === Cs && this.initCanvasMutationObserver(ts, ks, os, Ps), Es && "number" == typeof Cs && this.initCanvasFPSObserver(Cs, ts, ks, os, {
              dataURLOptions: Ps,
              resolutionScale: Os,
              canvasMasking: zs
            })
          }
          initCanvasFPSObserver(ss, Cs, ts, ks, os) {
            var Ps = this;
            if (!("OffscreenCanvas" in Cs)) return void Vk("disabled because this browser does not support OffscreenCanvas");
            const Os = "number" == typeof os.resolutionScale && Number.isFinite(os.resolutionScale) ? Math.min(1, Math.max(.1, os.resolutionScale)) : 1,
              zs = Ak(Cs, ts, ks, !0),
              hs = new Map;
            let ps;
            try {
              ps = new vk
            } catch (ss) {
              return Vk(`disabled because the encode worker did not start. ${lk}`, ss), void zs()
            }
            let Ds = !1;
            ps.onerror = ss => {
              var Cs;
              Ds = !0, Vk(`stopped because the encode worker failed. ${lk}`, ss), cancelAnimationFrame(Ts), null === (Cs = ps.terminate) || void 0 === Cs || Cs.call(ps), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              ps.postMessage({
                resetFrameDedup: !0
              })
            }, ps.onmessage = ss => {
              const {
                id: Cs
              } = ss.data;
              if (hs.set(Cs, !1), !("base64" in ss.data)) return;
              const {
                base64: ts,
                type: ks,
                displayWidth: os,
                displayHeight: Es
              } = ss.data;
              this.mutationCb({
                id: Cs,
                type: xs["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, os, Es]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: ts
                      }],
                      type: ks
                    }]
                  }, 0, 0, os, Es]
                }],
                displayWidth: os,
                displayHeight: Es
              })
            };
            let qs = !1,
              fs = !1;
            const Hs = 1e3 / ss;
            let Ts, Ms = 0;
            const ws = ss => {
              var zs;
              Ds || (Ms && Hs > ss - Ms || (Ms = ss, (() => {
                const ss = [],
                  os = Cs => {
                    try {
                      Cs.querySelectorAll("canvas").forEach((Cs => {
                        At(Cs, ts, ks, !0) || ss.push(Cs)
                      })), Cs.querySelectorAll("*").forEach((ss => {
                        ss.shadowRoot && os(ss.shadowRoot)
                      }))
                    } catch (ss) {}
                  };
                return os(Cs.document), ss
              })().forEach((zs = Es((function*(ss) {
                const Cs = Ps.mirror.getId(ss);
                if (-1 !== Cs && !hs.get(Cs) && 0 !== ss.width && 0 !== ss.height) {
                  hs.set(Cs, !0);
                  try {
                    if (["webgl", "webgl2"].includes(ss.__context)) {
                      var ts, ks;
                      const os = ss.getContext(ss.__context);
                      if (null == os || null === (ts = os.isContextLost) || void 0 === ts ? void 0 : ts.call(os)) return void hs.set(Cs, !1);
                      !1 === (null == os || null === (ks = os.getContextAttributes()) || void 0 === ks ? void 0 : ks.preserveDrawingBuffer) && os.clear(os.COLOR_BUFFER_BIT)
                    }
                    const Es = ss.clientWidth || ss.width,
                      Ps = ss.clientHeight || ss.height,
                      zs = Math.max(1, Math.round(Es * Os)),
                      xs = Math.max(1, Math.round(Ps * Os)),
                      Ds = function(ss, Cs, ts, ks, os, Es) {
                        if (!ss || "function" != typeof ss.regionsFn) return;
                        let Ps;
                        try {
                          Ps = ss.regionsFn(Cs)
                        } catch (ss) {
                          return Pk
                        }
                        if (void 0 === Ps) return;
                        if (!Array.isArray(Ps) || !Ps.every(Ok)) return Pk;
                        const Os = ts / os,
                          zs = ks / Es;
                        return Ps.filter((ss => ss.width > 0 && ss.height > 0)).map((ss => {
                          const Cs = Math.floor(ss.x * Os),
                            ts = Math.floor(ss.y * zs);
                          return {
                            x: Cs,
                            y: ts,
                            width: Math.ceil((ss.x + ss.width) * Os) - Cs,
                            height: Math.ceil((ss.y + ss.height) * zs) - ts
                          }
                        }))
                      }(os.canvasMasking, ss, zs, xs, Es, Ps);
                    if ("skip-frame" === Ds) return qs || (qs = !0, Vk("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void hs.set(Cs, !1);
                    const fs = yield createImageBitmap(ss, 1 > Os ? {
                      resizeWidth: zs,
                      resizeHeight: xs,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: zs,
                      resizeHeight: xs
                    });
                    ps.postMessage({
                      id: Cs,
                      bitmap: fs,
                      width: zs,
                      height: xs,
                      displayWidth: Es,
                      displayHeight: Ps,
                      dataURLOptions: os.dataURLOptions,
                      maskRegions: Ds
                    }, [fs])
                  } catch (ss) {
                    fs || (fs = !0, Vk("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", ss)), hs.set(Cs, !1)
                  }
                }
              })), function(ss) {
                return zs.apply(this, arguments)
              }))), Ts = requestAnimationFrame(ws))
            };
            Ts = requestAnimationFrame(ws), this.resetObservers = () => {
              var ss;
              zs(), cancelAnimationFrame(Ts), null === (ss = ps.terminate) || void 0 === ss || ss.call(ps), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(ss, Cs, ts, ks) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const os = Ak(ss, Cs, ts, !1),
              Es = function(ss, Cs, ts, ks, os) {
                const Es = [],
                  Ps = Object.getOwnPropertyNames(Cs.CanvasRenderingContext2D.prototype);
                for (const Os of Ps) try {
                  if ("function" != typeof Cs.CanvasRenderingContext2D.prototype[Os]) continue;
                  const Ps = Vs(Cs.CanvasRenderingContext2D.prototype, Os, (function(Es) {
                    return function() {
                      for (var Ps = arguments.length, zs = new Array(Ps), hs = 0; hs < Ps; hs++) zs[hs] = arguments[hs];
                      return At(this.canvas, ts, ks, !0) || setTimeout((() => {
                        let ts;
                        try {
                          ts = Tk(zs, Cs, this, os)
                        } catch (ss) {
                          return
                        }
                        ss(this.canvas, {
                          type: xs["2D"],
                          property: Os,
                          args: ts
                        })
                      }), 0), Es.apply(this, zs)
                    }
                  }));
                  Es.push(Ps)
                } catch (os) {
                  const Ps = ft(Cs.CanvasRenderingContext2D.prototype, Os, {
                    set(Cs) {
                      At(this.canvas, ts, ks, !0) || ss(this.canvas, {
                        type: xs["2D"],
                        property: Os,
                        args: [Cs],
                        setter: !0
                      })
                    }
                  });
                  Es.push(Ps)
                }
                return () => {
                  Es.forEach((ss => ss()))
                }
              }(this.processMutation.bind(this), ss, Cs, ts, ks),
              Ps = function(ss, Cs, ts, ks, os) {
                const Es = [];
                return void 0 !== Cs.WebGLRenderingContext && Es.push(...Sk(Cs.WebGLRenderingContext.prototype, xs.WebGL, ss, ts, ks, Cs, os)), void 0 !== Cs.WebGL2RenderingContext && Es.push(...Sk(Cs.WebGL2RenderingContext.prototype, xs.WebGL2, ss, ts, ks, Cs, os)), () => {
                  Es.forEach((ss => ss()))
                }
              }(this.processMutation.bind(this), ss, Cs, ts, ks);
            this.resetObservers = () => {
              os(), Es(), Ps()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const ss = Cs => {
              this.rafStamps.latestId = Cs, this.rafIdTimestamp = requestAnimationFrame(ss)
            };
            this.rafIdTimestamp = requestAnimationFrame(ss)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((ss, Cs) => {
              const ts = this.mirror.getId(Cs);
              this.flushPendingCanvasMutationFor(Cs, ts)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(ss, Cs) {
            if (this.frozen || this.locked) return;
            const ts = this.pendingCanvasMutations.get(ss);
            if (!ts || -1 === Cs) return;
            const ks = ts.map((ss => function(ss, Cs) {
                if (null == ss) return {};
                var ts, ks, os = function(ss, Cs) {
                  if (null == ss) return {};
                  var ts = {};
                  for (var ks in ss)
                    if ({}.hasOwnProperty.call(ss, ks)) {
                      if (Cs.includes(ks)) continue;
                      ts[ks] = ss[ks]
                    } return ts
                }(ss, Cs);
                if (Object.getOwnPropertySymbols) {
                  var Es = Object.getOwnPropertySymbols(ss);
                  for (ks = 0; Es.length > ks; ks++) Cs.includes(ts = Es[ks]) || {}.propertyIsEnumerable.call(ss, ts) && (os[ts] = ss[ts])
                }
                return os
              }(ss, Ps))),
              {
                type: os
              } = ts[0];
            this.mutationCb({
              id: Cs,
              type: os,
              commands: ks
            }), this.pendingCanvasMutations.delete(ss)
          }
        },
        bk = class {
          constructor(ss) {
            var Cs;
            PC(this, "trackedLinkElements", new WeakSet), PC(this, "pendingDeferredSheets", new Set), PC(this, "mutationCb", void 0), PC(this, "adoptedStyleSheetCb", void 0), PC(this, "maskAllElementAttributes", void 0), PC(this, "maskAttributeFn", void 0), PC(this, "styleMirror", new Gt), this.mutationCb = ss.mutationCb, this.adoptedStyleSheetCb = ss.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (Cs = ss.maskAllElementAttributes) && void 0 !== Cs && Cs, this.maskAttributeFn = ss.maskAttributeFn
          }
          attachLinkElement(ss, Cs) {
            "_cssText" in Cs.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Cs.id,
                attributes: Cs.attributes
              }]
            }), this.trackLinkElement(ss)
          }
          beginDeferredLinkInlining(ss, Cs) {
            if (-1 === Cs || !ss.isConnected) return null;
            let ts = null,
              ks = null;
            try {
              ks = ss.sheet, ks && (ts = function(ss) {
                const Cs = [];
                let ts = !1,
                  ks = null;
                const os = new Map;

                function Es(ss) {
                  const os = Cs.pop();
                  if ("group" === os.kind) {
                    if (null === ss) {
                      for (; Cs.length > 0 && "group" === Cs[Cs.length - 1].kind;) Cs.pop();
                      return void Es(null)
                    }
                    const ts = Cs[Cs.length - 1];
                    return ts.parts.push(ss), void(ts.index += 1)
                  }
                  if (!os.importRule) return ts = !0, void(ks = ss);
                  Ps(Cs[Cs.length - 1], os.importRule, ss)
                }

                function Ps(ss, Cs, ts) {
                  try {
                    let os;
                    try {
                      os = ts || xC(Cs)
                    } catch (ss) {
                      os = Cs.cssText
                    }
                    try {
                      var ks;
                      os && (null === (ks = Cs.styleSheet) || void 0 === ks ? void 0 : ks.href) && (os = bC(os, Cs.styleSheet.href))
                    } catch (ss) {}
                    os && ss.parts.push(os), ss.index += 1
                  } catch (ss) {
                    Es(null)
                  }
                }

                function Os(ss) {
                  const ts = ss.rules[ss.index];
                  if ("sheet" === ss.kind && TC(ts)) {
                    const ks = os.get(ts);
                    return null === ks ? (ss.parts.push(ts.cssText), void(ss.index += 1)) : ks ? void Cs.push({
                      kind: "sheet",
                      sheet: ks.sheet,
                      rules: ks.rules,
                      sheetHref: ks.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: ts
                    }) : void Ps(ss, ts, null)
                  }
                  if (function(ss, ts) {
                      try {
                        const ks = function(ss) {
                          const Cs = ss;
                          if (!Cs.cssRules || 0 === Cs.cssRules.length) return null;
                          if (Cs.media && "string" == typeof Cs.media.mediaText) return `@media ${Cs.media.mediaText} {`;
                          if (MC(ss)) {
                            if ("number" == typeof Cs.type && 1 !== Cs.type) return null;
                            const ts = Cs.style ? Cs.style.cssText : "";
                            return `${ss.selectorText} {${ts?" "+ts:""}`
                          }
                          if ("containerName" in Cs) return "string" != typeof Cs.containerQuery || Cs.containerName && !wC.test(Cs.containerName) ? null : `@container ${Cs.containerName?`${Cs.containerName} `:""}${Cs.containerQuery} {`;
                          if ("string" == typeof Cs.conditionText) {
                            let ks = "";
                            try {
                              var ts;
                              ks = (null === (ts = ss.constructor) || void 0 === ts ? void 0 : ts.name) || ""
                            } catch (ss) {
                              return null
                            }
                            return "" === ks || "Object" === ks || "CSSSupportsRule" === ks ? `@supports ${Cs.conditionText} {` : null
                          }
                          return "string" == typeof Cs.name ? "keyText" in Cs.cssRules[0] ? wC.test(Cs.name) ? `@keyframes ${Cs.name} {` : null : "" === Cs.name ? "@layer {" : XC.test(Cs.name) ? `@layer ${Cs.name} {` : null : null
                        }(ss);
                        if (null === ks) return !1;
                        const os = ts.sheetHref;
                        return Cs.push({
                          kind: "group",
                          rules: Array.from(ss.cssRules),
                          sheetHref: os,
                          index: 0,
                          parts: [],
                          prelude: os ? bC(ks, os) : ks,
                          fixColons: "sheet" === ts.kind && MC(ss) && ss.selectorText.includes(":")
                        }), !0
                      } catch (ss) {
                        return !1
                      }
                    }(ts, ss)) return;
                  let ks = ts.cssText;
                  "sheet" === ss.kind && MC(ts) && ts.selectorText.includes(":") && (ks = HC(ks)), ss.parts.push(ss.sheetHref ? bC(ks, ss.sheetHref) : ks), ss.index += 1
                }
                return function(ss) {
                  try {
                    const ts = ss.rules || ss.cssRules;
                    if (!ts) return !1;
                    Ns(ts);
                    let ks = ss.href;
                    !ks && ss.ownerNode && (ks = ss.ownerNode.baseURI);
                    const Es = Array.from(ts);
                    return Cs.push({
                        kind: "sheet",
                        sheet: ss,
                        rules: Es,
                        sheetHref: ks,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(ss, Cs) {
                        const ts = [{
                          sheet: Cs,
                          rules: ss,
                          index: 0
                        }];
                        for (; ts.length > 0;) {
                          const Cs = ts[ts.length - 1];
                          if (Cs.index >= Cs.rules.length) {
                            ts.pop();
                            continue
                          }
                          const ks = Cs.rules[Cs.index];
                          if (Cs.index += 1, !TC(ks) || os.has(ks)) continue;
                          let Es = null;
                          try {
                            Es = ks.styleSheet
                          } catch (ss) {
                            os.set(ks, null);
                            continue
                          }
                          if (Es && !ts.some((ss => ss.sheet === Es))) try {
                            const ss = Es.rules || Es.cssRules;
                            if (!ss) continue;
                            Ns(ss);
                            let Cs = Es.href;
                            !Cs && Es.ownerNode && (Cs = Es.ownerNode.baseURI);
                            const Ps = Array.from(ss);
                            os.set(ks, {
                              sheet: Es,
                              rules: Ps,
                              sheetHref: Cs
                            }), ts.push({
                              sheet: Es,
                              rules: Ps,
                              index: 0
                            })
                          } catch (ss) {}
                        }
                      }(Es, ss), !0
                  } catch (ss) {
                    return !1
                  }
                }(ss) || (ts = !0), {
                  advance(ss) {
                    if (ts) return !0;
                    const os = as();
                    let Ps = ss > 0 ? ss : 1;
                    try {
                      for (; !ts && Ps > 0;) {
                        const ts = Cs[Cs.length - 1];
                        if (ts.index >= ts.rules.length) {
                          let Cs = null;
                          try {
                            if ("group" === ts.kind) {
                              const ss = ts.prelude + ts.parts.join("") + "}";
                              Cs = ts.fixColons ? HC(ss) : ss
                            } else Cs = pC(ts.parts.join(""))
                          } catch (ss) {}
                          Es(Cs)
                        } else {
                          Ps -= 1;
                          try {
                            Os(ts)
                          } catch (ss) {
                            Es(null)
                          }
                        }
                      }
                    } catch (ss) {
                      ts = !0, ks = null
                    } finally {
                      sC(as() - os)
                    }
                    return ts
                  },
                  text: () => ts ? ks : null,
                  remainingRules() {
                    if (ts) return 0;
                    let ss = 0;
                    for (const ts of Cs) ss += ts.rules.length - ts.index;
                    return ss
                  }
                }
              }(ks))
            } catch (ss) {}
            if (!ts || !ks) return kC(), null;
            const os = ts;
            let Es = !1;
            const Ps = {
              sheet: ks,
              invalidate() {
                Es = !0
              }
            };
            this.pendingDeferredSheets.add(Ps);
            let Os = !1;
            return {
              advance: ts => {
                if (Os) return !0;
                const zs = as(),
                  hs = cs();
                let ps = !0;
                try {
                  if (Es) return Os = !0, kC(), !0;
                  if (!os.advance(ts)) return ps = !1, !1;
                  Os = !0;
                  const Ps = os.text();
                  if (!ss.isConnected) return !0;
                  let zs = null;
                  try {
                    zs = ss.sheet
                  } catch (ss) {}
                  return zs !== ks ? (kC(), !0) : Ps ? (this.emitCssTextMutation(ss, Cs, Ps), !0) : (kC(), !0)
                } finally {
                  ps && this.pendingDeferredSheets.delete(Ps), Ks(xs = as() - zs, null != (Ds = hs) ? Ds : Fs) || (Is.totalMs += xs, xs > Is.slowestSliceMs && (Is.slowestSliceMs = xs))
                }
                var xs, Ds
              },
              remainingRules: () => os.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(Ps)
              }
            }
          }
          onCssomSheetMutation(ss) {
            if (ss && 0 !== this.pendingDeferredSheets.size)
              for (const Cs of this.pendingDeferredSheets) Cs.sheet === ss && (this.pendingDeferredSheets.delete(Cs), Cs.invalidate())
          }
          inlineDeferredLinkElement(ss, Cs) {
            var ts;
            null === (ts = this.beginDeferredLinkInlining(ss, Cs)) || void 0 === ts || ts.advance(1 / 0)
          }
          emitCssTextMutation(ss, Cs, ts) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Cs,
                attributes: {
                  _cssText: vC({
                    element: ss,
                    name: "_cssText",
                    value: ts,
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
          adoptStyleSheets(ss, Cs) {
            if (0 === ss.length) return;
            const ts = {
                id: Cs,
                styleIds: []
              },
              ks = [];
            for (const os of ss) {
              let ss;
              if (this.styleMirror.has(os)) ss = this.styleMirror.getId(os);
              else {
                const Cs = this.styleMirror.add(os);
                ss = Cs;
                const ts = as();
                try {
                  ms((() => {
                    try {
                      const ss = os.rules || os.cssRules;
                      ss && Ns(ss)
                    } catch (ss) {}
                    ks.push({
                      styleId: Cs,
                      rules: Array.from(os.rules || CSSRule, ((ss, Cs) => ({
                        rule: fC(ss, os.href),
                        index: Cs
                      })))
                    })
                  }))
                } finally {
                  sC(as() - ts)
                }
              }
              ts.styleIds.push(ss)
            }
            ks.length > 0 && (ts.styles = ks), this.adoptedStyleSheetCb(ts)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), jC.forEach((ss => ss.abort())), jC.clear()
          }
          trackStylesheetInLinkElement(ss) {}
        },
        ck = class {
          constructor() {
            PC(this, "nodeMap", new WeakMap), PC(this, "active", !1)
          }
          inOtherBuffer(ss, Cs) {
            const ts = this.nodeMap.get(ss);
            return ts && Array.from(ts).some((ss => ss !== Cs))
          }
          add(ss, Cs) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(ss, (this.nodeMap.get(ss) || new Set).add(Cs))
          }
          destroy() {}
        },
        Kk = !1;
      try {
        if (2 !== Array.from([1], (ss => 2 * ss))[0]) {
          var Rk;
          const ss = document.createElement("iframe");
          document.body.appendChild(ss), Array.from = (null === (Rk = ss.contentWindow) || void 0 === Rk ? void 0 : Rk.Array.from) || Array.from, document.body.removeChild(ss)
        }
      } catch (ss) {
        console.debug("Unable to override Array.from", ss)
      }
      var Lk = new AC,
        gk = new Set([zs.Mutation, zs.MediaInteraction, zs.StyleSheetRule, zs.CanvasMutation, zs.Font, zs.Log, zs.StyleDeclaration, zs.AdoptedStyleSheet]);

      function Uk(ss) {
        const Cs = window;
        if ("function" == typeof Cs.requestIdleCallback) {
          const ts = Cs.requestIdleCallback(ss, {
            timeout: 2e3
          });
          return {
            cancel() {
              var ss;
              return null === (ss = Cs.cancelIdleCallback) || void 0 === ss ? void 0 : ss.call(Cs, ts)
            }
          }
        }
        const ts = setTimeout(ss, 250);
        return {
          cancel: () => clearTimeout(ts)
        }
      }

      function yk() {
        let ss, Cs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          ts = !1,
          os = !1;
        const {
          emit: Es,
          checkoutEveryNms: Ps,
          checkoutEveryNth: hs,
          blockClass: ps = "rr-block",
          blockSelector: xs = null,
          ignoreClass: Ds = "rr-ignore",
          ignoreSelector: qs = null,
          maskTextClass: fs = "rr-mask",
          maskTextSelector: Hs = null,
          inlineStylesheet: Ts = !0,
          inlineStylesheetBudgetRules: Ms,
          maskAllInputs: ws,
          maskInputOptions: Xs,
          slimDOMOptions: As,
          maskInputFn: Ss,
          maskTextFn: us,
          maskAllElementAttributes: ns = !1,
          maskAttributeFn: vs,
          hooks: ls,
          packFn: Vs,
          sampling: as = {},
          dataURLOptions: Fs = {},
          canvasResolutionScale: Bs,
          canvasMasking: cs,
          mousemoveWait: Ks,
          recordDOM: Rs = !0,
          recordCanvas: Ls = !1,
          recordCrossOriginIframes: gs = !1,
          recordAfter: Us = ("DOMContentLoaded" === Cs.recordAfter ? Cs.recordAfter : "load"),
          userTriggeredOnInput: ys = !1,
          collectFonts: Ws = !1,
          inlineImages: is = !1,
          plugins: rs,
          keepIframeSrcFn: Zs = () => !1,
          ignoreCSSAttributes: Qs = new Set([]),
          attributeFilter: Is,
          errorHandler: es
        } = Cs;
        ! function(ss) {
          ct = ss
        }(es);
        const Ns = ks({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, Fs),
          ms = !gs || window.parent === window;
        let sC = !1;
        if (!ms) try {
          window.parent.document && (sC = !1)
        } catch (Cs) {
          sC = !0
        }
        if (ms && !Es) throw new Error("emit function is required");
        if (!ms && !sC) return () => {};
        void 0 !== Ks && void 0 === as.mousemove && (as.mousemove = Ks), Lk.reset();
        const CC = !0 === ws ? {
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
          } : void 0 !== Xs ? Xs : {
            password: !0
          },
          kC = Et(void 0 !== As && As);
        let EC;
        ! function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in ss && !ss.NodeList.prototype.forEach && (ss.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in ss && !ss.DOMTokenList.prototype.forEach && (ss.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let PC = 0;
        const OC = new Map;
        let zC, hC;
        const pC = ss => {
          for (const Cs of rs || []) Cs.eventProcessor && (ss = Cs.eventProcessor(ss));
          return Vs && !sC && (ss = Vs(ss)), ss
        };
        Gk = (ss, Cs) => {
          var ts;
          const ks = ss;
          if (ks.timestamp = Ht(), !(null === (ts = it[0]) || void 0 === ts ? void 0 : ts.isFrozen()) || ks.type === Os.FullSnapshot || ks.type === Os.IncrementalSnapshot && gk.has(ks.data.source) || it.forEach((ss => ss.unfreeze())), ms) null == Es || Es(pC(ks), Cs);
          else if (sC) {
            const ss = {
              type: "rrweb",
              event: pC(ks),
              origin: window.location.origin,
              isCheckout: Cs
            };
            window.parent.postMessage(ss, "*")
          }
          if (ks.type === Os.FullSnapshot) EC = ks, PC = 0;
          else if (ks.type === Os.IncrementalSnapshot) {
            if (ks.data.source === zs.Mutation && ks.data.isAttachIframe) return;
            PC++, (hs && PC >= hs || Ps && ks.timestamp - EC.timestamp > Ps) && ak(!0)
          }
        };
        const xC = ss => {
            if (ss.removes && ss.removes.length > 0) {
              const Cs = ss.adds.length > 0 ? new Set(ss.adds.map((ss => ss.node.id))) : null,
                ts = new Set;
              if (ss.adds.length > 0)
                for (const ks of ss.adds) {
                  const ss = Lk.RPs(ks.node.id);
                  ss && "IFRAME" === ss.nodeName && ts.add(ss)
                }
              ss.removes.forEach((ss => {
                let {
                  id: ks
                } = ss;
                if (Cs && Cs.has(ks)) return;
                const os = HC.getIframeElementById(ks);
                os && ts.has(os) ? HC.forgetIframeId(ks) : (null == zC || zC(ks), HC.removeIframeById(ks))
              })), null == hC || hC(), HC.cleanupDetachedIframes()
            }
            Gk({
              type: Os.IncrementalSnapshot,
              data: ks({
                source: zs.Mutation
              }, ss)
            })
          },
          DC = ss => Gk({
            type: Os.IncrementalSnapshot,
            data: ks({
              source: zs.Scroll
            }, ss)
          }),
          qC = ss => Gk({
            type: Os.IncrementalSnapshot,
            data: ks({
              source: zs.CanvasMutation
            }, ss)
          }),
          fC = new bk({
            mutationCb: xC,
            adoptedStyleSheetCb: ss => Gk({
              type: Os.IncrementalSnapshot,
              data: ks({
                source: zs.AdoptedStyleSheet
              }, ss)
            }),
            maskAllElementAttributes: ns,
            maskAttributeFn: vs
          }),
          HC = new kk({
            mirror: Lk,
            mutationCb: xC,
            stylesheetManager: fC,
            recordCrossOriginIframes: gs,
            wrappedEmit: Gk
          });
        for (const ks of rs || []) ks.getMirror && ks.getMirror({
          nodeMirror: Lk,
          crossOriginIframeMirror: HC.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: HC.crossOriginIframeStyleMirror
        });
        const TC = new ck,
          MC = null == cs ? void 0 : cs.configured;
        Fk = new Bk({
          recordCanvas: Ls,
          mutationCb: qC,
          win: window,
          blockClass: ps,
          blockSelector: xs,
          mirror: Lk,
          sampling: as.canvas,
          dataURLOptions: Ns,
          resolutionScale: Bs,
          canvasMasking: cs
        });
        const wC = new Ek({
          mutationCb: xC,
          scrollCb: DC,
          bypassOptions: {
            blockClass: ps,
            blockSelector: xs,
            maskTextClass: fs,
            maskTextSelector: Hs,
            inlineStylesheet: Ts,
            maskInputOptions: CC,
            dataURLOptions: Ns,
            maskTextFn: us,
            maskInputFn: Ss,
            maskAllElementAttributes: ns,
            maskAttributeFn: vs,
            recordCanvas: Ls,
            canvasMaskingConfigured: MC,
            inlineImages: is,
            sampling: as,
            slimDOMOptions: kC,
            iframeManager: HC,
            stylesheetManager: fC,
            canvasManager: Fk,
            keepIframeSrcFn: Zs,
            processedNodeManager: TC,
            attributeFilter: Is
          },
          mirror: Lk
        });
        ak = function() {
          let Cs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (Rs) {
            Ys(Ms);
            try {
              if (Gk({
                  type: Os.Meta,
                  data: {
                    href: window.location.href,
                    width: wt(),
                    height: Mt()
                  }
                }, Cs), ts) return;
              null == ss || ss.cancel(), ss = void 0, fC.reset(), wC.init(), it.forEach((ss => ss.lock()));
              let ks = null,
                os = [];
              try {
                ks = function(ss, Cs) {
                  const {
                    mirror: ts = new AC,
                    blockClass: ks = "rr-block",
                    blockSelector: os = null,
                    maskTextClass: Es = "rr-mask",
                    maskTextSelector: Ps = null,
                    inlineStylesheet: Os = !0,
                    inlineImages: zs = !1,
                    recordCanvas: hs = !1,
                    canvasMaskingConfigured: ps,
                    maskAllInputs: xs = !1,
                    maskTextFn: Ds,
                    maskInputFn: qs,
                    maskAllElementAttributes: fs = !1,
                    maskAttributeFn: Hs,
                    slimDOM: Ts = !1,
                    dataURLOptions: Ms,
                    preserveWhiteSpace: ws,
                    onSerialize: Xs,
                    onIframeLoad: As,
                    iframeLoadTimeout: Ss,
                    onIframeListenerRegistered: us,
                    onStylesheetLoad: ns,
                    stylesheetLoadTimeout: vs,
                    keepIframeSrcFn: ls = () => !1,
                    maxDepth: Vs,
                    inlineStylesheetBudgetRules: Gs
                  } = Cs || {}, as = !0 === xs ? {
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
                  } : !1 === xs ? {
                    password: !0
                  } : xs, Fs = Et(Ts);
                  Ys(Gs);
                  try {
                    return ot(ss, {
                      doc: ss,
                      mirror: ts,
                      blockClass: ks,
                      blockSelector: os,
                      maskTextClass: Es,
                      maskTextSelector: Ps,
                      skipChild: !1,
                      inlineStylesheet: Os,
                      maskInputOptions: as,
                      maskTextFn: Ds,
                      maskInputFn: qs,
                      maskAllElementAttributes: fs,
                      maskAttributeFn: Hs,
                      slimDOMOptions: Fs,
                      dataURLOptions: Ms,
                      inlineImages: zs,
                      recordCanvas: hs,
                      canvasMaskingConfigured: ps,
                      preserveWhiteSpace: ws,
                      onSerialize: Xs,
                      onIframeLoad: As,
                      iframeLoadTimeout: Ss,
                      onIframeListenerRegistered: us,
                      onStylesheetLoad: ns,
                      stylesheetLoadTimeout: vs,
                      keepIframeSrcFn: ls,
                      newlyAddedElement: !1,
                      maxDepth: Vs
                    })
                  } finally {
                    ds()
                  }
                }(document, {
                  mirror: Lk,
                  blockClass: ps,
                  blockSelector: xs,
                  maskTextClass: fs,
                  maskTextSelector: Hs,
                  inlineStylesheet: Ts,
                  maskAllInputs: CC,
                  inlineStylesheetBudgetRules: Ms,
                  maskTextFn: us,
                  maskInputFn: Ss,
                  maskAllElementAttributes: ns,
                  maskAttributeFn: vs,
                  slimDOM: kC,
                  dataURLOptions: Ns,
                  recordCanvas: Ls,
                  canvasMaskingConfigured: MC,
                  inlineImages: is,
                  onSerialize(ss) {
                    vt(ss, Lk) && HC.addIframe(ss), lt(ss, Lk) && fC.trackLinkElement(ss), Vt(ss) && wC.addShadowRoot(Gs.shadowRoot(ss), document)
                  },
                  onIframeLoad(ss, Cs) {
                    HC.attachIframe(ss, Cs), wC.observeAttachShadow(ss)
                  },
                  onIframeListenerRegistered(ss, Cs) {
                    HC.registerLoadListenerDisposer(ss, Cs)
                  },
                  onStylesheetLoad(ss, Cs) {
                    fC.attachLinkElement(ss, Cs)
                  },
                  keepIframeSrcFn: Zs
                })
              } finally {
                os = tC()
              }
              if (ts) return;
              if (!ks) return console.warn("Failed to snapshot the document");
              if (Gk({
                  type: Os.FullSnapshot,
                  data: {
                    node: ks,
                    initialOffset: Tt(window)
                  }
                }, Cs), ts) return;
              if (it.forEach((ss => ss.unlock())), Fk.onFullSnapshot(), os.length) {
                const Cs = function(ss, Cs, ts) {
                  let ks = !1,
                    os = null,
                    Es = 0,
                    Ps = null;
                  const Os = () => null !== Ps || ss.length > Es,
                    zs = () => {
                      const ts = ss[Es];
                      ss[Es] = null, Es += 1, ts && ht((() => {
                        Ps = Cs.beginDeferredLinkInlining(ts, Lk.getId(ts))
                      }))
                    },
                    hs = () => {
                      if (!Ps) return;
                      const ss = Ps;
                      let Cs = !0;
                      ht((() => {
                        Cs = ss.advance(200)
                      })), Cs && (Ps = null)
                    },
                    ps = ss => {
                      if (os = null, ks) return;
                      let Cs = 0;
                      do {
                        try {
                          Ps || zs(), hs()
                        } catch (ss) {
                          null == Ps || Ps.discard(), Ps = null, oC(1)
                        }
                        Cs += 1
                      } while (!ks && Os() && (ss ? !ss.didTimeout && ss.timeRemaining() > 5 : 10 > Cs));
                      ks || (Os() ? os = Uk(ps) : ts())
                    };
                  return os = Uk(ps), {
                    cancel() {
                      ks = !0, null == Ps || Ps.discard(), Ps = null, null == os || os.cancel(), os = null
                    },
                    flush() {
                      if (ks) return;
                      ks = !0, null == os || os.cancel(), os = null;
                      let Cs = 0,
                        ps = 0;
                      for (; Os() && 50 > Cs;) {
                        Ps || zs();
                        const ts = Ps;
                        if (ts)
                          if (Math.floor(ts.remainingRules() / 200) + 1 > 50 - Cs) ts.discard(), Ps = null, ps += 1;
                          else {
                            try {
                              hs()
                            } catch (ss) {
                              null == Ps || Ps.discard(), Ps = null, ps += 1
                            }
                            Cs += 1
                          }
                      }
                      if (Os() || ps > 0) {
                        let Cs = ps + (null !== Ps ? 1 : 0);
                        for (let ts = Es; ss.length > ts; ts++) null !== ss[ts] && (Cs += 1);
                        oC(Cs), null == Ps || Ps.discard(), Ps = null
                      }
                      ts()
                    }
                  }
                }(os, fC, (() => {
                  ss === Cs && (ss = void 0)
                }));
                ss = Cs
              }
              gs && HC.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && fC.adoptStyleSheets(document.adoptedStyleSheets, Lk.getId(document))
            } finally {
              ds()
            }
          }
        };
        try {
          const Cs = [];
          Cs.push(Ot("pagehide", (() => {
            try {
              null == ss || ss.flush()
            } catch (Cs) {}
            ss = void 0
          }), window));
          for (const ss of ["visibilitychange", "freeze", "resume"]) Cs.push(Ot(ss, bs, document));
          zC = ss => {
            const ts = OC.get(ss);
            ts && (ts.forEach((ss => {
              ht(ss);
              const ts = Cs.indexOf(ss); - 1 !== ts && Cs.splice(ts, 1)
            })), OC.delete(ss))
          }, hC = () => {
            for (const [Cs] of OC) {
              const ts = Lk.RPs(Cs);
              if (ts) try {
                ts.contentDocument && ts.contentDocument.defaultView || null == zC || zC(Cs)
              } catch (ss) {
                null == zC || zC(Cs)
              } else null == zC || zC(Cs)
            }
          };
          const Es = ss => {
            var Cs;
            return Wt(jt)({
              mutationCb: xC,
              mousemoveCb: (ss, Cs) => Gk({
                type: Os.IncrementalSnapshot,
                data: {
                  source: Cs,
                  positions: ss
                }
              }),
              mouseInteractionCb: ss => Gk({
                type: Os.IncrementalSnapshot,
                data: ks({
                  source: zs.MouseInteraction
                }, ss)
              }),
              scrollCb: DC,
              viewportResizeCb: ss => Gk({
                type: Os.IncrementalSnapshot,
                data: ks({
                  source: zs.ViewportResize
                }, ss)
              }),
              inputCb: ss => Gk({
                type: Os.IncrementalSnapshot,
                data: ks({
                  source: zs.Input
                }, ss)
              }),
              mediaInteractionCb: ss => Gk({
                type: Os.IncrementalSnapshot,
                data: ks({
                  source: zs.MediaInteraction
                }, ss)
              }),
              styleSheetRuleCb: ss => Gk({
                type: Os.IncrementalSnapshot,
                data: ks({
                  source: zs.StyleSheetRule
                }, ss)
              }),
              styleDeclarationCb: ss => Gk({
                type: Os.IncrementalSnapshot,
                data: ks({
                  source: zs.StyleDeclaration
                }, ss)
              }),
              canvasMutationCb: qC,
              fontCb: ss => Gk({
                type: Os.IncrementalSnapshot,
                data: ks({
                  source: zs.Font
                }, ss)
              }),
              selectionCb(ss) {
                Gk({
                  type: Os.IncrementalSnapshot,
                  data: ks({
                    source: zs.Selection
                  }, ss)
                })
              },
              customElementCb(ss) {
                Gk({
                  type: Os.IncrementalSnapshot,
                  data: ks({
                    source: zs.CustomElement
                  }, ss)
                })
              },
              blockClass: ps,
              ignoreClass: Ds,
              ignoreSelector: qs,
              maskTextClass: fs,
              maskTextSelector: Hs,
              maskInputOptions: CC,
              inlineStylesheet: Ts,
              sampling: as,
              recordDOM: Rs,
              recordCanvas: Ls,
              canvasMaskingConfigured: MC,
              inlineImages: is,
              userTriggeredOnInput: ys,
              collectFonts: Ws,
              doc: ss,
              maskInputFn: Ss,
              maskTextFn: us,
              maskAllElementAttributes: ns,
              maskAttributeFn: vs,
              keepIframeSrcFn: Zs,
              blockSelector: xs,
              slimDOMOptions: kC,
              dataURLOptions: Ns,
              mirror: Lk,
              iframeManager: HC,
              stylesheetManager: fC,
              shadowDomManager: wC,
              processedNodeManager: TC,
              canvasManager: Fk,
              ignoreCSSAttributes: Qs,
              attributeFilter: Is,
              plugins: (null == rs || null === (Cs = rs.filter((ss => ss.observer))) || void 0 === Cs ? void 0 : Cs.map((ss => ({
                name: ss.name,
                observer: ss.observer,
                options: ss.options,
                callback: Cs => Gk({
                  type: Os.Plugin,
                  data: {
                    plugin: ss.name,
                    payload: Cs
                  }
                })
              })))) || []
            }, ls)
          };
          HC.addLoadListener((ss => {
            try {
              const ts = Lk.getId(ss),
                ks = Es(ss.contentDocument);
              if ("function" == typeof ks && (Cs.push(ks), -1 !== ts)) {
                let ss = OC.get(ts);
                ss || (ss = new Set, OC.set(ts, ss)), ss.add(ks)
              }
            } catch (Cs) {
              console.warn(Cs)
            }
          })), HC.addPageHideListener((ss => {
            const Cs = Lk.getId(ss);
            null == zC || zC(Cs), Jt(ss)
          }));
          let Ps = -1;
          const hs = ss => Gk({
              type: Os.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: ss
              }
            }),
            Ms = () => {
              var ss, Cs, ts, ks;
              const os = document,
                Es = null !== (ss = null !== (Cs = null !== (ts = null !== (ks = os.fullscreenElement) && void 0 !== ks ? ks : os.webkitFullscreenElement) && void 0 !== ts ? ts : os.mozFullScreenElement) && void 0 !== Cs ? Cs : os.msFullscreenElement) && void 0 !== ss ? ss : null,
                Os = Es ? Lk.getId(Es) : -1;
              Os !== Ps && (-1 !== Ps && hs({
                id: Ps,
                enter: !1
              }), Ps = Os, -1 !== Os && hs({
                id: Os,
                enter: !0
              }))
            },
            ws = () => {
              if (ts || os) return;
              if (os = !0, ak(), ts) return;
              const ss = Es(document);
              ts ? "function" == typeof ss && pt([ss]) : ("function" == typeof ss && Cs.push(ss), Cs.push(Ot("fullscreenchange", Ms)), Cs.push(Ot("webkitfullscreenchange", Ms)), Cs.push(Ot("mozfullscreenchange", Ms)), Cs.push(Ot("MSFullscreenChange", Ms)), Kk = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? ws() : (Cs.push(Ot("DOMContentLoaded", (() => {
            Gk({
              type: Os.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === Us && setTimeout(ws, 0)
          }))), Cs.push(Ot("load", (() => {
            Gk({
              type: Os.Load,
              data: {}
            }), "load" === Us && ws()
          }), window))), () => {
            ts = !0;
            try {
              null == ss || ss.flush()
            } catch (Cs) {}
            ss = void 0, pt(Cs), TC.destroy(), HC.removeLoadListener(), HC.destroy(), OC.clear(), wC.reset(), Lk.reset(), Kk = !1, ct = void 0
          }
        } catch (Cs) {
          console.warn(Cs)
        }
      }
      yk.addCustomEvent = (ss, Cs) => {
        if (!Kk) throw new Error("please add custom event after start recording");
        Gk({
          type: Os.Custom,
          data: {
            tag: ss,
            payload: Cs
          }
        })
      }, yk.freezePage = () => {
        it.forEach((ss => ss.freeze()))
      }, yk.takeFullSnapshot = ss => {
        if (!Kk) throw new Error("please take full snapshot after start recording");
        ak(ss)
      }, yk.isRecording = () => Kk, yk.mirror = Lk, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Wk = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Wk.source}`, "i"), new RegExp(Wk.source, "gi"), "0".repeat(32), "0".repeat(16);
      var ik = Object.create(null);

      function rk(ss) {
        return rk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
          return typeof ss
        } : function(ss) {
          return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
        }, rk(ss)
      }

      function Zk(ss, Cs, ts) {
        return (Cs = function(ss) {
          var Cs = function(ss) {
            if ("object" != rk(ss) || !ss) return ss;
            var Cs = ss[Symbol.toPrimitive];
            if (void 0 !== Cs) {
              var ts = Cs.call(ss, "string");
              if ("object" != rk(ts)) return ts;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ss)
          }(ss);
          return "symbol" == rk(Cs) ? Cs : Cs + ""
        }(Cs)) in ss ? Object.defineProperty(ss, Cs, {
          value: ts,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ss[Cs] = ts, ss
      }
      ik.Node = Object.create(null), ik.ShadowRoot = Object.create(null), ik.MutationObserver = Object.create(null), ik.Element = Object.create(null);
      var Qk = class {
          constructor(ss) {
            Zk(this, "fileName", void 0), Zk(this, "functionName", void 0), Zk(this, "lineNumber", void 0), Zk(this, "columnNumber", void 0), this.fileName = ss.fileName || "", this.functionName = ss.functionName || "", this.lineNumber = ss.lineNumber, this.columnNumber = ss.columnNumber
          }
          toString() {
            const ss = this.lineNumber || "",
              Cs = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${ss}:${Cs})` : `${this.fileName}:${ss}:${Cs}`
          }
        },
        Jk = /(^|@)\S+:\d+/,
        Ik = /^\s*at .*(\S+:\d+|\(native\))/m,
        Yk = /^(eval@)?(\[native code])?$/,
        dk = {
          parse(ss) {
            return ss ? void 0 !== ss.stacktrace || void 0 !== ss["opera#sourceloc"] ? this.parseOpera(ss) : ss.stack && ss.stack.match(Ik) ? this.parseV8OrIE(ss) : ss.stack ? this.parseFFOrSafari(ss) : [] : []
          },
          extractLocation(ss) {
            if (-1 === ss.indexOf(":")) return [ss];
            const Cs = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(ss.replace(/[()]/g, ""));
            if (!Cs) throw new Error(`Cannot parse given url: ${ss}`);
            return [Cs[1], Cs[2] || void 0, Cs[3] || void 0]
          },
          parseV8OrIE(ss) {
            return ss.stack.split("\n").filter((function(ss) {
              return !!ss.match(Ik)
            }), this).map((function(ss) {
              ss.indexOf("(eval ") > -1 && (ss = ss.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let Cs = ss.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const ts = Cs.match(/ (\((.+):(\d+):(\d+)\)$)/);
              Cs = ts ? Cs.replace(ts[0], "") : Cs;
              const ks = Cs.split(/\s+/).slice(1),
                os = this.extractLocation(ts ? ts[1] : ks.pop());
              return new Qk({
                functionName: ks.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(os[0]) > -1 ? void 0 : os[0],
                lineNumber: os[1],
                columnNumber: os[2]
              })
            }), this)
          },
          parseFFOrSafari(ss) {
            return ss.stack.split("\n").filter((function(ss) {
              return !ss.match(Yk)
            }), this).map((function(ss) {
              if (ss.indexOf(" > eval") > -1 && (ss = ss.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === ss.indexOf("@") && -1 === ss.indexOf(":")) return new Qk({
                functionName: ss
              });
              {
                const Cs = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  ts = ss.match(Cs),
                  ks = ts && ts[1] ? ts[1] : void 0,
                  os = this.extractLocation(ss.replace(Cs, ""));
                return new Qk({
                  functionName: ks,
                  fileName: os[0],
                  lineNumber: os[1],
                  columnNumber: os[2]
                })
              }
            }), this)
          },
          parseOpera(ss) {
            return !ss.stacktrace || ss.message.indexOf("\n") > -1 && ss.message.split("\n").length > ss.stacktrace.split("\n").length ? this.parseOpera9(ss) : ss.stack ? this.parseOpera11(ss) : this.parseOpera10(ss)
          },
          parseOpera9(ss) {
            const Cs = /Line (\d+).*script (?:in )?(\S+)/i,
              ts = ss.message.split("\n"),
              ks = [];
            for (let os = 2, Es = ts.length; Es > os; os += 2) {
              const ss = Cs.exec(ts[os]);
              ss && ks.push(new Qk({
                fileName: ss[2],
                lineNumber: parseFloat(ss[1])
              }))
            }
            return ks
          },
          parseOpera10(ss) {
            const Cs = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              ts = ss.stacktrace.split("\n"),
              ks = [];
            for (let os = 0, Es = ts.length; Es > os; os += 2) {
              const ss = Cs.exec(ts[os]);
              ss && ks.push(new Qk({
                functionName: ss[3] || void 0,
                fileName: ss[2],
                lineNumber: parseFloat(ss[1])
              }))
            }
            return ks
          },
          parseOpera11(ss) {
            return ss.stack.split("\n").filter((function(ss) {
              return !!ss.match(Jk) && !ss.match(/^Error created at/)
            }), this).map((function(ss) {
              const Cs = ss.split("@"),
                ts = this.extractLocation(Cs.pop());
              return new Qk({
                functionName: (Cs.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: ts[0],
                lineNumber: ts[1],
                columnNumber: ts[2]
              })
            }), this)
          }
        };

      function ek(ss) {
        if (!ss || !ss.outerHTML) return "";
        let Cs = "";
        for (; ss.parentElement;) {
          let ts = ss.localName;
          if (!ts) break;
          ts = ts.toLowerCase();
          const ks = ss.parentElement,
            os = [];
          if (ks.children && ks.children.length > 0)
            for (let ss = 0; ks.children.length > ss; ss++) {
              const Cs = ks.children[ss];
              Cs.localName && Cs.localName.toLowerCase && Cs.localName.toLowerCase() === ts && os.push(Cs)
            }
          os.length > 1 && (ts += `:eq(${os.indexOf(ss)})`), Cs = ts + (Cs ? ">" + Cs : ""), ss = ks
        }
        return Cs
      }

      function Nk(ss) {
        return Array.isArray(ss)
      }

      function mk(ss) {
        return "object" == typeof ss && null !== ss && !Nk(ss)
      }

      function jk(ss, Cs) {
        if (0 === Cs) return !0;
        const ts = Object.keys(ss);
        for (const ks of ts)
          if (mk(ss[ks]) && jk(ss[ks], Cs - 1)) return !0;
        return !1
      }

      function so(ss, Cs) {
        const ts = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(ts, Cs);
        const ks = [],
          os = [];
        return JSON.stringify(ss, (function(ss, Cs) {
          if (ks.length > 0) {
            const ts = ks.indexOf(this);
            ~ts ? ks.splice(ts + 1) : ks.push(this), ~ts ? os.splice(ts, 1 / 0, ss) : os.push(ss), ~ks.indexOf(Cs) && (Cs = ks[0] === Cs ? "[Circular ~]" : "[Circular ~." + os.slice(0, ks.indexOf(Cs)).join(".") + "]")
          } else ks.push(Cs);
          if (null === Cs) return Cs;
          if (void 0 === Cs) return "undefined";
          if (mk(Es = Cs) && Object.keys(Es).length > ts.numOfKeysLimit || "function" == typeof Es || mk(Es) && jk(Es, ts.depthOfLimit)) return function(ss) {
            let Cs = ss.toString();
            return ts.stringLengthLimit && Cs.length > ts.stringLengthLimit && (Cs = `${Cs.slice(0,ts.stringLengthLimit)}...`), Cs
          }(Cs);
          var Es;
          if ("bigint" == typeof Cs) return Cs.toString() + "n";
          if (Cs instanceof Event) {
            const ss = {};
            for (const ts in Cs) {
              const ks = Cs[ts];
              ss[ts] = Nk(ks) ? ek(ks.length ? ks[0] : null) : ks
            }
            return ss
          }
          return Cs instanceof Node ? Cs instanceof HTMLElement ? Cs ? Cs.outerHTML : "" : Cs.nodeName : Cs instanceof Error ? Cs.stack ? Cs.stack + "\nEnd of stack for Error object" : Cs.name + ": " + Cs.message : Cs
        }))
      }
      var Co = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function to(ss, Cs, ts) {
        const ks = ts ? Object.assign({}, Co, ts) : Co,
          os = ks.logger;
        if (!os) return () => {};
        let Es;
        Es = "string" == typeof os ? Cs[os] : os;
        let Ps = 0,
          Os = !1,
          zs = !0;
        const hs = [];
        if (ks.level.includes("error")) {
          const ts = Cs => {
            const ts = Cs.message;
            ss({
              level: "error",
              trace: dk.parse(Cs.error).map((ss => ss.toString())),
              payload: [so(ts, ks.stringifyOptions)]
            })
          };
          Cs.addEventListener("error", ts), hs.push((() => {
            Cs.removeEventListener("error", ts)
          }));
          const os = Cs => {
            let ts, os;
            Cs.reason instanceof Error ? (ts = Cs.reason, os = [so(`Uncaught (in promise) ${ts.name}: ${ts.message}`, ks.stringifyOptions)]) : (ts = new Error, os = [so("Uncaught (in promise)", ks.stringifyOptions), so(Cs.reason, ks.stringifyOptions)]), ss({
              level: "error",
              trace: dk.parse(ts).map((ss => ss.toString())),
              payload: os
            })
          };
          Cs.addEventListener("unhandledrejection", os), hs.push((() => {
            Cs.removeEventListener("unhandledrejection", os)
          }))
        }
        for (const xs of ks.level) hs.push(ps(Es, xs));
        return () => {
          zs = !1, hs.forEach((ss => ss()))
        };

        function ps(Cs, ts) {
          return Cs[ts] ? function(os, Es) {
            try {
              if (!(Es in os)) return () => {};
              const hs = os[Es],
                ps = {
                  next: hs
                },
                xs = (os => function() {
                  for (var Es = arguments.length, hs = new Array(Es), ps = 0; ps < Es; ps++) hs[ps] = arguments[ps];
                  if (os.apply(Cs, hs), zs && !("assert" === ts && hs[0] || Os)) {
                    Os = !0;
                    try {
                      const Cs = dk.parse(new Error).map((ss => ss.toString())).splice(1),
                        os = ("assert" === ts ? hs.slice(1) : hs).map((ss => so(ss, ks.stringifyOptions)));
                      Ps++, ks.lengthThreshold > Ps ? ss({
                        level: ts,
                        trace: Cs,
                        payload: os
                      }) : Ps === ks.lengthThreshold && ss({
                        level: "warn",
                        trace: [],
                        payload: [so("The number of log records reached the threshold.")]
                      })
                    } catch (ss) {
                      os.apply(Cs, ["rrweb logger error:", ss, ...hs])
                    } finally {
                      Os = !1
                    }
                  }
                })((function() {
                  for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
                  return ps.next.apply(this, Cs)
                }));
              return "function" == typeof xs && (xs.prototype = xs.prototype || {}, Object.defineProperties(xs, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: hs
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: ps
                }
              })), os[Es] = xs, () => {
                if (os[Es] === xs) return void(os[Es] = ps.next);
                const ss = ss => {
                  var Cs;
                  return "function" == typeof ss ? null !== (Cs = ss.__rrweb_layer__) && void 0 !== Cs ? Cs : ss.__posthog_layer__ : void 0
                };
                let Cs = os[Es],
                  ts = ss(Cs);
                for (; ts;) {
                  if (ts.next === xs) return void(ts.next = ps.next);
                  Cs = ts.next, ts = ss(Cs)
                }
              }
            } catch (ss) {
              return () => {}
            }
          }(Cs, ts) : () => {}
        }
      }
      const ko = "u" > typeof window ? window : void 0,
        oo = "u" > typeof globalThis ? globalThis : ko,
        Eo = null == oo ? void 0 : oo.document,
        Po = null == oo ? void 0 : oo.location;
      null != oo && oo.XMLHttpRequest && new oo.XMLHttpRequest;
      const Oo = "undefined" != typeof globalThis ? globalThis : ko;
      Oo && "undefined" == typeof self && (Oo.self = Oo), Oo && "undefined" == typeof File && (Oo.File = function() {});
      const zo = null != ko ? ko : {},
        ho = Object.prototype,
        po = ho.hasOwnProperty,
        xo = ho.toString,
        Do = Array.isArray || function(ss) {
          return "[object Array]" === xo.call(ss)
        },
        qo = ss => "function" == typeof ss,
        fo = ss => ss === Object(ss) && !Do(ss),
        Ho = ss => void 0 === ss,
        To = ss => "[object String]" == xo.call(ss),
        Mo = ss => null === ss,
        wo = ss => Ho(ss) || Mo(ss),
        Xo = ss => "[object Number]" == xo.call(ss) && ss == ss,
        Ao = ss => "[object Boolean]" === xo.call(ss),
        So = ss => ss instanceof FormData;

      function uo(ss, Cs, ts, ks, os) {
        return Cs > ts && (ks.warn("min cannot be greater than max."), Cs = ts), Xo(ss) ? ss > ts ? (ks.warn(" cannot be  greater than max: " + ts + ". Using max value instead."), ts) : Cs > ss ? (ks.warn(" cannot be less than min: " + Cs + ". Using min value instead."), Cs) : ss : (ks.warn(" must be a number. using max or fallback. max: " + ts + ", fallback: " + os), uo(null != os ? os : ts, Cs, ts, ks))
      }
      var no = class {
        constructor(ss) {
          this.C = {}, this.I = ss.I, this.R = uo(ss.bucketSize, 0, 100, ss.A), this.$ = uo(ss.refillRate, 0, this.R, ss.A), this.O = uo(ss.refillInterval, 0, 864e5, ss.A)
        }
        F(ss, Cs) {
          const ts = Math.floor((Cs - ss.lastAccess) / this.O);
          ts > 0 && (ss.tokens = Math.min(ss.tokens + ts * this.$, this.R), ss.lastAccess = ss.lastAccess + ts * this.O)
        }
        consumeRateLimit(ss) {
          var Cs;
          const ts = Date.now(),
            ks = String(ss);
          let os = this.C[ks];
          return os ? this.F(os, ts) : (os = {
            tokens: this.R,
            lastAccess: ts
          }, this.C[ks] = os), 0 === os.tokens || (os.tokens--, 0 === os.tokens && (null === (Cs = this.I) || void 0 === Cs || Cs.call(this, ss)), 0 === os.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function vo(ss) {
        return ss ? ss.split("#")[0] : ss
      }
      const Vo = "NativeGzipValidationError";
      let Go;
      const ao = ss => {
          throw function(ss, Cs) {
            const ts = new Error(Cs);
            try {
              Object.defineProperty(ts, "name", {
                value: ss,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (ss) {}
            return ts
          }(Vo, `Native gzip produced invalid output: ${ss}`)
        },
        Fo = (Bo = Es((function*(ss, Cs) {
          18 > ss.size && ao("too-short");
          const ts = new Uint8Array(yield ss.slice(0, 10).arrayBuffer());
          var ks;
          (2 > (ks = ts).length || 31 !== ks[0] || 139 !== ks[1] || 8 !== ts[2]) && ao("invalid-header");
          const os = new DataView(yield ss.slice(ss.size - 8).arrayBuffer());
          os.getUint32(0, !0) !== (ss => {
            const Cs = (() => {
              if (Go) return Go;
              Go = [];
              for (let ss = 0; 256 > ss; ss++) {
                let Cs = ss;
                for (let ss = 0; 8 > ss; ss++) Cs = 1 & Cs ? 3988292384 ^ Cs >>> 1 : Cs >>> 1;
                Go[ss] = Cs >>> 0
              }
              return Go
            })();
            let ts = 4294967295;
            for (let ks = 0; ss.length > ks; ks++) ts = Cs[255 & (ts ^ ss[ks])] ^ ts >>> 8;
            return (4294967295 ^ ts) >>> 0
          })(Cs) && ao("invalid-crc");
          const Es = Cs.length >>> 0;
          os.getUint32(4, !0) !== Es && ao("invalid-size")
        })), function(ss, Cs) {
          return Bo.apply(this, arguments)
        });
      var Bo;

      function bo() {
        return bo = Es((function*(ss) {
          let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            ts = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const Cs = (new TextEncoder).encode(ss),
              ts = new globalThis.CompressionStream("gzip"),
              os = ts.writable.getWriter(),
              Ps = os.write(Cs).then((() => os.close())).catch((ks = Es((function*(ss) {
                try {
                  yield os.abort(ss)
                } catch (ss) {}
                throw ss
              })), function(ss) {
                return ks.apply(this, arguments)
              })),
              Os = new Response(ts.readable).blob(),
              [zs] = yield Promise.all([Os, Ps]);
            return yield Fo(zs, Cs), zs
          } catch (ss) {
            if (null == ts ? void 0 : ts.rethrow) throw ss;
            return Cs && console.error("Failed to gzip compress data", ss), null
          }
          var ks
        })), bo.apply(this, arguments)
      }
      const co = "0.9.4",
        Ko = {
          DEBUG: !1,
          LIB_VERSION: co,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: co
        },
        Ro = function(ss) {
          let {
            debugEnabled: Cs
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const ts = {
            N(ts) {
              let ks;
              try {
                ks = typeof window > "u" ? void 0 : window
              } catch (ss) {
                return
              }
              for (var os = arguments.length, Es = new Array(os > 1 ? os - 1 : 0), Ps = 1; Ps < os; Ps++) Es[Ps - 1] = arguments[Ps];
              ks && (Ko.DEBUG || ks.POSTHOG_DEBUG || Cs) && !Ho(ks.console) && ks.console && ("__rrweb_original__" in ks.console[ts] ? ks.console[ts].__rrweb_original__ : ks.console[ts])(ss, ...Es)
            },
            debug() {
              for (var ss = arguments.length, Cs = new Array(ss), ks = 0; ks < ss; ks++) Cs[ks] = arguments[ks];
              ts.N("debug", ...Cs)
            },
            info() {
              for (var ss = arguments.length, Cs = new Array(ss), ks = 0; ks < ss; ks++) Cs[ks] = arguments[ks];
              ts.N("log", ...Cs)
            },
            warn() {
              for (var ss = arguments.length, Cs = new Array(ss), ks = 0; ks < ss; ks++) Cs[ks] = arguments[ks];
              ts.N("warn", ...Cs)
            },
            error() {
              for (var ss = arguments.length, Cs = new Array(ss), ks = 0; ks < ss; ks++) Cs[ks] = arguments[ks];
              ts.N("error", ...Cs)
            },
            critical() {
              for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
              console.error(ss, ...ts)
            },
            uninitializedWarning(ss) {
              ts.error(`You must initialize PostHog before calling ${ss}`)
            },
            createLogger: (Cs, ts) => Ro(`${ss} ${Cs}`, ts)
          };
          return ts
        },
        Lo = Ro("[PostHog.js]"),
        go = Lo.createLogger;

      function Uo(ss, Cs) {
        if (!wo(ss))
          if (Do(ss)) ss.forEach(Cs);
          else if (So(ss)) ss.forEach(((ss, ts) => Cs(ss, ts)));
        else
          for (const ts in ss) po.call(ss, ts) && Cs(ss[ts], ts)
      }

      function yo(ss, Cs, ts, ks) {
        const {
          capture: os = !1,
          passive: Es = !0
        } = null != ks ? ks : {};
        null == ss || ss.addEventListener(Cs, ts, {
          capture: os,
          passive: Es
        })
      }
      const Wo = ["localhost", "127.0.0.1"],
        io = ss => {
          const Cs = null == Eo ? void 0 : Eo.createElement("a");
          return Ho(Cs) ? null : (Cs.href = ss, Cs)
        },
        ro = () => {},
        Zo = ss => {
          var Cs;
          if (qo(ss)) return null !== (Cs = ss.__posthog_layer__) && void 0 !== Cs ? Cs : ss.__rrweb_layer__
        };

      function Qo(ss, Cs, ts) {
        try {
          if (!(Cs in ss)) return ro;
          const ks = {
              next: ss[Cs]
            },
            os = ts((function() {
              for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
              return ks.next.apply(this, Cs)
            }));
          return qo(os) && (os.prototype = os.prototype || {}, Object.defineProperties(os, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: ks
            }
          })), ss[Cs] = os, () => {
            if (ss[Cs] === os) return void(ss[Cs] = ks.next);
            let ts = ss[Cs],
              Es = Zo(ts);
            for (; Es;) {
              if (Es.next === os) return void(Es.next = ks.next);
              ts = Es.next, Es = Zo(ts)
            }
          }
        } catch (ss) {
          return ro
        }
      }

      function Jo(ss, Cs) {
        var ts;
        const ks = function(ss) {
            try {
              return "string" == typeof ss ? new URL(ss).hostname : "url" in ss ? new URL(ss.url).hostname : ss.hostname
            } catch (ss) {
              return null
            }
          }(ss),
          os = {
            hostname: ks,
            isHostDenied: !1
          };
        if (!(null === (ts = Cs.payloadHostDenyList) || void 0 === ts ? void 0 : ts.length) || !(null == ks ? void 0 : ks.trim().length)) return os;
        for (const Es of Cs.payloadHostDenyList)
          if (ks.endsWith(Es)) return {
            hostname: ks,
            isHostDenied: !0
          };
        return os
      }

      function Io(ss) {
        var Cs;
        const ts = null == ko || null === (Cs = ko.location) || void 0 === Cs ? void 0 : Cs.href;
        return Ho(ts) ? void 0 : function(ss, Cs) {
          var ts;
          const ks = null == ss || null === (ts = ss.config) || void 0 === ts ? void 0 : ts.get_current_url;
          if (!qo(ks)) return Cs;
          try {
            const ss = ks(Cs);
            return To(ss) && ss ? ss : Cs
          } catch (ss) {
            return Lo.error("Error in get_current_url, falling back to window.location.href", ss), Cs
          }
        }(ss, ts)
      }
      const Yo = "$stored_person_properties",
        eo = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        No = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        mo = [16, 15, 14, 13],
        jo = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        sE = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        CE = /[0-9A-Za-z_]/;

      function tE(ss) {
        let Cs = 0,
          ts = !1;
        for (let ks = ss.length - 1; ks >= 0; ks--) {
          let os = ss.charCodeAt(ks) - 48;
          ts && (os *= 2, os > 9 && (os -= 9)), Cs += os, ts = !ts
        }
        return Cs % 10 == 0
      }
      const kE = 1e6;

      function oE(ss) {
        var Cs;
        return Math.min(kE, null !== (Cs = ss.payloadSizeLimitBytes) && void 0 !== Cs ? Cs : kE)
      }
      const EE = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: ss => ss,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: kE,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        PE = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        OE = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        zE = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        hE = ss => {
          wo(ss) || Uo(Object.keys(ss), (Cs => {
            (ss => {
              const Cs = ss.toLowerCase();
              return PE.includes(Cs) || zE.some((ss => Cs.includes(ss)))
            })(Cs) && (ss[Cs] = "redacted")
          }))
        },
        pE = ["/s/", "/e/", "/i/"];

      function xE(ss, Cs, ts, ks) {
        if (wo(ss)) return ss;
        let os = (null == Cs ? void 0 : Cs["content-length"]) || function(ss) {
          return new Blob([ss]).size
        }(ss);
        return To(os) && (os = parseInt(os)), os > ts ? `[SessionRecording] ${ks} body too large to record (${os} bytes)` : ss
      }

      function DE(ss, Cs) {
        if (wo(ss)) return ss;
        let ts = ss;
        return function(ss) {
          let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (wo(ss)) return !1;
          if (To(ss)) {
            if (ss = ss.trim(), Cs ? eo.test((ss || "").replace(/[- ]/g, "")) : function(ss) {
                let Cs;
                for (No.lastIndex = 0; Cs = No.exec(ss);) {
                  const ss = Cs[2];
                  if (!ss) continue;
                  const ts = ss.replace(/[- ]/g, "");
                  for (let Cs = 0; ts.length > Cs; Cs++)
                    for (const ss of mo) {
                      const ks = Cs + ss;
                      if (ts.length >= ks) {
                        const ss = ts.slice(Cs, ks);
                        if (eo.test(ss) && tE(ss)) return !0
                      }
                    }
                }
                return !1
              }(ss)) return !1;
            if (Cs ? jo.test(ss) : function(ss) {
                let Cs;
                for (sE.lastIndex = 0; Cs = sE.exec(ss);) {
                  const ss = Cs[1],
                    ts = Cs[3];
                  if (!(ss && ts && CE.test(ss) && CE.test(ts))) return !0
                }
                return !1
              }(ss)) return !1
          }
          return !0
        }(ts, !1) || (ts = "[SessionRecording] " + Cs + " body redacted"), Uo(OE, (ss => {
          (null == ts ? void 0 : ts.length) && -1 !== (null == ts ? void 0 : ts.indexOf(ss)) && (ts = "[SessionRecording] " + Cs + " body redacted as might contain: " + ss)
        })), ts
      }
      const qE = new WeakSet,
        fE = go("[Recorder]"),
        HE = ss => "navigation" === ss.entryType,
        TE = ss => "resource" === ss.entryType,
        ME = () => {};

      function wE(ss, Cs) {
        var ts;
        return HE(Cs) && "complete" === (null === (ts = ss.document) || void 0 === ts ? void 0 : ts.readyState) && Cs.loadEventEnd > 0
      }

      function XE(ss, Cs) {
        return Cs.recordInitialRequests ? ss.performance.getEntries().filter((ts => wE(ss, ts) || TE(ts) && Cs.initiatorTypes.includes(ts.initiatorType))) : Cs.performanceEntryTypeToObserve.includes("navigation") ? function(ss) {
          var Cs;
          return "complete" !== (null === (Cs = ss.document) || void 0 === Cs ? void 0 : Cs.readyState) ? [] : ss.performance.getEntriesByType("navigation").filter((Cs => wE(ss, Cs)))
        }(ss) : []
      }

      function AE(ss, Cs) {
        return !!Cs && (Ao(Cs) || Cs[ss])
      }

      function SE(ss) {
        if ("undefined" == typeof Request) return !1;
        if (ss instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(ss)
        } catch (ss) {
          return !1
        }
      }
      const uE = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function nE(ss) {
        let {
          type: Cs,
          recordBody: ts,
          headers: ks,
          url: os
        } = ss;

        function Es(ss) {
          const Cs = Object.keys(ks).find((ss => "content-type" === ss.toLowerCase())),
            ts = Cs && ks[Cs];
          return ss.some((ss => null == ts ? void 0 : ts.toLowerCase().includes(ss)))
        }
        if (!ts) return !1;
        if (function ss(Cs) {
            try {
              return "string" == typeof Cs ? Cs.startsWith("blob:") : Cs instanceof URL ? "blob:" === Cs.protocol : !!SE(Cs) && ss(Cs.url)
            } catch (ss) {
              return !1
            }
          }(os)) return !1;
        if (Es(uE)) return !1;
        if (Ao(ts)) return !0;
        if (Do(ts)) return Es(ts);
        const Ps = ts[Cs];
        return Ao(Ps) ? Ps : Es(Ps)
      }

      function vE(ss, Cs, ts, ks, os) {
        return lE.apply(this, arguments)
      }

      function lE() {
        return lE = Es((function*(ss, Cs, ts, ks, os) {
          let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (Es > 10) return fE.warn("Failed to get performance entry for request", {
            url: ts,
            initiatorType: Cs
          }), null;
          const Ps = function(ss, Cs) {
            for (let ts = ss.length - 1; ts >= 0; ts -= 1)
              if (Cs(ss[ts])) return ss[ts]
          }(ss.performance.getEntriesByName(ts), (ss => TE(ss) && ss.initiatorType === Cs && (Ho(ks) || ss.startTime >= ks) && (Ho(os) || os >= ss.startTime)));
          return Ps || (yield new Promise((ss => setTimeout(ss, 50 * Es))), vE(ss, Cs, ts, ks, os, Es + 1))
        })), lE.apply(this, arguments)
      }

      function VE(ss) {
        let {
          body: Cs,
          options: ts,
          url: ks
        } = ss;
        if (wo(Cs)) return null;
        const {
          hostname: os,
          isHostDenied: Es
        } = Jo(ks, ts);
        if (Es) return os + " is in deny list";
        if (To(Cs)) return Cs;
        if ((ss => "u" > typeof Document && ss instanceof Document)(Cs)) return Cs.textContent;
        if (So(Cs)) return function(ss) {
          let Cs, ts, ks = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const os = [];
          return Uo(ss, (function(ss, ks) {
            Ho(ss) || Ho(ks) || "undefined" === ks || (Cs = encodeURIComponent((ss => ss instanceof File)(ss) ? ss.name : ss.toString()), ts = encodeURIComponent(ks), os[os.length] = ts + "=" + Cs)
          })), os.join(ks)
        }(Cs);
        if (fo(Cs)) try {
          return JSON.stringify(Cs)
        } catch (Cs) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(Cs)
      }

      function GE(ss, Cs) {
        let {
          entry: ts,
          method: os,
          status: Es,
          networkRequest: Ps,
          isInitial: Os,
          start: zs,
          end: hs,
          url: ps,
          initiatorType: xs
        } = Cs;
        zs = ts ? ts.startTime : zs, hs = ts ? ts.responseEnd : hs;
        const Ds = Math.floor(Date.now() - ss.performance.now()),
          qs = Math.floor(Ds + (zs || 0)),
          fs = [ks(ks({}, ts ? JSON.parse(JSON.stringify(ts.toJSON())) : {
            name: ps
          }), {}, {
            startTime: Ho(zs) ? void 0 : Math.round(zs),
            endTime: Ho(hs) ? void 0 : Math.round(hs),
            timeOrigin: Ds,
            timestamp: qs,
            method: os,
            initiatorType: xs || (ts ? ts.initiatorType : void 0),
            status: Es,
            requestHeaders: Ps.requestHeaders,
            requestBody: Ps.requestBody,
            responseHeaders: Ps.responseHeaders,
            responseBody: Ps.responseBody,
            isInitial: Os
          })];
        if ((ss => !Mo(ss) && ("navigation" === ss.entryType || "resource" === ss.entryType))(ts))
          for (const ks of ts.serverTiming || []) fs.push({
            timeOrigin: Ds,
            timestamp: qs,
            startTime: Math.round(ts.startTime),
            name: ks.name,
            duration: ks.duration,
            entryType: "serverTiming"
          });
        return fs
      }
      const aE = ["video/", "audio/"];

      function FE(ss) {
        return fo(ss) && qo(ss.getReader) && qo(ss.tee)
      }
      const BE = "[SessionReplay] Timeout while trying to read body",
        bE = "[SessionReplay] Failed to read body";

      function cE(ss) {
        return `${bE}: ${ss}`
      }

      function KE(ss) {
        return `[SessionReplay] Body too large to record (> ${ss} bytes)`
      }

      function RE(ss, Cs) {
        if (!Cs.streamNetworkBody) return function(ss) {
          return new Promise((Cs => {
            const ts = setTimeout((() => Cs(BE)), 500);
            try {
              ss.clone().text().then((ss => Cs(ss)), (ss => Cs(cE(ss)))).finally((() => clearTimeout(ts)))
            } catch (ss) {
              clearTimeout(ts), Cs(bE)
            }
          }))
        }(ss);
        const ts = oE(Cs);
        return function(ss, Cs) {
          try {
            var ts, ks;
            const os = null === (ts = ss.headers) || void 0 === ts || null === (ks = ts.get) || void 0 === ks ? void 0 : ks.call(ts, "content-length");
            if (!os) return !1;
            const Es = parseInt(os, 10);
            return Number.isFinite(Es) && Es > Cs
          } catch (ss) {
            return !1
          }
        }(ss, ts) ? Promise.resolve(KE(ts)) : function(ss, Cs) {
          return new Promise((ts => {
            let ks, os = !1;

            function Es() {
              try {
                null == ks || ks.cancel().catch((() => {}))
              } catch (ss) {}
            }

            function Ps(ss) {
              os || (os = !0, clearTimeout(Os), Es(), ts(ss))
            }
            const Os = setTimeout((() => Ps(BE)), 500);
            let zs;
            try {
              zs = ss.clone()
            } catch (ss) {
              return void Ps(bE)
            }
            const hs = zs.body;
            if (!FE(hs) || "undefined" == typeof TextDecoder) {
              try {
                zs.text().then((ss => Ps(ss)), (ss => Ps(cE(ss))))
              } catch (ss) {
                Ps(bE)
              }
              return
            }
            try {
              ks = hs.getReader()
            } catch (ss) {
              return void Ps(bE)
            }
            const ps = [];
            let xs = 0;
            ! function ss() {
              ks.read().then((ts => {
                let {
                  done: ks,
                  value: Os
                } = ts;
                if (os) Es();
                else if (ks) Ps((new TextDecoder).decode(function(ss, Cs) {
                  const ts = new Uint8Array(Cs);
                  let ks = 0;
                  for (const os of ss) ts.set(os, ks), ks += os.byteLength;
                  return ts
                }(ps, xs)));
                else {
                  if (Os) {
                    if (xs + Os.byteLength > Cs) return void Ps(KE(Cs));
                    xs += Os.byteLength, ps.push(Os)
                  }
                  ss()
                }
              }), (ss => Ps(cE(ss))))
            }()
          }))
        }(ss, ts)
      }

      function LE(ss) {
        return gE.apply(this, arguments)
      }

      function gE() {
        return (gE = Es((function*(ss) {
          let {
            r: Cs,
            options: ts,
            url: ks
          } = ss;
          const {
            hostname: os,
            isHostDenied: Es
          } = Jo(ks, ts);
          return Es ? Promise.resolve(os + " is in deny list") : RE(Cs, ts)
        }))).apply(this, arguments)
      }

      function UE(ss) {
        return yE.apply(this, arguments)
      }

      function yE() {
        return (yE = Es((function*(ss) {
          let {
            r: Cs,
            options: ts,
            url: ks
          } = ss;
          const os = function(ss) {
            let {
              r: Cs,
              options: ts,
              url: ks
            } = ss;
            var os;
            if ("chunked" === Cs.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const Es = null === (os = Cs.headers.get("Content-Type")) || void 0 === os ? void 0 : os.toLowerCase(),
              Ps = aE.some((ss => null == Es ? void 0 : Es.startsWith(ss)));
            if (Es && Ps) return `Content-Type ${Es} is not supported`;
            const {
              hostname: Os,
              isHostDenied: zs
            } = Jo(ks, ts);
            return zs ? Os + " is in deny list" : null
          }({
            r: Cs,
            options: ts,
            url: ks
          });
          return Mo(os) ? RE(Cs, ts) : Promise.resolve(os)
        }))).apply(this, arguments)
      }
      let WE = null;

      function iE(ss, Cs, ts) {
        if (!("performance" in Cs)) return () => {};
        if (WE) return fE.warn("Network observer already initialised, doing nothing"), () => {};
        const os = ts ? Object.assign({}, EE, ts) : EE;
        let Ps = !0,
          Os = !1;
        const zs = Cs => {
            if (!Ps) return;
            const ts = [];
            let Es = !1;
            Cs.requests.forEach((ss => {
              const Cs = "serverTiming" === ss.entryType;
              if (Cs && Es) return;
              let ks;
              try {
                ks = os.maskRequestFn(ss)
              } catch (ss) {
                return Os || (Os = !0, fE.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(Cs || (Es = !0))
              }
              Cs || (Es = !ks || (ss => !!ss && qE.has(ss))(ks)), ks && ts.push(ks)
            })), ts.length > 0 && ss(ks(ks({}, Cs), {}, {
              requests: ts
            }))
          },
          hs = function(ss, Cs, ts) {
            try {
              ss({
                requests: XE(Cs, ts).flatMap((ss => GE(Cs, {
                  entry: ss,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (ss) {
              fE.error("Failed to capture initial performance entries for network capture", ss)
            }
            const ks = Cs.PerformanceObserver,
              os = null == ks ? void 0 : ks.supportedEntryTypes;
            if (!ks || !Do(os)) return;
            const Es = os.filter((ss => ts.performanceEntryTypeToObserve.includes(ss)));
            if (!Es.length) return;
            const Ps = new ks((ks => {
              ss({
                requests: ks.getEntries().filter((ss => HE(ss) || TE(ss) && ts.initiatorTypes.includes(ss.initiatorType) && (ss => !ts.recordBody && !ts.recordHeaders || "xmlhttprequest" !== ss.initiatorType && "fetch" !== ss.initiatorType)(ss))).flatMap((ss => GE(Cs, {
                  entry: ss,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return Ps.observe({
              entryTypes: Es
            }), () => {
              Ps.disconnect()
            }
          }(zs, Cs, os),
          ps = os.recordHeaders || os.recordBody;
        if (!hs && !ps) return Ps = !1, ME;
        let xs = () => {},
          Ds = () => {};
        return ps && (xs = function(ss, Cs, ts) {
          if (!ts.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const ks = AE("request", ts.recordHeaders),
            os = AE("response", ts.recordHeaders),
            Es = Qo(Cs.XMLHttpRequest.prototype, "open", (Es => function(Ps, Os) {
              let zs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                hs = arguments.length > 3 ? arguments[3] : void 0,
                ps = arguments.length > 4 ? arguments[4] : void 0;
              const xs = this;
              try {
                const Es = new Request(Os),
                  zs = {};
                let hs, ps;
                const Ds = {},
                  qs = xs.setRequestHeader.bind(xs);
                xs.setRequestHeader = (ss, Cs) => (Ds[ss] = Cs, qs(ss, Cs)), ks && (zs.requestHeaders = Ds);
                const fs = xs.send.bind(xs);
                xs.send = ss => (nE({
                  type: "request",
                  headers: Ds,
                  url: Os,
                  recordBody: ts.recordBody
                }) && (zs.requestBody = VE({
                  body: ss,
                  options: ts,
                  url: Os
                })), hs = Cs.performance.now(), fs(ss));
                const Hs = () => {
                    xs.removeEventListener("readystatechange", Ts), xs.removeEventListener("error", Hs), xs.removeEventListener("abort", Hs), xs.removeEventListener("timeout", Hs)
                  },
                  Ts = () => {
                    if (xs.readyState !== xs.DONE) return;
                    Hs(), ps = Cs.performance.now();
                    const ks = {};
                    xs.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((ss => {
                      const Cs = ss.split(": "),
                        ts = Cs.shift(),
                        os = Cs.join(": ");
                      ts && (ks[ts] = os)
                    })), os && (zs.responseHeaders = ks), nE({
                      type: "response",
                      headers: ks,
                      url: Os,
                      recordBody: ts.recordBody
                    }) && (zs.responseBody = VE({
                      body: xs.response,
                      options: ts,
                      url: Os
                    })), vE(Cs, "xmlhttprequest", Es.url, hs, ps).then((ts => {
                      ss({
                        requests: GE(Cs, {
                          entry: ts,
                          method: Ps,
                          status: null == xs ? void 0 : xs.status,
                          networkRequest: zs,
                          start: hs,
                          end: ps,
                          url: Os.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                xs.addEventListener("readystatechange", Ts), xs.addEventListener("error", Hs), xs.addEventListener("abort", Hs), xs.addEventListener("timeout", Hs)
              } catch (ss) {
                fE.error("Failed to instrument XHR for network capture", ss)
              }
              Es.call(xs, Ps, Os.toString(), zs, hs, ps)
            }));
          return () => {
            Es()
          }
        }(zs, Cs, os), Ds = !0 === os.captureFetchSynchronously ? function(ss, Cs, ts) {
          if (!ts.initiatorTypes.includes("fetch")) return () => {};
          const ks = AE("request", ts.recordHeaders),
            os = AE("response", ts.recordHeaders),
            Ps = Qo(Cs, "fetch", (Ps => function(Os, zs) {
              let hs;
              try {
                hs = new Request(Os, zs)
              } catch (ss) {
                fE.error("Failed to instrument fetch for network capture", ss);
                try {
                  return Promise.resolve(Ps(Os, zs))
                } catch (ss) {
                  return new Promise(((ts, ks) => ks(ss)))
                }
              }
              const ps = {};
              let xs, Ds;
              const qs = Es((function*() {
                  try {
                    const ss = {};
                    hs.headers.forEach(((Cs, ts) => {
                      ss[ts] = Cs
                    })), ks && (ps.requestHeaders = ss), !FE(null == zs ? void 0 : zs.body) && nE({
                      type: "request",
                      headers: ss,
                      url: Os,
                      recordBody: ts.recordBody
                    }) && (ps.requestBody = yield LE({
                      r: hs,
                      options: ts,
                      url: Os
                    }))
                  } catch (ss) {
                    fE.error("Failed to record fetch request for network capture", ss)
                  }
                }))(),
                fs = (Hs = Es((function*(ss) {
                  try {
                    const Cs = {};
                    ss.headers.forEach(((ss, ts) => {
                      Cs[ts] = ss
                    })), os && (ps.responseHeaders = Cs), nE({
                      type: "response",
                      headers: Cs,
                      url: Os,
                      recordBody: ts.recordBody
                    }) && (ps.responseBody = yield UE({
                      r: ss,
                      options: ts,
                      url: Os
                    }))
                  } catch (ss) {
                    fE.error("Failed to record fetch response for network capture", ss)
                  }
                })), function(ss) {
                  return Hs.apply(this, arguments)
                });
              var Hs;
              try {
                xs = Cs.performance.now()
              } catch (ss) {}
              let Ts;
              try {
                Ts = SE(Os) ? Ps(hs) : Ps(Os, zs)
              } catch (ss) {
                Ts = new Promise(((ts, ks) => ks(ss)))
              }
              const Ms = Promise.resolve(Ts).then((ss => {
                try {
                  Ds = Cs.performance.now()
                } catch (ss) {}
                return {
                  status: "fulfilled",
                  response: ss
                }
              }), (ss => ({
                status: "rejected",
                error: ss
              })));
              return Es((function*() {
                let ts;
                try {
                  yield qs;
                  const ss = yield Ms;
                  if ("rejected" === ss.status) throw ss.error;
                  return ts = ss.response, yield fs(ts), ts
                } finally {
                  (ks = ts, vE(Cs, "fetch", hs.url, xs, Ds).then((ts => {
                    ss({
                      requests: GE(Cs, {
                        entry: ts,
                        method: hs.method,
                        status: null == ks ? void 0 : ks.status,
                        networkRequest: ps,
                        start: xs,
                        end: Ds,
                        url: hs.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var ks
              }))()
            }));
          return () => {
            Ps()
          }
        }(zs, Cs, os) : function(ss, Cs, ts) {
          if (!ts.initiatorTypes.includes("fetch")) return () => {};
          const ks = AE("request", ts.recordHeaders),
            os = AE("response", ts.recordHeaders),
            Ps = Qo(Cs, "fetch", (Ps => function() {
              var Os = Es((function*(Es, Os) {
                let zs, hs;
                try {
                  zs = new Request(Es, Os)
                } catch (ss) {
                  return fE.error("Failed to instrument fetch for network capture", ss), Ps(Es, Os)
                }
                const ps = {};
                let xs, Ds;
                try {
                  try {
                    const ss = {};
                    zs.headers.forEach(((Cs, ts) => {
                      ss[ts] = Cs
                    })), ks && (ps.requestHeaders = ss), !FE(null == Os ? void 0 : Os.body) && nE({
                      type: "request",
                      headers: ss,
                      url: Es,
                      recordBody: ts.recordBody
                    }) && (ps.requestBody = yield LE({
                      r: zs,
                      options: ts,
                      url: Es
                    }))
                  } catch (ss) {
                    fE.error("Failed to record fetch request for network capture", ss)
                  }
                  xs = Cs.performance.now(), hs = SE(Es) ? yield Ps(zs): yield Ps(Es, Os), Ds = Cs.performance.now();
                  try {
                    const ss = {};
                    hs.headers.forEach(((Cs, ts) => {
                      ss[ts] = Cs
                    })), os && (ps.responseHeaders = ss), nE({
                      type: "response",
                      headers: ss,
                      url: Es,
                      recordBody: ts.recordBody
                    }) && (ps.responseBody = yield UE({
                      r: hs,
                      options: ts,
                      url: Es
                    }))
                  } catch (ss) {
                    fE.error("Failed to record fetch response for network capture", ss)
                  }
                  return hs
                } finally {
                  vE(Cs, "fetch", zs.url, xs, Ds).then((ts => {
                    ss({
                      requests: GE(Cs, {
                        entry: ts,
                        method: zs.method,
                        status: null == hs ? void 0 : hs.status,
                        networkRequest: ps,
                        start: xs,
                        end: Ds,
                        url: zs.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(ss, Cs) {
                return Os.apply(this, arguments)
              }
            }()));
          return () => {
            Ps()
          }
        }(zs, Cs, os)), WE = () => {
          Ps = !1, null == hs || hs(), xs(), Ds(), WE = null
        }, WE
      }
      const rE = "$replay_override_sampling",
        ZE = "$replay_override_linked_flag",
        QE = "$replay_override_url_trigger",
        JE = "$replay_override_event_trigger",
        IE = "$session_is_sampled",
        YE = "$session_recording_url_trigger_activated_session",
        dE = "$session_recording_event_trigger_activated_session",
        eE = "$posthog_sr_group_event_trigger_",
        NE = "$posthog_sr_group_url_trigger_",
        mE = "$sess_rec_flush_size",
        jE = "$sdk_debug_replay_event_trigger_status",
        sP = "$sdk_debug_replay_linked_flag_trigger_status",
        CP = "$sdk_debug_replay_matched_recording_trigger_groups",
        tP = "$sdk_debug_replay_pending_trigger_conditions",
        kP = "$sdk_debug_replay_remote_trigger_matching_config",
        oP = "$sdk_debug_replay_trigger_groups_count",
        EP = "$sdk_debug_replay_url_trigger_status",
        PP = "$sdk_debug_rrweb_attached",
        OP = "$sdk_debug_rrweb_start_attempted",
        zP = "$session_recording_start_reason",
        hP = "disabled",
        pP = "sampled",
        xP = "active",
        DP = "buffering",
        qP = "paused",
        fP = "rrweb_error",
        HP = "trigger_activated",
        TP = "trigger_pending",
        MP = "trigger_disabled";

      function wP(ss, Cs, ts, ks, os, Es) {
        return 0 === Cs ? MP : (null == ss ? void 0 : ss.get_property(ts ? ks + ts : os)) === Es ? HP : TP
      }

      function XP(ss, Cs, ts) {
        return Cs.some((Cs => {
          var ks;
          return "regex" === Cs.matching && (null !== (ks = null == ts ? void 0 : ts.get(Cs.url)) && void 0 !== ks ? ks : new RegExp(Cs.url)).test(ss)
        }))
      }

      function AP(ss) {
        return ss.includes("trigger_activated") ? HP : ss.includes("trigger_pending") ? TP : MP
      }

      function SP(ss) {
        const Cs = new Set(ss);
        switch (Cs.delete(MP), Cs.size) {
          case 0:
            return MP;
          case 1:
            return Array.from(Cs)[0];
          default:
            return TP
        }
      }
      var uP = class {
          constructor(ss) {
            this.q = ss
          }
          triggerStatus(ss) {
            return AP(this.q.map((Cs => Cs.triggerStatus(ss))))
          }
          triggerStatusNoSideEffects(ss) {
            return AP(this.q.map((Cs => Cs.triggerStatusNoSideEffects(ss))))
          }
          stop() {
            this.q.forEach((ss => ss.stop()))
          }
        },
        nP = class {
          constructor(ss) {
            this.q = ss
          }
          triggerStatus(ss) {
            return SP(this.q.map((Cs => Cs.triggerStatus(ss))))
          }
          triggerStatusNoSideEffects(ss) {
            return SP(this.q.map((Cs => Cs.triggerStatusNoSideEffects(ss))))
          }
          stop() {
            this.q.forEach((ss => ss.stop()))
          }
        },
        vP = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return HP
          }
          stop() {}
        };
      const lP = ss => "sessionRecording" in ss;
      var VP = class {
          constructor(ss, Cs) {
            this._instance = ss, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = Cs
          }
          onConfig(ss) {
            var Cs, ts;
            this.j = (lP(ss) ? fo(ss.sessionRecording) ? null === (Cs = ss.sessionRecording) || void 0 === Cs ? void 0 : Cs.urlTriggers : [] : null == ss ? void 0 : ss.urlTriggers) || [], this.B = (lP(ss) ? fo(ss.sessionRecording) ? null === (ts = ss.sessionRecording) || void 0 === ts ? void 0 : ts.urlBlocklist : [] : null == ss ? void 0 : ss.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const ss of this.j)
              if ("regex" === ss.matching && !this.H.has(ss.url)) try {
                this.H.set(ss.url, new RegExp(ss.url))
              } catch (Cs) {
                Lo.error("Invalid URL trigger regex pattern:", ss.url, Cs)
              }
            for (const ss of this.B)
              if ("regex" === ss.matching && !this.U.has(ss.url)) try {
                this.U.set(ss.url, new RegExp(ss.url))
              } catch (Cs) {
                Lo.error("Invalid URL blocklist regex pattern:", ss.url, Cs)
              }
          }
          onRemoteConfig(ss) {
            this.onConfig(ss)
          }
          Z(ss) {
            return wP(this._instance, this.j.length, this.V, NE, YE, ss)
          }
          triggerStatus(ss) {
            const Cs = this.triggerStatusNoSideEffects(ss);
            return this._instance.register_for_session({
              [EP]: Cs
            }), Cs
          }
          triggerStatusNoSideEffects(ss) {
            return this.Z(ss)
          }
          isCurrentUrlBlocked() {
            const ss = Io(this._instance);
            if (!ss) return !1;
            try {
              return XP(ss, this.B, this.U)
            } catch (ss) {
              return !0
            }
          }
          checkUrlBlocklist(ss, Cs) {
            const ts = Io(this._instance);
            if (!ts) return;
            if (ts === this.W) return;
            this.W = ts;
            const ks = this.urlBlocked,
              os = XP(ts, this.B, this.U);
            ks && os || (os && !ks ? ss() : !os && ks && Cs())
          }
          checkUrlTriggerConditions(ss, Cs, ts, ks) {
            const os = Io(this._instance);
            if (!os) return;
            if (os === this.W) return;
            this.W = os;
            const Es = this.urlBlocked,
              Ps = XP(os, this.B, this.U);
            Ps && !Es ? ss() : !Ps && Es && Cs();
            const Os = this.Z(ks) === HP,
              zs = XP(os, this.j, this.H);
            !Os && zs && ts("url", os)
          }
          stop() {
            this.W = ""
          }
        },
        GP = class {
          constructor(ss) {
            this._instance = ss, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const ss = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [sP]: ss
            }), ss
          }
          triggerStatusNoSideEffects() {
            let ss = TP;
            return wo(this.linkedFlag) && (ss = MP), this.linkedFlagSeen && (ss = HP), ss
          }
          onConfig(ss, Cs) {
            var ts;
            if (this.linkedFlag = (lP(ss) ? fo(ss.sessionRecording) ? null === (ts = ss.sessionRecording) || void 0 === ts ? void 0 : ts.linkedFlag : null : null == ss ? void 0 : ss.linkedFlag) || null, !wo(this.linkedFlag) && !this.linkedFlagSeen) {
              const ss = To(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                ts = To(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((ks, os) => {
                let Es = !1;
                if (fo(os) && ss in os) {
                  const Cs = os[ss];
                  Es = Ao(Cs) ? !0 === Cs : ts ? Cs === ts : !!Cs
                }
                const Ps = Es && !this.linkedFlagSeen;
                this.linkedFlagSeen = Es, Ps && Cs(ss, ts)
              }))
            }
          }
          onRemoteConfig(ss, Cs) {
            this.onConfig(ss, Cs)
          }
          stop() {
            this.J()
          }
        },
        aP = class {
          constructor(ss, Cs) {
            this._instance = ss, this.K = [], this.V = Cs
          }
          onConfig(ss) {
            var Cs;
            this.K = (lP(ss) ? fo(ss.sessionRecording) ? null === (Cs = ss.sessionRecording) || void 0 === Cs ? void 0 : Cs.eventTriggers : [] : null == ss ? void 0 : ss.eventTriggers) || []
          }
          onRemoteConfig(ss) {
            this.onConfig(ss)
          }
          X(ss) {
            return wP(this._instance, this.K.length, this.V, eE, dE, ss)
          }
          triggerStatus(ss) {
            const Cs = this.triggerStatusNoSideEffects(ss);
            return this._instance.register_for_session({
              [jE]: Cs
            }), Cs
          }
          triggerStatusNoSideEffects(ss) {
            return this.X(ss)
          }
          checkEventTriggerConditions(ss, Cs, ts) {
            if (0 === this.K.length) return;
            const ks = this.X(ts) === HP,
              os = this.K.includes(ss);
            !ks && os && Cs("event", ss)
          }
          stop() {}
        },
        FP = class {
          constructor(ss, Cs, ts) {
            if (this._instance = ss, this.group = Cs, this.Y = new VP(ss, Cs.id), this.tt = new aP(ss, Cs.id), this.et = new GP(ss), Cs.conditions.events && Cs.conditions.events.length > 0 || Cs.conditions.urls && Cs.conditions.urls.length > 0 || Cs.conditions.flag) {
              const ss = (Cs.conditions.events || []).map((ss => ss.name)),
                ks = {
                  urlTriggers: Cs.conditions.urls || [],
                  eventTriggers: ss,
                  linkedFlag: Cs.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(ks), this.tt.onConfig(ks), this.et.onConfig(ks, ts);
              const os = [this.tt, this.Y, this.et];
              this.nt = "any" === Cs.conditions.matchType ? new uP(os) : new nP(os)
            } else this.nt = new vP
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
                status: Cs
              } = ss;
              return Cs === TP
            })).map((ss => {
              let {
                label: Cs
              } = ss;
              return Cs
            }))
          }
          checkEventTriggerConditions(ss, Cs, ts) {
            this.tt.checkEventTriggerConditions(ss, Cs, ts)
          }
          checkUrlTriggerConditions(ss, Cs, ts, ks) {
            this.Y.checkUrlTriggerConditions(ss, Cs, ts, ks)
          }
          activateTrigger(ss, Cs) {
            var ts;
            const ks = "url" === ss ? NE + this.group.id : eE + this.group.id;
            null === (ts = this._instance.persistence) || void 0 === ts || ts.register({
              [ks]: Cs
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function BP(ss) {
        if (ss.rrwebError) return fP;
        if (!ss.receivedFlags) return DP;
        if (!ss.isRecordingEnabled) return hP;
        if (ss.urlTriggerMatching.urlBlocked) return qP;
        const Cs = !0 === ss.isSampled,
          ts = new uP([ss.eventTriggerMatching, ss.urlTriggerMatching, ss.linkedFlagMatching]).triggerStatus(ss.sessionId);
        return Cs ? pP : "trigger_activated" === ts ? xP : "trigger_pending" === ts ? DP : !1 === ss.isSampled ? hP : xP
      }

      function bP(ss) {
        if (ss.rrwebError) return fP;
        if (!ss.receivedFlags) return DP;
        if (!ss.isRecordingEnabled) return hP;
        if (ss.urlTriggerMatching.urlBlocked) return qP;
        const Cs = new nP([ss.eventTriggerMatching, ss.urlTriggerMatching, ss.linkedFlagMatching]).triggerStatus(ss.sessionId),
          ts = Cs !== MP,
          ks = Ao(ss.isSampled);
        return ts && "trigger_pending" === Cs ? DP : ts && "trigger_disabled" === Cs || ks && !ss.isSampled ? hP : !0 === ss.isSampled ? pP : xP
      }

      function cP() {
        const ss = [];
        return function(Cs, ts) {
          if (fo(ts) || Do(ts)) {
            for (; ss.length > 0 && ss[ss.length - 1] !== this;) ss.pop();
            return ss.includes(ts) ? "[Circular]" : (ss.push(ts), ts)
          }
          return ts
        }
      }

      function KP(ss) {
        try {
          const Cs = JSON.stringify(ss, cP());
          return Cs ? new Blob([Cs]).size : 0
        } catch (ss) {
          return -1
        }
      }

      function RP(ss) {
        if (Mo(ss)) return 4;
        if (Ho(ss)) return 0;
        switch (typeof ss) {
          case "string":
            return ss.length + 2;
          case "number":
            return String(ss).length;
          case "boolean":
            return ss ? 4 : 5;
          case "object": {
            if (Do(ss)) {
              let Cs = 2;
              for (let ts = 0; ss.length > ts; ts++) {
                ts > 0 && (Cs += 1);
                const ks = ss[ts];
                Cs += Ho(ks) || Mo(ks) ? 4 : RP(ks)
              }
              return Cs
            }
            const Cs = ss;
            let ts = 2,
              ks = !0;
            for (const ss in Cs) {
              if (!{}.hasOwnProperty.call(Cs, ss)) continue;
              const os = Cs[ss];
              Ho(os) || (ks || (ts += 1), ks = !1, ts += ss.length + 3 + RP(os))
            }
            return ts
          }
          default:
            return 0
        }
      }

      function LP(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (ss.size >= Cs && ss.data.length > 1) {
          const Cs = Math.floor(ss.data.length / 2),
            ts = ss.sizes.slice(0, Cs),
            ks = ss.sizes.slice(Cs);
          return [LP({
            size: ts.reduce(((ss, Cs) => ss + Cs), 0),
            data: ss.data.slice(0, Cs),
            sizes: ts,
            sessionId: ss.sessionId,
            windowId: ss.windowId
          }), LP({
            size: ks.reduce(((ss, Cs) => ss + Cs), 0),
            data: ss.data.slice(Cs),
            sizes: ks,
            sessionId: ss.sessionId,
            windowId: ss.windowId
          })].flatMap((ss => ss))
        }
        return [ss]
      }
      var gP = Uint8Array,
        UP = Uint16Array,
        yP = Uint32Array,
        WP = new gP([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        iP = new gP([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        rP = new gP([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        ZP = function(ss, Cs) {
          for (var ts = new UP(31), ks = 0; 31 > ks; ++ks) ts[ks] = Cs += 1 << ss[ks - 1];
          var os = new yP(ts[30]);
          for (ks = 1; 30 > ks; ++ks)
            for (var Es = ts[ks]; ts[ks + 1] > Es; ++Es) os[Es] = Es - ts[ks] << 5 | ks;
          return [ts, os]
        },
        QP = ZP(WP, 2),
        JP = QP[1];
      QP[0][28] = 258, JP[258] = 28;
      for (var IP = ZP(iP, 0)[1], YP = new UP(32768), dP = 0; 32768 > dP; ++dP) {
        var eP = (43690 & dP) >>> 1 | (21845 & dP) << 1;
        YP[dP] = ((65280 & (eP = (61680 & (eP = (52428 & eP) >>> 2 | (13107 & eP) << 2)) >>> 4 | (3855 & eP) << 4)) >>> 8 | (255 & eP) << 8) >>> 1
      }
      var NP = function(ss, Cs, ts) {
          for (var ks = ss.length, os = 0, Es = new UP(Cs); ks > os; ++os) ++Es[ss[os] - 1];
          var Ps, Os = new UP(Cs);
          for (os = 0; Cs > os; ++os) Os[os] = Os[os - 1] + Es[os - 1] << 1;
          if (ts) {
            Ps = new UP(1 << Cs);
            var zs = 15 - Cs;
            for (os = 0; ks > os; ++os)
              if (ss[os])
                for (var hs = os << 4 | ss[os], ps = Cs - ss[os], xs = Os[ss[os] - 1]++ << ps, Ds = xs | (1 << ps) - 1; Ds >= xs; ++xs) Ps[YP[xs] >>> zs] = hs
          } else
            for (Ps = new UP(ks), os = 0; ks > os; ++os) Ps[os] = YP[Os[ss[os] - 1]++] >>> 15 - ss[os];
          return Ps
        },
        mP = new gP(288);
      for (dP = 0; 144 > dP; ++dP) mP[dP] = 8;
      for (dP = 144; 256 > dP; ++dP) mP[dP] = 9;
      for (dP = 256; 280 > dP; ++dP) mP[dP] = 7;
      for (dP = 280; 288 > dP; ++dP) mP[dP] = 8;
      var jP = new gP(32);
      for (dP = 0; 32 > dP; ++dP) jP[dP] = 5;
      var sO = NP(mP, 9, 0),
        CO = NP(jP, 5, 0),
        tO = function(ss) {
          return (ss / 8 | 0) + (7 & ss && 1)
        },
        kO = function(ss, Cs, ts) {
          (null == Cs || 0 > Cs) && (Cs = 0), (null == ts || ts > ss.length) && (ts = ss.length);
          var ks = new(ss instanceof UP ? UP : ss instanceof yP ? yP : gP)(ts - Cs);
          return ks.set(ss.subarray(Cs, ts)), ks
        },
        oO = function(ss, Cs, ts) {
          var ks = Cs / 8 | 0;
          ss[ks] |= ts <<= 7 & Cs, ss[ks + 1] |= ts >>> 8
        },
        EO = function(ss, Cs, ts) {
          var ks = Cs / 8 | 0;
          ss[ks] |= ts <<= 7 & Cs, ss[ks + 1] |= ts >>> 8, ss[ks + 2] |= ts >>> 16
        },
        PO = function(ss, Cs) {
          for (var ts = [], ks = 0; ss.length > ks; ++ks) ss[ks] && ts.push({
            s: ks,
            f: ss[ks]
          });
          var os = ts.length,
            Es = ts.slice();
          if (!os) return [new gP(0), 0];
          if (1 == os) {
            var Ps = new gP(ts[0].s + 1);
            return Ps[ts[0].s] = 1, [Ps, 1]
          }
          ts.sort((function(ss, Cs) {
            return ss.f - Cs.f
          })), ts.push({
            s: -1,
            f: 25001
          });
          var Os = ts[0],
            zs = ts[1],
            hs = 0,
            ps = 1,
            xs = 2;
          for (ts[0] = {
              s: -1,
              f: Os.f + zs.f,
              l: Os,
              r: zs
            }; ps != os - 1;) Os = ts[ts[xs].f > ts[hs].f ? hs++ : xs++], zs = ts[hs != ps && ts[xs].f > ts[hs].f ? hs++ : xs++], ts[ps++] = {
            s: -1,
            f: Os.f + zs.f,
            l: Os,
            r: zs
          };
          var Ds = Es[0].s;
          for (ks = 1; os > ks; ++ks) Es[ks].s > Ds && (Ds = Es[ks].s);
          var qs = new UP(Ds + 1),
            fs = OO(ts[ps - 1], qs, 0);
          if (fs > Cs) {
            ks = 0;
            var Hs = 0,
              Ts = fs - Cs,
              Ms = 1 << Ts;
            for (Es.sort((function(ss, Cs) {
                return qs[Cs.s] - qs[ss.s] || ss.f - Cs.f
              })); os > ks; ++ks) {
              var ws = Es[ks].s;
              if (Cs >= qs[ws]) break;
              Hs += Ms - (1 << fs - qs[ws]), qs[ws] = Cs
            }
            for (Hs >>>= Ts; Hs > 0;) {
              var Xs = Es[ks].s;
              Cs > qs[Xs] ? Hs -= 1 << Cs - qs[Xs]++ - 1 : ++ks
            }
            for (; ks >= 0 && Hs; --ks) {
              var As = Es[ks].s;
              qs[As] == Cs && (--qs[As], ++Hs)
            }
            fs = Cs
          }
          return [new gP(qs), fs]
        },
        OO = function(ss, Cs, ts) {
          return -1 == ss.s ? Math.max(OO(ss.l, Cs, ts + 1), OO(ss.r, Cs, ts + 1)) : Cs[ss.s] = ts
        },
        zO = function(ss) {
          for (var Cs = ss.length; Cs && !ss[--Cs];);
          for (var ts = new UP(++Cs), ks = 0, os = ss[0], Es = 1, Ps = function(ss) {
              ts[ks++] = ss
            }, Os = 1; Cs >= Os; ++Os)
            if (ss[Os] == os && Os != Cs) ++Es;
            else {
              if (!os && Es > 2) {
                for (; Es > 138; Es -= 138) Ps(32754);
                Es > 2 && (Ps(Es > 10 ? Es - 11 << 5 | 28690 : Es - 3 << 5 | 12305), Es = 0)
              } else if (Es > 3) {
                for (Ps(os), --Es; Es > 6; Es -= 6) Ps(8304);
                Es > 2 && (Ps(Es - 3 << 5 | 8208), Es = 0)
              }
              for (; Es--;) Ps(os);
              Es = 1, os = ss[Os]
            } return [ts.subarray(0, ks), Cs]
        },
        hO = function(ss, Cs) {
          for (var ts = 0, ks = 0; Cs.length > ks; ++ks) ts += ss[ks] * Cs[ks];
          return ts
        },
        pO = function(ss, Cs, ts) {
          var ks = ts.length,
            os = tO(Cs + 2);
          ss[os] = 255 & ks, ss[os + 1] = ks >>> 8, ss[os + 2] = 255 ^ ss[os], ss[os + 3] = 255 ^ ss[os + 1];
          for (var Es = 0; ks > Es; ++Es) ss[os + Es + 4] = ts[Es];
          return 8 * (os + 4 + ks)
        },
        xO = function(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps) {
          oO(Cs, ps++, ts), ++os[256];
          for (var xs = PO(os, 15), Ds = xs[0], qs = xs[1], fs = PO(Es, 15), Hs = fs[0], Ts = fs[1], Ms = zO(Ds), ws = Ms[0], Xs = Ms[1], As = zO(Hs), Ss = As[0], us = As[1], ns = new UP(19), vs = 0; ws.length > vs; ++vs) ns[31 & ws[vs]]++;
          for (vs = 0; Ss.length > vs; ++vs) ns[31 & Ss[vs]]++;
          for (var ls = PO(ns, 7), Vs = ls[0], Gs = ls[1], as = 19; as > 4 && !Vs[rP[as - 1]]; --as);
          var Fs, Bs, bs, cs, Ks = hs + 5 << 3,
            Rs = hO(os, mP) + hO(Es, jP) + Ps,
            Ls = hO(os, Ds) + hO(Es, Hs) + Ps + 14 + 3 * as + hO(ns, Vs) + (2 * ns[16] + 3 * ns[17] + 7 * ns[18]);
          if (Rs >= Ks && Ls >= Ks) return pO(Cs, ps, ss.subarray(zs, zs + hs));
          if (oO(Cs, ps, 1 + (Rs > Ls)), ps += 2, Rs > Ls) {
            Fs = NP(Ds, qs, 0), Bs = Ds, bs = NP(Hs, Ts, 0), cs = Hs;
            var gs = NP(Vs, Gs, 0);
            for (oO(Cs, ps, Xs - 257), oO(Cs, ps + 5, us - 1), oO(Cs, ps + 10, as - 4), ps += 14, vs = 0; as > vs; ++vs) oO(Cs, ps + 3 * vs, Vs[rP[vs]]);
            ps += 3 * as;
            for (var Us = [ws, Ss], ys = 0; 2 > ys; ++ys) {
              var Ws = Us[ys];
              for (vs = 0; Ws.length > vs; ++vs) oO(Cs, ps, gs[is = 31 & Ws[vs]]), ps += Vs[is], is > 15 && (oO(Cs, ps, Ws[vs] >>> 5 & 127), ps += Ws[vs] >>> 12)
            }
          } else Fs = sO, Bs = mP, bs = CO, cs = jP;
          for (vs = 0; Os > vs; ++vs)
            if (ks[vs] > 255) {
              var is;
              EO(Cs, ps, Fs[257 + (is = ks[vs] >>> 18 & 31)]), ps += Bs[is + 257], is > 7 && (oO(Cs, ps, ks[vs] >>> 23 & 31), ps += WP[is]);
              var rs = 31 & ks[vs];
              EO(Cs, ps, bs[rs]), ps += cs[rs], rs > 3 && (EO(Cs, ps, ks[vs] >>> 5 & 8191), ps += iP[rs])
            } else EO(Cs, ps, Fs[ks[vs]]), ps += Bs[ks[vs]];
          return EO(Cs, ps, Fs[256]), ps + Bs[256]
        },
        DO = new yP([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        qO = (new gP(0), function() {
          for (var ss = new yP(256), Cs = 0; 256 > Cs; ++Cs) {
            for (var ts = Cs, ks = 9; --ks;) ts = (1 & ts && 3988292384) ^ ts >>> 1;
            ss[Cs] = ts
          }
          return ss
        }()),
        fO = function(ss, Cs, ts) {
          for (; ts; ++Cs) ss[Cs] = ts, ts >>>= 8
        };

      function HO(ss, Cs) {
        var ts = "";
        if (!Cs && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(ss);
        for (var ks = 0; ss.length > ks;) {
          var os = ss[ks++];
          128 > os || Cs ? ts += String.fromCharCode(os) : 224 > os ? ts += String.fromCharCode((31 & os) << 6 | 63 & ss[ks++]) : 240 > os ? ts += String.fromCharCode((15 & os) << 12 | (63 & ss[ks++]) << 6 | 63 & ss[ks++]) : (os = ((15 & os) << 18 | (63 & ss[ks++]) << 12 | (63 & ss[ks++]) << 6 | 63 & ss[ks++]) - 65536, ts += String.fromCharCode(55296 | os >> 10, 56320 | 1023 & os))
        }
        return ts
      }
      var TO = class {
        constructor(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var ts, ks, os, Es;
          this._rrweb = ss, this.it = Cs, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const ss = Date.now(),
              Cs = ss - this.ot;
            Cs > 0 ? (this.ct = Math.min(this.dt, this.ct + Cs / 1e3 * this.ht), this.ot = ss) : this.ot = ss
          }, this.ft = ss => {
            if (!this.rt[ss]) {
              var Cs, ts;
              this.rt[ss] = !0;
              const ks = this.vt(ss);
              null === (Cs = (ts = this.it).onBlockedNode) || void 0 === Cs || Cs.call(ts, ss, ks)
            }
          }, this.yt = ss => {
            const Cs = this.vt(ss);
            if ("svg" !== (null == Cs ? void 0 : Cs.nodeName) && Cs instanceof Element) {
              const ss = Cs.closest("svg");
              if (ss) return [this._rrweb.mirror.getId(ss), ss]
            }
            return [ss, Cs]
          }, this.vt = ss => this._rrweb.mirror.RPs(ss), this.bt = ss => {
            var Cs, ts, ks, os, Es, Ps, Os, zs;
            return (null !== (Cs = null === (ts = ss.removes) || void 0 === ts ? void 0 : ts.length) && void 0 !== Cs ? Cs : 0) + (null !== (ks = null === (os = ss.attributes) || void 0 === os ? void 0 : os.length) && void 0 !== ks ? ks : 0) + (null !== (Es = null === (Ps = ss.texts) || void 0 === Ps ? void 0 : Ps.length) && void 0 !== Es ? Es : 0) + (null !== (Os = null === (zs = ss.adds) || void 0 === zs ? void 0 : zs.length) && void 0 !== Os ? Os : 0)
          }, this.throttleMutations = ss => {
            if (3 !== ss.type || 0 !== ss.data.source) return ss;
            const Cs = ss.data,
              ts = this.bt(Cs);
            if (Cs.attributes) {
              const ss = Cs.attributes.length;
              Cs.attributes = Cs.attributes.filter((ss => {
                const [Cs] = this.yt(ss.id);
                return !this.wt.consumeRateLimit(Cs) && ss
              }));
              const ts = ss - Cs.attributes.length;
              var ks, os;
              ts > 0 && (null === (ks = (os = this.it).onDroppedAttributeMutations) || void 0 === ks || ks.call(os, ts))
            }
            const Es = this.bt(Cs);
            if (0 === Es && ts !== Es) return;
            if (this.kt) return ss;
            this.ut();
            const Ps = RP(ss);
            var Os, zs;
            return Ps > this.ct ? (null === (Os = (zs = this.it).onDroppedOversizedMutation) || void 0 === Os || Os.call(zs, Ps), void this._t()) : (this.ct -= Ps, ss)
          }, this._t = () => {
            if (this.St) return;
            const ss = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var ss, Cs;
              this.St = void 0, this.st = Date.now(), null === (ss = (Cs = this.it).requestFullSnapshot) || void 0 === ss || ss.call(Cs)
            }), ss)
          }, this.wt = new no({
            bucketSize: null !== (ts = this.it.bucketSize) && void 0 !== ts ? ts : 100,
            refillRate: null !== (ks = this.it.refillRate) && void 0 !== ks ? ks : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: Lo
          }), this.dt = null !== (os = this.it.bytesBucketSize) && void 0 !== os ? os : 0, this.ht = null !== (Es = this.it.bytesRefillRate) && void 0 !== Es ? Es : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const Ps = this.it.resyncIntervalMs;
          this.xt = Xo(Ps) && Number.isFinite(Ps) && Ps > 0 ? Ps : 3e5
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
        return Xo(ss) && isFinite(ss) && Math.floor(ss) === ss
      }), ko && !Ho(ko.crypto) && crypto;
      let MO = null;
      const wO = {
        At() {
          if (!Mo(MO)) return MO;
          if (MO = !0, Ho(ko)) MO = !1;
          else try {
            const ss = "__support__";
            wO.$t(ss, "xyz"), '"xyz"' !== wO.Ot(ss) && (MO = !1), wO.Pt(ss)
          } catch (ss) {
            MO = !1
          }
          return MO
        },
        Lt(ss) {
          Lo.error("sessionStorage error: ", ss)
        },
        Ot(ss) {
          try {
            return null == ko ? void 0 : ko.sessionStorage.getItem(ss)
          } catch (ss) {
            wO.Lt(ss)
          }
          return null
        },
        Dt(ss) {
          try {
            return JSON.parse(wO.Ot(ss)) || null
          } catch (ss) {}
          return null
        },
        $t(ss, Cs) {
          try {
            return null == ko || ko.sessionStorage.setItem(ss, JSON.stringify(Cs)), !0
          } catch (ss) {
            wO.Lt(ss)
          }
          return !1
        },
        Pt(ss) {
          try {
            null == ko || ko.sessionStorage.removeItem(ss)
          } catch (ss) {
            wO.Lt(ss)
          }
        }
      };
      Ko.DEBUG = !1, Ko.LIB_VERSION = "1.438.7", Ko.LIB_NAME = "web";
      var XO = Ko,
        AO = class {
          constructor(ss) {
            if (!ss.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = ss.get_property.bind(ss), this.Nt = ss.persistence.set_property.bind(ss.persistence)
          }
          trackSize(ss, Cs) {
            this.Nt(mE, {
              sessionId: ss,
              size: this.currentTrackedSize(ss) + Cs
            })
          }
          currentTrackedSize(ss) {
            const Cs = this.Ft(mE);
            return fo(ts = Cs) && To(ts.sessionId) && Xo(ts.size) && Cs.sessionId === ss ? Cs.size : 0;
            var ts
          }
        };

      function SO(ss, Cs) {
        return function(ss) {
          let Cs = 0;
          for (let ts = 0; ss.length > ts; ts++) Cs = (Cs << 5) - Cs + ss.charCodeAt(ts), Cs |= 0;
          return Math.abs(Cs)
        }(ss) % 100 < uo(100 * Cs, 0, 100, Lo)
      }
      const uO = (ss, Cs) => {
          if (!(ss => {
              try {
                new RegExp(ss)
              } catch (ss) {
                return !1
              }
              return !0
            })(Cs)) return !1;
          try {
            return new RegExp(Cs).test(ss)
          } catch (ss) {
            return !1
          }
        },
        nO = ss => ss.toLowerCase(),
        vO = {
          exact: (ss, Cs) => Cs.some((Cs => ss.some((ss => Cs === ss)))),
          is_not: (ss, Cs) => Cs.every((Cs => ss.every((ss => Cs !== ss)))),
          regex: (ss, Cs) => Cs.some((Cs => ss.some((ss => uO(Cs, ss))))),
          not_regex: (ss, Cs) => Cs.every((Cs => ss.every((ss => !uO(Cs, ss))))),
          icontains: (ss, Cs) => Cs.map(nO).some((Cs => ss.map(nO).some((ss => Cs.includes(ss))))),
          not_icontains: (ss, Cs) => Cs.map(nO).every((Cs => ss.map(nO).every((ss => !Cs.includes(ss))))),
          gt: (ss, Cs) => Cs.some((Cs => {
            const ts = parseFloat(Cs);
            return !isNaN(ts) && ss.some((ss => ts > parseFloat(ss)))
          })),
          lt: (ss, Cs) => Cs.some((Cs => {
            const ts = parseFloat(Cs);
            return !isNaN(ts) && ss.some((ss => ts < parseFloat(ss)))
          }))
        },
        lO = new Set(["is_not", "not_icontains", "not_regex"]);

      function VO(ss, Cs, ts) {
        return !ss || 0 === ss.length || ss.every((ss => {
          const ks = "person" === ss.type ? ts : Cs,
            os = null == ks ? void 0 : ks[ss.key],
            Es = ss.operator || "exact";
          if (Ho(os) || Mo(os)) return lO.has(Es);
          const Ps = vO[Es];
          return !!Ps && !Ho(ss.value) && !Mo(ss.value) && Ps(Do(ss.value) ? ss.value.map(String) : [String(ss.value)], Do(os) ? os.map(String) : [String(os)])
        }))
      }
      const GO = go("[SessionRecording]");

      function aO(ss, Cs) {
        return Cs ? ss : "!" + ss
      }

      function FO(ss, Cs) {
        return ss === Cs || ss !== "!" + Cs && null
      }
      var BO = class {
          constructor(ss, Cs, ts, ks, os, Es, Ps) {
            this._instance = ss, this.Y = Cs, this.tt = ts, this.et = ks, this.qt = os, this.jt = Es, this.Bt = Ps, this.zt = null, this.Ht = bP
          }
          onRemoteConfig(ss) {
            this.zt = Xo(ss.sampleRate) ? ss.sampleRate : null, "any" === ss.triggerMatchType ? (this.Ut = new uP([this.tt, this.Y]), this.Ht = BP) : (this.Ut = new nP([this.tt, this.Y]), this.Ht = bP), this._instance.register_for_session({
              [kP]: ss.triggerMatchType
            }), this.Y.onConfig(ss), this.tt.onConfig(ss), this.et.onConfig(ss, ((ss, Cs) => {
              this.qt("linked_flag_matched", {
                flag: ss,
                variant: Cs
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
            const Cs = this._instance.get_property("$session_recording_remote_config"),
              ts = null == Cs ? void 0 : Cs.minimumDurationMilliseconds;
            return Xo(ts) ? ts : null
          }
          checkUrlTriggers(ss, Cs, ts, ks) {
            this.Y.checkUrlTriggerConditions(Cs, ts, ks, ss)
          }
          setupEventTriggerListeners(ss, Cs, ts) {
            if (0 !== this.tt.K.length && wo(this.Wt)) return this.Wt = ss((ss => {
              try {
                this.tt.checkEventTriggerConditions(ss.event, ts, Cs)
              } catch (ss) {
                GO.error("Could not activate event trigger", ss)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ss) {
            var Cs;
            const ts = this.zt;
            var ks, os;
            if (!Xo(ts)) return null === (ks = this._instance.persistence) || void 0 === ks || ks.unregister("$session_is_sampled"), void(null === (os = this._instance.persistence) || void 0 === os || os.unregister("$replay_sample_rate"));
            const Es = this._instance.get_property(IE),
              Ps = this._instance.get_property("$replay_sample_rate"),
              Os = FO(Es, ss),
              zs = Xo(Ps) && Ps !== ts,
              hs = Ho(Ps) && Es === ss,
              ps = zs || hs || !Ao(Os),
              xs = ps ? SO(ss, ts) : Os;
            ps && (xs ? this.qt("sampled") : GO.warn(`Sample rate (${ts}) has determined that this sessionId (${ss}) will not be sent to the server.`)), null === (Cs = this._instance.persistence) || void 0 === Cs || Cs.register({
              $session_is_sampled: aO(ss, xs),
              $replay_sample_rate: Mo(Ps) && Es === ss ? null : ts
            })
          }
          ensureSamplingDecision(ss) {
            if (!Xo(this.zt)) return;
            const Cs = this._instance.get_property(IE);
            Ao(FO(Cs, ss)) || this.makeSamplingDecisions(ss)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var ss, Cs, ts, ks, os;
            null === (ss = this._instance.persistence) || void 0 === ss || ss.unregister("$session_recording_event_trigger_activated_session"), null === (Cs = this._instance.persistence) || void 0 === Cs || Cs.unregister("$session_recording_url_trigger_activated_session"), null === (ts = this._instance.persistence) || void 0 === ts || ts.unregister("$session_is_sampled"), null === (ks = this._instance.persistence) || void 0 === ks || ks.unregister("$replay_sample_rate"), null === (os = this._instance.persistence) || void 0 === os || os.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(ss) {}
          hasPendingTriggers(ss) {
            var Cs;
            return (null === (Cs = this.Ut) || void 0 === Cs ? void 0 : Cs.triggerStatus(ss)) === TP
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
                status: Cs
              } = ss;
              return Cs === TP
            })).map((ss => {
              let {
                label: Cs
              } = ss;
              return Cs
            }))
          }
          stop() {
            var ss;
            null === (ss = this.Wt) || void 0 === ss || ss.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        bO = class {
          constructor(ss, Cs, ts, ks, os) {
            this._instance = ss, this.Y = Cs, this.qt = ts, this.Vt = ks, this.Bt = os, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(ss) {
            ss.triggerGroups && 0 !== ss.triggerGroups.length ? (this.Jt(ss.triggerGroups), this._instance.register_for_session({
              [kP]: "v2_trigger_groups",
              [oP]: ss.triggerGroups.length
            }), this.Y.onConfig(ss)) : GO.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(ss) {
            return function(ss) {
              if (ss.rrwebError) return fP;
              if (!ss.receivedFlags) return DP;
              if (!ss.isRecordingEnabled) return hP;
              if (ss.urlTriggerMatching.urlBlocked) return qP;
              const Cs = ss.triggerGroupMatchers,
                ts = ss.triggerGroupSamplingResults;
              if (0 === Cs.length) return hP;
              let ks = !1,
                os = !1;
              for (const Es of Cs) {
                const Cs = Es.triggerStatus(ss.sessionId);
                if ("trigger_activated" === Cs) {
                  const ss = Es.group.id,
                    Cs = ts.get(ss);
                  Ho(Cs) ? Lo.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: ss
                  }) : !0 === Cs && (os = !0)
                } else "trigger_pending" === Cs && (ks = !0)
              }
              return os ? pP : ks ? DP : hP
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
            let Cs = null;
            for (const ts of this.Gt)
              if ("trigger_activated" === ts.triggerStatus(ss)) {
                const ss = ts.group.minDurationMs;
                Xo(ss) && (Mo(Cs) || Cs > ss) && (Cs = ss)
              } return Cs
          }
          checkUrlTriggers(ss, Cs, ts, ks) {
            this.Y.checkUrlBlocklist(Cs, ts);
            for (const os of this.Gt) os.checkUrlTriggerConditions(Cs, ts, (Cs => {
              this.Kt(os, void 0) && (os.activateTrigger(Cs, ss), this.updateActiveTriggers(ss), this.Bt(Cs))
            }), ss)
          }
          setupEventTriggerListeners(ss, Cs, ts) {
            return this.Wt = ss((ss => {
              var ts;
              if (this.Zt) return GO.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (ts = this.Wt) || void 0 === ts || ts.call(this), void(this.Wt = void 0);
              try {
                for (const ts of this.Gt) ts.checkEventTriggerConditions(ss.event, (ks => {
                  if (!this.Kt(ts, ss.properties)) return;
                  const os = (ts.group.conditions.events || []).filter((Cs => Cs.name === ss.event)),
                    Es = this._instance.get_property(Yo);
                  os.some((Cs => !Cs.properties || 0 === Cs.properties.length || VO(Cs.properties, ss.properties, Es))) && (ts.activateTrigger(ks, Cs), this.updateActiveTriggers(Cs), this.Bt(ks))
                }), Cs)
              } catch (ss) {
                GO.error("Could not activate event trigger for trigger groups", ss)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ss) {
            for (const ts of this.Gt) {
              var Cs;
              const ks = ts.group,
                os = ks.id,
                Es = ks.sampleRate,
                Ps = "$posthog_sr_group_sampling_" + os,
                Os = this._instance.get_property(Ps);
              let zs = null,
                hs = !1,
                ps = !1,
                xs = !1;
              if (fo(Os)) {
                const Cs = Os.sessionId,
                  ts = Os.sampleRate,
                  ks = Os.sampled;
                hs = "string" == typeof Cs && Cs !== ss, ps = Xo(ts) && ts !== Es, zs = Cs === ss && Xo(ts) && ts === Es && Ao(ks) ? ks : null
              } else zs = Os === ss || null, hs = "string" == typeof Os && Os !== ss, xs = Os === ss;
              const Ds = hs || ps || xs || !Ao(zs),
                qs = Ds ? SO(ss + os, Es) : zs;
              Ds && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: os,
                group_name: ks.name,
                sampleRate: Es,
                isSampled: qs
              }), this.Qt.set(os, qs), null === (Cs = this._instance.persistence) || void 0 === Cs || Cs.register({
                [Ps]: {
                  sessionId: ss,
                  sampleRate: Es,
                  sampled: qs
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
            var ss, Cs, ts;
            null === (ss = this._instance.persistence) || void 0 === ss || ss.unregister("$session_is_sampled"), null === (Cs = this._instance.persistence) || void 0 === Cs || Cs.unregister("$replay_sample_rate"), null === (ts = this._instance.persistence) || void 0 === ts || ts.unregister("$session_past_minimum_duration");
            for (const Ps of this.Gt) {
              var ks, os, Es;
              const ss = Ps.group.id;
              null === (ks = this._instance.persistence) || void 0 === ks || ks.unregister("$posthog_sr_group_event_trigger_" + ss), null === (os = this._instance.persistence) || void 0 === os || os.unregister("$posthog_sr_group_url_trigger_" + ss), null === (Es = this._instance.persistence) || void 0 === Es || Es.unregister("$posthog_sr_group_sampling_" + ss)
            }
          }
          updateActiveTriggers(ss) {
            const Cs = [];
            for (const ts of this.Gt) {
              const ks = ts.group,
                os = ks.id,
                Es = "trigger_activated" === ts.triggerStatus(ss),
                Ps = !0 === this.Qt.get(os);
              Es && Cs.push({
                id: os,
                name: ks.name,
                matched: !0,
                sampled: Ps
              })
            }
            this._instance.register_for_session({
              [CP]: Cs
            })
          }
          hasPendingTriggers(ss) {
            for (const Cs of this.Gt)
              if ("trigger_pending" === Cs.triggerStatus(ss)) return !0;
            return !1
          }
          getPendingTriggerConditions(ss) {
            return this.Gt.flatMap((Cs => "trigger_pending" !== Cs.triggerStatusNoSideEffects(ss) ? [] : Cs.getPendingTriggerConditions(ss).map((ss => `trigger group "${Cs.group.name}": ${ss}`))))
          }
          stop() {
            var ss;
            null === (ss = this.Wt) || void 0 === ss || ss.call(this), this.Wt = void 0, this.Gt.forEach((ss => ss.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(ss, Cs) {
            const ts = ss.group.conditions.properties;
            return !ts || 0 === ts.length || VO(ts, Cs, this._instance.get_property(Yo))
          }
          Jt(ss) {
            this.Gt.forEach((ss => ss.stop())), this.Gt = [], this.Qt.clear();
            for (const Cs of ss) {
              const ss = new FP(this._instance, Cs, ((ss, ts) => {
                this.qt("linked_flag_matched", {
                  flag: ss,
                  variant: ts,
                  group_id: Cs.id,
                  group_name: Cs.name
                }), this.Bt()
              }));
              this.Gt.push(ss)
            }
          }
        };
      const cO = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        KO = 1e5,
        RO = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        LO = [],
        gO = () => !1,
        UO = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        yO = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        WO = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        iO = "Accommodation AdministrativeArea Country Place State".split(" "),
        rO = {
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
            potentialAction: yO,
            publisher: WO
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
            item: LO
          },
          Offer: {
            seller: WO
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
            manufacturer: WO,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: WO,
            areaServed: iO,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: LO
          }
        },
        ZO = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), rO.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), rO.Event],
          [WO, rO.Organization],
          [iO, rO.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), rO.Product]
        ];

      function QO(ss, Cs) {
        return po.call(ss, Cs) ? ss[Cs] : void 0
      }

      function JO(ss) {
        const Cs = typeof ss;
        return Mo(ss) || "string" === Cs || "number" === Cs || "boolean" === Cs
      }

      function IO(ss, Cs) {
        return Cs && function(ss) {
          return To(ss) && /^(https?:\/\/|\/|\.\.?\/)/i.test(ss.trim())
        }(ss) ? Cs(ss.trim()) || void 0 : ss
      }

      function YO(ss, Cs) {
        return Do(ss) && ss.every(JO) ? ss.map((ss => IO(ss, Cs))).filter((ss => !Ho(ss))) : JO(ss) ? IO(ss, Cs) : void 0
      }

      function dO(ss, Cs) {
        if ("string" != typeof ss) return;
        const ts = ss.trim(),
          ks = ts.indexOf("#"),
          os = 0 > ks ? ts : ts.slice(ks + 1);
        if (os && !(0 > ks && (/^[a-z][a-z\d+.-]*:/i.test(ts) || ts.includes("/") || ts.includes("?")))) try {
          return Cs(os) ? os : void 0
        } catch (ss) {
          return
        }
      }

      function eO(ss) {
        if (po.call(rO, ss)) return rO[ss];
        for (const [Cs, ts] of ZO)
          if (Cs.includes(ss)) return ts
      }

      function NO(ss, Cs, ts) {
        Object.defineProperty(ss, Cs, {
          configurable: !0,
          enumerable: !0,
          value: ts,
          writable: !0
        })
      }

      function mO(ss, Cs, ts, ks) {
        if (Do(ss)) {
          const os = ss.map((ss => mO(ss, Cs, ts, ks))).filter((ss => !Ho(ss)));
          return os.length ? os : void 0
        }
        return jO(ss, Cs, ts, ks) || void 0
      }

      function jO(ss, Cs, ts, ks) {
        if (!fo(ss) || ! function(ss) {
            return ss.remainingNodes ? (ss.remainingNodes--, !0) : (ss.exceeded = !0, !1)
          }(ts)) return null;
        const os = QO(ss, "@type"),
          Es = function(ss) {
            const Cs = new Set,
              ts = "string" == typeof ss ? [ss] : Do(ss) ? ss : [],
              ks = [];
            for (const os of ts) {
              if ("string" != typeof os) continue;
              const ss = os.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= ss.length && RO.test(ss) && !Cs.has(ss) && (Cs.add(ss), ks.push(ss), 20 === ks.length)) break
            }
            return ks
          }(os),
          Ps = Es.filter((ss => !!eO(ss) && (!ks || !ks.length || ks.includes(ss)))),
          Os = {};
        for (const hs of UO) {
          const ks = "@type" === hs ? Es.length ? "string" == typeof os ? Es[0] : Es : void 0 : "@id" === hs ? dO(QO(ss, hs), Cs) : YO(QO(ss, hs), ts.maskUrl);
          Ho(ks) || NO(Os, hs, ks)
        }
        for (const hs of Ps) {
          const ks = eO(hs);
          for (const os of Object.keys(ks)) {
            const Es = QO(ss, os),
              Ps = ks[os];
            if (!0 === Ps) {
              const ss = YO(Es, ts.maskUrl);
              Ho(ss) || NO(Os, os, ss)
            } else {
              const ss = mO(Es, Cs, ts, Ps);
              Ho(ss) || NO(Os, os, ss)
            }
          }
        }
        const zs = mO(QO(ss, "@graph"), Cs, ts);
        return Ho(zs) || NO(Os, "@graph", zs), Object.keys(Os).length ? Os : null
      }

      function sz(ss, Cs, ts) {
        if (!fo(ss)) return null;
        const os = QO(ss, "@context");
        if ("string" != typeof os || !/^https?:\/\/schema\.org\/?$/.test(os)) return null;
        const Es = jO(ss, Cs, ts);
        return Es ? ks({
          "@context": "https://schema.org"
        }, Es) : null
      }

      function Cz(ss) {
        var Cs;
        return "SCRIPT" === ss.nodeName && "application/ld+json" === (null === (Cs = ss.getAttribute("type")) || void 0 === Cs ? void 0 : Cs.trim().toLowerCase())
      }

      function tz(ss, Cs, ts) {
        if ("string" == typeof Cs ? ss.classList.contains(Cs) : Cs && Array.from(ss.classList).some((ss => (Cs.lastIndex = 0, Cs.test(ss))))) return !0;
        try {
          return !!ts && ss.matches(ts)
        } catch (ss) {
          return !1
        }
      }

      function kz(ss, Cs, ts) {
        for (let ks = ss; ks;) {
          if (tz(ks, Cs, ts)) return !0;
          const ss = ks.parentNode;
          ks = ks.parentElement || (ss && ss.nodeType === ss.DOCUMENT_FRAGMENT_NODE ? ss.host : null)
        }
        return !1
      }

      function oz(ss) {
        return Cz(ss) ? [ss] : ss.nodeType !== ss.ELEMENT_NODE ? [] : Array.from(ss.querySelectorAll("script")).filter(Cz)
      }

      function Ez(ss) {
        return fo(ss) ? ss.network_timing : ss
      }
      const Pz = go("[SessionRecording]"),
        Oz = [1, 2, 3, 4, 5, 6, 7, 12],
        zz = ss => ({
          rrwebMethod: ss,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function hz() {
        var ss;
        return null == zo || null === (ss = zo.__PosthogExtensions__) || void 0 === ss ? void 0 : ss.rrweb
      }

      function pz() {
        var ss;
        return null === (ss = hz()) || void 0 === ss ? void 0 : ss.record
      }

      function xz(ss) {
        try {
          return JSON.stringify(ss)
        } catch (Cs) {
          if (Cs instanceof RangeError) throw Cs;
          return JSON.stringify(ss, cP())
        }
      }

      function Dz(ss) {
        return HO(function(ss, Cs) {
          void 0 === Cs && (Cs = {});
          var ts = function() {
              var ss = 4294967295;
              return {
                p(Cs) {
                  for (var ts = ss, ks = 0; Cs.length > ks; ++ks) ts = qO[255 & ts ^ Cs[ks]] ^ ts >>> 8;
                  ss = ts
                },
                d: () => 4294967295 ^ ss
              }
            }(),
            ks = ss.length;
          ts.p(ss);
          var os, Es, Ps, Os, zs = (Os = 10 + ((os = Cs).filename && os.filename.length + 1 || 0), function(ss, Cs, ts, ks, os, Es) {
              var Ps = ss.length,
                Os = new gP(ks + Ps + 5 * (1 + Math.floor(Ps / 7e3)) + 8),
                zs = Os.subarray(ks, Os.length - 8),
                hs = 0;
              if (!Cs || 8 > Ps)
                for (var ps = 0; Ps >= ps; ps += 65535) {
                  var xs = ps + 65535;
                  Ps > xs ? hs = pO(zs, hs, ss.subarray(ps, xs)) : (zs[ps] = Es, hs = pO(zs, hs, ss.subarray(ps, Ps)))
                } else {
                  for (var Ds = DO[Cs - 1], qs = Ds >>> 13, fs = 8191 & Ds, Hs = (1 << ts) - 1, Ts = new UP(32768), Ms = new UP(Hs + 1), ws = Math.ceil(ts / 3), Xs = 2 * ws, As = function(Cs) {
                      return (ss[Cs] ^ ss[Cs + 1] << ws ^ ss[Cs + 2] << Xs) & Hs
                    }, Ss = new yP(25e3), us = new UP(288), ns = new UP(32), vs = 0, ls = 0, Vs = (ps = 0, 0), Gs = 0, as = 0; Ps > ps; ++ps) {
                    var Fs = As(ps),
                      Bs = 32767 & ps,
                      bs = Ms[Fs];
                    if (Ts[Bs] = bs, Ms[Fs] = Bs, ps >= Gs) {
                      var cs = Ps - ps;
                      if ((vs > 7e3 || Vs > 24576) && cs > 423) {
                        hs = xO(ss, zs, 0, Ss, us, ns, ls, Vs, as, ps - as, hs), Vs = vs = ls = 0, as = ps;
                        for (var Ks = 0; 286 > Ks; ++Ks) us[Ks] = 0;
                        for (Ks = 0; 30 > Ks; ++Ks) ns[Ks] = 0
                      }
                      var Rs = 2,
                        Ls = 0,
                        gs = fs,
                        Us = Bs - bs & 32767;
                      if (cs > 2 && Fs == As(ps - Us))
                        for (var ys = Math.min(qs, cs) - 1, Ws = Math.min(32767, ps), is = Math.min(258, cs); Ws >= Us && --gs && Bs != bs;) {
                          if (ss[ps + Rs] == ss[ps + Rs - Us]) {
                            for (var rs = 0; is > rs && ss[ps + rs] == ss[ps + rs - Us]; ++rs);
                            if (rs > Rs) {
                              if (Rs = rs, Ls = Us, rs > ys) break;
                              var Zs = Math.min(Us, rs - 2),
                                Qs = 0;
                              for (Ks = 0; Zs > Ks; ++Ks) {
                                var Is = ps - Us + Ks + 32768 & 32767,
                                  Ys = Is - Ts[Is] + 32768 & 32767;
                                Ys > Qs && (Qs = Ys, bs = Is)
                              }
                            }
                          }
                          Us += (Bs = bs) - (bs = Ts[Bs]) + 32768 & 32767
                        }
                      if (Ls) {
                        Ss[Vs++] = 268435456 | JP[Rs] << 18 | IP[Ls];
                        var ds = 31 & JP[Rs],
                          es = 31 & IP[Ls];
                        ls += WP[ds] + iP[es], ++us[257 + ds], ++ns[es], Gs = ps + Rs, ++vs
                      } else Ss[Vs++] = ss[ps], ++us[ss[ps]]
                    }
                  }
                  hs = xO(ss, zs, Es, Ss, us, ns, ls, Vs, as, ps - as, hs)
                }
              return kO(Os, 0, ks + tO(hs) + 8)
            }(Es = ss, null == (Ps = Cs).level ? 6 : Ps.level, null == Ps.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Es.length)))) : 12 + Ps.mem, Os, 0, !0)),
            hs = zs.length;
          return function(ss, Cs) {
            var ts = Cs.filename;
            if (ss[0] = 31, ss[1] = 139, ss[2] = 8, ss[8] = 2 > Cs.level ? 4 : 9 == Cs.level ? 2 : 0, ss[9] = 3, 0 != Cs.mtime && fO(ss, 4, Math.floor(new Date(Cs.mtime || Date.now()) / 1e3)), ts) {
              ss[3] = 8;
              for (var ks = 0; ts.length >= ks; ++ks) ss[ks + 10] = ts.charCodeAt(ks)
            }
          }(zs, Cs), fO(zs, hs - 8, ts.d()), fO(zs, hs - 4, ks), zs
        }(function(ss) {
          var Cs = ss.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ss);
          for (var ts = new gP(ss.length + (ss.length >>> 1)), ks = 0, os = function(ss) {
              ts[ks++] = ss
            }, Es = 0; Cs > Es; ++Es) {
            if (ks + 5 > ts.length) {
              var Ps = new gP(ks + 8 + (Cs - Es << 1));
              Ps.set(ts), ts = Ps
            }
            var Os = ss.charCodeAt(Es);
            128 > Os ? os(Os) : 2048 > Os ? (os(192 | Os >>> 6), os(128 | 63 & Os)) : Os > 55295 && 57344 > Os ? (os(240 | (Os = 65536 + (1047552 & Os) | 1023 & ss.charCodeAt(++Es)) >>> 18), os(128 | Os >>> 12 & 63), os(128 | Os >>> 6 & 63), os(128 | 63 & Os)) : (os(224 | Os >>> 12), os(128 | Os >>> 6 & 63), os(128 | 63 & Os))
          }
          return kO(ts, 0, ks)
        }(xz(ss))), !0)
      }

      function qz(ss) {
        return fz.apply(this, arguments)
      }

      function fz() {
        return fz = Es((function*(ss) {
          const Cs = yield function(ss) {
            return bo.apply(this, arguments)
          }(xz(ss), XO.DEBUG, {
            rethrow: !0
          });
          return HO(new Uint8Array(yield Cs.arrayBuffer()), !0)
        })), fz.apply(this, arguments)
      }
      let Hz, Tz;
      const Mz = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let wz = !1;

      function Xz(ss) {
        var Cs;
        return Do(ss) && 0 === ss.length ? (Hz = null !== (Cs = Hz) && void 0 !== Cs ? Cs : Dz([]), Hz) : Dz(ss)
      }

      function Az(ss) {
        return Sz.apply(this, arguments)
      }

      function Sz() {
        return (Sz = Es((function*(ss) {
          var Cs;
          return Do(ss) && 0 === ss.length ? Hz || (Tz = null !== (Cs = Tz) && void 0 !== Cs ? Cs : qz([]).then((ss => (Hz = ss, ss))).catch((ss => {
            throw Hz = void 0, Tz = void 0, ss
          })), Tz) : qz(ss)
        }))).apply(this, arguments)
      }

      function uz(ss) {
        return Mz && !wz && function(ss) {
          return 2 === ss.type || 3 === ss.type && (0 === ss.data.source || 8 === ss.data.source)
        }(ss)
      }

      function nz(ss) {
        return {
          event: ss,
          size: RP(ss)
        }
      }

      function vz(ss, Cs) {
        return ks(ks({}, ss), {}, {
          data: Cs,
          cv: "2024-10"
        })
      }

      function lz(ss, Cs) {
        return ks(ks({}, ss), {}, {
          cv: "2024-10",
          data: ks(ks({}, ss.data), Cs)
        })
      }

      function Vz(ss) {
        try {
          if (2 === ss.type) return nz(vz(ss, Dz(ss.data)));
          if (3 === ss.type && 0 === ss.data.source) return nz(lz(ss, {
            texts: Xz(ss.data.texts),
            attributes: Xz(ss.data.attributes),
            removes: Xz(ss.data.removes),
            adds: Xz(ss.data.adds)
          }));
          if (3 === ss.type && 8 === ss.data.source) return nz(lz(ss, {
            adds: ss.data.adds ? Dz(ss.data.adds) : void 0,
            removes: ss.data.removes ? Dz(ss.data.removes) : void 0
          }))
        } catch (ss) {
          Pz.warn("could not compress event - will use uncompressed event", ss)
        }
        return {
          event: ss,
          size: KP(ss)
        }
      }

      function Gz() {
        return (Gz = Es((function*(ss) {
          try {
            if (2 === ss.type) return nz(vz(ss, yield qz(ss.data)));
            if (3 === ss.type && 0 === ss.data.source) {
              const [Cs, ts, ks, os] = yield Promise.all([Az(ss.data.texts), Az(ss.data.attributes), Az(ss.data.removes), Az(ss.data.adds)]);
              return nz(lz(ss, {
                texts: Cs,
                attributes: ts,
                removes: ks,
                adds: os
              }))
            }
            if (3 === ss.type && 8 === ss.data.source) {
              const [Cs, ts] = yield Promise.all([ss.data.adds ? qz(ss.data.adds) : void 0, ss.data.removes ? qz(ss.data.removes) : void 0]);
              return nz(lz(ss, {
                adds: Cs,
                removes: ts
              }))
            }
          } catch (Cs) {
            return (ss => {
              if (!ss || "object" != typeof ss) return !1;
              const Cs = "name" in ss ? String(ss.name) : "";
              return (ss => !(!ss || "object" != typeof ss) && "NotReadableError" === ("name" in ss ? String(ss.name) : ""))(ss) || Cs === Vo
            })(Cs) && (wz = !0), Pz.warn("could not compress event asynchronously - trying synchronous compression", Cs), Vz(ss)
          }
          return {
            event: ss,
            size: KP(ss)
          }
        }))).apply(this, arguments)
      }

      function az(ss, Cs) {
        return 5 === ss.type && ss.data.tag === Cs
      }

      function Fz(ss) {
        return az(ss, "sessionIdle")
      }

      function Bz(ss) {
        return az(ss, "$session_ending")
      }

      function bz(ss) {
        return az(ss, "$session_starting")
      }
      var cz = class {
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
          return FO(this._instance.get_property(IE), this.sessionId)
        }
        get zt() {
          var ss;
          const Cs = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.sampleRate;
          return Xo(Cs) ? Cs : null
        }
        get ie() {
          var ss, Cs;
          return null !== (ss = null === (Cs = this.re) || void 0 === Cs ? void 0 : Cs.getMinimumDuration(this.sessionId)) && void 0 !== ss ? ss : null
        }
        constructor(ss, Cs) {
          this._instance = ss, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (ss, Cs, ts) => {
            var ks, os, Es, Ps;
            if (!ts) return;
            if (ss === this.Xt && Cs === this.je) return;
            const Os = !ts.noSessionId && (ts.activityTimeout || ts.sessionPastMaximumLength),
              zs = this.Xt,
              hs = this.je;
            var ps;
            if (Os && this.Vt("$session_ending", {
                currentSessionId: zs,
                currentWindowId: hs,
                nextSessionId: ss,
                nextWindowId: Cs,
                changeReason: ts,
                lastActivityTimestamp: this.le,
                flushed_size: null === (ps = this.Be) || void 0 === ps ? void 0 : ps.currentTrackedSize(zs)
              }), null === (ks = this._instance.persistence) || void 0 === ks || ks.unregister("$debug_first_full_snapshot_timestamp"), null === (os = hz()) || void 0 === os || null === (Es = os.resetMaxDepthState) || void 0 === Es || Es.call(os), this.Vt("$session_id_change", {
                sessionId: ss,
                windowId: Cs,
                changeReason: ts
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === ss && this.je === Cs)) {
              const Cs = this.Xt !== ss && !1 !== this.de;
              this.de = "unknown", this.He(Cs)
            }
            Os && this.Vt("$session_starting", {
              previousSessionId: zs,
              previousWindowId: hs,
              nextSessionId: ss,
              nextWindowId: Cs,
              changeReason: ts,
              lastActivityTimestamp: this.le
            }), null === (Ps = this.re) || void 0 === Ps || Ps.makeSamplingDecisions(ss)
          }, this.Ue = !1, this.We = () => {
            var ss;
            return (null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var ss, Cs;
            if (0 === this.Rt.data.length) return null;
            const ts = null === (ss = this.Rt.data[0]) || void 0 === ss ? void 0 : ss.timestamp,
              ks = null === (Cs = this.Rt.data[this.Rt.data.length - 1]) || void 0 === Cs ? void 0 : Cs.timestamp;
            return Xo(ts) && Xo(ks) ? ks - ts : null
          }, this.Ge = () => {
            var ss, Cs;
            const ts = this.ie;
            if (!Xo(ts)) return !1;
            if (null === (ss = null === (Cs = this._instance.config.session_recording) || void 0 === Cs ? void 0 : Cs.strictMinimumDuration) || void 0 === ss || !ss) {
              const ss = this.Qe;
              return Xo(ss) && ss >= 0 && ts > ss
            }
            if (this.We()) return !1;
            const ks = this.Ve();
            return !!Mo(ks) || ts > ks || (null === (os = this._instance.persistence) || void 0 === os || os.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var os
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == Eo ? void 0 : Eo.visibilityState) && ("visible" === Eo.visibilityState && (this.Je = !0), this.Vt("window " + Eo.visibilityState, {}))
          }, this.Je = null == Cs || Cs;
          const {
            sessionId: ts,
            windowId: ks,
            sessionStartTimestamp: os
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = ts, this.je = ks, this._sessionStartTimestamp = os, this.et = new GP(this._instance), this.Y = new VP(this._instance), this.tt = new aP(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || Pz.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new AO(this._instance)
        }
        setDocumentWasEverVisible(ss) {
          ss && (this.Je = !0)
        }
        get ln() {
          var ss, Cs, ts, ks, os, Es, Ps, Os, zs;
          const hs = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.masking,
            ps = {
              maskAllInputs: null === (Cs = this._instance.config.session_recording) || void 0 === Cs ? void 0 : Cs.maskAllInputs,
              maskTextSelector: null === (ts = this._instance.config.session_recording) || void 0 === ts ? void 0 : ts.maskTextSelector,
              blockSelector: null === (ks = this._instance.config.session_recording) || void 0 === ks ? void 0 : ks.blockSelector,
              maskAllElementAttributes: null === (os = this._instance.config.session_recording) || void 0 === os ? void 0 : os.maskAllElementAttributes
            },
            xs = null !== (Es = null == ps ? void 0 : ps.maskAllInputs) && void 0 !== Es ? Es : null == hs ? void 0 : hs.maskAllInputs,
            Ds = null !== (Ps = null == ps ? void 0 : ps.maskTextSelector) && void 0 !== Ps ? Ps : null == hs ? void 0 : hs.maskTextSelector,
            qs = null !== (Os = null == ps ? void 0 : ps.blockSelector) && void 0 !== Os ? Os : null == hs ? void 0 : hs.blockSelector,
            fs = null !== (zs = null == ps ? void 0 : ps.maskAllElementAttributes) && void 0 !== zs ? zs : null == hs ? void 0 : hs.maskAllElementAttributes;
          return Ho(xs) && Ho(Ds) && Ho(qs) && Ho(fs) ? void 0 : {
            maskAllInputs: null == xs || xs,
            maskTextSelector: Ds,
            blockSelector: qs,
            maskAllElementAttributes: fs
          }
        }
        un() {
          var ss;
          if (this.xe) return;
          const Cs = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.masking;
          if (wo(Cs)) return;
          const ts = this._instance.config.session_recording,
            ks = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((ss => {
              const ks = null == ts ? void 0 : ts[ss],
                os = Cs[ss];
              return !Ho(ks) && ks !== os
            }));
          0 !== ks.length && (this.xe = !0, Pz.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + ks.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == ts ? void 0 : ts.maskAllInputs,
              maskTextSelector: null == ts ? void 0 : ts.maskTextSelector,
              blockSelector: null == ts ? void 0 : ts.blockSelector,
              maskAllElementAttributes: null == ts ? void 0 : ts.maskAllElementAttributes
            },
            project: Cs
          }))
        }
        get cn() {
          var ss;
          return uo(null === (ss = this._instance.config.session_recording.canvasCapture) || void 0 === ss ? void 0 : ss.resolutionScale, .1, 1, go("canvas recording resolution scale"), 1)
        }
        get dn() {
          var ss, Cs, ts, ks, os, Es, Ps;
          const Os = this._instance.config.session_recording.captureCanvas,
            zs = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.canvasRecording,
            hs = null !== (Cs = null !== (ts = null == Os ? void 0 : Os.recordCanvas) && void 0 !== ts ? ts : null == zs ? void 0 : zs.enabled) && void 0 !== Cs && Cs,
            ps = null !== (ks = null !== (os = null == Os ? void 0 : Os.canvasFps) && void 0 !== os ? os : null == zs ? void 0 : zs.fps) && void 0 !== ks ? ks : 4;
          let xs = null !== (Es = null !== (Ps = null == Os ? void 0 : Os.canvasQuality) && void 0 !== Ps ? Ps : null == zs ? void 0 : zs.quality) && void 0 !== Es ? Es : .4;
          if ("string" == typeof xs) {
            const ss = parseFloat(xs);
            xs = isNaN(ss) ? .4 : ss
          }
          return {
            enabled: hs,
            fps: uo(ps, 0, 12, go("canvas recording fps"), 4),
            quality: uo(xs, 0, 1, go("canvas recording quality"), .4)
          }
        }
        get hn() {
          var ss;
          const Cs = !!(null === (ss = this.ne) || void 0 === ss ? void 0 : ss.consoleLogRecordingEnabled),
            ts = this._instance.config.enable_recording_console_log;
          return null != ts ? ts : Cs
        }
        get Kx() {
          var ss, Cs, ts;
          const ks = null === (ss = this.ne) || void 0 === ss ? void 0 : ss.networkPayloadCapture,
            os = {
              recordHeaders: null === (Cs = this._instance.config.session_recording) || void 0 === Cs ? void 0 : Cs.recordHeaders,
              recordBody: null === (ts = this._instance.config.session_recording) || void 0 === ts ? void 0 : ts.recordBody
            },
            Es = (null == os ? void 0 : os.recordHeaders) || (null == ks ? void 0 : ks.recordHeaders),
            Ps = (null == os ? void 0 : os.recordBody) || (null == ks ? void 0 : ks.recordBody),
            Os = Ez(this._instance.config.capture_performance),
            zs = Ez(null == ks ? void 0 : ks.capturePerformance),
            hs = !!(Ao(Os) ? Os : zs);
          return Es || Ps || hs ? {
            recordHeaders: Es,
            recordBody: Ps,
            recordPerformance: hs
          } : void 0
        }
        vn() {
          var ss, Cs;
          const ts = [],
            os = null === (ss = zo.__PosthogExtensions__) || void 0 === ss || null === (ss = ss.rrwebPlugins) || void 0 === ss ? void 0 : ss.getRecordConsolePlugin;
          os && this.hn && ts.push(os());
          const Es = null === (Cs = zo.__PosthogExtensions__) || void 0 === Cs || null === (Cs = Cs.rrwebPlugins) || void 0 === Cs ? void 0 : Cs.getRecordNetworkPlugin;
          if (this.Kx && qo(Es))
            if (!Wo.includes(Po.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const ss = qo(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              ts.push(Es(ks(ks({}, ((ss, Cs, ts) => {
                const os = {
                    payloadSizeLimitBytes: EE.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...EE.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...Cs.payloadHostDenyList || [], ...EE.payloadHostDenyList]
                  },
                  Es = !1 !== ss.session_recording.recordHeaders && Cs.recordHeaders,
                  Ps = !1 !== ss.session_recording.recordBody && Cs.recordBody,
                  Os = !1 !== ss.capture_performance && Cs.recordPerformance,
                  zs = (ss => {
                    const Cs = oE(ss);
                    return ss => ((null == ss ? void 0 : ss.requestBody) && (ss.requestBody = xE(ss.requestBody, ss.requestHeaders, Cs, "Request")), (null == ss ? void 0 : ss.responseBody) && (ss.responseBody = xE(ss.responseBody, ss.responseHeaders, Cs, "Response")), ss)
                  })(os),
                  hs = Cs => {
                    return zs(((ss, Cs, ts) => {
                      var ks;
                      if (null == ts ? void 0 : ts(ss.name)) return;
                      const os = io(ss.name);
                      let Es = 0 === Cs.indexOf("http") ? null === (ks = io(Cs)) || void 0 === ks ? void 0 : ks.pathname : Cs;
                      "/" === Es && (Es = "");
                      const Ps = null == os ? void 0 : os.pathname.replace(Es || "", "");
                      return os && Ps && pE.some((ss => 0 === Ps.indexOf(ss))) ? void 0 : ss
                    })((hE((ks = Cs).requestHeaders), hE(ks.responseHeaders), ks), ss.api_host, ts));
                    var ks
                  },
                  ps = qo(ss.session_recording.maskNetworkRequestFn);
                return ps && qo(ss.session_recording.maskCapturedNetworkRequestFn) ? Lo.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : ps && (ss.session_recording.maskCapturedNetworkRequestFn = Cs => {
                  const ts = ss.session_recording.maskNetworkRequestFn({
                    url: Cs.name
                  });
                  return !ts && Cs.isInitial ? ts : ks(ks({}, Cs), {}, {
                    name: null == ts ? void 0 : ts.url
                  })
                }), os.maskRequestFn = qo(ss.session_recording.maskCapturedNetworkRequestFn) ? Cs => {
                  var ts, ks;
                  const os = hs(Cs);
                  if (!os) return;
                  const Es = os.isInitial ? {
                      name: "",
                      entryType: os.entryType,
                      startTime: os.startTime,
                      duration: os.duration,
                      endTime: os.endTime,
                      timeOrigin: os.timeOrigin,
                      timestamp: os.timestamp,
                      isInitial: !0
                    } : void 0,
                    Ps = null === (ts = (ks = ss.session_recording).maskCapturedNetworkRequestFn) || void 0 === ts ? void 0 : ts.call(ks, os);
                  return wo(Ps) && Es ? (qE.add(Es), Es) : null != Ps ? Ps : void 0
                } : ss => function(ss) {
                  if (!Ho(ss)) return ss.requestBody = DE(ss.requestBody, "Request"), ss.responseBody = DE(ss.responseBody, "Response"), ss
                }(hs(ss)), ks(ks(ks({}, EE), os), {}, {
                  recordHeaders: Es,
                  recordBody: Ps,
                  recordPerformance: Os,
                  recordInitialRequests: Os,
                  streamNetworkBody: !0 === ss.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.Kx, ss)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else Pz.info("NetworkCapture not started because we are on localhost.");
          return ts
        }
        pn(ss) {
          return this._instance.config.disable_capture_url_hashes ? vo(ss) : ss
        }
        mn(ss) {
          const Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? vo(ss) : this.pn(ss),
            ts = this._instance.config.mask_personal_data_properties ? [...cO, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(ss, Cs) {
            if (!ss || !Cs || !Cs.length) return ss;
            const ts = ss.split("#"),
              ks = ts[1],
              os = (ts[0] || "").split("?"),
              Es = os[1],
              Ps = os[0],
              Os = (Es || "").split("&"),
              zs = [];
            for (let ps = 0; Os.length > ps; ps++) {
              const ss = Os[ps].split("=");
              Do(ss) && (Cs.includes(ss[0]) ? zs.push(ss[0] + "=<masked>") : zs.push(Os[ps]))
            }
            let hs = Ps;
            return null != Es && (hs += "?" + zs.join("&")), null != ks && (hs += "#" + ks), hs
          }(Cs, ts))
        }
        gn(ss) {
          const Cs = this._instance.config.session_recording;
          if (Cs.maskCapturedNetworkRequestFn) {
            var ts;
            const ks = Cs.maskCapturedNetworkRequestFn({
              name: ss
            });
            return null !== (ts = null == ks ? void 0 : ks.name) && void 0 !== ts ? ts : null == ks ? void 0 : ks.url
          }
          if (Cs.maskNetworkRequestFn) {
            const ts = Cs.maskNetworkRequestFn({
              url: ss
            });
            return null == ts ? void 0 : ts.url
          }
          return ss
        }
        yn(ss) {
          try {
            return ss.rrwebMethod(), !0
          } catch (Cs) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: ss.enqueuedAt || Date.now(),
              attempt: ss.attempt + 1,
              rrwebMethod: ss.rrwebMethod
            }) : Pz.warn("could not emit queued rrweb event.", Cs, ss), !1
          }
        }
        Vt(ss, Cs) {
          return this.yn(zz((() => pz().addCustomEvent(ss, Cs))))
        }
        bn() {
          var ss;
          return this.ae && !0 === (null === (ss = this._instance.config.session_recording) || void 0 === ss ? void 0 : ss.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(ss) {
          if (!this.bn()) return !1;
          try {
            const Cs = pz();
            return !!Cs && (Cs.addCustomEvent("$json_ld", ss), this.bn())
          } catch (ss) {
            return !1
          }
        }
        kn() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var Cs;
            return null === (Cs = this._n) || void 0 === Cs ? void 0 : Cs.scan(ss)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !ko) return;
            const ss = new URL(ko.location.href),
              Cs = this.mn(ss.origin + ss.pathname + ss.search);
            this.xn !== Cs && (this.xn = Cs, this.Vt("$url_changed", {
              href: Cs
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
          return this.yn(zz((() => pz().takeFullSnapshot())))
        }
        get In() {
          var ss, Cs, ts;
          if ((null === (ss = this.re) || void 0 === ss ? void 0 : ss.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var ks;
            const ss = null === (ks = this._instance.config.session_recording) || void 0 === ks ? void 0 : ks.trigger_pending_buffer_interval_millis;
            return Xo(ss) && Number.isFinite(ss) && ss >= 1e3 && 36e5 >= ss ? ss : 6e4
          }
          return null !== (Cs = null === (ts = this._instance.config.session_recording) || void 0 === ts ? void 0 : ts.full_snapshot_interval_millis) && void 0 !== Cs ? Cs : 3e5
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
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (ss = this._n) || void 0 === ss || ss.scan(), clearInterval(this.Tn), Pz.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var ss;
          this.Y.urlBlocked && (null === (ss = this._n) || void 0 === ss || ss.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), Pz.info("recording resumed"))
        }
        $n(ss, Cs) {
          var ts;
          if ("event" === ss && this.Rn(), !this.ue && (null === (ts = this.re) || void 0 === ts ? void 0 : ts.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var ks, os;
              const ts = "url" === ss ? YE : dE;
              null === (ks = this._instance.persistence) || void 0 === ks || ks.register({
                [ts]: this.sessionId
              }), null === (os = this.re) || void 0 === os || os.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(ss + "_trigger_matched", {
                ["url" === ss ? "matchedUrl" : "matchedEvent"]: Cs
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
          let Cs;
          try {
            Cs = fo(ss) ? ss : JSON.parse(ss)
          } catch (ss) {
            return void Pz.warn("persisted remote config for session recording is invalid and will be ignored", ss)
          }
          if (!this.isStarted && !this.Ue) {
            var ts;
            const ks = null !== (ts = Cs.cache_timestamp) && void 0 !== ts ? ts : Date.now();
            if (Date.now() - ks > 36e5) return void Pz.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: ks,
              persistedConfig: ss
            })
          }
          return Cs
        }
        On(ss, Cs, ts) {
          this._instance.get_property(ss) && (Cs(), ts())
        }
        start(ss) {
          var Cs, ts;
          const ks = this.ne;
          if (!ks) return void Pz.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const ss = !1 !== this.de && !this.we;
            this.Ke(ss ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = ss, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: os,
            windowId: Es,
            sessionStartTimestamp: Ps
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = os, this.je = Es, this._sessionStartTimestamp = Ps, this.Ln(), null === (Cs = this._instance.persistence) || void 0 === Cs || Cs.unregister("$debug_first_full_snapshot_timestamp"), (null == ks ? void 0 : ks.endpoint) && (this.oe = null == ks ? void 0 : ks.endpoint), this.re = 2 === (null == ks ? void 0 : ks.version) && (null == ks ? void 0 : ks.triggerGroups) && ks.triggerGroups.length > 0 ? new bO(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new BO(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(ks), null === (ts = this.Wt) || void 0 === ts || ts.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((ss, Cs) => this.$n(ss, Cs))), this.On(rE, (() => {
            this.overrideSampling()
          }), (() => {
            var ss;
            return null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.unregister(rE)
          })), this.On(ZE, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var ss;
            return null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.unregister(ZE)
          })), this.On(JE, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var ss;
            return null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.unregister(JE)
          })), this.On(QE, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var ss;
            return null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.unregister(QE)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (yo(ko, "beforeunload", this.Ze), yo(ko, "pagehide", this.en), yo(ko, "offline", this.nn), yo(ko, "online", this.rn), yo(Eo, "visibilitychange", this.sn), !this.De && qo(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && qo(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((ss, Cs, ts) => {
              var ks;
              null === (ks = this.Ne) || void 0 === ks || ks.call(this), this.Ne = void 0, this.qe(ss, Cs, ts)
            }))
          })) : qo(this.Yt.on) || Pz.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), wo(this.Le) && (this.Le = this._instance.on("eventCaptured", (ss => {
            try {
              if ("$pageview" === ss.event) {
                const Cs = (null == ss ? void 0 : ss.properties.$current_url) ? this.mn(ss.properties.$current_url) : "";
                if (!Cs) return;
                this.Vt("$pageview", {
                  href: Cs
                })
              }
            } catch (ss) {
              Pz.error("Could not add $pageview to rrweb session", ss)
            }
          }))), "active" === this.status && this.qt(ss || "recording_initialized"))
        }
        Fn() {
          var ss, Cs, ts, ks, os, Es;
          null == ko || ko.removeEventListener("beforeunload", this.Ze), null == ko || ko.removeEventListener("pagehide", this.en), null == ko || ko.removeEventListener("offline", this.nn), null == ko || ko.removeEventListener("online", this.rn), null == Eo || Eo.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (ss = this.Le) || void 0 === ss || ss.call(this), this.Le = void 0, null === (Cs = this.Wt) || void 0 === Cs || Cs.call(this), this.Wt = void 0, null === (ts = this.De) || void 0 === ts || ts.call(this), this.De = void 0, null === (ks = this.Fe) || void 0 === ks || ks.call(this), this.Fe = void 0, null === (os = this.Ne) || void 0 === os || os.call(this), this.Ne = void 0, null === (Es = this.re) || void 0 === Es || Es.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var ss, Cs;
          null === (ss = this.Bn) || void 0 === ss || ss.stop(), this.ce = [], null === (Cs = this._n) || void 0 === Cs || Cs.stop(), this._n = void 0, this.ae = !1;
          try {
            var ts;
            null === (ts = this.se) || void 0 === ts || ts.call(this)
          } catch (ss) {
            Pz.warn("could not stop rrweb", ss)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const ss = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            ss === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), Pz.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), Pz.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), Pz.info("stopped")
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
            var Cs, ts;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (Cs = hz()) || void 0 === Cs || null === (ts = Cs.resetSnapshotCostState) || void 0 === ts || ts.call(Cs), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(ss ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(ss) {
          let {
            preserveLogDedup: Cs = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !Ho(ss), this.Hn = ss, Ho(ss)) return void(Cs || (this.Vn = void 0));
          if (this.Ue) return;
          const ts = `${this.sessionId}:${ss}`;
          ts !== this.Vn && (this.Vn = ts, Pz.info(`holding buffer: ${ss}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: ss = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, ss && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), Pz.info("discarded")
        }
        Qn(ss, Cs, ts, ks, os) {
          if (-1 === ts) return this.me += 1, void Pz.warn("could not stringify event - dropping it to keep the rest of the recording");
          const Es = {
            $snapshot_bytes: ts,
            $snapshot_data: Cs,
            $session_id: ks,
            $window_id: os
          };
          "disabled" !== this.status ? (this.Zn(ss, ks), this.Jn(Es)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (ss) {
            this.Se || (this.Se = !0, Pz.error("could not track full snapshot cost", ss))
          }
        }
        Xn() {
          var ss, Cs;
          const ts = null === (ss = hz()) || void 0 === ss || null === (Cs = ss.getLastSnapshotCost) || void 0 === Cs ? void 0 : Cs.call(ss);
          ts && ts !== this.Wn && (this.Wn = ts, 500 > ts.durationMs || Pz.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(ts.durationMs),
            stylesheetMs: Math.round(ts.stylesheetMs),
            nodeCount: ts.nodeCount,
            cssRuleCount: ts.cssRuleCount,
            nonDeferrableCssRuleCount: ts.nonDeferrableCssRuleCount,
            deferredStylesheetCount: ts.deferredStylesheetCount
          }))
        }
        Zn(ss, Cs) {
          2 !== ss.type ? 3 === ss.type && (Ho(this.Te) || this.Te === Cs || this.Re === Cs || (this.Re = Cs, Pz.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: Cs
          }), this.jt())) : this.Te = Cs
        }
        Yn(ss) {
          ss.counted && ss.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), ss.counted = !1, this.Ae = this.Ae.filter((Cs => Cs !== ss))
        }
        ti(ss, Cs, ts) {
          ss.processed || ss.generation !== this.Oe || (ss.processed = !0, this.Qn(ss.event, Cs, ts, ss.targetSessionId, ss.targetWindowId))
        }
        ei(ss) {
          try {
            let Cs, ts = ss.event;
            if (ss.compressionEnabled) try {
              ({
                event: ts,
                size: Cs
              } = Vz(ss.event))
            } catch (ss) {
              Pz.warn("could not process queued compression event - will use uncompressed event", ss)
            }
            Ho(Cs) && (Cs = KP(ss.event));
            try {
              this.ti(ss, ts, Cs)
            } catch (ss) {
              Pz.warn("could not capture queued compression event", ss)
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
              Pz.warn("could not drain queued compression event", ss)
            }
          }))
        }
        ni(ss, Cs, ts, ks) {
          var os = this;
          const Ps = {
            event: ss,
            compressionEnabled: Cs,
            targetSessionId: ts,
            targetWindowId: ks,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(Ps), this.$e += 1;
          const Os = (zs = Es((function*() {
            try {
              if (Ps.processed) return;
              let ts, ks;
              try {
                const os = Cs ? uz(ss) ? yield function(ss) {
                  return Gz.apply(this, arguments)
                }(ss): Vz(ss): {
                  event: ss,
                  size: KP(ss)
                };
                ts = os.event, ks = os.size
              } catch (Cs) {
                Pz.warn("could not process queued compression event - will use uncompressed event", Cs), ts = ss, ks = KP(ss)
              }
              os.ti(Ps, ts, ks)
            } finally {
              os.Yn(Ps)
            }
          })), function() {
            return zs.apply(this, arguments)
          });
          var zs;
          this.jn = this.jn ? this.jn.catch((() => {})).then(Os) : Os()
        }
        onRRwebEmit(ss) {
          var Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !ss || !fo(ss)) return;
          if (4 === ss.type) {
            const Cs = this.mn(ss.data.href);
            if (this.xn = Cs, !Cs) return;
            ss.data.href = Cs
          } else this.Sn();
          if (null === (Cs = this.re) || void 0 === Cs || Cs.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((ss, Cs) => this.$n(ss, Cs))), this.Y.urlBlocked && (5 !== (ps = ss).type || "recording paused" !== ps.data.tag)) return;
          2 === ss.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (xs = this.Bn) || void 0 === xs || xs.reset(), null === (Ds = this._instance.persistence) || void 0 === Ds || Ds.register_once({
            $debug_first_full_snapshot_timestamp: ss.timestamp
          }, void 0));
          const qs = 2 === ss.type && (null === (ts = this.re) || void 0 === ts ? void 0 : ts.hasPendingTriggers(this.sessionId));
          qs && this.ii();
          const fs = this.Bn ? this.Bn.throttleMutations(ss) : ss;
          if (!fs) return void(!0 === this.de && this.he++);
          const Hs = function(ss) {
              const Cs = ss;
              if (Cs && fo(Cs) && 6 === Cs.type && fo(Cs.data) && "rrweb/console@1" === Cs.data.plugin) {
                Cs.data.payload.payload.length > 10 && (Cs.data.payload.payload = Cs.data.payload.payload.slice(0, 10), Cs.data.payload.payload.push("...[truncated]"));
                const ts = [];
                for (let ss = 0; Cs.data.payload.payload.length > ss; ss++) ts.push(Cs.data.payload.payload[ss] && Cs.data.payload.payload[ss].length > 2e3 ? Cs.data.payload.payload[ss].slice(0, 2e3) + "...[truncated]" : Cs.data.payload.payload[ss]);
                return Cs.data.payload.payload = ts, ss
              }
              return ss
            }(fs),
            Ts = function(ss) {
              return Bz(ss) ? ss.data.payload : null
            }(Hs),
            Ms = function(ss) {
              return bz(ss) ? ss.data.payload : null
            }(Hs),
            ws = function(ss) {
              return Fz(ss) ? ss.data.payload : null
            }(Hs);
          Ts || Ms ? (null == Ts ? void 0 : Ts.lastActivityTimestamp) && (Hs.timestamp = Ts.lastActivityTimestamp) : (null == ws ? void 0 : ws.sessionId) || this.ri(Hs);
          const Xs = null !== (ks = null !== (os = null !== (Es = null == Ts ? void 0 : Ts.currentSessionId) && void 0 !== Es ? Es : null == Ms ? void 0 : Ms.nextSessionId) && void 0 !== os ? os : null == ws ? void 0 : ws.sessionId) && void 0 !== ks ? ks : this.Xt,
            As = null !== (Ps = null !== (Os = null !== (zs = null == Ts ? void 0 : Ts.currentWindowId) && void 0 !== zs ? zs : null == Ms ? void 0 : Ms.nextWindowId) && void 0 !== Os ? Os : null == ws ? void 0 : ws.windowId) && void 0 !== Ps ? Ps : this.je;
          if (!0 === this.de && ! function(ss) {
              return Fz(ss) || Bz(ss) || bz(ss)
            }(Hs)) return void(function(ss) {
            return 2 === ss.type || 4 === ss.type || 3 === ss.type && 9 !== ss.data.source
          }(Hs) && this.he++);
          2 === Hs.type && (this.he = 0), ws && (Hs.timestamp = ws.lastActivityTimestamp + ws.threshold);
          const Ss = this.ae;
          this.ae = !0, qs ? this.kn(!0) : Ss || this.kn();
          const us = null === (hs = this._instance.config.session_recording.compress_events) || void 0 === hs || hs;
          if (5 === Hs.type && "$json_ld" === Hs.data.tag) {
            let Cs;
            try {
              Cs = ko ? this.mn(ko.location.href) : void 0
            } catch (ss) {}
            Hs.data.href = Cs
          }
          if (this.$e > 0 || us && uz(Hs)) return void this.ni(Hs, us, Xs, As);
          const {
            event: ns,
            size: vs
          } = us ? Vz(Hs) : {
            event: Hs,
            size: KP(Hs)
          };
          this.Qn(Hs, ns, vs, Xs, As)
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
          }) : hP
        }
        log(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var ts;
          null === (ts = this._instance.sessionRecording) || void 0 === ts || ts.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: Cs,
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
            const Cs = null == ko || null === (ss = ko.location) || void 0 === ss ? void 0 : ss.href;
            if (!Cs) return;
            const ts = this.mn(Cs);
            if (!ts) return;
            return new URL(ts).hostname || void 0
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((ss => 5 === (null == ss ? void 0 : ss.type) && !Bz(ss) && !bz(ss)))
        }
        li() {
          var ss, Cs;
          return null !== (ss = null === (Cs = this.re) || void 0 === Cs ? void 0 : Cs.getPendingTriggerConditions(this.sessionId)) && void 0 !== ss ? ss : []
        }
        ui(ss) {
          if ("buffering" !== ss) return Ho(this.ci) || this._instance.register_for_session({
            [tP]: []
          }), void(this.ci = void 0);
          const Cs = this.li();
          if (0 === Cs.length) return Ho(this.ci) || this._instance.register_for_session({
            [tP]: []
          }), void(this.ci = void 0);
          const ts = Cs.join(", "),
            ks = `${this.sessionId}:${ts}`;
          ks !== this.ci && (this.ci = ks, this._instance.register_for_session({
            [tP]: Cs
          }), Pz.info(`buffering: ${ts}`))
        }
        di() {
          var ss;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (ss = this._instance.persistence) || void 0 === ss ? void 0 : ss.hi) && wO.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, wO.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const ss = wO.Dt(this.an);
          wO.Pt(this.an), fo(ss) && Do(ss.data) && 0 !== ss.data.length && Do(ss.sizes) && ss.sizes.length === ss.data.length && Xo(ss.size) && ss.sessionId === this.Xt && ss.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = ss))
        }
        Ye() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var Cs;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (ss && this.fi(), this.Rt);
          const ts = this.Rt;
          null === (Cs = this.re) || void 0 === Cs || Cs.ensureSamplingDecision(this.sessionId);
          const os = this.Ge(),
            Es = this.status;
          if (this.ui(Es), "buffering" === Es || "paused" === Es || "disabled" === Es || os) return !ss || "active" !== Es && "sampled" !== Es || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== ts) return this.Rt;
          if (ts.data.length > 0) {
            var Ps;
            const ss = this.oi();
            LP(ts).forEach((Cs => {
              try {
                var ts;
                null === (ts = this.Be) || void 0 === ts || ts.trackSize(Cs.sessionId, Cs.size), this.mi(ks(ks(ks(ks({
                  $snapshot_bytes: Cs.size,
                  $snapshot_data: Cs.data,
                  $session_id: Cs.sessionId,
                  $window_id: Cs.windowId,
                  $lib: XO.LIB_NAME,
                  $lib_version: XO.LIB_VERSION,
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
                Pz.warn("could not capture snapshot chunk - skipping it", ss)
              }
            })), Ho(this.pi) || (wO.Pt(this.an), this.pi = void 0), null === (Ps = this.re) || void 0 === Ps || Ps.onFlushComplete()
          }
          return this.tn()
        }
        Jn(ss) {
          var Cs;
          const ts = 2 + ((null === (Cs = this.Rt) || void 0 === Cs ? void 0 : Cs.data.length) || 0),
            ks = ss.$session_id,
            os = this.Rt.sessionId !== ks;
          if (os || !0 !== this.de && !this.ge && this.Rt.size + ss.$snapshot_bytes + ts > 943718.4) {
            const Cs = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== Cs) return;
            os && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = ks, this.Rt.windowId = ss.$window_id
          }
          this.ge && (this.be || this.Rt.size + ss.$snapshot_bytes + ts > 943718.4) ? this.be = !0 : (this.Rt.size += ss.$snapshot_bytes, this.Rt.data.push(ss.$snapshot_data), this.Rt.sizes.push(ss.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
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
          var ss, Cs;
          const ts = null === (ss = this.Rt) || void 0 === ss ? void 0 : ss.data[(null === (Cs = this.Rt) || void 0 === Cs ? void 0 : Cs.data.length) - 1];
          return ts ? ts.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let ss = -1;
          for (let Cs = this.Rt.data.length - 1; Cs >= 0; Cs--)
            if (4 === this.Rt.data[Cs].type) {
              ss = Cs;
              break
            } return 0 > ss ? this.tn() : (this.Rt.data = this.Rt.data.slice(ss), this.Rt.sizes = this.Rt.sizes.slice(ss), this.Rt.size = this.Rt.sizes.reduce(((ss, Cs) => ss + Cs), 0), this.Rt)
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
        qt(ss, Cs) {
          this._instance.register_for_session({
            [zP]: ss
          }), Pz.info(ss.replace("_", " "), Cs), "session_id_changed" !== ss && this.Vt("$recording_started", ks({
            reason: ss
          }, Cs))
        }
        gi(ss) {
          var Cs;
          return 3 === ss.type && -1 !== Oz.indexOf(null === (Cs = ss.data) || void 0 === Cs ? void 0 : Cs.source)
        }
        ri(ss) {
          const Cs = this.gi(ss);
          Cs || !0 === this.de || ss.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: ss.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: ts,
            sessionId: ks
          } = this.Yt.checkAndGetSessionAndWindowId(!Cs, ss.timestamp);
          let os = !1;
          if (Cs && (this.le = ss.timestamp, this.de)) {
            const Cs = "unknown" === this.de;
            this.de = !1, Cs || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: ss.type
            }), os = !0)
          }
          const Es = this.Xt !== ks,
            Ps = this.je !== ts;
          if (this.je = ts, this.Xt = ks, Es || Ps) {
            const ss = Es && !1 !== this.de;
            ss && (this.de = "unknown"), this.He(ss)
          } else if (Cs && this.Rn(), os) {
            var Os;
            const ss = ["sampled", "active"].includes(this.status) || (null === (Os = this.re) || void 0 === Os ? void 0 : Os.hasPendingTriggers(this.sessionId));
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
            [PP]: this.yi,
            [OP]: this._e
          }
        }
        get yi() {
          var ss, Cs, ts;
          return !!this.se && (null === (ss = null === (Cs = pz()) || void 0 === Cs || null === (ts = Cs.isRecording) || void 0 === ts ? void 0 : ts.call(Cs)) || void 0 === ss || ss)
        }
        Dn() {
          var ss;
          if (this.se) return;
          this._e = !0;
          const Cs = {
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
            ts = this._instance.config.session_recording;
          for (const [ps, xs] of Object.entries(ts || {}))
            if (ps in Cs)
              if ("maskInputOptions" === ps) Cs.maskInputOptions = ks({
                password: !0
              }, xs);
              else if ("sampling" === ps) {
            const ss = null != xs ? xs : {},
              ts = {};
            Ho(ss.mousemove) || (ts.mousemove = ss.mousemove), Ho(ss.mouseInteraction) || (ts.mouseInteraction = ss.mouseInteraction), Cs.sampling = ts
          } else Cs[ps] = xs;
          var os, Es, Ps, Os;
          !0 === (null == ts ? void 0 : ts.captureJsonLd) && !0 !== Cs.slimDOMOptions && "all" !== Cs.slimDOMOptions && (Cs.slimDOMOptions = ks(ks({}, Cs.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (Cs.recordCanvas = !0, Cs.sampling = ks(ks({}, Cs.sampling), {}, {
            canvas: this.dn.fps
          }), Cs.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, Cs.canvasResolutionScale = this.cn, Cs.canvasMasking = {
            configured: () => {
              var ss;
              return qo(null === (ss = this._instance.config.session_recording) || void 0 === ss || null === (ss = ss.canvasCapture) || void 0 === ss ? void 0 : ss.maskRegionsFn)
            },
            regionsFn: ss => {
              var Cs;
              const ts = null === (Cs = this._instance.config.session_recording) || void 0 === Cs || null === (Cs = Cs.canvasCapture) || void 0 === Cs ? void 0 : Cs.maskRegionsFn;
              if (qo(ts)) try {
                var ks;
                return null !== (ks = ts(ss)) && void 0 !== ks ? ks : null
              } catch (ss) {
                return this.Ie || (this.Ie = !0, Pz.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", ss)), null
              }
            }
          }), this.ln && (Cs.maskAllInputs = null === (os = this.ln.maskAllInputs) || void 0 === os || os, Cs.maskTextSelector = null !== (Es = this.ln.maskTextSelector) && void 0 !== Es ? Es : void 0, Cs.blockSelector = null !== (Ps = this.ln.blockSelector) && void 0 !== Ps ? Ps : void 0, Cs.maskAllElementAttributes = null !== (Os = this.ln.maskAllElementAttributes) && void 0 !== Os && Os), Cs.maskAllElementAttributes && Cs.maskAttributeFn && (Cs.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, Pz.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const zs = pz();
          if (!zs) return void Pz.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (ss = this.Bn) && void 0 !== ss ? ss : new TO(zs, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (ss, Cs) => {
              const ts = `Too many mutations on node '${ss}'. Rate limiting. This could be due to SVG animations or something similar`;
              Pz.info(ts, {
                node: Cs
              }), this.log("[SessionRecording] " + ts, "warn")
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
          const hs = this.vn();
          if (this.se = zs(ks(ks({
              emit: ss => {
                this.onRRwebEmit(ss)
              },
              plugins: hs,
              errorHandler: (ss, Cs) => "rrweb" === Cs && (this.Me || (this.Me = !0, Pz.error("rrweb internal error - recording will continue but may be incomplete", ss)), !0)
            }, Cs), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void Pz.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == ts ? void 0 : ts.captureJsonLd) && Eo && (null == ko ? void 0 : ko.MutationObserver) && !this._n && (this._n = function(ss, Cs, ts) {
            const ks = new WeakMap,
              os = ts.getCaptureState || (() => !0);
            let Es = KO;
            const Ps = function(ss, Cs) {
                const ts = Cs.attributeFilter;
                return Cs.maskAllElementAttributes || Cs.maskAttributeFn || (null == ts ? void 0 : ts.length) && !ts.includes("id") ? gO : ts => {
                  const ks = ss.getElementById(ts);
                  return !!ks && "SCRIPT" !== ks.nodeName && (!Cs.isRecordedElement || Cs.isRecordedElement(ks)) && !kz(ks, Cs.blockClass, Cs.blockSelector)
                }
              }(ss, ts),
              Os = Cs => {
                try {
                  const Os = os();
                  if (!Es || !1 === Os || !Cs.isConnected || Cs.ownerDocument !== ss || function(ss, Cs) {
                      return kz(ss, Cs.blockClass, Cs.blockSelector) || kz(ss, Cs.maskTextClass, Cs.maskTextSelector)
                    }(Cs, ts)) return;
                  const zs = function(ss) {
                    let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gO,
                      ts = arguments.length > 2 ? arguments[2] : void 0;
                    if (!ss || ss.length > KO) return null;
                    try {
                      const ks = JSON.parse(ss),
                        os = {
                          maskUrl: ts,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        Es = Do(ks) ? ks.map((ss => sz(ss, Cs, os))) : sz(ks, Cs, os);
                      if (os.exceeded || Mo(Es) || Do(Es) && (!Es.length || Es.some(Mo))) return null;
                      const Ps = JSON.stringify(Es);
                      return Ps.length > 2e4 ? null : [Es, Ps]
                    } catch (ss) {
                      return null
                    }
                  }(Cs.text, Ps, ts.maskUrl);
                  if (!zs) return void ks.delete(Cs);
                  const [hs, ps] = zs;
                  if (Mo(Os)) return void ks.set(Cs, ps);
                  if (ks.get(Cs) !== ps) {
                    if (ps.length > Es) return void(Es = 0);
                    ts.emit(hs) && (ks.set(Cs, ps), Es -= ps.length)
                  }
                } catch (ss) {
                  return
                }
              };
            try {
              const ts = new Cs((ss => {
                try {
                  if (!Es || !1 === os()) return;
                  const Cs = ss => {
                    for (const Cs of oz(ss)) Os(Cs)
                  };
                  for (const ts of ss)
                    if ("childList" === ts.type) Cz(ts.target) && Os(ts.target), ts.addedNodes.forEach(Cs);
                    else if ("characterData" === ts.type) {
                    const ss = ts.target.parentNode;
                    ss && Cz(ss) && Os(ss)
                  } else "attributes" === ts.type && Cz(ts.target) && Os(ts.target)
                } catch (ss) {
                  return
                }
              }));
              return ts.observe(ss, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let Cs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  Es && !1 !== os() && oz(ss.documentElement).forEach((ss => {
                    Cs && ks.delete(ss), Os(ss)
                  }))
                },
                stop: () => ts.disconnect()
              }
            } catch (ss) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(Eo, ko.MutationObserver, {
            maskUrl: ss => this.mn(ss),
            attributeFilter: Cs.attributeFilter,
            blockClass: Cs.blockClass,
            blockSelector: Cs.blockSelector,
            isRecordedElement: ss => zs.mirror.getId(ss) > 0,
            maskAllElementAttributes: Cs.maskAllElementAttributes,
            maskAttributeFn: Cs.maskAttributeFn,
            maskTextClass: Cs.maskTextClass,
            maskTextSelector: Cs.maskTextSelector,
            getCaptureState: () => {
              var ss;
              return !0 !== (null === (ss = this._instance.config.session_recording) || void 0 === ss ? void 0 : ss.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: ss => this.wn(ss)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = Ao(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: Cs,
            activePlugins: hs.map((ss => null == ss ? void 0 : ss.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(ss, Cs) {
          return this.Vt(ss, Cs)
        }
      };
      zo.__PosthogExtensions__ = zo.__PosthogExtensions__ || {}, zo.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: ss => ({
          name: "rrweb/console@1",
          observer: to,
          options: ss
        }),
        getRecordNetworkPlugin: ss => ({
          name: "rrweb/network@1",
          observer: iE,
          options: ss
        })
      }, zo.__PosthogExtensions__.rrweb = {
        record: yk,
        version: "v2",
        wasMaxDepthReached: () => kt,
        resetMaxDepthState() {
          kt = !1, tt = !1
        },
        getLastSnapshotCost: () => ys,
        getMutationCost: () => ks({}, Qs),
        getDeferredStylesheetStats: () => ks({}, Is),
        getDiscardedDurationSamples: () => Bs,
        getObserverInitFailures: () => mt.size ? Array.from(mt) : void 0,
        resetSnapshotCostState() {
          Rs = 0, Ls = 0, gs = 0, Fs = 0, Bs = 0, Us = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, ys = null, Ws = null, is = [], rs = 0, Zs = 0, Qs = {
            slowestBatchMs: 0
          }, Is = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, zo.__PosthogExtensions__.initSessionRecording = (ss, Cs) => new cz(ss, Cs)
    }()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);