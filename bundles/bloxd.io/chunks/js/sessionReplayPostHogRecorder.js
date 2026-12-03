export const id = 69;
export const ids = [69];
export const modules = {
  43326: () => {
    ! function() {
      function UU(uU) {
        return (UU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
          return typeof UU
        } : function(UU) {
          return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
        })(uU)
      }

      function uU(uU, FU, tU) {
        return (FU = function(uU) {
          var FU = function(uU) {
            if ("object" != UU(uU) || !uU) return uU;
            var FU = uU[Symbol.toPrimitive];
            if (void 0 !== FU) {
              var tU = FU.call(uU, "string");
              if ("object" != UU(tU)) return tU;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(uU)
          }(uU);
          return "symbol" == UU(FU) ? FU : FU + ""
        }(FU)) in uU ? Object.defineProperty(uU, FU, {
          value: tU,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : uU[FU] = tU, uU
      }

      function FU(UU, uU) {
        var FU = Object.keys(UU);
        if (Object.getOwnPropertySymbols) {
          var tU = Object.getOwnPropertySymbols(UU);
          uU && (tU = tU.filter((function(uU) {
            return Object.getOwnPropertyDescriptor(UU, uU).enumerable
          }))), FU.push.apply(FU, tU)
        }
        return FU
      }

      function tU(UU) {
        for (var tU = 1; arguments.length > tU; tU++) {
          var aU = null != arguments[tU] ? arguments[tU] : {};
          tU % 2 ? FU(Object(aU), !0).forEach((function(FU) {
            uU(UU, FU, aU[FU])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : FU(Object(aU)).forEach((function(uU) {
            Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(aU, uU))
          }))
        }
        return UU
      }

      function aU(UU, uU, FU, tU, aU, gU, pU) {
        try {
          var nU = UU[gU](pU),
            NU = nU.value
        } catch (UU) {
          return void FU(UU)
        }
        nU.done ? uU(NU) : Promise.resolve(NU).then(tU, aU)
      }

      function gU(UU) {
        return function() {
          var uU = this,
            FU = arguments;
          return new Promise((function(tU, gU) {
            var pU = UU.apply(uU, FU);

            function nU(UU) {
              aU(pU, tU, gU, nU, NU, "next", UU)
            }

            function NU(UU) {
              aU(pU, tU, gU, nU, NU, "throw", UU)
            }
            nU(void 0)
          }))
        }
      }
      const pU = ["type"];
      var nU = function(UU) {
          return UU[UU.DomContentLoaded = 0] = "DomContentLoaded", UU[UU.Load = 1] = "Load", UU[UU.FullSnapshot = 2] = "FullSnapshot", UU[UU.IncrementalSnapshot = 3] = "IncrementalSnapshot", UU[UU.Meta = 4] = "Meta", UU[UU.Custom = 5] = "Custom", UU[UU.Plugin = 6] = "Plugin", UU
        }({}),
        NU = function(UU) {
          return UU[UU.Mutation = 0] = "Mutation", UU[UU.MouseMove = 1] = "MouseMove", UU[UU.MouseInteraction = 2] = "MouseInteraction", UU[UU.Scroll = 3] = "Scroll", UU[UU.ViewportResize = 4] = "ViewportResize", UU[UU.Input = 5] = "Input", UU[UU.TouchMove = 6] = "TouchMove", UU[UU.MediaInteraction = 7] = "MediaInteraction", UU[UU.StyleSheetRule = 8] = "StyleSheetRule", UU[UU.CanvasMutation = 9] = "CanvasMutation", UU[UU.Font = 10] = "Font", UU[UU.Log = 11] = "Log", UU[UU.Drag = 12] = "Drag", UU[UU.StyleDeclaration = 13] = "StyleDeclaration", UU[UU.Selection = 14] = "Selection", UU[UU.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", UU[UU.CustomElement = 16] = "CustomElement", UU
        }({}),
        dU = function(UU) {
          return UU[UU.MouseUp = 0] = "MouseUp", UU[UU.MouseDown = 1] = "MouseDown", UU[UU.Click = 2] = "Click", UU[UU.ContextMenu = 3] = "ContextMenu", UU[UU.DblClick = 4] = "DblClick", UU[UU.Focus = 5] = "Focus", UU[UU.Blur = 6] = "Blur", UU[UU.TouchStart = 7] = "TouchStart", UU[UU.TouchMove_Departed = 8] = "TouchMove_Departed", UU[UU.TouchEnd = 9] = "TouchEnd", UU[UU.TouchCancel = 10] = "TouchCancel", UU
        }({}),
        AU = function(UU) {
          return UU[UU.Mouse = 0] = "Mouse", UU[UU.Pen = 1] = "Pen", UU[UU.Touch = 2] = "Touch", UU
        }({}),
        oU = function(UU) {
          return UU[UU["2D"] = 0] = "2D", UU[UU.WebGL = 1] = "WebGL", UU[UU.WebGL2 = 2] = "WebGL2", UU
        }({}),
        WU = function(UU) {
          return UU[UU.Play = 0] = "Play", UU[UU.Pause = 1] = "Pause", UU[UU.Seeked = 2] = "Seeked", UU[UU.VolumeChange = 3] = "VolumeChange", UU[UU.RateChange = 4] = "RateChange", UU
        }({}),
        KU = function(UU) {
          return UU[UU.Document = 0] = "Document", UU[UU.DocumentType = 1] = "DocumentType", UU[UU.Element = 2] = "Element", UU[UU.Text = 3] = "Text", UU[UU.CDATA = 4] = "CDATA", UU[UU.Comment = 5] = "Comment", UU
        }({});

      function xU(UU, uU) {
        return -1 !== UU.indexOf(uU)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var LU = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${LU.source}`, "i"), new RegExp(LU.source, "gi"), "0".repeat(32), "0".repeat(16);
      var eU = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        bU = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        qU = {};

      function CU(UU) {
        if (qU[UU]) return qU[UU];
        const uU = function(UU) {
            var uU, FU;
            const tU = null === (uU = globalThis) || void 0 === uU || null === (uU = uU.Zone) || void 0 === uU || null === (FU = uU.__symbol__) || void 0 === FU ? void 0 : FU.call(uU, UU);
            return tU && globalThis[tU] ? globalThis[tU] : void 0
          }(UU) || globalThis[UU],
          FU = uU.prototype,
          tU = UU in eU ? eU[UU] : void 0,
          aU = Boolean(tU && tU.every((UU => {
            var uU;
            return Boolean(null === (uU = Object.getOwnPropertyDescriptor(FU, UU)) || void 0 === uU || null === (uU = uU.get) || void 0 === uU ? void 0 : uU.toString().includes("[native code]"))
          }))),
          gU = UU in bU ? bU[UU] : void 0,
          pU = Boolean(gU && gU.every((UU => {
            var uU;
            return "function" == typeof FU[UU] && (null === (uU = FU[UU]) || void 0 === uU ? void 0 : uU.toString().includes("[native code]"))
          })));
        if (aU && pU) return qU[UU] = uU.prototype, uU.prototype;
        const nU = document.createElement("iframe");
        nU.style.display = "none";
        let NU = !1;
        try {
          document.body.appendChild(nU);
          const tU = nU.contentWindow;
          if (!tU) return uU.prototype;
          const aU = tU[UU].prototype;
          return aU ? (xU(dU = navigator.userAgent, "AppleWebKit") && !xU(dU, "Chrome") && (nU.classList.add("rr-block", "ph-no-capture"), nU.setAttribute("__rrwebUntaintedPrototype", UU), NU = !0), qU[UU] = aU) : FU
        } catch (UU) {
          return FU
        } finally {
          !NU && nU.parentNode && document.body.removeChild(nU)
        }
        var dU
      }
      var vU = Object.create(null);

      function iU(UU, uU, FU) {
        var tU;
        const aU = vU[UU],
          gU = aU[FU];
        if (gU) return gU.call(uU);
        const pU = CU(UU),
          nU = null === (tU = Object.getOwnPropertyDescriptor(pU, FU)) || void 0 === tU ? void 0 : tU.get;
        return nU ? (aU[FU] = nU, nU.call(uU)) : uU[FU]
      }
      vU.Node = Object.create(null), vU.ShadowRoot = Object.create(null), vU.MutationObserver = Object.create(null), vU.Element = Object.create(null);
      var sU, GU = {};

      function PU(UU, uU, FU) {
        const tU = `${UU}.${String(FU)}`;
        if (GU[tU]) return GU[tU].bind(uU);
        const aU = CU(UU)[FU];
        return "function" != typeof aU ? uU[FU] : (GU[tU] = aU, aU.bind(uU))
      }

      function hU() {
        return CU("MutationObserver").constructor
      }

      function EU(UU, uU, FU) {
        try {
          if (!(uU in UU)) return () => {};
          const tU = UU[uU],
            aU = {
              next: tU
            },
            gU = FU((function() {
              for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
              return aU.next.apply(this, uU)
            }));
          return "function" == typeof gU && (gU.prototype = gU.prototype || {}, Object.defineProperties(gU, {
            __rrweb_original__: {
              enumerable: !1,
              value: tU
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: aU
            }
          })), UU[uU] = gU, () => {
            if (UU[uU] === gU) return void(UU[uU] = aU.next);
            const FU = UU => {
              var uU;
              return "function" == typeof UU ? null !== (uU = UU.__rrweb_layer__) && void 0 !== uU ? uU : UU.__posthog_layer__ : void 0
            };
            let tU = UU[uU],
              pU = FU(tU);
            for (; pU;) {
              if (pU.next === gU) return void(pU.next = aU.next);
              tU = pU.next, pU = FU(tU)
            }
          }
        } catch (UU) {
          return () => {}
        }
      }
      var yU = {
        childNodes: UU => iU("Node", UU, "childNodes"),
        parentNode: UU => iU("Node", UU, "parentNode"),
        parentElement: UU => iU("Node", UU, "parentElement"),
        textContent: UU => iU("Node", UU, "textContent"),
        isConnected(UU) {
          if (void 0 === sU) {
            var uU;
            const UU = null === (uU = Object.getOwnPropertyDescriptor(CU("Node"), "isConnected")) || void 0 === uU ? void 0 : uU.get;
            sU = (null == UU ? void 0 : UU.toString().includes("[native code]")) ? UU : null
          }
          return null == sU ? void 0 : sU.call(UU)
        },
        contains: (UU, uU) => PU("Node", UU, "contains")(uU),
        getRootNode: UU => PU("Node", UU, "getRootNode")(),
        host: UU => UU && "host" in UU ? iU("ShadowRoot", UU, "host") : null,
        styleSheets: UU => UU.styleSheets,
        shadowRoot: UU => UU && "shadowRoot" in UU ? iU("Element", UU, "shadowRoot") : null,
        querySelector: (UU, uU) => PU("Element", UU, "querySelector")(uU),
        querySelectorAll: (UU, uU) => PU("Element", UU, "querySelectorAll")(uU),
        mutationObserver: hU,
        patch: EU
      };

      function cU() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (UU) {}
        return Date.now()
      }
      var zU = 0,
        JU = 0;

      function SU() {
        zU += 1
      }

      function ZU() {
        return zU
      }

      function jU(UU, uU) {
        return (uU !== zU || UU > 6e4) && (JU += 1, !0)
      }
      var QU = 0,
        rU = 0,
        IU = 0,
        kU = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        BU = null,
        MU = null,
        XU = [],
        RU = 0,
        fU = 0,
        lU = {
          slowestBatchMs: 0
        },
        OU = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function TU(UU) {
        var uU;
        (QU += 1) > 1 || (kU = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, XU = [], RU = 0, MU = (uU = UU) && uU > 0 ? uU : null, rU = cU(), IU = zU)
      }

      function HU() {
        return 0 === QU ? BU || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (QU -= 1) > 0 ? kU : (kU.durationMs = cU() - rU, kU.deferredStylesheetCount = RU, OU.deferredCount += RU, MU = null, jU(kU.durationMs, IU) ? kU : BU = kU)
      }

      function mU(UU, uU, FU) {
        let tU = UU.length;
        if (FU >= 32) return tU;
        for (let aU = 0; UU.length > aU; aU++) {
          const gU = UU[aU];
          try {
            const UU = gU.cssRules;
            if (UU && UU.length) tU += mU(UU, uU, FU + 1);
            else if (uU && gU.styleSheet) {
              const UU = gU.styleSheet;
              if (!uU.has(UU)) {
                uU.add(UU);
                const aU = UU.rules || UU.cssRules;
                aU && (tU += mU(aU, uU, FU + 1))
              }
            }
          } catch (UU) {}
        }
        return tU
      }

      function wU(UU) {
        if (0 === QU) return;
        const uU = mU(UU, null, 0);
        kU.cssRuleCount += uU, fU > 0 && (kU.nonDeferrableCssRuleCount += uU)
      }

      function YU(UU) {
        fU += 1;
        try {
          return UU()
        } finally {
          fU -= 1
        }
      }

      function VU(UU) {
        QU > 0 && (kU.stylesheetMs += UU)
      }

      function DU(UU) {
        if (0 === QU || null === MU) return !1;
        const uU = kU.cssRuleCount - kU.nonDeferrableCssRuleCount;
        return uU >= MU || uU + function(UU) {
          try {
            const uU = UU && (UU.rules || UU.cssRules);
            if (!uU) return 0;
            const FU = new WeakSet;
            return FU.add(UU), mU(uU, FU, 0)
          } catch (UU) {
            return 0
          }
        }(UU) > MU
      }

      function Uu() {
        const UU = XU;
        return XU = [], UU
      }

      function uu() {
        OU.failedCount += 1
      }

      function Fu(UU) {
        UU > 0 && (OU.abandonedCount += UU)
      }

      function tu(UU) {
        return tu = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
          return typeof UU
        } : function(UU) {
          return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
        }, tu(UU)
      }

      function au(UU, uU, FU) {
        return (uU = function(UU) {
          var uU = function(UU) {
            if ("object" != tu(UU) || !UU) return UU;
            var uU = UU[Symbol.toPrimitive];
            if (void 0 !== uU) {
              var FU = uU.call(UU, "string");
              if ("object" != tu(FU)) return FU;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(UU)
          }(UU);
          return "symbol" == tu(uU) ? uU : uU + ""
        }(uU)) in UU ? Object.defineProperty(UU, uU, {
          value: FU,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : UU[uU] = FU, UU
      }

      function gu(UU) {
        return UU.nodeType === UU.ELEMENT_NODE
      }

      function pu(UU) {
        const uU = UU && "host" in UU && "mode" in UU && yU.host(UU) || null;
        return Boolean(uU && "shadowRoot" in uU && yU.shadowRoot(uU) === UU)
      }

      function nu(UU) {
        return "[object ShadowRoot]" === {}.toString.call(UU)
      }

      function Nu(UU) {
        return UU.includes(" background-clip: text;") && !UU.includes(" -webkit-background-clip: text;") && (UU = UU.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), UU
      }

      function du(UU) {
        const {
          cssText: uU
        } = UU;
        if (3 > uU.split('"').length) return uU;
        const FU = ["@import", `url(${JSON.stringify(UU.href)})`];
        return "" === UU.layerName ? FU.push("layer") : UU.layerName && FU.push(`layer(${UU.layerName})`), UU.supportsText && FU.push(`supports(${UU.supportsText})`), UU.media.length && FU.push(UU.media.mediaText), FU.join(" ") + ";"
      }
      var Au = 0;

      function ou(UU) {
        const uU = 0 === Au,
          FU = uU ? cU() : 0;
        Au += 1;
        try {
          const uU = UU.rules || UU.cssRules;
          if (!uU) return null;
          wU(uU);
          let FU = UU.href;
          return !FU && UU.ownerNode && (FU = UU.ownerNode.baseURI), Nu(Array.from(uU, (UU => Wu(UU, FU))).join(""))
        } catch (UU) {
          return null
        } finally {
          Au -= 1, uU && VU(cU() - FU)
        }
      }

      function Wu(UU, uU) {
        if (xu(UU)) {
          let uU;
          try {
            uU = ou(UU.styleSheet) || du(UU)
          } catch (FU) {
            uU = UU.cssText
          }
          try {
            var FU;
            if (uU && (null === (FU = UU.styleSheet) || void 0 === FU ? void 0 : FU.href)) return zu(uU, UU.styleSheet.href)
          } catch (UU) {}
          return uU
        } {
          let FU = UU.cssText;
          return Lu(UU) && UU.selectorText.includes(":") && (FU = Ku(FU)), uU ? zu(FU, uU) : FU
        }
      }

      function Ku(UU) {
        return UU.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function xu(UU) {
        return "styleSheet" in UU
      }

      function Lu(UU) {
        return "selectorText" in UU
      }
      var eu = /^-?[A-Za-z_][\w-]*$/,
        bu = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var qu = class {
        constructor() {
          au(this, "idNodeMap", new Map), au(this, "nodeMetaMap", new WeakMap)
        }
        getId(UU) {
          var uU, FU;
          return UU && null !== (uU = null === (FU = this.getMeta(UU)) || void 0 === FU ? void 0 : FU.id) && void 0 !== uU ? uU : -1
        }
        rgU(UU) {
          return this.idNodeMap.get(UU) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(UU) {
          return this.nodeMetaMap.get(UU) || null
        }
        removeNodeFromMap(UU) {
          const uU = this.getId(UU);
          if (this.idNodeMap.delete(uU), UU.childNodes && UU.childNodes.forEach((UU => this.removeNodeFromMap(UU))), gu(UU)) {
            const uU = yU.shadowRoot(UU);
            uU && this.removeNodeFromMap(uU), "IFRAME" === UU.nodeName && UU.contentDocument && this.removeNodeFromMap(UU.contentDocument)
          }
        }
        has(UU) {
          return this.idNodeMap.has(UU)
        }
        hasNode(UU) {
          return this.nodeMetaMap.has(UU)
        }
        add(UU, uU) {
          this.idNodeMap.set(uU.id, UU), this.nodeMetaMap.set(UU, uU)
        }
        replace(UU, uU) {
          const FU = this.rgU(UU);
          if (FU) {
            const UU = this.nodeMetaMap.get(FU);
            UU && this.nodeMetaMap.set(uU, UU)
          }
          this.idNodeMap.set(UU, uU)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function Cu(UU) {
        let {
          element: uU,
          maskInputOptions: FU,
          tagName: tU,
          type: aU,
          value: gU,
          maskInputFn: pU
        } = UU, nU = gU || "";
        const NU = aU && vu(aU);
        return (FU[tU.toLowerCase()] || NU && FU[NU]) && (nU = pU ? pU(nU, uU) : "*".repeat(nU.length)), nU
      }

      function vu(UU) {
        return UU.toLowerCase()
      }
      var iu = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function su(UU) {
        let {
          element: uU,
          name: FU,
          value: tU,
          maskAllElementAttributes: aU,
          maskAttributeFn: gU,
          isGenerated: pU = !1
        } = UU;
        return tU ? aU ? pU && iu.has(vu(FU)) ? tU : "*".repeat(tU.length) : gU ? gU(FU, tU, uU) : tU : tU
      }
      var Gu = "__rrweb_original__";

      function Pu(UU) {
        try {
          const uU = UU.type;
          return UU.hasAttribute("data-rr-is-password") ? "password" : uU ? vu(uU) : null
        } catch (UU) {
          return null
        }
      }
      var hu = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        Eu = /^(?:[a-z+]+:)?\/\//i,
        yu = /^www\..*/i,
        cu = /^(data:)([^,]*),(.*)/i;

      function zu(UU, uU) {
        return (UU || "").replace(hu, ((UU, FU, tU, aU, gU, pU) => {
          const nU = tU || gU || pU,
            NU = FU || aU || "";
          if (!nU) return UU;
          if (Eu.test(nU) || yu.test(nU)) return `url(${NU}${nU}${NU})`;
          if (cu.test(nU)) return `url(${NU}${nU}${NU})`;
          if ("/" === nU[0]) return `url(${NU}${function(UU){let uU="";return uU=UU.indexOf("//")>-1?UU.split("/").slice(0,3).join("/"):UU.split("/")[0],uU=uU.split("?")[0],uU}(uU)+nU}${NU})`;
          const dU = uU.split("/"),
            AU = nU.split("/");
          dU.pop();
          for (const uU of AU) "." !== uU && (".." === uU ? dU.pop() : dU.push(uU));
          return `url(${NU}${dU.join("/")}${NU})`
        }))
      }
      var Ju, Su, Zu = new Map,
        ju = 1,
        Qu = new RegExp("[^a-z0-9-_:]");

      function ru() {
        return ju++
      }
      var Iu = !1,
        ku = /^[^ \t\n\r\u000c]+/,
        Bu = /^[, \t\n\r\u000c]+/,
        Mu = new WeakMap;

      function Xu(UU, uU) {
        return uU && "" !== uU.trim() ? Ru(UU, uU) : uU
      }

      function Ru(UU, uU) {
        let FU = Mu.get(UU);
        if (FU || (FU = UU.createElement("a"), Mu.set(UU, FU)), uU) {
          if (uU.startsWith("blob:") || uU.startsWith("data:")) return uU
        } else uU = "";
        return FU.setAttribute("href", uU), FU.href
      }

      function fu(UU, uU) {
        return (null == uU ? void 0 : uU.maxBase64ImageLength) ? function(UU, uU) {
          return uU && UU.length > uU ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : UU
        }(UU, uU.maxBase64ImageLength) : UU
      }

      function lu(UU, uU, FU, tU, aU, gU) {
        if (!tU) return tU;
        if ("src" === FU || "href" === FU && ("use" !== uU || "#" !== tU[0])) {
          if ("link" === uU && aU) {
            var pU;
            const UU = null === (pU = aU.sheet) || void 0 === pU ? void 0 : pU.href;
            if (UU) return UU
          }
          const FU = Xu(UU, tU);
          if (FU.startsWith("data:")) {
            if ("img" === uU && aU) {
              let UU = FU;
              return ((null == gU ? void 0 : gU.type) || void 0 !== (null == gU ? void 0 : gU.quality)) && (UU = function(UU, uU, FU, tU) {
                if (1e5 > uU.length) return uU;
                if (!UU.complete || 0 === UU.naturalWidth) return uU;
                if (UU.naturalWidth > 4096 || UU.naturalHeight > 4096) return uU;
                const aU = Zu.get(uU);
                if (aU && aU.type === FU && aU.quality === tU) return aU.result;
                try {
                  const aU = document.createElement("canvas");
                  aU.width = UU.naturalWidth, aU.height = UU.naturalHeight;
                  const gU = aU.getContext("2d");
                  if (!gU) return uU;
                  gU.drawImage(UU, 0, 0);
                  const pU = aU.toDataURL(FU || "image/webp", null != tU ? tU : .4),
                    nU = uU.length > pU.length ? pU : uU;
                  if (Zu.size >= 10) {
                    const UU = Zu.keys().next().value;
                    void 0 !== UU && Zu.delete(UU)
                  }
                  return Zu.set(uU, {
                    type: FU,
                    quality: tU,
                    result: nU
                  }), nU
                } catch (UU) {
                  return uU
                }
              }(aU, FU, gU.type, gU.quality)), fu(UU, gU)
            }
            if ("image" === uU) return fu(FU, gU)
          }
          return FU
        }
        if ("xlink:href" === FU && "#" !== tU[0]) {
          const FU = Xu(UU, tU);
          return "image" === uU && FU.startsWith("data:") ? fu(FU, gU) : FU
        }
        return "background" !== FU || "table" !== uU && "td" !== uU && "th" !== uU ? "srcset" === FU ? function(UU, uU) {
          if ("" === uU.trim()) return uU;
          let FU = 0;

          function tU(UU) {
            let tU;
            const aU = UU.exec(uU.substring(FU));
            return aU ? (tU = aU[0], FU += tU.length, tU) : ""
          }
          const aU = [];
          for (; tU(Bu), uU.length > FU;) {
            let gU = tU(ku);
            if ("," === gU.slice(-1)) gU = Xu(UU, gU.substring(0, gU.length - 1)), aU.push(gU);
            else {
              let tU = "";
              gU = Xu(UU, gU);
              let pU = !1;
              for (;;) {
                const UU = uU.charAt(FU);
                if ("" === UU) {
                  aU.push((gU + tU).trim());
                  break
                }
                if (pU) ")" === UU && (pU = !1);
                else {
                  if ("," === UU) {
                    FU += 1, aU.push((gU + tU).trim());
                    break
                  }
                  "(" === UU && (pU = !0)
                }
                tU += UU, FU += 1
              }
            }
          }
          return aU.join(", ")
        }(UU, tU) : "style" === FU ? zu(tU, Ru(UU)) : "object" === uU && "data" === FU ? Xu(UU, tU) : tU : Xu(UU, tU)
      }

      function Ou(UU, uU, FU) {
        return ("video" === UU || "audio" === UU) && "autoplay" === vu(uU)
      }

      function Tu(UU) {
        return "string" == typeof UU && vu(UU).split(/\s+/).includes("stylesheet")
      }

      function Hu(UU, uU, FU) {
        if (!UU) return !1;
        if (UU.nodeType !== UU.ELEMENT_NODE) return !!FU && Hu(yU.parentNode(UU), uU, FU);
        for (let tU = UU.classList.length; tU--;)
          if (uU.test(UU.classList[tU])) return !0;
        return !!FU && Hu(yU.parentNode(UU), uU, FU)
      }

      function mu(UU, uU, FU, tU) {
        let aU;
        if (gu(UU)) {
          if (aU = UU, !yU.childNodes(aU).length) return !1
        } else {
          if (null === yU.parentElement(UU)) return !1;
          aU = yU.parentElement(UU)
        }
        try {
          if ("string" == typeof uU) {
            if (tU) {
              if (aU.closest(`.${uU}`)) return !0
            } else if (aU.classList.contains(uU)) return !0
          } else if (Hu(aU, uU, tU)) return !0;
          if (FU)
            if (tU) {
              if (aU.closest(FU)) return !0
            } else if (aU.matches(FU)) return !0
        } catch (UU) {}
        return !1
      }

      function wu(UU, uU, FU) {
        const tU = UU.removeEventListener;
        "function" == typeof tU && tU.call(UU, uU, FU)
      }
      var Yu = new Map;

      function Vu(UU, uU) {
        return Array.from(UU.styleSheets).find((UU => UU.href === uU))
      }

      function Du(UU) {
        return null == UU ? "" : UU.toLowerCase()
      }
      var UF = !1,
        uF = !1;

      function FF(UU, uU) {
        const {
          doc: FU,
          mirror: tU,
          blockClass: aU,
          blockSelector: gU,
          maskTextClass: pU,
          maskTextSelector: nU,
          skipChild: NU = !1,
          inlineStylesheet: dU = !0,
          maskInputOptions: AU = {},
          maskTextFn: oU,
          maskInputFn: WU,
          maskAllElementAttributes: xU = !1,
          maskAttributeFn: LU,
          slimDOMOptions: eU,
          dataURLOptions: bU = {},
          inlineImages: qU = !1,
          recordCanvas: CU = !1,
          canvasMaskingConfigured: vU,
          onSerialize: iU,
          onIframeLoad: sU,
          iframeLoadTimeout: GU = 5e3,
          onIframeListenerRegistered: PU,
          onStylesheetLoad: hU,
          stylesheetLoadTimeout: EU = 5e3,
          keepIframeSrcFn: cU = () => !1,
          newlyAddedElement: zU = !1,
          depth: JU = 0,
          maxDepth: SU = 50
        } = uU;
        let {
          needsMask: ZU
        } = uU, {
          preserveWhiteSpace: jU = !0
        } = uU;
        if (JU >= SU) return uF = !0, UF || (UF = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${SU}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        ZU || (ZU = mu(UU, pU, nU, void 0 === ZU)), QU > 0 && (kU.nodeCount += 1);
        const rU = function(UU, uU) {
          const {
            doc: FU,
            mirror: tU,
            blockClass: aU,
            blockSelector: gU,
            needsMask: pU,
            inlineStylesheet: nU,
            maskInputOptions: NU = {},
            maskTextFn: dU,
            maskInputFn: AU,
            maskAllElementAttributes: oU = !1,
            maskAttributeFn: WU,
            dataURLOptions: xU = {},
            inlineImages: LU,
            recordCanvas: eU,
            canvasMaskingConfigured: bU,
            keepIframeSrcFn: qU,
            newlyAddedElement: CU = !1
          } = uU, vU = function(UU, uU) {
            if (!uU.hasNode(UU)) return;
            const FU = uU.getId(UU);
            return 1 === FU ? void 0 : FU
          }(FU, tU);
          switch (UU.nodeType) {
            case UU.DOCUMENT_NODE:
              return "CSS1Compat" !== UU.compatMode ? {
                type: KU.Document,
                childNodes: [],
                compatMode: UU.compatMode
              } : {
                type: KU.Document,
                childNodes: []
              };
            case UU.DOCUMENT_TYPE_NODE:
              return {
                type: KU.DocumentType, name: UU.name, publicId: UU.publicId, systemId: UU.systemId, rootId: vU
              };
            case UU.ELEMENT_NODE:
              return function(UU, uU) {
                const {
                  doc: FU,
                  blockClass: tU,
                  blockSelector: aU,
                  inlineStylesheet: gU,
                  maskInputOptions: pU = {},
                  maskInputFn: nU,
                  maskAllElementAttributes: NU = !1,
                  maskAttributeFn: dU,
                  dataURLOptions: AU = {},
                  inlineImages: oU,
                  recordCanvas: WU,
                  canvasMaskingConfigured: xU,
                  keepIframeSrcFn: LU,
                  newlyAddedElement: eU = !1,
                  rootId: bU
                } = uU, qU = function(UU, uU, FU) {
                  try {
                    if ("string" == typeof uU) {
                      if (UU.classList.contains(uU)) return !0
                    } else
                      for (let FU = UU.classList.length; FU--;)
                        if (uU.test(UU.classList[FU])) return !0;
                    if (FU) return UU.matches(FU)
                  } catch (UU) {}
                  return !1
                }(UU, tU, aU), CU = function(UU) {
                  if (UU instanceof HTMLFormElement) return "form";
                  const uU = vu(UU.tagName);
                  return Qu.test(uU) ? "div" : uU
                }(UU), vU = new Set;
                let iU = {};
                const sU = UU.attributes.length;
                for (let KU = 0; sU > KU; KU++) {
                  const uU = UU.attributes[KU];
                  Ou(CU, uU.name) || (iU[uU.name] = lu(FU, CU, vu(uU.name), uU.value, UU, AU))
                }
                if ("link" === CU && gU && !qU && Tu(iU.rel)) {
                  let uU = UU.sheet;
                  if (!uU) {
                    const tU = function(UU) {
                      return UU.href
                    }(UU);
                    tU && (uU = Vu(FU, tU), !uU && tU.includes(".css")) && (uU = Vu(FU, window.location.origin + "/" + tU.replace(window.location.href, "")))
                  }
                  let tU = null;
                  uU && (DU(uU) ? QU > 0 && (XU.push(UU), RU += 1) : tU = ou(uU)), tU && (delete iU.rel, delete iU.href, iU._cssText = tU)
                }
                var GU;
                if ("style" === CU && UU.sheet && !(UU.innerText || yU.textContent(UU) || "").trim().length) {
                  const uU = YU((() => ou(UU.sheet)));
                  uU && (iU._cssText = uU)
                }
                if ("input" === CU || "textarea" === CU || "select" === CU) {
                  const uU = UU.value,
                    FU = UU.checked;
                  "radio" !== iU.type && "checkbox" !== iU.type && "submit" !== iU.type && "button" !== iU.type && uU ? iU.value = Cu({
                    element: UU,
                    type: Pu(UU),
                    tagName: CU,
                    value: uU,
                    maskInputOptions: pU,
                    maskInputFn: nU
                  }) : FU && (iU.checked = FU)
                }
                if ("option" === CU && (UU.selected && !pU.select ? iU.selected = !0 : delete iU.selected), "dialog" === CU && UU.open) {
                  try {
                    iU.rr_open_mode = UU.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (UU) {
                    iU.rr_open_mode = "modal", iU.ph_rr_could_not_detect_modal = !0
                  }
                  vU.add("rr_open_mode")
                }
                if ("canvas" === CU && WU && !(null == xU ? void 0 : xU())) try {
                  if ("2d" === UU.__context)(function(UU) {
                    const uU = UU.getContext("2d");
                    if (!uU) return !0;
                    for (let FU = 0; UU.width > FU; FU += 50)
                      for (let tU = 0; UU.height > tU; tU += 50) {
                        const aU = uU.getImageData,
                          gU = Gu in aU ? aU[Gu] : aU;
                        let pU;
                        try {
                          pU = gU.call(uU, FU, tU, Math.min(50, UU.width - FU), Math.min(50, UU.height - tU))
                        } catch (UU) {
                          return !1
                        }
                        if (new Uint32Array(pU.data.buffer).some((UU => 0 !== UU))) return !1
                      }
                    return !0
                  })(UU) || (iU.rr_dataURL = UU.toDataURL(AU.type, AU.quality));
                  else if (!("__context" in UU)) {
                    const uU = UU.toDataURL(AU.type, AU.quality),
                      tU = FU.createElement("canvas");
                    tU.width = UU.width, tU.height = UU.height, uU !== tU.toDataURL(AU.type, AU.quality) && (iU.rr_dataURL = uU)
                  }
                } catch (UU) {
                  "SecurityError" === (null == (GU = UU) ? void 0 : GU.name) ? Iu || (Iu = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", GU)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", GU)
                }
                let PU, hU = !1;
                if ("img" === CU && oU) {
                  Ju || (Ju = FU.createElement("canvas"), Su = Ju.getContext("2d"));
                  const uU = UU,
                    tU = uU.currentSrc || uU.getAttribute("src") || "<unknown-src>",
                    aU = uU.crossOrigin,
                    gU = (uU, FU) => hU ? su({
                      element: UU,
                      name: uU,
                      value: FU,
                      maskAllElementAttributes: NU,
                      maskAttributeFn: dU
                    }) : FU,
                    pU = () => {
                      wu(uU, "load", pU);
                      try {
                        Ju.width = uU.naturalWidth, Ju.height = uU.naturalHeight, Su.drawImage(uU, 0, 0);
                        const UU = Ju.toDataURL(AU.type, AU.quality);
                        iU.rr_dataURL = gU("rr_dataURL", UU)
                      } catch (UU) {
                        if ("anonymous" !== uU.crossOrigin) return uU.crossOrigin = "anonymous", void(uU.complete && 0 !== uU.naturalWidth ? pU() : uU.addEventListener("load", pU));
                        console.warn(`Cannot inline img src=${tU}! Error: ${UU}`)
                      }
                      "anonymous" === uU.crossOrigin && (aU ? iU.crossOrigin = gU("crossOrigin", aU) : uU.removeAttribute("crossorigin"))
                    };
                  uU.complete && 0 !== uU.naturalWidth ? pU() : uU.addEventListener("load", pU)
                }
                if ("audio" === CU || "video" === CU) {
                  const uU = iU;
                  uU.rr_mediaState = UU.paused ? "paused" : "played", vU.add("rr_mediaState"), uU.rr_mediaCurrentTime = UU.currentTime, uU.rr_mediaPlaybackRate = UU.playbackRate, uU.rr_mediaMuted = UU.muted, uU.rr_mediaLoop = UU.loop, uU.rr_mediaVolume = UU.volume
                }
                if (eU || (UU.scrollLeft && (iU.rr_scrollLeft = UU.scrollLeft), UU.scrollTop && (iU.rr_scrollTop = UU.scrollTop)), qU) {
                  var EU, cU, zU;
                  const {
                    width: uU,
                    height: tU,
                    left: aU,
                    top: gU
                  } = UU.getBoundingClientRect(), pU = null === (EU = FU.defaultView) || void 0 === EU ? void 0 : EU.getComputedStyle(UU);
                  iU = {
                    class: iU.class,
                    rr_width: `${uU}px`,
                    rr_height: `${tU}px`,
                    rr_left: `${Math.floor(aU+((null===(cU=FU.defaultView)||void 0===cU?void 0:cU.scrollX)||0))}px`,
                    rr_top: `${Math.floor(gU+((null===(zU=FU.defaultView)||void 0===zU?void 0:zU.scrollY)||0))}px`
                  }, vU.add("rr_width"), vU.add("rr_height"), vU.add("rr_left"), vU.add("rr_top"), pU && (iU.rr_position = pU.position || "static", vU.add("rr_position"), pU.transform && "none" !== pU.transform && (iU.rr_transform = pU.transform, vU.add("rr_transform")), pU.display && pU.display.startsWith("inline") && (iU.rr_display = pU.display, vU.add("rr_display")))
                }
                if ("iframe" !== CU || LU(iU.src) || (UU.contentDocument || (iU.rr_src = iU.src), delete iU.src), NU || dU)
                  for (const [KU, yU] of Object.entries(iU)) "string" != typeof yU && null !== yU || (iU[KU] = su({
                    element: UU,
                    name: KU,
                    value: yU,
                    maskAllElementAttributes: NU,
                    maskAttributeFn: dU,
                    isGenerated: vU.has(KU)
                  }));
                hU = !0;
                try {
                  customElements.get(CU) && (PU = !0)
                } catch (UU) {}
                return {
                  type: KU.Element,
                  tagName: CU,
                  attributes: iU,
                  childNodes: [],
                  isSVG: (JU = UU, Boolean("svg" === JU.tagName || JU.ownerSVGElement) || void 0),
                  needBlock: qU,
                  rootId: bU,
                  isCustom: PU
                };
                var JU
              }(UU, {
                doc: FU,
                blockClass: aU,
                blockSelector: gU,
                inlineStylesheet: nU,
                maskInputOptions: NU,
                maskInputFn: AU,
                maskAllElementAttributes: oU,
                maskAttributeFn: WU,
                dataURLOptions: xU,
                inlineImages: LU,
                recordCanvas: eU,
                canvasMaskingConfigured: bU,
                keepIframeSrcFn: qU,
                newlyAddedElement: CU,
                rootId: vU
              });
            case UU.TEXT_NODE:
              return function(UU, uU) {
                const {
                  needsMask: FU,
                  maskTextFn: tU,
                  rootId: aU
                } = uU, gU = yU.parentNode(UU), pU = gU && gU.tagName;
                let nU = yU.textContent(UU);
                const NU = "STYLE" === pU || void 0,
                  dU = "SCRIPT" === pU || void 0;
                if (NU && nU) {
                  try {
                    var AU;
                    if (UU.nextSibling || UU.previousSibling);
                    else if (DU(gU.sheet));
                    else if (null === (AU = gU.sheet) || void 0 === AU ? void 0 : AU.cssRules) {
                      const UU = ou(gU.sheet);
                      UU && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(UU) && (nU = UU)
                    }
                  } catch (uU) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${uU}`, UU)
                  }
                  nU = zu(nU, Ru(uU.doc))
                }
                return dU && (nU = "SCRIPT_PLACEHOLDER"), !NU && !dU && nU && FU && (nU = tU ? tU(nU, yU.parentElement(UU)) : nU.replace(/[\S]/g, "*")), {
                  type: KU.Text,
                  textContent: nU || "",
                  isStyle: NU,
                  rootId: aU
                }
              }(UU, {
                doc: FU,
                needsMask: pU,
                maskTextFn: dU,
                rootId: vU
              });
            case UU.CDATA_SECTION_NODE:
              return {
                type: KU.CDATA, textContent: "", rootId: vU
              };
            case UU.COMMENT_NODE:
              return {
                type: KU.Comment, textContent: yU.textContent(UU) || "", rootId: vU
              };
            default:
              return !1
          }
        }(UU, {
          doc: FU,
          mirror: tU,
          blockClass: aU,
          blockSelector: gU,
          needsMask: ZU,
          inlineStylesheet: dU,
          maskInputOptions: AU,
          maskTextFn: oU,
          maskInputFn: WU,
          maskAllElementAttributes: xU,
          maskAttributeFn: LU,
          dataURLOptions: bU,
          inlineImages: qU,
          recordCanvas: CU,
          canvasMaskingConfigured: vU,
          keepIframeSrcFn: cU,
          newlyAddedElement: zU
        });
        if (!rU) return console.warn(UU, "not serialized"), null;
        let IU;
        IU = tU.hasNode(UU) ? tU.getId(UU) : function(UU, uU) {
          if (uU.comment && UU.type === KU.Comment) return !0;
          if (UU.type === KU.Element) {
            if (uU.script && ("script" === UU.tagName || "link" === UU.tagName && ("preload" === UU.attributes.rel && "script" === UU.attributes.as || "modulepreload" === UU.attributes.rel) || "link" === UU.tagName && "prefetch" === UU.attributes.rel && "string" == typeof UU.attributes.href && "js" === function(UU) {
                var uU;
                let FU;
                try {
                  FU = new URL(UU, window.location.href)
                } catch (UU) {
                  return null
                }
                const tU = FU.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (uU = null == tU ? void 0 : tU[1]) && void 0 !== uU ? uU : null
              }(UU.attributes.href))) return !0;
            if (uU.headFavicon && ("link" === UU.tagName && "shortcut icon" === UU.attributes.rel || "meta" === UU.tagName && (Du(UU.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === Du(UU.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(Du(UU.attributes.rel))))) return !0;
            if ("meta" === UU.tagName) {
              if (uU.headMetaDescKeywords && Du(UU.attributes.name).match(/^description|keywords$/)) return !0;
              if (uU.headMetaSocial && (Du(UU.attributes.property).match(/^(og|twitter|fb):/) || Du(UU.attributes.name).match(/^(og|twitter):/) || "pinterest" === Du(UU.attributes.name))) return !0;
              if (uU.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(Du(UU.attributes.name))) return !0;
              if (uU.headMetaHttpEquiv && void 0 !== UU.attributes["http-equiv"]) return !0;
              if (uU.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(Du(UU.attributes.name)) || Du(UU.attributes.property).match(/^article:/) || Du(UU.attributes.property).match(/^product:/))) return !0;
              if (uU.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(Du(UU.attributes.name))) return !0
            }
          }
          return !1
        }(rU, eU) || !jU && rU.type === KU.Text && !rU.isStyle && !rU.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : ru();
        const BU = Object.assign(rU, {
          id: IU
        });
        if (tU.add(UU, BU), -2 === IU) return null;
        iU && iU(UU);
        let MU = !NU;
        if (BU.type === KU.Element) {
          MU = MU && !BU.needBlock, delete BU.needBlock;
          const uU = yU.shadowRoot(UU);
          uU && nu(uU) && (BU.isShadowHost = !0)
        }
        if ((BU.type === KU.Document || BU.type === KU.Element) && MU) {
          eU.headWhitespace && BU.type === KU.Element && "head" === BU.tagName && (jU = !1);
          const uU = {
            doc: FU,
            mirror: tU,
            blockClass: aU,
            blockSelector: gU,
            needsMask: ZU,
            maskTextClass: pU,
            maskTextSelector: nU,
            skipChild: NU,
            inlineStylesheet: dU,
            maskInputOptions: AU,
            maskTextFn: oU,
            maskInputFn: WU,
            maskAllElementAttributes: xU,
            maskAttributeFn: LU,
            slimDOMOptions: eU,
            dataURLOptions: bU,
            inlineImages: qU,
            recordCanvas: CU,
            canvasMaskingConfigured: vU,
            preserveWhiteSpace: jU,
            onSerialize: iU,
            onIframeLoad: sU,
            iframeLoadTimeout: GU,
            onIframeListenerRegistered: PU,
            onStylesheetLoad: hU,
            stylesheetLoadTimeout: EU,
            keepIframeSrcFn: cU,
            depth: JU + 1,
            maxDepth: SU
          };
          if (BU.type === KU.Element && "textarea" === BU.tagName && void 0 !== BU.attributes.value);
          else
            for (const FU of Array.from(yU.childNodes(UU))) {
              const UU = FF(FU, uU);
              UU && BU.childNodes.push(UU)
            }
          let zU = null;
          if (gu(UU) && (zU = yU.shadowRoot(UU)))
            for (const UU of Array.from(yU.childNodes(zU))) {
              const FU = FF(UU, uU);
              FU && (nu(zU) && (FU.isShadow = !0), BU.childNodes.push(FU))
            }
        }
        const fU = yU.parentNode(UU);
        if (fU && pu(fU) && nu(fU) && (BU.isShadow = !0), BU.type === KU.Element && "iframe" === BU.tagName) {
          const uU = function(UU, uU, FU) {
            const tU = () => {},
              aU = UU.contentWindow;
            if (!aU) return tU;
            let gU;
            try {
              gU = aU.document.readyState
            } catch (UU) {
              return tU
            }
            const pU = () => uU();
            if ("complete" !== gU) {
              let tU = !1,
                aU = null;
              const gU = () => {
                  tU || (tU = !0, null !== aU && (clearTimeout(aU), aU = null), wu(UU, "load", nU), UU.addEventListener("load", pU), uU())
                },
                nU = () => gU();
              return aU = setTimeout(gU, FU), UU.addEventListener("load", nU), () => {
                null !== aU && (clearTimeout(aU), aU = null), tU ? wu(UU, "load", pU) : (tU = !0, wu(UU, "load", nU))
              }
            }
            const nU = "about:blank";
            let NU;
            try {
              NU = aU.location.href
            } catch (UU) {
              return tU
            }
            if (NU !== nU || UU.src === nU || "" === UU.src) {
              const FU = setTimeout(uU, 0);
              return UU.addEventListener("load", pU), () => {
                clearTimeout(FU), wu(UU, "load", pU)
              }
            }
            return UU.addEventListener("load", pU), () => {
              wu(UU, "load", pU)
            }
          }(UU, (() => {
            const uU = UU.contentDocument;
            if (uU && sU) {
              const FU = FF(uU, {
                doc: uU,
                mirror: tU,
                blockClass: aU,
                blockSelector: gU,
                needsMask: ZU,
                maskTextClass: pU,
                maskTextSelector: nU,
                skipChild: !1,
                inlineStylesheet: dU,
                maskInputOptions: AU,
                maskTextFn: oU,
                maskInputFn: WU,
                maskAllElementAttributes: xU,
                maskAttributeFn: LU,
                slimDOMOptions: eU,
                dataURLOptions: bU,
                inlineImages: qU,
                recordCanvas: CU,
                canvasMaskingConfigured: vU,
                preserveWhiteSpace: jU,
                onSerialize: iU,
                onIframeLoad: sU,
                iframeLoadTimeout: GU,
                onIframeListenerRegistered: PU,
                onStylesheetLoad: hU,
                stylesheetLoadTimeout: EU,
                keepIframeSrcFn: cU,
                depth: JU + 1,
                maxDepth: SU
              });
              FU && sU(UU, FU)
            }
          }), GU);
          null == PU || PU(UU, uU)
        }
        return BU.type === KU.Element && "link" === BU.tagName && Tu(BU.attributes.rel) && function(uU, NU, KU) {
          if (Yu.has(uU)) return;
          let PU;
          try {
            PU = uU.sheet
          } catch (UU) {
            return
          }
          if (PU) return;
          const yU = new AbortController;
          let zU = !1;
          const QU = () => {
              if (!zU) {
                zU = !0;
                try {
                  (() => {
                    if (hU) {
                      const uU = FF(UU, {
                        doc: FU,
                        mirror: tU,
                        blockClass: aU,
                        blockSelector: gU,
                        needsMask: ZU,
                        maskTextClass: pU,
                        maskTextSelector: nU,
                        skipChild: !1,
                        inlineStylesheet: dU,
                        maskInputOptions: AU,
                        maskTextFn: oU,
                        maskInputFn: WU,
                        maskAllElementAttributes: xU,
                        maskAttributeFn: LU,
                        slimDOMOptions: eU,
                        dataURLOptions: bU,
                        inlineImages: qU,
                        recordCanvas: CU,
                        canvasMaskingConfigured: vU,
                        preserveWhiteSpace: jU,
                        onSerialize: iU,
                        onIframeLoad: sU,
                        iframeLoadTimeout: GU,
                        onStylesheetLoad: hU,
                        stylesheetLoadTimeout: EU,
                        keepIframeSrcFn: cU,
                        depth: JU,
                        maxDepth: SU
                      });
                      uU && hU(UU, uU)
                    }
                  })()
                } finally {
                  Yu.delete(uU), yU.abort()
                }
              }
            },
            rU = setTimeout(QU, KU);
          yU.signal.addEventListener("abort", (() => clearTimeout(rU)), {
            once: !0
          }), uU.addEventListener("load", QU, {
            signal: yU.signal,
            once: !0
          }), Yu.set(uU, yU)
        }(UU, 0, EU), BU
      }

      function tF(UU) {
        return !0 === UU || "all" === UU ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === UU,
          headMetaDescKeywords: "all" === UU,
          headTitleMutations: "all" === UU
        } : !1 === UU ? {} : UU
      }
      var aF = class UU {
        constructor() {
          au(this, "parentElement", null), au(this, "parentNode", null), au(this, "ownerDocument", void 0), au(this, "firstChild", null), au(this, "lastChild", null), au(this, "previousSibling", null), au(this, "nextSibling", null), au(this, "ELEMENT_NODE", 1), au(this, "TEXT_NODE", 3), au(this, "nodeType", void 0), au(this, "nodeName", void 0), au(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const UU = [];
          let uU = this.firstChild;
          for (; uU;) UU.push(uU), uU = uU.nextSibling;
          return UU
        }
        contains(uU) {
          if (!(uU instanceof UU)) return !1;
          if (uU.ownerDocument !== this.ownerDocument) return !1;
          if (uU === this) return !0;
          for (; uU.parentNode;) {
            if (uU.parentNode === this) return !0;
            uU = uU.parentNode
          }
          return !1
        }
        appendChild(UU) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(UU, uU) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(UU) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function gF(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const tU = {
          capture: !0,
          passive: !0
        };
        return FU.addEventListener(UU, uU, tU), () => pF(FU, UU, uU, tU)
      }

      function pF(UU, uU, FU, tU) {
        nF((() => {
          const aU = UU.removeEventListener;
          "function" == typeof aU && (void 0 !== tU ? aU.call(UU, uU, FU, tU) : aU.call(UU, uU, FU))
        }))
      }

      function nF(UU) {
        try {
          UU()
        } catch (UU) {
          if (!(UU instanceof DOMException && "SecurityError" === UU.name)) throw UU
        }
      }

      function NF(UU) {
        UU.forEach((UU => {
          if ("function" == typeof UU) try {
            UU()
          } catch (UU) {}
        }))
      }
      var dF = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        AF = {
          map: {},
          getId: () => (console.warn(dF), -1),
          rgU: () => (console.warn(dF), null),
          removeNodeFromMap() {
            console.warn(dF)
          },
          has: () => (console.warn(dF), !1),
          reset() {
            console.warn(dF)
          }
        };

      function oF(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          tU = null,
          aU = 0;
        return function() {
          for (var gU = arguments.length, pU = new Array(gU), nU = 0; nU < gU; nU++) pU[nU] = arguments[nU];
          const NU = Date.now();
          aU || !1 !== FU.leading || (aU = NU);
          const dU = uU - (NU - aU),
            AU = this;
          0 >= dU || dU > uU ? (tU && (clearTimeout(tU), tU = null), aU = NU, UU.apply(AU, pU)) : tU || !1 === FU.trailing || (tU = setTimeout((() => {
            aU = !1 === FU.leading ? 0 : Date.now(), tU = null, UU.apply(AU, pU)
          }), dU))
        }
      }

      function WF(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const gU = aU.Object.getOwnPropertyDescriptor(UU, uU),
          pU = () => WF(UU, uU, gU || {}, !0);
        if (tU) return aU.Object.defineProperty(UU, uU, FU), pU;
        const nU = function(UU) {
          let uU = "function" == typeof UU.setTimeout ? UU.setTimeout : void 0;
          try {
            var FU, tU;
            const aU = null === (FU = UU.Zone) || void 0 === FU || null === (tU = FU.__symbol__) || void 0 === tU ? void 0 : tU.call(FU, "setTimeout"),
              gU = aU ? UU[aU] : void 0;
            "function" == typeof gU && (uU = gU)
          } catch (UU) {}
          if (!uU) return () => {};
          const aU = uU;
          return uU => {
            try {
              aU.call(UU, uU, 0)
            } catch (UU) {}
          }
        }(aU);
        return aU.Object.defineProperty(UU, uU, {
          set(UU) {
            if (nU((() => {
                try {
                  FU.set.call(this, UU)
                } catch (UU) {}
              })), gU && gU.set) {
              if (gU.get) try {
                gU.get.call(this)
              } catch (UU) {
                return
              }
              gU.set.call(this, UU)
            }
          }
        }), pU
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (AF = new Proxy(AF, {
        get: (UU, uU, FU) => ("map" === uU && console.warn(dF), Reflect.get(UU, uU, FU))
      }));
      var KF = Date.now;

      function xF(UU) {
        var uU, FU, tU, aU;
        const gU = UU.document;
        return {
          left: gU.scrollingElement ? gU.scrollingElement.scrollLeft : void 0 !== UU.pageXOffset ? UU.pageXOffset : gU.documentElement.scrollLeft || (null == gU ? void 0 : gU.body) && (null === (uU = yU.parentElement(gU.body)) || void 0 === uU ? void 0 : uU.scrollLeft) || (null == gU || null === (FU = gU.body) || void 0 === FU ? void 0 : FU.scrollLeft) || 0,
          top: gU.scrollingElement ? gU.scrollingElement.scrollTop : void 0 !== UU.pageYOffset ? UU.pageYOffset : (null == gU ? void 0 : gU.documentElement.scrollTop) || (null == gU ? void 0 : gU.body) && (null === (tU = yU.parentElement(gU.body)) || void 0 === tU ? void 0 : tU.scrollTop) || (null == gU || null === (aU = gU.body) || void 0 === aU ? void 0 : aU.scrollTop) || 0
        }
      }

      function LF() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function eF() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function bF(UU) {
        return UU ? UU.nodeType === UU.ELEMENT_NODE ? UU : yU.parentElement(UU) : null
      }

      function qF(UU, uU, FU, tU) {
        if (!UU) return !1;
        const aU = bF(UU);
        if (!aU) return !1;
        try {
          if ("string" == typeof uU) {
            if (aU.classList.contains(uU)) return !0;
            if (tU && null !== aU.closest("." + uU)) return !0
          } else if (Hu(aU, uU, tU)) return !0
        } catch (UU) {}
        if (FU) {
          if (aU.matches(FU)) return !0;
          if (tU && null !== aU.closest(FU)) return !0
        }
        return !1
      }

      function CF(UU, uU, FU) {
        return !("TITLE" !== UU.tagName || !FU.headTitleMutations) || -2 === uU.getId(UU)
      }

      function vF(UU, uU) {
        if (pu(UU)) return !1;
        const FU = uU.getId(UU);
        if (!uU.has(FU)) return !0;
        const tU = yU.parentNode(UU);
        return (!tU || tU.nodeType !== UU.DOCUMENT_NODE) && (!tU || vF(tU, uU))
      }

      function iF(UU) {
        return Boolean(UU.changedTouches)
      }

      function sF(UU, uU) {
        return Boolean("IFRAME" === UU.nodeName && uU.getMeta(UU))
      }

      function GF(UU, uU) {
        return Boolean("LINK" === UU.nodeName && UU.nodeType === UU.ELEMENT_NODE && UU.getAttribute && "stylesheet" === UU.getAttribute("rel") && uU.getMeta(UU))
      }

      function PF(UU) {
        return !!UU && (UU instanceof aF && "shadowRoot" in UU ? Boolean(UU.shadowRoot) : Boolean(yU.shadowRoot(UU)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (KF = () => (new Date).getTime());
      var hF = class {
        constructor() {
          au(this, "id", 1), au(this, "styleIDMap", new WeakMap), au(this, "idStyleMap", new Map)
        }
        getId(UU) {
          var uU;
          return null !== (uU = this.styleIDMap.get(UU)) && void 0 !== uU ? uU : -1
        }
        has(UU) {
          return this.styleIDMap.has(UU)
        }
        add(UU, uU) {
          if (this.has(UU)) return this.getId(UU);
          let FU;
          return FU = void 0 === uU ? this.id++ : uU, this.styleIDMap.set(UU, FU), this.idStyleMap.set(FU, UU), FU
        }
        getStyle(UU) {
          return this.idStyleMap.get(UU) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function EF(UU) {
        var uU;
        let FU = null;
        return "getRootNode" in UU && (null === (uU = yU.getRootNode(UU)) || void 0 === uU ? void 0 : uU.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && yU.host(yU.getRootNode(UU)) && (FU = yU.host(yU.getRootNode(UU))), FU
      }

      function yF(UU) {
        const uU = UU.ownerDocument;
        if (!uU) return !1;
        if (yU.contains(uU, UU)) return !0;
        const FU = yU.isConnected(UU);
        return "boolean" == typeof FU ? FU : function(UU) {
          const uU = UU.ownerDocument;
          if (!uU) return !1;
          const FU = function(UU) {
            let uU, FU = UU;
            for (; uU = EF(FU);) FU = uU;
            return FU
          }(UU);
          return yU.contains(uU, FU)
        }(UU)
      }

      function cF(UU) {
        return "__ln" in UU
      }
      var zF, JF = class {
          constructor() {
            au(this, "length", 0), au(this, "head", null), au(this, "tail", null)
          }
          get(UU) {
            if (UU >= this.length) throw new Error("Position outside of list range");
            let uU = this.head;
            for (let FU = 0; UU > FU; FU++) uU = (null == uU ? void 0 : uU.next) || null;
            return uU
          }
          addNode(UU) {
            const uU = {
              value: UU,
              previous: null,
              next: null
            };
            if (UU.__ln = uU, UU.previousSibling && cF(UU.previousSibling)) {
              const FU = UU.previousSibling.__ln.next;
              uU.next = FU, uU.previous = UU.previousSibling.__ln, UU.previousSibling.__ln.next = uU, FU && (FU.previous = uU)
            } else if (UU.nextSibling && cF(UU.nextSibling) && UU.nextSibling.__ln.previous) {
              const FU = UU.nextSibling.__ln.previous;
              uU.previous = FU, uU.next = UU.nextSibling.__ln, UU.nextSibling.__ln.previous = uU, FU && (FU.next = uU)
            } else this.head && (this.head.previous = uU), uU.next = this.head, this.head = uU;
            null === uU.next && (this.tail = uU), this.length++
          }
          removeNode(UU) {
            const uU = UU.__ln;
            this.head && (uU.previous ? (uU.previous.next = uU.next, uU.next ? uU.next.previous = uU.previous : this.tail = uU.previous) : (this.head = uU.next, this.head ? this.head.previous = null : this.tail = null), UU.__ln && delete UU.__ln, this.length--)
          }
        },
        SF = (UU, uU) => `${UU}@${uU}`,
        ZF = class {
          constructor() {
            au(this, "frozen", !1), au(this, "locked", !1), au(this, "texts", []), au(this, "attributes", []), au(this, "attributeMap", new WeakMap), au(this, "generatedAttributes", new WeakMap), au(this, "removes", []), au(this, "mapRemoves", new Set), au(this, "movedMap", {}), au(this, "addedSet", new Set), au(this, "movedSet", new Set), au(this, "droppedSet", new Set), au(this, "removesSubTreeCache", new Set), au(this, "mutationCb", void 0), au(this, "blockClass", void 0), au(this, "blockSelector", void 0), au(this, "maskTextClass", void 0), au(this, "maskTextSelector", void 0), au(this, "inlineStylesheet", void 0), au(this, "maskInputOptions", void 0), au(this, "maskTextFn", void 0), au(this, "maskInputFn", void 0), au(this, "maskAllElementAttributes", void 0), au(this, "maskAttributeFn", void 0), au(this, "keepIframeSrcFn", void 0), au(this, "recordCanvas", void 0), au(this, "canvasMaskingConfigured", void 0), au(this, "inlineImages", void 0), au(this, "slimDOMOptions", void 0), au(this, "dataURLOptions", void 0), au(this, "doc", void 0), au(this, "mirror", void 0), au(this, "iframeManager", void 0), au(this, "stylesheetManager", void 0), au(this, "shadowDomManager", void 0), au(this, "canvasManager", void 0), au(this, "processedNodeManager", void 0), au(this, "unattachedDoc", void 0), au(this, "canvasManagerReleased", !1), au(this, "processMutations", (UU => {
              UU.forEach(this.processMutation), this.emit()
            })), au(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const UU = cU(),
                uU = ZU();
              try {
                this.processBufferedMutations()
              } finally {
                FU = cU() - UU, tU = uU, QU > 0 || jU(FU, null != tU ? tU : zU) || FU > lU.slowestBatchMs && (lU.slowestBatchMs = FU)
              }
              var FU, tU
            })), au(this, "processBufferedMutations", (() => {
              const UU = [],
                uU = new Set,
                FU = new JF,
                tU = UU => {
                  let uU = UU,
                    FU = -2;
                  for (; - 2 === FU;) uU = uU && uU.nextSibling, FU = uU && this.mirror.getId(uU);
                  return FU
                };
              let aU;
              const gU = gU => {
                var pU;
                const nU = yU.parentNode(gU);
                if (!nU || !yF(gU) || "TEXTAREA" === nU.tagName) return;
                if (this.isBlockedAtEmission(nU)) return;
                const NU = pu(nU) ? this.mirror.getId(EF(gU)) : this.mirror.getId(nU),
                  dU = tU(gU);
                if (-1 === NU || -1 === dU) return FU.addNode(gU);
                null !== (pU = aU) && void 0 !== pU || (aU = {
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
                  onSerialize: UU => {
                    sF(UU, this.mirror) && this.iframeManager.addIframe(UU), GF(UU, this.mirror) && this.stylesheetManager.trackLinkElement(UU), PF(UU) && !qF(UU, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(yU.shadowRoot(UU), this.doc)
                  },
                  onIframeLoad: (UU, uU) => {
                    this.iframeManager.attachIframe(UU, uU), this.shadowDomManager.observeAttachShadow(UU)
                  },
                  onIframeListenerRegistered: (UU, uU) => {
                    this.iframeManager.registerLoadListenerDisposer(UU, uU)
                  },
                  onStylesheetLoad: (UU, uU) => {
                    this.stylesheetManager.attachLinkElement(UU, uU)
                  }
                });
                const AU = FF(gU, aU);
                AU && (UU.push({
                  parentId: NU,
                  nextId: dU,
                  node: AU
                }), uU.add(AU.id))
              };
              for (const NU of this.mapRemoves) this.mapRemoves.delete(NU), this.mirror.removeNodeFromMap(NU);
              for (const NU of this.movedSet) QF(this.removesSubTreeCache, NU) && !this.movedSet.has(yU.parentNode(NU)) || gU(NU);
              for (const NU of this.addedSet) rF(this.droppedSet, NU) || QF(this.removesSubTreeCache, NU) ? rF(this.movedSet, NU) ? gU(NU) : this.droppedSet.add(NU) : gU(NU);
              let pU = null;
              for (; FU.length;) {
                let UU = null;
                if (pU) {
                  const uU = this.mirror.getId(yU.parentNode(pU.value)),
                    FU = tU(pU.value); - 1 !== uU && -1 !== FU && (UU = pU)
                }
                if (!UU) {
                  let uU = FU.tail;
                  for (; uU;) {
                    const FU = uU;
                    if (uU = uU.previous, FU) {
                      const uU = this.mirror.getId(yU.parentNode(FU.value));
                      if (-1 === tU(FU.value)) continue;
                      if (-1 !== uU) {
                        UU = FU;
                        break
                      } {
                        const uU = yU.parentNode(FU.value);
                        if (uU && uU.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const tU = yU.host(uU);
                          if (-1 !== this.mirror.getId(tU)) {
                            UU = FU;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!UU) {
                  for (; FU.head;) FU.removeNode(FU.head.value);
                  break
                }
                pU = UU.previous, FU.removeNode(UU.value), gU(UU.value)
              }
              const nU = {
                texts: this.texts.filter((UU => !this.isBlockedAtEmission(UU.node))).map((UU => {
                  const uU = UU.node,
                    FU = yU.parentNode(uU);
                  return FU && "TEXTAREA" === FU.tagName && this.genTextAreaValueMutation(FU), {
                    id: this.mirror.getId(uU),
                    value: UU.value
                  }
                })).filter((UU => !uU.has(UU.id))).filter((UU => this.mirror.has(UU.id))),
                attributes: this.attributes.filter((UU => !this.isBlockedAtEmission(UU.node))).map((UU => {
                  const {
                    attributes: uU
                  } = UU;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof uU.style) {
                    const FU = JSON.stringify(UU.styleDiff),
                      tU = JSON.stringify(UU._unchangedStyles);
                    uU.style.length > FU.length && (FU + tU).split("var(").length === uU.style.split("var(").length && (uU.style = UU.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [tU, aU] of Object.entries(uU))
                      if ("string" == typeof aU || null === aU) {
                        var FU;
                        uU[tU] = su({
                          element: UU.node,
                          name: tU,
                          value: aU,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (FU = this.generatedAttributes.get(UU.node)) || void 0 === FU ? void 0 : FU.has(tU)
                        })
                      } return {
                    id: this.mirror.getId(UU.node),
                    attributes: uU
                  }
                })).filter((UU => !uU.has(UU.id))).filter((UU => this.mirror.has(UU.id))),
                removes: this.removes,
                adds: UU
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (nU.texts.length || nU.attributes.length || nU.removes.length || nU.adds.length) && this.mutationCb(nU)
            })), au(this, "bufferBelongsToIframe", (UU => this.doc === UU.contentDocument)), au(this, "genTextAreaValueMutation", (UU => {
              let uU = this.attributeMap.get(UU);
              uU || (uU = {
                node: UU,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(uU), this.attributeMap.set(UU, uU));
              const FU = Array.from(yU.childNodes(UU), (UU => yU.textContent(UU) || "")).join("");
              uU.attributes.value = Cu({
                element: UU,
                maskInputOptions: this.maskInputOptions,
                tagName: UU.tagName,
                type: Pu(UU),
                value: FU,
                maskInputFn: this.maskInputFn
              })
            })), au(this, "processMutation", (UU => {
              if (!CF(UU.target, this.mirror, this.slimDOMOptions)) switch (UU.type) {
                case "characterData": {
                  const uU = yU.textContent(UU.target);
                  qF(UU.target, this.blockClass, this.blockSelector, !1) || uU === UU.oldValue || this.texts.push({
                    value: mu(UU.target, this.maskTextClass, this.maskTextSelector, !0) && uU ? this.maskTextFn ? this.maskTextFn(uU, bF(UU.target)) : uU.replace(/[\S]/g, "*") : uU,
                    node: UU.target
                  });
                  break
                }
                case "attributes": {
                  var uU;
                  const tU = UU.target,
                    aU = vu(tU.tagName),
                    gU = UU.attributeName,
                    pU = null !== (uU = UU.attributeNamespace) && void 0 !== uU ? uU : null;
                  let nU = function(UU, uU, FU) {
                      if (!FU) return uU;
                      const tU = UU.getAttributeNodeNS(FU, uU);
                      if (tU) return tU.name;
                      if ("http://www.w3.org/1999/xlink" === FU) return `xlink:${uU}`;
                      if ("http://www.w3.org/XML/1998/namespace" === FU) return `xml:${uU}`;
                      if ("http://www.w3.org/2000/xmlns/" === FU) return "xmlns" === uU ? uU : `xmlns:${uU}`;
                      const aU = UU.lookupPrefix(FU);
                      return aU ? `${aU}:${uU}` : uU
                    }(tU, gU, pU),
                    NU = pU ? tU.getAttributeNS(pU, gU) : UU.target.getAttribute(gU);
                  if ("value" === nU) {
                    const UU = tU,
                      uU = Pu(UU);
                    NU = Cu({
                      element: UU,
                      maskInputOptions: this.maskInputOptions,
                      tagName: tU.tagName,
                      type: uU,
                      value: NU,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (qF(UU.target, this.blockClass, this.blockSelector, !1) || NU === UU.oldValue) return;
                  let dU = this.attributeMap.get(UU.target);
                  const AU = "iframe" === aU && "src" === nU;
                  if (AU && !this.keepIframeSrcFn(NU) && tU.contentDocument) return;
                  if ("type" === nU && "input" === aU && "password" === (UU.oldValue || "").toLowerCase() && tU.setAttribute("data-rr-is-password", "true"), !Ou(aU, nU)) {
                    var FU;
                    dU || (dU = {
                      node: UU.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(dU), this.attributeMap.set(UU.target, dU));
                    const uU = lu(this.doc, aU, vu(nU), NU, tU, this.dataURLOptions);
                    if (AU && !this.keepIframeSrcFn(NU) && (nU = "rr_src"), dU.attributes[nU] = uU, null === (FU = this.generatedAttributes.get(UU.target)) || void 0 === FU || FU.delete(nU), "style" === nU) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (UU) {
                        this.unattachedDoc = this.doc
                      }
                      const uU = this.unattachedDoc.createElement("span"),
                        FU = tU.style;
                      UU.oldValue && (uU.style.cssText = UU.oldValue);
                      for (const UU of Array.from(FU)) {
                        const tU = FU.getPropertyValue(UU),
                          aU = FU.getPropertyPriority(UU);
                        tU !== uU.style.getPropertyValue(UU) || aU !== uU.style.getPropertyPriority(UU) ? dU.styleDiff[UU] = "" === aU ? tU : [tU, aU] : dU._unchangedStyles[UU] = [tU, aU]
                      }
                      for (const UU of Array.from(uU.style)) "" === FU.getPropertyValue(UU) && (dU.styleDiff[UU] = !1)
                    } else if ("open" === nU && "dialog" === aU) {
                      dU.attributes.rr_open_mode = tU.matches("dialog:modal") ? "modal" : "non-modal";
                      let uU = this.generatedAttributes.get(UU.target);
                      uU || (uU = new Set, this.generatedAttributes.set(UU.target, uU)), uU.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (qF(UU.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === UU.target.tagName) return void this.genTextAreaValueMutation(UU.target);
                  UU.addedNodes.forEach((uU => this.genAdds(uU, UU.target))), UU.removedNodes.forEach((uU => {
                    const FU = this.mirror.getId(uU),
                      tU = pu(UU.target) ? this.mirror.getId(yU.host(UU.target)) : this.mirror.getId(UU.target);
                    qF(UU.target, this.blockClass, this.blockSelector, !1) || CF(uU, this.mirror, this.slimDOMOptions) || ! function(UU, uU) {
                      return -1 !== uU.getId(UU)
                    }(uU, this.mirror) || (this.addedSet.has(uU) ? (jF(this.addedSet, uU), this.droppedSet.add(uU)) : this.addedSet.has(UU.target) && -1 === FU || vF(UU.target, this.mirror) || (this.movedSet.has(uU) && this.movedMap[SF(FU, tU)] ? jF(this.movedSet, uU) : (this.removes.push({
                      parentId: tU,
                      id: FU,
                      isShadow: !(!pu(UU.target) || !nu(UU.target)) || void 0
                    }), function(UU, uU) {
                      const FU = [UU];
                      for (; FU.length;) {
                        const UU = FU.pop();
                        uU.has(UU) || (uU.add(UU), yU.childNodes(UU).forEach((UU => FU.push(UU))))
                      }
                    }(uU, this.removesSubTreeCache))), this.mapRemoves.add(uU))
                  }))
              }
            })), au(this, "genAdds", ((UU, uU) => {
              if (!this.processedNodeManager.inOtherBuffer(UU, this)) {
                if (this.addedSet.has(UU)) return this.addedSet.delete(UU), void this.addedSet.add(UU);
                if (!this.movedSet.has(UU)) {
                  if (this.mirror.hasNode(UU)) {
                    if (CF(UU, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(UU);
                    let FU = null;
                    uU && this.mirror.hasNode(uU) && (FU = this.mirror.getId(uU)), FU && -1 !== FU && (this.movedMap[SF(this.mirror.getId(UU), FU)] = !0)
                  } else this.addedSet.add(UU), this.droppedSet.delete(UU);
                  if (!qF(UU, this.blockClass, this.blockSelector, !1)) {
                    if (UU.nodeType === UU.TEXT_NODE) return;
                    const uU = yU.childNodes(UU);
                    for (let UU = 0, FU = uU.length; FU > UU; UU++) {
                      const FU = uU[UU];
                      FU && this.genAdds(FU)
                    }
                    if (PF(UU)) {
                      const uU = yU.childNodes(yU.shadowRoot(UU));
                      for (let FU = 0, tU = uU.length; tU > FU; FU++) {
                        const tU = uU[FU];
                        tU && (this.processedNodeManager.add(tU, this), this.genAdds(tU, UU))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(UU) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((uU => {
              this[uU] = UU[uU]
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
            for (const UU of this.mapRemoves) this.mapRemoves.delete(UU), this.mirror.removeNodeFromMap(UU)
          }
          isBlockedAtEmission(UU) {
            const uU = this.blockClass,
              FU = uU && "string" != typeof uU && (uU.global || uU.sticky) ? new RegExp(uU) : null;
            for (; UU;) {
              if (FU && (FU.lastIndex = 0), qF(UU, FU || uU, this.blockSelector, !0)) return !0;
              const tU = "getRootNode" in UU ? yU.getRootNode(UU) : null;
              UU = (null == tU ? void 0 : tU.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? yU.host(tU) : null
            }
            return !1
          }
        };

      function jF(UU, uU) {
        const FU = [uU];
        for (; FU.length;) {
          const uU = FU.pop();
          if (UU.delete(uU), uU.nodeType === uU.TEXT_NODE) continue;
          const tU = yU.childNodes(uU);
          for (let UU = 0, aU = tU.length; aU > UU; UU++) {
            const uU = tU[UU];
            uU && FU.push(uU)
          }
        }
      }

      function QF(UU, uU, FU) {
        return 0 !== UU.size && function(UU, uU) {
          const FU = yU.parentNode(uU);
          return !!FU && UU.has(FU)
        }(UU, uU)
      }

      function rF(UU, uU) {
        if (0 === UU.size) return !1;
        let FU = yU.parentNode(uU);
        for (; FU;) {
          if (UU.has(FU)) return !0;
          FU = yU.parentNode(FU)
        }
        return !1
      }
      var IF = function(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return zF ? function() {
            try {
              return UU(...arguments)
            } catch (UU) {
              if (zF && !0 === zF(UU, uU)) return;
              throw UU
            }
          } : UU
        },
        kF = [];

      function BF(UU) {
        try {
          if ("composedPath" in UU) {
            const uU = UU.composedPath();
            if (uU.length) return uU[0]
          } else if ("path" in UU && UU.path.length) return UU.path[0]
        } catch (UU) {}
        return UU && UU.target
      }

      function MF(UU, uU) {
        const FU = new ZF;
        let tU;
        FU.init(UU);
        try {
          tU = new(hU())(IF(FU.processMutations.bind(FU)));
          const aU = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return UU.attributeFilter && UU.attributeFilter.length > 0 && (aU.attributeFilter = UU.attributeFilter), tU.observe(uU, aU), kF.push(FU), {
            observer: tU,
            buffer: FU
          }
        } catch (UU) {
          try {
            null == tU || tU.disconnect(), FU.destroy(), FU.reset()
          } catch (UU) {}
          throw UU
        }
      }

      function XF(UU) {
        let {
          scrollCb: uU,
          doc: FU,
          mirror: tU,
          blockClass: aU,
          blockSelector: gU,
          sampling: pU
        } = UU;
        const nU = new Map,
          NU = UU => {
            const pU = BF(UU);
            if (!pU || qF(pU, aU, gU, !0)) return;
            const NU = tU.getId(pU);
            let dU, AU;
            if (pU === FU && FU.defaultView) {
              const UU = xF(FU.defaultView);
              dU = UU.left, AU = UU.top
            } else dU = pU.scrollLeft, AU = pU.scrollTop;
            const oU = `${dU},${AU}`;
            nU.get(NU) !== oU && (nU.set(NU, oU), uU({
              id: NU,
              x: dU,
              y: AU
            }))
          },
          dU = [gF("scroll", IF(oF(IF((UU => NU(UU))), pU.scroll || 100)), FU)];
        return "onscrollend" in FU && dU.push(gF("scrollend", IF(NU), FU)), () => dU.forEach((UU => UU()))
      }

      function RF(UU, uU) {
        for (let FU = kF.length - 1; FU >= 0; FU--) {
          const tU = kF[FU];
          if (!tU) continue;
          let aU = tU.bufferBelongsToIframe(UU);
          !aU && uU && uU.has(tU.bufferDoc()) && (aU = !0), aU && (tU.reset(), kF.splice(FU, 1))
        }
      }
      var fF = ["INPUT", "TEXTAREA", "SELECT"],
        lF = new WeakMap;

      function OF(UU) {
        return function UU(uU, FU) {
          if (YF("CSSGroupingRule") && uU.parentRule instanceof CSSGroupingRule || YF("CSSMediaRule") && uU.parentRule instanceof CSSMediaRule || YF("CSSSupportsRule") && uU.parentRule instanceof CSSSupportsRule || YF("CSSConditionRule") && uU.parentRule instanceof CSSConditionRule) {
            const tU = Array.from(uU.parentRule.cssRules).indexOf(uU);
            return FU.unshift(tU), UU(uU.parentRule, FU)
          }
          if (uU.parentStyleSheet) {
            const UU = Array.from(uU.parentStyleSheet.cssRules).indexOf(uU);
            FU.unshift(UU)
          }
          return FU
        }(UU, [])
      }

      function TF(UU, uU, FU) {
        let tU, aU;
        return UU ? (UU.ownerNode ? tU = uU.getId(UU.ownerNode) : aU = FU.getId(UU), {
          styleId: aU,
          id: tU
        }) : {}
      }

      function HF(UU, uU) {
        let {
          mirror: FU,
          stylesheetManager: tU
        } = UU;
        var aU, gU;
        let pU = null;
        pU = FU.getId("#document" === uU.nodeName ? uU : yU.host(uU));
        const nU = "#document" === uU.nodeName ? null === (aU = uU.defaultView) || void 0 === aU ? void 0 : aU.Document : null === (gU = uU.ownerDocument) || void 0 === gU || null === (gU = gU.defaultView) || void 0 === gU ? void 0 : gU.ShadowRoot,
          NU = (null == nU ? void 0 : nU.prototype) ? Object.getOwnPropertyDescriptor(null == nU ? void 0 : nU.prototype, "adoptedStyleSheets") : void 0;
        return null !== pU && -1 !== pU && nU && NU ? (Object.defineProperty(uU, "adoptedStyleSheets", {
          configurable: NU.configurable,
          enumerable: NU.enumerable,
          get() {
            var UU;
            return null === (UU = NU.get) || void 0 === UU ? void 0 : UU.call(this)
          },
          set(UU) {
            let uU;
            try {
              var FU;
              uU = null === (FU = NU.set) || void 0 === FU ? void 0 : FU.call(this, UU)
            } catch (UU) {
              if (UU && "object" == typeof UU && "NotAllowedError" === UU.name) return;
              throw UU
            }
            if (null !== pU && -1 !== pU) try {
              tU.adoptStyleSheets(UU, pU)
            } catch (UU) {}
            return uU
          }
        }), IF((() => {
          Object.defineProperty(uU, "adoptedStyleSheets", {
            configurable: NU.configurable,
            enumerable: NU.enumerable,
            get: NU.get,
            set: NU.set
          })
        }))) : () => {}
      }
      var mF = new Set;

      function wF(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const FU = UU.doc.defaultView;
        if (!FU) return () => {};
        let aU, gU;
        ! function(UU, uU) {
          const {
            mutationCb: FU,
            mousemoveCb: tU,
            mouseInteractionCb: aU,
            scrollCb: gU,
            viewportResizeCb: pU,
            inputCb: nU,
            mediaInteractionCb: NU,
            styleSheetRuleCb: dU,
            styleDeclarationCb: AU,
            canvasMutationCb: oU,
            fontCb: WU,
            selectionCb: KU,
            customElementCb: xU
          } = UU;
          UU.mutationCb = function() {
            uU.mutation && uU.mutation(...arguments), FU(...arguments)
          }, UU.mousemoveCb = function() {
            uU.mousemove && uU.mousemove(...arguments), tU(...arguments)
          }, UU.mouseInteractionCb = function() {
            uU.mouseInteraction && uU.mouseInteraction(...arguments), aU(...arguments)
          }, UU.scrollCb = function() {
            uU.scroll && uU.scroll(...arguments), gU(...arguments)
          }, UU.viewportResizeCb = function() {
            uU.viewportResize && uU.viewportResize(...arguments), pU(...arguments)
          }, UU.inputCb = function() {
            uU.input && uU.input(...arguments), nU(...arguments)
          }, UU.mediaInteractionCb = function() {
            uU.mediaInteaction && uU.mediaInteaction(...arguments), NU(...arguments)
          }, UU.styleSheetRuleCb = function() {
            uU.styleSheetRule && uU.styleSheetRule(...arguments), dU(...arguments)
          }, UU.styleDeclarationCb = function() {
            uU.styleDeclaration && uU.styleDeclaration(...arguments), AU(...arguments)
          }, UU.canvasMutationCb = function() {
            uU.canvasMutation && uU.canvasMutation(...arguments), oU(...arguments)
          }, UU.fontCb = function() {
            uU.font && uU.font(...arguments), WU(...arguments)
          }, UU.selectionCb = function() {
            uU.selection && uU.selection(...arguments), KU(...arguments)
          }, UU.customElementCb = function() {
            uU.customElement && uU.customElement(...arguments), xU(...arguments)
          }
        }(UU, uU);
        const pU = [],
          nU = IF((() => {
            try {
              if (gU) try {
                gU.destroy(), gU.reset()
              } finally {
                const UU = kF.indexOf(gU); - 1 !== UU && kF.splice(UU, 1)
              }
              UU.shadowDomManager.resetForDoc(UU.doc), null == aU || aU.disconnect()
            } finally {
              NF(pU)
            }
          })),
          oU = (UU, uU) => {
            const FU = IF((() => {
              try {
                return uU()
              } catch (uU) {
                throw mF.add(UU), uU
              }
            }))();
            "function" == typeof FU && pU.push(FU)
          };
        try {
          if (UU.recordDOM && oU("mutation", (() => {
              const uU = MF(UU, UU.doc);
              aU = uU.observer, gU = uU.buffer
            })), oU("move", (() => function(UU) {
              let {
                mousemoveCb: uU,
                sampling: FU,
                doc: tU,
                mirror: aU
              } = UU;
              if (!1 === FU.mousemove) return () => {};
              const gU = "number" == typeof FU.mousemove ? FU.mousemove : 50,
                pU = "number" == typeof FU.mousemoveCallback ? FU.mousemoveCallback : 500;
              let nU, dU = [];
              const AU = oF(IF((UU => {
                  const FU = Date.now() - nU;
                  uU(dU.map((UU => (UU.timeOffset -= FU, UU))), UU), dU = [], nU = null
                })), pU),
                oU = IF(oF(IF((UU => {
                  const uU = BF(UU),
                    {
                      clientX: FU,
                      clientY: tU
                    } = iF(UU) ? UU.changedTouches[0] : UU;
                  nU || (nU = KF()), dU.push({
                    x: FU,
                    y: tU,
                    id: aU.getId(uU),
                    timeOffset: KF() - nU
                  }), AU("undefined" != typeof DragEvent && UU instanceof DragEvent ? NU.Drag : UU instanceof MouseEvent ? NU.MouseMove : NU.TouchMove)
                })), gU, {
                  trailing: !1
                })),
                WU = [gF("mousemove", oU, tU), gF("touchmove", oU, tU), gF("drag", oU, tU)];
              return IF((() => {
                WU.forEach((UU => UU()))
              }))
            }(UU))), oU("mouseInteraction", (() => function(UU) {
              let {
                mouseInteractionCb: uU,
                doc: FU,
                mirror: aU,
                blockClass: gU,
                blockSelector: pU,
                sampling: nU
              } = UU;
              if (!1 === nU.mouseInteraction) return () => {};
              const NU = !0 === nU.mouseInteraction || void 0 === nU.mouseInteraction ? {} : nU.mouseInteraction,
                oU = [];
              let WU = null;
              return Object.keys(dU).filter((UU => Number.isNaN(Number(UU)) && !UU.endsWith("_Departed") && !1 !== NU[UU])).forEach((UU => {
                let nU = vu(UU);
                const NU = (UU => FU => {
                  const nU = BF(FU);
                  if (qF(nU, gU, pU, !0)) return;
                  let NU = null,
                    oU = UU;
                  if ("pointerType" in FU) {
                    switch (FU.pointerType) {
                      case "mouse":
                        NU = AU.Mouse;
                        break;
                      case "touch":
                        NU = AU.Touch;
                        break;
                      case "pen":
                        NU = AU.Pen
                    }
                    NU === AU.Touch && (dU[UU] === dU.MouseDown ? oU = "TouchStart" : dU[UU] === dU.MouseUp && (oU = "TouchEnd"))
                  } else iF(FU) && (NU = AU.Touch);
                  null !== NU ? (WU = NU, (oU.startsWith("Touch") && NU === AU.Touch || oU.startsWith("Mouse") && NU === AU.Mouse) && (NU = null)) : dU[UU] === dU.Click && (NU = WU, WU = null);
                  const KU = iF(FU) ? FU.changedTouches[0] : FU;
                  if (!KU) return;
                  const xU = aU.getId(nU),
                    {
                      clientX: LU,
                      clientY: eU
                    } = KU;
                  IF(uU)(tU({
                    type: dU[oU],
                    id: xU,
                    x: LU,
                    y: eU
                  }, null !== NU && {
                    pointerType: NU
                  }))
                })(UU);
                if (window.PointerEvent) switch (dU[UU]) {
                  case dU.MouseDown:
                  case dU.MouseUp:
                    nU = nU.replace("mouse", "pointer");
                    break;
                  case dU.TouchStart:
                  case dU.TouchEnd:
                    return
                }
                oU.push(gF(nU, NU, FU))
              })), IF((() => {
                oU.forEach((UU => UU()))
              }))
            }(UU))), oU("scroll", (() => XF(UU))), oU("viewportResize", (() => function(UU, uU) {
              let {
                viewportResizeCb: FU
              } = UU, {
                win: tU
              } = uU, aU = -1, gU = -1;
              return gF("resize", IF(oF(IF((() => {
                const UU = LF(),
                  uU = eF();
                aU === UU && gU === uU || (FU({
                  width: Number(uU),
                  height: Number(UU)
                }), aU = UU, gU = uU)
              })), 200)), tU)
            }(UU, {
              win: FU
            }))), oU("input", (() => function(UU) {
              let {
                inputCb: uU,
                doc: FU,
                mirror: aU,
                blockClass: gU,
                blockSelector: pU,
                ignoreClass: nU,
                ignoreSelector: NU,
                maskInputOptions: dU,
                maskInputFn: AU,
                sampling: oU,
                userTriggeredOnInput: WU
              } = UU;

              function KU(UU) {
                let uU = BF(UU);
                const tU = UU.isTrusted,
                  aU = FU.defaultView;
                if (uU && aU && !(uU instanceof aU.HTMLElement)) return;
                const oU = uU && uU.tagName;
                if (uU && "OPTION" === oU && (uU = yU.parentElement(uU)), !uU || !oU || 0 > fF.indexOf(oU) || qF(uU, gU, pU, !0)) return;
                if (uU.classList.contains(nU) || NU && uU.matches(NU)) return;
                let KU = uU.value,
                  LU = !1;
                const eU = Pu(uU) || "";
                "radio" === eU || "checkbox" === eU ? LU = uU.checked : (dU[oU.toLowerCase()] || dU[eU]) && (KU = Cu({
                  element: uU,
                  maskInputOptions: dU,
                  tagName: oU,
                  type: eU,
                  value: KU,
                  maskInputFn: AU
                })), xU(uU, WU ? {
                  text: KU,
                  isChecked: LU,
                  userTriggered: tU
                } : {
                  text: KU,
                  isChecked: LU
                });
                const bU = uU.name;
                "radio" === eU && bU && LU && FU.querySelectorAll(`input[type="radio"][name="${bU}"]`).forEach((UU => {
                  if (UU !== uU) {
                    const uU = UU.value;
                    xU(UU, WU ? {
                      text: uU,
                      isChecked: !LU,
                      userTriggered: !1
                    } : {
                      text: uU,
                      isChecked: !LU
                    })
                  }
                }))
              }

              function xU(UU, FU) {
                const gU = lF.get(UU);
                if (!gU || gU.text !== FU.text || gU.isChecked !== FU.isChecked) {
                  lF.set(UU, FU);
                  const gU = aU.getId(UU);
                  IF(uU)(tU(tU({}, FU), {}, {
                    id: gU
                  }))
                }
              }
              const LU = ("last" === oU.input ? ["change"] : ["input", "change"]).map((UU => gF(UU, IF(KU), FU))),
                eU = FU.defaultView;
              if (!eU) return () => {
                LU.forEach((UU => UU()))
              };
              const bU = eU.Object.getOwnPropertyDescriptor(eU.HTMLInputElement.prototype, "value");
              return bU && bU.set && LU.push(...[
                [eU.HTMLInputElement.prototype, "value"],
                [eU.HTMLInputElement.prototype, "checked"],
                [eU.HTMLSelectElement.prototype, "value"],
                [eU.HTMLTextAreaElement.prototype, "value"],
                [eU.HTMLSelectElement.prototype, "selectedIndex"],
                [eU.HTMLOptionElement.prototype, "selected"]
              ].map((UU => WF(UU[0], UU[1], {
                set() {
                  IF(KU)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, eU)))), IF((() => {
                NF(LU)
              }))
            }(UU))), oU("mediaInteraction", (() => function(UU) {
              let {
                mediaInteractionCb: uU,
                blockClass: FU,
                blockSelector: tU,
                mirror: aU,
                sampling: gU,
                doc: pU
              } = UU;
              const nU = IF((UU => oF(IF((gU => {
                  const pU = BF(gU);
                  if (!pU || qF(pU, FU, tU, !0)) return;
                  const {
                    currentTime: nU,
                    volume: NU,
                    muted: dU,
                    playbackRate: AU,
                    loop: oU
                  } = pU;
                  uU({
                    type: UU,
                    id: aU.getId(pU),
                    currentTime: nU,
                    volume: NU,
                    muted: dU,
                    playbackRate: AU,
                    loop: oU
                  })
                })), gU.media || 500))),
                NU = [gF("play", nU(WU.Play), pU), gF("pause", nU(WU.Pause), pU), gF("seeked", nU(WU.Seeked), pU), gF("volumechange", nU(WU.VolumeChange), pU), gF("ratechange", nU(WU.RateChange), pU)];
              return IF((() => {
                NU.forEach((UU => UU()))
              }))
            }(UU))), UU.recordDOM) {
            const uU = function(UU) {
              const uU = new Map,
                FU = new Set;
              let tU = !0;
              const aU = UU => {
                  if (tU) try {
                    UU()
                  } catch (UU) {}
                },
                gU = UU => {
                  var FU;
                  const tU = uU.get(UU);
                  if (tU) {
                    for (; null === (FU = tU[0]) || void 0 === FU ? void 0 : FU.ready;) {
                      const UU = tU.shift();
                      (null == UU ? void 0 : UU.emit) && aU(UU.emit)
                    }
                    0 === tU.length && uU.delete(UU)
                  }
                };
              return {
                queueMutation(UU, FU) {
                  if (!UU) return void aU(FU);
                  const tU = uU.get(UU);
                  tU ? (tU.push({
                    emit: FU,
                    ready: !0
                  }), gU(UU)) : aU(FU)
                },
                queuePendingMutation(pU, nU, NU) {
                  if (!tU) return () => {};
                  let dU = uU.get(pU);
                  dU || (dU = [], uU.set(pU, dU));
                  const AU = {
                    emit: nU,
                    ready: !1
                  };
                  dU.push(AU);
                  let oU, WU = !1,
                    KU = !1;
                  const xU = () => {
                    WU || KU || (WU = !0, void 0 !== oU && FU.delete(oU), AU.ready = !0, AU.emit = void 0, gU(pU))
                  };
                  try {
                    oU = UU.setTimeout(xU, 5e3), WU || KU ? UU.clearTimeout(oU) : FU.add(oU)
                  } catch (UU) {
                    xU()
                  }
                  return uU => {
                    !KU && tU && (KU = !0, void 0 !== oU && (UU.clearTimeout(oU), FU.delete(oU)), WU ? uU && aU(NU) : (AU.ready = !0, uU || (AU.emit = void 0), gU(pU)))
                  }
                },
                reset() {
                  tU = !1, FU.forEach((uU => UU.clearTimeout(uU))), FU.clear(), uU.clear()
                }
              }
            }(FU);
            pU.push(uU.reset), oU("styleSheet", (() => function(UU, uU) {
              let {
                styleSheetRuleCb: FU,
                mirror: tU,
                stylesheetManager: aU
              } = UU, {
                win: gU,
                mutationQueue: pU
              } = uU;
              if (!gU.CSSStyleSheet || !gU.CSSStyleSheet.prototype) return () => {};
              const nU = gU.CSSStyleSheet.prototype.insertRule;
              gU.CSSStyleSheet.prototype.insertRule = new Proxy(nU, {
                apply: IF(((UU, uU, gU) => {
                  const [nU] = gU, NU = UU.apply(uU, gU);
                  aU.onCssomSheetMutation(uU);
                  const {
                    id: dU,
                    styleId: AU
                  } = TF(uU, tU, aU.styleMirror);
                  return (dU && -1 !== dU || AU && -1 !== AU) && pU.queueMutation(uU, (() => FU({
                    id: dU,
                    styleId: AU,
                    adds: [{
                      rule: nU,
                      index: NU
                    }]
                  }))), NU
                }), "host")
              }), gU.CSSStyleSheet.prototype.addRule = function(UU, uU) {
                let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return gU.CSSStyleSheet.prototype.insertRule.apply(this, [`${UU} { ${uU} }`, FU])
              };
              const NU = gU.CSSStyleSheet.prototype.deleteRule;
              let dU, AU;
              gU.CSSStyleSheet.prototype.deleteRule = new Proxy(NU, {
                apply: IF(((UU, uU, gU) => {
                  const [nU] = gU, NU = UU.apply(uU, gU);
                  aU.onCssomSheetMutation(uU);
                  const {
                    id: dU,
                    styleId: AU
                  } = TF(uU, tU, aU.styleMirror);
                  return (dU && -1 !== dU || AU && -1 !== AU) && pU.queueMutation(uU, (() => FU({
                    id: dU,
                    styleId: AU,
                    removes: [{
                      index: nU
                    }]
                  }))), NU
                }), "host")
              }), gU.CSSStyleSheet.prototype.removeRule = function(UU) {
                return gU.CSSStyleSheet.prototype.deleteRule.apply(this, [UU])
              }, gU.CSSStyleSheet.prototype.replace && (dU = gU.CSSStyleSheet.prototype.replace, gU.CSSStyleSheet.prototype.replace = new Proxy(dU, {
                apply: IF(((UU, uU, gU) => {
                  const [nU] = gU, NU = UU.apply(uU, gU);
                  try {
                    const UU = null == NU ? void 0 : NU.then;
                    if (uU.ownerNode || !NU || "function" != typeof UU) return NU;
                    aU.onCssomSheetMutation(uU);
                    const {
                      id: gU,
                      styleId: dU
                    } = TF(uU, tU, aU.styleMirror);
                    if (!(gU && -1 !== gU || dU && -1 !== dU)) return NU;
                    const AU = pU.queuePendingMutation(uU, (() => FU({
                      id: gU,
                      styleId: dU,
                      replace: nU
                    })), (() => {
                      const UU = ou(uU);
                      null !== UU && FU({
                        id: gU,
                        styleId: dU,
                        replace: UU
                      })
                    }));
                    try {
                      UU.call(NU, (() => AU(!0)), (() => AU(!1)))
                    } catch (FU) {
                      AU(!1)
                    }
                  } catch (FU) {}
                  return NU
                }), "host")
              })), gU.CSSStyleSheet.prototype.replaceSync && (AU = gU.CSSStyleSheet.prototype.replaceSync, gU.CSSStyleSheet.prototype.replaceSync = new Proxy(AU, {
                apply: IF(((UU, uU, gU) => {
                  const [nU] = gU, NU = UU.apply(uU, gU);
                  aU.onCssomSheetMutation(uU);
                  const {
                    id: dU,
                    styleId: AU
                  } = TF(uU, tU, aU.styleMirror);
                  return (dU && -1 !== dU || AU && -1 !== AU) && pU.queueMutation(uU, (() => FU({
                    id: dU,
                    styleId: AU,
                    replaceSync: nU
                  }))), NU
                }), "host")
              }));
              const oU = {};
              VF("CSSGroupingRule") ? oU.CSSGroupingRule = gU.CSSGroupingRule : (VF("CSSMediaRule") && (oU.CSSMediaRule = gU.CSSMediaRule), VF("CSSConditionRule") && (oU.CSSConditionRule = gU.CSSConditionRule), VF("CSSSupportsRule") && (oU.CSSSupportsRule = gU.CSSSupportsRule));
              const WU = {};
              return Object.entries(oU).forEach((UU => {
                let [uU, gU] = UU;
                WU[uU] = {
                  insertRule: gU.prototype.insertRule,
                  deleteRule: gU.prototype.deleteRule
                }, gU.prototype.insertRule = new Proxy(WU[uU].insertRule, {
                  apply: IF(((UU, uU, gU) => {
                    const [nU] = gU, NU = UU.apply(uU, gU);
                    aU.onCssomSheetMutation(uU.parentStyleSheet);
                    const {
                      id: dU,
                      styleId: AU
                    } = TF(uU.parentStyleSheet, tU, aU.styleMirror);
                    if (uU.parentStyleSheet && (dU && -1 !== dU || AU && -1 !== AU)) {
                      const UU = [...OF(uU), NU];
                      pU.queueMutation(uU.parentStyleSheet, (() => FU({
                        id: dU,
                        styleId: AU,
                        adds: [{
                          rule: nU,
                          index: UU
                        }]
                      })))
                    }
                    return NU
                  }), "host")
                }), gU.prototype.deleteRule = new Proxy(WU[uU].deleteRule, {
                  apply: IF(((UU, uU, gU) => {
                    const [nU] = gU, NU = UU.apply(uU, gU);
                    aU.onCssomSheetMutation(uU.parentStyleSheet);
                    const {
                      id: dU,
                      styleId: AU
                    } = TF(uU.parentStyleSheet, tU, aU.styleMirror);
                    if (uU.parentStyleSheet && (dU && -1 !== dU || AU && -1 !== AU)) {
                      const UU = [...OF(uU), nU];
                      pU.queueMutation(uU.parentStyleSheet, (() => FU({
                        id: dU,
                        styleId: AU,
                        removes: [{
                          index: UU
                        }]
                      })))
                    }
                    return NU
                  }), "host")
                })
              })), IF((() => {
                gU.CSSStyleSheet.prototype.insertRule = nU, gU.CSSStyleSheet.prototype.deleteRule = NU, dU && (gU.CSSStyleSheet.prototype.replace = dU), AU && (gU.CSSStyleSheet.prototype.replaceSync = AU), Object.entries(oU).forEach((UU => {
                  let [uU, FU] = UU;
                  FU.prototype.insertRule = WU[uU].insertRule, FU.prototype.deleteRule = WU[uU].deleteRule
                }))
              }))
            }(UU, {
              win: FU,
              mutationQueue: uU
            }))), oU("adoptedStyleSheet", (() => HF(UU, UU.doc))), oU("styleDeclaration", (() => function(UU, uU) {
              let {
                styleDeclarationCb: FU,
                mirror: tU,
                ignoreCSSAttributes: aU,
                stylesheetManager: gU
              } = UU, {
                win: pU,
                mutationQueue: nU
              } = uU;
              const NU = pU.CSSStyleDeclaration.prototype.setProperty;
              pU.CSSStyleDeclaration.prototype.setProperty = new Proxy(NU, {
                apply: IF(((UU, uU, pU) => {
                  var NU;
                  const [dU, AU, oU] = pU, WU = UU.apply(uU, pU);
                  if (aU.has(dU)) return WU;
                  const KU = null === (NU = uU.parentRule) || void 0 === NU ? void 0 : NU.parentStyleSheet;
                  gU.onCssomSheetMutation(KU);
                  const {
                    id: xU,
                    styleId: LU
                  } = TF(KU, tU, gU.styleMirror);
                  if (xU && -1 !== xU || LU && -1 !== LU) {
                    const UU = OF(uU.parentRule);
                    nU.queueMutation(KU, (() => FU({
                      id: xU,
                      styleId: LU,
                      set: {
                        property: dU,
                        value: AU,
                        priority: oU
                      },
                      index: UU
                    })))
                  }
                  return WU
                }), "host")
              });
              const dU = pU.CSSStyleDeclaration.prototype.removeProperty;
              return pU.CSSStyleDeclaration.prototype.removeProperty = new Proxy(dU, {
                apply: IF(((UU, uU, pU) => {
                  var NU;
                  const [dU] = pU, AU = UU.apply(uU, pU);
                  if (aU.has(dU)) return AU;
                  const oU = null === (NU = uU.parentRule) || void 0 === NU ? void 0 : NU.parentStyleSheet;
                  gU.onCssomSheetMutation(oU);
                  const {
                    id: WU,
                    styleId: KU
                  } = TF(oU, tU, gU.styleMirror);
                  if (WU && -1 !== WU || KU && -1 !== KU) {
                    const UU = OF(uU.parentRule);
                    nU.queueMutation(oU, (() => FU({
                      id: WU,
                      styleId: KU,
                      remove: {
                        property: dU
                      },
                      index: UU
                    })))
                  }
                  return AU
                }), "host")
              }), IF((() => {
                pU.CSSStyleDeclaration.prototype.setProperty = NU, pU.CSSStyleDeclaration.prototype.removeProperty = dU
              }))
            }(UU, {
              win: FU,
              mutationQueue: uU
            }))), UU.collectFonts && oU("font", (() => function(UU) {
              let {
                fontCb: uU,
                doc: FU
              } = UU;
              const tU = FU.defaultView;
              if (!tU) return () => {};
              const aU = [],
                gU = new WeakMap,
                pU = tU.FontFace;
              tU.FontFace = function(UU, uU, FU) {
                const tU = new pU(UU, uU, FU);
                return gU.set(tU, {
                  family: UU,
                  buffer: "string" != typeof uU,
                  descriptors: FU,
                  fontSource: "string" == typeof uU ? uU : JSON.stringify(Array.from(new Uint8Array(uU)))
                }), tU
              };
              const nU = EU(FU.fonts, "add", (function(UU) {
                return function(FU) {
                  return setTimeout(IF((() => {
                    const UU = gU.get(FU);
                    UU && (uU(UU), gU.delete(FU))
                  })), 0), UU.apply(this, [FU])
                }
              }));
              return aU.push((() => {
                tU.FontFace = pU
              })), aU.push(nU), IF((() => {
                aU.forEach((UU => UU()))
              }))
            }(UU)))
          }
          oU("selection", (() => function(UU) {
            const {
              doc: uU,
              mirror: FU,
              blockClass: tU,
              blockSelector: aU,
              selectionCb: gU
            } = UU;
            let pU = !0;
            const nU = IF((() => {
              const UU = uU.getSelection();
              if (!UU || pU && (null == UU ? void 0 : UU.isCollapsed)) return;
              pU = UU.isCollapsed || !1;
              const nU = [],
                NU = UU.rangeCount || 0;
              for (let uU = 0; NU > uU; uU++) {
                const {
                  startContainer: gU,
                  startOffset: pU,
                  endContainer: NU,
                  endOffset: dU
                } = UU.getRangeAt(uU);
                qF(gU, tU, aU, !0) || qF(NU, tU, aU, !0) || nU.push({
                  start: FU.getId(gU),
                  startOffset: pU,
                  end: FU.getId(NU),
                  endOffset: dU
                })
              }
              gU({
                Ie: nU
              })
            }));
            return nU(), gF("selectionchange", nU)
          }(UU))), oU("customElement", (() => function(UU) {
            let {
              doc: uU,
              customElementCb: FU
            } = UU;
            const tU = uU.defaultView;
            return tU && tU.customElements ? EU(tU.customElements, "define", (function(UU) {
              return function(uU, tU, aU) {
                try {
                  FU({
                    define: {
                      name: uU
                    }
                  })
                } catch (UU) {
                  console.warn(`Custom element callback failed for ${uU}`)
                }
                return UU.apply(this, [uU, tU, aU])
              }
            })) : () => {}
          }(UU)));
          for (const uU of UU.plugins) oU(`plugin:${uU.name}`, (() => uU.observer(uU.callback, FU, uU.options)))
        } catch (UU) {
          try {
            nU()
          } catch (UU) {}
          throw UU
        }
        return nU
      }

      function YF(UU) {
        return void 0 !== window[UU]
      }

      function VF(UU) {
        return Boolean(void 0 !== window[UU] && window[UU].prototype && "insertRule" in window[UU].prototype && "deleteRule" in window[UU].prototype)
      }
      var DF = class {
          constructor(UU) {
            au(this, "generateIdFn", void 0), au(this, "iframeRemoteIdToLocalIdMap", new WeakMap), au(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = UU
          }
          getId(UU, uU, FU, tU) {
            if (0 > uU) return uU;
            const aU = FU || this.getRemoteIdToLocalIdMap(UU),
              gU = tU || this.getLocalIdToRemoteIdMap(UU);
            let pU = aU.get(uU);
            return void 0 === pU && (pU = this.generateIdFn(), aU.set(uU, pU), gU.set(pU, uU)), pU
          }
          getIds(UU, uU) {
            const FU = this.getRemoteIdToLocalIdMap(UU),
              tU = this.getLocalIdToRemoteIdMap(UU);
            return uU.map((uU => this.getId(UU, uU, FU, tU)))
          }
          getRemoteId(UU, uU, FU) {
            var tU;
            return "number" != typeof uU || 0 > uU ? uU : null !== (tU = (FU || this.getLocalIdToRemoteIdMap(UU)).get(uU)) && void 0 !== tU ? tU : -1
          }
          getRemoteIds(UU, uU) {
            const FU = this.getLocalIdToRemoteIdMap(UU);
            return uU.map((uU => this.getRemoteId(UU, uU, FU)))
          }
          reset(UU) {
            if (!UU) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(UU), this.iframeLocalIdToRemoteIdMap.delete(UU)
          }
          getRemoteIdToLocalIdMap(UU) {
            let uU = this.iframeRemoteIdToLocalIdMap.get(UU);
            return uU || (uU = new Map, this.iframeRemoteIdToLocalIdMap.set(UU, uU)), uU
          }
          getLocalIdToRemoteIdMap(UU) {
            let uU = this.iframeLocalIdToRemoteIdMap.get(UU);
            return uU || (uU = new Map, this.iframeLocalIdToRemoteIdMap.set(UU, uU)), uU
          }
        },
        Ut = class {
          constructor(UU) {
            au(this, "iframes", new WeakMap), au(this, "crossOriginIframeMap", new WeakMap), au(this, "crossOriginIframeMirror", new DF(ru)), au(this, "crossOriginIframeStyleMirror", void 0), au(this, "crossOriginIframeRootIdMap", new WeakMap), au(this, "mirror", void 0), au(this, "mutationCb", void 0), au(this, "wrappedEmit", void 0), au(this, "loadListener", void 0), au(this, "pageHideListener", void 0), au(this, "stylesheetManager", void 0), au(this, "recordCrossOriginIframes", void 0), au(this, "messageHandler", void 0), au(this, "nestedIframeListeners", new Map), au(this, "attachedWindows", new WeakMap), au(this, "attachedDocuments", new WeakMap), au(this, "attachedIframes", new Map), au(this, "loadListenerDisposers", new WeakMap), au(this, "iframeElementsById", new Map), au(this, "pageHideHandlers", new WeakMap), this.mutationCb = UU.mutationCb, this.wrappedEmit = UU.wrappedEmit, this.stylesheetManager = UU.stylesheetManager, this.recordCrossOriginIframes = UU.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new DF(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = UU.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(UU) {
            this.iframes.set(UU, !0), UU.contentWindow && this.crossOriginIframeMap.set(UU.contentWindow, UU)
          }
          registerLoadListenerDisposer(UU, uU) {
            let FU = this.loadListenerDisposers.get(UU);
            FU || (FU = new Set, this.loadListenerDisposers.set(UU, FU)), FU.add(uU);
            const tU = this.mirror.getId(UU); - 1 !== tU && this.iframeElementsById.set(tU, UU)
          }
          getIframeElementById(UU) {
            var uU, FU, tU;
            return null !== (uU = null !== (FU = null === (tU = this.attachedIframes.get(UU)) || void 0 === tU ? void 0 : tU.element) && void 0 !== FU ? FU : this.iframeElementsById.get(UU)) && void 0 !== uU ? uU : null
          }
          forgetIframeId(UU) {
            this.attachedIframes.delete(UU), this.iframeElementsById.delete(UU)
          }
          disposeLoadListeners(UU) {
            const uU = this.loadListenerDisposers.get(UU);
            uU && (uU.forEach((UU => nF(UU))), this.loadListenerDisposers.delete(UU))
          }
          removePageHideListener(UU) {
            const uU = this.pageHideHandlers.get(UU);
            uU && (uU.forEach((UU => {
              let {
                win: uU,
                handler: FU
              } = UU;
              pF(uU, "pagehide", FU)
            })), this.pageHideHandlers.delete(UU))
          }
          addLoadListener(UU) {
            this.loadListener = UU
          }
          addPageHideListener(UU) {
            this.pageHideListener = UU
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(UU, uU) {
            const FU = this.mirror.getId(UU);
            return this.attachedIframes.set(FU, {
              element: UU,
              content: uU
            }), FU
          }
          attachIframe(UU, uU) {
            var FU;
            const tU = this.trackIframeContent(UU, uU);
            if (UU.contentDocument) {
              let uU = this.attachedDocuments.get(UU);
              uU || (uU = new Set, this.attachedDocuments.set(UU, uU)), uU.add(UU.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: tU,
                nextId: null,
                node: uU
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const aU = UU.contentWindow;
            if (this.recordCrossOriginIframes && aU && !this.nestedIframeListeners.has(aU)) {
              const uU = this.handleMessage.bind(this);
              nF((() => {
                aU.addEventListener("message", uU), this.nestedIframeListeners.set(aU, uU);
                let FU = this.attachedWindows.get(UU);
                FU || (FU = new Set, this.attachedWindows.set(UU, FU)), FU.add(aU)
              }))
            }
            nF((() => {
              const uU = UU.contentWindow;
              if (!uU) return;
              let FU = this.pageHideHandlers.get(UU);
              if (FU)
                for (const UU of FU)
                  if (UU.win === uU) return;
              const tU = () => {
                var uU;
                null === (uU = this.pageHideListener) || void 0 === uU || uU.call(this, UU), UU.contentDocument && this.mirror.removeNodeFromMap(UU.contentDocument)
              };
              uU.addEventListener("pagehide", tU), FU || (FU = new Set, this.pageHideHandlers.set(UU, FU)), FU.add({
                win: uU,
                handler: tU
              })
            })), null === (FU = this.loadListener) || void 0 === FU || FU.call(this, UU), UU.contentDocument && UU.contentDocument.adoptedStyleSheets && UU.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(UU.contentDocument.adoptedStyleSheets, this.mirror.getId(UU.contentDocument))
          }
          handleMessage(UU) {
            const uU = UU;
            if ("rrweb" !== uU.data.type || uU.origin !== uU.data.origin) return;
            if (!UU.source) return;
            const FU = this.crossOriginIframeMap.get(UU.source);
            if (!FU) return;
            const tU = this.transformCrossOriginEvent(FU, uU.data.event);
            tU && this.wrappedEmit(tU, uU.data.isCheckout)
          }
          transformCrossOriginEvent(UU, uU) {
            switch (uU.type) {
              case nU.FullSnapshot: {
                this.crossOriginIframeMirror.reset(UU), this.crossOriginIframeStyleMirror.reset(UU), this.replaceIdOnNode(uU.data.node, UU);
                const FU = uU.data.node.id;
                return this.crossOriginIframeRootIdMap.set(UU, FU), this.patchRootIdOnNode(uU.data.node, FU), this.trackIframeContent(UU, uU.data.node), {
                  timestamp: uU.timestamp,
                  type: nU.IncrementalSnapshot,
                  data: {
                    source: NU.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(UU),
                      nextId: null,
                      node: uU.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case nU.Meta:
              case nU.Load:
              case nU.DomContentLoaded:
                return !1;
              case nU.Plugin:
                return uU;
              case nU.Custom:
                return this.replaceIds(uU.data.payload, UU, ["id", "parentId", "previousId", "nextId"]), uU;
              case nU.IncrementalSnapshot:
                switch (uU.data.source) {
                  case NU.Mutation:
                    return uU.data.adds.forEach((uU => {
                      this.replaceIds(uU, UU, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(uU.node, UU);
                      const FU = this.crossOriginIframeRootIdMap.get(UU);
                      FU && this.patchRootIdOnNode(uU.node, FU)
                    })), uU.data.removes.forEach((uU => {
                      this.replaceIds(uU, UU, ["parentId", "id"])
                    })), uU.data.attributes.forEach((uU => {
                      this.replaceIds(uU, UU, ["id"])
                    })), uU.data.texts.forEach((uU => {
                      this.replaceIds(uU, UU, ["id"])
                    })), uU;
                  case NU.Drag:
                  case NU.TouchMove:
                  case NU.MouseMove:
                    return uU.data.positions.forEach((uU => {
                      this.replaceIds(uU, UU, ["id"])
                    })), uU;
                  case NU.ViewportResize:
                    return !1;
                  case NU.MediaInteraction:
                  case NU.MouseInteraction:
                  case NU.Scroll:
                  case NU.CanvasMutation:
                  case NU.Input:
                    return this.replaceIds(uU.data, UU, ["id"]), uU;
                  case NU.StyleSheetRule:
                  case NU.StyleDeclaration:
                    return this.replaceIds(uU.data, UU, ["id"]), this.replaceStyleIds(uU.data, UU, ["styleId"]), uU;
                  case NU.Font:
                    return uU;
                  case NU.Selection:
                    return uU.data.Ie.forEach((uU => {
                      this.replaceIds(uU, UU, ["start", "end"])
                    })), uU;
                  case NU.AdoptedStyleSheet:
                    var FU;
                    return this.replaceIds(uU.data, UU, ["id"]), this.replaceStyleIds(uU.data, UU, ["styleIds"]), null === (FU = uU.data.styles) || void 0 === FU || FU.forEach((uU => {
                      this.replaceStyleIds(uU, UU, ["styleId"])
                    })), uU
                }
            }
            return !1
          }
          replace(UU, uU, FU, tU) {
            for (const aU of tU)(Array.isArray(uU[aU]) || "number" == typeof uU[aU]) && (uU[aU] = Array.isArray(uU[aU]) ? UU.getIds(FU, uU[aU]) : UU.getId(FU, uU[aU]));
            return uU
          }
          replaceIds(UU, uU, FU) {
            return this.replace(this.crossOriginIframeMirror, UU, uU, FU)
          }
          replaceStyleIds(UU, uU, FU) {
            return this.replace(this.crossOriginIframeStyleMirror, UU, uU, FU)
          }
          replaceIdOnNode(UU, uU) {
            this.replaceIds(UU, uU, ["id", "rootId"]), "childNodes" in UU && UU.childNodes.forEach((UU => {
              this.replaceIdOnNode(UU, uU)
            }))
          }
          patchRootIdOnNode(UU, uU) {
            UU.type === KU.Document || UU.rootId || (UU.rootId = uU), "childNodes" in UU && UU.childNodes.forEach((UU => {
              this.patchRootIdOnNode(UU, uU)
            }))
          }
          removeIframeById(UU) {
            const uU = this.attachedIframes.get(UU),
              FU = (null == uU ? void 0 : uU.element) || this.iframeElementsById.get(UU) || this.mirror.rgU(UU);
            if (this.iframeElementsById.delete(UU), FU) {
              const UU = FU.contentWindow,
                uU = this.attachedWindows.get(FU);
              uU && (uU.forEach((UU => {
                const uU = this.nestedIframeListeners.get(UU);
                uU && (pF(UU, "message", uU), this.nestedIframeListeners.delete(UU)), this.crossOriginIframeMap.delete(UU)
              })), this.attachedWindows.delete(FU)), UU && this.nestedIframeListeners.has(UU) && (pF(UU, "message", this.nestedIframeListeners.get(UU)), this.nestedIframeListeners.delete(UU)), UU && this.crossOriginIframeMap.delete(UU), this.iframes.delete(FU), this.disposeLoadListeners(FU), this.removePageHideListener(FU);
              const tU = this.attachedDocuments.get(FU);
              tU && (tU.forEach((UU => {
                nF((() => this.mirror.removeNodeFromMap(UU)))
              })), nF((() => RF(FU, tU))), this.attachedDocuments.delete(FU))
            }
            uU && this.attachedIframes.delete(UU)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const UU = [];
            this.attachedIframes.forEach(((uU, FU) => {
              this.mirror.has(FU) || UU.push(FU)
            })), UU.forEach((UU => this.removeIframeById(UU)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((UU, uU) => {
              let {
                content: FU
              } = UU;
              this.mirror.has(uU) ? this.mutationCb({
                adds: [{
                  parentId: uU,
                  nextId: null,
                  node: FU
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(uU)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && pF(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((UU, uU) => {
              pF(uU, "message", UU)
            })), this.nestedIframeListeners.clear();
            const UU = new Set;
            this.iframeElementsById.forEach((uU => UU.add(uU))), this.attachedIframes.forEach((uU => {
              let {
                element: FU
              } = uU;
              return UU.add(FU)
            })), UU.forEach((UU => {
              this.disposeLoadListeners(UU), this.removePageHideListener(UU)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        ut = class {
          constructor(UU) {
            au(this, "shadowDoms", new WeakSet), au(this, "mutationCb", void 0), au(this, "scrollCb", void 0), au(this, "bypassOptions", void 0), au(this, "mirror", void 0), au(this, "restoreHandlers", []), this.mutationCb = UU.mutationCb, this.scrollCb = UU.scrollCb, this.bypassOptions = UU.bypassOptions, this.mirror = UU.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(UU, uU) {
            var FU, aU;
            if (!nu(UU)) return;
            if (this.shadowDoms.has(UU)) return;
            this.shadowDoms.add(UU);
            const gU = null !== (FU = null === (aU = yU.host(UU)) || void 0 === aU ? void 0 : aU.ownerDocument) && void 0 !== FU ? FU : uU,
              {
                observer: pU,
                buffer: nU
              } = MF(tU(tU({}, this.bypassOptions), {}, {
                doc: gU,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), UU);
            this.restoreHandlers.push({
              doc: gU,
              handler() {
                pU.disconnect(), nU.destroy(), nU.releaseCanvasManager();
                const UU = kF.indexOf(nU); - 1 !== UU && kF.splice(UU, 1)
              }
            }), this.restoreHandlers.push({
              doc: gU,
              handler: XF(tU(tU({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: UU,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              UU.adoptedStyleSheets && UU.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(UU.adoptedStyleSheets, this.mirror.getId(yU.host(UU))), this.restoreHandlers.push({
                doc: gU,
                handler: HF({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, UU)
              })
            }), 0)
          }
          observeAttachShadow(UU) {
            nF((() => {
              const uU = UU.contentWindow,
                FU = UU.contentDocument;
              uU && FU && this.patchAttachShadow(uU.Element, FU)
            }))
          }
          patchAttachShadow(UU, uU) {
            const FU = this;
            this.restoreHandlers.push({
              doc: uU,
              handler: EU(UU.prototype, "attachShadow", (function(UU) {
                return function(tU) {
                  const aU = UU.call(this, tU),
                    gU = yU.shadowRoot(this);
                  return gU && yF(this) && FU.addShadowRoot(gU, uU), aU
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((UU => {
              let {
                handler: uU
              } = UU;
              try {
                uU()
              } catch (uU) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(UU) {
            const uU = [];
            for (const FU of this.restoreHandlers)
              if (FU.doc === UU) try {
                FU.handler()
              } catch (UU) {} else uU.push(FU);
            this.restoreHandlers = uU
          }
        },
        Ft = "skip-frame";

      function tt(UU) {
        if ("object" != typeof UU || null === UU) return !1;
        const {
          x: uU,
          y: FU,
          width: tU,
          height: aU
        } = UU;
        return Number.isFinite(uU) && Number.isFinite(FU) && Number.isFinite(tU) && Number.isFinite(aU) && tU >= 0 && aU >= 0
      }
      for (var gt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", pt = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), nt = 0; 64 > nt; nt++) pt[gt.charCodeAt(nt)] = nt;
      var Nt = function(UU) {
          var uU, FU = new Uint8Array(UU),
            tU = FU.length,
            aU = "";
          for (uU = 0; tU > uU; uU += 3) aU += gt[FU[uU] >> 2], aU += gt[(3 & FU[uU]) << 4 | FU[uU + 1] >> 4], aU += gt[(15 & FU[uU + 1]) << 2 | FU[uU + 2] >> 6], aU += gt[63 & FU[uU + 2]];
          return tU % 3 == 2 ? aU = aU.substring(0, aU.length - 1) + "=" : tU % 3 == 1 && (aU = aU.substring(0, aU.length - 2) + "=="), aU
        },
        dt = !1,
        At = new Map,
        ot = (UU, uU, FU) => {
          if (!UU || !xt(UU, uU) && "object" != typeof UU) return;
          const tU = function(UU, uU) {
            let FU = At.get(UU);
            return FU || (FU = new Map, At.set(UU, FU)), FU.has(uU) || FU.set(uU, []), FU.get(uU)
          }(FU, UU.constructor.name);
          let aU = tU.indexOf(UU);
          return -1 === aU && (aU = tU.length, tU.push(UU)), aU
        };

      function Wt(UU, uU, FU, tU) {
        if (UU instanceof Array) return UU.map((UU => Wt(UU, uU, FU, tU)));
        if (null === UU) return UU;
        if (UU instanceof Float32Array || UU instanceof Float64Array || UU instanceof Int32Array || UU instanceof Uint32Array || UU instanceof Uint8Array || UU instanceof Uint16Array || UU instanceof Int16Array || UU instanceof Int8Array || UU instanceof Uint8ClampedArray) return {
          rr_type: UU.constructor.name,
          args: [Object.values(UU)]
        };
        if (UU instanceof ArrayBuffer) return {
          rr_type: UU.constructor.name,
          base64: Nt(UU)
        };
        if (UU instanceof DataView) return {
          rr_type: UU.constructor.name,
          args: [Wt(UU.buffer, uU, FU, tU), UU.byteOffset, UU.byteLength]
        };
        if (UU instanceof HTMLImageElement) {
          const uU = UU.constructor.name,
            {
              src: FU
            } = UU;
          return {
            rr_type: uU,
            src: FU
          }
        }
        if (UU instanceof HTMLCanvasElement) {
          const uU = "HTMLImageElement";
          let FU;
          try {
            FU = UU.toDataURL(tU.type, tU.quality)
          } catch (UU) {
            throw function(UU) {
              "SecurityError" === (null == UU ? void 0 : UU.name) ? dt || (dt = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", UU)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", UU)
            }(UU), UU
          }
          return {
            rr_type: uU,
            src: FU
          }
        }
        return UU instanceof ImageData ? {
          rr_type: UU.constructor.name,
          args: [Wt(UU.data, uU, FU, tU), UU.width, UU.height]
        } : xt(UU, uU) || "object" == typeof UU ? {
          rr_type: UU.constructor.name,
          index: ot(UU, uU, FU)
        } : UU
      }
      var Kt = (UU, uU, FU, tU) => UU.map((UU => Wt(UU, uU, FU, tU))),
        xt = (UU, uU) => {
          const FU = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((UU => "function" == typeof uU[UU]));
          return Boolean(FU.find((FU => UU instanceof uU[FU])))
        },
        Lt = ["webgl", "webgl2"];

      function et(UU) {
        return "nodeType" in UU
      }

      function bt(UU, uU, FU, aU) {
        const gU = [];
        try {
          if (aU) {
            const aU = function(UU, uU, FU) {
              const aU = UU.GPUCanvasContext;
              if ((null == aU ? void 0 : aU.prototype) && "function" == typeof aU.prototype.configure) return EU(aU.prototype, "configure", (function(aU) {
                return function(gU) {
                  const pU = function(UU) {
                    const {
                      canvas: uU
                    } = UU;
                    return uU && "object" == typeof uU ? uU : null
                  }(this);
                  if (!pU || et(pU) && qF(pU, uU, FU, !0)) return aU.call(this, gU);
                  et(pU) && !("__context" in pU) && (pU.__context = "webgpu");
                  const nU = function(UU) {
                    const uU = UU.GPUTextureUsage;
                    return uU ? uU.COPY_SRC | uU.RENDER_ATTACHMENT : null
                  }(UU);
                  return aU.call(this, null !== nU && gU ? tU(tU({}, gU), {}, {
                    usage: "number" == typeof gU.usage ? gU.usage | nU : nU
                  }) : gU)
                }
              }))
            }(UU, uU, FU);
            aU && gU.push(aU)
          }
          const pU = EU(UU.HTMLCanvasElement.prototype, "getContext", (function(UU) {
            return function(tU) {
              const gU = function(UU) {
                return "experimental-webgl" === UU ? "webgl" : UU
              }(tU);
              for (var pU = arguments.length, nU = new Array(pU > 1 ? pU - 1 : 0), NU = 1; NU < pU; NU++) nU[NU - 1] = arguments[NU];
              if (!qF(this, uU, FU, !0) && ("__context" in this || (this.__context = gU), aU && Lt.includes(gU)))
                if (nU[0] && "object" == typeof nU[0]) {
                  const UU = nU[0];
                  UU.preserveDrawingBuffer || (UU.preserveDrawingBuffer = !0)
                } else nU.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return UU.apply(this, [tU, ...nU])
            }
          }));
          gU.push(pU)
        } catch (UU) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          gU.forEach((UU => UU()))
        }
      }

      function qt(UU, uU, FU, tU, aU, gU, pU) {
        const nU = [],
          NU = Object.getOwnPropertyNames(UU);
        for (const dU of NU)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(dU)) try {
            if ("function" != typeof UU[dU]) continue;
            const NU = EU(UU, dU, (function(UU) {
              return function() {
                for (var nU = arguments.length, NU = new Array(nU), AU = 0; AU < nU; AU++) NU[AU] = arguments[AU];
                const oU = UU.apply(this, NU);
                if (ot(oU, gU, this), this.canvas && "tagName" in this.canvas && !qF(this.canvas, tU, aU, !0)) {
                  let tU;
                  try {
                    tU = Kt(NU, gU, this, pU)
                  } catch (UU) {}
                  tU && FU(this.canvas, {
                    type: uU,
                    property: dU,
                    args: tU
                  })
                }
                return oU
              }
            }));
            nU.push(NU)
          } catch (gU) {
            const pU = WF(UU, dU, {
              set(UU) {
                this.canvas && "tagName" in this.canvas && !qF(this.canvas, tU, aU, !0) && FU(this.canvas, {
                  type: uU,
                  property: dU,
                  args: [UU],
                  setter: !0
                })
              }
            });
            nU.push(pU)
          }
        return nU
      }
      var Ct = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        vt = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Ct], {
          type: "text/javascript;charset=utf-8"
        });

      function it(UU) {
        let uU;
        try {
          if (uU = vt && (self.URL || self.webkitURL).createObjectURL(vt), !uU) throw "";
          const FU = new Worker(uU, {
            name: null == UU ? void 0 : UU.name
          });
          return FU.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(uU)
          })), FU
        } catch (uU) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Ct), {
            name: null == UU ? void 0 : UU.name
          })
        }
      }
      var st = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function Gt(UU) {
        for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), tU = 1; tU < uU; tU++) FU[tU - 1] = arguments[tU];
        console.warn(`[replay] canvas capture: ${UU}`, ...FU)
      }
      var Pt, ht, Et, yt = class {
          onFullSnapshot() {
            var UU;
            null === (UU = this.resetFrameDedup) || void 0 === UU || UU.call(this)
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
          constructor(UU) {
            au(this, "pendingCanvasMutations", new Map), au(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), au(this, "mirror", void 0), au(this, "mutationCb", void 0), au(this, "resetObservers", void 0), au(this, "frozen", !1), au(this, "locked", !1), au(this, "rafIdTimestamp", null), au(this, "rafIdFlush", null), au(this, "refCount", 0), au(this, "torndown", !1), au(this, "resetFrameDedup", null), au(this, "processMutation", ((UU, uU) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(UU) || this.pendingCanvasMutations.set(UU, []), this.pendingCanvasMutations.get(UU).push(uU)
            }));
            const {
              sampling: uU = "all",
              win: FU,
              blockClass: tU,
              blockSelector: aU,
              recordCanvas: gU,
              dataURLOptions: pU,
              resolutionScale: nU,
              canvasMasking: NU
            } = UU;
            this.mutationCb = UU.mutationCb, this.mirror = UU.mirror, gU && "all" === uU && this.initCanvasMutationObserver(FU, tU, aU, pU), gU && "number" == typeof uU && this.initCanvasFPSObserver(uU, FU, tU, aU, {
              dataURLOptions: pU,
              resolutionScale: nU,
              canvasMasking: NU
            })
          }
          initCanvasFPSObserver(UU, uU, FU, tU, aU) {
            var pU = this;
            if (!("OffscreenCanvas" in uU)) return void Gt("disabled because this browser does not support OffscreenCanvas");
            const nU = "number" == typeof aU.resolutionScale && Number.isFinite(aU.resolutionScale) ? Math.min(1, Math.max(.1, aU.resolutionScale)) : 1,
              NU = bt(uU, FU, tU, !0),
              dU = new Map;
            let AU;
            try {
              AU = new it
            } catch (UU) {
              return Gt(`disabled because the encode worker did not start. ${st}`, UU), void NU()
            }
            let WU = !1;
            AU.onerror = UU => {
              var uU;
              WU = !0, Gt(`stopped because the encode worker failed. ${st}`, UU), cancelAnimationFrame(eU), null === (uU = AU.terminate) || void 0 === uU || uU.call(AU), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              AU.postMessage({
                resetFrameDedup: !0
              })
            }, AU.onmessage = UU => {
              const {
                id: uU
              } = UU.data;
              if (dU.set(uU, !1), !("base64" in UU.data)) return;
              const {
                base64: FU,
                type: tU,
                displayWidth: aU,
                displayHeight: gU
              } = UU.data;
              this.mutationCb({
                id: uU,
                type: oU["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, aU, gU]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: FU
                      }],
                      type: tU
                    }]
                  }, 0, 0, aU, gU]
                }],
                displayWidth: aU,
                displayHeight: gU
              })
            };
            let KU = !1,
              xU = !1;
            const LU = 1e3 / UU;
            let eU, bU = 0;
            const qU = UU => {
              var NU;
              WU || (bU && LU > UU - bU || (bU = UU, (() => {
                const UU = [],
                  aU = uU => {
                    try {
                      uU.querySelectorAll("canvas").forEach((uU => {
                        qF(uU, FU, tU, !0) || UU.push(uU)
                      })), uU.querySelectorAll("*").forEach((UU => {
                        UU.shadowRoot && aU(UU.shadowRoot)
                      }))
                    } catch (UU) {}
                  };
                return aU(uU.document), UU
              })().forEach((NU = gU((function*(UU) {
                const uU = pU.mirror.getId(UU);
                if (-1 !== uU && !dU.get(uU) && 0 !== UU.width && 0 !== UU.height) {
                  dU.set(uU, !0);
                  try {
                    if (["webgl", "webgl2"].includes(UU.__context)) {
                      var FU, tU;
                      const aU = UU.getContext(UU.__context);
                      if (null == aU || null === (FU = aU.isContextLost) || void 0 === FU ? void 0 : FU.call(aU)) return void dU.set(uU, !1);
                      !1 === (null == aU || null === (tU = aU.getContextAttributes()) || void 0 === tU ? void 0 : tU.preserveDrawingBuffer) && aU.clear(aU.COLOR_BUFFER_BIT)
                    }
                    const gU = UU.clientWidth || UU.width,
                      pU = UU.clientHeight || UU.height,
                      NU = Math.max(1, Math.round(gU * nU)),
                      oU = Math.max(1, Math.round(pU * nU)),
                      WU = function(UU, uU, FU, tU, aU, gU) {
                        if (!UU || "function" != typeof UU.regionsFn) return;
                        let pU;
                        try {
                          pU = UU.regionsFn(uU)
                        } catch (UU) {
                          return Ft
                        }
                        if (void 0 === pU) return;
                        if (!Array.isArray(pU) || !pU.every(tt)) return Ft;
                        const nU = FU / aU,
                          NU = tU / gU;
                        return pU.filter((UU => UU.width > 0 && UU.height > 0)).map((UU => {
                          const uU = Math.floor(UU.x * nU),
                            FU = Math.floor(UU.y * NU);
                          return {
                            x: uU,
                            y: FU,
                            width: Math.ceil((UU.x + UU.width) * nU) - uU,
                            height: Math.ceil((UU.y + UU.height) * NU) - FU
                          }
                        }))
                      }(aU.canvasMasking, UU, NU, oU, gU, pU);
                    if ("skip-frame" === WU) return KU || (KU = !0, Gt("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void dU.set(uU, !1);
                    const xU = yield createImageBitmap(UU, 1 > nU ? {
                      resizeWidth: NU,
                      resizeHeight: oU,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: NU,
                      resizeHeight: oU
                    });
                    AU.postMessage({
                      id: uU,
                      bitmap: xU,
                      width: NU,
                      height: oU,
                      displayWidth: gU,
                      displayHeight: pU,
                      dataURLOptions: aU.dataURLOptions,
                      maskRegions: WU
                    }, [xU])
                  } catch (UU) {
                    xU || (xU = !0, Gt("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", UU)), dU.set(uU, !1)
                  }
                }
              })), function(UU) {
                return NU.apply(this, arguments)
              }))), eU = requestAnimationFrame(qU))
            };
            eU = requestAnimationFrame(qU), this.resetObservers = () => {
              var UU;
              NU(), cancelAnimationFrame(eU), null === (UU = AU.terminate) || void 0 === UU || UU.call(AU), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(UU, uU, FU, tU) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const aU = bt(UU, uU, FU, !1),
              gU = function(UU, uU, FU, tU, aU) {
                const gU = [],
                  pU = Object.getOwnPropertyNames(uU.CanvasRenderingContext2D.prototype);
                for (const nU of pU) try {
                  if ("function" != typeof uU.CanvasRenderingContext2D.prototype[nU]) continue;
                  const pU = EU(uU.CanvasRenderingContext2D.prototype, nU, (function(gU) {
                    return function() {
                      for (var pU = arguments.length, NU = new Array(pU), dU = 0; dU < pU; dU++) NU[dU] = arguments[dU];
                      return qF(this.canvas, FU, tU, !0) || setTimeout((() => {
                        let FU;
                        try {
                          FU = Kt(NU, uU, this, aU)
                        } catch (UU) {
                          return
                        }
                        UU(this.canvas, {
                          type: oU["2D"],
                          property: nU,
                          args: FU
                        })
                      }), 0), gU.apply(this, NU)
                    }
                  }));
                  gU.push(pU)
                } catch (aU) {
                  const pU = WF(uU.CanvasRenderingContext2D.prototype, nU, {
                    set(uU) {
                      qF(this.canvas, FU, tU, !0) || UU(this.canvas, {
                        type: oU["2D"],
                        property: nU,
                        args: [uU],
                        setter: !0
                      })
                    }
                  });
                  gU.push(pU)
                }
                return () => {
                  gU.forEach((UU => UU()))
                }
              }(this.processMutation.bind(this), UU, uU, FU, tU),
              pU = function(UU, uU, FU, tU, aU) {
                const gU = [];
                return void 0 !== uU.WebGLRenderingContext && gU.push(...qt(uU.WebGLRenderingContext.prototype, oU.WebGL, UU, FU, tU, uU, aU)), void 0 !== uU.WebGL2RenderingContext && gU.push(...qt(uU.WebGL2RenderingContext.prototype, oU.WebGL2, UU, FU, tU, uU, aU)), () => {
                  gU.forEach((UU => UU()))
                }
              }(this.processMutation.bind(this), UU, uU, FU, tU);
            this.resetObservers = () => {
              aU(), gU(), pU()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const UU = uU => {
              this.rafStamps.latestId = uU, this.rafIdTimestamp = requestAnimationFrame(UU)
            };
            this.rafIdTimestamp = requestAnimationFrame(UU)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((UU, uU) => {
              const FU = this.mirror.getId(uU);
              this.flushPendingCanvasMutationFor(uU, FU)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(UU, uU) {
            if (this.frozen || this.locked) return;
            const FU = this.pendingCanvasMutations.get(UU);
            if (!FU || -1 === uU) return;
            const tU = FU.map((UU => function(UU, uU) {
                if (null == UU) return {};
                var FU, tU, aU = function(UU, uU) {
                  if (null == UU) return {};
                  var FU = {};
                  for (var tU in UU)
                    if ({}.hasOwnProperty.call(UU, tU)) {
                      if (uU.includes(tU)) continue;
                      FU[tU] = UU[tU]
                    } return FU
                }(UU, uU);
                if (Object.getOwnPropertySymbols) {
                  var gU = Object.getOwnPropertySymbols(UU);
                  for (tU = 0; gU.length > tU; tU++) uU.includes(FU = gU[tU]) || {}.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
                }
                return aU
              }(UU, pU))),
              {
                type: aU
              } = FU[0];
            this.mutationCb({
              id: uU,
              type: aU,
              commands: tU
            }), this.pendingCanvasMutations.delete(UU)
          }
        },
        ct = class {
          constructor(UU) {
            var uU;
            au(this, "trackedLinkElements", new WeakSet), au(this, "pendingDeferredSheets", new Set), au(this, "mutationCb", void 0), au(this, "adoptedStyleSheetCb", void 0), au(this, "maskAllElementAttributes", void 0), au(this, "maskAttributeFn", void 0), au(this, "styleMirror", new hF), this.mutationCb = UU.mutationCb, this.adoptedStyleSheetCb = UU.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (uU = UU.maskAllElementAttributes) && void 0 !== uU && uU, this.maskAttributeFn = UU.maskAttributeFn
          }
          attachLinkElement(UU, uU) {
            "_cssText" in uU.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: uU.id,
                attributes: uU.attributes
              }]
            }), this.trackLinkElement(UU)
          }
          beginDeferredLinkInlining(UU, uU) {
            if (-1 === uU || !UU.isConnected) return null;
            let FU = null,
              tU = null;
            try {
              tU = UU.sheet, tU && (FU = function(UU) {
                const uU = [];
                let FU = !1,
                  tU = null;
                const aU = new Map;

                function gU(UU) {
                  const aU = uU.pop();
                  if ("group" === aU.kind) {
                    if (null === UU) {
                      for (; uU.length > 0 && "group" === uU[uU.length - 1].kind;) uU.pop();
                      return void gU(null)
                    }
                    const FU = uU[uU.length - 1];
                    return FU.parts.push(UU), void(FU.index += 1)
                  }
                  if (!aU.importRule) return FU = !0, void(tU = UU);
                  pU(uU[uU.length - 1], aU.importRule, UU)
                }

                function pU(UU, uU, FU) {
                  try {
                    let aU;
                    try {
                      aU = FU || du(uU)
                    } catch (UU) {
                      aU = uU.cssText
                    }
                    try {
                      var tU;
                      aU && (null === (tU = uU.styleSheet) || void 0 === tU ? void 0 : tU.href) && (aU = zu(aU, uU.styleSheet.href))
                    } catch (UU) {}
                    aU && UU.parts.push(aU), UU.index += 1
                  } catch (UU) {
                    gU(null)
                  }
                }

                function nU(UU) {
                  const FU = UU.rules[UU.index];
                  if ("sheet" === UU.kind && xu(FU)) {
                    const tU = aU.get(FU);
                    return null === tU ? (UU.parts.push(FU.cssText), void(UU.index += 1)) : tU ? void uU.push({
                      kind: "sheet",
                      sheet: tU.sheet,
                      rules: tU.rules,
                      sheetHref: tU.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: FU
                    }) : void pU(UU, FU, null)
                  }
                  if (function(UU, FU) {
                      try {
                        const tU = function(UU) {
                          const uU = UU;
                          if (!uU.cssRules || 0 === uU.cssRules.length) return null;
                          if (uU.media && "string" == typeof uU.media.mediaText) return `@media ${uU.media.mediaText} {`;
                          if (Lu(UU)) {
                            if ("number" == typeof uU.type && 1 !== uU.type) return null;
                            const FU = uU.style ? uU.style.cssText : "";
                            return `${UU.selectorText} {${FU?" "+FU:""}`
                          }
                          if ("containerName" in uU) return "string" != typeof uU.containerQuery || uU.containerName && !eu.test(uU.containerName) ? null : `@container ${uU.containerName?`${uU.containerName} `:""}${uU.containerQuery} {`;
                          if ("string" == typeof uU.conditionText) {
                            let tU = "";
                            try {
                              var FU;
                              tU = (null === (FU = UU.constructor) || void 0 === FU ? void 0 : FU.name) || ""
                            } catch (UU) {
                              return null
                            }
                            return "" === tU || "Object" === tU || "CSSSupportsRule" === tU ? `@supports ${uU.conditionText} {` : null
                          }
                          return "string" == typeof uU.name ? "keyText" in uU.cssRules[0] ? eu.test(uU.name) ? `@keyframes ${uU.name} {` : null : "" === uU.name ? "@layer {" : bu.test(uU.name) ? `@layer ${uU.name} {` : null : null
                        }(UU);
                        if (null === tU) return !1;
                        const aU = FU.sheetHref;
                        return uU.push({
                          kind: "group",
                          rules: Array.from(UU.cssRules),
                          sheetHref: aU,
                          index: 0,
                          parts: [],
                          prelude: aU ? zu(tU, aU) : tU,
                          fixColons: "sheet" === FU.kind && Lu(UU) && UU.selectorText.includes(":")
                        }), !0
                      } catch (UU) {
                        return !1
                      }
                    }(FU, UU)) return;
                  let tU = FU.cssText;
                  "sheet" === UU.kind && Lu(FU) && FU.selectorText.includes(":") && (tU = Ku(tU)), UU.parts.push(UU.sheetHref ? zu(tU, UU.sheetHref) : tU), UU.index += 1
                }
                return function(UU) {
                  try {
                    const FU = UU.rules || UU.cssRules;
                    if (!FU) return !1;
                    wU(FU);
                    let tU = UU.href;
                    !tU && UU.ownerNode && (tU = UU.ownerNode.baseURI);
                    const gU = Array.from(FU);
                    return uU.push({
                        kind: "sheet",
                        sheet: UU,
                        rules: gU,
                        sheetHref: tU,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(UU, uU) {
                        const FU = [{
                          sheet: uU,
                          rules: UU,
                          index: 0
                        }];
                        for (; FU.length > 0;) {
                          const uU = FU[FU.length - 1];
                          if (uU.index >= uU.rules.length) {
                            FU.pop();
                            continue
                          }
                          const tU = uU.rules[uU.index];
                          if (uU.index += 1, !xu(tU) || aU.has(tU)) continue;
                          let gU = null;
                          try {
                            gU = tU.styleSheet
                          } catch (UU) {
                            aU.set(tU, null);
                            continue
                          }
                          if (gU && !FU.some((UU => UU.sheet === gU))) try {
                            const UU = gU.rules || gU.cssRules;
                            if (!UU) continue;
                            wU(UU);
                            let uU = gU.href;
                            !uU && gU.ownerNode && (uU = gU.ownerNode.baseURI);
                            const pU = Array.from(UU);
                            aU.set(tU, {
                              sheet: gU,
                              rules: pU,
                              sheetHref: uU
                            }), FU.push({
                              sheet: gU,
                              rules: pU,
                              index: 0
                            })
                          } catch (UU) {}
                        }
                      }(gU, UU), !0
                  } catch (UU) {
                    return !1
                  }
                }(UU) || (FU = !0), {
                  advance(UU) {
                    if (FU) return !0;
                    const aU = cU();
                    let pU = UU > 0 ? UU : 1;
                    try {
                      for (; !FU && pU > 0;) {
                        const FU = uU[uU.length - 1];
                        if (FU.index >= FU.rules.length) {
                          let uU = null;
                          try {
                            if ("group" === FU.kind) {
                              const UU = FU.prelude + FU.parts.join("") + "}";
                              uU = FU.fixColons ? Ku(UU) : UU
                            } else uU = Nu(FU.parts.join(""))
                          } catch (UU) {}
                          gU(uU)
                        } else {
                          pU -= 1;
                          try {
                            nU(FU)
                          } catch (UU) {
                            gU(null)
                          }
                        }
                      }
                    } catch (UU) {
                      FU = !0, tU = null
                    } finally {
                      VU(cU() - aU)
                    }
                    return FU
                  },
                  text: () => FU ? tU : null,
                  remainingRules() {
                    if (FU) return 0;
                    let UU = 0;
                    for (const FU of uU) UU += FU.rules.length - FU.index;
                    return UU
                  }
                }
              }(tU))
            } catch (UU) {}
            if (!FU || !tU) return uu(), null;
            const aU = FU;
            let gU = !1;
            const pU = {
              sheet: tU,
              invalidate() {
                gU = !0
              }
            };
            this.pendingDeferredSheets.add(pU);
            let nU = !1;
            return {
              advance: FU => {
                if (nU) return !0;
                const NU = cU(),
                  dU = ZU();
                let AU = !0;
                try {
                  if (gU) return nU = !0, uu(), !0;
                  if (!aU.advance(FU)) return AU = !1, !1;
                  nU = !0;
                  const pU = aU.text();
                  if (!UU.isConnected) return !0;
                  let NU = null;
                  try {
                    NU = UU.sheet
                  } catch (UU) {}
                  return NU !== tU ? (uu(), !0) : pU ? (this.emitCssTextMutation(UU, uU, pU), !0) : (uu(), !0)
                } finally {
                  AU && this.pendingDeferredSheets.delete(pU), jU(oU = cU() - NU, null != (WU = dU) ? WU : zU) || (OU.totalMs += oU, oU > OU.slowestSliceMs && (OU.slowestSliceMs = oU))
                }
                var oU, WU
              },
              remainingRules: () => aU.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(pU)
              }
            }
          }
          onCssomSheetMutation(UU) {
            if (UU && 0 !== this.pendingDeferredSheets.size)
              for (const uU of this.pendingDeferredSheets) uU.sheet === UU && (this.pendingDeferredSheets.delete(uU), uU.invalidate())
          }
          inlineDeferredLinkElement(UU, uU) {
            var FU;
            null === (FU = this.beginDeferredLinkInlining(UU, uU)) || void 0 === FU || FU.advance(1 / 0)
          }
          emitCssTextMutation(UU, uU, FU) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: uU,
                attributes: {
                  _cssText: su({
                    element: UU,
                    name: "_cssText",
                    value: FU,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(UU) {
            this.trackedLinkElements.has(UU) || (this.trackedLinkElements.add(UU), this.trackStylesheetInLinkElement(UU))
          }
          adoptStyleSheets(UU, uU) {
            if (0 === UU.length) return;
            const FU = {
                id: uU,
                styleIds: []
              },
              tU = [];
            for (const aU of UU) {
              let UU;
              if (this.styleMirror.has(aU)) UU = this.styleMirror.getId(aU);
              else {
                const uU = this.styleMirror.add(aU);
                UU = uU;
                const FU = cU();
                try {
                  YU((() => {
                    try {
                      const UU = aU.rules || aU.cssRules;
                      UU && wU(UU)
                    } catch (UU) {}
                    tU.push({
                      styleId: uU,
                      rules: Array.from(aU.rules || CSSRule, ((UU, uU) => ({
                        rule: Wu(UU, aU.href),
                        index: uU
                      })))
                    })
                  }))
                } finally {
                  VU(cU() - FU)
                }
              }
              FU.styleIds.push(UU)
            }
            tU.length > 0 && (FU.styles = tU), this.adoptedStyleSheetCb(FU)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), Yu.forEach((UU => UU.abort())), Yu.clear()
          }
          trackStylesheetInLinkElement(UU) {}
        },
        zt = class {
          constructor() {
            au(this, "nodeMap", new WeakMap), au(this, "active", !1)
          }
          inOtherBuffer(UU, uU) {
            const FU = this.nodeMap.get(UU);
            return FU && Array.from(FU).some((UU => UU !== uU))
          }
          add(UU, uU) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(UU, (this.nodeMap.get(UU) || new Set).add(uU))
          }
          destroy() {}
        },
        Jt = !1;
      try {
        if (2 !== Array.from([1], (UU => 2 * UU))[0]) {
          var St;
          const UU = document.createElement("iframe");
          document.body.appendChild(UU), Array.from = (null === (St = UU.contentWindow) || void 0 === St ? void 0 : St.Array.from) || Array.from, document.body.removeChild(UU)
        }
      } catch (UU) {
        console.debug("Unable to override Array.from", UU)
      }
      var Zt = new qu,
        jt = new Set([NU.Mutation, NU.MediaInteraction, NU.StyleSheetRule, NU.CanvasMutation, NU.Font, NU.Log, NU.StyleDeclaration, NU.AdoptedStyleSheet]);

      function Qt(UU) {
        const uU = window;
        if ("function" == typeof uU.requestIdleCallback) {
          const FU = uU.requestIdleCallback(UU, {
            timeout: 2e3
          });
          return {
            cancel() {
              var UU;
              return null === (UU = uU.cancelIdleCallback) || void 0 === UU ? void 0 : UU.call(uU, FU)
            }
          }
        }
        const FU = setTimeout(UU, 250);
        return {
          cancel: () => clearTimeout(FU)
        }
      }

      function rt() {
        let UU, uU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          FU = !1,
          aU = !1;
        const {
          emit: gU,
          checkoutEveryNms: pU,
          checkoutEveryNth: dU,
          blockClass: AU = "rr-block",
          blockSelector: oU = null,
          ignoreClass: WU = "rr-ignore",
          ignoreSelector: KU = null,
          maskTextClass: xU = "rr-mask",
          maskTextSelector: LU = null,
          inlineStylesheet: eU = !0,
          inlineStylesheetBudgetRules: bU,
          maskAllInputs: qU,
          maskInputOptions: CU,
          slimDOMOptions: vU,
          maskInputFn: iU,
          maskTextFn: sU,
          maskAllElementAttributes: GU = !1,
          maskAttributeFn: PU,
          hooks: hU,
          packFn: EU,
          sampling: cU = {},
          dataURLOptions: zU = {},
          canvasResolutionScale: JU,
          canvasMasking: ZU,
          mousemoveWait: jU,
          recordDOM: QU = !0,
          recordCanvas: rU = !1,
          recordCrossOriginIframes: IU = !1,
          recordAfter: kU = ("DOMContentLoaded" === uU.recordAfter ? uU.recordAfter : "load"),
          userTriggeredOnInput: BU = !1,
          collectFonts: MU = !1,
          inlineImages: XU = !1,
          plugins: RU,
          keepIframeSrcFn: fU = () => !1,
          ignoreCSSAttributes: lU = new Set([]),
          attributeFilter: OU,
          errorHandler: mU
        } = uU;
        ! function(UU) {
          zF = UU
        }(mU);
        const wU = tU({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, zU),
          YU = !IU || window.parent === window;
        let VU = !1;
        if (!YU) try {
          window.parent.document && (VU = !1)
        } catch (uU) {
          VU = !0
        }
        if (YU && !gU) throw new Error("emit function is required");
        if (!YU && !VU) return () => {};
        void 0 !== jU && void 0 === cU.mousemove && (cU.mousemove = jU), Zt.reset();
        const DU = !0 === qU ? {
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
          } : void 0 !== CU ? CU : {
            password: !0
          },
          uu = tF(void 0 !== vU && vU);
        let tu;
        ! function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in UU && !UU.NodeList.prototype.forEach && (UU.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in UU && !UU.DOMTokenList.prototype.forEach && (UU.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let au = 0;
        const gu = new Map;
        let pu, nu;
        const Nu = UU => {
          for (const uU of RU || []) uU.eventProcessor && (UU = uU.eventProcessor(UU));
          return EU && !VU && (UU = EU(UU)), UU
        };
        Pt = (UU, uU) => {
          var FU;
          const tU = UU;
          if (tU.timestamp = KF(), !(null === (FU = kF[0]) || void 0 === FU ? void 0 : FU.isFrozen()) || tU.type === nU.FullSnapshot || tU.type === nU.IncrementalSnapshot && jt.has(tU.data.source) || kF.forEach((UU => UU.unfreeze())), YU) null == gU || gU(Nu(tU), uU);
          else if (VU) {
            const UU = {
              type: "rrweb",
              event: Nu(tU),
              origin: window.location.origin,
              isCheckout: uU
            };
            window.parent.postMessage(UU, "*")
          }
          if (tU.type === nU.FullSnapshot) tu = tU, au = 0;
          else if (tU.type === nU.IncrementalSnapshot) {
            if (tU.data.source === NU.Mutation && tU.data.isAttachIframe) return;
            au++, (dU && au >= dU || pU && tU.timestamp - tu.timestamp > pU) && ht(!0)
          }
        };
        const du = UU => {
            if (UU.removes && UU.removes.length > 0) {
              const uU = UU.adds.length > 0 ? new Set(UU.adds.map((UU => UU.node.id))) : null,
                FU = new Set;
              if (UU.adds.length > 0)
                for (const tU of UU.adds) {
                  const UU = Zt.rgU(tU.node.id);
                  UU && "IFRAME" === UU.nodeName && FU.add(UU)
                }
              UU.removes.forEach((UU => {
                let {
                  id: tU
                } = UU;
                if (uU && uU.has(tU)) return;
                const aU = Ku.getIframeElementById(tU);
                aU && FU.has(aU) ? Ku.forgetIframeId(tU) : (null == pu || pu(tU), Ku.removeIframeById(tU))
              })), null == nu || nu(), Ku.cleanupDetachedIframes()
            }
            Pt({
              type: nU.IncrementalSnapshot,
              data: tU({
                source: NU.Mutation
              }, UU)
            })
          },
          Au = UU => Pt({
            type: nU.IncrementalSnapshot,
            data: tU({
              source: NU.Scroll
            }, UU)
          }),
          ou = UU => Pt({
            type: nU.IncrementalSnapshot,
            data: tU({
              source: NU.CanvasMutation
            }, UU)
          }),
          Wu = new ct({
            mutationCb: du,
            adoptedStyleSheetCb: UU => Pt({
              type: nU.IncrementalSnapshot,
              data: tU({
                source: NU.AdoptedStyleSheet
              }, UU)
            }),
            maskAllElementAttributes: GU,
            maskAttributeFn: PU
          }),
          Ku = new Ut({
            mirror: Zt,
            mutationCb: du,
            stylesheetManager: Wu,
            recordCrossOriginIframes: IU,
            wrappedEmit: Pt
          });
        for (const tU of RU || []) tU.getMirror && tU.getMirror({
          nodeMirror: Zt,
          crossOriginIframeMirror: Ku.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: Ku.crossOriginIframeStyleMirror
        });
        const xu = new zt,
          Lu = null == ZU ? void 0 : ZU.configured;
        Et = new yt({
          recordCanvas: rU,
          mutationCb: ou,
          win: window,
          blockClass: AU,
          blockSelector: oU,
          mirror: Zt,
          sampling: cU.canvas,
          dataURLOptions: wU,
          resolutionScale: JU,
          canvasMasking: ZU
        });
        const eu = new ut({
          mutationCb: du,
          scrollCb: Au,
          bypassOptions: {
            blockClass: AU,
            blockSelector: oU,
            maskTextClass: xU,
            maskTextSelector: LU,
            inlineStylesheet: eU,
            maskInputOptions: DU,
            dataURLOptions: wU,
            maskTextFn: sU,
            maskInputFn: iU,
            maskAllElementAttributes: GU,
            maskAttributeFn: PU,
            recordCanvas: rU,
            canvasMaskingConfigured: Lu,
            inlineImages: XU,
            sampling: cU,
            slimDOMOptions: uu,
            iframeManager: Ku,
            stylesheetManager: Wu,
            canvasManager: Et,
            keepIframeSrcFn: fU,
            processedNodeManager: xu,
            attributeFilter: OU
          },
          mirror: Zt
        });
        ht = function() {
          let uU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (QU) {
            TU(bU);
            try {
              if (Pt({
                  type: nU.Meta,
                  data: {
                    href: window.location.href,
                    width: eF(),
                    height: LF()
                  }
                }, uU), FU) return;
              null == UU || UU.cancel(), UU = void 0, Wu.reset(), eu.init(), kF.forEach((UU => UU.lock()));
              let tU = null,
                aU = [];
              try {
                tU = function(UU, uU) {
                  const {
                    mirror: FU = new qu,
                    blockClass: tU = "rr-block",
                    blockSelector: aU = null,
                    maskTextClass: gU = "rr-mask",
                    maskTextSelector: pU = null,
                    inlineStylesheet: nU = !0,
                    inlineImages: NU = !1,
                    recordCanvas: dU = !1,
                    canvasMaskingConfigured: AU,
                    maskAllInputs: oU = !1,
                    maskTextFn: WU,
                    maskInputFn: KU,
                    maskAllElementAttributes: xU = !1,
                    maskAttributeFn: LU,
                    slimDOM: eU = !1,
                    dataURLOptions: bU,
                    preserveWhiteSpace: qU,
                    onSerialize: CU,
                    onIframeLoad: vU,
                    iframeLoadTimeout: iU,
                    onIframeListenerRegistered: sU,
                    onStylesheetLoad: GU,
                    stylesheetLoadTimeout: PU,
                    keepIframeSrcFn: hU = () => !1,
                    maxDepth: EU,
                    inlineStylesheetBudgetRules: yU
                  } = uU || {}, cU = !0 === oU ? {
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
                  } : !1 === oU ? {
                    password: !0
                  } : oU, zU = tF(eU);
                  TU(yU);
                  try {
                    return FF(UU, {
                      doc: UU,
                      mirror: FU,
                      blockClass: tU,
                      blockSelector: aU,
                      maskTextClass: gU,
                      maskTextSelector: pU,
                      skipChild: !1,
                      inlineStylesheet: nU,
                      maskInputOptions: cU,
                      maskTextFn: WU,
                      maskInputFn: KU,
                      maskAllElementAttributes: xU,
                      maskAttributeFn: LU,
                      slimDOMOptions: zU,
                      dataURLOptions: bU,
                      inlineImages: NU,
                      recordCanvas: dU,
                      canvasMaskingConfigured: AU,
                      preserveWhiteSpace: qU,
                      onSerialize: CU,
                      onIframeLoad: vU,
                      iframeLoadTimeout: iU,
                      onIframeListenerRegistered: sU,
                      onStylesheetLoad: GU,
                      stylesheetLoadTimeout: PU,
                      keepIframeSrcFn: hU,
                      newlyAddedElement: !1,
                      maxDepth: EU
                    })
                  } finally {
                    HU()
                  }
                }(document, {
                  mirror: Zt,
                  blockClass: AU,
                  blockSelector: oU,
                  maskTextClass: xU,
                  maskTextSelector: LU,
                  inlineStylesheet: eU,
                  maskAllInputs: DU,
                  inlineStylesheetBudgetRules: bU,
                  maskTextFn: sU,
                  maskInputFn: iU,
                  maskAllElementAttributes: GU,
                  maskAttributeFn: PU,
                  slimDOM: uu,
                  dataURLOptions: wU,
                  recordCanvas: rU,
                  canvasMaskingConfigured: Lu,
                  inlineImages: XU,
                  onSerialize(UU) {
                    sF(UU, Zt) && Ku.addIframe(UU), GF(UU, Zt) && Wu.trackLinkElement(UU), PF(UU) && eu.addShadowRoot(yU.shadowRoot(UU), document)
                  },
                  onIframeLoad(UU, uU) {
                    Ku.attachIframe(UU, uU), eu.observeAttachShadow(UU)
                  },
                  onIframeListenerRegistered(UU, uU) {
                    Ku.registerLoadListenerDisposer(UU, uU)
                  },
                  onStylesheetLoad(UU, uU) {
                    Wu.attachLinkElement(UU, uU)
                  },
                  keepIframeSrcFn: fU
                })
              } finally {
                aU = Uu()
              }
              if (FU) return;
              if (!tU) return console.warn("Failed to snapshot the document");
              if (Pt({
                  type: nU.FullSnapshot,
                  data: {
                    node: tU,
                    initialOffset: xF(window)
                  }
                }, uU), FU) return;
              if (kF.forEach((UU => UU.unlock())), Et.onFullSnapshot(), aU.length) {
                const uU = function(UU, uU, FU) {
                  let tU = !1,
                    aU = null,
                    gU = 0,
                    pU = null;
                  const nU = () => null !== pU || UU.length > gU,
                    NU = () => {
                      const FU = UU[gU];
                      UU[gU] = null, gU += 1, FU && nF((() => {
                        pU = uU.beginDeferredLinkInlining(FU, Zt.getId(FU))
                      }))
                    },
                    dU = () => {
                      if (!pU) return;
                      const UU = pU;
                      let uU = !0;
                      nF((() => {
                        uU = UU.advance(200)
                      })), uU && (pU = null)
                    },
                    AU = UU => {
                      if (aU = null, tU) return;
                      let uU = 0;
                      do {
                        try {
                          pU || NU(), dU()
                        } catch (UU) {
                          null == pU || pU.discard(), pU = null, Fu(1)
                        }
                        uU += 1
                      } while (!tU && nU() && (UU ? !UU.didTimeout && UU.timeRemaining() > 5 : 10 > uU));
                      tU || (nU() ? aU = Qt(AU) : FU())
                    };
                  return aU = Qt(AU), {
                    cancel() {
                      tU = !0, null == pU || pU.discard(), pU = null, null == aU || aU.cancel(), aU = null
                    },
                    flush() {
                      if (tU) return;
                      tU = !0, null == aU || aU.cancel(), aU = null;
                      let uU = 0,
                        AU = 0;
                      for (; nU() && 50 > uU;) {
                        pU || NU();
                        const FU = pU;
                        if (FU)
                          if (Math.floor(FU.remainingRules() / 200) + 1 > 50 - uU) FU.discard(), pU = null, AU += 1;
                          else {
                            try {
                              dU()
                            } catch (UU) {
                              null == pU || pU.discard(), pU = null, AU += 1
                            }
                            uU += 1
                          }
                      }
                      if (nU() || AU > 0) {
                        let uU = AU + (null !== pU ? 1 : 0);
                        for (let FU = gU; UU.length > FU; FU++) null !== UU[FU] && (uU += 1);
                        Fu(uU), null == pU || pU.discard(), pU = null
                      }
                      FU()
                    }
                  }
                }(aU, Wu, (() => {
                  UU === uU && (UU = void 0)
                }));
                UU = uU
              }
              IU && Ku.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Wu.adoptStyleSheets(document.adoptedStyleSheets, Zt.getId(document))
            } finally {
              HU()
            }
          }
        };
        try {
          const uU = [];
          uU.push(gF("pagehide", (() => {
            try {
              null == UU || UU.flush()
            } catch (uU) {}
            UU = void 0
          }), window));
          for (const UU of ["visibilitychange", "freeze", "resume"]) uU.push(gF(UU, SU, document));
          pu = UU => {
            const FU = gu.get(UU);
            FU && (FU.forEach((UU => {
              nF(UU);
              const FU = uU.indexOf(UU); - 1 !== FU && uU.splice(FU, 1)
            })), gu.delete(UU))
          }, nu = () => {
            for (const [uU] of gu) {
              const FU = Zt.rgU(uU);
              if (FU) try {
                FU.contentDocument && FU.contentDocument.defaultView || null == pu || pu(uU)
              } catch (UU) {
                null == pu || pu(uU)
              } else null == pu || pu(uU)
            }
          };
          const gU = UU => {
            var uU;
            return IF(wF)({
              mutationCb: du,
              mousemoveCb: (UU, uU) => Pt({
                type: nU.IncrementalSnapshot,
                data: {
                  source: uU,
                  positions: UU
                }
              }),
              mouseInteractionCb: UU => Pt({
                type: nU.IncrementalSnapshot,
                data: tU({
                  source: NU.MouseInteraction
                }, UU)
              }),
              scrollCb: Au,
              viewportResizeCb: UU => Pt({
                type: nU.IncrementalSnapshot,
                data: tU({
                  source: NU.ViewportResize
                }, UU)
              }),
              inputCb: UU => Pt({
                type: nU.IncrementalSnapshot,
                data: tU({
                  source: NU.Input
                }, UU)
              }),
              mediaInteractionCb: UU => Pt({
                type: nU.IncrementalSnapshot,
                data: tU({
                  source: NU.MediaInteraction
                }, UU)
              }),
              styleSheetRuleCb: UU => Pt({
                type: nU.IncrementalSnapshot,
                data: tU({
                  source: NU.StyleSheetRule
                }, UU)
              }),
              styleDeclarationCb: UU => Pt({
                type: nU.IncrementalSnapshot,
                data: tU({
                  source: NU.StyleDeclaration
                }, UU)
              }),
              canvasMutationCb: ou,
              fontCb: UU => Pt({
                type: nU.IncrementalSnapshot,
                data: tU({
                  source: NU.Font
                }, UU)
              }),
              selectionCb(UU) {
                Pt({
                  type: nU.IncrementalSnapshot,
                  data: tU({
                    source: NU.Selection
                  }, UU)
                })
              },
              customElementCb(UU) {
                Pt({
                  type: nU.IncrementalSnapshot,
                  data: tU({
                    source: NU.CustomElement
                  }, UU)
                })
              },
              blockClass: AU,
              ignoreClass: WU,
              ignoreSelector: KU,
              maskTextClass: xU,
              maskTextSelector: LU,
              maskInputOptions: DU,
              inlineStylesheet: eU,
              sampling: cU,
              recordDOM: QU,
              recordCanvas: rU,
              canvasMaskingConfigured: Lu,
              inlineImages: XU,
              userTriggeredOnInput: BU,
              collectFonts: MU,
              doc: UU,
              maskInputFn: iU,
              maskTextFn: sU,
              maskAllElementAttributes: GU,
              maskAttributeFn: PU,
              keepIframeSrcFn: fU,
              blockSelector: oU,
              slimDOMOptions: uu,
              dataURLOptions: wU,
              mirror: Zt,
              iframeManager: Ku,
              stylesheetManager: Wu,
              shadowDomManager: eu,
              processedNodeManager: xu,
              canvasManager: Et,
              ignoreCSSAttributes: lU,
              attributeFilter: OU,
              plugins: (null == RU || null === (uU = RU.filter((UU => UU.observer))) || void 0 === uU ? void 0 : uU.map((UU => ({
                name: UU.name,
                observer: UU.observer,
                options: UU.options,
                callback: uU => Pt({
                  type: nU.Plugin,
                  data: {
                    plugin: UU.name,
                    payload: uU
                  }
                })
              })))) || []
            }, hU)
          };
          Ku.addLoadListener((UU => {
            try {
              const FU = Zt.getId(UU),
                tU = gU(UU.contentDocument);
              if ("function" == typeof tU && (uU.push(tU), -1 !== FU)) {
                let UU = gu.get(FU);
                UU || (UU = new Set, gu.set(FU, UU)), UU.add(tU)
              }
            } catch (uU) {
              console.warn(uU)
            }
          })), Ku.addPageHideListener((UU => {
            const uU = Zt.getId(UU);
            null == pu || pu(uU), RF(UU)
          }));
          let pU = -1;
          const dU = UU => Pt({
              type: nU.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: UU
              }
            }),
            bU = () => {
              var UU, uU, FU, tU;
              const aU = document,
                gU = null !== (UU = null !== (uU = null !== (FU = null !== (tU = aU.fullscreenElement) && void 0 !== tU ? tU : aU.webkitFullscreenElement) && void 0 !== FU ? FU : aU.mozFullScreenElement) && void 0 !== uU ? uU : aU.msFullscreenElement) && void 0 !== UU ? UU : null,
                nU = gU ? Zt.getId(gU) : -1;
              nU !== pU && (-1 !== pU && dU({
                id: pU,
                enter: !1
              }), pU = nU, -1 !== nU && dU({
                id: nU,
                enter: !0
              }))
            },
            qU = () => {
              if (FU || aU) return;
              if (aU = !0, ht(), FU) return;
              const UU = gU(document);
              FU ? "function" == typeof UU && NF([UU]) : ("function" == typeof UU && uU.push(UU), uU.push(gF("fullscreenchange", bU)), uU.push(gF("webkitfullscreenchange", bU)), uU.push(gF("mozfullscreenchange", bU)), uU.push(gF("MSFullscreenChange", bU)), Jt = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? qU() : (uU.push(gF("DOMContentLoaded", (() => {
            Pt({
              type: nU.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === kU && setTimeout(qU, 0)
          }))), uU.push(gF("load", (() => {
            Pt({
              type: nU.Load,
              data: {}
            }), "load" === kU && qU()
          }), window))), () => {
            FU = !0;
            try {
              null == UU || UU.flush()
            } catch (uU) {}
            UU = void 0, NF(uU), xu.destroy(), Ku.removeLoadListener(), Ku.destroy(), gu.clear(), eu.reset(), Zt.reset(), Jt = !1, zF = void 0
          }
        } catch (uU) {
          console.warn(uU)
        }
      }
      rt.addCustomEvent = (UU, uU) => {
        if (!Jt) throw new Error("please add custom event after start recording");
        Pt({
          type: nU.Custom,
          data: {
            tag: UU,
            payload: uU
          }
        })
      }, rt.freezePage = () => {
        kF.forEach((UU => UU.freeze()))
      }, rt.takeFullSnapshot = UU => {
        if (!Jt) throw new Error("please take full snapshot after start recording");
        ht(UU)
      }, rt.isRecording = () => Jt, rt.mirror = Zt, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var It = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${It.source}`, "i"), new RegExp(It.source, "gi"), "0".repeat(32), "0".repeat(16);
      var kt = Object.create(null);

      function Bt(UU) {
        return Bt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
          return typeof UU
        } : function(UU) {
          return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
        }, Bt(UU)
      }

      function Mt(UU, uU, FU) {
        return (uU = function(UU) {
          var uU = function(UU) {
            if ("object" != Bt(UU) || !UU) return UU;
            var uU = UU[Symbol.toPrimitive];
            if (void 0 !== uU) {
              var FU = uU.call(UU, "string");
              if ("object" != Bt(FU)) return FU;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(UU)
          }(UU);
          return "symbol" == Bt(uU) ? uU : uU + ""
        }(uU)) in UU ? Object.defineProperty(UU, uU, {
          value: FU,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : UU[uU] = FU, UU
      }
      kt.Node = Object.create(null), kt.ShadowRoot = Object.create(null), kt.MutationObserver = Object.create(null), kt.Element = Object.create(null);
      var Xt = class {
          constructor(UU) {
            Mt(this, "fileName", void 0), Mt(this, "functionName", void 0), Mt(this, "lineNumber", void 0), Mt(this, "columnNumber", void 0), this.fileName = UU.fileName || "", this.functionName = UU.functionName || "", this.lineNumber = UU.lineNumber, this.columnNumber = UU.columnNumber
          }
          toString() {
            const UU = this.lineNumber || "",
              uU = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${UU}:${uU})` : `${this.fileName}:${UU}:${uU}`
          }
        },
        Rt = /(^|@)\S+:\d+/,
        ft = /^\s*at .*(\S+:\d+|\(native\))/m,
        lt = /^(eval@)?(\[native code])?$/,
        Ot = {
          parse(UU) {
            return UU ? void 0 !== UU.stacktrace || void 0 !== UU["opera#sourceloc"] ? this.parseOpera(UU) : UU.stack && UU.stack.match(ft) ? this.parseV8OrIE(UU) : UU.stack ? this.parseFFOrSafari(UU) : [] : []
          },
          extractLocation(UU) {
            if (-1 === UU.indexOf(":")) return [UU];
            const uU = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(UU.replace(/[()]/g, ""));
            if (!uU) throw new Error(`Cannot parse given url: ${UU}`);
            return [uU[1], uU[2] || void 0, uU[3] || void 0]
          },
          parseV8OrIE(UU) {
            return UU.stack.split("\n").filter((function(UU) {
              return !!UU.match(ft)
            }), this).map((function(UU) {
              UU.indexOf("(eval ") > -1 && (UU = UU.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let uU = UU.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const FU = uU.match(/ (\((.+):(\d+):(\d+)\)$)/);
              uU = FU ? uU.replace(FU[0], "") : uU;
              const tU = uU.split(/\s+/).slice(1),
                aU = this.extractLocation(FU ? FU[1] : tU.pop());
              return new Xt({
                functionName: tU.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(aU[0]) > -1 ? void 0 : aU[0],
                lineNumber: aU[1],
                columnNumber: aU[2]
              })
            }), this)
          },
          parseFFOrSafari(UU) {
            return UU.stack.split("\n").filter((function(UU) {
              return !UU.match(lt)
            }), this).map((function(UU) {
              if (UU.indexOf(" > eval") > -1 && (UU = UU.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === UU.indexOf("@") && -1 === UU.indexOf(":")) return new Xt({
                functionName: UU
              });
              {
                const uU = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  FU = UU.match(uU),
                  tU = FU && FU[1] ? FU[1] : void 0,
                  aU = this.extractLocation(UU.replace(uU, ""));
                return new Xt({
                  functionName: tU,
                  fileName: aU[0],
                  lineNumber: aU[1],
                  columnNumber: aU[2]
                })
              }
            }), this)
          },
          parseOpera(UU) {
            return !UU.stacktrace || UU.message.indexOf("\n") > -1 && UU.message.split("\n").length > UU.stacktrace.split("\n").length ? this.parseOpera9(UU) : UU.stack ? this.parseOpera11(UU) : this.parseOpera10(UU)
          },
          parseOpera9(UU) {
            const uU = /Line (\d+).*script (?:in )?(\S+)/i,
              FU = UU.message.split("\n"),
              tU = [];
            for (let aU = 2, gU = FU.length; gU > aU; aU += 2) {
              const UU = uU.exec(FU[aU]);
              UU && tU.push(new Xt({
                fileName: UU[2],
                lineNumber: parseFloat(UU[1])
              }))
            }
            return tU
          },
          parseOpera10(UU) {
            const uU = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              FU = UU.stacktrace.split("\n"),
              tU = [];
            for (let aU = 0, gU = FU.length; gU > aU; aU += 2) {
              const UU = uU.exec(FU[aU]);
              UU && tU.push(new Xt({
                functionName: UU[3] || void 0,
                fileName: UU[2],
                lineNumber: parseFloat(UU[1])
              }))
            }
            return tU
          },
          parseOpera11(UU) {
            return UU.stack.split("\n").filter((function(UU) {
              return !!UU.match(Rt) && !UU.match(/^Error created at/)
            }), this).map((function(UU) {
              const uU = UU.split("@"),
                FU = this.extractLocation(uU.pop());
              return new Xt({
                functionName: (uU.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: FU[0],
                lineNumber: FU[1],
                columnNumber: FU[2]
              })
            }), this)
          }
        };

      function Tt(UU) {
        if (!UU || !UU.outerHTML) return "";
        let uU = "";
        for (; UU.parentElement;) {
          let FU = UU.localName;
          if (!FU) break;
          FU = FU.toLowerCase();
          const tU = UU.parentElement,
            aU = [];
          if (tU.children && tU.children.length > 0)
            for (let UU = 0; tU.children.length > UU; UU++) {
              const uU = tU.children[UU];
              uU.localName && uU.localName.toLowerCase && uU.localName.toLowerCase() === FU && aU.push(uU)
            }
          aU.length > 1 && (FU += `:eq(${aU.indexOf(UU)})`), uU = FU + (uU ? ">" + uU : ""), UU = tU
        }
        return uU
      }

      function Ht(UU) {
        return Array.isArray(UU)
      }

      function mt(UU) {
        return "object" == typeof UU && null !== UU && !Ht(UU)
      }

      function wt(UU, uU) {
        if (0 === uU) return !0;
        const FU = Object.keys(UU);
        for (const tU of FU)
          if (mt(UU[tU]) && wt(UU[tU], uU - 1)) return !0;
        return !1
      }

      function Yt(UU, uU) {
        const FU = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(FU, uU);
        const tU = [],
          aU = [];
        return JSON.stringify(UU, (function(UU, uU) {
          if (tU.length > 0) {
            const FU = tU.indexOf(this);
            ~FU ? tU.splice(FU + 1) : tU.push(this), ~FU ? aU.splice(FU, 1 / 0, UU) : aU.push(UU), ~tU.indexOf(uU) && (uU = tU[0] === uU ? "[Circular ~]" : "[Circular ~." + aU.slice(0, tU.indexOf(uU)).join(".") + "]")
          } else tU.push(uU);
          if (null === uU) return uU;
          if (void 0 === uU) return "undefined";
          if (mt(gU = uU) && Object.keys(gU).length > FU.numOfKeysLimit || "function" == typeof gU || mt(gU) && wt(gU, FU.depthOfLimit)) return function(UU) {
            let uU = UU.toString();
            return FU.stringLengthLimit && uU.length > FU.stringLengthLimit && (uU = `${uU.slice(0,FU.stringLengthLimit)}...`), uU
          }(uU);
          var gU;
          if ("bigint" == typeof uU) return uU.toString() + "n";
          if (uU instanceof Event) {
            const UU = {};
            for (const FU in uU) {
              const tU = uU[FU];
              UU[FU] = Ht(tU) ? Tt(tU.length ? tU[0] : null) : tU
            }
            return UU
          }
          return uU instanceof Node ? uU instanceof HTMLElement ? uU ? uU.outerHTML : "" : uU.nodeName : uU instanceof Error ? uU.stack ? uU.stack + "\nEnd of stack for Error object" : uU.name + ": " + uU.message : uU
        }))
      }
      var Vt = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function Dt(UU, uU, FU) {
        const tU = FU ? Object.assign({}, Vt, FU) : Vt,
          aU = tU.logger;
        if (!aU) return () => {};
        let gU;
        gU = "string" == typeof aU ? uU[aU] : aU;
        let pU = 0,
          nU = !1,
          NU = !0;
        const dU = [];
        if (tU.level.includes("error")) {
          const FU = uU => {
            const FU = uU.message;
            UU({
              level: "error",
              trace: Ot.parse(uU.error).map((UU => UU.toString())),
              payload: [Yt(FU, tU.stringifyOptions)]
            })
          };
          uU.addEventListener("error", FU), dU.push((() => {
            uU.removeEventListener("error", FU)
          }));
          const aU = uU => {
            let FU, aU;
            uU.reason instanceof Error ? (FU = uU.reason, aU = [Yt(`Uncaught (in promise) ${FU.name}: ${FU.message}`, tU.stringifyOptions)]) : (FU = new Error, aU = [Yt("Uncaught (in promise)", tU.stringifyOptions), Yt(uU.reason, tU.stringifyOptions)]), UU({
              level: "error",
              trace: Ot.parse(FU).map((UU => UU.toString())),
              payload: aU
            })
          };
          uU.addEventListener("unhandledrejection", aU), dU.push((() => {
            uU.removeEventListener("unhandledrejection", aU)
          }))
        }
        for (const oU of tU.level) dU.push(AU(gU, oU));
        return () => {
          NU = !1, dU.forEach((UU => UU()))
        };

        function AU(uU, FU) {
          return uU[FU] ? function(aU, gU) {
            try {
              if (!(gU in aU)) return () => {};
              const dU = aU[gU],
                AU = {
                  next: dU
                },
                oU = (aU => function() {
                  for (var gU = arguments.length, dU = new Array(gU), AU = 0; AU < gU; AU++) dU[AU] = arguments[AU];
                  if (aU.apply(uU, dU), NU && !("assert" === FU && dU[0] || nU)) {
                    nU = !0;
                    try {
                      const uU = Ot.parse(new Error).map((UU => UU.toString())).splice(1),
                        aU = ("assert" === FU ? dU.slice(1) : dU).map((UU => Yt(UU, tU.stringifyOptions)));
                      pU++, tU.lengthThreshold > pU ? UU({
                        level: FU,
                        trace: uU,
                        payload: aU
                      }) : pU === tU.lengthThreshold && UU({
                        level: "warn",
                        trace: [],
                        payload: [Yt("The number of log records reached the threshold.")]
                      })
                    } catch (UU) {
                      aU.apply(uU, ["rrweb logger error:", UU, ...dU])
                    } finally {
                      nU = !1
                    }
                  }
                })((function() {
                  for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
                  return AU.next.apply(this, uU)
                }));
              return "function" == typeof oU && (oU.prototype = oU.prototype || {}, Object.defineProperties(oU, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: dU
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: AU
                }
              })), aU[gU] = oU, () => {
                if (aU[gU] === oU) return void(aU[gU] = AU.next);
                const UU = UU => {
                  var uU;
                  return "function" == typeof UU ? null !== (uU = UU.__rrweb_layer__) && void 0 !== uU ? uU : UU.__posthog_layer__ : void 0
                };
                let uU = aU[gU],
                  FU = UU(uU);
                for (; FU;) {
                  if (FU.next === oU) return void(FU.next = AU.next);
                  uU = FU.next, FU = UU(uU)
                }
              }
            } catch (UU) {
              return () => {}
            }
          }(uU, FU) : () => {}
        }
      }
      const Ua = "u" > typeof window ? window : void 0,
        ua = "u" > typeof globalThis ? globalThis : Ua,
        Fa = null == ua ? void 0 : ua.document,
        ta = null == ua ? void 0 : ua.location;
      null != ua && ua.XMLHttpRequest && new ua.XMLHttpRequest;
      const aa = "undefined" != typeof globalThis ? globalThis : Ua;
      aa && "undefined" == typeof self && (aa.self = aa), aa && "undefined" == typeof File && (aa.File = function() {});
      const ga = null != Ua ? Ua : {},
        pa = Object.prototype,
        na = pa.hasOwnProperty,
        Na = pa.toString,
        da = Array.isArray || function(UU) {
          return "[object Array]" === Na.call(UU)
        },
        Aa = UU => "function" == typeof UU,
        oa = UU => UU === Object(UU) && !da(UU),
        Wa = UU => void 0 === UU,
        Ka = UU => "[object String]" == Na.call(UU),
        xa = UU => null === UU,
        La = UU => Wa(UU) || xa(UU),
        ea = UU => "[object Number]" == Na.call(UU) && UU == UU,
        ba = UU => "[object Boolean]" === Na.call(UU),
        qa = UU => UU instanceof FormData;

      function Ca(UU, uU, FU, tU, aU) {
        return uU > FU && (tU.warn("min cannot be greater than max."), uU = FU), ea(UU) ? UU > FU ? (tU.warn(" cannot be  greater than max: " + FU + ". Using max value instead."), FU) : uU > UU ? (tU.warn(" cannot be less than min: " + uU + ". Using min value instead."), uU) : UU : (tU.warn(" must be a number. using max or fallback. max: " + FU + ", fallback: " + aU), Ca(null != aU ? aU : FU, uU, FU, tU))
      }
      var va = class {
        constructor(UU) {
          this.C = {}, this.I = UU.I, this.R = Ca(UU.bucketSize, 0, 100, UU.A), this.$ = Ca(UU.refillRate, 0, this.R, UU.A), this.O = Ca(UU.refillInterval, 0, 864e5, UU.A)
        }
        F(UU, uU) {
          const FU = Math.floor((uU - UU.lastAccess) / this.O);
          FU > 0 && (UU.tokens = Math.min(UU.tokens + FU * this.$, this.R), UU.lastAccess = UU.lastAccess + FU * this.O)
        }
        consumeRateLimit(UU) {
          var uU;
          const FU = Date.now(),
            tU = String(UU);
          let aU = this.C[tU];
          return aU ? this.F(aU, FU) : (aU = {
            tokens: this.R,
            lastAccess: FU
          }, this.C[tU] = aU), 0 === aU.tokens || (aU.tokens--, 0 === aU.tokens && (null === (uU = this.I) || void 0 === uU || uU.call(this, UU)), 0 === aU.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function ia(UU) {
        return UU ? UU.split("#")[0] : UU
      }
      const sa = "NativeGzipValidationError";
      let Ga;
      const Pa = UU => {
          throw function(UU, uU) {
            const FU = new Error(uU);
            try {
              Object.defineProperty(FU, "name", {
                value: UU,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (UU) {}
            return FU
          }(sa, `Native gzip produced invalid output: ${UU}`)
        },
        ha = (Ea = gU((function*(UU, uU) {
          18 > UU.size && Pa("too-short");
          const FU = new Uint8Array(yield UU.slice(0, 10).arrayBuffer());
          var tU;
          (2 > (tU = FU).length || 31 !== tU[0] || 139 !== tU[1] || 8 !== FU[2]) && Pa("invalid-header");
          const aU = new DataView(yield UU.slice(UU.size - 8).arrayBuffer());
          aU.getUint32(0, !0) !== (UU => {
            const uU = (() => {
              if (Ga) return Ga;
              Ga = [];
              for (let UU = 0; 256 > UU; UU++) {
                let uU = UU;
                for (let UU = 0; 8 > UU; UU++) uU = 1 & uU ? 3988292384 ^ uU >>> 1 : uU >>> 1;
                Ga[UU] = uU >>> 0
              }
              return Ga
            })();
            let FU = 4294967295;
            for (let tU = 0; UU.length > tU; tU++) FU = uU[255 & (FU ^ UU[tU])] ^ FU >>> 8;
            return (4294967295 ^ FU) >>> 0
          })(uU) && Pa("invalid-crc");
          const gU = uU.length >>> 0;
          aU.getUint32(4, !0) !== gU && Pa("invalid-size")
        })), function(UU, uU) {
          return Ea.apply(this, arguments)
        });
      var Ea;

      function ya() {
        return ya = gU((function*(UU) {
          let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            FU = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const uU = (new TextEncoder).encode(UU),
              FU = new globalThis.CompressionStream("gzip"),
              aU = FU.writable.getWriter(),
              pU = aU.write(uU).then((() => aU.close())).catch((tU = gU((function*(UU) {
                try {
                  yield aU.abort(UU)
                } catch (UU) {}
                throw UU
              })), function(UU) {
                return tU.apply(this, arguments)
              })),
              nU = new Response(FU.readable).blob(),
              [NU] = yield Promise.all([nU, pU]);
            return yield ha(NU, uU), NU
          } catch (UU) {
            if (null == FU ? void 0 : FU.rethrow) throw UU;
            return uU && console.error("Failed to gzip compress data", UU), null
          }
          var tU
        })), ya.apply(this, arguments)
      }
      const ca = "0.9.4",
        za = {
          DEBUG: !1,
          LIB_VERSION: ca,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: ca
        },
        Ja = function(UU) {
          let {
            debugEnabled: uU
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const FU = {
            N(FU) {
              let tU;
              try {
                tU = typeof window > "u" ? void 0 : window
              } catch (UU) {
                return
              }
              for (var aU = arguments.length, gU = new Array(aU > 1 ? aU - 1 : 0), pU = 1; pU < aU; pU++) gU[pU - 1] = arguments[pU];
              tU && (za.DEBUG || tU.POSTHOG_DEBUG || uU) && !Wa(tU.console) && tU.console && ("__rrweb_original__" in tU.console[FU] ? tU.console[FU].__rrweb_original__ : tU.console[FU])(UU, ...gU)
            },
            debug() {
              for (var UU = arguments.length, uU = new Array(UU), tU = 0; tU < UU; tU++) uU[tU] = arguments[tU];
              FU.N("debug", ...uU)
            },
            info() {
              for (var UU = arguments.length, uU = new Array(UU), tU = 0; tU < UU; tU++) uU[tU] = arguments[tU];
              FU.N("log", ...uU)
            },
            warn() {
              for (var UU = arguments.length, uU = new Array(UU), tU = 0; tU < UU; tU++) uU[tU] = arguments[tU];
              FU.N("warn", ...uU)
            },
            error() {
              for (var UU = arguments.length, uU = new Array(UU), tU = 0; tU < UU; tU++) uU[tU] = arguments[tU];
              FU.N("error", ...uU)
            },
            critical() {
              for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
              console.error(UU, ...FU)
            },
            uninitializedWarning(UU) {
              FU.error(`You must initialize PostHog before calling ${UU}`)
            },
            createLogger: (uU, FU) => Ja(`${UU} ${uU}`, FU)
          };
          return FU
        },
        Sa = Ja("[PostHog.js]"),
        Za = Sa.createLogger;

      function ja(UU, uU) {
        if (!La(UU))
          if (da(UU)) UU.forEach(uU);
          else if (qa(UU)) UU.forEach(((UU, FU) => uU(UU, FU)));
        else
          for (const FU in UU) na.call(UU, FU) && uU(UU[FU], FU)
      }

      function Qa(UU, uU, FU, tU) {
        const {
          capture: aU = !1,
          passive: gU = !0
        } = null != tU ? tU : {};
        null == UU || UU.addEventListener(uU, FU, {
          capture: aU,
          passive: gU
        })
      }
      const ra = ["localhost", "127.0.0.1"],
        Ia = UU => {
          const uU = null == Fa ? void 0 : Fa.createElement("a");
          return Wa(uU) ? null : (uU.href = UU, uU)
        },
        ka = () => {},
        Ba = UU => {
          var uU;
          if (Aa(UU)) return null !== (uU = UU.__posthog_layer__) && void 0 !== uU ? uU : UU.__rrweb_layer__
        };

      function Ma(UU, uU, FU) {
        try {
          if (!(uU in UU)) return ka;
          const tU = {
              next: UU[uU]
            },
            aU = FU((function() {
              for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
              return tU.next.apply(this, uU)
            }));
          return Aa(aU) && (aU.prototype = aU.prototype || {}, Object.defineProperties(aU, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: tU
            }
          })), UU[uU] = aU, () => {
            if (UU[uU] === aU) return void(UU[uU] = tU.next);
            let FU = UU[uU],
              gU = Ba(FU);
            for (; gU;) {
              if (gU.next === aU) return void(gU.next = tU.next);
              FU = gU.next, gU = Ba(FU)
            }
          }
        } catch (UU) {
          return ka
        }
      }

      function Xa(UU, uU) {
        var FU;
        const tU = function(UU) {
            try {
              return "string" == typeof UU ? new URL(UU).hostname : "url" in UU ? new URL(UU.url).hostname : UU.hostname
            } catch (UU) {
              return null
            }
          }(UU),
          aU = {
            hostname: tU,
            isHostDenied: !1
          };
        if (!(null === (FU = uU.payloadHostDenyList) || void 0 === FU ? void 0 : FU.length) || !(null == tU ? void 0 : tU.trim().length)) return aU;
        for (const gU of uU.payloadHostDenyList)
          if (tU.endsWith(gU)) return {
            hostname: tU,
            isHostDenied: !0
          };
        return aU
      }

      function Ra(UU) {
        var uU;
        const FU = null == Ua || null === (uU = Ua.location) || void 0 === uU ? void 0 : uU.href;
        return Wa(FU) ? void 0 : function(UU, uU) {
          var FU;
          const tU = null == UU || null === (FU = UU.config) || void 0 === FU ? void 0 : FU.get_current_url;
          if (!Aa(tU)) return uU;
          try {
            const UU = tU(uU);
            return Ka(UU) && UU ? UU : uU
          } catch (UU) {
            return Sa.error("Error in get_current_url, falling back to window.location.href", UU), uU
          }
        }(UU, FU)
      }
      const fa = "$stored_person_properties",
        la = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        Oa = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        Ta = [16, 15, 14, 13],
        Ha = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        ma = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        wa = /[0-9A-Za-z_]/;

      function Ya(UU) {
        let uU = 0,
          FU = !1;
        for (let tU = UU.length - 1; tU >= 0; tU--) {
          let aU = UU.charCodeAt(tU) - 48;
          FU && (aU *= 2, aU > 9 && (aU -= 9)), uU += aU, FU = !FU
        }
        return uU % 10 == 0
      }
      const Va = 1e6;

      function Da(UU) {
        var uU;
        return Math.min(Va, null !== (uU = UU.payloadSizeLimitBytes) && void 0 !== uU ? uU : Va)
      }
      const Ug = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: UU => UU,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: Va,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        ug = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        Fg = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        tg = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        ag = UU => {
          La(UU) || ja(Object.keys(UU), (uU => {
            (UU => {
              const uU = UU.toLowerCase();
              return ug.includes(uU) || tg.some((UU => uU.includes(UU)))
            })(uU) && (UU[uU] = "redacted")
          }))
        },
        gg = ["/s/", "/e/", "/i/"];

      function pg(UU, uU, FU, tU) {
        if (La(UU)) return UU;
        let aU = (null == uU ? void 0 : uU["content-length"]) || function(UU) {
          return new Blob([UU]).size
        }(UU);
        return Ka(aU) && (aU = parseInt(aU)), aU > FU ? `[SessionRecording] ${tU} body too large to record (${aU} bytes)` : UU
      }

      function ng(UU, uU) {
        if (La(UU)) return UU;
        let FU = UU;
        return function(UU) {
          let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (La(UU)) return !1;
          if (Ka(UU)) {
            if (UU = UU.trim(), uU ? la.test((UU || "").replace(/[- ]/g, "")) : function(UU) {
                let uU;
                for (Oa.lastIndex = 0; uU = Oa.exec(UU);) {
                  const UU = uU[2];
                  if (!UU) continue;
                  const FU = UU.replace(/[- ]/g, "");
                  for (let uU = 0; FU.length > uU; uU++)
                    for (const UU of Ta) {
                      const tU = uU + UU;
                      if (FU.length >= tU) {
                        const UU = FU.slice(uU, tU);
                        if (la.test(UU) && Ya(UU)) return !0
                      }
                    }
                }
                return !1
              }(UU)) return !1;
            if (uU ? Ha.test(UU) : function(UU) {
                let uU;
                for (ma.lastIndex = 0; uU = ma.exec(UU);) {
                  const UU = uU[1],
                    FU = uU[3];
                  if (!(UU && FU && wa.test(UU) && wa.test(FU))) return !0
                }
                return !1
              }(UU)) return !1
          }
          return !0
        }(FU, !1) || (FU = "[SessionRecording] " + uU + " body redacted"), ja(Fg, (UU => {
          (null == FU ? void 0 : FU.length) && -1 !== (null == FU ? void 0 : FU.indexOf(UU)) && (FU = "[SessionRecording] " + uU + " body redacted as might contain: " + UU)
        })), FU
      }
      const Ng = new WeakSet,
        dg = Za("[Recorder]"),
        Ag = UU => "navigation" === UU.entryType,
        og = UU => "resource" === UU.entryType,
        Wg = () => {};

      function Kg(UU, uU) {
        var FU;
        return Ag(uU) && "complete" === (null === (FU = UU.document) || void 0 === FU ? void 0 : FU.readyState) && uU.loadEventEnd > 0
      }

      function xg(UU, uU) {
        return uU.recordInitialRequests ? UU.performance.getEntries().filter((FU => Kg(UU, FU) || og(FU) && uU.initiatorTypes.includes(FU.initiatorType))) : uU.performanceEntryTypeToObserve.includes("navigation") ? function(UU) {
          var uU;
          return "complete" !== (null === (uU = UU.document) || void 0 === uU ? void 0 : uU.readyState) ? [] : UU.performance.getEntriesByType("navigation").filter((uU => Kg(UU, uU)))
        }(UU) : []
      }

      function Lg(UU, uU) {
        return !!uU && (ba(uU) || uU[UU])
      }

      function eg(UU) {
        if ("undefined" == typeof Request) return !1;
        if (UU instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(UU)
        } catch (UU) {
          return !1
        }
      }
      const bg = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function qg(UU) {
        let {
          type: uU,
          recordBody: FU,
          headers: tU,
          url: aU
        } = UU;

        function gU(UU) {
          const uU = Object.keys(tU).find((UU => "content-type" === UU.toLowerCase())),
            FU = uU && tU[uU];
          return UU.some((UU => null == FU ? void 0 : FU.toLowerCase().includes(UU)))
        }
        if (!FU) return !1;
        if (function UU(uU) {
            try {
              return "string" == typeof uU ? uU.startsWith("blob:") : uU instanceof URL ? "blob:" === uU.protocol : !!eg(uU) && UU(uU.url)
            } catch (UU) {
              return !1
            }
          }(aU)) return !1;
        if (gU(bg)) return !1;
        if (ba(FU)) return !0;
        if (da(FU)) return gU(FU);
        const pU = FU[uU];
        return ba(pU) ? pU : gU(pU)
      }

      function Cg(UU, uU, FU, tU, aU) {
        return vg.apply(this, arguments)
      }

      function vg() {
        return vg = gU((function*(UU, uU, FU, tU, aU) {
          let gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (gU > 10) return dg.warn("Failed to get performance entry for request", {
            url: FU,
            initiatorType: uU
          }), null;
          const pU = function(UU, uU) {
            for (let FU = UU.length - 1; FU >= 0; FU -= 1)
              if (uU(UU[FU])) return UU[FU]
          }(UU.performance.getEntriesByName(FU), (UU => og(UU) && UU.initiatorType === uU && (Wa(tU) || UU.startTime >= tU) && (Wa(aU) || aU >= UU.startTime)));
          return pU || (yield new Promise((UU => setTimeout(UU, 50 * gU))), Cg(UU, uU, FU, tU, aU, gU + 1))
        })), vg.apply(this, arguments)
      }

      function ig(UU) {
        let {
          body: uU,
          options: FU,
          url: tU
        } = UU;
        if (La(uU)) return null;
        const {
          hostname: aU,
          isHostDenied: gU
        } = Xa(tU, FU);
        if (gU) return aU + " is in deny list";
        if (Ka(uU)) return uU;
        if ((UU => "u" > typeof Document && UU instanceof Document)(uU)) return uU.textContent;
        if (qa(uU)) return function(UU) {
          let uU, FU, tU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const aU = [];
          return ja(UU, (function(UU, tU) {
            Wa(UU) || Wa(tU) || "undefined" === tU || (uU = encodeURIComponent((UU => UU instanceof File)(UU) ? UU.name : UU.toString()), FU = encodeURIComponent(tU), aU[aU.length] = FU + "=" + uU)
          })), aU.join(tU)
        }(uU);
        if (oa(uU)) try {
          return JSON.stringify(uU)
        } catch (uU) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(uU)
      }

      function sg(UU, uU) {
        let {
          entry: FU,
          method: aU,
          status: gU,
          networkRequest: pU,
          isInitial: nU,
          start: NU,
          end: dU,
          url: AU,
          initiatorType: oU
        } = uU;
        NU = FU ? FU.startTime : NU, dU = FU ? FU.responseEnd : dU;
        const WU = Math.floor(Date.now() - UU.performance.now()),
          KU = Math.floor(WU + (NU || 0)),
          xU = [tU(tU({}, FU ? JSON.parse(JSON.stringify(FU.toJSON())) : {
            name: AU
          }), {}, {
            startTime: Wa(NU) ? void 0 : Math.round(NU),
            endTime: Wa(dU) ? void 0 : Math.round(dU),
            timeOrigin: WU,
            timestamp: KU,
            method: aU,
            initiatorType: oU || (FU ? FU.initiatorType : void 0),
            status: gU,
            requestHeaders: pU.requestHeaders,
            requestBody: pU.requestBody,
            responseHeaders: pU.responseHeaders,
            responseBody: pU.responseBody,
            isInitial: nU
          })];
        if ((UU => !xa(UU) && ("navigation" === UU.entryType || "resource" === UU.entryType))(FU))
          for (const tU of FU.serverTiming || []) xU.push({
            timeOrigin: WU,
            timestamp: KU,
            startTime: Math.round(FU.startTime),
            name: tU.name,
            duration: tU.duration,
            entryType: "serverTiming"
          });
        return xU
      }
      const Gg = ["video/", "audio/"];

      function Pg(UU) {
        return oa(UU) && Aa(UU.getReader) && Aa(UU.tee)
      }
      const hg = "[SessionReplay] Timeout while trying to read body",
        Eg = "[SessionReplay] Failed to read body";

      function yg(UU) {
        return `${Eg}: ${UU}`
      }

      function cg(UU) {
        return `[SessionReplay] Body too large to record (> ${UU} bytes)`
      }

      function zg(UU, uU) {
        if (!uU.streamNetworkBody) return function(UU) {
          return new Promise((uU => {
            const FU = setTimeout((() => uU(hg)), 500);
            try {
              UU.clone().text().then((UU => uU(UU)), (UU => uU(yg(UU)))).finally((() => clearTimeout(FU)))
            } catch (UU) {
              clearTimeout(FU), uU(Eg)
            }
          }))
        }(UU);
        const FU = Da(uU);
        return function(UU, uU) {
          try {
            var FU, tU;
            const aU = null === (FU = UU.headers) || void 0 === FU || null === (tU = FU.get) || void 0 === tU ? void 0 : tU.call(FU, "content-length");
            if (!aU) return !1;
            const gU = parseInt(aU, 10);
            return Number.isFinite(gU) && gU > uU
          } catch (UU) {
            return !1
          }
        }(UU, FU) ? Promise.resolve(cg(FU)) : function(UU, uU) {
          return new Promise((FU => {
            let tU, aU = !1;

            function gU() {
              try {
                null == tU || tU.cancel().catch((() => {}))
              } catch (UU) {}
            }

            function pU(UU) {
              aU || (aU = !0, clearTimeout(nU), gU(), FU(UU))
            }
            const nU = setTimeout((() => pU(hg)), 500);
            let NU;
            try {
              NU = UU.clone()
            } catch (UU) {
              return void pU(Eg)
            }
            const dU = NU.body;
            if (!Pg(dU) || "undefined" == typeof TextDecoder) {
              try {
                NU.text().then((UU => pU(UU)), (UU => pU(yg(UU))))
              } catch (UU) {
                pU(Eg)
              }
              return
            }
            try {
              tU = dU.getReader()
            } catch (UU) {
              return void pU(Eg)
            }
            const AU = [];
            let oU = 0;
            ! function UU() {
              tU.read().then((FU => {
                let {
                  done: tU,
                  value: nU
                } = FU;
                if (aU) gU();
                else if (tU) pU((new TextDecoder).decode(function(UU, uU) {
                  const FU = new Uint8Array(uU);
                  let tU = 0;
                  for (const aU of UU) FU.set(aU, tU), tU += aU.byteLength;
                  return FU
                }(AU, oU)));
                else {
                  if (nU) {
                    if (oU + nU.byteLength > uU) return void pU(cg(uU));
                    oU += nU.byteLength, AU.push(nU)
                  }
                  UU()
                }
              }), (UU => pU(yg(UU))))
            }()
          }))
        }(UU, FU)
      }

      function Jg(UU) {
        return Sg.apply(this, arguments)
      }

      function Sg() {
        return (Sg = gU((function*(UU) {
          let {
            r: uU,
            options: FU,
            url: tU
          } = UU;
          const {
            hostname: aU,
            isHostDenied: gU
          } = Xa(tU, FU);
          return gU ? Promise.resolve(aU + " is in deny list") : zg(uU, FU)
        }))).apply(this, arguments)
      }

      function Zg(UU) {
        return jg.apply(this, arguments)
      }

      function jg() {
        return (jg = gU((function*(UU) {
          let {
            r: uU,
            options: FU,
            url: tU
          } = UU;
          const aU = function(UU) {
            let {
              r: uU,
              options: FU,
              url: tU
            } = UU;
            var aU;
            if ("chunked" === uU.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const gU = null === (aU = uU.headers.get("Content-Type")) || void 0 === aU ? void 0 : aU.toLowerCase(),
              pU = Gg.some((UU => null == gU ? void 0 : gU.startsWith(UU)));
            if (gU && pU) return `Content-Type ${gU} is not supported`;
            const {
              hostname: nU,
              isHostDenied: NU
            } = Xa(tU, FU);
            return NU ? nU + " is in deny list" : null
          }({
            r: uU,
            options: FU,
            url: tU
          });
          return xa(aU) ? zg(uU, FU) : Promise.resolve(aU)
        }))).apply(this, arguments)
      }
      let Qg = null;

      function rg(UU, uU, FU) {
        if (!("performance" in uU)) return () => {};
        if (Qg) return dg.warn("Network observer already initialised, doing nothing"), () => {};
        const aU = FU ? Object.assign({}, Ug, FU) : Ug;
        let pU = !0,
          nU = !1;
        const NU = uU => {
            if (!pU) return;
            const FU = [];
            let gU = !1;
            uU.requests.forEach((UU => {
              const uU = "serverTiming" === UU.entryType;
              if (uU && gU) return;
              let tU;
              try {
                tU = aU.maskRequestFn(UU)
              } catch (UU) {
                return nU || (nU = !0, dg.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(uU || (gU = !0))
              }
              uU || (gU = !tU || (UU => !!UU && Ng.has(UU))(tU)), tU && FU.push(tU)
            })), FU.length > 0 && UU(tU(tU({}, uU), {}, {
              requests: FU
            }))
          },
          dU = function(UU, uU, FU) {
            try {
              UU({
                requests: xg(uU, FU).flatMap((UU => sg(uU, {
                  entry: UU,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (UU) {
              dg.error("Failed to capture initial performance entries for network capture", UU)
            }
            const tU = uU.PerformanceObserver,
              aU = null == tU ? void 0 : tU.supportedEntryTypes;
            if (!tU || !da(aU)) return;
            const gU = aU.filter((UU => FU.performanceEntryTypeToObserve.includes(UU)));
            if (!gU.length) return;
            const pU = new tU((tU => {
              UU({
                requests: tU.getEntries().filter((UU => Ag(UU) || og(UU) && FU.initiatorTypes.includes(UU.initiatorType) && (UU => !FU.recordBody && !FU.recordHeaders || "xmlhttprequest" !== UU.initiatorType && "fetch" !== UU.initiatorType)(UU))).flatMap((UU => sg(uU, {
                  entry: UU,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return pU.observe({
              entryTypes: gU
            }), () => {
              pU.disconnect()
            }
          }(NU, uU, aU),
          AU = aU.recordHeaders || aU.recordBody;
        if (!dU && !AU) return pU = !1, Wg;
        let oU = () => {},
          WU = () => {};
        return AU && (oU = function(UU, uU, FU) {
          if (!FU.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const tU = Lg("request", FU.recordHeaders),
            aU = Lg("response", FU.recordHeaders),
            gU = Ma(uU.XMLHttpRequest.prototype, "open", (gU => function(pU, nU) {
              let NU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                dU = arguments.length > 3 ? arguments[3] : void 0,
                AU = arguments.length > 4 ? arguments[4] : void 0;
              const oU = this;
              try {
                const gU = new Request(nU),
                  NU = {};
                let dU, AU;
                const WU = {},
                  KU = oU.setRequestHeader.bind(oU);
                oU.setRequestHeader = (UU, uU) => (WU[UU] = uU, KU(UU, uU)), tU && (NU.requestHeaders = WU);
                const xU = oU.send.bind(oU);
                oU.send = UU => (qg({
                  type: "request",
                  headers: WU,
                  url: nU,
                  recordBody: FU.recordBody
                }) && (NU.requestBody = ig({
                  body: UU,
                  options: FU,
                  url: nU
                })), dU = uU.performance.now(), xU(UU));
                const LU = () => {
                    oU.removeEventListener("readystatechange", eU), oU.removeEventListener("error", LU), oU.removeEventListener("abort", LU), oU.removeEventListener("timeout", LU)
                  },
                  eU = () => {
                    if (oU.readyState !== oU.DONE) return;
                    LU(), AU = uU.performance.now();
                    const tU = {};
                    oU.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((UU => {
                      const uU = UU.split(": "),
                        FU = uU.shift(),
                        aU = uU.join(": ");
                      FU && (tU[FU] = aU)
                    })), aU && (NU.responseHeaders = tU), qg({
                      type: "response",
                      headers: tU,
                      url: nU,
                      recordBody: FU.recordBody
                    }) && (NU.responseBody = ig({
                      body: oU.response,
                      options: FU,
                      url: nU
                    })), Cg(uU, "xmlhttprequest", gU.url, dU, AU).then((FU => {
                      UU({
                        requests: sg(uU, {
                          entry: FU,
                          method: pU,
                          status: null == oU ? void 0 : oU.status,
                          networkRequest: NU,
                          start: dU,
                          end: AU,
                          url: nU.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                oU.addEventListener("readystatechange", eU), oU.addEventListener("error", LU), oU.addEventListener("abort", LU), oU.addEventListener("timeout", LU)
              } catch (UU) {
                dg.error("Failed to instrument XHR for network capture", UU)
              }
              gU.call(oU, pU, nU.toString(), NU, dU, AU)
            }));
          return () => {
            gU()
          }
        }(NU, uU, aU), WU = !0 === aU.captureFetchSynchronously ? function(UU, uU, FU) {
          if (!FU.initiatorTypes.includes("fetch")) return () => {};
          const tU = Lg("request", FU.recordHeaders),
            aU = Lg("response", FU.recordHeaders),
            pU = Ma(uU, "fetch", (pU => function(nU, NU) {
              let dU;
              try {
                dU = new Request(nU, NU)
              } catch (UU) {
                dg.error("Failed to instrument fetch for network capture", UU);
                try {
                  return Promise.resolve(pU(nU, NU))
                } catch (UU) {
                  return new Promise(((FU, tU) => tU(UU)))
                }
              }
              const AU = {};
              let oU, WU;
              const KU = gU((function*() {
                  try {
                    const UU = {};
                    dU.headers.forEach(((uU, FU) => {
                      UU[FU] = uU
                    })), tU && (AU.requestHeaders = UU), !Pg(null == NU ? void 0 : NU.body) && qg({
                      type: "request",
                      headers: UU,
                      url: nU,
                      recordBody: FU.recordBody
                    }) && (AU.requestBody = yield Jg({
                      r: dU,
                      options: FU,
                      url: nU
                    }))
                  } catch (UU) {
                    dg.error("Failed to record fetch request for network capture", UU)
                  }
                }))(),
                xU = (LU = gU((function*(UU) {
                  try {
                    const uU = {};
                    UU.headers.forEach(((UU, FU) => {
                      uU[FU] = UU
                    })), aU && (AU.responseHeaders = uU), qg({
                      type: "response",
                      headers: uU,
                      url: nU,
                      recordBody: FU.recordBody
                    }) && (AU.responseBody = yield Zg({
                      r: UU,
                      options: FU,
                      url: nU
                    }))
                  } catch (UU) {
                    dg.error("Failed to record fetch response for network capture", UU)
                  }
                })), function(UU) {
                  return LU.apply(this, arguments)
                });
              var LU;
              try {
                oU = uU.performance.now()
              } catch (UU) {}
              let eU;
              try {
                eU = eg(nU) ? pU(dU) : pU(nU, NU)
              } catch (UU) {
                eU = new Promise(((FU, tU) => tU(UU)))
              }
              const bU = Promise.resolve(eU).then((UU => {
                try {
                  WU = uU.performance.now()
                } catch (UU) {}
                return {
                  status: "fulfilled",
                  response: UU
                }
              }), (UU => ({
                status: "rejected",
                error: UU
              })));
              return gU((function*() {
                let FU;
                try {
                  yield KU;
                  const UU = yield bU;
                  if ("rejected" === UU.status) throw UU.error;
                  return FU = UU.response, yield xU(FU), FU
                } finally {
                  (tU = FU, Cg(uU, "fetch", dU.url, oU, WU).then((FU => {
                    UU({
                      requests: sg(uU, {
                        entry: FU,
                        method: dU.method,
                        status: null == tU ? void 0 : tU.status,
                        networkRequest: AU,
                        start: oU,
                        end: WU,
                        url: dU.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var tU
              }))()
            }));
          return () => {
            pU()
          }
        }(NU, uU, aU) : function(UU, uU, FU) {
          if (!FU.initiatorTypes.includes("fetch")) return () => {};
          const tU = Lg("request", FU.recordHeaders),
            aU = Lg("response", FU.recordHeaders),
            pU = Ma(uU, "fetch", (pU => function() {
              var nU = gU((function*(gU, nU) {
                let NU, dU;
                try {
                  NU = new Request(gU, nU)
                } catch (UU) {
                  return dg.error("Failed to instrument fetch for network capture", UU), pU(gU, nU)
                }
                const AU = {};
                let oU, WU;
                try {
                  try {
                    const UU = {};
                    NU.headers.forEach(((uU, FU) => {
                      UU[FU] = uU
                    })), tU && (AU.requestHeaders = UU), !Pg(null == nU ? void 0 : nU.body) && qg({
                      type: "request",
                      headers: UU,
                      url: gU,
                      recordBody: FU.recordBody
                    }) && (AU.requestBody = yield Jg({
                      r: NU,
                      options: FU,
                      url: gU
                    }))
                  } catch (UU) {
                    dg.error("Failed to record fetch request for network capture", UU)
                  }
                  oU = uU.performance.now(), dU = eg(gU) ? yield pU(NU): yield pU(gU, nU), WU = uU.performance.now();
                  try {
                    const UU = {};
                    dU.headers.forEach(((uU, FU) => {
                      UU[FU] = uU
                    })), aU && (AU.responseHeaders = UU), qg({
                      type: "response",
                      headers: UU,
                      url: gU,
                      recordBody: FU.recordBody
                    }) && (AU.responseBody = yield Zg({
                      r: dU,
                      options: FU,
                      url: gU
                    }))
                  } catch (UU) {
                    dg.error("Failed to record fetch response for network capture", UU)
                  }
                  return dU
                } finally {
                  Cg(uU, "fetch", NU.url, oU, WU).then((FU => {
                    UU({
                      requests: sg(uU, {
                        entry: FU,
                        method: NU.method,
                        status: null == dU ? void 0 : dU.status,
                        networkRequest: AU,
                        start: oU,
                        end: WU,
                        url: NU.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(UU, uU) {
                return nU.apply(this, arguments)
              }
            }()));
          return () => {
            pU()
          }
        }(NU, uU, aU)), Qg = () => {
          pU = !1, null == dU || dU(), oU(), WU(), Qg = null
        }, Qg
      }
      const Ig = "$replay_override_sampling",
        kg = "$replay_override_linked_flag",
        Bg = "$replay_override_url_trigger",
        Mg = "$replay_override_event_trigger",
        Xg = "$session_is_sampled",
        Rg = "$session_recording_url_trigger_activated_session",
        fg = "$session_recording_event_trigger_activated_session",
        lg = "$posthog_sr_group_event_trigger_",
        Og = "$posthog_sr_group_url_trigger_",
        Tg = "$sess_rec_flush_size",
        Hg = "$sdk_debug_replay_event_trigger_status",
        mg = "$sdk_debug_replay_linked_flag_trigger_status",
        wg = "$sdk_debug_replay_matched_recording_trigger_groups",
        Yg = "$sdk_debug_replay_pending_trigger_conditions",
        Vg = "$sdk_debug_replay_remote_trigger_matching_config",
        Dg = "$sdk_debug_replay_trigger_groups_count",
        Up = "$sdk_debug_replay_url_trigger_status",
        Fp = "$sdk_debug_rrweb_attached",
        tp = "$sdk_debug_rrweb_start_attempted",
        ap = "$session_recording_start_reason",
        gp = "disabled",
        pp = "sampled",
        np = "active",
        Np = "buffering",
        dp = "paused",
        Ap = "rrweb_error",
        op = "trigger_activated",
        Wp = "trigger_pending",
        Kp = "trigger_disabled";

      function xp(UU, uU, FU, tU, aU, gU) {
        return 0 === uU ? Kp : (null == UU ? void 0 : UU.get_property(FU ? tU + FU : aU)) === gU ? op : Wp
      }

      function Lp(UU, uU, FU) {
        return uU.some((uU => {
          var tU;
          return "regex" === uU.matching && (null !== (tU = null == FU ? void 0 : FU.get(uU.url)) && void 0 !== tU ? tU : new RegExp(uU.url)).test(UU)
        }))
      }

      function ep(UU) {
        return UU.includes("trigger_activated") ? op : UU.includes("trigger_pending") ? Wp : Kp
      }

      function bp(UU) {
        const uU = new Set(UU);
        switch (uU.delete(Kp), uU.size) {
          case 0:
            return Kp;
          case 1:
            return Array.from(uU)[0];
          default:
            return Wp
        }
      }
      var qp = class {
          constructor(UU) {
            this.q = UU
          }
          triggerStatus(UU) {
            return ep(this.q.map((uU => uU.triggerStatus(UU))))
          }
          triggerStatusNoSideEffects(UU) {
            return ep(this.q.map((uU => uU.triggerStatusNoSideEffects(UU))))
          }
          stop() {
            this.q.forEach((UU => UU.stop()))
          }
        },
        Cp = class {
          constructor(UU) {
            this.q = UU
          }
          triggerStatus(UU) {
            return bp(this.q.map((uU => uU.triggerStatus(UU))))
          }
          triggerStatusNoSideEffects(UU) {
            return bp(this.q.map((uU => uU.triggerStatusNoSideEffects(UU))))
          }
          stop() {
            this.q.forEach((UU => UU.stop()))
          }
        },
        vp = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return op
          }
          stop() {}
        };
      const ip = UU => "sessionRecording" in UU;
      var sp = class {
          constructor(UU, uU) {
            this._instance = UU, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = uU
          }
          onConfig(UU) {
            var uU, FU;
            this.j = (ip(UU) ? oa(UU.sessionRecording) ? null === (uU = UU.sessionRecording) || void 0 === uU ? void 0 : uU.urlTriggers : [] : null == UU ? void 0 : UU.urlTriggers) || [], this.B = (ip(UU) ? oa(UU.sessionRecording) ? null === (FU = UU.sessionRecording) || void 0 === FU ? void 0 : FU.urlBlocklist : [] : null == UU ? void 0 : UU.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const UU of this.j)
              if ("regex" === UU.matching && !this.H.has(UU.url)) try {
                this.H.set(UU.url, new RegExp(UU.url))
              } catch (uU) {
                Sa.error("Invalid URL trigger regex pattern:", UU.url, uU)
              }
            for (const UU of this.B)
              if ("regex" === UU.matching && !this.U.has(UU.url)) try {
                this.U.set(UU.url, new RegExp(UU.url))
              } catch (uU) {
                Sa.error("Invalid URL blocklist regex pattern:", UU.url, uU)
              }
          }
          onRemoteConfig(UU) {
            this.onConfig(UU)
          }
          Z(UU) {
            return xp(this._instance, this.j.length, this.V, Og, Rg, UU)
          }
          triggerStatus(UU) {
            const uU = this.triggerStatusNoSideEffects(UU);
            return this._instance.register_for_session({
              [Up]: uU
            }), uU
          }
          triggerStatusNoSideEffects(UU) {
            return this.Z(UU)
          }
          isCurrentUrlBlocked() {
            const UU = Ra(this._instance);
            if (!UU) return !1;
            try {
              return Lp(UU, this.B, this.U)
            } catch (UU) {
              return !0
            }
          }
          checkUrlBlocklist(UU, uU) {
            const FU = Ra(this._instance);
            if (!FU) return;
            if (FU === this.W) return;
            this.W = FU;
            const tU = this.urlBlocked,
              aU = Lp(FU, this.B, this.U);
            tU && aU || (aU && !tU ? UU() : !aU && tU && uU())
          }
          checkUrlTriggerConditions(UU, uU, FU, tU) {
            const aU = Ra(this._instance);
            if (!aU) return;
            if (aU === this.W) return;
            this.W = aU;
            const gU = this.urlBlocked,
              pU = Lp(aU, this.B, this.U);
            pU && !gU ? UU() : !pU && gU && uU();
            const nU = this.Z(tU) === op,
              NU = Lp(aU, this.j, this.H);
            !nU && NU && FU("url", aU)
          }
          stop() {
            this.W = ""
          }
        },
        Gp = class {
          constructor(UU) {
            this._instance = UU, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const UU = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [mg]: UU
            }), UU
          }
          triggerStatusNoSideEffects() {
            let UU = Wp;
            return La(this.linkedFlag) && (UU = Kp), this.linkedFlagSeen && (UU = op), UU
          }
          onConfig(UU, uU) {
            var FU;
            if (this.linkedFlag = (ip(UU) ? oa(UU.sessionRecording) ? null === (FU = UU.sessionRecording) || void 0 === FU ? void 0 : FU.linkedFlag : null : null == UU ? void 0 : UU.linkedFlag) || null, !La(this.linkedFlag) && !this.linkedFlagSeen) {
              const UU = Ka(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                FU = Ka(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((tU, aU) => {
                let gU = !1;
                if (oa(aU) && UU in aU) {
                  const uU = aU[UU];
                  gU = ba(uU) ? !0 === uU : FU ? uU === FU : !!uU
                }
                const pU = gU && !this.linkedFlagSeen;
                this.linkedFlagSeen = gU, pU && uU(UU, FU)
              }))
            }
          }
          onRemoteConfig(UU, uU) {
            this.onConfig(UU, uU)
          }
          stop() {
            this.J()
          }
        },
        Pp = class {
          constructor(UU, uU) {
            this._instance = UU, this.K = [], this.V = uU
          }
          onConfig(UU) {
            var uU;
            this.K = (ip(UU) ? oa(UU.sessionRecording) ? null === (uU = UU.sessionRecording) || void 0 === uU ? void 0 : uU.eventTriggers : [] : null == UU ? void 0 : UU.eventTriggers) || []
          }
          onRemoteConfig(UU) {
            this.onConfig(UU)
          }
          X(UU) {
            return xp(this._instance, this.K.length, this.V, lg, fg, UU)
          }
          triggerStatus(UU) {
            const uU = this.triggerStatusNoSideEffects(UU);
            return this._instance.register_for_session({
              [Hg]: uU
            }), uU
          }
          triggerStatusNoSideEffects(UU) {
            return this.X(UU)
          }
          checkEventTriggerConditions(UU, uU, FU) {
            if (0 === this.K.length) return;
            const tU = this.X(FU) === op,
              aU = this.K.includes(UU);
            !tU && aU && uU("event", UU)
          }
          stop() {}
        },
        hp = class {
          constructor(UU, uU, FU) {
            if (this._instance = UU, this.group = uU, this.Y = new sp(UU, uU.id), this.tt = new Pp(UU, uU.id), this.et = new Gp(UU), uU.conditions.events && uU.conditions.events.length > 0 || uU.conditions.urls && uU.conditions.urls.length > 0 || uU.conditions.flag) {
              const UU = (uU.conditions.events || []).map((UU => UU.name)),
                tU = {
                  urlTriggers: uU.conditions.urls || [],
                  eventTriggers: UU,
                  linkedFlag: uU.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(tU), this.tt.onConfig(tU), this.et.onConfig(tU, FU);
              const aU = [this.tt, this.Y, this.et];
              this.nt = "any" === uU.conditions.matchType ? new qp(aU) : new Cp(aU)
            } else this.nt = new vp
          }
          triggerStatus(UU) {
            return this.nt.triggerStatus(UU)
          }
          triggerStatusNoSideEffects(UU) {
            return this.nt.triggerStatusNoSideEffects(UU)
          }
          getPendingTriggerConditions(UU) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(UU) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(UU)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(UU)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((UU => {
              let {
                status: uU
              } = UU;
              return uU === Wp
            })).map((UU => {
              let {
                label: uU
              } = UU;
              return uU
            }))
          }
          checkEventTriggerConditions(UU, uU, FU) {
            this.tt.checkEventTriggerConditions(UU, uU, FU)
          }
          checkUrlTriggerConditions(UU, uU, FU, tU) {
            this.Y.checkUrlTriggerConditions(UU, uU, FU, tU)
          }
          activateTrigger(UU, uU) {
            var FU;
            const tU = "url" === UU ? Og + this.group.id : lg + this.group.id;
            null === (FU = this._instance.persistence) || void 0 === FU || FU.register({
              [tU]: uU
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function Ep(UU) {
        if (UU.rrwebError) return Ap;
        if (!UU.receivedFlags) return Np;
        if (!UU.isRecordingEnabled) return gp;
        if (UU.urlTriggerMatching.urlBlocked) return dp;
        const uU = !0 === UU.isSampled,
          FU = new qp([UU.eventTriggerMatching, UU.urlTriggerMatching, UU.linkedFlagMatching]).triggerStatus(UU.sessionId);
        return uU ? pp : "trigger_activated" === FU ? np : "trigger_pending" === FU ? Np : !1 === UU.isSampled ? gp : np
      }

      function yp(UU) {
        if (UU.rrwebError) return Ap;
        if (!UU.receivedFlags) return Np;
        if (!UU.isRecordingEnabled) return gp;
        if (UU.urlTriggerMatching.urlBlocked) return dp;
        const uU = new Cp([UU.eventTriggerMatching, UU.urlTriggerMatching, UU.linkedFlagMatching]).triggerStatus(UU.sessionId),
          FU = uU !== Kp,
          tU = ba(UU.isSampled);
        return FU && "trigger_pending" === uU ? Np : FU && "trigger_disabled" === uU || tU && !UU.isSampled ? gp : !0 === UU.isSampled ? pp : np
      }

      function cp() {
        const UU = [];
        return function(uU, FU) {
          if (oa(FU) || da(FU)) {
            for (; UU.length > 0 && UU[UU.length - 1] !== this;) UU.pop();
            return UU.includes(FU) ? "[Circular]" : (UU.push(FU), FU)
          }
          return FU
        }
      }

      function zp(UU) {
        try {
          const uU = JSON.stringify(UU, cp());
          return uU ? new Blob([uU]).size : 0
        } catch (UU) {
          return -1
        }
      }

      function Jp(UU) {
        if (xa(UU)) return 4;
        if (Wa(UU)) return 0;
        switch (typeof UU) {
          case "string":
            return UU.length + 2;
          case "number":
            return String(UU).length;
          case "boolean":
            return UU ? 4 : 5;
          case "object": {
            if (da(UU)) {
              let uU = 2;
              for (let FU = 0; UU.length > FU; FU++) {
                FU > 0 && (uU += 1);
                const tU = UU[FU];
                uU += Wa(tU) || xa(tU) ? 4 : Jp(tU)
              }
              return uU
            }
            const uU = UU;
            let FU = 2,
              tU = !0;
            for (const UU in uU) {
              if (!{}.hasOwnProperty.call(uU, UU)) continue;
              const aU = uU[UU];
              Wa(aU) || (tU || (FU += 1), tU = !1, FU += UU.length + 3 + Jp(aU))
            }
            return FU
          }
          default:
            return 0
        }
      }

      function Sp(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (UU.size >= uU && UU.data.length > 1) {
          const uU = Math.floor(UU.data.length / 2),
            FU = UU.sizes.slice(0, uU),
            tU = UU.sizes.slice(uU);
          return [Sp({
            size: FU.reduce(((UU, uU) => UU + uU), 0),
            data: UU.data.slice(0, uU),
            sizes: FU,
            sessionId: UU.sessionId,
            windowId: UU.windowId
          }), Sp({
            size: tU.reduce(((UU, uU) => UU + uU), 0),
            data: UU.data.slice(uU),
            sizes: tU,
            sessionId: UU.sessionId,
            windowId: UU.windowId
          })].flatMap((UU => UU))
        }
        return [UU]
      }
      var Zp = Uint8Array,
        jp = Uint16Array,
        Qp = Uint32Array,
        rp = new Zp([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        Ip = new Zp([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        kp = new Zp([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        Bp = function(UU, uU) {
          for (var FU = new jp(31), tU = 0; 31 > tU; ++tU) FU[tU] = uU += 1 << UU[tU - 1];
          var aU = new Qp(FU[30]);
          for (tU = 1; 30 > tU; ++tU)
            for (var gU = FU[tU]; FU[tU + 1] > gU; ++gU) aU[gU] = gU - FU[tU] << 5 | tU;
          return [FU, aU]
        },
        Mp = Bp(rp, 2),
        Xp = Mp[1];
      Mp[0][28] = 258, Xp[258] = 28;
      for (var Rp = Bp(Ip, 0)[1], fp = new jp(32768), lp = 0; 32768 > lp; ++lp) {
        var Op = (43690 & lp) >>> 1 | (21845 & lp) << 1;
        fp[lp] = ((65280 & (Op = (61680 & (Op = (52428 & Op) >>> 2 | (13107 & Op) << 2)) >>> 4 | (3855 & Op) << 4)) >>> 8 | (255 & Op) << 8) >>> 1
      }
      var Tp = function(UU, uU, FU) {
          for (var tU = UU.length, aU = 0, gU = new jp(uU); tU > aU; ++aU) ++gU[UU[aU] - 1];
          var pU, nU = new jp(uU);
          for (aU = 0; uU > aU; ++aU) nU[aU] = nU[aU - 1] + gU[aU - 1] << 1;
          if (FU) {
            pU = new jp(1 << uU);
            var NU = 15 - uU;
            for (aU = 0; tU > aU; ++aU)
              if (UU[aU])
                for (var dU = aU << 4 | UU[aU], AU = uU - UU[aU], oU = nU[UU[aU] - 1]++ << AU, WU = oU | (1 << AU) - 1; WU >= oU; ++oU) pU[fp[oU] >>> NU] = dU
          } else
            for (pU = new jp(tU), aU = 0; tU > aU; ++aU) pU[aU] = fp[nU[UU[aU] - 1]++] >>> 15 - UU[aU];
          return pU
        },
        Hp = new Zp(288);
      for (lp = 0; 144 > lp; ++lp) Hp[lp] = 8;
      for (lp = 144; 256 > lp; ++lp) Hp[lp] = 9;
      for (lp = 256; 280 > lp; ++lp) Hp[lp] = 7;
      for (lp = 280; 288 > lp; ++lp) Hp[lp] = 8;
      var mp = new Zp(32);
      for (lp = 0; 32 > lp; ++lp) mp[lp] = 5;
      var wp = Tp(Hp, 9, 0),
        Yp = Tp(mp, 5, 0),
        Vp = function(UU) {
          return (UU / 8 | 0) + (7 & UU && 1)
        },
        Dp = function(UU, uU, FU) {
          (null == uU || 0 > uU) && (uU = 0), (null == FU || FU > UU.length) && (FU = UU.length);
          var tU = new(UU instanceof jp ? jp : UU instanceof Qp ? Qp : Zp)(FU - uU);
          return tU.set(UU.subarray(uU, FU)), tU
        },
        Un = function(UU, uU, FU) {
          var tU = uU / 8 | 0;
          UU[tU] |= FU <<= 7 & uU, UU[tU + 1] |= FU >>> 8
        },
        un = function(UU, uU, FU) {
          var tU = uU / 8 | 0;
          UU[tU] |= FU <<= 7 & uU, UU[tU + 1] |= FU >>> 8, UU[tU + 2] |= FU >>> 16
        },
        Fn = function(UU, uU) {
          for (var FU = [], tU = 0; UU.length > tU; ++tU) UU[tU] && FU.push({
            s: tU,
            f: UU[tU]
          });
          var aU = FU.length,
            gU = FU.slice();
          if (!aU) return [new Zp(0), 0];
          if (1 == aU) {
            var pU = new Zp(FU[0].s + 1);
            return pU[FU[0].s] = 1, [pU, 1]
          }
          FU.sort((function(UU, uU) {
            return UU.f - uU.f
          })), FU.push({
            s: -1,
            f: 25001
          });
          var nU = FU[0],
            NU = FU[1],
            dU = 0,
            AU = 1,
            oU = 2;
          for (FU[0] = {
              s: -1,
              f: nU.f + NU.f,
              l: nU,
              r: NU
            }; AU != aU - 1;) nU = FU[FU[oU].f > FU[dU].f ? dU++ : oU++], NU = FU[dU != AU && FU[oU].f > FU[dU].f ? dU++ : oU++], FU[AU++] = {
            s: -1,
            f: nU.f + NU.f,
            l: nU,
            r: NU
          };
          var WU = gU[0].s;
          for (tU = 1; aU > tU; ++tU) gU[tU].s > WU && (WU = gU[tU].s);
          var KU = new jp(WU + 1),
            xU = tn(FU[AU - 1], KU, 0);
          if (xU > uU) {
            tU = 0;
            var LU = 0,
              eU = xU - uU,
              bU = 1 << eU;
            for (gU.sort((function(UU, uU) {
                return KU[uU.s] - KU[UU.s] || UU.f - uU.f
              })); aU > tU; ++tU) {
              var qU = gU[tU].s;
              if (uU >= KU[qU]) break;
              LU += bU - (1 << xU - KU[qU]), KU[qU] = uU
            }
            for (LU >>>= eU; LU > 0;) {
              var CU = gU[tU].s;
              uU > KU[CU] ? LU -= 1 << uU - KU[CU]++ - 1 : ++tU
            }
            for (; tU >= 0 && LU; --tU) {
              var vU = gU[tU].s;
              KU[vU] == uU && (--KU[vU], ++LU)
            }
            xU = uU
          }
          return [new Zp(KU), xU]
        },
        tn = function(UU, uU, FU) {
          return -1 == UU.s ? Math.max(tn(UU.l, uU, FU + 1), tn(UU.r, uU, FU + 1)) : uU[UU.s] = FU
        },
        an = function(UU) {
          for (var uU = UU.length; uU && !UU[--uU];);
          for (var FU = new jp(++uU), tU = 0, aU = UU[0], gU = 1, pU = function(UU) {
              FU[tU++] = UU
            }, nU = 1; uU >= nU; ++nU)
            if (UU[nU] == aU && nU != uU) ++gU;
            else {
              if (!aU && gU > 2) {
                for (; gU > 138; gU -= 138) pU(32754);
                gU > 2 && (pU(gU > 10 ? gU - 11 << 5 | 28690 : gU - 3 << 5 | 12305), gU = 0)
              } else if (gU > 3) {
                for (pU(aU), --gU; gU > 6; gU -= 6) pU(8304);
                gU > 2 && (pU(gU - 3 << 5 | 8208), gU = 0)
              }
              for (; gU--;) pU(aU);
              gU = 1, aU = UU[nU]
            } return [FU.subarray(0, tU), uU]
        },
        gn = function(UU, uU) {
          for (var FU = 0, tU = 0; uU.length > tU; ++tU) FU += UU[tU] * uU[tU];
          return FU
        },
        pn = function(UU, uU, FU) {
          var tU = FU.length,
            aU = Vp(uU + 2);
          UU[aU] = 255 & tU, UU[aU + 1] = tU >>> 8, UU[aU + 2] = 255 ^ UU[aU], UU[aU + 3] = 255 ^ UU[aU + 1];
          for (var gU = 0; tU > gU; ++gU) UU[aU + gU + 4] = FU[gU];
          return 8 * (aU + 4 + tU)
        },
        nn = function(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU) {
          Un(uU, AU++, FU), ++aU[256];
          for (var oU = Fn(aU, 15), WU = oU[0], KU = oU[1], xU = Fn(gU, 15), LU = xU[0], eU = xU[1], bU = an(WU), qU = bU[0], CU = bU[1], vU = an(LU), iU = vU[0], sU = vU[1], GU = new jp(19), PU = 0; qU.length > PU; ++PU) GU[31 & qU[PU]]++;
          for (PU = 0; iU.length > PU; ++PU) GU[31 & iU[PU]]++;
          for (var hU = Fn(GU, 7), EU = hU[0], yU = hU[1], cU = 19; cU > 4 && !EU[kp[cU - 1]]; --cU);
          var zU, JU, SU, ZU, jU = dU + 5 << 3,
            QU = gn(aU, Hp) + gn(gU, mp) + pU,
            rU = gn(aU, WU) + gn(gU, LU) + pU + 14 + 3 * cU + gn(GU, EU) + (2 * GU[16] + 3 * GU[17] + 7 * GU[18]);
          if (QU >= jU && rU >= jU) return pn(uU, AU, UU.subarray(NU, NU + dU));
          if (Un(uU, AU, 1 + (QU > rU)), AU += 2, QU > rU) {
            zU = Tp(WU, KU, 0), JU = WU, SU = Tp(LU, eU, 0), ZU = LU;
            var IU = Tp(EU, yU, 0);
            for (Un(uU, AU, CU - 257), Un(uU, AU + 5, sU - 1), Un(uU, AU + 10, cU - 4), AU += 14, PU = 0; cU > PU; ++PU) Un(uU, AU + 3 * PU, EU[kp[PU]]);
            AU += 3 * cU;
            for (var kU = [qU, iU], BU = 0; 2 > BU; ++BU) {
              var MU = kU[BU];
              for (PU = 0; MU.length > PU; ++PU) Un(uU, AU, IU[XU = 31 & MU[PU]]), AU += EU[XU], XU > 15 && (Un(uU, AU, MU[PU] >>> 5 & 127), AU += MU[PU] >>> 12)
            }
          } else zU = wp, JU = Hp, SU = Yp, ZU = mp;
          for (PU = 0; nU > PU; ++PU)
            if (tU[PU] > 255) {
              var XU;
              un(uU, AU, zU[257 + (XU = tU[PU] >>> 18 & 31)]), AU += JU[XU + 257], XU > 7 && (Un(uU, AU, tU[PU] >>> 23 & 31), AU += rp[XU]);
              var RU = 31 & tU[PU];
              un(uU, AU, SU[RU]), AU += ZU[RU], RU > 3 && (un(uU, AU, tU[PU] >>> 5 & 8191), AU += Ip[RU])
            } else un(uU, AU, zU[tU[PU]]), AU += JU[tU[PU]];
          return un(uU, AU, zU[256]), AU + JU[256]
        },
        Nn = new Qp([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        dn = (new Zp(0), function() {
          for (var UU = new Qp(256), uU = 0; 256 > uU; ++uU) {
            for (var FU = uU, tU = 9; --tU;) FU = (1 & FU && 3988292384) ^ FU >>> 1;
            UU[uU] = FU
          }
          return UU
        }()),
        An = function(UU, uU, FU) {
          for (; FU; ++uU) UU[uU] = FU, FU >>>= 8
        };

      function Wn(UU, uU) {
        var FU = "";
        if (!uU && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(UU);
        for (var tU = 0; UU.length > tU;) {
          var aU = UU[tU++];
          128 > aU || uU ? FU += String.fromCharCode(aU) : 224 > aU ? FU += String.fromCharCode((31 & aU) << 6 | 63 & UU[tU++]) : 240 > aU ? FU += String.fromCharCode((15 & aU) << 12 | (63 & UU[tU++]) << 6 | 63 & UU[tU++]) : (aU = ((15 & aU) << 18 | (63 & UU[tU++]) << 12 | (63 & UU[tU++]) << 6 | 63 & UU[tU++]) - 65536, FU += String.fromCharCode(55296 | aU >> 10, 56320 | 1023 & aU))
        }
        return FU
      }
      var Kn = class {
        constructor(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var FU, tU, aU, gU;
          this._rrweb = UU, this.it = uU, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const UU = Date.now(),
              uU = UU - this.ot;
            uU > 0 ? (this.ct = Math.min(this.dt, this.ct + uU / 1e3 * this.ht), this.ot = UU) : this.ot = UU
          }, this.ft = UU => {
            if (!this.rt[UU]) {
              var uU, FU;
              this.rt[UU] = !0;
              const tU = this.vt(UU);
              null === (uU = (FU = this.it).onBlockedNode) || void 0 === uU || uU.call(FU, UU, tU)
            }
          }, this.yt = UU => {
            const uU = this.vt(UU);
            if ("svg" !== (null == uU ? void 0 : uU.nodeName) && uU instanceof Element) {
              const UU = uU.closest("svg");
              if (UU) return [this._rrweb.mirror.getId(UU), UU]
            }
            return [UU, uU]
          }, this.vt = UU => this._rrweb.mirror.rgU(UU), this.bt = UU => {
            var uU, FU, tU, aU, gU, pU, nU, NU;
            return (null !== (uU = null === (FU = UU.removes) || void 0 === FU ? void 0 : FU.length) && void 0 !== uU ? uU : 0) + (null !== (tU = null === (aU = UU.attributes) || void 0 === aU ? void 0 : aU.length) && void 0 !== tU ? tU : 0) + (null !== (gU = null === (pU = UU.texts) || void 0 === pU ? void 0 : pU.length) && void 0 !== gU ? gU : 0) + (null !== (nU = null === (NU = UU.adds) || void 0 === NU ? void 0 : NU.length) && void 0 !== nU ? nU : 0)
          }, this.throttleMutations = UU => {
            if (3 !== UU.type || 0 !== UU.data.source) return UU;
            const uU = UU.data,
              FU = this.bt(uU);
            if (uU.attributes) {
              const UU = uU.attributes.length;
              uU.attributes = uU.attributes.filter((UU => {
                const [uU] = this.yt(UU.id);
                return !this.wt.consumeRateLimit(uU) && UU
              }));
              const FU = UU - uU.attributes.length;
              var tU, aU;
              FU > 0 && (null === (tU = (aU = this.it).onDroppedAttributeMutations) || void 0 === tU || tU.call(aU, FU))
            }
            const gU = this.bt(uU);
            if (0 === gU && FU !== gU) return;
            if (this.kt) return UU;
            this.ut();
            const pU = Jp(UU);
            var nU, NU;
            return pU > this.ct ? (null === (nU = (NU = this.it).onDroppedOversizedMutation) || void 0 === nU || nU.call(NU, pU), void this._t()) : (this.ct -= pU, UU)
          }, this._t = () => {
            if (this.St) return;
            const UU = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var UU, uU;
              this.St = void 0, this.st = Date.now(), null === (UU = (uU = this.it).requestFullSnapshot) || void 0 === UU || UU.call(uU)
            }), UU)
          }, this.wt = new va({
            bucketSize: null !== (FU = this.it.bucketSize) && void 0 !== FU ? FU : 100,
            refillRate: null !== (tU = this.it.refillRate) && void 0 !== tU ? tU : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: Sa
          }), this.dt = null !== (aU = this.it.bytesBucketSize) && void 0 !== aU ? aU : 0, this.ht = null !== (gU = this.it.bytesRefillRate) && void 0 !== gU ? gU : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const pU = this.it.resyncIntervalMs;
          this.xt = ea(pU) && Number.isFinite(pU) && pU > 0 ? pU : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(UU) {
        return 0 > UU ? Math.ceil(UU) : Math.floor(UU)
      }), Number.isInteger || (Number.isInteger = function(UU) {
        return ea(UU) && isFinite(UU) && Math.floor(UU) === UU
      }), Ua && !Wa(Ua.crypto) && crypto;
      let xn = null;
      const Ln = {
        At() {
          if (!xa(xn)) return xn;
          if (xn = !0, Wa(Ua)) xn = !1;
          else try {
            const UU = "__support__";
            Ln.$t(UU, "xyz"), '"xyz"' !== Ln.Ot(UU) && (xn = !1), Ln.Pt(UU)
          } catch (UU) {
            xn = !1
          }
          return xn
        },
        Lt(UU) {
          Sa.error("sessionStorage error: ", UU)
        },
        Ot(UU) {
          try {
            return null == Ua ? void 0 : Ua.sessionStorage.getItem(UU)
          } catch (UU) {
            Ln.Lt(UU)
          }
          return null
        },
        Dt(UU) {
          try {
            return JSON.parse(Ln.Ot(UU)) || null
          } catch (UU) {}
          return null
        },
        $t(UU, uU) {
          try {
            return null == Ua || Ua.sessionStorage.setItem(UU, JSON.stringify(uU)), !0
          } catch (UU) {
            Ln.Lt(UU)
          }
          return !1
        },
        Pt(UU) {
          try {
            null == Ua || Ua.sessionStorage.removeItem(UU)
          } catch (UU) {
            Ln.Lt(UU)
          }
        }
      };
      za.DEBUG = !1, za.LIB_VERSION = "1.438.7", za.LIB_NAME = "web";
      var en = za,
        bn = class {
          constructor(UU) {
            if (!UU.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = UU.get_property.bind(UU), this.Nt = UU.persistence.set_property.bind(UU.persistence)
          }
          trackSize(UU, uU) {
            this.Nt(Tg, {
              sessionId: UU,
              size: this.currentTrackedSize(UU) + uU
            })
          }
          currentTrackedSize(UU) {
            const uU = this.Ft(Tg);
            return oa(FU = uU) && Ka(FU.sessionId) && ea(FU.size) && uU.sessionId === UU ? uU.size : 0;
            var FU
          }
        };

      function qn(UU, uU) {
        return function(UU) {
          let uU = 0;
          for (let FU = 0; UU.length > FU; FU++) uU = (uU << 5) - uU + UU.charCodeAt(FU), uU |= 0;
          return Math.abs(uU)
        }(UU) % 100 < Ca(100 * uU, 0, 100, Sa)
      }
      const Cn = (UU, uU) => {
          if (!(UU => {
              try {
                new RegExp(UU)
              } catch (UU) {
                return !1
              }
              return !0
            })(uU)) return !1;
          try {
            return new RegExp(uU).test(UU)
          } catch (UU) {
            return !1
          }
        },
        vn = UU => UU.toLowerCase(),
        sn = {
          exact: (UU, uU) => uU.some((uU => UU.some((UU => uU === UU)))),
          is_not: (UU, uU) => uU.every((uU => UU.every((UU => uU !== UU)))),
          regex: (UU, uU) => uU.some((uU => UU.some((UU => Cn(uU, UU))))),
          not_regex: (UU, uU) => uU.every((uU => UU.every((UU => !Cn(uU, UU))))),
          icontains: (UU, uU) => uU.map(vn).some((uU => UU.map(vn).some((UU => uU.includes(UU))))),
          not_icontains: (UU, uU) => uU.map(vn).every((uU => UU.map(vn).every((UU => !uU.includes(UU))))),
          gt: (UU, uU) => uU.some((uU => {
            const FU = parseFloat(uU);
            return !isNaN(FU) && UU.some((UU => FU > parseFloat(UU)))
          })),
          lt: (UU, uU) => uU.some((uU => {
            const FU = parseFloat(uU);
            return !isNaN(FU) && UU.some((UU => FU < parseFloat(UU)))
          }))
        },
        Gn = new Set(["is_not", "not_icontains", "not_regex"]);

      function Pn(UU, uU, FU) {
        return !UU || 0 === UU.length || UU.every((UU => {
          const tU = "person" === UU.type ? FU : uU,
            aU = null == tU ? void 0 : tU[UU.key],
            gU = UU.operator || "exact";
          if (Wa(aU) || xa(aU)) return Gn.has(gU);
          const pU = sn[gU];
          return !!pU && !Wa(UU.value) && !xa(UU.value) && pU(da(UU.value) ? UU.value.map(String) : [String(UU.value)], da(aU) ? aU.map(String) : [String(aU)])
        }))
      }
      const hn = Za("[SessionRecording]");

      function En(UU, uU) {
        return uU ? UU : "!" + UU
      }

      function yn(UU, uU) {
        return UU === uU || UU !== "!" + uU && null
      }
      var cn = class {
          constructor(UU, uU, FU, tU, aU, gU, pU) {
            this._instance = UU, this.Y = uU, this.tt = FU, this.et = tU, this.qt = aU, this.jt = gU, this.Bt = pU, this.zt = null, this.Ht = yp
          }
          onRemoteConfig(UU) {
            this.zt = ea(UU.sampleRate) ? UU.sampleRate : null, "any" === UU.triggerMatchType ? (this.Ut = new qp([this.tt, this.Y]), this.Ht = Ep) : (this.Ut = new Cp([this.tt, this.Y]), this.Ht = yp), this._instance.register_for_session({
              [Vg]: UU.triggerMatchType
            }), this.Y.onConfig(UU), this.tt.onConfig(UU), this.et.onConfig(UU, ((UU, uU) => {
              this.qt("linked_flag_matched", {
                flag: UU,
                variant: uU
              }), this.Bt()
            }))
          }
          getStatus(UU) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: UU.isSampled,
              rrwebError: UU.rrwebError,
              urlTriggerMatching: UU.urlTriggerMatching,
              eventTriggerMatching: UU.eventTriggerMatching,
              linkedFlagMatching: UU.linkedFlagMatching,
              sessionId: UU.sessionId
            })
          }
          getMinimumDuration(UU) {
            const uU = this._instance.get_property("$session_recording_remote_config"),
              FU = null == uU ? void 0 : uU.minimumDurationMilliseconds;
            return ea(FU) ? FU : null
          }
          checkUrlTriggers(UU, uU, FU, tU) {
            this.Y.checkUrlTriggerConditions(uU, FU, tU, UU)
          }
          setupEventTriggerListeners(UU, uU, FU) {
            if (0 !== this.tt.K.length && La(this.Wt)) return this.Wt = UU((UU => {
              try {
                this.tt.checkEventTriggerConditions(UU.event, FU, uU)
              } catch (UU) {
                hn.error("Could not activate event trigger", UU)
              }
            })), this.Wt
          }
          makeSamplingDecisions(UU) {
            var uU;
            const FU = this.zt;
            var tU, aU;
            if (!ea(FU)) return null === (tU = this._instance.persistence) || void 0 === tU || tU.unregister("$session_is_sampled"), void(null === (aU = this._instance.persistence) || void 0 === aU || aU.unregister("$replay_sample_rate"));
            const gU = this._instance.get_property(Xg),
              pU = this._instance.get_property("$replay_sample_rate"),
              nU = yn(gU, UU),
              NU = ea(pU) && pU !== FU,
              dU = Wa(pU) && gU === UU,
              AU = NU || dU || !ba(nU),
              oU = AU ? qn(UU, FU) : nU;
            AU && (oU ? this.qt("sampled") : hn.warn(`Sample rate (${FU}) has determined that this sessionId (${UU}) will not be sent to the server.`)), null === (uU = this._instance.persistence) || void 0 === uU || uU.register({
              $session_is_sampled: En(UU, oU),
              $replay_sample_rate: xa(pU) && gU === UU ? null : FU
            })
          }
          ensureSamplingDecision(UU) {
            if (!ea(this.zt)) return;
            const uU = this._instance.get_property(Xg);
            ba(yn(uU, UU)) || this.makeSamplingDecisions(UU)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var UU, uU, FU, tU, aU;
            null === (UU = this._instance.persistence) || void 0 === UU || UU.unregister("$session_recording_event_trigger_activated_session"), null === (uU = this._instance.persistence) || void 0 === uU || uU.unregister("$session_recording_url_trigger_activated_session"), null === (FU = this._instance.persistence) || void 0 === FU || FU.unregister("$session_is_sampled"), null === (tU = this._instance.persistence) || void 0 === tU || tU.unregister("$replay_sample_rate"), null === (aU = this._instance.persistence) || void 0 === aU || aU.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(UU) {}
          hasPendingTriggers(UU) {
            var uU;
            return (null === (uU = this.Ut) || void 0 === uU ? void 0 : uU.triggerStatus(UU)) === Wp
          }
          getPendingTriggerConditions(UU) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(UU)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(UU)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((UU => {
              let {
                status: uU
              } = UU;
              return uU === Wp
            })).map((UU => {
              let {
                label: uU
              } = UU;
              return uU
            }))
          }
          stop() {
            var UU;
            null === (UU = this.Wt) || void 0 === UU || UU.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        zn = class {
          constructor(UU, uU, FU, tU, aU) {
            this._instance = UU, this.Y = uU, this.qt = FU, this.Vt = tU, this.Bt = aU, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(UU) {
            UU.triggerGroups && 0 !== UU.triggerGroups.length ? (this.Jt(UU.triggerGroups), this._instance.register_for_session({
              [Vg]: "v2_trigger_groups",
              [Dg]: UU.triggerGroups.length
            }), this.Y.onConfig(UU)) : hn.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(UU) {
            return function(UU) {
              if (UU.rrwebError) return Ap;
              if (!UU.receivedFlags) return Np;
              if (!UU.isRecordingEnabled) return gp;
              if (UU.urlTriggerMatching.urlBlocked) return dp;
              const uU = UU.triggerGroupMatchers,
                FU = UU.triggerGroupSamplingResults;
              if (0 === uU.length) return gp;
              let tU = !1,
                aU = !1;
              for (const gU of uU) {
                const uU = gU.triggerStatus(UU.sessionId);
                if ("trigger_activated" === uU) {
                  const UU = gU.group.id,
                    uU = FU.get(UU);
                  Wa(uU) ? Sa.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: UU
                  }) : !0 === uU && (aU = !0)
                } else "trigger_pending" === uU && (tU = !0)
              }
              return aU ? pp : tU ? Np : gp
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: UU.isSampled,
              rrwebError: UU.rrwebError,
              urlTriggerMatching: UU.urlTriggerMatching,
              eventTriggerMatching: UU.eventTriggerMatching,
              linkedFlagMatching: UU.linkedFlagMatching,
              sessionId: UU.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(UU.sessionId)
            })
          }
          getMinimumDuration(UU) {
            let uU = null;
            for (const FU of this.Gt)
              if ("trigger_activated" === FU.triggerStatus(UU)) {
                const UU = FU.group.minDurationMs;
                ea(UU) && (xa(uU) || uU > UU) && (uU = UU)
              } return uU
          }
          checkUrlTriggers(UU, uU, FU, tU) {
            this.Y.checkUrlBlocklist(uU, FU);
            for (const aU of this.Gt) aU.checkUrlTriggerConditions(uU, FU, (uU => {
              this.Kt(aU, void 0) && (aU.activateTrigger(uU, UU), this.updateActiveTriggers(UU), this.Bt(uU))
            }), UU)
          }
          setupEventTriggerListeners(UU, uU, FU) {
            return this.Wt = UU((UU => {
              var FU;
              if (this.Zt) return hn.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (FU = this.Wt) || void 0 === FU || FU.call(this), void(this.Wt = void 0);
              try {
                for (const FU of this.Gt) FU.checkEventTriggerConditions(UU.event, (tU => {
                  if (!this.Kt(FU, UU.properties)) return;
                  const aU = (FU.group.conditions.events || []).filter((uU => uU.name === UU.event)),
                    gU = this._instance.get_property(fa);
                  aU.some((uU => !uU.properties || 0 === uU.properties.length || Pn(uU.properties, UU.properties, gU))) && (FU.activateTrigger(tU, uU), this.updateActiveTriggers(uU), this.Bt(tU))
                }), uU)
              } catch (UU) {
                hn.error("Could not activate event trigger for trigger groups", UU)
              }
            })), this.Wt
          }
          makeSamplingDecisions(UU) {
            for (const FU of this.Gt) {
              var uU;
              const tU = FU.group,
                aU = tU.id,
                gU = tU.sampleRate,
                pU = "$posthog_sr_group_sampling_" + aU,
                nU = this._instance.get_property(pU);
              let NU = null,
                dU = !1,
                AU = !1,
                oU = !1;
              if (oa(nU)) {
                const uU = nU.sessionId,
                  FU = nU.sampleRate,
                  tU = nU.sampled;
                dU = "string" == typeof uU && uU !== UU, AU = ea(FU) && FU !== gU, NU = uU === UU && ea(FU) && FU === gU && ba(tU) ? tU : null
              } else NU = nU === UU || null, dU = "string" == typeof nU && nU !== UU, oU = nU === UU;
              const WU = dU || AU || oU || !ba(NU),
                KU = WU ? qn(UU + aU, gU) : NU;
              WU && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: aU,
                group_name: tU.name,
                sampleRate: gU,
                isSampled: KU
              }), this.Qt.set(aU, KU), null === (uU = this._instance.persistence) || void 0 === uU || uU.register({
                [pU]: {
                  sessionId: UU,
                  sampleRate: gU,
                  sampled: KU
                }
              })
            }
            this.updateActiveTriggers(UU)
          }
          ensureSamplingDecision(UU) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var UU, uU, FU;
            null === (UU = this._instance.persistence) || void 0 === UU || UU.unregister("$session_is_sampled"), null === (uU = this._instance.persistence) || void 0 === uU || uU.unregister("$replay_sample_rate"), null === (FU = this._instance.persistence) || void 0 === FU || FU.unregister("$session_past_minimum_duration");
            for (const pU of this.Gt) {
              var tU, aU, gU;
              const UU = pU.group.id;
              null === (tU = this._instance.persistence) || void 0 === tU || tU.unregister("$posthog_sr_group_event_trigger_" + UU), null === (aU = this._instance.persistence) || void 0 === aU || aU.unregister("$posthog_sr_group_url_trigger_" + UU), null === (gU = this._instance.persistence) || void 0 === gU || gU.unregister("$posthog_sr_group_sampling_" + UU)
            }
          }
          updateActiveTriggers(UU) {
            const uU = [];
            for (const FU of this.Gt) {
              const tU = FU.group,
                aU = tU.id,
                gU = "trigger_activated" === FU.triggerStatus(UU),
                pU = !0 === this.Qt.get(aU);
              gU && uU.push({
                id: aU,
                name: tU.name,
                matched: !0,
                sampled: pU
              })
            }
            this._instance.register_for_session({
              [wg]: uU
            })
          }
          hasPendingTriggers(UU) {
            for (const uU of this.Gt)
              if ("trigger_pending" === uU.triggerStatus(UU)) return !0;
            return !1
          }
          getPendingTriggerConditions(UU) {
            return this.Gt.flatMap((uU => "trigger_pending" !== uU.triggerStatusNoSideEffects(UU) ? [] : uU.getPendingTriggerConditions(UU).map((UU => `trigger group "${uU.group.name}": ${UU}`))))
          }
          stop() {
            var UU;
            null === (UU = this.Wt) || void 0 === UU || UU.call(this), this.Wt = void 0, this.Gt.forEach((UU => UU.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(UU, uU) {
            const FU = UU.group.conditions.properties;
            return !FU || 0 === FU.length || Pn(FU, uU, this._instance.get_property(fa))
          }
          Jt(UU) {
            this.Gt.forEach((UU => UU.stop())), this.Gt = [], this.Qt.clear();
            for (const uU of UU) {
              const UU = new hp(this._instance, uU, ((UU, FU) => {
                this.qt("linked_flag_matched", {
                  flag: UU,
                  variant: FU,
                  group_id: uU.id,
                  group_name: uU.name
                }), this.Bt()
              }));
              this.Gt.push(UU)
            }
          }
        };
      const Jn = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        Sn = 1e5,
        Zn = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        jn = [],
        Qn = () => !1,
        rn = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        In = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        kn = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        Bn = "Accommodation AdministrativeArea Country Place State".split(" "),
        Mn = {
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
            potentialAction: In,
            publisher: kn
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
            item: jn
          },
          Offer: {
            seller: kn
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
            manufacturer: kn,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: kn,
            areaServed: Bn,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: jn
          }
        },
        Xn = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), Mn.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), Mn.Event],
          [kn, Mn.Organization],
          [Bn, Mn.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), Mn.Product]
        ];

      function Rn(UU, uU) {
        return na.call(UU, uU) ? UU[uU] : void 0
      }

      function fn(UU) {
        const uU = typeof UU;
        return xa(UU) || "string" === uU || "number" === uU || "boolean" === uU
      }

      function On(UU, uU) {
        return uU && function(UU) {
          return Ka(UU) && /^(https?:\/\/|\/|\.\.?\/)/i.test(UU.trim())
        }(UU) ? uU(UU.trim()) || void 0 : UU
      }

      function Tn(UU, uU) {
        return da(UU) && UU.every(fn) ? UU.map((UU => On(UU, uU))).filter((UU => !Wa(UU))) : fn(UU) ? On(UU, uU) : void 0
      }

      function Hn(UU, uU) {
        if ("string" != typeof UU) return;
        const FU = UU.trim(),
          tU = FU.indexOf("#"),
          aU = 0 > tU ? FU : FU.slice(tU + 1);
        if (aU && !(0 > tU && (/^[a-z][a-z\d+.-]*:/i.test(FU) || FU.includes("/") || FU.includes("?")))) try {
          return uU(aU) ? aU : void 0
        } catch (UU) {
          return
        }
      }

      function mn(UU) {
        if (na.call(Mn, UU)) return Mn[UU];
        for (const [uU, FU] of Xn)
          if (uU.includes(UU)) return FU
      }

      function wn(UU, uU, FU) {
        Object.defineProperty(UU, uU, {
          configurable: !0,
          enumerable: !0,
          value: FU,
          writable: !0
        })
      }

      function Yn(UU, uU, FU, tU) {
        if (da(UU)) {
          const aU = UU.map((UU => Yn(UU, uU, FU, tU))).filter((UU => !Wa(UU)));
          return aU.length ? aU : void 0
        }
        return Vn(UU, uU, FU, tU) || void 0
      }

      function Vn(UU, uU, FU, tU) {
        if (!oa(UU) || ! function(UU) {
            return UU.remainingNodes ? (UU.remainingNodes--, !0) : (UU.exceeded = !0, !1)
          }(FU)) return null;
        const aU = Rn(UU, "@type"),
          gU = function(UU) {
            const uU = new Set,
              FU = "string" == typeof UU ? [UU] : da(UU) ? UU : [],
              tU = [];
            for (const aU of FU) {
              if ("string" != typeof aU) continue;
              const UU = aU.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= UU.length && Zn.test(UU) && !uU.has(UU) && (uU.add(UU), tU.push(UU), 20 === tU.length)) break
            }
            return tU
          }(aU),
          pU = gU.filter((UU => !!mn(UU) && (!tU || !tU.length || tU.includes(UU)))),
          nU = {};
        for (const dU of rn) {
          const tU = "@type" === dU ? gU.length ? "string" == typeof aU ? gU[0] : gU : void 0 : "@id" === dU ? Hn(Rn(UU, dU), uU) : Tn(Rn(UU, dU), FU.maskUrl);
          Wa(tU) || wn(nU, dU, tU)
        }
        for (const dU of pU) {
          const tU = mn(dU);
          for (const aU of Object.keys(tU)) {
            const gU = Rn(UU, aU),
              pU = tU[aU];
            if (!0 === pU) {
              const UU = Tn(gU, FU.maskUrl);
              Wa(UU) || wn(nU, aU, UU)
            } else {
              const UU = Yn(gU, uU, FU, pU);
              Wa(UU) || wn(nU, aU, UU)
            }
          }
        }
        const NU = Yn(Rn(UU, "@graph"), uU, FU);
        return Wa(NU) || wn(nU, "@graph", NU), Object.keys(nU).length ? nU : null
      }

      function Dn(UU, uU, FU) {
        if (!oa(UU)) return null;
        const aU = Rn(UU, "@context");
        if ("string" != typeof aU || !/^https?:\/\/schema\.org\/?$/.test(aU)) return null;
        const gU = Vn(UU, uU, FU);
        return gU ? tU({
          "@context": "https://schema.org"
        }, gU) : null
      }

      function UN(UU) {
        var uU;
        return "SCRIPT" === UU.nodeName && "application/ld+json" === (null === (uU = UU.getAttribute("type")) || void 0 === uU ? void 0 : uU.trim().toLowerCase())
      }

      function uN(UU, uU, FU) {
        if ("string" == typeof uU ? UU.classList.contains(uU) : uU && Array.from(UU.classList).some((UU => (uU.lastIndex = 0, uU.test(UU))))) return !0;
        try {
          return !!FU && UU.matches(FU)
        } catch (UU) {
          return !1
        }
      }

      function FN(UU, uU, FU) {
        for (let tU = UU; tU;) {
          if (uN(tU, uU, FU)) return !0;
          const UU = tU.parentNode;
          tU = tU.parentElement || (UU && UU.nodeType === UU.DOCUMENT_FRAGMENT_NODE ? UU.host : null)
        }
        return !1
      }

      function tN(UU) {
        return UN(UU) ? [UU] : UU.nodeType !== UU.ELEMENT_NODE ? [] : Array.from(UU.querySelectorAll("script")).filter(UN)
      }

      function aN(UU) {
        return oa(UU) ? UU.network_timing : UU
      }
      const gN = Za("[SessionRecording]"),
        pN = [1, 2, 3, 4, 5, 6, 7, 12],
        nN = UU => ({
          rrwebMethod: UU,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function NN() {
        var UU;
        return null == ga || null === (UU = ga.__PosthogExtensions__) || void 0 === UU ? void 0 : UU.rrweb
      }

      function dN() {
        var UU;
        return null === (UU = NN()) || void 0 === UU ? void 0 : UU.record
      }

      function AN(UU) {
        try {
          return JSON.stringify(UU)
        } catch (uU) {
          if (uU instanceof RangeError) throw uU;
          return JSON.stringify(UU, cp())
        }
      }

      function oN(UU) {
        return Wn(function(UU, uU) {
          void 0 === uU && (uU = {});
          var FU = function() {
              var UU = 4294967295;
              return {
                p(uU) {
                  for (var FU = UU, tU = 0; uU.length > tU; ++tU) FU = dn[255 & FU ^ uU[tU]] ^ FU >>> 8;
                  UU = FU
                },
                d: () => 4294967295 ^ UU
              }
            }(),
            tU = UU.length;
          FU.p(UU);
          var aU, gU, pU, nU, NU = (nU = 10 + ((aU = uU).filename && aU.filename.length + 1 || 0), function(UU, uU, FU, tU, aU, gU) {
              var pU = UU.length,
                nU = new Zp(tU + pU + 5 * (1 + Math.floor(pU / 7e3)) + 8),
                NU = nU.subarray(tU, nU.length - 8),
                dU = 0;
              if (!uU || 8 > pU)
                for (var AU = 0; pU >= AU; AU += 65535) {
                  var oU = AU + 65535;
                  pU > oU ? dU = pn(NU, dU, UU.subarray(AU, oU)) : (NU[AU] = gU, dU = pn(NU, dU, UU.subarray(AU, pU)))
                } else {
                  for (var WU = Nn[uU - 1], KU = WU >>> 13, xU = 8191 & WU, LU = (1 << FU) - 1, eU = new jp(32768), bU = new jp(LU + 1), qU = Math.ceil(FU / 3), CU = 2 * qU, vU = function(uU) {
                      return (UU[uU] ^ UU[uU + 1] << qU ^ UU[uU + 2] << CU) & LU
                    }, iU = new Qp(25e3), sU = new jp(288), GU = new jp(32), PU = 0, hU = 0, EU = (AU = 0, 0), yU = 0, cU = 0; pU > AU; ++AU) {
                    var zU = vU(AU),
                      JU = 32767 & AU,
                      SU = bU[zU];
                    if (eU[JU] = SU, bU[zU] = JU, AU >= yU) {
                      var ZU = pU - AU;
                      if ((PU > 7e3 || EU > 24576) && ZU > 423) {
                        dU = nn(UU, NU, 0, iU, sU, GU, hU, EU, cU, AU - cU, dU), EU = PU = hU = 0, cU = AU;
                        for (var jU = 0; 286 > jU; ++jU) sU[jU] = 0;
                        for (jU = 0; 30 > jU; ++jU) GU[jU] = 0
                      }
                      var QU = 2,
                        rU = 0,
                        IU = xU,
                        kU = JU - SU & 32767;
                      if (ZU > 2 && zU == vU(AU - kU))
                        for (var BU = Math.min(KU, ZU) - 1, MU = Math.min(32767, AU), XU = Math.min(258, ZU); MU >= kU && --IU && JU != SU;) {
                          if (UU[AU + QU] == UU[AU + QU - kU]) {
                            for (var RU = 0; XU > RU && UU[AU + RU] == UU[AU + RU - kU]; ++RU);
                            if (RU > QU) {
                              if (QU = RU, rU = kU, RU > BU) break;
                              var fU = Math.min(kU, RU - 2),
                                lU = 0;
                              for (jU = 0; fU > jU; ++jU) {
                                var OU = AU - kU + jU + 32768 & 32767,
                                  TU = OU - eU[OU] + 32768 & 32767;
                                TU > lU && (lU = TU, SU = OU)
                              }
                            }
                          }
                          kU += (JU = SU) - (SU = eU[JU]) + 32768 & 32767
                        }
                      if (rU) {
                        iU[EU++] = 268435456 | Xp[QU] << 18 | Rp[rU];
                        var HU = 31 & Xp[QU],
                          mU = 31 & Rp[rU];
                        hU += rp[HU] + Ip[mU], ++sU[257 + HU], ++GU[mU], yU = AU + QU, ++PU
                      } else iU[EU++] = UU[AU], ++sU[UU[AU]]
                    }
                  }
                  dU = nn(UU, NU, gU, iU, sU, GU, hU, EU, cU, AU - cU, dU)
                }
              return Dp(nU, 0, tU + Vp(dU) + 8)
            }(gU = UU, null == (pU = uU).level ? 6 : pU.level, null == pU.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(gU.length)))) : 12 + pU.mem, nU, 0, !0)),
            dU = NU.length;
          return function(UU, uU) {
            var FU = uU.filename;
            if (UU[0] = 31, UU[1] = 139, UU[2] = 8, UU[8] = 2 > uU.level ? 4 : 9 == uU.level ? 2 : 0, UU[9] = 3, 0 != uU.mtime && An(UU, 4, Math.floor(new Date(uU.mtime || Date.now()) / 1e3)), FU) {
              UU[3] = 8;
              for (var tU = 0; FU.length >= tU; ++tU) UU[tU + 10] = FU.charCodeAt(tU)
            }
          }(NU, uU), An(NU, dU - 8, FU.d()), An(NU, dU - 4, tU), NU
        }(function(UU) {
          var uU = UU.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(UU);
          for (var FU = new Zp(UU.length + (UU.length >>> 1)), tU = 0, aU = function(UU) {
              FU[tU++] = UU
            }, gU = 0; uU > gU; ++gU) {
            if (tU + 5 > FU.length) {
              var pU = new Zp(tU + 8 + (uU - gU << 1));
              pU.set(FU), FU = pU
            }
            var nU = UU.charCodeAt(gU);
            128 > nU ? aU(nU) : 2048 > nU ? (aU(192 | nU >>> 6), aU(128 | 63 & nU)) : nU > 55295 && 57344 > nU ? (aU(240 | (nU = 65536 + (1047552 & nU) | 1023 & UU.charCodeAt(++gU)) >>> 18), aU(128 | nU >>> 12 & 63), aU(128 | nU >>> 6 & 63), aU(128 | 63 & nU)) : (aU(224 | nU >>> 12), aU(128 | nU >>> 6 & 63), aU(128 | 63 & nU))
          }
          return Dp(FU, 0, tU)
        }(AN(UU))), !0)
      }

      function WN(UU) {
        return KN.apply(this, arguments)
      }

      function KN() {
        return KN = gU((function*(UU) {
          const uU = yield function(UU) {
            return ya.apply(this, arguments)
          }(AN(UU), en.DEBUG, {
            rethrow: !0
          });
          return Wn(new Uint8Array(yield uU.arrayBuffer()), !0)
        })), KN.apply(this, arguments)
      }
      let xN, LN;
      const eN = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let bN = !1;

      function qN(UU) {
        var uU;
        return da(UU) && 0 === UU.length ? (xN = null !== (uU = xN) && void 0 !== uU ? uU : oN([]), xN) : oN(UU)
      }

      function CN(UU) {
        return vN.apply(this, arguments)
      }

      function vN() {
        return (vN = gU((function*(UU) {
          var uU;
          return da(UU) && 0 === UU.length ? xN || (LN = null !== (uU = LN) && void 0 !== uU ? uU : WN([]).then((UU => (xN = UU, UU))).catch((UU => {
            throw xN = void 0, LN = void 0, UU
          })), LN) : WN(UU)
        }))).apply(this, arguments)
      }

      function iN(UU) {
        return eN && !bN && function(UU) {
          return 2 === UU.type || 3 === UU.type && (0 === UU.data.source || 8 === UU.data.source)
        }(UU)
      }

      function sN(UU) {
        return {
          event: UU,
          size: Jp(UU)
        }
      }

      function GN(UU, uU) {
        return tU(tU({}, UU), {}, {
          data: uU,
          cv: "2024-10"
        })
      }

      function PN(UU, uU) {
        return tU(tU({}, UU), {}, {
          cv: "2024-10",
          data: tU(tU({}, UU.data), uU)
        })
      }

      function hN(UU) {
        try {
          if (2 === UU.type) return sN(GN(UU, oN(UU.data)));
          if (3 === UU.type && 0 === UU.data.source) return sN(PN(UU, {
            texts: qN(UU.data.texts),
            attributes: qN(UU.data.attributes),
            removes: qN(UU.data.removes),
            adds: qN(UU.data.adds)
          }));
          if (3 === UU.type && 8 === UU.data.source) return sN(PN(UU, {
            adds: UU.data.adds ? oN(UU.data.adds) : void 0,
            removes: UU.data.removes ? oN(UU.data.removes) : void 0
          }))
        } catch (UU) {
          gN.warn("could not compress event - will use uncompressed event", UU)
        }
        return {
          event: UU,
          size: zp(UU)
        }
      }

      function EN() {
        return (EN = gU((function*(UU) {
          try {
            if (2 === UU.type) return sN(GN(UU, yield WN(UU.data)));
            if (3 === UU.type && 0 === UU.data.source) {
              const [uU, FU, tU, aU] = yield Promise.all([CN(UU.data.texts), CN(UU.data.attributes), CN(UU.data.removes), CN(UU.data.adds)]);
              return sN(PN(UU, {
                texts: uU,
                attributes: FU,
                removes: tU,
                adds: aU
              }))
            }
            if (3 === UU.type && 8 === UU.data.source) {
              const [uU, FU] = yield Promise.all([UU.data.adds ? WN(UU.data.adds) : void 0, UU.data.removes ? WN(UU.data.removes) : void 0]);
              return sN(PN(UU, {
                adds: uU,
                removes: FU
              }))
            }
          } catch (uU) {
            return (UU => {
              if (!UU || "object" != typeof UU) return !1;
              const uU = "name" in UU ? String(UU.name) : "";
              return (UU => !(!UU || "object" != typeof UU) && "NotReadableError" === ("name" in UU ? String(UU.name) : ""))(UU) || uU === sa
            })(uU) && (bN = !0), gN.warn("could not compress event asynchronously - trying synchronous compression", uU), hN(UU)
          }
          return {
            event: UU,
            size: zp(UU)
          }
        }))).apply(this, arguments)
      }

      function yN(UU, uU) {
        return 5 === UU.type && UU.data.tag === uU
      }

      function cN(UU) {
        return yN(UU, "sessionIdle")
      }

      function zN(UU) {
        return yN(UU, "$session_ending")
      }

      function JN(UU) {
        return yN(UU, "$session_starting")
      }
      var SN = class {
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
          return yn(this._instance.get_property(Xg), this.sessionId)
        }
        get zt() {
          var UU;
          const uU = null === (UU = this.ne) || void 0 === UU ? void 0 : UU.sampleRate;
          return ea(uU) ? uU : null
        }
        get ie() {
          var UU, uU;
          return null !== (UU = null === (uU = this.re) || void 0 === uU ? void 0 : uU.getMinimumDuration(this.sessionId)) && void 0 !== UU ? UU : null
        }
        constructor(UU, uU) {
          this._instance = UU, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (UU, uU, FU) => {
            var tU, aU, gU, pU;
            if (!FU) return;
            if (UU === this.Xt && uU === this.je) return;
            const nU = !FU.noSessionId && (FU.activityTimeout || FU.sessionPastMaximumLength),
              NU = this.Xt,
              dU = this.je;
            var AU;
            if (nU && this.Vt("$session_ending", {
                currentSessionId: NU,
                currentWindowId: dU,
                nextSessionId: UU,
                nextWindowId: uU,
                changeReason: FU,
                lastActivityTimestamp: this.le,
                flushed_size: null === (AU = this.Be) || void 0 === AU ? void 0 : AU.currentTrackedSize(NU)
              }), null === (tU = this._instance.persistence) || void 0 === tU || tU.unregister("$debug_first_full_snapshot_timestamp"), null === (aU = NN()) || void 0 === aU || null === (gU = aU.resetMaxDepthState) || void 0 === gU || gU.call(aU), this.Vt("$session_id_change", {
                sessionId: UU,
                windowId: uU,
                changeReason: FU
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === UU && this.je === uU)) {
              const uU = this.Xt !== UU && !1 !== this.de;
              this.de = "unknown", this.He(uU)
            }
            nU && this.Vt("$session_starting", {
              previousSessionId: NU,
              previousWindowId: dU,
              nextSessionId: UU,
              nextWindowId: uU,
              changeReason: FU,
              lastActivityTimestamp: this.le
            }), null === (pU = this.re) || void 0 === pU || pU.makeSamplingDecisions(UU)
          }, this.Ue = !1, this.We = () => {
            var UU;
            return (null === (UU = this._instance.persistence) || void 0 === UU ? void 0 : UU.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var UU, uU;
            if (0 === this.Rt.data.length) return null;
            const FU = null === (UU = this.Rt.data[0]) || void 0 === UU ? void 0 : UU.timestamp,
              tU = null === (uU = this.Rt.data[this.Rt.data.length - 1]) || void 0 === uU ? void 0 : uU.timestamp;
            return ea(FU) && ea(tU) ? tU - FU : null
          }, this.Ge = () => {
            var UU, uU;
            const FU = this.ie;
            if (!ea(FU)) return !1;
            if (null === (UU = null === (uU = this._instance.config.session_recording) || void 0 === uU ? void 0 : uU.strictMinimumDuration) || void 0 === UU || !UU) {
              const UU = this.Qe;
              return ea(UU) && UU >= 0 && FU > UU
            }
            if (this.We()) return !1;
            const tU = this.Ve();
            return !!xa(tU) || FU > tU || (null === (aU = this._instance.persistence) || void 0 === aU || aU.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var aU
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == Fa ? void 0 : Fa.visibilityState) && ("visible" === Fa.visibilityState && (this.Je = !0), this.Vt("window " + Fa.visibilityState, {}))
          }, this.Je = null == uU || uU;
          const {
            sessionId: FU,
            windowId: tU,
            sessionStartTimestamp: aU
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = FU, this.je = tU, this._sessionStartTimestamp = aU, this.et = new Gp(this._instance), this.Y = new sp(this._instance), this.tt = new Pp(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || gN.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new bn(this._instance)
        }
        setDocumentWasEverVisible(UU) {
          UU && (this.Je = !0)
        }
        get ln() {
          var UU, uU, FU, tU, aU, gU, pU, nU, NU;
          const dU = null === (UU = this.ne) || void 0 === UU ? void 0 : UU.masking,
            AU = {
              maskAllInputs: null === (uU = this._instance.config.session_recording) || void 0 === uU ? void 0 : uU.maskAllInputs,
              maskTextSelector: null === (FU = this._instance.config.session_recording) || void 0 === FU ? void 0 : FU.maskTextSelector,
              blockSelector: null === (tU = this._instance.config.session_recording) || void 0 === tU ? void 0 : tU.blockSelector,
              maskAllElementAttributes: null === (aU = this._instance.config.session_recording) || void 0 === aU ? void 0 : aU.maskAllElementAttributes
            },
            oU = null !== (gU = null == AU ? void 0 : AU.maskAllInputs) && void 0 !== gU ? gU : null == dU ? void 0 : dU.maskAllInputs,
            WU = null !== (pU = null == AU ? void 0 : AU.maskTextSelector) && void 0 !== pU ? pU : null == dU ? void 0 : dU.maskTextSelector,
            KU = null !== (nU = null == AU ? void 0 : AU.blockSelector) && void 0 !== nU ? nU : null == dU ? void 0 : dU.blockSelector,
            xU = null !== (NU = null == AU ? void 0 : AU.maskAllElementAttributes) && void 0 !== NU ? NU : null == dU ? void 0 : dU.maskAllElementAttributes;
          return Wa(oU) && Wa(WU) && Wa(KU) && Wa(xU) ? void 0 : {
            maskAllInputs: null == oU || oU,
            maskTextSelector: WU,
            blockSelector: KU,
            maskAllElementAttributes: xU
          }
        }
        un() {
          var UU;
          if (this.xe) return;
          const uU = null === (UU = this.ne) || void 0 === UU ? void 0 : UU.masking;
          if (La(uU)) return;
          const FU = this._instance.config.session_recording,
            tU = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((UU => {
              const tU = null == FU ? void 0 : FU[UU],
                aU = uU[UU];
              return !Wa(tU) && tU !== aU
            }));
          0 !== tU.length && (this.xe = !0, gN.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + tU.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == FU ? void 0 : FU.maskAllInputs,
              maskTextSelector: null == FU ? void 0 : FU.maskTextSelector,
              blockSelector: null == FU ? void 0 : FU.blockSelector,
              maskAllElementAttributes: null == FU ? void 0 : FU.maskAllElementAttributes
            },
            project: uU
          }))
        }
        get cn() {
          var UU;
          return Ca(null === (UU = this._instance.config.session_recording.canvasCapture) || void 0 === UU ? void 0 : UU.resolutionScale, .1, 1, Za("canvas recording resolution scale"), 1)
        }
        get dn() {
          var UU, uU, FU, tU, aU, gU, pU;
          const nU = this._instance.config.session_recording.captureCanvas,
            NU = null === (UU = this.ne) || void 0 === UU ? void 0 : UU.canvasRecording,
            dU = null !== (uU = null !== (FU = null == nU ? void 0 : nU.recordCanvas) && void 0 !== FU ? FU : null == NU ? void 0 : NU.enabled) && void 0 !== uU && uU,
            AU = null !== (tU = null !== (aU = null == nU ? void 0 : nU.canvasFps) && void 0 !== aU ? aU : null == NU ? void 0 : NU.fps) && void 0 !== tU ? tU : 4;
          let oU = null !== (gU = null !== (pU = null == nU ? void 0 : nU.canvasQuality) && void 0 !== pU ? pU : null == NU ? void 0 : NU.quality) && void 0 !== gU ? gU : .4;
          if ("string" == typeof oU) {
            const UU = parseFloat(oU);
            oU = isNaN(UU) ? .4 : UU
          }
          return {
            enabled: dU,
            fps: Ca(AU, 0, 12, Za("canvas recording fps"), 4),
            quality: Ca(oU, 0, 1, Za("canvas recording quality"), .4)
          }
        }
        get hn() {
          var UU;
          const uU = !!(null === (UU = this.ne) || void 0 === UU ? void 0 : UU.consoleLogRecordingEnabled),
            FU = this._instance.config.enable_recording_console_log;
          return null != FU ? FU : uU
        }
        get eo() {
          var UU, uU, FU;
          const tU = null === (UU = this.ne) || void 0 === UU ? void 0 : UU.networkPayloadCapture,
            aU = {
              recordHeaders: null === (uU = this._instance.config.session_recording) || void 0 === uU ? void 0 : uU.recordHeaders,
              recordBody: null === (FU = this._instance.config.session_recording) || void 0 === FU ? void 0 : FU.recordBody
            },
            gU = (null == aU ? void 0 : aU.recordHeaders) || (null == tU ? void 0 : tU.recordHeaders),
            pU = (null == aU ? void 0 : aU.recordBody) || (null == tU ? void 0 : tU.recordBody),
            nU = aN(this._instance.config.capture_performance),
            NU = aN(null == tU ? void 0 : tU.capturePerformance),
            dU = !!(ba(nU) ? nU : NU);
          return gU || pU || dU ? {
            recordHeaders: gU,
            recordBody: pU,
            recordPerformance: dU
          } : void 0
        }
        vn() {
          var UU, uU;
          const FU = [],
            aU = null === (UU = ga.__PosthogExtensions__) || void 0 === UU || null === (UU = UU.rrwebPlugins) || void 0 === UU ? void 0 : UU.getRecordConsolePlugin;
          aU && this.hn && FU.push(aU());
          const gU = null === (uU = ga.__PosthogExtensions__) || void 0 === uU || null === (uU = uU.rrwebPlugins) || void 0 === uU ? void 0 : uU.getRecordNetworkPlugin;
          if (this.eo && Aa(gU))
            if (!ra.includes(ta.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const UU = Aa(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              FU.push(gU(tU(tU({}, ((UU, uU, FU) => {
                const aU = {
                    payloadSizeLimitBytes: Ug.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...Ug.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...uU.payloadHostDenyList || [], ...Ug.payloadHostDenyList]
                  },
                  gU = !1 !== UU.session_recording.recordHeaders && uU.recordHeaders,
                  pU = !1 !== UU.session_recording.recordBody && uU.recordBody,
                  nU = !1 !== UU.capture_performance && uU.recordPerformance,
                  NU = (UU => {
                    const uU = Da(UU);
                    return UU => ((null == UU ? void 0 : UU.requestBody) && (UU.requestBody = pg(UU.requestBody, UU.requestHeaders, uU, "Request")), (null == UU ? void 0 : UU.responseBody) && (UU.responseBody = pg(UU.responseBody, UU.responseHeaders, uU, "Response")), UU)
                  })(aU),
                  dU = uU => {
                    return NU(((UU, uU, FU) => {
                      var tU;
                      if (null == FU ? void 0 : FU(UU.name)) return;
                      const aU = Ia(UU.name);
                      let gU = 0 === uU.indexOf("http") ? null === (tU = Ia(uU)) || void 0 === tU ? void 0 : tU.pathname : uU;
                      "/" === gU && (gU = "");
                      const pU = null == aU ? void 0 : aU.pathname.replace(gU || "", "");
                      return aU && pU && gg.some((UU => 0 === pU.indexOf(UU))) ? void 0 : UU
                    })((ag((tU = uU).requestHeaders), ag(tU.responseHeaders), tU), UU.api_host, FU));
                    var tU
                  },
                  AU = Aa(UU.session_recording.maskNetworkRequestFn);
                return AU && Aa(UU.session_recording.maskCapturedNetworkRequestFn) ? Sa.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : AU && (UU.session_recording.maskCapturedNetworkRequestFn = uU => {
                  const FU = UU.session_recording.maskNetworkRequestFn({
                    url: uU.name
                  });
                  return !FU && uU.isInitial ? FU : tU(tU({}, uU), {}, {
                    name: null == FU ? void 0 : FU.url
                  })
                }), aU.maskRequestFn = Aa(UU.session_recording.maskCapturedNetworkRequestFn) ? uU => {
                  var FU, tU;
                  const aU = dU(uU);
                  if (!aU) return;
                  const gU = aU.isInitial ? {
                      name: "",
                      entryType: aU.entryType,
                      startTime: aU.startTime,
                      duration: aU.duration,
                      endTime: aU.endTime,
                      timeOrigin: aU.timeOrigin,
                      timestamp: aU.timestamp,
                      isInitial: !0
                    } : void 0,
                    pU = null === (FU = (tU = UU.session_recording).maskCapturedNetworkRequestFn) || void 0 === FU ? void 0 : FU.call(tU, aU);
                  return La(pU) && gU ? (Ng.add(gU), gU) : null != pU ? pU : void 0
                } : UU => function(UU) {
                  if (!Wa(UU)) return UU.requestBody = ng(UU.requestBody, "Request"), UU.responseBody = ng(UU.responseBody, "Response"), UU
                }(dU(UU)), tU(tU(tU({}, Ug), aU), {}, {
                  recordHeaders: gU,
                  recordBody: pU,
                  recordPerformance: nU,
                  recordInitialRequests: nU,
                  streamNetworkBody: !0 === UU.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.eo, UU)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else gN.info("NetworkCapture not started because we are on localhost.");
          return FU
        }
        pn(UU) {
          return this._instance.config.disable_capture_url_hashes ? ia(UU) : UU
        }
        mn(UU) {
          const uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ia(UU) : this.pn(UU),
            FU = this._instance.config.mask_personal_data_properties ? [...Jn, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(UU, uU) {
            if (!UU || !uU || !uU.length) return UU;
            const FU = UU.split("#"),
              tU = FU[1],
              aU = (FU[0] || "").split("?"),
              gU = aU[1],
              pU = aU[0],
              nU = (gU || "").split("&"),
              NU = [];
            for (let AU = 0; nU.length > AU; AU++) {
              const UU = nU[AU].split("=");
              da(UU) && (uU.includes(UU[0]) ? NU.push(UU[0] + "=<masked>") : NU.push(nU[AU]))
            }
            let dU = pU;
            return null != gU && (dU += "?" + NU.join("&")), null != tU && (dU += "#" + tU), dU
          }(uU, FU))
        }
        gn(UU) {
          const uU = this._instance.config.session_recording;
          if (uU.maskCapturedNetworkRequestFn) {
            var FU;
            const tU = uU.maskCapturedNetworkRequestFn({
              name: UU
            });
            return null !== (FU = null == tU ? void 0 : tU.name) && void 0 !== FU ? FU : null == tU ? void 0 : tU.url
          }
          if (uU.maskNetworkRequestFn) {
            const FU = uU.maskNetworkRequestFn({
              url: UU
            });
            return null == FU ? void 0 : FU.url
          }
          return UU
        }
        yn(UU) {
          try {
            return UU.rrwebMethod(), !0
          } catch (uU) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: UU.enqueuedAt || Date.now(),
              attempt: UU.attempt + 1,
              rrwebMethod: UU.rrwebMethod
            }) : gN.warn("could not emit queued rrweb event.", uU, UU), !1
          }
        }
        Vt(UU, uU) {
          return this.yn(nN((() => dN().addCustomEvent(UU, uU))))
        }
        bn() {
          var UU;
          return this.ae && !0 === (null === (UU = this._instance.config.session_recording) || void 0 === UU ? void 0 : UU.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(UU) {
          if (!this.bn()) return !1;
          try {
            const uU = dN();
            return !!uU && (uU.addCustomEvent("$json_ld", UU), this.bn())
          } catch (UU) {
            return !1
          }
        }
        kn() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var uU;
            return null === (uU = this._n) || void 0 === uU ? void 0 : uU.scan(UU)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !Ua) return;
            const UU = new URL(Ua.location.href),
              uU = this.mn(UU.origin + UU.pathname + UU.search);
            this.xn !== uU && (this.xn = uU, this.Vt("$url_changed", {
              href: uU
            }))
          } catch (UU) {}
        }
        Cn() {
          if (this.ce.length) {
            const UU = [...this.ce];
            this.ce = [], UU.forEach((UU => {
              Date.now() - UU.enqueuedAt > 2e3 || this.yn(UU)
            }))
          }
        }
        jt() {
          return this.yn(nN((() => dN().takeFullSnapshot())))
        }
        get In() {
          var UU, uU, FU;
          if ((null === (UU = this.re) || void 0 === UU ? void 0 : UU.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var tU;
            const UU = null === (tU = this._instance.config.session_recording) || void 0 === tU ? void 0 : tU.trigger_pending_buffer_interval_millis;
            return ea(UU) && Number.isFinite(UU) && UU >= 1e3 && 36e5 >= UU ? UU : 6e4
          }
          return null !== (uU = null === (FU = this._instance.config.session_recording) || void 0 === FU ? void 0 : FU.full_snapshot_interval_millis) && void 0 !== uU ? uU : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const UU = this.In;
          UU && (this.Tn = setInterval((() => {
            this.jt()
          }), UU))
        }
        Bt(UU) {
          "event" === UU && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var UU;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (UU = this._n) || void 0 === UU || UU.scan(), clearInterval(this.Tn), gN.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var UU;
          this.Y.urlBlocked && (null === (UU = this._n) || void 0 === UU || UU.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), gN.info("recording resumed"))
        }
        $n(UU, uU) {
          var FU;
          if ("event" === UU && this.Rn(), !this.ue && (null === (FU = this.re) || void 0 === FU ? void 0 : FU.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var tU, aU;
              const FU = "url" === UU ? Rg : fg;
              null === (tU = this._instance.persistence) || void 0 === tU || tU.register({
                [FU]: this.sessionId
              }), null === (aU = this.re) || void 0 === aU || aU.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(UU + "_trigger_matched", {
                ["url" === UU ? "matchedUrl" : "matchedEvent"]: uU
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
          const UU = this._instance.get_property("$session_recording_remote_config");
          if (!UU) return;
          let uU;
          try {
            uU = oa(UU) ? UU : JSON.parse(UU)
          } catch (UU) {
            return void gN.warn("persisted remote config for session recording is invalid and will be ignored", UU)
          }
          if (!this.isStarted && !this.Ue) {
            var FU;
            const tU = null !== (FU = uU.cache_timestamp) && void 0 !== FU ? FU : Date.now();
            if (Date.now() - tU > 36e5) return void gN.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: tU,
              persistedConfig: UU
            })
          }
          return uU
        }
        On(UU, uU, FU) {
          this._instance.get_property(UU) && (uU(), FU())
        }
        start(UU) {
          var uU, FU;
          const tU = this.ne;
          if (!tU) return void gN.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const UU = !1 !== this.de && !this.we;
            this.Ke(UU ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = UU, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: aU,
            windowId: gU,
            sessionStartTimestamp: pU
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = aU, this.je = gU, this._sessionStartTimestamp = pU, this.Ln(), null === (uU = this._instance.persistence) || void 0 === uU || uU.unregister("$debug_first_full_snapshot_timestamp"), (null == tU ? void 0 : tU.endpoint) && (this.oe = null == tU ? void 0 : tU.endpoint), this.re = 2 === (null == tU ? void 0 : tU.version) && (null == tU ? void 0 : tU.triggerGroups) && tU.triggerGroups.length > 0 ? new zn(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new cn(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(tU), null === (FU = this.Wt) || void 0 === FU || FU.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((UU, uU) => this.$n(UU, uU))), this.On(Ig, (() => {
            this.overrideSampling()
          }), (() => {
            var UU;
            return null === (UU = this._instance.persistence) || void 0 === UU ? void 0 : UU.unregister(Ig)
          })), this.On(kg, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var UU;
            return null === (UU = this._instance.persistence) || void 0 === UU ? void 0 : UU.unregister(kg)
          })), this.On(Mg, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var UU;
            return null === (UU = this._instance.persistence) || void 0 === UU ? void 0 : UU.unregister(Mg)
          })), this.On(Bg, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var UU;
            return null === (UU = this._instance.persistence) || void 0 === UU ? void 0 : UU.unregister(Bg)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (Qa(Ua, "beforeunload", this.Ze), Qa(Ua, "pagehide", this.en), Qa(Ua, "offline", this.nn), Qa(Ua, "online", this.rn), Qa(Fa, "visibilitychange", this.sn), !this.De && Aa(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && Aa(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((UU, uU, FU) => {
              var tU;
              null === (tU = this.Ne) || void 0 === tU || tU.call(this), this.Ne = void 0, this.qe(UU, uU, FU)
            }))
          })) : Aa(this.Yt.on) || gN.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), La(this.Le) && (this.Le = this._instance.on("eventCaptured", (UU => {
            try {
              if ("$pageview" === UU.event) {
                const uU = (null == UU ? void 0 : UU.properties.$current_url) ? this.mn(UU.properties.$current_url) : "";
                if (!uU) return;
                this.Vt("$pageview", {
                  href: uU
                })
              }
            } catch (UU) {
              gN.error("Could not add $pageview to rrweb session", UU)
            }
          }))), "active" === this.status && this.qt(UU || "recording_initialized"))
        }
        Fn() {
          var UU, uU, FU, tU, aU, gU;
          null == Ua || Ua.removeEventListener("beforeunload", this.Ze), null == Ua || Ua.removeEventListener("pagehide", this.en), null == Ua || Ua.removeEventListener("offline", this.nn), null == Ua || Ua.removeEventListener("online", this.rn), null == Fa || Fa.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (UU = this.Le) || void 0 === UU || UU.call(this), this.Le = void 0, null === (uU = this.Wt) || void 0 === uU || uU.call(this), this.Wt = void 0, null === (FU = this.De) || void 0 === FU || FU.call(this), this.De = void 0, null === (tU = this.Fe) || void 0 === tU || tU.call(this), this.Fe = void 0, null === (aU = this.Ne) || void 0 === aU || aU.call(this), this.Ne = void 0, null === (gU = this.re) || void 0 === gU || gU.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var UU, uU;
          null === (UU = this.Bn) || void 0 === UU || UU.stop(), this.ce = [], null === (uU = this._n) || void 0 === uU || uU.stop(), this._n = void 0, this.ae = !1;
          try {
            var FU;
            null === (FU = this.se) || void 0 === FU || FU.call(this)
          } catch (UU) {
            gN.warn("could not stop rrweb", UU)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const UU = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            UU === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), gN.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), gN.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), gN.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(UU) {
          this.Ue = !0, this.le = Date.now();
          try {
            var uU, FU;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (uU = NN()) || void 0 === uU || null === (FU = uU.resetSnapshotCostState) || void 0 === FU || FU.call(uU), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(UU ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(UU) {
          let {
            preserveLogDedup: uU = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !Wa(UU), this.Hn = UU, Wa(UU)) return void(uU || (this.Vn = void 0));
          if (this.Ue) return;
          const FU = `${this.sessionId}:${UU}`;
          FU !== this.Vn && (this.Vn = FU, gN.info(`holding buffer: ${UU}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: UU = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, UU && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), gN.info("discarded")
        }
        Qn(UU, uU, FU, tU, aU) {
          if (-1 === FU) return this.me += 1, void gN.warn("could not stringify event - dropping it to keep the rest of the recording");
          const gU = {
            $snapshot_bytes: FU,
            $snapshot_data: uU,
            $session_id: tU,
            $window_id: aU
          };
          "disabled" !== this.status ? (this.Zn(UU, tU), this.Jn(gU)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (UU) {
            this.Se || (this.Se = !0, gN.error("could not track full snapshot cost", UU))
          }
        }
        Xn() {
          var UU, uU;
          const FU = null === (UU = NN()) || void 0 === UU || null === (uU = UU.getLastSnapshotCost) || void 0 === uU ? void 0 : uU.call(UU);
          FU && FU !== this.Wn && (this.Wn = FU, 500 > FU.durationMs || gN.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(FU.durationMs),
            stylesheetMs: Math.round(FU.stylesheetMs),
            nodeCount: FU.nodeCount,
            cssRuleCount: FU.cssRuleCount,
            nonDeferrableCssRuleCount: FU.nonDeferrableCssRuleCount,
            deferredStylesheetCount: FU.deferredStylesheetCount
          }))
        }
        Zn(UU, uU) {
          2 !== UU.type ? 3 === UU.type && (Wa(this.Te) || this.Te === uU || this.Re === uU || (this.Re = uU, gN.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: uU
          }), this.jt())) : this.Te = uU
        }
        Yn(UU) {
          UU.counted && UU.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), UU.counted = !1, this.Ae = this.Ae.filter((uU => uU !== UU))
        }
        ti(UU, uU, FU) {
          UU.processed || UU.generation !== this.Oe || (UU.processed = !0, this.Qn(UU.event, uU, FU, UU.targetSessionId, UU.targetWindowId))
        }
        ei(UU) {
          try {
            let uU, FU = UU.event;
            if (UU.compressionEnabled) try {
              ({
                event: FU,
                size: uU
              } = hN(UU.event))
            } catch (UU) {
              gN.warn("could not process queued compression event - will use uncompressed event", UU)
            }
            Wa(uU) && (uU = zp(UU.event));
            try {
              this.ti(UU, FU, uU)
            } catch (UU) {
              gN.warn("could not capture queued compression event", UU)
            }
          } finally {
            this.Yn(UU)
          }
        }
        Xe() {
          [...this.Ae].forEach((UU => {
            try {
              this.ei(UU)
            } catch (UU) {
              gN.warn("could not drain queued compression event", UU)
            }
          }))
        }
        ni(UU, uU, FU, tU) {
          var aU = this;
          const pU = {
            event: UU,
            compressionEnabled: uU,
            targetSessionId: FU,
            targetWindowId: tU,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(pU), this.$e += 1;
          const nU = (NU = gU((function*() {
            try {
              if (pU.processed) return;
              let FU, tU;
              try {
                const aU = uU ? iN(UU) ? yield function(UU) {
                  return EN.apply(this, arguments)
                }(UU): hN(UU): {
                  event: UU,
                  size: zp(UU)
                };
                FU = aU.event, tU = aU.size
              } catch (uU) {
                gN.warn("could not process queued compression event - will use uncompressed event", uU), FU = UU, tU = zp(UU)
              }
              aU.ti(pU, FU, tU)
            } finally {
              aU.Yn(pU)
            }
          })), function() {
            return NU.apply(this, arguments)
          });
          var NU;
          this.jn = this.jn ? this.jn.catch((() => {})).then(nU) : nU()
        }
        onRRwebEmit(UU) {
          var uU, FU, tU, aU, gU, pU, nU, NU, dU, AU, oU, WU;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !UU || !oa(UU)) return;
          if (4 === UU.type) {
            const uU = this.mn(UU.data.href);
            if (this.xn = uU, !uU) return;
            UU.data.href = uU
          } else this.Sn();
          if (null === (uU = this.re) || void 0 === uU || uU.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((UU, uU) => this.$n(UU, uU))), this.Y.urlBlocked && (5 !== (AU = UU).type || "recording paused" !== AU.data.tag)) return;
          2 === UU.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (oU = this.Bn) || void 0 === oU || oU.reset(), null === (WU = this._instance.persistence) || void 0 === WU || WU.register_once({
            $debug_first_full_snapshot_timestamp: UU.timestamp
          }, void 0));
          const KU = 2 === UU.type && (null === (FU = this.re) || void 0 === FU ? void 0 : FU.hasPendingTriggers(this.sessionId));
          KU && this.ii();
          const xU = this.Bn ? this.Bn.throttleMutations(UU) : UU;
          if (!xU) return void(!0 === this.de && this.he++);
          const LU = function(UU) {
              const uU = UU;
              if (uU && oa(uU) && 6 === uU.type && oa(uU.data) && "rrweb/console@1" === uU.data.plugin) {
                uU.data.payload.payload.length > 10 && (uU.data.payload.payload = uU.data.payload.payload.slice(0, 10), uU.data.payload.payload.push("...[truncated]"));
                const FU = [];
                for (let UU = 0; uU.data.payload.payload.length > UU; UU++) FU.push(uU.data.payload.payload[UU] && uU.data.payload.payload[UU].length > 2e3 ? uU.data.payload.payload[UU].slice(0, 2e3) + "...[truncated]" : uU.data.payload.payload[UU]);
                return uU.data.payload.payload = FU, UU
              }
              return UU
            }(xU),
            eU = function(UU) {
              return zN(UU) ? UU.data.payload : null
            }(LU),
            bU = function(UU) {
              return JN(UU) ? UU.data.payload : null
            }(LU),
            qU = function(UU) {
              return cN(UU) ? UU.data.payload : null
            }(LU);
          eU || bU ? (null == eU ? void 0 : eU.lastActivityTimestamp) && (LU.timestamp = eU.lastActivityTimestamp) : (null == qU ? void 0 : qU.sessionId) || this.ri(LU);
          const CU = null !== (tU = null !== (aU = null !== (gU = null == eU ? void 0 : eU.currentSessionId) && void 0 !== gU ? gU : null == bU ? void 0 : bU.nextSessionId) && void 0 !== aU ? aU : null == qU ? void 0 : qU.sessionId) && void 0 !== tU ? tU : this.Xt,
            vU = null !== (pU = null !== (nU = null !== (NU = null == eU ? void 0 : eU.currentWindowId) && void 0 !== NU ? NU : null == bU ? void 0 : bU.nextWindowId) && void 0 !== nU ? nU : null == qU ? void 0 : qU.windowId) && void 0 !== pU ? pU : this.je;
          if (!0 === this.de && ! function(UU) {
              return cN(UU) || zN(UU) || JN(UU)
            }(LU)) return void(function(UU) {
            return 2 === UU.type || 4 === UU.type || 3 === UU.type && 9 !== UU.data.source
          }(LU) && this.he++);
          2 === LU.type && (this.he = 0), qU && (LU.timestamp = qU.lastActivityTimestamp + qU.threshold);
          const iU = this.ae;
          this.ae = !0, KU ? this.kn(!0) : iU || this.kn();
          const sU = null === (dU = this._instance.config.session_recording.compress_events) || void 0 === dU || dU;
          if (5 === LU.type && "$json_ld" === LU.data.tag) {
            let uU;
            try {
              uU = Ua ? this.mn(Ua.location.href) : void 0
            } catch (UU) {}
            LU.data.href = uU
          }
          if (this.$e > 0 || sU && iN(LU)) return void this.ni(LU, sU, CU, vU);
          const {
            event: GU,
            size: PU
          } = sU ? hN(LU) : {
            event: LU,
            size: zp(LU)
          };
          this.Qn(LU, GU, PU, CU, vU)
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
          }) : gp
        }
        log(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var FU;
          null === (FU = this._instance.sessionRecording) || void 0 === FU || FU.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: uU,
                trace: [],
                payload: [JSON.stringify(UU)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var UU;
          null === (UU = this._instance.persistence) || void 0 === UU || UU.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(UU) {
          this.$n(UU), this.Rn()
        }
        oi() {
          try {
            var UU;
            const uU = null == Ua || null === (UU = Ua.location) || void 0 === UU ? void 0 : UU.href;
            if (!uU) return;
            const FU = this.mn(uU);
            if (!FU) return;
            return new URL(FU).hostname || void 0
          } catch (UU) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((UU => 5 === (null == UU ? void 0 : UU.type) && !zN(UU) && !JN(UU)))
        }
        li() {
          var UU, uU;
          return null !== (UU = null === (uU = this.re) || void 0 === uU ? void 0 : uU.getPendingTriggerConditions(this.sessionId)) && void 0 !== UU ? UU : []
        }
        ui(UU) {
          if ("buffering" !== UU) return Wa(this.ci) || this._instance.register_for_session({
            [Yg]: []
          }), void(this.ci = void 0);
          const uU = this.li();
          if (0 === uU.length) return Wa(this.ci) || this._instance.register_for_session({
            [Yg]: []
          }), void(this.ci = void 0);
          const FU = uU.join(", "),
            tU = `${this.sessionId}:${FU}`;
          tU !== this.ci && (this.ci = tU, this._instance.register_for_session({
            [Yg]: uU
          }), gN.info(`buffering: ${FU}`))
        }
        di() {
          var UU;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (UU = this._instance.persistence) || void 0 === UU ? void 0 : UU.hi) && Ln.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, Ln.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const UU = Ln.Dt(this.an);
          Ln.Pt(this.an), oa(UU) && da(UU.data) && 0 !== UU.data.length && da(UU.sizes) && UU.sizes.length === UU.data.length && ea(UU.size) && UU.sessionId === this.Xt && UU.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = UU))
        }
        Ye() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var uU;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (UU && this.fi(), this.Rt);
          const FU = this.Rt;
          null === (uU = this.re) || void 0 === uU || uU.ensureSamplingDecision(this.sessionId);
          const aU = this.Ge(),
            gU = this.status;
          if (this.ui(gU), "buffering" === gU || "paused" === gU || "disabled" === gU || aU) return !UU || "active" !== gU && "sampled" !== gU || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== FU) return this.Rt;
          if (FU.data.length > 0) {
            var pU;
            const UU = this.oi();
            Sp(FU).forEach((uU => {
              try {
                var FU;
                null === (FU = this.Be) || void 0 === FU || FU.trackSize(uU.sessionId, uU.size), this.mi(tU(tU(tU(tU({
                  $snapshot_bytes: uU.size,
                  $snapshot_data: uU.data,
                  $session_id: uU.sessionId,
                  $window_id: uU.windowId,
                  $lib: en.LIB_NAME,
                  $lib_version: en.LIB_VERSION,
                  $snapshot_host: UU
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (UU) {
                gN.warn("could not capture snapshot chunk - skipping it", UU)
              }
            })), Wa(this.pi) || (Ln.Pt(this.an), this.pi = void 0), null === (pU = this.re) || void 0 === pU || pU.onFlushComplete()
          }
          return this.tn()
        }
        Jn(UU) {
          var uU;
          const FU = 2 + ((null === (uU = this.Rt) || void 0 === uU ? void 0 : uU.data.length) || 0),
            tU = UU.$session_id,
            aU = this.Rt.sessionId !== tU;
          if (aU || !0 !== this.de && !this.ge && this.Rt.size + UU.$snapshot_bytes + FU > 943718.4) {
            const uU = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== uU) return;
            aU && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = tU, this.Rt.windowId = UU.$window_id
          }
          this.ge && (this.be || this.Rt.size + UU.$snapshot_bytes + FU > 943718.4) ? this.be = !0 : (this.Rt.size += UU.$snapshot_bytes, this.Rt.data.push(UU.$snapshot_data), this.Rt.sizes.push(UU.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(UU) {
          this._instance.capture("$snapshot", UU, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var UU, uU;
          const FU = null === (UU = this.Rt) || void 0 === UU ? void 0 : UU.data[(null === (uU = this.Rt) || void 0 === uU ? void 0 : uU.data.length) - 1];
          return FU ? FU.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let UU = -1;
          for (let uU = this.Rt.data.length - 1; uU >= 0; uU--)
            if (4 === this.Rt.data[uU].type) {
              UU = uU;
              break
            } return 0 > UU ? this.tn() : (this.Rt.data = this.Rt.data.slice(UU), this.Rt.sizes = this.Rt.sizes.slice(UU), this.Rt.size = this.Rt.sizes.reduce(((UU, uU) => UU + uU), 0), this.Rt)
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
        qt(UU, uU) {
          this._instance.register_for_session({
            [ap]: UU
          }), gN.info(UU.replace("_", " "), uU), "session_id_changed" !== UU && this.Vt("$recording_started", tU({
            reason: UU
          }, uU))
        }
        gi(UU) {
          var uU;
          return 3 === UU.type && -1 !== pN.indexOf(null === (uU = UU.data) || void 0 === uU ? void 0 : uU.source)
        }
        ri(UU) {
          const uU = this.gi(UU);
          uU || !0 === this.de || UU.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: UU.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: FU,
            sessionId: tU
          } = this.Yt.checkAndGetSessionAndWindowId(!uU, UU.timestamp);
          let aU = !1;
          if (uU && (this.le = UU.timestamp, this.de)) {
            const uU = "unknown" === this.de;
            this.de = !1, uU || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: UU.type
            }), aU = !0)
          }
          const gU = this.Xt !== tU,
            pU = this.je !== FU;
          if (this.je = FU, this.Xt = tU, gU || pU) {
            const UU = gU && !1 !== this.de;
            UU && (this.de = "unknown"), this.He(UU)
          } else if (uU && this.Rn(), aU) {
            var nU;
            const UU = ["sampled", "active"].includes(this.status) || (null === (nU = this.re) || void 0 === nU ? void 0 : nU.hasPendingTriggers(this.sessionId));
            this.he > 0 && UU && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var UU;
          null === (UU = this.re) || void 0 === UU || UU.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var UU;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (UU = this.Be) || void 0 === UU ? void 0 : UU.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [Fp]: this.yi,
            [tp]: this._e
          }
        }
        get yi() {
          var UU, uU, FU;
          return !!this.se && (null === (UU = null === (uU = dN()) || void 0 === uU || null === (FU = uU.isRecording) || void 0 === FU ? void 0 : FU.call(uU)) || void 0 === UU || UU)
        }
        Dn() {
          var UU;
          if (this.se) return;
          this._e = !0;
          const uU = {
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
            FU = this._instance.config.session_recording;
          for (const [AU, oU] of Object.entries(FU || {}))
            if (AU in uU)
              if ("maskInputOptions" === AU) uU.maskInputOptions = tU({
                password: !0
              }, oU);
              else if ("sampling" === AU) {
            const UU = null != oU ? oU : {},
              FU = {};
            Wa(UU.mousemove) || (FU.mousemove = UU.mousemove), Wa(UU.mouseInteraction) || (FU.mouseInteraction = UU.mouseInteraction), uU.sampling = FU
          } else uU[AU] = oU;
          var aU, gU, pU, nU;
          !0 === (null == FU ? void 0 : FU.captureJsonLd) && !0 !== uU.slimDOMOptions && "all" !== uU.slimDOMOptions && (uU.slimDOMOptions = tU(tU({}, uU.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (uU.recordCanvas = !0, uU.sampling = tU(tU({}, uU.sampling), {}, {
            canvas: this.dn.fps
          }), uU.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, uU.canvasResolutionScale = this.cn, uU.canvasMasking = {
            configured: () => {
              var UU;
              return Aa(null === (UU = this._instance.config.session_recording) || void 0 === UU || null === (UU = UU.canvasCapture) || void 0 === UU ? void 0 : UU.maskRegionsFn)
            },
            regionsFn: UU => {
              var uU;
              const FU = null === (uU = this._instance.config.session_recording) || void 0 === uU || null === (uU = uU.canvasCapture) || void 0 === uU ? void 0 : uU.maskRegionsFn;
              if (Aa(FU)) try {
                var tU;
                return null !== (tU = FU(UU)) && void 0 !== tU ? tU : null
              } catch (UU) {
                return this.Ie || (this.Ie = !0, gN.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", UU)), null
              }
            }
          }), this.ln && (uU.maskAllInputs = null === (aU = this.ln.maskAllInputs) || void 0 === aU || aU, uU.maskTextSelector = null !== (gU = this.ln.maskTextSelector) && void 0 !== gU ? gU : void 0, uU.blockSelector = null !== (pU = this.ln.blockSelector) && void 0 !== pU ? pU : void 0, uU.maskAllElementAttributes = null !== (nU = this.ln.maskAllElementAttributes) && void 0 !== nU && nU), uU.maskAllElementAttributes && uU.maskAttributeFn && (uU.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, gN.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const NU = dN();
          if (!NU) return void gN.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (UU = this.Bn) && void 0 !== UU ? UU : new Kn(NU, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (UU, uU) => {
              const FU = `Too many mutations on node '${UU}'. Rate limiting. This could be due to SVG animations or something similar`;
              gN.info(FU, {
                node: uU
              }), this.log("[SessionRecording] " + FU, "warn")
            },
            onDroppedAttributeMutations: UU => this.fe += UU,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: UU => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += UU
            },
            requestFullSnapshot: () => this.jt()
          });
          const dU = this.vn();
          if (this.se = NU(tU(tU({
              emit: UU => {
                this.onRRwebEmit(UU)
              },
              plugins: dU,
              errorHandler: (UU, uU) => "rrweb" === uU && (this.Me || (this.Me = !0, gN.error("rrweb internal error - recording will continue but may be incomplete", UU)), !0)
            }, uU), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void gN.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == FU ? void 0 : FU.captureJsonLd) && Fa && (null == Ua ? void 0 : Ua.MutationObserver) && !this._n && (this._n = function(UU, uU, FU) {
            const tU = new WeakMap,
              aU = FU.getCaptureState || (() => !0);
            let gU = Sn;
            const pU = function(UU, uU) {
                const FU = uU.attributeFilter;
                return uU.maskAllElementAttributes || uU.maskAttributeFn || (null == FU ? void 0 : FU.length) && !FU.includes("id") ? Qn : FU => {
                  const tU = UU.getElementById(FU);
                  return !!tU && "SCRIPT" !== tU.nodeName && (!uU.isRecordedElement || uU.isRecordedElement(tU)) && !FN(tU, uU.blockClass, uU.blockSelector)
                }
              }(UU, FU),
              nU = uU => {
                try {
                  const nU = aU();
                  if (!gU || !1 === nU || !uU.isConnected || uU.ownerDocument !== UU || function(UU, uU) {
                      return FN(UU, uU.blockClass, uU.blockSelector) || FN(UU, uU.maskTextClass, uU.maskTextSelector)
                    }(uU, FU)) return;
                  const NU = function(UU) {
                    let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qn,
                      FU = arguments.length > 2 ? arguments[2] : void 0;
                    if (!UU || UU.length > Sn) return null;
                    try {
                      const tU = JSON.parse(UU),
                        aU = {
                          maskUrl: FU,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        gU = da(tU) ? tU.map((UU => Dn(UU, uU, aU))) : Dn(tU, uU, aU);
                      if (aU.exceeded || xa(gU) || da(gU) && (!gU.length || gU.some(xa))) return null;
                      const pU = JSON.stringify(gU);
                      return pU.length > 2e4 ? null : [gU, pU]
                    } catch (UU) {
                      return null
                    }
                  }(uU.text, pU, FU.maskUrl);
                  if (!NU) return void tU.delete(uU);
                  const [dU, AU] = NU;
                  if (xa(nU)) return void tU.set(uU, AU);
                  if (tU.get(uU) !== AU) {
                    if (AU.length > gU) return void(gU = 0);
                    FU.emit(dU) && (tU.set(uU, AU), gU -= AU.length)
                  }
                } catch (UU) {
                  return
                }
              };
            try {
              const FU = new uU((UU => {
                try {
                  if (!gU || !1 === aU()) return;
                  const uU = UU => {
                    for (const uU of tN(UU)) nU(uU)
                  };
                  for (const FU of UU)
                    if ("childList" === FU.type) UN(FU.target) && nU(FU.target), FU.addedNodes.forEach(uU);
                    else if ("characterData" === FU.type) {
                    const UU = FU.target.parentNode;
                    UU && UN(UU) && nU(UU)
                  } else "attributes" === FU.type && UN(FU.target) && nU(FU.target)
                } catch (UU) {
                  return
                }
              }));
              return FU.observe(UU, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let uU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  gU && !1 !== aU() && tN(UU.documentElement).forEach((UU => {
                    uU && tU.delete(UU), nU(UU)
                  }))
                },
                stop: () => FU.disconnect()
              }
            } catch (UU) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(Fa, Ua.MutationObserver, {
            maskUrl: UU => this.mn(UU),
            attributeFilter: uU.attributeFilter,
            blockClass: uU.blockClass,
            blockSelector: uU.blockSelector,
            isRecordedElement: UU => NU.mirror.getId(UU) > 0,
            maskAllElementAttributes: uU.maskAllElementAttributes,
            maskAttributeFn: uU.maskAttributeFn,
            maskTextClass: uU.maskTextClass,
            maskTextSelector: uU.maskTextSelector,
            getCaptureState: () => {
              var UU;
              return !0 !== (null === (UU = this._instance.config.session_recording) || void 0 === UU ? void 0 : UU.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: UU => this.wn(UU)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = ba(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: uU,
            activePlugins: dU.map((UU => null == UU ? void 0 : UU.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(UU, uU) {
          return this.Vt(UU, uU)
        }
      };
      ga.__PosthogExtensions__ = ga.__PosthogExtensions__ || {}, ga.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: UU => ({
          name: "rrweb/console@1",
          observer: Dt,
          options: UU
        }),
        getRecordNetworkPlugin: UU => ({
          name: "rrweb/network@1",
          observer: rg,
          options: UU
        })
      }, ga.__PosthogExtensions__.rrweb = {
        record: rt,
        version: "v2",
        wasMaxDepthReached: () => uF,
        resetMaxDepthState() {
          uF = !1, UF = !1
        },
        getLastSnapshotCost: () => BU,
        getMutationCost: () => tU({}, lU),
        getDeferredStylesheetStats: () => tU({}, OU),
        getDiscardedDurationSamples: () => JU,
        getObserverInitFailures: () => mF.size ? Array.from(mF) : void 0,
        resetSnapshotCostState() {
          QU = 0, rU = 0, IU = 0, zU = 0, JU = 0, kU = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, BU = null, MU = null, XU = [], RU = 0, fU = 0, lU = {
            slowestBatchMs: 0
          }, OU = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, ga.__PosthogExtensions__.initSessionRecording = (UU, uU) => new SN(UU, uU)
    }()
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);