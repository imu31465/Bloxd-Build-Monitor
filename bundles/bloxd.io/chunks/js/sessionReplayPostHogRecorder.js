export const id = 63;
export const ids = [63];
export const modules = {
  41492: () => {
    ! function() {
      function XX(RX) {
        return (XX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
          return typeof XX
        } : function(XX) {
          return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
        })(RX)
      }

      function RX(RX, CX, fX) {
        return (CX = function(RX) {
          var CX = function(RX) {
            if ("object" != XX(RX) || !RX) return RX;
            var CX = RX[Symbol.toPrimitive];
            if (void 0 !== CX) {
              var fX = CX.call(RX, "string");
              if ("object" != XX(fX)) return fX;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(RX)
          }(RX);
          return "symbol" == XX(CX) ? CX : CX + ""
        }(CX)) in RX ? Object.defineProperty(RX, CX, {
          value: fX,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : RX[CX] = fX, RX
      }

      function CX(XX, RX) {
        var CX = Object.keys(XX);
        if (Object.getOwnPropertySymbols) {
          var fX = Object.getOwnPropertySymbols(XX);
          RX && (fX = fX.filter((function(RX) {
            return Object.getOwnPropertyDescriptor(XX, RX).enumerable
          }))), CX.push.apply(CX, fX)
        }
        return CX
      }

      function fX(XX) {
        for (var fX = 1; arguments.length > fX; fX++) {
          var aX = null != arguments[fX] ? arguments[fX] : {};
          fX % 2 ? CX(Object(aX), !0).forEach((function(CX) {
            RX(XX, CX, aX[CX])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(aX)) : CX(Object(aX)).forEach((function(RX) {
            Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(aX, RX))
          }))
        }
        return XX
      }

      function aX(XX, RX, CX, fX, aX, nX, AX) {
        try {
          var oX = XX[nX](AX),
            iX = oX.value
        } catch (XX) {
          return void CX(XX)
        }
        oX.done ? RX(iX) : Promise.resolve(iX).then(fX, aX)
      }

      function nX(XX) {
        return function() {
          var RX = this,
            CX = arguments;
          return new Promise((function(fX, nX) {
            var AX = XX.apply(RX, CX);

            function oX(XX) {
              aX(AX, fX, nX, oX, iX, "next", XX)
            }

            function iX(XX) {
              aX(AX, fX, nX, oX, iX, "throw", XX)
            }
            oX(void 0)
          }))
        }
      }
      const AX = ["type"];
      var oX = function(XX) {
          return XX[XX.DomContentLoaded = 0] = "DomContentLoaded", XX[XX.Load = 1] = "Load", XX[XX.FullSnapshot = 2] = "FullSnapshot", XX[XX.IncrementalSnapshot = 3] = "IncrementalSnapshot", XX[XX.Meta = 4] = "Meta", XX[XX.Custom = 5] = "Custom", XX[XX.Plugin = 6] = "Plugin", XX
        }({}),
        iX = function(XX) {
          return XX[XX.Mutation = 0] = "Mutation", XX[XX.MouseMove = 1] = "MouseMove", XX[XX.MouseInteraction = 2] = "MouseInteraction", XX[XX.Scroll = 3] = "Scroll", XX[XX.ViewportResize = 4] = "ViewportResize", XX[XX.Input = 5] = "Input", XX[XX.TouchMove = 6] = "TouchMove", XX[XX.MediaInteraction = 7] = "MediaInteraction", XX[XX.StyleSheetRule = 8] = "StyleSheetRule", XX[XX.CanvasMutation = 9] = "CanvasMutation", XX[XX.Font = 10] = "Font", XX[XX.Log = 11] = "Log", XX[XX.Drag = 12] = "Drag", XX[XX.StyleDeclaration = 13] = "StyleDeclaration", XX[XX.Selection = 14] = "Selection", XX[XX.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", XX[XX.CustomElement = 16] = "CustomElement", XX
        }({}),
        LX = function(XX) {
          return XX[XX.MouseUp = 0] = "MouseUp", XX[XX.MouseDown = 1] = "MouseDown", XX[XX.Click = 2] = "Click", XX[XX.ContextMenu = 3] = "ContextMenu", XX[XX.DblClick = 4] = "DblClick", XX[XX.Focus = 5] = "Focus", XX[XX.Blur = 6] = "Blur", XX[XX.TouchStart = 7] = "TouchStart", XX[XX.TouchMove_Departed = 8] = "TouchMove_Departed", XX[XX.TouchEnd = 9] = "TouchEnd", XX[XX.TouchCancel = 10] = "TouchCancel", XX
        }({}),
        cX = function(XX) {
          return XX[XX.Mouse = 0] = "Mouse", XX[XX.Pen = 1] = "Pen", XX[XX.Touch = 2] = "Touch", XX
        }({}),
        dX = function(XX) {
          return XX[XX["2D"] = 0] = "2D", XX[XX.WebGL = 1] = "WebGL", XX[XX.WebGL2 = 2] = "WebGL2", XX
        }({}),
        hX = function(XX) {
          return XX[XX.Play = 0] = "Play", XX[XX.Pause = 1] = "Pause", XX[XX.Seeked = 2] = "Seeked", XX[XX.VolumeChange = 3] = "VolumeChange", XX[XX.RateChange = 4] = "RateChange", XX
        }({}),
        PX = function(XX) {
          return XX[XX.Document = 0] = "Document", XX[XX.DocumentType = 1] = "DocumentType", XX[XX.Element = 2] = "Element", XX[XX.Text = 3] = "Text", XX[XX.CDATA = 4] = "CDATA", XX[XX.Comment = 5] = "Comment", XX
        }({});

      function GX(XX, RX) {
        return -1 !== XX.indexOf(RX)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var NX = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${NX.source}`, "i"), new RegExp(NX.source, "gi"), "0".repeat(32), "0".repeat(16);
      var eX = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        bX = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        QX = {};

      function TX(XX) {
        if (QX[XX]) return QX[XX];
        const RX = function(XX) {
            var RX, CX;
            const fX = null === (RX = globalThis) || void 0 === RX || null === (RX = RX.Zone) || void 0 === RX || null === (CX = RX.__symbol__) || void 0 === CX ? void 0 : CX.call(RX, XX);
            return fX && globalThis[fX] ? globalThis[fX] : void 0
          }(XX) || globalThis[XX],
          CX = RX.prototype,
          fX = XX in eX ? eX[XX] : void 0,
          aX = Boolean(fX && fX.every((XX => {
            var RX;
            return Boolean(null === (RX = Object.getOwnPropertyDescriptor(CX, XX)) || void 0 === RX || null === (RX = RX.get) || void 0 === RX ? void 0 : RX.toString().includes("[native code]"))
          }))),
          nX = XX in bX ? bX[XX] : void 0,
          AX = Boolean(nX && nX.every((XX => {
            var RX;
            return "function" == typeof CX[XX] && (null === (RX = CX[XX]) || void 0 === RX ? void 0 : RX.toString().includes("[native code]"))
          })));
        if (aX && AX) return QX[XX] = RX.prototype, RX.prototype;
        const oX = document.createElement("iframe");
        oX.style.display = "none";
        let iX = !1;
        try {
          document.body.appendChild(oX);
          const fX = oX.contentWindow;
          if (!fX) return RX.prototype;
          const aX = fX[XX].prototype;
          return aX ? (GX(LX = navigator.userAgent, "AppleWebKit") && !GX(LX, "Chrome") && (oX.classList.add("rr-block", "ph-no-capture"), oX.setAttribute("__rrwebUntaintedPrototype", XX), iX = !0), QX[XX] = aX) : CX
        } catch (XX) {
          return CX
        } finally {
          !iX && oX.parentNode && document.body.removeChild(oX)
        }
        var LX
      }
      var uX = Object.create(null);

      function jX(XX, RX, CX) {
        var fX;
        const aX = uX[XX],
          nX = aX[CX];
        if (nX) return nX.call(RX);
        const AX = TX(XX),
          oX = null === (fX = Object.getOwnPropertyDescriptor(AX, CX)) || void 0 === fX ? void 0 : fX.get;
        return oX ? (aX[CX] = oX, oX.call(RX)) : RX[CX]
      }
      uX.Node = Object.create(null), uX.ShadowRoot = Object.create(null), uX.MutationObserver = Object.create(null), uX.Element = Object.create(null);
      var SX, zX = {};

      function WX(XX, RX, CX) {
        const fX = `${XX}.${String(CX)}`;
        if (zX[fX]) return zX[fX].bind(RX);
        const aX = TX(XX)[CX];
        return "function" != typeof aX ? RX[CX] : (zX[fX] = aX, aX.bind(RX))
      }

      function ZX() {
        return TX("MutationObserver").constructor
      }

      function JX(XX, RX, CX) {
        try {
          if (!(RX in XX)) return () => {};
          const fX = XX[RX],
            aX = {
              next: fX
            },
            nX = CX((function() {
              for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
              return aX.next.apply(this, RX)
            }));
          return "function" == typeof nX && (nX.prototype = nX.prototype || {}, Object.defineProperties(nX, {
            __rrweb_original__: {
              enumerable: !1,
              value: fX
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: aX
            }
          })), XX[RX] = nX, () => {
            if (XX[RX] === nX) return void(XX[RX] = aX.next);
            const CX = XX => {
              var RX;
              return "function" == typeof XX ? null !== (RX = XX.__rrweb_layer__) && void 0 !== RX ? RX : XX.__posthog_layer__ : void 0
            };
            let fX = XX[RX],
              AX = CX(fX);
            for (; AX;) {
              if (AX.next === nX) return void(AX.next = aX.next);
              fX = AX.next, AX = CX(fX)
            }
          }
        } catch (XX) {
          return () => {}
        }
      }
      var pX = {
        childNodes: XX => jX("Node", XX, "childNodes"),
        parentNode: XX => jX("Node", XX, "parentNode"),
        parentElement: XX => jX("Node", XX, "parentElement"),
        textContent: XX => jX("Node", XX, "textContent"),
        isConnected(XX) {
          if (void 0 === SX) {
            var RX;
            const XX = null === (RX = Object.getOwnPropertyDescriptor(TX("Node"), "isConnected")) || void 0 === RX ? void 0 : RX.get;
            SX = (null == XX ? void 0 : XX.toString().includes("[native code]")) ? XX : null
          }
          return null == SX ? void 0 : SX.call(XX)
        },
        contains: (XX, RX) => WX("Node", XX, "contains")(RX),
        getRootNode: XX => WX("Node", XX, "getRootNode")(),
        host: XX => XX && "host" in XX ? jX("ShadowRoot", XX, "host") : null,
        styleSheets: XX => XX.styleSheets,
        shadowRoot: XX => XX && "shadowRoot" in XX ? jX("Element", XX, "shadowRoot") : null,
        querySelector: (XX, RX) => WX("Element", XX, "querySelector")(RX),
        querySelectorAll: (XX, RX) => WX("Element", XX, "querySelectorAll")(RX),
        mutationObserver: ZX,
        patch: JX
      };

      function BX() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (XX) {}
        return Date.now()
      }
      var VX = 0,
        MX = 0;

      function UX() {
        VX += 1
      }

      function FX() {
        return VX
      }

      function xX(XX, RX) {
        return (RX !== VX || XX > 6e4) && (MX += 1, !0)
      }
      var yX = 0,
        kX = 0,
        mX = 0,
        vX = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        KX = null,
        qX = null,
        lX = [],
        YX = 0,
        DX = 0,
        IX = {
          slowestBatchMs: 0
        },
        wX = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function HX(XX) {
        var RX;
        (yX += 1) > 1 || (vX = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, lX = [], YX = 0, qX = (RX = XX) && RX > 0 ? RX : null, kX = BX(), mX = VX)
      }

      function sX() {
        return 0 === yX ? KX || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (yX -= 1) > 0 ? vX : (vX.durationMs = BX() - kX, vX.deferredStylesheetCount = YX, wX.deferredCount += YX, qX = null, xX(vX.durationMs, mX) ? vX : KX = vX)
      }

      function OX(XX, RX, CX) {
        let fX = XX.length;
        if (CX >= 32) return fX;
        for (let aX = 0; XX.length > aX; aX++) {
          const nX = XX[aX];
          try {
            const XX = nX.cssRules;
            if (XX && XX.length) fX += OX(XX, RX, CX + 1);
            else if (RX && nX.styleSheet) {
              const XX = nX.styleSheet;
              if (!RX.has(XX)) {
                RX.add(XX);
                const aX = XX.rules || XX.cssRules;
                aX && (fX += OX(aX, RX, CX + 1))
              }
            }
          } catch (XX) {}
        }
        return fX
      }

      function gX(XX) {
        if (0 === yX) return;
        const RX = OX(XX, null, 0);
        vX.cssRuleCount += RX, DX > 0 && (vX.nonDeferrableCssRuleCount += RX)
      }

      function EX(XX) {
        DX += 1;
        try {
          return XX()
        } finally {
          DX -= 1
        }
      }

      function tX(XX) {
        yX > 0 && (vX.stylesheetMs += XX)
      }

      function rX(XX) {
        if (0 === yX || null === qX) return !1;
        const RX = vX.cssRuleCount - vX.nonDeferrableCssRuleCount;
        return RX >= qX || RX + function(XX) {
          try {
            const RX = XX && (XX.rules || XX.cssRules);
            if (!RX) return 0;
            const CX = new WeakSet;
            return CX.add(XX), OX(RX, CX, 0)
          } catch (XX) {
            return 0
          }
        }(XX) > qX
      }

      function XR() {
        const XX = lX;
        return lX = [], XX
      }

      function RR() {
        wX.failedCount += 1
      }

      function CR(XX) {
        XX > 0 && (wX.abandonedCount += XX)
      }

      function fR(XX) {
        return fR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
          return typeof XX
        } : function(XX) {
          return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
        }, fR(XX)
      }

      function aR(XX, RX, CX) {
        return (RX = function(XX) {
          var RX = function(XX) {
            if ("object" != fR(XX) || !XX) return XX;
            var RX = XX[Symbol.toPrimitive];
            if (void 0 !== RX) {
              var CX = RX.call(XX, "string");
              if ("object" != fR(CX)) return CX;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(XX)
          }(XX);
          return "symbol" == fR(RX) ? RX : RX + ""
        }(RX)) in XX ? Object.defineProperty(XX, RX, {
          value: CX,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : XX[RX] = CX, XX
      }

      function nR(XX) {
        return XX.nodeType === XX.ELEMENT_NODE
      }

      function AR(XX) {
        const RX = XX && "host" in XX && "mode" in XX && pX.host(XX) || null;
        return Boolean(RX && "shadowRoot" in RX && pX.shadowRoot(RX) === XX)
      }

      function oR(XX) {
        return "[object ShadowRoot]" === {}.toString.call(XX)
      }

      function iR(XX) {
        return XX.includes(" background-clip: text;") && !XX.includes(" -webkit-background-clip: text;") && (XX = XX.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), XX
      }

      function LR(XX) {
        const {
          cssText: RX
        } = XX;
        if (3 > RX.split('"').length) return RX;
        const CX = ["@import", `url(${JSON.stringify(XX.href)})`];
        return "" === XX.layerName ? CX.push("layer") : XX.layerName && CX.push(`layer(${XX.layerName})`), XX.supportsText && CX.push(`supports(${XX.supportsText})`), XX.media.length && CX.push(XX.media.mediaText), CX.join(" ") + ";"
      }
      var cR = 0;

      function dR(XX) {
        const RX = 0 === cR,
          CX = RX ? BX() : 0;
        cR += 1;
        try {
          const RX = XX.rules || XX.cssRules;
          if (!RX) return null;
          gX(RX);
          let CX = XX.href;
          return !CX && XX.ownerNode && (CX = XX.ownerNode.baseURI), iR(Array.from(RX, (XX => hR(XX, CX))).join(""))
        } catch (XX) {
          return null
        } finally {
          cR -= 1, RX && tX(BX() - CX)
        }
      }

      function hR(XX, RX) {
        if (GR(XX)) {
          let RX;
          try {
            RX = dR(XX.styleSheet) || LR(XX)
          } catch (CX) {
            RX = XX.cssText
          }
          try {
            var CX;
            if (RX && (null === (CX = XX.styleSheet) || void 0 === CX ? void 0 : CX.href)) return VR(RX, XX.styleSheet.href)
          } catch (XX) {}
          return RX
        } {
          let CX = XX.cssText;
          return NR(XX) && XX.selectorText.includes(":") && (CX = PR(CX)), RX ? VR(CX, RX) : CX
        }
      }

      function PR(XX) {
        return XX.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function GR(XX) {
        return "styleSheet" in XX
      }

      function NR(XX) {
        return "selectorText" in XX
      }
      var eR = /^-?[A-Za-z_][\w-]*$/,
        bR = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var QR = class {
        constructor() {
          aR(this, "idNodeMap", new Map), aR(this, "nodeMetaMap", new WeakMap)
        }
        getId(XX) {
          var RX, CX;
          return XX && null !== (RX = null === (CX = this.getMeta(XX)) || void 0 === CX ? void 0 : CX.id) && void 0 !== RX ? RX : -1
        }
        CfX(XX) {
          return this.idNodeMap.get(XX) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(XX) {
          return this.nodeMetaMap.get(XX) || null
        }
        removeNodeFromMap(XX) {
          const RX = this.getId(XX);
          if (this.idNodeMap.delete(RX), XX.childNodes && XX.childNodes.forEach((XX => this.removeNodeFromMap(XX))), nR(XX)) {
            const RX = pX.shadowRoot(XX);
            RX && this.removeNodeFromMap(RX), "IFRAME" === XX.nodeName && XX.contentDocument && this.removeNodeFromMap(XX.contentDocument)
          }
        }
        has(XX) {
          return this.idNodeMap.has(XX)
        }
        hasNode(XX) {
          return this.nodeMetaMap.has(XX)
        }
        add(XX, RX) {
          this.idNodeMap.set(RX.id, XX), this.nodeMetaMap.set(XX, RX)
        }
        replace(XX, RX) {
          const CX = this.CfX(XX);
          if (CX) {
            const XX = this.nodeMetaMap.get(CX);
            XX && this.nodeMetaMap.set(RX, XX)
          }
          this.idNodeMap.set(XX, RX)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function TR(XX) {
        let {
          element: RX,
          maskInputOptions: CX,
          tagName: fX,
          type: aX,
          value: nX,
          maskInputFn: AX
        } = XX, oX = nX || "";
        const iX = aX && uR(aX);
        return (CX[fX.toLowerCase()] || iX && CX[iX]) && (oX = AX ? AX(oX, RX) : "*".repeat(oX.length)), oX
      }

      function uR(XX) {
        return XX.toLowerCase()
      }
      var jR = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function SR(XX) {
        let {
          element: RX,
          name: CX,
          value: fX,
          maskAllElementAttributes: aX,
          maskAttributeFn: nX,
          isGenerated: AX = !1
        } = XX;
        return fX ? aX ? AX && jR.has(uR(CX)) ? fX : "*".repeat(fX.length) : nX ? nX(CX, fX, RX) : fX : fX
      }
      var zR = "__rrweb_original__";

      function WR(XX) {
        try {
          const RX = XX.type;
          return XX.hasAttribute("data-rr-is-password") ? "password" : RX ? uR(RX) : null
        } catch (XX) {
          return null
        }
      }
      var ZR = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        JR = /^(?:[a-z+]+:)?\/\//i,
        pR = /^www\..*/i,
        BR = /^(data:)([^,]*),(.*)/i;

      function VR(XX, RX) {
        return (XX || "").replace(ZR, ((XX, CX, fX, aX, nX, AX) => {
          const oX = fX || nX || AX,
            iX = CX || aX || "";
          if (!oX) return XX;
          if (JR.test(oX) || pR.test(oX)) return `url(${iX}${oX}${iX})`;
          if (BR.test(oX)) return `url(${iX}${oX}${iX})`;
          if ("/" === oX[0]) return `url(${iX}${function(XX){let RX="";return RX=XX.indexOf("//")>-1?XX.split("/").slice(0,3).join("/"):XX.split("/")[0],RX=RX.split("?")[0],RX}(RX)+oX}${iX})`;
          const LX = RX.split("/"),
            cX = oX.split("/");
          LX.pop();
          for (const RX of cX) "." !== RX && (".." === RX ? LX.pop() : LX.push(RX));
          return `url(${iX}${LX.join("/")}${iX})`
        }))
      }
      var MR, UR, FR = new Map,
        xR = 1,
        yR = new RegExp("[^a-z0-9-_:]");

      function kR() {
        return xR++
      }
      var mR = !1,
        vR = /^[^ \t\n\r\u000c]+/,
        KR = /^[, \t\n\r\u000c]+/,
        qR = new WeakMap;

      function lR(XX, RX) {
        return RX && "" !== RX.trim() ? YR(XX, RX) : RX
      }

      function YR(XX, RX) {
        let CX = qR.get(XX);
        if (CX || (CX = XX.createElement("a"), qR.set(XX, CX)), RX) {
          if (RX.startsWith("blob:") || RX.startsWith("data:")) return RX
        } else RX = "";
        return CX.setAttribute("href", RX), CX.href
      }

      function DR(XX, RX) {
        return (null == RX ? void 0 : RX.maxBase64ImageLength) ? function(XX, RX) {
          return RX && XX.length > RX ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : XX
        }(XX, RX.maxBase64ImageLength) : XX
      }

      function IR(XX, RX, CX, fX, aX, nX) {
        if (!fX) return fX;
        if ("src" === CX || "href" === CX && ("use" !== RX || "#" !== fX[0])) {
          if ("link" === RX && aX) {
            var AX;
            const XX = null === (AX = aX.sheet) || void 0 === AX ? void 0 : AX.href;
            if (XX) return XX
          }
          const CX = lR(XX, fX);
          if (CX.startsWith("data:")) {
            if ("img" === RX && aX) {
              let XX = CX;
              return ((null == nX ? void 0 : nX.type) || void 0 !== (null == nX ? void 0 : nX.quality)) && (XX = function(XX, RX, CX, fX) {
                if (1e5 > RX.length) return RX;
                if (!XX.complete || 0 === XX.naturalWidth) return RX;
                if (XX.naturalWidth > 4096 || XX.naturalHeight > 4096) return RX;
                const aX = FR.get(RX);
                if (aX && aX.type === CX && aX.quality === fX) return aX.result;
                try {
                  const aX = document.createElement("canvas");
                  aX.width = XX.naturalWidth, aX.height = XX.naturalHeight;
                  const nX = aX.getContext("2d");
                  if (!nX) return RX;
                  nX.drawImage(XX, 0, 0);
                  const AX = aX.toDataURL(CX || "image/webp", null != fX ? fX : .4),
                    oX = RX.length > AX.length ? AX : RX;
                  if (FR.size >= 10) {
                    const XX = FR.keys().next().value;
                    void 0 !== XX && FR.delete(XX)
                  }
                  return FR.set(RX, {
                    type: CX,
                    quality: fX,
                    result: oX
                  }), oX
                } catch (XX) {
                  return RX
                }
              }(aX, CX, nX.type, nX.quality)), DR(XX, nX)
            }
            if ("image" === RX) return DR(CX, nX)
          }
          return CX
        }
        if ("xlink:href" === CX && "#" !== fX[0]) {
          const CX = lR(XX, fX);
          return "image" === RX && CX.startsWith("data:") ? DR(CX, nX) : CX
        }
        return "background" !== CX || "table" !== RX && "td" !== RX && "th" !== RX ? "srcset" === CX ? function(XX, RX) {
          if ("" === RX.trim()) return RX;
          let CX = 0;

          function fX(XX) {
            let fX;
            const aX = XX.exec(RX.substring(CX));
            return aX ? (fX = aX[0], CX += fX.length, fX) : ""
          }
          const aX = [];
          for (; fX(KR), RX.length > CX;) {
            let nX = fX(vR);
            if ("," === nX.slice(-1)) nX = lR(XX, nX.substring(0, nX.length - 1)), aX.push(nX);
            else {
              let fX = "";
              nX = lR(XX, nX);
              let AX = !1;
              for (;;) {
                const XX = RX.charAt(CX);
                if ("" === XX) {
                  aX.push((nX + fX).trim());
                  break
                }
                if (AX) ")" === XX && (AX = !1);
                else {
                  if ("," === XX) {
                    CX += 1, aX.push((nX + fX).trim());
                    break
                  }
                  "(" === XX && (AX = !0)
                }
                fX += XX, CX += 1
              }
            }
          }
          return aX.join(", ")
        }(XX, fX) : "style" === CX ? VR(fX, YR(XX)) : "object" === RX && "data" === CX ? lR(XX, fX) : fX : lR(XX, fX)
      }

      function wR(XX, RX, CX) {
        return ("video" === XX || "audio" === XX) && "autoplay" === uR(RX)
      }

      function HR(XX) {
        return "string" == typeof XX && uR(XX).split(/\s+/).includes("stylesheet")
      }

      function sR(XX, RX, CX) {
        if (!XX) return !1;
        if (XX.nodeType !== XX.ELEMENT_NODE) return !!CX && sR(pX.parentNode(XX), RX, CX);
        for (let fX = XX.classList.length; fX--;)
          if (RX.test(XX.classList[fX])) return !0;
        return !!CX && sR(pX.parentNode(XX), RX, CX)
      }

      function OR(XX, RX, CX, fX) {
        let aX;
        if (nR(XX)) {
          if (aX = XX, !pX.childNodes(aX).length) return !1
        } else {
          if (null === pX.parentElement(XX)) return !1;
          aX = pX.parentElement(XX)
        }
        try {
          if ("string" == typeof RX) {
            if (fX) {
              if (aX.closest(`.${RX}`)) return !0
            } else if (aX.classList.contains(RX)) return !0
          } else if (sR(aX, RX, fX)) return !0;
          if (CX)
            if (fX) {
              if (aX.closest(CX)) return !0
            } else if (aX.matches(CX)) return !0
        } catch (XX) {}
        return !1
      }

      function gR(XX, RX, CX) {
        const fX = XX.removeEventListener;
        "function" == typeof fX && fX.call(XX, RX, CX)
      }
      var ER = new Map;

      function tR(XX, RX) {
        return Array.from(XX.styleSheets).find((XX => XX.href === RX))
      }

      function rR(XX) {
        return null == XX ? "" : XX.toLowerCase()
      }
      var XC = !1,
        RC = !1;

      function CC(XX, RX) {
        const {
          doc: CX,
          mirror: fX,
          blockClass: aX,
          blockSelector: nX,
          maskTextClass: AX,
          maskTextSelector: oX,
          skipChild: iX = !1,
          inlineStylesheet: LX = !0,
          maskInputOptions: cX = {},
          maskTextFn: dX,
          maskInputFn: hX,
          maskAllElementAttributes: GX = !1,
          maskAttributeFn: NX,
          slimDOMOptions: eX,
          dataURLOptions: bX = {},
          inlineImages: QX = !1,
          recordCanvas: TX = !1,
          canvasMaskingConfigured: uX,
          onSerialize: jX,
          onIframeLoad: SX,
          iframeLoadTimeout: zX = 5e3,
          onIframeListenerRegistered: WX,
          onStylesheetLoad: ZX,
          stylesheetLoadTimeout: JX = 5e3,
          keepIframeSrcFn: BX = () => !1,
          newlyAddedElement: VX = !1,
          depth: MX = 0,
          maxDepth: UX = 50
        } = RX;
        let {
          needsMask: FX
        } = RX, {
          preserveWhiteSpace: xX = !0
        } = RX;
        if (MX >= UX) return RC = !0, XC || (XC = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${UX}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        FX || (FX = OR(XX, AX, oX, void 0 === FX)), yX > 0 && (vX.nodeCount += 1);
        const kX = function(XX, RX) {
          const {
            doc: CX,
            mirror: fX,
            blockClass: aX,
            blockSelector: nX,
            needsMask: AX,
            inlineStylesheet: oX,
            maskInputOptions: iX = {},
            maskTextFn: LX,
            maskInputFn: cX,
            maskAllElementAttributes: dX = !1,
            maskAttributeFn: hX,
            dataURLOptions: GX = {},
            inlineImages: NX,
            recordCanvas: eX,
            canvasMaskingConfigured: bX,
            keepIframeSrcFn: QX,
            newlyAddedElement: TX = !1
          } = RX, uX = function(XX, RX) {
            if (!RX.hasNode(XX)) return;
            const CX = RX.getId(XX);
            return 1 === CX ? void 0 : CX
          }(CX, fX);
          switch (XX.nodeType) {
            case XX.DOCUMENT_NODE:
              return "CSS1Compat" !== XX.compatMode ? {
                type: PX.Document,
                childNodes: [],
                compatMode: XX.compatMode
              } : {
                type: PX.Document,
                childNodes: []
              };
            case XX.DOCUMENT_TYPE_NODE:
              return {
                type: PX.DocumentType, name: XX.name, publicId: XX.publicId, systemId: XX.systemId, rootId: uX
              };
            case XX.ELEMENT_NODE:
              return function(XX, RX) {
                const {
                  doc: CX,
                  blockClass: fX,
                  blockSelector: aX,
                  inlineStylesheet: nX,
                  maskInputOptions: AX = {},
                  maskInputFn: oX,
                  maskAllElementAttributes: iX = !1,
                  maskAttributeFn: LX,
                  dataURLOptions: cX = {},
                  inlineImages: dX,
                  recordCanvas: hX,
                  canvasMaskingConfigured: GX,
                  keepIframeSrcFn: NX,
                  newlyAddedElement: eX = !1,
                  rootId: bX
                } = RX, QX = function(XX, RX, CX) {
                  try {
                    if ("string" == typeof RX) {
                      if (XX.classList.contains(RX)) return !0
                    } else
                      for (let CX = XX.classList.length; CX--;)
                        if (RX.test(XX.classList[CX])) return !0;
                    if (CX) return XX.matches(CX)
                  } catch (XX) {}
                  return !1
                }(XX, fX, aX), TX = function(XX) {
                  if (XX instanceof HTMLFormElement) return "form";
                  const RX = uR(XX.tagName);
                  return yR.test(RX) ? "div" : RX
                }(XX), uX = new Set;
                let jX = {};
                const SX = XX.attributes.length;
                for (let PX = 0; SX > PX; PX++) {
                  const RX = XX.attributes[PX];
                  wR(TX, RX.name) || (jX[RX.name] = IR(CX, TX, uR(RX.name), RX.value, XX, cX))
                }
                if ("link" === TX && nX && !QX && HR(jX.rel)) {
                  let RX = XX.sheet;
                  if (!RX) {
                    const fX = function(XX) {
                      return XX.href
                    }(XX);
                    fX && (RX = tR(CX, fX), !RX && fX.includes(".css")) && (RX = tR(CX, window.location.origin + "/" + fX.replace(window.location.href, "")))
                  }
                  let fX = null;
                  RX && (rX(RX) ? yX > 0 && (lX.push(XX), YX += 1) : fX = dR(RX)), fX && (delete jX.rel, delete jX.href, jX._cssText = fX)
                }
                var zX;
                if ("style" === TX && XX.sheet && !(XX.innerText || pX.textContent(XX) || "").trim().length) {
                  const RX = EX((() => dR(XX.sheet)));
                  RX && (jX._cssText = RX)
                }
                if ("input" === TX || "textarea" === TX || "select" === TX) {
                  const RX = XX.value,
                    CX = XX.checked;
                  "radio" !== jX.type && "checkbox" !== jX.type && "submit" !== jX.type && "button" !== jX.type && RX ? jX.value = TR({
                    element: XX,
                    type: WR(XX),
                    tagName: TX,
                    value: RX,
                    maskInputOptions: AX,
                    maskInputFn: oX
                  }) : CX && (jX.checked = CX)
                }
                if ("option" === TX && (XX.selected && !AX.select ? jX.selected = !0 : delete jX.selected), "dialog" === TX && XX.open) {
                  try {
                    jX.rr_open_mode = XX.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (XX) {
                    jX.rr_open_mode = "modal", jX.ph_rr_could_not_detect_modal = !0
                  }
                  uX.add("rr_open_mode")
                }
                if ("canvas" === TX && hX && !(null == GX ? void 0 : GX())) try {
                  if ("2d" === XX.__context)(function(XX) {
                    const RX = XX.getContext("2d");
                    if (!RX) return !0;
                    for (let CX = 0; XX.width > CX; CX += 50)
                      for (let fX = 0; XX.height > fX; fX += 50) {
                        const aX = RX.getImageData,
                          nX = zR in aX ? aX[zR] : aX;
                        let AX;
                        try {
                          AX = nX.call(RX, CX, fX, Math.min(50, XX.width - CX), Math.min(50, XX.height - fX))
                        } catch (XX) {
                          return !1
                        }
                        if (new Uint32Array(AX.data.buffer).some((XX => 0 !== XX))) return !1
                      }
                    return !0
                  })(XX) || (jX.rr_dataURL = XX.toDataURL(cX.type, cX.quality));
                  else if (!("__context" in XX)) {
                    const RX = XX.toDataURL(cX.type, cX.quality),
                      fX = CX.createElement("canvas");
                    fX.width = XX.width, fX.height = XX.height, RX !== fX.toDataURL(cX.type, cX.quality) && (jX.rr_dataURL = RX)
                  }
                } catch (XX) {
                  "SecurityError" === (null == (zX = XX) ? void 0 : zX.name) ? mR || (mR = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", zX)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", zX)
                }
                let WX, ZX = !1;
                if ("img" === TX && dX) {
                  MR || (MR = CX.createElement("canvas"), UR = MR.getContext("2d"));
                  const RX = XX,
                    fX = RX.currentSrc || RX.getAttribute("src") || "<unknown-src>",
                    aX = RX.crossOrigin,
                    nX = (RX, CX) => ZX ? SR({
                      element: XX,
                      name: RX,
                      value: CX,
                      maskAllElementAttributes: iX,
                      maskAttributeFn: LX
                    }) : CX,
                    AX = () => {
                      gR(RX, "load", AX);
                      try {
                        MR.width = RX.naturalWidth, MR.height = RX.naturalHeight, UR.drawImage(RX, 0, 0);
                        const XX = MR.toDataURL(cX.type, cX.quality);
                        jX.rr_dataURL = nX("rr_dataURL", XX)
                      } catch (XX) {
                        if ("anonymous" !== RX.crossOrigin) return RX.crossOrigin = "anonymous", void(RX.complete && 0 !== RX.naturalWidth ? AX() : RX.addEventListener("load", AX));
                        console.warn(`Cannot inline img src=${fX}! Error: ${XX}`)
                      }
                      "anonymous" === RX.crossOrigin && (aX ? jX.crossOrigin = nX("crossOrigin", aX) : RX.removeAttribute("crossorigin"))
                    };
                  RX.complete && 0 !== RX.naturalWidth ? AX() : RX.addEventListener("load", AX)
                }
                if ("audio" === TX || "video" === TX) {
                  const RX = jX;
                  RX.rr_mediaState = XX.paused ? "paused" : "played", uX.add("rr_mediaState"), RX.rr_mediaCurrentTime = XX.currentTime, RX.rr_mediaPlaybackRate = XX.playbackRate, RX.rr_mediaMuted = XX.muted, RX.rr_mediaLoop = XX.loop, RX.rr_mediaVolume = XX.volume
                }
                if (eX || (XX.scrollLeft && (jX.rr_scrollLeft = XX.scrollLeft), XX.scrollTop && (jX.rr_scrollTop = XX.scrollTop)), QX) {
                  var JX, BX, VX;
                  const {
                    width: RX,
                    height: fX,
                    left: aX,
                    top: nX
                  } = XX.getBoundingClientRect(), AX = null === (JX = CX.defaultView) || void 0 === JX ? void 0 : JX.getComputedStyle(XX);
                  jX = {
                    class: jX.class,
                    rr_width: `${RX}px`,
                    rr_height: `${fX}px`,
                    rr_left: `${Math.floor(aX+((null===(BX=CX.defaultView)||void 0===BX?void 0:BX.scrollX)||0))}px`,
                    rr_top: `${Math.floor(nX+((null===(VX=CX.defaultView)||void 0===VX?void 0:VX.scrollY)||0))}px`
                  }, uX.add("rr_width"), uX.add("rr_height"), uX.add("rr_left"), uX.add("rr_top"), AX && (jX.rr_position = AX.position || "static", uX.add("rr_position"), AX.transform && "none" !== AX.transform && (jX.rr_transform = AX.transform, uX.add("rr_transform")), AX.display && AX.display.startsWith("inline") && (jX.rr_display = AX.display, uX.add("rr_display")))
                }
                if ("iframe" !== TX || NX(jX.src) || (XX.contentDocument || (jX.rr_src = jX.src), delete jX.src), iX || LX)
                  for (const [PX, pX] of Object.entries(jX)) "string" != typeof pX && null !== pX || (jX[PX] = SR({
                    element: XX,
                    name: PX,
                    value: pX,
                    maskAllElementAttributes: iX,
                    maskAttributeFn: LX,
                    isGenerated: uX.has(PX)
                  }));
                ZX = !0;
                try {
                  customElements.get(TX) && (WX = !0)
                } catch (XX) {}
                return {
                  type: PX.Element,
                  tagName: TX,
                  attributes: jX,
                  childNodes: [],
                  isSVG: (MX = XX, Boolean("svg" === MX.tagName || MX.ownerSVGElement) || void 0),
                  needBlock: QX,
                  rootId: bX,
                  isCustom: WX
                };
                var MX
              }(XX, {
                doc: CX,
                blockClass: aX,
                blockSelector: nX,
                inlineStylesheet: oX,
                maskInputOptions: iX,
                maskInputFn: cX,
                maskAllElementAttributes: dX,
                maskAttributeFn: hX,
                dataURLOptions: GX,
                inlineImages: NX,
                recordCanvas: eX,
                canvasMaskingConfigured: bX,
                keepIframeSrcFn: QX,
                newlyAddedElement: TX,
                rootId: uX
              });
            case XX.TEXT_NODE:
              return function(XX, RX) {
                const {
                  needsMask: CX,
                  maskTextFn: fX,
                  rootId: aX
                } = RX, nX = pX.parentNode(XX), AX = nX && nX.tagName;
                let oX = pX.textContent(XX);
                const iX = "STYLE" === AX || void 0,
                  LX = "SCRIPT" === AX || void 0;
                if (iX && oX) {
                  try {
                    var cX;
                    if (XX.nextSibling || XX.previousSibling);
                    else if (rX(nX.sheet));
                    else if (null === (cX = nX.sheet) || void 0 === cX ? void 0 : cX.cssRules) {
                      const XX = dR(nX.sheet);
                      XX && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(XX) && (oX = XX)
                    }
                  } catch (RX) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${RX}`, XX)
                  }
                  oX = VR(oX, YR(RX.doc))
                }
                return LX && (oX = "SCRIPT_PLACEHOLDER"), !iX && !LX && oX && CX && (oX = fX ? fX(oX, pX.parentElement(XX)) : oX.replace(/[\S]/g, "*")), {
                  type: PX.Text,
                  textContent: oX || "",
                  isStyle: iX,
                  rootId: aX
                }
              }(XX, {
                doc: CX,
                needsMask: AX,
                maskTextFn: LX,
                rootId: uX
              });
            case XX.CDATA_SECTION_NODE:
              return {
                type: PX.CDATA, textContent: "", rootId: uX
              };
            case XX.COMMENT_NODE:
              return {
                type: PX.Comment, textContent: pX.textContent(XX) || "", rootId: uX
              };
            default:
              return !1
          }
        }(XX, {
          doc: CX,
          mirror: fX,
          blockClass: aX,
          blockSelector: nX,
          needsMask: FX,
          inlineStylesheet: LX,
          maskInputOptions: cX,
          maskTextFn: dX,
          maskInputFn: hX,
          maskAllElementAttributes: GX,
          maskAttributeFn: NX,
          dataURLOptions: bX,
          inlineImages: QX,
          recordCanvas: TX,
          canvasMaskingConfigured: uX,
          keepIframeSrcFn: BX,
          newlyAddedElement: VX
        });
        if (!kX) return console.warn(XX, "not serialized"), null;
        let mX;
        mX = fX.hasNode(XX) ? fX.getId(XX) : function(XX, RX) {
          if (RX.comment && XX.type === PX.Comment) return !0;
          if (XX.type === PX.Element) {
            if (RX.script && ("script" === XX.tagName || "link" === XX.tagName && ("preload" === XX.attributes.rel && "script" === XX.attributes.as || "modulepreload" === XX.attributes.rel) || "link" === XX.tagName && "prefetch" === XX.attributes.rel && "string" == typeof XX.attributes.href && "js" === function(XX) {
                var RX;
                let CX;
                try {
                  CX = new URL(XX, window.location.href)
                } catch (XX) {
                  return null
                }
                const fX = CX.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (RX = null == fX ? void 0 : fX[1]) && void 0 !== RX ? RX : null
              }(XX.attributes.href))) return !0;
            if (RX.headFavicon && ("link" === XX.tagName && "shortcut icon" === XX.attributes.rel || "meta" === XX.tagName && (rR(XX.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === rR(XX.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(rR(XX.attributes.rel))))) return !0;
            if ("meta" === XX.tagName) {
              if (RX.headMetaDescKeywords && rR(XX.attributes.name).match(/^description|keywords$/)) return !0;
              if (RX.headMetaSocial && (rR(XX.attributes.property).match(/^(og|twitter|fb):/) || rR(XX.attributes.name).match(/^(og|twitter):/) || "pinterest" === rR(XX.attributes.name))) return !0;
              if (RX.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(rR(XX.attributes.name))) return !0;
              if (RX.headMetaHttpEquiv && void 0 !== XX.attributes["http-equiv"]) return !0;
              if (RX.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(rR(XX.attributes.name)) || rR(XX.attributes.property).match(/^article:/) || rR(XX.attributes.property).match(/^product:/))) return !0;
              if (RX.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(rR(XX.attributes.name))) return !0
            }
          }
          return !1
        }(kX, eX) || !xX && kX.type === PX.Text && !kX.isStyle && !kX.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : kR();
        const KX = Object.assign(kX, {
          id: mX
        });
        if (fX.add(XX, KX), -2 === mX) return null;
        jX && jX(XX);
        let qX = !iX;
        if (KX.type === PX.Element) {
          qX = qX && !KX.needBlock, delete KX.needBlock;
          const RX = pX.shadowRoot(XX);
          RX && oR(RX) && (KX.isShadowHost = !0)
        }
        if ((KX.type === PX.Document || KX.type === PX.Element) && qX) {
          eX.headWhitespace && KX.type === PX.Element && "head" === KX.tagName && (xX = !1);
          const RX = {
            doc: CX,
            mirror: fX,
            blockClass: aX,
            blockSelector: nX,
            needsMask: FX,
            maskTextClass: AX,
            maskTextSelector: oX,
            skipChild: iX,
            inlineStylesheet: LX,
            maskInputOptions: cX,
            maskTextFn: dX,
            maskInputFn: hX,
            maskAllElementAttributes: GX,
            maskAttributeFn: NX,
            slimDOMOptions: eX,
            dataURLOptions: bX,
            inlineImages: QX,
            recordCanvas: TX,
            canvasMaskingConfigured: uX,
            preserveWhiteSpace: xX,
            onSerialize: jX,
            onIframeLoad: SX,
            iframeLoadTimeout: zX,
            onIframeListenerRegistered: WX,
            onStylesheetLoad: ZX,
            stylesheetLoadTimeout: JX,
            keepIframeSrcFn: BX,
            depth: MX + 1,
            maxDepth: UX
          };
          if (KX.type === PX.Element && "textarea" === KX.tagName && void 0 !== KX.attributes.value);
          else
            for (const CX of Array.from(pX.childNodes(XX))) {
              const XX = CC(CX, RX);
              XX && KX.childNodes.push(XX)
            }
          let VX = null;
          if (nR(XX) && (VX = pX.shadowRoot(XX)))
            for (const XX of Array.from(pX.childNodes(VX))) {
              const CX = CC(XX, RX);
              CX && (oR(VX) && (CX.isShadow = !0), KX.childNodes.push(CX))
            }
        }
        const DX = pX.parentNode(XX);
        if (DX && AR(DX) && oR(DX) && (KX.isShadow = !0), KX.type === PX.Element && "iframe" === KX.tagName) {
          const RX = function(XX, RX, CX) {
            const fX = () => {},
              aX = XX.contentWindow;
            if (!aX) return fX;
            let nX;
            try {
              nX = aX.document.readyState
            } catch (XX) {
              return fX
            }
            const AX = () => RX();
            if ("complete" !== nX) {
              let fX = !1,
                aX = null;
              const nX = () => {
                  fX || (fX = !0, null !== aX && (clearTimeout(aX), aX = null), gR(XX, "load", oX), XX.addEventListener("load", AX), RX())
                },
                oX = () => nX();
              return aX = setTimeout(nX, CX), XX.addEventListener("load", oX), () => {
                null !== aX && (clearTimeout(aX), aX = null), fX ? gR(XX, "load", AX) : (fX = !0, gR(XX, "load", oX))
              }
            }
            const oX = "about:blank";
            let iX;
            try {
              iX = aX.location.href
            } catch (XX) {
              return fX
            }
            if (iX !== oX || XX.src === oX || "" === XX.src) {
              const CX = setTimeout(RX, 0);
              return XX.addEventListener("load", AX), () => {
                clearTimeout(CX), gR(XX, "load", AX)
              }
            }
            return XX.addEventListener("load", AX), () => {
              gR(XX, "load", AX)
            }
          }(XX, (() => {
            const RX = XX.contentDocument;
            if (RX && SX) {
              const CX = CC(RX, {
                doc: RX,
                mirror: fX,
                blockClass: aX,
                blockSelector: nX,
                needsMask: FX,
                maskTextClass: AX,
                maskTextSelector: oX,
                skipChild: !1,
                inlineStylesheet: LX,
                maskInputOptions: cX,
                maskTextFn: dX,
                maskInputFn: hX,
                maskAllElementAttributes: GX,
                maskAttributeFn: NX,
                slimDOMOptions: eX,
                dataURLOptions: bX,
                inlineImages: QX,
                recordCanvas: TX,
                canvasMaskingConfigured: uX,
                preserveWhiteSpace: xX,
                onSerialize: jX,
                onIframeLoad: SX,
                iframeLoadTimeout: zX,
                onIframeListenerRegistered: WX,
                onStylesheetLoad: ZX,
                stylesheetLoadTimeout: JX,
                keepIframeSrcFn: BX,
                depth: MX + 1,
                maxDepth: UX
              });
              CX && SX(XX, CX)
            }
          }), zX);
          null == WX || WX(XX, RX)
        }
        return KX.type === PX.Element && "link" === KX.tagName && HR(KX.attributes.rel) && function(RX, iX, PX) {
          if (ER.has(RX)) return;
          let WX;
          try {
            WX = RX.sheet
          } catch (XX) {
            return
          }
          if (WX) return;
          const pX = new AbortController;
          let VX = !1;
          const yX = () => {
              if (!VX) {
                VX = !0;
                try {
                  (() => {
                    if (ZX) {
                      const RX = CC(XX, {
                        doc: CX,
                        mirror: fX,
                        blockClass: aX,
                        blockSelector: nX,
                        needsMask: FX,
                        maskTextClass: AX,
                        maskTextSelector: oX,
                        skipChild: !1,
                        inlineStylesheet: LX,
                        maskInputOptions: cX,
                        maskTextFn: dX,
                        maskInputFn: hX,
                        maskAllElementAttributes: GX,
                        maskAttributeFn: NX,
                        slimDOMOptions: eX,
                        dataURLOptions: bX,
                        inlineImages: QX,
                        recordCanvas: TX,
                        canvasMaskingConfigured: uX,
                        preserveWhiteSpace: xX,
                        onSerialize: jX,
                        onIframeLoad: SX,
                        iframeLoadTimeout: zX,
                        onStylesheetLoad: ZX,
                        stylesheetLoadTimeout: JX,
                        keepIframeSrcFn: BX,
                        depth: MX,
                        maxDepth: UX
                      });
                      RX && ZX(XX, RX)
                    }
                  })()
                } finally {
                  ER.delete(RX), pX.abort()
                }
              }
            },
            kX = setTimeout(yX, PX);
          pX.signal.addEventListener("abort", (() => clearTimeout(kX)), {
            once: !0
          }), RX.addEventListener("load", yX, {
            signal: pX.signal,
            once: !0
          }), ER.set(RX, pX)
        }(XX, 0, JX), KX
      }

      function fC(XX) {
        return !0 === XX || "all" === XX ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === XX,
          headMetaDescKeywords: "all" === XX,
          headTitleMutations: "all" === XX
        } : !1 === XX ? {} : XX
      }
      var aC = class XX {
        constructor() {
          aR(this, "parentElement", null), aR(this, "parentNode", null), aR(this, "ownerDocument", void 0), aR(this, "firstChild", null), aR(this, "lastChild", null), aR(this, "previousSibling", null), aR(this, "nextSibling", null), aR(this, "ELEMENT_NODE", 1), aR(this, "TEXT_NODE", 3), aR(this, "nodeType", void 0), aR(this, "nodeName", void 0), aR(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const XX = [];
          let RX = this.firstChild;
          for (; RX;) XX.push(RX), RX = RX.nextSibling;
          return XX
        }
        contains(RX) {
          if (!(RX instanceof XX)) return !1;
          if (RX.ownerDocument !== this.ownerDocument) return !1;
          if (RX === this) return !0;
          for (; RX.parentNode;) {
            if (RX.parentNode === this) return !0;
            RX = RX.parentNode
          }
          return !1
        }
        appendChild(XX) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(XX, RX) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(XX) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function nC(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const fX = {
          capture: !0,
          passive: !0
        };
        return CX.addEventListener(XX, RX, fX), () => AC(CX, XX, RX, fX)
      }

      function AC(XX, RX, CX, fX) {
        oC((() => {
          const aX = XX.removeEventListener;
          "function" == typeof aX && (void 0 !== fX ? aX.call(XX, RX, CX, fX) : aX.call(XX, RX, CX))
        }))
      }

      function oC(XX) {
        try {
          XX()
        } catch (XX) {
          if (!(XX instanceof DOMException && "SecurityError" === XX.name)) throw XX
        }
      }

      function iC(XX) {
        XX.forEach((XX => {
          if ("function" == typeof XX) try {
            XX()
          } catch (XX) {}
        }))
      }
      var LC = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        cC = {
          map: {},
          getId: () => (console.warn(LC), -1),
          CfX: () => (console.warn(LC), null),
          removeNodeFromMap() {
            console.warn(LC)
          },
          has: () => (console.warn(LC), !1),
          reset() {
            console.warn(LC)
          }
        };

      function dC(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          fX = null,
          aX = 0;
        return function() {
          for (var nX = arguments.length, AX = new Array(nX), oX = 0; oX < nX; oX++) AX[oX] = arguments[oX];
          const iX = Date.now();
          aX || !1 !== CX.leading || (aX = iX);
          const LX = RX - (iX - aX),
            cX = this;
          0 >= LX || LX > RX ? (fX && (clearTimeout(fX), fX = null), aX = iX, XX.apply(cX, AX)) : fX || !1 === CX.trailing || (fX = setTimeout((() => {
            aX = !1 === CX.leading ? 0 : Date.now(), fX = null, XX.apply(cX, AX)
          }), LX))
        }
      }

      function hC(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const nX = aX.Object.getOwnPropertyDescriptor(XX, RX),
          AX = () => hC(XX, RX, nX || {}, !0);
        if (fX) return aX.Object.defineProperty(XX, RX, CX), AX;
        const oX = function(XX) {
          let RX = "function" == typeof XX.setTimeout ? XX.setTimeout : void 0;
          try {
            var CX, fX;
            const aX = null === (CX = XX.Zone) || void 0 === CX || null === (fX = CX.__symbol__) || void 0 === fX ? void 0 : fX.call(CX, "setTimeout"),
              nX = aX ? XX[aX] : void 0;
            "function" == typeof nX && (RX = nX)
          } catch (XX) {}
          if (!RX) return () => {};
          const aX = RX;
          return RX => {
            try {
              aX.call(XX, RX, 0)
            } catch (XX) {}
          }
        }(aX);
        return aX.Object.defineProperty(XX, RX, {
          set(XX) {
            if (oX((() => {
                try {
                  CX.set.call(this, XX)
                } catch (XX) {}
              })), nX && nX.set) {
              if (nX.get) try {
                nX.get.call(this)
              } catch (XX) {
                return
              }
              nX.set.call(this, XX)
            }
          }
        }), AX
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (cC = new Proxy(cC, {
        get: (XX, RX, CX) => ("map" === RX && console.warn(LC), Reflect.get(XX, RX, CX))
      }));
      var PC = Date.now;

      function GC(XX) {
        var RX, CX, fX, aX;
        const nX = XX.document;
        return {
          left: nX.scrollingElement ? nX.scrollingElement.scrollLeft : void 0 !== XX.pageXOffset ? XX.pageXOffset : nX.documentElement.scrollLeft || (null == nX ? void 0 : nX.body) && (null === (RX = pX.parentElement(nX.body)) || void 0 === RX ? void 0 : RX.scrollLeft) || (null == nX || null === (CX = nX.body) || void 0 === CX ? void 0 : CX.scrollLeft) || 0,
          top: nX.scrollingElement ? nX.scrollingElement.scrollTop : void 0 !== XX.pageYOffset ? XX.pageYOffset : (null == nX ? void 0 : nX.documentElement.scrollTop) || (null == nX ? void 0 : nX.body) && (null === (fX = pX.parentElement(nX.body)) || void 0 === fX ? void 0 : fX.scrollTop) || (null == nX || null === (aX = nX.body) || void 0 === aX ? void 0 : aX.scrollTop) || 0
        }
      }

      function NC() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function eC() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function bC(XX) {
        return XX ? XX.nodeType === XX.ELEMENT_NODE ? XX : pX.parentElement(XX) : null
      }

      function QC(XX, RX, CX, fX) {
        if (!XX) return !1;
        const aX = bC(XX);
        if (!aX) return !1;
        try {
          if ("string" == typeof RX) {
            if (aX.classList.contains(RX)) return !0;
            if (fX && null !== aX.closest("." + RX)) return !0
          } else if (sR(aX, RX, fX)) return !0
        } catch (XX) {}
        if (CX) {
          if (aX.matches(CX)) return !0;
          if (fX && null !== aX.closest(CX)) return !0
        }
        return !1
      }

      function TC(XX, RX, CX) {
        return !("TITLE" !== XX.tagName || !CX.headTitleMutations) || -2 === RX.getId(XX)
      }

      function uC(XX, RX) {
        if (AR(XX)) return !1;
        const CX = RX.getId(XX);
        if (!RX.has(CX)) return !0;
        const fX = pX.parentNode(XX);
        return (!fX || fX.nodeType !== XX.DOCUMENT_NODE) && (!fX || uC(fX, RX))
      }

      function jC(XX) {
        return Boolean(XX.changedTouches)
      }

      function SC(XX, RX) {
        return Boolean("IFRAME" === XX.nodeName && RX.getMeta(XX))
      }

      function zC(XX, RX) {
        return Boolean("LINK" === XX.nodeName && XX.nodeType === XX.ELEMENT_NODE && XX.getAttribute && "stylesheet" === XX.getAttribute("rel") && RX.getMeta(XX))
      }

      function WC(XX) {
        return !!XX && (XX instanceof aC && "shadowRoot" in XX ? Boolean(XX.shadowRoot) : Boolean(pX.shadowRoot(XX)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (PC = () => (new Date).getTime());
      var ZC = class {
        constructor() {
          aR(this, "id", 1), aR(this, "styleIDMap", new WeakMap), aR(this, "idStyleMap", new Map)
        }
        getId(XX) {
          var RX;
          return null !== (RX = this.styleIDMap.get(XX)) && void 0 !== RX ? RX : -1
        }
        has(XX) {
          return this.styleIDMap.has(XX)
        }
        add(XX, RX) {
          if (this.has(XX)) return this.getId(XX);
          let CX;
          return CX = void 0 === RX ? this.id++ : RX, this.styleIDMap.set(XX, CX), this.idStyleMap.set(CX, XX), CX
        }
        getStyle(XX) {
          return this.idStyleMap.get(XX) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function JC(XX) {
        var RX;
        let CX = null;
        return "getRootNode" in XX && (null === (RX = pX.getRootNode(XX)) || void 0 === RX ? void 0 : RX.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && pX.host(pX.getRootNode(XX)) && (CX = pX.host(pX.getRootNode(XX))), CX
      }

      function pC(XX) {
        const RX = XX.ownerDocument;
        if (!RX) return !1;
        if (pX.contains(RX, XX)) return !0;
        const CX = pX.isConnected(XX);
        return "boolean" == typeof CX ? CX : function(XX) {
          const RX = XX.ownerDocument;
          if (!RX) return !1;
          const CX = function(XX) {
            let RX, CX = XX;
            for (; RX = JC(CX);) CX = RX;
            return CX
          }(XX);
          return pX.contains(RX, CX)
        }(XX)
      }

      function BC(XX) {
        return "__ln" in XX
      }
      var VC, MC = class {
          constructor() {
            aR(this, "length", 0), aR(this, "head", null), aR(this, "tail", null)
          }
          get(XX) {
            if (XX >= this.length) throw new Error("Position outside of list range");
            let RX = this.head;
            for (let CX = 0; XX > CX; CX++) RX = (null == RX ? void 0 : RX.next) || null;
            return RX
          }
          addNode(XX) {
            const RX = {
              value: XX,
              previous: null,
              next: null
            };
            if (XX.__ln = RX, XX.previousSibling && BC(XX.previousSibling)) {
              const CX = XX.previousSibling.__ln.next;
              RX.next = CX, RX.previous = XX.previousSibling.__ln, XX.previousSibling.__ln.next = RX, CX && (CX.previous = RX)
            } else if (XX.nextSibling && BC(XX.nextSibling) && XX.nextSibling.__ln.previous) {
              const CX = XX.nextSibling.__ln.previous;
              RX.previous = CX, RX.next = XX.nextSibling.__ln, XX.nextSibling.__ln.previous = RX, CX && (CX.next = RX)
            } else this.head && (this.head.previous = RX), RX.next = this.head, this.head = RX;
            null === RX.next && (this.tail = RX), this.length++
          }
          removeNode(XX) {
            const RX = XX.__ln;
            this.head && (RX.previous ? (RX.previous.next = RX.next, RX.next ? RX.next.previous = RX.previous : this.tail = RX.previous) : (this.head = RX.next, this.head ? this.head.previous = null : this.tail = null), XX.__ln && delete XX.__ln, this.length--)
          }
        },
        UC = (XX, RX) => `${XX}@${RX}`,
        FC = class {
          constructor() {
            aR(this, "frozen", !1), aR(this, "locked", !1), aR(this, "texts", []), aR(this, "attributes", []), aR(this, "attributeMap", new WeakMap), aR(this, "generatedAttributes", new WeakMap), aR(this, "removes", []), aR(this, "mapRemoves", new Set), aR(this, "movedMap", {}), aR(this, "addedSet", new Set), aR(this, "movedSet", new Set), aR(this, "droppedSet", new Set), aR(this, "removesSubTreeCache", new Set), aR(this, "mutationCb", void 0), aR(this, "blockClass", void 0), aR(this, "blockSelector", void 0), aR(this, "maskTextClass", void 0), aR(this, "maskTextSelector", void 0), aR(this, "inlineStylesheet", void 0), aR(this, "maskInputOptions", void 0), aR(this, "maskTextFn", void 0), aR(this, "maskInputFn", void 0), aR(this, "maskAllElementAttributes", void 0), aR(this, "maskAttributeFn", void 0), aR(this, "keepIframeSrcFn", void 0), aR(this, "recordCanvas", void 0), aR(this, "canvasMaskingConfigured", void 0), aR(this, "inlineImages", void 0), aR(this, "slimDOMOptions", void 0), aR(this, "dataURLOptions", void 0), aR(this, "doc", void 0), aR(this, "mirror", void 0), aR(this, "iframeManager", void 0), aR(this, "stylesheetManager", void 0), aR(this, "shadowDomManager", void 0), aR(this, "canvasManager", void 0), aR(this, "processedNodeManager", void 0), aR(this, "unattachedDoc", void 0), aR(this, "canvasManagerReleased", !1), aR(this, "processMutations", (XX => {
              XX.forEach(this.processMutation), this.emit()
            })), aR(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const XX = BX(),
                RX = FX();
              try {
                this.processBufferedMutations()
              } finally {
                CX = BX() - XX, fX = RX, yX > 0 || xX(CX, null != fX ? fX : VX) || CX > IX.slowestBatchMs && (IX.slowestBatchMs = CX)
              }
              var CX, fX
            })), aR(this, "processBufferedMutations", (() => {
              const XX = [],
                RX = new Set,
                CX = new MC,
                fX = XX => {
                  let RX = XX,
                    CX = -2;
                  for (; - 2 === CX;) RX = RX && RX.nextSibling, CX = RX && this.mirror.getId(RX);
                  return CX
                };
              let aX;
              const nX = nX => {
                var AX;
                const oX = pX.parentNode(nX);
                if (!oX || !pC(nX) || "TEXTAREA" === oX.tagName) return;
                if (this.isBlockedAtEmission(oX)) return;
                const iX = AR(oX) ? this.mirror.getId(JC(nX)) : this.mirror.getId(oX),
                  LX = fX(nX);
                if (-1 === iX || -1 === LX) return CX.addNode(nX);
                null !== (AX = aX) && void 0 !== AX || (aX = {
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
                  onSerialize: XX => {
                    SC(XX, this.mirror) && this.iframeManager.addIframe(XX), zC(XX, this.mirror) && this.stylesheetManager.trackLinkElement(XX), WC(XX) && !QC(XX, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(pX.shadowRoot(XX), this.doc)
                  },
                  onIframeLoad: (XX, RX) => {
                    this.iframeManager.attachIframe(XX, RX), this.shadowDomManager.observeAttachShadow(XX)
                  },
                  onIframeListenerRegistered: (XX, RX) => {
                    this.iframeManager.registerLoadListenerDisposer(XX, RX)
                  },
                  onStylesheetLoad: (XX, RX) => {
                    this.stylesheetManager.attachLinkElement(XX, RX)
                  }
                });
                const cX = CC(nX, aX);
                cX && (XX.push({
                  parentId: iX,
                  nextId: LX,
                  node: cX
                }), RX.add(cX.id))
              };
              for (const iX of this.mapRemoves) this.mapRemoves.delete(iX), this.mirror.removeNodeFromMap(iX);
              for (const iX of this.movedSet) yC(this.removesSubTreeCache, iX) && !this.movedSet.has(pX.parentNode(iX)) || nX(iX);
              for (const iX of this.addedSet) kC(this.droppedSet, iX) || yC(this.removesSubTreeCache, iX) ? kC(this.movedSet, iX) ? nX(iX) : this.droppedSet.add(iX) : nX(iX);
              let AX = null;
              for (; CX.length;) {
                let XX = null;
                if (AX) {
                  const RX = this.mirror.getId(pX.parentNode(AX.value)),
                    CX = fX(AX.value); - 1 !== RX && -1 !== CX && (XX = AX)
                }
                if (!XX) {
                  let RX = CX.tail;
                  for (; RX;) {
                    const CX = RX;
                    if (RX = RX.previous, CX) {
                      const RX = this.mirror.getId(pX.parentNode(CX.value));
                      if (-1 === fX(CX.value)) continue;
                      if (-1 !== RX) {
                        XX = CX;
                        break
                      } {
                        const RX = pX.parentNode(CX.value);
                        if (RX && RX.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const fX = pX.host(RX);
                          if (-1 !== this.mirror.getId(fX)) {
                            XX = CX;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!XX) {
                  for (; CX.head;) CX.removeNode(CX.head.value);
                  break
                }
                AX = XX.previous, CX.removeNode(XX.value), nX(XX.value)
              }
              const oX = {
                texts: this.texts.filter((XX => !this.isBlockedAtEmission(XX.node))).map((XX => {
                  const RX = XX.node,
                    CX = pX.parentNode(RX);
                  return CX && "TEXTAREA" === CX.tagName && this.genTextAreaValueMutation(CX), {
                    id: this.mirror.getId(RX),
                    value: XX.value
                  }
                })).filter((XX => !RX.has(XX.id))).filter((XX => this.mirror.has(XX.id))),
                attributes: this.attributes.filter((XX => !this.isBlockedAtEmission(XX.node))).map((XX => {
                  const {
                    attributes: RX
                  } = XX;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof RX.style) {
                    const CX = JSON.stringify(XX.styleDiff),
                      fX = JSON.stringify(XX._unchangedStyles);
                    RX.style.length > CX.length && (CX + fX).split("var(").length === RX.style.split("var(").length && (RX.style = XX.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [fX, aX] of Object.entries(RX))
                      if ("string" == typeof aX || null === aX) {
                        var CX;
                        RX[fX] = SR({
                          element: XX.node,
                          name: fX,
                          value: aX,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (CX = this.generatedAttributes.get(XX.node)) || void 0 === CX ? void 0 : CX.has(fX)
                        })
                      } return {
                    id: this.mirror.getId(XX.node),
                    attributes: RX
                  }
                })).filter((XX => !RX.has(XX.id))).filter((XX => this.mirror.has(XX.id))),
                removes: this.removes,
                adds: XX
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (oX.texts.length || oX.attributes.length || oX.removes.length || oX.adds.length) && this.mutationCb(oX)
            })), aR(this, "bufferBelongsToIframe", (XX => this.doc === XX.contentDocument)), aR(this, "genTextAreaValueMutation", (XX => {
              let RX = this.attributeMap.get(XX);
              RX || (RX = {
                node: XX,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(RX), this.attributeMap.set(XX, RX));
              const CX = Array.from(pX.childNodes(XX), (XX => pX.textContent(XX) || "")).join("");
              RX.attributes.value = TR({
                element: XX,
                maskInputOptions: this.maskInputOptions,
                tagName: XX.tagName,
                type: WR(XX),
                value: CX,
                maskInputFn: this.maskInputFn
              })
            })), aR(this, "processMutation", (XX => {
              if (!TC(XX.target, this.mirror, this.slimDOMOptions)) switch (XX.type) {
                case "characterData": {
                  const RX = pX.textContent(XX.target);
                  QC(XX.target, this.blockClass, this.blockSelector, !1) || RX === XX.oldValue || this.texts.push({
                    value: OR(XX.target, this.maskTextClass, this.maskTextSelector, !0) && RX ? this.maskTextFn ? this.maskTextFn(RX, bC(XX.target)) : RX.replace(/[\S]/g, "*") : RX,
                    node: XX.target
                  });
                  break
                }
                case "attributes": {
                  var RX;
                  const fX = XX.target,
                    aX = uR(fX.tagName),
                    nX = XX.attributeName,
                    AX = null !== (RX = XX.attributeNamespace) && void 0 !== RX ? RX : null;
                  let oX = function(XX, RX, CX) {
                      if (!CX) return RX;
                      const fX = XX.getAttributeNodeNS(CX, RX);
                      if (fX) return fX.name;
                      if ("http://www.w3.org/1999/xlink" === CX) return `xlink:${RX}`;
                      if ("http://www.w3.org/XML/1998/namespace" === CX) return `xml:${RX}`;
                      if ("http://www.w3.org/2000/xmlns/" === CX) return "xmlns" === RX ? RX : `xmlns:${RX}`;
                      const aX = XX.lookupPrefix(CX);
                      return aX ? `${aX}:${RX}` : RX
                    }(fX, nX, AX),
                    iX = AX ? fX.getAttributeNS(AX, nX) : XX.target.getAttribute(nX);
                  if ("value" === oX) {
                    const XX = fX,
                      RX = WR(XX);
                    iX = TR({
                      element: XX,
                      maskInputOptions: this.maskInputOptions,
                      tagName: fX.tagName,
                      type: RX,
                      value: iX,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (QC(XX.target, this.blockClass, this.blockSelector, !1) || iX === XX.oldValue) return;
                  let LX = this.attributeMap.get(XX.target);
                  const cX = "iframe" === aX && "src" === oX;
                  if (cX && !this.keepIframeSrcFn(iX) && fX.contentDocument) return;
                  if ("type" === oX && "input" === aX && "password" === (XX.oldValue || "").toLowerCase() && fX.setAttribute("data-rr-is-password", "true"), !wR(aX, oX)) {
                    var CX;
                    LX || (LX = {
                      node: XX.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(LX), this.attributeMap.set(XX.target, LX));
                    const RX = IR(this.doc, aX, uR(oX), iX, fX, this.dataURLOptions);
                    if (cX && !this.keepIframeSrcFn(iX) && (oX = "rr_src"), LX.attributes[oX] = RX, null === (CX = this.generatedAttributes.get(XX.target)) || void 0 === CX || CX.delete(oX), "style" === oX) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (XX) {
                        this.unattachedDoc = this.doc
                      }
                      const RX = this.unattachedDoc.createElement("span"),
                        CX = fX.style;
                      XX.oldValue && (RX.style.cssText = XX.oldValue);
                      for (const XX of Array.from(CX)) {
                        const fX = CX.getPropertyValue(XX),
                          aX = CX.getPropertyPriority(XX);
                        fX !== RX.style.getPropertyValue(XX) || aX !== RX.style.getPropertyPriority(XX) ? LX.styleDiff[XX] = "" === aX ? fX : [fX, aX] : LX._unchangedStyles[XX] = [fX, aX]
                      }
                      for (const XX of Array.from(RX.style)) "" === CX.getPropertyValue(XX) && (LX.styleDiff[XX] = !1)
                    } else if ("open" === oX && "dialog" === aX) {
                      LX.attributes.rr_open_mode = fX.matches("dialog:modal") ? "modal" : "non-modal";
                      let RX = this.generatedAttributes.get(XX.target);
                      RX || (RX = new Set, this.generatedAttributes.set(XX.target, RX)), RX.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (QC(XX.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === XX.target.tagName) return void this.genTextAreaValueMutation(XX.target);
                  XX.addedNodes.forEach((RX => this.genAdds(RX, XX.target))), XX.removedNodes.forEach((RX => {
                    const CX = this.mirror.getId(RX),
                      fX = AR(XX.target) ? this.mirror.getId(pX.host(XX.target)) : this.mirror.getId(XX.target);
                    QC(XX.target, this.blockClass, this.blockSelector, !1) || TC(RX, this.mirror, this.slimDOMOptions) || ! function(XX, RX) {
                      return -1 !== RX.getId(XX)
                    }(RX, this.mirror) || (this.addedSet.has(RX) ? (xC(this.addedSet, RX), this.droppedSet.add(RX)) : this.addedSet.has(XX.target) && -1 === CX || uC(XX.target, this.mirror) || (this.movedSet.has(RX) && this.movedMap[UC(CX, fX)] ? xC(this.movedSet, RX) : (this.removes.push({
                      parentId: fX,
                      id: CX,
                      isShadow: !(!AR(XX.target) || !oR(XX.target)) || void 0
                    }), function(XX, RX) {
                      const CX = [XX];
                      for (; CX.length;) {
                        const XX = CX.pop();
                        RX.has(XX) || (RX.add(XX), pX.childNodes(XX).forEach((XX => CX.push(XX))))
                      }
                    }(RX, this.removesSubTreeCache))), this.mapRemoves.add(RX))
                  }))
              }
            })), aR(this, "genAdds", ((XX, RX) => {
              if (!this.processedNodeManager.inOtherBuffer(XX, this)) {
                if (this.addedSet.has(XX)) return this.addedSet.delete(XX), void this.addedSet.add(XX);
                if (!this.movedSet.has(XX)) {
                  if (this.mirror.hasNode(XX)) {
                    if (TC(XX, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(XX);
                    let CX = null;
                    RX && this.mirror.hasNode(RX) && (CX = this.mirror.getId(RX)), CX && -1 !== CX && (this.movedMap[UC(this.mirror.getId(XX), CX)] = !0)
                  } else this.addedSet.add(XX), this.droppedSet.delete(XX);
                  if (!QC(XX, this.blockClass, this.blockSelector, !1)) {
                    if (XX.nodeType === XX.TEXT_NODE) return;
                    const RX = pX.childNodes(XX);
                    for (let XX = 0, CX = RX.length; CX > XX; XX++) {
                      const CX = RX[XX];
                      CX && this.genAdds(CX)
                    }
                    if (WC(XX)) {
                      const RX = pX.childNodes(pX.shadowRoot(XX));
                      for (let CX = 0, fX = RX.length; fX > CX; CX++) {
                        const fX = RX[CX];
                        fX && (this.processedNodeManager.add(fX, this), this.genAdds(fX, XX))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(XX) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((RX => {
              this[RX] = XX[RX]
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
            for (const XX of this.mapRemoves) this.mapRemoves.delete(XX), this.mirror.removeNodeFromMap(XX)
          }
          isBlockedAtEmission(XX) {
            const RX = this.blockClass,
              CX = RX && "string" != typeof RX && (RX.global || RX.sticky) ? new RegExp(RX) : null;
            for (; XX;) {
              if (CX && (CX.lastIndex = 0), QC(XX, CX || RX, this.blockSelector, !0)) return !0;
              const fX = "getRootNode" in XX ? pX.getRootNode(XX) : null;
              XX = (null == fX ? void 0 : fX.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? pX.host(fX) : null
            }
            return !1
          }
        };

      function xC(XX, RX) {
        const CX = [RX];
        for (; CX.length;) {
          const RX = CX.pop();
          if (XX.delete(RX), RX.nodeType === RX.TEXT_NODE) continue;
          const fX = pX.childNodes(RX);
          for (let XX = 0, aX = fX.length; aX > XX; XX++) {
            const RX = fX[XX];
            RX && CX.push(RX)
          }
        }
      }

      function yC(XX, RX, CX) {
        return 0 !== XX.size && function(XX, RX) {
          const CX = pX.parentNode(RX);
          return !!CX && XX.has(CX)
        }(XX, RX)
      }

      function kC(XX, RX) {
        if (0 === XX.size) return !1;
        let CX = pX.parentNode(RX);
        for (; CX;) {
          if (XX.has(CX)) return !0;
          CX = pX.parentNode(CX)
        }
        return !1
      }
      var mC = function(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return VC ? function() {
            try {
              return XX(...arguments)
            } catch (XX) {
              if (VC && !0 === VC(XX, RX)) return;
              throw XX
            }
          } : XX
        },
        vC = [];

      function KC(XX) {
        try {
          if ("composedPath" in XX) {
            const RX = XX.composedPath();
            if (RX.length) return RX[0]
          } else if ("path" in XX && XX.path.length) return XX.path[0]
        } catch (XX) {}
        return XX && XX.target
      }

      function qC(XX, RX) {
        const CX = new FC;
        let fX;
        CX.init(XX);
        try {
          fX = new(ZX())(mC(CX.processMutations.bind(CX)));
          const aX = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return XX.attributeFilter && XX.attributeFilter.length > 0 && (aX.attributeFilter = XX.attributeFilter), fX.observe(RX, aX), vC.push(CX), {
            observer: fX,
            buffer: CX
          }
        } catch (XX) {
          try {
            null == fX || fX.disconnect(), CX.destroy(), CX.reset()
          } catch (XX) {}
          throw XX
        }
      }

      function lC(XX) {
        let {
          scrollCb: RX,
          doc: CX,
          mirror: fX,
          blockClass: aX,
          blockSelector: nX,
          sampling: AX
        } = XX;
        const oX = new Map,
          iX = XX => {
            const AX = KC(XX);
            if (!AX || QC(AX, aX, nX, !0)) return;
            const iX = fX.getId(AX);
            let LX, cX;
            if (AX === CX && CX.defaultView) {
              const XX = GC(CX.defaultView);
              LX = XX.left, cX = XX.top
            } else LX = AX.scrollLeft, cX = AX.scrollTop;
            const dX = `${LX},${cX}`;
            oX.get(iX) !== dX && (oX.set(iX, dX), RX({
              id: iX,
              x: LX,
              y: cX
            }))
          },
          LX = [nC("scroll", mC(dC(mC((XX => iX(XX))), AX.scroll || 100)), CX)];
        return "onscrollend" in CX && LX.push(nC("scrollend", mC(iX), CX)), () => LX.forEach((XX => XX()))
      }

      function YC(XX, RX) {
        for (let CX = vC.length - 1; CX >= 0; CX--) {
          const fX = vC[CX];
          if (!fX) continue;
          let aX = fX.bufferBelongsToIframe(XX);
          !aX && RX && RX.has(fX.bufferDoc()) && (aX = !0), aX && (fX.reset(), vC.splice(CX, 1))
        }
      }
      var DC = ["INPUT", "TEXTAREA", "SELECT"],
        IC = new WeakMap;

      function wC(XX) {
        return function XX(RX, CX) {
          if (EC("CSSGroupingRule") && RX.parentRule instanceof CSSGroupingRule || EC("CSSMediaRule") && RX.parentRule instanceof CSSMediaRule || EC("CSSSupportsRule") && RX.parentRule instanceof CSSSupportsRule || EC("CSSConditionRule") && RX.parentRule instanceof CSSConditionRule) {
            const fX = Array.from(RX.parentRule.cssRules).indexOf(RX);
            return CX.unshift(fX), XX(RX.parentRule, CX)
          }
          if (RX.parentStyleSheet) {
            const XX = Array.from(RX.parentStyleSheet.cssRules).indexOf(RX);
            CX.unshift(XX)
          }
          return CX
        }(XX, [])
      }

      function HC(XX, RX, CX) {
        let fX, aX;
        return XX ? (XX.ownerNode ? fX = RX.getId(XX.ownerNode) : aX = CX.getId(XX), {
          styleId: aX,
          id: fX
        }) : {}
      }

      function sC(XX, RX) {
        let {
          mirror: CX,
          stylesheetManager: fX
        } = XX;
        var aX, nX;
        let AX = null;
        AX = CX.getId("#document" === RX.nodeName ? RX : pX.host(RX));
        const oX = "#document" === RX.nodeName ? null === (aX = RX.defaultView) || void 0 === aX ? void 0 : aX.Document : null === (nX = RX.ownerDocument) || void 0 === nX || null === (nX = nX.defaultView) || void 0 === nX ? void 0 : nX.ShadowRoot,
          iX = (null == oX ? void 0 : oX.prototype) ? Object.getOwnPropertyDescriptor(null == oX ? void 0 : oX.prototype, "adoptedStyleSheets") : void 0;
        return null !== AX && -1 !== AX && oX && iX ? (Object.defineProperty(RX, "adoptedStyleSheets", {
          configurable: iX.configurable,
          enumerable: iX.enumerable,
          get() {
            var XX;
            return null === (XX = iX.get) || void 0 === XX ? void 0 : XX.call(this)
          },
          set(XX) {
            let RX;
            try {
              var CX;
              RX = null === (CX = iX.set) || void 0 === CX ? void 0 : CX.call(this, XX)
            } catch (XX) {
              if (XX && "object" == typeof XX && "NotAllowedError" === XX.name) return;
              throw XX
            }
            if (null !== AX && -1 !== AX) try {
              fX.adoptStyleSheets(XX, AX)
            } catch (XX) {}
            return RX
          }
        }), mC((() => {
          Object.defineProperty(RX, "adoptedStyleSheets", {
            configurable: iX.configurable,
            enumerable: iX.enumerable,
            get: iX.get,
            set: iX.set
          })
        }))) : () => {}
      }
      var OC = new Set;

      function gC(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const CX = XX.doc.defaultView;
        if (!CX) return () => {};
        let aX, nX;
        ! function(XX, RX) {
          const {
            mutationCb: CX,
            mousemoveCb: fX,
            mouseInteractionCb: aX,
            scrollCb: nX,
            viewportResizeCb: AX,
            inputCb: oX,
            mediaInteractionCb: iX,
            styleSheetRuleCb: LX,
            styleDeclarationCb: cX,
            canvasMutationCb: dX,
            fontCb: hX,
            selectionCb: PX,
            customElementCb: GX
          } = XX;
          XX.mutationCb = function() {
            RX.mutation && RX.mutation(...arguments), CX(...arguments)
          }, XX.mousemoveCb = function() {
            RX.mousemove && RX.mousemove(...arguments), fX(...arguments)
          }, XX.mouseInteractionCb = function() {
            RX.mouseInteraction && RX.mouseInteraction(...arguments), aX(...arguments)
          }, XX.scrollCb = function() {
            RX.scroll && RX.scroll(...arguments), nX(...arguments)
          }, XX.viewportResizeCb = function() {
            RX.viewportResize && RX.viewportResize(...arguments), AX(...arguments)
          }, XX.inputCb = function() {
            RX.input && RX.input(...arguments), oX(...arguments)
          }, XX.mediaInteractionCb = function() {
            RX.mediaInteaction && RX.mediaInteaction(...arguments), iX(...arguments)
          }, XX.styleSheetRuleCb = function() {
            RX.styleSheetRule && RX.styleSheetRule(...arguments), LX(...arguments)
          }, XX.styleDeclarationCb = function() {
            RX.styleDeclaration && RX.styleDeclaration(...arguments), cX(...arguments)
          }, XX.canvasMutationCb = function() {
            RX.canvasMutation && RX.canvasMutation(...arguments), dX(...arguments)
          }, XX.fontCb = function() {
            RX.font && RX.font(...arguments), hX(...arguments)
          }, XX.selectionCb = function() {
            RX.selection && RX.selection(...arguments), PX(...arguments)
          }, XX.customElementCb = function() {
            RX.customElement && RX.customElement(...arguments), GX(...arguments)
          }
        }(XX, RX);
        const AX = [],
          oX = mC((() => {
            try {
              if (nX) try {
                nX.destroy(), nX.reset()
              } finally {
                const XX = vC.indexOf(nX); - 1 !== XX && vC.splice(XX, 1)
              }
              XX.shadowDomManager.resetForDoc(XX.doc), null == aX || aX.disconnect()
            } finally {
              iC(AX)
            }
          })),
          dX = (XX, RX) => {
            const CX = mC((() => {
              try {
                return RX()
              } catch (RX) {
                throw OC.add(XX), RX
              }
            }))();
            "function" == typeof CX && AX.push(CX)
          };
        try {
          if (XX.recordDOM && dX("mutation", (() => {
              const RX = qC(XX, XX.doc);
              aX = RX.observer, nX = RX.buffer
            })), dX("move", (() => function(XX) {
              let {
                mousemoveCb: RX,
                sampling: CX,
                doc: fX,
                mirror: aX
              } = XX;
              if (!1 === CX.mousemove) return () => {};
              const nX = "number" == typeof CX.mousemove ? CX.mousemove : 50,
                AX = "number" == typeof CX.mousemoveCallback ? CX.mousemoveCallback : 500;
              let oX, LX = [];
              const cX = dC(mC((XX => {
                  const CX = Date.now() - oX;
                  RX(LX.map((XX => (XX.timeOffset -= CX, XX))), XX), LX = [], oX = null
                })), AX),
                dX = mC(dC(mC((XX => {
                  const RX = KC(XX),
                    {
                      clientX: CX,
                      clientY: fX
                    } = jC(XX) ? XX.changedTouches[0] : XX;
                  oX || (oX = PC()), LX.push({
                    x: CX,
                    y: fX,
                    id: aX.getId(RX),
                    timeOffset: PC() - oX
                  }), cX("undefined" != typeof DragEvent && XX instanceof DragEvent ? iX.Drag : XX instanceof MouseEvent ? iX.MouseMove : iX.TouchMove)
                })), nX, {
                  trailing: !1
                })),
                hX = [nC("mousemove", dX, fX), nC("touchmove", dX, fX), nC("drag", dX, fX)];
              return mC((() => {
                hX.forEach((XX => XX()))
              }))
            }(XX))), dX("mouseInteraction", (() => function(XX) {
              let {
                mouseInteractionCb: RX,
                doc: CX,
                mirror: aX,
                blockClass: nX,
                blockSelector: AX,
                sampling: oX
              } = XX;
              if (!1 === oX.mouseInteraction) return () => {};
              const iX = !0 === oX.mouseInteraction || void 0 === oX.mouseInteraction ? {} : oX.mouseInteraction,
                dX = [];
              let hX = null;
              return Object.keys(LX).filter((XX => Number.isNaN(Number(XX)) && !XX.endsWith("_Departed") && !1 !== iX[XX])).forEach((XX => {
                let oX = uR(XX);
                const iX = (XX => CX => {
                  const oX = KC(CX);
                  if (QC(oX, nX, AX, !0)) return;
                  let iX = null,
                    dX = XX;
                  if ("pointerType" in CX) {
                    switch (CX.pointerType) {
                      case "mouse":
                        iX = cX.Mouse;
                        break;
                      case "touch":
                        iX = cX.Touch;
                        break;
                      case "pen":
                        iX = cX.Pen
                    }
                    iX === cX.Touch && (LX[XX] === LX.MouseDown ? dX = "TouchStart" : LX[XX] === LX.MouseUp && (dX = "TouchEnd"))
                  } else jC(CX) && (iX = cX.Touch);
                  null !== iX ? (hX = iX, (dX.startsWith("Touch") && iX === cX.Touch || dX.startsWith("Mouse") && iX === cX.Mouse) && (iX = null)) : LX[XX] === LX.Click && (iX = hX, hX = null);
                  const PX = jC(CX) ? CX.changedTouches[0] : CX;
                  if (!PX) return;
                  const GX = aX.getId(oX),
                    {
                      clientX: NX,
                      clientY: eX
                    } = PX;
                  mC(RX)(fX({
                    type: LX[dX],
                    id: GX,
                    x: NX,
                    y: eX
                  }, null !== iX && {
                    pointerType: iX
                  }))
                })(XX);
                if (window.PointerEvent) switch (LX[XX]) {
                  case LX.MouseDown:
                  case LX.MouseUp:
                    oX = oX.replace("mouse", "pointer");
                    break;
                  case LX.TouchStart:
                  case LX.TouchEnd:
                    return
                }
                dX.push(nC(oX, iX, CX))
              })), mC((() => {
                dX.forEach((XX => XX()))
              }))
            }(XX))), dX("scroll", (() => lC(XX))), dX("viewportResize", (() => function(XX, RX) {
              let {
                viewportResizeCb: CX
              } = XX, {
                win: fX
              } = RX, aX = -1, nX = -1;
              return nC("resize", mC(dC(mC((() => {
                const XX = NC(),
                  RX = eC();
                aX === XX && nX === RX || (CX({
                  width: Number(RX),
                  height: Number(XX)
                }), aX = XX, nX = RX)
              })), 200)), fX)
            }(XX, {
              win: CX
            }))), dX("input", (() => function(XX) {
              let {
                inputCb: RX,
                doc: CX,
                mirror: aX,
                blockClass: nX,
                blockSelector: AX,
                ignoreClass: oX,
                ignoreSelector: iX,
                maskInputOptions: LX,
                maskInputFn: cX,
                sampling: dX,
                userTriggeredOnInput: hX
              } = XX;

              function PX(XX) {
                let RX = KC(XX);
                const fX = XX.isTrusted,
                  aX = CX.defaultView;
                if (RX && aX && !(RX instanceof aX.HTMLElement)) return;
                const dX = RX && RX.tagName;
                if (RX && "OPTION" === dX && (RX = pX.parentElement(RX)), !RX || !dX || 0 > DC.indexOf(dX) || QC(RX, nX, AX, !0)) return;
                if (RX.classList.contains(oX) || iX && RX.matches(iX)) return;
                let PX = RX.value,
                  NX = !1;
                const eX = WR(RX) || "";
                "radio" === eX || "checkbox" === eX ? NX = RX.checked : (LX[dX.toLowerCase()] || LX[eX]) && (PX = TR({
                  element: RX,
                  maskInputOptions: LX,
                  tagName: dX,
                  type: eX,
                  value: PX,
                  maskInputFn: cX
                })), GX(RX, hX ? {
                  text: PX,
                  isChecked: NX,
                  userTriggered: fX
                } : {
                  text: PX,
                  isChecked: NX
                });
                const bX = RX.name;
                "radio" === eX && bX && NX && CX.querySelectorAll(`input[type="radio"][name="${bX}"]`).forEach((XX => {
                  if (XX !== RX) {
                    const RX = XX.value;
                    GX(XX, hX ? {
                      text: RX,
                      isChecked: !NX,
                      userTriggered: !1
                    } : {
                      text: RX,
                      isChecked: !NX
                    })
                  }
                }))
              }

              function GX(XX, CX) {
                const nX = IC.get(XX);
                if (!nX || nX.text !== CX.text || nX.isChecked !== CX.isChecked) {
                  IC.set(XX, CX);
                  const nX = aX.getId(XX);
                  mC(RX)(fX(fX({}, CX), {}, {
                    id: nX
                  }))
                }
              }
              const NX = ("last" === dX.input ? ["change"] : ["input", "change"]).map((XX => nC(XX, mC(PX), CX))),
                eX = CX.defaultView;
              if (!eX) return () => {
                NX.forEach((XX => XX()))
              };
              const bX = eX.Object.getOwnPropertyDescriptor(eX.HTMLInputElement.prototype, "value");
              return bX && bX.set && NX.push(...[
                [eX.HTMLInputElement.prototype, "value"],
                [eX.HTMLInputElement.prototype, "checked"],
                [eX.HTMLSelectElement.prototype, "value"],
                [eX.HTMLTextAreaElement.prototype, "value"],
                [eX.HTMLSelectElement.prototype, "selectedIndex"],
                [eX.HTMLOptionElement.prototype, "selected"]
              ].map((XX => hC(XX[0], XX[1], {
                set() {
                  mC(PX)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, eX)))), mC((() => {
                iC(NX)
              }))
            }(XX))), dX("mediaInteraction", (() => function(XX) {
              let {
                mediaInteractionCb: RX,
                blockClass: CX,
                blockSelector: fX,
                mirror: aX,
                sampling: nX,
                doc: AX
              } = XX;
              const oX = mC((XX => dC(mC((nX => {
                  const AX = KC(nX);
                  if (!AX || QC(AX, CX, fX, !0)) return;
                  const {
                    currentTime: oX,
                    volume: iX,
                    muted: LX,
                    playbackRate: cX,
                    loop: dX
                  } = AX;
                  RX({
                    type: XX,
                    id: aX.getId(AX),
                    currentTime: oX,
                    volume: iX,
                    muted: LX,
                    playbackRate: cX,
                    loop: dX
                  })
                })), nX.media || 500))),
                iX = [nC("play", oX(hX.Play), AX), nC("pause", oX(hX.Pause), AX), nC("seeked", oX(hX.Seeked), AX), nC("volumechange", oX(hX.VolumeChange), AX), nC("ratechange", oX(hX.RateChange), AX)];
              return mC((() => {
                iX.forEach((XX => XX()))
              }))
            }(XX))), XX.recordDOM) {
            const RX = function(XX) {
              const RX = new Map,
                CX = new Set;
              let fX = !0;
              const aX = XX => {
                  if (fX) try {
                    XX()
                  } catch (XX) {}
                },
                nX = XX => {
                  var CX;
                  const fX = RX.get(XX);
                  if (fX) {
                    for (; null === (CX = fX[0]) || void 0 === CX ? void 0 : CX.ready;) {
                      const XX = fX.shift();
                      (null == XX ? void 0 : XX.emit) && aX(XX.emit)
                    }
                    0 === fX.length && RX.delete(XX)
                  }
                };
              return {
                queueMutation(XX, CX) {
                  if (!XX) return void aX(CX);
                  const fX = RX.get(XX);
                  fX ? (fX.push({
                    emit: CX,
                    ready: !0
                  }), nX(XX)) : aX(CX)
                },
                queuePendingMutation(AX, oX, iX) {
                  if (!fX) return () => {};
                  let LX = RX.get(AX);
                  LX || (LX = [], RX.set(AX, LX));
                  const cX = {
                    emit: oX,
                    ready: !1
                  };
                  LX.push(cX);
                  let dX, hX = !1,
                    PX = !1;
                  const GX = () => {
                    hX || PX || (hX = !0, void 0 !== dX && CX.delete(dX), cX.ready = !0, cX.emit = void 0, nX(AX))
                  };
                  try {
                    dX = XX.setTimeout(GX, 5e3), hX || PX ? XX.clearTimeout(dX) : CX.add(dX)
                  } catch (XX) {
                    GX()
                  }
                  return RX => {
                    !PX && fX && (PX = !0, void 0 !== dX && (XX.clearTimeout(dX), CX.delete(dX)), hX ? RX && aX(iX) : (cX.ready = !0, RX || (cX.emit = void 0), nX(AX)))
                  }
                },
                reset() {
                  fX = !1, CX.forEach((RX => XX.clearTimeout(RX))), CX.clear(), RX.clear()
                }
              }
            }(CX);
            AX.push(RX.reset), dX("styleSheet", (() => function(XX, RX) {
              let {
                styleSheetRuleCb: CX,
                mirror: fX,
                stylesheetManager: aX
              } = XX, {
                win: nX,
                mutationQueue: AX
              } = RX;
              if (!nX.CSSStyleSheet || !nX.CSSStyleSheet.prototype) return () => {};
              const oX = nX.CSSStyleSheet.prototype.insertRule;
              nX.CSSStyleSheet.prototype.insertRule = new Proxy(oX, {
                apply: mC(((XX, RX, nX) => {
                  const [oX] = nX, iX = XX.apply(RX, nX);
                  aX.onCssomSheetMutation(RX);
                  const {
                    id: LX,
                    styleId: cX
                  } = HC(RX, fX, aX.styleMirror);
                  return (LX && -1 !== LX || cX && -1 !== cX) && AX.queueMutation(RX, (() => CX({
                    id: LX,
                    styleId: cX,
                    adds: [{
                      rule: oX,
                      index: iX
                    }]
                  }))), iX
                }), "host")
              }), nX.CSSStyleSheet.prototype.addRule = function(XX, RX) {
                let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return nX.CSSStyleSheet.prototype.insertRule.apply(this, [`${XX} { ${RX} }`, CX])
              };
              const iX = nX.CSSStyleSheet.prototype.deleteRule;
              let LX, cX;
              nX.CSSStyleSheet.prototype.deleteRule = new Proxy(iX, {
                apply: mC(((XX, RX, nX) => {
                  const [oX] = nX, iX = XX.apply(RX, nX);
                  aX.onCssomSheetMutation(RX);
                  const {
                    id: LX,
                    styleId: cX
                  } = HC(RX, fX, aX.styleMirror);
                  return (LX && -1 !== LX || cX && -1 !== cX) && AX.queueMutation(RX, (() => CX({
                    id: LX,
                    styleId: cX,
                    removes: [{
                      index: oX
                    }]
                  }))), iX
                }), "host")
              }), nX.CSSStyleSheet.prototype.removeRule = function(XX) {
                return nX.CSSStyleSheet.prototype.deleteRule.apply(this, [XX])
              }, nX.CSSStyleSheet.prototype.replace && (LX = nX.CSSStyleSheet.prototype.replace, nX.CSSStyleSheet.prototype.replace = new Proxy(LX, {
                apply: mC(((XX, RX, nX) => {
                  const [oX] = nX, iX = XX.apply(RX, nX);
                  try {
                    const XX = null == iX ? void 0 : iX.then;
                    if (RX.ownerNode || !iX || "function" != typeof XX) return iX;
                    aX.onCssomSheetMutation(RX);
                    const {
                      id: nX,
                      styleId: LX
                    } = HC(RX, fX, aX.styleMirror);
                    if (!(nX && -1 !== nX || LX && -1 !== LX)) return iX;
                    const cX = AX.queuePendingMutation(RX, (() => CX({
                      id: nX,
                      styleId: LX,
                      replace: oX
                    })), (() => {
                      const XX = dR(RX);
                      null !== XX && CX({
                        id: nX,
                        styleId: LX,
                        replace: XX
                      })
                    }));
                    try {
                      XX.call(iX, (() => cX(!0)), (() => cX(!1)))
                    } catch (CX) {
                      cX(!1)
                    }
                  } catch (CX) {}
                  return iX
                }), "host")
              })), nX.CSSStyleSheet.prototype.replaceSync && (cX = nX.CSSStyleSheet.prototype.replaceSync, nX.CSSStyleSheet.prototype.replaceSync = new Proxy(cX, {
                apply: mC(((XX, RX, nX) => {
                  const [oX] = nX, iX = XX.apply(RX, nX);
                  aX.onCssomSheetMutation(RX);
                  const {
                    id: LX,
                    styleId: cX
                  } = HC(RX, fX, aX.styleMirror);
                  return (LX && -1 !== LX || cX && -1 !== cX) && AX.queueMutation(RX, (() => CX({
                    id: LX,
                    styleId: cX,
                    replaceSync: oX
                  }))), iX
                }), "host")
              }));
              const dX = {};
              tC("CSSGroupingRule") ? dX.CSSGroupingRule = nX.CSSGroupingRule : (tC("CSSMediaRule") && (dX.CSSMediaRule = nX.CSSMediaRule), tC("CSSConditionRule") && (dX.CSSConditionRule = nX.CSSConditionRule), tC("CSSSupportsRule") && (dX.CSSSupportsRule = nX.CSSSupportsRule));
              const hX = {};
              return Object.entries(dX).forEach((XX => {
                let [RX, nX] = XX;
                hX[RX] = {
                  insertRule: nX.prototype.insertRule,
                  deleteRule: nX.prototype.deleteRule
                }, nX.prototype.insertRule = new Proxy(hX[RX].insertRule, {
                  apply: mC(((XX, RX, nX) => {
                    const [oX] = nX, iX = XX.apply(RX, nX);
                    aX.onCssomSheetMutation(RX.parentStyleSheet);
                    const {
                      id: LX,
                      styleId: cX
                    } = HC(RX.parentStyleSheet, fX, aX.styleMirror);
                    if (RX.parentStyleSheet && (LX && -1 !== LX || cX && -1 !== cX)) {
                      const XX = [...wC(RX), iX];
                      AX.queueMutation(RX.parentStyleSheet, (() => CX({
                        id: LX,
                        styleId: cX,
                        adds: [{
                          rule: oX,
                          index: XX
                        }]
                      })))
                    }
                    return iX
                  }), "host")
                }), nX.prototype.deleteRule = new Proxy(hX[RX].deleteRule, {
                  apply: mC(((XX, RX, nX) => {
                    const [oX] = nX, iX = XX.apply(RX, nX);
                    aX.onCssomSheetMutation(RX.parentStyleSheet);
                    const {
                      id: LX,
                      styleId: cX
                    } = HC(RX.parentStyleSheet, fX, aX.styleMirror);
                    if (RX.parentStyleSheet && (LX && -1 !== LX || cX && -1 !== cX)) {
                      const XX = [...wC(RX), oX];
                      AX.queueMutation(RX.parentStyleSheet, (() => CX({
                        id: LX,
                        styleId: cX,
                        removes: [{
                          index: XX
                        }]
                      })))
                    }
                    return iX
                  }), "host")
                })
              })), mC((() => {
                nX.CSSStyleSheet.prototype.insertRule = oX, nX.CSSStyleSheet.prototype.deleteRule = iX, LX && (nX.CSSStyleSheet.prototype.replace = LX), cX && (nX.CSSStyleSheet.prototype.replaceSync = cX), Object.entries(dX).forEach((XX => {
                  let [RX, CX] = XX;
                  CX.prototype.insertRule = hX[RX].insertRule, CX.prototype.deleteRule = hX[RX].deleteRule
                }))
              }))
            }(XX, {
              win: CX,
              mutationQueue: RX
            }))), dX("adoptedStyleSheet", (() => sC(XX, XX.doc))), dX("styleDeclaration", (() => function(XX, RX) {
              let {
                styleDeclarationCb: CX,
                mirror: fX,
                ignoreCSSAttributes: aX,
                stylesheetManager: nX
              } = XX, {
                win: AX,
                mutationQueue: oX
              } = RX;
              const iX = AX.CSSStyleDeclaration.prototype.setProperty;
              AX.CSSStyleDeclaration.prototype.setProperty = new Proxy(iX, {
                apply: mC(((XX, RX, AX) => {
                  var iX;
                  const [LX, cX, dX] = AX, hX = XX.apply(RX, AX);
                  if (aX.has(LX)) return hX;
                  const PX = null === (iX = RX.parentRule) || void 0 === iX ? void 0 : iX.parentStyleSheet;
                  nX.onCssomSheetMutation(PX);
                  const {
                    id: GX,
                    styleId: NX
                  } = HC(PX, fX, nX.styleMirror);
                  if (GX && -1 !== GX || NX && -1 !== NX) {
                    const XX = wC(RX.parentRule);
                    oX.queueMutation(PX, (() => CX({
                      id: GX,
                      styleId: NX,
                      set: {
                        property: LX,
                        value: cX,
                        priority: dX
                      },
                      index: XX
                    })))
                  }
                  return hX
                }), "host")
              });
              const LX = AX.CSSStyleDeclaration.prototype.removeProperty;
              return AX.CSSStyleDeclaration.prototype.removeProperty = new Proxy(LX, {
                apply: mC(((XX, RX, AX) => {
                  var iX;
                  const [LX] = AX, cX = XX.apply(RX, AX);
                  if (aX.has(LX)) return cX;
                  const dX = null === (iX = RX.parentRule) || void 0 === iX ? void 0 : iX.parentStyleSheet;
                  nX.onCssomSheetMutation(dX);
                  const {
                    id: hX,
                    styleId: PX
                  } = HC(dX, fX, nX.styleMirror);
                  if (hX && -1 !== hX || PX && -1 !== PX) {
                    const XX = wC(RX.parentRule);
                    oX.queueMutation(dX, (() => CX({
                      id: hX,
                      styleId: PX,
                      remove: {
                        property: LX
                      },
                      index: XX
                    })))
                  }
                  return cX
                }), "host")
              }), mC((() => {
                AX.CSSStyleDeclaration.prototype.setProperty = iX, AX.CSSStyleDeclaration.prototype.removeProperty = LX
              }))
            }(XX, {
              win: CX,
              mutationQueue: RX
            }))), XX.collectFonts && dX("font", (() => function(XX) {
              let {
                fontCb: RX,
                doc: CX
              } = XX;
              const fX = CX.defaultView;
              if (!fX) return () => {};
              const aX = [],
                nX = new WeakMap,
                AX = fX.FontFace;
              fX.FontFace = function(XX, RX, CX) {
                const fX = new AX(XX, RX, CX);
                return nX.set(fX, {
                  family: XX,
                  buffer: "string" != typeof RX,
                  descriptors: CX,
                  fontSource: "string" == typeof RX ? RX : JSON.stringify(Array.from(new Uint8Array(RX)))
                }), fX
              };
              const oX = JX(CX.fonts, "add", (function(XX) {
                return function(CX) {
                  return setTimeout(mC((() => {
                    const XX = nX.get(CX);
                    XX && (RX(XX), nX.delete(CX))
                  })), 0), XX.apply(this, [CX])
                }
              }));
              return aX.push((() => {
                fX.FontFace = AX
              })), aX.push(oX), mC((() => {
                aX.forEach((XX => XX()))
              }))
            }(XX)))
          }
          dX("selection", (() => function(XX) {
            const {
              doc: RX,
              mirror: CX,
              blockClass: fX,
              blockSelector: aX,
              selectionCb: nX
            } = XX;
            let AX = !0;
            const oX = mC((() => {
              const XX = RX.getSelection();
              if (!XX || AX && (null == XX ? void 0 : XX.isCollapsed)) return;
              AX = XX.isCollapsed || !1;
              const oX = [],
                iX = XX.rangeCount || 0;
              for (let RX = 0; iX > RX; RX++) {
                const {
                  startContainer: nX,
                  startOffset: AX,
                  endContainer: iX,
                  endOffset: LX
                } = XX.getRangeAt(RX);
                QC(nX, fX, aX, !0) || QC(iX, fX, aX, !0) || oX.push({
                  start: CX.getId(nX),
                  startOffset: AX,
                  end: CX.getId(iX),
                  endOffset: LX
                })
              }
              nX({
                Je: oX
              })
            }));
            return oX(), nC("selectionchange", oX)
          }(XX))), dX("customElement", (() => function(XX) {
            let {
              doc: RX,
              customElementCb: CX
            } = XX;
            const fX = RX.defaultView;
            return fX && fX.customElements ? JX(fX.customElements, "define", (function(XX) {
              return function(RX, fX, aX) {
                try {
                  CX({
                    define: {
                      name: RX
                    }
                  })
                } catch (XX) {
                  console.warn(`Custom element callback failed for ${RX}`)
                }
                return XX.apply(this, [RX, fX, aX])
              }
            })) : () => {}
          }(XX)));
          for (const RX of XX.plugins) dX(`plugin:${RX.name}`, (() => RX.observer(RX.callback, CX, RX.options)))
        } catch (XX) {
          try {
            oX()
          } catch (XX) {}
          throw XX
        }
        return oX
      }

      function EC(XX) {
        return void 0 !== window[XX]
      }

      function tC(XX) {
        return Boolean(void 0 !== window[XX] && window[XX].prototype && "insertRule" in window[XX].prototype && "deleteRule" in window[XX].prototype)
      }
      var rC = class {
          constructor(XX) {
            aR(this, "generateIdFn", void 0), aR(this, "iframeRemoteIdToLocalIdMap", new WeakMap), aR(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = XX
          }
          getId(XX, RX, CX, fX) {
            if (0 > RX) return RX;
            const aX = CX || this.getRemoteIdToLocalIdMap(XX),
              nX = fX || this.getLocalIdToRemoteIdMap(XX);
            let AX = aX.get(RX);
            return void 0 === AX && (AX = this.generateIdFn(), aX.set(RX, AX), nX.set(AX, RX)), AX
          }
          getIds(XX, RX) {
            const CX = this.getRemoteIdToLocalIdMap(XX),
              fX = this.getLocalIdToRemoteIdMap(XX);
            return RX.map((RX => this.getId(XX, RX, CX, fX)))
          }
          getRemoteId(XX, RX, CX) {
            var fX;
            return "number" != typeof RX || 0 > RX ? RX : null !== (fX = (CX || this.getLocalIdToRemoteIdMap(XX)).get(RX)) && void 0 !== fX ? fX : -1
          }
          getRemoteIds(XX, RX) {
            const CX = this.getLocalIdToRemoteIdMap(XX);
            return RX.map((RX => this.getRemoteId(XX, RX, CX)))
          }
          reset(XX) {
            if (!XX) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(XX), this.iframeLocalIdToRemoteIdMap.delete(XX)
          }
          getRemoteIdToLocalIdMap(XX) {
            let RX = this.iframeRemoteIdToLocalIdMap.get(XX);
            return RX || (RX = new Map, this.iframeRemoteIdToLocalIdMap.set(XX, RX)), RX
          }
          getLocalIdToRemoteIdMap(XX) {
            let RX = this.iframeLocalIdToRemoteIdMap.get(XX);
            return RX || (RX = new Map, this.iframeLocalIdToRemoteIdMap.set(XX, RX)), RX
          }
        },
        Xf = class {
          constructor(XX) {
            aR(this, "iframes", new WeakMap), aR(this, "crossOriginIframeMap", new WeakMap), aR(this, "crossOriginIframeMirror", new rC(kR)), aR(this, "crossOriginIframeStyleMirror", void 0), aR(this, "crossOriginIframeRootIdMap", new WeakMap), aR(this, "mirror", void 0), aR(this, "mutationCb", void 0), aR(this, "wrappedEmit", void 0), aR(this, "loadListener", void 0), aR(this, "pageHideListener", void 0), aR(this, "stylesheetManager", void 0), aR(this, "recordCrossOriginIframes", void 0), aR(this, "messageHandler", void 0), aR(this, "nestedIframeListeners", new Map), aR(this, "attachedWindows", new WeakMap), aR(this, "attachedDocuments", new WeakMap), aR(this, "attachedIframes", new Map), aR(this, "loadListenerDisposers", new WeakMap), aR(this, "iframeElementsById", new Map), aR(this, "pageHideHandlers", new WeakMap), this.mutationCb = XX.mutationCb, this.wrappedEmit = XX.wrappedEmit, this.stylesheetManager = XX.stylesheetManager, this.recordCrossOriginIframes = XX.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new rC(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = XX.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(XX) {
            this.iframes.set(XX, !0), XX.contentWindow && this.crossOriginIframeMap.set(XX.contentWindow, XX)
          }
          registerLoadListenerDisposer(XX, RX) {
            let CX = this.loadListenerDisposers.get(XX);
            CX || (CX = new Set, this.loadListenerDisposers.set(XX, CX)), CX.add(RX);
            const fX = this.mirror.getId(XX); - 1 !== fX && this.iframeElementsById.set(fX, XX)
          }
          getIframeElementById(XX) {
            var RX, CX, fX;
            return null !== (RX = null !== (CX = null === (fX = this.attachedIframes.get(XX)) || void 0 === fX ? void 0 : fX.element) && void 0 !== CX ? CX : this.iframeElementsById.get(XX)) && void 0 !== RX ? RX : null
          }
          forgetIframeId(XX) {
            this.attachedIframes.delete(XX), this.iframeElementsById.delete(XX)
          }
          disposeLoadListeners(XX) {
            const RX = this.loadListenerDisposers.get(XX);
            RX && (RX.forEach((XX => oC(XX))), this.loadListenerDisposers.delete(XX))
          }
          removePageHideListener(XX) {
            const RX = this.pageHideHandlers.get(XX);
            RX && (RX.forEach((XX => {
              let {
                win: RX,
                handler: CX
              } = XX;
              AC(RX, "pagehide", CX)
            })), this.pageHideHandlers.delete(XX))
          }
          addLoadListener(XX) {
            this.loadListener = XX
          }
          addPageHideListener(XX) {
            this.pageHideListener = XX
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(XX, RX) {
            const CX = this.mirror.getId(XX);
            return this.attachedIframes.set(CX, {
              element: XX,
              content: RX
            }), CX
          }
          attachIframe(XX, RX) {
            var CX;
            const fX = this.trackIframeContent(XX, RX);
            if (XX.contentDocument) {
              let RX = this.attachedDocuments.get(XX);
              RX || (RX = new Set, this.attachedDocuments.set(XX, RX)), RX.add(XX.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: fX,
                nextId: null,
                node: RX
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const aX = XX.contentWindow;
            if (this.recordCrossOriginIframes && aX && !this.nestedIframeListeners.has(aX)) {
              const RX = this.handleMessage.bind(this);
              oC((() => {
                aX.addEventListener("message", RX), this.nestedIframeListeners.set(aX, RX);
                let CX = this.attachedWindows.get(XX);
                CX || (CX = new Set, this.attachedWindows.set(XX, CX)), CX.add(aX)
              }))
            }
            oC((() => {
              const RX = XX.contentWindow;
              if (!RX) return;
              let CX = this.pageHideHandlers.get(XX);
              if (CX)
                for (const XX of CX)
                  if (XX.win === RX) return;
              const fX = () => {
                var RX;
                null === (RX = this.pageHideListener) || void 0 === RX || RX.call(this, XX), XX.contentDocument && this.mirror.removeNodeFromMap(XX.contentDocument)
              };
              RX.addEventListener("pagehide", fX), CX || (CX = new Set, this.pageHideHandlers.set(XX, CX)), CX.add({
                win: RX,
                handler: fX
              })
            })), null === (CX = this.loadListener) || void 0 === CX || CX.call(this, XX), XX.contentDocument && XX.contentDocument.adoptedStyleSheets && XX.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(XX.contentDocument.adoptedStyleSheets, this.mirror.getId(XX.contentDocument))
          }
          handleMessage(XX) {
            const RX = XX;
            if ("rrweb" !== RX.data.type || RX.origin !== RX.data.origin) return;
            if (!XX.source) return;
            const CX = this.crossOriginIframeMap.get(XX.source);
            if (!CX) return;
            const fX = this.transformCrossOriginEvent(CX, RX.data.event);
            fX && this.wrappedEmit(fX, RX.data.isCheckout)
          }
          transformCrossOriginEvent(XX, RX) {
            switch (RX.type) {
              case oX.FullSnapshot: {
                this.crossOriginIframeMirror.reset(XX), this.crossOriginIframeStyleMirror.reset(XX), this.replaceIdOnNode(RX.data.node, XX);
                const CX = RX.data.node.id;
                return this.crossOriginIframeRootIdMap.set(XX, CX), this.patchRootIdOnNode(RX.data.node, CX), this.trackIframeContent(XX, RX.data.node), {
                  timestamp: RX.timestamp,
                  type: oX.IncrementalSnapshot,
                  data: {
                    source: iX.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(XX),
                      nextId: null,
                      node: RX.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case oX.Meta:
              case oX.Load:
              case oX.DomContentLoaded:
                return !1;
              case oX.Plugin:
                return RX;
              case oX.Custom:
                return this.replaceIds(RX.data.payload, XX, ["id", "parentId", "previousId", "nextId"]), RX;
              case oX.IncrementalSnapshot:
                switch (RX.data.source) {
                  case iX.Mutation:
                    return RX.data.adds.forEach((RX => {
                      this.replaceIds(RX, XX, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(RX.node, XX);
                      const CX = this.crossOriginIframeRootIdMap.get(XX);
                      CX && this.patchRootIdOnNode(RX.node, CX)
                    })), RX.data.removes.forEach((RX => {
                      this.replaceIds(RX, XX, ["parentId", "id"])
                    })), RX.data.attributes.forEach((RX => {
                      this.replaceIds(RX, XX, ["id"])
                    })), RX.data.texts.forEach((RX => {
                      this.replaceIds(RX, XX, ["id"])
                    })), RX;
                  case iX.Drag:
                  case iX.TouchMove:
                  case iX.MouseMove:
                    return RX.data.positions.forEach((RX => {
                      this.replaceIds(RX, XX, ["id"])
                    })), RX;
                  case iX.ViewportResize:
                    return !1;
                  case iX.MediaInteraction:
                  case iX.MouseInteraction:
                  case iX.Scroll:
                  case iX.CanvasMutation:
                  case iX.Input:
                    return this.replaceIds(RX.data, XX, ["id"]), RX;
                  case iX.StyleSheetRule:
                  case iX.StyleDeclaration:
                    return this.replaceIds(RX.data, XX, ["id"]), this.replaceStyleIds(RX.data, XX, ["styleId"]), RX;
                  case iX.Font:
                    return RX;
                  case iX.Selection:
                    return RX.data.Je.forEach((RX => {
                      this.replaceIds(RX, XX, ["start", "end"])
                    })), RX;
                  case iX.AdoptedStyleSheet:
                    var CX;
                    return this.replaceIds(RX.data, XX, ["id"]), this.replaceStyleIds(RX.data, XX, ["styleIds"]), null === (CX = RX.data.styles) || void 0 === CX || CX.forEach((RX => {
                      this.replaceStyleIds(RX, XX, ["styleId"])
                    })), RX
                }
            }
            return !1
          }
          replace(XX, RX, CX, fX) {
            for (const aX of fX)(Array.isArray(RX[aX]) || "number" == typeof RX[aX]) && (RX[aX] = Array.isArray(RX[aX]) ? XX.getIds(CX, RX[aX]) : XX.getId(CX, RX[aX]));
            return RX
          }
          replaceIds(XX, RX, CX) {
            return this.replace(this.crossOriginIframeMirror, XX, RX, CX)
          }
          replaceStyleIds(XX, RX, CX) {
            return this.replace(this.crossOriginIframeStyleMirror, XX, RX, CX)
          }
          replaceIdOnNode(XX, RX) {
            this.replaceIds(XX, RX, ["id", "rootId"]), "childNodes" in XX && XX.childNodes.forEach((XX => {
              this.replaceIdOnNode(XX, RX)
            }))
          }
          patchRootIdOnNode(XX, RX) {
            XX.type === PX.Document || XX.rootId || (XX.rootId = RX), "childNodes" in XX && XX.childNodes.forEach((XX => {
              this.patchRootIdOnNode(XX, RX)
            }))
          }
          removeIframeById(XX) {
            const RX = this.attachedIframes.get(XX),
              CX = (null == RX ? void 0 : RX.element) || this.iframeElementsById.get(XX) || this.mirror.CfX(XX);
            if (this.iframeElementsById.delete(XX), CX) {
              const XX = CX.contentWindow,
                RX = this.attachedWindows.get(CX);
              RX && (RX.forEach((XX => {
                const RX = this.nestedIframeListeners.get(XX);
                RX && (AC(XX, "message", RX), this.nestedIframeListeners.delete(XX)), this.crossOriginIframeMap.delete(XX)
              })), this.attachedWindows.delete(CX)), XX && this.nestedIframeListeners.has(XX) && (AC(XX, "message", this.nestedIframeListeners.get(XX)), this.nestedIframeListeners.delete(XX)), XX && this.crossOriginIframeMap.delete(XX), this.iframes.delete(CX), this.disposeLoadListeners(CX), this.removePageHideListener(CX);
              const fX = this.attachedDocuments.get(CX);
              fX && (fX.forEach((XX => {
                oC((() => this.mirror.removeNodeFromMap(XX)))
              })), oC((() => YC(CX, fX))), this.attachedDocuments.delete(CX))
            }
            RX && this.attachedIframes.delete(XX)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const XX = [];
            this.attachedIframes.forEach(((RX, CX) => {
              this.mirror.has(CX) || XX.push(CX)
            })), XX.forEach((XX => this.removeIframeById(XX)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((XX, RX) => {
              let {
                content: CX
              } = XX;
              this.mirror.has(RX) ? this.mutationCb({
                adds: [{
                  parentId: RX,
                  nextId: null,
                  node: CX
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(RX)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && AC(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((XX, RX) => {
              AC(RX, "message", XX)
            })), this.nestedIframeListeners.clear();
            const XX = new Set;
            this.iframeElementsById.forEach((RX => XX.add(RX))), this.attachedIframes.forEach((RX => {
              let {
                element: CX
              } = RX;
              return XX.add(CX)
            })), XX.forEach((XX => {
              this.disposeLoadListeners(XX), this.removePageHideListener(XX)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        Rf = class {
          constructor(XX) {
            aR(this, "shadowDoms", new WeakSet), aR(this, "mutationCb", void 0), aR(this, "scrollCb", void 0), aR(this, "bypassOptions", void 0), aR(this, "mirror", void 0), aR(this, "restoreHandlers", []), this.mutationCb = XX.mutationCb, this.scrollCb = XX.scrollCb, this.bypassOptions = XX.bypassOptions, this.mirror = XX.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(XX, RX) {
            var CX, aX;
            if (!oR(XX)) return;
            if (this.shadowDoms.has(XX)) return;
            this.shadowDoms.add(XX);
            const nX = null !== (CX = null === (aX = pX.host(XX)) || void 0 === aX ? void 0 : aX.ownerDocument) && void 0 !== CX ? CX : RX,
              {
                observer: AX,
                buffer: oX
              } = qC(fX(fX({}, this.bypassOptions), {}, {
                doc: nX,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), XX);
            this.restoreHandlers.push({
              doc: nX,
              handler() {
                AX.disconnect(), oX.destroy(), oX.releaseCanvasManager();
                const XX = vC.indexOf(oX); - 1 !== XX && vC.splice(XX, 1)
              }
            }), this.restoreHandlers.push({
              doc: nX,
              handler: lC(fX(fX({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: XX,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              XX.adoptedStyleSheets && XX.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(XX.adoptedStyleSheets, this.mirror.getId(pX.host(XX))), this.restoreHandlers.push({
                doc: nX,
                handler: sC({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, XX)
              })
            }), 0)
          }
          observeAttachShadow(XX) {
            oC((() => {
              const RX = XX.contentWindow,
                CX = XX.contentDocument;
              RX && CX && this.patchAttachShadow(RX.Element, CX)
            }))
          }
          patchAttachShadow(XX, RX) {
            const CX = this;
            this.restoreHandlers.push({
              doc: RX,
              handler: JX(XX.prototype, "attachShadow", (function(XX) {
                return function(fX) {
                  const aX = XX.call(this, fX),
                    nX = pX.shadowRoot(this);
                  return nX && pC(this) && CX.addShadowRoot(nX, RX), aX
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((XX => {
              let {
                handler: RX
              } = XX;
              try {
                RX()
              } catch (RX) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(XX) {
            const RX = [];
            for (const CX of this.restoreHandlers)
              if (CX.doc === XX) try {
                CX.handler()
              } catch (XX) {} else RX.push(CX);
            this.restoreHandlers = RX
          }
        },
        Cf = "skip-frame";

      function ff(XX) {
        if ("object" != typeof XX || null === XX) return !1;
        const {
          x: RX,
          y: CX,
          width: fX,
          height: aX
        } = XX;
        return Number.isFinite(RX) && Number.isFinite(CX) && Number.isFinite(fX) && Number.isFinite(aX) && fX >= 0 && aX >= 0
      }
      for (var af = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", nf = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), Af = 0; 64 > Af; Af++) nf[af.charCodeAt(Af)] = Af;
      var of = function(XX) {
        var RX, CX = new Uint8Array(XX),
          fX = CX.length,
          aX = "";
        for (RX = 0; fX > RX; RX += 3) aX += af[CX[RX] >> 2], aX += af[(3 & CX[RX]) << 4 | CX[RX + 1] >> 4], aX += af[(15 & CX[RX + 1]) << 2 | CX[RX + 2] >> 6], aX += af[63 & CX[RX + 2]];
        return fX % 3 == 2 ? aX = aX.substring(0, aX.length - 1) + "=" : fX % 3 == 1 && (aX = aX.substring(0, aX.length - 2) + "=="), aX
      }, Lf = !1, df = new Map, hf = (XX, RX, CX) => {
        if (!XX || !Nf(XX, RX) && "object" != typeof XX) return;
        const fX = function(XX, RX) {
          let CX = df.get(XX);
          return CX || (CX = new Map, df.set(XX, CX)), CX.has(RX) || CX.set(RX, []), CX.get(RX)
        }(CX, XX.constructor.name);
        let aX = fX.indexOf(XX);
        return -1 === aX && (aX = fX.length, fX.push(XX)), aX
      };

      function Pf(XX, RX, CX, fX) {
        if (XX instanceof Array) return XX.map((XX => Pf(XX, RX, CX, fX)));
        if (null === XX) return XX;
        if (XX instanceof Float32Array || XX instanceof Float64Array || XX instanceof Int32Array || XX instanceof Uint32Array || XX instanceof Uint8Array || XX instanceof Uint16Array || XX instanceof Int16Array || XX instanceof Int8Array || XX instanceof Uint8ClampedArray) return {
          rr_type: XX.constructor.name,
          args: [Object.values(XX)]
        };
        if (XX instanceof ArrayBuffer) return {
          rr_type: XX.constructor.name,
          base64: of(XX)
        };
        if (XX instanceof DataView) return {
          rr_type: XX.constructor.name,
          args: [Pf(XX.buffer, RX, CX, fX), XX.byteOffset, XX.byteLength]
        };
        if (XX instanceof HTMLImageElement) {
          const RX = XX.constructor.name,
            {
              src: CX
            } = XX;
          return {
            rr_type: RX,
            src: CX
          }
        }
        if (XX instanceof HTMLCanvasElement) {
          const RX = "HTMLImageElement";
          let CX;
          try {
            CX = XX.toDataURL(fX.type, fX.quality)
          } catch (XX) {
            throw function(XX) {
              "SecurityError" === (null == XX ? void 0 : XX.name) ? Lf || (Lf = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", XX)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", XX)
            }(XX), XX
          }
          return {
            rr_type: RX,
            src: CX
          }
        }
        return XX instanceof ImageData ? {
          rr_type: XX.constructor.name,
          args: [Pf(XX.data, RX, CX, fX), XX.width, XX.height]
        } : Nf(XX, RX) || "object" == typeof XX ? {
          rr_type: XX.constructor.name,
          index: hf(XX, RX, CX)
        } : XX
      }
      var Gf = (XX, RX, CX, fX) => XX.map((XX => Pf(XX, RX, CX, fX))),
        Nf = (XX, RX) => {
          const CX = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((XX => "function" == typeof RX[XX]));
          return Boolean(CX.find((CX => XX instanceof RX[CX])))
        },
        ef = ["webgl", "webgl2"];

      function bf(XX) {
        return "nodeType" in XX
      }

      function Qf(XX, RX, CX, aX) {
        const nX = [];
        try {
          if (aX) {
            const aX = function(XX, RX, CX) {
              const aX = XX.GPUCanvasContext;
              if ((null == aX ? void 0 : aX.prototype) && "function" == typeof aX.prototype.configure) return JX(aX.prototype, "configure", (function(aX) {
                return function(nX) {
                  const AX = function(XX) {
                    const {
                      canvas: RX
                    } = XX;
                    return RX && "object" == typeof RX ? RX : null
                  }(this);
                  if (!AX || bf(AX) && QC(AX, RX, CX, !0)) return aX.call(this, nX);
                  bf(AX) && !("__context" in AX) && (AX.__context = "webgpu");
                  const oX = function(XX) {
                    const RX = XX.GPUTextureUsage;
                    return RX ? RX.COPY_SRC | RX.RENDER_ATTACHMENT : null
                  }(XX);
                  return aX.call(this, null !== oX && nX ? fX(fX({}, nX), {}, {
                    usage: "number" == typeof nX.usage ? nX.usage | oX : oX
                  }) : nX)
                }
              }))
            }(XX, RX, CX);
            aX && nX.push(aX)
          }
          const AX = JX(XX.HTMLCanvasElement.prototype, "getContext", (function(XX) {
            return function(fX) {
              const nX = function(XX) {
                return "experimental-webgl" === XX ? "webgl" : XX
              }(fX);
              for (var AX = arguments.length, oX = new Array(AX > 1 ? AX - 1 : 0), iX = 1; iX < AX; iX++) oX[iX - 1] = arguments[iX];
              if (!QC(this, RX, CX, !0) && ("__context" in this || (this.__context = nX), aX && ef.includes(nX)))
                if (oX[0] && "object" == typeof oX[0]) {
                  const XX = oX[0];
                  XX.preserveDrawingBuffer || (XX.preserveDrawingBuffer = !0)
                } else oX.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return XX.apply(this, [fX, ...oX])
            }
          }));
          nX.push(AX)
        } catch (XX) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          nX.forEach((XX => XX()))
        }
      }

      function Tf(XX, RX, CX, fX, aX, nX, AX) {
        const oX = [],
          iX = Object.getOwnPropertyNames(XX);
        for (const LX of iX)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(LX)) try {
            if ("function" != typeof XX[LX]) continue;
            const iX = JX(XX, LX, (function(XX) {
              return function() {
                for (var oX = arguments.length, iX = new Array(oX), cX = 0; cX < oX; cX++) iX[cX] = arguments[cX];
                const dX = XX.apply(this, iX);
                if (hf(dX, nX, this), this.canvas && "tagName" in this.canvas && !QC(this.canvas, fX, aX, !0)) {
                  let fX;
                  try {
                    fX = Gf(iX, nX, this, AX)
                  } catch (XX) {}
                  fX && CX(this.canvas, {
                    type: RX,
                    property: LX,
                    args: fX
                  })
                }
                return dX
              }
            }));
            oX.push(iX)
          } catch (nX) {
            const AX = hC(XX, LX, {
              set(XX) {
                this.canvas && "tagName" in this.canvas && !QC(this.canvas, fX, aX, !0) && CX(this.canvas, {
                  type: RX,
                  property: LX,
                  args: [XX],
                  setter: !0
                })
              }
            });
            oX.push(AX)
          }
        return oX
      }
      var uf = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        jf = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", uf], {
          type: "text/javascript;charset=utf-8"
        });

      function Sf(XX) {
        let RX;
        try {
          if (RX = jf && (self.URL || self.webkitURL).createObjectURL(jf), !RX) throw "";
          const CX = new Worker(RX, {
            name: null == XX ? void 0 : XX.name
          });
          return CX.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(RX)
          })), CX
        } catch (RX) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(uf), {
            name: null == XX ? void 0 : XX.name
          })
        }
      }
      var zf = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function Wf(XX) {
        for (var RX = arguments.length, CX = new Array(RX > 1 ? RX - 1 : 0), fX = 1; fX < RX; fX++) CX[fX - 1] = arguments[fX];
        console.warn(`[replay] canvas capture: ${XX}`, ...CX)
      }
      var Zf, Jf, pf, Bf = class {
          onFullSnapshot() {
            var XX;
            null === (XX = this.resetFrameDedup) || void 0 === XX || XX.call(this)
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
          constructor(XX) {
            aR(this, "pendingCanvasMutations", new Map), aR(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), aR(this, "mirror", void 0), aR(this, "mutationCb", void 0), aR(this, "resetObservers", void 0), aR(this, "frozen", !1), aR(this, "locked", !1), aR(this, "rafIdTimestamp", null), aR(this, "rafIdFlush", null), aR(this, "refCount", 0), aR(this, "torndown", !1), aR(this, "resetFrameDedup", null), aR(this, "processMutation", ((XX, RX) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(XX) || this.pendingCanvasMutations.set(XX, []), this.pendingCanvasMutations.get(XX).push(RX)
            }));
            const {
              sampling: RX = "all",
              win: CX,
              blockClass: fX,
              blockSelector: aX,
              recordCanvas: nX,
              dataURLOptions: AX,
              resolutionScale: oX,
              canvasMasking: iX
            } = XX;
            this.mutationCb = XX.mutationCb, this.mirror = XX.mirror, nX && "all" === RX && this.initCanvasMutationObserver(CX, fX, aX, AX), nX && "number" == typeof RX && this.initCanvasFPSObserver(RX, CX, fX, aX, {
              dataURLOptions: AX,
              resolutionScale: oX,
              canvasMasking: iX
            })
          }
          initCanvasFPSObserver(XX, RX, CX, fX, aX) {
            var AX = this;
            if (!("OffscreenCanvas" in RX)) return void Wf("disabled because this browser does not support OffscreenCanvas");
            const oX = "number" == typeof aX.resolutionScale && Number.isFinite(aX.resolutionScale) ? Math.min(1, Math.max(.1, aX.resolutionScale)) : 1,
              iX = Qf(RX, CX, fX, !0),
              LX = new Map;
            let cX;
            try {
              cX = new Sf
            } catch (XX) {
              return Wf(`disabled because the encode worker did not start. ${zf}`, XX), void iX()
            }
            let hX = !1;
            cX.onerror = XX => {
              var RX;
              hX = !0, Wf(`stopped because the encode worker failed. ${zf}`, XX), cancelAnimationFrame(eX), null === (RX = cX.terminate) || void 0 === RX || RX.call(cX), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              cX.postMessage({
                resetFrameDedup: !0
              })
            }, cX.onmessage = XX => {
              const {
                id: RX
              } = XX.data;
              if (LX.set(RX, !1), !("base64" in XX.data)) return;
              const {
                base64: CX,
                type: fX,
                displayWidth: aX,
                displayHeight: nX
              } = XX.data;
              this.mutationCb({
                id: RX,
                type: dX["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, aX, nX]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: CX
                      }],
                      type: fX
                    }]
                  }, 0, 0, aX, nX]
                }],
                displayWidth: aX,
                displayHeight: nX
              })
            };
            let PX = !1,
              GX = !1;
            const NX = 1e3 / XX;
            let eX, bX = 0;
            const QX = XX => {
              var iX;
              hX || (bX && NX > XX - bX || (bX = XX, (() => {
                const XX = [],
                  aX = RX => {
                    try {
                      RX.querySelectorAll("canvas").forEach((RX => {
                        QC(RX, CX, fX, !0) || XX.push(RX)
                      })), RX.querySelectorAll("*").forEach((XX => {
                        XX.shadowRoot && aX(XX.shadowRoot)
                      }))
                    } catch (XX) {}
                  };
                return aX(RX.document), XX
              })().forEach((iX = nX((function*(XX) {
                const RX = AX.mirror.getId(XX);
                if (-1 !== RX && !LX.get(RX) && 0 !== XX.width && 0 !== XX.height) {
                  LX.set(RX, !0);
                  try {
                    if (["webgl", "webgl2"].includes(XX.__context)) {
                      var CX, fX;
                      const aX = XX.getContext(XX.__context);
                      if (null == aX || null === (CX = aX.isContextLost) || void 0 === CX ? void 0 : CX.call(aX)) return void LX.set(RX, !1);
                      !1 === (null == aX || null === (fX = aX.getContextAttributes()) || void 0 === fX ? void 0 : fX.preserveDrawingBuffer) && aX.clear(aX.COLOR_BUFFER_BIT)
                    }
                    const nX = XX.clientWidth || XX.width,
                      AX = XX.clientHeight || XX.height,
                      iX = Math.max(1, Math.round(nX * oX)),
                      dX = Math.max(1, Math.round(AX * oX)),
                      hX = function(XX, RX, CX, fX, aX, nX) {
                        if (!XX || "function" != typeof XX.regionsFn) return;
                        let AX;
                        try {
                          AX = XX.regionsFn(RX)
                        } catch (XX) {
                          return Cf
                        }
                        if (void 0 === AX) return;
                        if (!Array.isArray(AX) || !AX.every(ff)) return Cf;
                        const oX = CX / aX,
                          iX = fX / nX;
                        return AX.filter((XX => XX.width > 0 && XX.height > 0)).map((XX => {
                          const RX = Math.floor(XX.x * oX),
                            CX = Math.floor(XX.y * iX);
                          return {
                            x: RX,
                            y: CX,
                            width: Math.ceil((XX.x + XX.width) * oX) - RX,
                            height: Math.ceil((XX.y + XX.height) * iX) - CX
                          }
                        }))
                      }(aX.canvasMasking, XX, iX, dX, nX, AX);
                    if ("skip-frame" === hX) return PX || (PX = !0, Wf("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void LX.set(RX, !1);
                    const GX = yield createImageBitmap(XX, 1 > oX ? {
                      resizeWidth: iX,
                      resizeHeight: dX,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: iX,
                      resizeHeight: dX
                    });
                    cX.postMessage({
                      id: RX,
                      bitmap: GX,
                      width: iX,
                      height: dX,
                      displayWidth: nX,
                      displayHeight: AX,
                      dataURLOptions: aX.dataURLOptions,
                      maskRegions: hX
                    }, [GX])
                  } catch (XX) {
                    GX || (GX = !0, Wf("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", XX)), LX.set(RX, !1)
                  }
                }
              })), function(XX) {
                return iX.apply(this, arguments)
              }))), eX = requestAnimationFrame(QX))
            };
            eX = requestAnimationFrame(QX), this.resetObservers = () => {
              var XX;
              iX(), cancelAnimationFrame(eX), null === (XX = cX.terminate) || void 0 === XX || XX.call(cX), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(XX, RX, CX, fX) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const aX = Qf(XX, RX, CX, !1),
              nX = function(XX, RX, CX, fX, aX) {
                const nX = [],
                  AX = Object.getOwnPropertyNames(RX.CanvasRenderingContext2D.prototype);
                for (const oX of AX) try {
                  if ("function" != typeof RX.CanvasRenderingContext2D.prototype[oX]) continue;
                  const AX = JX(RX.CanvasRenderingContext2D.prototype, oX, (function(nX) {
                    return function() {
                      for (var AX = arguments.length, iX = new Array(AX), LX = 0; LX < AX; LX++) iX[LX] = arguments[LX];
                      return QC(this.canvas, CX, fX, !0) || setTimeout((() => {
                        let CX;
                        try {
                          CX = Gf(iX, RX, this, aX)
                        } catch (XX) {
                          return
                        }
                        XX(this.canvas, {
                          type: dX["2D"],
                          property: oX,
                          args: CX
                        })
                      }), 0), nX.apply(this, iX)
                    }
                  }));
                  nX.push(AX)
                } catch (aX) {
                  const AX = hC(RX.CanvasRenderingContext2D.prototype, oX, {
                    set(RX) {
                      QC(this.canvas, CX, fX, !0) || XX(this.canvas, {
                        type: dX["2D"],
                        property: oX,
                        args: [RX],
                        setter: !0
                      })
                    }
                  });
                  nX.push(AX)
                }
                return () => {
                  nX.forEach((XX => XX()))
                }
              }(this.processMutation.bind(this), XX, RX, CX, fX),
              AX = function(XX, RX, CX, fX, aX) {
                const nX = [];
                return void 0 !== RX.WebGLRenderingContext && nX.push(...Tf(RX.WebGLRenderingContext.prototype, dX.WebGL, XX, CX, fX, RX, aX)), void 0 !== RX.WebGL2RenderingContext && nX.push(...Tf(RX.WebGL2RenderingContext.prototype, dX.WebGL2, XX, CX, fX, RX, aX)), () => {
                  nX.forEach((XX => XX()))
                }
              }(this.processMutation.bind(this), XX, RX, CX, fX);
            this.resetObservers = () => {
              aX(), nX(), AX()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const XX = RX => {
              this.rafStamps.latestId = RX, this.rafIdTimestamp = requestAnimationFrame(XX)
            };
            this.rafIdTimestamp = requestAnimationFrame(XX)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((XX, RX) => {
              const CX = this.mirror.getId(RX);
              this.flushPendingCanvasMutationFor(RX, CX)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(XX, RX) {
            if (this.frozen || this.locked) return;
            const CX = this.pendingCanvasMutations.get(XX);
            if (!CX || -1 === RX) return;
            const fX = CX.map((XX => function(XX, RX) {
                if (null == XX) return {};
                var CX, fX, aX = function(XX, RX) {
                  if (null == XX) return {};
                  var CX = {};
                  for (var fX in XX)
                    if ({}.hasOwnProperty.call(XX, fX)) {
                      if (RX.includes(fX)) continue;
                      CX[fX] = XX[fX]
                    } return CX
                }(XX, RX);
                if (Object.getOwnPropertySymbols) {
                  var nX = Object.getOwnPropertySymbols(XX);
                  for (fX = 0; nX.length > fX; fX++) RX.includes(CX = nX[fX]) || {}.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
                }
                return aX
              }(XX, AX))),
              {
                type: aX
              } = CX[0];
            this.mutationCb({
              id: RX,
              type: aX,
              commands: fX
            }), this.pendingCanvasMutations.delete(XX)
          }
        },
        Vf = class {
          constructor(XX) {
            var RX;
            aR(this, "trackedLinkElements", new WeakSet), aR(this, "pendingDeferredSheets", new Set), aR(this, "mutationCb", void 0), aR(this, "adoptedStyleSheetCb", void 0), aR(this, "maskAllElementAttributes", void 0), aR(this, "maskAttributeFn", void 0), aR(this, "styleMirror", new ZC), this.mutationCb = XX.mutationCb, this.adoptedStyleSheetCb = XX.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (RX = XX.maskAllElementAttributes) && void 0 !== RX && RX, this.maskAttributeFn = XX.maskAttributeFn
          }
          attachLinkElement(XX, RX) {
            "_cssText" in RX.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: RX.id,
                attributes: RX.attributes
              }]
            }), this.trackLinkElement(XX)
          }
          beginDeferredLinkInlining(XX, RX) {
            if (-1 === RX || !XX.isConnected) return null;
            let CX = null,
              fX = null;
            try {
              fX = XX.sheet, fX && (CX = function(XX) {
                const RX = [];
                let CX = !1,
                  fX = null;
                const aX = new Map;

                function nX(XX) {
                  const aX = RX.pop();
                  if ("group" === aX.kind) {
                    if (null === XX) {
                      for (; RX.length > 0 && "group" === RX[RX.length - 1].kind;) RX.pop();
                      return void nX(null)
                    }
                    const CX = RX[RX.length - 1];
                    return CX.parts.push(XX), void(CX.index += 1)
                  }
                  if (!aX.importRule) return CX = !0, void(fX = XX);
                  AX(RX[RX.length - 1], aX.importRule, XX)
                }

                function AX(XX, RX, CX) {
                  try {
                    let aX;
                    try {
                      aX = CX || LR(RX)
                    } catch (XX) {
                      aX = RX.cssText
                    }
                    try {
                      var fX;
                      aX && (null === (fX = RX.styleSheet) || void 0 === fX ? void 0 : fX.href) && (aX = VR(aX, RX.styleSheet.href))
                    } catch (XX) {}
                    aX && XX.parts.push(aX), XX.index += 1
                  } catch (XX) {
                    nX(null)
                  }
                }

                function oX(XX) {
                  const CX = XX.rules[XX.index];
                  if ("sheet" === XX.kind && GR(CX)) {
                    const fX = aX.get(CX);
                    return null === fX ? (XX.parts.push(CX.cssText), void(XX.index += 1)) : fX ? void RX.push({
                      kind: "sheet",
                      sheet: fX.sheet,
                      rules: fX.rules,
                      sheetHref: fX.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: CX
                    }) : void AX(XX, CX, null)
                  }
                  if (function(XX, CX) {
                      try {
                        const fX = function(XX) {
                          const RX = XX;
                          if (!RX.cssRules || 0 === RX.cssRules.length) return null;
                          if (RX.media && "string" == typeof RX.media.mediaText) return `@media ${RX.media.mediaText} {`;
                          if (NR(XX)) {
                            if ("number" == typeof RX.type && 1 !== RX.type) return null;
                            const CX = RX.style ? RX.style.cssText : "";
                            return `${XX.selectorText} {${CX?" "+CX:""}`
                          }
                          if ("containerName" in RX) return "string" != typeof RX.containerQuery || RX.containerName && !eR.test(RX.containerName) ? null : `@container ${RX.containerName?`${RX.containerName} `:""}${RX.containerQuery} {`;
                          if ("string" == typeof RX.conditionText) {
                            let fX = "";
                            try {
                              var CX;
                              fX = (null === (CX = XX.constructor) || void 0 === CX ? void 0 : CX.name) || ""
                            } catch (XX) {
                              return null
                            }
                            return "" === fX || "Object" === fX || "CSSSupportsRule" === fX ? `@supports ${RX.conditionText} {` : null
                          }
                          return "string" == typeof RX.name ? "keyText" in RX.cssRules[0] ? eR.test(RX.name) ? `@keyframes ${RX.name} {` : null : "" === RX.name ? "@layer {" : bR.test(RX.name) ? `@layer ${RX.name} {` : null : null
                        }(XX);
                        if (null === fX) return !1;
                        const aX = CX.sheetHref;
                        return RX.push({
                          kind: "group",
                          rules: Array.from(XX.cssRules),
                          sheetHref: aX,
                          index: 0,
                          parts: [],
                          prelude: aX ? VR(fX, aX) : fX,
                          fixColons: "sheet" === CX.kind && NR(XX) && XX.selectorText.includes(":")
                        }), !0
                      } catch (XX) {
                        return !1
                      }
                    }(CX, XX)) return;
                  let fX = CX.cssText;
                  "sheet" === XX.kind && NR(CX) && CX.selectorText.includes(":") && (fX = PR(fX)), XX.parts.push(XX.sheetHref ? VR(fX, XX.sheetHref) : fX), XX.index += 1
                }
                return function(XX) {
                  try {
                    const CX = XX.rules || XX.cssRules;
                    if (!CX) return !1;
                    gX(CX);
                    let fX = XX.href;
                    !fX && XX.ownerNode && (fX = XX.ownerNode.baseURI);
                    const nX = Array.from(CX);
                    return RX.push({
                        kind: "sheet",
                        sheet: XX,
                        rules: nX,
                        sheetHref: fX,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(XX, RX) {
                        const CX = [{
                          sheet: RX,
                          rules: XX,
                          index: 0
                        }];
                        for (; CX.length > 0;) {
                          const RX = CX[CX.length - 1];
                          if (RX.index >= RX.rules.length) {
                            CX.pop();
                            continue
                          }
                          const fX = RX.rules[RX.index];
                          if (RX.index += 1, !GR(fX) || aX.has(fX)) continue;
                          let nX = null;
                          try {
                            nX = fX.styleSheet
                          } catch (XX) {
                            aX.set(fX, null);
                            continue
                          }
                          if (nX && !CX.some((XX => XX.sheet === nX))) try {
                            const XX = nX.rules || nX.cssRules;
                            if (!XX) continue;
                            gX(XX);
                            let RX = nX.href;
                            !RX && nX.ownerNode && (RX = nX.ownerNode.baseURI);
                            const AX = Array.from(XX);
                            aX.set(fX, {
                              sheet: nX,
                              rules: AX,
                              sheetHref: RX
                            }), CX.push({
                              sheet: nX,
                              rules: AX,
                              index: 0
                            })
                          } catch (XX) {}
                        }
                      }(nX, XX), !0
                  } catch (XX) {
                    return !1
                  }
                }(XX) || (CX = !0), {
                  advance(XX) {
                    if (CX) return !0;
                    const aX = BX();
                    let AX = XX > 0 ? XX : 1;
                    try {
                      for (; !CX && AX > 0;) {
                        const CX = RX[RX.length - 1];
                        if (CX.index >= CX.rules.length) {
                          let RX = null;
                          try {
                            if ("group" === CX.kind) {
                              const XX = CX.prelude + CX.parts.join("") + "}";
                              RX = CX.fixColons ? PR(XX) : XX
                            } else RX = iR(CX.parts.join(""))
                          } catch (XX) {}
                          nX(RX)
                        } else {
                          AX -= 1;
                          try {
                            oX(CX)
                          } catch (XX) {
                            nX(null)
                          }
                        }
                      }
                    } catch (XX) {
                      CX = !0, fX = null
                    } finally {
                      tX(BX() - aX)
                    }
                    return CX
                  },
                  text: () => CX ? fX : null,
                  remainingRules() {
                    if (CX) return 0;
                    let XX = 0;
                    for (const CX of RX) XX += CX.rules.length - CX.index;
                    return XX
                  }
                }
              }(fX))
            } catch (XX) {}
            if (!CX || !fX) return RR(), null;
            const aX = CX;
            let nX = !1;
            const AX = {
              sheet: fX,
              invalidate() {
                nX = !0
              }
            };
            this.pendingDeferredSheets.add(AX);
            let oX = !1;
            return {
              advance: CX => {
                if (oX) return !0;
                const iX = BX(),
                  LX = FX();
                let cX = !0;
                try {
                  if (nX) return oX = !0, RR(), !0;
                  if (!aX.advance(CX)) return cX = !1, !1;
                  oX = !0;
                  const AX = aX.text();
                  if (!XX.isConnected) return !0;
                  let iX = null;
                  try {
                    iX = XX.sheet
                  } catch (XX) {}
                  return iX !== fX ? (RR(), !0) : AX ? (this.emitCssTextMutation(XX, RX, AX), !0) : (RR(), !0)
                } finally {
                  cX && this.pendingDeferredSheets.delete(AX), xX(dX = BX() - iX, null != (hX = LX) ? hX : VX) || (wX.totalMs += dX, dX > wX.slowestSliceMs && (wX.slowestSliceMs = dX))
                }
                var dX, hX
              },
              remainingRules: () => aX.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(AX)
              }
            }
          }
          onCssomSheetMutation(XX) {
            if (XX && 0 !== this.pendingDeferredSheets.size)
              for (const RX of this.pendingDeferredSheets) RX.sheet === XX && (this.pendingDeferredSheets.delete(RX), RX.invalidate())
          }
          inlineDeferredLinkElement(XX, RX) {
            var CX;
            null === (CX = this.beginDeferredLinkInlining(XX, RX)) || void 0 === CX || CX.advance(1 / 0)
          }
          emitCssTextMutation(XX, RX, CX) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: RX,
                attributes: {
                  _cssText: SR({
                    element: XX,
                    name: "_cssText",
                    value: CX,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(XX) {
            this.trackedLinkElements.has(XX) || (this.trackedLinkElements.add(XX), this.trackStylesheetInLinkElement(XX))
          }
          adoptStyleSheets(XX, RX) {
            if (0 === XX.length) return;
            const CX = {
                id: RX,
                styleIds: []
              },
              fX = [];
            for (const aX of XX) {
              let XX;
              if (this.styleMirror.has(aX)) XX = this.styleMirror.getId(aX);
              else {
                const RX = this.styleMirror.add(aX);
                XX = RX;
                const CX = BX();
                try {
                  EX((() => {
                    try {
                      const XX = aX.rules || aX.cssRules;
                      XX && gX(XX)
                    } catch (XX) {}
                    fX.push({
                      styleId: RX,
                      rules: Array.from(aX.rules || CSSRule, ((XX, RX) => ({
                        rule: hR(XX, aX.href),
                        index: RX
                      })))
                    })
                  }))
                } finally {
                  tX(BX() - CX)
                }
              }
              CX.styleIds.push(XX)
            }
            fX.length > 0 && (CX.styles = fX), this.adoptedStyleSheetCb(CX)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), ER.forEach((XX => XX.abort())), ER.clear()
          }
          trackStylesheetInLinkElement(XX) {}
        },
        Mf = class {
          constructor() {
            aR(this, "nodeMap", new WeakMap), aR(this, "active", !1)
          }
          inOtherBuffer(XX, RX) {
            const CX = this.nodeMap.get(XX);
            return CX && Array.from(CX).some((XX => XX !== RX))
          }
          add(XX, RX) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(XX, (this.nodeMap.get(XX) || new Set).add(RX))
          }
          destroy() {}
        },
        Uf = !1;
      try {
        if (2 !== Array.from([1], (XX => 2 * XX))[0]) {
          var Ff;
          const XX = document.createElement("iframe");
          document.body.appendChild(XX), Array.from = (null === (Ff = XX.contentWindow) || void 0 === Ff ? void 0 : Ff.Array.from) || Array.from, document.body.removeChild(XX)
        }
      } catch (XX) {
        console.debug("Unable to override Array.from", XX)
      }
      var xf = new QR,
        yf = new Set([iX.Mutation, iX.MediaInteraction, iX.StyleSheetRule, iX.CanvasMutation, iX.Font, iX.Log, iX.StyleDeclaration, iX.AdoptedStyleSheet]);

      function kf(XX) {
        const RX = window;
        if ("function" == typeof RX.requestIdleCallback) {
          const CX = RX.requestIdleCallback(XX, {
            timeout: 2e3
          });
          return {
            cancel() {
              var XX;
              return null === (XX = RX.cancelIdleCallback) || void 0 === XX ? void 0 : XX.call(RX, CX)
            }
          }
        }
        const CX = setTimeout(XX, 250);
        return {
          cancel: () => clearTimeout(CX)
        }
      }

      function mf() {
        let XX, RX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          CX = !1,
          aX = !1;
        const {
          emit: nX,
          checkoutEveryNms: AX,
          checkoutEveryNth: LX,
          blockClass: cX = "rr-block",
          blockSelector: dX = null,
          ignoreClass: hX = "rr-ignore",
          ignoreSelector: PX = null,
          maskTextClass: GX = "rr-mask",
          maskTextSelector: NX = null,
          inlineStylesheet: eX = !0,
          inlineStylesheetBudgetRules: bX,
          maskAllInputs: QX,
          maskInputOptions: TX,
          slimDOMOptions: uX,
          maskInputFn: jX,
          maskTextFn: SX,
          maskAllElementAttributes: zX = !1,
          maskAttributeFn: WX,
          hooks: ZX,
          packFn: JX,
          sampling: BX = {},
          dataURLOptions: VX = {},
          canvasResolutionScale: MX,
          canvasMasking: FX,
          mousemoveWait: xX,
          recordDOM: yX = !0,
          recordCanvas: kX = !1,
          recordCrossOriginIframes: mX = !1,
          recordAfter: vX = ("DOMContentLoaded" === RX.recordAfter ? RX.recordAfter : "load"),
          userTriggeredOnInput: KX = !1,
          collectFonts: qX = !1,
          inlineImages: lX = !1,
          plugins: YX,
          keepIframeSrcFn: DX = () => !1,
          ignoreCSSAttributes: IX = new Set([]),
          attributeFilter: wX,
          errorHandler: OX
        } = RX;
        ! function(XX) {
          VC = XX
        }(OX);
        const gX = fX({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, VX),
          EX = !mX || window.parent === window;
        let tX = !1;
        if (!EX) try {
          window.parent.document && (tX = !1)
        } catch (RX) {
          tX = !0
        }
        if (EX && !nX) throw new Error("emit function is required");
        if (!EX && !tX) return () => {};
        void 0 !== xX && void 0 === BX.mousemove && (BX.mousemove = xX), xf.reset();
        const rX = !0 === QX ? {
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
          } : void 0 !== TX ? TX : {
            password: !0
          },
          RR = fC(void 0 !== uX && uX);
        let fR;
        ! function() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in XX && !XX.NodeList.prototype.forEach && (XX.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in XX && !XX.DOMTokenList.prototype.forEach && (XX.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let aR = 0;
        const nR = new Map;
        let AR, oR;
        const iR = XX => {
          for (const RX of YX || []) RX.eventProcessor && (XX = RX.eventProcessor(XX));
          return JX && !tX && (XX = JX(XX)), XX
        };
        Zf = (XX, RX) => {
          var CX;
          const fX = XX;
          if (fX.timestamp = PC(), !(null === (CX = vC[0]) || void 0 === CX ? void 0 : CX.isFrozen()) || fX.type === oX.FullSnapshot || fX.type === oX.IncrementalSnapshot && yf.has(fX.data.source) || vC.forEach((XX => XX.unfreeze())), EX) null == nX || nX(iR(fX), RX);
          else if (tX) {
            const XX = {
              type: "rrweb",
              event: iR(fX),
              origin: window.location.origin,
              isCheckout: RX
            };
            window.parent.postMessage(XX, "*")
          }
          if (fX.type === oX.FullSnapshot) fR = fX, aR = 0;
          else if (fX.type === oX.IncrementalSnapshot) {
            if (fX.data.source === iX.Mutation && fX.data.isAttachIframe) return;
            aR++, (LX && aR >= LX || AX && fX.timestamp - fR.timestamp > AX) && Jf(!0)
          }
        };
        const LR = XX => {
            if (XX.removes && XX.removes.length > 0) {
              const RX = XX.adds.length > 0 ? new Set(XX.adds.map((XX => XX.node.id))) : null,
                CX = new Set;
              if (XX.adds.length > 0)
                for (const fX of XX.adds) {
                  const XX = xf.CfX(fX.node.id);
                  XX && "IFRAME" === XX.nodeName && CX.add(XX)
                }
              XX.removes.forEach((XX => {
                let {
                  id: fX
                } = XX;
                if (RX && RX.has(fX)) return;
                const aX = PR.getIframeElementById(fX);
                aX && CX.has(aX) ? PR.forgetIframeId(fX) : (null == AR || AR(fX), PR.removeIframeById(fX))
              })), null == oR || oR(), PR.cleanupDetachedIframes()
            }
            Zf({
              type: oX.IncrementalSnapshot,
              data: fX({
                source: iX.Mutation
              }, XX)
            })
          },
          cR = XX => Zf({
            type: oX.IncrementalSnapshot,
            data: fX({
              source: iX.Scroll
            }, XX)
          }),
          dR = XX => Zf({
            type: oX.IncrementalSnapshot,
            data: fX({
              source: iX.CanvasMutation
            }, XX)
          }),
          hR = new Vf({
            mutationCb: LR,
            adoptedStyleSheetCb: XX => Zf({
              type: oX.IncrementalSnapshot,
              data: fX({
                source: iX.AdoptedStyleSheet
              }, XX)
            }),
            maskAllElementAttributes: zX,
            maskAttributeFn: WX
          }),
          PR = new Xf({
            mirror: xf,
            mutationCb: LR,
            stylesheetManager: hR,
            recordCrossOriginIframes: mX,
            wrappedEmit: Zf
          });
        for (const fX of YX || []) fX.getMirror && fX.getMirror({
          nodeMirror: xf,
          crossOriginIframeMirror: PR.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: PR.crossOriginIframeStyleMirror
        });
        const GR = new Mf,
          NR = null == FX ? void 0 : FX.configured;
        pf = new Bf({
          recordCanvas: kX,
          mutationCb: dR,
          win: window,
          blockClass: cX,
          blockSelector: dX,
          mirror: xf,
          sampling: BX.canvas,
          dataURLOptions: gX,
          resolutionScale: MX,
          canvasMasking: FX
        });
        const eR = new Rf({
          mutationCb: LR,
          scrollCb: cR,
          bypassOptions: {
            blockClass: cX,
            blockSelector: dX,
            maskTextClass: GX,
            maskTextSelector: NX,
            inlineStylesheet: eX,
            maskInputOptions: rX,
            dataURLOptions: gX,
            maskTextFn: SX,
            maskInputFn: jX,
            maskAllElementAttributes: zX,
            maskAttributeFn: WX,
            recordCanvas: kX,
            canvasMaskingConfigured: NR,
            inlineImages: lX,
            sampling: BX,
            slimDOMOptions: RR,
            iframeManager: PR,
            stylesheetManager: hR,
            canvasManager: pf,
            keepIframeSrcFn: DX,
            processedNodeManager: GR,
            attributeFilter: wX
          },
          mirror: xf
        });
        Jf = function() {
          let RX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (yX) {
            HX(bX);
            try {
              if (Zf({
                  type: oX.Meta,
                  data: {
                    href: window.location.href,
                    width: eC(),
                    height: NC()
                  }
                }, RX), CX) return;
              null == XX || XX.cancel(), XX = void 0, hR.reset(), eR.init(), vC.forEach((XX => XX.lock()));
              let fX = null,
                aX = [];
              try {
                fX = function(XX, RX) {
                  const {
                    mirror: CX = new QR,
                    blockClass: fX = "rr-block",
                    blockSelector: aX = null,
                    maskTextClass: nX = "rr-mask",
                    maskTextSelector: AX = null,
                    inlineStylesheet: oX = !0,
                    inlineImages: iX = !1,
                    recordCanvas: LX = !1,
                    canvasMaskingConfigured: cX,
                    maskAllInputs: dX = !1,
                    maskTextFn: hX,
                    maskInputFn: PX,
                    maskAllElementAttributes: GX = !1,
                    maskAttributeFn: NX,
                    slimDOM: eX = !1,
                    dataURLOptions: bX,
                    preserveWhiteSpace: QX,
                    onSerialize: TX,
                    onIframeLoad: uX,
                    iframeLoadTimeout: jX,
                    onIframeListenerRegistered: SX,
                    onStylesheetLoad: zX,
                    stylesheetLoadTimeout: WX,
                    keepIframeSrcFn: ZX = () => !1,
                    maxDepth: JX,
                    inlineStylesheetBudgetRules: pX
                  } = RX || {}, BX = !0 === dX ? {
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
                  } : !1 === dX ? {
                    password: !0
                  } : dX, VX = fC(eX);
                  HX(pX);
                  try {
                    return CC(XX, {
                      doc: XX,
                      mirror: CX,
                      blockClass: fX,
                      blockSelector: aX,
                      maskTextClass: nX,
                      maskTextSelector: AX,
                      skipChild: !1,
                      inlineStylesheet: oX,
                      maskInputOptions: BX,
                      maskTextFn: hX,
                      maskInputFn: PX,
                      maskAllElementAttributes: GX,
                      maskAttributeFn: NX,
                      slimDOMOptions: VX,
                      dataURLOptions: bX,
                      inlineImages: iX,
                      recordCanvas: LX,
                      canvasMaskingConfigured: cX,
                      preserveWhiteSpace: QX,
                      onSerialize: TX,
                      onIframeLoad: uX,
                      iframeLoadTimeout: jX,
                      onIframeListenerRegistered: SX,
                      onStylesheetLoad: zX,
                      stylesheetLoadTimeout: WX,
                      keepIframeSrcFn: ZX,
                      newlyAddedElement: !1,
                      maxDepth: JX
                    })
                  } finally {
                    sX()
                  }
                }(document, {
                  mirror: xf,
                  blockClass: cX,
                  blockSelector: dX,
                  maskTextClass: GX,
                  maskTextSelector: NX,
                  inlineStylesheet: eX,
                  maskAllInputs: rX,
                  inlineStylesheetBudgetRules: bX,
                  maskTextFn: SX,
                  maskInputFn: jX,
                  maskAllElementAttributes: zX,
                  maskAttributeFn: WX,
                  slimDOM: RR,
                  dataURLOptions: gX,
                  recordCanvas: kX,
                  canvasMaskingConfigured: NR,
                  inlineImages: lX,
                  onSerialize(XX) {
                    SC(XX, xf) && PR.addIframe(XX), zC(XX, xf) && hR.trackLinkElement(XX), WC(XX) && eR.addShadowRoot(pX.shadowRoot(XX), document)
                  },
                  onIframeLoad(XX, RX) {
                    PR.attachIframe(XX, RX), eR.observeAttachShadow(XX)
                  },
                  onIframeListenerRegistered(XX, RX) {
                    PR.registerLoadListenerDisposer(XX, RX)
                  },
                  onStylesheetLoad(XX, RX) {
                    hR.attachLinkElement(XX, RX)
                  },
                  keepIframeSrcFn: DX
                })
              } finally {
                aX = XR()
              }
              if (CX) return;
              if (!fX) return console.warn("Failed to snapshot the document");
              if (Zf({
                  type: oX.FullSnapshot,
                  data: {
                    node: fX,
                    initialOffset: GC(window)
                  }
                }, RX), CX) return;
              if (vC.forEach((XX => XX.unlock())), pf.onFullSnapshot(), aX.length) {
                const RX = function(XX, RX, CX) {
                  let fX = !1,
                    aX = null,
                    nX = 0,
                    AX = null;
                  const oX = () => null !== AX || XX.length > nX,
                    iX = () => {
                      const CX = XX[nX];
                      XX[nX] = null, nX += 1, CX && oC((() => {
                        AX = RX.beginDeferredLinkInlining(CX, xf.getId(CX))
                      }))
                    },
                    LX = () => {
                      if (!AX) return;
                      const XX = AX;
                      let RX = !0;
                      oC((() => {
                        RX = XX.advance(200)
                      })), RX && (AX = null)
                    },
                    cX = XX => {
                      if (aX = null, fX) return;
                      let RX = 0;
                      do {
                        try {
                          AX || iX(), LX()
                        } catch (XX) {
                          null == AX || AX.discard(), AX = null, CR(1)
                        }
                        RX += 1
                      } while (!fX && oX() && (XX ? !XX.didTimeout && XX.timeRemaining() > 5 : 10 > RX));
                      fX || (oX() ? aX = kf(cX) : CX())
                    };
                  return aX = kf(cX), {
                    cancel() {
                      fX = !0, null == AX || AX.discard(), AX = null, null == aX || aX.cancel(), aX = null
                    },
                    flush() {
                      if (fX) return;
                      fX = !0, null == aX || aX.cancel(), aX = null;
                      let RX = 0,
                        cX = 0;
                      for (; oX() && 50 > RX;) {
                        AX || iX();
                        const CX = AX;
                        if (CX)
                          if (Math.floor(CX.remainingRules() / 200) + 1 > 50 - RX) CX.discard(), AX = null, cX += 1;
                          else {
                            try {
                              LX()
                            } catch (XX) {
                              null == AX || AX.discard(), AX = null, cX += 1
                            }
                            RX += 1
                          }
                      }
                      if (oX() || cX > 0) {
                        let RX = cX + (null !== AX ? 1 : 0);
                        for (let CX = nX; XX.length > CX; CX++) null !== XX[CX] && (RX += 1);
                        CR(RX), null == AX || AX.discard(), AX = null
                      }
                      CX()
                    }
                  }
                }(aX, hR, (() => {
                  XX === RX && (XX = void 0)
                }));
                XX = RX
              }
              mX && PR.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && hR.adoptStyleSheets(document.adoptedStyleSheets, xf.getId(document))
            } finally {
              sX()
            }
          }
        };
        try {
          const RX = [];
          RX.push(nC("pagehide", (() => {
            try {
              null == XX || XX.flush()
            } catch (RX) {}
            XX = void 0
          }), window));
          for (const XX of ["visibilitychange", "freeze", "resume"]) RX.push(nC(XX, UX, document));
          AR = XX => {
            const CX = nR.get(XX);
            CX && (CX.forEach((XX => {
              oC(XX);
              const CX = RX.indexOf(XX); - 1 !== CX && RX.splice(CX, 1)
            })), nR.delete(XX))
          }, oR = () => {
            for (const [RX] of nR) {
              const CX = xf.CfX(RX);
              if (CX) try {
                CX.contentDocument && CX.contentDocument.defaultView || null == AR || AR(RX)
              } catch (XX) {
                null == AR || AR(RX)
              } else null == AR || AR(RX)
            }
          };
          const nX = XX => {
            var RX;
            return mC(gC)({
              mutationCb: LR,
              mousemoveCb: (XX, RX) => Zf({
                type: oX.IncrementalSnapshot,
                data: {
                  source: RX,
                  positions: XX
                }
              }),
              mouseInteractionCb: XX => Zf({
                type: oX.IncrementalSnapshot,
                data: fX({
                  source: iX.MouseInteraction
                }, XX)
              }),
              scrollCb: cR,
              viewportResizeCb: XX => Zf({
                type: oX.IncrementalSnapshot,
                data: fX({
                  source: iX.ViewportResize
                }, XX)
              }),
              inputCb: XX => Zf({
                type: oX.IncrementalSnapshot,
                data: fX({
                  source: iX.Input
                }, XX)
              }),
              mediaInteractionCb: XX => Zf({
                type: oX.IncrementalSnapshot,
                data: fX({
                  source: iX.MediaInteraction
                }, XX)
              }),
              styleSheetRuleCb: XX => Zf({
                type: oX.IncrementalSnapshot,
                data: fX({
                  source: iX.StyleSheetRule
                }, XX)
              }),
              styleDeclarationCb: XX => Zf({
                type: oX.IncrementalSnapshot,
                data: fX({
                  source: iX.StyleDeclaration
                }, XX)
              }),
              canvasMutationCb: dR,
              fontCb: XX => Zf({
                type: oX.IncrementalSnapshot,
                data: fX({
                  source: iX.Font
                }, XX)
              }),
              selectionCb(XX) {
                Zf({
                  type: oX.IncrementalSnapshot,
                  data: fX({
                    source: iX.Selection
                  }, XX)
                })
              },
              customElementCb(XX) {
                Zf({
                  type: oX.IncrementalSnapshot,
                  data: fX({
                    source: iX.CustomElement
                  }, XX)
                })
              },
              blockClass: cX,
              ignoreClass: hX,
              ignoreSelector: PX,
              maskTextClass: GX,
              maskTextSelector: NX,
              maskInputOptions: rX,
              inlineStylesheet: eX,
              sampling: BX,
              recordDOM: yX,
              recordCanvas: kX,
              canvasMaskingConfigured: NR,
              inlineImages: lX,
              userTriggeredOnInput: KX,
              collectFonts: qX,
              doc: XX,
              maskInputFn: jX,
              maskTextFn: SX,
              maskAllElementAttributes: zX,
              maskAttributeFn: WX,
              keepIframeSrcFn: DX,
              blockSelector: dX,
              slimDOMOptions: RR,
              dataURLOptions: gX,
              mirror: xf,
              iframeManager: PR,
              stylesheetManager: hR,
              shadowDomManager: eR,
              processedNodeManager: GR,
              canvasManager: pf,
              ignoreCSSAttributes: IX,
              attributeFilter: wX,
              plugins: (null == YX || null === (RX = YX.filter((XX => XX.observer))) || void 0 === RX ? void 0 : RX.map((XX => ({
                name: XX.name,
                observer: XX.observer,
                options: XX.options,
                callback: RX => Zf({
                  type: oX.Plugin,
                  data: {
                    plugin: XX.name,
                    payload: RX
                  }
                })
              })))) || []
            }, ZX)
          };
          PR.addLoadListener((XX => {
            try {
              const CX = xf.getId(XX),
                fX = nX(XX.contentDocument);
              if ("function" == typeof fX && (RX.push(fX), -1 !== CX)) {
                let XX = nR.get(CX);
                XX || (XX = new Set, nR.set(CX, XX)), XX.add(fX)
              }
            } catch (RX) {
              console.warn(RX)
            }
          })), PR.addPageHideListener((XX => {
            const RX = xf.getId(XX);
            null == AR || AR(RX), YC(XX)
          }));
          let AX = -1;
          const LX = XX => Zf({
              type: oX.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: XX
              }
            }),
            bX = () => {
              var XX, RX, CX, fX;
              const aX = document,
                nX = null !== (XX = null !== (RX = null !== (CX = null !== (fX = aX.fullscreenElement) && void 0 !== fX ? fX : aX.webkitFullscreenElement) && void 0 !== CX ? CX : aX.mozFullScreenElement) && void 0 !== RX ? RX : aX.msFullscreenElement) && void 0 !== XX ? XX : null,
                oX = nX ? xf.getId(nX) : -1;
              oX !== AX && (-1 !== AX && LX({
                id: AX,
                enter: !1
              }), AX = oX, -1 !== oX && LX({
                id: oX,
                enter: !0
              }))
            },
            QX = () => {
              if (CX || aX) return;
              if (aX = !0, Jf(), CX) return;
              const XX = nX(document);
              CX ? "function" == typeof XX && iC([XX]) : ("function" == typeof XX && RX.push(XX), RX.push(nC("fullscreenchange", bX)), RX.push(nC("webkitfullscreenchange", bX)), RX.push(nC("mozfullscreenchange", bX)), RX.push(nC("MSFullscreenChange", bX)), Uf = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? QX() : (RX.push(nC("DOMContentLoaded", (() => {
            Zf({
              type: oX.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === vX && setTimeout(QX, 0)
          }))), RX.push(nC("load", (() => {
            Zf({
              type: oX.Load,
              data: {}
            }), "load" === vX && QX()
          }), window))), () => {
            CX = !0;
            try {
              null == XX || XX.flush()
            } catch (RX) {}
            XX = void 0, iC(RX), GR.destroy(), PR.removeLoadListener(), PR.destroy(), nR.clear(), eR.reset(), xf.reset(), Uf = !1, VC = void 0
          }
        } catch (RX) {
          console.warn(RX)
        }
      }
      mf.addCustomEvent = (XX, RX) => {
        if (!Uf) throw new Error("please add custom event after start recording");
        Zf({
          type: oX.Custom,
          data: {
            tag: XX,
            payload: RX
          }
        })
      }, mf.freezePage = () => {
        vC.forEach((XX => XX.freeze()))
      }, mf.takeFullSnapshot = XX => {
        if (!Uf) throw new Error("please take full snapshot after start recording");
        Jf(XX)
      }, mf.isRecording = () => Uf, mf.mirror = xf, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var vf = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${vf.source}`, "i"), new RegExp(vf.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Kf = Object.create(null);

      function qf(XX) {
        return qf = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
          return typeof XX
        } : function(XX) {
          return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
        }, qf(XX)
      }

      function lf(XX, RX, CX) {
        return (RX = function(XX) {
          var RX = function(XX) {
            if ("object" != qf(XX) || !XX) return XX;
            var RX = XX[Symbol.toPrimitive];
            if (void 0 !== RX) {
              var CX = RX.call(XX, "string");
              if ("object" != qf(CX)) return CX;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(XX)
          }(XX);
          return "symbol" == qf(RX) ? RX : RX + ""
        }(RX)) in XX ? Object.defineProperty(XX, RX, {
          value: CX,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : XX[RX] = CX, XX
      }
      Kf.Node = Object.create(null), Kf.ShadowRoot = Object.create(null), Kf.MutationObserver = Object.create(null), Kf.Element = Object.create(null);
      var Yf = class {
          constructor(XX) {
            lf(this, "fileName", void 0), lf(this, "functionName", void 0), lf(this, "lineNumber", void 0), lf(this, "columnNumber", void 0), this.fileName = XX.fileName || "", this.functionName = XX.functionName || "", this.lineNumber = XX.lineNumber, this.columnNumber = XX.columnNumber
          }
          toString() {
            const XX = this.lineNumber || "",
              RX = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${XX}:${RX})` : `${this.fileName}:${XX}:${RX}`
          }
        },
        Df = /(^|@)\S+:\d+/,
        If = /^\s*at .*(\S+:\d+|\(native\))/m,
        wf = /^(eval@)?(\[native code])?$/,
        Hf = {
          parse(XX) {
            return XX ? void 0 !== XX.stacktrace || void 0 !== XX["opera#sourceloc"] ? this.parseOpera(XX) : XX.stack && XX.stack.match(If) ? this.parseV8OrIE(XX) : XX.stack ? this.parseFFOrSafari(XX) : [] : []
          },
          extractLocation(XX) {
            if (-1 === XX.indexOf(":")) return [XX];
            const RX = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(XX.replace(/[()]/g, ""));
            if (!RX) throw new Error(`Cannot parse given url: ${XX}`);
            return [RX[1], RX[2] || void 0, RX[3] || void 0]
          },
          parseV8OrIE(XX) {
            return XX.stack.split("\n").filter((function(XX) {
              return !!XX.match(If)
            }), this).map((function(XX) {
              XX.indexOf("(eval ") > -1 && (XX = XX.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let RX = XX.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const CX = RX.match(/ (\((.+):(\d+):(\d+)\)$)/);
              RX = CX ? RX.replace(CX[0], "") : RX;
              const fX = RX.split(/\s+/).slice(1),
                aX = this.extractLocation(CX ? CX[1] : fX.pop());
              return new Yf({
                functionName: fX.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(aX[0]) > -1 ? void 0 : aX[0],
                lineNumber: aX[1],
                columnNumber: aX[2]
              })
            }), this)
          },
          parseFFOrSafari(XX) {
            return XX.stack.split("\n").filter((function(XX) {
              return !XX.match(wf)
            }), this).map((function(XX) {
              if (XX.indexOf(" > eval") > -1 && (XX = XX.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === XX.indexOf("@") && -1 === XX.indexOf(":")) return new Yf({
                functionName: XX
              });
              {
                const RX = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  CX = XX.match(RX),
                  fX = CX && CX[1] ? CX[1] : void 0,
                  aX = this.extractLocation(XX.replace(RX, ""));
                return new Yf({
                  functionName: fX,
                  fileName: aX[0],
                  lineNumber: aX[1],
                  columnNumber: aX[2]
                })
              }
            }), this)
          },
          parseOpera(XX) {
            return !XX.stacktrace || XX.message.indexOf("\n") > -1 && XX.message.split("\n").length > XX.stacktrace.split("\n").length ? this.parseOpera9(XX) : XX.stack ? this.parseOpera11(XX) : this.parseOpera10(XX)
          },
          parseOpera9(XX) {
            const RX = /Line (\d+).*script (?:in )?(\S+)/i,
              CX = XX.message.split("\n"),
              fX = [];
            for (let aX = 2, nX = CX.length; nX > aX; aX += 2) {
              const XX = RX.exec(CX[aX]);
              XX && fX.push(new Yf({
                fileName: XX[2],
                lineNumber: parseFloat(XX[1])
              }))
            }
            return fX
          },
          parseOpera10(XX) {
            const RX = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              CX = XX.stacktrace.split("\n"),
              fX = [];
            for (let aX = 0, nX = CX.length; nX > aX; aX += 2) {
              const XX = RX.exec(CX[aX]);
              XX && fX.push(new Yf({
                functionName: XX[3] || void 0,
                fileName: XX[2],
                lineNumber: parseFloat(XX[1])
              }))
            }
            return fX
          },
          parseOpera11(XX) {
            return XX.stack.split("\n").filter((function(XX) {
              return !!XX.match(Df) && !XX.match(/^Error created at/)
            }), this).map((function(XX) {
              const RX = XX.split("@"),
                CX = this.extractLocation(RX.pop());
              return new Yf({
                functionName: (RX.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: CX[0],
                lineNumber: CX[1],
                columnNumber: CX[2]
              })
            }), this)
          }
        };

      function sf(XX) {
        if (!XX || !XX.outerHTML) return "";
        let RX = "";
        for (; XX.parentElement;) {
          let CX = XX.localName;
          if (!CX) break;
          CX = CX.toLowerCase();
          const fX = XX.parentElement,
            aX = [];
          if (fX.children && fX.children.length > 0)
            for (let XX = 0; fX.children.length > XX; XX++) {
              const RX = fX.children[XX];
              RX.localName && RX.localName.toLowerCase && RX.localName.toLowerCase() === CX && aX.push(RX)
            }
          aX.length > 1 && (CX += `:eq(${aX.indexOf(XX)})`), RX = CX + (RX ? ">" + RX : ""), XX = fX
        }
        return RX
      }

      function Of(XX) {
        return Array.isArray(XX)
      }

      function gf(XX) {
        return "object" == typeof XX && null !== XX && !Of(XX)
      }

      function Ef(XX, RX) {
        if (0 === RX) return !0;
        const CX = Object.keys(XX);
        for (const fX of CX)
          if (gf(XX[fX]) && Ef(XX[fX], RX - 1)) return !0;
        return !1
      }

      function tf(XX, RX) {
        const CX = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(CX, RX);
        const fX = [],
          aX = [];
        return JSON.stringify(XX, (function(XX, RX) {
          if (fX.length > 0) {
            const CX = fX.indexOf(this);
            ~CX ? fX.splice(CX + 1) : fX.push(this), ~CX ? aX.splice(CX, 1 / 0, XX) : aX.push(XX), ~fX.indexOf(RX) && (RX = fX[0] === RX ? "[Circular ~]" : "[Circular ~." + aX.slice(0, fX.indexOf(RX)).join(".") + "]")
          } else fX.push(RX);
          if (null === RX) return RX;
          if (void 0 === RX) return "undefined";
          if (gf(nX = RX) && Object.keys(nX).length > CX.numOfKeysLimit || "function" == typeof nX || gf(nX) && Ef(nX, CX.depthOfLimit)) return function(XX) {
            let RX = XX.toString();
            return CX.stringLengthLimit && RX.length > CX.stringLengthLimit && (RX = `${RX.slice(0,CX.stringLengthLimit)}...`), RX
          }(RX);
          var nX;
          if ("bigint" == typeof RX) return RX.toString() + "n";
          if (RX instanceof Event) {
            const XX = {};
            for (const CX in RX) {
              const fX = RX[CX];
              XX[CX] = Of(fX) ? sf(fX.length ? fX[0] : null) : fX
            }
            return XX
          }
          return RX instanceof Node ? RX instanceof HTMLElement ? RX ? RX.outerHTML : "" : RX.nodeName : RX instanceof Error ? RX.stack ? RX.stack + "\nEnd of stack for Error object" : RX.name + ": " + RX.message : RX
        }))
      }
      var rf = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function Xa(XX, RX, CX) {
        const fX = CX ? Object.assign({}, rf, CX) : rf,
          aX = fX.logger;
        if (!aX) return () => {};
        let nX;
        nX = "string" == typeof aX ? RX[aX] : aX;
        let AX = 0,
          oX = !1,
          iX = !0;
        const LX = [];
        if (fX.level.includes("error")) {
          const CX = RX => {
            const CX = RX.message;
            XX({
              level: "error",
              trace: Hf.parse(RX.error).map((XX => XX.toString())),
              payload: [tf(CX, fX.stringifyOptions)]
            })
          };
          RX.addEventListener("error", CX), LX.push((() => {
            RX.removeEventListener("error", CX)
          }));
          const aX = RX => {
            let CX, aX;
            RX.reason instanceof Error ? (CX = RX.reason, aX = [tf(`Uncaught (in promise) ${CX.name}: ${CX.message}`, fX.stringifyOptions)]) : (CX = new Error, aX = [tf("Uncaught (in promise)", fX.stringifyOptions), tf(RX.reason, fX.stringifyOptions)]), XX({
              level: "error",
              trace: Hf.parse(CX).map((XX => XX.toString())),
              payload: aX
            })
          };
          RX.addEventListener("unhandledrejection", aX), LX.push((() => {
            RX.removeEventListener("unhandledrejection", aX)
          }))
        }
        for (const dX of fX.level) LX.push(cX(nX, dX));
        return () => {
          iX = !1, LX.forEach((XX => XX()))
        };

        function cX(RX, CX) {
          return RX[CX] ? function(aX, nX) {
            try {
              if (!(nX in aX)) return () => {};
              const LX = aX[nX],
                cX = {
                  next: LX
                },
                dX = (aX => function() {
                  for (var nX = arguments.length, LX = new Array(nX), cX = 0; cX < nX; cX++) LX[cX] = arguments[cX];
                  if (aX.apply(RX, LX), iX && !("assert" === CX && LX[0] || oX)) {
                    oX = !0;
                    try {
                      const RX = Hf.parse(new Error).map((XX => XX.toString())).splice(1),
                        aX = ("assert" === CX ? LX.slice(1) : LX).map((XX => tf(XX, fX.stringifyOptions)));
                      AX++, fX.lengthThreshold > AX ? XX({
                        level: CX,
                        trace: RX,
                        payload: aX
                      }) : AX === fX.lengthThreshold && XX({
                        level: "warn",
                        trace: [],
                        payload: [tf("The number of log records reached the threshold.")]
                      })
                    } catch (XX) {
                      aX.apply(RX, ["rrweb logger error:", XX, ...LX])
                    } finally {
                      oX = !1
                    }
                  }
                })((function() {
                  for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
                  return cX.next.apply(this, RX)
                }));
              return "function" == typeof dX && (dX.prototype = dX.prototype || {}, Object.defineProperties(dX, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: LX
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: cX
                }
              })), aX[nX] = dX, () => {
                if (aX[nX] === dX) return void(aX[nX] = cX.next);
                const XX = XX => {
                  var RX;
                  return "function" == typeof XX ? null !== (RX = XX.__rrweb_layer__) && void 0 !== RX ? RX : XX.__posthog_layer__ : void 0
                };
                let RX = aX[nX],
                  CX = XX(RX);
                for (; CX;) {
                  if (CX.next === dX) return void(CX.next = cX.next);
                  RX = CX.next, CX = XX(RX)
                }
              }
            } catch (XX) {
              return () => {}
            }
          }(RX, CX) : () => {}
        }
      }
      const Ra = "u" > typeof window ? window : void 0,
        Ca = "u" > typeof globalThis ? globalThis : Ra,
        fa = null == Ca ? void 0 : Ca.document,
        aa = null == Ca ? void 0 : Ca.location;
      null != Ca && Ca.XMLHttpRequest && new Ca.XMLHttpRequest;
      const na = "undefined" != typeof globalThis ? globalThis : Ra;
      na && "undefined" == typeof self && (na.self = na), na && "undefined" == typeof File && (na.File = function() {});
      const Aa = null != Ra ? Ra : {},
        oa = Object.prototype,
        ia = oa.hasOwnProperty,
        La = oa.toString,
        ca = Array.isArray || function(XX) {
          return "[object Array]" === La.call(XX)
        },
        da = XX => "function" == typeof XX,
        ha = XX => XX === Object(XX) && !ca(XX),
        Pa = XX => void 0 === XX,
        Ga = XX => "[object String]" == La.call(XX),
        Na = XX => null === XX,
        ea = XX => Pa(XX) || Na(XX),
        ba = XX => "[object Number]" == La.call(XX) && XX == XX,
        Qa = XX => "[object Boolean]" === La.call(XX),
        Ta = XX => XX instanceof FormData;

      function ua(XX, RX, CX, fX, aX) {
        return RX > CX && (fX.warn("min cannot be greater than max."), RX = CX), ba(XX) ? XX > CX ? (fX.warn(" cannot be  greater than max: " + CX + ". Using max value instead."), CX) : RX > XX ? (fX.warn(" cannot be less than min: " + RX + ". Using min value instead."), RX) : XX : (fX.warn(" must be a number. using max or fallback. max: " + CX + ", fallback: " + aX), ua(null != aX ? aX : CX, RX, CX, fX))
      }
      var ja = class {
        constructor(XX) {
          this.C = {}, this.I = XX.I, this.R = ua(XX.bucketSize, 0, 100, XX.A), this.$ = ua(XX.refillRate, 0, this.R, XX.A), this.O = ua(XX.refillInterval, 0, 864e5, XX.A)
        }
        F(XX, RX) {
          const CX = Math.floor((RX - XX.lastAccess) / this.O);
          CX > 0 && (XX.tokens = Math.min(XX.tokens + CX * this.$, this.R), XX.lastAccess = XX.lastAccess + CX * this.O)
        }
        consumeRateLimit(XX) {
          var RX;
          const CX = Date.now(),
            fX = String(XX);
          let aX = this.C[fX];
          return aX ? this.F(aX, CX) : (aX = {
            tokens: this.R,
            lastAccess: CX
          }, this.C[fX] = aX), 0 === aX.tokens || (aX.tokens--, 0 === aX.tokens && (null === (RX = this.I) || void 0 === RX || RX.call(this, XX)), 0 === aX.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function Sa(XX) {
        return XX ? XX.split("#")[0] : XX
      }
      const za = "NativeGzipValidationError";
      let Wa;
      const Za = XX => {
          throw function(XX, RX) {
            const CX = new Error(RX);
            try {
              Object.defineProperty(CX, "name", {
                value: XX,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (XX) {}
            return CX
          }(za, `Native gzip produced invalid output: ${XX}`)
        },
        Ja = (pa = nX((function*(XX, RX) {
          18 > XX.size && Za("too-short");
          const CX = new Uint8Array(yield XX.slice(0, 10).arrayBuffer());
          var fX;
          (2 > (fX = CX).length || 31 !== fX[0] || 139 !== fX[1] || 8 !== CX[2]) && Za("invalid-header");
          const aX = new DataView(yield XX.slice(XX.size - 8).arrayBuffer());
          aX.getUint32(0, !0) !== (XX => {
            const RX = (() => {
              if (Wa) return Wa;
              Wa = [];
              for (let XX = 0; 256 > XX; XX++) {
                let RX = XX;
                for (let XX = 0; 8 > XX; XX++) RX = 1 & RX ? 3988292384 ^ RX >>> 1 : RX >>> 1;
                Wa[XX] = RX >>> 0
              }
              return Wa
            })();
            let CX = 4294967295;
            for (let fX = 0; XX.length > fX; fX++) CX = RX[255 & (CX ^ XX[fX])] ^ CX >>> 8;
            return (4294967295 ^ CX) >>> 0
          })(RX) && Za("invalid-crc");
          const nX = RX.length >>> 0;
          aX.getUint32(4, !0) !== nX && Za("invalid-size")
        })), function(XX, RX) {
          return pa.apply(this, arguments)
        });
      var pa;

      function Ba() {
        return Ba = nX((function*(XX) {
          let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            CX = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const RX = (new TextEncoder).encode(XX),
              CX = new globalThis.CompressionStream("gzip"),
              aX = CX.writable.getWriter(),
              AX = aX.write(RX).then((() => aX.close())).catch((fX = nX((function*(XX) {
                try {
                  yield aX.abort(XX)
                } catch (XX) {}
                throw XX
              })), function(XX) {
                return fX.apply(this, arguments)
              })),
              oX = new Response(CX.readable).blob(),
              [iX] = yield Promise.all([oX, AX]);
            return yield Ja(iX, RX), iX
          } catch (XX) {
            if (null == CX ? void 0 : CX.rethrow) throw XX;
            return RX && console.error("Failed to gzip compress data", XX), null
          }
          var fX
        })), Ba.apply(this, arguments)
      }
      const Va = "0.9.4",
        Ma = {
          DEBUG: !1,
          LIB_VERSION: Va,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: Va
        },
        Ua = function(XX) {
          let {
            debugEnabled: RX
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const CX = {
            N(CX) {
              let fX;
              try {
                fX = typeof window > "u" ? void 0 : window
              } catch (XX) {
                return
              }
              for (var aX = arguments.length, nX = new Array(aX > 1 ? aX - 1 : 0), AX = 1; AX < aX; AX++) nX[AX - 1] = arguments[AX];
              fX && (Ma.DEBUG || fX.POSTHOG_DEBUG || RX) && !Pa(fX.console) && fX.console && ("__rrweb_original__" in fX.console[CX] ? fX.console[CX].__rrweb_original__ : fX.console[CX])(XX, ...nX)
            },
            debug() {
              for (var XX = arguments.length, RX = new Array(XX), fX = 0; fX < XX; fX++) RX[fX] = arguments[fX];
              CX.N("debug", ...RX)
            },
            info() {
              for (var XX = arguments.length, RX = new Array(XX), fX = 0; fX < XX; fX++) RX[fX] = arguments[fX];
              CX.N("log", ...RX)
            },
            warn() {
              for (var XX = arguments.length, RX = new Array(XX), fX = 0; fX < XX; fX++) RX[fX] = arguments[fX];
              CX.N("warn", ...RX)
            },
            error() {
              for (var XX = arguments.length, RX = new Array(XX), fX = 0; fX < XX; fX++) RX[fX] = arguments[fX];
              CX.N("error", ...RX)
            },
            critical() {
              for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
              console.error(XX, ...CX)
            },
            uninitializedWarning(XX) {
              CX.error(`You must initialize PostHog before calling ${XX}`)
            },
            createLogger: (RX, CX) => Ua(`${XX} ${RX}`, CX)
          };
          return CX
        },
        Fa = Ua("[PostHog.js]"),
        xa = Fa.createLogger;

      function ya(XX, RX) {
        if (!ea(XX))
          if (ca(XX)) XX.forEach(RX);
          else if (Ta(XX)) XX.forEach(((XX, CX) => RX(XX, CX)));
        else
          for (const CX in XX) ia.call(XX, CX) && RX(XX[CX], CX)
      }

      function ka(XX, RX, CX, fX) {
        const {
          capture: aX = !1,
          passive: nX = !0
        } = null != fX ? fX : {};
        null == XX || XX.addEventListener(RX, CX, {
          capture: aX,
          passive: nX
        })
      }
      const ma = ["localhost", "127.0.0.1"],
        va = XX => {
          const RX = null == fa ? void 0 : fa.createElement("a");
          return Pa(RX) ? null : (RX.href = XX, RX)
        },
        Ka = () => {},
        qa = XX => {
          var RX;
          if (da(XX)) return null !== (RX = XX.__posthog_layer__) && void 0 !== RX ? RX : XX.__rrweb_layer__
        };

      function la(XX, RX, CX) {
        try {
          if (!(RX in XX)) return Ka;
          const fX = {
              next: XX[RX]
            },
            aX = CX((function() {
              for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
              return fX.next.apply(this, RX)
            }));
          return da(aX) && (aX.prototype = aX.prototype || {}, Object.defineProperties(aX, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: fX
            }
          })), XX[RX] = aX, () => {
            if (XX[RX] === aX) return void(XX[RX] = fX.next);
            let CX = XX[RX],
              nX = qa(CX);
            for (; nX;) {
              if (nX.next === aX) return void(nX.next = fX.next);
              CX = nX.next, nX = qa(CX)
            }
          }
        } catch (XX) {
          return Ka
        }
      }

      function Ya(XX, RX) {
        var CX;
        const fX = function(XX) {
            try {
              return "string" == typeof XX ? new URL(XX).hostname : "url" in XX ? new URL(XX.url).hostname : XX.hostname
            } catch (XX) {
              return null
            }
          }(XX),
          aX = {
            hostname: fX,
            isHostDenied: !1
          };
        if (!(null === (CX = RX.payloadHostDenyList) || void 0 === CX ? void 0 : CX.length) || !(null == fX ? void 0 : fX.trim().length)) return aX;
        for (const nX of RX.payloadHostDenyList)
          if (fX.endsWith(nX)) return {
            hostname: fX,
            isHostDenied: !0
          };
        return aX
      }

      function Da(XX) {
        var RX;
        const CX = null == Ra || null === (RX = Ra.location) || void 0 === RX ? void 0 : RX.href;
        return Pa(CX) ? void 0 : function(XX, RX) {
          var CX;
          const fX = null == XX || null === (CX = XX.config) || void 0 === CX ? void 0 : CX.get_current_url;
          if (!da(fX)) return RX;
          try {
            const XX = fX(RX);
            return Ga(XX) && XX ? XX : RX
          } catch (XX) {
            return Fa.error("Error in get_current_url, falling back to window.location.href", XX), RX
          }
        }(XX, CX)
      }
      const Ia = "$stored_person_properties",
        wa = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        Ha = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        sa = [16, 15, 14, 13],
        Oa = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        ga = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        Ea = /[0-9A-Za-z_]/;

      function ta(XX) {
        let RX = 0,
          CX = !1;
        for (let fX = XX.length - 1; fX >= 0; fX--) {
          let aX = XX.charCodeAt(fX) - 48;
          CX && (aX *= 2, aX > 9 && (aX -= 9)), RX += aX, CX = !CX
        }
        return RX % 10 == 0
      }
      const ra = 1e6;

      function Xn(XX) {
        var RX;
        return Math.min(ra, null !== (RX = XX.payloadSizeLimitBytes) && void 0 !== RX ? RX : ra)
      }
      const Rn = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: XX => XX,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: ra,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        Cn = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        fn = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        an = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        nn = XX => {
          ea(XX) || ya(Object.keys(XX), (RX => {
            (XX => {
              const RX = XX.toLowerCase();
              return Cn.includes(RX) || an.some((XX => RX.includes(XX)))
            })(RX) && (XX[RX] = "redacted")
          }))
        },
        An = ["/s/", "/e/", "/i/"];

      function Ln(XX, RX, CX, fX) {
        if (ea(XX)) return XX;
        let aX = (null == RX ? void 0 : RX["content-length"]) || function(XX) {
          return new Blob([XX]).size
        }(XX);
        return Ga(aX) && (aX = parseInt(aX)), aX > CX ? `[SessionRecording] ${fX} body too large to record (${aX} bytes)` : XX
      }

      function cn(XX, RX) {
        if (ea(XX)) return XX;
        let CX = XX;
        return function(XX) {
          let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (ea(XX)) return !1;
          if (Ga(XX)) {
            if (XX = XX.trim(), RX ? wa.test((XX || "").replace(/[- ]/g, "")) : function(XX) {
                let RX;
                for (Ha.lastIndex = 0; RX = Ha.exec(XX);) {
                  const XX = RX[2];
                  if (!XX) continue;
                  const CX = XX.replace(/[- ]/g, "");
                  for (let RX = 0; CX.length > RX; RX++)
                    for (const XX of sa) {
                      const fX = RX + XX;
                      if (CX.length >= fX) {
                        const XX = CX.slice(RX, fX);
                        if (wa.test(XX) && ta(XX)) return !0
                      }
                    }
                }
                return !1
              }(XX)) return !1;
            if (RX ? Oa.test(XX) : function(XX) {
                let RX;
                for (ga.lastIndex = 0; RX = ga.exec(XX);) {
                  const XX = RX[1],
                    CX = RX[3];
                  if (!(XX && CX && Ea.test(XX) && Ea.test(CX))) return !0
                }
                return !1
              }(XX)) return !1
          }
          return !0
        }(CX, !1) || (CX = "[SessionRecording] " + RX + " body redacted"), ya(fn, (XX => {
          (null == CX ? void 0 : CX.length) && -1 !== (null == CX ? void 0 : CX.indexOf(XX)) && (CX = "[SessionRecording] " + RX + " body redacted as might contain: " + XX)
        })), CX
      }
      const dn = new WeakSet,
        hn = xa("[Recorder]"),
        Pn = XX => "navigation" === XX.entryType,
        Gn = XX => "resource" === XX.entryType,
        Nn = () => {};

      function en(XX, RX) {
        var CX;
        return Pn(RX) && "complete" === (null === (CX = XX.document) || void 0 === CX ? void 0 : CX.readyState) && RX.loadEventEnd > 0
      }

      function bn(XX, RX) {
        return RX.recordInitialRequests ? XX.performance.getEntries().filter((CX => en(XX, CX) || Gn(CX) && RX.initiatorTypes.includes(CX.initiatorType))) : RX.performanceEntryTypeToObserve.includes("navigation") ? function(XX) {
          var RX;
          return "complete" !== (null === (RX = XX.document) || void 0 === RX ? void 0 : RX.readyState) ? [] : XX.performance.getEntriesByType("navigation").filter((RX => en(XX, RX)))
        }(XX) : []
      }

      function Qn(XX, RX) {
        return !!RX && (Qa(RX) || RX[XX])
      }

      function Tn(XX) {
        if ("undefined" == typeof Request) return !1;
        if (XX instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(XX)
        } catch (XX) {
          return !1
        }
      }
      const un = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function jn(XX) {
        let {
          type: RX,
          recordBody: CX,
          headers: fX,
          url: aX
        } = XX;

        function nX(XX) {
          const RX = Object.keys(fX).find((XX => "content-type" === XX.toLowerCase())),
            CX = RX && fX[RX];
          return XX.some((XX => null == CX ? void 0 : CX.toLowerCase().includes(XX)))
        }
        if (!CX) return !1;
        if (function XX(RX) {
            try {
              return "string" == typeof RX ? RX.startsWith("blob:") : RX instanceof URL ? "blob:" === RX.protocol : !!Tn(RX) && XX(RX.url)
            } catch (XX) {
              return !1
            }
          }(aX)) return !1;
        if (nX(un)) return !1;
        if (Qa(CX)) return !0;
        if (ca(CX)) return nX(CX);
        const AX = CX[RX];
        return Qa(AX) ? AX : nX(AX)
      }

      function Sn(XX, RX, CX, fX, aX) {
        return zn.apply(this, arguments)
      }

      function zn() {
        return zn = nX((function*(XX, RX, CX, fX, aX) {
          let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (nX > 10) return hn.warn("Failed to get performance entry for request", {
            url: CX,
            initiatorType: RX
          }), null;
          const AX = function(XX, RX) {
            for (let CX = XX.length - 1; CX >= 0; CX -= 1)
              if (RX(XX[CX])) return XX[CX]
          }(XX.performance.getEntriesByName(CX), (XX => Gn(XX) && XX.initiatorType === RX && (Pa(fX) || XX.startTime >= fX) && (Pa(aX) || aX >= XX.startTime)));
          return AX || (yield new Promise((XX => setTimeout(XX, 50 * nX))), Sn(XX, RX, CX, fX, aX, nX + 1))
        })), zn.apply(this, arguments)
      }

      function Wn(XX) {
        let {
          body: RX,
          options: CX,
          url: fX
        } = XX;
        if (ea(RX)) return null;
        const {
          hostname: aX,
          isHostDenied: nX
        } = Ya(fX, CX);
        if (nX) return aX + " is in deny list";
        if (Ga(RX)) return RX;
        if ((XX => "u" > typeof Document && XX instanceof Document)(RX)) return RX.textContent;
        if (Ta(RX)) return function(XX) {
          let RX, CX, fX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const aX = [];
          return ya(XX, (function(XX, fX) {
            Pa(XX) || Pa(fX) || "undefined" === fX || (RX = encodeURIComponent((XX => XX instanceof File)(XX) ? XX.name : XX.toString()), CX = encodeURIComponent(fX), aX[aX.length] = CX + "=" + RX)
          })), aX.join(fX)
        }(RX);
        if (ha(RX)) try {
          return JSON.stringify(RX)
        } catch (RX) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(RX)
      }

      function Zn(XX, RX) {
        let {
          entry: CX,
          method: aX,
          status: nX,
          networkRequest: AX,
          isInitial: oX,
          start: iX,
          end: LX,
          url: cX,
          initiatorType: dX
        } = RX;
        iX = CX ? CX.startTime : iX, LX = CX ? CX.responseEnd : LX;
        const hX = Math.floor(Date.now() - XX.performance.now()),
          PX = Math.floor(hX + (iX || 0)),
          GX = [fX(fX({}, CX ? JSON.parse(JSON.stringify(CX.toJSON())) : {
            name: cX
          }), {}, {
            startTime: Pa(iX) ? void 0 : Math.round(iX),
            endTime: Pa(LX) ? void 0 : Math.round(LX),
            timeOrigin: hX,
            timestamp: PX,
            method: aX,
            initiatorType: dX || (CX ? CX.initiatorType : void 0),
            status: nX,
            requestHeaders: AX.requestHeaders,
            requestBody: AX.requestBody,
            responseHeaders: AX.responseHeaders,
            responseBody: AX.responseBody,
            isInitial: oX
          })];
        if ((XX => !Na(XX) && ("navigation" === XX.entryType || "resource" === XX.entryType))(CX))
          for (const fX of CX.serverTiming || []) GX.push({
            timeOrigin: hX,
            timestamp: PX,
            startTime: Math.round(CX.startTime),
            name: fX.name,
            duration: fX.duration,
            entryType: "serverTiming"
          });
        return GX
      }
      const Jn = ["video/", "audio/"];

      function pn(XX) {
        return ha(XX) && da(XX.getReader) && da(XX.tee)
      }
      const Bn = "[SessionReplay] Timeout while trying to read body",
        Vn = "[SessionReplay] Failed to read body";

      function Mn(XX) {
        return `${Vn}: ${XX}`
      }

      function Un(XX) {
        return `[SessionReplay] Body too large to record (> ${XX} bytes)`
      }

      function Fn(XX, RX) {
        if (!RX.streamNetworkBody) return function(XX) {
          return new Promise((RX => {
            const CX = setTimeout((() => RX(Bn)), 500);
            try {
              XX.clone().text().then((XX => RX(XX)), (XX => RX(Mn(XX)))).finally((() => clearTimeout(CX)))
            } catch (XX) {
              clearTimeout(CX), RX(Vn)
            }
          }))
        }(XX);
        const CX = Xn(RX);
        return function(XX, RX) {
          try {
            var CX, fX;
            const aX = null === (CX = XX.headers) || void 0 === CX || null === (fX = CX.get) || void 0 === fX ? void 0 : fX.call(CX, "content-length");
            if (!aX) return !1;
            const nX = parseInt(aX, 10);
            return Number.isFinite(nX) && nX > RX
          } catch (XX) {
            return !1
          }
        }(XX, CX) ? Promise.resolve(Un(CX)) : function(XX, RX) {
          return new Promise((CX => {
            let fX, aX = !1;

            function nX() {
              try {
                null == fX || fX.cancel().catch((() => {}))
              } catch (XX) {}
            }

            function AX(XX) {
              aX || (aX = !0, clearTimeout(oX), nX(), CX(XX))
            }
            const oX = setTimeout((() => AX(Bn)), 500);
            let iX;
            try {
              iX = XX.clone()
            } catch (XX) {
              return void AX(Vn)
            }
            const LX = iX.body;
            if (!pn(LX) || "undefined" == typeof TextDecoder) {
              try {
                iX.text().then((XX => AX(XX)), (XX => AX(Mn(XX))))
              } catch (XX) {
                AX(Vn)
              }
              return
            }
            try {
              fX = LX.getReader()
            } catch (XX) {
              return void AX(Vn)
            }
            const cX = [];
            let dX = 0;
            ! function XX() {
              fX.read().then((CX => {
                let {
                  done: fX,
                  value: oX
                } = CX;
                if (aX) nX();
                else if (fX) AX((new TextDecoder).decode(function(XX, RX) {
                  const CX = new Uint8Array(RX);
                  let fX = 0;
                  for (const aX of XX) CX.set(aX, fX), fX += aX.byteLength;
                  return CX
                }(cX, dX)));
                else {
                  if (oX) {
                    if (dX + oX.byteLength > RX) return void AX(Un(RX));
                    dX += oX.byteLength, cX.push(oX)
                  }
                  XX()
                }
              }), (XX => AX(Mn(XX))))
            }()
          }))
        }(XX, CX)
      }

      function xn(XX) {
        return yn.apply(this, arguments)
      }

      function yn() {
        return (yn = nX((function*(XX) {
          let {
            r: RX,
            options: CX,
            url: fX
          } = XX;
          const {
            hostname: aX,
            isHostDenied: nX
          } = Ya(fX, CX);
          return nX ? Promise.resolve(aX + " is in deny list") : Fn(RX, CX)
        }))).apply(this, arguments)
      }

      function kn(XX) {
        return mn.apply(this, arguments)
      }

      function mn() {
        return (mn = nX((function*(XX) {
          let {
            r: RX,
            options: CX,
            url: fX
          } = XX;
          const aX = function(XX) {
            let {
              r: RX,
              options: CX,
              url: fX
            } = XX;
            var aX;
            if ("chunked" === RX.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const nX = null === (aX = RX.headers.get("Content-Type")) || void 0 === aX ? void 0 : aX.toLowerCase(),
              AX = Jn.some((XX => null == nX ? void 0 : nX.startsWith(XX)));
            if (nX && AX) return `Content-Type ${nX} is not supported`;
            const {
              hostname: oX,
              isHostDenied: iX
            } = Ya(fX, CX);
            return iX ? oX + " is in deny list" : null
          }({
            r: RX,
            options: CX,
            url: fX
          });
          return Na(aX) ? Fn(RX, CX) : Promise.resolve(aX)
        }))).apply(this, arguments)
      }
      let vn = null;

      function Kn(XX, RX, CX) {
        if (!("performance" in RX)) return () => {};
        if (vn) return hn.warn("Network observer already initialised, doing nothing"), () => {};
        const aX = CX ? Object.assign({}, Rn, CX) : Rn;
        let AX = !0,
          oX = !1;
        const iX = RX => {
            if (!AX) return;
            const CX = [];
            let nX = !1;
            RX.requests.forEach((XX => {
              const RX = "serverTiming" === XX.entryType;
              if (RX && nX) return;
              let fX;
              try {
                fX = aX.maskRequestFn(XX)
              } catch (XX) {
                return oX || (oX = !0, hn.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(RX || (nX = !0))
              }
              RX || (nX = !fX || (XX => !!XX && dn.has(XX))(fX)), fX && CX.push(fX)
            })), CX.length > 0 && XX(fX(fX({}, RX), {}, {
              requests: CX
            }))
          },
          LX = function(XX, RX, CX) {
            try {
              XX({
                requests: bn(RX, CX).flatMap((XX => Zn(RX, {
                  entry: XX,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (XX) {
              hn.error("Failed to capture initial performance entries for network capture", XX)
            }
            const fX = RX.PerformanceObserver,
              aX = null == fX ? void 0 : fX.supportedEntryTypes;
            if (!fX || !ca(aX)) return;
            const nX = aX.filter((XX => CX.performanceEntryTypeToObserve.includes(XX)));
            if (!nX.length) return;
            const AX = new fX((fX => {
              XX({
                requests: fX.getEntries().filter((XX => Pn(XX) || Gn(XX) && CX.initiatorTypes.includes(XX.initiatorType) && (XX => !CX.recordBody && !CX.recordHeaders || "xmlhttprequest" !== XX.initiatorType && "fetch" !== XX.initiatorType)(XX))).flatMap((XX => Zn(RX, {
                  entry: XX,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return AX.observe({
              entryTypes: nX
            }), () => {
              AX.disconnect()
            }
          }(iX, RX, aX),
          cX = aX.recordHeaders || aX.recordBody;
        if (!LX && !cX) return AX = !1, Nn;
        let dX = () => {},
          hX = () => {};
        return cX && (dX = function(XX, RX, CX) {
          if (!CX.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const fX = Qn("request", CX.recordHeaders),
            aX = Qn("response", CX.recordHeaders),
            nX = la(RX.XMLHttpRequest.prototype, "open", (nX => function(AX, oX) {
              let iX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                LX = arguments.length > 3 ? arguments[3] : void 0,
                cX = arguments.length > 4 ? arguments[4] : void 0;
              const dX = this;
              try {
                const nX = new Request(oX),
                  iX = {};
                let LX, cX;
                const hX = {},
                  PX = dX.setRequestHeader.bind(dX);
                dX.setRequestHeader = (XX, RX) => (hX[XX] = RX, PX(XX, RX)), fX && (iX.requestHeaders = hX);
                const GX = dX.send.bind(dX);
                dX.send = XX => (jn({
                  type: "request",
                  headers: hX,
                  url: oX,
                  recordBody: CX.recordBody
                }) && (iX.requestBody = Wn({
                  body: XX,
                  options: CX,
                  url: oX
                })), LX = RX.performance.now(), GX(XX));
                const NX = () => {
                    dX.removeEventListener("readystatechange", eX), dX.removeEventListener("error", NX), dX.removeEventListener("abort", NX), dX.removeEventListener("timeout", NX)
                  },
                  eX = () => {
                    if (dX.readyState !== dX.DONE) return;
                    NX(), cX = RX.performance.now();
                    const fX = {};
                    dX.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((XX => {
                      const RX = XX.split(": "),
                        CX = RX.shift(),
                        aX = RX.join(": ");
                      CX && (fX[CX] = aX)
                    })), aX && (iX.responseHeaders = fX), jn({
                      type: "response",
                      headers: fX,
                      url: oX,
                      recordBody: CX.recordBody
                    }) && (iX.responseBody = Wn({
                      body: dX.response,
                      options: CX,
                      url: oX
                    })), Sn(RX, "xmlhttprequest", nX.url, LX, cX).then((CX => {
                      XX({
                        requests: Zn(RX, {
                          entry: CX,
                          method: AX,
                          status: null == dX ? void 0 : dX.status,
                          networkRequest: iX,
                          start: LX,
                          end: cX,
                          url: oX.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                dX.addEventListener("readystatechange", eX), dX.addEventListener("error", NX), dX.addEventListener("abort", NX), dX.addEventListener("timeout", NX)
              } catch (XX) {
                hn.error("Failed to instrument XHR for network capture", XX)
              }
              nX.call(dX, AX, oX.toString(), iX, LX, cX)
            }));
          return () => {
            nX()
          }
        }(iX, RX, aX), hX = !0 === aX.captureFetchSynchronously ? function(XX, RX, CX) {
          if (!CX.initiatorTypes.includes("fetch")) return () => {};
          const fX = Qn("request", CX.recordHeaders),
            aX = Qn("response", CX.recordHeaders),
            AX = la(RX, "fetch", (AX => function(oX, iX) {
              let LX;
              try {
                LX = new Request(oX, iX)
              } catch (XX) {
                hn.error("Failed to instrument fetch for network capture", XX);
                try {
                  return Promise.resolve(AX(oX, iX))
                } catch (XX) {
                  return new Promise(((CX, fX) => fX(XX)))
                }
              }
              const cX = {};
              let dX, hX;
              const PX = nX((function*() {
                  try {
                    const XX = {};
                    LX.headers.forEach(((RX, CX) => {
                      XX[CX] = RX
                    })), fX && (cX.requestHeaders = XX), !pn(null == iX ? void 0 : iX.body) && jn({
                      type: "request",
                      headers: XX,
                      url: oX,
                      recordBody: CX.recordBody
                    }) && (cX.requestBody = yield xn({
                      r: LX,
                      options: CX,
                      url: oX
                    }))
                  } catch (XX) {
                    hn.error("Failed to record fetch request for network capture", XX)
                  }
                }))(),
                GX = (NX = nX((function*(XX) {
                  try {
                    const RX = {};
                    XX.headers.forEach(((XX, CX) => {
                      RX[CX] = XX
                    })), aX && (cX.responseHeaders = RX), jn({
                      type: "response",
                      headers: RX,
                      url: oX,
                      recordBody: CX.recordBody
                    }) && (cX.responseBody = yield kn({
                      r: XX,
                      options: CX,
                      url: oX
                    }))
                  } catch (XX) {
                    hn.error("Failed to record fetch response for network capture", XX)
                  }
                })), function(XX) {
                  return NX.apply(this, arguments)
                });
              var NX;
              try {
                dX = RX.performance.now()
              } catch (XX) {}
              let eX;
              try {
                eX = Tn(oX) ? AX(LX) : AX(oX, iX)
              } catch (XX) {
                eX = new Promise(((CX, fX) => fX(XX)))
              }
              const bX = Promise.resolve(eX).then((XX => {
                try {
                  hX = RX.performance.now()
                } catch (XX) {}
                return {
                  status: "fulfilled",
                  response: XX
                }
              }), (XX => ({
                status: "rejected",
                error: XX
              })));
              return nX((function*() {
                let CX;
                try {
                  yield PX;
                  const XX = yield bX;
                  if ("rejected" === XX.status) throw XX.error;
                  return CX = XX.response, yield GX(CX), CX
                } finally {
                  (fX = CX, Sn(RX, "fetch", LX.url, dX, hX).then((CX => {
                    XX({
                      requests: Zn(RX, {
                        entry: CX,
                        method: LX.method,
                        status: null == fX ? void 0 : fX.status,
                        networkRequest: cX,
                        start: dX,
                        end: hX,
                        url: LX.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var fX
              }))()
            }));
          return () => {
            AX()
          }
        }(iX, RX, aX) : function(XX, RX, CX) {
          if (!CX.initiatorTypes.includes("fetch")) return () => {};
          const fX = Qn("request", CX.recordHeaders),
            aX = Qn("response", CX.recordHeaders),
            AX = la(RX, "fetch", (AX => function() {
              var oX = nX((function*(nX, oX) {
                let iX, LX;
                try {
                  iX = new Request(nX, oX)
                } catch (XX) {
                  return hn.error("Failed to instrument fetch for network capture", XX), AX(nX, oX)
                }
                const cX = {};
                let dX, hX;
                try {
                  try {
                    const XX = {};
                    iX.headers.forEach(((RX, CX) => {
                      XX[CX] = RX
                    })), fX && (cX.requestHeaders = XX), !pn(null == oX ? void 0 : oX.body) && jn({
                      type: "request",
                      headers: XX,
                      url: nX,
                      recordBody: CX.recordBody
                    }) && (cX.requestBody = yield xn({
                      r: iX,
                      options: CX,
                      url: nX
                    }))
                  } catch (XX) {
                    hn.error("Failed to record fetch request for network capture", XX)
                  }
                  dX = RX.performance.now(), LX = Tn(nX) ? yield AX(iX): yield AX(nX, oX), hX = RX.performance.now();
                  try {
                    const XX = {};
                    LX.headers.forEach(((RX, CX) => {
                      XX[CX] = RX
                    })), aX && (cX.responseHeaders = XX), jn({
                      type: "response",
                      headers: XX,
                      url: nX,
                      recordBody: CX.recordBody
                    }) && (cX.responseBody = yield kn({
                      r: LX,
                      options: CX,
                      url: nX
                    }))
                  } catch (XX) {
                    hn.error("Failed to record fetch response for network capture", XX)
                  }
                  return LX
                } finally {
                  Sn(RX, "fetch", iX.url, dX, hX).then((CX => {
                    XX({
                      requests: Zn(RX, {
                        entry: CX,
                        method: iX.method,
                        status: null == LX ? void 0 : LX.status,
                        networkRequest: cX,
                        start: dX,
                        end: hX,
                        url: iX.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(XX, RX) {
                return oX.apply(this, arguments)
              }
            }()));
          return () => {
            AX()
          }
        }(iX, RX, aX)), vn = () => {
          AX = !1, null == LX || LX(), dX(), hX(), vn = null
        }, vn
      }
      const qn = "$replay_override_sampling",
        Yn = "$replay_override_linked_flag",
        Dn = "$replay_override_url_trigger",
        In = "$replay_override_event_trigger",
        wn = "$session_is_sampled",
        Hn = "$session_recording_url_trigger_activated_session",
        sn = "$session_recording_event_trigger_activated_session",
        On = "$posthog_sr_group_event_trigger_",
        gn = "$posthog_sr_group_url_trigger_",
        En = "$sess_rec_flush_size",
        tn = "$sdk_debug_replay_event_trigger_status",
        rn = "$sdk_debug_replay_linked_flag_trigger_status",
        XA = "$sdk_debug_replay_matched_recording_trigger_groups",
        RA = "$sdk_debug_replay_pending_trigger_conditions",
        CA = "$sdk_debug_replay_remote_trigger_matching_config",
        fA = "$sdk_debug_replay_trigger_groups_count",
        aA = "$sdk_debug_replay_url_trigger_status",
        nA = "$sdk_debug_rrweb_attached",
        AA = "$sdk_debug_rrweb_start_attempted",
        oA = "$session_recording_start_reason",
        iA = "disabled",
        LA = "sampled",
        cA = "active",
        dA = "buffering",
        hA = "paused",
        PA = "rrweb_error",
        GA = "trigger_activated",
        NA = "trigger_pending",
        eA = "trigger_disabled";

      function bA(XX, RX, CX, fX, aX, nX) {
        return 0 === RX ? eA : (null == XX ? void 0 : XX.get_property(CX ? fX + CX : aX)) === nX ? GA : NA
      }

      function QA(XX, RX, CX) {
        return RX.some((RX => {
          var fX;
          return "regex" === RX.matching && (null !== (fX = null == CX ? void 0 : CX.get(RX.url)) && void 0 !== fX ? fX : new RegExp(RX.url)).test(XX)
        }))
      }

      function TA(XX) {
        return XX.includes("trigger_activated") ? GA : XX.includes("trigger_pending") ? NA : eA
      }

      function uA(XX) {
        const RX = new Set(XX);
        switch (RX.delete(eA), RX.size) {
          case 0:
            return eA;
          case 1:
            return Array.from(RX)[0];
          default:
            return NA
        }
      }
      var jA = class {
          constructor(XX) {
            this.q = XX
          }
          triggerStatus(XX) {
            return TA(this.q.map((RX => RX.triggerStatus(XX))))
          }
          triggerStatusNoSideEffects(XX) {
            return TA(this.q.map((RX => RX.triggerStatusNoSideEffects(XX))))
          }
          stop() {
            this.q.forEach((XX => XX.stop()))
          }
        },
        SA = class {
          constructor(XX) {
            this.q = XX
          }
          triggerStatus(XX) {
            return uA(this.q.map((RX => RX.triggerStatus(XX))))
          }
          triggerStatusNoSideEffects(XX) {
            return uA(this.q.map((RX => RX.triggerStatusNoSideEffects(XX))))
          }
          stop() {
            this.q.forEach((XX => XX.stop()))
          }
        },
        zA = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return GA
          }
          stop() {}
        };
      const WA = XX => "sessionRecording" in XX;
      var ZA = class {
          constructor(XX, RX) {
            this._instance = XX, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = RX
          }
          onConfig(XX) {
            var RX, CX;
            this.j = (WA(XX) ? ha(XX.sessionRecording) ? null === (RX = XX.sessionRecording) || void 0 === RX ? void 0 : RX.urlTriggers : [] : null == XX ? void 0 : XX.urlTriggers) || [], this.B = (WA(XX) ? ha(XX.sessionRecording) ? null === (CX = XX.sessionRecording) || void 0 === CX ? void 0 : CX.urlBlocklist : [] : null == XX ? void 0 : XX.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const XX of this.j)
              if ("regex" === XX.matching && !this.H.has(XX.url)) try {
                this.H.set(XX.url, new RegExp(XX.url))
              } catch (RX) {
                Fa.error("Invalid URL trigger regex pattern:", XX.url, RX)
              }
            for (const XX of this.B)
              if ("regex" === XX.matching && !this.U.has(XX.url)) try {
                this.U.set(XX.url, new RegExp(XX.url))
              } catch (RX) {
                Fa.error("Invalid URL blocklist regex pattern:", XX.url, RX)
              }
          }
          onRemoteConfig(XX) {
            this.onConfig(XX)
          }
          Z(XX) {
            return bA(this._instance, this.j.length, this.V, gn, Hn, XX)
          }
          triggerStatus(XX) {
            const RX = this.triggerStatusNoSideEffects(XX);
            return this._instance.register_for_session({
              [aA]: RX
            }), RX
          }
          triggerStatusNoSideEffects(XX) {
            return this.Z(XX)
          }
          isCurrentUrlBlocked() {
            const XX = Da(this._instance);
            if (!XX) return !1;
            try {
              return QA(XX, this.B, this.U)
            } catch (XX) {
              return !0
            }
          }
          checkUrlBlocklist(XX, RX) {
            const CX = Da(this._instance);
            if (!CX) return;
            if (CX === this.W) return;
            this.W = CX;
            const fX = this.urlBlocked,
              aX = QA(CX, this.B, this.U);
            fX && aX || (aX && !fX ? XX() : !aX && fX && RX())
          }
          checkUrlTriggerConditions(XX, RX, CX, fX) {
            const aX = Da(this._instance);
            if (!aX) return;
            if (aX === this.W) return;
            this.W = aX;
            const nX = this.urlBlocked,
              AX = QA(aX, this.B, this.U);
            AX && !nX ? XX() : !AX && nX && RX();
            const oX = this.Z(fX) === GA,
              iX = QA(aX, this.j, this.H);
            !oX && iX && CX("url", aX)
          }
          stop() {
            this.W = ""
          }
        },
        JA = class {
          constructor(XX) {
            this._instance = XX, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const XX = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [rn]: XX
            }), XX
          }
          triggerStatusNoSideEffects() {
            let XX = NA;
            return ea(this.linkedFlag) && (XX = eA), this.linkedFlagSeen && (XX = GA), XX
          }
          onConfig(XX, RX) {
            var CX;
            if (this.linkedFlag = (WA(XX) ? ha(XX.sessionRecording) ? null === (CX = XX.sessionRecording) || void 0 === CX ? void 0 : CX.linkedFlag : null : null == XX ? void 0 : XX.linkedFlag) || null, !ea(this.linkedFlag) && !this.linkedFlagSeen) {
              const XX = Ga(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                CX = Ga(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((fX, aX) => {
                let nX = !1;
                if (ha(aX) && XX in aX) {
                  const RX = aX[XX];
                  nX = Qa(RX) ? !0 === RX : CX ? RX === CX : !!RX
                }
                const AX = nX && !this.linkedFlagSeen;
                this.linkedFlagSeen = nX, AX && RX(XX, CX)
              }))
            }
          }
          onRemoteConfig(XX, RX) {
            this.onConfig(XX, RX)
          }
          stop() {
            this.J()
          }
        },
        pA = class {
          constructor(XX, RX) {
            this._instance = XX, this.K = [], this.V = RX
          }
          onConfig(XX) {
            var RX;
            this.K = (WA(XX) ? ha(XX.sessionRecording) ? null === (RX = XX.sessionRecording) || void 0 === RX ? void 0 : RX.eventTriggers : [] : null == XX ? void 0 : XX.eventTriggers) || []
          }
          onRemoteConfig(XX) {
            this.onConfig(XX)
          }
          X(XX) {
            return bA(this._instance, this.K.length, this.V, On, sn, XX)
          }
          triggerStatus(XX) {
            const RX = this.triggerStatusNoSideEffects(XX);
            return this._instance.register_for_session({
              [tn]: RX
            }), RX
          }
          triggerStatusNoSideEffects(XX) {
            return this.X(XX)
          }
          checkEventTriggerConditions(XX, RX, CX) {
            if (0 === this.K.length) return;
            const fX = this.X(CX) === GA,
              aX = this.K.includes(XX);
            !fX && aX && RX("event", XX)
          }
          stop() {}
        },
        BA = class {
          constructor(XX, RX, CX) {
            if (this._instance = XX, this.group = RX, this.Y = new ZA(XX, RX.id), this.tt = new pA(XX, RX.id), this.et = new JA(XX), RX.conditions.events && RX.conditions.events.length > 0 || RX.conditions.urls && RX.conditions.urls.length > 0 || RX.conditions.flag) {
              const XX = (RX.conditions.events || []).map((XX => XX.name)),
                fX = {
                  urlTriggers: RX.conditions.urls || [],
                  eventTriggers: XX,
                  linkedFlag: RX.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(fX), this.tt.onConfig(fX), this.et.onConfig(fX, CX);
              const aX = [this.tt, this.Y, this.et];
              this.nt = "any" === RX.conditions.matchType ? new jA(aX) : new SA(aX)
            } else this.nt = new zA
          }
          triggerStatus(XX) {
            return this.nt.triggerStatus(XX)
          }
          triggerStatusNoSideEffects(XX) {
            return this.nt.triggerStatusNoSideEffects(XX)
          }
          getPendingTriggerConditions(XX) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(XX) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(XX)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(XX)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((XX => {
              let {
                status: RX
              } = XX;
              return RX === NA
            })).map((XX => {
              let {
                label: RX
              } = XX;
              return RX
            }))
          }
          checkEventTriggerConditions(XX, RX, CX) {
            this.tt.checkEventTriggerConditions(XX, RX, CX)
          }
          checkUrlTriggerConditions(XX, RX, CX, fX) {
            this.Y.checkUrlTriggerConditions(XX, RX, CX, fX)
          }
          activateTrigger(XX, RX) {
            var CX;
            const fX = "url" === XX ? gn + this.group.id : On + this.group.id;
            null === (CX = this._instance.persistence) || void 0 === CX || CX.register({
              [fX]: RX
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function VA(XX) {
        if (XX.rrwebError) return PA;
        if (!XX.receivedFlags) return dA;
        if (!XX.isRecordingEnabled) return iA;
        if (XX.urlTriggerMatching.urlBlocked) return hA;
        const RX = !0 === XX.isSampled,
          CX = new jA([XX.eventTriggerMatching, XX.urlTriggerMatching, XX.linkedFlagMatching]).triggerStatus(XX.sessionId);
        return RX ? LA : "trigger_activated" === CX ? cA : "trigger_pending" === CX ? dA : !1 === XX.isSampled ? iA : cA
      }

      function MA(XX) {
        if (XX.rrwebError) return PA;
        if (!XX.receivedFlags) return dA;
        if (!XX.isRecordingEnabled) return iA;
        if (XX.urlTriggerMatching.urlBlocked) return hA;
        const RX = new SA([XX.eventTriggerMatching, XX.urlTriggerMatching, XX.linkedFlagMatching]).triggerStatus(XX.sessionId),
          CX = RX !== eA,
          fX = Qa(XX.isSampled);
        return CX && "trigger_pending" === RX ? dA : CX && "trigger_disabled" === RX || fX && !XX.isSampled ? iA : !0 === XX.isSampled ? LA : cA
      }

      function UA() {
        const XX = [];
        return function(RX, CX) {
          if (ha(CX) || ca(CX)) {
            for (; XX.length > 0 && XX[XX.length - 1] !== this;) XX.pop();
            return XX.includes(CX) ? "[Circular]" : (XX.push(CX), CX)
          }
          return CX
        }
      }

      function FA(XX) {
        try {
          const RX = JSON.stringify(XX, UA());
          return RX ? new Blob([RX]).size : 0
        } catch (XX) {
          return -1
        }
      }

      function xA(XX) {
        if (Na(XX)) return 4;
        if (Pa(XX)) return 0;
        switch (typeof XX) {
          case "string":
            return XX.length + 2;
          case "number":
            return String(XX).length;
          case "boolean":
            return XX ? 4 : 5;
          case "object": {
            if (ca(XX)) {
              let RX = 2;
              for (let CX = 0; XX.length > CX; CX++) {
                CX > 0 && (RX += 1);
                const fX = XX[CX];
                RX += Pa(fX) || Na(fX) ? 4 : xA(fX)
              }
              return RX
            }
            const RX = XX;
            let CX = 2,
              fX = !0;
            for (const XX in RX) {
              if (!{}.hasOwnProperty.call(RX, XX)) continue;
              const aX = RX[XX];
              Pa(aX) || (fX || (CX += 1), fX = !1, CX += XX.length + 3 + xA(aX))
            }
            return CX
          }
          default:
            return 0
        }
      }

      function yA(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (XX.size >= RX && XX.data.length > 1) {
          const RX = Math.floor(XX.data.length / 2),
            CX = XX.sizes.slice(0, RX),
            fX = XX.sizes.slice(RX);
          return [yA({
            size: CX.reduce(((XX, RX) => XX + RX), 0),
            data: XX.data.slice(0, RX),
            sizes: CX,
            sessionId: XX.sessionId,
            windowId: XX.windowId
          }), yA({
            size: fX.reduce(((XX, RX) => XX + RX), 0),
            data: XX.data.slice(RX),
            sizes: fX,
            sessionId: XX.sessionId,
            windowId: XX.windowId
          })].flatMap((XX => XX))
        }
        return [XX]
      }
      var kA = Uint8Array,
        mA = Uint16Array,
        vA = Uint32Array,
        KA = new kA([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        qA = new kA([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        lA = new kA([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        YA = function(XX, RX) {
          for (var CX = new mA(31), fX = 0; 31 > fX; ++fX) CX[fX] = RX += 1 << XX[fX - 1];
          var aX = new vA(CX[30]);
          for (fX = 1; 30 > fX; ++fX)
            for (var nX = CX[fX]; CX[fX + 1] > nX; ++nX) aX[nX] = nX - CX[fX] << 5 | fX;
          return [CX, aX]
        },
        DA = YA(KA, 2),
        IA = DA[1];
      DA[0][28] = 258, IA[258] = 28;
      for (var wA = YA(qA, 0)[1], HA = new mA(32768), sA = 0; 32768 > sA; ++sA) {
        var OA = (43690 & sA) >>> 1 | (21845 & sA) << 1;
        HA[sA] = ((65280 & (OA = (61680 & (OA = (52428 & OA) >>> 2 | (13107 & OA) << 2)) >>> 4 | (3855 & OA) << 4)) >>> 8 | (255 & OA) << 8) >>> 1
      }
      var gA = function(XX, RX, CX) {
          for (var fX = XX.length, aX = 0, nX = new mA(RX); fX > aX; ++aX) ++nX[XX[aX] - 1];
          var AX, oX = new mA(RX);
          for (aX = 0; RX > aX; ++aX) oX[aX] = oX[aX - 1] + nX[aX - 1] << 1;
          if (CX) {
            AX = new mA(1 << RX);
            var iX = 15 - RX;
            for (aX = 0; fX > aX; ++aX)
              if (XX[aX])
                for (var LX = aX << 4 | XX[aX], cX = RX - XX[aX], dX = oX[XX[aX] - 1]++ << cX, hX = dX | (1 << cX) - 1; hX >= dX; ++dX) AX[HA[dX] >>> iX] = LX
          } else
            for (AX = new mA(fX), aX = 0; fX > aX; ++aX) AX[aX] = HA[oX[XX[aX] - 1]++] >>> 15 - XX[aX];
          return AX
        },
        EA = new kA(288);
      for (sA = 0; 144 > sA; ++sA) EA[sA] = 8;
      for (sA = 144; 256 > sA; ++sA) EA[sA] = 9;
      for (sA = 256; 280 > sA; ++sA) EA[sA] = 7;
      for (sA = 280; 288 > sA; ++sA) EA[sA] = 8;
      var tA = new kA(32);
      for (sA = 0; 32 > sA; ++sA) tA[sA] = 5;
      var rA = gA(EA, 9, 0),
        Xo = gA(tA, 5, 0),
        Ro = function(XX) {
          return (XX / 8 | 0) + (7 & XX && 1)
        },
        Co = function(XX, RX, CX) {
          (null == RX || 0 > RX) && (RX = 0), (null == CX || CX > XX.length) && (CX = XX.length);
          var fX = new(XX instanceof mA ? mA : XX instanceof vA ? vA : kA)(CX - RX);
          return fX.set(XX.subarray(RX, CX)), fX
        },
        fo = function(XX, RX, CX) {
          var fX = RX / 8 | 0;
          XX[fX] |= CX <<= 7 & RX, XX[fX + 1] |= CX >>> 8
        },
        ao = function(XX, RX, CX) {
          var fX = RX / 8 | 0;
          XX[fX] |= CX <<= 7 & RX, XX[fX + 1] |= CX >>> 8, XX[fX + 2] |= CX >>> 16
        },
        no = function(XX, RX) {
          for (var CX = [], fX = 0; XX.length > fX; ++fX) XX[fX] && CX.push({
            s: fX,
            f: XX[fX]
          });
          var aX = CX.length,
            nX = CX.slice();
          if (!aX) return [new kA(0), 0];
          if (1 == aX) {
            var AX = new kA(CX[0].s + 1);
            return AX[CX[0].s] = 1, [AX, 1]
          }
          CX.sort((function(XX, RX) {
            return XX.f - RX.f
          })), CX.push({
            s: -1,
            f: 25001
          });
          var oX = CX[0],
            iX = CX[1],
            LX = 0,
            cX = 1,
            dX = 2;
          for (CX[0] = {
              s: -1,
              f: oX.f + iX.f,
              l: oX,
              r: iX
            }; cX != aX - 1;) oX = CX[CX[dX].f > CX[LX].f ? LX++ : dX++], iX = CX[LX != cX && CX[dX].f > CX[LX].f ? LX++ : dX++], CX[cX++] = {
            s: -1,
            f: oX.f + iX.f,
            l: oX,
            r: iX
          };
          var hX = nX[0].s;
          for (fX = 1; aX > fX; ++fX) nX[fX].s > hX && (hX = nX[fX].s);
          var PX = new mA(hX + 1),
            GX = Ao(CX[cX - 1], PX, 0);
          if (GX > RX) {
            fX = 0;
            var NX = 0,
              eX = GX - RX,
              bX = 1 << eX;
            for (nX.sort((function(XX, RX) {
                return PX[RX.s] - PX[XX.s] || XX.f - RX.f
              })); aX > fX; ++fX) {
              var QX = nX[fX].s;
              if (RX >= PX[QX]) break;
              NX += bX - (1 << GX - PX[QX]), PX[QX] = RX
            }
            for (NX >>>= eX; NX > 0;) {
              var TX = nX[fX].s;
              RX > PX[TX] ? NX -= 1 << RX - PX[TX]++ - 1 : ++fX
            }
            for (; fX >= 0 && NX; --fX) {
              var uX = nX[fX].s;
              PX[uX] == RX && (--PX[uX], ++NX)
            }
            GX = RX
          }
          return [new kA(PX), GX]
        },
        Ao = function(XX, RX, CX) {
          return -1 == XX.s ? Math.max(Ao(XX.l, RX, CX + 1), Ao(XX.r, RX, CX + 1)) : RX[XX.s] = CX
        },
        oo = function(XX) {
          for (var RX = XX.length; RX && !XX[--RX];);
          for (var CX = new mA(++RX), fX = 0, aX = XX[0], nX = 1, AX = function(XX) {
              CX[fX++] = XX
            }, oX = 1; RX >= oX; ++oX)
            if (XX[oX] == aX && oX != RX) ++nX;
            else {
              if (!aX && nX > 2) {
                for (; nX > 138; nX -= 138) AX(32754);
                nX > 2 && (AX(nX > 10 ? nX - 11 << 5 | 28690 : nX - 3 << 5 | 12305), nX = 0)
              } else if (nX > 3) {
                for (AX(aX), --nX; nX > 6; nX -= 6) AX(8304);
                nX > 2 && (AX(nX - 3 << 5 | 8208), nX = 0)
              }
              for (; nX--;) AX(aX);
              nX = 1, aX = XX[oX]
            } return [CX.subarray(0, fX), RX]
        },
        io = function(XX, RX) {
          for (var CX = 0, fX = 0; RX.length > fX; ++fX) CX += XX[fX] * RX[fX];
          return CX
        },
        Lo = function(XX, RX, CX) {
          var fX = CX.length,
            aX = Ro(RX + 2);
          XX[aX] = 255 & fX, XX[aX + 1] = fX >>> 8, XX[aX + 2] = 255 ^ XX[aX], XX[aX + 3] = 255 ^ XX[aX + 1];
          for (var nX = 0; fX > nX; ++nX) XX[aX + nX + 4] = CX[nX];
          return 8 * (aX + 4 + fX)
        },
        co = function(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX, cX) {
          fo(RX, cX++, CX), ++aX[256];
          for (var dX = no(aX, 15), hX = dX[0], PX = dX[1], GX = no(nX, 15), NX = GX[0], eX = GX[1], bX = oo(hX), QX = bX[0], TX = bX[1], uX = oo(NX), jX = uX[0], SX = uX[1], zX = new mA(19), WX = 0; QX.length > WX; ++WX) zX[31 & QX[WX]]++;
          for (WX = 0; jX.length > WX; ++WX) zX[31 & jX[WX]]++;
          for (var ZX = no(zX, 7), JX = ZX[0], pX = ZX[1], BX = 19; BX > 4 && !JX[lA[BX - 1]]; --BX);
          var VX, MX, UX, FX, xX = LX + 5 << 3,
            yX = io(aX, EA) + io(nX, tA) + AX,
            kX = io(aX, hX) + io(nX, NX) + AX + 14 + 3 * BX + io(zX, JX) + (2 * zX[16] + 3 * zX[17] + 7 * zX[18]);
          if (yX >= xX && kX >= xX) return Lo(RX, cX, XX.subarray(iX, iX + LX));
          if (fo(RX, cX, 1 + (yX > kX)), cX += 2, yX > kX) {
            VX = gA(hX, PX, 0), MX = hX, UX = gA(NX, eX, 0), FX = NX;
            var mX = gA(JX, pX, 0);
            for (fo(RX, cX, TX - 257), fo(RX, cX + 5, SX - 1), fo(RX, cX + 10, BX - 4), cX += 14, WX = 0; BX > WX; ++WX) fo(RX, cX + 3 * WX, JX[lA[WX]]);
            cX += 3 * BX;
            for (var vX = [QX, jX], KX = 0; 2 > KX; ++KX) {
              var qX = vX[KX];
              for (WX = 0; qX.length > WX; ++WX) fo(RX, cX, mX[lX = 31 & qX[WX]]), cX += JX[lX], lX > 15 && (fo(RX, cX, qX[WX] >>> 5 & 127), cX += qX[WX] >>> 12)
            }
          } else VX = rA, MX = EA, UX = Xo, FX = tA;
          for (WX = 0; oX > WX; ++WX)
            if (fX[WX] > 255) {
              var lX;
              ao(RX, cX, VX[257 + (lX = fX[WX] >>> 18 & 31)]), cX += MX[lX + 257], lX > 7 && (fo(RX, cX, fX[WX] >>> 23 & 31), cX += KA[lX]);
              var YX = 31 & fX[WX];
              ao(RX, cX, UX[YX]), cX += FX[YX], YX > 3 && (ao(RX, cX, fX[WX] >>> 5 & 8191), cX += qA[YX])
            } else ao(RX, cX, VX[fX[WX]]), cX += MX[fX[WX]];
          return ao(RX, cX, VX[256]), cX + MX[256]
        },
        ho = new vA([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        Po = (new kA(0), function() {
          for (var XX = new vA(256), RX = 0; 256 > RX; ++RX) {
            for (var CX = RX, fX = 9; --fX;) CX = (1 & CX && 3988292384) ^ CX >>> 1;
            XX[RX] = CX
          }
          return XX
        }()),
        Go = function(XX, RX, CX) {
          for (; CX; ++RX) XX[RX] = CX, CX >>>= 8
        };

      function No(XX, RX) {
        var CX = "";
        if (!RX && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(XX);
        for (var fX = 0; XX.length > fX;) {
          var aX = XX[fX++];
          128 > aX || RX ? CX += String.fromCharCode(aX) : 224 > aX ? CX += String.fromCharCode((31 & aX) << 6 | 63 & XX[fX++]) : 240 > aX ? CX += String.fromCharCode((15 & aX) << 12 | (63 & XX[fX++]) << 6 | 63 & XX[fX++]) : (aX = ((15 & aX) << 18 | (63 & XX[fX++]) << 12 | (63 & XX[fX++]) << 6 | 63 & XX[fX++]) - 65536, CX += String.fromCharCode(55296 | aX >> 10, 56320 | 1023 & aX))
        }
        return CX
      }
      var eo = class {
        constructor(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var CX, fX, aX, nX;
          this._rrweb = XX, this.it = RX, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const XX = Date.now(),
              RX = XX - this.ot;
            RX > 0 ? (this.ct = Math.min(this.dt, this.ct + RX / 1e3 * this.ht), this.ot = XX) : this.ot = XX
          }, this.ft = XX => {
            if (!this.rt[XX]) {
              var RX, CX;
              this.rt[XX] = !0;
              const fX = this.vt(XX);
              null === (RX = (CX = this.it).onBlockedNode) || void 0 === RX || RX.call(CX, XX, fX)
            }
          }, this.yt = XX => {
            const RX = this.vt(XX);
            if ("svg" !== (null == RX ? void 0 : RX.nodeName) && RX instanceof Element) {
              const XX = RX.closest("svg");
              if (XX) return [this._rrweb.mirror.getId(XX), XX]
            }
            return [XX, RX]
          }, this.vt = XX => this._rrweb.mirror.CfX(XX), this.bt = XX => {
            var RX, CX, fX, aX, nX, AX, oX, iX;
            return (null !== (RX = null === (CX = XX.removes) || void 0 === CX ? void 0 : CX.length) && void 0 !== RX ? RX : 0) + (null !== (fX = null === (aX = XX.attributes) || void 0 === aX ? void 0 : aX.length) && void 0 !== fX ? fX : 0) + (null !== (nX = null === (AX = XX.texts) || void 0 === AX ? void 0 : AX.length) && void 0 !== nX ? nX : 0) + (null !== (oX = null === (iX = XX.adds) || void 0 === iX ? void 0 : iX.length) && void 0 !== oX ? oX : 0)
          }, this.throttleMutations = XX => {
            if (3 !== XX.type || 0 !== XX.data.source) return XX;
            const RX = XX.data,
              CX = this.bt(RX);
            if (RX.attributes) {
              const XX = RX.attributes.length;
              RX.attributes = RX.attributes.filter((XX => {
                const [RX] = this.yt(XX.id);
                return !this.wt.consumeRateLimit(RX) && XX
              }));
              const CX = XX - RX.attributes.length;
              var fX, aX;
              CX > 0 && (null === (fX = (aX = this.it).onDroppedAttributeMutations) || void 0 === fX || fX.call(aX, CX))
            }
            const nX = this.bt(RX);
            if (0 === nX && CX !== nX) return;
            if (this.kt) return XX;
            this.ut();
            const AX = xA(XX);
            var oX, iX;
            return AX > this.ct ? (null === (oX = (iX = this.it).onDroppedOversizedMutation) || void 0 === oX || oX.call(iX, AX), void this._t()) : (this.ct -= AX, XX)
          }, this._t = () => {
            if (this.St) return;
            const XX = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var XX, RX;
              this.St = void 0, this.st = Date.now(), null === (XX = (RX = this.it).requestFullSnapshot) || void 0 === XX || XX.call(RX)
            }), XX)
          }, this.wt = new ja({
            bucketSize: null !== (CX = this.it.bucketSize) && void 0 !== CX ? CX : 100,
            refillRate: null !== (fX = this.it.refillRate) && void 0 !== fX ? fX : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: Fa
          }), this.dt = null !== (aX = this.it.bytesBucketSize) && void 0 !== aX ? aX : 0, this.ht = null !== (nX = this.it.bytesRefillRate) && void 0 !== nX ? nX : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const AX = this.it.resyncIntervalMs;
          this.xt = ba(AX) && Number.isFinite(AX) && AX > 0 ? AX : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(XX) {
        return 0 > XX ? Math.ceil(XX) : Math.floor(XX)
      }), Number.isInteger || (Number.isInteger = function(XX) {
        return ba(XX) && isFinite(XX) && Math.floor(XX) === XX
      }), Ra && !Pa(Ra.crypto) && crypto;
      let bo = null;
      const Qo = {
        At() {
          if (!Na(bo)) return bo;
          if (bo = !0, Pa(Ra)) bo = !1;
          else try {
            const XX = "__support__";
            Qo.$t(XX, "xyz"), '"xyz"' !== Qo.Ot(XX) && (bo = !1), Qo.Pt(XX)
          } catch (XX) {
            bo = !1
          }
          return bo
        },
        Lt(XX) {
          Fa.error("sessionStorage error: ", XX)
        },
        Ot(XX) {
          try {
            return null == Ra ? void 0 : Ra.sessionStorage.getItem(XX)
          } catch (XX) {
            Qo.Lt(XX)
          }
          return null
        },
        Dt(XX) {
          try {
            return JSON.parse(Qo.Ot(XX)) || null
          } catch (XX) {}
          return null
        },
        $t(XX, RX) {
          try {
            return null == Ra || Ra.sessionStorage.setItem(XX, JSON.stringify(RX)), !0
          } catch (XX) {
            Qo.Lt(XX)
          }
          return !1
        },
        Pt(XX) {
          try {
            null == Ra || Ra.sessionStorage.removeItem(XX)
          } catch (XX) {
            Qo.Lt(XX)
          }
        }
      };
      Ma.DEBUG = !1, Ma.LIB_VERSION = "1.438.7", Ma.LIB_NAME = "web";
      var To = Ma,
        uo = class {
          constructor(XX) {
            if (!XX.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = XX.get_property.bind(XX), this.Nt = XX.persistence.set_property.bind(XX.persistence)
          }
          trackSize(XX, RX) {
            this.Nt(En, {
              sessionId: XX,
              size: this.currentTrackedSize(XX) + RX
            })
          }
          currentTrackedSize(XX) {
            const RX = this.Ft(En);
            return ha(CX = RX) && Ga(CX.sessionId) && ba(CX.size) && RX.sessionId === XX ? RX.size : 0;
            var CX
          }
        };

      function jo(XX, RX) {
        return function(XX) {
          let RX = 0;
          for (let CX = 0; XX.length > CX; CX++) RX = (RX << 5) - RX + XX.charCodeAt(CX), RX |= 0;
          return Math.abs(RX)
        }(XX) % 100 < ua(100 * RX, 0, 100, Fa)
      }
      const So = (XX, RX) => {
          if (!(XX => {
              try {
                new RegExp(XX)
              } catch (XX) {
                return !1
              }
              return !0
            })(RX)) return !1;
          try {
            return new RegExp(RX).test(XX)
          } catch (XX) {
            return !1
          }
        },
        zo = XX => XX.toLowerCase(),
        Wo = {
          exact: (XX, RX) => RX.some((RX => XX.some((XX => RX === XX)))),
          is_not: (XX, RX) => RX.every((RX => XX.every((XX => RX !== XX)))),
          regex: (XX, RX) => RX.some((RX => XX.some((XX => So(RX, XX))))),
          not_regex: (XX, RX) => RX.every((RX => XX.every((XX => !So(RX, XX))))),
          icontains: (XX, RX) => RX.map(zo).some((RX => XX.map(zo).some((XX => RX.includes(XX))))),
          not_icontains: (XX, RX) => RX.map(zo).every((RX => XX.map(zo).every((XX => !RX.includes(XX))))),
          gt: (XX, RX) => RX.some((RX => {
            const CX = parseFloat(RX);
            return !isNaN(CX) && XX.some((XX => CX > parseFloat(XX)))
          })),
          lt: (XX, RX) => RX.some((RX => {
            const CX = parseFloat(RX);
            return !isNaN(CX) && XX.some((XX => CX < parseFloat(XX)))
          }))
        },
        Zo = new Set(["is_not", "not_icontains", "not_regex"]);

      function Jo(XX, RX, CX) {
        return !XX || 0 === XX.length || XX.every((XX => {
          const fX = "person" === XX.type ? CX : RX,
            aX = null == fX ? void 0 : fX[XX.key],
            nX = XX.operator || "exact";
          if (Pa(aX) || Na(aX)) return Zo.has(nX);
          const AX = Wo[nX];
          return !!AX && !Pa(XX.value) && !Na(XX.value) && AX(ca(XX.value) ? XX.value.map(String) : [String(XX.value)], ca(aX) ? aX.map(String) : [String(aX)])
        }))
      }
      const po = xa("[SessionRecording]");

      function Bo(XX, RX) {
        return RX ? XX : "!" + XX
      }

      function Vo(XX, RX) {
        return XX === RX || XX !== "!" + RX && null
      }
      var Mo = class {
          constructor(XX, RX, CX, fX, aX, nX, AX) {
            this._instance = XX, this.Y = RX, this.tt = CX, this.et = fX, this.qt = aX, this.jt = nX, this.Bt = AX, this.zt = null, this.Ht = MA
          }
          onRemoteConfig(XX) {
            this.zt = ba(XX.sampleRate) ? XX.sampleRate : null, "any" === XX.triggerMatchType ? (this.Ut = new jA([this.tt, this.Y]), this.Ht = VA) : (this.Ut = new SA([this.tt, this.Y]), this.Ht = MA), this._instance.register_for_session({
              [CA]: XX.triggerMatchType
            }), this.Y.onConfig(XX), this.tt.onConfig(XX), this.et.onConfig(XX, ((XX, RX) => {
              this.qt("linked_flag_matched", {
                flag: XX,
                variant: RX
              }), this.Bt()
            }))
          }
          getStatus(XX) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: XX.isSampled,
              rrwebError: XX.rrwebError,
              urlTriggerMatching: XX.urlTriggerMatching,
              eventTriggerMatching: XX.eventTriggerMatching,
              linkedFlagMatching: XX.linkedFlagMatching,
              sessionId: XX.sessionId
            })
          }
          getMinimumDuration(XX) {
            const RX = this._instance.get_property("$session_recording_remote_config"),
              CX = null == RX ? void 0 : RX.minimumDurationMilliseconds;
            return ba(CX) ? CX : null
          }
          checkUrlTriggers(XX, RX, CX, fX) {
            this.Y.checkUrlTriggerConditions(RX, CX, fX, XX)
          }
          setupEventTriggerListeners(XX, RX, CX) {
            if (0 !== this.tt.K.length && ea(this.Wt)) return this.Wt = XX((XX => {
              try {
                this.tt.checkEventTriggerConditions(XX.event, CX, RX)
              } catch (XX) {
                po.error("Could not activate event trigger", XX)
              }
            })), this.Wt
          }
          makeSamplingDecisions(XX) {
            var RX;
            const CX = this.zt;
            var fX, aX;
            if (!ba(CX)) return null === (fX = this._instance.persistence) || void 0 === fX || fX.unregister("$session_is_sampled"), void(null === (aX = this._instance.persistence) || void 0 === aX || aX.unregister("$replay_sample_rate"));
            const nX = this._instance.get_property(wn),
              AX = this._instance.get_property("$replay_sample_rate"),
              oX = Vo(nX, XX),
              iX = ba(AX) && AX !== CX,
              LX = Pa(AX) && nX === XX,
              cX = iX || LX || !Qa(oX),
              dX = cX ? jo(XX, CX) : oX;
            cX && (dX ? this.qt("sampled") : po.warn(`Sample rate (${CX}) has determined that this sessionId (${XX}) will not be sent to the server.`)), null === (RX = this._instance.persistence) || void 0 === RX || RX.register({
              $session_is_sampled: Bo(XX, dX),
              $replay_sample_rate: Na(AX) && nX === XX ? null : CX
            })
          }
          ensureSamplingDecision(XX) {
            if (!ba(this.zt)) return;
            const RX = this._instance.get_property(wn);
            Qa(Vo(RX, XX)) || this.makeSamplingDecisions(XX)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var XX, RX, CX, fX, aX;
            null === (XX = this._instance.persistence) || void 0 === XX || XX.unregister("$session_recording_event_trigger_activated_session"), null === (RX = this._instance.persistence) || void 0 === RX || RX.unregister("$session_recording_url_trigger_activated_session"), null === (CX = this._instance.persistence) || void 0 === CX || CX.unregister("$session_is_sampled"), null === (fX = this._instance.persistence) || void 0 === fX || fX.unregister("$replay_sample_rate"), null === (aX = this._instance.persistence) || void 0 === aX || aX.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(XX) {}
          hasPendingTriggers(XX) {
            var RX;
            return (null === (RX = this.Ut) || void 0 === RX ? void 0 : RX.triggerStatus(XX)) === NA
          }
          getPendingTriggerConditions(XX) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(XX)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(XX)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((XX => {
              let {
                status: RX
              } = XX;
              return RX === NA
            })).map((XX => {
              let {
                label: RX
              } = XX;
              return RX
            }))
          }
          stop() {
            var XX;
            null === (XX = this.Wt) || void 0 === XX || XX.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        Uo = class {
          constructor(XX, RX, CX, fX, aX) {
            this._instance = XX, this.Y = RX, this.qt = CX, this.Vt = fX, this.Bt = aX, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(XX) {
            XX.triggerGroups && 0 !== XX.triggerGroups.length ? (this.Jt(XX.triggerGroups), this._instance.register_for_session({
              [CA]: "v2_trigger_groups",
              [fA]: XX.triggerGroups.length
            }), this.Y.onConfig(XX)) : po.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(XX) {
            return function(XX) {
              if (XX.rrwebError) return PA;
              if (!XX.receivedFlags) return dA;
              if (!XX.isRecordingEnabled) return iA;
              if (XX.urlTriggerMatching.urlBlocked) return hA;
              const RX = XX.triggerGroupMatchers,
                CX = XX.triggerGroupSamplingResults;
              if (0 === RX.length) return iA;
              let fX = !1,
                aX = !1;
              for (const nX of RX) {
                const RX = nX.triggerStatus(XX.sessionId);
                if ("trigger_activated" === RX) {
                  const XX = nX.group.id,
                    RX = CX.get(XX);
                  Pa(RX) ? Fa.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: XX
                  }) : !0 === RX && (aX = !0)
                } else "trigger_pending" === RX && (fX = !0)
              }
              return aX ? LA : fX ? dA : iA
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: XX.isSampled,
              rrwebError: XX.rrwebError,
              urlTriggerMatching: XX.urlTriggerMatching,
              eventTriggerMatching: XX.eventTriggerMatching,
              linkedFlagMatching: XX.linkedFlagMatching,
              sessionId: XX.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(XX.sessionId)
            })
          }
          getMinimumDuration(XX) {
            let RX = null;
            for (const CX of this.Gt)
              if ("trigger_activated" === CX.triggerStatus(XX)) {
                const XX = CX.group.minDurationMs;
                ba(XX) && (Na(RX) || RX > XX) && (RX = XX)
              } return RX
          }
          checkUrlTriggers(XX, RX, CX, fX) {
            this.Y.checkUrlBlocklist(RX, CX);
            for (const aX of this.Gt) aX.checkUrlTriggerConditions(RX, CX, (RX => {
              this.Kt(aX, void 0) && (aX.activateTrigger(RX, XX), this.updateActiveTriggers(XX), this.Bt(RX))
            }), XX)
          }
          setupEventTriggerListeners(XX, RX, CX) {
            return this.Wt = XX((XX => {
              var CX;
              if (this.Zt) return po.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (CX = this.Wt) || void 0 === CX || CX.call(this), void(this.Wt = void 0);
              try {
                for (const CX of this.Gt) CX.checkEventTriggerConditions(XX.event, (fX => {
                  if (!this.Kt(CX, XX.properties)) return;
                  const aX = (CX.group.conditions.events || []).filter((RX => RX.name === XX.event)),
                    nX = this._instance.get_property(Ia);
                  aX.some((RX => !RX.properties || 0 === RX.properties.length || Jo(RX.properties, XX.properties, nX))) && (CX.activateTrigger(fX, RX), this.updateActiveTriggers(RX), this.Bt(fX))
                }), RX)
              } catch (XX) {
                po.error("Could not activate event trigger for trigger groups", XX)
              }
            })), this.Wt
          }
          makeSamplingDecisions(XX) {
            for (const CX of this.Gt) {
              var RX;
              const fX = CX.group,
                aX = fX.id,
                nX = fX.sampleRate,
                AX = "$posthog_sr_group_sampling_" + aX,
                oX = this._instance.get_property(AX);
              let iX = null,
                LX = !1,
                cX = !1,
                dX = !1;
              if (ha(oX)) {
                const RX = oX.sessionId,
                  CX = oX.sampleRate,
                  fX = oX.sampled;
                LX = "string" == typeof RX && RX !== XX, cX = ba(CX) && CX !== nX, iX = RX === XX && ba(CX) && CX === nX && Qa(fX) ? fX : null
              } else iX = oX === XX || null, LX = "string" == typeof oX && oX !== XX, dX = oX === XX;
              const hX = LX || cX || dX || !Qa(iX),
                PX = hX ? jo(XX + aX, nX) : iX;
              hX && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: aX,
                group_name: fX.name,
                sampleRate: nX,
                isSampled: PX
              }), this.Qt.set(aX, PX), null === (RX = this._instance.persistence) || void 0 === RX || RX.register({
                [AX]: {
                  sessionId: XX,
                  sampleRate: nX,
                  sampled: PX
                }
              })
            }
            this.updateActiveTriggers(XX)
          }
          ensureSamplingDecision(XX) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var XX, RX, CX;
            null === (XX = this._instance.persistence) || void 0 === XX || XX.unregister("$session_is_sampled"), null === (RX = this._instance.persistence) || void 0 === RX || RX.unregister("$replay_sample_rate"), null === (CX = this._instance.persistence) || void 0 === CX || CX.unregister("$session_past_minimum_duration");
            for (const AX of this.Gt) {
              var fX, aX, nX;
              const XX = AX.group.id;
              null === (fX = this._instance.persistence) || void 0 === fX || fX.unregister("$posthog_sr_group_event_trigger_" + XX), null === (aX = this._instance.persistence) || void 0 === aX || aX.unregister("$posthog_sr_group_url_trigger_" + XX), null === (nX = this._instance.persistence) || void 0 === nX || nX.unregister("$posthog_sr_group_sampling_" + XX)
            }
          }
          updateActiveTriggers(XX) {
            const RX = [];
            for (const CX of this.Gt) {
              const fX = CX.group,
                aX = fX.id,
                nX = "trigger_activated" === CX.triggerStatus(XX),
                AX = !0 === this.Qt.get(aX);
              nX && RX.push({
                id: aX,
                name: fX.name,
                matched: !0,
                sampled: AX
              })
            }
            this._instance.register_for_session({
              [XA]: RX
            })
          }
          hasPendingTriggers(XX) {
            for (const RX of this.Gt)
              if ("trigger_pending" === RX.triggerStatus(XX)) return !0;
            return !1
          }
          getPendingTriggerConditions(XX) {
            return this.Gt.flatMap((RX => "trigger_pending" !== RX.triggerStatusNoSideEffects(XX) ? [] : RX.getPendingTriggerConditions(XX).map((XX => `trigger group "${RX.group.name}": ${XX}`))))
          }
          stop() {
            var XX;
            null === (XX = this.Wt) || void 0 === XX || XX.call(this), this.Wt = void 0, this.Gt.forEach((XX => XX.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(XX, RX) {
            const CX = XX.group.conditions.properties;
            return !CX || 0 === CX.length || Jo(CX, RX, this._instance.get_property(Ia))
          }
          Jt(XX) {
            this.Gt.forEach((XX => XX.stop())), this.Gt = [], this.Qt.clear();
            for (const RX of XX) {
              const XX = new BA(this._instance, RX, ((XX, CX) => {
                this.qt("linked_flag_matched", {
                  flag: XX,
                  variant: CX,
                  group_id: RX.id,
                  group_name: RX.name
                }), this.Bt()
              }));
              this.Gt.push(XX)
            }
          }
        };
      const Fo = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        xo = 1e5,
        yo = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        ko = [],
        mo = () => !1,
        vo = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        Ko = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        qo = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        Yo = "Accommodation AdministrativeArea Country Place State".split(" "),
        Do = {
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
            potentialAction: Ko,
            publisher: qo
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
            item: ko
          },
          Offer: {
            seller: qo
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
            manufacturer: qo,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: qo,
            areaServed: Yo,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: ko
          }
        },
        Io = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), Do.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), Do.Event],
          [qo, Do.Organization],
          [Yo, Do.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), Do.Product]
        ];

      function wo(XX, RX) {
        return ia.call(XX, RX) ? XX[RX] : void 0
      }

      function Ho(XX) {
        const RX = typeof XX;
        return Na(XX) || "string" === RX || "number" === RX || "boolean" === RX
      }

      function so(XX, RX) {
        return RX && function(XX) {
          return Ga(XX) && /^(https?:\/\/|\/|\.\.?\/)/i.test(XX.trim())
        }(XX) ? RX(XX.trim()) || void 0 : XX
      }

      function Oo(XX, RX) {
        return ca(XX) && XX.every(Ho) ? XX.map((XX => so(XX, RX))).filter((XX => !Pa(XX))) : Ho(XX) ? so(XX, RX) : void 0
      }

      function go(XX, RX) {
        if ("string" != typeof XX) return;
        const CX = XX.trim(),
          fX = CX.indexOf("#"),
          aX = 0 > fX ? CX : CX.slice(fX + 1);
        if (aX && !(0 > fX && (/^[a-z][a-z\d+.-]*:/i.test(CX) || CX.includes("/") || CX.includes("?")))) try {
          return RX(aX) ? aX : void 0
        } catch (XX) {
          return
        }
      }

      function Eo(XX) {
        if (ia.call(Do, XX)) return Do[XX];
        for (const [RX, CX] of Io)
          if (RX.includes(XX)) return CX
      }

      function to(XX, RX, CX) {
        Object.defineProperty(XX, RX, {
          configurable: !0,
          enumerable: !0,
          value: CX,
          writable: !0
        })
      }

      function ro(XX, RX, CX, fX) {
        if (ca(XX)) {
          const aX = XX.map((XX => ro(XX, RX, CX, fX))).filter((XX => !Pa(XX)));
          return aX.length ? aX : void 0
        }
        return Xi(XX, RX, CX, fX) || void 0
      }

      function Xi(XX, RX, CX, fX) {
        if (!ha(XX) || ! function(XX) {
            return XX.remainingNodes ? (XX.remainingNodes--, !0) : (XX.exceeded = !0, !1)
          }(CX)) return null;
        const aX = wo(XX, "@type"),
          nX = function(XX) {
            const RX = new Set,
              CX = "string" == typeof XX ? [XX] : ca(XX) ? XX : [],
              fX = [];
            for (const aX of CX) {
              if ("string" != typeof aX) continue;
              const XX = aX.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= XX.length && yo.test(XX) && !RX.has(XX) && (RX.add(XX), fX.push(XX), 20 === fX.length)) break
            }
            return fX
          }(aX),
          AX = nX.filter((XX => !!Eo(XX) && (!fX || !fX.length || fX.includes(XX)))),
          oX = {};
        for (const LX of vo) {
          const fX = "@type" === LX ? nX.length ? "string" == typeof aX ? nX[0] : nX : void 0 : "@id" === LX ? go(wo(XX, LX), RX) : Oo(wo(XX, LX), CX.maskUrl);
          Pa(fX) || to(oX, LX, fX)
        }
        for (const LX of AX) {
          const fX = Eo(LX);
          for (const aX of Object.keys(fX)) {
            const nX = wo(XX, aX),
              AX = fX[aX];
            if (!0 === AX) {
              const XX = Oo(nX, CX.maskUrl);
              Pa(XX) || to(oX, aX, XX)
            } else {
              const XX = ro(nX, RX, CX, AX);
              Pa(XX) || to(oX, aX, XX)
            }
          }
        }
        const iX = ro(wo(XX, "@graph"), RX, CX);
        return Pa(iX) || to(oX, "@graph", iX), Object.keys(oX).length ? oX : null
      }

      function Ri(XX, RX, CX) {
        if (!ha(XX)) return null;
        const aX = wo(XX, "@context");
        if ("string" != typeof aX || !/^https?:\/\/schema\.org\/?$/.test(aX)) return null;
        const nX = Xi(XX, RX, CX);
        return nX ? fX({
          "@context": "https://schema.org"
        }, nX) : null
      }

      function Ci(XX) {
        var RX;
        return "SCRIPT" === XX.nodeName && "application/ld+json" === (null === (RX = XX.getAttribute("type")) || void 0 === RX ? void 0 : RX.trim().toLowerCase())
      }

      function fi(XX, RX, CX) {
        if ("string" == typeof RX ? XX.classList.contains(RX) : RX && Array.from(XX.classList).some((XX => (RX.lastIndex = 0, RX.test(XX))))) return !0;
        try {
          return !!CX && XX.matches(CX)
        } catch (XX) {
          return !1
        }
      }

      function ai(XX, RX, CX) {
        for (let fX = XX; fX;) {
          if (fi(fX, RX, CX)) return !0;
          const XX = fX.parentNode;
          fX = fX.parentElement || (XX && XX.nodeType === XX.DOCUMENT_FRAGMENT_NODE ? XX.host : null)
        }
        return !1
      }

      function ni(XX) {
        return Ci(XX) ? [XX] : XX.nodeType !== XX.ELEMENT_NODE ? [] : Array.from(XX.querySelectorAll("script")).filter(Ci)
      }

      function Ai(XX) {
        return ha(XX) ? XX.network_timing : XX
      }
      const oi = xa("[SessionRecording]"),
        ii = [1, 2, 3, 4, 5, 6, 7, 12],
        Li = XX => ({
          rrwebMethod: XX,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function ci() {
        var XX;
        return null == Aa || null === (XX = Aa.__PosthogExtensions__) || void 0 === XX ? void 0 : XX.rrweb
      }

      function di() {
        var XX;
        return null === (XX = ci()) || void 0 === XX ? void 0 : XX.record
      }

      function Pi(XX) {
        try {
          return JSON.stringify(XX)
        } catch (RX) {
          if (RX instanceof RangeError) throw RX;
          return JSON.stringify(XX, UA())
        }
      }

      function Gi(XX) {
        return No(function(XX, RX) {
          void 0 === RX && (RX = {});
          var CX = function() {
              var XX = 4294967295;
              return {
                p(RX) {
                  for (var CX = XX, fX = 0; RX.length > fX; ++fX) CX = Po[255 & CX ^ RX[fX]] ^ CX >>> 8;
                  XX = CX
                },
                d: () => 4294967295 ^ XX
              }
            }(),
            fX = XX.length;
          CX.p(XX);
          var aX, nX, AX, oX, iX = (oX = 10 + ((aX = RX).filename && aX.filename.length + 1 || 0), function(XX, RX, CX, fX, aX, nX) {
              var AX = XX.length,
                oX = new kA(fX + AX + 5 * (1 + Math.floor(AX / 7e3)) + 8),
                iX = oX.subarray(fX, oX.length - 8),
                LX = 0;
              if (!RX || 8 > AX)
                for (var cX = 0; AX >= cX; cX += 65535) {
                  var dX = cX + 65535;
                  AX > dX ? LX = Lo(iX, LX, XX.subarray(cX, dX)) : (iX[cX] = nX, LX = Lo(iX, LX, XX.subarray(cX, AX)))
                } else {
                  for (var hX = ho[RX - 1], PX = hX >>> 13, GX = 8191 & hX, NX = (1 << CX) - 1, eX = new mA(32768), bX = new mA(NX + 1), QX = Math.ceil(CX / 3), TX = 2 * QX, uX = function(RX) {
                      return (XX[RX] ^ XX[RX + 1] << QX ^ XX[RX + 2] << TX) & NX
                    }, jX = new vA(25e3), SX = new mA(288), zX = new mA(32), WX = 0, ZX = 0, JX = (cX = 0, 0), pX = 0, BX = 0; AX > cX; ++cX) {
                    var VX = uX(cX),
                      MX = 32767 & cX,
                      UX = bX[VX];
                    if (eX[MX] = UX, bX[VX] = MX, cX >= pX) {
                      var FX = AX - cX;
                      if ((WX > 7e3 || JX > 24576) && FX > 423) {
                        LX = co(XX, iX, 0, jX, SX, zX, ZX, JX, BX, cX - BX, LX), JX = WX = ZX = 0, BX = cX;
                        for (var xX = 0; 286 > xX; ++xX) SX[xX] = 0;
                        for (xX = 0; 30 > xX; ++xX) zX[xX] = 0
                      }
                      var yX = 2,
                        kX = 0,
                        mX = GX,
                        vX = MX - UX & 32767;
                      if (FX > 2 && VX == uX(cX - vX))
                        for (var KX = Math.min(PX, FX) - 1, qX = Math.min(32767, cX), lX = Math.min(258, FX); qX >= vX && --mX && MX != UX;) {
                          if (XX[cX + yX] == XX[cX + yX - vX]) {
                            for (var YX = 0; lX > YX && XX[cX + YX] == XX[cX + YX - vX]; ++YX);
                            if (YX > yX) {
                              if (yX = YX, kX = vX, YX > KX) break;
                              var DX = Math.min(vX, YX - 2),
                                IX = 0;
                              for (xX = 0; DX > xX; ++xX) {
                                var wX = cX - vX + xX + 32768 & 32767,
                                  HX = wX - eX[wX] + 32768 & 32767;
                                HX > IX && (IX = HX, UX = wX)
                              }
                            }
                          }
                          vX += (MX = UX) - (UX = eX[MX]) + 32768 & 32767
                        }
                      if (kX) {
                        jX[JX++] = 268435456 | IA[yX] << 18 | wA[kX];
                        var sX = 31 & IA[yX],
                          OX = 31 & wA[kX];
                        ZX += KA[sX] + qA[OX], ++SX[257 + sX], ++zX[OX], pX = cX + yX, ++WX
                      } else jX[JX++] = XX[cX], ++SX[XX[cX]]
                    }
                  }
                  LX = co(XX, iX, nX, jX, SX, zX, ZX, JX, BX, cX - BX, LX)
                }
              return Co(oX, 0, fX + Ro(LX) + 8)
            }(nX = XX, null == (AX = RX).level ? 6 : AX.level, null == AX.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(nX.length)))) : 12 + AX.mem, oX, 0, !0)),
            LX = iX.length;
          return function(XX, RX) {
            var CX = RX.filename;
            if (XX[0] = 31, XX[1] = 139, XX[2] = 8, XX[8] = 2 > RX.level ? 4 : 9 == RX.level ? 2 : 0, XX[9] = 3, 0 != RX.mtime && Go(XX, 4, Math.floor(new Date(RX.mtime || Date.now()) / 1e3)), CX) {
              XX[3] = 8;
              for (var fX = 0; CX.length >= fX; ++fX) XX[fX + 10] = CX.charCodeAt(fX)
            }
          }(iX, RX), Go(iX, LX - 8, CX.d()), Go(iX, LX - 4, fX), iX
        }(function(XX) {
          var RX = XX.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(XX);
          for (var CX = new kA(XX.length + (XX.length >>> 1)), fX = 0, aX = function(XX) {
              CX[fX++] = XX
            }, nX = 0; RX > nX; ++nX) {
            if (fX + 5 > CX.length) {
              var AX = new kA(fX + 8 + (RX - nX << 1));
              AX.set(CX), CX = AX
            }
            var oX = XX.charCodeAt(nX);
            128 > oX ? aX(oX) : 2048 > oX ? (aX(192 | oX >>> 6), aX(128 | 63 & oX)) : oX > 55295 && 57344 > oX ? (aX(240 | (oX = 65536 + (1047552 & oX) | 1023 & XX.charCodeAt(++nX)) >>> 18), aX(128 | oX >>> 12 & 63), aX(128 | oX >>> 6 & 63), aX(128 | 63 & oX)) : (aX(224 | oX >>> 12), aX(128 | oX >>> 6 & 63), aX(128 | 63 & oX))
          }
          return Co(CX, 0, fX)
        }(Pi(XX))), !0)
      }

      function Ni(XX) {
        return ei.apply(this, arguments)
      }

      function ei() {
        return ei = nX((function*(XX) {
          const RX = yield function(XX) {
            return Ba.apply(this, arguments)
          }(Pi(XX), To.DEBUG, {
            rethrow: !0
          });
          return No(new Uint8Array(yield RX.arrayBuffer()), !0)
        })), ei.apply(this, arguments)
      }
      let bi, Qi;
      const Ti = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let ui = !1;

      function ji(XX) {
        var RX;
        return ca(XX) && 0 === XX.length ? (bi = null !== (RX = bi) && void 0 !== RX ? RX : Gi([]), bi) : Gi(XX)
      }

      function Si(XX) {
        return zi.apply(this, arguments)
      }

      function zi() {
        return (zi = nX((function*(XX) {
          var RX;
          return ca(XX) && 0 === XX.length ? bi || (Qi = null !== (RX = Qi) && void 0 !== RX ? RX : Ni([]).then((XX => (bi = XX, XX))).catch((XX => {
            throw bi = void 0, Qi = void 0, XX
          })), Qi) : Ni(XX)
        }))).apply(this, arguments)
      }

      function Wi(XX) {
        return Ti && !ui && function(XX) {
          return 2 === XX.type || 3 === XX.type && (0 === XX.data.source || 8 === XX.data.source)
        }(XX)
      }

      function Zi(XX) {
        return {
          event: XX,
          size: xA(XX)
        }
      }

      function Ji(XX, RX) {
        return fX(fX({}, XX), {}, {
          data: RX,
          cv: "2024-10"
        })
      }

      function Bi(XX, RX) {
        return fX(fX({}, XX), {}, {
          cv: "2024-10",
          data: fX(fX({}, XX.data), RX)
        })
      }

      function Vi(XX) {
        try {
          if (2 === XX.type) return Zi(Ji(XX, Gi(XX.data)));
          if (3 === XX.type && 0 === XX.data.source) return Zi(Bi(XX, {
            texts: ji(XX.data.texts),
            attributes: ji(XX.data.attributes),
            removes: ji(XX.data.removes),
            adds: ji(XX.data.adds)
          }));
          if (3 === XX.type && 8 === XX.data.source) return Zi(Bi(XX, {
            adds: XX.data.adds ? Gi(XX.data.adds) : void 0,
            removes: XX.data.removes ? Gi(XX.data.removes) : void 0
          }))
        } catch (XX) {
          oi.warn("could not compress event - will use uncompressed event", XX)
        }
        return {
          event: XX,
          size: FA(XX)
        }
      }

      function Mi() {
        return (Mi = nX((function*(XX) {
          try {
            if (2 === XX.type) return Zi(Ji(XX, yield Ni(XX.data)));
            if (3 === XX.type && 0 === XX.data.source) {
              const [RX, CX, fX, aX] = yield Promise.all([Si(XX.data.texts), Si(XX.data.attributes), Si(XX.data.removes), Si(XX.data.adds)]);
              return Zi(Bi(XX, {
                texts: RX,
                attributes: CX,
                removes: fX,
                adds: aX
              }))
            }
            if (3 === XX.type && 8 === XX.data.source) {
              const [RX, CX] = yield Promise.all([XX.data.adds ? Ni(XX.data.adds) : void 0, XX.data.removes ? Ni(XX.data.removes) : void 0]);
              return Zi(Bi(XX, {
                adds: RX,
                removes: CX
              }))
            }
          } catch (RX) {
            return (XX => {
              if (!XX || "object" != typeof XX) return !1;
              const RX = "name" in XX ? String(XX.name) : "";
              return (XX => !(!XX || "object" != typeof XX) && "NotReadableError" === ("name" in XX ? String(XX.name) : ""))(XX) || RX === za
            })(RX) && (ui = !0), oi.warn("could not compress event asynchronously - trying synchronous compression", RX), Vi(XX)
          }
          return {
            event: XX,
            size: FA(XX)
          }
        }))).apply(this, arguments)
      }

      function Ui(XX, RX) {
        return 5 === XX.type && XX.data.tag === RX
      }

      function Fi(XX) {
        return Ui(XX, "sessionIdle")
      }

      function xi(XX) {
        return Ui(XX, "$session_ending")
      }

      function yi(XX) {
        return Ui(XX, "$session_starting")
      }
      var ki = class {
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
          return Vo(this._instance.get_property(wn), this.sessionId)
        }
        get zt() {
          var XX;
          const RX = null === (XX = this.ne) || void 0 === XX ? void 0 : XX.sampleRate;
          return ba(RX) ? RX : null
        }
        get ie() {
          var XX, RX;
          return null !== (XX = null === (RX = this.re) || void 0 === RX ? void 0 : RX.getMinimumDuration(this.sessionId)) && void 0 !== XX ? XX : null
        }
        constructor(XX, RX) {
          this._instance = XX, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (XX, RX, CX) => {
            var fX, aX, nX, AX;
            if (!CX) return;
            if (XX === this.Xt && RX === this.je) return;
            const oX = !CX.noSessionId && (CX.activityTimeout || CX.sessionPastMaximumLength),
              iX = this.Xt,
              LX = this.je;
            var cX;
            if (oX && this.Vt("$session_ending", {
                currentSessionId: iX,
                currentWindowId: LX,
                nextSessionId: XX,
                nextWindowId: RX,
                changeReason: CX,
                lastActivityTimestamp: this.le,
                flushed_size: null === (cX = this.Be) || void 0 === cX ? void 0 : cX.currentTrackedSize(iX)
              }), null === (fX = this._instance.persistence) || void 0 === fX || fX.unregister("$debug_first_full_snapshot_timestamp"), null === (aX = ci()) || void 0 === aX || null === (nX = aX.resetMaxDepthState) || void 0 === nX || nX.call(aX), this.Vt("$session_id_change", {
                sessionId: XX,
                windowId: RX,
                changeReason: CX
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === XX && this.je === RX)) {
              const RX = this.Xt !== XX && !1 !== this.de;
              this.de = "unknown", this.He(RX)
            }
            oX && this.Vt("$session_starting", {
              previousSessionId: iX,
              previousWindowId: LX,
              nextSessionId: XX,
              nextWindowId: RX,
              changeReason: CX,
              lastActivityTimestamp: this.le
            }), null === (AX = this.re) || void 0 === AX || AX.makeSamplingDecisions(XX)
          }, this.Ue = !1, this.We = () => {
            var XX;
            return (null === (XX = this._instance.persistence) || void 0 === XX ? void 0 : XX.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var XX, RX;
            if (0 === this.Rt.data.length) return null;
            const CX = null === (XX = this.Rt.data[0]) || void 0 === XX ? void 0 : XX.timestamp,
              fX = null === (RX = this.Rt.data[this.Rt.data.length - 1]) || void 0 === RX ? void 0 : RX.timestamp;
            return ba(CX) && ba(fX) ? fX - CX : null
          }, this.Ge = () => {
            var XX, RX;
            const CX = this.ie;
            if (!ba(CX)) return !1;
            if (null === (XX = null === (RX = this._instance.config.session_recording) || void 0 === RX ? void 0 : RX.strictMinimumDuration) || void 0 === XX || !XX) {
              const XX = this.Qe;
              return ba(XX) && XX >= 0 && CX > XX
            }
            if (this.We()) return !1;
            const fX = this.Ve();
            return !!Na(fX) || CX > fX || (null === (aX = this._instance.persistence) || void 0 === aX || aX.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var aX
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == fa ? void 0 : fa.visibilityState) && ("visible" === fa.visibilityState && (this.Je = !0), this.Vt("window " + fa.visibilityState, {}))
          }, this.Je = null == RX || RX;
          const {
            sessionId: CX,
            windowId: fX,
            sessionStartTimestamp: aX
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = CX, this.je = fX, this._sessionStartTimestamp = aX, this.et = new JA(this._instance), this.Y = new ZA(this._instance), this.tt = new pA(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || oi.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new uo(this._instance)
        }
        setDocumentWasEverVisible(XX) {
          XX && (this.Je = !0)
        }
        get ln() {
          var XX, RX, CX, fX, aX, nX, AX, oX, iX;
          const LX = null === (XX = this.ne) || void 0 === XX ? void 0 : XX.masking,
            cX = {
              maskAllInputs: null === (RX = this._instance.config.session_recording) || void 0 === RX ? void 0 : RX.maskAllInputs,
              maskTextSelector: null === (CX = this._instance.config.session_recording) || void 0 === CX ? void 0 : CX.maskTextSelector,
              blockSelector: null === (fX = this._instance.config.session_recording) || void 0 === fX ? void 0 : fX.blockSelector,
              maskAllElementAttributes: null === (aX = this._instance.config.session_recording) || void 0 === aX ? void 0 : aX.maskAllElementAttributes
            },
            dX = null !== (nX = null == cX ? void 0 : cX.maskAllInputs) && void 0 !== nX ? nX : null == LX ? void 0 : LX.maskAllInputs,
            hX = null !== (AX = null == cX ? void 0 : cX.maskTextSelector) && void 0 !== AX ? AX : null == LX ? void 0 : LX.maskTextSelector,
            PX = null !== (oX = null == cX ? void 0 : cX.blockSelector) && void 0 !== oX ? oX : null == LX ? void 0 : LX.blockSelector,
            GX = null !== (iX = null == cX ? void 0 : cX.maskAllElementAttributes) && void 0 !== iX ? iX : null == LX ? void 0 : LX.maskAllElementAttributes;
          return Pa(dX) && Pa(hX) && Pa(PX) && Pa(GX) ? void 0 : {
            maskAllInputs: null == dX || dX,
            maskTextSelector: hX,
            blockSelector: PX,
            maskAllElementAttributes: GX
          }
        }
        un() {
          var XX;
          if (this.xe) return;
          const RX = null === (XX = this.ne) || void 0 === XX ? void 0 : XX.masking;
          if (ea(RX)) return;
          const CX = this._instance.config.session_recording,
            fX = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((XX => {
              const fX = null == CX ? void 0 : CX[XX],
                aX = RX[XX];
              return !Pa(fX) && fX !== aX
            }));
          0 !== fX.length && (this.xe = !0, oi.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + fX.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == CX ? void 0 : CX.maskAllInputs,
              maskTextSelector: null == CX ? void 0 : CX.maskTextSelector,
              blockSelector: null == CX ? void 0 : CX.blockSelector,
              maskAllElementAttributes: null == CX ? void 0 : CX.maskAllElementAttributes
            },
            project: RX
          }))
        }
        get cn() {
          var XX;
          return ua(null === (XX = this._instance.config.session_recording.canvasCapture) || void 0 === XX ? void 0 : XX.resolutionScale, .1, 1, xa("canvas recording resolution scale"), 1)
        }
        get dn() {
          var XX, RX, CX, fX, aX, nX, AX;
          const oX = this._instance.config.session_recording.captureCanvas,
            iX = null === (XX = this.ne) || void 0 === XX ? void 0 : XX.canvasRecording,
            LX = null !== (RX = null !== (CX = null == oX ? void 0 : oX.recordCanvas) && void 0 !== CX ? CX : null == iX ? void 0 : iX.enabled) && void 0 !== RX && RX,
            cX = null !== (fX = null !== (aX = null == oX ? void 0 : oX.canvasFps) && void 0 !== aX ? aX : null == iX ? void 0 : iX.fps) && void 0 !== fX ? fX : 4;
          let dX = null !== (nX = null !== (AX = null == oX ? void 0 : oX.canvasQuality) && void 0 !== AX ? AX : null == iX ? void 0 : iX.quality) && void 0 !== nX ? nX : .4;
          if ("string" == typeof dX) {
            const XX = parseFloat(dX);
            dX = isNaN(XX) ? .4 : XX
          }
          return {
            enabled: LX,
            fps: ua(cX, 0, 12, xa("canvas recording fps"), 4),
            quality: ua(dX, 0, 1, xa("canvas recording quality"), .4)
          }
        }
        get hn() {
          var XX;
          const RX = !!(null === (XX = this.ne) || void 0 === XX ? void 0 : XX.consoleLogRecordingEnabled),
            CX = this._instance.config.enable_recording_console_log;
          return null != CX ? CX : RX
        }
        get zd() {
          var XX, RX, CX;
          const fX = null === (XX = this.ne) || void 0 === XX ? void 0 : XX.networkPayloadCapture,
            aX = {
              recordHeaders: null === (RX = this._instance.config.session_recording) || void 0 === RX ? void 0 : RX.recordHeaders,
              recordBody: null === (CX = this._instance.config.session_recording) || void 0 === CX ? void 0 : CX.recordBody
            },
            nX = (null == aX ? void 0 : aX.recordHeaders) || (null == fX ? void 0 : fX.recordHeaders),
            AX = (null == aX ? void 0 : aX.recordBody) || (null == fX ? void 0 : fX.recordBody),
            oX = Ai(this._instance.config.capture_performance),
            iX = Ai(null == fX ? void 0 : fX.capturePerformance),
            LX = !!(Qa(oX) ? oX : iX);
          return nX || AX || LX ? {
            recordHeaders: nX,
            recordBody: AX,
            recordPerformance: LX
          } : void 0
        }
        vn() {
          var XX, RX;
          const CX = [],
            aX = null === (XX = Aa.__PosthogExtensions__) || void 0 === XX || null === (XX = XX.rrwebPlugins) || void 0 === XX ? void 0 : XX.getRecordConsolePlugin;
          aX && this.hn && CX.push(aX());
          const nX = null === (RX = Aa.__PosthogExtensions__) || void 0 === RX || null === (RX = RX.rrwebPlugins) || void 0 === RX ? void 0 : RX.getRecordNetworkPlugin;
          if (this.zd && da(nX))
            if (!ma.includes(aa.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const XX = da(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              CX.push(nX(fX(fX({}, ((XX, RX, CX) => {
                const aX = {
                    payloadSizeLimitBytes: Rn.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...Rn.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...RX.payloadHostDenyList || [], ...Rn.payloadHostDenyList]
                  },
                  nX = !1 !== XX.session_recording.recordHeaders && RX.recordHeaders,
                  AX = !1 !== XX.session_recording.recordBody && RX.recordBody,
                  oX = !1 !== XX.capture_performance && RX.recordPerformance,
                  iX = (XX => {
                    const RX = Xn(XX);
                    return XX => ((null == XX ? void 0 : XX.requestBody) && (XX.requestBody = Ln(XX.requestBody, XX.requestHeaders, RX, "Request")), (null == XX ? void 0 : XX.responseBody) && (XX.responseBody = Ln(XX.responseBody, XX.responseHeaders, RX, "Response")), XX)
                  })(aX),
                  LX = RX => {
                    return iX(((XX, RX, CX) => {
                      var fX;
                      if (null == CX ? void 0 : CX(XX.name)) return;
                      const aX = va(XX.name);
                      let nX = 0 === RX.indexOf("http") ? null === (fX = va(RX)) || void 0 === fX ? void 0 : fX.pathname : RX;
                      "/" === nX && (nX = "");
                      const AX = null == aX ? void 0 : aX.pathname.replace(nX || "", "");
                      return aX && AX && An.some((XX => 0 === AX.indexOf(XX))) ? void 0 : XX
                    })((nn((fX = RX).requestHeaders), nn(fX.responseHeaders), fX), XX.api_host, CX));
                    var fX
                  },
                  cX = da(XX.session_recording.maskNetworkRequestFn);
                return cX && da(XX.session_recording.maskCapturedNetworkRequestFn) ? Fa.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : cX && (XX.session_recording.maskCapturedNetworkRequestFn = RX => {
                  const CX = XX.session_recording.maskNetworkRequestFn({
                    url: RX.name
                  });
                  return !CX && RX.isInitial ? CX : fX(fX({}, RX), {}, {
                    name: null == CX ? void 0 : CX.url
                  })
                }), aX.maskRequestFn = da(XX.session_recording.maskCapturedNetworkRequestFn) ? RX => {
                  var CX, fX;
                  const aX = LX(RX);
                  if (!aX) return;
                  const nX = aX.isInitial ? {
                      name: "",
                      entryType: aX.entryType,
                      startTime: aX.startTime,
                      duration: aX.duration,
                      endTime: aX.endTime,
                      timeOrigin: aX.timeOrigin,
                      timestamp: aX.timestamp,
                      isInitial: !0
                    } : void 0,
                    AX = null === (CX = (fX = XX.session_recording).maskCapturedNetworkRequestFn) || void 0 === CX ? void 0 : CX.call(fX, aX);
                  return ea(AX) && nX ? (dn.add(nX), nX) : null != AX ? AX : void 0
                } : XX => function(XX) {
                  if (!Pa(XX)) return XX.requestBody = cn(XX.requestBody, "Request"), XX.responseBody = cn(XX.responseBody, "Response"), XX
                }(LX(XX)), fX(fX(fX({}, Rn), aX), {}, {
                  recordHeaders: nX,
                  recordBody: AX,
                  recordPerformance: oX,
                  recordInitialRequests: oX,
                  streamNetworkBody: !0 === XX.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.zd, XX)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else oi.info("NetworkCapture not started because we are on localhost.");
          return CX
        }
        pn(XX) {
          return this._instance.config.disable_capture_url_hashes ? Sa(XX) : XX
        }
        mn(XX) {
          const RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? Sa(XX) : this.pn(XX),
            CX = this._instance.config.mask_personal_data_properties ? [...Fo, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(XX, RX) {
            if (!XX || !RX || !RX.length) return XX;
            const CX = XX.split("#"),
              fX = CX[1],
              aX = (CX[0] || "").split("?"),
              nX = aX[1],
              AX = aX[0],
              oX = (nX || "").split("&"),
              iX = [];
            for (let cX = 0; oX.length > cX; cX++) {
              const XX = oX[cX].split("=");
              ca(XX) && (RX.includes(XX[0]) ? iX.push(XX[0] + "=<masked>") : iX.push(oX[cX]))
            }
            let LX = AX;
            return null != nX && (LX += "?" + iX.join("&")), null != fX && (LX += "#" + fX), LX
          }(RX, CX))
        }
        gn(XX) {
          const RX = this._instance.config.session_recording;
          if (RX.maskCapturedNetworkRequestFn) {
            var CX;
            const fX = RX.maskCapturedNetworkRequestFn({
              name: XX
            });
            return null !== (CX = null == fX ? void 0 : fX.name) && void 0 !== CX ? CX : null == fX ? void 0 : fX.url
          }
          if (RX.maskNetworkRequestFn) {
            const CX = RX.maskNetworkRequestFn({
              url: XX
            });
            return null == CX ? void 0 : CX.url
          }
          return XX
        }
        yn(XX) {
          try {
            return XX.rrwebMethod(), !0
          } catch (RX) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: XX.enqueuedAt || Date.now(),
              attempt: XX.attempt + 1,
              rrwebMethod: XX.rrwebMethod
            }) : oi.warn("could not emit queued rrweb event.", RX, XX), !1
          }
        }
        Vt(XX, RX) {
          return this.yn(Li((() => di().addCustomEvent(XX, RX))))
        }
        bn() {
          var XX;
          return this.ae && !0 === (null === (XX = this._instance.config.session_recording) || void 0 === XX ? void 0 : XX.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(XX) {
          if (!this.bn()) return !1;
          try {
            const RX = di();
            return !!RX && (RX.addCustomEvent("$json_ld", XX), this.bn())
          } catch (XX) {
            return !1
          }
        }
        kn() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var RX;
            return null === (RX = this._n) || void 0 === RX ? void 0 : RX.scan(XX)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !Ra) return;
            const XX = new URL(Ra.location.href),
              RX = this.mn(XX.origin + XX.pathname + XX.search);
            this.xn !== RX && (this.xn = RX, this.Vt("$url_changed", {
              href: RX
            }))
          } catch (XX) {}
        }
        Cn() {
          if (this.ce.length) {
            const XX = [...this.ce];
            this.ce = [], XX.forEach((XX => {
              Date.now() - XX.enqueuedAt > 2e3 || this.yn(XX)
            }))
          }
        }
        jt() {
          return this.yn(Li((() => di().takeFullSnapshot())))
        }
        get In() {
          var XX, RX, CX;
          if ((null === (XX = this.re) || void 0 === XX ? void 0 : XX.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var fX;
            const XX = null === (fX = this._instance.config.session_recording) || void 0 === fX ? void 0 : fX.trigger_pending_buffer_interval_millis;
            return ba(XX) && Number.isFinite(XX) && XX >= 1e3 && 36e5 >= XX ? XX : 6e4
          }
          return null !== (RX = null === (CX = this._instance.config.session_recording) || void 0 === CX ? void 0 : CX.full_snapshot_interval_millis) && void 0 !== RX ? RX : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const XX = this.In;
          XX && (this.Tn = setInterval((() => {
            this.jt()
          }), XX))
        }
        Bt(XX) {
          "event" === XX && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var XX;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (XX = this._n) || void 0 === XX || XX.scan(), clearInterval(this.Tn), oi.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var XX;
          this.Y.urlBlocked && (null === (XX = this._n) || void 0 === XX || XX.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), oi.info("recording resumed"))
        }
        $n(XX, RX) {
          var CX;
          if ("event" === XX && this.Rn(), !this.ue && (null === (CX = this.re) || void 0 === CX ? void 0 : CX.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var fX, aX;
              const CX = "url" === XX ? Hn : sn;
              null === (fX = this._instance.persistence) || void 0 === fX || fX.register({
                [CX]: this.sessionId
              }), null === (aX = this.re) || void 0 === aX || aX.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(XX + "_trigger_matched", {
                ["url" === XX ? "matchedUrl" : "matchedEvent"]: RX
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
          const XX = this._instance.get_property("$session_recording_remote_config");
          if (!XX) return;
          let RX;
          try {
            RX = ha(XX) ? XX : JSON.parse(XX)
          } catch (XX) {
            return void oi.warn("persisted remote config for session recording is invalid and will be ignored", XX)
          }
          if (!this.isStarted && !this.Ue) {
            var CX;
            const fX = null !== (CX = RX.cache_timestamp) && void 0 !== CX ? CX : Date.now();
            if (Date.now() - fX > 36e5) return void oi.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: fX,
              persistedConfig: XX
            })
          }
          return RX
        }
        On(XX, RX, CX) {
          this._instance.get_property(XX) && (RX(), CX())
        }
        start(XX) {
          var RX, CX;
          const fX = this.ne;
          if (!fX) return void oi.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const XX = !1 !== this.de && !this.we;
            this.Ke(XX ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = XX, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: aX,
            windowId: nX,
            sessionStartTimestamp: AX
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = aX, this.je = nX, this._sessionStartTimestamp = AX, this.Ln(), null === (RX = this._instance.persistence) || void 0 === RX || RX.unregister("$debug_first_full_snapshot_timestamp"), (null == fX ? void 0 : fX.endpoint) && (this.oe = null == fX ? void 0 : fX.endpoint), this.re = 2 === (null == fX ? void 0 : fX.version) && (null == fX ? void 0 : fX.triggerGroups) && fX.triggerGroups.length > 0 ? new Uo(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new Mo(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(fX), null === (CX = this.Wt) || void 0 === CX || CX.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((XX, RX) => this.$n(XX, RX))), this.On(qn, (() => {
            this.overrideSampling()
          }), (() => {
            var XX;
            return null === (XX = this._instance.persistence) || void 0 === XX ? void 0 : XX.unregister(qn)
          })), this.On(Yn, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var XX;
            return null === (XX = this._instance.persistence) || void 0 === XX ? void 0 : XX.unregister(Yn)
          })), this.On(In, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var XX;
            return null === (XX = this._instance.persistence) || void 0 === XX ? void 0 : XX.unregister(In)
          })), this.On(Dn, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var XX;
            return null === (XX = this._instance.persistence) || void 0 === XX ? void 0 : XX.unregister(Dn)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (ka(Ra, "beforeunload", this.Ze), ka(Ra, "pagehide", this.en), ka(Ra, "offline", this.nn), ka(Ra, "online", this.rn), ka(fa, "visibilitychange", this.sn), !this.De && da(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && da(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((XX, RX, CX) => {
              var fX;
              null === (fX = this.Ne) || void 0 === fX || fX.call(this), this.Ne = void 0, this.qe(XX, RX, CX)
            }))
          })) : da(this.Yt.on) || oi.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), ea(this.Le) && (this.Le = this._instance.on("eventCaptured", (XX => {
            try {
              if ("$pageview" === XX.event) {
                const RX = (null == XX ? void 0 : XX.properties.$current_url) ? this.mn(XX.properties.$current_url) : "";
                if (!RX) return;
                this.Vt("$pageview", {
                  href: RX
                })
              }
            } catch (XX) {
              oi.error("Could not add $pageview to rrweb session", XX)
            }
          }))), "active" === this.status && this.qt(XX || "recording_initialized"))
        }
        Fn() {
          var XX, RX, CX, fX, aX, nX;
          null == Ra || Ra.removeEventListener("beforeunload", this.Ze), null == Ra || Ra.removeEventListener("pagehide", this.en), null == Ra || Ra.removeEventListener("offline", this.nn), null == Ra || Ra.removeEventListener("online", this.rn), null == fa || fa.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (XX = this.Le) || void 0 === XX || XX.call(this), this.Le = void 0, null === (RX = this.Wt) || void 0 === RX || RX.call(this), this.Wt = void 0, null === (CX = this.De) || void 0 === CX || CX.call(this), this.De = void 0, null === (fX = this.Fe) || void 0 === fX || fX.call(this), this.Fe = void 0, null === (aX = this.Ne) || void 0 === aX || aX.call(this), this.Ne = void 0, null === (nX = this.re) || void 0 === nX || nX.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var XX, RX;
          null === (XX = this.Bn) || void 0 === XX || XX.stop(), this.ce = [], null === (RX = this._n) || void 0 === RX || RX.stop(), this._n = void 0, this.ae = !1;
          try {
            var CX;
            null === (CX = this.se) || void 0 === CX || CX.call(this)
          } catch (XX) {
            oi.warn("could not stop rrweb", XX)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const XX = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            XX === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), oi.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), oi.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), oi.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(XX) {
          this.Ue = !0, this.le = Date.now();
          try {
            var RX, CX;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (RX = ci()) || void 0 === RX || null === (CX = RX.resetSnapshotCostState) || void 0 === CX || CX.call(RX), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(XX ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(XX) {
          let {
            preserveLogDedup: RX = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !Pa(XX), this.Hn = XX, Pa(XX)) return void(RX || (this.Vn = void 0));
          if (this.Ue) return;
          const CX = `${this.sessionId}:${XX}`;
          CX !== this.Vn && (this.Vn = CX, oi.info(`holding buffer: ${XX}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: XX = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, XX && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), oi.info("discarded")
        }
        Qn(XX, RX, CX, fX, aX) {
          if (-1 === CX) return this.me += 1, void oi.warn("could not stringify event - dropping it to keep the rest of the recording");
          const nX = {
            $snapshot_bytes: CX,
            $snapshot_data: RX,
            $session_id: fX,
            $window_id: aX
          };
          "disabled" !== this.status ? (this.Zn(XX, fX), this.Jn(nX)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (XX) {
            this.Se || (this.Se = !0, oi.error("could not track full snapshot cost", XX))
          }
        }
        Xn() {
          var XX, RX;
          const CX = null === (XX = ci()) || void 0 === XX || null === (RX = XX.getLastSnapshotCost) || void 0 === RX ? void 0 : RX.call(XX);
          CX && CX !== this.Wn && (this.Wn = CX, 500 > CX.durationMs || oi.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(CX.durationMs),
            stylesheetMs: Math.round(CX.stylesheetMs),
            nodeCount: CX.nodeCount,
            cssRuleCount: CX.cssRuleCount,
            nonDeferrableCssRuleCount: CX.nonDeferrableCssRuleCount,
            deferredStylesheetCount: CX.deferredStylesheetCount
          }))
        }
        Zn(XX, RX) {
          2 !== XX.type ? 3 === XX.type && (Pa(this.Te) || this.Te === RX || this.Re === RX || (this.Re = RX, oi.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: RX
          }), this.jt())) : this.Te = RX
        }
        Yn(XX) {
          XX.counted && XX.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), XX.counted = !1, this.Ae = this.Ae.filter((RX => RX !== XX))
        }
        ti(XX, RX, CX) {
          XX.processed || XX.generation !== this.Oe || (XX.processed = !0, this.Qn(XX.event, RX, CX, XX.targetSessionId, XX.targetWindowId))
        }
        ei(XX) {
          try {
            let RX, CX = XX.event;
            if (XX.compressionEnabled) try {
              ({
                event: CX,
                size: RX
              } = Vi(XX.event))
            } catch (XX) {
              oi.warn("could not process queued compression event - will use uncompressed event", XX)
            }
            Pa(RX) && (RX = FA(XX.event));
            try {
              this.ti(XX, CX, RX)
            } catch (XX) {
              oi.warn("could not capture queued compression event", XX)
            }
          } finally {
            this.Yn(XX)
          }
        }
        Xe() {
          [...this.Ae].forEach((XX => {
            try {
              this.ei(XX)
            } catch (XX) {
              oi.warn("could not drain queued compression event", XX)
            }
          }))
        }
        ni(XX, RX, CX, fX) {
          var aX = this;
          const AX = {
            event: XX,
            compressionEnabled: RX,
            targetSessionId: CX,
            targetWindowId: fX,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(AX), this.$e += 1;
          const oX = (iX = nX((function*() {
            try {
              if (AX.processed) return;
              let CX, fX;
              try {
                const aX = RX ? Wi(XX) ? yield function(XX) {
                  return Mi.apply(this, arguments)
                }(XX): Vi(XX): {
                  event: XX,
                  size: FA(XX)
                };
                CX = aX.event, fX = aX.size
              } catch (RX) {
                oi.warn("could not process queued compression event - will use uncompressed event", RX), CX = XX, fX = FA(XX)
              }
              aX.ti(AX, CX, fX)
            } finally {
              aX.Yn(AX)
            }
          })), function() {
            return iX.apply(this, arguments)
          });
          var iX;
          this.jn = this.jn ? this.jn.catch((() => {})).then(oX) : oX()
        }
        onRRwebEmit(XX) {
          var RX, CX, fX, aX, nX, AX, oX, iX, LX, cX, dX, hX;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !XX || !ha(XX)) return;
          if (4 === XX.type) {
            const RX = this.mn(XX.data.href);
            if (this.xn = RX, !RX) return;
            XX.data.href = RX
          } else this.Sn();
          if (null === (RX = this.re) || void 0 === RX || RX.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((XX, RX) => this.$n(XX, RX))), this.Y.urlBlocked && (5 !== (cX = XX).type || "recording paused" !== cX.data.tag)) return;
          2 === XX.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (dX = this.Bn) || void 0 === dX || dX.reset(), null === (hX = this._instance.persistence) || void 0 === hX || hX.register_once({
            $debug_first_full_snapshot_timestamp: XX.timestamp
          }, void 0));
          const PX = 2 === XX.type && (null === (CX = this.re) || void 0 === CX ? void 0 : CX.hasPendingTriggers(this.sessionId));
          PX && this.ii();
          const GX = this.Bn ? this.Bn.throttleMutations(XX) : XX;
          if (!GX) return void(!0 === this.de && this.he++);
          const NX = function(XX) {
              const RX = XX;
              if (RX && ha(RX) && 6 === RX.type && ha(RX.data) && "rrweb/console@1" === RX.data.plugin) {
                RX.data.payload.payload.length > 10 && (RX.data.payload.payload = RX.data.payload.payload.slice(0, 10), RX.data.payload.payload.push("...[truncated]"));
                const CX = [];
                for (let XX = 0; RX.data.payload.payload.length > XX; XX++) CX.push(RX.data.payload.payload[XX] && RX.data.payload.payload[XX].length > 2e3 ? RX.data.payload.payload[XX].slice(0, 2e3) + "...[truncated]" : RX.data.payload.payload[XX]);
                return RX.data.payload.payload = CX, XX
              }
              return XX
            }(GX),
            eX = function(XX) {
              return xi(XX) ? XX.data.payload : null
            }(NX),
            bX = function(XX) {
              return yi(XX) ? XX.data.payload : null
            }(NX),
            QX = function(XX) {
              return Fi(XX) ? XX.data.payload : null
            }(NX);
          eX || bX ? (null == eX ? void 0 : eX.lastActivityTimestamp) && (NX.timestamp = eX.lastActivityTimestamp) : (null == QX ? void 0 : QX.sessionId) || this.ri(NX);
          const TX = null !== (fX = null !== (aX = null !== (nX = null == eX ? void 0 : eX.currentSessionId) && void 0 !== nX ? nX : null == bX ? void 0 : bX.nextSessionId) && void 0 !== aX ? aX : null == QX ? void 0 : QX.sessionId) && void 0 !== fX ? fX : this.Xt,
            uX = null !== (AX = null !== (oX = null !== (iX = null == eX ? void 0 : eX.currentWindowId) && void 0 !== iX ? iX : null == bX ? void 0 : bX.nextWindowId) && void 0 !== oX ? oX : null == QX ? void 0 : QX.windowId) && void 0 !== AX ? AX : this.je;
          if (!0 === this.de && ! function(XX) {
              return Fi(XX) || xi(XX) || yi(XX)
            }(NX)) return void(function(XX) {
            return 2 === XX.type || 4 === XX.type || 3 === XX.type && 9 !== XX.data.source
          }(NX) && this.he++);
          2 === NX.type && (this.he = 0), QX && (NX.timestamp = QX.lastActivityTimestamp + QX.threshold);
          const jX = this.ae;
          this.ae = !0, PX ? this.kn(!0) : jX || this.kn();
          const SX = null === (LX = this._instance.config.session_recording.compress_events) || void 0 === LX || LX;
          if (5 === NX.type && "$json_ld" === NX.data.tag) {
            let RX;
            try {
              RX = Ra ? this.mn(Ra.location.href) : void 0
            } catch (XX) {}
            NX.data.href = RX
          }
          if (this.$e > 0 || SX && Wi(NX)) return void this.ni(NX, SX, TX, uX);
          const {
            event: zX,
            size: WX
          } = SX ? Vi(NX) : {
            event: NX,
            size: FA(NX)
          };
          this.Qn(NX, zX, WX, TX, uX)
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
          }) : iA
        }
        log(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var CX;
          null === (CX = this._instance.sessionRecording) || void 0 === CX || CX.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: RX,
                trace: [],
                payload: [JSON.stringify(XX)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var XX;
          null === (XX = this._instance.persistence) || void 0 === XX || XX.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(XX) {
          this.$n(XX), this.Rn()
        }
        oi() {
          try {
            var XX;
            const RX = null == Ra || null === (XX = Ra.location) || void 0 === XX ? void 0 : XX.href;
            if (!RX) return;
            const CX = this.mn(RX);
            if (!CX) return;
            return new URL(CX).hostname || void 0
          } catch (XX) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((XX => 5 === (null == XX ? void 0 : XX.type) && !xi(XX) && !yi(XX)))
        }
        li() {
          var XX, RX;
          return null !== (XX = null === (RX = this.re) || void 0 === RX ? void 0 : RX.getPendingTriggerConditions(this.sessionId)) && void 0 !== XX ? XX : []
        }
        ui(XX) {
          if ("buffering" !== XX) return Pa(this.ci) || this._instance.register_for_session({
            [RA]: []
          }), void(this.ci = void 0);
          const RX = this.li();
          if (0 === RX.length) return Pa(this.ci) || this._instance.register_for_session({
            [RA]: []
          }), void(this.ci = void 0);
          const CX = RX.join(", "),
            fX = `${this.sessionId}:${CX}`;
          fX !== this.ci && (this.ci = fX, this._instance.register_for_session({
            [RA]: RX
          }), oi.info(`buffering: ${CX}`))
        }
        di() {
          var XX;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (XX = this._instance.persistence) || void 0 === XX ? void 0 : XX.hi) && Qo.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, Qo.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const XX = Qo.Dt(this.an);
          Qo.Pt(this.an), ha(XX) && ca(XX.data) && 0 !== XX.data.length && ca(XX.sizes) && XX.sizes.length === XX.data.length && ba(XX.size) && XX.sessionId === this.Xt && XX.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = XX))
        }
        Ye() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var RX;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (XX && this.fi(), this.Rt);
          const CX = this.Rt;
          null === (RX = this.re) || void 0 === RX || RX.ensureSamplingDecision(this.sessionId);
          const aX = this.Ge(),
            nX = this.status;
          if (this.ui(nX), "buffering" === nX || "paused" === nX || "disabled" === nX || aX) return !XX || "active" !== nX && "sampled" !== nX || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== CX) return this.Rt;
          if (CX.data.length > 0) {
            var AX;
            const XX = this.oi();
            yA(CX).forEach((RX => {
              try {
                var CX;
                null === (CX = this.Be) || void 0 === CX || CX.trackSize(RX.sessionId, RX.size), this.mi(fX(fX(fX(fX({
                  $snapshot_bytes: RX.size,
                  $snapshot_data: RX.data,
                  $session_id: RX.sessionId,
                  $window_id: RX.windowId,
                  $lib: To.LIB_NAME,
                  $lib_version: To.LIB_VERSION,
                  $snapshot_host: XX
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (XX) {
                oi.warn("could not capture snapshot chunk - skipping it", XX)
              }
            })), Pa(this.pi) || (Qo.Pt(this.an), this.pi = void 0), null === (AX = this.re) || void 0 === AX || AX.onFlushComplete()
          }
          return this.tn()
        }
        Jn(XX) {
          var RX;
          const CX = 2 + ((null === (RX = this.Rt) || void 0 === RX ? void 0 : RX.data.length) || 0),
            fX = XX.$session_id,
            aX = this.Rt.sessionId !== fX;
          if (aX || !0 !== this.de && !this.ge && this.Rt.size + XX.$snapshot_bytes + CX > 943718.4) {
            const RX = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== RX) return;
            aX && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = fX, this.Rt.windowId = XX.$window_id
          }
          this.ge && (this.be || this.Rt.size + XX.$snapshot_bytes + CX > 943718.4) ? this.be = !0 : (this.Rt.size += XX.$snapshot_bytes, this.Rt.data.push(XX.$snapshot_data), this.Rt.sizes.push(XX.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(XX) {
          this._instance.capture("$snapshot", XX, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var XX, RX;
          const CX = null === (XX = this.Rt) || void 0 === XX ? void 0 : XX.data[(null === (RX = this.Rt) || void 0 === RX ? void 0 : RX.data.length) - 1];
          return CX ? CX.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let XX = -1;
          for (let RX = this.Rt.data.length - 1; RX >= 0; RX--)
            if (4 === this.Rt.data[RX].type) {
              XX = RX;
              break
            } return 0 > XX ? this.tn() : (this.Rt.data = this.Rt.data.slice(XX), this.Rt.sizes = this.Rt.sizes.slice(XX), this.Rt.size = this.Rt.sizes.reduce(((XX, RX) => XX + RX), 0), this.Rt)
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
        qt(XX, RX) {
          this._instance.register_for_session({
            [oA]: XX
          }), oi.info(XX.replace("_", " "), RX), "session_id_changed" !== XX && this.Vt("$recording_started", fX({
            reason: XX
          }, RX))
        }
        gi(XX) {
          var RX;
          return 3 === XX.type && -1 !== ii.indexOf(null === (RX = XX.data) || void 0 === RX ? void 0 : RX.source)
        }
        ri(XX) {
          const RX = this.gi(XX);
          RX || !0 === this.de || XX.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: XX.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: CX,
            sessionId: fX
          } = this.Yt.checkAndGetSessionAndWindowId(!RX, XX.timestamp);
          let aX = !1;
          if (RX && (this.le = XX.timestamp, this.de)) {
            const RX = "unknown" === this.de;
            this.de = !1, RX || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: XX.type
            }), aX = !0)
          }
          const nX = this.Xt !== fX,
            AX = this.je !== CX;
          if (this.je = CX, this.Xt = fX, nX || AX) {
            const XX = nX && !1 !== this.de;
            XX && (this.de = "unknown"), this.He(XX)
          } else if (RX && this.Rn(), aX) {
            var oX;
            const XX = ["sampled", "active"].includes(this.status) || (null === (oX = this.re) || void 0 === oX ? void 0 : oX.hasPendingTriggers(this.sessionId));
            this.he > 0 && XX && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var XX;
          null === (XX = this.re) || void 0 === XX || XX.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var XX;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (XX = this.Be) || void 0 === XX ? void 0 : XX.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [nA]: this.yi,
            [AA]: this._e
          }
        }
        get yi() {
          var XX, RX, CX;
          return !!this.se && (null === (XX = null === (RX = di()) || void 0 === RX || null === (CX = RX.isRecording) || void 0 === CX ? void 0 : CX.call(RX)) || void 0 === XX || XX)
        }
        Dn() {
          var XX;
          if (this.se) return;
          this._e = !0;
          const RX = {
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
            CX = this._instance.config.session_recording;
          for (const [cX, dX] of Object.entries(CX || {}))
            if (cX in RX)
              if ("maskInputOptions" === cX) RX.maskInputOptions = fX({
                password: !0
              }, dX);
              else if ("sampling" === cX) {
            const XX = null != dX ? dX : {},
              CX = {};
            Pa(XX.mousemove) || (CX.mousemove = XX.mousemove), Pa(XX.mouseInteraction) || (CX.mouseInteraction = XX.mouseInteraction), RX.sampling = CX
          } else RX[cX] = dX;
          var aX, nX, AX, oX;
          !0 === (null == CX ? void 0 : CX.captureJsonLd) && !0 !== RX.slimDOMOptions && "all" !== RX.slimDOMOptions && (RX.slimDOMOptions = fX(fX({}, RX.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (RX.recordCanvas = !0, RX.sampling = fX(fX({}, RX.sampling), {}, {
            canvas: this.dn.fps
          }), RX.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, RX.canvasResolutionScale = this.cn, RX.canvasMasking = {
            configured: () => {
              var XX;
              return da(null === (XX = this._instance.config.session_recording) || void 0 === XX || null === (XX = XX.canvasCapture) || void 0 === XX ? void 0 : XX.maskRegionsFn)
            },
            regionsFn: XX => {
              var RX;
              const CX = null === (RX = this._instance.config.session_recording) || void 0 === RX || null === (RX = RX.canvasCapture) || void 0 === RX ? void 0 : RX.maskRegionsFn;
              if (da(CX)) try {
                var fX;
                return null !== (fX = CX(XX)) && void 0 !== fX ? fX : null
              } catch (XX) {
                return this.Ie || (this.Ie = !0, oi.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", XX)), null
              }
            }
          }), this.ln && (RX.maskAllInputs = null === (aX = this.ln.maskAllInputs) || void 0 === aX || aX, RX.maskTextSelector = null !== (nX = this.ln.maskTextSelector) && void 0 !== nX ? nX : void 0, RX.blockSelector = null !== (AX = this.ln.blockSelector) && void 0 !== AX ? AX : void 0, RX.maskAllElementAttributes = null !== (oX = this.ln.maskAllElementAttributes) && void 0 !== oX && oX), RX.maskAllElementAttributes && RX.maskAttributeFn && (RX.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, oi.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const iX = di();
          if (!iX) return void oi.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (XX = this.Bn) && void 0 !== XX ? XX : new eo(iX, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (XX, RX) => {
              const CX = `Too many mutations on node '${XX}'. Rate limiting. This could be due to SVG animations or something similar`;
              oi.info(CX, {
                node: RX
              }), this.log("[SessionRecording] " + CX, "warn")
            },
            onDroppedAttributeMutations: XX => this.fe += XX,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: XX => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += XX
            },
            requestFullSnapshot: () => this.jt()
          });
          const LX = this.vn();
          if (this.se = iX(fX(fX({
              emit: XX => {
                this.onRRwebEmit(XX)
              },
              plugins: LX,
              errorHandler: (XX, RX) => "rrweb" === RX && (this.Me || (this.Me = !0, oi.error("rrweb internal error - recording will continue but may be incomplete", XX)), !0)
            }, RX), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void oi.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == CX ? void 0 : CX.captureJsonLd) && fa && (null == Ra ? void 0 : Ra.MutationObserver) && !this._n && (this._n = function(XX, RX, CX) {
            const fX = new WeakMap,
              aX = CX.getCaptureState || (() => !0);
            let nX = xo;
            const AX = function(XX, RX) {
                const CX = RX.attributeFilter;
                return RX.maskAllElementAttributes || RX.maskAttributeFn || (null == CX ? void 0 : CX.length) && !CX.includes("id") ? mo : CX => {
                  const fX = XX.getElementById(CX);
                  return !!fX && "SCRIPT" !== fX.nodeName && (!RX.isRecordedElement || RX.isRecordedElement(fX)) && !ai(fX, RX.blockClass, RX.blockSelector)
                }
              }(XX, CX),
              oX = RX => {
                try {
                  const oX = aX();
                  if (!nX || !1 === oX || !RX.isConnected || RX.ownerDocument !== XX || function(XX, RX) {
                      return ai(XX, RX.blockClass, RX.blockSelector) || ai(XX, RX.maskTextClass, RX.maskTextSelector)
                    }(RX, CX)) return;
                  const iX = function(XX) {
                    let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mo,
                      CX = arguments.length > 2 ? arguments[2] : void 0;
                    if (!XX || XX.length > xo) return null;
                    try {
                      const fX = JSON.parse(XX),
                        aX = {
                          maskUrl: CX,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        nX = ca(fX) ? fX.map((XX => Ri(XX, RX, aX))) : Ri(fX, RX, aX);
                      if (aX.exceeded || Na(nX) || ca(nX) && (!nX.length || nX.some(Na))) return null;
                      const AX = JSON.stringify(nX);
                      return AX.length > 2e4 ? null : [nX, AX]
                    } catch (XX) {
                      return null
                    }
                  }(RX.text, AX, CX.maskUrl);
                  if (!iX) return void fX.delete(RX);
                  const [LX, cX] = iX;
                  if (Na(oX)) return void fX.set(RX, cX);
                  if (fX.get(RX) !== cX) {
                    if (cX.length > nX) return void(nX = 0);
                    CX.emit(LX) && (fX.set(RX, cX), nX -= cX.length)
                  }
                } catch (XX) {
                  return
                }
              };
            try {
              const CX = new RX((XX => {
                try {
                  if (!nX || !1 === aX()) return;
                  const RX = XX => {
                    for (const RX of ni(XX)) oX(RX)
                  };
                  for (const CX of XX)
                    if ("childList" === CX.type) Ci(CX.target) && oX(CX.target), CX.addedNodes.forEach(RX);
                    else if ("characterData" === CX.type) {
                    const XX = CX.target.parentNode;
                    XX && Ci(XX) && oX(XX)
                  } else "attributes" === CX.type && Ci(CX.target) && oX(CX.target)
                } catch (XX) {
                  return
                }
              }));
              return CX.observe(XX, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let RX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  nX && !1 !== aX() && ni(XX.documentElement).forEach((XX => {
                    RX && fX.delete(XX), oX(XX)
                  }))
                },
                stop: () => CX.disconnect()
              }
            } catch (XX) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(fa, Ra.MutationObserver, {
            maskUrl: XX => this.mn(XX),
            attributeFilter: RX.attributeFilter,
            blockClass: RX.blockClass,
            blockSelector: RX.blockSelector,
            isRecordedElement: XX => iX.mirror.getId(XX) > 0,
            maskAllElementAttributes: RX.maskAllElementAttributes,
            maskAttributeFn: RX.maskAttributeFn,
            maskTextClass: RX.maskTextClass,
            maskTextSelector: RX.maskTextSelector,
            getCaptureState: () => {
              var XX;
              return !0 !== (null === (XX = this._instance.config.session_recording) || void 0 === XX ? void 0 : XX.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: XX => this.wn(XX)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = Qa(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: RX,
            activePlugins: LX.map((XX => null == XX ? void 0 : XX.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(XX, RX) {
          return this.Vt(XX, RX)
        }
      };
      Aa.__PosthogExtensions__ = Aa.__PosthogExtensions__ || {}, Aa.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: XX => ({
          name: "rrweb/console@1",
          observer: Xa,
          options: XX
        }),
        getRecordNetworkPlugin: XX => ({
          name: "rrweb/network@1",
          observer: Kn,
          options: XX
        })
      }, Aa.__PosthogExtensions__.rrweb = {
        record: mf,
        version: "v2",
        wasMaxDepthReached: () => RC,
        resetMaxDepthState() {
          RC = !1, XC = !1
        },
        getLastSnapshotCost: () => KX,
        getMutationCost: () => fX({}, IX),
        getDeferredStylesheetStats: () => fX({}, wX),
        getDiscardedDurationSamples: () => MX,
        getObserverInitFailures: () => OC.size ? Array.from(OC) : void 0,
        resetSnapshotCostState() {
          yX = 0, kX = 0, mX = 0, VX = 0, MX = 0, vX = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, KX = null, qX = null, lX = [], YX = 0, DX = 0, IX = {
            slowestBatchMs: 0
          }, wX = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, Aa.__PosthogExtensions__.initSessionRecording = (XX, RX) => new ki(XX, RX)
    }()
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);