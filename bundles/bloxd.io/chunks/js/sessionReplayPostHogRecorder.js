export const id = 63;
export const ids = [63];
export const modules = {
  41491: () => {
    ! function() {
      function JJ(ZJ) {
        return (JJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(JJ) {
          return typeof JJ
        } : function(JJ) {
          return JJ && "function" == typeof Symbol && JJ.constructor === Symbol && JJ !== Symbol.prototype ? "symbol" : typeof JJ
        })(ZJ)
      }

      function ZJ(ZJ, cJ, eJ) {
        return (cJ = function(ZJ) {
          var cJ = function(ZJ) {
            if ("object" != JJ(ZJ) || !ZJ) return ZJ;
            var cJ = ZJ[Symbol.toPrimitive];
            if (void 0 !== cJ) {
              var eJ = cJ.call(ZJ, "string");
              if ("object" != JJ(eJ)) return eJ;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ZJ)
          }(ZJ);
          return "symbol" == JJ(cJ) ? cJ : cJ + ""
        }(cJ)) in ZJ ? Object.defineProperty(ZJ, cJ, {
          value: eJ,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ZJ[cJ] = eJ, ZJ
      }

      function cJ(JJ, ZJ) {
        var cJ = Object.keys(JJ);
        if (Object.getOwnPropertySymbols) {
          var eJ = Object.getOwnPropertySymbols(JJ);
          ZJ && (eJ = eJ.filter((function(ZJ) {
            return Object.getOwnPropertyDescriptor(JJ, ZJ).enumerable
          }))), cJ.push.apply(cJ, eJ)
        }
        return cJ
      }

      function eJ(JJ) {
        for (var eJ = 1; arguments.length > eJ; eJ++) {
          var sJ = null != arguments[eJ] ? arguments[eJ] : {};
          eJ % 2 ? cJ(Object(sJ), !0).forEach((function(cJ) {
            ZJ(JJ, cJ, sJ[cJ])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(JJ, Object.getOwnPropertyDescriptors(sJ)) : cJ(Object(sJ)).forEach((function(ZJ) {
            Object.defineProperty(JJ, ZJ, Object.getOwnPropertyDescriptor(sJ, ZJ))
          }))
        }
        return JJ
      }

      function sJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        try {
          var PJ = JJ[nJ](WJ),
            xJ = PJ.value
        } catch (JJ) {
          return void cJ(JJ)
        }
        PJ.done ? ZJ(xJ) : Promise.resolve(xJ).then(eJ, sJ)
      }

      function nJ(JJ) {
        return function() {
          var ZJ = this,
            cJ = arguments;
          return new Promise((function(eJ, nJ) {
            var WJ = JJ.apply(ZJ, cJ);

            function PJ(JJ) {
              sJ(WJ, eJ, nJ, PJ, xJ, "next", JJ)
            }

            function xJ(JJ) {
              sJ(WJ, eJ, nJ, PJ, xJ, "throw", JJ)
            }
            PJ(void 0)
          }))
        }
      }
      const WJ = ["type"];
      var PJ = function(JJ) {
          return JJ[JJ.DomContentLoaded = 0] = "DomContentLoaded", JJ[JJ.Load = 1] = "Load", JJ[JJ.FullSnapshot = 2] = "FullSnapshot", JJ[JJ.IncrementalSnapshot = 3] = "IncrementalSnapshot", JJ[JJ.Meta = 4] = "Meta", JJ[JJ.Custom = 5] = "Custom", JJ[JJ.Plugin = 6] = "Plugin", JJ
        }({}),
        xJ = function(JJ) {
          return JJ[JJ.Mutation = 0] = "Mutation", JJ[JJ.MouseMove = 1] = "MouseMove", JJ[JJ.MouseInteraction = 2] = "MouseInteraction", JJ[JJ.Scroll = 3] = "Scroll", JJ[JJ.ViewportResize = 4] = "ViewportResize", JJ[JJ.Input = 5] = "Input", JJ[JJ.TouchMove = 6] = "TouchMove", JJ[JJ.MediaInteraction = 7] = "MediaInteraction", JJ[JJ.StyleSheetRule = 8] = "StyleSheetRule", JJ[JJ.CanvasMutation = 9] = "CanvasMutation", JJ[JJ.Font = 10] = "Font", JJ[JJ.Log = 11] = "Log", JJ[JJ.Drag = 12] = "Drag", JJ[JJ.StyleDeclaration = 13] = "StyleDeclaration", JJ[JJ.Selection = 14] = "Selection", JJ[JJ.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", JJ[JJ.CustomElement = 16] = "CustomElement", JJ
        }({}),
        FJ = function(JJ) {
          return JJ[JJ.MouseUp = 0] = "MouseUp", JJ[JJ.MouseDown = 1] = "MouseDown", JJ[JJ.Click = 2] = "Click", JJ[JJ.ContextMenu = 3] = "ContextMenu", JJ[JJ.DblClick = 4] = "DblClick", JJ[JJ.Focus = 5] = "Focus", JJ[JJ.Blur = 6] = "Blur", JJ[JJ.TouchStart = 7] = "TouchStart", JJ[JJ.TouchMove_Departed = 8] = "TouchMove_Departed", JJ[JJ.TouchEnd = 9] = "TouchEnd", JJ[JJ.TouchCancel = 10] = "TouchCancel", JJ
        }({}),
        iJ = function(JJ) {
          return JJ[JJ.Mouse = 0] = "Mouse", JJ[JJ.Pen = 1] = "Pen", JJ[JJ.Touch = 2] = "Touch", JJ
        }({}),
        hJ = function(JJ) {
          return JJ[JJ["2D"] = 0] = "2D", JJ[JJ.WebGL = 1] = "WebGL", JJ[JJ.WebGL2 = 2] = "WebGL2", JJ
        }({}),
        SJ = function(JJ) {
          return JJ[JJ.Play = 0] = "Play", JJ[JJ.Pause = 1] = "Pause", JJ[JJ.Seeked = 2] = "Seeked", JJ[JJ.VolumeChange = 3] = "VolumeChange", JJ[JJ.RateChange = 4] = "RateChange", JJ
        }({}),
        RJ = function(JJ) {
          return JJ[JJ.Document = 0] = "Document", JJ[JJ.DocumentType = 1] = "DocumentType", JJ[JJ.Element = 2] = "Element", JJ[JJ.Text = 3] = "Text", JJ[JJ.CDATA = 4] = "CDATA", JJ[JJ.Comment = 5] = "Comment", JJ
        }({});

      function CJ(JJ, ZJ) {
        return -1 !== JJ.indexOf(ZJ)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var tJ = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${tJ.source}`, "i"), new RegExp(tJ.source, "gi"), "0".repeat(32), "0".repeat(16);
      var gJ = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        pJ = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        qJ = {};

      function jJ(JJ) {
        if (qJ[JJ]) return qJ[JJ];
        const ZJ = function(JJ) {
            var ZJ, cJ;
            const eJ = null === (ZJ = globalThis) || void 0 === ZJ || null === (ZJ = ZJ.Zone) || void 0 === ZJ || null === (cJ = ZJ.__symbol__) || void 0 === cJ ? void 0 : cJ.call(ZJ, JJ);
            return eJ && globalThis[eJ] ? globalThis[eJ] : void 0
          }(JJ) || globalThis[JJ],
          cJ = ZJ.prototype,
          eJ = JJ in gJ ? gJ[JJ] : void 0,
          sJ = Boolean(eJ && eJ.every((JJ => {
            var ZJ;
            return Boolean(null === (ZJ = Object.getOwnPropertyDescriptor(cJ, JJ)) || void 0 === ZJ || null === (ZJ = ZJ.get) || void 0 === ZJ ? void 0 : ZJ.toString().includes("[native code]"))
          }))),
          nJ = JJ in pJ ? pJ[JJ] : void 0,
          WJ = Boolean(nJ && nJ.every((JJ => {
            var ZJ;
            return "function" == typeof cJ[JJ] && (null === (ZJ = cJ[JJ]) || void 0 === ZJ ? void 0 : ZJ.toString().includes("[native code]"))
          })));
        if (sJ && WJ) return qJ[JJ] = ZJ.prototype, ZJ.prototype;
        const PJ = document.createElement("iframe");
        PJ.style.display = "none";
        let xJ = !1;
        try {
          document.body.appendChild(PJ);
          const eJ = PJ.contentWindow;
          if (!eJ) return ZJ.prototype;
          const sJ = eJ[JJ].prototype;
          return sJ ? (CJ(FJ = navigator.userAgent, "AppleWebKit") && !CJ(FJ, "Chrome") && (PJ.classList.add("rr-block", "ph-no-capture"), PJ.setAttribute("__rrwebUntaintedPrototype", JJ), xJ = !0), qJ[JJ] = sJ) : cJ
        } catch (JJ) {
          return cJ
        } finally {
          !xJ && PJ.parentNode && document.body.removeChild(PJ)
        }
        var FJ
      }
      var IJ = Object.create(null);

      function wJ(JJ, ZJ, cJ) {
        var eJ;
        const sJ = IJ[JJ],
          nJ = sJ[cJ];
        if (nJ) return nJ.call(ZJ);
        const WJ = jJ(JJ),
          PJ = null === (eJ = Object.getOwnPropertyDescriptor(WJ, cJ)) || void 0 === eJ ? void 0 : eJ.get;
        return PJ ? (sJ[cJ] = PJ, PJ.call(ZJ)) : ZJ[cJ]
      }
      IJ.Node = Object.create(null), IJ.ShadowRoot = Object.create(null), IJ.MutationObserver = Object.create(null), IJ.Element = Object.create(null);
      var LJ, AJ = {};

      function bJ(JJ, ZJ, cJ) {
        const eJ = `${JJ}.${String(cJ)}`;
        if (AJ[eJ]) return AJ[eJ].bind(ZJ);
        const sJ = jJ(JJ)[cJ];
        return "function" != typeof sJ ? ZJ[cJ] : (AJ[eJ] = sJ, sJ.bind(ZJ))
      }

      function EJ() {
        return jJ("MutationObserver").constructor
      }

      function HJ(JJ, ZJ, cJ) {
        try {
          if (!(ZJ in JJ)) return () => {};
          const eJ = JJ[ZJ],
            sJ = {
              next: eJ
            },
            nJ = cJ((function() {
              for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
              return sJ.next.apply(this, ZJ)
            }));
          return "function" == typeof nJ && (nJ.prototype = nJ.prototype || {}, Object.defineProperties(nJ, {
            __rrweb_original__: {
              enumerable: !1,
              value: eJ
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: sJ
            }
          })), JJ[ZJ] = nJ, () => {
            if (JJ[ZJ] === nJ) return void(JJ[ZJ] = sJ.next);
            const cJ = JJ => {
              var ZJ;
              return "function" == typeof JJ ? null !== (ZJ = JJ.__rrweb_layer__) && void 0 !== ZJ ? ZJ : JJ.__posthog_layer__ : void 0
            };
            let eJ = JJ[ZJ],
              WJ = cJ(eJ);
            for (; WJ;) {
              if (WJ.next === nJ) return void(WJ.next = sJ.next);
              eJ = WJ.next, WJ = cJ(eJ)
            }
          }
        } catch (JJ) {
          return () => {}
        }
      }
      var aJ = {
        childNodes: JJ => wJ("Node", JJ, "childNodes"),
        parentNode: JJ => wJ("Node", JJ, "parentNode"),
        parentElement: JJ => wJ("Node", JJ, "parentElement"),
        textContent: JJ => wJ("Node", JJ, "textContent"),
        isConnected(JJ) {
          if (void 0 === LJ) {
            var ZJ;
            const JJ = null === (ZJ = Object.getOwnPropertyDescriptor(jJ("Node"), "isConnected")) || void 0 === ZJ ? void 0 : ZJ.get;
            LJ = (null == JJ ? void 0 : JJ.toString().includes("[native code]")) ? JJ : null
          }
          return null == LJ ? void 0 : LJ.call(JJ)
        },
        contains: (JJ, ZJ) => bJ("Node", JJ, "contains")(ZJ),
        getRootNode: JJ => bJ("Node", JJ, "getRootNode")(),
        host: JJ => JJ && "host" in JJ ? wJ("ShadowRoot", JJ, "host") : null,
        styleSheets: JJ => JJ.styleSheets,
        shadowRoot: JJ => JJ && "shadowRoot" in JJ ? wJ("Element", JJ, "shadowRoot") : null,
        querySelector: (JJ, ZJ) => bJ("Element", JJ, "querySelector")(ZJ),
        querySelectorAll: (JJ, ZJ) => bJ("Element", JJ, "querySelectorAll")(ZJ),
        mutationObserver: EJ,
        patch: HJ
      };

      function vJ() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (JJ) {}
        return Date.now()
      }
      var zJ = 0,
        QJ = 0;

      function VJ() {
        zJ += 1
      }

      function GJ() {
        return zJ
      }

      function kJ(JJ, ZJ) {
        return (ZJ !== zJ || JJ > 6e4) && (QJ += 1, !0)
      }
      var dJ = 0,
        MJ = 0,
        YJ = 0,
        uJ = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        OJ = null,
        KJ = null,
        lJ = [],
        NJ = 0,
        yJ = 0,
        DJ = {
          slowestBatchMs: 0
        },
        BJ = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function rJ(JJ) {
        var ZJ;
        (dJ += 1) > 1 || (uJ = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, lJ = [], NJ = 0, KJ = (ZJ = JJ) && ZJ > 0 ? ZJ : null, MJ = vJ(), YJ = zJ)
      }

      function mJ() {
        return 0 === dJ ? OJ || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (dJ -= 1) > 0 ? uJ : (uJ.durationMs = vJ() - MJ, uJ.deferredStylesheetCount = NJ, BJ.deferredCount += NJ, KJ = null, kJ(uJ.durationMs, YJ) ? uJ : OJ = uJ)
      }

      function fJ(JJ, ZJ, cJ) {
        let eJ = JJ.length;
        if (cJ >= 32) return eJ;
        for (let sJ = 0; JJ.length > sJ; sJ++) {
          const nJ = JJ[sJ];
          try {
            const JJ = nJ.cssRules;
            if (JJ && JJ.length) eJ += fJ(JJ, ZJ, cJ + 1);
            else if (ZJ && nJ.styleSheet) {
              const JJ = nJ.styleSheet;
              if (!ZJ.has(JJ)) {
                ZJ.add(JJ);
                const sJ = JJ.rules || JJ.cssRules;
                sJ && (eJ += fJ(sJ, ZJ, cJ + 1))
              }
            }
          } catch (JJ) {}
        }
        return eJ
      }

      function XJ(JJ) {
        if (0 === dJ) return;
        const ZJ = fJ(JJ, null, 0);
        uJ.cssRuleCount += ZJ, yJ > 0 && (uJ.nonDeferrableCssRuleCount += ZJ)
      }

      function UJ(JJ) {
        yJ += 1;
        try {
          return JJ()
        } finally {
          yJ -= 1
        }
      }

      function TJ(JJ) {
        dJ > 0 && (uJ.stylesheetMs += JJ)
      }

      function oJ(JJ) {
        if (0 === dJ || null === KJ) return !1;
        const ZJ = uJ.cssRuleCount - uJ.nonDeferrableCssRuleCount;
        return ZJ >= KJ || ZJ + function(JJ) {
          try {
            const ZJ = JJ && (JJ.rules || JJ.cssRules);
            if (!ZJ) return 0;
            const cJ = new WeakSet;
            return cJ.add(JJ), fJ(ZJ, cJ, 0)
          } catch (JJ) {
            return 0
          }
        }(JJ) > KJ
      }

      function JZ() {
        const JJ = lJ;
        return lJ = [], JJ
      }

      function ZZ() {
        BJ.failedCount += 1
      }

      function cZ(JJ) {
        JJ > 0 && (BJ.abandonedCount += JJ)
      }

      function eZ(JJ) {
        return eZ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(JJ) {
          return typeof JJ
        } : function(JJ) {
          return JJ && "function" == typeof Symbol && JJ.constructor === Symbol && JJ !== Symbol.prototype ? "symbol" : typeof JJ
        }, eZ(JJ)
      }

      function sZ(JJ, ZJ, cJ) {
        return (ZJ = function(JJ) {
          var ZJ = function(JJ) {
            if ("object" != eZ(JJ) || !JJ) return JJ;
            var ZJ = JJ[Symbol.toPrimitive];
            if (void 0 !== ZJ) {
              var cJ = ZJ.call(JJ, "string");
              if ("object" != eZ(cJ)) return cJ;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(JJ)
          }(JJ);
          return "symbol" == eZ(ZJ) ? ZJ : ZJ + ""
        }(ZJ)) in JJ ? Object.defineProperty(JJ, ZJ, {
          value: cJ,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : JJ[ZJ] = cJ, JJ
      }

      function nZ(JJ) {
        return JJ.nodeType === JJ.ELEMENT_NODE
      }

      function WZ(JJ) {
        const ZJ = JJ && "host" in JJ && "mode" in JJ && aJ.host(JJ) || null;
        return Boolean(ZJ && "shadowRoot" in ZJ && aJ.shadowRoot(ZJ) === JJ)
      }

      function PZ(JJ) {
        return "[object ShadowRoot]" === {}.toString.call(JJ)
      }

      function xZ(JJ) {
        return JJ.includes(" background-clip: text;") && !JJ.includes(" -webkit-background-clip: text;") && (JJ = JJ.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), JJ
      }

      function FZ(JJ) {
        const {
          cssText: ZJ
        } = JJ;
        if (3 > ZJ.split('"').length) return ZJ;
        const cJ = ["@import", `url(${JSON.stringify(JJ.href)})`];
        return "" === JJ.layerName ? cJ.push("layer") : JJ.layerName && cJ.push(`layer(${JJ.layerName})`), JJ.supportsText && cJ.push(`supports(${JJ.supportsText})`), JJ.media.length && cJ.push(JJ.media.mediaText), cJ.join(" ") + ";"
      }
      var iZ = 0;

      function hZ(JJ) {
        const ZJ = 0 === iZ,
          cJ = ZJ ? vJ() : 0;
        iZ += 1;
        try {
          const ZJ = JJ.rules || JJ.cssRules;
          if (!ZJ) return null;
          XJ(ZJ);
          let cJ = JJ.href;
          return !cJ && JJ.ownerNode && (cJ = JJ.ownerNode.baseURI), xZ(Array.from(ZJ, (JJ => SZ(JJ, cJ))).join(""))
        } catch (JJ) {
          return null
        } finally {
          iZ -= 1, ZJ && TJ(vJ() - cJ)
        }
      }

      function SZ(JJ, ZJ) {
        if (CZ(JJ)) {
          let ZJ;
          try {
            ZJ = hZ(JJ.styleSheet) || FZ(JJ)
          } catch (cJ) {
            ZJ = JJ.cssText
          }
          try {
            var cJ;
            if (ZJ && (null === (cJ = JJ.styleSheet) || void 0 === cJ ? void 0 : cJ.href)) return zZ(ZJ, JJ.styleSheet.href)
          } catch (JJ) {}
          return ZJ
        } {
          let cJ = JJ.cssText;
          return tZ(JJ) && JJ.selectorText.includes(":") && (cJ = RZ(cJ)), ZJ ? zZ(cJ, ZJ) : cJ
        }
      }

      function RZ(JJ) {
        return JJ.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function CZ(JJ) {
        return "styleSheet" in JJ
      }

      function tZ(JJ) {
        return "selectorText" in JJ
      }
      var gZ = /^-?[A-Za-z_][\w-]*$/,
        pZ = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var qZ = class {
        constructor() {
          sZ(this, "idNodeMap", new Map), sZ(this, "nodeMetaMap", new WeakMap)
        }
        getId(JJ) {
          var ZJ, cJ;
          return JJ && null !== (ZJ = null === (cJ = this.getMeta(JJ)) || void 0 === cJ ? void 0 : cJ.id) && void 0 !== ZJ ? ZJ : -1
        }
        weJ(JJ) {
          return this.idNodeMap.get(JJ) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(JJ) {
          return this.nodeMetaMap.get(JJ) || null
        }
        removeNodeFromMap(JJ) {
          const ZJ = this.getId(JJ);
          if (this.idNodeMap.delete(ZJ), JJ.childNodes && JJ.childNodes.forEach((JJ => this.removeNodeFromMap(JJ))), nZ(JJ)) {
            const ZJ = aJ.shadowRoot(JJ);
            ZJ && this.removeNodeFromMap(ZJ), "IFRAME" === JJ.nodeName && JJ.contentDocument && this.removeNodeFromMap(JJ.contentDocument)
          }
        }
        has(JJ) {
          return this.idNodeMap.has(JJ)
        }
        hasNode(JJ) {
          return this.nodeMetaMap.has(JJ)
        }
        add(JJ, ZJ) {
          this.idNodeMap.set(ZJ.id, JJ), this.nodeMetaMap.set(JJ, ZJ)
        }
        replace(JJ, ZJ) {
          const cJ = this.weJ(JJ);
          if (cJ) {
            const JJ = this.nodeMetaMap.get(cJ);
            JJ && this.nodeMetaMap.set(ZJ, JJ)
          }
          this.idNodeMap.set(JJ, ZJ)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function jZ(JJ) {
        let {
          element: ZJ,
          maskInputOptions: cJ,
          tagName: eJ,
          type: sJ,
          value: nJ,
          maskInputFn: WJ
        } = JJ, PJ = nJ || "";
        const xJ = sJ && IZ(sJ);
        return (cJ[eJ.toLowerCase()] || xJ && cJ[xJ]) && (PJ = WJ ? WJ(PJ, ZJ) : "*".repeat(PJ.length)), PJ
      }

      function IZ(JJ) {
        return JJ.toLowerCase()
      }
      var wZ = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function LZ(JJ) {
        let {
          element: ZJ,
          name: cJ,
          value: eJ,
          maskAllElementAttributes: sJ,
          maskAttributeFn: nJ,
          isGenerated: WJ = !1
        } = JJ;
        return eJ ? sJ ? WJ && wZ.has(IZ(cJ)) ? eJ : "*".repeat(eJ.length) : nJ ? nJ(cJ, eJ, ZJ) : eJ : eJ
      }
      var AZ = "__rrweb_original__";

      function bZ(JJ) {
        try {
          const ZJ = JJ.type;
          return JJ.hasAttribute("data-rr-is-password") ? "password" : ZJ ? IZ(ZJ) : null
        } catch (JJ) {
          return null
        }
      }
      var EZ = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        HZ = /^(?:[a-z+]+:)?\/\//i,
        aZ = /^www\..*/i,
        vZ = /^(data:)([^,]*),(.*)/i;

      function zZ(JJ, ZJ) {
        return (JJ || "").replace(EZ, ((JJ, cJ, eJ, sJ, nJ, WJ) => {
          const PJ = eJ || nJ || WJ,
            xJ = cJ || sJ || "";
          if (!PJ) return JJ;
          if (HZ.test(PJ) || aZ.test(PJ)) return `url(${xJ}${PJ}${xJ})`;
          if (vZ.test(PJ)) return `url(${xJ}${PJ}${xJ})`;
          if ("/" === PJ[0]) return `url(${xJ}${function(JJ){let ZJ="";return ZJ=JJ.indexOf("//")>-1?JJ.split("/").slice(0,3).join("/"):JJ.split("/")[0],ZJ=ZJ.split("?")[0],ZJ}(ZJ)+PJ}${xJ})`;
          const FJ = ZJ.split("/"),
            iJ = PJ.split("/");
          FJ.pop();
          for (const ZJ of iJ) "." !== ZJ && (".." === ZJ ? FJ.pop() : FJ.push(ZJ));
          return `url(${xJ}${FJ.join("/")}${xJ})`
        }))
      }
      var QZ, VZ, GZ = new Map,
        kZ = 1,
        dZ = new RegExp("[^a-z0-9-_:]");

      function MZ() {
        return kZ++
      }
      var YZ = !1,
        uZ = /^[^ \t\n\r\u000c]+/,
        OZ = /^[, \t\n\r\u000c]+/,
        KZ = new WeakMap;

      function lZ(JJ, ZJ) {
        return ZJ && "" !== ZJ.trim() ? NZ(JJ, ZJ) : ZJ
      }

      function NZ(JJ, ZJ) {
        let cJ = KZ.get(JJ);
        if (cJ || (cJ = JJ.createElement("a"), KZ.set(JJ, cJ)), ZJ) {
          if (ZJ.startsWith("blob:") || ZJ.startsWith("data:")) return ZJ
        } else ZJ = "";
        return cJ.setAttribute("href", ZJ), cJ.href
      }

      function yZ(JJ, ZJ) {
        return (null == ZJ ? void 0 : ZJ.maxBase64ImageLength) ? function(JJ, ZJ) {
          return ZJ && JJ.length > ZJ ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : JJ
        }(JJ, ZJ.maxBase64ImageLength) : JJ
      }

      function DZ(JJ, ZJ, cJ, eJ, sJ, nJ) {
        if (!eJ) return eJ;
        if ("src" === cJ || "href" === cJ && ("use" !== ZJ || "#" !== eJ[0])) {
          if ("link" === ZJ && sJ) {
            var WJ;
            const JJ = null === (WJ = sJ.sheet) || void 0 === WJ ? void 0 : WJ.href;
            if (JJ) return JJ
          }
          const cJ = lZ(JJ, eJ);
          if (cJ.startsWith("data:")) {
            if ("img" === ZJ && sJ) {
              let JJ = cJ;
              return ((null == nJ ? void 0 : nJ.type) || void 0 !== (null == nJ ? void 0 : nJ.quality)) && (JJ = function(JJ, ZJ, cJ, eJ) {
                if (1e5 > ZJ.length) return ZJ;
                if (!JJ.complete || 0 === JJ.naturalWidth) return ZJ;
                if (JJ.naturalWidth > 4096 || JJ.naturalHeight > 4096) return ZJ;
                const sJ = GZ.get(ZJ);
                if (sJ && sJ.type === cJ && sJ.quality === eJ) return sJ.result;
                try {
                  const sJ = document.createElement("canvas");
                  sJ.width = JJ.naturalWidth, sJ.height = JJ.naturalHeight;
                  const nJ = sJ.getContext("2d");
                  if (!nJ) return ZJ;
                  nJ.drawImage(JJ, 0, 0);
                  const WJ = sJ.toDataURL(cJ || "image/webp", null != eJ ? eJ : .4),
                    PJ = ZJ.length > WJ.length ? WJ : ZJ;
                  if (GZ.size >= 10) {
                    const JJ = GZ.keys().next().value;
                    void 0 !== JJ && GZ.delete(JJ)
                  }
                  return GZ.set(ZJ, {
                    type: cJ,
                    quality: eJ,
                    result: PJ
                  }), PJ
                } catch (JJ) {
                  return ZJ
                }
              }(sJ, cJ, nJ.type, nJ.quality)), yZ(JJ, nJ)
            }
            if ("image" === ZJ) return yZ(cJ, nJ)
          }
          return cJ
        }
        if ("xlink:href" === cJ && "#" !== eJ[0]) {
          const cJ = lZ(JJ, eJ);
          return "image" === ZJ && cJ.startsWith("data:") ? yZ(cJ, nJ) : cJ
        }
        return "background" !== cJ || "table" !== ZJ && "td" !== ZJ && "th" !== ZJ ? "srcset" === cJ ? function(JJ, ZJ) {
          if ("" === ZJ.trim()) return ZJ;
          let cJ = 0;

          function eJ(JJ) {
            let eJ;
            const sJ = JJ.exec(ZJ.substring(cJ));
            return sJ ? (eJ = sJ[0], cJ += eJ.length, eJ) : ""
          }
          const sJ = [];
          for (; eJ(OZ), ZJ.length > cJ;) {
            let nJ = eJ(uZ);
            if ("," === nJ.slice(-1)) nJ = lZ(JJ, nJ.substring(0, nJ.length - 1)), sJ.push(nJ);
            else {
              let eJ = "";
              nJ = lZ(JJ, nJ);
              let WJ = !1;
              for (;;) {
                const JJ = ZJ.charAt(cJ);
                if ("" === JJ) {
                  sJ.push((nJ + eJ).trim());
                  break
                }
                if (WJ) ")" === JJ && (WJ = !1);
                else {
                  if ("," === JJ) {
                    cJ += 1, sJ.push((nJ + eJ).trim());
                    break
                  }
                  "(" === JJ && (WJ = !0)
                }
                eJ += JJ, cJ += 1
              }
            }
          }
          return sJ.join(", ")
        }(JJ, eJ) : "style" === cJ ? zZ(eJ, NZ(JJ)) : "object" === ZJ && "data" === cJ ? lZ(JJ, eJ) : eJ : lZ(JJ, eJ)
      }

      function BZ(JJ, ZJ, cJ) {
        return ("video" === JJ || "audio" === JJ) && "autoplay" === IZ(ZJ)
      }

      function rZ(JJ) {
        return "string" == typeof JJ && IZ(JJ).split(/\s+/).includes("stylesheet")
      }

      function mZ(JJ, ZJ, cJ) {
        if (!JJ) return !1;
        if (JJ.nodeType !== JJ.ELEMENT_NODE) return !!cJ && mZ(aJ.parentNode(JJ), ZJ, cJ);
        for (let eJ = JJ.classList.length; eJ--;)
          if (ZJ.test(JJ.classList[eJ])) return !0;
        return !!cJ && mZ(aJ.parentNode(JJ), ZJ, cJ)
      }

      function fZ(JJ, ZJ, cJ, eJ) {
        let sJ;
        if (nZ(JJ)) {
          if (sJ = JJ, !aJ.childNodes(sJ).length) return !1
        } else {
          if (null === aJ.parentElement(JJ)) return !1;
          sJ = aJ.parentElement(JJ)
        }
        try {
          if ("string" == typeof ZJ) {
            if (eJ) {
              if (sJ.closest(`.${ZJ}`)) return !0
            } else if (sJ.classList.contains(ZJ)) return !0
          } else if (mZ(sJ, ZJ, eJ)) return !0;
          if (cJ)
            if (eJ) {
              if (sJ.closest(cJ)) return !0
            } else if (sJ.matches(cJ)) return !0
        } catch (JJ) {}
        return !1
      }

      function XZ(JJ, ZJ, cJ) {
        const eJ = JJ.removeEventListener;
        "function" == typeof eJ && eJ.call(JJ, ZJ, cJ)
      }
      var UZ = new Map;

      function TZ(JJ, ZJ) {
        return Array.from(JJ.styleSheets).find((JJ => JJ.href === ZJ))
      }

      function oZ(JJ) {
        return null == JJ ? "" : JJ.toLowerCase()
      }
      var Jc = !1,
        Zc = !1;

      function cc(JJ, ZJ) {
        const {
          doc: cJ,
          mirror: eJ,
          blockClass: sJ,
          blockSelector: nJ,
          maskTextClass: WJ,
          maskTextSelector: PJ,
          skipChild: xJ = !1,
          inlineStylesheet: FJ = !0,
          maskInputOptions: iJ = {},
          maskTextFn: hJ,
          maskInputFn: SJ,
          maskAllElementAttributes: CJ = !1,
          maskAttributeFn: tJ,
          slimDOMOptions: gJ,
          dataURLOptions: pJ = {},
          inlineImages: qJ = !1,
          recordCanvas: jJ = !1,
          canvasMaskingConfigured: IJ,
          onSerialize: wJ,
          onIframeLoad: LJ,
          iframeLoadTimeout: AJ = 5e3,
          onIframeListenerRegistered: bJ,
          onStylesheetLoad: EJ,
          stylesheetLoadTimeout: HJ = 5e3,
          keepIframeSrcFn: vJ = () => !1,
          newlyAddedElement: zJ = !1,
          depth: QJ = 0,
          maxDepth: VJ = 50
        } = ZJ;
        let {
          needsMask: GJ
        } = ZJ, {
          preserveWhiteSpace: kJ = !0
        } = ZJ;
        if (QJ >= VJ) return Zc = !0, Jc || (Jc = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${VJ}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        GJ || (GJ = fZ(JJ, WJ, PJ, void 0 === GJ)), dJ > 0 && (uJ.nodeCount += 1);
        const MJ = function(JJ, ZJ) {
          const {
            doc: cJ,
            mirror: eJ,
            blockClass: sJ,
            blockSelector: nJ,
            needsMask: WJ,
            inlineStylesheet: PJ,
            maskInputOptions: xJ = {},
            maskTextFn: FJ,
            maskInputFn: iJ,
            maskAllElementAttributes: hJ = !1,
            maskAttributeFn: SJ,
            dataURLOptions: CJ = {},
            inlineImages: tJ,
            recordCanvas: gJ,
            canvasMaskingConfigured: pJ,
            keepIframeSrcFn: qJ,
            newlyAddedElement: jJ = !1
          } = ZJ, IJ = function(JJ, ZJ) {
            if (!ZJ.hasNode(JJ)) return;
            const cJ = ZJ.getId(JJ);
            return 1 === cJ ? void 0 : cJ
          }(cJ, eJ);
          switch (JJ.nodeType) {
            case JJ.DOCUMENT_NODE:
              return "CSS1Compat" !== JJ.compatMode ? {
                type: RJ.Document,
                childNodes: [],
                compatMode: JJ.compatMode
              } : {
                type: RJ.Document,
                childNodes: []
              };
            case JJ.DOCUMENT_TYPE_NODE:
              return {
                type: RJ.DocumentType, name: JJ.name, publicId: JJ.publicId, systemId: JJ.systemId, rootId: IJ
              };
            case JJ.ELEMENT_NODE:
              return function(JJ, ZJ) {
                const {
                  doc: cJ,
                  blockClass: eJ,
                  blockSelector: sJ,
                  inlineStylesheet: nJ,
                  maskInputOptions: WJ = {},
                  maskInputFn: PJ,
                  maskAllElementAttributes: xJ = !1,
                  maskAttributeFn: FJ,
                  dataURLOptions: iJ = {},
                  inlineImages: hJ,
                  recordCanvas: SJ,
                  canvasMaskingConfigured: CJ,
                  keepIframeSrcFn: tJ,
                  newlyAddedElement: gJ = !1,
                  rootId: pJ
                } = ZJ, qJ = function(JJ, ZJ, cJ) {
                  try {
                    if ("string" == typeof ZJ) {
                      if (JJ.classList.contains(ZJ)) return !0
                    } else
                      for (let cJ = JJ.classList.length; cJ--;)
                        if (ZJ.test(JJ.classList[cJ])) return !0;
                    if (cJ) return JJ.matches(cJ)
                  } catch (JJ) {}
                  return !1
                }(JJ, eJ, sJ), jJ = function(JJ) {
                  if (JJ instanceof HTMLFormElement) return "form";
                  const ZJ = IZ(JJ.tagName);
                  return dZ.test(ZJ) ? "div" : ZJ
                }(JJ), IJ = new Set;
                let wJ = {};
                const LJ = JJ.attributes.length;
                for (let RJ = 0; LJ > RJ; RJ++) {
                  const ZJ = JJ.attributes[RJ];
                  BZ(jJ, ZJ.name) || (wJ[ZJ.name] = DZ(cJ, jJ, IZ(ZJ.name), ZJ.value, JJ, iJ))
                }
                if ("link" === jJ && nJ && !qJ && rZ(wJ.rel)) {
                  let ZJ = JJ.sheet;
                  if (!ZJ) {
                    const eJ = function(JJ) {
                      return JJ.href
                    }(JJ);
                    eJ && (ZJ = TZ(cJ, eJ), !ZJ && eJ.includes(".css")) && (ZJ = TZ(cJ, window.location.origin + "/" + eJ.replace(window.location.href, "")))
                  }
                  let eJ = null;
                  ZJ && (oJ(ZJ) ? dJ > 0 && (lJ.push(JJ), NJ += 1) : eJ = hZ(ZJ)), eJ && (delete wJ.rel, delete wJ.href, wJ._cssText = eJ)
                }
                var AJ;
                if ("style" === jJ && JJ.sheet && !(JJ.innerText || aJ.textContent(JJ) || "").trim().length) {
                  const ZJ = UJ((() => hZ(JJ.sheet)));
                  ZJ && (wJ._cssText = ZJ)
                }
                if ("input" === jJ || "textarea" === jJ || "select" === jJ) {
                  const ZJ = JJ.value,
                    cJ = JJ.checked;
                  "radio" !== wJ.type && "checkbox" !== wJ.type && "submit" !== wJ.type && "button" !== wJ.type && ZJ ? wJ.value = jZ({
                    element: JJ,
                    type: bZ(JJ),
                    tagName: jJ,
                    value: ZJ,
                    maskInputOptions: WJ,
                    maskInputFn: PJ
                  }) : cJ && (wJ.checked = cJ)
                }
                if ("option" === jJ && (JJ.selected && !WJ.select ? wJ.selected = !0 : delete wJ.selected), "dialog" === jJ && JJ.open) {
                  try {
                    wJ.rr_open_mode = JJ.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (JJ) {
                    wJ.rr_open_mode = "modal", wJ.ph_rr_could_not_detect_modal = !0
                  }
                  IJ.add("rr_open_mode")
                }
                if ("canvas" === jJ && SJ && !(null == CJ ? void 0 : CJ())) try {
                  if ("2d" === JJ.__context)(function(JJ) {
                    const ZJ = JJ.getContext("2d");
                    if (!ZJ) return !0;
                    for (let cJ = 0; JJ.width > cJ; cJ += 50)
                      for (let eJ = 0; JJ.height > eJ; eJ += 50) {
                        const sJ = ZJ.getImageData,
                          nJ = AZ in sJ ? sJ[AZ] : sJ;
                        let WJ;
                        try {
                          WJ = nJ.call(ZJ, cJ, eJ, Math.min(50, JJ.width - cJ), Math.min(50, JJ.height - eJ))
                        } catch (JJ) {
                          return !1
                        }
                        if (new Uint32Array(WJ.data.buffer).some((JJ => 0 !== JJ))) return !1
                      }
                    return !0
                  })(JJ) || (wJ.rr_dataURL = JJ.toDataURL(iJ.type, iJ.quality));
                  else if (!("__context" in JJ)) {
                    const ZJ = JJ.toDataURL(iJ.type, iJ.quality),
                      eJ = cJ.createElement("canvas");
                    eJ.width = JJ.width, eJ.height = JJ.height, ZJ !== eJ.toDataURL(iJ.type, iJ.quality) && (wJ.rr_dataURL = ZJ)
                  }
                } catch (JJ) {
                  "SecurityError" === (null == (AJ = JJ) ? void 0 : AJ.name) ? YZ || (YZ = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", AJ)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", AJ)
                }
                let bJ, EJ = !1;
                if ("img" === jJ && hJ) {
                  QZ || (QZ = cJ.createElement("canvas"), VZ = QZ.getContext("2d"));
                  const ZJ = JJ,
                    eJ = ZJ.currentSrc || ZJ.getAttribute("src") || "<unknown-src>",
                    sJ = ZJ.crossOrigin,
                    nJ = (ZJ, cJ) => EJ ? LZ({
                      element: JJ,
                      name: ZJ,
                      value: cJ,
                      maskAllElementAttributes: xJ,
                      maskAttributeFn: FJ
                    }) : cJ,
                    WJ = () => {
                      XZ(ZJ, "load", WJ);
                      try {
                        QZ.width = ZJ.naturalWidth, QZ.height = ZJ.naturalHeight, VZ.drawImage(ZJ, 0, 0);
                        const JJ = QZ.toDataURL(iJ.type, iJ.quality);
                        wJ.rr_dataURL = nJ("rr_dataURL", JJ)
                      } catch (JJ) {
                        if ("anonymous" !== ZJ.crossOrigin) return ZJ.crossOrigin = "anonymous", void(ZJ.complete && 0 !== ZJ.naturalWidth ? WJ() : ZJ.addEventListener("load", WJ));
                        console.warn(`Cannot inline img src=${eJ}! Error: ${JJ}`)
                      }
                      "anonymous" === ZJ.crossOrigin && (sJ ? wJ.crossOrigin = nJ("crossOrigin", sJ) : ZJ.removeAttribute("crossorigin"))
                    };
                  ZJ.complete && 0 !== ZJ.naturalWidth ? WJ() : ZJ.addEventListener("load", WJ)
                }
                if ("audio" === jJ || "video" === jJ) {
                  const ZJ = wJ;
                  ZJ.rr_mediaState = JJ.paused ? "paused" : "played", IJ.add("rr_mediaState"), ZJ.rr_mediaCurrentTime = JJ.currentTime, ZJ.rr_mediaPlaybackRate = JJ.playbackRate, ZJ.rr_mediaMuted = JJ.muted, ZJ.rr_mediaLoop = JJ.loop, ZJ.rr_mediaVolume = JJ.volume
                }
                if (gJ || (JJ.scrollLeft && (wJ.rr_scrollLeft = JJ.scrollLeft), JJ.scrollTop && (wJ.rr_scrollTop = JJ.scrollTop)), qJ) {
                  var HJ, vJ, zJ;
                  const {
                    width: ZJ,
                    height: eJ,
                    left: sJ,
                    top: nJ
                  } = JJ.getBoundingClientRect(), WJ = null === (HJ = cJ.defaultView) || void 0 === HJ ? void 0 : HJ.getComputedStyle(JJ);
                  wJ = {
                    class: wJ.class,
                    rr_width: `${ZJ}px`,
                    rr_height: `${eJ}px`,
                    rr_left: `${Math.floor(sJ+((null===(vJ=cJ.defaultView)||void 0===vJ?void 0:vJ.scrollX)||0))}px`,
                    rr_top: `${Math.floor(nJ+((null===(zJ=cJ.defaultView)||void 0===zJ?void 0:zJ.scrollY)||0))}px`
                  }, IJ.add("rr_width"), IJ.add("rr_height"), IJ.add("rr_left"), IJ.add("rr_top"), WJ && (wJ.rr_position = WJ.position || "static", IJ.add("rr_position"), WJ.transform && "none" !== WJ.transform && (wJ.rr_transform = WJ.transform, IJ.add("rr_transform")), WJ.display && WJ.display.startsWith("inline") && (wJ.rr_display = WJ.display, IJ.add("rr_display")))
                }
                if ("iframe" !== jJ || tJ(wJ.src) || (JJ.contentDocument || (wJ.rr_src = wJ.src), delete wJ.src), xJ || FJ)
                  for (const [RJ, aJ] of Object.entries(wJ)) "string" != typeof aJ && null !== aJ || (wJ[RJ] = LZ({
                    element: JJ,
                    name: RJ,
                    value: aJ,
                    maskAllElementAttributes: xJ,
                    maskAttributeFn: FJ,
                    isGenerated: IJ.has(RJ)
                  }));
                EJ = !0;
                try {
                  customElements.get(jJ) && (bJ = !0)
                } catch (JJ) {}
                return {
                  type: RJ.Element,
                  tagName: jJ,
                  attributes: wJ,
                  childNodes: [],
                  isSVG: (QJ = JJ, Boolean("svg" === QJ.tagName || QJ.ownerSVGElement) || void 0),
                  needBlock: qJ,
                  rootId: pJ,
                  isCustom: bJ
                };
                var QJ
              }(JJ, {
                doc: cJ,
                blockClass: sJ,
                blockSelector: nJ,
                inlineStylesheet: PJ,
                maskInputOptions: xJ,
                maskInputFn: iJ,
                maskAllElementAttributes: hJ,
                maskAttributeFn: SJ,
                dataURLOptions: CJ,
                inlineImages: tJ,
                recordCanvas: gJ,
                canvasMaskingConfigured: pJ,
                keepIframeSrcFn: qJ,
                newlyAddedElement: jJ,
                rootId: IJ
              });
            case JJ.TEXT_NODE:
              return function(JJ, ZJ) {
                const {
                  needsMask: cJ,
                  maskTextFn: eJ,
                  rootId: sJ
                } = ZJ, nJ = aJ.parentNode(JJ), WJ = nJ && nJ.tagName;
                let PJ = aJ.textContent(JJ);
                const xJ = "STYLE" === WJ || void 0,
                  FJ = "SCRIPT" === WJ || void 0;
                if (xJ && PJ) {
                  try {
                    var iJ;
                    if (JJ.nextSibling || JJ.previousSibling);
                    else if (oJ(nJ.sheet));
                    else if (null === (iJ = nJ.sheet) || void 0 === iJ ? void 0 : iJ.cssRules) {
                      const JJ = hZ(nJ.sheet);
                      JJ && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(JJ) && (PJ = JJ)
                    }
                  } catch (ZJ) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${ZJ}`, JJ)
                  }
                  PJ = zZ(PJ, NZ(ZJ.doc))
                }
                return FJ && (PJ = "SCRIPT_PLACEHOLDER"), !xJ && !FJ && PJ && cJ && (PJ = eJ ? eJ(PJ, aJ.parentElement(JJ)) : PJ.replace(/[\S]/g, "*")), {
                  type: RJ.Text,
                  textContent: PJ || "",
                  isStyle: xJ,
                  rootId: sJ
                }
              }(JJ, {
                doc: cJ,
                needsMask: WJ,
                maskTextFn: FJ,
                rootId: IJ
              });
            case JJ.CDATA_SECTION_NODE:
              return {
                type: RJ.CDATA, textContent: "", rootId: IJ
              };
            case JJ.COMMENT_NODE:
              return {
                type: RJ.Comment, textContent: aJ.textContent(JJ) || "", rootId: IJ
              };
            default:
              return !1
          }
        }(JJ, {
          doc: cJ,
          mirror: eJ,
          blockClass: sJ,
          blockSelector: nJ,
          needsMask: GJ,
          inlineStylesheet: FJ,
          maskInputOptions: iJ,
          maskTextFn: hJ,
          maskInputFn: SJ,
          maskAllElementAttributes: CJ,
          maskAttributeFn: tJ,
          dataURLOptions: pJ,
          inlineImages: qJ,
          recordCanvas: jJ,
          canvasMaskingConfigured: IJ,
          keepIframeSrcFn: vJ,
          newlyAddedElement: zJ
        });
        if (!MJ) return console.warn(JJ, "not serialized"), null;
        let YJ;
        YJ = eJ.hasNode(JJ) ? eJ.getId(JJ) : function(JJ, ZJ) {
          if (ZJ.comment && JJ.type === RJ.Comment) return !0;
          if (JJ.type === RJ.Element) {
            if (ZJ.script && ("script" === JJ.tagName || "link" === JJ.tagName && ("preload" === JJ.attributes.rel && "script" === JJ.attributes.as || "modulepreload" === JJ.attributes.rel) || "link" === JJ.tagName && "prefetch" === JJ.attributes.rel && "string" == typeof JJ.attributes.href && "js" === function(JJ) {
                var ZJ;
                let cJ;
                try {
                  cJ = new URL(JJ, window.location.href)
                } catch (JJ) {
                  return null
                }
                const eJ = cJ.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (ZJ = null == eJ ? void 0 : eJ[1]) && void 0 !== ZJ ? ZJ : null
              }(JJ.attributes.href))) return !0;
            if (ZJ.headFavicon && ("link" === JJ.tagName && "shortcut icon" === JJ.attributes.rel || "meta" === JJ.tagName && (oZ(JJ.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === oZ(JJ.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(oZ(JJ.attributes.rel))))) return !0;
            if ("meta" === JJ.tagName) {
              if (ZJ.headMetaDescKeywords && oZ(JJ.attributes.name).match(/^description|keywords$/)) return !0;
              if (ZJ.headMetaSocial && (oZ(JJ.attributes.property).match(/^(og|twitter|fb):/) || oZ(JJ.attributes.name).match(/^(og|twitter):/) || "pinterest" === oZ(JJ.attributes.name))) return !0;
              if (ZJ.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(oZ(JJ.attributes.name))) return !0;
              if (ZJ.headMetaHttpEquiv && void 0 !== JJ.attributes["http-equiv"]) return !0;
              if (ZJ.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(oZ(JJ.attributes.name)) || oZ(JJ.attributes.property).match(/^article:/) || oZ(JJ.attributes.property).match(/^product:/))) return !0;
              if (ZJ.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(oZ(JJ.attributes.name))) return !0
            }
          }
          return !1
        }(MJ, gJ) || !kJ && MJ.type === RJ.Text && !MJ.isStyle && !MJ.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : MZ();
        const OJ = Object.assign(MJ, {
          id: YJ
        });
        if (eJ.add(JJ, OJ), -2 === YJ) return null;
        wJ && wJ(JJ);
        let KJ = !xJ;
        if (OJ.type === RJ.Element) {
          KJ = KJ && !OJ.needBlock, delete OJ.needBlock;
          const ZJ = aJ.shadowRoot(JJ);
          ZJ && PZ(ZJ) && (OJ.isShadowHost = !0)
        }
        if ((OJ.type === RJ.Document || OJ.type === RJ.Element) && KJ) {
          gJ.headWhitespace && OJ.type === RJ.Element && "head" === OJ.tagName && (kJ = !1);
          const ZJ = {
            doc: cJ,
            mirror: eJ,
            blockClass: sJ,
            blockSelector: nJ,
            needsMask: GJ,
            maskTextClass: WJ,
            maskTextSelector: PJ,
            skipChild: xJ,
            inlineStylesheet: FJ,
            maskInputOptions: iJ,
            maskTextFn: hJ,
            maskInputFn: SJ,
            maskAllElementAttributes: CJ,
            maskAttributeFn: tJ,
            slimDOMOptions: gJ,
            dataURLOptions: pJ,
            inlineImages: qJ,
            recordCanvas: jJ,
            canvasMaskingConfigured: IJ,
            preserveWhiteSpace: kJ,
            onSerialize: wJ,
            onIframeLoad: LJ,
            iframeLoadTimeout: AJ,
            onIframeListenerRegistered: bJ,
            onStylesheetLoad: EJ,
            stylesheetLoadTimeout: HJ,
            keepIframeSrcFn: vJ,
            depth: QJ + 1,
            maxDepth: VJ
          };
          if (OJ.type === RJ.Element && "textarea" === OJ.tagName && void 0 !== OJ.attributes.value);
          else
            for (const cJ of Array.from(aJ.childNodes(JJ))) {
              const JJ = cc(cJ, ZJ);
              JJ && OJ.childNodes.push(JJ)
            }
          let zJ = null;
          if (nZ(JJ) && (zJ = aJ.shadowRoot(JJ)))
            for (const JJ of Array.from(aJ.childNodes(zJ))) {
              const cJ = cc(JJ, ZJ);
              cJ && (PZ(zJ) && (cJ.isShadow = !0), OJ.childNodes.push(cJ))
            }
        }
        const yJ = aJ.parentNode(JJ);
        if (yJ && WZ(yJ) && PZ(yJ) && (OJ.isShadow = !0), OJ.type === RJ.Element && "iframe" === OJ.tagName) {
          const ZJ = function(JJ, ZJ, cJ) {
            const eJ = () => {},
              sJ = JJ.contentWindow;
            if (!sJ) return eJ;
            let nJ;
            try {
              nJ = sJ.document.readyState
            } catch (JJ) {
              return eJ
            }
            const WJ = () => ZJ();
            if ("complete" !== nJ) {
              let eJ = !1,
                sJ = null;
              const nJ = () => {
                  eJ || (eJ = !0, null !== sJ && (clearTimeout(sJ), sJ = null), XZ(JJ, "load", PJ), JJ.addEventListener("load", WJ), ZJ())
                },
                PJ = () => nJ();
              return sJ = setTimeout(nJ, cJ), JJ.addEventListener("load", PJ), () => {
                null !== sJ && (clearTimeout(sJ), sJ = null), eJ ? XZ(JJ, "load", WJ) : (eJ = !0, XZ(JJ, "load", PJ))
              }
            }
            const PJ = "about:blank";
            let xJ;
            try {
              xJ = sJ.location.href
            } catch (JJ) {
              return eJ
            }
            if (xJ !== PJ || JJ.src === PJ || "" === JJ.src) {
              const cJ = setTimeout(ZJ, 0);
              return JJ.addEventListener("load", WJ), () => {
                clearTimeout(cJ), XZ(JJ, "load", WJ)
              }
            }
            return JJ.addEventListener("load", WJ), () => {
              XZ(JJ, "load", WJ)
            }
          }(JJ, (() => {
            const ZJ = JJ.contentDocument;
            if (ZJ && LJ) {
              const cJ = cc(ZJ, {
                doc: ZJ,
                mirror: eJ,
                blockClass: sJ,
                blockSelector: nJ,
                needsMask: GJ,
                maskTextClass: WJ,
                maskTextSelector: PJ,
                skipChild: !1,
                inlineStylesheet: FJ,
                maskInputOptions: iJ,
                maskTextFn: hJ,
                maskInputFn: SJ,
                maskAllElementAttributes: CJ,
                maskAttributeFn: tJ,
                slimDOMOptions: gJ,
                dataURLOptions: pJ,
                inlineImages: qJ,
                recordCanvas: jJ,
                canvasMaskingConfigured: IJ,
                preserveWhiteSpace: kJ,
                onSerialize: wJ,
                onIframeLoad: LJ,
                iframeLoadTimeout: AJ,
                onIframeListenerRegistered: bJ,
                onStylesheetLoad: EJ,
                stylesheetLoadTimeout: HJ,
                keepIframeSrcFn: vJ,
                depth: QJ + 1,
                maxDepth: VJ
              });
              cJ && LJ(JJ, cJ)
            }
          }), AJ);
          null == bJ || bJ(JJ, ZJ)
        }
        return OJ.type === RJ.Element && "link" === OJ.tagName && rZ(OJ.attributes.rel) && function(ZJ, xJ, RJ) {
          if (UZ.has(ZJ)) return;
          let bJ;
          try {
            bJ = ZJ.sheet
          } catch (JJ) {
            return
          }
          if (bJ) return;
          const aJ = new AbortController;
          let zJ = !1;
          const dJ = () => {
              if (!zJ) {
                zJ = !0;
                try {
                  (() => {
                    if (EJ) {
                      const ZJ = cc(JJ, {
                        doc: cJ,
                        mirror: eJ,
                        blockClass: sJ,
                        blockSelector: nJ,
                        needsMask: GJ,
                        maskTextClass: WJ,
                        maskTextSelector: PJ,
                        skipChild: !1,
                        inlineStylesheet: FJ,
                        maskInputOptions: iJ,
                        maskTextFn: hJ,
                        maskInputFn: SJ,
                        maskAllElementAttributes: CJ,
                        maskAttributeFn: tJ,
                        slimDOMOptions: gJ,
                        dataURLOptions: pJ,
                        inlineImages: qJ,
                        recordCanvas: jJ,
                        canvasMaskingConfigured: IJ,
                        preserveWhiteSpace: kJ,
                        onSerialize: wJ,
                        onIframeLoad: LJ,
                        iframeLoadTimeout: AJ,
                        onStylesheetLoad: EJ,
                        stylesheetLoadTimeout: HJ,
                        keepIframeSrcFn: vJ,
                        depth: QJ,
                        maxDepth: VJ
                      });
                      ZJ && EJ(JJ, ZJ)
                    }
                  })()
                } finally {
                  UZ.delete(ZJ), aJ.abort()
                }
              }
            },
            MJ = setTimeout(dJ, RJ);
          aJ.signal.addEventListener("abort", (() => clearTimeout(MJ)), {
            once: !0
          }), ZJ.addEventListener("load", dJ, {
            signal: aJ.signal,
            once: !0
          }), UZ.set(ZJ, aJ)
        }(JJ, 0, HJ), OJ
      }

      function ec(JJ) {
        return !0 === JJ || "all" === JJ ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === JJ,
          headMetaDescKeywords: "all" === JJ,
          headTitleMutations: "all" === JJ
        } : !1 === JJ ? {} : JJ
      }
      var sc = class JJ {
        constructor() {
          sZ(this, "parentElement", null), sZ(this, "parentNode", null), sZ(this, "ownerDocument", void 0), sZ(this, "firstChild", null), sZ(this, "lastChild", null), sZ(this, "previousSibling", null), sZ(this, "nextSibling", null), sZ(this, "ELEMENT_NODE", 1), sZ(this, "TEXT_NODE", 3), sZ(this, "nodeType", void 0), sZ(this, "nodeName", void 0), sZ(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const JJ = [];
          let ZJ = this.firstChild;
          for (; ZJ;) JJ.push(ZJ), ZJ = ZJ.nextSibling;
          return JJ
        }
        contains(ZJ) {
          if (!(ZJ instanceof JJ)) return !1;
          if (ZJ.ownerDocument !== this.ownerDocument) return !1;
          if (ZJ === this) return !0;
          for (; ZJ.parentNode;) {
            if (ZJ.parentNode === this) return !0;
            ZJ = ZJ.parentNode
          }
          return !1
        }
        appendChild(JJ) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(JJ, ZJ) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(JJ) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function nc(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const eJ = {
          capture: !0,
          passive: !0
        };
        return cJ.addEventListener(JJ, ZJ, eJ), () => Wc(cJ, JJ, ZJ, eJ)
      }

      function Wc(JJ, ZJ, cJ, eJ) {
        Pc((() => {
          const sJ = JJ.removeEventListener;
          "function" == typeof sJ && (void 0 !== eJ ? sJ.call(JJ, ZJ, cJ, eJ) : sJ.call(JJ, ZJ, cJ))
        }))
      }

      function Pc(JJ) {
        try {
          JJ()
        } catch (JJ) {
          if (!(JJ instanceof DOMException && "SecurityError" === JJ.name)) throw JJ
        }
      }

      function xc(JJ) {
        JJ.forEach((JJ => {
          if ("function" == typeof JJ) try {
            JJ()
          } catch (JJ) {}
        }))
      }
      var Fc = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        ic = {
          map: {},
          getId: () => (console.warn(Fc), -1),
          weJ: () => (console.warn(Fc), null),
          removeNodeFromMap() {
            console.warn(Fc)
          },
          has: () => (console.warn(Fc), !1),
          reset() {
            console.warn(Fc)
          }
        };

      function hc(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          eJ = null,
          sJ = 0;
        return function() {
          for (var nJ = arguments.length, WJ = new Array(nJ), PJ = 0; PJ < nJ; PJ++) WJ[PJ] = arguments[PJ];
          const xJ = Date.now();
          sJ || !1 !== cJ.leading || (sJ = xJ);
          const FJ = ZJ - (xJ - sJ),
            iJ = this;
          0 >= FJ || FJ > ZJ ? (eJ && (clearTimeout(eJ), eJ = null), sJ = xJ, JJ.apply(iJ, WJ)) : eJ || !1 === cJ.trailing || (eJ = setTimeout((() => {
            sJ = !1 === cJ.leading ? 0 : Date.now(), eJ = null, JJ.apply(iJ, WJ)
          }), FJ))
        }
      }

      function Sc(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const nJ = sJ.Object.getOwnPropertyDescriptor(JJ, ZJ),
          WJ = () => Sc(JJ, ZJ, nJ || {}, !0);
        if (eJ) return sJ.Object.defineProperty(JJ, ZJ, cJ), WJ;
        const PJ = function(JJ) {
          let ZJ = "function" == typeof JJ.setTimeout ? JJ.setTimeout : void 0;
          try {
            var cJ, eJ;
            const sJ = null === (cJ = JJ.Zone) || void 0 === cJ || null === (eJ = cJ.__symbol__) || void 0 === eJ ? void 0 : eJ.call(cJ, "setTimeout"),
              nJ = sJ ? JJ[sJ] : void 0;
            "function" == typeof nJ && (ZJ = nJ)
          } catch (JJ) {}
          if (!ZJ) return () => {};
          const sJ = ZJ;
          return ZJ => {
            try {
              sJ.call(JJ, ZJ, 0)
            } catch (JJ) {}
          }
        }(sJ);
        return sJ.Object.defineProperty(JJ, ZJ, {
          set(JJ) {
            if (PJ((() => {
                try {
                  cJ.set.call(this, JJ)
                } catch (JJ) {}
              })), nJ && nJ.set) {
              if (nJ.get) try {
                nJ.get.call(this)
              } catch (JJ) {
                return
              }
              nJ.set.call(this, JJ)
            }
          }
        }), WJ
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (ic = new Proxy(ic, {
        get: (JJ, ZJ, cJ) => ("map" === ZJ && console.warn(Fc), Reflect.get(JJ, ZJ, cJ))
      }));
      var Rc = Date.now;

      function Cc(JJ) {
        var ZJ, cJ, eJ, sJ;
        const nJ = JJ.document;
        return {
          left: nJ.scrollingElement ? nJ.scrollingElement.scrollLeft : void 0 !== JJ.pageXOffset ? JJ.pageXOffset : nJ.documentElement.scrollLeft || (null == nJ ? void 0 : nJ.body) && (null === (ZJ = aJ.parentElement(nJ.body)) || void 0 === ZJ ? void 0 : ZJ.scrollLeft) || (null == nJ || null === (cJ = nJ.body) || void 0 === cJ ? void 0 : cJ.scrollLeft) || 0,
          top: nJ.scrollingElement ? nJ.scrollingElement.scrollTop : void 0 !== JJ.pageYOffset ? JJ.pageYOffset : (null == nJ ? void 0 : nJ.documentElement.scrollTop) || (null == nJ ? void 0 : nJ.body) && (null === (eJ = aJ.parentElement(nJ.body)) || void 0 === eJ ? void 0 : eJ.scrollTop) || (null == nJ || null === (sJ = nJ.body) || void 0 === sJ ? void 0 : sJ.scrollTop) || 0
        }
      }

      function tc() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function gc() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function pc(JJ) {
        return JJ ? JJ.nodeType === JJ.ELEMENT_NODE ? JJ : aJ.parentElement(JJ) : null
      }

      function qc(JJ, ZJ, cJ, eJ) {
        if (!JJ) return !1;
        const sJ = pc(JJ);
        if (!sJ) return !1;
        try {
          if ("string" == typeof ZJ) {
            if (sJ.classList.contains(ZJ)) return !0;
            if (eJ && null !== sJ.closest("." + ZJ)) return !0
          } else if (mZ(sJ, ZJ, eJ)) return !0
        } catch (JJ) {}
        if (cJ) {
          if (sJ.matches(cJ)) return !0;
          if (eJ && null !== sJ.closest(cJ)) return !0
        }
        return !1
      }

      function jc(JJ, ZJ, cJ) {
        return !("TITLE" !== JJ.tagName || !cJ.headTitleMutations) || -2 === ZJ.getId(JJ)
      }

      function Ic(JJ, ZJ) {
        if (WZ(JJ)) return !1;
        const cJ = ZJ.getId(JJ);
        if (!ZJ.has(cJ)) return !0;
        const eJ = aJ.parentNode(JJ);
        return (!eJ || eJ.nodeType !== JJ.DOCUMENT_NODE) && (!eJ || Ic(eJ, ZJ))
      }

      function wc(JJ) {
        return Boolean(JJ.changedTouches)
      }

      function Lc(JJ, ZJ) {
        return Boolean("IFRAME" === JJ.nodeName && ZJ.getMeta(JJ))
      }

      function Ac(JJ, ZJ) {
        return Boolean("LINK" === JJ.nodeName && JJ.nodeType === JJ.ELEMENT_NODE && JJ.getAttribute && "stylesheet" === JJ.getAttribute("rel") && ZJ.getMeta(JJ))
      }

      function bc(JJ) {
        return !!JJ && (JJ instanceof sc && "shadowRoot" in JJ ? Boolean(JJ.shadowRoot) : Boolean(aJ.shadowRoot(JJ)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (Rc = () => (new Date).getTime());
      var Ec = class {
        constructor() {
          sZ(this, "id", 1), sZ(this, "styleIDMap", new WeakMap), sZ(this, "idStyleMap", new Map)
        }
        getId(JJ) {
          var ZJ;
          return null !== (ZJ = this.styleIDMap.get(JJ)) && void 0 !== ZJ ? ZJ : -1
        }
        has(JJ) {
          return this.styleIDMap.has(JJ)
        }
        add(JJ, ZJ) {
          if (this.has(JJ)) return this.getId(JJ);
          let cJ;
          return cJ = void 0 === ZJ ? this.id++ : ZJ, this.styleIDMap.set(JJ, cJ), this.idStyleMap.set(cJ, JJ), cJ
        }
        getStyle(JJ) {
          return this.idStyleMap.get(JJ) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function Hc(JJ) {
        var ZJ;
        let cJ = null;
        return "getRootNode" in JJ && (null === (ZJ = aJ.getRootNode(JJ)) || void 0 === ZJ ? void 0 : ZJ.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && aJ.host(aJ.getRootNode(JJ)) && (cJ = aJ.host(aJ.getRootNode(JJ))), cJ
      }

      function ac(JJ) {
        const ZJ = JJ.ownerDocument;
        if (!ZJ) return !1;
        if (aJ.contains(ZJ, JJ)) return !0;
        const cJ = aJ.isConnected(JJ);
        return "boolean" == typeof cJ ? cJ : function(JJ) {
          const ZJ = JJ.ownerDocument;
          if (!ZJ) return !1;
          const cJ = function(JJ) {
            let ZJ, cJ = JJ;
            for (; ZJ = Hc(cJ);) cJ = ZJ;
            return cJ
          }(JJ);
          return aJ.contains(ZJ, cJ)
        }(JJ)
      }

      function vc(JJ) {
        return "__ln" in JJ
      }
      var zc, Qc = class {
          constructor() {
            sZ(this, "length", 0), sZ(this, "head", null), sZ(this, "tail", null)
          }
          get(JJ) {
            if (JJ >= this.length) throw new Error("Position outside of list range");
            let ZJ = this.head;
            for (let cJ = 0; JJ > cJ; cJ++) ZJ = (null == ZJ ? void 0 : ZJ.next) || null;
            return ZJ
          }
          addNode(JJ) {
            const ZJ = {
              value: JJ,
              previous: null,
              next: null
            };
            if (JJ.__ln = ZJ, JJ.previousSibling && vc(JJ.previousSibling)) {
              const cJ = JJ.previousSibling.__ln.next;
              ZJ.next = cJ, ZJ.previous = JJ.previousSibling.__ln, JJ.previousSibling.__ln.next = ZJ, cJ && (cJ.previous = ZJ)
            } else if (JJ.nextSibling && vc(JJ.nextSibling) && JJ.nextSibling.__ln.previous) {
              const cJ = JJ.nextSibling.__ln.previous;
              ZJ.previous = cJ, ZJ.next = JJ.nextSibling.__ln, JJ.nextSibling.__ln.previous = ZJ, cJ && (cJ.next = ZJ)
            } else this.head && (this.head.previous = ZJ), ZJ.next = this.head, this.head = ZJ;
            null === ZJ.next && (this.tail = ZJ), this.length++
          }
          removeNode(JJ) {
            const ZJ = JJ.__ln;
            this.head && (ZJ.previous ? (ZJ.previous.next = ZJ.next, ZJ.next ? ZJ.next.previous = ZJ.previous : this.tail = ZJ.previous) : (this.head = ZJ.next, this.head ? this.head.previous = null : this.tail = null), JJ.__ln && delete JJ.__ln, this.length--)
          }
        },
        Vc = (JJ, ZJ) => `${JJ}@${ZJ}`,
        Gc = class {
          constructor() {
            sZ(this, "frozen", !1), sZ(this, "locked", !1), sZ(this, "texts", []), sZ(this, "attributes", []), sZ(this, "attributeMap", new WeakMap), sZ(this, "generatedAttributes", new WeakMap), sZ(this, "removes", []), sZ(this, "mapRemoves", new Set), sZ(this, "movedMap", {}), sZ(this, "addedSet", new Set), sZ(this, "movedSet", new Set), sZ(this, "droppedSet", new Set), sZ(this, "removesSubTreeCache", new Set), sZ(this, "mutationCb", void 0), sZ(this, "blockClass", void 0), sZ(this, "blockSelector", void 0), sZ(this, "maskTextClass", void 0), sZ(this, "maskTextSelector", void 0), sZ(this, "inlineStylesheet", void 0), sZ(this, "maskInputOptions", void 0), sZ(this, "maskTextFn", void 0), sZ(this, "maskInputFn", void 0), sZ(this, "maskAllElementAttributes", void 0), sZ(this, "maskAttributeFn", void 0), sZ(this, "keepIframeSrcFn", void 0), sZ(this, "recordCanvas", void 0), sZ(this, "canvasMaskingConfigured", void 0), sZ(this, "inlineImages", void 0), sZ(this, "slimDOMOptions", void 0), sZ(this, "dataURLOptions", void 0), sZ(this, "doc", void 0), sZ(this, "mirror", void 0), sZ(this, "iframeManager", void 0), sZ(this, "stylesheetManager", void 0), sZ(this, "shadowDomManager", void 0), sZ(this, "canvasManager", void 0), sZ(this, "processedNodeManager", void 0), sZ(this, "unattachedDoc", void 0), sZ(this, "canvasManagerReleased", !1), sZ(this, "processMutations", (JJ => {
              JJ.forEach(this.processMutation), this.emit()
            })), sZ(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const JJ = vJ(),
                ZJ = GJ();
              try {
                this.processBufferedMutations()
              } finally {
                cJ = vJ() - JJ, eJ = ZJ, dJ > 0 || kJ(cJ, null != eJ ? eJ : zJ) || cJ > DJ.slowestBatchMs && (DJ.slowestBatchMs = cJ)
              }
              var cJ, eJ
            })), sZ(this, "processBufferedMutations", (() => {
              const JJ = [],
                ZJ = new Set,
                cJ = new Qc,
                eJ = JJ => {
                  let ZJ = JJ,
                    cJ = -2;
                  for (; - 2 === cJ;) ZJ = ZJ && ZJ.nextSibling, cJ = ZJ && this.mirror.getId(ZJ);
                  return cJ
                };
              let sJ;
              const nJ = nJ => {
                var WJ;
                const PJ = aJ.parentNode(nJ);
                if (!PJ || !ac(nJ) || "TEXTAREA" === PJ.tagName) return;
                if (this.isBlockedAtEmission(PJ)) return;
                const xJ = WZ(PJ) ? this.mirror.getId(Hc(nJ)) : this.mirror.getId(PJ),
                  FJ = eJ(nJ);
                if (-1 === xJ || -1 === FJ) return cJ.addNode(nJ);
                null !== (WJ = sJ) && void 0 !== WJ || (sJ = {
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
                  onSerialize: JJ => {
                    Lc(JJ, this.mirror) && this.iframeManager.addIframe(JJ), Ac(JJ, this.mirror) && this.stylesheetManager.trackLinkElement(JJ), bc(JJ) && !qc(JJ, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(aJ.shadowRoot(JJ), this.doc)
                  },
                  onIframeLoad: (JJ, ZJ) => {
                    this.iframeManager.attachIframe(JJ, ZJ), this.shadowDomManager.observeAttachShadow(JJ)
                  },
                  onIframeListenerRegistered: (JJ, ZJ) => {
                    this.iframeManager.registerLoadListenerDisposer(JJ, ZJ)
                  },
                  onStylesheetLoad: (JJ, ZJ) => {
                    this.stylesheetManager.attachLinkElement(JJ, ZJ)
                  }
                });
                const iJ = cc(nJ, sJ);
                iJ && (JJ.push({
                  parentId: xJ,
                  nextId: FJ,
                  node: iJ
                }), ZJ.add(iJ.id))
              };
              for (const xJ of this.mapRemoves) this.mapRemoves.delete(xJ), this.mirror.removeNodeFromMap(xJ);
              for (const xJ of this.movedSet) dc(this.removesSubTreeCache, xJ) && !this.movedSet.has(aJ.parentNode(xJ)) || nJ(xJ);
              for (const xJ of this.addedSet) Mc(this.droppedSet, xJ) || dc(this.removesSubTreeCache, xJ) ? Mc(this.movedSet, xJ) ? nJ(xJ) : this.droppedSet.add(xJ) : nJ(xJ);
              let WJ = null;
              for (; cJ.length;) {
                let JJ = null;
                if (WJ) {
                  const ZJ = this.mirror.getId(aJ.parentNode(WJ.value)),
                    cJ = eJ(WJ.value); - 1 !== ZJ && -1 !== cJ && (JJ = WJ)
                }
                if (!JJ) {
                  let ZJ = cJ.tail;
                  for (; ZJ;) {
                    const cJ = ZJ;
                    if (ZJ = ZJ.previous, cJ) {
                      const ZJ = this.mirror.getId(aJ.parentNode(cJ.value));
                      if (-1 === eJ(cJ.value)) continue;
                      if (-1 !== ZJ) {
                        JJ = cJ;
                        break
                      } {
                        const ZJ = aJ.parentNode(cJ.value);
                        if (ZJ && ZJ.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const eJ = aJ.host(ZJ);
                          if (-1 !== this.mirror.getId(eJ)) {
                            JJ = cJ;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!JJ) {
                  for (; cJ.head;) cJ.removeNode(cJ.head.value);
                  break
                }
                WJ = JJ.previous, cJ.removeNode(JJ.value), nJ(JJ.value)
              }
              const PJ = {
                texts: this.texts.filter((JJ => !this.isBlockedAtEmission(JJ.node))).map((JJ => {
                  const ZJ = JJ.node,
                    cJ = aJ.parentNode(ZJ);
                  return cJ && "TEXTAREA" === cJ.tagName && this.genTextAreaValueMutation(cJ), {
                    id: this.mirror.getId(ZJ),
                    value: JJ.value
                  }
                })).filter((JJ => !ZJ.has(JJ.id))).filter((JJ => this.mirror.has(JJ.id))),
                attributes: this.attributes.filter((JJ => !this.isBlockedAtEmission(JJ.node))).map((JJ => {
                  const {
                    attributes: ZJ
                  } = JJ;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof ZJ.style) {
                    const cJ = JSON.stringify(JJ.styleDiff),
                      eJ = JSON.stringify(JJ._unchangedStyles);
                    ZJ.style.length > cJ.length && (cJ + eJ).split("var(").length === ZJ.style.split("var(").length && (ZJ.style = JJ.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [eJ, sJ] of Object.entries(ZJ))
                      if ("string" == typeof sJ || null === sJ) {
                        var cJ;
                        ZJ[eJ] = LZ({
                          element: JJ.node,
                          name: eJ,
                          value: sJ,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (cJ = this.generatedAttributes.get(JJ.node)) || void 0 === cJ ? void 0 : cJ.has(eJ)
                        })
                      } return {
                    id: this.mirror.getId(JJ.node),
                    attributes: ZJ
                  }
                })).filter((JJ => !ZJ.has(JJ.id))).filter((JJ => this.mirror.has(JJ.id))),
                removes: this.removes,
                adds: JJ
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (PJ.texts.length || PJ.attributes.length || PJ.removes.length || PJ.adds.length) && this.mutationCb(PJ)
            })), sZ(this, "bufferBelongsToIframe", (JJ => this.doc === JJ.contentDocument)), sZ(this, "genTextAreaValueMutation", (JJ => {
              let ZJ = this.attributeMap.get(JJ);
              ZJ || (ZJ = {
                node: JJ,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(ZJ), this.attributeMap.set(JJ, ZJ));
              const cJ = Array.from(aJ.childNodes(JJ), (JJ => aJ.textContent(JJ) || "")).join("");
              ZJ.attributes.value = jZ({
                element: JJ,
                maskInputOptions: this.maskInputOptions,
                tagName: JJ.tagName,
                type: bZ(JJ),
                value: cJ,
                maskInputFn: this.maskInputFn
              })
            })), sZ(this, "processMutation", (JJ => {
              if (!jc(JJ.target, this.mirror, this.slimDOMOptions)) switch (JJ.type) {
                case "characterData": {
                  const ZJ = aJ.textContent(JJ.target);
                  qc(JJ.target, this.blockClass, this.blockSelector, !1) || ZJ === JJ.oldValue || this.texts.push({
                    value: fZ(JJ.target, this.maskTextClass, this.maskTextSelector, !0) && ZJ ? this.maskTextFn ? this.maskTextFn(ZJ, pc(JJ.target)) : ZJ.replace(/[\S]/g, "*") : ZJ,
                    node: JJ.target
                  });
                  break
                }
                case "attributes": {
                  var ZJ;
                  const eJ = JJ.target,
                    sJ = IZ(eJ.tagName),
                    nJ = JJ.attributeName,
                    WJ = null !== (ZJ = JJ.attributeNamespace) && void 0 !== ZJ ? ZJ : null;
                  let PJ = function(JJ, ZJ, cJ) {
                      if (!cJ) return ZJ;
                      const eJ = JJ.getAttributeNodeNS(cJ, ZJ);
                      if (eJ) return eJ.name;
                      if ("http://www.w3.org/1999/xlink" === cJ) return `xlink:${ZJ}`;
                      if ("http://www.w3.org/XML/1998/namespace" === cJ) return `xml:${ZJ}`;
                      if ("http://www.w3.org/2000/xmlns/" === cJ) return "xmlns" === ZJ ? ZJ : `xmlns:${ZJ}`;
                      const sJ = JJ.lookupPrefix(cJ);
                      return sJ ? `${sJ}:${ZJ}` : ZJ
                    }(eJ, nJ, WJ),
                    xJ = WJ ? eJ.getAttributeNS(WJ, nJ) : JJ.target.getAttribute(nJ);
                  if ("value" === PJ) {
                    const JJ = eJ,
                      ZJ = bZ(JJ);
                    xJ = jZ({
                      element: JJ,
                      maskInputOptions: this.maskInputOptions,
                      tagName: eJ.tagName,
                      type: ZJ,
                      value: xJ,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (qc(JJ.target, this.blockClass, this.blockSelector, !1) || xJ === JJ.oldValue) return;
                  let FJ = this.attributeMap.get(JJ.target);
                  const iJ = "iframe" === sJ && "src" === PJ;
                  if (iJ && !this.keepIframeSrcFn(xJ) && eJ.contentDocument) return;
                  if ("type" === PJ && "input" === sJ && "password" === (JJ.oldValue || "").toLowerCase() && eJ.setAttribute("data-rr-is-password", "true"), !BZ(sJ, PJ)) {
                    var cJ;
                    FJ || (FJ = {
                      node: JJ.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(FJ), this.attributeMap.set(JJ.target, FJ));
                    const ZJ = DZ(this.doc, sJ, IZ(PJ), xJ, eJ, this.dataURLOptions);
                    if (iJ && !this.keepIframeSrcFn(xJ) && (PJ = "rr_src"), FJ.attributes[PJ] = ZJ, null === (cJ = this.generatedAttributes.get(JJ.target)) || void 0 === cJ || cJ.delete(PJ), "style" === PJ) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (JJ) {
                        this.unattachedDoc = this.doc
                      }
                      const ZJ = this.unattachedDoc.createElement("span"),
                        cJ = eJ.style;
                      JJ.oldValue && (ZJ.style.cssText = JJ.oldValue);
                      for (const JJ of Array.from(cJ)) {
                        const eJ = cJ.getPropertyValue(JJ),
                          sJ = cJ.getPropertyPriority(JJ);
                        eJ !== ZJ.style.getPropertyValue(JJ) || sJ !== ZJ.style.getPropertyPriority(JJ) ? FJ.styleDiff[JJ] = "" === sJ ? eJ : [eJ, sJ] : FJ._unchangedStyles[JJ] = [eJ, sJ]
                      }
                      for (const JJ of Array.from(ZJ.style)) "" === cJ.getPropertyValue(JJ) && (FJ.styleDiff[JJ] = !1)
                    } else if ("open" === PJ && "dialog" === sJ) {
                      FJ.attributes.rr_open_mode = eJ.matches("dialog:modal") ? "modal" : "non-modal";
                      let ZJ = this.generatedAttributes.get(JJ.target);
                      ZJ || (ZJ = new Set, this.generatedAttributes.set(JJ.target, ZJ)), ZJ.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (qc(JJ.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === JJ.target.tagName) return void this.genTextAreaValueMutation(JJ.target);
                  JJ.addedNodes.forEach((ZJ => this.genAdds(ZJ, JJ.target))), JJ.removedNodes.forEach((ZJ => {
                    const cJ = this.mirror.getId(ZJ),
                      eJ = WZ(JJ.target) ? this.mirror.getId(aJ.host(JJ.target)) : this.mirror.getId(JJ.target);
                    qc(JJ.target, this.blockClass, this.blockSelector, !1) || jc(ZJ, this.mirror, this.slimDOMOptions) || ! function(JJ, ZJ) {
                      return -1 !== ZJ.getId(JJ)
                    }(ZJ, this.mirror) || (this.addedSet.has(ZJ) ? (kc(this.addedSet, ZJ), this.droppedSet.add(ZJ)) : this.addedSet.has(JJ.target) && -1 === cJ || Ic(JJ.target, this.mirror) || (this.movedSet.has(ZJ) && this.movedMap[Vc(cJ, eJ)] ? kc(this.movedSet, ZJ) : (this.removes.push({
                      parentId: eJ,
                      id: cJ,
                      isShadow: !(!WZ(JJ.target) || !PZ(JJ.target)) || void 0
                    }), function(JJ, ZJ) {
                      const cJ = [JJ];
                      for (; cJ.length;) {
                        const JJ = cJ.pop();
                        ZJ.has(JJ) || (ZJ.add(JJ), aJ.childNodes(JJ).forEach((JJ => cJ.push(JJ))))
                      }
                    }(ZJ, this.removesSubTreeCache))), this.mapRemoves.add(ZJ))
                  }))
              }
            })), sZ(this, "genAdds", ((JJ, ZJ) => {
              if (!this.processedNodeManager.inOtherBuffer(JJ, this)) {
                if (this.addedSet.has(JJ)) return this.addedSet.delete(JJ), void this.addedSet.add(JJ);
                if (!this.movedSet.has(JJ)) {
                  if (this.mirror.hasNode(JJ)) {
                    if (jc(JJ, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(JJ);
                    let cJ = null;
                    ZJ && this.mirror.hasNode(ZJ) && (cJ = this.mirror.getId(ZJ)), cJ && -1 !== cJ && (this.movedMap[Vc(this.mirror.getId(JJ), cJ)] = !0)
                  } else this.addedSet.add(JJ), this.droppedSet.delete(JJ);
                  if (!qc(JJ, this.blockClass, this.blockSelector, !1)) {
                    if (JJ.nodeType === JJ.TEXT_NODE) return;
                    const ZJ = aJ.childNodes(JJ);
                    for (let JJ = 0, cJ = ZJ.length; cJ > JJ; JJ++) {
                      const cJ = ZJ[JJ];
                      cJ && this.genAdds(cJ)
                    }
                    if (bc(JJ)) {
                      const ZJ = aJ.childNodes(aJ.shadowRoot(JJ));
                      for (let cJ = 0, eJ = ZJ.length; eJ > cJ; cJ++) {
                        const eJ = ZJ[cJ];
                        eJ && (this.processedNodeManager.add(eJ, this), this.genAdds(eJ, JJ))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(JJ) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((ZJ => {
              this[ZJ] = JJ[ZJ]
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
            for (const JJ of this.mapRemoves) this.mapRemoves.delete(JJ), this.mirror.removeNodeFromMap(JJ)
          }
          isBlockedAtEmission(JJ) {
            const ZJ = this.blockClass,
              cJ = ZJ && "string" != typeof ZJ && (ZJ.global || ZJ.sticky) ? new RegExp(ZJ) : null;
            for (; JJ;) {
              if (cJ && (cJ.lastIndex = 0), qc(JJ, cJ || ZJ, this.blockSelector, !0)) return !0;
              const eJ = "getRootNode" in JJ ? aJ.getRootNode(JJ) : null;
              JJ = (null == eJ ? void 0 : eJ.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? aJ.host(eJ) : null
            }
            return !1
          }
        };

      function kc(JJ, ZJ) {
        const cJ = [ZJ];
        for (; cJ.length;) {
          const ZJ = cJ.pop();
          if (JJ.delete(ZJ), ZJ.nodeType === ZJ.TEXT_NODE) continue;
          const eJ = aJ.childNodes(ZJ);
          for (let JJ = 0, sJ = eJ.length; sJ > JJ; JJ++) {
            const ZJ = eJ[JJ];
            ZJ && cJ.push(ZJ)
          }
        }
      }

      function dc(JJ, ZJ, cJ) {
        return 0 !== JJ.size && function(JJ, ZJ) {
          const cJ = aJ.parentNode(ZJ);
          return !!cJ && JJ.has(cJ)
        }(JJ, ZJ)
      }

      function Mc(JJ, ZJ) {
        if (0 === JJ.size) return !1;
        let cJ = aJ.parentNode(ZJ);
        for (; cJ;) {
          if (JJ.has(cJ)) return !0;
          cJ = aJ.parentNode(cJ)
        }
        return !1
      }
      var Yc = function(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return zc ? function() {
            try {
              return JJ(...arguments)
            } catch (JJ) {
              if (zc && !0 === zc(JJ, ZJ)) return;
              throw JJ
            }
          } : JJ
        },
        uc = [];

      function Oc(JJ) {
        try {
          if ("composedPath" in JJ) {
            const ZJ = JJ.composedPath();
            if (ZJ.length) return ZJ[0]
          } else if ("path" in JJ && JJ.path.length) return JJ.path[0]
        } catch (JJ) {}
        return JJ && JJ.target
      }

      function Kc(JJ, ZJ) {
        const cJ = new Gc;
        let eJ;
        cJ.init(JJ);
        try {
          eJ = new(EJ())(Yc(cJ.processMutations.bind(cJ)));
          const sJ = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return JJ.attributeFilter && JJ.attributeFilter.length > 0 && (sJ.attributeFilter = JJ.attributeFilter), eJ.observe(ZJ, sJ), uc.push(cJ), {
            observer: eJ,
            buffer: cJ
          }
        } catch (JJ) {
          try {
            null == eJ || eJ.disconnect(), cJ.destroy(), cJ.reset()
          } catch (JJ) {}
          throw JJ
        }
      }

      function lc(JJ) {
        let {
          scrollCb: ZJ,
          doc: cJ,
          mirror: eJ,
          blockClass: sJ,
          blockSelector: nJ,
          sampling: WJ
        } = JJ;
        const PJ = new Map,
          xJ = JJ => {
            const WJ = Oc(JJ);
            if (!WJ || qc(WJ, sJ, nJ, !0)) return;
            const xJ = eJ.getId(WJ);
            let FJ, iJ;
            if (WJ === cJ && cJ.defaultView) {
              const JJ = Cc(cJ.defaultView);
              FJ = JJ.left, iJ = JJ.top
            } else FJ = WJ.scrollLeft, iJ = WJ.scrollTop;
            const hJ = `${FJ},${iJ}`;
            PJ.get(xJ) !== hJ && (PJ.set(xJ, hJ), ZJ({
              id: xJ,
              x: FJ,
              y: iJ
            }))
          },
          FJ = [nc("scroll", Yc(hc(Yc((JJ => xJ(JJ))), WJ.scroll || 100)), cJ)];
        return "onscrollend" in cJ && FJ.push(nc("scrollend", Yc(xJ), cJ)), () => FJ.forEach((JJ => JJ()))
      }

      function Nc(JJ, ZJ) {
        for (let cJ = uc.length - 1; cJ >= 0; cJ--) {
          const eJ = uc[cJ];
          if (!eJ) continue;
          let sJ = eJ.bufferBelongsToIframe(JJ);
          !sJ && ZJ && ZJ.has(eJ.bufferDoc()) && (sJ = !0), sJ && (eJ.reset(), uc.splice(cJ, 1))
        }
      }
      var yc = ["INPUT", "TEXTAREA", "SELECT"],
        Dc = new WeakMap;

      function Bc(JJ) {
        return function JJ(ZJ, cJ) {
          if (Uc("CSSGroupingRule") && ZJ.parentRule instanceof CSSGroupingRule || Uc("CSSMediaRule") && ZJ.parentRule instanceof CSSMediaRule || Uc("CSSSupportsRule") && ZJ.parentRule instanceof CSSSupportsRule || Uc("CSSConditionRule") && ZJ.parentRule instanceof CSSConditionRule) {
            const eJ = Array.from(ZJ.parentRule.cssRules).indexOf(ZJ);
            return cJ.unshift(eJ), JJ(ZJ.parentRule, cJ)
          }
          if (ZJ.parentStyleSheet) {
            const JJ = Array.from(ZJ.parentStyleSheet.cssRules).indexOf(ZJ);
            cJ.unshift(JJ)
          }
          return cJ
        }(JJ, [])
      }

      function rc(JJ, ZJ, cJ) {
        let eJ, sJ;
        return JJ ? (JJ.ownerNode ? eJ = ZJ.getId(JJ.ownerNode) : sJ = cJ.getId(JJ), {
          styleId: sJ,
          id: eJ
        }) : {}
      }

      function mc(JJ, ZJ) {
        let {
          mirror: cJ,
          stylesheetManager: eJ
        } = JJ;
        var sJ, nJ;
        let WJ = null;
        WJ = cJ.getId("#document" === ZJ.nodeName ? ZJ : aJ.host(ZJ));
        const PJ = "#document" === ZJ.nodeName ? null === (sJ = ZJ.defaultView) || void 0 === sJ ? void 0 : sJ.Document : null === (nJ = ZJ.ownerDocument) || void 0 === nJ || null === (nJ = nJ.defaultView) || void 0 === nJ ? void 0 : nJ.ShadowRoot,
          xJ = (null == PJ ? void 0 : PJ.prototype) ? Object.getOwnPropertyDescriptor(null == PJ ? void 0 : PJ.prototype, "adoptedStyleSheets") : void 0;
        return null !== WJ && -1 !== WJ && PJ && xJ ? (Object.defineProperty(ZJ, "adoptedStyleSheets", {
          configurable: xJ.configurable,
          enumerable: xJ.enumerable,
          get() {
            var JJ;
            return null === (JJ = xJ.get) || void 0 === JJ ? void 0 : JJ.call(this)
          },
          set(JJ) {
            let ZJ;
            try {
              var cJ;
              ZJ = null === (cJ = xJ.set) || void 0 === cJ ? void 0 : cJ.call(this, JJ)
            } catch (JJ) {
              if (JJ && "object" == typeof JJ && "NotAllowedError" === JJ.name) return;
              throw JJ
            }
            if (null !== WJ && -1 !== WJ) try {
              eJ.adoptStyleSheets(JJ, WJ)
            } catch (JJ) {}
            return ZJ
          }
        }), Yc((() => {
          Object.defineProperty(ZJ, "adoptedStyleSheets", {
            configurable: xJ.configurable,
            enumerable: xJ.enumerable,
            get: xJ.get,
            set: xJ.set
          })
        }))) : () => {}
      }
      var fc = new Set;

      function Xc(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const cJ = JJ.doc.defaultView;
        if (!cJ) return () => {};
        let sJ, nJ;
        ! function(JJ, ZJ) {
          const {
            mutationCb: cJ,
            mousemoveCb: eJ,
            mouseInteractionCb: sJ,
            scrollCb: nJ,
            viewportResizeCb: WJ,
            inputCb: PJ,
            mediaInteractionCb: xJ,
            styleSheetRuleCb: FJ,
            styleDeclarationCb: iJ,
            canvasMutationCb: hJ,
            fontCb: SJ,
            selectionCb: RJ,
            customElementCb: CJ
          } = JJ;
          JJ.mutationCb = function() {
            ZJ.mutation && ZJ.mutation(...arguments), cJ(...arguments)
          }, JJ.mousemoveCb = function() {
            ZJ.mousemove && ZJ.mousemove(...arguments), eJ(...arguments)
          }, JJ.mouseInteractionCb = function() {
            ZJ.mouseInteraction && ZJ.mouseInteraction(...arguments), sJ(...arguments)
          }, JJ.scrollCb = function() {
            ZJ.scroll && ZJ.scroll(...arguments), nJ(...arguments)
          }, JJ.viewportResizeCb = function() {
            ZJ.viewportResize && ZJ.viewportResize(...arguments), WJ(...arguments)
          }, JJ.inputCb = function() {
            ZJ.input && ZJ.input(...arguments), PJ(...arguments)
          }, JJ.mediaInteractionCb = function() {
            ZJ.mediaInteaction && ZJ.mediaInteaction(...arguments), xJ(...arguments)
          }, JJ.styleSheetRuleCb = function() {
            ZJ.styleSheetRule && ZJ.styleSheetRule(...arguments), FJ(...arguments)
          }, JJ.styleDeclarationCb = function() {
            ZJ.styleDeclaration && ZJ.styleDeclaration(...arguments), iJ(...arguments)
          }, JJ.canvasMutationCb = function() {
            ZJ.canvasMutation && ZJ.canvasMutation(...arguments), hJ(...arguments)
          }, JJ.fontCb = function() {
            ZJ.font && ZJ.font(...arguments), SJ(...arguments)
          }, JJ.selectionCb = function() {
            ZJ.selection && ZJ.selection(...arguments), RJ(...arguments)
          }, JJ.customElementCb = function() {
            ZJ.customElement && ZJ.customElement(...arguments), CJ(...arguments)
          }
        }(JJ, ZJ);
        const WJ = [],
          PJ = Yc((() => {
            try {
              if (nJ) try {
                nJ.destroy(), nJ.reset()
              } finally {
                const JJ = uc.indexOf(nJ); - 1 !== JJ && uc.splice(JJ, 1)
              }
              JJ.shadowDomManager.resetForDoc(JJ.doc), null == sJ || sJ.disconnect()
            } finally {
              xc(WJ)
            }
          })),
          hJ = (JJ, ZJ) => {
            const cJ = Yc((() => {
              try {
                return ZJ()
              } catch (ZJ) {
                throw fc.add(JJ), ZJ
              }
            }))();
            "function" == typeof cJ && WJ.push(cJ)
          };
        try {
          if (JJ.recordDOM && hJ("mutation", (() => {
              const ZJ = Kc(JJ, JJ.doc);
              sJ = ZJ.observer, nJ = ZJ.buffer
            })), hJ("move", (() => function(JJ) {
              let {
                mousemoveCb: ZJ,
                sampling: cJ,
                doc: eJ,
                mirror: sJ
              } = JJ;
              if (!1 === cJ.mousemove) return () => {};
              const nJ = "number" == typeof cJ.mousemove ? cJ.mousemove : 50,
                WJ = "number" == typeof cJ.mousemoveCallback ? cJ.mousemoveCallback : 500;
              let PJ, FJ = [];
              const iJ = hc(Yc((JJ => {
                  const cJ = Date.now() - PJ;
                  ZJ(FJ.map((JJ => (JJ.timeOffset -= cJ, JJ))), JJ), FJ = [], PJ = null
                })), WJ),
                hJ = Yc(hc(Yc((JJ => {
                  const ZJ = Oc(JJ),
                    {
                      clientX: cJ,
                      clientY: eJ
                    } = wc(JJ) ? JJ.changedTouches[0] : JJ;
                  PJ || (PJ = Rc()), FJ.push({
                    x: cJ,
                    y: eJ,
                    id: sJ.getId(ZJ),
                    timeOffset: Rc() - PJ
                  }), iJ("undefined" != typeof DragEvent && JJ instanceof DragEvent ? xJ.Drag : JJ instanceof MouseEvent ? xJ.MouseMove : xJ.TouchMove)
                })), nJ, {
                  trailing: !1
                })),
                SJ = [nc("mousemove", hJ, eJ), nc("touchmove", hJ, eJ), nc("drag", hJ, eJ)];
              return Yc((() => {
                SJ.forEach((JJ => JJ()))
              }))
            }(JJ))), hJ("mouseInteraction", (() => function(JJ) {
              let {
                mouseInteractionCb: ZJ,
                doc: cJ,
                mirror: sJ,
                blockClass: nJ,
                blockSelector: WJ,
                sampling: PJ
              } = JJ;
              if (!1 === PJ.mouseInteraction) return () => {};
              const xJ = !0 === PJ.mouseInteraction || void 0 === PJ.mouseInteraction ? {} : PJ.mouseInteraction,
                hJ = [];
              let SJ = null;
              return Object.keys(FJ).filter((JJ => Number.isNaN(Number(JJ)) && !JJ.endsWith("_Departed") && !1 !== xJ[JJ])).forEach((JJ => {
                let PJ = IZ(JJ);
                const xJ = (JJ => cJ => {
                  const PJ = Oc(cJ);
                  if (qc(PJ, nJ, WJ, !0)) return;
                  let xJ = null,
                    hJ = JJ;
                  if ("pointerType" in cJ) {
                    switch (cJ.pointerType) {
                      case "mouse":
                        xJ = iJ.Mouse;
                        break;
                      case "touch":
                        xJ = iJ.Touch;
                        break;
                      case "pen":
                        xJ = iJ.Pen
                    }
                    xJ === iJ.Touch && (FJ[JJ] === FJ.MouseDown ? hJ = "TouchStart" : FJ[JJ] === FJ.MouseUp && (hJ = "TouchEnd"))
                  } else wc(cJ) && (xJ = iJ.Touch);
                  null !== xJ ? (SJ = xJ, (hJ.startsWith("Touch") && xJ === iJ.Touch || hJ.startsWith("Mouse") && xJ === iJ.Mouse) && (xJ = null)) : FJ[JJ] === FJ.Click && (xJ = SJ, SJ = null);
                  const RJ = wc(cJ) ? cJ.changedTouches[0] : cJ;
                  if (!RJ) return;
                  const CJ = sJ.getId(PJ),
                    {
                      clientX: tJ,
                      clientY: gJ
                    } = RJ;
                  Yc(ZJ)(eJ({
                    type: FJ[hJ],
                    id: CJ,
                    x: tJ,
                    y: gJ
                  }, null !== xJ && {
                    pointerType: xJ
                  }))
                })(JJ);
                if (window.PointerEvent) switch (FJ[JJ]) {
                  case FJ.MouseDown:
                  case FJ.MouseUp:
                    PJ = PJ.replace("mouse", "pointer");
                    break;
                  case FJ.TouchStart:
                  case FJ.TouchEnd:
                    return
                }
                hJ.push(nc(PJ, xJ, cJ))
              })), Yc((() => {
                hJ.forEach((JJ => JJ()))
              }))
            }(JJ))), hJ("scroll", (() => lc(JJ))), hJ("viewportResize", (() => function(JJ, ZJ) {
              let {
                viewportResizeCb: cJ
              } = JJ, {
                win: eJ
              } = ZJ, sJ = -1, nJ = -1;
              return nc("resize", Yc(hc(Yc((() => {
                const JJ = tc(),
                  ZJ = gc();
                sJ === JJ && nJ === ZJ || (cJ({
                  width: Number(ZJ),
                  height: Number(JJ)
                }), sJ = JJ, nJ = ZJ)
              })), 200)), eJ)
            }(JJ, {
              win: cJ
            }))), hJ("input", (() => function(JJ) {
              let {
                inputCb: ZJ,
                doc: cJ,
                mirror: sJ,
                blockClass: nJ,
                blockSelector: WJ,
                ignoreClass: PJ,
                ignoreSelector: xJ,
                maskInputOptions: FJ,
                maskInputFn: iJ,
                sampling: hJ,
                userTriggeredOnInput: SJ
              } = JJ;

              function RJ(JJ) {
                let ZJ = Oc(JJ);
                const eJ = JJ.isTrusted,
                  sJ = cJ.defaultView;
                if (ZJ && sJ && !(ZJ instanceof sJ.HTMLElement)) return;
                const hJ = ZJ && ZJ.tagName;
                if (ZJ && "OPTION" === hJ && (ZJ = aJ.parentElement(ZJ)), !ZJ || !hJ || 0 > yc.indexOf(hJ) || qc(ZJ, nJ, WJ, !0)) return;
                if (ZJ.classList.contains(PJ) || xJ && ZJ.matches(xJ)) return;
                let RJ = ZJ.value,
                  tJ = !1;
                const gJ = bZ(ZJ) || "";
                "radio" === gJ || "checkbox" === gJ ? tJ = ZJ.checked : (FJ[hJ.toLowerCase()] || FJ[gJ]) && (RJ = jZ({
                  element: ZJ,
                  maskInputOptions: FJ,
                  tagName: hJ,
                  type: gJ,
                  value: RJ,
                  maskInputFn: iJ
                })), CJ(ZJ, SJ ? {
                  text: RJ,
                  isChecked: tJ,
                  userTriggered: eJ
                } : {
                  text: RJ,
                  isChecked: tJ
                });
                const pJ = ZJ.name;
                "radio" === gJ && pJ && tJ && cJ.querySelectorAll(`input[type="radio"][name="${pJ}"]`).forEach((JJ => {
                  if (JJ !== ZJ) {
                    const ZJ = JJ.value;
                    CJ(JJ, SJ ? {
                      text: ZJ,
                      isChecked: !tJ,
                      userTriggered: !1
                    } : {
                      text: ZJ,
                      isChecked: !tJ
                    })
                  }
                }))
              }

              function CJ(JJ, cJ) {
                const nJ = Dc.get(JJ);
                if (!nJ || nJ.text !== cJ.text || nJ.isChecked !== cJ.isChecked) {
                  Dc.set(JJ, cJ);
                  const nJ = sJ.getId(JJ);
                  Yc(ZJ)(eJ(eJ({}, cJ), {}, {
                    id: nJ
                  }))
                }
              }
              const tJ = ("last" === hJ.input ? ["change"] : ["input", "change"]).map((JJ => nc(JJ, Yc(RJ), cJ))),
                gJ = cJ.defaultView;
              if (!gJ) return () => {
                tJ.forEach((JJ => JJ()))
              };
              const pJ = gJ.Object.getOwnPropertyDescriptor(gJ.HTMLInputElement.prototype, "value");
              return pJ && pJ.set && tJ.push(...[
                [gJ.HTMLInputElement.prototype, "value"],
                [gJ.HTMLInputElement.prototype, "checked"],
                [gJ.HTMLSelectElement.prototype, "value"],
                [gJ.HTMLTextAreaElement.prototype, "value"],
                [gJ.HTMLSelectElement.prototype, "selectedIndex"],
                [gJ.HTMLOptionElement.prototype, "selected"]
              ].map((JJ => Sc(JJ[0], JJ[1], {
                set() {
                  Yc(RJ)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, gJ)))), Yc((() => {
                xc(tJ)
              }))
            }(JJ))), hJ("mediaInteraction", (() => function(JJ) {
              let {
                mediaInteractionCb: ZJ,
                blockClass: cJ,
                blockSelector: eJ,
                mirror: sJ,
                sampling: nJ,
                doc: WJ
              } = JJ;
              const PJ = Yc((JJ => hc(Yc((nJ => {
                  const WJ = Oc(nJ);
                  if (!WJ || qc(WJ, cJ, eJ, !0)) return;
                  const {
                    currentTime: PJ,
                    volume: xJ,
                    muted: FJ,
                    playbackRate: iJ,
                    loop: hJ
                  } = WJ;
                  ZJ({
                    type: JJ,
                    id: sJ.getId(WJ),
                    currentTime: PJ,
                    volume: xJ,
                    muted: FJ,
                    playbackRate: iJ,
                    loop: hJ
                  })
                })), nJ.media || 500))),
                xJ = [nc("play", PJ(SJ.Play), WJ), nc("pause", PJ(SJ.Pause), WJ), nc("seeked", PJ(SJ.Seeked), WJ), nc("volumechange", PJ(SJ.VolumeChange), WJ), nc("ratechange", PJ(SJ.RateChange), WJ)];
              return Yc((() => {
                xJ.forEach((JJ => JJ()))
              }))
            }(JJ))), JJ.recordDOM) {
            const ZJ = function(JJ) {
              const ZJ = new Map,
                cJ = new Set;
              let eJ = !0;
              const sJ = JJ => {
                  if (eJ) try {
                    JJ()
                  } catch (JJ) {}
                },
                nJ = JJ => {
                  var cJ;
                  const eJ = ZJ.get(JJ);
                  if (eJ) {
                    for (; null === (cJ = eJ[0]) || void 0 === cJ ? void 0 : cJ.ready;) {
                      const JJ = eJ.shift();
                      (null == JJ ? void 0 : JJ.emit) && sJ(JJ.emit)
                    }
                    0 === eJ.length && ZJ.delete(JJ)
                  }
                };
              return {
                queueMutation(JJ, cJ) {
                  if (!JJ) return void sJ(cJ);
                  const eJ = ZJ.get(JJ);
                  eJ ? (eJ.push({
                    emit: cJ,
                    ready: !0
                  }), nJ(JJ)) : sJ(cJ)
                },
                queuePendingMutation(WJ, PJ, xJ) {
                  if (!eJ) return () => {};
                  let FJ = ZJ.get(WJ);
                  FJ || (FJ = [], ZJ.set(WJ, FJ));
                  const iJ = {
                    emit: PJ,
                    ready: !1
                  };
                  FJ.push(iJ);
                  let hJ, SJ = !1,
                    RJ = !1;
                  const CJ = () => {
                    SJ || RJ || (SJ = !0, void 0 !== hJ && cJ.delete(hJ), iJ.ready = !0, iJ.emit = void 0, nJ(WJ))
                  };
                  try {
                    hJ = JJ.setTimeout(CJ, 5e3), SJ || RJ ? JJ.clearTimeout(hJ) : cJ.add(hJ)
                  } catch (JJ) {
                    CJ()
                  }
                  return ZJ => {
                    !RJ && eJ && (RJ = !0, void 0 !== hJ && (JJ.clearTimeout(hJ), cJ.delete(hJ)), SJ ? ZJ && sJ(xJ) : (iJ.ready = !0, ZJ || (iJ.emit = void 0), nJ(WJ)))
                  }
                },
                reset() {
                  eJ = !1, cJ.forEach((ZJ => JJ.clearTimeout(ZJ))), cJ.clear(), ZJ.clear()
                }
              }
            }(cJ);
            WJ.push(ZJ.reset), hJ("styleSheet", (() => function(JJ, ZJ) {
              let {
                styleSheetRuleCb: cJ,
                mirror: eJ,
                stylesheetManager: sJ
              } = JJ, {
                win: nJ,
                mutationQueue: WJ
              } = ZJ;
              if (!nJ.CSSStyleSheet || !nJ.CSSStyleSheet.prototype) return () => {};
              const PJ = nJ.CSSStyleSheet.prototype.insertRule;
              nJ.CSSStyleSheet.prototype.insertRule = new Proxy(PJ, {
                apply: Yc(((JJ, ZJ, nJ) => {
                  const [PJ] = nJ, xJ = JJ.apply(ZJ, nJ);
                  sJ.onCssomSheetMutation(ZJ);
                  const {
                    id: FJ,
                    styleId: iJ
                  } = rc(ZJ, eJ, sJ.styleMirror);
                  return (FJ && -1 !== FJ || iJ && -1 !== iJ) && WJ.queueMutation(ZJ, (() => cJ({
                    id: FJ,
                    styleId: iJ,
                    adds: [{
                      rule: PJ,
                      index: xJ
                    }]
                  }))), xJ
                }), "host")
              }), nJ.CSSStyleSheet.prototype.addRule = function(JJ, ZJ) {
                let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return nJ.CSSStyleSheet.prototype.insertRule.apply(this, [`${JJ} { ${ZJ} }`, cJ])
              };
              const xJ = nJ.CSSStyleSheet.prototype.deleteRule;
              let FJ, iJ;
              nJ.CSSStyleSheet.prototype.deleteRule = new Proxy(xJ, {
                apply: Yc(((JJ, ZJ, nJ) => {
                  const [PJ] = nJ, xJ = JJ.apply(ZJ, nJ);
                  sJ.onCssomSheetMutation(ZJ);
                  const {
                    id: FJ,
                    styleId: iJ
                  } = rc(ZJ, eJ, sJ.styleMirror);
                  return (FJ && -1 !== FJ || iJ && -1 !== iJ) && WJ.queueMutation(ZJ, (() => cJ({
                    id: FJ,
                    styleId: iJ,
                    removes: [{
                      index: PJ
                    }]
                  }))), xJ
                }), "host")
              }), nJ.CSSStyleSheet.prototype.removeRule = function(JJ) {
                return nJ.CSSStyleSheet.prototype.deleteRule.apply(this, [JJ])
              }, nJ.CSSStyleSheet.prototype.replace && (FJ = nJ.CSSStyleSheet.prototype.replace, nJ.CSSStyleSheet.prototype.replace = new Proxy(FJ, {
                apply: Yc(((JJ, ZJ, nJ) => {
                  const [PJ] = nJ, xJ = JJ.apply(ZJ, nJ);
                  try {
                    const JJ = null == xJ ? void 0 : xJ.then;
                    if (ZJ.ownerNode || !xJ || "function" != typeof JJ) return xJ;
                    sJ.onCssomSheetMutation(ZJ);
                    const {
                      id: nJ,
                      styleId: FJ
                    } = rc(ZJ, eJ, sJ.styleMirror);
                    if (!(nJ && -1 !== nJ || FJ && -1 !== FJ)) return xJ;
                    const iJ = WJ.queuePendingMutation(ZJ, (() => cJ({
                      id: nJ,
                      styleId: FJ,
                      replace: PJ
                    })), (() => {
                      const JJ = hZ(ZJ);
                      null !== JJ && cJ({
                        id: nJ,
                        styleId: FJ,
                        replace: JJ
                      })
                    }));
                    try {
                      JJ.call(xJ, (() => iJ(!0)), (() => iJ(!1)))
                    } catch (cJ) {
                      iJ(!1)
                    }
                  } catch (cJ) {}
                  return xJ
                }), "host")
              })), nJ.CSSStyleSheet.prototype.replaceSync && (iJ = nJ.CSSStyleSheet.prototype.replaceSync, nJ.CSSStyleSheet.prototype.replaceSync = new Proxy(iJ, {
                apply: Yc(((JJ, ZJ, nJ) => {
                  const [PJ] = nJ, xJ = JJ.apply(ZJ, nJ);
                  sJ.onCssomSheetMutation(ZJ);
                  const {
                    id: FJ,
                    styleId: iJ
                  } = rc(ZJ, eJ, sJ.styleMirror);
                  return (FJ && -1 !== FJ || iJ && -1 !== iJ) && WJ.queueMutation(ZJ, (() => cJ({
                    id: FJ,
                    styleId: iJ,
                    replaceSync: PJ
                  }))), xJ
                }), "host")
              }));
              const hJ = {};
              Tc("CSSGroupingRule") ? hJ.CSSGroupingRule = nJ.CSSGroupingRule : (Tc("CSSMediaRule") && (hJ.CSSMediaRule = nJ.CSSMediaRule), Tc("CSSConditionRule") && (hJ.CSSConditionRule = nJ.CSSConditionRule), Tc("CSSSupportsRule") && (hJ.CSSSupportsRule = nJ.CSSSupportsRule));
              const SJ = {};
              return Object.entries(hJ).forEach((JJ => {
                let [ZJ, nJ] = JJ;
                SJ[ZJ] = {
                  insertRule: nJ.prototype.insertRule,
                  deleteRule: nJ.prototype.deleteRule
                }, nJ.prototype.insertRule = new Proxy(SJ[ZJ].insertRule, {
                  apply: Yc(((JJ, ZJ, nJ) => {
                    const [PJ] = nJ, xJ = JJ.apply(ZJ, nJ);
                    sJ.onCssomSheetMutation(ZJ.parentStyleSheet);
                    const {
                      id: FJ,
                      styleId: iJ
                    } = rc(ZJ.parentStyleSheet, eJ, sJ.styleMirror);
                    if (ZJ.parentStyleSheet && (FJ && -1 !== FJ || iJ && -1 !== iJ)) {
                      const JJ = [...Bc(ZJ), xJ];
                      WJ.queueMutation(ZJ.parentStyleSheet, (() => cJ({
                        id: FJ,
                        styleId: iJ,
                        adds: [{
                          rule: PJ,
                          index: JJ
                        }]
                      })))
                    }
                    return xJ
                  }), "host")
                }), nJ.prototype.deleteRule = new Proxy(SJ[ZJ].deleteRule, {
                  apply: Yc(((JJ, ZJ, nJ) => {
                    const [PJ] = nJ, xJ = JJ.apply(ZJ, nJ);
                    sJ.onCssomSheetMutation(ZJ.parentStyleSheet);
                    const {
                      id: FJ,
                      styleId: iJ
                    } = rc(ZJ.parentStyleSheet, eJ, sJ.styleMirror);
                    if (ZJ.parentStyleSheet && (FJ && -1 !== FJ || iJ && -1 !== iJ)) {
                      const JJ = [...Bc(ZJ), PJ];
                      WJ.queueMutation(ZJ.parentStyleSheet, (() => cJ({
                        id: FJ,
                        styleId: iJ,
                        removes: [{
                          index: JJ
                        }]
                      })))
                    }
                    return xJ
                  }), "host")
                })
              })), Yc((() => {
                nJ.CSSStyleSheet.prototype.insertRule = PJ, nJ.CSSStyleSheet.prototype.deleteRule = xJ, FJ && (nJ.CSSStyleSheet.prototype.replace = FJ), iJ && (nJ.CSSStyleSheet.prototype.replaceSync = iJ), Object.entries(hJ).forEach((JJ => {
                  let [ZJ, cJ] = JJ;
                  cJ.prototype.insertRule = SJ[ZJ].insertRule, cJ.prototype.deleteRule = SJ[ZJ].deleteRule
                }))
              }))
            }(JJ, {
              win: cJ,
              mutationQueue: ZJ
            }))), hJ("adoptedStyleSheet", (() => mc(JJ, JJ.doc))), hJ("styleDeclaration", (() => function(JJ, ZJ) {
              let {
                styleDeclarationCb: cJ,
                mirror: eJ,
                ignoreCSSAttributes: sJ,
                stylesheetManager: nJ
              } = JJ, {
                win: WJ,
                mutationQueue: PJ
              } = ZJ;
              const xJ = WJ.CSSStyleDeclaration.prototype.setProperty;
              WJ.CSSStyleDeclaration.prototype.setProperty = new Proxy(xJ, {
                apply: Yc(((JJ, ZJ, WJ) => {
                  var xJ;
                  const [FJ, iJ, hJ] = WJ, SJ = JJ.apply(ZJ, WJ);
                  if (sJ.has(FJ)) return SJ;
                  const RJ = null === (xJ = ZJ.parentRule) || void 0 === xJ ? void 0 : xJ.parentStyleSheet;
                  nJ.onCssomSheetMutation(RJ);
                  const {
                    id: CJ,
                    styleId: tJ
                  } = rc(RJ, eJ, nJ.styleMirror);
                  if (CJ && -1 !== CJ || tJ && -1 !== tJ) {
                    const JJ = Bc(ZJ.parentRule);
                    PJ.queueMutation(RJ, (() => cJ({
                      id: CJ,
                      styleId: tJ,
                      set: {
                        property: FJ,
                        value: iJ,
                        priority: hJ
                      },
                      index: JJ
                    })))
                  }
                  return SJ
                }), "host")
              });
              const FJ = WJ.CSSStyleDeclaration.prototype.removeProperty;
              return WJ.CSSStyleDeclaration.prototype.removeProperty = new Proxy(FJ, {
                apply: Yc(((JJ, ZJ, WJ) => {
                  var xJ;
                  const [FJ] = WJ, iJ = JJ.apply(ZJ, WJ);
                  if (sJ.has(FJ)) return iJ;
                  const hJ = null === (xJ = ZJ.parentRule) || void 0 === xJ ? void 0 : xJ.parentStyleSheet;
                  nJ.onCssomSheetMutation(hJ);
                  const {
                    id: SJ,
                    styleId: RJ
                  } = rc(hJ, eJ, nJ.styleMirror);
                  if (SJ && -1 !== SJ || RJ && -1 !== RJ) {
                    const JJ = Bc(ZJ.parentRule);
                    PJ.queueMutation(hJ, (() => cJ({
                      id: SJ,
                      styleId: RJ,
                      remove: {
                        property: FJ
                      },
                      index: JJ
                    })))
                  }
                  return iJ
                }), "host")
              }), Yc((() => {
                WJ.CSSStyleDeclaration.prototype.setProperty = xJ, WJ.CSSStyleDeclaration.prototype.removeProperty = FJ
              }))
            }(JJ, {
              win: cJ,
              mutationQueue: ZJ
            }))), JJ.collectFonts && hJ("font", (() => function(JJ) {
              let {
                fontCb: ZJ,
                doc: cJ
              } = JJ;
              const eJ = cJ.defaultView;
              if (!eJ) return () => {};
              const sJ = [],
                nJ = new WeakMap,
                WJ = eJ.FontFace;
              eJ.FontFace = function(JJ, ZJ, cJ) {
                const eJ = new WJ(JJ, ZJ, cJ);
                return nJ.set(eJ, {
                  family: JJ,
                  buffer: "string" != typeof ZJ,
                  descriptors: cJ,
                  fontSource: "string" == typeof ZJ ? ZJ : JSON.stringify(Array.from(new Uint8Array(ZJ)))
                }), eJ
              };
              const PJ = HJ(cJ.fonts, "add", (function(JJ) {
                return function(cJ) {
                  return setTimeout(Yc((() => {
                    const JJ = nJ.get(cJ);
                    JJ && (ZJ(JJ), nJ.delete(cJ))
                  })), 0), JJ.apply(this, [cJ])
                }
              }));
              return sJ.push((() => {
                eJ.FontFace = WJ
              })), sJ.push(PJ), Yc((() => {
                sJ.forEach((JJ => JJ()))
              }))
            }(JJ)))
          }
          hJ("selection", (() => function(JJ) {
            const {
              doc: ZJ,
              mirror: cJ,
              blockClass: eJ,
              blockSelector: sJ,
              selectionCb: nJ
            } = JJ;
            let WJ = !0;
            const PJ = Yc((() => {
              const JJ = ZJ.getSelection();
              if (!JJ || WJ && (null == JJ ? void 0 : JJ.isCollapsed)) return;
              WJ = JJ.isCollapsed || !1;
              const PJ = [],
                xJ = JJ.rangeCount || 0;
              for (let ZJ = 0; xJ > ZJ; ZJ++) {
                const {
                  startContainer: nJ,
                  startOffset: WJ,
                  endContainer: xJ,
                  endOffset: FJ
                } = JJ.getRangeAt(ZJ);
                qc(nJ, eJ, sJ, !0) || qc(xJ, eJ, sJ, !0) || PJ.push({
                  start: cJ.getId(nJ),
                  startOffset: WJ,
                  end: cJ.getId(xJ),
                  endOffset: FJ
                })
              }
              nJ({
                Mg: PJ
              })
            }));
            return PJ(), nc("selectionchange", PJ)
          }(JJ))), hJ("customElement", (() => function(JJ) {
            let {
              doc: ZJ,
              customElementCb: cJ
            } = JJ;
            const eJ = ZJ.defaultView;
            return eJ && eJ.customElements ? HJ(eJ.customElements, "define", (function(JJ) {
              return function(ZJ, eJ, sJ) {
                try {
                  cJ({
                    define: {
                      name: ZJ
                    }
                  })
                } catch (JJ) {
                  console.warn(`Custom element callback failed for ${ZJ}`)
                }
                return JJ.apply(this, [ZJ, eJ, sJ])
              }
            })) : () => {}
          }(JJ)));
          for (const ZJ of JJ.plugins) hJ(`plugin:${ZJ.name}`, (() => ZJ.observer(ZJ.callback, cJ, ZJ.options)))
        } catch (JJ) {
          try {
            PJ()
          } catch (JJ) {}
          throw JJ
        }
        return PJ
      }

      function Uc(JJ) {
        return void 0 !== window[JJ]
      }

      function Tc(JJ) {
        return Boolean(void 0 !== window[JJ] && window[JJ].prototype && "insertRule" in window[JJ].prototype && "deleteRule" in window[JJ].prototype)
      }
      var oc = class {
          constructor(JJ) {
            sZ(this, "generateIdFn", void 0), sZ(this, "iframeRemoteIdToLocalIdMap", new WeakMap), sZ(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = JJ
          }
          getId(JJ, ZJ, cJ, eJ) {
            if (0 > ZJ) return ZJ;
            const sJ = cJ || this.getRemoteIdToLocalIdMap(JJ),
              nJ = eJ || this.getLocalIdToRemoteIdMap(JJ);
            let WJ = sJ.get(ZJ);
            return void 0 === WJ && (WJ = this.generateIdFn(), sJ.set(ZJ, WJ), nJ.set(WJ, ZJ)), WJ
          }
          getIds(JJ, ZJ) {
            const cJ = this.getRemoteIdToLocalIdMap(JJ),
              eJ = this.getLocalIdToRemoteIdMap(JJ);
            return ZJ.map((ZJ => this.getId(JJ, ZJ, cJ, eJ)))
          }
          getRemoteId(JJ, ZJ, cJ) {
            var eJ;
            return "number" != typeof ZJ || 0 > ZJ ? ZJ : null !== (eJ = (cJ || this.getLocalIdToRemoteIdMap(JJ)).get(ZJ)) && void 0 !== eJ ? eJ : -1
          }
          getRemoteIds(JJ, ZJ) {
            const cJ = this.getLocalIdToRemoteIdMap(JJ);
            return ZJ.map((ZJ => this.getRemoteId(JJ, ZJ, cJ)))
          }
          reset(JJ) {
            if (!JJ) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(JJ), this.iframeLocalIdToRemoteIdMap.delete(JJ)
          }
          getRemoteIdToLocalIdMap(JJ) {
            let ZJ = this.iframeRemoteIdToLocalIdMap.get(JJ);
            return ZJ || (ZJ = new Map, this.iframeRemoteIdToLocalIdMap.set(JJ, ZJ)), ZJ
          }
          getLocalIdToRemoteIdMap(JJ) {
            let ZJ = this.iframeLocalIdToRemoteIdMap.get(JJ);
            return ZJ || (ZJ = new Map, this.iframeLocalIdToRemoteIdMap.set(JJ, ZJ)), ZJ
          }
        },
        Je = class {
          constructor(JJ) {
            sZ(this, "iframes", new WeakMap), sZ(this, "crossOriginIframeMap", new WeakMap), sZ(this, "crossOriginIframeMirror", new oc(MZ)), sZ(this, "crossOriginIframeStyleMirror", void 0), sZ(this, "crossOriginIframeRootIdMap", new WeakMap), sZ(this, "mirror", void 0), sZ(this, "mutationCb", void 0), sZ(this, "wrappedEmit", void 0), sZ(this, "loadListener", void 0), sZ(this, "pageHideListener", void 0), sZ(this, "stylesheetManager", void 0), sZ(this, "recordCrossOriginIframes", void 0), sZ(this, "messageHandler", void 0), sZ(this, "nestedIframeListeners", new Map), sZ(this, "attachedWindows", new WeakMap), sZ(this, "attachedDocuments", new WeakMap), sZ(this, "attachedIframes", new Map), sZ(this, "loadListenerDisposers", new WeakMap), sZ(this, "iframeElementsById", new Map), sZ(this, "pageHideHandlers", new WeakMap), this.mutationCb = JJ.mutationCb, this.wrappedEmit = JJ.wrappedEmit, this.stylesheetManager = JJ.stylesheetManager, this.recordCrossOriginIframes = JJ.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new oc(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = JJ.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(JJ) {
            this.iframes.set(JJ, !0), JJ.contentWindow && this.crossOriginIframeMap.set(JJ.contentWindow, JJ)
          }
          registerLoadListenerDisposer(JJ, ZJ) {
            let cJ = this.loadListenerDisposers.get(JJ);
            cJ || (cJ = new Set, this.loadListenerDisposers.set(JJ, cJ)), cJ.add(ZJ);
            const eJ = this.mirror.getId(JJ); - 1 !== eJ && this.iframeElementsById.set(eJ, JJ)
          }
          getIframeElementById(JJ) {
            var ZJ, cJ, eJ;
            return null !== (ZJ = null !== (cJ = null === (eJ = this.attachedIframes.get(JJ)) || void 0 === eJ ? void 0 : eJ.element) && void 0 !== cJ ? cJ : this.iframeElementsById.get(JJ)) && void 0 !== ZJ ? ZJ : null
          }
          forgetIframeId(JJ) {
            this.attachedIframes.delete(JJ), this.iframeElementsById.delete(JJ)
          }
          disposeLoadListeners(JJ) {
            const ZJ = this.loadListenerDisposers.get(JJ);
            ZJ && (ZJ.forEach((JJ => Pc(JJ))), this.loadListenerDisposers.delete(JJ))
          }
          removePageHideListener(JJ) {
            const ZJ = this.pageHideHandlers.get(JJ);
            ZJ && (ZJ.forEach((JJ => {
              let {
                win: ZJ,
                handler: cJ
              } = JJ;
              Wc(ZJ, "pagehide", cJ)
            })), this.pageHideHandlers.delete(JJ))
          }
          addLoadListener(JJ) {
            this.loadListener = JJ
          }
          addPageHideListener(JJ) {
            this.pageHideListener = JJ
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(JJ, ZJ) {
            const cJ = this.mirror.getId(JJ);
            return this.attachedIframes.set(cJ, {
              element: JJ,
              content: ZJ
            }), cJ
          }
          attachIframe(JJ, ZJ) {
            var cJ;
            const eJ = this.trackIframeContent(JJ, ZJ);
            if (JJ.contentDocument) {
              let ZJ = this.attachedDocuments.get(JJ);
              ZJ || (ZJ = new Set, this.attachedDocuments.set(JJ, ZJ)), ZJ.add(JJ.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: eJ,
                nextId: null,
                node: ZJ
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const sJ = JJ.contentWindow;
            if (this.recordCrossOriginIframes && sJ && !this.nestedIframeListeners.has(sJ)) {
              const ZJ = this.handleMessage.bind(this);
              Pc((() => {
                sJ.addEventListener("message", ZJ), this.nestedIframeListeners.set(sJ, ZJ);
                let cJ = this.attachedWindows.get(JJ);
                cJ || (cJ = new Set, this.attachedWindows.set(JJ, cJ)), cJ.add(sJ)
              }))
            }
            Pc((() => {
              const ZJ = JJ.contentWindow;
              if (!ZJ) return;
              let cJ = this.pageHideHandlers.get(JJ);
              if (cJ)
                for (const JJ of cJ)
                  if (JJ.win === ZJ) return;
              const eJ = () => {
                var ZJ;
                null === (ZJ = this.pageHideListener) || void 0 === ZJ || ZJ.call(this, JJ), JJ.contentDocument && this.mirror.removeNodeFromMap(JJ.contentDocument)
              };
              ZJ.addEventListener("pagehide", eJ), cJ || (cJ = new Set, this.pageHideHandlers.set(JJ, cJ)), cJ.add({
                win: ZJ,
                handler: eJ
              })
            })), null === (cJ = this.loadListener) || void 0 === cJ || cJ.call(this, JJ), JJ.contentDocument && JJ.contentDocument.adoptedStyleSheets && JJ.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(JJ.contentDocument.adoptedStyleSheets, this.mirror.getId(JJ.contentDocument))
          }
          handleMessage(JJ) {
            const ZJ = JJ;
            if ("rrweb" !== ZJ.data.type || ZJ.origin !== ZJ.data.origin) return;
            if (!JJ.source) return;
            const cJ = this.crossOriginIframeMap.get(JJ.source);
            if (!cJ) return;
            const eJ = this.transformCrossOriginEvent(cJ, ZJ.data.event);
            eJ && this.wrappedEmit(eJ, ZJ.data.isCheckout)
          }
          transformCrossOriginEvent(JJ, ZJ) {
            switch (ZJ.type) {
              case PJ.FullSnapshot: {
                this.crossOriginIframeMirror.reset(JJ), this.crossOriginIframeStyleMirror.reset(JJ), this.replaceIdOnNode(ZJ.data.node, JJ);
                const cJ = ZJ.data.node.id;
                return this.crossOriginIframeRootIdMap.set(JJ, cJ), this.patchRootIdOnNode(ZJ.data.node, cJ), this.trackIframeContent(JJ, ZJ.data.node), {
                  timestamp: ZJ.timestamp,
                  type: PJ.IncrementalSnapshot,
                  data: {
                    source: xJ.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(JJ),
                      nextId: null,
                      node: ZJ.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case PJ.Meta:
              case PJ.Load:
              case PJ.DomContentLoaded:
                return !1;
              case PJ.Plugin:
                return ZJ;
              case PJ.Custom:
                return this.replaceIds(ZJ.data.payload, JJ, ["id", "parentId", "previousId", "nextId"]), ZJ;
              case PJ.IncrementalSnapshot:
                switch (ZJ.data.source) {
                  case xJ.Mutation:
                    return ZJ.data.adds.forEach((ZJ => {
                      this.replaceIds(ZJ, JJ, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(ZJ.node, JJ);
                      const cJ = this.crossOriginIframeRootIdMap.get(JJ);
                      cJ && this.patchRootIdOnNode(ZJ.node, cJ)
                    })), ZJ.data.removes.forEach((ZJ => {
                      this.replaceIds(ZJ, JJ, ["parentId", "id"])
                    })), ZJ.data.attributes.forEach((ZJ => {
                      this.replaceIds(ZJ, JJ, ["id"])
                    })), ZJ.data.texts.forEach((ZJ => {
                      this.replaceIds(ZJ, JJ, ["id"])
                    })), ZJ;
                  case xJ.Drag:
                  case xJ.TouchMove:
                  case xJ.MouseMove:
                    return ZJ.data.positions.forEach((ZJ => {
                      this.replaceIds(ZJ, JJ, ["id"])
                    })), ZJ;
                  case xJ.ViewportResize:
                    return !1;
                  case xJ.MediaInteraction:
                  case xJ.MouseInteraction:
                  case xJ.Scroll:
                  case xJ.CanvasMutation:
                  case xJ.Input:
                    return this.replaceIds(ZJ.data, JJ, ["id"]), ZJ;
                  case xJ.StyleSheetRule:
                  case xJ.StyleDeclaration:
                    return this.replaceIds(ZJ.data, JJ, ["id"]), this.replaceStyleIds(ZJ.data, JJ, ["styleId"]), ZJ;
                  case xJ.Font:
                    return ZJ;
                  case xJ.Selection:
                    return ZJ.data.Mg.forEach((ZJ => {
                      this.replaceIds(ZJ, JJ, ["start", "end"])
                    })), ZJ;
                  case xJ.AdoptedStyleSheet:
                    var cJ;
                    return this.replaceIds(ZJ.data, JJ, ["id"]), this.replaceStyleIds(ZJ.data, JJ, ["styleIds"]), null === (cJ = ZJ.data.styles) || void 0 === cJ || cJ.forEach((ZJ => {
                      this.replaceStyleIds(ZJ, JJ, ["styleId"])
                    })), ZJ
                }
            }
            return !1
          }
          replace(JJ, ZJ, cJ, eJ) {
            for (const sJ of eJ)(Array.isArray(ZJ[sJ]) || "number" == typeof ZJ[sJ]) && (ZJ[sJ] = Array.isArray(ZJ[sJ]) ? JJ.getIds(cJ, ZJ[sJ]) : JJ.getId(cJ, ZJ[sJ]));
            return ZJ
          }
          replaceIds(JJ, ZJ, cJ) {
            return this.replace(this.crossOriginIframeMirror, JJ, ZJ, cJ)
          }
          replaceStyleIds(JJ, ZJ, cJ) {
            return this.replace(this.crossOriginIframeStyleMirror, JJ, ZJ, cJ)
          }
          replaceIdOnNode(JJ, ZJ) {
            this.replaceIds(JJ, ZJ, ["id", "rootId"]), "childNodes" in JJ && JJ.childNodes.forEach((JJ => {
              this.replaceIdOnNode(JJ, ZJ)
            }))
          }
          patchRootIdOnNode(JJ, ZJ) {
            JJ.type === RJ.Document || JJ.rootId || (JJ.rootId = ZJ), "childNodes" in JJ && JJ.childNodes.forEach((JJ => {
              this.patchRootIdOnNode(JJ, ZJ)
            }))
          }
          removeIframeById(JJ) {
            const ZJ = this.attachedIframes.get(JJ),
              cJ = (null == ZJ ? void 0 : ZJ.element) || this.iframeElementsById.get(JJ) || this.mirror.weJ(JJ);
            if (this.iframeElementsById.delete(JJ), cJ) {
              const JJ = cJ.contentWindow,
                ZJ = this.attachedWindows.get(cJ);
              ZJ && (ZJ.forEach((JJ => {
                const ZJ = this.nestedIframeListeners.get(JJ);
                ZJ && (Wc(JJ, "message", ZJ), this.nestedIframeListeners.delete(JJ)), this.crossOriginIframeMap.delete(JJ)
              })), this.attachedWindows.delete(cJ)), JJ && this.nestedIframeListeners.has(JJ) && (Wc(JJ, "message", this.nestedIframeListeners.get(JJ)), this.nestedIframeListeners.delete(JJ)), JJ && this.crossOriginIframeMap.delete(JJ), this.iframes.delete(cJ), this.disposeLoadListeners(cJ), this.removePageHideListener(cJ);
              const eJ = this.attachedDocuments.get(cJ);
              eJ && (eJ.forEach((JJ => {
                Pc((() => this.mirror.removeNodeFromMap(JJ)))
              })), Pc((() => Nc(cJ, eJ))), this.attachedDocuments.delete(cJ))
            }
            ZJ && this.attachedIframes.delete(JJ)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const JJ = [];
            this.attachedIframes.forEach(((ZJ, cJ) => {
              this.mirror.has(cJ) || JJ.push(cJ)
            })), JJ.forEach((JJ => this.removeIframeById(JJ)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((JJ, ZJ) => {
              let {
                content: cJ
              } = JJ;
              this.mirror.has(ZJ) ? this.mutationCb({
                adds: [{
                  parentId: ZJ,
                  nextId: null,
                  node: cJ
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(ZJ)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && Wc(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((JJ, ZJ) => {
              Wc(ZJ, "message", JJ)
            })), this.nestedIframeListeners.clear();
            const JJ = new Set;
            this.iframeElementsById.forEach((ZJ => JJ.add(ZJ))), this.attachedIframes.forEach((ZJ => {
              let {
                element: cJ
              } = ZJ;
              return JJ.add(cJ)
            })), JJ.forEach((JJ => {
              this.disposeLoadListeners(JJ), this.removePageHideListener(JJ)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        Ze = class {
          constructor(JJ) {
            sZ(this, "shadowDoms", new WeakSet), sZ(this, "mutationCb", void 0), sZ(this, "scrollCb", void 0), sZ(this, "bypassOptions", void 0), sZ(this, "mirror", void 0), sZ(this, "restoreHandlers", []), this.mutationCb = JJ.mutationCb, this.scrollCb = JJ.scrollCb, this.bypassOptions = JJ.bypassOptions, this.mirror = JJ.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(JJ, ZJ) {
            var cJ, sJ;
            if (!PZ(JJ)) return;
            if (this.shadowDoms.has(JJ)) return;
            this.shadowDoms.add(JJ);
            const nJ = null !== (cJ = null === (sJ = aJ.host(JJ)) || void 0 === sJ ? void 0 : sJ.ownerDocument) && void 0 !== cJ ? cJ : ZJ,
              {
                observer: WJ,
                buffer: PJ
              } = Kc(eJ(eJ({}, this.bypassOptions), {}, {
                doc: nJ,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), JJ);
            this.restoreHandlers.push({
              doc: nJ,
              handler() {
                WJ.disconnect(), PJ.destroy(), PJ.releaseCanvasManager();
                const JJ = uc.indexOf(PJ); - 1 !== JJ && uc.splice(JJ, 1)
              }
            }), this.restoreHandlers.push({
              doc: nJ,
              handler: lc(eJ(eJ({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: JJ,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              JJ.adoptedStyleSheets && JJ.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(JJ.adoptedStyleSheets, this.mirror.getId(aJ.host(JJ))), this.restoreHandlers.push({
                doc: nJ,
                handler: mc({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, JJ)
              })
            }), 0)
          }
          observeAttachShadow(JJ) {
            Pc((() => {
              const ZJ = JJ.contentWindow,
                cJ = JJ.contentDocument;
              ZJ && cJ && this.patchAttachShadow(ZJ.Element, cJ)
            }))
          }
          patchAttachShadow(JJ, ZJ) {
            const cJ = this;
            this.restoreHandlers.push({
              doc: ZJ,
              handler: HJ(JJ.prototype, "attachShadow", (function(JJ) {
                return function(eJ) {
                  const sJ = JJ.call(this, eJ),
                    nJ = aJ.shadowRoot(this);
                  return nJ && ac(this) && cJ.addShadowRoot(nJ, ZJ), sJ
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((JJ => {
              let {
                handler: ZJ
              } = JJ;
              try {
                ZJ()
              } catch (ZJ) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(JJ) {
            const ZJ = [];
            for (const cJ of this.restoreHandlers)
              if (cJ.doc === JJ) try {
                cJ.handler()
              } catch (JJ) {} else ZJ.push(cJ);
            this.restoreHandlers = ZJ
          }
        },
        ce = "skip-frame";

      function ee(JJ) {
        if ("object" != typeof JJ || null === JJ) return !1;
        const {
          x: ZJ,
          y: cJ,
          width: eJ,
          height: sJ
        } = JJ;
        return Number.isFinite(ZJ) && Number.isFinite(cJ) && Number.isFinite(eJ) && Number.isFinite(sJ) && eJ >= 0 && sJ >= 0
      }
      for (var se = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", ne = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), We = 0; 64 > We; We++) ne[se.charCodeAt(We)] = We;
      var Pe = function(JJ) {
          var ZJ, cJ = new Uint8Array(JJ),
            eJ = cJ.length,
            sJ = "";
          for (ZJ = 0; eJ > ZJ; ZJ += 3) sJ += se[cJ[ZJ] >> 2], sJ += se[(3 & cJ[ZJ]) << 4 | cJ[ZJ + 1] >> 4], sJ += se[(15 & cJ[ZJ + 1]) << 2 | cJ[ZJ + 2] >> 6], sJ += se[63 & cJ[ZJ + 2]];
          return eJ % 3 == 2 ? sJ = sJ.substring(0, sJ.length - 1) + "=" : eJ % 3 == 1 && (sJ = sJ.substring(0, sJ.length - 2) + "=="), sJ
        },
        xe = !1,
        Fe = new Map,
        ie = (JJ, ZJ, cJ) => {
          if (!JJ || !Re(JJ, ZJ) && "object" != typeof JJ) return;
          const eJ = function(JJ, ZJ) {
            let cJ = Fe.get(JJ);
            return cJ || (cJ = new Map, Fe.set(JJ, cJ)), cJ.has(ZJ) || cJ.set(ZJ, []), cJ.get(ZJ)
          }(cJ, JJ.constructor.name);
          let sJ = eJ.indexOf(JJ);
          return -1 === sJ && (sJ = eJ.length, eJ.push(JJ)), sJ
        };

      function he(JJ, ZJ, cJ, eJ) {
        if (JJ instanceof Array) return JJ.map((JJ => he(JJ, ZJ, cJ, eJ)));
        if (null === JJ) return JJ;
        if (JJ instanceof Float32Array || JJ instanceof Float64Array || JJ instanceof Int32Array || JJ instanceof Uint32Array || JJ instanceof Uint8Array || JJ instanceof Uint16Array || JJ instanceof Int16Array || JJ instanceof Int8Array || JJ instanceof Uint8ClampedArray) return {
          rr_type: JJ.constructor.name,
          args: [Object.values(JJ)]
        };
        if (JJ instanceof ArrayBuffer) return {
          rr_type: JJ.constructor.name,
          base64: Pe(JJ)
        };
        if (JJ instanceof DataView) return {
          rr_type: JJ.constructor.name,
          args: [he(JJ.buffer, ZJ, cJ, eJ), JJ.byteOffset, JJ.byteLength]
        };
        if (JJ instanceof HTMLImageElement) {
          const ZJ = JJ.constructor.name,
            {
              src: cJ
            } = JJ;
          return {
            rr_type: ZJ,
            src: cJ
          }
        }
        if (JJ instanceof HTMLCanvasElement) {
          const ZJ = "HTMLImageElement";
          let cJ;
          try {
            cJ = JJ.toDataURL(eJ.type, eJ.quality)
          } catch (JJ) {
            throw function(JJ) {
              "SecurityError" === (null == JJ ? void 0 : JJ.name) ? xe || (xe = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", JJ)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", JJ)
            }(JJ), JJ
          }
          return {
            rr_type: ZJ,
            src: cJ
          }
        }
        return JJ instanceof ImageData ? {
          rr_type: JJ.constructor.name,
          args: [he(JJ.data, ZJ, cJ, eJ), JJ.width, JJ.height]
        } : Re(JJ, ZJ) || "object" == typeof JJ ? {
          rr_type: JJ.constructor.name,
          index: ie(JJ, ZJ, cJ)
        } : JJ
      }
      var Se = (JJ, ZJ, cJ, eJ) => JJ.map((JJ => he(JJ, ZJ, cJ, eJ))),
        Re = (JJ, ZJ) => {
          const cJ = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((JJ => "function" == typeof ZJ[JJ]));
          return Boolean(cJ.find((cJ => JJ instanceof ZJ[cJ])))
        },
        Ce = ["webgl", "webgl2"];

      function te(JJ) {
        return "nodeType" in JJ
      }

      function ge(JJ, ZJ, cJ, sJ) {
        const nJ = [];
        try {
          if (sJ) {
            const sJ = function(JJ, ZJ, cJ) {
              const sJ = JJ.GPUCanvasContext;
              if ((null == sJ ? void 0 : sJ.prototype) && "function" == typeof sJ.prototype.configure) return HJ(sJ.prototype, "configure", (function(sJ) {
                return function(nJ) {
                  const WJ = function(JJ) {
                    const {
                      canvas: ZJ
                    } = JJ;
                    return ZJ && "object" == typeof ZJ ? ZJ : null
                  }(this);
                  if (!WJ || te(WJ) && qc(WJ, ZJ, cJ, !0)) return sJ.call(this, nJ);
                  te(WJ) && !("__context" in WJ) && (WJ.__context = "webgpu");
                  const PJ = function(JJ) {
                    const ZJ = JJ.GPUTextureUsage;
                    return ZJ ? ZJ.COPY_SRC | ZJ.RENDER_ATTACHMENT : null
                  }(JJ);
                  return sJ.call(this, null !== PJ && nJ ? eJ(eJ({}, nJ), {}, {
                    usage: "number" == typeof nJ.usage ? nJ.usage | PJ : PJ
                  }) : nJ)
                }
              }))
            }(JJ, ZJ, cJ);
            sJ && nJ.push(sJ)
          }
          const WJ = HJ(JJ.HTMLCanvasElement.prototype, "getContext", (function(JJ) {
            return function(eJ) {
              const nJ = function(JJ) {
                return "experimental-webgl" === JJ ? "webgl" : JJ
              }(eJ);
              for (var WJ = arguments.length, PJ = new Array(WJ > 1 ? WJ - 1 : 0), xJ = 1; xJ < WJ; xJ++) PJ[xJ - 1] = arguments[xJ];
              if (!qc(this, ZJ, cJ, !0) && ("__context" in this || (this.__context = nJ), sJ && Ce.includes(nJ)))
                if (PJ[0] && "object" == typeof PJ[0]) {
                  const JJ = PJ[0];
                  JJ.preserveDrawingBuffer || (JJ.preserveDrawingBuffer = !0)
                } else PJ.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return JJ.apply(this, [eJ, ...PJ])
            }
          }));
          nJ.push(WJ)
        } catch (JJ) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          nJ.forEach((JJ => JJ()))
        }
      }

      function pe(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        const PJ = [],
          xJ = Object.getOwnPropertyNames(JJ);
        for (const FJ of xJ)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(FJ)) try {
            if ("function" != typeof JJ[FJ]) continue;
            const xJ = HJ(JJ, FJ, (function(JJ) {
              return function() {
                for (var PJ = arguments.length, xJ = new Array(PJ), iJ = 0; iJ < PJ; iJ++) xJ[iJ] = arguments[iJ];
                const hJ = JJ.apply(this, xJ);
                if (ie(hJ, nJ, this), this.canvas && "tagName" in this.canvas && !qc(this.canvas, eJ, sJ, !0)) {
                  let eJ;
                  try {
                    eJ = Se(xJ, nJ, this, WJ)
                  } catch (JJ) {}
                  eJ && cJ(this.canvas, {
                    type: ZJ,
                    property: FJ,
                    args: eJ
                  })
                }
                return hJ
              }
            }));
            PJ.push(xJ)
          } catch (nJ) {
            const WJ = Sc(JJ, FJ, {
              set(JJ) {
                this.canvas && "tagName" in this.canvas && !qc(this.canvas, eJ, sJ, !0) && cJ(this.canvas, {
                  type: ZJ,
                  property: FJ,
                  args: [JJ],
                  setter: !0
                })
              }
            });
            PJ.push(WJ)
          }
        return PJ
      }
      var qe = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        je = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", qe], {
          type: "text/javascript;charset=utf-8"
        });

      function Ie(JJ) {
        let ZJ;
        try {
          if (ZJ = je && (self.URL || self.webkitURL).createObjectURL(je), !ZJ) throw "";
          const cJ = new Worker(ZJ, {
            name: null == JJ ? void 0 : JJ.name
          });
          return cJ.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(ZJ)
          })), cJ
        } catch (ZJ) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(qe), {
            name: null == JJ ? void 0 : JJ.name
          })
        }
      }
      var we = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function Le(JJ) {
        for (var ZJ = arguments.length, cJ = new Array(ZJ > 1 ? ZJ - 1 : 0), eJ = 1; eJ < ZJ; eJ++) cJ[eJ - 1] = arguments[eJ];
        console.warn(`[replay] canvas capture: ${JJ}`, ...cJ)
      }
      var Ae, be, Ee, He = class {
          onFullSnapshot() {
            var JJ;
            null === (JJ = this.resetFrameDedup) || void 0 === JJ || JJ.call(this)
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
          constructor(JJ) {
            sZ(this, "pendingCanvasMutations", new Map), sZ(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), sZ(this, "mirror", void 0), sZ(this, "mutationCb", void 0), sZ(this, "resetObservers", void 0), sZ(this, "frozen", !1), sZ(this, "locked", !1), sZ(this, "rafIdTimestamp", null), sZ(this, "rafIdFlush", null), sZ(this, "refCount", 0), sZ(this, "torndown", !1), sZ(this, "resetFrameDedup", null), sZ(this, "processMutation", ((JJ, ZJ) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(JJ) || this.pendingCanvasMutations.set(JJ, []), this.pendingCanvasMutations.get(JJ).push(ZJ)
            }));
            const {
              sampling: ZJ = "all",
              win: cJ,
              blockClass: eJ,
              blockSelector: sJ,
              recordCanvas: nJ,
              dataURLOptions: WJ,
              resolutionScale: PJ,
              canvasMasking: xJ
            } = JJ;
            this.mutationCb = JJ.mutationCb, this.mirror = JJ.mirror, nJ && "all" === ZJ && this.initCanvasMutationObserver(cJ, eJ, sJ, WJ), nJ && "number" == typeof ZJ && this.initCanvasFPSObserver(ZJ, cJ, eJ, sJ, {
              dataURLOptions: WJ,
              resolutionScale: PJ,
              canvasMasking: xJ
            })
          }
          initCanvasFPSObserver(JJ, ZJ, cJ, eJ, sJ) {
            var WJ = this;
            if (!("OffscreenCanvas" in ZJ)) return void Le("disabled because this browser does not support OffscreenCanvas");
            const PJ = "number" == typeof sJ.resolutionScale && Number.isFinite(sJ.resolutionScale) ? Math.min(1, Math.max(.1, sJ.resolutionScale)) : 1,
              xJ = ge(ZJ, cJ, eJ, !0),
              FJ = new Map;
            let iJ;
            try {
              iJ = new Ie
            } catch (JJ) {
              return Le(`disabled because the encode worker did not start. ${we}`, JJ), void xJ()
            }
            let SJ = !1;
            iJ.onerror = JJ => {
              var ZJ;
              SJ = !0, Le(`stopped because the encode worker failed. ${we}`, JJ), cancelAnimationFrame(gJ), null === (ZJ = iJ.terminate) || void 0 === ZJ || ZJ.call(iJ), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              iJ.postMessage({
                resetFrameDedup: !0
              })
            }, iJ.onmessage = JJ => {
              const {
                id: ZJ
              } = JJ.data;
              if (FJ.set(ZJ, !1), !("base64" in JJ.data)) return;
              const {
                base64: cJ,
                type: eJ,
                displayWidth: sJ,
                displayHeight: nJ
              } = JJ.data;
              this.mutationCb({
                id: ZJ,
                type: hJ["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, sJ, nJ]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: cJ
                      }],
                      type: eJ
                    }]
                  }, 0, 0, sJ, nJ]
                }],
                displayWidth: sJ,
                displayHeight: nJ
              })
            };
            let RJ = !1,
              CJ = !1;
            const tJ = 1e3 / JJ;
            let gJ, pJ = 0;
            const qJ = JJ => {
              var xJ;
              SJ || (pJ && tJ > JJ - pJ || (pJ = JJ, (() => {
                const JJ = [],
                  sJ = ZJ => {
                    try {
                      ZJ.querySelectorAll("canvas").forEach((ZJ => {
                        qc(ZJ, cJ, eJ, !0) || JJ.push(ZJ)
                      })), ZJ.querySelectorAll("*").forEach((JJ => {
                        JJ.shadowRoot && sJ(JJ.shadowRoot)
                      }))
                    } catch (JJ) {}
                  };
                return sJ(ZJ.document), JJ
              })().forEach((xJ = nJ((function*(JJ) {
                const ZJ = WJ.mirror.getId(JJ);
                if (-1 !== ZJ && !FJ.get(ZJ) && 0 !== JJ.width && 0 !== JJ.height) {
                  FJ.set(ZJ, !0);
                  try {
                    if (["webgl", "webgl2"].includes(JJ.__context)) {
                      var cJ, eJ;
                      const sJ = JJ.getContext(JJ.__context);
                      if (null == sJ || null === (cJ = sJ.isContextLost) || void 0 === cJ ? void 0 : cJ.call(sJ)) return void FJ.set(ZJ, !1);
                      !1 === (null == sJ || null === (eJ = sJ.getContextAttributes()) || void 0 === eJ ? void 0 : eJ.preserveDrawingBuffer) && sJ.clear(sJ.COLOR_BUFFER_BIT)
                    }
                    const nJ = JJ.clientWidth || JJ.width,
                      WJ = JJ.clientHeight || JJ.height,
                      xJ = Math.max(1, Math.round(nJ * PJ)),
                      hJ = Math.max(1, Math.round(WJ * PJ)),
                      SJ = function(JJ, ZJ, cJ, eJ, sJ, nJ) {
                        if (!JJ || "function" != typeof JJ.regionsFn) return;
                        let WJ;
                        try {
                          WJ = JJ.regionsFn(ZJ)
                        } catch (JJ) {
                          return ce
                        }
                        if (void 0 === WJ) return;
                        if (!Array.isArray(WJ) || !WJ.every(ee)) return ce;
                        const PJ = cJ / sJ,
                          xJ = eJ / nJ;
                        return WJ.filter((JJ => JJ.width > 0 && JJ.height > 0)).map((JJ => {
                          const ZJ = Math.floor(JJ.x * PJ),
                            cJ = Math.floor(JJ.y * xJ);
                          return {
                            x: ZJ,
                            y: cJ,
                            width: Math.ceil((JJ.x + JJ.width) * PJ) - ZJ,
                            height: Math.ceil((JJ.y + JJ.height) * xJ) - cJ
                          }
                        }))
                      }(sJ.canvasMasking, JJ, xJ, hJ, nJ, WJ);
                    if ("skip-frame" === SJ) return RJ || (RJ = !0, Le("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void FJ.set(ZJ, !1);
                    const CJ = yield createImageBitmap(JJ, 1 > PJ ? {
                      resizeWidth: xJ,
                      resizeHeight: hJ,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: xJ,
                      resizeHeight: hJ
                    });
                    iJ.postMessage({
                      id: ZJ,
                      bitmap: CJ,
                      width: xJ,
                      height: hJ,
                      displayWidth: nJ,
                      displayHeight: WJ,
                      dataURLOptions: sJ.dataURLOptions,
                      maskRegions: SJ
                    }, [CJ])
                  } catch (JJ) {
                    CJ || (CJ = !0, Le("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", JJ)), FJ.set(ZJ, !1)
                  }
                }
              })), function(JJ) {
                return xJ.apply(this, arguments)
              }))), gJ = requestAnimationFrame(qJ))
            };
            gJ = requestAnimationFrame(qJ), this.resetObservers = () => {
              var JJ;
              xJ(), cancelAnimationFrame(gJ), null === (JJ = iJ.terminate) || void 0 === JJ || JJ.call(iJ), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(JJ, ZJ, cJ, eJ) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const sJ = ge(JJ, ZJ, cJ, !1),
              nJ = function(JJ, ZJ, cJ, eJ, sJ) {
                const nJ = [],
                  WJ = Object.getOwnPropertyNames(ZJ.CanvasRenderingContext2D.prototype);
                for (const PJ of WJ) try {
                  if ("function" != typeof ZJ.CanvasRenderingContext2D.prototype[PJ]) continue;
                  const WJ = HJ(ZJ.CanvasRenderingContext2D.prototype, PJ, (function(nJ) {
                    return function() {
                      for (var WJ = arguments.length, xJ = new Array(WJ), FJ = 0; FJ < WJ; FJ++) xJ[FJ] = arguments[FJ];
                      return qc(this.canvas, cJ, eJ, !0) || setTimeout((() => {
                        let cJ;
                        try {
                          cJ = Se(xJ, ZJ, this, sJ)
                        } catch (JJ) {
                          return
                        }
                        JJ(this.canvas, {
                          type: hJ["2D"],
                          property: PJ,
                          args: cJ
                        })
                      }), 0), nJ.apply(this, xJ)
                    }
                  }));
                  nJ.push(WJ)
                } catch (sJ) {
                  const WJ = Sc(ZJ.CanvasRenderingContext2D.prototype, PJ, {
                    set(ZJ) {
                      qc(this.canvas, cJ, eJ, !0) || JJ(this.canvas, {
                        type: hJ["2D"],
                        property: PJ,
                        args: [ZJ],
                        setter: !0
                      })
                    }
                  });
                  nJ.push(WJ)
                }
                return () => {
                  nJ.forEach((JJ => JJ()))
                }
              }(this.processMutation.bind(this), JJ, ZJ, cJ, eJ),
              WJ = function(JJ, ZJ, cJ, eJ, sJ) {
                const nJ = [];
                return void 0 !== ZJ.WebGLRenderingContext && nJ.push(...pe(ZJ.WebGLRenderingContext.prototype, hJ.WebGL, JJ, cJ, eJ, ZJ, sJ)), void 0 !== ZJ.WebGL2RenderingContext && nJ.push(...pe(ZJ.WebGL2RenderingContext.prototype, hJ.WebGL2, JJ, cJ, eJ, ZJ, sJ)), () => {
                  nJ.forEach((JJ => JJ()))
                }
              }(this.processMutation.bind(this), JJ, ZJ, cJ, eJ);
            this.resetObservers = () => {
              sJ(), nJ(), WJ()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const JJ = ZJ => {
              this.rafStamps.latestId = ZJ, this.rafIdTimestamp = requestAnimationFrame(JJ)
            };
            this.rafIdTimestamp = requestAnimationFrame(JJ)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((JJ, ZJ) => {
              const cJ = this.mirror.getId(ZJ);
              this.flushPendingCanvasMutationFor(ZJ, cJ)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(JJ, ZJ) {
            if (this.frozen || this.locked) return;
            const cJ = this.pendingCanvasMutations.get(JJ);
            if (!cJ || -1 === ZJ) return;
            const eJ = cJ.map((JJ => function(JJ, ZJ) {
                if (null == JJ) return {};
                var cJ, eJ, sJ = function(JJ, ZJ) {
                  if (null == JJ) return {};
                  var cJ = {};
                  for (var eJ in JJ)
                    if ({}.hasOwnProperty.call(JJ, eJ)) {
                      if (ZJ.includes(eJ)) continue;
                      cJ[eJ] = JJ[eJ]
                    } return cJ
                }(JJ, ZJ);
                if (Object.getOwnPropertySymbols) {
                  var nJ = Object.getOwnPropertySymbols(JJ);
                  for (eJ = 0; nJ.length > eJ; eJ++) ZJ.includes(cJ = nJ[eJ]) || {}.propertyIsEnumerable.call(JJ, cJ) && (sJ[cJ] = JJ[cJ])
                }
                return sJ
              }(JJ, WJ))),
              {
                type: sJ
              } = cJ[0];
            this.mutationCb({
              id: ZJ,
              type: sJ,
              commands: eJ
            }), this.pendingCanvasMutations.delete(JJ)
          }
        },
        ae = class {
          constructor(JJ) {
            var ZJ;
            sZ(this, "trackedLinkElements", new WeakSet), sZ(this, "pendingDeferredSheets", new Set), sZ(this, "mutationCb", void 0), sZ(this, "adoptedStyleSheetCb", void 0), sZ(this, "maskAllElementAttributes", void 0), sZ(this, "maskAttributeFn", void 0), sZ(this, "styleMirror", new Ec), this.mutationCb = JJ.mutationCb, this.adoptedStyleSheetCb = JJ.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (ZJ = JJ.maskAllElementAttributes) && void 0 !== ZJ && ZJ, this.maskAttributeFn = JJ.maskAttributeFn
          }
          attachLinkElement(JJ, ZJ) {
            "_cssText" in ZJ.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: ZJ.id,
                attributes: ZJ.attributes
              }]
            }), this.trackLinkElement(JJ)
          }
          beginDeferredLinkInlining(JJ, ZJ) {
            if (-1 === ZJ || !JJ.isConnected) return null;
            let cJ = null,
              eJ = null;
            try {
              eJ = JJ.sheet, eJ && (cJ = function(JJ) {
                const ZJ = [];
                let cJ = !1,
                  eJ = null;
                const sJ = new Map;

                function nJ(JJ) {
                  const sJ = ZJ.pop();
                  if ("group" === sJ.kind) {
                    if (null === JJ) {
                      for (; ZJ.length > 0 && "group" === ZJ[ZJ.length - 1].kind;) ZJ.pop();
                      return void nJ(null)
                    }
                    const cJ = ZJ[ZJ.length - 1];
                    return cJ.parts.push(JJ), void(cJ.index += 1)
                  }
                  if (!sJ.importRule) return cJ = !0, void(eJ = JJ);
                  WJ(ZJ[ZJ.length - 1], sJ.importRule, JJ)
                }

                function WJ(JJ, ZJ, cJ) {
                  try {
                    let sJ;
                    try {
                      sJ = cJ || FZ(ZJ)
                    } catch (JJ) {
                      sJ = ZJ.cssText
                    }
                    try {
                      var eJ;
                      sJ && (null === (eJ = ZJ.styleSheet) || void 0 === eJ ? void 0 : eJ.href) && (sJ = zZ(sJ, ZJ.styleSheet.href))
                    } catch (JJ) {}
                    sJ && JJ.parts.push(sJ), JJ.index += 1
                  } catch (JJ) {
                    nJ(null)
                  }
                }

                function PJ(JJ) {
                  const cJ = JJ.rules[JJ.index];
                  if ("sheet" === JJ.kind && CZ(cJ)) {
                    const eJ = sJ.get(cJ);
                    return null === eJ ? (JJ.parts.push(cJ.cssText), void(JJ.index += 1)) : eJ ? void ZJ.push({
                      kind: "sheet",
                      sheet: eJ.sheet,
                      rules: eJ.rules,
                      sheetHref: eJ.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: cJ
                    }) : void WJ(JJ, cJ, null)
                  }
                  if (function(JJ, cJ) {
                      try {
                        const eJ = function(JJ) {
                          const ZJ = JJ;
                          if (!ZJ.cssRules || 0 === ZJ.cssRules.length) return null;
                          if (ZJ.media && "string" == typeof ZJ.media.mediaText) return `@media ${ZJ.media.mediaText} {`;
                          if (tZ(JJ)) {
                            if ("number" == typeof ZJ.type && 1 !== ZJ.type) return null;
                            const cJ = ZJ.style ? ZJ.style.cssText : "";
                            return `${JJ.selectorText} {${cJ?" "+cJ:""}`
                          }
                          if ("containerName" in ZJ) return "string" != typeof ZJ.containerQuery || ZJ.containerName && !gZ.test(ZJ.containerName) ? null : `@container ${ZJ.containerName?`${ZJ.containerName} `:""}${ZJ.containerQuery} {`;
                          if ("string" == typeof ZJ.conditionText) {
                            let eJ = "";
                            try {
                              var cJ;
                              eJ = (null === (cJ = JJ.constructor) || void 0 === cJ ? void 0 : cJ.name) || ""
                            } catch (JJ) {
                              return null
                            }
                            return "" === eJ || "Object" === eJ || "CSSSupportsRule" === eJ ? `@supports ${ZJ.conditionText} {` : null
                          }
                          return "string" == typeof ZJ.name ? "keyText" in ZJ.cssRules[0] ? gZ.test(ZJ.name) ? `@keyframes ${ZJ.name} {` : null : "" === ZJ.name ? "@layer {" : pZ.test(ZJ.name) ? `@layer ${ZJ.name} {` : null : null
                        }(JJ);
                        if (null === eJ) return !1;
                        const sJ = cJ.sheetHref;
                        return ZJ.push({
                          kind: "group",
                          rules: Array.from(JJ.cssRules),
                          sheetHref: sJ,
                          index: 0,
                          parts: [],
                          prelude: sJ ? zZ(eJ, sJ) : eJ,
                          fixColons: "sheet" === cJ.kind && tZ(JJ) && JJ.selectorText.includes(":")
                        }), !0
                      } catch (JJ) {
                        return !1
                      }
                    }(cJ, JJ)) return;
                  let eJ = cJ.cssText;
                  "sheet" === JJ.kind && tZ(cJ) && cJ.selectorText.includes(":") && (eJ = RZ(eJ)), JJ.parts.push(JJ.sheetHref ? zZ(eJ, JJ.sheetHref) : eJ), JJ.index += 1
                }
                return function(JJ) {
                  try {
                    const cJ = JJ.rules || JJ.cssRules;
                    if (!cJ) return !1;
                    XJ(cJ);
                    let eJ = JJ.href;
                    !eJ && JJ.ownerNode && (eJ = JJ.ownerNode.baseURI);
                    const nJ = Array.from(cJ);
                    return ZJ.push({
                        kind: "sheet",
                        sheet: JJ,
                        rules: nJ,
                        sheetHref: eJ,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(JJ, ZJ) {
                        const cJ = [{
                          sheet: ZJ,
                          rules: JJ,
                          index: 0
                        }];
                        for (; cJ.length > 0;) {
                          const ZJ = cJ[cJ.length - 1];
                          if (ZJ.index >= ZJ.rules.length) {
                            cJ.pop();
                            continue
                          }
                          const eJ = ZJ.rules[ZJ.index];
                          if (ZJ.index += 1, !CZ(eJ) || sJ.has(eJ)) continue;
                          let nJ = null;
                          try {
                            nJ = eJ.styleSheet
                          } catch (JJ) {
                            sJ.set(eJ, null);
                            continue
                          }
                          if (nJ && !cJ.some((JJ => JJ.sheet === nJ))) try {
                            const JJ = nJ.rules || nJ.cssRules;
                            if (!JJ) continue;
                            XJ(JJ);
                            let ZJ = nJ.href;
                            !ZJ && nJ.ownerNode && (ZJ = nJ.ownerNode.baseURI);
                            const WJ = Array.from(JJ);
                            sJ.set(eJ, {
                              sheet: nJ,
                              rules: WJ,
                              sheetHref: ZJ
                            }), cJ.push({
                              sheet: nJ,
                              rules: WJ,
                              index: 0
                            })
                          } catch (JJ) {}
                        }
                      }(nJ, JJ), !0
                  } catch (JJ) {
                    return !1
                  }
                }(JJ) || (cJ = !0), {
                  advance(JJ) {
                    if (cJ) return !0;
                    const sJ = vJ();
                    let WJ = JJ > 0 ? JJ : 1;
                    try {
                      for (; !cJ && WJ > 0;) {
                        const cJ = ZJ[ZJ.length - 1];
                        if (cJ.index >= cJ.rules.length) {
                          let ZJ = null;
                          try {
                            if ("group" === cJ.kind) {
                              const JJ = cJ.prelude + cJ.parts.join("") + "}";
                              ZJ = cJ.fixColons ? RZ(JJ) : JJ
                            } else ZJ = xZ(cJ.parts.join(""))
                          } catch (JJ) {}
                          nJ(ZJ)
                        } else {
                          WJ -= 1;
                          try {
                            PJ(cJ)
                          } catch (JJ) {
                            nJ(null)
                          }
                        }
                      }
                    } catch (JJ) {
                      cJ = !0, eJ = null
                    } finally {
                      TJ(vJ() - sJ)
                    }
                    return cJ
                  },
                  text: () => cJ ? eJ : null,
                  remainingRules() {
                    if (cJ) return 0;
                    let JJ = 0;
                    for (const cJ of ZJ) JJ += cJ.rules.length - cJ.index;
                    return JJ
                  }
                }
              }(eJ))
            } catch (JJ) {}
            if (!cJ || !eJ) return ZZ(), null;
            const sJ = cJ;
            let nJ = !1;
            const WJ = {
              sheet: eJ,
              invalidate() {
                nJ = !0
              }
            };
            this.pendingDeferredSheets.add(WJ);
            let PJ = !1;
            return {
              advance: cJ => {
                if (PJ) return !0;
                const xJ = vJ(),
                  FJ = GJ();
                let iJ = !0;
                try {
                  if (nJ) return PJ = !0, ZZ(), !0;
                  if (!sJ.advance(cJ)) return iJ = !1, !1;
                  PJ = !0;
                  const WJ = sJ.text();
                  if (!JJ.isConnected) return !0;
                  let xJ = null;
                  try {
                    xJ = JJ.sheet
                  } catch (JJ) {}
                  return xJ !== eJ ? (ZZ(), !0) : WJ ? (this.emitCssTextMutation(JJ, ZJ, WJ), !0) : (ZZ(), !0)
                } finally {
                  iJ && this.pendingDeferredSheets.delete(WJ), kJ(hJ = vJ() - xJ, null != (SJ = FJ) ? SJ : zJ) || (BJ.totalMs += hJ, hJ > BJ.slowestSliceMs && (BJ.slowestSliceMs = hJ))
                }
                var hJ, SJ
              },
              remainingRules: () => sJ.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(WJ)
              }
            }
          }
          onCssomSheetMutation(JJ) {
            if (JJ && 0 !== this.pendingDeferredSheets.size)
              for (const ZJ of this.pendingDeferredSheets) ZJ.sheet === JJ && (this.pendingDeferredSheets.delete(ZJ), ZJ.invalidate())
          }
          inlineDeferredLinkElement(JJ, ZJ) {
            var cJ;
            null === (cJ = this.beginDeferredLinkInlining(JJ, ZJ)) || void 0 === cJ || cJ.advance(1 / 0)
          }
          emitCssTextMutation(JJ, ZJ, cJ) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: ZJ,
                attributes: {
                  _cssText: LZ({
                    element: JJ,
                    name: "_cssText",
                    value: cJ,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(JJ) {
            this.trackedLinkElements.has(JJ) || (this.trackedLinkElements.add(JJ), this.trackStylesheetInLinkElement(JJ))
          }
          adoptStyleSheets(JJ, ZJ) {
            if (0 === JJ.length) return;
            const cJ = {
                id: ZJ,
                styleIds: []
              },
              eJ = [];
            for (const sJ of JJ) {
              let JJ;
              if (this.styleMirror.has(sJ)) JJ = this.styleMirror.getId(sJ);
              else {
                const ZJ = this.styleMirror.add(sJ);
                JJ = ZJ;
                const cJ = vJ();
                try {
                  UJ((() => {
                    try {
                      const JJ = sJ.rules || sJ.cssRules;
                      JJ && XJ(JJ)
                    } catch (JJ) {}
                    eJ.push({
                      styleId: ZJ,
                      rules: Array.from(sJ.rules || CSSRule, ((JJ, ZJ) => ({
                        rule: SZ(JJ, sJ.href),
                        index: ZJ
                      })))
                    })
                  }))
                } finally {
                  TJ(vJ() - cJ)
                }
              }
              cJ.styleIds.push(JJ)
            }
            eJ.length > 0 && (cJ.styles = eJ), this.adoptedStyleSheetCb(cJ)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), UZ.forEach((JJ => JJ.abort())), UZ.clear()
          }
          trackStylesheetInLinkElement(JJ) {}
        },
        ve = class {
          constructor() {
            sZ(this, "nodeMap", new WeakMap), sZ(this, "active", !1)
          }
          inOtherBuffer(JJ, ZJ) {
            const cJ = this.nodeMap.get(JJ);
            return cJ && Array.from(cJ).some((JJ => JJ !== ZJ))
          }
          add(JJ, ZJ) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(JJ, (this.nodeMap.get(JJ) || new Set).add(ZJ))
          }
          destroy() {}
        },
        ze = !1;
      try {
        if (2 !== Array.from([1], (JJ => 2 * JJ))[0]) {
          var Qe;
          const JJ = document.createElement("iframe");
          document.body.appendChild(JJ), Array.from = (null === (Qe = JJ.contentWindow) || void 0 === Qe ? void 0 : Qe.Array.from) || Array.from, document.body.removeChild(JJ)
        }
      } catch (JJ) {
        console.debug("Unable to override Array.from", JJ)
      }
      var Ve = new qZ,
        Ge = new Set([xJ.Mutation, xJ.MediaInteraction, xJ.StyleSheetRule, xJ.CanvasMutation, xJ.Font, xJ.Log, xJ.StyleDeclaration, xJ.AdoptedStyleSheet]);

      function ke(JJ) {
        const ZJ = window;
        if ("function" == typeof ZJ.requestIdleCallback) {
          const cJ = ZJ.requestIdleCallback(JJ, {
            timeout: 2e3
          });
          return {
            cancel() {
              var JJ;
              return null === (JJ = ZJ.cancelIdleCallback) || void 0 === JJ ? void 0 : JJ.call(ZJ, cJ)
            }
          }
        }
        const cJ = setTimeout(JJ, 250);
        return {
          cancel: () => clearTimeout(cJ)
        }
      }

      function de() {
        let JJ, ZJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          cJ = !1,
          sJ = !1;
        const {
          emit: nJ,
          checkoutEveryNms: WJ,
          checkoutEveryNth: FJ,
          blockClass: iJ = "rr-block",
          blockSelector: hJ = null,
          ignoreClass: SJ = "rr-ignore",
          ignoreSelector: RJ = null,
          maskTextClass: CJ = "rr-mask",
          maskTextSelector: tJ = null,
          inlineStylesheet: gJ = !0,
          inlineStylesheetBudgetRules: pJ,
          maskAllInputs: qJ,
          maskInputOptions: jJ,
          slimDOMOptions: IJ,
          maskInputFn: wJ,
          maskTextFn: LJ,
          maskAllElementAttributes: AJ = !1,
          maskAttributeFn: bJ,
          hooks: EJ,
          packFn: HJ,
          sampling: vJ = {},
          dataURLOptions: zJ = {},
          canvasResolutionScale: QJ,
          canvasMasking: GJ,
          mousemoveWait: kJ,
          recordDOM: dJ = !0,
          recordCanvas: MJ = !1,
          recordCrossOriginIframes: YJ = !1,
          recordAfter: uJ = ("DOMContentLoaded" === ZJ.recordAfter ? ZJ.recordAfter : "load"),
          userTriggeredOnInput: OJ = !1,
          collectFonts: KJ = !1,
          inlineImages: lJ = !1,
          plugins: NJ,
          keepIframeSrcFn: yJ = () => !1,
          ignoreCSSAttributes: DJ = new Set([]),
          attributeFilter: BJ,
          errorHandler: fJ
        } = ZJ;
        ! function(JJ) {
          zc = JJ
        }(fJ);
        const XJ = eJ({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, zJ),
          UJ = !YJ || window.parent === window;
        let TJ = !1;
        if (!UJ) try {
          window.parent.document && (TJ = !1)
        } catch (ZJ) {
          TJ = !0
        }
        if (UJ && !nJ) throw new Error("emit function is required");
        if (!UJ && !TJ) return () => {};
        void 0 !== kJ && void 0 === vJ.mousemove && (vJ.mousemove = kJ), Ve.reset();
        const oJ = !0 === qJ ? {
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
          } : void 0 !== jJ ? jJ : {
            password: !0
          },
          ZZ = ec(void 0 !== IJ && IJ);
        let eZ;
        ! function() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in JJ && !JJ.NodeList.prototype.forEach && (JJ.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in JJ && !JJ.DOMTokenList.prototype.forEach && (JJ.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let sZ = 0;
        const nZ = new Map;
        let WZ, PZ;
        const xZ = JJ => {
          for (const ZJ of NJ || []) ZJ.eventProcessor && (JJ = ZJ.eventProcessor(JJ));
          return HJ && !TJ && (JJ = HJ(JJ)), JJ
        };
        Ae = (JJ, ZJ) => {
          var cJ;
          const eJ = JJ;
          if (eJ.timestamp = Rc(), !(null === (cJ = uc[0]) || void 0 === cJ ? void 0 : cJ.isFrozen()) || eJ.type === PJ.FullSnapshot || eJ.type === PJ.IncrementalSnapshot && Ge.has(eJ.data.source) || uc.forEach((JJ => JJ.unfreeze())), UJ) null == nJ || nJ(xZ(eJ), ZJ);
          else if (TJ) {
            const JJ = {
              type: "rrweb",
              event: xZ(eJ),
              origin: window.location.origin,
              isCheckout: ZJ
            };
            window.parent.postMessage(JJ, "*")
          }
          if (eJ.type === PJ.FullSnapshot) eZ = eJ, sZ = 0;
          else if (eJ.type === PJ.IncrementalSnapshot) {
            if (eJ.data.source === xJ.Mutation && eJ.data.isAttachIframe) return;
            sZ++, (FJ && sZ >= FJ || WJ && eJ.timestamp - eZ.timestamp > WJ) && be(!0)
          }
        };
        const FZ = JJ => {
            if (JJ.removes && JJ.removes.length > 0) {
              const ZJ = JJ.adds.length > 0 ? new Set(JJ.adds.map((JJ => JJ.node.id))) : null,
                cJ = new Set;
              if (JJ.adds.length > 0)
                for (const eJ of JJ.adds) {
                  const JJ = Ve.weJ(eJ.node.id);
                  JJ && "IFRAME" === JJ.nodeName && cJ.add(JJ)
                }
              JJ.removes.forEach((JJ => {
                let {
                  id: eJ
                } = JJ;
                if (ZJ && ZJ.has(eJ)) return;
                const sJ = RZ.getIframeElementById(eJ);
                sJ && cJ.has(sJ) ? RZ.forgetIframeId(eJ) : (null == WZ || WZ(eJ), RZ.removeIframeById(eJ))
              })), null == PZ || PZ(), RZ.cleanupDetachedIframes()
            }
            Ae({
              type: PJ.IncrementalSnapshot,
              data: eJ({
                source: xJ.Mutation
              }, JJ)
            })
          },
          iZ = JJ => Ae({
            type: PJ.IncrementalSnapshot,
            data: eJ({
              source: xJ.Scroll
            }, JJ)
          }),
          hZ = JJ => Ae({
            type: PJ.IncrementalSnapshot,
            data: eJ({
              source: xJ.CanvasMutation
            }, JJ)
          }),
          SZ = new ae({
            mutationCb: FZ,
            adoptedStyleSheetCb: JJ => Ae({
              type: PJ.IncrementalSnapshot,
              data: eJ({
                source: xJ.AdoptedStyleSheet
              }, JJ)
            }),
            maskAllElementAttributes: AJ,
            maskAttributeFn: bJ
          }),
          RZ = new Je({
            mirror: Ve,
            mutationCb: FZ,
            stylesheetManager: SZ,
            recordCrossOriginIframes: YJ,
            wrappedEmit: Ae
          });
        for (const eJ of NJ || []) eJ.getMirror && eJ.getMirror({
          nodeMirror: Ve,
          crossOriginIframeMirror: RZ.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: RZ.crossOriginIframeStyleMirror
        });
        const CZ = new ve,
          tZ = null == GJ ? void 0 : GJ.configured;
        Ee = new He({
          recordCanvas: MJ,
          mutationCb: hZ,
          win: window,
          blockClass: iJ,
          blockSelector: hJ,
          mirror: Ve,
          sampling: vJ.canvas,
          dataURLOptions: XJ,
          resolutionScale: QJ,
          canvasMasking: GJ
        });
        const gZ = new Ze({
          mutationCb: FZ,
          scrollCb: iZ,
          bypassOptions: {
            blockClass: iJ,
            blockSelector: hJ,
            maskTextClass: CJ,
            maskTextSelector: tJ,
            inlineStylesheet: gJ,
            maskInputOptions: oJ,
            dataURLOptions: XJ,
            maskTextFn: LJ,
            maskInputFn: wJ,
            maskAllElementAttributes: AJ,
            maskAttributeFn: bJ,
            recordCanvas: MJ,
            canvasMaskingConfigured: tZ,
            inlineImages: lJ,
            sampling: vJ,
            slimDOMOptions: ZZ,
            iframeManager: RZ,
            stylesheetManager: SZ,
            canvasManager: Ee,
            keepIframeSrcFn: yJ,
            processedNodeManager: CZ,
            attributeFilter: BJ
          },
          mirror: Ve
        });
        be = function() {
          let ZJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (dJ) {
            rJ(pJ);
            try {
              if (Ae({
                  type: PJ.Meta,
                  data: {
                    href: window.location.href,
                    width: gc(),
                    height: tc()
                  }
                }, ZJ), cJ) return;
              null == JJ || JJ.cancel(), JJ = void 0, SZ.reset(), gZ.init(), uc.forEach((JJ => JJ.lock()));
              let eJ = null,
                sJ = [];
              try {
                eJ = function(JJ, ZJ) {
                  const {
                    mirror: cJ = new qZ,
                    blockClass: eJ = "rr-block",
                    blockSelector: sJ = null,
                    maskTextClass: nJ = "rr-mask",
                    maskTextSelector: WJ = null,
                    inlineStylesheet: PJ = !0,
                    inlineImages: xJ = !1,
                    recordCanvas: FJ = !1,
                    canvasMaskingConfigured: iJ,
                    maskAllInputs: hJ = !1,
                    maskTextFn: SJ,
                    maskInputFn: RJ,
                    maskAllElementAttributes: CJ = !1,
                    maskAttributeFn: tJ,
                    slimDOM: gJ = !1,
                    dataURLOptions: pJ,
                    preserveWhiteSpace: qJ,
                    onSerialize: jJ,
                    onIframeLoad: IJ,
                    iframeLoadTimeout: wJ,
                    onIframeListenerRegistered: LJ,
                    onStylesheetLoad: AJ,
                    stylesheetLoadTimeout: bJ,
                    keepIframeSrcFn: EJ = () => !1,
                    maxDepth: HJ,
                    inlineStylesheetBudgetRules: aJ
                  } = ZJ || {}, vJ = !0 === hJ ? {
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
                  } : !1 === hJ ? {
                    password: !0
                  } : hJ, zJ = ec(gJ);
                  rJ(aJ);
                  try {
                    return cc(JJ, {
                      doc: JJ,
                      mirror: cJ,
                      blockClass: eJ,
                      blockSelector: sJ,
                      maskTextClass: nJ,
                      maskTextSelector: WJ,
                      skipChild: !1,
                      inlineStylesheet: PJ,
                      maskInputOptions: vJ,
                      maskTextFn: SJ,
                      maskInputFn: RJ,
                      maskAllElementAttributes: CJ,
                      maskAttributeFn: tJ,
                      slimDOMOptions: zJ,
                      dataURLOptions: pJ,
                      inlineImages: xJ,
                      recordCanvas: FJ,
                      canvasMaskingConfigured: iJ,
                      preserveWhiteSpace: qJ,
                      onSerialize: jJ,
                      onIframeLoad: IJ,
                      iframeLoadTimeout: wJ,
                      onIframeListenerRegistered: LJ,
                      onStylesheetLoad: AJ,
                      stylesheetLoadTimeout: bJ,
                      keepIframeSrcFn: EJ,
                      newlyAddedElement: !1,
                      maxDepth: HJ
                    })
                  } finally {
                    mJ()
                  }
                }(document, {
                  mirror: Ve,
                  blockClass: iJ,
                  blockSelector: hJ,
                  maskTextClass: CJ,
                  maskTextSelector: tJ,
                  inlineStylesheet: gJ,
                  maskAllInputs: oJ,
                  inlineStylesheetBudgetRules: pJ,
                  maskTextFn: LJ,
                  maskInputFn: wJ,
                  maskAllElementAttributes: AJ,
                  maskAttributeFn: bJ,
                  slimDOM: ZZ,
                  dataURLOptions: XJ,
                  recordCanvas: MJ,
                  canvasMaskingConfigured: tZ,
                  inlineImages: lJ,
                  onSerialize(JJ) {
                    Lc(JJ, Ve) && RZ.addIframe(JJ), Ac(JJ, Ve) && SZ.trackLinkElement(JJ), bc(JJ) && gZ.addShadowRoot(aJ.shadowRoot(JJ), document)
                  },
                  onIframeLoad(JJ, ZJ) {
                    RZ.attachIframe(JJ, ZJ), gZ.observeAttachShadow(JJ)
                  },
                  onIframeListenerRegistered(JJ, ZJ) {
                    RZ.registerLoadListenerDisposer(JJ, ZJ)
                  },
                  onStylesheetLoad(JJ, ZJ) {
                    SZ.attachLinkElement(JJ, ZJ)
                  },
                  keepIframeSrcFn: yJ
                })
              } finally {
                sJ = JZ()
              }
              if (cJ) return;
              if (!eJ) return console.warn("Failed to snapshot the document");
              if (Ae({
                  type: PJ.FullSnapshot,
                  data: {
                    node: eJ,
                    initialOffset: Cc(window)
                  }
                }, ZJ), cJ) return;
              if (uc.forEach((JJ => JJ.unlock())), Ee.onFullSnapshot(), sJ.length) {
                const ZJ = function(JJ, ZJ, cJ) {
                  let eJ = !1,
                    sJ = null,
                    nJ = 0,
                    WJ = null;
                  const PJ = () => null !== WJ || JJ.length > nJ,
                    xJ = () => {
                      const cJ = JJ[nJ];
                      JJ[nJ] = null, nJ += 1, cJ && Pc((() => {
                        WJ = ZJ.beginDeferredLinkInlining(cJ, Ve.getId(cJ))
                      }))
                    },
                    FJ = () => {
                      if (!WJ) return;
                      const JJ = WJ;
                      let ZJ = !0;
                      Pc((() => {
                        ZJ = JJ.advance(200)
                      })), ZJ && (WJ = null)
                    },
                    iJ = JJ => {
                      if (sJ = null, eJ) return;
                      let ZJ = 0;
                      do {
                        try {
                          WJ || xJ(), FJ()
                        } catch (JJ) {
                          null == WJ || WJ.discard(), WJ = null, cZ(1)
                        }
                        ZJ += 1
                      } while (!eJ && PJ() && (JJ ? !JJ.didTimeout && JJ.timeRemaining() > 5 : 10 > ZJ));
                      eJ || (PJ() ? sJ = ke(iJ) : cJ())
                    };
                  return sJ = ke(iJ), {
                    cancel() {
                      eJ = !0, null == WJ || WJ.discard(), WJ = null, null == sJ || sJ.cancel(), sJ = null
                    },
                    flush() {
                      if (eJ) return;
                      eJ = !0, null == sJ || sJ.cancel(), sJ = null;
                      let ZJ = 0,
                        iJ = 0;
                      for (; PJ() && 50 > ZJ;) {
                        WJ || xJ();
                        const cJ = WJ;
                        if (cJ)
                          if (Math.floor(cJ.remainingRules() / 200) + 1 > 50 - ZJ) cJ.discard(), WJ = null, iJ += 1;
                          else {
                            try {
                              FJ()
                            } catch (JJ) {
                              null == WJ || WJ.discard(), WJ = null, iJ += 1
                            }
                            ZJ += 1
                          }
                      }
                      if (PJ() || iJ > 0) {
                        let ZJ = iJ + (null !== WJ ? 1 : 0);
                        for (let cJ = nJ; JJ.length > cJ; cJ++) null !== JJ[cJ] && (ZJ += 1);
                        cZ(ZJ), null == WJ || WJ.discard(), WJ = null
                      }
                      cJ()
                    }
                  }
                }(sJ, SZ, (() => {
                  JJ === ZJ && (JJ = void 0)
                }));
                JJ = ZJ
              }
              YJ && RZ.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && SZ.adoptStyleSheets(document.adoptedStyleSheets, Ve.getId(document))
            } finally {
              mJ()
            }
          }
        };
        try {
          const ZJ = [];
          ZJ.push(nc("pagehide", (() => {
            try {
              null == JJ || JJ.flush()
            } catch (ZJ) {}
            JJ = void 0
          }), window));
          for (const JJ of ["visibilitychange", "freeze", "resume"]) ZJ.push(nc(JJ, VJ, document));
          WZ = JJ => {
            const cJ = nZ.get(JJ);
            cJ && (cJ.forEach((JJ => {
              Pc(JJ);
              const cJ = ZJ.indexOf(JJ); - 1 !== cJ && ZJ.splice(cJ, 1)
            })), nZ.delete(JJ))
          }, PZ = () => {
            for (const [ZJ] of nZ) {
              const cJ = Ve.weJ(ZJ);
              if (cJ) try {
                cJ.contentDocument && cJ.contentDocument.defaultView || null == WZ || WZ(ZJ)
              } catch (JJ) {
                null == WZ || WZ(ZJ)
              } else null == WZ || WZ(ZJ)
            }
          };
          const nJ = JJ => {
            var ZJ;
            return Yc(Xc)({
              mutationCb: FZ,
              mousemoveCb: (JJ, ZJ) => Ae({
                type: PJ.IncrementalSnapshot,
                data: {
                  source: ZJ,
                  positions: JJ
                }
              }),
              mouseInteractionCb: JJ => Ae({
                type: PJ.IncrementalSnapshot,
                data: eJ({
                  source: xJ.MouseInteraction
                }, JJ)
              }),
              scrollCb: iZ,
              viewportResizeCb: JJ => Ae({
                type: PJ.IncrementalSnapshot,
                data: eJ({
                  source: xJ.ViewportResize
                }, JJ)
              }),
              inputCb: JJ => Ae({
                type: PJ.IncrementalSnapshot,
                data: eJ({
                  source: xJ.Input
                }, JJ)
              }),
              mediaInteractionCb: JJ => Ae({
                type: PJ.IncrementalSnapshot,
                data: eJ({
                  source: xJ.MediaInteraction
                }, JJ)
              }),
              styleSheetRuleCb: JJ => Ae({
                type: PJ.IncrementalSnapshot,
                data: eJ({
                  source: xJ.StyleSheetRule
                }, JJ)
              }),
              styleDeclarationCb: JJ => Ae({
                type: PJ.IncrementalSnapshot,
                data: eJ({
                  source: xJ.StyleDeclaration
                }, JJ)
              }),
              canvasMutationCb: hZ,
              fontCb: JJ => Ae({
                type: PJ.IncrementalSnapshot,
                data: eJ({
                  source: xJ.Font
                }, JJ)
              }),
              selectionCb(JJ) {
                Ae({
                  type: PJ.IncrementalSnapshot,
                  data: eJ({
                    source: xJ.Selection
                  }, JJ)
                })
              },
              customElementCb(JJ) {
                Ae({
                  type: PJ.IncrementalSnapshot,
                  data: eJ({
                    source: xJ.CustomElement
                  }, JJ)
                })
              },
              blockClass: iJ,
              ignoreClass: SJ,
              ignoreSelector: RJ,
              maskTextClass: CJ,
              maskTextSelector: tJ,
              maskInputOptions: oJ,
              inlineStylesheet: gJ,
              sampling: vJ,
              recordDOM: dJ,
              recordCanvas: MJ,
              canvasMaskingConfigured: tZ,
              inlineImages: lJ,
              userTriggeredOnInput: OJ,
              collectFonts: KJ,
              doc: JJ,
              maskInputFn: wJ,
              maskTextFn: LJ,
              maskAllElementAttributes: AJ,
              maskAttributeFn: bJ,
              keepIframeSrcFn: yJ,
              blockSelector: hJ,
              slimDOMOptions: ZZ,
              dataURLOptions: XJ,
              mirror: Ve,
              iframeManager: RZ,
              stylesheetManager: SZ,
              shadowDomManager: gZ,
              processedNodeManager: CZ,
              canvasManager: Ee,
              ignoreCSSAttributes: DJ,
              attributeFilter: BJ,
              plugins: (null == NJ || null === (ZJ = NJ.filter((JJ => JJ.observer))) || void 0 === ZJ ? void 0 : ZJ.map((JJ => ({
                name: JJ.name,
                observer: JJ.observer,
                options: JJ.options,
                callback: ZJ => Ae({
                  type: PJ.Plugin,
                  data: {
                    plugin: JJ.name,
                    payload: ZJ
                  }
                })
              })))) || []
            }, EJ)
          };
          RZ.addLoadListener((JJ => {
            try {
              const cJ = Ve.getId(JJ),
                eJ = nJ(JJ.contentDocument);
              if ("function" == typeof eJ && (ZJ.push(eJ), -1 !== cJ)) {
                let JJ = nZ.get(cJ);
                JJ || (JJ = new Set, nZ.set(cJ, JJ)), JJ.add(eJ)
              }
            } catch (ZJ) {
              console.warn(ZJ)
            }
          })), RZ.addPageHideListener((JJ => {
            const ZJ = Ve.getId(JJ);
            null == WZ || WZ(ZJ), Nc(JJ)
          }));
          let WJ = -1;
          const FJ = JJ => Ae({
              type: PJ.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: JJ
              }
            }),
            pJ = () => {
              var JJ, ZJ, cJ, eJ;
              const sJ = document,
                nJ = null !== (JJ = null !== (ZJ = null !== (cJ = null !== (eJ = sJ.fullscreenElement) && void 0 !== eJ ? eJ : sJ.webkitFullscreenElement) && void 0 !== cJ ? cJ : sJ.mozFullScreenElement) && void 0 !== ZJ ? ZJ : sJ.msFullscreenElement) && void 0 !== JJ ? JJ : null,
                PJ = nJ ? Ve.getId(nJ) : -1;
              PJ !== WJ && (-1 !== WJ && FJ({
                id: WJ,
                enter: !1
              }), WJ = PJ, -1 !== PJ && FJ({
                id: PJ,
                enter: !0
              }))
            },
            qJ = () => {
              if (cJ || sJ) return;
              if (sJ = !0, be(), cJ) return;
              const JJ = nJ(document);
              cJ ? "function" == typeof JJ && xc([JJ]) : ("function" == typeof JJ && ZJ.push(JJ), ZJ.push(nc("fullscreenchange", pJ)), ZJ.push(nc("webkitfullscreenchange", pJ)), ZJ.push(nc("mozfullscreenchange", pJ)), ZJ.push(nc("MSFullscreenChange", pJ)), ze = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? qJ() : (ZJ.push(nc("DOMContentLoaded", (() => {
            Ae({
              type: PJ.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === uJ && setTimeout(qJ, 0)
          }))), ZJ.push(nc("load", (() => {
            Ae({
              type: PJ.Load,
              data: {}
            }), "load" === uJ && qJ()
          }), window))), () => {
            cJ = !0;
            try {
              null == JJ || JJ.flush()
            } catch (ZJ) {}
            JJ = void 0, xc(ZJ), CZ.destroy(), RZ.removeLoadListener(), RZ.destroy(), nZ.clear(), gZ.reset(), Ve.reset(), ze = !1, zc = void 0
          }
        } catch (ZJ) {
          console.warn(ZJ)
        }
      }
      de.addCustomEvent = (JJ, ZJ) => {
        if (!ze) throw new Error("please add custom event after start recording");
        Ae({
          type: PJ.Custom,
          data: {
            tag: JJ,
            payload: ZJ
          }
        })
      }, de.freezePage = () => {
        uc.forEach((JJ => JJ.freeze()))
      }, de.takeFullSnapshot = JJ => {
        if (!ze) throw new Error("please take full snapshot after start recording");
        be(JJ)
      }, de.isRecording = () => ze, de.mirror = Ve, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Me = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Me.source}`, "i"), new RegExp(Me.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Ye = Object.create(null);

      function ue(JJ) {
        return ue = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(JJ) {
          return typeof JJ
        } : function(JJ) {
          return JJ && "function" == typeof Symbol && JJ.constructor === Symbol && JJ !== Symbol.prototype ? "symbol" : typeof JJ
        }, ue(JJ)
      }

      function Oe(JJ, ZJ, cJ) {
        return (ZJ = function(JJ) {
          var ZJ = function(JJ) {
            if ("object" != ue(JJ) || !JJ) return JJ;
            var ZJ = JJ[Symbol.toPrimitive];
            if (void 0 !== ZJ) {
              var cJ = ZJ.call(JJ, "string");
              if ("object" != ue(cJ)) return cJ;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(JJ)
          }(JJ);
          return "symbol" == ue(ZJ) ? ZJ : ZJ + ""
        }(ZJ)) in JJ ? Object.defineProperty(JJ, ZJ, {
          value: cJ,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : JJ[ZJ] = cJ, JJ
      }
      Ye.Node = Object.create(null), Ye.ShadowRoot = Object.create(null), Ye.MutationObserver = Object.create(null), Ye.Element = Object.create(null);
      var Ke = class {
          constructor(JJ) {
            Oe(this, "fileName", void 0), Oe(this, "functionName", void 0), Oe(this, "lineNumber", void 0), Oe(this, "columnNumber", void 0), this.fileName = JJ.fileName || "", this.functionName = JJ.functionName || "", this.lineNumber = JJ.lineNumber, this.columnNumber = JJ.columnNumber
          }
          toString() {
            const JJ = this.lineNumber || "",
              ZJ = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${JJ}:${ZJ})` : `${this.fileName}:${JJ}:${ZJ}`
          }
        },
        le = /(^|@)\S+:\d+/,
        Ne = /^\s*at .*(\S+:\d+|\(native\))/m,
        ye = /^(eval@)?(\[native code])?$/,
        De = {
          parse(JJ) {
            return JJ ? void 0 !== JJ.stacktrace || void 0 !== JJ["opera#sourceloc"] ? this.parseOpera(JJ) : JJ.stack && JJ.stack.match(Ne) ? this.parseV8OrIE(JJ) : JJ.stack ? this.parseFFOrSafari(JJ) : [] : []
          },
          extractLocation(JJ) {
            if (-1 === JJ.indexOf(":")) return [JJ];
            const ZJ = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(JJ.replace(/[()]/g, ""));
            if (!ZJ) throw new Error(`Cannot parse given url: ${JJ}`);
            return [ZJ[1], ZJ[2] || void 0, ZJ[3] || void 0]
          },
          parseV8OrIE(JJ) {
            return JJ.stack.split("\n").filter((function(JJ) {
              return !!JJ.match(Ne)
            }), this).map((function(JJ) {
              JJ.indexOf("(eval ") > -1 && (JJ = JJ.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let ZJ = JJ.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const cJ = ZJ.match(/ (\((.+):(\d+):(\d+)\)$)/);
              ZJ = cJ ? ZJ.replace(cJ[0], "") : ZJ;
              const eJ = ZJ.split(/\s+/).slice(1),
                sJ = this.extractLocation(cJ ? cJ[1] : eJ.pop());
              return new Ke({
                functionName: eJ.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(sJ[0]) > -1 ? void 0 : sJ[0],
                lineNumber: sJ[1],
                columnNumber: sJ[2]
              })
            }), this)
          },
          parseFFOrSafari(JJ) {
            return JJ.stack.split("\n").filter((function(JJ) {
              return !JJ.match(ye)
            }), this).map((function(JJ) {
              if (JJ.indexOf(" > eval") > -1 && (JJ = JJ.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === JJ.indexOf("@") && -1 === JJ.indexOf(":")) return new Ke({
                functionName: JJ
              });
              {
                const ZJ = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  cJ = JJ.match(ZJ),
                  eJ = cJ && cJ[1] ? cJ[1] : void 0,
                  sJ = this.extractLocation(JJ.replace(ZJ, ""));
                return new Ke({
                  functionName: eJ,
                  fileName: sJ[0],
                  lineNumber: sJ[1],
                  columnNumber: sJ[2]
                })
              }
            }), this)
          },
          parseOpera(JJ) {
            return !JJ.stacktrace || JJ.message.indexOf("\n") > -1 && JJ.message.split("\n").length > JJ.stacktrace.split("\n").length ? this.parseOpera9(JJ) : JJ.stack ? this.parseOpera11(JJ) : this.parseOpera10(JJ)
          },
          parseOpera9(JJ) {
            const ZJ = /Line (\d+).*script (?:in )?(\S+)/i,
              cJ = JJ.message.split("\n"),
              eJ = [];
            for (let sJ = 2, nJ = cJ.length; nJ > sJ; sJ += 2) {
              const JJ = ZJ.exec(cJ[sJ]);
              JJ && eJ.push(new Ke({
                fileName: JJ[2],
                lineNumber: parseFloat(JJ[1])
              }))
            }
            return eJ
          },
          parseOpera10(JJ) {
            const ZJ = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              cJ = JJ.stacktrace.split("\n"),
              eJ = [];
            for (let sJ = 0, nJ = cJ.length; nJ > sJ; sJ += 2) {
              const JJ = ZJ.exec(cJ[sJ]);
              JJ && eJ.push(new Ke({
                functionName: JJ[3] || void 0,
                fileName: JJ[2],
                lineNumber: parseFloat(JJ[1])
              }))
            }
            return eJ
          },
          parseOpera11(JJ) {
            return JJ.stack.split("\n").filter((function(JJ) {
              return !!JJ.match(le) && !JJ.match(/^Error created at/)
            }), this).map((function(JJ) {
              const ZJ = JJ.split("@"),
                cJ = this.extractLocation(ZJ.pop());
              return new Ke({
                functionName: (ZJ.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: cJ[0],
                lineNumber: cJ[1],
                columnNumber: cJ[2]
              })
            }), this)
          }
        };

      function Be(JJ) {
        if (!JJ || !JJ.outerHTML) return "";
        let ZJ = "";
        for (; JJ.parentElement;) {
          let cJ = JJ.localName;
          if (!cJ) break;
          cJ = cJ.toLowerCase();
          const eJ = JJ.parentElement,
            sJ = [];
          if (eJ.children && eJ.children.length > 0)
            for (let JJ = 0; eJ.children.length > JJ; JJ++) {
              const ZJ = eJ.children[JJ];
              ZJ.localName && ZJ.localName.toLowerCase && ZJ.localName.toLowerCase() === cJ && sJ.push(ZJ)
            }
          sJ.length > 1 && (cJ += `:eq(${sJ.indexOf(JJ)})`), ZJ = cJ + (ZJ ? ">" + ZJ : ""), JJ = eJ
        }
        return ZJ
      }

      function re(JJ) {
        return Array.isArray(JJ)
      }

      function me(JJ) {
        return "object" == typeof JJ && null !== JJ && !re(JJ)
      }

      function fe(JJ, ZJ) {
        if (0 === ZJ) return !0;
        const cJ = Object.keys(JJ);
        for (const eJ of cJ)
          if (me(JJ[eJ]) && fe(JJ[eJ], ZJ - 1)) return !0;
        return !1
      }

      function Xe(JJ, ZJ) {
        const cJ = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(cJ, ZJ);
        const eJ = [],
          sJ = [];
        return JSON.stringify(JJ, (function(JJ, ZJ) {
          if (eJ.length > 0) {
            const cJ = eJ.indexOf(this);
            ~cJ ? eJ.splice(cJ + 1) : eJ.push(this), ~cJ ? sJ.splice(cJ, 1 / 0, JJ) : sJ.push(JJ), ~eJ.indexOf(ZJ) && (ZJ = eJ[0] === ZJ ? "[Circular ~]" : "[Circular ~." + sJ.slice(0, eJ.indexOf(ZJ)).join(".") + "]")
          } else eJ.push(ZJ);
          if (null === ZJ) return ZJ;
          if (void 0 === ZJ) return "undefined";
          if (me(nJ = ZJ) && Object.keys(nJ).length > cJ.numOfKeysLimit || "function" == typeof nJ || me(nJ) && fe(nJ, cJ.depthOfLimit)) return function(JJ) {
            let ZJ = JJ.toString();
            return cJ.stringLengthLimit && ZJ.length > cJ.stringLengthLimit && (ZJ = `${ZJ.slice(0,cJ.stringLengthLimit)}...`), ZJ
          }(ZJ);
          var nJ;
          if ("bigint" == typeof ZJ) return ZJ.toString() + "n";
          if (ZJ instanceof Event) {
            const JJ = {};
            for (const cJ in ZJ) {
              const eJ = ZJ[cJ];
              JJ[cJ] = re(eJ) ? Be(eJ.length ? eJ[0] : null) : eJ
            }
            return JJ
          }
          return ZJ instanceof Node ? ZJ instanceof HTMLElement ? ZJ ? ZJ.outerHTML : "" : ZJ.nodeName : ZJ instanceof Error ? ZJ.stack ? ZJ.stack + "\nEnd of stack for Error object" : ZJ.name + ": " + ZJ.message : ZJ
        }))
      }
      var Ue = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function Te(JJ, ZJ, cJ) {
        const eJ = cJ ? Object.assign({}, Ue, cJ) : Ue,
          sJ = eJ.logger;
        if (!sJ) return () => {};
        let nJ;
        nJ = "string" == typeof sJ ? ZJ[sJ] : sJ;
        let WJ = 0,
          PJ = !1,
          xJ = !0;
        const FJ = [];
        if (eJ.level.includes("error")) {
          const cJ = ZJ => {
            const cJ = ZJ.message;
            JJ({
              level: "error",
              trace: De.parse(ZJ.error).map((JJ => JJ.toString())),
              payload: [Xe(cJ, eJ.stringifyOptions)]
            })
          };
          ZJ.addEventListener("error", cJ), FJ.push((() => {
            ZJ.removeEventListener("error", cJ)
          }));
          const sJ = ZJ => {
            let cJ, sJ;
            ZJ.reason instanceof Error ? (cJ = ZJ.reason, sJ = [Xe(`Uncaught (in promise) ${cJ.name}: ${cJ.message}`, eJ.stringifyOptions)]) : (cJ = new Error, sJ = [Xe("Uncaught (in promise)", eJ.stringifyOptions), Xe(ZJ.reason, eJ.stringifyOptions)]), JJ({
              level: "error",
              trace: De.parse(cJ).map((JJ => JJ.toString())),
              payload: sJ
            })
          };
          ZJ.addEventListener("unhandledrejection", sJ), FJ.push((() => {
            ZJ.removeEventListener("unhandledrejection", sJ)
          }))
        }
        for (const hJ of eJ.level) FJ.push(iJ(nJ, hJ));
        return () => {
          xJ = !1, FJ.forEach((JJ => JJ()))
        };

        function iJ(ZJ, cJ) {
          return ZJ[cJ] ? function(sJ, nJ) {
            try {
              if (!(nJ in sJ)) return () => {};
              const FJ = sJ[nJ],
                iJ = {
                  next: FJ
                },
                hJ = (sJ => function() {
                  for (var nJ = arguments.length, FJ = new Array(nJ), iJ = 0; iJ < nJ; iJ++) FJ[iJ] = arguments[iJ];
                  if (sJ.apply(ZJ, FJ), xJ && !("assert" === cJ && FJ[0] || PJ)) {
                    PJ = !0;
                    try {
                      const ZJ = De.parse(new Error).map((JJ => JJ.toString())).splice(1),
                        sJ = ("assert" === cJ ? FJ.slice(1) : FJ).map((JJ => Xe(JJ, eJ.stringifyOptions)));
                      WJ++, eJ.lengthThreshold > WJ ? JJ({
                        level: cJ,
                        trace: ZJ,
                        payload: sJ
                      }) : WJ === eJ.lengthThreshold && JJ({
                        level: "warn",
                        trace: [],
                        payload: [Xe("The number of log records reached the threshold.")]
                      })
                    } catch (JJ) {
                      sJ.apply(ZJ, ["rrweb logger error:", JJ, ...FJ])
                    } finally {
                      PJ = !1
                    }
                  }
                })((function() {
                  for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
                  return iJ.next.apply(this, ZJ)
                }));
              return "function" == typeof hJ && (hJ.prototype = hJ.prototype || {}, Object.defineProperties(hJ, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: FJ
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: iJ
                }
              })), sJ[nJ] = hJ, () => {
                if (sJ[nJ] === hJ) return void(sJ[nJ] = iJ.next);
                const JJ = JJ => {
                  var ZJ;
                  return "function" == typeof JJ ? null !== (ZJ = JJ.__rrweb_layer__) && void 0 !== ZJ ? ZJ : JJ.__posthog_layer__ : void 0
                };
                let ZJ = sJ[nJ],
                  cJ = JJ(ZJ);
                for (; cJ;) {
                  if (cJ.next === hJ) return void(cJ.next = iJ.next);
                  ZJ = cJ.next, cJ = JJ(ZJ)
                }
              }
            } catch (JJ) {
              return () => {}
            }
          }(ZJ, cJ) : () => {}
        }
      }
      const oe = "u" > typeof window ? window : void 0,
        Zs = "u" > typeof globalThis ? globalThis : oe,
        cs = null == Zs ? void 0 : Zs.document,
        es = null == Zs ? void 0 : Zs.location;
      null != Zs && Zs.XMLHttpRequest && new Zs.XMLHttpRequest;
      const ss = "undefined" != typeof globalThis ? globalThis : oe;
      ss && "undefined" == typeof self && (ss.self = ss), ss && "undefined" == typeof File && (ss.File = function() {});
      const ns = null != oe ? oe : {},
        Ws = Object.prototype,
        Ps = Ws.hasOwnProperty,
        xs = Ws.toString,
        Fs = Array.isArray || function(JJ) {
          return "[object Array]" === xs.call(JJ)
        },
        is = JJ => "function" == typeof JJ,
        hs = JJ => JJ === Object(JJ) && !Fs(JJ),
        Ss = JJ => void 0 === JJ,
        Rs = JJ => "[object String]" == xs.call(JJ),
        Cs = JJ => null === JJ,
        ts = JJ => Ss(JJ) || Cs(JJ),
        gs = JJ => "[object Number]" == xs.call(JJ) && JJ == JJ,
        ps = JJ => "[object Boolean]" === xs.call(JJ),
        qs = JJ => JJ instanceof FormData;

      function Is(JJ, ZJ, cJ, eJ, sJ) {
        return ZJ > cJ && (eJ.warn("min cannot be greater than max."), ZJ = cJ), gs(JJ) ? JJ > cJ ? (eJ.warn(" cannot be  greater than max: " + cJ + ". Using max value instead."), cJ) : ZJ > JJ ? (eJ.warn(" cannot be less than min: " + ZJ + ". Using min value instead."), ZJ) : JJ : (eJ.warn(" must be a number. using max or fallback. max: " + cJ + ", fallback: " + sJ), Is(null != sJ ? sJ : cJ, ZJ, cJ, eJ))
      }
      var ws = class {
        constructor(JJ) {
          this.C = {}, this.I = JJ.I, this.R = Is(JJ.bucketSize, 0, 100, JJ.A), this.$ = Is(JJ.refillRate, 0, this.R, JJ.A), this.O = Is(JJ.refillInterval, 0, 864e5, JJ.A)
        }
        F(JJ, ZJ) {
          const cJ = Math.floor((ZJ - JJ.lastAccess) / this.O);
          cJ > 0 && (JJ.tokens = Math.min(JJ.tokens + cJ * this.$, this.R), JJ.lastAccess = JJ.lastAccess + cJ * this.O)
        }
        consumeRateLimit(JJ) {
          var ZJ;
          const cJ = Date.now(),
            eJ = String(JJ);
          let sJ = this.C[eJ];
          return sJ ? this.F(sJ, cJ) : (sJ = {
            tokens: this.R,
            lastAccess: cJ
          }, this.C[eJ] = sJ), 0 === sJ.tokens || (sJ.tokens--, 0 === sJ.tokens && (null === (ZJ = this.I) || void 0 === ZJ || ZJ.call(this, JJ)), 0 === sJ.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function Ls(JJ) {
        return JJ ? JJ.split("#")[0] : JJ
      }
      const As = "NativeGzipValidationError";
      let bs;
      const Es = JJ => {
          throw function(JJ, ZJ) {
            const cJ = new Error(ZJ);
            try {
              Object.defineProperty(cJ, "name", {
                value: JJ,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (JJ) {}
            return cJ
          }(As, `Native gzip produced invalid output: ${JJ}`)
        },
        Hs = (as = nJ((function*(JJ, ZJ) {
          18 > JJ.size && Es("too-short");
          const cJ = new Uint8Array(yield JJ.slice(0, 10).arrayBuffer());
          var eJ;
          (2 > (eJ = cJ).length || 31 !== eJ[0] || 139 !== eJ[1] || 8 !== cJ[2]) && Es("invalid-header");
          const sJ = new DataView(yield JJ.slice(JJ.size - 8).arrayBuffer());
          sJ.getUint32(0, !0) !== (JJ => {
            const ZJ = (() => {
              if (bs) return bs;
              bs = [];
              for (let JJ = 0; 256 > JJ; JJ++) {
                let ZJ = JJ;
                for (let JJ = 0; 8 > JJ; JJ++) ZJ = 1 & ZJ ? 3988292384 ^ ZJ >>> 1 : ZJ >>> 1;
                bs[JJ] = ZJ >>> 0
              }
              return bs
            })();
            let cJ = 4294967295;
            for (let eJ = 0; JJ.length > eJ; eJ++) cJ = ZJ[255 & (cJ ^ JJ[eJ])] ^ cJ >>> 8;
            return (4294967295 ^ cJ) >>> 0
          })(ZJ) && Es("invalid-crc");
          const nJ = ZJ.length >>> 0;
          sJ.getUint32(4, !0) !== nJ && Es("invalid-size")
        })), function(JJ, ZJ) {
          return as.apply(this, arguments)
        });
      var as;

      function vs() {
        return vs = nJ((function*(JJ) {
          let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            cJ = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const ZJ = (new TextEncoder).encode(JJ),
              cJ = new globalThis.CompressionStream("gzip"),
              sJ = cJ.writable.getWriter(),
              WJ = sJ.write(ZJ).then((() => sJ.close())).catch((eJ = nJ((function*(JJ) {
                try {
                  yield sJ.abort(JJ)
                } catch (JJ) {}
                throw JJ
              })), function(JJ) {
                return eJ.apply(this, arguments)
              })),
              PJ = new Response(cJ.readable).blob(),
              [xJ] = yield Promise.all([PJ, WJ]);
            return yield Hs(xJ, ZJ), xJ
          } catch (JJ) {
            if (null == cJ ? void 0 : cJ.rethrow) throw JJ;
            return ZJ && console.error("Failed to gzip compress data", JJ), null
          }
          var eJ
        })), vs.apply(this, arguments)
      }
      const zs = "0.9.4",
        Qs = {
          DEBUG: !1,
          LIB_VERSION: zs,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: zs
        },
        Vs = function(JJ) {
          let {
            debugEnabled: ZJ
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const cJ = {
            N(cJ) {
              let eJ;
              try {
                eJ = typeof window > "u" ? void 0 : window
              } catch (JJ) {
                return
              }
              for (var sJ = arguments.length, nJ = new Array(sJ > 1 ? sJ - 1 : 0), WJ = 1; WJ < sJ; WJ++) nJ[WJ - 1] = arguments[WJ];
              eJ && (Qs.DEBUG || eJ.POSTHOG_DEBUG || ZJ) && !Ss(eJ.console) && eJ.console && ("__rrweb_original__" in eJ.console[cJ] ? eJ.console[cJ].__rrweb_original__ : eJ.console[cJ])(JJ, ...nJ)
            },
            debug() {
              for (var JJ = arguments.length, ZJ = new Array(JJ), eJ = 0; eJ < JJ; eJ++) ZJ[eJ] = arguments[eJ];
              cJ.N("debug", ...ZJ)
            },
            info() {
              for (var JJ = arguments.length, ZJ = new Array(JJ), eJ = 0; eJ < JJ; eJ++) ZJ[eJ] = arguments[eJ];
              cJ.N("log", ...ZJ)
            },
            warn() {
              for (var JJ = arguments.length, ZJ = new Array(JJ), eJ = 0; eJ < JJ; eJ++) ZJ[eJ] = arguments[eJ];
              cJ.N("warn", ...ZJ)
            },
            error() {
              for (var JJ = arguments.length, ZJ = new Array(JJ), eJ = 0; eJ < JJ; eJ++) ZJ[eJ] = arguments[eJ];
              cJ.N("error", ...ZJ)
            },
            critical() {
              for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
              console.error(JJ, ...cJ)
            },
            uninitializedWarning(JJ) {
              cJ.error(`You must initialize PostHog before calling ${JJ}`)
            },
            createLogger: (ZJ, cJ) => Vs(`${JJ} ${ZJ}`, cJ)
          };
          return cJ
        },
        Gs = Vs("[PostHog.js]"),
        ks = Gs.createLogger;

      function ds(JJ, ZJ) {
        if (!ts(JJ))
          if (Fs(JJ)) JJ.forEach(ZJ);
          else if (qs(JJ)) JJ.forEach(((JJ, cJ) => ZJ(JJ, cJ)));
        else
          for (const cJ in JJ) Ps.call(JJ, cJ) && ZJ(JJ[cJ], cJ)
      }

      function Ms(JJ, ZJ, cJ, eJ) {
        const {
          capture: sJ = !1,
          passive: nJ = !0
        } = null != eJ ? eJ : {};
        null == JJ || JJ.addEventListener(ZJ, cJ, {
          capture: sJ,
          passive: nJ
        })
      }
      const Ys = ["localhost", "127.0.0.1"],
        us = JJ => {
          const ZJ = null == cs ? void 0 : cs.createElement("a");
          return Ss(ZJ) ? null : (ZJ.href = JJ, ZJ)
        },
        Os = () => {},
        Ks = JJ => {
          var ZJ;
          if (is(JJ)) return null !== (ZJ = JJ.__posthog_layer__) && void 0 !== ZJ ? ZJ : JJ.__rrweb_layer__
        };

      function ls(JJ, ZJ, cJ) {
        try {
          if (!(ZJ in JJ)) return Os;
          const eJ = {
              next: JJ[ZJ]
            },
            sJ = cJ((function() {
              for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
              return eJ.next.apply(this, ZJ)
            }));
          return is(sJ) && (sJ.prototype = sJ.prototype || {}, Object.defineProperties(sJ, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: eJ
            }
          })), JJ[ZJ] = sJ, () => {
            if (JJ[ZJ] === sJ) return void(JJ[ZJ] = eJ.next);
            let cJ = JJ[ZJ],
              nJ = Ks(cJ);
            for (; nJ;) {
              if (nJ.next === sJ) return void(nJ.next = eJ.next);
              cJ = nJ.next, nJ = Ks(cJ)
            }
          }
        } catch (JJ) {
          return Os
        }
      }

      function Ns(JJ, ZJ) {
        var cJ;
        const eJ = function(JJ) {
            try {
              return "string" == typeof JJ ? new URL(JJ).hostname : "url" in JJ ? new URL(JJ.url).hostname : JJ.hostname
            } catch (JJ) {
              return null
            }
          }(JJ),
          sJ = {
            hostname: eJ,
            isHostDenied: !1
          };
        if (!(null === (cJ = ZJ.payloadHostDenyList) || void 0 === cJ ? void 0 : cJ.length) || !(null == eJ ? void 0 : eJ.trim().length)) return sJ;
        for (const nJ of ZJ.payloadHostDenyList)
          if (eJ.endsWith(nJ)) return {
            hostname: eJ,
            isHostDenied: !0
          };
        return sJ
      }

      function ys(JJ) {
        var ZJ;
        const cJ = null == oe || null === (ZJ = oe.location) || void 0 === ZJ ? void 0 : ZJ.href;
        return Ss(cJ) ? void 0 : function(JJ, ZJ) {
          var cJ;
          const eJ = null == JJ || null === (cJ = JJ.config) || void 0 === cJ ? void 0 : cJ.get_current_url;
          if (!is(eJ)) return ZJ;
          try {
            const JJ = eJ(ZJ);
            return Rs(JJ) && JJ ? JJ : ZJ
          } catch (JJ) {
            return Gs.error("Error in get_current_url, falling back to window.location.href", JJ), ZJ
          }
        }(JJ, cJ)
      }
      const Ds = "$stored_person_properties",
        Bs = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        rs = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        ms = [16, 15, 14, 13],
        fs = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        Xs = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        Us = /[0-9A-Za-z_]/;

      function Ts(JJ) {
        let ZJ = 0,
          cJ = !1;
        for (let eJ = JJ.length - 1; eJ >= 0; eJ--) {
          let sJ = JJ.charCodeAt(eJ) - 48;
          cJ && (sJ *= 2, sJ > 9 && (sJ -= 9)), ZJ += sJ, cJ = !cJ
        }
        return ZJ % 10 == 0
      }
      const os = 1e6;

      function Jn(JJ) {
        var ZJ;
        return Math.min(os, null !== (ZJ = JJ.payloadSizeLimitBytes) && void 0 !== ZJ ? ZJ : os)
      }
      const Zn = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: JJ => JJ,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: os,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        cn = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        en = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        sn = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        nn = JJ => {
          ts(JJ) || ds(Object.keys(JJ), (ZJ => {
            (JJ => {
              const ZJ = JJ.toLowerCase();
              return cn.includes(ZJ) || sn.some((JJ => ZJ.includes(JJ)))
            })(ZJ) && (JJ[ZJ] = "redacted")
          }))
        },
        Wn = ["/s/", "/e/", "/i/"];

      function Pn(JJ, ZJ, cJ, eJ) {
        if (ts(JJ)) return JJ;
        let sJ = (null == ZJ ? void 0 : ZJ["content-length"]) || function(JJ) {
          return new Blob([JJ]).size
        }(JJ);
        return Rs(sJ) && (sJ = parseInt(sJ)), sJ > cJ ? `[SessionRecording] ${eJ} body too large to record (${sJ} bytes)` : JJ
      }

      function xn(JJ, ZJ) {
        if (ts(JJ)) return JJ;
        let cJ = JJ;
        return function(JJ) {
          let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (ts(JJ)) return !1;
          if (Rs(JJ)) {
            if (JJ = JJ.trim(), ZJ ? Bs.test((JJ || "").replace(/[- ]/g, "")) : function(JJ) {
                let ZJ;
                for (rs.lastIndex = 0; ZJ = rs.exec(JJ);) {
                  const JJ = ZJ[2];
                  if (!JJ) continue;
                  const cJ = JJ.replace(/[- ]/g, "");
                  for (let ZJ = 0; cJ.length > ZJ; ZJ++)
                    for (const JJ of ms) {
                      const eJ = ZJ + JJ;
                      if (cJ.length >= eJ) {
                        const JJ = cJ.slice(ZJ, eJ);
                        if (Bs.test(JJ) && Ts(JJ)) return !0
                      }
                    }
                }
                return !1
              }(JJ)) return !1;
            if (ZJ ? fs.test(JJ) : function(JJ) {
                let ZJ;
                for (Xs.lastIndex = 0; ZJ = Xs.exec(JJ);) {
                  const JJ = ZJ[1],
                    cJ = ZJ[3];
                  if (!(JJ && cJ && Us.test(JJ) && Us.test(cJ))) return !0
                }
                return !1
              }(JJ)) return !1
          }
          return !0
        }(cJ, !1) || (cJ = "[SessionRecording] " + ZJ + " body redacted"), ds(en, (JJ => {
          (null == cJ ? void 0 : cJ.length) && -1 !== (null == cJ ? void 0 : cJ.indexOf(JJ)) && (cJ = "[SessionRecording] " + ZJ + " body redacted as might contain: " + JJ)
        })), cJ
      }
      const Fn = new WeakSet,
        hn = ks("[Recorder]"),
        Sn = JJ => "navigation" === JJ.entryType,
        Rn = JJ => "resource" === JJ.entryType,
        Cn = () => {};

      function tn(JJ, ZJ) {
        var cJ;
        return Sn(ZJ) && "complete" === (null === (cJ = JJ.document) || void 0 === cJ ? void 0 : cJ.readyState) && ZJ.loadEventEnd > 0
      }

      function gn(JJ, ZJ) {
        return ZJ.recordInitialRequests ? JJ.performance.getEntries().filter((cJ => tn(JJ, cJ) || Rn(cJ) && ZJ.initiatorTypes.includes(cJ.initiatorType))) : ZJ.performanceEntryTypeToObserve.includes("navigation") ? function(JJ) {
          var ZJ;
          return "complete" !== (null === (ZJ = JJ.document) || void 0 === ZJ ? void 0 : ZJ.readyState) ? [] : JJ.performance.getEntriesByType("navigation").filter((ZJ => tn(JJ, ZJ)))
        }(JJ) : []
      }

      function pn(JJ, ZJ) {
        return !!ZJ && (ps(ZJ) || ZJ[JJ])
      }

      function qn(JJ) {
        if ("undefined" == typeof Request) return !1;
        if (JJ instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(JJ)
        } catch (JJ) {
          return !1
        }
      }
      const jn = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function In(JJ) {
        let {
          type: ZJ,
          recordBody: cJ,
          headers: eJ,
          url: sJ
        } = JJ;

        function nJ(JJ) {
          const ZJ = Object.keys(eJ).find((JJ => "content-type" === JJ.toLowerCase())),
            cJ = ZJ && eJ[ZJ];
          return JJ.some((JJ => null == cJ ? void 0 : cJ.toLowerCase().includes(JJ)))
        }
        if (!cJ) return !1;
        if (function JJ(ZJ) {
            try {
              return "string" == typeof ZJ ? ZJ.startsWith("blob:") : ZJ instanceof URL ? "blob:" === ZJ.protocol : !!qn(ZJ) && JJ(ZJ.url)
            } catch (JJ) {
              return !1
            }
          }(sJ)) return !1;
        if (nJ(jn)) return !1;
        if (ps(cJ)) return !0;
        if (Fs(cJ)) return nJ(cJ);
        const WJ = cJ[ZJ];
        return ps(WJ) ? WJ : nJ(WJ)
      }

      function wn(JJ, ZJ, cJ, eJ, sJ) {
        return Ln.apply(this, arguments)
      }

      function Ln() {
        return Ln = nJ((function*(JJ, ZJ, cJ, eJ, sJ) {
          let nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (nJ > 10) return hn.warn("Failed to get performance entry for request", {
            url: cJ,
            initiatorType: ZJ
          }), null;
          const WJ = function(JJ, ZJ) {
            for (let cJ = JJ.length - 1; cJ >= 0; cJ -= 1)
              if (ZJ(JJ[cJ])) return JJ[cJ]
          }(JJ.performance.getEntriesByName(cJ), (JJ => Rn(JJ) && JJ.initiatorType === ZJ && (Ss(eJ) || JJ.startTime >= eJ) && (Ss(sJ) || sJ >= JJ.startTime)));
          return WJ || (yield new Promise((JJ => setTimeout(JJ, 50 * nJ))), wn(JJ, ZJ, cJ, eJ, sJ, nJ + 1))
        })), Ln.apply(this, arguments)
      }

      function An(JJ) {
        let {
          body: ZJ,
          options: cJ,
          url: eJ
        } = JJ;
        if (ts(ZJ)) return null;
        const {
          hostname: sJ,
          isHostDenied: nJ
        } = Ns(eJ, cJ);
        if (nJ) return sJ + " is in deny list";
        if (Rs(ZJ)) return ZJ;
        if ((JJ => "u" > typeof Document && JJ instanceof Document)(ZJ)) return ZJ.textContent;
        if (qs(ZJ)) return function(JJ) {
          let ZJ, cJ, eJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const sJ = [];
          return ds(JJ, (function(JJ, eJ) {
            Ss(JJ) || Ss(eJ) || "undefined" === eJ || (ZJ = encodeURIComponent((JJ => JJ instanceof File)(JJ) ? JJ.name : JJ.toString()), cJ = encodeURIComponent(eJ), sJ[sJ.length] = cJ + "=" + ZJ)
          })), sJ.join(eJ)
        }(ZJ);
        if (hs(ZJ)) try {
          return JSON.stringify(ZJ)
        } catch (ZJ) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(ZJ)
      }

      function bn(JJ, ZJ) {
        let {
          entry: cJ,
          method: sJ,
          status: nJ,
          networkRequest: WJ,
          isInitial: PJ,
          start: xJ,
          end: FJ,
          url: iJ,
          initiatorType: hJ
        } = ZJ;
        xJ = cJ ? cJ.startTime : xJ, FJ = cJ ? cJ.responseEnd : FJ;
        const SJ = Math.floor(Date.now() - JJ.performance.now()),
          RJ = Math.floor(SJ + (xJ || 0)),
          CJ = [eJ(eJ({}, cJ ? JSON.parse(JSON.stringify(cJ.toJSON())) : {
            name: iJ
          }), {}, {
            startTime: Ss(xJ) ? void 0 : Math.round(xJ),
            endTime: Ss(FJ) ? void 0 : Math.round(FJ),
            timeOrigin: SJ,
            timestamp: RJ,
            method: sJ,
            initiatorType: hJ || (cJ ? cJ.initiatorType : void 0),
            status: nJ,
            requestHeaders: WJ.requestHeaders,
            requestBody: WJ.requestBody,
            responseHeaders: WJ.responseHeaders,
            responseBody: WJ.responseBody,
            isInitial: PJ
          })];
        if ((JJ => !Cs(JJ) && ("navigation" === JJ.entryType || "resource" === JJ.entryType))(cJ))
          for (const eJ of cJ.serverTiming || []) CJ.push({
            timeOrigin: SJ,
            timestamp: RJ,
            startTime: Math.round(cJ.startTime),
            name: eJ.name,
            duration: eJ.duration,
            entryType: "serverTiming"
          });
        return CJ
      }
      const En = ["video/", "audio/"];

      function Hn(JJ) {
        return hs(JJ) && is(JJ.getReader) && is(JJ.tee)
      }
      const an = "[SessionReplay] Timeout while trying to read body",
        vn = "[SessionReplay] Failed to read body";

      function zn(JJ) {
        return `${vn}: ${JJ}`
      }

      function Qn(JJ) {
        return `[SessionReplay] Body too large to record (> ${JJ} bytes)`
      }

      function Vn(JJ, ZJ) {
        if (!ZJ.streamNetworkBody) return function(JJ) {
          return new Promise((ZJ => {
            const cJ = setTimeout((() => ZJ(an)), 500);
            try {
              JJ.clone().text().then((JJ => ZJ(JJ)), (JJ => ZJ(zn(JJ)))).finally((() => clearTimeout(cJ)))
            } catch (JJ) {
              clearTimeout(cJ), ZJ(vn)
            }
          }))
        }(JJ);
        const cJ = Jn(ZJ);
        return function(JJ, ZJ) {
          try {
            var cJ, eJ;
            const sJ = null === (cJ = JJ.headers) || void 0 === cJ || null === (eJ = cJ.get) || void 0 === eJ ? void 0 : eJ.call(cJ, "content-length");
            if (!sJ) return !1;
            const nJ = parseInt(sJ, 10);
            return Number.isFinite(nJ) && nJ > ZJ
          } catch (JJ) {
            return !1
          }
        }(JJ, cJ) ? Promise.resolve(Qn(cJ)) : function(JJ, ZJ) {
          return new Promise((cJ => {
            let eJ, sJ = !1;

            function nJ() {
              try {
                null == eJ || eJ.cancel().catch((() => {}))
              } catch (JJ) {}
            }

            function WJ(JJ) {
              sJ || (sJ = !0, clearTimeout(PJ), nJ(), cJ(JJ))
            }
            const PJ = setTimeout((() => WJ(an)), 500);
            let xJ;
            try {
              xJ = JJ.clone()
            } catch (JJ) {
              return void WJ(vn)
            }
            const FJ = xJ.body;
            if (!Hn(FJ) || "undefined" == typeof TextDecoder) {
              try {
                xJ.text().then((JJ => WJ(JJ)), (JJ => WJ(zn(JJ))))
              } catch (JJ) {
                WJ(vn)
              }
              return
            }
            try {
              eJ = FJ.getReader()
            } catch (JJ) {
              return void WJ(vn)
            }
            const iJ = [];
            let hJ = 0;
            ! function JJ() {
              eJ.read().then((cJ => {
                let {
                  done: eJ,
                  value: PJ
                } = cJ;
                if (sJ) nJ();
                else if (eJ) WJ((new TextDecoder).decode(function(JJ, ZJ) {
                  const cJ = new Uint8Array(ZJ);
                  let eJ = 0;
                  for (const sJ of JJ) cJ.set(sJ, eJ), eJ += sJ.byteLength;
                  return cJ
                }(iJ, hJ)));
                else {
                  if (PJ) {
                    if (hJ + PJ.byteLength > ZJ) return void WJ(Qn(ZJ));
                    hJ += PJ.byteLength, iJ.push(PJ)
                  }
                  JJ()
                }
              }), (JJ => WJ(zn(JJ))))
            }()
          }))
        }(JJ, cJ)
      }

      function Gn(JJ) {
        return kn.apply(this, arguments)
      }

      function kn() {
        return (kn = nJ((function*(JJ) {
          let {
            r: ZJ,
            options: cJ,
            url: eJ
          } = JJ;
          const {
            hostname: sJ,
            isHostDenied: nJ
          } = Ns(eJ, cJ);
          return nJ ? Promise.resolve(sJ + " is in deny list") : Vn(ZJ, cJ)
        }))).apply(this, arguments)
      }

      function dn(JJ) {
        return Mn.apply(this, arguments)
      }

      function Mn() {
        return (Mn = nJ((function*(JJ) {
          let {
            r: ZJ,
            options: cJ,
            url: eJ
          } = JJ;
          const sJ = function(JJ) {
            let {
              r: ZJ,
              options: cJ,
              url: eJ
            } = JJ;
            var sJ;
            if ("chunked" === ZJ.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const nJ = null === (sJ = ZJ.headers.get("Content-Type")) || void 0 === sJ ? void 0 : sJ.toLowerCase(),
              WJ = En.some((JJ => null == nJ ? void 0 : nJ.startsWith(JJ)));
            if (nJ && WJ) return `Content-Type ${nJ} is not supported`;
            const {
              hostname: PJ,
              isHostDenied: xJ
            } = Ns(eJ, cJ);
            return xJ ? PJ + " is in deny list" : null
          }({
            r: ZJ,
            options: cJ,
            url: eJ
          });
          return Cs(sJ) ? Vn(ZJ, cJ) : Promise.resolve(sJ)
        }))).apply(this, arguments)
      }
      let Yn = null;

      function un(JJ, ZJ, cJ) {
        if (!("performance" in ZJ)) return () => {};
        if (Yn) return hn.warn("Network observer already initialised, doing nothing"), () => {};
        const sJ = cJ ? Object.assign({}, Zn, cJ) : Zn;
        let WJ = !0,
          PJ = !1;
        const xJ = ZJ => {
            if (!WJ) return;
            const cJ = [];
            let nJ = !1;
            ZJ.requests.forEach((JJ => {
              const ZJ = "serverTiming" === JJ.entryType;
              if (ZJ && nJ) return;
              let eJ;
              try {
                eJ = sJ.maskRequestFn(JJ)
              } catch (JJ) {
                return PJ || (PJ = !0, hn.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(ZJ || (nJ = !0))
              }
              ZJ || (nJ = !eJ || (JJ => !!JJ && Fn.has(JJ))(eJ)), eJ && cJ.push(eJ)
            })), cJ.length > 0 && JJ(eJ(eJ({}, ZJ), {}, {
              requests: cJ
            }))
          },
          FJ = function(JJ, ZJ, cJ) {
            try {
              JJ({
                requests: gn(ZJ, cJ).flatMap((JJ => bn(ZJ, {
                  entry: JJ,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (JJ) {
              hn.error("Failed to capture initial performance entries for network capture", JJ)
            }
            const eJ = ZJ.PerformanceObserver,
              sJ = null == eJ ? void 0 : eJ.supportedEntryTypes;
            if (!eJ || !Fs(sJ)) return;
            const nJ = sJ.filter((JJ => cJ.performanceEntryTypeToObserve.includes(JJ)));
            if (!nJ.length) return;
            const WJ = new eJ((eJ => {
              JJ({
                requests: eJ.getEntries().filter((JJ => Sn(JJ) || Rn(JJ) && cJ.initiatorTypes.includes(JJ.initiatorType) && (JJ => !cJ.recordBody && !cJ.recordHeaders || "xmlhttprequest" !== JJ.initiatorType && "fetch" !== JJ.initiatorType)(JJ))).flatMap((JJ => bn(ZJ, {
                  entry: JJ,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return WJ.observe({
              entryTypes: nJ
            }), () => {
              WJ.disconnect()
            }
          }(xJ, ZJ, sJ),
          iJ = sJ.recordHeaders || sJ.recordBody;
        if (!FJ && !iJ) return WJ = !1, Cn;
        let hJ = () => {},
          SJ = () => {};
        return iJ && (hJ = function(JJ, ZJ, cJ) {
          if (!cJ.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const eJ = pn("request", cJ.recordHeaders),
            sJ = pn("response", cJ.recordHeaders),
            nJ = ls(ZJ.XMLHttpRequest.prototype, "open", (nJ => function(WJ, PJ) {
              let xJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                FJ = arguments.length > 3 ? arguments[3] : void 0,
                iJ = arguments.length > 4 ? arguments[4] : void 0;
              const hJ = this;
              try {
                const nJ = new Request(PJ),
                  xJ = {};
                let FJ, iJ;
                const SJ = {},
                  RJ = hJ.setRequestHeader.bind(hJ);
                hJ.setRequestHeader = (JJ, ZJ) => (SJ[JJ] = ZJ, RJ(JJ, ZJ)), eJ && (xJ.requestHeaders = SJ);
                const CJ = hJ.send.bind(hJ);
                hJ.send = JJ => (In({
                  type: "request",
                  headers: SJ,
                  url: PJ,
                  recordBody: cJ.recordBody
                }) && (xJ.requestBody = An({
                  body: JJ,
                  options: cJ,
                  url: PJ
                })), FJ = ZJ.performance.now(), CJ(JJ));
                const tJ = () => {
                    hJ.removeEventListener("readystatechange", gJ), hJ.removeEventListener("error", tJ), hJ.removeEventListener("abort", tJ), hJ.removeEventListener("timeout", tJ)
                  },
                  gJ = () => {
                    if (hJ.readyState !== hJ.DONE) return;
                    tJ(), iJ = ZJ.performance.now();
                    const eJ = {};
                    hJ.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((JJ => {
                      const ZJ = JJ.split(": "),
                        cJ = ZJ.shift(),
                        sJ = ZJ.join(": ");
                      cJ && (eJ[cJ] = sJ)
                    })), sJ && (xJ.responseHeaders = eJ), In({
                      type: "response",
                      headers: eJ,
                      url: PJ,
                      recordBody: cJ.recordBody
                    }) && (xJ.responseBody = An({
                      body: hJ.response,
                      options: cJ,
                      url: PJ
                    })), wn(ZJ, "xmlhttprequest", nJ.url, FJ, iJ).then((cJ => {
                      JJ({
                        requests: bn(ZJ, {
                          entry: cJ,
                          method: WJ,
                          status: null == hJ ? void 0 : hJ.status,
                          networkRequest: xJ,
                          start: FJ,
                          end: iJ,
                          url: PJ.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                hJ.addEventListener("readystatechange", gJ), hJ.addEventListener("error", tJ), hJ.addEventListener("abort", tJ), hJ.addEventListener("timeout", tJ)
              } catch (JJ) {
                hn.error("Failed to instrument XHR for network capture", JJ)
              }
              nJ.call(hJ, WJ, PJ.toString(), xJ, FJ, iJ)
            }));
          return () => {
            nJ()
          }
        }(xJ, ZJ, sJ), SJ = !0 === sJ.captureFetchSynchronously ? function(JJ, ZJ, cJ) {
          if (!cJ.initiatorTypes.includes("fetch")) return () => {};
          const eJ = pn("request", cJ.recordHeaders),
            sJ = pn("response", cJ.recordHeaders),
            WJ = ls(ZJ, "fetch", (WJ => function(PJ, xJ) {
              let FJ;
              try {
                FJ = new Request(PJ, xJ)
              } catch (JJ) {
                hn.error("Failed to instrument fetch for network capture", JJ);
                try {
                  return Promise.resolve(WJ(PJ, xJ))
                } catch (JJ) {
                  return new Promise(((cJ, eJ) => eJ(JJ)))
                }
              }
              const iJ = {};
              let hJ, SJ;
              const RJ = nJ((function*() {
                  try {
                    const JJ = {};
                    FJ.headers.forEach(((ZJ, cJ) => {
                      JJ[cJ] = ZJ
                    })), eJ && (iJ.requestHeaders = JJ), !Hn(null == xJ ? void 0 : xJ.body) && In({
                      type: "request",
                      headers: JJ,
                      url: PJ,
                      recordBody: cJ.recordBody
                    }) && (iJ.requestBody = yield Gn({
                      r: FJ,
                      options: cJ,
                      url: PJ
                    }))
                  } catch (JJ) {
                    hn.error("Failed to record fetch request for network capture", JJ)
                  }
                }))(),
                CJ = (tJ = nJ((function*(JJ) {
                  try {
                    const ZJ = {};
                    JJ.headers.forEach(((JJ, cJ) => {
                      ZJ[cJ] = JJ
                    })), sJ && (iJ.responseHeaders = ZJ), In({
                      type: "response",
                      headers: ZJ,
                      url: PJ,
                      recordBody: cJ.recordBody
                    }) && (iJ.responseBody = yield dn({
                      r: JJ,
                      options: cJ,
                      url: PJ
                    }))
                  } catch (JJ) {
                    hn.error("Failed to record fetch response for network capture", JJ)
                  }
                })), function(JJ) {
                  return tJ.apply(this, arguments)
                });
              var tJ;
              try {
                hJ = ZJ.performance.now()
              } catch (JJ) {}
              let gJ;
              try {
                gJ = qn(PJ) ? WJ(FJ) : WJ(PJ, xJ)
              } catch (JJ) {
                gJ = new Promise(((cJ, eJ) => eJ(JJ)))
              }
              const pJ = Promise.resolve(gJ).then((JJ => {
                try {
                  SJ = ZJ.performance.now()
                } catch (JJ) {}
                return {
                  status: "fulfilled",
                  response: JJ
                }
              }), (JJ => ({
                status: "rejected",
                error: JJ
              })));
              return nJ((function*() {
                let cJ;
                try {
                  yield RJ;
                  const JJ = yield pJ;
                  if ("rejected" === JJ.status) throw JJ.error;
                  return cJ = JJ.response, yield CJ(cJ), cJ
                } finally {
                  (eJ = cJ, wn(ZJ, "fetch", FJ.url, hJ, SJ).then((cJ => {
                    JJ({
                      requests: bn(ZJ, {
                        entry: cJ,
                        method: FJ.method,
                        status: null == eJ ? void 0 : eJ.status,
                        networkRequest: iJ,
                        start: hJ,
                        end: SJ,
                        url: FJ.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var eJ
              }))()
            }));
          return () => {
            WJ()
          }
        }(xJ, ZJ, sJ) : function(JJ, ZJ, cJ) {
          if (!cJ.initiatorTypes.includes("fetch")) return () => {};
          const eJ = pn("request", cJ.recordHeaders),
            sJ = pn("response", cJ.recordHeaders),
            WJ = ls(ZJ, "fetch", (WJ => function() {
              var PJ = nJ((function*(nJ, PJ) {
                let xJ, FJ;
                try {
                  xJ = new Request(nJ, PJ)
                } catch (JJ) {
                  return hn.error("Failed to instrument fetch for network capture", JJ), WJ(nJ, PJ)
                }
                const iJ = {};
                let hJ, SJ;
                try {
                  try {
                    const JJ = {};
                    xJ.headers.forEach(((ZJ, cJ) => {
                      JJ[cJ] = ZJ
                    })), eJ && (iJ.requestHeaders = JJ), !Hn(null == PJ ? void 0 : PJ.body) && In({
                      type: "request",
                      headers: JJ,
                      url: nJ,
                      recordBody: cJ.recordBody
                    }) && (iJ.requestBody = yield Gn({
                      r: xJ,
                      options: cJ,
                      url: nJ
                    }))
                  } catch (JJ) {
                    hn.error("Failed to record fetch request for network capture", JJ)
                  }
                  hJ = ZJ.performance.now(), FJ = qn(nJ) ? yield WJ(xJ): yield WJ(nJ, PJ), SJ = ZJ.performance.now();
                  try {
                    const JJ = {};
                    FJ.headers.forEach(((ZJ, cJ) => {
                      JJ[cJ] = ZJ
                    })), sJ && (iJ.responseHeaders = JJ), In({
                      type: "response",
                      headers: JJ,
                      url: nJ,
                      recordBody: cJ.recordBody
                    }) && (iJ.responseBody = yield dn({
                      r: FJ,
                      options: cJ,
                      url: nJ
                    }))
                  } catch (JJ) {
                    hn.error("Failed to record fetch response for network capture", JJ)
                  }
                  return FJ
                } finally {
                  wn(ZJ, "fetch", xJ.url, hJ, SJ).then((cJ => {
                    JJ({
                      requests: bn(ZJ, {
                        entry: cJ,
                        method: xJ.method,
                        status: null == FJ ? void 0 : FJ.status,
                        networkRequest: iJ,
                        start: hJ,
                        end: SJ,
                        url: xJ.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(JJ, ZJ) {
                return PJ.apply(this, arguments)
              }
            }()));
          return () => {
            WJ()
          }
        }(xJ, ZJ, sJ)), Yn = () => {
          WJ = !1, null == FJ || FJ(), hJ(), SJ(), Yn = null
        }, Yn
      }
      const On = "$replay_override_sampling",
        Kn = "$replay_override_linked_flag",
        Nn = "$replay_override_url_trigger",
        yn = "$replay_override_event_trigger",
        Dn = "$session_is_sampled",
        Bn = "$session_recording_url_trigger_activated_session",
        rn = "$session_recording_event_trigger_activated_session",
        mn = "$posthog_sr_group_event_trigger_",
        fn = "$posthog_sr_group_url_trigger_",
        Xn = "$sess_rec_flush_size",
        Un = "$sdk_debug_replay_event_trigger_status",
        Tn = "$sdk_debug_replay_linked_flag_trigger_status",
        JW = "$sdk_debug_replay_matched_recording_trigger_groups",
        ZW = "$sdk_debug_replay_pending_trigger_conditions",
        cW = "$sdk_debug_replay_remote_trigger_matching_config",
        eW = "$sdk_debug_replay_trigger_groups_count",
        sW = "$sdk_debug_replay_url_trigger_status",
        nW = "$sdk_debug_rrweb_attached",
        WW = "$sdk_debug_rrweb_start_attempted",
        PW = "$session_recording_start_reason",
        xW = "disabled",
        FW = "sampled",
        iW = "active",
        hW = "buffering",
        SW = "paused",
        RW = "rrweb_error",
        CW = "trigger_activated",
        tW = "trigger_pending",
        gW = "trigger_disabled";

      function pW(JJ, ZJ, cJ, eJ, sJ, nJ) {
        return 0 === ZJ ? gW : (null == JJ ? void 0 : JJ.get_property(cJ ? eJ + cJ : sJ)) === nJ ? CW : tW
      }

      function qW(JJ, ZJ, cJ) {
        return ZJ.some((ZJ => {
          var eJ;
          return "regex" === ZJ.matching && (null !== (eJ = null == cJ ? void 0 : cJ.get(ZJ.url)) && void 0 !== eJ ? eJ : new RegExp(ZJ.url)).test(JJ)
        }))
      }

      function jW(JJ) {
        return JJ.includes("trigger_activated") ? CW : JJ.includes("trigger_pending") ? tW : gW
      }

      function IW(JJ) {
        const ZJ = new Set(JJ);
        switch (ZJ.delete(gW), ZJ.size) {
          case 0:
            return gW;
          case 1:
            return Array.from(ZJ)[0];
          default:
            return tW
        }
      }
      var wW = class {
          constructor(JJ) {
            this.q = JJ
          }
          triggerStatus(JJ) {
            return jW(this.q.map((ZJ => ZJ.triggerStatus(JJ))))
          }
          triggerStatusNoSideEffects(JJ) {
            return jW(this.q.map((ZJ => ZJ.triggerStatusNoSideEffects(JJ))))
          }
          stop() {
            this.q.forEach((JJ => JJ.stop()))
          }
        },
        LW = class {
          constructor(JJ) {
            this.q = JJ
          }
          triggerStatus(JJ) {
            return IW(this.q.map((ZJ => ZJ.triggerStatus(JJ))))
          }
          triggerStatusNoSideEffects(JJ) {
            return IW(this.q.map((ZJ => ZJ.triggerStatusNoSideEffects(JJ))))
          }
          stop() {
            this.q.forEach((JJ => JJ.stop()))
          }
        },
        AW = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return CW
          }
          stop() {}
        };
      const bW = JJ => "sessionRecording" in JJ;
      var EW = class {
          constructor(JJ, ZJ) {
            this._instance = JJ, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = ZJ
          }
          onConfig(JJ) {
            var ZJ, cJ;
            this.j = (bW(JJ) ? hs(JJ.sessionRecording) ? null === (ZJ = JJ.sessionRecording) || void 0 === ZJ ? void 0 : ZJ.urlTriggers : [] : null == JJ ? void 0 : JJ.urlTriggers) || [], this.B = (bW(JJ) ? hs(JJ.sessionRecording) ? null === (cJ = JJ.sessionRecording) || void 0 === cJ ? void 0 : cJ.urlBlocklist : [] : null == JJ ? void 0 : JJ.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const JJ of this.j)
              if ("regex" === JJ.matching && !this.H.has(JJ.url)) try {
                this.H.set(JJ.url, new RegExp(JJ.url))
              } catch (ZJ) {
                Gs.error("Invalid URL trigger regex pattern:", JJ.url, ZJ)
              }
            for (const JJ of this.B)
              if ("regex" === JJ.matching && !this.U.has(JJ.url)) try {
                this.U.set(JJ.url, new RegExp(JJ.url))
              } catch (ZJ) {
                Gs.error("Invalid URL blocklist regex pattern:", JJ.url, ZJ)
              }
          }
          onRemoteConfig(JJ) {
            this.onConfig(JJ)
          }
          Z(JJ) {
            return pW(this._instance, this.j.length, this.V, fn, Bn, JJ)
          }
          triggerStatus(JJ) {
            const ZJ = this.triggerStatusNoSideEffects(JJ);
            return this._instance.register_for_session({
              [sW]: ZJ
            }), ZJ
          }
          triggerStatusNoSideEffects(JJ) {
            return this.Z(JJ)
          }
          isCurrentUrlBlocked() {
            const JJ = ys(this._instance);
            if (!JJ) return !1;
            try {
              return qW(JJ, this.B, this.U)
            } catch (JJ) {
              return !0
            }
          }
          checkUrlBlocklist(JJ, ZJ) {
            const cJ = ys(this._instance);
            if (!cJ) return;
            if (cJ === this.W) return;
            this.W = cJ;
            const eJ = this.urlBlocked,
              sJ = qW(cJ, this.B, this.U);
            eJ && sJ || (sJ && !eJ ? JJ() : !sJ && eJ && ZJ())
          }
          checkUrlTriggerConditions(JJ, ZJ, cJ, eJ) {
            const sJ = ys(this._instance);
            if (!sJ) return;
            if (sJ === this.W) return;
            this.W = sJ;
            const nJ = this.urlBlocked,
              WJ = qW(sJ, this.B, this.U);
            WJ && !nJ ? JJ() : !WJ && nJ && ZJ();
            const PJ = this.Z(eJ) === CW,
              xJ = qW(sJ, this.j, this.H);
            !PJ && xJ && cJ("url", sJ)
          }
          stop() {
            this.W = ""
          }
        },
        HW = class {
          constructor(JJ) {
            this._instance = JJ, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const JJ = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [Tn]: JJ
            }), JJ
          }
          triggerStatusNoSideEffects() {
            let JJ = tW;
            return ts(this.linkedFlag) && (JJ = gW), this.linkedFlagSeen && (JJ = CW), JJ
          }
          onConfig(JJ, ZJ) {
            var cJ;
            if (this.linkedFlag = (bW(JJ) ? hs(JJ.sessionRecording) ? null === (cJ = JJ.sessionRecording) || void 0 === cJ ? void 0 : cJ.linkedFlag : null : null == JJ ? void 0 : JJ.linkedFlag) || null, !ts(this.linkedFlag) && !this.linkedFlagSeen) {
              const JJ = Rs(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                cJ = Rs(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((eJ, sJ) => {
                let nJ = !1;
                if (hs(sJ) && JJ in sJ) {
                  const ZJ = sJ[JJ];
                  nJ = ps(ZJ) ? !0 === ZJ : cJ ? ZJ === cJ : !!ZJ
                }
                const WJ = nJ && !this.linkedFlagSeen;
                this.linkedFlagSeen = nJ, WJ && ZJ(JJ, cJ)
              }))
            }
          }
          onRemoteConfig(JJ, ZJ) {
            this.onConfig(JJ, ZJ)
          }
          stop() {
            this.J()
          }
        },
        aW = class {
          constructor(JJ, ZJ) {
            this._instance = JJ, this.K = [], this.V = ZJ
          }
          onConfig(JJ) {
            var ZJ;
            this.K = (bW(JJ) ? hs(JJ.sessionRecording) ? null === (ZJ = JJ.sessionRecording) || void 0 === ZJ ? void 0 : ZJ.eventTriggers : [] : null == JJ ? void 0 : JJ.eventTriggers) || []
          }
          onRemoteConfig(JJ) {
            this.onConfig(JJ)
          }
          X(JJ) {
            return pW(this._instance, this.K.length, this.V, mn, rn, JJ)
          }
          triggerStatus(JJ) {
            const ZJ = this.triggerStatusNoSideEffects(JJ);
            return this._instance.register_for_session({
              [Un]: ZJ
            }), ZJ
          }
          triggerStatusNoSideEffects(JJ) {
            return this.X(JJ)
          }
          checkEventTriggerConditions(JJ, ZJ, cJ) {
            if (0 === this.K.length) return;
            const eJ = this.X(cJ) === CW,
              sJ = this.K.includes(JJ);
            !eJ && sJ && ZJ("event", JJ)
          }
          stop() {}
        },
        vW = class {
          constructor(JJ, ZJ, cJ) {
            if (this._instance = JJ, this.group = ZJ, this.Y = new EW(JJ, ZJ.id), this.tt = new aW(JJ, ZJ.id), this.et = new HW(JJ), ZJ.conditions.events && ZJ.conditions.events.length > 0 || ZJ.conditions.urls && ZJ.conditions.urls.length > 0 || ZJ.conditions.flag) {
              const JJ = (ZJ.conditions.events || []).map((JJ => JJ.name)),
                eJ = {
                  urlTriggers: ZJ.conditions.urls || [],
                  eventTriggers: JJ,
                  linkedFlag: ZJ.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(eJ), this.tt.onConfig(eJ), this.et.onConfig(eJ, cJ);
              const sJ = [this.tt, this.Y, this.et];
              this.nt = "any" === ZJ.conditions.matchType ? new wW(sJ) : new LW(sJ)
            } else this.nt = new AW
          }
          triggerStatus(JJ) {
            return this.nt.triggerStatus(JJ)
          }
          triggerStatusNoSideEffects(JJ) {
            return this.nt.triggerStatusNoSideEffects(JJ)
          }
          getPendingTriggerConditions(JJ) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(JJ) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(JJ)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(JJ)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((JJ => {
              let {
                status: ZJ
              } = JJ;
              return ZJ === tW
            })).map((JJ => {
              let {
                label: ZJ
              } = JJ;
              return ZJ
            }))
          }
          checkEventTriggerConditions(JJ, ZJ, cJ) {
            this.tt.checkEventTriggerConditions(JJ, ZJ, cJ)
          }
          checkUrlTriggerConditions(JJ, ZJ, cJ, eJ) {
            this.Y.checkUrlTriggerConditions(JJ, ZJ, cJ, eJ)
          }
          activateTrigger(JJ, ZJ) {
            var cJ;
            const eJ = "url" === JJ ? fn + this.group.id : mn + this.group.id;
            null === (cJ = this._instance.persistence) || void 0 === cJ || cJ.register({
              [eJ]: ZJ
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function zW(JJ) {
        if (JJ.rrwebError) return RW;
        if (!JJ.receivedFlags) return hW;
        if (!JJ.isRecordingEnabled) return xW;
        if (JJ.urlTriggerMatching.urlBlocked) return SW;
        const ZJ = !0 === JJ.isSampled,
          cJ = new wW([JJ.eventTriggerMatching, JJ.urlTriggerMatching, JJ.linkedFlagMatching]).triggerStatus(JJ.sessionId);
        return ZJ ? FW : "trigger_activated" === cJ ? iW : "trigger_pending" === cJ ? hW : !1 === JJ.isSampled ? xW : iW
      }

      function QW(JJ) {
        if (JJ.rrwebError) return RW;
        if (!JJ.receivedFlags) return hW;
        if (!JJ.isRecordingEnabled) return xW;
        if (JJ.urlTriggerMatching.urlBlocked) return SW;
        const ZJ = new LW([JJ.eventTriggerMatching, JJ.urlTriggerMatching, JJ.linkedFlagMatching]).triggerStatus(JJ.sessionId),
          cJ = ZJ !== gW,
          eJ = ps(JJ.isSampled);
        return cJ && "trigger_pending" === ZJ ? hW : cJ && "trigger_disabled" === ZJ || eJ && !JJ.isSampled ? xW : !0 === JJ.isSampled ? FW : iW
      }

      function VW() {
        const JJ = [];
        return function(ZJ, cJ) {
          if (hs(cJ) || Fs(cJ)) {
            for (; JJ.length > 0 && JJ[JJ.length - 1] !== this;) JJ.pop();
            return JJ.includes(cJ) ? "[Circular]" : (JJ.push(cJ), cJ)
          }
          return cJ
        }
      }

      function GW(JJ) {
        try {
          const ZJ = JSON.stringify(JJ, VW());
          return ZJ ? new Blob([ZJ]).size : 0
        } catch (JJ) {
          return -1
        }
      }

      function kW(JJ) {
        if (Cs(JJ)) return 4;
        if (Ss(JJ)) return 0;
        switch (typeof JJ) {
          case "string":
            return JJ.length + 2;
          case "number":
            return String(JJ).length;
          case "boolean":
            return JJ ? 4 : 5;
          case "object": {
            if (Fs(JJ)) {
              let ZJ = 2;
              for (let cJ = 0; JJ.length > cJ; cJ++) {
                cJ > 0 && (ZJ += 1);
                const eJ = JJ[cJ];
                ZJ += Ss(eJ) || Cs(eJ) ? 4 : kW(eJ)
              }
              return ZJ
            }
            const ZJ = JJ;
            let cJ = 2,
              eJ = !0;
            for (const JJ in ZJ) {
              if (!{}.hasOwnProperty.call(ZJ, JJ)) continue;
              const sJ = ZJ[JJ];
              Ss(sJ) || (eJ || (cJ += 1), eJ = !1, cJ += JJ.length + 3 + kW(sJ))
            }
            return cJ
          }
          default:
            return 0
        }
      }

      function dW(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (JJ.size >= ZJ && JJ.data.length > 1) {
          const ZJ = Math.floor(JJ.data.length / 2),
            cJ = JJ.sizes.slice(0, ZJ),
            eJ = JJ.sizes.slice(ZJ);
          return [dW({
            size: cJ.reduce(((JJ, ZJ) => JJ + ZJ), 0),
            data: JJ.data.slice(0, ZJ),
            sizes: cJ,
            sessionId: JJ.sessionId,
            windowId: JJ.windowId
          }), dW({
            size: eJ.reduce(((JJ, ZJ) => JJ + ZJ), 0),
            data: JJ.data.slice(ZJ),
            sizes: eJ,
            sessionId: JJ.sessionId,
            windowId: JJ.windowId
          })].flatMap((JJ => JJ))
        }
        return [JJ]
      }
      var MW = Uint8Array,
        YW = Uint16Array,
        uW = Uint32Array,
        OW = new MW([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        KW = new MW([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        lW = new MW([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        NW = function(JJ, ZJ) {
          for (var cJ = new YW(31), eJ = 0; 31 > eJ; ++eJ) cJ[eJ] = ZJ += 1 << JJ[eJ - 1];
          var sJ = new uW(cJ[30]);
          for (eJ = 1; 30 > eJ; ++eJ)
            for (var nJ = cJ[eJ]; cJ[eJ + 1] > nJ; ++nJ) sJ[nJ] = nJ - cJ[eJ] << 5 | eJ;
          return [cJ, sJ]
        },
        yW = NW(OW, 2),
        DW = yW[1];
      yW[0][28] = 258, DW[258] = 28;
      for (var BW = NW(KW, 0)[1], rW = new YW(32768), mW = 0; 32768 > mW; ++mW) {
        var fW = (43690 & mW) >>> 1 | (21845 & mW) << 1;
        rW[mW] = ((65280 & (fW = (61680 & (fW = (52428 & fW) >>> 2 | (13107 & fW) << 2)) >>> 4 | (3855 & fW) << 4)) >>> 8 | (255 & fW) << 8) >>> 1
      }
      var XW = function(JJ, ZJ, cJ) {
          for (var eJ = JJ.length, sJ = 0, nJ = new YW(ZJ); eJ > sJ; ++sJ) ++nJ[JJ[sJ] - 1];
          var WJ, PJ = new YW(ZJ);
          for (sJ = 0; ZJ > sJ; ++sJ) PJ[sJ] = PJ[sJ - 1] + nJ[sJ - 1] << 1;
          if (cJ) {
            WJ = new YW(1 << ZJ);
            var xJ = 15 - ZJ;
            for (sJ = 0; eJ > sJ; ++sJ)
              if (JJ[sJ])
                for (var FJ = sJ << 4 | JJ[sJ], iJ = ZJ - JJ[sJ], hJ = PJ[JJ[sJ] - 1]++ << iJ, SJ = hJ | (1 << iJ) - 1; SJ >= hJ; ++hJ) WJ[rW[hJ] >>> xJ] = FJ
          } else
            for (WJ = new YW(eJ), sJ = 0; eJ > sJ; ++sJ) WJ[sJ] = rW[PJ[JJ[sJ] - 1]++] >>> 15 - JJ[sJ];
          return WJ
        },
        UW = new MW(288);
      for (mW = 0; 144 > mW; ++mW) UW[mW] = 8;
      for (mW = 144; 256 > mW; ++mW) UW[mW] = 9;
      for (mW = 256; 280 > mW; ++mW) UW[mW] = 7;
      for (mW = 280; 288 > mW; ++mW) UW[mW] = 8;
      var TW = new MW(32);
      for (mW = 0; 32 > mW; ++mW) TW[mW] = 5;
      var oW = XW(UW, 9, 0),
        JP = XW(TW, 5, 0),
        ZP = function(JJ) {
          return (JJ / 8 | 0) + (7 & JJ && 1)
        },
        cP = function(JJ, ZJ, cJ) {
          (null == ZJ || 0 > ZJ) && (ZJ = 0), (null == cJ || cJ > JJ.length) && (cJ = JJ.length);
          var eJ = new(JJ instanceof YW ? YW : JJ instanceof uW ? uW : MW)(cJ - ZJ);
          return eJ.set(JJ.subarray(ZJ, cJ)), eJ
        },
        eP = function(JJ, ZJ, cJ) {
          var eJ = ZJ / 8 | 0;
          JJ[eJ] |= cJ <<= 7 & ZJ, JJ[eJ + 1] |= cJ >>> 8
        },
        sP = function(JJ, ZJ, cJ) {
          var eJ = ZJ / 8 | 0;
          JJ[eJ] |= cJ <<= 7 & ZJ, JJ[eJ + 1] |= cJ >>> 8, JJ[eJ + 2] |= cJ >>> 16
        },
        nP = function(JJ, ZJ) {
          for (var cJ = [], eJ = 0; JJ.length > eJ; ++eJ) JJ[eJ] && cJ.push({
            s: eJ,
            f: JJ[eJ]
          });
          var sJ = cJ.length,
            nJ = cJ.slice();
          if (!sJ) return [new MW(0), 0];
          if (1 == sJ) {
            var WJ = new MW(cJ[0].s + 1);
            return WJ[cJ[0].s] = 1, [WJ, 1]
          }
          cJ.sort((function(JJ, ZJ) {
            return JJ.f - ZJ.f
          })), cJ.push({
            s: -1,
            f: 25001
          });
          var PJ = cJ[0],
            xJ = cJ[1],
            FJ = 0,
            iJ = 1,
            hJ = 2;
          for (cJ[0] = {
              s: -1,
              f: PJ.f + xJ.f,
              l: PJ,
              r: xJ
            }; iJ != sJ - 1;) PJ = cJ[cJ[hJ].f > cJ[FJ].f ? FJ++ : hJ++], xJ = cJ[FJ != iJ && cJ[hJ].f > cJ[FJ].f ? FJ++ : hJ++], cJ[iJ++] = {
            s: -1,
            f: PJ.f + xJ.f,
            l: PJ,
            r: xJ
          };
          var SJ = nJ[0].s;
          for (eJ = 1; sJ > eJ; ++eJ) nJ[eJ].s > SJ && (SJ = nJ[eJ].s);
          var RJ = new YW(SJ + 1),
            CJ = WP(cJ[iJ - 1], RJ, 0);
          if (CJ > ZJ) {
            eJ = 0;
            var tJ = 0,
              gJ = CJ - ZJ,
              pJ = 1 << gJ;
            for (nJ.sort((function(JJ, ZJ) {
                return RJ[ZJ.s] - RJ[JJ.s] || JJ.f - ZJ.f
              })); sJ > eJ; ++eJ) {
              var qJ = nJ[eJ].s;
              if (ZJ >= RJ[qJ]) break;
              tJ += pJ - (1 << CJ - RJ[qJ]), RJ[qJ] = ZJ
            }
            for (tJ >>>= gJ; tJ > 0;) {
              var jJ = nJ[eJ].s;
              ZJ > RJ[jJ] ? tJ -= 1 << ZJ - RJ[jJ]++ - 1 : ++eJ
            }
            for (; eJ >= 0 && tJ; --eJ) {
              var IJ = nJ[eJ].s;
              RJ[IJ] == ZJ && (--RJ[IJ], ++tJ)
            }
            CJ = ZJ
          }
          return [new MW(RJ), CJ]
        },
        WP = function(JJ, ZJ, cJ) {
          return -1 == JJ.s ? Math.max(WP(JJ.l, ZJ, cJ + 1), WP(JJ.r, ZJ, cJ + 1)) : ZJ[JJ.s] = cJ
        },
        PP = function(JJ) {
          for (var ZJ = JJ.length; ZJ && !JJ[--ZJ];);
          for (var cJ = new YW(++ZJ), eJ = 0, sJ = JJ[0], nJ = 1, WJ = function(JJ) {
              cJ[eJ++] = JJ
            }, PJ = 1; ZJ >= PJ; ++PJ)
            if (JJ[PJ] == sJ && PJ != ZJ) ++nJ;
            else {
              if (!sJ && nJ > 2) {
                for (; nJ > 138; nJ -= 138) WJ(32754);
                nJ > 2 && (WJ(nJ > 10 ? nJ - 11 << 5 | 28690 : nJ - 3 << 5 | 12305), nJ = 0)
              } else if (nJ > 3) {
                for (WJ(sJ), --nJ; nJ > 6; nJ -= 6) WJ(8304);
                nJ > 2 && (WJ(nJ - 3 << 5 | 8208), nJ = 0)
              }
              for (; nJ--;) WJ(sJ);
              nJ = 1, sJ = JJ[PJ]
            } return [cJ.subarray(0, eJ), ZJ]
        },
        xP = function(JJ, ZJ) {
          for (var cJ = 0, eJ = 0; ZJ.length > eJ; ++eJ) cJ += JJ[eJ] * ZJ[eJ];
          return cJ
        },
        FP = function(JJ, ZJ, cJ) {
          var eJ = cJ.length,
            sJ = ZP(ZJ + 2);
          JJ[sJ] = 255 & eJ, JJ[sJ + 1] = eJ >>> 8, JJ[sJ + 2] = 255 ^ JJ[sJ], JJ[sJ + 3] = 255 ^ JJ[sJ + 1];
          for (var nJ = 0; eJ > nJ; ++nJ) JJ[sJ + nJ + 4] = cJ[nJ];
          return 8 * (sJ + 4 + eJ)
        },
        iP = function(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ) {
          eP(ZJ, iJ++, cJ), ++sJ[256];
          for (var hJ = nP(sJ, 15), SJ = hJ[0], RJ = hJ[1], CJ = nP(nJ, 15), tJ = CJ[0], gJ = CJ[1], pJ = PP(SJ), qJ = pJ[0], jJ = pJ[1], IJ = PP(tJ), wJ = IJ[0], LJ = IJ[1], AJ = new YW(19), bJ = 0; qJ.length > bJ; ++bJ) AJ[31 & qJ[bJ]]++;
          for (bJ = 0; wJ.length > bJ; ++bJ) AJ[31 & wJ[bJ]]++;
          for (var EJ = nP(AJ, 7), HJ = EJ[0], aJ = EJ[1], vJ = 19; vJ > 4 && !HJ[lW[vJ - 1]]; --vJ);
          var zJ, QJ, VJ, GJ, kJ = FJ + 5 << 3,
            dJ = xP(sJ, UW) + xP(nJ, TW) + WJ,
            MJ = xP(sJ, SJ) + xP(nJ, tJ) + WJ + 14 + 3 * vJ + xP(AJ, HJ) + (2 * AJ[16] + 3 * AJ[17] + 7 * AJ[18]);
          if (dJ >= kJ && MJ >= kJ) return FP(ZJ, iJ, JJ.subarray(xJ, xJ + FJ));
          if (eP(ZJ, iJ, 1 + (dJ > MJ)), iJ += 2, dJ > MJ) {
            zJ = XW(SJ, RJ, 0), QJ = SJ, VJ = XW(tJ, gJ, 0), GJ = tJ;
            var YJ = XW(HJ, aJ, 0);
            for (eP(ZJ, iJ, jJ - 257), eP(ZJ, iJ + 5, LJ - 1), eP(ZJ, iJ + 10, vJ - 4), iJ += 14, bJ = 0; vJ > bJ; ++bJ) eP(ZJ, iJ + 3 * bJ, HJ[lW[bJ]]);
            iJ += 3 * vJ;
            for (var uJ = [qJ, wJ], OJ = 0; 2 > OJ; ++OJ) {
              var KJ = uJ[OJ];
              for (bJ = 0; KJ.length > bJ; ++bJ) eP(ZJ, iJ, YJ[lJ = 31 & KJ[bJ]]), iJ += HJ[lJ], lJ > 15 && (eP(ZJ, iJ, KJ[bJ] >>> 5 & 127), iJ += KJ[bJ] >>> 12)
            }
          } else zJ = oW, QJ = UW, VJ = JP, GJ = TW;
          for (bJ = 0; PJ > bJ; ++bJ)
            if (eJ[bJ] > 255) {
              var lJ;
              sP(ZJ, iJ, zJ[257 + (lJ = eJ[bJ] >>> 18 & 31)]), iJ += QJ[lJ + 257], lJ > 7 && (eP(ZJ, iJ, eJ[bJ] >>> 23 & 31), iJ += OW[lJ]);
              var NJ = 31 & eJ[bJ];
              sP(ZJ, iJ, VJ[NJ]), iJ += GJ[NJ], NJ > 3 && (sP(ZJ, iJ, eJ[bJ] >>> 5 & 8191), iJ += KW[NJ])
            } else sP(ZJ, iJ, zJ[eJ[bJ]]), iJ += QJ[eJ[bJ]];
          return sP(ZJ, iJ, zJ[256]), iJ + QJ[256]
        },
        hP = new uW([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        SP = (new MW(0), function() {
          for (var JJ = new uW(256), ZJ = 0; 256 > ZJ; ++ZJ) {
            for (var cJ = ZJ, eJ = 9; --eJ;) cJ = (1 & cJ && 3988292384) ^ cJ >>> 1;
            JJ[ZJ] = cJ
          }
          return JJ
        }()),
        RP = function(JJ, ZJ, cJ) {
          for (; cJ; ++ZJ) JJ[ZJ] = cJ, cJ >>>= 8
        };

      function CP(JJ, ZJ) {
        var cJ = "";
        if (!ZJ && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(JJ);
        for (var eJ = 0; JJ.length > eJ;) {
          var sJ = JJ[eJ++];
          128 > sJ || ZJ ? cJ += String.fromCharCode(sJ) : 224 > sJ ? cJ += String.fromCharCode((31 & sJ) << 6 | 63 & JJ[eJ++]) : 240 > sJ ? cJ += String.fromCharCode((15 & sJ) << 12 | (63 & JJ[eJ++]) << 6 | 63 & JJ[eJ++]) : (sJ = ((15 & sJ) << 18 | (63 & JJ[eJ++]) << 12 | (63 & JJ[eJ++]) << 6 | 63 & JJ[eJ++]) - 65536, cJ += String.fromCharCode(55296 | sJ >> 10, 56320 | 1023 & sJ))
        }
        return cJ
      }
      var tP = class {
        constructor(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var cJ, eJ, sJ, nJ;
          this._rrweb = JJ, this.it = ZJ, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const JJ = Date.now(),
              ZJ = JJ - this.ot;
            ZJ > 0 ? (this.ct = Math.min(this.dt, this.ct + ZJ / 1e3 * this.ht), this.ot = JJ) : this.ot = JJ
          }, this.ft = JJ => {
            if (!this.rt[JJ]) {
              var ZJ, cJ;
              this.rt[JJ] = !0;
              const eJ = this.vt(JJ);
              null === (ZJ = (cJ = this.it).onBlockedNode) || void 0 === ZJ || ZJ.call(cJ, JJ, eJ)
            }
          }, this.yt = JJ => {
            const ZJ = this.vt(JJ);
            if ("svg" !== (null == ZJ ? void 0 : ZJ.nodeName) && ZJ instanceof Element) {
              const JJ = ZJ.closest("svg");
              if (JJ) return [this._rrweb.mirror.getId(JJ), JJ]
            }
            return [JJ, ZJ]
          }, this.vt = JJ => this._rrweb.mirror.weJ(JJ), this.bt = JJ => {
            var ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ;
            return (null !== (ZJ = null === (cJ = JJ.removes) || void 0 === cJ ? void 0 : cJ.length) && void 0 !== ZJ ? ZJ : 0) + (null !== (eJ = null === (sJ = JJ.attributes) || void 0 === sJ ? void 0 : sJ.length) && void 0 !== eJ ? eJ : 0) + (null !== (nJ = null === (WJ = JJ.texts) || void 0 === WJ ? void 0 : WJ.length) && void 0 !== nJ ? nJ : 0) + (null !== (PJ = null === (xJ = JJ.adds) || void 0 === xJ ? void 0 : xJ.length) && void 0 !== PJ ? PJ : 0)
          }, this.throttleMutations = JJ => {
            if (3 !== JJ.type || 0 !== JJ.data.source) return JJ;
            const ZJ = JJ.data,
              cJ = this.bt(ZJ);
            if (ZJ.attributes) {
              const JJ = ZJ.attributes.length;
              ZJ.attributes = ZJ.attributes.filter((JJ => {
                const [ZJ] = this.yt(JJ.id);
                return !this.wt.consumeRateLimit(ZJ) && JJ
              }));
              const cJ = JJ - ZJ.attributes.length;
              var eJ, sJ;
              cJ > 0 && (null === (eJ = (sJ = this.it).onDroppedAttributeMutations) || void 0 === eJ || eJ.call(sJ, cJ))
            }
            const nJ = this.bt(ZJ);
            if (0 === nJ && cJ !== nJ) return;
            if (this.kt) return JJ;
            this.ut();
            const WJ = kW(JJ);
            var PJ, xJ;
            return WJ > this.ct ? (null === (PJ = (xJ = this.it).onDroppedOversizedMutation) || void 0 === PJ || PJ.call(xJ, WJ), void this._t()) : (this.ct -= WJ, JJ)
          }, this._t = () => {
            if (this.St) return;
            const JJ = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var JJ, ZJ;
              this.St = void 0, this.st = Date.now(), null === (JJ = (ZJ = this.it).requestFullSnapshot) || void 0 === JJ || JJ.call(ZJ)
            }), JJ)
          }, this.wt = new ws({
            bucketSize: null !== (cJ = this.it.bucketSize) && void 0 !== cJ ? cJ : 100,
            refillRate: null !== (eJ = this.it.refillRate) && void 0 !== eJ ? eJ : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: Gs
          }), this.dt = null !== (sJ = this.it.bytesBucketSize) && void 0 !== sJ ? sJ : 0, this.ht = null !== (nJ = this.it.bytesRefillRate) && void 0 !== nJ ? nJ : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const WJ = this.it.resyncIntervalMs;
          this.xt = gs(WJ) && Number.isFinite(WJ) && WJ > 0 ? WJ : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(JJ) {
        return 0 > JJ ? Math.ceil(JJ) : Math.floor(JJ)
      }), Number.isInteger || (Number.isInteger = function(JJ) {
        return gs(JJ) && isFinite(JJ) && Math.floor(JJ) === JJ
      }), oe && !Ss(oe.crypto) && crypto;
      let gP = null;
      const pP = {
        At() {
          if (!Cs(gP)) return gP;
          if (gP = !0, Ss(oe)) gP = !1;
          else try {
            const JJ = "__support__";
            pP.$t(JJ, "xyz"), '"xyz"' !== pP.Ot(JJ) && (gP = !1), pP.Pt(JJ)
          } catch (JJ) {
            gP = !1
          }
          return gP
        },
        Lt(JJ) {
          Gs.error("sessionStorage error: ", JJ)
        },
        Ot(JJ) {
          try {
            return null == oe ? void 0 : oe.sessionStorage.getItem(JJ)
          } catch (JJ) {
            pP.Lt(JJ)
          }
          return null
        },
        Dt(JJ) {
          try {
            return JSON.parse(pP.Ot(JJ)) || null
          } catch (JJ) {}
          return null
        },
        $t(JJ, ZJ) {
          try {
            return null == oe || oe.sessionStorage.setItem(JJ, JSON.stringify(ZJ)), !0
          } catch (JJ) {
            pP.Lt(JJ)
          }
          return !1
        },
        Pt(JJ) {
          try {
            null == oe || oe.sessionStorage.removeItem(JJ)
          } catch (JJ) {
            pP.Lt(JJ)
          }
        }
      };
      Qs.DEBUG = !1, Qs.LIB_VERSION = "1.438.7", Qs.LIB_NAME = "web";
      var qP = Qs,
        jP = class {
          constructor(JJ) {
            if (!JJ.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = JJ.get_property.bind(JJ), this.Nt = JJ.persistence.set_property.bind(JJ.persistence)
          }
          trackSize(JJ, ZJ) {
            this.Nt(Xn, {
              sessionId: JJ,
              size: this.currentTrackedSize(JJ) + ZJ
            })
          }
          currentTrackedSize(JJ) {
            const ZJ = this.Ft(Xn);
            return hs(cJ = ZJ) && Rs(cJ.sessionId) && gs(cJ.size) && ZJ.sessionId === JJ ? ZJ.size : 0;
            var cJ
          }
        };

      function IP(JJ, ZJ) {
        return function(JJ) {
          let ZJ = 0;
          for (let cJ = 0; JJ.length > cJ; cJ++) ZJ = (ZJ << 5) - ZJ + JJ.charCodeAt(cJ), ZJ |= 0;
          return Math.abs(ZJ)
        }(JJ) % 100 < Is(100 * ZJ, 0, 100, Gs)
      }
      const wP = (JJ, ZJ) => {
          if (!(JJ => {
              try {
                new RegExp(JJ)
              } catch (JJ) {
                return !1
              }
              return !0
            })(ZJ)) return !1;
          try {
            return new RegExp(ZJ).test(JJ)
          } catch (JJ) {
            return !1
          }
        },
        LP = JJ => JJ.toLowerCase(),
        AP = {
          exact: (JJ, ZJ) => ZJ.some((ZJ => JJ.some((JJ => ZJ === JJ)))),
          is_not: (JJ, ZJ) => ZJ.every((ZJ => JJ.every((JJ => ZJ !== JJ)))),
          regex: (JJ, ZJ) => ZJ.some((ZJ => JJ.some((JJ => wP(ZJ, JJ))))),
          not_regex: (JJ, ZJ) => ZJ.every((ZJ => JJ.every((JJ => !wP(ZJ, JJ))))),
          icontains: (JJ, ZJ) => ZJ.map(LP).some((ZJ => JJ.map(LP).some((JJ => ZJ.includes(JJ))))),
          not_icontains: (JJ, ZJ) => ZJ.map(LP).every((ZJ => JJ.map(LP).every((JJ => !ZJ.includes(JJ))))),
          gt: (JJ, ZJ) => ZJ.some((ZJ => {
            const cJ = parseFloat(ZJ);
            return !isNaN(cJ) && JJ.some((JJ => cJ > parseFloat(JJ)))
          })),
          lt: (JJ, ZJ) => ZJ.some((ZJ => {
            const cJ = parseFloat(ZJ);
            return !isNaN(cJ) && JJ.some((JJ => cJ < parseFloat(JJ)))
          }))
        },
        bP = new Set(["is_not", "not_icontains", "not_regex"]);

      function EP(JJ, ZJ, cJ) {
        return !JJ || 0 === JJ.length || JJ.every((JJ => {
          const eJ = "person" === JJ.type ? cJ : ZJ,
            sJ = null == eJ ? void 0 : eJ[JJ.key],
            nJ = JJ.operator || "exact";
          if (Ss(sJ) || Cs(sJ)) return bP.has(nJ);
          const WJ = AP[nJ];
          return !!WJ && !Ss(JJ.value) && !Cs(JJ.value) && WJ(Fs(JJ.value) ? JJ.value.map(String) : [String(JJ.value)], Fs(sJ) ? sJ.map(String) : [String(sJ)])
        }))
      }
      const HP = ks("[SessionRecording]");

      function aP(JJ, ZJ) {
        return ZJ ? JJ : "!" + JJ
      }

      function vP(JJ, ZJ) {
        return JJ === ZJ || JJ !== "!" + ZJ && null
      }
      var zP = class {
          constructor(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
            this._instance = JJ, this.Y = ZJ, this.tt = cJ, this.et = eJ, this.qt = sJ, this.jt = nJ, this.Bt = WJ, this.zt = null, this.Ht = QW
          }
          onRemoteConfig(JJ) {
            this.zt = gs(JJ.sampleRate) ? JJ.sampleRate : null, "any" === JJ.triggerMatchType ? (this.Ut = new wW([this.tt, this.Y]), this.Ht = zW) : (this.Ut = new LW([this.tt, this.Y]), this.Ht = QW), this._instance.register_for_session({
              [cW]: JJ.triggerMatchType
            }), this.Y.onConfig(JJ), this.tt.onConfig(JJ), this.et.onConfig(JJ, ((JJ, ZJ) => {
              this.qt("linked_flag_matched", {
                flag: JJ,
                variant: ZJ
              }), this.Bt()
            }))
          }
          getStatus(JJ) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: JJ.isSampled,
              rrwebError: JJ.rrwebError,
              urlTriggerMatching: JJ.urlTriggerMatching,
              eventTriggerMatching: JJ.eventTriggerMatching,
              linkedFlagMatching: JJ.linkedFlagMatching,
              sessionId: JJ.sessionId
            })
          }
          getMinimumDuration(JJ) {
            const ZJ = this._instance.get_property("$session_recording_remote_config"),
              cJ = null == ZJ ? void 0 : ZJ.minimumDurationMilliseconds;
            return gs(cJ) ? cJ : null
          }
          checkUrlTriggers(JJ, ZJ, cJ, eJ) {
            this.Y.checkUrlTriggerConditions(ZJ, cJ, eJ, JJ)
          }
          setupEventTriggerListeners(JJ, ZJ, cJ) {
            if (0 !== this.tt.K.length && ts(this.Wt)) return this.Wt = JJ((JJ => {
              try {
                this.tt.checkEventTriggerConditions(JJ.event, cJ, ZJ)
              } catch (JJ) {
                HP.error("Could not activate event trigger", JJ)
              }
            })), this.Wt
          }
          makeSamplingDecisions(JJ) {
            var ZJ;
            const cJ = this.zt;
            var eJ, sJ;
            if (!gs(cJ)) return null === (eJ = this._instance.persistence) || void 0 === eJ || eJ.unregister("$session_is_sampled"), void(null === (sJ = this._instance.persistence) || void 0 === sJ || sJ.unregister("$replay_sample_rate"));
            const nJ = this._instance.get_property(Dn),
              WJ = this._instance.get_property("$replay_sample_rate"),
              PJ = vP(nJ, JJ),
              xJ = gs(WJ) && WJ !== cJ,
              FJ = Ss(WJ) && nJ === JJ,
              iJ = xJ || FJ || !ps(PJ),
              hJ = iJ ? IP(JJ, cJ) : PJ;
            iJ && (hJ ? this.qt("sampled") : HP.warn(`Sample rate (${cJ}) has determined that this sessionId (${JJ}) will not be sent to the server.`)), null === (ZJ = this._instance.persistence) || void 0 === ZJ || ZJ.register({
              $session_is_sampled: aP(JJ, hJ),
              $replay_sample_rate: Cs(WJ) && nJ === JJ ? null : cJ
            })
          }
          ensureSamplingDecision(JJ) {
            if (!gs(this.zt)) return;
            const ZJ = this._instance.get_property(Dn);
            ps(vP(ZJ, JJ)) || this.makeSamplingDecisions(JJ)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var JJ, ZJ, cJ, eJ, sJ;
            null === (JJ = this._instance.persistence) || void 0 === JJ || JJ.unregister("$session_recording_event_trigger_activated_session"), null === (ZJ = this._instance.persistence) || void 0 === ZJ || ZJ.unregister("$session_recording_url_trigger_activated_session"), null === (cJ = this._instance.persistence) || void 0 === cJ || cJ.unregister("$session_is_sampled"), null === (eJ = this._instance.persistence) || void 0 === eJ || eJ.unregister("$replay_sample_rate"), null === (sJ = this._instance.persistence) || void 0 === sJ || sJ.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(JJ) {}
          hasPendingTriggers(JJ) {
            var ZJ;
            return (null === (ZJ = this.Ut) || void 0 === ZJ ? void 0 : ZJ.triggerStatus(JJ)) === tW
          }
          getPendingTriggerConditions(JJ) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(JJ)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(JJ)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((JJ => {
              let {
                status: ZJ
              } = JJ;
              return ZJ === tW
            })).map((JJ => {
              let {
                label: ZJ
              } = JJ;
              return ZJ
            }))
          }
          stop() {
            var JJ;
            null === (JJ = this.Wt) || void 0 === JJ || JJ.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        QP = class {
          constructor(JJ, ZJ, cJ, eJ, sJ) {
            this._instance = JJ, this.Y = ZJ, this.qt = cJ, this.Vt = eJ, this.Bt = sJ, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(JJ) {
            JJ.triggerGroups && 0 !== JJ.triggerGroups.length ? (this.Jt(JJ.triggerGroups), this._instance.register_for_session({
              [cW]: "v2_trigger_groups",
              [eW]: JJ.triggerGroups.length
            }), this.Y.onConfig(JJ)) : HP.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(JJ) {
            return function(JJ) {
              if (JJ.rrwebError) return RW;
              if (!JJ.receivedFlags) return hW;
              if (!JJ.isRecordingEnabled) return xW;
              if (JJ.urlTriggerMatching.urlBlocked) return SW;
              const ZJ = JJ.triggerGroupMatchers,
                cJ = JJ.triggerGroupSamplingResults;
              if (0 === ZJ.length) return xW;
              let eJ = !1,
                sJ = !1;
              for (const nJ of ZJ) {
                const ZJ = nJ.triggerStatus(JJ.sessionId);
                if ("trigger_activated" === ZJ) {
                  const JJ = nJ.group.id,
                    ZJ = cJ.get(JJ);
                  Ss(ZJ) ? Gs.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: JJ
                  }) : !0 === ZJ && (sJ = !0)
                } else "trigger_pending" === ZJ && (eJ = !0)
              }
              return sJ ? FW : eJ ? hW : xW
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: JJ.isSampled,
              rrwebError: JJ.rrwebError,
              urlTriggerMatching: JJ.urlTriggerMatching,
              eventTriggerMatching: JJ.eventTriggerMatching,
              linkedFlagMatching: JJ.linkedFlagMatching,
              sessionId: JJ.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(JJ.sessionId)
            })
          }
          getMinimumDuration(JJ) {
            let ZJ = null;
            for (const cJ of this.Gt)
              if ("trigger_activated" === cJ.triggerStatus(JJ)) {
                const JJ = cJ.group.minDurationMs;
                gs(JJ) && (Cs(ZJ) || ZJ > JJ) && (ZJ = JJ)
              } return ZJ
          }
          checkUrlTriggers(JJ, ZJ, cJ, eJ) {
            this.Y.checkUrlBlocklist(ZJ, cJ);
            for (const sJ of this.Gt) sJ.checkUrlTriggerConditions(ZJ, cJ, (ZJ => {
              this.Kt(sJ, void 0) && (sJ.activateTrigger(ZJ, JJ), this.updateActiveTriggers(JJ), this.Bt(ZJ))
            }), JJ)
          }
          setupEventTriggerListeners(JJ, ZJ, cJ) {
            return this.Wt = JJ((JJ => {
              var cJ;
              if (this.Zt) return HP.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (cJ = this.Wt) || void 0 === cJ || cJ.call(this), void(this.Wt = void 0);
              try {
                for (const cJ of this.Gt) cJ.checkEventTriggerConditions(JJ.event, (eJ => {
                  if (!this.Kt(cJ, JJ.properties)) return;
                  const sJ = (cJ.group.conditions.events || []).filter((ZJ => ZJ.name === JJ.event)),
                    nJ = this._instance.get_property(Ds);
                  sJ.some((ZJ => !ZJ.properties || 0 === ZJ.properties.length || EP(ZJ.properties, JJ.properties, nJ))) && (cJ.activateTrigger(eJ, ZJ), this.updateActiveTriggers(ZJ), this.Bt(eJ))
                }), ZJ)
              } catch (JJ) {
                HP.error("Could not activate event trigger for trigger groups", JJ)
              }
            })), this.Wt
          }
          makeSamplingDecisions(JJ) {
            for (const cJ of this.Gt) {
              var ZJ;
              const eJ = cJ.group,
                sJ = eJ.id,
                nJ = eJ.sampleRate,
                WJ = "$posthog_sr_group_sampling_" + sJ,
                PJ = this._instance.get_property(WJ);
              let xJ = null,
                FJ = !1,
                iJ = !1,
                hJ = !1;
              if (hs(PJ)) {
                const ZJ = PJ.sessionId,
                  cJ = PJ.sampleRate,
                  eJ = PJ.sampled;
                FJ = "string" == typeof ZJ && ZJ !== JJ, iJ = gs(cJ) && cJ !== nJ, xJ = ZJ === JJ && gs(cJ) && cJ === nJ && ps(eJ) ? eJ : null
              } else xJ = PJ === JJ || null, FJ = "string" == typeof PJ && PJ !== JJ, hJ = PJ === JJ;
              const SJ = FJ || iJ || hJ || !ps(xJ),
                RJ = SJ ? IP(JJ + sJ, nJ) : xJ;
              SJ && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: sJ,
                group_name: eJ.name,
                sampleRate: nJ,
                isSampled: RJ
              }), this.Qt.set(sJ, RJ), null === (ZJ = this._instance.persistence) || void 0 === ZJ || ZJ.register({
                [WJ]: {
                  sessionId: JJ,
                  sampleRate: nJ,
                  sampled: RJ
                }
              })
            }
            this.updateActiveTriggers(JJ)
          }
          ensureSamplingDecision(JJ) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var JJ, ZJ, cJ;
            null === (JJ = this._instance.persistence) || void 0 === JJ || JJ.unregister("$session_is_sampled"), null === (ZJ = this._instance.persistence) || void 0 === ZJ || ZJ.unregister("$replay_sample_rate"), null === (cJ = this._instance.persistence) || void 0 === cJ || cJ.unregister("$session_past_minimum_duration");
            for (const WJ of this.Gt) {
              var eJ, sJ, nJ;
              const JJ = WJ.group.id;
              null === (eJ = this._instance.persistence) || void 0 === eJ || eJ.unregister("$posthog_sr_group_event_trigger_" + JJ), null === (sJ = this._instance.persistence) || void 0 === sJ || sJ.unregister("$posthog_sr_group_url_trigger_" + JJ), null === (nJ = this._instance.persistence) || void 0 === nJ || nJ.unregister("$posthog_sr_group_sampling_" + JJ)
            }
          }
          updateActiveTriggers(JJ) {
            const ZJ = [];
            for (const cJ of this.Gt) {
              const eJ = cJ.group,
                sJ = eJ.id,
                nJ = "trigger_activated" === cJ.triggerStatus(JJ),
                WJ = !0 === this.Qt.get(sJ);
              nJ && ZJ.push({
                id: sJ,
                name: eJ.name,
                matched: !0,
                sampled: WJ
              })
            }
            this._instance.register_for_session({
              [JW]: ZJ
            })
          }
          hasPendingTriggers(JJ) {
            for (const ZJ of this.Gt)
              if ("trigger_pending" === ZJ.triggerStatus(JJ)) return !0;
            return !1
          }
          getPendingTriggerConditions(JJ) {
            return this.Gt.flatMap((ZJ => "trigger_pending" !== ZJ.triggerStatusNoSideEffects(JJ) ? [] : ZJ.getPendingTriggerConditions(JJ).map((JJ => `trigger group "${ZJ.group.name}": ${JJ}`))))
          }
          stop() {
            var JJ;
            null === (JJ = this.Wt) || void 0 === JJ || JJ.call(this), this.Wt = void 0, this.Gt.forEach((JJ => JJ.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(JJ, ZJ) {
            const cJ = JJ.group.conditions.properties;
            return !cJ || 0 === cJ.length || EP(cJ, ZJ, this._instance.get_property(Ds))
          }
          Jt(JJ) {
            this.Gt.forEach((JJ => JJ.stop())), this.Gt = [], this.Qt.clear();
            for (const ZJ of JJ) {
              const JJ = new vW(this._instance, ZJ, ((JJ, cJ) => {
                this.qt("linked_flag_matched", {
                  flag: JJ,
                  variant: cJ,
                  group_id: ZJ.id,
                  group_name: ZJ.name
                }), this.Bt()
              }));
              this.Gt.push(JJ)
            }
          }
        };
      const VP = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        GP = 1e5,
        kP = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        dP = [],
        MP = () => !1,
        YP = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        uP = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        OP = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        KP = "Accommodation AdministrativeArea Country Place State".split(" "),
        lP = {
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
            potentialAction: uP,
            publisher: OP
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
            item: dP
          },
          Offer: {
            seller: OP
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
            manufacturer: OP,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: OP,
            areaServed: KP,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: dP
          }
        },
        NP = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), lP.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), lP.Event],
          [OP, lP.Organization],
          [KP, lP.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), lP.Product]
        ];

      function yP(JJ, ZJ) {
        return Ps.call(JJ, ZJ) ? JJ[ZJ] : void 0
      }

      function DP(JJ) {
        const ZJ = typeof JJ;
        return Cs(JJ) || "string" === ZJ || "number" === ZJ || "boolean" === ZJ
      }

      function BP(JJ, ZJ) {
        return ZJ && function(JJ) {
          return Rs(JJ) && /^(https?:\/\/|\/|\.\.?\/)/i.test(JJ.trim())
        }(JJ) ? ZJ(JJ.trim()) || void 0 : JJ
      }

      function rP(JJ, ZJ) {
        return Fs(JJ) && JJ.every(DP) ? JJ.map((JJ => BP(JJ, ZJ))).filter((JJ => !Ss(JJ))) : DP(JJ) ? BP(JJ, ZJ) : void 0
      }

      function mP(JJ, ZJ) {
        if ("string" != typeof JJ) return;
        const cJ = JJ.trim(),
          eJ = cJ.indexOf("#"),
          sJ = 0 > eJ ? cJ : cJ.slice(eJ + 1);
        if (sJ && !(0 > eJ && (/^[a-z][a-z\d+.-]*:/i.test(cJ) || cJ.includes("/") || cJ.includes("?")))) try {
          return ZJ(sJ) ? sJ : void 0
        } catch (JJ) {
          return
        }
      }

      function fP(JJ) {
        if (Ps.call(lP, JJ)) return lP[JJ];
        for (const [ZJ, cJ] of NP)
          if (ZJ.includes(JJ)) return cJ
      }

      function XP(JJ, ZJ, cJ) {
        Object.defineProperty(JJ, ZJ, {
          configurable: !0,
          enumerable: !0,
          value: cJ,
          writable: !0
        })
      }

      function UP(JJ, ZJ, cJ, eJ) {
        if (Fs(JJ)) {
          const sJ = JJ.map((JJ => UP(JJ, ZJ, cJ, eJ))).filter((JJ => !Ss(JJ)));
          return sJ.length ? sJ : void 0
        }
        return TP(JJ, ZJ, cJ, eJ) || void 0
      }

      function TP(JJ, ZJ, cJ, eJ) {
        if (!hs(JJ) || ! function(JJ) {
            return JJ.remainingNodes ? (JJ.remainingNodes--, !0) : (JJ.exceeded = !0, !1)
          }(cJ)) return null;
        const sJ = yP(JJ, "@type"),
          nJ = function(JJ) {
            const ZJ = new Set,
              cJ = "string" == typeof JJ ? [JJ] : Fs(JJ) ? JJ : [],
              eJ = [];
            for (const sJ of cJ) {
              if ("string" != typeof sJ) continue;
              const JJ = sJ.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= JJ.length && kP.test(JJ) && !ZJ.has(JJ) && (ZJ.add(JJ), eJ.push(JJ), 20 === eJ.length)) break
            }
            return eJ
          }(sJ),
          WJ = nJ.filter((JJ => !!fP(JJ) && (!eJ || !eJ.length || eJ.includes(JJ)))),
          PJ = {};
        for (const FJ of YP) {
          const eJ = "@type" === FJ ? nJ.length ? "string" == typeof sJ ? nJ[0] : nJ : void 0 : "@id" === FJ ? mP(yP(JJ, FJ), ZJ) : rP(yP(JJ, FJ), cJ.maskUrl);
          Ss(eJ) || XP(PJ, FJ, eJ)
        }
        for (const FJ of WJ) {
          const eJ = fP(FJ);
          for (const sJ of Object.keys(eJ)) {
            const nJ = yP(JJ, sJ),
              WJ = eJ[sJ];
            if (!0 === WJ) {
              const JJ = rP(nJ, cJ.maskUrl);
              Ss(JJ) || XP(PJ, sJ, JJ)
            } else {
              const JJ = UP(nJ, ZJ, cJ, WJ);
              Ss(JJ) || XP(PJ, sJ, JJ)
            }
          }
        }
        const xJ = UP(yP(JJ, "@graph"), ZJ, cJ);
        return Ss(xJ) || XP(PJ, "@graph", xJ), Object.keys(PJ).length ? PJ : null
      }

      function oP(JJ, ZJ, cJ) {
        if (!hs(JJ)) return null;
        const sJ = yP(JJ, "@context");
        if ("string" != typeof sJ || !/^https?:\/\/schema\.org\/?$/.test(sJ)) return null;
        const nJ = TP(JJ, ZJ, cJ);
        return nJ ? eJ({
          "@context": "https://schema.org"
        }, nJ) : null
      }

      function Jx(JJ) {
        var ZJ;
        return "SCRIPT" === JJ.nodeName && "application/ld+json" === (null === (ZJ = JJ.getAttribute("type")) || void 0 === ZJ ? void 0 : ZJ.trim().toLowerCase())
      }

      function Zx(JJ, ZJ, cJ) {
        if ("string" == typeof ZJ ? JJ.classList.contains(ZJ) : ZJ && Array.from(JJ.classList).some((JJ => (ZJ.lastIndex = 0, ZJ.test(JJ))))) return !0;
        try {
          return !!cJ && JJ.matches(cJ)
        } catch (JJ) {
          return !1
        }
      }

      function cx(JJ, ZJ, cJ) {
        for (let eJ = JJ; eJ;) {
          if (Zx(eJ, ZJ, cJ)) return !0;
          const JJ = eJ.parentNode;
          eJ = eJ.parentElement || (JJ && JJ.nodeType === JJ.DOCUMENT_FRAGMENT_NODE ? JJ.host : null)
        }
        return !1
      }

      function ex(JJ) {
        return Jx(JJ) ? [JJ] : JJ.nodeType !== JJ.ELEMENT_NODE ? [] : Array.from(JJ.querySelectorAll("script")).filter(Jx)
      }

      function sx(JJ) {
        return hs(JJ) ? JJ.network_timing : JJ
      }
      const nx = ks("[SessionRecording]"),
        Wx = [1, 2, 3, 4, 5, 6, 7, 12],
        Px = JJ => ({
          rrwebMethod: JJ,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function xx() {
        var JJ;
        return null == ns || null === (JJ = ns.__PosthogExtensions__) || void 0 === JJ ? void 0 : JJ.rrweb
      }

      function Fx() {
        var JJ;
        return null === (JJ = xx()) || void 0 === JJ ? void 0 : JJ.record
      }

      function ix(JJ) {
        try {
          return JSON.stringify(JJ)
        } catch (ZJ) {
          if (ZJ instanceof RangeError) throw ZJ;
          return JSON.stringify(JJ, VW())
        }
      }

      function hx(JJ) {
        return CP(function(JJ, ZJ) {
          void 0 === ZJ && (ZJ = {});
          var cJ = function() {
              var JJ = 4294967295;
              return {
                p(ZJ) {
                  for (var cJ = JJ, eJ = 0; ZJ.length > eJ; ++eJ) cJ = SP[255 & cJ ^ ZJ[eJ]] ^ cJ >>> 8;
                  JJ = cJ
                },
                d: () => 4294967295 ^ JJ
              }
            }(),
            eJ = JJ.length;
          cJ.p(JJ);
          var sJ, nJ, WJ, PJ, xJ = (PJ = 10 + ((sJ = ZJ).filename && sJ.filename.length + 1 || 0), function(JJ, ZJ, cJ, eJ, sJ, nJ) {
              var WJ = JJ.length,
                PJ = new MW(eJ + WJ + 5 * (1 + Math.floor(WJ / 7e3)) + 8),
                xJ = PJ.subarray(eJ, PJ.length - 8),
                FJ = 0;
              if (!ZJ || 8 > WJ)
                for (var iJ = 0; WJ >= iJ; iJ += 65535) {
                  var hJ = iJ + 65535;
                  WJ > hJ ? FJ = FP(xJ, FJ, JJ.subarray(iJ, hJ)) : (xJ[iJ] = nJ, FJ = FP(xJ, FJ, JJ.subarray(iJ, WJ)))
                } else {
                  for (var SJ = hP[ZJ - 1], RJ = SJ >>> 13, CJ = 8191 & SJ, tJ = (1 << cJ) - 1, gJ = new YW(32768), pJ = new YW(tJ + 1), qJ = Math.ceil(cJ / 3), jJ = 2 * qJ, IJ = function(ZJ) {
                      return (JJ[ZJ] ^ JJ[ZJ + 1] << qJ ^ JJ[ZJ + 2] << jJ) & tJ
                    }, wJ = new uW(25e3), LJ = new YW(288), AJ = new YW(32), bJ = 0, EJ = 0, HJ = (iJ = 0, 0), aJ = 0, vJ = 0; WJ > iJ; ++iJ) {
                    var zJ = IJ(iJ),
                      QJ = 32767 & iJ,
                      VJ = pJ[zJ];
                    if (gJ[QJ] = VJ, pJ[zJ] = QJ, iJ >= aJ) {
                      var GJ = WJ - iJ;
                      if ((bJ > 7e3 || HJ > 24576) && GJ > 423) {
                        FJ = iP(JJ, xJ, 0, wJ, LJ, AJ, EJ, HJ, vJ, iJ - vJ, FJ), HJ = bJ = EJ = 0, vJ = iJ;
                        for (var kJ = 0; 286 > kJ; ++kJ) LJ[kJ] = 0;
                        for (kJ = 0; 30 > kJ; ++kJ) AJ[kJ] = 0
                      }
                      var dJ = 2,
                        MJ = 0,
                        YJ = CJ,
                        uJ = QJ - VJ & 32767;
                      if (GJ > 2 && zJ == IJ(iJ - uJ))
                        for (var OJ = Math.min(RJ, GJ) - 1, KJ = Math.min(32767, iJ), lJ = Math.min(258, GJ); KJ >= uJ && --YJ && QJ != VJ;) {
                          if (JJ[iJ + dJ] == JJ[iJ + dJ - uJ]) {
                            for (var NJ = 0; lJ > NJ && JJ[iJ + NJ] == JJ[iJ + NJ - uJ]; ++NJ);
                            if (NJ > dJ) {
                              if (dJ = NJ, MJ = uJ, NJ > OJ) break;
                              var yJ = Math.min(uJ, NJ - 2),
                                DJ = 0;
                              for (kJ = 0; yJ > kJ; ++kJ) {
                                var BJ = iJ - uJ + kJ + 32768 & 32767,
                                  rJ = BJ - gJ[BJ] + 32768 & 32767;
                                rJ > DJ && (DJ = rJ, VJ = BJ)
                              }
                            }
                          }
                          uJ += (QJ = VJ) - (VJ = gJ[QJ]) + 32768 & 32767
                        }
                      if (MJ) {
                        wJ[HJ++] = 268435456 | DW[dJ] << 18 | BW[MJ];
                        var mJ = 31 & DW[dJ],
                          fJ = 31 & BW[MJ];
                        EJ += OW[mJ] + KW[fJ], ++LJ[257 + mJ], ++AJ[fJ], aJ = iJ + dJ, ++bJ
                      } else wJ[HJ++] = JJ[iJ], ++LJ[JJ[iJ]]
                    }
                  }
                  FJ = iP(JJ, xJ, nJ, wJ, LJ, AJ, EJ, HJ, vJ, iJ - vJ, FJ)
                }
              return cP(PJ, 0, eJ + ZP(FJ) + 8)
            }(nJ = JJ, null == (WJ = ZJ).level ? 6 : WJ.level, null == WJ.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(nJ.length)))) : 12 + WJ.mem, PJ, 0, !0)),
            FJ = xJ.length;
          return function(JJ, ZJ) {
            var cJ = ZJ.filename;
            if (JJ[0] = 31, JJ[1] = 139, JJ[2] = 8, JJ[8] = 2 > ZJ.level ? 4 : 9 == ZJ.level ? 2 : 0, JJ[9] = 3, 0 != ZJ.mtime && RP(JJ, 4, Math.floor(new Date(ZJ.mtime || Date.now()) / 1e3)), cJ) {
              JJ[3] = 8;
              for (var eJ = 0; cJ.length >= eJ; ++eJ) JJ[eJ + 10] = cJ.charCodeAt(eJ)
            }
          }(xJ, ZJ), RP(xJ, FJ - 8, cJ.d()), RP(xJ, FJ - 4, eJ), xJ
        }(function(JJ) {
          var ZJ = JJ.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(JJ);
          for (var cJ = new MW(JJ.length + (JJ.length >>> 1)), eJ = 0, sJ = function(JJ) {
              cJ[eJ++] = JJ
            }, nJ = 0; ZJ > nJ; ++nJ) {
            if (eJ + 5 > cJ.length) {
              var WJ = new MW(eJ + 8 + (ZJ - nJ << 1));
              WJ.set(cJ), cJ = WJ
            }
            var PJ = JJ.charCodeAt(nJ);
            128 > PJ ? sJ(PJ) : 2048 > PJ ? (sJ(192 | PJ >>> 6), sJ(128 | 63 & PJ)) : PJ > 55295 && 57344 > PJ ? (sJ(240 | (PJ = 65536 + (1047552 & PJ) | 1023 & JJ.charCodeAt(++nJ)) >>> 18), sJ(128 | PJ >>> 12 & 63), sJ(128 | PJ >>> 6 & 63), sJ(128 | 63 & PJ)) : (sJ(224 | PJ >>> 12), sJ(128 | PJ >>> 6 & 63), sJ(128 | 63 & PJ))
          }
          return cP(cJ, 0, eJ)
        }(ix(JJ))), !0)
      }

      function Sx(JJ) {
        return Rx.apply(this, arguments)
      }

      function Rx() {
        return Rx = nJ((function*(JJ) {
          const ZJ = yield function(JJ) {
            return vs.apply(this, arguments)
          }(ix(JJ), qP.DEBUG, {
            rethrow: !0
          });
          return CP(new Uint8Array(yield ZJ.arrayBuffer()), !0)
        })), Rx.apply(this, arguments)
      }
      let Cx, tx;
      const gx = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let px = !1;

      function qx(JJ) {
        var ZJ;
        return Fs(JJ) && 0 === JJ.length ? (Cx = null !== (ZJ = Cx) && void 0 !== ZJ ? ZJ : hx([]), Cx) : hx(JJ)
      }

      function jx(JJ) {
        return Ix.apply(this, arguments)
      }

      function Ix() {
        return (Ix = nJ((function*(JJ) {
          var ZJ;
          return Fs(JJ) && 0 === JJ.length ? Cx || (tx = null !== (ZJ = tx) && void 0 !== ZJ ? ZJ : Sx([]).then((JJ => (Cx = JJ, JJ))).catch((JJ => {
            throw Cx = void 0, tx = void 0, JJ
          })), tx) : Sx(JJ)
        }))).apply(this, arguments)
      }

      function wx(JJ) {
        return gx && !px && function(JJ) {
          return 2 === JJ.type || 3 === JJ.type && (0 === JJ.data.source || 8 === JJ.data.source)
        }(JJ)
      }

      function Lx(JJ) {
        return {
          event: JJ,
          size: kW(JJ)
        }
      }

      function Ax(JJ, ZJ) {
        return eJ(eJ({}, JJ), {}, {
          data: ZJ,
          cv: "2024-10"
        })
      }

      function bx(JJ, ZJ) {
        return eJ(eJ({}, JJ), {}, {
          cv: "2024-10",
          data: eJ(eJ({}, JJ.data), ZJ)
        })
      }

      function Ex(JJ) {
        try {
          if (2 === JJ.type) return Lx(Ax(JJ, hx(JJ.data)));
          if (3 === JJ.type && 0 === JJ.data.source) return Lx(bx(JJ, {
            texts: qx(JJ.data.texts),
            attributes: qx(JJ.data.attributes),
            removes: qx(JJ.data.removes),
            adds: qx(JJ.data.adds)
          }));
          if (3 === JJ.type && 8 === JJ.data.source) return Lx(bx(JJ, {
            adds: JJ.data.adds ? hx(JJ.data.adds) : void 0,
            removes: JJ.data.removes ? hx(JJ.data.removes) : void 0
          }))
        } catch (JJ) {
          nx.warn("could not compress event - will use uncompressed event", JJ)
        }
        return {
          event: JJ,
          size: GW(JJ)
        }
      }

      function Hx() {
        return (Hx = nJ((function*(JJ) {
          try {
            if (2 === JJ.type) return Lx(Ax(JJ, yield Sx(JJ.data)));
            if (3 === JJ.type && 0 === JJ.data.source) {
              const [ZJ, cJ, eJ, sJ] = yield Promise.all([jx(JJ.data.texts), jx(JJ.data.attributes), jx(JJ.data.removes), jx(JJ.data.adds)]);
              return Lx(bx(JJ, {
                texts: ZJ,
                attributes: cJ,
                removes: eJ,
                adds: sJ
              }))
            }
            if (3 === JJ.type && 8 === JJ.data.source) {
              const [ZJ, cJ] = yield Promise.all([JJ.data.adds ? Sx(JJ.data.adds) : void 0, JJ.data.removes ? Sx(JJ.data.removes) : void 0]);
              return Lx(bx(JJ, {
                adds: ZJ,
                removes: cJ
              }))
            }
          } catch (ZJ) {
            return (JJ => {
              if (!JJ || "object" != typeof JJ) return !1;
              const ZJ = "name" in JJ ? String(JJ.name) : "";
              return (JJ => !(!JJ || "object" != typeof JJ) && "NotReadableError" === ("name" in JJ ? String(JJ.name) : ""))(JJ) || ZJ === As
            })(ZJ) && (px = !0), nx.warn("could not compress event asynchronously - trying synchronous compression", ZJ), Ex(JJ)
          }
          return {
            event: JJ,
            size: GW(JJ)
          }
        }))).apply(this, arguments)
      }

      function ax(JJ, ZJ) {
        return 5 === JJ.type && JJ.data.tag === ZJ
      }

      function vx(JJ) {
        return ax(JJ, "sessionIdle")
      }

      function zx(JJ) {
        return ax(JJ, "$session_ending")
      }

      function Qx(JJ) {
        return ax(JJ, "$session_starting")
      }
      var Vx = class {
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
          return vP(this._instance.get_property(Dn), this.sessionId)
        }
        get zt() {
          var JJ;
          const ZJ = null === (JJ = this.ne) || void 0 === JJ ? void 0 : JJ.sampleRate;
          return gs(ZJ) ? ZJ : null
        }
        get ie() {
          var JJ, ZJ;
          return null !== (JJ = null === (ZJ = this.re) || void 0 === ZJ ? void 0 : ZJ.getMinimumDuration(this.sessionId)) && void 0 !== JJ ? JJ : null
        }
        constructor(JJ, ZJ) {
          this._instance = JJ, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (JJ, ZJ, cJ) => {
            var eJ, sJ, nJ, WJ;
            if (!cJ) return;
            if (JJ === this.Xt && ZJ === this.je) return;
            const PJ = !cJ.noSessionId && (cJ.activityTimeout || cJ.sessionPastMaximumLength),
              xJ = this.Xt,
              FJ = this.je;
            var iJ;
            if (PJ && this.Vt("$session_ending", {
                currentSessionId: xJ,
                currentWindowId: FJ,
                nextSessionId: JJ,
                nextWindowId: ZJ,
                changeReason: cJ,
                lastActivityTimestamp: this.le,
                flushed_size: null === (iJ = this.Be) || void 0 === iJ ? void 0 : iJ.currentTrackedSize(xJ)
              }), null === (eJ = this._instance.persistence) || void 0 === eJ || eJ.unregister("$debug_first_full_snapshot_timestamp"), null === (sJ = xx()) || void 0 === sJ || null === (nJ = sJ.resetMaxDepthState) || void 0 === nJ || nJ.call(sJ), this.Vt("$session_id_change", {
                sessionId: JJ,
                windowId: ZJ,
                changeReason: cJ
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === JJ && this.je === ZJ)) {
              const ZJ = this.Xt !== JJ && !1 !== this.de;
              this.de = "unknown", this.He(ZJ)
            }
            PJ && this.Vt("$session_starting", {
              previousSessionId: xJ,
              previousWindowId: FJ,
              nextSessionId: JJ,
              nextWindowId: ZJ,
              changeReason: cJ,
              lastActivityTimestamp: this.le
            }), null === (WJ = this.re) || void 0 === WJ || WJ.makeSamplingDecisions(JJ)
          }, this.Ue = !1, this.We = () => {
            var JJ;
            return (null === (JJ = this._instance.persistence) || void 0 === JJ ? void 0 : JJ.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var JJ, ZJ;
            if (0 === this.Rt.data.length) return null;
            const cJ = null === (JJ = this.Rt.data[0]) || void 0 === JJ ? void 0 : JJ.timestamp,
              eJ = null === (ZJ = this.Rt.data[this.Rt.data.length - 1]) || void 0 === ZJ ? void 0 : ZJ.timestamp;
            return gs(cJ) && gs(eJ) ? eJ - cJ : null
          }, this.Ge = () => {
            var JJ, ZJ;
            const cJ = this.ie;
            if (!gs(cJ)) return !1;
            if (null === (JJ = null === (ZJ = this._instance.config.session_recording) || void 0 === ZJ ? void 0 : ZJ.strictMinimumDuration) || void 0 === JJ || !JJ) {
              const JJ = this.Qe;
              return gs(JJ) && JJ >= 0 && cJ > JJ
            }
            if (this.We()) return !1;
            const eJ = this.Ve();
            return !!Cs(eJ) || cJ > eJ || (null === (sJ = this._instance.persistence) || void 0 === sJ || sJ.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var sJ
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == cs ? void 0 : cs.visibilityState) && ("visible" === cs.visibilityState && (this.Je = !0), this.Vt("window " + cs.visibilityState, {}))
          }, this.Je = null == ZJ || ZJ;
          const {
            sessionId: cJ,
            windowId: eJ,
            sessionStartTimestamp: sJ
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = cJ, this.je = eJ, this._sessionStartTimestamp = sJ, this.et = new HW(this._instance), this.Y = new EW(this._instance), this.tt = new aW(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || nx.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new jP(this._instance)
        }
        setDocumentWasEverVisible(JJ) {
          JJ && (this.Je = !0)
        }
        get ln() {
          var JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ;
          const FJ = null === (JJ = this.ne) || void 0 === JJ ? void 0 : JJ.masking,
            iJ = {
              maskAllInputs: null === (ZJ = this._instance.config.session_recording) || void 0 === ZJ ? void 0 : ZJ.maskAllInputs,
              maskTextSelector: null === (cJ = this._instance.config.session_recording) || void 0 === cJ ? void 0 : cJ.maskTextSelector,
              blockSelector: null === (eJ = this._instance.config.session_recording) || void 0 === eJ ? void 0 : eJ.blockSelector,
              maskAllElementAttributes: null === (sJ = this._instance.config.session_recording) || void 0 === sJ ? void 0 : sJ.maskAllElementAttributes
            },
            hJ = null !== (nJ = null == iJ ? void 0 : iJ.maskAllInputs) && void 0 !== nJ ? nJ : null == FJ ? void 0 : FJ.maskAllInputs,
            SJ = null !== (WJ = null == iJ ? void 0 : iJ.maskTextSelector) && void 0 !== WJ ? WJ : null == FJ ? void 0 : FJ.maskTextSelector,
            RJ = null !== (PJ = null == iJ ? void 0 : iJ.blockSelector) && void 0 !== PJ ? PJ : null == FJ ? void 0 : FJ.blockSelector,
            CJ = null !== (xJ = null == iJ ? void 0 : iJ.maskAllElementAttributes) && void 0 !== xJ ? xJ : null == FJ ? void 0 : FJ.maskAllElementAttributes;
          return Ss(hJ) && Ss(SJ) && Ss(RJ) && Ss(CJ) ? void 0 : {
            maskAllInputs: null == hJ || hJ,
            maskTextSelector: SJ,
            blockSelector: RJ,
            maskAllElementAttributes: CJ
          }
        }
        un() {
          var JJ;
          if (this.xe) return;
          const ZJ = null === (JJ = this.ne) || void 0 === JJ ? void 0 : JJ.masking;
          if (ts(ZJ)) return;
          const cJ = this._instance.config.session_recording,
            eJ = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((JJ => {
              const eJ = null == cJ ? void 0 : cJ[JJ],
                sJ = ZJ[JJ];
              return !Ss(eJ) && eJ !== sJ
            }));
          0 !== eJ.length && (this.xe = !0, nx.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + eJ.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == cJ ? void 0 : cJ.maskAllInputs,
              maskTextSelector: null == cJ ? void 0 : cJ.maskTextSelector,
              blockSelector: null == cJ ? void 0 : cJ.blockSelector,
              maskAllElementAttributes: null == cJ ? void 0 : cJ.maskAllElementAttributes
            },
            project: ZJ
          }))
        }
        get cn() {
          var JJ;
          return Is(null === (JJ = this._instance.config.session_recording.canvasCapture) || void 0 === JJ ? void 0 : JJ.resolutionScale, .1, 1, ks("canvas recording resolution scale"), 1)
        }
        get dn() {
          var JJ, ZJ, cJ, eJ, sJ, nJ, WJ;
          const PJ = this._instance.config.session_recording.captureCanvas,
            xJ = null === (JJ = this.ne) || void 0 === JJ ? void 0 : JJ.canvasRecording,
            FJ = null !== (ZJ = null !== (cJ = null == PJ ? void 0 : PJ.recordCanvas) && void 0 !== cJ ? cJ : null == xJ ? void 0 : xJ.enabled) && void 0 !== ZJ && ZJ,
            iJ = null !== (eJ = null !== (sJ = null == PJ ? void 0 : PJ.canvasFps) && void 0 !== sJ ? sJ : null == xJ ? void 0 : xJ.fps) && void 0 !== eJ ? eJ : 4;
          let hJ = null !== (nJ = null !== (WJ = null == PJ ? void 0 : PJ.canvasQuality) && void 0 !== WJ ? WJ : null == xJ ? void 0 : xJ.quality) && void 0 !== nJ ? nJ : .4;
          if ("string" == typeof hJ) {
            const JJ = parseFloat(hJ);
            hJ = isNaN(JJ) ? .4 : JJ
          }
          return {
            enabled: FJ,
            fps: Is(iJ, 0, 12, ks("canvas recording fps"), 4),
            quality: Is(hJ, 0, 1, ks("canvas recording quality"), .4)
          }
        }
        get hn() {
          var JJ;
          const ZJ = !!(null === (JJ = this.ne) || void 0 === JJ ? void 0 : JJ.consoleLogRecordingEnabled),
            cJ = this._instance.config.enable_recording_console_log;
          return null != cJ ? cJ : ZJ
        }
        get bh() {
          var JJ, ZJ, cJ;
          const eJ = null === (JJ = this.ne) || void 0 === JJ ? void 0 : JJ.networkPayloadCapture,
            sJ = {
              recordHeaders: null === (ZJ = this._instance.config.session_recording) || void 0 === ZJ ? void 0 : ZJ.recordHeaders,
              recordBody: null === (cJ = this._instance.config.session_recording) || void 0 === cJ ? void 0 : cJ.recordBody
            },
            nJ = (null == sJ ? void 0 : sJ.recordHeaders) || (null == eJ ? void 0 : eJ.recordHeaders),
            WJ = (null == sJ ? void 0 : sJ.recordBody) || (null == eJ ? void 0 : eJ.recordBody),
            PJ = sx(this._instance.config.capture_performance),
            xJ = sx(null == eJ ? void 0 : eJ.capturePerformance),
            FJ = !!(ps(PJ) ? PJ : xJ);
          return nJ || WJ || FJ ? {
            recordHeaders: nJ,
            recordBody: WJ,
            recordPerformance: FJ
          } : void 0
        }
        vn() {
          var JJ, ZJ;
          const cJ = [],
            sJ = null === (JJ = ns.__PosthogExtensions__) || void 0 === JJ || null === (JJ = JJ.rrwebPlugins) || void 0 === JJ ? void 0 : JJ.getRecordConsolePlugin;
          sJ && this.hn && cJ.push(sJ());
          const nJ = null === (ZJ = ns.__PosthogExtensions__) || void 0 === ZJ || null === (ZJ = ZJ.rrwebPlugins) || void 0 === ZJ ? void 0 : ZJ.getRecordNetworkPlugin;
          if (this.bh && is(nJ))
            if (!Ys.includes(es.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const JJ = is(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              cJ.push(nJ(eJ(eJ({}, ((JJ, ZJ, cJ) => {
                const sJ = {
                    payloadSizeLimitBytes: Zn.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...Zn.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...ZJ.payloadHostDenyList || [], ...Zn.payloadHostDenyList]
                  },
                  nJ = !1 !== JJ.session_recording.recordHeaders && ZJ.recordHeaders,
                  WJ = !1 !== JJ.session_recording.recordBody && ZJ.recordBody,
                  PJ = !1 !== JJ.capture_performance && ZJ.recordPerformance,
                  xJ = (JJ => {
                    const ZJ = Jn(JJ);
                    return JJ => ((null == JJ ? void 0 : JJ.requestBody) && (JJ.requestBody = Pn(JJ.requestBody, JJ.requestHeaders, ZJ, "Request")), (null == JJ ? void 0 : JJ.responseBody) && (JJ.responseBody = Pn(JJ.responseBody, JJ.responseHeaders, ZJ, "Response")), JJ)
                  })(sJ),
                  FJ = ZJ => {
                    return xJ(((JJ, ZJ, cJ) => {
                      var eJ;
                      if (null == cJ ? void 0 : cJ(JJ.name)) return;
                      const sJ = us(JJ.name);
                      let nJ = 0 === ZJ.indexOf("http") ? null === (eJ = us(ZJ)) || void 0 === eJ ? void 0 : eJ.pathname : ZJ;
                      "/" === nJ && (nJ = "");
                      const WJ = null == sJ ? void 0 : sJ.pathname.replace(nJ || "", "");
                      return sJ && WJ && Wn.some((JJ => 0 === WJ.indexOf(JJ))) ? void 0 : JJ
                    })((nn((eJ = ZJ).requestHeaders), nn(eJ.responseHeaders), eJ), JJ.api_host, cJ));
                    var eJ
                  },
                  iJ = is(JJ.session_recording.maskNetworkRequestFn);
                return iJ && is(JJ.session_recording.maskCapturedNetworkRequestFn) ? Gs.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : iJ && (JJ.session_recording.maskCapturedNetworkRequestFn = ZJ => {
                  const cJ = JJ.session_recording.maskNetworkRequestFn({
                    url: ZJ.name
                  });
                  return !cJ && ZJ.isInitial ? cJ : eJ(eJ({}, ZJ), {}, {
                    name: null == cJ ? void 0 : cJ.url
                  })
                }), sJ.maskRequestFn = is(JJ.session_recording.maskCapturedNetworkRequestFn) ? ZJ => {
                  var cJ, eJ;
                  const sJ = FJ(ZJ);
                  if (!sJ) return;
                  const nJ = sJ.isInitial ? {
                      name: "",
                      entryType: sJ.entryType,
                      startTime: sJ.startTime,
                      duration: sJ.duration,
                      endTime: sJ.endTime,
                      timeOrigin: sJ.timeOrigin,
                      timestamp: sJ.timestamp,
                      isInitial: !0
                    } : void 0,
                    WJ = null === (cJ = (eJ = JJ.session_recording).maskCapturedNetworkRequestFn) || void 0 === cJ ? void 0 : cJ.call(eJ, sJ);
                  return ts(WJ) && nJ ? (Fn.add(nJ), nJ) : null != WJ ? WJ : void 0
                } : JJ => function(JJ) {
                  if (!Ss(JJ)) return JJ.requestBody = xn(JJ.requestBody, "Request"), JJ.responseBody = xn(JJ.responseBody, "Response"), JJ
                }(FJ(JJ)), eJ(eJ(eJ({}, Zn), sJ), {}, {
                  recordHeaders: nJ,
                  recordBody: WJ,
                  recordPerformance: PJ,
                  recordInitialRequests: PJ,
                  streamNetworkBody: !0 === JJ.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.bh, JJ)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else nx.info("NetworkCapture not started because we are on localhost.");
          return cJ
        }
        pn(JJ) {
          return this._instance.config.disable_capture_url_hashes ? Ls(JJ) : JJ
        }
        mn(JJ) {
          const ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? Ls(JJ) : this.pn(JJ),
            cJ = this._instance.config.mask_personal_data_properties ? [...VP, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(JJ, ZJ) {
            if (!JJ || !ZJ || !ZJ.length) return JJ;
            const cJ = JJ.split("#"),
              eJ = cJ[1],
              sJ = (cJ[0] || "").split("?"),
              nJ = sJ[1],
              WJ = sJ[0],
              PJ = (nJ || "").split("&"),
              xJ = [];
            for (let iJ = 0; PJ.length > iJ; iJ++) {
              const JJ = PJ[iJ].split("=");
              Fs(JJ) && (ZJ.includes(JJ[0]) ? xJ.push(JJ[0] + "=<masked>") : xJ.push(PJ[iJ]))
            }
            let FJ = WJ;
            return null != nJ && (FJ += "?" + xJ.join("&")), null != eJ && (FJ += "#" + eJ), FJ
          }(ZJ, cJ))
        }
        gn(JJ) {
          const ZJ = this._instance.config.session_recording;
          if (ZJ.maskCapturedNetworkRequestFn) {
            var cJ;
            const eJ = ZJ.maskCapturedNetworkRequestFn({
              name: JJ
            });
            return null !== (cJ = null == eJ ? void 0 : eJ.name) && void 0 !== cJ ? cJ : null == eJ ? void 0 : eJ.url
          }
          if (ZJ.maskNetworkRequestFn) {
            const cJ = ZJ.maskNetworkRequestFn({
              url: JJ
            });
            return null == cJ ? void 0 : cJ.url
          }
          return JJ
        }
        yn(JJ) {
          try {
            return JJ.rrwebMethod(), !0
          } catch (ZJ) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: JJ.enqueuedAt || Date.now(),
              attempt: JJ.attempt + 1,
              rrwebMethod: JJ.rrwebMethod
            }) : nx.warn("could not emit queued rrweb event.", ZJ, JJ), !1
          }
        }
        Vt(JJ, ZJ) {
          return this.yn(Px((() => Fx().addCustomEvent(JJ, ZJ))))
        }
        bn() {
          var JJ;
          return this.ae && !0 === (null === (JJ = this._instance.config.session_recording) || void 0 === JJ ? void 0 : JJ.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(JJ) {
          if (!this.bn()) return !1;
          try {
            const ZJ = Fx();
            return !!ZJ && (ZJ.addCustomEvent("$json_ld", JJ), this.bn())
          } catch (JJ) {
            return !1
          }
        }
        kn() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var ZJ;
            return null === (ZJ = this._n) || void 0 === ZJ ? void 0 : ZJ.scan(JJ)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !oe) return;
            const JJ = new URL(oe.location.href),
              ZJ = this.mn(JJ.origin + JJ.pathname + JJ.search);
            this.xn !== ZJ && (this.xn = ZJ, this.Vt("$url_changed", {
              href: ZJ
            }))
          } catch (JJ) {}
        }
        Cn() {
          if (this.ce.length) {
            const JJ = [...this.ce];
            this.ce = [], JJ.forEach((JJ => {
              Date.now() - JJ.enqueuedAt > 2e3 || this.yn(JJ)
            }))
          }
        }
        jt() {
          return this.yn(Px((() => Fx().takeFullSnapshot())))
        }
        get In() {
          var JJ, ZJ, cJ;
          if ((null === (JJ = this.re) || void 0 === JJ ? void 0 : JJ.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var eJ;
            const JJ = null === (eJ = this._instance.config.session_recording) || void 0 === eJ ? void 0 : eJ.trigger_pending_buffer_interval_millis;
            return gs(JJ) && Number.isFinite(JJ) && JJ >= 1e3 && 36e5 >= JJ ? JJ : 6e4
          }
          return null !== (ZJ = null === (cJ = this._instance.config.session_recording) || void 0 === cJ ? void 0 : cJ.full_snapshot_interval_millis) && void 0 !== ZJ ? ZJ : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const JJ = this.In;
          JJ && (this.Tn = setInterval((() => {
            this.jt()
          }), JJ))
        }
        Bt(JJ) {
          "event" === JJ && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var JJ;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (JJ = this._n) || void 0 === JJ || JJ.scan(), clearInterval(this.Tn), nx.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var JJ;
          this.Y.urlBlocked && (null === (JJ = this._n) || void 0 === JJ || JJ.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), nx.info("recording resumed"))
        }
        $n(JJ, ZJ) {
          var cJ;
          if ("event" === JJ && this.Rn(), !this.ue && (null === (cJ = this.re) || void 0 === cJ ? void 0 : cJ.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var eJ, sJ;
              const cJ = "url" === JJ ? Bn : rn;
              null === (eJ = this._instance.persistence) || void 0 === eJ || eJ.register({
                [cJ]: this.sessionId
              }), null === (sJ = this.re) || void 0 === sJ || sJ.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(JJ + "_trigger_matched", {
                ["url" === JJ ? "matchedUrl" : "matchedEvent"]: ZJ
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
          const JJ = this._instance.get_property("$session_recording_remote_config");
          if (!JJ) return;
          let ZJ;
          try {
            ZJ = hs(JJ) ? JJ : JSON.parse(JJ)
          } catch (JJ) {
            return void nx.warn("persisted remote config for session recording is invalid and will be ignored", JJ)
          }
          if (!this.isStarted && !this.Ue) {
            var cJ;
            const eJ = null !== (cJ = ZJ.cache_timestamp) && void 0 !== cJ ? cJ : Date.now();
            if (Date.now() - eJ > 36e5) return void nx.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: eJ,
              persistedConfig: JJ
            })
          }
          return ZJ
        }
        On(JJ, ZJ, cJ) {
          this._instance.get_property(JJ) && (ZJ(), cJ())
        }
        start(JJ) {
          var ZJ, cJ;
          const eJ = this.ne;
          if (!eJ) return void nx.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const JJ = !1 !== this.de && !this.we;
            this.Ke(JJ ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = JJ, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: sJ,
            windowId: nJ,
            sessionStartTimestamp: WJ
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = sJ, this.je = nJ, this._sessionStartTimestamp = WJ, this.Ln(), null === (ZJ = this._instance.persistence) || void 0 === ZJ || ZJ.unregister("$debug_first_full_snapshot_timestamp"), (null == eJ ? void 0 : eJ.endpoint) && (this.oe = null == eJ ? void 0 : eJ.endpoint), this.re = 2 === (null == eJ ? void 0 : eJ.version) && (null == eJ ? void 0 : eJ.triggerGroups) && eJ.triggerGroups.length > 0 ? new QP(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new zP(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(eJ), null === (cJ = this.Wt) || void 0 === cJ || cJ.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((JJ, ZJ) => this.$n(JJ, ZJ))), this.On(On, (() => {
            this.overrideSampling()
          }), (() => {
            var JJ;
            return null === (JJ = this._instance.persistence) || void 0 === JJ ? void 0 : JJ.unregister(On)
          })), this.On(Kn, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var JJ;
            return null === (JJ = this._instance.persistence) || void 0 === JJ ? void 0 : JJ.unregister(Kn)
          })), this.On(yn, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var JJ;
            return null === (JJ = this._instance.persistence) || void 0 === JJ ? void 0 : JJ.unregister(yn)
          })), this.On(Nn, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var JJ;
            return null === (JJ = this._instance.persistence) || void 0 === JJ ? void 0 : JJ.unregister(Nn)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (Ms(oe, "beforeunload", this.Ze), Ms(oe, "pagehide", this.en), Ms(oe, "offline", this.nn), Ms(oe, "online", this.rn), Ms(cs, "visibilitychange", this.sn), !this.De && is(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && is(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((JJ, ZJ, cJ) => {
              var eJ;
              null === (eJ = this.Ne) || void 0 === eJ || eJ.call(this), this.Ne = void 0, this.qe(JJ, ZJ, cJ)
            }))
          })) : is(this.Yt.on) || nx.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), ts(this.Le) && (this.Le = this._instance.on("eventCaptured", (JJ => {
            try {
              if ("$pageview" === JJ.event) {
                const ZJ = (null == JJ ? void 0 : JJ.properties.$current_url) ? this.mn(JJ.properties.$current_url) : "";
                if (!ZJ) return;
                this.Vt("$pageview", {
                  href: ZJ
                })
              }
            } catch (JJ) {
              nx.error("Could not add $pageview to rrweb session", JJ)
            }
          }))), "active" === this.status && this.qt(JJ || "recording_initialized"))
        }
        Fn() {
          var JJ, ZJ, cJ, eJ, sJ, nJ;
          null == oe || oe.removeEventListener("beforeunload", this.Ze), null == oe || oe.removeEventListener("pagehide", this.en), null == oe || oe.removeEventListener("offline", this.nn), null == oe || oe.removeEventListener("online", this.rn), null == cs || cs.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (JJ = this.Le) || void 0 === JJ || JJ.call(this), this.Le = void 0, null === (ZJ = this.Wt) || void 0 === ZJ || ZJ.call(this), this.Wt = void 0, null === (cJ = this.De) || void 0 === cJ || cJ.call(this), this.De = void 0, null === (eJ = this.Fe) || void 0 === eJ || eJ.call(this), this.Fe = void 0, null === (sJ = this.Ne) || void 0 === sJ || sJ.call(this), this.Ne = void 0, null === (nJ = this.re) || void 0 === nJ || nJ.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var JJ, ZJ;
          null === (JJ = this.Bn) || void 0 === JJ || JJ.stop(), this.ce = [], null === (ZJ = this._n) || void 0 === ZJ || ZJ.stop(), this._n = void 0, this.ae = !1;
          try {
            var cJ;
            null === (cJ = this.se) || void 0 === cJ || cJ.call(this)
          } catch (JJ) {
            nx.warn("could not stop rrweb", JJ)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const JJ = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            JJ === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), nx.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), nx.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), nx.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(JJ) {
          this.Ue = !0, this.le = Date.now();
          try {
            var ZJ, cJ;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (ZJ = xx()) || void 0 === ZJ || null === (cJ = ZJ.resetSnapshotCostState) || void 0 === cJ || cJ.call(ZJ), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(JJ ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(JJ) {
          let {
            preserveLogDedup: ZJ = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !Ss(JJ), this.Hn = JJ, Ss(JJ)) return void(ZJ || (this.Vn = void 0));
          if (this.Ue) return;
          const cJ = `${this.sessionId}:${JJ}`;
          cJ !== this.Vn && (this.Vn = cJ, nx.info(`holding buffer: ${JJ}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: JJ = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, JJ && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), nx.info("discarded")
        }
        Qn(JJ, ZJ, cJ, eJ, sJ) {
          if (-1 === cJ) return this.me += 1, void nx.warn("could not stringify event - dropping it to keep the rest of the recording");
          const nJ = {
            $snapshot_bytes: cJ,
            $snapshot_data: ZJ,
            $session_id: eJ,
            $window_id: sJ
          };
          "disabled" !== this.status ? (this.Zn(JJ, eJ), this.Jn(nJ)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (JJ) {
            this.Se || (this.Se = !0, nx.error("could not track full snapshot cost", JJ))
          }
        }
        Xn() {
          var JJ, ZJ;
          const cJ = null === (JJ = xx()) || void 0 === JJ || null === (ZJ = JJ.getLastSnapshotCost) || void 0 === ZJ ? void 0 : ZJ.call(JJ);
          cJ && cJ !== this.Wn && (this.Wn = cJ, 500 > cJ.durationMs || nx.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(cJ.durationMs),
            stylesheetMs: Math.round(cJ.stylesheetMs),
            nodeCount: cJ.nodeCount,
            cssRuleCount: cJ.cssRuleCount,
            nonDeferrableCssRuleCount: cJ.nonDeferrableCssRuleCount,
            deferredStylesheetCount: cJ.deferredStylesheetCount
          }))
        }
        Zn(JJ, ZJ) {
          2 !== JJ.type ? 3 === JJ.type && (Ss(this.Te) || this.Te === ZJ || this.Re === ZJ || (this.Re = ZJ, nx.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: ZJ
          }), this.jt())) : this.Te = ZJ
        }
        Yn(JJ) {
          JJ.counted && JJ.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), JJ.counted = !1, this.Ae = this.Ae.filter((ZJ => ZJ !== JJ))
        }
        ti(JJ, ZJ, cJ) {
          JJ.processed || JJ.generation !== this.Oe || (JJ.processed = !0, this.Qn(JJ.event, ZJ, cJ, JJ.targetSessionId, JJ.targetWindowId))
        }
        ei(JJ) {
          try {
            let ZJ, cJ = JJ.event;
            if (JJ.compressionEnabled) try {
              ({
                event: cJ,
                size: ZJ
              } = Ex(JJ.event))
            } catch (JJ) {
              nx.warn("could not process queued compression event - will use uncompressed event", JJ)
            }
            Ss(ZJ) && (ZJ = GW(JJ.event));
            try {
              this.ti(JJ, cJ, ZJ)
            } catch (JJ) {
              nx.warn("could not capture queued compression event", JJ)
            }
          } finally {
            this.Yn(JJ)
          }
        }
        Xe() {
          [...this.Ae].forEach((JJ => {
            try {
              this.ei(JJ)
            } catch (JJ) {
              nx.warn("could not drain queued compression event", JJ)
            }
          }))
        }
        ni(JJ, ZJ, cJ, eJ) {
          var sJ = this;
          const WJ = {
            event: JJ,
            compressionEnabled: ZJ,
            targetSessionId: cJ,
            targetWindowId: eJ,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(WJ), this.$e += 1;
          const PJ = (xJ = nJ((function*() {
            try {
              if (WJ.processed) return;
              let cJ, eJ;
              try {
                const sJ = ZJ ? wx(JJ) ? yield function(JJ) {
                  return Hx.apply(this, arguments)
                }(JJ): Ex(JJ): {
                  event: JJ,
                  size: GW(JJ)
                };
                cJ = sJ.event, eJ = sJ.size
              } catch (ZJ) {
                nx.warn("could not process queued compression event - will use uncompressed event", ZJ), cJ = JJ, eJ = GW(JJ)
              }
              sJ.ti(WJ, cJ, eJ)
            } finally {
              sJ.Yn(WJ)
            }
          })), function() {
            return xJ.apply(this, arguments)
          });
          var xJ;
          this.jn = this.jn ? this.jn.catch((() => {})).then(PJ) : PJ()
        }
        onRRwebEmit(JJ) {
          var ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !JJ || !hs(JJ)) return;
          if (4 === JJ.type) {
            const ZJ = this.mn(JJ.data.href);
            if (this.xn = ZJ, !ZJ) return;
            JJ.data.href = ZJ
          } else this.Sn();
          if (null === (ZJ = this.re) || void 0 === ZJ || ZJ.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((JJ, ZJ) => this.$n(JJ, ZJ))), this.Y.urlBlocked && (5 !== (iJ = JJ).type || "recording paused" !== iJ.data.tag)) return;
          2 === JJ.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (hJ = this.Bn) || void 0 === hJ || hJ.reset(), null === (SJ = this._instance.persistence) || void 0 === SJ || SJ.register_once({
            $debug_first_full_snapshot_timestamp: JJ.timestamp
          }, void 0));
          const RJ = 2 === JJ.type && (null === (cJ = this.re) || void 0 === cJ ? void 0 : cJ.hasPendingTriggers(this.sessionId));
          RJ && this.ii();
          const CJ = this.Bn ? this.Bn.throttleMutations(JJ) : JJ;
          if (!CJ) return void(!0 === this.de && this.he++);
          const tJ = function(JJ) {
              const ZJ = JJ;
              if (ZJ && hs(ZJ) && 6 === ZJ.type && hs(ZJ.data) && "rrweb/console@1" === ZJ.data.plugin) {
                ZJ.data.payload.payload.length > 10 && (ZJ.data.payload.payload = ZJ.data.payload.payload.slice(0, 10), ZJ.data.payload.payload.push("...[truncated]"));
                const cJ = [];
                for (let JJ = 0; ZJ.data.payload.payload.length > JJ; JJ++) cJ.push(ZJ.data.payload.payload[JJ] && ZJ.data.payload.payload[JJ].length > 2e3 ? ZJ.data.payload.payload[JJ].slice(0, 2e3) + "...[truncated]" : ZJ.data.payload.payload[JJ]);
                return ZJ.data.payload.payload = cJ, JJ
              }
              return JJ
            }(CJ),
            gJ = function(JJ) {
              return zx(JJ) ? JJ.data.payload : null
            }(tJ),
            pJ = function(JJ) {
              return Qx(JJ) ? JJ.data.payload : null
            }(tJ),
            qJ = function(JJ) {
              return vx(JJ) ? JJ.data.payload : null
            }(tJ);
          gJ || pJ ? (null == gJ ? void 0 : gJ.lastActivityTimestamp) && (tJ.timestamp = gJ.lastActivityTimestamp) : (null == qJ ? void 0 : qJ.sessionId) || this.ri(tJ);
          const jJ = null !== (eJ = null !== (sJ = null !== (nJ = null == gJ ? void 0 : gJ.currentSessionId) && void 0 !== nJ ? nJ : null == pJ ? void 0 : pJ.nextSessionId) && void 0 !== sJ ? sJ : null == qJ ? void 0 : qJ.sessionId) && void 0 !== eJ ? eJ : this.Xt,
            IJ = null !== (WJ = null !== (PJ = null !== (xJ = null == gJ ? void 0 : gJ.currentWindowId) && void 0 !== xJ ? xJ : null == pJ ? void 0 : pJ.nextWindowId) && void 0 !== PJ ? PJ : null == qJ ? void 0 : qJ.windowId) && void 0 !== WJ ? WJ : this.je;
          if (!0 === this.de && ! function(JJ) {
              return vx(JJ) || zx(JJ) || Qx(JJ)
            }(tJ)) return void(function(JJ) {
            return 2 === JJ.type || 4 === JJ.type || 3 === JJ.type && 9 !== JJ.data.source
          }(tJ) && this.he++);
          2 === tJ.type && (this.he = 0), qJ && (tJ.timestamp = qJ.lastActivityTimestamp + qJ.threshold);
          const wJ = this.ae;
          this.ae = !0, RJ ? this.kn(!0) : wJ || this.kn();
          const LJ = null === (FJ = this._instance.config.session_recording.compress_events) || void 0 === FJ || FJ;
          if (5 === tJ.type && "$json_ld" === tJ.data.tag) {
            let ZJ;
            try {
              ZJ = oe ? this.mn(oe.location.href) : void 0
            } catch (JJ) {}
            tJ.data.href = ZJ
          }
          if (this.$e > 0 || LJ && wx(tJ)) return void this.ni(tJ, LJ, jJ, IJ);
          const {
            event: AJ,
            size: bJ
          } = LJ ? Ex(tJ) : {
            event: tJ,
            size: GW(tJ)
          };
          this.Qn(tJ, AJ, bJ, jJ, IJ)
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
          }) : xW
        }
        log(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var cJ;
          null === (cJ = this._instance.sessionRecording) || void 0 === cJ || cJ.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: ZJ,
                trace: [],
                payload: [JSON.stringify(JJ)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var JJ;
          null === (JJ = this._instance.persistence) || void 0 === JJ || JJ.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(JJ) {
          this.$n(JJ), this.Rn()
        }
        oi() {
          try {
            var JJ;
            const ZJ = null == oe || null === (JJ = oe.location) || void 0 === JJ ? void 0 : JJ.href;
            if (!ZJ) return;
            const cJ = this.mn(ZJ);
            if (!cJ) return;
            return new URL(cJ).hostname || void 0
          } catch (JJ) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((JJ => 5 === (null == JJ ? void 0 : JJ.type) && !zx(JJ) && !Qx(JJ)))
        }
        li() {
          var JJ, ZJ;
          return null !== (JJ = null === (ZJ = this.re) || void 0 === ZJ ? void 0 : ZJ.getPendingTriggerConditions(this.sessionId)) && void 0 !== JJ ? JJ : []
        }
        ui(JJ) {
          if ("buffering" !== JJ) return Ss(this.ci) || this._instance.register_for_session({
            [ZW]: []
          }), void(this.ci = void 0);
          const ZJ = this.li();
          if (0 === ZJ.length) return Ss(this.ci) || this._instance.register_for_session({
            [ZW]: []
          }), void(this.ci = void 0);
          const cJ = ZJ.join(", "),
            eJ = `${this.sessionId}:${cJ}`;
          eJ !== this.ci && (this.ci = eJ, this._instance.register_for_session({
            [ZW]: ZJ
          }), nx.info(`buffering: ${cJ}`))
        }
        di() {
          var JJ;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (JJ = this._instance.persistence) || void 0 === JJ ? void 0 : JJ.hi) && pP.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, pP.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const JJ = pP.Dt(this.an);
          pP.Pt(this.an), hs(JJ) && Fs(JJ.data) && 0 !== JJ.data.length && Fs(JJ.sizes) && JJ.sizes.length === JJ.data.length && gs(JJ.size) && JJ.sessionId === this.Xt && JJ.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = JJ))
        }
        Ye() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var ZJ;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (JJ && this.fi(), this.Rt);
          const cJ = this.Rt;
          null === (ZJ = this.re) || void 0 === ZJ || ZJ.ensureSamplingDecision(this.sessionId);
          const sJ = this.Ge(),
            nJ = this.status;
          if (this.ui(nJ), "buffering" === nJ || "paused" === nJ || "disabled" === nJ || sJ) return !JJ || "active" !== nJ && "sampled" !== nJ || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== cJ) return this.Rt;
          if (cJ.data.length > 0) {
            var WJ;
            const JJ = this.oi();
            dW(cJ).forEach((ZJ => {
              try {
                var cJ;
                null === (cJ = this.Be) || void 0 === cJ || cJ.trackSize(ZJ.sessionId, ZJ.size), this.mi(eJ(eJ(eJ(eJ({
                  $snapshot_bytes: ZJ.size,
                  $snapshot_data: ZJ.data,
                  $session_id: ZJ.sessionId,
                  $window_id: ZJ.windowId,
                  $lib: qP.LIB_NAME,
                  $lib_version: qP.LIB_VERSION,
                  $snapshot_host: JJ
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (JJ) {
                nx.warn("could not capture snapshot chunk - skipping it", JJ)
              }
            })), Ss(this.pi) || (pP.Pt(this.an), this.pi = void 0), null === (WJ = this.re) || void 0 === WJ || WJ.onFlushComplete()
          }
          return this.tn()
        }
        Jn(JJ) {
          var ZJ;
          const cJ = 2 + ((null === (ZJ = this.Rt) || void 0 === ZJ ? void 0 : ZJ.data.length) || 0),
            eJ = JJ.$session_id,
            sJ = this.Rt.sessionId !== eJ;
          if (sJ || !0 !== this.de && !this.ge && this.Rt.size + JJ.$snapshot_bytes + cJ > 943718.4) {
            const ZJ = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== ZJ) return;
            sJ && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = eJ, this.Rt.windowId = JJ.$window_id
          }
          this.ge && (this.be || this.Rt.size + JJ.$snapshot_bytes + cJ > 943718.4) ? this.be = !0 : (this.Rt.size += JJ.$snapshot_bytes, this.Rt.data.push(JJ.$snapshot_data), this.Rt.sizes.push(JJ.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(JJ) {
          this._instance.capture("$snapshot", JJ, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var JJ, ZJ;
          const cJ = null === (JJ = this.Rt) || void 0 === JJ ? void 0 : JJ.data[(null === (ZJ = this.Rt) || void 0 === ZJ ? void 0 : ZJ.data.length) - 1];
          return cJ ? cJ.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let JJ = -1;
          for (let ZJ = this.Rt.data.length - 1; ZJ >= 0; ZJ--)
            if (4 === this.Rt.data[ZJ].type) {
              JJ = ZJ;
              break
            } return 0 > JJ ? this.tn() : (this.Rt.data = this.Rt.data.slice(JJ), this.Rt.sizes = this.Rt.sizes.slice(JJ), this.Rt.size = this.Rt.sizes.reduce(((JJ, ZJ) => JJ + ZJ), 0), this.Rt)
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
        qt(JJ, ZJ) {
          this._instance.register_for_session({
            [PW]: JJ
          }), nx.info(JJ.replace("_", " "), ZJ), "session_id_changed" !== JJ && this.Vt("$recording_started", eJ({
            reason: JJ
          }, ZJ))
        }
        gi(JJ) {
          var ZJ;
          return 3 === JJ.type && -1 !== Wx.indexOf(null === (ZJ = JJ.data) || void 0 === ZJ ? void 0 : ZJ.source)
        }
        ri(JJ) {
          const ZJ = this.gi(JJ);
          ZJ || !0 === this.de || JJ.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: JJ.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: cJ,
            sessionId: eJ
          } = this.Yt.checkAndGetSessionAndWindowId(!ZJ, JJ.timestamp);
          let sJ = !1;
          if (ZJ && (this.le = JJ.timestamp, this.de)) {
            const ZJ = "unknown" === this.de;
            this.de = !1, ZJ || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: JJ.type
            }), sJ = !0)
          }
          const nJ = this.Xt !== eJ,
            WJ = this.je !== cJ;
          if (this.je = cJ, this.Xt = eJ, nJ || WJ) {
            const JJ = nJ && !1 !== this.de;
            JJ && (this.de = "unknown"), this.He(JJ)
          } else if (ZJ && this.Rn(), sJ) {
            var PJ;
            const JJ = ["sampled", "active"].includes(this.status) || (null === (PJ = this.re) || void 0 === PJ ? void 0 : PJ.hasPendingTriggers(this.sessionId));
            this.he > 0 && JJ && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var JJ;
          null === (JJ = this.re) || void 0 === JJ || JJ.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var JJ;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (JJ = this.Be) || void 0 === JJ ? void 0 : JJ.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [nW]: this.yi,
            [WW]: this._e
          }
        }
        get yi() {
          var JJ, ZJ, cJ;
          return !!this.se && (null === (JJ = null === (ZJ = Fx()) || void 0 === ZJ || null === (cJ = ZJ.isRecording) || void 0 === cJ ? void 0 : cJ.call(ZJ)) || void 0 === JJ || JJ)
        }
        Dn() {
          var JJ;
          if (this.se) return;
          this._e = !0;
          const ZJ = {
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
            cJ = this._instance.config.session_recording;
          for (const [iJ, hJ] of Object.entries(cJ || {}))
            if (iJ in ZJ)
              if ("maskInputOptions" === iJ) ZJ.maskInputOptions = eJ({
                password: !0
              }, hJ);
              else if ("sampling" === iJ) {
            const JJ = null != hJ ? hJ : {},
              cJ = {};
            Ss(JJ.mousemove) || (cJ.mousemove = JJ.mousemove), Ss(JJ.mouseInteraction) || (cJ.mouseInteraction = JJ.mouseInteraction), ZJ.sampling = cJ
          } else ZJ[iJ] = hJ;
          var sJ, nJ, WJ, PJ;
          !0 === (null == cJ ? void 0 : cJ.captureJsonLd) && !0 !== ZJ.slimDOMOptions && "all" !== ZJ.slimDOMOptions && (ZJ.slimDOMOptions = eJ(eJ({}, ZJ.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (ZJ.recordCanvas = !0, ZJ.sampling = eJ(eJ({}, ZJ.sampling), {}, {
            canvas: this.dn.fps
          }), ZJ.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, ZJ.canvasResolutionScale = this.cn, ZJ.canvasMasking = {
            configured: () => {
              var JJ;
              return is(null === (JJ = this._instance.config.session_recording) || void 0 === JJ || null === (JJ = JJ.canvasCapture) || void 0 === JJ ? void 0 : JJ.maskRegionsFn)
            },
            regionsFn: JJ => {
              var ZJ;
              const cJ = null === (ZJ = this._instance.config.session_recording) || void 0 === ZJ || null === (ZJ = ZJ.canvasCapture) || void 0 === ZJ ? void 0 : ZJ.maskRegionsFn;
              if (is(cJ)) try {
                var eJ;
                return null !== (eJ = cJ(JJ)) && void 0 !== eJ ? eJ : null
              } catch (JJ) {
                return this.Ie || (this.Ie = !0, nx.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", JJ)), null
              }
            }
          }), this.ln && (ZJ.maskAllInputs = null === (sJ = this.ln.maskAllInputs) || void 0 === sJ || sJ, ZJ.maskTextSelector = null !== (nJ = this.ln.maskTextSelector) && void 0 !== nJ ? nJ : void 0, ZJ.blockSelector = null !== (WJ = this.ln.blockSelector) && void 0 !== WJ ? WJ : void 0, ZJ.maskAllElementAttributes = null !== (PJ = this.ln.maskAllElementAttributes) && void 0 !== PJ && PJ), ZJ.maskAllElementAttributes && ZJ.maskAttributeFn && (ZJ.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, nx.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const xJ = Fx();
          if (!xJ) return void nx.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (JJ = this.Bn) && void 0 !== JJ ? JJ : new tP(xJ, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (JJ, ZJ) => {
              const cJ = `Too many mutations on node '${JJ}'. Rate limiting. This could be due to SVG animations or something similar`;
              nx.info(cJ, {
                node: ZJ
              }), this.log("[SessionRecording] " + cJ, "warn")
            },
            onDroppedAttributeMutations: JJ => this.fe += JJ,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: JJ => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += JJ
            },
            requestFullSnapshot: () => this.jt()
          });
          const FJ = this.vn();
          if (this.se = xJ(eJ(eJ({
              emit: JJ => {
                this.onRRwebEmit(JJ)
              },
              plugins: FJ,
              errorHandler: (JJ, ZJ) => "rrweb" === ZJ && (this.Me || (this.Me = !0, nx.error("rrweb internal error - recording will continue but may be incomplete", JJ)), !0)
            }, ZJ), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void nx.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == cJ ? void 0 : cJ.captureJsonLd) && cs && (null == oe ? void 0 : oe.MutationObserver) && !this._n && (this._n = function(JJ, ZJ, cJ) {
            const eJ = new WeakMap,
              sJ = cJ.getCaptureState || (() => !0);
            let nJ = GP;
            const WJ = function(JJ, ZJ) {
                const cJ = ZJ.attributeFilter;
                return ZJ.maskAllElementAttributes || ZJ.maskAttributeFn || (null == cJ ? void 0 : cJ.length) && !cJ.includes("id") ? MP : cJ => {
                  const eJ = JJ.getElementById(cJ);
                  return !!eJ && "SCRIPT" !== eJ.nodeName && (!ZJ.isRecordedElement || ZJ.isRecordedElement(eJ)) && !cx(eJ, ZJ.blockClass, ZJ.blockSelector)
                }
              }(JJ, cJ),
              PJ = ZJ => {
                try {
                  const PJ = sJ();
                  if (!nJ || !1 === PJ || !ZJ.isConnected || ZJ.ownerDocument !== JJ || function(JJ, ZJ) {
                      return cx(JJ, ZJ.blockClass, ZJ.blockSelector) || cx(JJ, ZJ.maskTextClass, ZJ.maskTextSelector)
                    }(ZJ, cJ)) return;
                  const xJ = function(JJ) {
                    let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MP,
                      cJ = arguments.length > 2 ? arguments[2] : void 0;
                    if (!JJ || JJ.length > GP) return null;
                    try {
                      const eJ = JSON.parse(JJ),
                        sJ = {
                          maskUrl: cJ,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        nJ = Fs(eJ) ? eJ.map((JJ => oP(JJ, ZJ, sJ))) : oP(eJ, ZJ, sJ);
                      if (sJ.exceeded || Cs(nJ) || Fs(nJ) && (!nJ.length || nJ.some(Cs))) return null;
                      const WJ = JSON.stringify(nJ);
                      return WJ.length > 2e4 ? null : [nJ, WJ]
                    } catch (JJ) {
                      return null
                    }
                  }(ZJ.text, WJ, cJ.maskUrl);
                  if (!xJ) return void eJ.delete(ZJ);
                  const [FJ, iJ] = xJ;
                  if (Cs(PJ)) return void eJ.set(ZJ, iJ);
                  if (eJ.get(ZJ) !== iJ) {
                    if (iJ.length > nJ) return void(nJ = 0);
                    cJ.emit(FJ) && (eJ.set(ZJ, iJ), nJ -= iJ.length)
                  }
                } catch (JJ) {
                  return
                }
              };
            try {
              const cJ = new ZJ((JJ => {
                try {
                  if (!nJ || !1 === sJ()) return;
                  const ZJ = JJ => {
                    for (const ZJ of ex(JJ)) PJ(ZJ)
                  };
                  for (const cJ of JJ)
                    if ("childList" === cJ.type) Jx(cJ.target) && PJ(cJ.target), cJ.addedNodes.forEach(ZJ);
                    else if ("characterData" === cJ.type) {
                    const JJ = cJ.target.parentNode;
                    JJ && Jx(JJ) && PJ(JJ)
                  } else "attributes" === cJ.type && Jx(cJ.target) && PJ(cJ.target)
                } catch (JJ) {
                  return
                }
              }));
              return cJ.observe(JJ, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let ZJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  nJ && !1 !== sJ() && ex(JJ.documentElement).forEach((JJ => {
                    ZJ && eJ.delete(JJ), PJ(JJ)
                  }))
                },
                stop: () => cJ.disconnect()
              }
            } catch (JJ) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(cs, oe.MutationObserver, {
            maskUrl: JJ => this.mn(JJ),
            attributeFilter: ZJ.attributeFilter,
            blockClass: ZJ.blockClass,
            blockSelector: ZJ.blockSelector,
            isRecordedElement: JJ => xJ.mirror.getId(JJ) > 0,
            maskAllElementAttributes: ZJ.maskAllElementAttributes,
            maskAttributeFn: ZJ.maskAttributeFn,
            maskTextClass: ZJ.maskTextClass,
            maskTextSelector: ZJ.maskTextSelector,
            getCaptureState: () => {
              var JJ;
              return !0 !== (null === (JJ = this._instance.config.session_recording) || void 0 === JJ ? void 0 : JJ.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: JJ => this.wn(JJ)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = ps(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: ZJ,
            activePlugins: FJ.map((JJ => null == JJ ? void 0 : JJ.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(JJ, ZJ) {
          return this.Vt(JJ, ZJ)
        }
      };
      ns.__PosthogExtensions__ = ns.__PosthogExtensions__ || {}, ns.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: JJ => ({
          name: "rrweb/console@1",
          observer: Te,
          options: JJ
        }),
        getRecordNetworkPlugin: JJ => ({
          name: "rrweb/network@1",
          observer: un,
          options: JJ
        })
      }, ns.__PosthogExtensions__.rrweb = {
        record: de,
        version: "v2",
        wasMaxDepthReached: () => Zc,
        resetMaxDepthState() {
          Zc = !1, Jc = !1
        },
        getLastSnapshotCost: () => OJ,
        getMutationCost: () => eJ({}, DJ),
        getDeferredStylesheetStats: () => eJ({}, BJ),
        getDiscardedDurationSamples: () => QJ,
        getObserverInitFailures: () => fc.size ? Array.from(fc) : void 0,
        resetSnapshotCostState() {
          dJ = 0, MJ = 0, YJ = 0, zJ = 0, QJ = 0, uJ = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, OJ = null, KJ = null, lJ = [], NJ = 0, yJ = 0, DJ = {
            slowestBatchMs: 0
          }, BJ = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, ns.__PosthogExtensions__.initSessionRecording = (JJ, ZJ) => new Vx(JJ, ZJ)
    }()
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);