export const id = 69;
export const ids = [69];
export const modules = {
  44059: () => {
    ! function() {
      function PP(JP) {
        return (PP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
          return typeof PP
        } : function(PP) {
          return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
        })(JP)
      }

      function JP(JP, RP, AP) {
        return (RP = function(JP) {
          var RP = function(JP) {
            if ("object" != PP(JP) || !JP) return JP;
            var RP = JP[Symbol.toPrimitive];
            if (void 0 !== RP) {
              var AP = RP.call(JP, "string");
              if ("object" != PP(AP)) return AP;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(JP)
          }(JP);
          return "symbol" == PP(RP) ? RP : RP + ""
        }(RP)) in JP ? Object.defineProperty(JP, RP, {
          value: AP,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : JP[RP] = AP, JP
      }

      function RP(PP, JP) {
        var RP = Object.keys(PP);
        if (Object.getOwnPropertySymbols) {
          var AP = Object.getOwnPropertySymbols(PP);
          JP && (AP = AP.filter((function(JP) {
            return Object.getOwnPropertyDescriptor(PP, JP).enumerable
          }))), RP.push.apply(RP, AP)
        }
        return RP
      }

      function AP(PP) {
        for (var AP = 1; arguments.length > AP; AP++) {
          var fP = null != arguments[AP] ? arguments[AP] : {};
          AP % 2 ? RP(Object(fP), !0).forEach((function(RP) {
            JP(PP, RP, fP[RP])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(fP)) : RP(Object(fP)).forEach((function(JP) {
            Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(fP, JP))
          }))
        }
        return PP
      }

      function fP(PP, JP, RP, AP, fP, sP, SP) {
        try {
          var GP = PP[sP](SP),
            lP = GP.value
        } catch (PP) {
          return void RP(PP)
        }
        GP.done ? JP(lP) : Promise.resolve(lP).then(AP, fP)
      }

      function sP(PP) {
        return function() {
          var JP = this,
            RP = arguments;
          return new Promise((function(AP, sP) {
            var SP = PP.apply(JP, RP);

            function GP(PP) {
              fP(SP, AP, sP, GP, lP, "next", PP)
            }

            function lP(PP) {
              fP(SP, AP, sP, GP, lP, "throw", PP)
            }
            GP(void 0)
          }))
        }
      }
      const SP = ["type"];
      var GP = function(PP) {
          return PP[PP.DomContentLoaded = 0] = "DomContentLoaded", PP[PP.Load = 1] = "Load", PP[PP.FullSnapshot = 2] = "FullSnapshot", PP[PP.IncrementalSnapshot = 3] = "IncrementalSnapshot", PP[PP.Meta = 4] = "Meta", PP[PP.Custom = 5] = "Custom", PP[PP.Plugin = 6] = "Plugin", PP
        }({}),
        lP = function(PP) {
          return PP[PP.Mutation = 0] = "Mutation", PP[PP.MouseMove = 1] = "MouseMove", PP[PP.MouseInteraction = 2] = "MouseInteraction", PP[PP.Scroll = 3] = "Scroll", PP[PP.ViewportResize = 4] = "ViewportResize", PP[PP.Input = 5] = "Input", PP[PP.TouchMove = 6] = "TouchMove", PP[PP.MediaInteraction = 7] = "MediaInteraction", PP[PP.StyleSheetRule = 8] = "StyleSheetRule", PP[PP.CanvasMutation = 9] = "CanvasMutation", PP[PP.Font = 10] = "Font", PP[PP.Log = 11] = "Log", PP[PP.Drag = 12] = "Drag", PP[PP.StyleDeclaration = 13] = "StyleDeclaration", PP[PP.Selection = 14] = "Selection", PP[PP.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", PP[PP.CustomElement = 16] = "CustomElement", PP
        }({}),
        wP = function(PP) {
          return PP[PP.MouseUp = 0] = "MouseUp", PP[PP.MouseDown = 1] = "MouseDown", PP[PP.Click = 2] = "Click", PP[PP.ContextMenu = 3] = "ContextMenu", PP[PP.DblClick = 4] = "DblClick", PP[PP.Focus = 5] = "Focus", PP[PP.Blur = 6] = "Blur", PP[PP.TouchStart = 7] = "TouchStart", PP[PP.TouchMove_Departed = 8] = "TouchMove_Departed", PP[PP.TouchEnd = 9] = "TouchEnd", PP[PP.TouchCancel = 10] = "TouchCancel", PP
        }({}),
        IP = function(PP) {
          return PP[PP.Mouse = 0] = "Mouse", PP[PP.Pen = 1] = "Pen", PP[PP.Touch = 2] = "Touch", PP
        }({}),
        gP = function(PP) {
          return PP[PP["2D"] = 0] = "2D", PP[PP.WebGL = 1] = "WebGL", PP[PP.WebGL2 = 2] = "WebGL2", PP
        }({}),
        jP = function(PP) {
          return PP[PP.Play = 0] = "Play", PP[PP.Pause = 1] = "Pause", PP[PP.Seeked = 2] = "Seeked", PP[PP.VolumeChange = 3] = "VolumeChange", PP[PP.RateChange = 4] = "RateChange", PP
        }({}),
        vP = function(PP) {
          return PP[PP.Document = 0] = "Document", PP[PP.DocumentType = 1] = "DocumentType", PP[PP.Element = 2] = "Element", PP[PP.Text = 3] = "Text", PP[PP.CDATA = 4] = "CDATA", PP[PP.Comment = 5] = "Comment", PP
        }({});

      function yP(PP, JP) {
        return -1 !== PP.indexOf(JP)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var zP = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${zP.source}`, "i"), new RegExp(zP.source, "gi"), "0".repeat(32), "0".repeat(16);
      var pP = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        xP = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        LP = {};

      function HP(PP) {
        if (LP[PP]) return LP[PP];
        const JP = function(PP) {
            var JP, RP;
            const AP = null === (JP = globalThis) || void 0 === JP || null === (JP = JP.Zone) || void 0 === JP || null === (RP = JP.__symbol__) || void 0 === RP ? void 0 : RP.call(JP, PP);
            return AP && globalThis[AP] ? globalThis[AP] : void 0
          }(PP) || globalThis[PP],
          RP = JP.prototype,
          AP = PP in pP ? pP[PP] : void 0,
          fP = Boolean(AP && AP.every((PP => {
            var JP;
            return Boolean(null === (JP = Object.getOwnPropertyDescriptor(RP, PP)) || void 0 === JP || null === (JP = JP.get) || void 0 === JP ? void 0 : JP.toString().includes("[native code]"))
          }))),
          sP = PP in xP ? xP[PP] : void 0,
          SP = Boolean(sP && sP.every((PP => {
            var JP;
            return "function" == typeof RP[PP] && (null === (JP = RP[PP]) || void 0 === JP ? void 0 : JP.toString().includes("[native code]"))
          })));
        if (fP && SP) return LP[PP] = JP.prototype, JP.prototype;
        const GP = document.createElement("iframe");
        GP.style.display = "none";
        let lP = !1;
        try {
          document.body.appendChild(GP);
          const AP = GP.contentWindow;
          if (!AP) return JP.prototype;
          const fP = AP[PP].prototype;
          return fP ? (yP(wP = navigator.userAgent, "AppleWebKit") && !yP(wP, "Chrome") && (GP.classList.add("rr-block", "ph-no-capture"), GP.setAttribute("__rrwebUntaintedPrototype", PP), lP = !0), LP[PP] = fP) : RP
        } catch (PP) {
          return RP
        } finally {
          !lP && GP.parentNode && document.body.removeChild(GP)
        }
        var wP
      }
      var ZP = Object.create(null);

      function nP(PP, JP, RP) {
        var AP;
        const fP = ZP[PP],
          sP = fP[RP];
        if (sP) return sP.call(JP);
        const SP = HP(PP),
          GP = null === (AP = Object.getOwnPropertyDescriptor(SP, RP)) || void 0 === AP ? void 0 : AP.get;
        return GP ? (fP[RP] = GP, GP.call(JP)) : JP[RP]
      }
      ZP.Node = Object.create(null), ZP.ShadowRoot = Object.create(null), ZP.MutationObserver = Object.create(null), ZP.Element = Object.create(null);
      var DP, TP = {};

      function hP(PP, JP, RP) {
        const AP = `${PP}.${String(RP)}`;
        if (TP[AP]) return TP[AP].bind(JP);
        const fP = HP(PP)[RP];
        return "function" != typeof fP ? JP[RP] : (TP[AP] = fP, fP.bind(JP))
      }

      function aP() {
        return HP("MutationObserver").constructor
      }

      function YP(PP, JP, RP) {
        try {
          if (!(JP in PP)) return () => {};
          const AP = PP[JP],
            fP = {
              next: AP
            },
            sP = RP((function() {
              for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
              return fP.next.apply(this, JP)
            }));
          return "function" == typeof sP && (sP.prototype = sP.prototype || {}, Object.defineProperties(sP, {
            __rrweb_original__: {
              enumerable: !1,
              value: AP
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: fP
            }
          })), PP[JP] = sP, () => {
            if (PP[JP] === sP) return void(PP[JP] = fP.next);
            const RP = PP => {
              var JP;
              return "function" == typeof PP ? null !== (JP = PP.__rrweb_layer__) && void 0 !== JP ? JP : PP.__posthog_layer__ : void 0
            };
            let AP = PP[JP],
              SP = RP(AP);
            for (; SP;) {
              if (SP.next === sP) return void(SP.next = fP.next);
              AP = SP.next, SP = RP(AP)
            }
          }
        } catch (PP) {
          return () => {}
        }
      }
      var iP = {
        childNodes: PP => nP("Node", PP, "childNodes"),
        parentNode: PP => nP("Node", PP, "parentNode"),
        parentElement: PP => nP("Node", PP, "parentElement"),
        textContent: PP => nP("Node", PP, "textContent"),
        isConnected(PP) {
          if (void 0 === DP) {
            var JP;
            const PP = null === (JP = Object.getOwnPropertyDescriptor(HP("Node"), "isConnected")) || void 0 === JP ? void 0 : JP.get;
            DP = (null == PP ? void 0 : PP.toString().includes("[native code]")) ? PP : null
          }
          return null == DP ? void 0 : DP.call(PP)
        },
        contains: (PP, JP) => hP("Node", PP, "contains")(JP),
        getRootNode: PP => hP("Node", PP, "getRootNode")(),
        host: PP => PP && "host" in PP ? nP("ShadowRoot", PP, "host") : null,
        styleSheets: PP => PP.styleSheets,
        shadowRoot: PP => PP && "shadowRoot" in PP ? nP("Element", PP, "shadowRoot") : null,
        querySelector: (PP, JP) => hP("Element", PP, "querySelector")(JP),
        querySelectorAll: (PP, JP) => hP("Element", PP, "querySelectorAll")(JP),
        mutationObserver: aP,
        patch: YP
      };

      function WP() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (PP) {}
        return Date.now()
      }
      var mP = 0,
        OP = 0;

      function rP() {
        mP += 1
      }

      function XP() {
        return mP
      }

      function oP(PP, JP) {
        return (JP !== mP || PP > 6e4) && (OP += 1, !0)
      }
      var NP = 0,
        cP = 0,
        FP = 0,
        kP = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        qP = null,
        eP = null,
        dP = [],
        KP = 0,
        BP = 0,
        QP = {
          slowestBatchMs: 0
        },
        CP = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function MP(PP) {
        var JP;
        (NP += 1) > 1 || (kP = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, dP = [], KP = 0, eP = (JP = PP) && JP > 0 ? JP : null, cP = WP(), FP = mP)
      }

      function UP() {
        return 0 === NP ? qP || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (NP -= 1) > 0 ? kP : (kP.durationMs = WP() - cP, kP.deferredStylesheetCount = KP, CP.deferredCount += KP, eP = null, oP(kP.durationMs, FP) ? kP : qP = kP)
      }

      function tP(PP, JP, RP) {
        let AP = PP.length;
        if (RP >= 32) return AP;
        for (let fP = 0; PP.length > fP; fP++) {
          const sP = PP[fP];
          try {
            const PP = sP.cssRules;
            if (PP && PP.length) AP += tP(PP, JP, RP + 1);
            else if (JP && sP.styleSheet) {
              const PP = sP.styleSheet;
              if (!JP.has(PP)) {
                JP.add(PP);
                const fP = PP.rules || PP.cssRules;
                fP && (AP += tP(fP, JP, RP + 1))
              }
            }
          } catch (PP) {}
        }
        return AP
      }

      function bP(PP) {
        if (0 === NP) return;
        const JP = tP(PP, null, 0);
        kP.cssRuleCount += JP, BP > 0 && (kP.nonDeferrableCssRuleCount += JP)
      }

      function VP(PP) {
        BP += 1;
        try {
          return PP()
        } finally {
          BP -= 1
        }
      }

      function EP(PP) {
        NP > 0 && (kP.stylesheetMs += PP)
      }

      function uP(PP) {
        if (0 === NP || null === eP) return !1;
        const JP = kP.cssRuleCount - kP.nonDeferrableCssRuleCount;
        return JP >= eP || JP + function(PP) {
          try {
            const JP = PP && (PP.rules || PP.cssRules);
            if (!JP) return 0;
            const RP = new WeakSet;
            return RP.add(PP), tP(JP, RP, 0)
          } catch (PP) {
            return 0
          }
        }(PP) > eP
      }

      function PJ() {
        const PP = dP;
        return dP = [], PP
      }

      function JJ() {
        CP.failedCount += 1
      }

      function RJ(PP) {
        PP > 0 && (CP.abandonedCount += PP)
      }

      function AJ(PP) {
        return AJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
          return typeof PP
        } : function(PP) {
          return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
        }, AJ(PP)
      }

      function fJ(PP, JP, RP) {
        return (JP = function(PP) {
          var JP = function(PP) {
            if ("object" != AJ(PP) || !PP) return PP;
            var JP = PP[Symbol.toPrimitive];
            if (void 0 !== JP) {
              var RP = JP.call(PP, "string");
              if ("object" != AJ(RP)) return RP;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(PP)
          }(PP);
          return "symbol" == AJ(JP) ? JP : JP + ""
        }(JP)) in PP ? Object.defineProperty(PP, JP, {
          value: RP,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : PP[JP] = RP, PP
      }

      function sJ(PP) {
        return PP.nodeType === PP.ELEMENT_NODE
      }

      function SJ(PP) {
        const JP = PP && "host" in PP && "mode" in PP && iP.host(PP) || null;
        return Boolean(JP && "shadowRoot" in JP && iP.shadowRoot(JP) === PP)
      }

      function GJ(PP) {
        return "[object ShadowRoot]" === {}.toString.call(PP)
      }

      function lJ(PP) {
        return PP.includes(" background-clip: text;") && !PP.includes(" -webkit-background-clip: text;") && (PP = PP.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), PP
      }

      function wJ(PP) {
        const {
          cssText: JP
        } = PP;
        if (3 > JP.split('"').length) return JP;
        const RP = ["@import", `url(${JSON.stringify(PP.href)})`];
        return "" === PP.layerName ? RP.push("layer") : PP.layerName && RP.push(`layer(${PP.layerName})`), PP.supportsText && RP.push(`supports(${PP.supportsText})`), PP.media.length && RP.push(PP.media.mediaText), RP.join(" ") + ";"
      }
      var IJ = 0;

      function gJ(PP) {
        const JP = 0 === IJ,
          RP = JP ? WP() : 0;
        IJ += 1;
        try {
          const JP = PP.rules || PP.cssRules;
          if (!JP) return null;
          bP(JP);
          let RP = PP.href;
          return !RP && PP.ownerNode && (RP = PP.ownerNode.baseURI), lJ(Array.from(JP, (PP => jJ(PP, RP))).join(""))
        } catch (PP) {
          return null
        } finally {
          IJ -= 1, JP && EP(WP() - RP)
        }
      }

      function jJ(PP, JP) {
        if (yJ(PP)) {
          let JP;
          try {
            JP = gJ(PP.styleSheet) || wJ(PP)
          } catch (RP) {
            JP = PP.cssText
          }
          try {
            var RP;
            if (JP && (null === (RP = PP.styleSheet) || void 0 === RP ? void 0 : RP.href)) return mJ(JP, PP.styleSheet.href)
          } catch (PP) {}
          return JP
        } {
          let RP = PP.cssText;
          return zJ(PP) && PP.selectorText.includes(":") && (RP = vJ(RP)), JP ? mJ(RP, JP) : RP
        }
      }

      function vJ(PP) {
        return PP.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function yJ(PP) {
        return "styleSheet" in PP
      }

      function zJ(PP) {
        return "selectorText" in PP
      }
      var pJ = /^-?[A-Za-z_][\w-]*$/,
        xJ = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var LJ = class {
        constructor() {
          fJ(this, "idNodeMap", new Map), fJ(this, "nodeMetaMap", new WeakMap)
        }
        getId(PP) {
          var JP, RP;
          return PP && null !== (JP = null === (RP = this.getMeta(PP)) || void 0 === RP ? void 0 : RP.id) && void 0 !== JP ? JP : -1
        }
        hSP(PP) {
          return this.idNodeMap.get(PP) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(PP) {
          return this.nodeMetaMap.get(PP) || null
        }
        removeNodeFromMap(PP) {
          const JP = this.getId(PP);
          if (this.idNodeMap.delete(JP), PP.childNodes && PP.childNodes.forEach((PP => this.removeNodeFromMap(PP))), sJ(PP)) {
            const JP = iP.shadowRoot(PP);
            JP && this.removeNodeFromMap(JP), "IFRAME" === PP.nodeName && PP.contentDocument && this.removeNodeFromMap(PP.contentDocument)
          }
        }
        has(PP) {
          return this.idNodeMap.has(PP)
        }
        hasNode(PP) {
          return this.nodeMetaMap.has(PP)
        }
        add(PP, JP) {
          this.idNodeMap.set(JP.id, PP), this.nodeMetaMap.set(PP, JP)
        }
        replace(PP, JP) {
          const RP = this.hSP(PP);
          if (RP) {
            const PP = this.nodeMetaMap.get(RP);
            PP && this.nodeMetaMap.set(JP, PP)
          }
          this.idNodeMap.set(PP, JP)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function HJ(PP) {
        let {
          element: JP,
          maskInputOptions: RP,
          tagName: AP,
          type: fP,
          value: sP,
          maskInputFn: SP
        } = PP, GP = sP || "";
        const lP = fP && ZJ(fP);
        return (RP[AP.toLowerCase()] || lP && RP[lP]) && (GP = SP ? SP(GP, JP) : "*".repeat(GP.length)), GP
      }

      function ZJ(PP) {
        return PP.toLowerCase()
      }
      var nJ = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function DJ(PP) {
        let {
          element: JP,
          name: RP,
          value: AP,
          maskAllElementAttributes: fP,
          maskAttributeFn: sP,
          isGenerated: SP = !1
        } = PP;
        return AP ? fP ? SP && nJ.has(ZJ(RP)) ? AP : "*".repeat(AP.length) : sP ? sP(RP, AP, JP) : AP : AP
      }
      var TJ = "__rrweb_original__";

      function hJ(PP) {
        try {
          const JP = PP.type;
          return PP.hasAttribute("data-rr-is-password") ? "password" : JP ? ZJ(JP) : null
        } catch (PP) {
          return null
        }
      }
      var aJ = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        YJ = /^(?:[a-z+]+:)?\/\//i,
        iJ = /^www\..*/i,
        WJ = /^(data:)([^,]*),(.*)/i;

      function mJ(PP, JP) {
        return (PP || "").replace(aJ, ((PP, RP, AP, fP, sP, SP) => {
          const GP = AP || sP || SP,
            lP = RP || fP || "";
          if (!GP) return PP;
          if (YJ.test(GP) || iJ.test(GP)) return `url(${lP}${GP}${lP})`;
          if (WJ.test(GP)) return `url(${lP}${GP}${lP})`;
          if ("/" === GP[0]) return `url(${lP}${function(PP){let JP="";return JP=PP.indexOf("//")>-1?PP.split("/").slice(0,3).join("/"):PP.split("/")[0],JP=JP.split("?")[0],JP}(JP)+GP}${lP})`;
          const wP = JP.split("/"),
            IP = GP.split("/");
          wP.pop();
          for (const JP of IP) "." !== JP && (".." === JP ? wP.pop() : wP.push(JP));
          return `url(${lP}${wP.join("/")}${lP})`
        }))
      }
      var OJ, rJ, XJ = new Map,
        oJ = 1,
        NJ = new RegExp("[^a-z0-9-_:]");

      function cJ() {
        return oJ++
      }
      var FJ = !1,
        kJ = /^[^ \t\n\r\u000c]+/,
        qJ = /^[, \t\n\r\u000c]+/,
        eJ = new WeakMap;

      function dJ(PP, JP) {
        return JP && "" !== JP.trim() ? KJ(PP, JP) : JP
      }

      function KJ(PP, JP) {
        let RP = eJ.get(PP);
        if (RP || (RP = PP.createElement("a"), eJ.set(PP, RP)), JP) {
          if (JP.startsWith("blob:") || JP.startsWith("data:")) return JP
        } else JP = "";
        return RP.setAttribute("href", JP), RP.href
      }

      function BJ(PP, JP) {
        return (null == JP ? void 0 : JP.maxBase64ImageLength) ? function(PP, JP) {
          return JP && PP.length > JP ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : PP
        }(PP, JP.maxBase64ImageLength) : PP
      }

      function QJ(PP, JP, RP, AP, fP, sP) {
        if (!AP) return AP;
        if ("src" === RP || "href" === RP && ("use" !== JP || "#" !== AP[0])) {
          if ("link" === JP && fP) {
            var SP;
            const PP = null === (SP = fP.sheet) || void 0 === SP ? void 0 : SP.href;
            if (PP) return PP
          }
          const RP = dJ(PP, AP);
          if (RP.startsWith("data:")) {
            if ("img" === JP && fP) {
              let PP = RP;
              return ((null == sP ? void 0 : sP.type) || void 0 !== (null == sP ? void 0 : sP.quality)) && (PP = function(PP, JP, RP, AP) {
                if (1e5 > JP.length) return JP;
                if (!PP.complete || 0 === PP.naturalWidth) return JP;
                if (PP.naturalWidth > 4096 || PP.naturalHeight > 4096) return JP;
                const fP = XJ.get(JP);
                if (fP && fP.type === RP && fP.quality === AP) return fP.result;
                try {
                  const fP = document.createElement("canvas");
                  fP.width = PP.naturalWidth, fP.height = PP.naturalHeight;
                  const sP = fP.getContext("2d");
                  if (!sP) return JP;
                  sP.drawImage(PP, 0, 0);
                  const SP = fP.toDataURL(RP || "image/webp", null != AP ? AP : .4),
                    GP = JP.length > SP.length ? SP : JP;
                  if (XJ.size >= 10) {
                    const PP = XJ.keys().next().value;
                    void 0 !== PP && XJ.delete(PP)
                  }
                  return XJ.set(JP, {
                    type: RP,
                    quality: AP,
                    result: GP
                  }), GP
                } catch (PP) {
                  return JP
                }
              }(fP, RP, sP.type, sP.quality)), BJ(PP, sP)
            }
            if ("image" === JP) return BJ(RP, sP)
          }
          return RP
        }
        if ("xlink:href" === RP && "#" !== AP[0]) {
          const RP = dJ(PP, AP);
          return "image" === JP && RP.startsWith("data:") ? BJ(RP, sP) : RP
        }
        return "background" !== RP || "table" !== JP && "td" !== JP && "th" !== JP ? "srcset" === RP ? function(PP, JP) {
          if ("" === JP.trim()) return JP;
          let RP = 0;

          function AP(PP) {
            let AP;
            const fP = PP.exec(JP.substring(RP));
            return fP ? (AP = fP[0], RP += AP.length, AP) : ""
          }
          const fP = [];
          for (; AP(qJ), JP.length > RP;) {
            let sP = AP(kJ);
            if ("," === sP.slice(-1)) sP = dJ(PP, sP.substring(0, sP.length - 1)), fP.push(sP);
            else {
              let AP = "";
              sP = dJ(PP, sP);
              let SP = !1;
              for (;;) {
                const PP = JP.charAt(RP);
                if ("" === PP) {
                  fP.push((sP + AP).trim());
                  break
                }
                if (SP) ")" === PP && (SP = !1);
                else {
                  if ("," === PP) {
                    RP += 1, fP.push((sP + AP).trim());
                    break
                  }
                  "(" === PP && (SP = !0)
                }
                AP += PP, RP += 1
              }
            }
          }
          return fP.join(", ")
        }(PP, AP) : "style" === RP ? mJ(AP, KJ(PP)) : "object" === JP && "data" === RP ? dJ(PP, AP) : AP : dJ(PP, AP)
      }

      function CJ(PP, JP, RP) {
        return ("video" === PP || "audio" === PP) && "autoplay" === ZJ(JP)
      }

      function MJ(PP) {
        return "string" == typeof PP && ZJ(PP).split(/\s+/).includes("stylesheet")
      }

      function UJ(PP, JP, RP) {
        if (!PP) return !1;
        if (PP.nodeType !== PP.ELEMENT_NODE) return !!RP && UJ(iP.parentNode(PP), JP, RP);
        for (let AP = PP.classList.length; AP--;)
          if (JP.test(PP.classList[AP])) return !0;
        return !!RP && UJ(iP.parentNode(PP), JP, RP)
      }

      function tJ(PP, JP, RP, AP) {
        let fP;
        if (sJ(PP)) {
          if (fP = PP, !iP.childNodes(fP).length) return !1
        } else {
          if (null === iP.parentElement(PP)) return !1;
          fP = iP.parentElement(PP)
        }
        try {
          if ("string" == typeof JP) {
            if (AP) {
              if (fP.closest(`.${JP}`)) return !0
            } else if (fP.classList.contains(JP)) return !0
          } else if (UJ(fP, JP, AP)) return !0;
          if (RP)
            if (AP) {
              if (fP.closest(RP)) return !0
            } else if (fP.matches(RP)) return !0
        } catch (PP) {}
        return !1
      }

      function bJ(PP, JP, RP) {
        const AP = PP.removeEventListener;
        "function" == typeof AP && AP.call(PP, JP, RP)
      }
      var VJ = new Map;

      function EJ(PP, JP) {
        return Array.from(PP.styleSheets).find((PP => PP.href === JP))
      }

      function uJ(PP) {
        return null == PP ? "" : PP.toLowerCase()
      }
      var PR = !1,
        JR = !1;

      function RR(PP, JP) {
        const {
          doc: RP,
          mirror: AP,
          blockClass: fP,
          blockSelector: sP,
          maskTextClass: SP,
          maskTextSelector: GP,
          skipChild: lP = !1,
          inlineStylesheet: wP = !0,
          maskInputOptions: IP = {},
          maskTextFn: gP,
          maskInputFn: jP,
          maskAllElementAttributes: yP = !1,
          maskAttributeFn: zP,
          slimDOMOptions: pP,
          dataURLOptions: xP = {},
          inlineImages: LP = !1,
          recordCanvas: HP = !1,
          canvasMaskingConfigured: ZP,
          onSerialize: nP,
          onIframeLoad: DP,
          iframeLoadTimeout: TP = 5e3,
          onIframeListenerRegistered: hP,
          onStylesheetLoad: aP,
          stylesheetLoadTimeout: YP = 5e3,
          keepIframeSrcFn: WP = () => !1,
          newlyAddedElement: mP = !1,
          depth: OP = 0,
          maxDepth: rP = 50
        } = JP;
        let {
          needsMask: XP
        } = JP, {
          preserveWhiteSpace: oP = !0
        } = JP;
        if (OP >= rP) return JR = !0, PR || (PR = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${rP}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        XP || (XP = tJ(PP, SP, GP, void 0 === XP)), NP > 0 && (kP.nodeCount += 1);
        const cP = function(PP, JP) {
          const {
            doc: RP,
            mirror: AP,
            blockClass: fP,
            blockSelector: sP,
            needsMask: SP,
            inlineStylesheet: GP,
            maskInputOptions: lP = {},
            maskTextFn: wP,
            maskInputFn: IP,
            maskAllElementAttributes: gP = !1,
            maskAttributeFn: jP,
            dataURLOptions: yP = {},
            inlineImages: zP,
            recordCanvas: pP,
            canvasMaskingConfigured: xP,
            keepIframeSrcFn: LP,
            newlyAddedElement: HP = !1
          } = JP, ZP = function(PP, JP) {
            if (!JP.hasNode(PP)) return;
            const RP = JP.getId(PP);
            return 1 === RP ? void 0 : RP
          }(RP, AP);
          switch (PP.nodeType) {
            case PP.DOCUMENT_NODE:
              return "CSS1Compat" !== PP.compatMode ? {
                type: vP.Document,
                childNodes: [],
                compatMode: PP.compatMode
              } : {
                type: vP.Document,
                childNodes: []
              };
            case PP.DOCUMENT_TYPE_NODE:
              return {
                type: vP.DocumentType, name: PP.name, publicId: PP.publicId, systemId: PP.systemId, rootId: ZP
              };
            case PP.ELEMENT_NODE:
              return function(PP, JP) {
                const {
                  doc: RP,
                  blockClass: AP,
                  blockSelector: fP,
                  inlineStylesheet: sP,
                  maskInputOptions: SP = {},
                  maskInputFn: GP,
                  maskAllElementAttributes: lP = !1,
                  maskAttributeFn: wP,
                  dataURLOptions: IP = {},
                  inlineImages: gP,
                  recordCanvas: jP,
                  canvasMaskingConfigured: yP,
                  keepIframeSrcFn: zP,
                  newlyAddedElement: pP = !1,
                  rootId: xP
                } = JP, LP = function(PP, JP, RP) {
                  try {
                    if ("string" == typeof JP) {
                      if (PP.classList.contains(JP)) return !0
                    } else
                      for (let RP = PP.classList.length; RP--;)
                        if (JP.test(PP.classList[RP])) return !0;
                    if (RP) return PP.matches(RP)
                  } catch (PP) {}
                  return !1
                }(PP, AP, fP), HP = function(PP) {
                  if (PP instanceof HTMLFormElement) return "form";
                  const JP = ZJ(PP.tagName);
                  return NJ.test(JP) ? "div" : JP
                }(PP), ZP = new Set;
                let nP = {};
                const DP = PP.attributes.length;
                for (let vP = 0; DP > vP; vP++) {
                  const JP = PP.attributes[vP];
                  CJ(HP, JP.name) || (nP[JP.name] = QJ(RP, HP, ZJ(JP.name), JP.value, PP, IP))
                }
                if ("link" === HP && sP && !LP && MJ(nP.rel)) {
                  let JP = PP.sheet;
                  if (!JP) {
                    const AP = function(PP) {
                      return PP.href
                    }(PP);
                    AP && (JP = EJ(RP, AP), !JP && AP.includes(".css")) && (JP = EJ(RP, window.location.origin + "/" + AP.replace(window.location.href, "")))
                  }
                  let AP = null;
                  JP && (uP(JP) ? NP > 0 && (dP.push(PP), KP += 1) : AP = gJ(JP)), AP && (delete nP.rel, delete nP.href, nP._cssText = AP)
                }
                var TP;
                if ("style" === HP && PP.sheet && !(PP.innerText || iP.textContent(PP) || "").trim().length) {
                  const JP = VP((() => gJ(PP.sheet)));
                  JP && (nP._cssText = JP)
                }
                if ("input" === HP || "textarea" === HP || "select" === HP) {
                  const JP = PP.value,
                    RP = PP.checked;
                  "radio" !== nP.type && "checkbox" !== nP.type && "submit" !== nP.type && "button" !== nP.type && JP ? nP.value = HJ({
                    element: PP,
                    type: hJ(PP),
                    tagName: HP,
                    value: JP,
                    maskInputOptions: SP,
                    maskInputFn: GP
                  }) : RP && (nP.checked = RP)
                }
                if ("option" === HP && (PP.selected && !SP.select ? nP.selected = !0 : delete nP.selected), "dialog" === HP && PP.open) {
                  try {
                    nP.rr_open_mode = PP.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (PP) {
                    nP.rr_open_mode = "modal", nP.ph_rr_could_not_detect_modal = !0
                  }
                  ZP.add("rr_open_mode")
                }
                if ("canvas" === HP && jP && !(null == yP ? void 0 : yP())) try {
                  if ("2d" === PP.__context)(function(PP) {
                    const JP = PP.getContext("2d");
                    if (!JP) return !0;
                    for (let RP = 0; PP.width > RP; RP += 50)
                      for (let AP = 0; PP.height > AP; AP += 50) {
                        const fP = JP.getImageData,
                          sP = TJ in fP ? fP[TJ] : fP;
                        let SP;
                        try {
                          SP = sP.call(JP, RP, AP, Math.min(50, PP.width - RP), Math.min(50, PP.height - AP))
                        } catch (PP) {
                          return !1
                        }
                        if (new Uint32Array(SP.data.buffer).some((PP => 0 !== PP))) return !1
                      }
                    return !0
                  })(PP) || (nP.rr_dataURL = PP.toDataURL(IP.type, IP.quality));
                  else if (!("__context" in PP)) {
                    const JP = PP.toDataURL(IP.type, IP.quality),
                      AP = RP.createElement("canvas");
                    AP.width = PP.width, AP.height = PP.height, JP !== AP.toDataURL(IP.type, IP.quality) && (nP.rr_dataURL = JP)
                  }
                } catch (PP) {
                  "SecurityError" === (null == (TP = PP) ? void 0 : TP.name) ? FJ || (FJ = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", TP)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", TP)
                }
                let hP, aP = !1;
                if ("img" === HP && gP) {
                  OJ || (OJ = RP.createElement("canvas"), rJ = OJ.getContext("2d"));
                  const JP = PP,
                    AP = JP.currentSrc || JP.getAttribute("src") || "<unknown-src>",
                    fP = JP.crossOrigin,
                    sP = (JP, RP) => aP ? DJ({
                      element: PP,
                      name: JP,
                      value: RP,
                      maskAllElementAttributes: lP,
                      maskAttributeFn: wP
                    }) : RP,
                    SP = () => {
                      bJ(JP, "load", SP);
                      try {
                        OJ.width = JP.naturalWidth, OJ.height = JP.naturalHeight, rJ.drawImage(JP, 0, 0);
                        const PP = OJ.toDataURL(IP.type, IP.quality);
                        nP.rr_dataURL = sP("rr_dataURL", PP)
                      } catch (PP) {
                        if ("anonymous" !== JP.crossOrigin) return JP.crossOrigin = "anonymous", void(JP.complete && 0 !== JP.naturalWidth ? SP() : JP.addEventListener("load", SP));
                        console.warn(`Cannot inline img src=${AP}! Error: ${PP}`)
                      }
                      "anonymous" === JP.crossOrigin && (fP ? nP.crossOrigin = sP("crossOrigin", fP) : JP.removeAttribute("crossorigin"))
                    };
                  JP.complete && 0 !== JP.naturalWidth ? SP() : JP.addEventListener("load", SP)
                }
                if ("audio" === HP || "video" === HP) {
                  const JP = nP;
                  JP.rr_mediaState = PP.paused ? "paused" : "played", ZP.add("rr_mediaState"), JP.rr_mediaCurrentTime = PP.currentTime, JP.rr_mediaPlaybackRate = PP.playbackRate, JP.rr_mediaMuted = PP.muted, JP.rr_mediaLoop = PP.loop, JP.rr_mediaVolume = PP.volume
                }
                if (pP || (PP.scrollLeft && (nP.rr_scrollLeft = PP.scrollLeft), PP.scrollTop && (nP.rr_scrollTop = PP.scrollTop)), LP) {
                  var YP, WP, mP;
                  const {
                    width: JP,
                    height: AP,
                    left: fP,
                    top: sP
                  } = PP.getBoundingClientRect(), SP = null === (YP = RP.defaultView) || void 0 === YP ? void 0 : YP.getComputedStyle(PP);
                  nP = {
                    class: nP.class,
                    rr_width: `${JP}px`,
                    rr_height: `${AP}px`,
                    rr_left: `${Math.floor(fP+((null===(WP=RP.defaultView)||void 0===WP?void 0:WP.scrollX)||0))}px`,
                    rr_top: `${Math.floor(sP+((null===(mP=RP.defaultView)||void 0===mP?void 0:mP.scrollY)||0))}px`
                  }, ZP.add("rr_width"), ZP.add("rr_height"), ZP.add("rr_left"), ZP.add("rr_top"), SP && (nP.rr_position = SP.position || "static", ZP.add("rr_position"), SP.transform && "none" !== SP.transform && (nP.rr_transform = SP.transform, ZP.add("rr_transform")), SP.display && SP.display.startsWith("inline") && (nP.rr_display = SP.display, ZP.add("rr_display")))
                }
                if ("iframe" !== HP || zP(nP.src) || (PP.contentDocument || (nP.rr_src = nP.src), delete nP.src), lP || wP)
                  for (const [vP, iP] of Object.entries(nP)) "string" != typeof iP && null !== iP || (nP[vP] = DJ({
                    element: PP,
                    name: vP,
                    value: iP,
                    maskAllElementAttributes: lP,
                    maskAttributeFn: wP,
                    isGenerated: ZP.has(vP)
                  }));
                aP = !0;
                try {
                  customElements.get(HP) && (hP = !0)
                } catch (PP) {}
                return {
                  type: vP.Element,
                  tagName: HP,
                  attributes: nP,
                  childNodes: [],
                  isSVG: (OP = PP, Boolean("svg" === OP.tagName || OP.ownerSVGElement) || void 0),
                  needBlock: LP,
                  rootId: xP,
                  isCustom: hP
                };
                var OP
              }(PP, {
                doc: RP,
                blockClass: fP,
                blockSelector: sP,
                inlineStylesheet: GP,
                maskInputOptions: lP,
                maskInputFn: IP,
                maskAllElementAttributes: gP,
                maskAttributeFn: jP,
                dataURLOptions: yP,
                inlineImages: zP,
                recordCanvas: pP,
                canvasMaskingConfigured: xP,
                keepIframeSrcFn: LP,
                newlyAddedElement: HP,
                rootId: ZP
              });
            case PP.TEXT_NODE:
              return function(PP, JP) {
                const {
                  needsMask: RP,
                  maskTextFn: AP,
                  rootId: fP
                } = JP, sP = iP.parentNode(PP), SP = sP && sP.tagName;
                let GP = iP.textContent(PP);
                const lP = "STYLE" === SP || void 0,
                  wP = "SCRIPT" === SP || void 0;
                if (lP && GP) {
                  try {
                    var IP;
                    if (PP.nextSibling || PP.previousSibling);
                    else if (uP(sP.sheet));
                    else if (null === (IP = sP.sheet) || void 0 === IP ? void 0 : IP.cssRules) {
                      const PP = gJ(sP.sheet);
                      PP && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(PP) && (GP = PP)
                    }
                  } catch (JP) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${JP}`, PP)
                  }
                  GP = mJ(GP, KJ(JP.doc))
                }
                return wP && (GP = "SCRIPT_PLACEHOLDER"), !lP && !wP && GP && RP && (GP = AP ? AP(GP, iP.parentElement(PP)) : GP.replace(/[\S]/g, "*")), {
                  type: vP.Text,
                  textContent: GP || "",
                  isStyle: lP,
                  rootId: fP
                }
              }(PP, {
                doc: RP,
                needsMask: SP,
                maskTextFn: wP,
                rootId: ZP
              });
            case PP.CDATA_SECTION_NODE:
              return {
                type: vP.CDATA, textContent: "", rootId: ZP
              };
            case PP.COMMENT_NODE:
              return {
                type: vP.Comment, textContent: iP.textContent(PP) || "", rootId: ZP
              };
            default:
              return !1
          }
        }(PP, {
          doc: RP,
          mirror: AP,
          blockClass: fP,
          blockSelector: sP,
          needsMask: XP,
          inlineStylesheet: wP,
          maskInputOptions: IP,
          maskTextFn: gP,
          maskInputFn: jP,
          maskAllElementAttributes: yP,
          maskAttributeFn: zP,
          dataURLOptions: xP,
          inlineImages: LP,
          recordCanvas: HP,
          canvasMaskingConfigured: ZP,
          keepIframeSrcFn: WP,
          newlyAddedElement: mP
        });
        if (!cP) return console.warn(PP, "not serialized"), null;
        let FP;
        FP = AP.hasNode(PP) ? AP.getId(PP) : function(PP, JP) {
          if (JP.comment && PP.type === vP.Comment) return !0;
          if (PP.type === vP.Element) {
            if (JP.script && ("script" === PP.tagName || "link" === PP.tagName && ("preload" === PP.attributes.rel && "script" === PP.attributes.as || "modulepreload" === PP.attributes.rel) || "link" === PP.tagName && "prefetch" === PP.attributes.rel && "string" == typeof PP.attributes.href && "js" === function(PP) {
                var JP;
                let RP;
                try {
                  RP = new URL(PP, window.location.href)
                } catch (PP) {
                  return null
                }
                const AP = RP.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (JP = null == AP ? void 0 : AP[1]) && void 0 !== JP ? JP : null
              }(PP.attributes.href))) return !0;
            if (JP.headFavicon && ("link" === PP.tagName && "shortcut icon" === PP.attributes.rel || "meta" === PP.tagName && (uJ(PP.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === uJ(PP.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(uJ(PP.attributes.rel))))) return !0;
            if ("meta" === PP.tagName) {
              if (JP.headMetaDescKeywords && uJ(PP.attributes.name).match(/^description|keywords$/)) return !0;
              if (JP.headMetaSocial && (uJ(PP.attributes.property).match(/^(og|twitter|fb):/) || uJ(PP.attributes.name).match(/^(og|twitter):/) || "pinterest" === uJ(PP.attributes.name))) return !0;
              if (JP.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(uJ(PP.attributes.name))) return !0;
              if (JP.headMetaHttpEquiv && void 0 !== PP.attributes["http-equiv"]) return !0;
              if (JP.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(uJ(PP.attributes.name)) || uJ(PP.attributes.property).match(/^article:/) || uJ(PP.attributes.property).match(/^product:/))) return !0;
              if (JP.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(uJ(PP.attributes.name))) return !0
            }
          }
          return !1
        }(cP, pP) || !oP && cP.type === vP.Text && !cP.isStyle && !cP.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : cJ();
        const qP = Object.assign(cP, {
          id: FP
        });
        if (AP.add(PP, qP), -2 === FP) return null;
        nP && nP(PP);
        let eP = !lP;
        if (qP.type === vP.Element) {
          eP = eP && !qP.needBlock, delete qP.needBlock;
          const JP = iP.shadowRoot(PP);
          JP && GJ(JP) && (qP.isShadowHost = !0)
        }
        if ((qP.type === vP.Document || qP.type === vP.Element) && eP) {
          pP.headWhitespace && qP.type === vP.Element && "head" === qP.tagName && (oP = !1);
          const JP = {
            doc: RP,
            mirror: AP,
            blockClass: fP,
            blockSelector: sP,
            needsMask: XP,
            maskTextClass: SP,
            maskTextSelector: GP,
            skipChild: lP,
            inlineStylesheet: wP,
            maskInputOptions: IP,
            maskTextFn: gP,
            maskInputFn: jP,
            maskAllElementAttributes: yP,
            maskAttributeFn: zP,
            slimDOMOptions: pP,
            dataURLOptions: xP,
            inlineImages: LP,
            recordCanvas: HP,
            canvasMaskingConfigured: ZP,
            preserveWhiteSpace: oP,
            onSerialize: nP,
            onIframeLoad: DP,
            iframeLoadTimeout: TP,
            onIframeListenerRegistered: hP,
            onStylesheetLoad: aP,
            stylesheetLoadTimeout: YP,
            keepIframeSrcFn: WP,
            depth: OP + 1,
            maxDepth: rP
          };
          if (qP.type === vP.Element && "textarea" === qP.tagName && void 0 !== qP.attributes.value);
          else
            for (const RP of Array.from(iP.childNodes(PP))) {
              const PP = RR(RP, JP);
              PP && qP.childNodes.push(PP)
            }
          let mP = null;
          if (sJ(PP) && (mP = iP.shadowRoot(PP)))
            for (const PP of Array.from(iP.childNodes(mP))) {
              const RP = RR(PP, JP);
              RP && (GJ(mP) && (RP.isShadow = !0), qP.childNodes.push(RP))
            }
        }
        const BP = iP.parentNode(PP);
        if (BP && SJ(BP) && GJ(BP) && (qP.isShadow = !0), qP.type === vP.Element && "iframe" === qP.tagName) {
          const JP = function(PP, JP, RP) {
            const AP = () => {},
              fP = PP.contentWindow;
            if (!fP) return AP;
            let sP;
            try {
              sP = fP.document.readyState
            } catch (PP) {
              return AP
            }
            const SP = () => JP();
            if ("complete" !== sP) {
              let AP = !1,
                fP = null;
              const sP = () => {
                  AP || (AP = !0, null !== fP && (clearTimeout(fP), fP = null), bJ(PP, "load", GP), PP.addEventListener("load", SP), JP())
                },
                GP = () => sP();
              return fP = setTimeout(sP, RP), PP.addEventListener("load", GP), () => {
                null !== fP && (clearTimeout(fP), fP = null), AP ? bJ(PP, "load", SP) : (AP = !0, bJ(PP, "load", GP))
              }
            }
            const GP = "about:blank";
            let lP;
            try {
              lP = fP.location.href
            } catch (PP) {
              return AP
            }
            if (lP !== GP || PP.src === GP || "" === PP.src) {
              const RP = setTimeout(JP, 0);
              return PP.addEventListener("load", SP), () => {
                clearTimeout(RP), bJ(PP, "load", SP)
              }
            }
            return PP.addEventListener("load", SP), () => {
              bJ(PP, "load", SP)
            }
          }(PP, (() => {
            const JP = PP.contentDocument;
            if (JP && DP) {
              const RP = RR(JP, {
                doc: JP,
                mirror: AP,
                blockClass: fP,
                blockSelector: sP,
                needsMask: XP,
                maskTextClass: SP,
                maskTextSelector: GP,
                skipChild: !1,
                inlineStylesheet: wP,
                maskInputOptions: IP,
                maskTextFn: gP,
                maskInputFn: jP,
                maskAllElementAttributes: yP,
                maskAttributeFn: zP,
                slimDOMOptions: pP,
                dataURLOptions: xP,
                inlineImages: LP,
                recordCanvas: HP,
                canvasMaskingConfigured: ZP,
                preserveWhiteSpace: oP,
                onSerialize: nP,
                onIframeLoad: DP,
                iframeLoadTimeout: TP,
                onIframeListenerRegistered: hP,
                onStylesheetLoad: aP,
                stylesheetLoadTimeout: YP,
                keepIframeSrcFn: WP,
                depth: OP + 1,
                maxDepth: rP
              });
              RP && DP(PP, RP)
            }
          }), TP);
          null == hP || hP(PP, JP)
        }
        return qP.type === vP.Element && "link" === qP.tagName && MJ(qP.attributes.rel) && function(JP, lP, vP) {
          if (VJ.has(JP)) return;
          let hP;
          try {
            hP = JP.sheet
          } catch (PP) {
            return
          }
          if (hP) return;
          const iP = new AbortController;
          let mP = !1;
          const NP = () => {
              if (!mP) {
                mP = !0;
                try {
                  (() => {
                    if (aP) {
                      const JP = RR(PP, {
                        doc: RP,
                        mirror: AP,
                        blockClass: fP,
                        blockSelector: sP,
                        needsMask: XP,
                        maskTextClass: SP,
                        maskTextSelector: GP,
                        skipChild: !1,
                        inlineStylesheet: wP,
                        maskInputOptions: IP,
                        maskTextFn: gP,
                        maskInputFn: jP,
                        maskAllElementAttributes: yP,
                        maskAttributeFn: zP,
                        slimDOMOptions: pP,
                        dataURLOptions: xP,
                        inlineImages: LP,
                        recordCanvas: HP,
                        canvasMaskingConfigured: ZP,
                        preserveWhiteSpace: oP,
                        onSerialize: nP,
                        onIframeLoad: DP,
                        iframeLoadTimeout: TP,
                        onStylesheetLoad: aP,
                        stylesheetLoadTimeout: YP,
                        keepIframeSrcFn: WP,
                        depth: OP,
                        maxDepth: rP
                      });
                      JP && aP(PP, JP)
                    }
                  })()
                } finally {
                  VJ.delete(JP), iP.abort()
                }
              }
            },
            cP = setTimeout(NP, vP);
          iP.signal.addEventListener("abort", (() => clearTimeout(cP)), {
            once: !0
          }), JP.addEventListener("load", NP, {
            signal: iP.signal,
            once: !0
          }), VJ.set(JP, iP)
        }(PP, 0, YP), qP
      }

      function AR(PP) {
        return !0 === PP || "all" === PP ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === PP,
          headMetaDescKeywords: "all" === PP,
          headTitleMutations: "all" === PP
        } : !1 === PP ? {} : PP
      }
      var fR = class PP {
        constructor() {
          fJ(this, "parentElement", null), fJ(this, "parentNode", null), fJ(this, "ownerDocument", void 0), fJ(this, "firstChild", null), fJ(this, "lastChild", null), fJ(this, "previousSibling", null), fJ(this, "nextSibling", null), fJ(this, "ELEMENT_NODE", 1), fJ(this, "TEXT_NODE", 3), fJ(this, "nodeType", void 0), fJ(this, "nodeName", void 0), fJ(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const PP = [];
          let JP = this.firstChild;
          for (; JP;) PP.push(JP), JP = JP.nextSibling;
          return PP
        }
        contains(JP) {
          if (!(JP instanceof PP)) return !1;
          if (JP.ownerDocument !== this.ownerDocument) return !1;
          if (JP === this) return !0;
          for (; JP.parentNode;) {
            if (JP.parentNode === this) return !0;
            JP = JP.parentNode
          }
          return !1
        }
        appendChild(PP) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(PP, JP) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(PP) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function sR(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const AP = {
          capture: !0,
          passive: !0
        };
        return RP.addEventListener(PP, JP, AP), () => SR(RP, PP, JP, AP)
      }

      function SR(PP, JP, RP, AP) {
        GR((() => {
          const fP = PP.removeEventListener;
          "function" == typeof fP && (void 0 !== AP ? fP.call(PP, JP, RP, AP) : fP.call(PP, JP, RP))
        }))
      }

      function GR(PP) {
        try {
          PP()
        } catch (PP) {
          if (!(PP instanceof DOMException && "SecurityError" === PP.name)) throw PP
        }
      }

      function lR(PP) {
        PP.forEach((PP => {
          if ("function" == typeof PP) try {
            PP()
          } catch (PP) {}
        }))
      }
      var wR = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        IR = {
          map: {},
          getId: () => (console.warn(wR), -1),
          hSP: () => (console.warn(wR), null),
          removeNodeFromMap() {
            console.warn(wR)
          },
          has: () => (console.warn(wR), !1),
          reset() {
            console.warn(wR)
          }
        };

      function gR(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          AP = null,
          fP = 0;
        return function() {
          for (var sP = arguments.length, SP = new Array(sP), GP = 0; GP < sP; GP++) SP[GP] = arguments[GP];
          const lP = Date.now();
          fP || !1 !== RP.leading || (fP = lP);
          const wP = JP - (lP - fP),
            IP = this;
          0 >= wP || wP > JP ? (AP && (clearTimeout(AP), AP = null), fP = lP, PP.apply(IP, SP)) : AP || !1 === RP.trailing || (AP = setTimeout((() => {
            fP = !1 === RP.leading ? 0 : Date.now(), AP = null, PP.apply(IP, SP)
          }), wP))
        }
      }

      function jR(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const sP = fP.Object.getOwnPropertyDescriptor(PP, JP),
          SP = () => jR(PP, JP, sP || {}, !0);
        if (AP) return fP.Object.defineProperty(PP, JP, RP), SP;
        const GP = function(PP) {
          let JP = "function" == typeof PP.setTimeout ? PP.setTimeout : void 0;
          try {
            var RP, AP;
            const fP = null === (RP = PP.Zone) || void 0 === RP || null === (AP = RP.__symbol__) || void 0 === AP ? void 0 : AP.call(RP, "setTimeout"),
              sP = fP ? PP[fP] : void 0;
            "function" == typeof sP && (JP = sP)
          } catch (PP) {}
          if (!JP) return () => {};
          const fP = JP;
          return JP => {
            try {
              fP.call(PP, JP, 0)
            } catch (PP) {}
          }
        }(fP);
        return fP.Object.defineProperty(PP, JP, {
          set(PP) {
            if (GP((() => {
                try {
                  RP.set.call(this, PP)
                } catch (PP) {}
              })), sP && sP.set) {
              if (sP.get) try {
                sP.get.call(this)
              } catch (PP) {
                return
              }
              sP.set.call(this, PP)
            }
          }
        }), SP
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (IR = new Proxy(IR, {
        get: (PP, JP, RP) => ("map" === JP && console.warn(wR), Reflect.get(PP, JP, RP))
      }));
      var vR = Date.now;

      function yR(PP) {
        var JP, RP, AP, fP;
        const sP = PP.document;
        return {
          left: sP.scrollingElement ? sP.scrollingElement.scrollLeft : void 0 !== PP.pageXOffset ? PP.pageXOffset : sP.documentElement.scrollLeft || (null == sP ? void 0 : sP.body) && (null === (JP = iP.parentElement(sP.body)) || void 0 === JP ? void 0 : JP.scrollLeft) || (null == sP || null === (RP = sP.body) || void 0 === RP ? void 0 : RP.scrollLeft) || 0,
          top: sP.scrollingElement ? sP.scrollingElement.scrollTop : void 0 !== PP.pageYOffset ? PP.pageYOffset : (null == sP ? void 0 : sP.documentElement.scrollTop) || (null == sP ? void 0 : sP.body) && (null === (AP = iP.parentElement(sP.body)) || void 0 === AP ? void 0 : AP.scrollTop) || (null == sP || null === (fP = sP.body) || void 0 === fP ? void 0 : fP.scrollTop) || 0
        }
      }

      function zR() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function pR() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function xR(PP) {
        return PP ? PP.nodeType === PP.ELEMENT_NODE ? PP : iP.parentElement(PP) : null
      }

      function LR(PP, JP, RP, AP) {
        if (!PP) return !1;
        const fP = xR(PP);
        if (!fP) return !1;
        try {
          if ("string" == typeof JP) {
            if (fP.classList.contains(JP)) return !0;
            if (AP && null !== fP.closest("." + JP)) return !0
          } else if (UJ(fP, JP, AP)) return !0
        } catch (PP) {}
        if (RP) {
          if (fP.matches(RP)) return !0;
          if (AP && null !== fP.closest(RP)) return !0
        }
        return !1
      }

      function HR(PP, JP, RP) {
        return !("TITLE" !== PP.tagName || !RP.headTitleMutations) || -2 === JP.getId(PP)
      }

      function ZR(PP, JP) {
        if (SJ(PP)) return !1;
        const RP = JP.getId(PP);
        if (!JP.has(RP)) return !0;
        const AP = iP.parentNode(PP);
        return (!AP || AP.nodeType !== PP.DOCUMENT_NODE) && (!AP || ZR(AP, JP))
      }

      function nR(PP) {
        return Boolean(PP.changedTouches)
      }

      function DR(PP, JP) {
        return Boolean("IFRAME" === PP.nodeName && JP.getMeta(PP))
      }

      function TR(PP, JP) {
        return Boolean("LINK" === PP.nodeName && PP.nodeType === PP.ELEMENT_NODE && PP.getAttribute && "stylesheet" === PP.getAttribute("rel") && JP.getMeta(PP))
      }

      function hR(PP) {
        return !!PP && (PP instanceof fR && "shadowRoot" in PP ? Boolean(PP.shadowRoot) : Boolean(iP.shadowRoot(PP)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (vR = () => (new Date).getTime());
      var aR = class {
        constructor() {
          fJ(this, "id", 1), fJ(this, "styleIDMap", new WeakMap), fJ(this, "idStyleMap", new Map)
        }
        getId(PP) {
          var JP;
          return null !== (JP = this.styleIDMap.get(PP)) && void 0 !== JP ? JP : -1
        }
        has(PP) {
          return this.styleIDMap.has(PP)
        }
        add(PP, JP) {
          if (this.has(PP)) return this.getId(PP);
          let RP;
          return RP = void 0 === JP ? this.id++ : JP, this.styleIDMap.set(PP, RP), this.idStyleMap.set(RP, PP), RP
        }
        getStyle(PP) {
          return this.idStyleMap.get(PP) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function YR(PP) {
        var JP;
        let RP = null;
        return "getRootNode" in PP && (null === (JP = iP.getRootNode(PP)) || void 0 === JP ? void 0 : JP.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && iP.host(iP.getRootNode(PP)) && (RP = iP.host(iP.getRootNode(PP))), RP
      }

      function iR(PP) {
        const JP = PP.ownerDocument;
        if (!JP) return !1;
        if (iP.contains(JP, PP)) return !0;
        const RP = iP.isConnected(PP);
        return "boolean" == typeof RP ? RP : function(PP) {
          const JP = PP.ownerDocument;
          if (!JP) return !1;
          const RP = function(PP) {
            let JP, RP = PP;
            for (; JP = YR(RP);) RP = JP;
            return RP
          }(PP);
          return iP.contains(JP, RP)
        }(PP)
      }

      function WR(PP) {
        return "__ln" in PP
      }
      var mR, OR = class {
          constructor() {
            fJ(this, "length", 0), fJ(this, "head", null), fJ(this, "tail", null)
          }
          get(PP) {
            if (PP >= this.length) throw new Error("Position outside of list range");
            let JP = this.head;
            for (let RP = 0; PP > RP; RP++) JP = (null == JP ? void 0 : JP.next) || null;
            return JP
          }
          addNode(PP) {
            const JP = {
              value: PP,
              previous: null,
              next: null
            };
            if (PP.__ln = JP, PP.previousSibling && WR(PP.previousSibling)) {
              const RP = PP.previousSibling.__ln.next;
              JP.next = RP, JP.previous = PP.previousSibling.__ln, PP.previousSibling.__ln.next = JP, RP && (RP.previous = JP)
            } else if (PP.nextSibling && WR(PP.nextSibling) && PP.nextSibling.__ln.previous) {
              const RP = PP.nextSibling.__ln.previous;
              JP.previous = RP, JP.next = PP.nextSibling.__ln, PP.nextSibling.__ln.previous = JP, RP && (RP.next = JP)
            } else this.head && (this.head.previous = JP), JP.next = this.head, this.head = JP;
            null === JP.next && (this.tail = JP), this.length++
          }
          removeNode(PP) {
            const JP = PP.__ln;
            this.head && (JP.previous ? (JP.previous.next = JP.next, JP.next ? JP.next.previous = JP.previous : this.tail = JP.previous) : (this.head = JP.next, this.head ? this.head.previous = null : this.tail = null), PP.__ln && delete PP.__ln, this.length--)
          }
        },
        rR = (PP, JP) => `${PP}@${JP}`,
        XR = class {
          constructor() {
            fJ(this, "frozen", !1), fJ(this, "locked", !1), fJ(this, "texts", []), fJ(this, "attributes", []), fJ(this, "attributeMap", new WeakMap), fJ(this, "generatedAttributes", new WeakMap), fJ(this, "removes", []), fJ(this, "mapRemoves", new Set), fJ(this, "movedMap", {}), fJ(this, "addedSet", new Set), fJ(this, "movedSet", new Set), fJ(this, "droppedSet", new Set), fJ(this, "removesSubTreeCache", new Set), fJ(this, "mutationCb", void 0), fJ(this, "blockClass", void 0), fJ(this, "blockSelector", void 0), fJ(this, "maskTextClass", void 0), fJ(this, "maskTextSelector", void 0), fJ(this, "inlineStylesheet", void 0), fJ(this, "maskInputOptions", void 0), fJ(this, "maskTextFn", void 0), fJ(this, "maskInputFn", void 0), fJ(this, "maskAllElementAttributes", void 0), fJ(this, "maskAttributeFn", void 0), fJ(this, "keepIframeSrcFn", void 0), fJ(this, "recordCanvas", void 0), fJ(this, "canvasMaskingConfigured", void 0), fJ(this, "inlineImages", void 0), fJ(this, "slimDOMOptions", void 0), fJ(this, "dataURLOptions", void 0), fJ(this, "doc", void 0), fJ(this, "mirror", void 0), fJ(this, "iframeManager", void 0), fJ(this, "stylesheetManager", void 0), fJ(this, "shadowDomManager", void 0), fJ(this, "canvasManager", void 0), fJ(this, "processedNodeManager", void 0), fJ(this, "unattachedDoc", void 0), fJ(this, "canvasManagerReleased", !1), fJ(this, "processMutations", (PP => {
              PP.forEach(this.processMutation), this.emit()
            })), fJ(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const PP = WP(),
                JP = XP();
              try {
                this.processBufferedMutations()
              } finally {
                RP = WP() - PP, AP = JP, NP > 0 || oP(RP, null != AP ? AP : mP) || RP > QP.slowestBatchMs && (QP.slowestBatchMs = RP)
              }
              var RP, AP
            })), fJ(this, "processBufferedMutations", (() => {
              const PP = [],
                JP = new Set,
                RP = new OR,
                AP = PP => {
                  let JP = PP,
                    RP = -2;
                  for (; - 2 === RP;) JP = JP && JP.nextSibling, RP = JP && this.mirror.getId(JP);
                  return RP
                };
              let fP;
              const sP = sP => {
                var SP;
                const GP = iP.parentNode(sP);
                if (!GP || !iR(sP) || "TEXTAREA" === GP.tagName) return;
                if (this.isBlockedAtEmission(GP)) return;
                const lP = SJ(GP) ? this.mirror.getId(YR(sP)) : this.mirror.getId(GP),
                  wP = AP(sP);
                if (-1 === lP || -1 === wP) return RP.addNode(sP);
                null !== (SP = fP) && void 0 !== SP || (fP = {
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
                  onSerialize: PP => {
                    DR(PP, this.mirror) && this.iframeManager.addIframe(PP), TR(PP, this.mirror) && this.stylesheetManager.trackLinkElement(PP), hR(PP) && !LR(PP, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(iP.shadowRoot(PP), this.doc)
                  },
                  onIframeLoad: (PP, JP) => {
                    this.iframeManager.attachIframe(PP, JP), this.shadowDomManager.observeAttachShadow(PP)
                  },
                  onIframeListenerRegistered: (PP, JP) => {
                    this.iframeManager.registerLoadListenerDisposer(PP, JP)
                  },
                  onStylesheetLoad: (PP, JP) => {
                    this.stylesheetManager.attachLinkElement(PP, JP)
                  }
                });
                const IP = RR(sP, fP);
                IP && (PP.push({
                  parentId: lP,
                  nextId: wP,
                  node: IP
                }), JP.add(IP.id))
              };
              for (const lP of this.mapRemoves) this.mapRemoves.delete(lP), this.mirror.removeNodeFromMap(lP);
              for (const lP of this.movedSet) NR(this.removesSubTreeCache, lP) && !this.movedSet.has(iP.parentNode(lP)) || sP(lP);
              for (const lP of this.addedSet) cR(this.droppedSet, lP) || NR(this.removesSubTreeCache, lP) ? cR(this.movedSet, lP) ? sP(lP) : this.droppedSet.add(lP) : sP(lP);
              let SP = null;
              for (; RP.length;) {
                let PP = null;
                if (SP) {
                  const JP = this.mirror.getId(iP.parentNode(SP.value)),
                    RP = AP(SP.value); - 1 !== JP && -1 !== RP && (PP = SP)
                }
                if (!PP) {
                  let JP = RP.tail;
                  for (; JP;) {
                    const RP = JP;
                    if (JP = JP.previous, RP) {
                      const JP = this.mirror.getId(iP.parentNode(RP.value));
                      if (-1 === AP(RP.value)) continue;
                      if (-1 !== JP) {
                        PP = RP;
                        break
                      } {
                        const JP = iP.parentNode(RP.value);
                        if (JP && JP.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const AP = iP.host(JP);
                          if (-1 !== this.mirror.getId(AP)) {
                            PP = RP;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!PP) {
                  for (; RP.head;) RP.removeNode(RP.head.value);
                  break
                }
                SP = PP.previous, RP.removeNode(PP.value), sP(PP.value)
              }
              const GP = {
                texts: this.texts.filter((PP => !this.isBlockedAtEmission(PP.node))).map((PP => {
                  const JP = PP.node,
                    RP = iP.parentNode(JP);
                  return RP && "TEXTAREA" === RP.tagName && this.genTextAreaValueMutation(RP), {
                    id: this.mirror.getId(JP),
                    value: PP.value
                  }
                })).filter((PP => !JP.has(PP.id))).filter((PP => this.mirror.has(PP.id))),
                attributes: this.attributes.filter((PP => !this.isBlockedAtEmission(PP.node))).map((PP => {
                  const {
                    attributes: JP
                  } = PP;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof JP.style) {
                    const RP = JSON.stringify(PP.styleDiff),
                      AP = JSON.stringify(PP._unchangedStyles);
                    JP.style.length > RP.length && (RP + AP).split("var(").length === JP.style.split("var(").length && (JP.style = PP.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [AP, fP] of Object.entries(JP))
                      if ("string" == typeof fP || null === fP) {
                        var RP;
                        JP[AP] = DJ({
                          element: PP.node,
                          name: AP,
                          value: fP,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (RP = this.generatedAttributes.get(PP.node)) || void 0 === RP ? void 0 : RP.has(AP)
                        })
                      } return {
                    id: this.mirror.getId(PP.node),
                    attributes: JP
                  }
                })).filter((PP => !JP.has(PP.id))).filter((PP => this.mirror.has(PP.id))),
                removes: this.removes,
                adds: PP
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (GP.texts.length || GP.attributes.length || GP.removes.length || GP.adds.length) && this.mutationCb(GP)
            })), fJ(this, "bufferBelongsToIframe", (PP => this.doc === PP.contentDocument)), fJ(this, "genTextAreaValueMutation", (PP => {
              let JP = this.attributeMap.get(PP);
              JP || (JP = {
                node: PP,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(JP), this.attributeMap.set(PP, JP));
              const RP = Array.from(iP.childNodes(PP), (PP => iP.textContent(PP) || "")).join("");
              JP.attributes.value = HJ({
                element: PP,
                maskInputOptions: this.maskInputOptions,
                tagName: PP.tagName,
                type: hJ(PP),
                value: RP,
                maskInputFn: this.maskInputFn
              })
            })), fJ(this, "processMutation", (PP => {
              if (!HR(PP.target, this.mirror, this.slimDOMOptions)) switch (PP.type) {
                case "characterData": {
                  const JP = iP.textContent(PP.target);
                  LR(PP.target, this.blockClass, this.blockSelector, !1) || JP === PP.oldValue || this.texts.push({
                    value: tJ(PP.target, this.maskTextClass, this.maskTextSelector, !0) && JP ? this.maskTextFn ? this.maskTextFn(JP, xR(PP.target)) : JP.replace(/[\S]/g, "*") : JP,
                    node: PP.target
                  });
                  break
                }
                case "attributes": {
                  var JP;
                  const AP = PP.target,
                    fP = ZJ(AP.tagName),
                    sP = PP.attributeName,
                    SP = null !== (JP = PP.attributeNamespace) && void 0 !== JP ? JP : null;
                  let GP = function(PP, JP, RP) {
                      if (!RP) return JP;
                      const AP = PP.getAttributeNodeNS(RP, JP);
                      if (AP) return AP.name;
                      if ("http://www.w3.org/1999/xlink" === RP) return `xlink:${JP}`;
                      if ("http://www.w3.org/XML/1998/namespace" === RP) return `xml:${JP}`;
                      if ("http://www.w3.org/2000/xmlns/" === RP) return "xmlns" === JP ? JP : `xmlns:${JP}`;
                      const fP = PP.lookupPrefix(RP);
                      return fP ? `${fP}:${JP}` : JP
                    }(AP, sP, SP),
                    lP = SP ? AP.getAttributeNS(SP, sP) : PP.target.getAttribute(sP);
                  if ("value" === GP) {
                    const PP = AP,
                      JP = hJ(PP);
                    lP = HJ({
                      element: PP,
                      maskInputOptions: this.maskInputOptions,
                      tagName: AP.tagName,
                      type: JP,
                      value: lP,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (LR(PP.target, this.blockClass, this.blockSelector, !1) || lP === PP.oldValue) return;
                  let wP = this.attributeMap.get(PP.target);
                  const IP = "iframe" === fP && "src" === GP;
                  if (IP && !this.keepIframeSrcFn(lP) && AP.contentDocument) return;
                  if ("type" === GP && "input" === fP && "password" === (PP.oldValue || "").toLowerCase() && AP.setAttribute("data-rr-is-password", "true"), !CJ(fP, GP)) {
                    var RP;
                    wP || (wP = {
                      node: PP.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(wP), this.attributeMap.set(PP.target, wP));
                    const JP = QJ(this.doc, fP, ZJ(GP), lP, AP, this.dataURLOptions);
                    if (IP && !this.keepIframeSrcFn(lP) && (GP = "rr_src"), wP.attributes[GP] = JP, null === (RP = this.generatedAttributes.get(PP.target)) || void 0 === RP || RP.delete(GP), "style" === GP) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (PP) {
                        this.unattachedDoc = this.doc
                      }
                      const JP = this.unattachedDoc.createElement("span"),
                        RP = AP.style;
                      PP.oldValue && (JP.style.cssText = PP.oldValue);
                      for (const PP of Array.from(RP)) {
                        const AP = RP.getPropertyValue(PP),
                          fP = RP.getPropertyPriority(PP);
                        AP !== JP.style.getPropertyValue(PP) || fP !== JP.style.getPropertyPriority(PP) ? wP.styleDiff[PP] = "" === fP ? AP : [AP, fP] : wP._unchangedStyles[PP] = [AP, fP]
                      }
                      for (const PP of Array.from(JP.style)) "" === RP.getPropertyValue(PP) && (wP.styleDiff[PP] = !1)
                    } else if ("open" === GP && "dialog" === fP) {
                      wP.attributes.rr_open_mode = AP.matches("dialog:modal") ? "modal" : "non-modal";
                      let JP = this.generatedAttributes.get(PP.target);
                      JP || (JP = new Set, this.generatedAttributes.set(PP.target, JP)), JP.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (LR(PP.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === PP.target.tagName) return void this.genTextAreaValueMutation(PP.target);
                  PP.addedNodes.forEach((JP => this.genAdds(JP, PP.target))), PP.removedNodes.forEach((JP => {
                    const RP = this.mirror.getId(JP),
                      AP = SJ(PP.target) ? this.mirror.getId(iP.host(PP.target)) : this.mirror.getId(PP.target);
                    LR(PP.target, this.blockClass, this.blockSelector, !1) || HR(JP, this.mirror, this.slimDOMOptions) || ! function(PP, JP) {
                      return -1 !== JP.getId(PP)
                    }(JP, this.mirror) || (this.addedSet.has(JP) ? (oR(this.addedSet, JP), this.droppedSet.add(JP)) : this.addedSet.has(PP.target) && -1 === RP || ZR(PP.target, this.mirror) || (this.movedSet.has(JP) && this.movedMap[rR(RP, AP)] ? oR(this.movedSet, JP) : (this.removes.push({
                      parentId: AP,
                      id: RP,
                      isShadow: !(!SJ(PP.target) || !GJ(PP.target)) || void 0
                    }), function(PP, JP) {
                      const RP = [PP];
                      for (; RP.length;) {
                        const PP = RP.pop();
                        JP.has(PP) || (JP.add(PP), iP.childNodes(PP).forEach((PP => RP.push(PP))))
                      }
                    }(JP, this.removesSubTreeCache))), this.mapRemoves.add(JP))
                  }))
              }
            })), fJ(this, "genAdds", ((PP, JP) => {
              if (!this.processedNodeManager.inOtherBuffer(PP, this)) {
                if (this.addedSet.has(PP)) return this.addedSet.delete(PP), void this.addedSet.add(PP);
                if (!this.movedSet.has(PP)) {
                  if (this.mirror.hasNode(PP)) {
                    if (HR(PP, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(PP);
                    let RP = null;
                    JP && this.mirror.hasNode(JP) && (RP = this.mirror.getId(JP)), RP && -1 !== RP && (this.movedMap[rR(this.mirror.getId(PP), RP)] = !0)
                  } else this.addedSet.add(PP), this.droppedSet.delete(PP);
                  if (!LR(PP, this.blockClass, this.blockSelector, !1)) {
                    if (PP.nodeType === PP.TEXT_NODE) return;
                    const JP = iP.childNodes(PP);
                    for (let PP = 0, RP = JP.length; RP > PP; PP++) {
                      const RP = JP[PP];
                      RP && this.genAdds(RP)
                    }
                    if (hR(PP)) {
                      const JP = iP.childNodes(iP.shadowRoot(PP));
                      for (let RP = 0, AP = JP.length; AP > RP; RP++) {
                        const AP = JP[RP];
                        AP && (this.processedNodeManager.add(AP, this), this.genAdds(AP, PP))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(PP) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((JP => {
              this[JP] = PP[JP]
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
            for (const PP of this.mapRemoves) this.mapRemoves.delete(PP), this.mirror.removeNodeFromMap(PP)
          }
          isBlockedAtEmission(PP) {
            const JP = this.blockClass,
              RP = JP && "string" != typeof JP && (JP.global || JP.sticky) ? new RegExp(JP) : null;
            for (; PP;) {
              if (RP && (RP.lastIndex = 0), LR(PP, RP || JP, this.blockSelector, !0)) return !0;
              const AP = "getRootNode" in PP ? iP.getRootNode(PP) : null;
              PP = (null == AP ? void 0 : AP.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? iP.host(AP) : null
            }
            return !1
          }
        };

      function oR(PP, JP) {
        const RP = [JP];
        for (; RP.length;) {
          const JP = RP.pop();
          if (PP.delete(JP), JP.nodeType === JP.TEXT_NODE) continue;
          const AP = iP.childNodes(JP);
          for (let PP = 0, fP = AP.length; fP > PP; PP++) {
            const JP = AP[PP];
            JP && RP.push(JP)
          }
        }
      }

      function NR(PP, JP, RP) {
        return 0 !== PP.size && function(PP, JP) {
          const RP = iP.parentNode(JP);
          return !!RP && PP.has(RP)
        }(PP, JP)
      }

      function cR(PP, JP) {
        if (0 === PP.size) return !1;
        let RP = iP.parentNode(JP);
        for (; RP;) {
          if (PP.has(RP)) return !0;
          RP = iP.parentNode(RP)
        }
        return !1
      }
      var FR = function(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return mR ? function() {
            try {
              return PP(...arguments)
            } catch (PP) {
              if (mR && !0 === mR(PP, JP)) return;
              throw PP
            }
          } : PP
        },
        kR = [];

      function qR(PP) {
        try {
          if ("composedPath" in PP) {
            const JP = PP.composedPath();
            if (JP.length) return JP[0]
          } else if ("path" in PP && PP.path.length) return PP.path[0]
        } catch (PP) {}
        return PP && PP.target
      }

      function eR(PP, JP) {
        const RP = new XR;
        let AP;
        RP.init(PP);
        try {
          AP = new(aP())(FR(RP.processMutations.bind(RP)));
          const fP = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return PP.attributeFilter && PP.attributeFilter.length > 0 && (fP.attributeFilter = PP.attributeFilter), AP.observe(JP, fP), kR.push(RP), {
            observer: AP,
            buffer: RP
          }
        } catch (PP) {
          try {
            null == AP || AP.disconnect(), RP.destroy(), RP.reset()
          } catch (PP) {}
          throw PP
        }
      }

      function dR(PP) {
        let {
          scrollCb: JP,
          doc: RP,
          mirror: AP,
          blockClass: fP,
          blockSelector: sP,
          sampling: SP
        } = PP;
        const GP = new Map,
          lP = PP => {
            const SP = qR(PP);
            if (!SP || LR(SP, fP, sP, !0)) return;
            const lP = AP.getId(SP);
            let wP, IP;
            if (SP === RP && RP.defaultView) {
              const PP = yR(RP.defaultView);
              wP = PP.left, IP = PP.top
            } else wP = SP.scrollLeft, IP = SP.scrollTop;
            const gP = `${wP},${IP}`;
            GP.get(lP) !== gP && (GP.set(lP, gP), JP({
              id: lP,
              x: wP,
              y: IP
            }))
          },
          wP = [sR("scroll", FR(gR(FR((PP => lP(PP))), SP.scroll || 100)), RP)];
        return "onscrollend" in RP && wP.push(sR("scrollend", FR(lP), RP)), () => wP.forEach((PP => PP()))
      }

      function KR(PP, JP) {
        for (let RP = kR.length - 1; RP >= 0; RP--) {
          const AP = kR[RP];
          if (!AP) continue;
          let fP = AP.bufferBelongsToIframe(PP);
          !fP && JP && JP.has(AP.bufferDoc()) && (fP = !0), fP && (AP.reset(), kR.splice(RP, 1))
        }
      }
      var BR = ["INPUT", "TEXTAREA", "SELECT"],
        QR = new WeakMap;

      function CR(PP) {
        return function PP(JP, RP) {
          if (VR("CSSGroupingRule") && JP.parentRule instanceof CSSGroupingRule || VR("CSSMediaRule") && JP.parentRule instanceof CSSMediaRule || VR("CSSSupportsRule") && JP.parentRule instanceof CSSSupportsRule || VR("CSSConditionRule") && JP.parentRule instanceof CSSConditionRule) {
            const AP = Array.from(JP.parentRule.cssRules).indexOf(JP);
            return RP.unshift(AP), PP(JP.parentRule, RP)
          }
          if (JP.parentStyleSheet) {
            const PP = Array.from(JP.parentStyleSheet.cssRules).indexOf(JP);
            RP.unshift(PP)
          }
          return RP
        }(PP, [])
      }

      function MR(PP, JP, RP) {
        let AP, fP;
        return PP ? (PP.ownerNode ? AP = JP.getId(PP.ownerNode) : fP = RP.getId(PP), {
          styleId: fP,
          id: AP
        }) : {}
      }

      function UR(PP, JP) {
        let {
          mirror: RP,
          stylesheetManager: AP
        } = PP;
        var fP, sP;
        let SP = null;
        SP = RP.getId("#document" === JP.nodeName ? JP : iP.host(JP));
        const GP = "#document" === JP.nodeName ? null === (fP = JP.defaultView) || void 0 === fP ? void 0 : fP.Document : null === (sP = JP.ownerDocument) || void 0 === sP || null === (sP = sP.defaultView) || void 0 === sP ? void 0 : sP.ShadowRoot,
          lP = (null == GP ? void 0 : GP.prototype) ? Object.getOwnPropertyDescriptor(null == GP ? void 0 : GP.prototype, "adoptedStyleSheets") : void 0;
        return null !== SP && -1 !== SP && GP && lP ? (Object.defineProperty(JP, "adoptedStyleSheets", {
          configurable: lP.configurable,
          enumerable: lP.enumerable,
          get() {
            var PP;
            return null === (PP = lP.get) || void 0 === PP ? void 0 : PP.call(this)
          },
          set(PP) {
            let JP;
            try {
              var RP;
              JP = null === (RP = lP.set) || void 0 === RP ? void 0 : RP.call(this, PP)
            } catch (PP) {
              if (PP && "object" == typeof PP && "NotAllowedError" === PP.name) return;
              throw PP
            }
            if (null !== SP && -1 !== SP) try {
              AP.adoptStyleSheets(PP, SP)
            } catch (PP) {}
            return JP
          }
        }), FR((() => {
          Object.defineProperty(JP, "adoptedStyleSheets", {
            configurable: lP.configurable,
            enumerable: lP.enumerable,
            get: lP.get,
            set: lP.set
          })
        }))) : () => {}
      }
      var tR = new Set;

      function bR(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const RP = PP.doc.defaultView;
        if (!RP) return () => {};
        let fP, sP;
        ! function(PP, JP) {
          const {
            mutationCb: RP,
            mousemoveCb: AP,
            mouseInteractionCb: fP,
            scrollCb: sP,
            viewportResizeCb: SP,
            inputCb: GP,
            mediaInteractionCb: lP,
            styleSheetRuleCb: wP,
            styleDeclarationCb: IP,
            canvasMutationCb: gP,
            fontCb: jP,
            selectionCb: vP,
            customElementCb: yP
          } = PP;
          PP.mutationCb = function() {
            JP.mutation && JP.mutation(...arguments), RP(...arguments)
          }, PP.mousemoveCb = function() {
            JP.mousemove && JP.mousemove(...arguments), AP(...arguments)
          }, PP.mouseInteractionCb = function() {
            JP.mouseInteraction && JP.mouseInteraction(...arguments), fP(...arguments)
          }, PP.scrollCb = function() {
            JP.scroll && JP.scroll(...arguments), sP(...arguments)
          }, PP.viewportResizeCb = function() {
            JP.viewportResize && JP.viewportResize(...arguments), SP(...arguments)
          }, PP.inputCb = function() {
            JP.input && JP.input(...arguments), GP(...arguments)
          }, PP.mediaInteractionCb = function() {
            JP.mediaInteaction && JP.mediaInteaction(...arguments), lP(...arguments)
          }, PP.styleSheetRuleCb = function() {
            JP.styleSheetRule && JP.styleSheetRule(...arguments), wP(...arguments)
          }, PP.styleDeclarationCb = function() {
            JP.styleDeclaration && JP.styleDeclaration(...arguments), IP(...arguments)
          }, PP.canvasMutationCb = function() {
            JP.canvasMutation && JP.canvasMutation(...arguments), gP(...arguments)
          }, PP.fontCb = function() {
            JP.font && JP.font(...arguments), jP(...arguments)
          }, PP.selectionCb = function() {
            JP.selection && JP.selection(...arguments), vP(...arguments)
          }, PP.customElementCb = function() {
            JP.customElement && JP.customElement(...arguments), yP(...arguments)
          }
        }(PP, JP);
        const SP = [],
          GP = FR((() => {
            try {
              if (sP) try {
                sP.destroy(), sP.reset()
              } finally {
                const PP = kR.indexOf(sP); - 1 !== PP && kR.splice(PP, 1)
              }
              PP.shadowDomManager.resetForDoc(PP.doc), null == fP || fP.disconnect()
            } finally {
              lR(SP)
            }
          })),
          gP = (PP, JP) => {
            const RP = FR((() => {
              try {
                return JP()
              } catch (JP) {
                throw tR.add(PP), JP
              }
            }))();
            "function" == typeof RP && SP.push(RP)
          };
        try {
          if (PP.recordDOM && gP("mutation", (() => {
              const JP = eR(PP, PP.doc);
              fP = JP.observer, sP = JP.buffer
            })), gP("move", (() => function(PP) {
              let {
                mousemoveCb: JP,
                sampling: RP,
                doc: AP,
                mirror: fP
              } = PP;
              if (!1 === RP.mousemove) return () => {};
              const sP = "number" == typeof RP.mousemove ? RP.mousemove : 50,
                SP = "number" == typeof RP.mousemoveCallback ? RP.mousemoveCallback : 500;
              let GP, wP = [];
              const IP = gR(FR((PP => {
                  const RP = Date.now() - GP;
                  JP(wP.map((PP => (PP.timeOffset -= RP, PP))), PP), wP = [], GP = null
                })), SP),
                gP = FR(gR(FR((PP => {
                  const JP = qR(PP),
                    {
                      clientX: RP,
                      clientY: AP
                    } = nR(PP) ? PP.changedTouches[0] : PP;
                  GP || (GP = vR()), wP.push({
                    x: RP,
                    y: AP,
                    id: fP.getId(JP),
                    timeOffset: vR() - GP
                  }), IP("undefined" != typeof DragEvent && PP instanceof DragEvent ? lP.Drag : PP instanceof MouseEvent ? lP.MouseMove : lP.TouchMove)
                })), sP, {
                  trailing: !1
                })),
                jP = [sR("mousemove", gP, AP), sR("touchmove", gP, AP), sR("drag", gP, AP)];
              return FR((() => {
                jP.forEach((PP => PP()))
              }))
            }(PP))), gP("mouseInteraction", (() => function(PP) {
              let {
                mouseInteractionCb: JP,
                doc: RP,
                mirror: fP,
                blockClass: sP,
                blockSelector: SP,
                sampling: GP
              } = PP;
              if (!1 === GP.mouseInteraction) return () => {};
              const lP = !0 === GP.mouseInteraction || void 0 === GP.mouseInteraction ? {} : GP.mouseInteraction,
                gP = [];
              let jP = null;
              return Object.keys(wP).filter((PP => Number.isNaN(Number(PP)) && !PP.endsWith("_Departed") && !1 !== lP[PP])).forEach((PP => {
                let GP = ZJ(PP);
                const lP = (PP => RP => {
                  const GP = qR(RP);
                  if (LR(GP, sP, SP, !0)) return;
                  let lP = null,
                    gP = PP;
                  if ("pointerType" in RP) {
                    switch (RP.pointerType) {
                      case "mouse":
                        lP = IP.Mouse;
                        break;
                      case "touch":
                        lP = IP.Touch;
                        break;
                      case "pen":
                        lP = IP.Pen
                    }
                    lP === IP.Touch && (wP[PP] === wP.MouseDown ? gP = "TouchStart" : wP[PP] === wP.MouseUp && (gP = "TouchEnd"))
                  } else nR(RP) && (lP = IP.Touch);
                  null !== lP ? (jP = lP, (gP.startsWith("Touch") && lP === IP.Touch || gP.startsWith("Mouse") && lP === IP.Mouse) && (lP = null)) : wP[PP] === wP.Click && (lP = jP, jP = null);
                  const vP = nR(RP) ? RP.changedTouches[0] : RP;
                  if (!vP) return;
                  const yP = fP.getId(GP),
                    {
                      clientX: zP,
                      clientY: pP
                    } = vP;
                  FR(JP)(AP({
                    type: wP[gP],
                    id: yP,
                    x: zP,
                    y: pP
                  }, null !== lP && {
                    pointerType: lP
                  }))
                })(PP);
                if (window.PointerEvent) switch (wP[PP]) {
                  case wP.MouseDown:
                  case wP.MouseUp:
                    GP = GP.replace("mouse", "pointer");
                    break;
                  case wP.TouchStart:
                  case wP.TouchEnd:
                    return
                }
                gP.push(sR(GP, lP, RP))
              })), FR((() => {
                gP.forEach((PP => PP()))
              }))
            }(PP))), gP("scroll", (() => dR(PP))), gP("viewportResize", (() => function(PP, JP) {
              let {
                viewportResizeCb: RP
              } = PP, {
                win: AP
              } = JP, fP = -1, sP = -1;
              return sR("resize", FR(gR(FR((() => {
                const PP = zR(),
                  JP = pR();
                fP === PP && sP === JP || (RP({
                  width: Number(JP),
                  height: Number(PP)
                }), fP = PP, sP = JP)
              })), 200)), AP)
            }(PP, {
              win: RP
            }))), gP("input", (() => function(PP) {
              let {
                inputCb: JP,
                doc: RP,
                mirror: fP,
                blockClass: sP,
                blockSelector: SP,
                ignoreClass: GP,
                ignoreSelector: lP,
                maskInputOptions: wP,
                maskInputFn: IP,
                sampling: gP,
                userTriggeredOnInput: jP
              } = PP;

              function vP(PP) {
                let JP = qR(PP);
                const AP = PP.isTrusted,
                  fP = RP.defaultView;
                if (JP && fP && !(JP instanceof fP.HTMLElement)) return;
                const gP = JP && JP.tagName;
                if (JP && "OPTION" === gP && (JP = iP.parentElement(JP)), !JP || !gP || 0 > BR.indexOf(gP) || LR(JP, sP, SP, !0)) return;
                if (JP.classList.contains(GP) || lP && JP.matches(lP)) return;
                let vP = JP.value,
                  zP = !1;
                const pP = hJ(JP) || "";
                "radio" === pP || "checkbox" === pP ? zP = JP.checked : (wP[gP.toLowerCase()] || wP[pP]) && (vP = HJ({
                  element: JP,
                  maskInputOptions: wP,
                  tagName: gP,
                  type: pP,
                  value: vP,
                  maskInputFn: IP
                })), yP(JP, jP ? {
                  text: vP,
                  isChecked: zP,
                  userTriggered: AP
                } : {
                  text: vP,
                  isChecked: zP
                });
                const xP = JP.name;
                "radio" === pP && xP && zP && RP.querySelectorAll(`input[type="radio"][name="${xP}"]`).forEach((PP => {
                  if (PP !== JP) {
                    const JP = PP.value;
                    yP(PP, jP ? {
                      text: JP,
                      isChecked: !zP,
                      userTriggered: !1
                    } : {
                      text: JP,
                      isChecked: !zP
                    })
                  }
                }))
              }

              function yP(PP, RP) {
                const sP = QR.get(PP);
                if (!sP || sP.text !== RP.text || sP.isChecked !== RP.isChecked) {
                  QR.set(PP, RP);
                  const sP = fP.getId(PP);
                  FR(JP)(AP(AP({}, RP), {}, {
                    id: sP
                  }))
                }
              }
              const zP = ("last" === gP.input ? ["change"] : ["input", "change"]).map((PP => sR(PP, FR(vP), RP))),
                pP = RP.defaultView;
              if (!pP) return () => {
                zP.forEach((PP => PP()))
              };
              const xP = pP.Object.getOwnPropertyDescriptor(pP.HTMLInputElement.prototype, "value");
              return xP && xP.set && zP.push(...[
                [pP.HTMLInputElement.prototype, "value"],
                [pP.HTMLInputElement.prototype, "checked"],
                [pP.HTMLSelectElement.prototype, "value"],
                [pP.HTMLTextAreaElement.prototype, "value"],
                [pP.HTMLSelectElement.prototype, "selectedIndex"],
                [pP.HTMLOptionElement.prototype, "selected"]
              ].map((PP => jR(PP[0], PP[1], {
                set() {
                  FR(vP)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, pP)))), FR((() => {
                lR(zP)
              }))
            }(PP))), gP("mediaInteraction", (() => function(PP) {
              let {
                mediaInteractionCb: JP,
                blockClass: RP,
                blockSelector: AP,
                mirror: fP,
                sampling: sP,
                doc: SP
              } = PP;
              const GP = FR((PP => gR(FR((sP => {
                  const SP = qR(sP);
                  if (!SP || LR(SP, RP, AP, !0)) return;
                  const {
                    currentTime: GP,
                    volume: lP,
                    muted: wP,
                    playbackRate: IP,
                    loop: gP
                  } = SP;
                  JP({
                    type: PP,
                    id: fP.getId(SP),
                    currentTime: GP,
                    volume: lP,
                    muted: wP,
                    playbackRate: IP,
                    loop: gP
                  })
                })), sP.media || 500))),
                lP = [sR("play", GP(jP.Play), SP), sR("pause", GP(jP.Pause), SP), sR("seeked", GP(jP.Seeked), SP), sR("volumechange", GP(jP.VolumeChange), SP), sR("ratechange", GP(jP.RateChange), SP)];
              return FR((() => {
                lP.forEach((PP => PP()))
              }))
            }(PP))), PP.recordDOM) {
            const JP = function(PP) {
              const JP = new Map,
                RP = new Set;
              let AP = !0;
              const fP = PP => {
                  if (AP) try {
                    PP()
                  } catch (PP) {}
                },
                sP = PP => {
                  var RP;
                  const AP = JP.get(PP);
                  if (AP) {
                    for (; null === (RP = AP[0]) || void 0 === RP ? void 0 : RP.ready;) {
                      const PP = AP.shift();
                      (null == PP ? void 0 : PP.emit) && fP(PP.emit)
                    }
                    0 === AP.length && JP.delete(PP)
                  }
                };
              return {
                queueMutation(PP, RP) {
                  if (!PP) return void fP(RP);
                  const AP = JP.get(PP);
                  AP ? (AP.push({
                    emit: RP,
                    ready: !0
                  }), sP(PP)) : fP(RP)
                },
                queuePendingMutation(SP, GP, lP) {
                  if (!AP) return () => {};
                  let wP = JP.get(SP);
                  wP || (wP = [], JP.set(SP, wP));
                  const IP = {
                    emit: GP,
                    ready: !1
                  };
                  wP.push(IP);
                  let gP, jP = !1,
                    vP = !1;
                  const yP = () => {
                    jP || vP || (jP = !0, void 0 !== gP && RP.delete(gP), IP.ready = !0, IP.emit = void 0, sP(SP))
                  };
                  try {
                    gP = PP.setTimeout(yP, 5e3), jP || vP ? PP.clearTimeout(gP) : RP.add(gP)
                  } catch (PP) {
                    yP()
                  }
                  return JP => {
                    !vP && AP && (vP = !0, void 0 !== gP && (PP.clearTimeout(gP), RP.delete(gP)), jP ? JP && fP(lP) : (IP.ready = !0, JP || (IP.emit = void 0), sP(SP)))
                  }
                },
                reset() {
                  AP = !1, RP.forEach((JP => PP.clearTimeout(JP))), RP.clear(), JP.clear()
                }
              }
            }(RP);
            SP.push(JP.reset), gP("styleSheet", (() => function(PP, JP) {
              let {
                styleSheetRuleCb: RP,
                mirror: AP,
                stylesheetManager: fP
              } = PP, {
                win: sP,
                mutationQueue: SP
              } = JP;
              if (!sP.CSSStyleSheet || !sP.CSSStyleSheet.prototype) return () => {};
              const GP = sP.CSSStyleSheet.prototype.insertRule;
              sP.CSSStyleSheet.prototype.insertRule = new Proxy(GP, {
                apply: FR(((PP, JP, sP) => {
                  const [GP] = sP, lP = PP.apply(JP, sP);
                  fP.onCssomSheetMutation(JP);
                  const {
                    id: wP,
                    styleId: IP
                  } = MR(JP, AP, fP.styleMirror);
                  return (wP && -1 !== wP || IP && -1 !== IP) && SP.queueMutation(JP, (() => RP({
                    id: wP,
                    styleId: IP,
                    adds: [{
                      rule: GP,
                      index: lP
                    }]
                  }))), lP
                }), "host")
              }), sP.CSSStyleSheet.prototype.addRule = function(PP, JP) {
                let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return sP.CSSStyleSheet.prototype.insertRule.apply(this, [`${PP} { ${JP} }`, RP])
              };
              const lP = sP.CSSStyleSheet.prototype.deleteRule;
              let wP, IP;
              sP.CSSStyleSheet.prototype.deleteRule = new Proxy(lP, {
                apply: FR(((PP, JP, sP) => {
                  const [GP] = sP, lP = PP.apply(JP, sP);
                  fP.onCssomSheetMutation(JP);
                  const {
                    id: wP,
                    styleId: IP
                  } = MR(JP, AP, fP.styleMirror);
                  return (wP && -1 !== wP || IP && -1 !== IP) && SP.queueMutation(JP, (() => RP({
                    id: wP,
                    styleId: IP,
                    removes: [{
                      index: GP
                    }]
                  }))), lP
                }), "host")
              }), sP.CSSStyleSheet.prototype.removeRule = function(PP) {
                return sP.CSSStyleSheet.prototype.deleteRule.apply(this, [PP])
              }, sP.CSSStyleSheet.prototype.replace && (wP = sP.CSSStyleSheet.prototype.replace, sP.CSSStyleSheet.prototype.replace = new Proxy(wP, {
                apply: FR(((PP, JP, sP) => {
                  const [GP] = sP, lP = PP.apply(JP, sP);
                  try {
                    const PP = null == lP ? void 0 : lP.then;
                    if (JP.ownerNode || !lP || "function" != typeof PP) return lP;
                    fP.onCssomSheetMutation(JP);
                    const {
                      id: sP,
                      styleId: wP
                    } = MR(JP, AP, fP.styleMirror);
                    if (!(sP && -1 !== sP || wP && -1 !== wP)) return lP;
                    const IP = SP.queuePendingMutation(JP, (() => RP({
                      id: sP,
                      styleId: wP,
                      replace: GP
                    })), (() => {
                      const PP = gJ(JP);
                      null !== PP && RP({
                        id: sP,
                        styleId: wP,
                        replace: PP
                      })
                    }));
                    try {
                      PP.call(lP, (() => IP(!0)), (() => IP(!1)))
                    } catch (RP) {
                      IP(!1)
                    }
                  } catch (RP) {}
                  return lP
                }), "host")
              })), sP.CSSStyleSheet.prototype.replaceSync && (IP = sP.CSSStyleSheet.prototype.replaceSync, sP.CSSStyleSheet.prototype.replaceSync = new Proxy(IP, {
                apply: FR(((PP, JP, sP) => {
                  const [GP] = sP, lP = PP.apply(JP, sP);
                  fP.onCssomSheetMutation(JP);
                  const {
                    id: wP,
                    styleId: IP
                  } = MR(JP, AP, fP.styleMirror);
                  return (wP && -1 !== wP || IP && -1 !== IP) && SP.queueMutation(JP, (() => RP({
                    id: wP,
                    styleId: IP,
                    replaceSync: GP
                  }))), lP
                }), "host")
              }));
              const gP = {};
              ER("CSSGroupingRule") ? gP.CSSGroupingRule = sP.CSSGroupingRule : (ER("CSSMediaRule") && (gP.CSSMediaRule = sP.CSSMediaRule), ER("CSSConditionRule") && (gP.CSSConditionRule = sP.CSSConditionRule), ER("CSSSupportsRule") && (gP.CSSSupportsRule = sP.CSSSupportsRule));
              const jP = {};
              return Object.entries(gP).forEach((PP => {
                let [JP, sP] = PP;
                jP[JP] = {
                  insertRule: sP.prototype.insertRule,
                  deleteRule: sP.prototype.deleteRule
                }, sP.prototype.insertRule = new Proxy(jP[JP].insertRule, {
                  apply: FR(((PP, JP, sP) => {
                    const [GP] = sP, lP = PP.apply(JP, sP);
                    fP.onCssomSheetMutation(JP.parentStyleSheet);
                    const {
                      id: wP,
                      styleId: IP
                    } = MR(JP.parentStyleSheet, AP, fP.styleMirror);
                    if (JP.parentStyleSheet && (wP && -1 !== wP || IP && -1 !== IP)) {
                      const PP = [...CR(JP), lP];
                      SP.queueMutation(JP.parentStyleSheet, (() => RP({
                        id: wP,
                        styleId: IP,
                        adds: [{
                          rule: GP,
                          index: PP
                        }]
                      })))
                    }
                    return lP
                  }), "host")
                }), sP.prototype.deleteRule = new Proxy(jP[JP].deleteRule, {
                  apply: FR(((PP, JP, sP) => {
                    const [GP] = sP, lP = PP.apply(JP, sP);
                    fP.onCssomSheetMutation(JP.parentStyleSheet);
                    const {
                      id: wP,
                      styleId: IP
                    } = MR(JP.parentStyleSheet, AP, fP.styleMirror);
                    if (JP.parentStyleSheet && (wP && -1 !== wP || IP && -1 !== IP)) {
                      const PP = [...CR(JP), GP];
                      SP.queueMutation(JP.parentStyleSheet, (() => RP({
                        id: wP,
                        styleId: IP,
                        removes: [{
                          index: PP
                        }]
                      })))
                    }
                    return lP
                  }), "host")
                })
              })), FR((() => {
                sP.CSSStyleSheet.prototype.insertRule = GP, sP.CSSStyleSheet.prototype.deleteRule = lP, wP && (sP.CSSStyleSheet.prototype.replace = wP), IP && (sP.CSSStyleSheet.prototype.replaceSync = IP), Object.entries(gP).forEach((PP => {
                  let [JP, RP] = PP;
                  RP.prototype.insertRule = jP[JP].insertRule, RP.prototype.deleteRule = jP[JP].deleteRule
                }))
              }))
            }(PP, {
              win: RP,
              mutationQueue: JP
            }))), gP("adoptedStyleSheet", (() => UR(PP, PP.doc))), gP("styleDeclaration", (() => function(PP, JP) {
              let {
                styleDeclarationCb: RP,
                mirror: AP,
                ignoreCSSAttributes: fP,
                stylesheetManager: sP
              } = PP, {
                win: SP,
                mutationQueue: GP
              } = JP;
              const lP = SP.CSSStyleDeclaration.prototype.setProperty;
              SP.CSSStyleDeclaration.prototype.setProperty = new Proxy(lP, {
                apply: FR(((PP, JP, SP) => {
                  var lP;
                  const [wP, IP, gP] = SP, jP = PP.apply(JP, SP);
                  if (fP.has(wP)) return jP;
                  const vP = null === (lP = JP.parentRule) || void 0 === lP ? void 0 : lP.parentStyleSheet;
                  sP.onCssomSheetMutation(vP);
                  const {
                    id: yP,
                    styleId: zP
                  } = MR(vP, AP, sP.styleMirror);
                  if (yP && -1 !== yP || zP && -1 !== zP) {
                    const PP = CR(JP.parentRule);
                    GP.queueMutation(vP, (() => RP({
                      id: yP,
                      styleId: zP,
                      set: {
                        property: wP,
                        value: IP,
                        priority: gP
                      },
                      index: PP
                    })))
                  }
                  return jP
                }), "host")
              });
              const wP = SP.CSSStyleDeclaration.prototype.removeProperty;
              return SP.CSSStyleDeclaration.prototype.removeProperty = new Proxy(wP, {
                apply: FR(((PP, JP, SP) => {
                  var lP;
                  const [wP] = SP, IP = PP.apply(JP, SP);
                  if (fP.has(wP)) return IP;
                  const gP = null === (lP = JP.parentRule) || void 0 === lP ? void 0 : lP.parentStyleSheet;
                  sP.onCssomSheetMutation(gP);
                  const {
                    id: jP,
                    styleId: vP
                  } = MR(gP, AP, sP.styleMirror);
                  if (jP && -1 !== jP || vP && -1 !== vP) {
                    const PP = CR(JP.parentRule);
                    GP.queueMutation(gP, (() => RP({
                      id: jP,
                      styleId: vP,
                      remove: {
                        property: wP
                      },
                      index: PP
                    })))
                  }
                  return IP
                }), "host")
              }), FR((() => {
                SP.CSSStyleDeclaration.prototype.setProperty = lP, SP.CSSStyleDeclaration.prototype.removeProperty = wP
              }))
            }(PP, {
              win: RP,
              mutationQueue: JP
            }))), PP.collectFonts && gP("font", (() => function(PP) {
              let {
                fontCb: JP,
                doc: RP
              } = PP;
              const AP = RP.defaultView;
              if (!AP) return () => {};
              const fP = [],
                sP = new WeakMap,
                SP = AP.FontFace;
              AP.FontFace = function(PP, JP, RP) {
                const AP = new SP(PP, JP, RP);
                return sP.set(AP, {
                  family: PP,
                  buffer: "string" != typeof JP,
                  descriptors: RP,
                  fontSource: "string" == typeof JP ? JP : JSON.stringify(Array.from(new Uint8Array(JP)))
                }), AP
              };
              const GP = YP(RP.fonts, "add", (function(PP) {
                return function(RP) {
                  return setTimeout(FR((() => {
                    const PP = sP.get(RP);
                    PP && (JP(PP), sP.delete(RP))
                  })), 0), PP.apply(this, [RP])
                }
              }));
              return fP.push((() => {
                AP.FontFace = SP
              })), fP.push(GP), FR((() => {
                fP.forEach((PP => PP()))
              }))
            }(PP)))
          }
          gP("selection", (() => function(PP) {
            const {
              doc: JP,
              mirror: RP,
              blockClass: AP,
              blockSelector: fP,
              selectionCb: sP
            } = PP;
            let SP = !0;
            const GP = FR((() => {
              const PP = JP.getSelection();
              if (!PP || SP && (null == PP ? void 0 : PP.isCollapsed)) return;
              SP = PP.isCollapsed || !1;
              const GP = [],
                lP = PP.rangeCount || 0;
              for (let JP = 0; lP > JP; JP++) {
                const {
                  startContainer: sP,
                  startOffset: SP,
                  endContainer: lP,
                  endOffset: wP
                } = PP.getRangeAt(JP);
                LR(sP, AP, fP, !0) || LR(lP, AP, fP, !0) || GP.push({
                  start: RP.getId(sP),
                  startOffset: SP,
                  end: RP.getId(lP),
                  endOffset: wP
                })
              }
              sP({
                Dp: GP
              })
            }));
            return GP(), sR("selectionchange", GP)
          }(PP))), gP("customElement", (() => function(PP) {
            let {
              doc: JP,
              customElementCb: RP
            } = PP;
            const AP = JP.defaultView;
            return AP && AP.customElements ? YP(AP.customElements, "define", (function(PP) {
              return function(JP, AP, fP) {
                try {
                  RP({
                    define: {
                      name: JP
                    }
                  })
                } catch (PP) {
                  console.warn(`Custom element callback failed for ${JP}`)
                }
                return PP.apply(this, [JP, AP, fP])
              }
            })) : () => {}
          }(PP)));
          for (const JP of PP.plugins) gP(`plugin:${JP.name}`, (() => JP.observer(JP.callback, RP, JP.options)))
        } catch (PP) {
          try {
            GP()
          } catch (PP) {}
          throw PP
        }
        return GP
      }

      function VR(PP) {
        return void 0 !== window[PP]
      }

      function ER(PP) {
        return Boolean(void 0 !== window[PP] && window[PP].prototype && "insertRule" in window[PP].prototype && "deleteRule" in window[PP].prototype)
      }
      var uR = class {
          constructor(PP) {
            fJ(this, "generateIdFn", void 0), fJ(this, "iframeRemoteIdToLocalIdMap", new WeakMap), fJ(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = PP
          }
          getId(PP, JP, RP, AP) {
            if (0 > JP) return JP;
            const fP = RP || this.getRemoteIdToLocalIdMap(PP),
              sP = AP || this.getLocalIdToRemoteIdMap(PP);
            let SP = fP.get(JP);
            return void 0 === SP && (SP = this.generateIdFn(), fP.set(JP, SP), sP.set(SP, JP)), SP
          }
          getIds(PP, JP) {
            const RP = this.getRemoteIdToLocalIdMap(PP),
              AP = this.getLocalIdToRemoteIdMap(PP);
            return JP.map((JP => this.getId(PP, JP, RP, AP)))
          }
          getRemoteId(PP, JP, RP) {
            var AP;
            return "number" != typeof JP || 0 > JP ? JP : null !== (AP = (RP || this.getLocalIdToRemoteIdMap(PP)).get(JP)) && void 0 !== AP ? AP : -1
          }
          getRemoteIds(PP, JP) {
            const RP = this.getLocalIdToRemoteIdMap(PP);
            return JP.map((JP => this.getRemoteId(PP, JP, RP)))
          }
          reset(PP) {
            if (!PP) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(PP), this.iframeLocalIdToRemoteIdMap.delete(PP)
          }
          getRemoteIdToLocalIdMap(PP) {
            let JP = this.iframeRemoteIdToLocalIdMap.get(PP);
            return JP || (JP = new Map, this.iframeRemoteIdToLocalIdMap.set(PP, JP)), JP
          }
          getLocalIdToRemoteIdMap(PP) {
            let JP = this.iframeLocalIdToRemoteIdMap.get(PP);
            return JP || (JP = new Map, this.iframeLocalIdToRemoteIdMap.set(PP, JP)), JP
          }
        },
        PA = class {
          constructor(PP) {
            fJ(this, "iframes", new WeakMap), fJ(this, "crossOriginIframeMap", new WeakMap), fJ(this, "crossOriginIframeMirror", new uR(cJ)), fJ(this, "crossOriginIframeStyleMirror", void 0), fJ(this, "crossOriginIframeRootIdMap", new WeakMap), fJ(this, "mirror", void 0), fJ(this, "mutationCb", void 0), fJ(this, "wrappedEmit", void 0), fJ(this, "loadListener", void 0), fJ(this, "pageHideListener", void 0), fJ(this, "stylesheetManager", void 0), fJ(this, "recordCrossOriginIframes", void 0), fJ(this, "messageHandler", void 0), fJ(this, "nestedIframeListeners", new Map), fJ(this, "attachedWindows", new WeakMap), fJ(this, "attachedDocuments", new WeakMap), fJ(this, "attachedIframes", new Map), fJ(this, "loadListenerDisposers", new WeakMap), fJ(this, "iframeElementsById", new Map), fJ(this, "pageHideHandlers", new WeakMap), this.mutationCb = PP.mutationCb, this.wrappedEmit = PP.wrappedEmit, this.stylesheetManager = PP.stylesheetManager, this.recordCrossOriginIframes = PP.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new uR(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = PP.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(PP) {
            this.iframes.set(PP, !0), PP.contentWindow && this.crossOriginIframeMap.set(PP.contentWindow, PP)
          }
          registerLoadListenerDisposer(PP, JP) {
            let RP = this.loadListenerDisposers.get(PP);
            RP || (RP = new Set, this.loadListenerDisposers.set(PP, RP)), RP.add(JP);
            const AP = this.mirror.getId(PP); - 1 !== AP && this.iframeElementsById.set(AP, PP)
          }
          getIframeElementById(PP) {
            var JP, RP, AP;
            return null !== (JP = null !== (RP = null === (AP = this.attachedIframes.get(PP)) || void 0 === AP ? void 0 : AP.element) && void 0 !== RP ? RP : this.iframeElementsById.get(PP)) && void 0 !== JP ? JP : null
          }
          forgetIframeId(PP) {
            this.attachedIframes.delete(PP), this.iframeElementsById.delete(PP)
          }
          disposeLoadListeners(PP) {
            const JP = this.loadListenerDisposers.get(PP);
            JP && (JP.forEach((PP => GR(PP))), this.loadListenerDisposers.delete(PP))
          }
          removePageHideListener(PP) {
            const JP = this.pageHideHandlers.get(PP);
            JP && (JP.forEach((PP => {
              let {
                win: JP,
                handler: RP
              } = PP;
              SR(JP, "pagehide", RP)
            })), this.pageHideHandlers.delete(PP))
          }
          addLoadListener(PP) {
            this.loadListener = PP
          }
          addPageHideListener(PP) {
            this.pageHideListener = PP
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(PP, JP) {
            const RP = this.mirror.getId(PP);
            return this.attachedIframes.set(RP, {
              element: PP,
              content: JP
            }), RP
          }
          attachIframe(PP, JP) {
            var RP;
            const AP = this.trackIframeContent(PP, JP);
            if (PP.contentDocument) {
              let JP = this.attachedDocuments.get(PP);
              JP || (JP = new Set, this.attachedDocuments.set(PP, JP)), JP.add(PP.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: AP,
                nextId: null,
                node: JP
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const fP = PP.contentWindow;
            if (this.recordCrossOriginIframes && fP && !this.nestedIframeListeners.has(fP)) {
              const JP = this.handleMessage.bind(this);
              GR((() => {
                fP.addEventListener("message", JP), this.nestedIframeListeners.set(fP, JP);
                let RP = this.attachedWindows.get(PP);
                RP || (RP = new Set, this.attachedWindows.set(PP, RP)), RP.add(fP)
              }))
            }
            GR((() => {
              const JP = PP.contentWindow;
              if (!JP) return;
              let RP = this.pageHideHandlers.get(PP);
              if (RP)
                for (const PP of RP)
                  if (PP.win === JP) return;
              const AP = () => {
                var JP;
                null === (JP = this.pageHideListener) || void 0 === JP || JP.call(this, PP), PP.contentDocument && this.mirror.removeNodeFromMap(PP.contentDocument)
              };
              JP.addEventListener("pagehide", AP), RP || (RP = new Set, this.pageHideHandlers.set(PP, RP)), RP.add({
                win: JP,
                handler: AP
              })
            })), null === (RP = this.loadListener) || void 0 === RP || RP.call(this, PP), PP.contentDocument && PP.contentDocument.adoptedStyleSheets && PP.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(PP.contentDocument.adoptedStyleSheets, this.mirror.getId(PP.contentDocument))
          }
          handleMessage(PP) {
            const JP = PP;
            if ("rrweb" !== JP.data.type || JP.origin !== JP.data.origin) return;
            if (!PP.source) return;
            const RP = this.crossOriginIframeMap.get(PP.source);
            if (!RP) return;
            const AP = this.transformCrossOriginEvent(RP, JP.data.event);
            AP && this.wrappedEmit(AP, JP.data.isCheckout)
          }
          transformCrossOriginEvent(PP, JP) {
            switch (JP.type) {
              case GP.FullSnapshot: {
                this.crossOriginIframeMirror.reset(PP), this.crossOriginIframeStyleMirror.reset(PP), this.replaceIdOnNode(JP.data.node, PP);
                const RP = JP.data.node.id;
                return this.crossOriginIframeRootIdMap.set(PP, RP), this.patchRootIdOnNode(JP.data.node, RP), this.trackIframeContent(PP, JP.data.node), {
                  timestamp: JP.timestamp,
                  type: GP.IncrementalSnapshot,
                  data: {
                    source: lP.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(PP),
                      nextId: null,
                      node: JP.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case GP.Meta:
              case GP.Load:
              case GP.DomContentLoaded:
                return !1;
              case GP.Plugin:
                return JP;
              case GP.Custom:
                return this.replaceIds(JP.data.payload, PP, ["id", "parentId", "previousId", "nextId"]), JP;
              case GP.IncrementalSnapshot:
                switch (JP.data.source) {
                  case lP.Mutation:
                    return JP.data.adds.forEach((JP => {
                      this.replaceIds(JP, PP, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(JP.node, PP);
                      const RP = this.crossOriginIframeRootIdMap.get(PP);
                      RP && this.patchRootIdOnNode(JP.node, RP)
                    })), JP.data.removes.forEach((JP => {
                      this.replaceIds(JP, PP, ["parentId", "id"])
                    })), JP.data.attributes.forEach((JP => {
                      this.replaceIds(JP, PP, ["id"])
                    })), JP.data.texts.forEach((JP => {
                      this.replaceIds(JP, PP, ["id"])
                    })), JP;
                  case lP.Drag:
                  case lP.TouchMove:
                  case lP.MouseMove:
                    return JP.data.positions.forEach((JP => {
                      this.replaceIds(JP, PP, ["id"])
                    })), JP;
                  case lP.ViewportResize:
                    return !1;
                  case lP.MediaInteraction:
                  case lP.MouseInteraction:
                  case lP.Scroll:
                  case lP.CanvasMutation:
                  case lP.Input:
                    return this.replaceIds(JP.data, PP, ["id"]), JP;
                  case lP.StyleSheetRule:
                  case lP.StyleDeclaration:
                    return this.replaceIds(JP.data, PP, ["id"]), this.replaceStyleIds(JP.data, PP, ["styleId"]), JP;
                  case lP.Font:
                    return JP;
                  case lP.Selection:
                    return JP.data.Dp.forEach((JP => {
                      this.replaceIds(JP, PP, ["start", "end"])
                    })), JP;
                  case lP.AdoptedStyleSheet:
                    var RP;
                    return this.replaceIds(JP.data, PP, ["id"]), this.replaceStyleIds(JP.data, PP, ["styleIds"]), null === (RP = JP.data.styles) || void 0 === RP || RP.forEach((JP => {
                      this.replaceStyleIds(JP, PP, ["styleId"])
                    })), JP
                }
            }
            return !1
          }
          replace(PP, JP, RP, AP) {
            for (const fP of AP)(Array.isArray(JP[fP]) || "number" == typeof JP[fP]) && (JP[fP] = Array.isArray(JP[fP]) ? PP.getIds(RP, JP[fP]) : PP.getId(RP, JP[fP]));
            return JP
          }
          replaceIds(PP, JP, RP) {
            return this.replace(this.crossOriginIframeMirror, PP, JP, RP)
          }
          replaceStyleIds(PP, JP, RP) {
            return this.replace(this.crossOriginIframeStyleMirror, PP, JP, RP)
          }
          replaceIdOnNode(PP, JP) {
            this.replaceIds(PP, JP, ["id", "rootId"]), "childNodes" in PP && PP.childNodes.forEach((PP => {
              this.replaceIdOnNode(PP, JP)
            }))
          }
          patchRootIdOnNode(PP, JP) {
            PP.type === vP.Document || PP.rootId || (PP.rootId = JP), "childNodes" in PP && PP.childNodes.forEach((PP => {
              this.patchRootIdOnNode(PP, JP)
            }))
          }
          removeIframeById(PP) {
            const JP = this.attachedIframes.get(PP),
              RP = (null == JP ? void 0 : JP.element) || this.iframeElementsById.get(PP) || this.mirror.hSP(PP);
            if (this.iframeElementsById.delete(PP), RP) {
              const PP = RP.contentWindow,
                JP = this.attachedWindows.get(RP);
              JP && (JP.forEach((PP => {
                const JP = this.nestedIframeListeners.get(PP);
                JP && (SR(PP, "message", JP), this.nestedIframeListeners.delete(PP)), this.crossOriginIframeMap.delete(PP)
              })), this.attachedWindows.delete(RP)), PP && this.nestedIframeListeners.has(PP) && (SR(PP, "message", this.nestedIframeListeners.get(PP)), this.nestedIframeListeners.delete(PP)), PP && this.crossOriginIframeMap.delete(PP), this.iframes.delete(RP), this.disposeLoadListeners(RP), this.removePageHideListener(RP);
              const AP = this.attachedDocuments.get(RP);
              AP && (AP.forEach((PP => {
                GR((() => this.mirror.removeNodeFromMap(PP)))
              })), GR((() => KR(RP, AP))), this.attachedDocuments.delete(RP))
            }
            JP && this.attachedIframes.delete(PP)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const PP = [];
            this.attachedIframes.forEach(((JP, RP) => {
              this.mirror.has(RP) || PP.push(RP)
            })), PP.forEach((PP => this.removeIframeById(PP)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((PP, JP) => {
              let {
                content: RP
              } = PP;
              this.mirror.has(JP) ? this.mutationCb({
                adds: [{
                  parentId: JP,
                  nextId: null,
                  node: RP
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(JP)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && SR(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((PP, JP) => {
              SR(JP, "message", PP)
            })), this.nestedIframeListeners.clear();
            const PP = new Set;
            this.iframeElementsById.forEach((JP => PP.add(JP))), this.attachedIframes.forEach((JP => {
              let {
                element: RP
              } = JP;
              return PP.add(RP)
            })), PP.forEach((PP => {
              this.disposeLoadListeners(PP), this.removePageHideListener(PP)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        JA = class {
          constructor(PP) {
            fJ(this, "shadowDoms", new WeakSet), fJ(this, "mutationCb", void 0), fJ(this, "scrollCb", void 0), fJ(this, "bypassOptions", void 0), fJ(this, "mirror", void 0), fJ(this, "restoreHandlers", []), this.mutationCb = PP.mutationCb, this.scrollCb = PP.scrollCb, this.bypassOptions = PP.bypassOptions, this.mirror = PP.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(PP, JP) {
            var RP, fP;
            if (!GJ(PP)) return;
            if (this.shadowDoms.has(PP)) return;
            this.shadowDoms.add(PP);
            const sP = null !== (RP = null === (fP = iP.host(PP)) || void 0 === fP ? void 0 : fP.ownerDocument) && void 0 !== RP ? RP : JP,
              {
                observer: SP,
                buffer: GP
              } = eR(AP(AP({}, this.bypassOptions), {}, {
                doc: sP,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), PP);
            this.restoreHandlers.push({
              doc: sP,
              handler() {
                SP.disconnect(), GP.destroy(), GP.releaseCanvasManager();
                const PP = kR.indexOf(GP); - 1 !== PP && kR.splice(PP, 1)
              }
            }), this.restoreHandlers.push({
              doc: sP,
              handler: dR(AP(AP({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: PP,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              PP.adoptedStyleSheets && PP.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(PP.adoptedStyleSheets, this.mirror.getId(iP.host(PP))), this.restoreHandlers.push({
                doc: sP,
                handler: UR({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, PP)
              })
            }), 0)
          }
          observeAttachShadow(PP) {
            GR((() => {
              const JP = PP.contentWindow,
                RP = PP.contentDocument;
              JP && RP && this.patchAttachShadow(JP.Element, RP)
            }))
          }
          patchAttachShadow(PP, JP) {
            const RP = this;
            this.restoreHandlers.push({
              doc: JP,
              handler: YP(PP.prototype, "attachShadow", (function(PP) {
                return function(AP) {
                  const fP = PP.call(this, AP),
                    sP = iP.shadowRoot(this);
                  return sP && iR(this) && RP.addShadowRoot(sP, JP), fP
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((PP => {
              let {
                handler: JP
              } = PP;
              try {
                JP()
              } catch (JP) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(PP) {
            const JP = [];
            for (const RP of this.restoreHandlers)
              if (RP.doc === PP) try {
                RP.handler()
              } catch (PP) {} else JP.push(RP);
            this.restoreHandlers = JP
          }
        },
        RA = "skip-frame";

      function AA(PP) {
        if ("object" != typeof PP || null === PP) return !1;
        const {
          x: JP,
          y: RP,
          width: AP,
          height: fP
        } = PP;
        return Number.isFinite(JP) && Number.isFinite(RP) && Number.isFinite(AP) && Number.isFinite(fP) && AP >= 0 && fP >= 0
      }
      for (var fA = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", sA = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), SA = 0; 64 > SA; SA++) sA[fA.charCodeAt(SA)] = SA;
      var GA = function(PP) {
          var JP, RP = new Uint8Array(PP),
            AP = RP.length,
            fP = "";
          for (JP = 0; AP > JP; JP += 3) fP += fA[RP[JP] >> 2], fP += fA[(3 & RP[JP]) << 4 | RP[JP + 1] >> 4], fP += fA[(15 & RP[JP + 1]) << 2 | RP[JP + 2] >> 6], fP += fA[63 & RP[JP + 2]];
          return AP % 3 == 2 ? fP = fP.substring(0, fP.length - 1) + "=" : AP % 3 == 1 && (fP = fP.substring(0, fP.length - 2) + "=="), fP
        },
        lA = !1,
        wA = new Map,
        IA = (PP, JP, RP) => {
          if (!PP || !vA(PP, JP) && "object" != typeof PP) return;
          const AP = function(PP, JP) {
            let RP = wA.get(PP);
            return RP || (RP = new Map, wA.set(PP, RP)), RP.has(JP) || RP.set(JP, []), RP.get(JP)
          }(RP, PP.constructor.name);
          let fP = AP.indexOf(PP);
          return -1 === fP && (fP = AP.length, AP.push(PP)), fP
        };

      function gA(PP, JP, RP, AP) {
        if (PP instanceof Array) return PP.map((PP => gA(PP, JP, RP, AP)));
        if (null === PP) return PP;
        if (PP instanceof Float32Array || PP instanceof Float64Array || PP instanceof Int32Array || PP instanceof Uint32Array || PP instanceof Uint8Array || PP instanceof Uint16Array || PP instanceof Int16Array || PP instanceof Int8Array || PP instanceof Uint8ClampedArray) return {
          rr_type: PP.constructor.name,
          args: [Object.values(PP)]
        };
        if (PP instanceof ArrayBuffer) return {
          rr_type: PP.constructor.name,
          base64: GA(PP)
        };
        if (PP instanceof DataView) return {
          rr_type: PP.constructor.name,
          args: [gA(PP.buffer, JP, RP, AP), PP.byteOffset, PP.byteLength]
        };
        if (PP instanceof HTMLImageElement) {
          const JP = PP.constructor.name,
            {
              src: RP
            } = PP;
          return {
            rr_type: JP,
            src: RP
          }
        }
        if (PP instanceof HTMLCanvasElement) {
          const JP = "HTMLImageElement";
          let RP;
          try {
            RP = PP.toDataURL(AP.type, AP.quality)
          } catch (PP) {
            throw function(PP) {
              "SecurityError" === (null == PP ? void 0 : PP.name) ? lA || (lA = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", PP)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", PP)
            }(PP), PP
          }
          return {
            rr_type: JP,
            src: RP
          }
        }
        return PP instanceof ImageData ? {
          rr_type: PP.constructor.name,
          args: [gA(PP.data, JP, RP, AP), PP.width, PP.height]
        } : vA(PP, JP) || "object" == typeof PP ? {
          rr_type: PP.constructor.name,
          index: IA(PP, JP, RP)
        } : PP
      }
      var jA = (PP, JP, RP, AP) => PP.map((PP => gA(PP, JP, RP, AP))),
        vA = (PP, JP) => {
          const RP = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((PP => "function" == typeof JP[PP]));
          return Boolean(RP.find((RP => PP instanceof JP[RP])))
        },
        yA = ["webgl", "webgl2"];

      function zA(PP) {
        return "nodeType" in PP
      }

      function pA(PP, JP, RP, fP) {
        const sP = [];
        try {
          if (fP) {
            const fP = function(PP, JP, RP) {
              const fP = PP.GPUCanvasContext;
              if ((null == fP ? void 0 : fP.prototype) && "function" == typeof fP.prototype.configure) return YP(fP.prototype, "configure", (function(fP) {
                return function(sP) {
                  const SP = function(PP) {
                    const {
                      canvas: JP
                    } = PP;
                    return JP && "object" == typeof JP ? JP : null
                  }(this);
                  if (!SP || zA(SP) && LR(SP, JP, RP, !0)) return fP.call(this, sP);
                  zA(SP) && !("__context" in SP) && (SP.__context = "webgpu");
                  const GP = function(PP) {
                    const JP = PP.GPUTextureUsage;
                    return JP ? JP.COPY_SRC | JP.RENDER_ATTACHMENT : null
                  }(PP);
                  return fP.call(this, null !== GP && sP ? AP(AP({}, sP), {}, {
                    usage: "number" == typeof sP.usage ? sP.usage | GP : GP
                  }) : sP)
                }
              }))
            }(PP, JP, RP);
            fP && sP.push(fP)
          }
          const SP = YP(PP.HTMLCanvasElement.prototype, "getContext", (function(PP) {
            return function(AP) {
              const sP = function(PP) {
                return "experimental-webgl" === PP ? "webgl" : PP
              }(AP);
              for (var SP = arguments.length, GP = new Array(SP > 1 ? SP - 1 : 0), lP = 1; lP < SP; lP++) GP[lP - 1] = arguments[lP];
              if (!LR(this, JP, RP, !0) && ("__context" in this || (this.__context = sP), fP && yA.includes(sP)))
                if (GP[0] && "object" == typeof GP[0]) {
                  const PP = GP[0];
                  PP.preserveDrawingBuffer || (PP.preserveDrawingBuffer = !0)
                } else GP.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return PP.apply(this, [AP, ...GP])
            }
          }));
          sP.push(SP)
        } catch (PP) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          sP.forEach((PP => PP()))
        }
      }

      function xA(PP, JP, RP, AP, fP, sP, SP) {
        const GP = [],
          lP = Object.getOwnPropertyNames(PP);
        for (const wP of lP)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(wP)) try {
            if ("function" != typeof PP[wP]) continue;
            const lP = YP(PP, wP, (function(PP) {
              return function() {
                for (var GP = arguments.length, lP = new Array(GP), IP = 0; IP < GP; IP++) lP[IP] = arguments[IP];
                const gP = PP.apply(this, lP);
                if (IA(gP, sP, this), this.canvas && "tagName" in this.canvas && !LR(this.canvas, AP, fP, !0)) {
                  let AP;
                  try {
                    AP = jA(lP, sP, this, SP)
                  } catch (PP) {}
                  AP && RP(this.canvas, {
                    type: JP,
                    property: wP,
                    args: AP
                  })
                }
                return gP
              }
            }));
            GP.push(lP)
          } catch (sP) {
            const SP = jR(PP, wP, {
              set(PP) {
                this.canvas && "tagName" in this.canvas && !LR(this.canvas, AP, fP, !0) && RP(this.canvas, {
                  type: JP,
                  property: wP,
                  args: [PP],
                  setter: !0
                })
              }
            });
            GP.push(SP)
          }
        return GP
      }
      var LA = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        HA = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", LA], {
          type: "text/javascript;charset=utf-8"
        });

      function ZA(PP) {
        let JP;
        try {
          if (JP = HA && (self.URL || self.webkitURL).createObjectURL(HA), !JP) throw "";
          const RP = new Worker(JP, {
            name: null == PP ? void 0 : PP.name
          });
          return RP.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(JP)
          })), RP
        } catch (JP) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(LA), {
            name: null == PP ? void 0 : PP.name
          })
        }
      }
      var nA = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function DA(PP) {
        for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
        console.warn(`[replay] canvas capture: ${PP}`, ...RP)
      }
      var TA, hA, aA, YA = class {
          onFullSnapshot() {
            var PP;
            null === (PP = this.resetFrameDedup) || void 0 === PP || PP.call(this)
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
          constructor(PP) {
            fJ(this, "pendingCanvasMutations", new Map), fJ(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), fJ(this, "mirror", void 0), fJ(this, "mutationCb", void 0), fJ(this, "resetObservers", void 0), fJ(this, "frozen", !1), fJ(this, "locked", !1), fJ(this, "rafIdTimestamp", null), fJ(this, "rafIdFlush", null), fJ(this, "refCount", 0), fJ(this, "torndown", !1), fJ(this, "resetFrameDedup", null), fJ(this, "processMutation", ((PP, JP) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(PP) || this.pendingCanvasMutations.set(PP, []), this.pendingCanvasMutations.get(PP).push(JP)
            }));
            const {
              sampling: JP = "all",
              win: RP,
              blockClass: AP,
              blockSelector: fP,
              recordCanvas: sP,
              dataURLOptions: SP,
              resolutionScale: GP,
              canvasMasking: lP
            } = PP;
            this.mutationCb = PP.mutationCb, this.mirror = PP.mirror, sP && "all" === JP && this.initCanvasMutationObserver(RP, AP, fP, SP), sP && "number" == typeof JP && this.initCanvasFPSObserver(JP, RP, AP, fP, {
              dataURLOptions: SP,
              resolutionScale: GP,
              canvasMasking: lP
            })
          }
          initCanvasFPSObserver(PP, JP, RP, AP, fP) {
            var SP = this;
            if (!("OffscreenCanvas" in JP)) return void DA("disabled because this browser does not support OffscreenCanvas");
            const GP = "number" == typeof fP.resolutionScale && Number.isFinite(fP.resolutionScale) ? Math.min(1, Math.max(.1, fP.resolutionScale)) : 1,
              lP = pA(JP, RP, AP, !0),
              wP = new Map;
            let IP;
            try {
              IP = new ZA
            } catch (PP) {
              return DA(`disabled because the encode worker did not start. ${nA}`, PP), void lP()
            }
            let jP = !1;
            IP.onerror = PP => {
              var JP;
              jP = !0, DA(`stopped because the encode worker failed. ${nA}`, PP), cancelAnimationFrame(pP), null === (JP = IP.terminate) || void 0 === JP || JP.call(IP), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              IP.postMessage({
                resetFrameDedup: !0
              })
            }, IP.onmessage = PP => {
              const {
                id: JP
              } = PP.data;
              if (wP.set(JP, !1), !("base64" in PP.data)) return;
              const {
                base64: RP,
                type: AP,
                displayWidth: fP,
                displayHeight: sP
              } = PP.data;
              this.mutationCb({
                id: JP,
                type: gP["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, fP, sP]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: RP
                      }],
                      type: AP
                    }]
                  }, 0, 0, fP, sP]
                }],
                displayWidth: fP,
                displayHeight: sP
              })
            };
            let vP = !1,
              yP = !1;
            const zP = 1e3 / PP;
            let pP, xP = 0;
            const LP = PP => {
              var lP;
              jP || (xP && zP > PP - xP || (xP = PP, (() => {
                const PP = [],
                  fP = JP => {
                    try {
                      JP.querySelectorAll("canvas").forEach((JP => {
                        LR(JP, RP, AP, !0) || PP.push(JP)
                      })), JP.querySelectorAll("*").forEach((PP => {
                        PP.shadowRoot && fP(PP.shadowRoot)
                      }))
                    } catch (PP) {}
                  };
                return fP(JP.document), PP
              })().forEach((lP = sP((function*(PP) {
                const JP = SP.mirror.getId(PP);
                if (-1 !== JP && !wP.get(JP) && 0 !== PP.width && 0 !== PP.height) {
                  wP.set(JP, !0);
                  try {
                    if (["webgl", "webgl2"].includes(PP.__context)) {
                      var RP, AP;
                      const fP = PP.getContext(PP.__context);
                      if (null == fP || null === (RP = fP.isContextLost) || void 0 === RP ? void 0 : RP.call(fP)) return void wP.set(JP, !1);
                      !1 === (null == fP || null === (AP = fP.getContextAttributes()) || void 0 === AP ? void 0 : AP.preserveDrawingBuffer) && fP.clear(fP.COLOR_BUFFER_BIT)
                    }
                    const sP = PP.clientWidth || PP.width,
                      SP = PP.clientHeight || PP.height,
                      lP = Math.max(1, Math.round(sP * GP)),
                      gP = Math.max(1, Math.round(SP * GP)),
                      jP = function(PP, JP, RP, AP, fP, sP) {
                        if (!PP || "function" != typeof PP.regionsFn) return;
                        let SP;
                        try {
                          SP = PP.regionsFn(JP)
                        } catch (PP) {
                          return RA
                        }
                        if (void 0 === SP) return;
                        if (!Array.isArray(SP) || !SP.every(AA)) return RA;
                        const GP = RP / fP,
                          lP = AP / sP;
                        return SP.filter((PP => PP.width > 0 && PP.height > 0)).map((PP => {
                          const JP = Math.floor(PP.x * GP),
                            RP = Math.floor(PP.y * lP);
                          return {
                            x: JP,
                            y: RP,
                            width: Math.ceil((PP.x + PP.width) * GP) - JP,
                            height: Math.ceil((PP.y + PP.height) * lP) - RP
                          }
                        }))
                      }(fP.canvasMasking, PP, lP, gP, sP, SP);
                    if ("skip-frame" === jP) return vP || (vP = !0, DA("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void wP.set(JP, !1);
                    const yP = yield createImageBitmap(PP, 1 > GP ? {
                      resizeWidth: lP,
                      resizeHeight: gP,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: lP,
                      resizeHeight: gP
                    });
                    IP.postMessage({
                      id: JP,
                      bitmap: yP,
                      width: lP,
                      height: gP,
                      displayWidth: sP,
                      displayHeight: SP,
                      dataURLOptions: fP.dataURLOptions,
                      maskRegions: jP
                    }, [yP])
                  } catch (PP) {
                    yP || (yP = !0, DA("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", PP)), wP.set(JP, !1)
                  }
                }
              })), function(PP) {
                return lP.apply(this, arguments)
              }))), pP = requestAnimationFrame(LP))
            };
            pP = requestAnimationFrame(LP), this.resetObservers = () => {
              var PP;
              lP(), cancelAnimationFrame(pP), null === (PP = IP.terminate) || void 0 === PP || PP.call(IP), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(PP, JP, RP, AP) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const fP = pA(PP, JP, RP, !1),
              sP = function(PP, JP, RP, AP, fP) {
                const sP = [],
                  SP = Object.getOwnPropertyNames(JP.CanvasRenderingContext2D.prototype);
                for (const GP of SP) try {
                  if ("function" != typeof JP.CanvasRenderingContext2D.prototype[GP]) continue;
                  const SP = YP(JP.CanvasRenderingContext2D.prototype, GP, (function(sP) {
                    return function() {
                      for (var SP = arguments.length, lP = new Array(SP), wP = 0; wP < SP; wP++) lP[wP] = arguments[wP];
                      return LR(this.canvas, RP, AP, !0) || setTimeout((() => {
                        let RP;
                        try {
                          RP = jA(lP, JP, this, fP)
                        } catch (PP) {
                          return
                        }
                        PP(this.canvas, {
                          type: gP["2D"],
                          property: GP,
                          args: RP
                        })
                      }), 0), sP.apply(this, lP)
                    }
                  }));
                  sP.push(SP)
                } catch (fP) {
                  const SP = jR(JP.CanvasRenderingContext2D.prototype, GP, {
                    set(JP) {
                      LR(this.canvas, RP, AP, !0) || PP(this.canvas, {
                        type: gP["2D"],
                        property: GP,
                        args: [JP],
                        setter: !0
                      })
                    }
                  });
                  sP.push(SP)
                }
                return () => {
                  sP.forEach((PP => PP()))
                }
              }(this.processMutation.bind(this), PP, JP, RP, AP),
              SP = function(PP, JP, RP, AP, fP) {
                const sP = [];
                return void 0 !== JP.WebGLRenderingContext && sP.push(...xA(JP.WebGLRenderingContext.prototype, gP.WebGL, PP, RP, AP, JP, fP)), void 0 !== JP.WebGL2RenderingContext && sP.push(...xA(JP.WebGL2RenderingContext.prototype, gP.WebGL2, PP, RP, AP, JP, fP)), () => {
                  sP.forEach((PP => PP()))
                }
              }(this.processMutation.bind(this), PP, JP, RP, AP);
            this.resetObservers = () => {
              fP(), sP(), SP()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const PP = JP => {
              this.rafStamps.latestId = JP, this.rafIdTimestamp = requestAnimationFrame(PP)
            };
            this.rafIdTimestamp = requestAnimationFrame(PP)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((PP, JP) => {
              const RP = this.mirror.getId(JP);
              this.flushPendingCanvasMutationFor(JP, RP)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(PP, JP) {
            if (this.frozen || this.locked) return;
            const RP = this.pendingCanvasMutations.get(PP);
            if (!RP || -1 === JP) return;
            const AP = RP.map((PP => function(PP, JP) {
                if (null == PP) return {};
                var RP, AP, fP = function(PP, JP) {
                  if (null == PP) return {};
                  var RP = {};
                  for (var AP in PP)
                    if ({}.hasOwnProperty.call(PP, AP)) {
                      if (JP.includes(AP)) continue;
                      RP[AP] = PP[AP]
                    } return RP
                }(PP, JP);
                if (Object.getOwnPropertySymbols) {
                  var sP = Object.getOwnPropertySymbols(PP);
                  for (AP = 0; sP.length > AP; AP++) JP.includes(RP = sP[AP]) || {}.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
                }
                return fP
              }(PP, SP))),
              {
                type: fP
              } = RP[0];
            this.mutationCb({
              id: JP,
              type: fP,
              commands: AP
            }), this.pendingCanvasMutations.delete(PP)
          }
        },
        iA = class {
          constructor(PP) {
            var JP;
            fJ(this, "trackedLinkElements", new WeakSet), fJ(this, "pendingDeferredSheets", new Set), fJ(this, "mutationCb", void 0), fJ(this, "adoptedStyleSheetCb", void 0), fJ(this, "maskAllElementAttributes", void 0), fJ(this, "maskAttributeFn", void 0), fJ(this, "styleMirror", new aR), this.mutationCb = PP.mutationCb, this.adoptedStyleSheetCb = PP.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (JP = PP.maskAllElementAttributes) && void 0 !== JP && JP, this.maskAttributeFn = PP.maskAttributeFn
          }
          attachLinkElement(PP, JP) {
            "_cssText" in JP.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: JP.id,
                attributes: JP.attributes
              }]
            }), this.trackLinkElement(PP)
          }
          beginDeferredLinkInlining(PP, JP) {
            if (-1 === JP || !PP.isConnected) return null;
            let RP = null,
              AP = null;
            try {
              AP = PP.sheet, AP && (RP = function(PP) {
                const JP = [];
                let RP = !1,
                  AP = null;
                const fP = new Map;

                function sP(PP) {
                  const fP = JP.pop();
                  if ("group" === fP.kind) {
                    if (null === PP) {
                      for (; JP.length > 0 && "group" === JP[JP.length - 1].kind;) JP.pop();
                      return void sP(null)
                    }
                    const RP = JP[JP.length - 1];
                    return RP.parts.push(PP), void(RP.index += 1)
                  }
                  if (!fP.importRule) return RP = !0, void(AP = PP);
                  SP(JP[JP.length - 1], fP.importRule, PP)
                }

                function SP(PP, JP, RP) {
                  try {
                    let fP;
                    try {
                      fP = RP || wJ(JP)
                    } catch (PP) {
                      fP = JP.cssText
                    }
                    try {
                      var AP;
                      fP && (null === (AP = JP.styleSheet) || void 0 === AP ? void 0 : AP.href) && (fP = mJ(fP, JP.styleSheet.href))
                    } catch (PP) {}
                    fP && PP.parts.push(fP), PP.index += 1
                  } catch (PP) {
                    sP(null)
                  }
                }

                function GP(PP) {
                  const RP = PP.rules[PP.index];
                  if ("sheet" === PP.kind && yJ(RP)) {
                    const AP = fP.get(RP);
                    return null === AP ? (PP.parts.push(RP.cssText), void(PP.index += 1)) : AP ? void JP.push({
                      kind: "sheet",
                      sheet: AP.sheet,
                      rules: AP.rules,
                      sheetHref: AP.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: RP
                    }) : void SP(PP, RP, null)
                  }
                  if (function(PP, RP) {
                      try {
                        const AP = function(PP) {
                          const JP = PP;
                          if (!JP.cssRules || 0 === JP.cssRules.length) return null;
                          if (JP.media && "string" == typeof JP.media.mediaText) return `@media ${JP.media.mediaText} {`;
                          if (zJ(PP)) {
                            if ("number" == typeof JP.type && 1 !== JP.type) return null;
                            const RP = JP.style ? JP.style.cssText : "";
                            return `${PP.selectorText} {${RP?" "+RP:""}`
                          }
                          if ("containerName" in JP) return "string" != typeof JP.containerQuery || JP.containerName && !pJ.test(JP.containerName) ? null : `@container ${JP.containerName?`${JP.containerName} `:""}${JP.containerQuery} {`;
                          if ("string" == typeof JP.conditionText) {
                            let AP = "";
                            try {
                              var RP;
                              AP = (null === (RP = PP.constructor) || void 0 === RP ? void 0 : RP.name) || ""
                            } catch (PP) {
                              return null
                            }
                            return "" === AP || "Object" === AP || "CSSSupportsRule" === AP ? `@supports ${JP.conditionText} {` : null
                          }
                          return "string" == typeof JP.name ? "keyText" in JP.cssRules[0] ? pJ.test(JP.name) ? `@keyframes ${JP.name} {` : null : "" === JP.name ? "@layer {" : xJ.test(JP.name) ? `@layer ${JP.name} {` : null : null
                        }(PP);
                        if (null === AP) return !1;
                        const fP = RP.sheetHref;
                        return JP.push({
                          kind: "group",
                          rules: Array.from(PP.cssRules),
                          sheetHref: fP,
                          index: 0,
                          parts: [],
                          prelude: fP ? mJ(AP, fP) : AP,
                          fixColons: "sheet" === RP.kind && zJ(PP) && PP.selectorText.includes(":")
                        }), !0
                      } catch (PP) {
                        return !1
                      }
                    }(RP, PP)) return;
                  let AP = RP.cssText;
                  "sheet" === PP.kind && zJ(RP) && RP.selectorText.includes(":") && (AP = vJ(AP)), PP.parts.push(PP.sheetHref ? mJ(AP, PP.sheetHref) : AP), PP.index += 1
                }
                return function(PP) {
                  try {
                    const RP = PP.rules || PP.cssRules;
                    if (!RP) return !1;
                    bP(RP);
                    let AP = PP.href;
                    !AP && PP.ownerNode && (AP = PP.ownerNode.baseURI);
                    const sP = Array.from(RP);
                    return JP.push({
                        kind: "sheet",
                        sheet: PP,
                        rules: sP,
                        sheetHref: AP,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(PP, JP) {
                        const RP = [{
                          sheet: JP,
                          rules: PP,
                          index: 0
                        }];
                        for (; RP.length > 0;) {
                          const JP = RP[RP.length - 1];
                          if (JP.index >= JP.rules.length) {
                            RP.pop();
                            continue
                          }
                          const AP = JP.rules[JP.index];
                          if (JP.index += 1, !yJ(AP) || fP.has(AP)) continue;
                          let sP = null;
                          try {
                            sP = AP.styleSheet
                          } catch (PP) {
                            fP.set(AP, null);
                            continue
                          }
                          if (sP && !RP.some((PP => PP.sheet === sP))) try {
                            const PP = sP.rules || sP.cssRules;
                            if (!PP) continue;
                            bP(PP);
                            let JP = sP.href;
                            !JP && sP.ownerNode && (JP = sP.ownerNode.baseURI);
                            const SP = Array.from(PP);
                            fP.set(AP, {
                              sheet: sP,
                              rules: SP,
                              sheetHref: JP
                            }), RP.push({
                              sheet: sP,
                              rules: SP,
                              index: 0
                            })
                          } catch (PP) {}
                        }
                      }(sP, PP), !0
                  } catch (PP) {
                    return !1
                  }
                }(PP) || (RP = !0), {
                  advance(PP) {
                    if (RP) return !0;
                    const fP = WP();
                    let SP = PP > 0 ? PP : 1;
                    try {
                      for (; !RP && SP > 0;) {
                        const RP = JP[JP.length - 1];
                        if (RP.index >= RP.rules.length) {
                          let JP = null;
                          try {
                            if ("group" === RP.kind) {
                              const PP = RP.prelude + RP.parts.join("") + "}";
                              JP = RP.fixColons ? vJ(PP) : PP
                            } else JP = lJ(RP.parts.join(""))
                          } catch (PP) {}
                          sP(JP)
                        } else {
                          SP -= 1;
                          try {
                            GP(RP)
                          } catch (PP) {
                            sP(null)
                          }
                        }
                      }
                    } catch (PP) {
                      RP = !0, AP = null
                    } finally {
                      EP(WP() - fP)
                    }
                    return RP
                  },
                  text: () => RP ? AP : null,
                  remainingRules() {
                    if (RP) return 0;
                    let PP = 0;
                    for (const RP of JP) PP += RP.rules.length - RP.index;
                    return PP
                  }
                }
              }(AP))
            } catch (PP) {}
            if (!RP || !AP) return JJ(), null;
            const fP = RP;
            let sP = !1;
            const SP = {
              sheet: AP,
              invalidate() {
                sP = !0
              }
            };
            this.pendingDeferredSheets.add(SP);
            let GP = !1;
            return {
              advance: RP => {
                if (GP) return !0;
                const lP = WP(),
                  wP = XP();
                let IP = !0;
                try {
                  if (sP) return GP = !0, JJ(), !0;
                  if (!fP.advance(RP)) return IP = !1, !1;
                  GP = !0;
                  const SP = fP.text();
                  if (!PP.isConnected) return !0;
                  let lP = null;
                  try {
                    lP = PP.sheet
                  } catch (PP) {}
                  return lP !== AP ? (JJ(), !0) : SP ? (this.emitCssTextMutation(PP, JP, SP), !0) : (JJ(), !0)
                } finally {
                  IP && this.pendingDeferredSheets.delete(SP), oP(gP = WP() - lP, null != (jP = wP) ? jP : mP) || (CP.totalMs += gP, gP > CP.slowestSliceMs && (CP.slowestSliceMs = gP))
                }
                var gP, jP
              },
              remainingRules: () => fP.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(SP)
              }
            }
          }
          onCssomSheetMutation(PP) {
            if (PP && 0 !== this.pendingDeferredSheets.size)
              for (const JP of this.pendingDeferredSheets) JP.sheet === PP && (this.pendingDeferredSheets.delete(JP), JP.invalidate())
          }
          inlineDeferredLinkElement(PP, JP) {
            var RP;
            null === (RP = this.beginDeferredLinkInlining(PP, JP)) || void 0 === RP || RP.advance(1 / 0)
          }
          emitCssTextMutation(PP, JP, RP) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: JP,
                attributes: {
                  _cssText: DJ({
                    element: PP,
                    name: "_cssText",
                    value: RP,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(PP) {
            this.trackedLinkElements.has(PP) || (this.trackedLinkElements.add(PP), this.trackStylesheetInLinkElement(PP))
          }
          adoptStyleSheets(PP, JP) {
            if (0 === PP.length) return;
            const RP = {
                id: JP,
                styleIds: []
              },
              AP = [];
            for (const fP of PP) {
              let PP;
              if (this.styleMirror.has(fP)) PP = this.styleMirror.getId(fP);
              else {
                const JP = this.styleMirror.add(fP);
                PP = JP;
                const RP = WP();
                try {
                  VP((() => {
                    try {
                      const PP = fP.rules || fP.cssRules;
                      PP && bP(PP)
                    } catch (PP) {}
                    AP.push({
                      styleId: JP,
                      rules: Array.from(fP.rules || CSSRule, ((PP, JP) => ({
                        rule: jJ(PP, fP.href),
                        index: JP
                      })))
                    })
                  }))
                } finally {
                  EP(WP() - RP)
                }
              }
              RP.styleIds.push(PP)
            }
            AP.length > 0 && (RP.styles = AP), this.adoptedStyleSheetCb(RP)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), VJ.forEach((PP => PP.abort())), VJ.clear()
          }
          trackStylesheetInLinkElement(PP) {}
        },
        WA = class {
          constructor() {
            fJ(this, "nodeMap", new WeakMap), fJ(this, "active", !1)
          }
          inOtherBuffer(PP, JP) {
            const RP = this.nodeMap.get(PP);
            return RP && Array.from(RP).some((PP => PP !== JP))
          }
          add(PP, JP) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(PP, (this.nodeMap.get(PP) || new Set).add(JP))
          }
          destroy() {}
        },
        mA = !1;
      try {
        if (2 !== Array.from([1], (PP => 2 * PP))[0]) {
          var OA;
          const PP = document.createElement("iframe");
          document.body.appendChild(PP), Array.from = (null === (OA = PP.contentWindow) || void 0 === OA ? void 0 : OA.Array.from) || Array.from, document.body.removeChild(PP)
        }
      } catch (PP) {
        console.debug("Unable to override Array.from", PP)
      }
      var rA = new LJ,
        XA = new Set([lP.Mutation, lP.MediaInteraction, lP.StyleSheetRule, lP.CanvasMutation, lP.Font, lP.Log, lP.StyleDeclaration, lP.AdoptedStyleSheet]);

      function oA(PP) {
        const JP = window;
        if ("function" == typeof JP.requestIdleCallback) {
          const RP = JP.requestIdleCallback(PP, {
            timeout: 2e3
          });
          return {
            cancel() {
              var PP;
              return null === (PP = JP.cancelIdleCallback) || void 0 === PP ? void 0 : PP.call(JP, RP)
            }
          }
        }
        const RP = setTimeout(PP, 250);
        return {
          cancel: () => clearTimeout(RP)
        }
      }

      function NA() {
        let PP, JP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          RP = !1,
          fP = !1;
        const {
          emit: sP,
          checkoutEveryNms: SP,
          checkoutEveryNth: wP,
          blockClass: IP = "rr-block",
          blockSelector: gP = null,
          ignoreClass: jP = "rr-ignore",
          ignoreSelector: vP = null,
          maskTextClass: yP = "rr-mask",
          maskTextSelector: zP = null,
          inlineStylesheet: pP = !0,
          inlineStylesheetBudgetRules: xP,
          maskAllInputs: LP,
          maskInputOptions: HP,
          slimDOMOptions: ZP,
          maskInputFn: nP,
          maskTextFn: DP,
          maskAllElementAttributes: TP = !1,
          maskAttributeFn: hP,
          hooks: aP,
          packFn: YP,
          sampling: WP = {},
          dataURLOptions: mP = {},
          canvasResolutionScale: OP,
          canvasMasking: XP,
          mousemoveWait: oP,
          recordDOM: NP = !0,
          recordCanvas: cP = !1,
          recordCrossOriginIframes: FP = !1,
          recordAfter: kP = ("DOMContentLoaded" === JP.recordAfter ? JP.recordAfter : "load"),
          userTriggeredOnInput: qP = !1,
          collectFonts: eP = !1,
          inlineImages: dP = !1,
          plugins: KP,
          keepIframeSrcFn: BP = () => !1,
          ignoreCSSAttributes: QP = new Set([]),
          attributeFilter: CP,
          errorHandler: tP
        } = JP;
        ! function(PP) {
          mR = PP
        }(tP);
        const bP = AP({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, mP),
          VP = !FP || window.parent === window;
        let EP = !1;
        if (!VP) try {
          window.parent.document && (EP = !1)
        } catch (JP) {
          EP = !0
        }
        if (VP && !sP) throw new Error("emit function is required");
        if (!VP && !EP) return () => {};
        void 0 !== oP && void 0 === WP.mousemove && (WP.mousemove = oP), rA.reset();
        const uP = !0 === LP ? {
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
          } : void 0 !== HP ? HP : {
            password: !0
          },
          JJ = AR(void 0 !== ZP && ZP);
        let AJ;
        ! function() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in PP && !PP.NodeList.prototype.forEach && (PP.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in PP && !PP.DOMTokenList.prototype.forEach && (PP.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let fJ = 0;
        const sJ = new Map;
        let SJ, GJ;
        const lJ = PP => {
          for (const JP of KP || []) JP.eventProcessor && (PP = JP.eventProcessor(PP));
          return YP && !EP && (PP = YP(PP)), PP
        };
        TA = (PP, JP) => {
          var RP;
          const AP = PP;
          if (AP.timestamp = vR(), !(null === (RP = kR[0]) || void 0 === RP ? void 0 : RP.isFrozen()) || AP.type === GP.FullSnapshot || AP.type === GP.IncrementalSnapshot && XA.has(AP.data.source) || kR.forEach((PP => PP.unfreeze())), VP) null == sP || sP(lJ(AP), JP);
          else if (EP) {
            const PP = {
              type: "rrweb",
              event: lJ(AP),
              origin: window.location.origin,
              isCheckout: JP
            };
            window.parent.postMessage(PP, "*")
          }
          if (AP.type === GP.FullSnapshot) AJ = AP, fJ = 0;
          else if (AP.type === GP.IncrementalSnapshot) {
            if (AP.data.source === lP.Mutation && AP.data.isAttachIframe) return;
            fJ++, (wP && fJ >= wP || SP && AP.timestamp - AJ.timestamp > SP) && hA(!0)
          }
        };
        const wJ = PP => {
            if (PP.removes && PP.removes.length > 0) {
              const JP = PP.adds.length > 0 ? new Set(PP.adds.map((PP => PP.node.id))) : null,
                RP = new Set;
              if (PP.adds.length > 0)
                for (const AP of PP.adds) {
                  const PP = rA.hSP(AP.node.id);
                  PP && "IFRAME" === PP.nodeName && RP.add(PP)
                }
              PP.removes.forEach((PP => {
                let {
                  id: AP
                } = PP;
                if (JP && JP.has(AP)) return;
                const fP = vJ.getIframeElementById(AP);
                fP && RP.has(fP) ? vJ.forgetIframeId(AP) : (null == SJ || SJ(AP), vJ.removeIframeById(AP))
              })), null == GJ || GJ(), vJ.cleanupDetachedIframes()
            }
            TA({
              type: GP.IncrementalSnapshot,
              data: AP({
                source: lP.Mutation
              }, PP)
            })
          },
          IJ = PP => TA({
            type: GP.IncrementalSnapshot,
            data: AP({
              source: lP.Scroll
            }, PP)
          }),
          gJ = PP => TA({
            type: GP.IncrementalSnapshot,
            data: AP({
              source: lP.CanvasMutation
            }, PP)
          }),
          jJ = new iA({
            mutationCb: wJ,
            adoptedStyleSheetCb: PP => TA({
              type: GP.IncrementalSnapshot,
              data: AP({
                source: lP.AdoptedStyleSheet
              }, PP)
            }),
            maskAllElementAttributes: TP,
            maskAttributeFn: hP
          }),
          vJ = new PA({
            mirror: rA,
            mutationCb: wJ,
            stylesheetManager: jJ,
            recordCrossOriginIframes: FP,
            wrappedEmit: TA
          });
        for (const AP of KP || []) AP.getMirror && AP.getMirror({
          nodeMirror: rA,
          crossOriginIframeMirror: vJ.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: vJ.crossOriginIframeStyleMirror
        });
        const yJ = new WA,
          zJ = null == XP ? void 0 : XP.configured;
        aA = new YA({
          recordCanvas: cP,
          mutationCb: gJ,
          win: window,
          blockClass: IP,
          blockSelector: gP,
          mirror: rA,
          sampling: WP.canvas,
          dataURLOptions: bP,
          resolutionScale: OP,
          canvasMasking: XP
        });
        const pJ = new JA({
          mutationCb: wJ,
          scrollCb: IJ,
          bypassOptions: {
            blockClass: IP,
            blockSelector: gP,
            maskTextClass: yP,
            maskTextSelector: zP,
            inlineStylesheet: pP,
            maskInputOptions: uP,
            dataURLOptions: bP,
            maskTextFn: DP,
            maskInputFn: nP,
            maskAllElementAttributes: TP,
            maskAttributeFn: hP,
            recordCanvas: cP,
            canvasMaskingConfigured: zJ,
            inlineImages: dP,
            sampling: WP,
            slimDOMOptions: JJ,
            iframeManager: vJ,
            stylesheetManager: jJ,
            canvasManager: aA,
            keepIframeSrcFn: BP,
            processedNodeManager: yJ,
            attributeFilter: CP
          },
          mirror: rA
        });
        hA = function() {
          let JP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (NP) {
            MP(xP);
            try {
              if (TA({
                  type: GP.Meta,
                  data: {
                    href: window.location.href,
                    width: pR(),
                    height: zR()
                  }
                }, JP), RP) return;
              null == PP || PP.cancel(), PP = void 0, jJ.reset(), pJ.init(), kR.forEach((PP => PP.lock()));
              let AP = null,
                fP = [];
              try {
                AP = function(PP, JP) {
                  const {
                    mirror: RP = new LJ,
                    blockClass: AP = "rr-block",
                    blockSelector: fP = null,
                    maskTextClass: sP = "rr-mask",
                    maskTextSelector: SP = null,
                    inlineStylesheet: GP = !0,
                    inlineImages: lP = !1,
                    recordCanvas: wP = !1,
                    canvasMaskingConfigured: IP,
                    maskAllInputs: gP = !1,
                    maskTextFn: jP,
                    maskInputFn: vP,
                    maskAllElementAttributes: yP = !1,
                    maskAttributeFn: zP,
                    slimDOM: pP = !1,
                    dataURLOptions: xP,
                    preserveWhiteSpace: LP,
                    onSerialize: HP,
                    onIframeLoad: ZP,
                    iframeLoadTimeout: nP,
                    onIframeListenerRegistered: DP,
                    onStylesheetLoad: TP,
                    stylesheetLoadTimeout: hP,
                    keepIframeSrcFn: aP = () => !1,
                    maxDepth: YP,
                    inlineStylesheetBudgetRules: iP
                  } = JP || {}, WP = !0 === gP ? {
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
                  } : !1 === gP ? {
                    password: !0
                  } : gP, mP = AR(pP);
                  MP(iP);
                  try {
                    return RR(PP, {
                      doc: PP,
                      mirror: RP,
                      blockClass: AP,
                      blockSelector: fP,
                      maskTextClass: sP,
                      maskTextSelector: SP,
                      skipChild: !1,
                      inlineStylesheet: GP,
                      maskInputOptions: WP,
                      maskTextFn: jP,
                      maskInputFn: vP,
                      maskAllElementAttributes: yP,
                      maskAttributeFn: zP,
                      slimDOMOptions: mP,
                      dataURLOptions: xP,
                      inlineImages: lP,
                      recordCanvas: wP,
                      canvasMaskingConfigured: IP,
                      preserveWhiteSpace: LP,
                      onSerialize: HP,
                      onIframeLoad: ZP,
                      iframeLoadTimeout: nP,
                      onIframeListenerRegistered: DP,
                      onStylesheetLoad: TP,
                      stylesheetLoadTimeout: hP,
                      keepIframeSrcFn: aP,
                      newlyAddedElement: !1,
                      maxDepth: YP
                    })
                  } finally {
                    UP()
                  }
                }(document, {
                  mirror: rA,
                  blockClass: IP,
                  blockSelector: gP,
                  maskTextClass: yP,
                  maskTextSelector: zP,
                  inlineStylesheet: pP,
                  maskAllInputs: uP,
                  inlineStylesheetBudgetRules: xP,
                  maskTextFn: DP,
                  maskInputFn: nP,
                  maskAllElementAttributes: TP,
                  maskAttributeFn: hP,
                  slimDOM: JJ,
                  dataURLOptions: bP,
                  recordCanvas: cP,
                  canvasMaskingConfigured: zJ,
                  inlineImages: dP,
                  onSerialize(PP) {
                    DR(PP, rA) && vJ.addIframe(PP), TR(PP, rA) && jJ.trackLinkElement(PP), hR(PP) && pJ.addShadowRoot(iP.shadowRoot(PP), document)
                  },
                  onIframeLoad(PP, JP) {
                    vJ.attachIframe(PP, JP), pJ.observeAttachShadow(PP)
                  },
                  onIframeListenerRegistered(PP, JP) {
                    vJ.registerLoadListenerDisposer(PP, JP)
                  },
                  onStylesheetLoad(PP, JP) {
                    jJ.attachLinkElement(PP, JP)
                  },
                  keepIframeSrcFn: BP
                })
              } finally {
                fP = PJ()
              }
              if (RP) return;
              if (!AP) return console.warn("Failed to snapshot the document");
              if (TA({
                  type: GP.FullSnapshot,
                  data: {
                    node: AP,
                    initialOffset: yR(window)
                  }
                }, JP), RP) return;
              if (kR.forEach((PP => PP.unlock())), aA.onFullSnapshot(), fP.length) {
                const JP = function(PP, JP, RP) {
                  let AP = !1,
                    fP = null,
                    sP = 0,
                    SP = null;
                  const GP = () => null !== SP || PP.length > sP,
                    lP = () => {
                      const RP = PP[sP];
                      PP[sP] = null, sP += 1, RP && GR((() => {
                        SP = JP.beginDeferredLinkInlining(RP, rA.getId(RP))
                      }))
                    },
                    wP = () => {
                      if (!SP) return;
                      const PP = SP;
                      let JP = !0;
                      GR((() => {
                        JP = PP.advance(200)
                      })), JP && (SP = null)
                    },
                    IP = PP => {
                      if (fP = null, AP) return;
                      let JP = 0;
                      do {
                        try {
                          SP || lP(), wP()
                        } catch (PP) {
                          null == SP || SP.discard(), SP = null, RJ(1)
                        }
                        JP += 1
                      } while (!AP && GP() && (PP ? !PP.didTimeout && PP.timeRemaining() > 5 : 10 > JP));
                      AP || (GP() ? fP = oA(IP) : RP())
                    };
                  return fP = oA(IP), {
                    cancel() {
                      AP = !0, null == SP || SP.discard(), SP = null, null == fP || fP.cancel(), fP = null
                    },
                    flush() {
                      if (AP) return;
                      AP = !0, null == fP || fP.cancel(), fP = null;
                      let JP = 0,
                        IP = 0;
                      for (; GP() && 50 > JP;) {
                        SP || lP();
                        const RP = SP;
                        if (RP)
                          if (Math.floor(RP.remainingRules() / 200) + 1 > 50 - JP) RP.discard(), SP = null, IP += 1;
                          else {
                            try {
                              wP()
                            } catch (PP) {
                              null == SP || SP.discard(), SP = null, IP += 1
                            }
                            JP += 1
                          }
                      }
                      if (GP() || IP > 0) {
                        let JP = IP + (null !== SP ? 1 : 0);
                        for (let RP = sP; PP.length > RP; RP++) null !== PP[RP] && (JP += 1);
                        RJ(JP), null == SP || SP.discard(), SP = null
                      }
                      RP()
                    }
                  }
                }(fP, jJ, (() => {
                  PP === JP && (PP = void 0)
                }));
                PP = JP
              }
              FP && vJ.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && jJ.adoptStyleSheets(document.adoptedStyleSheets, rA.getId(document))
            } finally {
              UP()
            }
          }
        };
        try {
          const JP = [];
          JP.push(sR("pagehide", (() => {
            try {
              null == PP || PP.flush()
            } catch (JP) {}
            PP = void 0
          }), window));
          for (const PP of ["visibilitychange", "freeze", "resume"]) JP.push(sR(PP, rP, document));
          SJ = PP => {
            const RP = sJ.get(PP);
            RP && (RP.forEach((PP => {
              GR(PP);
              const RP = JP.indexOf(PP); - 1 !== RP && JP.splice(RP, 1)
            })), sJ.delete(PP))
          }, GJ = () => {
            for (const [JP] of sJ) {
              const RP = rA.hSP(JP);
              if (RP) try {
                RP.contentDocument && RP.contentDocument.defaultView || null == SJ || SJ(JP)
              } catch (PP) {
                null == SJ || SJ(JP)
              } else null == SJ || SJ(JP)
            }
          };
          const sP = PP => {
            var JP;
            return FR(bR)({
              mutationCb: wJ,
              mousemoveCb: (PP, JP) => TA({
                type: GP.IncrementalSnapshot,
                data: {
                  source: JP,
                  positions: PP
                }
              }),
              mouseInteractionCb: PP => TA({
                type: GP.IncrementalSnapshot,
                data: AP({
                  source: lP.MouseInteraction
                }, PP)
              }),
              scrollCb: IJ,
              viewportResizeCb: PP => TA({
                type: GP.IncrementalSnapshot,
                data: AP({
                  source: lP.ViewportResize
                }, PP)
              }),
              inputCb: PP => TA({
                type: GP.IncrementalSnapshot,
                data: AP({
                  source: lP.Input
                }, PP)
              }),
              mediaInteractionCb: PP => TA({
                type: GP.IncrementalSnapshot,
                data: AP({
                  source: lP.MediaInteraction
                }, PP)
              }),
              styleSheetRuleCb: PP => TA({
                type: GP.IncrementalSnapshot,
                data: AP({
                  source: lP.StyleSheetRule
                }, PP)
              }),
              styleDeclarationCb: PP => TA({
                type: GP.IncrementalSnapshot,
                data: AP({
                  source: lP.StyleDeclaration
                }, PP)
              }),
              canvasMutationCb: gJ,
              fontCb: PP => TA({
                type: GP.IncrementalSnapshot,
                data: AP({
                  source: lP.Font
                }, PP)
              }),
              selectionCb(PP) {
                TA({
                  type: GP.IncrementalSnapshot,
                  data: AP({
                    source: lP.Selection
                  }, PP)
                })
              },
              customElementCb(PP) {
                TA({
                  type: GP.IncrementalSnapshot,
                  data: AP({
                    source: lP.CustomElement
                  }, PP)
                })
              },
              blockClass: IP,
              ignoreClass: jP,
              ignoreSelector: vP,
              maskTextClass: yP,
              maskTextSelector: zP,
              maskInputOptions: uP,
              inlineStylesheet: pP,
              sampling: WP,
              recordDOM: NP,
              recordCanvas: cP,
              canvasMaskingConfigured: zJ,
              inlineImages: dP,
              userTriggeredOnInput: qP,
              collectFonts: eP,
              doc: PP,
              maskInputFn: nP,
              maskTextFn: DP,
              maskAllElementAttributes: TP,
              maskAttributeFn: hP,
              keepIframeSrcFn: BP,
              blockSelector: gP,
              slimDOMOptions: JJ,
              dataURLOptions: bP,
              mirror: rA,
              iframeManager: vJ,
              stylesheetManager: jJ,
              shadowDomManager: pJ,
              processedNodeManager: yJ,
              canvasManager: aA,
              ignoreCSSAttributes: QP,
              attributeFilter: CP,
              plugins: (null == KP || null === (JP = KP.filter((PP => PP.observer))) || void 0 === JP ? void 0 : JP.map((PP => ({
                name: PP.name,
                observer: PP.observer,
                options: PP.options,
                callback: JP => TA({
                  type: GP.Plugin,
                  data: {
                    plugin: PP.name,
                    payload: JP
                  }
                })
              })))) || []
            }, aP)
          };
          vJ.addLoadListener((PP => {
            try {
              const RP = rA.getId(PP),
                AP = sP(PP.contentDocument);
              if ("function" == typeof AP && (JP.push(AP), -1 !== RP)) {
                let PP = sJ.get(RP);
                PP || (PP = new Set, sJ.set(RP, PP)), PP.add(AP)
              }
            } catch (JP) {
              console.warn(JP)
            }
          })), vJ.addPageHideListener((PP => {
            const JP = rA.getId(PP);
            null == SJ || SJ(JP), KR(PP)
          }));
          let SP = -1;
          const wP = PP => TA({
              type: GP.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: PP
              }
            }),
            xP = () => {
              var PP, JP, RP, AP;
              const fP = document,
                sP = null !== (PP = null !== (JP = null !== (RP = null !== (AP = fP.fullscreenElement) && void 0 !== AP ? AP : fP.webkitFullscreenElement) && void 0 !== RP ? RP : fP.mozFullScreenElement) && void 0 !== JP ? JP : fP.msFullscreenElement) && void 0 !== PP ? PP : null,
                GP = sP ? rA.getId(sP) : -1;
              GP !== SP && (-1 !== SP && wP({
                id: SP,
                enter: !1
              }), SP = GP, -1 !== GP && wP({
                id: GP,
                enter: !0
              }))
            },
            LP = () => {
              if (RP || fP) return;
              if (fP = !0, hA(), RP) return;
              const PP = sP(document);
              RP ? "function" == typeof PP && lR([PP]) : ("function" == typeof PP && JP.push(PP), JP.push(sR("fullscreenchange", xP)), JP.push(sR("webkitfullscreenchange", xP)), JP.push(sR("mozfullscreenchange", xP)), JP.push(sR("MSFullscreenChange", xP)), mA = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? LP() : (JP.push(sR("DOMContentLoaded", (() => {
            TA({
              type: GP.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === kP && setTimeout(LP, 0)
          }))), JP.push(sR("load", (() => {
            TA({
              type: GP.Load,
              data: {}
            }), "load" === kP && LP()
          }), window))), () => {
            RP = !0;
            try {
              null == PP || PP.flush()
            } catch (JP) {}
            PP = void 0, lR(JP), yJ.destroy(), vJ.removeLoadListener(), vJ.destroy(), sJ.clear(), pJ.reset(), rA.reset(), mA = !1, mR = void 0
          }
        } catch (JP) {
          console.warn(JP)
        }
      }
      NA.addCustomEvent = (PP, JP) => {
        if (!mA) throw new Error("please add custom event after start recording");
        TA({
          type: GP.Custom,
          data: {
            tag: PP,
            payload: JP
          }
        })
      }, NA.freezePage = () => {
        kR.forEach((PP => PP.freeze()))
      }, NA.takeFullSnapshot = PP => {
        if (!mA) throw new Error("please take full snapshot after start recording");
        hA(PP)
      }, NA.isRecording = () => mA, NA.mirror = rA, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var cA = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${cA.source}`, "i"), new RegExp(cA.source, "gi"), "0".repeat(32), "0".repeat(16);
      var FA = Object.create(null);

      function kA(PP) {
        return kA = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
          return typeof PP
        } : function(PP) {
          return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
        }, kA(PP)
      }

      function qA(PP, JP, RP) {
        return (JP = function(PP) {
          var JP = function(PP) {
            if ("object" != kA(PP) || !PP) return PP;
            var JP = PP[Symbol.toPrimitive];
            if (void 0 !== JP) {
              var RP = JP.call(PP, "string");
              if ("object" != kA(RP)) return RP;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(PP)
          }(PP);
          return "symbol" == kA(JP) ? JP : JP + ""
        }(JP)) in PP ? Object.defineProperty(PP, JP, {
          value: RP,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : PP[JP] = RP, PP
      }
      FA.Node = Object.create(null), FA.ShadowRoot = Object.create(null), FA.MutationObserver = Object.create(null), FA.Element = Object.create(null);
      var eA = class {
          constructor(PP) {
            qA(this, "fileName", void 0), qA(this, "functionName", void 0), qA(this, "lineNumber", void 0), qA(this, "columnNumber", void 0), this.fileName = PP.fileName || "", this.functionName = PP.functionName || "", this.lineNumber = PP.lineNumber, this.columnNumber = PP.columnNumber
          }
          toString() {
            const PP = this.lineNumber || "",
              JP = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${PP}:${JP})` : `${this.fileName}:${PP}:${JP}`
          }
        },
        dA = /(^|@)\S+:\d+/,
        KA = /^\s*at .*(\S+:\d+|\(native\))/m,
        BA = /^(eval@)?(\[native code])?$/,
        QA = {
          parse(PP) {
            return PP ? void 0 !== PP.stacktrace || void 0 !== PP["opera#sourceloc"] ? this.parseOpera(PP) : PP.stack && PP.stack.match(KA) ? this.parseV8OrIE(PP) : PP.stack ? this.parseFFOrSafari(PP) : [] : []
          },
          extractLocation(PP) {
            if (-1 === PP.indexOf(":")) return [PP];
            const JP = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(PP.replace(/[()]/g, ""));
            if (!JP) throw new Error(`Cannot parse given url: ${PP}`);
            return [JP[1], JP[2] || void 0, JP[3] || void 0]
          },
          parseV8OrIE(PP) {
            return PP.stack.split("\n").filter((function(PP) {
              return !!PP.match(KA)
            }), this).map((function(PP) {
              PP.indexOf("(eval ") > -1 && (PP = PP.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let JP = PP.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const RP = JP.match(/ (\((.+):(\d+):(\d+)\)$)/);
              JP = RP ? JP.replace(RP[0], "") : JP;
              const AP = JP.split(/\s+/).slice(1),
                fP = this.extractLocation(RP ? RP[1] : AP.pop());
              return new eA({
                functionName: AP.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(fP[0]) > -1 ? void 0 : fP[0],
                lineNumber: fP[1],
                columnNumber: fP[2]
              })
            }), this)
          },
          parseFFOrSafari(PP) {
            return PP.stack.split("\n").filter((function(PP) {
              return !PP.match(BA)
            }), this).map((function(PP) {
              if (PP.indexOf(" > eval") > -1 && (PP = PP.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === PP.indexOf("@") && -1 === PP.indexOf(":")) return new eA({
                functionName: PP
              });
              {
                const JP = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  RP = PP.match(JP),
                  AP = RP && RP[1] ? RP[1] : void 0,
                  fP = this.extractLocation(PP.replace(JP, ""));
                return new eA({
                  functionName: AP,
                  fileName: fP[0],
                  lineNumber: fP[1],
                  columnNumber: fP[2]
                })
              }
            }), this)
          },
          parseOpera(PP) {
            return !PP.stacktrace || PP.message.indexOf("\n") > -1 && PP.message.split("\n").length > PP.stacktrace.split("\n").length ? this.parseOpera9(PP) : PP.stack ? this.parseOpera11(PP) : this.parseOpera10(PP)
          },
          parseOpera9(PP) {
            const JP = /Line (\d+).*script (?:in )?(\S+)/i,
              RP = PP.message.split("\n"),
              AP = [];
            for (let fP = 2, sP = RP.length; sP > fP; fP += 2) {
              const PP = JP.exec(RP[fP]);
              PP && AP.push(new eA({
                fileName: PP[2],
                lineNumber: parseFloat(PP[1])
              }))
            }
            return AP
          },
          parseOpera10(PP) {
            const JP = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              RP = PP.stacktrace.split("\n"),
              AP = [];
            for (let fP = 0, sP = RP.length; sP > fP; fP += 2) {
              const PP = JP.exec(RP[fP]);
              PP && AP.push(new eA({
                functionName: PP[3] || void 0,
                fileName: PP[2],
                lineNumber: parseFloat(PP[1])
              }))
            }
            return AP
          },
          parseOpera11(PP) {
            return PP.stack.split("\n").filter((function(PP) {
              return !!PP.match(dA) && !PP.match(/^Error created at/)
            }), this).map((function(PP) {
              const JP = PP.split("@"),
                RP = this.extractLocation(JP.pop());
              return new eA({
                functionName: (JP.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: RP[0],
                lineNumber: RP[1],
                columnNumber: RP[2]
              })
            }), this)
          }
        };

      function CA(PP) {
        if (!PP || !PP.outerHTML) return "";
        let JP = "";
        for (; PP.parentElement;) {
          let RP = PP.localName;
          if (!RP) break;
          RP = RP.toLowerCase();
          const AP = PP.parentElement,
            fP = [];
          if (AP.children && AP.children.length > 0)
            for (let PP = 0; AP.children.length > PP; PP++) {
              const JP = AP.children[PP];
              JP.localName && JP.localName.toLowerCase && JP.localName.toLowerCase() === RP && fP.push(JP)
            }
          fP.length > 1 && (RP += `:eq(${fP.indexOf(PP)})`), JP = RP + (JP ? ">" + JP : ""), PP = AP
        }
        return JP
      }

      function MA(PP) {
        return Array.isArray(PP)
      }

      function UA(PP) {
        return "object" == typeof PP && null !== PP && !MA(PP)
      }

      function tA(PP, JP) {
        if (0 === JP) return !0;
        const RP = Object.keys(PP);
        for (const AP of RP)
          if (UA(PP[AP]) && tA(PP[AP], JP - 1)) return !0;
        return !1
      }

      function bA(PP, JP) {
        const RP = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(RP, JP);
        const AP = [],
          fP = [];
        return JSON.stringify(PP, (function(PP, JP) {
          if (AP.length > 0) {
            const RP = AP.indexOf(this);
            ~RP ? AP.splice(RP + 1) : AP.push(this), ~RP ? fP.splice(RP, 1 / 0, PP) : fP.push(PP), ~AP.indexOf(JP) && (JP = AP[0] === JP ? "[Circular ~]" : "[Circular ~." + fP.slice(0, AP.indexOf(JP)).join(".") + "]")
          } else AP.push(JP);
          if (null === JP) return JP;
          if (void 0 === JP) return "undefined";
          if (UA(sP = JP) && Object.keys(sP).length > RP.numOfKeysLimit || "function" == typeof sP || UA(sP) && tA(sP, RP.depthOfLimit)) return function(PP) {
            let JP = PP.toString();
            return RP.stringLengthLimit && JP.length > RP.stringLengthLimit && (JP = `${JP.slice(0,RP.stringLengthLimit)}...`), JP
          }(JP);
          var sP;
          if ("bigint" == typeof JP) return JP.toString() + "n";
          if (JP instanceof Event) {
            const PP = {};
            for (const RP in JP) {
              const AP = JP[RP];
              PP[RP] = MA(AP) ? CA(AP.length ? AP[0] : null) : AP
            }
            return PP
          }
          return JP instanceof Node ? JP instanceof HTMLElement ? JP ? JP.outerHTML : "" : JP.nodeName : JP instanceof Error ? JP.stack ? JP.stack + "\nEnd of stack for Error object" : JP.name + ": " + JP.message : JP
        }))
      }
      var VA = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function EA(PP, JP, RP) {
        const AP = RP ? Object.assign({}, VA, RP) : VA,
          fP = AP.logger;
        if (!fP) return () => {};
        let sP;
        sP = "string" == typeof fP ? JP[fP] : fP;
        let SP = 0,
          GP = !1,
          lP = !0;
        const wP = [];
        if (AP.level.includes("error")) {
          const RP = JP => {
            const RP = JP.message;
            PP({
              level: "error",
              trace: QA.parse(JP.error).map((PP => PP.toString())),
              payload: [bA(RP, AP.stringifyOptions)]
            })
          };
          JP.addEventListener("error", RP), wP.push((() => {
            JP.removeEventListener("error", RP)
          }));
          const fP = JP => {
            let RP, fP;
            JP.reason instanceof Error ? (RP = JP.reason, fP = [bA(`Uncaught (in promise) ${RP.name}: ${RP.message}`, AP.stringifyOptions)]) : (RP = new Error, fP = [bA("Uncaught (in promise)", AP.stringifyOptions), bA(JP.reason, AP.stringifyOptions)]), PP({
              level: "error",
              trace: QA.parse(RP).map((PP => PP.toString())),
              payload: fP
            })
          };
          JP.addEventListener("unhandledrejection", fP), wP.push((() => {
            JP.removeEventListener("unhandledrejection", fP)
          }))
        }
        for (const gP of AP.level) wP.push(IP(sP, gP));
        return () => {
          lP = !1, wP.forEach((PP => PP()))
        };

        function IP(JP, RP) {
          return JP[RP] ? function(fP, sP) {
            try {
              if (!(sP in fP)) return () => {};
              const wP = fP[sP],
                IP = {
                  next: wP
                },
                gP = (fP => function() {
                  for (var sP = arguments.length, wP = new Array(sP), IP = 0; IP < sP; IP++) wP[IP] = arguments[IP];
                  if (fP.apply(JP, wP), lP && !("assert" === RP && wP[0] || GP)) {
                    GP = !0;
                    try {
                      const JP = QA.parse(new Error).map((PP => PP.toString())).splice(1),
                        fP = ("assert" === RP ? wP.slice(1) : wP).map((PP => bA(PP, AP.stringifyOptions)));
                      SP++, AP.lengthThreshold > SP ? PP({
                        level: RP,
                        trace: JP,
                        payload: fP
                      }) : SP === AP.lengthThreshold && PP({
                        level: "warn",
                        trace: [],
                        payload: [bA("The number of log records reached the threshold.")]
                      })
                    } catch (PP) {
                      fP.apply(JP, ["rrweb logger error:", PP, ...wP])
                    } finally {
                      GP = !1
                    }
                  }
                })((function() {
                  for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
                  return IP.next.apply(this, JP)
                }));
              return "function" == typeof gP && (gP.prototype = gP.prototype || {}, Object.defineProperties(gP, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: wP
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: IP
                }
              })), fP[sP] = gP, () => {
                if (fP[sP] === gP) return void(fP[sP] = IP.next);
                const PP = PP => {
                  var JP;
                  return "function" == typeof PP ? null !== (JP = PP.__rrweb_layer__) && void 0 !== JP ? JP : PP.__posthog_layer__ : void 0
                };
                let JP = fP[sP],
                  RP = PP(JP);
                for (; RP;) {
                  if (RP.next === gP) return void(RP.next = IP.next);
                  JP = RP.next, RP = PP(JP)
                }
              }
            } catch (PP) {
              return () => {}
            }
          }(JP, RP) : () => {}
        }
      }
      const uA = "u" > typeof window ? window : void 0,
        Pf = "u" > typeof globalThis ? globalThis : uA,
        Jf = null == Pf ? void 0 : Pf.document,
        Rf = null == Pf ? void 0 : Pf.location;
      null != Pf && Pf.XMLHttpRequest && new Pf.XMLHttpRequest;
      const Af = "undefined" != typeof globalThis ? globalThis : uA;
      Af && "undefined" == typeof self && (Af.self = Af), Af && "undefined" == typeof File && (Af.File = function() {});
      const ff = null != uA ? uA : {},
        sf = Object.prototype,
        Sf = sf.hasOwnProperty,
        Gf = sf.toString,
        lf = Array.isArray || function(PP) {
          return "[object Array]" === Gf.call(PP)
        },
        wf = PP => "function" == typeof PP,
        If = PP => PP === Object(PP) && !lf(PP),
        gf = PP => void 0 === PP,
        jf = PP => "[object String]" == Gf.call(PP),
        vf = PP => null === PP,
        yf = PP => gf(PP) || vf(PP),
        zf = PP => "[object Number]" == Gf.call(PP) && PP == PP,
        pf = PP => "[object Boolean]" === Gf.call(PP),
        xf = PP => PP instanceof FormData;

      function Lf(PP, JP, RP, AP, fP) {
        return JP > RP && (AP.warn("min cannot be greater than max."), JP = RP), zf(PP) ? PP > RP ? (AP.warn(" cannot be  greater than max: " + RP + ". Using max value instead."), RP) : JP > PP ? (AP.warn(" cannot be less than min: " + JP + ". Using min value instead."), JP) : PP : (AP.warn(" must be a number. using max or fallback. max: " + RP + ", fallback: " + fP), Lf(null != fP ? fP : RP, JP, RP, AP))
      }
      var Hf = class {
        constructor(PP) {
          this.C = {}, this.I = PP.I, this.R = Lf(PP.bucketSize, 0, 100, PP.A), this.$ = Lf(PP.refillRate, 0, this.R, PP.A), this.O = Lf(PP.refillInterval, 0, 864e5, PP.A)
        }
        F(PP, JP) {
          const RP = Math.floor((JP - PP.lastAccess) / this.O);
          RP > 0 && (PP.tokens = Math.min(PP.tokens + RP * this.$, this.R), PP.lastAccess = PP.lastAccess + RP * this.O)
        }
        consumeRateLimit(PP) {
          var JP;
          const RP = Date.now(),
            AP = String(PP);
          let fP = this.C[AP];
          return fP ? this.F(fP, RP) : (fP = {
            tokens: this.R,
            lastAccess: RP
          }, this.C[AP] = fP), 0 === fP.tokens || (fP.tokens--, 0 === fP.tokens && (null === (JP = this.I) || void 0 === JP || JP.call(this, PP)), 0 === fP.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function Zf(PP) {
        return PP ? PP.split("#")[0] : PP
      }
      const nf = "NativeGzipValidationError";
      let Df;
      const Tf = PP => {
          throw function(PP, JP) {
            const RP = new Error(JP);
            try {
              Object.defineProperty(RP, "name", {
                value: PP,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (PP) {}
            return RP
          }(nf, `Native gzip produced invalid output: ${PP}`)
        },
        hf = (af = sP((function*(PP, JP) {
          18 > PP.size && Tf("too-short");
          const RP = new Uint8Array(yield PP.slice(0, 10).arrayBuffer());
          var AP;
          (2 > (AP = RP).length || 31 !== AP[0] || 139 !== AP[1] || 8 !== RP[2]) && Tf("invalid-header");
          const fP = new DataView(yield PP.slice(PP.size - 8).arrayBuffer());
          fP.getUint32(0, !0) !== (PP => {
            const JP = (() => {
              if (Df) return Df;
              Df = [];
              for (let PP = 0; 256 > PP; PP++) {
                let JP = PP;
                for (let PP = 0; 8 > PP; PP++) JP = 1 & JP ? 3988292384 ^ JP >>> 1 : JP >>> 1;
                Df[PP] = JP >>> 0
              }
              return Df
            })();
            let RP = 4294967295;
            for (let AP = 0; PP.length > AP; AP++) RP = JP[255 & (RP ^ PP[AP])] ^ RP >>> 8;
            return (4294967295 ^ RP) >>> 0
          })(JP) && Tf("invalid-crc");
          const sP = JP.length >>> 0;
          fP.getUint32(4, !0) !== sP && Tf("invalid-size")
        })), function(PP, JP) {
          return af.apply(this, arguments)
        });
      var af;

      function Yf() {
        return Yf = sP((function*(PP) {
          let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            RP = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const JP = (new TextEncoder).encode(PP),
              RP = new globalThis.CompressionStream("gzip"),
              fP = RP.writable.getWriter(),
              SP = fP.write(JP).then((() => fP.close())).catch((AP = sP((function*(PP) {
                try {
                  yield fP.abort(PP)
                } catch (PP) {}
                throw PP
              })), function(PP) {
                return AP.apply(this, arguments)
              })),
              GP = new Response(RP.readable).blob(),
              [lP] = yield Promise.all([GP, SP]);
            return yield hf(lP, JP), lP
          } catch (PP) {
            if (null == RP ? void 0 : RP.rethrow) throw PP;
            return JP && console.error("Failed to gzip compress data", PP), null
          }
          var AP
        })), Yf.apply(this, arguments)
      }
      const Wf = "0.9.4",
        mf = {
          DEBUG: !1,
          LIB_VERSION: Wf,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: Wf
        },
        Of = function(PP) {
          let {
            debugEnabled: JP
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const RP = {
            N(RP) {
              let AP;
              try {
                AP = typeof window > "u" ? void 0 : window
              } catch (PP) {
                return
              }
              for (var fP = arguments.length, sP = new Array(fP > 1 ? fP - 1 : 0), SP = 1; SP < fP; SP++) sP[SP - 1] = arguments[SP];
              AP && (mf.DEBUG || AP.POSTHOG_DEBUG || JP) && !gf(AP.console) && AP.console && ("__rrweb_original__" in AP.console[RP] ? AP.console[RP].__rrweb_original__ : AP.console[RP])(PP, ...sP)
            },
            debug() {
              for (var PP = arguments.length, JP = new Array(PP), AP = 0; AP < PP; AP++) JP[AP] = arguments[AP];
              RP.N("debug", ...JP)
            },
            info() {
              for (var PP = arguments.length, JP = new Array(PP), AP = 0; AP < PP; AP++) JP[AP] = arguments[AP];
              RP.N("log", ...JP)
            },
            warn() {
              for (var PP = arguments.length, JP = new Array(PP), AP = 0; AP < PP; AP++) JP[AP] = arguments[AP];
              RP.N("warn", ...JP)
            },
            error() {
              for (var PP = arguments.length, JP = new Array(PP), AP = 0; AP < PP; AP++) JP[AP] = arguments[AP];
              RP.N("error", ...JP)
            },
            critical() {
              for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
              console.error(PP, ...RP)
            },
            uninitializedWarning(PP) {
              RP.error(`You must initialize PostHog before calling ${PP}`)
            },
            createLogger: (JP, RP) => Of(`${PP} ${JP}`, RP)
          };
          return RP
        },
        rf = Of("[PostHog.js]"),
        Xf = rf.createLogger;

      function of(PP, JP) {
        if (!yf(PP))
          if (lf(PP)) PP.forEach(JP);
          else if (xf(PP)) PP.forEach(((PP, RP) => JP(PP, RP)));
        else
          for (const RP in PP) Sf.call(PP, RP) && JP(PP[RP], RP)
      }

      function Nf(PP, JP, RP, AP) {
        const {
          capture: fP = !1,
          passive: sP = !0
        } = null != AP ? AP : {};
        null == PP || PP.addEventListener(JP, RP, {
          capture: fP,
          passive: sP
        })
      }
      const Ff = ["localhost", "127.0.0.1"],
        kf = PP => {
          const JP = null == Jf ? void 0 : Jf.createElement("a");
          return gf(JP) ? null : (JP.href = PP, JP)
        },
        qf = () => {},
        ef = PP => {
          var JP;
          if (wf(PP)) return null !== (JP = PP.__posthog_layer__) && void 0 !== JP ? JP : PP.__rrweb_layer__
        };

      function df(PP, JP, RP) {
        try {
          if (!(JP in PP)) return qf;
          const AP = {
              next: PP[JP]
            },
            fP = RP((function() {
              for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
              return AP.next.apply(this, JP)
            }));
          return wf(fP) && (fP.prototype = fP.prototype || {}, Object.defineProperties(fP, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: AP
            }
          })), PP[JP] = fP, () => {
            if (PP[JP] === fP) return void(PP[JP] = AP.next);
            let RP = PP[JP],
              sP = ef(RP);
            for (; sP;) {
              if (sP.next === fP) return void(sP.next = AP.next);
              RP = sP.next, sP = ef(RP)
            }
          }
        } catch (PP) {
          return qf
        }
      }

      function Kf(PP, JP) {
        var RP;
        const AP = function(PP) {
            try {
              return "string" == typeof PP ? new URL(PP).hostname : "url" in PP ? new URL(PP.url).hostname : PP.hostname
            } catch (PP) {
              return null
            }
          }(PP),
          fP = {
            hostname: AP,
            isHostDenied: !1
          };
        if (!(null === (RP = JP.payloadHostDenyList) || void 0 === RP ? void 0 : RP.length) || !(null == AP ? void 0 : AP.trim().length)) return fP;
        for (const sP of JP.payloadHostDenyList)
          if (AP.endsWith(sP)) return {
            hostname: AP,
            isHostDenied: !0
          };
        return fP
      }

      function Bf(PP) {
        var JP;
        const RP = null == uA || null === (JP = uA.location) || void 0 === JP ? void 0 : JP.href;
        return gf(RP) ? void 0 : function(PP, JP) {
          var RP;
          const AP = null == PP || null === (RP = PP.config) || void 0 === RP ? void 0 : RP.get_current_url;
          if (!wf(AP)) return JP;
          try {
            const PP = AP(JP);
            return jf(PP) && PP ? PP : JP
          } catch (PP) {
            return rf.error("Error in get_current_url, falling back to window.location.href", PP), JP
          }
        }(PP, RP)
      }
      const Qf = "$stored_person_properties",
        Cf = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        Mf = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        Uf = [16, 15, 14, 13],
        tf = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        bf = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        Vf = /[0-9A-Za-z_]/;

      function Ef(PP) {
        let JP = 0,
          RP = !1;
        for (let AP = PP.length - 1; AP >= 0; AP--) {
          let fP = PP.charCodeAt(AP) - 48;
          RP && (fP *= 2, fP > 9 && (fP -= 9)), JP += fP, RP = !RP
        }
        return JP % 10 == 0
      }
      const uf = 1e6;

      function Ps(PP) {
        var JP;
        return Math.min(uf, null !== (JP = PP.payloadSizeLimitBytes) && void 0 !== JP ? JP : uf)
      }
      const Rs = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: PP => PP,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: uf,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        As = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        fs = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        ss = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        Ss = PP => {
          yf(PP) || of(Object.keys(PP), (JP => {
            (PP => {
              const JP = PP.toLowerCase();
              return As.includes(JP) || ss.some((PP => JP.includes(PP)))
            })(JP) && (PP[JP] = "redacted")
          }))
        },
        Gs = ["/s/", "/e/", "/i/"];

      function ls(PP, JP, RP, AP) {
        if (yf(PP)) return PP;
        let fP = (null == JP ? void 0 : JP["content-length"]) || function(PP) {
          return new Blob([PP]).size
        }(PP);
        return jf(fP) && (fP = parseInt(fP)), fP > RP ? `[SessionRecording] ${AP} body too large to record (${fP} bytes)` : PP
      }

      function ws(PP, JP) {
        if (yf(PP)) return PP;
        let RP = PP;
        return function(PP) {
          let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (yf(PP)) return !1;
          if (jf(PP)) {
            if (PP = PP.trim(), JP ? Cf.test((PP || "").replace(/[- ]/g, "")) : function(PP) {
                let JP;
                for (Mf.lastIndex = 0; JP = Mf.exec(PP);) {
                  const PP = JP[2];
                  if (!PP) continue;
                  const RP = PP.replace(/[- ]/g, "");
                  for (let JP = 0; RP.length > JP; JP++)
                    for (const PP of Uf) {
                      const AP = JP + PP;
                      if (RP.length >= AP) {
                        const PP = RP.slice(JP, AP);
                        if (Cf.test(PP) && Ef(PP)) return !0
                      }
                    }
                }
                return !1
              }(PP)) return !1;
            if (JP ? tf.test(PP) : function(PP) {
                let JP;
                for (bf.lastIndex = 0; JP = bf.exec(PP);) {
                  const PP = JP[1],
                    RP = JP[3];
                  if (!(PP && RP && Vf.test(PP) && Vf.test(RP))) return !0
                }
                return !1
              }(PP)) return !1
          }
          return !0
        }(RP, !1) || (RP = "[SessionRecording] " + JP + " body redacted"), of(fs, (PP => {
          (null == RP ? void 0 : RP.length) && -1 !== (null == RP ? void 0 : RP.indexOf(PP)) && (RP = "[SessionRecording] " + JP + " body redacted as might contain: " + PP)
        })), RP
      }
      const Is = new WeakSet,
        gs = Xf("[Recorder]"),
        vs = PP => "navigation" === PP.entryType,
        ys = PP => "resource" === PP.entryType,
        zs = () => {};

      function ps(PP, JP) {
        var RP;
        return vs(JP) && "complete" === (null === (RP = PP.document) || void 0 === RP ? void 0 : RP.readyState) && JP.loadEventEnd > 0
      }

      function xs(PP, JP) {
        return JP.recordInitialRequests ? PP.performance.getEntries().filter((RP => ps(PP, RP) || ys(RP) && JP.initiatorTypes.includes(RP.initiatorType))) : JP.performanceEntryTypeToObserve.includes("navigation") ? function(PP) {
          var JP;
          return "complete" !== (null === (JP = PP.document) || void 0 === JP ? void 0 : JP.readyState) ? [] : PP.performance.getEntriesByType("navigation").filter((JP => ps(PP, JP)))
        }(PP) : []
      }

      function Ls(PP, JP) {
        return !!JP && (pf(JP) || JP[PP])
      }

      function Hs(PP) {
        if ("undefined" == typeof Request) return !1;
        if (PP instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(PP)
        } catch (PP) {
          return !1
        }
      }
      const Zs = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function ns(PP) {
        let {
          type: JP,
          recordBody: RP,
          headers: AP,
          url: fP
        } = PP;

        function sP(PP) {
          const JP = Object.keys(AP).find((PP => "content-type" === PP.toLowerCase())),
            RP = JP && AP[JP];
          return PP.some((PP => null == RP ? void 0 : RP.toLowerCase().includes(PP)))
        }
        if (!RP) return !1;
        if (function PP(JP) {
            try {
              return "string" == typeof JP ? JP.startsWith("blob:") : JP instanceof URL ? "blob:" === JP.protocol : !!Hs(JP) && PP(JP.url)
            } catch (PP) {
              return !1
            }
          }(fP)) return !1;
        if (sP(Zs)) return !1;
        if (pf(RP)) return !0;
        if (lf(RP)) return sP(RP);
        const SP = RP[JP];
        return pf(SP) ? SP : sP(SP)
      }

      function Ds(PP, JP, RP, AP, fP) {
        return Ts.apply(this, arguments)
      }

      function Ts() {
        return Ts = sP((function*(PP, JP, RP, AP, fP) {
          let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (sP > 10) return gs.warn("Failed to get performance entry for request", {
            url: RP,
            initiatorType: JP
          }), null;
          const SP = function(PP, JP) {
            for (let RP = PP.length - 1; RP >= 0; RP -= 1)
              if (JP(PP[RP])) return PP[RP]
          }(PP.performance.getEntriesByName(RP), (PP => ys(PP) && PP.initiatorType === JP && (gf(AP) || PP.startTime >= AP) && (gf(fP) || fP >= PP.startTime)));
          return SP || (yield new Promise((PP => setTimeout(PP, 50 * sP))), Ds(PP, JP, RP, AP, fP, sP + 1))
        })), Ts.apply(this, arguments)
      }

      function hs(PP) {
        let {
          body: JP,
          options: RP,
          url: AP
        } = PP;
        if (yf(JP)) return null;
        const {
          hostname: fP,
          isHostDenied: sP
        } = Kf(AP, RP);
        if (sP) return fP + " is in deny list";
        if (jf(JP)) return JP;
        if ((PP => "u" > typeof Document && PP instanceof Document)(JP)) return JP.textContent;
        if (xf(JP)) return function(PP) {
          let JP, RP, AP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const fP = [];
          return of(PP, (function(PP, AP) {
            gf(PP) || gf(AP) || "undefined" === AP || (JP = encodeURIComponent((PP => PP instanceof File)(PP) ? PP.name : PP.toString()), RP = encodeURIComponent(AP), fP[fP.length] = RP + "=" + JP)
          })), fP.join(AP)
        }(JP);
        if (If(JP)) try {
          return JSON.stringify(JP)
        } catch (JP) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(JP)
      }

      function as(PP, JP) {
        let {
          entry: RP,
          method: fP,
          status: sP,
          networkRequest: SP,
          isInitial: GP,
          start: lP,
          end: wP,
          url: IP,
          initiatorType: gP
        } = JP;
        lP = RP ? RP.startTime : lP, wP = RP ? RP.responseEnd : wP;
        const jP = Math.floor(Date.now() - PP.performance.now()),
          vP = Math.floor(jP + (lP || 0)),
          yP = [AP(AP({}, RP ? JSON.parse(JSON.stringify(RP.toJSON())) : {
            name: IP
          }), {}, {
            startTime: gf(lP) ? void 0 : Math.round(lP),
            endTime: gf(wP) ? void 0 : Math.round(wP),
            timeOrigin: jP,
            timestamp: vP,
            method: fP,
            initiatorType: gP || (RP ? RP.initiatorType : void 0),
            status: sP,
            requestHeaders: SP.requestHeaders,
            requestBody: SP.requestBody,
            responseHeaders: SP.responseHeaders,
            responseBody: SP.responseBody,
            isInitial: GP
          })];
        if ((PP => !vf(PP) && ("navigation" === PP.entryType || "resource" === PP.entryType))(RP))
          for (const AP of RP.serverTiming || []) yP.push({
            timeOrigin: jP,
            timestamp: vP,
            startTime: Math.round(RP.startTime),
            name: AP.name,
            duration: AP.duration,
            entryType: "serverTiming"
          });
        return yP
      }
      const Ys = ["video/", "audio/"];

      function is(PP) {
        return If(PP) && wf(PP.getReader) && wf(PP.tee)
      }
      const Ws = "[SessionReplay] Timeout while trying to read body",
        ms = "[SessionReplay] Failed to read body";

      function Os(PP) {
        return `${ms}: ${PP}`
      }

      function rs(PP) {
        return `[SessionReplay] Body too large to record (> ${PP} bytes)`
      }

      function Xs(PP, JP) {
        if (!JP.streamNetworkBody) return function(PP) {
          return new Promise((JP => {
            const RP = setTimeout((() => JP(Ws)), 500);
            try {
              PP.clone().text().then((PP => JP(PP)), (PP => JP(Os(PP)))).finally((() => clearTimeout(RP)))
            } catch (PP) {
              clearTimeout(RP), JP(ms)
            }
          }))
        }(PP);
        const RP = Ps(JP);
        return function(PP, JP) {
          try {
            var RP, AP;
            const fP = null === (RP = PP.headers) || void 0 === RP || null === (AP = RP.get) || void 0 === AP ? void 0 : AP.call(RP, "content-length");
            if (!fP) return !1;
            const sP = parseInt(fP, 10);
            return Number.isFinite(sP) && sP > JP
          } catch (PP) {
            return !1
          }
        }(PP, RP) ? Promise.resolve(rs(RP)) : function(PP, JP) {
          return new Promise((RP => {
            let AP, fP = !1;

            function sP() {
              try {
                null == AP || AP.cancel().catch((() => {}))
              } catch (PP) {}
            }

            function SP(PP) {
              fP || (fP = !0, clearTimeout(GP), sP(), RP(PP))
            }
            const GP = setTimeout((() => SP(Ws)), 500);
            let lP;
            try {
              lP = PP.clone()
            } catch (PP) {
              return void SP(ms)
            }
            const wP = lP.body;
            if (!is(wP) || "undefined" == typeof TextDecoder) {
              try {
                lP.text().then((PP => SP(PP)), (PP => SP(Os(PP))))
              } catch (PP) {
                SP(ms)
              }
              return
            }
            try {
              AP = wP.getReader()
            } catch (PP) {
              return void SP(ms)
            }
            const IP = [];
            let gP = 0;
            ! function PP() {
              AP.read().then((RP => {
                let {
                  done: AP,
                  value: GP
                } = RP;
                if (fP) sP();
                else if (AP) SP((new TextDecoder).decode(function(PP, JP) {
                  const RP = new Uint8Array(JP);
                  let AP = 0;
                  for (const fP of PP) RP.set(fP, AP), AP += fP.byteLength;
                  return RP
                }(IP, gP)));
                else {
                  if (GP) {
                    if (gP + GP.byteLength > JP) return void SP(rs(JP));
                    gP += GP.byteLength, IP.push(GP)
                  }
                  PP()
                }
              }), (PP => SP(Os(PP))))
            }()
          }))
        }(PP, RP)
      }

      function os(PP) {
        return Ns.apply(this, arguments)
      }

      function Ns() {
        return (Ns = sP((function*(PP) {
          let {
            r: JP,
            options: RP,
            url: AP
          } = PP;
          const {
            hostname: fP,
            isHostDenied: sP
          } = Kf(AP, RP);
          return sP ? Promise.resolve(fP + " is in deny list") : Xs(JP, RP)
        }))).apply(this, arguments)
      }

      function cs(PP) {
        return Fs.apply(this, arguments)
      }

      function Fs() {
        return (Fs = sP((function*(PP) {
          let {
            r: JP,
            options: RP,
            url: AP
          } = PP;
          const fP = function(PP) {
            let {
              r: JP,
              options: RP,
              url: AP
            } = PP;
            var fP;
            if ("chunked" === JP.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const sP = null === (fP = JP.headers.get("Content-Type")) || void 0 === fP ? void 0 : fP.toLowerCase(),
              SP = Ys.some((PP => null == sP ? void 0 : sP.startsWith(PP)));
            if (sP && SP) return `Content-Type ${sP} is not supported`;
            const {
              hostname: GP,
              isHostDenied: lP
            } = Kf(AP, RP);
            return lP ? GP + " is in deny list" : null
          }({
            r: JP,
            options: RP,
            url: AP
          });
          return vf(fP) ? Xs(JP, RP) : Promise.resolve(fP)
        }))).apply(this, arguments)
      }
      let ks = null;

      function qs(PP, JP, RP) {
        if (!("performance" in JP)) return () => {};
        if (ks) return gs.warn("Network observer already initialised, doing nothing"), () => {};
        const fP = RP ? Object.assign({}, Rs, RP) : Rs;
        let SP = !0,
          GP = !1;
        const lP = JP => {
            if (!SP) return;
            const RP = [];
            let sP = !1;
            JP.requests.forEach((PP => {
              const JP = "serverTiming" === PP.entryType;
              if (JP && sP) return;
              let AP;
              try {
                AP = fP.maskRequestFn(PP)
              } catch (PP) {
                return GP || (GP = !0, gs.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(JP || (sP = !0))
              }
              JP || (sP = !AP || (PP => !!PP && Is.has(PP))(AP)), AP && RP.push(AP)
            })), RP.length > 0 && PP(AP(AP({}, JP), {}, {
              requests: RP
            }))
          },
          wP = function(PP, JP, RP) {
            try {
              PP({
                requests: xs(JP, RP).flatMap((PP => as(JP, {
                  entry: PP,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (PP) {
              gs.error("Failed to capture initial performance entries for network capture", PP)
            }
            const AP = JP.PerformanceObserver,
              fP = null == AP ? void 0 : AP.supportedEntryTypes;
            if (!AP || !lf(fP)) return;
            const sP = fP.filter((PP => RP.performanceEntryTypeToObserve.includes(PP)));
            if (!sP.length) return;
            const SP = new AP((AP => {
              PP({
                requests: AP.getEntries().filter((PP => vs(PP) || ys(PP) && RP.initiatorTypes.includes(PP.initiatorType) && (PP => !RP.recordBody && !RP.recordHeaders || "xmlhttprequest" !== PP.initiatorType && "fetch" !== PP.initiatorType)(PP))).flatMap((PP => as(JP, {
                  entry: PP,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return SP.observe({
              entryTypes: sP
            }), () => {
              SP.disconnect()
            }
          }(lP, JP, fP),
          IP = fP.recordHeaders || fP.recordBody;
        if (!wP && !IP) return SP = !1, zs;
        let gP = () => {},
          jP = () => {};
        return IP && (gP = function(PP, JP, RP) {
          if (!RP.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const AP = Ls("request", RP.recordHeaders),
            fP = Ls("response", RP.recordHeaders),
            sP = df(JP.XMLHttpRequest.prototype, "open", (sP => function(SP, GP) {
              let lP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                wP = arguments.length > 3 ? arguments[3] : void 0,
                IP = arguments.length > 4 ? arguments[4] : void 0;
              const gP = this;
              try {
                const sP = new Request(GP),
                  lP = {};
                let wP, IP;
                const jP = {},
                  vP = gP.setRequestHeader.bind(gP);
                gP.setRequestHeader = (PP, JP) => (jP[PP] = JP, vP(PP, JP)), AP && (lP.requestHeaders = jP);
                const yP = gP.send.bind(gP);
                gP.send = PP => (ns({
                  type: "request",
                  headers: jP,
                  url: GP,
                  recordBody: RP.recordBody
                }) && (lP.requestBody = hs({
                  body: PP,
                  options: RP,
                  url: GP
                })), wP = JP.performance.now(), yP(PP));
                const zP = () => {
                    gP.removeEventListener("readystatechange", pP), gP.removeEventListener("error", zP), gP.removeEventListener("abort", zP), gP.removeEventListener("timeout", zP)
                  },
                  pP = () => {
                    if (gP.readyState !== gP.DONE) return;
                    zP(), IP = JP.performance.now();
                    const AP = {};
                    gP.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((PP => {
                      const JP = PP.split(": "),
                        RP = JP.shift(),
                        fP = JP.join(": ");
                      RP && (AP[RP] = fP)
                    })), fP && (lP.responseHeaders = AP), ns({
                      type: "response",
                      headers: AP,
                      url: GP,
                      recordBody: RP.recordBody
                    }) && (lP.responseBody = hs({
                      body: gP.response,
                      options: RP,
                      url: GP
                    })), Ds(JP, "xmlhttprequest", sP.url, wP, IP).then((RP => {
                      PP({
                        requests: as(JP, {
                          entry: RP,
                          method: SP,
                          status: null == gP ? void 0 : gP.status,
                          networkRequest: lP,
                          start: wP,
                          end: IP,
                          url: GP.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                gP.addEventListener("readystatechange", pP), gP.addEventListener("error", zP), gP.addEventListener("abort", zP), gP.addEventListener("timeout", zP)
              } catch (PP) {
                gs.error("Failed to instrument XHR for network capture", PP)
              }
              sP.call(gP, SP, GP.toString(), lP, wP, IP)
            }));
          return () => {
            sP()
          }
        }(lP, JP, fP), jP = !0 === fP.captureFetchSynchronously ? function(PP, JP, RP) {
          if (!RP.initiatorTypes.includes("fetch")) return () => {};
          const AP = Ls("request", RP.recordHeaders),
            fP = Ls("response", RP.recordHeaders),
            SP = df(JP, "fetch", (SP => function(GP, lP) {
              let wP;
              try {
                wP = new Request(GP, lP)
              } catch (PP) {
                gs.error("Failed to instrument fetch for network capture", PP);
                try {
                  return Promise.resolve(SP(GP, lP))
                } catch (PP) {
                  return new Promise(((RP, AP) => AP(PP)))
                }
              }
              const IP = {};
              let gP, jP;
              const vP = sP((function*() {
                  try {
                    const PP = {};
                    wP.headers.forEach(((JP, RP) => {
                      PP[RP] = JP
                    })), AP && (IP.requestHeaders = PP), !is(null == lP ? void 0 : lP.body) && ns({
                      type: "request",
                      headers: PP,
                      url: GP,
                      recordBody: RP.recordBody
                    }) && (IP.requestBody = yield os({
                      r: wP,
                      options: RP,
                      url: GP
                    }))
                  } catch (PP) {
                    gs.error("Failed to record fetch request for network capture", PP)
                  }
                }))(),
                yP = (zP = sP((function*(PP) {
                  try {
                    const JP = {};
                    PP.headers.forEach(((PP, RP) => {
                      JP[RP] = PP
                    })), fP && (IP.responseHeaders = JP), ns({
                      type: "response",
                      headers: JP,
                      url: GP,
                      recordBody: RP.recordBody
                    }) && (IP.responseBody = yield cs({
                      r: PP,
                      options: RP,
                      url: GP
                    }))
                  } catch (PP) {
                    gs.error("Failed to record fetch response for network capture", PP)
                  }
                })), function(PP) {
                  return zP.apply(this, arguments)
                });
              var zP;
              try {
                gP = JP.performance.now()
              } catch (PP) {}
              let pP;
              try {
                pP = Hs(GP) ? SP(wP) : SP(GP, lP)
              } catch (PP) {
                pP = new Promise(((RP, AP) => AP(PP)))
              }
              const xP = Promise.resolve(pP).then((PP => {
                try {
                  jP = JP.performance.now()
                } catch (PP) {}
                return {
                  status: "fulfilled",
                  response: PP
                }
              }), (PP => ({
                status: "rejected",
                error: PP
              })));
              return sP((function*() {
                let RP;
                try {
                  yield vP;
                  const PP = yield xP;
                  if ("rejected" === PP.status) throw PP.error;
                  return RP = PP.response, yield yP(RP), RP
                } finally {
                  (AP = RP, Ds(JP, "fetch", wP.url, gP, jP).then((RP => {
                    PP({
                      requests: as(JP, {
                        entry: RP,
                        method: wP.method,
                        status: null == AP ? void 0 : AP.status,
                        networkRequest: IP,
                        start: gP,
                        end: jP,
                        url: wP.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var AP
              }))()
            }));
          return () => {
            SP()
          }
        }(lP, JP, fP) : function(PP, JP, RP) {
          if (!RP.initiatorTypes.includes("fetch")) return () => {};
          const AP = Ls("request", RP.recordHeaders),
            fP = Ls("response", RP.recordHeaders),
            SP = df(JP, "fetch", (SP => function() {
              var GP = sP((function*(sP, GP) {
                let lP, wP;
                try {
                  lP = new Request(sP, GP)
                } catch (PP) {
                  return gs.error("Failed to instrument fetch for network capture", PP), SP(sP, GP)
                }
                const IP = {};
                let gP, jP;
                try {
                  try {
                    const PP = {};
                    lP.headers.forEach(((JP, RP) => {
                      PP[RP] = JP
                    })), AP && (IP.requestHeaders = PP), !is(null == GP ? void 0 : GP.body) && ns({
                      type: "request",
                      headers: PP,
                      url: sP,
                      recordBody: RP.recordBody
                    }) && (IP.requestBody = yield os({
                      r: lP,
                      options: RP,
                      url: sP
                    }))
                  } catch (PP) {
                    gs.error("Failed to record fetch request for network capture", PP)
                  }
                  gP = JP.performance.now(), wP = Hs(sP) ? yield SP(lP): yield SP(sP, GP), jP = JP.performance.now();
                  try {
                    const PP = {};
                    wP.headers.forEach(((JP, RP) => {
                      PP[RP] = JP
                    })), fP && (IP.responseHeaders = PP), ns({
                      type: "response",
                      headers: PP,
                      url: sP,
                      recordBody: RP.recordBody
                    }) && (IP.responseBody = yield cs({
                      r: wP,
                      options: RP,
                      url: sP
                    }))
                  } catch (PP) {
                    gs.error("Failed to record fetch response for network capture", PP)
                  }
                  return wP
                } finally {
                  Ds(JP, "fetch", lP.url, gP, jP).then((RP => {
                    PP({
                      requests: as(JP, {
                        entry: RP,
                        method: lP.method,
                        status: null == wP ? void 0 : wP.status,
                        networkRequest: IP,
                        start: gP,
                        end: jP,
                        url: lP.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(PP, JP) {
                return GP.apply(this, arguments)
              }
            }()));
          return () => {
            SP()
          }
        }(lP, JP, fP)), ks = () => {
          SP = !1, null == wP || wP(), gP(), jP(), ks = null
        }, ks
      }
      const es = "$replay_override_sampling",
        ds = "$replay_override_linked_flag",
        Ks = "$replay_override_url_trigger",
        Bs = "$replay_override_event_trigger",
        Qs = "$session_is_sampled",
        Cs = "$session_recording_url_trigger_activated_session",
        Ms = "$session_recording_event_trigger_activated_session",
        Us = "$posthog_sr_group_event_trigger_",
        ts = "$posthog_sr_group_url_trigger_",
        bs = "$sess_rec_flush_size",
        Vs = "$sdk_debug_replay_event_trigger_status",
        Es = "$sdk_debug_replay_linked_flag_trigger_status",
        us = "$sdk_debug_replay_matched_recording_trigger_groups",
        PS = "$sdk_debug_replay_pending_trigger_conditions",
        JS = "$sdk_debug_replay_remote_trigger_matching_config",
        RS = "$sdk_debug_replay_trigger_groups_count",
        AS = "$sdk_debug_replay_url_trigger_status",
        fS = "$sdk_debug_rrweb_attached",
        sS = "$sdk_debug_rrweb_start_attempted",
        SS = "$session_recording_start_reason",
        GS = "disabled",
        lS = "sampled",
        wS = "active",
        IS = "buffering",
        gS = "paused",
        jS = "rrweb_error",
        vS = "trigger_activated",
        yS = "trigger_pending",
        zS = "trigger_disabled";

      function pS(PP, JP, RP, AP, fP, sP) {
        return 0 === JP ? zS : (null == PP ? void 0 : PP.get_property(RP ? AP + RP : fP)) === sP ? vS : yS
      }

      function xS(PP, JP, RP) {
        return JP.some((JP => {
          var AP;
          return "regex" === JP.matching && (null !== (AP = null == RP ? void 0 : RP.get(JP.url)) && void 0 !== AP ? AP : new RegExp(JP.url)).test(PP)
        }))
      }

      function LS(PP) {
        return PP.includes("trigger_activated") ? vS : PP.includes("trigger_pending") ? yS : zS
      }

      function HS(PP) {
        const JP = new Set(PP);
        switch (JP.delete(zS), JP.size) {
          case 0:
            return zS;
          case 1:
            return Array.from(JP)[0];
          default:
            return yS
        }
      }
      var ZS = class {
          constructor(PP) {
            this.q = PP
          }
          triggerStatus(PP) {
            return LS(this.q.map((JP => JP.triggerStatus(PP))))
          }
          triggerStatusNoSideEffects(PP) {
            return LS(this.q.map((JP => JP.triggerStatusNoSideEffects(PP))))
          }
          stop() {
            this.q.forEach((PP => PP.stop()))
          }
        },
        nS = class {
          constructor(PP) {
            this.q = PP
          }
          triggerStatus(PP) {
            return HS(this.q.map((JP => JP.triggerStatus(PP))))
          }
          triggerStatusNoSideEffects(PP) {
            return HS(this.q.map((JP => JP.triggerStatusNoSideEffects(PP))))
          }
          stop() {
            this.q.forEach((PP => PP.stop()))
          }
        },
        DS = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return vS
          }
          stop() {}
        };
      const TS = PP => "sessionRecording" in PP;
      var hS = class {
          constructor(PP, JP) {
            this._instance = PP, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = JP
          }
          onConfig(PP) {
            var JP, RP;
            this.j = (TS(PP) ? If(PP.sessionRecording) ? null === (JP = PP.sessionRecording) || void 0 === JP ? void 0 : JP.urlTriggers : [] : null == PP ? void 0 : PP.urlTriggers) || [], this.B = (TS(PP) ? If(PP.sessionRecording) ? null === (RP = PP.sessionRecording) || void 0 === RP ? void 0 : RP.urlBlocklist : [] : null == PP ? void 0 : PP.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const PP of this.j)
              if ("regex" === PP.matching && !this.H.has(PP.url)) try {
                this.H.set(PP.url, new RegExp(PP.url))
              } catch (JP) {
                rf.error("Invalid URL trigger regex pattern:", PP.url, JP)
              }
            for (const PP of this.B)
              if ("regex" === PP.matching && !this.U.has(PP.url)) try {
                this.U.set(PP.url, new RegExp(PP.url))
              } catch (JP) {
                rf.error("Invalid URL blocklist regex pattern:", PP.url, JP)
              }
          }
          onRemoteConfig(PP) {
            this.onConfig(PP)
          }
          Z(PP) {
            return pS(this._instance, this.j.length, this.V, ts, Cs, PP)
          }
          triggerStatus(PP) {
            const JP = this.triggerStatusNoSideEffects(PP);
            return this._instance.register_for_session({
              [AS]: JP
            }), JP
          }
          triggerStatusNoSideEffects(PP) {
            return this.Z(PP)
          }
          isCurrentUrlBlocked() {
            const PP = Bf(this._instance);
            if (!PP) return !1;
            try {
              return xS(PP, this.B, this.U)
            } catch (PP) {
              return !0
            }
          }
          checkUrlBlocklist(PP, JP) {
            const RP = Bf(this._instance);
            if (!RP) return;
            if (RP === this.W) return;
            this.W = RP;
            const AP = this.urlBlocked,
              fP = xS(RP, this.B, this.U);
            AP && fP || (fP && !AP ? PP() : !fP && AP && JP())
          }
          checkUrlTriggerConditions(PP, JP, RP, AP) {
            const fP = Bf(this._instance);
            if (!fP) return;
            if (fP === this.W) return;
            this.W = fP;
            const sP = this.urlBlocked,
              SP = xS(fP, this.B, this.U);
            SP && !sP ? PP() : !SP && sP && JP();
            const GP = this.Z(AP) === vS,
              lP = xS(fP, this.j, this.H);
            !GP && lP && RP("url", fP)
          }
          stop() {
            this.W = ""
          }
        },
        aS = class {
          constructor(PP) {
            this._instance = PP, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const PP = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [Es]: PP
            }), PP
          }
          triggerStatusNoSideEffects() {
            let PP = yS;
            return yf(this.linkedFlag) && (PP = zS), this.linkedFlagSeen && (PP = vS), PP
          }
          onConfig(PP, JP) {
            var RP;
            if (this.linkedFlag = (TS(PP) ? If(PP.sessionRecording) ? null === (RP = PP.sessionRecording) || void 0 === RP ? void 0 : RP.linkedFlag : null : null == PP ? void 0 : PP.linkedFlag) || null, !yf(this.linkedFlag) && !this.linkedFlagSeen) {
              const PP = jf(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                RP = jf(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((AP, fP) => {
                let sP = !1;
                if (If(fP) && PP in fP) {
                  const JP = fP[PP];
                  sP = pf(JP) ? !0 === JP : RP ? JP === RP : !!JP
                }
                const SP = sP && !this.linkedFlagSeen;
                this.linkedFlagSeen = sP, SP && JP(PP, RP)
              }))
            }
          }
          onRemoteConfig(PP, JP) {
            this.onConfig(PP, JP)
          }
          stop() {
            this.J()
          }
        },
        YS = class {
          constructor(PP, JP) {
            this._instance = PP, this.K = [], this.V = JP
          }
          onConfig(PP) {
            var JP;
            this.K = (TS(PP) ? If(PP.sessionRecording) ? null === (JP = PP.sessionRecording) || void 0 === JP ? void 0 : JP.eventTriggers : [] : null == PP ? void 0 : PP.eventTriggers) || []
          }
          onRemoteConfig(PP) {
            this.onConfig(PP)
          }
          X(PP) {
            return pS(this._instance, this.K.length, this.V, Us, Ms, PP)
          }
          triggerStatus(PP) {
            const JP = this.triggerStatusNoSideEffects(PP);
            return this._instance.register_for_session({
              [Vs]: JP
            }), JP
          }
          triggerStatusNoSideEffects(PP) {
            return this.X(PP)
          }
          checkEventTriggerConditions(PP, JP, RP) {
            if (0 === this.K.length) return;
            const AP = this.X(RP) === vS,
              fP = this.K.includes(PP);
            !AP && fP && JP("event", PP)
          }
          stop() {}
        },
        iS = class {
          constructor(PP, JP, RP) {
            if (this._instance = PP, this.group = JP, this.Y = new hS(PP, JP.id), this.tt = new YS(PP, JP.id), this.et = new aS(PP), JP.conditions.events && JP.conditions.events.length > 0 || JP.conditions.urls && JP.conditions.urls.length > 0 || JP.conditions.flag) {
              const PP = (JP.conditions.events || []).map((PP => PP.name)),
                AP = {
                  urlTriggers: JP.conditions.urls || [],
                  eventTriggers: PP,
                  linkedFlag: JP.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(AP), this.tt.onConfig(AP), this.et.onConfig(AP, RP);
              const fP = [this.tt, this.Y, this.et];
              this.nt = "any" === JP.conditions.matchType ? new ZS(fP) : new nS(fP)
            } else this.nt = new DS
          }
          triggerStatus(PP) {
            return this.nt.triggerStatus(PP)
          }
          triggerStatusNoSideEffects(PP) {
            return this.nt.triggerStatusNoSideEffects(PP)
          }
          getPendingTriggerConditions(PP) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(PP) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(PP)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(PP)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((PP => {
              let {
                status: JP
              } = PP;
              return JP === yS
            })).map((PP => {
              let {
                label: JP
              } = PP;
              return JP
            }))
          }
          checkEventTriggerConditions(PP, JP, RP) {
            this.tt.checkEventTriggerConditions(PP, JP, RP)
          }
          checkUrlTriggerConditions(PP, JP, RP, AP) {
            this.Y.checkUrlTriggerConditions(PP, JP, RP, AP)
          }
          activateTrigger(PP, JP) {
            var RP;
            const AP = "url" === PP ? ts + this.group.id : Us + this.group.id;
            null === (RP = this._instance.persistence) || void 0 === RP || RP.register({
              [AP]: JP
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function WS(PP) {
        if (PP.rrwebError) return jS;
        if (!PP.receivedFlags) return IS;
        if (!PP.isRecordingEnabled) return GS;
        if (PP.urlTriggerMatching.urlBlocked) return gS;
        const JP = !0 === PP.isSampled,
          RP = new ZS([PP.eventTriggerMatching, PP.urlTriggerMatching, PP.linkedFlagMatching]).triggerStatus(PP.sessionId);
        return JP ? lS : "trigger_activated" === RP ? wS : "trigger_pending" === RP ? IS : !1 === PP.isSampled ? GS : wS
      }

      function mS(PP) {
        if (PP.rrwebError) return jS;
        if (!PP.receivedFlags) return IS;
        if (!PP.isRecordingEnabled) return GS;
        if (PP.urlTriggerMatching.urlBlocked) return gS;
        const JP = new nS([PP.eventTriggerMatching, PP.urlTriggerMatching, PP.linkedFlagMatching]).triggerStatus(PP.sessionId),
          RP = JP !== zS,
          AP = pf(PP.isSampled);
        return RP && "trigger_pending" === JP ? IS : RP && "trigger_disabled" === JP || AP && !PP.isSampled ? GS : !0 === PP.isSampled ? lS : wS
      }

      function OS() {
        const PP = [];
        return function(JP, RP) {
          if (If(RP) || lf(RP)) {
            for (; PP.length > 0 && PP[PP.length - 1] !== this;) PP.pop();
            return PP.includes(RP) ? "[Circular]" : (PP.push(RP), RP)
          }
          return RP
        }
      }

      function rS(PP) {
        try {
          const JP = JSON.stringify(PP, OS());
          return JP ? new Blob([JP]).size : 0
        } catch (PP) {
          return -1
        }
      }

      function XS(PP) {
        if (vf(PP)) return 4;
        if (gf(PP)) return 0;
        switch (typeof PP) {
          case "string":
            return PP.length + 2;
          case "number":
            return String(PP).length;
          case "boolean":
            return PP ? 4 : 5;
          case "object": {
            if (lf(PP)) {
              let JP = 2;
              for (let RP = 0; PP.length > RP; RP++) {
                RP > 0 && (JP += 1);
                const AP = PP[RP];
                JP += gf(AP) || vf(AP) ? 4 : XS(AP)
              }
              return JP
            }
            const JP = PP;
            let RP = 2,
              AP = !0;
            for (const PP in JP) {
              if (!{}.hasOwnProperty.call(JP, PP)) continue;
              const fP = JP[PP];
              gf(fP) || (AP || (RP += 1), AP = !1, RP += PP.length + 3 + XS(fP))
            }
            return RP
          }
          default:
            return 0
        }
      }

      function oS(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (PP.size >= JP && PP.data.length > 1) {
          const JP = Math.floor(PP.data.length / 2),
            RP = PP.sizes.slice(0, JP),
            AP = PP.sizes.slice(JP);
          return [oS({
            size: RP.reduce(((PP, JP) => PP + JP), 0),
            data: PP.data.slice(0, JP),
            sizes: RP,
            sessionId: PP.sessionId,
            windowId: PP.windowId
          }), oS({
            size: AP.reduce(((PP, JP) => PP + JP), 0),
            data: PP.data.slice(JP),
            sizes: AP,
            sessionId: PP.sessionId,
            windowId: PP.windowId
          })].flatMap((PP => PP))
        }
        return [PP]
      }
      var NS = Uint8Array,
        cS = Uint16Array,
        FS = Uint32Array,
        kS = new NS([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        qS = new NS([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        eS = new NS([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        dS = function(PP, JP) {
          for (var RP = new cS(31), AP = 0; 31 > AP; ++AP) RP[AP] = JP += 1 << PP[AP - 1];
          var fP = new FS(RP[30]);
          for (AP = 1; 30 > AP; ++AP)
            for (var sP = RP[AP]; RP[AP + 1] > sP; ++sP) fP[sP] = sP - RP[AP] << 5 | AP;
          return [RP, fP]
        },
        KS = dS(kS, 2),
        BS = KS[1];
      KS[0][28] = 258, BS[258] = 28;
      for (var QS = dS(qS, 0)[1], CS = new cS(32768), MS = 0; 32768 > MS; ++MS) {
        var US = (43690 & MS) >>> 1 | (21845 & MS) << 1;
        CS[MS] = ((65280 & (US = (61680 & (US = (52428 & US) >>> 2 | (13107 & US) << 2)) >>> 4 | (3855 & US) << 4)) >>> 8 | (255 & US) << 8) >>> 1
      }
      var tS = function(PP, JP, RP) {
          for (var AP = PP.length, fP = 0, sP = new cS(JP); AP > fP; ++fP) ++sP[PP[fP] - 1];
          var SP, GP = new cS(JP);
          for (fP = 0; JP > fP; ++fP) GP[fP] = GP[fP - 1] + sP[fP - 1] << 1;
          if (RP) {
            SP = new cS(1 << JP);
            var lP = 15 - JP;
            for (fP = 0; AP > fP; ++fP)
              if (PP[fP])
                for (var wP = fP << 4 | PP[fP], IP = JP - PP[fP], gP = GP[PP[fP] - 1]++ << IP, jP = gP | (1 << IP) - 1; jP >= gP; ++gP) SP[CS[gP] >>> lP] = wP
          } else
            for (SP = new cS(AP), fP = 0; AP > fP; ++fP) SP[fP] = CS[GP[PP[fP] - 1]++] >>> 15 - PP[fP];
          return SP
        },
        bS = new NS(288);
      for (MS = 0; 144 > MS; ++MS) bS[MS] = 8;
      for (MS = 144; 256 > MS; ++MS) bS[MS] = 9;
      for (MS = 256; 280 > MS; ++MS) bS[MS] = 7;
      for (MS = 280; 288 > MS; ++MS) bS[MS] = 8;
      var VS = new NS(32);
      for (MS = 0; 32 > MS; ++MS) VS[MS] = 5;
      var ES = tS(bS, 9, 0),
        uS = tS(VS, 5, 0),
        PG = function(PP) {
          return (PP / 8 | 0) + (7 & PP && 1)
        },
        JG = function(PP, JP, RP) {
          (null == JP || 0 > JP) && (JP = 0), (null == RP || RP > PP.length) && (RP = PP.length);
          var AP = new(PP instanceof cS ? cS : PP instanceof FS ? FS : NS)(RP - JP);
          return AP.set(PP.subarray(JP, RP)), AP
        },
        RG = function(PP, JP, RP) {
          var AP = JP / 8 | 0;
          PP[AP] |= RP <<= 7 & JP, PP[AP + 1] |= RP >>> 8
        },
        AG = function(PP, JP, RP) {
          var AP = JP / 8 | 0;
          PP[AP] |= RP <<= 7 & JP, PP[AP + 1] |= RP >>> 8, PP[AP + 2] |= RP >>> 16
        },
        fG = function(PP, JP) {
          for (var RP = [], AP = 0; PP.length > AP; ++AP) PP[AP] && RP.push({
            s: AP,
            f: PP[AP]
          });
          var fP = RP.length,
            sP = RP.slice();
          if (!fP) return [new NS(0), 0];
          if (1 == fP) {
            var SP = new NS(RP[0].s + 1);
            return SP[RP[0].s] = 1, [SP, 1]
          }
          RP.sort((function(PP, JP) {
            return PP.f - JP.f
          })), RP.push({
            s: -1,
            f: 25001
          });
          var GP = RP[0],
            lP = RP[1],
            wP = 0,
            IP = 1,
            gP = 2;
          for (RP[0] = {
              s: -1,
              f: GP.f + lP.f,
              l: GP,
              r: lP
            }; IP != fP - 1;) GP = RP[RP[gP].f > RP[wP].f ? wP++ : gP++], lP = RP[wP != IP && RP[gP].f > RP[wP].f ? wP++ : gP++], RP[IP++] = {
            s: -1,
            f: GP.f + lP.f,
            l: GP,
            r: lP
          };
          var jP = sP[0].s;
          for (AP = 1; fP > AP; ++AP) sP[AP].s > jP && (jP = sP[AP].s);
          var vP = new cS(jP + 1),
            yP = sG(RP[IP - 1], vP, 0);
          if (yP > JP) {
            AP = 0;
            var zP = 0,
              pP = yP - JP,
              xP = 1 << pP;
            for (sP.sort((function(PP, JP) {
                return vP[JP.s] - vP[PP.s] || PP.f - JP.f
              })); fP > AP; ++AP) {
              var LP = sP[AP].s;
              if (JP >= vP[LP]) break;
              zP += xP - (1 << yP - vP[LP]), vP[LP] = JP
            }
            for (zP >>>= pP; zP > 0;) {
              var HP = sP[AP].s;
              JP > vP[HP] ? zP -= 1 << JP - vP[HP]++ - 1 : ++AP
            }
            for (; AP >= 0 && zP; --AP) {
              var ZP = sP[AP].s;
              vP[ZP] == JP && (--vP[ZP], ++zP)
            }
            yP = JP
          }
          return [new NS(vP), yP]
        },
        sG = function(PP, JP, RP) {
          return -1 == PP.s ? Math.max(sG(PP.l, JP, RP + 1), sG(PP.r, JP, RP + 1)) : JP[PP.s] = RP
        },
        SG = function(PP) {
          for (var JP = PP.length; JP && !PP[--JP];);
          for (var RP = new cS(++JP), AP = 0, fP = PP[0], sP = 1, SP = function(PP) {
              RP[AP++] = PP
            }, GP = 1; JP >= GP; ++GP)
            if (PP[GP] == fP && GP != JP) ++sP;
            else {
              if (!fP && sP > 2) {
                for (; sP > 138; sP -= 138) SP(32754);
                sP > 2 && (SP(sP > 10 ? sP - 11 << 5 | 28690 : sP - 3 << 5 | 12305), sP = 0)
              } else if (sP > 3) {
                for (SP(fP), --sP; sP > 6; sP -= 6) SP(8304);
                sP > 2 && (SP(sP - 3 << 5 | 8208), sP = 0)
              }
              for (; sP--;) SP(fP);
              sP = 1, fP = PP[GP]
            } return [RP.subarray(0, AP), JP]
        },
        GG = function(PP, JP) {
          for (var RP = 0, AP = 0; JP.length > AP; ++AP) RP += PP[AP] * JP[AP];
          return RP
        },
        lG = function(PP, JP, RP) {
          var AP = RP.length,
            fP = PG(JP + 2);
          PP[fP] = 255 & AP, PP[fP + 1] = AP >>> 8, PP[fP + 2] = 255 ^ PP[fP], PP[fP + 3] = 255 ^ PP[fP + 1];
          for (var sP = 0; AP > sP; ++sP) PP[fP + sP + 4] = RP[sP];
          return 8 * (fP + 4 + AP)
        },
        wG = function(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP) {
          RG(JP, IP++, RP), ++fP[256];
          for (var gP = fG(fP, 15), jP = gP[0], vP = gP[1], yP = fG(sP, 15), zP = yP[0], pP = yP[1], xP = SG(jP), LP = xP[0], HP = xP[1], ZP = SG(zP), nP = ZP[0], DP = ZP[1], TP = new cS(19), hP = 0; LP.length > hP; ++hP) TP[31 & LP[hP]]++;
          for (hP = 0; nP.length > hP; ++hP) TP[31 & nP[hP]]++;
          for (var aP = fG(TP, 7), YP = aP[0], iP = aP[1], WP = 19; WP > 4 && !YP[eS[WP - 1]]; --WP);
          var mP, OP, rP, XP, oP = wP + 5 << 3,
            NP = GG(fP, bS) + GG(sP, VS) + SP,
            cP = GG(fP, jP) + GG(sP, zP) + SP + 14 + 3 * WP + GG(TP, YP) + (2 * TP[16] + 3 * TP[17] + 7 * TP[18]);
          if (NP >= oP && cP >= oP) return lG(JP, IP, PP.subarray(lP, lP + wP));
          if (RG(JP, IP, 1 + (NP > cP)), IP += 2, NP > cP) {
            mP = tS(jP, vP, 0), OP = jP, rP = tS(zP, pP, 0), XP = zP;
            var FP = tS(YP, iP, 0);
            for (RG(JP, IP, HP - 257), RG(JP, IP + 5, DP - 1), RG(JP, IP + 10, WP - 4), IP += 14, hP = 0; WP > hP; ++hP) RG(JP, IP + 3 * hP, YP[eS[hP]]);
            IP += 3 * WP;
            for (var kP = [LP, nP], qP = 0; 2 > qP; ++qP) {
              var eP = kP[qP];
              for (hP = 0; eP.length > hP; ++hP) RG(JP, IP, FP[dP = 31 & eP[hP]]), IP += YP[dP], dP > 15 && (RG(JP, IP, eP[hP] >>> 5 & 127), IP += eP[hP] >>> 12)
            }
          } else mP = ES, OP = bS, rP = uS, XP = VS;
          for (hP = 0; GP > hP; ++hP)
            if (AP[hP] > 255) {
              var dP;
              AG(JP, IP, mP[257 + (dP = AP[hP] >>> 18 & 31)]), IP += OP[dP + 257], dP > 7 && (RG(JP, IP, AP[hP] >>> 23 & 31), IP += kS[dP]);
              var KP = 31 & AP[hP];
              AG(JP, IP, rP[KP]), IP += XP[KP], KP > 3 && (AG(JP, IP, AP[hP] >>> 5 & 8191), IP += qS[KP])
            } else AG(JP, IP, mP[AP[hP]]), IP += OP[AP[hP]];
          return AG(JP, IP, mP[256]), IP + OP[256]
        },
        IG = new FS([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        gG = (new NS(0), function() {
          for (var PP = new FS(256), JP = 0; 256 > JP; ++JP) {
            for (var RP = JP, AP = 9; --AP;) RP = (1 & RP && 3988292384) ^ RP >>> 1;
            PP[JP] = RP
          }
          return PP
        }()),
        jG = function(PP, JP, RP) {
          for (; RP; ++JP) PP[JP] = RP, RP >>>= 8
        };

      function vG(PP, JP) {
        var RP = "";
        if (!JP && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(PP);
        for (var AP = 0; PP.length > AP;) {
          var fP = PP[AP++];
          128 > fP || JP ? RP += String.fromCharCode(fP) : 224 > fP ? RP += String.fromCharCode((31 & fP) << 6 | 63 & PP[AP++]) : 240 > fP ? RP += String.fromCharCode((15 & fP) << 12 | (63 & PP[AP++]) << 6 | 63 & PP[AP++]) : (fP = ((15 & fP) << 18 | (63 & PP[AP++]) << 12 | (63 & PP[AP++]) << 6 | 63 & PP[AP++]) - 65536, RP += String.fromCharCode(55296 | fP >> 10, 56320 | 1023 & fP))
        }
        return RP
      }
      var yG = class {
        constructor(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var RP, AP, fP, sP;
          this._rrweb = PP, this.it = JP, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const PP = Date.now(),
              JP = PP - this.ot;
            JP > 0 ? (this.ct = Math.min(this.dt, this.ct + JP / 1e3 * this.ht), this.ot = PP) : this.ot = PP
          }, this.ft = PP => {
            if (!this.rt[PP]) {
              var JP, RP;
              this.rt[PP] = !0;
              const AP = this.vt(PP);
              null === (JP = (RP = this.it).onBlockedNode) || void 0 === JP || JP.call(RP, PP, AP)
            }
          }, this.yt = PP => {
            const JP = this.vt(PP);
            if ("svg" !== (null == JP ? void 0 : JP.nodeName) && JP instanceof Element) {
              const PP = JP.closest("svg");
              if (PP) return [this._rrweb.mirror.getId(PP), PP]
            }
            return [PP, JP]
          }, this.vt = PP => this._rrweb.mirror.hSP(PP), this.bt = PP => {
            var JP, RP, AP, fP, sP, SP, GP, lP;
            return (null !== (JP = null === (RP = PP.removes) || void 0 === RP ? void 0 : RP.length) && void 0 !== JP ? JP : 0) + (null !== (AP = null === (fP = PP.attributes) || void 0 === fP ? void 0 : fP.length) && void 0 !== AP ? AP : 0) + (null !== (sP = null === (SP = PP.texts) || void 0 === SP ? void 0 : SP.length) && void 0 !== sP ? sP : 0) + (null !== (GP = null === (lP = PP.adds) || void 0 === lP ? void 0 : lP.length) && void 0 !== GP ? GP : 0)
          }, this.throttleMutations = PP => {
            if (3 !== PP.type || 0 !== PP.data.source) return PP;
            const JP = PP.data,
              RP = this.bt(JP);
            if (JP.attributes) {
              const PP = JP.attributes.length;
              JP.attributes = JP.attributes.filter((PP => {
                const [JP] = this.yt(PP.id);
                return !this.wt.consumeRateLimit(JP) && PP
              }));
              const RP = PP - JP.attributes.length;
              var AP, fP;
              RP > 0 && (null === (AP = (fP = this.it).onDroppedAttributeMutations) || void 0 === AP || AP.call(fP, RP))
            }
            const sP = this.bt(JP);
            if (0 === sP && RP !== sP) return;
            if (this.kt) return PP;
            this.ut();
            const SP = XS(PP);
            var GP, lP;
            return SP > this.ct ? (null === (GP = (lP = this.it).onDroppedOversizedMutation) || void 0 === GP || GP.call(lP, SP), void this._t()) : (this.ct -= SP, PP)
          }, this._t = () => {
            if (this.St) return;
            const PP = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var PP, JP;
              this.St = void 0, this.st = Date.now(), null === (PP = (JP = this.it).requestFullSnapshot) || void 0 === PP || PP.call(JP)
            }), PP)
          }, this.wt = new Hf({
            bucketSize: null !== (RP = this.it.bucketSize) && void 0 !== RP ? RP : 100,
            refillRate: null !== (AP = this.it.refillRate) && void 0 !== AP ? AP : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: rf
          }), this.dt = null !== (fP = this.it.bytesBucketSize) && void 0 !== fP ? fP : 0, this.ht = null !== (sP = this.it.bytesRefillRate) && void 0 !== sP ? sP : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const SP = this.it.resyncIntervalMs;
          this.xt = zf(SP) && Number.isFinite(SP) && SP > 0 ? SP : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(PP) {
        return 0 > PP ? Math.ceil(PP) : Math.floor(PP)
      }), Number.isInteger || (Number.isInteger = function(PP) {
        return zf(PP) && isFinite(PP) && Math.floor(PP) === PP
      }), uA && !gf(uA.crypto) && crypto;
      let zG = null;
      const pG = {
        At() {
          if (!vf(zG)) return zG;
          if (zG = !0, gf(uA)) zG = !1;
          else try {
            const PP = "__support__";
            pG.$t(PP, "xyz"), '"xyz"' !== pG.Ot(PP) && (zG = !1), pG.Pt(PP)
          } catch (PP) {
            zG = !1
          }
          return zG
        },
        Lt(PP) {
          rf.error("sessionStorage error: ", PP)
        },
        Ot(PP) {
          try {
            return null == uA ? void 0 : uA.sessionStorage.getItem(PP)
          } catch (PP) {
            pG.Lt(PP)
          }
          return null
        },
        Dt(PP) {
          try {
            return JSON.parse(pG.Ot(PP)) || null
          } catch (PP) {}
          return null
        },
        $t(PP, JP) {
          try {
            return null == uA || uA.sessionStorage.setItem(PP, JSON.stringify(JP)), !0
          } catch (PP) {
            pG.Lt(PP)
          }
          return !1
        },
        Pt(PP) {
          try {
            null == uA || uA.sessionStorage.removeItem(PP)
          } catch (PP) {
            pG.Lt(PP)
          }
        }
      };
      mf.DEBUG = !1, mf.LIB_VERSION = "1.438.7", mf.LIB_NAME = "web";
      var xG = mf,
        LG = class {
          constructor(PP) {
            if (!PP.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = PP.get_property.bind(PP), this.Nt = PP.persistence.set_property.bind(PP.persistence)
          }
          trackSize(PP, JP) {
            this.Nt(bs, {
              sessionId: PP,
              size: this.currentTrackedSize(PP) + JP
            })
          }
          currentTrackedSize(PP) {
            const JP = this.Ft(bs);
            return If(RP = JP) && jf(RP.sessionId) && zf(RP.size) && JP.sessionId === PP ? JP.size : 0;
            var RP
          }
        };

      function HG(PP, JP) {
        return function(PP) {
          let JP = 0;
          for (let RP = 0; PP.length > RP; RP++) JP = (JP << 5) - JP + PP.charCodeAt(RP), JP |= 0;
          return Math.abs(JP)
        }(PP) % 100 < Lf(100 * JP, 0, 100, rf)
      }
      const ZG = (PP, JP) => {
          if (!(PP => {
              try {
                new RegExp(PP)
              } catch (PP) {
                return !1
              }
              return !0
            })(JP)) return !1;
          try {
            return new RegExp(JP).test(PP)
          } catch (PP) {
            return !1
          }
        },
        nG = PP => PP.toLowerCase(),
        DG = {
          exact: (PP, JP) => JP.some((JP => PP.some((PP => JP === PP)))),
          is_not: (PP, JP) => JP.every((JP => PP.every((PP => JP !== PP)))),
          regex: (PP, JP) => JP.some((JP => PP.some((PP => ZG(JP, PP))))),
          not_regex: (PP, JP) => JP.every((JP => PP.every((PP => !ZG(JP, PP))))),
          icontains: (PP, JP) => JP.map(nG).some((JP => PP.map(nG).some((PP => JP.includes(PP))))),
          not_icontains: (PP, JP) => JP.map(nG).every((JP => PP.map(nG).every((PP => !JP.includes(PP))))),
          gt: (PP, JP) => JP.some((JP => {
            const RP = parseFloat(JP);
            return !isNaN(RP) && PP.some((PP => RP > parseFloat(PP)))
          })),
          lt: (PP, JP) => JP.some((JP => {
            const RP = parseFloat(JP);
            return !isNaN(RP) && PP.some((PP => RP < parseFloat(PP)))
          }))
        },
        TG = new Set(["is_not", "not_icontains", "not_regex"]);

      function hG(PP, JP, RP) {
        return !PP || 0 === PP.length || PP.every((PP => {
          const AP = "person" === PP.type ? RP : JP,
            fP = null == AP ? void 0 : AP[PP.key],
            sP = PP.operator || "exact";
          if (gf(fP) || vf(fP)) return TG.has(sP);
          const SP = DG[sP];
          return !!SP && !gf(PP.value) && !vf(PP.value) && SP(lf(PP.value) ? PP.value.map(String) : [String(PP.value)], lf(fP) ? fP.map(String) : [String(fP)])
        }))
      }
      const aG = Xf("[SessionRecording]");

      function YG(PP, JP) {
        return JP ? PP : "!" + PP
      }

      function iG(PP, JP) {
        return PP === JP || PP !== "!" + JP && null
      }
      var WG = class {
          constructor(PP, JP, RP, AP, fP, sP, SP) {
            this._instance = PP, this.Y = JP, this.tt = RP, this.et = AP, this.qt = fP, this.jt = sP, this.Bt = SP, this.zt = null, this.Ht = mS
          }
          onRemoteConfig(PP) {
            this.zt = zf(PP.sampleRate) ? PP.sampleRate : null, "any" === PP.triggerMatchType ? (this.Ut = new ZS([this.tt, this.Y]), this.Ht = WS) : (this.Ut = new nS([this.tt, this.Y]), this.Ht = mS), this._instance.register_for_session({
              [JS]: PP.triggerMatchType
            }), this.Y.onConfig(PP), this.tt.onConfig(PP), this.et.onConfig(PP, ((PP, JP) => {
              this.qt("linked_flag_matched", {
                flag: PP,
                variant: JP
              }), this.Bt()
            }))
          }
          getStatus(PP) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: PP.isSampled,
              rrwebError: PP.rrwebError,
              urlTriggerMatching: PP.urlTriggerMatching,
              eventTriggerMatching: PP.eventTriggerMatching,
              linkedFlagMatching: PP.linkedFlagMatching,
              sessionId: PP.sessionId
            })
          }
          getMinimumDuration(PP) {
            const JP = this._instance.get_property("$session_recording_remote_config"),
              RP = null == JP ? void 0 : JP.minimumDurationMilliseconds;
            return zf(RP) ? RP : null
          }
          checkUrlTriggers(PP, JP, RP, AP) {
            this.Y.checkUrlTriggerConditions(JP, RP, AP, PP)
          }
          setupEventTriggerListeners(PP, JP, RP) {
            if (0 !== this.tt.K.length && yf(this.Wt)) return this.Wt = PP((PP => {
              try {
                this.tt.checkEventTriggerConditions(PP.event, RP, JP)
              } catch (PP) {
                aG.error("Could not activate event trigger", PP)
              }
            })), this.Wt
          }
          makeSamplingDecisions(PP) {
            var JP;
            const RP = this.zt;
            var AP, fP;
            if (!zf(RP)) return null === (AP = this._instance.persistence) || void 0 === AP || AP.unregister("$session_is_sampled"), void(null === (fP = this._instance.persistence) || void 0 === fP || fP.unregister("$replay_sample_rate"));
            const sP = this._instance.get_property(Qs),
              SP = this._instance.get_property("$replay_sample_rate"),
              GP = iG(sP, PP),
              lP = zf(SP) && SP !== RP,
              wP = gf(SP) && sP === PP,
              IP = lP || wP || !pf(GP),
              gP = IP ? HG(PP, RP) : GP;
            IP && (gP ? this.qt("sampled") : aG.warn(`Sample rate (${RP}) has determined that this sessionId (${PP}) will not be sent to the server.`)), null === (JP = this._instance.persistence) || void 0 === JP || JP.register({
              $session_is_sampled: YG(PP, gP),
              $replay_sample_rate: vf(SP) && sP === PP ? null : RP
            })
          }
          ensureSamplingDecision(PP) {
            if (!zf(this.zt)) return;
            const JP = this._instance.get_property(Qs);
            pf(iG(JP, PP)) || this.makeSamplingDecisions(PP)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var PP, JP, RP, AP, fP;
            null === (PP = this._instance.persistence) || void 0 === PP || PP.unregister("$session_recording_event_trigger_activated_session"), null === (JP = this._instance.persistence) || void 0 === JP || JP.unregister("$session_recording_url_trigger_activated_session"), null === (RP = this._instance.persistence) || void 0 === RP || RP.unregister("$session_is_sampled"), null === (AP = this._instance.persistence) || void 0 === AP || AP.unregister("$replay_sample_rate"), null === (fP = this._instance.persistence) || void 0 === fP || fP.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(PP) {}
          hasPendingTriggers(PP) {
            var JP;
            return (null === (JP = this.Ut) || void 0 === JP ? void 0 : JP.triggerStatus(PP)) === yS
          }
          getPendingTriggerConditions(PP) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(PP)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(PP)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((PP => {
              let {
                status: JP
              } = PP;
              return JP === yS
            })).map((PP => {
              let {
                label: JP
              } = PP;
              return JP
            }))
          }
          stop() {
            var PP;
            null === (PP = this.Wt) || void 0 === PP || PP.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        mG = class {
          constructor(PP, JP, RP, AP, fP) {
            this._instance = PP, this.Y = JP, this.qt = RP, this.Vt = AP, this.Bt = fP, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(PP) {
            PP.triggerGroups && 0 !== PP.triggerGroups.length ? (this.Jt(PP.triggerGroups), this._instance.register_for_session({
              [JS]: "v2_trigger_groups",
              [RS]: PP.triggerGroups.length
            }), this.Y.onConfig(PP)) : aG.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(PP) {
            return function(PP) {
              if (PP.rrwebError) return jS;
              if (!PP.receivedFlags) return IS;
              if (!PP.isRecordingEnabled) return GS;
              if (PP.urlTriggerMatching.urlBlocked) return gS;
              const JP = PP.triggerGroupMatchers,
                RP = PP.triggerGroupSamplingResults;
              if (0 === JP.length) return GS;
              let AP = !1,
                fP = !1;
              for (const sP of JP) {
                const JP = sP.triggerStatus(PP.sessionId);
                if ("trigger_activated" === JP) {
                  const PP = sP.group.id,
                    JP = RP.get(PP);
                  gf(JP) ? rf.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: PP
                  }) : !0 === JP && (fP = !0)
                } else "trigger_pending" === JP && (AP = !0)
              }
              return fP ? lS : AP ? IS : GS
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: PP.isSampled,
              rrwebError: PP.rrwebError,
              urlTriggerMatching: PP.urlTriggerMatching,
              eventTriggerMatching: PP.eventTriggerMatching,
              linkedFlagMatching: PP.linkedFlagMatching,
              sessionId: PP.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(PP.sessionId)
            })
          }
          getMinimumDuration(PP) {
            let JP = null;
            for (const RP of this.Gt)
              if ("trigger_activated" === RP.triggerStatus(PP)) {
                const PP = RP.group.minDurationMs;
                zf(PP) && (vf(JP) || JP > PP) && (JP = PP)
              } return JP
          }
          checkUrlTriggers(PP, JP, RP, AP) {
            this.Y.checkUrlBlocklist(JP, RP);
            for (const fP of this.Gt) fP.checkUrlTriggerConditions(JP, RP, (JP => {
              this.Kt(fP, void 0) && (fP.activateTrigger(JP, PP), this.updateActiveTriggers(PP), this.Bt(JP))
            }), PP)
          }
          setupEventTriggerListeners(PP, JP, RP) {
            return this.Wt = PP((PP => {
              var RP;
              if (this.Zt) return aG.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (RP = this.Wt) || void 0 === RP || RP.call(this), void(this.Wt = void 0);
              try {
                for (const RP of this.Gt) RP.checkEventTriggerConditions(PP.event, (AP => {
                  if (!this.Kt(RP, PP.properties)) return;
                  const fP = (RP.group.conditions.events || []).filter((JP => JP.name === PP.event)),
                    sP = this._instance.get_property(Qf);
                  fP.some((JP => !JP.properties || 0 === JP.properties.length || hG(JP.properties, PP.properties, sP))) && (RP.activateTrigger(AP, JP), this.updateActiveTriggers(JP), this.Bt(AP))
                }), JP)
              } catch (PP) {
                aG.error("Could not activate event trigger for trigger groups", PP)
              }
            })), this.Wt
          }
          makeSamplingDecisions(PP) {
            for (const RP of this.Gt) {
              var JP;
              const AP = RP.group,
                fP = AP.id,
                sP = AP.sampleRate,
                SP = "$posthog_sr_group_sampling_" + fP,
                GP = this._instance.get_property(SP);
              let lP = null,
                wP = !1,
                IP = !1,
                gP = !1;
              if (If(GP)) {
                const JP = GP.sessionId,
                  RP = GP.sampleRate,
                  AP = GP.sampled;
                wP = "string" == typeof JP && JP !== PP, IP = zf(RP) && RP !== sP, lP = JP === PP && zf(RP) && RP === sP && pf(AP) ? AP : null
              } else lP = GP === PP || null, wP = "string" == typeof GP && GP !== PP, gP = GP === PP;
              const jP = wP || IP || gP || !pf(lP),
                vP = jP ? HG(PP + fP, sP) : lP;
              jP && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: fP,
                group_name: AP.name,
                sampleRate: sP,
                isSampled: vP
              }), this.Qt.set(fP, vP), null === (JP = this._instance.persistence) || void 0 === JP || JP.register({
                [SP]: {
                  sessionId: PP,
                  sampleRate: sP,
                  sampled: vP
                }
              })
            }
            this.updateActiveTriggers(PP)
          }
          ensureSamplingDecision(PP) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var PP, JP, RP;
            null === (PP = this._instance.persistence) || void 0 === PP || PP.unregister("$session_is_sampled"), null === (JP = this._instance.persistence) || void 0 === JP || JP.unregister("$replay_sample_rate"), null === (RP = this._instance.persistence) || void 0 === RP || RP.unregister("$session_past_minimum_duration");
            for (const SP of this.Gt) {
              var AP, fP, sP;
              const PP = SP.group.id;
              null === (AP = this._instance.persistence) || void 0 === AP || AP.unregister("$posthog_sr_group_event_trigger_" + PP), null === (fP = this._instance.persistence) || void 0 === fP || fP.unregister("$posthog_sr_group_url_trigger_" + PP), null === (sP = this._instance.persistence) || void 0 === sP || sP.unregister("$posthog_sr_group_sampling_" + PP)
            }
          }
          updateActiveTriggers(PP) {
            const JP = [];
            for (const RP of this.Gt) {
              const AP = RP.group,
                fP = AP.id,
                sP = "trigger_activated" === RP.triggerStatus(PP),
                SP = !0 === this.Qt.get(fP);
              sP && JP.push({
                id: fP,
                name: AP.name,
                matched: !0,
                sampled: SP
              })
            }
            this._instance.register_for_session({
              [us]: JP
            })
          }
          hasPendingTriggers(PP) {
            for (const JP of this.Gt)
              if ("trigger_pending" === JP.triggerStatus(PP)) return !0;
            return !1
          }
          getPendingTriggerConditions(PP) {
            return this.Gt.flatMap((JP => "trigger_pending" !== JP.triggerStatusNoSideEffects(PP) ? [] : JP.getPendingTriggerConditions(PP).map((PP => `trigger group "${JP.group.name}": ${PP}`))))
          }
          stop() {
            var PP;
            null === (PP = this.Wt) || void 0 === PP || PP.call(this), this.Wt = void 0, this.Gt.forEach((PP => PP.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(PP, JP) {
            const RP = PP.group.conditions.properties;
            return !RP || 0 === RP.length || hG(RP, JP, this._instance.get_property(Qf))
          }
          Jt(PP) {
            this.Gt.forEach((PP => PP.stop())), this.Gt = [], this.Qt.clear();
            for (const JP of PP) {
              const PP = new iS(this._instance, JP, ((PP, RP) => {
                this.qt("linked_flag_matched", {
                  flag: PP,
                  variant: RP,
                  group_id: JP.id,
                  group_name: JP.name
                }), this.Bt()
              }));
              this.Gt.push(PP)
            }
          }
        };
      const OG = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        rG = 1e5,
        XG = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        oG = [],
        NG = () => !1,
        cG = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        FG = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        kG = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        qG = "Accommodation AdministrativeArea Country Place State".split(" "),
        eG = {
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
            potentialAction: FG,
            publisher: kG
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
            item: oG
          },
          Offer: {
            seller: kG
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
            manufacturer: kG,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: kG,
            areaServed: qG,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: oG
          }
        },
        dG = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), eG.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), eG.Event],
          [kG, eG.Organization],
          [qG, eG.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), eG.Product]
        ];

      function KG(PP, JP) {
        return Sf.call(PP, JP) ? PP[JP] : void 0
      }

      function BG(PP) {
        const JP = typeof PP;
        return vf(PP) || "string" === JP || "number" === JP || "boolean" === JP
      }

      function QG(PP, JP) {
        return JP && function(PP) {
          return jf(PP) && /^(https?:\/\/|\/|\.\.?\/)/i.test(PP.trim())
        }(PP) ? JP(PP.trim()) || void 0 : PP
      }

      function CG(PP, JP) {
        return lf(PP) && PP.every(BG) ? PP.map((PP => QG(PP, JP))).filter((PP => !gf(PP))) : BG(PP) ? QG(PP, JP) : void 0
      }

      function MG(PP, JP) {
        if ("string" != typeof PP) return;
        const RP = PP.trim(),
          AP = RP.indexOf("#"),
          fP = 0 > AP ? RP : RP.slice(AP + 1);
        if (fP && !(0 > AP && (/^[a-z][a-z\d+.-]*:/i.test(RP) || RP.includes("/") || RP.includes("?")))) try {
          return JP(fP) ? fP : void 0
        } catch (PP) {
          return
        }
      }

      function UG(PP) {
        if (Sf.call(eG, PP)) return eG[PP];
        for (const [JP, RP] of dG)
          if (JP.includes(PP)) return RP
      }

      function tG(PP, JP, RP) {
        Object.defineProperty(PP, JP, {
          configurable: !0,
          enumerable: !0,
          value: RP,
          writable: !0
        })
      }

      function bG(PP, JP, RP, AP) {
        if (lf(PP)) {
          const fP = PP.map((PP => bG(PP, JP, RP, AP))).filter((PP => !gf(PP)));
          return fP.length ? fP : void 0
        }
        return VG(PP, JP, RP, AP) || void 0
      }

      function VG(PP, JP, RP, AP) {
        if (!If(PP) || ! function(PP) {
            return PP.remainingNodes ? (PP.remainingNodes--, !0) : (PP.exceeded = !0, !1)
          }(RP)) return null;
        const fP = KG(PP, "@type"),
          sP = function(PP) {
            const JP = new Set,
              RP = "string" == typeof PP ? [PP] : lf(PP) ? PP : [],
              AP = [];
            for (const fP of RP) {
              if ("string" != typeof fP) continue;
              const PP = fP.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= PP.length && XG.test(PP) && !JP.has(PP) && (JP.add(PP), AP.push(PP), 20 === AP.length)) break
            }
            return AP
          }(fP),
          SP = sP.filter((PP => !!UG(PP) && (!AP || !AP.length || AP.includes(PP)))),
          GP = {};
        for (const wP of cG) {
          const AP = "@type" === wP ? sP.length ? "string" == typeof fP ? sP[0] : sP : void 0 : "@id" === wP ? MG(KG(PP, wP), JP) : CG(KG(PP, wP), RP.maskUrl);
          gf(AP) || tG(GP, wP, AP)
        }
        for (const wP of SP) {
          const AP = UG(wP);
          for (const fP of Object.keys(AP)) {
            const sP = KG(PP, fP),
              SP = AP[fP];
            if (!0 === SP) {
              const PP = CG(sP, RP.maskUrl);
              gf(PP) || tG(GP, fP, PP)
            } else {
              const PP = bG(sP, JP, RP, SP);
              gf(PP) || tG(GP, fP, PP)
            }
          }
        }
        const lP = bG(KG(PP, "@graph"), JP, RP);
        return gf(lP) || tG(GP, "@graph", lP), Object.keys(GP).length ? GP : null
      }

      function EG(PP, JP, RP) {
        if (!If(PP)) return null;
        const fP = KG(PP, "@context");
        if ("string" != typeof fP || !/^https?:\/\/schema\.org\/?$/.test(fP)) return null;
        const sP = VG(PP, JP, RP);
        return sP ? AP({
          "@context": "https://schema.org"
        }, sP) : null
      }

      function uG(PP) {
        var JP;
        return "SCRIPT" === PP.nodeName && "application/ld+json" === (null === (JP = PP.getAttribute("type")) || void 0 === JP ? void 0 : JP.trim().toLowerCase())
      }

      function Pl(PP, JP, RP) {
        if ("string" == typeof JP ? PP.classList.contains(JP) : JP && Array.from(PP.classList).some((PP => (JP.lastIndex = 0, JP.test(PP))))) return !0;
        try {
          return !!RP && PP.matches(RP)
        } catch (PP) {
          return !1
        }
      }

      function Jl(PP, JP, RP) {
        for (let AP = PP; AP;) {
          if (Pl(AP, JP, RP)) return !0;
          const PP = AP.parentNode;
          AP = AP.parentElement || (PP && PP.nodeType === PP.DOCUMENT_FRAGMENT_NODE ? PP.host : null)
        }
        return !1
      }

      function Rl(PP) {
        return uG(PP) ? [PP] : PP.nodeType !== PP.ELEMENT_NODE ? [] : Array.from(PP.querySelectorAll("script")).filter(uG)
      }

      function Al(PP) {
        return If(PP) ? PP.network_timing : PP
      }
      const fl = Xf("[SessionRecording]"),
        sl = [1, 2, 3, 4, 5, 6, 7, 12],
        Sl = PP => ({
          rrwebMethod: PP,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function Gl() {
        var PP;
        return null == ff || null === (PP = ff.__PosthogExtensions__) || void 0 === PP ? void 0 : PP.rrweb
      }

      function ll() {
        var PP;
        return null === (PP = Gl()) || void 0 === PP ? void 0 : PP.record
      }

      function wl(PP) {
        try {
          return JSON.stringify(PP)
        } catch (JP) {
          if (JP instanceof RangeError) throw JP;
          return JSON.stringify(PP, OS())
        }
      }

      function Il(PP) {
        return vG(function(PP, JP) {
          void 0 === JP && (JP = {});
          var RP = function() {
              var PP = 4294967295;
              return {
                p(JP) {
                  for (var RP = PP, AP = 0; JP.length > AP; ++AP) RP = gG[255 & RP ^ JP[AP]] ^ RP >>> 8;
                  PP = RP
                },
                d: () => 4294967295 ^ PP
              }
            }(),
            AP = PP.length;
          RP.p(PP);
          var fP, sP, SP, GP, lP = (GP = 10 + ((fP = JP).filename && fP.filename.length + 1 || 0), function(PP, JP, RP, AP, fP, sP) {
              var SP = PP.length,
                GP = new NS(AP + SP + 5 * (1 + Math.floor(SP / 7e3)) + 8),
                lP = GP.subarray(AP, GP.length - 8),
                wP = 0;
              if (!JP || 8 > SP)
                for (var IP = 0; SP >= IP; IP += 65535) {
                  var gP = IP + 65535;
                  SP > gP ? wP = lG(lP, wP, PP.subarray(IP, gP)) : (lP[IP] = sP, wP = lG(lP, wP, PP.subarray(IP, SP)))
                } else {
                  for (var jP = IG[JP - 1], vP = jP >>> 13, yP = 8191 & jP, zP = (1 << RP) - 1, pP = new cS(32768), xP = new cS(zP + 1), LP = Math.ceil(RP / 3), HP = 2 * LP, ZP = function(JP) {
                      return (PP[JP] ^ PP[JP + 1] << LP ^ PP[JP + 2] << HP) & zP
                    }, nP = new FS(25e3), DP = new cS(288), TP = new cS(32), hP = 0, aP = 0, YP = (IP = 0, 0), iP = 0, WP = 0; SP > IP; ++IP) {
                    var mP = ZP(IP),
                      OP = 32767 & IP,
                      rP = xP[mP];
                    if (pP[OP] = rP, xP[mP] = OP, IP >= iP) {
                      var XP = SP - IP;
                      if ((hP > 7e3 || YP > 24576) && XP > 423) {
                        wP = wG(PP, lP, 0, nP, DP, TP, aP, YP, WP, IP - WP, wP), YP = hP = aP = 0, WP = IP;
                        for (var oP = 0; 286 > oP; ++oP) DP[oP] = 0;
                        for (oP = 0; 30 > oP; ++oP) TP[oP] = 0
                      }
                      var NP = 2,
                        cP = 0,
                        FP = yP,
                        kP = OP - rP & 32767;
                      if (XP > 2 && mP == ZP(IP - kP))
                        for (var qP = Math.min(vP, XP) - 1, eP = Math.min(32767, IP), dP = Math.min(258, XP); eP >= kP && --FP && OP != rP;) {
                          if (PP[IP + NP] == PP[IP + NP - kP]) {
                            for (var KP = 0; dP > KP && PP[IP + KP] == PP[IP + KP - kP]; ++KP);
                            if (KP > NP) {
                              if (NP = KP, cP = kP, KP > qP) break;
                              var BP = Math.min(kP, KP - 2),
                                QP = 0;
                              for (oP = 0; BP > oP; ++oP) {
                                var CP = IP - kP + oP + 32768 & 32767,
                                  MP = CP - pP[CP] + 32768 & 32767;
                                MP > QP && (QP = MP, rP = CP)
                              }
                            }
                          }
                          kP += (OP = rP) - (rP = pP[OP]) + 32768 & 32767
                        }
                      if (cP) {
                        nP[YP++] = 268435456 | BS[NP] << 18 | QS[cP];
                        var UP = 31 & BS[NP],
                          tP = 31 & QS[cP];
                        aP += kS[UP] + qS[tP], ++DP[257 + UP], ++TP[tP], iP = IP + NP, ++hP
                      } else nP[YP++] = PP[IP], ++DP[PP[IP]]
                    }
                  }
                  wP = wG(PP, lP, sP, nP, DP, TP, aP, YP, WP, IP - WP, wP)
                }
              return JG(GP, 0, AP + PG(wP) + 8)
            }(sP = PP, null == (SP = JP).level ? 6 : SP.level, null == SP.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(sP.length)))) : 12 + SP.mem, GP, 0, !0)),
            wP = lP.length;
          return function(PP, JP) {
            var RP = JP.filename;
            if (PP[0] = 31, PP[1] = 139, PP[2] = 8, PP[8] = 2 > JP.level ? 4 : 9 == JP.level ? 2 : 0, PP[9] = 3, 0 != JP.mtime && jG(PP, 4, Math.floor(new Date(JP.mtime || Date.now()) / 1e3)), RP) {
              PP[3] = 8;
              for (var AP = 0; RP.length >= AP; ++AP) PP[AP + 10] = RP.charCodeAt(AP)
            }
          }(lP, JP), jG(lP, wP - 8, RP.d()), jG(lP, wP - 4, AP), lP
        }(function(PP) {
          var JP = PP.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(PP);
          for (var RP = new NS(PP.length + (PP.length >>> 1)), AP = 0, fP = function(PP) {
              RP[AP++] = PP
            }, sP = 0; JP > sP; ++sP) {
            if (AP + 5 > RP.length) {
              var SP = new NS(AP + 8 + (JP - sP << 1));
              SP.set(RP), RP = SP
            }
            var GP = PP.charCodeAt(sP);
            128 > GP ? fP(GP) : 2048 > GP ? (fP(192 | GP >>> 6), fP(128 | 63 & GP)) : GP > 55295 && 57344 > GP ? (fP(240 | (GP = 65536 + (1047552 & GP) | 1023 & PP.charCodeAt(++sP)) >>> 18), fP(128 | GP >>> 12 & 63), fP(128 | GP >>> 6 & 63), fP(128 | 63 & GP)) : (fP(224 | GP >>> 12), fP(128 | GP >>> 6 & 63), fP(128 | 63 & GP))
          }
          return JG(RP, 0, AP)
        }(wl(PP))), !0)
      }

      function gl(PP) {
        return jl.apply(this, arguments)
      }

      function jl() {
        return jl = sP((function*(PP) {
          const JP = yield function(PP) {
            return Yf.apply(this, arguments)
          }(wl(PP), xG.DEBUG, {
            rethrow: !0
          });
          return vG(new Uint8Array(yield JP.arrayBuffer()), !0)
        })), jl.apply(this, arguments)
      }
      let vl, yl;
      const zl = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let pl = !1;

      function xl(PP) {
        var JP;
        return lf(PP) && 0 === PP.length ? (vl = null !== (JP = vl) && void 0 !== JP ? JP : Il([]), vl) : Il(PP)
      }

      function Ll(PP) {
        return Hl.apply(this, arguments)
      }

      function Hl() {
        return (Hl = sP((function*(PP) {
          var JP;
          return lf(PP) && 0 === PP.length ? vl || (yl = null !== (JP = yl) && void 0 !== JP ? JP : gl([]).then((PP => (vl = PP, PP))).catch((PP => {
            throw vl = void 0, yl = void 0, PP
          })), yl) : gl(PP)
        }))).apply(this, arguments)
      }

      function Zl(PP) {
        return zl && !pl && function(PP) {
          return 2 === PP.type || 3 === PP.type && (0 === PP.data.source || 8 === PP.data.source)
        }(PP)
      }

      function nl(PP) {
        return {
          event: PP,
          size: XS(PP)
        }
      }

      function Dl(PP, JP) {
        return AP(AP({}, PP), {}, {
          data: JP,
          cv: "2024-10"
        })
      }

      function Tl(PP, JP) {
        return AP(AP({}, PP), {}, {
          cv: "2024-10",
          data: AP(AP({}, PP.data), JP)
        })
      }

      function hl(PP) {
        try {
          if (2 === PP.type) return nl(Dl(PP, Il(PP.data)));
          if (3 === PP.type && 0 === PP.data.source) return nl(Tl(PP, {
            texts: xl(PP.data.texts),
            attributes: xl(PP.data.attributes),
            removes: xl(PP.data.removes),
            adds: xl(PP.data.adds)
          }));
          if (3 === PP.type && 8 === PP.data.source) return nl(Tl(PP, {
            adds: PP.data.adds ? Il(PP.data.adds) : void 0,
            removes: PP.data.removes ? Il(PP.data.removes) : void 0
          }))
        } catch (PP) {
          fl.warn("could not compress event - will use uncompressed event", PP)
        }
        return {
          event: PP,
          size: rS(PP)
        }
      }

      function al() {
        return (al = sP((function*(PP) {
          try {
            if (2 === PP.type) return nl(Dl(PP, yield gl(PP.data)));
            if (3 === PP.type && 0 === PP.data.source) {
              const [JP, RP, AP, fP] = yield Promise.all([Ll(PP.data.texts), Ll(PP.data.attributes), Ll(PP.data.removes), Ll(PP.data.adds)]);
              return nl(Tl(PP, {
                texts: JP,
                attributes: RP,
                removes: AP,
                adds: fP
              }))
            }
            if (3 === PP.type && 8 === PP.data.source) {
              const [JP, RP] = yield Promise.all([PP.data.adds ? gl(PP.data.adds) : void 0, PP.data.removes ? gl(PP.data.removes) : void 0]);
              return nl(Tl(PP, {
                adds: JP,
                removes: RP
              }))
            }
          } catch (JP) {
            return (PP => {
              if (!PP || "object" != typeof PP) return !1;
              const JP = "name" in PP ? String(PP.name) : "";
              return (PP => !(!PP || "object" != typeof PP) && "NotReadableError" === ("name" in PP ? String(PP.name) : ""))(PP) || JP === nf
            })(JP) && (pl = !0), fl.warn("could not compress event asynchronously - trying synchronous compression", JP), hl(PP)
          }
          return {
            event: PP,
            size: rS(PP)
          }
        }))).apply(this, arguments)
      }

      function Yl(PP, JP) {
        return 5 === PP.type && PP.data.tag === JP
      }

      function il(PP) {
        return Yl(PP, "sessionIdle")
      }

      function Wl(PP) {
        return Yl(PP, "$session_ending")
      }

      function ml(PP) {
        return Yl(PP, "$session_starting")
      }
      var Ol = class {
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
          return iG(this._instance.get_property(Qs), this.sessionId)
        }
        get zt() {
          var PP;
          const JP = null === (PP = this.ne) || void 0 === PP ? void 0 : PP.sampleRate;
          return zf(JP) ? JP : null
        }
        get ie() {
          var PP, JP;
          return null !== (PP = null === (JP = this.re) || void 0 === JP ? void 0 : JP.getMinimumDuration(this.sessionId)) && void 0 !== PP ? PP : null
        }
        constructor(PP, JP) {
          this._instance = PP, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (PP, JP, RP) => {
            var AP, fP, sP, SP;
            if (!RP) return;
            if (PP === this.Xt && JP === this.je) return;
            const GP = !RP.noSessionId && (RP.activityTimeout || RP.sessionPastMaximumLength),
              lP = this.Xt,
              wP = this.je;
            var IP;
            if (GP && this.Vt("$session_ending", {
                currentSessionId: lP,
                currentWindowId: wP,
                nextSessionId: PP,
                nextWindowId: JP,
                changeReason: RP,
                lastActivityTimestamp: this.le,
                flushed_size: null === (IP = this.Be) || void 0 === IP ? void 0 : IP.currentTrackedSize(lP)
              }), null === (AP = this._instance.persistence) || void 0 === AP || AP.unregister("$debug_first_full_snapshot_timestamp"), null === (fP = Gl()) || void 0 === fP || null === (sP = fP.resetMaxDepthState) || void 0 === sP || sP.call(fP), this.Vt("$session_id_change", {
                sessionId: PP,
                windowId: JP,
                changeReason: RP
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === PP && this.je === JP)) {
              const JP = this.Xt !== PP && !1 !== this.de;
              this.de = "unknown", this.He(JP)
            }
            GP && this.Vt("$session_starting", {
              previousSessionId: lP,
              previousWindowId: wP,
              nextSessionId: PP,
              nextWindowId: JP,
              changeReason: RP,
              lastActivityTimestamp: this.le
            }), null === (SP = this.re) || void 0 === SP || SP.makeSamplingDecisions(PP)
          }, this.Ue = !1, this.We = () => {
            var PP;
            return (null === (PP = this._instance.persistence) || void 0 === PP ? void 0 : PP.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var PP, JP;
            if (0 === this.Rt.data.length) return null;
            const RP = null === (PP = this.Rt.data[0]) || void 0 === PP ? void 0 : PP.timestamp,
              AP = null === (JP = this.Rt.data[this.Rt.data.length - 1]) || void 0 === JP ? void 0 : JP.timestamp;
            return zf(RP) && zf(AP) ? AP - RP : null
          }, this.Ge = () => {
            var PP, JP;
            const RP = this.ie;
            if (!zf(RP)) return !1;
            if (null === (PP = null === (JP = this._instance.config.session_recording) || void 0 === JP ? void 0 : JP.strictMinimumDuration) || void 0 === PP || !PP) {
              const PP = this.Qe;
              return zf(PP) && PP >= 0 && RP > PP
            }
            if (this.We()) return !1;
            const AP = this.Ve();
            return !!vf(AP) || RP > AP || (null === (fP = this._instance.persistence) || void 0 === fP || fP.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var fP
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
          }, this.Je = null == JP || JP;
          const {
            sessionId: RP,
            windowId: AP,
            sessionStartTimestamp: fP
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = RP, this.je = AP, this._sessionStartTimestamp = fP, this.et = new aS(this._instance), this.Y = new hS(this._instance), this.tt = new YS(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || fl.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new LG(this._instance)
        }
        setDocumentWasEverVisible(PP) {
          PP && (this.Je = !0)
        }
        get ln() {
          var PP, JP, RP, AP, fP, sP, SP, GP, lP;
          const wP = null === (PP = this.ne) || void 0 === PP ? void 0 : PP.masking,
            IP = {
              maskAllInputs: null === (JP = this._instance.config.session_recording) || void 0 === JP ? void 0 : JP.maskAllInputs,
              maskTextSelector: null === (RP = this._instance.config.session_recording) || void 0 === RP ? void 0 : RP.maskTextSelector,
              blockSelector: null === (AP = this._instance.config.session_recording) || void 0 === AP ? void 0 : AP.blockSelector,
              maskAllElementAttributes: null === (fP = this._instance.config.session_recording) || void 0 === fP ? void 0 : fP.maskAllElementAttributes
            },
            gP = null !== (sP = null == IP ? void 0 : IP.maskAllInputs) && void 0 !== sP ? sP : null == wP ? void 0 : wP.maskAllInputs,
            jP = null !== (SP = null == IP ? void 0 : IP.maskTextSelector) && void 0 !== SP ? SP : null == wP ? void 0 : wP.maskTextSelector,
            vP = null !== (GP = null == IP ? void 0 : IP.blockSelector) && void 0 !== GP ? GP : null == wP ? void 0 : wP.blockSelector,
            yP = null !== (lP = null == IP ? void 0 : IP.maskAllElementAttributes) && void 0 !== lP ? lP : null == wP ? void 0 : wP.maskAllElementAttributes;
          return gf(gP) && gf(jP) && gf(vP) && gf(yP) ? void 0 : {
            maskAllInputs: null == gP || gP,
            maskTextSelector: jP,
            blockSelector: vP,
            maskAllElementAttributes: yP
          }
        }
        un() {
          var PP;
          if (this.xe) return;
          const JP = null === (PP = this.ne) || void 0 === PP ? void 0 : PP.masking;
          if (yf(JP)) return;
          const RP = this._instance.config.session_recording,
            AP = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((PP => {
              const AP = null == RP ? void 0 : RP[PP],
                fP = JP[PP];
              return !gf(AP) && AP !== fP
            }));
          0 !== AP.length && (this.xe = !0, fl.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + AP.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == RP ? void 0 : RP.maskAllInputs,
              maskTextSelector: null == RP ? void 0 : RP.maskTextSelector,
              blockSelector: null == RP ? void 0 : RP.blockSelector,
              maskAllElementAttributes: null == RP ? void 0 : RP.maskAllElementAttributes
            },
            project: JP
          }))
        }
        get cn() {
          var PP;
          return Lf(null === (PP = this._instance.config.session_recording.canvasCapture) || void 0 === PP ? void 0 : PP.resolutionScale, .1, 1, Xf("canvas recording resolution scale"), 1)
        }
        get dn() {
          var PP, JP, RP, AP, fP, sP, SP;
          const GP = this._instance.config.session_recording.captureCanvas,
            lP = null === (PP = this.ne) || void 0 === PP ? void 0 : PP.canvasRecording,
            wP = null !== (JP = null !== (RP = null == GP ? void 0 : GP.recordCanvas) && void 0 !== RP ? RP : null == lP ? void 0 : lP.enabled) && void 0 !== JP && JP,
            IP = null !== (AP = null !== (fP = null == GP ? void 0 : GP.canvasFps) && void 0 !== fP ? fP : null == lP ? void 0 : lP.fps) && void 0 !== AP ? AP : 4;
          let gP = null !== (sP = null !== (SP = null == GP ? void 0 : GP.canvasQuality) && void 0 !== SP ? SP : null == lP ? void 0 : lP.quality) && void 0 !== sP ? sP : .4;
          if ("string" == typeof gP) {
            const PP = parseFloat(gP);
            gP = isNaN(PP) ? .4 : PP
          }
          return {
            enabled: wP,
            fps: Lf(IP, 0, 12, Xf("canvas recording fps"), 4),
            quality: Lf(gP, 0, 1, Xf("canvas recording quality"), .4)
          }
        }
        get hn() {
          var PP;
          const JP = !!(null === (PP = this.ne) || void 0 === PP ? void 0 : PP.consoleLogRecordingEnabled),
            RP = this._instance.config.enable_recording_console_log;
          return null != RP ? RP : JP
        }
        get pg() {
          var PP, JP, RP;
          const AP = null === (PP = this.ne) || void 0 === PP ? void 0 : PP.networkPayloadCapture,
            fP = {
              recordHeaders: null === (JP = this._instance.config.session_recording) || void 0 === JP ? void 0 : JP.recordHeaders,
              recordBody: null === (RP = this._instance.config.session_recording) || void 0 === RP ? void 0 : RP.recordBody
            },
            sP = (null == fP ? void 0 : fP.recordHeaders) || (null == AP ? void 0 : AP.recordHeaders),
            SP = (null == fP ? void 0 : fP.recordBody) || (null == AP ? void 0 : AP.recordBody),
            GP = Al(this._instance.config.capture_performance),
            lP = Al(null == AP ? void 0 : AP.capturePerformance),
            wP = !!(pf(GP) ? GP : lP);
          return sP || SP || wP ? {
            recordHeaders: sP,
            recordBody: SP,
            recordPerformance: wP
          } : void 0
        }
        vn() {
          var PP, JP;
          const RP = [],
            fP = null === (PP = ff.__PosthogExtensions__) || void 0 === PP || null === (PP = PP.rrwebPlugins) || void 0 === PP ? void 0 : PP.getRecordConsolePlugin;
          fP && this.hn && RP.push(fP());
          const sP = null === (JP = ff.__PosthogExtensions__) || void 0 === JP || null === (JP = JP.rrwebPlugins) || void 0 === JP ? void 0 : JP.getRecordNetworkPlugin;
          if (this.pg && wf(sP))
            if (!Ff.includes(Rf.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const PP = wf(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              RP.push(sP(AP(AP({}, ((PP, JP, RP) => {
                const fP = {
                    payloadSizeLimitBytes: Rs.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...Rs.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...JP.payloadHostDenyList || [], ...Rs.payloadHostDenyList]
                  },
                  sP = !1 !== PP.session_recording.recordHeaders && JP.recordHeaders,
                  SP = !1 !== PP.session_recording.recordBody && JP.recordBody,
                  GP = !1 !== PP.capture_performance && JP.recordPerformance,
                  lP = (PP => {
                    const JP = Ps(PP);
                    return PP => ((null == PP ? void 0 : PP.requestBody) && (PP.requestBody = ls(PP.requestBody, PP.requestHeaders, JP, "Request")), (null == PP ? void 0 : PP.responseBody) && (PP.responseBody = ls(PP.responseBody, PP.responseHeaders, JP, "Response")), PP)
                  })(fP),
                  wP = JP => {
                    return lP(((PP, JP, RP) => {
                      var AP;
                      if (null == RP ? void 0 : RP(PP.name)) return;
                      const fP = kf(PP.name);
                      let sP = 0 === JP.indexOf("http") ? null === (AP = kf(JP)) || void 0 === AP ? void 0 : AP.pathname : JP;
                      "/" === sP && (sP = "");
                      const SP = null == fP ? void 0 : fP.pathname.replace(sP || "", "");
                      return fP && SP && Gs.some((PP => 0 === SP.indexOf(PP))) ? void 0 : PP
                    })((Ss((AP = JP).requestHeaders), Ss(AP.responseHeaders), AP), PP.api_host, RP));
                    var AP
                  },
                  IP = wf(PP.session_recording.maskNetworkRequestFn);
                return IP && wf(PP.session_recording.maskCapturedNetworkRequestFn) ? rf.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : IP && (PP.session_recording.maskCapturedNetworkRequestFn = JP => {
                  const RP = PP.session_recording.maskNetworkRequestFn({
                    url: JP.name
                  });
                  return !RP && JP.isInitial ? RP : AP(AP({}, JP), {}, {
                    name: null == RP ? void 0 : RP.url
                  })
                }), fP.maskRequestFn = wf(PP.session_recording.maskCapturedNetworkRequestFn) ? JP => {
                  var RP, AP;
                  const fP = wP(JP);
                  if (!fP) return;
                  const sP = fP.isInitial ? {
                      name: "",
                      entryType: fP.entryType,
                      startTime: fP.startTime,
                      duration: fP.duration,
                      endTime: fP.endTime,
                      timeOrigin: fP.timeOrigin,
                      timestamp: fP.timestamp,
                      isInitial: !0
                    } : void 0,
                    SP = null === (RP = (AP = PP.session_recording).maskCapturedNetworkRequestFn) || void 0 === RP ? void 0 : RP.call(AP, fP);
                  return yf(SP) && sP ? (Is.add(sP), sP) : null != SP ? SP : void 0
                } : PP => function(PP) {
                  if (!gf(PP)) return PP.requestBody = ws(PP.requestBody, "Request"), PP.responseBody = ws(PP.responseBody, "Response"), PP
                }(wP(PP)), AP(AP(AP({}, Rs), fP), {}, {
                  recordHeaders: sP,
                  recordBody: SP,
                  recordPerformance: GP,
                  recordInitialRequests: GP,
                  streamNetworkBody: !0 === PP.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.pg, PP)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else fl.info("NetworkCapture not started because we are on localhost.");
          return RP
        }
        pn(PP) {
          return this._instance.config.disable_capture_url_hashes ? Zf(PP) : PP
        }
        mn(PP) {
          const JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? Zf(PP) : this.pn(PP),
            RP = this._instance.config.mask_personal_data_properties ? [...OG, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(PP, JP) {
            if (!PP || !JP || !JP.length) return PP;
            const RP = PP.split("#"),
              AP = RP[1],
              fP = (RP[0] || "").split("?"),
              sP = fP[1],
              SP = fP[0],
              GP = (sP || "").split("&"),
              lP = [];
            for (let IP = 0; GP.length > IP; IP++) {
              const PP = GP[IP].split("=");
              lf(PP) && (JP.includes(PP[0]) ? lP.push(PP[0] + "=<masked>") : lP.push(GP[IP]))
            }
            let wP = SP;
            return null != sP && (wP += "?" + lP.join("&")), null != AP && (wP += "#" + AP), wP
          }(JP, RP))
        }
        gn(PP) {
          const JP = this._instance.config.session_recording;
          if (JP.maskCapturedNetworkRequestFn) {
            var RP;
            const AP = JP.maskCapturedNetworkRequestFn({
              name: PP
            });
            return null !== (RP = null == AP ? void 0 : AP.name) && void 0 !== RP ? RP : null == AP ? void 0 : AP.url
          }
          if (JP.maskNetworkRequestFn) {
            const RP = JP.maskNetworkRequestFn({
              url: PP
            });
            return null == RP ? void 0 : RP.url
          }
          return PP
        }
        yn(PP) {
          try {
            return PP.rrwebMethod(), !0
          } catch (JP) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: PP.enqueuedAt || Date.now(),
              attempt: PP.attempt + 1,
              rrwebMethod: PP.rrwebMethod
            }) : fl.warn("could not emit queued rrweb event.", JP, PP), !1
          }
        }
        Vt(PP, JP) {
          return this.yn(Sl((() => ll().addCustomEvent(PP, JP))))
        }
        bn() {
          var PP;
          return this.ae && !0 === (null === (PP = this._instance.config.session_recording) || void 0 === PP ? void 0 : PP.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(PP) {
          if (!this.bn()) return !1;
          try {
            const JP = ll();
            return !!JP && (JP.addCustomEvent("$json_ld", PP), this.bn())
          } catch (PP) {
            return !1
          }
        }
        kn() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var JP;
            return null === (JP = this._n) || void 0 === JP ? void 0 : JP.scan(PP)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !uA) return;
            const PP = new URL(uA.location.href),
              JP = this.mn(PP.origin + PP.pathname + PP.search);
            this.xn !== JP && (this.xn = JP, this.Vt("$url_changed", {
              href: JP
            }))
          } catch (PP) {}
        }
        Cn() {
          if (this.ce.length) {
            const PP = [...this.ce];
            this.ce = [], PP.forEach((PP => {
              Date.now() - PP.enqueuedAt > 2e3 || this.yn(PP)
            }))
          }
        }
        jt() {
          return this.yn(Sl((() => ll().takeFullSnapshot())))
        }
        get In() {
          var PP, JP, RP;
          if ((null === (PP = this.re) || void 0 === PP ? void 0 : PP.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var AP;
            const PP = null === (AP = this._instance.config.session_recording) || void 0 === AP ? void 0 : AP.trigger_pending_buffer_interval_millis;
            return zf(PP) && Number.isFinite(PP) && PP >= 1e3 && 36e5 >= PP ? PP : 6e4
          }
          return null !== (JP = null === (RP = this._instance.config.session_recording) || void 0 === RP ? void 0 : RP.full_snapshot_interval_millis) && void 0 !== JP ? JP : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const PP = this.In;
          PP && (this.Tn = setInterval((() => {
            this.jt()
          }), PP))
        }
        Bt(PP) {
          "event" === PP && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var PP;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (PP = this._n) || void 0 === PP || PP.scan(), clearInterval(this.Tn), fl.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var PP;
          this.Y.urlBlocked && (null === (PP = this._n) || void 0 === PP || PP.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), fl.info("recording resumed"))
        }
        $n(PP, JP) {
          var RP;
          if ("event" === PP && this.Rn(), !this.ue && (null === (RP = this.re) || void 0 === RP ? void 0 : RP.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var AP, fP;
              const RP = "url" === PP ? Cs : Ms;
              null === (AP = this._instance.persistence) || void 0 === AP || AP.register({
                [RP]: this.sessionId
              }), null === (fP = this.re) || void 0 === fP || fP.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(PP + "_trigger_matched", {
                ["url" === PP ? "matchedUrl" : "matchedEvent"]: JP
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
          const PP = this._instance.get_property("$session_recording_remote_config");
          if (!PP) return;
          let JP;
          try {
            JP = If(PP) ? PP : JSON.parse(PP)
          } catch (PP) {
            return void fl.warn("persisted remote config for session recording is invalid and will be ignored", PP)
          }
          if (!this.isStarted && !this.Ue) {
            var RP;
            const AP = null !== (RP = JP.cache_timestamp) && void 0 !== RP ? RP : Date.now();
            if (Date.now() - AP > 36e5) return void fl.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: AP,
              persistedConfig: PP
            })
          }
          return JP
        }
        On(PP, JP, RP) {
          this._instance.get_property(PP) && (JP(), RP())
        }
        start(PP) {
          var JP, RP;
          const AP = this.ne;
          if (!AP) return void fl.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const PP = !1 !== this.de && !this.we;
            this.Ke(PP ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = PP, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: fP,
            windowId: sP,
            sessionStartTimestamp: SP
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = fP, this.je = sP, this._sessionStartTimestamp = SP, this.Ln(), null === (JP = this._instance.persistence) || void 0 === JP || JP.unregister("$debug_first_full_snapshot_timestamp"), (null == AP ? void 0 : AP.endpoint) && (this.oe = null == AP ? void 0 : AP.endpoint), this.re = 2 === (null == AP ? void 0 : AP.version) && (null == AP ? void 0 : AP.triggerGroups) && AP.triggerGroups.length > 0 ? new mG(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new WG(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(AP), null === (RP = this.Wt) || void 0 === RP || RP.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((PP, JP) => this.$n(PP, JP))), this.On(es, (() => {
            this.overrideSampling()
          }), (() => {
            var PP;
            return null === (PP = this._instance.persistence) || void 0 === PP ? void 0 : PP.unregister(es)
          })), this.On(ds, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var PP;
            return null === (PP = this._instance.persistence) || void 0 === PP ? void 0 : PP.unregister(ds)
          })), this.On(Bs, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var PP;
            return null === (PP = this._instance.persistence) || void 0 === PP ? void 0 : PP.unregister(Bs)
          })), this.On(Ks, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var PP;
            return null === (PP = this._instance.persistence) || void 0 === PP ? void 0 : PP.unregister(Ks)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (Nf(uA, "beforeunload", this.Ze), Nf(uA, "pagehide", this.en), Nf(uA, "offline", this.nn), Nf(uA, "online", this.rn), Nf(Jf, "visibilitychange", this.sn), !this.De && wf(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && wf(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((PP, JP, RP) => {
              var AP;
              null === (AP = this.Ne) || void 0 === AP || AP.call(this), this.Ne = void 0, this.qe(PP, JP, RP)
            }))
          })) : wf(this.Yt.on) || fl.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), yf(this.Le) && (this.Le = this._instance.on("eventCaptured", (PP => {
            try {
              if ("$pageview" === PP.event) {
                const JP = (null == PP ? void 0 : PP.properties.$current_url) ? this.mn(PP.properties.$current_url) : "";
                if (!JP) return;
                this.Vt("$pageview", {
                  href: JP
                })
              }
            } catch (PP) {
              fl.error("Could not add $pageview to rrweb session", PP)
            }
          }))), "active" === this.status && this.qt(PP || "recording_initialized"))
        }
        Fn() {
          var PP, JP, RP, AP, fP, sP;
          null == uA || uA.removeEventListener("beforeunload", this.Ze), null == uA || uA.removeEventListener("pagehide", this.en), null == uA || uA.removeEventListener("offline", this.nn), null == uA || uA.removeEventListener("online", this.rn), null == Jf || Jf.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (PP = this.Le) || void 0 === PP || PP.call(this), this.Le = void 0, null === (JP = this.Wt) || void 0 === JP || JP.call(this), this.Wt = void 0, null === (RP = this.De) || void 0 === RP || RP.call(this), this.De = void 0, null === (AP = this.Fe) || void 0 === AP || AP.call(this), this.Fe = void 0, null === (fP = this.Ne) || void 0 === fP || fP.call(this), this.Ne = void 0, null === (sP = this.re) || void 0 === sP || sP.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var PP, JP;
          null === (PP = this.Bn) || void 0 === PP || PP.stop(), this.ce = [], null === (JP = this._n) || void 0 === JP || JP.stop(), this._n = void 0, this.ae = !1;
          try {
            var RP;
            null === (RP = this.se) || void 0 === RP || RP.call(this)
          } catch (PP) {
            fl.warn("could not stop rrweb", PP)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const PP = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            PP === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), fl.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), fl.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), fl.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(PP) {
          this.Ue = !0, this.le = Date.now();
          try {
            var JP, RP;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (JP = Gl()) || void 0 === JP || null === (RP = JP.resetSnapshotCostState) || void 0 === RP || RP.call(JP), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(PP ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(PP) {
          let {
            preserveLogDedup: JP = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !gf(PP), this.Hn = PP, gf(PP)) return void(JP || (this.Vn = void 0));
          if (this.Ue) return;
          const RP = `${this.sessionId}:${PP}`;
          RP !== this.Vn && (this.Vn = RP, fl.info(`holding buffer: ${PP}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: PP = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, PP && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), fl.info("discarded")
        }
        Qn(PP, JP, RP, AP, fP) {
          if (-1 === RP) return this.me += 1, void fl.warn("could not stringify event - dropping it to keep the rest of the recording");
          const sP = {
            $snapshot_bytes: RP,
            $snapshot_data: JP,
            $session_id: AP,
            $window_id: fP
          };
          "disabled" !== this.status ? (this.Zn(PP, AP), this.Jn(sP)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (PP) {
            this.Se || (this.Se = !0, fl.error("could not track full snapshot cost", PP))
          }
        }
        Xn() {
          var PP, JP;
          const RP = null === (PP = Gl()) || void 0 === PP || null === (JP = PP.getLastSnapshotCost) || void 0 === JP ? void 0 : JP.call(PP);
          RP && RP !== this.Wn && (this.Wn = RP, 500 > RP.durationMs || fl.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(RP.durationMs),
            stylesheetMs: Math.round(RP.stylesheetMs),
            nodeCount: RP.nodeCount,
            cssRuleCount: RP.cssRuleCount,
            nonDeferrableCssRuleCount: RP.nonDeferrableCssRuleCount,
            deferredStylesheetCount: RP.deferredStylesheetCount
          }))
        }
        Zn(PP, JP) {
          2 !== PP.type ? 3 === PP.type && (gf(this.Te) || this.Te === JP || this.Re === JP || (this.Re = JP, fl.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: JP
          }), this.jt())) : this.Te = JP
        }
        Yn(PP) {
          PP.counted && PP.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), PP.counted = !1, this.Ae = this.Ae.filter((JP => JP !== PP))
        }
        ti(PP, JP, RP) {
          PP.processed || PP.generation !== this.Oe || (PP.processed = !0, this.Qn(PP.event, JP, RP, PP.targetSessionId, PP.targetWindowId))
        }
        ei(PP) {
          try {
            let JP, RP = PP.event;
            if (PP.compressionEnabled) try {
              ({
                event: RP,
                size: JP
              } = hl(PP.event))
            } catch (PP) {
              fl.warn("could not process queued compression event - will use uncompressed event", PP)
            }
            gf(JP) && (JP = rS(PP.event));
            try {
              this.ti(PP, RP, JP)
            } catch (PP) {
              fl.warn("could not capture queued compression event", PP)
            }
          } finally {
            this.Yn(PP)
          }
        }
        Xe() {
          [...this.Ae].forEach((PP => {
            try {
              this.ei(PP)
            } catch (PP) {
              fl.warn("could not drain queued compression event", PP)
            }
          }))
        }
        ni(PP, JP, RP, AP) {
          var fP = this;
          const SP = {
            event: PP,
            compressionEnabled: JP,
            targetSessionId: RP,
            targetWindowId: AP,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(SP), this.$e += 1;
          const GP = (lP = sP((function*() {
            try {
              if (SP.processed) return;
              let RP, AP;
              try {
                const fP = JP ? Zl(PP) ? yield function(PP) {
                  return al.apply(this, arguments)
                }(PP): hl(PP): {
                  event: PP,
                  size: rS(PP)
                };
                RP = fP.event, AP = fP.size
              } catch (JP) {
                fl.warn("could not process queued compression event - will use uncompressed event", JP), RP = PP, AP = rS(PP)
              }
              fP.ti(SP, RP, AP)
            } finally {
              fP.Yn(SP)
            }
          })), function() {
            return lP.apply(this, arguments)
          });
          var lP;
          this.jn = this.jn ? this.jn.catch((() => {})).then(GP) : GP()
        }
        onRRwebEmit(PP) {
          var JP, RP, AP, fP, sP, SP, GP, lP, wP, IP, gP, jP;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !PP || !If(PP)) return;
          if (4 === PP.type) {
            const JP = this.mn(PP.data.href);
            if (this.xn = JP, !JP) return;
            PP.data.href = JP
          } else this.Sn();
          if (null === (JP = this.re) || void 0 === JP || JP.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((PP, JP) => this.$n(PP, JP))), this.Y.urlBlocked && (5 !== (IP = PP).type || "recording paused" !== IP.data.tag)) return;
          2 === PP.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (gP = this.Bn) || void 0 === gP || gP.reset(), null === (jP = this._instance.persistence) || void 0 === jP || jP.register_once({
            $debug_first_full_snapshot_timestamp: PP.timestamp
          }, void 0));
          const vP = 2 === PP.type && (null === (RP = this.re) || void 0 === RP ? void 0 : RP.hasPendingTriggers(this.sessionId));
          vP && this.ii();
          const yP = this.Bn ? this.Bn.throttleMutations(PP) : PP;
          if (!yP) return void(!0 === this.de && this.he++);
          const zP = function(PP) {
              const JP = PP;
              if (JP && If(JP) && 6 === JP.type && If(JP.data) && "rrweb/console@1" === JP.data.plugin) {
                JP.data.payload.payload.length > 10 && (JP.data.payload.payload = JP.data.payload.payload.slice(0, 10), JP.data.payload.payload.push("...[truncated]"));
                const RP = [];
                for (let PP = 0; JP.data.payload.payload.length > PP; PP++) RP.push(JP.data.payload.payload[PP] && JP.data.payload.payload[PP].length > 2e3 ? JP.data.payload.payload[PP].slice(0, 2e3) + "...[truncated]" : JP.data.payload.payload[PP]);
                return JP.data.payload.payload = RP, PP
              }
              return PP
            }(yP),
            pP = function(PP) {
              return Wl(PP) ? PP.data.payload : null
            }(zP),
            xP = function(PP) {
              return ml(PP) ? PP.data.payload : null
            }(zP),
            LP = function(PP) {
              return il(PP) ? PP.data.payload : null
            }(zP);
          pP || xP ? (null == pP ? void 0 : pP.lastActivityTimestamp) && (zP.timestamp = pP.lastActivityTimestamp) : (null == LP ? void 0 : LP.sessionId) || this.ri(zP);
          const HP = null !== (AP = null !== (fP = null !== (sP = null == pP ? void 0 : pP.currentSessionId) && void 0 !== sP ? sP : null == xP ? void 0 : xP.nextSessionId) && void 0 !== fP ? fP : null == LP ? void 0 : LP.sessionId) && void 0 !== AP ? AP : this.Xt,
            ZP = null !== (SP = null !== (GP = null !== (lP = null == pP ? void 0 : pP.currentWindowId) && void 0 !== lP ? lP : null == xP ? void 0 : xP.nextWindowId) && void 0 !== GP ? GP : null == LP ? void 0 : LP.windowId) && void 0 !== SP ? SP : this.je;
          if (!0 === this.de && ! function(PP) {
              return il(PP) || Wl(PP) || ml(PP)
            }(zP)) return void(function(PP) {
            return 2 === PP.type || 4 === PP.type || 3 === PP.type && 9 !== PP.data.source
          }(zP) && this.he++);
          2 === zP.type && (this.he = 0), LP && (zP.timestamp = LP.lastActivityTimestamp + LP.threshold);
          const nP = this.ae;
          this.ae = !0, vP ? this.kn(!0) : nP || this.kn();
          const DP = null === (wP = this._instance.config.session_recording.compress_events) || void 0 === wP || wP;
          if (5 === zP.type && "$json_ld" === zP.data.tag) {
            let JP;
            try {
              JP = uA ? this.mn(uA.location.href) : void 0
            } catch (PP) {}
            zP.data.href = JP
          }
          if (this.$e > 0 || DP && Zl(zP)) return void this.ni(zP, DP, HP, ZP);
          const {
            event: TP,
            size: hP
          } = DP ? hl(zP) : {
            event: zP,
            size: rS(zP)
          };
          this.Qn(zP, TP, hP, HP, ZP)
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
          }) : GS
        }
        log(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var RP;
          null === (RP = this._instance.sessionRecording) || void 0 === RP || RP.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: JP,
                trace: [],
                payload: [JSON.stringify(PP)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var PP;
          null === (PP = this._instance.persistence) || void 0 === PP || PP.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(PP) {
          this.$n(PP), this.Rn()
        }
        oi() {
          try {
            var PP;
            const JP = null == uA || null === (PP = uA.location) || void 0 === PP ? void 0 : PP.href;
            if (!JP) return;
            const RP = this.mn(JP);
            if (!RP) return;
            return new URL(RP).hostname || void 0
          } catch (PP) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((PP => 5 === (null == PP ? void 0 : PP.type) && !Wl(PP) && !ml(PP)))
        }
        li() {
          var PP, JP;
          return null !== (PP = null === (JP = this.re) || void 0 === JP ? void 0 : JP.getPendingTriggerConditions(this.sessionId)) && void 0 !== PP ? PP : []
        }
        ui(PP) {
          if ("buffering" !== PP) return gf(this.ci) || this._instance.register_for_session({
            [PS]: []
          }), void(this.ci = void 0);
          const JP = this.li();
          if (0 === JP.length) return gf(this.ci) || this._instance.register_for_session({
            [PS]: []
          }), void(this.ci = void 0);
          const RP = JP.join(", "),
            AP = `${this.sessionId}:${RP}`;
          AP !== this.ci && (this.ci = AP, this._instance.register_for_session({
            [PS]: JP
          }), fl.info(`buffering: ${RP}`))
        }
        di() {
          var PP;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (PP = this._instance.persistence) || void 0 === PP ? void 0 : PP.hi) && pG.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, pG.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const PP = pG.Dt(this.an);
          pG.Pt(this.an), If(PP) && lf(PP.data) && 0 !== PP.data.length && lf(PP.sizes) && PP.sizes.length === PP.data.length && zf(PP.size) && PP.sessionId === this.Xt && PP.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = PP))
        }
        Ye() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var JP;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (PP && this.fi(), this.Rt);
          const RP = this.Rt;
          null === (JP = this.re) || void 0 === JP || JP.ensureSamplingDecision(this.sessionId);
          const fP = this.Ge(),
            sP = this.status;
          if (this.ui(sP), "buffering" === sP || "paused" === sP || "disabled" === sP || fP) return !PP || "active" !== sP && "sampled" !== sP || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== RP) return this.Rt;
          if (RP.data.length > 0) {
            var SP;
            const PP = this.oi();
            oS(RP).forEach((JP => {
              try {
                var RP;
                null === (RP = this.Be) || void 0 === RP || RP.trackSize(JP.sessionId, JP.size), this.mi(AP(AP(AP(AP({
                  $snapshot_bytes: JP.size,
                  $snapshot_data: JP.data,
                  $session_id: JP.sessionId,
                  $window_id: JP.windowId,
                  $lib: xG.LIB_NAME,
                  $lib_version: xG.LIB_VERSION,
                  $snapshot_host: PP
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (PP) {
                fl.warn("could not capture snapshot chunk - skipping it", PP)
              }
            })), gf(this.pi) || (pG.Pt(this.an), this.pi = void 0), null === (SP = this.re) || void 0 === SP || SP.onFlushComplete()
          }
          return this.tn()
        }
        Jn(PP) {
          var JP;
          const RP = 2 + ((null === (JP = this.Rt) || void 0 === JP ? void 0 : JP.data.length) || 0),
            AP = PP.$session_id,
            fP = this.Rt.sessionId !== AP;
          if (fP || !0 !== this.de && !this.ge && this.Rt.size + PP.$snapshot_bytes + RP > 943718.4) {
            const JP = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== JP) return;
            fP && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = AP, this.Rt.windowId = PP.$window_id
          }
          this.ge && (this.be || this.Rt.size + PP.$snapshot_bytes + RP > 943718.4) ? this.be = !0 : (this.Rt.size += PP.$snapshot_bytes, this.Rt.data.push(PP.$snapshot_data), this.Rt.sizes.push(PP.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(PP) {
          this._instance.capture("$snapshot", PP, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var PP, JP;
          const RP = null === (PP = this.Rt) || void 0 === PP ? void 0 : PP.data[(null === (JP = this.Rt) || void 0 === JP ? void 0 : JP.data.length) - 1];
          return RP ? RP.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let PP = -1;
          for (let JP = this.Rt.data.length - 1; JP >= 0; JP--)
            if (4 === this.Rt.data[JP].type) {
              PP = JP;
              break
            } return 0 > PP ? this.tn() : (this.Rt.data = this.Rt.data.slice(PP), this.Rt.sizes = this.Rt.sizes.slice(PP), this.Rt.size = this.Rt.sizes.reduce(((PP, JP) => PP + JP), 0), this.Rt)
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
        qt(PP, JP) {
          this._instance.register_for_session({
            [SS]: PP
          }), fl.info(PP.replace("_", " "), JP), "session_id_changed" !== PP && this.Vt("$recording_started", AP({
            reason: PP
          }, JP))
        }
        gi(PP) {
          var JP;
          return 3 === PP.type && -1 !== sl.indexOf(null === (JP = PP.data) || void 0 === JP ? void 0 : JP.source)
        }
        ri(PP) {
          const JP = this.gi(PP);
          JP || !0 === this.de || PP.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: PP.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: RP,
            sessionId: AP
          } = this.Yt.checkAndGetSessionAndWindowId(!JP, PP.timestamp);
          let fP = !1;
          if (JP && (this.le = PP.timestamp, this.de)) {
            const JP = "unknown" === this.de;
            this.de = !1, JP || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: PP.type
            }), fP = !0)
          }
          const sP = this.Xt !== AP,
            SP = this.je !== RP;
          if (this.je = RP, this.Xt = AP, sP || SP) {
            const PP = sP && !1 !== this.de;
            PP && (this.de = "unknown"), this.He(PP)
          } else if (JP && this.Rn(), fP) {
            var GP;
            const PP = ["sampled", "active"].includes(this.status) || (null === (GP = this.re) || void 0 === GP ? void 0 : GP.hasPendingTriggers(this.sessionId));
            this.he > 0 && PP && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var PP;
          null === (PP = this.re) || void 0 === PP || PP.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var PP;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (PP = this.Be) || void 0 === PP ? void 0 : PP.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [fS]: this.yi,
            [sS]: this._e
          }
        }
        get yi() {
          var PP, JP, RP;
          return !!this.se && (null === (PP = null === (JP = ll()) || void 0 === JP || null === (RP = JP.isRecording) || void 0 === RP ? void 0 : RP.call(JP)) || void 0 === PP || PP)
        }
        Dn() {
          var PP;
          if (this.se) return;
          this._e = !0;
          const JP = {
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
            RP = this._instance.config.session_recording;
          for (const [IP, gP] of Object.entries(RP || {}))
            if (IP in JP)
              if ("maskInputOptions" === IP) JP.maskInputOptions = AP({
                password: !0
              }, gP);
              else if ("sampling" === IP) {
            const PP = null != gP ? gP : {},
              RP = {};
            gf(PP.mousemove) || (RP.mousemove = PP.mousemove), gf(PP.mouseInteraction) || (RP.mouseInteraction = PP.mouseInteraction), JP.sampling = RP
          } else JP[IP] = gP;
          var fP, sP, SP, GP;
          !0 === (null == RP ? void 0 : RP.captureJsonLd) && !0 !== JP.slimDOMOptions && "all" !== JP.slimDOMOptions && (JP.slimDOMOptions = AP(AP({}, JP.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (JP.recordCanvas = !0, JP.sampling = AP(AP({}, JP.sampling), {}, {
            canvas: this.dn.fps
          }), JP.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, JP.canvasResolutionScale = this.cn, JP.canvasMasking = {
            configured: () => {
              var PP;
              return wf(null === (PP = this._instance.config.session_recording) || void 0 === PP || null === (PP = PP.canvasCapture) || void 0 === PP ? void 0 : PP.maskRegionsFn)
            },
            regionsFn: PP => {
              var JP;
              const RP = null === (JP = this._instance.config.session_recording) || void 0 === JP || null === (JP = JP.canvasCapture) || void 0 === JP ? void 0 : JP.maskRegionsFn;
              if (wf(RP)) try {
                var AP;
                return null !== (AP = RP(PP)) && void 0 !== AP ? AP : null
              } catch (PP) {
                return this.Ie || (this.Ie = !0, fl.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", PP)), null
              }
            }
          }), this.ln && (JP.maskAllInputs = null === (fP = this.ln.maskAllInputs) || void 0 === fP || fP, JP.maskTextSelector = null !== (sP = this.ln.maskTextSelector) && void 0 !== sP ? sP : void 0, JP.blockSelector = null !== (SP = this.ln.blockSelector) && void 0 !== SP ? SP : void 0, JP.maskAllElementAttributes = null !== (GP = this.ln.maskAllElementAttributes) && void 0 !== GP && GP), JP.maskAllElementAttributes && JP.maskAttributeFn && (JP.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, fl.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const lP = ll();
          if (!lP) return void fl.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (PP = this.Bn) && void 0 !== PP ? PP : new yG(lP, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (PP, JP) => {
              const RP = `Too many mutations on node '${PP}'. Rate limiting. This could be due to SVG animations or something similar`;
              fl.info(RP, {
                node: JP
              }), this.log("[SessionRecording] " + RP, "warn")
            },
            onDroppedAttributeMutations: PP => this.fe += PP,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: PP => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += PP
            },
            requestFullSnapshot: () => this.jt()
          });
          const wP = this.vn();
          if (this.se = lP(AP(AP({
              emit: PP => {
                this.onRRwebEmit(PP)
              },
              plugins: wP,
              errorHandler: (PP, JP) => "rrweb" === JP && (this.Me || (this.Me = !0, fl.error("rrweb internal error - recording will continue but may be incomplete", PP)), !0)
            }, JP), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void fl.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == RP ? void 0 : RP.captureJsonLd) && Jf && (null == uA ? void 0 : uA.MutationObserver) && !this._n && (this._n = function(PP, JP, RP) {
            const AP = new WeakMap,
              fP = RP.getCaptureState || (() => !0);
            let sP = rG;
            const SP = function(PP, JP) {
                const RP = JP.attributeFilter;
                return JP.maskAllElementAttributes || JP.maskAttributeFn || (null == RP ? void 0 : RP.length) && !RP.includes("id") ? NG : RP => {
                  const AP = PP.getElementById(RP);
                  return !!AP && "SCRIPT" !== AP.nodeName && (!JP.isRecordedElement || JP.isRecordedElement(AP)) && !Jl(AP, JP.blockClass, JP.blockSelector)
                }
              }(PP, RP),
              GP = JP => {
                try {
                  const GP = fP();
                  if (!sP || !1 === GP || !JP.isConnected || JP.ownerDocument !== PP || function(PP, JP) {
                      return Jl(PP, JP.blockClass, JP.blockSelector) || Jl(PP, JP.maskTextClass, JP.maskTextSelector)
                    }(JP, RP)) return;
                  const lP = function(PP) {
                    let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NG,
                      RP = arguments.length > 2 ? arguments[2] : void 0;
                    if (!PP || PP.length > rG) return null;
                    try {
                      const AP = JSON.parse(PP),
                        fP = {
                          maskUrl: RP,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        sP = lf(AP) ? AP.map((PP => EG(PP, JP, fP))) : EG(AP, JP, fP);
                      if (fP.exceeded || vf(sP) || lf(sP) && (!sP.length || sP.some(vf))) return null;
                      const SP = JSON.stringify(sP);
                      return SP.length > 2e4 ? null : [sP, SP]
                    } catch (PP) {
                      return null
                    }
                  }(JP.text, SP, RP.maskUrl);
                  if (!lP) return void AP.delete(JP);
                  const [wP, IP] = lP;
                  if (vf(GP)) return void AP.set(JP, IP);
                  if (AP.get(JP) !== IP) {
                    if (IP.length > sP) return void(sP = 0);
                    RP.emit(wP) && (AP.set(JP, IP), sP -= IP.length)
                  }
                } catch (PP) {
                  return
                }
              };
            try {
              const RP = new JP((PP => {
                try {
                  if (!sP || !1 === fP()) return;
                  const JP = PP => {
                    for (const JP of Rl(PP)) GP(JP)
                  };
                  for (const RP of PP)
                    if ("childList" === RP.type) uG(RP.target) && GP(RP.target), RP.addedNodes.forEach(JP);
                    else if ("characterData" === RP.type) {
                    const PP = RP.target.parentNode;
                    PP && uG(PP) && GP(PP)
                  } else "attributes" === RP.type && uG(RP.target) && GP(RP.target)
                } catch (PP) {
                  return
                }
              }));
              return RP.observe(PP, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let JP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  sP && !1 !== fP() && Rl(PP.documentElement).forEach((PP => {
                    JP && AP.delete(PP), GP(PP)
                  }))
                },
                stop: () => RP.disconnect()
              }
            } catch (PP) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(Jf, uA.MutationObserver, {
            maskUrl: PP => this.mn(PP),
            attributeFilter: JP.attributeFilter,
            blockClass: JP.blockClass,
            blockSelector: JP.blockSelector,
            isRecordedElement: PP => lP.mirror.getId(PP) > 0,
            maskAllElementAttributes: JP.maskAllElementAttributes,
            maskAttributeFn: JP.maskAttributeFn,
            maskTextClass: JP.maskTextClass,
            maskTextSelector: JP.maskTextSelector,
            getCaptureState: () => {
              var PP;
              return !0 !== (null === (PP = this._instance.config.session_recording) || void 0 === PP ? void 0 : PP.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: PP => this.wn(PP)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = pf(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: JP,
            activePlugins: wP.map((PP => null == PP ? void 0 : PP.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(PP, JP) {
          return this.Vt(PP, JP)
        }
      };
      ff.__PosthogExtensions__ = ff.__PosthogExtensions__ || {}, ff.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: PP => ({
          name: "rrweb/console@1",
          observer: EA,
          options: PP
        }),
        getRecordNetworkPlugin: PP => ({
          name: "rrweb/network@1",
          observer: qs,
          options: PP
        })
      }, ff.__PosthogExtensions__.rrweb = {
        record: NA,
        version: "v2",
        wasMaxDepthReached: () => JR,
        resetMaxDepthState() {
          JR = !1, PR = !1
        },
        getLastSnapshotCost: () => qP,
        getMutationCost: () => AP({}, QP),
        getDeferredStylesheetStats: () => AP({}, CP),
        getDiscardedDurationSamples: () => OP,
        getObserverInitFailures: () => tR.size ? Array.from(tR) : void 0,
        resetSnapshotCostState() {
          NP = 0, cP = 0, FP = 0, mP = 0, OP = 0, kP = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, qP = null, eP = null, dP = [], KP = 0, BP = 0, QP = {
            slowestBatchMs: 0
          }, CP = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, ff.__PosthogExtensions__.initSessionRecording = (PP, JP) => new Ol(PP, JP)
    }()
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);