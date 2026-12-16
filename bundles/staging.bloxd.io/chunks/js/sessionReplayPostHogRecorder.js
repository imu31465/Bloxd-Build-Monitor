export const id = 75;
export const ids = [75];
export const modules = {
  42952: () => {
    ! function() {
      function II(JI) {
        return (II = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
          return typeof II
        } : function(II) {
          return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
        })(JI)
      }

      function JI(JI, iI, pI) {
        return (iI = function(JI) {
          var iI = function(JI) {
            if ("object" != II(JI) || !JI) return JI;
            var iI = JI[Symbol.toPrimitive];
            if (void 0 !== iI) {
              var pI = iI.call(JI, "string");
              if ("object" != II(pI)) return pI;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(JI)
          }(JI);
          return "symbol" == II(iI) ? iI : iI + ""
        }(iI)) in JI ? Object.defineProperty(JI, iI, {
          value: pI,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : JI[iI] = pI, JI
      }

      function iI(II, JI) {
        var iI = Object.keys(II);
        if (Object.getOwnPropertySymbols) {
          var pI = Object.getOwnPropertySymbols(II);
          JI && (pI = pI.filter((function(JI) {
            return Object.getOwnPropertyDescriptor(II, JI).enumerable
          }))), iI.push.apply(iI, pI)
        }
        return iI
      }

      function pI(II) {
        for (var pI = 1; arguments.length > pI; pI++) {
          var rI = null != arguments[pI] ? arguments[pI] : {};
          pI % 2 ? iI(Object(rI), !0).forEach((function(iI) {
            JI(II, iI, rI[iI])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(rI)) : iI(Object(rI)).forEach((function(JI) {
            Object.defineProperty(II, JI, Object.getOwnPropertyDescriptor(rI, JI))
          }))
        }
        return II
      }

      function rI(II, JI, iI, pI, rI, mI, EI) {
        try {
          var gI = II[mI](EI),
            wI = gI.value
        } catch (II) {
          return void iI(II)
        }
        gI.done ? JI(wI) : Promise.resolve(wI).then(pI, rI)
      }

      function mI(II) {
        return function() {
          var JI = this,
            iI = arguments;
          return new Promise((function(pI, mI) {
            var EI = II.apply(JI, iI);

            function gI(II) {
              rI(EI, pI, mI, gI, wI, "next", II)
            }

            function wI(II) {
              rI(EI, pI, mI, gI, wI, "throw", II)
            }
            gI(void 0)
          }))
        }
      }
      const EI = ["type"];
      var gI = function(II) {
          return II[II.DomContentLoaded = 0] = "DomContentLoaded", II[II.Load = 1] = "Load", II[II.FullSnapshot = 2] = "FullSnapshot", II[II.IncrementalSnapshot = 3] = "IncrementalSnapshot", II[II.Meta = 4] = "Meta", II[II.Custom = 5] = "Custom", II[II.Plugin = 6] = "Plugin", II
        }({}),
        wI = function(II) {
          return II[II.Mutation = 0] = "Mutation", II[II.MouseMove = 1] = "MouseMove", II[II.MouseInteraction = 2] = "MouseInteraction", II[II.Scroll = 3] = "Scroll", II[II.ViewportResize = 4] = "ViewportResize", II[II.Input = 5] = "Input", II[II.TouchMove = 6] = "TouchMove", II[II.MediaInteraction = 7] = "MediaInteraction", II[II.StyleSheetRule = 8] = "StyleSheetRule", II[II.CanvasMutation = 9] = "CanvasMutation", II[II.Font = 10] = "Font", II[II.Log = 11] = "Log", II[II.Drag = 12] = "Drag", II[II.StyleDeclaration = 13] = "StyleDeclaration", II[II.Selection = 14] = "Selection", II[II.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", II[II.CustomElement = 16] = "CustomElement", II
        }({}),
        MI = function(II) {
          return II[II.MouseUp = 0] = "MouseUp", II[II.MouseDown = 1] = "MouseDown", II[II.Click = 2] = "Click", II[II.ContextMenu = 3] = "ContextMenu", II[II.DblClick = 4] = "DblClick", II[II.Focus = 5] = "Focus", II[II.Blur = 6] = "Blur", II[II.TouchStart = 7] = "TouchStart", II[II.TouchMove_Departed = 8] = "TouchMove_Departed", II[II.TouchEnd = 9] = "TouchEnd", II[II.TouchCancel = 10] = "TouchCancel", II
        }({}),
        uI = function(II) {
          return II[II.Mouse = 0] = "Mouse", II[II.Pen = 1] = "Pen", II[II.Touch = 2] = "Touch", II
        }({}),
        xI = function(II) {
          return II[II["2D"] = 0] = "2D", II[II.WebGL = 1] = "WebGL", II[II.WebGL2 = 2] = "WebGL2", II
        }({}),
        kI = function(II) {
          return II[II.Play = 0] = "Play", II[II.Pause = 1] = "Pause", II[II.Seeked = 2] = "Seeked", II[II.VolumeChange = 3] = "VolumeChange", II[II.RateChange = 4] = "RateChange", II
        }({}),
        eI = function(II) {
          return II[II.Document = 0] = "Document", II[II.DocumentType = 1] = "DocumentType", II[II.Element = 2] = "Element", II[II.Text = 3] = "Text", II[II.CDATA = 4] = "CDATA", II[II.Comment = 5] = "Comment", II
        }({});

      function PI(II, JI) {
        return -1 !== II.indexOf(JI)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var DI = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${DI.source}`, "i"), new RegExp(DI.source, "gi"), "0".repeat(32), "0".repeat(16);
      var LI = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        XI = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        HI = {};

      function qI(II) {
        if (HI[II]) return HI[II];
        const JI = function(II) {
            var JI, iI;
            const pI = null === (JI = globalThis) || void 0 === JI || null === (JI = JI.Zone) || void 0 === JI || null === (iI = JI.__symbol__) || void 0 === iI ? void 0 : iI.call(JI, II);
            return pI && globalThis[pI] ? globalThis[pI] : void 0
          }(II) || globalThis[II],
          iI = JI.prototype,
          pI = II in LI ? LI[II] : void 0,
          rI = Boolean(pI && pI.every((II => {
            var JI;
            return Boolean(null === (JI = Object.getOwnPropertyDescriptor(iI, II)) || void 0 === JI || null === (JI = JI.get) || void 0 === JI ? void 0 : JI.toString().includes("[native code]"))
          }))),
          mI = II in XI ? XI[II] : void 0,
          EI = Boolean(mI && mI.every((II => {
            var JI;
            return "function" == typeof iI[II] && (null === (JI = iI[II]) || void 0 === JI ? void 0 : JI.toString().includes("[native code]"))
          })));
        if (rI && EI) return HI[II] = JI.prototype, JI.prototype;
        const gI = document.createElement("iframe");
        gI.style.display = "none";
        let wI = !1;
        try {
          document.body.appendChild(gI);
          const pI = gI.contentWindow;
          if (!pI) return JI.prototype;
          const rI = pI[II].prototype;
          return rI ? (PI(MI = navigator.userAgent, "AppleWebKit") && !PI(MI, "Chrome") && (gI.classList.add("rr-block", "ph-no-capture"), gI.setAttribute("__rrwebUntaintedPrototype", II), wI = !0), HI[II] = rI) : iI
        } catch (II) {
          return iI
        } finally {
          !wI && gI.parentNode && document.body.removeChild(gI)
        }
        var MI
      }
      var hI = Object.create(null);

      function ZI(II, JI, iI) {
        var pI;
        const rI = hI[II],
          mI = rI[iI];
        if (mI) return mI.call(JI);
        const EI = qI(II),
          gI = null === (pI = Object.getOwnPropertyDescriptor(EI, iI)) || void 0 === pI ? void 0 : pI.get;
        return gI ? (rI[iI] = gI, gI.call(JI)) : JI[iI]
      }
      hI.Node = Object.create(null), hI.ShadowRoot = Object.create(null), hI.MutationObserver = Object.create(null), hI.Element = Object.create(null);
      var KI, yI = {};

      function cI(II, JI, iI) {
        const pI = `${II}.${String(iI)}`;
        if (yI[pI]) return yI[pI].bind(JI);
        const rI = qI(II)[iI];
        return "function" != typeof rI ? JI[iI] : (yI[pI] = rI, rI.bind(JI))
      }

      function nI() {
        return qI("MutationObserver").constructor
      }

      function CI(II, JI, iI) {
        try {
          if (!(JI in II)) return () => {};
          const pI = II[JI],
            rI = {
              next: pI
            },
            mI = iI((function() {
              for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
              return rI.next.apply(this, JI)
            }));
          return "function" == typeof mI && (mI.prototype = mI.prototype || {}, Object.defineProperties(mI, {
            __rrweb_original__: {
              enumerable: !1,
              value: pI
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: rI
            }
          })), II[JI] = mI, () => {
            if (II[JI] === mI) return void(II[JI] = rI.next);
            const iI = II => {
              var JI;
              return "function" == typeof II ? null !== (JI = II.__rrweb_layer__) && void 0 !== JI ? JI : II.__posthog_layer__ : void 0
            };
            let pI = II[JI],
              EI = iI(pI);
            for (; EI;) {
              if (EI.next === mI) return void(EI.next = rI.next);
              pI = EI.next, EI = iI(pI)
            }
          }
        } catch (II) {
          return () => {}
        }
      }
      var FI = {
        childNodes: II => ZI("Node", II, "childNodes"),
        parentNode: II => ZI("Node", II, "parentNode"),
        parentElement: II => ZI("Node", II, "parentElement"),
        textContent: II => ZI("Node", II, "textContent"),
        isConnected(II) {
          if (void 0 === KI) {
            var JI;
            const II = null === (JI = Object.getOwnPropertyDescriptor(qI("Node"), "isConnected")) || void 0 === JI ? void 0 : JI.get;
            KI = (null == II ? void 0 : II.toString().includes("[native code]")) ? II : null
          }
          return null == KI ? void 0 : KI.call(II)
        },
        contains: (II, JI) => cI("Node", II, "contains")(JI),
        getRootNode: II => cI("Node", II, "getRootNode")(),
        host: II => II && "host" in II ? ZI("ShadowRoot", II, "host") : null,
        styleSheets: II => II.styleSheets,
        shadowRoot: II => II && "shadowRoot" in II ? ZI("Element", II, "shadowRoot") : null,
        querySelector: (II, JI) => cI("Element", II, "querySelector")(JI),
        querySelectorAll: (II, JI) => cI("Element", II, "querySelectorAll")(JI),
        mutationObserver: nI,
        patch: CI
      };

      function NI() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (II) {}
        return Date.now()
      }
      var AI = 0,
        VI = 0;

      function bI() {
        AI += 1
      }

      function WI() {
        return AI
      }

      function GI(II, JI) {
        return (JI !== AI || II > 6e4) && (VI += 1, !0)
      }
      var jI = 0,
        oI = 0,
        fI = 0,
        sI = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        tI = null,
        SI = null,
        TI = [],
        dI = 0,
        aI = 0,
        OI = {
          slowestBatchMs: 0
        },
        YI = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function RI(II) {
        var JI;
        (jI += 1) > 1 || (sI = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, TI = [], dI = 0, SI = (JI = II) && JI > 0 ? JI : null, oI = NI(), fI = AI)
      }

      function QI() {
        return 0 === jI ? tI || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (jI -= 1) > 0 ? sI : (sI.durationMs = NI() - oI, sI.deferredStylesheetCount = dI, YI.deferredCount += dI, SI = null, GI(sI.durationMs, fI) ? sI : tI = sI)
      }

      function UI(II, JI, iI) {
        let pI = II.length;
        if (iI >= 32) return pI;
        for (let rI = 0; II.length > rI; rI++) {
          const mI = II[rI];
          try {
            const II = mI.cssRules;
            if (II && II.length) pI += UI(II, JI, iI + 1);
            else if (JI && mI.styleSheet) {
              const II = mI.styleSheet;
              if (!JI.has(II)) {
                JI.add(II);
                const rI = II.rules || II.cssRules;
                rI && (pI += UI(rI, JI, iI + 1))
              }
            }
          } catch (II) {}
        }
        return pI
      }

      function lI(II) {
        if (0 === jI) return;
        const JI = UI(II, null, 0);
        sI.cssRuleCount += JI, aI > 0 && (sI.nonDeferrableCssRuleCount += JI)
      }

      function vI(II) {
        aI += 1;
        try {
          return II()
        } finally {
          aI -= 1
        }
      }

      function zI(II) {
        jI > 0 && (sI.stylesheetMs += II)
      }

      function BI(II) {
        if (0 === jI || null === SI) return !1;
        const JI = sI.cssRuleCount - sI.nonDeferrableCssRuleCount;
        return JI >= SI || JI + function(II) {
          try {
            const JI = II && (II.rules || II.cssRules);
            if (!JI) return 0;
            const iI = new WeakSet;
            return iI.add(II), UI(JI, iI, 0)
          } catch (II) {
            return 0
          }
        }(II) > SI
      }

      function IJ() {
        const II = TI;
        return TI = [], II
      }

      function JJ() {
        YI.failedCount += 1
      }

      function iJ(II) {
        II > 0 && (YI.abandonedCount += II)
      }

      function pJ(II) {
        return pJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
          return typeof II
        } : function(II) {
          return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
        }, pJ(II)
      }

      function rJ(II, JI, iI) {
        return (JI = function(II) {
          var JI = function(II) {
            if ("object" != pJ(II) || !II) return II;
            var JI = II[Symbol.toPrimitive];
            if (void 0 !== JI) {
              var iI = JI.call(II, "string");
              if ("object" != pJ(iI)) return iI;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(II)
          }(II);
          return "symbol" == pJ(JI) ? JI : JI + ""
        }(JI)) in II ? Object.defineProperty(II, JI, {
          value: iI,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : II[JI] = iI, II
      }

      function mJ(II) {
        return II.nodeType === II.ELEMENT_NODE
      }

      function EJ(II) {
        const JI = II && "host" in II && "mode" in II && FI.host(II) || null;
        return Boolean(JI && "shadowRoot" in JI && FI.shadowRoot(JI) === II)
      }

      function gJ(II) {
        return "[object ShadowRoot]" === {}.toString.call(II)
      }

      function wJ(II) {
        return II.includes(" background-clip: text;") && !II.includes(" -webkit-background-clip: text;") && (II = II.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), II
      }

      function MJ(II) {
        const {
          cssText: JI
        } = II;
        if (3 > JI.split('"').length) return JI;
        const iI = ["@import", `url(${JSON.stringify(II.href)})`];
        return "" === II.layerName ? iI.push("layer") : II.layerName && iI.push(`layer(${II.layerName})`), II.supportsText && iI.push(`supports(${II.supportsText})`), II.media.length && iI.push(II.media.mediaText), iI.join(" ") + ";"
      }
      var uJ = 0;

      function xJ(II) {
        const JI = 0 === uJ,
          iI = JI ? NI() : 0;
        uJ += 1;
        try {
          const JI = II.rules || II.cssRules;
          if (!JI) return null;
          lI(JI);
          let iI = II.href;
          return !iI && II.ownerNode && (iI = II.ownerNode.baseURI), wJ(Array.from(JI, (II => kJ(II, iI))).join(""))
        } catch (II) {
          return null
        } finally {
          uJ -= 1, JI && zI(NI() - iI)
        }
      }

      function kJ(II, JI) {
        if (PJ(II)) {
          let JI;
          try {
            JI = xJ(II.styleSheet) || MJ(II)
          } catch (iI) {
            JI = II.cssText
          }
          try {
            var iI;
            if (JI && (null === (iI = II.styleSheet) || void 0 === iI ? void 0 : iI.href)) return AJ(JI, II.styleSheet.href)
          } catch (II) {}
          return JI
        } {
          let iI = II.cssText;
          return DJ(II) && II.selectorText.includes(":") && (iI = eJ(iI)), JI ? AJ(iI, JI) : iI
        }
      }

      function eJ(II) {
        return II.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function PJ(II) {
        return "styleSheet" in II
      }

      function DJ(II) {
        return "selectorText" in II
      }
      var LJ = /^-?[A-Za-z_][\w-]*$/,
        XJ = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var HJ = class {
        constructor() {
          rJ(this, "idNodeMap", new Map), rJ(this, "nodeMetaMap", new WeakMap)
        }
        getId(II) {
          var JI, iI;
          return II && null !== (JI = null === (iI = this.getMeta(II)) || void 0 === iI ? void 0 : iI.id) && void 0 !== JI ? JI : -1
        }
        YG(II) {
          return this.idNodeMap.get(II) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(II) {
          return this.nodeMetaMap.get(II) || null
        }
        removeNodeFromMap(II) {
          const JI = this.getId(II);
          if (this.idNodeMap.delete(JI), II.childNodes && II.childNodes.forEach((II => this.removeNodeFromMap(II))), mJ(II)) {
            const JI = FI.shadowRoot(II);
            JI && this.removeNodeFromMap(JI), "IFRAME" === II.nodeName && II.contentDocument && this.removeNodeFromMap(II.contentDocument)
          }
        }
        has(II) {
          return this.idNodeMap.has(II)
        }
        hasNode(II) {
          return this.nodeMetaMap.has(II)
        }
        add(II, JI) {
          this.idNodeMap.set(JI.id, II), this.nodeMetaMap.set(II, JI)
        }
        replace(II, JI) {
          const iI = this.YG(II);
          if (iI) {
            const II = this.nodeMetaMap.get(iI);
            II && this.nodeMetaMap.set(JI, II)
          }
          this.idNodeMap.set(II, JI)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function qJ(II) {
        let {
          element: JI,
          maskInputOptions: iI,
          tagName: pI,
          type: rI,
          value: mI,
          maskInputFn: EI
        } = II, gI = mI || "";
        const wI = rI && hJ(rI);
        return (iI[pI.toLowerCase()] || wI && iI[wI]) && (gI = EI ? EI(gI, JI) : "*".repeat(gI.length)), gI
      }

      function hJ(II) {
        return II.toLowerCase()
      }
      var ZJ = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function KJ(II) {
        let {
          element: JI,
          name: iI,
          value: pI,
          maskAllElementAttributes: rI,
          maskAttributeFn: mI,
          isGenerated: EI = !1
        } = II;
        return pI ? rI ? EI && ZJ.has(hJ(iI)) ? pI : "*".repeat(pI.length) : mI ? mI(iI, pI, JI) : pI : pI
      }
      var yJ = "__rrweb_original__";

      function cJ(II) {
        try {
          const JI = II.type;
          return II.hasAttribute("data-rr-is-password") ? "password" : JI ? hJ(JI) : null
        } catch (II) {
          return null
        }
      }
      var nJ = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        CJ = /^(?:[a-z+]+:)?\/\//i,
        FJ = /^www\..*/i,
        NJ = /^(data:)([^,]*),(.*)/i;

      function AJ(II, JI) {
        return (II || "").replace(nJ, ((II, iI, pI, rI, mI, EI) => {
          const gI = pI || mI || EI,
            wI = iI || rI || "";
          if (!gI) return II;
          if (CJ.test(gI) || FJ.test(gI)) return `url(${wI}${gI}${wI})`;
          if (NJ.test(gI)) return `url(${wI}${gI}${wI})`;
          if ("/" === gI[0]) return `url(${wI}${function(II){let JI="";return JI=II.indexOf("//")>-1?II.split("/").slice(0,3).join("/"):II.split("/")[0],JI=JI.split("?")[0],JI}(JI)+gI}${wI})`;
          const MI = JI.split("/"),
            uI = gI.split("/");
          MI.pop();
          for (const JI of uI) "." !== JI && (".." === JI ? MI.pop() : MI.push(JI));
          return `url(${wI}${MI.join("/")}${wI})`
        }))
      }
      var VJ, bJ, WJ = new Map,
        GJ = 1,
        jJ = new RegExp("[^a-z0-9-_:]");

      function oJ() {
        return GJ++
      }
      var fJ = !1,
        sJ = /^[^ \t\n\r\u000c]+/,
        tJ = /^[, \t\n\r\u000c]+/,
        SJ = new WeakMap;

      function TJ(II, JI) {
        return JI && "" !== JI.trim() ? dJ(II, JI) : JI
      }

      function dJ(II, JI) {
        let iI = SJ.get(II);
        if (iI || (iI = II.createElement("a"), SJ.set(II, iI)), JI) {
          if (JI.startsWith("blob:") || JI.startsWith("data:")) return JI
        } else JI = "";
        return iI.setAttribute("href", JI), iI.href
      }

      function aJ(II, JI) {
        return (null == JI ? void 0 : JI.maxBase64ImageLength) ? function(II, JI) {
          return JI && II.length > JI ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : II
        }(II, JI.maxBase64ImageLength) : II
      }

      function OJ(II, JI, iI, pI, rI, mI) {
        if (!pI) return pI;
        if ("src" === iI || "href" === iI && ("use" !== JI || "#" !== pI[0])) {
          if ("link" === JI && rI) {
            var EI;
            const II = null === (EI = rI.sheet) || void 0 === EI ? void 0 : EI.href;
            if (II) return II
          }
          const iI = TJ(II, pI);
          if (iI.startsWith("data:")) {
            if ("img" === JI && rI) {
              let II = iI;
              return ((null == mI ? void 0 : mI.type) || void 0 !== (null == mI ? void 0 : mI.quality)) && (II = function(II, JI, iI, pI) {
                if (1e5 > JI.length) return JI;
                if (!II.complete || 0 === II.naturalWidth) return JI;
                if (II.naturalWidth > 4096 || II.naturalHeight > 4096) return JI;
                const rI = WJ.get(JI);
                if (rI && rI.type === iI && rI.quality === pI) return rI.result;
                try {
                  const rI = document.createElement("canvas");
                  rI.width = II.naturalWidth, rI.height = II.naturalHeight;
                  const mI = rI.getContext("2d");
                  if (!mI) return JI;
                  mI.drawImage(II, 0, 0);
                  const EI = rI.toDataURL(iI || "image/webp", null != pI ? pI : .4),
                    gI = JI.length > EI.length ? EI : JI;
                  if (WJ.size >= 10) {
                    const II = WJ.keys().next().value;
                    void 0 !== II && WJ.delete(II)
                  }
                  return WJ.set(JI, {
                    type: iI,
                    quality: pI,
                    result: gI
                  }), gI
                } catch (II) {
                  return JI
                }
              }(rI, iI, mI.type, mI.quality)), aJ(II, mI)
            }
            if ("image" === JI) return aJ(iI, mI)
          }
          return iI
        }
        if ("xlink:href" === iI && "#" !== pI[0]) {
          const iI = TJ(II, pI);
          return "image" === JI && iI.startsWith("data:") ? aJ(iI, mI) : iI
        }
        return "background" !== iI || "table" !== JI && "td" !== JI && "th" !== JI ? "srcset" === iI ? function(II, JI) {
          if ("" === JI.trim()) return JI;
          let iI = 0;

          function pI(II) {
            let pI;
            const rI = II.exec(JI.substring(iI));
            return rI ? (pI = rI[0], iI += pI.length, pI) : ""
          }
          const rI = [];
          for (; pI(tJ), JI.length > iI;) {
            let mI = pI(sJ);
            if ("," === mI.slice(-1)) mI = TJ(II, mI.substring(0, mI.length - 1)), rI.push(mI);
            else {
              let pI = "";
              mI = TJ(II, mI);
              let EI = !1;
              for (;;) {
                const II = JI.charAt(iI);
                if ("" === II) {
                  rI.push((mI + pI).trim());
                  break
                }
                if (EI) ")" === II && (EI = !1);
                else {
                  if ("," === II) {
                    iI += 1, rI.push((mI + pI).trim());
                    break
                  }
                  "(" === II && (EI = !0)
                }
                pI += II, iI += 1
              }
            }
          }
          return rI.join(", ")
        }(II, pI) : "style" === iI ? AJ(pI, dJ(II)) : "object" === JI && "data" === iI ? TJ(II, pI) : pI : TJ(II, pI)
      }

      function YJ(II, JI, iI) {
        return ("video" === II || "audio" === II) && "autoplay" === hJ(JI)
      }

      function RJ(II) {
        return "string" == typeof II && hJ(II).split(/\s+/).includes("stylesheet")
      }

      function QJ(II, JI, iI) {
        if (!II) return !1;
        if (II.nodeType !== II.ELEMENT_NODE) return !!iI && QJ(FI.parentNode(II), JI, iI);
        for (let pI = II.classList.length; pI--;)
          if (JI.test(II.classList[pI])) return !0;
        return !!iI && QJ(FI.parentNode(II), JI, iI)
      }

      function UJ(II, JI, iI, pI) {
        let rI;
        if (mJ(II)) {
          if (rI = II, !FI.childNodes(rI).length) return !1
        } else {
          if (null === FI.parentElement(II)) return !1;
          rI = FI.parentElement(II)
        }
        try {
          if ("string" == typeof JI) {
            if (pI) {
              if (rI.closest(`.${JI}`)) return !0
            } else if (rI.classList.contains(JI)) return !0
          } else if (QJ(rI, JI, pI)) return !0;
          if (iI)
            if (pI) {
              if (rI.closest(iI)) return !0
            } else if (rI.matches(iI)) return !0
        } catch (II) {}
        return !1
      }

      function lJ(II, JI, iI) {
        const pI = II.removeEventListener;
        "function" == typeof pI && pI.call(II, JI, iI)
      }
      var vJ = new Map;

      function zJ(II, JI) {
        return Array.from(II.styleSheets).find((II => II.href === JI))
      }

      function BJ(II) {
        return null == II ? "" : II.toLowerCase()
      }
      var Ii = !1,
        Ji = !1;

      function ii(II, JI) {
        const {
          doc: iI,
          mirror: pI,
          blockClass: rI,
          blockSelector: mI,
          maskTextClass: EI,
          maskTextSelector: gI,
          skipChild: wI = !1,
          inlineStylesheet: MI = !0,
          maskInputOptions: uI = {},
          maskTextFn: xI,
          maskInputFn: kI,
          maskAllElementAttributes: PI = !1,
          maskAttributeFn: DI,
          slimDOMOptions: LI,
          dataURLOptions: XI = {},
          inlineImages: HI = !1,
          recordCanvas: qI = !1,
          canvasMaskingConfigured: hI,
          onSerialize: ZI,
          onIframeLoad: KI,
          iframeLoadTimeout: yI = 5e3,
          onIframeListenerRegistered: cI,
          onStylesheetLoad: nI,
          stylesheetLoadTimeout: CI = 5e3,
          keepIframeSrcFn: NI = () => !1,
          newlyAddedElement: AI = !1,
          depth: VI = 0,
          maxDepth: bI = 50
        } = JI;
        let {
          needsMask: WI
        } = JI, {
          preserveWhiteSpace: GI = !0
        } = JI;
        if (VI >= bI) return Ji = !0, Ii || (Ii = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${bI}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        WI || (WI = UJ(II, EI, gI, void 0 === WI)), jI > 0 && (sI.nodeCount += 1);
        const oI = function(II, JI) {
          const {
            doc: iI,
            mirror: pI,
            blockClass: rI,
            blockSelector: mI,
            needsMask: EI,
            inlineStylesheet: gI,
            maskInputOptions: wI = {},
            maskTextFn: MI,
            maskInputFn: uI,
            maskAllElementAttributes: xI = !1,
            maskAttributeFn: kI,
            dataURLOptions: PI = {},
            inlineImages: DI,
            recordCanvas: LI,
            canvasMaskingConfigured: XI,
            keepIframeSrcFn: HI,
            newlyAddedElement: qI = !1
          } = JI, hI = function(II, JI) {
            if (!JI.hasNode(II)) return;
            const iI = JI.getId(II);
            return 1 === iI ? void 0 : iI
          }(iI, pI);
          switch (II.nodeType) {
            case II.DOCUMENT_NODE:
              return "CSS1Compat" !== II.compatMode ? {
                type: eI.Document,
                childNodes: [],
                compatMode: II.compatMode
              } : {
                type: eI.Document,
                childNodes: []
              };
            case II.DOCUMENT_TYPE_NODE:
              return {
                type: eI.DocumentType, name: II.name, publicId: II.publicId, systemId: II.systemId, rootId: hI
              };
            case II.ELEMENT_NODE:
              return function(II, JI) {
                const {
                  doc: iI,
                  blockClass: pI,
                  blockSelector: rI,
                  inlineStylesheet: mI,
                  maskInputOptions: EI = {},
                  maskInputFn: gI,
                  maskAllElementAttributes: wI = !1,
                  maskAttributeFn: MI,
                  dataURLOptions: uI = {},
                  inlineImages: xI,
                  recordCanvas: kI,
                  canvasMaskingConfigured: PI,
                  keepIframeSrcFn: DI,
                  newlyAddedElement: LI = !1,
                  rootId: XI
                } = JI, HI = function(II, JI, iI) {
                  try {
                    if ("string" == typeof JI) {
                      if (II.classList.contains(JI)) return !0
                    } else
                      for (let iI = II.classList.length; iI--;)
                        if (JI.test(II.classList[iI])) return !0;
                    if (iI) return II.matches(iI)
                  } catch (II) {}
                  return !1
                }(II, pI, rI), qI = function(II) {
                  if (II instanceof HTMLFormElement) return "form";
                  const JI = hJ(II.tagName);
                  return jJ.test(JI) ? "div" : JI
                }(II), hI = new Set;
                let ZI = {};
                const KI = II.attributes.length;
                for (let eI = 0; KI > eI; eI++) {
                  const JI = II.attributes[eI];
                  YJ(qI, JI.name) || (ZI[JI.name] = OJ(iI, qI, hJ(JI.name), JI.value, II, uI))
                }
                if ("link" === qI && mI && !HI && RJ(ZI.rel)) {
                  let JI = II.sheet;
                  if (!JI) {
                    const pI = function(II) {
                      return II.href
                    }(II);
                    pI && (JI = zJ(iI, pI), !JI && pI.includes(".css")) && (JI = zJ(iI, window.location.origin + "/" + pI.replace(window.location.href, "")))
                  }
                  let pI = null;
                  JI && (BI(JI) ? jI > 0 && (TI.push(II), dI += 1) : pI = xJ(JI)), pI && (delete ZI.rel, delete ZI.href, ZI._cssText = pI)
                }
                var yI;
                if ("style" === qI && II.sheet && !(II.innerText || FI.textContent(II) || "").trim().length) {
                  const JI = vI((() => xJ(II.sheet)));
                  JI && (ZI._cssText = JI)
                }
                if ("input" === qI || "textarea" === qI || "select" === qI) {
                  const JI = II.value,
                    iI = II.checked;
                  "radio" !== ZI.type && "checkbox" !== ZI.type && "submit" !== ZI.type && "button" !== ZI.type && JI ? ZI.value = qJ({
                    element: II,
                    type: cJ(II),
                    tagName: qI,
                    value: JI,
                    maskInputOptions: EI,
                    maskInputFn: gI
                  }) : iI && (ZI.checked = iI)
                }
                if ("option" === qI && (II.selected && !EI.select ? ZI.selected = !0 : delete ZI.selected), "dialog" === qI && II.open) {
                  try {
                    ZI.rr_open_mode = II.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (II) {
                    ZI.rr_open_mode = "modal", ZI.ph_rr_could_not_detect_modal = !0
                  }
                  hI.add("rr_open_mode")
                }
                if ("canvas" === qI && kI && !(null == PI ? void 0 : PI())) try {
                  if ("2d" === II.__context)(function(II) {
                    const JI = II.getContext("2d");
                    if (!JI) return !0;
                    for (let iI = 0; II.width > iI; iI += 50)
                      for (let pI = 0; II.height > pI; pI += 50) {
                        const rI = JI.getImageData,
                          mI = yJ in rI ? rI[yJ] : rI;
                        let EI;
                        try {
                          EI = mI.call(JI, iI, pI, Math.min(50, II.width - iI), Math.min(50, II.height - pI))
                        } catch (II) {
                          return !1
                        }
                        if (new Uint32Array(EI.data.buffer).some((II => 0 !== II))) return !1
                      }
                    return !0
                  })(II) || (ZI.rr_dataURL = II.toDataURL(uI.type, uI.quality));
                  else if (!("__context" in II)) {
                    const JI = II.toDataURL(uI.type, uI.quality),
                      pI = iI.createElement("canvas");
                    pI.width = II.width, pI.height = II.height, JI !== pI.toDataURL(uI.type, uI.quality) && (ZI.rr_dataURL = JI)
                  }
                } catch (II) {
                  "SecurityError" === (null == (yI = II) ? void 0 : yI.name) ? fJ || (fJ = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", yI)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", yI)
                }
                let cI, nI = !1;
                if ("img" === qI && xI) {
                  VJ || (VJ = iI.createElement("canvas"), bJ = VJ.getContext("2d"));
                  const JI = II,
                    pI = JI.currentSrc || JI.getAttribute("src") || "<unknown-src>",
                    rI = JI.crossOrigin,
                    mI = (JI, iI) => nI ? KJ({
                      element: II,
                      name: JI,
                      value: iI,
                      maskAllElementAttributes: wI,
                      maskAttributeFn: MI
                    }) : iI,
                    EI = () => {
                      lJ(JI, "load", EI);
                      try {
                        VJ.width = JI.naturalWidth, VJ.height = JI.naturalHeight, bJ.drawImage(JI, 0, 0);
                        const II = VJ.toDataURL(uI.type, uI.quality);
                        ZI.rr_dataURL = mI("rr_dataURL", II)
                      } catch (II) {
                        if ("anonymous" !== JI.crossOrigin) return JI.crossOrigin = "anonymous", void(JI.complete && 0 !== JI.naturalWidth ? EI() : JI.addEventListener("load", EI));
                        console.warn(`Cannot inline img src=${pI}! Error: ${II}`)
                      }
                      "anonymous" === JI.crossOrigin && (rI ? ZI.crossOrigin = mI("crossOrigin", rI) : JI.removeAttribute("crossorigin"))
                    };
                  JI.complete && 0 !== JI.naturalWidth ? EI() : JI.addEventListener("load", EI)
                }
                if ("audio" === qI || "video" === qI) {
                  const JI = ZI;
                  JI.rr_mediaState = II.paused ? "paused" : "played", hI.add("rr_mediaState"), JI.rr_mediaCurrentTime = II.currentTime, JI.rr_mediaPlaybackRate = II.playbackRate, JI.rr_mediaMuted = II.muted, JI.rr_mediaLoop = II.loop, JI.rr_mediaVolume = II.volume
                }
                if (LI || (II.scrollLeft && (ZI.rr_scrollLeft = II.scrollLeft), II.scrollTop && (ZI.rr_scrollTop = II.scrollTop)), HI) {
                  var CI, NI, AI;
                  const {
                    width: JI,
                    height: pI,
                    left: rI,
                    top: mI
                  } = II.getBoundingClientRect(), EI = null === (CI = iI.defaultView) || void 0 === CI ? void 0 : CI.getComputedStyle(II);
                  ZI = {
                    class: ZI.class,
                    rr_width: `${JI}px`,
                    rr_height: `${pI}px`,
                    rr_left: `${Math.floor(rI+((null===(NI=iI.defaultView)||void 0===NI?void 0:NI.scrollX)||0))}px`,
                    rr_top: `${Math.floor(mI+((null===(AI=iI.defaultView)||void 0===AI?void 0:AI.scrollY)||0))}px`
                  }, hI.add("rr_width"), hI.add("rr_height"), hI.add("rr_left"), hI.add("rr_top"), EI && (ZI.rr_position = EI.position || "static", hI.add("rr_position"), EI.transform && "none" !== EI.transform && (ZI.rr_transform = EI.transform, hI.add("rr_transform")), EI.display && EI.display.startsWith("inline") && (ZI.rr_display = EI.display, hI.add("rr_display")))
                }
                if ("iframe" !== qI || DI(ZI.src) || (II.contentDocument || (ZI.rr_src = ZI.src), delete ZI.src), wI || MI)
                  for (const [eI, FI] of Object.entries(ZI)) "string" != typeof FI && null !== FI || (ZI[eI] = KJ({
                    element: II,
                    name: eI,
                    value: FI,
                    maskAllElementAttributes: wI,
                    maskAttributeFn: MI,
                    isGenerated: hI.has(eI)
                  }));
                nI = !0;
                try {
                  customElements.get(qI) && (cI = !0)
                } catch (II) {}
                return {
                  type: eI.Element,
                  tagName: qI,
                  attributes: ZI,
                  childNodes: [],
                  isSVG: (VI = II, Boolean("svg" === VI.tagName || VI.ownerSVGElement) || void 0),
                  needBlock: HI,
                  rootId: XI,
                  isCustom: cI
                };
                var VI
              }(II, {
                doc: iI,
                blockClass: rI,
                blockSelector: mI,
                inlineStylesheet: gI,
                maskInputOptions: wI,
                maskInputFn: uI,
                maskAllElementAttributes: xI,
                maskAttributeFn: kI,
                dataURLOptions: PI,
                inlineImages: DI,
                recordCanvas: LI,
                canvasMaskingConfigured: XI,
                keepIframeSrcFn: HI,
                newlyAddedElement: qI,
                rootId: hI
              });
            case II.TEXT_NODE:
              return function(II, JI) {
                const {
                  needsMask: iI,
                  maskTextFn: pI,
                  rootId: rI
                } = JI, mI = FI.parentNode(II), EI = mI && mI.tagName;
                let gI = FI.textContent(II);
                const wI = "STYLE" === EI || void 0,
                  MI = "SCRIPT" === EI || void 0;
                if (wI && gI) {
                  try {
                    var uI;
                    if (II.nextSibling || II.previousSibling);
                    else if (BI(mI.sheet));
                    else if (null === (uI = mI.sheet) || void 0 === uI ? void 0 : uI.cssRules) {
                      const II = xJ(mI.sheet);
                      II && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(II) && (gI = II)
                    }
                  } catch (JI) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${JI}`, II)
                  }
                  gI = AJ(gI, dJ(JI.doc))
                }
                return MI && (gI = "SCRIPT_PLACEHOLDER"), !wI && !MI && gI && iI && (gI = pI ? pI(gI, FI.parentElement(II)) : gI.replace(/[\S]/g, "*")), {
                  type: eI.Text,
                  textContent: gI || "",
                  isStyle: wI,
                  rootId: rI
                }
              }(II, {
                doc: iI,
                needsMask: EI,
                maskTextFn: MI,
                rootId: hI
              });
            case II.CDATA_SECTION_NODE:
              return {
                type: eI.CDATA, textContent: "", rootId: hI
              };
            case II.COMMENT_NODE:
              return {
                type: eI.Comment, textContent: FI.textContent(II) || "", rootId: hI
              };
            default:
              return !1
          }
        }(II, {
          doc: iI,
          mirror: pI,
          blockClass: rI,
          blockSelector: mI,
          needsMask: WI,
          inlineStylesheet: MI,
          maskInputOptions: uI,
          maskTextFn: xI,
          maskInputFn: kI,
          maskAllElementAttributes: PI,
          maskAttributeFn: DI,
          dataURLOptions: XI,
          inlineImages: HI,
          recordCanvas: qI,
          canvasMaskingConfigured: hI,
          keepIframeSrcFn: NI,
          newlyAddedElement: AI
        });
        if (!oI) return console.warn(II, "not serialized"), null;
        let fI;
        fI = pI.hasNode(II) ? pI.getId(II) : function(II, JI) {
          if (JI.comment && II.type === eI.Comment) return !0;
          if (II.type === eI.Element) {
            if (JI.script && ("script" === II.tagName || "link" === II.tagName && ("preload" === II.attributes.rel && "script" === II.attributes.as || "modulepreload" === II.attributes.rel) || "link" === II.tagName && "prefetch" === II.attributes.rel && "string" == typeof II.attributes.href && "js" === function(II) {
                var JI;
                let iI;
                try {
                  iI = new URL(II, window.location.href)
                } catch (II) {
                  return null
                }
                const pI = iI.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (JI = null == pI ? void 0 : pI[1]) && void 0 !== JI ? JI : null
              }(II.attributes.href))) return !0;
            if (JI.headFavicon && ("link" === II.tagName && "shortcut icon" === II.attributes.rel || "meta" === II.tagName && (BJ(II.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === BJ(II.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(BJ(II.attributes.rel))))) return !0;
            if ("meta" === II.tagName) {
              if (JI.headMetaDescKeywords && BJ(II.attributes.name).match(/^description|keywords$/)) return !0;
              if (JI.headMetaSocial && (BJ(II.attributes.property).match(/^(og|twitter|fb):/) || BJ(II.attributes.name).match(/^(og|twitter):/) || "pinterest" === BJ(II.attributes.name))) return !0;
              if (JI.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(BJ(II.attributes.name))) return !0;
              if (JI.headMetaHttpEquiv && void 0 !== II.attributes["http-equiv"]) return !0;
              if (JI.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(BJ(II.attributes.name)) || BJ(II.attributes.property).match(/^article:/) || BJ(II.attributes.property).match(/^product:/))) return !0;
              if (JI.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(BJ(II.attributes.name))) return !0
            }
          }
          return !1
        }(oI, LI) || !GI && oI.type === eI.Text && !oI.isStyle && !oI.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : oJ();
        const tI = Object.assign(oI, {
          id: fI
        });
        if (pI.add(II, tI), -2 === fI) return null;
        ZI && ZI(II);
        let SI = !wI;
        if (tI.type === eI.Element) {
          SI = SI && !tI.needBlock, delete tI.needBlock;
          const JI = FI.shadowRoot(II);
          JI && gJ(JI) && (tI.isShadowHost = !0)
        }
        if ((tI.type === eI.Document || tI.type === eI.Element) && SI) {
          LI.headWhitespace && tI.type === eI.Element && "head" === tI.tagName && (GI = !1);
          const JI = {
            doc: iI,
            mirror: pI,
            blockClass: rI,
            blockSelector: mI,
            needsMask: WI,
            maskTextClass: EI,
            maskTextSelector: gI,
            skipChild: wI,
            inlineStylesheet: MI,
            maskInputOptions: uI,
            maskTextFn: xI,
            maskInputFn: kI,
            maskAllElementAttributes: PI,
            maskAttributeFn: DI,
            slimDOMOptions: LI,
            dataURLOptions: XI,
            inlineImages: HI,
            recordCanvas: qI,
            canvasMaskingConfigured: hI,
            preserveWhiteSpace: GI,
            onSerialize: ZI,
            onIframeLoad: KI,
            iframeLoadTimeout: yI,
            onIframeListenerRegistered: cI,
            onStylesheetLoad: nI,
            stylesheetLoadTimeout: CI,
            keepIframeSrcFn: NI,
            depth: VI + 1,
            maxDepth: bI
          };
          if (tI.type === eI.Element && "textarea" === tI.tagName && void 0 !== tI.attributes.value);
          else
            for (const iI of Array.from(FI.childNodes(II))) {
              const II = ii(iI, JI);
              II && tI.childNodes.push(II)
            }
          let AI = null;
          if (mJ(II) && (AI = FI.shadowRoot(II)))
            for (const II of Array.from(FI.childNodes(AI))) {
              const iI = ii(II, JI);
              iI && (gJ(AI) && (iI.isShadow = !0), tI.childNodes.push(iI))
            }
        }
        const aI = FI.parentNode(II);
        if (aI && EJ(aI) && gJ(aI) && (tI.isShadow = !0), tI.type === eI.Element && "iframe" === tI.tagName) {
          const JI = function(II, JI, iI) {
            const pI = () => {},
              rI = II.contentWindow;
            if (!rI) return pI;
            let mI;
            try {
              mI = rI.document.readyState
            } catch (II) {
              return pI
            }
            const EI = () => JI();
            if ("complete" !== mI) {
              let pI = !1,
                rI = null;
              const mI = () => {
                  pI || (pI = !0, null !== rI && (clearTimeout(rI), rI = null), lJ(II, "load", gI), II.addEventListener("load", EI), JI())
                },
                gI = () => mI();
              return rI = setTimeout(mI, iI), II.addEventListener("load", gI), () => {
                null !== rI && (clearTimeout(rI), rI = null), pI ? lJ(II, "load", EI) : (pI = !0, lJ(II, "load", gI))
              }
            }
            const gI = "about:blank";
            let wI;
            try {
              wI = rI.location.href
            } catch (II) {
              return pI
            }
            if (wI !== gI || II.src === gI || "" === II.src) {
              const iI = setTimeout(JI, 0);
              return II.addEventListener("load", EI), () => {
                clearTimeout(iI), lJ(II, "load", EI)
              }
            }
            return II.addEventListener("load", EI), () => {
              lJ(II, "load", EI)
            }
          }(II, (() => {
            const JI = II.contentDocument;
            if (JI && KI) {
              const iI = ii(JI, {
                doc: JI,
                mirror: pI,
                blockClass: rI,
                blockSelector: mI,
                needsMask: WI,
                maskTextClass: EI,
                maskTextSelector: gI,
                skipChild: !1,
                inlineStylesheet: MI,
                maskInputOptions: uI,
                maskTextFn: xI,
                maskInputFn: kI,
                maskAllElementAttributes: PI,
                maskAttributeFn: DI,
                slimDOMOptions: LI,
                dataURLOptions: XI,
                inlineImages: HI,
                recordCanvas: qI,
                canvasMaskingConfigured: hI,
                preserveWhiteSpace: GI,
                onSerialize: ZI,
                onIframeLoad: KI,
                iframeLoadTimeout: yI,
                onIframeListenerRegistered: cI,
                onStylesheetLoad: nI,
                stylesheetLoadTimeout: CI,
                keepIframeSrcFn: NI,
                depth: VI + 1,
                maxDepth: bI
              });
              iI && KI(II, iI)
            }
          }), yI);
          null == cI || cI(II, JI)
        }
        return tI.type === eI.Element && "link" === tI.tagName && RJ(tI.attributes.rel) && function(JI, wI, eI) {
          if (vJ.has(JI)) return;
          let cI;
          try {
            cI = JI.sheet
          } catch (II) {
            return
          }
          if (cI) return;
          const FI = new AbortController;
          let AI = !1;
          const jI = () => {
              if (!AI) {
                AI = !0;
                try {
                  (() => {
                    if (nI) {
                      const JI = ii(II, {
                        doc: iI,
                        mirror: pI,
                        blockClass: rI,
                        blockSelector: mI,
                        needsMask: WI,
                        maskTextClass: EI,
                        maskTextSelector: gI,
                        skipChild: !1,
                        inlineStylesheet: MI,
                        maskInputOptions: uI,
                        maskTextFn: xI,
                        maskInputFn: kI,
                        maskAllElementAttributes: PI,
                        maskAttributeFn: DI,
                        slimDOMOptions: LI,
                        dataURLOptions: XI,
                        inlineImages: HI,
                        recordCanvas: qI,
                        canvasMaskingConfigured: hI,
                        preserveWhiteSpace: GI,
                        onSerialize: ZI,
                        onIframeLoad: KI,
                        iframeLoadTimeout: yI,
                        onStylesheetLoad: nI,
                        stylesheetLoadTimeout: CI,
                        keepIframeSrcFn: NI,
                        depth: VI,
                        maxDepth: bI
                      });
                      JI && nI(II, JI)
                    }
                  })()
                } finally {
                  vJ.delete(JI), FI.abort()
                }
              }
            },
            oI = setTimeout(jI, eI);
          FI.signal.addEventListener("abort", (() => clearTimeout(oI)), {
            once: !0
          }), JI.addEventListener("load", jI, {
            signal: FI.signal,
            once: !0
          }), vJ.set(JI, FI)
        }(II, 0, CI), tI
      }

      function ri(II) {
        return !0 === II || "all" === II ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === II,
          headMetaDescKeywords: "all" === II,
          headTitleMutations: "all" === II
        } : !1 === II ? {} : II
      }
      var mi = class II {
        constructor() {
          rJ(this, "parentElement", null), rJ(this, "parentNode", null), rJ(this, "ownerDocument", void 0), rJ(this, "firstChild", null), rJ(this, "lastChild", null), rJ(this, "previousSibling", null), rJ(this, "nextSibling", null), rJ(this, "ELEMENT_NODE", 1), rJ(this, "TEXT_NODE", 3), rJ(this, "nodeType", void 0), rJ(this, "nodeName", void 0), rJ(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const II = [];
          let JI = this.firstChild;
          for (; JI;) II.push(JI), JI = JI.nextSibling;
          return II
        }
        contains(JI) {
          if (!(JI instanceof II)) return !1;
          if (JI.ownerDocument !== this.ownerDocument) return !1;
          if (JI === this) return !0;
          for (; JI.parentNode;) {
            if (JI.parentNode === this) return !0;
            JI = JI.parentNode
          }
          return !1
        }
        appendChild(II) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(II, JI) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(II) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function Ei(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const pI = {
          capture: !0,
          passive: !0
        };
        return iI.addEventListener(II, JI, pI), () => gi(iI, II, JI, pI)
      }

      function gi(II, JI, iI, pI) {
        wi((() => {
          const rI = II.removeEventListener;
          "function" == typeof rI && (void 0 !== pI ? rI.call(II, JI, iI, pI) : rI.call(II, JI, iI))
        }))
      }

      function wi(II) {
        try {
          II()
        } catch (II) {
          if (!(II instanceof DOMException && "SecurityError" === II.name)) throw II
        }
      }

      function Mi(II) {
        II.forEach((II => {
          if ("function" == typeof II) try {
            II()
          } catch (II) {}
        }))
      }
      var ui = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        xi = {
          map: {},
          getId: () => (console.warn(ui), -1),
          YG: () => (console.warn(ui), null),
          removeNodeFromMap() {
            console.warn(ui)
          },
          has: () => (console.warn(ui), !1),
          reset() {
            console.warn(ui)
          }
        };

      function ki(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          pI = null,
          rI = 0;
        return function() {
          for (var mI = arguments.length, EI = new Array(mI), gI = 0; gI < mI; gI++) EI[gI] = arguments[gI];
          const wI = Date.now();
          rI || !1 !== iI.leading || (rI = wI);
          const MI = JI - (wI - rI),
            uI = this;
          0 >= MI || MI > JI ? (pI && (clearTimeout(pI), pI = null), rI = wI, II.apply(uI, EI)) : pI || !1 === iI.trailing || (pI = setTimeout((() => {
            rI = !1 === iI.leading ? 0 : Date.now(), pI = null, II.apply(uI, EI)
          }), MI))
        }
      }

      function ei(II, JI, iI, pI) {
        let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const mI = rI.Object.getOwnPropertyDescriptor(II, JI),
          EI = () => ei(II, JI, mI || {}, !0);
        if (pI) return rI.Object.defineProperty(II, JI, iI), EI;
        const gI = function(II) {
          let JI = "function" == typeof II.setTimeout ? II.setTimeout : void 0;
          try {
            var iI, pI;
            const rI = null === (iI = II.Zone) || void 0 === iI || null === (pI = iI.__symbol__) || void 0 === pI ? void 0 : pI.call(iI, "setTimeout"),
              mI = rI ? II[rI] : void 0;
            "function" == typeof mI && (JI = mI)
          } catch (II) {}
          if (!JI) return () => {};
          const rI = JI;
          return JI => {
            try {
              rI.call(II, JI, 0)
            } catch (II) {}
          }
        }(rI);
        return rI.Object.defineProperty(II, JI, {
          set(II) {
            if (gI((() => {
                try {
                  iI.set.call(this, II)
                } catch (II) {}
              })), mI && mI.set) {
              if (mI.get) try {
                mI.get.call(this)
              } catch (II) {
                return
              }
              mI.set.call(this, II)
            }
          }
        }), EI
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (xi = new Proxy(xi, {
        get: (II, JI, iI) => ("map" === JI && console.warn(ui), Reflect.get(II, JI, iI))
      }));
      var Pi = Date.now;

      function Di(II) {
        var JI, iI, pI, rI;
        const mI = II.document;
        return {
          left: mI.scrollingElement ? mI.scrollingElement.scrollLeft : void 0 !== II.pageXOffset ? II.pageXOffset : mI.documentElement.scrollLeft || (null == mI ? void 0 : mI.body) && (null === (JI = FI.parentElement(mI.body)) || void 0 === JI ? void 0 : JI.scrollLeft) || (null == mI || null === (iI = mI.body) || void 0 === iI ? void 0 : iI.scrollLeft) || 0,
          top: mI.scrollingElement ? mI.scrollingElement.scrollTop : void 0 !== II.pageYOffset ? II.pageYOffset : (null == mI ? void 0 : mI.documentElement.scrollTop) || (null == mI ? void 0 : mI.body) && (null === (pI = FI.parentElement(mI.body)) || void 0 === pI ? void 0 : pI.scrollTop) || (null == mI || null === (rI = mI.body) || void 0 === rI ? void 0 : rI.scrollTop) || 0
        }
      }

      function Li() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function Xi() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function Hi(II) {
        return II ? II.nodeType === II.ELEMENT_NODE ? II : FI.parentElement(II) : null
      }

      function qi(II, JI, iI, pI) {
        if (!II) return !1;
        const rI = Hi(II);
        if (!rI) return !1;
        try {
          if ("string" == typeof JI) {
            if (rI.classList.contains(JI)) return !0;
            if (pI && null !== rI.closest("." + JI)) return !0
          } else if (QJ(rI, JI, pI)) return !0
        } catch (II) {}
        if (iI) {
          if (rI.matches(iI)) return !0;
          if (pI && null !== rI.closest(iI)) return !0
        }
        return !1
      }

      function Zi(II, JI, iI) {
        return !("TITLE" !== II.tagName || !iI.headTitleMutations) || -2 === JI.getId(II)
      }

      function Ki(II, JI) {
        if (EJ(II)) return !1;
        const iI = JI.getId(II);
        if (!JI.has(iI)) return !0;
        const pI = FI.parentNode(II);
        return (!pI || pI.nodeType !== II.DOCUMENT_NODE) && (!pI || Ki(pI, JI))
      }

      function yi(II) {
        return Boolean(II.changedTouches)
      }

      function ci(II, JI) {
        return Boolean("IFRAME" === II.nodeName && JI.getMeta(II))
      }

      function ni(II, JI) {
        return Boolean("LINK" === II.nodeName && II.nodeType === II.ELEMENT_NODE && II.getAttribute && "stylesheet" === II.getAttribute("rel") && JI.getMeta(II))
      }

      function Ci(II) {
        return !!II && (II instanceof mi && "shadowRoot" in II ? Boolean(II.shadowRoot) : Boolean(FI.shadowRoot(II)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (Pi = () => (new Date).getTime());
      var Fi = class {
        constructor() {
          rJ(this, "id", 1), rJ(this, "styleIDMap", new WeakMap), rJ(this, "idStyleMap", new Map)
        }
        getId(II) {
          var JI;
          return null !== (JI = this.styleIDMap.get(II)) && void 0 !== JI ? JI : -1
        }
        has(II) {
          return this.styleIDMap.has(II)
        }
        add(II, JI) {
          if (this.has(II)) return this.getId(II);
          let iI;
          return iI = void 0 === JI ? this.id++ : JI, this.styleIDMap.set(II, iI), this.idStyleMap.set(iI, II), iI
        }
        getStyle(II) {
          return this.idStyleMap.get(II) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function Ni(II) {
        var JI;
        let iI = null;
        return "getRootNode" in II && (null === (JI = FI.getRootNode(II)) || void 0 === JI ? void 0 : JI.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && FI.host(FI.getRootNode(II)) && (iI = FI.host(FI.getRootNode(II))), iI
      }

      function Ai(II) {
        const JI = II.ownerDocument;
        if (!JI) return !1;
        if (FI.contains(JI, II)) return !0;
        const iI = FI.isConnected(II);
        return "boolean" == typeof iI ? iI : function(II) {
          const JI = II.ownerDocument;
          if (!JI) return !1;
          const iI = function(II) {
            let JI, iI = II;
            for (; JI = Ni(iI);) iI = JI;
            return iI
          }(II);
          return FI.contains(JI, iI)
        }(II)
      }

      function Vi(II) {
        return "__ln" in II
      }
      var bi, Wi = class {
          constructor() {
            rJ(this, "length", 0), rJ(this, "head", null), rJ(this, "tail", null)
          }
          get(II) {
            if (II >= this.length) throw new Error("Position outside of list range");
            let JI = this.head;
            for (let iI = 0; II > iI; iI++) JI = (null == JI ? void 0 : JI.next) || null;
            return JI
          }
          addNode(II) {
            const JI = {
              value: II,
              previous: null,
              next: null
            };
            if (II.__ln = JI, II.previousSibling && Vi(II.previousSibling)) {
              const iI = II.previousSibling.__ln.next;
              JI.next = iI, JI.previous = II.previousSibling.__ln, II.previousSibling.__ln.next = JI, iI && (iI.previous = JI)
            } else if (II.nextSibling && Vi(II.nextSibling) && II.nextSibling.__ln.previous) {
              const iI = II.nextSibling.__ln.previous;
              JI.previous = iI, JI.next = II.nextSibling.__ln, II.nextSibling.__ln.previous = JI, iI && (iI.next = JI)
            } else this.head && (this.head.previous = JI), JI.next = this.head, this.head = JI;
            null === JI.next && (this.tail = JI), this.length++
          }
          removeNode(II) {
            const JI = II.__ln;
            this.head && (JI.previous ? (JI.previous.next = JI.next, JI.next ? JI.next.previous = JI.previous : this.tail = JI.previous) : (this.head = JI.next, this.head ? this.head.previous = null : this.tail = null), II.__ln && delete II.__ln, this.length--)
          }
        },
        Gi = (II, JI) => `${II}@${JI}`,
        ji = class {
          constructor() {
            rJ(this, "frozen", !1), rJ(this, "locked", !1), rJ(this, "texts", []), rJ(this, "attributes", []), rJ(this, "attributeMap", new WeakMap), rJ(this, "generatedAttributes", new WeakMap), rJ(this, "removes", []), rJ(this, "mapRemoves", new Set), rJ(this, "movedMap", {}), rJ(this, "addedSet", new Set), rJ(this, "movedSet", new Set), rJ(this, "droppedSet", new Set), rJ(this, "removesSubTreeCache", new Set), rJ(this, "mutationCb", void 0), rJ(this, "blockClass", void 0), rJ(this, "blockSelector", void 0), rJ(this, "maskTextClass", void 0), rJ(this, "maskTextSelector", void 0), rJ(this, "inlineStylesheet", void 0), rJ(this, "maskInputOptions", void 0), rJ(this, "maskTextFn", void 0), rJ(this, "maskInputFn", void 0), rJ(this, "maskAllElementAttributes", void 0), rJ(this, "maskAttributeFn", void 0), rJ(this, "keepIframeSrcFn", void 0), rJ(this, "recordCanvas", void 0), rJ(this, "canvasMaskingConfigured", void 0), rJ(this, "inlineImages", void 0), rJ(this, "slimDOMOptions", void 0), rJ(this, "dataURLOptions", void 0), rJ(this, "doc", void 0), rJ(this, "mirror", void 0), rJ(this, "iframeManager", void 0), rJ(this, "stylesheetManager", void 0), rJ(this, "shadowDomManager", void 0), rJ(this, "canvasManager", void 0), rJ(this, "processedNodeManager", void 0), rJ(this, "unattachedDoc", void 0), rJ(this, "canvasManagerReleased", !1), rJ(this, "processMutations", (II => {
              II.forEach(this.processMutation), this.emit()
            })), rJ(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const II = NI(),
                JI = WI();
              try {
                this.processBufferedMutations()
              } finally {
                iI = NI() - II, pI = JI, jI > 0 || GI(iI, null != pI ? pI : AI) || iI > OI.slowestBatchMs && (OI.slowestBatchMs = iI)
              }
              var iI, pI
            })), rJ(this, "processBufferedMutations", (() => {
              const II = [],
                JI = new Set,
                iI = new Wi,
                pI = II => {
                  let JI = II,
                    iI = -2;
                  for (; - 2 === iI;) JI = JI && JI.nextSibling, iI = JI && this.mirror.getId(JI);
                  return iI
                };
              let rI;
              const mI = mI => {
                var EI;
                const gI = FI.parentNode(mI);
                if (!gI || !Ai(mI) || "TEXTAREA" === gI.tagName) return;
                if (this.isBlockedAtEmission(gI)) return;
                const wI = EJ(gI) ? this.mirror.getId(Ni(mI)) : this.mirror.getId(gI),
                  MI = pI(mI);
                if (-1 === wI || -1 === MI) return iI.addNode(mI);
                null !== (EI = rI) && void 0 !== EI || (rI = {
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
                  onSerialize: II => {
                    ci(II, this.mirror) && this.iframeManager.addIframe(II), ni(II, this.mirror) && this.stylesheetManager.trackLinkElement(II), Ci(II) && !qi(II, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(FI.shadowRoot(II), this.doc)
                  },
                  onIframeLoad: (II, JI) => {
                    this.iframeManager.attachIframe(II, JI), this.shadowDomManager.observeAttachShadow(II)
                  },
                  onIframeListenerRegistered: (II, JI) => {
                    this.iframeManager.registerLoadListenerDisposer(II, JI)
                  },
                  onStylesheetLoad: (II, JI) => {
                    this.stylesheetManager.attachLinkElement(II, JI)
                  }
                });
                const uI = ii(mI, rI);
                uI && (II.push({
                  parentId: wI,
                  nextId: MI,
                  node: uI
                }), JI.add(uI.id))
              };
              for (const wI of this.mapRemoves) this.mapRemoves.delete(wI), this.mirror.removeNodeFromMap(wI);
              for (const wI of this.movedSet) fi(this.removesSubTreeCache, wI) && !this.movedSet.has(FI.parentNode(wI)) || mI(wI);
              for (const wI of this.addedSet) si(this.droppedSet, wI) || fi(this.removesSubTreeCache, wI) ? si(this.movedSet, wI) ? mI(wI) : this.droppedSet.add(wI) : mI(wI);
              let EI = null;
              for (; iI.length;) {
                let II = null;
                if (EI) {
                  const JI = this.mirror.getId(FI.parentNode(EI.value)),
                    iI = pI(EI.value); - 1 !== JI && -1 !== iI && (II = EI)
                }
                if (!II) {
                  let JI = iI.tail;
                  for (; JI;) {
                    const iI = JI;
                    if (JI = JI.previous, iI) {
                      const JI = this.mirror.getId(FI.parentNode(iI.value));
                      if (-1 === pI(iI.value)) continue;
                      if (-1 !== JI) {
                        II = iI;
                        break
                      } {
                        const JI = FI.parentNode(iI.value);
                        if (JI && JI.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const pI = FI.host(JI);
                          if (-1 !== this.mirror.getId(pI)) {
                            II = iI;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!II) {
                  for (; iI.head;) iI.removeNode(iI.head.value);
                  break
                }
                EI = II.previous, iI.removeNode(II.value), mI(II.value)
              }
              const gI = {
                texts: this.texts.filter((II => !this.isBlockedAtEmission(II.node))).map((II => {
                  const JI = II.node,
                    iI = FI.parentNode(JI);
                  return iI && "TEXTAREA" === iI.tagName && this.genTextAreaValueMutation(iI), {
                    id: this.mirror.getId(JI),
                    value: II.value
                  }
                })).filter((II => !JI.has(II.id))).filter((II => this.mirror.has(II.id))),
                attributes: this.attributes.filter((II => !this.isBlockedAtEmission(II.node))).map((II => {
                  const {
                    attributes: JI
                  } = II;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof JI.style) {
                    const iI = JSON.stringify(II.styleDiff),
                      pI = JSON.stringify(II._unchangedStyles);
                    JI.style.length > iI.length && (iI + pI).split("var(").length === JI.style.split("var(").length && (JI.style = II.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [pI, rI] of Object.entries(JI))
                      if ("string" == typeof rI || null === rI) {
                        var iI;
                        JI[pI] = KJ({
                          element: II.node,
                          name: pI,
                          value: rI,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (iI = this.generatedAttributes.get(II.node)) || void 0 === iI ? void 0 : iI.has(pI)
                        })
                      } return {
                    id: this.mirror.getId(II.node),
                    attributes: JI
                  }
                })).filter((II => !JI.has(II.id))).filter((II => this.mirror.has(II.id))),
                removes: this.removes,
                adds: II
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (gI.texts.length || gI.attributes.length || gI.removes.length || gI.adds.length) && this.mutationCb(gI)
            })), rJ(this, "bufferBelongsToIframe", (II => this.doc === II.contentDocument)), rJ(this, "genTextAreaValueMutation", (II => {
              let JI = this.attributeMap.get(II);
              JI || (JI = {
                node: II,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(JI), this.attributeMap.set(II, JI));
              const iI = Array.from(FI.childNodes(II), (II => FI.textContent(II) || "")).join("");
              JI.attributes.value = qJ({
                element: II,
                maskInputOptions: this.maskInputOptions,
                tagName: II.tagName,
                type: cJ(II),
                value: iI,
                maskInputFn: this.maskInputFn
              })
            })), rJ(this, "processMutation", (II => {
              if (!Zi(II.target, this.mirror, this.slimDOMOptions)) switch (II.type) {
                case "characterData": {
                  const JI = FI.textContent(II.target);
                  qi(II.target, this.blockClass, this.blockSelector, !1) || JI === II.oldValue || this.texts.push({
                    value: UJ(II.target, this.maskTextClass, this.maskTextSelector, !0) && JI ? this.maskTextFn ? this.maskTextFn(JI, Hi(II.target)) : JI.replace(/[\S]/g, "*") : JI,
                    node: II.target
                  });
                  break
                }
                case "attributes": {
                  var JI;
                  const pI = II.target,
                    rI = hJ(pI.tagName),
                    mI = II.attributeName,
                    EI = null !== (JI = II.attributeNamespace) && void 0 !== JI ? JI : null;
                  let gI = function(II, JI, iI) {
                      if (!iI) return JI;
                      const pI = II.getAttributeNodeNS(iI, JI);
                      if (pI) return pI.name;
                      if ("http://www.w3.org/1999/xlink" === iI) return `xlink:${JI}`;
                      if ("http://www.w3.org/XML/1998/namespace" === iI) return `xml:${JI}`;
                      if ("http://www.w3.org/2000/xmlns/" === iI) return "xmlns" === JI ? JI : `xmlns:${JI}`;
                      const rI = II.lookupPrefix(iI);
                      return rI ? `${rI}:${JI}` : JI
                    }(pI, mI, EI),
                    wI = EI ? pI.getAttributeNS(EI, mI) : II.target.getAttribute(mI);
                  if ("value" === gI) {
                    const II = pI,
                      JI = cJ(II);
                    wI = qJ({
                      element: II,
                      maskInputOptions: this.maskInputOptions,
                      tagName: pI.tagName,
                      type: JI,
                      value: wI,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (qi(II.target, this.blockClass, this.blockSelector, !1) || wI === II.oldValue) return;
                  let MI = this.attributeMap.get(II.target);
                  const uI = "iframe" === rI && "src" === gI;
                  if (uI && !this.keepIframeSrcFn(wI) && pI.contentDocument) return;
                  if ("type" === gI && "input" === rI && "password" === (II.oldValue || "").toLowerCase() && pI.setAttribute("data-rr-is-password", "true"), !YJ(rI, gI)) {
                    var iI;
                    MI || (MI = {
                      node: II.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(MI), this.attributeMap.set(II.target, MI));
                    const JI = OJ(this.doc, rI, hJ(gI), wI, pI, this.dataURLOptions);
                    if (uI && !this.keepIframeSrcFn(wI) && (gI = "rr_src"), MI.attributes[gI] = JI, null === (iI = this.generatedAttributes.get(II.target)) || void 0 === iI || iI.delete(gI), "style" === gI) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (II) {
                        this.unattachedDoc = this.doc
                      }
                      const JI = this.unattachedDoc.createElement("span"),
                        iI = pI.style;
                      II.oldValue && (JI.style.cssText = II.oldValue);
                      for (const II of Array.from(iI)) {
                        const pI = iI.getPropertyValue(II),
                          rI = iI.getPropertyPriority(II);
                        pI !== JI.style.getPropertyValue(II) || rI !== JI.style.getPropertyPriority(II) ? MI.styleDiff[II] = "" === rI ? pI : [pI, rI] : MI._unchangedStyles[II] = [pI, rI]
                      }
                      for (const II of Array.from(JI.style)) "" === iI.getPropertyValue(II) && (MI.styleDiff[II] = !1)
                    } else if ("open" === gI && "dialog" === rI) {
                      MI.attributes.rr_open_mode = pI.matches("dialog:modal") ? "modal" : "non-modal";
                      let JI = this.generatedAttributes.get(II.target);
                      JI || (JI = new Set, this.generatedAttributes.set(II.target, JI)), JI.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (qi(II.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === II.target.tagName) return void this.genTextAreaValueMutation(II.target);
                  II.addedNodes.forEach((JI => this.genAdds(JI, II.target))), II.removedNodes.forEach((JI => {
                    const iI = this.mirror.getId(JI),
                      pI = EJ(II.target) ? this.mirror.getId(FI.host(II.target)) : this.mirror.getId(II.target);
                    qi(II.target, this.blockClass, this.blockSelector, !1) || Zi(JI, this.mirror, this.slimDOMOptions) || ! function(II, JI) {
                      return -1 !== JI.getId(II)
                    }(JI, this.mirror) || (this.addedSet.has(JI) ? (oi(this.addedSet, JI), this.droppedSet.add(JI)) : this.addedSet.has(II.target) && -1 === iI || Ki(II.target, this.mirror) || (this.movedSet.has(JI) && this.movedMap[Gi(iI, pI)] ? oi(this.movedSet, JI) : (this.removes.push({
                      parentId: pI,
                      id: iI,
                      isShadow: !(!EJ(II.target) || !gJ(II.target)) || void 0
                    }), function(II, JI) {
                      const iI = [II];
                      for (; iI.length;) {
                        const II = iI.pop();
                        JI.has(II) || (JI.add(II), FI.childNodes(II).forEach((II => iI.push(II))))
                      }
                    }(JI, this.removesSubTreeCache))), this.mapRemoves.add(JI))
                  }))
              }
            })), rJ(this, "genAdds", ((II, JI) => {
              if (!this.processedNodeManager.inOtherBuffer(II, this)) {
                if (this.addedSet.has(II)) return this.addedSet.delete(II), void this.addedSet.add(II);
                if (!this.movedSet.has(II)) {
                  if (this.mirror.hasNode(II)) {
                    if (Zi(II, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(II);
                    let iI = null;
                    JI && this.mirror.hasNode(JI) && (iI = this.mirror.getId(JI)), iI && -1 !== iI && (this.movedMap[Gi(this.mirror.getId(II), iI)] = !0)
                  } else this.addedSet.add(II), this.droppedSet.delete(II);
                  if (!qi(II, this.blockClass, this.blockSelector, !1)) {
                    if (II.nodeType === II.TEXT_NODE) return;
                    const JI = FI.childNodes(II);
                    for (let II = 0, iI = JI.length; iI > II; II++) {
                      const iI = JI[II];
                      iI && this.genAdds(iI)
                    }
                    if (Ci(II)) {
                      const JI = FI.childNodes(FI.shadowRoot(II));
                      for (let iI = 0, pI = JI.length; pI > iI; iI++) {
                        const pI = JI[iI];
                        pI && (this.processedNodeManager.add(pI, this), this.genAdds(pI, II))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(II) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((JI => {
              this[JI] = II[JI]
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
            for (const II of this.mapRemoves) this.mapRemoves.delete(II), this.mirror.removeNodeFromMap(II)
          }
          isBlockedAtEmission(II) {
            const JI = this.blockClass,
              iI = JI && "string" != typeof JI && (JI.global || JI.sticky) ? new RegExp(JI) : null;
            for (; II;) {
              if (iI && (iI.lastIndex = 0), qi(II, iI || JI, this.blockSelector, !0)) return !0;
              const pI = "getRootNode" in II ? FI.getRootNode(II) : null;
              II = (null == pI ? void 0 : pI.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? FI.host(pI) : null
            }
            return !1
          }
        };

      function oi(II, JI) {
        const iI = [JI];
        for (; iI.length;) {
          const JI = iI.pop();
          if (II.delete(JI), JI.nodeType === JI.TEXT_NODE) continue;
          const pI = FI.childNodes(JI);
          for (let II = 0, rI = pI.length; rI > II; II++) {
            const JI = pI[II];
            JI && iI.push(JI)
          }
        }
      }

      function fi(II, JI, iI) {
        return 0 !== II.size && function(II, JI) {
          const iI = FI.parentNode(JI);
          return !!iI && II.has(iI)
        }(II, JI)
      }

      function si(II, JI) {
        if (0 === II.size) return !1;
        let iI = FI.parentNode(JI);
        for (; iI;) {
          if (II.has(iI)) return !0;
          iI = FI.parentNode(iI)
        }
        return !1
      }
      var ti = function(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return bi ? function() {
            try {
              return II(...arguments)
            } catch (II) {
              if (bi && !0 === bi(II, JI)) return;
              throw II
            }
          } : II
        },
        Si = [];

      function Ti(II) {
        try {
          if ("composedPath" in II) {
            const JI = II.composedPath();
            if (JI.length) return JI[0]
          } else if ("path" in II && II.path.length) return II.path[0]
        } catch (II) {}
        return II && II.target
      }

      function di(II, JI) {
        const iI = new ji;
        let pI;
        iI.init(II);
        try {
          pI = new(nI())(ti(iI.processMutations.bind(iI)));
          const rI = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return II.attributeFilter && II.attributeFilter.length > 0 && (rI.attributeFilter = II.attributeFilter), pI.observe(JI, rI), Si.push(iI), {
            observer: pI,
            buffer: iI
          }
        } catch (II) {
          try {
            null == pI || pI.disconnect(), iI.destroy(), iI.reset()
          } catch (II) {}
          throw II
        }
      }

      function ai(II) {
        let {
          scrollCb: JI,
          doc: iI,
          mirror: pI,
          blockClass: rI,
          blockSelector: mI,
          sampling: EI
        } = II;
        const gI = new Map,
          wI = II => {
            const EI = Ti(II);
            if (!EI || qi(EI, rI, mI, !0)) return;
            const wI = pI.getId(EI);
            let MI, uI;
            if (EI === iI && iI.defaultView) {
              const II = Di(iI.defaultView);
              MI = II.left, uI = II.top
            } else MI = EI.scrollLeft, uI = EI.scrollTop;
            const xI = `${MI},${uI}`;
            gI.get(wI) !== xI && (gI.set(wI, xI), JI({
              id: wI,
              x: MI,
              y: uI
            }))
          },
          MI = [Ei("scroll", ti(ki(ti((II => wI(II))), EI.scroll || 100)), iI)];
        return "onscrollend" in iI && MI.push(Ei("scrollend", ti(wI), iI)), () => MI.forEach((II => II()))
      }

      function Oi(II, JI) {
        for (let iI = Si.length - 1; iI >= 0; iI--) {
          const pI = Si[iI];
          if (!pI) continue;
          let rI = pI.bufferBelongsToIframe(II);
          !rI && JI && JI.has(pI.bufferDoc()) && (rI = !0), rI && (pI.reset(), Si.splice(iI, 1))
        }
      }
      var Yi = ["INPUT", "TEXTAREA", "SELECT"],
        Ri = new WeakMap;

      function Qi(II) {
        return function II(JI, iI) {
          if (Bi("CSSGroupingRule") && JI.parentRule instanceof CSSGroupingRule || Bi("CSSMediaRule") && JI.parentRule instanceof CSSMediaRule || Bi("CSSSupportsRule") && JI.parentRule instanceof CSSSupportsRule || Bi("CSSConditionRule") && JI.parentRule instanceof CSSConditionRule) {
            const pI = Array.from(JI.parentRule.cssRules).indexOf(JI);
            return iI.unshift(pI), II(JI.parentRule, iI)
          }
          if (JI.parentStyleSheet) {
            const II = Array.from(JI.parentStyleSheet.cssRules).indexOf(JI);
            iI.unshift(II)
          }
          return iI
        }(II, [])
      }

      function Ui(II, JI, iI) {
        let pI, rI;
        return II ? (II.ownerNode ? pI = JI.getId(II.ownerNode) : rI = iI.getId(II), {
          styleId: rI,
          id: pI
        }) : {}
      }

      function li(II, JI) {
        let {
          mirror: iI,
          stylesheetManager: pI
        } = II;
        var rI, mI;
        let EI = null;
        EI = iI.getId("#document" === JI.nodeName ? JI : FI.host(JI));
        const gI = "#document" === JI.nodeName ? null === (rI = JI.defaultView) || void 0 === rI ? void 0 : rI.Document : null === (mI = JI.ownerDocument) || void 0 === mI || null === (mI = mI.defaultView) || void 0 === mI ? void 0 : mI.ShadowRoot,
          wI = (null == gI ? void 0 : gI.prototype) ? Object.getOwnPropertyDescriptor(null == gI ? void 0 : gI.prototype, "adoptedStyleSheets") : void 0;
        return null !== EI && -1 !== EI && gI && wI ? (Object.defineProperty(JI, "adoptedStyleSheets", {
          configurable: wI.configurable,
          enumerable: wI.enumerable,
          get() {
            var II;
            return null === (II = wI.get) || void 0 === II ? void 0 : II.call(this)
          },
          set(II) {
            let JI;
            try {
              var iI;
              JI = null === (iI = wI.set) || void 0 === iI ? void 0 : iI.call(this, II)
            } catch (II) {
              if (II && "object" == typeof II && "NotAllowedError" === II.name) return;
              throw II
            }
            if (null !== EI && -1 !== EI) try {
              pI.adoptStyleSheets(II, EI)
            } catch (II) {}
            return JI
          }
        }), ti((() => {
          Object.defineProperty(JI, "adoptedStyleSheets", {
            configurable: wI.configurable,
            enumerable: wI.enumerable,
            get: wI.get,
            set: wI.set
          })
        }))) : () => {}
      }
      var vi = new Set;

      function zi(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const iI = II.doc.defaultView;
        if (!iI) return () => {};
        let rI, mI;
        ! function(II, JI) {
          const {
            mutationCb: iI,
            mousemoveCb: pI,
            mouseInteractionCb: rI,
            scrollCb: mI,
            viewportResizeCb: EI,
            inputCb: gI,
            mediaInteractionCb: wI,
            styleSheetRuleCb: MI,
            styleDeclarationCb: uI,
            canvasMutationCb: xI,
            fontCb: kI,
            selectionCb: eI,
            customElementCb: PI
          } = II;
          II.mutationCb = function() {
            JI.mutation && JI.mutation(...arguments), iI(...arguments)
          }, II.mousemoveCb = function() {
            JI.mousemove && JI.mousemove(...arguments), pI(...arguments)
          }, II.mouseInteractionCb = function() {
            JI.mouseInteraction && JI.mouseInteraction(...arguments), rI(...arguments)
          }, II.scrollCb = function() {
            JI.scroll && JI.scroll(...arguments), mI(...arguments)
          }, II.viewportResizeCb = function() {
            JI.viewportResize && JI.viewportResize(...arguments), EI(...arguments)
          }, II.inputCb = function() {
            JI.input && JI.input(...arguments), gI(...arguments)
          }, II.mediaInteractionCb = function() {
            JI.mediaInteaction && JI.mediaInteaction(...arguments), wI(...arguments)
          }, II.styleSheetRuleCb = function() {
            JI.styleSheetRule && JI.styleSheetRule(...arguments), MI(...arguments)
          }, II.styleDeclarationCb = function() {
            JI.styleDeclaration && JI.styleDeclaration(...arguments), uI(...arguments)
          }, II.canvasMutationCb = function() {
            JI.canvasMutation && JI.canvasMutation(...arguments), xI(...arguments)
          }, II.fontCb = function() {
            JI.font && JI.font(...arguments), kI(...arguments)
          }, II.selectionCb = function() {
            JI.selection && JI.selection(...arguments), eI(...arguments)
          }, II.customElementCb = function() {
            JI.customElement && JI.customElement(...arguments), PI(...arguments)
          }
        }(II, JI);
        const EI = [],
          gI = ti((() => {
            try {
              if (mI) try {
                mI.destroy(), mI.reset()
              } finally {
                const II = Si.indexOf(mI); - 1 !== II && Si.splice(II, 1)
              }
              II.shadowDomManager.resetForDoc(II.doc), null == rI || rI.disconnect()
            } finally {
              Mi(EI)
            }
          })),
          xI = (II, JI) => {
            const iI = ti((() => {
              try {
                return JI()
              } catch (JI) {
                throw vi.add(II), JI
              }
            }))();
            "function" == typeof iI && EI.push(iI)
          };
        try {
          if (II.recordDOM && xI("mutation", (() => {
              const JI = di(II, II.doc);
              rI = JI.observer, mI = JI.buffer
            })), xI("move", (() => function(II) {
              let {
                mousemoveCb: JI,
                sampling: iI,
                doc: pI,
                mirror: rI
              } = II;
              if (!1 === iI.mousemove) return () => {};
              const mI = "number" == typeof iI.mousemove ? iI.mousemove : 50,
                EI = "number" == typeof iI.mousemoveCallback ? iI.mousemoveCallback : 500;
              let gI, MI = [];
              const uI = ki(ti((II => {
                  const iI = Date.now() - gI;
                  JI(MI.map((II => (II.timeOffset -= iI, II))), II), MI = [], gI = null
                })), EI),
                xI = ti(ki(ti((II => {
                  const JI = Ti(II),
                    {
                      clientX: iI,
                      clientY: pI
                    } = yi(II) ? II.changedTouches[0] : II;
                  gI || (gI = Pi()), MI.push({
                    x: iI,
                    y: pI,
                    id: rI.getId(JI),
                    timeOffset: Pi() - gI
                  }), uI("undefined" != typeof DragEvent && II instanceof DragEvent ? wI.Drag : II instanceof MouseEvent ? wI.MouseMove : wI.TouchMove)
                })), mI, {
                  trailing: !1
                })),
                kI = [Ei("mousemove", xI, pI), Ei("touchmove", xI, pI), Ei("drag", xI, pI)];
              return ti((() => {
                kI.forEach((II => II()))
              }))
            }(II))), xI("mouseInteraction", (() => function(II) {
              let {
                mouseInteractionCb: JI,
                doc: iI,
                mirror: rI,
                blockClass: mI,
                blockSelector: EI,
                sampling: gI
              } = II;
              if (!1 === gI.mouseInteraction) return () => {};
              const wI = !0 === gI.mouseInteraction || void 0 === gI.mouseInteraction ? {} : gI.mouseInteraction,
                xI = [];
              let kI = null;
              return Object.keys(MI).filter((II => Number.isNaN(Number(II)) && !II.endsWith("_Departed") && !1 !== wI[II])).forEach((II => {
                let gI = hJ(II);
                const wI = (II => iI => {
                  const gI = Ti(iI);
                  if (qi(gI, mI, EI, !0)) return;
                  let wI = null,
                    xI = II;
                  if ("pointerType" in iI) {
                    switch (iI.pointerType) {
                      case "mouse":
                        wI = uI.Mouse;
                        break;
                      case "touch":
                        wI = uI.Touch;
                        break;
                      case "pen":
                        wI = uI.Pen
                    }
                    wI === uI.Touch && (MI[II] === MI.MouseDown ? xI = "TouchStart" : MI[II] === MI.MouseUp && (xI = "TouchEnd"))
                  } else yi(iI) && (wI = uI.Touch);
                  null !== wI ? (kI = wI, (xI.startsWith("Touch") && wI === uI.Touch || xI.startsWith("Mouse") && wI === uI.Mouse) && (wI = null)) : MI[II] === MI.Click && (wI = kI, kI = null);
                  const eI = yi(iI) ? iI.changedTouches[0] : iI;
                  if (!eI) return;
                  const PI = rI.getId(gI),
                    {
                      clientX: DI,
                      clientY: LI
                    } = eI;
                  ti(JI)(pI({
                    type: MI[xI],
                    id: PI,
                    x: DI,
                    y: LI
                  }, null !== wI && {
                    pointerType: wI
                  }))
                })(II);
                if (window.PointerEvent) switch (MI[II]) {
                  case MI.MouseDown:
                  case MI.MouseUp:
                    gI = gI.replace("mouse", "pointer");
                    break;
                  case MI.TouchStart:
                  case MI.TouchEnd:
                    return
                }
                xI.push(Ei(gI, wI, iI))
              })), ti((() => {
                xI.forEach((II => II()))
              }))
            }(II))), xI("scroll", (() => ai(II))), xI("viewportResize", (() => function(II, JI) {
              let {
                viewportResizeCb: iI
              } = II, {
                win: pI
              } = JI, rI = -1, mI = -1;
              return Ei("resize", ti(ki(ti((() => {
                const II = Li(),
                  JI = Xi();
                rI === II && mI === JI || (iI({
                  width: Number(JI),
                  height: Number(II)
                }), rI = II, mI = JI)
              })), 200)), pI)
            }(II, {
              win: iI
            }))), xI("input", (() => function(II) {
              let {
                inputCb: JI,
                doc: iI,
                mirror: rI,
                blockClass: mI,
                blockSelector: EI,
                ignoreClass: gI,
                ignoreSelector: wI,
                maskInputOptions: MI,
                maskInputFn: uI,
                sampling: xI,
                userTriggeredOnInput: kI
              } = II;

              function eI(II) {
                let JI = Ti(II);
                const pI = II.isTrusted,
                  rI = iI.defaultView;
                if (JI && rI && !(JI instanceof rI.HTMLElement)) return;
                const xI = JI && JI.tagName;
                if (JI && "OPTION" === xI && (JI = FI.parentElement(JI)), !JI || !xI || 0 > Yi.indexOf(xI) || qi(JI, mI, EI, !0)) return;
                if (JI.classList.contains(gI) || wI && JI.matches(wI)) return;
                let eI = JI.value,
                  DI = !1;
                const LI = cJ(JI) || "";
                "radio" === LI || "checkbox" === LI ? DI = JI.checked : (MI[xI.toLowerCase()] || MI[LI]) && (eI = qJ({
                  element: JI,
                  maskInputOptions: MI,
                  tagName: xI,
                  type: LI,
                  value: eI,
                  maskInputFn: uI
                })), PI(JI, kI ? {
                  text: eI,
                  isChecked: DI,
                  userTriggered: pI
                } : {
                  text: eI,
                  isChecked: DI
                });
                const XI = JI.name;
                "radio" === LI && XI && DI && iI.querySelectorAll(`input[type="radio"][name="${XI}"]`).forEach((II => {
                  if (II !== JI) {
                    const JI = II.value;
                    PI(II, kI ? {
                      text: JI,
                      isChecked: !DI,
                      userTriggered: !1
                    } : {
                      text: JI,
                      isChecked: !DI
                    })
                  }
                }))
              }

              function PI(II, iI) {
                const mI = Ri.get(II);
                if (!mI || mI.text !== iI.text || mI.isChecked !== iI.isChecked) {
                  Ri.set(II, iI);
                  const mI = rI.getId(II);
                  ti(JI)(pI(pI({}, iI), {}, {
                    id: mI
                  }))
                }
              }
              const DI = ("last" === xI.input ? ["change"] : ["input", "change"]).map((II => Ei(II, ti(eI), iI))),
                LI = iI.defaultView;
              if (!LI) return () => {
                DI.forEach((II => II()))
              };
              const XI = LI.Object.getOwnPropertyDescriptor(LI.HTMLInputElement.prototype, "value");
              return XI && XI.set && DI.push(...[
                [LI.HTMLInputElement.prototype, "value"],
                [LI.HTMLInputElement.prototype, "checked"],
                [LI.HTMLSelectElement.prototype, "value"],
                [LI.HTMLTextAreaElement.prototype, "value"],
                [LI.HTMLSelectElement.prototype, "selectedIndex"],
                [LI.HTMLOptionElement.prototype, "selected"]
              ].map((II => ei(II[0], II[1], {
                set() {
                  ti(eI)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, LI)))), ti((() => {
                Mi(DI)
              }))
            }(II))), xI("mediaInteraction", (() => function(II) {
              let {
                mediaInteractionCb: JI,
                blockClass: iI,
                blockSelector: pI,
                mirror: rI,
                sampling: mI,
                doc: EI
              } = II;
              const gI = ti((II => ki(ti((mI => {
                  const EI = Ti(mI);
                  if (!EI || qi(EI, iI, pI, !0)) return;
                  const {
                    currentTime: gI,
                    volume: wI,
                    muted: MI,
                    playbackRate: uI,
                    loop: xI
                  } = EI;
                  JI({
                    type: II,
                    id: rI.getId(EI),
                    currentTime: gI,
                    volume: wI,
                    muted: MI,
                    playbackRate: uI,
                    loop: xI
                  })
                })), mI.media || 500))),
                wI = [Ei("play", gI(kI.Play), EI), Ei("pause", gI(kI.Pause), EI), Ei("seeked", gI(kI.Seeked), EI), Ei("volumechange", gI(kI.VolumeChange), EI), Ei("ratechange", gI(kI.RateChange), EI)];
              return ti((() => {
                wI.forEach((II => II()))
              }))
            }(II))), II.recordDOM) {
            const JI = function(II) {
              const JI = new Map,
                iI = new Set;
              let pI = !0;
              const rI = II => {
                  if (pI) try {
                    II()
                  } catch (II) {}
                },
                mI = II => {
                  var iI;
                  const pI = JI.get(II);
                  if (pI) {
                    for (; null === (iI = pI[0]) || void 0 === iI ? void 0 : iI.ready;) {
                      const II = pI.shift();
                      (null == II ? void 0 : II.emit) && rI(II.emit)
                    }
                    0 === pI.length && JI.delete(II)
                  }
                };
              return {
                queueMutation(II, iI) {
                  if (!II) return void rI(iI);
                  const pI = JI.get(II);
                  pI ? (pI.push({
                    emit: iI,
                    ready: !0
                  }), mI(II)) : rI(iI)
                },
                queuePendingMutation(EI, gI, wI) {
                  if (!pI) return () => {};
                  let MI = JI.get(EI);
                  MI || (MI = [], JI.set(EI, MI));
                  const uI = {
                    emit: gI,
                    ready: !1
                  };
                  MI.push(uI);
                  let xI, kI = !1,
                    eI = !1;
                  const PI = () => {
                    kI || eI || (kI = !0, void 0 !== xI && iI.delete(xI), uI.ready = !0, uI.emit = void 0, mI(EI))
                  };
                  try {
                    xI = II.setTimeout(PI, 5e3), kI || eI ? II.clearTimeout(xI) : iI.add(xI)
                  } catch (II) {
                    PI()
                  }
                  return JI => {
                    !eI && pI && (eI = !0, void 0 !== xI && (II.clearTimeout(xI), iI.delete(xI)), kI ? JI && rI(wI) : (uI.ready = !0, JI || (uI.emit = void 0), mI(EI)))
                  }
                },
                reset() {
                  pI = !1, iI.forEach((JI => II.clearTimeout(JI))), iI.clear(), JI.clear()
                }
              }
            }(iI);
            EI.push(JI.reset), xI("styleSheet", (() => function(II, JI) {
              let {
                styleSheetRuleCb: iI,
                mirror: pI,
                stylesheetManager: rI
              } = II, {
                win: mI,
                mutationQueue: EI
              } = JI;
              if (!mI.CSSStyleSheet || !mI.CSSStyleSheet.prototype) return () => {};
              const gI = mI.CSSStyleSheet.prototype.insertRule;
              mI.CSSStyleSheet.prototype.insertRule = new Proxy(gI, {
                apply: ti(((II, JI, mI) => {
                  const [gI] = mI, wI = II.apply(JI, mI);
                  rI.onCssomSheetMutation(JI);
                  const {
                    id: MI,
                    styleId: uI
                  } = Ui(JI, pI, rI.styleMirror);
                  return (MI && -1 !== MI || uI && -1 !== uI) && EI.queueMutation(JI, (() => iI({
                    id: MI,
                    styleId: uI,
                    adds: [{
                      rule: gI,
                      index: wI
                    }]
                  }))), wI
                }), "host")
              }), mI.CSSStyleSheet.prototype.addRule = function(II, JI) {
                let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return mI.CSSStyleSheet.prototype.insertRule.apply(this, [`${II} { ${JI} }`, iI])
              };
              const wI = mI.CSSStyleSheet.prototype.deleteRule;
              let MI, uI;
              mI.CSSStyleSheet.prototype.deleteRule = new Proxy(wI, {
                apply: ti(((II, JI, mI) => {
                  const [gI] = mI, wI = II.apply(JI, mI);
                  rI.onCssomSheetMutation(JI);
                  const {
                    id: MI,
                    styleId: uI
                  } = Ui(JI, pI, rI.styleMirror);
                  return (MI && -1 !== MI || uI && -1 !== uI) && EI.queueMutation(JI, (() => iI({
                    id: MI,
                    styleId: uI,
                    removes: [{
                      index: gI
                    }]
                  }))), wI
                }), "host")
              }), mI.CSSStyleSheet.prototype.removeRule = function(II) {
                return mI.CSSStyleSheet.prototype.deleteRule.apply(this, [II])
              }, mI.CSSStyleSheet.prototype.replace && (MI = mI.CSSStyleSheet.prototype.replace, mI.CSSStyleSheet.prototype.replace = new Proxy(MI, {
                apply: ti(((II, JI, mI) => {
                  const [gI] = mI, wI = II.apply(JI, mI);
                  try {
                    const II = null == wI ? void 0 : wI.then;
                    if (JI.ownerNode || !wI || "function" != typeof II) return wI;
                    rI.onCssomSheetMutation(JI);
                    const {
                      id: mI,
                      styleId: MI
                    } = Ui(JI, pI, rI.styleMirror);
                    if (!(mI && -1 !== mI || MI && -1 !== MI)) return wI;
                    const uI = EI.queuePendingMutation(JI, (() => iI({
                      id: mI,
                      styleId: MI,
                      replace: gI
                    })), (() => {
                      const II = xJ(JI);
                      null !== II && iI({
                        id: mI,
                        styleId: MI,
                        replace: II
                      })
                    }));
                    try {
                      II.call(wI, (() => uI(!0)), (() => uI(!1)))
                    } catch (iI) {
                      uI(!1)
                    }
                  } catch (iI) {}
                  return wI
                }), "host")
              })), mI.CSSStyleSheet.prototype.replaceSync && (uI = mI.CSSStyleSheet.prototype.replaceSync, mI.CSSStyleSheet.prototype.replaceSync = new Proxy(uI, {
                apply: ti(((II, JI, mI) => {
                  const [gI] = mI, wI = II.apply(JI, mI);
                  rI.onCssomSheetMutation(JI);
                  const {
                    id: MI,
                    styleId: uI
                  } = Ui(JI, pI, rI.styleMirror);
                  return (MI && -1 !== MI || uI && -1 !== uI) && EI.queueMutation(JI, (() => iI({
                    id: MI,
                    styleId: uI,
                    replaceSync: gI
                  }))), wI
                }), "host")
              }));
              const xI = {};
              Ip("CSSGroupingRule") ? xI.CSSGroupingRule = mI.CSSGroupingRule : (Ip("CSSMediaRule") && (xI.CSSMediaRule = mI.CSSMediaRule), Ip("CSSConditionRule") && (xI.CSSConditionRule = mI.CSSConditionRule), Ip("CSSSupportsRule") && (xI.CSSSupportsRule = mI.CSSSupportsRule));
              const kI = {};
              return Object.entries(xI).forEach((II => {
                let [JI, mI] = II;
                kI[JI] = {
                  insertRule: mI.prototype.insertRule,
                  deleteRule: mI.prototype.deleteRule
                }, mI.prototype.insertRule = new Proxy(kI[JI].insertRule, {
                  apply: ti(((II, JI, mI) => {
                    const [gI] = mI, wI = II.apply(JI, mI);
                    rI.onCssomSheetMutation(JI.parentStyleSheet);
                    const {
                      id: MI,
                      styleId: uI
                    } = Ui(JI.parentStyleSheet, pI, rI.styleMirror);
                    if (JI.parentStyleSheet && (MI && -1 !== MI || uI && -1 !== uI)) {
                      const II = [...Qi(JI), wI];
                      EI.queueMutation(JI.parentStyleSheet, (() => iI({
                        id: MI,
                        styleId: uI,
                        adds: [{
                          rule: gI,
                          index: II
                        }]
                      })))
                    }
                    return wI
                  }), "host")
                }), mI.prototype.deleteRule = new Proxy(kI[JI].deleteRule, {
                  apply: ti(((II, JI, mI) => {
                    const [gI] = mI, wI = II.apply(JI, mI);
                    rI.onCssomSheetMutation(JI.parentStyleSheet);
                    const {
                      id: MI,
                      styleId: uI
                    } = Ui(JI.parentStyleSheet, pI, rI.styleMirror);
                    if (JI.parentStyleSheet && (MI && -1 !== MI || uI && -1 !== uI)) {
                      const II = [...Qi(JI), gI];
                      EI.queueMutation(JI.parentStyleSheet, (() => iI({
                        id: MI,
                        styleId: uI,
                        removes: [{
                          index: II
                        }]
                      })))
                    }
                    return wI
                  }), "host")
                })
              })), ti((() => {
                mI.CSSStyleSheet.prototype.insertRule = gI, mI.CSSStyleSheet.prototype.deleteRule = wI, MI && (mI.CSSStyleSheet.prototype.replace = MI), uI && (mI.CSSStyleSheet.prototype.replaceSync = uI), Object.entries(xI).forEach((II => {
                  let [JI, iI] = II;
                  iI.prototype.insertRule = kI[JI].insertRule, iI.prototype.deleteRule = kI[JI].deleteRule
                }))
              }))
            }(II, {
              win: iI,
              mutationQueue: JI
            }))), xI("adoptedStyleSheet", (() => li(II, II.doc))), xI("styleDeclaration", (() => function(II, JI) {
              let {
                styleDeclarationCb: iI,
                mirror: pI,
                ignoreCSSAttributes: rI,
                stylesheetManager: mI
              } = II, {
                win: EI,
                mutationQueue: gI
              } = JI;
              const wI = EI.CSSStyleDeclaration.prototype.setProperty;
              EI.CSSStyleDeclaration.prototype.setProperty = new Proxy(wI, {
                apply: ti(((II, JI, EI) => {
                  var wI;
                  const [MI, uI, xI] = EI, kI = II.apply(JI, EI);
                  if (rI.has(MI)) return kI;
                  const eI = null === (wI = JI.parentRule) || void 0 === wI ? void 0 : wI.parentStyleSheet;
                  mI.onCssomSheetMutation(eI);
                  const {
                    id: PI,
                    styleId: DI
                  } = Ui(eI, pI, mI.styleMirror);
                  if (PI && -1 !== PI || DI && -1 !== DI) {
                    const II = Qi(JI.parentRule);
                    gI.queueMutation(eI, (() => iI({
                      id: PI,
                      styleId: DI,
                      set: {
                        property: MI,
                        value: uI,
                        priority: xI
                      },
                      index: II
                    })))
                  }
                  return kI
                }), "host")
              });
              const MI = EI.CSSStyleDeclaration.prototype.removeProperty;
              return EI.CSSStyleDeclaration.prototype.removeProperty = new Proxy(MI, {
                apply: ti(((II, JI, EI) => {
                  var wI;
                  const [MI] = EI, uI = II.apply(JI, EI);
                  if (rI.has(MI)) return uI;
                  const xI = null === (wI = JI.parentRule) || void 0 === wI ? void 0 : wI.parentStyleSheet;
                  mI.onCssomSheetMutation(xI);
                  const {
                    id: kI,
                    styleId: eI
                  } = Ui(xI, pI, mI.styleMirror);
                  if (kI && -1 !== kI || eI && -1 !== eI) {
                    const II = Qi(JI.parentRule);
                    gI.queueMutation(xI, (() => iI({
                      id: kI,
                      styleId: eI,
                      remove: {
                        property: MI
                      },
                      index: II
                    })))
                  }
                  return uI
                }), "host")
              }), ti((() => {
                EI.CSSStyleDeclaration.prototype.setProperty = wI, EI.CSSStyleDeclaration.prototype.removeProperty = MI
              }))
            }(II, {
              win: iI,
              mutationQueue: JI
            }))), II.collectFonts && xI("font", (() => function(II) {
              let {
                fontCb: JI,
                doc: iI
              } = II;
              const pI = iI.defaultView;
              if (!pI) return () => {};
              const rI = [],
                mI = new WeakMap,
                EI = pI.FontFace;
              pI.FontFace = function(II, JI, iI) {
                const pI = new EI(II, JI, iI);
                return mI.set(pI, {
                  family: II,
                  buffer: "string" != typeof JI,
                  descriptors: iI,
                  fontSource: "string" == typeof JI ? JI : JSON.stringify(Array.from(new Uint8Array(JI)))
                }), pI
              };
              const gI = CI(iI.fonts, "add", (function(II) {
                return function(iI) {
                  return setTimeout(ti((() => {
                    const II = mI.get(iI);
                    II && (JI(II), mI.delete(iI))
                  })), 0), II.apply(this, [iI])
                }
              }));
              return rI.push((() => {
                pI.FontFace = EI
              })), rI.push(gI), ti((() => {
                rI.forEach((II => II()))
              }))
            }(II)))
          }
          xI("selection", (() => function(II) {
            const {
              doc: JI,
              mirror: iI,
              blockClass: pI,
              blockSelector: rI,
              selectionCb: mI
            } = II;
            let EI = !0;
            const gI = ti((() => {
              const II = JI.getSelection();
              if (!II || EI && (null == II ? void 0 : II.isCollapsed)) return;
              EI = II.isCollapsed || !1;
              const gI = [],
                wI = II.rangeCount || 0;
              for (let JI = 0; wI > JI; JI++) {
                const {
                  startContainer: mI,
                  startOffset: EI,
                  endContainer: wI,
                  endOffset: MI
                } = II.getRangeAt(JI);
                qi(mI, pI, rI, !0) || qi(wI, pI, rI, !0) || gI.push({
                  start: iI.getId(mI),
                  startOffset: EI,
                  end: iI.getId(wI),
                  endOffset: MI
                })
              }
              mI({
                Lk: gI
              })
            }));
            return gI(), Ei("selectionchange", gI)
          }(II))), xI("customElement", (() => function(II) {
            let {
              doc: JI,
              customElementCb: iI
            } = II;
            const pI = JI.defaultView;
            return pI && pI.customElements ? CI(pI.customElements, "define", (function(II) {
              return function(JI, pI, rI) {
                try {
                  iI({
                    define: {
                      name: JI
                    }
                  })
                } catch (II) {
                  console.warn(`Custom element callback failed for ${JI}`)
                }
                return II.apply(this, [JI, pI, rI])
              }
            })) : () => {}
          }(II)));
          for (const JI of II.plugins) xI(`plugin:${JI.name}`, (() => JI.observer(JI.callback, iI, JI.options)))
        } catch (II) {
          try {
            gI()
          } catch (II) {}
          throw II
        }
        return gI
      }

      function Bi(II) {
        return void 0 !== window[II]
      }

      function Ip(II) {
        return Boolean(void 0 !== window[II] && window[II].prototype && "insertRule" in window[II].prototype && "deleteRule" in window[II].prototype)
      }
      var Jp = class {
          constructor(II) {
            rJ(this, "generateIdFn", void 0), rJ(this, "iframeRemoteIdToLocalIdMap", new WeakMap), rJ(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = II
          }
          getId(II, JI, iI, pI) {
            if (0 > JI) return JI;
            const rI = iI || this.getRemoteIdToLocalIdMap(II),
              mI = pI || this.getLocalIdToRemoteIdMap(II);
            let EI = rI.get(JI);
            return void 0 === EI && (EI = this.generateIdFn(), rI.set(JI, EI), mI.set(EI, JI)), EI
          }
          getIds(II, JI) {
            const iI = this.getRemoteIdToLocalIdMap(II),
              pI = this.getLocalIdToRemoteIdMap(II);
            return JI.map((JI => this.getId(II, JI, iI, pI)))
          }
          getRemoteId(II, JI, iI) {
            var pI;
            return "number" != typeof JI || 0 > JI ? JI : null !== (pI = (iI || this.getLocalIdToRemoteIdMap(II)).get(JI)) && void 0 !== pI ? pI : -1
          }
          getRemoteIds(II, JI) {
            const iI = this.getLocalIdToRemoteIdMap(II);
            return JI.map((JI => this.getRemoteId(II, JI, iI)))
          }
          reset(II) {
            if (!II) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(II), this.iframeLocalIdToRemoteIdMap.delete(II)
          }
          getRemoteIdToLocalIdMap(II) {
            let JI = this.iframeRemoteIdToLocalIdMap.get(II);
            return JI || (JI = new Map, this.iframeRemoteIdToLocalIdMap.set(II, JI)), JI
          }
          getLocalIdToRemoteIdMap(II) {
            let JI = this.iframeLocalIdToRemoteIdMap.get(II);
            return JI || (JI = new Map, this.iframeLocalIdToRemoteIdMap.set(II, JI)), JI
          }
        },
        ip = class {
          constructor(II) {
            rJ(this, "iframes", new WeakMap), rJ(this, "crossOriginIframeMap", new WeakMap), rJ(this, "crossOriginIframeMirror", new Jp(oJ)), rJ(this, "crossOriginIframeStyleMirror", void 0), rJ(this, "crossOriginIframeRootIdMap", new WeakMap), rJ(this, "mirror", void 0), rJ(this, "mutationCb", void 0), rJ(this, "wrappedEmit", void 0), rJ(this, "loadListener", void 0), rJ(this, "pageHideListener", void 0), rJ(this, "stylesheetManager", void 0), rJ(this, "recordCrossOriginIframes", void 0), rJ(this, "messageHandler", void 0), rJ(this, "nestedIframeListeners", new Map), rJ(this, "attachedWindows", new WeakMap), rJ(this, "attachedDocuments", new WeakMap), rJ(this, "attachedIframes", new Map), rJ(this, "loadListenerDisposers", new WeakMap), rJ(this, "iframeElementsById", new Map), rJ(this, "pageHideHandlers", new WeakMap), this.mutationCb = II.mutationCb, this.wrappedEmit = II.wrappedEmit, this.stylesheetManager = II.stylesheetManager, this.recordCrossOriginIframes = II.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Jp(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = II.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(II) {
            this.iframes.set(II, !0), II.contentWindow && this.crossOriginIframeMap.set(II.contentWindow, II)
          }
          registerLoadListenerDisposer(II, JI) {
            let iI = this.loadListenerDisposers.get(II);
            iI || (iI = new Set, this.loadListenerDisposers.set(II, iI)), iI.add(JI);
            const pI = this.mirror.getId(II); - 1 !== pI && this.iframeElementsById.set(pI, II)
          }
          getIframeElementById(II) {
            var JI, iI, pI;
            return null !== (JI = null !== (iI = null === (pI = this.attachedIframes.get(II)) || void 0 === pI ? void 0 : pI.element) && void 0 !== iI ? iI : this.iframeElementsById.get(II)) && void 0 !== JI ? JI : null
          }
          forgetIframeId(II) {
            this.attachedIframes.delete(II), this.iframeElementsById.delete(II)
          }
          disposeLoadListeners(II) {
            const JI = this.loadListenerDisposers.get(II);
            JI && (JI.forEach((II => wi(II))), this.loadListenerDisposers.delete(II))
          }
          removePageHideListener(II) {
            const JI = this.pageHideHandlers.get(II);
            JI && (JI.forEach((II => {
              let {
                win: JI,
                handler: iI
              } = II;
              gi(JI, "pagehide", iI)
            })), this.pageHideHandlers.delete(II))
          }
          addLoadListener(II) {
            this.loadListener = II
          }
          addPageHideListener(II) {
            this.pageHideListener = II
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(II, JI) {
            const iI = this.mirror.getId(II);
            return this.attachedIframes.set(iI, {
              element: II,
              content: JI
            }), iI
          }
          attachIframe(II, JI) {
            var iI;
            const pI = this.trackIframeContent(II, JI);
            if (II.contentDocument) {
              let JI = this.attachedDocuments.get(II);
              JI || (JI = new Set, this.attachedDocuments.set(II, JI)), JI.add(II.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: pI,
                nextId: null,
                node: JI
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const rI = II.contentWindow;
            if (this.recordCrossOriginIframes && rI && !this.nestedIframeListeners.has(rI)) {
              const JI = this.handleMessage.bind(this);
              wi((() => {
                rI.addEventListener("message", JI), this.nestedIframeListeners.set(rI, JI);
                let iI = this.attachedWindows.get(II);
                iI || (iI = new Set, this.attachedWindows.set(II, iI)), iI.add(rI)
              }))
            }
            wi((() => {
              const JI = II.contentWindow;
              if (!JI) return;
              let iI = this.pageHideHandlers.get(II);
              if (iI)
                for (const II of iI)
                  if (II.win === JI) return;
              const pI = () => {
                var JI;
                null === (JI = this.pageHideListener) || void 0 === JI || JI.call(this, II), II.contentDocument && this.mirror.removeNodeFromMap(II.contentDocument)
              };
              JI.addEventListener("pagehide", pI), iI || (iI = new Set, this.pageHideHandlers.set(II, iI)), iI.add({
                win: JI,
                handler: pI
              })
            })), null === (iI = this.loadListener) || void 0 === iI || iI.call(this, II), II.contentDocument && II.contentDocument.adoptedStyleSheets && II.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(II.contentDocument.adoptedStyleSheets, this.mirror.getId(II.contentDocument))
          }
          handleMessage(II) {
            const JI = II;
            if ("rrweb" !== JI.data.type || JI.origin !== JI.data.origin) return;
            if (!II.source) return;
            const iI = this.crossOriginIframeMap.get(II.source);
            if (!iI) return;
            const pI = this.transformCrossOriginEvent(iI, JI.data.event);
            pI && this.wrappedEmit(pI, JI.data.isCheckout)
          }
          transformCrossOriginEvent(II, JI) {
            switch (JI.type) {
              case gI.FullSnapshot: {
                this.crossOriginIframeMirror.reset(II), this.crossOriginIframeStyleMirror.reset(II), this.replaceIdOnNode(JI.data.node, II);
                const iI = JI.data.node.id;
                return this.crossOriginIframeRootIdMap.set(II, iI), this.patchRootIdOnNode(JI.data.node, iI), this.trackIframeContent(II, JI.data.node), {
                  timestamp: JI.timestamp,
                  type: gI.IncrementalSnapshot,
                  data: {
                    source: wI.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(II),
                      nextId: null,
                      node: JI.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case gI.Meta:
              case gI.Load:
              case gI.DomContentLoaded:
                return !1;
              case gI.Plugin:
                return JI;
              case gI.Custom:
                return this.replaceIds(JI.data.payload, II, ["id", "parentId", "previousId", "nextId"]), JI;
              case gI.IncrementalSnapshot:
                switch (JI.data.source) {
                  case wI.Mutation:
                    return JI.data.adds.forEach((JI => {
                      this.replaceIds(JI, II, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(JI.node, II);
                      const iI = this.crossOriginIframeRootIdMap.get(II);
                      iI && this.patchRootIdOnNode(JI.node, iI)
                    })), JI.data.removes.forEach((JI => {
                      this.replaceIds(JI, II, ["parentId", "id"])
                    })), JI.data.attributes.forEach((JI => {
                      this.replaceIds(JI, II, ["id"])
                    })), JI.data.texts.forEach((JI => {
                      this.replaceIds(JI, II, ["id"])
                    })), JI;
                  case wI.Drag:
                  case wI.TouchMove:
                  case wI.MouseMove:
                    return JI.data.positions.forEach((JI => {
                      this.replaceIds(JI, II, ["id"])
                    })), JI;
                  case wI.ViewportResize:
                    return !1;
                  case wI.MediaInteraction:
                  case wI.MouseInteraction:
                  case wI.Scroll:
                  case wI.CanvasMutation:
                  case wI.Input:
                    return this.replaceIds(JI.data, II, ["id"]), JI;
                  case wI.StyleSheetRule:
                  case wI.StyleDeclaration:
                    return this.replaceIds(JI.data, II, ["id"]), this.replaceStyleIds(JI.data, II, ["styleId"]), JI;
                  case wI.Font:
                    return JI;
                  case wI.Selection:
                    return JI.data.Lk.forEach((JI => {
                      this.replaceIds(JI, II, ["start", "end"])
                    })), JI;
                  case wI.AdoptedStyleSheet:
                    var iI;
                    return this.replaceIds(JI.data, II, ["id"]), this.replaceStyleIds(JI.data, II, ["styleIds"]), null === (iI = JI.data.styles) || void 0 === iI || iI.forEach((JI => {
                      this.replaceStyleIds(JI, II, ["styleId"])
                    })), JI
                }
            }
            return !1
          }
          replace(II, JI, iI, pI) {
            for (const rI of pI)(Array.isArray(JI[rI]) || "number" == typeof JI[rI]) && (JI[rI] = Array.isArray(JI[rI]) ? II.getIds(iI, JI[rI]) : II.getId(iI, JI[rI]));
            return JI
          }
          replaceIds(II, JI, iI) {
            return this.replace(this.crossOriginIframeMirror, II, JI, iI)
          }
          replaceStyleIds(II, JI, iI) {
            return this.replace(this.crossOriginIframeStyleMirror, II, JI, iI)
          }
          replaceIdOnNode(II, JI) {
            this.replaceIds(II, JI, ["id", "rootId"]), "childNodes" in II && II.childNodes.forEach((II => {
              this.replaceIdOnNode(II, JI)
            }))
          }
          patchRootIdOnNode(II, JI) {
            II.type === eI.Document || II.rootId || (II.rootId = JI), "childNodes" in II && II.childNodes.forEach((II => {
              this.patchRootIdOnNode(II, JI)
            }))
          }
          removeIframeById(II) {
            const JI = this.attachedIframes.get(II),
              iI = (null == JI ? void 0 : JI.element) || this.iframeElementsById.get(II) || this.mirror.YG(II);
            if (this.iframeElementsById.delete(II), iI) {
              const II = iI.contentWindow,
                JI = this.attachedWindows.get(iI);
              JI && (JI.forEach((II => {
                const JI = this.nestedIframeListeners.get(II);
                JI && (gi(II, "message", JI), this.nestedIframeListeners.delete(II)), this.crossOriginIframeMap.delete(II)
              })), this.attachedWindows.delete(iI)), II && this.nestedIframeListeners.has(II) && (gi(II, "message", this.nestedIframeListeners.get(II)), this.nestedIframeListeners.delete(II)), II && this.crossOriginIframeMap.delete(II), this.iframes.delete(iI), this.disposeLoadListeners(iI), this.removePageHideListener(iI);
              const pI = this.attachedDocuments.get(iI);
              pI && (pI.forEach((II => {
                wi((() => this.mirror.removeNodeFromMap(II)))
              })), wi((() => Oi(iI, pI))), this.attachedDocuments.delete(iI))
            }
            JI && this.attachedIframes.delete(II)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const II = [];
            this.attachedIframes.forEach(((JI, iI) => {
              this.mirror.has(iI) || II.push(iI)
            })), II.forEach((II => this.removeIframeById(II)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((II, JI) => {
              let {
                content: iI
              } = II;
              this.mirror.has(JI) ? this.mutationCb({
                adds: [{
                  parentId: JI,
                  nextId: null,
                  node: iI
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(JI)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && gi(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((II, JI) => {
              gi(JI, "message", II)
            })), this.nestedIframeListeners.clear();
            const II = new Set;
            this.iframeElementsById.forEach((JI => II.add(JI))), this.attachedIframes.forEach((JI => {
              let {
                element: iI
              } = JI;
              return II.add(iI)
            })), II.forEach((II => {
              this.disposeLoadListeners(II), this.removePageHideListener(II)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        pp = class {
          constructor(II) {
            rJ(this, "shadowDoms", new WeakSet), rJ(this, "mutationCb", void 0), rJ(this, "scrollCb", void 0), rJ(this, "bypassOptions", void 0), rJ(this, "mirror", void 0), rJ(this, "restoreHandlers", []), this.mutationCb = II.mutationCb, this.scrollCb = II.scrollCb, this.bypassOptions = II.bypassOptions, this.mirror = II.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(II, JI) {
            var iI, rI;
            if (!gJ(II)) return;
            if (this.shadowDoms.has(II)) return;
            this.shadowDoms.add(II);
            const mI = null !== (iI = null === (rI = FI.host(II)) || void 0 === rI ? void 0 : rI.ownerDocument) && void 0 !== iI ? iI : JI,
              {
                observer: EI,
                buffer: gI
              } = di(pI(pI({}, this.bypassOptions), {}, {
                doc: mI,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), II);
            this.restoreHandlers.push({
              doc: mI,
              handler() {
                EI.disconnect(), gI.destroy(), gI.releaseCanvasManager();
                const II = Si.indexOf(gI); - 1 !== II && Si.splice(II, 1)
              }
            }), this.restoreHandlers.push({
              doc: mI,
              handler: ai(pI(pI({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: II,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              II.adoptedStyleSheets && II.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(II.adoptedStyleSheets, this.mirror.getId(FI.host(II))), this.restoreHandlers.push({
                doc: mI,
                handler: li({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, II)
              })
            }), 0)
          }
          observeAttachShadow(II) {
            wi((() => {
              const JI = II.contentWindow,
                iI = II.contentDocument;
              JI && iI && this.patchAttachShadow(JI.Element, iI)
            }))
          }
          patchAttachShadow(II, JI) {
            const iI = this;
            this.restoreHandlers.push({
              doc: JI,
              handler: CI(II.prototype, "attachShadow", (function(II) {
                return function(pI) {
                  const rI = II.call(this, pI),
                    mI = FI.shadowRoot(this);
                  return mI && Ai(this) && iI.addShadowRoot(mI, JI), rI
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((II => {
              let {
                handler: JI
              } = II;
              try {
                JI()
              } catch (JI) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(II) {
            const JI = [];
            for (const iI of this.restoreHandlers)
              if (iI.doc === II) try {
                iI.handler()
              } catch (II) {} else JI.push(iI);
            this.restoreHandlers = JI
          }
        },
        rp = "skip-frame";

      function mp(II) {
        if ("object" != typeof II || null === II) return !1;
        const {
          x: JI,
          y: iI,
          width: pI,
          height: rI
        } = II;
        return Number.isFinite(JI) && Number.isFinite(iI) && Number.isFinite(pI) && Number.isFinite(rI) && pI >= 0 && rI >= 0
      }
      for (var Ep = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", gp = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), wp = 0; 64 > wp; wp++) gp[Ep.charCodeAt(wp)] = wp;
      var Mp = function(II) {
          var JI, iI = new Uint8Array(II),
            pI = iI.length,
            rI = "";
          for (JI = 0; pI > JI; JI += 3) rI += Ep[iI[JI] >> 2], rI += Ep[(3 & iI[JI]) << 4 | iI[JI + 1] >> 4], rI += Ep[(15 & iI[JI + 1]) << 2 | iI[JI + 2] >> 6], rI += Ep[63 & iI[JI + 2]];
          return pI % 3 == 2 ? rI = rI.substring(0, rI.length - 1) + "=" : pI % 3 == 1 && (rI = rI.substring(0, rI.length - 2) + "=="), rI
        },
        xp = !1,
        kp = new Map,
        ep = (II, JI, iI) => {
          if (!II || !Lp(II, JI) && "object" != typeof II) return;
          const pI = function(II, JI) {
            let iI = kp.get(II);
            return iI || (iI = new Map, kp.set(II, iI)), iI.has(JI) || iI.set(JI, []), iI.get(JI)
          }(iI, II.constructor.name);
          let rI = pI.indexOf(II);
          return -1 === rI && (rI = pI.length, pI.push(II)), rI
        };

      function Pp(II, JI, iI, pI) {
        if (II instanceof Array) return II.map((II => Pp(II, JI, iI, pI)));
        if (null === II) return II;
        if (II instanceof Float32Array || II instanceof Float64Array || II instanceof Int32Array || II instanceof Uint32Array || II instanceof Uint8Array || II instanceof Uint16Array || II instanceof Int16Array || II instanceof Int8Array || II instanceof Uint8ClampedArray) return {
          rr_type: II.constructor.name,
          args: [Object.values(II)]
        };
        if (II instanceof ArrayBuffer) return {
          rr_type: II.constructor.name,
          base64: Mp(II)
        };
        if (II instanceof DataView) return {
          rr_type: II.constructor.name,
          args: [Pp(II.buffer, JI, iI, pI), II.byteOffset, II.byteLength]
        };
        if (II instanceof HTMLImageElement) {
          const JI = II.constructor.name,
            {
              src: iI
            } = II;
          return {
            rr_type: JI,
            src: iI
          }
        }
        if (II instanceof HTMLCanvasElement) {
          const JI = "HTMLImageElement";
          let iI;
          try {
            iI = II.toDataURL(pI.type, pI.quality)
          } catch (II) {
            throw function(II) {
              "SecurityError" === (null == II ? void 0 : II.name) ? xp || (xp = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", II)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", II)
            }(II), II
          }
          return {
            rr_type: JI,
            src: iI
          }
        }
        return II instanceof ImageData ? {
          rr_type: II.constructor.name,
          args: [Pp(II.data, JI, iI, pI), II.width, II.height]
        } : Lp(II, JI) || "object" == typeof II ? {
          rr_type: II.constructor.name,
          index: ep(II, JI, iI)
        } : II
      }
      var Dp = (II, JI, iI, pI) => II.map((II => Pp(II, JI, iI, pI))),
        Lp = (II, JI) => {
          const iI = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((II => "function" == typeof JI[II]));
          return Boolean(iI.find((iI => II instanceof JI[iI])))
        },
        Xp = ["webgl", "webgl2"];

      function Hp(II) {
        return "nodeType" in II
      }

      function qp(II, JI, iI, rI) {
        const mI = [];
        try {
          if (rI) {
            const rI = function(II, JI, iI) {
              const rI = II.GPUCanvasContext;
              if ((null == rI ? void 0 : rI.prototype) && "function" == typeof rI.prototype.configure) return CI(rI.prototype, "configure", (function(rI) {
                return function(mI) {
                  const EI = function(II) {
                    const {
                      canvas: JI
                    } = II;
                    return JI && "object" == typeof JI ? JI : null
                  }(this);
                  if (!EI || Hp(EI) && qi(EI, JI, iI, !0)) return rI.call(this, mI);
                  Hp(EI) && !("__context" in EI) && (EI.__context = "webgpu");
                  const gI = function(II) {
                    const JI = II.GPUTextureUsage;
                    return JI ? JI.COPY_SRC | JI.RENDER_ATTACHMENT : null
                  }(II);
                  return rI.call(this, null !== gI && mI ? pI(pI({}, mI), {}, {
                    usage: "number" == typeof mI.usage ? mI.usage | gI : gI
                  }) : mI)
                }
              }))
            }(II, JI, iI);
            rI && mI.push(rI)
          }
          const EI = CI(II.HTMLCanvasElement.prototype, "getContext", (function(II) {
            return function(pI) {
              const mI = function(II) {
                return "experimental-webgl" === II ? "webgl" : II
              }(pI);
              for (var EI = arguments.length, gI = new Array(EI > 1 ? EI - 1 : 0), wI = 1; wI < EI; wI++) gI[wI - 1] = arguments[wI];
              if (!qi(this, JI, iI, !0) && ("__context" in this || (this.__context = mI), rI && Xp.includes(mI)))
                if (gI[0] && "object" == typeof gI[0]) {
                  const II = gI[0];
                  II.preserveDrawingBuffer || (II.preserveDrawingBuffer = !0)
                } else gI.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return II.apply(this, [pI, ...gI])
            }
          }));
          mI.push(EI)
        } catch (II) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          mI.forEach((II => II()))
        }
      }

      function hp(II, JI, iI, pI, rI, mI, EI) {
        const gI = [],
          wI = Object.getOwnPropertyNames(II);
        for (const MI of wI)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(MI)) try {
            if ("function" != typeof II[MI]) continue;
            const wI = CI(II, MI, (function(II) {
              return function() {
                for (var gI = arguments.length, wI = new Array(gI), uI = 0; uI < gI; uI++) wI[uI] = arguments[uI];
                const xI = II.apply(this, wI);
                if (ep(xI, mI, this), this.canvas && "tagName" in this.canvas && !qi(this.canvas, pI, rI, !0)) {
                  let pI;
                  try {
                    pI = Dp(wI, mI, this, EI)
                  } catch (II) {}
                  pI && iI(this.canvas, {
                    type: JI,
                    property: MI,
                    args: pI
                  })
                }
                return xI
              }
            }));
            gI.push(wI)
          } catch (mI) {
            const EI = ei(II, MI, {
              set(II) {
                this.canvas && "tagName" in this.canvas && !qi(this.canvas, pI, rI, !0) && iI(this.canvas, {
                  type: JI,
                  property: MI,
                  args: [II],
                  setter: !0
                })
              }
            });
            gI.push(EI)
          }
        return gI
      }
      var Zp = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        Kp = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Zp], {
          type: "text/javascript;charset=utf-8"
        });

      function yp(II) {
        let JI;
        try {
          if (JI = Kp && (self.URL || self.webkitURL).createObjectURL(Kp), !JI) throw "";
          const iI = new Worker(JI, {
            name: null == II ? void 0 : II.name
          });
          return iI.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(JI)
          })), iI
        } catch (JI) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Zp), {
            name: null == II ? void 0 : II.name
          })
        }
      }
      var cp = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function np(II) {
        for (var JI = arguments.length, iI = new Array(JI > 1 ? JI - 1 : 0), pI = 1; pI < JI; pI++) iI[pI - 1] = arguments[pI];
        console.warn(`[replay] canvas capture: ${II}`, ...iI)
      }
      var Cp, Fp, Np, Ap = class {
          onFullSnapshot() {
            var II;
            null === (II = this.resetFrameDedup) || void 0 === II || II.call(this)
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
          constructor(II) {
            rJ(this, "pendingCanvasMutations", new Map), rJ(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), rJ(this, "mirror", void 0), rJ(this, "mutationCb", void 0), rJ(this, "resetObservers", void 0), rJ(this, "frozen", !1), rJ(this, "locked", !1), rJ(this, "rafIdTimestamp", null), rJ(this, "rafIdFlush", null), rJ(this, "refCount", 0), rJ(this, "torndown", !1), rJ(this, "resetFrameDedup", null), rJ(this, "processMutation", ((II, JI) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(II) || this.pendingCanvasMutations.set(II, []), this.pendingCanvasMutations.get(II).push(JI)
            }));
            const {
              sampling: JI = "all",
              win: iI,
              blockClass: pI,
              blockSelector: rI,
              recordCanvas: mI,
              dataURLOptions: EI,
              resolutionScale: gI,
              canvasMasking: wI
            } = II;
            this.mutationCb = II.mutationCb, this.mirror = II.mirror, mI && "all" === JI && this.initCanvasMutationObserver(iI, pI, rI, EI), mI && "number" == typeof JI && this.initCanvasFPSObserver(JI, iI, pI, rI, {
              dataURLOptions: EI,
              resolutionScale: gI,
              canvasMasking: wI
            })
          }
          initCanvasFPSObserver(II, JI, iI, pI, rI) {
            var EI = this;
            if (!("OffscreenCanvas" in JI)) return void np("disabled because this browser does not support OffscreenCanvas");
            const gI = "number" == typeof rI.resolutionScale && Number.isFinite(rI.resolutionScale) ? Math.min(1, Math.max(.1, rI.resolutionScale)) : 1,
              wI = qp(JI, iI, pI, !0),
              MI = new Map;
            let uI;
            try {
              uI = new yp
            } catch (II) {
              return np(`disabled because the encode worker did not start. ${cp}`, II), void wI()
            }
            let kI = !1;
            uI.onerror = II => {
              var JI;
              kI = !0, np(`stopped because the encode worker failed. ${cp}`, II), cancelAnimationFrame(LI), null === (JI = uI.terminate) || void 0 === JI || JI.call(uI), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              uI.postMessage({
                resetFrameDedup: !0
              })
            }, uI.onmessage = II => {
              const {
                id: JI
              } = II.data;
              if (MI.set(JI, !1), !("base64" in II.data)) return;
              const {
                base64: iI,
                type: pI,
                displayWidth: rI,
                displayHeight: mI
              } = II.data;
              this.mutationCb({
                id: JI,
                type: xI["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, rI, mI]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: iI
                      }],
                      type: pI
                    }]
                  }, 0, 0, rI, mI]
                }],
                displayWidth: rI,
                displayHeight: mI
              })
            };
            let eI = !1,
              PI = !1;
            const DI = 1e3 / II;
            let LI, XI = 0;
            const HI = II => {
              var wI;
              kI || (XI && DI > II - XI || (XI = II, (() => {
                const II = [],
                  rI = JI => {
                    try {
                      JI.querySelectorAll("canvas").forEach((JI => {
                        qi(JI, iI, pI, !0) || II.push(JI)
                      })), JI.querySelectorAll("*").forEach((II => {
                        II.shadowRoot && rI(II.shadowRoot)
                      }))
                    } catch (II) {}
                  };
                return rI(JI.document), II
              })().forEach((wI = mI((function*(II) {
                const JI = EI.mirror.getId(II);
                if (-1 !== JI && !MI.get(JI) && 0 !== II.width && 0 !== II.height) {
                  MI.set(JI, !0);
                  try {
                    if (["webgl", "webgl2"].includes(II.__context)) {
                      var iI, pI;
                      const rI = II.getContext(II.__context);
                      if (null == rI || null === (iI = rI.isContextLost) || void 0 === iI ? void 0 : iI.call(rI)) return void MI.set(JI, !1);
                      !1 === (null == rI || null === (pI = rI.getContextAttributes()) || void 0 === pI ? void 0 : pI.preserveDrawingBuffer) && rI.clear(rI.COLOR_BUFFER_BIT)
                    }
                    const mI = II.clientWidth || II.width,
                      EI = II.clientHeight || II.height,
                      wI = Math.max(1, Math.round(mI * gI)),
                      xI = Math.max(1, Math.round(EI * gI)),
                      kI = function(II, JI, iI, pI, rI, mI) {
                        if (!II || "function" != typeof II.regionsFn) return;
                        let EI;
                        try {
                          EI = II.regionsFn(JI)
                        } catch (II) {
                          return rp
                        }
                        if (void 0 === EI) return;
                        if (!Array.isArray(EI) || !EI.every(mp)) return rp;
                        const gI = iI / rI,
                          wI = pI / mI;
                        return EI.filter((II => II.width > 0 && II.height > 0)).map((II => {
                          const JI = Math.floor(II.x * gI),
                            iI = Math.floor(II.y * wI);
                          return {
                            x: JI,
                            y: iI,
                            width: Math.ceil((II.x + II.width) * gI) - JI,
                            height: Math.ceil((II.y + II.height) * wI) - iI
                          }
                        }))
                      }(rI.canvasMasking, II, wI, xI, mI, EI);
                    if ("skip-frame" === kI) return eI || (eI = !0, np("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void MI.set(JI, !1);
                    const PI = yield createImageBitmap(II, 1 > gI ? {
                      resizeWidth: wI,
                      resizeHeight: xI,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: wI,
                      resizeHeight: xI
                    });
                    uI.postMessage({
                      id: JI,
                      bitmap: PI,
                      width: wI,
                      height: xI,
                      displayWidth: mI,
                      displayHeight: EI,
                      dataURLOptions: rI.dataURLOptions,
                      maskRegions: kI
                    }, [PI])
                  } catch (II) {
                    PI || (PI = !0, np("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", II)), MI.set(JI, !1)
                  }
                }
              })), function(II) {
                return wI.apply(this, arguments)
              }))), LI = requestAnimationFrame(HI))
            };
            LI = requestAnimationFrame(HI), this.resetObservers = () => {
              var II;
              wI(), cancelAnimationFrame(LI), null === (II = uI.terminate) || void 0 === II || II.call(uI), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(II, JI, iI, pI) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const rI = qp(II, JI, iI, !1),
              mI = function(II, JI, iI, pI, rI) {
                const mI = [],
                  EI = Object.getOwnPropertyNames(JI.CanvasRenderingContext2D.prototype);
                for (const gI of EI) try {
                  if ("function" != typeof JI.CanvasRenderingContext2D.prototype[gI]) continue;
                  const EI = CI(JI.CanvasRenderingContext2D.prototype, gI, (function(mI) {
                    return function() {
                      for (var EI = arguments.length, wI = new Array(EI), MI = 0; MI < EI; MI++) wI[MI] = arguments[MI];
                      return qi(this.canvas, iI, pI, !0) || setTimeout((() => {
                        let iI;
                        try {
                          iI = Dp(wI, JI, this, rI)
                        } catch (II) {
                          return
                        }
                        II(this.canvas, {
                          type: xI["2D"],
                          property: gI,
                          args: iI
                        })
                      }), 0), mI.apply(this, wI)
                    }
                  }));
                  mI.push(EI)
                } catch (rI) {
                  const EI = ei(JI.CanvasRenderingContext2D.prototype, gI, {
                    set(JI) {
                      qi(this.canvas, iI, pI, !0) || II(this.canvas, {
                        type: xI["2D"],
                        property: gI,
                        args: [JI],
                        setter: !0
                      })
                    }
                  });
                  mI.push(EI)
                }
                return () => {
                  mI.forEach((II => II()))
                }
              }(this.processMutation.bind(this), II, JI, iI, pI),
              EI = function(II, JI, iI, pI, rI) {
                const mI = [];
                return void 0 !== JI.WebGLRenderingContext && mI.push(...hp(JI.WebGLRenderingContext.prototype, xI.WebGL, II, iI, pI, JI, rI)), void 0 !== JI.WebGL2RenderingContext && mI.push(...hp(JI.WebGL2RenderingContext.prototype, xI.WebGL2, II, iI, pI, JI, rI)), () => {
                  mI.forEach((II => II()))
                }
              }(this.processMutation.bind(this), II, JI, iI, pI);
            this.resetObservers = () => {
              rI(), mI(), EI()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const II = JI => {
              this.rafStamps.latestId = JI, this.rafIdTimestamp = requestAnimationFrame(II)
            };
            this.rafIdTimestamp = requestAnimationFrame(II)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((II, JI) => {
              const iI = this.mirror.getId(JI);
              this.flushPendingCanvasMutationFor(JI, iI)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(II, JI) {
            if (this.frozen || this.locked) return;
            const iI = this.pendingCanvasMutations.get(II);
            if (!iI || -1 === JI) return;
            const pI = iI.map((II => function(II, JI) {
                if (null == II) return {};
                var iI, pI, rI = function(II, JI) {
                  if (null == II) return {};
                  var iI = {};
                  for (var pI in II)
                    if ({}.hasOwnProperty.call(II, pI)) {
                      if (JI.includes(pI)) continue;
                      iI[pI] = II[pI]
                    } return iI
                }(II, JI);
                if (Object.getOwnPropertySymbols) {
                  var mI = Object.getOwnPropertySymbols(II);
                  for (pI = 0; mI.length > pI; pI++) JI.includes(iI = mI[pI]) || {}.propertyIsEnumerable.call(II, iI) && (rI[iI] = II[iI])
                }
                return rI
              }(II, EI))),
              {
                type: rI
              } = iI[0];
            this.mutationCb({
              id: JI,
              type: rI,
              commands: pI
            }), this.pendingCanvasMutations.delete(II)
          }
        },
        Vp = class {
          constructor(II) {
            var JI;
            rJ(this, "trackedLinkElements", new WeakSet), rJ(this, "pendingDeferredSheets", new Set), rJ(this, "mutationCb", void 0), rJ(this, "adoptedStyleSheetCb", void 0), rJ(this, "maskAllElementAttributes", void 0), rJ(this, "maskAttributeFn", void 0), rJ(this, "styleMirror", new Fi), this.mutationCb = II.mutationCb, this.adoptedStyleSheetCb = II.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (JI = II.maskAllElementAttributes) && void 0 !== JI && JI, this.maskAttributeFn = II.maskAttributeFn
          }
          attachLinkElement(II, JI) {
            "_cssText" in JI.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: JI.id,
                attributes: JI.attributes
              }]
            }), this.trackLinkElement(II)
          }
          beginDeferredLinkInlining(II, JI) {
            if (-1 === JI || !II.isConnected) return null;
            let iI = null,
              pI = null;
            try {
              pI = II.sheet, pI && (iI = function(II) {
                const JI = [];
                let iI = !1,
                  pI = null;
                const rI = new Map;

                function mI(II) {
                  const rI = JI.pop();
                  if ("group" === rI.kind) {
                    if (null === II) {
                      for (; JI.length > 0 && "group" === JI[JI.length - 1].kind;) JI.pop();
                      return void mI(null)
                    }
                    const iI = JI[JI.length - 1];
                    return iI.parts.push(II), void(iI.index += 1)
                  }
                  if (!rI.importRule) return iI = !0, void(pI = II);
                  EI(JI[JI.length - 1], rI.importRule, II)
                }

                function EI(II, JI, iI) {
                  try {
                    let rI;
                    try {
                      rI = iI || MJ(JI)
                    } catch (II) {
                      rI = JI.cssText
                    }
                    try {
                      var pI;
                      rI && (null === (pI = JI.styleSheet) || void 0 === pI ? void 0 : pI.href) && (rI = AJ(rI, JI.styleSheet.href))
                    } catch (II) {}
                    rI && II.parts.push(rI), II.index += 1
                  } catch (II) {
                    mI(null)
                  }
                }

                function gI(II) {
                  const iI = II.rules[II.index];
                  if ("sheet" === II.kind && PJ(iI)) {
                    const pI = rI.get(iI);
                    return null === pI ? (II.parts.push(iI.cssText), void(II.index += 1)) : pI ? void JI.push({
                      kind: "sheet",
                      sheet: pI.sheet,
                      rules: pI.rules,
                      sheetHref: pI.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: iI
                    }) : void EI(II, iI, null)
                  }
                  if (function(II, iI) {
                      try {
                        const pI = function(II) {
                          const JI = II;
                          if (!JI.cssRules || 0 === JI.cssRules.length) return null;
                          if (JI.media && "string" == typeof JI.media.mediaText) return `@media ${JI.media.mediaText} {`;
                          if (DJ(II)) {
                            if ("number" == typeof JI.type && 1 !== JI.type) return null;
                            const iI = JI.style ? JI.style.cssText : "";
                            return `${II.selectorText} {${iI?" "+iI:""}`
                          }
                          if ("containerName" in JI) return "string" != typeof JI.containerQuery || JI.containerName && !LJ.test(JI.containerName) ? null : `@container ${JI.containerName?`${JI.containerName} `:""}${JI.containerQuery} {`;
                          if ("string" == typeof JI.conditionText) {
                            let pI = "";
                            try {
                              var iI;
                              pI = (null === (iI = II.constructor) || void 0 === iI ? void 0 : iI.name) || ""
                            } catch (II) {
                              return null
                            }
                            return "" === pI || "Object" === pI || "CSSSupportsRule" === pI ? `@supports ${JI.conditionText} {` : null
                          }
                          return "string" == typeof JI.name ? "keyText" in JI.cssRules[0] ? LJ.test(JI.name) ? `@keyframes ${JI.name} {` : null : "" === JI.name ? "@layer {" : XJ.test(JI.name) ? `@layer ${JI.name} {` : null : null
                        }(II);
                        if (null === pI) return !1;
                        const rI = iI.sheetHref;
                        return JI.push({
                          kind: "group",
                          rules: Array.from(II.cssRules),
                          sheetHref: rI,
                          index: 0,
                          parts: [],
                          prelude: rI ? AJ(pI, rI) : pI,
                          fixColons: "sheet" === iI.kind && DJ(II) && II.selectorText.includes(":")
                        }), !0
                      } catch (II) {
                        return !1
                      }
                    }(iI, II)) return;
                  let pI = iI.cssText;
                  "sheet" === II.kind && DJ(iI) && iI.selectorText.includes(":") && (pI = eJ(pI)), II.parts.push(II.sheetHref ? AJ(pI, II.sheetHref) : pI), II.index += 1
                }
                return function(II) {
                  try {
                    const iI = II.rules || II.cssRules;
                    if (!iI) return !1;
                    lI(iI);
                    let pI = II.href;
                    !pI && II.ownerNode && (pI = II.ownerNode.baseURI);
                    const mI = Array.from(iI);
                    return JI.push({
                        kind: "sheet",
                        sheet: II,
                        rules: mI,
                        sheetHref: pI,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(II, JI) {
                        const iI = [{
                          sheet: JI,
                          rules: II,
                          index: 0
                        }];
                        for (; iI.length > 0;) {
                          const JI = iI[iI.length - 1];
                          if (JI.index >= JI.rules.length) {
                            iI.pop();
                            continue
                          }
                          const pI = JI.rules[JI.index];
                          if (JI.index += 1, !PJ(pI) || rI.has(pI)) continue;
                          let mI = null;
                          try {
                            mI = pI.styleSheet
                          } catch (II) {
                            rI.set(pI, null);
                            continue
                          }
                          if (mI && !iI.some((II => II.sheet === mI))) try {
                            const II = mI.rules || mI.cssRules;
                            if (!II) continue;
                            lI(II);
                            let JI = mI.href;
                            !JI && mI.ownerNode && (JI = mI.ownerNode.baseURI);
                            const EI = Array.from(II);
                            rI.set(pI, {
                              sheet: mI,
                              rules: EI,
                              sheetHref: JI
                            }), iI.push({
                              sheet: mI,
                              rules: EI,
                              index: 0
                            })
                          } catch (II) {}
                        }
                      }(mI, II), !0
                  } catch (II) {
                    return !1
                  }
                }(II) || (iI = !0), {
                  advance(II) {
                    if (iI) return !0;
                    const rI = NI();
                    let EI = II > 0 ? II : 1;
                    try {
                      for (; !iI && EI > 0;) {
                        const iI = JI[JI.length - 1];
                        if (iI.index >= iI.rules.length) {
                          let JI = null;
                          try {
                            if ("group" === iI.kind) {
                              const II = iI.prelude + iI.parts.join("") + "}";
                              JI = iI.fixColons ? eJ(II) : II
                            } else JI = wJ(iI.parts.join(""))
                          } catch (II) {}
                          mI(JI)
                        } else {
                          EI -= 1;
                          try {
                            gI(iI)
                          } catch (II) {
                            mI(null)
                          }
                        }
                      }
                    } catch (II) {
                      iI = !0, pI = null
                    } finally {
                      zI(NI() - rI)
                    }
                    return iI
                  },
                  text: () => iI ? pI : null,
                  remainingRules() {
                    if (iI) return 0;
                    let II = 0;
                    for (const iI of JI) II += iI.rules.length - iI.index;
                    return II
                  }
                }
              }(pI))
            } catch (II) {}
            if (!iI || !pI) return JJ(), null;
            const rI = iI;
            let mI = !1;
            const EI = {
              sheet: pI,
              invalidate() {
                mI = !0
              }
            };
            this.pendingDeferredSheets.add(EI);
            let gI = !1;
            return {
              advance: iI => {
                if (gI) return !0;
                const wI = NI(),
                  MI = WI();
                let uI = !0;
                try {
                  if (mI) return gI = !0, JJ(), !0;
                  if (!rI.advance(iI)) return uI = !1, !1;
                  gI = !0;
                  const EI = rI.text();
                  if (!II.isConnected) return !0;
                  let wI = null;
                  try {
                    wI = II.sheet
                  } catch (II) {}
                  return wI !== pI ? (JJ(), !0) : EI ? (this.emitCssTextMutation(II, JI, EI), !0) : (JJ(), !0)
                } finally {
                  uI && this.pendingDeferredSheets.delete(EI), GI(xI = NI() - wI, null != (kI = MI) ? kI : AI) || (YI.totalMs += xI, xI > YI.slowestSliceMs && (YI.slowestSliceMs = xI))
                }
                var xI, kI
              },
              remainingRules: () => rI.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(EI)
              }
            }
          }
          onCssomSheetMutation(II) {
            if (II && 0 !== this.pendingDeferredSheets.size)
              for (const JI of this.pendingDeferredSheets) JI.sheet === II && (this.pendingDeferredSheets.delete(JI), JI.invalidate())
          }
          inlineDeferredLinkElement(II, JI) {
            var iI;
            null === (iI = this.beginDeferredLinkInlining(II, JI)) || void 0 === iI || iI.advance(1 / 0)
          }
          emitCssTextMutation(II, JI, iI) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: JI,
                attributes: {
                  _cssText: KJ({
                    element: II,
                    name: "_cssText",
                    value: iI,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(II) {
            this.trackedLinkElements.has(II) || (this.trackedLinkElements.add(II), this.trackStylesheetInLinkElement(II))
          }
          adoptStyleSheets(II, JI) {
            if (0 === II.length) return;
            const iI = {
                id: JI,
                styleIds: []
              },
              pI = [];
            for (const rI of II) {
              let II;
              if (this.styleMirror.has(rI)) II = this.styleMirror.getId(rI);
              else {
                const JI = this.styleMirror.add(rI);
                II = JI;
                const iI = NI();
                try {
                  vI((() => {
                    try {
                      const II = rI.rules || rI.cssRules;
                      II && lI(II)
                    } catch (II) {}
                    pI.push({
                      styleId: JI,
                      rules: Array.from(rI.rules || CSSRule, ((II, JI) => ({
                        rule: kJ(II, rI.href),
                        index: JI
                      })))
                    })
                  }))
                } finally {
                  zI(NI() - iI)
                }
              }
              iI.styleIds.push(II)
            }
            pI.length > 0 && (iI.styles = pI), this.adoptedStyleSheetCb(iI)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), vJ.forEach((II => II.abort())), vJ.clear()
          }
          trackStylesheetInLinkElement(II) {}
        },
        bp = class {
          constructor() {
            rJ(this, "nodeMap", new WeakMap), rJ(this, "active", !1)
          }
          inOtherBuffer(II, JI) {
            const iI = this.nodeMap.get(II);
            return iI && Array.from(iI).some((II => II !== JI))
          }
          add(II, JI) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(II, (this.nodeMap.get(II) || new Set).add(JI))
          }
          destroy() {}
        },
        Wp = !1;
      try {
        if (2 !== Array.from([1], (II => 2 * II))[0]) {
          var Gp;
          const II = document.createElement("iframe");
          document.body.appendChild(II), Array.from = (null === (Gp = II.contentWindow) || void 0 === Gp ? void 0 : Gp.Array.from) || Array.from, document.body.removeChild(II)
        }
      } catch (II) {
        console.debug("Unable to override Array.from", II)
      }
      var jp = new HJ,
        op = new Set([wI.Mutation, wI.MediaInteraction, wI.StyleSheetRule, wI.CanvasMutation, wI.Font, wI.Log, wI.StyleDeclaration, wI.AdoptedStyleSheet]);

      function fp(II) {
        const JI = window;
        if ("function" == typeof JI.requestIdleCallback) {
          const iI = JI.requestIdleCallback(II, {
            timeout: 2e3
          });
          return {
            cancel() {
              var II;
              return null === (II = JI.cancelIdleCallback) || void 0 === II ? void 0 : II.call(JI, iI)
            }
          }
        }
        const iI = setTimeout(II, 250);
        return {
          cancel: () => clearTimeout(iI)
        }
      }

      function sp() {
        let II, JI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          iI = !1,
          rI = !1;
        const {
          emit: mI,
          checkoutEveryNms: EI,
          checkoutEveryNth: MI,
          blockClass: uI = "rr-block",
          blockSelector: xI = null,
          ignoreClass: kI = "rr-ignore",
          ignoreSelector: eI = null,
          maskTextClass: PI = "rr-mask",
          maskTextSelector: DI = null,
          inlineStylesheet: LI = !0,
          inlineStylesheetBudgetRules: XI,
          maskAllInputs: HI,
          maskInputOptions: qI,
          slimDOMOptions: hI,
          maskInputFn: ZI,
          maskTextFn: KI,
          maskAllElementAttributes: yI = !1,
          maskAttributeFn: cI,
          hooks: nI,
          packFn: CI,
          sampling: NI = {},
          dataURLOptions: AI = {},
          canvasResolutionScale: VI,
          canvasMasking: WI,
          mousemoveWait: GI,
          recordDOM: jI = !0,
          recordCanvas: oI = !1,
          recordCrossOriginIframes: fI = !1,
          recordAfter: sI = ("DOMContentLoaded" === JI.recordAfter ? JI.recordAfter : "load"),
          userTriggeredOnInput: tI = !1,
          collectFonts: SI = !1,
          inlineImages: TI = !1,
          plugins: dI,
          keepIframeSrcFn: aI = () => !1,
          ignoreCSSAttributes: OI = new Set([]),
          attributeFilter: YI,
          errorHandler: UI
        } = JI;
        ! function(II) {
          bi = II
        }(UI);
        const lI = pI({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, AI),
          vI = !fI || window.parent === window;
        let zI = !1;
        if (!vI) try {
          window.parent.document && (zI = !1)
        } catch (JI) {
          zI = !0
        }
        if (vI && !mI) throw new Error("emit function is required");
        if (!vI && !zI) return () => {};
        void 0 !== GI && void 0 === NI.mousemove && (NI.mousemove = GI), jp.reset();
        const BI = !0 === HI ? {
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
          } : void 0 !== qI ? qI : {
            password: !0
          },
          JJ = ri(void 0 !== hI && hI);
        let pJ;
        ! function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in II && !II.NodeList.prototype.forEach && (II.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in II && !II.DOMTokenList.prototype.forEach && (II.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let rJ = 0;
        const mJ = new Map;
        let EJ, gJ;
        const wJ = II => {
          for (const JI of dI || []) JI.eventProcessor && (II = JI.eventProcessor(II));
          return CI && !zI && (II = CI(II)), II
        };
        Cp = (II, JI) => {
          var iI;
          const pI = II;
          if (pI.timestamp = Pi(), !(null === (iI = Si[0]) || void 0 === iI ? void 0 : iI.isFrozen()) || pI.type === gI.FullSnapshot || pI.type === gI.IncrementalSnapshot && op.has(pI.data.source) || Si.forEach((II => II.unfreeze())), vI) null == mI || mI(wJ(pI), JI);
          else if (zI) {
            const II = {
              type: "rrweb",
              event: wJ(pI),
              origin: window.location.origin,
              isCheckout: JI
            };
            window.parent.postMessage(II, "*")
          }
          if (pI.type === gI.FullSnapshot) pJ = pI, rJ = 0;
          else if (pI.type === gI.IncrementalSnapshot) {
            if (pI.data.source === wI.Mutation && pI.data.isAttachIframe) return;
            rJ++, (MI && rJ >= MI || EI && pI.timestamp - pJ.timestamp > EI) && Fp(!0)
          }
        };
        const MJ = II => {
            if (II.removes && II.removes.length > 0) {
              const JI = II.adds.length > 0 ? new Set(II.adds.map((II => II.node.id))) : null,
                iI = new Set;
              if (II.adds.length > 0)
                for (const pI of II.adds) {
                  const II = jp.YG(pI.node.id);
                  II && "IFRAME" === II.nodeName && iI.add(II)
                }
              II.removes.forEach((II => {
                let {
                  id: pI
                } = II;
                if (JI && JI.has(pI)) return;
                const rI = eJ.getIframeElementById(pI);
                rI && iI.has(rI) ? eJ.forgetIframeId(pI) : (null == EJ || EJ(pI), eJ.removeIframeById(pI))
              })), null == gJ || gJ(), eJ.cleanupDetachedIframes()
            }
            Cp({
              type: gI.IncrementalSnapshot,
              data: pI({
                source: wI.Mutation
              }, II)
            })
          },
          uJ = II => Cp({
            type: gI.IncrementalSnapshot,
            data: pI({
              source: wI.Scroll
            }, II)
          }),
          xJ = II => Cp({
            type: gI.IncrementalSnapshot,
            data: pI({
              source: wI.CanvasMutation
            }, II)
          }),
          kJ = new Vp({
            mutationCb: MJ,
            adoptedStyleSheetCb: II => Cp({
              type: gI.IncrementalSnapshot,
              data: pI({
                source: wI.AdoptedStyleSheet
              }, II)
            }),
            maskAllElementAttributes: yI,
            maskAttributeFn: cI
          }),
          eJ = new ip({
            mirror: jp,
            mutationCb: MJ,
            stylesheetManager: kJ,
            recordCrossOriginIframes: fI,
            wrappedEmit: Cp
          });
        for (const pI of dI || []) pI.getMirror && pI.getMirror({
          nodeMirror: jp,
          crossOriginIframeMirror: eJ.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: eJ.crossOriginIframeStyleMirror
        });
        const PJ = new bp,
          DJ = null == WI ? void 0 : WI.configured;
        Np = new Ap({
          recordCanvas: oI,
          mutationCb: xJ,
          win: window,
          blockClass: uI,
          blockSelector: xI,
          mirror: jp,
          sampling: NI.canvas,
          dataURLOptions: lI,
          resolutionScale: VI,
          canvasMasking: WI
        });
        const LJ = new pp({
          mutationCb: MJ,
          scrollCb: uJ,
          bypassOptions: {
            blockClass: uI,
            blockSelector: xI,
            maskTextClass: PI,
            maskTextSelector: DI,
            inlineStylesheet: LI,
            maskInputOptions: BI,
            dataURLOptions: lI,
            maskTextFn: KI,
            maskInputFn: ZI,
            maskAllElementAttributes: yI,
            maskAttributeFn: cI,
            recordCanvas: oI,
            canvasMaskingConfigured: DJ,
            inlineImages: TI,
            sampling: NI,
            slimDOMOptions: JJ,
            iframeManager: eJ,
            stylesheetManager: kJ,
            canvasManager: Np,
            keepIframeSrcFn: aI,
            processedNodeManager: PJ,
            attributeFilter: YI
          },
          mirror: jp
        });
        Fp = function() {
          let JI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (jI) {
            RI(XI);
            try {
              if (Cp({
                  type: gI.Meta,
                  data: {
                    href: window.location.href,
                    width: Xi(),
                    height: Li()
                  }
                }, JI), iI) return;
              null == II || II.cancel(), II = void 0, kJ.reset(), LJ.init(), Si.forEach((II => II.lock()));
              let pI = null,
                rI = [];
              try {
                pI = function(II, JI) {
                  const {
                    mirror: iI = new HJ,
                    blockClass: pI = "rr-block",
                    blockSelector: rI = null,
                    maskTextClass: mI = "rr-mask",
                    maskTextSelector: EI = null,
                    inlineStylesheet: gI = !0,
                    inlineImages: wI = !1,
                    recordCanvas: MI = !1,
                    canvasMaskingConfigured: uI,
                    maskAllInputs: xI = !1,
                    maskTextFn: kI,
                    maskInputFn: eI,
                    maskAllElementAttributes: PI = !1,
                    maskAttributeFn: DI,
                    slimDOM: LI = !1,
                    dataURLOptions: XI,
                    preserveWhiteSpace: HI,
                    onSerialize: qI,
                    onIframeLoad: hI,
                    iframeLoadTimeout: ZI,
                    onIframeListenerRegistered: KI,
                    onStylesheetLoad: yI,
                    stylesheetLoadTimeout: cI,
                    keepIframeSrcFn: nI = () => !1,
                    maxDepth: CI,
                    inlineStylesheetBudgetRules: FI
                  } = JI || {}, NI = !0 === xI ? {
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
                  } : !1 === xI ? {
                    password: !0
                  } : xI, AI = ri(LI);
                  RI(FI);
                  try {
                    return ii(II, {
                      doc: II,
                      mirror: iI,
                      blockClass: pI,
                      blockSelector: rI,
                      maskTextClass: mI,
                      maskTextSelector: EI,
                      skipChild: !1,
                      inlineStylesheet: gI,
                      maskInputOptions: NI,
                      maskTextFn: kI,
                      maskInputFn: eI,
                      maskAllElementAttributes: PI,
                      maskAttributeFn: DI,
                      slimDOMOptions: AI,
                      dataURLOptions: XI,
                      inlineImages: wI,
                      recordCanvas: MI,
                      canvasMaskingConfigured: uI,
                      preserveWhiteSpace: HI,
                      onSerialize: qI,
                      onIframeLoad: hI,
                      iframeLoadTimeout: ZI,
                      onIframeListenerRegistered: KI,
                      onStylesheetLoad: yI,
                      stylesheetLoadTimeout: cI,
                      keepIframeSrcFn: nI,
                      newlyAddedElement: !1,
                      maxDepth: CI
                    })
                  } finally {
                    QI()
                  }
                }(document, {
                  mirror: jp,
                  blockClass: uI,
                  blockSelector: xI,
                  maskTextClass: PI,
                  maskTextSelector: DI,
                  inlineStylesheet: LI,
                  maskAllInputs: BI,
                  inlineStylesheetBudgetRules: XI,
                  maskTextFn: KI,
                  maskInputFn: ZI,
                  maskAllElementAttributes: yI,
                  maskAttributeFn: cI,
                  slimDOM: JJ,
                  dataURLOptions: lI,
                  recordCanvas: oI,
                  canvasMaskingConfigured: DJ,
                  inlineImages: TI,
                  onSerialize(II) {
                    ci(II, jp) && eJ.addIframe(II), ni(II, jp) && kJ.trackLinkElement(II), Ci(II) && LJ.addShadowRoot(FI.shadowRoot(II), document)
                  },
                  onIframeLoad(II, JI) {
                    eJ.attachIframe(II, JI), LJ.observeAttachShadow(II)
                  },
                  onIframeListenerRegistered(II, JI) {
                    eJ.registerLoadListenerDisposer(II, JI)
                  },
                  onStylesheetLoad(II, JI) {
                    kJ.attachLinkElement(II, JI)
                  },
                  keepIframeSrcFn: aI
                })
              } finally {
                rI = IJ()
              }
              if (iI) return;
              if (!pI) return console.warn("Failed to snapshot the document");
              if (Cp({
                  type: gI.FullSnapshot,
                  data: {
                    node: pI,
                    initialOffset: Di(window)
                  }
                }, JI), iI) return;
              if (Si.forEach((II => II.unlock())), Np.onFullSnapshot(), rI.length) {
                const JI = function(II, JI, iI) {
                  let pI = !1,
                    rI = null,
                    mI = 0,
                    EI = null;
                  const gI = () => null !== EI || II.length > mI,
                    wI = () => {
                      const iI = II[mI];
                      II[mI] = null, mI += 1, iI && wi((() => {
                        EI = JI.beginDeferredLinkInlining(iI, jp.getId(iI))
                      }))
                    },
                    MI = () => {
                      if (!EI) return;
                      const II = EI;
                      let JI = !0;
                      wi((() => {
                        JI = II.advance(200)
                      })), JI && (EI = null)
                    },
                    uI = II => {
                      if (rI = null, pI) return;
                      let JI = 0;
                      do {
                        try {
                          EI || wI(), MI()
                        } catch (II) {
                          null == EI || EI.discard(), EI = null, iJ(1)
                        }
                        JI += 1
                      } while (!pI && gI() && (II ? !II.didTimeout && II.timeRemaining() > 5 : 10 > JI));
                      pI || (gI() ? rI = fp(uI) : iI())
                    };
                  return rI = fp(uI), {
                    cancel() {
                      pI = !0, null == EI || EI.discard(), EI = null, null == rI || rI.cancel(), rI = null
                    },
                    flush() {
                      if (pI) return;
                      pI = !0, null == rI || rI.cancel(), rI = null;
                      let JI = 0,
                        uI = 0;
                      for (; gI() && 50 > JI;) {
                        EI || wI();
                        const iI = EI;
                        if (iI)
                          if (Math.floor(iI.remainingRules() / 200) + 1 > 50 - JI) iI.discard(), EI = null, uI += 1;
                          else {
                            try {
                              MI()
                            } catch (II) {
                              null == EI || EI.discard(), EI = null, uI += 1
                            }
                            JI += 1
                          }
                      }
                      if (gI() || uI > 0) {
                        let JI = uI + (null !== EI ? 1 : 0);
                        for (let iI = mI; II.length > iI; iI++) null !== II[iI] && (JI += 1);
                        iJ(JI), null == EI || EI.discard(), EI = null
                      }
                      iI()
                    }
                  }
                }(rI, kJ, (() => {
                  II === JI && (II = void 0)
                }));
                II = JI
              }
              fI && eJ.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && kJ.adoptStyleSheets(document.adoptedStyleSheets, jp.getId(document))
            } finally {
              QI()
            }
          }
        };
        try {
          const JI = [];
          JI.push(Ei("pagehide", (() => {
            try {
              null == II || II.flush()
            } catch (JI) {}
            II = void 0
          }), window));
          for (const II of ["visibilitychange", "freeze", "resume"]) JI.push(Ei(II, bI, document));
          EJ = II => {
            const iI = mJ.get(II);
            iI && (iI.forEach((II => {
              wi(II);
              const iI = JI.indexOf(II); - 1 !== iI && JI.splice(iI, 1)
            })), mJ.delete(II))
          }, gJ = () => {
            for (const [JI] of mJ) {
              const iI = jp.YG(JI);
              if (iI) try {
                iI.contentDocument && iI.contentDocument.defaultView || null == EJ || EJ(JI)
              } catch (II) {
                null == EJ || EJ(JI)
              } else null == EJ || EJ(JI)
            }
          };
          const mI = II => {
            var JI;
            return ti(zi)({
              mutationCb: MJ,
              mousemoveCb: (II, JI) => Cp({
                type: gI.IncrementalSnapshot,
                data: {
                  source: JI,
                  positions: II
                }
              }),
              mouseInteractionCb: II => Cp({
                type: gI.IncrementalSnapshot,
                data: pI({
                  source: wI.MouseInteraction
                }, II)
              }),
              scrollCb: uJ,
              viewportResizeCb: II => Cp({
                type: gI.IncrementalSnapshot,
                data: pI({
                  source: wI.ViewportResize
                }, II)
              }),
              inputCb: II => Cp({
                type: gI.IncrementalSnapshot,
                data: pI({
                  source: wI.Input
                }, II)
              }),
              mediaInteractionCb: II => Cp({
                type: gI.IncrementalSnapshot,
                data: pI({
                  source: wI.MediaInteraction
                }, II)
              }),
              styleSheetRuleCb: II => Cp({
                type: gI.IncrementalSnapshot,
                data: pI({
                  source: wI.StyleSheetRule
                }, II)
              }),
              styleDeclarationCb: II => Cp({
                type: gI.IncrementalSnapshot,
                data: pI({
                  source: wI.StyleDeclaration
                }, II)
              }),
              canvasMutationCb: xJ,
              fontCb: II => Cp({
                type: gI.IncrementalSnapshot,
                data: pI({
                  source: wI.Font
                }, II)
              }),
              selectionCb(II) {
                Cp({
                  type: gI.IncrementalSnapshot,
                  data: pI({
                    source: wI.Selection
                  }, II)
                })
              },
              customElementCb(II) {
                Cp({
                  type: gI.IncrementalSnapshot,
                  data: pI({
                    source: wI.CustomElement
                  }, II)
                })
              },
              blockClass: uI,
              ignoreClass: kI,
              ignoreSelector: eI,
              maskTextClass: PI,
              maskTextSelector: DI,
              maskInputOptions: BI,
              inlineStylesheet: LI,
              sampling: NI,
              recordDOM: jI,
              recordCanvas: oI,
              canvasMaskingConfigured: DJ,
              inlineImages: TI,
              userTriggeredOnInput: tI,
              collectFonts: SI,
              doc: II,
              maskInputFn: ZI,
              maskTextFn: KI,
              maskAllElementAttributes: yI,
              maskAttributeFn: cI,
              keepIframeSrcFn: aI,
              blockSelector: xI,
              slimDOMOptions: JJ,
              dataURLOptions: lI,
              mirror: jp,
              iframeManager: eJ,
              stylesheetManager: kJ,
              shadowDomManager: LJ,
              processedNodeManager: PJ,
              canvasManager: Np,
              ignoreCSSAttributes: OI,
              attributeFilter: YI,
              plugins: (null == dI || null === (JI = dI.filter((II => II.observer))) || void 0 === JI ? void 0 : JI.map((II => ({
                name: II.name,
                observer: II.observer,
                options: II.options,
                callback: JI => Cp({
                  type: gI.Plugin,
                  data: {
                    plugin: II.name,
                    payload: JI
                  }
                })
              })))) || []
            }, nI)
          };
          eJ.addLoadListener((II => {
            try {
              const iI = jp.getId(II),
                pI = mI(II.contentDocument);
              if ("function" == typeof pI && (JI.push(pI), -1 !== iI)) {
                let II = mJ.get(iI);
                II || (II = new Set, mJ.set(iI, II)), II.add(pI)
              }
            } catch (JI) {
              console.warn(JI)
            }
          })), eJ.addPageHideListener((II => {
            const JI = jp.getId(II);
            null == EJ || EJ(JI), Oi(II)
          }));
          let EI = -1;
          const MI = II => Cp({
              type: gI.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: II
              }
            }),
            XI = () => {
              var II, JI, iI, pI;
              const rI = document,
                mI = null !== (II = null !== (JI = null !== (iI = null !== (pI = rI.fullscreenElement) && void 0 !== pI ? pI : rI.webkitFullscreenElement) && void 0 !== iI ? iI : rI.mozFullScreenElement) && void 0 !== JI ? JI : rI.msFullscreenElement) && void 0 !== II ? II : null,
                gI = mI ? jp.getId(mI) : -1;
              gI !== EI && (-1 !== EI && MI({
                id: EI,
                enter: !1
              }), EI = gI, -1 !== gI && MI({
                id: gI,
                enter: !0
              }))
            },
            HI = () => {
              if (iI || rI) return;
              if (rI = !0, Fp(), iI) return;
              const II = mI(document);
              iI ? "function" == typeof II && Mi([II]) : ("function" == typeof II && JI.push(II), JI.push(Ei("fullscreenchange", XI)), JI.push(Ei("webkitfullscreenchange", XI)), JI.push(Ei("mozfullscreenchange", XI)), JI.push(Ei("MSFullscreenChange", XI)), Wp = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? HI() : (JI.push(Ei("DOMContentLoaded", (() => {
            Cp({
              type: gI.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === sI && setTimeout(HI, 0)
          }))), JI.push(Ei("load", (() => {
            Cp({
              type: gI.Load,
              data: {}
            }), "load" === sI && HI()
          }), window))), () => {
            iI = !0;
            try {
              null == II || II.flush()
            } catch (JI) {}
            II = void 0, Mi(JI), PJ.destroy(), eJ.removeLoadListener(), eJ.destroy(), mJ.clear(), LJ.reset(), jp.reset(), Wp = !1, bi = void 0
          }
        } catch (JI) {
          console.warn(JI)
        }
      }
      sp.addCustomEvent = (II, JI) => {
        if (!Wp) throw new Error("please add custom event after start recording");
        Cp({
          type: gI.Custom,
          data: {
            tag: II,
            payload: JI
          }
        })
      }, sp.freezePage = () => {
        Si.forEach((II => II.freeze()))
      }, sp.takeFullSnapshot = II => {
        if (!Wp) throw new Error("please take full snapshot after start recording");
        Fp(II)
      }, sp.isRecording = () => Wp, sp.mirror = jp, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var tp = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${tp.source}`, "i"), new RegExp(tp.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Sp = Object.create(null);

      function Tp(II) {
        return Tp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
          return typeof II
        } : function(II) {
          return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
        }, Tp(II)
      }

      function dp(II, JI, iI) {
        return (JI = function(II) {
          var JI = function(II) {
            if ("object" != Tp(II) || !II) return II;
            var JI = II[Symbol.toPrimitive];
            if (void 0 !== JI) {
              var iI = JI.call(II, "string");
              if ("object" != Tp(iI)) return iI;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(II)
          }(II);
          return "symbol" == Tp(JI) ? JI : JI + ""
        }(JI)) in II ? Object.defineProperty(II, JI, {
          value: iI,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : II[JI] = iI, II
      }
      Sp.Node = Object.create(null), Sp.ShadowRoot = Object.create(null), Sp.MutationObserver = Object.create(null), Sp.Element = Object.create(null);
      var ap = class {
          constructor(II) {
            dp(this, "fileName", void 0), dp(this, "functionName", void 0), dp(this, "lineNumber", void 0), dp(this, "columnNumber", void 0), this.fileName = II.fileName || "", this.functionName = II.functionName || "", this.lineNumber = II.lineNumber, this.columnNumber = II.columnNumber
          }
          toString() {
            const II = this.lineNumber || "",
              JI = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${II}:${JI})` : `${this.fileName}:${II}:${JI}`
          }
        },
        Op = /(^|@)\S+:\d+/,
        Yp = /^\s*at .*(\S+:\d+|\(native\))/m,
        Rp = /^(eval@)?(\[native code])?$/,
        Qp = {
          parse(II) {
            return II ? void 0 !== II.stacktrace || void 0 !== II["opera#sourceloc"] ? this.parseOpera(II) : II.stack && II.stack.match(Yp) ? this.parseV8OrIE(II) : II.stack ? this.parseFFOrSafari(II) : [] : []
          },
          extractLocation(II) {
            if (-1 === II.indexOf(":")) return [II];
            const JI = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(II.replace(/[()]/g, ""));
            if (!JI) throw new Error(`Cannot parse given url: ${II}`);
            return [JI[1], JI[2] || void 0, JI[3] || void 0]
          },
          parseV8OrIE(II) {
            return II.stack.split("\n").filter((function(II) {
              return !!II.match(Yp)
            }), this).map((function(II) {
              II.indexOf("(eval ") > -1 && (II = II.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let JI = II.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const iI = JI.match(/ (\((.+):(\d+):(\d+)\)$)/);
              JI = iI ? JI.replace(iI[0], "") : JI;
              const pI = JI.split(/\s+/).slice(1),
                rI = this.extractLocation(iI ? iI[1] : pI.pop());
              return new ap({
                functionName: pI.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(rI[0]) > -1 ? void 0 : rI[0],
                lineNumber: rI[1],
                columnNumber: rI[2]
              })
            }), this)
          },
          parseFFOrSafari(II) {
            return II.stack.split("\n").filter((function(II) {
              return !II.match(Rp)
            }), this).map((function(II) {
              if (II.indexOf(" > eval") > -1 && (II = II.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === II.indexOf("@") && -1 === II.indexOf(":")) return new ap({
                functionName: II
              });
              {
                const JI = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  iI = II.match(JI),
                  pI = iI && iI[1] ? iI[1] : void 0,
                  rI = this.extractLocation(II.replace(JI, ""));
                return new ap({
                  functionName: pI,
                  fileName: rI[0],
                  lineNumber: rI[1],
                  columnNumber: rI[2]
                })
              }
            }), this)
          },
          parseOpera(II) {
            return !II.stacktrace || II.message.indexOf("\n") > -1 && II.message.split("\n").length > II.stacktrace.split("\n").length ? this.parseOpera9(II) : II.stack ? this.parseOpera11(II) : this.parseOpera10(II)
          },
          parseOpera9(II) {
            const JI = /Line (\d+).*script (?:in )?(\S+)/i,
              iI = II.message.split("\n"),
              pI = [];
            for (let rI = 2, mI = iI.length; mI > rI; rI += 2) {
              const II = JI.exec(iI[rI]);
              II && pI.push(new ap({
                fileName: II[2],
                lineNumber: parseFloat(II[1])
              }))
            }
            return pI
          },
          parseOpera10(II) {
            const JI = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              iI = II.stacktrace.split("\n"),
              pI = [];
            for (let rI = 0, mI = iI.length; mI > rI; rI += 2) {
              const II = JI.exec(iI[rI]);
              II && pI.push(new ap({
                functionName: II[3] || void 0,
                fileName: II[2],
                lineNumber: parseFloat(II[1])
              }))
            }
            return pI
          },
          parseOpera11(II) {
            return II.stack.split("\n").filter((function(II) {
              return !!II.match(Op) && !II.match(/^Error created at/)
            }), this).map((function(II) {
              const JI = II.split("@"),
                iI = this.extractLocation(JI.pop());
              return new ap({
                functionName: (JI.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: iI[0],
                lineNumber: iI[1],
                columnNumber: iI[2]
              })
            }), this)
          }
        };

      function Up(II) {
        if (!II || !II.outerHTML) return "";
        let JI = "";
        for (; II.parentElement;) {
          let iI = II.localName;
          if (!iI) break;
          iI = iI.toLowerCase();
          const pI = II.parentElement,
            rI = [];
          if (pI.children && pI.children.length > 0)
            for (let II = 0; pI.children.length > II; II++) {
              const JI = pI.children[II];
              JI.localName && JI.localName.toLowerCase && JI.localName.toLowerCase() === iI && rI.push(JI)
            }
          rI.length > 1 && (iI += `:eq(${rI.indexOf(II)})`), JI = iI + (JI ? ">" + JI : ""), II = pI
        }
        return JI
      }

      function lp(II) {
        return Array.isArray(II)
      }

      function vp(II) {
        return "object" == typeof II && null !== II && !lp(II)
      }

      function zp(II, JI) {
        if (0 === JI) return !0;
        const iI = Object.keys(II);
        for (const pI of iI)
          if (vp(II[pI]) && zp(II[pI], JI - 1)) return !0;
        return !1
      }

      function Bp(II, JI) {
        const iI = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(iI, JI);
        const pI = [],
          rI = [];
        return JSON.stringify(II, (function(II, JI) {
          if (pI.length > 0) {
            const iI = pI.indexOf(this);
            ~iI ? pI.splice(iI + 1) : pI.push(this), ~iI ? rI.splice(iI, 1 / 0, II) : rI.push(II), ~pI.indexOf(JI) && (JI = pI[0] === JI ? "[Circular ~]" : "[Circular ~." + rI.slice(0, pI.indexOf(JI)).join(".") + "]")
          } else pI.push(JI);
          if (null === JI) return JI;
          if (void 0 === JI) return "undefined";
          if (vp(mI = JI) && Object.keys(mI).length > iI.numOfKeysLimit || "function" == typeof mI || vp(mI) && zp(mI, iI.depthOfLimit)) return function(II) {
            let JI = II.toString();
            return iI.stringLengthLimit && JI.length > iI.stringLengthLimit && (JI = `${JI.slice(0,iI.stringLengthLimit)}...`), JI
          }(JI);
          var mI;
          if ("bigint" == typeof JI) return JI.toString() + "n";
          if (JI instanceof Event) {
            const II = {};
            for (const iI in JI) {
              const pI = JI[iI];
              II[iI] = lp(pI) ? Up(pI.length ? pI[0] : null) : pI
            }
            return II
          }
          return JI instanceof Node ? JI instanceof HTMLElement ? JI ? JI.outerHTML : "" : JI.nodeName : JI instanceof Error ? JI.stack ? JI.stack + "\nEnd of stack for Error object" : JI.name + ": " + JI.message : JI
        }))
      }
      var Ir = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function Jr(II, JI, iI) {
        const pI = iI ? Object.assign({}, Ir, iI) : Ir,
          rI = pI.logger;
        if (!rI) return () => {};
        let mI;
        mI = "string" == typeof rI ? JI[rI] : rI;
        let EI = 0,
          gI = !1,
          wI = !0;
        const MI = [];
        if (pI.level.includes("error")) {
          const iI = JI => {
            const iI = JI.message;
            II({
              level: "error",
              trace: Qp.parse(JI.error).map((II => II.toString())),
              payload: [Bp(iI, pI.stringifyOptions)]
            })
          };
          JI.addEventListener("error", iI), MI.push((() => {
            JI.removeEventListener("error", iI)
          }));
          const rI = JI => {
            let iI, rI;
            JI.reason instanceof Error ? (iI = JI.reason, rI = [Bp(`Uncaught (in promise) ${iI.name}: ${iI.message}`, pI.stringifyOptions)]) : (iI = new Error, rI = [Bp("Uncaught (in promise)", pI.stringifyOptions), Bp(JI.reason, pI.stringifyOptions)]), II({
              level: "error",
              trace: Qp.parse(iI).map((II => II.toString())),
              payload: rI
            })
          };
          JI.addEventListener("unhandledrejection", rI), MI.push((() => {
            JI.removeEventListener("unhandledrejection", rI)
          }))
        }
        for (const xI of pI.level) MI.push(uI(mI, xI));
        return () => {
          wI = !1, MI.forEach((II => II()))
        };

        function uI(JI, iI) {
          return JI[iI] ? function(rI, mI) {
            try {
              if (!(mI in rI)) return () => {};
              const MI = rI[mI],
                uI = {
                  next: MI
                },
                xI = (rI => function() {
                  for (var mI = arguments.length, MI = new Array(mI), uI = 0; uI < mI; uI++) MI[uI] = arguments[uI];
                  if (rI.apply(JI, MI), wI && !("assert" === iI && MI[0] || gI)) {
                    gI = !0;
                    try {
                      const JI = Qp.parse(new Error).map((II => II.toString())).splice(1),
                        rI = ("assert" === iI ? MI.slice(1) : MI).map((II => Bp(II, pI.stringifyOptions)));
                      EI++, pI.lengthThreshold > EI ? II({
                        level: iI,
                        trace: JI,
                        payload: rI
                      }) : EI === pI.lengthThreshold && II({
                        level: "warn",
                        trace: [],
                        payload: [Bp("The number of log records reached the threshold.")]
                      })
                    } catch (II) {
                      rI.apply(JI, ["rrweb logger error:", II, ...MI])
                    } finally {
                      gI = !1
                    }
                  }
                })((function() {
                  for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
                  return uI.next.apply(this, JI)
                }));
              return "function" == typeof xI && (xI.prototype = xI.prototype || {}, Object.defineProperties(xI, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: MI
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: uI
                }
              })), rI[mI] = xI, () => {
                if (rI[mI] === xI) return void(rI[mI] = uI.next);
                const II = II => {
                  var JI;
                  return "function" == typeof II ? null !== (JI = II.__rrweb_layer__) && void 0 !== JI ? JI : II.__posthog_layer__ : void 0
                };
                let JI = rI[mI],
                  iI = II(JI);
                for (; iI;) {
                  if (iI.next === xI) return void(iI.next = uI.next);
                  JI = iI.next, iI = II(JI)
                }
              }
            } catch (II) {
              return () => {}
            }
          }(JI, iI) : () => {}
        }
      }
      const ir = "u" > typeof window ? window : void 0,
        pr = "u" > typeof globalThis ? globalThis : ir,
        rr = null == pr ? void 0 : pr.document,
        mr = null == pr ? void 0 : pr.location;
      null != pr && pr.XMLHttpRequest && new pr.XMLHttpRequest;
      const Er = "undefined" != typeof globalThis ? globalThis : ir;
      Er && "undefined" == typeof self && (Er.self = Er), Er && "undefined" == typeof File && (Er.File = function() {});
      const gr = null != ir ? ir : {},
        wr = Object.prototype,
        Mr = wr.hasOwnProperty,
        ur = wr.toString,
        xr = Array.isArray || function(II) {
          return "[object Array]" === ur.call(II)
        },
        kr = II => "function" == typeof II,
        er = II => II === Object(II) && !xr(II),
        Pr = II => void 0 === II,
        Dr = II => "[object String]" == ur.call(II),
        Lr = II => null === II,
        Xr = II => Pr(II) || Lr(II),
        Hr = II => "[object Number]" == ur.call(II) && II == II,
        qr = II => "[object Boolean]" === ur.call(II),
        hr = II => II instanceof FormData;

      function Zr(II, JI, iI, pI, rI) {
        return JI > iI && (pI.warn("min cannot be greater than max."), JI = iI), Hr(II) ? II > iI ? (pI.warn(" cannot be  greater than max: " + iI + ". Using max value instead."), iI) : JI > II ? (pI.warn(" cannot be less than min: " + JI + ". Using min value instead."), JI) : II : (pI.warn(" must be a number. using max or fallback. max: " + iI + ", fallback: " + rI), Zr(null != rI ? rI : iI, JI, iI, pI))
      }
      var Kr = class {
        constructor(II) {
          this.C = {}, this.I = II.I, this.R = Zr(II.bucketSize, 0, 100, II.A), this.$ = Zr(II.refillRate, 0, this.R, II.A), this.O = Zr(II.refillInterval, 0, 864e5, II.A)
        }
        F(II, JI) {
          const iI = Math.floor((JI - II.lastAccess) / this.O);
          iI > 0 && (II.tokens = Math.min(II.tokens + iI * this.$, this.R), II.lastAccess = II.lastAccess + iI * this.O)
        }
        consumeRateLimit(II) {
          var JI;
          const iI = Date.now(),
            pI = String(II);
          let rI = this.C[pI];
          return rI ? this.F(rI, iI) : (rI = {
            tokens: this.R,
            lastAccess: iI
          }, this.C[pI] = rI), 0 === rI.tokens || (rI.tokens--, 0 === rI.tokens && (null === (JI = this.I) || void 0 === JI || JI.call(this, II)), 0 === rI.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function yr(II) {
        return II ? II.split("#")[0] : II
      }
      const cr = "NativeGzipValidationError";
      let nr;
      const Cr = II => {
          throw function(II, JI) {
            const iI = new Error(JI);
            try {
              Object.defineProperty(iI, "name", {
                value: II,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (II) {}
            return iI
          }(cr, `Native gzip produced invalid output: ${II}`)
        },
        Fr = (Nr = mI((function*(II, JI) {
          18 > II.size && Cr("too-short");
          const iI = new Uint8Array(yield II.slice(0, 10).arrayBuffer());
          var pI;
          (2 > (pI = iI).length || 31 !== pI[0] || 139 !== pI[1] || 8 !== iI[2]) && Cr("invalid-header");
          const rI = new DataView(yield II.slice(II.size - 8).arrayBuffer());
          rI.getUint32(0, !0) !== (II => {
            const JI = (() => {
              if (nr) return nr;
              nr = [];
              for (let II = 0; 256 > II; II++) {
                let JI = II;
                for (let II = 0; 8 > II; II++) JI = 1 & JI ? 3988292384 ^ JI >>> 1 : JI >>> 1;
                nr[II] = JI >>> 0
              }
              return nr
            })();
            let iI = 4294967295;
            for (let pI = 0; II.length > pI; pI++) iI = JI[255 & (iI ^ II[pI])] ^ iI >>> 8;
            return (4294967295 ^ iI) >>> 0
          })(JI) && Cr("invalid-crc");
          const mI = JI.length >>> 0;
          rI.getUint32(4, !0) !== mI && Cr("invalid-size")
        })), function(II, JI) {
          return Nr.apply(this, arguments)
        });
      var Nr;

      function Ar() {
        return Ar = mI((function*(II) {
          let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            iI = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const JI = (new TextEncoder).encode(II),
              iI = new globalThis.CompressionStream("gzip"),
              rI = iI.writable.getWriter(),
              EI = rI.write(JI).then((() => rI.close())).catch((pI = mI((function*(II) {
                try {
                  yield rI.abort(II)
                } catch (II) {}
                throw II
              })), function(II) {
                return pI.apply(this, arguments)
              })),
              gI = new Response(iI.readable).blob(),
              [wI] = yield Promise.all([gI, EI]);
            return yield Fr(wI, JI), wI
          } catch (II) {
            if (null == iI ? void 0 : iI.rethrow) throw II;
            return JI && console.error("Failed to gzip compress data", II), null
          }
          var pI
        })), Ar.apply(this, arguments)
      }
      const Vr = "0.9.4",
        br = {
          DEBUG: !1,
          LIB_VERSION: Vr,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: Vr
        },
        Wr = function(II) {
          let {
            debugEnabled: JI
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const iI = {
            N(iI) {
              let pI;
              try {
                pI = typeof window > "u" ? void 0 : window
              } catch (II) {
                return
              }
              for (var rI = arguments.length, mI = new Array(rI > 1 ? rI - 1 : 0), EI = 1; EI < rI; EI++) mI[EI - 1] = arguments[EI];
              pI && (br.DEBUG || pI.POSTHOG_DEBUG || JI) && !Pr(pI.console) && pI.console && ("__rrweb_original__" in pI.console[iI] ? pI.console[iI].__rrweb_original__ : pI.console[iI])(II, ...mI)
            },
            debug() {
              for (var II = arguments.length, JI = new Array(II), pI = 0; pI < II; pI++) JI[pI] = arguments[pI];
              iI.N("debug", ...JI)
            },
            info() {
              for (var II = arguments.length, JI = new Array(II), pI = 0; pI < II; pI++) JI[pI] = arguments[pI];
              iI.N("log", ...JI)
            },
            warn() {
              for (var II = arguments.length, JI = new Array(II), pI = 0; pI < II; pI++) JI[pI] = arguments[pI];
              iI.N("warn", ...JI)
            },
            error() {
              for (var II = arguments.length, JI = new Array(II), pI = 0; pI < II; pI++) JI[pI] = arguments[pI];
              iI.N("error", ...JI)
            },
            critical() {
              for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
              console.error(II, ...iI)
            },
            uninitializedWarning(II) {
              iI.error(`You must initialize PostHog before calling ${II}`)
            },
            createLogger: (JI, iI) => Wr(`${II} ${JI}`, iI)
          };
          return iI
        },
        Gr = Wr("[PostHog.js]"),
        jr = Gr.createLogger;

      function or(II, JI) {
        if (!Xr(II))
          if (xr(II)) II.forEach(JI);
          else if (hr(II)) II.forEach(((II, iI) => JI(II, iI)));
        else
          for (const iI in II) Mr.call(II, iI) && JI(II[iI], iI)
      }

      function fr(II, JI, iI, pI) {
        const {
          capture: rI = !1,
          passive: mI = !0
        } = null != pI ? pI : {};
        null == II || II.addEventListener(JI, iI, {
          capture: rI,
          passive: mI
        })
      }
      const sr = ["localhost", "127.0.0.1"],
        tr = II => {
          const JI = null == rr ? void 0 : rr.createElement("a");
          return Pr(JI) ? null : (JI.href = II, JI)
        },
        Sr = () => {},
        Tr = II => {
          var JI;
          if (kr(II)) return null !== (JI = II.__posthog_layer__) && void 0 !== JI ? JI : II.__rrweb_layer__
        };

      function dr(II, JI, iI) {
        try {
          if (!(JI in II)) return Sr;
          const pI = {
              next: II[JI]
            },
            rI = iI((function() {
              for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
              return pI.next.apply(this, JI)
            }));
          return kr(rI) && (rI.prototype = rI.prototype || {}, Object.defineProperties(rI, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: pI
            }
          })), II[JI] = rI, () => {
            if (II[JI] === rI) return void(II[JI] = pI.next);
            let iI = II[JI],
              mI = Tr(iI);
            for (; mI;) {
              if (mI.next === rI) return void(mI.next = pI.next);
              iI = mI.next, mI = Tr(iI)
            }
          }
        } catch (II) {
          return Sr
        }
      }

      function ar(II, JI) {
        var iI;
        const pI = function(II) {
            try {
              return "string" == typeof II ? new URL(II).hostname : "url" in II ? new URL(II.url).hostname : II.hostname
            } catch (II) {
              return null
            }
          }(II),
          rI = {
            hostname: pI,
            isHostDenied: !1
          };
        if (!(null === (iI = JI.payloadHostDenyList) || void 0 === iI ? void 0 : iI.length) || !(null == pI ? void 0 : pI.trim().length)) return rI;
        for (const mI of JI.payloadHostDenyList)
          if (pI.endsWith(mI)) return {
            hostname: pI,
            isHostDenied: !0
          };
        return rI
      }

      function Or(II) {
        var JI;
        const iI = null == ir || null === (JI = ir.location) || void 0 === JI ? void 0 : JI.href;
        return Pr(iI) ? void 0 : function(II, JI) {
          var iI;
          const pI = null == II || null === (iI = II.config) || void 0 === iI ? void 0 : iI.get_current_url;
          if (!kr(pI)) return JI;
          try {
            const II = pI(JI);
            return Dr(II) && II ? II : JI
          } catch (II) {
            return Gr.error("Error in get_current_url, falling back to window.location.href", II), JI
          }
        }(II, iI)
      }
      const Yr = "$stored_person_properties",
        Rr = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        Qr = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        Ur = [16, 15, 14, 13],
        lr = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        vr = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        zr = /[0-9A-Za-z_]/;

      function Br(II) {
        let JI = 0,
          iI = !1;
        for (let pI = II.length - 1; pI >= 0; pI--) {
          let rI = II.charCodeAt(pI) - 48;
          iI && (rI *= 2, rI > 9 && (rI -= 9)), JI += rI, iI = !iI
        }
        return JI % 10 == 0
      }
      const Im = 1e6;

      function Jm(II) {
        var JI;
        return Math.min(Im, null !== (JI = II.payloadSizeLimitBytes) && void 0 !== JI ? JI : Im)
      }
      const im = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: II => II,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: Im,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        pm = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        rm = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        mm = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        Em = II => {
          Xr(II) || or(Object.keys(II), (JI => {
            (II => {
              const JI = II.toLowerCase();
              return pm.includes(JI) || mm.some((II => JI.includes(II)))
            })(JI) && (II[JI] = "redacted")
          }))
        },
        gm = ["/s/", "/e/", "/i/"];

      function wm(II, JI, iI, pI) {
        if (Xr(II)) return II;
        let rI = (null == JI ? void 0 : JI["content-length"]) || function(II) {
          return new Blob([II]).size
        }(II);
        return Dr(rI) && (rI = parseInt(rI)), rI > iI ? `[SessionRecording] ${pI} body too large to record (${rI} bytes)` : II
      }

      function Mm(II, JI) {
        if (Xr(II)) return II;
        let iI = II;
        return function(II) {
          let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (Xr(II)) return !1;
          if (Dr(II)) {
            if (II = II.trim(), JI ? Rr.test((II || "").replace(/[- ]/g, "")) : function(II) {
                let JI;
                for (Qr.lastIndex = 0; JI = Qr.exec(II);) {
                  const II = JI[2];
                  if (!II) continue;
                  const iI = II.replace(/[- ]/g, "");
                  for (let JI = 0; iI.length > JI; JI++)
                    for (const II of Ur) {
                      const pI = JI + II;
                      if (iI.length >= pI) {
                        const II = iI.slice(JI, pI);
                        if (Rr.test(II) && Br(II)) return !0
                      }
                    }
                }
                return !1
              }(II)) return !1;
            if (JI ? lr.test(II) : function(II) {
                let JI;
                for (vr.lastIndex = 0; JI = vr.exec(II);) {
                  const II = JI[1],
                    iI = JI[3];
                  if (!(II && iI && zr.test(II) && zr.test(iI))) return !0
                }
                return !1
              }(II)) return !1
          }
          return !0
        }(iI, !1) || (iI = "[SessionRecording] " + JI + " body redacted"), or(rm, (II => {
          (null == iI ? void 0 : iI.length) && -1 !== (null == iI ? void 0 : iI.indexOf(II)) && (iI = "[SessionRecording] " + JI + " body redacted as might contain: " + II)
        })), iI
      }
      const um = new WeakSet,
        xm = jr("[Recorder]"),
        km = II => "navigation" === II.entryType,
        em = II => "resource" === II.entryType,
        Pm = () => {};

      function Dm(II, JI) {
        var iI;
        return km(JI) && "complete" === (null === (iI = II.document) || void 0 === iI ? void 0 : iI.readyState) && JI.loadEventEnd > 0
      }

      function Lm(II, JI) {
        return JI.recordInitialRequests ? II.performance.getEntries().filter((iI => Dm(II, iI) || em(iI) && JI.initiatorTypes.includes(iI.initiatorType))) : JI.performanceEntryTypeToObserve.includes("navigation") ? function(II) {
          var JI;
          return "complete" !== (null === (JI = II.document) || void 0 === JI ? void 0 : JI.readyState) ? [] : II.performance.getEntriesByType("navigation").filter((JI => Dm(II, JI)))
        }(II) : []
      }

      function Xm(II, JI) {
        return !!JI && (qr(JI) || JI[II])
      }

      function Hm(II) {
        if ("undefined" == typeof Request) return !1;
        if (II instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(II)
        } catch (II) {
          return !1
        }
      }
      const qm = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function hm(II) {
        let {
          type: JI,
          recordBody: iI,
          headers: pI,
          url: rI
        } = II;

        function mI(II) {
          const JI = Object.keys(pI).find((II => "content-type" === II.toLowerCase())),
            iI = JI && pI[JI];
          return II.some((II => null == iI ? void 0 : iI.toLowerCase().includes(II)))
        }
        if (!iI) return !1;
        if (function II(JI) {
            try {
              return "string" == typeof JI ? JI.startsWith("blob:") : JI instanceof URL ? "blob:" === JI.protocol : !!Hm(JI) && II(JI.url)
            } catch (II) {
              return !1
            }
          }(rI)) return !1;
        if (mI(qm)) return !1;
        if (qr(iI)) return !0;
        if (xr(iI)) return mI(iI);
        const EI = iI[JI];
        return qr(EI) ? EI : mI(EI)
      }

      function Zm(II, JI, iI, pI, rI) {
        return Km.apply(this, arguments)
      }

      function Km() {
        return Km = mI((function*(II, JI, iI, pI, rI) {
          let mI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (mI > 10) return xm.warn("Failed to get performance entry for request", {
            url: iI,
            initiatorType: JI
          }), null;
          const EI = function(II, JI) {
            for (let iI = II.length - 1; iI >= 0; iI -= 1)
              if (JI(II[iI])) return II[iI]
          }(II.performance.getEntriesByName(iI), (II => em(II) && II.initiatorType === JI && (Pr(pI) || II.startTime >= pI) && (Pr(rI) || rI >= II.startTime)));
          return EI || (yield new Promise((II => setTimeout(II, 50 * mI))), Zm(II, JI, iI, pI, rI, mI + 1))
        })), Km.apply(this, arguments)
      }

      function ym(II) {
        let {
          body: JI,
          options: iI,
          url: pI
        } = II;
        if (Xr(JI)) return null;
        const {
          hostname: rI,
          isHostDenied: mI
        } = ar(pI, iI);
        if (mI) return rI + " is in deny list";
        if (Dr(JI)) return JI;
        if ((II => "u" > typeof Document && II instanceof Document)(JI)) return JI.textContent;
        if (hr(JI)) return function(II) {
          let JI, iI, pI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const rI = [];
          return or(II, (function(II, pI) {
            Pr(II) || Pr(pI) || "undefined" === pI || (JI = encodeURIComponent((II => II instanceof File)(II) ? II.name : II.toString()), iI = encodeURIComponent(pI), rI[rI.length] = iI + "=" + JI)
          })), rI.join(pI)
        }(JI);
        if (er(JI)) try {
          return JSON.stringify(JI)
        } catch (JI) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(JI)
      }

      function cm(II, JI) {
        let {
          entry: iI,
          method: rI,
          status: mI,
          networkRequest: EI,
          isInitial: gI,
          start: wI,
          end: MI,
          url: uI,
          initiatorType: xI
        } = JI;
        wI = iI ? iI.startTime : wI, MI = iI ? iI.responseEnd : MI;
        const kI = Math.floor(Date.now() - II.performance.now()),
          eI = Math.floor(kI + (wI || 0)),
          PI = [pI(pI({}, iI ? JSON.parse(JSON.stringify(iI.toJSON())) : {
            name: uI
          }), {}, {
            startTime: Pr(wI) ? void 0 : Math.round(wI),
            endTime: Pr(MI) ? void 0 : Math.round(MI),
            timeOrigin: kI,
            timestamp: eI,
            method: rI,
            initiatorType: xI || (iI ? iI.initiatorType : void 0),
            status: mI,
            requestHeaders: EI.requestHeaders,
            requestBody: EI.requestBody,
            responseHeaders: EI.responseHeaders,
            responseBody: EI.responseBody,
            isInitial: gI
          })];
        if ((II => !Lr(II) && ("navigation" === II.entryType || "resource" === II.entryType))(iI))
          for (const pI of iI.serverTiming || []) PI.push({
            timeOrigin: kI,
            timestamp: eI,
            startTime: Math.round(iI.startTime),
            name: pI.name,
            duration: pI.duration,
            entryType: "serverTiming"
          });
        return PI
      }
      const nm = ["video/", "audio/"];

      function Cm(II) {
        return er(II) && kr(II.getReader) && kr(II.tee)
      }
      const Fm = "[SessionReplay] Timeout while trying to read body",
        Nm = "[SessionReplay] Failed to read body";

      function Am(II) {
        return `${Nm}: ${II}`
      }

      function Vm(II) {
        return `[SessionReplay] Body too large to record (> ${II} bytes)`
      }

      function bm(II, JI) {
        if (!JI.streamNetworkBody) return function(II) {
          return new Promise((JI => {
            const iI = setTimeout((() => JI(Fm)), 500);
            try {
              II.clone().text().then((II => JI(II)), (II => JI(Am(II)))).finally((() => clearTimeout(iI)))
            } catch (II) {
              clearTimeout(iI), JI(Nm)
            }
          }))
        }(II);
        const iI = Jm(JI);
        return function(II, JI) {
          try {
            var iI, pI;
            const rI = null === (iI = II.headers) || void 0 === iI || null === (pI = iI.get) || void 0 === pI ? void 0 : pI.call(iI, "content-length");
            if (!rI) return !1;
            const mI = parseInt(rI, 10);
            return Number.isFinite(mI) && mI > JI
          } catch (II) {
            return !1
          }
        }(II, iI) ? Promise.resolve(Vm(iI)) : function(II, JI) {
          return new Promise((iI => {
            let pI, rI = !1;

            function mI() {
              try {
                null == pI || pI.cancel().catch((() => {}))
              } catch (II) {}
            }

            function EI(II) {
              rI || (rI = !0, clearTimeout(gI), mI(), iI(II))
            }
            const gI = setTimeout((() => EI(Fm)), 500);
            let wI;
            try {
              wI = II.clone()
            } catch (II) {
              return void EI(Nm)
            }
            const MI = wI.body;
            if (!Cm(MI) || "undefined" == typeof TextDecoder) {
              try {
                wI.text().then((II => EI(II)), (II => EI(Am(II))))
              } catch (II) {
                EI(Nm)
              }
              return
            }
            try {
              pI = MI.getReader()
            } catch (II) {
              return void EI(Nm)
            }
            const uI = [];
            let xI = 0;
            ! function II() {
              pI.read().then((iI => {
                let {
                  done: pI,
                  value: gI
                } = iI;
                if (rI) mI();
                else if (pI) EI((new TextDecoder).decode(function(II, JI) {
                  const iI = new Uint8Array(JI);
                  let pI = 0;
                  for (const rI of II) iI.set(rI, pI), pI += rI.byteLength;
                  return iI
                }(uI, xI)));
                else {
                  if (gI) {
                    if (xI + gI.byteLength > JI) return void EI(Vm(JI));
                    xI += gI.byteLength, uI.push(gI)
                  }
                  II()
                }
              }), (II => EI(Am(II))))
            }()
          }))
        }(II, iI)
      }

      function Wm(II) {
        return Gm.apply(this, arguments)
      }

      function Gm() {
        return (Gm = mI((function*(II) {
          let {
            r: JI,
            options: iI,
            url: pI
          } = II;
          const {
            hostname: rI,
            isHostDenied: mI
          } = ar(pI, iI);
          return mI ? Promise.resolve(rI + " is in deny list") : bm(JI, iI)
        }))).apply(this, arguments)
      }

      function jm(II) {
        return om.apply(this, arguments)
      }

      function om() {
        return (om = mI((function*(II) {
          let {
            r: JI,
            options: iI,
            url: pI
          } = II;
          const rI = function(II) {
            let {
              r: JI,
              options: iI,
              url: pI
            } = II;
            var rI;
            if ("chunked" === JI.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const mI = null === (rI = JI.headers.get("Content-Type")) || void 0 === rI ? void 0 : rI.toLowerCase(),
              EI = nm.some((II => null == mI ? void 0 : mI.startsWith(II)));
            if (mI && EI) return `Content-Type ${mI} is not supported`;
            const {
              hostname: gI,
              isHostDenied: wI
            } = ar(pI, iI);
            return wI ? gI + " is in deny list" : null
          }({
            r: JI,
            options: iI,
            url: pI
          });
          return Lr(rI) ? bm(JI, iI) : Promise.resolve(rI)
        }))).apply(this, arguments)
      }
      let fm = null;

      function sm(II, JI, iI) {
        if (!("performance" in JI)) return () => {};
        if (fm) return xm.warn("Network observer already initialised, doing nothing"), () => {};
        const rI = iI ? Object.assign({}, im, iI) : im;
        let EI = !0,
          gI = !1;
        const wI = JI => {
            if (!EI) return;
            const iI = [];
            let mI = !1;
            JI.requests.forEach((II => {
              const JI = "serverTiming" === II.entryType;
              if (JI && mI) return;
              let pI;
              try {
                pI = rI.maskRequestFn(II)
              } catch (II) {
                return gI || (gI = !0, xm.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(JI || (mI = !0))
              }
              JI || (mI = !pI || (II => !!II && um.has(II))(pI)), pI && iI.push(pI)
            })), iI.length > 0 && II(pI(pI({}, JI), {}, {
              requests: iI
            }))
          },
          MI = function(II, JI, iI) {
            try {
              II({
                requests: Lm(JI, iI).flatMap((II => cm(JI, {
                  entry: II,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (II) {
              xm.error("Failed to capture initial performance entries for network capture", II)
            }
            const pI = JI.PerformanceObserver,
              rI = null == pI ? void 0 : pI.supportedEntryTypes;
            if (!pI || !xr(rI)) return;
            const mI = rI.filter((II => iI.performanceEntryTypeToObserve.includes(II)));
            if (!mI.length) return;
            const EI = new pI((pI => {
              II({
                requests: pI.getEntries().filter((II => km(II) || em(II) && iI.initiatorTypes.includes(II.initiatorType) && (II => !iI.recordBody && !iI.recordHeaders || "xmlhttprequest" !== II.initiatorType && "fetch" !== II.initiatorType)(II))).flatMap((II => cm(JI, {
                  entry: II,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return EI.observe({
              entryTypes: mI
            }), () => {
              EI.disconnect()
            }
          }(wI, JI, rI),
          uI = rI.recordHeaders || rI.recordBody;
        if (!MI && !uI) return EI = !1, Pm;
        let xI = () => {},
          kI = () => {};
        return uI && (xI = function(II, JI, iI) {
          if (!iI.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const pI = Xm("request", iI.recordHeaders),
            rI = Xm("response", iI.recordHeaders),
            mI = dr(JI.XMLHttpRequest.prototype, "open", (mI => function(EI, gI) {
              let wI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                MI = arguments.length > 3 ? arguments[3] : void 0,
                uI = arguments.length > 4 ? arguments[4] : void 0;
              const xI = this;
              try {
                const mI = new Request(gI),
                  wI = {};
                let MI, uI;
                const kI = {},
                  eI = xI.setRequestHeader.bind(xI);
                xI.setRequestHeader = (II, JI) => (kI[II] = JI, eI(II, JI)), pI && (wI.requestHeaders = kI);
                const PI = xI.send.bind(xI);
                xI.send = II => (hm({
                  type: "request",
                  headers: kI,
                  url: gI,
                  recordBody: iI.recordBody
                }) && (wI.requestBody = ym({
                  body: II,
                  options: iI,
                  url: gI
                })), MI = JI.performance.now(), PI(II));
                const DI = () => {
                    xI.removeEventListener("readystatechange", LI), xI.removeEventListener("error", DI), xI.removeEventListener("abort", DI), xI.removeEventListener("timeout", DI)
                  },
                  LI = () => {
                    if (xI.readyState !== xI.DONE) return;
                    DI(), uI = JI.performance.now();
                    const pI = {};
                    xI.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((II => {
                      const JI = II.split(": "),
                        iI = JI.shift(),
                        rI = JI.join(": ");
                      iI && (pI[iI] = rI)
                    })), rI && (wI.responseHeaders = pI), hm({
                      type: "response",
                      headers: pI,
                      url: gI,
                      recordBody: iI.recordBody
                    }) && (wI.responseBody = ym({
                      body: xI.response,
                      options: iI,
                      url: gI
                    })), Zm(JI, "xmlhttprequest", mI.url, MI, uI).then((iI => {
                      II({
                        requests: cm(JI, {
                          entry: iI,
                          method: EI,
                          status: null == xI ? void 0 : xI.status,
                          networkRequest: wI,
                          start: MI,
                          end: uI,
                          url: gI.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                xI.addEventListener("readystatechange", LI), xI.addEventListener("error", DI), xI.addEventListener("abort", DI), xI.addEventListener("timeout", DI)
              } catch (II) {
                xm.error("Failed to instrument XHR for network capture", II)
              }
              mI.call(xI, EI, gI.toString(), wI, MI, uI)
            }));
          return () => {
            mI()
          }
        }(wI, JI, rI), kI = !0 === rI.captureFetchSynchronously ? function(II, JI, iI) {
          if (!iI.initiatorTypes.includes("fetch")) return () => {};
          const pI = Xm("request", iI.recordHeaders),
            rI = Xm("response", iI.recordHeaders),
            EI = dr(JI, "fetch", (EI => function(gI, wI) {
              let MI;
              try {
                MI = new Request(gI, wI)
              } catch (II) {
                xm.error("Failed to instrument fetch for network capture", II);
                try {
                  return Promise.resolve(EI(gI, wI))
                } catch (II) {
                  return new Promise(((iI, pI) => pI(II)))
                }
              }
              const uI = {};
              let xI, kI;
              const eI = mI((function*() {
                  try {
                    const II = {};
                    MI.headers.forEach(((JI, iI) => {
                      II[iI] = JI
                    })), pI && (uI.requestHeaders = II), !Cm(null == wI ? void 0 : wI.body) && hm({
                      type: "request",
                      headers: II,
                      url: gI,
                      recordBody: iI.recordBody
                    }) && (uI.requestBody = yield Wm({
                      r: MI,
                      options: iI,
                      url: gI
                    }))
                  } catch (II) {
                    xm.error("Failed to record fetch request for network capture", II)
                  }
                }))(),
                PI = (DI = mI((function*(II) {
                  try {
                    const JI = {};
                    II.headers.forEach(((II, iI) => {
                      JI[iI] = II
                    })), rI && (uI.responseHeaders = JI), hm({
                      type: "response",
                      headers: JI,
                      url: gI,
                      recordBody: iI.recordBody
                    }) && (uI.responseBody = yield jm({
                      r: II,
                      options: iI,
                      url: gI
                    }))
                  } catch (II) {
                    xm.error("Failed to record fetch response for network capture", II)
                  }
                })), function(II) {
                  return DI.apply(this, arguments)
                });
              var DI;
              try {
                xI = JI.performance.now()
              } catch (II) {}
              let LI;
              try {
                LI = Hm(gI) ? EI(MI) : EI(gI, wI)
              } catch (II) {
                LI = new Promise(((iI, pI) => pI(II)))
              }
              const XI = Promise.resolve(LI).then((II => {
                try {
                  kI = JI.performance.now()
                } catch (II) {}
                return {
                  status: "fulfilled",
                  response: II
                }
              }), (II => ({
                status: "rejected",
                error: II
              })));
              return mI((function*() {
                let iI;
                try {
                  yield eI;
                  const II = yield XI;
                  if ("rejected" === II.status) throw II.error;
                  return iI = II.response, yield PI(iI), iI
                } finally {
                  (pI = iI, Zm(JI, "fetch", MI.url, xI, kI).then((iI => {
                    II({
                      requests: cm(JI, {
                        entry: iI,
                        method: MI.method,
                        status: null == pI ? void 0 : pI.status,
                        networkRequest: uI,
                        start: xI,
                        end: kI,
                        url: MI.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var pI
              }))()
            }));
          return () => {
            EI()
          }
        }(wI, JI, rI) : function(II, JI, iI) {
          if (!iI.initiatorTypes.includes("fetch")) return () => {};
          const pI = Xm("request", iI.recordHeaders),
            rI = Xm("response", iI.recordHeaders),
            EI = dr(JI, "fetch", (EI => function() {
              var gI = mI((function*(mI, gI) {
                let wI, MI;
                try {
                  wI = new Request(mI, gI)
                } catch (II) {
                  return xm.error("Failed to instrument fetch for network capture", II), EI(mI, gI)
                }
                const uI = {};
                let xI, kI;
                try {
                  try {
                    const II = {};
                    wI.headers.forEach(((JI, iI) => {
                      II[iI] = JI
                    })), pI && (uI.requestHeaders = II), !Cm(null == gI ? void 0 : gI.body) && hm({
                      type: "request",
                      headers: II,
                      url: mI,
                      recordBody: iI.recordBody
                    }) && (uI.requestBody = yield Wm({
                      r: wI,
                      options: iI,
                      url: mI
                    }))
                  } catch (II) {
                    xm.error("Failed to record fetch request for network capture", II)
                  }
                  xI = JI.performance.now(), MI = Hm(mI) ? yield EI(wI): yield EI(mI, gI), kI = JI.performance.now();
                  try {
                    const II = {};
                    MI.headers.forEach(((JI, iI) => {
                      II[iI] = JI
                    })), rI && (uI.responseHeaders = II), hm({
                      type: "response",
                      headers: II,
                      url: mI,
                      recordBody: iI.recordBody
                    }) && (uI.responseBody = yield jm({
                      r: MI,
                      options: iI,
                      url: mI
                    }))
                  } catch (II) {
                    xm.error("Failed to record fetch response for network capture", II)
                  }
                  return MI
                } finally {
                  Zm(JI, "fetch", wI.url, xI, kI).then((iI => {
                    II({
                      requests: cm(JI, {
                        entry: iI,
                        method: wI.method,
                        status: null == MI ? void 0 : MI.status,
                        networkRequest: uI,
                        start: xI,
                        end: kI,
                        url: wI.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(II, JI) {
                return gI.apply(this, arguments)
              }
            }()));
          return () => {
            EI()
          }
        }(wI, JI, rI)), fm = () => {
          EI = !1, null == MI || MI(), xI(), kI(), fm = null
        }, fm
      }
      const tm = "$replay_override_sampling",
        Sm = "$replay_override_linked_flag",
        Tm = "$replay_override_url_trigger",
        dm = "$replay_override_event_trigger",
        am = "$session_is_sampled",
        Om = "$session_recording_url_trigger_activated_session",
        Ym = "$session_recording_event_trigger_activated_session",
        Rm = "$posthog_sr_group_event_trigger_",
        Qm = "$posthog_sr_group_url_trigger_",
        Um = "$sess_rec_flush_size",
        lm = "$sdk_debug_replay_event_trigger_status",
        zm = "$sdk_debug_replay_linked_flag_trigger_status",
        Bm = "$sdk_debug_replay_matched_recording_trigger_groups",
        IE = "$sdk_debug_replay_pending_trigger_conditions",
        JE = "$sdk_debug_replay_remote_trigger_matching_config",
        iE = "$sdk_debug_replay_trigger_groups_count",
        pE = "$sdk_debug_replay_url_trigger_status",
        rE = "$sdk_debug_rrweb_attached",
        mE = "$sdk_debug_rrweb_start_attempted",
        EE = "$session_recording_start_reason",
        gE = "disabled",
        wE = "sampled",
        ME = "active",
        uE = "buffering",
        xE = "paused",
        kE = "rrweb_error",
        eE = "trigger_activated",
        PE = "trigger_pending",
        DE = "trigger_disabled";

      function LE(II, JI, iI, pI, rI, mI) {
        return 0 === JI ? DE : (null == II ? void 0 : II.get_property(iI ? pI + iI : rI)) === mI ? eE : PE
      }

      function XE(II, JI, iI) {
        return JI.some((JI => {
          var pI;
          return "regex" === JI.matching && (null !== (pI = null == iI ? void 0 : iI.get(JI.url)) && void 0 !== pI ? pI : new RegExp(JI.url)).test(II)
        }))
      }

      function HE(II) {
        return II.includes("trigger_activated") ? eE : II.includes("trigger_pending") ? PE : DE
      }

      function qE(II) {
        const JI = new Set(II);
        switch (JI.delete(DE), JI.size) {
          case 0:
            return DE;
          case 1:
            return Array.from(JI)[0];
          default:
            return PE
        }
      }
      var hE = class {
          constructor(II) {
            this.q = II
          }
          triggerStatus(II) {
            return HE(this.q.map((JI => JI.triggerStatus(II))))
          }
          triggerStatusNoSideEffects(II) {
            return HE(this.q.map((JI => JI.triggerStatusNoSideEffects(II))))
          }
          stop() {
            this.q.forEach((II => II.stop()))
          }
        },
        ZE = class {
          constructor(II) {
            this.q = II
          }
          triggerStatus(II) {
            return qE(this.q.map((JI => JI.triggerStatus(II))))
          }
          triggerStatusNoSideEffects(II) {
            return qE(this.q.map((JI => JI.triggerStatusNoSideEffects(II))))
          }
          stop() {
            this.q.forEach((II => II.stop()))
          }
        },
        KE = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return eE
          }
          stop() {}
        };
      const yE = II => "sessionRecording" in II;
      var cE = class {
          constructor(II, JI) {
            this._instance = II, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = JI
          }
          onConfig(II) {
            var JI, iI;
            this.j = (yE(II) ? er(II.sessionRecording) ? null === (JI = II.sessionRecording) || void 0 === JI ? void 0 : JI.urlTriggers : [] : null == II ? void 0 : II.urlTriggers) || [], this.B = (yE(II) ? er(II.sessionRecording) ? null === (iI = II.sessionRecording) || void 0 === iI ? void 0 : iI.urlBlocklist : [] : null == II ? void 0 : II.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const II of this.j)
              if ("regex" === II.matching && !this.H.has(II.url)) try {
                this.H.set(II.url, new RegExp(II.url))
              } catch (JI) {
                Gr.error("Invalid URL trigger regex pattern:", II.url, JI)
              }
            for (const II of this.B)
              if ("regex" === II.matching && !this.U.has(II.url)) try {
                this.U.set(II.url, new RegExp(II.url))
              } catch (JI) {
                Gr.error("Invalid URL blocklist regex pattern:", II.url, JI)
              }
          }
          onRemoteConfig(II) {
            this.onConfig(II)
          }
          Z(II) {
            return LE(this._instance, this.j.length, this.V, Qm, Om, II)
          }
          triggerStatus(II) {
            const JI = this.triggerStatusNoSideEffects(II);
            return this._instance.register_for_session({
              [pE]: JI
            }), JI
          }
          triggerStatusNoSideEffects(II) {
            return this.Z(II)
          }
          isCurrentUrlBlocked() {
            const II = Or(this._instance);
            if (!II) return !1;
            try {
              return XE(II, this.B, this.U)
            } catch (II) {
              return !0
            }
          }
          checkUrlBlocklist(II, JI) {
            const iI = Or(this._instance);
            if (!iI) return;
            if (iI === this.W) return;
            this.W = iI;
            const pI = this.urlBlocked,
              rI = XE(iI, this.B, this.U);
            pI && rI || (rI && !pI ? II() : !rI && pI && JI())
          }
          checkUrlTriggerConditions(II, JI, iI, pI) {
            const rI = Or(this._instance);
            if (!rI) return;
            if (rI === this.W) return;
            this.W = rI;
            const mI = this.urlBlocked,
              EI = XE(rI, this.B, this.U);
            EI && !mI ? II() : !EI && mI && JI();
            const gI = this.Z(pI) === eE,
              wI = XE(rI, this.j, this.H);
            !gI && wI && iI("url", rI)
          }
          stop() {
            this.W = ""
          }
        },
        nE = class {
          constructor(II) {
            this._instance = II, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const II = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [zm]: II
            }), II
          }
          triggerStatusNoSideEffects() {
            let II = PE;
            return Xr(this.linkedFlag) && (II = DE), this.linkedFlagSeen && (II = eE), II
          }
          onConfig(II, JI) {
            var iI;
            if (this.linkedFlag = (yE(II) ? er(II.sessionRecording) ? null === (iI = II.sessionRecording) || void 0 === iI ? void 0 : iI.linkedFlag : null : null == II ? void 0 : II.linkedFlag) || null, !Xr(this.linkedFlag) && !this.linkedFlagSeen) {
              const II = Dr(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                iI = Dr(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((pI, rI) => {
                let mI = !1;
                if (er(rI) && II in rI) {
                  const JI = rI[II];
                  mI = qr(JI) ? !0 === JI : iI ? JI === iI : !!JI
                }
                const EI = mI && !this.linkedFlagSeen;
                this.linkedFlagSeen = mI, EI && JI(II, iI)
              }))
            }
          }
          onRemoteConfig(II, JI) {
            this.onConfig(II, JI)
          }
          stop() {
            this.J()
          }
        },
        CE = class {
          constructor(II, JI) {
            this._instance = II, this.K = [], this.V = JI
          }
          onConfig(II) {
            var JI;
            this.K = (yE(II) ? er(II.sessionRecording) ? null === (JI = II.sessionRecording) || void 0 === JI ? void 0 : JI.eventTriggers : [] : null == II ? void 0 : II.eventTriggers) || []
          }
          onRemoteConfig(II) {
            this.onConfig(II)
          }
          X(II) {
            return LE(this._instance, this.K.length, this.V, Rm, Ym, II)
          }
          triggerStatus(II) {
            const JI = this.triggerStatusNoSideEffects(II);
            return this._instance.register_for_session({
              [lm]: JI
            }), JI
          }
          triggerStatusNoSideEffects(II) {
            return this.X(II)
          }
          checkEventTriggerConditions(II, JI, iI) {
            if (0 === this.K.length) return;
            const pI = this.X(iI) === eE,
              rI = this.K.includes(II);
            !pI && rI && JI("event", II)
          }
          stop() {}
        },
        FE = class {
          constructor(II, JI, iI) {
            if (this._instance = II, this.group = JI, this.Y = new cE(II, JI.id), this.tt = new CE(II, JI.id), this.et = new nE(II), JI.conditions.events && JI.conditions.events.length > 0 || JI.conditions.urls && JI.conditions.urls.length > 0 || JI.conditions.flag) {
              const II = (JI.conditions.events || []).map((II => II.name)),
                pI = {
                  urlTriggers: JI.conditions.urls || [],
                  eventTriggers: II,
                  linkedFlag: JI.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(pI), this.tt.onConfig(pI), this.et.onConfig(pI, iI);
              const rI = [this.tt, this.Y, this.et];
              this.nt = "any" === JI.conditions.matchType ? new hE(rI) : new ZE(rI)
            } else this.nt = new KE
          }
          triggerStatus(II) {
            return this.nt.triggerStatus(II)
          }
          triggerStatusNoSideEffects(II) {
            return this.nt.triggerStatusNoSideEffects(II)
          }
          getPendingTriggerConditions(II) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(II) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(II)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(II)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((II => {
              let {
                status: JI
              } = II;
              return JI === PE
            })).map((II => {
              let {
                label: JI
              } = II;
              return JI
            }))
          }
          checkEventTriggerConditions(II, JI, iI) {
            this.tt.checkEventTriggerConditions(II, JI, iI)
          }
          checkUrlTriggerConditions(II, JI, iI, pI) {
            this.Y.checkUrlTriggerConditions(II, JI, iI, pI)
          }
          activateTrigger(II, JI) {
            var iI;
            const pI = "url" === II ? Qm + this.group.id : Rm + this.group.id;
            null === (iI = this._instance.persistence) || void 0 === iI || iI.register({
              [pI]: JI
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function NE(II) {
        if (II.rrwebError) return kE;
        if (!II.receivedFlags) return uE;
        if (!II.isRecordingEnabled) return gE;
        if (II.urlTriggerMatching.urlBlocked) return xE;
        const JI = !0 === II.isSampled,
          iI = new hE([II.eventTriggerMatching, II.urlTriggerMatching, II.linkedFlagMatching]).triggerStatus(II.sessionId);
        return JI ? wE : "trigger_activated" === iI ? ME : "trigger_pending" === iI ? uE : !1 === II.isSampled ? gE : ME
      }

      function AE(II) {
        if (II.rrwebError) return kE;
        if (!II.receivedFlags) return uE;
        if (!II.isRecordingEnabled) return gE;
        if (II.urlTriggerMatching.urlBlocked) return xE;
        const JI = new ZE([II.eventTriggerMatching, II.urlTriggerMatching, II.linkedFlagMatching]).triggerStatus(II.sessionId),
          iI = JI !== DE,
          pI = qr(II.isSampled);
        return iI && "trigger_pending" === JI ? uE : iI && "trigger_disabled" === JI || pI && !II.isSampled ? gE : !0 === II.isSampled ? wE : ME
      }

      function VE() {
        const II = [];
        return function(JI, iI) {
          if (er(iI) || xr(iI)) {
            for (; II.length > 0 && II[II.length - 1] !== this;) II.pop();
            return II.includes(iI) ? "[Circular]" : (II.push(iI), iI)
          }
          return iI
        }
      }

      function bE(II) {
        try {
          const JI = JSON.stringify(II, VE());
          return JI ? new Blob([JI]).size : 0
        } catch (II) {
          return -1
        }
      }

      function WE(II) {
        if (Lr(II)) return 4;
        if (Pr(II)) return 0;
        switch (typeof II) {
          case "string":
            return II.length + 2;
          case "number":
            return String(II).length;
          case "boolean":
            return II ? 4 : 5;
          case "object": {
            if (xr(II)) {
              let JI = 2;
              for (let iI = 0; II.length > iI; iI++) {
                iI > 0 && (JI += 1);
                const pI = II[iI];
                JI += Pr(pI) || Lr(pI) ? 4 : WE(pI)
              }
              return JI
            }
            const JI = II;
            let iI = 2,
              pI = !0;
            for (const II in JI) {
              if (!{}.hasOwnProperty.call(JI, II)) continue;
              const rI = JI[II];
              Pr(rI) || (pI || (iI += 1), pI = !1, iI += II.length + 3 + WE(rI))
            }
            return iI
          }
          default:
            return 0
        }
      }

      function GE(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (II.size >= JI && II.data.length > 1) {
          const JI = Math.floor(II.data.length / 2),
            iI = II.sizes.slice(0, JI),
            pI = II.sizes.slice(JI);
          return [GE({
            size: iI.reduce(((II, JI) => II + JI), 0),
            data: II.data.slice(0, JI),
            sizes: iI,
            sessionId: II.sessionId,
            windowId: II.windowId
          }), GE({
            size: pI.reduce(((II, JI) => II + JI), 0),
            data: II.data.slice(JI),
            sizes: pI,
            sessionId: II.sessionId,
            windowId: II.windowId
          })].flatMap((II => II))
        }
        return [II]
      }
      var jE = Uint8Array,
        oE = Uint16Array,
        fE = Uint32Array,
        sE = new jE([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        tE = new jE([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        SE = new jE([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        TE = function(II, JI) {
          for (var iI = new oE(31), pI = 0; 31 > pI; ++pI) iI[pI] = JI += 1 << II[pI - 1];
          var rI = new fE(iI[30]);
          for (pI = 1; 30 > pI; ++pI)
            for (var mI = iI[pI]; iI[pI + 1] > mI; ++mI) rI[mI] = mI - iI[pI] << 5 | pI;
          return [iI, rI]
        },
        dE = TE(sE, 2),
        aE = dE[1];
      dE[0][28] = 258, aE[258] = 28;
      for (var OE = TE(tE, 0)[1], YE = new oE(32768), RE = 0; 32768 > RE; ++RE) {
        var QE = (43690 & RE) >>> 1 | (21845 & RE) << 1;
        YE[RE] = ((65280 & (QE = (61680 & (QE = (52428 & QE) >>> 2 | (13107 & QE) << 2)) >>> 4 | (3855 & QE) << 4)) >>> 8 | (255 & QE) << 8) >>> 1
      }
      var UE = function(II, JI, iI) {
          for (var pI = II.length, rI = 0, mI = new oE(JI); pI > rI; ++rI) ++mI[II[rI] - 1];
          var EI, gI = new oE(JI);
          for (rI = 0; JI > rI; ++rI) gI[rI] = gI[rI - 1] + mI[rI - 1] << 1;
          if (iI) {
            EI = new oE(1 << JI);
            var wI = 15 - JI;
            for (rI = 0; pI > rI; ++rI)
              if (II[rI])
                for (var MI = rI << 4 | II[rI], uI = JI - II[rI], xI = gI[II[rI] - 1]++ << uI, kI = xI | (1 << uI) - 1; kI >= xI; ++xI) EI[YE[xI] >>> wI] = MI
          } else
            for (EI = new oE(pI), rI = 0; pI > rI; ++rI) EI[rI] = YE[gI[II[rI] - 1]++] >>> 15 - II[rI];
          return EI
        },
        lE = new jE(288);
      for (RE = 0; 144 > RE; ++RE) lE[RE] = 8;
      for (RE = 144; 256 > RE; ++RE) lE[RE] = 9;
      for (RE = 256; 280 > RE; ++RE) lE[RE] = 7;
      for (RE = 280; 288 > RE; ++RE) lE[RE] = 8;
      var vE = new jE(32);
      for (RE = 0; 32 > RE; ++RE) vE[RE] = 5;
      var zE = UE(lE, 9, 0),
        BE = UE(vE, 5, 0),
        Ig = function(II) {
          return (II / 8 | 0) + (7 & II && 1)
        },
        Jg = function(II, JI, iI) {
          (null == JI || 0 > JI) && (JI = 0), (null == iI || iI > II.length) && (iI = II.length);
          var pI = new(II instanceof oE ? oE : II instanceof fE ? fE : jE)(iI - JI);
          return pI.set(II.subarray(JI, iI)), pI
        },
        ig = function(II, JI, iI) {
          var pI = JI / 8 | 0;
          II[pI] |= iI <<= 7 & JI, II[pI + 1] |= iI >>> 8
        },
        pg = function(II, JI, iI) {
          var pI = JI / 8 | 0;
          II[pI] |= iI <<= 7 & JI, II[pI + 1] |= iI >>> 8, II[pI + 2] |= iI >>> 16
        },
        rg = function(II, JI) {
          for (var iI = [], pI = 0; II.length > pI; ++pI) II[pI] && iI.push({
            s: pI,
            f: II[pI]
          });
          var rI = iI.length,
            mI = iI.slice();
          if (!rI) return [new jE(0), 0];
          if (1 == rI) {
            var EI = new jE(iI[0].s + 1);
            return EI[iI[0].s] = 1, [EI, 1]
          }
          iI.sort((function(II, JI) {
            return II.f - JI.f
          })), iI.push({
            s: -1,
            f: 25001
          });
          var gI = iI[0],
            wI = iI[1],
            MI = 0,
            uI = 1,
            xI = 2;
          for (iI[0] = {
              s: -1,
              f: gI.f + wI.f,
              l: gI,
              r: wI
            }; uI != rI - 1;) gI = iI[iI[xI].f > iI[MI].f ? MI++ : xI++], wI = iI[MI != uI && iI[xI].f > iI[MI].f ? MI++ : xI++], iI[uI++] = {
            s: -1,
            f: gI.f + wI.f,
            l: gI,
            r: wI
          };
          var kI = mI[0].s;
          for (pI = 1; rI > pI; ++pI) mI[pI].s > kI && (kI = mI[pI].s);
          var eI = new oE(kI + 1),
            PI = mg(iI[uI - 1], eI, 0);
          if (PI > JI) {
            pI = 0;
            var DI = 0,
              LI = PI - JI,
              XI = 1 << LI;
            for (mI.sort((function(II, JI) {
                return eI[JI.s] - eI[II.s] || II.f - JI.f
              })); rI > pI; ++pI) {
              var HI = mI[pI].s;
              if (JI >= eI[HI]) break;
              DI += XI - (1 << PI - eI[HI]), eI[HI] = JI
            }
            for (DI >>>= LI; DI > 0;) {
              var qI = mI[pI].s;
              JI > eI[qI] ? DI -= 1 << JI - eI[qI]++ - 1 : ++pI
            }
            for (; pI >= 0 && DI; --pI) {
              var hI = mI[pI].s;
              eI[hI] == JI && (--eI[hI], ++DI)
            }
            PI = JI
          }
          return [new jE(eI), PI]
        },
        mg = function(II, JI, iI) {
          return -1 == II.s ? Math.max(mg(II.l, JI, iI + 1), mg(II.r, JI, iI + 1)) : JI[II.s] = iI
        },
        Eg = function(II) {
          for (var JI = II.length; JI && !II[--JI];);
          for (var iI = new oE(++JI), pI = 0, rI = II[0], mI = 1, EI = function(II) {
              iI[pI++] = II
            }, gI = 1; JI >= gI; ++gI)
            if (II[gI] == rI && gI != JI) ++mI;
            else {
              if (!rI && mI > 2) {
                for (; mI > 138; mI -= 138) EI(32754);
                mI > 2 && (EI(mI > 10 ? mI - 11 << 5 | 28690 : mI - 3 << 5 | 12305), mI = 0)
              } else if (mI > 3) {
                for (EI(rI), --mI; mI > 6; mI -= 6) EI(8304);
                mI > 2 && (EI(mI - 3 << 5 | 8208), mI = 0)
              }
              for (; mI--;) EI(rI);
              mI = 1, rI = II[gI]
            } return [iI.subarray(0, pI), JI]
        },
        gg = function(II, JI) {
          for (var iI = 0, pI = 0; JI.length > pI; ++pI) iI += II[pI] * JI[pI];
          return iI
        },
        wg = function(II, JI, iI) {
          var pI = iI.length,
            rI = Ig(JI + 2);
          II[rI] = 255 & pI, II[rI + 1] = pI >>> 8, II[rI + 2] = 255 ^ II[rI], II[rI + 3] = 255 ^ II[rI + 1];
          for (var mI = 0; pI > mI; ++mI) II[rI + mI + 4] = iI[mI];
          return 8 * (rI + 4 + pI)
        },
        Mg = function(II, JI, iI, pI, rI, mI, EI, gI, wI, MI, uI) {
          ig(JI, uI++, iI), ++rI[256];
          for (var xI = rg(rI, 15), kI = xI[0], eI = xI[1], PI = rg(mI, 15), DI = PI[0], LI = PI[1], XI = Eg(kI), HI = XI[0], qI = XI[1], hI = Eg(DI), ZI = hI[0], KI = hI[1], yI = new oE(19), cI = 0; HI.length > cI; ++cI) yI[31 & HI[cI]]++;
          for (cI = 0; ZI.length > cI; ++cI) yI[31 & ZI[cI]]++;
          for (var nI = rg(yI, 7), CI = nI[0], FI = nI[1], NI = 19; NI > 4 && !CI[SE[NI - 1]]; --NI);
          var AI, VI, bI, WI, GI = MI + 5 << 3,
            jI = gg(rI, lE) + gg(mI, vE) + EI,
            oI = gg(rI, kI) + gg(mI, DI) + EI + 14 + 3 * NI + gg(yI, CI) + (2 * yI[16] + 3 * yI[17] + 7 * yI[18]);
          if (jI >= GI && oI >= GI) return wg(JI, uI, II.subarray(wI, wI + MI));
          if (ig(JI, uI, 1 + (jI > oI)), uI += 2, jI > oI) {
            AI = UE(kI, eI, 0), VI = kI, bI = UE(DI, LI, 0), WI = DI;
            var fI = UE(CI, FI, 0);
            for (ig(JI, uI, qI - 257), ig(JI, uI + 5, KI - 1), ig(JI, uI + 10, NI - 4), uI += 14, cI = 0; NI > cI; ++cI) ig(JI, uI + 3 * cI, CI[SE[cI]]);
            uI += 3 * NI;
            for (var sI = [HI, ZI], tI = 0; 2 > tI; ++tI) {
              var SI = sI[tI];
              for (cI = 0; SI.length > cI; ++cI) ig(JI, uI, fI[TI = 31 & SI[cI]]), uI += CI[TI], TI > 15 && (ig(JI, uI, SI[cI] >>> 5 & 127), uI += SI[cI] >>> 12)
            }
          } else AI = zE, VI = lE, bI = BE, WI = vE;
          for (cI = 0; gI > cI; ++cI)
            if (pI[cI] > 255) {
              var TI;
              pg(JI, uI, AI[257 + (TI = pI[cI] >>> 18 & 31)]), uI += VI[TI + 257], TI > 7 && (ig(JI, uI, pI[cI] >>> 23 & 31), uI += sE[TI]);
              var dI = 31 & pI[cI];
              pg(JI, uI, bI[dI]), uI += WI[dI], dI > 3 && (pg(JI, uI, pI[cI] >>> 5 & 8191), uI += tE[dI])
            } else pg(JI, uI, AI[pI[cI]]), uI += VI[pI[cI]];
          return pg(JI, uI, AI[256]), uI + VI[256]
        },
        ug = new fE([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        xg = (new jE(0), function() {
          for (var II = new fE(256), JI = 0; 256 > JI; ++JI) {
            for (var iI = JI, pI = 9; --pI;) iI = (1 & iI && 3988292384) ^ iI >>> 1;
            II[JI] = iI
          }
          return II
        }()),
        kg = function(II, JI, iI) {
          for (; iI; ++JI) II[JI] = iI, iI >>>= 8
        };

      function eg(II, JI) {
        var iI = "";
        if (!JI && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(II);
        for (var pI = 0; II.length > pI;) {
          var rI = II[pI++];
          128 > rI || JI ? iI += String.fromCharCode(rI) : 224 > rI ? iI += String.fromCharCode((31 & rI) << 6 | 63 & II[pI++]) : 240 > rI ? iI += String.fromCharCode((15 & rI) << 12 | (63 & II[pI++]) << 6 | 63 & II[pI++]) : (rI = ((15 & rI) << 18 | (63 & II[pI++]) << 12 | (63 & II[pI++]) << 6 | 63 & II[pI++]) - 65536, iI += String.fromCharCode(55296 | rI >> 10, 56320 | 1023 & rI))
        }
        return iI
      }
      var Pg = class {
        constructor(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var iI, pI, rI, mI;
          this._rrweb = II, this.it = JI, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const II = Date.now(),
              JI = II - this.ot;
            JI > 0 ? (this.ct = Math.min(this.dt, this.ct + JI / 1e3 * this.ht), this.ot = II) : this.ot = II
          }, this.ft = II => {
            if (!this.rt[II]) {
              var JI, iI;
              this.rt[II] = !0;
              const pI = this.vt(II);
              null === (JI = (iI = this.it).onBlockedNode) || void 0 === JI || JI.call(iI, II, pI)
            }
          }, this.yt = II => {
            const JI = this.vt(II);
            if ("svg" !== (null == JI ? void 0 : JI.nodeName) && JI instanceof Element) {
              const II = JI.closest("svg");
              if (II) return [this._rrweb.mirror.getId(II), II]
            }
            return [II, JI]
          }, this.vt = II => this._rrweb.mirror.YG(II), this.bt = II => {
            var JI, iI, pI, rI, mI, EI, gI, wI;
            return (null !== (JI = null === (iI = II.removes) || void 0 === iI ? void 0 : iI.length) && void 0 !== JI ? JI : 0) + (null !== (pI = null === (rI = II.attributes) || void 0 === rI ? void 0 : rI.length) && void 0 !== pI ? pI : 0) + (null !== (mI = null === (EI = II.texts) || void 0 === EI ? void 0 : EI.length) && void 0 !== mI ? mI : 0) + (null !== (gI = null === (wI = II.adds) || void 0 === wI ? void 0 : wI.length) && void 0 !== gI ? gI : 0)
          }, this.throttleMutations = II => {
            if (3 !== II.type || 0 !== II.data.source) return II;
            const JI = II.data,
              iI = this.bt(JI);
            if (JI.attributes) {
              const II = JI.attributes.length;
              JI.attributes = JI.attributes.filter((II => {
                const [JI] = this.yt(II.id);
                return !this.wt.consumeRateLimit(JI) && II
              }));
              const iI = II - JI.attributes.length;
              var pI, rI;
              iI > 0 && (null === (pI = (rI = this.it).onDroppedAttributeMutations) || void 0 === pI || pI.call(rI, iI))
            }
            const mI = this.bt(JI);
            if (0 === mI && iI !== mI) return;
            if (this.kt) return II;
            this.ut();
            const EI = WE(II);
            var gI, wI;
            return EI > this.ct ? (null === (gI = (wI = this.it).onDroppedOversizedMutation) || void 0 === gI || gI.call(wI, EI), void this._t()) : (this.ct -= EI, II)
          }, this._t = () => {
            if (this.St) return;
            const II = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var II, JI;
              this.St = void 0, this.st = Date.now(), null === (II = (JI = this.it).requestFullSnapshot) || void 0 === II || II.call(JI)
            }), II)
          }, this.wt = new Kr({
            bucketSize: null !== (iI = this.it.bucketSize) && void 0 !== iI ? iI : 100,
            refillRate: null !== (pI = this.it.refillRate) && void 0 !== pI ? pI : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: Gr
          }), this.dt = null !== (rI = this.it.bytesBucketSize) && void 0 !== rI ? rI : 0, this.ht = null !== (mI = this.it.bytesRefillRate) && void 0 !== mI ? mI : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const EI = this.it.resyncIntervalMs;
          this.xt = Hr(EI) && Number.isFinite(EI) && EI > 0 ? EI : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(II) {
        return 0 > II ? Math.ceil(II) : Math.floor(II)
      }), Number.isInteger || (Number.isInteger = function(II) {
        return Hr(II) && isFinite(II) && Math.floor(II) === II
      }), ir && !Pr(ir.crypto) && crypto;
      let Dg = null;
      const Lg = {
        At() {
          if (!Lr(Dg)) return Dg;
          if (Dg = !0, Pr(ir)) Dg = !1;
          else try {
            const II = "__support__";
            Lg.$t(II, "xyz"), '"xyz"' !== Lg.Ot(II) && (Dg = !1), Lg.Pt(II)
          } catch (II) {
            Dg = !1
          }
          return Dg
        },
        Lt(II) {
          Gr.error("sessionStorage error: ", II)
        },
        Ot(II) {
          try {
            return null == ir ? void 0 : ir.sessionStorage.getItem(II)
          } catch (II) {
            Lg.Lt(II)
          }
          return null
        },
        Dt(II) {
          try {
            return JSON.parse(Lg.Ot(II)) || null
          } catch (II) {}
          return null
        },
        $t(II, JI) {
          try {
            return null == ir || ir.sessionStorage.setItem(II, JSON.stringify(JI)), !0
          } catch (II) {
            Lg.Lt(II)
          }
          return !1
        },
        Pt(II) {
          try {
            null == ir || ir.sessionStorage.removeItem(II)
          } catch (II) {
            Lg.Lt(II)
          }
        }
      };
      br.DEBUG = !1, br.LIB_VERSION = "1.438.7", br.LIB_NAME = "web";
      var Xg = br,
        Hg = class {
          constructor(II) {
            if (!II.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = II.get_property.bind(II), this.Nt = II.persistence.set_property.bind(II.persistence)
          }
          trackSize(II, JI) {
            this.Nt(Um, {
              sessionId: II,
              size: this.currentTrackedSize(II) + JI
            })
          }
          currentTrackedSize(II) {
            const JI = this.Ft(Um);
            return er(iI = JI) && Dr(iI.sessionId) && Hr(iI.size) && JI.sessionId === II ? JI.size : 0;
            var iI
          }
        };

      function qg(II, JI) {
        return function(II) {
          let JI = 0;
          for (let iI = 0; II.length > iI; iI++) JI = (JI << 5) - JI + II.charCodeAt(iI), JI |= 0;
          return Math.abs(JI)
        }(II) % 100 < Zr(100 * JI, 0, 100, Gr)
      }
      const hg = (II, JI) => {
          if (!(II => {
              try {
                new RegExp(II)
              } catch (II) {
                return !1
              }
              return !0
            })(JI)) return !1;
          try {
            return new RegExp(JI).test(II)
          } catch (II) {
            return !1
          }
        },
        Zg = II => II.toLowerCase(),
        Kg = {
          exact: (II, JI) => JI.some((JI => II.some((II => JI === II)))),
          is_not: (II, JI) => JI.every((JI => II.every((II => JI !== II)))),
          regex: (II, JI) => JI.some((JI => II.some((II => hg(JI, II))))),
          not_regex: (II, JI) => JI.every((JI => II.every((II => !hg(JI, II))))),
          icontains: (II, JI) => JI.map(Zg).some((JI => II.map(Zg).some((II => JI.includes(II))))),
          not_icontains: (II, JI) => JI.map(Zg).every((JI => II.map(Zg).every((II => !JI.includes(II))))),
          gt: (II, JI) => JI.some((JI => {
            const iI = parseFloat(JI);
            return !isNaN(iI) && II.some((II => iI > parseFloat(II)))
          })),
          lt: (II, JI) => JI.some((JI => {
            const iI = parseFloat(JI);
            return !isNaN(iI) && II.some((II => iI < parseFloat(II)))
          }))
        },
        yg = new Set(["is_not", "not_icontains", "not_regex"]);

      function cg(II, JI, iI) {
        return !II || 0 === II.length || II.every((II => {
          const pI = "person" === II.type ? iI : JI,
            rI = null == pI ? void 0 : pI[II.key],
            mI = II.operator || "exact";
          if (Pr(rI) || Lr(rI)) return yg.has(mI);
          const EI = Kg[mI];
          return !!EI && !Pr(II.value) && !Lr(II.value) && EI(xr(II.value) ? II.value.map(String) : [String(II.value)], xr(rI) ? rI.map(String) : [String(rI)])
        }))
      }
      const ng = jr("[SessionRecording]");

      function Cg(II, JI) {
        return JI ? II : "!" + II
      }

      function Fg(II, JI) {
        return II === JI || II !== "!" + JI && null
      }
      var Ng = class {
          constructor(II, JI, iI, pI, rI, mI, EI) {
            this._instance = II, this.Y = JI, this.tt = iI, this.et = pI, this.qt = rI, this.jt = mI, this.Bt = EI, this.zt = null, this.Ht = AE
          }
          onRemoteConfig(II) {
            this.zt = Hr(II.sampleRate) ? II.sampleRate : null, "any" === II.triggerMatchType ? (this.Ut = new hE([this.tt, this.Y]), this.Ht = NE) : (this.Ut = new ZE([this.tt, this.Y]), this.Ht = AE), this._instance.register_for_session({
              [JE]: II.triggerMatchType
            }), this.Y.onConfig(II), this.tt.onConfig(II), this.et.onConfig(II, ((II, JI) => {
              this.qt("linked_flag_matched", {
                flag: II,
                variant: JI
              }), this.Bt()
            }))
          }
          getStatus(II) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: II.isSampled,
              rrwebError: II.rrwebError,
              urlTriggerMatching: II.urlTriggerMatching,
              eventTriggerMatching: II.eventTriggerMatching,
              linkedFlagMatching: II.linkedFlagMatching,
              sessionId: II.sessionId
            })
          }
          getMinimumDuration(II) {
            const JI = this._instance.get_property("$session_recording_remote_config"),
              iI = null == JI ? void 0 : JI.minimumDurationMilliseconds;
            return Hr(iI) ? iI : null
          }
          checkUrlTriggers(II, JI, iI, pI) {
            this.Y.checkUrlTriggerConditions(JI, iI, pI, II)
          }
          setupEventTriggerListeners(II, JI, iI) {
            if (0 !== this.tt.K.length && Xr(this.Wt)) return this.Wt = II((II => {
              try {
                this.tt.checkEventTriggerConditions(II.event, iI, JI)
              } catch (II) {
                ng.error("Could not activate event trigger", II)
              }
            })), this.Wt
          }
          makeSamplingDecisions(II) {
            var JI;
            const iI = this.zt;
            var pI, rI;
            if (!Hr(iI)) return null === (pI = this._instance.persistence) || void 0 === pI || pI.unregister("$session_is_sampled"), void(null === (rI = this._instance.persistence) || void 0 === rI || rI.unregister("$replay_sample_rate"));
            const mI = this._instance.get_property(am),
              EI = this._instance.get_property("$replay_sample_rate"),
              gI = Fg(mI, II),
              wI = Hr(EI) && EI !== iI,
              MI = Pr(EI) && mI === II,
              uI = wI || MI || !qr(gI),
              xI = uI ? qg(II, iI) : gI;
            uI && (xI ? this.qt("sampled") : ng.warn(`Sample rate (${iI}) has determined that this sessionId (${II}) will not be sent to the server.`)), null === (JI = this._instance.persistence) || void 0 === JI || JI.register({
              $session_is_sampled: Cg(II, xI),
              $replay_sample_rate: Lr(EI) && mI === II ? null : iI
            })
          }
          ensureSamplingDecision(II) {
            if (!Hr(this.zt)) return;
            const JI = this._instance.get_property(am);
            qr(Fg(JI, II)) || this.makeSamplingDecisions(II)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var II, JI, iI, pI, rI;
            null === (II = this._instance.persistence) || void 0 === II || II.unregister("$session_recording_event_trigger_activated_session"), null === (JI = this._instance.persistence) || void 0 === JI || JI.unregister("$session_recording_url_trigger_activated_session"), null === (iI = this._instance.persistence) || void 0 === iI || iI.unregister("$session_is_sampled"), null === (pI = this._instance.persistence) || void 0 === pI || pI.unregister("$replay_sample_rate"), null === (rI = this._instance.persistence) || void 0 === rI || rI.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(II) {}
          hasPendingTriggers(II) {
            var JI;
            return (null === (JI = this.Ut) || void 0 === JI ? void 0 : JI.triggerStatus(II)) === PE
          }
          getPendingTriggerConditions(II) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(II)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(II)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((II => {
              let {
                status: JI
              } = II;
              return JI === PE
            })).map((II => {
              let {
                label: JI
              } = II;
              return JI
            }))
          }
          stop() {
            var II;
            null === (II = this.Wt) || void 0 === II || II.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        Ag = class {
          constructor(II, JI, iI, pI, rI) {
            this._instance = II, this.Y = JI, this.qt = iI, this.Vt = pI, this.Bt = rI, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(II) {
            II.triggerGroups && 0 !== II.triggerGroups.length ? (this.Jt(II.triggerGroups), this._instance.register_for_session({
              [JE]: "v2_trigger_groups",
              [iE]: II.triggerGroups.length
            }), this.Y.onConfig(II)) : ng.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(II) {
            return function(II) {
              if (II.rrwebError) return kE;
              if (!II.receivedFlags) return uE;
              if (!II.isRecordingEnabled) return gE;
              if (II.urlTriggerMatching.urlBlocked) return xE;
              const JI = II.triggerGroupMatchers,
                iI = II.triggerGroupSamplingResults;
              if (0 === JI.length) return gE;
              let pI = !1,
                rI = !1;
              for (const mI of JI) {
                const JI = mI.triggerStatus(II.sessionId);
                if ("trigger_activated" === JI) {
                  const II = mI.group.id,
                    JI = iI.get(II);
                  Pr(JI) ? Gr.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: II
                  }) : !0 === JI && (rI = !0)
                } else "trigger_pending" === JI && (pI = !0)
              }
              return rI ? wE : pI ? uE : gE
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: II.isSampled,
              rrwebError: II.rrwebError,
              urlTriggerMatching: II.urlTriggerMatching,
              eventTriggerMatching: II.eventTriggerMatching,
              linkedFlagMatching: II.linkedFlagMatching,
              sessionId: II.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(II.sessionId)
            })
          }
          getMinimumDuration(II) {
            let JI = null;
            for (const iI of this.Gt)
              if ("trigger_activated" === iI.triggerStatus(II)) {
                const II = iI.group.minDurationMs;
                Hr(II) && (Lr(JI) || JI > II) && (JI = II)
              } return JI
          }
          checkUrlTriggers(II, JI, iI, pI) {
            this.Y.checkUrlBlocklist(JI, iI);
            for (const rI of this.Gt) rI.checkUrlTriggerConditions(JI, iI, (JI => {
              this.Kt(rI, void 0) && (rI.activateTrigger(JI, II), this.updateActiveTriggers(II), this.Bt(JI))
            }), II)
          }
          setupEventTriggerListeners(II, JI, iI) {
            return this.Wt = II((II => {
              var iI;
              if (this.Zt) return ng.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (iI = this.Wt) || void 0 === iI || iI.call(this), void(this.Wt = void 0);
              try {
                for (const iI of this.Gt) iI.checkEventTriggerConditions(II.event, (pI => {
                  if (!this.Kt(iI, II.properties)) return;
                  const rI = (iI.group.conditions.events || []).filter((JI => JI.name === II.event)),
                    mI = this._instance.get_property(Yr);
                  rI.some((JI => !JI.properties || 0 === JI.properties.length || cg(JI.properties, II.properties, mI))) && (iI.activateTrigger(pI, JI), this.updateActiveTriggers(JI), this.Bt(pI))
                }), JI)
              } catch (II) {
                ng.error("Could not activate event trigger for trigger groups", II)
              }
            })), this.Wt
          }
          makeSamplingDecisions(II) {
            for (const iI of this.Gt) {
              var JI;
              const pI = iI.group,
                rI = pI.id,
                mI = pI.sampleRate,
                EI = "$posthog_sr_group_sampling_" + rI,
                gI = this._instance.get_property(EI);
              let wI = null,
                MI = !1,
                uI = !1,
                xI = !1;
              if (er(gI)) {
                const JI = gI.sessionId,
                  iI = gI.sampleRate,
                  pI = gI.sampled;
                MI = "string" == typeof JI && JI !== II, uI = Hr(iI) && iI !== mI, wI = JI === II && Hr(iI) && iI === mI && qr(pI) ? pI : null
              } else wI = gI === II || null, MI = "string" == typeof gI && gI !== II, xI = gI === II;
              const kI = MI || uI || xI || !qr(wI),
                eI = kI ? qg(II + rI, mI) : wI;
              kI && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: rI,
                group_name: pI.name,
                sampleRate: mI,
                isSampled: eI
              }), this.Qt.set(rI, eI), null === (JI = this._instance.persistence) || void 0 === JI || JI.register({
                [EI]: {
                  sessionId: II,
                  sampleRate: mI,
                  sampled: eI
                }
              })
            }
            this.updateActiveTriggers(II)
          }
          ensureSamplingDecision(II) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var II, JI, iI;
            null === (II = this._instance.persistence) || void 0 === II || II.unregister("$session_is_sampled"), null === (JI = this._instance.persistence) || void 0 === JI || JI.unregister("$replay_sample_rate"), null === (iI = this._instance.persistence) || void 0 === iI || iI.unregister("$session_past_minimum_duration");
            for (const EI of this.Gt) {
              var pI, rI, mI;
              const II = EI.group.id;
              null === (pI = this._instance.persistence) || void 0 === pI || pI.unregister("$posthog_sr_group_event_trigger_" + II), null === (rI = this._instance.persistence) || void 0 === rI || rI.unregister("$posthog_sr_group_url_trigger_" + II), null === (mI = this._instance.persistence) || void 0 === mI || mI.unregister("$posthog_sr_group_sampling_" + II)
            }
          }
          updateActiveTriggers(II) {
            const JI = [];
            for (const iI of this.Gt) {
              const pI = iI.group,
                rI = pI.id,
                mI = "trigger_activated" === iI.triggerStatus(II),
                EI = !0 === this.Qt.get(rI);
              mI && JI.push({
                id: rI,
                name: pI.name,
                matched: !0,
                sampled: EI
              })
            }
            this._instance.register_for_session({
              [Bm]: JI
            })
          }
          hasPendingTriggers(II) {
            for (const JI of this.Gt)
              if ("trigger_pending" === JI.triggerStatus(II)) return !0;
            return !1
          }
          getPendingTriggerConditions(II) {
            return this.Gt.flatMap((JI => "trigger_pending" !== JI.triggerStatusNoSideEffects(II) ? [] : JI.getPendingTriggerConditions(II).map((II => `trigger group "${JI.group.name}": ${II}`))))
          }
          stop() {
            var II;
            null === (II = this.Wt) || void 0 === II || II.call(this), this.Wt = void 0, this.Gt.forEach((II => II.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(II, JI) {
            const iI = II.group.conditions.properties;
            return !iI || 0 === iI.length || cg(iI, JI, this._instance.get_property(Yr))
          }
          Jt(II) {
            this.Gt.forEach((II => II.stop())), this.Gt = [], this.Qt.clear();
            for (const JI of II) {
              const II = new FE(this._instance, JI, ((II, iI) => {
                this.qt("linked_flag_matched", {
                  flag: II,
                  variant: iI,
                  group_id: JI.id,
                  group_name: JI.name
                }), this.Bt()
              }));
              this.Gt.push(II)
            }
          }
        };
      const Vg = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        bg = 1e5,
        Wg = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        Gg = [],
        jg = () => !1,
        og = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        fg = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        sg = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        tg = "Accommodation AdministrativeArea Country Place State".split(" "),
        Sg = {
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
            potentialAction: fg,
            publisher: sg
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
            item: Gg
          },
          Offer: {
            seller: sg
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
            manufacturer: sg,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: sg,
            areaServed: tg,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: Gg
          }
        },
        Tg = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), Sg.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), Sg.Event],
          [sg, Sg.Organization],
          [tg, Sg.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), Sg.Product]
        ];

      function dg(II, JI) {
        return Mr.call(II, JI) ? II[JI] : void 0
      }

      function ag(II) {
        const JI = typeof II;
        return Lr(II) || "string" === JI || "number" === JI || "boolean" === JI
      }

      function Og(II, JI) {
        return JI && function(II) {
          return Dr(II) && /^(https?:\/\/|\/|\.\.?\/)/i.test(II.trim())
        }(II) ? JI(II.trim()) || void 0 : II
      }

      function Yg(II, JI) {
        return xr(II) && II.every(ag) ? II.map((II => Og(II, JI))).filter((II => !Pr(II))) : ag(II) ? Og(II, JI) : void 0
      }

      function Rg(II, JI) {
        if ("string" != typeof II) return;
        const iI = II.trim(),
          pI = iI.indexOf("#"),
          rI = 0 > pI ? iI : iI.slice(pI + 1);
        if (rI && !(0 > pI && (/^[a-z][a-z\d+.-]*:/i.test(iI) || iI.includes("/") || iI.includes("?")))) try {
          return JI(rI) ? rI : void 0
        } catch (II) {
          return
        }
      }

      function Qg(II) {
        if (Mr.call(Sg, II)) return Sg[II];
        for (const [JI, iI] of Tg)
          if (JI.includes(II)) return iI
      }

      function Ug(II, JI, iI) {
        Object.defineProperty(II, JI, {
          configurable: !0,
          enumerable: !0,
          value: iI,
          writable: !0
        })
      }

      function lg(II, JI, iI, pI) {
        if (xr(II)) {
          const rI = II.map((II => lg(II, JI, iI, pI))).filter((II => !Pr(II)));
          return rI.length ? rI : void 0
        }
        return vg(II, JI, iI, pI) || void 0
      }

      function vg(II, JI, iI, pI) {
        if (!er(II) || ! function(II) {
            return II.remainingNodes ? (II.remainingNodes--, !0) : (II.exceeded = !0, !1)
          }(iI)) return null;
        const rI = dg(II, "@type"),
          mI = function(II) {
            const JI = new Set,
              iI = "string" == typeof II ? [II] : xr(II) ? II : [],
              pI = [];
            for (const rI of iI) {
              if ("string" != typeof rI) continue;
              const II = rI.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= II.length && Wg.test(II) && !JI.has(II) && (JI.add(II), pI.push(II), 20 === pI.length)) break
            }
            return pI
          }(rI),
          EI = mI.filter((II => !!Qg(II) && (!pI || !pI.length || pI.includes(II)))),
          gI = {};
        for (const MI of og) {
          const pI = "@type" === MI ? mI.length ? "string" == typeof rI ? mI[0] : mI : void 0 : "@id" === MI ? Rg(dg(II, MI), JI) : Yg(dg(II, MI), iI.maskUrl);
          Pr(pI) || Ug(gI, MI, pI)
        }
        for (const MI of EI) {
          const pI = Qg(MI);
          for (const rI of Object.keys(pI)) {
            const mI = dg(II, rI),
              EI = pI[rI];
            if (!0 === EI) {
              const II = Yg(mI, iI.maskUrl);
              Pr(II) || Ug(gI, rI, II)
            } else {
              const II = lg(mI, JI, iI, EI);
              Pr(II) || Ug(gI, rI, II)
            }
          }
        }
        const wI = lg(dg(II, "@graph"), JI, iI);
        return Pr(wI) || Ug(gI, "@graph", wI), Object.keys(gI).length ? gI : null
      }

      function zg(II, JI, iI) {
        if (!er(II)) return null;
        const rI = dg(II, "@context");
        if ("string" != typeof rI || !/^https?:\/\/schema\.org\/?$/.test(rI)) return null;
        const mI = vg(II, JI, iI);
        return mI ? pI({
          "@context": "https://schema.org"
        }, mI) : null
      }

      function Bg(II) {
        var JI;
        return "SCRIPT" === II.nodeName && "application/ld+json" === (null === (JI = II.getAttribute("type")) || void 0 === JI ? void 0 : JI.trim().toLowerCase())
      }

      function Iw(II, JI, iI) {
        if ("string" == typeof JI ? II.classList.contains(JI) : JI && Array.from(II.classList).some((II => (JI.lastIndex = 0, JI.test(II))))) return !0;
        try {
          return !!iI && II.matches(iI)
        } catch (II) {
          return !1
        }
      }

      function Jw(II, JI, iI) {
        for (let pI = II; pI;) {
          if (Iw(pI, JI, iI)) return !0;
          const II = pI.parentNode;
          pI = pI.parentElement || (II && II.nodeType === II.DOCUMENT_FRAGMENT_NODE ? II.host : null)
        }
        return !1
      }

      function iw(II) {
        return Bg(II) ? [II] : II.nodeType !== II.ELEMENT_NODE ? [] : Array.from(II.querySelectorAll("script")).filter(Bg)
      }

      function pw(II) {
        return er(II) ? II.network_timing : II
      }
      const rw = jr("[SessionRecording]"),
        mw = [1, 2, 3, 4, 5, 6, 7, 12],
        Ew = II => ({
          rrwebMethod: II,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function gw() {
        var II;
        return null == gr || null === (II = gr.__PosthogExtensions__) || void 0 === II ? void 0 : II.rrweb
      }

      function ww() {
        var II;
        return null === (II = gw()) || void 0 === II ? void 0 : II.record
      }

      function Mw(II) {
        try {
          return JSON.stringify(II)
        } catch (JI) {
          if (JI instanceof RangeError) throw JI;
          return JSON.stringify(II, VE())
        }
      }

      function uw(II) {
        return eg(function(II, JI) {
          void 0 === JI && (JI = {});
          var iI = function() {
              var II = 4294967295;
              return {
                p(JI) {
                  for (var iI = II, pI = 0; JI.length > pI; ++pI) iI = xg[255 & iI ^ JI[pI]] ^ iI >>> 8;
                  II = iI
                },
                d: () => 4294967295 ^ II
              }
            }(),
            pI = II.length;
          iI.p(II);
          var rI, mI, EI, gI, wI = (gI = 10 + ((rI = JI).filename && rI.filename.length + 1 || 0), function(II, JI, iI, pI, rI, mI) {
              var EI = II.length,
                gI = new jE(pI + EI + 5 * (1 + Math.floor(EI / 7e3)) + 8),
                wI = gI.subarray(pI, gI.length - 8),
                MI = 0;
              if (!JI || 8 > EI)
                for (var uI = 0; EI >= uI; uI += 65535) {
                  var xI = uI + 65535;
                  EI > xI ? MI = wg(wI, MI, II.subarray(uI, xI)) : (wI[uI] = mI, MI = wg(wI, MI, II.subarray(uI, EI)))
                } else {
                  for (var kI = ug[JI - 1], eI = kI >>> 13, PI = 8191 & kI, DI = (1 << iI) - 1, LI = new oE(32768), XI = new oE(DI + 1), HI = Math.ceil(iI / 3), qI = 2 * HI, hI = function(JI) {
                      return (II[JI] ^ II[JI + 1] << HI ^ II[JI + 2] << qI) & DI
                    }, ZI = new fE(25e3), KI = new oE(288), yI = new oE(32), cI = 0, nI = 0, CI = (uI = 0, 0), FI = 0, NI = 0; EI > uI; ++uI) {
                    var AI = hI(uI),
                      VI = 32767 & uI,
                      bI = XI[AI];
                    if (LI[VI] = bI, XI[AI] = VI, uI >= FI) {
                      var WI = EI - uI;
                      if ((cI > 7e3 || CI > 24576) && WI > 423) {
                        MI = Mg(II, wI, 0, ZI, KI, yI, nI, CI, NI, uI - NI, MI), CI = cI = nI = 0, NI = uI;
                        for (var GI = 0; 286 > GI; ++GI) KI[GI] = 0;
                        for (GI = 0; 30 > GI; ++GI) yI[GI] = 0
                      }
                      var jI = 2,
                        oI = 0,
                        fI = PI,
                        sI = VI - bI & 32767;
                      if (WI > 2 && AI == hI(uI - sI))
                        for (var tI = Math.min(eI, WI) - 1, SI = Math.min(32767, uI), TI = Math.min(258, WI); SI >= sI && --fI && VI != bI;) {
                          if (II[uI + jI] == II[uI + jI - sI]) {
                            for (var dI = 0; TI > dI && II[uI + dI] == II[uI + dI - sI]; ++dI);
                            if (dI > jI) {
                              if (jI = dI, oI = sI, dI > tI) break;
                              var aI = Math.min(sI, dI - 2),
                                OI = 0;
                              for (GI = 0; aI > GI; ++GI) {
                                var YI = uI - sI + GI + 32768 & 32767,
                                  RI = YI - LI[YI] + 32768 & 32767;
                                RI > OI && (OI = RI, bI = YI)
                              }
                            }
                          }
                          sI += (VI = bI) - (bI = LI[VI]) + 32768 & 32767
                        }
                      if (oI) {
                        ZI[CI++] = 268435456 | aE[jI] << 18 | OE[oI];
                        var QI = 31 & aE[jI],
                          UI = 31 & OE[oI];
                        nI += sE[QI] + tE[UI], ++KI[257 + QI], ++yI[UI], FI = uI + jI, ++cI
                      } else ZI[CI++] = II[uI], ++KI[II[uI]]
                    }
                  }
                  MI = Mg(II, wI, mI, ZI, KI, yI, nI, CI, NI, uI - NI, MI)
                }
              return Jg(gI, 0, pI + Ig(MI) + 8)
            }(mI = II, null == (EI = JI).level ? 6 : EI.level, null == EI.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(mI.length)))) : 12 + EI.mem, gI, 0, !0)),
            MI = wI.length;
          return function(II, JI) {
            var iI = JI.filename;
            if (II[0] = 31, II[1] = 139, II[2] = 8, II[8] = 2 > JI.level ? 4 : 9 == JI.level ? 2 : 0, II[9] = 3, 0 != JI.mtime && kg(II, 4, Math.floor(new Date(JI.mtime || Date.now()) / 1e3)), iI) {
              II[3] = 8;
              for (var pI = 0; iI.length >= pI; ++pI) II[pI + 10] = iI.charCodeAt(pI)
            }
          }(wI, JI), kg(wI, MI - 8, iI.d()), kg(wI, MI - 4, pI), wI
        }(function(II) {
          var JI = II.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(II);
          for (var iI = new jE(II.length + (II.length >>> 1)), pI = 0, rI = function(II) {
              iI[pI++] = II
            }, mI = 0; JI > mI; ++mI) {
            if (pI + 5 > iI.length) {
              var EI = new jE(pI + 8 + (JI - mI << 1));
              EI.set(iI), iI = EI
            }
            var gI = II.charCodeAt(mI);
            128 > gI ? rI(gI) : 2048 > gI ? (rI(192 | gI >>> 6), rI(128 | 63 & gI)) : gI > 55295 && 57344 > gI ? (rI(240 | (gI = 65536 + (1047552 & gI) | 1023 & II.charCodeAt(++mI)) >>> 18), rI(128 | gI >>> 12 & 63), rI(128 | gI >>> 6 & 63), rI(128 | 63 & gI)) : (rI(224 | gI >>> 12), rI(128 | gI >>> 6 & 63), rI(128 | 63 & gI))
          }
          return Jg(iI, 0, pI)
        }(Mw(II))), !0)
      }

      function xw(II) {
        return kw.apply(this, arguments)
      }

      function kw() {
        return kw = mI((function*(II) {
          const JI = yield function(II) {
            return Ar.apply(this, arguments)
          }(Mw(II), Xg.DEBUG, {
            rethrow: !0
          });
          return eg(new Uint8Array(yield JI.arrayBuffer()), !0)
        })), kw.apply(this, arguments)
      }
      let ew, Pw;
      const Dw = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let Lw = !1;

      function Xw(II) {
        var JI;
        return xr(II) && 0 === II.length ? (ew = null !== (JI = ew) && void 0 !== JI ? JI : uw([]), ew) : uw(II)
      }

      function Hw(II) {
        return qw.apply(this, arguments)
      }

      function qw() {
        return (qw = mI((function*(II) {
          var JI;
          return xr(II) && 0 === II.length ? ew || (Pw = null !== (JI = Pw) && void 0 !== JI ? JI : xw([]).then((II => (ew = II, II))).catch((II => {
            throw ew = void 0, Pw = void 0, II
          })), Pw) : xw(II)
        }))).apply(this, arguments)
      }

      function hw(II) {
        return Dw && !Lw && function(II) {
          return 2 === II.type || 3 === II.type && (0 === II.data.source || 8 === II.data.source)
        }(II)
      }

      function Zw(II) {
        return {
          event: II,
          size: WE(II)
        }
      }

      function Kw(II, JI) {
        return pI(pI({}, II), {}, {
          data: JI,
          cv: "2024-10"
        })
      }

      function yw(II, JI) {
        return pI(pI({}, II), {}, {
          cv: "2024-10",
          data: pI(pI({}, II.data), JI)
        })
      }

      function nw(II) {
        try {
          if (2 === II.type) return Zw(Kw(II, uw(II.data)));
          if (3 === II.type && 0 === II.data.source) return Zw(yw(II, {
            texts: Xw(II.data.texts),
            attributes: Xw(II.data.attributes),
            removes: Xw(II.data.removes),
            adds: Xw(II.data.adds)
          }));
          if (3 === II.type && 8 === II.data.source) return Zw(yw(II, {
            adds: II.data.adds ? uw(II.data.adds) : void 0,
            removes: II.data.removes ? uw(II.data.removes) : void 0
          }))
        } catch (II) {
          rw.warn("could not compress event - will use uncompressed event", II)
        }
        return {
          event: II,
          size: bE(II)
        }
      }

      function Cw() {
        return (Cw = mI((function*(II) {
          try {
            if (2 === II.type) return Zw(Kw(II, yield xw(II.data)));
            if (3 === II.type && 0 === II.data.source) {
              const [JI, iI, pI, rI] = yield Promise.all([Hw(II.data.texts), Hw(II.data.attributes), Hw(II.data.removes), Hw(II.data.adds)]);
              return Zw(yw(II, {
                texts: JI,
                attributes: iI,
                removes: pI,
                adds: rI
              }))
            }
            if (3 === II.type && 8 === II.data.source) {
              const [JI, iI] = yield Promise.all([II.data.adds ? xw(II.data.adds) : void 0, II.data.removes ? xw(II.data.removes) : void 0]);
              return Zw(yw(II, {
                adds: JI,
                removes: iI
              }))
            }
          } catch (JI) {
            return (II => {
              if (!II || "object" != typeof II) return !1;
              const JI = "name" in II ? String(II.name) : "";
              return (II => !(!II || "object" != typeof II) && "NotReadableError" === ("name" in II ? String(II.name) : ""))(II) || JI === cr
            })(JI) && (Lw = !0), rw.warn("could not compress event asynchronously - trying synchronous compression", JI), nw(II)
          }
          return {
            event: II,
            size: bE(II)
          }
        }))).apply(this, arguments)
      }

      function Fw(II, JI) {
        return 5 === II.type && II.data.tag === JI
      }

      function Nw(II) {
        return Fw(II, "sessionIdle")
      }

      function Aw(II) {
        return Fw(II, "$session_ending")
      }

      function Vw(II) {
        return Fw(II, "$session_starting")
      }
      var bw = class {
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
          return Fg(this._instance.get_property(am), this.sessionId)
        }
        get zt() {
          var II;
          const JI = null === (II = this.ne) || void 0 === II ? void 0 : II.sampleRate;
          return Hr(JI) ? JI : null
        }
        get ie() {
          var II, JI;
          return null !== (II = null === (JI = this.re) || void 0 === JI ? void 0 : JI.getMinimumDuration(this.sessionId)) && void 0 !== II ? II : null
        }
        constructor(II, JI) {
          this._instance = II, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (II, JI, iI) => {
            var pI, rI, mI, EI;
            if (!iI) return;
            if (II === this.Xt && JI === this.je) return;
            const gI = !iI.noSessionId && (iI.activityTimeout || iI.sessionPastMaximumLength),
              wI = this.Xt,
              MI = this.je;
            var uI;
            if (gI && this.Vt("$session_ending", {
                currentSessionId: wI,
                currentWindowId: MI,
                nextSessionId: II,
                nextWindowId: JI,
                changeReason: iI,
                lastActivityTimestamp: this.le,
                flushed_size: null === (uI = this.Be) || void 0 === uI ? void 0 : uI.currentTrackedSize(wI)
              }), null === (pI = this._instance.persistence) || void 0 === pI || pI.unregister("$debug_first_full_snapshot_timestamp"), null === (rI = gw()) || void 0 === rI || null === (mI = rI.resetMaxDepthState) || void 0 === mI || mI.call(rI), this.Vt("$session_id_change", {
                sessionId: II,
                windowId: JI,
                changeReason: iI
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === II && this.je === JI)) {
              const JI = this.Xt !== II && !1 !== this.de;
              this.de = "unknown", this.He(JI)
            }
            gI && this.Vt("$session_starting", {
              previousSessionId: wI,
              previousWindowId: MI,
              nextSessionId: II,
              nextWindowId: JI,
              changeReason: iI,
              lastActivityTimestamp: this.le
            }), null === (EI = this.re) || void 0 === EI || EI.makeSamplingDecisions(II)
          }, this.Ue = !1, this.We = () => {
            var II;
            return (null === (II = this._instance.persistence) || void 0 === II ? void 0 : II.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var II, JI;
            if (0 === this.Rt.data.length) return null;
            const iI = null === (II = this.Rt.data[0]) || void 0 === II ? void 0 : II.timestamp,
              pI = null === (JI = this.Rt.data[this.Rt.data.length - 1]) || void 0 === JI ? void 0 : JI.timestamp;
            return Hr(iI) && Hr(pI) ? pI - iI : null
          }, this.Ge = () => {
            var II, JI;
            const iI = this.ie;
            if (!Hr(iI)) return !1;
            if (null === (II = null === (JI = this._instance.config.session_recording) || void 0 === JI ? void 0 : JI.strictMinimumDuration) || void 0 === II || !II) {
              const II = this.Qe;
              return Hr(II) && II >= 0 && iI > II
            }
            if (this.We()) return !1;
            const pI = this.Ve();
            return !!Lr(pI) || iI > pI || (null === (rI = this._instance.persistence) || void 0 === rI || rI.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var rI
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == rr ? void 0 : rr.visibilityState) && ("visible" === rr.visibilityState && (this.Je = !0), this.Vt("window " + rr.visibilityState, {}))
          }, this.Je = null == JI || JI;
          const {
            sessionId: iI,
            windowId: pI,
            sessionStartTimestamp: rI
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = iI, this.je = pI, this._sessionStartTimestamp = rI, this.et = new nE(this._instance), this.Y = new cE(this._instance), this.tt = new CE(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || rw.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new Hg(this._instance)
        }
        setDocumentWasEverVisible(II) {
          II && (this.Je = !0)
        }
        get ln() {
          var II, JI, iI, pI, rI, mI, EI, gI, wI;
          const MI = null === (II = this.ne) || void 0 === II ? void 0 : II.masking,
            uI = {
              maskAllInputs: null === (JI = this._instance.config.session_recording) || void 0 === JI ? void 0 : JI.maskAllInputs,
              maskTextSelector: null === (iI = this._instance.config.session_recording) || void 0 === iI ? void 0 : iI.maskTextSelector,
              blockSelector: null === (pI = this._instance.config.session_recording) || void 0 === pI ? void 0 : pI.blockSelector,
              maskAllElementAttributes: null === (rI = this._instance.config.session_recording) || void 0 === rI ? void 0 : rI.maskAllElementAttributes
            },
            xI = null !== (mI = null == uI ? void 0 : uI.maskAllInputs) && void 0 !== mI ? mI : null == MI ? void 0 : MI.maskAllInputs,
            kI = null !== (EI = null == uI ? void 0 : uI.maskTextSelector) && void 0 !== EI ? EI : null == MI ? void 0 : MI.maskTextSelector,
            eI = null !== (gI = null == uI ? void 0 : uI.blockSelector) && void 0 !== gI ? gI : null == MI ? void 0 : MI.blockSelector,
            PI = null !== (wI = null == uI ? void 0 : uI.maskAllElementAttributes) && void 0 !== wI ? wI : null == MI ? void 0 : MI.maskAllElementAttributes;
          return Pr(xI) && Pr(kI) && Pr(eI) && Pr(PI) ? void 0 : {
            maskAllInputs: null == xI || xI,
            maskTextSelector: kI,
            blockSelector: eI,
            maskAllElementAttributes: PI
          }
        }
        un() {
          var II;
          if (this.xe) return;
          const JI = null === (II = this.ne) || void 0 === II ? void 0 : II.masking;
          if (Xr(JI)) return;
          const iI = this._instance.config.session_recording,
            pI = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((II => {
              const pI = null == iI ? void 0 : iI[II],
                rI = JI[II];
              return !Pr(pI) && pI !== rI
            }));
          0 !== pI.length && (this.xe = !0, rw.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + pI.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == iI ? void 0 : iI.maskAllInputs,
              maskTextSelector: null == iI ? void 0 : iI.maskTextSelector,
              blockSelector: null == iI ? void 0 : iI.blockSelector,
              maskAllElementAttributes: null == iI ? void 0 : iI.maskAllElementAttributes
            },
            project: JI
          }))
        }
        get cn() {
          var II;
          return Zr(null === (II = this._instance.config.session_recording.canvasCapture) || void 0 === II ? void 0 : II.resolutionScale, .1, 1, jr("canvas recording resolution scale"), 1)
        }
        get dn() {
          var II, JI, iI, pI, rI, mI, EI;
          const gI = this._instance.config.session_recording.captureCanvas,
            wI = null === (II = this.ne) || void 0 === II ? void 0 : II.canvasRecording,
            MI = null !== (JI = null !== (iI = null == gI ? void 0 : gI.recordCanvas) && void 0 !== iI ? iI : null == wI ? void 0 : wI.enabled) && void 0 !== JI && JI,
            uI = null !== (pI = null !== (rI = null == gI ? void 0 : gI.canvasFps) && void 0 !== rI ? rI : null == wI ? void 0 : wI.fps) && void 0 !== pI ? pI : 4;
          let xI = null !== (mI = null !== (EI = null == gI ? void 0 : gI.canvasQuality) && void 0 !== EI ? EI : null == wI ? void 0 : wI.quality) && void 0 !== mI ? mI : .4;
          if ("string" == typeof xI) {
            const II = parseFloat(xI);
            xI = isNaN(II) ? .4 : II
          }
          return {
            enabled: MI,
            fps: Zr(uI, 0, 12, jr("canvas recording fps"), 4),
            quality: Zr(xI, 0, 1, jr("canvas recording quality"), .4)
          }
        }
        get hn() {
          var II;
          const JI = !!(null === (II = this.ne) || void 0 === II ? void 0 : II.consoleLogRecordingEnabled),
            iI = this._instance.config.enable_recording_console_log;
          return null != iI ? iI : JI
        }
        get Hx() {
          var II, JI, iI;
          const pI = null === (II = this.ne) || void 0 === II ? void 0 : II.networkPayloadCapture,
            rI = {
              recordHeaders: null === (JI = this._instance.config.session_recording) || void 0 === JI ? void 0 : JI.recordHeaders,
              recordBody: null === (iI = this._instance.config.session_recording) || void 0 === iI ? void 0 : iI.recordBody
            },
            mI = (null == rI ? void 0 : rI.recordHeaders) || (null == pI ? void 0 : pI.recordHeaders),
            EI = (null == rI ? void 0 : rI.recordBody) || (null == pI ? void 0 : pI.recordBody),
            gI = pw(this._instance.config.capture_performance),
            wI = pw(null == pI ? void 0 : pI.capturePerformance),
            MI = !!(qr(gI) ? gI : wI);
          return mI || EI || MI ? {
            recordHeaders: mI,
            recordBody: EI,
            recordPerformance: MI
          } : void 0
        }
        vn() {
          var II, JI;
          const iI = [],
            rI = null === (II = gr.__PosthogExtensions__) || void 0 === II || null === (II = II.rrwebPlugins) || void 0 === II ? void 0 : II.getRecordConsolePlugin;
          rI && this.hn && iI.push(rI());
          const mI = null === (JI = gr.__PosthogExtensions__) || void 0 === JI || null === (JI = JI.rrwebPlugins) || void 0 === JI ? void 0 : JI.getRecordNetworkPlugin;
          if (this.Hx && kr(mI))
            if (!sr.includes(mr.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const II = kr(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              iI.push(mI(pI(pI({}, ((II, JI, iI) => {
                const rI = {
                    payloadSizeLimitBytes: im.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...im.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...JI.payloadHostDenyList || [], ...im.payloadHostDenyList]
                  },
                  mI = !1 !== II.session_recording.recordHeaders && JI.recordHeaders,
                  EI = !1 !== II.session_recording.recordBody && JI.recordBody,
                  gI = !1 !== II.capture_performance && JI.recordPerformance,
                  wI = (II => {
                    const JI = Jm(II);
                    return II => ((null == II ? void 0 : II.requestBody) && (II.requestBody = wm(II.requestBody, II.requestHeaders, JI, "Request")), (null == II ? void 0 : II.responseBody) && (II.responseBody = wm(II.responseBody, II.responseHeaders, JI, "Response")), II)
                  })(rI),
                  MI = JI => {
                    return wI(((II, JI, iI) => {
                      var pI;
                      if (null == iI ? void 0 : iI(II.name)) return;
                      const rI = tr(II.name);
                      let mI = 0 === JI.indexOf("http") ? null === (pI = tr(JI)) || void 0 === pI ? void 0 : pI.pathname : JI;
                      "/" === mI && (mI = "");
                      const EI = null == rI ? void 0 : rI.pathname.replace(mI || "", "");
                      return rI && EI && gm.some((II => 0 === EI.indexOf(II))) ? void 0 : II
                    })((Em((pI = JI).requestHeaders), Em(pI.responseHeaders), pI), II.api_host, iI));
                    var pI
                  },
                  uI = kr(II.session_recording.maskNetworkRequestFn);
                return uI && kr(II.session_recording.maskCapturedNetworkRequestFn) ? Gr.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : uI && (II.session_recording.maskCapturedNetworkRequestFn = JI => {
                  const iI = II.session_recording.maskNetworkRequestFn({
                    url: JI.name
                  });
                  return !iI && JI.isInitial ? iI : pI(pI({}, JI), {}, {
                    name: null == iI ? void 0 : iI.url
                  })
                }), rI.maskRequestFn = kr(II.session_recording.maskCapturedNetworkRequestFn) ? JI => {
                  var iI, pI;
                  const rI = MI(JI);
                  if (!rI) return;
                  const mI = rI.isInitial ? {
                      name: "",
                      entryType: rI.entryType,
                      startTime: rI.startTime,
                      duration: rI.duration,
                      endTime: rI.endTime,
                      timeOrigin: rI.timeOrigin,
                      timestamp: rI.timestamp,
                      isInitial: !0
                    } : void 0,
                    EI = null === (iI = (pI = II.session_recording).maskCapturedNetworkRequestFn) || void 0 === iI ? void 0 : iI.call(pI, rI);
                  return Xr(EI) && mI ? (um.add(mI), mI) : null != EI ? EI : void 0
                } : II => function(II) {
                  if (!Pr(II)) return II.requestBody = Mm(II.requestBody, "Request"), II.responseBody = Mm(II.responseBody, "Response"), II
                }(MI(II)), pI(pI(pI({}, im), rI), {}, {
                  recordHeaders: mI,
                  recordBody: EI,
                  recordPerformance: gI,
                  recordInitialRequests: gI,
                  streamNetworkBody: !0 === II.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.Hx, II)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else rw.info("NetworkCapture not started because we are on localhost.");
          return iI
        }
        pn(II) {
          return this._instance.config.disable_capture_url_hashes ? yr(II) : II
        }
        mn(II) {
          const JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? yr(II) : this.pn(II),
            iI = this._instance.config.mask_personal_data_properties ? [...Vg, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(II, JI) {
            if (!II || !JI || !JI.length) return II;
            const iI = II.split("#"),
              pI = iI[1],
              rI = (iI[0] || "").split("?"),
              mI = rI[1],
              EI = rI[0],
              gI = (mI || "").split("&"),
              wI = [];
            for (let uI = 0; gI.length > uI; uI++) {
              const II = gI[uI].split("=");
              xr(II) && (JI.includes(II[0]) ? wI.push(II[0] + "=<masked>") : wI.push(gI[uI]))
            }
            let MI = EI;
            return null != mI && (MI += "?" + wI.join("&")), null != pI && (MI += "#" + pI), MI
          }(JI, iI))
        }
        gn(II) {
          const JI = this._instance.config.session_recording;
          if (JI.maskCapturedNetworkRequestFn) {
            var iI;
            const pI = JI.maskCapturedNetworkRequestFn({
              name: II
            });
            return null !== (iI = null == pI ? void 0 : pI.name) && void 0 !== iI ? iI : null == pI ? void 0 : pI.url
          }
          if (JI.maskNetworkRequestFn) {
            const iI = JI.maskNetworkRequestFn({
              url: II
            });
            return null == iI ? void 0 : iI.url
          }
          return II
        }
        yn(II) {
          try {
            return II.rrwebMethod(), !0
          } catch (JI) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: II.enqueuedAt || Date.now(),
              attempt: II.attempt + 1,
              rrwebMethod: II.rrwebMethod
            }) : rw.warn("could not emit queued rrweb event.", JI, II), !1
          }
        }
        Vt(II, JI) {
          return this.yn(Ew((() => ww().addCustomEvent(II, JI))))
        }
        bn() {
          var II;
          return this.ae && !0 === (null === (II = this._instance.config.session_recording) || void 0 === II ? void 0 : II.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(II) {
          if (!this.bn()) return !1;
          try {
            const JI = ww();
            return !!JI && (JI.addCustomEvent("$json_ld", II), this.bn())
          } catch (II) {
            return !1
          }
        }
        kn() {
          let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var JI;
            return null === (JI = this._n) || void 0 === JI ? void 0 : JI.scan(II)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !ir) return;
            const II = new URL(ir.location.href),
              JI = this.mn(II.origin + II.pathname + II.search);
            this.xn !== JI && (this.xn = JI, this.Vt("$url_changed", {
              href: JI
            }))
          } catch (II) {}
        }
        Cn() {
          if (this.ce.length) {
            const II = [...this.ce];
            this.ce = [], II.forEach((II => {
              Date.now() - II.enqueuedAt > 2e3 || this.yn(II)
            }))
          }
        }
        jt() {
          return this.yn(Ew((() => ww().takeFullSnapshot())))
        }
        get In() {
          var II, JI, iI;
          if ((null === (II = this.re) || void 0 === II ? void 0 : II.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var pI;
            const II = null === (pI = this._instance.config.session_recording) || void 0 === pI ? void 0 : pI.trigger_pending_buffer_interval_millis;
            return Hr(II) && Number.isFinite(II) && II >= 1e3 && 36e5 >= II ? II : 6e4
          }
          return null !== (JI = null === (iI = this._instance.config.session_recording) || void 0 === iI ? void 0 : iI.full_snapshot_interval_millis) && void 0 !== JI ? JI : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const II = this.In;
          II && (this.Tn = setInterval((() => {
            this.jt()
          }), II))
        }
        Bt(II) {
          "event" === II && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var II;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (II = this._n) || void 0 === II || II.scan(), clearInterval(this.Tn), rw.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var II;
          this.Y.urlBlocked && (null === (II = this._n) || void 0 === II || II.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), rw.info("recording resumed"))
        }
        $n(II, JI) {
          var iI;
          if ("event" === II && this.Rn(), !this.ue && (null === (iI = this.re) || void 0 === iI ? void 0 : iI.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var pI, rI;
              const iI = "url" === II ? Om : Ym;
              null === (pI = this._instance.persistence) || void 0 === pI || pI.register({
                [iI]: this.sessionId
              }), null === (rI = this.re) || void 0 === rI || rI.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(II + "_trigger_matched", {
                ["url" === II ? "matchedUrl" : "matchedEvent"]: JI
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
          const II = this._instance.get_property("$session_recording_remote_config");
          if (!II) return;
          let JI;
          try {
            JI = er(II) ? II : JSON.parse(II)
          } catch (II) {
            return void rw.warn("persisted remote config for session recording is invalid and will be ignored", II)
          }
          if (!this.isStarted && !this.Ue) {
            var iI;
            const pI = null !== (iI = JI.cache_timestamp) && void 0 !== iI ? iI : Date.now();
            if (Date.now() - pI > 36e5) return void rw.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: pI,
              persistedConfig: II
            })
          }
          return JI
        }
        On(II, JI, iI) {
          this._instance.get_property(II) && (JI(), iI())
        }
        start(II) {
          var JI, iI;
          const pI = this.ne;
          if (!pI) return void rw.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const II = !1 !== this.de && !this.we;
            this.Ke(II ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = II, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: rI,
            windowId: mI,
            sessionStartTimestamp: EI
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = rI, this.je = mI, this._sessionStartTimestamp = EI, this.Ln(), null === (JI = this._instance.persistence) || void 0 === JI || JI.unregister("$debug_first_full_snapshot_timestamp"), (null == pI ? void 0 : pI.endpoint) && (this.oe = null == pI ? void 0 : pI.endpoint), this.re = 2 === (null == pI ? void 0 : pI.version) && (null == pI ? void 0 : pI.triggerGroups) && pI.triggerGroups.length > 0 ? new Ag(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new Ng(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(pI), null === (iI = this.Wt) || void 0 === iI || iI.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((II, JI) => this.$n(II, JI))), this.On(tm, (() => {
            this.overrideSampling()
          }), (() => {
            var II;
            return null === (II = this._instance.persistence) || void 0 === II ? void 0 : II.unregister(tm)
          })), this.On(Sm, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var II;
            return null === (II = this._instance.persistence) || void 0 === II ? void 0 : II.unregister(Sm)
          })), this.On(dm, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var II;
            return null === (II = this._instance.persistence) || void 0 === II ? void 0 : II.unregister(dm)
          })), this.On(Tm, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var II;
            return null === (II = this._instance.persistence) || void 0 === II ? void 0 : II.unregister(Tm)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (fr(ir, "beforeunload", this.Ze), fr(ir, "pagehide", this.en), fr(ir, "offline", this.nn), fr(ir, "online", this.rn), fr(rr, "visibilitychange", this.sn), !this.De && kr(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && kr(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((II, JI, iI) => {
              var pI;
              null === (pI = this.Ne) || void 0 === pI || pI.call(this), this.Ne = void 0, this.qe(II, JI, iI)
            }))
          })) : kr(this.Yt.on) || rw.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), Xr(this.Le) && (this.Le = this._instance.on("eventCaptured", (II => {
            try {
              if ("$pageview" === II.event) {
                const JI = (null == II ? void 0 : II.properties.$current_url) ? this.mn(II.properties.$current_url) : "";
                if (!JI) return;
                this.Vt("$pageview", {
                  href: JI
                })
              }
            } catch (II) {
              rw.error("Could not add $pageview to rrweb session", II)
            }
          }))), "active" === this.status && this.qt(II || "recording_initialized"))
        }
        Fn() {
          var II, JI, iI, pI, rI, mI;
          null == ir || ir.removeEventListener("beforeunload", this.Ze), null == ir || ir.removeEventListener("pagehide", this.en), null == ir || ir.removeEventListener("offline", this.nn), null == ir || ir.removeEventListener("online", this.rn), null == rr || rr.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (II = this.Le) || void 0 === II || II.call(this), this.Le = void 0, null === (JI = this.Wt) || void 0 === JI || JI.call(this), this.Wt = void 0, null === (iI = this.De) || void 0 === iI || iI.call(this), this.De = void 0, null === (pI = this.Fe) || void 0 === pI || pI.call(this), this.Fe = void 0, null === (rI = this.Ne) || void 0 === rI || rI.call(this), this.Ne = void 0, null === (mI = this.re) || void 0 === mI || mI.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var II, JI;
          null === (II = this.Bn) || void 0 === II || II.stop(), this.ce = [], null === (JI = this._n) || void 0 === JI || JI.stop(), this._n = void 0, this.ae = !1;
          try {
            var iI;
            null === (iI = this.se) || void 0 === iI || iI.call(this)
          } catch (II) {
            rw.warn("could not stop rrweb", II)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const II = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            II === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), rw.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), rw.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), rw.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(II) {
          this.Ue = !0, this.le = Date.now();
          try {
            var JI, iI;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (JI = gw()) || void 0 === JI || null === (iI = JI.resetSnapshotCostState) || void 0 === iI || iI.call(JI), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(II ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(II) {
          let {
            preserveLogDedup: JI = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !Pr(II), this.Hn = II, Pr(II)) return void(JI || (this.Vn = void 0));
          if (this.Ue) return;
          const iI = `${this.sessionId}:${II}`;
          iI !== this.Vn && (this.Vn = iI, rw.info(`holding buffer: ${II}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: II = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, II && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), rw.info("discarded")
        }
        Qn(II, JI, iI, pI, rI) {
          if (-1 === iI) return this.me += 1, void rw.warn("could not stringify event - dropping it to keep the rest of the recording");
          const mI = {
            $snapshot_bytes: iI,
            $snapshot_data: JI,
            $session_id: pI,
            $window_id: rI
          };
          "disabled" !== this.status ? (this.Zn(II, pI), this.Jn(mI)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (II) {
            this.Se || (this.Se = !0, rw.error("could not track full snapshot cost", II))
          }
        }
        Xn() {
          var II, JI;
          const iI = null === (II = gw()) || void 0 === II || null === (JI = II.getLastSnapshotCost) || void 0 === JI ? void 0 : JI.call(II);
          iI && iI !== this.Wn && (this.Wn = iI, 500 > iI.durationMs || rw.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(iI.durationMs),
            stylesheetMs: Math.round(iI.stylesheetMs),
            nodeCount: iI.nodeCount,
            cssRuleCount: iI.cssRuleCount,
            nonDeferrableCssRuleCount: iI.nonDeferrableCssRuleCount,
            deferredStylesheetCount: iI.deferredStylesheetCount
          }))
        }
        Zn(II, JI) {
          2 !== II.type ? 3 === II.type && (Pr(this.Te) || this.Te === JI || this.Re === JI || (this.Re = JI, rw.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: JI
          }), this.jt())) : this.Te = JI
        }
        Yn(II) {
          II.counted && II.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), II.counted = !1, this.Ae = this.Ae.filter((JI => JI !== II))
        }
        ti(II, JI, iI) {
          II.processed || II.generation !== this.Oe || (II.processed = !0, this.Qn(II.event, JI, iI, II.targetSessionId, II.targetWindowId))
        }
        ei(II) {
          try {
            let JI, iI = II.event;
            if (II.compressionEnabled) try {
              ({
                event: iI,
                size: JI
              } = nw(II.event))
            } catch (II) {
              rw.warn("could not process queued compression event - will use uncompressed event", II)
            }
            Pr(JI) && (JI = bE(II.event));
            try {
              this.ti(II, iI, JI)
            } catch (II) {
              rw.warn("could not capture queued compression event", II)
            }
          } finally {
            this.Yn(II)
          }
        }
        Xe() {
          [...this.Ae].forEach((II => {
            try {
              this.ei(II)
            } catch (II) {
              rw.warn("could not drain queued compression event", II)
            }
          }))
        }
        ni(II, JI, iI, pI) {
          var rI = this;
          const EI = {
            event: II,
            compressionEnabled: JI,
            targetSessionId: iI,
            targetWindowId: pI,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(EI), this.$e += 1;
          const gI = (wI = mI((function*() {
            try {
              if (EI.processed) return;
              let iI, pI;
              try {
                const rI = JI ? hw(II) ? yield function(II) {
                  return Cw.apply(this, arguments)
                }(II): nw(II): {
                  event: II,
                  size: bE(II)
                };
                iI = rI.event, pI = rI.size
              } catch (JI) {
                rw.warn("could not process queued compression event - will use uncompressed event", JI), iI = II, pI = bE(II)
              }
              rI.ti(EI, iI, pI)
            } finally {
              rI.Yn(EI)
            }
          })), function() {
            return wI.apply(this, arguments)
          });
          var wI;
          this.jn = this.jn ? this.jn.catch((() => {})).then(gI) : gI()
        }
        onRRwebEmit(II) {
          var JI, iI, pI, rI, mI, EI, gI, wI, MI, uI, xI, kI;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !II || !er(II)) return;
          if (4 === II.type) {
            const JI = this.mn(II.data.href);
            if (this.xn = JI, !JI) return;
            II.data.href = JI
          } else this.Sn();
          if (null === (JI = this.re) || void 0 === JI || JI.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((II, JI) => this.$n(II, JI))), this.Y.urlBlocked && (5 !== (uI = II).type || "recording paused" !== uI.data.tag)) return;
          2 === II.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (xI = this.Bn) || void 0 === xI || xI.reset(), null === (kI = this._instance.persistence) || void 0 === kI || kI.register_once({
            $debug_first_full_snapshot_timestamp: II.timestamp
          }, void 0));
          const eI = 2 === II.type && (null === (iI = this.re) || void 0 === iI ? void 0 : iI.hasPendingTriggers(this.sessionId));
          eI && this.ii();
          const PI = this.Bn ? this.Bn.throttleMutations(II) : II;
          if (!PI) return void(!0 === this.de && this.he++);
          const DI = function(II) {
              const JI = II;
              if (JI && er(JI) && 6 === JI.type && er(JI.data) && "rrweb/console@1" === JI.data.plugin) {
                JI.data.payload.payload.length > 10 && (JI.data.payload.payload = JI.data.payload.payload.slice(0, 10), JI.data.payload.payload.push("...[truncated]"));
                const iI = [];
                for (let II = 0; JI.data.payload.payload.length > II; II++) iI.push(JI.data.payload.payload[II] && JI.data.payload.payload[II].length > 2e3 ? JI.data.payload.payload[II].slice(0, 2e3) + "...[truncated]" : JI.data.payload.payload[II]);
                return JI.data.payload.payload = iI, II
              }
              return II
            }(PI),
            LI = function(II) {
              return Aw(II) ? II.data.payload : null
            }(DI),
            XI = function(II) {
              return Vw(II) ? II.data.payload : null
            }(DI),
            HI = function(II) {
              return Nw(II) ? II.data.payload : null
            }(DI);
          LI || XI ? (null == LI ? void 0 : LI.lastActivityTimestamp) && (DI.timestamp = LI.lastActivityTimestamp) : (null == HI ? void 0 : HI.sessionId) || this.ri(DI);
          const qI = null !== (pI = null !== (rI = null !== (mI = null == LI ? void 0 : LI.currentSessionId) && void 0 !== mI ? mI : null == XI ? void 0 : XI.nextSessionId) && void 0 !== rI ? rI : null == HI ? void 0 : HI.sessionId) && void 0 !== pI ? pI : this.Xt,
            hI = null !== (EI = null !== (gI = null !== (wI = null == LI ? void 0 : LI.currentWindowId) && void 0 !== wI ? wI : null == XI ? void 0 : XI.nextWindowId) && void 0 !== gI ? gI : null == HI ? void 0 : HI.windowId) && void 0 !== EI ? EI : this.je;
          if (!0 === this.de && ! function(II) {
              return Nw(II) || Aw(II) || Vw(II)
            }(DI)) return void(function(II) {
            return 2 === II.type || 4 === II.type || 3 === II.type && 9 !== II.data.source
          }(DI) && this.he++);
          2 === DI.type && (this.he = 0), HI && (DI.timestamp = HI.lastActivityTimestamp + HI.threshold);
          const ZI = this.ae;
          this.ae = !0, eI ? this.kn(!0) : ZI || this.kn();
          const KI = null === (MI = this._instance.config.session_recording.compress_events) || void 0 === MI || MI;
          if (5 === DI.type && "$json_ld" === DI.data.tag) {
            let JI;
            try {
              JI = ir ? this.mn(ir.location.href) : void 0
            } catch (II) {}
            DI.data.href = JI
          }
          if (this.$e > 0 || KI && hw(DI)) return void this.ni(DI, KI, qI, hI);
          const {
            event: yI,
            size: cI
          } = KI ? nw(DI) : {
            event: DI,
            size: bE(DI)
          };
          this.Qn(DI, yI, cI, qI, hI)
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
          }) : gE
        }
        log(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var iI;
          null === (iI = this._instance.sessionRecording) || void 0 === iI || iI.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: JI,
                trace: [],
                payload: [JSON.stringify(II)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var II;
          null === (II = this._instance.persistence) || void 0 === II || II.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(II) {
          this.$n(II), this.Rn()
        }
        oi() {
          try {
            var II;
            const JI = null == ir || null === (II = ir.location) || void 0 === II ? void 0 : II.href;
            if (!JI) return;
            const iI = this.mn(JI);
            if (!iI) return;
            return new URL(iI).hostname || void 0
          } catch (II) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((II => 5 === (null == II ? void 0 : II.type) && !Aw(II) && !Vw(II)))
        }
        li() {
          var II, JI;
          return null !== (II = null === (JI = this.re) || void 0 === JI ? void 0 : JI.getPendingTriggerConditions(this.sessionId)) && void 0 !== II ? II : []
        }
        ui(II) {
          if ("buffering" !== II) return Pr(this.ci) || this._instance.register_for_session({
            [IE]: []
          }), void(this.ci = void 0);
          const JI = this.li();
          if (0 === JI.length) return Pr(this.ci) || this._instance.register_for_session({
            [IE]: []
          }), void(this.ci = void 0);
          const iI = JI.join(", "),
            pI = `${this.sessionId}:${iI}`;
          pI !== this.ci && (this.ci = pI, this._instance.register_for_session({
            [IE]: JI
          }), rw.info(`buffering: ${iI}`))
        }
        di() {
          var II;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (II = this._instance.persistence) || void 0 === II ? void 0 : II.hi) && Lg.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, Lg.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const II = Lg.Dt(this.an);
          Lg.Pt(this.an), er(II) && xr(II.data) && 0 !== II.data.length && xr(II.sizes) && II.sizes.length === II.data.length && Hr(II.size) && II.sessionId === this.Xt && II.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = II))
        }
        Ye() {
          let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var JI;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (II && this.fi(), this.Rt);
          const iI = this.Rt;
          null === (JI = this.re) || void 0 === JI || JI.ensureSamplingDecision(this.sessionId);
          const rI = this.Ge(),
            mI = this.status;
          if (this.ui(mI), "buffering" === mI || "paused" === mI || "disabled" === mI || rI) return !II || "active" !== mI && "sampled" !== mI || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== iI) return this.Rt;
          if (iI.data.length > 0) {
            var EI;
            const II = this.oi();
            GE(iI).forEach((JI => {
              try {
                var iI;
                null === (iI = this.Be) || void 0 === iI || iI.trackSize(JI.sessionId, JI.size), this.mi(pI(pI(pI(pI({
                  $snapshot_bytes: JI.size,
                  $snapshot_data: JI.data,
                  $session_id: JI.sessionId,
                  $window_id: JI.windowId,
                  $lib: Xg.LIB_NAME,
                  $lib_version: Xg.LIB_VERSION,
                  $snapshot_host: II
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (II) {
                rw.warn("could not capture snapshot chunk - skipping it", II)
              }
            })), Pr(this.pi) || (Lg.Pt(this.an), this.pi = void 0), null === (EI = this.re) || void 0 === EI || EI.onFlushComplete()
          }
          return this.tn()
        }
        Jn(II) {
          var JI;
          const iI = 2 + ((null === (JI = this.Rt) || void 0 === JI ? void 0 : JI.data.length) || 0),
            pI = II.$session_id,
            rI = this.Rt.sessionId !== pI;
          if (rI || !0 !== this.de && !this.ge && this.Rt.size + II.$snapshot_bytes + iI > 943718.4) {
            const JI = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== JI) return;
            rI && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = pI, this.Rt.windowId = II.$window_id
          }
          this.ge && (this.be || this.Rt.size + II.$snapshot_bytes + iI > 943718.4) ? this.be = !0 : (this.Rt.size += II.$snapshot_bytes, this.Rt.data.push(II.$snapshot_data), this.Rt.sizes.push(II.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(II) {
          this._instance.capture("$snapshot", II, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var II, JI;
          const iI = null === (II = this.Rt) || void 0 === II ? void 0 : II.data[(null === (JI = this.Rt) || void 0 === JI ? void 0 : JI.data.length) - 1];
          return iI ? iI.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let II = -1;
          for (let JI = this.Rt.data.length - 1; JI >= 0; JI--)
            if (4 === this.Rt.data[JI].type) {
              II = JI;
              break
            } return 0 > II ? this.tn() : (this.Rt.data = this.Rt.data.slice(II), this.Rt.sizes = this.Rt.sizes.slice(II), this.Rt.size = this.Rt.sizes.reduce(((II, JI) => II + JI), 0), this.Rt)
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
        qt(II, JI) {
          this._instance.register_for_session({
            [EE]: II
          }), rw.info(II.replace("_", " "), JI), "session_id_changed" !== II && this.Vt("$recording_started", pI({
            reason: II
          }, JI))
        }
        gi(II) {
          var JI;
          return 3 === II.type && -1 !== mw.indexOf(null === (JI = II.data) || void 0 === JI ? void 0 : JI.source)
        }
        ri(II) {
          const JI = this.gi(II);
          JI || !0 === this.de || II.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: II.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: iI,
            sessionId: pI
          } = this.Yt.checkAndGetSessionAndWindowId(!JI, II.timestamp);
          let rI = !1;
          if (JI && (this.le = II.timestamp, this.de)) {
            const JI = "unknown" === this.de;
            this.de = !1, JI || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: II.type
            }), rI = !0)
          }
          const mI = this.Xt !== pI,
            EI = this.je !== iI;
          if (this.je = iI, this.Xt = pI, mI || EI) {
            const II = mI && !1 !== this.de;
            II && (this.de = "unknown"), this.He(II)
          } else if (JI && this.Rn(), rI) {
            var gI;
            const II = ["sampled", "active"].includes(this.status) || (null === (gI = this.re) || void 0 === gI ? void 0 : gI.hasPendingTriggers(this.sessionId));
            this.he > 0 && II && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var II;
          null === (II = this.re) || void 0 === II || II.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var II;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (II = this.Be) || void 0 === II ? void 0 : II.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [rE]: this.yi,
            [mE]: this._e
          }
        }
        get yi() {
          var II, JI, iI;
          return !!this.se && (null === (II = null === (JI = ww()) || void 0 === JI || null === (iI = JI.isRecording) || void 0 === iI ? void 0 : iI.call(JI)) || void 0 === II || II)
        }
        Dn() {
          var II;
          if (this.se) return;
          this._e = !0;
          const JI = {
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
            iI = this._instance.config.session_recording;
          for (const [uI, xI] of Object.entries(iI || {}))
            if (uI in JI)
              if ("maskInputOptions" === uI) JI.maskInputOptions = pI({
                password: !0
              }, xI);
              else if ("sampling" === uI) {
            const II = null != xI ? xI : {},
              iI = {};
            Pr(II.mousemove) || (iI.mousemove = II.mousemove), Pr(II.mouseInteraction) || (iI.mouseInteraction = II.mouseInteraction), JI.sampling = iI
          } else JI[uI] = xI;
          var rI, mI, EI, gI;
          !0 === (null == iI ? void 0 : iI.captureJsonLd) && !0 !== JI.slimDOMOptions && "all" !== JI.slimDOMOptions && (JI.slimDOMOptions = pI(pI({}, JI.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (JI.recordCanvas = !0, JI.sampling = pI(pI({}, JI.sampling), {}, {
            canvas: this.dn.fps
          }), JI.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, JI.canvasResolutionScale = this.cn, JI.canvasMasking = {
            configured: () => {
              var II;
              return kr(null === (II = this._instance.config.session_recording) || void 0 === II || null === (II = II.canvasCapture) || void 0 === II ? void 0 : II.maskRegionsFn)
            },
            regionsFn: II => {
              var JI;
              const iI = null === (JI = this._instance.config.session_recording) || void 0 === JI || null === (JI = JI.canvasCapture) || void 0 === JI ? void 0 : JI.maskRegionsFn;
              if (kr(iI)) try {
                var pI;
                return null !== (pI = iI(II)) && void 0 !== pI ? pI : null
              } catch (II) {
                return this.Ie || (this.Ie = !0, rw.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", II)), null
              }
            }
          }), this.ln && (JI.maskAllInputs = null === (rI = this.ln.maskAllInputs) || void 0 === rI || rI, JI.maskTextSelector = null !== (mI = this.ln.maskTextSelector) && void 0 !== mI ? mI : void 0, JI.blockSelector = null !== (EI = this.ln.blockSelector) && void 0 !== EI ? EI : void 0, JI.maskAllElementAttributes = null !== (gI = this.ln.maskAllElementAttributes) && void 0 !== gI && gI), JI.maskAllElementAttributes && JI.maskAttributeFn && (JI.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, rw.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const wI = ww();
          if (!wI) return void rw.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (II = this.Bn) && void 0 !== II ? II : new Pg(wI, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (II, JI) => {
              const iI = `Too many mutations on node '${II}'. Rate limiting. This could be due to SVG animations or something similar`;
              rw.info(iI, {
                node: JI
              }), this.log("[SessionRecording] " + iI, "warn")
            },
            onDroppedAttributeMutations: II => this.fe += II,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: II => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += II
            },
            requestFullSnapshot: () => this.jt()
          });
          const MI = this.vn();
          if (this.se = wI(pI(pI({
              emit: II => {
                this.onRRwebEmit(II)
              },
              plugins: MI,
              errorHandler: (II, JI) => "rrweb" === JI && (this.Me || (this.Me = !0, rw.error("rrweb internal error - recording will continue but may be incomplete", II)), !0)
            }, JI), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void rw.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == iI ? void 0 : iI.captureJsonLd) && rr && (null == ir ? void 0 : ir.MutationObserver) && !this._n && (this._n = function(II, JI, iI) {
            const pI = new WeakMap,
              rI = iI.getCaptureState || (() => !0);
            let mI = bg;
            const EI = function(II, JI) {
                const iI = JI.attributeFilter;
                return JI.maskAllElementAttributes || JI.maskAttributeFn || (null == iI ? void 0 : iI.length) && !iI.includes("id") ? jg : iI => {
                  const pI = II.getElementById(iI);
                  return !!pI && "SCRIPT" !== pI.nodeName && (!JI.isRecordedElement || JI.isRecordedElement(pI)) && !Jw(pI, JI.blockClass, JI.blockSelector)
                }
              }(II, iI),
              gI = JI => {
                try {
                  const gI = rI();
                  if (!mI || !1 === gI || !JI.isConnected || JI.ownerDocument !== II || function(II, JI) {
                      return Jw(II, JI.blockClass, JI.blockSelector) || Jw(II, JI.maskTextClass, JI.maskTextSelector)
                    }(JI, iI)) return;
                  const wI = function(II) {
                    let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jg,
                      iI = arguments.length > 2 ? arguments[2] : void 0;
                    if (!II || II.length > bg) return null;
                    try {
                      const pI = JSON.parse(II),
                        rI = {
                          maskUrl: iI,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        mI = xr(pI) ? pI.map((II => zg(II, JI, rI))) : zg(pI, JI, rI);
                      if (rI.exceeded || Lr(mI) || xr(mI) && (!mI.length || mI.some(Lr))) return null;
                      const EI = JSON.stringify(mI);
                      return EI.length > 2e4 ? null : [mI, EI]
                    } catch (II) {
                      return null
                    }
                  }(JI.text, EI, iI.maskUrl);
                  if (!wI) return void pI.delete(JI);
                  const [MI, uI] = wI;
                  if (Lr(gI)) return void pI.set(JI, uI);
                  if (pI.get(JI) !== uI) {
                    if (uI.length > mI) return void(mI = 0);
                    iI.emit(MI) && (pI.set(JI, uI), mI -= uI.length)
                  }
                } catch (II) {
                  return
                }
              };
            try {
              const iI = new JI((II => {
                try {
                  if (!mI || !1 === rI()) return;
                  const JI = II => {
                    for (const JI of iw(II)) gI(JI)
                  };
                  for (const iI of II)
                    if ("childList" === iI.type) Bg(iI.target) && gI(iI.target), iI.addedNodes.forEach(JI);
                    else if ("characterData" === iI.type) {
                    const II = iI.target.parentNode;
                    II && Bg(II) && gI(II)
                  } else "attributes" === iI.type && Bg(iI.target) && gI(iI.target)
                } catch (II) {
                  return
                }
              }));
              return iI.observe(II, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let JI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  mI && !1 !== rI() && iw(II.documentElement).forEach((II => {
                    JI && pI.delete(II), gI(II)
                  }))
                },
                stop: () => iI.disconnect()
              }
            } catch (II) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(rr, ir.MutationObserver, {
            maskUrl: II => this.mn(II),
            attributeFilter: JI.attributeFilter,
            blockClass: JI.blockClass,
            blockSelector: JI.blockSelector,
            isRecordedElement: II => wI.mirror.getId(II) > 0,
            maskAllElementAttributes: JI.maskAllElementAttributes,
            maskAttributeFn: JI.maskAttributeFn,
            maskTextClass: JI.maskTextClass,
            maskTextSelector: JI.maskTextSelector,
            getCaptureState: () => {
              var II;
              return !0 !== (null === (II = this._instance.config.session_recording) || void 0 === II ? void 0 : II.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: II => this.wn(II)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = qr(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: JI,
            activePlugins: MI.map((II => null == II ? void 0 : II.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(II, JI) {
          return this.Vt(II, JI)
        }
      };
      gr.__PosthogExtensions__ = gr.__PosthogExtensions__ || {}, gr.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: II => ({
          name: "rrweb/console@1",
          observer: Jr,
          options: II
        }),
        getRecordNetworkPlugin: II => ({
          name: "rrweb/network@1",
          observer: sm,
          options: II
        })
      }, gr.__PosthogExtensions__.rrweb = {
        record: sp,
        version: "v2",
        wasMaxDepthReached: () => Ji,
        resetMaxDepthState() {
          Ji = !1, Ii = !1
        },
        getLastSnapshotCost: () => tI,
        getMutationCost: () => pI({}, OI),
        getDeferredStylesheetStats: () => pI({}, YI),
        getDiscardedDurationSamples: () => VI,
        getObserverInitFailures: () => vi.size ? Array.from(vi) : void 0,
        resetSnapshotCostState() {
          jI = 0, oI = 0, fI = 0, AI = 0, VI = 0, sI = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, tI = null, SI = null, TI = [], dI = 0, aI = 0, OI = {
            slowestBatchMs: 0
          }, YI = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, gr.__PosthogExtensions__.initSessionRecording = (II, JI) => new bw(II, JI)
    }()
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);