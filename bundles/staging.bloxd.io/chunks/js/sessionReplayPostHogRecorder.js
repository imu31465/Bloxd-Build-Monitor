export const id = 70;
export const ids = [70];
export const modules = {
  42176: () => {
    ! function() {
      function YY(QY) {
        return (YY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
          return typeof YY
        } : function(YY) {
          return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
        })(QY)
      }

      function QY(QY, bY, lY) {
        return (bY = function(QY) {
          var bY = function(QY) {
            if ("object" != YY(QY) || !QY) return QY;
            var bY = QY[Symbol.toPrimitive];
            if (void 0 !== bY) {
              var lY = bY.call(QY, "string");
              if ("object" != YY(lY)) return lY;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(QY)
          }(QY);
          return "symbol" == YY(bY) ? bY : bY + ""
        }(bY)) in QY ? Object.defineProperty(QY, bY, {
          value: lY,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : QY[bY] = lY, QY
      }

      function bY(YY, QY) {
        var bY = Object.keys(YY);
        if (Object.getOwnPropertySymbols) {
          var lY = Object.getOwnPropertySymbols(YY);
          QY && (lY = lY.filter((function(QY) {
            return Object.getOwnPropertyDescriptor(YY, QY).enumerable
          }))), bY.push.apply(bY, lY)
        }
        return bY
      }

      function lY(YY) {
        for (var lY = 1; arguments.length > lY; lY++) {
          var HY = null != arguments[lY] ? arguments[lY] : {};
          lY % 2 ? bY(Object(HY), !0).forEach((function(bY) {
            QY(YY, bY, HY[bY])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(HY)) : bY(Object(HY)).forEach((function(QY) {
            Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(HY, QY))
          }))
        }
        return YY
      }

      function HY(YY, QY, bY, lY, HY, vY, qY) {
        try {
          var BY = YY[vY](qY),
            VY = BY.value
        } catch (YY) {
          return void bY(YY)
        }
        BY.done ? QY(VY) : Promise.resolve(VY).then(lY, HY)
      }

      function vY(YY) {
        return function() {
          var QY = this,
            bY = arguments;
          return new Promise((function(lY, vY) {
            var qY = YY.apply(QY, bY);

            function BY(YY) {
              HY(qY, lY, vY, BY, VY, "next", YY)
            }

            function VY(YY) {
              HY(qY, lY, vY, BY, VY, "throw", YY)
            }
            BY(void 0)
          }))
        }
      }
      const qY = ["type"];
      var BY = function(YY) {
          return YY[YY.DomContentLoaded = 0] = "DomContentLoaded", YY[YY.Load = 1] = "Load", YY[YY.FullSnapshot = 2] = "FullSnapshot", YY[YY.IncrementalSnapshot = 3] = "IncrementalSnapshot", YY[YY.Meta = 4] = "Meta", YY[YY.Custom = 5] = "Custom", YY[YY.Plugin = 6] = "Plugin", YY
        }({}),
        VY = function(YY) {
          return YY[YY.Mutation = 0] = "Mutation", YY[YY.MouseMove = 1] = "MouseMove", YY[YY.MouseInteraction = 2] = "MouseInteraction", YY[YY.Scroll = 3] = "Scroll", YY[YY.ViewportResize = 4] = "ViewportResize", YY[YY.Input = 5] = "Input", YY[YY.TouchMove = 6] = "TouchMove", YY[YY.MediaInteraction = 7] = "MediaInteraction", YY[YY.StyleSheetRule = 8] = "StyleSheetRule", YY[YY.CanvasMutation = 9] = "CanvasMutation", YY[YY.Font = 10] = "Font", YY[YY.Log = 11] = "Log", YY[YY.Drag = 12] = "Drag", YY[YY.StyleDeclaration = 13] = "StyleDeclaration", YY[YY.Selection = 14] = "Selection", YY[YY.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", YY[YY.CustomElement = 16] = "CustomElement", YY
        }({}),
        yY = function(YY) {
          return YY[YY.MouseUp = 0] = "MouseUp", YY[YY.MouseDown = 1] = "MouseDown", YY[YY.Click = 2] = "Click", YY[YY.ContextMenu = 3] = "ContextMenu", YY[YY.DblClick = 4] = "DblClick", YY[YY.Focus = 5] = "Focus", YY[YY.Blur = 6] = "Blur", YY[YY.TouchStart = 7] = "TouchStart", YY[YY.TouchMove_Departed = 8] = "TouchMove_Departed", YY[YY.TouchEnd = 9] = "TouchEnd", YY[YY.TouchCancel = 10] = "TouchCancel", YY
        }({}),
        pY = function(YY) {
          return YY[YY.Mouse = 0] = "Mouse", YY[YY.Pen = 1] = "Pen", YY[YY.Touch = 2] = "Touch", YY
        }({}),
        ZY = function(YY) {
          return YY[YY["2D"] = 0] = "2D", YY[YY.WebGL = 1] = "WebGL", YY[YY.WebGL2 = 2] = "WebGL2", YY
        }({}),
        fY = function(YY) {
          return YY[YY.Play = 0] = "Play", YY[YY.Pause = 1] = "Pause", YY[YY.Seeked = 2] = "Seeked", YY[YY.VolumeChange = 3] = "VolumeChange", YY[YY.RateChange = 4] = "RateChange", YY
        }({}),
        CY = function(YY) {
          return YY[YY.Document = 0] = "Document", YY[YY.DocumentType = 1] = "DocumentType", YY[YY.Element = 2] = "Element", YY[YY.Text = 3] = "Text", YY[YY.CDATA = 4] = "CDATA", YY[YY.Comment = 5] = "Comment", YY
        }({});

      function oY(YY, QY) {
        return -1 !== YY.indexOf(QY)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var FY = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${FY.source}`, "i"), new RegExp(FY.source, "gi"), "0".repeat(32), "0".repeat(16);
      var xY = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        KY = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        eY = {};

      function DY(YY) {
        if (eY[YY]) return eY[YY];
        const QY = function(YY) {
            var QY, bY;
            const lY = null === (QY = globalThis) || void 0 === QY || null === (QY = QY.Zone) || void 0 === QY || null === (bY = QY.__symbol__) || void 0 === bY ? void 0 : bY.call(QY, YY);
            return lY && globalThis[lY] ? globalThis[lY] : void 0
          }(YY) || globalThis[YY],
          bY = QY.prototype,
          lY = YY in xY ? xY[YY] : void 0,
          HY = Boolean(lY && lY.every((YY => {
            var QY;
            return Boolean(null === (QY = Object.getOwnPropertyDescriptor(bY, YY)) || void 0 === QY || null === (QY = QY.get) || void 0 === QY ? void 0 : QY.toString().includes("[native code]"))
          }))),
          vY = YY in KY ? KY[YY] : void 0,
          qY = Boolean(vY && vY.every((YY => {
            var QY;
            return "function" == typeof bY[YY] && (null === (QY = bY[YY]) || void 0 === QY ? void 0 : QY.toString().includes("[native code]"))
          })));
        if (HY && qY) return eY[YY] = QY.prototype, QY.prototype;
        const BY = document.createElement("iframe");
        BY.style.display = "none";
        let VY = !1;
        try {
          document.body.appendChild(BY);
          const lY = BY.contentWindow;
          if (!lY) return QY.prototype;
          const HY = lY[YY].prototype;
          return HY ? (oY(yY = navigator.userAgent, "AppleWebKit") && !oY(yY, "Chrome") && (BY.classList.add("rr-block", "ph-no-capture"), BY.setAttribute("__rrwebUntaintedPrototype", YY), VY = !0), eY[YY] = HY) : bY
        } catch (YY) {
          return bY
        } finally {
          !VY && BY.parentNode && document.body.removeChild(BY)
        }
        var yY
      }
      var GY = Object.create(null);

      function AY(YY, QY, bY) {
        var lY;
        const HY = GY[YY],
          vY = HY[bY];
        if (vY) return vY.call(QY);
        const qY = DY(YY),
          BY = null === (lY = Object.getOwnPropertyDescriptor(qY, bY)) || void 0 === lY ? void 0 : lY.get;
        return BY ? (HY[bY] = BY, BY.call(QY)) : QY[bY]
      }
      GY.Node = Object.create(null), GY.ShadowRoot = Object.create(null), GY.MutationObserver = Object.create(null), GY.Element = Object.create(null);
      var LY, mY = {};

      function PY(YY, QY, bY) {
        const lY = `${YY}.${String(bY)}`;
        if (mY[lY]) return mY[lY].bind(QY);
        const HY = DY(YY)[bY];
        return "function" != typeof HY ? QY[bY] : (mY[lY] = HY, HY.bind(QY))
      }

      function rY() {
        return DY("MutationObserver").constructor
      }

      function jY(YY, QY, bY) {
        try {
          if (!(QY in YY)) return () => {};
          const lY = YY[QY],
            HY = {
              next: lY
            },
            vY = bY((function() {
              for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
              return HY.next.apply(this, QY)
            }));
          return "function" == typeof vY && (vY.prototype = vY.prototype || {}, Object.defineProperties(vY, {
            __rrweb_original__: {
              enumerable: !1,
              value: lY
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: HY
            }
          })), YY[QY] = vY, () => {
            if (YY[QY] === vY) return void(YY[QY] = HY.next);
            const bY = YY => {
              var QY;
              return "function" == typeof YY ? null !== (QY = YY.__rrweb_layer__) && void 0 !== QY ? QY : YY.__posthog_layer__ : void 0
            };
            let lY = YY[QY],
              qY = bY(lY);
            for (; qY;) {
              if (qY.next === vY) return void(qY.next = HY.next);
              lY = qY.next, qY = bY(lY)
            }
          }
        } catch (YY) {
          return () => {}
        }
      }
      var cY = {
        childNodes: YY => AY("Node", YY, "childNodes"),
        parentNode: YY => AY("Node", YY, "parentNode"),
        parentElement: YY => AY("Node", YY, "parentElement"),
        textContent: YY => AY("Node", YY, "textContent"),
        isConnected(YY) {
          if (void 0 === LY) {
            var QY;
            const YY = null === (QY = Object.getOwnPropertyDescriptor(DY("Node"), "isConnected")) || void 0 === QY ? void 0 : QY.get;
            LY = (null == YY ? void 0 : YY.toString().includes("[native code]")) ? YY : null
          }
          return null == LY ? void 0 : LY.call(YY)
        },
        contains: (YY, QY) => PY("Node", YY, "contains")(QY),
        getRootNode: YY => PY("Node", YY, "getRootNode")(),
        host: YY => YY && "host" in YY ? AY("ShadowRoot", YY, "host") : null,
        styleSheets: YY => YY.styleSheets,
        shadowRoot: YY => YY && "shadowRoot" in YY ? AY("Element", YY, "shadowRoot") : null,
        querySelector: (YY, QY) => PY("Element", YY, "querySelector")(QY),
        querySelectorAll: (YY, QY) => PY("Element", YY, "querySelectorAll")(QY),
        mutationObserver: rY,
        patch: jY
      };

      function hY() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (YY) {}
        return Date.now()
      }
      var wY = 0,
        dY = 0;

      function gY() {
        wY += 1
      }

      function zY() {
        return wY
      }

      function iY(YY, QY) {
        return (QY !== wY || YY > 6e4) && (dY += 1, !0)
      }
      var uY = 0,
        OY = 0,
        WY = 0,
        tY = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        EY = null,
        UY = null,
        NY = [],
        IY = 0,
        sY = 0,
        nY = {
          slowestBatchMs: 0
        },
        MY = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function aY(YY) {
        var QY;
        (uY += 1) > 1 || (tY = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, NY = [], IY = 0, UY = (QY = YY) && QY > 0 ? QY : null, OY = hY(), WY = wY)
      }

      function XY() {
        return 0 === uY ? EY || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (uY -= 1) > 0 ? tY : (tY.durationMs = hY() - OY, tY.deferredStylesheetCount = IY, MY.deferredCount += IY, UY = null, iY(tY.durationMs, WY) ? tY : EY = tY)
      }

      function TY(YY, QY, bY) {
        let lY = YY.length;
        if (bY >= 32) return lY;
        for (let HY = 0; YY.length > HY; HY++) {
          const vY = YY[HY];
          try {
            const YY = vY.cssRules;
            if (YY && YY.length) lY += TY(YY, QY, bY + 1);
            else if (QY && vY.styleSheet) {
              const YY = vY.styleSheet;
              if (!QY.has(YY)) {
                QY.add(YY);
                const HY = YY.rules || YY.cssRules;
                HY && (lY += TY(HY, QY, bY + 1))
              }
            }
          } catch (YY) {}
        }
        return lY
      }

      function RY(YY) {
        if (0 === uY) return;
        const QY = TY(YY, null, 0);
        tY.cssRuleCount += QY, sY > 0 && (tY.nonDeferrableCssRuleCount += QY)
      }

      function SY(YY) {
        sY += 1;
        try {
          return YY()
        } finally {
          sY -= 1
        }
      }

      function JY(YY) {
        uY > 0 && (tY.stylesheetMs += YY)
      }

      function kY(YY) {
        if (0 === uY || null === UY) return !1;
        const QY = tY.cssRuleCount - tY.nonDeferrableCssRuleCount;
        return QY >= UY || QY + function(YY) {
          try {
            const QY = YY && (YY.rules || YY.cssRules);
            if (!QY) return 0;
            const bY = new WeakSet;
            return bY.add(YY), TY(QY, bY, 0)
          } catch (YY) {
            return 0
          }
        }(YY) > UY
      }

      function YQ() {
        const YY = NY;
        return NY = [], YY
      }

      function QQ() {
        MY.failedCount += 1
      }

      function bQ(YY) {
        YY > 0 && (MY.abandonedCount += YY)
      }

      function lQ(YY) {
        return lQ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
          return typeof YY
        } : function(YY) {
          return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
        }, lQ(YY)
      }

      function HQ(YY, QY, bY) {
        return (QY = function(YY) {
          var QY = function(YY) {
            if ("object" != lQ(YY) || !YY) return YY;
            var QY = YY[Symbol.toPrimitive];
            if (void 0 !== QY) {
              var bY = QY.call(YY, "string");
              if ("object" != lQ(bY)) return bY;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(YY)
          }(YY);
          return "symbol" == lQ(QY) ? QY : QY + ""
        }(QY)) in YY ? Object.defineProperty(YY, QY, {
          value: bY,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : YY[QY] = bY, YY
      }

      function vQ(YY) {
        return YY.nodeType === YY.ELEMENT_NODE
      }

      function qQ(YY) {
        const QY = YY && "host" in YY && "mode" in YY && cY.host(YY) || null;
        return Boolean(QY && "shadowRoot" in QY && cY.shadowRoot(QY) === YY)
      }

      function BQ(YY) {
        return "[object ShadowRoot]" === {}.toString.call(YY)
      }

      function VQ(YY) {
        return YY.includes(" background-clip: text;") && !YY.includes(" -webkit-background-clip: text;") && (YY = YY.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), YY
      }

      function yQ(YY) {
        const {
          cssText: QY
        } = YY;
        if (3 > QY.split('"').length) return QY;
        const bY = ["@import", `url(${JSON.stringify(YY.href)})`];
        return "" === YY.layerName ? bY.push("layer") : YY.layerName && bY.push(`layer(${YY.layerName})`), YY.supportsText && bY.push(`supports(${YY.supportsText})`), YY.media.length && bY.push(YY.media.mediaText), bY.join(" ") + ";"
      }
      var pQ = 0;

      function ZQ(YY) {
        const QY = 0 === pQ,
          bY = QY ? hY() : 0;
        pQ += 1;
        try {
          const QY = YY.rules || YY.cssRules;
          if (!QY) return null;
          RY(QY);
          let bY = YY.href;
          return !bY && YY.ownerNode && (bY = YY.ownerNode.baseURI), VQ(Array.from(QY, (YY => fQ(YY, bY))).join(""))
        } catch (YY) {
          return null
        } finally {
          pQ -= 1, QY && JY(hY() - bY)
        }
      }

      function fQ(YY, QY) {
        if (oQ(YY)) {
          let QY;
          try {
            QY = ZQ(YY.styleSheet) || yQ(YY)
          } catch (bY) {
            QY = YY.cssText
          }
          try {
            var bY;
            if (QY && (null === (bY = YY.styleSheet) || void 0 === bY ? void 0 : bY.href)) return wQ(QY, YY.styleSheet.href)
          } catch (YY) {}
          return QY
        } {
          let bY = YY.cssText;
          return FQ(YY) && YY.selectorText.includes(":") && (bY = CQ(bY)), QY ? wQ(bY, QY) : bY
        }
      }

      function CQ(YY) {
        return YY.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function oQ(YY) {
        return "styleSheet" in YY
      }

      function FQ(YY) {
        return "selectorText" in YY
      }
      var xQ = /^-?[A-Za-z_][\w-]*$/,
        KQ = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var eQ = class {
        constructor() {
          HQ(this, "idNodeMap", new Map), HQ(this, "nodeMetaMap", new WeakMap)
        }
        getId(YY) {
          var QY, bY;
          return YY && null !== (QY = null === (bY = this.getMeta(YY)) || void 0 === bY ? void 0 : bY.id) && void 0 !== QY ? QY : -1
        }
        eT(YY) {
          return this.idNodeMap.get(YY) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(YY) {
          return this.nodeMetaMap.get(YY) || null
        }
        removeNodeFromMap(YY) {
          const QY = this.getId(YY);
          if (this.idNodeMap.delete(QY), YY.childNodes && YY.childNodes.forEach((YY => this.removeNodeFromMap(YY))), vQ(YY)) {
            const QY = cY.shadowRoot(YY);
            QY && this.removeNodeFromMap(QY), "IFRAME" === YY.nodeName && YY.contentDocument && this.removeNodeFromMap(YY.contentDocument)
          }
        }
        has(YY) {
          return this.idNodeMap.has(YY)
        }
        hasNode(YY) {
          return this.nodeMetaMap.has(YY)
        }
        add(YY, QY) {
          this.idNodeMap.set(QY.id, YY), this.nodeMetaMap.set(YY, QY)
        }
        replace(YY, QY) {
          const bY = this.eT(YY);
          if (bY) {
            const YY = this.nodeMetaMap.get(bY);
            YY && this.nodeMetaMap.set(QY, YY)
          }
          this.idNodeMap.set(YY, QY)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function DQ(YY) {
        let {
          element: QY,
          maskInputOptions: bY,
          tagName: lY,
          type: HY,
          value: vY,
          maskInputFn: qY
        } = YY, BY = vY || "";
        const VY = HY && GQ(HY);
        return (bY[lY.toLowerCase()] || VY && bY[VY]) && (BY = qY ? qY(BY, QY) : "*".repeat(BY.length)), BY
      }

      function GQ(YY) {
        return YY.toLowerCase()
      }
      var AQ = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function LQ(YY) {
        let {
          element: QY,
          name: bY,
          value: lY,
          maskAllElementAttributes: HY,
          maskAttributeFn: vY,
          isGenerated: qY = !1
        } = YY;
        return lY ? HY ? qY && AQ.has(GQ(bY)) ? lY : "*".repeat(lY.length) : vY ? vY(bY, lY, QY) : lY : lY
      }
      var mQ = "__rrweb_original__";

      function PQ(YY) {
        try {
          const QY = YY.type;
          return YY.hasAttribute("data-rr-is-password") ? "password" : QY ? GQ(QY) : null
        } catch (YY) {
          return null
        }
      }
      var rQ = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        jQ = /^(?:[a-z+]+:)?\/\//i,
        cQ = /^www\..*/i,
        hQ = /^(data:)([^,]*),(.*)/i;

      function wQ(YY, QY) {
        return (YY || "").replace(rQ, ((YY, bY, lY, HY, vY, qY) => {
          const BY = lY || vY || qY,
            VY = bY || HY || "";
          if (!BY) return YY;
          if (jQ.test(BY) || cQ.test(BY)) return `url(${VY}${BY}${VY})`;
          if (hQ.test(BY)) return `url(${VY}${BY}${VY})`;
          if ("/" === BY[0]) return `url(${VY}${function(YY){let QY="";return QY=YY.indexOf("//")>-1?YY.split("/").slice(0,3).join("/"):YY.split("/")[0],QY=QY.split("?")[0],QY}(QY)+BY}${VY})`;
          const yY = QY.split("/"),
            pY = BY.split("/");
          yY.pop();
          for (const QY of pY) "." !== QY && (".." === QY ? yY.pop() : yY.push(QY));
          return `url(${VY}${yY.join("/")}${VY})`
        }))
      }
      var dQ, gQ, zQ = new Map,
        iQ = 1,
        uQ = new RegExp("[^a-z0-9-_:]");

      function OQ() {
        return iQ++
      }
      var WQ = !1,
        tQ = /^[^ \t\n\r\u000c]+/,
        EQ = /^[, \t\n\r\u000c]+/,
        UQ = new WeakMap;

      function NQ(YY, QY) {
        return QY && "" !== QY.trim() ? IQ(YY, QY) : QY
      }

      function IQ(YY, QY) {
        let bY = UQ.get(YY);
        if (bY || (bY = YY.createElement("a"), UQ.set(YY, bY)), QY) {
          if (QY.startsWith("blob:") || QY.startsWith("data:")) return QY
        } else QY = "";
        return bY.setAttribute("href", QY), bY.href
      }

      function sQ(YY, QY) {
        return (null == QY ? void 0 : QY.maxBase64ImageLength) ? function(YY, QY) {
          return QY && YY.length > QY ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : YY
        }(YY, QY.maxBase64ImageLength) : YY
      }

      function nQ(YY, QY, bY, lY, HY, vY) {
        if (!lY) return lY;
        if ("src" === bY || "href" === bY && ("use" !== QY || "#" !== lY[0])) {
          if ("link" === QY && HY) {
            var qY;
            const YY = null === (qY = HY.sheet) || void 0 === qY ? void 0 : qY.href;
            if (YY) return YY
          }
          const bY = NQ(YY, lY);
          if (bY.startsWith("data:")) {
            if ("img" === QY && HY) {
              let YY = bY;
              return ((null == vY ? void 0 : vY.type) || void 0 !== (null == vY ? void 0 : vY.quality)) && (YY = function(YY, QY, bY, lY) {
                if (1e5 > QY.length) return QY;
                if (!YY.complete || 0 === YY.naturalWidth) return QY;
                if (YY.naturalWidth > 4096 || YY.naturalHeight > 4096) return QY;
                const HY = zQ.get(QY);
                if (HY && HY.type === bY && HY.quality === lY) return HY.result;
                try {
                  const HY = document.createElement("canvas");
                  HY.width = YY.naturalWidth, HY.height = YY.naturalHeight;
                  const vY = HY.getContext("2d");
                  if (!vY) return QY;
                  vY.drawImage(YY, 0, 0);
                  const qY = HY.toDataURL(bY || "image/webp", null != lY ? lY : .4),
                    BY = QY.length > qY.length ? qY : QY;
                  if (zQ.size >= 10) {
                    const YY = zQ.keys().next().value;
                    void 0 !== YY && zQ.delete(YY)
                  }
                  return zQ.set(QY, {
                    type: bY,
                    quality: lY,
                    result: BY
                  }), BY
                } catch (YY) {
                  return QY
                }
              }(HY, bY, vY.type, vY.quality)), sQ(YY, vY)
            }
            if ("image" === QY) return sQ(bY, vY)
          }
          return bY
        }
        if ("xlink:href" === bY && "#" !== lY[0]) {
          const bY = NQ(YY, lY);
          return "image" === QY && bY.startsWith("data:") ? sQ(bY, vY) : bY
        }
        return "background" !== bY || "table" !== QY && "td" !== QY && "th" !== QY ? "srcset" === bY ? function(YY, QY) {
          if ("" === QY.trim()) return QY;
          let bY = 0;

          function lY(YY) {
            let lY;
            const HY = YY.exec(QY.substring(bY));
            return HY ? (lY = HY[0], bY += lY.length, lY) : ""
          }
          const HY = [];
          for (; lY(EQ), QY.length > bY;) {
            let vY = lY(tQ);
            if ("," === vY.slice(-1)) vY = NQ(YY, vY.substring(0, vY.length - 1)), HY.push(vY);
            else {
              let lY = "";
              vY = NQ(YY, vY);
              let qY = !1;
              for (;;) {
                const YY = QY.charAt(bY);
                if ("" === YY) {
                  HY.push((vY + lY).trim());
                  break
                }
                if (qY) ")" === YY && (qY = !1);
                else {
                  if ("," === YY) {
                    bY += 1, HY.push((vY + lY).trim());
                    break
                  }
                  "(" === YY && (qY = !0)
                }
                lY += YY, bY += 1
              }
            }
          }
          return HY.join(", ")
        }(YY, lY) : "style" === bY ? wQ(lY, IQ(YY)) : "object" === QY && "data" === bY ? NQ(YY, lY) : lY : NQ(YY, lY)
      }

      function MQ(YY, QY, bY) {
        return ("video" === YY || "audio" === YY) && "autoplay" === GQ(QY)
      }

      function aQ(YY) {
        return "string" == typeof YY && GQ(YY).split(/\s+/).includes("stylesheet")
      }

      function XQ(YY, QY, bY) {
        if (!YY) return !1;
        if (YY.nodeType !== YY.ELEMENT_NODE) return !!bY && XQ(cY.parentNode(YY), QY, bY);
        for (let lY = YY.classList.length; lY--;)
          if (QY.test(YY.classList[lY])) return !0;
        return !!bY && XQ(cY.parentNode(YY), QY, bY)
      }

      function TQ(YY, QY, bY, lY) {
        let HY;
        if (vQ(YY)) {
          if (HY = YY, !cY.childNodes(HY).length) return !1
        } else {
          if (null === cY.parentElement(YY)) return !1;
          HY = cY.parentElement(YY)
        }
        try {
          if ("string" == typeof QY) {
            if (lY) {
              if (HY.closest(`.${QY}`)) return !0
            } else if (HY.classList.contains(QY)) return !0
          } else if (XQ(HY, QY, lY)) return !0;
          if (bY)
            if (lY) {
              if (HY.closest(bY)) return !0
            } else if (HY.matches(bY)) return !0
        } catch (YY) {}
        return !1
      }

      function RQ(YY, QY, bY) {
        const lY = YY.removeEventListener;
        "function" == typeof lY && lY.call(YY, QY, bY)
      }
      var SQ = new Map;

      function JQ(YY, QY) {
        return Array.from(YY.styleSheets).find((YY => YY.href === QY))
      }

      function kQ(YY) {
        return null == YY ? "" : YY.toLowerCase()
      }
      var Yb = !1,
        Qb = !1;

      function bb(YY, QY) {
        const {
          doc: bY,
          mirror: lY,
          blockClass: HY,
          blockSelector: vY,
          maskTextClass: qY,
          maskTextSelector: BY,
          skipChild: VY = !1,
          inlineStylesheet: yY = !0,
          maskInputOptions: pY = {},
          maskTextFn: ZY,
          maskInputFn: fY,
          maskAllElementAttributes: oY = !1,
          maskAttributeFn: FY,
          slimDOMOptions: xY,
          dataURLOptions: KY = {},
          inlineImages: eY = !1,
          recordCanvas: DY = !1,
          canvasMaskingConfigured: GY,
          onSerialize: AY,
          onIframeLoad: LY,
          iframeLoadTimeout: mY = 5e3,
          onIframeListenerRegistered: PY,
          onStylesheetLoad: rY,
          stylesheetLoadTimeout: jY = 5e3,
          keepIframeSrcFn: hY = () => !1,
          newlyAddedElement: wY = !1,
          depth: dY = 0,
          maxDepth: gY = 50
        } = QY;
        let {
          needsMask: zY
        } = QY, {
          preserveWhiteSpace: iY = !0
        } = QY;
        if (dY >= gY) return Qb = !0, Yb || (Yb = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${gY}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        zY || (zY = TQ(YY, qY, BY, void 0 === zY)), uY > 0 && (tY.nodeCount += 1);
        const OY = function(YY, QY) {
          const {
            doc: bY,
            mirror: lY,
            blockClass: HY,
            blockSelector: vY,
            needsMask: qY,
            inlineStylesheet: BY,
            maskInputOptions: VY = {},
            maskTextFn: yY,
            maskInputFn: pY,
            maskAllElementAttributes: ZY = !1,
            maskAttributeFn: fY,
            dataURLOptions: oY = {},
            inlineImages: FY,
            recordCanvas: xY,
            canvasMaskingConfigured: KY,
            keepIframeSrcFn: eY,
            newlyAddedElement: DY = !1
          } = QY, GY = function(YY, QY) {
            if (!QY.hasNode(YY)) return;
            const bY = QY.getId(YY);
            return 1 === bY ? void 0 : bY
          }(bY, lY);
          switch (YY.nodeType) {
            case YY.DOCUMENT_NODE:
              return "CSS1Compat" !== YY.compatMode ? {
                type: CY.Document,
                childNodes: [],
                compatMode: YY.compatMode
              } : {
                type: CY.Document,
                childNodes: []
              };
            case YY.DOCUMENT_TYPE_NODE:
              return {
                type: CY.DocumentType, name: YY.name, publicId: YY.publicId, systemId: YY.systemId, rootId: GY
              };
            case YY.ELEMENT_NODE:
              return function(YY, QY) {
                const {
                  doc: bY,
                  blockClass: lY,
                  blockSelector: HY,
                  inlineStylesheet: vY,
                  maskInputOptions: qY = {},
                  maskInputFn: BY,
                  maskAllElementAttributes: VY = !1,
                  maskAttributeFn: yY,
                  dataURLOptions: pY = {},
                  inlineImages: ZY,
                  recordCanvas: fY,
                  canvasMaskingConfigured: oY,
                  keepIframeSrcFn: FY,
                  newlyAddedElement: xY = !1,
                  rootId: KY
                } = QY, eY = function(YY, QY, bY) {
                  try {
                    if ("string" == typeof QY) {
                      if (YY.classList.contains(QY)) return !0
                    } else
                      for (let bY = YY.classList.length; bY--;)
                        if (QY.test(YY.classList[bY])) return !0;
                    if (bY) return YY.matches(bY)
                  } catch (YY) {}
                  return !1
                }(YY, lY, HY), DY = function(YY) {
                  if (YY instanceof HTMLFormElement) return "form";
                  const QY = GQ(YY.tagName);
                  return uQ.test(QY) ? "div" : QY
                }(YY), GY = new Set;
                let AY = {};
                const LY = YY.attributes.length;
                for (let CY = 0; LY > CY; CY++) {
                  const QY = YY.attributes[CY];
                  MQ(DY, QY.name) || (AY[QY.name] = nQ(bY, DY, GQ(QY.name), QY.value, YY, pY))
                }
                if ("link" === DY && vY && !eY && aQ(AY.rel)) {
                  let QY = YY.sheet;
                  if (!QY) {
                    const lY = function(YY) {
                      return YY.href
                    }(YY);
                    lY && (QY = JQ(bY, lY), !QY && lY.includes(".css")) && (QY = JQ(bY, window.location.origin + "/" + lY.replace(window.location.href, "")))
                  }
                  let lY = null;
                  QY && (kY(QY) ? uY > 0 && (NY.push(YY), IY += 1) : lY = ZQ(QY)), lY && (delete AY.rel, delete AY.href, AY._cssText = lY)
                }
                var mY;
                if ("style" === DY && YY.sheet && !(YY.innerText || cY.textContent(YY) || "").trim().length) {
                  const QY = SY((() => ZQ(YY.sheet)));
                  QY && (AY._cssText = QY)
                }
                if ("input" === DY || "textarea" === DY || "select" === DY) {
                  const QY = YY.value,
                    bY = YY.checked;
                  "radio" !== AY.type && "checkbox" !== AY.type && "submit" !== AY.type && "button" !== AY.type && QY ? AY.value = DQ({
                    element: YY,
                    type: PQ(YY),
                    tagName: DY,
                    value: QY,
                    maskInputOptions: qY,
                    maskInputFn: BY
                  }) : bY && (AY.checked = bY)
                }
                if ("option" === DY && (YY.selected && !qY.select ? AY.selected = !0 : delete AY.selected), "dialog" === DY && YY.open) {
                  try {
                    AY.rr_open_mode = YY.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (YY) {
                    AY.rr_open_mode = "modal", AY.ph_rr_could_not_detect_modal = !0
                  }
                  GY.add("rr_open_mode")
                }
                if ("canvas" === DY && fY && !(null == oY ? void 0 : oY())) try {
                  if ("2d" === YY.__context)(function(YY) {
                    const QY = YY.getContext("2d");
                    if (!QY) return !0;
                    for (let bY = 0; YY.width > bY; bY += 50)
                      for (let lY = 0; YY.height > lY; lY += 50) {
                        const HY = QY.getImageData,
                          vY = mQ in HY ? HY[mQ] : HY;
                        let qY;
                        try {
                          qY = vY.call(QY, bY, lY, Math.min(50, YY.width - bY), Math.min(50, YY.height - lY))
                        } catch (YY) {
                          return !1
                        }
                        if (new Uint32Array(qY.data.buffer).some((YY => 0 !== YY))) return !1
                      }
                    return !0
                  })(YY) || (AY.rr_dataURL = YY.toDataURL(pY.type, pY.quality));
                  else if (!("__context" in YY)) {
                    const QY = YY.toDataURL(pY.type, pY.quality),
                      lY = bY.createElement("canvas");
                    lY.width = YY.width, lY.height = YY.height, QY !== lY.toDataURL(pY.type, pY.quality) && (AY.rr_dataURL = QY)
                  }
                } catch (YY) {
                  "SecurityError" === (null == (mY = YY) ? void 0 : mY.name) ? WQ || (WQ = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", mY)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", mY)
                }
                let PY, rY = !1;
                if ("img" === DY && ZY) {
                  dQ || (dQ = bY.createElement("canvas"), gQ = dQ.getContext("2d"));
                  const QY = YY,
                    lY = QY.currentSrc || QY.getAttribute("src") || "<unknown-src>",
                    HY = QY.crossOrigin,
                    vY = (QY, bY) => rY ? LQ({
                      element: YY,
                      name: QY,
                      value: bY,
                      maskAllElementAttributes: VY,
                      maskAttributeFn: yY
                    }) : bY,
                    qY = () => {
                      RQ(QY, "load", qY);
                      try {
                        dQ.width = QY.naturalWidth, dQ.height = QY.naturalHeight, gQ.drawImage(QY, 0, 0);
                        const YY = dQ.toDataURL(pY.type, pY.quality);
                        AY.rr_dataURL = vY("rr_dataURL", YY)
                      } catch (YY) {
                        if ("anonymous" !== QY.crossOrigin) return QY.crossOrigin = "anonymous", void(QY.complete && 0 !== QY.naturalWidth ? qY() : QY.addEventListener("load", qY));
                        console.warn(`Cannot inline img src=${lY}! Error: ${YY}`)
                      }
                      "anonymous" === QY.crossOrigin && (HY ? AY.crossOrigin = vY("crossOrigin", HY) : QY.removeAttribute("crossorigin"))
                    };
                  QY.complete && 0 !== QY.naturalWidth ? qY() : QY.addEventListener("load", qY)
                }
                if ("audio" === DY || "video" === DY) {
                  const QY = AY;
                  QY.rr_mediaState = YY.paused ? "paused" : "played", GY.add("rr_mediaState"), QY.rr_mediaCurrentTime = YY.currentTime, QY.rr_mediaPlaybackRate = YY.playbackRate, QY.rr_mediaMuted = YY.muted, QY.rr_mediaLoop = YY.loop, QY.rr_mediaVolume = YY.volume
                }
                if (xY || (YY.scrollLeft && (AY.rr_scrollLeft = YY.scrollLeft), YY.scrollTop && (AY.rr_scrollTop = YY.scrollTop)), eY) {
                  var jY, hY, wY;
                  const {
                    width: QY,
                    height: lY,
                    left: HY,
                    top: vY
                  } = YY.getBoundingClientRect(), qY = null === (jY = bY.defaultView) || void 0 === jY ? void 0 : jY.getComputedStyle(YY);
                  AY = {
                    class: AY.class,
                    rr_width: `${QY}px`,
                    rr_height: `${lY}px`,
                    rr_left: `${Math.floor(HY+((null===(hY=bY.defaultView)||void 0===hY?void 0:hY.scrollX)||0))}px`,
                    rr_top: `${Math.floor(vY+((null===(wY=bY.defaultView)||void 0===wY?void 0:wY.scrollY)||0))}px`
                  }, GY.add("rr_width"), GY.add("rr_height"), GY.add("rr_left"), GY.add("rr_top"), qY && (AY.rr_position = qY.position || "static", GY.add("rr_position"), qY.transform && "none" !== qY.transform && (AY.rr_transform = qY.transform, GY.add("rr_transform")), qY.display && qY.display.startsWith("inline") && (AY.rr_display = qY.display, GY.add("rr_display")))
                }
                if ("iframe" !== DY || FY(AY.src) || (YY.contentDocument || (AY.rr_src = AY.src), delete AY.src), VY || yY)
                  for (const [CY, cY] of Object.entries(AY)) "string" != typeof cY && null !== cY || (AY[CY] = LQ({
                    element: YY,
                    name: CY,
                    value: cY,
                    maskAllElementAttributes: VY,
                    maskAttributeFn: yY,
                    isGenerated: GY.has(CY)
                  }));
                rY = !0;
                try {
                  customElements.get(DY) && (PY = !0)
                } catch (YY) {}
                return {
                  type: CY.Element,
                  tagName: DY,
                  attributes: AY,
                  childNodes: [],
                  isSVG: (dY = YY, Boolean("svg" === dY.tagName || dY.ownerSVGElement) || void 0),
                  needBlock: eY,
                  rootId: KY,
                  isCustom: PY
                };
                var dY
              }(YY, {
                doc: bY,
                blockClass: HY,
                blockSelector: vY,
                inlineStylesheet: BY,
                maskInputOptions: VY,
                maskInputFn: pY,
                maskAllElementAttributes: ZY,
                maskAttributeFn: fY,
                dataURLOptions: oY,
                inlineImages: FY,
                recordCanvas: xY,
                canvasMaskingConfigured: KY,
                keepIframeSrcFn: eY,
                newlyAddedElement: DY,
                rootId: GY
              });
            case YY.TEXT_NODE:
              return function(YY, QY) {
                const {
                  needsMask: bY,
                  maskTextFn: lY,
                  rootId: HY
                } = QY, vY = cY.parentNode(YY), qY = vY && vY.tagName;
                let BY = cY.textContent(YY);
                const VY = "STYLE" === qY || void 0,
                  yY = "SCRIPT" === qY || void 0;
                if (VY && BY) {
                  try {
                    var pY;
                    if (YY.nextSibling || YY.previousSibling);
                    else if (kY(vY.sheet));
                    else if (null === (pY = vY.sheet) || void 0 === pY ? void 0 : pY.cssRules) {
                      const YY = ZQ(vY.sheet);
                      YY && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(YY) && (BY = YY)
                    }
                  } catch (QY) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${QY}`, YY)
                  }
                  BY = wQ(BY, IQ(QY.doc))
                }
                return yY && (BY = "SCRIPT_PLACEHOLDER"), !VY && !yY && BY && bY && (BY = lY ? lY(BY, cY.parentElement(YY)) : BY.replace(/[\S]/g, "*")), {
                  type: CY.Text,
                  textContent: BY || "",
                  isStyle: VY,
                  rootId: HY
                }
              }(YY, {
                doc: bY,
                needsMask: qY,
                maskTextFn: yY,
                rootId: GY
              });
            case YY.CDATA_SECTION_NODE:
              return {
                type: CY.CDATA, textContent: "", rootId: GY
              };
            case YY.COMMENT_NODE:
              return {
                type: CY.Comment, textContent: cY.textContent(YY) || "", rootId: GY
              };
            default:
              return !1
          }
        }(YY, {
          doc: bY,
          mirror: lY,
          blockClass: HY,
          blockSelector: vY,
          needsMask: zY,
          inlineStylesheet: yY,
          maskInputOptions: pY,
          maskTextFn: ZY,
          maskInputFn: fY,
          maskAllElementAttributes: oY,
          maskAttributeFn: FY,
          dataURLOptions: KY,
          inlineImages: eY,
          recordCanvas: DY,
          canvasMaskingConfigured: GY,
          keepIframeSrcFn: hY,
          newlyAddedElement: wY
        });
        if (!OY) return console.warn(YY, "not serialized"), null;
        let WY;
        WY = lY.hasNode(YY) ? lY.getId(YY) : function(YY, QY) {
          if (QY.comment && YY.type === CY.Comment) return !0;
          if (YY.type === CY.Element) {
            if (QY.script && ("script" === YY.tagName || "link" === YY.tagName && ("preload" === YY.attributes.rel && "script" === YY.attributes.as || "modulepreload" === YY.attributes.rel) || "link" === YY.tagName && "prefetch" === YY.attributes.rel && "string" == typeof YY.attributes.href && "js" === function(YY) {
                var QY;
                let bY;
                try {
                  bY = new URL(YY, window.location.href)
                } catch (YY) {
                  return null
                }
                const lY = bY.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (QY = null == lY ? void 0 : lY[1]) && void 0 !== QY ? QY : null
              }(YY.attributes.href))) return !0;
            if (QY.headFavicon && ("link" === YY.tagName && "shortcut icon" === YY.attributes.rel || "meta" === YY.tagName && (kQ(YY.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === kQ(YY.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(kQ(YY.attributes.rel))))) return !0;
            if ("meta" === YY.tagName) {
              if (QY.headMetaDescKeywords && kQ(YY.attributes.name).match(/^description|keywords$/)) return !0;
              if (QY.headMetaSocial && (kQ(YY.attributes.property).match(/^(og|twitter|fb):/) || kQ(YY.attributes.name).match(/^(og|twitter):/) || "pinterest" === kQ(YY.attributes.name))) return !0;
              if (QY.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(kQ(YY.attributes.name))) return !0;
              if (QY.headMetaHttpEquiv && void 0 !== YY.attributes["http-equiv"]) return !0;
              if (QY.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(kQ(YY.attributes.name)) || kQ(YY.attributes.property).match(/^article:/) || kQ(YY.attributes.property).match(/^product:/))) return !0;
              if (QY.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(kQ(YY.attributes.name))) return !0
            }
          }
          return !1
        }(OY, xY) || !iY && OY.type === CY.Text && !OY.isStyle && !OY.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : OQ();
        const EY = Object.assign(OY, {
          id: WY
        });
        if (lY.add(YY, EY), -2 === WY) return null;
        AY && AY(YY);
        let UY = !VY;
        if (EY.type === CY.Element) {
          UY = UY && !EY.needBlock, delete EY.needBlock;
          const QY = cY.shadowRoot(YY);
          QY && BQ(QY) && (EY.isShadowHost = !0)
        }
        if ((EY.type === CY.Document || EY.type === CY.Element) && UY) {
          xY.headWhitespace && EY.type === CY.Element && "head" === EY.tagName && (iY = !1);
          const QY = {
            doc: bY,
            mirror: lY,
            blockClass: HY,
            blockSelector: vY,
            needsMask: zY,
            maskTextClass: qY,
            maskTextSelector: BY,
            skipChild: VY,
            inlineStylesheet: yY,
            maskInputOptions: pY,
            maskTextFn: ZY,
            maskInputFn: fY,
            maskAllElementAttributes: oY,
            maskAttributeFn: FY,
            slimDOMOptions: xY,
            dataURLOptions: KY,
            inlineImages: eY,
            recordCanvas: DY,
            canvasMaskingConfigured: GY,
            preserveWhiteSpace: iY,
            onSerialize: AY,
            onIframeLoad: LY,
            iframeLoadTimeout: mY,
            onIframeListenerRegistered: PY,
            onStylesheetLoad: rY,
            stylesheetLoadTimeout: jY,
            keepIframeSrcFn: hY,
            depth: dY + 1,
            maxDepth: gY
          };
          if (EY.type === CY.Element && "textarea" === EY.tagName && void 0 !== EY.attributes.value);
          else
            for (const bY of Array.from(cY.childNodes(YY))) {
              const YY = bb(bY, QY);
              YY && EY.childNodes.push(YY)
            }
          let wY = null;
          if (vQ(YY) && (wY = cY.shadowRoot(YY)))
            for (const YY of Array.from(cY.childNodes(wY))) {
              const bY = bb(YY, QY);
              bY && (BQ(wY) && (bY.isShadow = !0), EY.childNodes.push(bY))
            }
        }
        const sY = cY.parentNode(YY);
        if (sY && qQ(sY) && BQ(sY) && (EY.isShadow = !0), EY.type === CY.Element && "iframe" === EY.tagName) {
          const QY = function(YY, QY, bY) {
            const lY = () => {},
              HY = YY.contentWindow;
            if (!HY) return lY;
            let vY;
            try {
              vY = HY.document.readyState
            } catch (YY) {
              return lY
            }
            const qY = () => QY();
            if ("complete" !== vY) {
              let lY = !1,
                HY = null;
              const vY = () => {
                  lY || (lY = !0, null !== HY && (clearTimeout(HY), HY = null), RQ(YY, "load", BY), YY.addEventListener("load", qY), QY())
                },
                BY = () => vY();
              return HY = setTimeout(vY, bY), YY.addEventListener("load", BY), () => {
                null !== HY && (clearTimeout(HY), HY = null), lY ? RQ(YY, "load", qY) : (lY = !0, RQ(YY, "load", BY))
              }
            }
            const BY = "about:blank";
            let VY;
            try {
              VY = HY.location.href
            } catch (YY) {
              return lY
            }
            if (VY !== BY || YY.src === BY || "" === YY.src) {
              const bY = setTimeout(QY, 0);
              return YY.addEventListener("load", qY), () => {
                clearTimeout(bY), RQ(YY, "load", qY)
              }
            }
            return YY.addEventListener("load", qY), () => {
              RQ(YY, "load", qY)
            }
          }(YY, (() => {
            const QY = YY.contentDocument;
            if (QY && LY) {
              const bY = bb(QY, {
                doc: QY,
                mirror: lY,
                blockClass: HY,
                blockSelector: vY,
                needsMask: zY,
                maskTextClass: qY,
                maskTextSelector: BY,
                skipChild: !1,
                inlineStylesheet: yY,
                maskInputOptions: pY,
                maskTextFn: ZY,
                maskInputFn: fY,
                maskAllElementAttributes: oY,
                maskAttributeFn: FY,
                slimDOMOptions: xY,
                dataURLOptions: KY,
                inlineImages: eY,
                recordCanvas: DY,
                canvasMaskingConfigured: GY,
                preserveWhiteSpace: iY,
                onSerialize: AY,
                onIframeLoad: LY,
                iframeLoadTimeout: mY,
                onIframeListenerRegistered: PY,
                onStylesheetLoad: rY,
                stylesheetLoadTimeout: jY,
                keepIframeSrcFn: hY,
                depth: dY + 1,
                maxDepth: gY
              });
              bY && LY(YY, bY)
            }
          }), mY);
          null == PY || PY(YY, QY)
        }
        return EY.type === CY.Element && "link" === EY.tagName && aQ(EY.attributes.rel) && function(QY, VY, CY) {
          if (SQ.has(QY)) return;
          let PY;
          try {
            PY = QY.sheet
          } catch (YY) {
            return
          }
          if (PY) return;
          const cY = new AbortController;
          let wY = !1;
          const uY = () => {
              if (!wY) {
                wY = !0;
                try {
                  (() => {
                    if (rY) {
                      const QY = bb(YY, {
                        doc: bY,
                        mirror: lY,
                        blockClass: HY,
                        blockSelector: vY,
                        needsMask: zY,
                        maskTextClass: qY,
                        maskTextSelector: BY,
                        skipChild: !1,
                        inlineStylesheet: yY,
                        maskInputOptions: pY,
                        maskTextFn: ZY,
                        maskInputFn: fY,
                        maskAllElementAttributes: oY,
                        maskAttributeFn: FY,
                        slimDOMOptions: xY,
                        dataURLOptions: KY,
                        inlineImages: eY,
                        recordCanvas: DY,
                        canvasMaskingConfigured: GY,
                        preserveWhiteSpace: iY,
                        onSerialize: AY,
                        onIframeLoad: LY,
                        iframeLoadTimeout: mY,
                        onStylesheetLoad: rY,
                        stylesheetLoadTimeout: jY,
                        keepIframeSrcFn: hY,
                        depth: dY,
                        maxDepth: gY
                      });
                      QY && rY(YY, QY)
                    }
                  })()
                } finally {
                  SQ.delete(QY), cY.abort()
                }
              }
            },
            OY = setTimeout(uY, CY);
          cY.signal.addEventListener("abort", (() => clearTimeout(OY)), {
            once: !0
          }), QY.addEventListener("load", uY, {
            signal: cY.signal,
            once: !0
          }), SQ.set(QY, cY)
        }(YY, 0, jY), EY
      }

      function lb(YY) {
        return !0 === YY || "all" === YY ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === YY,
          headMetaDescKeywords: "all" === YY,
          headTitleMutations: "all" === YY
        } : !1 === YY ? {} : YY
      }
      var Hb = class YY {
        constructor() {
          HQ(this, "parentElement", null), HQ(this, "parentNode", null), HQ(this, "ownerDocument", void 0), HQ(this, "firstChild", null), HQ(this, "lastChild", null), HQ(this, "previousSibling", null), HQ(this, "nextSibling", null), HQ(this, "ELEMENT_NODE", 1), HQ(this, "TEXT_NODE", 3), HQ(this, "nodeType", void 0), HQ(this, "nodeName", void 0), HQ(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const YY = [];
          let QY = this.firstChild;
          for (; QY;) YY.push(QY), QY = QY.nextSibling;
          return YY
        }
        contains(QY) {
          if (!(QY instanceof YY)) return !1;
          if (QY.ownerDocument !== this.ownerDocument) return !1;
          if (QY === this) return !0;
          for (; QY.parentNode;) {
            if (QY.parentNode === this) return !0;
            QY = QY.parentNode
          }
          return !1
        }
        appendChild(YY) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(YY, QY) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(YY) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function vb(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const lY = {
          capture: !0,
          passive: !0
        };
        return bY.addEventListener(YY, QY, lY), () => qb(bY, YY, QY, lY)
      }

      function qb(YY, QY, bY, lY) {
        Bb((() => {
          const HY = YY.removeEventListener;
          "function" == typeof HY && (void 0 !== lY ? HY.call(YY, QY, bY, lY) : HY.call(YY, QY, bY))
        }))
      }

      function Bb(YY) {
        try {
          YY()
        } catch (YY) {
          if (!(YY instanceof DOMException && "SecurityError" === YY.name)) throw YY
        }
      }

      function Vb(YY) {
        YY.forEach((YY => {
          if ("function" == typeof YY) try {
            YY()
          } catch (YY) {}
        }))
      }
      var yb = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        pb = {
          map: {},
          getId: () => (console.warn(yb), -1),
          eT: () => (console.warn(yb), null),
          removeNodeFromMap() {
            console.warn(yb)
          },
          has: () => (console.warn(yb), !1),
          reset() {
            console.warn(yb)
          }
        };

      function Zb(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          lY = null,
          HY = 0;
        return function() {
          for (var vY = arguments.length, qY = new Array(vY), BY = 0; BY < vY; BY++) qY[BY] = arguments[BY];
          const VY = Date.now();
          HY || !1 !== bY.leading || (HY = VY);
          const yY = QY - (VY - HY),
            pY = this;
          0 >= yY || yY > QY ? (lY && (clearTimeout(lY), lY = null), HY = VY, YY.apply(pY, qY)) : lY || !1 === bY.trailing || (lY = setTimeout((() => {
            HY = !1 === bY.leading ? 0 : Date.now(), lY = null, YY.apply(pY, qY)
          }), yY))
        }
      }

      function fb(YY, QY, bY, lY) {
        let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const vY = HY.Object.getOwnPropertyDescriptor(YY, QY),
          qY = () => fb(YY, QY, vY || {}, !0);
        if (lY) return HY.Object.defineProperty(YY, QY, bY), qY;
        const BY = function(YY) {
          let QY = "function" == typeof YY.setTimeout ? YY.setTimeout : void 0;
          try {
            var bY, lY;
            const HY = null === (bY = YY.Zone) || void 0 === bY || null === (lY = bY.__symbol__) || void 0 === lY ? void 0 : lY.call(bY, "setTimeout"),
              vY = HY ? YY[HY] : void 0;
            "function" == typeof vY && (QY = vY)
          } catch (YY) {}
          if (!QY) return () => {};
          const HY = QY;
          return QY => {
            try {
              HY.call(YY, QY, 0)
            } catch (YY) {}
          }
        }(HY);
        return HY.Object.defineProperty(YY, QY, {
          set(YY) {
            if (BY((() => {
                try {
                  bY.set.call(this, YY)
                } catch (YY) {}
              })), vY && vY.set) {
              if (vY.get) try {
                vY.get.call(this)
              } catch (YY) {
                return
              }
              vY.set.call(this, YY)
            }
          }
        }), qY
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (pb = new Proxy(pb, {
        get: (YY, QY, bY) => ("map" === QY && console.warn(yb), Reflect.get(YY, QY, bY))
      }));
      var Cb = Date.now;

      function ob(YY) {
        var QY, bY, lY, HY;
        const vY = YY.document;
        return {
          left: vY.scrollingElement ? vY.scrollingElement.scrollLeft : void 0 !== YY.pageXOffset ? YY.pageXOffset : vY.documentElement.scrollLeft || (null == vY ? void 0 : vY.body) && (null === (QY = cY.parentElement(vY.body)) || void 0 === QY ? void 0 : QY.scrollLeft) || (null == vY || null === (bY = vY.body) || void 0 === bY ? void 0 : bY.scrollLeft) || 0,
          top: vY.scrollingElement ? vY.scrollingElement.scrollTop : void 0 !== YY.pageYOffset ? YY.pageYOffset : (null == vY ? void 0 : vY.documentElement.scrollTop) || (null == vY ? void 0 : vY.body) && (null === (lY = cY.parentElement(vY.body)) || void 0 === lY ? void 0 : lY.scrollTop) || (null == vY || null === (HY = vY.body) || void 0 === HY ? void 0 : HY.scrollTop) || 0
        }
      }

      function Fb() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function xb() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function Kb(YY) {
        return YY ? YY.nodeType === YY.ELEMENT_NODE ? YY : cY.parentElement(YY) : null
      }

      function eb(YY, QY, bY, lY) {
        if (!YY) return !1;
        const HY = Kb(YY);
        if (!HY) return !1;
        try {
          if ("string" == typeof QY) {
            if (HY.classList.contains(QY)) return !0;
            if (lY && null !== HY.closest("." + QY)) return !0
          } else if (XQ(HY, QY, lY)) return !0
        } catch (YY) {}
        if (bY) {
          if (HY.matches(bY)) return !0;
          if (lY && null !== HY.closest(bY)) return !0
        }
        return !1
      }

      function Db(YY, QY, bY) {
        return !("TITLE" !== YY.tagName || !bY.headTitleMutations) || -2 === QY.getId(YY)
      }

      function Gb(YY, QY) {
        if (qQ(YY)) return !1;
        const bY = QY.getId(YY);
        if (!QY.has(bY)) return !0;
        const lY = cY.parentNode(YY);
        return (!lY || lY.nodeType !== YY.DOCUMENT_NODE) && (!lY || Gb(lY, QY))
      }

      function Ab(YY) {
        return Boolean(YY.changedTouches)
      }

      function Lb(YY, QY) {
        return Boolean("IFRAME" === YY.nodeName && QY.getMeta(YY))
      }

      function mb(YY, QY) {
        return Boolean("LINK" === YY.nodeName && YY.nodeType === YY.ELEMENT_NODE && YY.getAttribute && "stylesheet" === YY.getAttribute("rel") && QY.getMeta(YY))
      }

      function Pb(YY) {
        return !!YY && (YY instanceof Hb && "shadowRoot" in YY ? Boolean(YY.shadowRoot) : Boolean(cY.shadowRoot(YY)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (Cb = () => (new Date).getTime());
      var rb = class {
        constructor() {
          HQ(this, "id", 1), HQ(this, "styleIDMap", new WeakMap), HQ(this, "idStyleMap", new Map)
        }
        getId(YY) {
          var QY;
          return null !== (QY = this.styleIDMap.get(YY)) && void 0 !== QY ? QY : -1
        }
        has(YY) {
          return this.styleIDMap.has(YY)
        }
        add(YY, QY) {
          if (this.has(YY)) return this.getId(YY);
          let bY;
          return bY = void 0 === QY ? this.id++ : QY, this.styleIDMap.set(YY, bY), this.idStyleMap.set(bY, YY), bY
        }
        getStyle(YY) {
          return this.idStyleMap.get(YY) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function jb(YY) {
        var QY;
        let bY = null;
        return "getRootNode" in YY && (null === (QY = cY.getRootNode(YY)) || void 0 === QY ? void 0 : QY.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && cY.host(cY.getRootNode(YY)) && (bY = cY.host(cY.getRootNode(YY))), bY
      }

      function cb(YY) {
        const QY = YY.ownerDocument;
        if (!QY) return !1;
        if (cY.contains(QY, YY)) return !0;
        const bY = cY.isConnected(YY);
        return "boolean" == typeof bY ? bY : function(YY) {
          const QY = YY.ownerDocument;
          if (!QY) return !1;
          const bY = function(YY) {
            let QY, bY = YY;
            for (; QY = jb(bY);) bY = QY;
            return bY
          }(YY);
          return cY.contains(QY, bY)
        }(YY)
      }

      function hb(YY) {
        return "__ln" in YY
      }
      var wb, db = class {
          constructor() {
            HQ(this, "length", 0), HQ(this, "head", null), HQ(this, "tail", null)
          }
          get(YY) {
            if (YY >= this.length) throw new Error("Position outside of list range");
            let QY = this.head;
            for (let bY = 0; YY > bY; bY++) QY = (null == QY ? void 0 : QY.next) || null;
            return QY
          }
          addNode(YY) {
            const QY = {
              value: YY,
              previous: null,
              next: null
            };
            if (YY.__ln = QY, YY.previousSibling && hb(YY.previousSibling)) {
              const bY = YY.previousSibling.__ln.next;
              QY.next = bY, QY.previous = YY.previousSibling.__ln, YY.previousSibling.__ln.next = QY, bY && (bY.previous = QY)
            } else if (YY.nextSibling && hb(YY.nextSibling) && YY.nextSibling.__ln.previous) {
              const bY = YY.nextSibling.__ln.previous;
              QY.previous = bY, QY.next = YY.nextSibling.__ln, YY.nextSibling.__ln.previous = QY, bY && (bY.next = QY)
            } else this.head && (this.head.previous = QY), QY.next = this.head, this.head = QY;
            null === QY.next && (this.tail = QY), this.length++
          }
          removeNode(YY) {
            const QY = YY.__ln;
            this.head && (QY.previous ? (QY.previous.next = QY.next, QY.next ? QY.next.previous = QY.previous : this.tail = QY.previous) : (this.head = QY.next, this.head ? this.head.previous = null : this.tail = null), YY.__ln && delete YY.__ln, this.length--)
          }
        },
        gb = (YY, QY) => `${YY}@${QY}`,
        zb = class {
          constructor() {
            HQ(this, "frozen", !1), HQ(this, "locked", !1), HQ(this, "texts", []), HQ(this, "attributes", []), HQ(this, "attributeMap", new WeakMap), HQ(this, "generatedAttributes", new WeakMap), HQ(this, "removes", []), HQ(this, "mapRemoves", new Set), HQ(this, "movedMap", {}), HQ(this, "addedSet", new Set), HQ(this, "movedSet", new Set), HQ(this, "droppedSet", new Set), HQ(this, "removesSubTreeCache", new Set), HQ(this, "mutationCb", void 0), HQ(this, "blockClass", void 0), HQ(this, "blockSelector", void 0), HQ(this, "maskTextClass", void 0), HQ(this, "maskTextSelector", void 0), HQ(this, "inlineStylesheet", void 0), HQ(this, "maskInputOptions", void 0), HQ(this, "maskTextFn", void 0), HQ(this, "maskInputFn", void 0), HQ(this, "maskAllElementAttributes", void 0), HQ(this, "maskAttributeFn", void 0), HQ(this, "keepIframeSrcFn", void 0), HQ(this, "recordCanvas", void 0), HQ(this, "canvasMaskingConfigured", void 0), HQ(this, "inlineImages", void 0), HQ(this, "slimDOMOptions", void 0), HQ(this, "dataURLOptions", void 0), HQ(this, "doc", void 0), HQ(this, "mirror", void 0), HQ(this, "iframeManager", void 0), HQ(this, "stylesheetManager", void 0), HQ(this, "shadowDomManager", void 0), HQ(this, "canvasManager", void 0), HQ(this, "processedNodeManager", void 0), HQ(this, "unattachedDoc", void 0), HQ(this, "canvasManagerReleased", !1), HQ(this, "processMutations", (YY => {
              YY.forEach(this.processMutation), this.emit()
            })), HQ(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const YY = hY(),
                QY = zY();
              try {
                this.processBufferedMutations()
              } finally {
                bY = hY() - YY, lY = QY, uY > 0 || iY(bY, null != lY ? lY : wY) || bY > nY.slowestBatchMs && (nY.slowestBatchMs = bY)
              }
              var bY, lY
            })), HQ(this, "processBufferedMutations", (() => {
              const YY = [],
                QY = new Set,
                bY = new db,
                lY = YY => {
                  let QY = YY,
                    bY = -2;
                  for (; - 2 === bY;) QY = QY && QY.nextSibling, bY = QY && this.mirror.getId(QY);
                  return bY
                };
              let HY;
              const vY = vY => {
                var qY;
                const BY = cY.parentNode(vY);
                if (!BY || !cb(vY) || "TEXTAREA" === BY.tagName) return;
                if (this.isBlockedAtEmission(BY)) return;
                const VY = qQ(BY) ? this.mirror.getId(jb(vY)) : this.mirror.getId(BY),
                  yY = lY(vY);
                if (-1 === VY || -1 === yY) return bY.addNode(vY);
                null !== (qY = HY) && void 0 !== qY || (HY = {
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
                  onSerialize: YY => {
                    Lb(YY, this.mirror) && this.iframeManager.addIframe(YY), mb(YY, this.mirror) && this.stylesheetManager.trackLinkElement(YY), Pb(YY) && !eb(YY, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(cY.shadowRoot(YY), this.doc)
                  },
                  onIframeLoad: (YY, QY) => {
                    this.iframeManager.attachIframe(YY, QY), this.shadowDomManager.observeAttachShadow(YY)
                  },
                  onIframeListenerRegistered: (YY, QY) => {
                    this.iframeManager.registerLoadListenerDisposer(YY, QY)
                  },
                  onStylesheetLoad: (YY, QY) => {
                    this.stylesheetManager.attachLinkElement(YY, QY)
                  }
                });
                const pY = bb(vY, HY);
                pY && (YY.push({
                  parentId: VY,
                  nextId: yY,
                  node: pY
                }), QY.add(pY.id))
              };
              for (const VY of this.mapRemoves) this.mapRemoves.delete(VY), this.mirror.removeNodeFromMap(VY);
              for (const VY of this.movedSet) ub(this.removesSubTreeCache, VY) && !this.movedSet.has(cY.parentNode(VY)) || vY(VY);
              for (const VY of this.addedSet) Ob(this.droppedSet, VY) || ub(this.removesSubTreeCache, VY) ? Ob(this.movedSet, VY) ? vY(VY) : this.droppedSet.add(VY) : vY(VY);
              let qY = null;
              for (; bY.length;) {
                let YY = null;
                if (qY) {
                  const QY = this.mirror.getId(cY.parentNode(qY.value)),
                    bY = lY(qY.value); - 1 !== QY && -1 !== bY && (YY = qY)
                }
                if (!YY) {
                  let QY = bY.tail;
                  for (; QY;) {
                    const bY = QY;
                    if (QY = QY.previous, bY) {
                      const QY = this.mirror.getId(cY.parentNode(bY.value));
                      if (-1 === lY(bY.value)) continue;
                      if (-1 !== QY) {
                        YY = bY;
                        break
                      } {
                        const QY = cY.parentNode(bY.value);
                        if (QY && QY.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const lY = cY.host(QY);
                          if (-1 !== this.mirror.getId(lY)) {
                            YY = bY;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!YY) {
                  for (; bY.head;) bY.removeNode(bY.head.value);
                  break
                }
                qY = YY.previous, bY.removeNode(YY.value), vY(YY.value)
              }
              const BY = {
                texts: this.texts.filter((YY => !this.isBlockedAtEmission(YY.node))).map((YY => {
                  const QY = YY.node,
                    bY = cY.parentNode(QY);
                  return bY && "TEXTAREA" === bY.tagName && this.genTextAreaValueMutation(bY), {
                    id: this.mirror.getId(QY),
                    value: YY.value
                  }
                })).filter((YY => !QY.has(YY.id))).filter((YY => this.mirror.has(YY.id))),
                attributes: this.attributes.filter((YY => !this.isBlockedAtEmission(YY.node))).map((YY => {
                  const {
                    attributes: QY
                  } = YY;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof QY.style) {
                    const bY = JSON.stringify(YY.styleDiff),
                      lY = JSON.stringify(YY._unchangedStyles);
                    QY.style.length > bY.length && (bY + lY).split("var(").length === QY.style.split("var(").length && (QY.style = YY.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [lY, HY] of Object.entries(QY))
                      if ("string" == typeof HY || null === HY) {
                        var bY;
                        QY[lY] = LQ({
                          element: YY.node,
                          name: lY,
                          value: HY,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (bY = this.generatedAttributes.get(YY.node)) || void 0 === bY ? void 0 : bY.has(lY)
                        })
                      } return {
                    id: this.mirror.getId(YY.node),
                    attributes: QY
                  }
                })).filter((YY => !QY.has(YY.id))).filter((YY => this.mirror.has(YY.id))),
                removes: this.removes,
                adds: YY
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (BY.texts.length || BY.attributes.length || BY.removes.length || BY.adds.length) && this.mutationCb(BY)
            })), HQ(this, "bufferBelongsToIframe", (YY => this.doc === YY.contentDocument)), HQ(this, "genTextAreaValueMutation", (YY => {
              let QY = this.attributeMap.get(YY);
              QY || (QY = {
                node: YY,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(QY), this.attributeMap.set(YY, QY));
              const bY = Array.from(cY.childNodes(YY), (YY => cY.textContent(YY) || "")).join("");
              QY.attributes.value = DQ({
                element: YY,
                maskInputOptions: this.maskInputOptions,
                tagName: YY.tagName,
                type: PQ(YY),
                value: bY,
                maskInputFn: this.maskInputFn
              })
            })), HQ(this, "processMutation", (YY => {
              if (!Db(YY.target, this.mirror, this.slimDOMOptions)) switch (YY.type) {
                case "characterData": {
                  const QY = cY.textContent(YY.target);
                  eb(YY.target, this.blockClass, this.blockSelector, !1) || QY === YY.oldValue || this.texts.push({
                    value: TQ(YY.target, this.maskTextClass, this.maskTextSelector, !0) && QY ? this.maskTextFn ? this.maskTextFn(QY, Kb(YY.target)) : QY.replace(/[\S]/g, "*") : QY,
                    node: YY.target
                  });
                  break
                }
                case "attributes": {
                  var QY;
                  const lY = YY.target,
                    HY = GQ(lY.tagName),
                    vY = YY.attributeName,
                    qY = null !== (QY = YY.attributeNamespace) && void 0 !== QY ? QY : null;
                  let BY = function(YY, QY, bY) {
                      if (!bY) return QY;
                      const lY = YY.getAttributeNodeNS(bY, QY);
                      if (lY) return lY.name;
                      if ("http://www.w3.org/1999/xlink" === bY) return `xlink:${QY}`;
                      if ("http://www.w3.org/XML/1998/namespace" === bY) return `xml:${QY}`;
                      if ("http://www.w3.org/2000/xmlns/" === bY) return "xmlns" === QY ? QY : `xmlns:${QY}`;
                      const HY = YY.lookupPrefix(bY);
                      return HY ? `${HY}:${QY}` : QY
                    }(lY, vY, qY),
                    VY = qY ? lY.getAttributeNS(qY, vY) : YY.target.getAttribute(vY);
                  if ("value" === BY) {
                    const YY = lY,
                      QY = PQ(YY);
                    VY = DQ({
                      element: YY,
                      maskInputOptions: this.maskInputOptions,
                      tagName: lY.tagName,
                      type: QY,
                      value: VY,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (eb(YY.target, this.blockClass, this.blockSelector, !1) || VY === YY.oldValue) return;
                  let yY = this.attributeMap.get(YY.target);
                  const pY = "iframe" === HY && "src" === BY;
                  if (pY && !this.keepIframeSrcFn(VY) && lY.contentDocument) return;
                  if ("type" === BY && "input" === HY && "password" === (YY.oldValue || "").toLowerCase() && lY.setAttribute("data-rr-is-password", "true"), !MQ(HY, BY)) {
                    var bY;
                    yY || (yY = {
                      node: YY.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(yY), this.attributeMap.set(YY.target, yY));
                    const QY = nQ(this.doc, HY, GQ(BY), VY, lY, this.dataURLOptions);
                    if (pY && !this.keepIframeSrcFn(VY) && (BY = "rr_src"), yY.attributes[BY] = QY, null === (bY = this.generatedAttributes.get(YY.target)) || void 0 === bY || bY.delete(BY), "style" === BY) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (YY) {
                        this.unattachedDoc = this.doc
                      }
                      const QY = this.unattachedDoc.createElement("span"),
                        bY = lY.style;
                      YY.oldValue && (QY.style.cssText = YY.oldValue);
                      for (const YY of Array.from(bY)) {
                        const lY = bY.getPropertyValue(YY),
                          HY = bY.getPropertyPriority(YY);
                        lY !== QY.style.getPropertyValue(YY) || HY !== QY.style.getPropertyPriority(YY) ? yY.styleDiff[YY] = "" === HY ? lY : [lY, HY] : yY._unchangedStyles[YY] = [lY, HY]
                      }
                      for (const YY of Array.from(QY.style)) "" === bY.getPropertyValue(YY) && (yY.styleDiff[YY] = !1)
                    } else if ("open" === BY && "dialog" === HY) {
                      yY.attributes.rr_open_mode = lY.matches("dialog:modal") ? "modal" : "non-modal";
                      let QY = this.generatedAttributes.get(YY.target);
                      QY || (QY = new Set, this.generatedAttributes.set(YY.target, QY)), QY.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (eb(YY.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === YY.target.tagName) return void this.genTextAreaValueMutation(YY.target);
                  YY.addedNodes.forEach((QY => this.genAdds(QY, YY.target))), YY.removedNodes.forEach((QY => {
                    const bY = this.mirror.getId(QY),
                      lY = qQ(YY.target) ? this.mirror.getId(cY.host(YY.target)) : this.mirror.getId(YY.target);
                    eb(YY.target, this.blockClass, this.blockSelector, !1) || Db(QY, this.mirror, this.slimDOMOptions) || ! function(YY, QY) {
                      return -1 !== QY.getId(YY)
                    }(QY, this.mirror) || (this.addedSet.has(QY) ? (ib(this.addedSet, QY), this.droppedSet.add(QY)) : this.addedSet.has(YY.target) && -1 === bY || Gb(YY.target, this.mirror) || (this.movedSet.has(QY) && this.movedMap[gb(bY, lY)] ? ib(this.movedSet, QY) : (this.removes.push({
                      parentId: lY,
                      id: bY,
                      isShadow: !(!qQ(YY.target) || !BQ(YY.target)) || void 0
                    }), function(YY, QY) {
                      const bY = [YY];
                      for (; bY.length;) {
                        const YY = bY.pop();
                        QY.has(YY) || (QY.add(YY), cY.childNodes(YY).forEach((YY => bY.push(YY))))
                      }
                    }(QY, this.removesSubTreeCache))), this.mapRemoves.add(QY))
                  }))
              }
            })), HQ(this, "genAdds", ((YY, QY) => {
              if (!this.processedNodeManager.inOtherBuffer(YY, this)) {
                if (this.addedSet.has(YY)) return this.addedSet.delete(YY), void this.addedSet.add(YY);
                if (!this.movedSet.has(YY)) {
                  if (this.mirror.hasNode(YY)) {
                    if (Db(YY, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(YY);
                    let bY = null;
                    QY && this.mirror.hasNode(QY) && (bY = this.mirror.getId(QY)), bY && -1 !== bY && (this.movedMap[gb(this.mirror.getId(YY), bY)] = !0)
                  } else this.addedSet.add(YY), this.droppedSet.delete(YY);
                  if (!eb(YY, this.blockClass, this.blockSelector, !1)) {
                    if (YY.nodeType === YY.TEXT_NODE) return;
                    const QY = cY.childNodes(YY);
                    for (let YY = 0, bY = QY.length; bY > YY; YY++) {
                      const bY = QY[YY];
                      bY && this.genAdds(bY)
                    }
                    if (Pb(YY)) {
                      const QY = cY.childNodes(cY.shadowRoot(YY));
                      for (let bY = 0, lY = QY.length; lY > bY; bY++) {
                        const lY = QY[bY];
                        lY && (this.processedNodeManager.add(lY, this), this.genAdds(lY, YY))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(YY) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((QY => {
              this[QY] = YY[QY]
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
            for (const YY of this.mapRemoves) this.mapRemoves.delete(YY), this.mirror.removeNodeFromMap(YY)
          }
          isBlockedAtEmission(YY) {
            const QY = this.blockClass,
              bY = QY && "string" != typeof QY && (QY.global || QY.sticky) ? new RegExp(QY) : null;
            for (; YY;) {
              if (bY && (bY.lastIndex = 0), eb(YY, bY || QY, this.blockSelector, !0)) return !0;
              const lY = "getRootNode" in YY ? cY.getRootNode(YY) : null;
              YY = (null == lY ? void 0 : lY.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? cY.host(lY) : null
            }
            return !1
          }
        };

      function ib(YY, QY) {
        const bY = [QY];
        for (; bY.length;) {
          const QY = bY.pop();
          if (YY.delete(QY), QY.nodeType === QY.TEXT_NODE) continue;
          const lY = cY.childNodes(QY);
          for (let YY = 0, HY = lY.length; HY > YY; YY++) {
            const QY = lY[YY];
            QY && bY.push(QY)
          }
        }
      }

      function ub(YY, QY, bY) {
        return 0 !== YY.size && function(YY, QY) {
          const bY = cY.parentNode(QY);
          return !!bY && YY.has(bY)
        }(YY, QY)
      }

      function Ob(YY, QY) {
        if (0 === YY.size) return !1;
        let bY = cY.parentNode(QY);
        for (; bY;) {
          if (YY.has(bY)) return !0;
          bY = cY.parentNode(bY)
        }
        return !1
      }
      var Wb = function(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return wb ? function() {
            try {
              return YY(...arguments)
            } catch (YY) {
              if (wb && !0 === wb(YY, QY)) return;
              throw YY
            }
          } : YY
        },
        tb = [];

      function Eb(YY) {
        try {
          if ("composedPath" in YY) {
            const QY = YY.composedPath();
            if (QY.length) return QY[0]
          } else if ("path" in YY && YY.path.length) return YY.path[0]
        } catch (YY) {}
        return YY && YY.target
      }

      function Ub(YY, QY) {
        const bY = new zb;
        let lY;
        bY.init(YY);
        try {
          lY = new(rY())(Wb(bY.processMutations.bind(bY)));
          const HY = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return YY.attributeFilter && YY.attributeFilter.length > 0 && (HY.attributeFilter = YY.attributeFilter), lY.observe(QY, HY), tb.push(bY), {
            observer: lY,
            buffer: bY
          }
        } catch (YY) {
          try {
            null == lY || lY.disconnect(), bY.destroy(), bY.reset()
          } catch (YY) {}
          throw YY
        }
      }

      function Nb(YY) {
        let {
          scrollCb: QY,
          doc: bY,
          mirror: lY,
          blockClass: HY,
          blockSelector: vY,
          sampling: qY
        } = YY;
        const BY = new Map,
          VY = YY => {
            const qY = Eb(YY);
            if (!qY || eb(qY, HY, vY, !0)) return;
            const VY = lY.getId(qY);
            let yY, pY;
            if (qY === bY && bY.defaultView) {
              const YY = ob(bY.defaultView);
              yY = YY.left, pY = YY.top
            } else yY = qY.scrollLeft, pY = qY.scrollTop;
            const ZY = `${yY},${pY}`;
            BY.get(VY) !== ZY && (BY.set(VY, ZY), QY({
              id: VY,
              x: yY,
              y: pY
            }))
          },
          yY = [vb("scroll", Wb(Zb(Wb((YY => VY(YY))), qY.scroll || 100)), bY)];
        return "onscrollend" in bY && yY.push(vb("scrollend", Wb(VY), bY)), () => yY.forEach((YY => YY()))
      }

      function Ib(YY, QY) {
        for (let bY = tb.length - 1; bY >= 0; bY--) {
          const lY = tb[bY];
          if (!lY) continue;
          let HY = lY.bufferBelongsToIframe(YY);
          !HY && QY && QY.has(lY.bufferDoc()) && (HY = !0), HY && (lY.reset(), tb.splice(bY, 1))
        }
      }
      var sb = ["INPUT", "TEXTAREA", "SELECT"],
        nb = new WeakMap;

      function Mb(YY) {
        return function YY(QY, bY) {
          if (Sb("CSSGroupingRule") && QY.parentRule instanceof CSSGroupingRule || Sb("CSSMediaRule") && QY.parentRule instanceof CSSMediaRule || Sb("CSSSupportsRule") && QY.parentRule instanceof CSSSupportsRule || Sb("CSSConditionRule") && QY.parentRule instanceof CSSConditionRule) {
            const lY = Array.from(QY.parentRule.cssRules).indexOf(QY);
            return bY.unshift(lY), YY(QY.parentRule, bY)
          }
          if (QY.parentStyleSheet) {
            const YY = Array.from(QY.parentStyleSheet.cssRules).indexOf(QY);
            bY.unshift(YY)
          }
          return bY
        }(YY, [])
      }

      function ab(YY, QY, bY) {
        let lY, HY;
        return YY ? (YY.ownerNode ? lY = QY.getId(YY.ownerNode) : HY = bY.getId(YY), {
          styleId: HY,
          id: lY
        }) : {}
      }

      function Xb(YY, QY) {
        let {
          mirror: bY,
          stylesheetManager: lY
        } = YY;
        var HY, vY;
        let qY = null;
        qY = bY.getId("#document" === QY.nodeName ? QY : cY.host(QY));
        const BY = "#document" === QY.nodeName ? null === (HY = QY.defaultView) || void 0 === HY ? void 0 : HY.Document : null === (vY = QY.ownerDocument) || void 0 === vY || null === (vY = vY.defaultView) || void 0 === vY ? void 0 : vY.ShadowRoot,
          VY = (null == BY ? void 0 : BY.prototype) ? Object.getOwnPropertyDescriptor(null == BY ? void 0 : BY.prototype, "adoptedStyleSheets") : void 0;
        return null !== qY && -1 !== qY && BY && VY ? (Object.defineProperty(QY, "adoptedStyleSheets", {
          configurable: VY.configurable,
          enumerable: VY.enumerable,
          get() {
            var YY;
            return null === (YY = VY.get) || void 0 === YY ? void 0 : YY.call(this)
          },
          set(YY) {
            let QY;
            try {
              var bY;
              QY = null === (bY = VY.set) || void 0 === bY ? void 0 : bY.call(this, YY)
            } catch (YY) {
              if (YY && "object" == typeof YY && "NotAllowedError" === YY.name) return;
              throw YY
            }
            if (null !== qY && -1 !== qY) try {
              lY.adoptStyleSheets(YY, qY)
            } catch (YY) {}
            return QY
          }
        }), Wb((() => {
          Object.defineProperty(QY, "adoptedStyleSheets", {
            configurable: VY.configurable,
            enumerable: VY.enumerable,
            get: VY.get,
            set: VY.set
          })
        }))) : () => {}
      }
      var Tb = new Set;

      function Rb(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const bY = YY.doc.defaultView;
        if (!bY) return () => {};
        let HY, vY;
        ! function(YY, QY) {
          const {
            mutationCb: bY,
            mousemoveCb: lY,
            mouseInteractionCb: HY,
            scrollCb: vY,
            viewportResizeCb: qY,
            inputCb: BY,
            mediaInteractionCb: VY,
            styleSheetRuleCb: yY,
            styleDeclarationCb: pY,
            canvasMutationCb: ZY,
            fontCb: fY,
            selectionCb: CY,
            customElementCb: oY
          } = YY;
          YY.mutationCb = function() {
            QY.mutation && QY.mutation(...arguments), bY(...arguments)
          }, YY.mousemoveCb = function() {
            QY.mousemove && QY.mousemove(...arguments), lY(...arguments)
          }, YY.mouseInteractionCb = function() {
            QY.mouseInteraction && QY.mouseInteraction(...arguments), HY(...arguments)
          }, YY.scrollCb = function() {
            QY.scroll && QY.scroll(...arguments), vY(...arguments)
          }, YY.viewportResizeCb = function() {
            QY.viewportResize && QY.viewportResize(...arguments), qY(...arguments)
          }, YY.inputCb = function() {
            QY.input && QY.input(...arguments), BY(...arguments)
          }, YY.mediaInteractionCb = function() {
            QY.mediaInteaction && QY.mediaInteaction(...arguments), VY(...arguments)
          }, YY.styleSheetRuleCb = function() {
            QY.styleSheetRule && QY.styleSheetRule(...arguments), yY(...arguments)
          }, YY.styleDeclarationCb = function() {
            QY.styleDeclaration && QY.styleDeclaration(...arguments), pY(...arguments)
          }, YY.canvasMutationCb = function() {
            QY.canvasMutation && QY.canvasMutation(...arguments), ZY(...arguments)
          }, YY.fontCb = function() {
            QY.font && QY.font(...arguments), fY(...arguments)
          }, YY.selectionCb = function() {
            QY.selection && QY.selection(...arguments), CY(...arguments)
          }, YY.customElementCb = function() {
            QY.customElement && QY.customElement(...arguments), oY(...arguments)
          }
        }(YY, QY);
        const qY = [],
          BY = Wb((() => {
            try {
              if (vY) try {
                vY.destroy(), vY.reset()
              } finally {
                const YY = tb.indexOf(vY); - 1 !== YY && tb.splice(YY, 1)
              }
              YY.shadowDomManager.resetForDoc(YY.doc), null == HY || HY.disconnect()
            } finally {
              Vb(qY)
            }
          })),
          ZY = (YY, QY) => {
            const bY = Wb((() => {
              try {
                return QY()
              } catch (QY) {
                throw Tb.add(YY), QY
              }
            }))();
            "function" == typeof bY && qY.push(bY)
          };
        try {
          if (YY.recordDOM && ZY("mutation", (() => {
              const QY = Ub(YY, YY.doc);
              HY = QY.observer, vY = QY.buffer
            })), ZY("move", (() => function(YY) {
              let {
                mousemoveCb: QY,
                sampling: bY,
                doc: lY,
                mirror: HY
              } = YY;
              if (!1 === bY.mousemove) return () => {};
              const vY = "number" == typeof bY.mousemove ? bY.mousemove : 50,
                qY = "number" == typeof bY.mousemoveCallback ? bY.mousemoveCallback : 500;
              let BY, yY = [];
              const pY = Zb(Wb((YY => {
                  const bY = Date.now() - BY;
                  QY(yY.map((YY => (YY.timeOffset -= bY, YY))), YY), yY = [], BY = null
                })), qY),
                ZY = Wb(Zb(Wb((YY => {
                  const QY = Eb(YY),
                    {
                      clientX: bY,
                      clientY: lY
                    } = Ab(YY) ? YY.changedTouches[0] : YY;
                  BY || (BY = Cb()), yY.push({
                    x: bY,
                    y: lY,
                    id: HY.getId(QY),
                    timeOffset: Cb() - BY
                  }), pY("undefined" != typeof DragEvent && YY instanceof DragEvent ? VY.Drag : YY instanceof MouseEvent ? VY.MouseMove : VY.TouchMove)
                })), vY, {
                  trailing: !1
                })),
                fY = [vb("mousemove", ZY, lY), vb("touchmove", ZY, lY), vb("drag", ZY, lY)];
              return Wb((() => {
                fY.forEach((YY => YY()))
              }))
            }(YY))), ZY("mouseInteraction", (() => function(YY) {
              let {
                mouseInteractionCb: QY,
                doc: bY,
                mirror: HY,
                blockClass: vY,
                blockSelector: qY,
                sampling: BY
              } = YY;
              if (!1 === BY.mouseInteraction) return () => {};
              const VY = !0 === BY.mouseInteraction || void 0 === BY.mouseInteraction ? {} : BY.mouseInteraction,
                ZY = [];
              let fY = null;
              return Object.keys(yY).filter((YY => Number.isNaN(Number(YY)) && !YY.endsWith("_Departed") && !1 !== VY[YY])).forEach((YY => {
                let BY = GQ(YY);
                const VY = (YY => bY => {
                  const BY = Eb(bY);
                  if (eb(BY, vY, qY, !0)) return;
                  let VY = null,
                    ZY = YY;
                  if ("pointerType" in bY) {
                    switch (bY.pointerType) {
                      case "mouse":
                        VY = pY.Mouse;
                        break;
                      case "touch":
                        VY = pY.Touch;
                        break;
                      case "pen":
                        VY = pY.Pen
                    }
                    VY === pY.Touch && (yY[YY] === yY.MouseDown ? ZY = "TouchStart" : yY[YY] === yY.MouseUp && (ZY = "TouchEnd"))
                  } else Ab(bY) && (VY = pY.Touch);
                  null !== VY ? (fY = VY, (ZY.startsWith("Touch") && VY === pY.Touch || ZY.startsWith("Mouse") && VY === pY.Mouse) && (VY = null)) : yY[YY] === yY.Click && (VY = fY, fY = null);
                  const CY = Ab(bY) ? bY.changedTouches[0] : bY;
                  if (!CY) return;
                  const oY = HY.getId(BY),
                    {
                      clientX: FY,
                      clientY: xY
                    } = CY;
                  Wb(QY)(lY({
                    type: yY[ZY],
                    id: oY,
                    x: FY,
                    y: xY
                  }, null !== VY && {
                    pointerType: VY
                  }))
                })(YY);
                if (window.PointerEvent) switch (yY[YY]) {
                  case yY.MouseDown:
                  case yY.MouseUp:
                    BY = BY.replace("mouse", "pointer");
                    break;
                  case yY.TouchStart:
                  case yY.TouchEnd:
                    return
                }
                ZY.push(vb(BY, VY, bY))
              })), Wb((() => {
                ZY.forEach((YY => YY()))
              }))
            }(YY))), ZY("scroll", (() => Nb(YY))), ZY("viewportResize", (() => function(YY, QY) {
              let {
                viewportResizeCb: bY
              } = YY, {
                win: lY
              } = QY, HY = -1, vY = -1;
              return vb("resize", Wb(Zb(Wb((() => {
                const YY = Fb(),
                  QY = xb();
                HY === YY && vY === QY || (bY({
                  width: Number(QY),
                  height: Number(YY)
                }), HY = YY, vY = QY)
              })), 200)), lY)
            }(YY, {
              win: bY
            }))), ZY("input", (() => function(YY) {
              let {
                inputCb: QY,
                doc: bY,
                mirror: HY,
                blockClass: vY,
                blockSelector: qY,
                ignoreClass: BY,
                ignoreSelector: VY,
                maskInputOptions: yY,
                maskInputFn: pY,
                sampling: ZY,
                userTriggeredOnInput: fY
              } = YY;

              function CY(YY) {
                let QY = Eb(YY);
                const lY = YY.isTrusted,
                  HY = bY.defaultView;
                if (QY && HY && !(QY instanceof HY.HTMLElement)) return;
                const ZY = QY && QY.tagName;
                if (QY && "OPTION" === ZY && (QY = cY.parentElement(QY)), !QY || !ZY || 0 > sb.indexOf(ZY) || eb(QY, vY, qY, !0)) return;
                if (QY.classList.contains(BY) || VY && QY.matches(VY)) return;
                let CY = QY.value,
                  FY = !1;
                const xY = PQ(QY) || "";
                "radio" === xY || "checkbox" === xY ? FY = QY.checked : (yY[ZY.toLowerCase()] || yY[xY]) && (CY = DQ({
                  element: QY,
                  maskInputOptions: yY,
                  tagName: ZY,
                  type: xY,
                  value: CY,
                  maskInputFn: pY
                })), oY(QY, fY ? {
                  text: CY,
                  isChecked: FY,
                  userTriggered: lY
                } : {
                  text: CY,
                  isChecked: FY
                });
                const KY = QY.name;
                "radio" === xY && KY && FY && bY.querySelectorAll(`input[type="radio"][name="${KY}"]`).forEach((YY => {
                  if (YY !== QY) {
                    const QY = YY.value;
                    oY(YY, fY ? {
                      text: QY,
                      isChecked: !FY,
                      userTriggered: !1
                    } : {
                      text: QY,
                      isChecked: !FY
                    })
                  }
                }))
              }

              function oY(YY, bY) {
                const vY = nb.get(YY);
                if (!vY || vY.text !== bY.text || vY.isChecked !== bY.isChecked) {
                  nb.set(YY, bY);
                  const vY = HY.getId(YY);
                  Wb(QY)(lY(lY({}, bY), {}, {
                    id: vY
                  }))
                }
              }
              const FY = ("last" === ZY.input ? ["change"] : ["input", "change"]).map((YY => vb(YY, Wb(CY), bY))),
                xY = bY.defaultView;
              if (!xY) return () => {
                FY.forEach((YY => YY()))
              };
              const KY = xY.Object.getOwnPropertyDescriptor(xY.HTMLInputElement.prototype, "value");
              return KY && KY.set && FY.push(...[
                [xY.HTMLInputElement.prototype, "value"],
                [xY.HTMLInputElement.prototype, "checked"],
                [xY.HTMLSelectElement.prototype, "value"],
                [xY.HTMLTextAreaElement.prototype, "value"],
                [xY.HTMLSelectElement.prototype, "selectedIndex"],
                [xY.HTMLOptionElement.prototype, "selected"]
              ].map((YY => fb(YY[0], YY[1], {
                set() {
                  Wb(CY)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, xY)))), Wb((() => {
                Vb(FY)
              }))
            }(YY))), ZY("mediaInteraction", (() => function(YY) {
              let {
                mediaInteractionCb: QY,
                blockClass: bY,
                blockSelector: lY,
                mirror: HY,
                sampling: vY,
                doc: qY
              } = YY;
              const BY = Wb((YY => Zb(Wb((vY => {
                  const qY = Eb(vY);
                  if (!qY || eb(qY, bY, lY, !0)) return;
                  const {
                    currentTime: BY,
                    volume: VY,
                    muted: yY,
                    playbackRate: pY,
                    loop: ZY
                  } = qY;
                  QY({
                    type: YY,
                    id: HY.getId(qY),
                    currentTime: BY,
                    volume: VY,
                    muted: yY,
                    playbackRate: pY,
                    loop: ZY
                  })
                })), vY.media || 500))),
                VY = [vb("play", BY(fY.Play), qY), vb("pause", BY(fY.Pause), qY), vb("seeked", BY(fY.Seeked), qY), vb("volumechange", BY(fY.VolumeChange), qY), vb("ratechange", BY(fY.RateChange), qY)];
              return Wb((() => {
                VY.forEach((YY => YY()))
              }))
            }(YY))), YY.recordDOM) {
            const QY = function(YY) {
              const QY = new Map,
                bY = new Set;
              let lY = !0;
              const HY = YY => {
                  if (lY) try {
                    YY()
                  } catch (YY) {}
                },
                vY = YY => {
                  var bY;
                  const lY = QY.get(YY);
                  if (lY) {
                    for (; null === (bY = lY[0]) || void 0 === bY ? void 0 : bY.ready;) {
                      const YY = lY.shift();
                      (null == YY ? void 0 : YY.emit) && HY(YY.emit)
                    }
                    0 === lY.length && QY.delete(YY)
                  }
                };
              return {
                queueMutation(YY, bY) {
                  if (!YY) return void HY(bY);
                  const lY = QY.get(YY);
                  lY ? (lY.push({
                    emit: bY,
                    ready: !0
                  }), vY(YY)) : HY(bY)
                },
                queuePendingMutation(qY, BY, VY) {
                  if (!lY) return () => {};
                  let yY = QY.get(qY);
                  yY || (yY = [], QY.set(qY, yY));
                  const pY = {
                    emit: BY,
                    ready: !1
                  };
                  yY.push(pY);
                  let ZY, fY = !1,
                    CY = !1;
                  const oY = () => {
                    fY || CY || (fY = !0, void 0 !== ZY && bY.delete(ZY), pY.ready = !0, pY.emit = void 0, vY(qY))
                  };
                  try {
                    ZY = YY.setTimeout(oY, 5e3), fY || CY ? YY.clearTimeout(ZY) : bY.add(ZY)
                  } catch (YY) {
                    oY()
                  }
                  return QY => {
                    !CY && lY && (CY = !0, void 0 !== ZY && (YY.clearTimeout(ZY), bY.delete(ZY)), fY ? QY && HY(VY) : (pY.ready = !0, QY || (pY.emit = void 0), vY(qY)))
                  }
                },
                reset() {
                  lY = !1, bY.forEach((QY => YY.clearTimeout(QY))), bY.clear(), QY.clear()
                }
              }
            }(bY);
            qY.push(QY.reset), ZY("styleSheet", (() => function(YY, QY) {
              let {
                styleSheetRuleCb: bY,
                mirror: lY,
                stylesheetManager: HY
              } = YY, {
                win: vY,
                mutationQueue: qY
              } = QY;
              if (!vY.CSSStyleSheet || !vY.CSSStyleSheet.prototype) return () => {};
              const BY = vY.CSSStyleSheet.prototype.insertRule;
              vY.CSSStyleSheet.prototype.insertRule = new Proxy(BY, {
                apply: Wb(((YY, QY, vY) => {
                  const [BY] = vY, VY = YY.apply(QY, vY);
                  HY.onCssomSheetMutation(QY);
                  const {
                    id: yY,
                    styleId: pY
                  } = ab(QY, lY, HY.styleMirror);
                  return (yY && -1 !== yY || pY && -1 !== pY) && qY.queueMutation(QY, (() => bY({
                    id: yY,
                    styleId: pY,
                    adds: [{
                      rule: BY,
                      index: VY
                    }]
                  }))), VY
                }), "host")
              }), vY.CSSStyleSheet.prototype.addRule = function(YY, QY) {
                let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return vY.CSSStyleSheet.prototype.insertRule.apply(this, [`${YY} { ${QY} }`, bY])
              };
              const VY = vY.CSSStyleSheet.prototype.deleteRule;
              let yY, pY;
              vY.CSSStyleSheet.prototype.deleteRule = new Proxy(VY, {
                apply: Wb(((YY, QY, vY) => {
                  const [BY] = vY, VY = YY.apply(QY, vY);
                  HY.onCssomSheetMutation(QY);
                  const {
                    id: yY,
                    styleId: pY
                  } = ab(QY, lY, HY.styleMirror);
                  return (yY && -1 !== yY || pY && -1 !== pY) && qY.queueMutation(QY, (() => bY({
                    id: yY,
                    styleId: pY,
                    removes: [{
                      index: BY
                    }]
                  }))), VY
                }), "host")
              }), vY.CSSStyleSheet.prototype.removeRule = function(YY) {
                return vY.CSSStyleSheet.prototype.deleteRule.apply(this, [YY])
              }, vY.CSSStyleSheet.prototype.replace && (yY = vY.CSSStyleSheet.prototype.replace, vY.CSSStyleSheet.prototype.replace = new Proxy(yY, {
                apply: Wb(((YY, QY, vY) => {
                  const [BY] = vY, VY = YY.apply(QY, vY);
                  try {
                    const YY = null == VY ? void 0 : VY.then;
                    if (QY.ownerNode || !VY || "function" != typeof YY) return VY;
                    HY.onCssomSheetMutation(QY);
                    const {
                      id: vY,
                      styleId: yY
                    } = ab(QY, lY, HY.styleMirror);
                    if (!(vY && -1 !== vY || yY && -1 !== yY)) return VY;
                    const pY = qY.queuePendingMutation(QY, (() => bY({
                      id: vY,
                      styleId: yY,
                      replace: BY
                    })), (() => {
                      const YY = ZQ(QY);
                      null !== YY && bY({
                        id: vY,
                        styleId: yY,
                        replace: YY
                      })
                    }));
                    try {
                      YY.call(VY, (() => pY(!0)), (() => pY(!1)))
                    } catch (bY) {
                      pY(!1)
                    }
                  } catch (bY) {}
                  return VY
                }), "host")
              })), vY.CSSStyleSheet.prototype.replaceSync && (pY = vY.CSSStyleSheet.prototype.replaceSync, vY.CSSStyleSheet.prototype.replaceSync = new Proxy(pY, {
                apply: Wb(((YY, QY, vY) => {
                  const [BY] = vY, VY = YY.apply(QY, vY);
                  HY.onCssomSheetMutation(QY);
                  const {
                    id: yY,
                    styleId: pY
                  } = ab(QY, lY, HY.styleMirror);
                  return (yY && -1 !== yY || pY && -1 !== pY) && qY.queueMutation(QY, (() => bY({
                    id: yY,
                    styleId: pY,
                    replaceSync: BY
                  }))), VY
                }), "host")
              }));
              const ZY = {};
              Jb("CSSGroupingRule") ? ZY.CSSGroupingRule = vY.CSSGroupingRule : (Jb("CSSMediaRule") && (ZY.CSSMediaRule = vY.CSSMediaRule), Jb("CSSConditionRule") && (ZY.CSSConditionRule = vY.CSSConditionRule), Jb("CSSSupportsRule") && (ZY.CSSSupportsRule = vY.CSSSupportsRule));
              const fY = {};
              return Object.entries(ZY).forEach((YY => {
                let [QY, vY] = YY;
                fY[QY] = {
                  insertRule: vY.prototype.insertRule,
                  deleteRule: vY.prototype.deleteRule
                }, vY.prototype.insertRule = new Proxy(fY[QY].insertRule, {
                  apply: Wb(((YY, QY, vY) => {
                    const [BY] = vY, VY = YY.apply(QY, vY);
                    HY.onCssomSheetMutation(QY.parentStyleSheet);
                    const {
                      id: yY,
                      styleId: pY
                    } = ab(QY.parentStyleSheet, lY, HY.styleMirror);
                    if (QY.parentStyleSheet && (yY && -1 !== yY || pY && -1 !== pY)) {
                      const YY = [...Mb(QY), VY];
                      qY.queueMutation(QY.parentStyleSheet, (() => bY({
                        id: yY,
                        styleId: pY,
                        adds: [{
                          rule: BY,
                          index: YY
                        }]
                      })))
                    }
                    return VY
                  }), "host")
                }), vY.prototype.deleteRule = new Proxy(fY[QY].deleteRule, {
                  apply: Wb(((YY, QY, vY) => {
                    const [BY] = vY, VY = YY.apply(QY, vY);
                    HY.onCssomSheetMutation(QY.parentStyleSheet);
                    const {
                      id: yY,
                      styleId: pY
                    } = ab(QY.parentStyleSheet, lY, HY.styleMirror);
                    if (QY.parentStyleSheet && (yY && -1 !== yY || pY && -1 !== pY)) {
                      const YY = [...Mb(QY), BY];
                      qY.queueMutation(QY.parentStyleSheet, (() => bY({
                        id: yY,
                        styleId: pY,
                        removes: [{
                          index: YY
                        }]
                      })))
                    }
                    return VY
                  }), "host")
                })
              })), Wb((() => {
                vY.CSSStyleSheet.prototype.insertRule = BY, vY.CSSStyleSheet.prototype.deleteRule = VY, yY && (vY.CSSStyleSheet.prototype.replace = yY), pY && (vY.CSSStyleSheet.prototype.replaceSync = pY), Object.entries(ZY).forEach((YY => {
                  let [QY, bY] = YY;
                  bY.prototype.insertRule = fY[QY].insertRule, bY.prototype.deleteRule = fY[QY].deleteRule
                }))
              }))
            }(YY, {
              win: bY,
              mutationQueue: QY
            }))), ZY("adoptedStyleSheet", (() => Xb(YY, YY.doc))), ZY("styleDeclaration", (() => function(YY, QY) {
              let {
                styleDeclarationCb: bY,
                mirror: lY,
                ignoreCSSAttributes: HY,
                stylesheetManager: vY
              } = YY, {
                win: qY,
                mutationQueue: BY
              } = QY;
              const VY = qY.CSSStyleDeclaration.prototype.setProperty;
              qY.CSSStyleDeclaration.prototype.setProperty = new Proxy(VY, {
                apply: Wb(((YY, QY, qY) => {
                  var VY;
                  const [yY, pY, ZY] = qY, fY = YY.apply(QY, qY);
                  if (HY.has(yY)) return fY;
                  const CY = null === (VY = QY.parentRule) || void 0 === VY ? void 0 : VY.parentStyleSheet;
                  vY.onCssomSheetMutation(CY);
                  const {
                    id: oY,
                    styleId: FY
                  } = ab(CY, lY, vY.styleMirror);
                  if (oY && -1 !== oY || FY && -1 !== FY) {
                    const YY = Mb(QY.parentRule);
                    BY.queueMutation(CY, (() => bY({
                      id: oY,
                      styleId: FY,
                      set: {
                        property: yY,
                        value: pY,
                        priority: ZY
                      },
                      index: YY
                    })))
                  }
                  return fY
                }), "host")
              });
              const yY = qY.CSSStyleDeclaration.prototype.removeProperty;
              return qY.CSSStyleDeclaration.prototype.removeProperty = new Proxy(yY, {
                apply: Wb(((YY, QY, qY) => {
                  var VY;
                  const [yY] = qY, pY = YY.apply(QY, qY);
                  if (HY.has(yY)) return pY;
                  const ZY = null === (VY = QY.parentRule) || void 0 === VY ? void 0 : VY.parentStyleSheet;
                  vY.onCssomSheetMutation(ZY);
                  const {
                    id: fY,
                    styleId: CY
                  } = ab(ZY, lY, vY.styleMirror);
                  if (fY && -1 !== fY || CY && -1 !== CY) {
                    const YY = Mb(QY.parentRule);
                    BY.queueMutation(ZY, (() => bY({
                      id: fY,
                      styleId: CY,
                      remove: {
                        property: yY
                      },
                      index: YY
                    })))
                  }
                  return pY
                }), "host")
              }), Wb((() => {
                qY.CSSStyleDeclaration.prototype.setProperty = VY, qY.CSSStyleDeclaration.prototype.removeProperty = yY
              }))
            }(YY, {
              win: bY,
              mutationQueue: QY
            }))), YY.collectFonts && ZY("font", (() => function(YY) {
              let {
                fontCb: QY,
                doc: bY
              } = YY;
              const lY = bY.defaultView;
              if (!lY) return () => {};
              const HY = [],
                vY = new WeakMap,
                qY = lY.FontFace;
              lY.FontFace = function(YY, QY, bY) {
                const lY = new qY(YY, QY, bY);
                return vY.set(lY, {
                  family: YY,
                  buffer: "string" != typeof QY,
                  descriptors: bY,
                  fontSource: "string" == typeof QY ? QY : JSON.stringify(Array.from(new Uint8Array(QY)))
                }), lY
              };
              const BY = jY(bY.fonts, "add", (function(YY) {
                return function(bY) {
                  return setTimeout(Wb((() => {
                    const YY = vY.get(bY);
                    YY && (QY(YY), vY.delete(bY))
                  })), 0), YY.apply(this, [bY])
                }
              }));
              return HY.push((() => {
                lY.FontFace = qY
              })), HY.push(BY), Wb((() => {
                HY.forEach((YY => YY()))
              }))
            }(YY)))
          }
          ZY("selection", (() => function(YY) {
            const {
              doc: QY,
              mirror: bY,
              blockClass: lY,
              blockSelector: HY,
              selectionCb: vY
            } = YY;
            let qY = !0;
            const BY = Wb((() => {
              const YY = QY.getSelection();
              if (!YY || qY && (null == YY ? void 0 : YY.isCollapsed)) return;
              qY = YY.isCollapsed || !1;
              const BY = [],
                VY = YY.rangeCount || 0;
              for (let QY = 0; VY > QY; QY++) {
                const {
                  startContainer: vY,
                  startOffset: qY,
                  endContainer: VY,
                  endOffset: yY
                } = YY.getRangeAt(QY);
                eb(vY, lY, HY, !0) || eb(VY, lY, HY, !0) || BY.push({
                  start: bY.getId(vY),
                  startOffset: qY,
                  end: bY.getId(VY),
                  endOffset: yY
                })
              }
              vY({
                TZ: BY
              })
            }));
            return BY(), vb("selectionchange", BY)
          }(YY))), ZY("customElement", (() => function(YY) {
            let {
              doc: QY,
              customElementCb: bY
            } = YY;
            const lY = QY.defaultView;
            return lY && lY.customElements ? jY(lY.customElements, "define", (function(YY) {
              return function(QY, lY, HY) {
                try {
                  bY({
                    define: {
                      name: QY
                    }
                  })
                } catch (YY) {
                  console.warn(`Custom element callback failed for ${QY}`)
                }
                return YY.apply(this, [QY, lY, HY])
              }
            })) : () => {}
          }(YY)));
          for (const QY of YY.plugins) ZY(`plugin:${QY.name}`, (() => QY.observer(QY.callback, bY, QY.options)))
        } catch (YY) {
          try {
            BY()
          } catch (YY) {}
          throw YY
        }
        return BY
      }

      function Sb(YY) {
        return void 0 !== window[YY]
      }

      function Jb(YY) {
        return Boolean(void 0 !== window[YY] && window[YY].prototype && "insertRule" in window[YY].prototype && "deleteRule" in window[YY].prototype)
      }
      var kb = class {
          constructor(YY) {
            HQ(this, "generateIdFn", void 0), HQ(this, "iframeRemoteIdToLocalIdMap", new WeakMap), HQ(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = YY
          }
          getId(YY, QY, bY, lY) {
            if (0 > QY) return QY;
            const HY = bY || this.getRemoteIdToLocalIdMap(YY),
              vY = lY || this.getLocalIdToRemoteIdMap(YY);
            let qY = HY.get(QY);
            return void 0 === qY && (qY = this.generateIdFn(), HY.set(QY, qY), vY.set(qY, QY)), qY
          }
          getIds(YY, QY) {
            const bY = this.getRemoteIdToLocalIdMap(YY),
              lY = this.getLocalIdToRemoteIdMap(YY);
            return QY.map((QY => this.getId(YY, QY, bY, lY)))
          }
          getRemoteId(YY, QY, bY) {
            var lY;
            return "number" != typeof QY || 0 > QY ? QY : null !== (lY = (bY || this.getLocalIdToRemoteIdMap(YY)).get(QY)) && void 0 !== lY ? lY : -1
          }
          getRemoteIds(YY, QY) {
            const bY = this.getLocalIdToRemoteIdMap(YY);
            return QY.map((QY => this.getRemoteId(YY, QY, bY)))
          }
          reset(YY) {
            if (!YY) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(YY), this.iframeLocalIdToRemoteIdMap.delete(YY)
          }
          getRemoteIdToLocalIdMap(YY) {
            let QY = this.iframeRemoteIdToLocalIdMap.get(YY);
            return QY || (QY = new Map, this.iframeRemoteIdToLocalIdMap.set(YY, QY)), QY
          }
          getLocalIdToRemoteIdMap(YY) {
            let QY = this.iframeLocalIdToRemoteIdMap.get(YY);
            return QY || (QY = new Map, this.iframeLocalIdToRemoteIdMap.set(YY, QY)), QY
          }
        },
        Yl = class {
          constructor(YY) {
            HQ(this, "iframes", new WeakMap), HQ(this, "crossOriginIframeMap", new WeakMap), HQ(this, "crossOriginIframeMirror", new kb(OQ)), HQ(this, "crossOriginIframeStyleMirror", void 0), HQ(this, "crossOriginIframeRootIdMap", new WeakMap), HQ(this, "mirror", void 0), HQ(this, "mutationCb", void 0), HQ(this, "wrappedEmit", void 0), HQ(this, "loadListener", void 0), HQ(this, "pageHideListener", void 0), HQ(this, "stylesheetManager", void 0), HQ(this, "recordCrossOriginIframes", void 0), HQ(this, "messageHandler", void 0), HQ(this, "nestedIframeListeners", new Map), HQ(this, "attachedWindows", new WeakMap), HQ(this, "attachedDocuments", new WeakMap), HQ(this, "attachedIframes", new Map), HQ(this, "loadListenerDisposers", new WeakMap), HQ(this, "iframeElementsById", new Map), HQ(this, "pageHideHandlers", new WeakMap), this.mutationCb = YY.mutationCb, this.wrappedEmit = YY.wrappedEmit, this.stylesheetManager = YY.stylesheetManager, this.recordCrossOriginIframes = YY.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new kb(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = YY.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(YY) {
            this.iframes.set(YY, !0), YY.contentWindow && this.crossOriginIframeMap.set(YY.contentWindow, YY)
          }
          registerLoadListenerDisposer(YY, QY) {
            let bY = this.loadListenerDisposers.get(YY);
            bY || (bY = new Set, this.loadListenerDisposers.set(YY, bY)), bY.add(QY);
            const lY = this.mirror.getId(YY); - 1 !== lY && this.iframeElementsById.set(lY, YY)
          }
          getIframeElementById(YY) {
            var QY, bY, lY;
            return null !== (QY = null !== (bY = null === (lY = this.attachedIframes.get(YY)) || void 0 === lY ? void 0 : lY.element) && void 0 !== bY ? bY : this.iframeElementsById.get(YY)) && void 0 !== QY ? QY : null
          }
          forgetIframeId(YY) {
            this.attachedIframes.delete(YY), this.iframeElementsById.delete(YY)
          }
          disposeLoadListeners(YY) {
            const QY = this.loadListenerDisposers.get(YY);
            QY && (QY.forEach((YY => Bb(YY))), this.loadListenerDisposers.delete(YY))
          }
          removePageHideListener(YY) {
            const QY = this.pageHideHandlers.get(YY);
            QY && (QY.forEach((YY => {
              let {
                win: QY,
                handler: bY
              } = YY;
              qb(QY, "pagehide", bY)
            })), this.pageHideHandlers.delete(YY))
          }
          addLoadListener(YY) {
            this.loadListener = YY
          }
          addPageHideListener(YY) {
            this.pageHideListener = YY
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(YY, QY) {
            const bY = this.mirror.getId(YY);
            return this.attachedIframes.set(bY, {
              element: YY,
              content: QY
            }), bY
          }
          attachIframe(YY, QY) {
            var bY;
            const lY = this.trackIframeContent(YY, QY);
            if (YY.contentDocument) {
              let QY = this.attachedDocuments.get(YY);
              QY || (QY = new Set, this.attachedDocuments.set(YY, QY)), QY.add(YY.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: lY,
                nextId: null,
                node: QY
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const HY = YY.contentWindow;
            if (this.recordCrossOriginIframes && HY && !this.nestedIframeListeners.has(HY)) {
              const QY = this.handleMessage.bind(this);
              Bb((() => {
                HY.addEventListener("message", QY), this.nestedIframeListeners.set(HY, QY);
                let bY = this.attachedWindows.get(YY);
                bY || (bY = new Set, this.attachedWindows.set(YY, bY)), bY.add(HY)
              }))
            }
            Bb((() => {
              const QY = YY.contentWindow;
              if (!QY) return;
              let bY = this.pageHideHandlers.get(YY);
              if (bY)
                for (const YY of bY)
                  if (YY.win === QY) return;
              const lY = () => {
                var QY;
                null === (QY = this.pageHideListener) || void 0 === QY || QY.call(this, YY), YY.contentDocument && this.mirror.removeNodeFromMap(YY.contentDocument)
              };
              QY.addEventListener("pagehide", lY), bY || (bY = new Set, this.pageHideHandlers.set(YY, bY)), bY.add({
                win: QY,
                handler: lY
              })
            })), null === (bY = this.loadListener) || void 0 === bY || bY.call(this, YY), YY.contentDocument && YY.contentDocument.adoptedStyleSheets && YY.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(YY.contentDocument.adoptedStyleSheets, this.mirror.getId(YY.contentDocument))
          }
          handleMessage(YY) {
            const QY = YY;
            if ("rrweb" !== QY.data.type || QY.origin !== QY.data.origin) return;
            if (!YY.source) return;
            const bY = this.crossOriginIframeMap.get(YY.source);
            if (!bY) return;
            const lY = this.transformCrossOriginEvent(bY, QY.data.event);
            lY && this.wrappedEmit(lY, QY.data.isCheckout)
          }
          transformCrossOriginEvent(YY, QY) {
            switch (QY.type) {
              case BY.FullSnapshot: {
                this.crossOriginIframeMirror.reset(YY), this.crossOriginIframeStyleMirror.reset(YY), this.replaceIdOnNode(QY.data.node, YY);
                const bY = QY.data.node.id;
                return this.crossOriginIframeRootIdMap.set(YY, bY), this.patchRootIdOnNode(QY.data.node, bY), this.trackIframeContent(YY, QY.data.node), {
                  timestamp: QY.timestamp,
                  type: BY.IncrementalSnapshot,
                  data: {
                    source: VY.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(YY),
                      nextId: null,
                      node: QY.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case BY.Meta:
              case BY.Load:
              case BY.DomContentLoaded:
                return !1;
              case BY.Plugin:
                return QY;
              case BY.Custom:
                return this.replaceIds(QY.data.payload, YY, ["id", "parentId", "previousId", "nextId"]), QY;
              case BY.IncrementalSnapshot:
                switch (QY.data.source) {
                  case VY.Mutation:
                    return QY.data.adds.forEach((QY => {
                      this.replaceIds(QY, YY, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(QY.node, YY);
                      const bY = this.crossOriginIframeRootIdMap.get(YY);
                      bY && this.patchRootIdOnNode(QY.node, bY)
                    })), QY.data.removes.forEach((QY => {
                      this.replaceIds(QY, YY, ["parentId", "id"])
                    })), QY.data.attributes.forEach((QY => {
                      this.replaceIds(QY, YY, ["id"])
                    })), QY.data.texts.forEach((QY => {
                      this.replaceIds(QY, YY, ["id"])
                    })), QY;
                  case VY.Drag:
                  case VY.TouchMove:
                  case VY.MouseMove:
                    return QY.data.positions.forEach((QY => {
                      this.replaceIds(QY, YY, ["id"])
                    })), QY;
                  case VY.ViewportResize:
                    return !1;
                  case VY.MediaInteraction:
                  case VY.MouseInteraction:
                  case VY.Scroll:
                  case VY.CanvasMutation:
                  case VY.Input:
                    return this.replaceIds(QY.data, YY, ["id"]), QY;
                  case VY.StyleSheetRule:
                  case VY.StyleDeclaration:
                    return this.replaceIds(QY.data, YY, ["id"]), this.replaceStyleIds(QY.data, YY, ["styleId"]), QY;
                  case VY.Font:
                    return QY;
                  case VY.Selection:
                    return QY.data.TZ.forEach((QY => {
                      this.replaceIds(QY, YY, ["start", "end"])
                    })), QY;
                  case VY.AdoptedStyleSheet:
                    var bY;
                    return this.replaceIds(QY.data, YY, ["id"]), this.replaceStyleIds(QY.data, YY, ["styleIds"]), null === (bY = QY.data.styles) || void 0 === bY || bY.forEach((QY => {
                      this.replaceStyleIds(QY, YY, ["styleId"])
                    })), QY
                }
            }
            return !1
          }
          replace(YY, QY, bY, lY) {
            for (const HY of lY)(Array.isArray(QY[HY]) || "number" == typeof QY[HY]) && (QY[HY] = Array.isArray(QY[HY]) ? YY.getIds(bY, QY[HY]) : YY.getId(bY, QY[HY]));
            return QY
          }
          replaceIds(YY, QY, bY) {
            return this.replace(this.crossOriginIframeMirror, YY, QY, bY)
          }
          replaceStyleIds(YY, QY, bY) {
            return this.replace(this.crossOriginIframeStyleMirror, YY, QY, bY)
          }
          replaceIdOnNode(YY, QY) {
            this.replaceIds(YY, QY, ["id", "rootId"]), "childNodes" in YY && YY.childNodes.forEach((YY => {
              this.replaceIdOnNode(YY, QY)
            }))
          }
          patchRootIdOnNode(YY, QY) {
            YY.type === CY.Document || YY.rootId || (YY.rootId = QY), "childNodes" in YY && YY.childNodes.forEach((YY => {
              this.patchRootIdOnNode(YY, QY)
            }))
          }
          removeIframeById(YY) {
            const QY = this.attachedIframes.get(YY),
              bY = (null == QY ? void 0 : QY.element) || this.iframeElementsById.get(YY) || this.mirror.eT(YY);
            if (this.iframeElementsById.delete(YY), bY) {
              const YY = bY.contentWindow,
                QY = this.attachedWindows.get(bY);
              QY && (QY.forEach((YY => {
                const QY = this.nestedIframeListeners.get(YY);
                QY && (qb(YY, "message", QY), this.nestedIframeListeners.delete(YY)), this.crossOriginIframeMap.delete(YY)
              })), this.attachedWindows.delete(bY)), YY && this.nestedIframeListeners.has(YY) && (qb(YY, "message", this.nestedIframeListeners.get(YY)), this.nestedIframeListeners.delete(YY)), YY && this.crossOriginIframeMap.delete(YY), this.iframes.delete(bY), this.disposeLoadListeners(bY), this.removePageHideListener(bY);
              const lY = this.attachedDocuments.get(bY);
              lY && (lY.forEach((YY => {
                Bb((() => this.mirror.removeNodeFromMap(YY)))
              })), Bb((() => Ib(bY, lY))), this.attachedDocuments.delete(bY))
            }
            QY && this.attachedIframes.delete(YY)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const YY = [];
            this.attachedIframes.forEach(((QY, bY) => {
              this.mirror.has(bY) || YY.push(bY)
            })), YY.forEach((YY => this.removeIframeById(YY)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((YY, QY) => {
              let {
                content: bY
              } = YY;
              this.mirror.has(QY) ? this.mutationCb({
                adds: [{
                  parentId: QY,
                  nextId: null,
                  node: bY
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(QY)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && qb(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((YY, QY) => {
              qb(QY, "message", YY)
            })), this.nestedIframeListeners.clear();
            const YY = new Set;
            this.iframeElementsById.forEach((QY => YY.add(QY))), this.attachedIframes.forEach((QY => {
              let {
                element: bY
              } = QY;
              return YY.add(bY)
            })), YY.forEach((YY => {
              this.disposeLoadListeners(YY), this.removePageHideListener(YY)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        Ql = class {
          constructor(YY) {
            HQ(this, "shadowDoms", new WeakSet), HQ(this, "mutationCb", void 0), HQ(this, "scrollCb", void 0), HQ(this, "bypassOptions", void 0), HQ(this, "mirror", void 0), HQ(this, "restoreHandlers", []), this.mutationCb = YY.mutationCb, this.scrollCb = YY.scrollCb, this.bypassOptions = YY.bypassOptions, this.mirror = YY.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(YY, QY) {
            var bY, HY;
            if (!BQ(YY)) return;
            if (this.shadowDoms.has(YY)) return;
            this.shadowDoms.add(YY);
            const vY = null !== (bY = null === (HY = cY.host(YY)) || void 0 === HY ? void 0 : HY.ownerDocument) && void 0 !== bY ? bY : QY,
              {
                observer: qY,
                buffer: BY
              } = Ub(lY(lY({}, this.bypassOptions), {}, {
                doc: vY,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), YY);
            this.restoreHandlers.push({
              doc: vY,
              handler() {
                qY.disconnect(), BY.destroy(), BY.releaseCanvasManager();
                const YY = tb.indexOf(BY); - 1 !== YY && tb.splice(YY, 1)
              }
            }), this.restoreHandlers.push({
              doc: vY,
              handler: Nb(lY(lY({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: YY,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              YY.adoptedStyleSheets && YY.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(YY.adoptedStyleSheets, this.mirror.getId(cY.host(YY))), this.restoreHandlers.push({
                doc: vY,
                handler: Xb({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, YY)
              })
            }), 0)
          }
          observeAttachShadow(YY) {
            Bb((() => {
              const QY = YY.contentWindow,
                bY = YY.contentDocument;
              QY && bY && this.patchAttachShadow(QY.Element, bY)
            }))
          }
          patchAttachShadow(YY, QY) {
            const bY = this;
            this.restoreHandlers.push({
              doc: QY,
              handler: jY(YY.prototype, "attachShadow", (function(YY) {
                return function(lY) {
                  const HY = YY.call(this, lY),
                    vY = cY.shadowRoot(this);
                  return vY && cb(this) && bY.addShadowRoot(vY, QY), HY
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((YY => {
              let {
                handler: QY
              } = YY;
              try {
                QY()
              } catch (QY) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(YY) {
            const QY = [];
            for (const bY of this.restoreHandlers)
              if (bY.doc === YY) try {
                bY.handler()
              } catch (YY) {} else QY.push(bY);
            this.restoreHandlers = QY
          }
        },
        bl = "skip-frame";

      function ll(YY) {
        if ("object" != typeof YY || null === YY) return !1;
        const {
          x: QY,
          y: bY,
          width: lY,
          height: HY
        } = YY;
        return Number.isFinite(QY) && Number.isFinite(bY) && Number.isFinite(lY) && Number.isFinite(HY) && lY >= 0 && HY >= 0
      }
      for (var Hl = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", vl = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), ql = 0; 64 > ql; ql++) vl[Hl.charCodeAt(ql)] = ql;
      var Bl = function(YY) {
          var QY, bY = new Uint8Array(YY),
            lY = bY.length,
            HY = "";
          for (QY = 0; lY > QY; QY += 3) HY += Hl[bY[QY] >> 2], HY += Hl[(3 & bY[QY]) << 4 | bY[QY + 1] >> 4], HY += Hl[(15 & bY[QY + 1]) << 2 | bY[QY + 2] >> 6], HY += Hl[63 & bY[QY + 2]];
          return lY % 3 == 2 ? HY = HY.substring(0, HY.length - 1) + "=" : lY % 3 == 1 && (HY = HY.substring(0, HY.length - 2) + "=="), HY
        },
        Vl = !1,
        yl = new Map,
        pl = (YY, QY, bY) => {
          if (!YY || !Cl(YY, QY) && "object" != typeof YY) return;
          const lY = function(YY, QY) {
            let bY = yl.get(YY);
            return bY || (bY = new Map, yl.set(YY, bY)), bY.has(QY) || bY.set(QY, []), bY.get(QY)
          }(bY, YY.constructor.name);
          let HY = lY.indexOf(YY);
          return -1 === HY && (HY = lY.length, lY.push(YY)), HY
        };

      function Zl(YY, QY, bY, lY) {
        if (YY instanceof Array) return YY.map((YY => Zl(YY, QY, bY, lY)));
        if (null === YY) return YY;
        if (YY instanceof Float32Array || YY instanceof Float64Array || YY instanceof Int32Array || YY instanceof Uint32Array || YY instanceof Uint8Array || YY instanceof Uint16Array || YY instanceof Int16Array || YY instanceof Int8Array || YY instanceof Uint8ClampedArray) return {
          rr_type: YY.constructor.name,
          args: [Object.values(YY)]
        };
        if (YY instanceof ArrayBuffer) return {
          rr_type: YY.constructor.name,
          base64: Bl(YY)
        };
        if (YY instanceof DataView) return {
          rr_type: YY.constructor.name,
          args: [Zl(YY.buffer, QY, bY, lY), YY.byteOffset, YY.byteLength]
        };
        if (YY instanceof HTMLImageElement) {
          const QY = YY.constructor.name,
            {
              src: bY
            } = YY;
          return {
            rr_type: QY,
            src: bY
          }
        }
        if (YY instanceof HTMLCanvasElement) {
          const QY = "HTMLImageElement";
          let bY;
          try {
            bY = YY.toDataURL(lY.type, lY.quality)
          } catch (YY) {
            throw function(YY) {
              "SecurityError" === (null == YY ? void 0 : YY.name) ? Vl || (Vl = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", YY)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", YY)
            }(YY), YY
          }
          return {
            rr_type: QY,
            src: bY
          }
        }
        return YY instanceof ImageData ? {
          rr_type: YY.constructor.name,
          args: [Zl(YY.data, QY, bY, lY), YY.width, YY.height]
        } : Cl(YY, QY) || "object" == typeof YY ? {
          rr_type: YY.constructor.name,
          index: pl(YY, QY, bY)
        } : YY
      }
      var fl = (YY, QY, bY, lY) => YY.map((YY => Zl(YY, QY, bY, lY))),
        Cl = (YY, QY) => {
          const bY = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((YY => "function" == typeof QY[YY]));
          return Boolean(bY.find((bY => YY instanceof QY[bY])))
        },
        ol = ["webgl", "webgl2"];

      function Fl(YY) {
        return "nodeType" in YY
      }

      function xl(YY, QY, bY, HY) {
        const vY = [];
        try {
          if (HY) {
            const HY = function(YY, QY, bY) {
              const HY = YY.GPUCanvasContext;
              if ((null == HY ? void 0 : HY.prototype) && "function" == typeof HY.prototype.configure) return jY(HY.prototype, "configure", (function(HY) {
                return function(vY) {
                  const qY = function(YY) {
                    const {
                      canvas: QY
                    } = YY;
                    return QY && "object" == typeof QY ? QY : null
                  }(this);
                  if (!qY || Fl(qY) && eb(qY, QY, bY, !0)) return HY.call(this, vY);
                  Fl(qY) && !("__context" in qY) && (qY.__context = "webgpu");
                  const BY = function(YY) {
                    const QY = YY.GPUTextureUsage;
                    return QY ? QY.COPY_SRC | QY.RENDER_ATTACHMENT : null
                  }(YY);
                  return HY.call(this, null !== BY && vY ? lY(lY({}, vY), {}, {
                    usage: "number" == typeof vY.usage ? vY.usage | BY : BY
                  }) : vY)
                }
              }))
            }(YY, QY, bY);
            HY && vY.push(HY)
          }
          const qY = jY(YY.HTMLCanvasElement.prototype, "getContext", (function(YY) {
            return function(lY) {
              const vY = function(YY) {
                return "experimental-webgl" === YY ? "webgl" : YY
              }(lY);
              for (var qY = arguments.length, BY = new Array(qY > 1 ? qY - 1 : 0), VY = 1; VY < qY; VY++) BY[VY - 1] = arguments[VY];
              if (!eb(this, QY, bY, !0) && ("__context" in this || (this.__context = vY), HY && ol.includes(vY)))
                if (BY[0] && "object" == typeof BY[0]) {
                  const YY = BY[0];
                  YY.preserveDrawingBuffer || (YY.preserveDrawingBuffer = !0)
                } else BY.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return YY.apply(this, [lY, ...BY])
            }
          }));
          vY.push(qY)
        } catch (YY) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          vY.forEach((YY => YY()))
        }
      }

      function Kl(YY, QY, bY, lY, HY, vY, qY) {
        const BY = [],
          VY = Object.getOwnPropertyNames(YY);
        for (const yY of VY)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(yY)) try {
            if ("function" != typeof YY[yY]) continue;
            const VY = jY(YY, yY, (function(YY) {
              return function() {
                for (var BY = arguments.length, VY = new Array(BY), pY = 0; pY < BY; pY++) VY[pY] = arguments[pY];
                const ZY = YY.apply(this, VY);
                if (pl(ZY, vY, this), this.canvas && "tagName" in this.canvas && !eb(this.canvas, lY, HY, !0)) {
                  let lY;
                  try {
                    lY = fl(VY, vY, this, qY)
                  } catch (YY) {}
                  lY && bY(this.canvas, {
                    type: QY,
                    property: yY,
                    args: lY
                  })
                }
                return ZY
              }
            }));
            BY.push(VY)
          } catch (vY) {
            const qY = fb(YY, yY, {
              set(YY) {
                this.canvas && "tagName" in this.canvas && !eb(this.canvas, lY, HY, !0) && bY(this.canvas, {
                  type: QY,
                  property: yY,
                  args: [YY],
                  setter: !0
                })
              }
            });
            BY.push(qY)
          }
        return BY
      }
      var el = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        Dl = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", el], {
          type: "text/javascript;charset=utf-8"
        });

      function Gl(YY) {
        let QY;
        try {
          if (QY = Dl && (self.URL || self.webkitURL).createObjectURL(Dl), !QY) throw "";
          const bY = new Worker(QY, {
            name: null == YY ? void 0 : YY.name
          });
          return bY.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(QY)
          })), bY
        } catch (QY) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(el), {
            name: null == YY ? void 0 : YY.name
          })
        }
      }
      var Al = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function Ll(YY) {
        for (var QY = arguments.length, bY = new Array(QY > 1 ? QY - 1 : 0), lY = 1; lY < QY; lY++) bY[lY - 1] = arguments[lY];
        console.warn(`[replay] canvas capture: ${YY}`, ...bY)
      }
      var ml, Pl, rl, jl = class {
          onFullSnapshot() {
            var YY;
            null === (YY = this.resetFrameDedup) || void 0 === YY || YY.call(this)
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
          constructor(YY) {
            HQ(this, "pendingCanvasMutations", new Map), HQ(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), HQ(this, "mirror", void 0), HQ(this, "mutationCb", void 0), HQ(this, "resetObservers", void 0), HQ(this, "frozen", !1), HQ(this, "locked", !1), HQ(this, "rafIdTimestamp", null), HQ(this, "rafIdFlush", null), HQ(this, "refCount", 0), HQ(this, "torndown", !1), HQ(this, "resetFrameDedup", null), HQ(this, "processMutation", ((YY, QY) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(YY) || this.pendingCanvasMutations.set(YY, []), this.pendingCanvasMutations.get(YY).push(QY)
            }));
            const {
              sampling: QY = "all",
              win: bY,
              blockClass: lY,
              blockSelector: HY,
              recordCanvas: vY,
              dataURLOptions: qY,
              resolutionScale: BY,
              canvasMasking: VY
            } = YY;
            this.mutationCb = YY.mutationCb, this.mirror = YY.mirror, vY && "all" === QY && this.initCanvasMutationObserver(bY, lY, HY, qY), vY && "number" == typeof QY && this.initCanvasFPSObserver(QY, bY, lY, HY, {
              dataURLOptions: qY,
              resolutionScale: BY,
              canvasMasking: VY
            })
          }
          initCanvasFPSObserver(YY, QY, bY, lY, HY) {
            var qY = this;
            if (!("OffscreenCanvas" in QY)) return void Ll("disabled because this browser does not support OffscreenCanvas");
            const BY = "number" == typeof HY.resolutionScale && Number.isFinite(HY.resolutionScale) ? Math.min(1, Math.max(.1, HY.resolutionScale)) : 1,
              VY = xl(QY, bY, lY, !0),
              yY = new Map;
            let pY;
            try {
              pY = new Gl
            } catch (YY) {
              return Ll(`disabled because the encode worker did not start. ${Al}`, YY), void VY()
            }
            let fY = !1;
            pY.onerror = YY => {
              var QY;
              fY = !0, Ll(`stopped because the encode worker failed. ${Al}`, YY), cancelAnimationFrame(xY), null === (QY = pY.terminate) || void 0 === QY || QY.call(pY), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              pY.postMessage({
                resetFrameDedup: !0
              })
            }, pY.onmessage = YY => {
              const {
                id: QY
              } = YY.data;
              if (yY.set(QY, !1), !("base64" in YY.data)) return;
              const {
                base64: bY,
                type: lY,
                displayWidth: HY,
                displayHeight: vY
              } = YY.data;
              this.mutationCb({
                id: QY,
                type: ZY["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, HY, vY]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: bY
                      }],
                      type: lY
                    }]
                  }, 0, 0, HY, vY]
                }],
                displayWidth: HY,
                displayHeight: vY
              })
            };
            let CY = !1,
              oY = !1;
            const FY = 1e3 / YY;
            let xY, KY = 0;
            const eY = YY => {
              var VY;
              fY || (KY && FY > YY - KY || (KY = YY, (() => {
                const YY = [],
                  HY = QY => {
                    try {
                      QY.querySelectorAll("canvas").forEach((QY => {
                        eb(QY, bY, lY, !0) || YY.push(QY)
                      })), QY.querySelectorAll("*").forEach((YY => {
                        YY.shadowRoot && HY(YY.shadowRoot)
                      }))
                    } catch (YY) {}
                  };
                return HY(QY.document), YY
              })().forEach((VY = vY((function*(YY) {
                const QY = qY.mirror.getId(YY);
                if (-1 !== QY && !yY.get(QY) && 0 !== YY.width && 0 !== YY.height) {
                  yY.set(QY, !0);
                  try {
                    if (["webgl", "webgl2"].includes(YY.__context)) {
                      var bY, lY;
                      const HY = YY.getContext(YY.__context);
                      if (null == HY || null === (bY = HY.isContextLost) || void 0 === bY ? void 0 : bY.call(HY)) return void yY.set(QY, !1);
                      !1 === (null == HY || null === (lY = HY.getContextAttributes()) || void 0 === lY ? void 0 : lY.preserveDrawingBuffer) && HY.clear(HY.COLOR_BUFFER_BIT)
                    }
                    const vY = YY.clientWidth || YY.width,
                      qY = YY.clientHeight || YY.height,
                      VY = Math.max(1, Math.round(vY * BY)),
                      ZY = Math.max(1, Math.round(qY * BY)),
                      fY = function(YY, QY, bY, lY, HY, vY) {
                        if (!YY || "function" != typeof YY.regionsFn) return;
                        let qY;
                        try {
                          qY = YY.regionsFn(QY)
                        } catch (YY) {
                          return bl
                        }
                        if (void 0 === qY) return;
                        if (!Array.isArray(qY) || !qY.every(ll)) return bl;
                        const BY = bY / HY,
                          VY = lY / vY;
                        return qY.filter((YY => YY.width > 0 && YY.height > 0)).map((YY => {
                          const QY = Math.floor(YY.x * BY),
                            bY = Math.floor(YY.y * VY);
                          return {
                            x: QY,
                            y: bY,
                            width: Math.ceil((YY.x + YY.width) * BY) - QY,
                            height: Math.ceil((YY.y + YY.height) * VY) - bY
                          }
                        }))
                      }(HY.canvasMasking, YY, VY, ZY, vY, qY);
                    if ("skip-frame" === fY) return CY || (CY = !0, Ll("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void yY.set(QY, !1);
                    const oY = yield createImageBitmap(YY, 1 > BY ? {
                      resizeWidth: VY,
                      resizeHeight: ZY,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: VY,
                      resizeHeight: ZY
                    });
                    pY.postMessage({
                      id: QY,
                      bitmap: oY,
                      width: VY,
                      height: ZY,
                      displayWidth: vY,
                      displayHeight: qY,
                      dataURLOptions: HY.dataURLOptions,
                      maskRegions: fY
                    }, [oY])
                  } catch (YY) {
                    oY || (oY = !0, Ll("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", YY)), yY.set(QY, !1)
                  }
                }
              })), function(YY) {
                return VY.apply(this, arguments)
              }))), xY = requestAnimationFrame(eY))
            };
            xY = requestAnimationFrame(eY), this.resetObservers = () => {
              var YY;
              VY(), cancelAnimationFrame(xY), null === (YY = pY.terminate) || void 0 === YY || YY.call(pY), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(YY, QY, bY, lY) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const HY = xl(YY, QY, bY, !1),
              vY = function(YY, QY, bY, lY, HY) {
                const vY = [],
                  qY = Object.getOwnPropertyNames(QY.CanvasRenderingContext2D.prototype);
                for (const BY of qY) try {
                  if ("function" != typeof QY.CanvasRenderingContext2D.prototype[BY]) continue;
                  const qY = jY(QY.CanvasRenderingContext2D.prototype, BY, (function(vY) {
                    return function() {
                      for (var qY = arguments.length, VY = new Array(qY), yY = 0; yY < qY; yY++) VY[yY] = arguments[yY];
                      return eb(this.canvas, bY, lY, !0) || setTimeout((() => {
                        let bY;
                        try {
                          bY = fl(VY, QY, this, HY)
                        } catch (YY) {
                          return
                        }
                        YY(this.canvas, {
                          type: ZY["2D"],
                          property: BY,
                          args: bY
                        })
                      }), 0), vY.apply(this, VY)
                    }
                  }));
                  vY.push(qY)
                } catch (HY) {
                  const qY = fb(QY.CanvasRenderingContext2D.prototype, BY, {
                    set(QY) {
                      eb(this.canvas, bY, lY, !0) || YY(this.canvas, {
                        type: ZY["2D"],
                        property: BY,
                        args: [QY],
                        setter: !0
                      })
                    }
                  });
                  vY.push(qY)
                }
                return () => {
                  vY.forEach((YY => YY()))
                }
              }(this.processMutation.bind(this), YY, QY, bY, lY),
              qY = function(YY, QY, bY, lY, HY) {
                const vY = [];
                return void 0 !== QY.WebGLRenderingContext && vY.push(...Kl(QY.WebGLRenderingContext.prototype, ZY.WebGL, YY, bY, lY, QY, HY)), void 0 !== QY.WebGL2RenderingContext && vY.push(...Kl(QY.WebGL2RenderingContext.prototype, ZY.WebGL2, YY, bY, lY, QY, HY)), () => {
                  vY.forEach((YY => YY()))
                }
              }(this.processMutation.bind(this), YY, QY, bY, lY);
            this.resetObservers = () => {
              HY(), vY(), qY()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const YY = QY => {
              this.rafStamps.latestId = QY, this.rafIdTimestamp = requestAnimationFrame(YY)
            };
            this.rafIdTimestamp = requestAnimationFrame(YY)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((YY, QY) => {
              const bY = this.mirror.getId(QY);
              this.flushPendingCanvasMutationFor(QY, bY)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(YY, QY) {
            if (this.frozen || this.locked) return;
            const bY = this.pendingCanvasMutations.get(YY);
            if (!bY || -1 === QY) return;
            const lY = bY.map((YY => function(YY, QY) {
                if (null == YY) return {};
                var bY, lY, HY = function(YY, QY) {
                  if (null == YY) return {};
                  var bY = {};
                  for (var lY in YY)
                    if ({}.hasOwnProperty.call(YY, lY)) {
                      if (QY.includes(lY)) continue;
                      bY[lY] = YY[lY]
                    } return bY
                }(YY, QY);
                if (Object.getOwnPropertySymbols) {
                  var vY = Object.getOwnPropertySymbols(YY);
                  for (lY = 0; vY.length > lY; lY++) QY.includes(bY = vY[lY]) || {}.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
                }
                return HY
              }(YY, qY))),
              {
                type: HY
              } = bY[0];
            this.mutationCb({
              id: QY,
              type: HY,
              commands: lY
            }), this.pendingCanvasMutations.delete(YY)
          }
        },
        cl = class {
          constructor(YY) {
            var QY;
            HQ(this, "trackedLinkElements", new WeakSet), HQ(this, "pendingDeferredSheets", new Set), HQ(this, "mutationCb", void 0), HQ(this, "adoptedStyleSheetCb", void 0), HQ(this, "maskAllElementAttributes", void 0), HQ(this, "maskAttributeFn", void 0), HQ(this, "styleMirror", new rb), this.mutationCb = YY.mutationCb, this.adoptedStyleSheetCb = YY.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (QY = YY.maskAllElementAttributes) && void 0 !== QY && QY, this.maskAttributeFn = YY.maskAttributeFn
          }
          attachLinkElement(YY, QY) {
            "_cssText" in QY.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: QY.id,
                attributes: QY.attributes
              }]
            }), this.trackLinkElement(YY)
          }
          beginDeferredLinkInlining(YY, QY) {
            if (-1 === QY || !YY.isConnected) return null;
            let bY = null,
              lY = null;
            try {
              lY = YY.sheet, lY && (bY = function(YY) {
                const QY = [];
                let bY = !1,
                  lY = null;
                const HY = new Map;

                function vY(YY) {
                  const HY = QY.pop();
                  if ("group" === HY.kind) {
                    if (null === YY) {
                      for (; QY.length > 0 && "group" === QY[QY.length - 1].kind;) QY.pop();
                      return void vY(null)
                    }
                    const bY = QY[QY.length - 1];
                    return bY.parts.push(YY), void(bY.index += 1)
                  }
                  if (!HY.importRule) return bY = !0, void(lY = YY);
                  qY(QY[QY.length - 1], HY.importRule, YY)
                }

                function qY(YY, QY, bY) {
                  try {
                    let HY;
                    try {
                      HY = bY || yQ(QY)
                    } catch (YY) {
                      HY = QY.cssText
                    }
                    try {
                      var lY;
                      HY && (null === (lY = QY.styleSheet) || void 0 === lY ? void 0 : lY.href) && (HY = wQ(HY, QY.styleSheet.href))
                    } catch (YY) {}
                    HY && YY.parts.push(HY), YY.index += 1
                  } catch (YY) {
                    vY(null)
                  }
                }

                function BY(YY) {
                  const bY = YY.rules[YY.index];
                  if ("sheet" === YY.kind && oQ(bY)) {
                    const lY = HY.get(bY);
                    return null === lY ? (YY.parts.push(bY.cssText), void(YY.index += 1)) : lY ? void QY.push({
                      kind: "sheet",
                      sheet: lY.sheet,
                      rules: lY.rules,
                      sheetHref: lY.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: bY
                    }) : void qY(YY, bY, null)
                  }
                  if (function(YY, bY) {
                      try {
                        const lY = function(YY) {
                          const QY = YY;
                          if (!QY.cssRules || 0 === QY.cssRules.length) return null;
                          if (QY.media && "string" == typeof QY.media.mediaText) return `@media ${QY.media.mediaText} {`;
                          if (FQ(YY)) {
                            if ("number" == typeof QY.type && 1 !== QY.type) return null;
                            const bY = QY.style ? QY.style.cssText : "";
                            return `${YY.selectorText} {${bY?" "+bY:""}`
                          }
                          if ("containerName" in QY) return "string" != typeof QY.containerQuery || QY.containerName && !xQ.test(QY.containerName) ? null : `@container ${QY.containerName?`${QY.containerName} `:""}${QY.containerQuery} {`;
                          if ("string" == typeof QY.conditionText) {
                            let lY = "";
                            try {
                              var bY;
                              lY = (null === (bY = YY.constructor) || void 0 === bY ? void 0 : bY.name) || ""
                            } catch (YY) {
                              return null
                            }
                            return "" === lY || "Object" === lY || "CSSSupportsRule" === lY ? `@supports ${QY.conditionText} {` : null
                          }
                          return "string" == typeof QY.name ? "keyText" in QY.cssRules[0] ? xQ.test(QY.name) ? `@keyframes ${QY.name} {` : null : "" === QY.name ? "@layer {" : KQ.test(QY.name) ? `@layer ${QY.name} {` : null : null
                        }(YY);
                        if (null === lY) return !1;
                        const HY = bY.sheetHref;
                        return QY.push({
                          kind: "group",
                          rules: Array.from(YY.cssRules),
                          sheetHref: HY,
                          index: 0,
                          parts: [],
                          prelude: HY ? wQ(lY, HY) : lY,
                          fixColons: "sheet" === bY.kind && FQ(YY) && YY.selectorText.includes(":")
                        }), !0
                      } catch (YY) {
                        return !1
                      }
                    }(bY, YY)) return;
                  let lY = bY.cssText;
                  "sheet" === YY.kind && FQ(bY) && bY.selectorText.includes(":") && (lY = CQ(lY)), YY.parts.push(YY.sheetHref ? wQ(lY, YY.sheetHref) : lY), YY.index += 1
                }
                return function(YY) {
                  try {
                    const bY = YY.rules || YY.cssRules;
                    if (!bY) return !1;
                    RY(bY);
                    let lY = YY.href;
                    !lY && YY.ownerNode && (lY = YY.ownerNode.baseURI);
                    const vY = Array.from(bY);
                    return QY.push({
                        kind: "sheet",
                        sheet: YY,
                        rules: vY,
                        sheetHref: lY,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(YY, QY) {
                        const bY = [{
                          sheet: QY,
                          rules: YY,
                          index: 0
                        }];
                        for (; bY.length > 0;) {
                          const QY = bY[bY.length - 1];
                          if (QY.index >= QY.rules.length) {
                            bY.pop();
                            continue
                          }
                          const lY = QY.rules[QY.index];
                          if (QY.index += 1, !oQ(lY) || HY.has(lY)) continue;
                          let vY = null;
                          try {
                            vY = lY.styleSheet
                          } catch (YY) {
                            HY.set(lY, null);
                            continue
                          }
                          if (vY && !bY.some((YY => YY.sheet === vY))) try {
                            const YY = vY.rules || vY.cssRules;
                            if (!YY) continue;
                            RY(YY);
                            let QY = vY.href;
                            !QY && vY.ownerNode && (QY = vY.ownerNode.baseURI);
                            const qY = Array.from(YY);
                            HY.set(lY, {
                              sheet: vY,
                              rules: qY,
                              sheetHref: QY
                            }), bY.push({
                              sheet: vY,
                              rules: qY,
                              index: 0
                            })
                          } catch (YY) {}
                        }
                      }(vY, YY), !0
                  } catch (YY) {
                    return !1
                  }
                }(YY) || (bY = !0), {
                  advance(YY) {
                    if (bY) return !0;
                    const HY = hY();
                    let qY = YY > 0 ? YY : 1;
                    try {
                      for (; !bY && qY > 0;) {
                        const bY = QY[QY.length - 1];
                        if (bY.index >= bY.rules.length) {
                          let QY = null;
                          try {
                            if ("group" === bY.kind) {
                              const YY = bY.prelude + bY.parts.join("") + "}";
                              QY = bY.fixColons ? CQ(YY) : YY
                            } else QY = VQ(bY.parts.join(""))
                          } catch (YY) {}
                          vY(QY)
                        } else {
                          qY -= 1;
                          try {
                            BY(bY)
                          } catch (YY) {
                            vY(null)
                          }
                        }
                      }
                    } catch (YY) {
                      bY = !0, lY = null
                    } finally {
                      JY(hY() - HY)
                    }
                    return bY
                  },
                  text: () => bY ? lY : null,
                  remainingRules() {
                    if (bY) return 0;
                    let YY = 0;
                    for (const bY of QY) YY += bY.rules.length - bY.index;
                    return YY
                  }
                }
              }(lY))
            } catch (YY) {}
            if (!bY || !lY) return QQ(), null;
            const HY = bY;
            let vY = !1;
            const qY = {
              sheet: lY,
              invalidate() {
                vY = !0
              }
            };
            this.pendingDeferredSheets.add(qY);
            let BY = !1;
            return {
              advance: bY => {
                if (BY) return !0;
                const VY = hY(),
                  yY = zY();
                let pY = !0;
                try {
                  if (vY) return BY = !0, QQ(), !0;
                  if (!HY.advance(bY)) return pY = !1, !1;
                  BY = !0;
                  const qY = HY.text();
                  if (!YY.isConnected) return !0;
                  let VY = null;
                  try {
                    VY = YY.sheet
                  } catch (YY) {}
                  return VY !== lY ? (QQ(), !0) : qY ? (this.emitCssTextMutation(YY, QY, qY), !0) : (QQ(), !0)
                } finally {
                  pY && this.pendingDeferredSheets.delete(qY), iY(ZY = hY() - VY, null != (fY = yY) ? fY : wY) || (MY.totalMs += ZY, ZY > MY.slowestSliceMs && (MY.slowestSliceMs = ZY))
                }
                var ZY, fY
              },
              remainingRules: () => HY.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(qY)
              }
            }
          }
          onCssomSheetMutation(YY) {
            if (YY && 0 !== this.pendingDeferredSheets.size)
              for (const QY of this.pendingDeferredSheets) QY.sheet === YY && (this.pendingDeferredSheets.delete(QY), QY.invalidate())
          }
          inlineDeferredLinkElement(YY, QY) {
            var bY;
            null === (bY = this.beginDeferredLinkInlining(YY, QY)) || void 0 === bY || bY.advance(1 / 0)
          }
          emitCssTextMutation(YY, QY, bY) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: QY,
                attributes: {
                  _cssText: LQ({
                    element: YY,
                    name: "_cssText",
                    value: bY,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(YY) {
            this.trackedLinkElements.has(YY) || (this.trackedLinkElements.add(YY), this.trackStylesheetInLinkElement(YY))
          }
          adoptStyleSheets(YY, QY) {
            if (0 === YY.length) return;
            const bY = {
                id: QY,
                styleIds: []
              },
              lY = [];
            for (const HY of YY) {
              let YY;
              if (this.styleMirror.has(HY)) YY = this.styleMirror.getId(HY);
              else {
                const QY = this.styleMirror.add(HY);
                YY = QY;
                const bY = hY();
                try {
                  SY((() => {
                    try {
                      const YY = HY.rules || HY.cssRules;
                      YY && RY(YY)
                    } catch (YY) {}
                    lY.push({
                      styleId: QY,
                      rules: Array.from(HY.rules || CSSRule, ((YY, QY) => ({
                        rule: fQ(YY, HY.href),
                        index: QY
                      })))
                    })
                  }))
                } finally {
                  JY(hY() - bY)
                }
              }
              bY.styleIds.push(YY)
            }
            lY.length > 0 && (bY.styles = lY), this.adoptedStyleSheetCb(bY)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), SQ.forEach((YY => YY.abort())), SQ.clear()
          }
          trackStylesheetInLinkElement(YY) {}
        },
        hl = class {
          constructor() {
            HQ(this, "nodeMap", new WeakMap), HQ(this, "active", !1)
          }
          inOtherBuffer(YY, QY) {
            const bY = this.nodeMap.get(YY);
            return bY && Array.from(bY).some((YY => YY !== QY))
          }
          add(YY, QY) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(YY, (this.nodeMap.get(YY) || new Set).add(QY))
          }
          destroy() {}
        },
        wl = !1;
      try {
        if (2 !== Array.from([1], (YY => 2 * YY))[0]) {
          var dl;
          const YY = document.createElement("iframe");
          document.body.appendChild(YY), Array.from = (null === (dl = YY.contentWindow) || void 0 === dl ? void 0 : dl.Array.from) || Array.from, document.body.removeChild(YY)
        }
      } catch (YY) {
        console.debug("Unable to override Array.from", YY)
      }
      var gl = new eQ,
        zl = new Set([VY.Mutation, VY.MediaInteraction, VY.StyleSheetRule, VY.CanvasMutation, VY.Font, VY.Log, VY.StyleDeclaration, VY.AdoptedStyleSheet]);

      function il(YY) {
        const QY = window;
        if ("function" == typeof QY.requestIdleCallback) {
          const bY = QY.requestIdleCallback(YY, {
            timeout: 2e3
          });
          return {
            cancel() {
              var YY;
              return null === (YY = QY.cancelIdleCallback) || void 0 === YY ? void 0 : YY.call(QY, bY)
            }
          }
        }
        const bY = setTimeout(YY, 250);
        return {
          cancel: () => clearTimeout(bY)
        }
      }

      function ul() {
        let YY, QY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          bY = !1,
          HY = !1;
        const {
          emit: vY,
          checkoutEveryNms: qY,
          checkoutEveryNth: yY,
          blockClass: pY = "rr-block",
          blockSelector: ZY = null,
          ignoreClass: fY = "rr-ignore",
          ignoreSelector: CY = null,
          maskTextClass: oY = "rr-mask",
          maskTextSelector: FY = null,
          inlineStylesheet: xY = !0,
          inlineStylesheetBudgetRules: KY,
          maskAllInputs: eY,
          maskInputOptions: DY,
          slimDOMOptions: GY,
          maskInputFn: AY,
          maskTextFn: LY,
          maskAllElementAttributes: mY = !1,
          maskAttributeFn: PY,
          hooks: rY,
          packFn: jY,
          sampling: hY = {},
          dataURLOptions: wY = {},
          canvasResolutionScale: dY,
          canvasMasking: zY,
          mousemoveWait: iY,
          recordDOM: uY = !0,
          recordCanvas: OY = !1,
          recordCrossOriginIframes: WY = !1,
          recordAfter: tY = ("DOMContentLoaded" === QY.recordAfter ? QY.recordAfter : "load"),
          userTriggeredOnInput: EY = !1,
          collectFonts: UY = !1,
          inlineImages: NY = !1,
          plugins: IY,
          keepIframeSrcFn: sY = () => !1,
          ignoreCSSAttributes: nY = new Set([]),
          attributeFilter: MY,
          errorHandler: TY
        } = QY;
        ! function(YY) {
          wb = YY
        }(TY);
        const RY = lY({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, wY),
          SY = !WY || window.parent === window;
        let JY = !1;
        if (!SY) try {
          window.parent.document && (JY = !1)
        } catch (QY) {
          JY = !0
        }
        if (SY && !vY) throw new Error("emit function is required");
        if (!SY && !JY) return () => {};
        void 0 !== iY && void 0 === hY.mousemove && (hY.mousemove = iY), gl.reset();
        const kY = !0 === eY ? {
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
          } : void 0 !== DY ? DY : {
            password: !0
          },
          QQ = lb(void 0 !== GY && GY);
        let lQ;
        ! function() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in YY && !YY.NodeList.prototype.forEach && (YY.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in YY && !YY.DOMTokenList.prototype.forEach && (YY.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let HQ = 0;
        const vQ = new Map;
        let qQ, BQ;
        const VQ = YY => {
          for (const QY of IY || []) QY.eventProcessor && (YY = QY.eventProcessor(YY));
          return jY && !JY && (YY = jY(YY)), YY
        };
        ml = (YY, QY) => {
          var bY;
          const lY = YY;
          if (lY.timestamp = Cb(), !(null === (bY = tb[0]) || void 0 === bY ? void 0 : bY.isFrozen()) || lY.type === BY.FullSnapshot || lY.type === BY.IncrementalSnapshot && zl.has(lY.data.source) || tb.forEach((YY => YY.unfreeze())), SY) null == vY || vY(VQ(lY), QY);
          else if (JY) {
            const YY = {
              type: "rrweb",
              event: VQ(lY),
              origin: window.location.origin,
              isCheckout: QY
            };
            window.parent.postMessage(YY, "*")
          }
          if (lY.type === BY.FullSnapshot) lQ = lY, HQ = 0;
          else if (lY.type === BY.IncrementalSnapshot) {
            if (lY.data.source === VY.Mutation && lY.data.isAttachIframe) return;
            HQ++, (yY && HQ >= yY || qY && lY.timestamp - lQ.timestamp > qY) && Pl(!0)
          }
        };
        const yQ = YY => {
            if (YY.removes && YY.removes.length > 0) {
              const QY = YY.adds.length > 0 ? new Set(YY.adds.map((YY => YY.node.id))) : null,
                bY = new Set;
              if (YY.adds.length > 0)
                for (const lY of YY.adds) {
                  const YY = gl.eT(lY.node.id);
                  YY && "IFRAME" === YY.nodeName && bY.add(YY)
                }
              YY.removes.forEach((YY => {
                let {
                  id: lY
                } = YY;
                if (QY && QY.has(lY)) return;
                const HY = CQ.getIframeElementById(lY);
                HY && bY.has(HY) ? CQ.forgetIframeId(lY) : (null == qQ || qQ(lY), CQ.removeIframeById(lY))
              })), null == BQ || BQ(), CQ.cleanupDetachedIframes()
            }
            ml({
              type: BY.IncrementalSnapshot,
              data: lY({
                source: VY.Mutation
              }, YY)
            })
          },
          pQ = YY => ml({
            type: BY.IncrementalSnapshot,
            data: lY({
              source: VY.Scroll
            }, YY)
          }),
          ZQ = YY => ml({
            type: BY.IncrementalSnapshot,
            data: lY({
              source: VY.CanvasMutation
            }, YY)
          }),
          fQ = new cl({
            mutationCb: yQ,
            adoptedStyleSheetCb: YY => ml({
              type: BY.IncrementalSnapshot,
              data: lY({
                source: VY.AdoptedStyleSheet
              }, YY)
            }),
            maskAllElementAttributes: mY,
            maskAttributeFn: PY
          }),
          CQ = new Yl({
            mirror: gl,
            mutationCb: yQ,
            stylesheetManager: fQ,
            recordCrossOriginIframes: WY,
            wrappedEmit: ml
          });
        for (const lY of IY || []) lY.getMirror && lY.getMirror({
          nodeMirror: gl,
          crossOriginIframeMirror: CQ.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: CQ.crossOriginIframeStyleMirror
        });
        const oQ = new hl,
          FQ = null == zY ? void 0 : zY.configured;
        rl = new jl({
          recordCanvas: OY,
          mutationCb: ZQ,
          win: window,
          blockClass: pY,
          blockSelector: ZY,
          mirror: gl,
          sampling: hY.canvas,
          dataURLOptions: RY,
          resolutionScale: dY,
          canvasMasking: zY
        });
        const xQ = new Ql({
          mutationCb: yQ,
          scrollCb: pQ,
          bypassOptions: {
            blockClass: pY,
            blockSelector: ZY,
            maskTextClass: oY,
            maskTextSelector: FY,
            inlineStylesheet: xY,
            maskInputOptions: kY,
            dataURLOptions: RY,
            maskTextFn: LY,
            maskInputFn: AY,
            maskAllElementAttributes: mY,
            maskAttributeFn: PY,
            recordCanvas: OY,
            canvasMaskingConfigured: FQ,
            inlineImages: NY,
            sampling: hY,
            slimDOMOptions: QQ,
            iframeManager: CQ,
            stylesheetManager: fQ,
            canvasManager: rl,
            keepIframeSrcFn: sY,
            processedNodeManager: oQ,
            attributeFilter: MY
          },
          mirror: gl
        });
        Pl = function() {
          let QY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (uY) {
            aY(KY);
            try {
              if (ml({
                  type: BY.Meta,
                  data: {
                    href: window.location.href,
                    width: xb(),
                    height: Fb()
                  }
                }, QY), bY) return;
              null == YY || YY.cancel(), YY = void 0, fQ.reset(), xQ.init(), tb.forEach((YY => YY.lock()));
              let lY = null,
                HY = [];
              try {
                lY = function(YY, QY) {
                  const {
                    mirror: bY = new eQ,
                    blockClass: lY = "rr-block",
                    blockSelector: HY = null,
                    maskTextClass: vY = "rr-mask",
                    maskTextSelector: qY = null,
                    inlineStylesheet: BY = !0,
                    inlineImages: VY = !1,
                    recordCanvas: yY = !1,
                    canvasMaskingConfigured: pY,
                    maskAllInputs: ZY = !1,
                    maskTextFn: fY,
                    maskInputFn: CY,
                    maskAllElementAttributes: oY = !1,
                    maskAttributeFn: FY,
                    slimDOM: xY = !1,
                    dataURLOptions: KY,
                    preserveWhiteSpace: eY,
                    onSerialize: DY,
                    onIframeLoad: GY,
                    iframeLoadTimeout: AY,
                    onIframeListenerRegistered: LY,
                    onStylesheetLoad: mY,
                    stylesheetLoadTimeout: PY,
                    keepIframeSrcFn: rY = () => !1,
                    maxDepth: jY,
                    inlineStylesheetBudgetRules: cY
                  } = QY || {}, hY = !0 === ZY ? {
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
                  } : !1 === ZY ? {
                    password: !0
                  } : ZY, wY = lb(xY);
                  aY(cY);
                  try {
                    return bb(YY, {
                      doc: YY,
                      mirror: bY,
                      blockClass: lY,
                      blockSelector: HY,
                      maskTextClass: vY,
                      maskTextSelector: qY,
                      skipChild: !1,
                      inlineStylesheet: BY,
                      maskInputOptions: hY,
                      maskTextFn: fY,
                      maskInputFn: CY,
                      maskAllElementAttributes: oY,
                      maskAttributeFn: FY,
                      slimDOMOptions: wY,
                      dataURLOptions: KY,
                      inlineImages: VY,
                      recordCanvas: yY,
                      canvasMaskingConfigured: pY,
                      preserveWhiteSpace: eY,
                      onSerialize: DY,
                      onIframeLoad: GY,
                      iframeLoadTimeout: AY,
                      onIframeListenerRegistered: LY,
                      onStylesheetLoad: mY,
                      stylesheetLoadTimeout: PY,
                      keepIframeSrcFn: rY,
                      newlyAddedElement: !1,
                      maxDepth: jY
                    })
                  } finally {
                    XY()
                  }
                }(document, {
                  mirror: gl,
                  blockClass: pY,
                  blockSelector: ZY,
                  maskTextClass: oY,
                  maskTextSelector: FY,
                  inlineStylesheet: xY,
                  maskAllInputs: kY,
                  inlineStylesheetBudgetRules: KY,
                  maskTextFn: LY,
                  maskInputFn: AY,
                  maskAllElementAttributes: mY,
                  maskAttributeFn: PY,
                  slimDOM: QQ,
                  dataURLOptions: RY,
                  recordCanvas: OY,
                  canvasMaskingConfigured: FQ,
                  inlineImages: NY,
                  onSerialize(YY) {
                    Lb(YY, gl) && CQ.addIframe(YY), mb(YY, gl) && fQ.trackLinkElement(YY), Pb(YY) && xQ.addShadowRoot(cY.shadowRoot(YY), document)
                  },
                  onIframeLoad(YY, QY) {
                    CQ.attachIframe(YY, QY), xQ.observeAttachShadow(YY)
                  },
                  onIframeListenerRegistered(YY, QY) {
                    CQ.registerLoadListenerDisposer(YY, QY)
                  },
                  onStylesheetLoad(YY, QY) {
                    fQ.attachLinkElement(YY, QY)
                  },
                  keepIframeSrcFn: sY
                })
              } finally {
                HY = YQ()
              }
              if (bY) return;
              if (!lY) return console.warn("Failed to snapshot the document");
              if (ml({
                  type: BY.FullSnapshot,
                  data: {
                    node: lY,
                    initialOffset: ob(window)
                  }
                }, QY), bY) return;
              if (tb.forEach((YY => YY.unlock())), rl.onFullSnapshot(), HY.length) {
                const QY = function(YY, QY, bY) {
                  let lY = !1,
                    HY = null,
                    vY = 0,
                    qY = null;
                  const BY = () => null !== qY || YY.length > vY,
                    VY = () => {
                      const bY = YY[vY];
                      YY[vY] = null, vY += 1, bY && Bb((() => {
                        qY = QY.beginDeferredLinkInlining(bY, gl.getId(bY))
                      }))
                    },
                    yY = () => {
                      if (!qY) return;
                      const YY = qY;
                      let QY = !0;
                      Bb((() => {
                        QY = YY.advance(200)
                      })), QY && (qY = null)
                    },
                    pY = YY => {
                      if (HY = null, lY) return;
                      let QY = 0;
                      do {
                        try {
                          qY || VY(), yY()
                        } catch (YY) {
                          null == qY || qY.discard(), qY = null, bQ(1)
                        }
                        QY += 1
                      } while (!lY && BY() && (YY ? !YY.didTimeout && YY.timeRemaining() > 5 : 10 > QY));
                      lY || (BY() ? HY = il(pY) : bY())
                    };
                  return HY = il(pY), {
                    cancel() {
                      lY = !0, null == qY || qY.discard(), qY = null, null == HY || HY.cancel(), HY = null
                    },
                    flush() {
                      if (lY) return;
                      lY = !0, null == HY || HY.cancel(), HY = null;
                      let QY = 0,
                        pY = 0;
                      for (; BY() && 50 > QY;) {
                        qY || VY();
                        const bY = qY;
                        if (bY)
                          if (Math.floor(bY.remainingRules() / 200) + 1 > 50 - QY) bY.discard(), qY = null, pY += 1;
                          else {
                            try {
                              yY()
                            } catch (YY) {
                              null == qY || qY.discard(), qY = null, pY += 1
                            }
                            QY += 1
                          }
                      }
                      if (BY() || pY > 0) {
                        let QY = pY + (null !== qY ? 1 : 0);
                        for (let bY = vY; YY.length > bY; bY++) null !== YY[bY] && (QY += 1);
                        bQ(QY), null == qY || qY.discard(), qY = null
                      }
                      bY()
                    }
                  }
                }(HY, fQ, (() => {
                  YY === QY && (YY = void 0)
                }));
                YY = QY
              }
              WY && CQ.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && fQ.adoptStyleSheets(document.adoptedStyleSheets, gl.getId(document))
            } finally {
              XY()
            }
          }
        };
        try {
          const QY = [];
          QY.push(vb("pagehide", (() => {
            try {
              null == YY || YY.flush()
            } catch (QY) {}
            YY = void 0
          }), window));
          for (const YY of ["visibilitychange", "freeze", "resume"]) QY.push(vb(YY, gY, document));
          qQ = YY => {
            const bY = vQ.get(YY);
            bY && (bY.forEach((YY => {
              Bb(YY);
              const bY = QY.indexOf(YY); - 1 !== bY && QY.splice(bY, 1)
            })), vQ.delete(YY))
          }, BQ = () => {
            for (const [QY] of vQ) {
              const bY = gl.eT(QY);
              if (bY) try {
                bY.contentDocument && bY.contentDocument.defaultView || null == qQ || qQ(QY)
              } catch (YY) {
                null == qQ || qQ(QY)
              } else null == qQ || qQ(QY)
            }
          };
          const vY = YY => {
            var QY;
            return Wb(Rb)({
              mutationCb: yQ,
              mousemoveCb: (YY, QY) => ml({
                type: BY.IncrementalSnapshot,
                data: {
                  source: QY,
                  positions: YY
                }
              }),
              mouseInteractionCb: YY => ml({
                type: BY.IncrementalSnapshot,
                data: lY({
                  source: VY.MouseInteraction
                }, YY)
              }),
              scrollCb: pQ,
              viewportResizeCb: YY => ml({
                type: BY.IncrementalSnapshot,
                data: lY({
                  source: VY.ViewportResize
                }, YY)
              }),
              inputCb: YY => ml({
                type: BY.IncrementalSnapshot,
                data: lY({
                  source: VY.Input
                }, YY)
              }),
              mediaInteractionCb: YY => ml({
                type: BY.IncrementalSnapshot,
                data: lY({
                  source: VY.MediaInteraction
                }, YY)
              }),
              styleSheetRuleCb: YY => ml({
                type: BY.IncrementalSnapshot,
                data: lY({
                  source: VY.StyleSheetRule
                }, YY)
              }),
              styleDeclarationCb: YY => ml({
                type: BY.IncrementalSnapshot,
                data: lY({
                  source: VY.StyleDeclaration
                }, YY)
              }),
              canvasMutationCb: ZQ,
              fontCb: YY => ml({
                type: BY.IncrementalSnapshot,
                data: lY({
                  source: VY.Font
                }, YY)
              }),
              selectionCb(YY) {
                ml({
                  type: BY.IncrementalSnapshot,
                  data: lY({
                    source: VY.Selection
                  }, YY)
                })
              },
              customElementCb(YY) {
                ml({
                  type: BY.IncrementalSnapshot,
                  data: lY({
                    source: VY.CustomElement
                  }, YY)
                })
              },
              blockClass: pY,
              ignoreClass: fY,
              ignoreSelector: CY,
              maskTextClass: oY,
              maskTextSelector: FY,
              maskInputOptions: kY,
              inlineStylesheet: xY,
              sampling: hY,
              recordDOM: uY,
              recordCanvas: OY,
              canvasMaskingConfigured: FQ,
              inlineImages: NY,
              userTriggeredOnInput: EY,
              collectFonts: UY,
              doc: YY,
              maskInputFn: AY,
              maskTextFn: LY,
              maskAllElementAttributes: mY,
              maskAttributeFn: PY,
              keepIframeSrcFn: sY,
              blockSelector: ZY,
              slimDOMOptions: QQ,
              dataURLOptions: RY,
              mirror: gl,
              iframeManager: CQ,
              stylesheetManager: fQ,
              shadowDomManager: xQ,
              processedNodeManager: oQ,
              canvasManager: rl,
              ignoreCSSAttributes: nY,
              attributeFilter: MY,
              plugins: (null == IY || null === (QY = IY.filter((YY => YY.observer))) || void 0 === QY ? void 0 : QY.map((YY => ({
                name: YY.name,
                observer: YY.observer,
                options: YY.options,
                callback: QY => ml({
                  type: BY.Plugin,
                  data: {
                    plugin: YY.name,
                    payload: QY
                  }
                })
              })))) || []
            }, rY)
          };
          CQ.addLoadListener((YY => {
            try {
              const bY = gl.getId(YY),
                lY = vY(YY.contentDocument);
              if ("function" == typeof lY && (QY.push(lY), -1 !== bY)) {
                let YY = vQ.get(bY);
                YY || (YY = new Set, vQ.set(bY, YY)), YY.add(lY)
              }
            } catch (QY) {
              console.warn(QY)
            }
          })), CQ.addPageHideListener((YY => {
            const QY = gl.getId(YY);
            null == qQ || qQ(QY), Ib(YY)
          }));
          let qY = -1;
          const yY = YY => ml({
              type: BY.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: YY
              }
            }),
            KY = () => {
              var YY, QY, bY, lY;
              const HY = document,
                vY = null !== (YY = null !== (QY = null !== (bY = null !== (lY = HY.fullscreenElement) && void 0 !== lY ? lY : HY.webkitFullscreenElement) && void 0 !== bY ? bY : HY.mozFullScreenElement) && void 0 !== QY ? QY : HY.msFullscreenElement) && void 0 !== YY ? YY : null,
                BY = vY ? gl.getId(vY) : -1;
              BY !== qY && (-1 !== qY && yY({
                id: qY,
                enter: !1
              }), qY = BY, -1 !== BY && yY({
                id: BY,
                enter: !0
              }))
            },
            eY = () => {
              if (bY || HY) return;
              if (HY = !0, Pl(), bY) return;
              const YY = vY(document);
              bY ? "function" == typeof YY && Vb([YY]) : ("function" == typeof YY && QY.push(YY), QY.push(vb("fullscreenchange", KY)), QY.push(vb("webkitfullscreenchange", KY)), QY.push(vb("mozfullscreenchange", KY)), QY.push(vb("MSFullscreenChange", KY)), wl = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? eY() : (QY.push(vb("DOMContentLoaded", (() => {
            ml({
              type: BY.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === tY && setTimeout(eY, 0)
          }))), QY.push(vb("load", (() => {
            ml({
              type: BY.Load,
              data: {}
            }), "load" === tY && eY()
          }), window))), () => {
            bY = !0;
            try {
              null == YY || YY.flush()
            } catch (QY) {}
            YY = void 0, Vb(QY), oQ.destroy(), CQ.removeLoadListener(), CQ.destroy(), vQ.clear(), xQ.reset(), gl.reset(), wl = !1, wb = void 0
          }
        } catch (QY) {
          console.warn(QY)
        }
      }
      ul.addCustomEvent = (YY, QY) => {
        if (!wl) throw new Error("please add custom event after start recording");
        ml({
          type: BY.Custom,
          data: {
            tag: YY,
            payload: QY
          }
        })
      }, ul.freezePage = () => {
        tb.forEach((YY => YY.freeze()))
      }, ul.takeFullSnapshot = YY => {
        if (!wl) throw new Error("please take full snapshot after start recording");
        Pl(YY)
      }, ul.isRecording = () => wl, ul.mirror = gl, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Ol = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Ol.source}`, "i"), new RegExp(Ol.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Wl = Object.create(null);

      function tl(YY) {
        return tl = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
          return typeof YY
        } : function(YY) {
          return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
        }, tl(YY)
      }

      function El(YY, QY, bY) {
        return (QY = function(YY) {
          var QY = function(YY) {
            if ("object" != tl(YY) || !YY) return YY;
            var QY = YY[Symbol.toPrimitive];
            if (void 0 !== QY) {
              var bY = QY.call(YY, "string");
              if ("object" != tl(bY)) return bY;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(YY)
          }(YY);
          return "symbol" == tl(QY) ? QY : QY + ""
        }(QY)) in YY ? Object.defineProperty(YY, QY, {
          value: bY,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : YY[QY] = bY, YY
      }
      Wl.Node = Object.create(null), Wl.ShadowRoot = Object.create(null), Wl.MutationObserver = Object.create(null), Wl.Element = Object.create(null);
      var Ul = class {
          constructor(YY) {
            El(this, "fileName", void 0), El(this, "functionName", void 0), El(this, "lineNumber", void 0), El(this, "columnNumber", void 0), this.fileName = YY.fileName || "", this.functionName = YY.functionName || "", this.lineNumber = YY.lineNumber, this.columnNumber = YY.columnNumber
          }
          toString() {
            const YY = this.lineNumber || "",
              QY = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${YY}:${QY})` : `${this.fileName}:${YY}:${QY}`
          }
        },
        Nl = /(^|@)\S+:\d+/,
        Il = /^\s*at .*(\S+:\d+|\(native\))/m,
        sl = /^(eval@)?(\[native code])?$/,
        nl = {
          parse(YY) {
            return YY ? void 0 !== YY.stacktrace || void 0 !== YY["opera#sourceloc"] ? this.parseOpera(YY) : YY.stack && YY.stack.match(Il) ? this.parseV8OrIE(YY) : YY.stack ? this.parseFFOrSafari(YY) : [] : []
          },
          extractLocation(YY) {
            if (-1 === YY.indexOf(":")) return [YY];
            const QY = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(YY.replace(/[()]/g, ""));
            if (!QY) throw new Error(`Cannot parse given url: ${YY}`);
            return [QY[1], QY[2] || void 0, QY[3] || void 0]
          },
          parseV8OrIE(YY) {
            return YY.stack.split("\n").filter((function(YY) {
              return !!YY.match(Il)
            }), this).map((function(YY) {
              YY.indexOf("(eval ") > -1 && (YY = YY.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let QY = YY.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const bY = QY.match(/ (\((.+):(\d+):(\d+)\)$)/);
              QY = bY ? QY.replace(bY[0], "") : QY;
              const lY = QY.split(/\s+/).slice(1),
                HY = this.extractLocation(bY ? bY[1] : lY.pop());
              return new Ul({
                functionName: lY.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(HY[0]) > -1 ? void 0 : HY[0],
                lineNumber: HY[1],
                columnNumber: HY[2]
              })
            }), this)
          },
          parseFFOrSafari(YY) {
            return YY.stack.split("\n").filter((function(YY) {
              return !YY.match(sl)
            }), this).map((function(YY) {
              if (YY.indexOf(" > eval") > -1 && (YY = YY.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === YY.indexOf("@") && -1 === YY.indexOf(":")) return new Ul({
                functionName: YY
              });
              {
                const QY = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  bY = YY.match(QY),
                  lY = bY && bY[1] ? bY[1] : void 0,
                  HY = this.extractLocation(YY.replace(QY, ""));
                return new Ul({
                  functionName: lY,
                  fileName: HY[0],
                  lineNumber: HY[1],
                  columnNumber: HY[2]
                })
              }
            }), this)
          },
          parseOpera(YY) {
            return !YY.stacktrace || YY.message.indexOf("\n") > -1 && YY.message.split("\n").length > YY.stacktrace.split("\n").length ? this.parseOpera9(YY) : YY.stack ? this.parseOpera11(YY) : this.parseOpera10(YY)
          },
          parseOpera9(YY) {
            const QY = /Line (\d+).*script (?:in )?(\S+)/i,
              bY = YY.message.split("\n"),
              lY = [];
            for (let HY = 2, vY = bY.length; vY > HY; HY += 2) {
              const YY = QY.exec(bY[HY]);
              YY && lY.push(new Ul({
                fileName: YY[2],
                lineNumber: parseFloat(YY[1])
              }))
            }
            return lY
          },
          parseOpera10(YY) {
            const QY = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              bY = YY.stacktrace.split("\n"),
              lY = [];
            for (let HY = 0, vY = bY.length; vY > HY; HY += 2) {
              const YY = QY.exec(bY[HY]);
              YY && lY.push(new Ul({
                functionName: YY[3] || void 0,
                fileName: YY[2],
                lineNumber: parseFloat(YY[1])
              }))
            }
            return lY
          },
          parseOpera11(YY) {
            return YY.stack.split("\n").filter((function(YY) {
              return !!YY.match(Nl) && !YY.match(/^Error created at/)
            }), this).map((function(YY) {
              const QY = YY.split("@"),
                bY = this.extractLocation(QY.pop());
              return new Ul({
                functionName: (QY.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: bY[0],
                lineNumber: bY[1],
                columnNumber: bY[2]
              })
            }), this)
          }
        };

      function Ml(YY) {
        if (!YY || !YY.outerHTML) return "";
        let QY = "";
        for (; YY.parentElement;) {
          let bY = YY.localName;
          if (!bY) break;
          bY = bY.toLowerCase();
          const lY = YY.parentElement,
            HY = [];
          if (lY.children && lY.children.length > 0)
            for (let YY = 0; lY.children.length > YY; YY++) {
              const QY = lY.children[YY];
              QY.localName && QY.localName.toLowerCase && QY.localName.toLowerCase() === bY && HY.push(QY)
            }
          HY.length > 1 && (bY += `:eq(${HY.indexOf(YY)})`), QY = bY + (QY ? ">" + QY : ""), YY = lY
        }
        return QY
      }

      function al(YY) {
        return Array.isArray(YY)
      }

      function Xl(YY) {
        return "object" == typeof YY && null !== YY && !al(YY)
      }

      function Tl(YY, QY) {
        if (0 === QY) return !0;
        const bY = Object.keys(YY);
        for (const lY of bY)
          if (Xl(YY[lY]) && Tl(YY[lY], QY - 1)) return !0;
        return !1
      }

      function Rl(YY, QY) {
        const bY = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(bY, QY);
        const lY = [],
          HY = [];
        return JSON.stringify(YY, (function(YY, QY) {
          if (lY.length > 0) {
            const bY = lY.indexOf(this);
            ~bY ? lY.splice(bY + 1) : lY.push(this), ~bY ? HY.splice(bY, 1 / 0, YY) : HY.push(YY), ~lY.indexOf(QY) && (QY = lY[0] === QY ? "[Circular ~]" : "[Circular ~." + HY.slice(0, lY.indexOf(QY)).join(".") + "]")
          } else lY.push(QY);
          if (null === QY) return QY;
          if (void 0 === QY) return "undefined";
          if (Xl(vY = QY) && Object.keys(vY).length > bY.numOfKeysLimit || "function" == typeof vY || Xl(vY) && Tl(vY, bY.depthOfLimit)) return function(YY) {
            let QY = YY.toString();
            return bY.stringLengthLimit && QY.length > bY.stringLengthLimit && (QY = `${QY.slice(0,bY.stringLengthLimit)}...`), QY
          }(QY);
          var vY;
          if ("bigint" == typeof QY) return QY.toString() + "n";
          if (QY instanceof Event) {
            const YY = {};
            for (const bY in QY) {
              const lY = QY[bY];
              YY[bY] = al(lY) ? Ml(lY.length ? lY[0] : null) : lY
            }
            return YY
          }
          return QY instanceof Node ? QY instanceof HTMLElement ? QY ? QY.outerHTML : "" : QY.nodeName : QY instanceof Error ? QY.stack ? QY.stack + "\nEnd of stack for Error object" : QY.name + ": " + QY.message : QY
        }))
      }
      var Sl = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function Jl(YY, QY, bY) {
        const lY = bY ? Object.assign({}, Sl, bY) : Sl,
          HY = lY.logger;
        if (!HY) return () => {};
        let vY;
        vY = "string" == typeof HY ? QY[HY] : HY;
        let qY = 0,
          BY = !1,
          VY = !0;
        const yY = [];
        if (lY.level.includes("error")) {
          const bY = QY => {
            const bY = QY.message;
            YY({
              level: "error",
              trace: nl.parse(QY.error).map((YY => YY.toString())),
              payload: [Rl(bY, lY.stringifyOptions)]
            })
          };
          QY.addEventListener("error", bY), yY.push((() => {
            QY.removeEventListener("error", bY)
          }));
          const HY = QY => {
            let bY, HY;
            QY.reason instanceof Error ? (bY = QY.reason, HY = [Rl(`Uncaught (in promise) ${bY.name}: ${bY.message}`, lY.stringifyOptions)]) : (bY = new Error, HY = [Rl("Uncaught (in promise)", lY.stringifyOptions), Rl(QY.reason, lY.stringifyOptions)]), YY({
              level: "error",
              trace: nl.parse(bY).map((YY => YY.toString())),
              payload: HY
            })
          };
          QY.addEventListener("unhandledrejection", HY), yY.push((() => {
            QY.removeEventListener("unhandledrejection", HY)
          }))
        }
        for (const ZY of lY.level) yY.push(pY(vY, ZY));
        return () => {
          VY = !1, yY.forEach((YY => YY()))
        };

        function pY(QY, bY) {
          return QY[bY] ? function(HY, vY) {
            try {
              if (!(vY in HY)) return () => {};
              const yY = HY[vY],
                pY = {
                  next: yY
                },
                ZY = (HY => function() {
                  for (var vY = arguments.length, yY = new Array(vY), pY = 0; pY < vY; pY++) yY[pY] = arguments[pY];
                  if (HY.apply(QY, yY), VY && !("assert" === bY && yY[0] || BY)) {
                    BY = !0;
                    try {
                      const QY = nl.parse(new Error).map((YY => YY.toString())).splice(1),
                        HY = ("assert" === bY ? yY.slice(1) : yY).map((YY => Rl(YY, lY.stringifyOptions)));
                      qY++, lY.lengthThreshold > qY ? YY({
                        level: bY,
                        trace: QY,
                        payload: HY
                      }) : qY === lY.lengthThreshold && YY({
                        level: "warn",
                        trace: [],
                        payload: [Rl("The number of log records reached the threshold.")]
                      })
                    } catch (YY) {
                      HY.apply(QY, ["rrweb logger error:", YY, ...yY])
                    } finally {
                      BY = !1
                    }
                  }
                })((function() {
                  for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
                  return pY.next.apply(this, QY)
                }));
              return "function" == typeof ZY && (ZY.prototype = ZY.prototype || {}, Object.defineProperties(ZY, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: yY
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: pY
                }
              })), HY[vY] = ZY, () => {
                if (HY[vY] === ZY) return void(HY[vY] = pY.next);
                const YY = YY => {
                  var QY;
                  return "function" == typeof YY ? null !== (QY = YY.__rrweb_layer__) && void 0 !== QY ? QY : YY.__posthog_layer__ : void 0
                };
                let QY = HY[vY],
                  bY = YY(QY);
                for (; bY;) {
                  if (bY.next === ZY) return void(bY.next = pY.next);
                  QY = bY.next, bY = YY(QY)
                }
              }
            } catch (YY) {
              return () => {}
            }
          }(QY, bY) : () => {}
        }
      }
      const kl = "u" > typeof window ? window : void 0,
        YH = "u" > typeof globalThis ? globalThis : kl,
        QH = null == YH ? void 0 : YH.document,
        bH = null == YH ? void 0 : YH.location;
      null != YH && YH.XMLHttpRequest && new YH.XMLHttpRequest;
      const lH = "undefined" != typeof globalThis ? globalThis : kl;
      lH && "undefined" == typeof self && (lH.self = lH), lH && "undefined" == typeof File && (lH.File = function() {});
      const HH = null != kl ? kl : {},
        vH = Object.prototype,
        qH = vH.hasOwnProperty,
        BH = vH.toString,
        VH = Array.isArray || function(YY) {
          return "[object Array]" === BH.call(YY)
        },
        yH = YY => "function" == typeof YY,
        pH = YY => YY === Object(YY) && !VH(YY),
        ZH = YY => void 0 === YY,
        fH = YY => "[object String]" == BH.call(YY),
        CH = YY => null === YY,
        oH = YY => ZH(YY) || CH(YY),
        FH = YY => "[object Number]" == BH.call(YY) && YY == YY,
        xH = YY => "[object Boolean]" === BH.call(YY),
        KH = YY => YY instanceof FormData;

      function eH(YY, QY, bY, lY, HY) {
        return QY > bY && (lY.warn("min cannot be greater than max."), QY = bY), FH(YY) ? YY > bY ? (lY.warn(" cannot be  greater than max: " + bY + ". Using max value instead."), bY) : QY > YY ? (lY.warn(" cannot be less than min: " + QY + ". Using min value instead."), QY) : YY : (lY.warn(" must be a number. using max or fallback. max: " + bY + ", fallback: " + HY), eH(null != HY ? HY : bY, QY, bY, lY))
      }
      var DH = class {
        constructor(YY) {
          this.C = {}, this.I = YY.I, this.R = eH(YY.bucketSize, 0, 100, YY.A), this.$ = eH(YY.refillRate, 0, this.R, YY.A), this.O = eH(YY.refillInterval, 0, 864e5, YY.A)
        }
        F(YY, QY) {
          const bY = Math.floor((QY - YY.lastAccess) / this.O);
          bY > 0 && (YY.tokens = Math.min(YY.tokens + bY * this.$, this.R), YY.lastAccess = YY.lastAccess + bY * this.O)
        }
        consumeRateLimit(YY) {
          var QY;
          const bY = Date.now(),
            lY = String(YY);
          let HY = this.C[lY];
          return HY ? this.F(HY, bY) : (HY = {
            tokens: this.R,
            lastAccess: bY
          }, this.C[lY] = HY), 0 === HY.tokens || (HY.tokens--, 0 === HY.tokens && (null === (QY = this.I) || void 0 === QY || QY.call(this, YY)), 0 === HY.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function GH(YY) {
        return YY ? YY.split("#")[0] : YY
      }
      const AH = "NativeGzipValidationError";
      let LH;
      const mH = YY => {
          throw function(YY, QY) {
            const bY = new Error(QY);
            try {
              Object.defineProperty(bY, "name", {
                value: YY,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (YY) {}
            return bY
          }(AH, `Native gzip produced invalid output: ${YY}`)
        },
        PH = (rH = vY((function*(YY, QY) {
          18 > YY.size && mH("too-short");
          const bY = new Uint8Array(yield YY.slice(0, 10).arrayBuffer());
          var lY;
          (2 > (lY = bY).length || 31 !== lY[0] || 139 !== lY[1] || 8 !== bY[2]) && mH("invalid-header");
          const HY = new DataView(yield YY.slice(YY.size - 8).arrayBuffer());
          HY.getUint32(0, !0) !== (YY => {
            const QY = (() => {
              if (LH) return LH;
              LH = [];
              for (let YY = 0; 256 > YY; YY++) {
                let QY = YY;
                for (let YY = 0; 8 > YY; YY++) QY = 1 & QY ? 3988292384 ^ QY >>> 1 : QY >>> 1;
                LH[YY] = QY >>> 0
              }
              return LH
            })();
            let bY = 4294967295;
            for (let lY = 0; YY.length > lY; lY++) bY = QY[255 & (bY ^ YY[lY])] ^ bY >>> 8;
            return (4294967295 ^ bY) >>> 0
          })(QY) && mH("invalid-crc");
          const vY = QY.length >>> 0;
          HY.getUint32(4, !0) !== vY && mH("invalid-size")
        })), function(YY, QY) {
          return rH.apply(this, arguments)
        });
      var rH;

      function jH() {
        return jH = vY((function*(YY) {
          let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            bY = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const QY = (new TextEncoder).encode(YY),
              bY = new globalThis.CompressionStream("gzip"),
              HY = bY.writable.getWriter(),
              qY = HY.write(QY).then((() => HY.close())).catch((lY = vY((function*(YY) {
                try {
                  yield HY.abort(YY)
                } catch (YY) {}
                throw YY
              })), function(YY) {
                return lY.apply(this, arguments)
              })),
              BY = new Response(bY.readable).blob(),
              [VY] = yield Promise.all([BY, qY]);
            return yield PH(VY, QY), VY
          } catch (YY) {
            if (null == bY ? void 0 : bY.rethrow) throw YY;
            return QY && console.error("Failed to gzip compress data", YY), null
          }
          var lY
        })), jH.apply(this, arguments)
      }
      const cH = "0.9.4",
        hH = {
          DEBUG: !1,
          LIB_VERSION: cH,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: cH
        },
        wH = function(YY) {
          let {
            debugEnabled: QY
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const bY = {
            N(bY) {
              let lY;
              try {
                lY = typeof window > "u" ? void 0 : window
              } catch (YY) {
                return
              }
              for (var HY = arguments.length, vY = new Array(HY > 1 ? HY - 1 : 0), qY = 1; qY < HY; qY++) vY[qY - 1] = arguments[qY];
              lY && (hH.DEBUG || lY.POSTHOG_DEBUG || QY) && !ZH(lY.console) && lY.console && ("__rrweb_original__" in lY.console[bY] ? lY.console[bY].__rrweb_original__ : lY.console[bY])(YY, ...vY)
            },
            debug() {
              for (var YY = arguments.length, QY = new Array(YY), lY = 0; lY < YY; lY++) QY[lY] = arguments[lY];
              bY.N("debug", ...QY)
            },
            info() {
              for (var YY = arguments.length, QY = new Array(YY), lY = 0; lY < YY; lY++) QY[lY] = arguments[lY];
              bY.N("log", ...QY)
            },
            warn() {
              for (var YY = arguments.length, QY = new Array(YY), lY = 0; lY < YY; lY++) QY[lY] = arguments[lY];
              bY.N("warn", ...QY)
            },
            error() {
              for (var YY = arguments.length, QY = new Array(YY), lY = 0; lY < YY; lY++) QY[lY] = arguments[lY];
              bY.N("error", ...QY)
            },
            critical() {
              for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
              console.error(YY, ...bY)
            },
            uninitializedWarning(YY) {
              bY.error(`You must initialize PostHog before calling ${YY}`)
            },
            createLogger: (QY, bY) => wH(`${YY} ${QY}`, bY)
          };
          return bY
        },
        dH = wH("[PostHog.js]"),
        gH = dH.createLogger;

      function zH(YY, QY) {
        if (!oH(YY))
          if (VH(YY)) YY.forEach(QY);
          else if (KH(YY)) YY.forEach(((YY, bY) => QY(YY, bY)));
        else
          for (const bY in YY) qH.call(YY, bY) && QY(YY[bY], bY)
      }

      function iH(YY, QY, bY, lY) {
        const {
          capture: HY = !1,
          passive: vY = !0
        } = null != lY ? lY : {};
        null == YY || YY.addEventListener(QY, bY, {
          capture: HY,
          passive: vY
        })
      }
      const uH = ["localhost", "127.0.0.1"],
        OH = YY => {
          const QY = null == QH ? void 0 : QH.createElement("a");
          return ZH(QY) ? null : (QY.href = YY, QY)
        },
        WH = () => {},
        tH = YY => {
          var QY;
          if (yH(YY)) return null !== (QY = YY.__posthog_layer__) && void 0 !== QY ? QY : YY.__rrweb_layer__
        };

      function EH(YY, QY, bY) {
        try {
          if (!(QY in YY)) return WH;
          const lY = {
              next: YY[QY]
            },
            HY = bY((function() {
              for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
              return lY.next.apply(this, QY)
            }));
          return yH(HY) && (HY.prototype = HY.prototype || {}, Object.defineProperties(HY, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: lY
            }
          })), YY[QY] = HY, () => {
            if (YY[QY] === HY) return void(YY[QY] = lY.next);
            let bY = YY[QY],
              vY = tH(bY);
            for (; vY;) {
              if (vY.next === HY) return void(vY.next = lY.next);
              bY = vY.next, vY = tH(bY)
            }
          }
        } catch (YY) {
          return WH
        }
      }

      function UH(YY, QY) {
        var bY;
        const lY = function(YY) {
            try {
              return "string" == typeof YY ? new URL(YY).hostname : "url" in YY ? new URL(YY.url).hostname : YY.hostname
            } catch (YY) {
              return null
            }
          }(YY),
          HY = {
            hostname: lY,
            isHostDenied: !1
          };
        if (!(null === (bY = QY.payloadHostDenyList) || void 0 === bY ? void 0 : bY.length) || !(null == lY ? void 0 : lY.trim().length)) return HY;
        for (const vY of QY.payloadHostDenyList)
          if (lY.endsWith(vY)) return {
            hostname: lY,
            isHostDenied: !0
          };
        return HY
      }

      function NH(YY) {
        var QY;
        const bY = null == kl || null === (QY = kl.location) || void 0 === QY ? void 0 : QY.href;
        return ZH(bY) ? void 0 : function(YY, QY) {
          var bY;
          const lY = null == YY || null === (bY = YY.config) || void 0 === bY ? void 0 : bY.get_current_url;
          if (!yH(lY)) return QY;
          try {
            const YY = lY(QY);
            return fH(YY) && YY ? YY : QY
          } catch (YY) {
            return dH.error("Error in get_current_url, falling back to window.location.href", YY), QY
          }
        }(YY, bY)
      }
      const IH = "$stored_person_properties",
        sH = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        nH = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        MH = [16, 15, 14, 13],
        aH = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        XH = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        TH = /[0-9A-Za-z_]/;

      function RH(YY) {
        let QY = 0,
          bY = !1;
        for (let lY = YY.length - 1; lY >= 0; lY--) {
          let HY = YY.charCodeAt(lY) - 48;
          bY && (HY *= 2, HY > 9 && (HY -= 9)), QY += HY, bY = !bY
        }
        return QY % 10 == 0
      }
      const SH = 1e6;

      function JH(YY) {
        var QY;
        return Math.min(SH, null !== (QY = YY.payloadSizeLimitBytes) && void 0 !== QY ? QY : SH)
      }
      const kH = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: YY => YY,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: SH,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        Yv = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        Qv = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        bv = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        lv = YY => {
          oH(YY) || zH(Object.keys(YY), (QY => {
            (YY => {
              const QY = YY.toLowerCase();
              return Yv.includes(QY) || bv.some((YY => QY.includes(YY)))
            })(QY) && (YY[QY] = "redacted")
          }))
        },
        Hv = ["/s/", "/e/", "/i/"];

      function vv(YY, QY, bY, lY) {
        if (oH(YY)) return YY;
        let HY = (null == QY ? void 0 : QY["content-length"]) || function(YY) {
          return new Blob([YY]).size
        }(YY);
        return fH(HY) && (HY = parseInt(HY)), HY > bY ? `[SessionRecording] ${lY} body too large to record (${HY} bytes)` : YY
      }

      function qv(YY, QY) {
        if (oH(YY)) return YY;
        let bY = YY;
        return function(YY) {
          let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (oH(YY)) return !1;
          if (fH(YY)) {
            if (YY = YY.trim(), QY ? sH.test((YY || "").replace(/[- ]/g, "")) : function(YY) {
                let QY;
                for (nH.lastIndex = 0; QY = nH.exec(YY);) {
                  const YY = QY[2];
                  if (!YY) continue;
                  const bY = YY.replace(/[- ]/g, "");
                  for (let QY = 0; bY.length > QY; QY++)
                    for (const YY of MH) {
                      const lY = QY + YY;
                      if (bY.length >= lY) {
                        const YY = bY.slice(QY, lY);
                        if (sH.test(YY) && RH(YY)) return !0
                      }
                    }
                }
                return !1
              }(YY)) return !1;
            if (QY ? aH.test(YY) : function(YY) {
                let QY;
                for (XH.lastIndex = 0; QY = XH.exec(YY);) {
                  const YY = QY[1],
                    bY = QY[3];
                  if (!(YY && bY && TH.test(YY) && TH.test(bY))) return !0
                }
                return !1
              }(YY)) return !1
          }
          return !0
        }(bY, !1) || (bY = "[SessionRecording] " + QY + " body redacted"), zH(Qv, (YY => {
          (null == bY ? void 0 : bY.length) && -1 !== (null == bY ? void 0 : bY.indexOf(YY)) && (bY = "[SessionRecording] " + QY + " body redacted as might contain: " + YY)
        })), bY
      }
      const Bv = new WeakSet,
        Vv = gH("[Recorder]"),
        yv = YY => "navigation" === YY.entryType,
        pv = YY => "resource" === YY.entryType,
        Zv = () => {};

      function fv(YY, QY) {
        var bY;
        return yv(QY) && "complete" === (null === (bY = YY.document) || void 0 === bY ? void 0 : bY.readyState) && QY.loadEventEnd > 0
      }

      function Cv(YY, QY) {
        return QY.recordInitialRequests ? YY.performance.getEntries().filter((bY => fv(YY, bY) || pv(bY) && QY.initiatorTypes.includes(bY.initiatorType))) : QY.performanceEntryTypeToObserve.includes("navigation") ? function(YY) {
          var QY;
          return "complete" !== (null === (QY = YY.document) || void 0 === QY ? void 0 : QY.readyState) ? [] : YY.performance.getEntriesByType("navigation").filter((QY => fv(YY, QY)))
        }(YY) : []
      }

      function ov(YY, QY) {
        return !!QY && (xH(QY) || QY[YY])
      }

      function Fv(YY) {
        if ("undefined" == typeof Request) return !1;
        if (YY instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(YY)
        } catch (YY) {
          return !1
        }
      }
      const xv = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function Kv(YY) {
        let {
          type: QY,
          recordBody: bY,
          headers: lY,
          url: HY
        } = YY;

        function vY(YY) {
          const QY = Object.keys(lY).find((YY => "content-type" === YY.toLowerCase())),
            bY = QY && lY[QY];
          return YY.some((YY => null == bY ? void 0 : bY.toLowerCase().includes(YY)))
        }
        if (!bY) return !1;
        if (function YY(QY) {
            try {
              return "string" == typeof QY ? QY.startsWith("blob:") : QY instanceof URL ? "blob:" === QY.protocol : !!Fv(QY) && YY(QY.url)
            } catch (YY) {
              return !1
            }
          }(HY)) return !1;
        if (vY(xv)) return !1;
        if (xH(bY)) return !0;
        if (VH(bY)) return vY(bY);
        const qY = bY[QY];
        return xH(qY) ? qY : vY(qY)
      }

      function ev(YY, QY, bY, lY, HY) {
        return Dv.apply(this, arguments)
      }

      function Dv() {
        return Dv = vY((function*(YY, QY, bY, lY, HY) {
          let vY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (vY > 10) return Vv.warn("Failed to get performance entry for request", {
            url: bY,
            initiatorType: QY
          }), null;
          const qY = function(YY, QY) {
            for (let bY = YY.length - 1; bY >= 0; bY -= 1)
              if (QY(YY[bY])) return YY[bY]
          }(YY.performance.getEntriesByName(bY), (YY => pv(YY) && YY.initiatorType === QY && (ZH(lY) || YY.startTime >= lY) && (ZH(HY) || HY >= YY.startTime)));
          return qY || (yield new Promise((YY => setTimeout(YY, 50 * vY))), ev(YY, QY, bY, lY, HY, vY + 1))
        })), Dv.apply(this, arguments)
      }

      function Gv(YY) {
        let {
          body: QY,
          options: bY,
          url: lY
        } = YY;
        if (oH(QY)) return null;
        const {
          hostname: HY,
          isHostDenied: vY
        } = UH(lY, bY);
        if (vY) return HY + " is in deny list";
        if (fH(QY)) return QY;
        if ((YY => "u" > typeof Document && YY instanceof Document)(QY)) return QY.textContent;
        if (KH(QY)) return function(YY) {
          let QY, bY, lY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const HY = [];
          return zH(YY, (function(YY, lY) {
            ZH(YY) || ZH(lY) || "undefined" === lY || (QY = encodeURIComponent((YY => YY instanceof File)(YY) ? YY.name : YY.toString()), bY = encodeURIComponent(lY), HY[HY.length] = bY + "=" + QY)
          })), HY.join(lY)
        }(QY);
        if (pH(QY)) try {
          return JSON.stringify(QY)
        } catch (QY) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(QY)
      }

      function Av(YY, QY) {
        let {
          entry: bY,
          method: HY,
          status: vY,
          networkRequest: qY,
          isInitial: BY,
          start: VY,
          end: yY,
          url: pY,
          initiatorType: ZY
        } = QY;
        VY = bY ? bY.startTime : VY, yY = bY ? bY.responseEnd : yY;
        const fY = Math.floor(Date.now() - YY.performance.now()),
          CY = Math.floor(fY + (VY || 0)),
          oY = [lY(lY({}, bY ? JSON.parse(JSON.stringify(bY.toJSON())) : {
            name: pY
          }), {}, {
            startTime: ZH(VY) ? void 0 : Math.round(VY),
            endTime: ZH(yY) ? void 0 : Math.round(yY),
            timeOrigin: fY,
            timestamp: CY,
            method: HY,
            initiatorType: ZY || (bY ? bY.initiatorType : void 0),
            status: vY,
            requestHeaders: qY.requestHeaders,
            requestBody: qY.requestBody,
            responseHeaders: qY.responseHeaders,
            responseBody: qY.responseBody,
            isInitial: BY
          })];
        if ((YY => !CH(YY) && ("navigation" === YY.entryType || "resource" === YY.entryType))(bY))
          for (const lY of bY.serverTiming || []) oY.push({
            timeOrigin: fY,
            timestamp: CY,
            startTime: Math.round(bY.startTime),
            name: lY.name,
            duration: lY.duration,
            entryType: "serverTiming"
          });
        return oY
      }
      const Lv = ["video/", "audio/"];

      function mv(YY) {
        return pH(YY) && yH(YY.getReader) && yH(YY.tee)
      }
      const Pv = "[SessionReplay] Timeout while trying to read body",
        rv = "[SessionReplay] Failed to read body";

      function jv(YY) {
        return `${rv}: ${YY}`
      }

      function cv(YY) {
        return `[SessionReplay] Body too large to record (> ${YY} bytes)`
      }

      function hv(YY, QY) {
        if (!QY.streamNetworkBody) return function(YY) {
          return new Promise((QY => {
            const bY = setTimeout((() => QY(Pv)), 500);
            try {
              YY.clone().text().then((YY => QY(YY)), (YY => QY(jv(YY)))).finally((() => clearTimeout(bY)))
            } catch (YY) {
              clearTimeout(bY), QY(rv)
            }
          }))
        }(YY);
        const bY = JH(QY);
        return function(YY, QY) {
          try {
            var bY, lY;
            const HY = null === (bY = YY.headers) || void 0 === bY || null === (lY = bY.get) || void 0 === lY ? void 0 : lY.call(bY, "content-length");
            if (!HY) return !1;
            const vY = parseInt(HY, 10);
            return Number.isFinite(vY) && vY > QY
          } catch (YY) {
            return !1
          }
        }(YY, bY) ? Promise.resolve(cv(bY)) : function(YY, QY) {
          return new Promise((bY => {
            let lY, HY = !1;

            function vY() {
              try {
                null == lY || lY.cancel().catch((() => {}))
              } catch (YY) {}
            }

            function qY(YY) {
              HY || (HY = !0, clearTimeout(BY), vY(), bY(YY))
            }
            const BY = setTimeout((() => qY(Pv)), 500);
            let VY;
            try {
              VY = YY.clone()
            } catch (YY) {
              return void qY(rv)
            }
            const yY = VY.body;
            if (!mv(yY) || "undefined" == typeof TextDecoder) {
              try {
                VY.text().then((YY => qY(YY)), (YY => qY(jv(YY))))
              } catch (YY) {
                qY(rv)
              }
              return
            }
            try {
              lY = yY.getReader()
            } catch (YY) {
              return void qY(rv)
            }
            const pY = [];
            let ZY = 0;
            ! function YY() {
              lY.read().then((bY => {
                let {
                  done: lY,
                  value: BY
                } = bY;
                if (HY) vY();
                else if (lY) qY((new TextDecoder).decode(function(YY, QY) {
                  const bY = new Uint8Array(QY);
                  let lY = 0;
                  for (const HY of YY) bY.set(HY, lY), lY += HY.byteLength;
                  return bY
                }(pY, ZY)));
                else {
                  if (BY) {
                    if (ZY + BY.byteLength > QY) return void qY(cv(QY));
                    ZY += BY.byteLength, pY.push(BY)
                  }
                  YY()
                }
              }), (YY => qY(jv(YY))))
            }()
          }))
        }(YY, bY)
      }

      function wv(YY) {
        return dv.apply(this, arguments)
      }

      function dv() {
        return (dv = vY((function*(YY) {
          let {
            r: QY,
            options: bY,
            url: lY
          } = YY;
          const {
            hostname: HY,
            isHostDenied: vY
          } = UH(lY, bY);
          return vY ? Promise.resolve(HY + " is in deny list") : hv(QY, bY)
        }))).apply(this, arguments)
      }

      function gv(YY) {
        return zv.apply(this, arguments)
      }

      function zv() {
        return (zv = vY((function*(YY) {
          let {
            r: QY,
            options: bY,
            url: lY
          } = YY;
          const HY = function(YY) {
            let {
              r: QY,
              options: bY,
              url: lY
            } = YY;
            var HY;
            if ("chunked" === QY.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const vY = null === (HY = QY.headers.get("Content-Type")) || void 0 === HY ? void 0 : HY.toLowerCase(),
              qY = Lv.some((YY => null == vY ? void 0 : vY.startsWith(YY)));
            if (vY && qY) return `Content-Type ${vY} is not supported`;
            const {
              hostname: BY,
              isHostDenied: VY
            } = UH(lY, bY);
            return VY ? BY + " is in deny list" : null
          }({
            r: QY,
            options: bY,
            url: lY
          });
          return CH(HY) ? hv(QY, bY) : Promise.resolve(HY)
        }))).apply(this, arguments)
      }
      let iv = null;

      function uv(YY, QY, bY) {
        if (!("performance" in QY)) return () => {};
        if (iv) return Vv.warn("Network observer already initialised, doing nothing"), () => {};
        const HY = bY ? Object.assign({}, kH, bY) : kH;
        let qY = !0,
          BY = !1;
        const VY = QY => {
            if (!qY) return;
            const bY = [];
            let vY = !1;
            QY.requests.forEach((YY => {
              const QY = "serverTiming" === YY.entryType;
              if (QY && vY) return;
              let lY;
              try {
                lY = HY.maskRequestFn(YY)
              } catch (YY) {
                return BY || (BY = !0, Vv.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(QY || (vY = !0))
              }
              QY || (vY = !lY || (YY => !!YY && Bv.has(YY))(lY)), lY && bY.push(lY)
            })), bY.length > 0 && YY(lY(lY({}, QY), {}, {
              requests: bY
            }))
          },
          yY = function(YY, QY, bY) {
            try {
              YY({
                requests: Cv(QY, bY).flatMap((YY => Av(QY, {
                  entry: YY,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (YY) {
              Vv.error("Failed to capture initial performance entries for network capture", YY)
            }
            const lY = QY.PerformanceObserver,
              HY = null == lY ? void 0 : lY.supportedEntryTypes;
            if (!lY || !VH(HY)) return;
            const vY = HY.filter((YY => bY.performanceEntryTypeToObserve.includes(YY)));
            if (!vY.length) return;
            const qY = new lY((lY => {
              YY({
                requests: lY.getEntries().filter((YY => yv(YY) || pv(YY) && bY.initiatorTypes.includes(YY.initiatorType) && (YY => !bY.recordBody && !bY.recordHeaders || "xmlhttprequest" !== YY.initiatorType && "fetch" !== YY.initiatorType)(YY))).flatMap((YY => Av(QY, {
                  entry: YY,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return qY.observe({
              entryTypes: vY
            }), () => {
              qY.disconnect()
            }
          }(VY, QY, HY),
          pY = HY.recordHeaders || HY.recordBody;
        if (!yY && !pY) return qY = !1, Zv;
        let ZY = () => {},
          fY = () => {};
        return pY && (ZY = function(YY, QY, bY) {
          if (!bY.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const lY = ov("request", bY.recordHeaders),
            HY = ov("response", bY.recordHeaders),
            vY = EH(QY.XMLHttpRequest.prototype, "open", (vY => function(qY, BY) {
              let VY = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                yY = arguments.length > 3 ? arguments[3] : void 0,
                pY = arguments.length > 4 ? arguments[4] : void 0;
              const ZY = this;
              try {
                const vY = new Request(BY),
                  VY = {};
                let yY, pY;
                const fY = {},
                  CY = ZY.setRequestHeader.bind(ZY);
                ZY.setRequestHeader = (YY, QY) => (fY[YY] = QY, CY(YY, QY)), lY && (VY.requestHeaders = fY);
                const oY = ZY.send.bind(ZY);
                ZY.send = YY => (Kv({
                  type: "request",
                  headers: fY,
                  url: BY,
                  recordBody: bY.recordBody
                }) && (VY.requestBody = Gv({
                  body: YY,
                  options: bY,
                  url: BY
                })), yY = QY.performance.now(), oY(YY));
                const FY = () => {
                    ZY.removeEventListener("readystatechange", xY), ZY.removeEventListener("error", FY), ZY.removeEventListener("abort", FY), ZY.removeEventListener("timeout", FY)
                  },
                  xY = () => {
                    if (ZY.readyState !== ZY.DONE) return;
                    FY(), pY = QY.performance.now();
                    const lY = {};
                    ZY.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((YY => {
                      const QY = YY.split(": "),
                        bY = QY.shift(),
                        HY = QY.join(": ");
                      bY && (lY[bY] = HY)
                    })), HY && (VY.responseHeaders = lY), Kv({
                      type: "response",
                      headers: lY,
                      url: BY,
                      recordBody: bY.recordBody
                    }) && (VY.responseBody = Gv({
                      body: ZY.response,
                      options: bY,
                      url: BY
                    })), ev(QY, "xmlhttprequest", vY.url, yY, pY).then((bY => {
                      YY({
                        requests: Av(QY, {
                          entry: bY,
                          method: qY,
                          status: null == ZY ? void 0 : ZY.status,
                          networkRequest: VY,
                          start: yY,
                          end: pY,
                          url: BY.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                ZY.addEventListener("readystatechange", xY), ZY.addEventListener("error", FY), ZY.addEventListener("abort", FY), ZY.addEventListener("timeout", FY)
              } catch (YY) {
                Vv.error("Failed to instrument XHR for network capture", YY)
              }
              vY.call(ZY, qY, BY.toString(), VY, yY, pY)
            }));
          return () => {
            vY()
          }
        }(VY, QY, HY), fY = !0 === HY.captureFetchSynchronously ? function(YY, QY, bY) {
          if (!bY.initiatorTypes.includes("fetch")) return () => {};
          const lY = ov("request", bY.recordHeaders),
            HY = ov("response", bY.recordHeaders),
            qY = EH(QY, "fetch", (qY => function(BY, VY) {
              let yY;
              try {
                yY = new Request(BY, VY)
              } catch (YY) {
                Vv.error("Failed to instrument fetch for network capture", YY);
                try {
                  return Promise.resolve(qY(BY, VY))
                } catch (YY) {
                  return new Promise(((bY, lY) => lY(YY)))
                }
              }
              const pY = {};
              let ZY, fY;
              const CY = vY((function*() {
                  try {
                    const YY = {};
                    yY.headers.forEach(((QY, bY) => {
                      YY[bY] = QY
                    })), lY && (pY.requestHeaders = YY), !mv(null == VY ? void 0 : VY.body) && Kv({
                      type: "request",
                      headers: YY,
                      url: BY,
                      recordBody: bY.recordBody
                    }) && (pY.requestBody = yield wv({
                      r: yY,
                      options: bY,
                      url: BY
                    }))
                  } catch (YY) {
                    Vv.error("Failed to record fetch request for network capture", YY)
                  }
                }))(),
                oY = (FY = vY((function*(YY) {
                  try {
                    const QY = {};
                    YY.headers.forEach(((YY, bY) => {
                      QY[bY] = YY
                    })), HY && (pY.responseHeaders = QY), Kv({
                      type: "response",
                      headers: QY,
                      url: BY,
                      recordBody: bY.recordBody
                    }) && (pY.responseBody = yield gv({
                      r: YY,
                      options: bY,
                      url: BY
                    }))
                  } catch (YY) {
                    Vv.error("Failed to record fetch response for network capture", YY)
                  }
                })), function(YY) {
                  return FY.apply(this, arguments)
                });
              var FY;
              try {
                ZY = QY.performance.now()
              } catch (YY) {}
              let xY;
              try {
                xY = Fv(BY) ? qY(yY) : qY(BY, VY)
              } catch (YY) {
                xY = new Promise(((bY, lY) => lY(YY)))
              }
              const KY = Promise.resolve(xY).then((YY => {
                try {
                  fY = QY.performance.now()
                } catch (YY) {}
                return {
                  status: "fulfilled",
                  response: YY
                }
              }), (YY => ({
                status: "rejected",
                error: YY
              })));
              return vY((function*() {
                let bY;
                try {
                  yield CY;
                  const YY = yield KY;
                  if ("rejected" === YY.status) throw YY.error;
                  return bY = YY.response, yield oY(bY), bY
                } finally {
                  (lY = bY, ev(QY, "fetch", yY.url, ZY, fY).then((bY => {
                    YY({
                      requests: Av(QY, {
                        entry: bY,
                        method: yY.method,
                        status: null == lY ? void 0 : lY.status,
                        networkRequest: pY,
                        start: ZY,
                        end: fY,
                        url: yY.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var lY
              }))()
            }));
          return () => {
            qY()
          }
        }(VY, QY, HY) : function(YY, QY, bY) {
          if (!bY.initiatorTypes.includes("fetch")) return () => {};
          const lY = ov("request", bY.recordHeaders),
            HY = ov("response", bY.recordHeaders),
            qY = EH(QY, "fetch", (qY => function() {
              var BY = vY((function*(vY, BY) {
                let VY, yY;
                try {
                  VY = new Request(vY, BY)
                } catch (YY) {
                  return Vv.error("Failed to instrument fetch for network capture", YY), qY(vY, BY)
                }
                const pY = {};
                let ZY, fY;
                try {
                  try {
                    const YY = {};
                    VY.headers.forEach(((QY, bY) => {
                      YY[bY] = QY
                    })), lY && (pY.requestHeaders = YY), !mv(null == BY ? void 0 : BY.body) && Kv({
                      type: "request",
                      headers: YY,
                      url: vY,
                      recordBody: bY.recordBody
                    }) && (pY.requestBody = yield wv({
                      r: VY,
                      options: bY,
                      url: vY
                    }))
                  } catch (YY) {
                    Vv.error("Failed to record fetch request for network capture", YY)
                  }
                  ZY = QY.performance.now(), yY = Fv(vY) ? yield qY(VY): yield qY(vY, BY), fY = QY.performance.now();
                  try {
                    const YY = {};
                    yY.headers.forEach(((QY, bY) => {
                      YY[bY] = QY
                    })), HY && (pY.responseHeaders = YY), Kv({
                      type: "response",
                      headers: YY,
                      url: vY,
                      recordBody: bY.recordBody
                    }) && (pY.responseBody = yield gv({
                      r: yY,
                      options: bY,
                      url: vY
                    }))
                  } catch (YY) {
                    Vv.error("Failed to record fetch response for network capture", YY)
                  }
                  return yY
                } finally {
                  ev(QY, "fetch", VY.url, ZY, fY).then((bY => {
                    YY({
                      requests: Av(QY, {
                        entry: bY,
                        method: VY.method,
                        status: null == yY ? void 0 : yY.status,
                        networkRequest: pY,
                        start: ZY,
                        end: fY,
                        url: VY.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(YY, QY) {
                return BY.apply(this, arguments)
              }
            }()));
          return () => {
            qY()
          }
        }(VY, QY, HY)), iv = () => {
          qY = !1, null == yY || yY(), ZY(), fY(), iv = null
        }, iv
      }
      const Ov = "$replay_override_sampling",
        Wv = "$replay_override_linked_flag",
        tv = "$replay_override_url_trigger",
        Ev = "$replay_override_event_trigger",
        Uv = "$session_is_sampled",
        Nv = "$session_recording_url_trigger_activated_session",
        Iv = "$session_recording_event_trigger_activated_session",
        sv = "$posthog_sr_group_event_trigger_",
        nv = "$posthog_sr_group_url_trigger_",
        Mv = "$sess_rec_flush_size",
        av = "$sdk_debug_replay_event_trigger_status",
        Xv = "$sdk_debug_replay_linked_flag_trigger_status",
        Tv = "$sdk_debug_replay_matched_recording_trigger_groups",
        Rv = "$sdk_debug_replay_pending_trigger_conditions",
        Sv = "$sdk_debug_replay_remote_trigger_matching_config",
        Jv = "$sdk_debug_replay_trigger_groups_count",
        kv = "$sdk_debug_replay_url_trigger_status",
        Yq = "$sdk_debug_rrweb_attached",
        Qq = "$sdk_debug_rrweb_start_attempted",
        bq = "$session_recording_start_reason",
        lq = "disabled",
        Hq = "sampled",
        vq = "active",
        qq = "buffering",
        Bq = "paused",
        Vq = "rrweb_error",
        yq = "trigger_activated",
        pq = "trigger_pending",
        Zq = "trigger_disabled";

      function fq(YY, QY, bY, lY, HY, vY) {
        return 0 === QY ? Zq : (null == YY ? void 0 : YY.get_property(bY ? lY + bY : HY)) === vY ? yq : pq
      }

      function Cq(YY, QY, bY) {
        return QY.some((QY => {
          var lY;
          return "regex" === QY.matching && (null !== (lY = null == bY ? void 0 : bY.get(QY.url)) && void 0 !== lY ? lY : new RegExp(QY.url)).test(YY)
        }))
      }

      function oq(YY) {
        return YY.includes("trigger_activated") ? yq : YY.includes("trigger_pending") ? pq : Zq
      }

      function Fq(YY) {
        const QY = new Set(YY);
        switch (QY.delete(Zq), QY.size) {
          case 0:
            return Zq;
          case 1:
            return Array.from(QY)[0];
          default:
            return pq
        }
      }
      var xq = class {
          constructor(YY) {
            this.q = YY
          }
          triggerStatus(YY) {
            return oq(this.q.map((QY => QY.triggerStatus(YY))))
          }
          triggerStatusNoSideEffects(YY) {
            return oq(this.q.map((QY => QY.triggerStatusNoSideEffects(YY))))
          }
          stop() {
            this.q.forEach((YY => YY.stop()))
          }
        },
        Kq = class {
          constructor(YY) {
            this.q = YY
          }
          triggerStatus(YY) {
            return Fq(this.q.map((QY => QY.triggerStatus(YY))))
          }
          triggerStatusNoSideEffects(YY) {
            return Fq(this.q.map((QY => QY.triggerStatusNoSideEffects(YY))))
          }
          stop() {
            this.q.forEach((YY => YY.stop()))
          }
        },
        eq = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return yq
          }
          stop() {}
        };
      const Dq = YY => "sessionRecording" in YY;
      var Gq = class {
          constructor(YY, QY) {
            this._instance = YY, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = QY
          }
          onConfig(YY) {
            var QY, bY;
            this.j = (Dq(YY) ? pH(YY.sessionRecording) ? null === (QY = YY.sessionRecording) || void 0 === QY ? void 0 : QY.urlTriggers : [] : null == YY ? void 0 : YY.urlTriggers) || [], this.B = (Dq(YY) ? pH(YY.sessionRecording) ? null === (bY = YY.sessionRecording) || void 0 === bY ? void 0 : bY.urlBlocklist : [] : null == YY ? void 0 : YY.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const YY of this.j)
              if ("regex" === YY.matching && !this.H.has(YY.url)) try {
                this.H.set(YY.url, new RegExp(YY.url))
              } catch (QY) {
                dH.error("Invalid URL trigger regex pattern:", YY.url, QY)
              }
            for (const YY of this.B)
              if ("regex" === YY.matching && !this.U.has(YY.url)) try {
                this.U.set(YY.url, new RegExp(YY.url))
              } catch (QY) {
                dH.error("Invalid URL blocklist regex pattern:", YY.url, QY)
              }
          }
          onRemoteConfig(YY) {
            this.onConfig(YY)
          }
          Z(YY) {
            return fq(this._instance, this.j.length, this.V, nv, Nv, YY)
          }
          triggerStatus(YY) {
            const QY = this.triggerStatusNoSideEffects(YY);
            return this._instance.register_for_session({
              [kv]: QY
            }), QY
          }
          triggerStatusNoSideEffects(YY) {
            return this.Z(YY)
          }
          isCurrentUrlBlocked() {
            const YY = NH(this._instance);
            if (!YY) return !1;
            try {
              return Cq(YY, this.B, this.U)
            } catch (YY) {
              return !0
            }
          }
          checkUrlBlocklist(YY, QY) {
            const bY = NH(this._instance);
            if (!bY) return;
            if (bY === this.W) return;
            this.W = bY;
            const lY = this.urlBlocked,
              HY = Cq(bY, this.B, this.U);
            lY && HY || (HY && !lY ? YY() : !HY && lY && QY())
          }
          checkUrlTriggerConditions(YY, QY, bY, lY) {
            const HY = NH(this._instance);
            if (!HY) return;
            if (HY === this.W) return;
            this.W = HY;
            const vY = this.urlBlocked,
              qY = Cq(HY, this.B, this.U);
            qY && !vY ? YY() : !qY && vY && QY();
            const BY = this.Z(lY) === yq,
              VY = Cq(HY, this.j, this.H);
            !BY && VY && bY("url", HY)
          }
          stop() {
            this.W = ""
          }
        },
        Aq = class {
          constructor(YY) {
            this._instance = YY, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const YY = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [Xv]: YY
            }), YY
          }
          triggerStatusNoSideEffects() {
            let YY = pq;
            return oH(this.linkedFlag) && (YY = Zq), this.linkedFlagSeen && (YY = yq), YY
          }
          onConfig(YY, QY) {
            var bY;
            if (this.linkedFlag = (Dq(YY) ? pH(YY.sessionRecording) ? null === (bY = YY.sessionRecording) || void 0 === bY ? void 0 : bY.linkedFlag : null : null == YY ? void 0 : YY.linkedFlag) || null, !oH(this.linkedFlag) && !this.linkedFlagSeen) {
              const YY = fH(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                bY = fH(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((lY, HY) => {
                let vY = !1;
                if (pH(HY) && YY in HY) {
                  const QY = HY[YY];
                  vY = xH(QY) ? !0 === QY : bY ? QY === bY : !!QY
                }
                const qY = vY && !this.linkedFlagSeen;
                this.linkedFlagSeen = vY, qY && QY(YY, bY)
              }))
            }
          }
          onRemoteConfig(YY, QY) {
            this.onConfig(YY, QY)
          }
          stop() {
            this.J()
          }
        },
        Lq = class {
          constructor(YY, QY) {
            this._instance = YY, this.K = [], this.V = QY
          }
          onConfig(YY) {
            var QY;
            this.K = (Dq(YY) ? pH(YY.sessionRecording) ? null === (QY = YY.sessionRecording) || void 0 === QY ? void 0 : QY.eventTriggers : [] : null == YY ? void 0 : YY.eventTriggers) || []
          }
          onRemoteConfig(YY) {
            this.onConfig(YY)
          }
          X(YY) {
            return fq(this._instance, this.K.length, this.V, sv, Iv, YY)
          }
          triggerStatus(YY) {
            const QY = this.triggerStatusNoSideEffects(YY);
            return this._instance.register_for_session({
              [av]: QY
            }), QY
          }
          triggerStatusNoSideEffects(YY) {
            return this.X(YY)
          }
          checkEventTriggerConditions(YY, QY, bY) {
            if (0 === this.K.length) return;
            const lY = this.X(bY) === yq,
              HY = this.K.includes(YY);
            !lY && HY && QY("event", YY)
          }
          stop() {}
        },
        mq = class {
          constructor(YY, QY, bY) {
            if (this._instance = YY, this.group = QY, this.Y = new Gq(YY, QY.id), this.tt = new Lq(YY, QY.id), this.et = new Aq(YY), QY.conditions.events && QY.conditions.events.length > 0 || QY.conditions.urls && QY.conditions.urls.length > 0 || QY.conditions.flag) {
              const YY = (QY.conditions.events || []).map((YY => YY.name)),
                lY = {
                  urlTriggers: QY.conditions.urls || [],
                  eventTriggers: YY,
                  linkedFlag: QY.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(lY), this.tt.onConfig(lY), this.et.onConfig(lY, bY);
              const HY = [this.tt, this.Y, this.et];
              this.nt = "any" === QY.conditions.matchType ? new xq(HY) : new Kq(HY)
            } else this.nt = new eq
          }
          triggerStatus(YY) {
            return this.nt.triggerStatus(YY)
          }
          triggerStatusNoSideEffects(YY) {
            return this.nt.triggerStatusNoSideEffects(YY)
          }
          getPendingTriggerConditions(YY) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(YY) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(YY)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(YY)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((YY => {
              let {
                status: QY
              } = YY;
              return QY === pq
            })).map((YY => {
              let {
                label: QY
              } = YY;
              return QY
            }))
          }
          checkEventTriggerConditions(YY, QY, bY) {
            this.tt.checkEventTriggerConditions(YY, QY, bY)
          }
          checkUrlTriggerConditions(YY, QY, bY, lY) {
            this.Y.checkUrlTriggerConditions(YY, QY, bY, lY)
          }
          activateTrigger(YY, QY) {
            var bY;
            const lY = "url" === YY ? nv + this.group.id : sv + this.group.id;
            null === (bY = this._instance.persistence) || void 0 === bY || bY.register({
              [lY]: QY
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function Pq(YY) {
        if (YY.rrwebError) return Vq;
        if (!YY.receivedFlags) return qq;
        if (!YY.isRecordingEnabled) return lq;
        if (YY.urlTriggerMatching.urlBlocked) return Bq;
        const QY = !0 === YY.isSampled,
          bY = new xq([YY.eventTriggerMatching, YY.urlTriggerMatching, YY.linkedFlagMatching]).triggerStatus(YY.sessionId);
        return QY ? Hq : "trigger_activated" === bY ? vq : "trigger_pending" === bY ? qq : !1 === YY.isSampled ? lq : vq
      }

      function rq(YY) {
        if (YY.rrwebError) return Vq;
        if (!YY.receivedFlags) return qq;
        if (!YY.isRecordingEnabled) return lq;
        if (YY.urlTriggerMatching.urlBlocked) return Bq;
        const QY = new Kq([YY.eventTriggerMatching, YY.urlTriggerMatching, YY.linkedFlagMatching]).triggerStatus(YY.sessionId),
          bY = QY !== Zq,
          lY = xH(YY.isSampled);
        return bY && "trigger_pending" === QY ? qq : bY && "trigger_disabled" === QY || lY && !YY.isSampled ? lq : !0 === YY.isSampled ? Hq : vq
      }

      function jq() {
        const YY = [];
        return function(QY, bY) {
          if (pH(bY) || VH(bY)) {
            for (; YY.length > 0 && YY[YY.length - 1] !== this;) YY.pop();
            return YY.includes(bY) ? "[Circular]" : (YY.push(bY), bY)
          }
          return bY
        }
      }

      function cq(YY) {
        try {
          const QY = JSON.stringify(YY, jq());
          return QY ? new Blob([QY]).size : 0
        } catch (YY) {
          return -1
        }
      }

      function hq(YY) {
        if (CH(YY)) return 4;
        if (ZH(YY)) return 0;
        switch (typeof YY) {
          case "string":
            return YY.length + 2;
          case "number":
            return String(YY).length;
          case "boolean":
            return YY ? 4 : 5;
          case "object": {
            if (VH(YY)) {
              let QY = 2;
              for (let bY = 0; YY.length > bY; bY++) {
                bY > 0 && (QY += 1);
                const lY = YY[bY];
                QY += ZH(lY) || CH(lY) ? 4 : hq(lY)
              }
              return QY
            }
            const QY = YY;
            let bY = 2,
              lY = !0;
            for (const YY in QY) {
              if (!{}.hasOwnProperty.call(QY, YY)) continue;
              const HY = QY[YY];
              ZH(HY) || (lY || (bY += 1), lY = !1, bY += YY.length + 3 + hq(HY))
            }
            return bY
          }
          default:
            return 0
        }
      }

      function wq(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (YY.size >= QY && YY.data.length > 1) {
          const QY = Math.floor(YY.data.length / 2),
            bY = YY.sizes.slice(0, QY),
            lY = YY.sizes.slice(QY);
          return [wq({
            size: bY.reduce(((YY, QY) => YY + QY), 0),
            data: YY.data.slice(0, QY),
            sizes: bY,
            sessionId: YY.sessionId,
            windowId: YY.windowId
          }), wq({
            size: lY.reduce(((YY, QY) => YY + QY), 0),
            data: YY.data.slice(QY),
            sizes: lY,
            sessionId: YY.sessionId,
            windowId: YY.windowId
          })].flatMap((YY => YY))
        }
        return [YY]
      }
      var dq = Uint8Array,
        gq = Uint16Array,
        zq = Uint32Array,
        iq = new dq([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        uq = new dq([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        Oq = new dq([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        Wq = function(YY, QY) {
          for (var bY = new gq(31), lY = 0; 31 > lY; ++lY) bY[lY] = QY += 1 << YY[lY - 1];
          var HY = new zq(bY[30]);
          for (lY = 1; 30 > lY; ++lY)
            for (var vY = bY[lY]; bY[lY + 1] > vY; ++vY) HY[vY] = vY - bY[lY] << 5 | lY;
          return [bY, HY]
        },
        tq = Wq(iq, 2),
        Eq = tq[1];
      tq[0][28] = 258, Eq[258] = 28;
      for (var Uq = Wq(uq, 0)[1], Nq = new gq(32768), Iq = 0; 32768 > Iq; ++Iq) {
        var sq = (43690 & Iq) >>> 1 | (21845 & Iq) << 1;
        Nq[Iq] = ((65280 & (sq = (61680 & (sq = (52428 & sq) >>> 2 | (13107 & sq) << 2)) >>> 4 | (3855 & sq) << 4)) >>> 8 | (255 & sq) << 8) >>> 1
      }
      var nq = function(YY, QY, bY) {
          for (var lY = YY.length, HY = 0, vY = new gq(QY); lY > HY; ++HY) ++vY[YY[HY] - 1];
          var qY, BY = new gq(QY);
          for (HY = 0; QY > HY; ++HY) BY[HY] = BY[HY - 1] + vY[HY - 1] << 1;
          if (bY) {
            qY = new gq(1 << QY);
            var VY = 15 - QY;
            for (HY = 0; lY > HY; ++HY)
              if (YY[HY])
                for (var yY = HY << 4 | YY[HY], pY = QY - YY[HY], ZY = BY[YY[HY] - 1]++ << pY, fY = ZY | (1 << pY) - 1; fY >= ZY; ++ZY) qY[Nq[ZY] >>> VY] = yY
          } else
            for (qY = new gq(lY), HY = 0; lY > HY; ++HY) qY[HY] = Nq[BY[YY[HY] - 1]++] >>> 15 - YY[HY];
          return qY
        },
        Mq = new dq(288);
      for (Iq = 0; 144 > Iq; ++Iq) Mq[Iq] = 8;
      for (Iq = 144; 256 > Iq; ++Iq) Mq[Iq] = 9;
      for (Iq = 256; 280 > Iq; ++Iq) Mq[Iq] = 7;
      for (Iq = 280; 288 > Iq; ++Iq) Mq[Iq] = 8;
      var aq = new dq(32);
      for (Iq = 0; 32 > Iq; ++Iq) aq[Iq] = 5;
      var Xq = nq(Mq, 9, 0),
        Tq = nq(aq, 5, 0),
        Rq = function(YY) {
          return (YY / 8 | 0) + (7 & YY && 1)
        },
        Sq = function(YY, QY, bY) {
          (null == QY || 0 > QY) && (QY = 0), (null == bY || bY > YY.length) && (bY = YY.length);
          var lY = new(YY instanceof gq ? gq : YY instanceof zq ? zq : dq)(bY - QY);
          return lY.set(YY.subarray(QY, bY)), lY
        },
        Jq = function(YY, QY, bY) {
          var lY = QY / 8 | 0;
          YY[lY] |= bY <<= 7 & QY, YY[lY + 1] |= bY >>> 8
        },
        kq = function(YY, QY, bY) {
          var lY = QY / 8 | 0;
          YY[lY] |= bY <<= 7 & QY, YY[lY + 1] |= bY >>> 8, YY[lY + 2] |= bY >>> 16
        },
        YB = function(YY, QY) {
          for (var bY = [], lY = 0; YY.length > lY; ++lY) YY[lY] && bY.push({
            s: lY,
            f: YY[lY]
          });
          var HY = bY.length,
            vY = bY.slice();
          if (!HY) return [new dq(0), 0];
          if (1 == HY) {
            var qY = new dq(bY[0].s + 1);
            return qY[bY[0].s] = 1, [qY, 1]
          }
          bY.sort((function(YY, QY) {
            return YY.f - QY.f
          })), bY.push({
            s: -1,
            f: 25001
          });
          var BY = bY[0],
            VY = bY[1],
            yY = 0,
            pY = 1,
            ZY = 2;
          for (bY[0] = {
              s: -1,
              f: BY.f + VY.f,
              l: BY,
              r: VY
            }; pY != HY - 1;) BY = bY[bY[ZY].f > bY[yY].f ? yY++ : ZY++], VY = bY[yY != pY && bY[ZY].f > bY[yY].f ? yY++ : ZY++], bY[pY++] = {
            s: -1,
            f: BY.f + VY.f,
            l: BY,
            r: VY
          };
          var fY = vY[0].s;
          for (lY = 1; HY > lY; ++lY) vY[lY].s > fY && (fY = vY[lY].s);
          var CY = new gq(fY + 1),
            oY = QB(bY[pY - 1], CY, 0);
          if (oY > QY) {
            lY = 0;
            var FY = 0,
              xY = oY - QY,
              KY = 1 << xY;
            for (vY.sort((function(YY, QY) {
                return CY[QY.s] - CY[YY.s] || YY.f - QY.f
              })); HY > lY; ++lY) {
              var eY = vY[lY].s;
              if (QY >= CY[eY]) break;
              FY += KY - (1 << oY - CY[eY]), CY[eY] = QY
            }
            for (FY >>>= xY; FY > 0;) {
              var DY = vY[lY].s;
              QY > CY[DY] ? FY -= 1 << QY - CY[DY]++ - 1 : ++lY
            }
            for (; lY >= 0 && FY; --lY) {
              var GY = vY[lY].s;
              CY[GY] == QY && (--CY[GY], ++FY)
            }
            oY = QY
          }
          return [new dq(CY), oY]
        },
        QB = function(YY, QY, bY) {
          return -1 == YY.s ? Math.max(QB(YY.l, QY, bY + 1), QB(YY.r, QY, bY + 1)) : QY[YY.s] = bY
        },
        bB = function(YY) {
          for (var QY = YY.length; QY && !YY[--QY];);
          for (var bY = new gq(++QY), lY = 0, HY = YY[0], vY = 1, qY = function(YY) {
              bY[lY++] = YY
            }, BY = 1; QY >= BY; ++BY)
            if (YY[BY] == HY && BY != QY) ++vY;
            else {
              if (!HY && vY > 2) {
                for (; vY > 138; vY -= 138) qY(32754);
                vY > 2 && (qY(vY > 10 ? vY - 11 << 5 | 28690 : vY - 3 << 5 | 12305), vY = 0)
              } else if (vY > 3) {
                for (qY(HY), --vY; vY > 6; vY -= 6) qY(8304);
                vY > 2 && (qY(vY - 3 << 5 | 8208), vY = 0)
              }
              for (; vY--;) qY(HY);
              vY = 1, HY = YY[BY]
            } return [bY.subarray(0, lY), QY]
        },
        lB = function(YY, QY) {
          for (var bY = 0, lY = 0; QY.length > lY; ++lY) bY += YY[lY] * QY[lY];
          return bY
        },
        HB = function(YY, QY, bY) {
          var lY = bY.length,
            HY = Rq(QY + 2);
          YY[HY] = 255 & lY, YY[HY + 1] = lY >>> 8, YY[HY + 2] = 255 ^ YY[HY], YY[HY + 3] = 255 ^ YY[HY + 1];
          for (var vY = 0; lY > vY; ++vY) YY[HY + vY + 4] = bY[vY];
          return 8 * (HY + 4 + lY)
        },
        vB = function(YY, QY, bY, lY, HY, vY, qY, BY, VY, yY, pY) {
          Jq(QY, pY++, bY), ++HY[256];
          for (var ZY = YB(HY, 15), fY = ZY[0], CY = ZY[1], oY = YB(vY, 15), FY = oY[0], xY = oY[1], KY = bB(fY), eY = KY[0], DY = KY[1], GY = bB(FY), AY = GY[0], LY = GY[1], mY = new gq(19), PY = 0; eY.length > PY; ++PY) mY[31 & eY[PY]]++;
          for (PY = 0; AY.length > PY; ++PY) mY[31 & AY[PY]]++;
          for (var rY = YB(mY, 7), jY = rY[0], cY = rY[1], hY = 19; hY > 4 && !jY[Oq[hY - 1]]; --hY);
          var wY, dY, gY, zY, iY = yY + 5 << 3,
            uY = lB(HY, Mq) + lB(vY, aq) + qY,
            OY = lB(HY, fY) + lB(vY, FY) + qY + 14 + 3 * hY + lB(mY, jY) + (2 * mY[16] + 3 * mY[17] + 7 * mY[18]);
          if (uY >= iY && OY >= iY) return HB(QY, pY, YY.subarray(VY, VY + yY));
          if (Jq(QY, pY, 1 + (uY > OY)), pY += 2, uY > OY) {
            wY = nq(fY, CY, 0), dY = fY, gY = nq(FY, xY, 0), zY = FY;
            var WY = nq(jY, cY, 0);
            for (Jq(QY, pY, DY - 257), Jq(QY, pY + 5, LY - 1), Jq(QY, pY + 10, hY - 4), pY += 14, PY = 0; hY > PY; ++PY) Jq(QY, pY + 3 * PY, jY[Oq[PY]]);
            pY += 3 * hY;
            for (var tY = [eY, AY], EY = 0; 2 > EY; ++EY) {
              var UY = tY[EY];
              for (PY = 0; UY.length > PY; ++PY) Jq(QY, pY, WY[NY = 31 & UY[PY]]), pY += jY[NY], NY > 15 && (Jq(QY, pY, UY[PY] >>> 5 & 127), pY += UY[PY] >>> 12)
            }
          } else wY = Xq, dY = Mq, gY = Tq, zY = aq;
          for (PY = 0; BY > PY; ++PY)
            if (lY[PY] > 255) {
              var NY;
              kq(QY, pY, wY[257 + (NY = lY[PY] >>> 18 & 31)]), pY += dY[NY + 257], NY > 7 && (Jq(QY, pY, lY[PY] >>> 23 & 31), pY += iq[NY]);
              var IY = 31 & lY[PY];
              kq(QY, pY, gY[IY]), pY += zY[IY], IY > 3 && (kq(QY, pY, lY[PY] >>> 5 & 8191), pY += uq[IY])
            } else kq(QY, pY, wY[lY[PY]]), pY += dY[lY[PY]];
          return kq(QY, pY, wY[256]), pY + dY[256]
        },
        qB = new zq([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        BB = (new dq(0), function() {
          for (var YY = new zq(256), QY = 0; 256 > QY; ++QY) {
            for (var bY = QY, lY = 9; --lY;) bY = (1 & bY && 3988292384) ^ bY >>> 1;
            YY[QY] = bY
          }
          return YY
        }()),
        VB = function(YY, QY, bY) {
          for (; bY; ++QY) YY[QY] = bY, bY >>>= 8
        };

      function yB(YY, QY) {
        var bY = "";
        if (!QY && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(YY);
        for (var lY = 0; YY.length > lY;) {
          var HY = YY[lY++];
          128 > HY || QY ? bY += String.fromCharCode(HY) : 224 > HY ? bY += String.fromCharCode((31 & HY) << 6 | 63 & YY[lY++]) : 240 > HY ? bY += String.fromCharCode((15 & HY) << 12 | (63 & YY[lY++]) << 6 | 63 & YY[lY++]) : (HY = ((15 & HY) << 18 | (63 & YY[lY++]) << 12 | (63 & YY[lY++]) << 6 | 63 & YY[lY++]) - 65536, bY += String.fromCharCode(55296 | HY >> 10, 56320 | 1023 & HY))
        }
        return bY
      }
      var pB = class {
        constructor(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var bY, lY, HY, vY;
          this._rrweb = YY, this.it = QY, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const YY = Date.now(),
              QY = YY - this.ot;
            QY > 0 ? (this.ct = Math.min(this.dt, this.ct + QY / 1e3 * this.ht), this.ot = YY) : this.ot = YY
          }, this.ft = YY => {
            if (!this.rt[YY]) {
              var QY, bY;
              this.rt[YY] = !0;
              const lY = this.vt(YY);
              null === (QY = (bY = this.it).onBlockedNode) || void 0 === QY || QY.call(bY, YY, lY)
            }
          }, this.yt = YY => {
            const QY = this.vt(YY);
            if ("svg" !== (null == QY ? void 0 : QY.nodeName) && QY instanceof Element) {
              const YY = QY.closest("svg");
              if (YY) return [this._rrweb.mirror.getId(YY), YY]
            }
            return [YY, QY]
          }, this.vt = YY => this._rrweb.mirror.eT(YY), this.bt = YY => {
            var QY, bY, lY, HY, vY, qY, BY, VY;
            return (null !== (QY = null === (bY = YY.removes) || void 0 === bY ? void 0 : bY.length) && void 0 !== QY ? QY : 0) + (null !== (lY = null === (HY = YY.attributes) || void 0 === HY ? void 0 : HY.length) && void 0 !== lY ? lY : 0) + (null !== (vY = null === (qY = YY.texts) || void 0 === qY ? void 0 : qY.length) && void 0 !== vY ? vY : 0) + (null !== (BY = null === (VY = YY.adds) || void 0 === VY ? void 0 : VY.length) && void 0 !== BY ? BY : 0)
          }, this.throttleMutations = YY => {
            if (3 !== YY.type || 0 !== YY.data.source) return YY;
            const QY = YY.data,
              bY = this.bt(QY);
            if (QY.attributes) {
              const YY = QY.attributes.length;
              QY.attributes = QY.attributes.filter((YY => {
                const [QY] = this.yt(YY.id);
                return !this.wt.consumeRateLimit(QY) && YY
              }));
              const bY = YY - QY.attributes.length;
              var lY, HY;
              bY > 0 && (null === (lY = (HY = this.it).onDroppedAttributeMutations) || void 0 === lY || lY.call(HY, bY))
            }
            const vY = this.bt(QY);
            if (0 === vY && bY !== vY) return;
            if (this.kt) return YY;
            this.ut();
            const qY = hq(YY);
            var BY, VY;
            return qY > this.ct ? (null === (BY = (VY = this.it).onDroppedOversizedMutation) || void 0 === BY || BY.call(VY, qY), void this._t()) : (this.ct -= qY, YY)
          }, this._t = () => {
            if (this.St) return;
            const YY = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var YY, QY;
              this.St = void 0, this.st = Date.now(), null === (YY = (QY = this.it).requestFullSnapshot) || void 0 === YY || YY.call(QY)
            }), YY)
          }, this.wt = new DH({
            bucketSize: null !== (bY = this.it.bucketSize) && void 0 !== bY ? bY : 100,
            refillRate: null !== (lY = this.it.refillRate) && void 0 !== lY ? lY : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: dH
          }), this.dt = null !== (HY = this.it.bytesBucketSize) && void 0 !== HY ? HY : 0, this.ht = null !== (vY = this.it.bytesRefillRate) && void 0 !== vY ? vY : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const qY = this.it.resyncIntervalMs;
          this.xt = FH(qY) && Number.isFinite(qY) && qY > 0 ? qY : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(YY) {
        return 0 > YY ? Math.ceil(YY) : Math.floor(YY)
      }), Number.isInteger || (Number.isInteger = function(YY) {
        return FH(YY) && isFinite(YY) && Math.floor(YY) === YY
      }), kl && !ZH(kl.crypto) && crypto;
      let ZB = null;
      const fB = {
        At() {
          if (!CH(ZB)) return ZB;
          if (ZB = !0, ZH(kl)) ZB = !1;
          else try {
            const YY = "__support__";
            fB.$t(YY, "xyz"), '"xyz"' !== fB.Ot(YY) && (ZB = !1), fB.Pt(YY)
          } catch (YY) {
            ZB = !1
          }
          return ZB
        },
        Lt(YY) {
          dH.error("sessionStorage error: ", YY)
        },
        Ot(YY) {
          try {
            return null == kl ? void 0 : kl.sessionStorage.getItem(YY)
          } catch (YY) {
            fB.Lt(YY)
          }
          return null
        },
        Dt(YY) {
          try {
            return JSON.parse(fB.Ot(YY)) || null
          } catch (YY) {}
          return null
        },
        $t(YY, QY) {
          try {
            return null == kl || kl.sessionStorage.setItem(YY, JSON.stringify(QY)), !0
          } catch (YY) {
            fB.Lt(YY)
          }
          return !1
        },
        Pt(YY) {
          try {
            null == kl || kl.sessionStorage.removeItem(YY)
          } catch (YY) {
            fB.Lt(YY)
          }
        }
      };
      hH.DEBUG = !1, hH.LIB_VERSION = "1.438.7", hH.LIB_NAME = "web";
      var CB = hH,
        oB = class {
          constructor(YY) {
            if (!YY.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = YY.get_property.bind(YY), this.Nt = YY.persistence.set_property.bind(YY.persistence)
          }
          trackSize(YY, QY) {
            this.Nt(Mv, {
              sessionId: YY,
              size: this.currentTrackedSize(YY) + QY
            })
          }
          currentTrackedSize(YY) {
            const QY = this.Ft(Mv);
            return pH(bY = QY) && fH(bY.sessionId) && FH(bY.size) && QY.sessionId === YY ? QY.size : 0;
            var bY
          }
        };

      function FB(YY, QY) {
        return function(YY) {
          let QY = 0;
          for (let bY = 0; YY.length > bY; bY++) QY = (QY << 5) - QY + YY.charCodeAt(bY), QY |= 0;
          return Math.abs(QY)
        }(YY) % 100 < eH(100 * QY, 0, 100, dH)
      }
      const xB = (YY, QY) => {
          if (!(YY => {
              try {
                new RegExp(YY)
              } catch (YY) {
                return !1
              }
              return !0
            })(QY)) return !1;
          try {
            return new RegExp(QY).test(YY)
          } catch (YY) {
            return !1
          }
        },
        KB = YY => YY.toLowerCase(),
        eB = {
          exact: (YY, QY) => QY.some((QY => YY.some((YY => QY === YY)))),
          is_not: (YY, QY) => QY.every((QY => YY.every((YY => QY !== YY)))),
          regex: (YY, QY) => QY.some((QY => YY.some((YY => xB(QY, YY))))),
          not_regex: (YY, QY) => QY.every((QY => YY.every((YY => !xB(QY, YY))))),
          icontains: (YY, QY) => QY.map(KB).some((QY => YY.map(KB).some((YY => QY.includes(YY))))),
          not_icontains: (YY, QY) => QY.map(KB).every((QY => YY.map(KB).every((YY => !QY.includes(YY))))),
          gt: (YY, QY) => QY.some((QY => {
            const bY = parseFloat(QY);
            return !isNaN(bY) && YY.some((YY => bY > parseFloat(YY)))
          })),
          lt: (YY, QY) => QY.some((QY => {
            const bY = parseFloat(QY);
            return !isNaN(bY) && YY.some((YY => bY < parseFloat(YY)))
          }))
        },
        DB = new Set(["is_not", "not_icontains", "not_regex"]);

      function GB(YY, QY, bY) {
        return !YY || 0 === YY.length || YY.every((YY => {
          const lY = "person" === YY.type ? bY : QY,
            HY = null == lY ? void 0 : lY[YY.key],
            vY = YY.operator || "exact";
          if (ZH(HY) || CH(HY)) return DB.has(vY);
          const qY = eB[vY];
          return !!qY && !ZH(YY.value) && !CH(YY.value) && qY(VH(YY.value) ? YY.value.map(String) : [String(YY.value)], VH(HY) ? HY.map(String) : [String(HY)])
        }))
      }
      const AB = gH("[SessionRecording]");

      function LB(YY, QY) {
        return QY ? YY : "!" + YY
      }

      function mB(YY, QY) {
        return YY === QY || YY !== "!" + QY && null
      }
      var PB = class {
          constructor(YY, QY, bY, lY, HY, vY, qY) {
            this._instance = YY, this.Y = QY, this.tt = bY, this.et = lY, this.qt = HY, this.jt = vY, this.Bt = qY, this.zt = null, this.Ht = rq
          }
          onRemoteConfig(YY) {
            this.zt = FH(YY.sampleRate) ? YY.sampleRate : null, "any" === YY.triggerMatchType ? (this.Ut = new xq([this.tt, this.Y]), this.Ht = Pq) : (this.Ut = new Kq([this.tt, this.Y]), this.Ht = rq), this._instance.register_for_session({
              [Sv]: YY.triggerMatchType
            }), this.Y.onConfig(YY), this.tt.onConfig(YY), this.et.onConfig(YY, ((YY, QY) => {
              this.qt("linked_flag_matched", {
                flag: YY,
                variant: QY
              }), this.Bt()
            }))
          }
          getStatus(YY) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: YY.isSampled,
              rrwebError: YY.rrwebError,
              urlTriggerMatching: YY.urlTriggerMatching,
              eventTriggerMatching: YY.eventTriggerMatching,
              linkedFlagMatching: YY.linkedFlagMatching,
              sessionId: YY.sessionId
            })
          }
          getMinimumDuration(YY) {
            const QY = this._instance.get_property("$session_recording_remote_config"),
              bY = null == QY ? void 0 : QY.minimumDurationMilliseconds;
            return FH(bY) ? bY : null
          }
          checkUrlTriggers(YY, QY, bY, lY) {
            this.Y.checkUrlTriggerConditions(QY, bY, lY, YY)
          }
          setupEventTriggerListeners(YY, QY, bY) {
            if (0 !== this.tt.K.length && oH(this.Wt)) return this.Wt = YY((YY => {
              try {
                this.tt.checkEventTriggerConditions(YY.event, bY, QY)
              } catch (YY) {
                AB.error("Could not activate event trigger", YY)
              }
            })), this.Wt
          }
          makeSamplingDecisions(YY) {
            var QY;
            const bY = this.zt;
            var lY, HY;
            if (!FH(bY)) return null === (lY = this._instance.persistence) || void 0 === lY || lY.unregister("$session_is_sampled"), void(null === (HY = this._instance.persistence) || void 0 === HY || HY.unregister("$replay_sample_rate"));
            const vY = this._instance.get_property(Uv),
              qY = this._instance.get_property("$replay_sample_rate"),
              BY = mB(vY, YY),
              VY = FH(qY) && qY !== bY,
              yY = ZH(qY) && vY === YY,
              pY = VY || yY || !xH(BY),
              ZY = pY ? FB(YY, bY) : BY;
            pY && (ZY ? this.qt("sampled") : AB.warn(`Sample rate (${bY}) has determined that this sessionId (${YY}) will not be sent to the server.`)), null === (QY = this._instance.persistence) || void 0 === QY || QY.register({
              $session_is_sampled: LB(YY, ZY),
              $replay_sample_rate: CH(qY) && vY === YY ? null : bY
            })
          }
          ensureSamplingDecision(YY) {
            if (!FH(this.zt)) return;
            const QY = this._instance.get_property(Uv);
            xH(mB(QY, YY)) || this.makeSamplingDecisions(YY)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var YY, QY, bY, lY, HY;
            null === (YY = this._instance.persistence) || void 0 === YY || YY.unregister("$session_recording_event_trigger_activated_session"), null === (QY = this._instance.persistence) || void 0 === QY || QY.unregister("$session_recording_url_trigger_activated_session"), null === (bY = this._instance.persistence) || void 0 === bY || bY.unregister("$session_is_sampled"), null === (lY = this._instance.persistence) || void 0 === lY || lY.unregister("$replay_sample_rate"), null === (HY = this._instance.persistence) || void 0 === HY || HY.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(YY) {}
          hasPendingTriggers(YY) {
            var QY;
            return (null === (QY = this.Ut) || void 0 === QY ? void 0 : QY.triggerStatus(YY)) === pq
          }
          getPendingTriggerConditions(YY) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(YY)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(YY)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((YY => {
              let {
                status: QY
              } = YY;
              return QY === pq
            })).map((YY => {
              let {
                label: QY
              } = YY;
              return QY
            }))
          }
          stop() {
            var YY;
            null === (YY = this.Wt) || void 0 === YY || YY.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        rB = class {
          constructor(YY, QY, bY, lY, HY) {
            this._instance = YY, this.Y = QY, this.qt = bY, this.Vt = lY, this.Bt = HY, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(YY) {
            YY.triggerGroups && 0 !== YY.triggerGroups.length ? (this.Jt(YY.triggerGroups), this._instance.register_for_session({
              [Sv]: "v2_trigger_groups",
              [Jv]: YY.triggerGroups.length
            }), this.Y.onConfig(YY)) : AB.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(YY) {
            return function(YY) {
              if (YY.rrwebError) return Vq;
              if (!YY.receivedFlags) return qq;
              if (!YY.isRecordingEnabled) return lq;
              if (YY.urlTriggerMatching.urlBlocked) return Bq;
              const QY = YY.triggerGroupMatchers,
                bY = YY.triggerGroupSamplingResults;
              if (0 === QY.length) return lq;
              let lY = !1,
                HY = !1;
              for (const vY of QY) {
                const QY = vY.triggerStatus(YY.sessionId);
                if ("trigger_activated" === QY) {
                  const YY = vY.group.id,
                    QY = bY.get(YY);
                  ZH(QY) ? dH.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: YY
                  }) : !0 === QY && (HY = !0)
                } else "trigger_pending" === QY && (lY = !0)
              }
              return HY ? Hq : lY ? qq : lq
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: YY.isSampled,
              rrwebError: YY.rrwebError,
              urlTriggerMatching: YY.urlTriggerMatching,
              eventTriggerMatching: YY.eventTriggerMatching,
              linkedFlagMatching: YY.linkedFlagMatching,
              sessionId: YY.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(YY.sessionId)
            })
          }
          getMinimumDuration(YY) {
            let QY = null;
            for (const bY of this.Gt)
              if ("trigger_activated" === bY.triggerStatus(YY)) {
                const YY = bY.group.minDurationMs;
                FH(YY) && (CH(QY) || QY > YY) && (QY = YY)
              } return QY
          }
          checkUrlTriggers(YY, QY, bY, lY) {
            this.Y.checkUrlBlocklist(QY, bY);
            for (const HY of this.Gt) HY.checkUrlTriggerConditions(QY, bY, (QY => {
              this.Kt(HY, void 0) && (HY.activateTrigger(QY, YY), this.updateActiveTriggers(YY), this.Bt(QY))
            }), YY)
          }
          setupEventTriggerListeners(YY, QY, bY) {
            return this.Wt = YY((YY => {
              var bY;
              if (this.Zt) return AB.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (bY = this.Wt) || void 0 === bY || bY.call(this), void(this.Wt = void 0);
              try {
                for (const bY of this.Gt) bY.checkEventTriggerConditions(YY.event, (lY => {
                  if (!this.Kt(bY, YY.properties)) return;
                  const HY = (bY.group.conditions.events || []).filter((QY => QY.name === YY.event)),
                    vY = this._instance.get_property(IH);
                  HY.some((QY => !QY.properties || 0 === QY.properties.length || GB(QY.properties, YY.properties, vY))) && (bY.activateTrigger(lY, QY), this.updateActiveTriggers(QY), this.Bt(lY))
                }), QY)
              } catch (YY) {
                AB.error("Could not activate event trigger for trigger groups", YY)
              }
            })), this.Wt
          }
          makeSamplingDecisions(YY) {
            for (const bY of this.Gt) {
              var QY;
              const lY = bY.group,
                HY = lY.id,
                vY = lY.sampleRate,
                qY = "$posthog_sr_group_sampling_" + HY,
                BY = this._instance.get_property(qY);
              let VY = null,
                yY = !1,
                pY = !1,
                ZY = !1;
              if (pH(BY)) {
                const QY = BY.sessionId,
                  bY = BY.sampleRate,
                  lY = BY.sampled;
                yY = "string" == typeof QY && QY !== YY, pY = FH(bY) && bY !== vY, VY = QY === YY && FH(bY) && bY === vY && xH(lY) ? lY : null
              } else VY = BY === YY || null, yY = "string" == typeof BY && BY !== YY, ZY = BY === YY;
              const fY = yY || pY || ZY || !xH(VY),
                CY = fY ? FB(YY + HY, vY) : VY;
              fY && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: HY,
                group_name: lY.name,
                sampleRate: vY,
                isSampled: CY
              }), this.Qt.set(HY, CY), null === (QY = this._instance.persistence) || void 0 === QY || QY.register({
                [qY]: {
                  sessionId: YY,
                  sampleRate: vY,
                  sampled: CY
                }
              })
            }
            this.updateActiveTriggers(YY)
          }
          ensureSamplingDecision(YY) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var YY, QY, bY;
            null === (YY = this._instance.persistence) || void 0 === YY || YY.unregister("$session_is_sampled"), null === (QY = this._instance.persistence) || void 0 === QY || QY.unregister("$replay_sample_rate"), null === (bY = this._instance.persistence) || void 0 === bY || bY.unregister("$session_past_minimum_duration");
            for (const qY of this.Gt) {
              var lY, HY, vY;
              const YY = qY.group.id;
              null === (lY = this._instance.persistence) || void 0 === lY || lY.unregister("$posthog_sr_group_event_trigger_" + YY), null === (HY = this._instance.persistence) || void 0 === HY || HY.unregister("$posthog_sr_group_url_trigger_" + YY), null === (vY = this._instance.persistence) || void 0 === vY || vY.unregister("$posthog_sr_group_sampling_" + YY)
            }
          }
          updateActiveTriggers(YY) {
            const QY = [];
            for (const bY of this.Gt) {
              const lY = bY.group,
                HY = lY.id,
                vY = "trigger_activated" === bY.triggerStatus(YY),
                qY = !0 === this.Qt.get(HY);
              vY && QY.push({
                id: HY,
                name: lY.name,
                matched: !0,
                sampled: qY
              })
            }
            this._instance.register_for_session({
              [Tv]: QY
            })
          }
          hasPendingTriggers(YY) {
            for (const QY of this.Gt)
              if ("trigger_pending" === QY.triggerStatus(YY)) return !0;
            return !1
          }
          getPendingTriggerConditions(YY) {
            return this.Gt.flatMap((QY => "trigger_pending" !== QY.triggerStatusNoSideEffects(YY) ? [] : QY.getPendingTriggerConditions(YY).map((YY => `trigger group "${QY.group.name}": ${YY}`))))
          }
          stop() {
            var YY;
            null === (YY = this.Wt) || void 0 === YY || YY.call(this), this.Wt = void 0, this.Gt.forEach((YY => YY.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(YY, QY) {
            const bY = YY.group.conditions.properties;
            return !bY || 0 === bY.length || GB(bY, QY, this._instance.get_property(IH))
          }
          Jt(YY) {
            this.Gt.forEach((YY => YY.stop())), this.Gt = [], this.Qt.clear();
            for (const QY of YY) {
              const YY = new mq(this._instance, QY, ((YY, bY) => {
                this.qt("linked_flag_matched", {
                  flag: YY,
                  variant: bY,
                  group_id: QY.id,
                  group_name: QY.name
                }), this.Bt()
              }));
              this.Gt.push(YY)
            }
          }
        };
      const jB = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        cB = 1e5,
        hB = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        wB = [],
        dB = () => !1,
        gB = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        zB = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        iB = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        uB = "Accommodation AdministrativeArea Country Place State".split(" "),
        OB = {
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
            potentialAction: zB,
            publisher: iB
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
            item: wB
          },
          Offer: {
            seller: iB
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
            manufacturer: iB,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: iB,
            areaServed: uB,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: wB
          }
        },
        WB = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), OB.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), OB.Event],
          [iB, OB.Organization],
          [uB, OB.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), OB.Product]
        ];

      function tB(YY, QY) {
        return qH.call(YY, QY) ? YY[QY] : void 0
      }

      function EB(YY) {
        const QY = typeof YY;
        return CH(YY) || "string" === QY || "number" === QY || "boolean" === QY
      }

      function UB(YY, QY) {
        return QY && function(YY) {
          return fH(YY) && /^(https?:\/\/|\/|\.\.?\/)/i.test(YY.trim())
        }(YY) ? QY(YY.trim()) || void 0 : YY
      }

      function NB(YY, QY) {
        return VH(YY) && YY.every(EB) ? YY.map((YY => UB(YY, QY))).filter((YY => !ZH(YY))) : EB(YY) ? UB(YY, QY) : void 0
      }

      function IB(YY, QY) {
        if ("string" != typeof YY) return;
        const bY = YY.trim(),
          lY = bY.indexOf("#"),
          HY = 0 > lY ? bY : bY.slice(lY + 1);
        if (HY && !(0 > lY && (/^[a-z][a-z\d+.-]*:/i.test(bY) || bY.includes("/") || bY.includes("?")))) try {
          return QY(HY) ? HY : void 0
        } catch (YY) {
          return
        }
      }

      function sB(YY) {
        if (qH.call(OB, YY)) return OB[YY];
        for (const [QY, bY] of WB)
          if (QY.includes(YY)) return bY
      }

      function nB(YY, QY, bY) {
        Object.defineProperty(YY, QY, {
          configurable: !0,
          enumerable: !0,
          value: bY,
          writable: !0
        })
      }

      function MB(YY, QY, bY, lY) {
        if (VH(YY)) {
          const HY = YY.map((YY => MB(YY, QY, bY, lY))).filter((YY => !ZH(YY)));
          return HY.length ? HY : void 0
        }
        return aB(YY, QY, bY, lY) || void 0
      }

      function aB(YY, QY, bY, lY) {
        if (!pH(YY) || ! function(YY) {
            return YY.remainingNodes ? (YY.remainingNodes--, !0) : (YY.exceeded = !0, !1)
          }(bY)) return null;
        const HY = tB(YY, "@type"),
          vY = function(YY) {
            const QY = new Set,
              bY = "string" == typeof YY ? [YY] : VH(YY) ? YY : [],
              lY = [];
            for (const HY of bY) {
              if ("string" != typeof HY) continue;
              const YY = HY.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= YY.length && hB.test(YY) && !QY.has(YY) && (QY.add(YY), lY.push(YY), 20 === lY.length)) break
            }
            return lY
          }(HY),
          qY = vY.filter((YY => !!sB(YY) && (!lY || !lY.length || lY.includes(YY)))),
          BY = {};
        for (const yY of gB) {
          const lY = "@type" === yY ? vY.length ? "string" == typeof HY ? vY[0] : vY : void 0 : "@id" === yY ? IB(tB(YY, yY), QY) : NB(tB(YY, yY), bY.maskUrl);
          ZH(lY) || nB(BY, yY, lY)
        }
        for (const yY of qY) {
          const lY = sB(yY);
          for (const HY of Object.keys(lY)) {
            const vY = tB(YY, HY),
              qY = lY[HY];
            if (!0 === qY) {
              const YY = NB(vY, bY.maskUrl);
              ZH(YY) || nB(BY, HY, YY)
            } else {
              const YY = MB(vY, QY, bY, qY);
              ZH(YY) || nB(BY, HY, YY)
            }
          }
        }
        const VY = MB(tB(YY, "@graph"), QY, bY);
        return ZH(VY) || nB(BY, "@graph", VY), Object.keys(BY).length ? BY : null
      }

      function XB(YY, QY, bY) {
        if (!pH(YY)) return null;
        const HY = tB(YY, "@context");
        if ("string" != typeof HY || !/^https?:\/\/schema\.org\/?$/.test(HY)) return null;
        const vY = aB(YY, QY, bY);
        return vY ? lY({
          "@context": "https://schema.org"
        }, vY) : null
      }

      function TB(YY) {
        var QY;
        return "SCRIPT" === YY.nodeName && "application/ld+json" === (null === (QY = YY.getAttribute("type")) || void 0 === QY ? void 0 : QY.trim().toLowerCase())
      }

      function RB(YY, QY, bY) {
        if ("string" == typeof QY ? YY.classList.contains(QY) : QY && Array.from(YY.classList).some((YY => (QY.lastIndex = 0, QY.test(YY))))) return !0;
        try {
          return !!bY && YY.matches(bY)
        } catch (YY) {
          return !1
        }
      }

      function SB(YY, QY, bY) {
        for (let lY = YY; lY;) {
          if (RB(lY, QY, bY)) return !0;
          const YY = lY.parentNode;
          lY = lY.parentElement || (YY && YY.nodeType === YY.DOCUMENT_FRAGMENT_NODE ? YY.host : null)
        }
        return !1
      }

      function JB(YY) {
        return TB(YY) ? [YY] : YY.nodeType !== YY.ELEMENT_NODE ? [] : Array.from(YY.querySelectorAll("script")).filter(TB)
      }

      function kB(YY) {
        return pH(YY) ? YY.network_timing : YY
      }
      const YV = gH("[SessionRecording]"),
        QV = [1, 2, 3, 4, 5, 6, 7, 12],
        bV = YY => ({
          rrwebMethod: YY,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function lV() {
        var YY;
        return null == HH || null === (YY = HH.__PosthogExtensions__) || void 0 === YY ? void 0 : YY.rrweb
      }

      function HV() {
        var YY;
        return null === (YY = lV()) || void 0 === YY ? void 0 : YY.record
      }

      function vV(YY) {
        try {
          return JSON.stringify(YY)
        } catch (QY) {
          if (QY instanceof RangeError) throw QY;
          return JSON.stringify(YY, jq())
        }
      }

      function qV(YY) {
        return yB(function(YY, QY) {
          void 0 === QY && (QY = {});
          var bY = function() {
              var YY = 4294967295;
              return {
                p(QY) {
                  for (var bY = YY, lY = 0; QY.length > lY; ++lY) bY = BB[255 & bY ^ QY[lY]] ^ bY >>> 8;
                  YY = bY
                },
                d: () => 4294967295 ^ YY
              }
            }(),
            lY = YY.length;
          bY.p(YY);
          var HY, vY, qY, BY, VY = (BY = 10 + ((HY = QY).filename && HY.filename.length + 1 || 0), function(YY, QY, bY, lY, HY, vY) {
              var qY = YY.length,
                BY = new dq(lY + qY + 5 * (1 + Math.floor(qY / 7e3)) + 8),
                VY = BY.subarray(lY, BY.length - 8),
                yY = 0;
              if (!QY || 8 > qY)
                for (var pY = 0; qY >= pY; pY += 65535) {
                  var ZY = pY + 65535;
                  qY > ZY ? yY = HB(VY, yY, YY.subarray(pY, ZY)) : (VY[pY] = vY, yY = HB(VY, yY, YY.subarray(pY, qY)))
                } else {
                  for (var fY = qB[QY - 1], CY = fY >>> 13, oY = 8191 & fY, FY = (1 << bY) - 1, xY = new gq(32768), KY = new gq(FY + 1), eY = Math.ceil(bY / 3), DY = 2 * eY, GY = function(QY) {
                      return (YY[QY] ^ YY[QY + 1] << eY ^ YY[QY + 2] << DY) & FY
                    }, AY = new zq(25e3), LY = new gq(288), mY = new gq(32), PY = 0, rY = 0, jY = (pY = 0, 0), cY = 0, hY = 0; qY > pY; ++pY) {
                    var wY = GY(pY),
                      dY = 32767 & pY,
                      gY = KY[wY];
                    if (xY[dY] = gY, KY[wY] = dY, pY >= cY) {
                      var zY = qY - pY;
                      if ((PY > 7e3 || jY > 24576) && zY > 423) {
                        yY = vB(YY, VY, 0, AY, LY, mY, rY, jY, hY, pY - hY, yY), jY = PY = rY = 0, hY = pY;
                        for (var iY = 0; 286 > iY; ++iY) LY[iY] = 0;
                        for (iY = 0; 30 > iY; ++iY) mY[iY] = 0
                      }
                      var uY = 2,
                        OY = 0,
                        WY = oY,
                        tY = dY - gY & 32767;
                      if (zY > 2 && wY == GY(pY - tY))
                        for (var EY = Math.min(CY, zY) - 1, UY = Math.min(32767, pY), NY = Math.min(258, zY); UY >= tY && --WY && dY != gY;) {
                          if (YY[pY + uY] == YY[pY + uY - tY]) {
                            for (var IY = 0; NY > IY && YY[pY + IY] == YY[pY + IY - tY]; ++IY);
                            if (IY > uY) {
                              if (uY = IY, OY = tY, IY > EY) break;
                              var sY = Math.min(tY, IY - 2),
                                nY = 0;
                              for (iY = 0; sY > iY; ++iY) {
                                var MY = pY - tY + iY + 32768 & 32767,
                                  aY = MY - xY[MY] + 32768 & 32767;
                                aY > nY && (nY = aY, gY = MY)
                              }
                            }
                          }
                          tY += (dY = gY) - (gY = xY[dY]) + 32768 & 32767
                        }
                      if (OY) {
                        AY[jY++] = 268435456 | Eq[uY] << 18 | Uq[OY];
                        var XY = 31 & Eq[uY],
                          TY = 31 & Uq[OY];
                        rY += iq[XY] + uq[TY], ++LY[257 + XY], ++mY[TY], cY = pY + uY, ++PY
                      } else AY[jY++] = YY[pY], ++LY[YY[pY]]
                    }
                  }
                  yY = vB(YY, VY, vY, AY, LY, mY, rY, jY, hY, pY - hY, yY)
                }
              return Sq(BY, 0, lY + Rq(yY) + 8)
            }(vY = YY, null == (qY = QY).level ? 6 : qY.level, null == qY.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(vY.length)))) : 12 + qY.mem, BY, 0, !0)),
            yY = VY.length;
          return function(YY, QY) {
            var bY = QY.filename;
            if (YY[0] = 31, YY[1] = 139, YY[2] = 8, YY[8] = 2 > QY.level ? 4 : 9 == QY.level ? 2 : 0, YY[9] = 3, 0 != QY.mtime && VB(YY, 4, Math.floor(new Date(QY.mtime || Date.now()) / 1e3)), bY) {
              YY[3] = 8;
              for (var lY = 0; bY.length >= lY; ++lY) YY[lY + 10] = bY.charCodeAt(lY)
            }
          }(VY, QY), VB(VY, yY - 8, bY.d()), VB(VY, yY - 4, lY), VY
        }(function(YY) {
          var QY = YY.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(YY);
          for (var bY = new dq(YY.length + (YY.length >>> 1)), lY = 0, HY = function(YY) {
              bY[lY++] = YY
            }, vY = 0; QY > vY; ++vY) {
            if (lY + 5 > bY.length) {
              var qY = new dq(lY + 8 + (QY - vY << 1));
              qY.set(bY), bY = qY
            }
            var BY = YY.charCodeAt(vY);
            128 > BY ? HY(BY) : 2048 > BY ? (HY(192 | BY >>> 6), HY(128 | 63 & BY)) : BY > 55295 && 57344 > BY ? (HY(240 | (BY = 65536 + (1047552 & BY) | 1023 & YY.charCodeAt(++vY)) >>> 18), HY(128 | BY >>> 12 & 63), HY(128 | BY >>> 6 & 63), HY(128 | 63 & BY)) : (HY(224 | BY >>> 12), HY(128 | BY >>> 6 & 63), HY(128 | 63 & BY))
          }
          return Sq(bY, 0, lY)
        }(vV(YY))), !0)
      }

      function BV(YY) {
        return VV.apply(this, arguments)
      }

      function VV() {
        return VV = vY((function*(YY) {
          const QY = yield function(YY) {
            return jH.apply(this, arguments)
          }(vV(YY), CB.DEBUG, {
            rethrow: !0
          });
          return yB(new Uint8Array(yield QY.arrayBuffer()), !0)
        })), VV.apply(this, arguments)
      }
      let yV, pV;
      const ZV = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let fV = !1;

      function CV(YY) {
        var QY;
        return VH(YY) && 0 === YY.length ? (yV = null !== (QY = yV) && void 0 !== QY ? QY : qV([]), yV) : qV(YY)
      }

      function oV(YY) {
        return FV.apply(this, arguments)
      }

      function FV() {
        return (FV = vY((function*(YY) {
          var QY;
          return VH(YY) && 0 === YY.length ? yV || (pV = null !== (QY = pV) && void 0 !== QY ? QY : BV([]).then((YY => (yV = YY, YY))).catch((YY => {
            throw yV = void 0, pV = void 0, YY
          })), pV) : BV(YY)
        }))).apply(this, arguments)
      }

      function xV(YY) {
        return ZV && !fV && function(YY) {
          return 2 === YY.type || 3 === YY.type && (0 === YY.data.source || 8 === YY.data.source)
        }(YY)
      }

      function KV(YY) {
        return {
          event: YY,
          size: hq(YY)
        }
      }

      function eV(YY, QY) {
        return lY(lY({}, YY), {}, {
          data: QY,
          cv: "2024-10"
        })
      }

      function DV(YY, QY) {
        return lY(lY({}, YY), {}, {
          cv: "2024-10",
          data: lY(lY({}, YY.data), QY)
        })
      }

      function GV(YY) {
        try {
          if (2 === YY.type) return KV(eV(YY, qV(YY.data)));
          if (3 === YY.type && 0 === YY.data.source) return KV(DV(YY, {
            texts: CV(YY.data.texts),
            attributes: CV(YY.data.attributes),
            removes: CV(YY.data.removes),
            adds: CV(YY.data.adds)
          }));
          if (3 === YY.type && 8 === YY.data.source) return KV(DV(YY, {
            adds: YY.data.adds ? qV(YY.data.adds) : void 0,
            removes: YY.data.removes ? qV(YY.data.removes) : void 0
          }))
        } catch (YY) {
          YV.warn("could not compress event - will use uncompressed event", YY)
        }
        return {
          event: YY,
          size: cq(YY)
        }
      }

      function AV() {
        return (AV = vY((function*(YY) {
          try {
            if (2 === YY.type) return KV(eV(YY, yield BV(YY.data)));
            if (3 === YY.type && 0 === YY.data.source) {
              const [QY, bY, lY, HY] = yield Promise.all([oV(YY.data.texts), oV(YY.data.attributes), oV(YY.data.removes), oV(YY.data.adds)]);
              return KV(DV(YY, {
                texts: QY,
                attributes: bY,
                removes: lY,
                adds: HY
              }))
            }
            if (3 === YY.type && 8 === YY.data.source) {
              const [QY, bY] = yield Promise.all([YY.data.adds ? BV(YY.data.adds) : void 0, YY.data.removes ? BV(YY.data.removes) : void 0]);
              return KV(DV(YY, {
                adds: QY,
                removes: bY
              }))
            }
          } catch (QY) {
            return (YY => {
              if (!YY || "object" != typeof YY) return !1;
              const QY = "name" in YY ? String(YY.name) : "";
              return (YY => !(!YY || "object" != typeof YY) && "NotReadableError" === ("name" in YY ? String(YY.name) : ""))(YY) || QY === AH
            })(QY) && (fV = !0), YV.warn("could not compress event asynchronously - trying synchronous compression", QY), GV(YY)
          }
          return {
            event: YY,
            size: cq(YY)
          }
        }))).apply(this, arguments)
      }

      function LV(YY, QY) {
        return 5 === YY.type && YY.data.tag === QY
      }

      function mV(YY) {
        return LV(YY, "sessionIdle")
      }

      function PV(YY) {
        return LV(YY, "$session_ending")
      }

      function rV(YY) {
        return LV(YY, "$session_starting")
      }
      var jV = class {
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
          return mB(this._instance.get_property(Uv), this.sessionId)
        }
        get zt() {
          var YY;
          const QY = null === (YY = this.ne) || void 0 === YY ? void 0 : YY.sampleRate;
          return FH(QY) ? QY : null
        }
        get ie() {
          var YY, QY;
          return null !== (YY = null === (QY = this.re) || void 0 === QY ? void 0 : QY.getMinimumDuration(this.sessionId)) && void 0 !== YY ? YY : null
        }
        constructor(YY, QY) {
          this._instance = YY, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (YY, QY, bY) => {
            var lY, HY, vY, qY;
            if (!bY) return;
            if (YY === this.Xt && QY === this.je) return;
            const BY = !bY.noSessionId && (bY.activityTimeout || bY.sessionPastMaximumLength),
              VY = this.Xt,
              yY = this.je;
            var pY;
            if (BY && this.Vt("$session_ending", {
                currentSessionId: VY,
                currentWindowId: yY,
                nextSessionId: YY,
                nextWindowId: QY,
                changeReason: bY,
                lastActivityTimestamp: this.le,
                flushed_size: null === (pY = this.Be) || void 0 === pY ? void 0 : pY.currentTrackedSize(VY)
              }), null === (lY = this._instance.persistence) || void 0 === lY || lY.unregister("$debug_first_full_snapshot_timestamp"), null === (HY = lV()) || void 0 === HY || null === (vY = HY.resetMaxDepthState) || void 0 === vY || vY.call(HY), this.Vt("$session_id_change", {
                sessionId: YY,
                windowId: QY,
                changeReason: bY
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === YY && this.je === QY)) {
              const QY = this.Xt !== YY && !1 !== this.de;
              this.de = "unknown", this.He(QY)
            }
            BY && this.Vt("$session_starting", {
              previousSessionId: VY,
              previousWindowId: yY,
              nextSessionId: YY,
              nextWindowId: QY,
              changeReason: bY,
              lastActivityTimestamp: this.le
            }), null === (qY = this.re) || void 0 === qY || qY.makeSamplingDecisions(YY)
          }, this.Ue = !1, this.We = () => {
            var YY;
            return (null === (YY = this._instance.persistence) || void 0 === YY ? void 0 : YY.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var YY, QY;
            if (0 === this.Rt.data.length) return null;
            const bY = null === (YY = this.Rt.data[0]) || void 0 === YY ? void 0 : YY.timestamp,
              lY = null === (QY = this.Rt.data[this.Rt.data.length - 1]) || void 0 === QY ? void 0 : QY.timestamp;
            return FH(bY) && FH(lY) ? lY - bY : null
          }, this.Ge = () => {
            var YY, QY;
            const bY = this.ie;
            if (!FH(bY)) return !1;
            if (null === (YY = null === (QY = this._instance.config.session_recording) || void 0 === QY ? void 0 : QY.strictMinimumDuration) || void 0 === YY || !YY) {
              const YY = this.Qe;
              return FH(YY) && YY >= 0 && bY > YY
            }
            if (this.We()) return !1;
            const lY = this.Ve();
            return !!CH(lY) || bY > lY || (null === (HY = this._instance.persistence) || void 0 === HY || HY.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var HY
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == QH ? void 0 : QH.visibilityState) && ("visible" === QH.visibilityState && (this.Je = !0), this.Vt("window " + QH.visibilityState, {}))
          }, this.Je = null == QY || QY;
          const {
            sessionId: bY,
            windowId: lY,
            sessionStartTimestamp: HY
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = bY, this.je = lY, this._sessionStartTimestamp = HY, this.et = new Aq(this._instance), this.Y = new Gq(this._instance), this.tt = new Lq(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || YV.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new oB(this._instance)
        }
        setDocumentWasEverVisible(YY) {
          YY && (this.Je = !0)
        }
        get ln() {
          var YY, QY, bY, lY, HY, vY, qY, BY, VY;
          const yY = null === (YY = this.ne) || void 0 === YY ? void 0 : YY.masking,
            pY = {
              maskAllInputs: null === (QY = this._instance.config.session_recording) || void 0 === QY ? void 0 : QY.maskAllInputs,
              maskTextSelector: null === (bY = this._instance.config.session_recording) || void 0 === bY ? void 0 : bY.maskTextSelector,
              blockSelector: null === (lY = this._instance.config.session_recording) || void 0 === lY ? void 0 : lY.blockSelector,
              maskAllElementAttributes: null === (HY = this._instance.config.session_recording) || void 0 === HY ? void 0 : HY.maskAllElementAttributes
            },
            ZY = null !== (vY = null == pY ? void 0 : pY.maskAllInputs) && void 0 !== vY ? vY : null == yY ? void 0 : yY.maskAllInputs,
            fY = null !== (qY = null == pY ? void 0 : pY.maskTextSelector) && void 0 !== qY ? qY : null == yY ? void 0 : yY.maskTextSelector,
            CY = null !== (BY = null == pY ? void 0 : pY.blockSelector) && void 0 !== BY ? BY : null == yY ? void 0 : yY.blockSelector,
            oY = null !== (VY = null == pY ? void 0 : pY.maskAllElementAttributes) && void 0 !== VY ? VY : null == yY ? void 0 : yY.maskAllElementAttributes;
          return ZH(ZY) && ZH(fY) && ZH(CY) && ZH(oY) ? void 0 : {
            maskAllInputs: null == ZY || ZY,
            maskTextSelector: fY,
            blockSelector: CY,
            maskAllElementAttributes: oY
          }
        }
        un() {
          var YY;
          if (this.xe) return;
          const QY = null === (YY = this.ne) || void 0 === YY ? void 0 : YY.masking;
          if (oH(QY)) return;
          const bY = this._instance.config.session_recording,
            lY = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((YY => {
              const lY = null == bY ? void 0 : bY[YY],
                HY = QY[YY];
              return !ZH(lY) && lY !== HY
            }));
          0 !== lY.length && (this.xe = !0, YV.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + lY.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == bY ? void 0 : bY.maskAllInputs,
              maskTextSelector: null == bY ? void 0 : bY.maskTextSelector,
              blockSelector: null == bY ? void 0 : bY.blockSelector,
              maskAllElementAttributes: null == bY ? void 0 : bY.maskAllElementAttributes
            },
            project: QY
          }))
        }
        get cn() {
          var YY;
          return eH(null === (YY = this._instance.config.session_recording.canvasCapture) || void 0 === YY ? void 0 : YY.resolutionScale, .1, 1, gH("canvas recording resolution scale"), 1)
        }
        get dn() {
          var YY, QY, bY, lY, HY, vY, qY;
          const BY = this._instance.config.session_recording.captureCanvas,
            VY = null === (YY = this.ne) || void 0 === YY ? void 0 : YY.canvasRecording,
            yY = null !== (QY = null !== (bY = null == BY ? void 0 : BY.recordCanvas) && void 0 !== bY ? bY : null == VY ? void 0 : VY.enabled) && void 0 !== QY && QY,
            pY = null !== (lY = null !== (HY = null == BY ? void 0 : BY.canvasFps) && void 0 !== HY ? HY : null == VY ? void 0 : VY.fps) && void 0 !== lY ? lY : 4;
          let ZY = null !== (vY = null !== (qY = null == BY ? void 0 : BY.canvasQuality) && void 0 !== qY ? qY : null == VY ? void 0 : VY.quality) && void 0 !== vY ? vY : .4;
          if ("string" == typeof ZY) {
            const YY = parseFloat(ZY);
            ZY = isNaN(YY) ? .4 : YY
          }
          return {
            enabled: yY,
            fps: eH(pY, 0, 12, gH("canvas recording fps"), 4),
            quality: eH(ZY, 0, 1, gH("canvas recording quality"), .4)
          }
        }
        get hn() {
          var YY;
          const QY = !!(null === (YY = this.ne) || void 0 === YY ? void 0 : YY.consoleLogRecordingEnabled),
            bY = this._instance.config.enable_recording_console_log;
          return null != bY ? bY : QY
        }
        get lZ() {
          var YY, QY, bY;
          const lY = null === (YY = this.ne) || void 0 === YY ? void 0 : YY.networkPayloadCapture,
            HY = {
              recordHeaders: null === (QY = this._instance.config.session_recording) || void 0 === QY ? void 0 : QY.recordHeaders,
              recordBody: null === (bY = this._instance.config.session_recording) || void 0 === bY ? void 0 : bY.recordBody
            },
            vY = (null == HY ? void 0 : HY.recordHeaders) || (null == lY ? void 0 : lY.recordHeaders),
            qY = (null == HY ? void 0 : HY.recordBody) || (null == lY ? void 0 : lY.recordBody),
            BY = kB(this._instance.config.capture_performance),
            VY = kB(null == lY ? void 0 : lY.capturePerformance),
            yY = !!(xH(BY) ? BY : VY);
          return vY || qY || yY ? {
            recordHeaders: vY,
            recordBody: qY,
            recordPerformance: yY
          } : void 0
        }
        vn() {
          var YY, QY;
          const bY = [],
            HY = null === (YY = HH.__PosthogExtensions__) || void 0 === YY || null === (YY = YY.rrwebPlugins) || void 0 === YY ? void 0 : YY.getRecordConsolePlugin;
          HY && this.hn && bY.push(HY());
          const vY = null === (QY = HH.__PosthogExtensions__) || void 0 === QY || null === (QY = QY.rrwebPlugins) || void 0 === QY ? void 0 : QY.getRecordNetworkPlugin;
          if (this.lZ && yH(vY))
            if (!uH.includes(bH.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const YY = yH(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              bY.push(vY(lY(lY({}, ((YY, QY, bY) => {
                const HY = {
                    payloadSizeLimitBytes: kH.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...kH.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...QY.payloadHostDenyList || [], ...kH.payloadHostDenyList]
                  },
                  vY = !1 !== YY.session_recording.recordHeaders && QY.recordHeaders,
                  qY = !1 !== YY.session_recording.recordBody && QY.recordBody,
                  BY = !1 !== YY.capture_performance && QY.recordPerformance,
                  VY = (YY => {
                    const QY = JH(YY);
                    return YY => ((null == YY ? void 0 : YY.requestBody) && (YY.requestBody = vv(YY.requestBody, YY.requestHeaders, QY, "Request")), (null == YY ? void 0 : YY.responseBody) && (YY.responseBody = vv(YY.responseBody, YY.responseHeaders, QY, "Response")), YY)
                  })(HY),
                  yY = QY => {
                    return VY(((YY, QY, bY) => {
                      var lY;
                      if (null == bY ? void 0 : bY(YY.name)) return;
                      const HY = OH(YY.name);
                      let vY = 0 === QY.indexOf("http") ? null === (lY = OH(QY)) || void 0 === lY ? void 0 : lY.pathname : QY;
                      "/" === vY && (vY = "");
                      const qY = null == HY ? void 0 : HY.pathname.replace(vY || "", "");
                      return HY && qY && Hv.some((YY => 0 === qY.indexOf(YY))) ? void 0 : YY
                    })((lv((lY = QY).requestHeaders), lv(lY.responseHeaders), lY), YY.api_host, bY));
                    var lY
                  },
                  pY = yH(YY.session_recording.maskNetworkRequestFn);
                return pY && yH(YY.session_recording.maskCapturedNetworkRequestFn) ? dH.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : pY && (YY.session_recording.maskCapturedNetworkRequestFn = QY => {
                  const bY = YY.session_recording.maskNetworkRequestFn({
                    url: QY.name
                  });
                  return !bY && QY.isInitial ? bY : lY(lY({}, QY), {}, {
                    name: null == bY ? void 0 : bY.url
                  })
                }), HY.maskRequestFn = yH(YY.session_recording.maskCapturedNetworkRequestFn) ? QY => {
                  var bY, lY;
                  const HY = yY(QY);
                  if (!HY) return;
                  const vY = HY.isInitial ? {
                      name: "",
                      entryType: HY.entryType,
                      startTime: HY.startTime,
                      duration: HY.duration,
                      endTime: HY.endTime,
                      timeOrigin: HY.timeOrigin,
                      timestamp: HY.timestamp,
                      isInitial: !0
                    } : void 0,
                    qY = null === (bY = (lY = YY.session_recording).maskCapturedNetworkRequestFn) || void 0 === bY ? void 0 : bY.call(lY, HY);
                  return oH(qY) && vY ? (Bv.add(vY), vY) : null != qY ? qY : void 0
                } : YY => function(YY) {
                  if (!ZH(YY)) return YY.requestBody = qv(YY.requestBody, "Request"), YY.responseBody = qv(YY.responseBody, "Response"), YY
                }(yY(YY)), lY(lY(lY({}, kH), HY), {}, {
                  recordHeaders: vY,
                  recordBody: qY,
                  recordPerformance: BY,
                  recordInitialRequests: BY,
                  streamNetworkBody: !0 === YY.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.lZ, YY)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else YV.info("NetworkCapture not started because we are on localhost.");
          return bY
        }
        pn(YY) {
          return this._instance.config.disable_capture_url_hashes ? GH(YY) : YY
        }
        mn(YY) {
          const QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? GH(YY) : this.pn(YY),
            bY = this._instance.config.mask_personal_data_properties ? [...jB, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(YY, QY) {
            if (!YY || !QY || !QY.length) return YY;
            const bY = YY.split("#"),
              lY = bY[1],
              HY = (bY[0] || "").split("?"),
              vY = HY[1],
              qY = HY[0],
              BY = (vY || "").split("&"),
              VY = [];
            for (let pY = 0; BY.length > pY; pY++) {
              const YY = BY[pY].split("=");
              VH(YY) && (QY.includes(YY[0]) ? VY.push(YY[0] + "=<masked>") : VY.push(BY[pY]))
            }
            let yY = qY;
            return null != vY && (yY += "?" + VY.join("&")), null != lY && (yY += "#" + lY), yY
          }(QY, bY))
        }
        gn(YY) {
          const QY = this._instance.config.session_recording;
          if (QY.maskCapturedNetworkRequestFn) {
            var bY;
            const lY = QY.maskCapturedNetworkRequestFn({
              name: YY
            });
            return null !== (bY = null == lY ? void 0 : lY.name) && void 0 !== bY ? bY : null == lY ? void 0 : lY.url
          }
          if (QY.maskNetworkRequestFn) {
            const bY = QY.maskNetworkRequestFn({
              url: YY
            });
            return null == bY ? void 0 : bY.url
          }
          return YY
        }
        yn(YY) {
          try {
            return YY.rrwebMethod(), !0
          } catch (QY) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: YY.enqueuedAt || Date.now(),
              attempt: YY.attempt + 1,
              rrwebMethod: YY.rrwebMethod
            }) : YV.warn("could not emit queued rrweb event.", QY, YY), !1
          }
        }
        Vt(YY, QY) {
          return this.yn(bV((() => HV().addCustomEvent(YY, QY))))
        }
        bn() {
          var YY;
          return this.ae && !0 === (null === (YY = this._instance.config.session_recording) || void 0 === YY ? void 0 : YY.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(YY) {
          if (!this.bn()) return !1;
          try {
            const QY = HV();
            return !!QY && (QY.addCustomEvent("$json_ld", YY), this.bn())
          } catch (YY) {
            return !1
          }
        }
        kn() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var QY;
            return null === (QY = this._n) || void 0 === QY ? void 0 : QY.scan(YY)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !kl) return;
            const YY = new URL(kl.location.href),
              QY = this.mn(YY.origin + YY.pathname + YY.search);
            this.xn !== QY && (this.xn = QY, this.Vt("$url_changed", {
              href: QY
            }))
          } catch (YY) {}
        }
        Cn() {
          if (this.ce.length) {
            const YY = [...this.ce];
            this.ce = [], YY.forEach((YY => {
              Date.now() - YY.enqueuedAt > 2e3 || this.yn(YY)
            }))
          }
        }
        jt() {
          return this.yn(bV((() => HV().takeFullSnapshot())))
        }
        get In() {
          var YY, QY, bY;
          if ((null === (YY = this.re) || void 0 === YY ? void 0 : YY.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var lY;
            const YY = null === (lY = this._instance.config.session_recording) || void 0 === lY ? void 0 : lY.trigger_pending_buffer_interval_millis;
            return FH(YY) && Number.isFinite(YY) && YY >= 1e3 && 36e5 >= YY ? YY : 6e4
          }
          return null !== (QY = null === (bY = this._instance.config.session_recording) || void 0 === bY ? void 0 : bY.full_snapshot_interval_millis) && void 0 !== QY ? QY : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const YY = this.In;
          YY && (this.Tn = setInterval((() => {
            this.jt()
          }), YY))
        }
        Bt(YY) {
          "event" === YY && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var YY;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (YY = this._n) || void 0 === YY || YY.scan(), clearInterval(this.Tn), YV.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var YY;
          this.Y.urlBlocked && (null === (YY = this._n) || void 0 === YY || YY.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), YV.info("recording resumed"))
        }
        $n(YY, QY) {
          var bY;
          if ("event" === YY && this.Rn(), !this.ue && (null === (bY = this.re) || void 0 === bY ? void 0 : bY.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var lY, HY;
              const bY = "url" === YY ? Nv : Iv;
              null === (lY = this._instance.persistence) || void 0 === lY || lY.register({
                [bY]: this.sessionId
              }), null === (HY = this.re) || void 0 === HY || HY.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(YY + "_trigger_matched", {
                ["url" === YY ? "matchedUrl" : "matchedEvent"]: QY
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
          const YY = this._instance.get_property("$session_recording_remote_config");
          if (!YY) return;
          let QY;
          try {
            QY = pH(YY) ? YY : JSON.parse(YY)
          } catch (YY) {
            return void YV.warn("persisted remote config for session recording is invalid and will be ignored", YY)
          }
          if (!this.isStarted && !this.Ue) {
            var bY;
            const lY = null !== (bY = QY.cache_timestamp) && void 0 !== bY ? bY : Date.now();
            if (Date.now() - lY > 36e5) return void YV.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: lY,
              persistedConfig: YY
            })
          }
          return QY
        }
        On(YY, QY, bY) {
          this._instance.get_property(YY) && (QY(), bY())
        }
        start(YY) {
          var QY, bY;
          const lY = this.ne;
          if (!lY) return void YV.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const YY = !1 !== this.de && !this.we;
            this.Ke(YY ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = YY, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: HY,
            windowId: vY,
            sessionStartTimestamp: qY
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = HY, this.je = vY, this._sessionStartTimestamp = qY, this.Ln(), null === (QY = this._instance.persistence) || void 0 === QY || QY.unregister("$debug_first_full_snapshot_timestamp"), (null == lY ? void 0 : lY.endpoint) && (this.oe = null == lY ? void 0 : lY.endpoint), this.re = 2 === (null == lY ? void 0 : lY.version) && (null == lY ? void 0 : lY.triggerGroups) && lY.triggerGroups.length > 0 ? new rB(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new PB(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(lY), null === (bY = this.Wt) || void 0 === bY || bY.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((YY, QY) => this.$n(YY, QY))), this.On(Ov, (() => {
            this.overrideSampling()
          }), (() => {
            var YY;
            return null === (YY = this._instance.persistence) || void 0 === YY ? void 0 : YY.unregister(Ov)
          })), this.On(Wv, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var YY;
            return null === (YY = this._instance.persistence) || void 0 === YY ? void 0 : YY.unregister(Wv)
          })), this.On(Ev, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var YY;
            return null === (YY = this._instance.persistence) || void 0 === YY ? void 0 : YY.unregister(Ev)
          })), this.On(tv, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var YY;
            return null === (YY = this._instance.persistence) || void 0 === YY ? void 0 : YY.unregister(tv)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (iH(kl, "beforeunload", this.Ze), iH(kl, "pagehide", this.en), iH(kl, "offline", this.nn), iH(kl, "online", this.rn), iH(QH, "visibilitychange", this.sn), !this.De && yH(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && yH(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((YY, QY, bY) => {
              var lY;
              null === (lY = this.Ne) || void 0 === lY || lY.call(this), this.Ne = void 0, this.qe(YY, QY, bY)
            }))
          })) : yH(this.Yt.on) || YV.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), oH(this.Le) && (this.Le = this._instance.on("eventCaptured", (YY => {
            try {
              if ("$pageview" === YY.event) {
                const QY = (null == YY ? void 0 : YY.properties.$current_url) ? this.mn(YY.properties.$current_url) : "";
                if (!QY) return;
                this.Vt("$pageview", {
                  href: QY
                })
              }
            } catch (YY) {
              YV.error("Could not add $pageview to rrweb session", YY)
            }
          }))), "active" === this.status && this.qt(YY || "recording_initialized"))
        }
        Fn() {
          var YY, QY, bY, lY, HY, vY;
          null == kl || kl.removeEventListener("beforeunload", this.Ze), null == kl || kl.removeEventListener("pagehide", this.en), null == kl || kl.removeEventListener("offline", this.nn), null == kl || kl.removeEventListener("online", this.rn), null == QH || QH.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (YY = this.Le) || void 0 === YY || YY.call(this), this.Le = void 0, null === (QY = this.Wt) || void 0 === QY || QY.call(this), this.Wt = void 0, null === (bY = this.De) || void 0 === bY || bY.call(this), this.De = void 0, null === (lY = this.Fe) || void 0 === lY || lY.call(this), this.Fe = void 0, null === (HY = this.Ne) || void 0 === HY || HY.call(this), this.Ne = void 0, null === (vY = this.re) || void 0 === vY || vY.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var YY, QY;
          null === (YY = this.Bn) || void 0 === YY || YY.stop(), this.ce = [], null === (QY = this._n) || void 0 === QY || QY.stop(), this._n = void 0, this.ae = !1;
          try {
            var bY;
            null === (bY = this.se) || void 0 === bY || bY.call(this)
          } catch (YY) {
            YV.warn("could not stop rrweb", YY)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const YY = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            YY === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), YV.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), YV.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), YV.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(YY) {
          this.Ue = !0, this.le = Date.now();
          try {
            var QY, bY;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (QY = lV()) || void 0 === QY || null === (bY = QY.resetSnapshotCostState) || void 0 === bY || bY.call(QY), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(YY ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(YY) {
          let {
            preserveLogDedup: QY = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !ZH(YY), this.Hn = YY, ZH(YY)) return void(QY || (this.Vn = void 0));
          if (this.Ue) return;
          const bY = `${this.sessionId}:${YY}`;
          bY !== this.Vn && (this.Vn = bY, YV.info(`holding buffer: ${YY}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: YY = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, YY && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), YV.info("discarded")
        }
        Qn(YY, QY, bY, lY, HY) {
          if (-1 === bY) return this.me += 1, void YV.warn("could not stringify event - dropping it to keep the rest of the recording");
          const vY = {
            $snapshot_bytes: bY,
            $snapshot_data: QY,
            $session_id: lY,
            $window_id: HY
          };
          "disabled" !== this.status ? (this.Zn(YY, lY), this.Jn(vY)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (YY) {
            this.Se || (this.Se = !0, YV.error("could not track full snapshot cost", YY))
          }
        }
        Xn() {
          var YY, QY;
          const bY = null === (YY = lV()) || void 0 === YY || null === (QY = YY.getLastSnapshotCost) || void 0 === QY ? void 0 : QY.call(YY);
          bY && bY !== this.Wn && (this.Wn = bY, 500 > bY.durationMs || YV.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(bY.durationMs),
            stylesheetMs: Math.round(bY.stylesheetMs),
            nodeCount: bY.nodeCount,
            cssRuleCount: bY.cssRuleCount,
            nonDeferrableCssRuleCount: bY.nonDeferrableCssRuleCount,
            deferredStylesheetCount: bY.deferredStylesheetCount
          }))
        }
        Zn(YY, QY) {
          2 !== YY.type ? 3 === YY.type && (ZH(this.Te) || this.Te === QY || this.Re === QY || (this.Re = QY, YV.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: QY
          }), this.jt())) : this.Te = QY
        }
        Yn(YY) {
          YY.counted && YY.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), YY.counted = !1, this.Ae = this.Ae.filter((QY => QY !== YY))
        }
        ti(YY, QY, bY) {
          YY.processed || YY.generation !== this.Oe || (YY.processed = !0, this.Qn(YY.event, QY, bY, YY.targetSessionId, YY.targetWindowId))
        }
        ei(YY) {
          try {
            let QY, bY = YY.event;
            if (YY.compressionEnabled) try {
              ({
                event: bY,
                size: QY
              } = GV(YY.event))
            } catch (YY) {
              YV.warn("could not process queued compression event - will use uncompressed event", YY)
            }
            ZH(QY) && (QY = cq(YY.event));
            try {
              this.ti(YY, bY, QY)
            } catch (YY) {
              YV.warn("could not capture queued compression event", YY)
            }
          } finally {
            this.Yn(YY)
          }
        }
        Xe() {
          [...this.Ae].forEach((YY => {
            try {
              this.ei(YY)
            } catch (YY) {
              YV.warn("could not drain queued compression event", YY)
            }
          }))
        }
        ni(YY, QY, bY, lY) {
          var HY = this;
          const qY = {
            event: YY,
            compressionEnabled: QY,
            targetSessionId: bY,
            targetWindowId: lY,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(qY), this.$e += 1;
          const BY = (VY = vY((function*() {
            try {
              if (qY.processed) return;
              let bY, lY;
              try {
                const HY = QY ? xV(YY) ? yield function(YY) {
                  return AV.apply(this, arguments)
                }(YY): GV(YY): {
                  event: YY,
                  size: cq(YY)
                };
                bY = HY.event, lY = HY.size
              } catch (QY) {
                YV.warn("could not process queued compression event - will use uncompressed event", QY), bY = YY, lY = cq(YY)
              }
              HY.ti(qY, bY, lY)
            } finally {
              HY.Yn(qY)
            }
          })), function() {
            return VY.apply(this, arguments)
          });
          var VY;
          this.jn = this.jn ? this.jn.catch((() => {})).then(BY) : BY()
        }
        onRRwebEmit(YY) {
          var QY, bY, lY, HY, vY, qY, BY, VY, yY, pY, ZY, fY;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !YY || !pH(YY)) return;
          if (4 === YY.type) {
            const QY = this.mn(YY.data.href);
            if (this.xn = QY, !QY) return;
            YY.data.href = QY
          } else this.Sn();
          if (null === (QY = this.re) || void 0 === QY || QY.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((YY, QY) => this.$n(YY, QY))), this.Y.urlBlocked && (5 !== (pY = YY).type || "recording paused" !== pY.data.tag)) return;
          2 === YY.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (ZY = this.Bn) || void 0 === ZY || ZY.reset(), null === (fY = this._instance.persistence) || void 0 === fY || fY.register_once({
            $debug_first_full_snapshot_timestamp: YY.timestamp
          }, void 0));
          const CY = 2 === YY.type && (null === (bY = this.re) || void 0 === bY ? void 0 : bY.hasPendingTriggers(this.sessionId));
          CY && this.ii();
          const oY = this.Bn ? this.Bn.throttleMutations(YY) : YY;
          if (!oY) return void(!0 === this.de && this.he++);
          const FY = function(YY) {
              const QY = YY;
              if (QY && pH(QY) && 6 === QY.type && pH(QY.data) && "rrweb/console@1" === QY.data.plugin) {
                QY.data.payload.payload.length > 10 && (QY.data.payload.payload = QY.data.payload.payload.slice(0, 10), QY.data.payload.payload.push("...[truncated]"));
                const bY = [];
                for (let YY = 0; QY.data.payload.payload.length > YY; YY++) bY.push(QY.data.payload.payload[YY] && QY.data.payload.payload[YY].length > 2e3 ? QY.data.payload.payload[YY].slice(0, 2e3) + "...[truncated]" : QY.data.payload.payload[YY]);
                return QY.data.payload.payload = bY, YY
              }
              return YY
            }(oY),
            xY = function(YY) {
              return PV(YY) ? YY.data.payload : null
            }(FY),
            KY = function(YY) {
              return rV(YY) ? YY.data.payload : null
            }(FY),
            eY = function(YY) {
              return mV(YY) ? YY.data.payload : null
            }(FY);
          xY || KY ? (null == xY ? void 0 : xY.lastActivityTimestamp) && (FY.timestamp = xY.lastActivityTimestamp) : (null == eY ? void 0 : eY.sessionId) || this.ri(FY);
          const DY = null !== (lY = null !== (HY = null !== (vY = null == xY ? void 0 : xY.currentSessionId) && void 0 !== vY ? vY : null == KY ? void 0 : KY.nextSessionId) && void 0 !== HY ? HY : null == eY ? void 0 : eY.sessionId) && void 0 !== lY ? lY : this.Xt,
            GY = null !== (qY = null !== (BY = null !== (VY = null == xY ? void 0 : xY.currentWindowId) && void 0 !== VY ? VY : null == KY ? void 0 : KY.nextWindowId) && void 0 !== BY ? BY : null == eY ? void 0 : eY.windowId) && void 0 !== qY ? qY : this.je;
          if (!0 === this.de && ! function(YY) {
              return mV(YY) || PV(YY) || rV(YY)
            }(FY)) return void(function(YY) {
            return 2 === YY.type || 4 === YY.type || 3 === YY.type && 9 !== YY.data.source
          }(FY) && this.he++);
          2 === FY.type && (this.he = 0), eY && (FY.timestamp = eY.lastActivityTimestamp + eY.threshold);
          const AY = this.ae;
          this.ae = !0, CY ? this.kn(!0) : AY || this.kn();
          const LY = null === (yY = this._instance.config.session_recording.compress_events) || void 0 === yY || yY;
          if (5 === FY.type && "$json_ld" === FY.data.tag) {
            let QY;
            try {
              QY = kl ? this.mn(kl.location.href) : void 0
            } catch (YY) {}
            FY.data.href = QY
          }
          if (this.$e > 0 || LY && xV(FY)) return void this.ni(FY, LY, DY, GY);
          const {
            event: mY,
            size: PY
          } = LY ? GV(FY) : {
            event: FY,
            size: cq(FY)
          };
          this.Qn(FY, mY, PY, DY, GY)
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
          }) : lq
        }
        log(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var bY;
          null === (bY = this._instance.sessionRecording) || void 0 === bY || bY.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: QY,
                trace: [],
                payload: [JSON.stringify(YY)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var YY;
          null === (YY = this._instance.persistence) || void 0 === YY || YY.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(YY) {
          this.$n(YY), this.Rn()
        }
        oi() {
          try {
            var YY;
            const QY = null == kl || null === (YY = kl.location) || void 0 === YY ? void 0 : YY.href;
            if (!QY) return;
            const bY = this.mn(QY);
            if (!bY) return;
            return new URL(bY).hostname || void 0
          } catch (YY) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((YY => 5 === (null == YY ? void 0 : YY.type) && !PV(YY) && !rV(YY)))
        }
        li() {
          var YY, QY;
          return null !== (YY = null === (QY = this.re) || void 0 === QY ? void 0 : QY.getPendingTriggerConditions(this.sessionId)) && void 0 !== YY ? YY : []
        }
        ui(YY) {
          if ("buffering" !== YY) return ZH(this.ci) || this._instance.register_for_session({
            [Rv]: []
          }), void(this.ci = void 0);
          const QY = this.li();
          if (0 === QY.length) return ZH(this.ci) || this._instance.register_for_session({
            [Rv]: []
          }), void(this.ci = void 0);
          const bY = QY.join(", "),
            lY = `${this.sessionId}:${bY}`;
          lY !== this.ci && (this.ci = lY, this._instance.register_for_session({
            [Rv]: QY
          }), YV.info(`buffering: ${bY}`))
        }
        di() {
          var YY;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (YY = this._instance.persistence) || void 0 === YY ? void 0 : YY.hi) && fB.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, fB.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const YY = fB.Dt(this.an);
          fB.Pt(this.an), pH(YY) && VH(YY.data) && 0 !== YY.data.length && VH(YY.sizes) && YY.sizes.length === YY.data.length && FH(YY.size) && YY.sessionId === this.Xt && YY.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = YY))
        }
        Ye() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var QY;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (YY && this.fi(), this.Rt);
          const bY = this.Rt;
          null === (QY = this.re) || void 0 === QY || QY.ensureSamplingDecision(this.sessionId);
          const HY = this.Ge(),
            vY = this.status;
          if (this.ui(vY), "buffering" === vY || "paused" === vY || "disabled" === vY || HY) return !YY || "active" !== vY && "sampled" !== vY || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== bY) return this.Rt;
          if (bY.data.length > 0) {
            var qY;
            const YY = this.oi();
            wq(bY).forEach((QY => {
              try {
                var bY;
                null === (bY = this.Be) || void 0 === bY || bY.trackSize(QY.sessionId, QY.size), this.mi(lY(lY(lY(lY({
                  $snapshot_bytes: QY.size,
                  $snapshot_data: QY.data,
                  $session_id: QY.sessionId,
                  $window_id: QY.windowId,
                  $lib: CB.LIB_NAME,
                  $lib_version: CB.LIB_VERSION,
                  $snapshot_host: YY
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (YY) {
                YV.warn("could not capture snapshot chunk - skipping it", YY)
              }
            })), ZH(this.pi) || (fB.Pt(this.an), this.pi = void 0), null === (qY = this.re) || void 0 === qY || qY.onFlushComplete()
          }
          return this.tn()
        }
        Jn(YY) {
          var QY;
          const bY = 2 + ((null === (QY = this.Rt) || void 0 === QY ? void 0 : QY.data.length) || 0),
            lY = YY.$session_id,
            HY = this.Rt.sessionId !== lY;
          if (HY || !0 !== this.de && !this.ge && this.Rt.size + YY.$snapshot_bytes + bY > 943718.4) {
            const QY = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== QY) return;
            HY && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = lY, this.Rt.windowId = YY.$window_id
          }
          this.ge && (this.be || this.Rt.size + YY.$snapshot_bytes + bY > 943718.4) ? this.be = !0 : (this.Rt.size += YY.$snapshot_bytes, this.Rt.data.push(YY.$snapshot_data), this.Rt.sizes.push(YY.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(YY) {
          this._instance.capture("$snapshot", YY, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var YY, QY;
          const bY = null === (YY = this.Rt) || void 0 === YY ? void 0 : YY.data[(null === (QY = this.Rt) || void 0 === QY ? void 0 : QY.data.length) - 1];
          return bY ? bY.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let YY = -1;
          for (let QY = this.Rt.data.length - 1; QY >= 0; QY--)
            if (4 === this.Rt.data[QY].type) {
              YY = QY;
              break
            } return 0 > YY ? this.tn() : (this.Rt.data = this.Rt.data.slice(YY), this.Rt.sizes = this.Rt.sizes.slice(YY), this.Rt.size = this.Rt.sizes.reduce(((YY, QY) => YY + QY), 0), this.Rt)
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
        qt(YY, QY) {
          this._instance.register_for_session({
            [bq]: YY
          }), YV.info(YY.replace("_", " "), QY), "session_id_changed" !== YY && this.Vt("$recording_started", lY({
            reason: YY
          }, QY))
        }
        gi(YY) {
          var QY;
          return 3 === YY.type && -1 !== QV.indexOf(null === (QY = YY.data) || void 0 === QY ? void 0 : QY.source)
        }
        ri(YY) {
          const QY = this.gi(YY);
          QY || !0 === this.de || YY.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: YY.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: bY,
            sessionId: lY
          } = this.Yt.checkAndGetSessionAndWindowId(!QY, YY.timestamp);
          let HY = !1;
          if (QY && (this.le = YY.timestamp, this.de)) {
            const QY = "unknown" === this.de;
            this.de = !1, QY || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: YY.type
            }), HY = !0)
          }
          const vY = this.Xt !== lY,
            qY = this.je !== bY;
          if (this.je = bY, this.Xt = lY, vY || qY) {
            const YY = vY && !1 !== this.de;
            YY && (this.de = "unknown"), this.He(YY)
          } else if (QY && this.Rn(), HY) {
            var BY;
            const YY = ["sampled", "active"].includes(this.status) || (null === (BY = this.re) || void 0 === BY ? void 0 : BY.hasPendingTriggers(this.sessionId));
            this.he > 0 && YY && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var YY;
          null === (YY = this.re) || void 0 === YY || YY.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var YY;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (YY = this.Be) || void 0 === YY ? void 0 : YY.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [Yq]: this.yi,
            [Qq]: this._e
          }
        }
        get yi() {
          var YY, QY, bY;
          return !!this.se && (null === (YY = null === (QY = HV()) || void 0 === QY || null === (bY = QY.isRecording) || void 0 === bY ? void 0 : bY.call(QY)) || void 0 === YY || YY)
        }
        Dn() {
          var YY;
          if (this.se) return;
          this._e = !0;
          const QY = {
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
            bY = this._instance.config.session_recording;
          for (const [pY, ZY] of Object.entries(bY || {}))
            if (pY in QY)
              if ("maskInputOptions" === pY) QY.maskInputOptions = lY({
                password: !0
              }, ZY);
              else if ("sampling" === pY) {
            const YY = null != ZY ? ZY : {},
              bY = {};
            ZH(YY.mousemove) || (bY.mousemove = YY.mousemove), ZH(YY.mouseInteraction) || (bY.mouseInteraction = YY.mouseInteraction), QY.sampling = bY
          } else QY[pY] = ZY;
          var HY, vY, qY, BY;
          !0 === (null == bY ? void 0 : bY.captureJsonLd) && !0 !== QY.slimDOMOptions && "all" !== QY.slimDOMOptions && (QY.slimDOMOptions = lY(lY({}, QY.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (QY.recordCanvas = !0, QY.sampling = lY(lY({}, QY.sampling), {}, {
            canvas: this.dn.fps
          }), QY.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, QY.canvasResolutionScale = this.cn, QY.canvasMasking = {
            configured: () => {
              var YY;
              return yH(null === (YY = this._instance.config.session_recording) || void 0 === YY || null === (YY = YY.canvasCapture) || void 0 === YY ? void 0 : YY.maskRegionsFn)
            },
            regionsFn: YY => {
              var QY;
              const bY = null === (QY = this._instance.config.session_recording) || void 0 === QY || null === (QY = QY.canvasCapture) || void 0 === QY ? void 0 : QY.maskRegionsFn;
              if (yH(bY)) try {
                var lY;
                return null !== (lY = bY(YY)) && void 0 !== lY ? lY : null
              } catch (YY) {
                return this.Ie || (this.Ie = !0, YV.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", YY)), null
              }
            }
          }), this.ln && (QY.maskAllInputs = null === (HY = this.ln.maskAllInputs) || void 0 === HY || HY, QY.maskTextSelector = null !== (vY = this.ln.maskTextSelector) && void 0 !== vY ? vY : void 0, QY.blockSelector = null !== (qY = this.ln.blockSelector) && void 0 !== qY ? qY : void 0, QY.maskAllElementAttributes = null !== (BY = this.ln.maskAllElementAttributes) && void 0 !== BY && BY), QY.maskAllElementAttributes && QY.maskAttributeFn && (QY.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, YV.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const VY = HV();
          if (!VY) return void YV.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (YY = this.Bn) && void 0 !== YY ? YY : new pB(VY, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (YY, QY) => {
              const bY = `Too many mutations on node '${YY}'. Rate limiting. This could be due to SVG animations or something similar`;
              YV.info(bY, {
                node: QY
              }), this.log("[SessionRecording] " + bY, "warn")
            },
            onDroppedAttributeMutations: YY => this.fe += YY,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: YY => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += YY
            },
            requestFullSnapshot: () => this.jt()
          });
          const yY = this.vn();
          if (this.se = VY(lY(lY({
              emit: YY => {
                this.onRRwebEmit(YY)
              },
              plugins: yY,
              errorHandler: (YY, QY) => "rrweb" === QY && (this.Me || (this.Me = !0, YV.error("rrweb internal error - recording will continue but may be incomplete", YY)), !0)
            }, QY), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void YV.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == bY ? void 0 : bY.captureJsonLd) && QH && (null == kl ? void 0 : kl.MutationObserver) && !this._n && (this._n = function(YY, QY, bY) {
            const lY = new WeakMap,
              HY = bY.getCaptureState || (() => !0);
            let vY = cB;
            const qY = function(YY, QY) {
                const bY = QY.attributeFilter;
                return QY.maskAllElementAttributes || QY.maskAttributeFn || (null == bY ? void 0 : bY.length) && !bY.includes("id") ? dB : bY => {
                  const lY = YY.getElementById(bY);
                  return !!lY && "SCRIPT" !== lY.nodeName && (!QY.isRecordedElement || QY.isRecordedElement(lY)) && !SB(lY, QY.blockClass, QY.blockSelector)
                }
              }(YY, bY),
              BY = QY => {
                try {
                  const BY = HY();
                  if (!vY || !1 === BY || !QY.isConnected || QY.ownerDocument !== YY || function(YY, QY) {
                      return SB(YY, QY.blockClass, QY.blockSelector) || SB(YY, QY.maskTextClass, QY.maskTextSelector)
                    }(QY, bY)) return;
                  const VY = function(YY) {
                    let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dB,
                      bY = arguments.length > 2 ? arguments[2] : void 0;
                    if (!YY || YY.length > cB) return null;
                    try {
                      const lY = JSON.parse(YY),
                        HY = {
                          maskUrl: bY,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        vY = VH(lY) ? lY.map((YY => XB(YY, QY, HY))) : XB(lY, QY, HY);
                      if (HY.exceeded || CH(vY) || VH(vY) && (!vY.length || vY.some(CH))) return null;
                      const qY = JSON.stringify(vY);
                      return qY.length > 2e4 ? null : [vY, qY]
                    } catch (YY) {
                      return null
                    }
                  }(QY.text, qY, bY.maskUrl);
                  if (!VY) return void lY.delete(QY);
                  const [yY, pY] = VY;
                  if (CH(BY)) return void lY.set(QY, pY);
                  if (lY.get(QY) !== pY) {
                    if (pY.length > vY) return void(vY = 0);
                    bY.emit(yY) && (lY.set(QY, pY), vY -= pY.length)
                  }
                } catch (YY) {
                  return
                }
              };
            try {
              const bY = new QY((YY => {
                try {
                  if (!vY || !1 === HY()) return;
                  const QY = YY => {
                    for (const QY of JB(YY)) BY(QY)
                  };
                  for (const bY of YY)
                    if ("childList" === bY.type) TB(bY.target) && BY(bY.target), bY.addedNodes.forEach(QY);
                    else if ("characterData" === bY.type) {
                    const YY = bY.target.parentNode;
                    YY && TB(YY) && BY(YY)
                  } else "attributes" === bY.type && TB(bY.target) && BY(bY.target)
                } catch (YY) {
                  return
                }
              }));
              return bY.observe(YY, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let QY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  vY && !1 !== HY() && JB(YY.documentElement).forEach((YY => {
                    QY && lY.delete(YY), BY(YY)
                  }))
                },
                stop: () => bY.disconnect()
              }
            } catch (YY) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(QH, kl.MutationObserver, {
            maskUrl: YY => this.mn(YY),
            attributeFilter: QY.attributeFilter,
            blockClass: QY.blockClass,
            blockSelector: QY.blockSelector,
            isRecordedElement: YY => VY.mirror.getId(YY) > 0,
            maskAllElementAttributes: QY.maskAllElementAttributes,
            maskAttributeFn: QY.maskAttributeFn,
            maskTextClass: QY.maskTextClass,
            maskTextSelector: QY.maskTextSelector,
            getCaptureState: () => {
              var YY;
              return !0 !== (null === (YY = this._instance.config.session_recording) || void 0 === YY ? void 0 : YY.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: YY => this.wn(YY)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = xH(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: QY,
            activePlugins: yY.map((YY => null == YY ? void 0 : YY.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(YY, QY) {
          return this.Vt(YY, QY)
        }
      };
      HH.__PosthogExtensions__ = HH.__PosthogExtensions__ || {}, HH.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: YY => ({
          name: "rrweb/console@1",
          observer: Jl,
          options: YY
        }),
        getRecordNetworkPlugin: YY => ({
          name: "rrweb/network@1",
          observer: uv,
          options: YY
        })
      }, HH.__PosthogExtensions__.rrweb = {
        record: ul,
        version: "v2",
        wasMaxDepthReached: () => Qb,
        resetMaxDepthState() {
          Qb = !1, Yb = !1
        },
        getLastSnapshotCost: () => EY,
        getMutationCost: () => lY({}, nY),
        getDeferredStylesheetStats: () => lY({}, MY),
        getDiscardedDurationSamples: () => dY,
        getObserverInitFailures: () => Tb.size ? Array.from(Tb) : void 0,
        resetSnapshotCostState() {
          uY = 0, OY = 0, WY = 0, wY = 0, dY = 0, tY = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, EY = null, UY = null, NY = [], IY = 0, sY = 0, nY = {
            slowestBatchMs: 0
          }, MY = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, HH.__PosthogExtensions__.initSessionRecording = (YY, QY) => new jV(YY, QY)
    }()
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);