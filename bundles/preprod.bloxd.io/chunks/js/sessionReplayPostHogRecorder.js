export const id = 70;
export const ids = [70];
export const modules = {
  40910: () => {
    ! function() {
      function TT(wT) {
        return (TT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
          return typeof TT
        } : function(TT) {
          return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
        })(wT)
      }

      function wT(wT, NT, dT) {
        return (NT = function(wT) {
          var NT = function(wT) {
            if ("object" != TT(wT) || !wT) return wT;
            var NT = wT[Symbol.toPrimitive];
            if (void 0 !== NT) {
              var dT = NT.call(wT, "string");
              if ("object" != TT(dT)) return dT;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(wT)
          }(wT);
          return "symbol" == TT(NT) ? NT : NT + ""
        }(NT)) in wT ? Object.defineProperty(wT, NT, {
          value: dT,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : wT[NT] = dT, wT
      }

      function NT(TT, wT) {
        var NT = Object.keys(TT);
        if (Object.getOwnPropertySymbols) {
          var dT = Object.getOwnPropertySymbols(TT);
          wT && (dT = dT.filter((function(wT) {
            return Object.getOwnPropertyDescriptor(TT, wT).enumerable
          }))), NT.push.apply(NT, dT)
        }
        return NT
      }

      function dT(TT) {
        for (var dT = 1; arguments.length > dT; dT++) {
          var yT = null != arguments[dT] ? arguments[dT] : {};
          dT % 2 ? NT(Object(yT), !0).forEach((function(NT) {
            wT(TT, NT, yT[NT])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(TT, Object.getOwnPropertyDescriptors(yT)) : NT(Object(yT)).forEach((function(wT) {
            Object.defineProperty(TT, wT, Object.getOwnPropertyDescriptor(yT, wT))
          }))
        }
        return TT
      }

      function yT(TT, wT, NT, dT, yT, rT, xT) {
        try {
          var YT = TT[rT](xT),
            GT = YT.value
        } catch (TT) {
          return void NT(TT)
        }
        YT.done ? wT(GT) : Promise.resolve(GT).then(dT, yT)
      }

      function rT(TT) {
        return function() {
          var wT = this,
            NT = arguments;
          return new Promise((function(dT, rT) {
            var xT = TT.apply(wT, NT);

            function YT(TT) {
              yT(xT, dT, rT, YT, GT, "next", TT)
            }

            function GT(TT) {
              yT(xT, dT, rT, YT, GT, "throw", TT)
            }
            YT(void 0)
          }))
        }
      }
      const xT = ["type"];
      var YT = function(TT) {
          return TT[TT.DomContentLoaded = 0] = "DomContentLoaded", TT[TT.Load = 1] = "Load", TT[TT.FullSnapshot = 2] = "FullSnapshot", TT[TT.IncrementalSnapshot = 3] = "IncrementalSnapshot", TT[TT.Meta = 4] = "Meta", TT[TT.Custom = 5] = "Custom", TT[TT.Plugin = 6] = "Plugin", TT
        }({}),
        GT = function(TT) {
          return TT[TT.Mutation = 0] = "Mutation", TT[TT.MouseMove = 1] = "MouseMove", TT[TT.MouseInteraction = 2] = "MouseInteraction", TT[TT.Scroll = 3] = "Scroll", TT[TT.ViewportResize = 4] = "ViewportResize", TT[TT.Input = 5] = "Input", TT[TT.TouchMove = 6] = "TouchMove", TT[TT.MediaInteraction = 7] = "MediaInteraction", TT[TT.StyleSheetRule = 8] = "StyleSheetRule", TT[TT.CanvasMutation = 9] = "CanvasMutation", TT[TT.Font = 10] = "Font", TT[TT.Log = 11] = "Log", TT[TT.Drag = 12] = "Drag", TT[TT.StyleDeclaration = 13] = "StyleDeclaration", TT[TT.Selection = 14] = "Selection", TT[TT.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", TT[TT.CustomElement = 16] = "CustomElement", TT
        }({}),
        oT = function(TT) {
          return TT[TT.MouseUp = 0] = "MouseUp", TT[TT.MouseDown = 1] = "MouseDown", TT[TT.Click = 2] = "Click", TT[TT.ContextMenu = 3] = "ContextMenu", TT[TT.DblClick = 4] = "DblClick", TT[TT.Focus = 5] = "Focus", TT[TT.Blur = 6] = "Blur", TT[TT.TouchStart = 7] = "TouchStart", TT[TT.TouchMove_Departed = 8] = "TouchMove_Departed", TT[TT.TouchEnd = 9] = "TouchEnd", TT[TT.TouchCancel = 10] = "TouchCancel", TT
        }({}),
        VT = function(TT) {
          return TT[TT.Mouse = 0] = "Mouse", TT[TT.Pen = 1] = "Pen", TT[TT.Touch = 2] = "Touch", TT
        }({}),
        hT = function(TT) {
          return TT[TT["2D"] = 0] = "2D", TT[TT.WebGL = 1] = "WebGL", TT[TT.WebGL2 = 2] = "WebGL2", TT
        }({}),
        mT = function(TT) {
          return TT[TT.Play = 0] = "Play", TT[TT.Pause = 1] = "Pause", TT[TT.Seeked = 2] = "Seeked", TT[TT.VolumeChange = 3] = "VolumeChange", TT[TT.RateChange = 4] = "RateChange", TT
        }({}),
        WT = function(TT) {
          return TT[TT.Document = 0] = "Document", TT[TT.DocumentType = 1] = "DocumentType", TT[TT.Element = 2] = "Element", TT[TT.Text = 3] = "Text", TT[TT.CDATA = 4] = "CDATA", TT[TT.Comment = 5] = "Comment", TT
        }({});

      function BT(TT, wT) {
        return -1 !== TT.indexOf(wT)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var FT = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${FT.source}`, "i"), new RegExp(FT.source, "gi"), "0".repeat(32), "0".repeat(16);
      var RT = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        ST = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        AT = {};

      function DT(TT) {
        if (AT[TT]) return AT[TT];
        const wT = function(TT) {
            var wT, NT;
            const dT = null === (wT = globalThis) || void 0 === wT || null === (wT = wT.Zone) || void 0 === wT || null === (NT = wT.__symbol__) || void 0 === NT ? void 0 : NT.call(wT, TT);
            return dT && globalThis[dT] ? globalThis[dT] : void 0
          }(TT) || globalThis[TT],
          NT = wT.prototype,
          dT = TT in RT ? RT[TT] : void 0,
          yT = Boolean(dT && dT.every((TT => {
            var wT;
            return Boolean(null === (wT = Object.getOwnPropertyDescriptor(NT, TT)) || void 0 === wT || null === (wT = wT.get) || void 0 === wT ? void 0 : wT.toString().includes("[native code]"))
          }))),
          rT = TT in ST ? ST[TT] : void 0,
          xT = Boolean(rT && rT.every((TT => {
            var wT;
            return "function" == typeof NT[TT] && (null === (wT = NT[TT]) || void 0 === wT ? void 0 : wT.toString().includes("[native code]"))
          })));
        if (yT && xT) return AT[TT] = wT.prototype, wT.prototype;
        const YT = document.createElement("iframe");
        YT.style.display = "none";
        let GT = !1;
        try {
          document.body.appendChild(YT);
          const dT = YT.contentWindow;
          if (!dT) return wT.prototype;
          const yT = dT[TT].prototype;
          return yT ? (BT(oT = navigator.userAgent, "AppleWebKit") && !BT(oT, "Chrome") && (YT.classList.add("rr-block", "ph-no-capture"), YT.setAttribute("__rrwebUntaintedPrototype", TT), GT = !0), AT[TT] = yT) : NT
        } catch (TT) {
          return NT
        } finally {
          !GT && YT.parentNode && document.body.removeChild(YT)
        }
        var oT
      }
      var MT = Object.create(null);

      function uT(TT, wT, NT) {
        var dT;
        const yT = MT[TT],
          rT = yT[NT];
        if (rT) return rT.call(wT);
        const xT = DT(TT),
          YT = null === (dT = Object.getOwnPropertyDescriptor(xT, NT)) || void 0 === dT ? void 0 : dT.get;
        return YT ? (yT[NT] = YT, YT.call(wT)) : wT[NT]
      }
      MT.Node = Object.create(null), MT.ShadowRoot = Object.create(null), MT.MutationObserver = Object.create(null), MT.Element = Object.create(null);
      var fT, kT = {};

      function XT(TT, wT, NT) {
        const dT = `${TT}.${String(NT)}`;
        if (kT[dT]) return kT[dT].bind(wT);
        const yT = DT(TT)[NT];
        return "function" != typeof yT ? wT[NT] : (kT[dT] = yT, yT.bind(wT))
      }

      function UT() {
        return DT("MutationObserver").constructor
      }

      function lT(TT, wT, NT) {
        try {
          if (!(wT in TT)) return () => {};
          const dT = TT[wT],
            yT = {
              next: dT
            },
            rT = NT((function() {
              for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
              return yT.next.apply(this, wT)
            }));
          return "function" == typeof rT && (rT.prototype = rT.prototype || {}, Object.defineProperties(rT, {
            __rrweb_original__: {
              enumerable: !1,
              value: dT
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: yT
            }
          })), TT[wT] = rT, () => {
            if (TT[wT] === rT) return void(TT[wT] = yT.next);
            const NT = TT => {
              var wT;
              return "function" == typeof TT ? null !== (wT = TT.__rrweb_layer__) && void 0 !== wT ? wT : TT.__posthog_layer__ : void 0
            };
            let dT = TT[wT],
              xT = NT(dT);
            for (; xT;) {
              if (xT.next === rT) return void(xT.next = yT.next);
              dT = xT.next, xT = NT(dT)
            }
          }
        } catch (TT) {
          return () => {}
        }
      }
      var bT = {
        childNodes: TT => uT("Node", TT, "childNodes"),
        parentNode: TT => uT("Node", TT, "parentNode"),
        parentElement: TT => uT("Node", TT, "parentElement"),
        textContent: TT => uT("Node", TT, "textContent"),
        isConnected(TT) {
          if (void 0 === fT) {
            var wT;
            const TT = null === (wT = Object.getOwnPropertyDescriptor(DT("Node"), "isConnected")) || void 0 === wT ? void 0 : wT.get;
            fT = (null == TT ? void 0 : TT.toString().includes("[native code]")) ? TT : null
          }
          return null == fT ? void 0 : fT.call(TT)
        },
        contains: (TT, wT) => XT("Node", TT, "contains")(wT),
        getRootNode: TT => XT("Node", TT, "getRootNode")(),
        host: TT => TT && "host" in TT ? uT("ShadowRoot", TT, "host") : null,
        styleSheets: TT => TT.styleSheets,
        shadowRoot: TT => TT && "shadowRoot" in TT ? uT("Element", TT, "shadowRoot") : null,
        querySelector: (TT, wT) => XT("Element", TT, "querySelector")(wT),
        querySelectorAll: (TT, wT) => XT("Element", TT, "querySelectorAll")(wT),
        mutationObserver: UT,
        patch: lT
      };

      function gT() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (TT) {}
        return Date.now()
      }
      var eT = 0,
        LT = 0;

      function ET() {
        eT += 1
      }

      function iT() {
        return eT
      }

      function cT(TT, wT) {
        return (wT !== eT || TT > 6e4) && (LT += 1, !0)
      }
      var KT = 0,
        jT = 0,
        PT = 0,
        qT = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        zT = null,
        sT = null,
        aT = [],
        pT = 0,
        nT = 0,
        vT = {
          slowestBatchMs: 0
        },
        JT = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function OT(TT) {
        var wT;
        (KT += 1) > 1 || (qT = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, aT = [], pT = 0, sT = (wT = TT) && wT > 0 ? wT : null, jT = gT(), PT = eT)
      }

      function CT() {
        return 0 === KT ? zT || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (KT -= 1) > 0 ? qT : (qT.durationMs = gT() - jT, qT.deferredStylesheetCount = pT, JT.deferredCount += pT, sT = null, cT(qT.durationMs, PT) ? qT : zT = qT)
      }

      function ZT(TT, wT, NT) {
        let dT = TT.length;
        if (NT >= 32) return dT;
        for (let yT = 0; TT.length > yT; yT++) {
          const rT = TT[yT];
          try {
            const TT = rT.cssRules;
            if (TT && TT.length) dT += ZT(TT, wT, NT + 1);
            else if (wT && rT.styleSheet) {
              const TT = rT.styleSheet;
              if (!wT.has(TT)) {
                wT.add(TT);
                const yT = TT.rules || TT.cssRules;
                yT && (dT += ZT(yT, wT, NT + 1))
              }
            }
          } catch (TT) {}
        }
        return dT
      }

      function IT(TT) {
        if (0 === KT) return;
        const wT = ZT(TT, null, 0);
        qT.cssRuleCount += wT, nT > 0 && (qT.nonDeferrableCssRuleCount += wT)
      }

      function tT(TT) {
        nT += 1;
        try {
          return TT()
        } finally {
          nT -= 1
        }
      }

      function QT(TT) {
        KT > 0 && (qT.stylesheetMs += TT)
      }

      function HT(TT) {
        if (0 === KT || null === sT) return !1;
        const wT = qT.cssRuleCount - qT.nonDeferrableCssRuleCount;
        return wT >= sT || wT + function(TT) {
          try {
            const wT = TT && (TT.rules || TT.cssRules);
            if (!wT) return 0;
            const NT = new WeakSet;
            return NT.add(TT), ZT(wT, NT, 0)
          } catch (TT) {
            return 0
          }
        }(TT) > sT
      }

      function Tw() {
        const TT = aT;
        return aT = [], TT
      }

      function ww() {
        JT.failedCount += 1
      }

      function Nw(TT) {
        TT > 0 && (JT.abandonedCount += TT)
      }

      function dw(TT) {
        return dw = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
          return typeof TT
        } : function(TT) {
          return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
        }, dw(TT)
      }

      function yw(TT, wT, NT) {
        return (wT = function(TT) {
          var wT = function(TT) {
            if ("object" != dw(TT) || !TT) return TT;
            var wT = TT[Symbol.toPrimitive];
            if (void 0 !== wT) {
              var NT = wT.call(TT, "string");
              if ("object" != dw(NT)) return NT;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(TT)
          }(TT);
          return "symbol" == dw(wT) ? wT : wT + ""
        }(wT)) in TT ? Object.defineProperty(TT, wT, {
          value: NT,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : TT[wT] = NT, TT
      }

      function rw(TT) {
        return TT.nodeType === TT.ELEMENT_NODE
      }

      function xw(TT) {
        const wT = TT && "host" in TT && "mode" in TT && bT.host(TT) || null;
        return Boolean(wT && "shadowRoot" in wT && bT.shadowRoot(wT) === TT)
      }

      function Yw(TT) {
        return "[object ShadowRoot]" === {}.toString.call(TT)
      }

      function Gw(TT) {
        return TT.includes(" background-clip: text;") && !TT.includes(" -webkit-background-clip: text;") && (TT = TT.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), TT
      }

      function ow(TT) {
        const {
          cssText: wT
        } = TT;
        if (3 > wT.split('"').length) return wT;
        const NT = ["@import", `url(${JSON.stringify(TT.href)})`];
        return "" === TT.layerName ? NT.push("layer") : TT.layerName && NT.push(`layer(${TT.layerName})`), TT.supportsText && NT.push(`supports(${TT.supportsText})`), TT.media.length && NT.push(TT.media.mediaText), NT.join(" ") + ";"
      }
      var Vw = 0;

      function hw(TT) {
        const wT = 0 === Vw,
          NT = wT ? gT() : 0;
        Vw += 1;
        try {
          const wT = TT.rules || TT.cssRules;
          if (!wT) return null;
          IT(wT);
          let NT = TT.href;
          return !NT && TT.ownerNode && (NT = TT.ownerNode.baseURI), Gw(Array.from(wT, (TT => mw(TT, NT))).join(""))
        } catch (TT) {
          return null
        } finally {
          Vw -= 1, wT && QT(gT() - NT)
        }
      }

      function mw(TT, wT) {
        if (Bw(TT)) {
          let wT;
          try {
            wT = hw(TT.styleSheet) || ow(TT)
          } catch (NT) {
            wT = TT.cssText
          }
          try {
            var NT;
            if (wT && (null === (NT = TT.styleSheet) || void 0 === NT ? void 0 : NT.href)) return ew(wT, TT.styleSheet.href)
          } catch (TT) {}
          return wT
        } {
          let NT = TT.cssText;
          return Fw(TT) && TT.selectorText.includes(":") && (NT = Ww(NT)), wT ? ew(NT, wT) : NT
        }
      }

      function Ww(TT) {
        return TT.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function Bw(TT) {
        return "styleSheet" in TT
      }

      function Fw(TT) {
        return "selectorText" in TT
      }
      var Rw = /^-?[A-Za-z_][\w-]*$/,
        Sw = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var Aw = class {
        constructor() {
          yw(this, "idNodeMap", new Map), yw(this, "nodeMetaMap", new WeakMap)
        }
        getId(TT) {
          var wT, NT;
          return TT && null !== (wT = null === (NT = this.getMeta(TT)) || void 0 === NT ? void 0 : NT.id) && void 0 !== wT ? wT : -1
        }
        YH(TT) {
          return this.idNodeMap.get(TT) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(TT) {
          return this.nodeMetaMap.get(TT) || null
        }
        removeNodeFromMap(TT) {
          const wT = this.getId(TT);
          if (this.idNodeMap.delete(wT), TT.childNodes && TT.childNodes.forEach((TT => this.removeNodeFromMap(TT))), rw(TT)) {
            const wT = bT.shadowRoot(TT);
            wT && this.removeNodeFromMap(wT), "IFRAME" === TT.nodeName && TT.contentDocument && this.removeNodeFromMap(TT.contentDocument)
          }
        }
        has(TT) {
          return this.idNodeMap.has(TT)
        }
        hasNode(TT) {
          return this.nodeMetaMap.has(TT)
        }
        add(TT, wT) {
          this.idNodeMap.set(wT.id, TT), this.nodeMetaMap.set(TT, wT)
        }
        replace(TT, wT) {
          const NT = this.YH(TT);
          if (NT) {
            const TT = this.nodeMetaMap.get(NT);
            TT && this.nodeMetaMap.set(wT, TT)
          }
          this.idNodeMap.set(TT, wT)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function Dw(TT) {
        let {
          element: wT,
          maskInputOptions: NT,
          tagName: dT,
          type: yT,
          value: rT,
          maskInputFn: xT
        } = TT, YT = rT || "";
        const GT = yT && Mw(yT);
        return (NT[dT.toLowerCase()] || GT && NT[GT]) && (YT = xT ? xT(YT, wT) : "*".repeat(YT.length)), YT
      }

      function Mw(TT) {
        return TT.toLowerCase()
      }
      var uw = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function fw(TT) {
        let {
          element: wT,
          name: NT,
          value: dT,
          maskAllElementAttributes: yT,
          maskAttributeFn: rT,
          isGenerated: xT = !1
        } = TT;
        return dT ? yT ? xT && uw.has(Mw(NT)) ? dT : "*".repeat(dT.length) : rT ? rT(NT, dT, wT) : dT : dT
      }
      var kw = "__rrweb_original__";

      function Xw(TT) {
        try {
          const wT = TT.type;
          return TT.hasAttribute("data-rr-is-password") ? "password" : wT ? Mw(wT) : null
        } catch (TT) {
          return null
        }
      }
      var Uw = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        lw = /^(?:[a-z+]+:)?\/\//i,
        bw = /^www\..*/i,
        gw = /^(data:)([^,]*),(.*)/i;

      function ew(TT, wT) {
        return (TT || "").replace(Uw, ((TT, NT, dT, yT, rT, xT) => {
          const YT = dT || rT || xT,
            GT = NT || yT || "";
          if (!YT) return TT;
          if (lw.test(YT) || bw.test(YT)) return `url(${GT}${YT}${GT})`;
          if (gw.test(YT)) return `url(${GT}${YT}${GT})`;
          if ("/" === YT[0]) return `url(${GT}${function(TT){let wT="";return wT=TT.indexOf("//")>-1?TT.split("/").slice(0,3).join("/"):TT.split("/")[0],wT=wT.split("?")[0],wT}(wT)+YT}${GT})`;
          const oT = wT.split("/"),
            VT = YT.split("/");
          oT.pop();
          for (const wT of VT) "." !== wT && (".." === wT ? oT.pop() : oT.push(wT));
          return `url(${GT}${oT.join("/")}${GT})`
        }))
      }
      var Lw, Ew, iw = new Map,
        Kw = 1,
        jw = new RegExp("[^a-z0-9-_:]");

      function Pw() {
        return Kw++
      }
      var qw = !1,
        zw = /^[^ \t\n\r\u000c]+/,
        sw = /^[, \t\n\r\u000c]+/,
        aw = new WeakMap;

      function pw(TT, wT) {
        return wT && "" !== wT.trim() ? nw(TT, wT) : wT
      }

      function nw(TT, wT) {
        let NT = aw.get(TT);
        if (NT || (NT = TT.createElement("a"), aw.set(TT, NT)), wT) {
          if (wT.startsWith("blob:") || wT.startsWith("data:")) return wT
        } else wT = "";
        return NT.setAttribute("href", wT), NT.href
      }

      function vw(TT, wT) {
        return (null == wT ? void 0 : wT.maxBase64ImageLength) ? function(TT, wT) {
          return wT && TT.length > wT ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : TT
        }(TT, wT.maxBase64ImageLength) : TT
      }

      function Jw(TT, wT, NT, dT, yT, rT) {
        if (!dT) return dT;
        if ("src" === NT || "href" === NT && ("use" !== wT || "#" !== dT[0])) {
          if ("link" === wT && yT) {
            var xT;
            const TT = null === (xT = yT.sheet) || void 0 === xT ? void 0 : xT.href;
            if (TT) return TT
          }
          const NT = pw(TT, dT);
          if (NT.startsWith("data:")) {
            if ("img" === wT && yT) {
              let TT = NT;
              return ((null == rT ? void 0 : rT.type) || void 0 !== (null == rT ? void 0 : rT.quality)) && (TT = function(TT, wT, NT, dT) {
                if (1e5 > wT.length) return wT;
                if (!TT.complete || 0 === TT.naturalWidth) return wT;
                if (TT.naturalWidth > 4096 || TT.naturalHeight > 4096) return wT;
                const yT = iw.get(wT);
                if (yT && yT.type === NT && yT.quality === dT) return yT.result;
                try {
                  const yT = document.createElement("canvas");
                  yT.width = TT.naturalWidth, yT.height = TT.naturalHeight;
                  const rT = yT.getContext("2d");
                  if (!rT) return wT;
                  rT.drawImage(TT, 0, 0);
                  const xT = yT.toDataURL(NT || "image/webp", null != dT ? dT : .4),
                    YT = wT.length > xT.length ? xT : wT;
                  if (iw.size >= 10) {
                    const TT = iw.keys().next().value;
                    void 0 !== TT && iw.delete(TT)
                  }
                  return iw.set(wT, {
                    type: NT,
                    quality: dT,
                    result: YT
                  }), YT
                } catch (TT) {
                  return wT
                }
              }(yT, NT, rT.type, rT.quality)), vw(TT, rT)
            }
            if ("image" === wT) return vw(NT, rT)
          }
          return NT
        }
        if ("xlink:href" === NT && "#" !== dT[0]) {
          const NT = pw(TT, dT);
          return "image" === wT && NT.startsWith("data:") ? vw(NT, rT) : NT
        }
        return "background" !== NT || "table" !== wT && "td" !== wT && "th" !== wT ? "srcset" === NT ? function(TT, wT) {
          if ("" === wT.trim()) return wT;
          let NT = 0;

          function dT(TT) {
            let dT;
            const yT = TT.exec(wT.substring(NT));
            return yT ? (dT = yT[0], NT += dT.length, dT) : ""
          }
          const yT = [];
          for (; dT(sw), wT.length > NT;) {
            let rT = dT(zw);
            if ("," === rT.slice(-1)) rT = pw(TT, rT.substring(0, rT.length - 1)), yT.push(rT);
            else {
              let dT = "";
              rT = pw(TT, rT);
              let xT = !1;
              for (;;) {
                const TT = wT.charAt(NT);
                if ("" === TT) {
                  yT.push((rT + dT).trim());
                  break
                }
                if (xT) ")" === TT && (xT = !1);
                else {
                  if ("," === TT) {
                    NT += 1, yT.push((rT + dT).trim());
                    break
                  }
                  "(" === TT && (xT = !0)
                }
                dT += TT, NT += 1
              }
            }
          }
          return yT.join(", ")
        }(TT, dT) : "style" === NT ? ew(dT, nw(TT)) : "object" === wT && "data" === NT ? pw(TT, dT) : dT : pw(TT, dT)
      }

      function Ow(TT, wT, NT) {
        return ("video" === TT || "audio" === TT) && "autoplay" === Mw(wT)
      }

      function Cw(TT) {
        return "string" == typeof TT && Mw(TT).split(/\s+/).includes("stylesheet")
      }

      function Zw(TT, wT, NT) {
        if (!TT) return !1;
        if (TT.nodeType !== TT.ELEMENT_NODE) return !!NT && Zw(bT.parentNode(TT), wT, NT);
        for (let dT = TT.classList.length; dT--;)
          if (wT.test(TT.classList[dT])) return !0;
        return !!NT && Zw(bT.parentNode(TT), wT, NT)
      }

      function Iw(TT, wT, NT, dT) {
        let yT;
        if (rw(TT)) {
          if (yT = TT, !bT.childNodes(yT).length) return !1
        } else {
          if (null === bT.parentElement(TT)) return !1;
          yT = bT.parentElement(TT)
        }
        try {
          if ("string" == typeof wT) {
            if (dT) {
              if (yT.closest(`.${wT}`)) return !0
            } else if (yT.classList.contains(wT)) return !0
          } else if (Zw(yT, wT, dT)) return !0;
          if (NT)
            if (dT) {
              if (yT.closest(NT)) return !0
            } else if (yT.matches(NT)) return !0
        } catch (TT) {}
        return !1
      }

      function tw(TT, wT, NT) {
        const dT = TT.removeEventListener;
        "function" == typeof dT && dT.call(TT, wT, NT)
      }
      var Qw = new Map;

      function Hw(TT, wT) {
        return Array.from(TT.styleSheets).find((TT => TT.href === wT))
      }

      function TN(TT) {
        return null == TT ? "" : TT.toLowerCase()
      }
      var wN = !1,
        NN = !1;

      function dN(TT, wT) {
        const {
          doc: NT,
          mirror: dT,
          blockClass: yT,
          blockSelector: rT,
          maskTextClass: xT,
          maskTextSelector: YT,
          skipChild: GT = !1,
          inlineStylesheet: oT = !0,
          maskInputOptions: VT = {},
          maskTextFn: hT,
          maskInputFn: mT,
          maskAllElementAttributes: BT = !1,
          maskAttributeFn: FT,
          slimDOMOptions: RT,
          dataURLOptions: ST = {},
          inlineImages: AT = !1,
          recordCanvas: DT = !1,
          canvasMaskingConfigured: MT,
          onSerialize: uT,
          onIframeLoad: fT,
          iframeLoadTimeout: kT = 5e3,
          onIframeListenerRegistered: XT,
          onStylesheetLoad: UT,
          stylesheetLoadTimeout: lT = 5e3,
          keepIframeSrcFn: gT = () => !1,
          newlyAddedElement: eT = !1,
          depth: LT = 0,
          maxDepth: ET = 50
        } = wT;
        let {
          needsMask: iT
        } = wT, {
          preserveWhiteSpace: cT = !0
        } = wT;
        if (LT >= ET) return NN = !0, wN || (wN = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${ET}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        iT || (iT = Iw(TT, xT, YT, void 0 === iT)), KT > 0 && (qT.nodeCount += 1);
        const jT = function(TT, wT) {
          const {
            doc: NT,
            mirror: dT,
            blockClass: yT,
            blockSelector: rT,
            needsMask: xT,
            inlineStylesheet: YT,
            maskInputOptions: GT = {},
            maskTextFn: oT,
            maskInputFn: VT,
            maskAllElementAttributes: hT = !1,
            maskAttributeFn: mT,
            dataURLOptions: BT = {},
            inlineImages: FT,
            recordCanvas: RT,
            canvasMaskingConfigured: ST,
            keepIframeSrcFn: AT,
            newlyAddedElement: DT = !1
          } = wT, MT = function(TT, wT) {
            if (!wT.hasNode(TT)) return;
            const NT = wT.getId(TT);
            return 1 === NT ? void 0 : NT
          }(NT, dT);
          switch (TT.nodeType) {
            case TT.DOCUMENT_NODE:
              return "CSS1Compat" !== TT.compatMode ? {
                type: WT.Document,
                childNodes: [],
                compatMode: TT.compatMode
              } : {
                type: WT.Document,
                childNodes: []
              };
            case TT.DOCUMENT_TYPE_NODE:
              return {
                type: WT.DocumentType, name: TT.name, publicId: TT.publicId, systemId: TT.systemId, rootId: MT
              };
            case TT.ELEMENT_NODE:
              return function(TT, wT) {
                const {
                  doc: NT,
                  blockClass: dT,
                  blockSelector: yT,
                  inlineStylesheet: rT,
                  maskInputOptions: xT = {},
                  maskInputFn: YT,
                  maskAllElementAttributes: GT = !1,
                  maskAttributeFn: oT,
                  dataURLOptions: VT = {},
                  inlineImages: hT,
                  recordCanvas: mT,
                  canvasMaskingConfigured: BT,
                  keepIframeSrcFn: FT,
                  newlyAddedElement: RT = !1,
                  rootId: ST
                } = wT, AT = function(TT, wT, NT) {
                  try {
                    if ("string" == typeof wT) {
                      if (TT.classList.contains(wT)) return !0
                    } else
                      for (let NT = TT.classList.length; NT--;)
                        if (wT.test(TT.classList[NT])) return !0;
                    if (NT) return TT.matches(NT)
                  } catch (TT) {}
                  return !1
                }(TT, dT, yT), DT = function(TT) {
                  if (TT instanceof HTMLFormElement) return "form";
                  const wT = Mw(TT.tagName);
                  return jw.test(wT) ? "div" : wT
                }(TT), MT = new Set;
                let uT = {};
                const fT = TT.attributes.length;
                for (let WT = 0; fT > WT; WT++) {
                  const wT = TT.attributes[WT];
                  Ow(DT, wT.name) || (uT[wT.name] = Jw(NT, DT, Mw(wT.name), wT.value, TT, VT))
                }
                if ("link" === DT && rT && !AT && Cw(uT.rel)) {
                  let wT = TT.sheet;
                  if (!wT) {
                    const dT = function(TT) {
                      return TT.href
                    }(TT);
                    dT && (wT = Hw(NT, dT), !wT && dT.includes(".css")) && (wT = Hw(NT, window.location.origin + "/" + dT.replace(window.location.href, "")))
                  }
                  let dT = null;
                  wT && (HT(wT) ? KT > 0 && (aT.push(TT), pT += 1) : dT = hw(wT)), dT && (delete uT.rel, delete uT.href, uT._cssText = dT)
                }
                var kT;
                if ("style" === DT && TT.sheet && !(TT.innerText || bT.textContent(TT) || "").trim().length) {
                  const wT = tT((() => hw(TT.sheet)));
                  wT && (uT._cssText = wT)
                }
                if ("input" === DT || "textarea" === DT || "select" === DT) {
                  const wT = TT.value,
                    NT = TT.checked;
                  "radio" !== uT.type && "checkbox" !== uT.type && "submit" !== uT.type && "button" !== uT.type && wT ? uT.value = Dw({
                    element: TT,
                    type: Xw(TT),
                    tagName: DT,
                    value: wT,
                    maskInputOptions: xT,
                    maskInputFn: YT
                  }) : NT && (uT.checked = NT)
                }
                if ("option" === DT && (TT.selected && !xT.select ? uT.selected = !0 : delete uT.selected), "dialog" === DT && TT.open) {
                  try {
                    uT.rr_open_mode = TT.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (TT) {
                    uT.rr_open_mode = "modal", uT.ph_rr_could_not_detect_modal = !0
                  }
                  MT.add("rr_open_mode")
                }
                if ("canvas" === DT && mT && !(null == BT ? void 0 : BT())) try {
                  if ("2d" === TT.__context)(function(TT) {
                    const wT = TT.getContext("2d");
                    if (!wT) return !0;
                    for (let NT = 0; TT.width > NT; NT += 50)
                      for (let dT = 0; TT.height > dT; dT += 50) {
                        const yT = wT.getImageData,
                          rT = kw in yT ? yT[kw] : yT;
                        let xT;
                        try {
                          xT = rT.call(wT, NT, dT, Math.min(50, TT.width - NT), Math.min(50, TT.height - dT))
                        } catch (TT) {
                          return !1
                        }
                        if (new Uint32Array(xT.data.buffer).some((TT => 0 !== TT))) return !1
                      }
                    return !0
                  })(TT) || (uT.rr_dataURL = TT.toDataURL(VT.type, VT.quality));
                  else if (!("__context" in TT)) {
                    const wT = TT.toDataURL(VT.type, VT.quality),
                      dT = NT.createElement("canvas");
                    dT.width = TT.width, dT.height = TT.height, wT !== dT.toDataURL(VT.type, VT.quality) && (uT.rr_dataURL = wT)
                  }
                } catch (TT) {
                  "SecurityError" === (null == (kT = TT) ? void 0 : kT.name) ? qw || (qw = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", kT)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", kT)
                }
                let XT, UT = !1;
                if ("img" === DT && hT) {
                  Lw || (Lw = NT.createElement("canvas"), Ew = Lw.getContext("2d"));
                  const wT = TT,
                    dT = wT.currentSrc || wT.getAttribute("src") || "<unknown-src>",
                    yT = wT.crossOrigin,
                    rT = (wT, NT) => UT ? fw({
                      element: TT,
                      name: wT,
                      value: NT,
                      maskAllElementAttributes: GT,
                      maskAttributeFn: oT
                    }) : NT,
                    xT = () => {
                      tw(wT, "load", xT);
                      try {
                        Lw.width = wT.naturalWidth, Lw.height = wT.naturalHeight, Ew.drawImage(wT, 0, 0);
                        const TT = Lw.toDataURL(VT.type, VT.quality);
                        uT.rr_dataURL = rT("rr_dataURL", TT)
                      } catch (TT) {
                        if ("anonymous" !== wT.crossOrigin) return wT.crossOrigin = "anonymous", void(wT.complete && 0 !== wT.naturalWidth ? xT() : wT.addEventListener("load", xT));
                        console.warn(`Cannot inline img src=${dT}! Error: ${TT}`)
                      }
                      "anonymous" === wT.crossOrigin && (yT ? uT.crossOrigin = rT("crossOrigin", yT) : wT.removeAttribute("crossorigin"))
                    };
                  wT.complete && 0 !== wT.naturalWidth ? xT() : wT.addEventListener("load", xT)
                }
                if ("audio" === DT || "video" === DT) {
                  const wT = uT;
                  wT.rr_mediaState = TT.paused ? "paused" : "played", MT.add("rr_mediaState"), wT.rr_mediaCurrentTime = TT.currentTime, wT.rr_mediaPlaybackRate = TT.playbackRate, wT.rr_mediaMuted = TT.muted, wT.rr_mediaLoop = TT.loop, wT.rr_mediaVolume = TT.volume
                }
                if (RT || (TT.scrollLeft && (uT.rr_scrollLeft = TT.scrollLeft), TT.scrollTop && (uT.rr_scrollTop = TT.scrollTop)), AT) {
                  var lT, gT, eT;
                  const {
                    width: wT,
                    height: dT,
                    left: yT,
                    top: rT
                  } = TT.getBoundingClientRect(), xT = null === (lT = NT.defaultView) || void 0 === lT ? void 0 : lT.getComputedStyle(TT);
                  uT = {
                    class: uT.class,
                    rr_width: `${wT}px`,
                    rr_height: `${dT}px`,
                    rr_left: `${Math.floor(yT+((null===(gT=NT.defaultView)||void 0===gT?void 0:gT.scrollX)||0))}px`,
                    rr_top: `${Math.floor(rT+((null===(eT=NT.defaultView)||void 0===eT?void 0:eT.scrollY)||0))}px`
                  }, MT.add("rr_width"), MT.add("rr_height"), MT.add("rr_left"), MT.add("rr_top"), xT && (uT.rr_position = xT.position || "static", MT.add("rr_position"), xT.transform && "none" !== xT.transform && (uT.rr_transform = xT.transform, MT.add("rr_transform")), xT.display && xT.display.startsWith("inline") && (uT.rr_display = xT.display, MT.add("rr_display")))
                }
                if ("iframe" !== DT || FT(uT.src) || (TT.contentDocument || (uT.rr_src = uT.src), delete uT.src), GT || oT)
                  for (const [WT, bT] of Object.entries(uT)) "string" != typeof bT && null !== bT || (uT[WT] = fw({
                    element: TT,
                    name: WT,
                    value: bT,
                    maskAllElementAttributes: GT,
                    maskAttributeFn: oT,
                    isGenerated: MT.has(WT)
                  }));
                UT = !0;
                try {
                  customElements.get(DT) && (XT = !0)
                } catch (TT) {}
                return {
                  type: WT.Element,
                  tagName: DT,
                  attributes: uT,
                  childNodes: [],
                  isSVG: (LT = TT, Boolean("svg" === LT.tagName || LT.ownerSVGElement) || void 0),
                  needBlock: AT,
                  rootId: ST,
                  isCustom: XT
                };
                var LT
              }(TT, {
                doc: NT,
                blockClass: yT,
                blockSelector: rT,
                inlineStylesheet: YT,
                maskInputOptions: GT,
                maskInputFn: VT,
                maskAllElementAttributes: hT,
                maskAttributeFn: mT,
                dataURLOptions: BT,
                inlineImages: FT,
                recordCanvas: RT,
                canvasMaskingConfigured: ST,
                keepIframeSrcFn: AT,
                newlyAddedElement: DT,
                rootId: MT
              });
            case TT.TEXT_NODE:
              return function(TT, wT) {
                const {
                  needsMask: NT,
                  maskTextFn: dT,
                  rootId: yT
                } = wT, rT = bT.parentNode(TT), xT = rT && rT.tagName;
                let YT = bT.textContent(TT);
                const GT = "STYLE" === xT || void 0,
                  oT = "SCRIPT" === xT || void 0;
                if (GT && YT) {
                  try {
                    var VT;
                    if (TT.nextSibling || TT.previousSibling);
                    else if (HT(rT.sheet));
                    else if (null === (VT = rT.sheet) || void 0 === VT ? void 0 : VT.cssRules) {
                      const TT = hw(rT.sheet);
                      TT && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(TT) && (YT = TT)
                    }
                  } catch (wT) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${wT}`, TT)
                  }
                  YT = ew(YT, nw(wT.doc))
                }
                return oT && (YT = "SCRIPT_PLACEHOLDER"), !GT && !oT && YT && NT && (YT = dT ? dT(YT, bT.parentElement(TT)) : YT.replace(/[\S]/g, "*")), {
                  type: WT.Text,
                  textContent: YT || "",
                  isStyle: GT,
                  rootId: yT
                }
              }(TT, {
                doc: NT,
                needsMask: xT,
                maskTextFn: oT,
                rootId: MT
              });
            case TT.CDATA_SECTION_NODE:
              return {
                type: WT.CDATA, textContent: "", rootId: MT
              };
            case TT.COMMENT_NODE:
              return {
                type: WT.Comment, textContent: bT.textContent(TT) || "", rootId: MT
              };
            default:
              return !1
          }
        }(TT, {
          doc: NT,
          mirror: dT,
          blockClass: yT,
          blockSelector: rT,
          needsMask: iT,
          inlineStylesheet: oT,
          maskInputOptions: VT,
          maskTextFn: hT,
          maskInputFn: mT,
          maskAllElementAttributes: BT,
          maskAttributeFn: FT,
          dataURLOptions: ST,
          inlineImages: AT,
          recordCanvas: DT,
          canvasMaskingConfigured: MT,
          keepIframeSrcFn: gT,
          newlyAddedElement: eT
        });
        if (!jT) return console.warn(TT, "not serialized"), null;
        let PT;
        PT = dT.hasNode(TT) ? dT.getId(TT) : function(TT, wT) {
          if (wT.comment && TT.type === WT.Comment) return !0;
          if (TT.type === WT.Element) {
            if (wT.script && ("script" === TT.tagName || "link" === TT.tagName && ("preload" === TT.attributes.rel && "script" === TT.attributes.as || "modulepreload" === TT.attributes.rel) || "link" === TT.tagName && "prefetch" === TT.attributes.rel && "string" == typeof TT.attributes.href && "js" === function(TT) {
                var wT;
                let NT;
                try {
                  NT = new URL(TT, window.location.href)
                } catch (TT) {
                  return null
                }
                const dT = NT.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (wT = null == dT ? void 0 : dT[1]) && void 0 !== wT ? wT : null
              }(TT.attributes.href))) return !0;
            if (wT.headFavicon && ("link" === TT.tagName && "shortcut icon" === TT.attributes.rel || "meta" === TT.tagName && (TN(TT.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === TN(TT.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(TN(TT.attributes.rel))))) return !0;
            if ("meta" === TT.tagName) {
              if (wT.headMetaDescKeywords && TN(TT.attributes.name).match(/^description|keywords$/)) return !0;
              if (wT.headMetaSocial && (TN(TT.attributes.property).match(/^(og|twitter|fb):/) || TN(TT.attributes.name).match(/^(og|twitter):/) || "pinterest" === TN(TT.attributes.name))) return !0;
              if (wT.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(TN(TT.attributes.name))) return !0;
              if (wT.headMetaHttpEquiv && void 0 !== TT.attributes["http-equiv"]) return !0;
              if (wT.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(TN(TT.attributes.name)) || TN(TT.attributes.property).match(/^article:/) || TN(TT.attributes.property).match(/^product:/))) return !0;
              if (wT.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(TN(TT.attributes.name))) return !0
            }
          }
          return !1
        }(jT, RT) || !cT && jT.type === WT.Text && !jT.isStyle && !jT.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Pw();
        const zT = Object.assign(jT, {
          id: PT
        });
        if (dT.add(TT, zT), -2 === PT) return null;
        uT && uT(TT);
        let sT = !GT;
        if (zT.type === WT.Element) {
          sT = sT && !zT.needBlock, delete zT.needBlock;
          const wT = bT.shadowRoot(TT);
          wT && Yw(wT) && (zT.isShadowHost = !0)
        }
        if ((zT.type === WT.Document || zT.type === WT.Element) && sT) {
          RT.headWhitespace && zT.type === WT.Element && "head" === zT.tagName && (cT = !1);
          const wT = {
            doc: NT,
            mirror: dT,
            blockClass: yT,
            blockSelector: rT,
            needsMask: iT,
            maskTextClass: xT,
            maskTextSelector: YT,
            skipChild: GT,
            inlineStylesheet: oT,
            maskInputOptions: VT,
            maskTextFn: hT,
            maskInputFn: mT,
            maskAllElementAttributes: BT,
            maskAttributeFn: FT,
            slimDOMOptions: RT,
            dataURLOptions: ST,
            inlineImages: AT,
            recordCanvas: DT,
            canvasMaskingConfigured: MT,
            preserveWhiteSpace: cT,
            onSerialize: uT,
            onIframeLoad: fT,
            iframeLoadTimeout: kT,
            onIframeListenerRegistered: XT,
            onStylesheetLoad: UT,
            stylesheetLoadTimeout: lT,
            keepIframeSrcFn: gT,
            depth: LT + 1,
            maxDepth: ET
          };
          if (zT.type === WT.Element && "textarea" === zT.tagName && void 0 !== zT.attributes.value);
          else
            for (const NT of Array.from(bT.childNodes(TT))) {
              const TT = dN(NT, wT);
              TT && zT.childNodes.push(TT)
            }
          let eT = null;
          if (rw(TT) && (eT = bT.shadowRoot(TT)))
            for (const TT of Array.from(bT.childNodes(eT))) {
              const NT = dN(TT, wT);
              NT && (Yw(eT) && (NT.isShadow = !0), zT.childNodes.push(NT))
            }
        }
        const nT = bT.parentNode(TT);
        if (nT && xw(nT) && Yw(nT) && (zT.isShadow = !0), zT.type === WT.Element && "iframe" === zT.tagName) {
          const wT = function(TT, wT, NT) {
            const dT = () => {},
              yT = TT.contentWindow;
            if (!yT) return dT;
            let rT;
            try {
              rT = yT.document.readyState
            } catch (TT) {
              return dT
            }
            const xT = () => wT();
            if ("complete" !== rT) {
              let dT = !1,
                yT = null;
              const rT = () => {
                  dT || (dT = !0, null !== yT && (clearTimeout(yT), yT = null), tw(TT, "load", YT), TT.addEventListener("load", xT), wT())
                },
                YT = () => rT();
              return yT = setTimeout(rT, NT), TT.addEventListener("load", YT), () => {
                null !== yT && (clearTimeout(yT), yT = null), dT ? tw(TT, "load", xT) : (dT = !0, tw(TT, "load", YT))
              }
            }
            const YT = "about:blank";
            let GT;
            try {
              GT = yT.location.href
            } catch (TT) {
              return dT
            }
            if (GT !== YT || TT.src === YT || "" === TT.src) {
              const NT = setTimeout(wT, 0);
              return TT.addEventListener("load", xT), () => {
                clearTimeout(NT), tw(TT, "load", xT)
              }
            }
            return TT.addEventListener("load", xT), () => {
              tw(TT, "load", xT)
            }
          }(TT, (() => {
            const wT = TT.contentDocument;
            if (wT && fT) {
              const NT = dN(wT, {
                doc: wT,
                mirror: dT,
                blockClass: yT,
                blockSelector: rT,
                needsMask: iT,
                maskTextClass: xT,
                maskTextSelector: YT,
                skipChild: !1,
                inlineStylesheet: oT,
                maskInputOptions: VT,
                maskTextFn: hT,
                maskInputFn: mT,
                maskAllElementAttributes: BT,
                maskAttributeFn: FT,
                slimDOMOptions: RT,
                dataURLOptions: ST,
                inlineImages: AT,
                recordCanvas: DT,
                canvasMaskingConfigured: MT,
                preserveWhiteSpace: cT,
                onSerialize: uT,
                onIframeLoad: fT,
                iframeLoadTimeout: kT,
                onIframeListenerRegistered: XT,
                onStylesheetLoad: UT,
                stylesheetLoadTimeout: lT,
                keepIframeSrcFn: gT,
                depth: LT + 1,
                maxDepth: ET
              });
              NT && fT(TT, NT)
            }
          }), kT);
          null == XT || XT(TT, wT)
        }
        return zT.type === WT.Element && "link" === zT.tagName && Cw(zT.attributes.rel) && function(wT, GT, WT) {
          if (Qw.has(wT)) return;
          let XT;
          try {
            XT = wT.sheet
          } catch (TT) {
            return
          }
          if (XT) return;
          const bT = new AbortController;
          let eT = !1;
          const KT = () => {
              if (!eT) {
                eT = !0;
                try {
                  (() => {
                    if (UT) {
                      const wT = dN(TT, {
                        doc: NT,
                        mirror: dT,
                        blockClass: yT,
                        blockSelector: rT,
                        needsMask: iT,
                        maskTextClass: xT,
                        maskTextSelector: YT,
                        skipChild: !1,
                        inlineStylesheet: oT,
                        maskInputOptions: VT,
                        maskTextFn: hT,
                        maskInputFn: mT,
                        maskAllElementAttributes: BT,
                        maskAttributeFn: FT,
                        slimDOMOptions: RT,
                        dataURLOptions: ST,
                        inlineImages: AT,
                        recordCanvas: DT,
                        canvasMaskingConfigured: MT,
                        preserveWhiteSpace: cT,
                        onSerialize: uT,
                        onIframeLoad: fT,
                        iframeLoadTimeout: kT,
                        onStylesheetLoad: UT,
                        stylesheetLoadTimeout: lT,
                        keepIframeSrcFn: gT,
                        depth: LT,
                        maxDepth: ET
                      });
                      wT && UT(TT, wT)
                    }
                  })()
                } finally {
                  Qw.delete(wT), bT.abort()
                }
              }
            },
            jT = setTimeout(KT, WT);
          bT.signal.addEventListener("abort", (() => clearTimeout(jT)), {
            once: !0
          }), wT.addEventListener("load", KT, {
            signal: bT.signal,
            once: !0
          }), Qw.set(wT, bT)
        }(TT, 0, lT), zT
      }

      function yN(TT) {
        return !0 === TT || "all" === TT ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === TT,
          headMetaDescKeywords: "all" === TT,
          headTitleMutations: "all" === TT
        } : !1 === TT ? {} : TT
      }
      var rN = class TT {
        constructor() {
          yw(this, "parentElement", null), yw(this, "parentNode", null), yw(this, "ownerDocument", void 0), yw(this, "firstChild", null), yw(this, "lastChild", null), yw(this, "previousSibling", null), yw(this, "nextSibling", null), yw(this, "ELEMENT_NODE", 1), yw(this, "TEXT_NODE", 3), yw(this, "nodeType", void 0), yw(this, "nodeName", void 0), yw(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const TT = [];
          let wT = this.firstChild;
          for (; wT;) TT.push(wT), wT = wT.nextSibling;
          return TT
        }
        contains(wT) {
          if (!(wT instanceof TT)) return !1;
          if (wT.ownerDocument !== this.ownerDocument) return !1;
          if (wT === this) return !0;
          for (; wT.parentNode;) {
            if (wT.parentNode === this) return !0;
            wT = wT.parentNode
          }
          return !1
        }
        appendChild(TT) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(TT, wT) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(TT) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function xN(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const dT = {
          capture: !0,
          passive: !0
        };
        return NT.addEventListener(TT, wT, dT), () => YN(NT, TT, wT, dT)
      }

      function YN(TT, wT, NT, dT) {
        GN((() => {
          const yT = TT.removeEventListener;
          "function" == typeof yT && (void 0 !== dT ? yT.call(TT, wT, NT, dT) : yT.call(TT, wT, NT))
        }))
      }

      function GN(TT) {
        try {
          TT()
        } catch (TT) {
          if (!(TT instanceof DOMException && "SecurityError" === TT.name)) throw TT
        }
      }

      function oN(TT) {
        TT.forEach((TT => {
          if ("function" == typeof TT) try {
            TT()
          } catch (TT) {}
        }))
      }
      var VN = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        hN = {
          map: {},
          getId: () => (console.warn(VN), -1),
          YH: () => (console.warn(VN), null),
          removeNodeFromMap() {
            console.warn(VN)
          },
          has: () => (console.warn(VN), !1),
          reset() {
            console.warn(VN)
          }
        };

      function mN(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          dT = null,
          yT = 0;
        return function() {
          for (var rT = arguments.length, xT = new Array(rT), YT = 0; YT < rT; YT++) xT[YT] = arguments[YT];
          const GT = Date.now();
          yT || !1 !== NT.leading || (yT = GT);
          const oT = wT - (GT - yT),
            VT = this;
          0 >= oT || oT > wT ? (dT && (clearTimeout(dT), dT = null), yT = GT, TT.apply(VT, xT)) : dT || !1 === NT.trailing || (dT = setTimeout((() => {
            yT = !1 === NT.leading ? 0 : Date.now(), dT = null, TT.apply(VT, xT)
          }), oT))
        }
      }

      function WN(TT, wT, NT, dT) {
        let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const rT = yT.Object.getOwnPropertyDescriptor(TT, wT),
          xT = () => WN(TT, wT, rT || {}, !0);
        if (dT) return yT.Object.defineProperty(TT, wT, NT), xT;
        const YT = function(TT) {
          let wT = "function" == typeof TT.setTimeout ? TT.setTimeout : void 0;
          try {
            var NT, dT;
            const yT = null === (NT = TT.Zone) || void 0 === NT || null === (dT = NT.__symbol__) || void 0 === dT ? void 0 : dT.call(NT, "setTimeout"),
              rT = yT ? TT[yT] : void 0;
            "function" == typeof rT && (wT = rT)
          } catch (TT) {}
          if (!wT) return () => {};
          const yT = wT;
          return wT => {
            try {
              yT.call(TT, wT, 0)
            } catch (TT) {}
          }
        }(yT);
        return yT.Object.defineProperty(TT, wT, {
          set(TT) {
            if (YT((() => {
                try {
                  NT.set.call(this, TT)
                } catch (TT) {}
              })), rT && rT.set) {
              if (rT.get) try {
                rT.get.call(this)
              } catch (TT) {
                return
              }
              rT.set.call(this, TT)
            }
          }
        }), xT
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (hN = new Proxy(hN, {
        get: (TT, wT, NT) => ("map" === wT && console.warn(VN), Reflect.get(TT, wT, NT))
      }));
      var BN = Date.now;

      function FN(TT) {
        var wT, NT, dT, yT;
        const rT = TT.document;
        return {
          left: rT.scrollingElement ? rT.scrollingElement.scrollLeft : void 0 !== TT.pageXOffset ? TT.pageXOffset : rT.documentElement.scrollLeft || (null == rT ? void 0 : rT.body) && (null === (wT = bT.parentElement(rT.body)) || void 0 === wT ? void 0 : wT.scrollLeft) || (null == rT || null === (NT = rT.body) || void 0 === NT ? void 0 : NT.scrollLeft) || 0,
          top: rT.scrollingElement ? rT.scrollingElement.scrollTop : void 0 !== TT.pageYOffset ? TT.pageYOffset : (null == rT ? void 0 : rT.documentElement.scrollTop) || (null == rT ? void 0 : rT.body) && (null === (dT = bT.parentElement(rT.body)) || void 0 === dT ? void 0 : dT.scrollTop) || (null == rT || null === (yT = rT.body) || void 0 === yT ? void 0 : yT.scrollTop) || 0
        }
      }

      function RN() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function SN() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function AN(TT) {
        return TT ? TT.nodeType === TT.ELEMENT_NODE ? TT : bT.parentElement(TT) : null
      }

      function DN(TT, wT, NT, dT) {
        if (!TT) return !1;
        const yT = AN(TT);
        if (!yT) return !1;
        try {
          if ("string" == typeof wT) {
            if (yT.classList.contains(wT)) return !0;
            if (dT && null !== yT.closest("." + wT)) return !0
          } else if (Zw(yT, wT, dT)) return !0
        } catch (TT) {}
        if (NT) {
          if (yT.matches(NT)) return !0;
          if (dT && null !== yT.closest(NT)) return !0
        }
        return !1
      }

      function MN(TT, wT, NT) {
        return !("TITLE" !== TT.tagName || !NT.headTitleMutations) || -2 === wT.getId(TT)
      }

      function uN(TT, wT) {
        if (xw(TT)) return !1;
        const NT = wT.getId(TT);
        if (!wT.has(NT)) return !0;
        const dT = bT.parentNode(TT);
        return (!dT || dT.nodeType !== TT.DOCUMENT_NODE) && (!dT || uN(dT, wT))
      }

      function fN(TT) {
        return Boolean(TT.changedTouches)
      }

      function kN(TT, wT) {
        return Boolean("IFRAME" === TT.nodeName && wT.getMeta(TT))
      }

      function XN(TT, wT) {
        return Boolean("LINK" === TT.nodeName && TT.nodeType === TT.ELEMENT_NODE && TT.getAttribute && "stylesheet" === TT.getAttribute("rel") && wT.getMeta(TT))
      }

      function UN(TT) {
        return !!TT && (TT instanceof rN && "shadowRoot" in TT ? Boolean(TT.shadowRoot) : Boolean(bT.shadowRoot(TT)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (BN = () => (new Date).getTime());
      var lN = class {
        constructor() {
          yw(this, "id", 1), yw(this, "styleIDMap", new WeakMap), yw(this, "idStyleMap", new Map)
        }
        getId(TT) {
          var wT;
          return null !== (wT = this.styleIDMap.get(TT)) && void 0 !== wT ? wT : -1
        }
        has(TT) {
          return this.styleIDMap.has(TT)
        }
        add(TT, wT) {
          if (this.has(TT)) return this.getId(TT);
          let NT;
          return NT = void 0 === wT ? this.id++ : wT, this.styleIDMap.set(TT, NT), this.idStyleMap.set(NT, TT), NT
        }
        getStyle(TT) {
          return this.idStyleMap.get(TT) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function bN(TT) {
        var wT;
        let NT = null;
        return "getRootNode" in TT && (null === (wT = bT.getRootNode(TT)) || void 0 === wT ? void 0 : wT.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && bT.host(bT.getRootNode(TT)) && (NT = bT.host(bT.getRootNode(TT))), NT
      }

      function gN(TT) {
        const wT = TT.ownerDocument;
        if (!wT) return !1;
        if (bT.contains(wT, TT)) return !0;
        const NT = bT.isConnected(TT);
        return "boolean" == typeof NT ? NT : function(TT) {
          const wT = TT.ownerDocument;
          if (!wT) return !1;
          const NT = function(TT) {
            let wT, NT = TT;
            for (; wT = bN(NT);) NT = wT;
            return NT
          }(TT);
          return bT.contains(wT, NT)
        }(TT)
      }

      function eN(TT) {
        return "__ln" in TT
      }
      var LN, EN = class {
          constructor() {
            yw(this, "length", 0), yw(this, "head", null), yw(this, "tail", null)
          }
          get(TT) {
            if (TT >= this.length) throw new Error("Position outside of list range");
            let wT = this.head;
            for (let NT = 0; TT > NT; NT++) wT = (null == wT ? void 0 : wT.next) || null;
            return wT
          }
          addNode(TT) {
            const wT = {
              value: TT,
              previous: null,
              next: null
            };
            if (TT.__ln = wT, TT.previousSibling && eN(TT.previousSibling)) {
              const NT = TT.previousSibling.__ln.next;
              wT.next = NT, wT.previous = TT.previousSibling.__ln, TT.previousSibling.__ln.next = wT, NT && (NT.previous = wT)
            } else if (TT.nextSibling && eN(TT.nextSibling) && TT.nextSibling.__ln.previous) {
              const NT = TT.nextSibling.__ln.previous;
              wT.previous = NT, wT.next = TT.nextSibling.__ln, TT.nextSibling.__ln.previous = wT, NT && (NT.next = wT)
            } else this.head && (this.head.previous = wT), wT.next = this.head, this.head = wT;
            null === wT.next && (this.tail = wT), this.length++
          }
          removeNode(TT) {
            const wT = TT.__ln;
            this.head && (wT.previous ? (wT.previous.next = wT.next, wT.next ? wT.next.previous = wT.previous : this.tail = wT.previous) : (this.head = wT.next, this.head ? this.head.previous = null : this.tail = null), TT.__ln && delete TT.__ln, this.length--)
          }
        },
        iN = (TT, wT) => `${TT}@${wT}`,
        cN = class {
          constructor() {
            yw(this, "frozen", !1), yw(this, "locked", !1), yw(this, "texts", []), yw(this, "attributes", []), yw(this, "attributeMap", new WeakMap), yw(this, "generatedAttributes", new WeakMap), yw(this, "removes", []), yw(this, "mapRemoves", new Set), yw(this, "movedMap", {}), yw(this, "addedSet", new Set), yw(this, "movedSet", new Set), yw(this, "droppedSet", new Set), yw(this, "removesSubTreeCache", new Set), yw(this, "mutationCb", void 0), yw(this, "blockClass", void 0), yw(this, "blockSelector", void 0), yw(this, "maskTextClass", void 0), yw(this, "maskTextSelector", void 0), yw(this, "inlineStylesheet", void 0), yw(this, "maskInputOptions", void 0), yw(this, "maskTextFn", void 0), yw(this, "maskInputFn", void 0), yw(this, "maskAllElementAttributes", void 0), yw(this, "maskAttributeFn", void 0), yw(this, "keepIframeSrcFn", void 0), yw(this, "recordCanvas", void 0), yw(this, "canvasMaskingConfigured", void 0), yw(this, "inlineImages", void 0), yw(this, "slimDOMOptions", void 0), yw(this, "dataURLOptions", void 0), yw(this, "doc", void 0), yw(this, "mirror", void 0), yw(this, "iframeManager", void 0), yw(this, "stylesheetManager", void 0), yw(this, "shadowDomManager", void 0), yw(this, "canvasManager", void 0), yw(this, "processedNodeManager", void 0), yw(this, "unattachedDoc", void 0), yw(this, "canvasManagerReleased", !1), yw(this, "processMutations", (TT => {
              TT.forEach(this.processMutation), this.emit()
            })), yw(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const TT = gT(),
                wT = iT();
              try {
                this.processBufferedMutations()
              } finally {
                NT = gT() - TT, dT = wT, KT > 0 || cT(NT, null != dT ? dT : eT) || NT > vT.slowestBatchMs && (vT.slowestBatchMs = NT)
              }
              var NT, dT
            })), yw(this, "processBufferedMutations", (() => {
              const TT = [],
                wT = new Set,
                NT = new EN,
                dT = TT => {
                  let wT = TT,
                    NT = -2;
                  for (; - 2 === NT;) wT = wT && wT.nextSibling, NT = wT && this.mirror.getId(wT);
                  return NT
                };
              let yT;
              const rT = rT => {
                var xT;
                const YT = bT.parentNode(rT);
                if (!YT || !gN(rT) || "TEXTAREA" === YT.tagName) return;
                if (this.isBlockedAtEmission(YT)) return;
                const GT = xw(YT) ? this.mirror.getId(bN(rT)) : this.mirror.getId(YT),
                  oT = dT(rT);
                if (-1 === GT || -1 === oT) return NT.addNode(rT);
                null !== (xT = yT) && void 0 !== xT || (yT = {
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
                  onSerialize: TT => {
                    kN(TT, this.mirror) && this.iframeManager.addIframe(TT), XN(TT, this.mirror) && this.stylesheetManager.trackLinkElement(TT), UN(TT) && !DN(TT, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(bT.shadowRoot(TT), this.doc)
                  },
                  onIframeLoad: (TT, wT) => {
                    this.iframeManager.attachIframe(TT, wT), this.shadowDomManager.observeAttachShadow(TT)
                  },
                  onIframeListenerRegistered: (TT, wT) => {
                    this.iframeManager.registerLoadListenerDisposer(TT, wT)
                  },
                  onStylesheetLoad: (TT, wT) => {
                    this.stylesheetManager.attachLinkElement(TT, wT)
                  }
                });
                const VT = dN(rT, yT);
                VT && (TT.push({
                  parentId: GT,
                  nextId: oT,
                  node: VT
                }), wT.add(VT.id))
              };
              for (const GT of this.mapRemoves) this.mapRemoves.delete(GT), this.mirror.removeNodeFromMap(GT);
              for (const GT of this.movedSet) jN(this.removesSubTreeCache, GT) && !this.movedSet.has(bT.parentNode(GT)) || rT(GT);
              for (const GT of this.addedSet) PN(this.droppedSet, GT) || jN(this.removesSubTreeCache, GT) ? PN(this.movedSet, GT) ? rT(GT) : this.droppedSet.add(GT) : rT(GT);
              let xT = null;
              for (; NT.length;) {
                let TT = null;
                if (xT) {
                  const wT = this.mirror.getId(bT.parentNode(xT.value)),
                    NT = dT(xT.value); - 1 !== wT && -1 !== NT && (TT = xT)
                }
                if (!TT) {
                  let wT = NT.tail;
                  for (; wT;) {
                    const NT = wT;
                    if (wT = wT.previous, NT) {
                      const wT = this.mirror.getId(bT.parentNode(NT.value));
                      if (-1 === dT(NT.value)) continue;
                      if (-1 !== wT) {
                        TT = NT;
                        break
                      } {
                        const wT = bT.parentNode(NT.value);
                        if (wT && wT.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const dT = bT.host(wT);
                          if (-1 !== this.mirror.getId(dT)) {
                            TT = NT;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!TT) {
                  for (; NT.head;) NT.removeNode(NT.head.value);
                  break
                }
                xT = TT.previous, NT.removeNode(TT.value), rT(TT.value)
              }
              const YT = {
                texts: this.texts.filter((TT => !this.isBlockedAtEmission(TT.node))).map((TT => {
                  const wT = TT.node,
                    NT = bT.parentNode(wT);
                  return NT && "TEXTAREA" === NT.tagName && this.genTextAreaValueMutation(NT), {
                    id: this.mirror.getId(wT),
                    value: TT.value
                  }
                })).filter((TT => !wT.has(TT.id))).filter((TT => this.mirror.has(TT.id))),
                attributes: this.attributes.filter((TT => !this.isBlockedAtEmission(TT.node))).map((TT => {
                  const {
                    attributes: wT
                  } = TT;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof wT.style) {
                    const NT = JSON.stringify(TT.styleDiff),
                      dT = JSON.stringify(TT._unchangedStyles);
                    wT.style.length > NT.length && (NT + dT).split("var(").length === wT.style.split("var(").length && (wT.style = TT.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [dT, yT] of Object.entries(wT))
                      if ("string" == typeof yT || null === yT) {
                        var NT;
                        wT[dT] = fw({
                          element: TT.node,
                          name: dT,
                          value: yT,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (NT = this.generatedAttributes.get(TT.node)) || void 0 === NT ? void 0 : NT.has(dT)
                        })
                      } return {
                    id: this.mirror.getId(TT.node),
                    attributes: wT
                  }
                })).filter((TT => !wT.has(TT.id))).filter((TT => this.mirror.has(TT.id))),
                removes: this.removes,
                adds: TT
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (YT.texts.length || YT.attributes.length || YT.removes.length || YT.adds.length) && this.mutationCb(YT)
            })), yw(this, "bufferBelongsToIframe", (TT => this.doc === TT.contentDocument)), yw(this, "genTextAreaValueMutation", (TT => {
              let wT = this.attributeMap.get(TT);
              wT || (wT = {
                node: TT,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(wT), this.attributeMap.set(TT, wT));
              const NT = Array.from(bT.childNodes(TT), (TT => bT.textContent(TT) || "")).join("");
              wT.attributes.value = Dw({
                element: TT,
                maskInputOptions: this.maskInputOptions,
                tagName: TT.tagName,
                type: Xw(TT),
                value: NT,
                maskInputFn: this.maskInputFn
              })
            })), yw(this, "processMutation", (TT => {
              if (!MN(TT.target, this.mirror, this.slimDOMOptions)) switch (TT.type) {
                case "characterData": {
                  const wT = bT.textContent(TT.target);
                  DN(TT.target, this.blockClass, this.blockSelector, !1) || wT === TT.oldValue || this.texts.push({
                    value: Iw(TT.target, this.maskTextClass, this.maskTextSelector, !0) && wT ? this.maskTextFn ? this.maskTextFn(wT, AN(TT.target)) : wT.replace(/[\S]/g, "*") : wT,
                    node: TT.target
                  });
                  break
                }
                case "attributes": {
                  var wT;
                  const dT = TT.target,
                    yT = Mw(dT.tagName),
                    rT = TT.attributeName,
                    xT = null !== (wT = TT.attributeNamespace) && void 0 !== wT ? wT : null;
                  let YT = function(TT, wT, NT) {
                      if (!NT) return wT;
                      const dT = TT.getAttributeNodeNS(NT, wT);
                      if (dT) return dT.name;
                      if ("http://www.w3.org/1999/xlink" === NT) return `xlink:${wT}`;
                      if ("http://www.w3.org/XML/1998/namespace" === NT) return `xml:${wT}`;
                      if ("http://www.w3.org/2000/xmlns/" === NT) return "xmlns" === wT ? wT : `xmlns:${wT}`;
                      const yT = TT.lookupPrefix(NT);
                      return yT ? `${yT}:${wT}` : wT
                    }(dT, rT, xT),
                    GT = xT ? dT.getAttributeNS(xT, rT) : TT.target.getAttribute(rT);
                  if ("value" === YT) {
                    const TT = dT,
                      wT = Xw(TT);
                    GT = Dw({
                      element: TT,
                      maskInputOptions: this.maskInputOptions,
                      tagName: dT.tagName,
                      type: wT,
                      value: GT,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (DN(TT.target, this.blockClass, this.blockSelector, !1) || GT === TT.oldValue) return;
                  let oT = this.attributeMap.get(TT.target);
                  const VT = "iframe" === yT && "src" === YT;
                  if (VT && !this.keepIframeSrcFn(GT) && dT.contentDocument) return;
                  if ("type" === YT && "input" === yT && "password" === (TT.oldValue || "").toLowerCase() && dT.setAttribute("data-rr-is-password", "true"), !Ow(yT, YT)) {
                    var NT;
                    oT || (oT = {
                      node: TT.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(oT), this.attributeMap.set(TT.target, oT));
                    const wT = Jw(this.doc, yT, Mw(YT), GT, dT, this.dataURLOptions);
                    if (VT && !this.keepIframeSrcFn(GT) && (YT = "rr_src"), oT.attributes[YT] = wT, null === (NT = this.generatedAttributes.get(TT.target)) || void 0 === NT || NT.delete(YT), "style" === YT) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (TT) {
                        this.unattachedDoc = this.doc
                      }
                      const wT = this.unattachedDoc.createElement("span"),
                        NT = dT.style;
                      TT.oldValue && (wT.style.cssText = TT.oldValue);
                      for (const TT of Array.from(NT)) {
                        const dT = NT.getPropertyValue(TT),
                          yT = NT.getPropertyPriority(TT);
                        dT !== wT.style.getPropertyValue(TT) || yT !== wT.style.getPropertyPriority(TT) ? oT.styleDiff[TT] = "" === yT ? dT : [dT, yT] : oT._unchangedStyles[TT] = [dT, yT]
                      }
                      for (const TT of Array.from(wT.style)) "" === NT.getPropertyValue(TT) && (oT.styleDiff[TT] = !1)
                    } else if ("open" === YT && "dialog" === yT) {
                      oT.attributes.rr_open_mode = dT.matches("dialog:modal") ? "modal" : "non-modal";
                      let wT = this.generatedAttributes.get(TT.target);
                      wT || (wT = new Set, this.generatedAttributes.set(TT.target, wT)), wT.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (DN(TT.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === TT.target.tagName) return void this.genTextAreaValueMutation(TT.target);
                  TT.addedNodes.forEach((wT => this.genAdds(wT, TT.target))), TT.removedNodes.forEach((wT => {
                    const NT = this.mirror.getId(wT),
                      dT = xw(TT.target) ? this.mirror.getId(bT.host(TT.target)) : this.mirror.getId(TT.target);
                    DN(TT.target, this.blockClass, this.blockSelector, !1) || MN(wT, this.mirror, this.slimDOMOptions) || ! function(TT, wT) {
                      return -1 !== wT.getId(TT)
                    }(wT, this.mirror) || (this.addedSet.has(wT) ? (KN(this.addedSet, wT), this.droppedSet.add(wT)) : this.addedSet.has(TT.target) && -1 === NT || uN(TT.target, this.mirror) || (this.movedSet.has(wT) && this.movedMap[iN(NT, dT)] ? KN(this.movedSet, wT) : (this.removes.push({
                      parentId: dT,
                      id: NT,
                      isShadow: !(!xw(TT.target) || !Yw(TT.target)) || void 0
                    }), function(TT, wT) {
                      const NT = [TT];
                      for (; NT.length;) {
                        const TT = NT.pop();
                        wT.has(TT) || (wT.add(TT), bT.childNodes(TT).forEach((TT => NT.push(TT))))
                      }
                    }(wT, this.removesSubTreeCache))), this.mapRemoves.add(wT))
                  }))
              }
            })), yw(this, "genAdds", ((TT, wT) => {
              if (!this.processedNodeManager.inOtherBuffer(TT, this)) {
                if (this.addedSet.has(TT)) return this.addedSet.delete(TT), void this.addedSet.add(TT);
                if (!this.movedSet.has(TT)) {
                  if (this.mirror.hasNode(TT)) {
                    if (MN(TT, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(TT);
                    let NT = null;
                    wT && this.mirror.hasNode(wT) && (NT = this.mirror.getId(wT)), NT && -1 !== NT && (this.movedMap[iN(this.mirror.getId(TT), NT)] = !0)
                  } else this.addedSet.add(TT), this.droppedSet.delete(TT);
                  if (!DN(TT, this.blockClass, this.blockSelector, !1)) {
                    if (TT.nodeType === TT.TEXT_NODE) return;
                    const wT = bT.childNodes(TT);
                    for (let TT = 0, NT = wT.length; NT > TT; TT++) {
                      const NT = wT[TT];
                      NT && this.genAdds(NT)
                    }
                    if (UN(TT)) {
                      const wT = bT.childNodes(bT.shadowRoot(TT));
                      for (let NT = 0, dT = wT.length; dT > NT; NT++) {
                        const dT = wT[NT];
                        dT && (this.processedNodeManager.add(dT, this), this.genAdds(dT, TT))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(TT) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((wT => {
              this[wT] = TT[wT]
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
            for (const TT of this.mapRemoves) this.mapRemoves.delete(TT), this.mirror.removeNodeFromMap(TT)
          }
          isBlockedAtEmission(TT) {
            const wT = this.blockClass,
              NT = wT && "string" != typeof wT && (wT.global || wT.sticky) ? new RegExp(wT) : null;
            for (; TT;) {
              if (NT && (NT.lastIndex = 0), DN(TT, NT || wT, this.blockSelector, !0)) return !0;
              const dT = "getRootNode" in TT ? bT.getRootNode(TT) : null;
              TT = (null == dT ? void 0 : dT.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? bT.host(dT) : null
            }
            return !1
          }
        };

      function KN(TT, wT) {
        const NT = [wT];
        for (; NT.length;) {
          const wT = NT.pop();
          if (TT.delete(wT), wT.nodeType === wT.TEXT_NODE) continue;
          const dT = bT.childNodes(wT);
          for (let TT = 0, yT = dT.length; yT > TT; TT++) {
            const wT = dT[TT];
            wT && NT.push(wT)
          }
        }
      }

      function jN(TT, wT, NT) {
        return 0 !== TT.size && function(TT, wT) {
          const NT = bT.parentNode(wT);
          return !!NT && TT.has(NT)
        }(TT, wT)
      }

      function PN(TT, wT) {
        if (0 === TT.size) return !1;
        let NT = bT.parentNode(wT);
        for (; NT;) {
          if (TT.has(NT)) return !0;
          NT = bT.parentNode(NT)
        }
        return !1
      }
      var qN = function(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return LN ? function() {
            try {
              return TT(...arguments)
            } catch (TT) {
              if (LN && !0 === LN(TT, wT)) return;
              throw TT
            }
          } : TT
        },
        zN = [];

      function sN(TT) {
        try {
          if ("composedPath" in TT) {
            const wT = TT.composedPath();
            if (wT.length) return wT[0]
          } else if ("path" in TT && TT.path.length) return TT.path[0]
        } catch (TT) {}
        return TT && TT.target
      }

      function aN(TT, wT) {
        const NT = new cN;
        let dT;
        NT.init(TT);
        try {
          dT = new(UT())(qN(NT.processMutations.bind(NT)));
          const yT = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return TT.attributeFilter && TT.attributeFilter.length > 0 && (yT.attributeFilter = TT.attributeFilter), dT.observe(wT, yT), zN.push(NT), {
            observer: dT,
            buffer: NT
          }
        } catch (TT) {
          try {
            null == dT || dT.disconnect(), NT.destroy(), NT.reset()
          } catch (TT) {}
          throw TT
        }
      }

      function pN(TT) {
        let {
          scrollCb: wT,
          doc: NT,
          mirror: dT,
          blockClass: yT,
          blockSelector: rT,
          sampling: xT
        } = TT;
        const YT = new Map,
          GT = TT => {
            const xT = sN(TT);
            if (!xT || DN(xT, yT, rT, !0)) return;
            const GT = dT.getId(xT);
            let oT, VT;
            if (xT === NT && NT.defaultView) {
              const TT = FN(NT.defaultView);
              oT = TT.left, VT = TT.top
            } else oT = xT.scrollLeft, VT = xT.scrollTop;
            const hT = `${oT},${VT}`;
            YT.get(GT) !== hT && (YT.set(GT, hT), wT({
              id: GT,
              x: oT,
              y: VT
            }))
          },
          oT = [xN("scroll", qN(mN(qN((TT => GT(TT))), xT.scroll || 100)), NT)];
        return "onscrollend" in NT && oT.push(xN("scrollend", qN(GT), NT)), () => oT.forEach((TT => TT()))
      }

      function nN(TT, wT) {
        for (let NT = zN.length - 1; NT >= 0; NT--) {
          const dT = zN[NT];
          if (!dT) continue;
          let yT = dT.bufferBelongsToIframe(TT);
          !yT && wT && wT.has(dT.bufferDoc()) && (yT = !0), yT && (dT.reset(), zN.splice(NT, 1))
        }
      }
      var vN = ["INPUT", "TEXTAREA", "SELECT"],
        JN = new WeakMap;

      function ON(TT) {
        return function TT(wT, NT) {
          if (QN("CSSGroupingRule") && wT.parentRule instanceof CSSGroupingRule || QN("CSSMediaRule") && wT.parentRule instanceof CSSMediaRule || QN("CSSSupportsRule") && wT.parentRule instanceof CSSSupportsRule || QN("CSSConditionRule") && wT.parentRule instanceof CSSConditionRule) {
            const dT = Array.from(wT.parentRule.cssRules).indexOf(wT);
            return NT.unshift(dT), TT(wT.parentRule, NT)
          }
          if (wT.parentStyleSheet) {
            const TT = Array.from(wT.parentStyleSheet.cssRules).indexOf(wT);
            NT.unshift(TT)
          }
          return NT
        }(TT, [])
      }

      function CN(TT, wT, NT) {
        let dT, yT;
        return TT ? (TT.ownerNode ? dT = wT.getId(TT.ownerNode) : yT = NT.getId(TT), {
          styleId: yT,
          id: dT
        }) : {}
      }

      function ZN(TT, wT) {
        let {
          mirror: NT,
          stylesheetManager: dT
        } = TT;
        var yT, rT;
        let xT = null;
        xT = NT.getId("#document" === wT.nodeName ? wT : bT.host(wT));
        const YT = "#document" === wT.nodeName ? null === (yT = wT.defaultView) || void 0 === yT ? void 0 : yT.Document : null === (rT = wT.ownerDocument) || void 0 === rT || null === (rT = rT.defaultView) || void 0 === rT ? void 0 : rT.ShadowRoot,
          GT = (null == YT ? void 0 : YT.prototype) ? Object.getOwnPropertyDescriptor(null == YT ? void 0 : YT.prototype, "adoptedStyleSheets") : void 0;
        return null !== xT && -1 !== xT && YT && GT ? (Object.defineProperty(wT, "adoptedStyleSheets", {
          configurable: GT.configurable,
          enumerable: GT.enumerable,
          get() {
            var TT;
            return null === (TT = GT.get) || void 0 === TT ? void 0 : TT.call(this)
          },
          set(TT) {
            let wT;
            try {
              var NT;
              wT = null === (NT = GT.set) || void 0 === NT ? void 0 : NT.call(this, TT)
            } catch (TT) {
              if (TT && "object" == typeof TT && "NotAllowedError" === TT.name) return;
              throw TT
            }
            if (null !== xT && -1 !== xT) try {
              dT.adoptStyleSheets(TT, xT)
            } catch (TT) {}
            return wT
          }
        }), qN((() => {
          Object.defineProperty(wT, "adoptedStyleSheets", {
            configurable: GT.configurable,
            enumerable: GT.enumerable,
            get: GT.get,
            set: GT.set
          })
        }))) : () => {}
      }
      var IN = new Set;

      function tN(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const NT = TT.doc.defaultView;
        if (!NT) return () => {};
        let yT, rT;
        ! function(TT, wT) {
          const {
            mutationCb: NT,
            mousemoveCb: dT,
            mouseInteractionCb: yT,
            scrollCb: rT,
            viewportResizeCb: xT,
            inputCb: YT,
            mediaInteractionCb: GT,
            styleSheetRuleCb: oT,
            styleDeclarationCb: VT,
            canvasMutationCb: hT,
            fontCb: mT,
            selectionCb: WT,
            customElementCb: BT
          } = TT;
          TT.mutationCb = function() {
            wT.mutation && wT.mutation(...arguments), NT(...arguments)
          }, TT.mousemoveCb = function() {
            wT.mousemove && wT.mousemove(...arguments), dT(...arguments)
          }, TT.mouseInteractionCb = function() {
            wT.mouseInteraction && wT.mouseInteraction(...arguments), yT(...arguments)
          }, TT.scrollCb = function() {
            wT.scroll && wT.scroll(...arguments), rT(...arguments)
          }, TT.viewportResizeCb = function() {
            wT.viewportResize && wT.viewportResize(...arguments), xT(...arguments)
          }, TT.inputCb = function() {
            wT.input && wT.input(...arguments), YT(...arguments)
          }, TT.mediaInteractionCb = function() {
            wT.mediaInteaction && wT.mediaInteaction(...arguments), GT(...arguments)
          }, TT.styleSheetRuleCb = function() {
            wT.styleSheetRule && wT.styleSheetRule(...arguments), oT(...arguments)
          }, TT.styleDeclarationCb = function() {
            wT.styleDeclaration && wT.styleDeclaration(...arguments), VT(...arguments)
          }, TT.canvasMutationCb = function() {
            wT.canvasMutation && wT.canvasMutation(...arguments), hT(...arguments)
          }, TT.fontCb = function() {
            wT.font && wT.font(...arguments), mT(...arguments)
          }, TT.selectionCb = function() {
            wT.selection && wT.selection(...arguments), WT(...arguments)
          }, TT.customElementCb = function() {
            wT.customElement && wT.customElement(...arguments), BT(...arguments)
          }
        }(TT, wT);
        const xT = [],
          YT = qN((() => {
            try {
              if (rT) try {
                rT.destroy(), rT.reset()
              } finally {
                const TT = zN.indexOf(rT); - 1 !== TT && zN.splice(TT, 1)
              }
              TT.shadowDomManager.resetForDoc(TT.doc), null == yT || yT.disconnect()
            } finally {
              oN(xT)
            }
          })),
          hT = (TT, wT) => {
            const NT = qN((() => {
              try {
                return wT()
              } catch (wT) {
                throw IN.add(TT), wT
              }
            }))();
            "function" == typeof NT && xT.push(NT)
          };
        try {
          if (TT.recordDOM && hT("mutation", (() => {
              const wT = aN(TT, TT.doc);
              yT = wT.observer, rT = wT.buffer
            })), hT("move", (() => function(TT) {
              let {
                mousemoveCb: wT,
                sampling: NT,
                doc: dT,
                mirror: yT
              } = TT;
              if (!1 === NT.mousemove) return () => {};
              const rT = "number" == typeof NT.mousemove ? NT.mousemove : 50,
                xT = "number" == typeof NT.mousemoveCallback ? NT.mousemoveCallback : 500;
              let YT, oT = [];
              const VT = mN(qN((TT => {
                  const NT = Date.now() - YT;
                  wT(oT.map((TT => (TT.timeOffset -= NT, TT))), TT), oT = [], YT = null
                })), xT),
                hT = qN(mN(qN((TT => {
                  const wT = sN(TT),
                    {
                      clientX: NT,
                      clientY: dT
                    } = fN(TT) ? TT.changedTouches[0] : TT;
                  YT || (YT = BN()), oT.push({
                    x: NT,
                    y: dT,
                    id: yT.getId(wT),
                    timeOffset: BN() - YT
                  }), VT("undefined" != typeof DragEvent && TT instanceof DragEvent ? GT.Drag : TT instanceof MouseEvent ? GT.MouseMove : GT.TouchMove)
                })), rT, {
                  trailing: !1
                })),
                mT = [xN("mousemove", hT, dT), xN("touchmove", hT, dT), xN("drag", hT, dT)];
              return qN((() => {
                mT.forEach((TT => TT()))
              }))
            }(TT))), hT("mouseInteraction", (() => function(TT) {
              let {
                mouseInteractionCb: wT,
                doc: NT,
                mirror: yT,
                blockClass: rT,
                blockSelector: xT,
                sampling: YT
              } = TT;
              if (!1 === YT.mouseInteraction) return () => {};
              const GT = !0 === YT.mouseInteraction || void 0 === YT.mouseInteraction ? {} : YT.mouseInteraction,
                hT = [];
              let mT = null;
              return Object.keys(oT).filter((TT => Number.isNaN(Number(TT)) && !TT.endsWith("_Departed") && !1 !== GT[TT])).forEach((TT => {
                let YT = Mw(TT);
                const GT = (TT => NT => {
                  const YT = sN(NT);
                  if (DN(YT, rT, xT, !0)) return;
                  let GT = null,
                    hT = TT;
                  if ("pointerType" in NT) {
                    switch (NT.pointerType) {
                      case "mouse":
                        GT = VT.Mouse;
                        break;
                      case "touch":
                        GT = VT.Touch;
                        break;
                      case "pen":
                        GT = VT.Pen
                    }
                    GT === VT.Touch && (oT[TT] === oT.MouseDown ? hT = "TouchStart" : oT[TT] === oT.MouseUp && (hT = "TouchEnd"))
                  } else fN(NT) && (GT = VT.Touch);
                  null !== GT ? (mT = GT, (hT.startsWith("Touch") && GT === VT.Touch || hT.startsWith("Mouse") && GT === VT.Mouse) && (GT = null)) : oT[TT] === oT.Click && (GT = mT, mT = null);
                  const WT = fN(NT) ? NT.changedTouches[0] : NT;
                  if (!WT) return;
                  const BT = yT.getId(YT),
                    {
                      clientX: FT,
                      clientY: RT
                    } = WT;
                  qN(wT)(dT({
                    type: oT[hT],
                    id: BT,
                    x: FT,
                    y: RT
                  }, null !== GT && {
                    pointerType: GT
                  }))
                })(TT);
                if (window.PointerEvent) switch (oT[TT]) {
                  case oT.MouseDown:
                  case oT.MouseUp:
                    YT = YT.replace("mouse", "pointer");
                    break;
                  case oT.TouchStart:
                  case oT.TouchEnd:
                    return
                }
                hT.push(xN(YT, GT, NT))
              })), qN((() => {
                hT.forEach((TT => TT()))
              }))
            }(TT))), hT("scroll", (() => pN(TT))), hT("viewportResize", (() => function(TT, wT) {
              let {
                viewportResizeCb: NT
              } = TT, {
                win: dT
              } = wT, yT = -1, rT = -1;
              return xN("resize", qN(mN(qN((() => {
                const TT = RN(),
                  wT = SN();
                yT === TT && rT === wT || (NT({
                  width: Number(wT),
                  height: Number(TT)
                }), yT = TT, rT = wT)
              })), 200)), dT)
            }(TT, {
              win: NT
            }))), hT("input", (() => function(TT) {
              let {
                inputCb: wT,
                doc: NT,
                mirror: yT,
                blockClass: rT,
                blockSelector: xT,
                ignoreClass: YT,
                ignoreSelector: GT,
                maskInputOptions: oT,
                maskInputFn: VT,
                sampling: hT,
                userTriggeredOnInput: mT
              } = TT;

              function WT(TT) {
                let wT = sN(TT);
                const dT = TT.isTrusted,
                  yT = NT.defaultView;
                if (wT && yT && !(wT instanceof yT.HTMLElement)) return;
                const hT = wT && wT.tagName;
                if (wT && "OPTION" === hT && (wT = bT.parentElement(wT)), !wT || !hT || 0 > vN.indexOf(hT) || DN(wT, rT, xT, !0)) return;
                if (wT.classList.contains(YT) || GT && wT.matches(GT)) return;
                let WT = wT.value,
                  FT = !1;
                const RT = Xw(wT) || "";
                "radio" === RT || "checkbox" === RT ? FT = wT.checked : (oT[hT.toLowerCase()] || oT[RT]) && (WT = Dw({
                  element: wT,
                  maskInputOptions: oT,
                  tagName: hT,
                  type: RT,
                  value: WT,
                  maskInputFn: VT
                })), BT(wT, mT ? {
                  text: WT,
                  isChecked: FT,
                  userTriggered: dT
                } : {
                  text: WT,
                  isChecked: FT
                });
                const ST = wT.name;
                "radio" === RT && ST && FT && NT.querySelectorAll(`input[type="radio"][name="${ST}"]`).forEach((TT => {
                  if (TT !== wT) {
                    const wT = TT.value;
                    BT(TT, mT ? {
                      text: wT,
                      isChecked: !FT,
                      userTriggered: !1
                    } : {
                      text: wT,
                      isChecked: !FT
                    })
                  }
                }))
              }

              function BT(TT, NT) {
                const rT = JN.get(TT);
                if (!rT || rT.text !== NT.text || rT.isChecked !== NT.isChecked) {
                  JN.set(TT, NT);
                  const rT = yT.getId(TT);
                  qN(wT)(dT(dT({}, NT), {}, {
                    id: rT
                  }))
                }
              }
              const FT = ("last" === hT.input ? ["change"] : ["input", "change"]).map((TT => xN(TT, qN(WT), NT))),
                RT = NT.defaultView;
              if (!RT) return () => {
                FT.forEach((TT => TT()))
              };
              const ST = RT.Object.getOwnPropertyDescriptor(RT.HTMLInputElement.prototype, "value");
              return ST && ST.set && FT.push(...[
                [RT.HTMLInputElement.prototype, "value"],
                [RT.HTMLInputElement.prototype, "checked"],
                [RT.HTMLSelectElement.prototype, "value"],
                [RT.HTMLTextAreaElement.prototype, "value"],
                [RT.HTMLSelectElement.prototype, "selectedIndex"],
                [RT.HTMLOptionElement.prototype, "selected"]
              ].map((TT => WN(TT[0], TT[1], {
                set() {
                  qN(WT)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, RT)))), qN((() => {
                oN(FT)
              }))
            }(TT))), hT("mediaInteraction", (() => function(TT) {
              let {
                mediaInteractionCb: wT,
                blockClass: NT,
                blockSelector: dT,
                mirror: yT,
                sampling: rT,
                doc: xT
              } = TT;
              const YT = qN((TT => mN(qN((rT => {
                  const xT = sN(rT);
                  if (!xT || DN(xT, NT, dT, !0)) return;
                  const {
                    currentTime: YT,
                    volume: GT,
                    muted: oT,
                    playbackRate: VT,
                    loop: hT
                  } = xT;
                  wT({
                    type: TT,
                    id: yT.getId(xT),
                    currentTime: YT,
                    volume: GT,
                    muted: oT,
                    playbackRate: VT,
                    loop: hT
                  })
                })), rT.media || 500))),
                GT = [xN("play", YT(mT.Play), xT), xN("pause", YT(mT.Pause), xT), xN("seeked", YT(mT.Seeked), xT), xN("volumechange", YT(mT.VolumeChange), xT), xN("ratechange", YT(mT.RateChange), xT)];
              return qN((() => {
                GT.forEach((TT => TT()))
              }))
            }(TT))), TT.recordDOM) {
            const wT = function(TT) {
              const wT = new Map,
                NT = new Set;
              let dT = !0;
              const yT = TT => {
                  if (dT) try {
                    TT()
                  } catch (TT) {}
                },
                rT = TT => {
                  var NT;
                  const dT = wT.get(TT);
                  if (dT) {
                    for (; null === (NT = dT[0]) || void 0 === NT ? void 0 : NT.ready;) {
                      const TT = dT.shift();
                      (null == TT ? void 0 : TT.emit) && yT(TT.emit)
                    }
                    0 === dT.length && wT.delete(TT)
                  }
                };
              return {
                queueMutation(TT, NT) {
                  if (!TT) return void yT(NT);
                  const dT = wT.get(TT);
                  dT ? (dT.push({
                    emit: NT,
                    ready: !0
                  }), rT(TT)) : yT(NT)
                },
                queuePendingMutation(xT, YT, GT) {
                  if (!dT) return () => {};
                  let oT = wT.get(xT);
                  oT || (oT = [], wT.set(xT, oT));
                  const VT = {
                    emit: YT,
                    ready: !1
                  };
                  oT.push(VT);
                  let hT, mT = !1,
                    WT = !1;
                  const BT = () => {
                    mT || WT || (mT = !0, void 0 !== hT && NT.delete(hT), VT.ready = !0, VT.emit = void 0, rT(xT))
                  };
                  try {
                    hT = TT.setTimeout(BT, 5e3), mT || WT ? TT.clearTimeout(hT) : NT.add(hT)
                  } catch (TT) {
                    BT()
                  }
                  return wT => {
                    !WT && dT && (WT = !0, void 0 !== hT && (TT.clearTimeout(hT), NT.delete(hT)), mT ? wT && yT(GT) : (VT.ready = !0, wT || (VT.emit = void 0), rT(xT)))
                  }
                },
                reset() {
                  dT = !1, NT.forEach((wT => TT.clearTimeout(wT))), NT.clear(), wT.clear()
                }
              }
            }(NT);
            xT.push(wT.reset), hT("styleSheet", (() => function(TT, wT) {
              let {
                styleSheetRuleCb: NT,
                mirror: dT,
                stylesheetManager: yT
              } = TT, {
                win: rT,
                mutationQueue: xT
              } = wT;
              if (!rT.CSSStyleSheet || !rT.CSSStyleSheet.prototype) return () => {};
              const YT = rT.CSSStyleSheet.prototype.insertRule;
              rT.CSSStyleSheet.prototype.insertRule = new Proxy(YT, {
                apply: qN(((TT, wT, rT) => {
                  const [YT] = rT, GT = TT.apply(wT, rT);
                  yT.onCssomSheetMutation(wT);
                  const {
                    id: oT,
                    styleId: VT
                  } = CN(wT, dT, yT.styleMirror);
                  return (oT && -1 !== oT || VT && -1 !== VT) && xT.queueMutation(wT, (() => NT({
                    id: oT,
                    styleId: VT,
                    adds: [{
                      rule: YT,
                      index: GT
                    }]
                  }))), GT
                }), "host")
              }), rT.CSSStyleSheet.prototype.addRule = function(TT, wT) {
                let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return rT.CSSStyleSheet.prototype.insertRule.apply(this, [`${TT} { ${wT} }`, NT])
              };
              const GT = rT.CSSStyleSheet.prototype.deleteRule;
              let oT, VT;
              rT.CSSStyleSheet.prototype.deleteRule = new Proxy(GT, {
                apply: qN(((TT, wT, rT) => {
                  const [YT] = rT, GT = TT.apply(wT, rT);
                  yT.onCssomSheetMutation(wT);
                  const {
                    id: oT,
                    styleId: VT
                  } = CN(wT, dT, yT.styleMirror);
                  return (oT && -1 !== oT || VT && -1 !== VT) && xT.queueMutation(wT, (() => NT({
                    id: oT,
                    styleId: VT,
                    removes: [{
                      index: YT
                    }]
                  }))), GT
                }), "host")
              }), rT.CSSStyleSheet.prototype.removeRule = function(TT) {
                return rT.CSSStyleSheet.prototype.deleteRule.apply(this, [TT])
              }, rT.CSSStyleSheet.prototype.replace && (oT = rT.CSSStyleSheet.prototype.replace, rT.CSSStyleSheet.prototype.replace = new Proxy(oT, {
                apply: qN(((TT, wT, rT) => {
                  const [YT] = rT, GT = TT.apply(wT, rT);
                  try {
                    const TT = null == GT ? void 0 : GT.then;
                    if (wT.ownerNode || !GT || "function" != typeof TT) return GT;
                    yT.onCssomSheetMutation(wT);
                    const {
                      id: rT,
                      styleId: oT
                    } = CN(wT, dT, yT.styleMirror);
                    if (!(rT && -1 !== rT || oT && -1 !== oT)) return GT;
                    const VT = xT.queuePendingMutation(wT, (() => NT({
                      id: rT,
                      styleId: oT,
                      replace: YT
                    })), (() => {
                      const TT = hw(wT);
                      null !== TT && NT({
                        id: rT,
                        styleId: oT,
                        replace: TT
                      })
                    }));
                    try {
                      TT.call(GT, (() => VT(!0)), (() => VT(!1)))
                    } catch (NT) {
                      VT(!1)
                    }
                  } catch (NT) {}
                  return GT
                }), "host")
              })), rT.CSSStyleSheet.prototype.replaceSync && (VT = rT.CSSStyleSheet.prototype.replaceSync, rT.CSSStyleSheet.prototype.replaceSync = new Proxy(VT, {
                apply: qN(((TT, wT, rT) => {
                  const [YT] = rT, GT = TT.apply(wT, rT);
                  yT.onCssomSheetMutation(wT);
                  const {
                    id: oT,
                    styleId: VT
                  } = CN(wT, dT, yT.styleMirror);
                  return (oT && -1 !== oT || VT && -1 !== VT) && xT.queueMutation(wT, (() => NT({
                    id: oT,
                    styleId: VT,
                    replaceSync: YT
                  }))), GT
                }), "host")
              }));
              const hT = {};
              HN("CSSGroupingRule") ? hT.CSSGroupingRule = rT.CSSGroupingRule : (HN("CSSMediaRule") && (hT.CSSMediaRule = rT.CSSMediaRule), HN("CSSConditionRule") && (hT.CSSConditionRule = rT.CSSConditionRule), HN("CSSSupportsRule") && (hT.CSSSupportsRule = rT.CSSSupportsRule));
              const mT = {};
              return Object.entries(hT).forEach((TT => {
                let [wT, rT] = TT;
                mT[wT] = {
                  insertRule: rT.prototype.insertRule,
                  deleteRule: rT.prototype.deleteRule
                }, rT.prototype.insertRule = new Proxy(mT[wT].insertRule, {
                  apply: qN(((TT, wT, rT) => {
                    const [YT] = rT, GT = TT.apply(wT, rT);
                    yT.onCssomSheetMutation(wT.parentStyleSheet);
                    const {
                      id: oT,
                      styleId: VT
                    } = CN(wT.parentStyleSheet, dT, yT.styleMirror);
                    if (wT.parentStyleSheet && (oT && -1 !== oT || VT && -1 !== VT)) {
                      const TT = [...ON(wT), GT];
                      xT.queueMutation(wT.parentStyleSheet, (() => NT({
                        id: oT,
                        styleId: VT,
                        adds: [{
                          rule: YT,
                          index: TT
                        }]
                      })))
                    }
                    return GT
                  }), "host")
                }), rT.prototype.deleteRule = new Proxy(mT[wT].deleteRule, {
                  apply: qN(((TT, wT, rT) => {
                    const [YT] = rT, GT = TT.apply(wT, rT);
                    yT.onCssomSheetMutation(wT.parentStyleSheet);
                    const {
                      id: oT,
                      styleId: VT
                    } = CN(wT.parentStyleSheet, dT, yT.styleMirror);
                    if (wT.parentStyleSheet && (oT && -1 !== oT || VT && -1 !== VT)) {
                      const TT = [...ON(wT), YT];
                      xT.queueMutation(wT.parentStyleSheet, (() => NT({
                        id: oT,
                        styleId: VT,
                        removes: [{
                          index: TT
                        }]
                      })))
                    }
                    return GT
                  }), "host")
                })
              })), qN((() => {
                rT.CSSStyleSheet.prototype.insertRule = YT, rT.CSSStyleSheet.prototype.deleteRule = GT, oT && (rT.CSSStyleSheet.prototype.replace = oT), VT && (rT.CSSStyleSheet.prototype.replaceSync = VT), Object.entries(hT).forEach((TT => {
                  let [wT, NT] = TT;
                  NT.prototype.insertRule = mT[wT].insertRule, NT.prototype.deleteRule = mT[wT].deleteRule
                }))
              }))
            }(TT, {
              win: NT,
              mutationQueue: wT
            }))), hT("adoptedStyleSheet", (() => ZN(TT, TT.doc))), hT("styleDeclaration", (() => function(TT, wT) {
              let {
                styleDeclarationCb: NT,
                mirror: dT,
                ignoreCSSAttributes: yT,
                stylesheetManager: rT
              } = TT, {
                win: xT,
                mutationQueue: YT
              } = wT;
              const GT = xT.CSSStyleDeclaration.prototype.setProperty;
              xT.CSSStyleDeclaration.prototype.setProperty = new Proxy(GT, {
                apply: qN(((TT, wT, xT) => {
                  var GT;
                  const [oT, VT, hT] = xT, mT = TT.apply(wT, xT);
                  if (yT.has(oT)) return mT;
                  const WT = null === (GT = wT.parentRule) || void 0 === GT ? void 0 : GT.parentStyleSheet;
                  rT.onCssomSheetMutation(WT);
                  const {
                    id: BT,
                    styleId: FT
                  } = CN(WT, dT, rT.styleMirror);
                  if (BT && -1 !== BT || FT && -1 !== FT) {
                    const TT = ON(wT.parentRule);
                    YT.queueMutation(WT, (() => NT({
                      id: BT,
                      styleId: FT,
                      set: {
                        property: oT,
                        value: VT,
                        priority: hT
                      },
                      index: TT
                    })))
                  }
                  return mT
                }), "host")
              });
              const oT = xT.CSSStyleDeclaration.prototype.removeProperty;
              return xT.CSSStyleDeclaration.prototype.removeProperty = new Proxy(oT, {
                apply: qN(((TT, wT, xT) => {
                  var GT;
                  const [oT] = xT, VT = TT.apply(wT, xT);
                  if (yT.has(oT)) return VT;
                  const hT = null === (GT = wT.parentRule) || void 0 === GT ? void 0 : GT.parentStyleSheet;
                  rT.onCssomSheetMutation(hT);
                  const {
                    id: mT,
                    styleId: WT
                  } = CN(hT, dT, rT.styleMirror);
                  if (mT && -1 !== mT || WT && -1 !== WT) {
                    const TT = ON(wT.parentRule);
                    YT.queueMutation(hT, (() => NT({
                      id: mT,
                      styleId: WT,
                      remove: {
                        property: oT
                      },
                      index: TT
                    })))
                  }
                  return VT
                }), "host")
              }), qN((() => {
                xT.CSSStyleDeclaration.prototype.setProperty = GT, xT.CSSStyleDeclaration.prototype.removeProperty = oT
              }))
            }(TT, {
              win: NT,
              mutationQueue: wT
            }))), TT.collectFonts && hT("font", (() => function(TT) {
              let {
                fontCb: wT,
                doc: NT
              } = TT;
              const dT = NT.defaultView;
              if (!dT) return () => {};
              const yT = [],
                rT = new WeakMap,
                xT = dT.FontFace;
              dT.FontFace = function(TT, wT, NT) {
                const dT = new xT(TT, wT, NT);
                return rT.set(dT, {
                  family: TT,
                  buffer: "string" != typeof wT,
                  descriptors: NT,
                  fontSource: "string" == typeof wT ? wT : JSON.stringify(Array.from(new Uint8Array(wT)))
                }), dT
              };
              const YT = lT(NT.fonts, "add", (function(TT) {
                return function(NT) {
                  return setTimeout(qN((() => {
                    const TT = rT.get(NT);
                    TT && (wT(TT), rT.delete(NT))
                  })), 0), TT.apply(this, [NT])
                }
              }));
              return yT.push((() => {
                dT.FontFace = xT
              })), yT.push(YT), qN((() => {
                yT.forEach((TT => TT()))
              }))
            }(TT)))
          }
          hT("selection", (() => function(TT) {
            const {
              doc: wT,
              mirror: NT,
              blockClass: dT,
              blockSelector: yT,
              selectionCb: rT
            } = TT;
            let xT = !0;
            const YT = qN((() => {
              const TT = wT.getSelection();
              if (!TT || xT && (null == TT ? void 0 : TT.isCollapsed)) return;
              xT = TT.isCollapsed || !1;
              const YT = [],
                GT = TT.rangeCount || 0;
              for (let wT = 0; GT > wT; wT++) {
                const {
                  startContainer: rT,
                  startOffset: xT,
                  endContainer: GT,
                  endOffset: oT
                } = TT.getRangeAt(wT);
                DN(rT, dT, yT, !0) || DN(GT, dT, yT, !0) || YT.push({
                  start: NT.getId(rT),
                  startOffset: xT,
                  end: NT.getId(GT),
                  endOffset: oT
                })
              }
              rT({
                Am: YT
              })
            }));
            return YT(), xN("selectionchange", YT)
          }(TT))), hT("customElement", (() => function(TT) {
            let {
              doc: wT,
              customElementCb: NT
            } = TT;
            const dT = wT.defaultView;
            return dT && dT.customElements ? lT(dT.customElements, "define", (function(TT) {
              return function(wT, dT, yT) {
                try {
                  NT({
                    define: {
                      name: wT
                    }
                  })
                } catch (TT) {
                  console.warn(`Custom element callback failed for ${wT}`)
                }
                return TT.apply(this, [wT, dT, yT])
              }
            })) : () => {}
          }(TT)));
          for (const wT of TT.plugins) hT(`plugin:${wT.name}`, (() => wT.observer(wT.callback, NT, wT.options)))
        } catch (TT) {
          try {
            YT()
          } catch (TT) {}
          throw TT
        }
        return YT
      }

      function QN(TT) {
        return void 0 !== window[TT]
      }

      function HN(TT) {
        return Boolean(void 0 !== window[TT] && window[TT].prototype && "insertRule" in window[TT].prototype && "deleteRule" in window[TT].prototype)
      }
      var Td = class {
          constructor(TT) {
            yw(this, "generateIdFn", void 0), yw(this, "iframeRemoteIdToLocalIdMap", new WeakMap), yw(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = TT
          }
          getId(TT, wT, NT, dT) {
            if (0 > wT) return wT;
            const yT = NT || this.getRemoteIdToLocalIdMap(TT),
              rT = dT || this.getLocalIdToRemoteIdMap(TT);
            let xT = yT.get(wT);
            return void 0 === xT && (xT = this.generateIdFn(), yT.set(wT, xT), rT.set(xT, wT)), xT
          }
          getIds(TT, wT) {
            const NT = this.getRemoteIdToLocalIdMap(TT),
              dT = this.getLocalIdToRemoteIdMap(TT);
            return wT.map((wT => this.getId(TT, wT, NT, dT)))
          }
          getRemoteId(TT, wT, NT) {
            var dT;
            return "number" != typeof wT || 0 > wT ? wT : null !== (dT = (NT || this.getLocalIdToRemoteIdMap(TT)).get(wT)) && void 0 !== dT ? dT : -1
          }
          getRemoteIds(TT, wT) {
            const NT = this.getLocalIdToRemoteIdMap(TT);
            return wT.map((wT => this.getRemoteId(TT, wT, NT)))
          }
          reset(TT) {
            if (!TT) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(TT), this.iframeLocalIdToRemoteIdMap.delete(TT)
          }
          getRemoteIdToLocalIdMap(TT) {
            let wT = this.iframeRemoteIdToLocalIdMap.get(TT);
            return wT || (wT = new Map, this.iframeRemoteIdToLocalIdMap.set(TT, wT)), wT
          }
          getLocalIdToRemoteIdMap(TT) {
            let wT = this.iframeLocalIdToRemoteIdMap.get(TT);
            return wT || (wT = new Map, this.iframeLocalIdToRemoteIdMap.set(TT, wT)), wT
          }
        },
        wd = class {
          constructor(TT) {
            yw(this, "iframes", new WeakMap), yw(this, "crossOriginIframeMap", new WeakMap), yw(this, "crossOriginIframeMirror", new Td(Pw)), yw(this, "crossOriginIframeStyleMirror", void 0), yw(this, "crossOriginIframeRootIdMap", new WeakMap), yw(this, "mirror", void 0), yw(this, "mutationCb", void 0), yw(this, "wrappedEmit", void 0), yw(this, "loadListener", void 0), yw(this, "pageHideListener", void 0), yw(this, "stylesheetManager", void 0), yw(this, "recordCrossOriginIframes", void 0), yw(this, "messageHandler", void 0), yw(this, "nestedIframeListeners", new Map), yw(this, "attachedWindows", new WeakMap), yw(this, "attachedDocuments", new WeakMap), yw(this, "attachedIframes", new Map), yw(this, "loadListenerDisposers", new WeakMap), yw(this, "iframeElementsById", new Map), yw(this, "pageHideHandlers", new WeakMap), this.mutationCb = TT.mutationCb, this.wrappedEmit = TT.wrappedEmit, this.stylesheetManager = TT.stylesheetManager, this.recordCrossOriginIframes = TT.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Td(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = TT.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(TT) {
            this.iframes.set(TT, !0), TT.contentWindow && this.crossOriginIframeMap.set(TT.contentWindow, TT)
          }
          registerLoadListenerDisposer(TT, wT) {
            let NT = this.loadListenerDisposers.get(TT);
            NT || (NT = new Set, this.loadListenerDisposers.set(TT, NT)), NT.add(wT);
            const dT = this.mirror.getId(TT); - 1 !== dT && this.iframeElementsById.set(dT, TT)
          }
          getIframeElementById(TT) {
            var wT, NT, dT;
            return null !== (wT = null !== (NT = null === (dT = this.attachedIframes.get(TT)) || void 0 === dT ? void 0 : dT.element) && void 0 !== NT ? NT : this.iframeElementsById.get(TT)) && void 0 !== wT ? wT : null
          }
          forgetIframeId(TT) {
            this.attachedIframes.delete(TT), this.iframeElementsById.delete(TT)
          }
          disposeLoadListeners(TT) {
            const wT = this.loadListenerDisposers.get(TT);
            wT && (wT.forEach((TT => GN(TT))), this.loadListenerDisposers.delete(TT))
          }
          removePageHideListener(TT) {
            const wT = this.pageHideHandlers.get(TT);
            wT && (wT.forEach((TT => {
              let {
                win: wT,
                handler: NT
              } = TT;
              YN(wT, "pagehide", NT)
            })), this.pageHideHandlers.delete(TT))
          }
          addLoadListener(TT) {
            this.loadListener = TT
          }
          addPageHideListener(TT) {
            this.pageHideListener = TT
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(TT, wT) {
            const NT = this.mirror.getId(TT);
            return this.attachedIframes.set(NT, {
              element: TT,
              content: wT
            }), NT
          }
          attachIframe(TT, wT) {
            var NT;
            const dT = this.trackIframeContent(TT, wT);
            if (TT.contentDocument) {
              let wT = this.attachedDocuments.get(TT);
              wT || (wT = new Set, this.attachedDocuments.set(TT, wT)), wT.add(TT.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: dT,
                nextId: null,
                node: wT
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const yT = TT.contentWindow;
            if (this.recordCrossOriginIframes && yT && !this.nestedIframeListeners.has(yT)) {
              const wT = this.handleMessage.bind(this);
              GN((() => {
                yT.addEventListener("message", wT), this.nestedIframeListeners.set(yT, wT);
                let NT = this.attachedWindows.get(TT);
                NT || (NT = new Set, this.attachedWindows.set(TT, NT)), NT.add(yT)
              }))
            }
            GN((() => {
              const wT = TT.contentWindow;
              if (!wT) return;
              let NT = this.pageHideHandlers.get(TT);
              if (NT)
                for (const TT of NT)
                  if (TT.win === wT) return;
              const dT = () => {
                var wT;
                null === (wT = this.pageHideListener) || void 0 === wT || wT.call(this, TT), TT.contentDocument && this.mirror.removeNodeFromMap(TT.contentDocument)
              };
              wT.addEventListener("pagehide", dT), NT || (NT = new Set, this.pageHideHandlers.set(TT, NT)), NT.add({
                win: wT,
                handler: dT
              })
            })), null === (NT = this.loadListener) || void 0 === NT || NT.call(this, TT), TT.contentDocument && TT.contentDocument.adoptedStyleSheets && TT.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(TT.contentDocument.adoptedStyleSheets, this.mirror.getId(TT.contentDocument))
          }
          handleMessage(TT) {
            const wT = TT;
            if ("rrweb" !== wT.data.type || wT.origin !== wT.data.origin) return;
            if (!TT.source) return;
            const NT = this.crossOriginIframeMap.get(TT.source);
            if (!NT) return;
            const dT = this.transformCrossOriginEvent(NT, wT.data.event);
            dT && this.wrappedEmit(dT, wT.data.isCheckout)
          }
          transformCrossOriginEvent(TT, wT) {
            switch (wT.type) {
              case YT.FullSnapshot: {
                this.crossOriginIframeMirror.reset(TT), this.crossOriginIframeStyleMirror.reset(TT), this.replaceIdOnNode(wT.data.node, TT);
                const NT = wT.data.node.id;
                return this.crossOriginIframeRootIdMap.set(TT, NT), this.patchRootIdOnNode(wT.data.node, NT), this.trackIframeContent(TT, wT.data.node), {
                  timestamp: wT.timestamp,
                  type: YT.IncrementalSnapshot,
                  data: {
                    source: GT.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(TT),
                      nextId: null,
                      node: wT.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case YT.Meta:
              case YT.Load:
              case YT.DomContentLoaded:
                return !1;
              case YT.Plugin:
                return wT;
              case YT.Custom:
                return this.replaceIds(wT.data.payload, TT, ["id", "parentId", "previousId", "nextId"]), wT;
              case YT.IncrementalSnapshot:
                switch (wT.data.source) {
                  case GT.Mutation:
                    return wT.data.adds.forEach((wT => {
                      this.replaceIds(wT, TT, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(wT.node, TT);
                      const NT = this.crossOriginIframeRootIdMap.get(TT);
                      NT && this.patchRootIdOnNode(wT.node, NT)
                    })), wT.data.removes.forEach((wT => {
                      this.replaceIds(wT, TT, ["parentId", "id"])
                    })), wT.data.attributes.forEach((wT => {
                      this.replaceIds(wT, TT, ["id"])
                    })), wT.data.texts.forEach((wT => {
                      this.replaceIds(wT, TT, ["id"])
                    })), wT;
                  case GT.Drag:
                  case GT.TouchMove:
                  case GT.MouseMove:
                    return wT.data.positions.forEach((wT => {
                      this.replaceIds(wT, TT, ["id"])
                    })), wT;
                  case GT.ViewportResize:
                    return !1;
                  case GT.MediaInteraction:
                  case GT.MouseInteraction:
                  case GT.Scroll:
                  case GT.CanvasMutation:
                  case GT.Input:
                    return this.replaceIds(wT.data, TT, ["id"]), wT;
                  case GT.StyleSheetRule:
                  case GT.StyleDeclaration:
                    return this.replaceIds(wT.data, TT, ["id"]), this.replaceStyleIds(wT.data, TT, ["styleId"]), wT;
                  case GT.Font:
                    return wT;
                  case GT.Selection:
                    return wT.data.Am.forEach((wT => {
                      this.replaceIds(wT, TT, ["start", "end"])
                    })), wT;
                  case GT.AdoptedStyleSheet:
                    var NT;
                    return this.replaceIds(wT.data, TT, ["id"]), this.replaceStyleIds(wT.data, TT, ["styleIds"]), null === (NT = wT.data.styles) || void 0 === NT || NT.forEach((wT => {
                      this.replaceStyleIds(wT, TT, ["styleId"])
                    })), wT
                }
            }
            return !1
          }
          replace(TT, wT, NT, dT) {
            for (const yT of dT)(Array.isArray(wT[yT]) || "number" == typeof wT[yT]) && (wT[yT] = Array.isArray(wT[yT]) ? TT.getIds(NT, wT[yT]) : TT.getId(NT, wT[yT]));
            return wT
          }
          replaceIds(TT, wT, NT) {
            return this.replace(this.crossOriginIframeMirror, TT, wT, NT)
          }
          replaceStyleIds(TT, wT, NT) {
            return this.replace(this.crossOriginIframeStyleMirror, TT, wT, NT)
          }
          replaceIdOnNode(TT, wT) {
            this.replaceIds(TT, wT, ["id", "rootId"]), "childNodes" in TT && TT.childNodes.forEach((TT => {
              this.replaceIdOnNode(TT, wT)
            }))
          }
          patchRootIdOnNode(TT, wT) {
            TT.type === WT.Document || TT.rootId || (TT.rootId = wT), "childNodes" in TT && TT.childNodes.forEach((TT => {
              this.patchRootIdOnNode(TT, wT)
            }))
          }
          removeIframeById(TT) {
            const wT = this.attachedIframes.get(TT),
              NT = (null == wT ? void 0 : wT.element) || this.iframeElementsById.get(TT) || this.mirror.YH(TT);
            if (this.iframeElementsById.delete(TT), NT) {
              const TT = NT.contentWindow,
                wT = this.attachedWindows.get(NT);
              wT && (wT.forEach((TT => {
                const wT = this.nestedIframeListeners.get(TT);
                wT && (YN(TT, "message", wT), this.nestedIframeListeners.delete(TT)), this.crossOriginIframeMap.delete(TT)
              })), this.attachedWindows.delete(NT)), TT && this.nestedIframeListeners.has(TT) && (YN(TT, "message", this.nestedIframeListeners.get(TT)), this.nestedIframeListeners.delete(TT)), TT && this.crossOriginIframeMap.delete(TT), this.iframes.delete(NT), this.disposeLoadListeners(NT), this.removePageHideListener(NT);
              const dT = this.attachedDocuments.get(NT);
              dT && (dT.forEach((TT => {
                GN((() => this.mirror.removeNodeFromMap(TT)))
              })), GN((() => nN(NT, dT))), this.attachedDocuments.delete(NT))
            }
            wT && this.attachedIframes.delete(TT)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const TT = [];
            this.attachedIframes.forEach(((wT, NT) => {
              this.mirror.has(NT) || TT.push(NT)
            })), TT.forEach((TT => this.removeIframeById(TT)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((TT, wT) => {
              let {
                content: NT
              } = TT;
              this.mirror.has(wT) ? this.mutationCb({
                adds: [{
                  parentId: wT,
                  nextId: null,
                  node: NT
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(wT)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && YN(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((TT, wT) => {
              YN(wT, "message", TT)
            })), this.nestedIframeListeners.clear();
            const TT = new Set;
            this.iframeElementsById.forEach((wT => TT.add(wT))), this.attachedIframes.forEach((wT => {
              let {
                element: NT
              } = wT;
              return TT.add(NT)
            })), TT.forEach((TT => {
              this.disposeLoadListeners(TT), this.removePageHideListener(TT)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        Nd = class {
          constructor(TT) {
            yw(this, "shadowDoms", new WeakSet), yw(this, "mutationCb", void 0), yw(this, "scrollCb", void 0), yw(this, "bypassOptions", void 0), yw(this, "mirror", void 0), yw(this, "restoreHandlers", []), this.mutationCb = TT.mutationCb, this.scrollCb = TT.scrollCb, this.bypassOptions = TT.bypassOptions, this.mirror = TT.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(TT, wT) {
            var NT, yT;
            if (!Yw(TT)) return;
            if (this.shadowDoms.has(TT)) return;
            this.shadowDoms.add(TT);
            const rT = null !== (NT = null === (yT = bT.host(TT)) || void 0 === yT ? void 0 : yT.ownerDocument) && void 0 !== NT ? NT : wT,
              {
                observer: xT,
                buffer: YT
              } = aN(dT(dT({}, this.bypassOptions), {}, {
                doc: rT,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), TT);
            this.restoreHandlers.push({
              doc: rT,
              handler() {
                xT.disconnect(), YT.destroy(), YT.releaseCanvasManager();
                const TT = zN.indexOf(YT); - 1 !== TT && zN.splice(TT, 1)
              }
            }), this.restoreHandlers.push({
              doc: rT,
              handler: pN(dT(dT({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: TT,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              TT.adoptedStyleSheets && TT.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(TT.adoptedStyleSheets, this.mirror.getId(bT.host(TT))), this.restoreHandlers.push({
                doc: rT,
                handler: ZN({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, TT)
              })
            }), 0)
          }
          observeAttachShadow(TT) {
            GN((() => {
              const wT = TT.contentWindow,
                NT = TT.contentDocument;
              wT && NT && this.patchAttachShadow(wT.Element, NT)
            }))
          }
          patchAttachShadow(TT, wT) {
            const NT = this;
            this.restoreHandlers.push({
              doc: wT,
              handler: lT(TT.prototype, "attachShadow", (function(TT) {
                return function(dT) {
                  const yT = TT.call(this, dT),
                    rT = bT.shadowRoot(this);
                  return rT && gN(this) && NT.addShadowRoot(rT, wT), yT
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((TT => {
              let {
                handler: wT
              } = TT;
              try {
                wT()
              } catch (wT) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(TT) {
            const wT = [];
            for (const NT of this.restoreHandlers)
              if (NT.doc === TT) try {
                NT.handler()
              } catch (TT) {} else wT.push(NT);
            this.restoreHandlers = wT
          }
        },
        dd = "skip-frame";

      function yd(TT) {
        if ("object" != typeof TT || null === TT) return !1;
        const {
          x: wT,
          y: NT,
          width: dT,
          height: yT
        } = TT;
        return Number.isFinite(wT) && Number.isFinite(NT) && Number.isFinite(dT) && Number.isFinite(yT) && dT >= 0 && yT >= 0
      }
      for (var rd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", xd = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), Yd = 0; 64 > Yd; Yd++) xd[rd.charCodeAt(Yd)] = Yd;
      var Gd = function(TT) {
          var wT, NT = new Uint8Array(TT),
            dT = NT.length,
            yT = "";
          for (wT = 0; dT > wT; wT += 3) yT += rd[NT[wT] >> 2], yT += rd[(3 & NT[wT]) << 4 | NT[wT + 1] >> 4], yT += rd[(15 & NT[wT + 1]) << 2 | NT[wT + 2] >> 6], yT += rd[63 & NT[wT + 2]];
          return dT % 3 == 2 ? yT = yT.substring(0, yT.length - 1) + "=" : dT % 3 == 1 && (yT = yT.substring(0, yT.length - 2) + "=="), yT
        },
        od = !1,
        Vd = new Map,
        hd = (TT, wT, NT) => {
          if (!TT || !Bd(TT, wT) && "object" != typeof TT) return;
          const dT = function(TT, wT) {
            let NT = Vd.get(TT);
            return NT || (NT = new Map, Vd.set(TT, NT)), NT.has(wT) || NT.set(wT, []), NT.get(wT)
          }(NT, TT.constructor.name);
          let yT = dT.indexOf(TT);
          return -1 === yT && (yT = dT.length, dT.push(TT)), yT
        };

      function md(TT, wT, NT, dT) {
        if (TT instanceof Array) return TT.map((TT => md(TT, wT, NT, dT)));
        if (null === TT) return TT;
        if (TT instanceof Float32Array || TT instanceof Float64Array || TT instanceof Int32Array || TT instanceof Uint32Array || TT instanceof Uint8Array || TT instanceof Uint16Array || TT instanceof Int16Array || TT instanceof Int8Array || TT instanceof Uint8ClampedArray) return {
          rr_type: TT.constructor.name,
          args: [Object.values(TT)]
        };
        if (TT instanceof ArrayBuffer) return {
          rr_type: TT.constructor.name,
          base64: Gd(TT)
        };
        if (TT instanceof DataView) return {
          rr_type: TT.constructor.name,
          args: [md(TT.buffer, wT, NT, dT), TT.byteOffset, TT.byteLength]
        };
        if (TT instanceof HTMLImageElement) {
          const wT = TT.constructor.name,
            {
              src: NT
            } = TT;
          return {
            rr_type: wT,
            src: NT
          }
        }
        if (TT instanceof HTMLCanvasElement) {
          const wT = "HTMLImageElement";
          let NT;
          try {
            NT = TT.toDataURL(dT.type, dT.quality)
          } catch (TT) {
            throw function(TT) {
              "SecurityError" === (null == TT ? void 0 : TT.name) ? od || (od = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", TT)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", TT)
            }(TT), TT
          }
          return {
            rr_type: wT,
            src: NT
          }
        }
        return TT instanceof ImageData ? {
          rr_type: TT.constructor.name,
          args: [md(TT.data, wT, NT, dT), TT.width, TT.height]
        } : Bd(TT, wT) || "object" == typeof TT ? {
          rr_type: TT.constructor.name,
          index: hd(TT, wT, NT)
        } : TT
      }
      var Wd = (TT, wT, NT, dT) => TT.map((TT => md(TT, wT, NT, dT))),
        Bd = (TT, wT) => {
          const NT = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((TT => "function" == typeof wT[TT]));
          return Boolean(NT.find((NT => TT instanceof wT[NT])))
        },
        Fd = ["webgl", "webgl2"];

      function Rd(TT) {
        return "nodeType" in TT
      }

      function Sd(TT, wT, NT, yT) {
        const rT = [];
        try {
          if (yT) {
            const yT = function(TT, wT, NT) {
              const yT = TT.GPUCanvasContext;
              if ((null == yT ? void 0 : yT.prototype) && "function" == typeof yT.prototype.configure) return lT(yT.prototype, "configure", (function(yT) {
                return function(rT) {
                  const xT = function(TT) {
                    const {
                      canvas: wT
                    } = TT;
                    return wT && "object" == typeof wT ? wT : null
                  }(this);
                  if (!xT || Rd(xT) && DN(xT, wT, NT, !0)) return yT.call(this, rT);
                  Rd(xT) && !("__context" in xT) && (xT.__context = "webgpu");
                  const YT = function(TT) {
                    const wT = TT.GPUTextureUsage;
                    return wT ? wT.COPY_SRC | wT.RENDER_ATTACHMENT : null
                  }(TT);
                  return yT.call(this, null !== YT && rT ? dT(dT({}, rT), {}, {
                    usage: "number" == typeof rT.usage ? rT.usage | YT : YT
                  }) : rT)
                }
              }))
            }(TT, wT, NT);
            yT && rT.push(yT)
          }
          const xT = lT(TT.HTMLCanvasElement.prototype, "getContext", (function(TT) {
            return function(dT) {
              const rT = function(TT) {
                return "experimental-webgl" === TT ? "webgl" : TT
              }(dT);
              for (var xT = arguments.length, YT = new Array(xT > 1 ? xT - 1 : 0), GT = 1; GT < xT; GT++) YT[GT - 1] = arguments[GT];
              if (!DN(this, wT, NT, !0) && ("__context" in this || (this.__context = rT), yT && Fd.includes(rT)))
                if (YT[0] && "object" == typeof YT[0]) {
                  const TT = YT[0];
                  TT.preserveDrawingBuffer || (TT.preserveDrawingBuffer = !0)
                } else YT.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return TT.apply(this, [dT, ...YT])
            }
          }));
          rT.push(xT)
        } catch (TT) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          rT.forEach((TT => TT()))
        }
      }

      function Ad(TT, wT, NT, dT, yT, rT, xT) {
        const YT = [],
          GT = Object.getOwnPropertyNames(TT);
        for (const oT of GT)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(oT)) try {
            if ("function" != typeof TT[oT]) continue;
            const GT = lT(TT, oT, (function(TT) {
              return function() {
                for (var YT = arguments.length, GT = new Array(YT), VT = 0; VT < YT; VT++) GT[VT] = arguments[VT];
                const hT = TT.apply(this, GT);
                if (hd(hT, rT, this), this.canvas && "tagName" in this.canvas && !DN(this.canvas, dT, yT, !0)) {
                  let dT;
                  try {
                    dT = Wd(GT, rT, this, xT)
                  } catch (TT) {}
                  dT && NT(this.canvas, {
                    type: wT,
                    property: oT,
                    args: dT
                  })
                }
                return hT
              }
            }));
            YT.push(GT)
          } catch (rT) {
            const xT = WN(TT, oT, {
              set(TT) {
                this.canvas && "tagName" in this.canvas && !DN(this.canvas, dT, yT, !0) && NT(this.canvas, {
                  type: wT,
                  property: oT,
                  args: [TT],
                  setter: !0
                })
              }
            });
            YT.push(xT)
          }
        return YT
      }
      var Dd = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        Md = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Dd], {
          type: "text/javascript;charset=utf-8"
        });

      function ud(TT) {
        let wT;
        try {
          if (wT = Md && (self.URL || self.webkitURL).createObjectURL(Md), !wT) throw "";
          const NT = new Worker(wT, {
            name: null == TT ? void 0 : TT.name
          });
          return NT.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(wT)
          })), NT
        } catch (wT) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Dd), {
            name: null == TT ? void 0 : TT.name
          })
        }
      }
      var fd = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function kd(TT) {
        for (var wT = arguments.length, NT = new Array(wT > 1 ? wT - 1 : 0), dT = 1; dT < wT; dT++) NT[dT - 1] = arguments[dT];
        console.warn(`[replay] canvas capture: ${TT}`, ...NT)
      }
      var Xd, Ud, ld, bd = class {
          onFullSnapshot() {
            var TT;
            null === (TT = this.resetFrameDedup) || void 0 === TT || TT.call(this)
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
          constructor(TT) {
            yw(this, "pendingCanvasMutations", new Map), yw(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), yw(this, "mirror", void 0), yw(this, "mutationCb", void 0), yw(this, "resetObservers", void 0), yw(this, "frozen", !1), yw(this, "locked", !1), yw(this, "rafIdTimestamp", null), yw(this, "rafIdFlush", null), yw(this, "refCount", 0), yw(this, "torndown", !1), yw(this, "resetFrameDedup", null), yw(this, "processMutation", ((TT, wT) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(TT) || this.pendingCanvasMutations.set(TT, []), this.pendingCanvasMutations.get(TT).push(wT)
            }));
            const {
              sampling: wT = "all",
              win: NT,
              blockClass: dT,
              blockSelector: yT,
              recordCanvas: rT,
              dataURLOptions: xT,
              resolutionScale: YT,
              canvasMasking: GT
            } = TT;
            this.mutationCb = TT.mutationCb, this.mirror = TT.mirror, rT && "all" === wT && this.initCanvasMutationObserver(NT, dT, yT, xT), rT && "number" == typeof wT && this.initCanvasFPSObserver(wT, NT, dT, yT, {
              dataURLOptions: xT,
              resolutionScale: YT,
              canvasMasking: GT
            })
          }
          initCanvasFPSObserver(TT, wT, NT, dT, yT) {
            var xT = this;
            if (!("OffscreenCanvas" in wT)) return void kd("disabled because this browser does not support OffscreenCanvas");
            const YT = "number" == typeof yT.resolutionScale && Number.isFinite(yT.resolutionScale) ? Math.min(1, Math.max(.1, yT.resolutionScale)) : 1,
              GT = Sd(wT, NT, dT, !0),
              oT = new Map;
            let VT;
            try {
              VT = new ud
            } catch (TT) {
              return kd(`disabled because the encode worker did not start. ${fd}`, TT), void GT()
            }
            let mT = !1;
            VT.onerror = TT => {
              var wT;
              mT = !0, kd(`stopped because the encode worker failed. ${fd}`, TT), cancelAnimationFrame(RT), null === (wT = VT.terminate) || void 0 === wT || wT.call(VT), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              VT.postMessage({
                resetFrameDedup: !0
              })
            }, VT.onmessage = TT => {
              const {
                id: wT
              } = TT.data;
              if (oT.set(wT, !1), !("base64" in TT.data)) return;
              const {
                base64: NT,
                type: dT,
                displayWidth: yT,
                displayHeight: rT
              } = TT.data;
              this.mutationCb({
                id: wT,
                type: hT["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, yT, rT]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: NT
                      }],
                      type: dT
                    }]
                  }, 0, 0, yT, rT]
                }],
                displayWidth: yT,
                displayHeight: rT
              })
            };
            let WT = !1,
              BT = !1;
            const FT = 1e3 / TT;
            let RT, ST = 0;
            const AT = TT => {
              var GT;
              mT || (ST && FT > TT - ST || (ST = TT, (() => {
                const TT = [],
                  yT = wT => {
                    try {
                      wT.querySelectorAll("canvas").forEach((wT => {
                        DN(wT, NT, dT, !0) || TT.push(wT)
                      })), wT.querySelectorAll("*").forEach((TT => {
                        TT.shadowRoot && yT(TT.shadowRoot)
                      }))
                    } catch (TT) {}
                  };
                return yT(wT.document), TT
              })().forEach((GT = rT((function*(TT) {
                const wT = xT.mirror.getId(TT);
                if (-1 !== wT && !oT.get(wT) && 0 !== TT.width && 0 !== TT.height) {
                  oT.set(wT, !0);
                  try {
                    if (["webgl", "webgl2"].includes(TT.__context)) {
                      var NT, dT;
                      const yT = TT.getContext(TT.__context);
                      if (null == yT || null === (NT = yT.isContextLost) || void 0 === NT ? void 0 : NT.call(yT)) return void oT.set(wT, !1);
                      !1 === (null == yT || null === (dT = yT.getContextAttributes()) || void 0 === dT ? void 0 : dT.preserveDrawingBuffer) && yT.clear(yT.COLOR_BUFFER_BIT)
                    }
                    const rT = TT.clientWidth || TT.width,
                      xT = TT.clientHeight || TT.height,
                      GT = Math.max(1, Math.round(rT * YT)),
                      hT = Math.max(1, Math.round(xT * YT)),
                      mT = function(TT, wT, NT, dT, yT, rT) {
                        if (!TT || "function" != typeof TT.regionsFn) return;
                        let xT;
                        try {
                          xT = TT.regionsFn(wT)
                        } catch (TT) {
                          return dd
                        }
                        if (void 0 === xT) return;
                        if (!Array.isArray(xT) || !xT.every(yd)) return dd;
                        const YT = NT / yT,
                          GT = dT / rT;
                        return xT.filter((TT => TT.width > 0 && TT.height > 0)).map((TT => {
                          const wT = Math.floor(TT.x * YT),
                            NT = Math.floor(TT.y * GT);
                          return {
                            x: wT,
                            y: NT,
                            width: Math.ceil((TT.x + TT.width) * YT) - wT,
                            height: Math.ceil((TT.y + TT.height) * GT) - NT
                          }
                        }))
                      }(yT.canvasMasking, TT, GT, hT, rT, xT);
                    if ("skip-frame" === mT) return WT || (WT = !0, kd("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void oT.set(wT, !1);
                    const BT = yield createImageBitmap(TT, 1 > YT ? {
                      resizeWidth: GT,
                      resizeHeight: hT,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: GT,
                      resizeHeight: hT
                    });
                    VT.postMessage({
                      id: wT,
                      bitmap: BT,
                      width: GT,
                      height: hT,
                      displayWidth: rT,
                      displayHeight: xT,
                      dataURLOptions: yT.dataURLOptions,
                      maskRegions: mT
                    }, [BT])
                  } catch (TT) {
                    BT || (BT = !0, kd("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", TT)), oT.set(wT, !1)
                  }
                }
              })), function(TT) {
                return GT.apply(this, arguments)
              }))), RT = requestAnimationFrame(AT))
            };
            RT = requestAnimationFrame(AT), this.resetObservers = () => {
              var TT;
              GT(), cancelAnimationFrame(RT), null === (TT = VT.terminate) || void 0 === TT || TT.call(VT), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(TT, wT, NT, dT) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const yT = Sd(TT, wT, NT, !1),
              rT = function(TT, wT, NT, dT, yT) {
                const rT = [],
                  xT = Object.getOwnPropertyNames(wT.CanvasRenderingContext2D.prototype);
                for (const YT of xT) try {
                  if ("function" != typeof wT.CanvasRenderingContext2D.prototype[YT]) continue;
                  const xT = lT(wT.CanvasRenderingContext2D.prototype, YT, (function(rT) {
                    return function() {
                      for (var xT = arguments.length, GT = new Array(xT), oT = 0; oT < xT; oT++) GT[oT] = arguments[oT];
                      return DN(this.canvas, NT, dT, !0) || setTimeout((() => {
                        let NT;
                        try {
                          NT = Wd(GT, wT, this, yT)
                        } catch (TT) {
                          return
                        }
                        TT(this.canvas, {
                          type: hT["2D"],
                          property: YT,
                          args: NT
                        })
                      }), 0), rT.apply(this, GT)
                    }
                  }));
                  rT.push(xT)
                } catch (yT) {
                  const xT = WN(wT.CanvasRenderingContext2D.prototype, YT, {
                    set(wT) {
                      DN(this.canvas, NT, dT, !0) || TT(this.canvas, {
                        type: hT["2D"],
                        property: YT,
                        args: [wT],
                        setter: !0
                      })
                    }
                  });
                  rT.push(xT)
                }
                return () => {
                  rT.forEach((TT => TT()))
                }
              }(this.processMutation.bind(this), TT, wT, NT, dT),
              xT = function(TT, wT, NT, dT, yT) {
                const rT = [];
                return void 0 !== wT.WebGLRenderingContext && rT.push(...Ad(wT.WebGLRenderingContext.prototype, hT.WebGL, TT, NT, dT, wT, yT)), void 0 !== wT.WebGL2RenderingContext && rT.push(...Ad(wT.WebGL2RenderingContext.prototype, hT.WebGL2, TT, NT, dT, wT, yT)), () => {
                  rT.forEach((TT => TT()))
                }
              }(this.processMutation.bind(this), TT, wT, NT, dT);
            this.resetObservers = () => {
              yT(), rT(), xT()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const TT = wT => {
              this.rafStamps.latestId = wT, this.rafIdTimestamp = requestAnimationFrame(TT)
            };
            this.rafIdTimestamp = requestAnimationFrame(TT)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((TT, wT) => {
              const NT = this.mirror.getId(wT);
              this.flushPendingCanvasMutationFor(wT, NT)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(TT, wT) {
            if (this.frozen || this.locked) return;
            const NT = this.pendingCanvasMutations.get(TT);
            if (!NT || -1 === wT) return;
            const dT = NT.map((TT => function(TT, wT) {
                if (null == TT) return {};
                var NT, dT, yT = function(TT, wT) {
                  if (null == TT) return {};
                  var NT = {};
                  for (var dT in TT)
                    if ({}.hasOwnProperty.call(TT, dT)) {
                      if (wT.includes(dT)) continue;
                      NT[dT] = TT[dT]
                    } return NT
                }(TT, wT);
                if (Object.getOwnPropertySymbols) {
                  var rT = Object.getOwnPropertySymbols(TT);
                  for (dT = 0; rT.length > dT; dT++) wT.includes(NT = rT[dT]) || {}.propertyIsEnumerable.call(TT, NT) && (yT[NT] = TT[NT])
                }
                return yT
              }(TT, xT))),
              {
                type: yT
              } = NT[0];
            this.mutationCb({
              id: wT,
              type: yT,
              commands: dT
            }), this.pendingCanvasMutations.delete(TT)
          }
        },
        gd = class {
          constructor(TT) {
            var wT;
            yw(this, "trackedLinkElements", new WeakSet), yw(this, "pendingDeferredSheets", new Set), yw(this, "mutationCb", void 0), yw(this, "adoptedStyleSheetCb", void 0), yw(this, "maskAllElementAttributes", void 0), yw(this, "maskAttributeFn", void 0), yw(this, "styleMirror", new lN), this.mutationCb = TT.mutationCb, this.adoptedStyleSheetCb = TT.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (wT = TT.maskAllElementAttributes) && void 0 !== wT && wT, this.maskAttributeFn = TT.maskAttributeFn
          }
          attachLinkElement(TT, wT) {
            "_cssText" in wT.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: wT.id,
                attributes: wT.attributes
              }]
            }), this.trackLinkElement(TT)
          }
          beginDeferredLinkInlining(TT, wT) {
            if (-1 === wT || !TT.isConnected) return null;
            let NT = null,
              dT = null;
            try {
              dT = TT.sheet, dT && (NT = function(TT) {
                const wT = [];
                let NT = !1,
                  dT = null;
                const yT = new Map;

                function rT(TT) {
                  const yT = wT.pop();
                  if ("group" === yT.kind) {
                    if (null === TT) {
                      for (; wT.length > 0 && "group" === wT[wT.length - 1].kind;) wT.pop();
                      return void rT(null)
                    }
                    const NT = wT[wT.length - 1];
                    return NT.parts.push(TT), void(NT.index += 1)
                  }
                  if (!yT.importRule) return NT = !0, void(dT = TT);
                  xT(wT[wT.length - 1], yT.importRule, TT)
                }

                function xT(TT, wT, NT) {
                  try {
                    let yT;
                    try {
                      yT = NT || ow(wT)
                    } catch (TT) {
                      yT = wT.cssText
                    }
                    try {
                      var dT;
                      yT && (null === (dT = wT.styleSheet) || void 0 === dT ? void 0 : dT.href) && (yT = ew(yT, wT.styleSheet.href))
                    } catch (TT) {}
                    yT && TT.parts.push(yT), TT.index += 1
                  } catch (TT) {
                    rT(null)
                  }
                }

                function YT(TT) {
                  const NT = TT.rules[TT.index];
                  if ("sheet" === TT.kind && Bw(NT)) {
                    const dT = yT.get(NT);
                    return null === dT ? (TT.parts.push(NT.cssText), void(TT.index += 1)) : dT ? void wT.push({
                      kind: "sheet",
                      sheet: dT.sheet,
                      rules: dT.rules,
                      sheetHref: dT.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: NT
                    }) : void xT(TT, NT, null)
                  }
                  if (function(TT, NT) {
                      try {
                        const dT = function(TT) {
                          const wT = TT;
                          if (!wT.cssRules || 0 === wT.cssRules.length) return null;
                          if (wT.media && "string" == typeof wT.media.mediaText) return `@media ${wT.media.mediaText} {`;
                          if (Fw(TT)) {
                            if ("number" == typeof wT.type && 1 !== wT.type) return null;
                            const NT = wT.style ? wT.style.cssText : "";
                            return `${TT.selectorText} {${NT?" "+NT:""}`
                          }
                          if ("containerName" in wT) return "string" != typeof wT.containerQuery || wT.containerName && !Rw.test(wT.containerName) ? null : `@container ${wT.containerName?`${wT.containerName} `:""}${wT.containerQuery} {`;
                          if ("string" == typeof wT.conditionText) {
                            let dT = "";
                            try {
                              var NT;
                              dT = (null === (NT = TT.constructor) || void 0 === NT ? void 0 : NT.name) || ""
                            } catch (TT) {
                              return null
                            }
                            return "" === dT || "Object" === dT || "CSSSupportsRule" === dT ? `@supports ${wT.conditionText} {` : null
                          }
                          return "string" == typeof wT.name ? "keyText" in wT.cssRules[0] ? Rw.test(wT.name) ? `@keyframes ${wT.name} {` : null : "" === wT.name ? "@layer {" : Sw.test(wT.name) ? `@layer ${wT.name} {` : null : null
                        }(TT);
                        if (null === dT) return !1;
                        const yT = NT.sheetHref;
                        return wT.push({
                          kind: "group",
                          rules: Array.from(TT.cssRules),
                          sheetHref: yT,
                          index: 0,
                          parts: [],
                          prelude: yT ? ew(dT, yT) : dT,
                          fixColons: "sheet" === NT.kind && Fw(TT) && TT.selectorText.includes(":")
                        }), !0
                      } catch (TT) {
                        return !1
                      }
                    }(NT, TT)) return;
                  let dT = NT.cssText;
                  "sheet" === TT.kind && Fw(NT) && NT.selectorText.includes(":") && (dT = Ww(dT)), TT.parts.push(TT.sheetHref ? ew(dT, TT.sheetHref) : dT), TT.index += 1
                }
                return function(TT) {
                  try {
                    const NT = TT.rules || TT.cssRules;
                    if (!NT) return !1;
                    IT(NT);
                    let dT = TT.href;
                    !dT && TT.ownerNode && (dT = TT.ownerNode.baseURI);
                    const rT = Array.from(NT);
                    return wT.push({
                        kind: "sheet",
                        sheet: TT,
                        rules: rT,
                        sheetHref: dT,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(TT, wT) {
                        const NT = [{
                          sheet: wT,
                          rules: TT,
                          index: 0
                        }];
                        for (; NT.length > 0;) {
                          const wT = NT[NT.length - 1];
                          if (wT.index >= wT.rules.length) {
                            NT.pop();
                            continue
                          }
                          const dT = wT.rules[wT.index];
                          if (wT.index += 1, !Bw(dT) || yT.has(dT)) continue;
                          let rT = null;
                          try {
                            rT = dT.styleSheet
                          } catch (TT) {
                            yT.set(dT, null);
                            continue
                          }
                          if (rT && !NT.some((TT => TT.sheet === rT))) try {
                            const TT = rT.rules || rT.cssRules;
                            if (!TT) continue;
                            IT(TT);
                            let wT = rT.href;
                            !wT && rT.ownerNode && (wT = rT.ownerNode.baseURI);
                            const xT = Array.from(TT);
                            yT.set(dT, {
                              sheet: rT,
                              rules: xT,
                              sheetHref: wT
                            }), NT.push({
                              sheet: rT,
                              rules: xT,
                              index: 0
                            })
                          } catch (TT) {}
                        }
                      }(rT, TT), !0
                  } catch (TT) {
                    return !1
                  }
                }(TT) || (NT = !0), {
                  advance(TT) {
                    if (NT) return !0;
                    const yT = gT();
                    let xT = TT > 0 ? TT : 1;
                    try {
                      for (; !NT && xT > 0;) {
                        const NT = wT[wT.length - 1];
                        if (NT.index >= NT.rules.length) {
                          let wT = null;
                          try {
                            if ("group" === NT.kind) {
                              const TT = NT.prelude + NT.parts.join("") + "}";
                              wT = NT.fixColons ? Ww(TT) : TT
                            } else wT = Gw(NT.parts.join(""))
                          } catch (TT) {}
                          rT(wT)
                        } else {
                          xT -= 1;
                          try {
                            YT(NT)
                          } catch (TT) {
                            rT(null)
                          }
                        }
                      }
                    } catch (TT) {
                      NT = !0, dT = null
                    } finally {
                      QT(gT() - yT)
                    }
                    return NT
                  },
                  text: () => NT ? dT : null,
                  remainingRules() {
                    if (NT) return 0;
                    let TT = 0;
                    for (const NT of wT) TT += NT.rules.length - NT.index;
                    return TT
                  }
                }
              }(dT))
            } catch (TT) {}
            if (!NT || !dT) return ww(), null;
            const yT = NT;
            let rT = !1;
            const xT = {
              sheet: dT,
              invalidate() {
                rT = !0
              }
            };
            this.pendingDeferredSheets.add(xT);
            let YT = !1;
            return {
              advance: NT => {
                if (YT) return !0;
                const GT = gT(),
                  oT = iT();
                let VT = !0;
                try {
                  if (rT) return YT = !0, ww(), !0;
                  if (!yT.advance(NT)) return VT = !1, !1;
                  YT = !0;
                  const xT = yT.text();
                  if (!TT.isConnected) return !0;
                  let GT = null;
                  try {
                    GT = TT.sheet
                  } catch (TT) {}
                  return GT !== dT ? (ww(), !0) : xT ? (this.emitCssTextMutation(TT, wT, xT), !0) : (ww(), !0)
                } finally {
                  VT && this.pendingDeferredSheets.delete(xT), cT(hT = gT() - GT, null != (mT = oT) ? mT : eT) || (JT.totalMs += hT, hT > JT.slowestSliceMs && (JT.slowestSliceMs = hT))
                }
                var hT, mT
              },
              remainingRules: () => yT.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(xT)
              }
            }
          }
          onCssomSheetMutation(TT) {
            if (TT && 0 !== this.pendingDeferredSheets.size)
              for (const wT of this.pendingDeferredSheets) wT.sheet === TT && (this.pendingDeferredSheets.delete(wT), wT.invalidate())
          }
          inlineDeferredLinkElement(TT, wT) {
            var NT;
            null === (NT = this.beginDeferredLinkInlining(TT, wT)) || void 0 === NT || NT.advance(1 / 0)
          }
          emitCssTextMutation(TT, wT, NT) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: wT,
                attributes: {
                  _cssText: fw({
                    element: TT,
                    name: "_cssText",
                    value: NT,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(TT) {
            this.trackedLinkElements.has(TT) || (this.trackedLinkElements.add(TT), this.trackStylesheetInLinkElement(TT))
          }
          adoptStyleSheets(TT, wT) {
            if (0 === TT.length) return;
            const NT = {
                id: wT,
                styleIds: []
              },
              dT = [];
            for (const yT of TT) {
              let TT;
              if (this.styleMirror.has(yT)) TT = this.styleMirror.getId(yT);
              else {
                const wT = this.styleMirror.add(yT);
                TT = wT;
                const NT = gT();
                try {
                  tT((() => {
                    try {
                      const TT = yT.rules || yT.cssRules;
                      TT && IT(TT)
                    } catch (TT) {}
                    dT.push({
                      styleId: wT,
                      rules: Array.from(yT.rules || CSSRule, ((TT, wT) => ({
                        rule: mw(TT, yT.href),
                        index: wT
                      })))
                    })
                  }))
                } finally {
                  QT(gT() - NT)
                }
              }
              NT.styleIds.push(TT)
            }
            dT.length > 0 && (NT.styles = dT), this.adoptedStyleSheetCb(NT)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), Qw.forEach((TT => TT.abort())), Qw.clear()
          }
          trackStylesheetInLinkElement(TT) {}
        },
        ed = class {
          constructor() {
            yw(this, "nodeMap", new WeakMap), yw(this, "active", !1)
          }
          inOtherBuffer(TT, wT) {
            const NT = this.nodeMap.get(TT);
            return NT && Array.from(NT).some((TT => TT !== wT))
          }
          add(TT, wT) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(TT, (this.nodeMap.get(TT) || new Set).add(wT))
          }
          destroy() {}
        },
        Ld = !1;
      try {
        if (2 !== Array.from([1], (TT => 2 * TT))[0]) {
          var Ed;
          const TT = document.createElement("iframe");
          document.body.appendChild(TT), Array.from = (null === (Ed = TT.contentWindow) || void 0 === Ed ? void 0 : Ed.Array.from) || Array.from, document.body.removeChild(TT)
        }
      } catch (TT) {
        console.debug("Unable to override Array.from", TT)
      }
      var cd = new Aw,
        Kd = new Set([GT.Mutation, GT.MediaInteraction, GT.StyleSheetRule, GT.CanvasMutation, GT.Font, GT.Log, GT.StyleDeclaration, GT.AdoptedStyleSheet]);

      function jd(TT) {
        const wT = window;
        if ("function" == typeof wT.requestIdleCallback) {
          const NT = wT.requestIdleCallback(TT, {
            timeout: 2e3
          });
          return {
            cancel() {
              var TT;
              return null === (TT = wT.cancelIdleCallback) || void 0 === TT ? void 0 : TT.call(wT, NT)
            }
          }
        }
        const NT = setTimeout(TT, 250);
        return {
          cancel: () => clearTimeout(NT)
        }
      }

      function Pd() {
        let TT, wT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          NT = !1,
          yT = !1;
        const {
          emit: rT,
          checkoutEveryNms: xT,
          checkoutEveryNth: oT,
          blockClass: VT = "rr-block",
          blockSelector: hT = null,
          ignoreClass: mT = "rr-ignore",
          ignoreSelector: WT = null,
          maskTextClass: BT = "rr-mask",
          maskTextSelector: FT = null,
          inlineStylesheet: RT = !0,
          inlineStylesheetBudgetRules: ST,
          maskAllInputs: AT,
          maskInputOptions: DT,
          slimDOMOptions: MT,
          maskInputFn: uT,
          maskTextFn: fT,
          maskAllElementAttributes: kT = !1,
          maskAttributeFn: XT,
          hooks: UT,
          packFn: lT,
          sampling: gT = {},
          dataURLOptions: eT = {},
          canvasResolutionScale: LT,
          canvasMasking: iT,
          mousemoveWait: cT,
          recordDOM: KT = !0,
          recordCanvas: jT = !1,
          recordCrossOriginIframes: PT = !1,
          recordAfter: qT = ("DOMContentLoaded" === wT.recordAfter ? wT.recordAfter : "load"),
          userTriggeredOnInput: zT = !1,
          collectFonts: sT = !1,
          inlineImages: aT = !1,
          plugins: pT,
          keepIframeSrcFn: nT = () => !1,
          ignoreCSSAttributes: vT = new Set([]),
          attributeFilter: JT,
          errorHandler: ZT
        } = wT;
        ! function(TT) {
          LN = TT
        }(ZT);
        const IT = dT({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, eT),
          tT = !PT || window.parent === window;
        let QT = !1;
        if (!tT) try {
          window.parent.document && (QT = !1)
        } catch (wT) {
          QT = !0
        }
        if (tT && !rT) throw new Error("emit function is required");
        if (!tT && !QT) return () => {};
        void 0 !== cT && void 0 === gT.mousemove && (gT.mousemove = cT), cd.reset();
        const HT = !0 === AT ? {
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
          } : void 0 !== DT ? DT : {
            password: !0
          },
          ww = yN(void 0 !== MT && MT);
        let dw;
        ! function() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in TT && !TT.NodeList.prototype.forEach && (TT.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in TT && !TT.DOMTokenList.prototype.forEach && (TT.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let yw = 0;
        const rw = new Map;
        let xw, Yw;
        const Gw = TT => {
          for (const wT of pT || []) wT.eventProcessor && (TT = wT.eventProcessor(TT));
          return lT && !QT && (TT = lT(TT)), TT
        };
        Xd = (TT, wT) => {
          var NT;
          const dT = TT;
          if (dT.timestamp = BN(), !(null === (NT = zN[0]) || void 0 === NT ? void 0 : NT.isFrozen()) || dT.type === YT.FullSnapshot || dT.type === YT.IncrementalSnapshot && Kd.has(dT.data.source) || zN.forEach((TT => TT.unfreeze())), tT) null == rT || rT(Gw(dT), wT);
          else if (QT) {
            const TT = {
              type: "rrweb",
              event: Gw(dT),
              origin: window.location.origin,
              isCheckout: wT
            };
            window.parent.postMessage(TT, "*")
          }
          if (dT.type === YT.FullSnapshot) dw = dT, yw = 0;
          else if (dT.type === YT.IncrementalSnapshot) {
            if (dT.data.source === GT.Mutation && dT.data.isAttachIframe) return;
            yw++, (oT && yw >= oT || xT && dT.timestamp - dw.timestamp > xT) && Ud(!0)
          }
        };
        const ow = TT => {
            if (TT.removes && TT.removes.length > 0) {
              const wT = TT.adds.length > 0 ? new Set(TT.adds.map((TT => TT.node.id))) : null,
                NT = new Set;
              if (TT.adds.length > 0)
                for (const dT of TT.adds) {
                  const TT = cd.YH(dT.node.id);
                  TT && "IFRAME" === TT.nodeName && NT.add(TT)
                }
              TT.removes.forEach((TT => {
                let {
                  id: dT
                } = TT;
                if (wT && wT.has(dT)) return;
                const yT = Ww.getIframeElementById(dT);
                yT && NT.has(yT) ? Ww.forgetIframeId(dT) : (null == xw || xw(dT), Ww.removeIframeById(dT))
              })), null == Yw || Yw(), Ww.cleanupDetachedIframes()
            }
            Xd({
              type: YT.IncrementalSnapshot,
              data: dT({
                source: GT.Mutation
              }, TT)
            })
          },
          Vw = TT => Xd({
            type: YT.IncrementalSnapshot,
            data: dT({
              source: GT.Scroll
            }, TT)
          }),
          hw = TT => Xd({
            type: YT.IncrementalSnapshot,
            data: dT({
              source: GT.CanvasMutation
            }, TT)
          }),
          mw = new gd({
            mutationCb: ow,
            adoptedStyleSheetCb: TT => Xd({
              type: YT.IncrementalSnapshot,
              data: dT({
                source: GT.AdoptedStyleSheet
              }, TT)
            }),
            maskAllElementAttributes: kT,
            maskAttributeFn: XT
          }),
          Ww = new wd({
            mirror: cd,
            mutationCb: ow,
            stylesheetManager: mw,
            recordCrossOriginIframes: PT,
            wrappedEmit: Xd
          });
        for (const dT of pT || []) dT.getMirror && dT.getMirror({
          nodeMirror: cd,
          crossOriginIframeMirror: Ww.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: Ww.crossOriginIframeStyleMirror
        });
        const Bw = new ed,
          Fw = null == iT ? void 0 : iT.configured;
        ld = new bd({
          recordCanvas: jT,
          mutationCb: hw,
          win: window,
          blockClass: VT,
          blockSelector: hT,
          mirror: cd,
          sampling: gT.canvas,
          dataURLOptions: IT,
          resolutionScale: LT,
          canvasMasking: iT
        });
        const Rw = new Nd({
          mutationCb: ow,
          scrollCb: Vw,
          bypassOptions: {
            blockClass: VT,
            blockSelector: hT,
            maskTextClass: BT,
            maskTextSelector: FT,
            inlineStylesheet: RT,
            maskInputOptions: HT,
            dataURLOptions: IT,
            maskTextFn: fT,
            maskInputFn: uT,
            maskAllElementAttributes: kT,
            maskAttributeFn: XT,
            recordCanvas: jT,
            canvasMaskingConfigured: Fw,
            inlineImages: aT,
            sampling: gT,
            slimDOMOptions: ww,
            iframeManager: Ww,
            stylesheetManager: mw,
            canvasManager: ld,
            keepIframeSrcFn: nT,
            processedNodeManager: Bw,
            attributeFilter: JT
          },
          mirror: cd
        });
        Ud = function() {
          let wT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (KT) {
            OT(ST);
            try {
              if (Xd({
                  type: YT.Meta,
                  data: {
                    href: window.location.href,
                    width: SN(),
                    height: RN()
                  }
                }, wT), NT) return;
              null == TT || TT.cancel(), TT = void 0, mw.reset(), Rw.init(), zN.forEach((TT => TT.lock()));
              let dT = null,
                yT = [];
              try {
                dT = function(TT, wT) {
                  const {
                    mirror: NT = new Aw,
                    blockClass: dT = "rr-block",
                    blockSelector: yT = null,
                    maskTextClass: rT = "rr-mask",
                    maskTextSelector: xT = null,
                    inlineStylesheet: YT = !0,
                    inlineImages: GT = !1,
                    recordCanvas: oT = !1,
                    canvasMaskingConfigured: VT,
                    maskAllInputs: hT = !1,
                    maskTextFn: mT,
                    maskInputFn: WT,
                    maskAllElementAttributes: BT = !1,
                    maskAttributeFn: FT,
                    slimDOM: RT = !1,
                    dataURLOptions: ST,
                    preserveWhiteSpace: AT,
                    onSerialize: DT,
                    onIframeLoad: MT,
                    iframeLoadTimeout: uT,
                    onIframeListenerRegistered: fT,
                    onStylesheetLoad: kT,
                    stylesheetLoadTimeout: XT,
                    keepIframeSrcFn: UT = () => !1,
                    maxDepth: lT,
                    inlineStylesheetBudgetRules: bT
                  } = wT || {}, gT = !0 === hT ? {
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
                  } : !1 === hT ? {
                    password: !0
                  } : hT, eT = yN(RT);
                  OT(bT);
                  try {
                    return dN(TT, {
                      doc: TT,
                      mirror: NT,
                      blockClass: dT,
                      blockSelector: yT,
                      maskTextClass: rT,
                      maskTextSelector: xT,
                      skipChild: !1,
                      inlineStylesheet: YT,
                      maskInputOptions: gT,
                      maskTextFn: mT,
                      maskInputFn: WT,
                      maskAllElementAttributes: BT,
                      maskAttributeFn: FT,
                      slimDOMOptions: eT,
                      dataURLOptions: ST,
                      inlineImages: GT,
                      recordCanvas: oT,
                      canvasMaskingConfigured: VT,
                      preserveWhiteSpace: AT,
                      onSerialize: DT,
                      onIframeLoad: MT,
                      iframeLoadTimeout: uT,
                      onIframeListenerRegistered: fT,
                      onStylesheetLoad: kT,
                      stylesheetLoadTimeout: XT,
                      keepIframeSrcFn: UT,
                      newlyAddedElement: !1,
                      maxDepth: lT
                    })
                  } finally {
                    CT()
                  }
                }(document, {
                  mirror: cd,
                  blockClass: VT,
                  blockSelector: hT,
                  maskTextClass: BT,
                  maskTextSelector: FT,
                  inlineStylesheet: RT,
                  maskAllInputs: HT,
                  inlineStylesheetBudgetRules: ST,
                  maskTextFn: fT,
                  maskInputFn: uT,
                  maskAllElementAttributes: kT,
                  maskAttributeFn: XT,
                  slimDOM: ww,
                  dataURLOptions: IT,
                  recordCanvas: jT,
                  canvasMaskingConfigured: Fw,
                  inlineImages: aT,
                  onSerialize(TT) {
                    kN(TT, cd) && Ww.addIframe(TT), XN(TT, cd) && mw.trackLinkElement(TT), UN(TT) && Rw.addShadowRoot(bT.shadowRoot(TT), document)
                  },
                  onIframeLoad(TT, wT) {
                    Ww.attachIframe(TT, wT), Rw.observeAttachShadow(TT)
                  },
                  onIframeListenerRegistered(TT, wT) {
                    Ww.registerLoadListenerDisposer(TT, wT)
                  },
                  onStylesheetLoad(TT, wT) {
                    mw.attachLinkElement(TT, wT)
                  },
                  keepIframeSrcFn: nT
                })
              } finally {
                yT = Tw()
              }
              if (NT) return;
              if (!dT) return console.warn("Failed to snapshot the document");
              if (Xd({
                  type: YT.FullSnapshot,
                  data: {
                    node: dT,
                    initialOffset: FN(window)
                  }
                }, wT), NT) return;
              if (zN.forEach((TT => TT.unlock())), ld.onFullSnapshot(), yT.length) {
                const wT = function(TT, wT, NT) {
                  let dT = !1,
                    yT = null,
                    rT = 0,
                    xT = null;
                  const YT = () => null !== xT || TT.length > rT,
                    GT = () => {
                      const NT = TT[rT];
                      TT[rT] = null, rT += 1, NT && GN((() => {
                        xT = wT.beginDeferredLinkInlining(NT, cd.getId(NT))
                      }))
                    },
                    oT = () => {
                      if (!xT) return;
                      const TT = xT;
                      let wT = !0;
                      GN((() => {
                        wT = TT.advance(200)
                      })), wT && (xT = null)
                    },
                    VT = TT => {
                      if (yT = null, dT) return;
                      let wT = 0;
                      do {
                        try {
                          xT || GT(), oT()
                        } catch (TT) {
                          null == xT || xT.discard(), xT = null, Nw(1)
                        }
                        wT += 1
                      } while (!dT && YT() && (TT ? !TT.didTimeout && TT.timeRemaining() > 5 : 10 > wT));
                      dT || (YT() ? yT = jd(VT) : NT())
                    };
                  return yT = jd(VT), {
                    cancel() {
                      dT = !0, null == xT || xT.discard(), xT = null, null == yT || yT.cancel(), yT = null
                    },
                    flush() {
                      if (dT) return;
                      dT = !0, null == yT || yT.cancel(), yT = null;
                      let wT = 0,
                        VT = 0;
                      for (; YT() && 50 > wT;) {
                        xT || GT();
                        const NT = xT;
                        if (NT)
                          if (Math.floor(NT.remainingRules() / 200) + 1 > 50 - wT) NT.discard(), xT = null, VT += 1;
                          else {
                            try {
                              oT()
                            } catch (TT) {
                              null == xT || xT.discard(), xT = null, VT += 1
                            }
                            wT += 1
                          }
                      }
                      if (YT() || VT > 0) {
                        let wT = VT + (null !== xT ? 1 : 0);
                        for (let NT = rT; TT.length > NT; NT++) null !== TT[NT] && (wT += 1);
                        Nw(wT), null == xT || xT.discard(), xT = null
                      }
                      NT()
                    }
                  }
                }(yT, mw, (() => {
                  TT === wT && (TT = void 0)
                }));
                TT = wT
              }
              PT && Ww.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && mw.adoptStyleSheets(document.adoptedStyleSheets, cd.getId(document))
            } finally {
              CT()
            }
          }
        };
        try {
          const wT = [];
          wT.push(xN("pagehide", (() => {
            try {
              null == TT || TT.flush()
            } catch (wT) {}
            TT = void 0
          }), window));
          for (const TT of ["visibilitychange", "freeze", "resume"]) wT.push(xN(TT, ET, document));
          xw = TT => {
            const NT = rw.get(TT);
            NT && (NT.forEach((TT => {
              GN(TT);
              const NT = wT.indexOf(TT); - 1 !== NT && wT.splice(NT, 1)
            })), rw.delete(TT))
          }, Yw = () => {
            for (const [wT] of rw) {
              const NT = cd.YH(wT);
              if (NT) try {
                NT.contentDocument && NT.contentDocument.defaultView || null == xw || xw(wT)
              } catch (TT) {
                null == xw || xw(wT)
              } else null == xw || xw(wT)
            }
          };
          const rT = TT => {
            var wT;
            return qN(tN)({
              mutationCb: ow,
              mousemoveCb: (TT, wT) => Xd({
                type: YT.IncrementalSnapshot,
                data: {
                  source: wT,
                  positions: TT
                }
              }),
              mouseInteractionCb: TT => Xd({
                type: YT.IncrementalSnapshot,
                data: dT({
                  source: GT.MouseInteraction
                }, TT)
              }),
              scrollCb: Vw,
              viewportResizeCb: TT => Xd({
                type: YT.IncrementalSnapshot,
                data: dT({
                  source: GT.ViewportResize
                }, TT)
              }),
              inputCb: TT => Xd({
                type: YT.IncrementalSnapshot,
                data: dT({
                  source: GT.Input
                }, TT)
              }),
              mediaInteractionCb: TT => Xd({
                type: YT.IncrementalSnapshot,
                data: dT({
                  source: GT.MediaInteraction
                }, TT)
              }),
              styleSheetRuleCb: TT => Xd({
                type: YT.IncrementalSnapshot,
                data: dT({
                  source: GT.StyleSheetRule
                }, TT)
              }),
              styleDeclarationCb: TT => Xd({
                type: YT.IncrementalSnapshot,
                data: dT({
                  source: GT.StyleDeclaration
                }, TT)
              }),
              canvasMutationCb: hw,
              fontCb: TT => Xd({
                type: YT.IncrementalSnapshot,
                data: dT({
                  source: GT.Font
                }, TT)
              }),
              selectionCb(TT) {
                Xd({
                  type: YT.IncrementalSnapshot,
                  data: dT({
                    source: GT.Selection
                  }, TT)
                })
              },
              customElementCb(TT) {
                Xd({
                  type: YT.IncrementalSnapshot,
                  data: dT({
                    source: GT.CustomElement
                  }, TT)
                })
              },
              blockClass: VT,
              ignoreClass: mT,
              ignoreSelector: WT,
              maskTextClass: BT,
              maskTextSelector: FT,
              maskInputOptions: HT,
              inlineStylesheet: RT,
              sampling: gT,
              recordDOM: KT,
              recordCanvas: jT,
              canvasMaskingConfigured: Fw,
              inlineImages: aT,
              userTriggeredOnInput: zT,
              collectFonts: sT,
              doc: TT,
              maskInputFn: uT,
              maskTextFn: fT,
              maskAllElementAttributes: kT,
              maskAttributeFn: XT,
              keepIframeSrcFn: nT,
              blockSelector: hT,
              slimDOMOptions: ww,
              dataURLOptions: IT,
              mirror: cd,
              iframeManager: Ww,
              stylesheetManager: mw,
              shadowDomManager: Rw,
              processedNodeManager: Bw,
              canvasManager: ld,
              ignoreCSSAttributes: vT,
              attributeFilter: JT,
              plugins: (null == pT || null === (wT = pT.filter((TT => TT.observer))) || void 0 === wT ? void 0 : wT.map((TT => ({
                name: TT.name,
                observer: TT.observer,
                options: TT.options,
                callback: wT => Xd({
                  type: YT.Plugin,
                  data: {
                    plugin: TT.name,
                    payload: wT
                  }
                })
              })))) || []
            }, UT)
          };
          Ww.addLoadListener((TT => {
            try {
              const NT = cd.getId(TT),
                dT = rT(TT.contentDocument);
              if ("function" == typeof dT && (wT.push(dT), -1 !== NT)) {
                let TT = rw.get(NT);
                TT || (TT = new Set, rw.set(NT, TT)), TT.add(dT)
              }
            } catch (wT) {
              console.warn(wT)
            }
          })), Ww.addPageHideListener((TT => {
            const wT = cd.getId(TT);
            null == xw || xw(wT), nN(TT)
          }));
          let xT = -1;
          const oT = TT => Xd({
              type: YT.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: TT
              }
            }),
            ST = () => {
              var TT, wT, NT, dT;
              const yT = document,
                rT = null !== (TT = null !== (wT = null !== (NT = null !== (dT = yT.fullscreenElement) && void 0 !== dT ? dT : yT.webkitFullscreenElement) && void 0 !== NT ? NT : yT.mozFullScreenElement) && void 0 !== wT ? wT : yT.msFullscreenElement) && void 0 !== TT ? TT : null,
                YT = rT ? cd.getId(rT) : -1;
              YT !== xT && (-1 !== xT && oT({
                id: xT,
                enter: !1
              }), xT = YT, -1 !== YT && oT({
                id: YT,
                enter: !0
              }))
            },
            AT = () => {
              if (NT || yT) return;
              if (yT = !0, Ud(), NT) return;
              const TT = rT(document);
              NT ? "function" == typeof TT && oN([TT]) : ("function" == typeof TT && wT.push(TT), wT.push(xN("fullscreenchange", ST)), wT.push(xN("webkitfullscreenchange", ST)), wT.push(xN("mozfullscreenchange", ST)), wT.push(xN("MSFullscreenChange", ST)), Ld = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? AT() : (wT.push(xN("DOMContentLoaded", (() => {
            Xd({
              type: YT.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === qT && setTimeout(AT, 0)
          }))), wT.push(xN("load", (() => {
            Xd({
              type: YT.Load,
              data: {}
            }), "load" === qT && AT()
          }), window))), () => {
            NT = !0;
            try {
              null == TT || TT.flush()
            } catch (wT) {}
            TT = void 0, oN(wT), Bw.destroy(), Ww.removeLoadListener(), Ww.destroy(), rw.clear(), Rw.reset(), cd.reset(), Ld = !1, LN = void 0
          }
        } catch (wT) {
          console.warn(wT)
        }
      }
      Pd.addCustomEvent = (TT, wT) => {
        if (!Ld) throw new Error("please add custom event after start recording");
        Xd({
          type: YT.Custom,
          data: {
            tag: TT,
            payload: wT
          }
        })
      }, Pd.freezePage = () => {
        zN.forEach((TT => TT.freeze()))
      }, Pd.takeFullSnapshot = TT => {
        if (!Ld) throw new Error("please take full snapshot after start recording");
        Ud(TT)
      }, Pd.isRecording = () => Ld, Pd.mirror = cd, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var qd = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${qd.source}`, "i"), new RegExp(qd.source, "gi"), "0".repeat(32), "0".repeat(16);
      var zd = Object.create(null);

      function sd(TT) {
        return sd = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(TT) {
          return typeof TT
        } : function(TT) {
          return TT && "function" == typeof Symbol && TT.constructor === Symbol && TT !== Symbol.prototype ? "symbol" : typeof TT
        }, sd(TT)
      }

      function pd(TT, wT, NT) {
        return (wT = function(TT) {
          var wT = function(TT) {
            if ("object" != sd(TT) || !TT) return TT;
            var wT = TT[Symbol.toPrimitive];
            if (void 0 !== wT) {
              var NT = wT.call(TT, "string");
              if ("object" != sd(NT)) return NT;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(TT)
          }(TT);
          return "symbol" == sd(wT) ? wT : wT + ""
        }(wT)) in TT ? Object.defineProperty(TT, wT, {
          value: NT,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : TT[wT] = NT, TT
      }
      zd.Node = Object.create(null), zd.ShadowRoot = Object.create(null), zd.MutationObserver = Object.create(null), zd.Element = Object.create(null);
      var nd = class {
          constructor(TT) {
            pd(this, "fileName", void 0), pd(this, "functionName", void 0), pd(this, "lineNumber", void 0), pd(this, "columnNumber", void 0), this.fileName = TT.fileName || "", this.functionName = TT.functionName || "", this.lineNumber = TT.lineNumber, this.columnNumber = TT.columnNumber
          }
          toString() {
            const TT = this.lineNumber || "",
              wT = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${TT}:${wT})` : `${this.fileName}:${TT}:${wT}`
          }
        },
        vd = /(^|@)\S+:\d+/,
        Jd = /^\s*at .*(\S+:\d+|\(native\))/m,
        Od = /^(eval@)?(\[native code])?$/,
        Cd = {
          parse(TT) {
            return TT ? void 0 !== TT.stacktrace || void 0 !== TT["opera#sourceloc"] ? this.parseOpera(TT) : TT.stack && TT.stack.match(Jd) ? this.parseV8OrIE(TT) : TT.stack ? this.parseFFOrSafari(TT) : [] : []
          },
          extractLocation(TT) {
            if (-1 === TT.indexOf(":")) return [TT];
            const wT = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(TT.replace(/[()]/g, ""));
            if (!wT) throw new Error(`Cannot parse given url: ${TT}`);
            return [wT[1], wT[2] || void 0, wT[3] || void 0]
          },
          parseV8OrIE(TT) {
            return TT.stack.split("\n").filter((function(TT) {
              return !!TT.match(Jd)
            }), this).map((function(TT) {
              TT.indexOf("(eval ") > -1 && (TT = TT.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let wT = TT.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const NT = wT.match(/ (\((.+):(\d+):(\d+)\)$)/);
              wT = NT ? wT.replace(NT[0], "") : wT;
              const dT = wT.split(/\s+/).slice(1),
                yT = this.extractLocation(NT ? NT[1] : dT.pop());
              return new nd({
                functionName: dT.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(yT[0]) > -1 ? void 0 : yT[0],
                lineNumber: yT[1],
                columnNumber: yT[2]
              })
            }), this)
          },
          parseFFOrSafari(TT) {
            return TT.stack.split("\n").filter((function(TT) {
              return !TT.match(Od)
            }), this).map((function(TT) {
              if (TT.indexOf(" > eval") > -1 && (TT = TT.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === TT.indexOf("@") && -1 === TT.indexOf(":")) return new nd({
                functionName: TT
              });
              {
                const wT = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  NT = TT.match(wT),
                  dT = NT && NT[1] ? NT[1] : void 0,
                  yT = this.extractLocation(TT.replace(wT, ""));
                return new nd({
                  functionName: dT,
                  fileName: yT[0],
                  lineNumber: yT[1],
                  columnNumber: yT[2]
                })
              }
            }), this)
          },
          parseOpera(TT) {
            return !TT.stacktrace || TT.message.indexOf("\n") > -1 && TT.message.split("\n").length > TT.stacktrace.split("\n").length ? this.parseOpera9(TT) : TT.stack ? this.parseOpera11(TT) : this.parseOpera10(TT)
          },
          parseOpera9(TT) {
            const wT = /Line (\d+).*script (?:in )?(\S+)/i,
              NT = TT.message.split("\n"),
              dT = [];
            for (let yT = 2, rT = NT.length; rT > yT; yT += 2) {
              const TT = wT.exec(NT[yT]);
              TT && dT.push(new nd({
                fileName: TT[2],
                lineNumber: parseFloat(TT[1])
              }))
            }
            return dT
          },
          parseOpera10(TT) {
            const wT = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              NT = TT.stacktrace.split("\n"),
              dT = [];
            for (let yT = 0, rT = NT.length; rT > yT; yT += 2) {
              const TT = wT.exec(NT[yT]);
              TT && dT.push(new nd({
                functionName: TT[3] || void 0,
                fileName: TT[2],
                lineNumber: parseFloat(TT[1])
              }))
            }
            return dT
          },
          parseOpera11(TT) {
            return TT.stack.split("\n").filter((function(TT) {
              return !!TT.match(vd) && !TT.match(/^Error created at/)
            }), this).map((function(TT) {
              const wT = TT.split("@"),
                NT = this.extractLocation(wT.pop());
              return new nd({
                functionName: (wT.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: NT[0],
                lineNumber: NT[1],
                columnNumber: NT[2]
              })
            }), this)
          }
        };

      function Zd(TT) {
        if (!TT || !TT.outerHTML) return "";
        let wT = "";
        for (; TT.parentElement;) {
          let NT = TT.localName;
          if (!NT) break;
          NT = NT.toLowerCase();
          const dT = TT.parentElement,
            yT = [];
          if (dT.children && dT.children.length > 0)
            for (let TT = 0; dT.children.length > TT; TT++) {
              const wT = dT.children[TT];
              wT.localName && wT.localName.toLowerCase && wT.localName.toLowerCase() === NT && yT.push(wT)
            }
          yT.length > 1 && (NT += `:eq(${yT.indexOf(TT)})`), wT = NT + (wT ? ">" + wT : ""), TT = dT
        }
        return wT
      }

      function Id(TT) {
        return Array.isArray(TT)
      }

      function td(TT) {
        return "object" == typeof TT && null !== TT && !Id(TT)
      }

      function Qd(TT, wT) {
        if (0 === wT) return !0;
        const NT = Object.keys(TT);
        for (const dT of NT)
          if (td(TT[dT]) && Qd(TT[dT], wT - 1)) return !0;
        return !1
      }

      function Hd(TT, wT) {
        const NT = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(NT, wT);
        const dT = [],
          yT = [];
        return JSON.stringify(TT, (function(TT, wT) {
          if (dT.length > 0) {
            const NT = dT.indexOf(this);
            ~NT ? dT.splice(NT + 1) : dT.push(this), ~NT ? yT.splice(NT, 1 / 0, TT) : yT.push(TT), ~dT.indexOf(wT) && (wT = dT[0] === wT ? "[Circular ~]" : "[Circular ~." + yT.slice(0, dT.indexOf(wT)).join(".") + "]")
          } else dT.push(wT);
          if (null === wT) return wT;
          if (void 0 === wT) return "undefined";
          if (td(rT = wT) && Object.keys(rT).length > NT.numOfKeysLimit || "function" == typeof rT || td(rT) && Qd(rT, NT.depthOfLimit)) return function(TT) {
            let wT = TT.toString();
            return NT.stringLengthLimit && wT.length > NT.stringLengthLimit && (wT = `${wT.slice(0,NT.stringLengthLimit)}...`), wT
          }(wT);
          var rT;
          if ("bigint" == typeof wT) return wT.toString() + "n";
          if (wT instanceof Event) {
            const TT = {};
            for (const NT in wT) {
              const dT = wT[NT];
              TT[NT] = Id(dT) ? Zd(dT.length ? dT[0] : null) : dT
            }
            return TT
          }
          return wT instanceof Node ? wT instanceof HTMLElement ? wT ? wT.outerHTML : "" : wT.nodeName : wT instanceof Error ? wT.stack ? wT.stack + "\nEnd of stack for Error object" : wT.name + ": " + wT.message : wT
        }))
      }
      var Ty = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function wy(TT, wT, NT) {
        const dT = NT ? Object.assign({}, Ty, NT) : Ty,
          yT = dT.logger;
        if (!yT) return () => {};
        let rT;
        rT = "string" == typeof yT ? wT[yT] : yT;
        let xT = 0,
          YT = !1,
          GT = !0;
        const oT = [];
        if (dT.level.includes("error")) {
          const NT = wT => {
            const NT = wT.message;
            TT({
              level: "error",
              trace: Cd.parse(wT.error).map((TT => TT.toString())),
              payload: [Hd(NT, dT.stringifyOptions)]
            })
          };
          wT.addEventListener("error", NT), oT.push((() => {
            wT.removeEventListener("error", NT)
          }));
          const yT = wT => {
            let NT, yT;
            wT.reason instanceof Error ? (NT = wT.reason, yT = [Hd(`Uncaught (in promise) ${NT.name}: ${NT.message}`, dT.stringifyOptions)]) : (NT = new Error, yT = [Hd("Uncaught (in promise)", dT.stringifyOptions), Hd(wT.reason, dT.stringifyOptions)]), TT({
              level: "error",
              trace: Cd.parse(NT).map((TT => TT.toString())),
              payload: yT
            })
          };
          wT.addEventListener("unhandledrejection", yT), oT.push((() => {
            wT.removeEventListener("unhandledrejection", yT)
          }))
        }
        for (const hT of dT.level) oT.push(VT(rT, hT));
        return () => {
          GT = !1, oT.forEach((TT => TT()))
        };

        function VT(wT, NT) {
          return wT[NT] ? function(yT, rT) {
            try {
              if (!(rT in yT)) return () => {};
              const oT = yT[rT],
                VT = {
                  next: oT
                },
                hT = (yT => function() {
                  for (var rT = arguments.length, oT = new Array(rT), VT = 0; VT < rT; VT++) oT[VT] = arguments[VT];
                  if (yT.apply(wT, oT), GT && !("assert" === NT && oT[0] || YT)) {
                    YT = !0;
                    try {
                      const wT = Cd.parse(new Error).map((TT => TT.toString())).splice(1),
                        yT = ("assert" === NT ? oT.slice(1) : oT).map((TT => Hd(TT, dT.stringifyOptions)));
                      xT++, dT.lengthThreshold > xT ? TT({
                        level: NT,
                        trace: wT,
                        payload: yT
                      }) : xT === dT.lengthThreshold && TT({
                        level: "warn",
                        trace: [],
                        payload: [Hd("The number of log records reached the threshold.")]
                      })
                    } catch (TT) {
                      yT.apply(wT, ["rrweb logger error:", TT, ...oT])
                    } finally {
                      YT = !1
                    }
                  }
                })((function() {
                  for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
                  return VT.next.apply(this, wT)
                }));
              return "function" == typeof hT && (hT.prototype = hT.prototype || {}, Object.defineProperties(hT, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: oT
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: VT
                }
              })), yT[rT] = hT, () => {
                if (yT[rT] === hT) return void(yT[rT] = VT.next);
                const TT = TT => {
                  var wT;
                  return "function" == typeof TT ? null !== (wT = TT.__rrweb_layer__) && void 0 !== wT ? wT : TT.__posthog_layer__ : void 0
                };
                let wT = yT[rT],
                  NT = TT(wT);
                for (; NT;) {
                  if (NT.next === hT) return void(NT.next = VT.next);
                  wT = NT.next, NT = TT(wT)
                }
              }
            } catch (TT) {
              return () => {}
            }
          }(wT, NT) : () => {}
        }
      }
      const Ny = "u" > typeof window ? window : void 0,
        dy = "u" > typeof globalThis ? globalThis : Ny,
        yy = null == dy ? void 0 : dy.document,
        ry = null == dy ? void 0 : dy.location;
      null != dy && dy.XMLHttpRequest && new dy.XMLHttpRequest;
      const xy = "undefined" != typeof globalThis ? globalThis : Ny;
      xy && "undefined" == typeof self && (xy.self = xy), xy && "undefined" == typeof File && (xy.File = function() {});
      const Yy = null != Ny ? Ny : {},
        Gy = Object.prototype,
        oy = Gy.hasOwnProperty,
        Vy = Gy.toString,
        hy = Array.isArray || function(TT) {
          return "[object Array]" === Vy.call(TT)
        },
        my = TT => "function" == typeof TT,
        Wy = TT => TT === Object(TT) && !hy(TT),
        By = TT => void 0 === TT,
        Fy = TT => "[object String]" == Vy.call(TT),
        Ry = TT => null === TT,
        Sy = TT => By(TT) || Ry(TT),
        Ay = TT => "[object Number]" == Vy.call(TT) && TT == TT,
        Dy = TT => "[object Boolean]" === Vy.call(TT),
        My = TT => TT instanceof FormData;

      function uy(TT, wT, NT, dT, yT) {
        return wT > NT && (dT.warn("min cannot be greater than max."), wT = NT), Ay(TT) ? TT > NT ? (dT.warn(" cannot be  greater than max: " + NT + ". Using max value instead."), NT) : wT > TT ? (dT.warn(" cannot be less than min: " + wT + ". Using min value instead."), wT) : TT : (dT.warn(" must be a number. using max or fallback. max: " + NT + ", fallback: " + yT), uy(null != yT ? yT : NT, wT, NT, dT))
      }
      var fy = class {
        constructor(TT) {
          this.C = {}, this.I = TT.I, this.R = uy(TT.bucketSize, 0, 100, TT.A), this.$ = uy(TT.refillRate, 0, this.R, TT.A), this.O = uy(TT.refillInterval, 0, 864e5, TT.A)
        }
        F(TT, wT) {
          const NT = Math.floor((wT - TT.lastAccess) / this.O);
          NT > 0 && (TT.tokens = Math.min(TT.tokens + NT * this.$, this.R), TT.lastAccess = TT.lastAccess + NT * this.O)
        }
        consumeRateLimit(TT) {
          var wT;
          const NT = Date.now(),
            dT = String(TT);
          let yT = this.C[dT];
          return yT ? this.F(yT, NT) : (yT = {
            tokens: this.R,
            lastAccess: NT
          }, this.C[dT] = yT), 0 === yT.tokens || (yT.tokens--, 0 === yT.tokens && (null === (wT = this.I) || void 0 === wT || wT.call(this, TT)), 0 === yT.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function ky(TT) {
        return TT ? TT.split("#")[0] : TT
      }
      const Xy = "NativeGzipValidationError";
      let Uy;
      const ly = TT => {
          throw function(TT, wT) {
            const NT = new Error(wT);
            try {
              Object.defineProperty(NT, "name", {
                value: TT,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (TT) {}
            return NT
          }(Xy, `Native gzip produced invalid output: ${TT}`)
        },
        by = (gy = rT((function*(TT, wT) {
          18 > TT.size && ly("too-short");
          const NT = new Uint8Array(yield TT.slice(0, 10).arrayBuffer());
          var dT;
          (2 > (dT = NT).length || 31 !== dT[0] || 139 !== dT[1] || 8 !== NT[2]) && ly("invalid-header");
          const yT = new DataView(yield TT.slice(TT.size - 8).arrayBuffer());
          yT.getUint32(0, !0) !== (TT => {
            const wT = (() => {
              if (Uy) return Uy;
              Uy = [];
              for (let TT = 0; 256 > TT; TT++) {
                let wT = TT;
                for (let TT = 0; 8 > TT; TT++) wT = 1 & wT ? 3988292384 ^ wT >>> 1 : wT >>> 1;
                Uy[TT] = wT >>> 0
              }
              return Uy
            })();
            let NT = 4294967295;
            for (let dT = 0; TT.length > dT; dT++) NT = wT[255 & (NT ^ TT[dT])] ^ NT >>> 8;
            return (4294967295 ^ NT) >>> 0
          })(wT) && ly("invalid-crc");
          const rT = wT.length >>> 0;
          yT.getUint32(4, !0) !== rT && ly("invalid-size")
        })), function(TT, wT) {
          return gy.apply(this, arguments)
        });
      var gy;

      function ey() {
        return ey = rT((function*(TT) {
          let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            NT = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const wT = (new TextEncoder).encode(TT),
              NT = new globalThis.CompressionStream("gzip"),
              yT = NT.writable.getWriter(),
              xT = yT.write(wT).then((() => yT.close())).catch((dT = rT((function*(TT) {
                try {
                  yield yT.abort(TT)
                } catch (TT) {}
                throw TT
              })), function(TT) {
                return dT.apply(this, arguments)
              })),
              YT = new Response(NT.readable).blob(),
              [GT] = yield Promise.all([YT, xT]);
            return yield by(GT, wT), GT
          } catch (TT) {
            if (null == NT ? void 0 : NT.rethrow) throw TT;
            return wT && console.error("Failed to gzip compress data", TT), null
          }
          var dT
        })), ey.apply(this, arguments)
      }
      const Ly = "0.9.4",
        Ey = {
          DEBUG: !1,
          LIB_VERSION: Ly,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: Ly
        },
        iy = function(TT) {
          let {
            debugEnabled: wT
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const NT = {
            N(NT) {
              let dT;
              try {
                dT = typeof window > "u" ? void 0 : window
              } catch (TT) {
                return
              }
              for (var yT = arguments.length, rT = new Array(yT > 1 ? yT - 1 : 0), xT = 1; xT < yT; xT++) rT[xT - 1] = arguments[xT];
              dT && (Ey.DEBUG || dT.POSTHOG_DEBUG || wT) && !By(dT.console) && dT.console && ("__rrweb_original__" in dT.console[NT] ? dT.console[NT].__rrweb_original__ : dT.console[NT])(TT, ...rT)
            },
            debug() {
              for (var TT = arguments.length, wT = new Array(TT), dT = 0; dT < TT; dT++) wT[dT] = arguments[dT];
              NT.N("debug", ...wT)
            },
            info() {
              for (var TT = arguments.length, wT = new Array(TT), dT = 0; dT < TT; dT++) wT[dT] = arguments[dT];
              NT.N("log", ...wT)
            },
            warn() {
              for (var TT = arguments.length, wT = new Array(TT), dT = 0; dT < TT; dT++) wT[dT] = arguments[dT];
              NT.N("warn", ...wT)
            },
            error() {
              for (var TT = arguments.length, wT = new Array(TT), dT = 0; dT < TT; dT++) wT[dT] = arguments[dT];
              NT.N("error", ...wT)
            },
            critical() {
              for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
              console.error(TT, ...NT)
            },
            uninitializedWarning(TT) {
              NT.error(`You must initialize PostHog before calling ${TT}`)
            },
            createLogger: (wT, NT) => iy(`${TT} ${wT}`, NT)
          };
          return NT
        },
        cy = iy("[PostHog.js]"),
        Ky = cy.createLogger;

      function jy(TT, wT) {
        if (!Sy(TT))
          if (hy(TT)) TT.forEach(wT);
          else if (My(TT)) TT.forEach(((TT, NT) => wT(TT, NT)));
        else
          for (const NT in TT) oy.call(TT, NT) && wT(TT[NT], NT)
      }

      function Py(TT, wT, NT, dT) {
        const {
          capture: yT = !1,
          passive: rT = !0
        } = null != dT ? dT : {};
        null == TT || TT.addEventListener(wT, NT, {
          capture: yT,
          passive: rT
        })
      }
      const qy = ["localhost", "127.0.0.1"],
        zy = TT => {
          const wT = null == yy ? void 0 : yy.createElement("a");
          return By(wT) ? null : (wT.href = TT, wT)
        },
        sy = () => {},
        ay = TT => {
          var wT;
          if (my(TT)) return null !== (wT = TT.__posthog_layer__) && void 0 !== wT ? wT : TT.__rrweb_layer__
        };

      function py(TT, wT, NT) {
        try {
          if (!(wT in TT)) return sy;
          const dT = {
              next: TT[wT]
            },
            yT = NT((function() {
              for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
              return dT.next.apply(this, wT)
            }));
          return my(yT) && (yT.prototype = yT.prototype || {}, Object.defineProperties(yT, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: dT
            }
          })), TT[wT] = yT, () => {
            if (TT[wT] === yT) return void(TT[wT] = dT.next);
            let NT = TT[wT],
              rT = ay(NT);
            for (; rT;) {
              if (rT.next === yT) return void(rT.next = dT.next);
              NT = rT.next, rT = ay(NT)
            }
          }
        } catch (TT) {
          return sy
        }
      }

      function ny(TT, wT) {
        var NT;
        const dT = function(TT) {
            try {
              return "string" == typeof TT ? new URL(TT).hostname : "url" in TT ? new URL(TT.url).hostname : TT.hostname
            } catch (TT) {
              return null
            }
          }(TT),
          yT = {
            hostname: dT,
            isHostDenied: !1
          };
        if (!(null === (NT = wT.payloadHostDenyList) || void 0 === NT ? void 0 : NT.length) || !(null == dT ? void 0 : dT.trim().length)) return yT;
        for (const rT of wT.payloadHostDenyList)
          if (dT.endsWith(rT)) return {
            hostname: dT,
            isHostDenied: !0
          };
        return yT
      }

      function vy(TT) {
        var wT;
        const NT = null == Ny || null === (wT = Ny.location) || void 0 === wT ? void 0 : wT.href;
        return By(NT) ? void 0 : function(TT, wT) {
          var NT;
          const dT = null == TT || null === (NT = TT.config) || void 0 === NT ? void 0 : NT.get_current_url;
          if (!my(dT)) return wT;
          try {
            const TT = dT(wT);
            return Fy(TT) && TT ? TT : wT
          } catch (TT) {
            return cy.error("Error in get_current_url, falling back to window.location.href", TT), wT
          }
        }(TT, NT)
      }
      const Jy = "$stored_person_properties",
        Oy = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        Cy = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        Zy = [16, 15, 14, 13],
        Iy = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        ty = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        Qy = /[0-9A-Za-z_]/;

      function Hy(TT) {
        let wT = 0,
          NT = !1;
        for (let dT = TT.length - 1; dT >= 0; dT--) {
          let yT = TT.charCodeAt(dT) - 48;
          NT && (yT *= 2, yT > 9 && (yT -= 9)), wT += yT, NT = !NT
        }
        return wT % 10 == 0
      }
      const Tr = 1e6;

      function wr(TT) {
        var wT;
        return Math.min(Tr, null !== (wT = TT.payloadSizeLimitBytes) && void 0 !== wT ? wT : Tr)
      }
      const Nr = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: TT => TT,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: Tr,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        dr = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        yr = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        rr = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        xr = TT => {
          Sy(TT) || jy(Object.keys(TT), (wT => {
            (TT => {
              const wT = TT.toLowerCase();
              return dr.includes(wT) || rr.some((TT => wT.includes(TT)))
            })(wT) && (TT[wT] = "redacted")
          }))
        },
        Yr = ["/s/", "/e/", "/i/"];

      function Gr(TT, wT, NT, dT) {
        if (Sy(TT)) return TT;
        let yT = (null == wT ? void 0 : wT["content-length"]) || function(TT) {
          return new Blob([TT]).size
        }(TT);
        return Fy(yT) && (yT = parseInt(yT)), yT > NT ? `[SessionRecording] ${dT} body too large to record (${yT} bytes)` : TT
      }

      function or(TT, wT) {
        if (Sy(TT)) return TT;
        let NT = TT;
        return function(TT) {
          let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (Sy(TT)) return !1;
          if (Fy(TT)) {
            if (TT = TT.trim(), wT ? Oy.test((TT || "").replace(/[- ]/g, "")) : function(TT) {
                let wT;
                for (Cy.lastIndex = 0; wT = Cy.exec(TT);) {
                  const TT = wT[2];
                  if (!TT) continue;
                  const NT = TT.replace(/[- ]/g, "");
                  for (let wT = 0; NT.length > wT; wT++)
                    for (const TT of Zy) {
                      const dT = wT + TT;
                      if (NT.length >= dT) {
                        const TT = NT.slice(wT, dT);
                        if (Oy.test(TT) && Hy(TT)) return !0
                      }
                    }
                }
                return !1
              }(TT)) return !1;
            if (wT ? Iy.test(TT) : function(TT) {
                let wT;
                for (ty.lastIndex = 0; wT = ty.exec(TT);) {
                  const TT = wT[1],
                    NT = wT[3];
                  if (!(TT && NT && Qy.test(TT) && Qy.test(NT))) return !0
                }
                return !1
              }(TT)) return !1
          }
          return !0
        }(NT, !1) || (NT = "[SessionRecording] " + wT + " body redacted"), jy(yr, (TT => {
          (null == NT ? void 0 : NT.length) && -1 !== (null == NT ? void 0 : NT.indexOf(TT)) && (NT = "[SessionRecording] " + wT + " body redacted as might contain: " + TT)
        })), NT
      }
      const Vr = new WeakSet,
        hr = Ky("[Recorder]"),
        mr = TT => "navigation" === TT.entryType,
        Wr = TT => "resource" === TT.entryType,
        Br = () => {};

      function Fr(TT, wT) {
        var NT;
        return mr(wT) && "complete" === (null === (NT = TT.document) || void 0 === NT ? void 0 : NT.readyState) && wT.loadEventEnd > 0
      }

      function Rr(TT, wT) {
        return wT.recordInitialRequests ? TT.performance.getEntries().filter((NT => Fr(TT, NT) || Wr(NT) && wT.initiatorTypes.includes(NT.initiatorType))) : wT.performanceEntryTypeToObserve.includes("navigation") ? function(TT) {
          var wT;
          return "complete" !== (null === (wT = TT.document) || void 0 === wT ? void 0 : wT.readyState) ? [] : TT.performance.getEntriesByType("navigation").filter((wT => Fr(TT, wT)))
        }(TT) : []
      }

      function Sr(TT, wT) {
        return !!wT && (Dy(wT) || wT[TT])
      }

      function Ar(TT) {
        if ("undefined" == typeof Request) return !1;
        if (TT instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(TT)
        } catch (TT) {
          return !1
        }
      }
      const Dr = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function Mr(TT) {
        let {
          type: wT,
          recordBody: NT,
          headers: dT,
          url: yT
        } = TT;

        function rT(TT) {
          const wT = Object.keys(dT).find((TT => "content-type" === TT.toLowerCase())),
            NT = wT && dT[wT];
          return TT.some((TT => null == NT ? void 0 : NT.toLowerCase().includes(TT)))
        }
        if (!NT) return !1;
        if (function TT(wT) {
            try {
              return "string" == typeof wT ? wT.startsWith("blob:") : wT instanceof URL ? "blob:" === wT.protocol : !!Ar(wT) && TT(wT.url)
            } catch (TT) {
              return !1
            }
          }(yT)) return !1;
        if (rT(Dr)) return !1;
        if (Dy(NT)) return !0;
        if (hy(NT)) return rT(NT);
        const xT = NT[wT];
        return Dy(xT) ? xT : rT(xT)
      }

      function ur(TT, wT, NT, dT, yT) {
        return fr.apply(this, arguments)
      }

      function fr() {
        return fr = rT((function*(TT, wT, NT, dT, yT) {
          let rT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (rT > 10) return hr.warn("Failed to get performance entry for request", {
            url: NT,
            initiatorType: wT
          }), null;
          const xT = function(TT, wT) {
            for (let NT = TT.length - 1; NT >= 0; NT -= 1)
              if (wT(TT[NT])) return TT[NT]
          }(TT.performance.getEntriesByName(NT), (TT => Wr(TT) && TT.initiatorType === wT && (By(dT) || TT.startTime >= dT) && (By(yT) || yT >= TT.startTime)));
          return xT || (yield new Promise((TT => setTimeout(TT, 50 * rT))), ur(TT, wT, NT, dT, yT, rT + 1))
        })), fr.apply(this, arguments)
      }

      function kr(TT) {
        let {
          body: wT,
          options: NT,
          url: dT
        } = TT;
        if (Sy(wT)) return null;
        const {
          hostname: yT,
          isHostDenied: rT
        } = ny(dT, NT);
        if (rT) return yT + " is in deny list";
        if (Fy(wT)) return wT;
        if ((TT => "u" > typeof Document && TT instanceof Document)(wT)) return wT.textContent;
        if (My(wT)) return function(TT) {
          let wT, NT, dT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const yT = [];
          return jy(TT, (function(TT, dT) {
            By(TT) || By(dT) || "undefined" === dT || (wT = encodeURIComponent((TT => TT instanceof File)(TT) ? TT.name : TT.toString()), NT = encodeURIComponent(dT), yT[yT.length] = NT + "=" + wT)
          })), yT.join(dT)
        }(wT);
        if (Wy(wT)) try {
          return JSON.stringify(wT)
        } catch (wT) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(wT)
      }

      function Xr(TT, wT) {
        let {
          entry: NT,
          method: yT,
          status: rT,
          networkRequest: xT,
          isInitial: YT,
          start: GT,
          end: oT,
          url: VT,
          initiatorType: hT
        } = wT;
        GT = NT ? NT.startTime : GT, oT = NT ? NT.responseEnd : oT;
        const mT = Math.floor(Date.now() - TT.performance.now()),
          WT = Math.floor(mT + (GT || 0)),
          BT = [dT(dT({}, NT ? JSON.parse(JSON.stringify(NT.toJSON())) : {
            name: VT
          }), {}, {
            startTime: By(GT) ? void 0 : Math.round(GT),
            endTime: By(oT) ? void 0 : Math.round(oT),
            timeOrigin: mT,
            timestamp: WT,
            method: yT,
            initiatorType: hT || (NT ? NT.initiatorType : void 0),
            status: rT,
            requestHeaders: xT.requestHeaders,
            requestBody: xT.requestBody,
            responseHeaders: xT.responseHeaders,
            responseBody: xT.responseBody,
            isInitial: YT
          })];
        if ((TT => !Ry(TT) && ("navigation" === TT.entryType || "resource" === TT.entryType))(NT))
          for (const dT of NT.serverTiming || []) BT.push({
            timeOrigin: mT,
            timestamp: WT,
            startTime: Math.round(NT.startTime),
            name: dT.name,
            duration: dT.duration,
            entryType: "serverTiming"
          });
        return BT
      }
      const Ur = ["video/", "audio/"];

      function lr(TT) {
        return Wy(TT) && my(TT.getReader) && my(TT.tee)
      }
      const br = "[SessionReplay] Timeout while trying to read body",
        gr = "[SessionReplay] Failed to read body";

      function er(TT) {
        return `${gr}: ${TT}`
      }

      function Lr(TT) {
        return `[SessionReplay] Body too large to record (> ${TT} bytes)`
      }

      function Er(TT, wT) {
        if (!wT.streamNetworkBody) return function(TT) {
          return new Promise((wT => {
            const NT = setTimeout((() => wT(br)), 500);
            try {
              TT.clone().text().then((TT => wT(TT)), (TT => wT(er(TT)))).finally((() => clearTimeout(NT)))
            } catch (TT) {
              clearTimeout(NT), wT(gr)
            }
          }))
        }(TT);
        const NT = wr(wT);
        return function(TT, wT) {
          try {
            var NT, dT;
            const yT = null === (NT = TT.headers) || void 0 === NT || null === (dT = NT.get) || void 0 === dT ? void 0 : dT.call(NT, "content-length");
            if (!yT) return !1;
            const rT = parseInt(yT, 10);
            return Number.isFinite(rT) && rT > wT
          } catch (TT) {
            return !1
          }
        }(TT, NT) ? Promise.resolve(Lr(NT)) : function(TT, wT) {
          return new Promise((NT => {
            let dT, yT = !1;

            function rT() {
              try {
                null == dT || dT.cancel().catch((() => {}))
              } catch (TT) {}
            }

            function xT(TT) {
              yT || (yT = !0, clearTimeout(YT), rT(), NT(TT))
            }
            const YT = setTimeout((() => xT(br)), 500);
            let GT;
            try {
              GT = TT.clone()
            } catch (TT) {
              return void xT(gr)
            }
            const oT = GT.body;
            if (!lr(oT) || "undefined" == typeof TextDecoder) {
              try {
                GT.text().then((TT => xT(TT)), (TT => xT(er(TT))))
              } catch (TT) {
                xT(gr)
              }
              return
            }
            try {
              dT = oT.getReader()
            } catch (TT) {
              return void xT(gr)
            }
            const VT = [];
            let hT = 0;
            ! function TT() {
              dT.read().then((NT => {
                let {
                  done: dT,
                  value: YT
                } = NT;
                if (yT) rT();
                else if (dT) xT((new TextDecoder).decode(function(TT, wT) {
                  const NT = new Uint8Array(wT);
                  let dT = 0;
                  for (const yT of TT) NT.set(yT, dT), dT += yT.byteLength;
                  return NT
                }(VT, hT)));
                else {
                  if (YT) {
                    if (hT + YT.byteLength > wT) return void xT(Lr(wT));
                    hT += YT.byteLength, VT.push(YT)
                  }
                  TT()
                }
              }), (TT => xT(er(TT))))
            }()
          }))
        }(TT, NT)
      }

      function ir(TT) {
        return cr.apply(this, arguments)
      }

      function cr() {
        return (cr = rT((function*(TT) {
          let {
            r: wT,
            options: NT,
            url: dT
          } = TT;
          const {
            hostname: yT,
            isHostDenied: rT
          } = ny(dT, NT);
          return rT ? Promise.resolve(yT + " is in deny list") : Er(wT, NT)
        }))).apply(this, arguments)
      }

      function Kr(TT) {
        return jr.apply(this, arguments)
      }

      function jr() {
        return (jr = rT((function*(TT) {
          let {
            r: wT,
            options: NT,
            url: dT
          } = TT;
          const yT = function(TT) {
            let {
              r: wT,
              options: NT,
              url: dT
            } = TT;
            var yT;
            if ("chunked" === wT.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const rT = null === (yT = wT.headers.get("Content-Type")) || void 0 === yT ? void 0 : yT.toLowerCase(),
              xT = Ur.some((TT => null == rT ? void 0 : rT.startsWith(TT)));
            if (rT && xT) return `Content-Type ${rT} is not supported`;
            const {
              hostname: YT,
              isHostDenied: GT
            } = ny(dT, NT);
            return GT ? YT + " is in deny list" : null
          }({
            r: wT,
            options: NT,
            url: dT
          });
          return Ry(yT) ? Er(wT, NT) : Promise.resolve(yT)
        }))).apply(this, arguments)
      }
      let Pr = null;

      function qr(TT, wT, NT) {
        if (!("performance" in wT)) return () => {};
        if (Pr) return hr.warn("Network observer already initialised, doing nothing"), () => {};
        const yT = NT ? Object.assign({}, Nr, NT) : Nr;
        let xT = !0,
          YT = !1;
        const GT = wT => {
            if (!xT) return;
            const NT = [];
            let rT = !1;
            wT.requests.forEach((TT => {
              const wT = "serverTiming" === TT.entryType;
              if (wT && rT) return;
              let dT;
              try {
                dT = yT.maskRequestFn(TT)
              } catch (TT) {
                return YT || (YT = !0, hr.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(wT || (rT = !0))
              }
              wT || (rT = !dT || (TT => !!TT && Vr.has(TT))(dT)), dT && NT.push(dT)
            })), NT.length > 0 && TT(dT(dT({}, wT), {}, {
              requests: NT
            }))
          },
          oT = function(TT, wT, NT) {
            try {
              TT({
                requests: Rr(wT, NT).flatMap((TT => Xr(wT, {
                  entry: TT,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (TT) {
              hr.error("Failed to capture initial performance entries for network capture", TT)
            }
            const dT = wT.PerformanceObserver,
              yT = null == dT ? void 0 : dT.supportedEntryTypes;
            if (!dT || !hy(yT)) return;
            const rT = yT.filter((TT => NT.performanceEntryTypeToObserve.includes(TT)));
            if (!rT.length) return;
            const xT = new dT((dT => {
              TT({
                requests: dT.getEntries().filter((TT => mr(TT) || Wr(TT) && NT.initiatorTypes.includes(TT.initiatorType) && (TT => !NT.recordBody && !NT.recordHeaders || "xmlhttprequest" !== TT.initiatorType && "fetch" !== TT.initiatorType)(TT))).flatMap((TT => Xr(wT, {
                  entry: TT,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return xT.observe({
              entryTypes: rT
            }), () => {
              xT.disconnect()
            }
          }(GT, wT, yT),
          VT = yT.recordHeaders || yT.recordBody;
        if (!oT && !VT) return xT = !1, Br;
        let hT = () => {},
          mT = () => {};
        return VT && (hT = function(TT, wT, NT) {
          if (!NT.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const dT = Sr("request", NT.recordHeaders),
            yT = Sr("response", NT.recordHeaders),
            rT = py(wT.XMLHttpRequest.prototype, "open", (rT => function(xT, YT) {
              let GT = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                oT = arguments.length > 3 ? arguments[3] : void 0,
                VT = arguments.length > 4 ? arguments[4] : void 0;
              const hT = this;
              try {
                const rT = new Request(YT),
                  GT = {};
                let oT, VT;
                const mT = {},
                  WT = hT.setRequestHeader.bind(hT);
                hT.setRequestHeader = (TT, wT) => (mT[TT] = wT, WT(TT, wT)), dT && (GT.requestHeaders = mT);
                const BT = hT.send.bind(hT);
                hT.send = TT => (Mr({
                  type: "request",
                  headers: mT,
                  url: YT,
                  recordBody: NT.recordBody
                }) && (GT.requestBody = kr({
                  body: TT,
                  options: NT,
                  url: YT
                })), oT = wT.performance.now(), BT(TT));
                const FT = () => {
                    hT.removeEventListener("readystatechange", RT), hT.removeEventListener("error", FT), hT.removeEventListener("abort", FT), hT.removeEventListener("timeout", FT)
                  },
                  RT = () => {
                    if (hT.readyState !== hT.DONE) return;
                    FT(), VT = wT.performance.now();
                    const dT = {};
                    hT.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((TT => {
                      const wT = TT.split(": "),
                        NT = wT.shift(),
                        yT = wT.join(": ");
                      NT && (dT[NT] = yT)
                    })), yT && (GT.responseHeaders = dT), Mr({
                      type: "response",
                      headers: dT,
                      url: YT,
                      recordBody: NT.recordBody
                    }) && (GT.responseBody = kr({
                      body: hT.response,
                      options: NT,
                      url: YT
                    })), ur(wT, "xmlhttprequest", rT.url, oT, VT).then((NT => {
                      TT({
                        requests: Xr(wT, {
                          entry: NT,
                          method: xT,
                          status: null == hT ? void 0 : hT.status,
                          networkRequest: GT,
                          start: oT,
                          end: VT,
                          url: YT.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                hT.addEventListener("readystatechange", RT), hT.addEventListener("error", FT), hT.addEventListener("abort", FT), hT.addEventListener("timeout", FT)
              } catch (TT) {
                hr.error("Failed to instrument XHR for network capture", TT)
              }
              rT.call(hT, xT, YT.toString(), GT, oT, VT)
            }));
          return () => {
            rT()
          }
        }(GT, wT, yT), mT = !0 === yT.captureFetchSynchronously ? function(TT, wT, NT) {
          if (!NT.initiatorTypes.includes("fetch")) return () => {};
          const dT = Sr("request", NT.recordHeaders),
            yT = Sr("response", NT.recordHeaders),
            xT = py(wT, "fetch", (xT => function(YT, GT) {
              let oT;
              try {
                oT = new Request(YT, GT)
              } catch (TT) {
                hr.error("Failed to instrument fetch for network capture", TT);
                try {
                  return Promise.resolve(xT(YT, GT))
                } catch (TT) {
                  return new Promise(((NT, dT) => dT(TT)))
                }
              }
              const VT = {};
              let hT, mT;
              const WT = rT((function*() {
                  try {
                    const TT = {};
                    oT.headers.forEach(((wT, NT) => {
                      TT[NT] = wT
                    })), dT && (VT.requestHeaders = TT), !lr(null == GT ? void 0 : GT.body) && Mr({
                      type: "request",
                      headers: TT,
                      url: YT,
                      recordBody: NT.recordBody
                    }) && (VT.requestBody = yield ir({
                      r: oT,
                      options: NT,
                      url: YT
                    }))
                  } catch (TT) {
                    hr.error("Failed to record fetch request for network capture", TT)
                  }
                }))(),
                BT = (FT = rT((function*(TT) {
                  try {
                    const wT = {};
                    TT.headers.forEach(((TT, NT) => {
                      wT[NT] = TT
                    })), yT && (VT.responseHeaders = wT), Mr({
                      type: "response",
                      headers: wT,
                      url: YT,
                      recordBody: NT.recordBody
                    }) && (VT.responseBody = yield Kr({
                      r: TT,
                      options: NT,
                      url: YT
                    }))
                  } catch (TT) {
                    hr.error("Failed to record fetch response for network capture", TT)
                  }
                })), function(TT) {
                  return FT.apply(this, arguments)
                });
              var FT;
              try {
                hT = wT.performance.now()
              } catch (TT) {}
              let RT;
              try {
                RT = Ar(YT) ? xT(oT) : xT(YT, GT)
              } catch (TT) {
                RT = new Promise(((NT, dT) => dT(TT)))
              }
              const ST = Promise.resolve(RT).then((TT => {
                try {
                  mT = wT.performance.now()
                } catch (TT) {}
                return {
                  status: "fulfilled",
                  response: TT
                }
              }), (TT => ({
                status: "rejected",
                error: TT
              })));
              return rT((function*() {
                let NT;
                try {
                  yield WT;
                  const TT = yield ST;
                  if ("rejected" === TT.status) throw TT.error;
                  return NT = TT.response, yield BT(NT), NT
                } finally {
                  (dT = NT, ur(wT, "fetch", oT.url, hT, mT).then((NT => {
                    TT({
                      requests: Xr(wT, {
                        entry: NT,
                        method: oT.method,
                        status: null == dT ? void 0 : dT.status,
                        networkRequest: VT,
                        start: hT,
                        end: mT,
                        url: oT.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var dT
              }))()
            }));
          return () => {
            xT()
          }
        }(GT, wT, yT) : function(TT, wT, NT) {
          if (!NT.initiatorTypes.includes("fetch")) return () => {};
          const dT = Sr("request", NT.recordHeaders),
            yT = Sr("response", NT.recordHeaders),
            xT = py(wT, "fetch", (xT => function() {
              var YT = rT((function*(rT, YT) {
                let GT, oT;
                try {
                  GT = new Request(rT, YT)
                } catch (TT) {
                  return hr.error("Failed to instrument fetch for network capture", TT), xT(rT, YT)
                }
                const VT = {};
                let hT, mT;
                try {
                  try {
                    const TT = {};
                    GT.headers.forEach(((wT, NT) => {
                      TT[NT] = wT
                    })), dT && (VT.requestHeaders = TT), !lr(null == YT ? void 0 : YT.body) && Mr({
                      type: "request",
                      headers: TT,
                      url: rT,
                      recordBody: NT.recordBody
                    }) && (VT.requestBody = yield ir({
                      r: GT,
                      options: NT,
                      url: rT
                    }))
                  } catch (TT) {
                    hr.error("Failed to record fetch request for network capture", TT)
                  }
                  hT = wT.performance.now(), oT = Ar(rT) ? yield xT(GT): yield xT(rT, YT), mT = wT.performance.now();
                  try {
                    const TT = {};
                    oT.headers.forEach(((wT, NT) => {
                      TT[NT] = wT
                    })), yT && (VT.responseHeaders = TT), Mr({
                      type: "response",
                      headers: TT,
                      url: rT,
                      recordBody: NT.recordBody
                    }) && (VT.responseBody = yield Kr({
                      r: oT,
                      options: NT,
                      url: rT
                    }))
                  } catch (TT) {
                    hr.error("Failed to record fetch response for network capture", TT)
                  }
                  return oT
                } finally {
                  ur(wT, "fetch", GT.url, hT, mT).then((NT => {
                    TT({
                      requests: Xr(wT, {
                        entry: NT,
                        method: GT.method,
                        status: null == oT ? void 0 : oT.status,
                        networkRequest: VT,
                        start: hT,
                        end: mT,
                        url: GT.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(TT, wT) {
                return YT.apply(this, arguments)
              }
            }()));
          return () => {
            xT()
          }
        }(GT, wT, yT)), Pr = () => {
          xT = !1, null == oT || oT(), hT(), mT(), Pr = null
        }, Pr
      }
      const zr = "$replay_override_sampling",
        sr = "$replay_override_linked_flag",
        ar = "$replay_override_url_trigger",
        pr = "$replay_override_event_trigger",
        nr = "$session_is_sampled",
        vr = "$session_recording_url_trigger_activated_session",
        Jr = "$session_recording_event_trigger_activated_session",
        Or = "$posthog_sr_group_event_trigger_",
        Cr = "$posthog_sr_group_url_trigger_",
        Zr = "$sess_rec_flush_size",
        Ir = "$sdk_debug_replay_event_trigger_status",
        tr = "$sdk_debug_replay_linked_flag_trigger_status",
        Qr = "$sdk_debug_replay_matched_recording_trigger_groups",
        Hr = "$sdk_debug_replay_pending_trigger_conditions",
        Tx = "$sdk_debug_replay_remote_trigger_matching_config",
        wx = "$sdk_debug_replay_trigger_groups_count",
        Nx = "$sdk_debug_replay_url_trigger_status",
        dx = "$sdk_debug_rrweb_attached",
        yx = "$sdk_debug_rrweb_start_attempted",
        rx = "$session_recording_start_reason",
        xx = "disabled",
        Yx = "sampled",
        Gx = "active",
        ox = "buffering",
        Vx = "paused",
        hx = "rrweb_error",
        mx = "trigger_activated",
        Wx = "trigger_pending",
        Bx = "trigger_disabled";

      function Fx(TT, wT, NT, dT, yT, rT) {
        return 0 === wT ? Bx : (null == TT ? void 0 : TT.get_property(NT ? dT + NT : yT)) === rT ? mx : Wx
      }

      function Rx(TT, wT, NT) {
        return wT.some((wT => {
          var dT;
          return "regex" === wT.matching && (null !== (dT = null == NT ? void 0 : NT.get(wT.url)) && void 0 !== dT ? dT : new RegExp(wT.url)).test(TT)
        }))
      }

      function Sx(TT) {
        return TT.includes("trigger_activated") ? mx : TT.includes("trigger_pending") ? Wx : Bx
      }

      function Ax(TT) {
        const wT = new Set(TT);
        switch (wT.delete(Bx), wT.size) {
          case 0:
            return Bx;
          case 1:
            return Array.from(wT)[0];
          default:
            return Wx
        }
      }
      var Dx = class {
          constructor(TT) {
            this.q = TT
          }
          triggerStatus(TT) {
            return Sx(this.q.map((wT => wT.triggerStatus(TT))))
          }
          triggerStatusNoSideEffects(TT) {
            return Sx(this.q.map((wT => wT.triggerStatusNoSideEffects(TT))))
          }
          stop() {
            this.q.forEach((TT => TT.stop()))
          }
        },
        Mx = class {
          constructor(TT) {
            this.q = TT
          }
          triggerStatus(TT) {
            return Ax(this.q.map((wT => wT.triggerStatus(TT))))
          }
          triggerStatusNoSideEffects(TT) {
            return Ax(this.q.map((wT => wT.triggerStatusNoSideEffects(TT))))
          }
          stop() {
            this.q.forEach((TT => TT.stop()))
          }
        },
        ux = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return mx
          }
          stop() {}
        };
      const fx = TT => "sessionRecording" in TT;
      var kx = class {
          constructor(TT, wT) {
            this._instance = TT, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = wT
          }
          onConfig(TT) {
            var wT, NT;
            this.j = (fx(TT) ? Wy(TT.sessionRecording) ? null === (wT = TT.sessionRecording) || void 0 === wT ? void 0 : wT.urlTriggers : [] : null == TT ? void 0 : TT.urlTriggers) || [], this.B = (fx(TT) ? Wy(TT.sessionRecording) ? null === (NT = TT.sessionRecording) || void 0 === NT ? void 0 : NT.urlBlocklist : [] : null == TT ? void 0 : TT.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const TT of this.j)
              if ("regex" === TT.matching && !this.H.has(TT.url)) try {
                this.H.set(TT.url, new RegExp(TT.url))
              } catch (wT) {
                cy.error("Invalid URL trigger regex pattern:", TT.url, wT)
              }
            for (const TT of this.B)
              if ("regex" === TT.matching && !this.U.has(TT.url)) try {
                this.U.set(TT.url, new RegExp(TT.url))
              } catch (wT) {
                cy.error("Invalid URL blocklist regex pattern:", TT.url, wT)
              }
          }
          onRemoteConfig(TT) {
            this.onConfig(TT)
          }
          Z(TT) {
            return Fx(this._instance, this.j.length, this.V, Cr, vr, TT)
          }
          triggerStatus(TT) {
            const wT = this.triggerStatusNoSideEffects(TT);
            return this._instance.register_for_session({
              [Nx]: wT
            }), wT
          }
          triggerStatusNoSideEffects(TT) {
            return this.Z(TT)
          }
          isCurrentUrlBlocked() {
            const TT = vy(this._instance);
            if (!TT) return !1;
            try {
              return Rx(TT, this.B, this.U)
            } catch (TT) {
              return !0
            }
          }
          checkUrlBlocklist(TT, wT) {
            const NT = vy(this._instance);
            if (!NT) return;
            if (NT === this.W) return;
            this.W = NT;
            const dT = this.urlBlocked,
              yT = Rx(NT, this.B, this.U);
            dT && yT || (yT && !dT ? TT() : !yT && dT && wT())
          }
          checkUrlTriggerConditions(TT, wT, NT, dT) {
            const yT = vy(this._instance);
            if (!yT) return;
            if (yT === this.W) return;
            this.W = yT;
            const rT = this.urlBlocked,
              xT = Rx(yT, this.B, this.U);
            xT && !rT ? TT() : !xT && rT && wT();
            const YT = this.Z(dT) === mx,
              GT = Rx(yT, this.j, this.H);
            !YT && GT && NT("url", yT)
          }
          stop() {
            this.W = ""
          }
        },
        Xx = class {
          constructor(TT) {
            this._instance = TT, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const TT = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [tr]: TT
            }), TT
          }
          triggerStatusNoSideEffects() {
            let TT = Wx;
            return Sy(this.linkedFlag) && (TT = Bx), this.linkedFlagSeen && (TT = mx), TT
          }
          onConfig(TT, wT) {
            var NT;
            if (this.linkedFlag = (fx(TT) ? Wy(TT.sessionRecording) ? null === (NT = TT.sessionRecording) || void 0 === NT ? void 0 : NT.linkedFlag : null : null == TT ? void 0 : TT.linkedFlag) || null, !Sy(this.linkedFlag) && !this.linkedFlagSeen) {
              const TT = Fy(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                NT = Fy(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((dT, yT) => {
                let rT = !1;
                if (Wy(yT) && TT in yT) {
                  const wT = yT[TT];
                  rT = Dy(wT) ? !0 === wT : NT ? wT === NT : !!wT
                }
                const xT = rT && !this.linkedFlagSeen;
                this.linkedFlagSeen = rT, xT && wT(TT, NT)
              }))
            }
          }
          onRemoteConfig(TT, wT) {
            this.onConfig(TT, wT)
          }
          stop() {
            this.J()
          }
        },
        Ux = class {
          constructor(TT, wT) {
            this._instance = TT, this.K = [], this.V = wT
          }
          onConfig(TT) {
            var wT;
            this.K = (fx(TT) ? Wy(TT.sessionRecording) ? null === (wT = TT.sessionRecording) || void 0 === wT ? void 0 : wT.eventTriggers : [] : null == TT ? void 0 : TT.eventTriggers) || []
          }
          onRemoteConfig(TT) {
            this.onConfig(TT)
          }
          X(TT) {
            return Fx(this._instance, this.K.length, this.V, Or, Jr, TT)
          }
          triggerStatus(TT) {
            const wT = this.triggerStatusNoSideEffects(TT);
            return this._instance.register_for_session({
              [Ir]: wT
            }), wT
          }
          triggerStatusNoSideEffects(TT) {
            return this.X(TT)
          }
          checkEventTriggerConditions(TT, wT, NT) {
            if (0 === this.K.length) return;
            const dT = this.X(NT) === mx,
              yT = this.K.includes(TT);
            !dT && yT && wT("event", TT)
          }
          stop() {}
        },
        lx = class {
          constructor(TT, wT, NT) {
            if (this._instance = TT, this.group = wT, this.Y = new kx(TT, wT.id), this.tt = new Ux(TT, wT.id), this.et = new Xx(TT), wT.conditions.events && wT.conditions.events.length > 0 || wT.conditions.urls && wT.conditions.urls.length > 0 || wT.conditions.flag) {
              const TT = (wT.conditions.events || []).map((TT => TT.name)),
                dT = {
                  urlTriggers: wT.conditions.urls || [],
                  eventTriggers: TT,
                  linkedFlag: wT.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(dT), this.tt.onConfig(dT), this.et.onConfig(dT, NT);
              const yT = [this.tt, this.Y, this.et];
              this.nt = "any" === wT.conditions.matchType ? new Dx(yT) : new Mx(yT)
            } else this.nt = new ux
          }
          triggerStatus(TT) {
            return this.nt.triggerStatus(TT)
          }
          triggerStatusNoSideEffects(TT) {
            return this.nt.triggerStatusNoSideEffects(TT)
          }
          getPendingTriggerConditions(TT) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(TT) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(TT)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(TT)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((TT => {
              let {
                status: wT
              } = TT;
              return wT === Wx
            })).map((TT => {
              let {
                label: wT
              } = TT;
              return wT
            }))
          }
          checkEventTriggerConditions(TT, wT, NT) {
            this.tt.checkEventTriggerConditions(TT, wT, NT)
          }
          checkUrlTriggerConditions(TT, wT, NT, dT) {
            this.Y.checkUrlTriggerConditions(TT, wT, NT, dT)
          }
          activateTrigger(TT, wT) {
            var NT;
            const dT = "url" === TT ? Cr + this.group.id : Or + this.group.id;
            null === (NT = this._instance.persistence) || void 0 === NT || NT.register({
              [dT]: wT
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function bx(TT) {
        if (TT.rrwebError) return hx;
        if (!TT.receivedFlags) return ox;
        if (!TT.isRecordingEnabled) return xx;
        if (TT.urlTriggerMatching.urlBlocked) return Vx;
        const wT = !0 === TT.isSampled,
          NT = new Dx([TT.eventTriggerMatching, TT.urlTriggerMatching, TT.linkedFlagMatching]).triggerStatus(TT.sessionId);
        return wT ? Yx : "trigger_activated" === NT ? Gx : "trigger_pending" === NT ? ox : !1 === TT.isSampled ? xx : Gx
      }

      function gx(TT) {
        if (TT.rrwebError) return hx;
        if (!TT.receivedFlags) return ox;
        if (!TT.isRecordingEnabled) return xx;
        if (TT.urlTriggerMatching.urlBlocked) return Vx;
        const wT = new Mx([TT.eventTriggerMatching, TT.urlTriggerMatching, TT.linkedFlagMatching]).triggerStatus(TT.sessionId),
          NT = wT !== Bx,
          dT = Dy(TT.isSampled);
        return NT && "trigger_pending" === wT ? ox : NT && "trigger_disabled" === wT || dT && !TT.isSampled ? xx : !0 === TT.isSampled ? Yx : Gx
      }

      function ex() {
        const TT = [];
        return function(wT, NT) {
          if (Wy(NT) || hy(NT)) {
            for (; TT.length > 0 && TT[TT.length - 1] !== this;) TT.pop();
            return TT.includes(NT) ? "[Circular]" : (TT.push(NT), NT)
          }
          return NT
        }
      }

      function Lx(TT) {
        try {
          const wT = JSON.stringify(TT, ex());
          return wT ? new Blob([wT]).size : 0
        } catch (TT) {
          return -1
        }
      }

      function Ex(TT) {
        if (Ry(TT)) return 4;
        if (By(TT)) return 0;
        switch (typeof TT) {
          case "string":
            return TT.length + 2;
          case "number":
            return String(TT).length;
          case "boolean":
            return TT ? 4 : 5;
          case "object": {
            if (hy(TT)) {
              let wT = 2;
              for (let NT = 0; TT.length > NT; NT++) {
                NT > 0 && (wT += 1);
                const dT = TT[NT];
                wT += By(dT) || Ry(dT) ? 4 : Ex(dT)
              }
              return wT
            }
            const wT = TT;
            let NT = 2,
              dT = !0;
            for (const TT in wT) {
              if (!{}.hasOwnProperty.call(wT, TT)) continue;
              const yT = wT[TT];
              By(yT) || (dT || (NT += 1), dT = !1, NT += TT.length + 3 + Ex(yT))
            }
            return NT
          }
          default:
            return 0
        }
      }

      function ix(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (TT.size >= wT && TT.data.length > 1) {
          const wT = Math.floor(TT.data.length / 2),
            NT = TT.sizes.slice(0, wT),
            dT = TT.sizes.slice(wT);
          return [ix({
            size: NT.reduce(((TT, wT) => TT + wT), 0),
            data: TT.data.slice(0, wT),
            sizes: NT,
            sessionId: TT.sessionId,
            windowId: TT.windowId
          }), ix({
            size: dT.reduce(((TT, wT) => TT + wT), 0),
            data: TT.data.slice(wT),
            sizes: dT,
            sessionId: TT.sessionId,
            windowId: TT.windowId
          })].flatMap((TT => TT))
        }
        return [TT]
      }
      var cx = Uint8Array,
        Kx = Uint16Array,
        jx = Uint32Array,
        Px = new cx([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        qx = new cx([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        zx = new cx([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        sx = function(TT, wT) {
          for (var NT = new Kx(31), dT = 0; 31 > dT; ++dT) NT[dT] = wT += 1 << TT[dT - 1];
          var yT = new jx(NT[30]);
          for (dT = 1; 30 > dT; ++dT)
            for (var rT = NT[dT]; NT[dT + 1] > rT; ++rT) yT[rT] = rT - NT[dT] << 5 | dT;
          return [NT, yT]
        },
        ax = sx(Px, 2),
        px = ax[1];
      ax[0][28] = 258, px[258] = 28;
      for (var nx = sx(qx, 0)[1], vx = new Kx(32768), Jx = 0; 32768 > Jx; ++Jx) {
        var Ox = (43690 & Jx) >>> 1 | (21845 & Jx) << 1;
        vx[Jx] = ((65280 & (Ox = (61680 & (Ox = (52428 & Ox) >>> 2 | (13107 & Ox) << 2)) >>> 4 | (3855 & Ox) << 4)) >>> 8 | (255 & Ox) << 8) >>> 1
      }
      var Cx = function(TT, wT, NT) {
          for (var dT = TT.length, yT = 0, rT = new Kx(wT); dT > yT; ++yT) ++rT[TT[yT] - 1];
          var xT, YT = new Kx(wT);
          for (yT = 0; wT > yT; ++yT) YT[yT] = YT[yT - 1] + rT[yT - 1] << 1;
          if (NT) {
            xT = new Kx(1 << wT);
            var GT = 15 - wT;
            for (yT = 0; dT > yT; ++yT)
              if (TT[yT])
                for (var oT = yT << 4 | TT[yT], VT = wT - TT[yT], hT = YT[TT[yT] - 1]++ << VT, mT = hT | (1 << VT) - 1; mT >= hT; ++hT) xT[vx[hT] >>> GT] = oT
          } else
            for (xT = new Kx(dT), yT = 0; dT > yT; ++yT) xT[yT] = vx[YT[TT[yT] - 1]++] >>> 15 - TT[yT];
          return xT
        },
        Zx = new cx(288);
      for (Jx = 0; 144 > Jx; ++Jx) Zx[Jx] = 8;
      for (Jx = 144; 256 > Jx; ++Jx) Zx[Jx] = 9;
      for (Jx = 256; 280 > Jx; ++Jx) Zx[Jx] = 7;
      for (Jx = 280; 288 > Jx; ++Jx) Zx[Jx] = 8;
      var Ix = new cx(32);
      for (Jx = 0; 32 > Jx; ++Jx) Ix[Jx] = 5;
      var tx = Cx(Zx, 9, 0),
        Qx = Cx(Ix, 5, 0),
        Hx = function(TT) {
          return (TT / 8 | 0) + (7 & TT && 1)
        },
        TY = function(TT, wT, NT) {
          (null == wT || 0 > wT) && (wT = 0), (null == NT || NT > TT.length) && (NT = TT.length);
          var dT = new(TT instanceof Kx ? Kx : TT instanceof jx ? jx : cx)(NT - wT);
          return dT.set(TT.subarray(wT, NT)), dT
        },
        wY = function(TT, wT, NT) {
          var dT = wT / 8 | 0;
          TT[dT] |= NT <<= 7 & wT, TT[dT + 1] |= NT >>> 8
        },
        NY = function(TT, wT, NT) {
          var dT = wT / 8 | 0;
          TT[dT] |= NT <<= 7 & wT, TT[dT + 1] |= NT >>> 8, TT[dT + 2] |= NT >>> 16
        },
        dY = function(TT, wT) {
          for (var NT = [], dT = 0; TT.length > dT; ++dT) TT[dT] && NT.push({
            s: dT,
            f: TT[dT]
          });
          var yT = NT.length,
            rT = NT.slice();
          if (!yT) return [new cx(0), 0];
          if (1 == yT) {
            var xT = new cx(NT[0].s + 1);
            return xT[NT[0].s] = 1, [xT, 1]
          }
          NT.sort((function(TT, wT) {
            return TT.f - wT.f
          })), NT.push({
            s: -1,
            f: 25001
          });
          var YT = NT[0],
            GT = NT[1],
            oT = 0,
            VT = 1,
            hT = 2;
          for (NT[0] = {
              s: -1,
              f: YT.f + GT.f,
              l: YT,
              r: GT
            }; VT != yT - 1;) YT = NT[NT[hT].f > NT[oT].f ? oT++ : hT++], GT = NT[oT != VT && NT[hT].f > NT[oT].f ? oT++ : hT++], NT[VT++] = {
            s: -1,
            f: YT.f + GT.f,
            l: YT,
            r: GT
          };
          var mT = rT[0].s;
          for (dT = 1; yT > dT; ++dT) rT[dT].s > mT && (mT = rT[dT].s);
          var WT = new Kx(mT + 1),
            BT = yY(NT[VT - 1], WT, 0);
          if (BT > wT) {
            dT = 0;
            var FT = 0,
              RT = BT - wT,
              ST = 1 << RT;
            for (rT.sort((function(TT, wT) {
                return WT[wT.s] - WT[TT.s] || TT.f - wT.f
              })); yT > dT; ++dT) {
              var AT = rT[dT].s;
              if (wT >= WT[AT]) break;
              FT += ST - (1 << BT - WT[AT]), WT[AT] = wT
            }
            for (FT >>>= RT; FT > 0;) {
              var DT = rT[dT].s;
              wT > WT[DT] ? FT -= 1 << wT - WT[DT]++ - 1 : ++dT
            }
            for (; dT >= 0 && FT; --dT) {
              var MT = rT[dT].s;
              WT[MT] == wT && (--WT[MT], ++FT)
            }
            BT = wT
          }
          return [new cx(WT), BT]
        },
        yY = function(TT, wT, NT) {
          return -1 == TT.s ? Math.max(yY(TT.l, wT, NT + 1), yY(TT.r, wT, NT + 1)) : wT[TT.s] = NT
        },
        rY = function(TT) {
          for (var wT = TT.length; wT && !TT[--wT];);
          for (var NT = new Kx(++wT), dT = 0, yT = TT[0], rT = 1, xT = function(TT) {
              NT[dT++] = TT
            }, YT = 1; wT >= YT; ++YT)
            if (TT[YT] == yT && YT != wT) ++rT;
            else {
              if (!yT && rT > 2) {
                for (; rT > 138; rT -= 138) xT(32754);
                rT > 2 && (xT(rT > 10 ? rT - 11 << 5 | 28690 : rT - 3 << 5 | 12305), rT = 0)
              } else if (rT > 3) {
                for (xT(yT), --rT; rT > 6; rT -= 6) xT(8304);
                rT > 2 && (xT(rT - 3 << 5 | 8208), rT = 0)
              }
              for (; rT--;) xT(yT);
              rT = 1, yT = TT[YT]
            } return [NT.subarray(0, dT), wT]
        },
        xY = function(TT, wT) {
          for (var NT = 0, dT = 0; wT.length > dT; ++dT) NT += TT[dT] * wT[dT];
          return NT
        },
        YY = function(TT, wT, NT) {
          var dT = NT.length,
            yT = Hx(wT + 2);
          TT[yT] = 255 & dT, TT[yT + 1] = dT >>> 8, TT[yT + 2] = 255 ^ TT[yT], TT[yT + 3] = 255 ^ TT[yT + 1];
          for (var rT = 0; dT > rT; ++rT) TT[yT + rT + 4] = NT[rT];
          return 8 * (yT + 4 + dT)
        },
        GY = function(TT, wT, NT, dT, yT, rT, xT, YT, GT, oT, VT) {
          wY(wT, VT++, NT), ++yT[256];
          for (var hT = dY(yT, 15), mT = hT[0], WT = hT[1], BT = dY(rT, 15), FT = BT[0], RT = BT[1], ST = rY(mT), AT = ST[0], DT = ST[1], MT = rY(FT), uT = MT[0], fT = MT[1], kT = new Kx(19), XT = 0; AT.length > XT; ++XT) kT[31 & AT[XT]]++;
          for (XT = 0; uT.length > XT; ++XT) kT[31 & uT[XT]]++;
          for (var UT = dY(kT, 7), lT = UT[0], bT = UT[1], gT = 19; gT > 4 && !lT[zx[gT - 1]]; --gT);
          var eT, LT, ET, iT, cT = oT + 5 << 3,
            KT = xY(yT, Zx) + xY(rT, Ix) + xT,
            jT = xY(yT, mT) + xY(rT, FT) + xT + 14 + 3 * gT + xY(kT, lT) + (2 * kT[16] + 3 * kT[17] + 7 * kT[18]);
          if (KT >= cT && jT >= cT) return YY(wT, VT, TT.subarray(GT, GT + oT));
          if (wY(wT, VT, 1 + (KT > jT)), VT += 2, KT > jT) {
            eT = Cx(mT, WT, 0), LT = mT, ET = Cx(FT, RT, 0), iT = FT;
            var PT = Cx(lT, bT, 0);
            for (wY(wT, VT, DT - 257), wY(wT, VT + 5, fT - 1), wY(wT, VT + 10, gT - 4), VT += 14, XT = 0; gT > XT; ++XT) wY(wT, VT + 3 * XT, lT[zx[XT]]);
            VT += 3 * gT;
            for (var qT = [AT, uT], zT = 0; 2 > zT; ++zT) {
              var sT = qT[zT];
              for (XT = 0; sT.length > XT; ++XT) wY(wT, VT, PT[aT = 31 & sT[XT]]), VT += lT[aT], aT > 15 && (wY(wT, VT, sT[XT] >>> 5 & 127), VT += sT[XT] >>> 12)
            }
          } else eT = tx, LT = Zx, ET = Qx, iT = Ix;
          for (XT = 0; YT > XT; ++XT)
            if (dT[XT] > 255) {
              var aT;
              NY(wT, VT, eT[257 + (aT = dT[XT] >>> 18 & 31)]), VT += LT[aT + 257], aT > 7 && (wY(wT, VT, dT[XT] >>> 23 & 31), VT += Px[aT]);
              var pT = 31 & dT[XT];
              NY(wT, VT, ET[pT]), VT += iT[pT], pT > 3 && (NY(wT, VT, dT[XT] >>> 5 & 8191), VT += qx[pT])
            } else NY(wT, VT, eT[dT[XT]]), VT += LT[dT[XT]];
          return NY(wT, VT, eT[256]), VT + LT[256]
        },
        oY = new jx([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        VY = (new cx(0), function() {
          for (var TT = new jx(256), wT = 0; 256 > wT; ++wT) {
            for (var NT = wT, dT = 9; --dT;) NT = (1 & NT && 3988292384) ^ NT >>> 1;
            TT[wT] = NT
          }
          return TT
        }()),
        hY = function(TT, wT, NT) {
          for (; NT; ++wT) TT[wT] = NT, NT >>>= 8
        };

      function mY(TT, wT) {
        var NT = "";
        if (!wT && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(TT);
        for (var dT = 0; TT.length > dT;) {
          var yT = TT[dT++];
          128 > yT || wT ? NT += String.fromCharCode(yT) : 224 > yT ? NT += String.fromCharCode((31 & yT) << 6 | 63 & TT[dT++]) : 240 > yT ? NT += String.fromCharCode((15 & yT) << 12 | (63 & TT[dT++]) << 6 | 63 & TT[dT++]) : (yT = ((15 & yT) << 18 | (63 & TT[dT++]) << 12 | (63 & TT[dT++]) << 6 | 63 & TT[dT++]) - 65536, NT += String.fromCharCode(55296 | yT >> 10, 56320 | 1023 & yT))
        }
        return NT
      }
      var WY = class {
        constructor(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var NT, dT, yT, rT;
          this._rrweb = TT, this.it = wT, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const TT = Date.now(),
              wT = TT - this.ot;
            wT > 0 ? (this.ct = Math.min(this.dt, this.ct + wT / 1e3 * this.ht), this.ot = TT) : this.ot = TT
          }, this.ft = TT => {
            if (!this.rt[TT]) {
              var wT, NT;
              this.rt[TT] = !0;
              const dT = this.vt(TT);
              null === (wT = (NT = this.it).onBlockedNode) || void 0 === wT || wT.call(NT, TT, dT)
            }
          }, this.yt = TT => {
            const wT = this.vt(TT);
            if ("svg" !== (null == wT ? void 0 : wT.nodeName) && wT instanceof Element) {
              const TT = wT.closest("svg");
              if (TT) return [this._rrweb.mirror.getId(TT), TT]
            }
            return [TT, wT]
          }, this.vt = TT => this._rrweb.mirror.YH(TT), this.bt = TT => {
            var wT, NT, dT, yT, rT, xT, YT, GT;
            return (null !== (wT = null === (NT = TT.removes) || void 0 === NT ? void 0 : NT.length) && void 0 !== wT ? wT : 0) + (null !== (dT = null === (yT = TT.attributes) || void 0 === yT ? void 0 : yT.length) && void 0 !== dT ? dT : 0) + (null !== (rT = null === (xT = TT.texts) || void 0 === xT ? void 0 : xT.length) && void 0 !== rT ? rT : 0) + (null !== (YT = null === (GT = TT.adds) || void 0 === GT ? void 0 : GT.length) && void 0 !== YT ? YT : 0)
          }, this.throttleMutations = TT => {
            if (3 !== TT.type || 0 !== TT.data.source) return TT;
            const wT = TT.data,
              NT = this.bt(wT);
            if (wT.attributes) {
              const TT = wT.attributes.length;
              wT.attributes = wT.attributes.filter((TT => {
                const [wT] = this.yt(TT.id);
                return !this.wt.consumeRateLimit(wT) && TT
              }));
              const NT = TT - wT.attributes.length;
              var dT, yT;
              NT > 0 && (null === (dT = (yT = this.it).onDroppedAttributeMutations) || void 0 === dT || dT.call(yT, NT))
            }
            const rT = this.bt(wT);
            if (0 === rT && NT !== rT) return;
            if (this.kt) return TT;
            this.ut();
            const xT = Ex(TT);
            var YT, GT;
            return xT > this.ct ? (null === (YT = (GT = this.it).onDroppedOversizedMutation) || void 0 === YT || YT.call(GT, xT), void this._t()) : (this.ct -= xT, TT)
          }, this._t = () => {
            if (this.St) return;
            const TT = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var TT, wT;
              this.St = void 0, this.st = Date.now(), null === (TT = (wT = this.it).requestFullSnapshot) || void 0 === TT || TT.call(wT)
            }), TT)
          }, this.wt = new fy({
            bucketSize: null !== (NT = this.it.bucketSize) && void 0 !== NT ? NT : 100,
            refillRate: null !== (dT = this.it.refillRate) && void 0 !== dT ? dT : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: cy
          }), this.dt = null !== (yT = this.it.bytesBucketSize) && void 0 !== yT ? yT : 0, this.ht = null !== (rT = this.it.bytesRefillRate) && void 0 !== rT ? rT : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const xT = this.it.resyncIntervalMs;
          this.xt = Ay(xT) && Number.isFinite(xT) && xT > 0 ? xT : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(TT) {
        return 0 > TT ? Math.ceil(TT) : Math.floor(TT)
      }), Number.isInteger || (Number.isInteger = function(TT) {
        return Ay(TT) && isFinite(TT) && Math.floor(TT) === TT
      }), Ny && !By(Ny.crypto) && crypto;
      let BY = null;
      const FY = {
        At() {
          if (!Ry(BY)) return BY;
          if (BY = !0, By(Ny)) BY = !1;
          else try {
            const TT = "__support__";
            FY.$t(TT, "xyz"), '"xyz"' !== FY.Ot(TT) && (BY = !1), FY.Pt(TT)
          } catch (TT) {
            BY = !1
          }
          return BY
        },
        Lt(TT) {
          cy.error("sessionStorage error: ", TT)
        },
        Ot(TT) {
          try {
            return null == Ny ? void 0 : Ny.sessionStorage.getItem(TT)
          } catch (TT) {
            FY.Lt(TT)
          }
          return null
        },
        Dt(TT) {
          try {
            return JSON.parse(FY.Ot(TT)) || null
          } catch (TT) {}
          return null
        },
        $t(TT, wT) {
          try {
            return null == Ny || Ny.sessionStorage.setItem(TT, JSON.stringify(wT)), !0
          } catch (TT) {
            FY.Lt(TT)
          }
          return !1
        },
        Pt(TT) {
          try {
            null == Ny || Ny.sessionStorage.removeItem(TT)
          } catch (TT) {
            FY.Lt(TT)
          }
        }
      };
      Ey.DEBUG = !1, Ey.LIB_VERSION = "1.438.7", Ey.LIB_NAME = "web";
      var RY = Ey,
        SY = class {
          constructor(TT) {
            if (!TT.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = TT.get_property.bind(TT), this.Nt = TT.persistence.set_property.bind(TT.persistence)
          }
          trackSize(TT, wT) {
            this.Nt(Zr, {
              sessionId: TT,
              size: this.currentTrackedSize(TT) + wT
            })
          }
          currentTrackedSize(TT) {
            const wT = this.Ft(Zr);
            return Wy(NT = wT) && Fy(NT.sessionId) && Ay(NT.size) && wT.sessionId === TT ? wT.size : 0;
            var NT
          }
        };

      function AY(TT, wT) {
        return function(TT) {
          let wT = 0;
          for (let NT = 0; TT.length > NT; NT++) wT = (wT << 5) - wT + TT.charCodeAt(NT), wT |= 0;
          return Math.abs(wT)
        }(TT) % 100 < uy(100 * wT, 0, 100, cy)
      }
      const DY = (TT, wT) => {
          if (!(TT => {
              try {
                new RegExp(TT)
              } catch (TT) {
                return !1
              }
              return !0
            })(wT)) return !1;
          try {
            return new RegExp(wT).test(TT)
          } catch (TT) {
            return !1
          }
        },
        MY = TT => TT.toLowerCase(),
        uY = {
          exact: (TT, wT) => wT.some((wT => TT.some((TT => wT === TT)))),
          is_not: (TT, wT) => wT.every((wT => TT.every((TT => wT !== TT)))),
          regex: (TT, wT) => wT.some((wT => TT.some((TT => DY(wT, TT))))),
          not_regex: (TT, wT) => wT.every((wT => TT.every((TT => !DY(wT, TT))))),
          icontains: (TT, wT) => wT.map(MY).some((wT => TT.map(MY).some((TT => wT.includes(TT))))),
          not_icontains: (TT, wT) => wT.map(MY).every((wT => TT.map(MY).every((TT => !wT.includes(TT))))),
          gt: (TT, wT) => wT.some((wT => {
            const NT = parseFloat(wT);
            return !isNaN(NT) && TT.some((TT => NT > parseFloat(TT)))
          })),
          lt: (TT, wT) => wT.some((wT => {
            const NT = parseFloat(wT);
            return !isNaN(NT) && TT.some((TT => NT < parseFloat(TT)))
          }))
        },
        fY = new Set(["is_not", "not_icontains", "not_regex"]);

      function kY(TT, wT, NT) {
        return !TT || 0 === TT.length || TT.every((TT => {
          const dT = "person" === TT.type ? NT : wT,
            yT = null == dT ? void 0 : dT[TT.key],
            rT = TT.operator || "exact";
          if (By(yT) || Ry(yT)) return fY.has(rT);
          const xT = uY[rT];
          return !!xT && !By(TT.value) && !Ry(TT.value) && xT(hy(TT.value) ? TT.value.map(String) : [String(TT.value)], hy(yT) ? yT.map(String) : [String(yT)])
        }))
      }
      const XY = Ky("[SessionRecording]");

      function UY(TT, wT) {
        return wT ? TT : "!" + TT
      }

      function lY(TT, wT) {
        return TT === wT || TT !== "!" + wT && null
      }
      var bY = class {
          constructor(TT, wT, NT, dT, yT, rT, xT) {
            this._instance = TT, this.Y = wT, this.tt = NT, this.et = dT, this.qt = yT, this.jt = rT, this.Bt = xT, this.zt = null, this.Ht = gx
          }
          onRemoteConfig(TT) {
            this.zt = Ay(TT.sampleRate) ? TT.sampleRate : null, "any" === TT.triggerMatchType ? (this.Ut = new Dx([this.tt, this.Y]), this.Ht = bx) : (this.Ut = new Mx([this.tt, this.Y]), this.Ht = gx), this._instance.register_for_session({
              [Tx]: TT.triggerMatchType
            }), this.Y.onConfig(TT), this.tt.onConfig(TT), this.et.onConfig(TT, ((TT, wT) => {
              this.qt("linked_flag_matched", {
                flag: TT,
                variant: wT
              }), this.Bt()
            }))
          }
          getStatus(TT) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: TT.isSampled,
              rrwebError: TT.rrwebError,
              urlTriggerMatching: TT.urlTriggerMatching,
              eventTriggerMatching: TT.eventTriggerMatching,
              linkedFlagMatching: TT.linkedFlagMatching,
              sessionId: TT.sessionId
            })
          }
          getMinimumDuration(TT) {
            const wT = this._instance.get_property("$session_recording_remote_config"),
              NT = null == wT ? void 0 : wT.minimumDurationMilliseconds;
            return Ay(NT) ? NT : null
          }
          checkUrlTriggers(TT, wT, NT, dT) {
            this.Y.checkUrlTriggerConditions(wT, NT, dT, TT)
          }
          setupEventTriggerListeners(TT, wT, NT) {
            if (0 !== this.tt.K.length && Sy(this.Wt)) return this.Wt = TT((TT => {
              try {
                this.tt.checkEventTriggerConditions(TT.event, NT, wT)
              } catch (TT) {
                XY.error("Could not activate event trigger", TT)
              }
            })), this.Wt
          }
          makeSamplingDecisions(TT) {
            var wT;
            const NT = this.zt;
            var dT, yT;
            if (!Ay(NT)) return null === (dT = this._instance.persistence) || void 0 === dT || dT.unregister("$session_is_sampled"), void(null === (yT = this._instance.persistence) || void 0 === yT || yT.unregister("$replay_sample_rate"));
            const rT = this._instance.get_property(nr),
              xT = this._instance.get_property("$replay_sample_rate"),
              YT = lY(rT, TT),
              GT = Ay(xT) && xT !== NT,
              oT = By(xT) && rT === TT,
              VT = GT || oT || !Dy(YT),
              hT = VT ? AY(TT, NT) : YT;
            VT && (hT ? this.qt("sampled") : XY.warn(`Sample rate (${NT}) has determined that this sessionId (${TT}) will not be sent to the server.`)), null === (wT = this._instance.persistence) || void 0 === wT || wT.register({
              $session_is_sampled: UY(TT, hT),
              $replay_sample_rate: Ry(xT) && rT === TT ? null : NT
            })
          }
          ensureSamplingDecision(TT) {
            if (!Ay(this.zt)) return;
            const wT = this._instance.get_property(nr);
            Dy(lY(wT, TT)) || this.makeSamplingDecisions(TT)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var TT, wT, NT, dT, yT;
            null === (TT = this._instance.persistence) || void 0 === TT || TT.unregister("$session_recording_event_trigger_activated_session"), null === (wT = this._instance.persistence) || void 0 === wT || wT.unregister("$session_recording_url_trigger_activated_session"), null === (NT = this._instance.persistence) || void 0 === NT || NT.unregister("$session_is_sampled"), null === (dT = this._instance.persistence) || void 0 === dT || dT.unregister("$replay_sample_rate"), null === (yT = this._instance.persistence) || void 0 === yT || yT.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(TT) {}
          hasPendingTriggers(TT) {
            var wT;
            return (null === (wT = this.Ut) || void 0 === wT ? void 0 : wT.triggerStatus(TT)) === Wx
          }
          getPendingTriggerConditions(TT) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(TT)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(TT)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((TT => {
              let {
                status: wT
              } = TT;
              return wT === Wx
            })).map((TT => {
              let {
                label: wT
              } = TT;
              return wT
            }))
          }
          stop() {
            var TT;
            null === (TT = this.Wt) || void 0 === TT || TT.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        gY = class {
          constructor(TT, wT, NT, dT, yT) {
            this._instance = TT, this.Y = wT, this.qt = NT, this.Vt = dT, this.Bt = yT, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(TT) {
            TT.triggerGroups && 0 !== TT.triggerGroups.length ? (this.Jt(TT.triggerGroups), this._instance.register_for_session({
              [Tx]: "v2_trigger_groups",
              [wx]: TT.triggerGroups.length
            }), this.Y.onConfig(TT)) : XY.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(TT) {
            return function(TT) {
              if (TT.rrwebError) return hx;
              if (!TT.receivedFlags) return ox;
              if (!TT.isRecordingEnabled) return xx;
              if (TT.urlTriggerMatching.urlBlocked) return Vx;
              const wT = TT.triggerGroupMatchers,
                NT = TT.triggerGroupSamplingResults;
              if (0 === wT.length) return xx;
              let dT = !1,
                yT = !1;
              for (const rT of wT) {
                const wT = rT.triggerStatus(TT.sessionId);
                if ("trigger_activated" === wT) {
                  const TT = rT.group.id,
                    wT = NT.get(TT);
                  By(wT) ? cy.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: TT
                  }) : !0 === wT && (yT = !0)
                } else "trigger_pending" === wT && (dT = !0)
              }
              return yT ? Yx : dT ? ox : xx
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: TT.isSampled,
              rrwebError: TT.rrwebError,
              urlTriggerMatching: TT.urlTriggerMatching,
              eventTriggerMatching: TT.eventTriggerMatching,
              linkedFlagMatching: TT.linkedFlagMatching,
              sessionId: TT.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(TT.sessionId)
            })
          }
          getMinimumDuration(TT) {
            let wT = null;
            for (const NT of this.Gt)
              if ("trigger_activated" === NT.triggerStatus(TT)) {
                const TT = NT.group.minDurationMs;
                Ay(TT) && (Ry(wT) || wT > TT) && (wT = TT)
              } return wT
          }
          checkUrlTriggers(TT, wT, NT, dT) {
            this.Y.checkUrlBlocklist(wT, NT);
            for (const yT of this.Gt) yT.checkUrlTriggerConditions(wT, NT, (wT => {
              this.Kt(yT, void 0) && (yT.activateTrigger(wT, TT), this.updateActiveTriggers(TT), this.Bt(wT))
            }), TT)
          }
          setupEventTriggerListeners(TT, wT, NT) {
            return this.Wt = TT((TT => {
              var NT;
              if (this.Zt) return XY.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (NT = this.Wt) || void 0 === NT || NT.call(this), void(this.Wt = void 0);
              try {
                for (const NT of this.Gt) NT.checkEventTriggerConditions(TT.event, (dT => {
                  if (!this.Kt(NT, TT.properties)) return;
                  const yT = (NT.group.conditions.events || []).filter((wT => wT.name === TT.event)),
                    rT = this._instance.get_property(Jy);
                  yT.some((wT => !wT.properties || 0 === wT.properties.length || kY(wT.properties, TT.properties, rT))) && (NT.activateTrigger(dT, wT), this.updateActiveTriggers(wT), this.Bt(dT))
                }), wT)
              } catch (TT) {
                XY.error("Could not activate event trigger for trigger groups", TT)
              }
            })), this.Wt
          }
          makeSamplingDecisions(TT) {
            for (const NT of this.Gt) {
              var wT;
              const dT = NT.group,
                yT = dT.id,
                rT = dT.sampleRate,
                xT = "$posthog_sr_group_sampling_" + yT,
                YT = this._instance.get_property(xT);
              let GT = null,
                oT = !1,
                VT = !1,
                hT = !1;
              if (Wy(YT)) {
                const wT = YT.sessionId,
                  NT = YT.sampleRate,
                  dT = YT.sampled;
                oT = "string" == typeof wT && wT !== TT, VT = Ay(NT) && NT !== rT, GT = wT === TT && Ay(NT) && NT === rT && Dy(dT) ? dT : null
              } else GT = YT === TT || null, oT = "string" == typeof YT && YT !== TT, hT = YT === TT;
              const mT = oT || VT || hT || !Dy(GT),
                WT = mT ? AY(TT + yT, rT) : GT;
              mT && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: yT,
                group_name: dT.name,
                sampleRate: rT,
                isSampled: WT
              }), this.Qt.set(yT, WT), null === (wT = this._instance.persistence) || void 0 === wT || wT.register({
                [xT]: {
                  sessionId: TT,
                  sampleRate: rT,
                  sampled: WT
                }
              })
            }
            this.updateActiveTriggers(TT)
          }
          ensureSamplingDecision(TT) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var TT, wT, NT;
            null === (TT = this._instance.persistence) || void 0 === TT || TT.unregister("$session_is_sampled"), null === (wT = this._instance.persistence) || void 0 === wT || wT.unregister("$replay_sample_rate"), null === (NT = this._instance.persistence) || void 0 === NT || NT.unregister("$session_past_minimum_duration");
            for (const xT of this.Gt) {
              var dT, yT, rT;
              const TT = xT.group.id;
              null === (dT = this._instance.persistence) || void 0 === dT || dT.unregister("$posthog_sr_group_event_trigger_" + TT), null === (yT = this._instance.persistence) || void 0 === yT || yT.unregister("$posthog_sr_group_url_trigger_" + TT), null === (rT = this._instance.persistence) || void 0 === rT || rT.unregister("$posthog_sr_group_sampling_" + TT)
            }
          }
          updateActiveTriggers(TT) {
            const wT = [];
            for (const NT of this.Gt) {
              const dT = NT.group,
                yT = dT.id,
                rT = "trigger_activated" === NT.triggerStatus(TT),
                xT = !0 === this.Qt.get(yT);
              rT && wT.push({
                id: yT,
                name: dT.name,
                matched: !0,
                sampled: xT
              })
            }
            this._instance.register_for_session({
              [Qr]: wT
            })
          }
          hasPendingTriggers(TT) {
            for (const wT of this.Gt)
              if ("trigger_pending" === wT.triggerStatus(TT)) return !0;
            return !1
          }
          getPendingTriggerConditions(TT) {
            return this.Gt.flatMap((wT => "trigger_pending" !== wT.triggerStatusNoSideEffects(TT) ? [] : wT.getPendingTriggerConditions(TT).map((TT => `trigger group "${wT.group.name}": ${TT}`))))
          }
          stop() {
            var TT;
            null === (TT = this.Wt) || void 0 === TT || TT.call(this), this.Wt = void 0, this.Gt.forEach((TT => TT.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(TT, wT) {
            const NT = TT.group.conditions.properties;
            return !NT || 0 === NT.length || kY(NT, wT, this._instance.get_property(Jy))
          }
          Jt(TT) {
            this.Gt.forEach((TT => TT.stop())), this.Gt = [], this.Qt.clear();
            for (const wT of TT) {
              const TT = new lx(this._instance, wT, ((TT, NT) => {
                this.qt("linked_flag_matched", {
                  flag: TT,
                  variant: NT,
                  group_id: wT.id,
                  group_name: wT.name
                }), this.Bt()
              }));
              this.Gt.push(TT)
            }
          }
        };
      const eY = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        LY = 1e5,
        EY = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        iY = [],
        cY = () => !1,
        KY = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        jY = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        PY = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        qY = "Accommodation AdministrativeArea Country Place State".split(" "),
        zY = {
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
            potentialAction: jY,
            publisher: PY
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
            item: iY
          },
          Offer: {
            seller: PY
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
            manufacturer: PY,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: PY,
            areaServed: qY,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: iY
          }
        },
        sY = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), zY.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), zY.Event],
          [PY, zY.Organization],
          [qY, zY.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), zY.Product]
        ];

      function aY(TT, wT) {
        return oy.call(TT, wT) ? TT[wT] : void 0
      }

      function pY(TT) {
        const wT = typeof TT;
        return Ry(TT) || "string" === wT || "number" === wT || "boolean" === wT
      }

      function nY(TT, wT) {
        return wT && function(TT) {
          return Fy(TT) && /^(https?:\/\/|\/|\.\.?\/)/i.test(TT.trim())
        }(TT) ? wT(TT.trim()) || void 0 : TT
      }

      function vY(TT, wT) {
        return hy(TT) && TT.every(pY) ? TT.map((TT => nY(TT, wT))).filter((TT => !By(TT))) : pY(TT) ? nY(TT, wT) : void 0
      }

      function JY(TT, wT) {
        if ("string" != typeof TT) return;
        const NT = TT.trim(),
          dT = NT.indexOf("#"),
          yT = 0 > dT ? NT : NT.slice(dT + 1);
        if (yT && !(0 > dT && (/^[a-z][a-z\d+.-]*:/i.test(NT) || NT.includes("/") || NT.includes("?")))) try {
          return wT(yT) ? yT : void 0
        } catch (TT) {
          return
        }
      }

      function OY(TT) {
        if (oy.call(zY, TT)) return zY[TT];
        for (const [wT, NT] of sY)
          if (wT.includes(TT)) return NT
      }

      function CY(TT, wT, NT) {
        Object.defineProperty(TT, wT, {
          configurable: !0,
          enumerable: !0,
          value: NT,
          writable: !0
        })
      }

      function ZY(TT, wT, NT, dT) {
        if (hy(TT)) {
          const yT = TT.map((TT => ZY(TT, wT, NT, dT))).filter((TT => !By(TT)));
          return yT.length ? yT : void 0
        }
        return IY(TT, wT, NT, dT) || void 0
      }

      function IY(TT, wT, NT, dT) {
        if (!Wy(TT) || ! function(TT) {
            return TT.remainingNodes ? (TT.remainingNodes--, !0) : (TT.exceeded = !0, !1)
          }(NT)) return null;
        const yT = aY(TT, "@type"),
          rT = function(TT) {
            const wT = new Set,
              NT = "string" == typeof TT ? [TT] : hy(TT) ? TT : [],
              dT = [];
            for (const yT of NT) {
              if ("string" != typeof yT) continue;
              const TT = yT.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= TT.length && EY.test(TT) && !wT.has(TT) && (wT.add(TT), dT.push(TT), 20 === dT.length)) break
            }
            return dT
          }(yT),
          xT = rT.filter((TT => !!OY(TT) && (!dT || !dT.length || dT.includes(TT)))),
          YT = {};
        for (const oT of KY) {
          const dT = "@type" === oT ? rT.length ? "string" == typeof yT ? rT[0] : rT : void 0 : "@id" === oT ? JY(aY(TT, oT), wT) : vY(aY(TT, oT), NT.maskUrl);
          By(dT) || CY(YT, oT, dT)
        }
        for (const oT of xT) {
          const dT = OY(oT);
          for (const yT of Object.keys(dT)) {
            const rT = aY(TT, yT),
              xT = dT[yT];
            if (!0 === xT) {
              const TT = vY(rT, NT.maskUrl);
              By(TT) || CY(YT, yT, TT)
            } else {
              const TT = ZY(rT, wT, NT, xT);
              By(TT) || CY(YT, yT, TT)
            }
          }
        }
        const GT = ZY(aY(TT, "@graph"), wT, NT);
        return By(GT) || CY(YT, "@graph", GT), Object.keys(YT).length ? YT : null
      }

      function tY(TT, wT, NT) {
        if (!Wy(TT)) return null;
        const yT = aY(TT, "@context");
        if ("string" != typeof yT || !/^https?:\/\/schema\.org\/?$/.test(yT)) return null;
        const rT = IY(TT, wT, NT);
        return rT ? dT({
          "@context": "https://schema.org"
        }, rT) : null
      }

      function QY(TT) {
        var wT;
        return "SCRIPT" === TT.nodeName && "application/ld+json" === (null === (wT = TT.getAttribute("type")) || void 0 === wT ? void 0 : wT.trim().toLowerCase())
      }

      function HY(TT, wT, NT) {
        if ("string" == typeof wT ? TT.classList.contains(wT) : wT && Array.from(TT.classList).some((TT => (wT.lastIndex = 0, wT.test(TT))))) return !0;
        try {
          return !!NT && TT.matches(NT)
        } catch (TT) {
          return !1
        }
      }

      function TG(TT, wT, NT) {
        for (let dT = TT; dT;) {
          if (HY(dT, wT, NT)) return !0;
          const TT = dT.parentNode;
          dT = dT.parentElement || (TT && TT.nodeType === TT.DOCUMENT_FRAGMENT_NODE ? TT.host : null)
        }
        return !1
      }

      function wG(TT) {
        return QY(TT) ? [TT] : TT.nodeType !== TT.ELEMENT_NODE ? [] : Array.from(TT.querySelectorAll("script")).filter(QY)
      }

      function NG(TT) {
        return Wy(TT) ? TT.network_timing : TT
      }
      const dG = Ky("[SessionRecording]"),
        yG = [1, 2, 3, 4, 5, 6, 7, 12],
        rG = TT => ({
          rrwebMethod: TT,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function xG() {
        var TT;
        return null == Yy || null === (TT = Yy.__PosthogExtensions__) || void 0 === TT ? void 0 : TT.rrweb
      }

      function YG() {
        var TT;
        return null === (TT = xG()) || void 0 === TT ? void 0 : TT.record
      }

      function GG(TT) {
        try {
          return JSON.stringify(TT)
        } catch (wT) {
          if (wT instanceof RangeError) throw wT;
          return JSON.stringify(TT, ex())
        }
      }

      function oG(TT) {
        return mY(function(TT, wT) {
          void 0 === wT && (wT = {});
          var NT = function() {
              var TT = 4294967295;
              return {
                p(wT) {
                  for (var NT = TT, dT = 0; wT.length > dT; ++dT) NT = VY[255 & NT ^ wT[dT]] ^ NT >>> 8;
                  TT = NT
                },
                d: () => 4294967295 ^ TT
              }
            }(),
            dT = TT.length;
          NT.p(TT);
          var yT, rT, xT, YT, GT = (YT = 10 + ((yT = wT).filename && yT.filename.length + 1 || 0), function(TT, wT, NT, dT, yT, rT) {
              var xT = TT.length,
                YT = new cx(dT + xT + 5 * (1 + Math.floor(xT / 7e3)) + 8),
                GT = YT.subarray(dT, YT.length - 8),
                oT = 0;
              if (!wT || 8 > xT)
                for (var VT = 0; xT >= VT; VT += 65535) {
                  var hT = VT + 65535;
                  xT > hT ? oT = YY(GT, oT, TT.subarray(VT, hT)) : (GT[VT] = rT, oT = YY(GT, oT, TT.subarray(VT, xT)))
                } else {
                  for (var mT = oY[wT - 1], WT = mT >>> 13, BT = 8191 & mT, FT = (1 << NT) - 1, RT = new Kx(32768), ST = new Kx(FT + 1), AT = Math.ceil(NT / 3), DT = 2 * AT, MT = function(wT) {
                      return (TT[wT] ^ TT[wT + 1] << AT ^ TT[wT + 2] << DT) & FT
                    }, uT = new jx(25e3), fT = new Kx(288), kT = new Kx(32), XT = 0, UT = 0, lT = (VT = 0, 0), bT = 0, gT = 0; xT > VT; ++VT) {
                    var eT = MT(VT),
                      LT = 32767 & VT,
                      ET = ST[eT];
                    if (RT[LT] = ET, ST[eT] = LT, VT >= bT) {
                      var iT = xT - VT;
                      if ((XT > 7e3 || lT > 24576) && iT > 423) {
                        oT = GY(TT, GT, 0, uT, fT, kT, UT, lT, gT, VT - gT, oT), lT = XT = UT = 0, gT = VT;
                        for (var cT = 0; 286 > cT; ++cT) fT[cT] = 0;
                        for (cT = 0; 30 > cT; ++cT) kT[cT] = 0
                      }
                      var KT = 2,
                        jT = 0,
                        PT = BT,
                        qT = LT - ET & 32767;
                      if (iT > 2 && eT == MT(VT - qT))
                        for (var zT = Math.min(WT, iT) - 1, sT = Math.min(32767, VT), aT = Math.min(258, iT); sT >= qT && --PT && LT != ET;) {
                          if (TT[VT + KT] == TT[VT + KT - qT]) {
                            for (var pT = 0; aT > pT && TT[VT + pT] == TT[VT + pT - qT]; ++pT);
                            if (pT > KT) {
                              if (KT = pT, jT = qT, pT > zT) break;
                              var nT = Math.min(qT, pT - 2),
                                vT = 0;
                              for (cT = 0; nT > cT; ++cT) {
                                var JT = VT - qT + cT + 32768 & 32767,
                                  OT = JT - RT[JT] + 32768 & 32767;
                                OT > vT && (vT = OT, ET = JT)
                              }
                            }
                          }
                          qT += (LT = ET) - (ET = RT[LT]) + 32768 & 32767
                        }
                      if (jT) {
                        uT[lT++] = 268435456 | px[KT] << 18 | nx[jT];
                        var CT = 31 & px[KT],
                          ZT = 31 & nx[jT];
                        UT += Px[CT] + qx[ZT], ++fT[257 + CT], ++kT[ZT], bT = VT + KT, ++XT
                      } else uT[lT++] = TT[VT], ++fT[TT[VT]]
                    }
                  }
                  oT = GY(TT, GT, rT, uT, fT, kT, UT, lT, gT, VT - gT, oT)
                }
              return TY(YT, 0, dT + Hx(oT) + 8)
            }(rT = TT, null == (xT = wT).level ? 6 : xT.level, null == xT.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(rT.length)))) : 12 + xT.mem, YT, 0, !0)),
            oT = GT.length;
          return function(TT, wT) {
            var NT = wT.filename;
            if (TT[0] = 31, TT[1] = 139, TT[2] = 8, TT[8] = 2 > wT.level ? 4 : 9 == wT.level ? 2 : 0, TT[9] = 3, 0 != wT.mtime && hY(TT, 4, Math.floor(new Date(wT.mtime || Date.now()) / 1e3)), NT) {
              TT[3] = 8;
              for (var dT = 0; NT.length >= dT; ++dT) TT[dT + 10] = NT.charCodeAt(dT)
            }
          }(GT, wT), hY(GT, oT - 8, NT.d()), hY(GT, oT - 4, dT), GT
        }(function(TT) {
          var wT = TT.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(TT);
          for (var NT = new cx(TT.length + (TT.length >>> 1)), dT = 0, yT = function(TT) {
              NT[dT++] = TT
            }, rT = 0; wT > rT; ++rT) {
            if (dT + 5 > NT.length) {
              var xT = new cx(dT + 8 + (wT - rT << 1));
              xT.set(NT), NT = xT
            }
            var YT = TT.charCodeAt(rT);
            128 > YT ? yT(YT) : 2048 > YT ? (yT(192 | YT >>> 6), yT(128 | 63 & YT)) : YT > 55295 && 57344 > YT ? (yT(240 | (YT = 65536 + (1047552 & YT) | 1023 & TT.charCodeAt(++rT)) >>> 18), yT(128 | YT >>> 12 & 63), yT(128 | YT >>> 6 & 63), yT(128 | 63 & YT)) : (yT(224 | YT >>> 12), yT(128 | YT >>> 6 & 63), yT(128 | 63 & YT))
          }
          return TY(NT, 0, dT)
        }(GG(TT))), !0)
      }

      function VG(TT) {
        return hG.apply(this, arguments)
      }

      function hG() {
        return hG = rT((function*(TT) {
          const wT = yield function(TT) {
            return ey.apply(this, arguments)
          }(GG(TT), RY.DEBUG, {
            rethrow: !0
          });
          return mY(new Uint8Array(yield wT.arrayBuffer()), !0)
        })), hG.apply(this, arguments)
      }
      let mG, WG;
      const BG = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let FG = !1;

      function RG(TT) {
        var wT;
        return hy(TT) && 0 === TT.length ? (mG = null !== (wT = mG) && void 0 !== wT ? wT : oG([]), mG) : oG(TT)
      }

      function SG(TT) {
        return AG.apply(this, arguments)
      }

      function AG() {
        return (AG = rT((function*(TT) {
          var wT;
          return hy(TT) && 0 === TT.length ? mG || (WG = null !== (wT = WG) && void 0 !== wT ? wT : VG([]).then((TT => (mG = TT, TT))).catch((TT => {
            throw mG = void 0, WG = void 0, TT
          })), WG) : VG(TT)
        }))).apply(this, arguments)
      }

      function DG(TT) {
        return BG && !FG && function(TT) {
          return 2 === TT.type || 3 === TT.type && (0 === TT.data.source || 8 === TT.data.source)
        }(TT)
      }

      function MG(TT) {
        return {
          event: TT,
          size: Ex(TT)
        }
      }

      function uG(TT, wT) {
        return dT(dT({}, TT), {}, {
          data: wT,
          cv: "2024-10"
        })
      }

      function fG(TT, wT) {
        return dT(dT({}, TT), {}, {
          cv: "2024-10",
          data: dT(dT({}, TT.data), wT)
        })
      }

      function kG(TT) {
        try {
          if (2 === TT.type) return MG(uG(TT, oG(TT.data)));
          if (3 === TT.type && 0 === TT.data.source) return MG(fG(TT, {
            texts: RG(TT.data.texts),
            attributes: RG(TT.data.attributes),
            removes: RG(TT.data.removes),
            adds: RG(TT.data.adds)
          }));
          if (3 === TT.type && 8 === TT.data.source) return MG(fG(TT, {
            adds: TT.data.adds ? oG(TT.data.adds) : void 0,
            removes: TT.data.removes ? oG(TT.data.removes) : void 0
          }))
        } catch (TT) {
          dG.warn("could not compress event - will use uncompressed event", TT)
        }
        return {
          event: TT,
          size: Lx(TT)
        }
      }

      function XG() {
        return (XG = rT((function*(TT) {
          try {
            if (2 === TT.type) return MG(uG(TT, yield VG(TT.data)));
            if (3 === TT.type && 0 === TT.data.source) {
              const [wT, NT, dT, yT] = yield Promise.all([SG(TT.data.texts), SG(TT.data.attributes), SG(TT.data.removes), SG(TT.data.adds)]);
              return MG(fG(TT, {
                texts: wT,
                attributes: NT,
                removes: dT,
                adds: yT
              }))
            }
            if (3 === TT.type && 8 === TT.data.source) {
              const [wT, NT] = yield Promise.all([TT.data.adds ? VG(TT.data.adds) : void 0, TT.data.removes ? VG(TT.data.removes) : void 0]);
              return MG(fG(TT, {
                adds: wT,
                removes: NT
              }))
            }
          } catch (wT) {
            return (TT => {
              if (!TT || "object" != typeof TT) return !1;
              const wT = "name" in TT ? String(TT.name) : "";
              return (TT => !(!TT || "object" != typeof TT) && "NotReadableError" === ("name" in TT ? String(TT.name) : ""))(TT) || wT === Xy
            })(wT) && (FG = !0), dG.warn("could not compress event asynchronously - trying synchronous compression", wT), kG(TT)
          }
          return {
            event: TT,
            size: Lx(TT)
          }
        }))).apply(this, arguments)
      }

      function UG(TT, wT) {
        return 5 === TT.type && TT.data.tag === wT
      }

      function lG(TT) {
        return UG(TT, "sessionIdle")
      }

      function bG(TT) {
        return UG(TT, "$session_ending")
      }

      function gG(TT) {
        return UG(TT, "$session_starting")
      }
      var eG = class {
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
          return lY(this._instance.get_property(nr), this.sessionId)
        }
        get zt() {
          var TT;
          const wT = null === (TT = this.ne) || void 0 === TT ? void 0 : TT.sampleRate;
          return Ay(wT) ? wT : null
        }
        get ie() {
          var TT, wT;
          return null !== (TT = null === (wT = this.re) || void 0 === wT ? void 0 : wT.getMinimumDuration(this.sessionId)) && void 0 !== TT ? TT : null
        }
        constructor(TT, wT) {
          this._instance = TT, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (TT, wT, NT) => {
            var dT, yT, rT, xT;
            if (!NT) return;
            if (TT === this.Xt && wT === this.je) return;
            const YT = !NT.noSessionId && (NT.activityTimeout || NT.sessionPastMaximumLength),
              GT = this.Xt,
              oT = this.je;
            var VT;
            if (YT && this.Vt("$session_ending", {
                currentSessionId: GT,
                currentWindowId: oT,
                nextSessionId: TT,
                nextWindowId: wT,
                changeReason: NT,
                lastActivityTimestamp: this.le,
                flushed_size: null === (VT = this.Be) || void 0 === VT ? void 0 : VT.currentTrackedSize(GT)
              }), null === (dT = this._instance.persistence) || void 0 === dT || dT.unregister("$debug_first_full_snapshot_timestamp"), null === (yT = xG()) || void 0 === yT || null === (rT = yT.resetMaxDepthState) || void 0 === rT || rT.call(yT), this.Vt("$session_id_change", {
                sessionId: TT,
                windowId: wT,
                changeReason: NT
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === TT && this.je === wT)) {
              const wT = this.Xt !== TT && !1 !== this.de;
              this.de = "unknown", this.He(wT)
            }
            YT && this.Vt("$session_starting", {
              previousSessionId: GT,
              previousWindowId: oT,
              nextSessionId: TT,
              nextWindowId: wT,
              changeReason: NT,
              lastActivityTimestamp: this.le
            }), null === (xT = this.re) || void 0 === xT || xT.makeSamplingDecisions(TT)
          }, this.Ue = !1, this.We = () => {
            var TT;
            return (null === (TT = this._instance.persistence) || void 0 === TT ? void 0 : TT.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var TT, wT;
            if (0 === this.Rt.data.length) return null;
            const NT = null === (TT = this.Rt.data[0]) || void 0 === TT ? void 0 : TT.timestamp,
              dT = null === (wT = this.Rt.data[this.Rt.data.length - 1]) || void 0 === wT ? void 0 : wT.timestamp;
            return Ay(NT) && Ay(dT) ? dT - NT : null
          }, this.Ge = () => {
            var TT, wT;
            const NT = this.ie;
            if (!Ay(NT)) return !1;
            if (null === (TT = null === (wT = this._instance.config.session_recording) || void 0 === wT ? void 0 : wT.strictMinimumDuration) || void 0 === TT || !TT) {
              const TT = this.Qe;
              return Ay(TT) && TT >= 0 && NT > TT
            }
            if (this.We()) return !1;
            const dT = this.Ve();
            return !!Ry(dT) || NT > dT || (null === (yT = this._instance.persistence) || void 0 === yT || yT.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var yT
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == yy ? void 0 : yy.visibilityState) && ("visible" === yy.visibilityState && (this.Je = !0), this.Vt("window " + yy.visibilityState, {}))
          }, this.Je = null == wT || wT;
          const {
            sessionId: NT,
            windowId: dT,
            sessionStartTimestamp: yT
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = NT, this.je = dT, this._sessionStartTimestamp = yT, this.et = new Xx(this._instance), this.Y = new kx(this._instance), this.tt = new Ux(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || dG.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new SY(this._instance)
        }
        setDocumentWasEverVisible(TT) {
          TT && (this.Je = !0)
        }
        get ln() {
          var TT, wT, NT, dT, yT, rT, xT, YT, GT;
          const oT = null === (TT = this.ne) || void 0 === TT ? void 0 : TT.masking,
            VT = {
              maskAllInputs: null === (wT = this._instance.config.session_recording) || void 0 === wT ? void 0 : wT.maskAllInputs,
              maskTextSelector: null === (NT = this._instance.config.session_recording) || void 0 === NT ? void 0 : NT.maskTextSelector,
              blockSelector: null === (dT = this._instance.config.session_recording) || void 0 === dT ? void 0 : dT.blockSelector,
              maskAllElementAttributes: null === (yT = this._instance.config.session_recording) || void 0 === yT ? void 0 : yT.maskAllElementAttributes
            },
            hT = null !== (rT = null == VT ? void 0 : VT.maskAllInputs) && void 0 !== rT ? rT : null == oT ? void 0 : oT.maskAllInputs,
            mT = null !== (xT = null == VT ? void 0 : VT.maskTextSelector) && void 0 !== xT ? xT : null == oT ? void 0 : oT.maskTextSelector,
            WT = null !== (YT = null == VT ? void 0 : VT.blockSelector) && void 0 !== YT ? YT : null == oT ? void 0 : oT.blockSelector,
            BT = null !== (GT = null == VT ? void 0 : VT.maskAllElementAttributes) && void 0 !== GT ? GT : null == oT ? void 0 : oT.maskAllElementAttributes;
          return By(hT) && By(mT) && By(WT) && By(BT) ? void 0 : {
            maskAllInputs: null == hT || hT,
            maskTextSelector: mT,
            blockSelector: WT,
            maskAllElementAttributes: BT
          }
        }
        un() {
          var TT;
          if (this.xe) return;
          const wT = null === (TT = this.ne) || void 0 === TT ? void 0 : TT.masking;
          if (Sy(wT)) return;
          const NT = this._instance.config.session_recording,
            dT = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((TT => {
              const dT = null == NT ? void 0 : NT[TT],
                yT = wT[TT];
              return !By(dT) && dT !== yT
            }));
          0 !== dT.length && (this.xe = !0, dG.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + dT.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == NT ? void 0 : NT.maskAllInputs,
              maskTextSelector: null == NT ? void 0 : NT.maskTextSelector,
              blockSelector: null == NT ? void 0 : NT.blockSelector,
              maskAllElementAttributes: null == NT ? void 0 : NT.maskAllElementAttributes
            },
            project: wT
          }))
        }
        get cn() {
          var TT;
          return uy(null === (TT = this._instance.config.session_recording.canvasCapture) || void 0 === TT ? void 0 : TT.resolutionScale, .1, 1, Ky("canvas recording resolution scale"), 1)
        }
        get dn() {
          var TT, wT, NT, dT, yT, rT, xT;
          const YT = this._instance.config.session_recording.captureCanvas,
            GT = null === (TT = this.ne) || void 0 === TT ? void 0 : TT.canvasRecording,
            oT = null !== (wT = null !== (NT = null == YT ? void 0 : YT.recordCanvas) && void 0 !== NT ? NT : null == GT ? void 0 : GT.enabled) && void 0 !== wT && wT,
            VT = null !== (dT = null !== (yT = null == YT ? void 0 : YT.canvasFps) && void 0 !== yT ? yT : null == GT ? void 0 : GT.fps) && void 0 !== dT ? dT : 4;
          let hT = null !== (rT = null !== (xT = null == YT ? void 0 : YT.canvasQuality) && void 0 !== xT ? xT : null == GT ? void 0 : GT.quality) && void 0 !== rT ? rT : .4;
          if ("string" == typeof hT) {
            const TT = parseFloat(hT);
            hT = isNaN(TT) ? .4 : TT
          }
          return {
            enabled: oT,
            fps: uy(VT, 0, 12, Ky("canvas recording fps"), 4),
            quality: uy(hT, 0, 1, Ky("canvas recording quality"), .4)
          }
        }
        get hn() {
          var TT;
          const wT = !!(null === (TT = this.ne) || void 0 === TT ? void 0 : TT.consoleLogRecordingEnabled),
            NT = this._instance.config.enable_recording_console_log;
          return null != NT ? NT : wT
        }
        get ih() {
          var TT, wT, NT;
          const dT = null === (TT = this.ne) || void 0 === TT ? void 0 : TT.networkPayloadCapture,
            yT = {
              recordHeaders: null === (wT = this._instance.config.session_recording) || void 0 === wT ? void 0 : wT.recordHeaders,
              recordBody: null === (NT = this._instance.config.session_recording) || void 0 === NT ? void 0 : NT.recordBody
            },
            rT = (null == yT ? void 0 : yT.recordHeaders) || (null == dT ? void 0 : dT.recordHeaders),
            xT = (null == yT ? void 0 : yT.recordBody) || (null == dT ? void 0 : dT.recordBody),
            YT = NG(this._instance.config.capture_performance),
            GT = NG(null == dT ? void 0 : dT.capturePerformance),
            oT = !!(Dy(YT) ? YT : GT);
          return rT || xT || oT ? {
            recordHeaders: rT,
            recordBody: xT,
            recordPerformance: oT
          } : void 0
        }
        vn() {
          var TT, wT;
          const NT = [],
            yT = null === (TT = Yy.__PosthogExtensions__) || void 0 === TT || null === (TT = TT.rrwebPlugins) || void 0 === TT ? void 0 : TT.getRecordConsolePlugin;
          yT && this.hn && NT.push(yT());
          const rT = null === (wT = Yy.__PosthogExtensions__) || void 0 === wT || null === (wT = wT.rrwebPlugins) || void 0 === wT ? void 0 : wT.getRecordNetworkPlugin;
          if (this.ih && my(rT))
            if (!qy.includes(ry.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const TT = my(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              NT.push(rT(dT(dT({}, ((TT, wT, NT) => {
                const yT = {
                    payloadSizeLimitBytes: Nr.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...Nr.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...wT.payloadHostDenyList || [], ...Nr.payloadHostDenyList]
                  },
                  rT = !1 !== TT.session_recording.recordHeaders && wT.recordHeaders,
                  xT = !1 !== TT.session_recording.recordBody && wT.recordBody,
                  YT = !1 !== TT.capture_performance && wT.recordPerformance,
                  GT = (TT => {
                    const wT = wr(TT);
                    return TT => ((null == TT ? void 0 : TT.requestBody) && (TT.requestBody = Gr(TT.requestBody, TT.requestHeaders, wT, "Request")), (null == TT ? void 0 : TT.responseBody) && (TT.responseBody = Gr(TT.responseBody, TT.responseHeaders, wT, "Response")), TT)
                  })(yT),
                  oT = wT => {
                    return GT(((TT, wT, NT) => {
                      var dT;
                      if (null == NT ? void 0 : NT(TT.name)) return;
                      const yT = zy(TT.name);
                      let rT = 0 === wT.indexOf("http") ? null === (dT = zy(wT)) || void 0 === dT ? void 0 : dT.pathname : wT;
                      "/" === rT && (rT = "");
                      const xT = null == yT ? void 0 : yT.pathname.replace(rT || "", "");
                      return yT && xT && Yr.some((TT => 0 === xT.indexOf(TT))) ? void 0 : TT
                    })((xr((dT = wT).requestHeaders), xr(dT.responseHeaders), dT), TT.api_host, NT));
                    var dT
                  },
                  VT = my(TT.session_recording.maskNetworkRequestFn);
                return VT && my(TT.session_recording.maskCapturedNetworkRequestFn) ? cy.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : VT && (TT.session_recording.maskCapturedNetworkRequestFn = wT => {
                  const NT = TT.session_recording.maskNetworkRequestFn({
                    url: wT.name
                  });
                  return !NT && wT.isInitial ? NT : dT(dT({}, wT), {}, {
                    name: null == NT ? void 0 : NT.url
                  })
                }), yT.maskRequestFn = my(TT.session_recording.maskCapturedNetworkRequestFn) ? wT => {
                  var NT, dT;
                  const yT = oT(wT);
                  if (!yT) return;
                  const rT = yT.isInitial ? {
                      name: "",
                      entryType: yT.entryType,
                      startTime: yT.startTime,
                      duration: yT.duration,
                      endTime: yT.endTime,
                      timeOrigin: yT.timeOrigin,
                      timestamp: yT.timestamp,
                      isInitial: !0
                    } : void 0,
                    xT = null === (NT = (dT = TT.session_recording).maskCapturedNetworkRequestFn) || void 0 === NT ? void 0 : NT.call(dT, yT);
                  return Sy(xT) && rT ? (Vr.add(rT), rT) : null != xT ? xT : void 0
                } : TT => function(TT) {
                  if (!By(TT)) return TT.requestBody = or(TT.requestBody, "Request"), TT.responseBody = or(TT.responseBody, "Response"), TT
                }(oT(TT)), dT(dT(dT({}, Nr), yT), {}, {
                  recordHeaders: rT,
                  recordBody: xT,
                  recordPerformance: YT,
                  recordInitialRequests: YT,
                  streamNetworkBody: !0 === TT.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.ih, TT)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else dG.info("NetworkCapture not started because we are on localhost.");
          return NT
        }
        pn(TT) {
          return this._instance.config.disable_capture_url_hashes ? ky(TT) : TT
        }
        mn(TT) {
          const wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ky(TT) : this.pn(TT),
            NT = this._instance.config.mask_personal_data_properties ? [...eY, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(TT, wT) {
            if (!TT || !wT || !wT.length) return TT;
            const NT = TT.split("#"),
              dT = NT[1],
              yT = (NT[0] || "").split("?"),
              rT = yT[1],
              xT = yT[0],
              YT = (rT || "").split("&"),
              GT = [];
            for (let VT = 0; YT.length > VT; VT++) {
              const TT = YT[VT].split("=");
              hy(TT) && (wT.includes(TT[0]) ? GT.push(TT[0] + "=<masked>") : GT.push(YT[VT]))
            }
            let oT = xT;
            return null != rT && (oT += "?" + GT.join("&")), null != dT && (oT += "#" + dT), oT
          }(wT, NT))
        }
        gn(TT) {
          const wT = this._instance.config.session_recording;
          if (wT.maskCapturedNetworkRequestFn) {
            var NT;
            const dT = wT.maskCapturedNetworkRequestFn({
              name: TT
            });
            return null !== (NT = null == dT ? void 0 : dT.name) && void 0 !== NT ? NT : null == dT ? void 0 : dT.url
          }
          if (wT.maskNetworkRequestFn) {
            const NT = wT.maskNetworkRequestFn({
              url: TT
            });
            return null == NT ? void 0 : NT.url
          }
          return TT
        }
        yn(TT) {
          try {
            return TT.rrwebMethod(), !0
          } catch (wT) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: TT.enqueuedAt || Date.now(),
              attempt: TT.attempt + 1,
              rrwebMethod: TT.rrwebMethod
            }) : dG.warn("could not emit queued rrweb event.", wT, TT), !1
          }
        }
        Vt(TT, wT) {
          return this.yn(rG((() => YG().addCustomEvent(TT, wT))))
        }
        bn() {
          var TT;
          return this.ae && !0 === (null === (TT = this._instance.config.session_recording) || void 0 === TT ? void 0 : TT.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(TT) {
          if (!this.bn()) return !1;
          try {
            const wT = YG();
            return !!wT && (wT.addCustomEvent("$json_ld", TT), this.bn())
          } catch (TT) {
            return !1
          }
        }
        kn() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var wT;
            return null === (wT = this._n) || void 0 === wT ? void 0 : wT.scan(TT)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !Ny) return;
            const TT = new URL(Ny.location.href),
              wT = this.mn(TT.origin + TT.pathname + TT.search);
            this.xn !== wT && (this.xn = wT, this.Vt("$url_changed", {
              href: wT
            }))
          } catch (TT) {}
        }
        Cn() {
          if (this.ce.length) {
            const TT = [...this.ce];
            this.ce = [], TT.forEach((TT => {
              Date.now() - TT.enqueuedAt > 2e3 || this.yn(TT)
            }))
          }
        }
        jt() {
          return this.yn(rG((() => YG().takeFullSnapshot())))
        }
        get In() {
          var TT, wT, NT;
          if ((null === (TT = this.re) || void 0 === TT ? void 0 : TT.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var dT;
            const TT = null === (dT = this._instance.config.session_recording) || void 0 === dT ? void 0 : dT.trigger_pending_buffer_interval_millis;
            return Ay(TT) && Number.isFinite(TT) && TT >= 1e3 && 36e5 >= TT ? TT : 6e4
          }
          return null !== (wT = null === (NT = this._instance.config.session_recording) || void 0 === NT ? void 0 : NT.full_snapshot_interval_millis) && void 0 !== wT ? wT : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const TT = this.In;
          TT && (this.Tn = setInterval((() => {
            this.jt()
          }), TT))
        }
        Bt(TT) {
          "event" === TT && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var TT;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (TT = this._n) || void 0 === TT || TT.scan(), clearInterval(this.Tn), dG.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var TT;
          this.Y.urlBlocked && (null === (TT = this._n) || void 0 === TT || TT.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), dG.info("recording resumed"))
        }
        $n(TT, wT) {
          var NT;
          if ("event" === TT && this.Rn(), !this.ue && (null === (NT = this.re) || void 0 === NT ? void 0 : NT.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var dT, yT;
              const NT = "url" === TT ? vr : Jr;
              null === (dT = this._instance.persistence) || void 0 === dT || dT.register({
                [NT]: this.sessionId
              }), null === (yT = this.re) || void 0 === yT || yT.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(TT + "_trigger_matched", {
                ["url" === TT ? "matchedUrl" : "matchedEvent"]: wT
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
          const TT = this._instance.get_property("$session_recording_remote_config");
          if (!TT) return;
          let wT;
          try {
            wT = Wy(TT) ? TT : JSON.parse(TT)
          } catch (TT) {
            return void dG.warn("persisted remote config for session recording is invalid and will be ignored", TT)
          }
          if (!this.isStarted && !this.Ue) {
            var NT;
            const dT = null !== (NT = wT.cache_timestamp) && void 0 !== NT ? NT : Date.now();
            if (Date.now() - dT > 36e5) return void dG.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: dT,
              persistedConfig: TT
            })
          }
          return wT
        }
        On(TT, wT, NT) {
          this._instance.get_property(TT) && (wT(), NT())
        }
        start(TT) {
          var wT, NT;
          const dT = this.ne;
          if (!dT) return void dG.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const TT = !1 !== this.de && !this.we;
            this.Ke(TT ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = TT, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: yT,
            windowId: rT,
            sessionStartTimestamp: xT
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = yT, this.je = rT, this._sessionStartTimestamp = xT, this.Ln(), null === (wT = this._instance.persistence) || void 0 === wT || wT.unregister("$debug_first_full_snapshot_timestamp"), (null == dT ? void 0 : dT.endpoint) && (this.oe = null == dT ? void 0 : dT.endpoint), this.re = 2 === (null == dT ? void 0 : dT.version) && (null == dT ? void 0 : dT.triggerGroups) && dT.triggerGroups.length > 0 ? new gY(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new bY(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(dT), null === (NT = this.Wt) || void 0 === NT || NT.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((TT, wT) => this.$n(TT, wT))), this.On(zr, (() => {
            this.overrideSampling()
          }), (() => {
            var TT;
            return null === (TT = this._instance.persistence) || void 0 === TT ? void 0 : TT.unregister(zr)
          })), this.On(sr, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var TT;
            return null === (TT = this._instance.persistence) || void 0 === TT ? void 0 : TT.unregister(sr)
          })), this.On(pr, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var TT;
            return null === (TT = this._instance.persistence) || void 0 === TT ? void 0 : TT.unregister(pr)
          })), this.On(ar, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var TT;
            return null === (TT = this._instance.persistence) || void 0 === TT ? void 0 : TT.unregister(ar)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (Py(Ny, "beforeunload", this.Ze), Py(Ny, "pagehide", this.en), Py(Ny, "offline", this.nn), Py(Ny, "online", this.rn), Py(yy, "visibilitychange", this.sn), !this.De && my(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && my(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((TT, wT, NT) => {
              var dT;
              null === (dT = this.Ne) || void 0 === dT || dT.call(this), this.Ne = void 0, this.qe(TT, wT, NT)
            }))
          })) : my(this.Yt.on) || dG.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), Sy(this.Le) && (this.Le = this._instance.on("eventCaptured", (TT => {
            try {
              if ("$pageview" === TT.event) {
                const wT = (null == TT ? void 0 : TT.properties.$current_url) ? this.mn(TT.properties.$current_url) : "";
                if (!wT) return;
                this.Vt("$pageview", {
                  href: wT
                })
              }
            } catch (TT) {
              dG.error("Could not add $pageview to rrweb session", TT)
            }
          }))), "active" === this.status && this.qt(TT || "recording_initialized"))
        }
        Fn() {
          var TT, wT, NT, dT, yT, rT;
          null == Ny || Ny.removeEventListener("beforeunload", this.Ze), null == Ny || Ny.removeEventListener("pagehide", this.en), null == Ny || Ny.removeEventListener("offline", this.nn), null == Ny || Ny.removeEventListener("online", this.rn), null == yy || yy.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (TT = this.Le) || void 0 === TT || TT.call(this), this.Le = void 0, null === (wT = this.Wt) || void 0 === wT || wT.call(this), this.Wt = void 0, null === (NT = this.De) || void 0 === NT || NT.call(this), this.De = void 0, null === (dT = this.Fe) || void 0 === dT || dT.call(this), this.Fe = void 0, null === (yT = this.Ne) || void 0 === yT || yT.call(this), this.Ne = void 0, null === (rT = this.re) || void 0 === rT || rT.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var TT, wT;
          null === (TT = this.Bn) || void 0 === TT || TT.stop(), this.ce = [], null === (wT = this._n) || void 0 === wT || wT.stop(), this._n = void 0, this.ae = !1;
          try {
            var NT;
            null === (NT = this.se) || void 0 === NT || NT.call(this)
          } catch (TT) {
            dG.warn("could not stop rrweb", TT)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const TT = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            TT === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), dG.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), dG.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), dG.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(TT) {
          this.Ue = !0, this.le = Date.now();
          try {
            var wT, NT;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (wT = xG()) || void 0 === wT || null === (NT = wT.resetSnapshotCostState) || void 0 === NT || NT.call(wT), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(TT ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(TT) {
          let {
            preserveLogDedup: wT = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !By(TT), this.Hn = TT, By(TT)) return void(wT || (this.Vn = void 0));
          if (this.Ue) return;
          const NT = `${this.sessionId}:${TT}`;
          NT !== this.Vn && (this.Vn = NT, dG.info(`holding buffer: ${TT}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: TT = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, TT && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), dG.info("discarded")
        }
        Qn(TT, wT, NT, dT, yT) {
          if (-1 === NT) return this.me += 1, void dG.warn("could not stringify event - dropping it to keep the rest of the recording");
          const rT = {
            $snapshot_bytes: NT,
            $snapshot_data: wT,
            $session_id: dT,
            $window_id: yT
          };
          "disabled" !== this.status ? (this.Zn(TT, dT), this.Jn(rT)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (TT) {
            this.Se || (this.Se = !0, dG.error("could not track full snapshot cost", TT))
          }
        }
        Xn() {
          var TT, wT;
          const NT = null === (TT = xG()) || void 0 === TT || null === (wT = TT.getLastSnapshotCost) || void 0 === wT ? void 0 : wT.call(TT);
          NT && NT !== this.Wn && (this.Wn = NT, 500 > NT.durationMs || dG.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(NT.durationMs),
            stylesheetMs: Math.round(NT.stylesheetMs),
            nodeCount: NT.nodeCount,
            cssRuleCount: NT.cssRuleCount,
            nonDeferrableCssRuleCount: NT.nonDeferrableCssRuleCount,
            deferredStylesheetCount: NT.deferredStylesheetCount
          }))
        }
        Zn(TT, wT) {
          2 !== TT.type ? 3 === TT.type && (By(this.Te) || this.Te === wT || this.Re === wT || (this.Re = wT, dG.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: wT
          }), this.jt())) : this.Te = wT
        }
        Yn(TT) {
          TT.counted && TT.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), TT.counted = !1, this.Ae = this.Ae.filter((wT => wT !== TT))
        }
        ti(TT, wT, NT) {
          TT.processed || TT.generation !== this.Oe || (TT.processed = !0, this.Qn(TT.event, wT, NT, TT.targetSessionId, TT.targetWindowId))
        }
        ei(TT) {
          try {
            let wT, NT = TT.event;
            if (TT.compressionEnabled) try {
              ({
                event: NT,
                size: wT
              } = kG(TT.event))
            } catch (TT) {
              dG.warn("could not process queued compression event - will use uncompressed event", TT)
            }
            By(wT) && (wT = Lx(TT.event));
            try {
              this.ti(TT, NT, wT)
            } catch (TT) {
              dG.warn("could not capture queued compression event", TT)
            }
          } finally {
            this.Yn(TT)
          }
        }
        Xe() {
          [...this.Ae].forEach((TT => {
            try {
              this.ei(TT)
            } catch (TT) {
              dG.warn("could not drain queued compression event", TT)
            }
          }))
        }
        ni(TT, wT, NT, dT) {
          var yT = this;
          const xT = {
            event: TT,
            compressionEnabled: wT,
            targetSessionId: NT,
            targetWindowId: dT,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(xT), this.$e += 1;
          const YT = (GT = rT((function*() {
            try {
              if (xT.processed) return;
              let NT, dT;
              try {
                const yT = wT ? DG(TT) ? yield function(TT) {
                  return XG.apply(this, arguments)
                }(TT): kG(TT): {
                  event: TT,
                  size: Lx(TT)
                };
                NT = yT.event, dT = yT.size
              } catch (wT) {
                dG.warn("could not process queued compression event - will use uncompressed event", wT), NT = TT, dT = Lx(TT)
              }
              yT.ti(xT, NT, dT)
            } finally {
              yT.Yn(xT)
            }
          })), function() {
            return GT.apply(this, arguments)
          });
          var GT;
          this.jn = this.jn ? this.jn.catch((() => {})).then(YT) : YT()
        }
        onRRwebEmit(TT) {
          var wT, NT, dT, yT, rT, xT, YT, GT, oT, VT, hT, mT;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !TT || !Wy(TT)) return;
          if (4 === TT.type) {
            const wT = this.mn(TT.data.href);
            if (this.xn = wT, !wT) return;
            TT.data.href = wT
          } else this.Sn();
          if (null === (wT = this.re) || void 0 === wT || wT.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((TT, wT) => this.$n(TT, wT))), this.Y.urlBlocked && (5 !== (VT = TT).type || "recording paused" !== VT.data.tag)) return;
          2 === TT.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (hT = this.Bn) || void 0 === hT || hT.reset(), null === (mT = this._instance.persistence) || void 0 === mT || mT.register_once({
            $debug_first_full_snapshot_timestamp: TT.timestamp
          }, void 0));
          const WT = 2 === TT.type && (null === (NT = this.re) || void 0 === NT ? void 0 : NT.hasPendingTriggers(this.sessionId));
          WT && this.ii();
          const BT = this.Bn ? this.Bn.throttleMutations(TT) : TT;
          if (!BT) return void(!0 === this.de && this.he++);
          const FT = function(TT) {
              const wT = TT;
              if (wT && Wy(wT) && 6 === wT.type && Wy(wT.data) && "rrweb/console@1" === wT.data.plugin) {
                wT.data.payload.payload.length > 10 && (wT.data.payload.payload = wT.data.payload.payload.slice(0, 10), wT.data.payload.payload.push("...[truncated]"));
                const NT = [];
                for (let TT = 0; wT.data.payload.payload.length > TT; TT++) NT.push(wT.data.payload.payload[TT] && wT.data.payload.payload[TT].length > 2e3 ? wT.data.payload.payload[TT].slice(0, 2e3) + "...[truncated]" : wT.data.payload.payload[TT]);
                return wT.data.payload.payload = NT, TT
              }
              return TT
            }(BT),
            RT = function(TT) {
              return bG(TT) ? TT.data.payload : null
            }(FT),
            ST = function(TT) {
              return gG(TT) ? TT.data.payload : null
            }(FT),
            AT = function(TT) {
              return lG(TT) ? TT.data.payload : null
            }(FT);
          RT || ST ? (null == RT ? void 0 : RT.lastActivityTimestamp) && (FT.timestamp = RT.lastActivityTimestamp) : (null == AT ? void 0 : AT.sessionId) || this.ri(FT);
          const DT = null !== (dT = null !== (yT = null !== (rT = null == RT ? void 0 : RT.currentSessionId) && void 0 !== rT ? rT : null == ST ? void 0 : ST.nextSessionId) && void 0 !== yT ? yT : null == AT ? void 0 : AT.sessionId) && void 0 !== dT ? dT : this.Xt,
            MT = null !== (xT = null !== (YT = null !== (GT = null == RT ? void 0 : RT.currentWindowId) && void 0 !== GT ? GT : null == ST ? void 0 : ST.nextWindowId) && void 0 !== YT ? YT : null == AT ? void 0 : AT.windowId) && void 0 !== xT ? xT : this.je;
          if (!0 === this.de && ! function(TT) {
              return lG(TT) || bG(TT) || gG(TT)
            }(FT)) return void(function(TT) {
            return 2 === TT.type || 4 === TT.type || 3 === TT.type && 9 !== TT.data.source
          }(FT) && this.he++);
          2 === FT.type && (this.he = 0), AT && (FT.timestamp = AT.lastActivityTimestamp + AT.threshold);
          const uT = this.ae;
          this.ae = !0, WT ? this.kn(!0) : uT || this.kn();
          const fT = null === (oT = this._instance.config.session_recording.compress_events) || void 0 === oT || oT;
          if (5 === FT.type && "$json_ld" === FT.data.tag) {
            let wT;
            try {
              wT = Ny ? this.mn(Ny.location.href) : void 0
            } catch (TT) {}
            FT.data.href = wT
          }
          if (this.$e > 0 || fT && DG(FT)) return void this.ni(FT, fT, DT, MT);
          const {
            event: kT,
            size: XT
          } = fT ? kG(FT) : {
            event: FT,
            size: Lx(FT)
          };
          this.Qn(FT, kT, XT, DT, MT)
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
          }) : xx
        }
        log(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var NT;
          null === (NT = this._instance.sessionRecording) || void 0 === NT || NT.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: wT,
                trace: [],
                payload: [JSON.stringify(TT)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var TT;
          null === (TT = this._instance.persistence) || void 0 === TT || TT.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(TT) {
          this.$n(TT), this.Rn()
        }
        oi() {
          try {
            var TT;
            const wT = null == Ny || null === (TT = Ny.location) || void 0 === TT ? void 0 : TT.href;
            if (!wT) return;
            const NT = this.mn(wT);
            if (!NT) return;
            return new URL(NT).hostname || void 0
          } catch (TT) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((TT => 5 === (null == TT ? void 0 : TT.type) && !bG(TT) && !gG(TT)))
        }
        li() {
          var TT, wT;
          return null !== (TT = null === (wT = this.re) || void 0 === wT ? void 0 : wT.getPendingTriggerConditions(this.sessionId)) && void 0 !== TT ? TT : []
        }
        ui(TT) {
          if ("buffering" !== TT) return By(this.ci) || this._instance.register_for_session({
            [Hr]: []
          }), void(this.ci = void 0);
          const wT = this.li();
          if (0 === wT.length) return By(this.ci) || this._instance.register_for_session({
            [Hr]: []
          }), void(this.ci = void 0);
          const NT = wT.join(", "),
            dT = `${this.sessionId}:${NT}`;
          dT !== this.ci && (this.ci = dT, this._instance.register_for_session({
            [Hr]: wT
          }), dG.info(`buffering: ${NT}`))
        }
        di() {
          var TT;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (TT = this._instance.persistence) || void 0 === TT ? void 0 : TT.hi) && FY.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, FY.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const TT = FY.Dt(this.an);
          FY.Pt(this.an), Wy(TT) && hy(TT.data) && 0 !== TT.data.length && hy(TT.sizes) && TT.sizes.length === TT.data.length && Ay(TT.size) && TT.sessionId === this.Xt && TT.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = TT))
        }
        Ye() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var wT;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (TT && this.fi(), this.Rt);
          const NT = this.Rt;
          null === (wT = this.re) || void 0 === wT || wT.ensureSamplingDecision(this.sessionId);
          const yT = this.Ge(),
            rT = this.status;
          if (this.ui(rT), "buffering" === rT || "paused" === rT || "disabled" === rT || yT) return !TT || "active" !== rT && "sampled" !== rT || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== NT) return this.Rt;
          if (NT.data.length > 0) {
            var xT;
            const TT = this.oi();
            ix(NT).forEach((wT => {
              try {
                var NT;
                null === (NT = this.Be) || void 0 === NT || NT.trackSize(wT.sessionId, wT.size), this.mi(dT(dT(dT(dT({
                  $snapshot_bytes: wT.size,
                  $snapshot_data: wT.data,
                  $session_id: wT.sessionId,
                  $window_id: wT.windowId,
                  $lib: RY.LIB_NAME,
                  $lib_version: RY.LIB_VERSION,
                  $snapshot_host: TT
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (TT) {
                dG.warn("could not capture snapshot chunk - skipping it", TT)
              }
            })), By(this.pi) || (FY.Pt(this.an), this.pi = void 0), null === (xT = this.re) || void 0 === xT || xT.onFlushComplete()
          }
          return this.tn()
        }
        Jn(TT) {
          var wT;
          const NT = 2 + ((null === (wT = this.Rt) || void 0 === wT ? void 0 : wT.data.length) || 0),
            dT = TT.$session_id,
            yT = this.Rt.sessionId !== dT;
          if (yT || !0 !== this.de && !this.ge && this.Rt.size + TT.$snapshot_bytes + NT > 943718.4) {
            const wT = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== wT) return;
            yT && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = dT, this.Rt.windowId = TT.$window_id
          }
          this.ge && (this.be || this.Rt.size + TT.$snapshot_bytes + NT > 943718.4) ? this.be = !0 : (this.Rt.size += TT.$snapshot_bytes, this.Rt.data.push(TT.$snapshot_data), this.Rt.sizes.push(TT.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(TT) {
          this._instance.capture("$snapshot", TT, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var TT, wT;
          const NT = null === (TT = this.Rt) || void 0 === TT ? void 0 : TT.data[(null === (wT = this.Rt) || void 0 === wT ? void 0 : wT.data.length) - 1];
          return NT ? NT.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let TT = -1;
          for (let wT = this.Rt.data.length - 1; wT >= 0; wT--)
            if (4 === this.Rt.data[wT].type) {
              TT = wT;
              break
            } return 0 > TT ? this.tn() : (this.Rt.data = this.Rt.data.slice(TT), this.Rt.sizes = this.Rt.sizes.slice(TT), this.Rt.size = this.Rt.sizes.reduce(((TT, wT) => TT + wT), 0), this.Rt)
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
        qt(TT, wT) {
          this._instance.register_for_session({
            [rx]: TT
          }), dG.info(TT.replace("_", " "), wT), "session_id_changed" !== TT && this.Vt("$recording_started", dT({
            reason: TT
          }, wT))
        }
        gi(TT) {
          var wT;
          return 3 === TT.type && -1 !== yG.indexOf(null === (wT = TT.data) || void 0 === wT ? void 0 : wT.source)
        }
        ri(TT) {
          const wT = this.gi(TT);
          wT || !0 === this.de || TT.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: TT.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: NT,
            sessionId: dT
          } = this.Yt.checkAndGetSessionAndWindowId(!wT, TT.timestamp);
          let yT = !1;
          if (wT && (this.le = TT.timestamp, this.de)) {
            const wT = "unknown" === this.de;
            this.de = !1, wT || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: TT.type
            }), yT = !0)
          }
          const rT = this.Xt !== dT,
            xT = this.je !== NT;
          if (this.je = NT, this.Xt = dT, rT || xT) {
            const TT = rT && !1 !== this.de;
            TT && (this.de = "unknown"), this.He(TT)
          } else if (wT && this.Rn(), yT) {
            var YT;
            const TT = ["sampled", "active"].includes(this.status) || (null === (YT = this.re) || void 0 === YT ? void 0 : YT.hasPendingTriggers(this.sessionId));
            this.he > 0 && TT && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var TT;
          null === (TT = this.re) || void 0 === TT || TT.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var TT;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (TT = this.Be) || void 0 === TT ? void 0 : TT.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [dx]: this.yi,
            [yx]: this._e
          }
        }
        get yi() {
          var TT, wT, NT;
          return !!this.se && (null === (TT = null === (wT = YG()) || void 0 === wT || null === (NT = wT.isRecording) || void 0 === NT ? void 0 : NT.call(wT)) || void 0 === TT || TT)
        }
        Dn() {
          var TT;
          if (this.se) return;
          this._e = !0;
          const wT = {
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
            NT = this._instance.config.session_recording;
          for (const [VT, hT] of Object.entries(NT || {}))
            if (VT in wT)
              if ("maskInputOptions" === VT) wT.maskInputOptions = dT({
                password: !0
              }, hT);
              else if ("sampling" === VT) {
            const TT = null != hT ? hT : {},
              NT = {};
            By(TT.mousemove) || (NT.mousemove = TT.mousemove), By(TT.mouseInteraction) || (NT.mouseInteraction = TT.mouseInteraction), wT.sampling = NT
          } else wT[VT] = hT;
          var yT, rT, xT, YT;
          !0 === (null == NT ? void 0 : NT.captureJsonLd) && !0 !== wT.slimDOMOptions && "all" !== wT.slimDOMOptions && (wT.slimDOMOptions = dT(dT({}, wT.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (wT.recordCanvas = !0, wT.sampling = dT(dT({}, wT.sampling), {}, {
            canvas: this.dn.fps
          }), wT.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, wT.canvasResolutionScale = this.cn, wT.canvasMasking = {
            configured: () => {
              var TT;
              return my(null === (TT = this._instance.config.session_recording) || void 0 === TT || null === (TT = TT.canvasCapture) || void 0 === TT ? void 0 : TT.maskRegionsFn)
            },
            regionsFn: TT => {
              var wT;
              const NT = null === (wT = this._instance.config.session_recording) || void 0 === wT || null === (wT = wT.canvasCapture) || void 0 === wT ? void 0 : wT.maskRegionsFn;
              if (my(NT)) try {
                var dT;
                return null !== (dT = NT(TT)) && void 0 !== dT ? dT : null
              } catch (TT) {
                return this.Ie || (this.Ie = !0, dG.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", TT)), null
              }
            }
          }), this.ln && (wT.maskAllInputs = null === (yT = this.ln.maskAllInputs) || void 0 === yT || yT, wT.maskTextSelector = null !== (rT = this.ln.maskTextSelector) && void 0 !== rT ? rT : void 0, wT.blockSelector = null !== (xT = this.ln.blockSelector) && void 0 !== xT ? xT : void 0, wT.maskAllElementAttributes = null !== (YT = this.ln.maskAllElementAttributes) && void 0 !== YT && YT), wT.maskAllElementAttributes && wT.maskAttributeFn && (wT.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, dG.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const GT = YG();
          if (!GT) return void dG.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (TT = this.Bn) && void 0 !== TT ? TT : new WY(GT, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (TT, wT) => {
              const NT = `Too many mutations on node '${TT}'. Rate limiting. This could be due to SVG animations or something similar`;
              dG.info(NT, {
                node: wT
              }), this.log("[SessionRecording] " + NT, "warn")
            },
            onDroppedAttributeMutations: TT => this.fe += TT,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: TT => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += TT
            },
            requestFullSnapshot: () => this.jt()
          });
          const oT = this.vn();
          if (this.se = GT(dT(dT({
              emit: TT => {
                this.onRRwebEmit(TT)
              },
              plugins: oT,
              errorHandler: (TT, wT) => "rrweb" === wT && (this.Me || (this.Me = !0, dG.error("rrweb internal error - recording will continue but may be incomplete", TT)), !0)
            }, wT), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void dG.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == NT ? void 0 : NT.captureJsonLd) && yy && (null == Ny ? void 0 : Ny.MutationObserver) && !this._n && (this._n = function(TT, wT, NT) {
            const dT = new WeakMap,
              yT = NT.getCaptureState || (() => !0);
            let rT = LY;
            const xT = function(TT, wT) {
                const NT = wT.attributeFilter;
                return wT.maskAllElementAttributes || wT.maskAttributeFn || (null == NT ? void 0 : NT.length) && !NT.includes("id") ? cY : NT => {
                  const dT = TT.getElementById(NT);
                  return !!dT && "SCRIPT" !== dT.nodeName && (!wT.isRecordedElement || wT.isRecordedElement(dT)) && !TG(dT, wT.blockClass, wT.blockSelector)
                }
              }(TT, NT),
              YT = wT => {
                try {
                  const YT = yT();
                  if (!rT || !1 === YT || !wT.isConnected || wT.ownerDocument !== TT || function(TT, wT) {
                      return TG(TT, wT.blockClass, wT.blockSelector) || TG(TT, wT.maskTextClass, wT.maskTextSelector)
                    }(wT, NT)) return;
                  const GT = function(TT) {
                    let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cY,
                      NT = arguments.length > 2 ? arguments[2] : void 0;
                    if (!TT || TT.length > LY) return null;
                    try {
                      const dT = JSON.parse(TT),
                        yT = {
                          maskUrl: NT,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        rT = hy(dT) ? dT.map((TT => tY(TT, wT, yT))) : tY(dT, wT, yT);
                      if (yT.exceeded || Ry(rT) || hy(rT) && (!rT.length || rT.some(Ry))) return null;
                      const xT = JSON.stringify(rT);
                      return xT.length > 2e4 ? null : [rT, xT]
                    } catch (TT) {
                      return null
                    }
                  }(wT.text, xT, NT.maskUrl);
                  if (!GT) return void dT.delete(wT);
                  const [oT, VT] = GT;
                  if (Ry(YT)) return void dT.set(wT, VT);
                  if (dT.get(wT) !== VT) {
                    if (VT.length > rT) return void(rT = 0);
                    NT.emit(oT) && (dT.set(wT, VT), rT -= VT.length)
                  }
                } catch (TT) {
                  return
                }
              };
            try {
              const NT = new wT((TT => {
                try {
                  if (!rT || !1 === yT()) return;
                  const wT = TT => {
                    for (const wT of wG(TT)) YT(wT)
                  };
                  for (const NT of TT)
                    if ("childList" === NT.type) QY(NT.target) && YT(NT.target), NT.addedNodes.forEach(wT);
                    else if ("characterData" === NT.type) {
                    const TT = NT.target.parentNode;
                    TT && QY(TT) && YT(TT)
                  } else "attributes" === NT.type && QY(NT.target) && YT(NT.target)
                } catch (TT) {
                  return
                }
              }));
              return NT.observe(TT, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let wT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  rT && !1 !== yT() && wG(TT.documentElement).forEach((TT => {
                    wT && dT.delete(TT), YT(TT)
                  }))
                },
                stop: () => NT.disconnect()
              }
            } catch (TT) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(yy, Ny.MutationObserver, {
            maskUrl: TT => this.mn(TT),
            attributeFilter: wT.attributeFilter,
            blockClass: wT.blockClass,
            blockSelector: wT.blockSelector,
            isRecordedElement: TT => GT.mirror.getId(TT) > 0,
            maskAllElementAttributes: wT.maskAllElementAttributes,
            maskAttributeFn: wT.maskAttributeFn,
            maskTextClass: wT.maskTextClass,
            maskTextSelector: wT.maskTextSelector,
            getCaptureState: () => {
              var TT;
              return !0 !== (null === (TT = this._instance.config.session_recording) || void 0 === TT ? void 0 : TT.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: TT => this.wn(TT)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = Dy(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: wT,
            activePlugins: oT.map((TT => null == TT ? void 0 : TT.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(TT, wT) {
          return this.Vt(TT, wT)
        }
      };
      Yy.__PosthogExtensions__ = Yy.__PosthogExtensions__ || {}, Yy.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: TT => ({
          name: "rrweb/console@1",
          observer: wy,
          options: TT
        }),
        getRecordNetworkPlugin: TT => ({
          name: "rrweb/network@1",
          observer: qr,
          options: TT
        })
      }, Yy.__PosthogExtensions__.rrweb = {
        record: Pd,
        version: "v2",
        wasMaxDepthReached: () => NN,
        resetMaxDepthState() {
          NN = !1, wN = !1
        },
        getLastSnapshotCost: () => zT,
        getMutationCost: () => dT({}, vT),
        getDeferredStylesheetStats: () => dT({}, JT),
        getDiscardedDurationSamples: () => LT,
        getObserverInitFailures: () => IN.size ? Array.from(IN) : void 0,
        resetSnapshotCostState() {
          KT = 0, jT = 0, PT = 0, eT = 0, LT = 0, qT = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, zT = null, sT = null, aT = [], pT = 0, nT = 0, vT = {
            slowestBatchMs: 0
          }, JT = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, Yy.__PosthogExtensions__.initSessionRecording = (TT, wT) => new eG(TT, wT)
    }()
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);