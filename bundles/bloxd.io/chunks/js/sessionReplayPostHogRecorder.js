export const id = 75;
export const ids = [75];
export const modules = {
  42925: () => {
    ! function() {
      function UU(jU) {
        return (UU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
          return typeof UU
        } : function(UU) {
          return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
        })(jU)
      }

      function jU(jU, eU, nU) {
        return (eU = function(jU) {
          var eU = function(jU) {
            if ("object" != UU(jU) || !jU) return jU;
            var eU = jU[Symbol.toPrimitive];
            if (void 0 !== eU) {
              var nU = eU.call(jU, "string");
              if ("object" != UU(nU)) return nU;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(jU)
          }(jU);
          return "symbol" == UU(eU) ? eU : eU + ""
        }(eU)) in jU ? Object.defineProperty(jU, eU, {
          value: nU,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : jU[eU] = nU, jU
      }

      function eU(UU, jU) {
        var eU = Object.keys(UU);
        if (Object.getOwnPropertySymbols) {
          var nU = Object.getOwnPropertySymbols(UU);
          jU && (nU = nU.filter((function(jU) {
            return Object.getOwnPropertyDescriptor(UU, jU).enumerable
          }))), eU.push.apply(eU, nU)
        }
        return eU
      }

      function nU(UU) {
        for (var nU = 1; arguments.length > nU; nU++) {
          var FU = null != arguments[nU] ? arguments[nU] : {};
          nU % 2 ? eU(Object(FU), !0).forEach((function(eU) {
            jU(UU, eU, FU[eU])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : eU(Object(FU)).forEach((function(jU) {
            Object.defineProperty(UU, jU, Object.getOwnPropertyDescriptor(FU, jU))
          }))
        }
        return UU
      }

      function FU(UU, jU, eU, nU, FU, OU, pU) {
        try {
          var KU = UU[OU](pU),
            TU = KU.value
        } catch (UU) {
          return void eU(UU)
        }
        KU.done ? jU(TU) : Promise.resolve(TU).then(nU, FU)
      }

      function OU(UU) {
        return function() {
          var jU = this,
            eU = arguments;
          return new Promise((function(nU, OU) {
            var pU = UU.apply(jU, eU);

            function KU(UU) {
              FU(pU, nU, OU, KU, TU, "next", UU)
            }

            function TU(UU) {
              FU(pU, nU, OU, KU, TU, "throw", UU)
            }
            KU(void 0)
          }))
        }
      }
      const pU = ["type"];
      var KU = function(UU) {
          return UU[UU.DomContentLoaded = 0] = "DomContentLoaded", UU[UU.Load = 1] = "Load", UU[UU.FullSnapshot = 2] = "FullSnapshot", UU[UU.IncrementalSnapshot = 3] = "IncrementalSnapshot", UU[UU.Meta = 4] = "Meta", UU[UU.Custom = 5] = "Custom", UU[UU.Plugin = 6] = "Plugin", UU
        }({}),
        TU = function(UU) {
          return UU[UU.Mutation = 0] = "Mutation", UU[UU.MouseMove = 1] = "MouseMove", UU[UU.MouseInteraction = 2] = "MouseInteraction", UU[UU.Scroll = 3] = "Scroll", UU[UU.ViewportResize = 4] = "ViewportResize", UU[UU.Input = 5] = "Input", UU[UU.TouchMove = 6] = "TouchMove", UU[UU.MediaInteraction = 7] = "MediaInteraction", UU[UU.StyleSheetRule = 8] = "StyleSheetRule", UU[UU.CanvasMutation = 9] = "CanvasMutation", UU[UU.Font = 10] = "Font", UU[UU.Log = 11] = "Log", UU[UU.Drag = 12] = "Drag", UU[UU.StyleDeclaration = 13] = "StyleDeclaration", UU[UU.Selection = 14] = "Selection", UU[UU.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", UU[UU.CustomElement = 16] = "CustomElement", UU
        }({}),
        wU = function(UU) {
          return UU[UU.MouseUp = 0] = "MouseUp", UU[UU.MouseDown = 1] = "MouseDown", UU[UU.Click = 2] = "Click", UU[UU.ContextMenu = 3] = "ContextMenu", UU[UU.DblClick = 4] = "DblClick", UU[UU.Focus = 5] = "Focus", UU[UU.Blur = 6] = "Blur", UU[UU.TouchStart = 7] = "TouchStart", UU[UU.TouchMove_Departed = 8] = "TouchMove_Departed", UU[UU.TouchEnd = 9] = "TouchEnd", UU[UU.TouchCancel = 10] = "TouchCancel", UU
        }({}),
        qU = function(UU) {
          return UU[UU.Mouse = 0] = "Mouse", UU[UU.Pen = 1] = "Pen", UU[UU.Touch = 2] = "Touch", UU
        }({}),
        uU = function(UU) {
          return UU[UU["2D"] = 0] = "2D", UU[UU.WebGL = 1] = "WebGL", UU[UU.WebGL2 = 2] = "WebGL2", UU
        }({}),
        AU = function(UU) {
          return UU[UU.Play = 0] = "Play", UU[UU.Pause = 1] = "Pause", UU[UU.Seeked = 2] = "Seeked", UU[UU.VolumeChange = 3] = "VolumeChange", UU[UU.RateChange = 4] = "RateChange", UU
        }({}),
        lU = function(UU) {
          return UU[UU.Document = 0] = "Document", UU[UU.DocumentType = 1] = "DocumentType", UU[UU.Element = 2] = "Element", UU[UU.Text = 3] = "Text", UU[UU.CDATA = 4] = "CDATA", UU[UU.Comment = 5] = "Comment", UU
        }({});

      function JU(UU, jU) {
        return -1 !== UU.indexOf(jU)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var WU = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${WU.source}`, "i"), new RegExp(WU.source, "gi"), "0".repeat(32), "0".repeat(16);
      var aU = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        zU = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        fU = {};

      function tU(UU) {
        if (fU[UU]) return fU[UU];
        const jU = function(UU) {
            var jU, eU;
            const nU = null === (jU = globalThis) || void 0 === jU || null === (jU = jU.Zone) || void 0 === jU || null === (eU = jU.__symbol__) || void 0 === eU ? void 0 : eU.call(jU, UU);
            return nU && globalThis[nU] ? globalThis[nU] : void 0
          }(UU) || globalThis[UU],
          eU = jU.prototype,
          nU = UU in aU ? aU[UU] : void 0,
          FU = Boolean(nU && nU.every((UU => {
            var jU;
            return Boolean(null === (jU = Object.getOwnPropertyDescriptor(eU, UU)) || void 0 === jU || null === (jU = jU.get) || void 0 === jU ? void 0 : jU.toString().includes("[native code]"))
          }))),
          OU = UU in zU ? zU[UU] : void 0,
          pU = Boolean(OU && OU.every((UU => {
            var jU;
            return "function" == typeof eU[UU] && (null === (jU = eU[UU]) || void 0 === jU ? void 0 : jU.toString().includes("[native code]"))
          })));
        if (FU && pU) return fU[UU] = jU.prototype, jU.prototype;
        const KU = document.createElement("iframe");
        KU.style.display = "none";
        let TU = !1;
        try {
          document.body.appendChild(KU);
          const nU = KU.contentWindow;
          if (!nU) return jU.prototype;
          const FU = nU[UU].prototype;
          return FU ? (JU(wU = navigator.userAgent, "AppleWebKit") && !JU(wU, "Chrome") && (KU.classList.add("rr-block", "ph-no-capture"), KU.setAttribute("__rrwebUntaintedPrototype", UU), TU = !0), fU[UU] = FU) : eU
        } catch (UU) {
          return eU
        } finally {
          !TU && KU.parentNode && document.body.removeChild(KU)
        }
        var wU
      }
      var HU = Object.create(null);

      function DU(UU, jU, eU) {
        var nU;
        const FU = HU[UU],
          OU = FU[eU];
        if (OU) return OU.call(jU);
        const pU = tU(UU),
          KU = null === (nU = Object.getOwnPropertyDescriptor(pU, eU)) || void 0 === nU ? void 0 : nU.get;
        return KU ? (FU[eU] = KU, KU.call(jU)) : jU[eU]
      }
      HU.Node = Object.create(null), HU.ShadowRoot = Object.create(null), HU.MutationObserver = Object.create(null), HU.Element = Object.create(null);
      var RU, LU = {};

      function SU(UU, jU, eU) {
        const nU = `${UU}.${String(eU)}`;
        if (LU[nU]) return LU[nU].bind(jU);
        const FU = tU(UU)[eU];
        return "function" != typeof FU ? jU[eU] : (LU[nU] = FU, FU.bind(jU))
      }

      function cU() {
        return tU("MutationObserver").constructor
      }

      function NU(UU, jU, eU) {
        try {
          if (!(jU in UU)) return () => {};
          const nU = UU[jU],
            FU = {
              next: nU
            },
            OU = eU((function() {
              for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
              return FU.next.apply(this, jU)
            }));
          return "function" == typeof OU && (OU.prototype = OU.prototype || {}, Object.defineProperties(OU, {
            __rrweb_original__: {
              enumerable: !1,
              value: nU
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: FU
            }
          })), UU[jU] = OU, () => {
            if (UU[jU] === OU) return void(UU[jU] = FU.next);
            const eU = UU => {
              var jU;
              return "function" == typeof UU ? null !== (jU = UU.__rrweb_layer__) && void 0 !== jU ? jU : UU.__posthog_layer__ : void 0
            };
            let nU = UU[jU],
              pU = eU(nU);
            for (; pU;) {
              if (pU.next === OU) return void(pU.next = FU.next);
              nU = pU.next, pU = eU(nU)
            }
          }
        } catch (UU) {
          return () => {}
        }
      }
      var XU = {
        childNodes: UU => DU("Node", UU, "childNodes"),
        parentNode: UU => DU("Node", UU, "parentNode"),
        parentElement: UU => DU("Node", UU, "parentElement"),
        textContent: UU => DU("Node", UU, "textContent"),
        isConnected(UU) {
          if (void 0 === RU) {
            var jU;
            const UU = null === (jU = Object.getOwnPropertyDescriptor(tU("Node"), "isConnected")) || void 0 === jU ? void 0 : jU.get;
            RU = (null == UU ? void 0 : UU.toString().includes("[native code]")) ? UU : null
          }
          return null == RU ? void 0 : RU.call(UU)
        },
        contains: (UU, jU) => SU("Node", UU, "contains")(jU),
        getRootNode: UU => SU("Node", UU, "getRootNode")(),
        host: UU => UU && "host" in UU ? DU("ShadowRoot", UU, "host") : null,
        styleSheets: UU => UU.styleSheets,
        shadowRoot: UU => UU && "shadowRoot" in UU ? DU("Element", UU, "shadowRoot") : null,
        querySelector: (UU, jU) => SU("Element", UU, "querySelector")(jU),
        querySelectorAll: (UU, jU) => SU("Element", UU, "querySelectorAll")(jU),
        mutationObserver: cU,
        patch: NU
      };

      function oU() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (UU) {}
        return Date.now()
      }
      var EU = 0,
        BU = 0;

      function ZU() {
        EU += 1
      }

      function rU() {
        return EU
      }

      function YU(UU, jU) {
        return (jU !== EU || UU > 6e4) && (BU += 1, !0)
      }
      var IU = 0,
        GU = 0,
        hU = 0,
        VU = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        yU = null,
        iU = null,
        gU = [],
        QU = 0,
        CU = 0,
        mU = {
          slowestBatchMs: 0
        },
        kU = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function sU(UU) {
        var jU;
        (IU += 1) > 1 || (VU = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, gU = [], QU = 0, iU = (jU = UU) && jU > 0 ? jU : null, GU = oU(), hU = EU)
      }

      function bU() {
        return 0 === IU ? yU || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (IU -= 1) > 0 ? VU : (VU.durationMs = oU() - GU, VU.deferredStylesheetCount = QU, kU.deferredCount += QU, iU = null, YU(VU.durationMs, hU) ? VU : yU = VU)
      }

      function MU(UU, jU, eU) {
        let nU = UU.length;
        if (eU >= 32) return nU;
        for (let FU = 0; UU.length > FU; FU++) {
          const OU = UU[FU];
          try {
            const UU = OU.cssRules;
            if (UU && UU.length) nU += MU(UU, jU, eU + 1);
            else if (jU && OU.styleSheet) {
              const UU = OU.styleSheet;
              if (!jU.has(UU)) {
                jU.add(UU);
                const FU = UU.rules || UU.cssRules;
                FU && (nU += MU(FU, jU, eU + 1))
              }
            }
          } catch (UU) {}
        }
        return nU
      }

      function xU(UU) {
        if (0 === IU) return;
        const jU = MU(UU, null, 0);
        VU.cssRuleCount += jU, CU > 0 && (VU.nonDeferrableCssRuleCount += jU)
      }

      function vU(UU) {
        CU += 1;
        try {
          return UU()
        } finally {
          CU -= 1
        }
      }

      function PU(UU) {
        IU > 0 && (VU.stylesheetMs += UU)
      }

      function dU(UU) {
        if (0 === IU || null === iU) return !1;
        const jU = VU.cssRuleCount - VU.nonDeferrableCssRuleCount;
        return jU >= iU || jU + function(UU) {
          try {
            const jU = UU && (UU.rules || UU.cssRules);
            if (!jU) return 0;
            const eU = new WeakSet;
            return eU.add(UU), MU(jU, eU, 0)
          } catch (UU) {
            return 0
          }
        }(UU) > iU
      }

      function Uj() {
        const UU = gU;
        return gU = [], UU
      }

      function jj() {
        kU.failedCount += 1
      }

      function ej(UU) {
        UU > 0 && (kU.abandonedCount += UU)
      }

      function nj(UU) {
        return nj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
          return typeof UU
        } : function(UU) {
          return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
        }, nj(UU)
      }

      function Fj(UU, jU, eU) {
        return (jU = function(UU) {
          var jU = function(UU) {
            if ("object" != nj(UU) || !UU) return UU;
            var jU = UU[Symbol.toPrimitive];
            if (void 0 !== jU) {
              var eU = jU.call(UU, "string");
              if ("object" != nj(eU)) return eU;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(UU)
          }(UU);
          return "symbol" == nj(jU) ? jU : jU + ""
        }(jU)) in UU ? Object.defineProperty(UU, jU, {
          value: eU,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : UU[jU] = eU, UU
      }

      function Oj(UU) {
        return UU.nodeType === UU.ELEMENT_NODE
      }

      function pj(UU) {
        const jU = UU && "host" in UU && "mode" in UU && XU.host(UU) || null;
        return Boolean(jU && "shadowRoot" in jU && XU.shadowRoot(jU) === UU)
      }

      function Kj(UU) {
        return "[object ShadowRoot]" === {}.toString.call(UU)
      }

      function Tj(UU) {
        return UU.includes(" background-clip: text;") && !UU.includes(" -webkit-background-clip: text;") && (UU = UU.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), UU
      }

      function wj(UU) {
        const {
          cssText: jU
        } = UU;
        if (3 > jU.split('"').length) return jU;
        const eU = ["@import", `url(${JSON.stringify(UU.href)})`];
        return "" === UU.layerName ? eU.push("layer") : UU.layerName && eU.push(`layer(${UU.layerName})`), UU.supportsText && eU.push(`supports(${UU.supportsText})`), UU.media.length && eU.push(UU.media.mediaText), eU.join(" ") + ";"
      }
      var qj = 0;

      function uj(UU) {
        const jU = 0 === qj,
          eU = jU ? oU() : 0;
        qj += 1;
        try {
          const jU = UU.rules || UU.cssRules;
          if (!jU) return null;
          xU(jU);
          let eU = UU.href;
          return !eU && UU.ownerNode && (eU = UU.ownerNode.baseURI), Tj(Array.from(jU, (UU => Aj(UU, eU))).join(""))
        } catch (UU) {
          return null
        } finally {
          qj -= 1, jU && PU(oU() - eU)
        }
      }

      function Aj(UU, jU) {
        if (Jj(UU)) {
          let jU;
          try {
            jU = uj(UU.styleSheet) || wj(UU)
          } catch (eU) {
            jU = UU.cssText
          }
          try {
            var eU;
            if (jU && (null === (eU = UU.styleSheet) || void 0 === eU ? void 0 : eU.href)) return Ej(jU, UU.styleSheet.href)
          } catch (UU) {}
          return jU
        } {
          let eU = UU.cssText;
          return Wj(UU) && UU.selectorText.includes(":") && (eU = lj(eU)), jU ? Ej(eU, jU) : eU
        }
      }

      function lj(UU) {
        return UU.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function Jj(UU) {
        return "styleSheet" in UU
      }

      function Wj(UU) {
        return "selectorText" in UU
      }
      var aj = /^-?[A-Za-z_][\w-]*$/,
        zj = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var fj = class {
        constructor() {
          Fj(this, "idNodeMap", new Map), Fj(this, "nodeMetaMap", new WeakMap)
        }
        getId(UU) {
          var jU, eU;
          return UU && null !== (jU = null === (eU = this.getMeta(UU)) || void 0 === eU ? void 0 : eU.id) && void 0 !== jU ? jU : -1
        }
        sG(UU) {
          return this.idNodeMap.get(UU) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(UU) {
          return this.nodeMetaMap.get(UU) || null
        }
        removeNodeFromMap(UU) {
          const jU = this.getId(UU);
          if (this.idNodeMap.delete(jU), UU.childNodes && UU.childNodes.forEach((UU => this.removeNodeFromMap(UU))), Oj(UU)) {
            const jU = XU.shadowRoot(UU);
            jU && this.removeNodeFromMap(jU), "IFRAME" === UU.nodeName && UU.contentDocument && this.removeNodeFromMap(UU.contentDocument)
          }
        }
        has(UU) {
          return this.idNodeMap.has(UU)
        }
        hasNode(UU) {
          return this.nodeMetaMap.has(UU)
        }
        add(UU, jU) {
          this.idNodeMap.set(jU.id, UU), this.nodeMetaMap.set(UU, jU)
        }
        replace(UU, jU) {
          const eU = this.sG(UU);
          if (eU) {
            const UU = this.nodeMetaMap.get(eU);
            UU && this.nodeMetaMap.set(jU, UU)
          }
          this.idNodeMap.set(UU, jU)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function tj(UU) {
        let {
          element: jU,
          maskInputOptions: eU,
          tagName: nU,
          type: FU,
          value: OU,
          maskInputFn: pU
        } = UU, KU = OU || "";
        const TU = FU && Hj(FU);
        return (eU[nU.toLowerCase()] || TU && eU[TU]) && (KU = pU ? pU(KU, jU) : "*".repeat(KU.length)), KU
      }

      function Hj(UU) {
        return UU.toLowerCase()
      }
      var Dj = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function Rj(UU) {
        let {
          element: jU,
          name: eU,
          value: nU,
          maskAllElementAttributes: FU,
          maskAttributeFn: OU,
          isGenerated: pU = !1
        } = UU;
        return nU ? FU ? pU && Dj.has(Hj(eU)) ? nU : "*".repeat(nU.length) : OU ? OU(eU, nU, jU) : nU : nU
      }
      var Lj = "__rrweb_original__";

      function Sj(UU) {
        try {
          const jU = UU.type;
          return UU.hasAttribute("data-rr-is-password") ? "password" : jU ? Hj(jU) : null
        } catch (UU) {
          return null
        }
      }
      var cj = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        Nj = /^(?:[a-z+]+:)?\/\//i,
        Xj = /^www\..*/i,
        oj = /^(data:)([^,]*),(.*)/i;

      function Ej(UU, jU) {
        return (UU || "").replace(cj, ((UU, eU, nU, FU, OU, pU) => {
          const KU = nU || OU || pU,
            TU = eU || FU || "";
          if (!KU) return UU;
          if (Nj.test(KU) || Xj.test(KU)) return `url(${TU}${KU}${TU})`;
          if (oj.test(KU)) return `url(${TU}${KU}${TU})`;
          if ("/" === KU[0]) return `url(${TU}${function(UU){let jU="";return jU=UU.indexOf("//")>-1?UU.split("/").slice(0,3).join("/"):UU.split("/")[0],jU=jU.split("?")[0],jU}(jU)+KU}${TU})`;
          const wU = jU.split("/"),
            qU = KU.split("/");
          wU.pop();
          for (const jU of qU) "." !== jU && (".." === jU ? wU.pop() : wU.push(jU));
          return `url(${TU}${wU.join("/")}${TU})`
        }))
      }
      var Bj, Zj, rj = new Map,
        Yj = 1,
        Ij = new RegExp("[^a-z0-9-_:]");

      function Gj() {
        return Yj++
      }
      var hj = !1,
        Vj = /^[^ \t\n\r\u000c]+/,
        yj = /^[, \t\n\r\u000c]+/,
        ij = new WeakMap;

      function gj(UU, jU) {
        return jU && "" !== jU.trim() ? Qj(UU, jU) : jU
      }

      function Qj(UU, jU) {
        let eU = ij.get(UU);
        if (eU || (eU = UU.createElement("a"), ij.set(UU, eU)), jU) {
          if (jU.startsWith("blob:") || jU.startsWith("data:")) return jU
        } else jU = "";
        return eU.setAttribute("href", jU), eU.href
      }

      function Cj(UU, jU) {
        return (null == jU ? void 0 : jU.maxBase64ImageLength) ? function(UU, jU) {
          return jU && UU.length > jU ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : UU
        }(UU, jU.maxBase64ImageLength) : UU
      }

      function mj(UU, jU, eU, nU, FU, OU) {
        if (!nU) return nU;
        if ("src" === eU || "href" === eU && ("use" !== jU || "#" !== nU[0])) {
          if ("link" === jU && FU) {
            var pU;
            const UU = null === (pU = FU.sheet) || void 0 === pU ? void 0 : pU.href;
            if (UU) return UU
          }
          const eU = gj(UU, nU);
          if (eU.startsWith("data:")) {
            if ("img" === jU && FU) {
              let UU = eU;
              return ((null == OU ? void 0 : OU.type) || void 0 !== (null == OU ? void 0 : OU.quality)) && (UU = function(UU, jU, eU, nU) {
                if (1e5 > jU.length) return jU;
                if (!UU.complete || 0 === UU.naturalWidth) return jU;
                if (UU.naturalWidth > 4096 || UU.naturalHeight > 4096) return jU;
                const FU = rj.get(jU);
                if (FU && FU.type === eU && FU.quality === nU) return FU.result;
                try {
                  const FU = document.createElement("canvas");
                  FU.width = UU.naturalWidth, FU.height = UU.naturalHeight;
                  const OU = FU.getContext("2d");
                  if (!OU) return jU;
                  OU.drawImage(UU, 0, 0);
                  const pU = FU.toDataURL(eU || "image/webp", null != nU ? nU : .4),
                    KU = jU.length > pU.length ? pU : jU;
                  if (rj.size >= 10) {
                    const UU = rj.keys().next().value;
                    void 0 !== UU && rj.delete(UU)
                  }
                  return rj.set(jU, {
                    type: eU,
                    quality: nU,
                    result: KU
                  }), KU
                } catch (UU) {
                  return jU
                }
              }(FU, eU, OU.type, OU.quality)), Cj(UU, OU)
            }
            if ("image" === jU) return Cj(eU, OU)
          }
          return eU
        }
        if ("xlink:href" === eU && "#" !== nU[0]) {
          const eU = gj(UU, nU);
          return "image" === jU && eU.startsWith("data:") ? Cj(eU, OU) : eU
        }
        return "background" !== eU || "table" !== jU && "td" !== jU && "th" !== jU ? "srcset" === eU ? function(UU, jU) {
          if ("" === jU.trim()) return jU;
          let eU = 0;

          function nU(UU) {
            let nU;
            const FU = UU.exec(jU.substring(eU));
            return FU ? (nU = FU[0], eU += nU.length, nU) : ""
          }
          const FU = [];
          for (; nU(yj), jU.length > eU;) {
            let OU = nU(Vj);
            if ("," === OU.slice(-1)) OU = gj(UU, OU.substring(0, OU.length - 1)), FU.push(OU);
            else {
              let nU = "";
              OU = gj(UU, OU);
              let pU = !1;
              for (;;) {
                const UU = jU.charAt(eU);
                if ("" === UU) {
                  FU.push((OU + nU).trim());
                  break
                }
                if (pU) ")" === UU && (pU = !1);
                else {
                  if ("," === UU) {
                    eU += 1, FU.push((OU + nU).trim());
                    break
                  }
                  "(" === UU && (pU = !0)
                }
                nU += UU, eU += 1
              }
            }
          }
          return FU.join(", ")
        }(UU, nU) : "style" === eU ? Ej(nU, Qj(UU)) : "object" === jU && "data" === eU ? gj(UU, nU) : nU : gj(UU, nU)
      }

      function kj(UU, jU, eU) {
        return ("video" === UU || "audio" === UU) && "autoplay" === Hj(jU)
      }

      function sj(UU) {
        return "string" == typeof UU && Hj(UU).split(/\s+/).includes("stylesheet")
      }

      function bj(UU, jU, eU) {
        if (!UU) return !1;
        if (UU.nodeType !== UU.ELEMENT_NODE) return !!eU && bj(XU.parentNode(UU), jU, eU);
        for (let nU = UU.classList.length; nU--;)
          if (jU.test(UU.classList[nU])) return !0;
        return !!eU && bj(XU.parentNode(UU), jU, eU)
      }

      function Mj(UU, jU, eU, nU) {
        let FU;
        if (Oj(UU)) {
          if (FU = UU, !XU.childNodes(FU).length) return !1
        } else {
          if (null === XU.parentElement(UU)) return !1;
          FU = XU.parentElement(UU)
        }
        try {
          if ("string" == typeof jU) {
            if (nU) {
              if (FU.closest(`.${jU}`)) return !0
            } else if (FU.classList.contains(jU)) return !0
          } else if (bj(FU, jU, nU)) return !0;
          if (eU)
            if (nU) {
              if (FU.closest(eU)) return !0
            } else if (FU.matches(eU)) return !0
        } catch (UU) {}
        return !1
      }

      function xj(UU, jU, eU) {
        const nU = UU.removeEventListener;
        "function" == typeof nU && nU.call(UU, jU, eU)
      }
      var vj = new Map;

      function Pj(UU, jU) {
        return Array.from(UU.styleSheets).find((UU => UU.href === jU))
      }

      function dj(UU) {
        return null == UU ? "" : UU.toLowerCase()
      }
      var Ue = !1,
        je = !1;

      function ee(UU, jU) {
        const {
          doc: eU,
          mirror: nU,
          blockClass: FU,
          blockSelector: OU,
          maskTextClass: pU,
          maskTextSelector: KU,
          skipChild: TU = !1,
          inlineStylesheet: wU = !0,
          maskInputOptions: qU = {},
          maskTextFn: uU,
          maskInputFn: AU,
          maskAllElementAttributes: JU = !1,
          maskAttributeFn: WU,
          slimDOMOptions: aU,
          dataURLOptions: zU = {},
          inlineImages: fU = !1,
          recordCanvas: tU = !1,
          canvasMaskingConfigured: HU,
          onSerialize: DU,
          onIframeLoad: RU,
          iframeLoadTimeout: LU = 5e3,
          onIframeListenerRegistered: SU,
          onStylesheetLoad: cU,
          stylesheetLoadTimeout: NU = 5e3,
          keepIframeSrcFn: oU = () => !1,
          newlyAddedElement: EU = !1,
          depth: BU = 0,
          maxDepth: ZU = 50
        } = jU;
        let {
          needsMask: rU
        } = jU, {
          preserveWhiteSpace: YU = !0
        } = jU;
        if (BU >= ZU) return je = !0, Ue || (Ue = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${ZU}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        rU || (rU = Mj(UU, pU, KU, void 0 === rU)), IU > 0 && (VU.nodeCount += 1);
        const GU = function(UU, jU) {
          const {
            doc: eU,
            mirror: nU,
            blockClass: FU,
            blockSelector: OU,
            needsMask: pU,
            inlineStylesheet: KU,
            maskInputOptions: TU = {},
            maskTextFn: wU,
            maskInputFn: qU,
            maskAllElementAttributes: uU = !1,
            maskAttributeFn: AU,
            dataURLOptions: JU = {},
            inlineImages: WU,
            recordCanvas: aU,
            canvasMaskingConfigured: zU,
            keepIframeSrcFn: fU,
            newlyAddedElement: tU = !1
          } = jU, HU = function(UU, jU) {
            if (!jU.hasNode(UU)) return;
            const eU = jU.getId(UU);
            return 1 === eU ? void 0 : eU
          }(eU, nU);
          switch (UU.nodeType) {
            case UU.DOCUMENT_NODE:
              return "CSS1Compat" !== UU.compatMode ? {
                type: lU.Document,
                childNodes: [],
                compatMode: UU.compatMode
              } : {
                type: lU.Document,
                childNodes: []
              };
            case UU.DOCUMENT_TYPE_NODE:
              return {
                type: lU.DocumentType, name: UU.name, publicId: UU.publicId, systemId: UU.systemId, rootId: HU
              };
            case UU.ELEMENT_NODE:
              return function(UU, jU) {
                const {
                  doc: eU,
                  blockClass: nU,
                  blockSelector: FU,
                  inlineStylesheet: OU,
                  maskInputOptions: pU = {},
                  maskInputFn: KU,
                  maskAllElementAttributes: TU = !1,
                  maskAttributeFn: wU,
                  dataURLOptions: qU = {},
                  inlineImages: uU,
                  recordCanvas: AU,
                  canvasMaskingConfigured: JU,
                  keepIframeSrcFn: WU,
                  newlyAddedElement: aU = !1,
                  rootId: zU
                } = jU, fU = function(UU, jU, eU) {
                  try {
                    if ("string" == typeof jU) {
                      if (UU.classList.contains(jU)) return !0
                    } else
                      for (let eU = UU.classList.length; eU--;)
                        if (jU.test(UU.classList[eU])) return !0;
                    if (eU) return UU.matches(eU)
                  } catch (UU) {}
                  return !1
                }(UU, nU, FU), tU = function(UU) {
                  if (UU instanceof HTMLFormElement) return "form";
                  const jU = Hj(UU.tagName);
                  return Ij.test(jU) ? "div" : jU
                }(UU), HU = new Set;
                let DU = {};
                const RU = UU.attributes.length;
                for (let lU = 0; RU > lU; lU++) {
                  const jU = UU.attributes[lU];
                  kj(tU, jU.name) || (DU[jU.name] = mj(eU, tU, Hj(jU.name), jU.value, UU, qU))
                }
                if ("link" === tU && OU && !fU && sj(DU.rel)) {
                  let jU = UU.sheet;
                  if (!jU) {
                    const nU = function(UU) {
                      return UU.href
                    }(UU);
                    nU && (jU = Pj(eU, nU), !jU && nU.includes(".css")) && (jU = Pj(eU, window.location.origin + "/" + nU.replace(window.location.href, "")))
                  }
                  let nU = null;
                  jU && (dU(jU) ? IU > 0 && (gU.push(UU), QU += 1) : nU = uj(jU)), nU && (delete DU.rel, delete DU.href, DU._cssText = nU)
                }
                var LU;
                if ("style" === tU && UU.sheet && !(UU.innerText || XU.textContent(UU) || "").trim().length) {
                  const jU = vU((() => uj(UU.sheet)));
                  jU && (DU._cssText = jU)
                }
                if ("input" === tU || "textarea" === tU || "select" === tU) {
                  const jU = UU.value,
                    eU = UU.checked;
                  "radio" !== DU.type && "checkbox" !== DU.type && "submit" !== DU.type && "button" !== DU.type && jU ? DU.value = tj({
                    element: UU,
                    type: Sj(UU),
                    tagName: tU,
                    value: jU,
                    maskInputOptions: pU,
                    maskInputFn: KU
                  }) : eU && (DU.checked = eU)
                }
                if ("option" === tU && (UU.selected && !pU.select ? DU.selected = !0 : delete DU.selected), "dialog" === tU && UU.open) {
                  try {
                    DU.rr_open_mode = UU.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (UU) {
                    DU.rr_open_mode = "modal", DU.ph_rr_could_not_detect_modal = !0
                  }
                  HU.add("rr_open_mode")
                }
                if ("canvas" === tU && AU && !(null == JU ? void 0 : JU())) try {
                  if ("2d" === UU.__context)(function(UU) {
                    const jU = UU.getContext("2d");
                    if (!jU) return !0;
                    for (let eU = 0; UU.width > eU; eU += 50)
                      for (let nU = 0; UU.height > nU; nU += 50) {
                        const FU = jU.getImageData,
                          OU = Lj in FU ? FU[Lj] : FU;
                        let pU;
                        try {
                          pU = OU.call(jU, eU, nU, Math.min(50, UU.width - eU), Math.min(50, UU.height - nU))
                        } catch (UU) {
                          return !1
                        }
                        if (new Uint32Array(pU.data.buffer).some((UU => 0 !== UU))) return !1
                      }
                    return !0
                  })(UU) || (DU.rr_dataURL = UU.toDataURL(qU.type, qU.quality));
                  else if (!("__context" in UU)) {
                    const jU = UU.toDataURL(qU.type, qU.quality),
                      nU = eU.createElement("canvas");
                    nU.width = UU.width, nU.height = UU.height, jU !== nU.toDataURL(qU.type, qU.quality) && (DU.rr_dataURL = jU)
                  }
                } catch (UU) {
                  "SecurityError" === (null == (LU = UU) ? void 0 : LU.name) ? hj || (hj = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", LU)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", LU)
                }
                let SU, cU = !1;
                if ("img" === tU && uU) {
                  Bj || (Bj = eU.createElement("canvas"), Zj = Bj.getContext("2d"));
                  const jU = UU,
                    nU = jU.currentSrc || jU.getAttribute("src") || "<unknown-src>",
                    FU = jU.crossOrigin,
                    OU = (jU, eU) => cU ? Rj({
                      element: UU,
                      name: jU,
                      value: eU,
                      maskAllElementAttributes: TU,
                      maskAttributeFn: wU
                    }) : eU,
                    pU = () => {
                      xj(jU, "load", pU);
                      try {
                        Bj.width = jU.naturalWidth, Bj.height = jU.naturalHeight, Zj.drawImage(jU, 0, 0);
                        const UU = Bj.toDataURL(qU.type, qU.quality);
                        DU.rr_dataURL = OU("rr_dataURL", UU)
                      } catch (UU) {
                        if ("anonymous" !== jU.crossOrigin) return jU.crossOrigin = "anonymous", void(jU.complete && 0 !== jU.naturalWidth ? pU() : jU.addEventListener("load", pU));
                        console.warn(`Cannot inline img src=${nU}! Error: ${UU}`)
                      }
                      "anonymous" === jU.crossOrigin && (FU ? DU.crossOrigin = OU("crossOrigin", FU) : jU.removeAttribute("crossorigin"))
                    };
                  jU.complete && 0 !== jU.naturalWidth ? pU() : jU.addEventListener("load", pU)
                }
                if ("audio" === tU || "video" === tU) {
                  const jU = DU;
                  jU.rr_mediaState = UU.paused ? "paused" : "played", HU.add("rr_mediaState"), jU.rr_mediaCurrentTime = UU.currentTime, jU.rr_mediaPlaybackRate = UU.playbackRate, jU.rr_mediaMuted = UU.muted, jU.rr_mediaLoop = UU.loop, jU.rr_mediaVolume = UU.volume
                }
                if (aU || (UU.scrollLeft && (DU.rr_scrollLeft = UU.scrollLeft), UU.scrollTop && (DU.rr_scrollTop = UU.scrollTop)), fU) {
                  var NU, oU, EU;
                  const {
                    width: jU,
                    height: nU,
                    left: FU,
                    top: OU
                  } = UU.getBoundingClientRect(), pU = null === (NU = eU.defaultView) || void 0 === NU ? void 0 : NU.getComputedStyle(UU);
                  DU = {
                    class: DU.class,
                    rr_width: `${jU}px`,
                    rr_height: `${nU}px`,
                    rr_left: `${Math.floor(FU+((null===(oU=eU.defaultView)||void 0===oU?void 0:oU.scrollX)||0))}px`,
                    rr_top: `${Math.floor(OU+((null===(EU=eU.defaultView)||void 0===EU?void 0:EU.scrollY)||0))}px`
                  }, HU.add("rr_width"), HU.add("rr_height"), HU.add("rr_left"), HU.add("rr_top"), pU && (DU.rr_position = pU.position || "static", HU.add("rr_position"), pU.transform && "none" !== pU.transform && (DU.rr_transform = pU.transform, HU.add("rr_transform")), pU.display && pU.display.startsWith("inline") && (DU.rr_display = pU.display, HU.add("rr_display")))
                }
                if ("iframe" !== tU || WU(DU.src) || (UU.contentDocument || (DU.rr_src = DU.src), delete DU.src), TU || wU)
                  for (const [lU, XU] of Object.entries(DU)) "string" != typeof XU && null !== XU || (DU[lU] = Rj({
                    element: UU,
                    name: lU,
                    value: XU,
                    maskAllElementAttributes: TU,
                    maskAttributeFn: wU,
                    isGenerated: HU.has(lU)
                  }));
                cU = !0;
                try {
                  customElements.get(tU) && (SU = !0)
                } catch (UU) {}
                return {
                  type: lU.Element,
                  tagName: tU,
                  attributes: DU,
                  childNodes: [],
                  isSVG: (BU = UU, Boolean("svg" === BU.tagName || BU.ownerSVGElement) || void 0),
                  needBlock: fU,
                  rootId: zU,
                  isCustom: SU
                };
                var BU
              }(UU, {
                doc: eU,
                blockClass: FU,
                blockSelector: OU,
                inlineStylesheet: KU,
                maskInputOptions: TU,
                maskInputFn: qU,
                maskAllElementAttributes: uU,
                maskAttributeFn: AU,
                dataURLOptions: JU,
                inlineImages: WU,
                recordCanvas: aU,
                canvasMaskingConfigured: zU,
                keepIframeSrcFn: fU,
                newlyAddedElement: tU,
                rootId: HU
              });
            case UU.TEXT_NODE:
              return function(UU, jU) {
                const {
                  needsMask: eU,
                  maskTextFn: nU,
                  rootId: FU
                } = jU, OU = XU.parentNode(UU), pU = OU && OU.tagName;
                let KU = XU.textContent(UU);
                const TU = "STYLE" === pU || void 0,
                  wU = "SCRIPT" === pU || void 0;
                if (TU && KU) {
                  try {
                    var qU;
                    if (UU.nextSibling || UU.previousSibling);
                    else if (dU(OU.sheet));
                    else if (null === (qU = OU.sheet) || void 0 === qU ? void 0 : qU.cssRules) {
                      const UU = uj(OU.sheet);
                      UU && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(UU) && (KU = UU)
                    }
                  } catch (jU) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${jU}`, UU)
                  }
                  KU = Ej(KU, Qj(jU.doc))
                }
                return wU && (KU = "SCRIPT_PLACEHOLDER"), !TU && !wU && KU && eU && (KU = nU ? nU(KU, XU.parentElement(UU)) : KU.replace(/[\S]/g, "*")), {
                  type: lU.Text,
                  textContent: KU || "",
                  isStyle: TU,
                  rootId: FU
                }
              }(UU, {
                doc: eU,
                needsMask: pU,
                maskTextFn: wU,
                rootId: HU
              });
            case UU.CDATA_SECTION_NODE:
              return {
                type: lU.CDATA, textContent: "", rootId: HU
              };
            case UU.COMMENT_NODE:
              return {
                type: lU.Comment, textContent: XU.textContent(UU) || "", rootId: HU
              };
            default:
              return !1
          }
        }(UU, {
          doc: eU,
          mirror: nU,
          blockClass: FU,
          blockSelector: OU,
          needsMask: rU,
          inlineStylesheet: wU,
          maskInputOptions: qU,
          maskTextFn: uU,
          maskInputFn: AU,
          maskAllElementAttributes: JU,
          maskAttributeFn: WU,
          dataURLOptions: zU,
          inlineImages: fU,
          recordCanvas: tU,
          canvasMaskingConfigured: HU,
          keepIframeSrcFn: oU,
          newlyAddedElement: EU
        });
        if (!GU) return console.warn(UU, "not serialized"), null;
        let hU;
        hU = nU.hasNode(UU) ? nU.getId(UU) : function(UU, jU) {
          if (jU.comment && UU.type === lU.Comment) return !0;
          if (UU.type === lU.Element) {
            if (jU.script && ("script" === UU.tagName || "link" === UU.tagName && ("preload" === UU.attributes.rel && "script" === UU.attributes.as || "modulepreload" === UU.attributes.rel) || "link" === UU.tagName && "prefetch" === UU.attributes.rel && "string" == typeof UU.attributes.href && "js" === function(UU) {
                var jU;
                let eU;
                try {
                  eU = new URL(UU, window.location.href)
                } catch (UU) {
                  return null
                }
                const nU = eU.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (jU = null == nU ? void 0 : nU[1]) && void 0 !== jU ? jU : null
              }(UU.attributes.href))) return !0;
            if (jU.headFavicon && ("link" === UU.tagName && "shortcut icon" === UU.attributes.rel || "meta" === UU.tagName && (dj(UU.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === dj(UU.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(dj(UU.attributes.rel))))) return !0;
            if ("meta" === UU.tagName) {
              if (jU.headMetaDescKeywords && dj(UU.attributes.name).match(/^description|keywords$/)) return !0;
              if (jU.headMetaSocial && (dj(UU.attributes.property).match(/^(og|twitter|fb):/) || dj(UU.attributes.name).match(/^(og|twitter):/) || "pinterest" === dj(UU.attributes.name))) return !0;
              if (jU.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(dj(UU.attributes.name))) return !0;
              if (jU.headMetaHttpEquiv && void 0 !== UU.attributes["http-equiv"]) return !0;
              if (jU.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(dj(UU.attributes.name)) || dj(UU.attributes.property).match(/^article:/) || dj(UU.attributes.property).match(/^product:/))) return !0;
              if (jU.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(dj(UU.attributes.name))) return !0
            }
          }
          return !1
        }(GU, aU) || !YU && GU.type === lU.Text && !GU.isStyle && !GU.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Gj();
        const yU = Object.assign(GU, {
          id: hU
        });
        if (nU.add(UU, yU), -2 === hU) return null;
        DU && DU(UU);
        let iU = !TU;
        if (yU.type === lU.Element) {
          iU = iU && !yU.needBlock, delete yU.needBlock;
          const jU = XU.shadowRoot(UU);
          jU && Kj(jU) && (yU.isShadowHost = !0)
        }
        if ((yU.type === lU.Document || yU.type === lU.Element) && iU) {
          aU.headWhitespace && yU.type === lU.Element && "head" === yU.tagName && (YU = !1);
          const jU = {
            doc: eU,
            mirror: nU,
            blockClass: FU,
            blockSelector: OU,
            needsMask: rU,
            maskTextClass: pU,
            maskTextSelector: KU,
            skipChild: TU,
            inlineStylesheet: wU,
            maskInputOptions: qU,
            maskTextFn: uU,
            maskInputFn: AU,
            maskAllElementAttributes: JU,
            maskAttributeFn: WU,
            slimDOMOptions: aU,
            dataURLOptions: zU,
            inlineImages: fU,
            recordCanvas: tU,
            canvasMaskingConfigured: HU,
            preserveWhiteSpace: YU,
            onSerialize: DU,
            onIframeLoad: RU,
            iframeLoadTimeout: LU,
            onIframeListenerRegistered: SU,
            onStylesheetLoad: cU,
            stylesheetLoadTimeout: NU,
            keepIframeSrcFn: oU,
            depth: BU + 1,
            maxDepth: ZU
          };
          if (yU.type === lU.Element && "textarea" === yU.tagName && void 0 !== yU.attributes.value);
          else
            for (const eU of Array.from(XU.childNodes(UU))) {
              const UU = ee(eU, jU);
              UU && yU.childNodes.push(UU)
            }
          let EU = null;
          if (Oj(UU) && (EU = XU.shadowRoot(UU)))
            for (const UU of Array.from(XU.childNodes(EU))) {
              const eU = ee(UU, jU);
              eU && (Kj(EU) && (eU.isShadow = !0), yU.childNodes.push(eU))
            }
        }
        const CU = XU.parentNode(UU);
        if (CU && pj(CU) && Kj(CU) && (yU.isShadow = !0), yU.type === lU.Element && "iframe" === yU.tagName) {
          const jU = function(UU, jU, eU) {
            const nU = () => {},
              FU = UU.contentWindow;
            if (!FU) return nU;
            let OU;
            try {
              OU = FU.document.readyState
            } catch (UU) {
              return nU
            }
            const pU = () => jU();
            if ("complete" !== OU) {
              let nU = !1,
                FU = null;
              const OU = () => {
                  nU || (nU = !0, null !== FU && (clearTimeout(FU), FU = null), xj(UU, "load", KU), UU.addEventListener("load", pU), jU())
                },
                KU = () => OU();
              return FU = setTimeout(OU, eU), UU.addEventListener("load", KU), () => {
                null !== FU && (clearTimeout(FU), FU = null), nU ? xj(UU, "load", pU) : (nU = !0, xj(UU, "load", KU))
              }
            }
            const KU = "about:blank";
            let TU;
            try {
              TU = FU.location.href
            } catch (UU) {
              return nU
            }
            if (TU !== KU || UU.src === KU || "" === UU.src) {
              const eU = setTimeout(jU, 0);
              return UU.addEventListener("load", pU), () => {
                clearTimeout(eU), xj(UU, "load", pU)
              }
            }
            return UU.addEventListener("load", pU), () => {
              xj(UU, "load", pU)
            }
          }(UU, (() => {
            const jU = UU.contentDocument;
            if (jU && RU) {
              const eU = ee(jU, {
                doc: jU,
                mirror: nU,
                blockClass: FU,
                blockSelector: OU,
                needsMask: rU,
                maskTextClass: pU,
                maskTextSelector: KU,
                skipChild: !1,
                inlineStylesheet: wU,
                maskInputOptions: qU,
                maskTextFn: uU,
                maskInputFn: AU,
                maskAllElementAttributes: JU,
                maskAttributeFn: WU,
                slimDOMOptions: aU,
                dataURLOptions: zU,
                inlineImages: fU,
                recordCanvas: tU,
                canvasMaskingConfigured: HU,
                preserveWhiteSpace: YU,
                onSerialize: DU,
                onIframeLoad: RU,
                iframeLoadTimeout: LU,
                onIframeListenerRegistered: SU,
                onStylesheetLoad: cU,
                stylesheetLoadTimeout: NU,
                keepIframeSrcFn: oU,
                depth: BU + 1,
                maxDepth: ZU
              });
              eU && RU(UU, eU)
            }
          }), LU);
          null == SU || SU(UU, jU)
        }
        return yU.type === lU.Element && "link" === yU.tagName && sj(yU.attributes.rel) && function(jU, TU, lU) {
          if (vj.has(jU)) return;
          let SU;
          try {
            SU = jU.sheet
          } catch (UU) {
            return
          }
          if (SU) return;
          const XU = new AbortController;
          let EU = !1;
          const IU = () => {
              if (!EU) {
                EU = !0;
                try {
                  (() => {
                    if (cU) {
                      const jU = ee(UU, {
                        doc: eU,
                        mirror: nU,
                        blockClass: FU,
                        blockSelector: OU,
                        needsMask: rU,
                        maskTextClass: pU,
                        maskTextSelector: KU,
                        skipChild: !1,
                        inlineStylesheet: wU,
                        maskInputOptions: qU,
                        maskTextFn: uU,
                        maskInputFn: AU,
                        maskAllElementAttributes: JU,
                        maskAttributeFn: WU,
                        slimDOMOptions: aU,
                        dataURLOptions: zU,
                        inlineImages: fU,
                        recordCanvas: tU,
                        canvasMaskingConfigured: HU,
                        preserveWhiteSpace: YU,
                        onSerialize: DU,
                        onIframeLoad: RU,
                        iframeLoadTimeout: LU,
                        onStylesheetLoad: cU,
                        stylesheetLoadTimeout: NU,
                        keepIframeSrcFn: oU,
                        depth: BU,
                        maxDepth: ZU
                      });
                      jU && cU(UU, jU)
                    }
                  })()
                } finally {
                  vj.delete(jU), XU.abort()
                }
              }
            },
            GU = setTimeout(IU, lU);
          XU.signal.addEventListener("abort", (() => clearTimeout(GU)), {
            once: !0
          }), jU.addEventListener("load", IU, {
            signal: XU.signal,
            once: !0
          }), vj.set(jU, XU)
        }(UU, 0, NU), yU
      }

      function ne(UU) {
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
      var Fe = class UU {
        constructor() {
          Fj(this, "parentElement", null), Fj(this, "parentNode", null), Fj(this, "ownerDocument", void 0), Fj(this, "firstChild", null), Fj(this, "lastChild", null), Fj(this, "previousSibling", null), Fj(this, "nextSibling", null), Fj(this, "ELEMENT_NODE", 1), Fj(this, "TEXT_NODE", 3), Fj(this, "nodeType", void 0), Fj(this, "nodeName", void 0), Fj(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const UU = [];
          let jU = this.firstChild;
          for (; jU;) UU.push(jU), jU = jU.nextSibling;
          return UU
        }
        contains(jU) {
          if (!(jU instanceof UU)) return !1;
          if (jU.ownerDocument !== this.ownerDocument) return !1;
          if (jU === this) return !0;
          for (; jU.parentNode;) {
            if (jU.parentNode === this) return !0;
            jU = jU.parentNode
          }
          return !1
        }
        appendChild(UU) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(UU, jU) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(UU) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function Oe(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const nU = {
          capture: !0,
          passive: !0
        };
        return eU.addEventListener(UU, jU, nU), () => pe(eU, UU, jU, nU)
      }

      function pe(UU, jU, eU, nU) {
        Ke((() => {
          const FU = UU.removeEventListener;
          "function" == typeof FU && (void 0 !== nU ? FU.call(UU, jU, eU, nU) : FU.call(UU, jU, eU))
        }))
      }

      function Ke(UU) {
        try {
          UU()
        } catch (UU) {
          if (!(UU instanceof DOMException && "SecurityError" === UU.name)) throw UU
        }
      }

      function Te(UU) {
        UU.forEach((UU => {
          if ("function" == typeof UU) try {
            UU()
          } catch (UU) {}
        }))
      }
      var we = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        qe = {
          map: {},
          getId: () => (console.warn(we), -1),
          sG: () => (console.warn(we), null),
          removeNodeFromMap() {
            console.warn(we)
          },
          has: () => (console.warn(we), !1),
          reset() {
            console.warn(we)
          }
        };

      function ue(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          nU = null,
          FU = 0;
        return function() {
          for (var OU = arguments.length, pU = new Array(OU), KU = 0; KU < OU; KU++) pU[KU] = arguments[KU];
          const TU = Date.now();
          FU || !1 !== eU.leading || (FU = TU);
          const wU = jU - (TU - FU),
            qU = this;
          0 >= wU || wU > jU ? (nU && (clearTimeout(nU), nU = null), FU = TU, UU.apply(qU, pU)) : nU || !1 === eU.trailing || (nU = setTimeout((() => {
            FU = !1 === eU.leading ? 0 : Date.now(), nU = null, UU.apply(qU, pU)
          }), wU))
        }
      }

      function Ae(UU, jU, eU, nU) {
        let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const OU = FU.Object.getOwnPropertyDescriptor(UU, jU),
          pU = () => Ae(UU, jU, OU || {}, !0);
        if (nU) return FU.Object.defineProperty(UU, jU, eU), pU;
        const KU = function(UU) {
          let jU = "function" == typeof UU.setTimeout ? UU.setTimeout : void 0;
          try {
            var eU, nU;
            const FU = null === (eU = UU.Zone) || void 0 === eU || null === (nU = eU.__symbol__) || void 0 === nU ? void 0 : nU.call(eU, "setTimeout"),
              OU = FU ? UU[FU] : void 0;
            "function" == typeof OU && (jU = OU)
          } catch (UU) {}
          if (!jU) return () => {};
          const FU = jU;
          return jU => {
            try {
              FU.call(UU, jU, 0)
            } catch (UU) {}
          }
        }(FU);
        return FU.Object.defineProperty(UU, jU, {
          set(UU) {
            if (KU((() => {
                try {
                  eU.set.call(this, UU)
                } catch (UU) {}
              })), OU && OU.set) {
              if (OU.get) try {
                OU.get.call(this)
              } catch (UU) {
                return
              }
              OU.set.call(this, UU)
            }
          }
        }), pU
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (qe = new Proxy(qe, {
        get: (UU, jU, eU) => ("map" === jU && console.warn(we), Reflect.get(UU, jU, eU))
      }));
      var le = Date.now;

      function Je(UU) {
        var jU, eU, nU, FU;
        const OU = UU.document;
        return {
          left: OU.scrollingElement ? OU.scrollingElement.scrollLeft : void 0 !== UU.pageXOffset ? UU.pageXOffset : OU.documentElement.scrollLeft || (null == OU ? void 0 : OU.body) && (null === (jU = XU.parentElement(OU.body)) || void 0 === jU ? void 0 : jU.scrollLeft) || (null == OU || null === (eU = OU.body) || void 0 === eU ? void 0 : eU.scrollLeft) || 0,
          top: OU.scrollingElement ? OU.scrollingElement.scrollTop : void 0 !== UU.pageYOffset ? UU.pageYOffset : (null == OU ? void 0 : OU.documentElement.scrollTop) || (null == OU ? void 0 : OU.body) && (null === (nU = XU.parentElement(OU.body)) || void 0 === nU ? void 0 : nU.scrollTop) || (null == OU || null === (FU = OU.body) || void 0 === FU ? void 0 : FU.scrollTop) || 0
        }
      }

      function We() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function ae() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function ze(UU) {
        return UU ? UU.nodeType === UU.ELEMENT_NODE ? UU : XU.parentElement(UU) : null
      }

      function fe(UU, jU, eU, nU) {
        if (!UU) return !1;
        const FU = ze(UU);
        if (!FU) return !1;
        try {
          if ("string" == typeof jU) {
            if (FU.classList.contains(jU)) return !0;
            if (nU && null !== FU.closest("." + jU)) return !0
          } else if (bj(FU, jU, nU)) return !0
        } catch (UU) {}
        if (eU) {
          if (FU.matches(eU)) return !0;
          if (nU && null !== FU.closest(eU)) return !0
        }
        return !1
      }

      function te(UU, jU, eU) {
        return !("TITLE" !== UU.tagName || !eU.headTitleMutations) || -2 === jU.getId(UU)
      }

      function He(UU, jU) {
        if (pj(UU)) return !1;
        const eU = jU.getId(UU);
        if (!jU.has(eU)) return !0;
        const nU = XU.parentNode(UU);
        return (!nU || nU.nodeType !== UU.DOCUMENT_NODE) && (!nU || He(nU, jU))
      }

      function De(UU) {
        return Boolean(UU.changedTouches)
      }

      function Re(UU, jU) {
        return Boolean("IFRAME" === UU.nodeName && jU.getMeta(UU))
      }

      function Le(UU, jU) {
        return Boolean("LINK" === UU.nodeName && UU.nodeType === UU.ELEMENT_NODE && UU.getAttribute && "stylesheet" === UU.getAttribute("rel") && jU.getMeta(UU))
      }

      function Se(UU) {
        return !!UU && (UU instanceof Fe && "shadowRoot" in UU ? Boolean(UU.shadowRoot) : Boolean(XU.shadowRoot(UU)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (le = () => (new Date).getTime());
      var ce = class {
        constructor() {
          Fj(this, "id", 1), Fj(this, "styleIDMap", new WeakMap), Fj(this, "idStyleMap", new Map)
        }
        getId(UU) {
          var jU;
          return null !== (jU = this.styleIDMap.get(UU)) && void 0 !== jU ? jU : -1
        }
        has(UU) {
          return this.styleIDMap.has(UU)
        }
        add(UU, jU) {
          if (this.has(UU)) return this.getId(UU);
          let eU;
          return eU = void 0 === jU ? this.id++ : jU, this.styleIDMap.set(UU, eU), this.idStyleMap.set(eU, UU), eU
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

      function Ne(UU) {
        var jU;
        let eU = null;
        return "getRootNode" in UU && (null === (jU = XU.getRootNode(UU)) || void 0 === jU ? void 0 : jU.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && XU.host(XU.getRootNode(UU)) && (eU = XU.host(XU.getRootNode(UU))), eU
      }

      function Xe(UU) {
        const jU = UU.ownerDocument;
        if (!jU) return !1;
        if (XU.contains(jU, UU)) return !0;
        const eU = XU.isConnected(UU);
        return "boolean" == typeof eU ? eU : function(UU) {
          const jU = UU.ownerDocument;
          if (!jU) return !1;
          const eU = function(UU) {
            let jU, eU = UU;
            for (; jU = Ne(eU);) eU = jU;
            return eU
          }(UU);
          return XU.contains(jU, eU)
        }(UU)
      }

      function oe(UU) {
        return "__ln" in UU
      }
      var Ee, Be = class {
          constructor() {
            Fj(this, "length", 0), Fj(this, "head", null), Fj(this, "tail", null)
          }
          get(UU) {
            if (UU >= this.length) throw new Error("Position outside of list range");
            let jU = this.head;
            for (let eU = 0; UU > eU; eU++) jU = (null == jU ? void 0 : jU.next) || null;
            return jU
          }
          addNode(UU) {
            const jU = {
              value: UU,
              previous: null,
              next: null
            };
            if (UU.__ln = jU, UU.previousSibling && oe(UU.previousSibling)) {
              const eU = UU.previousSibling.__ln.next;
              jU.next = eU, jU.previous = UU.previousSibling.__ln, UU.previousSibling.__ln.next = jU, eU && (eU.previous = jU)
            } else if (UU.nextSibling && oe(UU.nextSibling) && UU.nextSibling.__ln.previous) {
              const eU = UU.nextSibling.__ln.previous;
              jU.previous = eU, jU.next = UU.nextSibling.__ln, UU.nextSibling.__ln.previous = jU, eU && (eU.next = jU)
            } else this.head && (this.head.previous = jU), jU.next = this.head, this.head = jU;
            null === jU.next && (this.tail = jU), this.length++
          }
          removeNode(UU) {
            const jU = UU.__ln;
            this.head && (jU.previous ? (jU.previous.next = jU.next, jU.next ? jU.next.previous = jU.previous : this.tail = jU.previous) : (this.head = jU.next, this.head ? this.head.previous = null : this.tail = null), UU.__ln && delete UU.__ln, this.length--)
          }
        },
        Ze = (UU, jU) => `${UU}@${jU}`,
        re = class {
          constructor() {
            Fj(this, "frozen", !1), Fj(this, "locked", !1), Fj(this, "texts", []), Fj(this, "attributes", []), Fj(this, "attributeMap", new WeakMap), Fj(this, "generatedAttributes", new WeakMap), Fj(this, "removes", []), Fj(this, "mapRemoves", new Set), Fj(this, "movedMap", {}), Fj(this, "addedSet", new Set), Fj(this, "movedSet", new Set), Fj(this, "droppedSet", new Set), Fj(this, "removesSubTreeCache", new Set), Fj(this, "mutationCb", void 0), Fj(this, "blockClass", void 0), Fj(this, "blockSelector", void 0), Fj(this, "maskTextClass", void 0), Fj(this, "maskTextSelector", void 0), Fj(this, "inlineStylesheet", void 0), Fj(this, "maskInputOptions", void 0), Fj(this, "maskTextFn", void 0), Fj(this, "maskInputFn", void 0), Fj(this, "maskAllElementAttributes", void 0), Fj(this, "maskAttributeFn", void 0), Fj(this, "keepIframeSrcFn", void 0), Fj(this, "recordCanvas", void 0), Fj(this, "canvasMaskingConfigured", void 0), Fj(this, "inlineImages", void 0), Fj(this, "slimDOMOptions", void 0), Fj(this, "dataURLOptions", void 0), Fj(this, "doc", void 0), Fj(this, "mirror", void 0), Fj(this, "iframeManager", void 0), Fj(this, "stylesheetManager", void 0), Fj(this, "shadowDomManager", void 0), Fj(this, "canvasManager", void 0), Fj(this, "processedNodeManager", void 0), Fj(this, "unattachedDoc", void 0), Fj(this, "canvasManagerReleased", !1), Fj(this, "processMutations", (UU => {
              UU.forEach(this.processMutation), this.emit()
            })), Fj(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const UU = oU(),
                jU = rU();
              try {
                this.processBufferedMutations()
              } finally {
                eU = oU() - UU, nU = jU, IU > 0 || YU(eU, null != nU ? nU : EU) || eU > mU.slowestBatchMs && (mU.slowestBatchMs = eU)
              }
              var eU, nU
            })), Fj(this, "processBufferedMutations", (() => {
              const UU = [],
                jU = new Set,
                eU = new Be,
                nU = UU => {
                  let jU = UU,
                    eU = -2;
                  for (; - 2 === eU;) jU = jU && jU.nextSibling, eU = jU && this.mirror.getId(jU);
                  return eU
                };
              let FU;
              const OU = OU => {
                var pU;
                const KU = XU.parentNode(OU);
                if (!KU || !Xe(OU) || "TEXTAREA" === KU.tagName) return;
                if (this.isBlockedAtEmission(KU)) return;
                const TU = pj(KU) ? this.mirror.getId(Ne(OU)) : this.mirror.getId(KU),
                  wU = nU(OU);
                if (-1 === TU || -1 === wU) return eU.addNode(OU);
                null !== (pU = FU) && void 0 !== pU || (FU = {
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
                    Re(UU, this.mirror) && this.iframeManager.addIframe(UU), Le(UU, this.mirror) && this.stylesheetManager.trackLinkElement(UU), Se(UU) && !fe(UU, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(XU.shadowRoot(UU), this.doc)
                  },
                  onIframeLoad: (UU, jU) => {
                    this.iframeManager.attachIframe(UU, jU), this.shadowDomManager.observeAttachShadow(UU)
                  },
                  onIframeListenerRegistered: (UU, jU) => {
                    this.iframeManager.registerLoadListenerDisposer(UU, jU)
                  },
                  onStylesheetLoad: (UU, jU) => {
                    this.stylesheetManager.attachLinkElement(UU, jU)
                  }
                });
                const qU = ee(OU, FU);
                qU && (UU.push({
                  parentId: TU,
                  nextId: wU,
                  node: qU
                }), jU.add(qU.id))
              };
              for (const TU of this.mapRemoves) this.mapRemoves.delete(TU), this.mirror.removeNodeFromMap(TU);
              for (const TU of this.movedSet) Ie(this.removesSubTreeCache, TU) && !this.movedSet.has(XU.parentNode(TU)) || OU(TU);
              for (const TU of this.addedSet) Ge(this.droppedSet, TU) || Ie(this.removesSubTreeCache, TU) ? Ge(this.movedSet, TU) ? OU(TU) : this.droppedSet.add(TU) : OU(TU);
              let pU = null;
              for (; eU.length;) {
                let UU = null;
                if (pU) {
                  const jU = this.mirror.getId(XU.parentNode(pU.value)),
                    eU = nU(pU.value); - 1 !== jU && -1 !== eU && (UU = pU)
                }
                if (!UU) {
                  let jU = eU.tail;
                  for (; jU;) {
                    const eU = jU;
                    if (jU = jU.previous, eU) {
                      const jU = this.mirror.getId(XU.parentNode(eU.value));
                      if (-1 === nU(eU.value)) continue;
                      if (-1 !== jU) {
                        UU = eU;
                        break
                      } {
                        const jU = XU.parentNode(eU.value);
                        if (jU && jU.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const nU = XU.host(jU);
                          if (-1 !== this.mirror.getId(nU)) {
                            UU = eU;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!UU) {
                  for (; eU.head;) eU.removeNode(eU.head.value);
                  break
                }
                pU = UU.previous, eU.removeNode(UU.value), OU(UU.value)
              }
              const KU = {
                texts: this.texts.filter((UU => !this.isBlockedAtEmission(UU.node))).map((UU => {
                  const jU = UU.node,
                    eU = XU.parentNode(jU);
                  return eU && "TEXTAREA" === eU.tagName && this.genTextAreaValueMutation(eU), {
                    id: this.mirror.getId(jU),
                    value: UU.value
                  }
                })).filter((UU => !jU.has(UU.id))).filter((UU => this.mirror.has(UU.id))),
                attributes: this.attributes.filter((UU => !this.isBlockedAtEmission(UU.node))).map((UU => {
                  const {
                    attributes: jU
                  } = UU;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof jU.style) {
                    const eU = JSON.stringify(UU.styleDiff),
                      nU = JSON.stringify(UU._unchangedStyles);
                    jU.style.length > eU.length && (eU + nU).split("var(").length === jU.style.split("var(").length && (jU.style = UU.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [nU, FU] of Object.entries(jU))
                      if ("string" == typeof FU || null === FU) {
                        var eU;
                        jU[nU] = Rj({
                          element: UU.node,
                          name: nU,
                          value: FU,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (eU = this.generatedAttributes.get(UU.node)) || void 0 === eU ? void 0 : eU.has(nU)
                        })
                      } return {
                    id: this.mirror.getId(UU.node),
                    attributes: jU
                  }
                })).filter((UU => !jU.has(UU.id))).filter((UU => this.mirror.has(UU.id))),
                removes: this.removes,
                adds: UU
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (KU.texts.length || KU.attributes.length || KU.removes.length || KU.adds.length) && this.mutationCb(KU)
            })), Fj(this, "bufferBelongsToIframe", (UU => this.doc === UU.contentDocument)), Fj(this, "genTextAreaValueMutation", (UU => {
              let jU = this.attributeMap.get(UU);
              jU || (jU = {
                node: UU,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(jU), this.attributeMap.set(UU, jU));
              const eU = Array.from(XU.childNodes(UU), (UU => XU.textContent(UU) || "")).join("");
              jU.attributes.value = tj({
                element: UU,
                maskInputOptions: this.maskInputOptions,
                tagName: UU.tagName,
                type: Sj(UU),
                value: eU,
                maskInputFn: this.maskInputFn
              })
            })), Fj(this, "processMutation", (UU => {
              if (!te(UU.target, this.mirror, this.slimDOMOptions)) switch (UU.type) {
                case "characterData": {
                  const jU = XU.textContent(UU.target);
                  fe(UU.target, this.blockClass, this.blockSelector, !1) || jU === UU.oldValue || this.texts.push({
                    value: Mj(UU.target, this.maskTextClass, this.maskTextSelector, !0) && jU ? this.maskTextFn ? this.maskTextFn(jU, ze(UU.target)) : jU.replace(/[\S]/g, "*") : jU,
                    node: UU.target
                  });
                  break
                }
                case "attributes": {
                  var jU;
                  const nU = UU.target,
                    FU = Hj(nU.tagName),
                    OU = UU.attributeName,
                    pU = null !== (jU = UU.attributeNamespace) && void 0 !== jU ? jU : null;
                  let KU = function(UU, jU, eU) {
                      if (!eU) return jU;
                      const nU = UU.getAttributeNodeNS(eU, jU);
                      if (nU) return nU.name;
                      if ("http://www.w3.org/1999/xlink" === eU) return `xlink:${jU}`;
                      if ("http://www.w3.org/XML/1998/namespace" === eU) return `xml:${jU}`;
                      if ("http://www.w3.org/2000/xmlns/" === eU) return "xmlns" === jU ? jU : `xmlns:${jU}`;
                      const FU = UU.lookupPrefix(eU);
                      return FU ? `${FU}:${jU}` : jU
                    }(nU, OU, pU),
                    TU = pU ? nU.getAttributeNS(pU, OU) : UU.target.getAttribute(OU);
                  if ("value" === KU) {
                    const UU = nU,
                      jU = Sj(UU);
                    TU = tj({
                      element: UU,
                      maskInputOptions: this.maskInputOptions,
                      tagName: nU.tagName,
                      type: jU,
                      value: TU,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (fe(UU.target, this.blockClass, this.blockSelector, !1) || TU === UU.oldValue) return;
                  let wU = this.attributeMap.get(UU.target);
                  const qU = "iframe" === FU && "src" === KU;
                  if (qU && !this.keepIframeSrcFn(TU) && nU.contentDocument) return;
                  if ("type" === KU && "input" === FU && "password" === (UU.oldValue || "").toLowerCase() && nU.setAttribute("data-rr-is-password", "true"), !kj(FU, KU)) {
                    var eU;
                    wU || (wU = {
                      node: UU.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(wU), this.attributeMap.set(UU.target, wU));
                    const jU = mj(this.doc, FU, Hj(KU), TU, nU, this.dataURLOptions);
                    if (qU && !this.keepIframeSrcFn(TU) && (KU = "rr_src"), wU.attributes[KU] = jU, null === (eU = this.generatedAttributes.get(UU.target)) || void 0 === eU || eU.delete(KU), "style" === KU) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (UU) {
                        this.unattachedDoc = this.doc
                      }
                      const jU = this.unattachedDoc.createElement("span"),
                        eU = nU.style;
                      UU.oldValue && (jU.style.cssText = UU.oldValue);
                      for (const UU of Array.from(eU)) {
                        const nU = eU.getPropertyValue(UU),
                          FU = eU.getPropertyPriority(UU);
                        nU !== jU.style.getPropertyValue(UU) || FU !== jU.style.getPropertyPriority(UU) ? wU.styleDiff[UU] = "" === FU ? nU : [nU, FU] : wU._unchangedStyles[UU] = [nU, FU]
                      }
                      for (const UU of Array.from(jU.style)) "" === eU.getPropertyValue(UU) && (wU.styleDiff[UU] = !1)
                    } else if ("open" === KU && "dialog" === FU) {
                      wU.attributes.rr_open_mode = nU.matches("dialog:modal") ? "modal" : "non-modal";
                      let jU = this.generatedAttributes.get(UU.target);
                      jU || (jU = new Set, this.generatedAttributes.set(UU.target, jU)), jU.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (fe(UU.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === UU.target.tagName) return void this.genTextAreaValueMutation(UU.target);
                  UU.addedNodes.forEach((jU => this.genAdds(jU, UU.target))), UU.removedNodes.forEach((jU => {
                    const eU = this.mirror.getId(jU),
                      nU = pj(UU.target) ? this.mirror.getId(XU.host(UU.target)) : this.mirror.getId(UU.target);
                    fe(UU.target, this.blockClass, this.blockSelector, !1) || te(jU, this.mirror, this.slimDOMOptions) || ! function(UU, jU) {
                      return -1 !== jU.getId(UU)
                    }(jU, this.mirror) || (this.addedSet.has(jU) ? (Ye(this.addedSet, jU), this.droppedSet.add(jU)) : this.addedSet.has(UU.target) && -1 === eU || He(UU.target, this.mirror) || (this.movedSet.has(jU) && this.movedMap[Ze(eU, nU)] ? Ye(this.movedSet, jU) : (this.removes.push({
                      parentId: nU,
                      id: eU,
                      isShadow: !(!pj(UU.target) || !Kj(UU.target)) || void 0
                    }), function(UU, jU) {
                      const eU = [UU];
                      for (; eU.length;) {
                        const UU = eU.pop();
                        jU.has(UU) || (jU.add(UU), XU.childNodes(UU).forEach((UU => eU.push(UU))))
                      }
                    }(jU, this.removesSubTreeCache))), this.mapRemoves.add(jU))
                  }))
              }
            })), Fj(this, "genAdds", ((UU, jU) => {
              if (!this.processedNodeManager.inOtherBuffer(UU, this)) {
                if (this.addedSet.has(UU)) return this.addedSet.delete(UU), void this.addedSet.add(UU);
                if (!this.movedSet.has(UU)) {
                  if (this.mirror.hasNode(UU)) {
                    if (te(UU, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(UU);
                    let eU = null;
                    jU && this.mirror.hasNode(jU) && (eU = this.mirror.getId(jU)), eU && -1 !== eU && (this.movedMap[Ze(this.mirror.getId(UU), eU)] = !0)
                  } else this.addedSet.add(UU), this.droppedSet.delete(UU);
                  if (!fe(UU, this.blockClass, this.blockSelector, !1)) {
                    if (UU.nodeType === UU.TEXT_NODE) return;
                    const jU = XU.childNodes(UU);
                    for (let UU = 0, eU = jU.length; eU > UU; UU++) {
                      const eU = jU[UU];
                      eU && this.genAdds(eU)
                    }
                    if (Se(UU)) {
                      const jU = XU.childNodes(XU.shadowRoot(UU));
                      for (let eU = 0, nU = jU.length; nU > eU; eU++) {
                        const nU = jU[eU];
                        nU && (this.processedNodeManager.add(nU, this), this.genAdds(nU, UU))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(UU) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((jU => {
              this[jU] = UU[jU]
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
            const jU = this.blockClass,
              eU = jU && "string" != typeof jU && (jU.global || jU.sticky) ? new RegExp(jU) : null;
            for (; UU;) {
              if (eU && (eU.lastIndex = 0), fe(UU, eU || jU, this.blockSelector, !0)) return !0;
              const nU = "getRootNode" in UU ? XU.getRootNode(UU) : null;
              UU = (null == nU ? void 0 : nU.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? XU.host(nU) : null
            }
            return !1
          }
        };

      function Ye(UU, jU) {
        const eU = [jU];
        for (; eU.length;) {
          const jU = eU.pop();
          if (UU.delete(jU), jU.nodeType === jU.TEXT_NODE) continue;
          const nU = XU.childNodes(jU);
          for (let UU = 0, FU = nU.length; FU > UU; UU++) {
            const jU = nU[UU];
            jU && eU.push(jU)
          }
        }
      }

      function Ie(UU, jU, eU) {
        return 0 !== UU.size && function(UU, jU) {
          const eU = XU.parentNode(jU);
          return !!eU && UU.has(eU)
        }(UU, jU)
      }

      function Ge(UU, jU) {
        if (0 === UU.size) return !1;
        let eU = XU.parentNode(jU);
        for (; eU;) {
          if (UU.has(eU)) return !0;
          eU = XU.parentNode(eU)
        }
        return !1
      }
      var he = function(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return Ee ? function() {
            try {
              return UU(...arguments)
            } catch (UU) {
              if (Ee && !0 === Ee(UU, jU)) return;
              throw UU
            }
          } : UU
        },
        Ve = [];

      function ye(UU) {
        try {
          if ("composedPath" in UU) {
            const jU = UU.composedPath();
            if (jU.length) return jU[0]
          } else if ("path" in UU && UU.path.length) return UU.path[0]
        } catch (UU) {}
        return UU && UU.target
      }

      function ie(UU, jU) {
        const eU = new re;
        let nU;
        eU.init(UU);
        try {
          nU = new(cU())(he(eU.processMutations.bind(eU)));
          const FU = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return UU.attributeFilter && UU.attributeFilter.length > 0 && (FU.attributeFilter = UU.attributeFilter), nU.observe(jU, FU), Ve.push(eU), {
            observer: nU,
            buffer: eU
          }
        } catch (UU) {
          try {
            null == nU || nU.disconnect(), eU.destroy(), eU.reset()
          } catch (UU) {}
          throw UU
        }
      }

      function ge(UU) {
        let {
          scrollCb: jU,
          doc: eU,
          mirror: nU,
          blockClass: FU,
          blockSelector: OU,
          sampling: pU
        } = UU;
        const KU = new Map,
          TU = UU => {
            const pU = ye(UU);
            if (!pU || fe(pU, FU, OU, !0)) return;
            const TU = nU.getId(pU);
            let wU, qU;
            if (pU === eU && eU.defaultView) {
              const UU = Je(eU.defaultView);
              wU = UU.left, qU = UU.top
            } else wU = pU.scrollLeft, qU = pU.scrollTop;
            const uU = `${wU},${qU}`;
            KU.get(TU) !== uU && (KU.set(TU, uU), jU({
              id: TU,
              x: wU,
              y: qU
            }))
          },
          wU = [Oe("scroll", he(ue(he((UU => TU(UU))), pU.scroll || 100)), eU)];
        return "onscrollend" in eU && wU.push(Oe("scrollend", he(TU), eU)), () => wU.forEach((UU => UU()))
      }

      function Qe(UU, jU) {
        for (let eU = Ve.length - 1; eU >= 0; eU--) {
          const nU = Ve[eU];
          if (!nU) continue;
          let FU = nU.bufferBelongsToIframe(UU);
          !FU && jU && jU.has(nU.bufferDoc()) && (FU = !0), FU && (nU.reset(), Ve.splice(eU, 1))
        }
      }
      var Ce = ["INPUT", "TEXTAREA", "SELECT"],
        me = new WeakMap;

      function ke(UU) {
        return function UU(jU, eU) {
          if (ve("CSSGroupingRule") && jU.parentRule instanceof CSSGroupingRule || ve("CSSMediaRule") && jU.parentRule instanceof CSSMediaRule || ve("CSSSupportsRule") && jU.parentRule instanceof CSSSupportsRule || ve("CSSConditionRule") && jU.parentRule instanceof CSSConditionRule) {
            const nU = Array.from(jU.parentRule.cssRules).indexOf(jU);
            return eU.unshift(nU), UU(jU.parentRule, eU)
          }
          if (jU.parentStyleSheet) {
            const UU = Array.from(jU.parentStyleSheet.cssRules).indexOf(jU);
            eU.unshift(UU)
          }
          return eU
        }(UU, [])
      }

      function se(UU, jU, eU) {
        let nU, FU;
        return UU ? (UU.ownerNode ? nU = jU.getId(UU.ownerNode) : FU = eU.getId(UU), {
          styleId: FU,
          id: nU
        }) : {}
      }

      function be(UU, jU) {
        let {
          mirror: eU,
          stylesheetManager: nU
        } = UU;
        var FU, OU;
        let pU = null;
        pU = eU.getId("#document" === jU.nodeName ? jU : XU.host(jU));
        const KU = "#document" === jU.nodeName ? null === (FU = jU.defaultView) || void 0 === FU ? void 0 : FU.Document : null === (OU = jU.ownerDocument) || void 0 === OU || null === (OU = OU.defaultView) || void 0 === OU ? void 0 : OU.ShadowRoot,
          TU = (null == KU ? void 0 : KU.prototype) ? Object.getOwnPropertyDescriptor(null == KU ? void 0 : KU.prototype, "adoptedStyleSheets") : void 0;
        return null !== pU && -1 !== pU && KU && TU ? (Object.defineProperty(jU, "adoptedStyleSheets", {
          configurable: TU.configurable,
          enumerable: TU.enumerable,
          get() {
            var UU;
            return null === (UU = TU.get) || void 0 === UU ? void 0 : UU.call(this)
          },
          set(UU) {
            let jU;
            try {
              var eU;
              jU = null === (eU = TU.set) || void 0 === eU ? void 0 : eU.call(this, UU)
            } catch (UU) {
              if (UU && "object" == typeof UU && "NotAllowedError" === UU.name) return;
              throw UU
            }
            if (null !== pU && -1 !== pU) try {
              nU.adoptStyleSheets(UU, pU)
            } catch (UU) {}
            return jU
          }
        }), he((() => {
          Object.defineProperty(jU, "adoptedStyleSheets", {
            configurable: TU.configurable,
            enumerable: TU.enumerable,
            get: TU.get,
            set: TU.set
          })
        }))) : () => {}
      }
      var Me = new Set;

      function xe(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const eU = UU.doc.defaultView;
        if (!eU) return () => {};
        let FU, OU;
        ! function(UU, jU) {
          const {
            mutationCb: eU,
            mousemoveCb: nU,
            mouseInteractionCb: FU,
            scrollCb: OU,
            viewportResizeCb: pU,
            inputCb: KU,
            mediaInteractionCb: TU,
            styleSheetRuleCb: wU,
            styleDeclarationCb: qU,
            canvasMutationCb: uU,
            fontCb: AU,
            selectionCb: lU,
            customElementCb: JU
          } = UU;
          UU.mutationCb = function() {
            jU.mutation && jU.mutation(...arguments), eU(...arguments)
          }, UU.mousemoveCb = function() {
            jU.mousemove && jU.mousemove(...arguments), nU(...arguments)
          }, UU.mouseInteractionCb = function() {
            jU.mouseInteraction && jU.mouseInteraction(...arguments), FU(...arguments)
          }, UU.scrollCb = function() {
            jU.scroll && jU.scroll(...arguments), OU(...arguments)
          }, UU.viewportResizeCb = function() {
            jU.viewportResize && jU.viewportResize(...arguments), pU(...arguments)
          }, UU.inputCb = function() {
            jU.input && jU.input(...arguments), KU(...arguments)
          }, UU.mediaInteractionCb = function() {
            jU.mediaInteaction && jU.mediaInteaction(...arguments), TU(...arguments)
          }, UU.styleSheetRuleCb = function() {
            jU.styleSheetRule && jU.styleSheetRule(...arguments), wU(...arguments)
          }, UU.styleDeclarationCb = function() {
            jU.styleDeclaration && jU.styleDeclaration(...arguments), qU(...arguments)
          }, UU.canvasMutationCb = function() {
            jU.canvasMutation && jU.canvasMutation(...arguments), uU(...arguments)
          }, UU.fontCb = function() {
            jU.font && jU.font(...arguments), AU(...arguments)
          }, UU.selectionCb = function() {
            jU.selection && jU.selection(...arguments), lU(...arguments)
          }, UU.customElementCb = function() {
            jU.customElement && jU.customElement(...arguments), JU(...arguments)
          }
        }(UU, jU);
        const pU = [],
          KU = he((() => {
            try {
              if (OU) try {
                OU.destroy(), OU.reset()
              } finally {
                const UU = Ve.indexOf(OU); - 1 !== UU && Ve.splice(UU, 1)
              }
              UU.shadowDomManager.resetForDoc(UU.doc), null == FU || FU.disconnect()
            } finally {
              Te(pU)
            }
          })),
          uU = (UU, jU) => {
            const eU = he((() => {
              try {
                return jU()
              } catch (jU) {
                throw Me.add(UU), jU
              }
            }))();
            "function" == typeof eU && pU.push(eU)
          };
        try {
          if (UU.recordDOM && uU("mutation", (() => {
              const jU = ie(UU, UU.doc);
              FU = jU.observer, OU = jU.buffer
            })), uU("move", (() => function(UU) {
              let {
                mousemoveCb: jU,
                sampling: eU,
                doc: nU,
                mirror: FU
              } = UU;
              if (!1 === eU.mousemove) return () => {};
              const OU = "number" == typeof eU.mousemove ? eU.mousemove : 50,
                pU = "number" == typeof eU.mousemoveCallback ? eU.mousemoveCallback : 500;
              let KU, wU = [];
              const qU = ue(he((UU => {
                  const eU = Date.now() - KU;
                  jU(wU.map((UU => (UU.timeOffset -= eU, UU))), UU), wU = [], KU = null
                })), pU),
                uU = he(ue(he((UU => {
                  const jU = ye(UU),
                    {
                      clientX: eU,
                      clientY: nU
                    } = De(UU) ? UU.changedTouches[0] : UU;
                  KU || (KU = le()), wU.push({
                    x: eU,
                    y: nU,
                    id: FU.getId(jU),
                    timeOffset: le() - KU
                  }), qU("undefined" != typeof DragEvent && UU instanceof DragEvent ? TU.Drag : UU instanceof MouseEvent ? TU.MouseMove : TU.TouchMove)
                })), OU, {
                  trailing: !1
                })),
                AU = [Oe("mousemove", uU, nU), Oe("touchmove", uU, nU), Oe("drag", uU, nU)];
              return he((() => {
                AU.forEach((UU => UU()))
              }))
            }(UU))), uU("mouseInteraction", (() => function(UU) {
              let {
                mouseInteractionCb: jU,
                doc: eU,
                mirror: FU,
                blockClass: OU,
                blockSelector: pU,
                sampling: KU
              } = UU;
              if (!1 === KU.mouseInteraction) return () => {};
              const TU = !0 === KU.mouseInteraction || void 0 === KU.mouseInteraction ? {} : KU.mouseInteraction,
                uU = [];
              let AU = null;
              return Object.keys(wU).filter((UU => Number.isNaN(Number(UU)) && !UU.endsWith("_Departed") && !1 !== TU[UU])).forEach((UU => {
                let KU = Hj(UU);
                const TU = (UU => eU => {
                  const KU = ye(eU);
                  if (fe(KU, OU, pU, !0)) return;
                  let TU = null,
                    uU = UU;
                  if ("pointerType" in eU) {
                    switch (eU.pointerType) {
                      case "mouse":
                        TU = qU.Mouse;
                        break;
                      case "touch":
                        TU = qU.Touch;
                        break;
                      case "pen":
                        TU = qU.Pen
                    }
                    TU === qU.Touch && (wU[UU] === wU.MouseDown ? uU = "TouchStart" : wU[UU] === wU.MouseUp && (uU = "TouchEnd"))
                  } else De(eU) && (TU = qU.Touch);
                  null !== TU ? (AU = TU, (uU.startsWith("Touch") && TU === qU.Touch || uU.startsWith("Mouse") && TU === qU.Mouse) && (TU = null)) : wU[UU] === wU.Click && (TU = AU, AU = null);
                  const lU = De(eU) ? eU.changedTouches[0] : eU;
                  if (!lU) return;
                  const JU = FU.getId(KU),
                    {
                      clientX: WU,
                      clientY: aU
                    } = lU;
                  he(jU)(nU({
                    type: wU[uU],
                    id: JU,
                    x: WU,
                    y: aU
                  }, null !== TU && {
                    pointerType: TU
                  }))
                })(UU);
                if (window.PointerEvent) switch (wU[UU]) {
                  case wU.MouseDown:
                  case wU.MouseUp:
                    KU = KU.replace("mouse", "pointer");
                    break;
                  case wU.TouchStart:
                  case wU.TouchEnd:
                    return
                }
                uU.push(Oe(KU, TU, eU))
              })), he((() => {
                uU.forEach((UU => UU()))
              }))
            }(UU))), uU("scroll", (() => ge(UU))), uU("viewportResize", (() => function(UU, jU) {
              let {
                viewportResizeCb: eU
              } = UU, {
                win: nU
              } = jU, FU = -1, OU = -1;
              return Oe("resize", he(ue(he((() => {
                const UU = We(),
                  jU = ae();
                FU === UU && OU === jU || (eU({
                  width: Number(jU),
                  height: Number(UU)
                }), FU = UU, OU = jU)
              })), 200)), nU)
            }(UU, {
              win: eU
            }))), uU("input", (() => function(UU) {
              let {
                inputCb: jU,
                doc: eU,
                mirror: FU,
                blockClass: OU,
                blockSelector: pU,
                ignoreClass: KU,
                ignoreSelector: TU,
                maskInputOptions: wU,
                maskInputFn: qU,
                sampling: uU,
                userTriggeredOnInput: AU
              } = UU;

              function lU(UU) {
                let jU = ye(UU);
                const nU = UU.isTrusted,
                  FU = eU.defaultView;
                if (jU && FU && !(jU instanceof FU.HTMLElement)) return;
                const uU = jU && jU.tagName;
                if (jU && "OPTION" === uU && (jU = XU.parentElement(jU)), !jU || !uU || 0 > Ce.indexOf(uU) || fe(jU, OU, pU, !0)) return;
                if (jU.classList.contains(KU) || TU && jU.matches(TU)) return;
                let lU = jU.value,
                  WU = !1;
                const aU = Sj(jU) || "";
                "radio" === aU || "checkbox" === aU ? WU = jU.checked : (wU[uU.toLowerCase()] || wU[aU]) && (lU = tj({
                  element: jU,
                  maskInputOptions: wU,
                  tagName: uU,
                  type: aU,
                  value: lU,
                  maskInputFn: qU
                })), JU(jU, AU ? {
                  text: lU,
                  isChecked: WU,
                  userTriggered: nU
                } : {
                  text: lU,
                  isChecked: WU
                });
                const zU = jU.name;
                "radio" === aU && zU && WU && eU.querySelectorAll(`input[type="radio"][name="${zU}"]`).forEach((UU => {
                  if (UU !== jU) {
                    const jU = UU.value;
                    JU(UU, AU ? {
                      text: jU,
                      isChecked: !WU,
                      userTriggered: !1
                    } : {
                      text: jU,
                      isChecked: !WU
                    })
                  }
                }))
              }

              function JU(UU, eU) {
                const OU = me.get(UU);
                if (!OU || OU.text !== eU.text || OU.isChecked !== eU.isChecked) {
                  me.set(UU, eU);
                  const OU = FU.getId(UU);
                  he(jU)(nU(nU({}, eU), {}, {
                    id: OU
                  }))
                }
              }
              const WU = ("last" === uU.input ? ["change"] : ["input", "change"]).map((UU => Oe(UU, he(lU), eU))),
                aU = eU.defaultView;
              if (!aU) return () => {
                WU.forEach((UU => UU()))
              };
              const zU = aU.Object.getOwnPropertyDescriptor(aU.HTMLInputElement.prototype, "value");
              return zU && zU.set && WU.push(...[
                [aU.HTMLInputElement.prototype, "value"],
                [aU.HTMLInputElement.prototype, "checked"],
                [aU.HTMLSelectElement.prototype, "value"],
                [aU.HTMLTextAreaElement.prototype, "value"],
                [aU.HTMLSelectElement.prototype, "selectedIndex"],
                [aU.HTMLOptionElement.prototype, "selected"]
              ].map((UU => Ae(UU[0], UU[1], {
                set() {
                  he(lU)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, aU)))), he((() => {
                Te(WU)
              }))
            }(UU))), uU("mediaInteraction", (() => function(UU) {
              let {
                mediaInteractionCb: jU,
                blockClass: eU,
                blockSelector: nU,
                mirror: FU,
                sampling: OU,
                doc: pU
              } = UU;
              const KU = he((UU => ue(he((OU => {
                  const pU = ye(OU);
                  if (!pU || fe(pU, eU, nU, !0)) return;
                  const {
                    currentTime: KU,
                    volume: TU,
                    muted: wU,
                    playbackRate: qU,
                    loop: uU
                  } = pU;
                  jU({
                    type: UU,
                    id: FU.getId(pU),
                    currentTime: KU,
                    volume: TU,
                    muted: wU,
                    playbackRate: qU,
                    loop: uU
                  })
                })), OU.media || 500))),
                TU = [Oe("play", KU(AU.Play), pU), Oe("pause", KU(AU.Pause), pU), Oe("seeked", KU(AU.Seeked), pU), Oe("volumechange", KU(AU.VolumeChange), pU), Oe("ratechange", KU(AU.RateChange), pU)];
              return he((() => {
                TU.forEach((UU => UU()))
              }))
            }(UU))), UU.recordDOM) {
            const jU = function(UU) {
              const jU = new Map,
                eU = new Set;
              let nU = !0;
              const FU = UU => {
                  if (nU) try {
                    UU()
                  } catch (UU) {}
                },
                OU = UU => {
                  var eU;
                  const nU = jU.get(UU);
                  if (nU) {
                    for (; null === (eU = nU[0]) || void 0 === eU ? void 0 : eU.ready;) {
                      const UU = nU.shift();
                      (null == UU ? void 0 : UU.emit) && FU(UU.emit)
                    }
                    0 === nU.length && jU.delete(UU)
                  }
                };
              return {
                queueMutation(UU, eU) {
                  if (!UU) return void FU(eU);
                  const nU = jU.get(UU);
                  nU ? (nU.push({
                    emit: eU,
                    ready: !0
                  }), OU(UU)) : FU(eU)
                },
                queuePendingMutation(pU, KU, TU) {
                  if (!nU) return () => {};
                  let wU = jU.get(pU);
                  wU || (wU = [], jU.set(pU, wU));
                  const qU = {
                    emit: KU,
                    ready: !1
                  };
                  wU.push(qU);
                  let uU, AU = !1,
                    lU = !1;
                  const JU = () => {
                    AU || lU || (AU = !0, void 0 !== uU && eU.delete(uU), qU.ready = !0, qU.emit = void 0, OU(pU))
                  };
                  try {
                    uU = UU.setTimeout(JU, 5e3), AU || lU ? UU.clearTimeout(uU) : eU.add(uU)
                  } catch (UU) {
                    JU()
                  }
                  return jU => {
                    !lU && nU && (lU = !0, void 0 !== uU && (UU.clearTimeout(uU), eU.delete(uU)), AU ? jU && FU(TU) : (qU.ready = !0, jU || (qU.emit = void 0), OU(pU)))
                  }
                },
                reset() {
                  nU = !1, eU.forEach((jU => UU.clearTimeout(jU))), eU.clear(), jU.clear()
                }
              }
            }(eU);
            pU.push(jU.reset), uU("styleSheet", (() => function(UU, jU) {
              let {
                styleSheetRuleCb: eU,
                mirror: nU,
                stylesheetManager: FU
              } = UU, {
                win: OU,
                mutationQueue: pU
              } = jU;
              if (!OU.CSSStyleSheet || !OU.CSSStyleSheet.prototype) return () => {};
              const KU = OU.CSSStyleSheet.prototype.insertRule;
              OU.CSSStyleSheet.prototype.insertRule = new Proxy(KU, {
                apply: he(((UU, jU, OU) => {
                  const [KU] = OU, TU = UU.apply(jU, OU);
                  FU.onCssomSheetMutation(jU);
                  const {
                    id: wU,
                    styleId: qU
                  } = se(jU, nU, FU.styleMirror);
                  return (wU && -1 !== wU || qU && -1 !== qU) && pU.queueMutation(jU, (() => eU({
                    id: wU,
                    styleId: qU,
                    adds: [{
                      rule: KU,
                      index: TU
                    }]
                  }))), TU
                }), "host")
              }), OU.CSSStyleSheet.prototype.addRule = function(UU, jU) {
                let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return OU.CSSStyleSheet.prototype.insertRule.apply(this, [`${UU} { ${jU} }`, eU])
              };
              const TU = OU.CSSStyleSheet.prototype.deleteRule;
              let wU, qU;
              OU.CSSStyleSheet.prototype.deleteRule = new Proxy(TU, {
                apply: he(((UU, jU, OU) => {
                  const [KU] = OU, TU = UU.apply(jU, OU);
                  FU.onCssomSheetMutation(jU);
                  const {
                    id: wU,
                    styleId: qU
                  } = se(jU, nU, FU.styleMirror);
                  return (wU && -1 !== wU || qU && -1 !== qU) && pU.queueMutation(jU, (() => eU({
                    id: wU,
                    styleId: qU,
                    removes: [{
                      index: KU
                    }]
                  }))), TU
                }), "host")
              }), OU.CSSStyleSheet.prototype.removeRule = function(UU) {
                return OU.CSSStyleSheet.prototype.deleteRule.apply(this, [UU])
              }, OU.CSSStyleSheet.prototype.replace && (wU = OU.CSSStyleSheet.prototype.replace, OU.CSSStyleSheet.prototype.replace = new Proxy(wU, {
                apply: he(((UU, jU, OU) => {
                  const [KU] = OU, TU = UU.apply(jU, OU);
                  try {
                    const UU = null == TU ? void 0 : TU.then;
                    if (jU.ownerNode || !TU || "function" != typeof UU) return TU;
                    FU.onCssomSheetMutation(jU);
                    const {
                      id: OU,
                      styleId: wU
                    } = se(jU, nU, FU.styleMirror);
                    if (!(OU && -1 !== OU || wU && -1 !== wU)) return TU;
                    const qU = pU.queuePendingMutation(jU, (() => eU({
                      id: OU,
                      styleId: wU,
                      replace: KU
                    })), (() => {
                      const UU = uj(jU);
                      null !== UU && eU({
                        id: OU,
                        styleId: wU,
                        replace: UU
                      })
                    }));
                    try {
                      UU.call(TU, (() => qU(!0)), (() => qU(!1)))
                    } catch (eU) {
                      qU(!1)
                    }
                  } catch (eU) {}
                  return TU
                }), "host")
              })), OU.CSSStyleSheet.prototype.replaceSync && (qU = OU.CSSStyleSheet.prototype.replaceSync, OU.CSSStyleSheet.prototype.replaceSync = new Proxy(qU, {
                apply: he(((UU, jU, OU) => {
                  const [KU] = OU, TU = UU.apply(jU, OU);
                  FU.onCssomSheetMutation(jU);
                  const {
                    id: wU,
                    styleId: qU
                  } = se(jU, nU, FU.styleMirror);
                  return (wU && -1 !== wU || qU && -1 !== qU) && pU.queueMutation(jU, (() => eU({
                    id: wU,
                    styleId: qU,
                    replaceSync: KU
                  }))), TU
                }), "host")
              }));
              const uU = {};
              Pe("CSSGroupingRule") ? uU.CSSGroupingRule = OU.CSSGroupingRule : (Pe("CSSMediaRule") && (uU.CSSMediaRule = OU.CSSMediaRule), Pe("CSSConditionRule") && (uU.CSSConditionRule = OU.CSSConditionRule), Pe("CSSSupportsRule") && (uU.CSSSupportsRule = OU.CSSSupportsRule));
              const AU = {};
              return Object.entries(uU).forEach((UU => {
                let [jU, OU] = UU;
                AU[jU] = {
                  insertRule: OU.prototype.insertRule,
                  deleteRule: OU.prototype.deleteRule
                }, OU.prototype.insertRule = new Proxy(AU[jU].insertRule, {
                  apply: he(((UU, jU, OU) => {
                    const [KU] = OU, TU = UU.apply(jU, OU);
                    FU.onCssomSheetMutation(jU.parentStyleSheet);
                    const {
                      id: wU,
                      styleId: qU
                    } = se(jU.parentStyleSheet, nU, FU.styleMirror);
                    if (jU.parentStyleSheet && (wU && -1 !== wU || qU && -1 !== qU)) {
                      const UU = [...ke(jU), TU];
                      pU.queueMutation(jU.parentStyleSheet, (() => eU({
                        id: wU,
                        styleId: qU,
                        adds: [{
                          rule: KU,
                          index: UU
                        }]
                      })))
                    }
                    return TU
                  }), "host")
                }), OU.prototype.deleteRule = new Proxy(AU[jU].deleteRule, {
                  apply: he(((UU, jU, OU) => {
                    const [KU] = OU, TU = UU.apply(jU, OU);
                    FU.onCssomSheetMutation(jU.parentStyleSheet);
                    const {
                      id: wU,
                      styleId: qU
                    } = se(jU.parentStyleSheet, nU, FU.styleMirror);
                    if (jU.parentStyleSheet && (wU && -1 !== wU || qU && -1 !== qU)) {
                      const UU = [...ke(jU), KU];
                      pU.queueMutation(jU.parentStyleSheet, (() => eU({
                        id: wU,
                        styleId: qU,
                        removes: [{
                          index: UU
                        }]
                      })))
                    }
                    return TU
                  }), "host")
                })
              })), he((() => {
                OU.CSSStyleSheet.prototype.insertRule = KU, OU.CSSStyleSheet.prototype.deleteRule = TU, wU && (OU.CSSStyleSheet.prototype.replace = wU), qU && (OU.CSSStyleSheet.prototype.replaceSync = qU), Object.entries(uU).forEach((UU => {
                  let [jU, eU] = UU;
                  eU.prototype.insertRule = AU[jU].insertRule, eU.prototype.deleteRule = AU[jU].deleteRule
                }))
              }))
            }(UU, {
              win: eU,
              mutationQueue: jU
            }))), uU("adoptedStyleSheet", (() => be(UU, UU.doc))), uU("styleDeclaration", (() => function(UU, jU) {
              let {
                styleDeclarationCb: eU,
                mirror: nU,
                ignoreCSSAttributes: FU,
                stylesheetManager: OU
              } = UU, {
                win: pU,
                mutationQueue: KU
              } = jU;
              const TU = pU.CSSStyleDeclaration.prototype.setProperty;
              pU.CSSStyleDeclaration.prototype.setProperty = new Proxy(TU, {
                apply: he(((UU, jU, pU) => {
                  var TU;
                  const [wU, qU, uU] = pU, AU = UU.apply(jU, pU);
                  if (FU.has(wU)) return AU;
                  const lU = null === (TU = jU.parentRule) || void 0 === TU ? void 0 : TU.parentStyleSheet;
                  OU.onCssomSheetMutation(lU);
                  const {
                    id: JU,
                    styleId: WU
                  } = se(lU, nU, OU.styleMirror);
                  if (JU && -1 !== JU || WU && -1 !== WU) {
                    const UU = ke(jU.parentRule);
                    KU.queueMutation(lU, (() => eU({
                      id: JU,
                      styleId: WU,
                      set: {
                        property: wU,
                        value: qU,
                        priority: uU
                      },
                      index: UU
                    })))
                  }
                  return AU
                }), "host")
              });
              const wU = pU.CSSStyleDeclaration.prototype.removeProperty;
              return pU.CSSStyleDeclaration.prototype.removeProperty = new Proxy(wU, {
                apply: he(((UU, jU, pU) => {
                  var TU;
                  const [wU] = pU, qU = UU.apply(jU, pU);
                  if (FU.has(wU)) return qU;
                  const uU = null === (TU = jU.parentRule) || void 0 === TU ? void 0 : TU.parentStyleSheet;
                  OU.onCssomSheetMutation(uU);
                  const {
                    id: AU,
                    styleId: lU
                  } = se(uU, nU, OU.styleMirror);
                  if (AU && -1 !== AU || lU && -1 !== lU) {
                    const UU = ke(jU.parentRule);
                    KU.queueMutation(uU, (() => eU({
                      id: AU,
                      styleId: lU,
                      remove: {
                        property: wU
                      },
                      index: UU
                    })))
                  }
                  return qU
                }), "host")
              }), he((() => {
                pU.CSSStyleDeclaration.prototype.setProperty = TU, pU.CSSStyleDeclaration.prototype.removeProperty = wU
              }))
            }(UU, {
              win: eU,
              mutationQueue: jU
            }))), UU.collectFonts && uU("font", (() => function(UU) {
              let {
                fontCb: jU,
                doc: eU
              } = UU;
              const nU = eU.defaultView;
              if (!nU) return () => {};
              const FU = [],
                OU = new WeakMap,
                pU = nU.FontFace;
              nU.FontFace = function(UU, jU, eU) {
                const nU = new pU(UU, jU, eU);
                return OU.set(nU, {
                  family: UU,
                  buffer: "string" != typeof jU,
                  descriptors: eU,
                  fontSource: "string" == typeof jU ? jU : JSON.stringify(Array.from(new Uint8Array(jU)))
                }), nU
              };
              const KU = NU(eU.fonts, "add", (function(UU) {
                return function(eU) {
                  return setTimeout(he((() => {
                    const UU = OU.get(eU);
                    UU && (jU(UU), OU.delete(eU))
                  })), 0), UU.apply(this, [eU])
                }
              }));
              return FU.push((() => {
                nU.FontFace = pU
              })), FU.push(KU), he((() => {
                FU.forEach((UU => UU()))
              }))
            }(UU)))
          }
          uU("selection", (() => function(UU) {
            const {
              doc: jU,
              mirror: eU,
              blockClass: nU,
              blockSelector: FU,
              selectionCb: OU
            } = UU;
            let pU = !0;
            const KU = he((() => {
              const UU = jU.getSelection();
              if (!UU || pU && (null == UU ? void 0 : UU.isCollapsed)) return;
              pU = UU.isCollapsed || !1;
              const KU = [],
                TU = UU.rangeCount || 0;
              for (let jU = 0; TU > jU; jU++) {
                const {
                  startContainer: OU,
                  startOffset: pU,
                  endContainer: TU,
                  endOffset: wU
                } = UU.getRangeAt(jU);
                fe(OU, nU, FU, !0) || fe(TU, nU, FU, !0) || KU.push({
                  start: eU.getId(OU),
                  startOffset: pU,
                  end: eU.getId(TU),
                  endOffset: wU
                })
              }
              OU({
                pA: KU
              })
            }));
            return KU(), Oe("selectionchange", KU)
          }(UU))), uU("customElement", (() => function(UU) {
            let {
              doc: jU,
              customElementCb: eU
            } = UU;
            const nU = jU.defaultView;
            return nU && nU.customElements ? NU(nU.customElements, "define", (function(UU) {
              return function(jU, nU, FU) {
                try {
                  eU({
                    define: {
                      name: jU
                    }
                  })
                } catch (UU) {
                  console.warn(`Custom element callback failed for ${jU}`)
                }
                return UU.apply(this, [jU, nU, FU])
              }
            })) : () => {}
          }(UU)));
          for (const jU of UU.plugins) uU(`plugin:${jU.name}`, (() => jU.observer(jU.callback, eU, jU.options)))
        } catch (UU) {
          try {
            KU()
          } catch (UU) {}
          throw UU
        }
        return KU
      }

      function ve(UU) {
        return void 0 !== window[UU]
      }

      function Pe(UU) {
        return Boolean(void 0 !== window[UU] && window[UU].prototype && "insertRule" in window[UU].prototype && "deleteRule" in window[UU].prototype)
      }
      var de = class {
          constructor(UU) {
            Fj(this, "generateIdFn", void 0), Fj(this, "iframeRemoteIdToLocalIdMap", new WeakMap), Fj(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = UU
          }
          getId(UU, jU, eU, nU) {
            if (0 > jU) return jU;
            const FU = eU || this.getRemoteIdToLocalIdMap(UU),
              OU = nU || this.getLocalIdToRemoteIdMap(UU);
            let pU = FU.get(jU);
            return void 0 === pU && (pU = this.generateIdFn(), FU.set(jU, pU), OU.set(pU, jU)), pU
          }
          getIds(UU, jU) {
            const eU = this.getRemoteIdToLocalIdMap(UU),
              nU = this.getLocalIdToRemoteIdMap(UU);
            return jU.map((jU => this.getId(UU, jU, eU, nU)))
          }
          getRemoteId(UU, jU, eU) {
            var nU;
            return "number" != typeof jU || 0 > jU ? jU : null !== (nU = (eU || this.getLocalIdToRemoteIdMap(UU)).get(jU)) && void 0 !== nU ? nU : -1
          }
          getRemoteIds(UU, jU) {
            const eU = this.getLocalIdToRemoteIdMap(UU);
            return jU.map((jU => this.getRemoteId(UU, jU, eU)))
          }
          reset(UU) {
            if (!UU) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(UU), this.iframeLocalIdToRemoteIdMap.delete(UU)
          }
          getRemoteIdToLocalIdMap(UU) {
            let jU = this.iframeRemoteIdToLocalIdMap.get(UU);
            return jU || (jU = new Map, this.iframeRemoteIdToLocalIdMap.set(UU, jU)), jU
          }
          getLocalIdToRemoteIdMap(UU) {
            let jU = this.iframeLocalIdToRemoteIdMap.get(UU);
            return jU || (jU = new Map, this.iframeLocalIdToRemoteIdMap.set(UU, jU)), jU
          }
        },
        Un = class {
          constructor(UU) {
            Fj(this, "iframes", new WeakMap), Fj(this, "crossOriginIframeMap", new WeakMap), Fj(this, "crossOriginIframeMirror", new de(Gj)), Fj(this, "crossOriginIframeStyleMirror", void 0), Fj(this, "crossOriginIframeRootIdMap", new WeakMap), Fj(this, "mirror", void 0), Fj(this, "mutationCb", void 0), Fj(this, "wrappedEmit", void 0), Fj(this, "loadListener", void 0), Fj(this, "pageHideListener", void 0), Fj(this, "stylesheetManager", void 0), Fj(this, "recordCrossOriginIframes", void 0), Fj(this, "messageHandler", void 0), Fj(this, "nestedIframeListeners", new Map), Fj(this, "attachedWindows", new WeakMap), Fj(this, "attachedDocuments", new WeakMap), Fj(this, "attachedIframes", new Map), Fj(this, "loadListenerDisposers", new WeakMap), Fj(this, "iframeElementsById", new Map), Fj(this, "pageHideHandlers", new WeakMap), this.mutationCb = UU.mutationCb, this.wrappedEmit = UU.wrappedEmit, this.stylesheetManager = UU.stylesheetManager, this.recordCrossOriginIframes = UU.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new de(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = UU.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(UU) {
            this.iframes.set(UU, !0), UU.contentWindow && this.crossOriginIframeMap.set(UU.contentWindow, UU)
          }
          registerLoadListenerDisposer(UU, jU) {
            let eU = this.loadListenerDisposers.get(UU);
            eU || (eU = new Set, this.loadListenerDisposers.set(UU, eU)), eU.add(jU);
            const nU = this.mirror.getId(UU); - 1 !== nU && this.iframeElementsById.set(nU, UU)
          }
          getIframeElementById(UU) {
            var jU, eU, nU;
            return null !== (jU = null !== (eU = null === (nU = this.attachedIframes.get(UU)) || void 0 === nU ? void 0 : nU.element) && void 0 !== eU ? eU : this.iframeElementsById.get(UU)) && void 0 !== jU ? jU : null
          }
          forgetIframeId(UU) {
            this.attachedIframes.delete(UU), this.iframeElementsById.delete(UU)
          }
          disposeLoadListeners(UU) {
            const jU = this.loadListenerDisposers.get(UU);
            jU && (jU.forEach((UU => Ke(UU))), this.loadListenerDisposers.delete(UU))
          }
          removePageHideListener(UU) {
            const jU = this.pageHideHandlers.get(UU);
            jU && (jU.forEach((UU => {
              let {
                win: jU,
                handler: eU
              } = UU;
              pe(jU, "pagehide", eU)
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
          trackIframeContent(UU, jU) {
            const eU = this.mirror.getId(UU);
            return this.attachedIframes.set(eU, {
              element: UU,
              content: jU
            }), eU
          }
          attachIframe(UU, jU) {
            var eU;
            const nU = this.trackIframeContent(UU, jU);
            if (UU.contentDocument) {
              let jU = this.attachedDocuments.get(UU);
              jU || (jU = new Set, this.attachedDocuments.set(UU, jU)), jU.add(UU.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: nU,
                nextId: null,
                node: jU
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const FU = UU.contentWindow;
            if (this.recordCrossOriginIframes && FU && !this.nestedIframeListeners.has(FU)) {
              const jU = this.handleMessage.bind(this);
              Ke((() => {
                FU.addEventListener("message", jU), this.nestedIframeListeners.set(FU, jU);
                let eU = this.attachedWindows.get(UU);
                eU || (eU = new Set, this.attachedWindows.set(UU, eU)), eU.add(FU)
              }))
            }
            Ke((() => {
              const jU = UU.contentWindow;
              if (!jU) return;
              let eU = this.pageHideHandlers.get(UU);
              if (eU)
                for (const UU of eU)
                  if (UU.win === jU) return;
              const nU = () => {
                var jU;
                null === (jU = this.pageHideListener) || void 0 === jU || jU.call(this, UU), UU.contentDocument && this.mirror.removeNodeFromMap(UU.contentDocument)
              };
              jU.addEventListener("pagehide", nU), eU || (eU = new Set, this.pageHideHandlers.set(UU, eU)), eU.add({
                win: jU,
                handler: nU
              })
            })), null === (eU = this.loadListener) || void 0 === eU || eU.call(this, UU), UU.contentDocument && UU.contentDocument.adoptedStyleSheets && UU.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(UU.contentDocument.adoptedStyleSheets, this.mirror.getId(UU.contentDocument))
          }
          handleMessage(UU) {
            const jU = UU;
            if ("rrweb" !== jU.data.type || jU.origin !== jU.data.origin) return;
            if (!UU.source) return;
            const eU = this.crossOriginIframeMap.get(UU.source);
            if (!eU) return;
            const nU = this.transformCrossOriginEvent(eU, jU.data.event);
            nU && this.wrappedEmit(nU, jU.data.isCheckout)
          }
          transformCrossOriginEvent(UU, jU) {
            switch (jU.type) {
              case KU.FullSnapshot: {
                this.crossOriginIframeMirror.reset(UU), this.crossOriginIframeStyleMirror.reset(UU), this.replaceIdOnNode(jU.data.node, UU);
                const eU = jU.data.node.id;
                return this.crossOriginIframeRootIdMap.set(UU, eU), this.patchRootIdOnNode(jU.data.node, eU), this.trackIframeContent(UU, jU.data.node), {
                  timestamp: jU.timestamp,
                  type: KU.IncrementalSnapshot,
                  data: {
                    source: TU.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(UU),
                      nextId: null,
                      node: jU.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case KU.Meta:
              case KU.Load:
              case KU.DomContentLoaded:
                return !1;
              case KU.Plugin:
                return jU;
              case KU.Custom:
                return this.replaceIds(jU.data.payload, UU, ["id", "parentId", "previousId", "nextId"]), jU;
              case KU.IncrementalSnapshot:
                switch (jU.data.source) {
                  case TU.Mutation:
                    return jU.data.adds.forEach((jU => {
                      this.replaceIds(jU, UU, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(jU.node, UU);
                      const eU = this.crossOriginIframeRootIdMap.get(UU);
                      eU && this.patchRootIdOnNode(jU.node, eU)
                    })), jU.data.removes.forEach((jU => {
                      this.replaceIds(jU, UU, ["parentId", "id"])
                    })), jU.data.attributes.forEach((jU => {
                      this.replaceIds(jU, UU, ["id"])
                    })), jU.data.texts.forEach((jU => {
                      this.replaceIds(jU, UU, ["id"])
                    })), jU;
                  case TU.Drag:
                  case TU.TouchMove:
                  case TU.MouseMove:
                    return jU.data.positions.forEach((jU => {
                      this.replaceIds(jU, UU, ["id"])
                    })), jU;
                  case TU.ViewportResize:
                    return !1;
                  case TU.MediaInteraction:
                  case TU.MouseInteraction:
                  case TU.Scroll:
                  case TU.CanvasMutation:
                  case TU.Input:
                    return this.replaceIds(jU.data, UU, ["id"]), jU;
                  case TU.StyleSheetRule:
                  case TU.StyleDeclaration:
                    return this.replaceIds(jU.data, UU, ["id"]), this.replaceStyleIds(jU.data, UU, ["styleId"]), jU;
                  case TU.Font:
                    return jU;
                  case TU.Selection:
                    return jU.data.pA.forEach((jU => {
                      this.replaceIds(jU, UU, ["start", "end"])
                    })), jU;
                  case TU.AdoptedStyleSheet:
                    var eU;
                    return this.replaceIds(jU.data, UU, ["id"]), this.replaceStyleIds(jU.data, UU, ["styleIds"]), null === (eU = jU.data.styles) || void 0 === eU || eU.forEach((jU => {
                      this.replaceStyleIds(jU, UU, ["styleId"])
                    })), jU
                }
            }
            return !1
          }
          replace(UU, jU, eU, nU) {
            for (const FU of nU)(Array.isArray(jU[FU]) || "number" == typeof jU[FU]) && (jU[FU] = Array.isArray(jU[FU]) ? UU.getIds(eU, jU[FU]) : UU.getId(eU, jU[FU]));
            return jU
          }
          replaceIds(UU, jU, eU) {
            return this.replace(this.crossOriginIframeMirror, UU, jU, eU)
          }
          replaceStyleIds(UU, jU, eU) {
            return this.replace(this.crossOriginIframeStyleMirror, UU, jU, eU)
          }
          replaceIdOnNode(UU, jU) {
            this.replaceIds(UU, jU, ["id", "rootId"]), "childNodes" in UU && UU.childNodes.forEach((UU => {
              this.replaceIdOnNode(UU, jU)
            }))
          }
          patchRootIdOnNode(UU, jU) {
            UU.type === lU.Document || UU.rootId || (UU.rootId = jU), "childNodes" in UU && UU.childNodes.forEach((UU => {
              this.patchRootIdOnNode(UU, jU)
            }))
          }
          removeIframeById(UU) {
            const jU = this.attachedIframes.get(UU),
              eU = (null == jU ? void 0 : jU.element) || this.iframeElementsById.get(UU) || this.mirror.sG(UU);
            if (this.iframeElementsById.delete(UU), eU) {
              const UU = eU.contentWindow,
                jU = this.attachedWindows.get(eU);
              jU && (jU.forEach((UU => {
                const jU = this.nestedIframeListeners.get(UU);
                jU && (pe(UU, "message", jU), this.nestedIframeListeners.delete(UU)), this.crossOriginIframeMap.delete(UU)
              })), this.attachedWindows.delete(eU)), UU && this.nestedIframeListeners.has(UU) && (pe(UU, "message", this.nestedIframeListeners.get(UU)), this.nestedIframeListeners.delete(UU)), UU && this.crossOriginIframeMap.delete(UU), this.iframes.delete(eU), this.disposeLoadListeners(eU), this.removePageHideListener(eU);
              const nU = this.attachedDocuments.get(eU);
              nU && (nU.forEach((UU => {
                Ke((() => this.mirror.removeNodeFromMap(UU)))
              })), Ke((() => Qe(eU, nU))), this.attachedDocuments.delete(eU))
            }
            jU && this.attachedIframes.delete(UU)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const UU = [];
            this.attachedIframes.forEach(((jU, eU) => {
              this.mirror.has(eU) || UU.push(eU)
            })), UU.forEach((UU => this.removeIframeById(UU)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((UU, jU) => {
              let {
                content: eU
              } = UU;
              this.mirror.has(jU) ? this.mutationCb({
                adds: [{
                  parentId: jU,
                  nextId: null,
                  node: eU
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(jU)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && pe(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((UU, jU) => {
              pe(jU, "message", UU)
            })), this.nestedIframeListeners.clear();
            const UU = new Set;
            this.iframeElementsById.forEach((jU => UU.add(jU))), this.attachedIframes.forEach((jU => {
              let {
                element: eU
              } = jU;
              return UU.add(eU)
            })), UU.forEach((UU => {
              this.disposeLoadListeners(UU), this.removePageHideListener(UU)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        jn = class {
          constructor(UU) {
            Fj(this, "shadowDoms", new WeakSet), Fj(this, "mutationCb", void 0), Fj(this, "scrollCb", void 0), Fj(this, "bypassOptions", void 0), Fj(this, "mirror", void 0), Fj(this, "restoreHandlers", []), this.mutationCb = UU.mutationCb, this.scrollCb = UU.scrollCb, this.bypassOptions = UU.bypassOptions, this.mirror = UU.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(UU, jU) {
            var eU, FU;
            if (!Kj(UU)) return;
            if (this.shadowDoms.has(UU)) return;
            this.shadowDoms.add(UU);
            const OU = null !== (eU = null === (FU = XU.host(UU)) || void 0 === FU ? void 0 : FU.ownerDocument) && void 0 !== eU ? eU : jU,
              {
                observer: pU,
                buffer: KU
              } = ie(nU(nU({}, this.bypassOptions), {}, {
                doc: OU,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), UU);
            this.restoreHandlers.push({
              doc: OU,
              handler() {
                pU.disconnect(), KU.destroy(), KU.releaseCanvasManager();
                const UU = Ve.indexOf(KU); - 1 !== UU && Ve.splice(UU, 1)
              }
            }), this.restoreHandlers.push({
              doc: OU,
              handler: ge(nU(nU({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: UU,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              UU.adoptedStyleSheets && UU.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(UU.adoptedStyleSheets, this.mirror.getId(XU.host(UU))), this.restoreHandlers.push({
                doc: OU,
                handler: be({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, UU)
              })
            }), 0)
          }
          observeAttachShadow(UU) {
            Ke((() => {
              const jU = UU.contentWindow,
                eU = UU.contentDocument;
              jU && eU && this.patchAttachShadow(jU.Element, eU)
            }))
          }
          patchAttachShadow(UU, jU) {
            const eU = this;
            this.restoreHandlers.push({
              doc: jU,
              handler: NU(UU.prototype, "attachShadow", (function(UU) {
                return function(nU) {
                  const FU = UU.call(this, nU),
                    OU = XU.shadowRoot(this);
                  return OU && Xe(this) && eU.addShadowRoot(OU, jU), FU
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((UU => {
              let {
                handler: jU
              } = UU;
              try {
                jU()
              } catch (jU) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(UU) {
            const jU = [];
            for (const eU of this.restoreHandlers)
              if (eU.doc === UU) try {
                eU.handler()
              } catch (UU) {} else jU.push(eU);
            this.restoreHandlers = jU
          }
        },
        en = "skip-frame";

      function nn(UU) {
        if ("object" != typeof UU || null === UU) return !1;
        const {
          x: jU,
          y: eU,
          width: nU,
          height: FU
        } = UU;
        return Number.isFinite(jU) && Number.isFinite(eU) && Number.isFinite(nU) && Number.isFinite(FU) && nU >= 0 && FU >= 0
      }
      for (var Fn = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", On = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), pn = 0; 64 > pn; pn++) On[Fn.charCodeAt(pn)] = pn;
      var Kn = function(UU) {
          var jU, eU = new Uint8Array(UU),
            nU = eU.length,
            FU = "";
          for (jU = 0; nU > jU; jU += 3) FU += Fn[eU[jU] >> 2], FU += Fn[(3 & eU[jU]) << 4 | eU[jU + 1] >> 4], FU += Fn[(15 & eU[jU + 1]) << 2 | eU[jU + 2] >> 6], FU += Fn[63 & eU[jU + 2]];
          return nU % 3 == 2 ? FU = FU.substring(0, FU.length - 1) + "=" : nU % 3 == 1 && (FU = FU.substring(0, FU.length - 2) + "=="), FU
        },
        Tn = !1,
        wn = new Map,
        qn = (UU, jU, eU) => {
          if (!UU || !Jn(UU, jU) && "object" != typeof UU) return;
          const nU = function(UU, jU) {
            let eU = wn.get(UU);
            return eU || (eU = new Map, wn.set(UU, eU)), eU.has(jU) || eU.set(jU, []), eU.get(jU)
          }(eU, UU.constructor.name);
          let FU = nU.indexOf(UU);
          return -1 === FU && (FU = nU.length, nU.push(UU)), FU
        };

      function un(UU, jU, eU, nU) {
        if (UU instanceof Array) return UU.map((UU => un(UU, jU, eU, nU)));
        if (null === UU) return UU;
        if (UU instanceof Float32Array || UU instanceof Float64Array || UU instanceof Int32Array || UU instanceof Uint32Array || UU instanceof Uint8Array || UU instanceof Uint16Array || UU instanceof Int16Array || UU instanceof Int8Array || UU instanceof Uint8ClampedArray) return {
          rr_type: UU.constructor.name,
          args: [Object.values(UU)]
        };
        if (UU instanceof ArrayBuffer) return {
          rr_type: UU.constructor.name,
          base64: Kn(UU)
        };
        if (UU instanceof DataView) return {
          rr_type: UU.constructor.name,
          args: [un(UU.buffer, jU, eU, nU), UU.byteOffset, UU.byteLength]
        };
        if (UU instanceof HTMLImageElement) {
          const jU = UU.constructor.name,
            {
              src: eU
            } = UU;
          return {
            rr_type: jU,
            src: eU
          }
        }
        if (UU instanceof HTMLCanvasElement) {
          const jU = "HTMLImageElement";
          let eU;
          try {
            eU = UU.toDataURL(nU.type, nU.quality)
          } catch (UU) {
            throw function(UU) {
              "SecurityError" === (null == UU ? void 0 : UU.name) ? Tn || (Tn = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", UU)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", UU)
            }(UU), UU
          }
          return {
            rr_type: jU,
            src: eU
          }
        }
        return UU instanceof ImageData ? {
          rr_type: UU.constructor.name,
          args: [un(UU.data, jU, eU, nU), UU.width, UU.height]
        } : Jn(UU, jU) || "object" == typeof UU ? {
          rr_type: UU.constructor.name,
          index: qn(UU, jU, eU)
        } : UU
      }
      var An = (UU, jU, eU, nU) => UU.map((UU => un(UU, jU, eU, nU))),
        Jn = (UU, jU) => {
          const eU = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((UU => "function" == typeof jU[UU]));
          return Boolean(eU.find((eU => UU instanceof jU[eU])))
        },
        Wn = ["webgl", "webgl2"];

      function an(UU) {
        return "nodeType" in UU
      }

      function zn(UU, jU, eU, FU) {
        const OU = [];
        try {
          if (FU) {
            const FU = function(UU, jU, eU) {
              const FU = UU.GPUCanvasContext;
              if ((null == FU ? void 0 : FU.prototype) && "function" == typeof FU.prototype.configure) return NU(FU.prototype, "configure", (function(FU) {
                return function(OU) {
                  const pU = function(UU) {
                    const {
                      canvas: jU
                    } = UU;
                    return jU && "object" == typeof jU ? jU : null
                  }(this);
                  if (!pU || an(pU) && fe(pU, jU, eU, !0)) return FU.call(this, OU);
                  an(pU) && !("__context" in pU) && (pU.__context = "webgpu");
                  const KU = function(UU) {
                    const jU = UU.GPUTextureUsage;
                    return jU ? jU.COPY_SRC | jU.RENDER_ATTACHMENT : null
                  }(UU);
                  return FU.call(this, null !== KU && OU ? nU(nU({}, OU), {}, {
                    usage: "number" == typeof OU.usage ? OU.usage | KU : KU
                  }) : OU)
                }
              }))
            }(UU, jU, eU);
            FU && OU.push(FU)
          }
          const pU = NU(UU.HTMLCanvasElement.prototype, "getContext", (function(UU) {
            return function(nU) {
              const OU = function(UU) {
                return "experimental-webgl" === UU ? "webgl" : UU
              }(nU);
              for (var pU = arguments.length, KU = new Array(pU > 1 ? pU - 1 : 0), TU = 1; TU < pU; TU++) KU[TU - 1] = arguments[TU];
              if (!fe(this, jU, eU, !0) && ("__context" in this || (this.__context = OU), FU && Wn.includes(OU)))
                if (KU[0] && "object" == typeof KU[0]) {
                  const UU = KU[0];
                  UU.preserveDrawingBuffer || (UU.preserveDrawingBuffer = !0)
                } else KU.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return UU.apply(this, [nU, ...KU])
            }
          }));
          OU.push(pU)
        } catch (UU) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          OU.forEach((UU => UU()))
        }
      }

      function fn(UU, jU, eU, nU, FU, OU, pU) {
        const KU = [],
          TU = Object.getOwnPropertyNames(UU);
        for (const wU of TU)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(wU)) try {
            if ("function" != typeof UU[wU]) continue;
            const TU = NU(UU, wU, (function(UU) {
              return function() {
                for (var KU = arguments.length, TU = new Array(KU), qU = 0; qU < KU; qU++) TU[qU] = arguments[qU];
                const uU = UU.apply(this, TU);
                if (qn(uU, OU, this), this.canvas && "tagName" in this.canvas && !fe(this.canvas, nU, FU, !0)) {
                  let nU;
                  try {
                    nU = An(TU, OU, this, pU)
                  } catch (UU) {}
                  nU && eU(this.canvas, {
                    type: jU,
                    property: wU,
                    args: nU
                  })
                }
                return uU
              }
            }));
            KU.push(TU)
          } catch (OU) {
            const pU = Ae(UU, wU, {
              set(UU) {
                this.canvas && "tagName" in this.canvas && !fe(this.canvas, nU, FU, !0) && eU(this.canvas, {
                  type: jU,
                  property: wU,
                  args: [UU],
                  setter: !0
                })
              }
            });
            KU.push(pU)
          }
        return KU
      }
      var tn = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        Hn = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", tn], {
          type: "text/javascript;charset=utf-8"
        });

      function Dn(UU) {
        let jU;
        try {
          if (jU = Hn && (self.URL || self.webkitURL).createObjectURL(Hn), !jU) throw "";
          const eU = new Worker(jU, {
            name: null == UU ? void 0 : UU.name
          });
          return eU.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(jU)
          })), eU
        } catch (jU) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(tn), {
            name: null == UU ? void 0 : UU.name
          })
        }
      }
      var Rn = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function Ln(UU) {
        for (var jU = arguments.length, eU = new Array(jU > 1 ? jU - 1 : 0), nU = 1; nU < jU; nU++) eU[nU - 1] = arguments[nU];
        console.warn(`[replay] canvas capture: ${UU}`, ...eU)
      }
      var Sn, cn, Nn, Xn = class {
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
            Fj(this, "pendingCanvasMutations", new Map), Fj(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), Fj(this, "mirror", void 0), Fj(this, "mutationCb", void 0), Fj(this, "resetObservers", void 0), Fj(this, "frozen", !1), Fj(this, "locked", !1), Fj(this, "rafIdTimestamp", null), Fj(this, "rafIdFlush", null), Fj(this, "refCount", 0), Fj(this, "torndown", !1), Fj(this, "resetFrameDedup", null), Fj(this, "processMutation", ((UU, jU) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(UU) || this.pendingCanvasMutations.set(UU, []), this.pendingCanvasMutations.get(UU).push(jU)
            }));
            const {
              sampling: jU = "all",
              win: eU,
              blockClass: nU,
              blockSelector: FU,
              recordCanvas: OU,
              dataURLOptions: pU,
              resolutionScale: KU,
              canvasMasking: TU
            } = UU;
            this.mutationCb = UU.mutationCb, this.mirror = UU.mirror, OU && "all" === jU && this.initCanvasMutationObserver(eU, nU, FU, pU), OU && "number" == typeof jU && this.initCanvasFPSObserver(jU, eU, nU, FU, {
              dataURLOptions: pU,
              resolutionScale: KU,
              canvasMasking: TU
            })
          }
          initCanvasFPSObserver(UU, jU, eU, nU, FU) {
            var pU = this;
            if (!("OffscreenCanvas" in jU)) return void Ln("disabled because this browser does not support OffscreenCanvas");
            const KU = "number" == typeof FU.resolutionScale && Number.isFinite(FU.resolutionScale) ? Math.min(1, Math.max(.1, FU.resolutionScale)) : 1,
              TU = zn(jU, eU, nU, !0),
              wU = new Map;
            let qU;
            try {
              qU = new Dn
            } catch (UU) {
              return Ln(`disabled because the encode worker did not start. ${Rn}`, UU), void TU()
            }
            let AU = !1;
            qU.onerror = UU => {
              var jU;
              AU = !0, Ln(`stopped because the encode worker failed. ${Rn}`, UU), cancelAnimationFrame(aU), null === (jU = qU.terminate) || void 0 === jU || jU.call(qU), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              qU.postMessage({
                resetFrameDedup: !0
              })
            }, qU.onmessage = UU => {
              const {
                id: jU
              } = UU.data;
              if (wU.set(jU, !1), !("base64" in UU.data)) return;
              const {
                base64: eU,
                type: nU,
                displayWidth: FU,
                displayHeight: OU
              } = UU.data;
              this.mutationCb({
                id: jU,
                type: uU["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, FU, OU]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: eU
                      }],
                      type: nU
                    }]
                  }, 0, 0, FU, OU]
                }],
                displayWidth: FU,
                displayHeight: OU
              })
            };
            let lU = !1,
              JU = !1;
            const WU = 1e3 / UU;
            let aU, zU = 0;
            const fU = UU => {
              var TU;
              AU || (zU && WU > UU - zU || (zU = UU, (() => {
                const UU = [],
                  FU = jU => {
                    try {
                      jU.querySelectorAll("canvas").forEach((jU => {
                        fe(jU, eU, nU, !0) || UU.push(jU)
                      })), jU.querySelectorAll("*").forEach((UU => {
                        UU.shadowRoot && FU(UU.shadowRoot)
                      }))
                    } catch (UU) {}
                  };
                return FU(jU.document), UU
              })().forEach((TU = OU((function*(UU) {
                const jU = pU.mirror.getId(UU);
                if (-1 !== jU && !wU.get(jU) && 0 !== UU.width && 0 !== UU.height) {
                  wU.set(jU, !0);
                  try {
                    if (["webgl", "webgl2"].includes(UU.__context)) {
                      var eU, nU;
                      const FU = UU.getContext(UU.__context);
                      if (null == FU || null === (eU = FU.isContextLost) || void 0 === eU ? void 0 : eU.call(FU)) return void wU.set(jU, !1);
                      !1 === (null == FU || null === (nU = FU.getContextAttributes()) || void 0 === nU ? void 0 : nU.preserveDrawingBuffer) && FU.clear(FU.COLOR_BUFFER_BIT)
                    }
                    const OU = UU.clientWidth || UU.width,
                      pU = UU.clientHeight || UU.height,
                      TU = Math.max(1, Math.round(OU * KU)),
                      uU = Math.max(1, Math.round(pU * KU)),
                      AU = function(UU, jU, eU, nU, FU, OU) {
                        if (!UU || "function" != typeof UU.regionsFn) return;
                        let pU;
                        try {
                          pU = UU.regionsFn(jU)
                        } catch (UU) {
                          return en
                        }
                        if (void 0 === pU) return;
                        if (!Array.isArray(pU) || !pU.every(nn)) return en;
                        const KU = eU / FU,
                          TU = nU / OU;
                        return pU.filter((UU => UU.width > 0 && UU.height > 0)).map((UU => {
                          const jU = Math.floor(UU.x * KU),
                            eU = Math.floor(UU.y * TU);
                          return {
                            x: jU,
                            y: eU,
                            width: Math.ceil((UU.x + UU.width) * KU) - jU,
                            height: Math.ceil((UU.y + UU.height) * TU) - eU
                          }
                        }))
                      }(FU.canvasMasking, UU, TU, uU, OU, pU);
                    if ("skip-frame" === AU) return lU || (lU = !0, Ln("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void wU.set(jU, !1);
                    const JU = yield createImageBitmap(UU, 1 > KU ? {
                      resizeWidth: TU,
                      resizeHeight: uU,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: TU,
                      resizeHeight: uU
                    });
                    qU.postMessage({
                      id: jU,
                      bitmap: JU,
                      width: TU,
                      height: uU,
                      displayWidth: OU,
                      displayHeight: pU,
                      dataURLOptions: FU.dataURLOptions,
                      maskRegions: AU
                    }, [JU])
                  } catch (UU) {
                    JU || (JU = !0, Ln("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", UU)), wU.set(jU, !1)
                  }
                }
              })), function(UU) {
                return TU.apply(this, arguments)
              }))), aU = requestAnimationFrame(fU))
            };
            aU = requestAnimationFrame(fU), this.resetObservers = () => {
              var UU;
              TU(), cancelAnimationFrame(aU), null === (UU = qU.terminate) || void 0 === UU || UU.call(qU), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(UU, jU, eU, nU) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const FU = zn(UU, jU, eU, !1),
              OU = function(UU, jU, eU, nU, FU) {
                const OU = [],
                  pU = Object.getOwnPropertyNames(jU.CanvasRenderingContext2D.prototype);
                for (const KU of pU) try {
                  if ("function" != typeof jU.CanvasRenderingContext2D.prototype[KU]) continue;
                  const pU = NU(jU.CanvasRenderingContext2D.prototype, KU, (function(OU) {
                    return function() {
                      for (var pU = arguments.length, TU = new Array(pU), wU = 0; wU < pU; wU++) TU[wU] = arguments[wU];
                      return fe(this.canvas, eU, nU, !0) || setTimeout((() => {
                        let eU;
                        try {
                          eU = An(TU, jU, this, FU)
                        } catch (UU) {
                          return
                        }
                        UU(this.canvas, {
                          type: uU["2D"],
                          property: KU,
                          args: eU
                        })
                      }), 0), OU.apply(this, TU)
                    }
                  }));
                  OU.push(pU)
                } catch (FU) {
                  const pU = Ae(jU.CanvasRenderingContext2D.prototype, KU, {
                    set(jU) {
                      fe(this.canvas, eU, nU, !0) || UU(this.canvas, {
                        type: uU["2D"],
                        property: KU,
                        args: [jU],
                        setter: !0
                      })
                    }
                  });
                  OU.push(pU)
                }
                return () => {
                  OU.forEach((UU => UU()))
                }
              }(this.processMutation.bind(this), UU, jU, eU, nU),
              pU = function(UU, jU, eU, nU, FU) {
                const OU = [];
                return void 0 !== jU.WebGLRenderingContext && OU.push(...fn(jU.WebGLRenderingContext.prototype, uU.WebGL, UU, eU, nU, jU, FU)), void 0 !== jU.WebGL2RenderingContext && OU.push(...fn(jU.WebGL2RenderingContext.prototype, uU.WebGL2, UU, eU, nU, jU, FU)), () => {
                  OU.forEach((UU => UU()))
                }
              }(this.processMutation.bind(this), UU, jU, eU, nU);
            this.resetObservers = () => {
              FU(), OU(), pU()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const UU = jU => {
              this.rafStamps.latestId = jU, this.rafIdTimestamp = requestAnimationFrame(UU)
            };
            this.rafIdTimestamp = requestAnimationFrame(UU)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((UU, jU) => {
              const eU = this.mirror.getId(jU);
              this.flushPendingCanvasMutationFor(jU, eU)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(UU, jU) {
            if (this.frozen || this.locked) return;
            const eU = this.pendingCanvasMutations.get(UU);
            if (!eU || -1 === jU) return;
            const nU = eU.map((UU => function(UU, jU) {
                if (null == UU) return {};
                var eU, nU, FU = function(UU, jU) {
                  if (null == UU) return {};
                  var eU = {};
                  for (var nU in UU)
                    if ({}.hasOwnProperty.call(UU, nU)) {
                      if (jU.includes(nU)) continue;
                      eU[nU] = UU[nU]
                    } return eU
                }(UU, jU);
                if (Object.getOwnPropertySymbols) {
                  var OU = Object.getOwnPropertySymbols(UU);
                  for (nU = 0; OU.length > nU; nU++) jU.includes(eU = OU[nU]) || {}.propertyIsEnumerable.call(UU, eU) && (FU[eU] = UU[eU])
                }
                return FU
              }(UU, pU))),
              {
                type: FU
              } = eU[0];
            this.mutationCb({
              id: jU,
              type: FU,
              commands: nU
            }), this.pendingCanvasMutations.delete(UU)
          }
        },
        En = class {
          constructor(UU) {
            var jU;
            Fj(this, "trackedLinkElements", new WeakSet), Fj(this, "pendingDeferredSheets", new Set), Fj(this, "mutationCb", void 0), Fj(this, "adoptedStyleSheetCb", void 0), Fj(this, "maskAllElementAttributes", void 0), Fj(this, "maskAttributeFn", void 0), Fj(this, "styleMirror", new ce), this.mutationCb = UU.mutationCb, this.adoptedStyleSheetCb = UU.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (jU = UU.maskAllElementAttributes) && void 0 !== jU && jU, this.maskAttributeFn = UU.maskAttributeFn
          }
          attachLinkElement(UU, jU) {
            "_cssText" in jU.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: jU.id,
                attributes: jU.attributes
              }]
            }), this.trackLinkElement(UU)
          }
          beginDeferredLinkInlining(UU, jU) {
            if (-1 === jU || !UU.isConnected) return null;
            let eU = null,
              nU = null;
            try {
              nU = UU.sheet, nU && (eU = function(UU) {
                const jU = [];
                let eU = !1,
                  nU = null;
                const FU = new Map;

                function OU(UU) {
                  const FU = jU.pop();
                  if ("group" === FU.kind) {
                    if (null === UU) {
                      for (; jU.length > 0 && "group" === jU[jU.length - 1].kind;) jU.pop();
                      return void OU(null)
                    }
                    const eU = jU[jU.length - 1];
                    return eU.parts.push(UU), void(eU.index += 1)
                  }
                  if (!FU.importRule) return eU = !0, void(nU = UU);
                  pU(jU[jU.length - 1], FU.importRule, UU)
                }

                function pU(UU, jU, eU) {
                  try {
                    let FU;
                    try {
                      FU = eU || wj(jU)
                    } catch (UU) {
                      FU = jU.cssText
                    }
                    try {
                      var nU;
                      FU && (null === (nU = jU.styleSheet) || void 0 === nU ? void 0 : nU.href) && (FU = Ej(FU, jU.styleSheet.href))
                    } catch (UU) {}
                    FU && UU.parts.push(FU), UU.index += 1
                  } catch (UU) {
                    OU(null)
                  }
                }

                function KU(UU) {
                  const eU = UU.rules[UU.index];
                  if ("sheet" === UU.kind && Jj(eU)) {
                    const nU = FU.get(eU);
                    return null === nU ? (UU.parts.push(eU.cssText), void(UU.index += 1)) : nU ? void jU.push({
                      kind: "sheet",
                      sheet: nU.sheet,
                      rules: nU.rules,
                      sheetHref: nU.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: eU
                    }) : void pU(UU, eU, null)
                  }
                  if (function(UU, eU) {
                      try {
                        const nU = function(UU) {
                          const jU = UU;
                          if (!jU.cssRules || 0 === jU.cssRules.length) return null;
                          if (jU.media && "string" == typeof jU.media.mediaText) return `@media ${jU.media.mediaText} {`;
                          if (Wj(UU)) {
                            if ("number" == typeof jU.type && 1 !== jU.type) return null;
                            const eU = jU.style ? jU.style.cssText : "";
                            return `${UU.selectorText} {${eU?" "+eU:""}`
                          }
                          if ("containerName" in jU) return "string" != typeof jU.containerQuery || jU.containerName && !aj.test(jU.containerName) ? null : `@container ${jU.containerName?`${jU.containerName} `:""}${jU.containerQuery} {`;
                          if ("string" == typeof jU.conditionText) {
                            let nU = "";
                            try {
                              var eU;
                              nU = (null === (eU = UU.constructor) || void 0 === eU ? void 0 : eU.name) || ""
                            } catch (UU) {
                              return null
                            }
                            return "" === nU || "Object" === nU || "CSSSupportsRule" === nU ? `@supports ${jU.conditionText} {` : null
                          }
                          return "string" == typeof jU.name ? "keyText" in jU.cssRules[0] ? aj.test(jU.name) ? `@keyframes ${jU.name} {` : null : "" === jU.name ? "@layer {" : zj.test(jU.name) ? `@layer ${jU.name} {` : null : null
                        }(UU);
                        if (null === nU) return !1;
                        const FU = eU.sheetHref;
                        return jU.push({
                          kind: "group",
                          rules: Array.from(UU.cssRules),
                          sheetHref: FU,
                          index: 0,
                          parts: [],
                          prelude: FU ? Ej(nU, FU) : nU,
                          fixColons: "sheet" === eU.kind && Wj(UU) && UU.selectorText.includes(":")
                        }), !0
                      } catch (UU) {
                        return !1
                      }
                    }(eU, UU)) return;
                  let nU = eU.cssText;
                  "sheet" === UU.kind && Wj(eU) && eU.selectorText.includes(":") && (nU = lj(nU)), UU.parts.push(UU.sheetHref ? Ej(nU, UU.sheetHref) : nU), UU.index += 1
                }
                return function(UU) {
                  try {
                    const eU = UU.rules || UU.cssRules;
                    if (!eU) return !1;
                    xU(eU);
                    let nU = UU.href;
                    !nU && UU.ownerNode && (nU = UU.ownerNode.baseURI);
                    const OU = Array.from(eU);
                    return jU.push({
                        kind: "sheet",
                        sheet: UU,
                        rules: OU,
                        sheetHref: nU,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(UU, jU) {
                        const eU = [{
                          sheet: jU,
                          rules: UU,
                          index: 0
                        }];
                        for (; eU.length > 0;) {
                          const jU = eU[eU.length - 1];
                          if (jU.index >= jU.rules.length) {
                            eU.pop();
                            continue
                          }
                          const nU = jU.rules[jU.index];
                          if (jU.index += 1, !Jj(nU) || FU.has(nU)) continue;
                          let OU = null;
                          try {
                            OU = nU.styleSheet
                          } catch (UU) {
                            FU.set(nU, null);
                            continue
                          }
                          if (OU && !eU.some((UU => UU.sheet === OU))) try {
                            const UU = OU.rules || OU.cssRules;
                            if (!UU) continue;
                            xU(UU);
                            let jU = OU.href;
                            !jU && OU.ownerNode && (jU = OU.ownerNode.baseURI);
                            const pU = Array.from(UU);
                            FU.set(nU, {
                              sheet: OU,
                              rules: pU,
                              sheetHref: jU
                            }), eU.push({
                              sheet: OU,
                              rules: pU,
                              index: 0
                            })
                          } catch (UU) {}
                        }
                      }(OU, UU), !0
                  } catch (UU) {
                    return !1
                  }
                }(UU) || (eU = !0), {
                  advance(UU) {
                    if (eU) return !0;
                    const FU = oU();
                    let pU = UU > 0 ? UU : 1;
                    try {
                      for (; !eU && pU > 0;) {
                        const eU = jU[jU.length - 1];
                        if (eU.index >= eU.rules.length) {
                          let jU = null;
                          try {
                            if ("group" === eU.kind) {
                              const UU = eU.prelude + eU.parts.join("") + "}";
                              jU = eU.fixColons ? lj(UU) : UU
                            } else jU = Tj(eU.parts.join(""))
                          } catch (UU) {}
                          OU(jU)
                        } else {
                          pU -= 1;
                          try {
                            KU(eU)
                          } catch (UU) {
                            OU(null)
                          }
                        }
                      }
                    } catch (UU) {
                      eU = !0, nU = null
                    } finally {
                      PU(oU() - FU)
                    }
                    return eU
                  },
                  text: () => eU ? nU : null,
                  remainingRules() {
                    if (eU) return 0;
                    let UU = 0;
                    for (const eU of jU) UU += eU.rules.length - eU.index;
                    return UU
                  }
                }
              }(nU))
            } catch (UU) {}
            if (!eU || !nU) return jj(), null;
            const FU = eU;
            let OU = !1;
            const pU = {
              sheet: nU,
              invalidate() {
                OU = !0
              }
            };
            this.pendingDeferredSheets.add(pU);
            let KU = !1;
            return {
              advance: eU => {
                if (KU) return !0;
                const TU = oU(),
                  wU = rU();
                let qU = !0;
                try {
                  if (OU) return KU = !0, jj(), !0;
                  if (!FU.advance(eU)) return qU = !1, !1;
                  KU = !0;
                  const pU = FU.text();
                  if (!UU.isConnected) return !0;
                  let TU = null;
                  try {
                    TU = UU.sheet
                  } catch (UU) {}
                  return TU !== nU ? (jj(), !0) : pU ? (this.emitCssTextMutation(UU, jU, pU), !0) : (jj(), !0)
                } finally {
                  qU && this.pendingDeferredSheets.delete(pU), YU(uU = oU() - TU, null != (AU = wU) ? AU : EU) || (kU.totalMs += uU, uU > kU.slowestSliceMs && (kU.slowestSliceMs = uU))
                }
                var uU, AU
              },
              remainingRules: () => FU.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(pU)
              }
            }
          }
          onCssomSheetMutation(UU) {
            if (UU && 0 !== this.pendingDeferredSheets.size)
              for (const jU of this.pendingDeferredSheets) jU.sheet === UU && (this.pendingDeferredSheets.delete(jU), jU.invalidate())
          }
          inlineDeferredLinkElement(UU, jU) {
            var eU;
            null === (eU = this.beginDeferredLinkInlining(UU, jU)) || void 0 === eU || eU.advance(1 / 0)
          }
          emitCssTextMutation(UU, jU, eU) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: jU,
                attributes: {
                  _cssText: Rj({
                    element: UU,
                    name: "_cssText",
                    value: eU,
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
          adoptStyleSheets(UU, jU) {
            if (0 === UU.length) return;
            const eU = {
                id: jU,
                styleIds: []
              },
              nU = [];
            for (const FU of UU) {
              let UU;
              if (this.styleMirror.has(FU)) UU = this.styleMirror.getId(FU);
              else {
                const jU = this.styleMirror.add(FU);
                UU = jU;
                const eU = oU();
                try {
                  vU((() => {
                    try {
                      const UU = FU.rules || FU.cssRules;
                      UU && xU(UU)
                    } catch (UU) {}
                    nU.push({
                      styleId: jU,
                      rules: Array.from(FU.rules || CSSRule, ((UU, jU) => ({
                        rule: Aj(UU, FU.href),
                        index: jU
                      })))
                    })
                  }))
                } finally {
                  PU(oU() - eU)
                }
              }
              eU.styleIds.push(UU)
            }
            nU.length > 0 && (eU.styles = nU), this.adoptedStyleSheetCb(eU)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), vj.forEach((UU => UU.abort())), vj.clear()
          }
          trackStylesheetInLinkElement(UU) {}
        },
        Bn = class {
          constructor() {
            Fj(this, "nodeMap", new WeakMap), Fj(this, "active", !1)
          }
          inOtherBuffer(UU, jU) {
            const eU = this.nodeMap.get(UU);
            return eU && Array.from(eU).some((UU => UU !== jU))
          }
          add(UU, jU) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(UU, (this.nodeMap.get(UU) || new Set).add(jU))
          }
          destroy() {}
        },
        Zn = !1;
      try {
        if (2 !== Array.from([1], (UU => 2 * UU))[0]) {
          var rn;
          const UU = document.createElement("iframe");
          document.body.appendChild(UU), Array.from = (null === (rn = UU.contentWindow) || void 0 === rn ? void 0 : rn.Array.from) || Array.from, document.body.removeChild(UU)
        }
      } catch (UU) {
        console.debug("Unable to override Array.from", UU)
      }
      var Yn = new fj,
        In = new Set([TU.Mutation, TU.MediaInteraction, TU.StyleSheetRule, TU.CanvasMutation, TU.Font, TU.Log, TU.StyleDeclaration, TU.AdoptedStyleSheet]);

      function Gn(UU) {
        const jU = window;
        if ("function" == typeof jU.requestIdleCallback) {
          const eU = jU.requestIdleCallback(UU, {
            timeout: 2e3
          });
          return {
            cancel() {
              var UU;
              return null === (UU = jU.cancelIdleCallback) || void 0 === UU ? void 0 : UU.call(jU, eU)
            }
          }
        }
        const eU = setTimeout(UU, 250);
        return {
          cancel: () => clearTimeout(eU)
        }
      }

      function hn() {
        let UU, jU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          eU = !1,
          FU = !1;
        const {
          emit: OU,
          checkoutEveryNms: pU,
          checkoutEveryNth: wU,
          blockClass: qU = "rr-block",
          blockSelector: uU = null,
          ignoreClass: AU = "rr-ignore",
          ignoreSelector: lU = null,
          maskTextClass: JU = "rr-mask",
          maskTextSelector: WU = null,
          inlineStylesheet: aU = !0,
          inlineStylesheetBudgetRules: zU,
          maskAllInputs: fU,
          maskInputOptions: tU,
          slimDOMOptions: HU,
          maskInputFn: DU,
          maskTextFn: RU,
          maskAllElementAttributes: LU = !1,
          maskAttributeFn: SU,
          hooks: cU,
          packFn: NU,
          sampling: oU = {},
          dataURLOptions: EU = {},
          canvasResolutionScale: BU,
          canvasMasking: rU,
          mousemoveWait: YU,
          recordDOM: IU = !0,
          recordCanvas: GU = !1,
          recordCrossOriginIframes: hU = !1,
          recordAfter: VU = ("DOMContentLoaded" === jU.recordAfter ? jU.recordAfter : "load"),
          userTriggeredOnInput: yU = !1,
          collectFonts: iU = !1,
          inlineImages: gU = !1,
          plugins: QU,
          keepIframeSrcFn: CU = () => !1,
          ignoreCSSAttributes: mU = new Set([]),
          attributeFilter: kU,
          errorHandler: MU
        } = jU;
        ! function(UU) {
          Ee = UU
        }(MU);
        const xU = nU({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, EU),
          vU = !hU || window.parent === window;
        let PU = !1;
        if (!vU) try {
          window.parent.document && (PU = !1)
        } catch (jU) {
          PU = !0
        }
        if (vU && !OU) throw new Error("emit function is required");
        if (!vU && !PU) return () => {};
        void 0 !== YU && void 0 === oU.mousemove && (oU.mousemove = YU), Yn.reset();
        const dU = !0 === fU ? {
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
          } : void 0 !== tU ? tU : {
            password: !0
          },
          jj = ne(void 0 !== HU && HU);
        let nj;
        ! function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in UU && !UU.NodeList.prototype.forEach && (UU.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in UU && !UU.DOMTokenList.prototype.forEach && (UU.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let Fj = 0;
        const Oj = new Map;
        let pj, Kj;
        const Tj = UU => {
          for (const jU of QU || []) jU.eventProcessor && (UU = jU.eventProcessor(UU));
          return NU && !PU && (UU = NU(UU)), UU
        };
        Sn = (UU, jU) => {
          var eU;
          const nU = UU;
          if (nU.timestamp = le(), !(null === (eU = Ve[0]) || void 0 === eU ? void 0 : eU.isFrozen()) || nU.type === KU.FullSnapshot || nU.type === KU.IncrementalSnapshot && In.has(nU.data.source) || Ve.forEach((UU => UU.unfreeze())), vU) null == OU || OU(Tj(nU), jU);
          else if (PU) {
            const UU = {
              type: "rrweb",
              event: Tj(nU),
              origin: window.location.origin,
              isCheckout: jU
            };
            window.parent.postMessage(UU, "*")
          }
          if (nU.type === KU.FullSnapshot) nj = nU, Fj = 0;
          else if (nU.type === KU.IncrementalSnapshot) {
            if (nU.data.source === TU.Mutation && nU.data.isAttachIframe) return;
            Fj++, (wU && Fj >= wU || pU && nU.timestamp - nj.timestamp > pU) && cn(!0)
          }
        };
        const wj = UU => {
            if (UU.removes && UU.removes.length > 0) {
              const jU = UU.adds.length > 0 ? new Set(UU.adds.map((UU => UU.node.id))) : null,
                eU = new Set;
              if (UU.adds.length > 0)
                for (const nU of UU.adds) {
                  const UU = Yn.sG(nU.node.id);
                  UU && "IFRAME" === UU.nodeName && eU.add(UU)
                }
              UU.removes.forEach((UU => {
                let {
                  id: nU
                } = UU;
                if (jU && jU.has(nU)) return;
                const FU = lj.getIframeElementById(nU);
                FU && eU.has(FU) ? lj.forgetIframeId(nU) : (null == pj || pj(nU), lj.removeIframeById(nU))
              })), null == Kj || Kj(), lj.cleanupDetachedIframes()
            }
            Sn({
              type: KU.IncrementalSnapshot,
              data: nU({
                source: TU.Mutation
              }, UU)
            })
          },
          qj = UU => Sn({
            type: KU.IncrementalSnapshot,
            data: nU({
              source: TU.Scroll
            }, UU)
          }),
          uj = UU => Sn({
            type: KU.IncrementalSnapshot,
            data: nU({
              source: TU.CanvasMutation
            }, UU)
          }),
          Aj = new En({
            mutationCb: wj,
            adoptedStyleSheetCb: UU => Sn({
              type: KU.IncrementalSnapshot,
              data: nU({
                source: TU.AdoptedStyleSheet
              }, UU)
            }),
            maskAllElementAttributes: LU,
            maskAttributeFn: SU
          }),
          lj = new Un({
            mirror: Yn,
            mutationCb: wj,
            stylesheetManager: Aj,
            recordCrossOriginIframes: hU,
            wrappedEmit: Sn
          });
        for (const nU of QU || []) nU.getMirror && nU.getMirror({
          nodeMirror: Yn,
          crossOriginIframeMirror: lj.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: lj.crossOriginIframeStyleMirror
        });
        const Jj = new Bn,
          Wj = null == rU ? void 0 : rU.configured;
        Nn = new Xn({
          recordCanvas: GU,
          mutationCb: uj,
          win: window,
          blockClass: qU,
          blockSelector: uU,
          mirror: Yn,
          sampling: oU.canvas,
          dataURLOptions: xU,
          resolutionScale: BU,
          canvasMasking: rU
        });
        const aj = new jn({
          mutationCb: wj,
          scrollCb: qj,
          bypassOptions: {
            blockClass: qU,
            blockSelector: uU,
            maskTextClass: JU,
            maskTextSelector: WU,
            inlineStylesheet: aU,
            maskInputOptions: dU,
            dataURLOptions: xU,
            maskTextFn: RU,
            maskInputFn: DU,
            maskAllElementAttributes: LU,
            maskAttributeFn: SU,
            recordCanvas: GU,
            canvasMaskingConfigured: Wj,
            inlineImages: gU,
            sampling: oU,
            slimDOMOptions: jj,
            iframeManager: lj,
            stylesheetManager: Aj,
            canvasManager: Nn,
            keepIframeSrcFn: CU,
            processedNodeManager: Jj,
            attributeFilter: kU
          },
          mirror: Yn
        });
        cn = function() {
          let jU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (IU) {
            sU(zU);
            try {
              if (Sn({
                  type: KU.Meta,
                  data: {
                    href: window.location.href,
                    width: ae(),
                    height: We()
                  }
                }, jU), eU) return;
              null == UU || UU.cancel(), UU = void 0, Aj.reset(), aj.init(), Ve.forEach((UU => UU.lock()));
              let nU = null,
                FU = [];
              try {
                nU = function(UU, jU) {
                  const {
                    mirror: eU = new fj,
                    blockClass: nU = "rr-block",
                    blockSelector: FU = null,
                    maskTextClass: OU = "rr-mask",
                    maskTextSelector: pU = null,
                    inlineStylesheet: KU = !0,
                    inlineImages: TU = !1,
                    recordCanvas: wU = !1,
                    canvasMaskingConfigured: qU,
                    maskAllInputs: uU = !1,
                    maskTextFn: AU,
                    maskInputFn: lU,
                    maskAllElementAttributes: JU = !1,
                    maskAttributeFn: WU,
                    slimDOM: aU = !1,
                    dataURLOptions: zU,
                    preserveWhiteSpace: fU,
                    onSerialize: tU,
                    onIframeLoad: HU,
                    iframeLoadTimeout: DU,
                    onIframeListenerRegistered: RU,
                    onStylesheetLoad: LU,
                    stylesheetLoadTimeout: SU,
                    keepIframeSrcFn: cU = () => !1,
                    maxDepth: NU,
                    inlineStylesheetBudgetRules: XU
                  } = jU || {}, oU = !0 === uU ? {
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
                  } : !1 === uU ? {
                    password: !0
                  } : uU, EU = ne(aU);
                  sU(XU);
                  try {
                    return ee(UU, {
                      doc: UU,
                      mirror: eU,
                      blockClass: nU,
                      blockSelector: FU,
                      maskTextClass: OU,
                      maskTextSelector: pU,
                      skipChild: !1,
                      inlineStylesheet: KU,
                      maskInputOptions: oU,
                      maskTextFn: AU,
                      maskInputFn: lU,
                      maskAllElementAttributes: JU,
                      maskAttributeFn: WU,
                      slimDOMOptions: EU,
                      dataURLOptions: zU,
                      inlineImages: TU,
                      recordCanvas: wU,
                      canvasMaskingConfigured: qU,
                      preserveWhiteSpace: fU,
                      onSerialize: tU,
                      onIframeLoad: HU,
                      iframeLoadTimeout: DU,
                      onIframeListenerRegistered: RU,
                      onStylesheetLoad: LU,
                      stylesheetLoadTimeout: SU,
                      keepIframeSrcFn: cU,
                      newlyAddedElement: !1,
                      maxDepth: NU
                    })
                  } finally {
                    bU()
                  }
                }(document, {
                  mirror: Yn,
                  blockClass: qU,
                  blockSelector: uU,
                  maskTextClass: JU,
                  maskTextSelector: WU,
                  inlineStylesheet: aU,
                  maskAllInputs: dU,
                  inlineStylesheetBudgetRules: zU,
                  maskTextFn: RU,
                  maskInputFn: DU,
                  maskAllElementAttributes: LU,
                  maskAttributeFn: SU,
                  slimDOM: jj,
                  dataURLOptions: xU,
                  recordCanvas: GU,
                  canvasMaskingConfigured: Wj,
                  inlineImages: gU,
                  onSerialize(UU) {
                    Re(UU, Yn) && lj.addIframe(UU), Le(UU, Yn) && Aj.trackLinkElement(UU), Se(UU) && aj.addShadowRoot(XU.shadowRoot(UU), document)
                  },
                  onIframeLoad(UU, jU) {
                    lj.attachIframe(UU, jU), aj.observeAttachShadow(UU)
                  },
                  onIframeListenerRegistered(UU, jU) {
                    lj.registerLoadListenerDisposer(UU, jU)
                  },
                  onStylesheetLoad(UU, jU) {
                    Aj.attachLinkElement(UU, jU)
                  },
                  keepIframeSrcFn: CU
                })
              } finally {
                FU = Uj()
              }
              if (eU) return;
              if (!nU) return console.warn("Failed to snapshot the document");
              if (Sn({
                  type: KU.FullSnapshot,
                  data: {
                    node: nU,
                    initialOffset: Je(window)
                  }
                }, jU), eU) return;
              if (Ve.forEach((UU => UU.unlock())), Nn.onFullSnapshot(), FU.length) {
                const jU = function(UU, jU, eU) {
                  let nU = !1,
                    FU = null,
                    OU = 0,
                    pU = null;
                  const KU = () => null !== pU || UU.length > OU,
                    TU = () => {
                      const eU = UU[OU];
                      UU[OU] = null, OU += 1, eU && Ke((() => {
                        pU = jU.beginDeferredLinkInlining(eU, Yn.getId(eU))
                      }))
                    },
                    wU = () => {
                      if (!pU) return;
                      const UU = pU;
                      let jU = !0;
                      Ke((() => {
                        jU = UU.advance(200)
                      })), jU && (pU = null)
                    },
                    qU = UU => {
                      if (FU = null, nU) return;
                      let jU = 0;
                      do {
                        try {
                          pU || TU(), wU()
                        } catch (UU) {
                          null == pU || pU.discard(), pU = null, ej(1)
                        }
                        jU += 1
                      } while (!nU && KU() && (UU ? !UU.didTimeout && UU.timeRemaining() > 5 : 10 > jU));
                      nU || (KU() ? FU = Gn(qU) : eU())
                    };
                  return FU = Gn(qU), {
                    cancel() {
                      nU = !0, null == pU || pU.discard(), pU = null, null == FU || FU.cancel(), FU = null
                    },
                    flush() {
                      if (nU) return;
                      nU = !0, null == FU || FU.cancel(), FU = null;
                      let jU = 0,
                        qU = 0;
                      for (; KU() && 50 > jU;) {
                        pU || TU();
                        const eU = pU;
                        if (eU)
                          if (Math.floor(eU.remainingRules() / 200) + 1 > 50 - jU) eU.discard(), pU = null, qU += 1;
                          else {
                            try {
                              wU()
                            } catch (UU) {
                              null == pU || pU.discard(), pU = null, qU += 1
                            }
                            jU += 1
                          }
                      }
                      if (KU() || qU > 0) {
                        let jU = qU + (null !== pU ? 1 : 0);
                        for (let eU = OU; UU.length > eU; eU++) null !== UU[eU] && (jU += 1);
                        ej(jU), null == pU || pU.discard(), pU = null
                      }
                      eU()
                    }
                  }
                }(FU, Aj, (() => {
                  UU === jU && (UU = void 0)
                }));
                UU = jU
              }
              hU && lj.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Aj.adoptStyleSheets(document.adoptedStyleSheets, Yn.getId(document))
            } finally {
              bU()
            }
          }
        };
        try {
          const jU = [];
          jU.push(Oe("pagehide", (() => {
            try {
              null == UU || UU.flush()
            } catch (jU) {}
            UU = void 0
          }), window));
          for (const UU of ["visibilitychange", "freeze", "resume"]) jU.push(Oe(UU, ZU, document));
          pj = UU => {
            const eU = Oj.get(UU);
            eU && (eU.forEach((UU => {
              Ke(UU);
              const eU = jU.indexOf(UU); - 1 !== eU && jU.splice(eU, 1)
            })), Oj.delete(UU))
          }, Kj = () => {
            for (const [jU] of Oj) {
              const eU = Yn.sG(jU);
              if (eU) try {
                eU.contentDocument && eU.contentDocument.defaultView || null == pj || pj(jU)
              } catch (UU) {
                null == pj || pj(jU)
              } else null == pj || pj(jU)
            }
          };
          const OU = UU => {
            var jU;
            return he(xe)({
              mutationCb: wj,
              mousemoveCb: (UU, jU) => Sn({
                type: KU.IncrementalSnapshot,
                data: {
                  source: jU,
                  positions: UU
                }
              }),
              mouseInteractionCb: UU => Sn({
                type: KU.IncrementalSnapshot,
                data: nU({
                  source: TU.MouseInteraction
                }, UU)
              }),
              scrollCb: qj,
              viewportResizeCb: UU => Sn({
                type: KU.IncrementalSnapshot,
                data: nU({
                  source: TU.ViewportResize
                }, UU)
              }),
              inputCb: UU => Sn({
                type: KU.IncrementalSnapshot,
                data: nU({
                  source: TU.Input
                }, UU)
              }),
              mediaInteractionCb: UU => Sn({
                type: KU.IncrementalSnapshot,
                data: nU({
                  source: TU.MediaInteraction
                }, UU)
              }),
              styleSheetRuleCb: UU => Sn({
                type: KU.IncrementalSnapshot,
                data: nU({
                  source: TU.StyleSheetRule
                }, UU)
              }),
              styleDeclarationCb: UU => Sn({
                type: KU.IncrementalSnapshot,
                data: nU({
                  source: TU.StyleDeclaration
                }, UU)
              }),
              canvasMutationCb: uj,
              fontCb: UU => Sn({
                type: KU.IncrementalSnapshot,
                data: nU({
                  source: TU.Font
                }, UU)
              }),
              selectionCb(UU) {
                Sn({
                  type: KU.IncrementalSnapshot,
                  data: nU({
                    source: TU.Selection
                  }, UU)
                })
              },
              customElementCb(UU) {
                Sn({
                  type: KU.IncrementalSnapshot,
                  data: nU({
                    source: TU.CustomElement
                  }, UU)
                })
              },
              blockClass: qU,
              ignoreClass: AU,
              ignoreSelector: lU,
              maskTextClass: JU,
              maskTextSelector: WU,
              maskInputOptions: dU,
              inlineStylesheet: aU,
              sampling: oU,
              recordDOM: IU,
              recordCanvas: GU,
              canvasMaskingConfigured: Wj,
              inlineImages: gU,
              userTriggeredOnInput: yU,
              collectFonts: iU,
              doc: UU,
              maskInputFn: DU,
              maskTextFn: RU,
              maskAllElementAttributes: LU,
              maskAttributeFn: SU,
              keepIframeSrcFn: CU,
              blockSelector: uU,
              slimDOMOptions: jj,
              dataURLOptions: xU,
              mirror: Yn,
              iframeManager: lj,
              stylesheetManager: Aj,
              shadowDomManager: aj,
              processedNodeManager: Jj,
              canvasManager: Nn,
              ignoreCSSAttributes: mU,
              attributeFilter: kU,
              plugins: (null == QU || null === (jU = QU.filter((UU => UU.observer))) || void 0 === jU ? void 0 : jU.map((UU => ({
                name: UU.name,
                observer: UU.observer,
                options: UU.options,
                callback: jU => Sn({
                  type: KU.Plugin,
                  data: {
                    plugin: UU.name,
                    payload: jU
                  }
                })
              })))) || []
            }, cU)
          };
          lj.addLoadListener((UU => {
            try {
              const eU = Yn.getId(UU),
                nU = OU(UU.contentDocument);
              if ("function" == typeof nU && (jU.push(nU), -1 !== eU)) {
                let UU = Oj.get(eU);
                UU || (UU = new Set, Oj.set(eU, UU)), UU.add(nU)
              }
            } catch (jU) {
              console.warn(jU)
            }
          })), lj.addPageHideListener((UU => {
            const jU = Yn.getId(UU);
            null == pj || pj(jU), Qe(UU)
          }));
          let pU = -1;
          const wU = UU => Sn({
              type: KU.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: UU
              }
            }),
            zU = () => {
              var UU, jU, eU, nU;
              const FU = document,
                OU = null !== (UU = null !== (jU = null !== (eU = null !== (nU = FU.fullscreenElement) && void 0 !== nU ? nU : FU.webkitFullscreenElement) && void 0 !== eU ? eU : FU.mozFullScreenElement) && void 0 !== jU ? jU : FU.msFullscreenElement) && void 0 !== UU ? UU : null,
                KU = OU ? Yn.getId(OU) : -1;
              KU !== pU && (-1 !== pU && wU({
                id: pU,
                enter: !1
              }), pU = KU, -1 !== KU && wU({
                id: KU,
                enter: !0
              }))
            },
            fU = () => {
              if (eU || FU) return;
              if (FU = !0, cn(), eU) return;
              const UU = OU(document);
              eU ? "function" == typeof UU && Te([UU]) : ("function" == typeof UU && jU.push(UU), jU.push(Oe("fullscreenchange", zU)), jU.push(Oe("webkitfullscreenchange", zU)), jU.push(Oe("mozfullscreenchange", zU)), jU.push(Oe("MSFullscreenChange", zU)), Zn = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? fU() : (jU.push(Oe("DOMContentLoaded", (() => {
            Sn({
              type: KU.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === VU && setTimeout(fU, 0)
          }))), jU.push(Oe("load", (() => {
            Sn({
              type: KU.Load,
              data: {}
            }), "load" === VU && fU()
          }), window))), () => {
            eU = !0;
            try {
              null == UU || UU.flush()
            } catch (jU) {}
            UU = void 0, Te(jU), Jj.destroy(), lj.removeLoadListener(), lj.destroy(), Oj.clear(), aj.reset(), Yn.reset(), Zn = !1, Ee = void 0
          }
        } catch (jU) {
          console.warn(jU)
        }
      }
      hn.addCustomEvent = (UU, jU) => {
        if (!Zn) throw new Error("please add custom event after start recording");
        Sn({
          type: KU.Custom,
          data: {
            tag: UU,
            payload: jU
          }
        })
      }, hn.freezePage = () => {
        Ve.forEach((UU => UU.freeze()))
      }, hn.takeFullSnapshot = UU => {
        if (!Zn) throw new Error("please take full snapshot after start recording");
        cn(UU)
      }, hn.isRecording = () => Zn, hn.mirror = Yn, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Vn = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Vn.source}`, "i"), new RegExp(Vn.source, "gi"), "0".repeat(32), "0".repeat(16);
      var yn = Object.create(null);

      function gn(UU) {
        return gn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
          return typeof UU
        } : function(UU) {
          return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
        }, gn(UU)
      }

      function Qn(UU, jU, eU) {
        return (jU = function(UU) {
          var jU = function(UU) {
            if ("object" != gn(UU) || !UU) return UU;
            var jU = UU[Symbol.toPrimitive];
            if (void 0 !== jU) {
              var eU = jU.call(UU, "string");
              if ("object" != gn(eU)) return eU;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(UU)
          }(UU);
          return "symbol" == gn(jU) ? jU : jU + ""
        }(jU)) in UU ? Object.defineProperty(UU, jU, {
          value: eU,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : UU[jU] = eU, UU
      }
      yn.Node = Object.create(null), yn.ShadowRoot = Object.create(null), yn.MutationObserver = Object.create(null), yn.Element = Object.create(null);
      var Cn = class {
          constructor(UU) {
            Qn(this, "fileName", void 0), Qn(this, "functionName", void 0), Qn(this, "lineNumber", void 0), Qn(this, "columnNumber", void 0), this.fileName = UU.fileName || "", this.functionName = UU.functionName || "", this.lineNumber = UU.lineNumber, this.columnNumber = UU.columnNumber
          }
          toString() {
            const UU = this.lineNumber || "",
              jU = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${UU}:${jU})` : `${this.fileName}:${UU}:${jU}`
          }
        },
        mn = /(^|@)\S+:\d+/,
        kn = /^\s*at .*(\S+:\d+|\(native\))/m,
        sn = /^(eval@)?(\[native code])?$/,
        bn = {
          parse(UU) {
            return UU ? void 0 !== UU.stacktrace || void 0 !== UU["opera#sourceloc"] ? this.parseOpera(UU) : UU.stack && UU.stack.match(kn) ? this.parseV8OrIE(UU) : UU.stack ? this.parseFFOrSafari(UU) : [] : []
          },
          extractLocation(UU) {
            if (-1 === UU.indexOf(":")) return [UU];
            const jU = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(UU.replace(/[()]/g, ""));
            if (!jU) throw new Error(`Cannot parse given url: ${UU}`);
            return [jU[1], jU[2] || void 0, jU[3] || void 0]
          },
          parseV8OrIE(UU) {
            return UU.stack.split("\n").filter((function(UU) {
              return !!UU.match(kn)
            }), this).map((function(UU) {
              UU.indexOf("(eval ") > -1 && (UU = UU.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let jU = UU.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const eU = jU.match(/ (\((.+):(\d+):(\d+)\)$)/);
              jU = eU ? jU.replace(eU[0], "") : jU;
              const nU = jU.split(/\s+/).slice(1),
                FU = this.extractLocation(eU ? eU[1] : nU.pop());
              return new Cn({
                functionName: nU.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(FU[0]) > -1 ? void 0 : FU[0],
                lineNumber: FU[1],
                columnNumber: FU[2]
              })
            }), this)
          },
          parseFFOrSafari(UU) {
            return UU.stack.split("\n").filter((function(UU) {
              return !UU.match(sn)
            }), this).map((function(UU) {
              if (UU.indexOf(" > eval") > -1 && (UU = UU.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === UU.indexOf("@") && -1 === UU.indexOf(":")) return new Cn({
                functionName: UU
              });
              {
                const jU = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  eU = UU.match(jU),
                  nU = eU && eU[1] ? eU[1] : void 0,
                  FU = this.extractLocation(UU.replace(jU, ""));
                return new Cn({
                  functionName: nU,
                  fileName: FU[0],
                  lineNumber: FU[1],
                  columnNumber: FU[2]
                })
              }
            }), this)
          },
          parseOpera(UU) {
            return !UU.stacktrace || UU.message.indexOf("\n") > -1 && UU.message.split("\n").length > UU.stacktrace.split("\n").length ? this.parseOpera9(UU) : UU.stack ? this.parseOpera11(UU) : this.parseOpera10(UU)
          },
          parseOpera9(UU) {
            const jU = /Line (\d+).*script (?:in )?(\S+)/i,
              eU = UU.message.split("\n"),
              nU = [];
            for (let FU = 2, OU = eU.length; OU > FU; FU += 2) {
              const UU = jU.exec(eU[FU]);
              UU && nU.push(new Cn({
                fileName: UU[2],
                lineNumber: parseFloat(UU[1])
              }))
            }
            return nU
          },
          parseOpera10(UU) {
            const jU = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              eU = UU.stacktrace.split("\n"),
              nU = [];
            for (let FU = 0, OU = eU.length; OU > FU; FU += 2) {
              const UU = jU.exec(eU[FU]);
              UU && nU.push(new Cn({
                functionName: UU[3] || void 0,
                fileName: UU[2],
                lineNumber: parseFloat(UU[1])
              }))
            }
            return nU
          },
          parseOpera11(UU) {
            return UU.stack.split("\n").filter((function(UU) {
              return !!UU.match(mn) && !UU.match(/^Error created at/)
            }), this).map((function(UU) {
              const jU = UU.split("@"),
                eU = this.extractLocation(jU.pop());
              return new Cn({
                functionName: (jU.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: eU[0],
                lineNumber: eU[1],
                columnNumber: eU[2]
              })
            }), this)
          }
        };

      function Mn(UU) {
        if (!UU || !UU.outerHTML) return "";
        let jU = "";
        for (; UU.parentElement;) {
          let eU = UU.localName;
          if (!eU) break;
          eU = eU.toLowerCase();
          const nU = UU.parentElement,
            FU = [];
          if (nU.children && nU.children.length > 0)
            for (let UU = 0; nU.children.length > UU; UU++) {
              const jU = nU.children[UU];
              jU.localName && jU.localName.toLowerCase && jU.localName.toLowerCase() === eU && FU.push(jU)
            }
          FU.length > 1 && (eU += `:eq(${FU.indexOf(UU)})`), jU = eU + (jU ? ">" + jU : ""), UU = nU
        }
        return jU
      }

      function xn(UU) {
        return Array.isArray(UU)
      }

      function vn(UU) {
        return "object" == typeof UU && null !== UU && !xn(UU)
      }

      function Pn(UU, jU) {
        if (0 === jU) return !0;
        const eU = Object.keys(UU);
        for (const nU of eU)
          if (vn(UU[nU]) && Pn(UU[nU], jU - 1)) return !0;
        return !1
      }

      function dn(UU, jU) {
        const eU = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(eU, jU);
        const nU = [],
          FU = [];
        return JSON.stringify(UU, (function(UU, jU) {
          if (nU.length > 0) {
            const eU = nU.indexOf(this);
            ~eU ? nU.splice(eU + 1) : nU.push(this), ~eU ? FU.splice(eU, 1 / 0, UU) : FU.push(UU), ~nU.indexOf(jU) && (jU = nU[0] === jU ? "[Circular ~]" : "[Circular ~." + FU.slice(0, nU.indexOf(jU)).join(".") + "]")
          } else nU.push(jU);
          if (null === jU) return jU;
          if (void 0 === jU) return "undefined";
          if (vn(OU = jU) && Object.keys(OU).length > eU.numOfKeysLimit || "function" == typeof OU || vn(OU) && Pn(OU, eU.depthOfLimit)) return function(UU) {
            let jU = UU.toString();
            return eU.stringLengthLimit && jU.length > eU.stringLengthLimit && (jU = `${jU.slice(0,eU.stringLengthLimit)}...`), jU
          }(jU);
          var OU;
          if ("bigint" == typeof jU) return jU.toString() + "n";
          if (jU instanceof Event) {
            const UU = {};
            for (const eU in jU) {
              const nU = jU[eU];
              UU[eU] = xn(nU) ? Mn(nU.length ? nU[0] : null) : nU
            }
            return UU
          }
          return jU instanceof Node ? jU instanceof HTMLElement ? jU ? jU.outerHTML : "" : jU.nodeName : jU instanceof Error ? jU.stack ? jU.stack + "\nEnd of stack for Error object" : jU.name + ": " + jU.message : jU
        }))
      }
      var UF = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function jF(UU, jU, eU) {
        const nU = eU ? Object.assign({}, UF, eU) : UF,
          FU = nU.logger;
        if (!FU) return () => {};
        let OU;
        OU = "string" == typeof FU ? jU[FU] : FU;
        let pU = 0,
          KU = !1,
          TU = !0;
        const wU = [];
        if (nU.level.includes("error")) {
          const eU = jU => {
            const eU = jU.message;
            UU({
              level: "error",
              trace: bn.parse(jU.error).map((UU => UU.toString())),
              payload: [dn(eU, nU.stringifyOptions)]
            })
          };
          jU.addEventListener("error", eU), wU.push((() => {
            jU.removeEventListener("error", eU)
          }));
          const FU = jU => {
            let eU, FU;
            jU.reason instanceof Error ? (eU = jU.reason, FU = [dn(`Uncaught (in promise) ${eU.name}: ${eU.message}`, nU.stringifyOptions)]) : (eU = new Error, FU = [dn("Uncaught (in promise)", nU.stringifyOptions), dn(jU.reason, nU.stringifyOptions)]), UU({
              level: "error",
              trace: bn.parse(eU).map((UU => UU.toString())),
              payload: FU
            })
          };
          jU.addEventListener("unhandledrejection", FU), wU.push((() => {
            jU.removeEventListener("unhandledrejection", FU)
          }))
        }
        for (const uU of nU.level) wU.push(qU(OU, uU));
        return () => {
          TU = !1, wU.forEach((UU => UU()))
        };

        function qU(jU, eU) {
          return jU[eU] ? function(FU, OU) {
            try {
              if (!(OU in FU)) return () => {};
              const wU = FU[OU],
                qU = {
                  next: wU
                },
                uU = (FU => function() {
                  for (var OU = arguments.length, wU = new Array(OU), qU = 0; qU < OU; qU++) wU[qU] = arguments[qU];
                  if (FU.apply(jU, wU), TU && !("assert" === eU && wU[0] || KU)) {
                    KU = !0;
                    try {
                      const jU = bn.parse(new Error).map((UU => UU.toString())).splice(1),
                        FU = ("assert" === eU ? wU.slice(1) : wU).map((UU => dn(UU, nU.stringifyOptions)));
                      pU++, nU.lengthThreshold > pU ? UU({
                        level: eU,
                        trace: jU,
                        payload: FU
                      }) : pU === nU.lengthThreshold && UU({
                        level: "warn",
                        trace: [],
                        payload: [dn("The number of log records reached the threshold.")]
                      })
                    } catch (UU) {
                      FU.apply(jU, ["rrweb logger error:", UU, ...wU])
                    } finally {
                      KU = !1
                    }
                  }
                })((function() {
                  for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
                  return qU.next.apply(this, jU)
                }));
              return "function" == typeof uU && (uU.prototype = uU.prototype || {}, Object.defineProperties(uU, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: wU
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: qU
                }
              })), FU[OU] = uU, () => {
                if (FU[OU] === uU) return void(FU[OU] = qU.next);
                const UU = UU => {
                  var jU;
                  return "function" == typeof UU ? null !== (jU = UU.__rrweb_layer__) && void 0 !== jU ? jU : UU.__posthog_layer__ : void 0
                };
                let jU = FU[OU],
                  eU = UU(jU);
                for (; eU;) {
                  if (eU.next === uU) return void(eU.next = qU.next);
                  jU = eU.next, eU = UU(jU)
                }
              }
            } catch (UU) {
              return () => {}
            }
          }(jU, eU) : () => {}
        }
      }
      const eF = "u" > typeof window ? window : void 0,
        nF = "u" > typeof globalThis ? globalThis : eF,
        FF = null == nF ? void 0 : nF.document,
        OF = null == nF ? void 0 : nF.location;
      null != nF && nF.XMLHttpRequest && new nF.XMLHttpRequest;
      const pF = "undefined" != typeof globalThis ? globalThis : eF;
      pF && "undefined" == typeof self && (pF.self = pF), pF && "undefined" == typeof File && (pF.File = function() {});
      const KF = null != eF ? eF : {},
        TF = Object.prototype,
        wF = TF.hasOwnProperty,
        qF = TF.toString,
        uF = Array.isArray || function(UU) {
          return "[object Array]" === qF.call(UU)
        },
        AF = UU => "function" == typeof UU,
        lF = UU => UU === Object(UU) && !uF(UU),
        JF = UU => void 0 === UU,
        WF = UU => "[object String]" == qF.call(UU),
        aF = UU => null === UU,
        zF = UU => JF(UU) || aF(UU),
        fF = UU => "[object Number]" == qF.call(UU) && UU == UU,
        tF = UU => "[object Boolean]" === qF.call(UU),
        HF = UU => UU instanceof FormData;

      function DF(UU, jU, eU, nU, FU) {
        return jU > eU && (nU.warn("min cannot be greater than max."), jU = eU), fF(UU) ? UU > eU ? (nU.warn(" cannot be  greater than max: " + eU + ". Using max value instead."), eU) : jU > UU ? (nU.warn(" cannot be less than min: " + jU + ". Using min value instead."), jU) : UU : (nU.warn(" must be a number. using max or fallback. max: " + eU + ", fallback: " + FU), DF(null != FU ? FU : eU, jU, eU, nU))
      }
      var RF = class {
        constructor(UU) {
          this.C = {}, this.I = UU.I, this.R = DF(UU.bucketSize, 0, 100, UU.A), this.$ = DF(UU.refillRate, 0, this.R, UU.A), this.O = DF(UU.refillInterval, 0, 864e5, UU.A)
        }
        F(UU, jU) {
          const eU = Math.floor((jU - UU.lastAccess) / this.O);
          eU > 0 && (UU.tokens = Math.min(UU.tokens + eU * this.$, this.R), UU.lastAccess = UU.lastAccess + eU * this.O)
        }
        consumeRateLimit(UU) {
          var jU;
          const eU = Date.now(),
            nU = String(UU);
          let FU = this.C[nU];
          return FU ? this.F(FU, eU) : (FU = {
            tokens: this.R,
            lastAccess: eU
          }, this.C[nU] = FU), 0 === FU.tokens || (FU.tokens--, 0 === FU.tokens && (null === (jU = this.I) || void 0 === jU || jU.call(this, UU)), 0 === FU.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function LF(UU) {
        return UU ? UU.split("#")[0] : UU
      }
      const SF = "NativeGzipValidationError";
      let cF;
      const NF = UU => {
          throw function(UU, jU) {
            const eU = new Error(jU);
            try {
              Object.defineProperty(eU, "name", {
                value: UU,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (UU) {}
            return eU
          }(SF, `Native gzip produced invalid output: ${UU}`)
        },
        XF = (oF = OU((function*(UU, jU) {
          18 > UU.size && NF("too-short");
          const eU = new Uint8Array(yield UU.slice(0, 10).arrayBuffer());
          var nU;
          (2 > (nU = eU).length || 31 !== nU[0] || 139 !== nU[1] || 8 !== eU[2]) && NF("invalid-header");
          const FU = new DataView(yield UU.slice(UU.size - 8).arrayBuffer());
          FU.getUint32(0, !0) !== (UU => {
            const jU = (() => {
              if (cF) return cF;
              cF = [];
              for (let UU = 0; 256 > UU; UU++) {
                let jU = UU;
                for (let UU = 0; 8 > UU; UU++) jU = 1 & jU ? 3988292384 ^ jU >>> 1 : jU >>> 1;
                cF[UU] = jU >>> 0
              }
              return cF
            })();
            let eU = 4294967295;
            for (let nU = 0; UU.length > nU; nU++) eU = jU[255 & (eU ^ UU[nU])] ^ eU >>> 8;
            return (4294967295 ^ eU) >>> 0
          })(jU) && NF("invalid-crc");
          const OU = jU.length >>> 0;
          FU.getUint32(4, !0) !== OU && NF("invalid-size")
        })), function(UU, jU) {
          return oF.apply(this, arguments)
        });
      var oF;

      function EF() {
        return EF = OU((function*(UU) {
          let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            eU = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const jU = (new TextEncoder).encode(UU),
              eU = new globalThis.CompressionStream("gzip"),
              FU = eU.writable.getWriter(),
              pU = FU.write(jU).then((() => FU.close())).catch((nU = OU((function*(UU) {
                try {
                  yield FU.abort(UU)
                } catch (UU) {}
                throw UU
              })), function(UU) {
                return nU.apply(this, arguments)
              })),
              KU = new Response(eU.readable).blob(),
              [TU] = yield Promise.all([KU, pU]);
            return yield XF(TU, jU), TU
          } catch (UU) {
            if (null == eU ? void 0 : eU.rethrow) throw UU;
            return jU && console.error("Failed to gzip compress data", UU), null
          }
          var nU
        })), EF.apply(this, arguments)
      }
      const BF = "0.9.4",
        ZF = {
          DEBUG: !1,
          LIB_VERSION: BF,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: BF
        },
        rF = function(UU) {
          let {
            debugEnabled: jU
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const eU = {
            N(eU) {
              let nU;
              try {
                nU = typeof window > "u" ? void 0 : window
              } catch (UU) {
                return
              }
              for (var FU = arguments.length, OU = new Array(FU > 1 ? FU - 1 : 0), pU = 1; pU < FU; pU++) OU[pU - 1] = arguments[pU];
              nU && (ZF.DEBUG || nU.POSTHOG_DEBUG || jU) && !JF(nU.console) && nU.console && ("__rrweb_original__" in nU.console[eU] ? nU.console[eU].__rrweb_original__ : nU.console[eU])(UU, ...OU)
            },
            debug() {
              for (var UU = arguments.length, jU = new Array(UU), nU = 0; nU < UU; nU++) jU[nU] = arguments[nU];
              eU.N("debug", ...jU)
            },
            info() {
              for (var UU = arguments.length, jU = new Array(UU), nU = 0; nU < UU; nU++) jU[nU] = arguments[nU];
              eU.N("log", ...jU)
            },
            warn() {
              for (var UU = arguments.length, jU = new Array(UU), nU = 0; nU < UU; nU++) jU[nU] = arguments[nU];
              eU.N("warn", ...jU)
            },
            error() {
              for (var UU = arguments.length, jU = new Array(UU), nU = 0; nU < UU; nU++) jU[nU] = arguments[nU];
              eU.N("error", ...jU)
            },
            critical() {
              for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
              console.error(UU, ...eU)
            },
            uninitializedWarning(UU) {
              eU.error(`You must initialize PostHog before calling ${UU}`)
            },
            createLogger: (jU, eU) => rF(`${UU} ${jU}`, eU)
          };
          return eU
        },
        YF = rF("[PostHog.js]"),
        IF = YF.createLogger;

      function GF(UU, jU) {
        if (!zF(UU))
          if (uF(UU)) UU.forEach(jU);
          else if (HF(UU)) UU.forEach(((UU, eU) => jU(UU, eU)));
        else
          for (const eU in UU) wF.call(UU, eU) && jU(UU[eU], eU)
      }

      function hF(UU, jU, eU, nU) {
        const {
          capture: FU = !1,
          passive: OU = !0
        } = null != nU ? nU : {};
        null == UU || UU.addEventListener(jU, eU, {
          capture: FU,
          passive: OU
        })
      }
      const VF = ["localhost", "127.0.0.1"],
        yF = UU => {
          const jU = null == FF ? void 0 : FF.createElement("a");
          return JF(jU) ? null : (jU.href = UU, jU)
        },
        iF = () => {},
        gF = UU => {
          var jU;
          if (AF(UU)) return null !== (jU = UU.__posthog_layer__) && void 0 !== jU ? jU : UU.__rrweb_layer__
        };

      function QF(UU, jU, eU) {
        try {
          if (!(jU in UU)) return iF;
          const nU = {
              next: UU[jU]
            },
            FU = eU((function() {
              for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
              return nU.next.apply(this, jU)
            }));
          return AF(FU) && (FU.prototype = FU.prototype || {}, Object.defineProperties(FU, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: nU
            }
          })), UU[jU] = FU, () => {
            if (UU[jU] === FU) return void(UU[jU] = nU.next);
            let eU = UU[jU],
              OU = gF(eU);
            for (; OU;) {
              if (OU.next === FU) return void(OU.next = nU.next);
              eU = OU.next, OU = gF(eU)
            }
          }
        } catch (UU) {
          return iF
        }
      }

      function CF(UU, jU) {
        var eU;
        const nU = function(UU) {
            try {
              return "string" == typeof UU ? new URL(UU).hostname : "url" in UU ? new URL(UU.url).hostname : UU.hostname
            } catch (UU) {
              return null
            }
          }(UU),
          FU = {
            hostname: nU,
            isHostDenied: !1
          };
        if (!(null === (eU = jU.payloadHostDenyList) || void 0 === eU ? void 0 : eU.length) || !(null == nU ? void 0 : nU.trim().length)) return FU;
        for (const OU of jU.payloadHostDenyList)
          if (nU.endsWith(OU)) return {
            hostname: nU,
            isHostDenied: !0
          };
        return FU
      }

      function mF(UU) {
        var jU;
        const eU = null == eF || null === (jU = eF.location) || void 0 === jU ? void 0 : jU.href;
        return JF(eU) ? void 0 : function(UU, jU) {
          var eU;
          const nU = null == UU || null === (eU = UU.config) || void 0 === eU ? void 0 : eU.get_current_url;
          if (!AF(nU)) return jU;
          try {
            const UU = nU(jU);
            return WF(UU) && UU ? UU : jU
          } catch (UU) {
            return YF.error("Error in get_current_url, falling back to window.location.href", UU), jU
          }
        }(UU, eU)
      }
      const kF = "$stored_person_properties",
        sF = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        bF = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        MF = [16, 15, 14, 13],
        xF = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        vF = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        PF = /[0-9A-Za-z_]/;

      function dF(UU) {
        let jU = 0,
          eU = !1;
        for (let nU = UU.length - 1; nU >= 0; nU--) {
          let FU = UU.charCodeAt(nU) - 48;
          eU && (FU *= 2, FU > 9 && (FU -= 9)), jU += FU, eU = !eU
        }
        return jU % 10 == 0
      }
      const UO = 1e6;

      function jO(UU) {
        var jU;
        return Math.min(UO, null !== (jU = UU.payloadSizeLimitBytes) && void 0 !== jU ? jU : UO)
      }
      const eO = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: UU => UU,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: UO,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        nO = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        FO = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        OO = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        pO = UU => {
          zF(UU) || GF(Object.keys(UU), (jU => {
            (UU => {
              const jU = UU.toLowerCase();
              return nO.includes(jU) || OO.some((UU => jU.includes(UU)))
            })(jU) && (UU[jU] = "redacted")
          }))
        },
        KO = ["/s/", "/e/", "/i/"];

      function TO(UU, jU, eU, nU) {
        if (zF(UU)) return UU;
        let FU = (null == jU ? void 0 : jU["content-length"]) || function(UU) {
          return new Blob([UU]).size
        }(UU);
        return WF(FU) && (FU = parseInt(FU)), FU > eU ? `[SessionRecording] ${nU} body too large to record (${FU} bytes)` : UU
      }

      function wO(UU, jU) {
        if (zF(UU)) return UU;
        let eU = UU;
        return function(UU) {
          let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (zF(UU)) return !1;
          if (WF(UU)) {
            if (UU = UU.trim(), jU ? sF.test((UU || "").replace(/[- ]/g, "")) : function(UU) {
                let jU;
                for (bF.lastIndex = 0; jU = bF.exec(UU);) {
                  const UU = jU[2];
                  if (!UU) continue;
                  const eU = UU.replace(/[- ]/g, "");
                  for (let jU = 0; eU.length > jU; jU++)
                    for (const UU of MF) {
                      const nU = jU + UU;
                      if (eU.length >= nU) {
                        const UU = eU.slice(jU, nU);
                        if (sF.test(UU) && dF(UU)) return !0
                      }
                    }
                }
                return !1
              }(UU)) return !1;
            if (jU ? xF.test(UU) : function(UU) {
                let jU;
                for (vF.lastIndex = 0; jU = vF.exec(UU);) {
                  const UU = jU[1],
                    eU = jU[3];
                  if (!(UU && eU && PF.test(UU) && PF.test(eU))) return !0
                }
                return !1
              }(UU)) return !1
          }
          return !0
        }(eU, !1) || (eU = "[SessionRecording] " + jU + " body redacted"), GF(FO, (UU => {
          (null == eU ? void 0 : eU.length) && -1 !== (null == eU ? void 0 : eU.indexOf(UU)) && (eU = "[SessionRecording] " + jU + " body redacted as might contain: " + UU)
        })), eU
      }
      const qO = new WeakSet,
        uO = IF("[Recorder]"),
        AO = UU => "navigation" === UU.entryType,
        lO = UU => "resource" === UU.entryType,
        JO = () => {};

      function WO(UU, jU) {
        var eU;
        return AO(jU) && "complete" === (null === (eU = UU.document) || void 0 === eU ? void 0 : eU.readyState) && jU.loadEventEnd > 0
      }

      function aO(UU, jU) {
        return jU.recordInitialRequests ? UU.performance.getEntries().filter((eU => WO(UU, eU) || lO(eU) && jU.initiatorTypes.includes(eU.initiatorType))) : jU.performanceEntryTypeToObserve.includes("navigation") ? function(UU) {
          var jU;
          return "complete" !== (null === (jU = UU.document) || void 0 === jU ? void 0 : jU.readyState) ? [] : UU.performance.getEntriesByType("navigation").filter((jU => WO(UU, jU)))
        }(UU) : []
      }

      function zO(UU, jU) {
        return !!jU && (tF(jU) || jU[UU])
      }

      function fO(UU) {
        if ("undefined" == typeof Request) return !1;
        if (UU instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(UU)
        } catch (UU) {
          return !1
        }
      }
      const tO = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function HO(UU) {
        let {
          type: jU,
          recordBody: eU,
          headers: nU,
          url: FU
        } = UU;

        function OU(UU) {
          const jU = Object.keys(nU).find((UU => "content-type" === UU.toLowerCase())),
            eU = jU && nU[jU];
          return UU.some((UU => null == eU ? void 0 : eU.toLowerCase().includes(UU)))
        }
        if (!eU) return !1;
        if (function UU(jU) {
            try {
              return "string" == typeof jU ? jU.startsWith("blob:") : jU instanceof URL ? "blob:" === jU.protocol : !!fO(jU) && UU(jU.url)
            } catch (UU) {
              return !1
            }
          }(FU)) return !1;
        if (OU(tO)) return !1;
        if (tF(eU)) return !0;
        if (uF(eU)) return OU(eU);
        const pU = eU[jU];
        return tF(pU) ? pU : OU(pU)
      }

      function DO(UU, jU, eU, nU, FU) {
        return RO.apply(this, arguments)
      }

      function RO() {
        return RO = OU((function*(UU, jU, eU, nU, FU) {
          let OU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (OU > 10) return uO.warn("Failed to get performance entry for request", {
            url: eU,
            initiatorType: jU
          }), null;
          const pU = function(UU, jU) {
            for (let eU = UU.length - 1; eU >= 0; eU -= 1)
              if (jU(UU[eU])) return UU[eU]
          }(UU.performance.getEntriesByName(eU), (UU => lO(UU) && UU.initiatorType === jU && (JF(nU) || UU.startTime >= nU) && (JF(FU) || FU >= UU.startTime)));
          return pU || (yield new Promise((UU => setTimeout(UU, 50 * OU))), DO(UU, jU, eU, nU, FU, OU + 1))
        })), RO.apply(this, arguments)
      }

      function LO(UU) {
        let {
          body: jU,
          options: eU,
          url: nU
        } = UU;
        if (zF(jU)) return null;
        const {
          hostname: FU,
          isHostDenied: OU
        } = CF(nU, eU);
        if (OU) return FU + " is in deny list";
        if (WF(jU)) return jU;
        if ((UU => "u" > typeof Document && UU instanceof Document)(jU)) return jU.textContent;
        if (HF(jU)) return function(UU) {
          let jU, eU, nU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const FU = [];
          return GF(UU, (function(UU, nU) {
            JF(UU) || JF(nU) || "undefined" === nU || (jU = encodeURIComponent((UU => UU instanceof File)(UU) ? UU.name : UU.toString()), eU = encodeURIComponent(nU), FU[FU.length] = eU + "=" + jU)
          })), FU.join(nU)
        }(jU);
        if (lF(jU)) try {
          return JSON.stringify(jU)
        } catch (jU) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(jU)
      }

      function SO(UU, jU) {
        let {
          entry: eU,
          method: FU,
          status: OU,
          networkRequest: pU,
          isInitial: KU,
          start: TU,
          end: wU,
          url: qU,
          initiatorType: uU
        } = jU;
        TU = eU ? eU.startTime : TU, wU = eU ? eU.responseEnd : wU;
        const AU = Math.floor(Date.now() - UU.performance.now()),
          lU = Math.floor(AU + (TU || 0)),
          JU = [nU(nU({}, eU ? JSON.parse(JSON.stringify(eU.toJSON())) : {
            name: qU
          }), {}, {
            startTime: JF(TU) ? void 0 : Math.round(TU),
            endTime: JF(wU) ? void 0 : Math.round(wU),
            timeOrigin: AU,
            timestamp: lU,
            method: FU,
            initiatorType: uU || (eU ? eU.initiatorType : void 0),
            status: OU,
            requestHeaders: pU.requestHeaders,
            requestBody: pU.requestBody,
            responseHeaders: pU.responseHeaders,
            responseBody: pU.responseBody,
            isInitial: KU
          })];
        if ((UU => !aF(UU) && ("navigation" === UU.entryType || "resource" === UU.entryType))(eU))
          for (const nU of eU.serverTiming || []) JU.push({
            timeOrigin: AU,
            timestamp: lU,
            startTime: Math.round(eU.startTime),
            name: nU.name,
            duration: nU.duration,
            entryType: "serverTiming"
          });
        return JU
      }
      const cO = ["video/", "audio/"];

      function NO(UU) {
        return lF(UU) && AF(UU.getReader) && AF(UU.tee)
      }
      const XO = "[SessionReplay] Timeout while trying to read body",
        oO = "[SessionReplay] Failed to read body";

      function EO(UU) {
        return `${oO}: ${UU}`
      }

      function BO(UU) {
        return `[SessionReplay] Body too large to record (> ${UU} bytes)`
      }

      function ZO(UU, jU) {
        if (!jU.streamNetworkBody) return function(UU) {
          return new Promise((jU => {
            const eU = setTimeout((() => jU(XO)), 500);
            try {
              UU.clone().text().then((UU => jU(UU)), (UU => jU(EO(UU)))).finally((() => clearTimeout(eU)))
            } catch (UU) {
              clearTimeout(eU), jU(oO)
            }
          }))
        }(UU);
        const eU = jO(jU);
        return function(UU, jU) {
          try {
            var eU, nU;
            const FU = null === (eU = UU.headers) || void 0 === eU || null === (nU = eU.get) || void 0 === nU ? void 0 : nU.call(eU, "content-length");
            if (!FU) return !1;
            const OU = parseInt(FU, 10);
            return Number.isFinite(OU) && OU > jU
          } catch (UU) {
            return !1
          }
        }(UU, eU) ? Promise.resolve(BO(eU)) : function(UU, jU) {
          return new Promise((eU => {
            let nU, FU = !1;

            function OU() {
              try {
                null == nU || nU.cancel().catch((() => {}))
              } catch (UU) {}
            }

            function pU(UU) {
              FU || (FU = !0, clearTimeout(KU), OU(), eU(UU))
            }
            const KU = setTimeout((() => pU(XO)), 500);
            let TU;
            try {
              TU = UU.clone()
            } catch (UU) {
              return void pU(oO)
            }
            const wU = TU.body;
            if (!NO(wU) || "undefined" == typeof TextDecoder) {
              try {
                TU.text().then((UU => pU(UU)), (UU => pU(EO(UU))))
              } catch (UU) {
                pU(oO)
              }
              return
            }
            try {
              nU = wU.getReader()
            } catch (UU) {
              return void pU(oO)
            }
            const qU = [];
            let uU = 0;
            ! function UU() {
              nU.read().then((eU => {
                let {
                  done: nU,
                  value: KU
                } = eU;
                if (FU) OU();
                else if (nU) pU((new TextDecoder).decode(function(UU, jU) {
                  const eU = new Uint8Array(jU);
                  let nU = 0;
                  for (const FU of UU) eU.set(FU, nU), nU += FU.byteLength;
                  return eU
                }(qU, uU)));
                else {
                  if (KU) {
                    if (uU + KU.byteLength > jU) return void pU(BO(jU));
                    uU += KU.byteLength, qU.push(KU)
                  }
                  UU()
                }
              }), (UU => pU(EO(UU))))
            }()
          }))
        }(UU, eU)
      }

      function rO(UU) {
        return YO.apply(this, arguments)
      }

      function YO() {
        return (YO = OU((function*(UU) {
          let {
            r: jU,
            options: eU,
            url: nU
          } = UU;
          const {
            hostname: FU,
            isHostDenied: OU
          } = CF(nU, eU);
          return OU ? Promise.resolve(FU + " is in deny list") : ZO(jU, eU)
        }))).apply(this, arguments)
      }

      function IO(UU) {
        return GO.apply(this, arguments)
      }

      function GO() {
        return (GO = OU((function*(UU) {
          let {
            r: jU,
            options: eU,
            url: nU
          } = UU;
          const FU = function(UU) {
            let {
              r: jU,
              options: eU,
              url: nU
            } = UU;
            var FU;
            if ("chunked" === jU.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const OU = null === (FU = jU.headers.get("Content-Type")) || void 0 === FU ? void 0 : FU.toLowerCase(),
              pU = cO.some((UU => null == OU ? void 0 : OU.startsWith(UU)));
            if (OU && pU) return `Content-Type ${OU} is not supported`;
            const {
              hostname: KU,
              isHostDenied: TU
            } = CF(nU, eU);
            return TU ? KU + " is in deny list" : null
          }({
            r: jU,
            options: eU,
            url: nU
          });
          return aF(FU) ? ZO(jU, eU) : Promise.resolve(FU)
        }))).apply(this, arguments)
      }
      let hO = null;

      function VO(UU, jU, eU) {
        if (!("performance" in jU)) return () => {};
        if (hO) return uO.warn("Network observer already initialised, doing nothing"), () => {};
        const FU = eU ? Object.assign({}, eO, eU) : eO;
        let pU = !0,
          KU = !1;
        const TU = jU => {
            if (!pU) return;
            const eU = [];
            let OU = !1;
            jU.requests.forEach((UU => {
              const jU = "serverTiming" === UU.entryType;
              if (jU && OU) return;
              let nU;
              try {
                nU = FU.maskRequestFn(UU)
              } catch (UU) {
                return KU || (KU = !0, uO.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(jU || (OU = !0))
              }
              jU || (OU = !nU || (UU => !!UU && qO.has(UU))(nU)), nU && eU.push(nU)
            })), eU.length > 0 && UU(nU(nU({}, jU), {}, {
              requests: eU
            }))
          },
          wU = function(UU, jU, eU) {
            try {
              UU({
                requests: aO(jU, eU).flatMap((UU => SO(jU, {
                  entry: UU,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (UU) {
              uO.error("Failed to capture initial performance entries for network capture", UU)
            }
            const nU = jU.PerformanceObserver,
              FU = null == nU ? void 0 : nU.supportedEntryTypes;
            if (!nU || !uF(FU)) return;
            const OU = FU.filter((UU => eU.performanceEntryTypeToObserve.includes(UU)));
            if (!OU.length) return;
            const pU = new nU((nU => {
              UU({
                requests: nU.getEntries().filter((UU => AO(UU) || lO(UU) && eU.initiatorTypes.includes(UU.initiatorType) && (UU => !eU.recordBody && !eU.recordHeaders || "xmlhttprequest" !== UU.initiatorType && "fetch" !== UU.initiatorType)(UU))).flatMap((UU => SO(jU, {
                  entry: UU,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return pU.observe({
              entryTypes: OU
            }), () => {
              pU.disconnect()
            }
          }(TU, jU, FU),
          qU = FU.recordHeaders || FU.recordBody;
        if (!wU && !qU) return pU = !1, JO;
        let uU = () => {},
          AU = () => {};
        return qU && (uU = function(UU, jU, eU) {
          if (!eU.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const nU = zO("request", eU.recordHeaders),
            FU = zO("response", eU.recordHeaders),
            OU = QF(jU.XMLHttpRequest.prototype, "open", (OU => function(pU, KU) {
              let TU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                wU = arguments.length > 3 ? arguments[3] : void 0,
                qU = arguments.length > 4 ? arguments[4] : void 0;
              const uU = this;
              try {
                const OU = new Request(KU),
                  TU = {};
                let wU, qU;
                const AU = {},
                  lU = uU.setRequestHeader.bind(uU);
                uU.setRequestHeader = (UU, jU) => (AU[UU] = jU, lU(UU, jU)), nU && (TU.requestHeaders = AU);
                const JU = uU.send.bind(uU);
                uU.send = UU => (HO({
                  type: "request",
                  headers: AU,
                  url: KU,
                  recordBody: eU.recordBody
                }) && (TU.requestBody = LO({
                  body: UU,
                  options: eU,
                  url: KU
                })), wU = jU.performance.now(), JU(UU));
                const WU = () => {
                    uU.removeEventListener("readystatechange", aU), uU.removeEventListener("error", WU), uU.removeEventListener("abort", WU), uU.removeEventListener("timeout", WU)
                  },
                  aU = () => {
                    if (uU.readyState !== uU.DONE) return;
                    WU(), qU = jU.performance.now();
                    const nU = {};
                    uU.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((UU => {
                      const jU = UU.split(": "),
                        eU = jU.shift(),
                        FU = jU.join(": ");
                      eU && (nU[eU] = FU)
                    })), FU && (TU.responseHeaders = nU), HO({
                      type: "response",
                      headers: nU,
                      url: KU,
                      recordBody: eU.recordBody
                    }) && (TU.responseBody = LO({
                      body: uU.response,
                      options: eU,
                      url: KU
                    })), DO(jU, "xmlhttprequest", OU.url, wU, qU).then((eU => {
                      UU({
                        requests: SO(jU, {
                          entry: eU,
                          method: pU,
                          status: null == uU ? void 0 : uU.status,
                          networkRequest: TU,
                          start: wU,
                          end: qU,
                          url: KU.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                uU.addEventListener("readystatechange", aU), uU.addEventListener("error", WU), uU.addEventListener("abort", WU), uU.addEventListener("timeout", WU)
              } catch (UU) {
                uO.error("Failed to instrument XHR for network capture", UU)
              }
              OU.call(uU, pU, KU.toString(), TU, wU, qU)
            }));
          return () => {
            OU()
          }
        }(TU, jU, FU), AU = !0 === FU.captureFetchSynchronously ? function(UU, jU, eU) {
          if (!eU.initiatorTypes.includes("fetch")) return () => {};
          const nU = zO("request", eU.recordHeaders),
            FU = zO("response", eU.recordHeaders),
            pU = QF(jU, "fetch", (pU => function(KU, TU) {
              let wU;
              try {
                wU = new Request(KU, TU)
              } catch (UU) {
                uO.error("Failed to instrument fetch for network capture", UU);
                try {
                  return Promise.resolve(pU(KU, TU))
                } catch (UU) {
                  return new Promise(((eU, nU) => nU(UU)))
                }
              }
              const qU = {};
              let uU, AU;
              const lU = OU((function*() {
                  try {
                    const UU = {};
                    wU.headers.forEach(((jU, eU) => {
                      UU[eU] = jU
                    })), nU && (qU.requestHeaders = UU), !NO(null == TU ? void 0 : TU.body) && HO({
                      type: "request",
                      headers: UU,
                      url: KU,
                      recordBody: eU.recordBody
                    }) && (qU.requestBody = yield rO({
                      r: wU,
                      options: eU,
                      url: KU
                    }))
                  } catch (UU) {
                    uO.error("Failed to record fetch request for network capture", UU)
                  }
                }))(),
                JU = (WU = OU((function*(UU) {
                  try {
                    const jU = {};
                    UU.headers.forEach(((UU, eU) => {
                      jU[eU] = UU
                    })), FU && (qU.responseHeaders = jU), HO({
                      type: "response",
                      headers: jU,
                      url: KU,
                      recordBody: eU.recordBody
                    }) && (qU.responseBody = yield IO({
                      r: UU,
                      options: eU,
                      url: KU
                    }))
                  } catch (UU) {
                    uO.error("Failed to record fetch response for network capture", UU)
                  }
                })), function(UU) {
                  return WU.apply(this, arguments)
                });
              var WU;
              try {
                uU = jU.performance.now()
              } catch (UU) {}
              let aU;
              try {
                aU = fO(KU) ? pU(wU) : pU(KU, TU)
              } catch (UU) {
                aU = new Promise(((eU, nU) => nU(UU)))
              }
              const zU = Promise.resolve(aU).then((UU => {
                try {
                  AU = jU.performance.now()
                } catch (UU) {}
                return {
                  status: "fulfilled",
                  response: UU
                }
              }), (UU => ({
                status: "rejected",
                error: UU
              })));
              return OU((function*() {
                let eU;
                try {
                  yield lU;
                  const UU = yield zU;
                  if ("rejected" === UU.status) throw UU.error;
                  return eU = UU.response, yield JU(eU), eU
                } finally {
                  (nU = eU, DO(jU, "fetch", wU.url, uU, AU).then((eU => {
                    UU({
                      requests: SO(jU, {
                        entry: eU,
                        method: wU.method,
                        status: null == nU ? void 0 : nU.status,
                        networkRequest: qU,
                        start: uU,
                        end: AU,
                        url: wU.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var nU
              }))()
            }));
          return () => {
            pU()
          }
        }(TU, jU, FU) : function(UU, jU, eU) {
          if (!eU.initiatorTypes.includes("fetch")) return () => {};
          const nU = zO("request", eU.recordHeaders),
            FU = zO("response", eU.recordHeaders),
            pU = QF(jU, "fetch", (pU => function() {
              var KU = OU((function*(OU, KU) {
                let TU, wU;
                try {
                  TU = new Request(OU, KU)
                } catch (UU) {
                  return uO.error("Failed to instrument fetch for network capture", UU), pU(OU, KU)
                }
                const qU = {};
                let uU, AU;
                try {
                  try {
                    const UU = {};
                    TU.headers.forEach(((jU, eU) => {
                      UU[eU] = jU
                    })), nU && (qU.requestHeaders = UU), !NO(null == KU ? void 0 : KU.body) && HO({
                      type: "request",
                      headers: UU,
                      url: OU,
                      recordBody: eU.recordBody
                    }) && (qU.requestBody = yield rO({
                      r: TU,
                      options: eU,
                      url: OU
                    }))
                  } catch (UU) {
                    uO.error("Failed to record fetch request for network capture", UU)
                  }
                  uU = jU.performance.now(), wU = fO(OU) ? yield pU(TU): yield pU(OU, KU), AU = jU.performance.now();
                  try {
                    const UU = {};
                    wU.headers.forEach(((jU, eU) => {
                      UU[eU] = jU
                    })), FU && (qU.responseHeaders = UU), HO({
                      type: "response",
                      headers: UU,
                      url: OU,
                      recordBody: eU.recordBody
                    }) && (qU.responseBody = yield IO({
                      r: wU,
                      options: eU,
                      url: OU
                    }))
                  } catch (UU) {
                    uO.error("Failed to record fetch response for network capture", UU)
                  }
                  return wU
                } finally {
                  DO(jU, "fetch", TU.url, uU, AU).then((eU => {
                    UU({
                      requests: SO(jU, {
                        entry: eU,
                        method: TU.method,
                        status: null == wU ? void 0 : wU.status,
                        networkRequest: qU,
                        start: uU,
                        end: AU,
                        url: TU.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(UU, jU) {
                return KU.apply(this, arguments)
              }
            }()));
          return () => {
            pU()
          }
        }(TU, jU, FU)), hO = () => {
          pU = !1, null == wU || wU(), uU(), AU(), hO = null
        }, hO
      }
      const yO = "$replay_override_sampling",
        iO = "$replay_override_linked_flag",
        gO = "$replay_override_url_trigger",
        QO = "$replay_override_event_trigger",
        CO = "$session_is_sampled",
        mO = "$session_recording_url_trigger_activated_session",
        kO = "$session_recording_event_trigger_activated_session",
        sO = "$posthog_sr_group_event_trigger_",
        bO = "$posthog_sr_group_url_trigger_",
        MO = "$sess_rec_flush_size",
        xO = "$sdk_debug_replay_event_trigger_status",
        vO = "$sdk_debug_replay_linked_flag_trigger_status",
        PO = "$sdk_debug_replay_matched_recording_trigger_groups",
        dO = "$sdk_debug_replay_pending_trigger_conditions",
        Up = "$sdk_debug_replay_remote_trigger_matching_config",
        jp = "$sdk_debug_replay_trigger_groups_count",
        ep = "$sdk_debug_replay_url_trigger_status",
        np = "$sdk_debug_rrweb_attached",
        Fp = "$sdk_debug_rrweb_start_attempted",
        Op = "$session_recording_start_reason",
        pp = "disabled",
        Kp = "sampled",
        Tp = "active",
        wp = "buffering",
        qp = "paused",
        Ap = "rrweb_error",
        lp = "trigger_activated",
        Jp = "trigger_pending",
        Wp = "trigger_disabled";

      function ap(UU, jU, eU, nU, FU, OU) {
        return 0 === jU ? Wp : (null == UU ? void 0 : UU.get_property(eU ? nU + eU : FU)) === OU ? lp : Jp
      }

      function zp(UU, jU, eU) {
        return jU.some((jU => {
          var nU;
          return "regex" === jU.matching && (null !== (nU = null == eU ? void 0 : eU.get(jU.url)) && void 0 !== nU ? nU : new RegExp(jU.url)).test(UU)
        }))
      }

      function fp(UU) {
        return UU.includes("trigger_activated") ? lp : UU.includes("trigger_pending") ? Jp : Wp
      }

      function tp(UU) {
        const jU = new Set(UU);
        switch (jU.delete(Wp), jU.size) {
          case 0:
            return Wp;
          case 1:
            return Array.from(jU)[0];
          default:
            return Jp
        }
      }
      var Hp = class {
          constructor(UU) {
            this.q = UU
          }
          triggerStatus(UU) {
            return fp(this.q.map((jU => jU.triggerStatus(UU))))
          }
          triggerStatusNoSideEffects(UU) {
            return fp(this.q.map((jU => jU.triggerStatusNoSideEffects(UU))))
          }
          stop() {
            this.q.forEach((UU => UU.stop()))
          }
        },
        Dp = class {
          constructor(UU) {
            this.q = UU
          }
          triggerStatus(UU) {
            return tp(this.q.map((jU => jU.triggerStatus(UU))))
          }
          triggerStatusNoSideEffects(UU) {
            return tp(this.q.map((jU => jU.triggerStatusNoSideEffects(UU))))
          }
          stop() {
            this.q.forEach((UU => UU.stop()))
          }
        },
        Rp = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return lp
          }
          stop() {}
        };
      const Lp = UU => "sessionRecording" in UU;
      var Sp = class {
          constructor(UU, jU) {
            this._instance = UU, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = jU
          }
          onConfig(UU) {
            var jU, eU;
            this.j = (Lp(UU) ? lF(UU.sessionRecording) ? null === (jU = UU.sessionRecording) || void 0 === jU ? void 0 : jU.urlTriggers : [] : null == UU ? void 0 : UU.urlTriggers) || [], this.B = (Lp(UU) ? lF(UU.sessionRecording) ? null === (eU = UU.sessionRecording) || void 0 === eU ? void 0 : eU.urlBlocklist : [] : null == UU ? void 0 : UU.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const UU of this.j)
              if ("regex" === UU.matching && !this.H.has(UU.url)) try {
                this.H.set(UU.url, new RegExp(UU.url))
              } catch (jU) {
                YF.error("Invalid URL trigger regex pattern:", UU.url, jU)
              }
            for (const UU of this.B)
              if ("regex" === UU.matching && !this.U.has(UU.url)) try {
                this.U.set(UU.url, new RegExp(UU.url))
              } catch (jU) {
                YF.error("Invalid URL blocklist regex pattern:", UU.url, jU)
              }
          }
          onRemoteConfig(UU) {
            this.onConfig(UU)
          }
          Z(UU) {
            return ap(this._instance, this.j.length, this.V, bO, mO, UU)
          }
          triggerStatus(UU) {
            const jU = this.triggerStatusNoSideEffects(UU);
            return this._instance.register_for_session({
              [ep]: jU
            }), jU
          }
          triggerStatusNoSideEffects(UU) {
            return this.Z(UU)
          }
          isCurrentUrlBlocked() {
            const UU = mF(this._instance);
            if (!UU) return !1;
            try {
              return zp(UU, this.B, this.U)
            } catch (UU) {
              return !0
            }
          }
          checkUrlBlocklist(UU, jU) {
            const eU = mF(this._instance);
            if (!eU) return;
            if (eU === this.W) return;
            this.W = eU;
            const nU = this.urlBlocked,
              FU = zp(eU, this.B, this.U);
            nU && FU || (FU && !nU ? UU() : !FU && nU && jU())
          }
          checkUrlTriggerConditions(UU, jU, eU, nU) {
            const FU = mF(this._instance);
            if (!FU) return;
            if (FU === this.W) return;
            this.W = FU;
            const OU = this.urlBlocked,
              pU = zp(FU, this.B, this.U);
            pU && !OU ? UU() : !pU && OU && jU();
            const KU = this.Z(nU) === lp,
              TU = zp(FU, this.j, this.H);
            !KU && TU && eU("url", FU)
          }
          stop() {
            this.W = ""
          }
        },
        cp = class {
          constructor(UU) {
            this._instance = UU, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const UU = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [vO]: UU
            }), UU
          }
          triggerStatusNoSideEffects() {
            let UU = Jp;
            return zF(this.linkedFlag) && (UU = Wp), this.linkedFlagSeen && (UU = lp), UU
          }
          onConfig(UU, jU) {
            var eU;
            if (this.linkedFlag = (Lp(UU) ? lF(UU.sessionRecording) ? null === (eU = UU.sessionRecording) || void 0 === eU ? void 0 : eU.linkedFlag : null : null == UU ? void 0 : UU.linkedFlag) || null, !zF(this.linkedFlag) && !this.linkedFlagSeen) {
              const UU = WF(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                eU = WF(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((nU, FU) => {
                let OU = !1;
                if (lF(FU) && UU in FU) {
                  const jU = FU[UU];
                  OU = tF(jU) ? !0 === jU : eU ? jU === eU : !!jU
                }
                const pU = OU && !this.linkedFlagSeen;
                this.linkedFlagSeen = OU, pU && jU(UU, eU)
              }))
            }
          }
          onRemoteConfig(UU, jU) {
            this.onConfig(UU, jU)
          }
          stop() {
            this.J()
          }
        },
        Np = class {
          constructor(UU, jU) {
            this._instance = UU, this.K = [], this.V = jU
          }
          onConfig(UU) {
            var jU;
            this.K = (Lp(UU) ? lF(UU.sessionRecording) ? null === (jU = UU.sessionRecording) || void 0 === jU ? void 0 : jU.eventTriggers : [] : null == UU ? void 0 : UU.eventTriggers) || []
          }
          onRemoteConfig(UU) {
            this.onConfig(UU)
          }
          X(UU) {
            return ap(this._instance, this.K.length, this.V, sO, kO, UU)
          }
          triggerStatus(UU) {
            const jU = this.triggerStatusNoSideEffects(UU);
            return this._instance.register_for_session({
              [xO]: jU
            }), jU
          }
          triggerStatusNoSideEffects(UU) {
            return this.X(UU)
          }
          checkEventTriggerConditions(UU, jU, eU) {
            if (0 === this.K.length) return;
            const nU = this.X(eU) === lp,
              FU = this.K.includes(UU);
            !nU && FU && jU("event", UU)
          }
          stop() {}
        },
        Xp = class {
          constructor(UU, jU, eU) {
            if (this._instance = UU, this.group = jU, this.Y = new Sp(UU, jU.id), this.tt = new Np(UU, jU.id), this.et = new cp(UU), jU.conditions.events && jU.conditions.events.length > 0 || jU.conditions.urls && jU.conditions.urls.length > 0 || jU.conditions.flag) {
              const UU = (jU.conditions.events || []).map((UU => UU.name)),
                nU = {
                  urlTriggers: jU.conditions.urls || [],
                  eventTriggers: UU,
                  linkedFlag: jU.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(nU), this.tt.onConfig(nU), this.et.onConfig(nU, eU);
              const FU = [this.tt, this.Y, this.et];
              this.nt = "any" === jU.conditions.matchType ? new Hp(FU) : new Dp(FU)
            } else this.nt = new Rp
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
                status: jU
              } = UU;
              return jU === Jp
            })).map((UU => {
              let {
                label: jU
              } = UU;
              return jU
            }))
          }
          checkEventTriggerConditions(UU, jU, eU) {
            this.tt.checkEventTriggerConditions(UU, jU, eU)
          }
          checkUrlTriggerConditions(UU, jU, eU, nU) {
            this.Y.checkUrlTriggerConditions(UU, jU, eU, nU)
          }
          activateTrigger(UU, jU) {
            var eU;
            const nU = "url" === UU ? bO + this.group.id : sO + this.group.id;
            null === (eU = this._instance.persistence) || void 0 === eU || eU.register({
              [nU]: jU
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function op(UU) {
        if (UU.rrwebError) return Ap;
        if (!UU.receivedFlags) return wp;
        if (!UU.isRecordingEnabled) return pp;
        if (UU.urlTriggerMatching.urlBlocked) return qp;
        const jU = !0 === UU.isSampled,
          eU = new Hp([UU.eventTriggerMatching, UU.urlTriggerMatching, UU.linkedFlagMatching]).triggerStatus(UU.sessionId);
        return jU ? Kp : "trigger_activated" === eU ? Tp : "trigger_pending" === eU ? wp : !1 === UU.isSampled ? pp : Tp
      }

      function Ep(UU) {
        if (UU.rrwebError) return Ap;
        if (!UU.receivedFlags) return wp;
        if (!UU.isRecordingEnabled) return pp;
        if (UU.urlTriggerMatching.urlBlocked) return qp;
        const jU = new Dp([UU.eventTriggerMatching, UU.urlTriggerMatching, UU.linkedFlagMatching]).triggerStatus(UU.sessionId),
          eU = jU !== Wp,
          nU = tF(UU.isSampled);
        return eU && "trigger_pending" === jU ? wp : eU && "trigger_disabled" === jU || nU && !UU.isSampled ? pp : !0 === UU.isSampled ? Kp : Tp
      }

      function Bp() {
        const UU = [];
        return function(jU, eU) {
          if (lF(eU) || uF(eU)) {
            for (; UU.length > 0 && UU[UU.length - 1] !== this;) UU.pop();
            return UU.includes(eU) ? "[Circular]" : (UU.push(eU), eU)
          }
          return eU
        }
      }

      function Zp(UU) {
        try {
          const jU = JSON.stringify(UU, Bp());
          return jU ? new Blob([jU]).size : 0
        } catch (UU) {
          return -1
        }
      }

      function rp(UU) {
        if (aF(UU)) return 4;
        if (JF(UU)) return 0;
        switch (typeof UU) {
          case "string":
            return UU.length + 2;
          case "number":
            return String(UU).length;
          case "boolean":
            return UU ? 4 : 5;
          case "object": {
            if (uF(UU)) {
              let jU = 2;
              for (let eU = 0; UU.length > eU; eU++) {
                eU > 0 && (jU += 1);
                const nU = UU[eU];
                jU += JF(nU) || aF(nU) ? 4 : rp(nU)
              }
              return jU
            }
            const jU = UU;
            let eU = 2,
              nU = !0;
            for (const UU in jU) {
              if (!{}.hasOwnProperty.call(jU, UU)) continue;
              const FU = jU[UU];
              JF(FU) || (nU || (eU += 1), nU = !1, eU += UU.length + 3 + rp(FU))
            }
            return eU
          }
          default:
            return 0
        }
      }

      function Yp(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (UU.size >= jU && UU.data.length > 1) {
          const jU = Math.floor(UU.data.length / 2),
            eU = UU.sizes.slice(0, jU),
            nU = UU.sizes.slice(jU);
          return [Yp({
            size: eU.reduce(((UU, jU) => UU + jU), 0),
            data: UU.data.slice(0, jU),
            sizes: eU,
            sessionId: UU.sessionId,
            windowId: UU.windowId
          }), Yp({
            size: nU.reduce(((UU, jU) => UU + jU), 0),
            data: UU.data.slice(jU),
            sizes: nU,
            sessionId: UU.sessionId,
            windowId: UU.windowId
          })].flatMap((UU => UU))
        }
        return [UU]
      }
      var Ip = Uint8Array,
        Gp = Uint16Array,
        hp = Uint32Array,
        Vp = new Ip([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        yp = new Ip([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        ip = new Ip([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        gp = function(UU, jU) {
          for (var eU = new Gp(31), nU = 0; 31 > nU; ++nU) eU[nU] = jU += 1 << UU[nU - 1];
          var FU = new hp(eU[30]);
          for (nU = 1; 30 > nU; ++nU)
            for (var OU = eU[nU]; eU[nU + 1] > OU; ++OU) FU[OU] = OU - eU[nU] << 5 | nU;
          return [eU, FU]
        },
        Qp = gp(Vp, 2),
        Cp = Qp[1];
      Qp[0][28] = 258, Cp[258] = 28;
      for (var mp = gp(yp, 0)[1], kp = new Gp(32768), sp = 0; 32768 > sp; ++sp) {
        var bp = (43690 & sp) >>> 1 | (21845 & sp) << 1;
        kp[sp] = ((65280 & (bp = (61680 & (bp = (52428 & bp) >>> 2 | (13107 & bp) << 2)) >>> 4 | (3855 & bp) << 4)) >>> 8 | (255 & bp) << 8) >>> 1
      }
      var Mp = function(UU, jU, eU) {
          for (var nU = UU.length, FU = 0, OU = new Gp(jU); nU > FU; ++FU) ++OU[UU[FU] - 1];
          var pU, KU = new Gp(jU);
          for (FU = 0; jU > FU; ++FU) KU[FU] = KU[FU - 1] + OU[FU - 1] << 1;
          if (eU) {
            pU = new Gp(1 << jU);
            var TU = 15 - jU;
            for (FU = 0; nU > FU; ++FU)
              if (UU[FU])
                for (var wU = FU << 4 | UU[FU], qU = jU - UU[FU], uU = KU[UU[FU] - 1]++ << qU, AU = uU | (1 << qU) - 1; AU >= uU; ++uU) pU[kp[uU] >>> TU] = wU
          } else
            for (pU = new Gp(nU), FU = 0; nU > FU; ++FU) pU[FU] = kp[KU[UU[FU] - 1]++] >>> 15 - UU[FU];
          return pU
        },
        xp = new Ip(288);
      for (sp = 0; 144 > sp; ++sp) xp[sp] = 8;
      for (sp = 144; 256 > sp; ++sp) xp[sp] = 9;
      for (sp = 256; 280 > sp; ++sp) xp[sp] = 7;
      for (sp = 280; 288 > sp; ++sp) xp[sp] = 8;
      var vp = new Ip(32);
      for (sp = 0; 32 > sp; ++sp) vp[sp] = 5;
      var Pp = Mp(xp, 9, 0),
        dp = Mp(vp, 5, 0),
        UK = function(UU) {
          return (UU / 8 | 0) + (7 & UU && 1)
        },
        jK = function(UU, jU, eU) {
          (null == jU || 0 > jU) && (jU = 0), (null == eU || eU > UU.length) && (eU = UU.length);
          var nU = new(UU instanceof Gp ? Gp : UU instanceof hp ? hp : Ip)(eU - jU);
          return nU.set(UU.subarray(jU, eU)), nU
        },
        eK = function(UU, jU, eU) {
          var nU = jU / 8 | 0;
          UU[nU] |= eU <<= 7 & jU, UU[nU + 1] |= eU >>> 8
        },
        nK = function(UU, jU, eU) {
          var nU = jU / 8 | 0;
          UU[nU] |= eU <<= 7 & jU, UU[nU + 1] |= eU >>> 8, UU[nU + 2] |= eU >>> 16
        },
        FK = function(UU, jU) {
          for (var eU = [], nU = 0; UU.length > nU; ++nU) UU[nU] && eU.push({
            s: nU,
            f: UU[nU]
          });
          var FU = eU.length,
            OU = eU.slice();
          if (!FU) return [new Ip(0), 0];
          if (1 == FU) {
            var pU = new Ip(eU[0].s + 1);
            return pU[eU[0].s] = 1, [pU, 1]
          }
          eU.sort((function(UU, jU) {
            return UU.f - jU.f
          })), eU.push({
            s: -1,
            f: 25001
          });
          var KU = eU[0],
            TU = eU[1],
            wU = 0,
            qU = 1,
            uU = 2;
          for (eU[0] = {
              s: -1,
              f: KU.f + TU.f,
              l: KU,
              r: TU
            }; qU != FU - 1;) KU = eU[eU[uU].f > eU[wU].f ? wU++ : uU++], TU = eU[wU != qU && eU[uU].f > eU[wU].f ? wU++ : uU++], eU[qU++] = {
            s: -1,
            f: KU.f + TU.f,
            l: KU,
            r: TU
          };
          var AU = OU[0].s;
          for (nU = 1; FU > nU; ++nU) OU[nU].s > AU && (AU = OU[nU].s);
          var lU = new Gp(AU + 1),
            JU = OK(eU[qU - 1], lU, 0);
          if (JU > jU) {
            nU = 0;
            var WU = 0,
              aU = JU - jU,
              zU = 1 << aU;
            for (OU.sort((function(UU, jU) {
                return lU[jU.s] - lU[UU.s] || UU.f - jU.f
              })); FU > nU; ++nU) {
              var fU = OU[nU].s;
              if (jU >= lU[fU]) break;
              WU += zU - (1 << JU - lU[fU]), lU[fU] = jU
            }
            for (WU >>>= aU; WU > 0;) {
              var tU = OU[nU].s;
              jU > lU[tU] ? WU -= 1 << jU - lU[tU]++ - 1 : ++nU
            }
            for (; nU >= 0 && WU; --nU) {
              var HU = OU[nU].s;
              lU[HU] == jU && (--lU[HU], ++WU)
            }
            JU = jU
          }
          return [new Ip(lU), JU]
        },
        OK = function(UU, jU, eU) {
          return -1 == UU.s ? Math.max(OK(UU.l, jU, eU + 1), OK(UU.r, jU, eU + 1)) : jU[UU.s] = eU
        },
        pK = function(UU) {
          for (var jU = UU.length; jU && !UU[--jU];);
          for (var eU = new Gp(++jU), nU = 0, FU = UU[0], OU = 1, pU = function(UU) {
              eU[nU++] = UU
            }, KU = 1; jU >= KU; ++KU)
            if (UU[KU] == FU && KU != jU) ++OU;
            else {
              if (!FU && OU > 2) {
                for (; OU > 138; OU -= 138) pU(32754);
                OU > 2 && (pU(OU > 10 ? OU - 11 << 5 | 28690 : OU - 3 << 5 | 12305), OU = 0)
              } else if (OU > 3) {
                for (pU(FU), --OU; OU > 6; OU -= 6) pU(8304);
                OU > 2 && (pU(OU - 3 << 5 | 8208), OU = 0)
              }
              for (; OU--;) pU(FU);
              OU = 1, FU = UU[KU]
            } return [eU.subarray(0, nU), jU]
        },
        KK = function(UU, jU) {
          for (var eU = 0, nU = 0; jU.length > nU; ++nU) eU += UU[nU] * jU[nU];
          return eU
        },
        TK = function(UU, jU, eU) {
          var nU = eU.length,
            FU = UK(jU + 2);
          UU[FU] = 255 & nU, UU[FU + 1] = nU >>> 8, UU[FU + 2] = 255 ^ UU[FU], UU[FU + 3] = 255 ^ UU[FU + 1];
          for (var OU = 0; nU > OU; ++OU) UU[FU + OU + 4] = eU[OU];
          return 8 * (FU + 4 + nU)
        },
        wK = function(UU, jU, eU, nU, FU, OU, pU, KU, TU, wU, qU) {
          eK(jU, qU++, eU), ++FU[256];
          for (var uU = FK(FU, 15), AU = uU[0], lU = uU[1], JU = FK(OU, 15), WU = JU[0], aU = JU[1], zU = pK(AU), fU = zU[0], tU = zU[1], HU = pK(WU), DU = HU[0], RU = HU[1], LU = new Gp(19), SU = 0; fU.length > SU; ++SU) LU[31 & fU[SU]]++;
          for (SU = 0; DU.length > SU; ++SU) LU[31 & DU[SU]]++;
          for (var cU = FK(LU, 7), NU = cU[0], XU = cU[1], oU = 19; oU > 4 && !NU[ip[oU - 1]]; --oU);
          var EU, BU, ZU, rU, YU = wU + 5 << 3,
            IU = KK(FU, xp) + KK(OU, vp) + pU,
            GU = KK(FU, AU) + KK(OU, WU) + pU + 14 + 3 * oU + KK(LU, NU) + (2 * LU[16] + 3 * LU[17] + 7 * LU[18]);
          if (IU >= YU && GU >= YU) return TK(jU, qU, UU.subarray(TU, TU + wU));
          if (eK(jU, qU, 1 + (IU > GU)), qU += 2, IU > GU) {
            EU = Mp(AU, lU, 0), BU = AU, ZU = Mp(WU, aU, 0), rU = WU;
            var hU = Mp(NU, XU, 0);
            for (eK(jU, qU, tU - 257), eK(jU, qU + 5, RU - 1), eK(jU, qU + 10, oU - 4), qU += 14, SU = 0; oU > SU; ++SU) eK(jU, qU + 3 * SU, NU[ip[SU]]);
            qU += 3 * oU;
            for (var VU = [fU, DU], yU = 0; 2 > yU; ++yU) {
              var iU = VU[yU];
              for (SU = 0; iU.length > SU; ++SU) eK(jU, qU, hU[gU = 31 & iU[SU]]), qU += NU[gU], gU > 15 && (eK(jU, qU, iU[SU] >>> 5 & 127), qU += iU[SU] >>> 12)
            }
          } else EU = Pp, BU = xp, ZU = dp, rU = vp;
          for (SU = 0; KU > SU; ++SU)
            if (nU[SU] > 255) {
              var gU;
              nK(jU, qU, EU[257 + (gU = nU[SU] >>> 18 & 31)]), qU += BU[gU + 257], gU > 7 && (eK(jU, qU, nU[SU] >>> 23 & 31), qU += Vp[gU]);
              var QU = 31 & nU[SU];
              nK(jU, qU, ZU[QU]), qU += rU[QU], QU > 3 && (nK(jU, qU, nU[SU] >>> 5 & 8191), qU += yp[QU])
            } else nK(jU, qU, EU[nU[SU]]), qU += BU[nU[SU]];
          return nK(jU, qU, EU[256]), qU + BU[256]
        },
        qK = new hp([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        uK = (new Ip(0), function() {
          for (var UU = new hp(256), jU = 0; 256 > jU; ++jU) {
            for (var eU = jU, nU = 9; --nU;) eU = (1 & eU && 3988292384) ^ eU >>> 1;
            UU[jU] = eU
          }
          return UU
        }()),
        AK = function(UU, jU, eU) {
          for (; eU; ++jU) UU[jU] = eU, eU >>>= 8
        };

      function lK(UU, jU) {
        var eU = "";
        if (!jU && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(UU);
        for (var nU = 0; UU.length > nU;) {
          var FU = UU[nU++];
          128 > FU || jU ? eU += String.fromCharCode(FU) : 224 > FU ? eU += String.fromCharCode((31 & FU) << 6 | 63 & UU[nU++]) : 240 > FU ? eU += String.fromCharCode((15 & FU) << 12 | (63 & UU[nU++]) << 6 | 63 & UU[nU++]) : (FU = ((15 & FU) << 18 | (63 & UU[nU++]) << 12 | (63 & UU[nU++]) << 6 | 63 & UU[nU++]) - 65536, eU += String.fromCharCode(55296 | FU >> 10, 56320 | 1023 & FU))
        }
        return eU
      }
      var JK = class {
        constructor(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var eU, nU, FU, OU;
          this._rrweb = UU, this.it = jU, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const UU = Date.now(),
              jU = UU - this.ot;
            jU > 0 ? (this.ct = Math.min(this.dt, this.ct + jU / 1e3 * this.ht), this.ot = UU) : this.ot = UU
          }, this.ft = UU => {
            if (!this.rt[UU]) {
              var jU, eU;
              this.rt[UU] = !0;
              const nU = this.vt(UU);
              null === (jU = (eU = this.it).onBlockedNode) || void 0 === jU || jU.call(eU, UU, nU)
            }
          }, this.yt = UU => {
            const jU = this.vt(UU);
            if ("svg" !== (null == jU ? void 0 : jU.nodeName) && jU instanceof Element) {
              const UU = jU.closest("svg");
              if (UU) return [this._rrweb.mirror.getId(UU), UU]
            }
            return [UU, jU]
          }, this.vt = UU => this._rrweb.mirror.sG(UU), this.bt = UU => {
            var jU, eU, nU, FU, OU, pU, KU, TU;
            return (null !== (jU = null === (eU = UU.removes) || void 0 === eU ? void 0 : eU.length) && void 0 !== jU ? jU : 0) + (null !== (nU = null === (FU = UU.attributes) || void 0 === FU ? void 0 : FU.length) && void 0 !== nU ? nU : 0) + (null !== (OU = null === (pU = UU.texts) || void 0 === pU ? void 0 : pU.length) && void 0 !== OU ? OU : 0) + (null !== (KU = null === (TU = UU.adds) || void 0 === TU ? void 0 : TU.length) && void 0 !== KU ? KU : 0)
          }, this.throttleMutations = UU => {
            if (3 !== UU.type || 0 !== UU.data.source) return UU;
            const jU = UU.data,
              eU = this.bt(jU);
            if (jU.attributes) {
              const UU = jU.attributes.length;
              jU.attributes = jU.attributes.filter((UU => {
                const [jU] = this.yt(UU.id);
                return !this.wt.consumeRateLimit(jU) && UU
              }));
              const eU = UU - jU.attributes.length;
              var nU, FU;
              eU > 0 && (null === (nU = (FU = this.it).onDroppedAttributeMutations) || void 0 === nU || nU.call(FU, eU))
            }
            const OU = this.bt(jU);
            if (0 === OU && eU !== OU) return;
            if (this.kt) return UU;
            this.ut();
            const pU = rp(UU);
            var KU, TU;
            return pU > this.ct ? (null === (KU = (TU = this.it).onDroppedOversizedMutation) || void 0 === KU || KU.call(TU, pU), void this._t()) : (this.ct -= pU, UU)
          }, this._t = () => {
            if (this.St) return;
            const UU = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var UU, jU;
              this.St = void 0, this.st = Date.now(), null === (UU = (jU = this.it).requestFullSnapshot) || void 0 === UU || UU.call(jU)
            }), UU)
          }, this.wt = new RF({
            bucketSize: null !== (eU = this.it.bucketSize) && void 0 !== eU ? eU : 100,
            refillRate: null !== (nU = this.it.refillRate) && void 0 !== nU ? nU : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: YF
          }), this.dt = null !== (FU = this.it.bytesBucketSize) && void 0 !== FU ? FU : 0, this.ht = null !== (OU = this.it.bytesRefillRate) && void 0 !== OU ? OU : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const pU = this.it.resyncIntervalMs;
          this.xt = fF(pU) && Number.isFinite(pU) && pU > 0 ? pU : 3e5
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
        return fF(UU) && isFinite(UU) && Math.floor(UU) === UU
      }), eF && !JF(eF.crypto) && crypto;
      let WK = null;
      const aK = {
        At() {
          if (!aF(WK)) return WK;
          if (WK = !0, JF(eF)) WK = !1;
          else try {
            const UU = "__support__";
            aK.$t(UU, "xyz"), '"xyz"' !== aK.Ot(UU) && (WK = !1), aK.Pt(UU)
          } catch (UU) {
            WK = !1
          }
          return WK
        },
        Lt(UU) {
          YF.error("sessionStorage error: ", UU)
        },
        Ot(UU) {
          try {
            return null == eF ? void 0 : eF.sessionStorage.getItem(UU)
          } catch (UU) {
            aK.Lt(UU)
          }
          return null
        },
        Dt(UU) {
          try {
            return JSON.parse(aK.Ot(UU)) || null
          } catch (UU) {}
          return null
        },
        $t(UU, jU) {
          try {
            return null == eF || eF.sessionStorage.setItem(UU, JSON.stringify(jU)), !0
          } catch (UU) {
            aK.Lt(UU)
          }
          return !1
        },
        Pt(UU) {
          try {
            null == eF || eF.sessionStorage.removeItem(UU)
          } catch (UU) {
            aK.Lt(UU)
          }
        }
      };
      ZF.DEBUG = !1, ZF.LIB_VERSION = "1.438.7", ZF.LIB_NAME = "web";
      var zK = ZF,
        fK = class {
          constructor(UU) {
            if (!UU.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = UU.get_property.bind(UU), this.Nt = UU.persistence.set_property.bind(UU.persistence)
          }
          trackSize(UU, jU) {
            this.Nt(MO, {
              sessionId: UU,
              size: this.currentTrackedSize(UU) + jU
            })
          }
          currentTrackedSize(UU) {
            const jU = this.Ft(MO);
            return lF(eU = jU) && WF(eU.sessionId) && fF(eU.size) && jU.sessionId === UU ? jU.size : 0;
            var eU
          }
        };

      function tK(UU, jU) {
        return function(UU) {
          let jU = 0;
          for (let eU = 0; UU.length > eU; eU++) jU = (jU << 5) - jU + UU.charCodeAt(eU), jU |= 0;
          return Math.abs(jU)
        }(UU) % 100 < DF(100 * jU, 0, 100, YF)
      }
      const HK = (UU, jU) => {
          if (!(UU => {
              try {
                new RegExp(UU)
              } catch (UU) {
                return !1
              }
              return !0
            })(jU)) return !1;
          try {
            return new RegExp(jU).test(UU)
          } catch (UU) {
            return !1
          }
        },
        DK = UU => UU.toLowerCase(),
        RK = {
          exact: (UU, jU) => jU.some((jU => UU.some((UU => jU === UU)))),
          is_not: (UU, jU) => jU.every((jU => UU.every((UU => jU !== UU)))),
          regex: (UU, jU) => jU.some((jU => UU.some((UU => HK(jU, UU))))),
          not_regex: (UU, jU) => jU.every((jU => UU.every((UU => !HK(jU, UU))))),
          icontains: (UU, jU) => jU.map(DK).some((jU => UU.map(DK).some((UU => jU.includes(UU))))),
          not_icontains: (UU, jU) => jU.map(DK).every((jU => UU.map(DK).every((UU => !jU.includes(UU))))),
          gt: (UU, jU) => jU.some((jU => {
            const eU = parseFloat(jU);
            return !isNaN(eU) && UU.some((UU => eU > parseFloat(UU)))
          })),
          lt: (UU, jU) => jU.some((jU => {
            const eU = parseFloat(jU);
            return !isNaN(eU) && UU.some((UU => eU < parseFloat(UU)))
          }))
        },
        LK = new Set(["is_not", "not_icontains", "not_regex"]);

      function SK(UU, jU, eU) {
        return !UU || 0 === UU.length || UU.every((UU => {
          const nU = "person" === UU.type ? eU : jU,
            FU = null == nU ? void 0 : nU[UU.key],
            OU = UU.operator || "exact";
          if (JF(FU) || aF(FU)) return LK.has(OU);
          const pU = RK[OU];
          return !!pU && !JF(UU.value) && !aF(UU.value) && pU(uF(UU.value) ? UU.value.map(String) : [String(UU.value)], uF(FU) ? FU.map(String) : [String(FU)])
        }))
      }
      const cK = IF("[SessionRecording]");

      function NK(UU, jU) {
        return jU ? UU : "!" + UU
      }

      function XK(UU, jU) {
        return UU === jU || UU !== "!" + jU && null
      }
      var oK = class {
          constructor(UU, jU, eU, nU, FU, OU, pU) {
            this._instance = UU, this.Y = jU, this.tt = eU, this.et = nU, this.qt = FU, this.jt = OU, this.Bt = pU, this.zt = null, this.Ht = Ep
          }
          onRemoteConfig(UU) {
            this.zt = fF(UU.sampleRate) ? UU.sampleRate : null, "any" === UU.triggerMatchType ? (this.Ut = new Hp([this.tt, this.Y]), this.Ht = op) : (this.Ut = new Dp([this.tt, this.Y]), this.Ht = Ep), this._instance.register_for_session({
              [Up]: UU.triggerMatchType
            }), this.Y.onConfig(UU), this.tt.onConfig(UU), this.et.onConfig(UU, ((UU, jU) => {
              this.qt("linked_flag_matched", {
                flag: UU,
                variant: jU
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
            const jU = this._instance.get_property("$session_recording_remote_config"),
              eU = null == jU ? void 0 : jU.minimumDurationMilliseconds;
            return fF(eU) ? eU : null
          }
          checkUrlTriggers(UU, jU, eU, nU) {
            this.Y.checkUrlTriggerConditions(jU, eU, nU, UU)
          }
          setupEventTriggerListeners(UU, jU, eU) {
            if (0 !== this.tt.K.length && zF(this.Wt)) return this.Wt = UU((UU => {
              try {
                this.tt.checkEventTriggerConditions(UU.event, eU, jU)
              } catch (UU) {
                cK.error("Could not activate event trigger", UU)
              }
            })), this.Wt
          }
          makeSamplingDecisions(UU) {
            var jU;
            const eU = this.zt;
            var nU, FU;
            if (!fF(eU)) return null === (nU = this._instance.persistence) || void 0 === nU || nU.unregister("$session_is_sampled"), void(null === (FU = this._instance.persistence) || void 0 === FU || FU.unregister("$replay_sample_rate"));
            const OU = this._instance.get_property(CO),
              pU = this._instance.get_property("$replay_sample_rate"),
              KU = XK(OU, UU),
              TU = fF(pU) && pU !== eU,
              wU = JF(pU) && OU === UU,
              qU = TU || wU || !tF(KU),
              uU = qU ? tK(UU, eU) : KU;
            qU && (uU ? this.qt("sampled") : cK.warn(`Sample rate (${eU}) has determined that this sessionId (${UU}) will not be sent to the server.`)), null === (jU = this._instance.persistence) || void 0 === jU || jU.register({
              $session_is_sampled: NK(UU, uU),
              $replay_sample_rate: aF(pU) && OU === UU ? null : eU
            })
          }
          ensureSamplingDecision(UU) {
            if (!fF(this.zt)) return;
            const jU = this._instance.get_property(CO);
            tF(XK(jU, UU)) || this.makeSamplingDecisions(UU)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var UU, jU, eU, nU, FU;
            null === (UU = this._instance.persistence) || void 0 === UU || UU.unregister("$session_recording_event_trigger_activated_session"), null === (jU = this._instance.persistence) || void 0 === jU || jU.unregister("$session_recording_url_trigger_activated_session"), null === (eU = this._instance.persistence) || void 0 === eU || eU.unregister("$session_is_sampled"), null === (nU = this._instance.persistence) || void 0 === nU || nU.unregister("$replay_sample_rate"), null === (FU = this._instance.persistence) || void 0 === FU || FU.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(UU) {}
          hasPendingTriggers(UU) {
            var jU;
            return (null === (jU = this.Ut) || void 0 === jU ? void 0 : jU.triggerStatus(UU)) === Jp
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
                status: jU
              } = UU;
              return jU === Jp
            })).map((UU => {
              let {
                label: jU
              } = UU;
              return jU
            }))
          }
          stop() {
            var UU;
            null === (UU = this.Wt) || void 0 === UU || UU.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        EK = class {
          constructor(UU, jU, eU, nU, FU) {
            this._instance = UU, this.Y = jU, this.qt = eU, this.Vt = nU, this.Bt = FU, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(UU) {
            UU.triggerGroups && 0 !== UU.triggerGroups.length ? (this.Jt(UU.triggerGroups), this._instance.register_for_session({
              [Up]: "v2_trigger_groups",
              [jp]: UU.triggerGroups.length
            }), this.Y.onConfig(UU)) : cK.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(UU) {
            return function(UU) {
              if (UU.rrwebError) return Ap;
              if (!UU.receivedFlags) return wp;
              if (!UU.isRecordingEnabled) return pp;
              if (UU.urlTriggerMatching.urlBlocked) return qp;
              const jU = UU.triggerGroupMatchers,
                eU = UU.triggerGroupSamplingResults;
              if (0 === jU.length) return pp;
              let nU = !1,
                FU = !1;
              for (const OU of jU) {
                const jU = OU.triggerStatus(UU.sessionId);
                if ("trigger_activated" === jU) {
                  const UU = OU.group.id,
                    jU = eU.get(UU);
                  JF(jU) ? YF.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: UU
                  }) : !0 === jU && (FU = !0)
                } else "trigger_pending" === jU && (nU = !0)
              }
              return FU ? Kp : nU ? wp : pp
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
            let jU = null;
            for (const eU of this.Gt)
              if ("trigger_activated" === eU.triggerStatus(UU)) {
                const UU = eU.group.minDurationMs;
                fF(UU) && (aF(jU) || jU > UU) && (jU = UU)
              } return jU
          }
          checkUrlTriggers(UU, jU, eU, nU) {
            this.Y.checkUrlBlocklist(jU, eU);
            for (const FU of this.Gt) FU.checkUrlTriggerConditions(jU, eU, (jU => {
              this.Kt(FU, void 0) && (FU.activateTrigger(jU, UU), this.updateActiveTriggers(UU), this.Bt(jU))
            }), UU)
          }
          setupEventTriggerListeners(UU, jU, eU) {
            return this.Wt = UU((UU => {
              var eU;
              if (this.Zt) return cK.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (eU = this.Wt) || void 0 === eU || eU.call(this), void(this.Wt = void 0);
              try {
                for (const eU of this.Gt) eU.checkEventTriggerConditions(UU.event, (nU => {
                  if (!this.Kt(eU, UU.properties)) return;
                  const FU = (eU.group.conditions.events || []).filter((jU => jU.name === UU.event)),
                    OU = this._instance.get_property(kF);
                  FU.some((jU => !jU.properties || 0 === jU.properties.length || SK(jU.properties, UU.properties, OU))) && (eU.activateTrigger(nU, jU), this.updateActiveTriggers(jU), this.Bt(nU))
                }), jU)
              } catch (UU) {
                cK.error("Could not activate event trigger for trigger groups", UU)
              }
            })), this.Wt
          }
          makeSamplingDecisions(UU) {
            for (const eU of this.Gt) {
              var jU;
              const nU = eU.group,
                FU = nU.id,
                OU = nU.sampleRate,
                pU = "$posthog_sr_group_sampling_" + FU,
                KU = this._instance.get_property(pU);
              let TU = null,
                wU = !1,
                qU = !1,
                uU = !1;
              if (lF(KU)) {
                const jU = KU.sessionId,
                  eU = KU.sampleRate,
                  nU = KU.sampled;
                wU = "string" == typeof jU && jU !== UU, qU = fF(eU) && eU !== OU, TU = jU === UU && fF(eU) && eU === OU && tF(nU) ? nU : null
              } else TU = KU === UU || null, wU = "string" == typeof KU && KU !== UU, uU = KU === UU;
              const AU = wU || qU || uU || !tF(TU),
                lU = AU ? tK(UU + FU, OU) : TU;
              AU && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: FU,
                group_name: nU.name,
                sampleRate: OU,
                isSampled: lU
              }), this.Qt.set(FU, lU), null === (jU = this._instance.persistence) || void 0 === jU || jU.register({
                [pU]: {
                  sessionId: UU,
                  sampleRate: OU,
                  sampled: lU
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
            var UU, jU, eU;
            null === (UU = this._instance.persistence) || void 0 === UU || UU.unregister("$session_is_sampled"), null === (jU = this._instance.persistence) || void 0 === jU || jU.unregister("$replay_sample_rate"), null === (eU = this._instance.persistence) || void 0 === eU || eU.unregister("$session_past_minimum_duration");
            for (const pU of this.Gt) {
              var nU, FU, OU;
              const UU = pU.group.id;
              null === (nU = this._instance.persistence) || void 0 === nU || nU.unregister("$posthog_sr_group_event_trigger_" + UU), null === (FU = this._instance.persistence) || void 0 === FU || FU.unregister("$posthog_sr_group_url_trigger_" + UU), null === (OU = this._instance.persistence) || void 0 === OU || OU.unregister("$posthog_sr_group_sampling_" + UU)
            }
          }
          updateActiveTriggers(UU) {
            const jU = [];
            for (const eU of this.Gt) {
              const nU = eU.group,
                FU = nU.id,
                OU = "trigger_activated" === eU.triggerStatus(UU),
                pU = !0 === this.Qt.get(FU);
              OU && jU.push({
                id: FU,
                name: nU.name,
                matched: !0,
                sampled: pU
              })
            }
            this._instance.register_for_session({
              [PO]: jU
            })
          }
          hasPendingTriggers(UU) {
            for (const jU of this.Gt)
              if ("trigger_pending" === jU.triggerStatus(UU)) return !0;
            return !1
          }
          getPendingTriggerConditions(UU) {
            return this.Gt.flatMap((jU => "trigger_pending" !== jU.triggerStatusNoSideEffects(UU) ? [] : jU.getPendingTriggerConditions(UU).map((UU => `trigger group "${jU.group.name}": ${UU}`))))
          }
          stop() {
            var UU;
            null === (UU = this.Wt) || void 0 === UU || UU.call(this), this.Wt = void 0, this.Gt.forEach((UU => UU.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(UU, jU) {
            const eU = UU.group.conditions.properties;
            return !eU || 0 === eU.length || SK(eU, jU, this._instance.get_property(kF))
          }
          Jt(UU) {
            this.Gt.forEach((UU => UU.stop())), this.Gt = [], this.Qt.clear();
            for (const jU of UU) {
              const UU = new Xp(this._instance, jU, ((UU, eU) => {
                this.qt("linked_flag_matched", {
                  flag: UU,
                  variant: eU,
                  group_id: jU.id,
                  group_name: jU.name
                }), this.Bt()
              }));
              this.Gt.push(UU)
            }
          }
        };
      const BK = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        ZK = 1e5,
        rK = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        YK = [],
        IK = () => !1,
        GK = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        hK = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        VK = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        yK = "Accommodation AdministrativeArea Country Place State".split(" "),
        iK = {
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
            potentialAction: hK,
            publisher: VK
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
            item: YK
          },
          Offer: {
            seller: VK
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
            manufacturer: VK,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: VK,
            areaServed: yK,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: YK
          }
        },
        gK = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), iK.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), iK.Event],
          [VK, iK.Organization],
          [yK, iK.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), iK.Product]
        ];

      function QK(UU, jU) {
        return wF.call(UU, jU) ? UU[jU] : void 0
      }

      function CK(UU) {
        const jU = typeof UU;
        return aF(UU) || "string" === jU || "number" === jU || "boolean" === jU
      }

      function mK(UU, jU) {
        return jU && function(UU) {
          return WF(UU) && /^(https?:\/\/|\/|\.\.?\/)/i.test(UU.trim())
        }(UU) ? jU(UU.trim()) || void 0 : UU
      }

      function kK(UU, jU) {
        return uF(UU) && UU.every(CK) ? UU.map((UU => mK(UU, jU))).filter((UU => !JF(UU))) : CK(UU) ? mK(UU, jU) : void 0
      }

      function sK(UU, jU) {
        if ("string" != typeof UU) return;
        const eU = UU.trim(),
          nU = eU.indexOf("#"),
          FU = 0 > nU ? eU : eU.slice(nU + 1);
        if (FU && !(0 > nU && (/^[a-z][a-z\d+.-]*:/i.test(eU) || eU.includes("/") || eU.includes("?")))) try {
          return jU(FU) ? FU : void 0
        } catch (UU) {
          return
        }
      }

      function bK(UU) {
        if (wF.call(iK, UU)) return iK[UU];
        for (const [jU, eU] of gK)
          if (jU.includes(UU)) return eU
      }

      function MK(UU, jU, eU) {
        Object.defineProperty(UU, jU, {
          configurable: !0,
          enumerable: !0,
          value: eU,
          writable: !0
        })
      }

      function xK(UU, jU, eU, nU) {
        if (uF(UU)) {
          const FU = UU.map((UU => xK(UU, jU, eU, nU))).filter((UU => !JF(UU)));
          return FU.length ? FU : void 0
        }
        return vK(UU, jU, eU, nU) || void 0
      }

      function vK(UU, jU, eU, nU) {
        if (!lF(UU) || ! function(UU) {
            return UU.remainingNodes ? (UU.remainingNodes--, !0) : (UU.exceeded = !0, !1)
          }(eU)) return null;
        const FU = QK(UU, "@type"),
          OU = function(UU) {
            const jU = new Set,
              eU = "string" == typeof UU ? [UU] : uF(UU) ? UU : [],
              nU = [];
            for (const FU of eU) {
              if ("string" != typeof FU) continue;
              const UU = FU.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= UU.length && rK.test(UU) && !jU.has(UU) && (jU.add(UU), nU.push(UU), 20 === nU.length)) break
            }
            return nU
          }(FU),
          pU = OU.filter((UU => !!bK(UU) && (!nU || !nU.length || nU.includes(UU)))),
          KU = {};
        for (const wU of GK) {
          const nU = "@type" === wU ? OU.length ? "string" == typeof FU ? OU[0] : OU : void 0 : "@id" === wU ? sK(QK(UU, wU), jU) : kK(QK(UU, wU), eU.maskUrl);
          JF(nU) || MK(KU, wU, nU)
        }
        for (const wU of pU) {
          const nU = bK(wU);
          for (const FU of Object.keys(nU)) {
            const OU = QK(UU, FU),
              pU = nU[FU];
            if (!0 === pU) {
              const UU = kK(OU, eU.maskUrl);
              JF(UU) || MK(KU, FU, UU)
            } else {
              const UU = xK(OU, jU, eU, pU);
              JF(UU) || MK(KU, FU, UU)
            }
          }
        }
        const TU = xK(QK(UU, "@graph"), jU, eU);
        return JF(TU) || MK(KU, "@graph", TU), Object.keys(KU).length ? KU : null
      }

      function PK(UU, jU, eU) {
        if (!lF(UU)) return null;
        const FU = QK(UU, "@context");
        if ("string" != typeof FU || !/^https?:\/\/schema\.org\/?$/.test(FU)) return null;
        const OU = vK(UU, jU, eU);
        return OU ? nU({
          "@context": "https://schema.org"
        }, OU) : null
      }

      function dK(UU) {
        var jU;
        return "SCRIPT" === UU.nodeName && "application/ld+json" === (null === (jU = UU.getAttribute("type")) || void 0 === jU ? void 0 : jU.trim().toLowerCase())
      }

      function UT(UU, jU, eU) {
        if ("string" == typeof jU ? UU.classList.contains(jU) : jU && Array.from(UU.classList).some((UU => (jU.lastIndex = 0, jU.test(UU))))) return !0;
        try {
          return !!eU && UU.matches(eU)
        } catch (UU) {
          return !1
        }
      }

      function jT(UU, jU, eU) {
        for (let nU = UU; nU;) {
          if (UT(nU, jU, eU)) return !0;
          const UU = nU.parentNode;
          nU = nU.parentElement || (UU && UU.nodeType === UU.DOCUMENT_FRAGMENT_NODE ? UU.host : null)
        }
        return !1
      }

      function eT(UU) {
        return dK(UU) ? [UU] : UU.nodeType !== UU.ELEMENT_NODE ? [] : Array.from(UU.querySelectorAll("script")).filter(dK)
      }

      function nT(UU) {
        return lF(UU) ? UU.network_timing : UU
      }
      const FT = IF("[SessionRecording]"),
        OT = [1, 2, 3, 4, 5, 6, 7, 12],
        pT = UU => ({
          rrwebMethod: UU,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function KT() {
        var UU;
        return null == KF || null === (UU = KF.__PosthogExtensions__) || void 0 === UU ? void 0 : UU.rrweb
      }

      function TT() {
        var UU;
        return null === (UU = KT()) || void 0 === UU ? void 0 : UU.record
      }

      function wT(UU) {
        try {
          return JSON.stringify(UU)
        } catch (jU) {
          if (jU instanceof RangeError) throw jU;
          return JSON.stringify(UU, Bp())
        }
      }

      function qT(UU) {
        return lK(function(UU, jU) {
          void 0 === jU && (jU = {});
          var eU = function() {
              var UU = 4294967295;
              return {
                p(jU) {
                  for (var eU = UU, nU = 0; jU.length > nU; ++nU) eU = uK[255 & eU ^ jU[nU]] ^ eU >>> 8;
                  UU = eU
                },
                d: () => 4294967295 ^ UU
              }
            }(),
            nU = UU.length;
          eU.p(UU);
          var FU, OU, pU, KU, TU = (KU = 10 + ((FU = jU).filename && FU.filename.length + 1 || 0), function(UU, jU, eU, nU, FU, OU) {
              var pU = UU.length,
                KU = new Ip(nU + pU + 5 * (1 + Math.floor(pU / 7e3)) + 8),
                TU = KU.subarray(nU, KU.length - 8),
                wU = 0;
              if (!jU || 8 > pU)
                for (var qU = 0; pU >= qU; qU += 65535) {
                  var uU = qU + 65535;
                  pU > uU ? wU = TK(TU, wU, UU.subarray(qU, uU)) : (TU[qU] = OU, wU = TK(TU, wU, UU.subarray(qU, pU)))
                } else {
                  for (var AU = qK[jU - 1], lU = AU >>> 13, JU = 8191 & AU, WU = (1 << eU) - 1, aU = new Gp(32768), zU = new Gp(WU + 1), fU = Math.ceil(eU / 3), tU = 2 * fU, HU = function(jU) {
                      return (UU[jU] ^ UU[jU + 1] << fU ^ UU[jU + 2] << tU) & WU
                    }, DU = new hp(25e3), RU = new Gp(288), LU = new Gp(32), SU = 0, cU = 0, NU = (qU = 0, 0), XU = 0, oU = 0; pU > qU; ++qU) {
                    var EU = HU(qU),
                      BU = 32767 & qU,
                      ZU = zU[EU];
                    if (aU[BU] = ZU, zU[EU] = BU, qU >= XU) {
                      var rU = pU - qU;
                      if ((SU > 7e3 || NU > 24576) && rU > 423) {
                        wU = wK(UU, TU, 0, DU, RU, LU, cU, NU, oU, qU - oU, wU), NU = SU = cU = 0, oU = qU;
                        for (var YU = 0; 286 > YU; ++YU) RU[YU] = 0;
                        for (YU = 0; 30 > YU; ++YU) LU[YU] = 0
                      }
                      var IU = 2,
                        GU = 0,
                        hU = JU,
                        VU = BU - ZU & 32767;
                      if (rU > 2 && EU == HU(qU - VU))
                        for (var yU = Math.min(lU, rU) - 1, iU = Math.min(32767, qU), gU = Math.min(258, rU); iU >= VU && --hU && BU != ZU;) {
                          if (UU[qU + IU] == UU[qU + IU - VU]) {
                            for (var QU = 0; gU > QU && UU[qU + QU] == UU[qU + QU - VU]; ++QU);
                            if (QU > IU) {
                              if (IU = QU, GU = VU, QU > yU) break;
                              var CU = Math.min(VU, QU - 2),
                                mU = 0;
                              for (YU = 0; CU > YU; ++YU) {
                                var kU = qU - VU + YU + 32768 & 32767,
                                  sU = kU - aU[kU] + 32768 & 32767;
                                sU > mU && (mU = sU, ZU = kU)
                              }
                            }
                          }
                          VU += (BU = ZU) - (ZU = aU[BU]) + 32768 & 32767
                        }
                      if (GU) {
                        DU[NU++] = 268435456 | Cp[IU] << 18 | mp[GU];
                        var bU = 31 & Cp[IU],
                          MU = 31 & mp[GU];
                        cU += Vp[bU] + yp[MU], ++RU[257 + bU], ++LU[MU], XU = qU + IU, ++SU
                      } else DU[NU++] = UU[qU], ++RU[UU[qU]]
                    }
                  }
                  wU = wK(UU, TU, OU, DU, RU, LU, cU, NU, oU, qU - oU, wU)
                }
              return jK(KU, 0, nU + UK(wU) + 8)
            }(OU = UU, null == (pU = jU).level ? 6 : pU.level, null == pU.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(OU.length)))) : 12 + pU.mem, KU, 0, !0)),
            wU = TU.length;
          return function(UU, jU) {
            var eU = jU.filename;
            if (UU[0] = 31, UU[1] = 139, UU[2] = 8, UU[8] = 2 > jU.level ? 4 : 9 == jU.level ? 2 : 0, UU[9] = 3, 0 != jU.mtime && AK(UU, 4, Math.floor(new Date(jU.mtime || Date.now()) / 1e3)), eU) {
              UU[3] = 8;
              for (var nU = 0; eU.length >= nU; ++nU) UU[nU + 10] = eU.charCodeAt(nU)
            }
          }(TU, jU), AK(TU, wU - 8, eU.d()), AK(TU, wU - 4, nU), TU
        }(function(UU) {
          var jU = UU.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(UU);
          for (var eU = new Ip(UU.length + (UU.length >>> 1)), nU = 0, FU = function(UU) {
              eU[nU++] = UU
            }, OU = 0; jU > OU; ++OU) {
            if (nU + 5 > eU.length) {
              var pU = new Ip(nU + 8 + (jU - OU << 1));
              pU.set(eU), eU = pU
            }
            var KU = UU.charCodeAt(OU);
            128 > KU ? FU(KU) : 2048 > KU ? (FU(192 | KU >>> 6), FU(128 | 63 & KU)) : KU > 55295 && 57344 > KU ? (FU(240 | (KU = 65536 + (1047552 & KU) | 1023 & UU.charCodeAt(++OU)) >>> 18), FU(128 | KU >>> 12 & 63), FU(128 | KU >>> 6 & 63), FU(128 | 63 & KU)) : (FU(224 | KU >>> 12), FU(128 | KU >>> 6 & 63), FU(128 | 63 & KU))
          }
          return jK(eU, 0, nU)
        }(wT(UU))), !0)
      }

      function uT(UU) {
        return AT.apply(this, arguments)
      }

      function AT() {
        return AT = OU((function*(UU) {
          const jU = yield function(UU) {
            return EF.apply(this, arguments)
          }(wT(UU), zK.DEBUG, {
            rethrow: !0
          });
          return lK(new Uint8Array(yield jU.arrayBuffer()), !0)
        })), AT.apply(this, arguments)
      }
      let lT, JT;
      const WT = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let aT = !1;

      function zT(UU) {
        var jU;
        return uF(UU) && 0 === UU.length ? (lT = null !== (jU = lT) && void 0 !== jU ? jU : qT([]), lT) : qT(UU)
      }

      function fT(UU) {
        return tT.apply(this, arguments)
      }

      function tT() {
        return (tT = OU((function*(UU) {
          var jU;
          return uF(UU) && 0 === UU.length ? lT || (JT = null !== (jU = JT) && void 0 !== jU ? jU : uT([]).then((UU => (lT = UU, UU))).catch((UU => {
            throw lT = void 0, JT = void 0, UU
          })), JT) : uT(UU)
        }))).apply(this, arguments)
      }

      function HT(UU) {
        return WT && !aT && function(UU) {
          return 2 === UU.type || 3 === UU.type && (0 === UU.data.source || 8 === UU.data.source)
        }(UU)
      }

      function DT(UU) {
        return {
          event: UU,
          size: rp(UU)
        }
      }

      function RT(UU, jU) {
        return nU(nU({}, UU), {}, {
          data: jU,
          cv: "2024-10"
        })
      }

      function LT(UU, jU) {
        return nU(nU({}, UU), {}, {
          cv: "2024-10",
          data: nU(nU({}, UU.data), jU)
        })
      }

      function ST(UU) {
        try {
          if (2 === UU.type) return DT(RT(UU, qT(UU.data)));
          if (3 === UU.type && 0 === UU.data.source) return DT(LT(UU, {
            texts: zT(UU.data.texts),
            attributes: zT(UU.data.attributes),
            removes: zT(UU.data.removes),
            adds: zT(UU.data.adds)
          }));
          if (3 === UU.type && 8 === UU.data.source) return DT(LT(UU, {
            adds: UU.data.adds ? qT(UU.data.adds) : void 0,
            removes: UU.data.removes ? qT(UU.data.removes) : void 0
          }))
        } catch (UU) {
          FT.warn("could not compress event - will use uncompressed event", UU)
        }
        return {
          event: UU,
          size: Zp(UU)
        }
      }

      function cT() {
        return (cT = OU((function*(UU) {
          try {
            if (2 === UU.type) return DT(RT(UU, yield uT(UU.data)));
            if (3 === UU.type && 0 === UU.data.source) {
              const [jU, eU, nU, FU] = yield Promise.all([fT(UU.data.texts), fT(UU.data.attributes), fT(UU.data.removes), fT(UU.data.adds)]);
              return DT(LT(UU, {
                texts: jU,
                attributes: eU,
                removes: nU,
                adds: FU
              }))
            }
            if (3 === UU.type && 8 === UU.data.source) {
              const [jU, eU] = yield Promise.all([UU.data.adds ? uT(UU.data.adds) : void 0, UU.data.removes ? uT(UU.data.removes) : void 0]);
              return DT(LT(UU, {
                adds: jU,
                removes: eU
              }))
            }
          } catch (jU) {
            return (UU => {
              if (!UU || "object" != typeof UU) return !1;
              const jU = "name" in UU ? String(UU.name) : "";
              return (UU => !(!UU || "object" != typeof UU) && "NotReadableError" === ("name" in UU ? String(UU.name) : ""))(UU) || jU === SF
            })(jU) && (aT = !0), FT.warn("could not compress event asynchronously - trying synchronous compression", jU), ST(UU)
          }
          return {
            event: UU,
            size: Zp(UU)
          }
        }))).apply(this, arguments)
      }

      function NT(UU, jU) {
        return 5 === UU.type && UU.data.tag === jU
      }

      function XT(UU) {
        return NT(UU, "sessionIdle")
      }

      function oT(UU) {
        return NT(UU, "$session_ending")
      }

      function ET(UU) {
        return NT(UU, "$session_starting")
      }
      var BT = class {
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
          return XK(this._instance.get_property(CO), this.sessionId)
        }
        get zt() {
          var UU;
          const jU = null === (UU = this.ne) || void 0 === UU ? void 0 : UU.sampleRate;
          return fF(jU) ? jU : null
        }
        get ie() {
          var UU, jU;
          return null !== (UU = null === (jU = this.re) || void 0 === jU ? void 0 : jU.getMinimumDuration(this.sessionId)) && void 0 !== UU ? UU : null
        }
        constructor(UU, jU) {
          this._instance = UU, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (UU, jU, eU) => {
            var nU, FU, OU, pU;
            if (!eU) return;
            if (UU === this.Xt && jU === this.je) return;
            const KU = !eU.noSessionId && (eU.activityTimeout || eU.sessionPastMaximumLength),
              TU = this.Xt,
              wU = this.je;
            var qU;
            if (KU && this.Vt("$session_ending", {
                currentSessionId: TU,
                currentWindowId: wU,
                nextSessionId: UU,
                nextWindowId: jU,
                changeReason: eU,
                lastActivityTimestamp: this.le,
                flushed_size: null === (qU = this.Be) || void 0 === qU ? void 0 : qU.currentTrackedSize(TU)
              }), null === (nU = this._instance.persistence) || void 0 === nU || nU.unregister("$debug_first_full_snapshot_timestamp"), null === (FU = KT()) || void 0 === FU || null === (OU = FU.resetMaxDepthState) || void 0 === OU || OU.call(FU), this.Vt("$session_id_change", {
                sessionId: UU,
                windowId: jU,
                changeReason: eU
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === UU && this.je === jU)) {
              const jU = this.Xt !== UU && !1 !== this.de;
              this.de = "unknown", this.He(jU)
            }
            KU && this.Vt("$session_starting", {
              previousSessionId: TU,
              previousWindowId: wU,
              nextSessionId: UU,
              nextWindowId: jU,
              changeReason: eU,
              lastActivityTimestamp: this.le
            }), null === (pU = this.re) || void 0 === pU || pU.makeSamplingDecisions(UU)
          }, this.Ue = !1, this.We = () => {
            var UU;
            return (null === (UU = this._instance.persistence) || void 0 === UU ? void 0 : UU.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var UU, jU;
            if (0 === this.Rt.data.length) return null;
            const eU = null === (UU = this.Rt.data[0]) || void 0 === UU ? void 0 : UU.timestamp,
              nU = null === (jU = this.Rt.data[this.Rt.data.length - 1]) || void 0 === jU ? void 0 : jU.timestamp;
            return fF(eU) && fF(nU) ? nU - eU : null
          }, this.Ge = () => {
            var UU, jU;
            const eU = this.ie;
            if (!fF(eU)) return !1;
            if (null === (UU = null === (jU = this._instance.config.session_recording) || void 0 === jU ? void 0 : jU.strictMinimumDuration) || void 0 === UU || !UU) {
              const UU = this.Qe;
              return fF(UU) && UU >= 0 && eU > UU
            }
            if (this.We()) return !1;
            const nU = this.Ve();
            return !!aF(nU) || eU > nU || (null === (FU = this._instance.persistence) || void 0 === FU || FU.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var FU
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == FF ? void 0 : FF.visibilityState) && ("visible" === FF.visibilityState && (this.Je = !0), this.Vt("window " + FF.visibilityState, {}))
          }, this.Je = null == jU || jU;
          const {
            sessionId: eU,
            windowId: nU,
            sessionStartTimestamp: FU
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = eU, this.je = nU, this._sessionStartTimestamp = FU, this.et = new cp(this._instance), this.Y = new Sp(this._instance), this.tt = new Np(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || FT.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new fK(this._instance)
        }
        setDocumentWasEverVisible(UU) {
          UU && (this.Je = !0)
        }
        get ln() {
          var UU, jU, eU, nU, FU, OU, pU, KU, TU;
          const wU = null === (UU = this.ne) || void 0 === UU ? void 0 : UU.masking,
            qU = {
              maskAllInputs: null === (jU = this._instance.config.session_recording) || void 0 === jU ? void 0 : jU.maskAllInputs,
              maskTextSelector: null === (eU = this._instance.config.session_recording) || void 0 === eU ? void 0 : eU.maskTextSelector,
              blockSelector: null === (nU = this._instance.config.session_recording) || void 0 === nU ? void 0 : nU.blockSelector,
              maskAllElementAttributes: null === (FU = this._instance.config.session_recording) || void 0 === FU ? void 0 : FU.maskAllElementAttributes
            },
            uU = null !== (OU = null == qU ? void 0 : qU.maskAllInputs) && void 0 !== OU ? OU : null == wU ? void 0 : wU.maskAllInputs,
            AU = null !== (pU = null == qU ? void 0 : qU.maskTextSelector) && void 0 !== pU ? pU : null == wU ? void 0 : wU.maskTextSelector,
            lU = null !== (KU = null == qU ? void 0 : qU.blockSelector) && void 0 !== KU ? KU : null == wU ? void 0 : wU.blockSelector,
            JU = null !== (TU = null == qU ? void 0 : qU.maskAllElementAttributes) && void 0 !== TU ? TU : null == wU ? void 0 : wU.maskAllElementAttributes;
          return JF(uU) && JF(AU) && JF(lU) && JF(JU) ? void 0 : {
            maskAllInputs: null == uU || uU,
            maskTextSelector: AU,
            blockSelector: lU,
            maskAllElementAttributes: JU
          }
        }
        un() {
          var UU;
          if (this.xe) return;
          const jU = null === (UU = this.ne) || void 0 === UU ? void 0 : UU.masking;
          if (zF(jU)) return;
          const eU = this._instance.config.session_recording,
            nU = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((UU => {
              const nU = null == eU ? void 0 : eU[UU],
                FU = jU[UU];
              return !JF(nU) && nU !== FU
            }));
          0 !== nU.length && (this.xe = !0, FT.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + nU.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == eU ? void 0 : eU.maskAllInputs,
              maskTextSelector: null == eU ? void 0 : eU.maskTextSelector,
              blockSelector: null == eU ? void 0 : eU.blockSelector,
              maskAllElementAttributes: null == eU ? void 0 : eU.maskAllElementAttributes
            },
            project: jU
          }))
        }
        get cn() {
          var UU;
          return DF(null === (UU = this._instance.config.session_recording.canvasCapture) || void 0 === UU ? void 0 : UU.resolutionScale, .1, 1, IF("canvas recording resolution scale"), 1)
        }
        get dn() {
          var UU, jU, eU, nU, FU, OU, pU;
          const KU = this._instance.config.session_recording.captureCanvas,
            TU = null === (UU = this.ne) || void 0 === UU ? void 0 : UU.canvasRecording,
            wU = null !== (jU = null !== (eU = null == KU ? void 0 : KU.recordCanvas) && void 0 !== eU ? eU : null == TU ? void 0 : TU.enabled) && void 0 !== jU && jU,
            qU = null !== (nU = null !== (FU = null == KU ? void 0 : KU.canvasFps) && void 0 !== FU ? FU : null == TU ? void 0 : TU.fps) && void 0 !== nU ? nU : 4;
          let uU = null !== (OU = null !== (pU = null == KU ? void 0 : KU.canvasQuality) && void 0 !== pU ? pU : null == TU ? void 0 : TU.quality) && void 0 !== OU ? OU : .4;
          if ("string" == typeof uU) {
            const UU = parseFloat(uU);
            uU = isNaN(UU) ? .4 : UU
          }
          return {
            enabled: wU,
            fps: DF(qU, 0, 12, IF("canvas recording fps"), 4),
            quality: DF(uU, 0, 1, IF("canvas recording quality"), .4)
          }
        }
        get hn() {
          var UU;
          const jU = !!(null === (UU = this.ne) || void 0 === UU ? void 0 : UU.consoleLogRecordingEnabled),
            eU = this._instance.config.enable_recording_console_log;
          return null != eU ? eU : jU
        }
        get tu() {
          var UU, jU, eU;
          const nU = null === (UU = this.ne) || void 0 === UU ? void 0 : UU.networkPayloadCapture,
            FU = {
              recordHeaders: null === (jU = this._instance.config.session_recording) || void 0 === jU ? void 0 : jU.recordHeaders,
              recordBody: null === (eU = this._instance.config.session_recording) || void 0 === eU ? void 0 : eU.recordBody
            },
            OU = (null == FU ? void 0 : FU.recordHeaders) || (null == nU ? void 0 : nU.recordHeaders),
            pU = (null == FU ? void 0 : FU.recordBody) || (null == nU ? void 0 : nU.recordBody),
            KU = nT(this._instance.config.capture_performance),
            TU = nT(null == nU ? void 0 : nU.capturePerformance),
            wU = !!(tF(KU) ? KU : TU);
          return OU || pU || wU ? {
            recordHeaders: OU,
            recordBody: pU,
            recordPerformance: wU
          } : void 0
        }
        vn() {
          var UU, jU;
          const eU = [],
            FU = null === (UU = KF.__PosthogExtensions__) || void 0 === UU || null === (UU = UU.rrwebPlugins) || void 0 === UU ? void 0 : UU.getRecordConsolePlugin;
          FU && this.hn && eU.push(FU());
          const OU = null === (jU = KF.__PosthogExtensions__) || void 0 === jU || null === (jU = jU.rrwebPlugins) || void 0 === jU ? void 0 : jU.getRecordNetworkPlugin;
          if (this.tu && AF(OU))
            if (!VF.includes(OF.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const UU = AF(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              eU.push(OU(nU(nU({}, ((UU, jU, eU) => {
                const FU = {
                    payloadSizeLimitBytes: eO.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...eO.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...jU.payloadHostDenyList || [], ...eO.payloadHostDenyList]
                  },
                  OU = !1 !== UU.session_recording.recordHeaders && jU.recordHeaders,
                  pU = !1 !== UU.session_recording.recordBody && jU.recordBody,
                  KU = !1 !== UU.capture_performance && jU.recordPerformance,
                  TU = (UU => {
                    const jU = jO(UU);
                    return UU => ((null == UU ? void 0 : UU.requestBody) && (UU.requestBody = TO(UU.requestBody, UU.requestHeaders, jU, "Request")), (null == UU ? void 0 : UU.responseBody) && (UU.responseBody = TO(UU.responseBody, UU.responseHeaders, jU, "Response")), UU)
                  })(FU),
                  wU = jU => {
                    return TU(((UU, jU, eU) => {
                      var nU;
                      if (null == eU ? void 0 : eU(UU.name)) return;
                      const FU = yF(UU.name);
                      let OU = 0 === jU.indexOf("http") ? null === (nU = yF(jU)) || void 0 === nU ? void 0 : nU.pathname : jU;
                      "/" === OU && (OU = "");
                      const pU = null == FU ? void 0 : FU.pathname.replace(OU || "", "");
                      return FU && pU && KO.some((UU => 0 === pU.indexOf(UU))) ? void 0 : UU
                    })((pO((nU = jU).requestHeaders), pO(nU.responseHeaders), nU), UU.api_host, eU));
                    var nU
                  },
                  qU = AF(UU.session_recording.maskNetworkRequestFn);
                return qU && AF(UU.session_recording.maskCapturedNetworkRequestFn) ? YF.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : qU && (UU.session_recording.maskCapturedNetworkRequestFn = jU => {
                  const eU = UU.session_recording.maskNetworkRequestFn({
                    url: jU.name
                  });
                  return !eU && jU.isInitial ? eU : nU(nU({}, jU), {}, {
                    name: null == eU ? void 0 : eU.url
                  })
                }), FU.maskRequestFn = AF(UU.session_recording.maskCapturedNetworkRequestFn) ? jU => {
                  var eU, nU;
                  const FU = wU(jU);
                  if (!FU) return;
                  const OU = FU.isInitial ? {
                      name: "",
                      entryType: FU.entryType,
                      startTime: FU.startTime,
                      duration: FU.duration,
                      endTime: FU.endTime,
                      timeOrigin: FU.timeOrigin,
                      timestamp: FU.timestamp,
                      isInitial: !0
                    } : void 0,
                    pU = null === (eU = (nU = UU.session_recording).maskCapturedNetworkRequestFn) || void 0 === eU ? void 0 : eU.call(nU, FU);
                  return zF(pU) && OU ? (qO.add(OU), OU) : null != pU ? pU : void 0
                } : UU => function(UU) {
                  if (!JF(UU)) return UU.requestBody = wO(UU.requestBody, "Request"), UU.responseBody = wO(UU.responseBody, "Response"), UU
                }(wU(UU)), nU(nU(nU({}, eO), FU), {}, {
                  recordHeaders: OU,
                  recordBody: pU,
                  recordPerformance: KU,
                  recordInitialRequests: KU,
                  streamNetworkBody: !0 === UU.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.tu, UU)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else FT.info("NetworkCapture not started because we are on localhost.");
          return eU
        }
        pn(UU) {
          return this._instance.config.disable_capture_url_hashes ? LF(UU) : UU
        }
        mn(UU) {
          const jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? LF(UU) : this.pn(UU),
            eU = this._instance.config.mask_personal_data_properties ? [...BK, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(UU, jU) {
            if (!UU || !jU || !jU.length) return UU;
            const eU = UU.split("#"),
              nU = eU[1],
              FU = (eU[0] || "").split("?"),
              OU = FU[1],
              pU = FU[0],
              KU = (OU || "").split("&"),
              TU = [];
            for (let qU = 0; KU.length > qU; qU++) {
              const UU = KU[qU].split("=");
              uF(UU) && (jU.includes(UU[0]) ? TU.push(UU[0] + "=<masked>") : TU.push(KU[qU]))
            }
            let wU = pU;
            return null != OU && (wU += "?" + TU.join("&")), null != nU && (wU += "#" + nU), wU
          }(jU, eU))
        }
        gn(UU) {
          const jU = this._instance.config.session_recording;
          if (jU.maskCapturedNetworkRequestFn) {
            var eU;
            const nU = jU.maskCapturedNetworkRequestFn({
              name: UU
            });
            return null !== (eU = null == nU ? void 0 : nU.name) && void 0 !== eU ? eU : null == nU ? void 0 : nU.url
          }
          if (jU.maskNetworkRequestFn) {
            const eU = jU.maskNetworkRequestFn({
              url: UU
            });
            return null == eU ? void 0 : eU.url
          }
          return UU
        }
        yn(UU) {
          try {
            return UU.rrwebMethod(), !0
          } catch (jU) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: UU.enqueuedAt || Date.now(),
              attempt: UU.attempt + 1,
              rrwebMethod: UU.rrwebMethod
            }) : FT.warn("could not emit queued rrweb event.", jU, UU), !1
          }
        }
        Vt(UU, jU) {
          return this.yn(pT((() => TT().addCustomEvent(UU, jU))))
        }
        bn() {
          var UU;
          return this.ae && !0 === (null === (UU = this._instance.config.session_recording) || void 0 === UU ? void 0 : UU.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(UU) {
          if (!this.bn()) return !1;
          try {
            const jU = TT();
            return !!jU && (jU.addCustomEvent("$json_ld", UU), this.bn())
          } catch (UU) {
            return !1
          }
        }
        kn() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var jU;
            return null === (jU = this._n) || void 0 === jU ? void 0 : jU.scan(UU)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !eF) return;
            const UU = new URL(eF.location.href),
              jU = this.mn(UU.origin + UU.pathname + UU.search);
            this.xn !== jU && (this.xn = jU, this.Vt("$url_changed", {
              href: jU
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
          return this.yn(pT((() => TT().takeFullSnapshot())))
        }
        get In() {
          var UU, jU, eU;
          if ((null === (UU = this.re) || void 0 === UU ? void 0 : UU.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var nU;
            const UU = null === (nU = this._instance.config.session_recording) || void 0 === nU ? void 0 : nU.trigger_pending_buffer_interval_millis;
            return fF(UU) && Number.isFinite(UU) && UU >= 1e3 && 36e5 >= UU ? UU : 6e4
          }
          return null !== (jU = null === (eU = this._instance.config.session_recording) || void 0 === eU ? void 0 : eU.full_snapshot_interval_millis) && void 0 !== jU ? jU : 3e5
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
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (UU = this._n) || void 0 === UU || UU.scan(), clearInterval(this.Tn), FT.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var UU;
          this.Y.urlBlocked && (null === (UU = this._n) || void 0 === UU || UU.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), FT.info("recording resumed"))
        }
        $n(UU, jU) {
          var eU;
          if ("event" === UU && this.Rn(), !this.ue && (null === (eU = this.re) || void 0 === eU ? void 0 : eU.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var nU, FU;
              const eU = "url" === UU ? mO : kO;
              null === (nU = this._instance.persistence) || void 0 === nU || nU.register({
                [eU]: this.sessionId
              }), null === (FU = this.re) || void 0 === FU || FU.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(UU + "_trigger_matched", {
                ["url" === UU ? "matchedUrl" : "matchedEvent"]: jU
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
          let jU;
          try {
            jU = lF(UU) ? UU : JSON.parse(UU)
          } catch (UU) {
            return void FT.warn("persisted remote config for session recording is invalid and will be ignored", UU)
          }
          if (!this.isStarted && !this.Ue) {
            var eU;
            const nU = null !== (eU = jU.cache_timestamp) && void 0 !== eU ? eU : Date.now();
            if (Date.now() - nU > 36e5) return void FT.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: nU,
              persistedConfig: UU
            })
          }
          return jU
        }
        On(UU, jU, eU) {
          this._instance.get_property(UU) && (jU(), eU())
        }
        start(UU) {
          var jU, eU;
          const nU = this.ne;
          if (!nU) return void FT.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const UU = !1 !== this.de && !this.we;
            this.Ke(UU ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = UU, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: FU,
            windowId: OU,
            sessionStartTimestamp: pU
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = FU, this.je = OU, this._sessionStartTimestamp = pU, this.Ln(), null === (jU = this._instance.persistence) || void 0 === jU || jU.unregister("$debug_first_full_snapshot_timestamp"), (null == nU ? void 0 : nU.endpoint) && (this.oe = null == nU ? void 0 : nU.endpoint), this.re = 2 === (null == nU ? void 0 : nU.version) && (null == nU ? void 0 : nU.triggerGroups) && nU.triggerGroups.length > 0 ? new EK(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new oK(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(nU), null === (eU = this.Wt) || void 0 === eU || eU.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((UU, jU) => this.$n(UU, jU))), this.On(yO, (() => {
            this.overrideSampling()
          }), (() => {
            var UU;
            return null === (UU = this._instance.persistence) || void 0 === UU ? void 0 : UU.unregister(yO)
          })), this.On(iO, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var UU;
            return null === (UU = this._instance.persistence) || void 0 === UU ? void 0 : UU.unregister(iO)
          })), this.On(QO, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var UU;
            return null === (UU = this._instance.persistence) || void 0 === UU ? void 0 : UU.unregister(QO)
          })), this.On(gO, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var UU;
            return null === (UU = this._instance.persistence) || void 0 === UU ? void 0 : UU.unregister(gO)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (hF(eF, "beforeunload", this.Ze), hF(eF, "pagehide", this.en), hF(eF, "offline", this.nn), hF(eF, "online", this.rn), hF(FF, "visibilitychange", this.sn), !this.De && AF(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && AF(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((UU, jU, eU) => {
              var nU;
              null === (nU = this.Ne) || void 0 === nU || nU.call(this), this.Ne = void 0, this.qe(UU, jU, eU)
            }))
          })) : AF(this.Yt.on) || FT.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), zF(this.Le) && (this.Le = this._instance.on("eventCaptured", (UU => {
            try {
              if ("$pageview" === UU.event) {
                const jU = (null == UU ? void 0 : UU.properties.$current_url) ? this.mn(UU.properties.$current_url) : "";
                if (!jU) return;
                this.Vt("$pageview", {
                  href: jU
                })
              }
            } catch (UU) {
              FT.error("Could not add $pageview to rrweb session", UU)
            }
          }))), "active" === this.status && this.qt(UU || "recording_initialized"))
        }
        Fn() {
          var UU, jU, eU, nU, FU, OU;
          null == eF || eF.removeEventListener("beforeunload", this.Ze), null == eF || eF.removeEventListener("pagehide", this.en), null == eF || eF.removeEventListener("offline", this.nn), null == eF || eF.removeEventListener("online", this.rn), null == FF || FF.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (UU = this.Le) || void 0 === UU || UU.call(this), this.Le = void 0, null === (jU = this.Wt) || void 0 === jU || jU.call(this), this.Wt = void 0, null === (eU = this.De) || void 0 === eU || eU.call(this), this.De = void 0, null === (nU = this.Fe) || void 0 === nU || nU.call(this), this.Fe = void 0, null === (FU = this.Ne) || void 0 === FU || FU.call(this), this.Ne = void 0, null === (OU = this.re) || void 0 === OU || OU.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var UU, jU;
          null === (UU = this.Bn) || void 0 === UU || UU.stop(), this.ce = [], null === (jU = this._n) || void 0 === jU || jU.stop(), this._n = void 0, this.ae = !1;
          try {
            var eU;
            null === (eU = this.se) || void 0 === eU || eU.call(this)
          } catch (UU) {
            FT.warn("could not stop rrweb", UU)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const UU = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            UU === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), FT.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), FT.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), FT.info("stopped")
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
            var jU, eU;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (jU = KT()) || void 0 === jU || null === (eU = jU.resetSnapshotCostState) || void 0 === eU || eU.call(jU), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(UU ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(UU) {
          let {
            preserveLogDedup: jU = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !JF(UU), this.Hn = UU, JF(UU)) return void(jU || (this.Vn = void 0));
          if (this.Ue) return;
          const eU = `${this.sessionId}:${UU}`;
          eU !== this.Vn && (this.Vn = eU, FT.info(`holding buffer: ${UU}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: UU = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, UU && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), FT.info("discarded")
        }
        Qn(UU, jU, eU, nU, FU) {
          if (-1 === eU) return this.me += 1, void FT.warn("could not stringify event - dropping it to keep the rest of the recording");
          const OU = {
            $snapshot_bytes: eU,
            $snapshot_data: jU,
            $session_id: nU,
            $window_id: FU
          };
          "disabled" !== this.status ? (this.Zn(UU, nU), this.Jn(OU)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (UU) {
            this.Se || (this.Se = !0, FT.error("could not track full snapshot cost", UU))
          }
        }
        Xn() {
          var UU, jU;
          const eU = null === (UU = KT()) || void 0 === UU || null === (jU = UU.getLastSnapshotCost) || void 0 === jU ? void 0 : jU.call(UU);
          eU && eU !== this.Wn && (this.Wn = eU, 500 > eU.durationMs || FT.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(eU.durationMs),
            stylesheetMs: Math.round(eU.stylesheetMs),
            nodeCount: eU.nodeCount,
            cssRuleCount: eU.cssRuleCount,
            nonDeferrableCssRuleCount: eU.nonDeferrableCssRuleCount,
            deferredStylesheetCount: eU.deferredStylesheetCount
          }))
        }
        Zn(UU, jU) {
          2 !== UU.type ? 3 === UU.type && (JF(this.Te) || this.Te === jU || this.Re === jU || (this.Re = jU, FT.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: jU
          }), this.jt())) : this.Te = jU
        }
        Yn(UU) {
          UU.counted && UU.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), UU.counted = !1, this.Ae = this.Ae.filter((jU => jU !== UU))
        }
        ti(UU, jU, eU) {
          UU.processed || UU.generation !== this.Oe || (UU.processed = !0, this.Qn(UU.event, jU, eU, UU.targetSessionId, UU.targetWindowId))
        }
        ei(UU) {
          try {
            let jU, eU = UU.event;
            if (UU.compressionEnabled) try {
              ({
                event: eU,
                size: jU
              } = ST(UU.event))
            } catch (UU) {
              FT.warn("could not process queued compression event - will use uncompressed event", UU)
            }
            JF(jU) && (jU = Zp(UU.event));
            try {
              this.ti(UU, eU, jU)
            } catch (UU) {
              FT.warn("could not capture queued compression event", UU)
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
              FT.warn("could not drain queued compression event", UU)
            }
          }))
        }
        ni(UU, jU, eU, nU) {
          var FU = this;
          const pU = {
            event: UU,
            compressionEnabled: jU,
            targetSessionId: eU,
            targetWindowId: nU,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(pU), this.$e += 1;
          const KU = (TU = OU((function*() {
            try {
              if (pU.processed) return;
              let eU, nU;
              try {
                const FU = jU ? HT(UU) ? yield function(UU) {
                  return cT.apply(this, arguments)
                }(UU): ST(UU): {
                  event: UU,
                  size: Zp(UU)
                };
                eU = FU.event, nU = FU.size
              } catch (jU) {
                FT.warn("could not process queued compression event - will use uncompressed event", jU), eU = UU, nU = Zp(UU)
              }
              FU.ti(pU, eU, nU)
            } finally {
              FU.Yn(pU)
            }
          })), function() {
            return TU.apply(this, arguments)
          });
          var TU;
          this.jn = this.jn ? this.jn.catch((() => {})).then(KU) : KU()
        }
        onRRwebEmit(UU) {
          var jU, eU, nU, FU, OU, pU, KU, TU, wU, qU, uU, AU;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !UU || !lF(UU)) return;
          if (4 === UU.type) {
            const jU = this.mn(UU.data.href);
            if (this.xn = jU, !jU) return;
            UU.data.href = jU
          } else this.Sn();
          if (null === (jU = this.re) || void 0 === jU || jU.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((UU, jU) => this.$n(UU, jU))), this.Y.urlBlocked && (5 !== (qU = UU).type || "recording paused" !== qU.data.tag)) return;
          2 === UU.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (uU = this.Bn) || void 0 === uU || uU.reset(), null === (AU = this._instance.persistence) || void 0 === AU || AU.register_once({
            $debug_first_full_snapshot_timestamp: UU.timestamp
          }, void 0));
          const lU = 2 === UU.type && (null === (eU = this.re) || void 0 === eU ? void 0 : eU.hasPendingTriggers(this.sessionId));
          lU && this.ii();
          const JU = this.Bn ? this.Bn.throttleMutations(UU) : UU;
          if (!JU) return void(!0 === this.de && this.he++);
          const WU = function(UU) {
              const jU = UU;
              if (jU && lF(jU) && 6 === jU.type && lF(jU.data) && "rrweb/console@1" === jU.data.plugin) {
                jU.data.payload.payload.length > 10 && (jU.data.payload.payload = jU.data.payload.payload.slice(0, 10), jU.data.payload.payload.push("...[truncated]"));
                const eU = [];
                for (let UU = 0; jU.data.payload.payload.length > UU; UU++) eU.push(jU.data.payload.payload[UU] && jU.data.payload.payload[UU].length > 2e3 ? jU.data.payload.payload[UU].slice(0, 2e3) + "...[truncated]" : jU.data.payload.payload[UU]);
                return jU.data.payload.payload = eU, UU
              }
              return UU
            }(JU),
            aU = function(UU) {
              return oT(UU) ? UU.data.payload : null
            }(WU),
            zU = function(UU) {
              return ET(UU) ? UU.data.payload : null
            }(WU),
            fU = function(UU) {
              return XT(UU) ? UU.data.payload : null
            }(WU);
          aU || zU ? (null == aU ? void 0 : aU.lastActivityTimestamp) && (WU.timestamp = aU.lastActivityTimestamp) : (null == fU ? void 0 : fU.sessionId) || this.ri(WU);
          const tU = null !== (nU = null !== (FU = null !== (OU = null == aU ? void 0 : aU.currentSessionId) && void 0 !== OU ? OU : null == zU ? void 0 : zU.nextSessionId) && void 0 !== FU ? FU : null == fU ? void 0 : fU.sessionId) && void 0 !== nU ? nU : this.Xt,
            HU = null !== (pU = null !== (KU = null !== (TU = null == aU ? void 0 : aU.currentWindowId) && void 0 !== TU ? TU : null == zU ? void 0 : zU.nextWindowId) && void 0 !== KU ? KU : null == fU ? void 0 : fU.windowId) && void 0 !== pU ? pU : this.je;
          if (!0 === this.de && ! function(UU) {
              return XT(UU) || oT(UU) || ET(UU)
            }(WU)) return void(function(UU) {
            return 2 === UU.type || 4 === UU.type || 3 === UU.type && 9 !== UU.data.source
          }(WU) && this.he++);
          2 === WU.type && (this.he = 0), fU && (WU.timestamp = fU.lastActivityTimestamp + fU.threshold);
          const DU = this.ae;
          this.ae = !0, lU ? this.kn(!0) : DU || this.kn();
          const RU = null === (wU = this._instance.config.session_recording.compress_events) || void 0 === wU || wU;
          if (5 === WU.type && "$json_ld" === WU.data.tag) {
            let jU;
            try {
              jU = eF ? this.mn(eF.location.href) : void 0
            } catch (UU) {}
            WU.data.href = jU
          }
          if (this.$e > 0 || RU && HT(WU)) return void this.ni(WU, RU, tU, HU);
          const {
            event: LU,
            size: SU
          } = RU ? ST(WU) : {
            event: WU,
            size: Zp(WU)
          };
          this.Qn(WU, LU, SU, tU, HU)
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
          }) : pp
        }
        log(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var eU;
          null === (eU = this._instance.sessionRecording) || void 0 === eU || eU.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: jU,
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
            const jU = null == eF || null === (UU = eF.location) || void 0 === UU ? void 0 : UU.href;
            if (!jU) return;
            const eU = this.mn(jU);
            if (!eU) return;
            return new URL(eU).hostname || void 0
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((UU => 5 === (null == UU ? void 0 : UU.type) && !oT(UU) && !ET(UU)))
        }
        li() {
          var UU, jU;
          return null !== (UU = null === (jU = this.re) || void 0 === jU ? void 0 : jU.getPendingTriggerConditions(this.sessionId)) && void 0 !== UU ? UU : []
        }
        ui(UU) {
          if ("buffering" !== UU) return JF(this.ci) || this._instance.register_for_session({
            [dO]: []
          }), void(this.ci = void 0);
          const jU = this.li();
          if (0 === jU.length) return JF(this.ci) || this._instance.register_for_session({
            [dO]: []
          }), void(this.ci = void 0);
          const eU = jU.join(", "),
            nU = `${this.sessionId}:${eU}`;
          nU !== this.ci && (this.ci = nU, this._instance.register_for_session({
            [dO]: jU
          }), FT.info(`buffering: ${eU}`))
        }
        di() {
          var UU;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (UU = this._instance.persistence) || void 0 === UU ? void 0 : UU.hi) && aK.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, aK.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const UU = aK.Dt(this.an);
          aK.Pt(this.an), lF(UU) && uF(UU.data) && 0 !== UU.data.length && uF(UU.sizes) && UU.sizes.length === UU.data.length && fF(UU.size) && UU.sessionId === this.Xt && UU.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = UU))
        }
        Ye() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var jU;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (UU && this.fi(), this.Rt);
          const eU = this.Rt;
          null === (jU = this.re) || void 0 === jU || jU.ensureSamplingDecision(this.sessionId);
          const FU = this.Ge(),
            OU = this.status;
          if (this.ui(OU), "buffering" === OU || "paused" === OU || "disabled" === OU || FU) return !UU || "active" !== OU && "sampled" !== OU || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== eU) return this.Rt;
          if (eU.data.length > 0) {
            var pU;
            const UU = this.oi();
            Yp(eU).forEach((jU => {
              try {
                var eU;
                null === (eU = this.Be) || void 0 === eU || eU.trackSize(jU.sessionId, jU.size), this.mi(nU(nU(nU(nU({
                  $snapshot_bytes: jU.size,
                  $snapshot_data: jU.data,
                  $session_id: jU.sessionId,
                  $window_id: jU.windowId,
                  $lib: zK.LIB_NAME,
                  $lib_version: zK.LIB_VERSION,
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
                FT.warn("could not capture snapshot chunk - skipping it", UU)
              }
            })), JF(this.pi) || (aK.Pt(this.an), this.pi = void 0), null === (pU = this.re) || void 0 === pU || pU.onFlushComplete()
          }
          return this.tn()
        }
        Jn(UU) {
          var jU;
          const eU = 2 + ((null === (jU = this.Rt) || void 0 === jU ? void 0 : jU.data.length) || 0),
            nU = UU.$session_id,
            FU = this.Rt.sessionId !== nU;
          if (FU || !0 !== this.de && !this.ge && this.Rt.size + UU.$snapshot_bytes + eU > 943718.4) {
            const jU = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== jU) return;
            FU && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = nU, this.Rt.windowId = UU.$window_id
          }
          this.ge && (this.be || this.Rt.size + UU.$snapshot_bytes + eU > 943718.4) ? this.be = !0 : (this.Rt.size += UU.$snapshot_bytes, this.Rt.data.push(UU.$snapshot_data), this.Rt.sizes.push(UU.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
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
          var UU, jU;
          const eU = null === (UU = this.Rt) || void 0 === UU ? void 0 : UU.data[(null === (jU = this.Rt) || void 0 === jU ? void 0 : jU.data.length) - 1];
          return eU ? eU.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let UU = -1;
          for (let jU = this.Rt.data.length - 1; jU >= 0; jU--)
            if (4 === this.Rt.data[jU].type) {
              UU = jU;
              break
            } return 0 > UU ? this.tn() : (this.Rt.data = this.Rt.data.slice(UU), this.Rt.sizes = this.Rt.sizes.slice(UU), this.Rt.size = this.Rt.sizes.reduce(((UU, jU) => UU + jU), 0), this.Rt)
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
        qt(UU, jU) {
          this._instance.register_for_session({
            [Op]: UU
          }), FT.info(UU.replace("_", " "), jU), "session_id_changed" !== UU && this.Vt("$recording_started", nU({
            reason: UU
          }, jU))
        }
        gi(UU) {
          var jU;
          return 3 === UU.type && -1 !== OT.indexOf(null === (jU = UU.data) || void 0 === jU ? void 0 : jU.source)
        }
        ri(UU) {
          const jU = this.gi(UU);
          jU || !0 === this.de || UU.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: UU.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: eU,
            sessionId: nU
          } = this.Yt.checkAndGetSessionAndWindowId(!jU, UU.timestamp);
          let FU = !1;
          if (jU && (this.le = UU.timestamp, this.de)) {
            const jU = "unknown" === this.de;
            this.de = !1, jU || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: UU.type
            }), FU = !0)
          }
          const OU = this.Xt !== nU,
            pU = this.je !== eU;
          if (this.je = eU, this.Xt = nU, OU || pU) {
            const UU = OU && !1 !== this.de;
            UU && (this.de = "unknown"), this.He(UU)
          } else if (jU && this.Rn(), FU) {
            var KU;
            const UU = ["sampled", "active"].includes(this.status) || (null === (KU = this.re) || void 0 === KU ? void 0 : KU.hasPendingTriggers(this.sessionId));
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
            [np]: this.yi,
            [Fp]: this._e
          }
        }
        get yi() {
          var UU, jU, eU;
          return !!this.se && (null === (UU = null === (jU = TT()) || void 0 === jU || null === (eU = jU.isRecording) || void 0 === eU ? void 0 : eU.call(jU)) || void 0 === UU || UU)
        }
        Dn() {
          var UU;
          if (this.se) return;
          this._e = !0;
          const jU = {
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
            eU = this._instance.config.session_recording;
          for (const [qU, uU] of Object.entries(eU || {}))
            if (qU in jU)
              if ("maskInputOptions" === qU) jU.maskInputOptions = nU({
                password: !0
              }, uU);
              else if ("sampling" === qU) {
            const UU = null != uU ? uU : {},
              eU = {};
            JF(UU.mousemove) || (eU.mousemove = UU.mousemove), JF(UU.mouseInteraction) || (eU.mouseInteraction = UU.mouseInteraction), jU.sampling = eU
          } else jU[qU] = uU;
          var FU, OU, pU, KU;
          !0 === (null == eU ? void 0 : eU.captureJsonLd) && !0 !== jU.slimDOMOptions && "all" !== jU.slimDOMOptions && (jU.slimDOMOptions = nU(nU({}, jU.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (jU.recordCanvas = !0, jU.sampling = nU(nU({}, jU.sampling), {}, {
            canvas: this.dn.fps
          }), jU.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, jU.canvasResolutionScale = this.cn, jU.canvasMasking = {
            configured: () => {
              var UU;
              return AF(null === (UU = this._instance.config.session_recording) || void 0 === UU || null === (UU = UU.canvasCapture) || void 0 === UU ? void 0 : UU.maskRegionsFn)
            },
            regionsFn: UU => {
              var jU;
              const eU = null === (jU = this._instance.config.session_recording) || void 0 === jU || null === (jU = jU.canvasCapture) || void 0 === jU ? void 0 : jU.maskRegionsFn;
              if (AF(eU)) try {
                var nU;
                return null !== (nU = eU(UU)) && void 0 !== nU ? nU : null
              } catch (UU) {
                return this.Ie || (this.Ie = !0, FT.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", UU)), null
              }
            }
          }), this.ln && (jU.maskAllInputs = null === (FU = this.ln.maskAllInputs) || void 0 === FU || FU, jU.maskTextSelector = null !== (OU = this.ln.maskTextSelector) && void 0 !== OU ? OU : void 0, jU.blockSelector = null !== (pU = this.ln.blockSelector) && void 0 !== pU ? pU : void 0, jU.maskAllElementAttributes = null !== (KU = this.ln.maskAllElementAttributes) && void 0 !== KU && KU), jU.maskAllElementAttributes && jU.maskAttributeFn && (jU.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, FT.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const TU = TT();
          if (!TU) return void FT.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (UU = this.Bn) && void 0 !== UU ? UU : new JK(TU, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (UU, jU) => {
              const eU = `Too many mutations on node '${UU}'. Rate limiting. This could be due to SVG animations or something similar`;
              FT.info(eU, {
                node: jU
              }), this.log("[SessionRecording] " + eU, "warn")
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
          const wU = this.vn();
          if (this.se = TU(nU(nU({
              emit: UU => {
                this.onRRwebEmit(UU)
              },
              plugins: wU,
              errorHandler: (UU, jU) => "rrweb" === jU && (this.Me || (this.Me = !0, FT.error("rrweb internal error - recording will continue but may be incomplete", UU)), !0)
            }, jU), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void FT.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == eU ? void 0 : eU.captureJsonLd) && FF && (null == eF ? void 0 : eF.MutationObserver) && !this._n && (this._n = function(UU, jU, eU) {
            const nU = new WeakMap,
              FU = eU.getCaptureState || (() => !0);
            let OU = ZK;
            const pU = function(UU, jU) {
                const eU = jU.attributeFilter;
                return jU.maskAllElementAttributes || jU.maskAttributeFn || (null == eU ? void 0 : eU.length) && !eU.includes("id") ? IK : eU => {
                  const nU = UU.getElementById(eU);
                  return !!nU && "SCRIPT" !== nU.nodeName && (!jU.isRecordedElement || jU.isRecordedElement(nU)) && !jT(nU, jU.blockClass, jU.blockSelector)
                }
              }(UU, eU),
              KU = jU => {
                try {
                  const KU = FU();
                  if (!OU || !1 === KU || !jU.isConnected || jU.ownerDocument !== UU || function(UU, jU) {
                      return jT(UU, jU.blockClass, jU.blockSelector) || jT(UU, jU.maskTextClass, jU.maskTextSelector)
                    }(jU, eU)) return;
                  const TU = function(UU) {
                    let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IK,
                      eU = arguments.length > 2 ? arguments[2] : void 0;
                    if (!UU || UU.length > ZK) return null;
                    try {
                      const nU = JSON.parse(UU),
                        FU = {
                          maskUrl: eU,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        OU = uF(nU) ? nU.map((UU => PK(UU, jU, FU))) : PK(nU, jU, FU);
                      if (FU.exceeded || aF(OU) || uF(OU) && (!OU.length || OU.some(aF))) return null;
                      const pU = JSON.stringify(OU);
                      return pU.length > 2e4 ? null : [OU, pU]
                    } catch (UU) {
                      return null
                    }
                  }(jU.text, pU, eU.maskUrl);
                  if (!TU) return void nU.delete(jU);
                  const [wU, qU] = TU;
                  if (aF(KU)) return void nU.set(jU, qU);
                  if (nU.get(jU) !== qU) {
                    if (qU.length > OU) return void(OU = 0);
                    eU.emit(wU) && (nU.set(jU, qU), OU -= qU.length)
                  }
                } catch (UU) {
                  return
                }
              };
            try {
              const eU = new jU((UU => {
                try {
                  if (!OU || !1 === FU()) return;
                  const jU = UU => {
                    for (const jU of eT(UU)) KU(jU)
                  };
                  for (const eU of UU)
                    if ("childList" === eU.type) dK(eU.target) && KU(eU.target), eU.addedNodes.forEach(jU);
                    else if ("characterData" === eU.type) {
                    const UU = eU.target.parentNode;
                    UU && dK(UU) && KU(UU)
                  } else "attributes" === eU.type && dK(eU.target) && KU(eU.target)
                } catch (UU) {
                  return
                }
              }));
              return eU.observe(UU, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let jU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  OU && !1 !== FU() && eT(UU.documentElement).forEach((UU => {
                    jU && nU.delete(UU), KU(UU)
                  }))
                },
                stop: () => eU.disconnect()
              }
            } catch (UU) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(FF, eF.MutationObserver, {
            maskUrl: UU => this.mn(UU),
            attributeFilter: jU.attributeFilter,
            blockClass: jU.blockClass,
            blockSelector: jU.blockSelector,
            isRecordedElement: UU => TU.mirror.getId(UU) > 0,
            maskAllElementAttributes: jU.maskAllElementAttributes,
            maskAttributeFn: jU.maskAttributeFn,
            maskTextClass: jU.maskTextClass,
            maskTextSelector: jU.maskTextSelector,
            getCaptureState: () => {
              var UU;
              return !0 !== (null === (UU = this._instance.config.session_recording) || void 0 === UU ? void 0 : UU.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: UU => this.wn(UU)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = tF(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: jU,
            activePlugins: wU.map((UU => null == UU ? void 0 : UU.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(UU, jU) {
          return this.Vt(UU, jU)
        }
      };
      KF.__PosthogExtensions__ = KF.__PosthogExtensions__ || {}, KF.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: UU => ({
          name: "rrweb/console@1",
          observer: jF,
          options: UU
        }),
        getRecordNetworkPlugin: UU => ({
          name: "rrweb/network@1",
          observer: VO,
          options: UU
        })
      }, KF.__PosthogExtensions__.rrweb = {
        record: hn,
        version: "v2",
        wasMaxDepthReached: () => je,
        resetMaxDepthState() {
          je = !1, Ue = !1
        },
        getLastSnapshotCost: () => yU,
        getMutationCost: () => nU({}, mU),
        getDeferredStylesheetStats: () => nU({}, kU),
        getDiscardedDurationSamples: () => BU,
        getObserverInitFailures: () => Me.size ? Array.from(Me) : void 0,
        resetSnapshotCostState() {
          IU = 0, GU = 0, hU = 0, EU = 0, BU = 0, VU = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, yU = null, iU = null, gU = [], QU = 0, CU = 0, mU = {
            slowestBatchMs: 0
          }, kU = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, KF.__PosthogExtensions__.initSessionRecording = (UU, jU) => new BT(UU, jU)
    }()
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);