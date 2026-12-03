export const id = 69;
export const ids = [69];
export const modules = {
  43165: () => {
    ! function() {
      function II(RI) {
        return (II = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
          return typeof II
        } : function(II) {
          return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
        })(RI)
      }

      function RI(RI, sI, WI) {
        return (sI = function(RI) {
          var sI = function(RI) {
            if ("object" != II(RI) || !RI) return RI;
            var sI = RI[Symbol.toPrimitive];
            if (void 0 !== sI) {
              var WI = sI.call(RI, "string");
              if ("object" != II(WI)) return WI;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(RI)
          }(RI);
          return "symbol" == II(sI) ? sI : sI + ""
        }(sI)) in RI ? Object.defineProperty(RI, sI, {
          value: WI,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : RI[sI] = WI, RI
      }

      function sI(II, RI) {
        var sI = Object.keys(II);
        if (Object.getOwnPropertySymbols) {
          var WI = Object.getOwnPropertySymbols(II);
          RI && (WI = WI.filter((function(RI) {
            return Object.getOwnPropertyDescriptor(II, RI).enumerable
          }))), sI.push.apply(sI, WI)
        }
        return sI
      }

      function WI(II) {
        for (var WI = 1; arguments.length > WI; WI++) {
          var QI = null != arguments[WI] ? arguments[WI] : {};
          WI % 2 ? sI(Object(QI), !0).forEach((function(sI) {
            RI(II, sI, QI[sI])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(QI)) : sI(Object(QI)).forEach((function(RI) {
            Object.defineProperty(II, RI, Object.getOwnPropertyDescriptor(QI, RI))
          }))
        }
        return II
      }

      function QI(II, RI, sI, WI, QI, TI, eI) {
        try {
          var gI = II[TI](eI),
            MI = gI.value
        } catch (II) {
          return void sI(II)
        }
        gI.done ? RI(MI) : Promise.resolve(MI).then(WI, QI)
      }

      function TI(II) {
        return function() {
          var RI = this,
            sI = arguments;
          return new Promise((function(WI, TI) {
            var eI = II.apply(RI, sI);

            function gI(II) {
              QI(eI, WI, TI, gI, MI, "next", II)
            }

            function MI(II) {
              QI(eI, WI, TI, gI, MI, "throw", II)
            }
            gI(void 0)
          }))
        }
      }
      const eI = ["type"];
      var gI = function(II) {
          return II[II.DomContentLoaded = 0] = "DomContentLoaded", II[II.Load = 1] = "Load", II[II.FullSnapshot = 2] = "FullSnapshot", II[II.IncrementalSnapshot = 3] = "IncrementalSnapshot", II[II.Meta = 4] = "Meta", II[II.Custom = 5] = "Custom", II[II.Plugin = 6] = "Plugin", II
        }({}),
        MI = function(II) {
          return II[II.Mutation = 0] = "Mutation", II[II.MouseMove = 1] = "MouseMove", II[II.MouseInteraction = 2] = "MouseInteraction", II[II.Scroll = 3] = "Scroll", II[II.ViewportResize = 4] = "ViewportResize", II[II.Input = 5] = "Input", II[II.TouchMove = 6] = "TouchMove", II[II.MediaInteraction = 7] = "MediaInteraction", II[II.StyleSheetRule = 8] = "StyleSheetRule", II[II.CanvasMutation = 9] = "CanvasMutation", II[II.Font = 10] = "Font", II[II.Log = 11] = "Log", II[II.Drag = 12] = "Drag", II[II.StyleDeclaration = 13] = "StyleDeclaration", II[II.Selection = 14] = "Selection", II[II.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", II[II.CustomElement = 16] = "CustomElement", II
        }({}),
        OI = function(II) {
          return II[II.MouseUp = 0] = "MouseUp", II[II.MouseDown = 1] = "MouseDown", II[II.Click = 2] = "Click", II[II.ContextMenu = 3] = "ContextMenu", II[II.DblClick = 4] = "DblClick", II[II.Focus = 5] = "Focus", II[II.Blur = 6] = "Blur", II[II.TouchStart = 7] = "TouchStart", II[II.TouchMove_Departed = 8] = "TouchMove_Departed", II[II.TouchEnd = 9] = "TouchEnd", II[II.TouchCancel = 10] = "TouchCancel", II
        }({}),
        lI = function(II) {
          return II[II.Mouse = 0] = "Mouse", II[II.Pen = 1] = "Pen", II[II.Touch = 2] = "Touch", II
        }({}),
        AI = function(II) {
          return II[II["2D"] = 0] = "2D", II[II.WebGL = 1] = "WebGL", II[II.WebGL2 = 2] = "WebGL2", II
        }({}),
        cI = function(II) {
          return II[II.Play = 0] = "Play", II[II.Pause = 1] = "Pause", II[II.Seeked = 2] = "Seeked", II[II.VolumeChange = 3] = "VolumeChange", II[II.RateChange = 4] = "RateChange", II
        }({}),
        zI = function(II) {
          return II[II.Document = 0] = "Document", II[II.DocumentType = 1] = "DocumentType", II[II.Element = 2] = "Element", II[II.Text = 3] = "Text", II[II.CDATA = 4] = "CDATA", II[II.Comment = 5] = "Comment", II
        }({});

      function JI(II, RI) {
        return -1 !== II.indexOf(RI)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var qI = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${qI.source}`, "i"), new RegExp(qI.source, "gi"), "0".repeat(32), "0".repeat(16);
      var XI = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        wI = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        EI = {};

      function kI(II) {
        if (EI[II]) return EI[II];
        const RI = function(II) {
            var RI, sI;
            const WI = null === (RI = globalThis) || void 0 === RI || null === (RI = RI.Zone) || void 0 === RI || null === (sI = RI.__symbol__) || void 0 === sI ? void 0 : sI.call(RI, II);
            return WI && globalThis[WI] ? globalThis[WI] : void 0
          }(II) || globalThis[II],
          sI = RI.prototype,
          WI = II in XI ? XI[II] : void 0,
          QI = Boolean(WI && WI.every((II => {
            var RI;
            return Boolean(null === (RI = Object.getOwnPropertyDescriptor(sI, II)) || void 0 === RI || null === (RI = RI.get) || void 0 === RI ? void 0 : RI.toString().includes("[native code]"))
          }))),
          TI = II in wI ? wI[II] : void 0,
          eI = Boolean(TI && TI.every((II => {
            var RI;
            return "function" == typeof sI[II] && (null === (RI = sI[II]) || void 0 === RI ? void 0 : RI.toString().includes("[native code]"))
          })));
        if (QI && eI) return EI[II] = RI.prototype, RI.prototype;
        const gI = document.createElement("iframe");
        gI.style.display = "none";
        let MI = !1;
        try {
          document.body.appendChild(gI);
          const WI = gI.contentWindow;
          if (!WI) return RI.prototype;
          const QI = WI[II].prototype;
          return QI ? (JI(OI = navigator.userAgent, "AppleWebKit") && !JI(OI, "Chrome") && (gI.classList.add("rr-block", "ph-no-capture"), gI.setAttribute("__rrwebUntaintedPrototype", II), MI = !0), EI[II] = QI) : sI
        } catch (II) {
          return sI
        } finally {
          !MI && gI.parentNode && document.body.removeChild(gI)
        }
        var OI
      }
      var bI = Object.create(null);

      function xI(II, RI, sI) {
        var WI;
        const QI = bI[II],
          TI = QI[sI];
        if (TI) return TI.call(RI);
        const eI = kI(II),
          gI = null === (WI = Object.getOwnPropertyDescriptor(eI, sI)) || void 0 === WI ? void 0 : WI.get;
        return gI ? (QI[sI] = gI, gI.call(RI)) : RI[sI]
      }
      bI.Node = Object.create(null), bI.ShadowRoot = Object.create(null), bI.MutationObserver = Object.create(null), bI.Element = Object.create(null);
      var SI, HI = {};

      function pI(II, RI, sI) {
        const WI = `${II}.${String(sI)}`;
        if (HI[WI]) return HI[WI].bind(RI);
        const QI = kI(II)[sI];
        return "function" != typeof QI ? RI[sI] : (HI[WI] = QI, QI.bind(RI))
      }

      function vI() {
        return kI("MutationObserver").constructor
      }

      function KI(II, RI, sI) {
        try {
          if (!(RI in II)) return () => {};
          const WI = II[RI],
            QI = {
              next: WI
            },
            TI = sI((function() {
              for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
              return QI.next.apply(this, RI)
            }));
          return "function" == typeof TI && (TI.prototype = TI.prototype || {}, Object.defineProperties(TI, {
            __rrweb_original__: {
              enumerable: !1,
              value: WI
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: QI
            }
          })), II[RI] = TI, () => {
            if (II[RI] === TI) return void(II[RI] = QI.next);
            const sI = II => {
              var RI;
              return "function" == typeof II ? null !== (RI = II.__rrweb_layer__) && void 0 !== RI ? RI : II.__posthog_layer__ : void 0
            };
            let WI = II[RI],
              eI = sI(WI);
            for (; eI;) {
              if (eI.next === TI) return void(eI.next = QI.next);
              WI = eI.next, eI = sI(WI)
            }
          }
        } catch (II) {
          return () => {}
        }
      }
      var rI = {
        childNodes: II => xI("Node", II, "childNodes"),
        parentNode: II => xI("Node", II, "parentNode"),
        parentElement: II => xI("Node", II, "parentElement"),
        textContent: II => xI("Node", II, "textContent"),
        isConnected(II) {
          if (void 0 === SI) {
            var RI;
            const II = null === (RI = Object.getOwnPropertyDescriptor(kI("Node"), "isConnected")) || void 0 === RI ? void 0 : RI.get;
            SI = (null == II ? void 0 : II.toString().includes("[native code]")) ? II : null
          }
          return null == SI ? void 0 : SI.call(II)
        },
        contains: (II, RI) => pI("Node", II, "contains")(RI),
        getRootNode: II => pI("Node", II, "getRootNode")(),
        host: II => II && "host" in II ? xI("ShadowRoot", II, "host") : null,
        styleSheets: II => II.styleSheets,
        shadowRoot: II => II && "shadowRoot" in II ? xI("Element", II, "shadowRoot") : null,
        querySelector: (II, RI) => pI("Element", II, "querySelector")(RI),
        querySelectorAll: (II, RI) => pI("Element", II, "querySelectorAll")(RI),
        mutationObserver: vI,
        patch: KI
      };

      function dI() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (II) {}
        return Date.now()
      }
      var jI = 0,
        nI = 0;

      function ZI() {
        jI += 1
      }

      function LI() {
        return jI
      }

      function CI(II, RI) {
        return (RI !== jI || II > 6e4) && (nI += 1, !0)
      }
      var FI = 0,
        iI = 0,
        mI = 0,
        VI = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        DI = null,
        BI = null,
        tI = [],
        fI = 0,
        YI = 0,
        UI = {
          slowestBatchMs: 0
        },
        GI = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function uI(II) {
        var RI;
        (FI += 1) > 1 || (VI = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, tI = [], fI = 0, BI = (RI = II) && RI > 0 ? RI : null, iI = dI(), mI = jI)
      }

      function NI() {
        return 0 === FI ? DI || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (FI -= 1) > 0 ? VI : (VI.durationMs = dI() - iI, VI.deferredStylesheetCount = fI, GI.deferredCount += fI, BI = null, CI(VI.durationMs, mI) ? VI : DI = VI)
      }

      function aI(II, RI, sI) {
        let WI = II.length;
        if (sI >= 32) return WI;
        for (let QI = 0; II.length > QI; QI++) {
          const TI = II[QI];
          try {
            const II = TI.cssRules;
            if (II && II.length) WI += aI(II, RI, sI + 1);
            else if (RI && TI.styleSheet) {
              const II = TI.styleSheet;
              if (!RI.has(II)) {
                RI.add(II);
                const QI = II.rules || II.cssRules;
                QI && (WI += aI(QI, RI, sI + 1))
              }
            }
          } catch (II) {}
        }
        return WI
      }

      function oI(II) {
        if (0 === FI) return;
        const RI = aI(II, null, 0);
        VI.cssRuleCount += RI, YI > 0 && (VI.nonDeferrableCssRuleCount += RI)
      }

      function PI(II) {
        YI += 1;
        try {
          return II()
        } finally {
          YI -= 1
        }
      }

      function yI(II) {
        FI > 0 && (VI.stylesheetMs += II)
      }

      function hI(II) {
        if (0 === FI || null === BI) return !1;
        const RI = VI.cssRuleCount - VI.nonDeferrableCssRuleCount;
        return RI >= BI || RI + function(II) {
          try {
            const RI = II && (II.rules || II.cssRules);
            if (!RI) return 0;
            const sI = new WeakSet;
            return sI.add(II), aI(RI, sI, 0)
          } catch (II) {
            return 0
          }
        }(II) > BI
      }

      function IR() {
        const II = tI;
        return tI = [], II
      }

      function RR() {
        GI.failedCount += 1
      }

      function sR(II) {
        II > 0 && (GI.abandonedCount += II)
      }

      function WR(II) {
        return WR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
          return typeof II
        } : function(II) {
          return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
        }, WR(II)
      }

      function QR(II, RI, sI) {
        return (RI = function(II) {
          var RI = function(II) {
            if ("object" != WR(II) || !II) return II;
            var RI = II[Symbol.toPrimitive];
            if (void 0 !== RI) {
              var sI = RI.call(II, "string");
              if ("object" != WR(sI)) return sI;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(II)
          }(II);
          return "symbol" == WR(RI) ? RI : RI + ""
        }(RI)) in II ? Object.defineProperty(II, RI, {
          value: sI,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : II[RI] = sI, II
      }

      function TR(II) {
        return II.nodeType === II.ELEMENT_NODE
      }

      function eR(II) {
        const RI = II && "host" in II && "mode" in II && rI.host(II) || null;
        return Boolean(RI && "shadowRoot" in RI && rI.shadowRoot(RI) === II)
      }

      function gR(II) {
        return "[object ShadowRoot]" === {}.toString.call(II)
      }

      function MR(II) {
        return II.includes(" background-clip: text;") && !II.includes(" -webkit-background-clip: text;") && (II = II.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), II
      }

      function OR(II) {
        const {
          cssText: RI
        } = II;
        if (3 > RI.split('"').length) return RI;
        const sI = ["@import", `url(${JSON.stringify(II.href)})`];
        return "" === II.layerName ? sI.push("layer") : II.layerName && sI.push(`layer(${II.layerName})`), II.supportsText && sI.push(`supports(${II.supportsText})`), II.media.length && sI.push(II.media.mediaText), sI.join(" ") + ";"
      }
      var lR = 0;

      function AR(II) {
        const RI = 0 === lR,
          sI = RI ? dI() : 0;
        lR += 1;
        try {
          const RI = II.rules || II.cssRules;
          if (!RI) return null;
          oI(RI);
          let sI = II.href;
          return !sI && II.ownerNode && (sI = II.ownerNode.baseURI), MR(Array.from(RI, (II => cR(II, sI))).join(""))
        } catch (II) {
          return null
        } finally {
          lR -= 1, RI && yI(dI() - sI)
        }
      }

      function cR(II, RI) {
        if (JR(II)) {
          let RI;
          try {
            RI = AR(II.styleSheet) || OR(II)
          } catch (sI) {
            RI = II.cssText
          }
          try {
            var sI;
            if (RI && (null === (sI = II.styleSheet) || void 0 === sI ? void 0 : sI.href)) return jR(RI, II.styleSheet.href)
          } catch (II) {}
          return RI
        } {
          let sI = II.cssText;
          return qR(II) && II.selectorText.includes(":") && (sI = zR(sI)), RI ? jR(sI, RI) : sI
        }
      }

      function zR(II) {
        return II.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function JR(II) {
        return "styleSheet" in II
      }

      function qR(II) {
        return "selectorText" in II
      }
      var XR = /^-?[A-Za-z_][\w-]*$/,
        wR = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var ER = class {
        constructor() {
          QR(this, "idNodeMap", new Map), QR(this, "nodeMetaMap", new WeakMap)
        }
        getId(II) {
          var RI, sI;
          return II && null !== (RI = null === (sI = this.getMeta(II)) || void 0 === sI ? void 0 : sI.id) && void 0 !== RI ? RI : -1
        }
        mTI(II) {
          return this.idNodeMap.get(II) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(II) {
          return this.nodeMetaMap.get(II) || null
        }
        removeNodeFromMap(II) {
          const RI = this.getId(II);
          if (this.idNodeMap.delete(RI), II.childNodes && II.childNodes.forEach((II => this.removeNodeFromMap(II))), TR(II)) {
            const RI = rI.shadowRoot(II);
            RI && this.removeNodeFromMap(RI), "IFRAME" === II.nodeName && II.contentDocument && this.removeNodeFromMap(II.contentDocument)
          }
        }
        has(II) {
          return this.idNodeMap.has(II)
        }
        hasNode(II) {
          return this.nodeMetaMap.has(II)
        }
        add(II, RI) {
          this.idNodeMap.set(RI.id, II), this.nodeMetaMap.set(II, RI)
        }
        replace(II, RI) {
          const sI = this.mTI(II);
          if (sI) {
            const II = this.nodeMetaMap.get(sI);
            II && this.nodeMetaMap.set(RI, II)
          }
          this.idNodeMap.set(II, RI)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function kR(II) {
        let {
          element: RI,
          maskInputOptions: sI,
          tagName: WI,
          type: QI,
          value: TI,
          maskInputFn: eI
        } = II, gI = TI || "";
        const MI = QI && bR(QI);
        return (sI[WI.toLowerCase()] || MI && sI[MI]) && (gI = eI ? eI(gI, RI) : "*".repeat(gI.length)), gI
      }

      function bR(II) {
        return II.toLowerCase()
      }
      var xR = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function SR(II) {
        let {
          element: RI,
          name: sI,
          value: WI,
          maskAllElementAttributes: QI,
          maskAttributeFn: TI,
          isGenerated: eI = !1
        } = II;
        return WI ? QI ? eI && xR.has(bR(sI)) ? WI : "*".repeat(WI.length) : TI ? TI(sI, WI, RI) : WI : WI
      }
      var HR = "__rrweb_original__";

      function pR(II) {
        try {
          const RI = II.type;
          return II.hasAttribute("data-rr-is-password") ? "password" : RI ? bR(RI) : null
        } catch (II) {
          return null
        }
      }
      var vR = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        KR = /^(?:[a-z+]+:)?\/\//i,
        rR = /^www\..*/i,
        dR = /^(data:)([^,]*),(.*)/i;

      function jR(II, RI) {
        return (II || "").replace(vR, ((II, sI, WI, QI, TI, eI) => {
          const gI = WI || TI || eI,
            MI = sI || QI || "";
          if (!gI) return II;
          if (KR.test(gI) || rR.test(gI)) return `url(${MI}${gI}${MI})`;
          if (dR.test(gI)) return `url(${MI}${gI}${MI})`;
          if ("/" === gI[0]) return `url(${MI}${function(II){let RI="";return RI=II.indexOf("//")>-1?II.split("/").slice(0,3).join("/"):II.split("/")[0],RI=RI.split("?")[0],RI}(RI)+gI}${MI})`;
          const OI = RI.split("/"),
            lI = gI.split("/");
          OI.pop();
          for (const RI of lI) "." !== RI && (".." === RI ? OI.pop() : OI.push(RI));
          return `url(${MI}${OI.join("/")}${MI})`
        }))
      }
      var nR, ZR, LR = new Map,
        CR = 1,
        FR = new RegExp("[^a-z0-9-_:]");

      function iR() {
        return CR++
      }
      var mR = !1,
        VR = /^[^ \t\n\r\u000c]+/,
        DR = /^[, \t\n\r\u000c]+/,
        BR = new WeakMap;

      function tR(II, RI) {
        return RI && "" !== RI.trim() ? fR(II, RI) : RI
      }

      function fR(II, RI) {
        let sI = BR.get(II);
        if (sI || (sI = II.createElement("a"), BR.set(II, sI)), RI) {
          if (RI.startsWith("blob:") || RI.startsWith("data:")) return RI
        } else RI = "";
        return sI.setAttribute("href", RI), sI.href
      }

      function YR(II, RI) {
        return (null == RI ? void 0 : RI.maxBase64ImageLength) ? function(II, RI) {
          return RI && II.length > RI ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : II
        }(II, RI.maxBase64ImageLength) : II
      }

      function UR(II, RI, sI, WI, QI, TI) {
        if (!WI) return WI;
        if ("src" === sI || "href" === sI && ("use" !== RI || "#" !== WI[0])) {
          if ("link" === RI && QI) {
            var eI;
            const II = null === (eI = QI.sheet) || void 0 === eI ? void 0 : eI.href;
            if (II) return II
          }
          const sI = tR(II, WI);
          if (sI.startsWith("data:")) {
            if ("img" === RI && QI) {
              let II = sI;
              return ((null == TI ? void 0 : TI.type) || void 0 !== (null == TI ? void 0 : TI.quality)) && (II = function(II, RI, sI, WI) {
                if (1e5 > RI.length) return RI;
                if (!II.complete || 0 === II.naturalWidth) return RI;
                if (II.naturalWidth > 4096 || II.naturalHeight > 4096) return RI;
                const QI = LR.get(RI);
                if (QI && QI.type === sI && QI.quality === WI) return QI.result;
                try {
                  const QI = document.createElement("canvas");
                  QI.width = II.naturalWidth, QI.height = II.naturalHeight;
                  const TI = QI.getContext("2d");
                  if (!TI) return RI;
                  TI.drawImage(II, 0, 0);
                  const eI = QI.toDataURL(sI || "image/webp", null != WI ? WI : .4),
                    gI = RI.length > eI.length ? eI : RI;
                  if (LR.size >= 10) {
                    const II = LR.keys().next().value;
                    void 0 !== II && LR.delete(II)
                  }
                  return LR.set(RI, {
                    type: sI,
                    quality: WI,
                    result: gI
                  }), gI
                } catch (II) {
                  return RI
                }
              }(QI, sI, TI.type, TI.quality)), YR(II, TI)
            }
            if ("image" === RI) return YR(sI, TI)
          }
          return sI
        }
        if ("xlink:href" === sI && "#" !== WI[0]) {
          const sI = tR(II, WI);
          return "image" === RI && sI.startsWith("data:") ? YR(sI, TI) : sI
        }
        return "background" !== sI || "table" !== RI && "td" !== RI && "th" !== RI ? "srcset" === sI ? function(II, RI) {
          if ("" === RI.trim()) return RI;
          let sI = 0;

          function WI(II) {
            let WI;
            const QI = II.exec(RI.substring(sI));
            return QI ? (WI = QI[0], sI += WI.length, WI) : ""
          }
          const QI = [];
          for (; WI(DR), RI.length > sI;) {
            let TI = WI(VR);
            if ("," === TI.slice(-1)) TI = tR(II, TI.substring(0, TI.length - 1)), QI.push(TI);
            else {
              let WI = "";
              TI = tR(II, TI);
              let eI = !1;
              for (;;) {
                const II = RI.charAt(sI);
                if ("" === II) {
                  QI.push((TI + WI).trim());
                  break
                }
                if (eI) ")" === II && (eI = !1);
                else {
                  if ("," === II) {
                    sI += 1, QI.push((TI + WI).trim());
                    break
                  }
                  "(" === II && (eI = !0)
                }
                WI += II, sI += 1
              }
            }
          }
          return QI.join(", ")
        }(II, WI) : "style" === sI ? jR(WI, fR(II)) : "object" === RI && "data" === sI ? tR(II, WI) : WI : tR(II, WI)
      }

      function GR(II, RI, sI) {
        return ("video" === II || "audio" === II) && "autoplay" === bR(RI)
      }

      function uR(II) {
        return "string" == typeof II && bR(II).split(/\s+/).includes("stylesheet")
      }

      function NR(II, RI, sI) {
        if (!II) return !1;
        if (II.nodeType !== II.ELEMENT_NODE) return !!sI && NR(rI.parentNode(II), RI, sI);
        for (let WI = II.classList.length; WI--;)
          if (RI.test(II.classList[WI])) return !0;
        return !!sI && NR(rI.parentNode(II), RI, sI)
      }

      function aR(II, RI, sI, WI) {
        let QI;
        if (TR(II)) {
          if (QI = II, !rI.childNodes(QI).length) return !1
        } else {
          if (null === rI.parentElement(II)) return !1;
          QI = rI.parentElement(II)
        }
        try {
          if ("string" == typeof RI) {
            if (WI) {
              if (QI.closest(`.${RI}`)) return !0
            } else if (QI.classList.contains(RI)) return !0
          } else if (NR(QI, RI, WI)) return !0;
          if (sI)
            if (WI) {
              if (QI.closest(sI)) return !0
            } else if (QI.matches(sI)) return !0
        } catch (II) {}
        return !1
      }

      function oR(II, RI, sI) {
        const WI = II.removeEventListener;
        "function" == typeof WI && WI.call(II, RI, sI)
      }
      var PR = new Map;

      function yR(II, RI) {
        return Array.from(II.styleSheets).find((II => II.href === RI))
      }

      function hR(II) {
        return null == II ? "" : II.toLowerCase()
      }
      var Is = !1,
        Rs = !1;

      function ss(II, RI) {
        const {
          doc: sI,
          mirror: WI,
          blockClass: QI,
          blockSelector: TI,
          maskTextClass: eI,
          maskTextSelector: gI,
          skipChild: MI = !1,
          inlineStylesheet: OI = !0,
          maskInputOptions: lI = {},
          maskTextFn: AI,
          maskInputFn: cI,
          maskAllElementAttributes: JI = !1,
          maskAttributeFn: qI,
          slimDOMOptions: XI,
          dataURLOptions: wI = {},
          inlineImages: EI = !1,
          recordCanvas: kI = !1,
          canvasMaskingConfigured: bI,
          onSerialize: xI,
          onIframeLoad: SI,
          iframeLoadTimeout: HI = 5e3,
          onIframeListenerRegistered: pI,
          onStylesheetLoad: vI,
          stylesheetLoadTimeout: KI = 5e3,
          keepIframeSrcFn: dI = () => !1,
          newlyAddedElement: jI = !1,
          depth: nI = 0,
          maxDepth: ZI = 50
        } = RI;
        let {
          needsMask: LI
        } = RI, {
          preserveWhiteSpace: CI = !0
        } = RI;
        if (nI >= ZI) return Rs = !0, Is || (Is = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${ZI}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        LI || (LI = aR(II, eI, gI, void 0 === LI)), FI > 0 && (VI.nodeCount += 1);
        const iI = function(II, RI) {
          const {
            doc: sI,
            mirror: WI,
            blockClass: QI,
            blockSelector: TI,
            needsMask: eI,
            inlineStylesheet: gI,
            maskInputOptions: MI = {},
            maskTextFn: OI,
            maskInputFn: lI,
            maskAllElementAttributes: AI = !1,
            maskAttributeFn: cI,
            dataURLOptions: JI = {},
            inlineImages: qI,
            recordCanvas: XI,
            canvasMaskingConfigured: wI,
            keepIframeSrcFn: EI,
            newlyAddedElement: kI = !1
          } = RI, bI = function(II, RI) {
            if (!RI.hasNode(II)) return;
            const sI = RI.getId(II);
            return 1 === sI ? void 0 : sI
          }(sI, WI);
          switch (II.nodeType) {
            case II.DOCUMENT_NODE:
              return "CSS1Compat" !== II.compatMode ? {
                type: zI.Document,
                childNodes: [],
                compatMode: II.compatMode
              } : {
                type: zI.Document,
                childNodes: []
              };
            case II.DOCUMENT_TYPE_NODE:
              return {
                type: zI.DocumentType, name: II.name, publicId: II.publicId, systemId: II.systemId, rootId: bI
              };
            case II.ELEMENT_NODE:
              return function(II, RI) {
                const {
                  doc: sI,
                  blockClass: WI,
                  blockSelector: QI,
                  inlineStylesheet: TI,
                  maskInputOptions: eI = {},
                  maskInputFn: gI,
                  maskAllElementAttributes: MI = !1,
                  maskAttributeFn: OI,
                  dataURLOptions: lI = {},
                  inlineImages: AI,
                  recordCanvas: cI,
                  canvasMaskingConfigured: JI,
                  keepIframeSrcFn: qI,
                  newlyAddedElement: XI = !1,
                  rootId: wI
                } = RI, EI = function(II, RI, sI) {
                  try {
                    if ("string" == typeof RI) {
                      if (II.classList.contains(RI)) return !0
                    } else
                      for (let sI = II.classList.length; sI--;)
                        if (RI.test(II.classList[sI])) return !0;
                    if (sI) return II.matches(sI)
                  } catch (II) {}
                  return !1
                }(II, WI, QI), kI = function(II) {
                  if (II instanceof HTMLFormElement) return "form";
                  const RI = bR(II.tagName);
                  return FR.test(RI) ? "div" : RI
                }(II), bI = new Set;
                let xI = {};
                const SI = II.attributes.length;
                for (let zI = 0; SI > zI; zI++) {
                  const RI = II.attributes[zI];
                  GR(kI, RI.name) || (xI[RI.name] = UR(sI, kI, bR(RI.name), RI.value, II, lI))
                }
                if ("link" === kI && TI && !EI && uR(xI.rel)) {
                  let RI = II.sheet;
                  if (!RI) {
                    const WI = function(II) {
                      return II.href
                    }(II);
                    WI && (RI = yR(sI, WI), !RI && WI.includes(".css")) && (RI = yR(sI, window.location.origin + "/" + WI.replace(window.location.href, "")))
                  }
                  let WI = null;
                  RI && (hI(RI) ? FI > 0 && (tI.push(II), fI += 1) : WI = AR(RI)), WI && (delete xI.rel, delete xI.href, xI._cssText = WI)
                }
                var HI;
                if ("style" === kI && II.sheet && !(II.innerText || rI.textContent(II) || "").trim().length) {
                  const RI = PI((() => AR(II.sheet)));
                  RI && (xI._cssText = RI)
                }
                if ("input" === kI || "textarea" === kI || "select" === kI) {
                  const RI = II.value,
                    sI = II.checked;
                  "radio" !== xI.type && "checkbox" !== xI.type && "submit" !== xI.type && "button" !== xI.type && RI ? xI.value = kR({
                    element: II,
                    type: pR(II),
                    tagName: kI,
                    value: RI,
                    maskInputOptions: eI,
                    maskInputFn: gI
                  }) : sI && (xI.checked = sI)
                }
                if ("option" === kI && (II.selected && !eI.select ? xI.selected = !0 : delete xI.selected), "dialog" === kI && II.open) {
                  try {
                    xI.rr_open_mode = II.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (II) {
                    xI.rr_open_mode = "modal", xI.ph_rr_could_not_detect_modal = !0
                  }
                  bI.add("rr_open_mode")
                }
                if ("canvas" === kI && cI && !(null == JI ? void 0 : JI())) try {
                  if ("2d" === II.__context)(function(II) {
                    const RI = II.getContext("2d");
                    if (!RI) return !0;
                    for (let sI = 0; II.width > sI; sI += 50)
                      for (let WI = 0; II.height > WI; WI += 50) {
                        const QI = RI.getImageData,
                          TI = HR in QI ? QI[HR] : QI;
                        let eI;
                        try {
                          eI = TI.call(RI, sI, WI, Math.min(50, II.width - sI), Math.min(50, II.height - WI))
                        } catch (II) {
                          return !1
                        }
                        if (new Uint32Array(eI.data.buffer).some((II => 0 !== II))) return !1
                      }
                    return !0
                  })(II) || (xI.rr_dataURL = II.toDataURL(lI.type, lI.quality));
                  else if (!("__context" in II)) {
                    const RI = II.toDataURL(lI.type, lI.quality),
                      WI = sI.createElement("canvas");
                    WI.width = II.width, WI.height = II.height, RI !== WI.toDataURL(lI.type, lI.quality) && (xI.rr_dataURL = RI)
                  }
                } catch (II) {
                  "SecurityError" === (null == (HI = II) ? void 0 : HI.name) ? mR || (mR = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", HI)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", HI)
                }
                let pI, vI = !1;
                if ("img" === kI && AI) {
                  nR || (nR = sI.createElement("canvas"), ZR = nR.getContext("2d"));
                  const RI = II,
                    WI = RI.currentSrc || RI.getAttribute("src") || "<unknown-src>",
                    QI = RI.crossOrigin,
                    TI = (RI, sI) => vI ? SR({
                      element: II,
                      name: RI,
                      value: sI,
                      maskAllElementAttributes: MI,
                      maskAttributeFn: OI
                    }) : sI,
                    eI = () => {
                      oR(RI, "load", eI);
                      try {
                        nR.width = RI.naturalWidth, nR.height = RI.naturalHeight, ZR.drawImage(RI, 0, 0);
                        const II = nR.toDataURL(lI.type, lI.quality);
                        xI.rr_dataURL = TI("rr_dataURL", II)
                      } catch (II) {
                        if ("anonymous" !== RI.crossOrigin) return RI.crossOrigin = "anonymous", void(RI.complete && 0 !== RI.naturalWidth ? eI() : RI.addEventListener("load", eI));
                        console.warn(`Cannot inline img src=${WI}! Error: ${II}`)
                      }
                      "anonymous" === RI.crossOrigin && (QI ? xI.crossOrigin = TI("crossOrigin", QI) : RI.removeAttribute("crossorigin"))
                    };
                  RI.complete && 0 !== RI.naturalWidth ? eI() : RI.addEventListener("load", eI)
                }
                if ("audio" === kI || "video" === kI) {
                  const RI = xI;
                  RI.rr_mediaState = II.paused ? "paused" : "played", bI.add("rr_mediaState"), RI.rr_mediaCurrentTime = II.currentTime, RI.rr_mediaPlaybackRate = II.playbackRate, RI.rr_mediaMuted = II.muted, RI.rr_mediaLoop = II.loop, RI.rr_mediaVolume = II.volume
                }
                if (XI || (II.scrollLeft && (xI.rr_scrollLeft = II.scrollLeft), II.scrollTop && (xI.rr_scrollTop = II.scrollTop)), EI) {
                  var KI, dI, jI;
                  const {
                    width: RI,
                    height: WI,
                    left: QI,
                    top: TI
                  } = II.getBoundingClientRect(), eI = null === (KI = sI.defaultView) || void 0 === KI ? void 0 : KI.getComputedStyle(II);
                  xI = {
                    class: xI.class,
                    rr_width: `${RI}px`,
                    rr_height: `${WI}px`,
                    rr_left: `${Math.floor(QI+((null===(dI=sI.defaultView)||void 0===dI?void 0:dI.scrollX)||0))}px`,
                    rr_top: `${Math.floor(TI+((null===(jI=sI.defaultView)||void 0===jI?void 0:jI.scrollY)||0))}px`
                  }, bI.add("rr_width"), bI.add("rr_height"), bI.add("rr_left"), bI.add("rr_top"), eI && (xI.rr_position = eI.position || "static", bI.add("rr_position"), eI.transform && "none" !== eI.transform && (xI.rr_transform = eI.transform, bI.add("rr_transform")), eI.display && eI.display.startsWith("inline") && (xI.rr_display = eI.display, bI.add("rr_display")))
                }
                if ("iframe" !== kI || qI(xI.src) || (II.contentDocument || (xI.rr_src = xI.src), delete xI.src), MI || OI)
                  for (const [zI, rI] of Object.entries(xI)) "string" != typeof rI && null !== rI || (xI[zI] = SR({
                    element: II,
                    name: zI,
                    value: rI,
                    maskAllElementAttributes: MI,
                    maskAttributeFn: OI,
                    isGenerated: bI.has(zI)
                  }));
                vI = !0;
                try {
                  customElements.get(kI) && (pI = !0)
                } catch (II) {}
                return {
                  type: zI.Element,
                  tagName: kI,
                  attributes: xI,
                  childNodes: [],
                  isSVG: (nI = II, Boolean("svg" === nI.tagName || nI.ownerSVGElement) || void 0),
                  needBlock: EI,
                  rootId: wI,
                  isCustom: pI
                };
                var nI
              }(II, {
                doc: sI,
                blockClass: QI,
                blockSelector: TI,
                inlineStylesheet: gI,
                maskInputOptions: MI,
                maskInputFn: lI,
                maskAllElementAttributes: AI,
                maskAttributeFn: cI,
                dataURLOptions: JI,
                inlineImages: qI,
                recordCanvas: XI,
                canvasMaskingConfigured: wI,
                keepIframeSrcFn: EI,
                newlyAddedElement: kI,
                rootId: bI
              });
            case II.TEXT_NODE:
              return function(II, RI) {
                const {
                  needsMask: sI,
                  maskTextFn: WI,
                  rootId: QI
                } = RI, TI = rI.parentNode(II), eI = TI && TI.tagName;
                let gI = rI.textContent(II);
                const MI = "STYLE" === eI || void 0,
                  OI = "SCRIPT" === eI || void 0;
                if (MI && gI) {
                  try {
                    var lI;
                    if (II.nextSibling || II.previousSibling);
                    else if (hI(TI.sheet));
                    else if (null === (lI = TI.sheet) || void 0 === lI ? void 0 : lI.cssRules) {
                      const II = AR(TI.sheet);
                      II && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(II) && (gI = II)
                    }
                  } catch (RI) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${RI}`, II)
                  }
                  gI = jR(gI, fR(RI.doc))
                }
                return OI && (gI = "SCRIPT_PLACEHOLDER"), !MI && !OI && gI && sI && (gI = WI ? WI(gI, rI.parentElement(II)) : gI.replace(/[\S]/g, "*")), {
                  type: zI.Text,
                  textContent: gI || "",
                  isStyle: MI,
                  rootId: QI
                }
              }(II, {
                doc: sI,
                needsMask: eI,
                maskTextFn: OI,
                rootId: bI
              });
            case II.CDATA_SECTION_NODE:
              return {
                type: zI.CDATA, textContent: "", rootId: bI
              };
            case II.COMMENT_NODE:
              return {
                type: zI.Comment, textContent: rI.textContent(II) || "", rootId: bI
              };
            default:
              return !1
          }
        }(II, {
          doc: sI,
          mirror: WI,
          blockClass: QI,
          blockSelector: TI,
          needsMask: LI,
          inlineStylesheet: OI,
          maskInputOptions: lI,
          maskTextFn: AI,
          maskInputFn: cI,
          maskAllElementAttributes: JI,
          maskAttributeFn: qI,
          dataURLOptions: wI,
          inlineImages: EI,
          recordCanvas: kI,
          canvasMaskingConfigured: bI,
          keepIframeSrcFn: dI,
          newlyAddedElement: jI
        });
        if (!iI) return console.warn(II, "not serialized"), null;
        let mI;
        mI = WI.hasNode(II) ? WI.getId(II) : function(II, RI) {
          if (RI.comment && II.type === zI.Comment) return !0;
          if (II.type === zI.Element) {
            if (RI.script && ("script" === II.tagName || "link" === II.tagName && ("preload" === II.attributes.rel && "script" === II.attributes.as || "modulepreload" === II.attributes.rel) || "link" === II.tagName && "prefetch" === II.attributes.rel && "string" == typeof II.attributes.href && "js" === function(II) {
                var RI;
                let sI;
                try {
                  sI = new URL(II, window.location.href)
                } catch (II) {
                  return null
                }
                const WI = sI.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (RI = null == WI ? void 0 : WI[1]) && void 0 !== RI ? RI : null
              }(II.attributes.href))) return !0;
            if (RI.headFavicon && ("link" === II.tagName && "shortcut icon" === II.attributes.rel || "meta" === II.tagName && (hR(II.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === hR(II.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(hR(II.attributes.rel))))) return !0;
            if ("meta" === II.tagName) {
              if (RI.headMetaDescKeywords && hR(II.attributes.name).match(/^description|keywords$/)) return !0;
              if (RI.headMetaSocial && (hR(II.attributes.property).match(/^(og|twitter|fb):/) || hR(II.attributes.name).match(/^(og|twitter):/) || "pinterest" === hR(II.attributes.name))) return !0;
              if (RI.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(hR(II.attributes.name))) return !0;
              if (RI.headMetaHttpEquiv && void 0 !== II.attributes["http-equiv"]) return !0;
              if (RI.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(hR(II.attributes.name)) || hR(II.attributes.property).match(/^article:/) || hR(II.attributes.property).match(/^product:/))) return !0;
              if (RI.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(hR(II.attributes.name))) return !0
            }
          }
          return !1
        }(iI, XI) || !CI && iI.type === zI.Text && !iI.isStyle && !iI.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : iR();
        const DI = Object.assign(iI, {
          id: mI
        });
        if (WI.add(II, DI), -2 === mI) return null;
        xI && xI(II);
        let BI = !MI;
        if (DI.type === zI.Element) {
          BI = BI && !DI.needBlock, delete DI.needBlock;
          const RI = rI.shadowRoot(II);
          RI && gR(RI) && (DI.isShadowHost = !0)
        }
        if ((DI.type === zI.Document || DI.type === zI.Element) && BI) {
          XI.headWhitespace && DI.type === zI.Element && "head" === DI.tagName && (CI = !1);
          const RI = {
            doc: sI,
            mirror: WI,
            blockClass: QI,
            blockSelector: TI,
            needsMask: LI,
            maskTextClass: eI,
            maskTextSelector: gI,
            skipChild: MI,
            inlineStylesheet: OI,
            maskInputOptions: lI,
            maskTextFn: AI,
            maskInputFn: cI,
            maskAllElementAttributes: JI,
            maskAttributeFn: qI,
            slimDOMOptions: XI,
            dataURLOptions: wI,
            inlineImages: EI,
            recordCanvas: kI,
            canvasMaskingConfigured: bI,
            preserveWhiteSpace: CI,
            onSerialize: xI,
            onIframeLoad: SI,
            iframeLoadTimeout: HI,
            onIframeListenerRegistered: pI,
            onStylesheetLoad: vI,
            stylesheetLoadTimeout: KI,
            keepIframeSrcFn: dI,
            depth: nI + 1,
            maxDepth: ZI
          };
          if (DI.type === zI.Element && "textarea" === DI.tagName && void 0 !== DI.attributes.value);
          else
            for (const sI of Array.from(rI.childNodes(II))) {
              const II = ss(sI, RI);
              II && DI.childNodes.push(II)
            }
          let jI = null;
          if (TR(II) && (jI = rI.shadowRoot(II)))
            for (const II of Array.from(rI.childNodes(jI))) {
              const sI = ss(II, RI);
              sI && (gR(jI) && (sI.isShadow = !0), DI.childNodes.push(sI))
            }
        }
        const YI = rI.parentNode(II);
        if (YI && eR(YI) && gR(YI) && (DI.isShadow = !0), DI.type === zI.Element && "iframe" === DI.tagName) {
          const RI = function(II, RI, sI) {
            const WI = () => {},
              QI = II.contentWindow;
            if (!QI) return WI;
            let TI;
            try {
              TI = QI.document.readyState
            } catch (II) {
              return WI
            }
            const eI = () => RI();
            if ("complete" !== TI) {
              let WI = !1,
                QI = null;
              const TI = () => {
                  WI || (WI = !0, null !== QI && (clearTimeout(QI), QI = null), oR(II, "load", gI), II.addEventListener("load", eI), RI())
                },
                gI = () => TI();
              return QI = setTimeout(TI, sI), II.addEventListener("load", gI), () => {
                null !== QI && (clearTimeout(QI), QI = null), WI ? oR(II, "load", eI) : (WI = !0, oR(II, "load", gI))
              }
            }
            const gI = "about:blank";
            let MI;
            try {
              MI = QI.location.href
            } catch (II) {
              return WI
            }
            if (MI !== gI || II.src === gI || "" === II.src) {
              const sI = setTimeout(RI, 0);
              return II.addEventListener("load", eI), () => {
                clearTimeout(sI), oR(II, "load", eI)
              }
            }
            return II.addEventListener("load", eI), () => {
              oR(II, "load", eI)
            }
          }(II, (() => {
            const RI = II.contentDocument;
            if (RI && SI) {
              const sI = ss(RI, {
                doc: RI,
                mirror: WI,
                blockClass: QI,
                blockSelector: TI,
                needsMask: LI,
                maskTextClass: eI,
                maskTextSelector: gI,
                skipChild: !1,
                inlineStylesheet: OI,
                maskInputOptions: lI,
                maskTextFn: AI,
                maskInputFn: cI,
                maskAllElementAttributes: JI,
                maskAttributeFn: qI,
                slimDOMOptions: XI,
                dataURLOptions: wI,
                inlineImages: EI,
                recordCanvas: kI,
                canvasMaskingConfigured: bI,
                preserveWhiteSpace: CI,
                onSerialize: xI,
                onIframeLoad: SI,
                iframeLoadTimeout: HI,
                onIframeListenerRegistered: pI,
                onStylesheetLoad: vI,
                stylesheetLoadTimeout: KI,
                keepIframeSrcFn: dI,
                depth: nI + 1,
                maxDepth: ZI
              });
              sI && SI(II, sI)
            }
          }), HI);
          null == pI || pI(II, RI)
        }
        return DI.type === zI.Element && "link" === DI.tagName && uR(DI.attributes.rel) && function(RI, MI, zI) {
          if (PR.has(RI)) return;
          let pI;
          try {
            pI = RI.sheet
          } catch (II) {
            return
          }
          if (pI) return;
          const rI = new AbortController;
          let jI = !1;
          const FI = () => {
              if (!jI) {
                jI = !0;
                try {
                  (() => {
                    if (vI) {
                      const RI = ss(II, {
                        doc: sI,
                        mirror: WI,
                        blockClass: QI,
                        blockSelector: TI,
                        needsMask: LI,
                        maskTextClass: eI,
                        maskTextSelector: gI,
                        skipChild: !1,
                        inlineStylesheet: OI,
                        maskInputOptions: lI,
                        maskTextFn: AI,
                        maskInputFn: cI,
                        maskAllElementAttributes: JI,
                        maskAttributeFn: qI,
                        slimDOMOptions: XI,
                        dataURLOptions: wI,
                        inlineImages: EI,
                        recordCanvas: kI,
                        canvasMaskingConfigured: bI,
                        preserveWhiteSpace: CI,
                        onSerialize: xI,
                        onIframeLoad: SI,
                        iframeLoadTimeout: HI,
                        onStylesheetLoad: vI,
                        stylesheetLoadTimeout: KI,
                        keepIframeSrcFn: dI,
                        depth: nI,
                        maxDepth: ZI
                      });
                      RI && vI(II, RI)
                    }
                  })()
                } finally {
                  PR.delete(RI), rI.abort()
                }
              }
            },
            iI = setTimeout(FI, zI);
          rI.signal.addEventListener("abort", (() => clearTimeout(iI)), {
            once: !0
          }), RI.addEventListener("load", FI, {
            signal: rI.signal,
            once: !0
          }), PR.set(RI, rI)
        }(II, 0, KI), DI
      }

      function Ws(II) {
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
      var Qs = class II {
        constructor() {
          QR(this, "parentElement", null), QR(this, "parentNode", null), QR(this, "ownerDocument", void 0), QR(this, "firstChild", null), QR(this, "lastChild", null), QR(this, "previousSibling", null), QR(this, "nextSibling", null), QR(this, "ELEMENT_NODE", 1), QR(this, "TEXT_NODE", 3), QR(this, "nodeType", void 0), QR(this, "nodeName", void 0), QR(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const II = [];
          let RI = this.firstChild;
          for (; RI;) II.push(RI), RI = RI.nextSibling;
          return II
        }
        contains(RI) {
          if (!(RI instanceof II)) return !1;
          if (RI.ownerDocument !== this.ownerDocument) return !1;
          if (RI === this) return !0;
          for (; RI.parentNode;) {
            if (RI.parentNode === this) return !0;
            RI = RI.parentNode
          }
          return !1
        }
        appendChild(II) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(II, RI) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(II) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function Ts(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const WI = {
          capture: !0,
          passive: !0
        };
        return sI.addEventListener(II, RI, WI), () => es(sI, II, RI, WI)
      }

      function es(II, RI, sI, WI) {
        gs((() => {
          const QI = II.removeEventListener;
          "function" == typeof QI && (void 0 !== WI ? QI.call(II, RI, sI, WI) : QI.call(II, RI, sI))
        }))
      }

      function gs(II) {
        try {
          II()
        } catch (II) {
          if (!(II instanceof DOMException && "SecurityError" === II.name)) throw II
        }
      }

      function Ms(II) {
        II.forEach((II => {
          if ("function" == typeof II) try {
            II()
          } catch (II) {}
        }))
      }
      var Os = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        ls = {
          map: {},
          getId: () => (console.warn(Os), -1),
          mTI: () => (console.warn(Os), null),
          removeNodeFromMap() {
            console.warn(Os)
          },
          has: () => (console.warn(Os), !1),
          reset() {
            console.warn(Os)
          }
        };

      function As(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          WI = null,
          QI = 0;
        return function() {
          for (var TI = arguments.length, eI = new Array(TI), gI = 0; gI < TI; gI++) eI[gI] = arguments[gI];
          const MI = Date.now();
          QI || !1 !== sI.leading || (QI = MI);
          const OI = RI - (MI - QI),
            lI = this;
          0 >= OI || OI > RI ? (WI && (clearTimeout(WI), WI = null), QI = MI, II.apply(lI, eI)) : WI || !1 === sI.trailing || (WI = setTimeout((() => {
            QI = !1 === sI.leading ? 0 : Date.now(), WI = null, II.apply(lI, eI)
          }), OI))
        }
      }

      function cs(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const TI = QI.Object.getOwnPropertyDescriptor(II, RI),
          eI = () => cs(II, RI, TI || {}, !0);
        if (WI) return QI.Object.defineProperty(II, RI, sI), eI;
        const gI = function(II) {
          let RI = "function" == typeof II.setTimeout ? II.setTimeout : void 0;
          try {
            var sI, WI;
            const QI = null === (sI = II.Zone) || void 0 === sI || null === (WI = sI.__symbol__) || void 0 === WI ? void 0 : WI.call(sI, "setTimeout"),
              TI = QI ? II[QI] : void 0;
            "function" == typeof TI && (RI = TI)
          } catch (II) {}
          if (!RI) return () => {};
          const QI = RI;
          return RI => {
            try {
              QI.call(II, RI, 0)
            } catch (II) {}
          }
        }(QI);
        return QI.Object.defineProperty(II, RI, {
          set(II) {
            if (gI((() => {
                try {
                  sI.set.call(this, II)
                } catch (II) {}
              })), TI && TI.set) {
              if (TI.get) try {
                TI.get.call(this)
              } catch (II) {
                return
              }
              TI.set.call(this, II)
            }
          }
        }), eI
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (ls = new Proxy(ls, {
        get: (II, RI, sI) => ("map" === RI && console.warn(Os), Reflect.get(II, RI, sI))
      }));
      var zs = Date.now;

      function qs(II) {
        var RI, sI, WI, QI;
        const TI = II.document;
        return {
          left: TI.scrollingElement ? TI.scrollingElement.scrollLeft : void 0 !== II.pageXOffset ? II.pageXOffset : TI.documentElement.scrollLeft || (null == TI ? void 0 : TI.body) && (null === (RI = rI.parentElement(TI.body)) || void 0 === RI ? void 0 : RI.scrollLeft) || (null == TI || null === (sI = TI.body) || void 0 === sI ? void 0 : sI.scrollLeft) || 0,
          top: TI.scrollingElement ? TI.scrollingElement.scrollTop : void 0 !== II.pageYOffset ? II.pageYOffset : (null == TI ? void 0 : TI.documentElement.scrollTop) || (null == TI ? void 0 : TI.body) && (null === (WI = rI.parentElement(TI.body)) || void 0 === WI ? void 0 : WI.scrollTop) || (null == TI || null === (QI = TI.body) || void 0 === QI ? void 0 : QI.scrollTop) || 0
        }
      }

      function Xs() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function ws() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function Es(II) {
        return II ? II.nodeType === II.ELEMENT_NODE ? II : rI.parentElement(II) : null
      }

      function ks(II, RI, sI, WI) {
        if (!II) return !1;
        const QI = Es(II);
        if (!QI) return !1;
        try {
          if ("string" == typeof RI) {
            if (QI.classList.contains(RI)) return !0;
            if (WI && null !== QI.closest("." + RI)) return !0
          } else if (NR(QI, RI, WI)) return !0
        } catch (II) {}
        if (sI) {
          if (QI.matches(sI)) return !0;
          if (WI && null !== QI.closest(sI)) return !0
        }
        return !1
      }

      function bs(II, RI, sI) {
        return !("TITLE" !== II.tagName || !sI.headTitleMutations) || -2 === RI.getId(II)
      }

      function xs(II, RI) {
        if (eR(II)) return !1;
        const sI = RI.getId(II);
        if (!RI.has(sI)) return !0;
        const WI = rI.parentNode(II);
        return (!WI || WI.nodeType !== II.DOCUMENT_NODE) && (!WI || xs(WI, RI))
      }

      function Ss(II) {
        return Boolean(II.changedTouches)
      }

      function Hs(II, RI) {
        return Boolean("IFRAME" === II.nodeName && RI.getMeta(II))
      }

      function ps(II, RI) {
        return Boolean("LINK" === II.nodeName && II.nodeType === II.ELEMENT_NODE && II.getAttribute && "stylesheet" === II.getAttribute("rel") && RI.getMeta(II))
      }

      function vs(II) {
        return !!II && (II instanceof Qs && "shadowRoot" in II ? Boolean(II.shadowRoot) : Boolean(rI.shadowRoot(II)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (zs = () => (new Date).getTime());
      var Ks = class {
        constructor() {
          QR(this, "id", 1), QR(this, "styleIDMap", new WeakMap), QR(this, "idStyleMap", new Map)
        }
        getId(II) {
          var RI;
          return null !== (RI = this.styleIDMap.get(II)) && void 0 !== RI ? RI : -1
        }
        has(II) {
          return this.styleIDMap.has(II)
        }
        add(II, RI) {
          if (this.has(II)) return this.getId(II);
          let sI;
          return sI = void 0 === RI ? this.id++ : RI, this.styleIDMap.set(II, sI), this.idStyleMap.set(sI, II), sI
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

      function rs(II) {
        var RI;
        let sI = null;
        return "getRootNode" in II && (null === (RI = rI.getRootNode(II)) || void 0 === RI ? void 0 : RI.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && rI.host(rI.getRootNode(II)) && (sI = rI.host(rI.getRootNode(II))), sI
      }

      function ds(II) {
        const RI = II.ownerDocument;
        if (!RI) return !1;
        if (rI.contains(RI, II)) return !0;
        const sI = rI.isConnected(II);
        return "boolean" == typeof sI ? sI : function(II) {
          const RI = II.ownerDocument;
          if (!RI) return !1;
          const sI = function(II) {
            let RI, sI = II;
            for (; RI = rs(sI);) sI = RI;
            return sI
          }(II);
          return rI.contains(RI, sI)
        }(II)
      }

      function ns(II) {
        return "__ln" in II
      }
      var Zs, Ls = class {
          constructor() {
            QR(this, "length", 0), QR(this, "head", null), QR(this, "tail", null)
          }
          get(II) {
            if (II >= this.length) throw new Error("Position outside of list range");
            let RI = this.head;
            for (let sI = 0; II > sI; sI++) RI = (null == RI ? void 0 : RI.next) || null;
            return RI
          }
          addNode(II) {
            const RI = {
              value: II,
              previous: null,
              next: null
            };
            if (II.__ln = RI, II.previousSibling && ns(II.previousSibling)) {
              const sI = II.previousSibling.__ln.next;
              RI.next = sI, RI.previous = II.previousSibling.__ln, II.previousSibling.__ln.next = RI, sI && (sI.previous = RI)
            } else if (II.nextSibling && ns(II.nextSibling) && II.nextSibling.__ln.previous) {
              const sI = II.nextSibling.__ln.previous;
              RI.previous = sI, RI.next = II.nextSibling.__ln, II.nextSibling.__ln.previous = RI, sI && (sI.next = RI)
            } else this.head && (this.head.previous = RI), RI.next = this.head, this.head = RI;
            null === RI.next && (this.tail = RI), this.length++
          }
          removeNode(II) {
            const RI = II.__ln;
            this.head && (RI.previous ? (RI.previous.next = RI.next, RI.next ? RI.next.previous = RI.previous : this.tail = RI.previous) : (this.head = RI.next, this.head ? this.head.previous = null : this.tail = null), II.__ln && delete II.__ln, this.length--)
          }
        },
        Cs = (II, RI) => `${II}@${RI}`,
        Fs = class {
          constructor() {
            QR(this, "frozen", !1), QR(this, "locked", !1), QR(this, "texts", []), QR(this, "attributes", []), QR(this, "attributeMap", new WeakMap), QR(this, "generatedAttributes", new WeakMap), QR(this, "removes", []), QR(this, "mapRemoves", new Set), QR(this, "movedMap", {}), QR(this, "addedSet", new Set), QR(this, "movedSet", new Set), QR(this, "droppedSet", new Set), QR(this, "removesSubTreeCache", new Set), QR(this, "mutationCb", void 0), QR(this, "blockClass", void 0), QR(this, "blockSelector", void 0), QR(this, "maskTextClass", void 0), QR(this, "maskTextSelector", void 0), QR(this, "inlineStylesheet", void 0), QR(this, "maskInputOptions", void 0), QR(this, "maskTextFn", void 0), QR(this, "maskInputFn", void 0), QR(this, "maskAllElementAttributes", void 0), QR(this, "maskAttributeFn", void 0), QR(this, "keepIframeSrcFn", void 0), QR(this, "recordCanvas", void 0), QR(this, "canvasMaskingConfigured", void 0), QR(this, "inlineImages", void 0), QR(this, "slimDOMOptions", void 0), QR(this, "dataURLOptions", void 0), QR(this, "doc", void 0), QR(this, "mirror", void 0), QR(this, "iframeManager", void 0), QR(this, "stylesheetManager", void 0), QR(this, "shadowDomManager", void 0), QR(this, "canvasManager", void 0), QR(this, "processedNodeManager", void 0), QR(this, "unattachedDoc", void 0), QR(this, "canvasManagerReleased", !1), QR(this, "processMutations", (II => {
              II.forEach(this.processMutation), this.emit()
            })), QR(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const II = dI(),
                RI = LI();
              try {
                this.processBufferedMutations()
              } finally {
                sI = dI() - II, WI = RI, FI > 0 || CI(sI, null != WI ? WI : jI) || sI > UI.slowestBatchMs && (UI.slowestBatchMs = sI)
              }
              var sI, WI
            })), QR(this, "processBufferedMutations", (() => {
              const II = [],
                RI = new Set,
                sI = new Ls,
                WI = II => {
                  let RI = II,
                    sI = -2;
                  for (; - 2 === sI;) RI = RI && RI.nextSibling, sI = RI && this.mirror.getId(RI);
                  return sI
                };
              let QI;
              const TI = TI => {
                var eI;
                const gI = rI.parentNode(TI);
                if (!gI || !ds(TI) || "TEXTAREA" === gI.tagName) return;
                if (this.isBlockedAtEmission(gI)) return;
                const MI = eR(gI) ? this.mirror.getId(rs(TI)) : this.mirror.getId(gI),
                  OI = WI(TI);
                if (-1 === MI || -1 === OI) return sI.addNode(TI);
                null !== (eI = QI) && void 0 !== eI || (QI = {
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
                    Hs(II, this.mirror) && this.iframeManager.addIframe(II), ps(II, this.mirror) && this.stylesheetManager.trackLinkElement(II), vs(II) && !ks(II, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(rI.shadowRoot(II), this.doc)
                  },
                  onIframeLoad: (II, RI) => {
                    this.iframeManager.attachIframe(II, RI), this.shadowDomManager.observeAttachShadow(II)
                  },
                  onIframeListenerRegistered: (II, RI) => {
                    this.iframeManager.registerLoadListenerDisposer(II, RI)
                  },
                  onStylesheetLoad: (II, RI) => {
                    this.stylesheetManager.attachLinkElement(II, RI)
                  }
                });
                const lI = ss(TI, QI);
                lI && (II.push({
                  parentId: MI,
                  nextId: OI,
                  node: lI
                }), RI.add(lI.id))
              };
              for (const MI of this.mapRemoves) this.mapRemoves.delete(MI), this.mirror.removeNodeFromMap(MI);
              for (const MI of this.movedSet) ms(this.removesSubTreeCache, MI) && !this.movedSet.has(rI.parentNode(MI)) || TI(MI);
              for (const MI of this.addedSet) Vs(this.droppedSet, MI) || ms(this.removesSubTreeCache, MI) ? Vs(this.movedSet, MI) ? TI(MI) : this.droppedSet.add(MI) : TI(MI);
              let eI = null;
              for (; sI.length;) {
                let II = null;
                if (eI) {
                  const RI = this.mirror.getId(rI.parentNode(eI.value)),
                    sI = WI(eI.value); - 1 !== RI && -1 !== sI && (II = eI)
                }
                if (!II) {
                  let RI = sI.tail;
                  for (; RI;) {
                    const sI = RI;
                    if (RI = RI.previous, sI) {
                      const RI = this.mirror.getId(rI.parentNode(sI.value));
                      if (-1 === WI(sI.value)) continue;
                      if (-1 !== RI) {
                        II = sI;
                        break
                      } {
                        const RI = rI.parentNode(sI.value);
                        if (RI && RI.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const WI = rI.host(RI);
                          if (-1 !== this.mirror.getId(WI)) {
                            II = sI;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!II) {
                  for (; sI.head;) sI.removeNode(sI.head.value);
                  break
                }
                eI = II.previous, sI.removeNode(II.value), TI(II.value)
              }
              const gI = {
                texts: this.texts.filter((II => !this.isBlockedAtEmission(II.node))).map((II => {
                  const RI = II.node,
                    sI = rI.parentNode(RI);
                  return sI && "TEXTAREA" === sI.tagName && this.genTextAreaValueMutation(sI), {
                    id: this.mirror.getId(RI),
                    value: II.value
                  }
                })).filter((II => !RI.has(II.id))).filter((II => this.mirror.has(II.id))),
                attributes: this.attributes.filter((II => !this.isBlockedAtEmission(II.node))).map((II => {
                  const {
                    attributes: RI
                  } = II;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof RI.style) {
                    const sI = JSON.stringify(II.styleDiff),
                      WI = JSON.stringify(II._unchangedStyles);
                    RI.style.length > sI.length && (sI + WI).split("var(").length === RI.style.split("var(").length && (RI.style = II.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [WI, QI] of Object.entries(RI))
                      if ("string" == typeof QI || null === QI) {
                        var sI;
                        RI[WI] = SR({
                          element: II.node,
                          name: WI,
                          value: QI,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (sI = this.generatedAttributes.get(II.node)) || void 0 === sI ? void 0 : sI.has(WI)
                        })
                      } return {
                    id: this.mirror.getId(II.node),
                    attributes: RI
                  }
                })).filter((II => !RI.has(II.id))).filter((II => this.mirror.has(II.id))),
                removes: this.removes,
                adds: II
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (gI.texts.length || gI.attributes.length || gI.removes.length || gI.adds.length) && this.mutationCb(gI)
            })), QR(this, "bufferBelongsToIframe", (II => this.doc === II.contentDocument)), QR(this, "genTextAreaValueMutation", (II => {
              let RI = this.attributeMap.get(II);
              RI || (RI = {
                node: II,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(RI), this.attributeMap.set(II, RI));
              const sI = Array.from(rI.childNodes(II), (II => rI.textContent(II) || "")).join("");
              RI.attributes.value = kR({
                element: II,
                maskInputOptions: this.maskInputOptions,
                tagName: II.tagName,
                type: pR(II),
                value: sI,
                maskInputFn: this.maskInputFn
              })
            })), QR(this, "processMutation", (II => {
              if (!bs(II.target, this.mirror, this.slimDOMOptions)) switch (II.type) {
                case "characterData": {
                  const RI = rI.textContent(II.target);
                  ks(II.target, this.blockClass, this.blockSelector, !1) || RI === II.oldValue || this.texts.push({
                    value: aR(II.target, this.maskTextClass, this.maskTextSelector, !0) && RI ? this.maskTextFn ? this.maskTextFn(RI, Es(II.target)) : RI.replace(/[\S]/g, "*") : RI,
                    node: II.target
                  });
                  break
                }
                case "attributes": {
                  var RI;
                  const WI = II.target,
                    QI = bR(WI.tagName),
                    TI = II.attributeName,
                    eI = null !== (RI = II.attributeNamespace) && void 0 !== RI ? RI : null;
                  let gI = function(II, RI, sI) {
                      if (!sI) return RI;
                      const WI = II.getAttributeNodeNS(sI, RI);
                      if (WI) return WI.name;
                      if ("http://www.w3.org/1999/xlink" === sI) return `xlink:${RI}`;
                      if ("http://www.w3.org/XML/1998/namespace" === sI) return `xml:${RI}`;
                      if ("http://www.w3.org/2000/xmlns/" === sI) return "xmlns" === RI ? RI : `xmlns:${RI}`;
                      const QI = II.lookupPrefix(sI);
                      return QI ? `${QI}:${RI}` : RI
                    }(WI, TI, eI),
                    MI = eI ? WI.getAttributeNS(eI, TI) : II.target.getAttribute(TI);
                  if ("value" === gI) {
                    const II = WI,
                      RI = pR(II);
                    MI = kR({
                      element: II,
                      maskInputOptions: this.maskInputOptions,
                      tagName: WI.tagName,
                      type: RI,
                      value: MI,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (ks(II.target, this.blockClass, this.blockSelector, !1) || MI === II.oldValue) return;
                  let OI = this.attributeMap.get(II.target);
                  const lI = "iframe" === QI && "src" === gI;
                  if (lI && !this.keepIframeSrcFn(MI) && WI.contentDocument) return;
                  if ("type" === gI && "input" === QI && "password" === (II.oldValue || "").toLowerCase() && WI.setAttribute("data-rr-is-password", "true"), !GR(QI, gI)) {
                    var sI;
                    OI || (OI = {
                      node: II.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(OI), this.attributeMap.set(II.target, OI));
                    const RI = UR(this.doc, QI, bR(gI), MI, WI, this.dataURLOptions);
                    if (lI && !this.keepIframeSrcFn(MI) && (gI = "rr_src"), OI.attributes[gI] = RI, null === (sI = this.generatedAttributes.get(II.target)) || void 0 === sI || sI.delete(gI), "style" === gI) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (II) {
                        this.unattachedDoc = this.doc
                      }
                      const RI = this.unattachedDoc.createElement("span"),
                        sI = WI.style;
                      II.oldValue && (RI.style.cssText = II.oldValue);
                      for (const II of Array.from(sI)) {
                        const WI = sI.getPropertyValue(II),
                          QI = sI.getPropertyPriority(II);
                        WI !== RI.style.getPropertyValue(II) || QI !== RI.style.getPropertyPriority(II) ? OI.styleDiff[II] = "" === QI ? WI : [WI, QI] : OI._unchangedStyles[II] = [WI, QI]
                      }
                      for (const II of Array.from(RI.style)) "" === sI.getPropertyValue(II) && (OI.styleDiff[II] = !1)
                    } else if ("open" === gI && "dialog" === QI) {
                      OI.attributes.rr_open_mode = WI.matches("dialog:modal") ? "modal" : "non-modal";
                      let RI = this.generatedAttributes.get(II.target);
                      RI || (RI = new Set, this.generatedAttributes.set(II.target, RI)), RI.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (ks(II.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === II.target.tagName) return void this.genTextAreaValueMutation(II.target);
                  II.addedNodes.forEach((RI => this.genAdds(RI, II.target))), II.removedNodes.forEach((RI => {
                    const sI = this.mirror.getId(RI),
                      WI = eR(II.target) ? this.mirror.getId(rI.host(II.target)) : this.mirror.getId(II.target);
                    ks(II.target, this.blockClass, this.blockSelector, !1) || bs(RI, this.mirror, this.slimDOMOptions) || ! function(II, RI) {
                      return -1 !== RI.getId(II)
                    }(RI, this.mirror) || (this.addedSet.has(RI) ? (is(this.addedSet, RI), this.droppedSet.add(RI)) : this.addedSet.has(II.target) && -1 === sI || xs(II.target, this.mirror) || (this.movedSet.has(RI) && this.movedMap[Cs(sI, WI)] ? is(this.movedSet, RI) : (this.removes.push({
                      parentId: WI,
                      id: sI,
                      isShadow: !(!eR(II.target) || !gR(II.target)) || void 0
                    }), function(II, RI) {
                      const sI = [II];
                      for (; sI.length;) {
                        const II = sI.pop();
                        RI.has(II) || (RI.add(II), rI.childNodes(II).forEach((II => sI.push(II))))
                      }
                    }(RI, this.removesSubTreeCache))), this.mapRemoves.add(RI))
                  }))
              }
            })), QR(this, "genAdds", ((II, RI) => {
              if (!this.processedNodeManager.inOtherBuffer(II, this)) {
                if (this.addedSet.has(II)) return this.addedSet.delete(II), void this.addedSet.add(II);
                if (!this.movedSet.has(II)) {
                  if (this.mirror.hasNode(II)) {
                    if (bs(II, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(II);
                    let sI = null;
                    RI && this.mirror.hasNode(RI) && (sI = this.mirror.getId(RI)), sI && -1 !== sI && (this.movedMap[Cs(this.mirror.getId(II), sI)] = !0)
                  } else this.addedSet.add(II), this.droppedSet.delete(II);
                  if (!ks(II, this.blockClass, this.blockSelector, !1)) {
                    if (II.nodeType === II.TEXT_NODE) return;
                    const RI = rI.childNodes(II);
                    for (let II = 0, sI = RI.length; sI > II; II++) {
                      const sI = RI[II];
                      sI && this.genAdds(sI)
                    }
                    if (vs(II)) {
                      const RI = rI.childNodes(rI.shadowRoot(II));
                      for (let sI = 0, WI = RI.length; WI > sI; sI++) {
                        const WI = RI[sI];
                        WI && (this.processedNodeManager.add(WI, this), this.genAdds(WI, II))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(II) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((RI => {
              this[RI] = II[RI]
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
            const RI = this.blockClass,
              sI = RI && "string" != typeof RI && (RI.global || RI.sticky) ? new RegExp(RI) : null;
            for (; II;) {
              if (sI && (sI.lastIndex = 0), ks(II, sI || RI, this.blockSelector, !0)) return !0;
              const WI = "getRootNode" in II ? rI.getRootNode(II) : null;
              II = (null == WI ? void 0 : WI.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? rI.host(WI) : null
            }
            return !1
          }
        };

      function is(II, RI) {
        const sI = [RI];
        for (; sI.length;) {
          const RI = sI.pop();
          if (II.delete(RI), RI.nodeType === RI.TEXT_NODE) continue;
          const WI = rI.childNodes(RI);
          for (let II = 0, QI = WI.length; QI > II; II++) {
            const RI = WI[II];
            RI && sI.push(RI)
          }
        }
      }

      function ms(II, RI, sI) {
        return 0 !== II.size && function(II, RI) {
          const sI = rI.parentNode(RI);
          return !!sI && II.has(sI)
        }(II, RI)
      }

      function Vs(II, RI) {
        if (0 === II.size) return !1;
        let sI = rI.parentNode(RI);
        for (; sI;) {
          if (II.has(sI)) return !0;
          sI = rI.parentNode(sI)
        }
        return !1
      }
      var Ds = function(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return Zs ? function() {
            try {
              return II(...arguments)
            } catch (II) {
              if (Zs && !0 === Zs(II, RI)) return;
              throw II
            }
          } : II
        },
        Bs = [];

      function ts(II) {
        try {
          if ("composedPath" in II) {
            const RI = II.composedPath();
            if (RI.length) return RI[0]
          } else if ("path" in II && II.path.length) return II.path[0]
        } catch (II) {}
        return II && II.target
      }

      function fs(II, RI) {
        const sI = new Fs;
        let WI;
        sI.init(II);
        try {
          WI = new(vI())(Ds(sI.processMutations.bind(sI)));
          const QI = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return II.attributeFilter && II.attributeFilter.length > 0 && (QI.attributeFilter = II.attributeFilter), WI.observe(RI, QI), Bs.push(sI), {
            observer: WI,
            buffer: sI
          }
        } catch (II) {
          try {
            null == WI || WI.disconnect(), sI.destroy(), sI.reset()
          } catch (II) {}
          throw II
        }
      }

      function Ys(II) {
        let {
          scrollCb: RI,
          doc: sI,
          mirror: WI,
          blockClass: QI,
          blockSelector: TI,
          sampling: eI
        } = II;
        const gI = new Map,
          MI = II => {
            const eI = ts(II);
            if (!eI || ks(eI, QI, TI, !0)) return;
            const MI = WI.getId(eI);
            let OI, lI;
            if (eI === sI && sI.defaultView) {
              const II = qs(sI.defaultView);
              OI = II.left, lI = II.top
            } else OI = eI.scrollLeft, lI = eI.scrollTop;
            const AI = `${OI},${lI}`;
            gI.get(MI) !== AI && (gI.set(MI, AI), RI({
              id: MI,
              x: OI,
              y: lI
            }))
          },
          OI = [Ts("scroll", Ds(As(Ds((II => MI(II))), eI.scroll || 100)), sI)];
        return "onscrollend" in sI && OI.push(Ts("scrollend", Ds(MI), sI)), () => OI.forEach((II => II()))
      }

      function Us(II, RI) {
        for (let sI = Bs.length - 1; sI >= 0; sI--) {
          const WI = Bs[sI];
          if (!WI) continue;
          let QI = WI.bufferBelongsToIframe(II);
          !QI && RI && RI.has(WI.bufferDoc()) && (QI = !0), QI && (WI.reset(), Bs.splice(sI, 1))
        }
      }
      var Gs = ["INPUT", "TEXTAREA", "SELECT"],
        us = new WeakMap;

      function Ns(II) {
        return function II(RI, sI) {
          if (hs("CSSGroupingRule") && RI.parentRule instanceof CSSGroupingRule || hs("CSSMediaRule") && RI.parentRule instanceof CSSMediaRule || hs("CSSSupportsRule") && RI.parentRule instanceof CSSSupportsRule || hs("CSSConditionRule") && RI.parentRule instanceof CSSConditionRule) {
            const WI = Array.from(RI.parentRule.cssRules).indexOf(RI);
            return sI.unshift(WI), II(RI.parentRule, sI)
          }
          if (RI.parentStyleSheet) {
            const II = Array.from(RI.parentStyleSheet.cssRules).indexOf(RI);
            sI.unshift(II)
          }
          return sI
        }(II, [])
      }

      function as(II, RI, sI) {
        let WI, QI;
        return II ? (II.ownerNode ? WI = RI.getId(II.ownerNode) : QI = sI.getId(II), {
          styleId: QI,
          id: WI
        }) : {}
      }

      function os(II, RI) {
        let {
          mirror: sI,
          stylesheetManager: WI
        } = II;
        var QI, TI;
        let eI = null;
        eI = sI.getId("#document" === RI.nodeName ? RI : rI.host(RI));
        const gI = "#document" === RI.nodeName ? null === (QI = RI.defaultView) || void 0 === QI ? void 0 : QI.Document : null === (TI = RI.ownerDocument) || void 0 === TI || null === (TI = TI.defaultView) || void 0 === TI ? void 0 : TI.ShadowRoot,
          MI = (null == gI ? void 0 : gI.prototype) ? Object.getOwnPropertyDescriptor(null == gI ? void 0 : gI.prototype, "adoptedStyleSheets") : void 0;
        return null !== eI && -1 !== eI && gI && MI ? (Object.defineProperty(RI, "adoptedStyleSheets", {
          configurable: MI.configurable,
          enumerable: MI.enumerable,
          get() {
            var II;
            return null === (II = MI.get) || void 0 === II ? void 0 : II.call(this)
          },
          set(II) {
            let RI;
            try {
              var sI;
              RI = null === (sI = MI.set) || void 0 === sI ? void 0 : sI.call(this, II)
            } catch (II) {
              if (II && "object" == typeof II && "NotAllowedError" === II.name) return;
              throw II
            }
            if (null !== eI && -1 !== eI) try {
              WI.adoptStyleSheets(II, eI)
            } catch (II) {}
            return RI
          }
        }), Ds((() => {
          Object.defineProperty(RI, "adoptedStyleSheets", {
            configurable: MI.configurable,
            enumerable: MI.enumerable,
            get: MI.get,
            set: MI.set
          })
        }))) : () => {}
      }
      var Ps = new Set;

      function ys(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const sI = II.doc.defaultView;
        if (!sI) return () => {};
        let QI, TI;
        ! function(II, RI) {
          const {
            mutationCb: sI,
            mousemoveCb: WI,
            mouseInteractionCb: QI,
            scrollCb: TI,
            viewportResizeCb: eI,
            inputCb: gI,
            mediaInteractionCb: MI,
            styleSheetRuleCb: OI,
            styleDeclarationCb: lI,
            canvasMutationCb: AI,
            fontCb: cI,
            selectionCb: zI,
            customElementCb: JI
          } = II;
          II.mutationCb = function() {
            RI.mutation && RI.mutation(...arguments), sI(...arguments)
          }, II.mousemoveCb = function() {
            RI.mousemove && RI.mousemove(...arguments), WI(...arguments)
          }, II.mouseInteractionCb = function() {
            RI.mouseInteraction && RI.mouseInteraction(...arguments), QI(...arguments)
          }, II.scrollCb = function() {
            RI.scroll && RI.scroll(...arguments), TI(...arguments)
          }, II.viewportResizeCb = function() {
            RI.viewportResize && RI.viewportResize(...arguments), eI(...arguments)
          }, II.inputCb = function() {
            RI.input && RI.input(...arguments), gI(...arguments)
          }, II.mediaInteractionCb = function() {
            RI.mediaInteaction && RI.mediaInteaction(...arguments), MI(...arguments)
          }, II.styleSheetRuleCb = function() {
            RI.styleSheetRule && RI.styleSheetRule(...arguments), OI(...arguments)
          }, II.styleDeclarationCb = function() {
            RI.styleDeclaration && RI.styleDeclaration(...arguments), lI(...arguments)
          }, II.canvasMutationCb = function() {
            RI.canvasMutation && RI.canvasMutation(...arguments), AI(...arguments)
          }, II.fontCb = function() {
            RI.font && RI.font(...arguments), cI(...arguments)
          }, II.selectionCb = function() {
            RI.selection && RI.selection(...arguments), zI(...arguments)
          }, II.customElementCb = function() {
            RI.customElement && RI.customElement(...arguments), JI(...arguments)
          }
        }(II, RI);
        const eI = [],
          gI = Ds((() => {
            try {
              if (TI) try {
                TI.destroy(), TI.reset()
              } finally {
                const II = Bs.indexOf(TI); - 1 !== II && Bs.splice(II, 1)
              }
              II.shadowDomManager.resetForDoc(II.doc), null == QI || QI.disconnect()
            } finally {
              Ms(eI)
            }
          })),
          AI = (II, RI) => {
            const sI = Ds((() => {
              try {
                return RI()
              } catch (RI) {
                throw Ps.add(II), RI
              }
            }))();
            "function" == typeof sI && eI.push(sI)
          };
        try {
          if (II.recordDOM && AI("mutation", (() => {
              const RI = fs(II, II.doc);
              QI = RI.observer, TI = RI.buffer
            })), AI("move", (() => function(II) {
              let {
                mousemoveCb: RI,
                sampling: sI,
                doc: WI,
                mirror: QI
              } = II;
              if (!1 === sI.mousemove) return () => {};
              const TI = "number" == typeof sI.mousemove ? sI.mousemove : 50,
                eI = "number" == typeof sI.mousemoveCallback ? sI.mousemoveCallback : 500;
              let gI, OI = [];
              const lI = As(Ds((II => {
                  const sI = Date.now() - gI;
                  RI(OI.map((II => (II.timeOffset -= sI, II))), II), OI = [], gI = null
                })), eI),
                AI = Ds(As(Ds((II => {
                  const RI = ts(II),
                    {
                      clientX: sI,
                      clientY: WI
                    } = Ss(II) ? II.changedTouches[0] : II;
                  gI || (gI = zs()), OI.push({
                    x: sI,
                    y: WI,
                    id: QI.getId(RI),
                    timeOffset: zs() - gI
                  }), lI("undefined" != typeof DragEvent && II instanceof DragEvent ? MI.Drag : II instanceof MouseEvent ? MI.MouseMove : MI.TouchMove)
                })), TI, {
                  trailing: !1
                })),
                cI = [Ts("mousemove", AI, WI), Ts("touchmove", AI, WI), Ts("drag", AI, WI)];
              return Ds((() => {
                cI.forEach((II => II()))
              }))
            }(II))), AI("mouseInteraction", (() => function(II) {
              let {
                mouseInteractionCb: RI,
                doc: sI,
                mirror: QI,
                blockClass: TI,
                blockSelector: eI,
                sampling: gI
              } = II;
              if (!1 === gI.mouseInteraction) return () => {};
              const MI = !0 === gI.mouseInteraction || void 0 === gI.mouseInteraction ? {} : gI.mouseInteraction,
                AI = [];
              let cI = null;
              return Object.keys(OI).filter((II => Number.isNaN(Number(II)) && !II.endsWith("_Departed") && !1 !== MI[II])).forEach((II => {
                let gI = bR(II);
                const MI = (II => sI => {
                  const gI = ts(sI);
                  if (ks(gI, TI, eI, !0)) return;
                  let MI = null,
                    AI = II;
                  if ("pointerType" in sI) {
                    switch (sI.pointerType) {
                      case "mouse":
                        MI = lI.Mouse;
                        break;
                      case "touch":
                        MI = lI.Touch;
                        break;
                      case "pen":
                        MI = lI.Pen
                    }
                    MI === lI.Touch && (OI[II] === OI.MouseDown ? AI = "TouchStart" : OI[II] === OI.MouseUp && (AI = "TouchEnd"))
                  } else Ss(sI) && (MI = lI.Touch);
                  null !== MI ? (cI = MI, (AI.startsWith("Touch") && MI === lI.Touch || AI.startsWith("Mouse") && MI === lI.Mouse) && (MI = null)) : OI[II] === OI.Click && (MI = cI, cI = null);
                  const zI = Ss(sI) ? sI.changedTouches[0] : sI;
                  if (!zI) return;
                  const JI = QI.getId(gI),
                    {
                      clientX: qI,
                      clientY: XI
                    } = zI;
                  Ds(RI)(WI({
                    type: OI[AI],
                    id: JI,
                    x: qI,
                    y: XI
                  }, null !== MI && {
                    pointerType: MI
                  }))
                })(II);
                if (window.PointerEvent) switch (OI[II]) {
                  case OI.MouseDown:
                  case OI.MouseUp:
                    gI = gI.replace("mouse", "pointer");
                    break;
                  case OI.TouchStart:
                  case OI.TouchEnd:
                    return
                }
                AI.push(Ts(gI, MI, sI))
              })), Ds((() => {
                AI.forEach((II => II()))
              }))
            }(II))), AI("scroll", (() => Ys(II))), AI("viewportResize", (() => function(II, RI) {
              let {
                viewportResizeCb: sI
              } = II, {
                win: WI
              } = RI, QI = -1, TI = -1;
              return Ts("resize", Ds(As(Ds((() => {
                const II = Xs(),
                  RI = ws();
                QI === II && TI === RI || (sI({
                  width: Number(RI),
                  height: Number(II)
                }), QI = II, TI = RI)
              })), 200)), WI)
            }(II, {
              win: sI
            }))), AI("input", (() => function(II) {
              let {
                inputCb: RI,
                doc: sI,
                mirror: QI,
                blockClass: TI,
                blockSelector: eI,
                ignoreClass: gI,
                ignoreSelector: MI,
                maskInputOptions: OI,
                maskInputFn: lI,
                sampling: AI,
                userTriggeredOnInput: cI
              } = II;

              function zI(II) {
                let RI = ts(II);
                const WI = II.isTrusted,
                  QI = sI.defaultView;
                if (RI && QI && !(RI instanceof QI.HTMLElement)) return;
                const AI = RI && RI.tagName;
                if (RI && "OPTION" === AI && (RI = rI.parentElement(RI)), !RI || !AI || 0 > Gs.indexOf(AI) || ks(RI, TI, eI, !0)) return;
                if (RI.classList.contains(gI) || MI && RI.matches(MI)) return;
                let zI = RI.value,
                  qI = !1;
                const XI = pR(RI) || "";
                "radio" === XI || "checkbox" === XI ? qI = RI.checked : (OI[AI.toLowerCase()] || OI[XI]) && (zI = kR({
                  element: RI,
                  maskInputOptions: OI,
                  tagName: AI,
                  type: XI,
                  value: zI,
                  maskInputFn: lI
                })), JI(RI, cI ? {
                  text: zI,
                  isChecked: qI,
                  userTriggered: WI
                } : {
                  text: zI,
                  isChecked: qI
                });
                const wI = RI.name;
                "radio" === XI && wI && qI && sI.querySelectorAll(`input[type="radio"][name="${wI}"]`).forEach((II => {
                  if (II !== RI) {
                    const RI = II.value;
                    JI(II, cI ? {
                      text: RI,
                      isChecked: !qI,
                      userTriggered: !1
                    } : {
                      text: RI,
                      isChecked: !qI
                    })
                  }
                }))
              }

              function JI(II, sI) {
                const TI = us.get(II);
                if (!TI || TI.text !== sI.text || TI.isChecked !== sI.isChecked) {
                  us.set(II, sI);
                  const TI = QI.getId(II);
                  Ds(RI)(WI(WI({}, sI), {}, {
                    id: TI
                  }))
                }
              }
              const qI = ("last" === AI.input ? ["change"] : ["input", "change"]).map((II => Ts(II, Ds(zI), sI))),
                XI = sI.defaultView;
              if (!XI) return () => {
                qI.forEach((II => II()))
              };
              const wI = XI.Object.getOwnPropertyDescriptor(XI.HTMLInputElement.prototype, "value");
              return wI && wI.set && qI.push(...[
                [XI.HTMLInputElement.prototype, "value"],
                [XI.HTMLInputElement.prototype, "checked"],
                [XI.HTMLSelectElement.prototype, "value"],
                [XI.HTMLTextAreaElement.prototype, "value"],
                [XI.HTMLSelectElement.prototype, "selectedIndex"],
                [XI.HTMLOptionElement.prototype, "selected"]
              ].map((II => cs(II[0], II[1], {
                set() {
                  Ds(zI)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, XI)))), Ds((() => {
                Ms(qI)
              }))
            }(II))), AI("mediaInteraction", (() => function(II) {
              let {
                mediaInteractionCb: RI,
                blockClass: sI,
                blockSelector: WI,
                mirror: QI,
                sampling: TI,
                doc: eI
              } = II;
              const gI = Ds((II => As(Ds((TI => {
                  const eI = ts(TI);
                  if (!eI || ks(eI, sI, WI, !0)) return;
                  const {
                    currentTime: gI,
                    volume: MI,
                    muted: OI,
                    playbackRate: lI,
                    loop: AI
                  } = eI;
                  RI({
                    type: II,
                    id: QI.getId(eI),
                    currentTime: gI,
                    volume: MI,
                    muted: OI,
                    playbackRate: lI,
                    loop: AI
                  })
                })), TI.media || 500))),
                MI = [Ts("play", gI(cI.Play), eI), Ts("pause", gI(cI.Pause), eI), Ts("seeked", gI(cI.Seeked), eI), Ts("volumechange", gI(cI.VolumeChange), eI), Ts("ratechange", gI(cI.RateChange), eI)];
              return Ds((() => {
                MI.forEach((II => II()))
              }))
            }(II))), II.recordDOM) {
            const RI = function(II) {
              const RI = new Map,
                sI = new Set;
              let WI = !0;
              const QI = II => {
                  if (WI) try {
                    II()
                  } catch (II) {}
                },
                TI = II => {
                  var sI;
                  const WI = RI.get(II);
                  if (WI) {
                    for (; null === (sI = WI[0]) || void 0 === sI ? void 0 : sI.ready;) {
                      const II = WI.shift();
                      (null == II ? void 0 : II.emit) && QI(II.emit)
                    }
                    0 === WI.length && RI.delete(II)
                  }
                };
              return {
                queueMutation(II, sI) {
                  if (!II) return void QI(sI);
                  const WI = RI.get(II);
                  WI ? (WI.push({
                    emit: sI,
                    ready: !0
                  }), TI(II)) : QI(sI)
                },
                queuePendingMutation(eI, gI, MI) {
                  if (!WI) return () => {};
                  let OI = RI.get(eI);
                  OI || (OI = [], RI.set(eI, OI));
                  const lI = {
                    emit: gI,
                    ready: !1
                  };
                  OI.push(lI);
                  let AI, cI = !1,
                    zI = !1;
                  const JI = () => {
                    cI || zI || (cI = !0, void 0 !== AI && sI.delete(AI), lI.ready = !0, lI.emit = void 0, TI(eI))
                  };
                  try {
                    AI = II.setTimeout(JI, 5e3), cI || zI ? II.clearTimeout(AI) : sI.add(AI)
                  } catch (II) {
                    JI()
                  }
                  return RI => {
                    !zI && WI && (zI = !0, void 0 !== AI && (II.clearTimeout(AI), sI.delete(AI)), cI ? RI && QI(MI) : (lI.ready = !0, RI || (lI.emit = void 0), TI(eI)))
                  }
                },
                reset() {
                  WI = !1, sI.forEach((RI => II.clearTimeout(RI))), sI.clear(), RI.clear()
                }
              }
            }(sI);
            eI.push(RI.reset), AI("styleSheet", (() => function(II, RI) {
              let {
                styleSheetRuleCb: sI,
                mirror: WI,
                stylesheetManager: QI
              } = II, {
                win: TI,
                mutationQueue: eI
              } = RI;
              if (!TI.CSSStyleSheet || !TI.CSSStyleSheet.prototype) return () => {};
              const gI = TI.CSSStyleSheet.prototype.insertRule;
              TI.CSSStyleSheet.prototype.insertRule = new Proxy(gI, {
                apply: Ds(((II, RI, TI) => {
                  const [gI] = TI, MI = II.apply(RI, TI);
                  QI.onCssomSheetMutation(RI);
                  const {
                    id: OI,
                    styleId: lI
                  } = as(RI, WI, QI.styleMirror);
                  return (OI && -1 !== OI || lI && -1 !== lI) && eI.queueMutation(RI, (() => sI({
                    id: OI,
                    styleId: lI,
                    adds: [{
                      rule: gI,
                      index: MI
                    }]
                  }))), MI
                }), "host")
              }), TI.CSSStyleSheet.prototype.addRule = function(II, RI) {
                let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return TI.CSSStyleSheet.prototype.insertRule.apply(this, [`${II} { ${RI} }`, sI])
              };
              const MI = TI.CSSStyleSheet.prototype.deleteRule;
              let OI, lI;
              TI.CSSStyleSheet.prototype.deleteRule = new Proxy(MI, {
                apply: Ds(((II, RI, TI) => {
                  const [gI] = TI, MI = II.apply(RI, TI);
                  QI.onCssomSheetMutation(RI);
                  const {
                    id: OI,
                    styleId: lI
                  } = as(RI, WI, QI.styleMirror);
                  return (OI && -1 !== OI || lI && -1 !== lI) && eI.queueMutation(RI, (() => sI({
                    id: OI,
                    styleId: lI,
                    removes: [{
                      index: gI
                    }]
                  }))), MI
                }), "host")
              }), TI.CSSStyleSheet.prototype.removeRule = function(II) {
                return TI.CSSStyleSheet.prototype.deleteRule.apply(this, [II])
              }, TI.CSSStyleSheet.prototype.replace && (OI = TI.CSSStyleSheet.prototype.replace, TI.CSSStyleSheet.prototype.replace = new Proxy(OI, {
                apply: Ds(((II, RI, TI) => {
                  const [gI] = TI, MI = II.apply(RI, TI);
                  try {
                    const II = null == MI ? void 0 : MI.then;
                    if (RI.ownerNode || !MI || "function" != typeof II) return MI;
                    QI.onCssomSheetMutation(RI);
                    const {
                      id: TI,
                      styleId: OI
                    } = as(RI, WI, QI.styleMirror);
                    if (!(TI && -1 !== TI || OI && -1 !== OI)) return MI;
                    const lI = eI.queuePendingMutation(RI, (() => sI({
                      id: TI,
                      styleId: OI,
                      replace: gI
                    })), (() => {
                      const II = AR(RI);
                      null !== II && sI({
                        id: TI,
                        styleId: OI,
                        replace: II
                      })
                    }));
                    try {
                      II.call(MI, (() => lI(!0)), (() => lI(!1)))
                    } catch (sI) {
                      lI(!1)
                    }
                  } catch (sI) {}
                  return MI
                }), "host")
              })), TI.CSSStyleSheet.prototype.replaceSync && (lI = TI.CSSStyleSheet.prototype.replaceSync, TI.CSSStyleSheet.prototype.replaceSync = new Proxy(lI, {
                apply: Ds(((II, RI, TI) => {
                  const [gI] = TI, MI = II.apply(RI, TI);
                  QI.onCssomSheetMutation(RI);
                  const {
                    id: OI,
                    styleId: lI
                  } = as(RI, WI, QI.styleMirror);
                  return (OI && -1 !== OI || lI && -1 !== lI) && eI.queueMutation(RI, (() => sI({
                    id: OI,
                    styleId: lI,
                    replaceSync: gI
                  }))), MI
                }), "host")
              }));
              const AI = {};
              IW("CSSGroupingRule") ? AI.CSSGroupingRule = TI.CSSGroupingRule : (IW("CSSMediaRule") && (AI.CSSMediaRule = TI.CSSMediaRule), IW("CSSConditionRule") && (AI.CSSConditionRule = TI.CSSConditionRule), IW("CSSSupportsRule") && (AI.CSSSupportsRule = TI.CSSSupportsRule));
              const cI = {};
              return Object.entries(AI).forEach((II => {
                let [RI, TI] = II;
                cI[RI] = {
                  insertRule: TI.prototype.insertRule,
                  deleteRule: TI.prototype.deleteRule
                }, TI.prototype.insertRule = new Proxy(cI[RI].insertRule, {
                  apply: Ds(((II, RI, TI) => {
                    const [gI] = TI, MI = II.apply(RI, TI);
                    QI.onCssomSheetMutation(RI.parentStyleSheet);
                    const {
                      id: OI,
                      styleId: lI
                    } = as(RI.parentStyleSheet, WI, QI.styleMirror);
                    if (RI.parentStyleSheet && (OI && -1 !== OI || lI && -1 !== lI)) {
                      const II = [...Ns(RI), MI];
                      eI.queueMutation(RI.parentStyleSheet, (() => sI({
                        id: OI,
                        styleId: lI,
                        adds: [{
                          rule: gI,
                          index: II
                        }]
                      })))
                    }
                    return MI
                  }), "host")
                }), TI.prototype.deleteRule = new Proxy(cI[RI].deleteRule, {
                  apply: Ds(((II, RI, TI) => {
                    const [gI] = TI, MI = II.apply(RI, TI);
                    QI.onCssomSheetMutation(RI.parentStyleSheet);
                    const {
                      id: OI,
                      styleId: lI
                    } = as(RI.parentStyleSheet, WI, QI.styleMirror);
                    if (RI.parentStyleSheet && (OI && -1 !== OI || lI && -1 !== lI)) {
                      const II = [...Ns(RI), gI];
                      eI.queueMutation(RI.parentStyleSheet, (() => sI({
                        id: OI,
                        styleId: lI,
                        removes: [{
                          index: II
                        }]
                      })))
                    }
                    return MI
                  }), "host")
                })
              })), Ds((() => {
                TI.CSSStyleSheet.prototype.insertRule = gI, TI.CSSStyleSheet.prototype.deleteRule = MI, OI && (TI.CSSStyleSheet.prototype.replace = OI), lI && (TI.CSSStyleSheet.prototype.replaceSync = lI), Object.entries(AI).forEach((II => {
                  let [RI, sI] = II;
                  sI.prototype.insertRule = cI[RI].insertRule, sI.prototype.deleteRule = cI[RI].deleteRule
                }))
              }))
            }(II, {
              win: sI,
              mutationQueue: RI
            }))), AI("adoptedStyleSheet", (() => os(II, II.doc))), AI("styleDeclaration", (() => function(II, RI) {
              let {
                styleDeclarationCb: sI,
                mirror: WI,
                ignoreCSSAttributes: QI,
                stylesheetManager: TI
              } = II, {
                win: eI,
                mutationQueue: gI
              } = RI;
              const MI = eI.CSSStyleDeclaration.prototype.setProperty;
              eI.CSSStyleDeclaration.prototype.setProperty = new Proxy(MI, {
                apply: Ds(((II, RI, eI) => {
                  var MI;
                  const [OI, lI, AI] = eI, cI = II.apply(RI, eI);
                  if (QI.has(OI)) return cI;
                  const zI = null === (MI = RI.parentRule) || void 0 === MI ? void 0 : MI.parentStyleSheet;
                  TI.onCssomSheetMutation(zI);
                  const {
                    id: JI,
                    styleId: qI
                  } = as(zI, WI, TI.styleMirror);
                  if (JI && -1 !== JI || qI && -1 !== qI) {
                    const II = Ns(RI.parentRule);
                    gI.queueMutation(zI, (() => sI({
                      id: JI,
                      styleId: qI,
                      set: {
                        property: OI,
                        value: lI,
                        priority: AI
                      },
                      index: II
                    })))
                  }
                  return cI
                }), "host")
              });
              const OI = eI.CSSStyleDeclaration.prototype.removeProperty;
              return eI.CSSStyleDeclaration.prototype.removeProperty = new Proxy(OI, {
                apply: Ds(((II, RI, eI) => {
                  var MI;
                  const [OI] = eI, lI = II.apply(RI, eI);
                  if (QI.has(OI)) return lI;
                  const AI = null === (MI = RI.parentRule) || void 0 === MI ? void 0 : MI.parentStyleSheet;
                  TI.onCssomSheetMutation(AI);
                  const {
                    id: cI,
                    styleId: zI
                  } = as(AI, WI, TI.styleMirror);
                  if (cI && -1 !== cI || zI && -1 !== zI) {
                    const II = Ns(RI.parentRule);
                    gI.queueMutation(AI, (() => sI({
                      id: cI,
                      styleId: zI,
                      remove: {
                        property: OI
                      },
                      index: II
                    })))
                  }
                  return lI
                }), "host")
              }), Ds((() => {
                eI.CSSStyleDeclaration.prototype.setProperty = MI, eI.CSSStyleDeclaration.prototype.removeProperty = OI
              }))
            }(II, {
              win: sI,
              mutationQueue: RI
            }))), II.collectFonts && AI("font", (() => function(II) {
              let {
                fontCb: RI,
                doc: sI
              } = II;
              const WI = sI.defaultView;
              if (!WI) return () => {};
              const QI = [],
                TI = new WeakMap,
                eI = WI.FontFace;
              WI.FontFace = function(II, RI, sI) {
                const WI = new eI(II, RI, sI);
                return TI.set(WI, {
                  family: II,
                  buffer: "string" != typeof RI,
                  descriptors: sI,
                  fontSource: "string" == typeof RI ? RI : JSON.stringify(Array.from(new Uint8Array(RI)))
                }), WI
              };
              const gI = KI(sI.fonts, "add", (function(II) {
                return function(sI) {
                  return setTimeout(Ds((() => {
                    const II = TI.get(sI);
                    II && (RI(II), TI.delete(sI))
                  })), 0), II.apply(this, [sI])
                }
              }));
              return QI.push((() => {
                WI.FontFace = eI
              })), QI.push(gI), Ds((() => {
                QI.forEach((II => II()))
              }))
            }(II)))
          }
          AI("selection", (() => function(II) {
            const {
              doc: RI,
              mirror: sI,
              blockClass: WI,
              blockSelector: QI,
              selectionCb: TI
            } = II;
            let eI = !0;
            const gI = Ds((() => {
              const II = RI.getSelection();
              if (!II || eI && (null == II ? void 0 : II.isCollapsed)) return;
              eI = II.isCollapsed || !1;
              const gI = [],
                MI = II.rangeCount || 0;
              for (let RI = 0; MI > RI; RI++) {
                const {
                  startContainer: TI,
                  startOffset: eI,
                  endContainer: MI,
                  endOffset: OI
                } = II.getRangeAt(RI);
                ks(TI, WI, QI, !0) || ks(MI, WI, QI, !0) || gI.push({
                  start: sI.getId(TI),
                  startOffset: eI,
                  end: sI.getId(MI),
                  endOffset: OI
                })
              }
              TI({
                AX: gI
              })
            }));
            return gI(), Ts("selectionchange", gI)
          }(II))), AI("customElement", (() => function(II) {
            let {
              doc: RI,
              customElementCb: sI
            } = II;
            const WI = RI.defaultView;
            return WI && WI.customElements ? KI(WI.customElements, "define", (function(II) {
              return function(RI, WI, QI) {
                try {
                  sI({
                    define: {
                      name: RI
                    }
                  })
                } catch (II) {
                  console.warn(`Custom element callback failed for ${RI}`)
                }
                return II.apply(this, [RI, WI, QI])
              }
            })) : () => {}
          }(II)));
          for (const RI of II.plugins) AI(`plugin:${RI.name}`, (() => RI.observer(RI.callback, sI, RI.options)))
        } catch (II) {
          try {
            gI()
          } catch (II) {}
          throw II
        }
        return gI
      }

      function hs(II) {
        return void 0 !== window[II]
      }

      function IW(II) {
        return Boolean(void 0 !== window[II] && window[II].prototype && "insertRule" in window[II].prototype && "deleteRule" in window[II].prototype)
      }
      var RW = class {
          constructor(II) {
            QR(this, "generateIdFn", void 0), QR(this, "iframeRemoteIdToLocalIdMap", new WeakMap), QR(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = II
          }
          getId(II, RI, sI, WI) {
            if (0 > RI) return RI;
            const QI = sI || this.getRemoteIdToLocalIdMap(II),
              TI = WI || this.getLocalIdToRemoteIdMap(II);
            let eI = QI.get(RI);
            return void 0 === eI && (eI = this.generateIdFn(), QI.set(RI, eI), TI.set(eI, RI)), eI
          }
          getIds(II, RI) {
            const sI = this.getRemoteIdToLocalIdMap(II),
              WI = this.getLocalIdToRemoteIdMap(II);
            return RI.map((RI => this.getId(II, RI, sI, WI)))
          }
          getRemoteId(II, RI, sI) {
            var WI;
            return "number" != typeof RI || 0 > RI ? RI : null !== (WI = (sI || this.getLocalIdToRemoteIdMap(II)).get(RI)) && void 0 !== WI ? WI : -1
          }
          getRemoteIds(II, RI) {
            const sI = this.getLocalIdToRemoteIdMap(II);
            return RI.map((RI => this.getRemoteId(II, RI, sI)))
          }
          reset(II) {
            if (!II) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(II), this.iframeLocalIdToRemoteIdMap.delete(II)
          }
          getRemoteIdToLocalIdMap(II) {
            let RI = this.iframeRemoteIdToLocalIdMap.get(II);
            return RI || (RI = new Map, this.iframeRemoteIdToLocalIdMap.set(II, RI)), RI
          }
          getLocalIdToRemoteIdMap(II) {
            let RI = this.iframeLocalIdToRemoteIdMap.get(II);
            return RI || (RI = new Map, this.iframeLocalIdToRemoteIdMap.set(II, RI)), RI
          }
        },
        sW = class {
          constructor(II) {
            QR(this, "iframes", new WeakMap), QR(this, "crossOriginIframeMap", new WeakMap), QR(this, "crossOriginIframeMirror", new RW(iR)), QR(this, "crossOriginIframeStyleMirror", void 0), QR(this, "crossOriginIframeRootIdMap", new WeakMap), QR(this, "mirror", void 0), QR(this, "mutationCb", void 0), QR(this, "wrappedEmit", void 0), QR(this, "loadListener", void 0), QR(this, "pageHideListener", void 0), QR(this, "stylesheetManager", void 0), QR(this, "recordCrossOriginIframes", void 0), QR(this, "messageHandler", void 0), QR(this, "nestedIframeListeners", new Map), QR(this, "attachedWindows", new WeakMap), QR(this, "attachedDocuments", new WeakMap), QR(this, "attachedIframes", new Map), QR(this, "loadListenerDisposers", new WeakMap), QR(this, "iframeElementsById", new Map), QR(this, "pageHideHandlers", new WeakMap), this.mutationCb = II.mutationCb, this.wrappedEmit = II.wrappedEmit, this.stylesheetManager = II.stylesheetManager, this.recordCrossOriginIframes = II.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new RW(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = II.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(II) {
            this.iframes.set(II, !0), II.contentWindow && this.crossOriginIframeMap.set(II.contentWindow, II)
          }
          registerLoadListenerDisposer(II, RI) {
            let sI = this.loadListenerDisposers.get(II);
            sI || (sI = new Set, this.loadListenerDisposers.set(II, sI)), sI.add(RI);
            const WI = this.mirror.getId(II); - 1 !== WI && this.iframeElementsById.set(WI, II)
          }
          getIframeElementById(II) {
            var RI, sI, WI;
            return null !== (RI = null !== (sI = null === (WI = this.attachedIframes.get(II)) || void 0 === WI ? void 0 : WI.element) && void 0 !== sI ? sI : this.iframeElementsById.get(II)) && void 0 !== RI ? RI : null
          }
          forgetIframeId(II) {
            this.attachedIframes.delete(II), this.iframeElementsById.delete(II)
          }
          disposeLoadListeners(II) {
            const RI = this.loadListenerDisposers.get(II);
            RI && (RI.forEach((II => gs(II))), this.loadListenerDisposers.delete(II))
          }
          removePageHideListener(II) {
            const RI = this.pageHideHandlers.get(II);
            RI && (RI.forEach((II => {
              let {
                win: RI,
                handler: sI
              } = II;
              es(RI, "pagehide", sI)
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
          trackIframeContent(II, RI) {
            const sI = this.mirror.getId(II);
            return this.attachedIframes.set(sI, {
              element: II,
              content: RI
            }), sI
          }
          attachIframe(II, RI) {
            var sI;
            const WI = this.trackIframeContent(II, RI);
            if (II.contentDocument) {
              let RI = this.attachedDocuments.get(II);
              RI || (RI = new Set, this.attachedDocuments.set(II, RI)), RI.add(II.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: WI,
                nextId: null,
                node: RI
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const QI = II.contentWindow;
            if (this.recordCrossOriginIframes && QI && !this.nestedIframeListeners.has(QI)) {
              const RI = this.handleMessage.bind(this);
              gs((() => {
                QI.addEventListener("message", RI), this.nestedIframeListeners.set(QI, RI);
                let sI = this.attachedWindows.get(II);
                sI || (sI = new Set, this.attachedWindows.set(II, sI)), sI.add(QI)
              }))
            }
            gs((() => {
              const RI = II.contentWindow;
              if (!RI) return;
              let sI = this.pageHideHandlers.get(II);
              if (sI)
                for (const II of sI)
                  if (II.win === RI) return;
              const WI = () => {
                var RI;
                null === (RI = this.pageHideListener) || void 0 === RI || RI.call(this, II), II.contentDocument && this.mirror.removeNodeFromMap(II.contentDocument)
              };
              RI.addEventListener("pagehide", WI), sI || (sI = new Set, this.pageHideHandlers.set(II, sI)), sI.add({
                win: RI,
                handler: WI
              })
            })), null === (sI = this.loadListener) || void 0 === sI || sI.call(this, II), II.contentDocument && II.contentDocument.adoptedStyleSheets && II.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(II.contentDocument.adoptedStyleSheets, this.mirror.getId(II.contentDocument))
          }
          handleMessage(II) {
            const RI = II;
            if ("rrweb" !== RI.data.type || RI.origin !== RI.data.origin) return;
            if (!II.source) return;
            const sI = this.crossOriginIframeMap.get(II.source);
            if (!sI) return;
            const WI = this.transformCrossOriginEvent(sI, RI.data.event);
            WI && this.wrappedEmit(WI, RI.data.isCheckout)
          }
          transformCrossOriginEvent(II, RI) {
            switch (RI.type) {
              case gI.FullSnapshot: {
                this.crossOriginIframeMirror.reset(II), this.crossOriginIframeStyleMirror.reset(II), this.replaceIdOnNode(RI.data.node, II);
                const sI = RI.data.node.id;
                return this.crossOriginIframeRootIdMap.set(II, sI), this.patchRootIdOnNode(RI.data.node, sI), this.trackIframeContent(II, RI.data.node), {
                  timestamp: RI.timestamp,
                  type: gI.IncrementalSnapshot,
                  data: {
                    source: MI.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(II),
                      nextId: null,
                      node: RI.data.node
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
                return RI;
              case gI.Custom:
                return this.replaceIds(RI.data.payload, II, ["id", "parentId", "previousId", "nextId"]), RI;
              case gI.IncrementalSnapshot:
                switch (RI.data.source) {
                  case MI.Mutation:
                    return RI.data.adds.forEach((RI => {
                      this.replaceIds(RI, II, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(RI.node, II);
                      const sI = this.crossOriginIframeRootIdMap.get(II);
                      sI && this.patchRootIdOnNode(RI.node, sI)
                    })), RI.data.removes.forEach((RI => {
                      this.replaceIds(RI, II, ["parentId", "id"])
                    })), RI.data.attributes.forEach((RI => {
                      this.replaceIds(RI, II, ["id"])
                    })), RI.data.texts.forEach((RI => {
                      this.replaceIds(RI, II, ["id"])
                    })), RI;
                  case MI.Drag:
                  case MI.TouchMove:
                  case MI.MouseMove:
                    return RI.data.positions.forEach((RI => {
                      this.replaceIds(RI, II, ["id"])
                    })), RI;
                  case MI.ViewportResize:
                    return !1;
                  case MI.MediaInteraction:
                  case MI.MouseInteraction:
                  case MI.Scroll:
                  case MI.CanvasMutation:
                  case MI.Input:
                    return this.replaceIds(RI.data, II, ["id"]), RI;
                  case MI.StyleSheetRule:
                  case MI.StyleDeclaration:
                    return this.replaceIds(RI.data, II, ["id"]), this.replaceStyleIds(RI.data, II, ["styleId"]), RI;
                  case MI.Font:
                    return RI;
                  case MI.Selection:
                    return RI.data.AX.forEach((RI => {
                      this.replaceIds(RI, II, ["start", "end"])
                    })), RI;
                  case MI.AdoptedStyleSheet:
                    var sI;
                    return this.replaceIds(RI.data, II, ["id"]), this.replaceStyleIds(RI.data, II, ["styleIds"]), null === (sI = RI.data.styles) || void 0 === sI || sI.forEach((RI => {
                      this.replaceStyleIds(RI, II, ["styleId"])
                    })), RI
                }
            }
            return !1
          }
          replace(II, RI, sI, WI) {
            for (const QI of WI)(Array.isArray(RI[QI]) || "number" == typeof RI[QI]) && (RI[QI] = Array.isArray(RI[QI]) ? II.getIds(sI, RI[QI]) : II.getId(sI, RI[QI]));
            return RI
          }
          replaceIds(II, RI, sI) {
            return this.replace(this.crossOriginIframeMirror, II, RI, sI)
          }
          replaceStyleIds(II, RI, sI) {
            return this.replace(this.crossOriginIframeStyleMirror, II, RI, sI)
          }
          replaceIdOnNode(II, RI) {
            this.replaceIds(II, RI, ["id", "rootId"]), "childNodes" in II && II.childNodes.forEach((II => {
              this.replaceIdOnNode(II, RI)
            }))
          }
          patchRootIdOnNode(II, RI) {
            II.type === zI.Document || II.rootId || (II.rootId = RI), "childNodes" in II && II.childNodes.forEach((II => {
              this.patchRootIdOnNode(II, RI)
            }))
          }
          removeIframeById(II) {
            const RI = this.attachedIframes.get(II),
              sI = (null == RI ? void 0 : RI.element) || this.iframeElementsById.get(II) || this.mirror.mTI(II);
            if (this.iframeElementsById.delete(II), sI) {
              const II = sI.contentWindow,
                RI = this.attachedWindows.get(sI);
              RI && (RI.forEach((II => {
                const RI = this.nestedIframeListeners.get(II);
                RI && (es(II, "message", RI), this.nestedIframeListeners.delete(II)), this.crossOriginIframeMap.delete(II)
              })), this.attachedWindows.delete(sI)), II && this.nestedIframeListeners.has(II) && (es(II, "message", this.nestedIframeListeners.get(II)), this.nestedIframeListeners.delete(II)), II && this.crossOriginIframeMap.delete(II), this.iframes.delete(sI), this.disposeLoadListeners(sI), this.removePageHideListener(sI);
              const WI = this.attachedDocuments.get(sI);
              WI && (WI.forEach((II => {
                gs((() => this.mirror.removeNodeFromMap(II)))
              })), gs((() => Us(sI, WI))), this.attachedDocuments.delete(sI))
            }
            RI && this.attachedIframes.delete(II)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const II = [];
            this.attachedIframes.forEach(((RI, sI) => {
              this.mirror.has(sI) || II.push(sI)
            })), II.forEach((II => this.removeIframeById(II)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((II, RI) => {
              let {
                content: sI
              } = II;
              this.mirror.has(RI) ? this.mutationCb({
                adds: [{
                  parentId: RI,
                  nextId: null,
                  node: sI
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(RI)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && es(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((II, RI) => {
              es(RI, "message", II)
            })), this.nestedIframeListeners.clear();
            const II = new Set;
            this.iframeElementsById.forEach((RI => II.add(RI))), this.attachedIframes.forEach((RI => {
              let {
                element: sI
              } = RI;
              return II.add(sI)
            })), II.forEach((II => {
              this.disposeLoadListeners(II), this.removePageHideListener(II)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        WW = class {
          constructor(II) {
            QR(this, "shadowDoms", new WeakSet), QR(this, "mutationCb", void 0), QR(this, "scrollCb", void 0), QR(this, "bypassOptions", void 0), QR(this, "mirror", void 0), QR(this, "restoreHandlers", []), this.mutationCb = II.mutationCb, this.scrollCb = II.scrollCb, this.bypassOptions = II.bypassOptions, this.mirror = II.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(II, RI) {
            var sI, QI;
            if (!gR(II)) return;
            if (this.shadowDoms.has(II)) return;
            this.shadowDoms.add(II);
            const TI = null !== (sI = null === (QI = rI.host(II)) || void 0 === QI ? void 0 : QI.ownerDocument) && void 0 !== sI ? sI : RI,
              {
                observer: eI,
                buffer: gI
              } = fs(WI(WI({}, this.bypassOptions), {}, {
                doc: TI,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), II);
            this.restoreHandlers.push({
              doc: TI,
              handler() {
                eI.disconnect(), gI.destroy(), gI.releaseCanvasManager();
                const II = Bs.indexOf(gI); - 1 !== II && Bs.splice(II, 1)
              }
            }), this.restoreHandlers.push({
              doc: TI,
              handler: Ys(WI(WI({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: II,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              II.adoptedStyleSheets && II.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(II.adoptedStyleSheets, this.mirror.getId(rI.host(II))), this.restoreHandlers.push({
                doc: TI,
                handler: os({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, II)
              })
            }), 0)
          }
          observeAttachShadow(II) {
            gs((() => {
              const RI = II.contentWindow,
                sI = II.contentDocument;
              RI && sI && this.patchAttachShadow(RI.Element, sI)
            }))
          }
          patchAttachShadow(II, RI) {
            const sI = this;
            this.restoreHandlers.push({
              doc: RI,
              handler: KI(II.prototype, "attachShadow", (function(II) {
                return function(WI) {
                  const QI = II.call(this, WI),
                    TI = rI.shadowRoot(this);
                  return TI && ds(this) && sI.addShadowRoot(TI, RI), QI
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((II => {
              let {
                handler: RI
              } = II;
              try {
                RI()
              } catch (RI) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(II) {
            const RI = [];
            for (const sI of this.restoreHandlers)
              if (sI.doc === II) try {
                sI.handler()
              } catch (II) {} else RI.push(sI);
            this.restoreHandlers = RI
          }
        },
        QW = "skip-frame";

      function TW(II) {
        if ("object" != typeof II || null === II) return !1;
        const {
          x: RI,
          y: sI,
          width: WI,
          height: QI
        } = II;
        return Number.isFinite(RI) && Number.isFinite(sI) && Number.isFinite(WI) && Number.isFinite(QI) && WI >= 0 && QI >= 0
      }
      for (var eW = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", gW = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), MW = 0; 64 > MW; MW++) gW[eW.charCodeAt(MW)] = MW;
      var OW = function(II) {
          var RI, sI = new Uint8Array(II),
            WI = sI.length,
            QI = "";
          for (RI = 0; WI > RI; RI += 3) QI += eW[sI[RI] >> 2], QI += eW[(3 & sI[RI]) << 4 | sI[RI + 1] >> 4], QI += eW[(15 & sI[RI + 1]) << 2 | sI[RI + 2] >> 6], QI += eW[63 & sI[RI + 2]];
          return WI % 3 == 2 ? QI = QI.substring(0, QI.length - 1) + "=" : WI % 3 == 1 && (QI = QI.substring(0, QI.length - 2) + "=="), QI
        },
        lW = !1,
        AW = new Map,
        cW = (II, RI, sI) => {
          if (!II || !qW(II, RI) && "object" != typeof II) return;
          const WI = function(II, RI) {
            let sI = AW.get(II);
            return sI || (sI = new Map, AW.set(II, sI)), sI.has(RI) || sI.set(RI, []), sI.get(RI)
          }(sI, II.constructor.name);
          let QI = WI.indexOf(II);
          return -1 === QI && (QI = WI.length, WI.push(II)), QI
        };

      function zW(II, RI, sI, WI) {
        if (II instanceof Array) return II.map((II => zW(II, RI, sI, WI)));
        if (null === II) return II;
        if (II instanceof Float32Array || II instanceof Float64Array || II instanceof Int32Array || II instanceof Uint32Array || II instanceof Uint8Array || II instanceof Uint16Array || II instanceof Int16Array || II instanceof Int8Array || II instanceof Uint8ClampedArray) return {
          rr_type: II.constructor.name,
          args: [Object.values(II)]
        };
        if (II instanceof ArrayBuffer) return {
          rr_type: II.constructor.name,
          base64: OW(II)
        };
        if (II instanceof DataView) return {
          rr_type: II.constructor.name,
          args: [zW(II.buffer, RI, sI, WI), II.byteOffset, II.byteLength]
        };
        if (II instanceof HTMLImageElement) {
          const RI = II.constructor.name,
            {
              src: sI
            } = II;
          return {
            rr_type: RI,
            src: sI
          }
        }
        if (II instanceof HTMLCanvasElement) {
          const RI = "HTMLImageElement";
          let sI;
          try {
            sI = II.toDataURL(WI.type, WI.quality)
          } catch (II) {
            throw function(II) {
              "SecurityError" === (null == II ? void 0 : II.name) ? lW || (lW = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", II)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", II)
            }(II), II
          }
          return {
            rr_type: RI,
            src: sI
          }
        }
        return II instanceof ImageData ? {
          rr_type: II.constructor.name,
          args: [zW(II.data, RI, sI, WI), II.width, II.height]
        } : qW(II, RI) || "object" == typeof II ? {
          rr_type: II.constructor.name,
          index: cW(II, RI, sI)
        } : II
      }
      var JW = (II, RI, sI, WI) => II.map((II => zW(II, RI, sI, WI))),
        qW = (II, RI) => {
          const sI = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((II => "function" == typeof RI[II]));
          return Boolean(sI.find((sI => II instanceof RI[sI])))
        },
        XW = ["webgl", "webgl2"];

      function wW(II) {
        return "nodeType" in II
      }

      function EW(II, RI, sI, QI) {
        const TI = [];
        try {
          if (QI) {
            const QI = function(II, RI, sI) {
              const QI = II.GPUCanvasContext;
              if ((null == QI ? void 0 : QI.prototype) && "function" == typeof QI.prototype.configure) return KI(QI.prototype, "configure", (function(QI) {
                return function(TI) {
                  const eI = function(II) {
                    const {
                      canvas: RI
                    } = II;
                    return RI && "object" == typeof RI ? RI : null
                  }(this);
                  if (!eI || wW(eI) && ks(eI, RI, sI, !0)) return QI.call(this, TI);
                  wW(eI) && !("__context" in eI) && (eI.__context = "webgpu");
                  const gI = function(II) {
                    const RI = II.GPUTextureUsage;
                    return RI ? RI.COPY_SRC | RI.RENDER_ATTACHMENT : null
                  }(II);
                  return QI.call(this, null !== gI && TI ? WI(WI({}, TI), {}, {
                    usage: "number" == typeof TI.usage ? TI.usage | gI : gI
                  }) : TI)
                }
              }))
            }(II, RI, sI);
            QI && TI.push(QI)
          }
          const eI = KI(II.HTMLCanvasElement.prototype, "getContext", (function(II) {
            return function(WI) {
              const TI = function(II) {
                return "experimental-webgl" === II ? "webgl" : II
              }(WI);
              for (var eI = arguments.length, gI = new Array(eI > 1 ? eI - 1 : 0), MI = 1; MI < eI; MI++) gI[MI - 1] = arguments[MI];
              if (!ks(this, RI, sI, !0) && ("__context" in this || (this.__context = TI), QI && XW.includes(TI)))
                if (gI[0] && "object" == typeof gI[0]) {
                  const II = gI[0];
                  II.preserveDrawingBuffer || (II.preserveDrawingBuffer = !0)
                } else gI.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return II.apply(this, [WI, ...gI])
            }
          }));
          TI.push(eI)
        } catch (II) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          TI.forEach((II => II()))
        }
      }

      function kW(II, RI, sI, WI, QI, TI, eI) {
        const gI = [],
          MI = Object.getOwnPropertyNames(II);
        for (const OI of MI)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(OI)) try {
            if ("function" != typeof II[OI]) continue;
            const MI = KI(II, OI, (function(II) {
              return function() {
                for (var gI = arguments.length, MI = new Array(gI), lI = 0; lI < gI; lI++) MI[lI] = arguments[lI];
                const AI = II.apply(this, MI);
                if (cW(AI, TI, this), this.canvas && "tagName" in this.canvas && !ks(this.canvas, WI, QI, !0)) {
                  let WI;
                  try {
                    WI = JW(MI, TI, this, eI)
                  } catch (II) {}
                  WI && sI(this.canvas, {
                    type: RI,
                    property: OI,
                    args: WI
                  })
                }
                return AI
              }
            }));
            gI.push(MI)
          } catch (TI) {
            const eI = cs(II, OI, {
              set(II) {
                this.canvas && "tagName" in this.canvas && !ks(this.canvas, WI, QI, !0) && sI(this.canvas, {
                  type: RI,
                  property: OI,
                  args: [II],
                  setter: !0
                })
              }
            });
            gI.push(eI)
          }
        return gI
      }
      var bW = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        xW = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", bW], {
          type: "text/javascript;charset=utf-8"
        });

      function SW(II) {
        let RI;
        try {
          if (RI = xW && (self.URL || self.webkitURL).createObjectURL(xW), !RI) throw "";
          const sI = new Worker(RI, {
            name: null == II ? void 0 : II.name
          });
          return sI.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(RI)
          })), sI
        } catch (RI) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(bW), {
            name: null == II ? void 0 : II.name
          })
        }
      }
      var HW = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function pW(II) {
        for (var RI = arguments.length, sI = new Array(RI > 1 ? RI - 1 : 0), WI = 1; WI < RI; WI++) sI[WI - 1] = arguments[WI];
        console.warn(`[replay] canvas capture: ${II}`, ...sI)
      }
      var vW, KW, rW, dW = class {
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
            QR(this, "pendingCanvasMutations", new Map), QR(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), QR(this, "mirror", void 0), QR(this, "mutationCb", void 0), QR(this, "resetObservers", void 0), QR(this, "frozen", !1), QR(this, "locked", !1), QR(this, "rafIdTimestamp", null), QR(this, "rafIdFlush", null), QR(this, "refCount", 0), QR(this, "torndown", !1), QR(this, "resetFrameDedup", null), QR(this, "processMutation", ((II, RI) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(II) || this.pendingCanvasMutations.set(II, []), this.pendingCanvasMutations.get(II).push(RI)
            }));
            const {
              sampling: RI = "all",
              win: sI,
              blockClass: WI,
              blockSelector: QI,
              recordCanvas: TI,
              dataURLOptions: eI,
              resolutionScale: gI,
              canvasMasking: MI
            } = II;
            this.mutationCb = II.mutationCb, this.mirror = II.mirror, TI && "all" === RI && this.initCanvasMutationObserver(sI, WI, QI, eI), TI && "number" == typeof RI && this.initCanvasFPSObserver(RI, sI, WI, QI, {
              dataURLOptions: eI,
              resolutionScale: gI,
              canvasMasking: MI
            })
          }
          initCanvasFPSObserver(II, RI, sI, WI, QI) {
            var eI = this;
            if (!("OffscreenCanvas" in RI)) return void pW("disabled because this browser does not support OffscreenCanvas");
            const gI = "number" == typeof QI.resolutionScale && Number.isFinite(QI.resolutionScale) ? Math.min(1, Math.max(.1, QI.resolutionScale)) : 1,
              MI = EW(RI, sI, WI, !0),
              OI = new Map;
            let lI;
            try {
              lI = new SW
            } catch (II) {
              return pW(`disabled because the encode worker did not start. ${HW}`, II), void MI()
            }
            let cI = !1;
            lI.onerror = II => {
              var RI;
              cI = !0, pW(`stopped because the encode worker failed. ${HW}`, II), cancelAnimationFrame(XI), null === (RI = lI.terminate) || void 0 === RI || RI.call(lI), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              lI.postMessage({
                resetFrameDedup: !0
              })
            }, lI.onmessage = II => {
              const {
                id: RI
              } = II.data;
              if (OI.set(RI, !1), !("base64" in II.data)) return;
              const {
                base64: sI,
                type: WI,
                displayWidth: QI,
                displayHeight: TI
              } = II.data;
              this.mutationCb({
                id: RI,
                type: AI["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, QI, TI]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: sI
                      }],
                      type: WI
                    }]
                  }, 0, 0, QI, TI]
                }],
                displayWidth: QI,
                displayHeight: TI
              })
            };
            let zI = !1,
              JI = !1;
            const qI = 1e3 / II;
            let XI, wI = 0;
            const EI = II => {
              var MI;
              cI || (wI && qI > II - wI || (wI = II, (() => {
                const II = [],
                  QI = RI => {
                    try {
                      RI.querySelectorAll("canvas").forEach((RI => {
                        ks(RI, sI, WI, !0) || II.push(RI)
                      })), RI.querySelectorAll("*").forEach((II => {
                        II.shadowRoot && QI(II.shadowRoot)
                      }))
                    } catch (II) {}
                  };
                return QI(RI.document), II
              })().forEach((MI = TI((function*(II) {
                const RI = eI.mirror.getId(II);
                if (-1 !== RI && !OI.get(RI) && 0 !== II.width && 0 !== II.height) {
                  OI.set(RI, !0);
                  try {
                    if (["webgl", "webgl2"].includes(II.__context)) {
                      var sI, WI;
                      const QI = II.getContext(II.__context);
                      if (null == QI || null === (sI = QI.isContextLost) || void 0 === sI ? void 0 : sI.call(QI)) return void OI.set(RI, !1);
                      !1 === (null == QI || null === (WI = QI.getContextAttributes()) || void 0 === WI ? void 0 : WI.preserveDrawingBuffer) && QI.clear(QI.COLOR_BUFFER_BIT)
                    }
                    const TI = II.clientWidth || II.width,
                      eI = II.clientHeight || II.height,
                      MI = Math.max(1, Math.round(TI * gI)),
                      AI = Math.max(1, Math.round(eI * gI)),
                      cI = function(II, RI, sI, WI, QI, TI) {
                        if (!II || "function" != typeof II.regionsFn) return;
                        let eI;
                        try {
                          eI = II.regionsFn(RI)
                        } catch (II) {
                          return QW
                        }
                        if (void 0 === eI) return;
                        if (!Array.isArray(eI) || !eI.every(TW)) return QW;
                        const gI = sI / QI,
                          MI = WI / TI;
                        return eI.filter((II => II.width > 0 && II.height > 0)).map((II => {
                          const RI = Math.floor(II.x * gI),
                            sI = Math.floor(II.y * MI);
                          return {
                            x: RI,
                            y: sI,
                            width: Math.ceil((II.x + II.width) * gI) - RI,
                            height: Math.ceil((II.y + II.height) * MI) - sI
                          }
                        }))
                      }(QI.canvasMasking, II, MI, AI, TI, eI);
                    if ("skip-frame" === cI) return zI || (zI = !0, pW("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void OI.set(RI, !1);
                    const JI = yield createImageBitmap(II, 1 > gI ? {
                      resizeWidth: MI,
                      resizeHeight: AI,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: MI,
                      resizeHeight: AI
                    });
                    lI.postMessage({
                      id: RI,
                      bitmap: JI,
                      width: MI,
                      height: AI,
                      displayWidth: TI,
                      displayHeight: eI,
                      dataURLOptions: QI.dataURLOptions,
                      maskRegions: cI
                    }, [JI])
                  } catch (II) {
                    JI || (JI = !0, pW("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", II)), OI.set(RI, !1)
                  }
                }
              })), function(II) {
                return MI.apply(this, arguments)
              }))), XI = requestAnimationFrame(EI))
            };
            XI = requestAnimationFrame(EI), this.resetObservers = () => {
              var II;
              MI(), cancelAnimationFrame(XI), null === (II = lI.terminate) || void 0 === II || II.call(lI), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(II, RI, sI, WI) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const QI = EW(II, RI, sI, !1),
              TI = function(II, RI, sI, WI, QI) {
                const TI = [],
                  eI = Object.getOwnPropertyNames(RI.CanvasRenderingContext2D.prototype);
                for (const gI of eI) try {
                  if ("function" != typeof RI.CanvasRenderingContext2D.prototype[gI]) continue;
                  const eI = KI(RI.CanvasRenderingContext2D.prototype, gI, (function(TI) {
                    return function() {
                      for (var eI = arguments.length, MI = new Array(eI), OI = 0; OI < eI; OI++) MI[OI] = arguments[OI];
                      return ks(this.canvas, sI, WI, !0) || setTimeout((() => {
                        let sI;
                        try {
                          sI = JW(MI, RI, this, QI)
                        } catch (II) {
                          return
                        }
                        II(this.canvas, {
                          type: AI["2D"],
                          property: gI,
                          args: sI
                        })
                      }), 0), TI.apply(this, MI)
                    }
                  }));
                  TI.push(eI)
                } catch (QI) {
                  const eI = cs(RI.CanvasRenderingContext2D.prototype, gI, {
                    set(RI) {
                      ks(this.canvas, sI, WI, !0) || II(this.canvas, {
                        type: AI["2D"],
                        property: gI,
                        args: [RI],
                        setter: !0
                      })
                    }
                  });
                  TI.push(eI)
                }
                return () => {
                  TI.forEach((II => II()))
                }
              }(this.processMutation.bind(this), II, RI, sI, WI),
              eI = function(II, RI, sI, WI, QI) {
                const TI = [];
                return void 0 !== RI.WebGLRenderingContext && TI.push(...kW(RI.WebGLRenderingContext.prototype, AI.WebGL, II, sI, WI, RI, QI)), void 0 !== RI.WebGL2RenderingContext && TI.push(...kW(RI.WebGL2RenderingContext.prototype, AI.WebGL2, II, sI, WI, RI, QI)), () => {
                  TI.forEach((II => II()))
                }
              }(this.processMutation.bind(this), II, RI, sI, WI);
            this.resetObservers = () => {
              QI(), TI(), eI()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const II = RI => {
              this.rafStamps.latestId = RI, this.rafIdTimestamp = requestAnimationFrame(II)
            };
            this.rafIdTimestamp = requestAnimationFrame(II)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((II, RI) => {
              const sI = this.mirror.getId(RI);
              this.flushPendingCanvasMutationFor(RI, sI)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(II, RI) {
            if (this.frozen || this.locked) return;
            const sI = this.pendingCanvasMutations.get(II);
            if (!sI || -1 === RI) return;
            const WI = sI.map((II => function(II, RI) {
                if (null == II) return {};
                var sI, WI, QI = function(II, RI) {
                  if (null == II) return {};
                  var sI = {};
                  for (var WI in II)
                    if ({}.hasOwnProperty.call(II, WI)) {
                      if (RI.includes(WI)) continue;
                      sI[WI] = II[WI]
                    } return sI
                }(II, RI);
                if (Object.getOwnPropertySymbols) {
                  var TI = Object.getOwnPropertySymbols(II);
                  for (WI = 0; TI.length > WI; WI++) RI.includes(sI = TI[WI]) || {}.propertyIsEnumerable.call(II, sI) && (QI[sI] = II[sI])
                }
                return QI
              }(II, eI))),
              {
                type: QI
              } = sI[0];
            this.mutationCb({
              id: RI,
              type: QI,
              commands: WI
            }), this.pendingCanvasMutations.delete(II)
          }
        },
        jW = class {
          constructor(II) {
            var RI;
            QR(this, "trackedLinkElements", new WeakSet), QR(this, "pendingDeferredSheets", new Set), QR(this, "mutationCb", void 0), QR(this, "adoptedStyleSheetCb", void 0), QR(this, "maskAllElementAttributes", void 0), QR(this, "maskAttributeFn", void 0), QR(this, "styleMirror", new Ks), this.mutationCb = II.mutationCb, this.adoptedStyleSheetCb = II.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (RI = II.maskAllElementAttributes) && void 0 !== RI && RI, this.maskAttributeFn = II.maskAttributeFn
          }
          attachLinkElement(II, RI) {
            "_cssText" in RI.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: RI.id,
                attributes: RI.attributes
              }]
            }), this.trackLinkElement(II)
          }
          beginDeferredLinkInlining(II, RI) {
            if (-1 === RI || !II.isConnected) return null;
            let sI = null,
              WI = null;
            try {
              WI = II.sheet, WI && (sI = function(II) {
                const RI = [];
                let sI = !1,
                  WI = null;
                const QI = new Map;

                function TI(II) {
                  const QI = RI.pop();
                  if ("group" === QI.kind) {
                    if (null === II) {
                      for (; RI.length > 0 && "group" === RI[RI.length - 1].kind;) RI.pop();
                      return void TI(null)
                    }
                    const sI = RI[RI.length - 1];
                    return sI.parts.push(II), void(sI.index += 1)
                  }
                  if (!QI.importRule) return sI = !0, void(WI = II);
                  eI(RI[RI.length - 1], QI.importRule, II)
                }

                function eI(II, RI, sI) {
                  try {
                    let QI;
                    try {
                      QI = sI || OR(RI)
                    } catch (II) {
                      QI = RI.cssText
                    }
                    try {
                      var WI;
                      QI && (null === (WI = RI.styleSheet) || void 0 === WI ? void 0 : WI.href) && (QI = jR(QI, RI.styleSheet.href))
                    } catch (II) {}
                    QI && II.parts.push(QI), II.index += 1
                  } catch (II) {
                    TI(null)
                  }
                }

                function gI(II) {
                  const sI = II.rules[II.index];
                  if ("sheet" === II.kind && JR(sI)) {
                    const WI = QI.get(sI);
                    return null === WI ? (II.parts.push(sI.cssText), void(II.index += 1)) : WI ? void RI.push({
                      kind: "sheet",
                      sheet: WI.sheet,
                      rules: WI.rules,
                      sheetHref: WI.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: sI
                    }) : void eI(II, sI, null)
                  }
                  if (function(II, sI) {
                      try {
                        const WI = function(II) {
                          const RI = II;
                          if (!RI.cssRules || 0 === RI.cssRules.length) return null;
                          if (RI.media && "string" == typeof RI.media.mediaText) return `@media ${RI.media.mediaText} {`;
                          if (qR(II)) {
                            if ("number" == typeof RI.type && 1 !== RI.type) return null;
                            const sI = RI.style ? RI.style.cssText : "";
                            return `${II.selectorText} {${sI?" "+sI:""}`
                          }
                          if ("containerName" in RI) return "string" != typeof RI.containerQuery || RI.containerName && !XR.test(RI.containerName) ? null : `@container ${RI.containerName?`${RI.containerName} `:""}${RI.containerQuery} {`;
                          if ("string" == typeof RI.conditionText) {
                            let WI = "";
                            try {
                              var sI;
                              WI = (null === (sI = II.constructor) || void 0 === sI ? void 0 : sI.name) || ""
                            } catch (II) {
                              return null
                            }
                            return "" === WI || "Object" === WI || "CSSSupportsRule" === WI ? `@supports ${RI.conditionText} {` : null
                          }
                          return "string" == typeof RI.name ? "keyText" in RI.cssRules[0] ? XR.test(RI.name) ? `@keyframes ${RI.name} {` : null : "" === RI.name ? "@layer {" : wR.test(RI.name) ? `@layer ${RI.name} {` : null : null
                        }(II);
                        if (null === WI) return !1;
                        const QI = sI.sheetHref;
                        return RI.push({
                          kind: "group",
                          rules: Array.from(II.cssRules),
                          sheetHref: QI,
                          index: 0,
                          parts: [],
                          prelude: QI ? jR(WI, QI) : WI,
                          fixColons: "sheet" === sI.kind && qR(II) && II.selectorText.includes(":")
                        }), !0
                      } catch (II) {
                        return !1
                      }
                    }(sI, II)) return;
                  let WI = sI.cssText;
                  "sheet" === II.kind && qR(sI) && sI.selectorText.includes(":") && (WI = zR(WI)), II.parts.push(II.sheetHref ? jR(WI, II.sheetHref) : WI), II.index += 1
                }
                return function(II) {
                  try {
                    const sI = II.rules || II.cssRules;
                    if (!sI) return !1;
                    oI(sI);
                    let WI = II.href;
                    !WI && II.ownerNode && (WI = II.ownerNode.baseURI);
                    const TI = Array.from(sI);
                    return RI.push({
                        kind: "sheet",
                        sheet: II,
                        rules: TI,
                        sheetHref: WI,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(II, RI) {
                        const sI = [{
                          sheet: RI,
                          rules: II,
                          index: 0
                        }];
                        for (; sI.length > 0;) {
                          const RI = sI[sI.length - 1];
                          if (RI.index >= RI.rules.length) {
                            sI.pop();
                            continue
                          }
                          const WI = RI.rules[RI.index];
                          if (RI.index += 1, !JR(WI) || QI.has(WI)) continue;
                          let TI = null;
                          try {
                            TI = WI.styleSheet
                          } catch (II) {
                            QI.set(WI, null);
                            continue
                          }
                          if (TI && !sI.some((II => II.sheet === TI))) try {
                            const II = TI.rules || TI.cssRules;
                            if (!II) continue;
                            oI(II);
                            let RI = TI.href;
                            !RI && TI.ownerNode && (RI = TI.ownerNode.baseURI);
                            const eI = Array.from(II);
                            QI.set(WI, {
                              sheet: TI,
                              rules: eI,
                              sheetHref: RI
                            }), sI.push({
                              sheet: TI,
                              rules: eI,
                              index: 0
                            })
                          } catch (II) {}
                        }
                      }(TI, II), !0
                  } catch (II) {
                    return !1
                  }
                }(II) || (sI = !0), {
                  advance(II) {
                    if (sI) return !0;
                    const QI = dI();
                    let eI = II > 0 ? II : 1;
                    try {
                      for (; !sI && eI > 0;) {
                        const sI = RI[RI.length - 1];
                        if (sI.index >= sI.rules.length) {
                          let RI = null;
                          try {
                            if ("group" === sI.kind) {
                              const II = sI.prelude + sI.parts.join("") + "}";
                              RI = sI.fixColons ? zR(II) : II
                            } else RI = MR(sI.parts.join(""))
                          } catch (II) {}
                          TI(RI)
                        } else {
                          eI -= 1;
                          try {
                            gI(sI)
                          } catch (II) {
                            TI(null)
                          }
                        }
                      }
                    } catch (II) {
                      sI = !0, WI = null
                    } finally {
                      yI(dI() - QI)
                    }
                    return sI
                  },
                  text: () => sI ? WI : null,
                  remainingRules() {
                    if (sI) return 0;
                    let II = 0;
                    for (const sI of RI) II += sI.rules.length - sI.index;
                    return II
                  }
                }
              }(WI))
            } catch (II) {}
            if (!sI || !WI) return RR(), null;
            const QI = sI;
            let TI = !1;
            const eI = {
              sheet: WI,
              invalidate() {
                TI = !0
              }
            };
            this.pendingDeferredSheets.add(eI);
            let gI = !1;
            return {
              advance: sI => {
                if (gI) return !0;
                const MI = dI(),
                  OI = LI();
                let lI = !0;
                try {
                  if (TI) return gI = !0, RR(), !0;
                  if (!QI.advance(sI)) return lI = !1, !1;
                  gI = !0;
                  const eI = QI.text();
                  if (!II.isConnected) return !0;
                  let MI = null;
                  try {
                    MI = II.sheet
                  } catch (II) {}
                  return MI !== WI ? (RR(), !0) : eI ? (this.emitCssTextMutation(II, RI, eI), !0) : (RR(), !0)
                } finally {
                  lI && this.pendingDeferredSheets.delete(eI), CI(AI = dI() - MI, null != (cI = OI) ? cI : jI) || (GI.totalMs += AI, AI > GI.slowestSliceMs && (GI.slowestSliceMs = AI))
                }
                var AI, cI
              },
              remainingRules: () => QI.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(eI)
              }
            }
          }
          onCssomSheetMutation(II) {
            if (II && 0 !== this.pendingDeferredSheets.size)
              for (const RI of this.pendingDeferredSheets) RI.sheet === II && (this.pendingDeferredSheets.delete(RI), RI.invalidate())
          }
          inlineDeferredLinkElement(II, RI) {
            var sI;
            null === (sI = this.beginDeferredLinkInlining(II, RI)) || void 0 === sI || sI.advance(1 / 0)
          }
          emitCssTextMutation(II, RI, sI) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: RI,
                attributes: {
                  _cssText: SR({
                    element: II,
                    name: "_cssText",
                    value: sI,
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
          adoptStyleSheets(II, RI) {
            if (0 === II.length) return;
            const sI = {
                id: RI,
                styleIds: []
              },
              WI = [];
            for (const QI of II) {
              let II;
              if (this.styleMirror.has(QI)) II = this.styleMirror.getId(QI);
              else {
                const RI = this.styleMirror.add(QI);
                II = RI;
                const sI = dI();
                try {
                  PI((() => {
                    try {
                      const II = QI.rules || QI.cssRules;
                      II && oI(II)
                    } catch (II) {}
                    WI.push({
                      styleId: RI,
                      rules: Array.from(QI.rules || CSSRule, ((II, RI) => ({
                        rule: cR(II, QI.href),
                        index: RI
                      })))
                    })
                  }))
                } finally {
                  yI(dI() - sI)
                }
              }
              sI.styleIds.push(II)
            }
            WI.length > 0 && (sI.styles = WI), this.adoptedStyleSheetCb(sI)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), PR.forEach((II => II.abort())), PR.clear()
          }
          trackStylesheetInLinkElement(II) {}
        },
        nW = class {
          constructor() {
            QR(this, "nodeMap", new WeakMap), QR(this, "active", !1)
          }
          inOtherBuffer(II, RI) {
            const sI = this.nodeMap.get(II);
            return sI && Array.from(sI).some((II => II !== RI))
          }
          add(II, RI) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(II, (this.nodeMap.get(II) || new Set).add(RI))
          }
          destroy() {}
        },
        ZW = !1;
      try {
        if (2 !== Array.from([1], (II => 2 * II))[0]) {
          var LW;
          const II = document.createElement("iframe");
          document.body.appendChild(II), Array.from = (null === (LW = II.contentWindow) || void 0 === LW ? void 0 : LW.Array.from) || Array.from, document.body.removeChild(II)
        }
      } catch (II) {
        console.debug("Unable to override Array.from", II)
      }
      var CW = new ER,
        FW = new Set([MI.Mutation, MI.MediaInteraction, MI.StyleSheetRule, MI.CanvasMutation, MI.Font, MI.Log, MI.StyleDeclaration, MI.AdoptedStyleSheet]);

      function iW(II) {
        const RI = window;
        if ("function" == typeof RI.requestIdleCallback) {
          const sI = RI.requestIdleCallback(II, {
            timeout: 2e3
          });
          return {
            cancel() {
              var II;
              return null === (II = RI.cancelIdleCallback) || void 0 === II ? void 0 : II.call(RI, sI)
            }
          }
        }
        const sI = setTimeout(II, 250);
        return {
          cancel: () => clearTimeout(sI)
        }
      }

      function mW() {
        let II, RI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          sI = !1,
          QI = !1;
        const {
          emit: TI,
          checkoutEveryNms: eI,
          checkoutEveryNth: OI,
          blockClass: lI = "rr-block",
          blockSelector: AI = null,
          ignoreClass: cI = "rr-ignore",
          ignoreSelector: zI = null,
          maskTextClass: JI = "rr-mask",
          maskTextSelector: qI = null,
          inlineStylesheet: XI = !0,
          inlineStylesheetBudgetRules: wI,
          maskAllInputs: EI,
          maskInputOptions: kI,
          slimDOMOptions: bI,
          maskInputFn: xI,
          maskTextFn: SI,
          maskAllElementAttributes: HI = !1,
          maskAttributeFn: pI,
          hooks: vI,
          packFn: KI,
          sampling: dI = {},
          dataURLOptions: jI = {},
          canvasResolutionScale: nI,
          canvasMasking: LI,
          mousemoveWait: CI,
          recordDOM: FI = !0,
          recordCanvas: iI = !1,
          recordCrossOriginIframes: mI = !1,
          recordAfter: VI = ("DOMContentLoaded" === RI.recordAfter ? RI.recordAfter : "load"),
          userTriggeredOnInput: DI = !1,
          collectFonts: BI = !1,
          inlineImages: tI = !1,
          plugins: fI,
          keepIframeSrcFn: YI = () => !1,
          ignoreCSSAttributes: UI = new Set([]),
          attributeFilter: GI,
          errorHandler: aI
        } = RI;
        ! function(II) {
          Zs = II
        }(aI);
        const oI = WI({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, jI),
          PI = !mI || window.parent === window;
        let yI = !1;
        if (!PI) try {
          window.parent.document && (yI = !1)
        } catch (RI) {
          yI = !0
        }
        if (PI && !TI) throw new Error("emit function is required");
        if (!PI && !yI) return () => {};
        void 0 !== CI && void 0 === dI.mousemove && (dI.mousemove = CI), CW.reset();
        const hI = !0 === EI ? {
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
          } : void 0 !== kI ? kI : {
            password: !0
          },
          RR = Ws(void 0 !== bI && bI);
        let WR;
        ! function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in II && !II.NodeList.prototype.forEach && (II.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in II && !II.DOMTokenList.prototype.forEach && (II.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let QR = 0;
        const TR = new Map;
        let eR, gR;
        const MR = II => {
          for (const RI of fI || []) RI.eventProcessor && (II = RI.eventProcessor(II));
          return KI && !yI && (II = KI(II)), II
        };
        vW = (II, RI) => {
          var sI;
          const WI = II;
          if (WI.timestamp = zs(), !(null === (sI = Bs[0]) || void 0 === sI ? void 0 : sI.isFrozen()) || WI.type === gI.FullSnapshot || WI.type === gI.IncrementalSnapshot && FW.has(WI.data.source) || Bs.forEach((II => II.unfreeze())), PI) null == TI || TI(MR(WI), RI);
          else if (yI) {
            const II = {
              type: "rrweb",
              event: MR(WI),
              origin: window.location.origin,
              isCheckout: RI
            };
            window.parent.postMessage(II, "*")
          }
          if (WI.type === gI.FullSnapshot) WR = WI, QR = 0;
          else if (WI.type === gI.IncrementalSnapshot) {
            if (WI.data.source === MI.Mutation && WI.data.isAttachIframe) return;
            QR++, (OI && QR >= OI || eI && WI.timestamp - WR.timestamp > eI) && KW(!0)
          }
        };
        const OR = II => {
            if (II.removes && II.removes.length > 0) {
              const RI = II.adds.length > 0 ? new Set(II.adds.map((II => II.node.id))) : null,
                sI = new Set;
              if (II.adds.length > 0)
                for (const WI of II.adds) {
                  const II = CW.mTI(WI.node.id);
                  II && "IFRAME" === II.nodeName && sI.add(II)
                }
              II.removes.forEach((II => {
                let {
                  id: WI
                } = II;
                if (RI && RI.has(WI)) return;
                const QI = zR.getIframeElementById(WI);
                QI && sI.has(QI) ? zR.forgetIframeId(WI) : (null == eR || eR(WI), zR.removeIframeById(WI))
              })), null == gR || gR(), zR.cleanupDetachedIframes()
            }
            vW({
              type: gI.IncrementalSnapshot,
              data: WI({
                source: MI.Mutation
              }, II)
            })
          },
          lR = II => vW({
            type: gI.IncrementalSnapshot,
            data: WI({
              source: MI.Scroll
            }, II)
          }),
          AR = II => vW({
            type: gI.IncrementalSnapshot,
            data: WI({
              source: MI.CanvasMutation
            }, II)
          }),
          cR = new jW({
            mutationCb: OR,
            adoptedStyleSheetCb: II => vW({
              type: gI.IncrementalSnapshot,
              data: WI({
                source: MI.AdoptedStyleSheet
              }, II)
            }),
            maskAllElementAttributes: HI,
            maskAttributeFn: pI
          }),
          zR = new sW({
            mirror: CW,
            mutationCb: OR,
            stylesheetManager: cR,
            recordCrossOriginIframes: mI,
            wrappedEmit: vW
          });
        for (const WI of fI || []) WI.getMirror && WI.getMirror({
          nodeMirror: CW,
          crossOriginIframeMirror: zR.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: zR.crossOriginIframeStyleMirror
        });
        const JR = new nW,
          qR = null == LI ? void 0 : LI.configured;
        rW = new dW({
          recordCanvas: iI,
          mutationCb: AR,
          win: window,
          blockClass: lI,
          blockSelector: AI,
          mirror: CW,
          sampling: dI.canvas,
          dataURLOptions: oI,
          resolutionScale: nI,
          canvasMasking: LI
        });
        const XR = new WW({
          mutationCb: OR,
          scrollCb: lR,
          bypassOptions: {
            blockClass: lI,
            blockSelector: AI,
            maskTextClass: JI,
            maskTextSelector: qI,
            inlineStylesheet: XI,
            maskInputOptions: hI,
            dataURLOptions: oI,
            maskTextFn: SI,
            maskInputFn: xI,
            maskAllElementAttributes: HI,
            maskAttributeFn: pI,
            recordCanvas: iI,
            canvasMaskingConfigured: qR,
            inlineImages: tI,
            sampling: dI,
            slimDOMOptions: RR,
            iframeManager: zR,
            stylesheetManager: cR,
            canvasManager: rW,
            keepIframeSrcFn: YI,
            processedNodeManager: JR,
            attributeFilter: GI
          },
          mirror: CW
        });
        KW = function() {
          let RI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (FI) {
            uI(wI);
            try {
              if (vW({
                  type: gI.Meta,
                  data: {
                    href: window.location.href,
                    width: ws(),
                    height: Xs()
                  }
                }, RI), sI) return;
              null == II || II.cancel(), II = void 0, cR.reset(), XR.init(), Bs.forEach((II => II.lock()));
              let WI = null,
                QI = [];
              try {
                WI = function(II, RI) {
                  const {
                    mirror: sI = new ER,
                    blockClass: WI = "rr-block",
                    blockSelector: QI = null,
                    maskTextClass: TI = "rr-mask",
                    maskTextSelector: eI = null,
                    inlineStylesheet: gI = !0,
                    inlineImages: MI = !1,
                    recordCanvas: OI = !1,
                    canvasMaskingConfigured: lI,
                    maskAllInputs: AI = !1,
                    maskTextFn: cI,
                    maskInputFn: zI,
                    maskAllElementAttributes: JI = !1,
                    maskAttributeFn: qI,
                    slimDOM: XI = !1,
                    dataURLOptions: wI,
                    preserveWhiteSpace: EI,
                    onSerialize: kI,
                    onIframeLoad: bI,
                    iframeLoadTimeout: xI,
                    onIframeListenerRegistered: SI,
                    onStylesheetLoad: HI,
                    stylesheetLoadTimeout: pI,
                    keepIframeSrcFn: vI = () => !1,
                    maxDepth: KI,
                    inlineStylesheetBudgetRules: rI
                  } = RI || {}, dI = !0 === AI ? {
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
                  } : !1 === AI ? {
                    password: !0
                  } : AI, jI = Ws(XI);
                  uI(rI);
                  try {
                    return ss(II, {
                      doc: II,
                      mirror: sI,
                      blockClass: WI,
                      blockSelector: QI,
                      maskTextClass: TI,
                      maskTextSelector: eI,
                      skipChild: !1,
                      inlineStylesheet: gI,
                      maskInputOptions: dI,
                      maskTextFn: cI,
                      maskInputFn: zI,
                      maskAllElementAttributes: JI,
                      maskAttributeFn: qI,
                      slimDOMOptions: jI,
                      dataURLOptions: wI,
                      inlineImages: MI,
                      recordCanvas: OI,
                      canvasMaskingConfigured: lI,
                      preserveWhiteSpace: EI,
                      onSerialize: kI,
                      onIframeLoad: bI,
                      iframeLoadTimeout: xI,
                      onIframeListenerRegistered: SI,
                      onStylesheetLoad: HI,
                      stylesheetLoadTimeout: pI,
                      keepIframeSrcFn: vI,
                      newlyAddedElement: !1,
                      maxDepth: KI
                    })
                  } finally {
                    NI()
                  }
                }(document, {
                  mirror: CW,
                  blockClass: lI,
                  blockSelector: AI,
                  maskTextClass: JI,
                  maskTextSelector: qI,
                  inlineStylesheet: XI,
                  maskAllInputs: hI,
                  inlineStylesheetBudgetRules: wI,
                  maskTextFn: SI,
                  maskInputFn: xI,
                  maskAllElementAttributes: HI,
                  maskAttributeFn: pI,
                  slimDOM: RR,
                  dataURLOptions: oI,
                  recordCanvas: iI,
                  canvasMaskingConfigured: qR,
                  inlineImages: tI,
                  onSerialize(II) {
                    Hs(II, CW) && zR.addIframe(II), ps(II, CW) && cR.trackLinkElement(II), vs(II) && XR.addShadowRoot(rI.shadowRoot(II), document)
                  },
                  onIframeLoad(II, RI) {
                    zR.attachIframe(II, RI), XR.observeAttachShadow(II)
                  },
                  onIframeListenerRegistered(II, RI) {
                    zR.registerLoadListenerDisposer(II, RI)
                  },
                  onStylesheetLoad(II, RI) {
                    cR.attachLinkElement(II, RI)
                  },
                  keepIframeSrcFn: YI
                })
              } finally {
                QI = IR()
              }
              if (sI) return;
              if (!WI) return console.warn("Failed to snapshot the document");
              if (vW({
                  type: gI.FullSnapshot,
                  data: {
                    node: WI,
                    initialOffset: qs(window)
                  }
                }, RI), sI) return;
              if (Bs.forEach((II => II.unlock())), rW.onFullSnapshot(), QI.length) {
                const RI = function(II, RI, sI) {
                  let WI = !1,
                    QI = null,
                    TI = 0,
                    eI = null;
                  const gI = () => null !== eI || II.length > TI,
                    MI = () => {
                      const sI = II[TI];
                      II[TI] = null, TI += 1, sI && gs((() => {
                        eI = RI.beginDeferredLinkInlining(sI, CW.getId(sI))
                      }))
                    },
                    OI = () => {
                      if (!eI) return;
                      const II = eI;
                      let RI = !0;
                      gs((() => {
                        RI = II.advance(200)
                      })), RI && (eI = null)
                    },
                    lI = II => {
                      if (QI = null, WI) return;
                      let RI = 0;
                      do {
                        try {
                          eI || MI(), OI()
                        } catch (II) {
                          null == eI || eI.discard(), eI = null, sR(1)
                        }
                        RI += 1
                      } while (!WI && gI() && (II ? !II.didTimeout && II.timeRemaining() > 5 : 10 > RI));
                      WI || (gI() ? QI = iW(lI) : sI())
                    };
                  return QI = iW(lI), {
                    cancel() {
                      WI = !0, null == eI || eI.discard(), eI = null, null == QI || QI.cancel(), QI = null
                    },
                    flush() {
                      if (WI) return;
                      WI = !0, null == QI || QI.cancel(), QI = null;
                      let RI = 0,
                        lI = 0;
                      for (; gI() && 50 > RI;) {
                        eI || MI();
                        const sI = eI;
                        if (sI)
                          if (Math.floor(sI.remainingRules() / 200) + 1 > 50 - RI) sI.discard(), eI = null, lI += 1;
                          else {
                            try {
                              OI()
                            } catch (II) {
                              null == eI || eI.discard(), eI = null, lI += 1
                            }
                            RI += 1
                          }
                      }
                      if (gI() || lI > 0) {
                        let RI = lI + (null !== eI ? 1 : 0);
                        for (let sI = TI; II.length > sI; sI++) null !== II[sI] && (RI += 1);
                        sR(RI), null == eI || eI.discard(), eI = null
                      }
                      sI()
                    }
                  }
                }(QI, cR, (() => {
                  II === RI && (II = void 0)
                }));
                II = RI
              }
              mI && zR.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && cR.adoptStyleSheets(document.adoptedStyleSheets, CW.getId(document))
            } finally {
              NI()
            }
          }
        };
        try {
          const RI = [];
          RI.push(Ts("pagehide", (() => {
            try {
              null == II || II.flush()
            } catch (RI) {}
            II = void 0
          }), window));
          for (const II of ["visibilitychange", "freeze", "resume"]) RI.push(Ts(II, ZI, document));
          eR = II => {
            const sI = TR.get(II);
            sI && (sI.forEach((II => {
              gs(II);
              const sI = RI.indexOf(II); - 1 !== sI && RI.splice(sI, 1)
            })), TR.delete(II))
          }, gR = () => {
            for (const [RI] of TR) {
              const sI = CW.mTI(RI);
              if (sI) try {
                sI.contentDocument && sI.contentDocument.defaultView || null == eR || eR(RI)
              } catch (II) {
                null == eR || eR(RI)
              } else null == eR || eR(RI)
            }
          };
          const TI = II => {
            var RI;
            return Ds(ys)({
              mutationCb: OR,
              mousemoveCb: (II, RI) => vW({
                type: gI.IncrementalSnapshot,
                data: {
                  source: RI,
                  positions: II
                }
              }),
              mouseInteractionCb: II => vW({
                type: gI.IncrementalSnapshot,
                data: WI({
                  source: MI.MouseInteraction
                }, II)
              }),
              scrollCb: lR,
              viewportResizeCb: II => vW({
                type: gI.IncrementalSnapshot,
                data: WI({
                  source: MI.ViewportResize
                }, II)
              }),
              inputCb: II => vW({
                type: gI.IncrementalSnapshot,
                data: WI({
                  source: MI.Input
                }, II)
              }),
              mediaInteractionCb: II => vW({
                type: gI.IncrementalSnapshot,
                data: WI({
                  source: MI.MediaInteraction
                }, II)
              }),
              styleSheetRuleCb: II => vW({
                type: gI.IncrementalSnapshot,
                data: WI({
                  source: MI.StyleSheetRule
                }, II)
              }),
              styleDeclarationCb: II => vW({
                type: gI.IncrementalSnapshot,
                data: WI({
                  source: MI.StyleDeclaration
                }, II)
              }),
              canvasMutationCb: AR,
              fontCb: II => vW({
                type: gI.IncrementalSnapshot,
                data: WI({
                  source: MI.Font
                }, II)
              }),
              selectionCb(II) {
                vW({
                  type: gI.IncrementalSnapshot,
                  data: WI({
                    source: MI.Selection
                  }, II)
                })
              },
              customElementCb(II) {
                vW({
                  type: gI.IncrementalSnapshot,
                  data: WI({
                    source: MI.CustomElement
                  }, II)
                })
              },
              blockClass: lI,
              ignoreClass: cI,
              ignoreSelector: zI,
              maskTextClass: JI,
              maskTextSelector: qI,
              maskInputOptions: hI,
              inlineStylesheet: XI,
              sampling: dI,
              recordDOM: FI,
              recordCanvas: iI,
              canvasMaskingConfigured: qR,
              inlineImages: tI,
              userTriggeredOnInput: DI,
              collectFonts: BI,
              doc: II,
              maskInputFn: xI,
              maskTextFn: SI,
              maskAllElementAttributes: HI,
              maskAttributeFn: pI,
              keepIframeSrcFn: YI,
              blockSelector: AI,
              slimDOMOptions: RR,
              dataURLOptions: oI,
              mirror: CW,
              iframeManager: zR,
              stylesheetManager: cR,
              shadowDomManager: XR,
              processedNodeManager: JR,
              canvasManager: rW,
              ignoreCSSAttributes: UI,
              attributeFilter: GI,
              plugins: (null == fI || null === (RI = fI.filter((II => II.observer))) || void 0 === RI ? void 0 : RI.map((II => ({
                name: II.name,
                observer: II.observer,
                options: II.options,
                callback: RI => vW({
                  type: gI.Plugin,
                  data: {
                    plugin: II.name,
                    payload: RI
                  }
                })
              })))) || []
            }, vI)
          };
          zR.addLoadListener((II => {
            try {
              const sI = CW.getId(II),
                WI = TI(II.contentDocument);
              if ("function" == typeof WI && (RI.push(WI), -1 !== sI)) {
                let II = TR.get(sI);
                II || (II = new Set, TR.set(sI, II)), II.add(WI)
              }
            } catch (RI) {
              console.warn(RI)
            }
          })), zR.addPageHideListener((II => {
            const RI = CW.getId(II);
            null == eR || eR(RI), Us(II)
          }));
          let eI = -1;
          const OI = II => vW({
              type: gI.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: II
              }
            }),
            wI = () => {
              var II, RI, sI, WI;
              const QI = document,
                TI = null !== (II = null !== (RI = null !== (sI = null !== (WI = QI.fullscreenElement) && void 0 !== WI ? WI : QI.webkitFullscreenElement) && void 0 !== sI ? sI : QI.mozFullScreenElement) && void 0 !== RI ? RI : QI.msFullscreenElement) && void 0 !== II ? II : null,
                gI = TI ? CW.getId(TI) : -1;
              gI !== eI && (-1 !== eI && OI({
                id: eI,
                enter: !1
              }), eI = gI, -1 !== gI && OI({
                id: gI,
                enter: !0
              }))
            },
            EI = () => {
              if (sI || QI) return;
              if (QI = !0, KW(), sI) return;
              const II = TI(document);
              sI ? "function" == typeof II && Ms([II]) : ("function" == typeof II && RI.push(II), RI.push(Ts("fullscreenchange", wI)), RI.push(Ts("webkitfullscreenchange", wI)), RI.push(Ts("mozfullscreenchange", wI)), RI.push(Ts("MSFullscreenChange", wI)), ZW = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? EI() : (RI.push(Ts("DOMContentLoaded", (() => {
            vW({
              type: gI.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === VI && setTimeout(EI, 0)
          }))), RI.push(Ts("load", (() => {
            vW({
              type: gI.Load,
              data: {}
            }), "load" === VI && EI()
          }), window))), () => {
            sI = !0;
            try {
              null == II || II.flush()
            } catch (RI) {}
            II = void 0, Ms(RI), JR.destroy(), zR.removeLoadListener(), zR.destroy(), TR.clear(), XR.reset(), CW.reset(), ZW = !1, Zs = void 0
          }
        } catch (RI) {
          console.warn(RI)
        }
      }
      mW.addCustomEvent = (II, RI) => {
        if (!ZW) throw new Error("please add custom event after start recording");
        vW({
          type: gI.Custom,
          data: {
            tag: II,
            payload: RI
          }
        })
      }, mW.freezePage = () => {
        Bs.forEach((II => II.freeze()))
      }, mW.takeFullSnapshot = II => {
        if (!ZW) throw new Error("please take full snapshot after start recording");
        KW(II)
      }, mW.isRecording = () => ZW, mW.mirror = CW, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var VW = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${VW.source}`, "i"), new RegExp(VW.source, "gi"), "0".repeat(32), "0".repeat(16);
      var DW = Object.create(null);

      function BW(II) {
        return BW = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
          return typeof II
        } : function(II) {
          return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
        }, BW(II)
      }

      function tW(II, RI, sI) {
        return (RI = function(II) {
          var RI = function(II) {
            if ("object" != BW(II) || !II) return II;
            var RI = II[Symbol.toPrimitive];
            if (void 0 !== RI) {
              var sI = RI.call(II, "string");
              if ("object" != BW(sI)) return sI;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(II)
          }(II);
          return "symbol" == BW(RI) ? RI : RI + ""
        }(RI)) in II ? Object.defineProperty(II, RI, {
          value: sI,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : II[RI] = sI, II
      }
      DW.Node = Object.create(null), DW.ShadowRoot = Object.create(null), DW.MutationObserver = Object.create(null), DW.Element = Object.create(null);
      var fW = class {
          constructor(II) {
            tW(this, "fileName", void 0), tW(this, "functionName", void 0), tW(this, "lineNumber", void 0), tW(this, "columnNumber", void 0), this.fileName = II.fileName || "", this.functionName = II.functionName || "", this.lineNumber = II.lineNumber, this.columnNumber = II.columnNumber
          }
          toString() {
            const II = this.lineNumber || "",
              RI = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${II}:${RI})` : `${this.fileName}:${II}:${RI}`
          }
        },
        YW = /(^|@)\S+:\d+/,
        UW = /^\s*at .*(\S+:\d+|\(native\))/m,
        GW = /^(eval@)?(\[native code])?$/,
        uW = {
          parse(II) {
            return II ? void 0 !== II.stacktrace || void 0 !== II["opera#sourceloc"] ? this.parseOpera(II) : II.stack && II.stack.match(UW) ? this.parseV8OrIE(II) : II.stack ? this.parseFFOrSafari(II) : [] : []
          },
          extractLocation(II) {
            if (-1 === II.indexOf(":")) return [II];
            const RI = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(II.replace(/[()]/g, ""));
            if (!RI) throw new Error(`Cannot parse given url: ${II}`);
            return [RI[1], RI[2] || void 0, RI[3] || void 0]
          },
          parseV8OrIE(II) {
            return II.stack.split("\n").filter((function(II) {
              return !!II.match(UW)
            }), this).map((function(II) {
              II.indexOf("(eval ") > -1 && (II = II.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let RI = II.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const sI = RI.match(/ (\((.+):(\d+):(\d+)\)$)/);
              RI = sI ? RI.replace(sI[0], "") : RI;
              const WI = RI.split(/\s+/).slice(1),
                QI = this.extractLocation(sI ? sI[1] : WI.pop());
              return new fW({
                functionName: WI.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(QI[0]) > -1 ? void 0 : QI[0],
                lineNumber: QI[1],
                columnNumber: QI[2]
              })
            }), this)
          },
          parseFFOrSafari(II) {
            return II.stack.split("\n").filter((function(II) {
              return !II.match(GW)
            }), this).map((function(II) {
              if (II.indexOf(" > eval") > -1 && (II = II.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === II.indexOf("@") && -1 === II.indexOf(":")) return new fW({
                functionName: II
              });
              {
                const RI = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  sI = II.match(RI),
                  WI = sI && sI[1] ? sI[1] : void 0,
                  QI = this.extractLocation(II.replace(RI, ""));
                return new fW({
                  functionName: WI,
                  fileName: QI[0],
                  lineNumber: QI[1],
                  columnNumber: QI[2]
                })
              }
            }), this)
          },
          parseOpera(II) {
            return !II.stacktrace || II.message.indexOf("\n") > -1 && II.message.split("\n").length > II.stacktrace.split("\n").length ? this.parseOpera9(II) : II.stack ? this.parseOpera11(II) : this.parseOpera10(II)
          },
          parseOpera9(II) {
            const RI = /Line (\d+).*script (?:in )?(\S+)/i,
              sI = II.message.split("\n"),
              WI = [];
            for (let QI = 2, TI = sI.length; TI > QI; QI += 2) {
              const II = RI.exec(sI[QI]);
              II && WI.push(new fW({
                fileName: II[2],
                lineNumber: parseFloat(II[1])
              }))
            }
            return WI
          },
          parseOpera10(II) {
            const RI = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              sI = II.stacktrace.split("\n"),
              WI = [];
            for (let QI = 0, TI = sI.length; TI > QI; QI += 2) {
              const II = RI.exec(sI[QI]);
              II && WI.push(new fW({
                functionName: II[3] || void 0,
                fileName: II[2],
                lineNumber: parseFloat(II[1])
              }))
            }
            return WI
          },
          parseOpera11(II) {
            return II.stack.split("\n").filter((function(II) {
              return !!II.match(YW) && !II.match(/^Error created at/)
            }), this).map((function(II) {
              const RI = II.split("@"),
                sI = this.extractLocation(RI.pop());
              return new fW({
                functionName: (RI.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: sI[0],
                lineNumber: sI[1],
                columnNumber: sI[2]
              })
            }), this)
          }
        };

      function NW(II) {
        if (!II || !II.outerHTML) return "";
        let RI = "";
        for (; II.parentElement;) {
          let sI = II.localName;
          if (!sI) break;
          sI = sI.toLowerCase();
          const WI = II.parentElement,
            QI = [];
          if (WI.children && WI.children.length > 0)
            for (let II = 0; WI.children.length > II; II++) {
              const RI = WI.children[II];
              RI.localName && RI.localName.toLowerCase && RI.localName.toLowerCase() === sI && QI.push(RI)
            }
          QI.length > 1 && (sI += `:eq(${QI.indexOf(II)})`), RI = sI + (RI ? ">" + RI : ""), II = WI
        }
        return RI
      }

      function aW(II) {
        return Array.isArray(II)
      }

      function oW(II) {
        return "object" == typeof II && null !== II && !aW(II)
      }

      function PW(II, RI) {
        if (0 === RI) return !0;
        const sI = Object.keys(II);
        for (const WI of sI)
          if (oW(II[WI]) && PW(II[WI], RI - 1)) return !0;
        return !1
      }

      function yW(II, RI) {
        const sI = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(sI, RI);
        const WI = [],
          QI = [];
        return JSON.stringify(II, (function(II, RI) {
          if (WI.length > 0) {
            const sI = WI.indexOf(this);
            ~sI ? WI.splice(sI + 1) : WI.push(this), ~sI ? QI.splice(sI, 1 / 0, II) : QI.push(II), ~WI.indexOf(RI) && (RI = WI[0] === RI ? "[Circular ~]" : "[Circular ~." + QI.slice(0, WI.indexOf(RI)).join(".") + "]")
          } else WI.push(RI);
          if (null === RI) return RI;
          if (void 0 === RI) return "undefined";
          if (oW(TI = RI) && Object.keys(TI).length > sI.numOfKeysLimit || "function" == typeof TI || oW(TI) && PW(TI, sI.depthOfLimit)) return function(II) {
            let RI = II.toString();
            return sI.stringLengthLimit && RI.length > sI.stringLengthLimit && (RI = `${RI.slice(0,sI.stringLengthLimit)}...`), RI
          }(RI);
          var TI;
          if ("bigint" == typeof RI) return RI.toString() + "n";
          if (RI instanceof Event) {
            const II = {};
            for (const sI in RI) {
              const WI = RI[sI];
              II[sI] = aW(WI) ? NW(WI.length ? WI[0] : null) : WI
            }
            return II
          }
          return RI instanceof Node ? RI instanceof HTMLElement ? RI ? RI.outerHTML : "" : RI.nodeName : RI instanceof Error ? RI.stack ? RI.stack + "\nEnd of stack for Error object" : RI.name + ": " + RI.message : RI
        }))
      }
      var hW = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function IQ(II, RI, sI) {
        const WI = sI ? Object.assign({}, hW, sI) : hW,
          QI = WI.logger;
        if (!QI) return () => {};
        let TI;
        TI = "string" == typeof QI ? RI[QI] : QI;
        let eI = 0,
          gI = !1,
          MI = !0;
        const OI = [];
        if (WI.level.includes("error")) {
          const sI = RI => {
            const sI = RI.message;
            II({
              level: "error",
              trace: uW.parse(RI.error).map((II => II.toString())),
              payload: [yW(sI, WI.stringifyOptions)]
            })
          };
          RI.addEventListener("error", sI), OI.push((() => {
            RI.removeEventListener("error", sI)
          }));
          const QI = RI => {
            let sI, QI;
            RI.reason instanceof Error ? (sI = RI.reason, QI = [yW(`Uncaught (in promise) ${sI.name}: ${sI.message}`, WI.stringifyOptions)]) : (sI = new Error, QI = [yW("Uncaught (in promise)", WI.stringifyOptions), yW(RI.reason, WI.stringifyOptions)]), II({
              level: "error",
              trace: uW.parse(sI).map((II => II.toString())),
              payload: QI
            })
          };
          RI.addEventListener("unhandledrejection", QI), OI.push((() => {
            RI.removeEventListener("unhandledrejection", QI)
          }))
        }
        for (const AI of WI.level) OI.push(lI(TI, AI));
        return () => {
          MI = !1, OI.forEach((II => II()))
        };

        function lI(RI, sI) {
          return RI[sI] ? function(QI, TI) {
            try {
              if (!(TI in QI)) return () => {};
              const OI = QI[TI],
                lI = {
                  next: OI
                },
                AI = (QI => function() {
                  for (var TI = arguments.length, OI = new Array(TI), lI = 0; lI < TI; lI++) OI[lI] = arguments[lI];
                  if (QI.apply(RI, OI), MI && !("assert" === sI && OI[0] || gI)) {
                    gI = !0;
                    try {
                      const RI = uW.parse(new Error).map((II => II.toString())).splice(1),
                        QI = ("assert" === sI ? OI.slice(1) : OI).map((II => yW(II, WI.stringifyOptions)));
                      eI++, WI.lengthThreshold > eI ? II({
                        level: sI,
                        trace: RI,
                        payload: QI
                      }) : eI === WI.lengthThreshold && II({
                        level: "warn",
                        trace: [],
                        payload: [yW("The number of log records reached the threshold.")]
                      })
                    } catch (II) {
                      QI.apply(RI, ["rrweb logger error:", II, ...OI])
                    } finally {
                      gI = !1
                    }
                  }
                })((function() {
                  for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
                  return lI.next.apply(this, RI)
                }));
              return "function" == typeof AI && (AI.prototype = AI.prototype || {}, Object.defineProperties(AI, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: OI
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: lI
                }
              })), QI[TI] = AI, () => {
                if (QI[TI] === AI) return void(QI[TI] = lI.next);
                const II = II => {
                  var RI;
                  return "function" == typeof II ? null !== (RI = II.__rrweb_layer__) && void 0 !== RI ? RI : II.__posthog_layer__ : void 0
                };
                let RI = QI[TI],
                  sI = II(RI);
                for (; sI;) {
                  if (sI.next === AI) return void(sI.next = lI.next);
                  RI = sI.next, sI = II(RI)
                }
              }
            } catch (II) {
              return () => {}
            }
          }(RI, sI) : () => {}
        }
      }
      const RQ = "u" > typeof window ? window : void 0,
        sQ = "u" > typeof globalThis ? globalThis : RQ,
        WQ = null == sQ ? void 0 : sQ.document,
        QQ = null == sQ ? void 0 : sQ.location;
      null != sQ && sQ.XMLHttpRequest && new sQ.XMLHttpRequest;
      const TQ = "undefined" != typeof globalThis ? globalThis : RQ;
      TQ && "undefined" == typeof self && (TQ.self = TQ), TQ && "undefined" == typeof File && (TQ.File = function() {});
      const eQ = null != RQ ? RQ : {},
        gQ = Object.prototype,
        MQ = gQ.hasOwnProperty,
        OQ = gQ.toString,
        lQ = Array.isArray || function(II) {
          return "[object Array]" === OQ.call(II)
        },
        AQ = II => "function" == typeof II,
        cQ = II => II === Object(II) && !lQ(II),
        zQ = II => void 0 === II,
        JQ = II => "[object String]" == OQ.call(II),
        qQ = II => null === II,
        XQ = II => zQ(II) || qQ(II),
        wQ = II => "[object Number]" == OQ.call(II) && II == II,
        EQ = II => "[object Boolean]" === OQ.call(II),
        kQ = II => II instanceof FormData;

      function bQ(II, RI, sI, WI, QI) {
        return RI > sI && (WI.warn("min cannot be greater than max."), RI = sI), wQ(II) ? II > sI ? (WI.warn(" cannot be  greater than max: " + sI + ". Using max value instead."), sI) : RI > II ? (WI.warn(" cannot be less than min: " + RI + ". Using min value instead."), RI) : II : (WI.warn(" must be a number. using max or fallback. max: " + sI + ", fallback: " + QI), bQ(null != QI ? QI : sI, RI, sI, WI))
      }
      var xQ = class {
        constructor(II) {
          this.C = {}, this.I = II.I, this.R = bQ(II.bucketSize, 0, 100, II.A), this.$ = bQ(II.refillRate, 0, this.R, II.A), this.O = bQ(II.refillInterval, 0, 864e5, II.A)
        }
        F(II, RI) {
          const sI = Math.floor((RI - II.lastAccess) / this.O);
          sI > 0 && (II.tokens = Math.min(II.tokens + sI * this.$, this.R), II.lastAccess = II.lastAccess + sI * this.O)
        }
        consumeRateLimit(II) {
          var RI;
          const sI = Date.now(),
            WI = String(II);
          let QI = this.C[WI];
          return QI ? this.F(QI, sI) : (QI = {
            tokens: this.R,
            lastAccess: sI
          }, this.C[WI] = QI), 0 === QI.tokens || (QI.tokens--, 0 === QI.tokens && (null === (RI = this.I) || void 0 === RI || RI.call(this, II)), 0 === QI.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function SQ(II) {
        return II ? II.split("#")[0] : II
      }
      const HQ = "NativeGzipValidationError";
      let pQ;
      const vQ = II => {
          throw function(II, RI) {
            const sI = new Error(RI);
            try {
              Object.defineProperty(sI, "name", {
                value: II,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (II) {}
            return sI
          }(HQ, `Native gzip produced invalid output: ${II}`)
        },
        KQ = (rQ = TI((function*(II, RI) {
          18 > II.size && vQ("too-short");
          const sI = new Uint8Array(yield II.slice(0, 10).arrayBuffer());
          var WI;
          (2 > (WI = sI).length || 31 !== WI[0] || 139 !== WI[1] || 8 !== sI[2]) && vQ("invalid-header");
          const QI = new DataView(yield II.slice(II.size - 8).arrayBuffer());
          QI.getUint32(0, !0) !== (II => {
            const RI = (() => {
              if (pQ) return pQ;
              pQ = [];
              for (let II = 0; 256 > II; II++) {
                let RI = II;
                for (let II = 0; 8 > II; II++) RI = 1 & RI ? 3988292384 ^ RI >>> 1 : RI >>> 1;
                pQ[II] = RI >>> 0
              }
              return pQ
            })();
            let sI = 4294967295;
            for (let WI = 0; II.length > WI; WI++) sI = RI[255 & (sI ^ II[WI])] ^ sI >>> 8;
            return (4294967295 ^ sI) >>> 0
          })(RI) && vQ("invalid-crc");
          const TI = RI.length >>> 0;
          QI.getUint32(4, !0) !== TI && vQ("invalid-size")
        })), function(II, RI) {
          return rQ.apply(this, arguments)
        });
      var rQ;

      function dQ() {
        return dQ = TI((function*(II) {
          let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            sI = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const RI = (new TextEncoder).encode(II),
              sI = new globalThis.CompressionStream("gzip"),
              QI = sI.writable.getWriter(),
              eI = QI.write(RI).then((() => QI.close())).catch((WI = TI((function*(II) {
                try {
                  yield QI.abort(II)
                } catch (II) {}
                throw II
              })), function(II) {
                return WI.apply(this, arguments)
              })),
              gI = new Response(sI.readable).blob(),
              [MI] = yield Promise.all([gI, eI]);
            return yield KQ(MI, RI), MI
          } catch (II) {
            if (null == sI ? void 0 : sI.rethrow) throw II;
            return RI && console.error("Failed to gzip compress data", II), null
          }
          var WI
        })), dQ.apply(this, arguments)
      }
      const jQ = "0.9.4",
        nQ = {
          DEBUG: !1,
          LIB_VERSION: jQ,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: jQ
        },
        ZQ = function(II) {
          let {
            debugEnabled: RI
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const sI = {
            N(sI) {
              let WI;
              try {
                WI = typeof window > "u" ? void 0 : window
              } catch (II) {
                return
              }
              for (var QI = arguments.length, TI = new Array(QI > 1 ? QI - 1 : 0), eI = 1; eI < QI; eI++) TI[eI - 1] = arguments[eI];
              WI && (nQ.DEBUG || WI.POSTHOG_DEBUG || RI) && !zQ(WI.console) && WI.console && ("__rrweb_original__" in WI.console[sI] ? WI.console[sI].__rrweb_original__ : WI.console[sI])(II, ...TI)
            },
            debug() {
              for (var II = arguments.length, RI = new Array(II), WI = 0; WI < II; WI++) RI[WI] = arguments[WI];
              sI.N("debug", ...RI)
            },
            info() {
              for (var II = arguments.length, RI = new Array(II), WI = 0; WI < II; WI++) RI[WI] = arguments[WI];
              sI.N("log", ...RI)
            },
            warn() {
              for (var II = arguments.length, RI = new Array(II), WI = 0; WI < II; WI++) RI[WI] = arguments[WI];
              sI.N("warn", ...RI)
            },
            error() {
              for (var II = arguments.length, RI = new Array(II), WI = 0; WI < II; WI++) RI[WI] = arguments[WI];
              sI.N("error", ...RI)
            },
            critical() {
              for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
              console.error(II, ...sI)
            },
            uninitializedWarning(II) {
              sI.error(`You must initialize PostHog before calling ${II}`)
            },
            createLogger: (RI, sI) => ZQ(`${II} ${RI}`, sI)
          };
          return sI
        },
        LQ = ZQ("[PostHog.js]"),
        CQ = LQ.createLogger;

      function FQ(II, RI) {
        if (!XQ(II))
          if (lQ(II)) II.forEach(RI);
          else if (kQ(II)) II.forEach(((II, sI) => RI(II, sI)));
        else
          for (const sI in II) MQ.call(II, sI) && RI(II[sI], sI)
      }

      function iQ(II, RI, sI, WI) {
        const {
          capture: QI = !1,
          passive: TI = !0
        } = null != WI ? WI : {};
        null == II || II.addEventListener(RI, sI, {
          capture: QI,
          passive: TI
        })
      }
      const mQ = ["localhost", "127.0.0.1"],
        VQ = II => {
          const RI = null == WQ ? void 0 : WQ.createElement("a");
          return zQ(RI) ? null : (RI.href = II, RI)
        },
        DQ = () => {},
        BQ = II => {
          var RI;
          if (AQ(II)) return null !== (RI = II.__posthog_layer__) && void 0 !== RI ? RI : II.__rrweb_layer__
        };

      function tQ(II, RI, sI) {
        try {
          if (!(RI in II)) return DQ;
          const WI = {
              next: II[RI]
            },
            QI = sI((function() {
              for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
              return WI.next.apply(this, RI)
            }));
          return AQ(QI) && (QI.prototype = QI.prototype || {}, Object.defineProperties(QI, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: WI
            }
          })), II[RI] = QI, () => {
            if (II[RI] === QI) return void(II[RI] = WI.next);
            let sI = II[RI],
              TI = BQ(sI);
            for (; TI;) {
              if (TI.next === QI) return void(TI.next = WI.next);
              sI = TI.next, TI = BQ(sI)
            }
          }
        } catch (II) {
          return DQ
        }
      }

      function fQ(II, RI) {
        var sI;
        const WI = function(II) {
            try {
              return "string" == typeof II ? new URL(II).hostname : "url" in II ? new URL(II.url).hostname : II.hostname
            } catch (II) {
              return null
            }
          }(II),
          QI = {
            hostname: WI,
            isHostDenied: !1
          };
        if (!(null === (sI = RI.payloadHostDenyList) || void 0 === sI ? void 0 : sI.length) || !(null == WI ? void 0 : WI.trim().length)) return QI;
        for (const TI of RI.payloadHostDenyList)
          if (WI.endsWith(TI)) return {
            hostname: WI,
            isHostDenied: !0
          };
        return QI
      }

      function YQ(II) {
        var RI;
        const sI = null == RQ || null === (RI = RQ.location) || void 0 === RI ? void 0 : RI.href;
        return zQ(sI) ? void 0 : function(II, RI) {
          var sI;
          const WI = null == II || null === (sI = II.config) || void 0 === sI ? void 0 : sI.get_current_url;
          if (!AQ(WI)) return RI;
          try {
            const II = WI(RI);
            return JQ(II) && II ? II : RI
          } catch (II) {
            return LQ.error("Error in get_current_url, falling back to window.location.href", II), RI
          }
        }(II, sI)
      }
      const UQ = "$stored_person_properties",
        GQ = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        uQ = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        NQ = [16, 15, 14, 13],
        aQ = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        oQ = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        PQ = /[0-9A-Za-z_]/;

      function yQ(II) {
        let RI = 0,
          sI = !1;
        for (let WI = II.length - 1; WI >= 0; WI--) {
          let QI = II.charCodeAt(WI) - 48;
          sI && (QI *= 2, QI > 9 && (QI -= 9)), RI += QI, sI = !sI
        }
        return RI % 10 == 0
      }
      const hQ = 1e6;

      function IT(II) {
        var RI;
        return Math.min(hQ, null !== (RI = II.payloadSizeLimitBytes) && void 0 !== RI ? RI : hQ)
      }
      const RT = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: II => II,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: hQ,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        sT = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        WT = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        QT = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        TT = II => {
          XQ(II) || FQ(Object.keys(II), (RI => {
            (II => {
              const RI = II.toLowerCase();
              return sT.includes(RI) || QT.some((II => RI.includes(II)))
            })(RI) && (II[RI] = "redacted")
          }))
        },
        eT = ["/s/", "/e/", "/i/"];

      function gT(II, RI, sI, WI) {
        if (XQ(II)) return II;
        let QI = (null == RI ? void 0 : RI["content-length"]) || function(II) {
          return new Blob([II]).size
        }(II);
        return JQ(QI) && (QI = parseInt(QI)), QI > sI ? `[SessionRecording] ${WI} body too large to record (${QI} bytes)` : II
      }

      function MT(II, RI) {
        if (XQ(II)) return II;
        let sI = II;
        return function(II) {
          let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (XQ(II)) return !1;
          if (JQ(II)) {
            if (II = II.trim(), RI ? GQ.test((II || "").replace(/[- ]/g, "")) : function(II) {
                let RI;
                for (uQ.lastIndex = 0; RI = uQ.exec(II);) {
                  const II = RI[2];
                  if (!II) continue;
                  const sI = II.replace(/[- ]/g, "");
                  for (let RI = 0; sI.length > RI; RI++)
                    for (const II of NQ) {
                      const WI = RI + II;
                      if (sI.length >= WI) {
                        const II = sI.slice(RI, WI);
                        if (GQ.test(II) && yQ(II)) return !0
                      }
                    }
                }
                return !1
              }(II)) return !1;
            if (RI ? aQ.test(II) : function(II) {
                let RI;
                for (oQ.lastIndex = 0; RI = oQ.exec(II);) {
                  const II = RI[1],
                    sI = RI[3];
                  if (!(II && sI && PQ.test(II) && PQ.test(sI))) return !0
                }
                return !1
              }(II)) return !1
          }
          return !0
        }(sI, !1) || (sI = "[SessionRecording] " + RI + " body redacted"), FQ(WT, (II => {
          (null == sI ? void 0 : sI.length) && -1 !== (null == sI ? void 0 : sI.indexOf(II)) && (sI = "[SessionRecording] " + RI + " body redacted as might contain: " + II)
        })), sI
      }
      const OT = new WeakSet,
        lT = CQ("[Recorder]"),
        AT = II => "navigation" === II.entryType,
        cT = II => "resource" === II.entryType,
        zT = () => {};

      function JT(II, RI) {
        var sI;
        return AT(RI) && "complete" === (null === (sI = II.document) || void 0 === sI ? void 0 : sI.readyState) && RI.loadEventEnd > 0
      }

      function qT(II, RI) {
        return RI.recordInitialRequests ? II.performance.getEntries().filter((sI => JT(II, sI) || cT(sI) && RI.initiatorTypes.includes(sI.initiatorType))) : RI.performanceEntryTypeToObserve.includes("navigation") ? function(II) {
          var RI;
          return "complete" !== (null === (RI = II.document) || void 0 === RI ? void 0 : RI.readyState) ? [] : II.performance.getEntriesByType("navigation").filter((RI => JT(II, RI)))
        }(II) : []
      }

      function XT(II, RI) {
        return !!RI && (EQ(RI) || RI[II])
      }

      function wT(II) {
        if ("undefined" == typeof Request) return !1;
        if (II instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(II)
        } catch (II) {
          return !1
        }
      }
      const ET = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function kT(II) {
        let {
          type: RI,
          recordBody: sI,
          headers: WI,
          url: QI
        } = II;

        function TI(II) {
          const RI = Object.keys(WI).find((II => "content-type" === II.toLowerCase())),
            sI = RI && WI[RI];
          return II.some((II => null == sI ? void 0 : sI.toLowerCase().includes(II)))
        }
        if (!sI) return !1;
        if (function II(RI) {
            try {
              return "string" == typeof RI ? RI.startsWith("blob:") : RI instanceof URL ? "blob:" === RI.protocol : !!wT(RI) && II(RI.url)
            } catch (II) {
              return !1
            }
          }(QI)) return !1;
        if (TI(ET)) return !1;
        if (EQ(sI)) return !0;
        if (lQ(sI)) return TI(sI);
        const eI = sI[RI];
        return EQ(eI) ? eI : TI(eI)
      }

      function bT(II, RI, sI, WI, QI) {
        return xT.apply(this, arguments)
      }

      function xT() {
        return xT = TI((function*(II, RI, sI, WI, QI) {
          let TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (TI > 10) return lT.warn("Failed to get performance entry for request", {
            url: sI,
            initiatorType: RI
          }), null;
          const eI = function(II, RI) {
            for (let sI = II.length - 1; sI >= 0; sI -= 1)
              if (RI(II[sI])) return II[sI]
          }(II.performance.getEntriesByName(sI), (II => cT(II) && II.initiatorType === RI && (zQ(WI) || II.startTime >= WI) && (zQ(QI) || QI >= II.startTime)));
          return eI || (yield new Promise((II => setTimeout(II, 50 * TI))), bT(II, RI, sI, WI, QI, TI + 1))
        })), xT.apply(this, arguments)
      }

      function ST(II) {
        let {
          body: RI,
          options: sI,
          url: WI
        } = II;
        if (XQ(RI)) return null;
        const {
          hostname: QI,
          isHostDenied: TI
        } = fQ(WI, sI);
        if (TI) return QI + " is in deny list";
        if (JQ(RI)) return RI;
        if ((II => "u" > typeof Document && II instanceof Document)(RI)) return RI.textContent;
        if (kQ(RI)) return function(II) {
          let RI, sI, WI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const QI = [];
          return FQ(II, (function(II, WI) {
            zQ(II) || zQ(WI) || "undefined" === WI || (RI = encodeURIComponent((II => II instanceof File)(II) ? II.name : II.toString()), sI = encodeURIComponent(WI), QI[QI.length] = sI + "=" + RI)
          })), QI.join(WI)
        }(RI);
        if (cQ(RI)) try {
          return JSON.stringify(RI)
        } catch (RI) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(RI)
      }

      function HT(II, RI) {
        let {
          entry: sI,
          method: QI,
          status: TI,
          networkRequest: eI,
          isInitial: gI,
          start: MI,
          end: OI,
          url: lI,
          initiatorType: AI
        } = RI;
        MI = sI ? sI.startTime : MI, OI = sI ? sI.responseEnd : OI;
        const cI = Math.floor(Date.now() - II.performance.now()),
          zI = Math.floor(cI + (MI || 0)),
          JI = [WI(WI({}, sI ? JSON.parse(JSON.stringify(sI.toJSON())) : {
            name: lI
          }), {}, {
            startTime: zQ(MI) ? void 0 : Math.round(MI),
            endTime: zQ(OI) ? void 0 : Math.round(OI),
            timeOrigin: cI,
            timestamp: zI,
            method: QI,
            initiatorType: AI || (sI ? sI.initiatorType : void 0),
            status: TI,
            requestHeaders: eI.requestHeaders,
            requestBody: eI.requestBody,
            responseHeaders: eI.responseHeaders,
            responseBody: eI.responseBody,
            isInitial: gI
          })];
        if ((II => !qQ(II) && ("navigation" === II.entryType || "resource" === II.entryType))(sI))
          for (const WI of sI.serverTiming || []) JI.push({
            timeOrigin: cI,
            timestamp: zI,
            startTime: Math.round(sI.startTime),
            name: WI.name,
            duration: WI.duration,
            entryType: "serverTiming"
          });
        return JI
      }
      const pT = ["video/", "audio/"];

      function vT(II) {
        return cQ(II) && AQ(II.getReader) && AQ(II.tee)
      }
      const KT = "[SessionReplay] Timeout while trying to read body",
        rT = "[SessionReplay] Failed to read body";

      function dT(II) {
        return `${rT}: ${II}`
      }

      function jT(II) {
        return `[SessionReplay] Body too large to record (> ${II} bytes)`
      }

      function nT(II, RI) {
        if (!RI.streamNetworkBody) return function(II) {
          return new Promise((RI => {
            const sI = setTimeout((() => RI(KT)), 500);
            try {
              II.clone().text().then((II => RI(II)), (II => RI(dT(II)))).finally((() => clearTimeout(sI)))
            } catch (II) {
              clearTimeout(sI), RI(rT)
            }
          }))
        }(II);
        const sI = IT(RI);
        return function(II, RI) {
          try {
            var sI, WI;
            const QI = null === (sI = II.headers) || void 0 === sI || null === (WI = sI.get) || void 0 === WI ? void 0 : WI.call(sI, "content-length");
            if (!QI) return !1;
            const TI = parseInt(QI, 10);
            return Number.isFinite(TI) && TI > RI
          } catch (II) {
            return !1
          }
        }(II, sI) ? Promise.resolve(jT(sI)) : function(II, RI) {
          return new Promise((sI => {
            let WI, QI = !1;

            function TI() {
              try {
                null == WI || WI.cancel().catch((() => {}))
              } catch (II) {}
            }

            function eI(II) {
              QI || (QI = !0, clearTimeout(gI), TI(), sI(II))
            }
            const gI = setTimeout((() => eI(KT)), 500);
            let MI;
            try {
              MI = II.clone()
            } catch (II) {
              return void eI(rT)
            }
            const OI = MI.body;
            if (!vT(OI) || "undefined" == typeof TextDecoder) {
              try {
                MI.text().then((II => eI(II)), (II => eI(dT(II))))
              } catch (II) {
                eI(rT)
              }
              return
            }
            try {
              WI = OI.getReader()
            } catch (II) {
              return void eI(rT)
            }
            const lI = [];
            let AI = 0;
            ! function II() {
              WI.read().then((sI => {
                let {
                  done: WI,
                  value: gI
                } = sI;
                if (QI) TI();
                else if (WI) eI((new TextDecoder).decode(function(II, RI) {
                  const sI = new Uint8Array(RI);
                  let WI = 0;
                  for (const QI of II) sI.set(QI, WI), WI += QI.byteLength;
                  return sI
                }(lI, AI)));
                else {
                  if (gI) {
                    if (AI + gI.byteLength > RI) return void eI(jT(RI));
                    AI += gI.byteLength, lI.push(gI)
                  }
                  II()
                }
              }), (II => eI(dT(II))))
            }()
          }))
        }(II, sI)
      }

      function ZT(II) {
        return LT.apply(this, arguments)
      }

      function LT() {
        return (LT = TI((function*(II) {
          let {
            r: RI,
            options: sI,
            url: WI
          } = II;
          const {
            hostname: QI,
            isHostDenied: TI
          } = fQ(WI, sI);
          return TI ? Promise.resolve(QI + " is in deny list") : nT(RI, sI)
        }))).apply(this, arguments)
      }

      function CT(II) {
        return FT.apply(this, arguments)
      }

      function FT() {
        return (FT = TI((function*(II) {
          let {
            r: RI,
            options: sI,
            url: WI
          } = II;
          const QI = function(II) {
            let {
              r: RI,
              options: sI,
              url: WI
            } = II;
            var QI;
            if ("chunked" === RI.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const TI = null === (QI = RI.headers.get("Content-Type")) || void 0 === QI ? void 0 : QI.toLowerCase(),
              eI = pT.some((II => null == TI ? void 0 : TI.startsWith(II)));
            if (TI && eI) return `Content-Type ${TI} is not supported`;
            const {
              hostname: gI,
              isHostDenied: MI
            } = fQ(WI, sI);
            return MI ? gI + " is in deny list" : null
          }({
            r: RI,
            options: sI,
            url: WI
          });
          return qQ(QI) ? nT(RI, sI) : Promise.resolve(QI)
        }))).apply(this, arguments)
      }
      let iT = null;

      function mT(II, RI, sI) {
        if (!("performance" in RI)) return () => {};
        if (iT) return lT.warn("Network observer already initialised, doing nothing"), () => {};
        const QI = sI ? Object.assign({}, RT, sI) : RT;
        let eI = !0,
          gI = !1;
        const MI = RI => {
            if (!eI) return;
            const sI = [];
            let TI = !1;
            RI.requests.forEach((II => {
              const RI = "serverTiming" === II.entryType;
              if (RI && TI) return;
              let WI;
              try {
                WI = QI.maskRequestFn(II)
              } catch (II) {
                return gI || (gI = !0, lT.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(RI || (TI = !0))
              }
              RI || (TI = !WI || (II => !!II && OT.has(II))(WI)), WI && sI.push(WI)
            })), sI.length > 0 && II(WI(WI({}, RI), {}, {
              requests: sI
            }))
          },
          OI = function(II, RI, sI) {
            try {
              II({
                requests: qT(RI, sI).flatMap((II => HT(RI, {
                  entry: II,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (II) {
              lT.error("Failed to capture initial performance entries for network capture", II)
            }
            const WI = RI.PerformanceObserver,
              QI = null == WI ? void 0 : WI.supportedEntryTypes;
            if (!WI || !lQ(QI)) return;
            const TI = QI.filter((II => sI.performanceEntryTypeToObserve.includes(II)));
            if (!TI.length) return;
            const eI = new WI((WI => {
              II({
                requests: WI.getEntries().filter((II => AT(II) || cT(II) && sI.initiatorTypes.includes(II.initiatorType) && (II => !sI.recordBody && !sI.recordHeaders || "xmlhttprequest" !== II.initiatorType && "fetch" !== II.initiatorType)(II))).flatMap((II => HT(RI, {
                  entry: II,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return eI.observe({
              entryTypes: TI
            }), () => {
              eI.disconnect()
            }
          }(MI, RI, QI),
          lI = QI.recordHeaders || QI.recordBody;
        if (!OI && !lI) return eI = !1, zT;
        let AI = () => {},
          cI = () => {};
        return lI && (AI = function(II, RI, sI) {
          if (!sI.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const WI = XT("request", sI.recordHeaders),
            QI = XT("response", sI.recordHeaders),
            TI = tQ(RI.XMLHttpRequest.prototype, "open", (TI => function(eI, gI) {
              let MI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                OI = arguments.length > 3 ? arguments[3] : void 0,
                lI = arguments.length > 4 ? arguments[4] : void 0;
              const AI = this;
              try {
                const TI = new Request(gI),
                  MI = {};
                let OI, lI;
                const cI = {},
                  zI = AI.setRequestHeader.bind(AI);
                AI.setRequestHeader = (II, RI) => (cI[II] = RI, zI(II, RI)), WI && (MI.requestHeaders = cI);
                const JI = AI.send.bind(AI);
                AI.send = II => (kT({
                  type: "request",
                  headers: cI,
                  url: gI,
                  recordBody: sI.recordBody
                }) && (MI.requestBody = ST({
                  body: II,
                  options: sI,
                  url: gI
                })), OI = RI.performance.now(), JI(II));
                const qI = () => {
                    AI.removeEventListener("readystatechange", XI), AI.removeEventListener("error", qI), AI.removeEventListener("abort", qI), AI.removeEventListener("timeout", qI)
                  },
                  XI = () => {
                    if (AI.readyState !== AI.DONE) return;
                    qI(), lI = RI.performance.now();
                    const WI = {};
                    AI.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((II => {
                      const RI = II.split(": "),
                        sI = RI.shift(),
                        QI = RI.join(": ");
                      sI && (WI[sI] = QI)
                    })), QI && (MI.responseHeaders = WI), kT({
                      type: "response",
                      headers: WI,
                      url: gI,
                      recordBody: sI.recordBody
                    }) && (MI.responseBody = ST({
                      body: AI.response,
                      options: sI,
                      url: gI
                    })), bT(RI, "xmlhttprequest", TI.url, OI, lI).then((sI => {
                      II({
                        requests: HT(RI, {
                          entry: sI,
                          method: eI,
                          status: null == AI ? void 0 : AI.status,
                          networkRequest: MI,
                          start: OI,
                          end: lI,
                          url: gI.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                AI.addEventListener("readystatechange", XI), AI.addEventListener("error", qI), AI.addEventListener("abort", qI), AI.addEventListener("timeout", qI)
              } catch (II) {
                lT.error("Failed to instrument XHR for network capture", II)
              }
              TI.call(AI, eI, gI.toString(), MI, OI, lI)
            }));
          return () => {
            TI()
          }
        }(MI, RI, QI), cI = !0 === QI.captureFetchSynchronously ? function(II, RI, sI) {
          if (!sI.initiatorTypes.includes("fetch")) return () => {};
          const WI = XT("request", sI.recordHeaders),
            QI = XT("response", sI.recordHeaders),
            eI = tQ(RI, "fetch", (eI => function(gI, MI) {
              let OI;
              try {
                OI = new Request(gI, MI)
              } catch (II) {
                lT.error("Failed to instrument fetch for network capture", II);
                try {
                  return Promise.resolve(eI(gI, MI))
                } catch (II) {
                  return new Promise(((sI, WI) => WI(II)))
                }
              }
              const lI = {};
              let AI, cI;
              const zI = TI((function*() {
                  try {
                    const II = {};
                    OI.headers.forEach(((RI, sI) => {
                      II[sI] = RI
                    })), WI && (lI.requestHeaders = II), !vT(null == MI ? void 0 : MI.body) && kT({
                      type: "request",
                      headers: II,
                      url: gI,
                      recordBody: sI.recordBody
                    }) && (lI.requestBody = yield ZT({
                      r: OI,
                      options: sI,
                      url: gI
                    }))
                  } catch (II) {
                    lT.error("Failed to record fetch request for network capture", II)
                  }
                }))(),
                JI = (qI = TI((function*(II) {
                  try {
                    const RI = {};
                    II.headers.forEach(((II, sI) => {
                      RI[sI] = II
                    })), QI && (lI.responseHeaders = RI), kT({
                      type: "response",
                      headers: RI,
                      url: gI,
                      recordBody: sI.recordBody
                    }) && (lI.responseBody = yield CT({
                      r: II,
                      options: sI,
                      url: gI
                    }))
                  } catch (II) {
                    lT.error("Failed to record fetch response for network capture", II)
                  }
                })), function(II) {
                  return qI.apply(this, arguments)
                });
              var qI;
              try {
                AI = RI.performance.now()
              } catch (II) {}
              let XI;
              try {
                XI = wT(gI) ? eI(OI) : eI(gI, MI)
              } catch (II) {
                XI = new Promise(((sI, WI) => WI(II)))
              }
              const wI = Promise.resolve(XI).then((II => {
                try {
                  cI = RI.performance.now()
                } catch (II) {}
                return {
                  status: "fulfilled",
                  response: II
                }
              }), (II => ({
                status: "rejected",
                error: II
              })));
              return TI((function*() {
                let sI;
                try {
                  yield zI;
                  const II = yield wI;
                  if ("rejected" === II.status) throw II.error;
                  return sI = II.response, yield JI(sI), sI
                } finally {
                  (WI = sI, bT(RI, "fetch", OI.url, AI, cI).then((sI => {
                    II({
                      requests: HT(RI, {
                        entry: sI,
                        method: OI.method,
                        status: null == WI ? void 0 : WI.status,
                        networkRequest: lI,
                        start: AI,
                        end: cI,
                        url: OI.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var WI
              }))()
            }));
          return () => {
            eI()
          }
        }(MI, RI, QI) : function(II, RI, sI) {
          if (!sI.initiatorTypes.includes("fetch")) return () => {};
          const WI = XT("request", sI.recordHeaders),
            QI = XT("response", sI.recordHeaders),
            eI = tQ(RI, "fetch", (eI => function() {
              var gI = TI((function*(TI, gI) {
                let MI, OI;
                try {
                  MI = new Request(TI, gI)
                } catch (II) {
                  return lT.error("Failed to instrument fetch for network capture", II), eI(TI, gI)
                }
                const lI = {};
                let AI, cI;
                try {
                  try {
                    const II = {};
                    MI.headers.forEach(((RI, sI) => {
                      II[sI] = RI
                    })), WI && (lI.requestHeaders = II), !vT(null == gI ? void 0 : gI.body) && kT({
                      type: "request",
                      headers: II,
                      url: TI,
                      recordBody: sI.recordBody
                    }) && (lI.requestBody = yield ZT({
                      r: MI,
                      options: sI,
                      url: TI
                    }))
                  } catch (II) {
                    lT.error("Failed to record fetch request for network capture", II)
                  }
                  AI = RI.performance.now(), OI = wT(TI) ? yield eI(MI): yield eI(TI, gI), cI = RI.performance.now();
                  try {
                    const II = {};
                    OI.headers.forEach(((RI, sI) => {
                      II[sI] = RI
                    })), QI && (lI.responseHeaders = II), kT({
                      type: "response",
                      headers: II,
                      url: TI,
                      recordBody: sI.recordBody
                    }) && (lI.responseBody = yield CT({
                      r: OI,
                      options: sI,
                      url: TI
                    }))
                  } catch (II) {
                    lT.error("Failed to record fetch response for network capture", II)
                  }
                  return OI
                } finally {
                  bT(RI, "fetch", MI.url, AI, cI).then((sI => {
                    II({
                      requests: HT(RI, {
                        entry: sI,
                        method: MI.method,
                        status: null == OI ? void 0 : OI.status,
                        networkRequest: lI,
                        start: AI,
                        end: cI,
                        url: MI.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(II, RI) {
                return gI.apply(this, arguments)
              }
            }()));
          return () => {
            eI()
          }
        }(MI, RI, QI)), iT = () => {
          eI = !1, null == OI || OI(), AI(), cI(), iT = null
        }, iT
      }
      const VT = "$replay_override_sampling",
        DT = "$replay_override_linked_flag",
        BT = "$replay_override_url_trigger",
        tT = "$replay_override_event_trigger",
        fT = "$session_is_sampled",
        YT = "$session_recording_url_trigger_activated_session",
        UT = "$session_recording_event_trigger_activated_session",
        GT = "$posthog_sr_group_event_trigger_",
        uT = "$posthog_sr_group_url_trigger_",
        NT = "$sess_rec_flush_size",
        aT = "$sdk_debug_replay_event_trigger_status",
        oT = "$sdk_debug_replay_linked_flag_trigger_status",
        PT = "$sdk_debug_replay_matched_recording_trigger_groups",
        yT = "$sdk_debug_replay_pending_trigger_conditions",
        hT = "$sdk_debug_replay_remote_trigger_matching_config",
        Ie = "$sdk_debug_replay_trigger_groups_count",
        Re = "$sdk_debug_replay_url_trigger_status",
        se = "$sdk_debug_rrweb_attached",
        We = "$sdk_debug_rrweb_start_attempted",
        Qe = "$session_recording_start_reason",
        Te = "disabled",
        ee = "sampled",
        ge = "active",
        Me = "buffering",
        Oe = "paused",
        le = "rrweb_error",
        Ae = "trigger_activated",
        ce = "trigger_pending",
        ze = "trigger_disabled";

      function Je(II, RI, sI, WI, QI, TI) {
        return 0 === RI ? ze : (null == II ? void 0 : II.get_property(sI ? WI + sI : QI)) === TI ? Ae : ce
      }

      function qe(II, RI, sI) {
        return RI.some((RI => {
          var WI;
          return "regex" === RI.matching && (null !== (WI = null == sI ? void 0 : sI.get(RI.url)) && void 0 !== WI ? WI : new RegExp(RI.url)).test(II)
        }))
      }

      function Xe(II) {
        return II.includes("trigger_activated") ? Ae : II.includes("trigger_pending") ? ce : ze
      }

      function we(II) {
        const RI = new Set(II);
        switch (RI.delete(ze), RI.size) {
          case 0:
            return ze;
          case 1:
            return Array.from(RI)[0];
          default:
            return ce
        }
      }
      var Ee = class {
          constructor(II) {
            this.q = II
          }
          triggerStatus(II) {
            return Xe(this.q.map((RI => RI.triggerStatus(II))))
          }
          triggerStatusNoSideEffects(II) {
            return Xe(this.q.map((RI => RI.triggerStatusNoSideEffects(II))))
          }
          stop() {
            this.q.forEach((II => II.stop()))
          }
        },
        ke = class {
          constructor(II) {
            this.q = II
          }
          triggerStatus(II) {
            return we(this.q.map((RI => RI.triggerStatus(II))))
          }
          triggerStatusNoSideEffects(II) {
            return we(this.q.map((RI => RI.triggerStatusNoSideEffects(II))))
          }
          stop() {
            this.q.forEach((II => II.stop()))
          }
        },
        be = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return Ae
          }
          stop() {}
        };
      const xe = II => "sessionRecording" in II;
      var Se = class {
          constructor(II, RI) {
            this._instance = II, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = RI
          }
          onConfig(II) {
            var RI, sI;
            this.j = (xe(II) ? cQ(II.sessionRecording) ? null === (RI = II.sessionRecording) || void 0 === RI ? void 0 : RI.urlTriggers : [] : null == II ? void 0 : II.urlTriggers) || [], this.B = (xe(II) ? cQ(II.sessionRecording) ? null === (sI = II.sessionRecording) || void 0 === sI ? void 0 : sI.urlBlocklist : [] : null == II ? void 0 : II.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const II of this.j)
              if ("regex" === II.matching && !this.H.has(II.url)) try {
                this.H.set(II.url, new RegExp(II.url))
              } catch (RI) {
                LQ.error("Invalid URL trigger regex pattern:", II.url, RI)
              }
            for (const II of this.B)
              if ("regex" === II.matching && !this.U.has(II.url)) try {
                this.U.set(II.url, new RegExp(II.url))
              } catch (RI) {
                LQ.error("Invalid URL blocklist regex pattern:", II.url, RI)
              }
          }
          onRemoteConfig(II) {
            this.onConfig(II)
          }
          Z(II) {
            return Je(this._instance, this.j.length, this.V, uT, YT, II)
          }
          triggerStatus(II) {
            const RI = this.triggerStatusNoSideEffects(II);
            return this._instance.register_for_session({
              [Re]: RI
            }), RI
          }
          triggerStatusNoSideEffects(II) {
            return this.Z(II)
          }
          isCurrentUrlBlocked() {
            const II = YQ(this._instance);
            if (!II) return !1;
            try {
              return qe(II, this.B, this.U)
            } catch (II) {
              return !0
            }
          }
          checkUrlBlocklist(II, RI) {
            const sI = YQ(this._instance);
            if (!sI) return;
            if (sI === this.W) return;
            this.W = sI;
            const WI = this.urlBlocked,
              QI = qe(sI, this.B, this.U);
            WI && QI || (QI && !WI ? II() : !QI && WI && RI())
          }
          checkUrlTriggerConditions(II, RI, sI, WI) {
            const QI = YQ(this._instance);
            if (!QI) return;
            if (QI === this.W) return;
            this.W = QI;
            const TI = this.urlBlocked,
              eI = qe(QI, this.B, this.U);
            eI && !TI ? II() : !eI && TI && RI();
            const gI = this.Z(WI) === Ae,
              MI = qe(QI, this.j, this.H);
            !gI && MI && sI("url", QI)
          }
          stop() {
            this.W = ""
          }
        },
        He = class {
          constructor(II) {
            this._instance = II, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const II = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [oT]: II
            }), II
          }
          triggerStatusNoSideEffects() {
            let II = ce;
            return XQ(this.linkedFlag) && (II = ze), this.linkedFlagSeen && (II = Ae), II
          }
          onConfig(II, RI) {
            var sI;
            if (this.linkedFlag = (xe(II) ? cQ(II.sessionRecording) ? null === (sI = II.sessionRecording) || void 0 === sI ? void 0 : sI.linkedFlag : null : null == II ? void 0 : II.linkedFlag) || null, !XQ(this.linkedFlag) && !this.linkedFlagSeen) {
              const II = JQ(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                sI = JQ(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((WI, QI) => {
                let TI = !1;
                if (cQ(QI) && II in QI) {
                  const RI = QI[II];
                  TI = EQ(RI) ? !0 === RI : sI ? RI === sI : !!RI
                }
                const eI = TI && !this.linkedFlagSeen;
                this.linkedFlagSeen = TI, eI && RI(II, sI)
              }))
            }
          }
          onRemoteConfig(II, RI) {
            this.onConfig(II, RI)
          }
          stop() {
            this.J()
          }
        },
        pe = class {
          constructor(II, RI) {
            this._instance = II, this.K = [], this.V = RI
          }
          onConfig(II) {
            var RI;
            this.K = (xe(II) ? cQ(II.sessionRecording) ? null === (RI = II.sessionRecording) || void 0 === RI ? void 0 : RI.eventTriggers : [] : null == II ? void 0 : II.eventTriggers) || []
          }
          onRemoteConfig(II) {
            this.onConfig(II)
          }
          X(II) {
            return Je(this._instance, this.K.length, this.V, GT, UT, II)
          }
          triggerStatus(II) {
            const RI = this.triggerStatusNoSideEffects(II);
            return this._instance.register_for_session({
              [aT]: RI
            }), RI
          }
          triggerStatusNoSideEffects(II) {
            return this.X(II)
          }
          checkEventTriggerConditions(II, RI, sI) {
            if (0 === this.K.length) return;
            const WI = this.X(sI) === Ae,
              QI = this.K.includes(II);
            !WI && QI && RI("event", II)
          }
          stop() {}
        },
        ve = class {
          constructor(II, RI, sI) {
            if (this._instance = II, this.group = RI, this.Y = new Se(II, RI.id), this.tt = new pe(II, RI.id), this.et = new He(II), RI.conditions.events && RI.conditions.events.length > 0 || RI.conditions.urls && RI.conditions.urls.length > 0 || RI.conditions.flag) {
              const II = (RI.conditions.events || []).map((II => II.name)),
                WI = {
                  urlTriggers: RI.conditions.urls || [],
                  eventTriggers: II,
                  linkedFlag: RI.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(WI), this.tt.onConfig(WI), this.et.onConfig(WI, sI);
              const QI = [this.tt, this.Y, this.et];
              this.nt = "any" === RI.conditions.matchType ? new Ee(QI) : new ke(QI)
            } else this.nt = new be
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
                status: RI
              } = II;
              return RI === ce
            })).map((II => {
              let {
                label: RI
              } = II;
              return RI
            }))
          }
          checkEventTriggerConditions(II, RI, sI) {
            this.tt.checkEventTriggerConditions(II, RI, sI)
          }
          checkUrlTriggerConditions(II, RI, sI, WI) {
            this.Y.checkUrlTriggerConditions(II, RI, sI, WI)
          }
          activateTrigger(II, RI) {
            var sI;
            const WI = "url" === II ? uT + this.group.id : GT + this.group.id;
            null === (sI = this._instance.persistence) || void 0 === sI || sI.register({
              [WI]: RI
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function Ke(II) {
        if (II.rrwebError) return le;
        if (!II.receivedFlags) return Me;
        if (!II.isRecordingEnabled) return Te;
        if (II.urlTriggerMatching.urlBlocked) return Oe;
        const RI = !0 === II.isSampled,
          sI = new Ee([II.eventTriggerMatching, II.urlTriggerMatching, II.linkedFlagMatching]).triggerStatus(II.sessionId);
        return RI ? ee : "trigger_activated" === sI ? ge : "trigger_pending" === sI ? Me : !1 === II.isSampled ? Te : ge
      }

      function re(II) {
        if (II.rrwebError) return le;
        if (!II.receivedFlags) return Me;
        if (!II.isRecordingEnabled) return Te;
        if (II.urlTriggerMatching.urlBlocked) return Oe;
        const RI = new ke([II.eventTriggerMatching, II.urlTriggerMatching, II.linkedFlagMatching]).triggerStatus(II.sessionId),
          sI = RI !== ze,
          WI = EQ(II.isSampled);
        return sI && "trigger_pending" === RI ? Me : sI && "trigger_disabled" === RI || WI && !II.isSampled ? Te : !0 === II.isSampled ? ee : ge
      }

      function de() {
        const II = [];
        return function(RI, sI) {
          if (cQ(sI) || lQ(sI)) {
            for (; II.length > 0 && II[II.length - 1] !== this;) II.pop();
            return II.includes(sI) ? "[Circular]" : (II.push(sI), sI)
          }
          return sI
        }
      }

      function je(II) {
        try {
          const RI = JSON.stringify(II, de());
          return RI ? new Blob([RI]).size : 0
        } catch (II) {
          return -1
        }
      }

      function ne(II) {
        if (qQ(II)) return 4;
        if (zQ(II)) return 0;
        switch (typeof II) {
          case "string":
            return II.length + 2;
          case "number":
            return String(II).length;
          case "boolean":
            return II ? 4 : 5;
          case "object": {
            if (lQ(II)) {
              let RI = 2;
              for (let sI = 0; II.length > sI; sI++) {
                sI > 0 && (RI += 1);
                const WI = II[sI];
                RI += zQ(WI) || qQ(WI) ? 4 : ne(WI)
              }
              return RI
            }
            const RI = II;
            let sI = 2,
              WI = !0;
            for (const II in RI) {
              if (!{}.hasOwnProperty.call(RI, II)) continue;
              const QI = RI[II];
              zQ(QI) || (WI || (sI += 1), WI = !1, sI += II.length + 3 + ne(QI))
            }
            return sI
          }
          default:
            return 0
        }
      }

      function Ze(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (II.size >= RI && II.data.length > 1) {
          const RI = Math.floor(II.data.length / 2),
            sI = II.sizes.slice(0, RI),
            WI = II.sizes.slice(RI);
          return [Ze({
            size: sI.reduce(((II, RI) => II + RI), 0),
            data: II.data.slice(0, RI),
            sizes: sI,
            sessionId: II.sessionId,
            windowId: II.windowId
          }), Ze({
            size: WI.reduce(((II, RI) => II + RI), 0),
            data: II.data.slice(RI),
            sizes: WI,
            sessionId: II.sessionId,
            windowId: II.windowId
          })].flatMap((II => II))
        }
        return [II]
      }
      var Le = Uint8Array,
        Ce = Uint16Array,
        Fe = Uint32Array,
        ie = new Le([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        me = new Le([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        Ve = new Le([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        De = function(II, RI) {
          for (var sI = new Ce(31), WI = 0; 31 > WI; ++WI) sI[WI] = RI += 1 << II[WI - 1];
          var QI = new Fe(sI[30]);
          for (WI = 1; 30 > WI; ++WI)
            for (var TI = sI[WI]; sI[WI + 1] > TI; ++TI) QI[TI] = TI - sI[WI] << 5 | WI;
          return [sI, QI]
        },
        Be = De(ie, 2),
        te = Be[1];
      Be[0][28] = 258, te[258] = 28;
      for (var fe = De(me, 0)[1], Ye = new Ce(32768), Ue = 0; 32768 > Ue; ++Ue) {
        var Ge = (43690 & Ue) >>> 1 | (21845 & Ue) << 1;
        Ye[Ue] = ((65280 & (Ge = (61680 & (Ge = (52428 & Ge) >>> 2 | (13107 & Ge) << 2)) >>> 4 | (3855 & Ge) << 4)) >>> 8 | (255 & Ge) << 8) >>> 1
      }
      var ue = function(II, RI, sI) {
          for (var WI = II.length, QI = 0, TI = new Ce(RI); WI > QI; ++QI) ++TI[II[QI] - 1];
          var eI, gI = new Ce(RI);
          for (QI = 0; RI > QI; ++QI) gI[QI] = gI[QI - 1] + TI[QI - 1] << 1;
          if (sI) {
            eI = new Ce(1 << RI);
            var MI = 15 - RI;
            for (QI = 0; WI > QI; ++QI)
              if (II[QI])
                for (var OI = QI << 4 | II[QI], lI = RI - II[QI], AI = gI[II[QI] - 1]++ << lI, cI = AI | (1 << lI) - 1; cI >= AI; ++AI) eI[Ye[AI] >>> MI] = OI
          } else
            for (eI = new Ce(WI), QI = 0; WI > QI; ++QI) eI[QI] = Ye[gI[II[QI] - 1]++] >>> 15 - II[QI];
          return eI
        },
        Ne = new Le(288);
      for (Ue = 0; 144 > Ue; ++Ue) Ne[Ue] = 8;
      for (Ue = 144; 256 > Ue; ++Ue) Ne[Ue] = 9;
      for (Ue = 256; 280 > Ue; ++Ue) Ne[Ue] = 7;
      for (Ue = 280; 288 > Ue; ++Ue) Ne[Ue] = 8;
      var ae = new Le(32);
      for (Ue = 0; 32 > Ue; ++Ue) ae[Ue] = 5;
      var oe = ue(Ne, 9, 0),
        Pe = ue(ae, 5, 0),
        ye = function(II) {
          return (II / 8 | 0) + (7 & II && 1)
        },
        he = function(II, RI, sI) {
          (null == RI || 0 > RI) && (RI = 0), (null == sI || sI > II.length) && (sI = II.length);
          var WI = new(II instanceof Ce ? Ce : II instanceof Fe ? Fe : Le)(sI - RI);
          return WI.set(II.subarray(RI, sI)), WI
        },
        Ig = function(II, RI, sI) {
          var WI = RI / 8 | 0;
          II[WI] |= sI <<= 7 & RI, II[WI + 1] |= sI >>> 8
        },
        Rg = function(II, RI, sI) {
          var WI = RI / 8 | 0;
          II[WI] |= sI <<= 7 & RI, II[WI + 1] |= sI >>> 8, II[WI + 2] |= sI >>> 16
        },
        sg = function(II, RI) {
          for (var sI = [], WI = 0; II.length > WI; ++WI) II[WI] && sI.push({
            s: WI,
            f: II[WI]
          });
          var QI = sI.length,
            TI = sI.slice();
          if (!QI) return [new Le(0), 0];
          if (1 == QI) {
            var eI = new Le(sI[0].s + 1);
            return eI[sI[0].s] = 1, [eI, 1]
          }
          sI.sort((function(II, RI) {
            return II.f - RI.f
          })), sI.push({
            s: -1,
            f: 25001
          });
          var gI = sI[0],
            MI = sI[1],
            OI = 0,
            lI = 1,
            AI = 2;
          for (sI[0] = {
              s: -1,
              f: gI.f + MI.f,
              l: gI,
              r: MI
            }; lI != QI - 1;) gI = sI[sI[AI].f > sI[OI].f ? OI++ : AI++], MI = sI[OI != lI && sI[AI].f > sI[OI].f ? OI++ : AI++], sI[lI++] = {
            s: -1,
            f: gI.f + MI.f,
            l: gI,
            r: MI
          };
          var cI = TI[0].s;
          for (WI = 1; QI > WI; ++WI) TI[WI].s > cI && (cI = TI[WI].s);
          var zI = new Ce(cI + 1),
            JI = Wg(sI[lI - 1], zI, 0);
          if (JI > RI) {
            WI = 0;
            var qI = 0,
              XI = JI - RI,
              wI = 1 << XI;
            for (TI.sort((function(II, RI) {
                return zI[RI.s] - zI[II.s] || II.f - RI.f
              })); QI > WI; ++WI) {
              var EI = TI[WI].s;
              if (RI >= zI[EI]) break;
              qI += wI - (1 << JI - zI[EI]), zI[EI] = RI
            }
            for (qI >>>= XI; qI > 0;) {
              var kI = TI[WI].s;
              RI > zI[kI] ? qI -= 1 << RI - zI[kI]++ - 1 : ++WI
            }
            for (; WI >= 0 && qI; --WI) {
              var bI = TI[WI].s;
              zI[bI] == RI && (--zI[bI], ++qI)
            }
            JI = RI
          }
          return [new Le(zI), JI]
        },
        Wg = function(II, RI, sI) {
          return -1 == II.s ? Math.max(Wg(II.l, RI, sI + 1), Wg(II.r, RI, sI + 1)) : RI[II.s] = sI
        },
        Qg = function(II) {
          for (var RI = II.length; RI && !II[--RI];);
          for (var sI = new Ce(++RI), WI = 0, QI = II[0], TI = 1, eI = function(II) {
              sI[WI++] = II
            }, gI = 1; RI >= gI; ++gI)
            if (II[gI] == QI && gI != RI) ++TI;
            else {
              if (!QI && TI > 2) {
                for (; TI > 138; TI -= 138) eI(32754);
                TI > 2 && (eI(TI > 10 ? TI - 11 << 5 | 28690 : TI - 3 << 5 | 12305), TI = 0)
              } else if (TI > 3) {
                for (eI(QI), --TI; TI > 6; TI -= 6) eI(8304);
                TI > 2 && (eI(TI - 3 << 5 | 8208), TI = 0)
              }
              for (; TI--;) eI(QI);
              TI = 1, QI = II[gI]
            } return [sI.subarray(0, WI), RI]
        },
        Tg = function(II, RI) {
          for (var sI = 0, WI = 0; RI.length > WI; ++WI) sI += II[WI] * RI[WI];
          return sI
        },
        eg = function(II, RI, sI) {
          var WI = sI.length,
            QI = ye(RI + 2);
          II[QI] = 255 & WI, II[QI + 1] = WI >>> 8, II[QI + 2] = 255 ^ II[QI], II[QI + 3] = 255 ^ II[QI + 1];
          for (var TI = 0; WI > TI; ++TI) II[QI + TI + 4] = sI[TI];
          return 8 * (QI + 4 + WI)
        },
        gg = function(II, RI, sI, WI, QI, TI, eI, gI, MI, OI, lI) {
          Ig(RI, lI++, sI), ++QI[256];
          for (var AI = sg(QI, 15), cI = AI[0], zI = AI[1], JI = sg(TI, 15), qI = JI[0], XI = JI[1], wI = Qg(cI), EI = wI[0], kI = wI[1], bI = Qg(qI), xI = bI[0], SI = bI[1], HI = new Ce(19), pI = 0; EI.length > pI; ++pI) HI[31 & EI[pI]]++;
          for (pI = 0; xI.length > pI; ++pI) HI[31 & xI[pI]]++;
          for (var vI = sg(HI, 7), KI = vI[0], rI = vI[1], dI = 19; dI > 4 && !KI[Ve[dI - 1]]; --dI);
          var jI, nI, ZI, LI, CI = OI + 5 << 3,
            FI = Tg(QI, Ne) + Tg(TI, ae) + eI,
            iI = Tg(QI, cI) + Tg(TI, qI) + eI + 14 + 3 * dI + Tg(HI, KI) + (2 * HI[16] + 3 * HI[17] + 7 * HI[18]);
          if (FI >= CI && iI >= CI) return eg(RI, lI, II.subarray(MI, MI + OI));
          if (Ig(RI, lI, 1 + (FI > iI)), lI += 2, FI > iI) {
            jI = ue(cI, zI, 0), nI = cI, ZI = ue(qI, XI, 0), LI = qI;
            var mI = ue(KI, rI, 0);
            for (Ig(RI, lI, kI - 257), Ig(RI, lI + 5, SI - 1), Ig(RI, lI + 10, dI - 4), lI += 14, pI = 0; dI > pI; ++pI) Ig(RI, lI + 3 * pI, KI[Ve[pI]]);
            lI += 3 * dI;
            for (var VI = [EI, xI], DI = 0; 2 > DI; ++DI) {
              var BI = VI[DI];
              for (pI = 0; BI.length > pI; ++pI) Ig(RI, lI, mI[tI = 31 & BI[pI]]), lI += KI[tI], tI > 15 && (Ig(RI, lI, BI[pI] >>> 5 & 127), lI += BI[pI] >>> 12)
            }
          } else jI = oe, nI = Ne, ZI = Pe, LI = ae;
          for (pI = 0; gI > pI; ++pI)
            if (WI[pI] > 255) {
              var tI;
              Rg(RI, lI, jI[257 + (tI = WI[pI] >>> 18 & 31)]), lI += nI[tI + 257], tI > 7 && (Ig(RI, lI, WI[pI] >>> 23 & 31), lI += ie[tI]);
              var fI = 31 & WI[pI];
              Rg(RI, lI, ZI[fI]), lI += LI[fI], fI > 3 && (Rg(RI, lI, WI[pI] >>> 5 & 8191), lI += me[fI])
            } else Rg(RI, lI, jI[WI[pI]]), lI += nI[WI[pI]];
          return Rg(RI, lI, jI[256]), lI + nI[256]
        },
        Mg = new Fe([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        Og = (new Le(0), function() {
          for (var II = new Fe(256), RI = 0; 256 > RI; ++RI) {
            for (var sI = RI, WI = 9; --WI;) sI = (1 & sI && 3988292384) ^ sI >>> 1;
            II[RI] = sI
          }
          return II
        }()),
        lg = function(II, RI, sI) {
          for (; sI; ++RI) II[RI] = sI, sI >>>= 8
        };

      function Ag(II, RI) {
        var sI = "";
        if (!RI && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(II);
        for (var WI = 0; II.length > WI;) {
          var QI = II[WI++];
          128 > QI || RI ? sI += String.fromCharCode(QI) : 224 > QI ? sI += String.fromCharCode((31 & QI) << 6 | 63 & II[WI++]) : 240 > QI ? sI += String.fromCharCode((15 & QI) << 12 | (63 & II[WI++]) << 6 | 63 & II[WI++]) : (QI = ((15 & QI) << 18 | (63 & II[WI++]) << 12 | (63 & II[WI++]) << 6 | 63 & II[WI++]) - 65536, sI += String.fromCharCode(55296 | QI >> 10, 56320 | 1023 & QI))
        }
        return sI
      }
      var cg = class {
        constructor(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var sI, WI, QI, TI;
          this._rrweb = II, this.it = RI, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const II = Date.now(),
              RI = II - this.ot;
            RI > 0 ? (this.ct = Math.min(this.dt, this.ct + RI / 1e3 * this.ht), this.ot = II) : this.ot = II
          }, this.ft = II => {
            if (!this.rt[II]) {
              var RI, sI;
              this.rt[II] = !0;
              const WI = this.vt(II);
              null === (RI = (sI = this.it).onBlockedNode) || void 0 === RI || RI.call(sI, II, WI)
            }
          }, this.yt = II => {
            const RI = this.vt(II);
            if ("svg" !== (null == RI ? void 0 : RI.nodeName) && RI instanceof Element) {
              const II = RI.closest("svg");
              if (II) return [this._rrweb.mirror.getId(II), II]
            }
            return [II, RI]
          }, this.vt = II => this._rrweb.mirror.mTI(II), this.bt = II => {
            var RI, sI, WI, QI, TI, eI, gI, MI;
            return (null !== (RI = null === (sI = II.removes) || void 0 === sI ? void 0 : sI.length) && void 0 !== RI ? RI : 0) + (null !== (WI = null === (QI = II.attributes) || void 0 === QI ? void 0 : QI.length) && void 0 !== WI ? WI : 0) + (null !== (TI = null === (eI = II.texts) || void 0 === eI ? void 0 : eI.length) && void 0 !== TI ? TI : 0) + (null !== (gI = null === (MI = II.adds) || void 0 === MI ? void 0 : MI.length) && void 0 !== gI ? gI : 0)
          }, this.throttleMutations = II => {
            if (3 !== II.type || 0 !== II.data.source) return II;
            const RI = II.data,
              sI = this.bt(RI);
            if (RI.attributes) {
              const II = RI.attributes.length;
              RI.attributes = RI.attributes.filter((II => {
                const [RI] = this.yt(II.id);
                return !this.wt.consumeRateLimit(RI) && II
              }));
              const sI = II - RI.attributes.length;
              var WI, QI;
              sI > 0 && (null === (WI = (QI = this.it).onDroppedAttributeMutations) || void 0 === WI || WI.call(QI, sI))
            }
            const TI = this.bt(RI);
            if (0 === TI && sI !== TI) return;
            if (this.kt) return II;
            this.ut();
            const eI = ne(II);
            var gI, MI;
            return eI > this.ct ? (null === (gI = (MI = this.it).onDroppedOversizedMutation) || void 0 === gI || gI.call(MI, eI), void this._t()) : (this.ct -= eI, II)
          }, this._t = () => {
            if (this.St) return;
            const II = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var II, RI;
              this.St = void 0, this.st = Date.now(), null === (II = (RI = this.it).requestFullSnapshot) || void 0 === II || II.call(RI)
            }), II)
          }, this.wt = new xQ({
            bucketSize: null !== (sI = this.it.bucketSize) && void 0 !== sI ? sI : 100,
            refillRate: null !== (WI = this.it.refillRate) && void 0 !== WI ? WI : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: LQ
          }), this.dt = null !== (QI = this.it.bytesBucketSize) && void 0 !== QI ? QI : 0, this.ht = null !== (TI = this.it.bytesRefillRate) && void 0 !== TI ? TI : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const eI = this.it.resyncIntervalMs;
          this.xt = wQ(eI) && Number.isFinite(eI) && eI > 0 ? eI : 3e5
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
        return wQ(II) && isFinite(II) && Math.floor(II) === II
      }), RQ && !zQ(RQ.crypto) && crypto;
      let zg = null;
      const Jg = {
        At() {
          if (!qQ(zg)) return zg;
          if (zg = !0, zQ(RQ)) zg = !1;
          else try {
            const II = "__support__";
            Jg.$t(II, "xyz"), '"xyz"' !== Jg.Ot(II) && (zg = !1), Jg.Pt(II)
          } catch (II) {
            zg = !1
          }
          return zg
        },
        Lt(II) {
          LQ.error("sessionStorage error: ", II)
        },
        Ot(II) {
          try {
            return null == RQ ? void 0 : RQ.sessionStorage.getItem(II)
          } catch (II) {
            Jg.Lt(II)
          }
          return null
        },
        Dt(II) {
          try {
            return JSON.parse(Jg.Ot(II)) || null
          } catch (II) {}
          return null
        },
        $t(II, RI) {
          try {
            return null == RQ || RQ.sessionStorage.setItem(II, JSON.stringify(RI)), !0
          } catch (II) {
            Jg.Lt(II)
          }
          return !1
        },
        Pt(II) {
          try {
            null == RQ || RQ.sessionStorage.removeItem(II)
          } catch (II) {
            Jg.Lt(II)
          }
        }
      };
      nQ.DEBUG = !1, nQ.LIB_VERSION = "1.438.7", nQ.LIB_NAME = "web";
      var qg = nQ,
        Xg = class {
          constructor(II) {
            if (!II.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = II.get_property.bind(II), this.Nt = II.persistence.set_property.bind(II.persistence)
          }
          trackSize(II, RI) {
            this.Nt(NT, {
              sessionId: II,
              size: this.currentTrackedSize(II) + RI
            })
          }
          currentTrackedSize(II) {
            const RI = this.Ft(NT);
            return cQ(sI = RI) && JQ(sI.sessionId) && wQ(sI.size) && RI.sessionId === II ? RI.size : 0;
            var sI
          }
        };

      function wg(II, RI) {
        return function(II) {
          let RI = 0;
          for (let sI = 0; II.length > sI; sI++) RI = (RI << 5) - RI + II.charCodeAt(sI), RI |= 0;
          return Math.abs(RI)
        }(II) % 100 < bQ(100 * RI, 0, 100, LQ)
      }
      const Eg = (II, RI) => {
          if (!(II => {
              try {
                new RegExp(II)
              } catch (II) {
                return !1
              }
              return !0
            })(RI)) return !1;
          try {
            return new RegExp(RI).test(II)
          } catch (II) {
            return !1
          }
        },
        kg = II => II.toLowerCase(),
        bg = {
          exact: (II, RI) => RI.some((RI => II.some((II => RI === II)))),
          is_not: (II, RI) => RI.every((RI => II.every((II => RI !== II)))),
          regex: (II, RI) => RI.some((RI => II.some((II => Eg(RI, II))))),
          not_regex: (II, RI) => RI.every((RI => II.every((II => !Eg(RI, II))))),
          icontains: (II, RI) => RI.map(kg).some((RI => II.map(kg).some((II => RI.includes(II))))),
          not_icontains: (II, RI) => RI.map(kg).every((RI => II.map(kg).every((II => !RI.includes(II))))),
          gt: (II, RI) => RI.some((RI => {
            const sI = parseFloat(RI);
            return !isNaN(sI) && II.some((II => sI > parseFloat(II)))
          })),
          lt: (II, RI) => RI.some((RI => {
            const sI = parseFloat(RI);
            return !isNaN(sI) && II.some((II => sI < parseFloat(II)))
          }))
        },
        xg = new Set(["is_not", "not_icontains", "not_regex"]);

      function Sg(II, RI, sI) {
        return !II || 0 === II.length || II.every((II => {
          const WI = "person" === II.type ? sI : RI,
            QI = null == WI ? void 0 : WI[II.key],
            TI = II.operator || "exact";
          if (zQ(QI) || qQ(QI)) return xg.has(TI);
          const eI = bg[TI];
          return !!eI && !zQ(II.value) && !qQ(II.value) && eI(lQ(II.value) ? II.value.map(String) : [String(II.value)], lQ(QI) ? QI.map(String) : [String(QI)])
        }))
      }
      const Hg = CQ("[SessionRecording]");

      function pg(II, RI) {
        return RI ? II : "!" + II
      }

      function vg(II, RI) {
        return II === RI || II !== "!" + RI && null
      }
      var Kg = class {
          constructor(II, RI, sI, WI, QI, TI, eI) {
            this._instance = II, this.Y = RI, this.tt = sI, this.et = WI, this.qt = QI, this.jt = TI, this.Bt = eI, this.zt = null, this.Ht = re
          }
          onRemoteConfig(II) {
            this.zt = wQ(II.sampleRate) ? II.sampleRate : null, "any" === II.triggerMatchType ? (this.Ut = new Ee([this.tt, this.Y]), this.Ht = Ke) : (this.Ut = new ke([this.tt, this.Y]), this.Ht = re), this._instance.register_for_session({
              [hT]: II.triggerMatchType
            }), this.Y.onConfig(II), this.tt.onConfig(II), this.et.onConfig(II, ((II, RI) => {
              this.qt("linked_flag_matched", {
                flag: II,
                variant: RI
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
            const RI = this._instance.get_property("$session_recording_remote_config"),
              sI = null == RI ? void 0 : RI.minimumDurationMilliseconds;
            return wQ(sI) ? sI : null
          }
          checkUrlTriggers(II, RI, sI, WI) {
            this.Y.checkUrlTriggerConditions(RI, sI, WI, II)
          }
          setupEventTriggerListeners(II, RI, sI) {
            if (0 !== this.tt.K.length && XQ(this.Wt)) return this.Wt = II((II => {
              try {
                this.tt.checkEventTriggerConditions(II.event, sI, RI)
              } catch (II) {
                Hg.error("Could not activate event trigger", II)
              }
            })), this.Wt
          }
          makeSamplingDecisions(II) {
            var RI;
            const sI = this.zt;
            var WI, QI;
            if (!wQ(sI)) return null === (WI = this._instance.persistence) || void 0 === WI || WI.unregister("$session_is_sampled"), void(null === (QI = this._instance.persistence) || void 0 === QI || QI.unregister("$replay_sample_rate"));
            const TI = this._instance.get_property(fT),
              eI = this._instance.get_property("$replay_sample_rate"),
              gI = vg(TI, II),
              MI = wQ(eI) && eI !== sI,
              OI = zQ(eI) && TI === II,
              lI = MI || OI || !EQ(gI),
              AI = lI ? wg(II, sI) : gI;
            lI && (AI ? this.qt("sampled") : Hg.warn(`Sample rate (${sI}) has determined that this sessionId (${II}) will not be sent to the server.`)), null === (RI = this._instance.persistence) || void 0 === RI || RI.register({
              $session_is_sampled: pg(II, AI),
              $replay_sample_rate: qQ(eI) && TI === II ? null : sI
            })
          }
          ensureSamplingDecision(II) {
            if (!wQ(this.zt)) return;
            const RI = this._instance.get_property(fT);
            EQ(vg(RI, II)) || this.makeSamplingDecisions(II)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var II, RI, sI, WI, QI;
            null === (II = this._instance.persistence) || void 0 === II || II.unregister("$session_recording_event_trigger_activated_session"), null === (RI = this._instance.persistence) || void 0 === RI || RI.unregister("$session_recording_url_trigger_activated_session"), null === (sI = this._instance.persistence) || void 0 === sI || sI.unregister("$session_is_sampled"), null === (WI = this._instance.persistence) || void 0 === WI || WI.unregister("$replay_sample_rate"), null === (QI = this._instance.persistence) || void 0 === QI || QI.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(II) {}
          hasPendingTriggers(II) {
            var RI;
            return (null === (RI = this.Ut) || void 0 === RI ? void 0 : RI.triggerStatus(II)) === ce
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
                status: RI
              } = II;
              return RI === ce
            })).map((II => {
              let {
                label: RI
              } = II;
              return RI
            }))
          }
          stop() {
            var II;
            null === (II = this.Wt) || void 0 === II || II.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        rg = class {
          constructor(II, RI, sI, WI, QI) {
            this._instance = II, this.Y = RI, this.qt = sI, this.Vt = WI, this.Bt = QI, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(II) {
            II.triggerGroups && 0 !== II.triggerGroups.length ? (this.Jt(II.triggerGroups), this._instance.register_for_session({
              [hT]: "v2_trigger_groups",
              [Ie]: II.triggerGroups.length
            }), this.Y.onConfig(II)) : Hg.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(II) {
            return function(II) {
              if (II.rrwebError) return le;
              if (!II.receivedFlags) return Me;
              if (!II.isRecordingEnabled) return Te;
              if (II.urlTriggerMatching.urlBlocked) return Oe;
              const RI = II.triggerGroupMatchers,
                sI = II.triggerGroupSamplingResults;
              if (0 === RI.length) return Te;
              let WI = !1,
                QI = !1;
              for (const TI of RI) {
                const RI = TI.triggerStatus(II.sessionId);
                if ("trigger_activated" === RI) {
                  const II = TI.group.id,
                    RI = sI.get(II);
                  zQ(RI) ? LQ.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: II
                  }) : !0 === RI && (QI = !0)
                } else "trigger_pending" === RI && (WI = !0)
              }
              return QI ? ee : WI ? Me : Te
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
            let RI = null;
            for (const sI of this.Gt)
              if ("trigger_activated" === sI.triggerStatus(II)) {
                const II = sI.group.minDurationMs;
                wQ(II) && (qQ(RI) || RI > II) && (RI = II)
              } return RI
          }
          checkUrlTriggers(II, RI, sI, WI) {
            this.Y.checkUrlBlocklist(RI, sI);
            for (const QI of this.Gt) QI.checkUrlTriggerConditions(RI, sI, (RI => {
              this.Kt(QI, void 0) && (QI.activateTrigger(RI, II), this.updateActiveTriggers(II), this.Bt(RI))
            }), II)
          }
          setupEventTriggerListeners(II, RI, sI) {
            return this.Wt = II((II => {
              var sI;
              if (this.Zt) return Hg.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (sI = this.Wt) || void 0 === sI || sI.call(this), void(this.Wt = void 0);
              try {
                for (const sI of this.Gt) sI.checkEventTriggerConditions(II.event, (WI => {
                  if (!this.Kt(sI, II.properties)) return;
                  const QI = (sI.group.conditions.events || []).filter((RI => RI.name === II.event)),
                    TI = this._instance.get_property(UQ);
                  QI.some((RI => !RI.properties || 0 === RI.properties.length || Sg(RI.properties, II.properties, TI))) && (sI.activateTrigger(WI, RI), this.updateActiveTriggers(RI), this.Bt(WI))
                }), RI)
              } catch (II) {
                Hg.error("Could not activate event trigger for trigger groups", II)
              }
            })), this.Wt
          }
          makeSamplingDecisions(II) {
            for (const sI of this.Gt) {
              var RI;
              const WI = sI.group,
                QI = WI.id,
                TI = WI.sampleRate,
                eI = "$posthog_sr_group_sampling_" + QI,
                gI = this._instance.get_property(eI);
              let MI = null,
                OI = !1,
                lI = !1,
                AI = !1;
              if (cQ(gI)) {
                const RI = gI.sessionId,
                  sI = gI.sampleRate,
                  WI = gI.sampled;
                OI = "string" == typeof RI && RI !== II, lI = wQ(sI) && sI !== TI, MI = RI === II && wQ(sI) && sI === TI && EQ(WI) ? WI : null
              } else MI = gI === II || null, OI = "string" == typeof gI && gI !== II, AI = gI === II;
              const cI = OI || lI || AI || !EQ(MI),
                zI = cI ? wg(II + QI, TI) : MI;
              cI && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: QI,
                group_name: WI.name,
                sampleRate: TI,
                isSampled: zI
              }), this.Qt.set(QI, zI), null === (RI = this._instance.persistence) || void 0 === RI || RI.register({
                [eI]: {
                  sessionId: II,
                  sampleRate: TI,
                  sampled: zI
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
            var II, RI, sI;
            null === (II = this._instance.persistence) || void 0 === II || II.unregister("$session_is_sampled"), null === (RI = this._instance.persistence) || void 0 === RI || RI.unregister("$replay_sample_rate"), null === (sI = this._instance.persistence) || void 0 === sI || sI.unregister("$session_past_minimum_duration");
            for (const eI of this.Gt) {
              var WI, QI, TI;
              const II = eI.group.id;
              null === (WI = this._instance.persistence) || void 0 === WI || WI.unregister("$posthog_sr_group_event_trigger_" + II), null === (QI = this._instance.persistence) || void 0 === QI || QI.unregister("$posthog_sr_group_url_trigger_" + II), null === (TI = this._instance.persistence) || void 0 === TI || TI.unregister("$posthog_sr_group_sampling_" + II)
            }
          }
          updateActiveTriggers(II) {
            const RI = [];
            for (const sI of this.Gt) {
              const WI = sI.group,
                QI = WI.id,
                TI = "trigger_activated" === sI.triggerStatus(II),
                eI = !0 === this.Qt.get(QI);
              TI && RI.push({
                id: QI,
                name: WI.name,
                matched: !0,
                sampled: eI
              })
            }
            this._instance.register_for_session({
              [PT]: RI
            })
          }
          hasPendingTriggers(II) {
            for (const RI of this.Gt)
              if ("trigger_pending" === RI.triggerStatus(II)) return !0;
            return !1
          }
          getPendingTriggerConditions(II) {
            return this.Gt.flatMap((RI => "trigger_pending" !== RI.triggerStatusNoSideEffects(II) ? [] : RI.getPendingTriggerConditions(II).map((II => `trigger group "${RI.group.name}": ${II}`))))
          }
          stop() {
            var II;
            null === (II = this.Wt) || void 0 === II || II.call(this), this.Wt = void 0, this.Gt.forEach((II => II.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(II, RI) {
            const sI = II.group.conditions.properties;
            return !sI || 0 === sI.length || Sg(sI, RI, this._instance.get_property(UQ))
          }
          Jt(II) {
            this.Gt.forEach((II => II.stop())), this.Gt = [], this.Qt.clear();
            for (const RI of II) {
              const II = new ve(this._instance, RI, ((II, sI) => {
                this.qt("linked_flag_matched", {
                  flag: II,
                  variant: sI,
                  group_id: RI.id,
                  group_name: RI.name
                }), this.Bt()
              }));
              this.Gt.push(II)
            }
          }
        };
      const dg = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        jg = 1e5,
        ng = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        Zg = [],
        Lg = () => !1,
        Cg = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        Fg = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        ig = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        mg = "Accommodation AdministrativeArea Country Place State".split(" "),
        Vg = {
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
            potentialAction: Fg,
            publisher: ig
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
            item: Zg
          },
          Offer: {
            seller: ig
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
            manufacturer: ig,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: ig,
            areaServed: mg,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: Zg
          }
        },
        Dg = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), Vg.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), Vg.Event],
          [ig, Vg.Organization],
          [mg, Vg.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), Vg.Product]
        ];

      function Bg(II, RI) {
        return MQ.call(II, RI) ? II[RI] : void 0
      }

      function tg(II) {
        const RI = typeof II;
        return qQ(II) || "string" === RI || "number" === RI || "boolean" === RI
      }

      function fg(II, RI) {
        return RI && function(II) {
          return JQ(II) && /^(https?:\/\/|\/|\.\.?\/)/i.test(II.trim())
        }(II) ? RI(II.trim()) || void 0 : II
      }

      function Yg(II, RI) {
        return lQ(II) && II.every(tg) ? II.map((II => fg(II, RI))).filter((II => !zQ(II))) : tg(II) ? fg(II, RI) : void 0
      }

      function Ug(II, RI) {
        if ("string" != typeof II) return;
        const sI = II.trim(),
          WI = sI.indexOf("#"),
          QI = 0 > WI ? sI : sI.slice(WI + 1);
        if (QI && !(0 > WI && (/^[a-z][a-z\d+.-]*:/i.test(sI) || sI.includes("/") || sI.includes("?")))) try {
          return RI(QI) ? QI : void 0
        } catch (II) {
          return
        }
      }

      function Gg(II) {
        if (MQ.call(Vg, II)) return Vg[II];
        for (const [RI, sI] of Dg)
          if (RI.includes(II)) return sI
      }

      function ug(II, RI, sI) {
        Object.defineProperty(II, RI, {
          configurable: !0,
          enumerable: !0,
          value: sI,
          writable: !0
        })
      }

      function Ng(II, RI, sI, WI) {
        if (lQ(II)) {
          const QI = II.map((II => Ng(II, RI, sI, WI))).filter((II => !zQ(II)));
          return QI.length ? QI : void 0
        }
        return ag(II, RI, sI, WI) || void 0
      }

      function ag(II, RI, sI, WI) {
        if (!cQ(II) || ! function(II) {
            return II.remainingNodes ? (II.remainingNodes--, !0) : (II.exceeded = !0, !1)
          }(sI)) return null;
        const QI = Bg(II, "@type"),
          TI = function(II) {
            const RI = new Set,
              sI = "string" == typeof II ? [II] : lQ(II) ? II : [],
              WI = [];
            for (const QI of sI) {
              if ("string" != typeof QI) continue;
              const II = QI.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= II.length && ng.test(II) && !RI.has(II) && (RI.add(II), WI.push(II), 20 === WI.length)) break
            }
            return WI
          }(QI),
          eI = TI.filter((II => !!Gg(II) && (!WI || !WI.length || WI.includes(II)))),
          gI = {};
        for (const OI of Cg) {
          const WI = "@type" === OI ? TI.length ? "string" == typeof QI ? TI[0] : TI : void 0 : "@id" === OI ? Ug(Bg(II, OI), RI) : Yg(Bg(II, OI), sI.maskUrl);
          zQ(WI) || ug(gI, OI, WI)
        }
        for (const OI of eI) {
          const WI = Gg(OI);
          for (const QI of Object.keys(WI)) {
            const TI = Bg(II, QI),
              eI = WI[QI];
            if (!0 === eI) {
              const II = Yg(TI, sI.maskUrl);
              zQ(II) || ug(gI, QI, II)
            } else {
              const II = Ng(TI, RI, sI, eI);
              zQ(II) || ug(gI, QI, II)
            }
          }
        }
        const MI = Ng(Bg(II, "@graph"), RI, sI);
        return zQ(MI) || ug(gI, "@graph", MI), Object.keys(gI).length ? gI : null
      }

      function og(II, RI, sI) {
        if (!cQ(II)) return null;
        const QI = Bg(II, "@context");
        if ("string" != typeof QI || !/^https?:\/\/schema\.org\/?$/.test(QI)) return null;
        const TI = ag(II, RI, sI);
        return TI ? WI({
          "@context": "https://schema.org"
        }, TI) : null
      }

      function Pg(II) {
        var RI;
        return "SCRIPT" === II.nodeName && "application/ld+json" === (null === (RI = II.getAttribute("type")) || void 0 === RI ? void 0 : RI.trim().toLowerCase())
      }

      function yg(II, RI, sI) {
        if ("string" == typeof RI ? II.classList.contains(RI) : RI && Array.from(II.classList).some((II => (RI.lastIndex = 0, RI.test(II))))) return !0;
        try {
          return !!sI && II.matches(sI)
        } catch (II) {
          return !1
        }
      }

      function hg(II, RI, sI) {
        for (let WI = II; WI;) {
          if (yg(WI, RI, sI)) return !0;
          const II = WI.parentNode;
          WI = WI.parentElement || (II && II.nodeType === II.DOCUMENT_FRAGMENT_NODE ? II.host : null)
        }
        return !1
      }

      function IM(II) {
        return Pg(II) ? [II] : II.nodeType !== II.ELEMENT_NODE ? [] : Array.from(II.querySelectorAll("script")).filter(Pg)
      }

      function RM(II) {
        return cQ(II) ? II.network_timing : II
      }
      const sM = CQ("[SessionRecording]"),
        WM = [1, 2, 3, 4, 5, 6, 7, 12],
        QM = II => ({
          rrwebMethod: II,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function TM() {
        var II;
        return null == eQ || null === (II = eQ.__PosthogExtensions__) || void 0 === II ? void 0 : II.rrweb
      }

      function eM() {
        var II;
        return null === (II = TM()) || void 0 === II ? void 0 : II.record
      }

      function gM(II) {
        try {
          return JSON.stringify(II)
        } catch (RI) {
          if (RI instanceof RangeError) throw RI;
          return JSON.stringify(II, de())
        }
      }

      function MM(II) {
        return Ag(function(II, RI) {
          void 0 === RI && (RI = {});
          var sI = function() {
              var II = 4294967295;
              return {
                p(RI) {
                  for (var sI = II, WI = 0; RI.length > WI; ++WI) sI = Og[255 & sI ^ RI[WI]] ^ sI >>> 8;
                  II = sI
                },
                d: () => 4294967295 ^ II
              }
            }(),
            WI = II.length;
          sI.p(II);
          var QI, TI, eI, gI, MI = (gI = 10 + ((QI = RI).filename && QI.filename.length + 1 || 0), function(II, RI, sI, WI, QI, TI) {
              var eI = II.length,
                gI = new Le(WI + eI + 5 * (1 + Math.floor(eI / 7e3)) + 8),
                MI = gI.subarray(WI, gI.length - 8),
                OI = 0;
              if (!RI || 8 > eI)
                for (var lI = 0; eI >= lI; lI += 65535) {
                  var AI = lI + 65535;
                  eI > AI ? OI = eg(MI, OI, II.subarray(lI, AI)) : (MI[lI] = TI, OI = eg(MI, OI, II.subarray(lI, eI)))
                } else {
                  for (var cI = Mg[RI - 1], zI = cI >>> 13, JI = 8191 & cI, qI = (1 << sI) - 1, XI = new Ce(32768), wI = new Ce(qI + 1), EI = Math.ceil(sI / 3), kI = 2 * EI, bI = function(RI) {
                      return (II[RI] ^ II[RI + 1] << EI ^ II[RI + 2] << kI) & qI
                    }, xI = new Fe(25e3), SI = new Ce(288), HI = new Ce(32), pI = 0, vI = 0, KI = (lI = 0, 0), rI = 0, dI = 0; eI > lI; ++lI) {
                    var jI = bI(lI),
                      nI = 32767 & lI,
                      ZI = wI[jI];
                    if (XI[nI] = ZI, wI[jI] = nI, lI >= rI) {
                      var LI = eI - lI;
                      if ((pI > 7e3 || KI > 24576) && LI > 423) {
                        OI = gg(II, MI, 0, xI, SI, HI, vI, KI, dI, lI - dI, OI), KI = pI = vI = 0, dI = lI;
                        for (var CI = 0; 286 > CI; ++CI) SI[CI] = 0;
                        for (CI = 0; 30 > CI; ++CI) HI[CI] = 0
                      }
                      var FI = 2,
                        iI = 0,
                        mI = JI,
                        VI = nI - ZI & 32767;
                      if (LI > 2 && jI == bI(lI - VI))
                        for (var DI = Math.min(zI, LI) - 1, BI = Math.min(32767, lI), tI = Math.min(258, LI); BI >= VI && --mI && nI != ZI;) {
                          if (II[lI + FI] == II[lI + FI - VI]) {
                            for (var fI = 0; tI > fI && II[lI + fI] == II[lI + fI - VI]; ++fI);
                            if (fI > FI) {
                              if (FI = fI, iI = VI, fI > DI) break;
                              var YI = Math.min(VI, fI - 2),
                                UI = 0;
                              for (CI = 0; YI > CI; ++CI) {
                                var GI = lI - VI + CI + 32768 & 32767,
                                  uI = GI - XI[GI] + 32768 & 32767;
                                uI > UI && (UI = uI, ZI = GI)
                              }
                            }
                          }
                          VI += (nI = ZI) - (ZI = XI[nI]) + 32768 & 32767
                        }
                      if (iI) {
                        xI[KI++] = 268435456 | te[FI] << 18 | fe[iI];
                        var NI = 31 & te[FI],
                          aI = 31 & fe[iI];
                        vI += ie[NI] + me[aI], ++SI[257 + NI], ++HI[aI], rI = lI + FI, ++pI
                      } else xI[KI++] = II[lI], ++SI[II[lI]]
                    }
                  }
                  OI = gg(II, MI, TI, xI, SI, HI, vI, KI, dI, lI - dI, OI)
                }
              return he(gI, 0, WI + ye(OI) + 8)
            }(TI = II, null == (eI = RI).level ? 6 : eI.level, null == eI.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(TI.length)))) : 12 + eI.mem, gI, 0, !0)),
            OI = MI.length;
          return function(II, RI) {
            var sI = RI.filename;
            if (II[0] = 31, II[1] = 139, II[2] = 8, II[8] = 2 > RI.level ? 4 : 9 == RI.level ? 2 : 0, II[9] = 3, 0 != RI.mtime && lg(II, 4, Math.floor(new Date(RI.mtime || Date.now()) / 1e3)), sI) {
              II[3] = 8;
              for (var WI = 0; sI.length >= WI; ++WI) II[WI + 10] = sI.charCodeAt(WI)
            }
          }(MI, RI), lg(MI, OI - 8, sI.d()), lg(MI, OI - 4, WI), MI
        }(function(II) {
          var RI = II.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(II);
          for (var sI = new Le(II.length + (II.length >>> 1)), WI = 0, QI = function(II) {
              sI[WI++] = II
            }, TI = 0; RI > TI; ++TI) {
            if (WI + 5 > sI.length) {
              var eI = new Le(WI + 8 + (RI - TI << 1));
              eI.set(sI), sI = eI
            }
            var gI = II.charCodeAt(TI);
            128 > gI ? QI(gI) : 2048 > gI ? (QI(192 | gI >>> 6), QI(128 | 63 & gI)) : gI > 55295 && 57344 > gI ? (QI(240 | (gI = 65536 + (1047552 & gI) | 1023 & II.charCodeAt(++TI)) >>> 18), QI(128 | gI >>> 12 & 63), QI(128 | gI >>> 6 & 63), QI(128 | 63 & gI)) : (QI(224 | gI >>> 12), QI(128 | gI >>> 6 & 63), QI(128 | 63 & gI))
          }
          return he(sI, 0, WI)
        }(gM(II))), !0)
      }

      function OM(II) {
        return lM.apply(this, arguments)
      }

      function lM() {
        return lM = TI((function*(II) {
          const RI = yield function(II) {
            return dQ.apply(this, arguments)
          }(gM(II), qg.DEBUG, {
            rethrow: !0
          });
          return Ag(new Uint8Array(yield RI.arrayBuffer()), !0)
        })), lM.apply(this, arguments)
      }
      let AM, cM;
      const zM = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let JM = !1;

      function qM(II) {
        var RI;
        return lQ(II) && 0 === II.length ? (AM = null !== (RI = AM) && void 0 !== RI ? RI : MM([]), AM) : MM(II)
      }

      function XM(II) {
        return wM.apply(this, arguments)
      }

      function wM() {
        return (wM = TI((function*(II) {
          var RI;
          return lQ(II) && 0 === II.length ? AM || (cM = null !== (RI = cM) && void 0 !== RI ? RI : OM([]).then((II => (AM = II, II))).catch((II => {
            throw AM = void 0, cM = void 0, II
          })), cM) : OM(II)
        }))).apply(this, arguments)
      }

      function EM(II) {
        return zM && !JM && function(II) {
          return 2 === II.type || 3 === II.type && (0 === II.data.source || 8 === II.data.source)
        }(II)
      }

      function kM(II) {
        return {
          event: II,
          size: ne(II)
        }
      }

      function bM(II, RI) {
        return WI(WI({}, II), {}, {
          data: RI,
          cv: "2024-10"
        })
      }

      function xM(II, RI) {
        return WI(WI({}, II), {}, {
          cv: "2024-10",
          data: WI(WI({}, II.data), RI)
        })
      }

      function SM(II) {
        try {
          if (2 === II.type) return kM(bM(II, MM(II.data)));
          if (3 === II.type && 0 === II.data.source) return kM(xM(II, {
            texts: qM(II.data.texts),
            attributes: qM(II.data.attributes),
            removes: qM(II.data.removes),
            adds: qM(II.data.adds)
          }));
          if (3 === II.type && 8 === II.data.source) return kM(xM(II, {
            adds: II.data.adds ? MM(II.data.adds) : void 0,
            removes: II.data.removes ? MM(II.data.removes) : void 0
          }))
        } catch (II) {
          sM.warn("could not compress event - will use uncompressed event", II)
        }
        return {
          event: II,
          size: je(II)
        }
      }

      function HM() {
        return (HM = TI((function*(II) {
          try {
            if (2 === II.type) return kM(bM(II, yield OM(II.data)));
            if (3 === II.type && 0 === II.data.source) {
              const [RI, sI, WI, QI] = yield Promise.all([XM(II.data.texts), XM(II.data.attributes), XM(II.data.removes), XM(II.data.adds)]);
              return kM(xM(II, {
                texts: RI,
                attributes: sI,
                removes: WI,
                adds: QI
              }))
            }
            if (3 === II.type && 8 === II.data.source) {
              const [RI, sI] = yield Promise.all([II.data.adds ? OM(II.data.adds) : void 0, II.data.removes ? OM(II.data.removes) : void 0]);
              return kM(xM(II, {
                adds: RI,
                removes: sI
              }))
            }
          } catch (RI) {
            return (II => {
              if (!II || "object" != typeof II) return !1;
              const RI = "name" in II ? String(II.name) : "";
              return (II => !(!II || "object" != typeof II) && "NotReadableError" === ("name" in II ? String(II.name) : ""))(II) || RI === HQ
            })(RI) && (JM = !0), sM.warn("could not compress event asynchronously - trying synchronous compression", RI), SM(II)
          }
          return {
            event: II,
            size: je(II)
          }
        }))).apply(this, arguments)
      }

      function pM(II, RI) {
        return 5 === II.type && II.data.tag === RI
      }

      function vM(II) {
        return pM(II, "sessionIdle")
      }

      function KM(II) {
        return pM(II, "$session_ending")
      }

      function rM(II) {
        return pM(II, "$session_starting")
      }
      var dM = class {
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
          return vg(this._instance.get_property(fT), this.sessionId)
        }
        get zt() {
          var II;
          const RI = null === (II = this.ne) || void 0 === II ? void 0 : II.sampleRate;
          return wQ(RI) ? RI : null
        }
        get ie() {
          var II, RI;
          return null !== (II = null === (RI = this.re) || void 0 === RI ? void 0 : RI.getMinimumDuration(this.sessionId)) && void 0 !== II ? II : null
        }
        constructor(II, RI) {
          this._instance = II, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (II, RI, sI) => {
            var WI, QI, TI, eI;
            if (!sI) return;
            if (II === this.Xt && RI === this.je) return;
            const gI = !sI.noSessionId && (sI.activityTimeout || sI.sessionPastMaximumLength),
              MI = this.Xt,
              OI = this.je;
            var lI;
            if (gI && this.Vt("$session_ending", {
                currentSessionId: MI,
                currentWindowId: OI,
                nextSessionId: II,
                nextWindowId: RI,
                changeReason: sI,
                lastActivityTimestamp: this.le,
                flushed_size: null === (lI = this.Be) || void 0 === lI ? void 0 : lI.currentTrackedSize(MI)
              }), null === (WI = this._instance.persistence) || void 0 === WI || WI.unregister("$debug_first_full_snapshot_timestamp"), null === (QI = TM()) || void 0 === QI || null === (TI = QI.resetMaxDepthState) || void 0 === TI || TI.call(QI), this.Vt("$session_id_change", {
                sessionId: II,
                windowId: RI,
                changeReason: sI
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === II && this.je === RI)) {
              const RI = this.Xt !== II && !1 !== this.de;
              this.de = "unknown", this.He(RI)
            }
            gI && this.Vt("$session_starting", {
              previousSessionId: MI,
              previousWindowId: OI,
              nextSessionId: II,
              nextWindowId: RI,
              changeReason: sI,
              lastActivityTimestamp: this.le
            }), null === (eI = this.re) || void 0 === eI || eI.makeSamplingDecisions(II)
          }, this.Ue = !1, this.We = () => {
            var II;
            return (null === (II = this._instance.persistence) || void 0 === II ? void 0 : II.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var II, RI;
            if (0 === this.Rt.data.length) return null;
            const sI = null === (II = this.Rt.data[0]) || void 0 === II ? void 0 : II.timestamp,
              WI = null === (RI = this.Rt.data[this.Rt.data.length - 1]) || void 0 === RI ? void 0 : RI.timestamp;
            return wQ(sI) && wQ(WI) ? WI - sI : null
          }, this.Ge = () => {
            var II, RI;
            const sI = this.ie;
            if (!wQ(sI)) return !1;
            if (null === (II = null === (RI = this._instance.config.session_recording) || void 0 === RI ? void 0 : RI.strictMinimumDuration) || void 0 === II || !II) {
              const II = this.Qe;
              return wQ(II) && II >= 0 && sI > II
            }
            if (this.We()) return !1;
            const WI = this.Ve();
            return !!qQ(WI) || sI > WI || (null === (QI = this._instance.persistence) || void 0 === QI || QI.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var QI
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == WQ ? void 0 : WQ.visibilityState) && ("visible" === WQ.visibilityState && (this.Je = !0), this.Vt("window " + WQ.visibilityState, {}))
          }, this.Je = null == RI || RI;
          const {
            sessionId: sI,
            windowId: WI,
            sessionStartTimestamp: QI
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = sI, this.je = WI, this._sessionStartTimestamp = QI, this.et = new He(this._instance), this.Y = new Se(this._instance), this.tt = new pe(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || sM.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new Xg(this._instance)
        }
        setDocumentWasEverVisible(II) {
          II && (this.Je = !0)
        }
        get ln() {
          var II, RI, sI, WI, QI, TI, eI, gI, MI;
          const OI = null === (II = this.ne) || void 0 === II ? void 0 : II.masking,
            lI = {
              maskAllInputs: null === (RI = this._instance.config.session_recording) || void 0 === RI ? void 0 : RI.maskAllInputs,
              maskTextSelector: null === (sI = this._instance.config.session_recording) || void 0 === sI ? void 0 : sI.maskTextSelector,
              blockSelector: null === (WI = this._instance.config.session_recording) || void 0 === WI ? void 0 : WI.blockSelector,
              maskAllElementAttributes: null === (QI = this._instance.config.session_recording) || void 0 === QI ? void 0 : QI.maskAllElementAttributes
            },
            AI = null !== (TI = null == lI ? void 0 : lI.maskAllInputs) && void 0 !== TI ? TI : null == OI ? void 0 : OI.maskAllInputs,
            cI = null !== (eI = null == lI ? void 0 : lI.maskTextSelector) && void 0 !== eI ? eI : null == OI ? void 0 : OI.maskTextSelector,
            zI = null !== (gI = null == lI ? void 0 : lI.blockSelector) && void 0 !== gI ? gI : null == OI ? void 0 : OI.blockSelector,
            JI = null !== (MI = null == lI ? void 0 : lI.maskAllElementAttributes) && void 0 !== MI ? MI : null == OI ? void 0 : OI.maskAllElementAttributes;
          return zQ(AI) && zQ(cI) && zQ(zI) && zQ(JI) ? void 0 : {
            maskAllInputs: null == AI || AI,
            maskTextSelector: cI,
            blockSelector: zI,
            maskAllElementAttributes: JI
          }
        }
        un() {
          var II;
          if (this.xe) return;
          const RI = null === (II = this.ne) || void 0 === II ? void 0 : II.masking;
          if (XQ(RI)) return;
          const sI = this._instance.config.session_recording,
            WI = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((II => {
              const WI = null == sI ? void 0 : sI[II],
                QI = RI[II];
              return !zQ(WI) && WI !== QI
            }));
          0 !== WI.length && (this.xe = !0, sM.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + WI.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == sI ? void 0 : sI.maskAllInputs,
              maskTextSelector: null == sI ? void 0 : sI.maskTextSelector,
              blockSelector: null == sI ? void 0 : sI.blockSelector,
              maskAllElementAttributes: null == sI ? void 0 : sI.maskAllElementAttributes
            },
            project: RI
          }))
        }
        get cn() {
          var II;
          return bQ(null === (II = this._instance.config.session_recording.canvasCapture) || void 0 === II ? void 0 : II.resolutionScale, .1, 1, CQ("canvas recording resolution scale"), 1)
        }
        get dn() {
          var II, RI, sI, WI, QI, TI, eI;
          const gI = this._instance.config.session_recording.captureCanvas,
            MI = null === (II = this.ne) || void 0 === II ? void 0 : II.canvasRecording,
            OI = null !== (RI = null !== (sI = null == gI ? void 0 : gI.recordCanvas) && void 0 !== sI ? sI : null == MI ? void 0 : MI.enabled) && void 0 !== RI && RI,
            lI = null !== (WI = null !== (QI = null == gI ? void 0 : gI.canvasFps) && void 0 !== QI ? QI : null == MI ? void 0 : MI.fps) && void 0 !== WI ? WI : 4;
          let AI = null !== (TI = null !== (eI = null == gI ? void 0 : gI.canvasQuality) && void 0 !== eI ? eI : null == MI ? void 0 : MI.quality) && void 0 !== TI ? TI : .4;
          if ("string" == typeof AI) {
            const II = parseFloat(AI);
            AI = isNaN(II) ? .4 : II
          }
          return {
            enabled: OI,
            fps: bQ(lI, 0, 12, CQ("canvas recording fps"), 4),
            quality: bQ(AI, 0, 1, CQ("canvas recording quality"), .4)
          }
        }
        get hn() {
          var II;
          const RI = !!(null === (II = this.ne) || void 0 === II ? void 0 : II.consoleLogRecordingEnabled),
            sI = this._instance.config.enable_recording_console_log;
          return null != sI ? sI : RI
        }
        get AA() {
          var II, RI, sI;
          const WI = null === (II = this.ne) || void 0 === II ? void 0 : II.networkPayloadCapture,
            QI = {
              recordHeaders: null === (RI = this._instance.config.session_recording) || void 0 === RI ? void 0 : RI.recordHeaders,
              recordBody: null === (sI = this._instance.config.session_recording) || void 0 === sI ? void 0 : sI.recordBody
            },
            TI = (null == QI ? void 0 : QI.recordHeaders) || (null == WI ? void 0 : WI.recordHeaders),
            eI = (null == QI ? void 0 : QI.recordBody) || (null == WI ? void 0 : WI.recordBody),
            gI = RM(this._instance.config.capture_performance),
            MI = RM(null == WI ? void 0 : WI.capturePerformance),
            OI = !!(EQ(gI) ? gI : MI);
          return TI || eI || OI ? {
            recordHeaders: TI,
            recordBody: eI,
            recordPerformance: OI
          } : void 0
        }
        vn() {
          var II, RI;
          const sI = [],
            QI = null === (II = eQ.__PosthogExtensions__) || void 0 === II || null === (II = II.rrwebPlugins) || void 0 === II ? void 0 : II.getRecordConsolePlugin;
          QI && this.hn && sI.push(QI());
          const TI = null === (RI = eQ.__PosthogExtensions__) || void 0 === RI || null === (RI = RI.rrwebPlugins) || void 0 === RI ? void 0 : RI.getRecordNetworkPlugin;
          if (this.AA && AQ(TI))
            if (!mQ.includes(QQ.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const II = AQ(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              sI.push(TI(WI(WI({}, ((II, RI, sI) => {
                const QI = {
                    payloadSizeLimitBytes: RT.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...RT.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...RI.payloadHostDenyList || [], ...RT.payloadHostDenyList]
                  },
                  TI = !1 !== II.session_recording.recordHeaders && RI.recordHeaders,
                  eI = !1 !== II.session_recording.recordBody && RI.recordBody,
                  gI = !1 !== II.capture_performance && RI.recordPerformance,
                  MI = (II => {
                    const RI = IT(II);
                    return II => ((null == II ? void 0 : II.requestBody) && (II.requestBody = gT(II.requestBody, II.requestHeaders, RI, "Request")), (null == II ? void 0 : II.responseBody) && (II.responseBody = gT(II.responseBody, II.responseHeaders, RI, "Response")), II)
                  })(QI),
                  OI = RI => {
                    return MI(((II, RI, sI) => {
                      var WI;
                      if (null == sI ? void 0 : sI(II.name)) return;
                      const QI = VQ(II.name);
                      let TI = 0 === RI.indexOf("http") ? null === (WI = VQ(RI)) || void 0 === WI ? void 0 : WI.pathname : RI;
                      "/" === TI && (TI = "");
                      const eI = null == QI ? void 0 : QI.pathname.replace(TI || "", "");
                      return QI && eI && eT.some((II => 0 === eI.indexOf(II))) ? void 0 : II
                    })((TT((WI = RI).requestHeaders), TT(WI.responseHeaders), WI), II.api_host, sI));
                    var WI
                  },
                  lI = AQ(II.session_recording.maskNetworkRequestFn);
                return lI && AQ(II.session_recording.maskCapturedNetworkRequestFn) ? LQ.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : lI && (II.session_recording.maskCapturedNetworkRequestFn = RI => {
                  const sI = II.session_recording.maskNetworkRequestFn({
                    url: RI.name
                  });
                  return !sI && RI.isInitial ? sI : WI(WI({}, RI), {}, {
                    name: null == sI ? void 0 : sI.url
                  })
                }), QI.maskRequestFn = AQ(II.session_recording.maskCapturedNetworkRequestFn) ? RI => {
                  var sI, WI;
                  const QI = OI(RI);
                  if (!QI) return;
                  const TI = QI.isInitial ? {
                      name: "",
                      entryType: QI.entryType,
                      startTime: QI.startTime,
                      duration: QI.duration,
                      endTime: QI.endTime,
                      timeOrigin: QI.timeOrigin,
                      timestamp: QI.timestamp,
                      isInitial: !0
                    } : void 0,
                    eI = null === (sI = (WI = II.session_recording).maskCapturedNetworkRequestFn) || void 0 === sI ? void 0 : sI.call(WI, QI);
                  return XQ(eI) && TI ? (OT.add(TI), TI) : null != eI ? eI : void 0
                } : II => function(II) {
                  if (!zQ(II)) return II.requestBody = MT(II.requestBody, "Request"), II.responseBody = MT(II.responseBody, "Response"), II
                }(OI(II)), WI(WI(WI({}, RT), QI), {}, {
                  recordHeaders: TI,
                  recordBody: eI,
                  recordPerformance: gI,
                  recordInitialRequests: gI,
                  streamNetworkBody: !0 === II.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.AA, II)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else sM.info("NetworkCapture not started because we are on localhost.");
          return sI
        }
        pn(II) {
          return this._instance.config.disable_capture_url_hashes ? SQ(II) : II
        }
        mn(II) {
          const RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? SQ(II) : this.pn(II),
            sI = this._instance.config.mask_personal_data_properties ? [...dg, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(II, RI) {
            if (!II || !RI || !RI.length) return II;
            const sI = II.split("#"),
              WI = sI[1],
              QI = (sI[0] || "").split("?"),
              TI = QI[1],
              eI = QI[0],
              gI = (TI || "").split("&"),
              MI = [];
            for (let lI = 0; gI.length > lI; lI++) {
              const II = gI[lI].split("=");
              lQ(II) && (RI.includes(II[0]) ? MI.push(II[0] + "=<masked>") : MI.push(gI[lI]))
            }
            let OI = eI;
            return null != TI && (OI += "?" + MI.join("&")), null != WI && (OI += "#" + WI), OI
          }(RI, sI))
        }
        gn(II) {
          const RI = this._instance.config.session_recording;
          if (RI.maskCapturedNetworkRequestFn) {
            var sI;
            const WI = RI.maskCapturedNetworkRequestFn({
              name: II
            });
            return null !== (sI = null == WI ? void 0 : WI.name) && void 0 !== sI ? sI : null == WI ? void 0 : WI.url
          }
          if (RI.maskNetworkRequestFn) {
            const sI = RI.maskNetworkRequestFn({
              url: II
            });
            return null == sI ? void 0 : sI.url
          }
          return II
        }
        yn(II) {
          try {
            return II.rrwebMethod(), !0
          } catch (RI) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: II.enqueuedAt || Date.now(),
              attempt: II.attempt + 1,
              rrwebMethod: II.rrwebMethod
            }) : sM.warn("could not emit queued rrweb event.", RI, II), !1
          }
        }
        Vt(II, RI) {
          return this.yn(QM((() => eM().addCustomEvent(II, RI))))
        }
        bn() {
          var II;
          return this.ae && !0 === (null === (II = this._instance.config.session_recording) || void 0 === II ? void 0 : II.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(II) {
          if (!this.bn()) return !1;
          try {
            const RI = eM();
            return !!RI && (RI.addCustomEvent("$json_ld", II), this.bn())
          } catch (II) {
            return !1
          }
        }
        kn() {
          let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var RI;
            return null === (RI = this._n) || void 0 === RI ? void 0 : RI.scan(II)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !RQ) return;
            const II = new URL(RQ.location.href),
              RI = this.mn(II.origin + II.pathname + II.search);
            this.xn !== RI && (this.xn = RI, this.Vt("$url_changed", {
              href: RI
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
          return this.yn(QM((() => eM().takeFullSnapshot())))
        }
        get In() {
          var II, RI, sI;
          if ((null === (II = this.re) || void 0 === II ? void 0 : II.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var WI;
            const II = null === (WI = this._instance.config.session_recording) || void 0 === WI ? void 0 : WI.trigger_pending_buffer_interval_millis;
            return wQ(II) && Number.isFinite(II) && II >= 1e3 && 36e5 >= II ? II : 6e4
          }
          return null !== (RI = null === (sI = this._instance.config.session_recording) || void 0 === sI ? void 0 : sI.full_snapshot_interval_millis) && void 0 !== RI ? RI : 3e5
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
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (II = this._n) || void 0 === II || II.scan(), clearInterval(this.Tn), sM.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var II;
          this.Y.urlBlocked && (null === (II = this._n) || void 0 === II || II.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), sM.info("recording resumed"))
        }
        $n(II, RI) {
          var sI;
          if ("event" === II && this.Rn(), !this.ue && (null === (sI = this.re) || void 0 === sI ? void 0 : sI.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var WI, QI;
              const sI = "url" === II ? YT : UT;
              null === (WI = this._instance.persistence) || void 0 === WI || WI.register({
                [sI]: this.sessionId
              }), null === (QI = this.re) || void 0 === QI || QI.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(II + "_trigger_matched", {
                ["url" === II ? "matchedUrl" : "matchedEvent"]: RI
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
          let RI;
          try {
            RI = cQ(II) ? II : JSON.parse(II)
          } catch (II) {
            return void sM.warn("persisted remote config for session recording is invalid and will be ignored", II)
          }
          if (!this.isStarted && !this.Ue) {
            var sI;
            const WI = null !== (sI = RI.cache_timestamp) && void 0 !== sI ? sI : Date.now();
            if (Date.now() - WI > 36e5) return void sM.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: WI,
              persistedConfig: II
            })
          }
          return RI
        }
        On(II, RI, sI) {
          this._instance.get_property(II) && (RI(), sI())
        }
        start(II) {
          var RI, sI;
          const WI = this.ne;
          if (!WI) return void sM.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const II = !1 !== this.de && !this.we;
            this.Ke(II ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = II, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: QI,
            windowId: TI,
            sessionStartTimestamp: eI
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = QI, this.je = TI, this._sessionStartTimestamp = eI, this.Ln(), null === (RI = this._instance.persistence) || void 0 === RI || RI.unregister("$debug_first_full_snapshot_timestamp"), (null == WI ? void 0 : WI.endpoint) && (this.oe = null == WI ? void 0 : WI.endpoint), this.re = 2 === (null == WI ? void 0 : WI.version) && (null == WI ? void 0 : WI.triggerGroups) && WI.triggerGroups.length > 0 ? new rg(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new Kg(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(WI), null === (sI = this.Wt) || void 0 === sI || sI.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((II, RI) => this.$n(II, RI))), this.On(VT, (() => {
            this.overrideSampling()
          }), (() => {
            var II;
            return null === (II = this._instance.persistence) || void 0 === II ? void 0 : II.unregister(VT)
          })), this.On(DT, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var II;
            return null === (II = this._instance.persistence) || void 0 === II ? void 0 : II.unregister(DT)
          })), this.On(tT, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var II;
            return null === (II = this._instance.persistence) || void 0 === II ? void 0 : II.unregister(tT)
          })), this.On(BT, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var II;
            return null === (II = this._instance.persistence) || void 0 === II ? void 0 : II.unregister(BT)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (iQ(RQ, "beforeunload", this.Ze), iQ(RQ, "pagehide", this.en), iQ(RQ, "offline", this.nn), iQ(RQ, "online", this.rn), iQ(WQ, "visibilitychange", this.sn), !this.De && AQ(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && AQ(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((II, RI, sI) => {
              var WI;
              null === (WI = this.Ne) || void 0 === WI || WI.call(this), this.Ne = void 0, this.qe(II, RI, sI)
            }))
          })) : AQ(this.Yt.on) || sM.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), XQ(this.Le) && (this.Le = this._instance.on("eventCaptured", (II => {
            try {
              if ("$pageview" === II.event) {
                const RI = (null == II ? void 0 : II.properties.$current_url) ? this.mn(II.properties.$current_url) : "";
                if (!RI) return;
                this.Vt("$pageview", {
                  href: RI
                })
              }
            } catch (II) {
              sM.error("Could not add $pageview to rrweb session", II)
            }
          }))), "active" === this.status && this.qt(II || "recording_initialized"))
        }
        Fn() {
          var II, RI, sI, WI, QI, TI;
          null == RQ || RQ.removeEventListener("beforeunload", this.Ze), null == RQ || RQ.removeEventListener("pagehide", this.en), null == RQ || RQ.removeEventListener("offline", this.nn), null == RQ || RQ.removeEventListener("online", this.rn), null == WQ || WQ.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (II = this.Le) || void 0 === II || II.call(this), this.Le = void 0, null === (RI = this.Wt) || void 0 === RI || RI.call(this), this.Wt = void 0, null === (sI = this.De) || void 0 === sI || sI.call(this), this.De = void 0, null === (WI = this.Fe) || void 0 === WI || WI.call(this), this.Fe = void 0, null === (QI = this.Ne) || void 0 === QI || QI.call(this), this.Ne = void 0, null === (TI = this.re) || void 0 === TI || TI.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var II, RI;
          null === (II = this.Bn) || void 0 === II || II.stop(), this.ce = [], null === (RI = this._n) || void 0 === RI || RI.stop(), this._n = void 0, this.ae = !1;
          try {
            var sI;
            null === (sI = this.se) || void 0 === sI || sI.call(this)
          } catch (II) {
            sM.warn("could not stop rrweb", II)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const II = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            II === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), sM.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), sM.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), sM.info("stopped")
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
            var RI, sI;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (RI = TM()) || void 0 === RI || null === (sI = RI.resetSnapshotCostState) || void 0 === sI || sI.call(RI), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(II ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(II) {
          let {
            preserveLogDedup: RI = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !zQ(II), this.Hn = II, zQ(II)) return void(RI || (this.Vn = void 0));
          if (this.Ue) return;
          const sI = `${this.sessionId}:${II}`;
          sI !== this.Vn && (this.Vn = sI, sM.info(`holding buffer: ${II}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: II = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, II && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), sM.info("discarded")
        }
        Qn(II, RI, sI, WI, QI) {
          if (-1 === sI) return this.me += 1, void sM.warn("could not stringify event - dropping it to keep the rest of the recording");
          const TI = {
            $snapshot_bytes: sI,
            $snapshot_data: RI,
            $session_id: WI,
            $window_id: QI
          };
          "disabled" !== this.status ? (this.Zn(II, WI), this.Jn(TI)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (II) {
            this.Se || (this.Se = !0, sM.error("could not track full snapshot cost", II))
          }
        }
        Xn() {
          var II, RI;
          const sI = null === (II = TM()) || void 0 === II || null === (RI = II.getLastSnapshotCost) || void 0 === RI ? void 0 : RI.call(II);
          sI && sI !== this.Wn && (this.Wn = sI, 500 > sI.durationMs || sM.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(sI.durationMs),
            stylesheetMs: Math.round(sI.stylesheetMs),
            nodeCount: sI.nodeCount,
            cssRuleCount: sI.cssRuleCount,
            nonDeferrableCssRuleCount: sI.nonDeferrableCssRuleCount,
            deferredStylesheetCount: sI.deferredStylesheetCount
          }))
        }
        Zn(II, RI) {
          2 !== II.type ? 3 === II.type && (zQ(this.Te) || this.Te === RI || this.Re === RI || (this.Re = RI, sM.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: RI
          }), this.jt())) : this.Te = RI
        }
        Yn(II) {
          II.counted && II.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), II.counted = !1, this.Ae = this.Ae.filter((RI => RI !== II))
        }
        ti(II, RI, sI) {
          II.processed || II.generation !== this.Oe || (II.processed = !0, this.Qn(II.event, RI, sI, II.targetSessionId, II.targetWindowId))
        }
        ei(II) {
          try {
            let RI, sI = II.event;
            if (II.compressionEnabled) try {
              ({
                event: sI,
                size: RI
              } = SM(II.event))
            } catch (II) {
              sM.warn("could not process queued compression event - will use uncompressed event", II)
            }
            zQ(RI) && (RI = je(II.event));
            try {
              this.ti(II, sI, RI)
            } catch (II) {
              sM.warn("could not capture queued compression event", II)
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
              sM.warn("could not drain queued compression event", II)
            }
          }))
        }
        ni(II, RI, sI, WI) {
          var QI = this;
          const eI = {
            event: II,
            compressionEnabled: RI,
            targetSessionId: sI,
            targetWindowId: WI,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(eI), this.$e += 1;
          const gI = (MI = TI((function*() {
            try {
              if (eI.processed) return;
              let sI, WI;
              try {
                const QI = RI ? EM(II) ? yield function(II) {
                  return HM.apply(this, arguments)
                }(II): SM(II): {
                  event: II,
                  size: je(II)
                };
                sI = QI.event, WI = QI.size
              } catch (RI) {
                sM.warn("could not process queued compression event - will use uncompressed event", RI), sI = II, WI = je(II)
              }
              QI.ti(eI, sI, WI)
            } finally {
              QI.Yn(eI)
            }
          })), function() {
            return MI.apply(this, arguments)
          });
          var MI;
          this.jn = this.jn ? this.jn.catch((() => {})).then(gI) : gI()
        }
        onRRwebEmit(II) {
          var RI, sI, WI, QI, TI, eI, gI, MI, OI, lI, AI, cI;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !II || !cQ(II)) return;
          if (4 === II.type) {
            const RI = this.mn(II.data.href);
            if (this.xn = RI, !RI) return;
            II.data.href = RI
          } else this.Sn();
          if (null === (RI = this.re) || void 0 === RI || RI.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((II, RI) => this.$n(II, RI))), this.Y.urlBlocked && (5 !== (lI = II).type || "recording paused" !== lI.data.tag)) return;
          2 === II.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (AI = this.Bn) || void 0 === AI || AI.reset(), null === (cI = this._instance.persistence) || void 0 === cI || cI.register_once({
            $debug_first_full_snapshot_timestamp: II.timestamp
          }, void 0));
          const zI = 2 === II.type && (null === (sI = this.re) || void 0 === sI ? void 0 : sI.hasPendingTriggers(this.sessionId));
          zI && this.ii();
          const JI = this.Bn ? this.Bn.throttleMutations(II) : II;
          if (!JI) return void(!0 === this.de && this.he++);
          const qI = function(II) {
              const RI = II;
              if (RI && cQ(RI) && 6 === RI.type && cQ(RI.data) && "rrweb/console@1" === RI.data.plugin) {
                RI.data.payload.payload.length > 10 && (RI.data.payload.payload = RI.data.payload.payload.slice(0, 10), RI.data.payload.payload.push("...[truncated]"));
                const sI = [];
                for (let II = 0; RI.data.payload.payload.length > II; II++) sI.push(RI.data.payload.payload[II] && RI.data.payload.payload[II].length > 2e3 ? RI.data.payload.payload[II].slice(0, 2e3) + "...[truncated]" : RI.data.payload.payload[II]);
                return RI.data.payload.payload = sI, II
              }
              return II
            }(JI),
            XI = function(II) {
              return KM(II) ? II.data.payload : null
            }(qI),
            wI = function(II) {
              return rM(II) ? II.data.payload : null
            }(qI),
            EI = function(II) {
              return vM(II) ? II.data.payload : null
            }(qI);
          XI || wI ? (null == XI ? void 0 : XI.lastActivityTimestamp) && (qI.timestamp = XI.lastActivityTimestamp) : (null == EI ? void 0 : EI.sessionId) || this.ri(qI);
          const kI = null !== (WI = null !== (QI = null !== (TI = null == XI ? void 0 : XI.currentSessionId) && void 0 !== TI ? TI : null == wI ? void 0 : wI.nextSessionId) && void 0 !== QI ? QI : null == EI ? void 0 : EI.sessionId) && void 0 !== WI ? WI : this.Xt,
            bI = null !== (eI = null !== (gI = null !== (MI = null == XI ? void 0 : XI.currentWindowId) && void 0 !== MI ? MI : null == wI ? void 0 : wI.nextWindowId) && void 0 !== gI ? gI : null == EI ? void 0 : EI.windowId) && void 0 !== eI ? eI : this.je;
          if (!0 === this.de && ! function(II) {
              return vM(II) || KM(II) || rM(II)
            }(qI)) return void(function(II) {
            return 2 === II.type || 4 === II.type || 3 === II.type && 9 !== II.data.source
          }(qI) && this.he++);
          2 === qI.type && (this.he = 0), EI && (qI.timestamp = EI.lastActivityTimestamp + EI.threshold);
          const xI = this.ae;
          this.ae = !0, zI ? this.kn(!0) : xI || this.kn();
          const SI = null === (OI = this._instance.config.session_recording.compress_events) || void 0 === OI || OI;
          if (5 === qI.type && "$json_ld" === qI.data.tag) {
            let RI;
            try {
              RI = RQ ? this.mn(RQ.location.href) : void 0
            } catch (II) {}
            qI.data.href = RI
          }
          if (this.$e > 0 || SI && EM(qI)) return void this.ni(qI, SI, kI, bI);
          const {
            event: HI,
            size: pI
          } = SI ? SM(qI) : {
            event: qI,
            size: je(qI)
          };
          this.Qn(qI, HI, pI, kI, bI)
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
          }) : Te
        }
        log(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var sI;
          null === (sI = this._instance.sessionRecording) || void 0 === sI || sI.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: RI,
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
            const RI = null == RQ || null === (II = RQ.location) || void 0 === II ? void 0 : II.href;
            if (!RI) return;
            const sI = this.mn(RI);
            if (!sI) return;
            return new URL(sI).hostname || void 0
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((II => 5 === (null == II ? void 0 : II.type) && !KM(II) && !rM(II)))
        }
        li() {
          var II, RI;
          return null !== (II = null === (RI = this.re) || void 0 === RI ? void 0 : RI.getPendingTriggerConditions(this.sessionId)) && void 0 !== II ? II : []
        }
        ui(II) {
          if ("buffering" !== II) return zQ(this.ci) || this._instance.register_for_session({
            [yT]: []
          }), void(this.ci = void 0);
          const RI = this.li();
          if (0 === RI.length) return zQ(this.ci) || this._instance.register_for_session({
            [yT]: []
          }), void(this.ci = void 0);
          const sI = RI.join(", "),
            WI = `${this.sessionId}:${sI}`;
          WI !== this.ci && (this.ci = WI, this._instance.register_for_session({
            [yT]: RI
          }), sM.info(`buffering: ${sI}`))
        }
        di() {
          var II;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (II = this._instance.persistence) || void 0 === II ? void 0 : II.hi) && Jg.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, Jg.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const II = Jg.Dt(this.an);
          Jg.Pt(this.an), cQ(II) && lQ(II.data) && 0 !== II.data.length && lQ(II.sizes) && II.sizes.length === II.data.length && wQ(II.size) && II.sessionId === this.Xt && II.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = II))
        }
        Ye() {
          let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var RI;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (II && this.fi(), this.Rt);
          const sI = this.Rt;
          null === (RI = this.re) || void 0 === RI || RI.ensureSamplingDecision(this.sessionId);
          const QI = this.Ge(),
            TI = this.status;
          if (this.ui(TI), "buffering" === TI || "paused" === TI || "disabled" === TI || QI) return !II || "active" !== TI && "sampled" !== TI || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== sI) return this.Rt;
          if (sI.data.length > 0) {
            var eI;
            const II = this.oi();
            Ze(sI).forEach((RI => {
              try {
                var sI;
                null === (sI = this.Be) || void 0 === sI || sI.trackSize(RI.sessionId, RI.size), this.mi(WI(WI(WI(WI({
                  $snapshot_bytes: RI.size,
                  $snapshot_data: RI.data,
                  $session_id: RI.sessionId,
                  $window_id: RI.windowId,
                  $lib: qg.LIB_NAME,
                  $lib_version: qg.LIB_VERSION,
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
                sM.warn("could not capture snapshot chunk - skipping it", II)
              }
            })), zQ(this.pi) || (Jg.Pt(this.an), this.pi = void 0), null === (eI = this.re) || void 0 === eI || eI.onFlushComplete()
          }
          return this.tn()
        }
        Jn(II) {
          var RI;
          const sI = 2 + ((null === (RI = this.Rt) || void 0 === RI ? void 0 : RI.data.length) || 0),
            WI = II.$session_id,
            QI = this.Rt.sessionId !== WI;
          if (QI || !0 !== this.de && !this.ge && this.Rt.size + II.$snapshot_bytes + sI > 943718.4) {
            const RI = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== RI) return;
            QI && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = WI, this.Rt.windowId = II.$window_id
          }
          this.ge && (this.be || this.Rt.size + II.$snapshot_bytes + sI > 943718.4) ? this.be = !0 : (this.Rt.size += II.$snapshot_bytes, this.Rt.data.push(II.$snapshot_data), this.Rt.sizes.push(II.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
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
          var II, RI;
          const sI = null === (II = this.Rt) || void 0 === II ? void 0 : II.data[(null === (RI = this.Rt) || void 0 === RI ? void 0 : RI.data.length) - 1];
          return sI ? sI.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let II = -1;
          for (let RI = this.Rt.data.length - 1; RI >= 0; RI--)
            if (4 === this.Rt.data[RI].type) {
              II = RI;
              break
            } return 0 > II ? this.tn() : (this.Rt.data = this.Rt.data.slice(II), this.Rt.sizes = this.Rt.sizes.slice(II), this.Rt.size = this.Rt.sizes.reduce(((II, RI) => II + RI), 0), this.Rt)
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
        qt(II, RI) {
          this._instance.register_for_session({
            [Qe]: II
          }), sM.info(II.replace("_", " "), RI), "session_id_changed" !== II && this.Vt("$recording_started", WI({
            reason: II
          }, RI))
        }
        gi(II) {
          var RI;
          return 3 === II.type && -1 !== WM.indexOf(null === (RI = II.data) || void 0 === RI ? void 0 : RI.source)
        }
        ri(II) {
          const RI = this.gi(II);
          RI || !0 === this.de || II.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: II.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: sI,
            sessionId: WI
          } = this.Yt.checkAndGetSessionAndWindowId(!RI, II.timestamp);
          let QI = !1;
          if (RI && (this.le = II.timestamp, this.de)) {
            const RI = "unknown" === this.de;
            this.de = !1, RI || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: II.type
            }), QI = !0)
          }
          const TI = this.Xt !== WI,
            eI = this.je !== sI;
          if (this.je = sI, this.Xt = WI, TI || eI) {
            const II = TI && !1 !== this.de;
            II && (this.de = "unknown"), this.He(II)
          } else if (RI && this.Rn(), QI) {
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
            [se]: this.yi,
            [We]: this._e
          }
        }
        get yi() {
          var II, RI, sI;
          return !!this.se && (null === (II = null === (RI = eM()) || void 0 === RI || null === (sI = RI.isRecording) || void 0 === sI ? void 0 : sI.call(RI)) || void 0 === II || II)
        }
        Dn() {
          var II;
          if (this.se) return;
          this._e = !0;
          const RI = {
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
            sI = this._instance.config.session_recording;
          for (const [lI, AI] of Object.entries(sI || {}))
            if (lI in RI)
              if ("maskInputOptions" === lI) RI.maskInputOptions = WI({
                password: !0
              }, AI);
              else if ("sampling" === lI) {
            const II = null != AI ? AI : {},
              sI = {};
            zQ(II.mousemove) || (sI.mousemove = II.mousemove), zQ(II.mouseInteraction) || (sI.mouseInteraction = II.mouseInteraction), RI.sampling = sI
          } else RI[lI] = AI;
          var QI, TI, eI, gI;
          !0 === (null == sI ? void 0 : sI.captureJsonLd) && !0 !== RI.slimDOMOptions && "all" !== RI.slimDOMOptions && (RI.slimDOMOptions = WI(WI({}, RI.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (RI.recordCanvas = !0, RI.sampling = WI(WI({}, RI.sampling), {}, {
            canvas: this.dn.fps
          }), RI.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, RI.canvasResolutionScale = this.cn, RI.canvasMasking = {
            configured: () => {
              var II;
              return AQ(null === (II = this._instance.config.session_recording) || void 0 === II || null === (II = II.canvasCapture) || void 0 === II ? void 0 : II.maskRegionsFn)
            },
            regionsFn: II => {
              var RI;
              const sI = null === (RI = this._instance.config.session_recording) || void 0 === RI || null === (RI = RI.canvasCapture) || void 0 === RI ? void 0 : RI.maskRegionsFn;
              if (AQ(sI)) try {
                var WI;
                return null !== (WI = sI(II)) && void 0 !== WI ? WI : null
              } catch (II) {
                return this.Ie || (this.Ie = !0, sM.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", II)), null
              }
            }
          }), this.ln && (RI.maskAllInputs = null === (QI = this.ln.maskAllInputs) || void 0 === QI || QI, RI.maskTextSelector = null !== (TI = this.ln.maskTextSelector) && void 0 !== TI ? TI : void 0, RI.blockSelector = null !== (eI = this.ln.blockSelector) && void 0 !== eI ? eI : void 0, RI.maskAllElementAttributes = null !== (gI = this.ln.maskAllElementAttributes) && void 0 !== gI && gI), RI.maskAllElementAttributes && RI.maskAttributeFn && (RI.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, sM.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const MI = eM();
          if (!MI) return void sM.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (II = this.Bn) && void 0 !== II ? II : new cg(MI, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (II, RI) => {
              const sI = `Too many mutations on node '${II}'. Rate limiting. This could be due to SVG animations or something similar`;
              sM.info(sI, {
                node: RI
              }), this.log("[SessionRecording] " + sI, "warn")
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
          const OI = this.vn();
          if (this.se = MI(WI(WI({
              emit: II => {
                this.onRRwebEmit(II)
              },
              plugins: OI,
              errorHandler: (II, RI) => "rrweb" === RI && (this.Me || (this.Me = !0, sM.error("rrweb internal error - recording will continue but may be incomplete", II)), !0)
            }, RI), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void sM.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == sI ? void 0 : sI.captureJsonLd) && WQ && (null == RQ ? void 0 : RQ.MutationObserver) && !this._n && (this._n = function(II, RI, sI) {
            const WI = new WeakMap,
              QI = sI.getCaptureState || (() => !0);
            let TI = jg;
            const eI = function(II, RI) {
                const sI = RI.attributeFilter;
                return RI.maskAllElementAttributes || RI.maskAttributeFn || (null == sI ? void 0 : sI.length) && !sI.includes("id") ? Lg : sI => {
                  const WI = II.getElementById(sI);
                  return !!WI && "SCRIPT" !== WI.nodeName && (!RI.isRecordedElement || RI.isRecordedElement(WI)) && !hg(WI, RI.blockClass, RI.blockSelector)
                }
              }(II, sI),
              gI = RI => {
                try {
                  const gI = QI();
                  if (!TI || !1 === gI || !RI.isConnected || RI.ownerDocument !== II || function(II, RI) {
                      return hg(II, RI.blockClass, RI.blockSelector) || hg(II, RI.maskTextClass, RI.maskTextSelector)
                    }(RI, sI)) return;
                  const MI = function(II) {
                    let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lg,
                      sI = arguments.length > 2 ? arguments[2] : void 0;
                    if (!II || II.length > jg) return null;
                    try {
                      const WI = JSON.parse(II),
                        QI = {
                          maskUrl: sI,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        TI = lQ(WI) ? WI.map((II => og(II, RI, QI))) : og(WI, RI, QI);
                      if (QI.exceeded || qQ(TI) || lQ(TI) && (!TI.length || TI.some(qQ))) return null;
                      const eI = JSON.stringify(TI);
                      return eI.length > 2e4 ? null : [TI, eI]
                    } catch (II) {
                      return null
                    }
                  }(RI.text, eI, sI.maskUrl);
                  if (!MI) return void WI.delete(RI);
                  const [OI, lI] = MI;
                  if (qQ(gI)) return void WI.set(RI, lI);
                  if (WI.get(RI) !== lI) {
                    if (lI.length > TI) return void(TI = 0);
                    sI.emit(OI) && (WI.set(RI, lI), TI -= lI.length)
                  }
                } catch (II) {
                  return
                }
              };
            try {
              const sI = new RI((II => {
                try {
                  if (!TI || !1 === QI()) return;
                  const RI = II => {
                    for (const RI of IM(II)) gI(RI)
                  };
                  for (const sI of II)
                    if ("childList" === sI.type) Pg(sI.target) && gI(sI.target), sI.addedNodes.forEach(RI);
                    else if ("characterData" === sI.type) {
                    const II = sI.target.parentNode;
                    II && Pg(II) && gI(II)
                  } else "attributes" === sI.type && Pg(sI.target) && gI(sI.target)
                } catch (II) {
                  return
                }
              }));
              return sI.observe(II, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let RI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  TI && !1 !== QI() && IM(II.documentElement).forEach((II => {
                    RI && WI.delete(II), gI(II)
                  }))
                },
                stop: () => sI.disconnect()
              }
            } catch (II) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(WQ, RQ.MutationObserver, {
            maskUrl: II => this.mn(II),
            attributeFilter: RI.attributeFilter,
            blockClass: RI.blockClass,
            blockSelector: RI.blockSelector,
            isRecordedElement: II => MI.mirror.getId(II) > 0,
            maskAllElementAttributes: RI.maskAllElementAttributes,
            maskAttributeFn: RI.maskAttributeFn,
            maskTextClass: RI.maskTextClass,
            maskTextSelector: RI.maskTextSelector,
            getCaptureState: () => {
              var II;
              return !0 !== (null === (II = this._instance.config.session_recording) || void 0 === II ? void 0 : II.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: II => this.wn(II)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = EQ(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: RI,
            activePlugins: OI.map((II => null == II ? void 0 : II.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(II, RI) {
          return this.Vt(II, RI)
        }
      };
      eQ.__PosthogExtensions__ = eQ.__PosthogExtensions__ || {}, eQ.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: II => ({
          name: "rrweb/console@1",
          observer: IQ,
          options: II
        }),
        getRecordNetworkPlugin: II => ({
          name: "rrweb/network@1",
          observer: mT,
          options: II
        })
      }, eQ.__PosthogExtensions__.rrweb = {
        record: mW,
        version: "v2",
        wasMaxDepthReached: () => Rs,
        resetMaxDepthState() {
          Rs = !1, Is = !1
        },
        getLastSnapshotCost: () => DI,
        getMutationCost: () => WI({}, UI),
        getDeferredStylesheetStats: () => WI({}, GI),
        getDiscardedDurationSamples: () => nI,
        getObserverInitFailures: () => Ps.size ? Array.from(Ps) : void 0,
        resetSnapshotCostState() {
          FI = 0, iI = 0, mI = 0, jI = 0, nI = 0, VI = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, DI = null, BI = null, tI = [], fI = 0, YI = 0, UI = {
            slowestBatchMs: 0
          }, GI = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, eQ.__PosthogExtensions__.initSessionRecording = (II, RI) => new dM(II, RI)
    }()
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);