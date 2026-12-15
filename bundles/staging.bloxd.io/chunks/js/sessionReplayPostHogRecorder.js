export const id = 70;
export const ids = [70];
export const modules = {
  41821: () => {
    ! function() {
      function OO(yO) {
        return (OO = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
          return typeof OO
        } : function(OO) {
          return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
        })(yO)
      }

      function yO(yO, EO, kO) {
        return (EO = function(yO) {
          var EO = function(yO) {
            if ("object" != OO(yO) || !yO) return yO;
            var EO = yO[Symbol.toPrimitive];
            if (void 0 !== EO) {
              var kO = EO.call(yO, "string");
              if ("object" != OO(kO)) return kO;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(yO)
          }(yO);
          return "symbol" == OO(EO) ? EO : EO + ""
        }(EO)) in yO ? Object.defineProperty(yO, EO, {
          value: kO,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : yO[EO] = kO, yO
      }

      function EO(OO, yO) {
        var EO = Object.keys(OO);
        if (Object.getOwnPropertySymbols) {
          var kO = Object.getOwnPropertySymbols(OO);
          yO && (kO = kO.filter((function(yO) {
            return Object.getOwnPropertyDescriptor(OO, yO).enumerable
          }))), EO.push.apply(EO, kO)
        }
        return EO
      }

      function kO(OO) {
        for (var kO = 1; arguments.length > kO; kO++) {
          var LO = null != arguments[kO] ? arguments[kO] : {};
          kO % 2 ? EO(Object(LO), !0).forEach((function(EO) {
            yO(OO, EO, LO[EO])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(OO, Object.getOwnPropertyDescriptors(LO)) : EO(Object(LO)).forEach((function(yO) {
            Object.defineProperty(OO, yO, Object.getOwnPropertyDescriptor(LO, yO))
          }))
        }
        return OO
      }

      function LO(OO, yO, EO, kO, LO, zO, nO) {
        try {
          var dO = OO[zO](nO),
            BO = dO.value
        } catch (OO) {
          return void EO(OO)
        }
        dO.done ? yO(BO) : Promise.resolve(BO).then(kO, LO)
      }

      function zO(OO) {
        return function() {
          var yO = this,
            EO = arguments;
          return new Promise((function(kO, zO) {
            var nO = OO.apply(yO, EO);

            function dO(OO) {
              LO(nO, kO, zO, dO, BO, "next", OO)
            }

            function BO(OO) {
              LO(nO, kO, zO, dO, BO, "throw", OO)
            }
            dO(void 0)
          }))
        }
      }
      const nO = ["type"];
      var dO = function(OO) {
          return OO[OO.DomContentLoaded = 0] = "DomContentLoaded", OO[OO.Load = 1] = "Load", OO[OO.FullSnapshot = 2] = "FullSnapshot", OO[OO.IncrementalSnapshot = 3] = "IncrementalSnapshot", OO[OO.Meta = 4] = "Meta", OO[OO.Custom = 5] = "Custom", OO[OO.Plugin = 6] = "Plugin", OO
        }({}),
        BO = function(OO) {
          return OO[OO.Mutation = 0] = "Mutation", OO[OO.MouseMove = 1] = "MouseMove", OO[OO.MouseInteraction = 2] = "MouseInteraction", OO[OO.Scroll = 3] = "Scroll", OO[OO.ViewportResize = 4] = "ViewportResize", OO[OO.Input = 5] = "Input", OO[OO.TouchMove = 6] = "TouchMove", OO[OO.MediaInteraction = 7] = "MediaInteraction", OO[OO.StyleSheetRule = 8] = "StyleSheetRule", OO[OO.CanvasMutation = 9] = "CanvasMutation", OO[OO.Font = 10] = "Font", OO[OO.Log = 11] = "Log", OO[OO.Drag = 12] = "Drag", OO[OO.StyleDeclaration = 13] = "StyleDeclaration", OO[OO.Selection = 14] = "Selection", OO[OO.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", OO[OO.CustomElement = 16] = "CustomElement", OO
        }({}),
        HO = function(OO) {
          return OO[OO.MouseUp = 0] = "MouseUp", OO[OO.MouseDown = 1] = "MouseDown", OO[OO.Click = 2] = "Click", OO[OO.ContextMenu = 3] = "ContextMenu", OO[OO.DblClick = 4] = "DblClick", OO[OO.Focus = 5] = "Focus", OO[OO.Blur = 6] = "Blur", OO[OO.TouchStart = 7] = "TouchStart", OO[OO.TouchMove_Departed = 8] = "TouchMove_Departed", OO[OO.TouchEnd = 9] = "TouchEnd", OO[OO.TouchCancel = 10] = "TouchCancel", OO
        }({}),
        QO = function(OO) {
          return OO[OO.Mouse = 0] = "Mouse", OO[OO.Pen = 1] = "Pen", OO[OO.Touch = 2] = "Touch", OO
        }({}),
        hO = function(OO) {
          return OO[OO["2D"] = 0] = "2D", OO[OO.WebGL = 1] = "WebGL", OO[OO.WebGL2 = 2] = "WebGL2", OO
        }({}),
        VO = function(OO) {
          return OO[OO.Play = 0] = "Play", OO[OO.Pause = 1] = "Pause", OO[OO.Seeked = 2] = "Seeked", OO[OO.VolumeChange = 3] = "VolumeChange", OO[OO.RateChange = 4] = "RateChange", OO
        }({}),
        tO = function(OO) {
          return OO[OO.Document = 0] = "Document", OO[OO.DocumentType = 1] = "DocumentType", OO[OO.Element = 2] = "Element", OO[OO.Text = 3] = "Text", OO[OO.CDATA = 4] = "CDATA", OO[OO.Comment = 5] = "Comment", OO
        }({});

      function gO(OO, yO) {
        return -1 !== OO.indexOf(yO)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var wO = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${wO.source}`, "i"), new RegExp(wO.source, "gi"), "0".repeat(32), "0".repeat(16);
      var bO = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        DO = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        UO = {};

      function RO(OO) {
        if (UO[OO]) return UO[OO];
        const yO = function(OO) {
            var yO, EO;
            const kO = null === (yO = globalThis) || void 0 === yO || null === (yO = yO.Zone) || void 0 === yO || null === (EO = yO.__symbol__) || void 0 === EO ? void 0 : EO.call(yO, OO);
            return kO && globalThis[kO] ? globalThis[kO] : void 0
          }(OO) || globalThis[OO],
          EO = yO.prototype,
          kO = OO in bO ? bO[OO] : void 0,
          LO = Boolean(kO && kO.every((OO => {
            var yO;
            return Boolean(null === (yO = Object.getOwnPropertyDescriptor(EO, OO)) || void 0 === yO || null === (yO = yO.get) || void 0 === yO ? void 0 : yO.toString().includes("[native code]"))
          }))),
          zO = OO in DO ? DO[OO] : void 0,
          nO = Boolean(zO && zO.every((OO => {
            var yO;
            return "function" == typeof EO[OO] && (null === (yO = EO[OO]) || void 0 === yO ? void 0 : yO.toString().includes("[native code]"))
          })));
        if (LO && nO) return UO[OO] = yO.prototype, yO.prototype;
        const dO = document.createElement("iframe");
        dO.style.display = "none";
        let BO = !1;
        try {
          document.body.appendChild(dO);
          const kO = dO.contentWindow;
          if (!kO) return yO.prototype;
          const LO = kO[OO].prototype;
          return LO ? (gO(HO = navigator.userAgent, "AppleWebKit") && !gO(HO, "Chrome") && (dO.classList.add("rr-block", "ph-no-capture"), dO.setAttribute("__rrwebUntaintedPrototype", OO), BO = !0), UO[OO] = LO) : EO
        } catch (OO) {
          return EO
        } finally {
          !BO && dO.parentNode && document.body.removeChild(dO)
        }
        var HO
      }
      var KO = Object.create(null);

      function cO(OO, yO, EO) {
        var kO;
        const LO = KO[OO],
          zO = LO[EO];
        if (zO) return zO.call(yO);
        const nO = RO(OO),
          dO = null === (kO = Object.getOwnPropertyDescriptor(nO, EO)) || void 0 === kO ? void 0 : kO.get;
        return dO ? (LO[EO] = dO, dO.call(yO)) : yO[EO]
      }
      KO.Node = Object.create(null), KO.ShadowRoot = Object.create(null), KO.MutationObserver = Object.create(null), KO.Element = Object.create(null);
      var FO, fO = {};

      function GO(OO, yO, EO) {
        const kO = `${OO}.${String(EO)}`;
        if (fO[kO]) return fO[kO].bind(yO);
        const LO = RO(OO)[EO];
        return "function" != typeof LO ? yO[EO] : (fO[kO] = LO, LO.bind(yO))
      }

      function ZO() {
        return RO("MutationObserver").constructor
      }

      function vO(OO, yO, EO) {
        try {
          if (!(yO in OO)) return () => {};
          const kO = OO[yO],
            LO = {
              next: kO
            },
            zO = EO((function() {
              for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
              return LO.next.apply(this, yO)
            }));
          return "function" == typeof zO && (zO.prototype = zO.prototype || {}, Object.defineProperties(zO, {
            __rrweb_original__: {
              enumerable: !1,
              value: kO
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: LO
            }
          })), OO[yO] = zO, () => {
            if (OO[yO] === zO) return void(OO[yO] = LO.next);
            const EO = OO => {
              var yO;
              return "function" == typeof OO ? null !== (yO = OO.__rrweb_layer__) && void 0 !== yO ? yO : OO.__posthog_layer__ : void 0
            };
            let kO = OO[yO],
              nO = EO(kO);
            for (; nO;) {
              if (nO.next === zO) return void(nO.next = LO.next);
              kO = nO.next, nO = EO(kO)
            }
          }
        } catch (OO) {
          return () => {}
        }
      }
      var JO = {
        childNodes: OO => cO("Node", OO, "childNodes"),
        parentNode: OO => cO("Node", OO, "parentNode"),
        parentElement: OO => cO("Node", OO, "parentElement"),
        textContent: OO => cO("Node", OO, "textContent"),
        isConnected(OO) {
          if (void 0 === FO) {
            var yO;
            const OO = null === (yO = Object.getOwnPropertyDescriptor(RO("Node"), "isConnected")) || void 0 === yO ? void 0 : yO.get;
            FO = (null == OO ? void 0 : OO.toString().includes("[native code]")) ? OO : null
          }
          return null == FO ? void 0 : FO.call(OO)
        },
        contains: (OO, yO) => GO("Node", OO, "contains")(yO),
        getRootNode: OO => GO("Node", OO, "getRootNode")(),
        host: OO => OO && "host" in OO ? cO("ShadowRoot", OO, "host") : null,
        styleSheets: OO => OO.styleSheets,
        shadowRoot: OO => OO && "shadowRoot" in OO ? cO("Element", OO, "shadowRoot") : null,
        querySelector: (OO, yO) => GO("Element", OO, "querySelector")(yO),
        querySelectorAll: (OO, yO) => GO("Element", OO, "querySelectorAll")(yO),
        mutationObserver: ZO,
        patch: vO
      };

      function pO() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (OO) {}
        return Date.now()
      }
      var mO = 0,
        jO = 0;

      function sO() {
        mO += 1
      }

      function oO() {
        return mO
      }

      function iO(OO, yO) {
        return (yO !== mO || OO > 6e4) && (jO += 1, !0)
      }
      var lO = 0,
        TO = 0,
        uO = 0,
        qO = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        xO = null,
        NO = null,
        IO = [],
        YO = 0,
        XO = 0,
        aO = {
          slowestBatchMs: 0
        },
        CO = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function PO(OO) {
        var yO;
        (lO += 1) > 1 || (qO = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, IO = [], YO = 0, NO = (yO = OO) && yO > 0 ? yO : null, TO = pO(), uO = mO)
      }

      function rO() {
        return 0 === lO ? xO || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (lO -= 1) > 0 ? qO : (qO.durationMs = pO() - TO, qO.deferredStylesheetCount = YO, CO.deferredCount += YO, NO = null, iO(qO.durationMs, uO) ? qO : xO = qO)
      }

      function WO(OO, yO, EO) {
        let kO = OO.length;
        if (EO >= 32) return kO;
        for (let LO = 0; OO.length > LO; LO++) {
          const zO = OO[LO];
          try {
            const OO = zO.cssRules;
            if (OO && OO.length) kO += WO(OO, yO, EO + 1);
            else if (yO && zO.styleSheet) {
              const OO = zO.styleSheet;
              if (!yO.has(OO)) {
                yO.add(OO);
                const LO = OO.rules || OO.cssRules;
                LO && (kO += WO(LO, yO, EO + 1))
              }
            }
          } catch (OO) {}
        }
        return kO
      }

      function AO(OO) {
        if (0 === lO) return;
        const yO = WO(OO, null, 0);
        qO.cssRuleCount += yO, XO > 0 && (qO.nonDeferrableCssRuleCount += yO)
      }

      function eO(OO) {
        XO += 1;
        try {
          return OO()
        } finally {
          XO -= 1
        }
      }

      function SO(OO) {
        lO > 0 && (qO.stylesheetMs += OO)
      }

      function MO(OO) {
        if (0 === lO || null === NO) return !1;
        const yO = qO.cssRuleCount - qO.nonDeferrableCssRuleCount;
        return yO >= NO || yO + function(OO) {
          try {
            const yO = OO && (OO.rules || OO.cssRules);
            if (!yO) return 0;
            const EO = new WeakSet;
            return EO.add(OO), WO(yO, EO, 0)
          } catch (OO) {
            return 0
          }
        }(OO) > NO
      }

      function Oy() {
        const OO = IO;
        return IO = [], OO
      }

      function yy() {
        CO.failedCount += 1
      }

      function Ey(OO) {
        OO > 0 && (CO.abandonedCount += OO)
      }

      function ky(OO) {
        return ky = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
          return typeof OO
        } : function(OO) {
          return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
        }, ky(OO)
      }

      function Ly(OO, yO, EO) {
        return (yO = function(OO) {
          var yO = function(OO) {
            if ("object" != ky(OO) || !OO) return OO;
            var yO = OO[Symbol.toPrimitive];
            if (void 0 !== yO) {
              var EO = yO.call(OO, "string");
              if ("object" != ky(EO)) return EO;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(OO)
          }(OO);
          return "symbol" == ky(yO) ? yO : yO + ""
        }(yO)) in OO ? Object.defineProperty(OO, yO, {
          value: EO,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : OO[yO] = EO, OO
      }

      function zy(OO) {
        return OO.nodeType === OO.ELEMENT_NODE
      }

      function ny(OO) {
        const yO = OO && "host" in OO && "mode" in OO && JO.host(OO) || null;
        return Boolean(yO && "shadowRoot" in yO && JO.shadowRoot(yO) === OO)
      }

      function dy(OO) {
        return "[object ShadowRoot]" === {}.toString.call(OO)
      }

      function By(OO) {
        return OO.includes(" background-clip: text;") && !OO.includes(" -webkit-background-clip: text;") && (OO = OO.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), OO
      }

      function Hy(OO) {
        const {
          cssText: yO
        } = OO;
        if (3 > yO.split('"').length) return yO;
        const EO = ["@import", `url(${JSON.stringify(OO.href)})`];
        return "" === OO.layerName ? EO.push("layer") : OO.layerName && EO.push(`layer(${OO.layerName})`), OO.supportsText && EO.push(`supports(${OO.supportsText})`), OO.media.length && EO.push(OO.media.mediaText), EO.join(" ") + ";"
      }
      var Qy = 0;

      function hy(OO) {
        const yO = 0 === Qy,
          EO = yO ? pO() : 0;
        Qy += 1;
        try {
          const yO = OO.rules || OO.cssRules;
          if (!yO) return null;
          AO(yO);
          let EO = OO.href;
          return !EO && OO.ownerNode && (EO = OO.ownerNode.baseURI), By(Array.from(yO, (OO => Vy(OO, EO))).join(""))
        } catch (OO) {
          return null
        } finally {
          Qy -= 1, yO && SO(pO() - EO)
        }
      }

      function Vy(OO, yO) {
        if (gy(OO)) {
          let yO;
          try {
            yO = hy(OO.styleSheet) || Hy(OO)
          } catch (EO) {
            yO = OO.cssText
          }
          try {
            var EO;
            if (yO && (null === (EO = OO.styleSheet) || void 0 === EO ? void 0 : EO.href)) return my(yO, OO.styleSheet.href)
          } catch (OO) {}
          return yO
        } {
          let EO = OO.cssText;
          return wy(OO) && OO.selectorText.includes(":") && (EO = ty(EO)), yO ? my(EO, yO) : EO
        }
      }

      function ty(OO) {
        return OO.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function gy(OO) {
        return "styleSheet" in OO
      }

      function wy(OO) {
        return "selectorText" in OO
      }
      var by = /^-?[A-Za-z_][\w-]*$/,
        Dy = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var Uy = class {
        constructor() {
          Ly(this, "idNodeMap", new Map), Ly(this, "nodeMetaMap", new WeakMap)
        }
        getId(OO) {
          var yO, EO;
          return OO && null !== (yO = null === (EO = this.getMeta(OO)) || void 0 === EO ? void 0 : EO.id) && void 0 !== yO ? yO : -1
        }
        mN(OO) {
          return this.idNodeMap.get(OO) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(OO) {
          return this.nodeMetaMap.get(OO) || null
        }
        removeNodeFromMap(OO) {
          const yO = this.getId(OO);
          if (this.idNodeMap.delete(yO), OO.childNodes && OO.childNodes.forEach((OO => this.removeNodeFromMap(OO))), zy(OO)) {
            const yO = JO.shadowRoot(OO);
            yO && this.removeNodeFromMap(yO), "IFRAME" === OO.nodeName && OO.contentDocument && this.removeNodeFromMap(OO.contentDocument)
          }
        }
        has(OO) {
          return this.idNodeMap.has(OO)
        }
        hasNode(OO) {
          return this.nodeMetaMap.has(OO)
        }
        add(OO, yO) {
          this.idNodeMap.set(yO.id, OO), this.nodeMetaMap.set(OO, yO)
        }
        replace(OO, yO) {
          const EO = this.mN(OO);
          if (EO) {
            const OO = this.nodeMetaMap.get(EO);
            OO && this.nodeMetaMap.set(yO, OO)
          }
          this.idNodeMap.set(OO, yO)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function Ry(OO) {
        let {
          element: yO,
          maskInputOptions: EO,
          tagName: kO,
          type: LO,
          value: zO,
          maskInputFn: nO
        } = OO, dO = zO || "";
        const BO = LO && Ky(LO);
        return (EO[kO.toLowerCase()] || BO && EO[BO]) && (dO = nO ? nO(dO, yO) : "*".repeat(dO.length)), dO
      }

      function Ky(OO) {
        return OO.toLowerCase()
      }
      var cy = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function Fy(OO) {
        let {
          element: yO,
          name: EO,
          value: kO,
          maskAllElementAttributes: LO,
          maskAttributeFn: zO,
          isGenerated: nO = !1
        } = OO;
        return kO ? LO ? nO && cy.has(Ky(EO)) ? kO : "*".repeat(kO.length) : zO ? zO(EO, kO, yO) : kO : kO
      }
      var fy = "__rrweb_original__";

      function Gy(OO) {
        try {
          const yO = OO.type;
          return OO.hasAttribute("data-rr-is-password") ? "password" : yO ? Ky(yO) : null
        } catch (OO) {
          return null
        }
      }
      var Zy = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        vy = /^(?:[a-z+]+:)?\/\//i,
        Jy = /^www\..*/i,
        py = /^(data:)([^,]*),(.*)/i;

      function my(OO, yO) {
        return (OO || "").replace(Zy, ((OO, EO, kO, LO, zO, nO) => {
          const dO = kO || zO || nO,
            BO = EO || LO || "";
          if (!dO) return OO;
          if (vy.test(dO) || Jy.test(dO)) return `url(${BO}${dO}${BO})`;
          if (py.test(dO)) return `url(${BO}${dO}${BO})`;
          if ("/" === dO[0]) return `url(${BO}${function(OO){let yO="";return yO=OO.indexOf("//")>-1?OO.split("/").slice(0,3).join("/"):OO.split("/")[0],yO=yO.split("?")[0],yO}(yO)+dO}${BO})`;
          const HO = yO.split("/"),
            QO = dO.split("/");
          HO.pop();
          for (const yO of QO) "." !== yO && (".." === yO ? HO.pop() : HO.push(yO));
          return `url(${BO}${HO.join("/")}${BO})`
        }))
      }
      var jy, sy, oy = new Map,
        iy = 1,
        ly = new RegExp("[^a-z0-9-_:]");

      function Ty() {
        return iy++
      }
      var uy = !1,
        qy = /^[^ \t\n\r\u000c]+/,
        xy = /^[, \t\n\r\u000c]+/,
        Ny = new WeakMap;

      function Iy(OO, yO) {
        return yO && "" !== yO.trim() ? Yy(OO, yO) : yO
      }

      function Yy(OO, yO) {
        let EO = Ny.get(OO);
        if (EO || (EO = OO.createElement("a"), Ny.set(OO, EO)), yO) {
          if (yO.startsWith("blob:") || yO.startsWith("data:")) return yO
        } else yO = "";
        return EO.setAttribute("href", yO), EO.href
      }

      function Xy(OO, yO) {
        return (null == yO ? void 0 : yO.maxBase64ImageLength) ? function(OO, yO) {
          return yO && OO.length > yO ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : OO
        }(OO, yO.maxBase64ImageLength) : OO
      }

      function ay(OO, yO, EO, kO, LO, zO) {
        if (!kO) return kO;
        if ("src" === EO || "href" === EO && ("use" !== yO || "#" !== kO[0])) {
          if ("link" === yO && LO) {
            var nO;
            const OO = null === (nO = LO.sheet) || void 0 === nO ? void 0 : nO.href;
            if (OO) return OO
          }
          const EO = Iy(OO, kO);
          if (EO.startsWith("data:")) {
            if ("img" === yO && LO) {
              let OO = EO;
              return ((null == zO ? void 0 : zO.type) || void 0 !== (null == zO ? void 0 : zO.quality)) && (OO = function(OO, yO, EO, kO) {
                if (1e5 > yO.length) return yO;
                if (!OO.complete || 0 === OO.naturalWidth) return yO;
                if (OO.naturalWidth > 4096 || OO.naturalHeight > 4096) return yO;
                const LO = oy.get(yO);
                if (LO && LO.type === EO && LO.quality === kO) return LO.result;
                try {
                  const LO = document.createElement("canvas");
                  LO.width = OO.naturalWidth, LO.height = OO.naturalHeight;
                  const zO = LO.getContext("2d");
                  if (!zO) return yO;
                  zO.drawImage(OO, 0, 0);
                  const nO = LO.toDataURL(EO || "image/webp", null != kO ? kO : .4),
                    dO = yO.length > nO.length ? nO : yO;
                  if (oy.size >= 10) {
                    const OO = oy.keys().next().value;
                    void 0 !== OO && oy.delete(OO)
                  }
                  return oy.set(yO, {
                    type: EO,
                    quality: kO,
                    result: dO
                  }), dO
                } catch (OO) {
                  return yO
                }
              }(LO, EO, zO.type, zO.quality)), Xy(OO, zO)
            }
            if ("image" === yO) return Xy(EO, zO)
          }
          return EO
        }
        if ("xlink:href" === EO && "#" !== kO[0]) {
          const EO = Iy(OO, kO);
          return "image" === yO && EO.startsWith("data:") ? Xy(EO, zO) : EO
        }
        return "background" !== EO || "table" !== yO && "td" !== yO && "th" !== yO ? "srcset" === EO ? function(OO, yO) {
          if ("" === yO.trim()) return yO;
          let EO = 0;

          function kO(OO) {
            let kO;
            const LO = OO.exec(yO.substring(EO));
            return LO ? (kO = LO[0], EO += kO.length, kO) : ""
          }
          const LO = [];
          for (; kO(xy), yO.length > EO;) {
            let zO = kO(qy);
            if ("," === zO.slice(-1)) zO = Iy(OO, zO.substring(0, zO.length - 1)), LO.push(zO);
            else {
              let kO = "";
              zO = Iy(OO, zO);
              let nO = !1;
              for (;;) {
                const OO = yO.charAt(EO);
                if ("" === OO) {
                  LO.push((zO + kO).trim());
                  break
                }
                if (nO) ")" === OO && (nO = !1);
                else {
                  if ("," === OO) {
                    EO += 1, LO.push((zO + kO).trim());
                    break
                  }
                  "(" === OO && (nO = !0)
                }
                kO += OO, EO += 1
              }
            }
          }
          return LO.join(", ")
        }(OO, kO) : "style" === EO ? my(kO, Yy(OO)) : "object" === yO && "data" === EO ? Iy(OO, kO) : kO : Iy(OO, kO)
      }

      function Cy(OO, yO, EO) {
        return ("video" === OO || "audio" === OO) && "autoplay" === Ky(yO)
      }

      function Py(OO) {
        return "string" == typeof OO && Ky(OO).split(/\s+/).includes("stylesheet")
      }

      function ry(OO, yO, EO) {
        if (!OO) return !1;
        if (OO.nodeType !== OO.ELEMENT_NODE) return !!EO && ry(JO.parentNode(OO), yO, EO);
        for (let kO = OO.classList.length; kO--;)
          if (yO.test(OO.classList[kO])) return !0;
        return !!EO && ry(JO.parentNode(OO), yO, EO)
      }

      function Wy(OO, yO, EO, kO) {
        let LO;
        if (zy(OO)) {
          if (LO = OO, !JO.childNodes(LO).length) return !1
        } else {
          if (null === JO.parentElement(OO)) return !1;
          LO = JO.parentElement(OO)
        }
        try {
          if ("string" == typeof yO) {
            if (kO) {
              if (LO.closest(`.${yO}`)) return !0
            } else if (LO.classList.contains(yO)) return !0
          } else if (ry(LO, yO, kO)) return !0;
          if (EO)
            if (kO) {
              if (LO.closest(EO)) return !0
            } else if (LO.matches(EO)) return !0
        } catch (OO) {}
        return !1
      }

      function Ay(OO, yO, EO) {
        const kO = OO.removeEventListener;
        "function" == typeof kO && kO.call(OO, yO, EO)
      }
      var ey = new Map;

      function Sy(OO, yO) {
        return Array.from(OO.styleSheets).find((OO => OO.href === yO))
      }

      function My(OO) {
        return null == OO ? "" : OO.toLowerCase()
      }
      var OE = !1,
        yE = !1;

      function EE(OO, yO) {
        const {
          doc: EO,
          mirror: kO,
          blockClass: LO,
          blockSelector: zO,
          maskTextClass: nO,
          maskTextSelector: dO,
          skipChild: BO = !1,
          inlineStylesheet: HO = !0,
          maskInputOptions: QO = {},
          maskTextFn: hO,
          maskInputFn: VO,
          maskAllElementAttributes: gO = !1,
          maskAttributeFn: wO,
          slimDOMOptions: bO,
          dataURLOptions: DO = {},
          inlineImages: UO = !1,
          recordCanvas: RO = !1,
          canvasMaskingConfigured: KO,
          onSerialize: cO,
          onIframeLoad: FO,
          iframeLoadTimeout: fO = 5e3,
          onIframeListenerRegistered: GO,
          onStylesheetLoad: ZO,
          stylesheetLoadTimeout: vO = 5e3,
          keepIframeSrcFn: pO = () => !1,
          newlyAddedElement: mO = !1,
          depth: jO = 0,
          maxDepth: sO = 50
        } = yO;
        let {
          needsMask: oO
        } = yO, {
          preserveWhiteSpace: iO = !0
        } = yO;
        if (jO >= sO) return yE = !0, OE || (OE = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${sO}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        oO || (oO = Wy(OO, nO, dO, void 0 === oO)), lO > 0 && (qO.nodeCount += 1);
        const TO = function(OO, yO) {
          const {
            doc: EO,
            mirror: kO,
            blockClass: LO,
            blockSelector: zO,
            needsMask: nO,
            inlineStylesheet: dO,
            maskInputOptions: BO = {},
            maskTextFn: HO,
            maskInputFn: QO,
            maskAllElementAttributes: hO = !1,
            maskAttributeFn: VO,
            dataURLOptions: gO = {},
            inlineImages: wO,
            recordCanvas: bO,
            canvasMaskingConfigured: DO,
            keepIframeSrcFn: UO,
            newlyAddedElement: RO = !1
          } = yO, KO = function(OO, yO) {
            if (!yO.hasNode(OO)) return;
            const EO = yO.getId(OO);
            return 1 === EO ? void 0 : EO
          }(EO, kO);
          switch (OO.nodeType) {
            case OO.DOCUMENT_NODE:
              return "CSS1Compat" !== OO.compatMode ? {
                type: tO.Document,
                childNodes: [],
                compatMode: OO.compatMode
              } : {
                type: tO.Document,
                childNodes: []
              };
            case OO.DOCUMENT_TYPE_NODE:
              return {
                type: tO.DocumentType, name: OO.name, publicId: OO.publicId, systemId: OO.systemId, rootId: KO
              };
            case OO.ELEMENT_NODE:
              return function(OO, yO) {
                const {
                  doc: EO,
                  blockClass: kO,
                  blockSelector: LO,
                  inlineStylesheet: zO,
                  maskInputOptions: nO = {},
                  maskInputFn: dO,
                  maskAllElementAttributes: BO = !1,
                  maskAttributeFn: HO,
                  dataURLOptions: QO = {},
                  inlineImages: hO,
                  recordCanvas: VO,
                  canvasMaskingConfigured: gO,
                  keepIframeSrcFn: wO,
                  newlyAddedElement: bO = !1,
                  rootId: DO
                } = yO, UO = function(OO, yO, EO) {
                  try {
                    if ("string" == typeof yO) {
                      if (OO.classList.contains(yO)) return !0
                    } else
                      for (let EO = OO.classList.length; EO--;)
                        if (yO.test(OO.classList[EO])) return !0;
                    if (EO) return OO.matches(EO)
                  } catch (OO) {}
                  return !1
                }(OO, kO, LO), RO = function(OO) {
                  if (OO instanceof HTMLFormElement) return "form";
                  const yO = Ky(OO.tagName);
                  return ly.test(yO) ? "div" : yO
                }(OO), KO = new Set;
                let cO = {};
                const FO = OO.attributes.length;
                for (let tO = 0; FO > tO; tO++) {
                  const yO = OO.attributes[tO];
                  Cy(RO, yO.name) || (cO[yO.name] = ay(EO, RO, Ky(yO.name), yO.value, OO, QO))
                }
                if ("link" === RO && zO && !UO && Py(cO.rel)) {
                  let yO = OO.sheet;
                  if (!yO) {
                    const kO = function(OO) {
                      return OO.href
                    }(OO);
                    kO && (yO = Sy(EO, kO), !yO && kO.includes(".css")) && (yO = Sy(EO, window.location.origin + "/" + kO.replace(window.location.href, "")))
                  }
                  let kO = null;
                  yO && (MO(yO) ? lO > 0 && (IO.push(OO), YO += 1) : kO = hy(yO)), kO && (delete cO.rel, delete cO.href, cO._cssText = kO)
                }
                var fO;
                if ("style" === RO && OO.sheet && !(OO.innerText || JO.textContent(OO) || "").trim().length) {
                  const yO = eO((() => hy(OO.sheet)));
                  yO && (cO._cssText = yO)
                }
                if ("input" === RO || "textarea" === RO || "select" === RO) {
                  const yO = OO.value,
                    EO = OO.checked;
                  "radio" !== cO.type && "checkbox" !== cO.type && "submit" !== cO.type && "button" !== cO.type && yO ? cO.value = Ry({
                    element: OO,
                    type: Gy(OO),
                    tagName: RO,
                    value: yO,
                    maskInputOptions: nO,
                    maskInputFn: dO
                  }) : EO && (cO.checked = EO)
                }
                if ("option" === RO && (OO.selected && !nO.select ? cO.selected = !0 : delete cO.selected), "dialog" === RO && OO.open) {
                  try {
                    cO.rr_open_mode = OO.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (OO) {
                    cO.rr_open_mode = "modal", cO.ph_rr_could_not_detect_modal = !0
                  }
                  KO.add("rr_open_mode")
                }
                if ("canvas" === RO && VO && !(null == gO ? void 0 : gO())) try {
                  if ("2d" === OO.__context)(function(OO) {
                    const yO = OO.getContext("2d");
                    if (!yO) return !0;
                    for (let EO = 0; OO.width > EO; EO += 50)
                      for (let kO = 0; OO.height > kO; kO += 50) {
                        const LO = yO.getImageData,
                          zO = fy in LO ? LO[fy] : LO;
                        let nO;
                        try {
                          nO = zO.call(yO, EO, kO, Math.min(50, OO.width - EO), Math.min(50, OO.height - kO))
                        } catch (OO) {
                          return !1
                        }
                        if (new Uint32Array(nO.data.buffer).some((OO => 0 !== OO))) return !1
                      }
                    return !0
                  })(OO) || (cO.rr_dataURL = OO.toDataURL(QO.type, QO.quality));
                  else if (!("__context" in OO)) {
                    const yO = OO.toDataURL(QO.type, QO.quality),
                      kO = EO.createElement("canvas");
                    kO.width = OO.width, kO.height = OO.height, yO !== kO.toDataURL(QO.type, QO.quality) && (cO.rr_dataURL = yO)
                  }
                } catch (OO) {
                  "SecurityError" === (null == (fO = OO) ? void 0 : fO.name) ? uy || (uy = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", fO)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", fO)
                }
                let GO, ZO = !1;
                if ("img" === RO && hO) {
                  jy || (jy = EO.createElement("canvas"), sy = jy.getContext("2d"));
                  const yO = OO,
                    kO = yO.currentSrc || yO.getAttribute("src") || "<unknown-src>",
                    LO = yO.crossOrigin,
                    zO = (yO, EO) => ZO ? Fy({
                      element: OO,
                      name: yO,
                      value: EO,
                      maskAllElementAttributes: BO,
                      maskAttributeFn: HO
                    }) : EO,
                    nO = () => {
                      Ay(yO, "load", nO);
                      try {
                        jy.width = yO.naturalWidth, jy.height = yO.naturalHeight, sy.drawImage(yO, 0, 0);
                        const OO = jy.toDataURL(QO.type, QO.quality);
                        cO.rr_dataURL = zO("rr_dataURL", OO)
                      } catch (OO) {
                        if ("anonymous" !== yO.crossOrigin) return yO.crossOrigin = "anonymous", void(yO.complete && 0 !== yO.naturalWidth ? nO() : yO.addEventListener("load", nO));
                        console.warn(`Cannot inline img src=${kO}! Error: ${OO}`)
                      }
                      "anonymous" === yO.crossOrigin && (LO ? cO.crossOrigin = zO("crossOrigin", LO) : yO.removeAttribute("crossorigin"))
                    };
                  yO.complete && 0 !== yO.naturalWidth ? nO() : yO.addEventListener("load", nO)
                }
                if ("audio" === RO || "video" === RO) {
                  const yO = cO;
                  yO.rr_mediaState = OO.paused ? "paused" : "played", KO.add("rr_mediaState"), yO.rr_mediaCurrentTime = OO.currentTime, yO.rr_mediaPlaybackRate = OO.playbackRate, yO.rr_mediaMuted = OO.muted, yO.rr_mediaLoop = OO.loop, yO.rr_mediaVolume = OO.volume
                }
                if (bO || (OO.scrollLeft && (cO.rr_scrollLeft = OO.scrollLeft), OO.scrollTop && (cO.rr_scrollTop = OO.scrollTop)), UO) {
                  var vO, pO, mO;
                  const {
                    width: yO,
                    height: kO,
                    left: LO,
                    top: zO
                  } = OO.getBoundingClientRect(), nO = null === (vO = EO.defaultView) || void 0 === vO ? void 0 : vO.getComputedStyle(OO);
                  cO = {
                    class: cO.class,
                    rr_width: `${yO}px`,
                    rr_height: `${kO}px`,
                    rr_left: `${Math.floor(LO+((null===(pO=EO.defaultView)||void 0===pO?void 0:pO.scrollX)||0))}px`,
                    rr_top: `${Math.floor(zO+((null===(mO=EO.defaultView)||void 0===mO?void 0:mO.scrollY)||0))}px`
                  }, KO.add("rr_width"), KO.add("rr_height"), KO.add("rr_left"), KO.add("rr_top"), nO && (cO.rr_position = nO.position || "static", KO.add("rr_position"), nO.transform && "none" !== nO.transform && (cO.rr_transform = nO.transform, KO.add("rr_transform")), nO.display && nO.display.startsWith("inline") && (cO.rr_display = nO.display, KO.add("rr_display")))
                }
                if ("iframe" !== RO || wO(cO.src) || (OO.contentDocument || (cO.rr_src = cO.src), delete cO.src), BO || HO)
                  for (const [tO, JO] of Object.entries(cO)) "string" != typeof JO && null !== JO || (cO[tO] = Fy({
                    element: OO,
                    name: tO,
                    value: JO,
                    maskAllElementAttributes: BO,
                    maskAttributeFn: HO,
                    isGenerated: KO.has(tO)
                  }));
                ZO = !0;
                try {
                  customElements.get(RO) && (GO = !0)
                } catch (OO) {}
                return {
                  type: tO.Element,
                  tagName: RO,
                  attributes: cO,
                  childNodes: [],
                  isSVG: (jO = OO, Boolean("svg" === jO.tagName || jO.ownerSVGElement) || void 0),
                  needBlock: UO,
                  rootId: DO,
                  isCustom: GO
                };
                var jO
              }(OO, {
                doc: EO,
                blockClass: LO,
                blockSelector: zO,
                inlineStylesheet: dO,
                maskInputOptions: BO,
                maskInputFn: QO,
                maskAllElementAttributes: hO,
                maskAttributeFn: VO,
                dataURLOptions: gO,
                inlineImages: wO,
                recordCanvas: bO,
                canvasMaskingConfigured: DO,
                keepIframeSrcFn: UO,
                newlyAddedElement: RO,
                rootId: KO
              });
            case OO.TEXT_NODE:
              return function(OO, yO) {
                const {
                  needsMask: EO,
                  maskTextFn: kO,
                  rootId: LO
                } = yO, zO = JO.parentNode(OO), nO = zO && zO.tagName;
                let dO = JO.textContent(OO);
                const BO = "STYLE" === nO || void 0,
                  HO = "SCRIPT" === nO || void 0;
                if (BO && dO) {
                  try {
                    var QO;
                    if (OO.nextSibling || OO.previousSibling);
                    else if (MO(zO.sheet));
                    else if (null === (QO = zO.sheet) || void 0 === QO ? void 0 : QO.cssRules) {
                      const OO = hy(zO.sheet);
                      OO && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(OO) && (dO = OO)
                    }
                  } catch (yO) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${yO}`, OO)
                  }
                  dO = my(dO, Yy(yO.doc))
                }
                return HO && (dO = "SCRIPT_PLACEHOLDER"), !BO && !HO && dO && EO && (dO = kO ? kO(dO, JO.parentElement(OO)) : dO.replace(/[\S]/g, "*")), {
                  type: tO.Text,
                  textContent: dO || "",
                  isStyle: BO,
                  rootId: LO
                }
              }(OO, {
                doc: EO,
                needsMask: nO,
                maskTextFn: HO,
                rootId: KO
              });
            case OO.CDATA_SECTION_NODE:
              return {
                type: tO.CDATA, textContent: "", rootId: KO
              };
            case OO.COMMENT_NODE:
              return {
                type: tO.Comment, textContent: JO.textContent(OO) || "", rootId: KO
              };
            default:
              return !1
          }
        }(OO, {
          doc: EO,
          mirror: kO,
          blockClass: LO,
          blockSelector: zO,
          needsMask: oO,
          inlineStylesheet: HO,
          maskInputOptions: QO,
          maskTextFn: hO,
          maskInputFn: VO,
          maskAllElementAttributes: gO,
          maskAttributeFn: wO,
          dataURLOptions: DO,
          inlineImages: UO,
          recordCanvas: RO,
          canvasMaskingConfigured: KO,
          keepIframeSrcFn: pO,
          newlyAddedElement: mO
        });
        if (!TO) return console.warn(OO, "not serialized"), null;
        let uO;
        uO = kO.hasNode(OO) ? kO.getId(OO) : function(OO, yO) {
          if (yO.comment && OO.type === tO.Comment) return !0;
          if (OO.type === tO.Element) {
            if (yO.script && ("script" === OO.tagName || "link" === OO.tagName && ("preload" === OO.attributes.rel && "script" === OO.attributes.as || "modulepreload" === OO.attributes.rel) || "link" === OO.tagName && "prefetch" === OO.attributes.rel && "string" == typeof OO.attributes.href && "js" === function(OO) {
                var yO;
                let EO;
                try {
                  EO = new URL(OO, window.location.href)
                } catch (OO) {
                  return null
                }
                const kO = EO.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (yO = null == kO ? void 0 : kO[1]) && void 0 !== yO ? yO : null
              }(OO.attributes.href))) return !0;
            if (yO.headFavicon && ("link" === OO.tagName && "shortcut icon" === OO.attributes.rel || "meta" === OO.tagName && (My(OO.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === My(OO.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(My(OO.attributes.rel))))) return !0;
            if ("meta" === OO.tagName) {
              if (yO.headMetaDescKeywords && My(OO.attributes.name).match(/^description|keywords$/)) return !0;
              if (yO.headMetaSocial && (My(OO.attributes.property).match(/^(og|twitter|fb):/) || My(OO.attributes.name).match(/^(og|twitter):/) || "pinterest" === My(OO.attributes.name))) return !0;
              if (yO.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(My(OO.attributes.name))) return !0;
              if (yO.headMetaHttpEquiv && void 0 !== OO.attributes["http-equiv"]) return !0;
              if (yO.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(My(OO.attributes.name)) || My(OO.attributes.property).match(/^article:/) || My(OO.attributes.property).match(/^product:/))) return !0;
              if (yO.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(My(OO.attributes.name))) return !0
            }
          }
          return !1
        }(TO, bO) || !iO && TO.type === tO.Text && !TO.isStyle && !TO.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Ty();
        const xO = Object.assign(TO, {
          id: uO
        });
        if (kO.add(OO, xO), -2 === uO) return null;
        cO && cO(OO);
        let NO = !BO;
        if (xO.type === tO.Element) {
          NO = NO && !xO.needBlock, delete xO.needBlock;
          const yO = JO.shadowRoot(OO);
          yO && dy(yO) && (xO.isShadowHost = !0)
        }
        if ((xO.type === tO.Document || xO.type === tO.Element) && NO) {
          bO.headWhitespace && xO.type === tO.Element && "head" === xO.tagName && (iO = !1);
          const yO = {
            doc: EO,
            mirror: kO,
            blockClass: LO,
            blockSelector: zO,
            needsMask: oO,
            maskTextClass: nO,
            maskTextSelector: dO,
            skipChild: BO,
            inlineStylesheet: HO,
            maskInputOptions: QO,
            maskTextFn: hO,
            maskInputFn: VO,
            maskAllElementAttributes: gO,
            maskAttributeFn: wO,
            slimDOMOptions: bO,
            dataURLOptions: DO,
            inlineImages: UO,
            recordCanvas: RO,
            canvasMaskingConfigured: KO,
            preserveWhiteSpace: iO,
            onSerialize: cO,
            onIframeLoad: FO,
            iframeLoadTimeout: fO,
            onIframeListenerRegistered: GO,
            onStylesheetLoad: ZO,
            stylesheetLoadTimeout: vO,
            keepIframeSrcFn: pO,
            depth: jO + 1,
            maxDepth: sO
          };
          if (xO.type === tO.Element && "textarea" === xO.tagName && void 0 !== xO.attributes.value);
          else
            for (const EO of Array.from(JO.childNodes(OO))) {
              const OO = EE(EO, yO);
              OO && xO.childNodes.push(OO)
            }
          let mO = null;
          if (zy(OO) && (mO = JO.shadowRoot(OO)))
            for (const OO of Array.from(JO.childNodes(mO))) {
              const EO = EE(OO, yO);
              EO && (dy(mO) && (EO.isShadow = !0), xO.childNodes.push(EO))
            }
        }
        const XO = JO.parentNode(OO);
        if (XO && ny(XO) && dy(XO) && (xO.isShadow = !0), xO.type === tO.Element && "iframe" === xO.tagName) {
          const yO = function(OO, yO, EO) {
            const kO = () => {},
              LO = OO.contentWindow;
            if (!LO) return kO;
            let zO;
            try {
              zO = LO.document.readyState
            } catch (OO) {
              return kO
            }
            const nO = () => yO();
            if ("complete" !== zO) {
              let kO = !1,
                LO = null;
              const zO = () => {
                  kO || (kO = !0, null !== LO && (clearTimeout(LO), LO = null), Ay(OO, "load", dO), OO.addEventListener("load", nO), yO())
                },
                dO = () => zO();
              return LO = setTimeout(zO, EO), OO.addEventListener("load", dO), () => {
                null !== LO && (clearTimeout(LO), LO = null), kO ? Ay(OO, "load", nO) : (kO = !0, Ay(OO, "load", dO))
              }
            }
            const dO = "about:blank";
            let BO;
            try {
              BO = LO.location.href
            } catch (OO) {
              return kO
            }
            if (BO !== dO || OO.src === dO || "" === OO.src) {
              const EO = setTimeout(yO, 0);
              return OO.addEventListener("load", nO), () => {
                clearTimeout(EO), Ay(OO, "load", nO)
              }
            }
            return OO.addEventListener("load", nO), () => {
              Ay(OO, "load", nO)
            }
          }(OO, (() => {
            const yO = OO.contentDocument;
            if (yO && FO) {
              const EO = EE(yO, {
                doc: yO,
                mirror: kO,
                blockClass: LO,
                blockSelector: zO,
                needsMask: oO,
                maskTextClass: nO,
                maskTextSelector: dO,
                skipChild: !1,
                inlineStylesheet: HO,
                maskInputOptions: QO,
                maskTextFn: hO,
                maskInputFn: VO,
                maskAllElementAttributes: gO,
                maskAttributeFn: wO,
                slimDOMOptions: bO,
                dataURLOptions: DO,
                inlineImages: UO,
                recordCanvas: RO,
                canvasMaskingConfigured: KO,
                preserveWhiteSpace: iO,
                onSerialize: cO,
                onIframeLoad: FO,
                iframeLoadTimeout: fO,
                onIframeListenerRegistered: GO,
                onStylesheetLoad: ZO,
                stylesheetLoadTimeout: vO,
                keepIframeSrcFn: pO,
                depth: jO + 1,
                maxDepth: sO
              });
              EO && FO(OO, EO)
            }
          }), fO);
          null == GO || GO(OO, yO)
        }
        return xO.type === tO.Element && "link" === xO.tagName && Py(xO.attributes.rel) && function(yO, BO, tO) {
          if (ey.has(yO)) return;
          let GO;
          try {
            GO = yO.sheet
          } catch (OO) {
            return
          }
          if (GO) return;
          const JO = new AbortController;
          let mO = !1;
          const lO = () => {
              if (!mO) {
                mO = !0;
                try {
                  (() => {
                    if (ZO) {
                      const yO = EE(OO, {
                        doc: EO,
                        mirror: kO,
                        blockClass: LO,
                        blockSelector: zO,
                        needsMask: oO,
                        maskTextClass: nO,
                        maskTextSelector: dO,
                        skipChild: !1,
                        inlineStylesheet: HO,
                        maskInputOptions: QO,
                        maskTextFn: hO,
                        maskInputFn: VO,
                        maskAllElementAttributes: gO,
                        maskAttributeFn: wO,
                        slimDOMOptions: bO,
                        dataURLOptions: DO,
                        inlineImages: UO,
                        recordCanvas: RO,
                        canvasMaskingConfigured: KO,
                        preserveWhiteSpace: iO,
                        onSerialize: cO,
                        onIframeLoad: FO,
                        iframeLoadTimeout: fO,
                        onStylesheetLoad: ZO,
                        stylesheetLoadTimeout: vO,
                        keepIframeSrcFn: pO,
                        depth: jO,
                        maxDepth: sO
                      });
                      yO && ZO(OO, yO)
                    }
                  })()
                } finally {
                  ey.delete(yO), JO.abort()
                }
              }
            },
            TO = setTimeout(lO, tO);
          JO.signal.addEventListener("abort", (() => clearTimeout(TO)), {
            once: !0
          }), yO.addEventListener("load", lO, {
            signal: JO.signal,
            once: !0
          }), ey.set(yO, JO)
        }(OO, 0, vO), xO
      }

      function kE(OO) {
        return !0 === OO || "all" === OO ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === OO,
          headMetaDescKeywords: "all" === OO,
          headTitleMutations: "all" === OO
        } : !1 === OO ? {} : OO
      }
      var LE = class OO {
        constructor() {
          Ly(this, "parentElement", null), Ly(this, "parentNode", null), Ly(this, "ownerDocument", void 0), Ly(this, "firstChild", null), Ly(this, "lastChild", null), Ly(this, "previousSibling", null), Ly(this, "nextSibling", null), Ly(this, "ELEMENT_NODE", 1), Ly(this, "TEXT_NODE", 3), Ly(this, "nodeType", void 0), Ly(this, "nodeName", void 0), Ly(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const OO = [];
          let yO = this.firstChild;
          for (; yO;) OO.push(yO), yO = yO.nextSibling;
          return OO
        }
        contains(yO) {
          if (!(yO instanceof OO)) return !1;
          if (yO.ownerDocument !== this.ownerDocument) return !1;
          if (yO === this) return !0;
          for (; yO.parentNode;) {
            if (yO.parentNode === this) return !0;
            yO = yO.parentNode
          }
          return !1
        }
        appendChild(OO) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(OO, yO) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(OO) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function zE(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const kO = {
          capture: !0,
          passive: !0
        };
        return EO.addEventListener(OO, yO, kO), () => nE(EO, OO, yO, kO)
      }

      function nE(OO, yO, EO, kO) {
        dE((() => {
          const LO = OO.removeEventListener;
          "function" == typeof LO && (void 0 !== kO ? LO.call(OO, yO, EO, kO) : LO.call(OO, yO, EO))
        }))
      }

      function dE(OO) {
        try {
          OO()
        } catch (OO) {
          if (!(OO instanceof DOMException && "SecurityError" === OO.name)) throw OO
        }
      }

      function BE(OO) {
        OO.forEach((OO => {
          if ("function" == typeof OO) try {
            OO()
          } catch (OO) {}
        }))
      }
      var HE = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        QE = {
          map: {},
          getId: () => (console.warn(HE), -1),
          mN: () => (console.warn(HE), null),
          removeNodeFromMap() {
            console.warn(HE)
          },
          has: () => (console.warn(HE), !1),
          reset() {
            console.warn(HE)
          }
        };

      function hE(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          kO = null,
          LO = 0;
        return function() {
          for (var zO = arguments.length, nO = new Array(zO), dO = 0; dO < zO; dO++) nO[dO] = arguments[dO];
          const BO = Date.now();
          LO || !1 !== EO.leading || (LO = BO);
          const HO = yO - (BO - LO),
            QO = this;
          0 >= HO || HO > yO ? (kO && (clearTimeout(kO), kO = null), LO = BO, OO.apply(QO, nO)) : kO || !1 === EO.trailing || (kO = setTimeout((() => {
            LO = !1 === EO.leading ? 0 : Date.now(), kO = null, OO.apply(QO, nO)
          }), HO))
        }
      }

      function VE(OO, yO, EO, kO) {
        let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const zO = LO.Object.getOwnPropertyDescriptor(OO, yO),
          nO = () => VE(OO, yO, zO || {}, !0);
        if (kO) return LO.Object.defineProperty(OO, yO, EO), nO;
        const dO = function(OO) {
          let yO = "function" == typeof OO.setTimeout ? OO.setTimeout : void 0;
          try {
            var EO, kO;
            const LO = null === (EO = OO.Zone) || void 0 === EO || null === (kO = EO.__symbol__) || void 0 === kO ? void 0 : kO.call(EO, "setTimeout"),
              zO = LO ? OO[LO] : void 0;
            "function" == typeof zO && (yO = zO)
          } catch (OO) {}
          if (!yO) return () => {};
          const LO = yO;
          return yO => {
            try {
              LO.call(OO, yO, 0)
            } catch (OO) {}
          }
        }(LO);
        return LO.Object.defineProperty(OO, yO, {
          set(OO) {
            if (dO((() => {
                try {
                  EO.set.call(this, OO)
                } catch (OO) {}
              })), zO && zO.set) {
              if (zO.get) try {
                zO.get.call(this)
              } catch (OO) {
                return
              }
              zO.set.call(this, OO)
            }
          }
        }), nO
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (QE = new Proxy(QE, {
        get: (OO, yO, EO) => ("map" === yO && console.warn(HE), Reflect.get(OO, yO, EO))
      }));
      var tE = Date.now;

      function gE(OO) {
        var yO, EO, kO, LO;
        const zO = OO.document;
        return {
          left: zO.scrollingElement ? zO.scrollingElement.scrollLeft : void 0 !== OO.pageXOffset ? OO.pageXOffset : zO.documentElement.scrollLeft || (null == zO ? void 0 : zO.body) && (null === (yO = JO.parentElement(zO.body)) || void 0 === yO ? void 0 : yO.scrollLeft) || (null == zO || null === (EO = zO.body) || void 0 === EO ? void 0 : EO.scrollLeft) || 0,
          top: zO.scrollingElement ? zO.scrollingElement.scrollTop : void 0 !== OO.pageYOffset ? OO.pageYOffset : (null == zO ? void 0 : zO.documentElement.scrollTop) || (null == zO ? void 0 : zO.body) && (null === (kO = JO.parentElement(zO.body)) || void 0 === kO ? void 0 : kO.scrollTop) || (null == zO || null === (LO = zO.body) || void 0 === LO ? void 0 : LO.scrollTop) || 0
        }
      }

      function wE() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function bE() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function DE(OO) {
        return OO ? OO.nodeType === OO.ELEMENT_NODE ? OO : JO.parentElement(OO) : null
      }

      function UE(OO, yO, EO, kO) {
        if (!OO) return !1;
        const LO = DE(OO);
        if (!LO) return !1;
        try {
          if ("string" == typeof yO) {
            if (LO.classList.contains(yO)) return !0;
            if (kO && null !== LO.closest("." + yO)) return !0
          } else if (ry(LO, yO, kO)) return !0
        } catch (OO) {}
        if (EO) {
          if (LO.matches(EO)) return !0;
          if (kO && null !== LO.closest(EO)) return !0
        }
        return !1
      }

      function RE(OO, yO, EO) {
        return !("TITLE" !== OO.tagName || !EO.headTitleMutations) || -2 === yO.getId(OO)
      }

      function KE(OO, yO) {
        if (ny(OO)) return !1;
        const EO = yO.getId(OO);
        if (!yO.has(EO)) return !0;
        const kO = JO.parentNode(OO);
        return (!kO || kO.nodeType !== OO.DOCUMENT_NODE) && (!kO || KE(kO, yO))
      }

      function cE(OO) {
        return Boolean(OO.changedTouches)
      }

      function FE(OO, yO) {
        return Boolean("IFRAME" === OO.nodeName && yO.getMeta(OO))
      }

      function fE(OO, yO) {
        return Boolean("LINK" === OO.nodeName && OO.nodeType === OO.ELEMENT_NODE && OO.getAttribute && "stylesheet" === OO.getAttribute("rel") && yO.getMeta(OO))
      }

      function GE(OO) {
        return !!OO && (OO instanceof LE && "shadowRoot" in OO ? Boolean(OO.shadowRoot) : Boolean(JO.shadowRoot(OO)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (tE = () => (new Date).getTime());
      var ZE = class {
        constructor() {
          Ly(this, "id", 1), Ly(this, "styleIDMap", new WeakMap), Ly(this, "idStyleMap", new Map)
        }
        getId(OO) {
          var yO;
          return null !== (yO = this.styleIDMap.get(OO)) && void 0 !== yO ? yO : -1
        }
        has(OO) {
          return this.styleIDMap.has(OO)
        }
        add(OO, yO) {
          if (this.has(OO)) return this.getId(OO);
          let EO;
          return EO = void 0 === yO ? this.id++ : yO, this.styleIDMap.set(OO, EO), this.idStyleMap.set(EO, OO), EO
        }
        getStyle(OO) {
          return this.idStyleMap.get(OO) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function vE(OO) {
        var yO;
        let EO = null;
        return "getRootNode" in OO && (null === (yO = JO.getRootNode(OO)) || void 0 === yO ? void 0 : yO.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && JO.host(JO.getRootNode(OO)) && (EO = JO.host(JO.getRootNode(OO))), EO
      }

      function JE(OO) {
        const yO = OO.ownerDocument;
        if (!yO) return !1;
        if (JO.contains(yO, OO)) return !0;
        const EO = JO.isConnected(OO);
        return "boolean" == typeof EO ? EO : function(OO) {
          const yO = OO.ownerDocument;
          if (!yO) return !1;
          const EO = function(OO) {
            let yO, EO = OO;
            for (; yO = vE(EO);) EO = yO;
            return EO
          }(OO);
          return JO.contains(yO, EO)
        }(OO)
      }

      function pE(OO) {
        return "__ln" in OO
      }
      var mE, jE = class {
          constructor() {
            Ly(this, "length", 0), Ly(this, "head", null), Ly(this, "tail", null)
          }
          get(OO) {
            if (OO >= this.length) throw new Error("Position outside of list range");
            let yO = this.head;
            for (let EO = 0; OO > EO; EO++) yO = (null == yO ? void 0 : yO.next) || null;
            return yO
          }
          addNode(OO) {
            const yO = {
              value: OO,
              previous: null,
              next: null
            };
            if (OO.__ln = yO, OO.previousSibling && pE(OO.previousSibling)) {
              const EO = OO.previousSibling.__ln.next;
              yO.next = EO, yO.previous = OO.previousSibling.__ln, OO.previousSibling.__ln.next = yO, EO && (EO.previous = yO)
            } else if (OO.nextSibling && pE(OO.nextSibling) && OO.nextSibling.__ln.previous) {
              const EO = OO.nextSibling.__ln.previous;
              yO.previous = EO, yO.next = OO.nextSibling.__ln, OO.nextSibling.__ln.previous = yO, EO && (EO.next = yO)
            } else this.head && (this.head.previous = yO), yO.next = this.head, this.head = yO;
            null === yO.next && (this.tail = yO), this.length++
          }
          removeNode(OO) {
            const yO = OO.__ln;
            this.head && (yO.previous ? (yO.previous.next = yO.next, yO.next ? yO.next.previous = yO.previous : this.tail = yO.previous) : (this.head = yO.next, this.head ? this.head.previous = null : this.tail = null), OO.__ln && delete OO.__ln, this.length--)
          }
        },
        sE = (OO, yO) => `${OO}@${yO}`,
        oE = class {
          constructor() {
            Ly(this, "frozen", !1), Ly(this, "locked", !1), Ly(this, "texts", []), Ly(this, "attributes", []), Ly(this, "attributeMap", new WeakMap), Ly(this, "generatedAttributes", new WeakMap), Ly(this, "removes", []), Ly(this, "mapRemoves", new Set), Ly(this, "movedMap", {}), Ly(this, "addedSet", new Set), Ly(this, "movedSet", new Set), Ly(this, "droppedSet", new Set), Ly(this, "removesSubTreeCache", new Set), Ly(this, "mutationCb", void 0), Ly(this, "blockClass", void 0), Ly(this, "blockSelector", void 0), Ly(this, "maskTextClass", void 0), Ly(this, "maskTextSelector", void 0), Ly(this, "inlineStylesheet", void 0), Ly(this, "maskInputOptions", void 0), Ly(this, "maskTextFn", void 0), Ly(this, "maskInputFn", void 0), Ly(this, "maskAllElementAttributes", void 0), Ly(this, "maskAttributeFn", void 0), Ly(this, "keepIframeSrcFn", void 0), Ly(this, "recordCanvas", void 0), Ly(this, "canvasMaskingConfigured", void 0), Ly(this, "inlineImages", void 0), Ly(this, "slimDOMOptions", void 0), Ly(this, "dataURLOptions", void 0), Ly(this, "doc", void 0), Ly(this, "mirror", void 0), Ly(this, "iframeManager", void 0), Ly(this, "stylesheetManager", void 0), Ly(this, "shadowDomManager", void 0), Ly(this, "canvasManager", void 0), Ly(this, "processedNodeManager", void 0), Ly(this, "unattachedDoc", void 0), Ly(this, "canvasManagerReleased", !1), Ly(this, "processMutations", (OO => {
              OO.forEach(this.processMutation), this.emit()
            })), Ly(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const OO = pO(),
                yO = oO();
              try {
                this.processBufferedMutations()
              } finally {
                EO = pO() - OO, kO = yO, lO > 0 || iO(EO, null != kO ? kO : mO) || EO > aO.slowestBatchMs && (aO.slowestBatchMs = EO)
              }
              var EO, kO
            })), Ly(this, "processBufferedMutations", (() => {
              const OO = [],
                yO = new Set,
                EO = new jE,
                kO = OO => {
                  let yO = OO,
                    EO = -2;
                  for (; - 2 === EO;) yO = yO && yO.nextSibling, EO = yO && this.mirror.getId(yO);
                  return EO
                };
              let LO;
              const zO = zO => {
                var nO;
                const dO = JO.parentNode(zO);
                if (!dO || !JE(zO) || "TEXTAREA" === dO.tagName) return;
                if (this.isBlockedAtEmission(dO)) return;
                const BO = ny(dO) ? this.mirror.getId(vE(zO)) : this.mirror.getId(dO),
                  HO = kO(zO);
                if (-1 === BO || -1 === HO) return EO.addNode(zO);
                null !== (nO = LO) && void 0 !== nO || (LO = {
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
                  onSerialize: OO => {
                    FE(OO, this.mirror) && this.iframeManager.addIframe(OO), fE(OO, this.mirror) && this.stylesheetManager.trackLinkElement(OO), GE(OO) && !UE(OO, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(JO.shadowRoot(OO), this.doc)
                  },
                  onIframeLoad: (OO, yO) => {
                    this.iframeManager.attachIframe(OO, yO), this.shadowDomManager.observeAttachShadow(OO)
                  },
                  onIframeListenerRegistered: (OO, yO) => {
                    this.iframeManager.registerLoadListenerDisposer(OO, yO)
                  },
                  onStylesheetLoad: (OO, yO) => {
                    this.stylesheetManager.attachLinkElement(OO, yO)
                  }
                });
                const QO = EE(zO, LO);
                QO && (OO.push({
                  parentId: BO,
                  nextId: HO,
                  node: QO
                }), yO.add(QO.id))
              };
              for (const BO of this.mapRemoves) this.mapRemoves.delete(BO), this.mirror.removeNodeFromMap(BO);
              for (const BO of this.movedSet) lE(this.removesSubTreeCache, BO) && !this.movedSet.has(JO.parentNode(BO)) || zO(BO);
              for (const BO of this.addedSet) TE(this.droppedSet, BO) || lE(this.removesSubTreeCache, BO) ? TE(this.movedSet, BO) ? zO(BO) : this.droppedSet.add(BO) : zO(BO);
              let nO = null;
              for (; EO.length;) {
                let OO = null;
                if (nO) {
                  const yO = this.mirror.getId(JO.parentNode(nO.value)),
                    EO = kO(nO.value); - 1 !== yO && -1 !== EO && (OO = nO)
                }
                if (!OO) {
                  let yO = EO.tail;
                  for (; yO;) {
                    const EO = yO;
                    if (yO = yO.previous, EO) {
                      const yO = this.mirror.getId(JO.parentNode(EO.value));
                      if (-1 === kO(EO.value)) continue;
                      if (-1 !== yO) {
                        OO = EO;
                        break
                      } {
                        const yO = JO.parentNode(EO.value);
                        if (yO && yO.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const kO = JO.host(yO);
                          if (-1 !== this.mirror.getId(kO)) {
                            OO = EO;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!OO) {
                  for (; EO.head;) EO.removeNode(EO.head.value);
                  break
                }
                nO = OO.previous, EO.removeNode(OO.value), zO(OO.value)
              }
              const dO = {
                texts: this.texts.filter((OO => !this.isBlockedAtEmission(OO.node))).map((OO => {
                  const yO = OO.node,
                    EO = JO.parentNode(yO);
                  return EO && "TEXTAREA" === EO.tagName && this.genTextAreaValueMutation(EO), {
                    id: this.mirror.getId(yO),
                    value: OO.value
                  }
                })).filter((OO => !yO.has(OO.id))).filter((OO => this.mirror.has(OO.id))),
                attributes: this.attributes.filter((OO => !this.isBlockedAtEmission(OO.node))).map((OO => {
                  const {
                    attributes: yO
                  } = OO;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof yO.style) {
                    const EO = JSON.stringify(OO.styleDiff),
                      kO = JSON.stringify(OO._unchangedStyles);
                    yO.style.length > EO.length && (EO + kO).split("var(").length === yO.style.split("var(").length && (yO.style = OO.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [kO, LO] of Object.entries(yO))
                      if ("string" == typeof LO || null === LO) {
                        var EO;
                        yO[kO] = Fy({
                          element: OO.node,
                          name: kO,
                          value: LO,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (EO = this.generatedAttributes.get(OO.node)) || void 0 === EO ? void 0 : EO.has(kO)
                        })
                      } return {
                    id: this.mirror.getId(OO.node),
                    attributes: yO
                  }
                })).filter((OO => !yO.has(OO.id))).filter((OO => this.mirror.has(OO.id))),
                removes: this.removes,
                adds: OO
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (dO.texts.length || dO.attributes.length || dO.removes.length || dO.adds.length) && this.mutationCb(dO)
            })), Ly(this, "bufferBelongsToIframe", (OO => this.doc === OO.contentDocument)), Ly(this, "genTextAreaValueMutation", (OO => {
              let yO = this.attributeMap.get(OO);
              yO || (yO = {
                node: OO,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(yO), this.attributeMap.set(OO, yO));
              const EO = Array.from(JO.childNodes(OO), (OO => JO.textContent(OO) || "")).join("");
              yO.attributes.value = Ry({
                element: OO,
                maskInputOptions: this.maskInputOptions,
                tagName: OO.tagName,
                type: Gy(OO),
                value: EO,
                maskInputFn: this.maskInputFn
              })
            })), Ly(this, "processMutation", (OO => {
              if (!RE(OO.target, this.mirror, this.slimDOMOptions)) switch (OO.type) {
                case "characterData": {
                  const yO = JO.textContent(OO.target);
                  UE(OO.target, this.blockClass, this.blockSelector, !1) || yO === OO.oldValue || this.texts.push({
                    value: Wy(OO.target, this.maskTextClass, this.maskTextSelector, !0) && yO ? this.maskTextFn ? this.maskTextFn(yO, DE(OO.target)) : yO.replace(/[\S]/g, "*") : yO,
                    node: OO.target
                  });
                  break
                }
                case "attributes": {
                  var yO;
                  const kO = OO.target,
                    LO = Ky(kO.tagName),
                    zO = OO.attributeName,
                    nO = null !== (yO = OO.attributeNamespace) && void 0 !== yO ? yO : null;
                  let dO = function(OO, yO, EO) {
                      if (!EO) return yO;
                      const kO = OO.getAttributeNodeNS(EO, yO);
                      if (kO) return kO.name;
                      if ("http://www.w3.org/1999/xlink" === EO) return `xlink:${yO}`;
                      if ("http://www.w3.org/XML/1998/namespace" === EO) return `xml:${yO}`;
                      if ("http://www.w3.org/2000/xmlns/" === EO) return "xmlns" === yO ? yO : `xmlns:${yO}`;
                      const LO = OO.lookupPrefix(EO);
                      return LO ? `${LO}:${yO}` : yO
                    }(kO, zO, nO),
                    BO = nO ? kO.getAttributeNS(nO, zO) : OO.target.getAttribute(zO);
                  if ("value" === dO) {
                    const OO = kO,
                      yO = Gy(OO);
                    BO = Ry({
                      element: OO,
                      maskInputOptions: this.maskInputOptions,
                      tagName: kO.tagName,
                      type: yO,
                      value: BO,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (UE(OO.target, this.blockClass, this.blockSelector, !1) || BO === OO.oldValue) return;
                  let HO = this.attributeMap.get(OO.target);
                  const QO = "iframe" === LO && "src" === dO;
                  if (QO && !this.keepIframeSrcFn(BO) && kO.contentDocument) return;
                  if ("type" === dO && "input" === LO && "password" === (OO.oldValue || "").toLowerCase() && kO.setAttribute("data-rr-is-password", "true"), !Cy(LO, dO)) {
                    var EO;
                    HO || (HO = {
                      node: OO.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(HO), this.attributeMap.set(OO.target, HO));
                    const yO = ay(this.doc, LO, Ky(dO), BO, kO, this.dataURLOptions);
                    if (QO && !this.keepIframeSrcFn(BO) && (dO = "rr_src"), HO.attributes[dO] = yO, null === (EO = this.generatedAttributes.get(OO.target)) || void 0 === EO || EO.delete(dO), "style" === dO) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (OO) {
                        this.unattachedDoc = this.doc
                      }
                      const yO = this.unattachedDoc.createElement("span"),
                        EO = kO.style;
                      OO.oldValue && (yO.style.cssText = OO.oldValue);
                      for (const OO of Array.from(EO)) {
                        const kO = EO.getPropertyValue(OO),
                          LO = EO.getPropertyPriority(OO);
                        kO !== yO.style.getPropertyValue(OO) || LO !== yO.style.getPropertyPriority(OO) ? HO.styleDiff[OO] = "" === LO ? kO : [kO, LO] : HO._unchangedStyles[OO] = [kO, LO]
                      }
                      for (const OO of Array.from(yO.style)) "" === EO.getPropertyValue(OO) && (HO.styleDiff[OO] = !1)
                    } else if ("open" === dO && "dialog" === LO) {
                      HO.attributes.rr_open_mode = kO.matches("dialog:modal") ? "modal" : "non-modal";
                      let yO = this.generatedAttributes.get(OO.target);
                      yO || (yO = new Set, this.generatedAttributes.set(OO.target, yO)), yO.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (UE(OO.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === OO.target.tagName) return void this.genTextAreaValueMutation(OO.target);
                  OO.addedNodes.forEach((yO => this.genAdds(yO, OO.target))), OO.removedNodes.forEach((yO => {
                    const EO = this.mirror.getId(yO),
                      kO = ny(OO.target) ? this.mirror.getId(JO.host(OO.target)) : this.mirror.getId(OO.target);
                    UE(OO.target, this.blockClass, this.blockSelector, !1) || RE(yO, this.mirror, this.slimDOMOptions) || ! function(OO, yO) {
                      return -1 !== yO.getId(OO)
                    }(yO, this.mirror) || (this.addedSet.has(yO) ? (iE(this.addedSet, yO), this.droppedSet.add(yO)) : this.addedSet.has(OO.target) && -1 === EO || KE(OO.target, this.mirror) || (this.movedSet.has(yO) && this.movedMap[sE(EO, kO)] ? iE(this.movedSet, yO) : (this.removes.push({
                      parentId: kO,
                      id: EO,
                      isShadow: !(!ny(OO.target) || !dy(OO.target)) || void 0
                    }), function(OO, yO) {
                      const EO = [OO];
                      for (; EO.length;) {
                        const OO = EO.pop();
                        yO.has(OO) || (yO.add(OO), JO.childNodes(OO).forEach((OO => EO.push(OO))))
                      }
                    }(yO, this.removesSubTreeCache))), this.mapRemoves.add(yO))
                  }))
              }
            })), Ly(this, "genAdds", ((OO, yO) => {
              if (!this.processedNodeManager.inOtherBuffer(OO, this)) {
                if (this.addedSet.has(OO)) return this.addedSet.delete(OO), void this.addedSet.add(OO);
                if (!this.movedSet.has(OO)) {
                  if (this.mirror.hasNode(OO)) {
                    if (RE(OO, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(OO);
                    let EO = null;
                    yO && this.mirror.hasNode(yO) && (EO = this.mirror.getId(yO)), EO && -1 !== EO && (this.movedMap[sE(this.mirror.getId(OO), EO)] = !0)
                  } else this.addedSet.add(OO), this.droppedSet.delete(OO);
                  if (!UE(OO, this.blockClass, this.blockSelector, !1)) {
                    if (OO.nodeType === OO.TEXT_NODE) return;
                    const yO = JO.childNodes(OO);
                    for (let OO = 0, EO = yO.length; EO > OO; OO++) {
                      const EO = yO[OO];
                      EO && this.genAdds(EO)
                    }
                    if (GE(OO)) {
                      const yO = JO.childNodes(JO.shadowRoot(OO));
                      for (let EO = 0, kO = yO.length; kO > EO; EO++) {
                        const kO = yO[EO];
                        kO && (this.processedNodeManager.add(kO, this), this.genAdds(kO, OO))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(OO) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((yO => {
              this[yO] = OO[yO]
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
            for (const OO of this.mapRemoves) this.mapRemoves.delete(OO), this.mirror.removeNodeFromMap(OO)
          }
          isBlockedAtEmission(OO) {
            const yO = this.blockClass,
              EO = yO && "string" != typeof yO && (yO.global || yO.sticky) ? new RegExp(yO) : null;
            for (; OO;) {
              if (EO && (EO.lastIndex = 0), UE(OO, EO || yO, this.blockSelector, !0)) return !0;
              const kO = "getRootNode" in OO ? JO.getRootNode(OO) : null;
              OO = (null == kO ? void 0 : kO.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? JO.host(kO) : null
            }
            return !1
          }
        };

      function iE(OO, yO) {
        const EO = [yO];
        for (; EO.length;) {
          const yO = EO.pop();
          if (OO.delete(yO), yO.nodeType === yO.TEXT_NODE) continue;
          const kO = JO.childNodes(yO);
          for (let OO = 0, LO = kO.length; LO > OO; OO++) {
            const yO = kO[OO];
            yO && EO.push(yO)
          }
        }
      }

      function lE(OO, yO, EO) {
        return 0 !== OO.size && function(OO, yO) {
          const EO = JO.parentNode(yO);
          return !!EO && OO.has(EO)
        }(OO, yO)
      }

      function TE(OO, yO) {
        if (0 === OO.size) return !1;
        let EO = JO.parentNode(yO);
        for (; EO;) {
          if (OO.has(EO)) return !0;
          EO = JO.parentNode(EO)
        }
        return !1
      }
      var uE = function(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return mE ? function() {
            try {
              return OO(...arguments)
            } catch (OO) {
              if (mE && !0 === mE(OO, yO)) return;
              throw OO
            }
          } : OO
        },
        qE = [];

      function xE(OO) {
        try {
          if ("composedPath" in OO) {
            const yO = OO.composedPath();
            if (yO.length) return yO[0]
          } else if ("path" in OO && OO.path.length) return OO.path[0]
        } catch (OO) {}
        return OO && OO.target
      }

      function NE(OO, yO) {
        const EO = new oE;
        let kO;
        EO.init(OO);
        try {
          kO = new(ZO())(uE(EO.processMutations.bind(EO)));
          const LO = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return OO.attributeFilter && OO.attributeFilter.length > 0 && (LO.attributeFilter = OO.attributeFilter), kO.observe(yO, LO), qE.push(EO), {
            observer: kO,
            buffer: EO
          }
        } catch (OO) {
          try {
            null == kO || kO.disconnect(), EO.destroy(), EO.reset()
          } catch (OO) {}
          throw OO
        }
      }

      function IE(OO) {
        let {
          scrollCb: yO,
          doc: EO,
          mirror: kO,
          blockClass: LO,
          blockSelector: zO,
          sampling: nO
        } = OO;
        const dO = new Map,
          BO = OO => {
            const nO = xE(OO);
            if (!nO || UE(nO, LO, zO, !0)) return;
            const BO = kO.getId(nO);
            let HO, QO;
            if (nO === EO && EO.defaultView) {
              const OO = gE(EO.defaultView);
              HO = OO.left, QO = OO.top
            } else HO = nO.scrollLeft, QO = nO.scrollTop;
            const hO = `${HO},${QO}`;
            dO.get(BO) !== hO && (dO.set(BO, hO), yO({
              id: BO,
              x: HO,
              y: QO
            }))
          },
          HO = [zE("scroll", uE(hE(uE((OO => BO(OO))), nO.scroll || 100)), EO)];
        return "onscrollend" in EO && HO.push(zE("scrollend", uE(BO), EO)), () => HO.forEach((OO => OO()))
      }

      function YE(OO, yO) {
        for (let EO = qE.length - 1; EO >= 0; EO--) {
          const kO = qE[EO];
          if (!kO) continue;
          let LO = kO.bufferBelongsToIframe(OO);
          !LO && yO && yO.has(kO.bufferDoc()) && (LO = !0), LO && (kO.reset(), qE.splice(EO, 1))
        }
      }
      var XE = ["INPUT", "TEXTAREA", "SELECT"],
        aE = new WeakMap;

      function CE(OO) {
        return function OO(yO, EO) {
          if (eE("CSSGroupingRule") && yO.parentRule instanceof CSSGroupingRule || eE("CSSMediaRule") && yO.parentRule instanceof CSSMediaRule || eE("CSSSupportsRule") && yO.parentRule instanceof CSSSupportsRule || eE("CSSConditionRule") && yO.parentRule instanceof CSSConditionRule) {
            const kO = Array.from(yO.parentRule.cssRules).indexOf(yO);
            return EO.unshift(kO), OO(yO.parentRule, EO)
          }
          if (yO.parentStyleSheet) {
            const OO = Array.from(yO.parentStyleSheet.cssRules).indexOf(yO);
            EO.unshift(OO)
          }
          return EO
        }(OO, [])
      }

      function PE(OO, yO, EO) {
        let kO, LO;
        return OO ? (OO.ownerNode ? kO = yO.getId(OO.ownerNode) : LO = EO.getId(OO), {
          styleId: LO,
          id: kO
        }) : {}
      }

      function rE(OO, yO) {
        let {
          mirror: EO,
          stylesheetManager: kO
        } = OO;
        var LO, zO;
        let nO = null;
        nO = EO.getId("#document" === yO.nodeName ? yO : JO.host(yO));
        const dO = "#document" === yO.nodeName ? null === (LO = yO.defaultView) || void 0 === LO ? void 0 : LO.Document : null === (zO = yO.ownerDocument) || void 0 === zO || null === (zO = zO.defaultView) || void 0 === zO ? void 0 : zO.ShadowRoot,
          BO = (null == dO ? void 0 : dO.prototype) ? Object.getOwnPropertyDescriptor(null == dO ? void 0 : dO.prototype, "adoptedStyleSheets") : void 0;
        return null !== nO && -1 !== nO && dO && BO ? (Object.defineProperty(yO, "adoptedStyleSheets", {
          configurable: BO.configurable,
          enumerable: BO.enumerable,
          get() {
            var OO;
            return null === (OO = BO.get) || void 0 === OO ? void 0 : OO.call(this)
          },
          set(OO) {
            let yO;
            try {
              var EO;
              yO = null === (EO = BO.set) || void 0 === EO ? void 0 : EO.call(this, OO)
            } catch (OO) {
              if (OO && "object" == typeof OO && "NotAllowedError" === OO.name) return;
              throw OO
            }
            if (null !== nO && -1 !== nO) try {
              kO.adoptStyleSheets(OO, nO)
            } catch (OO) {}
            return yO
          }
        }), uE((() => {
          Object.defineProperty(yO, "adoptedStyleSheets", {
            configurable: BO.configurable,
            enumerable: BO.enumerable,
            get: BO.get,
            set: BO.set
          })
        }))) : () => {}
      }
      var WE = new Set;

      function AE(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const EO = OO.doc.defaultView;
        if (!EO) return () => {};
        let LO, zO;
        ! function(OO, yO) {
          const {
            mutationCb: EO,
            mousemoveCb: kO,
            mouseInteractionCb: LO,
            scrollCb: zO,
            viewportResizeCb: nO,
            inputCb: dO,
            mediaInteractionCb: BO,
            styleSheetRuleCb: HO,
            styleDeclarationCb: QO,
            canvasMutationCb: hO,
            fontCb: VO,
            selectionCb: tO,
            customElementCb: gO
          } = OO;
          OO.mutationCb = function() {
            yO.mutation && yO.mutation(...arguments), EO(...arguments)
          }, OO.mousemoveCb = function() {
            yO.mousemove && yO.mousemove(...arguments), kO(...arguments)
          }, OO.mouseInteractionCb = function() {
            yO.mouseInteraction && yO.mouseInteraction(...arguments), LO(...arguments)
          }, OO.scrollCb = function() {
            yO.scroll && yO.scroll(...arguments), zO(...arguments)
          }, OO.viewportResizeCb = function() {
            yO.viewportResize && yO.viewportResize(...arguments), nO(...arguments)
          }, OO.inputCb = function() {
            yO.input && yO.input(...arguments), dO(...arguments)
          }, OO.mediaInteractionCb = function() {
            yO.mediaInteaction && yO.mediaInteaction(...arguments), BO(...arguments)
          }, OO.styleSheetRuleCb = function() {
            yO.styleSheetRule && yO.styleSheetRule(...arguments), HO(...arguments)
          }, OO.styleDeclarationCb = function() {
            yO.styleDeclaration && yO.styleDeclaration(...arguments), QO(...arguments)
          }, OO.canvasMutationCb = function() {
            yO.canvasMutation && yO.canvasMutation(...arguments), hO(...arguments)
          }, OO.fontCb = function() {
            yO.font && yO.font(...arguments), VO(...arguments)
          }, OO.selectionCb = function() {
            yO.selection && yO.selection(...arguments), tO(...arguments)
          }, OO.customElementCb = function() {
            yO.customElement && yO.customElement(...arguments), gO(...arguments)
          }
        }(OO, yO);
        const nO = [],
          dO = uE((() => {
            try {
              if (zO) try {
                zO.destroy(), zO.reset()
              } finally {
                const OO = qE.indexOf(zO); - 1 !== OO && qE.splice(OO, 1)
              }
              OO.shadowDomManager.resetForDoc(OO.doc), null == LO || LO.disconnect()
            } finally {
              BE(nO)
            }
          })),
          hO = (OO, yO) => {
            const EO = uE((() => {
              try {
                return yO()
              } catch (yO) {
                throw WE.add(OO), yO
              }
            }))();
            "function" == typeof EO && nO.push(EO)
          };
        try {
          if (OO.recordDOM && hO("mutation", (() => {
              const yO = NE(OO, OO.doc);
              LO = yO.observer, zO = yO.buffer
            })), hO("move", (() => function(OO) {
              let {
                mousemoveCb: yO,
                sampling: EO,
                doc: kO,
                mirror: LO
              } = OO;
              if (!1 === EO.mousemove) return () => {};
              const zO = "number" == typeof EO.mousemove ? EO.mousemove : 50,
                nO = "number" == typeof EO.mousemoveCallback ? EO.mousemoveCallback : 500;
              let dO, HO = [];
              const QO = hE(uE((OO => {
                  const EO = Date.now() - dO;
                  yO(HO.map((OO => (OO.timeOffset -= EO, OO))), OO), HO = [], dO = null
                })), nO),
                hO = uE(hE(uE((OO => {
                  const yO = xE(OO),
                    {
                      clientX: EO,
                      clientY: kO
                    } = cE(OO) ? OO.changedTouches[0] : OO;
                  dO || (dO = tE()), HO.push({
                    x: EO,
                    y: kO,
                    id: LO.getId(yO),
                    timeOffset: tE() - dO
                  }), QO("undefined" != typeof DragEvent && OO instanceof DragEvent ? BO.Drag : OO instanceof MouseEvent ? BO.MouseMove : BO.TouchMove)
                })), zO, {
                  trailing: !1
                })),
                VO = [zE("mousemove", hO, kO), zE("touchmove", hO, kO), zE("drag", hO, kO)];
              return uE((() => {
                VO.forEach((OO => OO()))
              }))
            }(OO))), hO("mouseInteraction", (() => function(OO) {
              let {
                mouseInteractionCb: yO,
                doc: EO,
                mirror: LO,
                blockClass: zO,
                blockSelector: nO,
                sampling: dO
              } = OO;
              if (!1 === dO.mouseInteraction) return () => {};
              const BO = !0 === dO.mouseInteraction || void 0 === dO.mouseInteraction ? {} : dO.mouseInteraction,
                hO = [];
              let VO = null;
              return Object.keys(HO).filter((OO => Number.isNaN(Number(OO)) && !OO.endsWith("_Departed") && !1 !== BO[OO])).forEach((OO => {
                let dO = Ky(OO);
                const BO = (OO => EO => {
                  const dO = xE(EO);
                  if (UE(dO, zO, nO, !0)) return;
                  let BO = null,
                    hO = OO;
                  if ("pointerType" in EO) {
                    switch (EO.pointerType) {
                      case "mouse":
                        BO = QO.Mouse;
                        break;
                      case "touch":
                        BO = QO.Touch;
                        break;
                      case "pen":
                        BO = QO.Pen
                    }
                    BO === QO.Touch && (HO[OO] === HO.MouseDown ? hO = "TouchStart" : HO[OO] === HO.MouseUp && (hO = "TouchEnd"))
                  } else cE(EO) && (BO = QO.Touch);
                  null !== BO ? (VO = BO, (hO.startsWith("Touch") && BO === QO.Touch || hO.startsWith("Mouse") && BO === QO.Mouse) && (BO = null)) : HO[OO] === HO.Click && (BO = VO, VO = null);
                  const tO = cE(EO) ? EO.changedTouches[0] : EO;
                  if (!tO) return;
                  const gO = LO.getId(dO),
                    {
                      clientX: wO,
                      clientY: bO
                    } = tO;
                  uE(yO)(kO({
                    type: HO[hO],
                    id: gO,
                    x: wO,
                    y: bO
                  }, null !== BO && {
                    pointerType: BO
                  }))
                })(OO);
                if (window.PointerEvent) switch (HO[OO]) {
                  case HO.MouseDown:
                  case HO.MouseUp:
                    dO = dO.replace("mouse", "pointer");
                    break;
                  case HO.TouchStart:
                  case HO.TouchEnd:
                    return
                }
                hO.push(zE(dO, BO, EO))
              })), uE((() => {
                hO.forEach((OO => OO()))
              }))
            }(OO))), hO("scroll", (() => IE(OO))), hO("viewportResize", (() => function(OO, yO) {
              let {
                viewportResizeCb: EO
              } = OO, {
                win: kO
              } = yO, LO = -1, zO = -1;
              return zE("resize", uE(hE(uE((() => {
                const OO = wE(),
                  yO = bE();
                LO === OO && zO === yO || (EO({
                  width: Number(yO),
                  height: Number(OO)
                }), LO = OO, zO = yO)
              })), 200)), kO)
            }(OO, {
              win: EO
            }))), hO("input", (() => function(OO) {
              let {
                inputCb: yO,
                doc: EO,
                mirror: LO,
                blockClass: zO,
                blockSelector: nO,
                ignoreClass: dO,
                ignoreSelector: BO,
                maskInputOptions: HO,
                maskInputFn: QO,
                sampling: hO,
                userTriggeredOnInput: VO
              } = OO;

              function tO(OO) {
                let yO = xE(OO);
                const kO = OO.isTrusted,
                  LO = EO.defaultView;
                if (yO && LO && !(yO instanceof LO.HTMLElement)) return;
                const hO = yO && yO.tagName;
                if (yO && "OPTION" === hO && (yO = JO.parentElement(yO)), !yO || !hO || 0 > XE.indexOf(hO) || UE(yO, zO, nO, !0)) return;
                if (yO.classList.contains(dO) || BO && yO.matches(BO)) return;
                let tO = yO.value,
                  wO = !1;
                const bO = Gy(yO) || "";
                "radio" === bO || "checkbox" === bO ? wO = yO.checked : (HO[hO.toLowerCase()] || HO[bO]) && (tO = Ry({
                  element: yO,
                  maskInputOptions: HO,
                  tagName: hO,
                  type: bO,
                  value: tO,
                  maskInputFn: QO
                })), gO(yO, VO ? {
                  text: tO,
                  isChecked: wO,
                  userTriggered: kO
                } : {
                  text: tO,
                  isChecked: wO
                });
                const DO = yO.name;
                "radio" === bO && DO && wO && EO.querySelectorAll(`input[type="radio"][name="${DO}"]`).forEach((OO => {
                  if (OO !== yO) {
                    const yO = OO.value;
                    gO(OO, VO ? {
                      text: yO,
                      isChecked: !wO,
                      userTriggered: !1
                    } : {
                      text: yO,
                      isChecked: !wO
                    })
                  }
                }))
              }

              function gO(OO, EO) {
                const zO = aE.get(OO);
                if (!zO || zO.text !== EO.text || zO.isChecked !== EO.isChecked) {
                  aE.set(OO, EO);
                  const zO = LO.getId(OO);
                  uE(yO)(kO(kO({}, EO), {}, {
                    id: zO
                  }))
                }
              }
              const wO = ("last" === hO.input ? ["change"] : ["input", "change"]).map((OO => zE(OO, uE(tO), EO))),
                bO = EO.defaultView;
              if (!bO) return () => {
                wO.forEach((OO => OO()))
              };
              const DO = bO.Object.getOwnPropertyDescriptor(bO.HTMLInputElement.prototype, "value");
              return DO && DO.set && wO.push(...[
                [bO.HTMLInputElement.prototype, "value"],
                [bO.HTMLInputElement.prototype, "checked"],
                [bO.HTMLSelectElement.prototype, "value"],
                [bO.HTMLTextAreaElement.prototype, "value"],
                [bO.HTMLSelectElement.prototype, "selectedIndex"],
                [bO.HTMLOptionElement.prototype, "selected"]
              ].map((OO => VE(OO[0], OO[1], {
                set() {
                  uE(tO)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, bO)))), uE((() => {
                BE(wO)
              }))
            }(OO))), hO("mediaInteraction", (() => function(OO) {
              let {
                mediaInteractionCb: yO,
                blockClass: EO,
                blockSelector: kO,
                mirror: LO,
                sampling: zO,
                doc: nO
              } = OO;
              const dO = uE((OO => hE(uE((zO => {
                  const nO = xE(zO);
                  if (!nO || UE(nO, EO, kO, !0)) return;
                  const {
                    currentTime: dO,
                    volume: BO,
                    muted: HO,
                    playbackRate: QO,
                    loop: hO
                  } = nO;
                  yO({
                    type: OO,
                    id: LO.getId(nO),
                    currentTime: dO,
                    volume: BO,
                    muted: HO,
                    playbackRate: QO,
                    loop: hO
                  })
                })), zO.media || 500))),
                BO = [zE("play", dO(VO.Play), nO), zE("pause", dO(VO.Pause), nO), zE("seeked", dO(VO.Seeked), nO), zE("volumechange", dO(VO.VolumeChange), nO), zE("ratechange", dO(VO.RateChange), nO)];
              return uE((() => {
                BO.forEach((OO => OO()))
              }))
            }(OO))), OO.recordDOM) {
            const yO = function(OO) {
              const yO = new Map,
                EO = new Set;
              let kO = !0;
              const LO = OO => {
                  if (kO) try {
                    OO()
                  } catch (OO) {}
                },
                zO = OO => {
                  var EO;
                  const kO = yO.get(OO);
                  if (kO) {
                    for (; null === (EO = kO[0]) || void 0 === EO ? void 0 : EO.ready;) {
                      const OO = kO.shift();
                      (null == OO ? void 0 : OO.emit) && LO(OO.emit)
                    }
                    0 === kO.length && yO.delete(OO)
                  }
                };
              return {
                queueMutation(OO, EO) {
                  if (!OO) return void LO(EO);
                  const kO = yO.get(OO);
                  kO ? (kO.push({
                    emit: EO,
                    ready: !0
                  }), zO(OO)) : LO(EO)
                },
                queuePendingMutation(nO, dO, BO) {
                  if (!kO) return () => {};
                  let HO = yO.get(nO);
                  HO || (HO = [], yO.set(nO, HO));
                  const QO = {
                    emit: dO,
                    ready: !1
                  };
                  HO.push(QO);
                  let hO, VO = !1,
                    tO = !1;
                  const gO = () => {
                    VO || tO || (VO = !0, void 0 !== hO && EO.delete(hO), QO.ready = !0, QO.emit = void 0, zO(nO))
                  };
                  try {
                    hO = OO.setTimeout(gO, 5e3), VO || tO ? OO.clearTimeout(hO) : EO.add(hO)
                  } catch (OO) {
                    gO()
                  }
                  return yO => {
                    !tO && kO && (tO = !0, void 0 !== hO && (OO.clearTimeout(hO), EO.delete(hO)), VO ? yO && LO(BO) : (QO.ready = !0, yO || (QO.emit = void 0), zO(nO)))
                  }
                },
                reset() {
                  kO = !1, EO.forEach((yO => OO.clearTimeout(yO))), EO.clear(), yO.clear()
                }
              }
            }(EO);
            nO.push(yO.reset), hO("styleSheet", (() => function(OO, yO) {
              let {
                styleSheetRuleCb: EO,
                mirror: kO,
                stylesheetManager: LO
              } = OO, {
                win: zO,
                mutationQueue: nO
              } = yO;
              if (!zO.CSSStyleSheet || !zO.CSSStyleSheet.prototype) return () => {};
              const dO = zO.CSSStyleSheet.prototype.insertRule;
              zO.CSSStyleSheet.prototype.insertRule = new Proxy(dO, {
                apply: uE(((OO, yO, zO) => {
                  const [dO] = zO, BO = OO.apply(yO, zO);
                  LO.onCssomSheetMutation(yO);
                  const {
                    id: HO,
                    styleId: QO
                  } = PE(yO, kO, LO.styleMirror);
                  return (HO && -1 !== HO || QO && -1 !== QO) && nO.queueMutation(yO, (() => EO({
                    id: HO,
                    styleId: QO,
                    adds: [{
                      rule: dO,
                      index: BO
                    }]
                  }))), BO
                }), "host")
              }), zO.CSSStyleSheet.prototype.addRule = function(OO, yO) {
                let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return zO.CSSStyleSheet.prototype.insertRule.apply(this, [`${OO} { ${yO} }`, EO])
              };
              const BO = zO.CSSStyleSheet.prototype.deleteRule;
              let HO, QO;
              zO.CSSStyleSheet.prototype.deleteRule = new Proxy(BO, {
                apply: uE(((OO, yO, zO) => {
                  const [dO] = zO, BO = OO.apply(yO, zO);
                  LO.onCssomSheetMutation(yO);
                  const {
                    id: HO,
                    styleId: QO
                  } = PE(yO, kO, LO.styleMirror);
                  return (HO && -1 !== HO || QO && -1 !== QO) && nO.queueMutation(yO, (() => EO({
                    id: HO,
                    styleId: QO,
                    removes: [{
                      index: dO
                    }]
                  }))), BO
                }), "host")
              }), zO.CSSStyleSheet.prototype.removeRule = function(OO) {
                return zO.CSSStyleSheet.prototype.deleteRule.apply(this, [OO])
              }, zO.CSSStyleSheet.prototype.replace && (HO = zO.CSSStyleSheet.prototype.replace, zO.CSSStyleSheet.prototype.replace = new Proxy(HO, {
                apply: uE(((OO, yO, zO) => {
                  const [dO] = zO, BO = OO.apply(yO, zO);
                  try {
                    const OO = null == BO ? void 0 : BO.then;
                    if (yO.ownerNode || !BO || "function" != typeof OO) return BO;
                    LO.onCssomSheetMutation(yO);
                    const {
                      id: zO,
                      styleId: HO
                    } = PE(yO, kO, LO.styleMirror);
                    if (!(zO && -1 !== zO || HO && -1 !== HO)) return BO;
                    const QO = nO.queuePendingMutation(yO, (() => EO({
                      id: zO,
                      styleId: HO,
                      replace: dO
                    })), (() => {
                      const OO = hy(yO);
                      null !== OO && EO({
                        id: zO,
                        styleId: HO,
                        replace: OO
                      })
                    }));
                    try {
                      OO.call(BO, (() => QO(!0)), (() => QO(!1)))
                    } catch (EO) {
                      QO(!1)
                    }
                  } catch (EO) {}
                  return BO
                }), "host")
              })), zO.CSSStyleSheet.prototype.replaceSync && (QO = zO.CSSStyleSheet.prototype.replaceSync, zO.CSSStyleSheet.prototype.replaceSync = new Proxy(QO, {
                apply: uE(((OO, yO, zO) => {
                  const [dO] = zO, BO = OO.apply(yO, zO);
                  LO.onCssomSheetMutation(yO);
                  const {
                    id: HO,
                    styleId: QO
                  } = PE(yO, kO, LO.styleMirror);
                  return (HO && -1 !== HO || QO && -1 !== QO) && nO.queueMutation(yO, (() => EO({
                    id: HO,
                    styleId: QO,
                    replaceSync: dO
                  }))), BO
                }), "host")
              }));
              const hO = {};
              SE("CSSGroupingRule") ? hO.CSSGroupingRule = zO.CSSGroupingRule : (SE("CSSMediaRule") && (hO.CSSMediaRule = zO.CSSMediaRule), SE("CSSConditionRule") && (hO.CSSConditionRule = zO.CSSConditionRule), SE("CSSSupportsRule") && (hO.CSSSupportsRule = zO.CSSSupportsRule));
              const VO = {};
              return Object.entries(hO).forEach((OO => {
                let [yO, zO] = OO;
                VO[yO] = {
                  insertRule: zO.prototype.insertRule,
                  deleteRule: zO.prototype.deleteRule
                }, zO.prototype.insertRule = new Proxy(VO[yO].insertRule, {
                  apply: uE(((OO, yO, zO) => {
                    const [dO] = zO, BO = OO.apply(yO, zO);
                    LO.onCssomSheetMutation(yO.parentStyleSheet);
                    const {
                      id: HO,
                      styleId: QO
                    } = PE(yO.parentStyleSheet, kO, LO.styleMirror);
                    if (yO.parentStyleSheet && (HO && -1 !== HO || QO && -1 !== QO)) {
                      const OO = [...CE(yO), BO];
                      nO.queueMutation(yO.parentStyleSheet, (() => EO({
                        id: HO,
                        styleId: QO,
                        adds: [{
                          rule: dO,
                          index: OO
                        }]
                      })))
                    }
                    return BO
                  }), "host")
                }), zO.prototype.deleteRule = new Proxy(VO[yO].deleteRule, {
                  apply: uE(((OO, yO, zO) => {
                    const [dO] = zO, BO = OO.apply(yO, zO);
                    LO.onCssomSheetMutation(yO.parentStyleSheet);
                    const {
                      id: HO,
                      styleId: QO
                    } = PE(yO.parentStyleSheet, kO, LO.styleMirror);
                    if (yO.parentStyleSheet && (HO && -1 !== HO || QO && -1 !== QO)) {
                      const OO = [...CE(yO), dO];
                      nO.queueMutation(yO.parentStyleSheet, (() => EO({
                        id: HO,
                        styleId: QO,
                        removes: [{
                          index: OO
                        }]
                      })))
                    }
                    return BO
                  }), "host")
                })
              })), uE((() => {
                zO.CSSStyleSheet.prototype.insertRule = dO, zO.CSSStyleSheet.prototype.deleteRule = BO, HO && (zO.CSSStyleSheet.prototype.replace = HO), QO && (zO.CSSStyleSheet.prototype.replaceSync = QO), Object.entries(hO).forEach((OO => {
                  let [yO, EO] = OO;
                  EO.prototype.insertRule = VO[yO].insertRule, EO.prototype.deleteRule = VO[yO].deleteRule
                }))
              }))
            }(OO, {
              win: EO,
              mutationQueue: yO
            }))), hO("adoptedStyleSheet", (() => rE(OO, OO.doc))), hO("styleDeclaration", (() => function(OO, yO) {
              let {
                styleDeclarationCb: EO,
                mirror: kO,
                ignoreCSSAttributes: LO,
                stylesheetManager: zO
              } = OO, {
                win: nO,
                mutationQueue: dO
              } = yO;
              const BO = nO.CSSStyleDeclaration.prototype.setProperty;
              nO.CSSStyleDeclaration.prototype.setProperty = new Proxy(BO, {
                apply: uE(((OO, yO, nO) => {
                  var BO;
                  const [HO, QO, hO] = nO, VO = OO.apply(yO, nO);
                  if (LO.has(HO)) return VO;
                  const tO = null === (BO = yO.parentRule) || void 0 === BO ? void 0 : BO.parentStyleSheet;
                  zO.onCssomSheetMutation(tO);
                  const {
                    id: gO,
                    styleId: wO
                  } = PE(tO, kO, zO.styleMirror);
                  if (gO && -1 !== gO || wO && -1 !== wO) {
                    const OO = CE(yO.parentRule);
                    dO.queueMutation(tO, (() => EO({
                      id: gO,
                      styleId: wO,
                      set: {
                        property: HO,
                        value: QO,
                        priority: hO
                      },
                      index: OO
                    })))
                  }
                  return VO
                }), "host")
              });
              const HO = nO.CSSStyleDeclaration.prototype.removeProperty;
              return nO.CSSStyleDeclaration.prototype.removeProperty = new Proxy(HO, {
                apply: uE(((OO, yO, nO) => {
                  var BO;
                  const [HO] = nO, QO = OO.apply(yO, nO);
                  if (LO.has(HO)) return QO;
                  const hO = null === (BO = yO.parentRule) || void 0 === BO ? void 0 : BO.parentStyleSheet;
                  zO.onCssomSheetMutation(hO);
                  const {
                    id: VO,
                    styleId: tO
                  } = PE(hO, kO, zO.styleMirror);
                  if (VO && -1 !== VO || tO && -1 !== tO) {
                    const OO = CE(yO.parentRule);
                    dO.queueMutation(hO, (() => EO({
                      id: VO,
                      styleId: tO,
                      remove: {
                        property: HO
                      },
                      index: OO
                    })))
                  }
                  return QO
                }), "host")
              }), uE((() => {
                nO.CSSStyleDeclaration.prototype.setProperty = BO, nO.CSSStyleDeclaration.prototype.removeProperty = HO
              }))
            }(OO, {
              win: EO,
              mutationQueue: yO
            }))), OO.collectFonts && hO("font", (() => function(OO) {
              let {
                fontCb: yO,
                doc: EO
              } = OO;
              const kO = EO.defaultView;
              if (!kO) return () => {};
              const LO = [],
                zO = new WeakMap,
                nO = kO.FontFace;
              kO.FontFace = function(OO, yO, EO) {
                const kO = new nO(OO, yO, EO);
                return zO.set(kO, {
                  family: OO,
                  buffer: "string" != typeof yO,
                  descriptors: EO,
                  fontSource: "string" == typeof yO ? yO : JSON.stringify(Array.from(new Uint8Array(yO)))
                }), kO
              };
              const dO = vO(EO.fonts, "add", (function(OO) {
                return function(EO) {
                  return setTimeout(uE((() => {
                    const OO = zO.get(EO);
                    OO && (yO(OO), zO.delete(EO))
                  })), 0), OO.apply(this, [EO])
                }
              }));
              return LO.push((() => {
                kO.FontFace = nO
              })), LO.push(dO), uE((() => {
                LO.forEach((OO => OO()))
              }))
            }(OO)))
          }
          hO("selection", (() => function(OO) {
            const {
              doc: yO,
              mirror: EO,
              blockClass: kO,
              blockSelector: LO,
              selectionCb: zO
            } = OO;
            let nO = !0;
            const dO = uE((() => {
              const OO = yO.getSelection();
              if (!OO || nO && (null == OO ? void 0 : OO.isCollapsed)) return;
              nO = OO.isCollapsed || !1;
              const dO = [],
                BO = OO.rangeCount || 0;
              for (let yO = 0; BO > yO; yO++) {
                const {
                  startContainer: zO,
                  startOffset: nO,
                  endContainer: BO,
                  endOffset: HO
                } = OO.getRangeAt(yO);
                UE(zO, kO, LO, !0) || UE(BO, kO, LO, !0) || dO.push({
                  start: EO.getId(zO),
                  startOffset: nO,
                  end: EO.getId(BO),
                  endOffset: HO
                })
              }
              zO({
                zV: dO
              })
            }));
            return dO(), zE("selectionchange", dO)
          }(OO))), hO("customElement", (() => function(OO) {
            let {
              doc: yO,
              customElementCb: EO
            } = OO;
            const kO = yO.defaultView;
            return kO && kO.customElements ? vO(kO.customElements, "define", (function(OO) {
              return function(yO, kO, LO) {
                try {
                  EO({
                    define: {
                      name: yO
                    }
                  })
                } catch (OO) {
                  console.warn(`Custom element callback failed for ${yO}`)
                }
                return OO.apply(this, [yO, kO, LO])
              }
            })) : () => {}
          }(OO)));
          for (const yO of OO.plugins) hO(`plugin:${yO.name}`, (() => yO.observer(yO.callback, EO, yO.options)))
        } catch (OO) {
          try {
            dO()
          } catch (OO) {}
          throw OO
        }
        return dO
      }

      function eE(OO) {
        return void 0 !== window[OO]
      }

      function SE(OO) {
        return Boolean(void 0 !== window[OO] && window[OO].prototype && "insertRule" in window[OO].prototype && "deleteRule" in window[OO].prototype)
      }
      var ME = class {
          constructor(OO) {
            Ly(this, "generateIdFn", void 0), Ly(this, "iframeRemoteIdToLocalIdMap", new WeakMap), Ly(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = OO
          }
          getId(OO, yO, EO, kO) {
            if (0 > yO) return yO;
            const LO = EO || this.getRemoteIdToLocalIdMap(OO),
              zO = kO || this.getLocalIdToRemoteIdMap(OO);
            let nO = LO.get(yO);
            return void 0 === nO && (nO = this.generateIdFn(), LO.set(yO, nO), zO.set(nO, yO)), nO
          }
          getIds(OO, yO) {
            const EO = this.getRemoteIdToLocalIdMap(OO),
              kO = this.getLocalIdToRemoteIdMap(OO);
            return yO.map((yO => this.getId(OO, yO, EO, kO)))
          }
          getRemoteId(OO, yO, EO) {
            var kO;
            return "number" != typeof yO || 0 > yO ? yO : null !== (kO = (EO || this.getLocalIdToRemoteIdMap(OO)).get(yO)) && void 0 !== kO ? kO : -1
          }
          getRemoteIds(OO, yO) {
            const EO = this.getLocalIdToRemoteIdMap(OO);
            return yO.map((yO => this.getRemoteId(OO, yO, EO)))
          }
          reset(OO) {
            if (!OO) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(OO), this.iframeLocalIdToRemoteIdMap.delete(OO)
          }
          getRemoteIdToLocalIdMap(OO) {
            let yO = this.iframeRemoteIdToLocalIdMap.get(OO);
            return yO || (yO = new Map, this.iframeRemoteIdToLocalIdMap.set(OO, yO)), yO
          }
          getLocalIdToRemoteIdMap(OO) {
            let yO = this.iframeLocalIdToRemoteIdMap.get(OO);
            return yO || (yO = new Map, this.iframeLocalIdToRemoteIdMap.set(OO, yO)), yO
          }
        },
        Ok = class {
          constructor(OO) {
            Ly(this, "iframes", new WeakMap), Ly(this, "crossOriginIframeMap", new WeakMap), Ly(this, "crossOriginIframeMirror", new ME(Ty)), Ly(this, "crossOriginIframeStyleMirror", void 0), Ly(this, "crossOriginIframeRootIdMap", new WeakMap), Ly(this, "mirror", void 0), Ly(this, "mutationCb", void 0), Ly(this, "wrappedEmit", void 0), Ly(this, "loadListener", void 0), Ly(this, "pageHideListener", void 0), Ly(this, "stylesheetManager", void 0), Ly(this, "recordCrossOriginIframes", void 0), Ly(this, "messageHandler", void 0), Ly(this, "nestedIframeListeners", new Map), Ly(this, "attachedWindows", new WeakMap), Ly(this, "attachedDocuments", new WeakMap), Ly(this, "attachedIframes", new Map), Ly(this, "loadListenerDisposers", new WeakMap), Ly(this, "iframeElementsById", new Map), Ly(this, "pageHideHandlers", new WeakMap), this.mutationCb = OO.mutationCb, this.wrappedEmit = OO.wrappedEmit, this.stylesheetManager = OO.stylesheetManager, this.recordCrossOriginIframes = OO.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new ME(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = OO.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(OO) {
            this.iframes.set(OO, !0), OO.contentWindow && this.crossOriginIframeMap.set(OO.contentWindow, OO)
          }
          registerLoadListenerDisposer(OO, yO) {
            let EO = this.loadListenerDisposers.get(OO);
            EO || (EO = new Set, this.loadListenerDisposers.set(OO, EO)), EO.add(yO);
            const kO = this.mirror.getId(OO); - 1 !== kO && this.iframeElementsById.set(kO, OO)
          }
          getIframeElementById(OO) {
            var yO, EO, kO;
            return null !== (yO = null !== (EO = null === (kO = this.attachedIframes.get(OO)) || void 0 === kO ? void 0 : kO.element) && void 0 !== EO ? EO : this.iframeElementsById.get(OO)) && void 0 !== yO ? yO : null
          }
          forgetIframeId(OO) {
            this.attachedIframes.delete(OO), this.iframeElementsById.delete(OO)
          }
          disposeLoadListeners(OO) {
            const yO = this.loadListenerDisposers.get(OO);
            yO && (yO.forEach((OO => dE(OO))), this.loadListenerDisposers.delete(OO))
          }
          removePageHideListener(OO) {
            const yO = this.pageHideHandlers.get(OO);
            yO && (yO.forEach((OO => {
              let {
                win: yO,
                handler: EO
              } = OO;
              nE(yO, "pagehide", EO)
            })), this.pageHideHandlers.delete(OO))
          }
          addLoadListener(OO) {
            this.loadListener = OO
          }
          addPageHideListener(OO) {
            this.pageHideListener = OO
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(OO, yO) {
            const EO = this.mirror.getId(OO);
            return this.attachedIframes.set(EO, {
              element: OO,
              content: yO
            }), EO
          }
          attachIframe(OO, yO) {
            var EO;
            const kO = this.trackIframeContent(OO, yO);
            if (OO.contentDocument) {
              let yO = this.attachedDocuments.get(OO);
              yO || (yO = new Set, this.attachedDocuments.set(OO, yO)), yO.add(OO.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: kO,
                nextId: null,
                node: yO
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const LO = OO.contentWindow;
            if (this.recordCrossOriginIframes && LO && !this.nestedIframeListeners.has(LO)) {
              const yO = this.handleMessage.bind(this);
              dE((() => {
                LO.addEventListener("message", yO), this.nestedIframeListeners.set(LO, yO);
                let EO = this.attachedWindows.get(OO);
                EO || (EO = new Set, this.attachedWindows.set(OO, EO)), EO.add(LO)
              }))
            }
            dE((() => {
              const yO = OO.contentWindow;
              if (!yO) return;
              let EO = this.pageHideHandlers.get(OO);
              if (EO)
                for (const OO of EO)
                  if (OO.win === yO) return;
              const kO = () => {
                var yO;
                null === (yO = this.pageHideListener) || void 0 === yO || yO.call(this, OO), OO.contentDocument && this.mirror.removeNodeFromMap(OO.contentDocument)
              };
              yO.addEventListener("pagehide", kO), EO || (EO = new Set, this.pageHideHandlers.set(OO, EO)), EO.add({
                win: yO,
                handler: kO
              })
            })), null === (EO = this.loadListener) || void 0 === EO || EO.call(this, OO), OO.contentDocument && OO.contentDocument.adoptedStyleSheets && OO.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(OO.contentDocument.adoptedStyleSheets, this.mirror.getId(OO.contentDocument))
          }
          handleMessage(OO) {
            const yO = OO;
            if ("rrweb" !== yO.data.type || yO.origin !== yO.data.origin) return;
            if (!OO.source) return;
            const EO = this.crossOriginIframeMap.get(OO.source);
            if (!EO) return;
            const kO = this.transformCrossOriginEvent(EO, yO.data.event);
            kO && this.wrappedEmit(kO, yO.data.isCheckout)
          }
          transformCrossOriginEvent(OO, yO) {
            switch (yO.type) {
              case dO.FullSnapshot: {
                this.crossOriginIframeMirror.reset(OO), this.crossOriginIframeStyleMirror.reset(OO), this.replaceIdOnNode(yO.data.node, OO);
                const EO = yO.data.node.id;
                return this.crossOriginIframeRootIdMap.set(OO, EO), this.patchRootIdOnNode(yO.data.node, EO), this.trackIframeContent(OO, yO.data.node), {
                  timestamp: yO.timestamp,
                  type: dO.IncrementalSnapshot,
                  data: {
                    source: BO.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(OO),
                      nextId: null,
                      node: yO.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case dO.Meta:
              case dO.Load:
              case dO.DomContentLoaded:
                return !1;
              case dO.Plugin:
                return yO;
              case dO.Custom:
                return this.replaceIds(yO.data.payload, OO, ["id", "parentId", "previousId", "nextId"]), yO;
              case dO.IncrementalSnapshot:
                switch (yO.data.source) {
                  case BO.Mutation:
                    return yO.data.adds.forEach((yO => {
                      this.replaceIds(yO, OO, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(yO.node, OO);
                      const EO = this.crossOriginIframeRootIdMap.get(OO);
                      EO && this.patchRootIdOnNode(yO.node, EO)
                    })), yO.data.removes.forEach((yO => {
                      this.replaceIds(yO, OO, ["parentId", "id"])
                    })), yO.data.attributes.forEach((yO => {
                      this.replaceIds(yO, OO, ["id"])
                    })), yO.data.texts.forEach((yO => {
                      this.replaceIds(yO, OO, ["id"])
                    })), yO;
                  case BO.Drag:
                  case BO.TouchMove:
                  case BO.MouseMove:
                    return yO.data.positions.forEach((yO => {
                      this.replaceIds(yO, OO, ["id"])
                    })), yO;
                  case BO.ViewportResize:
                    return !1;
                  case BO.MediaInteraction:
                  case BO.MouseInteraction:
                  case BO.Scroll:
                  case BO.CanvasMutation:
                  case BO.Input:
                    return this.replaceIds(yO.data, OO, ["id"]), yO;
                  case BO.StyleSheetRule:
                  case BO.StyleDeclaration:
                    return this.replaceIds(yO.data, OO, ["id"]), this.replaceStyleIds(yO.data, OO, ["styleId"]), yO;
                  case BO.Font:
                    return yO;
                  case BO.Selection:
                    return yO.data.zV.forEach((yO => {
                      this.replaceIds(yO, OO, ["start", "end"])
                    })), yO;
                  case BO.AdoptedStyleSheet:
                    var EO;
                    return this.replaceIds(yO.data, OO, ["id"]), this.replaceStyleIds(yO.data, OO, ["styleIds"]), null === (EO = yO.data.styles) || void 0 === EO || EO.forEach((yO => {
                      this.replaceStyleIds(yO, OO, ["styleId"])
                    })), yO
                }
            }
            return !1
          }
          replace(OO, yO, EO, kO) {
            for (const LO of kO)(Array.isArray(yO[LO]) || "number" == typeof yO[LO]) && (yO[LO] = Array.isArray(yO[LO]) ? OO.getIds(EO, yO[LO]) : OO.getId(EO, yO[LO]));
            return yO
          }
          replaceIds(OO, yO, EO) {
            return this.replace(this.crossOriginIframeMirror, OO, yO, EO)
          }
          replaceStyleIds(OO, yO, EO) {
            return this.replace(this.crossOriginIframeStyleMirror, OO, yO, EO)
          }
          replaceIdOnNode(OO, yO) {
            this.replaceIds(OO, yO, ["id", "rootId"]), "childNodes" in OO && OO.childNodes.forEach((OO => {
              this.replaceIdOnNode(OO, yO)
            }))
          }
          patchRootIdOnNode(OO, yO) {
            OO.type === tO.Document || OO.rootId || (OO.rootId = yO), "childNodes" in OO && OO.childNodes.forEach((OO => {
              this.patchRootIdOnNode(OO, yO)
            }))
          }
          removeIframeById(OO) {
            const yO = this.attachedIframes.get(OO),
              EO = (null == yO ? void 0 : yO.element) || this.iframeElementsById.get(OO) || this.mirror.mN(OO);
            if (this.iframeElementsById.delete(OO), EO) {
              const OO = EO.contentWindow,
                yO = this.attachedWindows.get(EO);
              yO && (yO.forEach((OO => {
                const yO = this.nestedIframeListeners.get(OO);
                yO && (nE(OO, "message", yO), this.nestedIframeListeners.delete(OO)), this.crossOriginIframeMap.delete(OO)
              })), this.attachedWindows.delete(EO)), OO && this.nestedIframeListeners.has(OO) && (nE(OO, "message", this.nestedIframeListeners.get(OO)), this.nestedIframeListeners.delete(OO)), OO && this.crossOriginIframeMap.delete(OO), this.iframes.delete(EO), this.disposeLoadListeners(EO), this.removePageHideListener(EO);
              const kO = this.attachedDocuments.get(EO);
              kO && (kO.forEach((OO => {
                dE((() => this.mirror.removeNodeFromMap(OO)))
              })), dE((() => YE(EO, kO))), this.attachedDocuments.delete(EO))
            }
            yO && this.attachedIframes.delete(OO)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const OO = [];
            this.attachedIframes.forEach(((yO, EO) => {
              this.mirror.has(EO) || OO.push(EO)
            })), OO.forEach((OO => this.removeIframeById(OO)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((OO, yO) => {
              let {
                content: EO
              } = OO;
              this.mirror.has(yO) ? this.mutationCb({
                adds: [{
                  parentId: yO,
                  nextId: null,
                  node: EO
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(yO)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && nE(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((OO, yO) => {
              nE(yO, "message", OO)
            })), this.nestedIframeListeners.clear();
            const OO = new Set;
            this.iframeElementsById.forEach((yO => OO.add(yO))), this.attachedIframes.forEach((yO => {
              let {
                element: EO
              } = yO;
              return OO.add(EO)
            })), OO.forEach((OO => {
              this.disposeLoadListeners(OO), this.removePageHideListener(OO)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        yk = class {
          constructor(OO) {
            Ly(this, "shadowDoms", new WeakSet), Ly(this, "mutationCb", void 0), Ly(this, "scrollCb", void 0), Ly(this, "bypassOptions", void 0), Ly(this, "mirror", void 0), Ly(this, "restoreHandlers", []), this.mutationCb = OO.mutationCb, this.scrollCb = OO.scrollCb, this.bypassOptions = OO.bypassOptions, this.mirror = OO.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(OO, yO) {
            var EO, LO;
            if (!dy(OO)) return;
            if (this.shadowDoms.has(OO)) return;
            this.shadowDoms.add(OO);
            const zO = null !== (EO = null === (LO = JO.host(OO)) || void 0 === LO ? void 0 : LO.ownerDocument) && void 0 !== EO ? EO : yO,
              {
                observer: nO,
                buffer: dO
              } = NE(kO(kO({}, this.bypassOptions), {}, {
                doc: zO,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), OO);
            this.restoreHandlers.push({
              doc: zO,
              handler() {
                nO.disconnect(), dO.destroy(), dO.releaseCanvasManager();
                const OO = qE.indexOf(dO); - 1 !== OO && qE.splice(OO, 1)
              }
            }), this.restoreHandlers.push({
              doc: zO,
              handler: IE(kO(kO({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: OO,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              OO.adoptedStyleSheets && OO.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(OO.adoptedStyleSheets, this.mirror.getId(JO.host(OO))), this.restoreHandlers.push({
                doc: zO,
                handler: rE({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, OO)
              })
            }), 0)
          }
          observeAttachShadow(OO) {
            dE((() => {
              const yO = OO.contentWindow,
                EO = OO.contentDocument;
              yO && EO && this.patchAttachShadow(yO.Element, EO)
            }))
          }
          patchAttachShadow(OO, yO) {
            const EO = this;
            this.restoreHandlers.push({
              doc: yO,
              handler: vO(OO.prototype, "attachShadow", (function(OO) {
                return function(kO) {
                  const LO = OO.call(this, kO),
                    zO = JO.shadowRoot(this);
                  return zO && JE(this) && EO.addShadowRoot(zO, yO), LO
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((OO => {
              let {
                handler: yO
              } = OO;
              try {
                yO()
              } catch (yO) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(OO) {
            const yO = [];
            for (const EO of this.restoreHandlers)
              if (EO.doc === OO) try {
                EO.handler()
              } catch (OO) {} else yO.push(EO);
            this.restoreHandlers = yO
          }
        },
        Ek = "skip-frame";

      function kk(OO) {
        if ("object" != typeof OO || null === OO) return !1;
        const {
          x: yO,
          y: EO,
          width: kO,
          height: LO
        } = OO;
        return Number.isFinite(yO) && Number.isFinite(EO) && Number.isFinite(kO) && Number.isFinite(LO) && kO >= 0 && LO >= 0
      }
      for (var Lk = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", zk = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), nk = 0; 64 > nk; nk++) zk[Lk.charCodeAt(nk)] = nk;
      var dk = function(OO) {
          var yO, EO = new Uint8Array(OO),
            kO = EO.length,
            LO = "";
          for (yO = 0; kO > yO; yO += 3) LO += Lk[EO[yO] >> 2], LO += Lk[(3 & EO[yO]) << 4 | EO[yO + 1] >> 4], LO += Lk[(15 & EO[yO + 1]) << 2 | EO[yO + 2] >> 6], LO += Lk[63 & EO[yO + 2]];
          return kO % 3 == 2 ? LO = LO.substring(0, LO.length - 1) + "=" : kO % 3 == 1 && (LO = LO.substring(0, LO.length - 2) + "=="), LO
        },
        Bk = !1,
        Hk = new Map,
        Qk = (OO, yO, EO) => {
          if (!OO || !tk(OO, yO) && "object" != typeof OO) return;
          const kO = function(OO, yO) {
            let EO = Hk.get(OO);
            return EO || (EO = new Map, Hk.set(OO, EO)), EO.has(yO) || EO.set(yO, []), EO.get(yO)
          }(EO, OO.constructor.name);
          let LO = kO.indexOf(OO);
          return -1 === LO && (LO = kO.length, kO.push(OO)), LO
        };

      function hk(OO, yO, EO, kO) {
        if (OO instanceof Array) return OO.map((OO => hk(OO, yO, EO, kO)));
        if (null === OO) return OO;
        if (OO instanceof Float32Array || OO instanceof Float64Array || OO instanceof Int32Array || OO instanceof Uint32Array || OO instanceof Uint8Array || OO instanceof Uint16Array || OO instanceof Int16Array || OO instanceof Int8Array || OO instanceof Uint8ClampedArray) return {
          rr_type: OO.constructor.name,
          args: [Object.values(OO)]
        };
        if (OO instanceof ArrayBuffer) return {
          rr_type: OO.constructor.name,
          base64: dk(OO)
        };
        if (OO instanceof DataView) return {
          rr_type: OO.constructor.name,
          args: [hk(OO.buffer, yO, EO, kO), OO.byteOffset, OO.byteLength]
        };
        if (OO instanceof HTMLImageElement) {
          const yO = OO.constructor.name,
            {
              src: EO
            } = OO;
          return {
            rr_type: yO,
            src: EO
          }
        }
        if (OO instanceof HTMLCanvasElement) {
          const yO = "HTMLImageElement";
          let EO;
          try {
            EO = OO.toDataURL(kO.type, kO.quality)
          } catch (OO) {
            throw function(OO) {
              "SecurityError" === (null == OO ? void 0 : OO.name) ? Bk || (Bk = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", OO)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", OO)
            }(OO), OO
          }
          return {
            rr_type: yO,
            src: EO
          }
        }
        return OO instanceof ImageData ? {
          rr_type: OO.constructor.name,
          args: [hk(OO.data, yO, EO, kO), OO.width, OO.height]
        } : tk(OO, yO) || "object" == typeof OO ? {
          rr_type: OO.constructor.name,
          index: Qk(OO, yO, EO)
        } : OO
      }
      var Vk = (OO, yO, EO, kO) => OO.map((OO => hk(OO, yO, EO, kO))),
        tk = (OO, yO) => {
          const EO = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((OO => "function" == typeof yO[OO]));
          return Boolean(EO.find((EO => OO instanceof yO[EO])))
        },
        gk = ["webgl", "webgl2"];

      function wk(OO) {
        return "nodeType" in OO
      }

      function bk(OO, yO, EO, LO) {
        const zO = [];
        try {
          if (LO) {
            const LO = function(OO, yO, EO) {
              const LO = OO.GPUCanvasContext;
              if ((null == LO ? void 0 : LO.prototype) && "function" == typeof LO.prototype.configure) return vO(LO.prototype, "configure", (function(LO) {
                return function(zO) {
                  const nO = function(OO) {
                    const {
                      canvas: yO
                    } = OO;
                    return yO && "object" == typeof yO ? yO : null
                  }(this);
                  if (!nO || wk(nO) && UE(nO, yO, EO, !0)) return LO.call(this, zO);
                  wk(nO) && !("__context" in nO) && (nO.__context = "webgpu");
                  const dO = function(OO) {
                    const yO = OO.GPUTextureUsage;
                    return yO ? yO.COPY_SRC | yO.RENDER_ATTACHMENT : null
                  }(OO);
                  return LO.call(this, null !== dO && zO ? kO(kO({}, zO), {}, {
                    usage: "number" == typeof zO.usage ? zO.usage | dO : dO
                  }) : zO)
                }
              }))
            }(OO, yO, EO);
            LO && zO.push(LO)
          }
          const nO = vO(OO.HTMLCanvasElement.prototype, "getContext", (function(OO) {
            return function(kO) {
              const zO = function(OO) {
                return "experimental-webgl" === OO ? "webgl" : OO
              }(kO);
              for (var nO = arguments.length, dO = new Array(nO > 1 ? nO - 1 : 0), BO = 1; BO < nO; BO++) dO[BO - 1] = arguments[BO];
              if (!UE(this, yO, EO, !0) && ("__context" in this || (this.__context = zO), LO && gk.includes(zO)))
                if (dO[0] && "object" == typeof dO[0]) {
                  const OO = dO[0];
                  OO.preserveDrawingBuffer || (OO.preserveDrawingBuffer = !0)
                } else dO.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return OO.apply(this, [kO, ...dO])
            }
          }));
          zO.push(nO)
        } catch (OO) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          zO.forEach((OO => OO()))
        }
      }

      function Dk(OO, yO, EO, kO, LO, zO, nO) {
        const dO = [],
          BO = Object.getOwnPropertyNames(OO);
        for (const HO of BO)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(HO)) try {
            if ("function" != typeof OO[HO]) continue;
            const BO = vO(OO, HO, (function(OO) {
              return function() {
                for (var dO = arguments.length, BO = new Array(dO), QO = 0; QO < dO; QO++) BO[QO] = arguments[QO];
                const hO = OO.apply(this, BO);
                if (Qk(hO, zO, this), this.canvas && "tagName" in this.canvas && !UE(this.canvas, kO, LO, !0)) {
                  let kO;
                  try {
                    kO = Vk(BO, zO, this, nO)
                  } catch (OO) {}
                  kO && EO(this.canvas, {
                    type: yO,
                    property: HO,
                    args: kO
                  })
                }
                return hO
              }
            }));
            dO.push(BO)
          } catch (zO) {
            const nO = VE(OO, HO, {
              set(OO) {
                this.canvas && "tagName" in this.canvas && !UE(this.canvas, kO, LO, !0) && EO(this.canvas, {
                  type: yO,
                  property: HO,
                  args: [OO],
                  setter: !0
                })
              }
            });
            dO.push(nO)
          }
        return dO
      }
      var Uk = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        Rk = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Uk], {
          type: "text/javascript;charset=utf-8"
        });

      function Kk(OO) {
        let yO;
        try {
          if (yO = Rk && (self.URL || self.webkitURL).createObjectURL(Rk), !yO) throw "";
          const EO = new Worker(yO, {
            name: null == OO ? void 0 : OO.name
          });
          return EO.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(yO)
          })), EO
        } catch (yO) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Uk), {
            name: null == OO ? void 0 : OO.name
          })
        }
      }
      var ck = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function Fk(OO) {
        for (var yO = arguments.length, EO = new Array(yO > 1 ? yO - 1 : 0), kO = 1; kO < yO; kO++) EO[kO - 1] = arguments[kO];
        console.warn(`[replay] canvas capture: ${OO}`, ...EO)
      }
      var fk, Gk, Zk, vk = class {
          onFullSnapshot() {
            var OO;
            null === (OO = this.resetFrameDedup) || void 0 === OO || OO.call(this)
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
          constructor(OO) {
            Ly(this, "pendingCanvasMutations", new Map), Ly(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), Ly(this, "mirror", void 0), Ly(this, "mutationCb", void 0), Ly(this, "resetObservers", void 0), Ly(this, "frozen", !1), Ly(this, "locked", !1), Ly(this, "rafIdTimestamp", null), Ly(this, "rafIdFlush", null), Ly(this, "refCount", 0), Ly(this, "torndown", !1), Ly(this, "resetFrameDedup", null), Ly(this, "processMutation", ((OO, yO) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(OO) || this.pendingCanvasMutations.set(OO, []), this.pendingCanvasMutations.get(OO).push(yO)
            }));
            const {
              sampling: yO = "all",
              win: EO,
              blockClass: kO,
              blockSelector: LO,
              recordCanvas: zO,
              dataURLOptions: nO,
              resolutionScale: dO,
              canvasMasking: BO
            } = OO;
            this.mutationCb = OO.mutationCb, this.mirror = OO.mirror, zO && "all" === yO && this.initCanvasMutationObserver(EO, kO, LO, nO), zO && "number" == typeof yO && this.initCanvasFPSObserver(yO, EO, kO, LO, {
              dataURLOptions: nO,
              resolutionScale: dO,
              canvasMasking: BO
            })
          }
          initCanvasFPSObserver(OO, yO, EO, kO, LO) {
            var nO = this;
            if (!("OffscreenCanvas" in yO)) return void Fk("disabled because this browser does not support OffscreenCanvas");
            const dO = "number" == typeof LO.resolutionScale && Number.isFinite(LO.resolutionScale) ? Math.min(1, Math.max(.1, LO.resolutionScale)) : 1,
              BO = bk(yO, EO, kO, !0),
              HO = new Map;
            let QO;
            try {
              QO = new Kk
            } catch (OO) {
              return Fk(`disabled because the encode worker did not start. ${ck}`, OO), void BO()
            }
            let VO = !1;
            QO.onerror = OO => {
              var yO;
              VO = !0, Fk(`stopped because the encode worker failed. ${ck}`, OO), cancelAnimationFrame(bO), null === (yO = QO.terminate) || void 0 === yO || yO.call(QO), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              QO.postMessage({
                resetFrameDedup: !0
              })
            }, QO.onmessage = OO => {
              const {
                id: yO
              } = OO.data;
              if (HO.set(yO, !1), !("base64" in OO.data)) return;
              const {
                base64: EO,
                type: kO,
                displayWidth: LO,
                displayHeight: zO
              } = OO.data;
              this.mutationCb({
                id: yO,
                type: hO["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, LO, zO]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: EO
                      }],
                      type: kO
                    }]
                  }, 0, 0, LO, zO]
                }],
                displayWidth: LO,
                displayHeight: zO
              })
            };
            let tO = !1,
              gO = !1;
            const wO = 1e3 / OO;
            let bO, DO = 0;
            const UO = OO => {
              var BO;
              VO || (DO && wO > OO - DO || (DO = OO, (() => {
                const OO = [],
                  LO = yO => {
                    try {
                      yO.querySelectorAll("canvas").forEach((yO => {
                        UE(yO, EO, kO, !0) || OO.push(yO)
                      })), yO.querySelectorAll("*").forEach((OO => {
                        OO.shadowRoot && LO(OO.shadowRoot)
                      }))
                    } catch (OO) {}
                  };
                return LO(yO.document), OO
              })().forEach((BO = zO((function*(OO) {
                const yO = nO.mirror.getId(OO);
                if (-1 !== yO && !HO.get(yO) && 0 !== OO.width && 0 !== OO.height) {
                  HO.set(yO, !0);
                  try {
                    if (["webgl", "webgl2"].includes(OO.__context)) {
                      var EO, kO;
                      const LO = OO.getContext(OO.__context);
                      if (null == LO || null === (EO = LO.isContextLost) || void 0 === EO ? void 0 : EO.call(LO)) return void HO.set(yO, !1);
                      !1 === (null == LO || null === (kO = LO.getContextAttributes()) || void 0 === kO ? void 0 : kO.preserveDrawingBuffer) && LO.clear(LO.COLOR_BUFFER_BIT)
                    }
                    const zO = OO.clientWidth || OO.width,
                      nO = OO.clientHeight || OO.height,
                      BO = Math.max(1, Math.round(zO * dO)),
                      hO = Math.max(1, Math.round(nO * dO)),
                      VO = function(OO, yO, EO, kO, LO, zO) {
                        if (!OO || "function" != typeof OO.regionsFn) return;
                        let nO;
                        try {
                          nO = OO.regionsFn(yO)
                        } catch (OO) {
                          return Ek
                        }
                        if (void 0 === nO) return;
                        if (!Array.isArray(nO) || !nO.every(kk)) return Ek;
                        const dO = EO / LO,
                          BO = kO / zO;
                        return nO.filter((OO => OO.width > 0 && OO.height > 0)).map((OO => {
                          const yO = Math.floor(OO.x * dO),
                            EO = Math.floor(OO.y * BO);
                          return {
                            x: yO,
                            y: EO,
                            width: Math.ceil((OO.x + OO.width) * dO) - yO,
                            height: Math.ceil((OO.y + OO.height) * BO) - EO
                          }
                        }))
                      }(LO.canvasMasking, OO, BO, hO, zO, nO);
                    if ("skip-frame" === VO) return tO || (tO = !0, Fk("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void HO.set(yO, !1);
                    const gO = yield createImageBitmap(OO, 1 > dO ? {
                      resizeWidth: BO,
                      resizeHeight: hO,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: BO,
                      resizeHeight: hO
                    });
                    QO.postMessage({
                      id: yO,
                      bitmap: gO,
                      width: BO,
                      height: hO,
                      displayWidth: zO,
                      displayHeight: nO,
                      dataURLOptions: LO.dataURLOptions,
                      maskRegions: VO
                    }, [gO])
                  } catch (OO) {
                    gO || (gO = !0, Fk("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", OO)), HO.set(yO, !1)
                  }
                }
              })), function(OO) {
                return BO.apply(this, arguments)
              }))), bO = requestAnimationFrame(UO))
            };
            bO = requestAnimationFrame(UO), this.resetObservers = () => {
              var OO;
              BO(), cancelAnimationFrame(bO), null === (OO = QO.terminate) || void 0 === OO || OO.call(QO), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(OO, yO, EO, kO) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const LO = bk(OO, yO, EO, !1),
              zO = function(OO, yO, EO, kO, LO) {
                const zO = [],
                  nO = Object.getOwnPropertyNames(yO.CanvasRenderingContext2D.prototype);
                for (const dO of nO) try {
                  if ("function" != typeof yO.CanvasRenderingContext2D.prototype[dO]) continue;
                  const nO = vO(yO.CanvasRenderingContext2D.prototype, dO, (function(zO) {
                    return function() {
                      for (var nO = arguments.length, BO = new Array(nO), HO = 0; HO < nO; HO++) BO[HO] = arguments[HO];
                      return UE(this.canvas, EO, kO, !0) || setTimeout((() => {
                        let EO;
                        try {
                          EO = Vk(BO, yO, this, LO)
                        } catch (OO) {
                          return
                        }
                        OO(this.canvas, {
                          type: hO["2D"],
                          property: dO,
                          args: EO
                        })
                      }), 0), zO.apply(this, BO)
                    }
                  }));
                  zO.push(nO)
                } catch (LO) {
                  const nO = VE(yO.CanvasRenderingContext2D.prototype, dO, {
                    set(yO) {
                      UE(this.canvas, EO, kO, !0) || OO(this.canvas, {
                        type: hO["2D"],
                        property: dO,
                        args: [yO],
                        setter: !0
                      })
                    }
                  });
                  zO.push(nO)
                }
                return () => {
                  zO.forEach((OO => OO()))
                }
              }(this.processMutation.bind(this), OO, yO, EO, kO),
              nO = function(OO, yO, EO, kO, LO) {
                const zO = [];
                return void 0 !== yO.WebGLRenderingContext && zO.push(...Dk(yO.WebGLRenderingContext.prototype, hO.WebGL, OO, EO, kO, yO, LO)), void 0 !== yO.WebGL2RenderingContext && zO.push(...Dk(yO.WebGL2RenderingContext.prototype, hO.WebGL2, OO, EO, kO, yO, LO)), () => {
                  zO.forEach((OO => OO()))
                }
              }(this.processMutation.bind(this), OO, yO, EO, kO);
            this.resetObservers = () => {
              LO(), zO(), nO()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const OO = yO => {
              this.rafStamps.latestId = yO, this.rafIdTimestamp = requestAnimationFrame(OO)
            };
            this.rafIdTimestamp = requestAnimationFrame(OO)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((OO, yO) => {
              const EO = this.mirror.getId(yO);
              this.flushPendingCanvasMutationFor(yO, EO)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(OO, yO) {
            if (this.frozen || this.locked) return;
            const EO = this.pendingCanvasMutations.get(OO);
            if (!EO || -1 === yO) return;
            const kO = EO.map((OO => function(OO, yO) {
                if (null == OO) return {};
                var EO, kO, LO = function(OO, yO) {
                  if (null == OO) return {};
                  var EO = {};
                  for (var kO in OO)
                    if ({}.hasOwnProperty.call(OO, kO)) {
                      if (yO.includes(kO)) continue;
                      EO[kO] = OO[kO]
                    } return EO
                }(OO, yO);
                if (Object.getOwnPropertySymbols) {
                  var zO = Object.getOwnPropertySymbols(OO);
                  for (kO = 0; zO.length > kO; kO++) yO.includes(EO = zO[kO]) || {}.propertyIsEnumerable.call(OO, EO) && (LO[EO] = OO[EO])
                }
                return LO
              }(OO, nO))),
              {
                type: LO
              } = EO[0];
            this.mutationCb({
              id: yO,
              type: LO,
              commands: kO
            }), this.pendingCanvasMutations.delete(OO)
          }
        },
        Jk = class {
          constructor(OO) {
            var yO;
            Ly(this, "trackedLinkElements", new WeakSet), Ly(this, "pendingDeferredSheets", new Set), Ly(this, "mutationCb", void 0), Ly(this, "adoptedStyleSheetCb", void 0), Ly(this, "maskAllElementAttributes", void 0), Ly(this, "maskAttributeFn", void 0), Ly(this, "styleMirror", new ZE), this.mutationCb = OO.mutationCb, this.adoptedStyleSheetCb = OO.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (yO = OO.maskAllElementAttributes) && void 0 !== yO && yO, this.maskAttributeFn = OO.maskAttributeFn
          }
          attachLinkElement(OO, yO) {
            "_cssText" in yO.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: yO.id,
                attributes: yO.attributes
              }]
            }), this.trackLinkElement(OO)
          }
          beginDeferredLinkInlining(OO, yO) {
            if (-1 === yO || !OO.isConnected) return null;
            let EO = null,
              kO = null;
            try {
              kO = OO.sheet, kO && (EO = function(OO) {
                const yO = [];
                let EO = !1,
                  kO = null;
                const LO = new Map;

                function zO(OO) {
                  const LO = yO.pop();
                  if ("group" === LO.kind) {
                    if (null === OO) {
                      for (; yO.length > 0 && "group" === yO[yO.length - 1].kind;) yO.pop();
                      return void zO(null)
                    }
                    const EO = yO[yO.length - 1];
                    return EO.parts.push(OO), void(EO.index += 1)
                  }
                  if (!LO.importRule) return EO = !0, void(kO = OO);
                  nO(yO[yO.length - 1], LO.importRule, OO)
                }

                function nO(OO, yO, EO) {
                  try {
                    let LO;
                    try {
                      LO = EO || Hy(yO)
                    } catch (OO) {
                      LO = yO.cssText
                    }
                    try {
                      var kO;
                      LO && (null === (kO = yO.styleSheet) || void 0 === kO ? void 0 : kO.href) && (LO = my(LO, yO.styleSheet.href))
                    } catch (OO) {}
                    LO && OO.parts.push(LO), OO.index += 1
                  } catch (OO) {
                    zO(null)
                  }
                }

                function dO(OO) {
                  const EO = OO.rules[OO.index];
                  if ("sheet" === OO.kind && gy(EO)) {
                    const kO = LO.get(EO);
                    return null === kO ? (OO.parts.push(EO.cssText), void(OO.index += 1)) : kO ? void yO.push({
                      kind: "sheet",
                      sheet: kO.sheet,
                      rules: kO.rules,
                      sheetHref: kO.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: EO
                    }) : void nO(OO, EO, null)
                  }
                  if (function(OO, EO) {
                      try {
                        const kO = function(OO) {
                          const yO = OO;
                          if (!yO.cssRules || 0 === yO.cssRules.length) return null;
                          if (yO.media && "string" == typeof yO.media.mediaText) return `@media ${yO.media.mediaText} {`;
                          if (wy(OO)) {
                            if ("number" == typeof yO.type && 1 !== yO.type) return null;
                            const EO = yO.style ? yO.style.cssText : "";
                            return `${OO.selectorText} {${EO?" "+EO:""}`
                          }
                          if ("containerName" in yO) return "string" != typeof yO.containerQuery || yO.containerName && !by.test(yO.containerName) ? null : `@container ${yO.containerName?`${yO.containerName} `:""}${yO.containerQuery} {`;
                          if ("string" == typeof yO.conditionText) {
                            let kO = "";
                            try {
                              var EO;
                              kO = (null === (EO = OO.constructor) || void 0 === EO ? void 0 : EO.name) || ""
                            } catch (OO) {
                              return null
                            }
                            return "" === kO || "Object" === kO || "CSSSupportsRule" === kO ? `@supports ${yO.conditionText} {` : null
                          }
                          return "string" == typeof yO.name ? "keyText" in yO.cssRules[0] ? by.test(yO.name) ? `@keyframes ${yO.name} {` : null : "" === yO.name ? "@layer {" : Dy.test(yO.name) ? `@layer ${yO.name} {` : null : null
                        }(OO);
                        if (null === kO) return !1;
                        const LO = EO.sheetHref;
                        return yO.push({
                          kind: "group",
                          rules: Array.from(OO.cssRules),
                          sheetHref: LO,
                          index: 0,
                          parts: [],
                          prelude: LO ? my(kO, LO) : kO,
                          fixColons: "sheet" === EO.kind && wy(OO) && OO.selectorText.includes(":")
                        }), !0
                      } catch (OO) {
                        return !1
                      }
                    }(EO, OO)) return;
                  let kO = EO.cssText;
                  "sheet" === OO.kind && wy(EO) && EO.selectorText.includes(":") && (kO = ty(kO)), OO.parts.push(OO.sheetHref ? my(kO, OO.sheetHref) : kO), OO.index += 1
                }
                return function(OO) {
                  try {
                    const EO = OO.rules || OO.cssRules;
                    if (!EO) return !1;
                    AO(EO);
                    let kO = OO.href;
                    !kO && OO.ownerNode && (kO = OO.ownerNode.baseURI);
                    const zO = Array.from(EO);
                    return yO.push({
                        kind: "sheet",
                        sheet: OO,
                        rules: zO,
                        sheetHref: kO,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(OO, yO) {
                        const EO = [{
                          sheet: yO,
                          rules: OO,
                          index: 0
                        }];
                        for (; EO.length > 0;) {
                          const yO = EO[EO.length - 1];
                          if (yO.index >= yO.rules.length) {
                            EO.pop();
                            continue
                          }
                          const kO = yO.rules[yO.index];
                          if (yO.index += 1, !gy(kO) || LO.has(kO)) continue;
                          let zO = null;
                          try {
                            zO = kO.styleSheet
                          } catch (OO) {
                            LO.set(kO, null);
                            continue
                          }
                          if (zO && !EO.some((OO => OO.sheet === zO))) try {
                            const OO = zO.rules || zO.cssRules;
                            if (!OO) continue;
                            AO(OO);
                            let yO = zO.href;
                            !yO && zO.ownerNode && (yO = zO.ownerNode.baseURI);
                            const nO = Array.from(OO);
                            LO.set(kO, {
                              sheet: zO,
                              rules: nO,
                              sheetHref: yO
                            }), EO.push({
                              sheet: zO,
                              rules: nO,
                              index: 0
                            })
                          } catch (OO) {}
                        }
                      }(zO, OO), !0
                  } catch (OO) {
                    return !1
                  }
                }(OO) || (EO = !0), {
                  advance(OO) {
                    if (EO) return !0;
                    const LO = pO();
                    let nO = OO > 0 ? OO : 1;
                    try {
                      for (; !EO && nO > 0;) {
                        const EO = yO[yO.length - 1];
                        if (EO.index >= EO.rules.length) {
                          let yO = null;
                          try {
                            if ("group" === EO.kind) {
                              const OO = EO.prelude + EO.parts.join("") + "}";
                              yO = EO.fixColons ? ty(OO) : OO
                            } else yO = By(EO.parts.join(""))
                          } catch (OO) {}
                          zO(yO)
                        } else {
                          nO -= 1;
                          try {
                            dO(EO)
                          } catch (OO) {
                            zO(null)
                          }
                        }
                      }
                    } catch (OO) {
                      EO = !0, kO = null
                    } finally {
                      SO(pO() - LO)
                    }
                    return EO
                  },
                  text: () => EO ? kO : null,
                  remainingRules() {
                    if (EO) return 0;
                    let OO = 0;
                    for (const EO of yO) OO += EO.rules.length - EO.index;
                    return OO
                  }
                }
              }(kO))
            } catch (OO) {}
            if (!EO || !kO) return yy(), null;
            const LO = EO;
            let zO = !1;
            const nO = {
              sheet: kO,
              invalidate() {
                zO = !0
              }
            };
            this.pendingDeferredSheets.add(nO);
            let dO = !1;
            return {
              advance: EO => {
                if (dO) return !0;
                const BO = pO(),
                  HO = oO();
                let QO = !0;
                try {
                  if (zO) return dO = !0, yy(), !0;
                  if (!LO.advance(EO)) return QO = !1, !1;
                  dO = !0;
                  const nO = LO.text();
                  if (!OO.isConnected) return !0;
                  let BO = null;
                  try {
                    BO = OO.sheet
                  } catch (OO) {}
                  return BO !== kO ? (yy(), !0) : nO ? (this.emitCssTextMutation(OO, yO, nO), !0) : (yy(), !0)
                } finally {
                  QO && this.pendingDeferredSheets.delete(nO), iO(hO = pO() - BO, null != (VO = HO) ? VO : mO) || (CO.totalMs += hO, hO > CO.slowestSliceMs && (CO.slowestSliceMs = hO))
                }
                var hO, VO
              },
              remainingRules: () => LO.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(nO)
              }
            }
          }
          onCssomSheetMutation(OO) {
            if (OO && 0 !== this.pendingDeferredSheets.size)
              for (const yO of this.pendingDeferredSheets) yO.sheet === OO && (this.pendingDeferredSheets.delete(yO), yO.invalidate())
          }
          inlineDeferredLinkElement(OO, yO) {
            var EO;
            null === (EO = this.beginDeferredLinkInlining(OO, yO)) || void 0 === EO || EO.advance(1 / 0)
          }
          emitCssTextMutation(OO, yO, EO) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: yO,
                attributes: {
                  _cssText: Fy({
                    element: OO,
                    name: "_cssText",
                    value: EO,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(OO) {
            this.trackedLinkElements.has(OO) || (this.trackedLinkElements.add(OO), this.trackStylesheetInLinkElement(OO))
          }
          adoptStyleSheets(OO, yO) {
            if (0 === OO.length) return;
            const EO = {
                id: yO,
                styleIds: []
              },
              kO = [];
            for (const LO of OO) {
              let OO;
              if (this.styleMirror.has(LO)) OO = this.styleMirror.getId(LO);
              else {
                const yO = this.styleMirror.add(LO);
                OO = yO;
                const EO = pO();
                try {
                  eO((() => {
                    try {
                      const OO = LO.rules || LO.cssRules;
                      OO && AO(OO)
                    } catch (OO) {}
                    kO.push({
                      styleId: yO,
                      rules: Array.from(LO.rules || CSSRule, ((OO, yO) => ({
                        rule: Vy(OO, LO.href),
                        index: yO
                      })))
                    })
                  }))
                } finally {
                  SO(pO() - EO)
                }
              }
              EO.styleIds.push(OO)
            }
            kO.length > 0 && (EO.styles = kO), this.adoptedStyleSheetCb(EO)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), ey.forEach((OO => OO.abort())), ey.clear()
          }
          trackStylesheetInLinkElement(OO) {}
        },
        pk = class {
          constructor() {
            Ly(this, "nodeMap", new WeakMap), Ly(this, "active", !1)
          }
          inOtherBuffer(OO, yO) {
            const EO = this.nodeMap.get(OO);
            return EO && Array.from(EO).some((OO => OO !== yO))
          }
          add(OO, yO) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(OO, (this.nodeMap.get(OO) || new Set).add(yO))
          }
          destroy() {}
        },
        mk = !1;
      try {
        if (2 !== Array.from([1], (OO => 2 * OO))[0]) {
          var jk;
          const OO = document.createElement("iframe");
          document.body.appendChild(OO), Array.from = (null === (jk = OO.contentWindow) || void 0 === jk ? void 0 : jk.Array.from) || Array.from, document.body.removeChild(OO)
        }
      } catch (OO) {
        console.debug("Unable to override Array.from", OO)
      }
      var sk = new Uy,
        ik = new Set([BO.Mutation, BO.MediaInteraction, BO.StyleSheetRule, BO.CanvasMutation, BO.Font, BO.Log, BO.StyleDeclaration, BO.AdoptedStyleSheet]);

      function lk(OO) {
        const yO = window;
        if ("function" == typeof yO.requestIdleCallback) {
          const EO = yO.requestIdleCallback(OO, {
            timeout: 2e3
          });
          return {
            cancel() {
              var OO;
              return null === (OO = yO.cancelIdleCallback) || void 0 === OO ? void 0 : OO.call(yO, EO)
            }
          }
        }
        const EO = setTimeout(OO, 250);
        return {
          cancel: () => clearTimeout(EO)
        }
      }

      function Tk() {
        let OO, yO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          EO = !1,
          LO = !1;
        const {
          emit: zO,
          checkoutEveryNms: nO,
          checkoutEveryNth: HO,
          blockClass: QO = "rr-block",
          blockSelector: hO = null,
          ignoreClass: VO = "rr-ignore",
          ignoreSelector: tO = null,
          maskTextClass: gO = "rr-mask",
          maskTextSelector: wO = null,
          inlineStylesheet: bO = !0,
          inlineStylesheetBudgetRules: DO,
          maskAllInputs: UO,
          maskInputOptions: RO,
          slimDOMOptions: KO,
          maskInputFn: cO,
          maskTextFn: FO,
          maskAllElementAttributes: fO = !1,
          maskAttributeFn: GO,
          hooks: ZO,
          packFn: vO,
          sampling: pO = {},
          dataURLOptions: mO = {},
          canvasResolutionScale: jO,
          canvasMasking: oO,
          mousemoveWait: iO,
          recordDOM: lO = !0,
          recordCanvas: TO = !1,
          recordCrossOriginIframes: uO = !1,
          recordAfter: qO = ("DOMContentLoaded" === yO.recordAfter ? yO.recordAfter : "load"),
          userTriggeredOnInput: xO = !1,
          collectFonts: NO = !1,
          inlineImages: IO = !1,
          plugins: YO,
          keepIframeSrcFn: XO = () => !1,
          ignoreCSSAttributes: aO = new Set([]),
          attributeFilter: CO,
          errorHandler: WO
        } = yO;
        ! function(OO) {
          mE = OO
        }(WO);
        const AO = kO({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, mO),
          eO = !uO || window.parent === window;
        let SO = !1;
        if (!eO) try {
          window.parent.document && (SO = !1)
        } catch (yO) {
          SO = !0
        }
        if (eO && !zO) throw new Error("emit function is required");
        if (!eO && !SO) return () => {};
        void 0 !== iO && void 0 === pO.mousemove && (pO.mousemove = iO), sk.reset();
        const MO = !0 === UO ? {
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
          } : void 0 !== RO ? RO : {
            password: !0
          },
          yy = kE(void 0 !== KO && KO);
        let ky;
        ! function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in OO && !OO.NodeList.prototype.forEach && (OO.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in OO && !OO.DOMTokenList.prototype.forEach && (OO.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let Ly = 0;
        const zy = new Map;
        let ny, dy;
        const By = OO => {
          for (const yO of YO || []) yO.eventProcessor && (OO = yO.eventProcessor(OO));
          return vO && !SO && (OO = vO(OO)), OO
        };
        fk = (OO, yO) => {
          var EO;
          const kO = OO;
          if (kO.timestamp = tE(), !(null === (EO = qE[0]) || void 0 === EO ? void 0 : EO.isFrozen()) || kO.type === dO.FullSnapshot || kO.type === dO.IncrementalSnapshot && ik.has(kO.data.source) || qE.forEach((OO => OO.unfreeze())), eO) null == zO || zO(By(kO), yO);
          else if (SO) {
            const OO = {
              type: "rrweb",
              event: By(kO),
              origin: window.location.origin,
              isCheckout: yO
            };
            window.parent.postMessage(OO, "*")
          }
          if (kO.type === dO.FullSnapshot) ky = kO, Ly = 0;
          else if (kO.type === dO.IncrementalSnapshot) {
            if (kO.data.source === BO.Mutation && kO.data.isAttachIframe) return;
            Ly++, (HO && Ly >= HO || nO && kO.timestamp - ky.timestamp > nO) && Gk(!0)
          }
        };
        const Hy = OO => {
            if (OO.removes && OO.removes.length > 0) {
              const yO = OO.adds.length > 0 ? new Set(OO.adds.map((OO => OO.node.id))) : null,
                EO = new Set;
              if (OO.adds.length > 0)
                for (const kO of OO.adds) {
                  const OO = sk.mN(kO.node.id);
                  OO && "IFRAME" === OO.nodeName && EO.add(OO)
                }
              OO.removes.forEach((OO => {
                let {
                  id: kO
                } = OO;
                if (yO && yO.has(kO)) return;
                const LO = ty.getIframeElementById(kO);
                LO && EO.has(LO) ? ty.forgetIframeId(kO) : (null == ny || ny(kO), ty.removeIframeById(kO))
              })), null == dy || dy(), ty.cleanupDetachedIframes()
            }
            fk({
              type: dO.IncrementalSnapshot,
              data: kO({
                source: BO.Mutation
              }, OO)
            })
          },
          Qy = OO => fk({
            type: dO.IncrementalSnapshot,
            data: kO({
              source: BO.Scroll
            }, OO)
          }),
          hy = OO => fk({
            type: dO.IncrementalSnapshot,
            data: kO({
              source: BO.CanvasMutation
            }, OO)
          }),
          Vy = new Jk({
            mutationCb: Hy,
            adoptedStyleSheetCb: OO => fk({
              type: dO.IncrementalSnapshot,
              data: kO({
                source: BO.AdoptedStyleSheet
              }, OO)
            }),
            maskAllElementAttributes: fO,
            maskAttributeFn: GO
          }),
          ty = new Ok({
            mirror: sk,
            mutationCb: Hy,
            stylesheetManager: Vy,
            recordCrossOriginIframes: uO,
            wrappedEmit: fk
          });
        for (const kO of YO || []) kO.getMirror && kO.getMirror({
          nodeMirror: sk,
          crossOriginIframeMirror: ty.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: ty.crossOriginIframeStyleMirror
        });
        const gy = new pk,
          wy = null == oO ? void 0 : oO.configured;
        Zk = new vk({
          recordCanvas: TO,
          mutationCb: hy,
          win: window,
          blockClass: QO,
          blockSelector: hO,
          mirror: sk,
          sampling: pO.canvas,
          dataURLOptions: AO,
          resolutionScale: jO,
          canvasMasking: oO
        });
        const by = new yk({
          mutationCb: Hy,
          scrollCb: Qy,
          bypassOptions: {
            blockClass: QO,
            blockSelector: hO,
            maskTextClass: gO,
            maskTextSelector: wO,
            inlineStylesheet: bO,
            maskInputOptions: MO,
            dataURLOptions: AO,
            maskTextFn: FO,
            maskInputFn: cO,
            maskAllElementAttributes: fO,
            maskAttributeFn: GO,
            recordCanvas: TO,
            canvasMaskingConfigured: wy,
            inlineImages: IO,
            sampling: pO,
            slimDOMOptions: yy,
            iframeManager: ty,
            stylesheetManager: Vy,
            canvasManager: Zk,
            keepIframeSrcFn: XO,
            processedNodeManager: gy,
            attributeFilter: CO
          },
          mirror: sk
        });
        Gk = function() {
          let yO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (lO) {
            PO(DO);
            try {
              if (fk({
                  type: dO.Meta,
                  data: {
                    href: window.location.href,
                    width: bE(),
                    height: wE()
                  }
                }, yO), EO) return;
              null == OO || OO.cancel(), OO = void 0, Vy.reset(), by.init(), qE.forEach((OO => OO.lock()));
              let kO = null,
                LO = [];
              try {
                kO = function(OO, yO) {
                  const {
                    mirror: EO = new Uy,
                    blockClass: kO = "rr-block",
                    blockSelector: LO = null,
                    maskTextClass: zO = "rr-mask",
                    maskTextSelector: nO = null,
                    inlineStylesheet: dO = !0,
                    inlineImages: BO = !1,
                    recordCanvas: HO = !1,
                    canvasMaskingConfigured: QO,
                    maskAllInputs: hO = !1,
                    maskTextFn: VO,
                    maskInputFn: tO,
                    maskAllElementAttributes: gO = !1,
                    maskAttributeFn: wO,
                    slimDOM: bO = !1,
                    dataURLOptions: DO,
                    preserveWhiteSpace: UO,
                    onSerialize: RO,
                    onIframeLoad: KO,
                    iframeLoadTimeout: cO,
                    onIframeListenerRegistered: FO,
                    onStylesheetLoad: fO,
                    stylesheetLoadTimeout: GO,
                    keepIframeSrcFn: ZO = () => !1,
                    maxDepth: vO,
                    inlineStylesheetBudgetRules: JO
                  } = yO || {}, pO = !0 === hO ? {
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
                  } : !1 === hO ? {
                    password: !0
                  } : hO, mO = kE(bO);
                  PO(JO);
                  try {
                    return EE(OO, {
                      doc: OO,
                      mirror: EO,
                      blockClass: kO,
                      blockSelector: LO,
                      maskTextClass: zO,
                      maskTextSelector: nO,
                      skipChild: !1,
                      inlineStylesheet: dO,
                      maskInputOptions: pO,
                      maskTextFn: VO,
                      maskInputFn: tO,
                      maskAllElementAttributes: gO,
                      maskAttributeFn: wO,
                      slimDOMOptions: mO,
                      dataURLOptions: DO,
                      inlineImages: BO,
                      recordCanvas: HO,
                      canvasMaskingConfigured: QO,
                      preserveWhiteSpace: UO,
                      onSerialize: RO,
                      onIframeLoad: KO,
                      iframeLoadTimeout: cO,
                      onIframeListenerRegistered: FO,
                      onStylesheetLoad: fO,
                      stylesheetLoadTimeout: GO,
                      keepIframeSrcFn: ZO,
                      newlyAddedElement: !1,
                      maxDepth: vO
                    })
                  } finally {
                    rO()
                  }
                }(document, {
                  mirror: sk,
                  blockClass: QO,
                  blockSelector: hO,
                  maskTextClass: gO,
                  maskTextSelector: wO,
                  inlineStylesheet: bO,
                  maskAllInputs: MO,
                  inlineStylesheetBudgetRules: DO,
                  maskTextFn: FO,
                  maskInputFn: cO,
                  maskAllElementAttributes: fO,
                  maskAttributeFn: GO,
                  slimDOM: yy,
                  dataURLOptions: AO,
                  recordCanvas: TO,
                  canvasMaskingConfigured: wy,
                  inlineImages: IO,
                  onSerialize(OO) {
                    FE(OO, sk) && ty.addIframe(OO), fE(OO, sk) && Vy.trackLinkElement(OO), GE(OO) && by.addShadowRoot(JO.shadowRoot(OO), document)
                  },
                  onIframeLoad(OO, yO) {
                    ty.attachIframe(OO, yO), by.observeAttachShadow(OO)
                  },
                  onIframeListenerRegistered(OO, yO) {
                    ty.registerLoadListenerDisposer(OO, yO)
                  },
                  onStylesheetLoad(OO, yO) {
                    Vy.attachLinkElement(OO, yO)
                  },
                  keepIframeSrcFn: XO
                })
              } finally {
                LO = Oy()
              }
              if (EO) return;
              if (!kO) return console.warn("Failed to snapshot the document");
              if (fk({
                  type: dO.FullSnapshot,
                  data: {
                    node: kO,
                    initialOffset: gE(window)
                  }
                }, yO), EO) return;
              if (qE.forEach((OO => OO.unlock())), Zk.onFullSnapshot(), LO.length) {
                const yO = function(OO, yO, EO) {
                  let kO = !1,
                    LO = null,
                    zO = 0,
                    nO = null;
                  const dO = () => null !== nO || OO.length > zO,
                    BO = () => {
                      const EO = OO[zO];
                      OO[zO] = null, zO += 1, EO && dE((() => {
                        nO = yO.beginDeferredLinkInlining(EO, sk.getId(EO))
                      }))
                    },
                    HO = () => {
                      if (!nO) return;
                      const OO = nO;
                      let yO = !0;
                      dE((() => {
                        yO = OO.advance(200)
                      })), yO && (nO = null)
                    },
                    QO = OO => {
                      if (LO = null, kO) return;
                      let yO = 0;
                      do {
                        try {
                          nO || BO(), HO()
                        } catch (OO) {
                          null == nO || nO.discard(), nO = null, Ey(1)
                        }
                        yO += 1
                      } while (!kO && dO() && (OO ? !OO.didTimeout && OO.timeRemaining() > 5 : 10 > yO));
                      kO || (dO() ? LO = lk(QO) : EO())
                    };
                  return LO = lk(QO), {
                    cancel() {
                      kO = !0, null == nO || nO.discard(), nO = null, null == LO || LO.cancel(), LO = null
                    },
                    flush() {
                      if (kO) return;
                      kO = !0, null == LO || LO.cancel(), LO = null;
                      let yO = 0,
                        QO = 0;
                      for (; dO() && 50 > yO;) {
                        nO || BO();
                        const EO = nO;
                        if (EO)
                          if (Math.floor(EO.remainingRules() / 200) + 1 > 50 - yO) EO.discard(), nO = null, QO += 1;
                          else {
                            try {
                              HO()
                            } catch (OO) {
                              null == nO || nO.discard(), nO = null, QO += 1
                            }
                            yO += 1
                          }
                      }
                      if (dO() || QO > 0) {
                        let yO = QO + (null !== nO ? 1 : 0);
                        for (let EO = zO; OO.length > EO; EO++) null !== OO[EO] && (yO += 1);
                        Ey(yO), null == nO || nO.discard(), nO = null
                      }
                      EO()
                    }
                  }
                }(LO, Vy, (() => {
                  OO === yO && (OO = void 0)
                }));
                OO = yO
              }
              uO && ty.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Vy.adoptStyleSheets(document.adoptedStyleSheets, sk.getId(document))
            } finally {
              rO()
            }
          }
        };
        try {
          const yO = [];
          yO.push(zE("pagehide", (() => {
            try {
              null == OO || OO.flush()
            } catch (yO) {}
            OO = void 0
          }), window));
          for (const OO of ["visibilitychange", "freeze", "resume"]) yO.push(zE(OO, sO, document));
          ny = OO => {
            const EO = zy.get(OO);
            EO && (EO.forEach((OO => {
              dE(OO);
              const EO = yO.indexOf(OO); - 1 !== EO && yO.splice(EO, 1)
            })), zy.delete(OO))
          }, dy = () => {
            for (const [yO] of zy) {
              const EO = sk.mN(yO);
              if (EO) try {
                EO.contentDocument && EO.contentDocument.defaultView || null == ny || ny(yO)
              } catch (OO) {
                null == ny || ny(yO)
              } else null == ny || ny(yO)
            }
          };
          const zO = OO => {
            var yO;
            return uE(AE)({
              mutationCb: Hy,
              mousemoveCb: (OO, yO) => fk({
                type: dO.IncrementalSnapshot,
                data: {
                  source: yO,
                  positions: OO
                }
              }),
              mouseInteractionCb: OO => fk({
                type: dO.IncrementalSnapshot,
                data: kO({
                  source: BO.MouseInteraction
                }, OO)
              }),
              scrollCb: Qy,
              viewportResizeCb: OO => fk({
                type: dO.IncrementalSnapshot,
                data: kO({
                  source: BO.ViewportResize
                }, OO)
              }),
              inputCb: OO => fk({
                type: dO.IncrementalSnapshot,
                data: kO({
                  source: BO.Input
                }, OO)
              }),
              mediaInteractionCb: OO => fk({
                type: dO.IncrementalSnapshot,
                data: kO({
                  source: BO.MediaInteraction
                }, OO)
              }),
              styleSheetRuleCb: OO => fk({
                type: dO.IncrementalSnapshot,
                data: kO({
                  source: BO.StyleSheetRule
                }, OO)
              }),
              styleDeclarationCb: OO => fk({
                type: dO.IncrementalSnapshot,
                data: kO({
                  source: BO.StyleDeclaration
                }, OO)
              }),
              canvasMutationCb: hy,
              fontCb: OO => fk({
                type: dO.IncrementalSnapshot,
                data: kO({
                  source: BO.Font
                }, OO)
              }),
              selectionCb(OO) {
                fk({
                  type: dO.IncrementalSnapshot,
                  data: kO({
                    source: BO.Selection
                  }, OO)
                })
              },
              customElementCb(OO) {
                fk({
                  type: dO.IncrementalSnapshot,
                  data: kO({
                    source: BO.CustomElement
                  }, OO)
                })
              },
              blockClass: QO,
              ignoreClass: VO,
              ignoreSelector: tO,
              maskTextClass: gO,
              maskTextSelector: wO,
              maskInputOptions: MO,
              inlineStylesheet: bO,
              sampling: pO,
              recordDOM: lO,
              recordCanvas: TO,
              canvasMaskingConfigured: wy,
              inlineImages: IO,
              userTriggeredOnInput: xO,
              collectFonts: NO,
              doc: OO,
              maskInputFn: cO,
              maskTextFn: FO,
              maskAllElementAttributes: fO,
              maskAttributeFn: GO,
              keepIframeSrcFn: XO,
              blockSelector: hO,
              slimDOMOptions: yy,
              dataURLOptions: AO,
              mirror: sk,
              iframeManager: ty,
              stylesheetManager: Vy,
              shadowDomManager: by,
              processedNodeManager: gy,
              canvasManager: Zk,
              ignoreCSSAttributes: aO,
              attributeFilter: CO,
              plugins: (null == YO || null === (yO = YO.filter((OO => OO.observer))) || void 0 === yO ? void 0 : yO.map((OO => ({
                name: OO.name,
                observer: OO.observer,
                options: OO.options,
                callback: yO => fk({
                  type: dO.Plugin,
                  data: {
                    plugin: OO.name,
                    payload: yO
                  }
                })
              })))) || []
            }, ZO)
          };
          ty.addLoadListener((OO => {
            try {
              const EO = sk.getId(OO),
                kO = zO(OO.contentDocument);
              if ("function" == typeof kO && (yO.push(kO), -1 !== EO)) {
                let OO = zy.get(EO);
                OO || (OO = new Set, zy.set(EO, OO)), OO.add(kO)
              }
            } catch (yO) {
              console.warn(yO)
            }
          })), ty.addPageHideListener((OO => {
            const yO = sk.getId(OO);
            null == ny || ny(yO), YE(OO)
          }));
          let nO = -1;
          const HO = OO => fk({
              type: dO.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: OO
              }
            }),
            DO = () => {
              var OO, yO, EO, kO;
              const LO = document,
                zO = null !== (OO = null !== (yO = null !== (EO = null !== (kO = LO.fullscreenElement) && void 0 !== kO ? kO : LO.webkitFullscreenElement) && void 0 !== EO ? EO : LO.mozFullScreenElement) && void 0 !== yO ? yO : LO.msFullscreenElement) && void 0 !== OO ? OO : null,
                dO = zO ? sk.getId(zO) : -1;
              dO !== nO && (-1 !== nO && HO({
                id: nO,
                enter: !1
              }), nO = dO, -1 !== dO && HO({
                id: dO,
                enter: !0
              }))
            },
            UO = () => {
              if (EO || LO) return;
              if (LO = !0, Gk(), EO) return;
              const OO = zO(document);
              EO ? "function" == typeof OO && BE([OO]) : ("function" == typeof OO && yO.push(OO), yO.push(zE("fullscreenchange", DO)), yO.push(zE("webkitfullscreenchange", DO)), yO.push(zE("mozfullscreenchange", DO)), yO.push(zE("MSFullscreenChange", DO)), mk = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? UO() : (yO.push(zE("DOMContentLoaded", (() => {
            fk({
              type: dO.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === qO && setTimeout(UO, 0)
          }))), yO.push(zE("load", (() => {
            fk({
              type: dO.Load,
              data: {}
            }), "load" === qO && UO()
          }), window))), () => {
            EO = !0;
            try {
              null == OO || OO.flush()
            } catch (yO) {}
            OO = void 0, BE(yO), gy.destroy(), ty.removeLoadListener(), ty.destroy(), zy.clear(), by.reset(), sk.reset(), mk = !1, mE = void 0
          }
        } catch (yO) {
          console.warn(yO)
        }
      }
      Tk.addCustomEvent = (OO, yO) => {
        if (!mk) throw new Error("please add custom event after start recording");
        fk({
          type: dO.Custom,
          data: {
            tag: OO,
            payload: yO
          }
        })
      }, Tk.freezePage = () => {
        qE.forEach((OO => OO.freeze()))
      }, Tk.takeFullSnapshot = OO => {
        if (!mk) throw new Error("please take full snapshot after start recording");
        Gk(OO)
      }, Tk.isRecording = () => mk, Tk.mirror = sk, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var uk = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${uk.source}`, "i"), new RegExp(uk.source, "gi"), "0".repeat(32), "0".repeat(16);
      var qk = Object.create(null);

      function xk(OO) {
        return xk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(OO) {
          return typeof OO
        } : function(OO) {
          return OO && "function" == typeof Symbol && OO.constructor === Symbol && OO !== Symbol.prototype ? "symbol" : typeof OO
        }, xk(OO)
      }

      function Nk(OO, yO, EO) {
        return (yO = function(OO) {
          var yO = function(OO) {
            if ("object" != xk(OO) || !OO) return OO;
            var yO = OO[Symbol.toPrimitive];
            if (void 0 !== yO) {
              var EO = yO.call(OO, "string");
              if ("object" != xk(EO)) return EO;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(OO)
          }(OO);
          return "symbol" == xk(yO) ? yO : yO + ""
        }(yO)) in OO ? Object.defineProperty(OO, yO, {
          value: EO,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : OO[yO] = EO, OO
      }
      qk.Node = Object.create(null), qk.ShadowRoot = Object.create(null), qk.MutationObserver = Object.create(null), qk.Element = Object.create(null);
      var Ik = class {
          constructor(OO) {
            Nk(this, "fileName", void 0), Nk(this, "functionName", void 0), Nk(this, "lineNumber", void 0), Nk(this, "columnNumber", void 0), this.fileName = OO.fileName || "", this.functionName = OO.functionName || "", this.lineNumber = OO.lineNumber, this.columnNumber = OO.columnNumber
          }
          toString() {
            const OO = this.lineNumber || "",
              yO = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${OO}:${yO})` : `${this.fileName}:${OO}:${yO}`
          }
        },
        Yk = /(^|@)\S+:\d+/,
        Xk = /^\s*at .*(\S+:\d+|\(native\))/m,
        ak = /^(eval@)?(\[native code])?$/,
        Ck = {
          parse(OO) {
            return OO ? void 0 !== OO.stacktrace || void 0 !== OO["opera#sourceloc"] ? this.parseOpera(OO) : OO.stack && OO.stack.match(Xk) ? this.parseV8OrIE(OO) : OO.stack ? this.parseFFOrSafari(OO) : [] : []
          },
          extractLocation(OO) {
            if (-1 === OO.indexOf(":")) return [OO];
            const yO = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(OO.replace(/[()]/g, ""));
            if (!yO) throw new Error(`Cannot parse given url: ${OO}`);
            return [yO[1], yO[2] || void 0, yO[3] || void 0]
          },
          parseV8OrIE(OO) {
            return OO.stack.split("\n").filter((function(OO) {
              return !!OO.match(Xk)
            }), this).map((function(OO) {
              OO.indexOf("(eval ") > -1 && (OO = OO.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let yO = OO.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const EO = yO.match(/ (\((.+):(\d+):(\d+)\)$)/);
              yO = EO ? yO.replace(EO[0], "") : yO;
              const kO = yO.split(/\s+/).slice(1),
                LO = this.extractLocation(EO ? EO[1] : kO.pop());
              return new Ik({
                functionName: kO.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(LO[0]) > -1 ? void 0 : LO[0],
                lineNumber: LO[1],
                columnNumber: LO[2]
              })
            }), this)
          },
          parseFFOrSafari(OO) {
            return OO.stack.split("\n").filter((function(OO) {
              return !OO.match(ak)
            }), this).map((function(OO) {
              if (OO.indexOf(" > eval") > -1 && (OO = OO.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === OO.indexOf("@") && -1 === OO.indexOf(":")) return new Ik({
                functionName: OO
              });
              {
                const yO = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  EO = OO.match(yO),
                  kO = EO && EO[1] ? EO[1] : void 0,
                  LO = this.extractLocation(OO.replace(yO, ""));
                return new Ik({
                  functionName: kO,
                  fileName: LO[0],
                  lineNumber: LO[1],
                  columnNumber: LO[2]
                })
              }
            }), this)
          },
          parseOpera(OO) {
            return !OO.stacktrace || OO.message.indexOf("\n") > -1 && OO.message.split("\n").length > OO.stacktrace.split("\n").length ? this.parseOpera9(OO) : OO.stack ? this.parseOpera11(OO) : this.parseOpera10(OO)
          },
          parseOpera9(OO) {
            const yO = /Line (\d+).*script (?:in )?(\S+)/i,
              EO = OO.message.split("\n"),
              kO = [];
            for (let LO = 2, zO = EO.length; zO > LO; LO += 2) {
              const OO = yO.exec(EO[LO]);
              OO && kO.push(new Ik({
                fileName: OO[2],
                lineNumber: parseFloat(OO[1])
              }))
            }
            return kO
          },
          parseOpera10(OO) {
            const yO = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              EO = OO.stacktrace.split("\n"),
              kO = [];
            for (let LO = 0, zO = EO.length; zO > LO; LO += 2) {
              const OO = yO.exec(EO[LO]);
              OO && kO.push(new Ik({
                functionName: OO[3] || void 0,
                fileName: OO[2],
                lineNumber: parseFloat(OO[1])
              }))
            }
            return kO
          },
          parseOpera11(OO) {
            return OO.stack.split("\n").filter((function(OO) {
              return !!OO.match(Yk) && !OO.match(/^Error created at/)
            }), this).map((function(OO) {
              const yO = OO.split("@"),
                EO = this.extractLocation(yO.pop());
              return new Ik({
                functionName: (yO.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: EO[0],
                lineNumber: EO[1],
                columnNumber: EO[2]
              })
            }), this)
          }
        };

      function Pk(OO) {
        if (!OO || !OO.outerHTML) return "";
        let yO = "";
        for (; OO.parentElement;) {
          let EO = OO.localName;
          if (!EO) break;
          EO = EO.toLowerCase();
          const kO = OO.parentElement,
            LO = [];
          if (kO.children && kO.children.length > 0)
            for (let OO = 0; kO.children.length > OO; OO++) {
              const yO = kO.children[OO];
              yO.localName && yO.localName.toLowerCase && yO.localName.toLowerCase() === EO && LO.push(yO)
            }
          LO.length > 1 && (EO += `:eq(${LO.indexOf(OO)})`), yO = EO + (yO ? ">" + yO : ""), OO = kO
        }
        return yO
      }

      function rk(OO) {
        return Array.isArray(OO)
      }

      function Wk(OO) {
        return "object" == typeof OO && null !== OO && !rk(OO)
      }

      function Ak(OO, yO) {
        if (0 === yO) return !0;
        const EO = Object.keys(OO);
        for (const kO of EO)
          if (Wk(OO[kO]) && Ak(OO[kO], yO - 1)) return !0;
        return !1
      }

      function ek(OO, yO) {
        const EO = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(EO, yO);
        const kO = [],
          LO = [];
        return JSON.stringify(OO, (function(OO, yO) {
          if (kO.length > 0) {
            const EO = kO.indexOf(this);
            ~EO ? kO.splice(EO + 1) : kO.push(this), ~EO ? LO.splice(EO, 1 / 0, OO) : LO.push(OO), ~kO.indexOf(yO) && (yO = kO[0] === yO ? "[Circular ~]" : "[Circular ~." + LO.slice(0, kO.indexOf(yO)).join(".") + "]")
          } else kO.push(yO);
          if (null === yO) return yO;
          if (void 0 === yO) return "undefined";
          if (Wk(zO = yO) && Object.keys(zO).length > EO.numOfKeysLimit || "function" == typeof zO || Wk(zO) && Ak(zO, EO.depthOfLimit)) return function(OO) {
            let yO = OO.toString();
            return EO.stringLengthLimit && yO.length > EO.stringLengthLimit && (yO = `${yO.slice(0,EO.stringLengthLimit)}...`), yO
          }(yO);
          var zO;
          if ("bigint" == typeof yO) return yO.toString() + "n";
          if (yO instanceof Event) {
            const OO = {};
            for (const EO in yO) {
              const kO = yO[EO];
              OO[EO] = rk(kO) ? Pk(kO.length ? kO[0] : null) : kO
            }
            return OO
          }
          return yO instanceof Node ? yO instanceof HTMLElement ? yO ? yO.outerHTML : "" : yO.nodeName : yO instanceof Error ? yO.stack ? yO.stack + "\nEnd of stack for Error object" : yO.name + ": " + yO.message : yO
        }))
      }
      var Sk = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function Mk(OO, yO, EO) {
        const kO = EO ? Object.assign({}, Sk, EO) : Sk,
          LO = kO.logger;
        if (!LO) return () => {};
        let zO;
        zO = "string" == typeof LO ? yO[LO] : LO;
        let nO = 0,
          dO = !1,
          BO = !0;
        const HO = [];
        if (kO.level.includes("error")) {
          const EO = yO => {
            const EO = yO.message;
            OO({
              level: "error",
              trace: Ck.parse(yO.error).map((OO => OO.toString())),
              payload: [ek(EO, kO.stringifyOptions)]
            })
          };
          yO.addEventListener("error", EO), HO.push((() => {
            yO.removeEventListener("error", EO)
          }));
          const LO = yO => {
            let EO, LO;
            yO.reason instanceof Error ? (EO = yO.reason, LO = [ek(`Uncaught (in promise) ${EO.name}: ${EO.message}`, kO.stringifyOptions)]) : (EO = new Error, LO = [ek("Uncaught (in promise)", kO.stringifyOptions), ek(yO.reason, kO.stringifyOptions)]), OO({
              level: "error",
              trace: Ck.parse(EO).map((OO => OO.toString())),
              payload: LO
            })
          };
          yO.addEventListener("unhandledrejection", LO), HO.push((() => {
            yO.removeEventListener("unhandledrejection", LO)
          }))
        }
        for (const hO of kO.level) HO.push(QO(zO, hO));
        return () => {
          BO = !1, HO.forEach((OO => OO()))
        };

        function QO(yO, EO) {
          return yO[EO] ? function(LO, zO) {
            try {
              if (!(zO in LO)) return () => {};
              const HO = LO[zO],
                QO = {
                  next: HO
                },
                hO = (LO => function() {
                  for (var zO = arguments.length, HO = new Array(zO), QO = 0; QO < zO; QO++) HO[QO] = arguments[QO];
                  if (LO.apply(yO, HO), BO && !("assert" === EO && HO[0] || dO)) {
                    dO = !0;
                    try {
                      const yO = Ck.parse(new Error).map((OO => OO.toString())).splice(1),
                        LO = ("assert" === EO ? HO.slice(1) : HO).map((OO => ek(OO, kO.stringifyOptions)));
                      nO++, kO.lengthThreshold > nO ? OO({
                        level: EO,
                        trace: yO,
                        payload: LO
                      }) : nO === kO.lengthThreshold && OO({
                        level: "warn",
                        trace: [],
                        payload: [ek("The number of log records reached the threshold.")]
                      })
                    } catch (OO) {
                      LO.apply(yO, ["rrweb logger error:", OO, ...HO])
                    } finally {
                      dO = !1
                    }
                  }
                })((function() {
                  for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
                  return QO.next.apply(this, yO)
                }));
              return "function" == typeof hO && (hO.prototype = hO.prototype || {}, Object.defineProperties(hO, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: HO
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: QO
                }
              })), LO[zO] = hO, () => {
                if (LO[zO] === hO) return void(LO[zO] = QO.next);
                const OO = OO => {
                  var yO;
                  return "function" == typeof OO ? null !== (yO = OO.__rrweb_layer__) && void 0 !== yO ? yO : OO.__posthog_layer__ : void 0
                };
                let yO = LO[zO],
                  EO = OO(yO);
                for (; EO;) {
                  if (EO.next === hO) return void(EO.next = QO.next);
                  yO = EO.next, EO = OO(yO)
                }
              }
            } catch (OO) {
              return () => {}
            }
          }(yO, EO) : () => {}
        }
      }
      const OL = "u" > typeof window ? window : void 0,
        yL = "u" > typeof globalThis ? globalThis : OL,
        EL = null == yL ? void 0 : yL.document,
        kL = null == yL ? void 0 : yL.location;
      null != yL && yL.XMLHttpRequest && new yL.XMLHttpRequest;
      const LL = "undefined" != typeof globalThis ? globalThis : OL;
      LL && "undefined" == typeof self && (LL.self = LL), LL && "undefined" == typeof File && (LL.File = function() {});
      const zL = null != OL ? OL : {},
        nL = Object.prototype,
        dL = nL.hasOwnProperty,
        BL = nL.toString,
        HL = Array.isArray || function(OO) {
          return "[object Array]" === BL.call(OO)
        },
        QL = OO => "function" == typeof OO,
        hL = OO => OO === Object(OO) && !HL(OO),
        VL = OO => void 0 === OO,
        tL = OO => "[object String]" == BL.call(OO),
        gL = OO => null === OO,
        wL = OO => VL(OO) || gL(OO),
        bL = OO => "[object Number]" == BL.call(OO) && OO == OO,
        DL = OO => "[object Boolean]" === BL.call(OO),
        UL = OO => OO instanceof FormData;

      function RL(OO, yO, EO, kO, LO) {
        return yO > EO && (kO.warn("min cannot be greater than max."), yO = EO), bL(OO) ? OO > EO ? (kO.warn(" cannot be  greater than max: " + EO + ". Using max value instead."), EO) : yO > OO ? (kO.warn(" cannot be less than min: " + yO + ". Using min value instead."), yO) : OO : (kO.warn(" must be a number. using max or fallback. max: " + EO + ", fallback: " + LO), RL(null != LO ? LO : EO, yO, EO, kO))
      }
      var KL = class {
        constructor(OO) {
          this.C = {}, this.I = OO.I, this.R = RL(OO.bucketSize, 0, 100, OO.A), this.$ = RL(OO.refillRate, 0, this.R, OO.A), this.O = RL(OO.refillInterval, 0, 864e5, OO.A)
        }
        F(OO, yO) {
          const EO = Math.floor((yO - OO.lastAccess) / this.O);
          EO > 0 && (OO.tokens = Math.min(OO.tokens + EO * this.$, this.R), OO.lastAccess = OO.lastAccess + EO * this.O)
        }
        consumeRateLimit(OO) {
          var yO;
          const EO = Date.now(),
            kO = String(OO);
          let LO = this.C[kO];
          return LO ? this.F(LO, EO) : (LO = {
            tokens: this.R,
            lastAccess: EO
          }, this.C[kO] = LO), 0 === LO.tokens || (LO.tokens--, 0 === LO.tokens && (null === (yO = this.I) || void 0 === yO || yO.call(this, OO)), 0 === LO.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function cL(OO) {
        return OO ? OO.split("#")[0] : OO
      }
      const FL = "NativeGzipValidationError";
      let fL;
      const GL = OO => {
          throw function(OO, yO) {
            const EO = new Error(yO);
            try {
              Object.defineProperty(EO, "name", {
                value: OO,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (OO) {}
            return EO
          }(FL, `Native gzip produced invalid output: ${OO}`)
        },
        ZL = (vL = zO((function*(OO, yO) {
          18 > OO.size && GL("too-short");
          const EO = new Uint8Array(yield OO.slice(0, 10).arrayBuffer());
          var kO;
          (2 > (kO = EO).length || 31 !== kO[0] || 139 !== kO[1] || 8 !== EO[2]) && GL("invalid-header");
          const LO = new DataView(yield OO.slice(OO.size - 8).arrayBuffer());
          LO.getUint32(0, !0) !== (OO => {
            const yO = (() => {
              if (fL) return fL;
              fL = [];
              for (let OO = 0; 256 > OO; OO++) {
                let yO = OO;
                for (let OO = 0; 8 > OO; OO++) yO = 1 & yO ? 3988292384 ^ yO >>> 1 : yO >>> 1;
                fL[OO] = yO >>> 0
              }
              return fL
            })();
            let EO = 4294967295;
            for (let kO = 0; OO.length > kO; kO++) EO = yO[255 & (EO ^ OO[kO])] ^ EO >>> 8;
            return (4294967295 ^ EO) >>> 0
          })(yO) && GL("invalid-crc");
          const zO = yO.length >>> 0;
          LO.getUint32(4, !0) !== zO && GL("invalid-size")
        })), function(OO, yO) {
          return vL.apply(this, arguments)
        });
      var vL;

      function JL() {
        return JL = zO((function*(OO) {
          let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            EO = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const yO = (new TextEncoder).encode(OO),
              EO = new globalThis.CompressionStream("gzip"),
              LO = EO.writable.getWriter(),
              nO = LO.write(yO).then((() => LO.close())).catch((kO = zO((function*(OO) {
                try {
                  yield LO.abort(OO)
                } catch (OO) {}
                throw OO
              })), function(OO) {
                return kO.apply(this, arguments)
              })),
              dO = new Response(EO.readable).blob(),
              [BO] = yield Promise.all([dO, nO]);
            return yield ZL(BO, yO), BO
          } catch (OO) {
            if (null == EO ? void 0 : EO.rethrow) throw OO;
            return yO && console.error("Failed to gzip compress data", OO), null
          }
          var kO
        })), JL.apply(this, arguments)
      }
      const pL = "0.9.4",
        mL = {
          DEBUG: !1,
          LIB_VERSION: pL,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: pL
        },
        jL = function(OO) {
          let {
            debugEnabled: yO
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const EO = {
            N(EO) {
              let kO;
              try {
                kO = typeof window > "u" ? void 0 : window
              } catch (OO) {
                return
              }
              for (var LO = arguments.length, zO = new Array(LO > 1 ? LO - 1 : 0), nO = 1; nO < LO; nO++) zO[nO - 1] = arguments[nO];
              kO && (mL.DEBUG || kO.POSTHOG_DEBUG || yO) && !VL(kO.console) && kO.console && ("__rrweb_original__" in kO.console[EO] ? kO.console[EO].__rrweb_original__ : kO.console[EO])(OO, ...zO)
            },
            debug() {
              for (var OO = arguments.length, yO = new Array(OO), kO = 0; kO < OO; kO++) yO[kO] = arguments[kO];
              EO.N("debug", ...yO)
            },
            info() {
              for (var OO = arguments.length, yO = new Array(OO), kO = 0; kO < OO; kO++) yO[kO] = arguments[kO];
              EO.N("log", ...yO)
            },
            warn() {
              for (var OO = arguments.length, yO = new Array(OO), kO = 0; kO < OO; kO++) yO[kO] = arguments[kO];
              EO.N("warn", ...yO)
            },
            error() {
              for (var OO = arguments.length, yO = new Array(OO), kO = 0; kO < OO; kO++) yO[kO] = arguments[kO];
              EO.N("error", ...yO)
            },
            critical() {
              for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
              console.error(OO, ...EO)
            },
            uninitializedWarning(OO) {
              EO.error(`You must initialize PostHog before calling ${OO}`)
            },
            createLogger: (yO, EO) => jL(`${OO} ${yO}`, EO)
          };
          return EO
        },
        sL = jL("[PostHog.js]"),
        oL = sL.createLogger;

      function iL(OO, yO) {
        if (!wL(OO))
          if (HL(OO)) OO.forEach(yO);
          else if (UL(OO)) OO.forEach(((OO, EO) => yO(OO, EO)));
        else
          for (const EO in OO) dL.call(OO, EO) && yO(OO[EO], EO)
      }

      function lL(OO, yO, EO, kO) {
        const {
          capture: LO = !1,
          passive: zO = !0
        } = null != kO ? kO : {};
        null == OO || OO.addEventListener(yO, EO, {
          capture: LO,
          passive: zO
        })
      }
      const TL = ["localhost", "127.0.0.1"],
        uL = OO => {
          const yO = null == EL ? void 0 : EL.createElement("a");
          return VL(yO) ? null : (yO.href = OO, yO)
        },
        qL = () => {},
        xL = OO => {
          var yO;
          if (QL(OO)) return null !== (yO = OO.__posthog_layer__) && void 0 !== yO ? yO : OO.__rrweb_layer__
        };

      function NL(OO, yO, EO) {
        try {
          if (!(yO in OO)) return qL;
          const kO = {
              next: OO[yO]
            },
            LO = EO((function() {
              for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
              return kO.next.apply(this, yO)
            }));
          return QL(LO) && (LO.prototype = LO.prototype || {}, Object.defineProperties(LO, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: kO
            }
          })), OO[yO] = LO, () => {
            if (OO[yO] === LO) return void(OO[yO] = kO.next);
            let EO = OO[yO],
              zO = xL(EO);
            for (; zO;) {
              if (zO.next === LO) return void(zO.next = kO.next);
              EO = zO.next, zO = xL(EO)
            }
          }
        } catch (OO) {
          return qL
        }
      }

      function IL(OO, yO) {
        var EO;
        const kO = function(OO) {
            try {
              return "string" == typeof OO ? new URL(OO).hostname : "url" in OO ? new URL(OO.url).hostname : OO.hostname
            } catch (OO) {
              return null
            }
          }(OO),
          LO = {
            hostname: kO,
            isHostDenied: !1
          };
        if (!(null === (EO = yO.payloadHostDenyList) || void 0 === EO ? void 0 : EO.length) || !(null == kO ? void 0 : kO.trim().length)) return LO;
        for (const zO of yO.payloadHostDenyList)
          if (kO.endsWith(zO)) return {
            hostname: kO,
            isHostDenied: !0
          };
        return LO
      }

      function YL(OO) {
        var yO;
        const EO = null == OL || null === (yO = OL.location) || void 0 === yO ? void 0 : yO.href;
        return VL(EO) ? void 0 : function(OO, yO) {
          var EO;
          const kO = null == OO || null === (EO = OO.config) || void 0 === EO ? void 0 : EO.get_current_url;
          if (!QL(kO)) return yO;
          try {
            const OO = kO(yO);
            return tL(OO) && OO ? OO : yO
          } catch (OO) {
            return sL.error("Error in get_current_url, falling back to window.location.href", OO), yO
          }
        }(OO, EO)
      }
      const XL = "$stored_person_properties",
        aL = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        CL = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        PL = [16, 15, 14, 13],
        rL = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        WL = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        AL = /[0-9A-Za-z_]/;

      function eL(OO) {
        let yO = 0,
          EO = !1;
        for (let kO = OO.length - 1; kO >= 0; kO--) {
          let LO = OO.charCodeAt(kO) - 48;
          EO && (LO *= 2, LO > 9 && (LO -= 9)), yO += LO, EO = !EO
        }
        return yO % 10 == 0
      }
      const SL = 1e6;

      function ML(OO) {
        var yO;
        return Math.min(SL, null !== (yO = OO.payloadSizeLimitBytes) && void 0 !== yO ? yO : SL)
      }
      const Oz = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: OO => OO,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: SL,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        yz = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        Ez = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        kz = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        Lz = OO => {
          wL(OO) || iL(Object.keys(OO), (yO => {
            (OO => {
              const yO = OO.toLowerCase();
              return yz.includes(yO) || kz.some((OO => yO.includes(OO)))
            })(yO) && (OO[yO] = "redacted")
          }))
        },
        zz = ["/s/", "/e/", "/i/"];

      function nz(OO, yO, EO, kO) {
        if (wL(OO)) return OO;
        let LO = (null == yO ? void 0 : yO["content-length"]) || function(OO) {
          return new Blob([OO]).size
        }(OO);
        return tL(LO) && (LO = parseInt(LO)), LO > EO ? `[SessionRecording] ${kO} body too large to record (${LO} bytes)` : OO
      }

      function dz(OO, yO) {
        if (wL(OO)) return OO;
        let EO = OO;
        return function(OO) {
          let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (wL(OO)) return !1;
          if (tL(OO)) {
            if (OO = OO.trim(), yO ? aL.test((OO || "").replace(/[- ]/g, "")) : function(OO) {
                let yO;
                for (CL.lastIndex = 0; yO = CL.exec(OO);) {
                  const OO = yO[2];
                  if (!OO) continue;
                  const EO = OO.replace(/[- ]/g, "");
                  for (let yO = 0; EO.length > yO; yO++)
                    for (const OO of PL) {
                      const kO = yO + OO;
                      if (EO.length >= kO) {
                        const OO = EO.slice(yO, kO);
                        if (aL.test(OO) && eL(OO)) return !0
                      }
                    }
                }
                return !1
              }(OO)) return !1;
            if (yO ? rL.test(OO) : function(OO) {
                let yO;
                for (WL.lastIndex = 0; yO = WL.exec(OO);) {
                  const OO = yO[1],
                    EO = yO[3];
                  if (!(OO && EO && AL.test(OO) && AL.test(EO))) return !0
                }
                return !1
              }(OO)) return !1
          }
          return !0
        }(EO, !1) || (EO = "[SessionRecording] " + yO + " body redacted"), iL(Ez, (OO => {
          (null == EO ? void 0 : EO.length) && -1 !== (null == EO ? void 0 : EO.indexOf(OO)) && (EO = "[SessionRecording] " + yO + " body redacted as might contain: " + OO)
        })), EO
      }
      const Bz = new WeakSet,
        Hz = oL("[Recorder]"),
        Qz = OO => "navigation" === OO.entryType,
        hz = OO => "resource" === OO.entryType,
        Vz = () => {};

      function tz(OO, yO) {
        var EO;
        return Qz(yO) && "complete" === (null === (EO = OO.document) || void 0 === EO ? void 0 : EO.readyState) && yO.loadEventEnd > 0
      }

      function gz(OO, yO) {
        return yO.recordInitialRequests ? OO.performance.getEntries().filter((EO => tz(OO, EO) || hz(EO) && yO.initiatorTypes.includes(EO.initiatorType))) : yO.performanceEntryTypeToObserve.includes("navigation") ? function(OO) {
          var yO;
          return "complete" !== (null === (yO = OO.document) || void 0 === yO ? void 0 : yO.readyState) ? [] : OO.performance.getEntriesByType("navigation").filter((yO => tz(OO, yO)))
        }(OO) : []
      }

      function wz(OO, yO) {
        return !!yO && (DL(yO) || yO[OO])
      }

      function bz(OO) {
        if ("undefined" == typeof Request) return !1;
        if (OO instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(OO)
        } catch (OO) {
          return !1
        }
      }
      const Dz = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function Uz(OO) {
        let {
          type: yO,
          recordBody: EO,
          headers: kO,
          url: LO
        } = OO;

        function zO(OO) {
          const yO = Object.keys(kO).find((OO => "content-type" === OO.toLowerCase())),
            EO = yO && kO[yO];
          return OO.some((OO => null == EO ? void 0 : EO.toLowerCase().includes(OO)))
        }
        if (!EO) return !1;
        if (function OO(yO) {
            try {
              return "string" == typeof yO ? yO.startsWith("blob:") : yO instanceof URL ? "blob:" === yO.protocol : !!bz(yO) && OO(yO.url)
            } catch (OO) {
              return !1
            }
          }(LO)) return !1;
        if (zO(Dz)) return !1;
        if (DL(EO)) return !0;
        if (HL(EO)) return zO(EO);
        const nO = EO[yO];
        return DL(nO) ? nO : zO(nO)
      }

      function Rz(OO, yO, EO, kO, LO) {
        return Kz.apply(this, arguments)
      }

      function Kz() {
        return Kz = zO((function*(OO, yO, EO, kO, LO) {
          let zO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (zO > 10) return Hz.warn("Failed to get performance entry for request", {
            url: EO,
            initiatorType: yO
          }), null;
          const nO = function(OO, yO) {
            for (let EO = OO.length - 1; EO >= 0; EO -= 1)
              if (yO(OO[EO])) return OO[EO]
          }(OO.performance.getEntriesByName(EO), (OO => hz(OO) && OO.initiatorType === yO && (VL(kO) || OO.startTime >= kO) && (VL(LO) || LO >= OO.startTime)));
          return nO || (yield new Promise((OO => setTimeout(OO, 50 * zO))), Rz(OO, yO, EO, kO, LO, zO + 1))
        })), Kz.apply(this, arguments)
      }

      function cz(OO) {
        let {
          body: yO,
          options: EO,
          url: kO
        } = OO;
        if (wL(yO)) return null;
        const {
          hostname: LO,
          isHostDenied: zO
        } = IL(kO, EO);
        if (zO) return LO + " is in deny list";
        if (tL(yO)) return yO;
        if ((OO => "u" > typeof Document && OO instanceof Document)(yO)) return yO.textContent;
        if (UL(yO)) return function(OO) {
          let yO, EO, kO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const LO = [];
          return iL(OO, (function(OO, kO) {
            VL(OO) || VL(kO) || "undefined" === kO || (yO = encodeURIComponent((OO => OO instanceof File)(OO) ? OO.name : OO.toString()), EO = encodeURIComponent(kO), LO[LO.length] = EO + "=" + yO)
          })), LO.join(kO)
        }(yO);
        if (hL(yO)) try {
          return JSON.stringify(yO)
        } catch (yO) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(yO)
      }

      function Fz(OO, yO) {
        let {
          entry: EO,
          method: LO,
          status: zO,
          networkRequest: nO,
          isInitial: dO,
          start: BO,
          end: HO,
          url: QO,
          initiatorType: hO
        } = yO;
        BO = EO ? EO.startTime : BO, HO = EO ? EO.responseEnd : HO;
        const VO = Math.floor(Date.now() - OO.performance.now()),
          tO = Math.floor(VO + (BO || 0)),
          gO = [kO(kO({}, EO ? JSON.parse(JSON.stringify(EO.toJSON())) : {
            name: QO
          }), {}, {
            startTime: VL(BO) ? void 0 : Math.round(BO),
            endTime: VL(HO) ? void 0 : Math.round(HO),
            timeOrigin: VO,
            timestamp: tO,
            method: LO,
            initiatorType: hO || (EO ? EO.initiatorType : void 0),
            status: zO,
            requestHeaders: nO.requestHeaders,
            requestBody: nO.requestBody,
            responseHeaders: nO.responseHeaders,
            responseBody: nO.responseBody,
            isInitial: dO
          })];
        if ((OO => !gL(OO) && ("navigation" === OO.entryType || "resource" === OO.entryType))(EO))
          for (const kO of EO.serverTiming || []) gO.push({
            timeOrigin: VO,
            timestamp: tO,
            startTime: Math.round(EO.startTime),
            name: kO.name,
            duration: kO.duration,
            entryType: "serverTiming"
          });
        return gO
      }
      const fz = ["video/", "audio/"];

      function Gz(OO) {
        return hL(OO) && QL(OO.getReader) && QL(OO.tee)
      }
      const Zz = "[SessionReplay] Timeout while trying to read body",
        vz = "[SessionReplay] Failed to read body";

      function Jz(OO) {
        return `${vz}: ${OO}`
      }

      function pz(OO) {
        return `[SessionReplay] Body too large to record (> ${OO} bytes)`
      }

      function mz(OO, yO) {
        if (!yO.streamNetworkBody) return function(OO) {
          return new Promise((yO => {
            const EO = setTimeout((() => yO(Zz)), 500);
            try {
              OO.clone().text().then((OO => yO(OO)), (OO => yO(Jz(OO)))).finally((() => clearTimeout(EO)))
            } catch (OO) {
              clearTimeout(EO), yO(vz)
            }
          }))
        }(OO);
        const EO = ML(yO);
        return function(OO, yO) {
          try {
            var EO, kO;
            const LO = null === (EO = OO.headers) || void 0 === EO || null === (kO = EO.get) || void 0 === kO ? void 0 : kO.call(EO, "content-length");
            if (!LO) return !1;
            const zO = parseInt(LO, 10);
            return Number.isFinite(zO) && zO > yO
          } catch (OO) {
            return !1
          }
        }(OO, EO) ? Promise.resolve(pz(EO)) : function(OO, yO) {
          return new Promise((EO => {
            let kO, LO = !1;

            function zO() {
              try {
                null == kO || kO.cancel().catch((() => {}))
              } catch (OO) {}
            }

            function nO(OO) {
              LO || (LO = !0, clearTimeout(dO), zO(), EO(OO))
            }
            const dO = setTimeout((() => nO(Zz)), 500);
            let BO;
            try {
              BO = OO.clone()
            } catch (OO) {
              return void nO(vz)
            }
            const HO = BO.body;
            if (!Gz(HO) || "undefined" == typeof TextDecoder) {
              try {
                BO.text().then((OO => nO(OO)), (OO => nO(Jz(OO))))
              } catch (OO) {
                nO(vz)
              }
              return
            }
            try {
              kO = HO.getReader()
            } catch (OO) {
              return void nO(vz)
            }
            const QO = [];
            let hO = 0;
            ! function OO() {
              kO.read().then((EO => {
                let {
                  done: kO,
                  value: dO
                } = EO;
                if (LO) zO();
                else if (kO) nO((new TextDecoder).decode(function(OO, yO) {
                  const EO = new Uint8Array(yO);
                  let kO = 0;
                  for (const LO of OO) EO.set(LO, kO), kO += LO.byteLength;
                  return EO
                }(QO, hO)));
                else {
                  if (dO) {
                    if (hO + dO.byteLength > yO) return void nO(pz(yO));
                    hO += dO.byteLength, QO.push(dO)
                  }
                  OO()
                }
              }), (OO => nO(Jz(OO))))
            }()
          }))
        }(OO, EO)
      }

      function jz(OO) {
        return sz.apply(this, arguments)
      }

      function sz() {
        return (sz = zO((function*(OO) {
          let {
            r: yO,
            options: EO,
            url: kO
          } = OO;
          const {
            hostname: LO,
            isHostDenied: zO
          } = IL(kO, EO);
          return zO ? Promise.resolve(LO + " is in deny list") : mz(yO, EO)
        }))).apply(this, arguments)
      }

      function oz(OO) {
        return iz.apply(this, arguments)
      }

      function iz() {
        return (iz = zO((function*(OO) {
          let {
            r: yO,
            options: EO,
            url: kO
          } = OO;
          const LO = function(OO) {
            let {
              r: yO,
              options: EO,
              url: kO
            } = OO;
            var LO;
            if ("chunked" === yO.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const zO = null === (LO = yO.headers.get("Content-Type")) || void 0 === LO ? void 0 : LO.toLowerCase(),
              nO = fz.some((OO => null == zO ? void 0 : zO.startsWith(OO)));
            if (zO && nO) return `Content-Type ${zO} is not supported`;
            const {
              hostname: dO,
              isHostDenied: BO
            } = IL(kO, EO);
            return BO ? dO + " is in deny list" : null
          }({
            r: yO,
            options: EO,
            url: kO
          });
          return gL(LO) ? mz(yO, EO) : Promise.resolve(LO)
        }))).apply(this, arguments)
      }
      let lz = null;

      function Tz(OO, yO, EO) {
        if (!("performance" in yO)) return () => {};
        if (lz) return Hz.warn("Network observer already initialised, doing nothing"), () => {};
        const LO = EO ? Object.assign({}, Oz, EO) : Oz;
        let nO = !0,
          dO = !1;
        const BO = yO => {
            if (!nO) return;
            const EO = [];
            let zO = !1;
            yO.requests.forEach((OO => {
              const yO = "serverTiming" === OO.entryType;
              if (yO && zO) return;
              let kO;
              try {
                kO = LO.maskRequestFn(OO)
              } catch (OO) {
                return dO || (dO = !0, Hz.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(yO || (zO = !0))
              }
              yO || (zO = !kO || (OO => !!OO && Bz.has(OO))(kO)), kO && EO.push(kO)
            })), EO.length > 0 && OO(kO(kO({}, yO), {}, {
              requests: EO
            }))
          },
          HO = function(OO, yO, EO) {
            try {
              OO({
                requests: gz(yO, EO).flatMap((OO => Fz(yO, {
                  entry: OO,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (OO) {
              Hz.error("Failed to capture initial performance entries for network capture", OO)
            }
            const kO = yO.PerformanceObserver,
              LO = null == kO ? void 0 : kO.supportedEntryTypes;
            if (!kO || !HL(LO)) return;
            const zO = LO.filter((OO => EO.performanceEntryTypeToObserve.includes(OO)));
            if (!zO.length) return;
            const nO = new kO((kO => {
              OO({
                requests: kO.getEntries().filter((OO => Qz(OO) || hz(OO) && EO.initiatorTypes.includes(OO.initiatorType) && (OO => !EO.recordBody && !EO.recordHeaders || "xmlhttprequest" !== OO.initiatorType && "fetch" !== OO.initiatorType)(OO))).flatMap((OO => Fz(yO, {
                  entry: OO,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return nO.observe({
              entryTypes: zO
            }), () => {
              nO.disconnect()
            }
          }(BO, yO, LO),
          QO = LO.recordHeaders || LO.recordBody;
        if (!HO && !QO) return nO = !1, Vz;
        let hO = () => {},
          VO = () => {};
        return QO && (hO = function(OO, yO, EO) {
          if (!EO.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const kO = wz("request", EO.recordHeaders),
            LO = wz("response", EO.recordHeaders),
            zO = NL(yO.XMLHttpRequest.prototype, "open", (zO => function(nO, dO) {
              let BO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                HO = arguments.length > 3 ? arguments[3] : void 0,
                QO = arguments.length > 4 ? arguments[4] : void 0;
              const hO = this;
              try {
                const zO = new Request(dO),
                  BO = {};
                let HO, QO;
                const VO = {},
                  tO = hO.setRequestHeader.bind(hO);
                hO.setRequestHeader = (OO, yO) => (VO[OO] = yO, tO(OO, yO)), kO && (BO.requestHeaders = VO);
                const gO = hO.send.bind(hO);
                hO.send = OO => (Uz({
                  type: "request",
                  headers: VO,
                  url: dO,
                  recordBody: EO.recordBody
                }) && (BO.requestBody = cz({
                  body: OO,
                  options: EO,
                  url: dO
                })), HO = yO.performance.now(), gO(OO));
                const wO = () => {
                    hO.removeEventListener("readystatechange", bO), hO.removeEventListener("error", wO), hO.removeEventListener("abort", wO), hO.removeEventListener("timeout", wO)
                  },
                  bO = () => {
                    if (hO.readyState !== hO.DONE) return;
                    wO(), QO = yO.performance.now();
                    const kO = {};
                    hO.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((OO => {
                      const yO = OO.split(": "),
                        EO = yO.shift(),
                        LO = yO.join(": ");
                      EO && (kO[EO] = LO)
                    })), LO && (BO.responseHeaders = kO), Uz({
                      type: "response",
                      headers: kO,
                      url: dO,
                      recordBody: EO.recordBody
                    }) && (BO.responseBody = cz({
                      body: hO.response,
                      options: EO,
                      url: dO
                    })), Rz(yO, "xmlhttprequest", zO.url, HO, QO).then((EO => {
                      OO({
                        requests: Fz(yO, {
                          entry: EO,
                          method: nO,
                          status: null == hO ? void 0 : hO.status,
                          networkRequest: BO,
                          start: HO,
                          end: QO,
                          url: dO.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                hO.addEventListener("readystatechange", bO), hO.addEventListener("error", wO), hO.addEventListener("abort", wO), hO.addEventListener("timeout", wO)
              } catch (OO) {
                Hz.error("Failed to instrument XHR for network capture", OO)
              }
              zO.call(hO, nO, dO.toString(), BO, HO, QO)
            }));
          return () => {
            zO()
          }
        }(BO, yO, LO), VO = !0 === LO.captureFetchSynchronously ? function(OO, yO, EO) {
          if (!EO.initiatorTypes.includes("fetch")) return () => {};
          const kO = wz("request", EO.recordHeaders),
            LO = wz("response", EO.recordHeaders),
            nO = NL(yO, "fetch", (nO => function(dO, BO) {
              let HO;
              try {
                HO = new Request(dO, BO)
              } catch (OO) {
                Hz.error("Failed to instrument fetch for network capture", OO);
                try {
                  return Promise.resolve(nO(dO, BO))
                } catch (OO) {
                  return new Promise(((EO, kO) => kO(OO)))
                }
              }
              const QO = {};
              let hO, VO;
              const tO = zO((function*() {
                  try {
                    const OO = {};
                    HO.headers.forEach(((yO, EO) => {
                      OO[EO] = yO
                    })), kO && (QO.requestHeaders = OO), !Gz(null == BO ? void 0 : BO.body) && Uz({
                      type: "request",
                      headers: OO,
                      url: dO,
                      recordBody: EO.recordBody
                    }) && (QO.requestBody = yield jz({
                      r: HO,
                      options: EO,
                      url: dO
                    }))
                  } catch (OO) {
                    Hz.error("Failed to record fetch request for network capture", OO)
                  }
                }))(),
                gO = (wO = zO((function*(OO) {
                  try {
                    const yO = {};
                    OO.headers.forEach(((OO, EO) => {
                      yO[EO] = OO
                    })), LO && (QO.responseHeaders = yO), Uz({
                      type: "response",
                      headers: yO,
                      url: dO,
                      recordBody: EO.recordBody
                    }) && (QO.responseBody = yield oz({
                      r: OO,
                      options: EO,
                      url: dO
                    }))
                  } catch (OO) {
                    Hz.error("Failed to record fetch response for network capture", OO)
                  }
                })), function(OO) {
                  return wO.apply(this, arguments)
                });
              var wO;
              try {
                hO = yO.performance.now()
              } catch (OO) {}
              let bO;
              try {
                bO = bz(dO) ? nO(HO) : nO(dO, BO)
              } catch (OO) {
                bO = new Promise(((EO, kO) => kO(OO)))
              }
              const DO = Promise.resolve(bO).then((OO => {
                try {
                  VO = yO.performance.now()
                } catch (OO) {}
                return {
                  status: "fulfilled",
                  response: OO
                }
              }), (OO => ({
                status: "rejected",
                error: OO
              })));
              return zO((function*() {
                let EO;
                try {
                  yield tO;
                  const OO = yield DO;
                  if ("rejected" === OO.status) throw OO.error;
                  return EO = OO.response, yield gO(EO), EO
                } finally {
                  (kO = EO, Rz(yO, "fetch", HO.url, hO, VO).then((EO => {
                    OO({
                      requests: Fz(yO, {
                        entry: EO,
                        method: HO.method,
                        status: null == kO ? void 0 : kO.status,
                        networkRequest: QO,
                        start: hO,
                        end: VO,
                        url: HO.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var kO
              }))()
            }));
          return () => {
            nO()
          }
        }(BO, yO, LO) : function(OO, yO, EO) {
          if (!EO.initiatorTypes.includes("fetch")) return () => {};
          const kO = wz("request", EO.recordHeaders),
            LO = wz("response", EO.recordHeaders),
            nO = NL(yO, "fetch", (nO => function() {
              var dO = zO((function*(zO, dO) {
                let BO, HO;
                try {
                  BO = new Request(zO, dO)
                } catch (OO) {
                  return Hz.error("Failed to instrument fetch for network capture", OO), nO(zO, dO)
                }
                const QO = {};
                let hO, VO;
                try {
                  try {
                    const OO = {};
                    BO.headers.forEach(((yO, EO) => {
                      OO[EO] = yO
                    })), kO && (QO.requestHeaders = OO), !Gz(null == dO ? void 0 : dO.body) && Uz({
                      type: "request",
                      headers: OO,
                      url: zO,
                      recordBody: EO.recordBody
                    }) && (QO.requestBody = yield jz({
                      r: BO,
                      options: EO,
                      url: zO
                    }))
                  } catch (OO) {
                    Hz.error("Failed to record fetch request for network capture", OO)
                  }
                  hO = yO.performance.now(), HO = bz(zO) ? yield nO(BO): yield nO(zO, dO), VO = yO.performance.now();
                  try {
                    const OO = {};
                    HO.headers.forEach(((yO, EO) => {
                      OO[EO] = yO
                    })), LO && (QO.responseHeaders = OO), Uz({
                      type: "response",
                      headers: OO,
                      url: zO,
                      recordBody: EO.recordBody
                    }) && (QO.responseBody = yield oz({
                      r: HO,
                      options: EO,
                      url: zO
                    }))
                  } catch (OO) {
                    Hz.error("Failed to record fetch response for network capture", OO)
                  }
                  return HO
                } finally {
                  Rz(yO, "fetch", BO.url, hO, VO).then((EO => {
                    OO({
                      requests: Fz(yO, {
                        entry: EO,
                        method: BO.method,
                        status: null == HO ? void 0 : HO.status,
                        networkRequest: QO,
                        start: hO,
                        end: VO,
                        url: BO.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(OO, yO) {
                return dO.apply(this, arguments)
              }
            }()));
          return () => {
            nO()
          }
        }(BO, yO, LO)), lz = () => {
          nO = !1, null == HO || HO(), hO(), VO(), lz = null
        }, lz
      }
      const uz = "$replay_override_sampling",
        qz = "$replay_override_linked_flag",
        xz = "$replay_override_url_trigger",
        Nz = "$replay_override_event_trigger",
        Iz = "$session_is_sampled",
        Yz = "$session_recording_url_trigger_activated_session",
        Xz = "$session_recording_event_trigger_activated_session",
        az = "$posthog_sr_group_event_trigger_",
        Cz = "$posthog_sr_group_url_trigger_",
        Pz = "$sess_rec_flush_size",
        rz = "$sdk_debug_replay_event_trigger_status",
        Wz = "$sdk_debug_replay_linked_flag_trigger_status",
        Az = "$sdk_debug_replay_matched_recording_trigger_groups",
        ez = "$sdk_debug_replay_pending_trigger_conditions",
        Sz = "$sdk_debug_replay_remote_trigger_matching_config",
        Mz = "$sdk_debug_replay_trigger_groups_count",
        On = "$sdk_debug_replay_url_trigger_status",
        yn = "$sdk_debug_rrweb_attached",
        En = "$sdk_debug_rrweb_start_attempted",
        kn = "$session_recording_start_reason",
        Ln = "disabled",
        zn = "sampled",
        nn = "active",
        dn = "buffering",
        Bn = "paused",
        Hn = "rrweb_error",
        Qn = "trigger_activated",
        hn = "trigger_pending",
        Vn = "trigger_disabled";

      function tn(OO, yO, EO, kO, LO, zO) {
        return 0 === yO ? Vn : (null == OO ? void 0 : OO.get_property(EO ? kO + EO : LO)) === zO ? Qn : hn
      }

      function gn(OO, yO, EO) {
        return yO.some((yO => {
          var kO;
          return "regex" === yO.matching && (null !== (kO = null == EO ? void 0 : EO.get(yO.url)) && void 0 !== kO ? kO : new RegExp(yO.url)).test(OO)
        }))
      }

      function wn(OO) {
        return OO.includes("trigger_activated") ? Qn : OO.includes("trigger_pending") ? hn : Vn
      }

      function bn(OO) {
        const yO = new Set(OO);
        switch (yO.delete(Vn), yO.size) {
          case 0:
            return Vn;
          case 1:
            return Array.from(yO)[0];
          default:
            return hn
        }
      }
      var Dn = class {
          constructor(OO) {
            this.q = OO
          }
          triggerStatus(OO) {
            return wn(this.q.map((yO => yO.triggerStatus(OO))))
          }
          triggerStatusNoSideEffects(OO) {
            return wn(this.q.map((yO => yO.triggerStatusNoSideEffects(OO))))
          }
          stop() {
            this.q.forEach((OO => OO.stop()))
          }
        },
        Un = class {
          constructor(OO) {
            this.q = OO
          }
          triggerStatus(OO) {
            return bn(this.q.map((yO => yO.triggerStatus(OO))))
          }
          triggerStatusNoSideEffects(OO) {
            return bn(this.q.map((yO => yO.triggerStatusNoSideEffects(OO))))
          }
          stop() {
            this.q.forEach((OO => OO.stop()))
          }
        },
        Rn = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return Qn
          }
          stop() {}
        };
      const Kn = OO => "sessionRecording" in OO;
      var cn = class {
          constructor(OO, yO) {
            this._instance = OO, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = yO
          }
          onConfig(OO) {
            var yO, EO;
            this.j = (Kn(OO) ? hL(OO.sessionRecording) ? null === (yO = OO.sessionRecording) || void 0 === yO ? void 0 : yO.urlTriggers : [] : null == OO ? void 0 : OO.urlTriggers) || [], this.B = (Kn(OO) ? hL(OO.sessionRecording) ? null === (EO = OO.sessionRecording) || void 0 === EO ? void 0 : EO.urlBlocklist : [] : null == OO ? void 0 : OO.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const OO of this.j)
              if ("regex" === OO.matching && !this.H.has(OO.url)) try {
                this.H.set(OO.url, new RegExp(OO.url))
              } catch (yO) {
                sL.error("Invalid URL trigger regex pattern:", OO.url, yO)
              }
            for (const OO of this.B)
              if ("regex" === OO.matching && !this.U.has(OO.url)) try {
                this.U.set(OO.url, new RegExp(OO.url))
              } catch (yO) {
                sL.error("Invalid URL blocklist regex pattern:", OO.url, yO)
              }
          }
          onRemoteConfig(OO) {
            this.onConfig(OO)
          }
          Z(OO) {
            return tn(this._instance, this.j.length, this.V, Cz, Yz, OO)
          }
          triggerStatus(OO) {
            const yO = this.triggerStatusNoSideEffects(OO);
            return this._instance.register_for_session({
              [On]: yO
            }), yO
          }
          triggerStatusNoSideEffects(OO) {
            return this.Z(OO)
          }
          isCurrentUrlBlocked() {
            const OO = YL(this._instance);
            if (!OO) return !1;
            try {
              return gn(OO, this.B, this.U)
            } catch (OO) {
              return !0
            }
          }
          checkUrlBlocklist(OO, yO) {
            const EO = YL(this._instance);
            if (!EO) return;
            if (EO === this.W) return;
            this.W = EO;
            const kO = this.urlBlocked,
              LO = gn(EO, this.B, this.U);
            kO && LO || (LO && !kO ? OO() : !LO && kO && yO())
          }
          checkUrlTriggerConditions(OO, yO, EO, kO) {
            const LO = YL(this._instance);
            if (!LO) return;
            if (LO === this.W) return;
            this.W = LO;
            const zO = this.urlBlocked,
              nO = gn(LO, this.B, this.U);
            nO && !zO ? OO() : !nO && zO && yO();
            const dO = this.Z(kO) === Qn,
              BO = gn(LO, this.j, this.H);
            !dO && BO && EO("url", LO)
          }
          stop() {
            this.W = ""
          }
        },
        Fn = class {
          constructor(OO) {
            this._instance = OO, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const OO = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [Wz]: OO
            }), OO
          }
          triggerStatusNoSideEffects() {
            let OO = hn;
            return wL(this.linkedFlag) && (OO = Vn), this.linkedFlagSeen && (OO = Qn), OO
          }
          onConfig(OO, yO) {
            var EO;
            if (this.linkedFlag = (Kn(OO) ? hL(OO.sessionRecording) ? null === (EO = OO.sessionRecording) || void 0 === EO ? void 0 : EO.linkedFlag : null : null == OO ? void 0 : OO.linkedFlag) || null, !wL(this.linkedFlag) && !this.linkedFlagSeen) {
              const OO = tL(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                EO = tL(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((kO, LO) => {
                let zO = !1;
                if (hL(LO) && OO in LO) {
                  const yO = LO[OO];
                  zO = DL(yO) ? !0 === yO : EO ? yO === EO : !!yO
                }
                const nO = zO && !this.linkedFlagSeen;
                this.linkedFlagSeen = zO, nO && yO(OO, EO)
              }))
            }
          }
          onRemoteConfig(OO, yO) {
            this.onConfig(OO, yO)
          }
          stop() {
            this.J()
          }
        },
        fn = class {
          constructor(OO, yO) {
            this._instance = OO, this.K = [], this.V = yO
          }
          onConfig(OO) {
            var yO;
            this.K = (Kn(OO) ? hL(OO.sessionRecording) ? null === (yO = OO.sessionRecording) || void 0 === yO ? void 0 : yO.eventTriggers : [] : null == OO ? void 0 : OO.eventTriggers) || []
          }
          onRemoteConfig(OO) {
            this.onConfig(OO)
          }
          X(OO) {
            return tn(this._instance, this.K.length, this.V, az, Xz, OO)
          }
          triggerStatus(OO) {
            const yO = this.triggerStatusNoSideEffects(OO);
            return this._instance.register_for_session({
              [rz]: yO
            }), yO
          }
          triggerStatusNoSideEffects(OO) {
            return this.X(OO)
          }
          checkEventTriggerConditions(OO, yO, EO) {
            if (0 === this.K.length) return;
            const kO = this.X(EO) === Qn,
              LO = this.K.includes(OO);
            !kO && LO && yO("event", OO)
          }
          stop() {}
        },
        Gn = class {
          constructor(OO, yO, EO) {
            if (this._instance = OO, this.group = yO, this.Y = new cn(OO, yO.id), this.tt = new fn(OO, yO.id), this.et = new Fn(OO), yO.conditions.events && yO.conditions.events.length > 0 || yO.conditions.urls && yO.conditions.urls.length > 0 || yO.conditions.flag) {
              const OO = (yO.conditions.events || []).map((OO => OO.name)),
                kO = {
                  urlTriggers: yO.conditions.urls || [],
                  eventTriggers: OO,
                  linkedFlag: yO.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(kO), this.tt.onConfig(kO), this.et.onConfig(kO, EO);
              const LO = [this.tt, this.Y, this.et];
              this.nt = "any" === yO.conditions.matchType ? new Dn(LO) : new Un(LO)
            } else this.nt = new Rn
          }
          triggerStatus(OO) {
            return this.nt.triggerStatus(OO)
          }
          triggerStatusNoSideEffects(OO) {
            return this.nt.triggerStatusNoSideEffects(OO)
          }
          getPendingTriggerConditions(OO) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(OO) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(OO)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(OO)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((OO => {
              let {
                status: yO
              } = OO;
              return yO === hn
            })).map((OO => {
              let {
                label: yO
              } = OO;
              return yO
            }))
          }
          checkEventTriggerConditions(OO, yO, EO) {
            this.tt.checkEventTriggerConditions(OO, yO, EO)
          }
          checkUrlTriggerConditions(OO, yO, EO, kO) {
            this.Y.checkUrlTriggerConditions(OO, yO, EO, kO)
          }
          activateTrigger(OO, yO) {
            var EO;
            const kO = "url" === OO ? Cz + this.group.id : az + this.group.id;
            null === (EO = this._instance.persistence) || void 0 === EO || EO.register({
              [kO]: yO
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function Zn(OO) {
        if (OO.rrwebError) return Hn;
        if (!OO.receivedFlags) return dn;
        if (!OO.isRecordingEnabled) return Ln;
        if (OO.urlTriggerMatching.urlBlocked) return Bn;
        const yO = !0 === OO.isSampled,
          EO = new Dn([OO.eventTriggerMatching, OO.urlTriggerMatching, OO.linkedFlagMatching]).triggerStatus(OO.sessionId);
        return yO ? zn : "trigger_activated" === EO ? nn : "trigger_pending" === EO ? dn : !1 === OO.isSampled ? Ln : nn
      }

      function vn(OO) {
        if (OO.rrwebError) return Hn;
        if (!OO.receivedFlags) return dn;
        if (!OO.isRecordingEnabled) return Ln;
        if (OO.urlTriggerMatching.urlBlocked) return Bn;
        const yO = new Un([OO.eventTriggerMatching, OO.urlTriggerMatching, OO.linkedFlagMatching]).triggerStatus(OO.sessionId),
          EO = yO !== Vn,
          kO = DL(OO.isSampled);
        return EO && "trigger_pending" === yO ? dn : EO && "trigger_disabled" === yO || kO && !OO.isSampled ? Ln : !0 === OO.isSampled ? zn : nn
      }

      function Jn() {
        const OO = [];
        return function(yO, EO) {
          if (hL(EO) || HL(EO)) {
            for (; OO.length > 0 && OO[OO.length - 1] !== this;) OO.pop();
            return OO.includes(EO) ? "[Circular]" : (OO.push(EO), EO)
          }
          return EO
        }
      }

      function pn(OO) {
        try {
          const yO = JSON.stringify(OO, Jn());
          return yO ? new Blob([yO]).size : 0
        } catch (OO) {
          return -1
        }
      }

      function mn(OO) {
        if (gL(OO)) return 4;
        if (VL(OO)) return 0;
        switch (typeof OO) {
          case "string":
            return OO.length + 2;
          case "number":
            return String(OO).length;
          case "boolean":
            return OO ? 4 : 5;
          case "object": {
            if (HL(OO)) {
              let yO = 2;
              for (let EO = 0; OO.length > EO; EO++) {
                EO > 0 && (yO += 1);
                const kO = OO[EO];
                yO += VL(kO) || gL(kO) ? 4 : mn(kO)
              }
              return yO
            }
            const yO = OO;
            let EO = 2,
              kO = !0;
            for (const OO in yO) {
              if (!{}.hasOwnProperty.call(yO, OO)) continue;
              const LO = yO[OO];
              VL(LO) || (kO || (EO += 1), kO = !1, EO += OO.length + 3 + mn(LO))
            }
            return EO
          }
          default:
            return 0
        }
      }

      function jn(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (OO.size >= yO && OO.data.length > 1) {
          const yO = Math.floor(OO.data.length / 2),
            EO = OO.sizes.slice(0, yO),
            kO = OO.sizes.slice(yO);
          return [jn({
            size: EO.reduce(((OO, yO) => OO + yO), 0),
            data: OO.data.slice(0, yO),
            sizes: EO,
            sessionId: OO.sessionId,
            windowId: OO.windowId
          }), jn({
            size: kO.reduce(((OO, yO) => OO + yO), 0),
            data: OO.data.slice(yO),
            sizes: kO,
            sessionId: OO.sessionId,
            windowId: OO.windowId
          })].flatMap((OO => OO))
        }
        return [OO]
      }
      var sn = Uint8Array,
        Tn = Uint16Array,
        un = Uint32Array,
        qn = new sn([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        xn = new sn([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        Nn = new sn([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        In = function(OO, yO) {
          for (var EO = new Tn(31), kO = 0; 31 > kO; ++kO) EO[kO] = yO += 1 << OO[kO - 1];
          var LO = new un(EO[30]);
          for (kO = 1; 30 > kO; ++kO)
            for (var zO = EO[kO]; EO[kO + 1] > zO; ++zO) LO[zO] = zO - EO[kO] << 5 | kO;
          return [EO, LO]
        },
        Yn = In(qn, 2),
        Xn = Yn[1];
      Yn[0][28] = 258, Xn[258] = 28;
      for (var an = In(xn, 0)[1], Cn = new Tn(32768), Pn = 0; 32768 > Pn; ++Pn) {
        var rn = (43690 & Pn) >>> 1 | (21845 & Pn) << 1;
        Cn[Pn] = ((65280 & (rn = (61680 & (rn = (52428 & rn) >>> 2 | (13107 & rn) << 2)) >>> 4 | (3855 & rn) << 4)) >>> 8 | (255 & rn) << 8) >>> 1
      }
      var Wn = function(OO, yO, EO) {
          for (var kO = OO.length, LO = 0, zO = new Tn(yO); kO > LO; ++LO) ++zO[OO[LO] - 1];
          var nO, dO = new Tn(yO);
          for (LO = 0; yO > LO; ++LO) dO[LO] = dO[LO - 1] + zO[LO - 1] << 1;
          if (EO) {
            nO = new Tn(1 << yO);
            var BO = 15 - yO;
            for (LO = 0; kO > LO; ++LO)
              if (OO[LO])
                for (var HO = LO << 4 | OO[LO], QO = yO - OO[LO], hO = dO[OO[LO] - 1]++ << QO, VO = hO | (1 << QO) - 1; VO >= hO; ++hO) nO[Cn[hO] >>> BO] = HO
          } else
            for (nO = new Tn(kO), LO = 0; kO > LO; ++LO) nO[LO] = Cn[dO[OO[LO] - 1]++] >>> 15 - OO[LO];
          return nO
        },
        An = new sn(288);
      for (Pn = 0; 144 > Pn; ++Pn) An[Pn] = 8;
      for (Pn = 144; 256 > Pn; ++Pn) An[Pn] = 9;
      for (Pn = 256; 280 > Pn; ++Pn) An[Pn] = 7;
      for (Pn = 280; 288 > Pn; ++Pn) An[Pn] = 8;
      var en = new sn(32);
      for (Pn = 0; 32 > Pn; ++Pn) en[Pn] = 5;
      var Sn = Wn(An, 9, 0),
        Mn = Wn(en, 5, 0),
        Od = function(OO) {
          return (OO / 8 | 0) + (7 & OO && 1)
        },
        yd = function(OO, yO, EO) {
          (null == yO || 0 > yO) && (yO = 0), (null == EO || EO > OO.length) && (EO = OO.length);
          var kO = new(OO instanceof Tn ? Tn : OO instanceof un ? un : sn)(EO - yO);
          return kO.set(OO.subarray(yO, EO)), kO
        },
        Ed = function(OO, yO, EO) {
          var kO = yO / 8 | 0;
          OO[kO] |= EO <<= 7 & yO, OO[kO + 1] |= EO >>> 8
        },
        kd = function(OO, yO, EO) {
          var kO = yO / 8 | 0;
          OO[kO] |= EO <<= 7 & yO, OO[kO + 1] |= EO >>> 8, OO[kO + 2] |= EO >>> 16
        },
        Ld = function(OO, yO) {
          for (var EO = [], kO = 0; OO.length > kO; ++kO) OO[kO] && EO.push({
            s: kO,
            f: OO[kO]
          });
          var LO = EO.length,
            zO = EO.slice();
          if (!LO) return [new sn(0), 0];
          if (1 == LO) {
            var nO = new sn(EO[0].s + 1);
            return nO[EO[0].s] = 1, [nO, 1]
          }
          EO.sort((function(OO, yO) {
            return OO.f - yO.f
          })), EO.push({
            s: -1,
            f: 25001
          });
          var dO = EO[0],
            BO = EO[1],
            HO = 0,
            QO = 1,
            hO = 2;
          for (EO[0] = {
              s: -1,
              f: dO.f + BO.f,
              l: dO,
              r: BO
            }; QO != LO - 1;) dO = EO[EO[hO].f > EO[HO].f ? HO++ : hO++], BO = EO[HO != QO && EO[hO].f > EO[HO].f ? HO++ : hO++], EO[QO++] = {
            s: -1,
            f: dO.f + BO.f,
            l: dO,
            r: BO
          };
          var VO = zO[0].s;
          for (kO = 1; LO > kO; ++kO) zO[kO].s > VO && (VO = zO[kO].s);
          var tO = new Tn(VO + 1),
            gO = zd(EO[QO - 1], tO, 0);
          if (gO > yO) {
            kO = 0;
            var wO = 0,
              bO = gO - yO,
              DO = 1 << bO;
            for (zO.sort((function(OO, yO) {
                return tO[yO.s] - tO[OO.s] || OO.f - yO.f
              })); LO > kO; ++kO) {
              var UO = zO[kO].s;
              if (yO >= tO[UO]) break;
              wO += DO - (1 << gO - tO[UO]), tO[UO] = yO
            }
            for (wO >>>= bO; wO > 0;) {
              var RO = zO[kO].s;
              yO > tO[RO] ? wO -= 1 << yO - tO[RO]++ - 1 : ++kO
            }
            for (; kO >= 0 && wO; --kO) {
              var KO = zO[kO].s;
              tO[KO] == yO && (--tO[KO], ++wO)
            }
            gO = yO
          }
          return [new sn(tO), gO]
        },
        zd = function(OO, yO, EO) {
          return -1 == OO.s ? Math.max(zd(OO.l, yO, EO + 1), zd(OO.r, yO, EO + 1)) : yO[OO.s] = EO
        },
        nd = function(OO) {
          for (var yO = OO.length; yO && !OO[--yO];);
          for (var EO = new Tn(++yO), kO = 0, LO = OO[0], zO = 1, nO = function(OO) {
              EO[kO++] = OO
            }, dO = 1; yO >= dO; ++dO)
            if (OO[dO] == LO && dO != yO) ++zO;
            else {
              if (!LO && zO > 2) {
                for (; zO > 138; zO -= 138) nO(32754);
                zO > 2 && (nO(zO > 10 ? zO - 11 << 5 | 28690 : zO - 3 << 5 | 12305), zO = 0)
              } else if (zO > 3) {
                for (nO(LO), --zO; zO > 6; zO -= 6) nO(8304);
                zO > 2 && (nO(zO - 3 << 5 | 8208), zO = 0)
              }
              for (; zO--;) nO(LO);
              zO = 1, LO = OO[dO]
            } return [EO.subarray(0, kO), yO]
        },
        dd = function(OO, yO) {
          for (var EO = 0, kO = 0; yO.length > kO; ++kO) EO += OO[kO] * yO[kO];
          return EO
        },
        Bd = function(OO, yO, EO) {
          var kO = EO.length,
            LO = Od(yO + 2);
          OO[LO] = 255 & kO, OO[LO + 1] = kO >>> 8, OO[LO + 2] = 255 ^ OO[LO], OO[LO + 3] = 255 ^ OO[LO + 1];
          for (var zO = 0; kO > zO; ++zO) OO[LO + zO + 4] = EO[zO];
          return 8 * (LO + 4 + kO)
        },
        Hd = function(OO, yO, EO, kO, LO, zO, nO, dO, BO, HO, QO) {
          Ed(yO, QO++, EO), ++LO[256];
          for (var hO = Ld(LO, 15), VO = hO[0], tO = hO[1], gO = Ld(zO, 15), wO = gO[0], bO = gO[1], DO = nd(VO), UO = DO[0], RO = DO[1], KO = nd(wO), cO = KO[0], FO = KO[1], fO = new Tn(19), GO = 0; UO.length > GO; ++GO) fO[31 & UO[GO]]++;
          for (GO = 0; cO.length > GO; ++GO) fO[31 & cO[GO]]++;
          for (var ZO = Ld(fO, 7), vO = ZO[0], JO = ZO[1], pO = 19; pO > 4 && !vO[Nn[pO - 1]]; --pO);
          var mO, jO, sO, oO, iO = HO + 5 << 3,
            lO = dd(LO, An) + dd(zO, en) + nO,
            TO = dd(LO, VO) + dd(zO, wO) + nO + 14 + 3 * pO + dd(fO, vO) + (2 * fO[16] + 3 * fO[17] + 7 * fO[18]);
          if (lO >= iO && TO >= iO) return Bd(yO, QO, OO.subarray(BO, BO + HO));
          if (Ed(yO, QO, 1 + (lO > TO)), QO += 2, lO > TO) {
            mO = Wn(VO, tO, 0), jO = VO, sO = Wn(wO, bO, 0), oO = wO;
            var uO = Wn(vO, JO, 0);
            for (Ed(yO, QO, RO - 257), Ed(yO, QO + 5, FO - 1), Ed(yO, QO + 10, pO - 4), QO += 14, GO = 0; pO > GO; ++GO) Ed(yO, QO + 3 * GO, vO[Nn[GO]]);
            QO += 3 * pO;
            for (var qO = [UO, cO], xO = 0; 2 > xO; ++xO) {
              var NO = qO[xO];
              for (GO = 0; NO.length > GO; ++GO) Ed(yO, QO, uO[IO = 31 & NO[GO]]), QO += vO[IO], IO > 15 && (Ed(yO, QO, NO[GO] >>> 5 & 127), QO += NO[GO] >>> 12)
            }
          } else mO = Sn, jO = An, sO = Mn, oO = en;
          for (GO = 0; dO > GO; ++GO)
            if (kO[GO] > 255) {
              var IO;
              kd(yO, QO, mO[257 + (IO = kO[GO] >>> 18 & 31)]), QO += jO[IO + 257], IO > 7 && (Ed(yO, QO, kO[GO] >>> 23 & 31), QO += qn[IO]);
              var YO = 31 & kO[GO];
              kd(yO, QO, sO[YO]), QO += oO[YO], YO > 3 && (kd(yO, QO, kO[GO] >>> 5 & 8191), QO += xn[YO])
            } else kd(yO, QO, mO[kO[GO]]), QO += jO[kO[GO]];
          return kd(yO, QO, mO[256]), QO + jO[256]
        },
        Qd = new un([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        hd = (new sn(0), function() {
          for (var OO = new un(256), yO = 0; 256 > yO; ++yO) {
            for (var EO = yO, kO = 9; --kO;) EO = (1 & EO && 3988292384) ^ EO >>> 1;
            OO[yO] = EO
          }
          return OO
        }()),
        Vd = function(OO, yO, EO) {
          for (; EO; ++yO) OO[yO] = EO, EO >>>= 8
        };

      function td(OO, yO) {
        var EO = "";
        if (!yO && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(OO);
        for (var kO = 0; OO.length > kO;) {
          var LO = OO[kO++];
          128 > LO || yO ? EO += String.fromCharCode(LO) : 224 > LO ? EO += String.fromCharCode((31 & LO) << 6 | 63 & OO[kO++]) : 240 > LO ? EO += String.fromCharCode((15 & LO) << 12 | (63 & OO[kO++]) << 6 | 63 & OO[kO++]) : (LO = ((15 & LO) << 18 | (63 & OO[kO++]) << 12 | (63 & OO[kO++]) << 6 | 63 & OO[kO++]) - 65536, EO += String.fromCharCode(55296 | LO >> 10, 56320 | 1023 & LO))
        }
        return EO
      }
      var gd = class {
        constructor(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var EO, kO, LO, zO;
          this._rrweb = OO, this.it = yO, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const OO = Date.now(),
              yO = OO - this.ot;
            yO > 0 ? (this.ct = Math.min(this.dt, this.ct + yO / 1e3 * this.ht), this.ot = OO) : this.ot = OO
          }, this.ft = OO => {
            if (!this.rt[OO]) {
              var yO, EO;
              this.rt[OO] = !0;
              const kO = this.vt(OO);
              null === (yO = (EO = this.it).onBlockedNode) || void 0 === yO || yO.call(EO, OO, kO)
            }
          }, this.yt = OO => {
            const yO = this.vt(OO);
            if ("svg" !== (null == yO ? void 0 : yO.nodeName) && yO instanceof Element) {
              const OO = yO.closest("svg");
              if (OO) return [this._rrweb.mirror.getId(OO), OO]
            }
            return [OO, yO]
          }, this.vt = OO => this._rrweb.mirror.mN(OO), this.bt = OO => {
            var yO, EO, kO, LO, zO, nO, dO, BO;
            return (null !== (yO = null === (EO = OO.removes) || void 0 === EO ? void 0 : EO.length) && void 0 !== yO ? yO : 0) + (null !== (kO = null === (LO = OO.attributes) || void 0 === LO ? void 0 : LO.length) && void 0 !== kO ? kO : 0) + (null !== (zO = null === (nO = OO.texts) || void 0 === nO ? void 0 : nO.length) && void 0 !== zO ? zO : 0) + (null !== (dO = null === (BO = OO.adds) || void 0 === BO ? void 0 : BO.length) && void 0 !== dO ? dO : 0)
          }, this.throttleMutations = OO => {
            if (3 !== OO.type || 0 !== OO.data.source) return OO;
            const yO = OO.data,
              EO = this.bt(yO);
            if (yO.attributes) {
              const OO = yO.attributes.length;
              yO.attributes = yO.attributes.filter((OO => {
                const [yO] = this.yt(OO.id);
                return !this.wt.consumeRateLimit(yO) && OO
              }));
              const EO = OO - yO.attributes.length;
              var kO, LO;
              EO > 0 && (null === (kO = (LO = this.it).onDroppedAttributeMutations) || void 0 === kO || kO.call(LO, EO))
            }
            const zO = this.bt(yO);
            if (0 === zO && EO !== zO) return;
            if (this.kt) return OO;
            this.ut();
            const nO = mn(OO);
            var dO, BO;
            return nO > this.ct ? (null === (dO = (BO = this.it).onDroppedOversizedMutation) || void 0 === dO || dO.call(BO, nO), void this._t()) : (this.ct -= nO, OO)
          }, this._t = () => {
            if (this.St) return;
            const OO = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var OO, yO;
              this.St = void 0, this.st = Date.now(), null === (OO = (yO = this.it).requestFullSnapshot) || void 0 === OO || OO.call(yO)
            }), OO)
          }, this.wt = new KL({
            bucketSize: null !== (EO = this.it.bucketSize) && void 0 !== EO ? EO : 100,
            refillRate: null !== (kO = this.it.refillRate) && void 0 !== kO ? kO : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: sL
          }), this.dt = null !== (LO = this.it.bytesBucketSize) && void 0 !== LO ? LO : 0, this.ht = null !== (zO = this.it.bytesRefillRate) && void 0 !== zO ? zO : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const nO = this.it.resyncIntervalMs;
          this.xt = bL(nO) && Number.isFinite(nO) && nO > 0 ? nO : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(OO) {
        return 0 > OO ? Math.ceil(OO) : Math.floor(OO)
      }), Number.isInteger || (Number.isInteger = function(OO) {
        return bL(OO) && isFinite(OO) && Math.floor(OO) === OO
      }), OL && !VL(OL.crypto) && crypto;
      let wd = null;
      const bd = {
        At() {
          if (!gL(wd)) return wd;
          if (wd = !0, VL(OL)) wd = !1;
          else try {
            const OO = "__support__";
            bd.$t(OO, "xyz"), '"xyz"' !== bd.Ot(OO) && (wd = !1), bd.Pt(OO)
          } catch (OO) {
            wd = !1
          }
          return wd
        },
        Lt(OO) {
          sL.error("sessionStorage error: ", OO)
        },
        Ot(OO) {
          try {
            return null == OL ? void 0 : OL.sessionStorage.getItem(OO)
          } catch (OO) {
            bd.Lt(OO)
          }
          return null
        },
        Dt(OO) {
          try {
            return JSON.parse(bd.Ot(OO)) || null
          } catch (OO) {}
          return null
        },
        $t(OO, yO) {
          try {
            return null == OL || OL.sessionStorage.setItem(OO, JSON.stringify(yO)), !0
          } catch (OO) {
            bd.Lt(OO)
          }
          return !1
        },
        Pt(OO) {
          try {
            null == OL || OL.sessionStorage.removeItem(OO)
          } catch (OO) {
            bd.Lt(OO)
          }
        }
      };
      mL.DEBUG = !1, mL.LIB_VERSION = "1.438.7", mL.LIB_NAME = "web";
      var Dd = mL,
        Ud = class {
          constructor(OO) {
            if (!OO.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = OO.get_property.bind(OO), this.Nt = OO.persistence.set_property.bind(OO.persistence)
          }
          trackSize(OO, yO) {
            this.Nt(Pz, {
              sessionId: OO,
              size: this.currentTrackedSize(OO) + yO
            })
          }
          currentTrackedSize(OO) {
            const yO = this.Ft(Pz);
            return hL(EO = yO) && tL(EO.sessionId) && bL(EO.size) && yO.sessionId === OO ? yO.size : 0;
            var EO
          }
        };

      function Rd(OO, yO) {
        return function(OO) {
          let yO = 0;
          for (let EO = 0; OO.length > EO; EO++) yO = (yO << 5) - yO + OO.charCodeAt(EO), yO |= 0;
          return Math.abs(yO)
        }(OO) % 100 < RL(100 * yO, 0, 100, sL)
      }
      const Kd = (OO, yO) => {
          if (!(OO => {
              try {
                new RegExp(OO)
              } catch (OO) {
                return !1
              }
              return !0
            })(yO)) return !1;
          try {
            return new RegExp(yO).test(OO)
          } catch (OO) {
            return !1
          }
        },
        cd = OO => OO.toLowerCase(),
        Fd = {
          exact: (OO, yO) => yO.some((yO => OO.some((OO => yO === OO)))),
          is_not: (OO, yO) => yO.every((yO => OO.every((OO => yO !== OO)))),
          regex: (OO, yO) => yO.some((yO => OO.some((OO => Kd(yO, OO))))),
          not_regex: (OO, yO) => yO.every((yO => OO.every((OO => !Kd(yO, OO))))),
          icontains: (OO, yO) => yO.map(cd).some((yO => OO.map(cd).some((OO => yO.includes(OO))))),
          not_icontains: (OO, yO) => yO.map(cd).every((yO => OO.map(cd).every((OO => !yO.includes(OO))))),
          gt: (OO, yO) => yO.some((yO => {
            const EO = parseFloat(yO);
            return !isNaN(EO) && OO.some((OO => EO > parseFloat(OO)))
          })),
          lt: (OO, yO) => yO.some((yO => {
            const EO = parseFloat(yO);
            return !isNaN(EO) && OO.some((OO => EO < parseFloat(OO)))
          }))
        },
        fd = new Set(["is_not", "not_icontains", "not_regex"]);

      function Gd(OO, yO, EO) {
        return !OO || 0 === OO.length || OO.every((OO => {
          const kO = "person" === OO.type ? EO : yO,
            LO = null == kO ? void 0 : kO[OO.key],
            zO = OO.operator || "exact";
          if (VL(LO) || gL(LO)) return fd.has(zO);
          const nO = Fd[zO];
          return !!nO && !VL(OO.value) && !gL(OO.value) && nO(HL(OO.value) ? OO.value.map(String) : [String(OO.value)], HL(LO) ? LO.map(String) : [String(LO)])
        }))
      }
      const Zd = oL("[SessionRecording]");

      function vd(OO, yO) {
        return yO ? OO : "!" + OO
      }

      function Jd(OO, yO) {
        return OO === yO || OO !== "!" + yO && null
      }
      var pd = class {
          constructor(OO, yO, EO, kO, LO, zO, nO) {
            this._instance = OO, this.Y = yO, this.tt = EO, this.et = kO, this.qt = LO, this.jt = zO, this.Bt = nO, this.zt = null, this.Ht = vn
          }
          onRemoteConfig(OO) {
            this.zt = bL(OO.sampleRate) ? OO.sampleRate : null, "any" === OO.triggerMatchType ? (this.Ut = new Dn([this.tt, this.Y]), this.Ht = Zn) : (this.Ut = new Un([this.tt, this.Y]), this.Ht = vn), this._instance.register_for_session({
              [Sz]: OO.triggerMatchType
            }), this.Y.onConfig(OO), this.tt.onConfig(OO), this.et.onConfig(OO, ((OO, yO) => {
              this.qt("linked_flag_matched", {
                flag: OO,
                variant: yO
              }), this.Bt()
            }))
          }
          getStatus(OO) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: OO.isSampled,
              rrwebError: OO.rrwebError,
              urlTriggerMatching: OO.urlTriggerMatching,
              eventTriggerMatching: OO.eventTriggerMatching,
              linkedFlagMatching: OO.linkedFlagMatching,
              sessionId: OO.sessionId
            })
          }
          getMinimumDuration(OO) {
            const yO = this._instance.get_property("$session_recording_remote_config"),
              EO = null == yO ? void 0 : yO.minimumDurationMilliseconds;
            return bL(EO) ? EO : null
          }
          checkUrlTriggers(OO, yO, EO, kO) {
            this.Y.checkUrlTriggerConditions(yO, EO, kO, OO)
          }
          setupEventTriggerListeners(OO, yO, EO) {
            if (0 !== this.tt.K.length && wL(this.Wt)) return this.Wt = OO((OO => {
              try {
                this.tt.checkEventTriggerConditions(OO.event, EO, yO)
              } catch (OO) {
                Zd.error("Could not activate event trigger", OO)
              }
            })), this.Wt
          }
          makeSamplingDecisions(OO) {
            var yO;
            const EO = this.zt;
            var kO, LO;
            if (!bL(EO)) return null === (kO = this._instance.persistence) || void 0 === kO || kO.unregister("$session_is_sampled"), void(null === (LO = this._instance.persistence) || void 0 === LO || LO.unregister("$replay_sample_rate"));
            const zO = this._instance.get_property(Iz),
              nO = this._instance.get_property("$replay_sample_rate"),
              dO = Jd(zO, OO),
              BO = bL(nO) && nO !== EO,
              HO = VL(nO) && zO === OO,
              QO = BO || HO || !DL(dO),
              hO = QO ? Rd(OO, EO) : dO;
            QO && (hO ? this.qt("sampled") : Zd.warn(`Sample rate (${EO}) has determined that this sessionId (${OO}) will not be sent to the server.`)), null === (yO = this._instance.persistence) || void 0 === yO || yO.register({
              $session_is_sampled: vd(OO, hO),
              $replay_sample_rate: gL(nO) && zO === OO ? null : EO
            })
          }
          ensureSamplingDecision(OO) {
            if (!bL(this.zt)) return;
            const yO = this._instance.get_property(Iz);
            DL(Jd(yO, OO)) || this.makeSamplingDecisions(OO)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var OO, yO, EO, kO, LO;
            null === (OO = this._instance.persistence) || void 0 === OO || OO.unregister("$session_recording_event_trigger_activated_session"), null === (yO = this._instance.persistence) || void 0 === yO || yO.unregister("$session_recording_url_trigger_activated_session"), null === (EO = this._instance.persistence) || void 0 === EO || EO.unregister("$session_is_sampled"), null === (kO = this._instance.persistence) || void 0 === kO || kO.unregister("$replay_sample_rate"), null === (LO = this._instance.persistence) || void 0 === LO || LO.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(OO) {}
          hasPendingTriggers(OO) {
            var yO;
            return (null === (yO = this.Ut) || void 0 === yO ? void 0 : yO.triggerStatus(OO)) === hn
          }
          getPendingTriggerConditions(OO) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(OO)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(OO)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((OO => {
              let {
                status: yO
              } = OO;
              return yO === hn
            })).map((OO => {
              let {
                label: yO
              } = OO;
              return yO
            }))
          }
          stop() {
            var OO;
            null === (OO = this.Wt) || void 0 === OO || OO.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        md = class {
          constructor(OO, yO, EO, kO, LO) {
            this._instance = OO, this.Y = yO, this.qt = EO, this.Vt = kO, this.Bt = LO, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(OO) {
            OO.triggerGroups && 0 !== OO.triggerGroups.length ? (this.Jt(OO.triggerGroups), this._instance.register_for_session({
              [Sz]: "v2_trigger_groups",
              [Mz]: OO.triggerGroups.length
            }), this.Y.onConfig(OO)) : Zd.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(OO) {
            return function(OO) {
              if (OO.rrwebError) return Hn;
              if (!OO.receivedFlags) return dn;
              if (!OO.isRecordingEnabled) return Ln;
              if (OO.urlTriggerMatching.urlBlocked) return Bn;
              const yO = OO.triggerGroupMatchers,
                EO = OO.triggerGroupSamplingResults;
              if (0 === yO.length) return Ln;
              let kO = !1,
                LO = !1;
              for (const zO of yO) {
                const yO = zO.triggerStatus(OO.sessionId);
                if ("trigger_activated" === yO) {
                  const OO = zO.group.id,
                    yO = EO.get(OO);
                  VL(yO) ? sL.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: OO
                  }) : !0 === yO && (LO = !0)
                } else "trigger_pending" === yO && (kO = !0)
              }
              return LO ? zn : kO ? dn : Ln
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: OO.isSampled,
              rrwebError: OO.rrwebError,
              urlTriggerMatching: OO.urlTriggerMatching,
              eventTriggerMatching: OO.eventTriggerMatching,
              linkedFlagMatching: OO.linkedFlagMatching,
              sessionId: OO.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(OO.sessionId)
            })
          }
          getMinimumDuration(OO) {
            let yO = null;
            for (const EO of this.Gt)
              if ("trigger_activated" === EO.triggerStatus(OO)) {
                const OO = EO.group.minDurationMs;
                bL(OO) && (gL(yO) || yO > OO) && (yO = OO)
              } return yO
          }
          checkUrlTriggers(OO, yO, EO, kO) {
            this.Y.checkUrlBlocklist(yO, EO);
            for (const LO of this.Gt) LO.checkUrlTriggerConditions(yO, EO, (yO => {
              this.Kt(LO, void 0) && (LO.activateTrigger(yO, OO), this.updateActiveTriggers(OO), this.Bt(yO))
            }), OO)
          }
          setupEventTriggerListeners(OO, yO, EO) {
            return this.Wt = OO((OO => {
              var EO;
              if (this.Zt) return Zd.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (EO = this.Wt) || void 0 === EO || EO.call(this), void(this.Wt = void 0);
              try {
                for (const EO of this.Gt) EO.checkEventTriggerConditions(OO.event, (kO => {
                  if (!this.Kt(EO, OO.properties)) return;
                  const LO = (EO.group.conditions.events || []).filter((yO => yO.name === OO.event)),
                    zO = this._instance.get_property(XL);
                  LO.some((yO => !yO.properties || 0 === yO.properties.length || Gd(yO.properties, OO.properties, zO))) && (EO.activateTrigger(kO, yO), this.updateActiveTriggers(yO), this.Bt(kO))
                }), yO)
              } catch (OO) {
                Zd.error("Could not activate event trigger for trigger groups", OO)
              }
            })), this.Wt
          }
          makeSamplingDecisions(OO) {
            for (const EO of this.Gt) {
              var yO;
              const kO = EO.group,
                LO = kO.id,
                zO = kO.sampleRate,
                nO = "$posthog_sr_group_sampling_" + LO,
                dO = this._instance.get_property(nO);
              let BO = null,
                HO = !1,
                QO = !1,
                hO = !1;
              if (hL(dO)) {
                const yO = dO.sessionId,
                  EO = dO.sampleRate,
                  kO = dO.sampled;
                HO = "string" == typeof yO && yO !== OO, QO = bL(EO) && EO !== zO, BO = yO === OO && bL(EO) && EO === zO && DL(kO) ? kO : null
              } else BO = dO === OO || null, HO = "string" == typeof dO && dO !== OO, hO = dO === OO;
              const VO = HO || QO || hO || !DL(BO),
                tO = VO ? Rd(OO + LO, zO) : BO;
              VO && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: LO,
                group_name: kO.name,
                sampleRate: zO,
                isSampled: tO
              }), this.Qt.set(LO, tO), null === (yO = this._instance.persistence) || void 0 === yO || yO.register({
                [nO]: {
                  sessionId: OO,
                  sampleRate: zO,
                  sampled: tO
                }
              })
            }
            this.updateActiveTriggers(OO)
          }
          ensureSamplingDecision(OO) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var OO, yO, EO;
            null === (OO = this._instance.persistence) || void 0 === OO || OO.unregister("$session_is_sampled"), null === (yO = this._instance.persistence) || void 0 === yO || yO.unregister("$replay_sample_rate"), null === (EO = this._instance.persistence) || void 0 === EO || EO.unregister("$session_past_minimum_duration");
            for (const nO of this.Gt) {
              var kO, LO, zO;
              const OO = nO.group.id;
              null === (kO = this._instance.persistence) || void 0 === kO || kO.unregister("$posthog_sr_group_event_trigger_" + OO), null === (LO = this._instance.persistence) || void 0 === LO || LO.unregister("$posthog_sr_group_url_trigger_" + OO), null === (zO = this._instance.persistence) || void 0 === zO || zO.unregister("$posthog_sr_group_sampling_" + OO)
            }
          }
          updateActiveTriggers(OO) {
            const yO = [];
            for (const EO of this.Gt) {
              const kO = EO.group,
                LO = kO.id,
                zO = "trigger_activated" === EO.triggerStatus(OO),
                nO = !0 === this.Qt.get(LO);
              zO && yO.push({
                id: LO,
                name: kO.name,
                matched: !0,
                sampled: nO
              })
            }
            this._instance.register_for_session({
              [Az]: yO
            })
          }
          hasPendingTriggers(OO) {
            for (const yO of this.Gt)
              if ("trigger_pending" === yO.triggerStatus(OO)) return !0;
            return !1
          }
          getPendingTriggerConditions(OO) {
            return this.Gt.flatMap((yO => "trigger_pending" !== yO.triggerStatusNoSideEffects(OO) ? [] : yO.getPendingTriggerConditions(OO).map((OO => `trigger group "${yO.group.name}": ${OO}`))))
          }
          stop() {
            var OO;
            null === (OO = this.Wt) || void 0 === OO || OO.call(this), this.Wt = void 0, this.Gt.forEach((OO => OO.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(OO, yO) {
            const EO = OO.group.conditions.properties;
            return !EO || 0 === EO.length || Gd(EO, yO, this._instance.get_property(XL))
          }
          Jt(OO) {
            this.Gt.forEach((OO => OO.stop())), this.Gt = [], this.Qt.clear();
            for (const yO of OO) {
              const OO = new Gn(this._instance, yO, ((OO, EO) => {
                this.qt("linked_flag_matched", {
                  flag: OO,
                  variant: EO,
                  group_id: yO.id,
                  group_name: yO.name
                }), this.Bt()
              }));
              this.Gt.push(OO)
            }
          }
        };
      const jd = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        sd = 1e5,
        od = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        ld = [],
        Td = () => !1,
        ud = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        qd = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        xd = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        Nd = "Accommodation AdministrativeArea Country Place State".split(" "),
        Id = {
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
            potentialAction: qd,
            publisher: xd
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
            item: ld
          },
          Offer: {
            seller: xd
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
            manufacturer: xd,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: xd,
            areaServed: Nd,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: ld
          }
        },
        Yd = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), Id.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), Id.Event],
          [xd, Id.Organization],
          [Nd, Id.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), Id.Product]
        ];

      function Xd(OO, yO) {
        return dL.call(OO, yO) ? OO[yO] : void 0
      }

      function Cd(OO) {
        const yO = typeof OO;
        return gL(OO) || "string" === yO || "number" === yO || "boolean" === yO
      }

      function Pd(OO, yO) {
        return yO && function(OO) {
          return tL(OO) && /^(https?:\/\/|\/|\.\.?\/)/i.test(OO.trim())
        }(OO) ? yO(OO.trim()) || void 0 : OO
      }

      function rd(OO, yO) {
        return HL(OO) && OO.every(Cd) ? OO.map((OO => Pd(OO, yO))).filter((OO => !VL(OO))) : Cd(OO) ? Pd(OO, yO) : void 0
      }

      function Wd(OO, yO) {
        if ("string" != typeof OO) return;
        const EO = OO.trim(),
          kO = EO.indexOf("#"),
          LO = 0 > kO ? EO : EO.slice(kO + 1);
        if (LO && !(0 > kO && (/^[a-z][a-z\d+.-]*:/i.test(EO) || EO.includes("/") || EO.includes("?")))) try {
          return yO(LO) ? LO : void 0
        } catch (OO) {
          return
        }
      }

      function Ad(OO) {
        if (dL.call(Id, OO)) return Id[OO];
        for (const [yO, EO] of Yd)
          if (yO.includes(OO)) return EO
      }

      function ed(OO, yO, EO) {
        Object.defineProperty(OO, yO, {
          configurable: !0,
          enumerable: !0,
          value: EO,
          writable: !0
        })
      }

      function Sd(OO, yO, EO, kO) {
        if (HL(OO)) {
          const LO = OO.map((OO => Sd(OO, yO, EO, kO))).filter((OO => !VL(OO)));
          return LO.length ? LO : void 0
        }
        return Md(OO, yO, EO, kO) || void 0
      }

      function Md(OO, yO, EO, kO) {
        if (!hL(OO) || ! function(OO) {
            return OO.remainingNodes ? (OO.remainingNodes--, !0) : (OO.exceeded = !0, !1)
          }(EO)) return null;
        const LO = Xd(OO, "@type"),
          zO = function(OO) {
            const yO = new Set,
              EO = "string" == typeof OO ? [OO] : HL(OO) ? OO : [],
              kO = [];
            for (const LO of EO) {
              if ("string" != typeof LO) continue;
              const OO = LO.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= OO.length && od.test(OO) && !yO.has(OO) && (yO.add(OO), kO.push(OO), 20 === kO.length)) break
            }
            return kO
          }(LO),
          nO = zO.filter((OO => !!Ad(OO) && (!kO || !kO.length || kO.includes(OO)))),
          dO = {};
        for (const HO of ud) {
          const kO = "@type" === HO ? zO.length ? "string" == typeof LO ? zO[0] : zO : void 0 : "@id" === HO ? Wd(Xd(OO, HO), yO) : rd(Xd(OO, HO), EO.maskUrl);
          VL(kO) || ed(dO, HO, kO)
        }
        for (const HO of nO) {
          const kO = Ad(HO);
          for (const LO of Object.keys(kO)) {
            const zO = Xd(OO, LO),
              nO = kO[LO];
            if (!0 === nO) {
              const OO = rd(zO, EO.maskUrl);
              VL(OO) || ed(dO, LO, OO)
            } else {
              const OO = Sd(zO, yO, EO, nO);
              VL(OO) || ed(dO, LO, OO)
            }
          }
        }
        const BO = Sd(Xd(OO, "@graph"), yO, EO);
        return VL(BO) || ed(dO, "@graph", BO), Object.keys(dO).length ? dO : null
      }

      function OB(OO, yO, EO) {
        if (!hL(OO)) return null;
        const LO = Xd(OO, "@context");
        if ("string" != typeof LO || !/^https?:\/\/schema\.org\/?$/.test(LO)) return null;
        const zO = Md(OO, yO, EO);
        return zO ? kO({
          "@context": "https://schema.org"
        }, zO) : null
      }

      function yB(OO) {
        var yO;
        return "SCRIPT" === OO.nodeName && "application/ld+json" === (null === (yO = OO.getAttribute("type")) || void 0 === yO ? void 0 : yO.trim().toLowerCase())
      }

      function EB(OO, yO, EO) {
        if ("string" == typeof yO ? OO.classList.contains(yO) : yO && Array.from(OO.classList).some((OO => (yO.lastIndex = 0, yO.test(OO))))) return !0;
        try {
          return !!EO && OO.matches(EO)
        } catch (OO) {
          return !1
        }
      }

      function kB(OO, yO, EO) {
        for (let kO = OO; kO;) {
          if (EB(kO, yO, EO)) return !0;
          const OO = kO.parentNode;
          kO = kO.parentElement || (OO && OO.nodeType === OO.DOCUMENT_FRAGMENT_NODE ? OO.host : null)
        }
        return !1
      }

      function LB(OO) {
        return yB(OO) ? [OO] : OO.nodeType !== OO.ELEMENT_NODE ? [] : Array.from(OO.querySelectorAll("script")).filter(yB)
      }

      function zB(OO) {
        return hL(OO) ? OO.network_timing : OO
      }
      const nB = oL("[SessionRecording]"),
        dB = [1, 2, 3, 4, 5, 6, 7, 12],
        BB = OO => ({
          rrwebMethod: OO,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function HB() {
        var OO;
        return null == zL || null === (OO = zL.__PosthogExtensions__) || void 0 === OO ? void 0 : OO.rrweb
      }

      function QB() {
        var OO;
        return null === (OO = HB()) || void 0 === OO ? void 0 : OO.record
      }

      function hB(OO) {
        try {
          return JSON.stringify(OO)
        } catch (yO) {
          if (yO instanceof RangeError) throw yO;
          return JSON.stringify(OO, Jn())
        }
      }

      function VB(OO) {
        return td(function(OO, yO) {
          void 0 === yO && (yO = {});
          var EO = function() {
              var OO = 4294967295;
              return {
                p(yO) {
                  for (var EO = OO, kO = 0; yO.length > kO; ++kO) EO = hd[255 & EO ^ yO[kO]] ^ EO >>> 8;
                  OO = EO
                },
                d: () => 4294967295 ^ OO
              }
            }(),
            kO = OO.length;
          EO.p(OO);
          var LO, zO, nO, dO, BO = (dO = 10 + ((LO = yO).filename && LO.filename.length + 1 || 0), function(OO, yO, EO, kO, LO, zO) {
              var nO = OO.length,
                dO = new sn(kO + nO + 5 * (1 + Math.floor(nO / 7e3)) + 8),
                BO = dO.subarray(kO, dO.length - 8),
                HO = 0;
              if (!yO || 8 > nO)
                for (var QO = 0; nO >= QO; QO += 65535) {
                  var hO = QO + 65535;
                  nO > hO ? HO = Bd(BO, HO, OO.subarray(QO, hO)) : (BO[QO] = zO, HO = Bd(BO, HO, OO.subarray(QO, nO)))
                } else {
                  for (var VO = Qd[yO - 1], tO = VO >>> 13, gO = 8191 & VO, wO = (1 << EO) - 1, bO = new Tn(32768), DO = new Tn(wO + 1), UO = Math.ceil(EO / 3), RO = 2 * UO, KO = function(yO) {
                      return (OO[yO] ^ OO[yO + 1] << UO ^ OO[yO + 2] << RO) & wO
                    }, cO = new un(25e3), FO = new Tn(288), fO = new Tn(32), GO = 0, ZO = 0, vO = (QO = 0, 0), JO = 0, pO = 0; nO > QO; ++QO) {
                    var mO = KO(QO),
                      jO = 32767 & QO,
                      sO = DO[mO];
                    if (bO[jO] = sO, DO[mO] = jO, QO >= JO) {
                      var oO = nO - QO;
                      if ((GO > 7e3 || vO > 24576) && oO > 423) {
                        HO = Hd(OO, BO, 0, cO, FO, fO, ZO, vO, pO, QO - pO, HO), vO = GO = ZO = 0, pO = QO;
                        for (var iO = 0; 286 > iO; ++iO) FO[iO] = 0;
                        for (iO = 0; 30 > iO; ++iO) fO[iO] = 0
                      }
                      var lO = 2,
                        TO = 0,
                        uO = gO,
                        qO = jO - sO & 32767;
                      if (oO > 2 && mO == KO(QO - qO))
                        for (var xO = Math.min(tO, oO) - 1, NO = Math.min(32767, QO), IO = Math.min(258, oO); NO >= qO && --uO && jO != sO;) {
                          if (OO[QO + lO] == OO[QO + lO - qO]) {
                            for (var YO = 0; IO > YO && OO[QO + YO] == OO[QO + YO - qO]; ++YO);
                            if (YO > lO) {
                              if (lO = YO, TO = qO, YO > xO) break;
                              var XO = Math.min(qO, YO - 2),
                                aO = 0;
                              for (iO = 0; XO > iO; ++iO) {
                                var CO = QO - qO + iO + 32768 & 32767,
                                  PO = CO - bO[CO] + 32768 & 32767;
                                PO > aO && (aO = PO, sO = CO)
                              }
                            }
                          }
                          qO += (jO = sO) - (sO = bO[jO]) + 32768 & 32767
                        }
                      if (TO) {
                        cO[vO++] = 268435456 | Xn[lO] << 18 | an[TO];
                        var rO = 31 & Xn[lO],
                          WO = 31 & an[TO];
                        ZO += qn[rO] + xn[WO], ++FO[257 + rO], ++fO[WO], JO = QO + lO, ++GO
                      } else cO[vO++] = OO[QO], ++FO[OO[QO]]
                    }
                  }
                  HO = Hd(OO, BO, zO, cO, FO, fO, ZO, vO, pO, QO - pO, HO)
                }
              return yd(dO, 0, kO + Od(HO) + 8)
            }(zO = OO, null == (nO = yO).level ? 6 : nO.level, null == nO.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(zO.length)))) : 12 + nO.mem, dO, 0, !0)),
            HO = BO.length;
          return function(OO, yO) {
            var EO = yO.filename;
            if (OO[0] = 31, OO[1] = 139, OO[2] = 8, OO[8] = 2 > yO.level ? 4 : 9 == yO.level ? 2 : 0, OO[9] = 3, 0 != yO.mtime && Vd(OO, 4, Math.floor(new Date(yO.mtime || Date.now()) / 1e3)), EO) {
              OO[3] = 8;
              for (var kO = 0; EO.length >= kO; ++kO) OO[kO + 10] = EO.charCodeAt(kO)
            }
          }(BO, yO), Vd(BO, HO - 8, EO.d()), Vd(BO, HO - 4, kO), BO
        }(function(OO) {
          var yO = OO.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(OO);
          for (var EO = new sn(OO.length + (OO.length >>> 1)), kO = 0, LO = function(OO) {
              EO[kO++] = OO
            }, zO = 0; yO > zO; ++zO) {
            if (kO + 5 > EO.length) {
              var nO = new sn(kO + 8 + (yO - zO << 1));
              nO.set(EO), EO = nO
            }
            var dO = OO.charCodeAt(zO);
            128 > dO ? LO(dO) : 2048 > dO ? (LO(192 | dO >>> 6), LO(128 | 63 & dO)) : dO > 55295 && 57344 > dO ? (LO(240 | (dO = 65536 + (1047552 & dO) | 1023 & OO.charCodeAt(++zO)) >>> 18), LO(128 | dO >>> 12 & 63), LO(128 | dO >>> 6 & 63), LO(128 | 63 & dO)) : (LO(224 | dO >>> 12), LO(128 | dO >>> 6 & 63), LO(128 | 63 & dO))
          }
          return yd(EO, 0, kO)
        }(hB(OO))), !0)
      }

      function tB(OO) {
        return gB.apply(this, arguments)
      }

      function gB() {
        return gB = zO((function*(OO) {
          const yO = yield function(OO) {
            return JL.apply(this, arguments)
          }(hB(OO), Dd.DEBUG, {
            rethrow: !0
          });
          return td(new Uint8Array(yield yO.arrayBuffer()), !0)
        })), gB.apply(this, arguments)
      }
      let wB, bB;
      const DB = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let UB = !1;

      function RB(OO) {
        var yO;
        return HL(OO) && 0 === OO.length ? (wB = null !== (yO = wB) && void 0 !== yO ? yO : VB([]), wB) : VB(OO)
      }

      function KB(OO) {
        return cB.apply(this, arguments)
      }

      function cB() {
        return (cB = zO((function*(OO) {
          var yO;
          return HL(OO) && 0 === OO.length ? wB || (bB = null !== (yO = bB) && void 0 !== yO ? yO : tB([]).then((OO => (wB = OO, OO))).catch((OO => {
            throw wB = void 0, bB = void 0, OO
          })), bB) : tB(OO)
        }))).apply(this, arguments)
      }

      function FB(OO) {
        return DB && !UB && function(OO) {
          return 2 === OO.type || 3 === OO.type && (0 === OO.data.source || 8 === OO.data.source)
        }(OO)
      }

      function fB(OO) {
        return {
          event: OO,
          size: mn(OO)
        }
      }

      function GB(OO, yO) {
        return kO(kO({}, OO), {}, {
          data: yO,
          cv: "2024-10"
        })
      }

      function ZB(OO, yO) {
        return kO(kO({}, OO), {}, {
          cv: "2024-10",
          data: kO(kO({}, OO.data), yO)
        })
      }

      function vB(OO) {
        try {
          if (2 === OO.type) return fB(GB(OO, VB(OO.data)));
          if (3 === OO.type && 0 === OO.data.source) return fB(ZB(OO, {
            texts: RB(OO.data.texts),
            attributes: RB(OO.data.attributes),
            removes: RB(OO.data.removes),
            adds: RB(OO.data.adds)
          }));
          if (3 === OO.type && 8 === OO.data.source) return fB(ZB(OO, {
            adds: OO.data.adds ? VB(OO.data.adds) : void 0,
            removes: OO.data.removes ? VB(OO.data.removes) : void 0
          }))
        } catch (OO) {
          nB.warn("could not compress event - will use uncompressed event", OO)
        }
        return {
          event: OO,
          size: pn(OO)
        }
      }

      function JB() {
        return (JB = zO((function*(OO) {
          try {
            if (2 === OO.type) return fB(GB(OO, yield tB(OO.data)));
            if (3 === OO.type && 0 === OO.data.source) {
              const [yO, EO, kO, LO] = yield Promise.all([KB(OO.data.texts), KB(OO.data.attributes), KB(OO.data.removes), KB(OO.data.adds)]);
              return fB(ZB(OO, {
                texts: yO,
                attributes: EO,
                removes: kO,
                adds: LO
              }))
            }
            if (3 === OO.type && 8 === OO.data.source) {
              const [yO, EO] = yield Promise.all([OO.data.adds ? tB(OO.data.adds) : void 0, OO.data.removes ? tB(OO.data.removes) : void 0]);
              return fB(ZB(OO, {
                adds: yO,
                removes: EO
              }))
            }
          } catch (yO) {
            return (OO => {
              if (!OO || "object" != typeof OO) return !1;
              const yO = "name" in OO ? String(OO.name) : "";
              return (OO => !(!OO || "object" != typeof OO) && "NotReadableError" === ("name" in OO ? String(OO.name) : ""))(OO) || yO === FL
            })(yO) && (UB = !0), nB.warn("could not compress event asynchronously - trying synchronous compression", yO), vB(OO)
          }
          return {
            event: OO,
            size: pn(OO)
          }
        }))).apply(this, arguments)
      }

      function pB(OO, yO) {
        return 5 === OO.type && OO.data.tag === yO
      }

      function mB(OO) {
        return pB(OO, "sessionIdle")
      }

      function jB(OO) {
        return pB(OO, "$session_ending")
      }

      function sB(OO) {
        return pB(OO, "$session_starting")
      }
      var oB = class {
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
          return Jd(this._instance.get_property(Iz), this.sessionId)
        }
        get zt() {
          var OO;
          const yO = null === (OO = this.ne) || void 0 === OO ? void 0 : OO.sampleRate;
          return bL(yO) ? yO : null
        }
        get ie() {
          var OO, yO;
          return null !== (OO = null === (yO = this.re) || void 0 === yO ? void 0 : yO.getMinimumDuration(this.sessionId)) && void 0 !== OO ? OO : null
        }
        constructor(OO, yO) {
          this._instance = OO, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (OO, yO, EO) => {
            var kO, LO, zO, nO;
            if (!EO) return;
            if (OO === this.Xt && yO === this.je) return;
            const dO = !EO.noSessionId && (EO.activityTimeout || EO.sessionPastMaximumLength),
              BO = this.Xt,
              HO = this.je;
            var QO;
            if (dO && this.Vt("$session_ending", {
                currentSessionId: BO,
                currentWindowId: HO,
                nextSessionId: OO,
                nextWindowId: yO,
                changeReason: EO,
                lastActivityTimestamp: this.le,
                flushed_size: null === (QO = this.Be) || void 0 === QO ? void 0 : QO.currentTrackedSize(BO)
              }), null === (kO = this._instance.persistence) || void 0 === kO || kO.unregister("$debug_first_full_snapshot_timestamp"), null === (LO = HB()) || void 0 === LO || null === (zO = LO.resetMaxDepthState) || void 0 === zO || zO.call(LO), this.Vt("$session_id_change", {
                sessionId: OO,
                windowId: yO,
                changeReason: EO
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === OO && this.je === yO)) {
              const yO = this.Xt !== OO && !1 !== this.de;
              this.de = "unknown", this.He(yO)
            }
            dO && this.Vt("$session_starting", {
              previousSessionId: BO,
              previousWindowId: HO,
              nextSessionId: OO,
              nextWindowId: yO,
              changeReason: EO,
              lastActivityTimestamp: this.le
            }), null === (nO = this.re) || void 0 === nO || nO.makeSamplingDecisions(OO)
          }, this.Ue = !1, this.We = () => {
            var OO;
            return (null === (OO = this._instance.persistence) || void 0 === OO ? void 0 : OO.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var OO, yO;
            if (0 === this.Rt.data.length) return null;
            const EO = null === (OO = this.Rt.data[0]) || void 0 === OO ? void 0 : OO.timestamp,
              kO = null === (yO = this.Rt.data[this.Rt.data.length - 1]) || void 0 === yO ? void 0 : yO.timestamp;
            return bL(EO) && bL(kO) ? kO - EO : null
          }, this.Ge = () => {
            var OO, yO;
            const EO = this.ie;
            if (!bL(EO)) return !1;
            if (null === (OO = null === (yO = this._instance.config.session_recording) || void 0 === yO ? void 0 : yO.strictMinimumDuration) || void 0 === OO || !OO) {
              const OO = this.Qe;
              return bL(OO) && OO >= 0 && EO > OO
            }
            if (this.We()) return !1;
            const kO = this.Ve();
            return !!gL(kO) || EO > kO || (null === (LO = this._instance.persistence) || void 0 === LO || LO.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var LO
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == EL ? void 0 : EL.visibilityState) && ("visible" === EL.visibilityState && (this.Je = !0), this.Vt("window " + EL.visibilityState, {}))
          }, this.Je = null == yO || yO;
          const {
            sessionId: EO,
            windowId: kO,
            sessionStartTimestamp: LO
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = EO, this.je = kO, this._sessionStartTimestamp = LO, this.et = new Fn(this._instance), this.Y = new cn(this._instance), this.tt = new fn(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || nB.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new Ud(this._instance)
        }
        setDocumentWasEverVisible(OO) {
          OO && (this.Je = !0)
        }
        get ln() {
          var OO, yO, EO, kO, LO, zO, nO, dO, BO;
          const HO = null === (OO = this.ne) || void 0 === OO ? void 0 : OO.masking,
            QO = {
              maskAllInputs: null === (yO = this._instance.config.session_recording) || void 0 === yO ? void 0 : yO.maskAllInputs,
              maskTextSelector: null === (EO = this._instance.config.session_recording) || void 0 === EO ? void 0 : EO.maskTextSelector,
              blockSelector: null === (kO = this._instance.config.session_recording) || void 0 === kO ? void 0 : kO.blockSelector,
              maskAllElementAttributes: null === (LO = this._instance.config.session_recording) || void 0 === LO ? void 0 : LO.maskAllElementAttributes
            },
            hO = null !== (zO = null == QO ? void 0 : QO.maskAllInputs) && void 0 !== zO ? zO : null == HO ? void 0 : HO.maskAllInputs,
            VO = null !== (nO = null == QO ? void 0 : QO.maskTextSelector) && void 0 !== nO ? nO : null == HO ? void 0 : HO.maskTextSelector,
            tO = null !== (dO = null == QO ? void 0 : QO.blockSelector) && void 0 !== dO ? dO : null == HO ? void 0 : HO.blockSelector,
            gO = null !== (BO = null == QO ? void 0 : QO.maskAllElementAttributes) && void 0 !== BO ? BO : null == HO ? void 0 : HO.maskAllElementAttributes;
          return VL(hO) && VL(VO) && VL(tO) && VL(gO) ? void 0 : {
            maskAllInputs: null == hO || hO,
            maskTextSelector: VO,
            blockSelector: tO,
            maskAllElementAttributes: gO
          }
        }
        un() {
          var OO;
          if (this.xe) return;
          const yO = null === (OO = this.ne) || void 0 === OO ? void 0 : OO.masking;
          if (wL(yO)) return;
          const EO = this._instance.config.session_recording,
            kO = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((OO => {
              const kO = null == EO ? void 0 : EO[OO],
                LO = yO[OO];
              return !VL(kO) && kO !== LO
            }));
          0 !== kO.length && (this.xe = !0, nB.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + kO.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == EO ? void 0 : EO.maskAllInputs,
              maskTextSelector: null == EO ? void 0 : EO.maskTextSelector,
              blockSelector: null == EO ? void 0 : EO.blockSelector,
              maskAllElementAttributes: null == EO ? void 0 : EO.maskAllElementAttributes
            },
            project: yO
          }))
        }
        get cn() {
          var OO;
          return RL(null === (OO = this._instance.config.session_recording.canvasCapture) || void 0 === OO ? void 0 : OO.resolutionScale, .1, 1, oL("canvas recording resolution scale"), 1)
        }
        get dn() {
          var OO, yO, EO, kO, LO, zO, nO;
          const dO = this._instance.config.session_recording.captureCanvas,
            BO = null === (OO = this.ne) || void 0 === OO ? void 0 : OO.canvasRecording,
            HO = null !== (yO = null !== (EO = null == dO ? void 0 : dO.recordCanvas) && void 0 !== EO ? EO : null == BO ? void 0 : BO.enabled) && void 0 !== yO && yO,
            QO = null !== (kO = null !== (LO = null == dO ? void 0 : dO.canvasFps) && void 0 !== LO ? LO : null == BO ? void 0 : BO.fps) && void 0 !== kO ? kO : 4;
          let hO = null !== (zO = null !== (nO = null == dO ? void 0 : dO.canvasQuality) && void 0 !== nO ? nO : null == BO ? void 0 : BO.quality) && void 0 !== zO ? zO : .4;
          if ("string" == typeof hO) {
            const OO = parseFloat(hO);
            hO = isNaN(OO) ? .4 : OO
          }
          return {
            enabled: HO,
            fps: RL(QO, 0, 12, oL("canvas recording fps"), 4),
            quality: RL(hO, 0, 1, oL("canvas recording quality"), .4)
          }
        }
        get hn() {
          var OO;
          const yO = !!(null === (OO = this.ne) || void 0 === OO ? void 0 : OO.consoleLogRecordingEnabled),
            EO = this._instance.config.enable_recording_console_log;
          return null != EO ? EO : yO
        }
        get bh() {
          var OO, yO, EO;
          const kO = null === (OO = this.ne) || void 0 === OO ? void 0 : OO.networkPayloadCapture,
            LO = {
              recordHeaders: null === (yO = this._instance.config.session_recording) || void 0 === yO ? void 0 : yO.recordHeaders,
              recordBody: null === (EO = this._instance.config.session_recording) || void 0 === EO ? void 0 : EO.recordBody
            },
            zO = (null == LO ? void 0 : LO.recordHeaders) || (null == kO ? void 0 : kO.recordHeaders),
            nO = (null == LO ? void 0 : LO.recordBody) || (null == kO ? void 0 : kO.recordBody),
            dO = zB(this._instance.config.capture_performance),
            BO = zB(null == kO ? void 0 : kO.capturePerformance),
            HO = !!(DL(dO) ? dO : BO);
          return zO || nO || HO ? {
            recordHeaders: zO,
            recordBody: nO,
            recordPerformance: HO
          } : void 0
        }
        vn() {
          var OO, yO;
          const EO = [],
            LO = null === (OO = zL.__PosthogExtensions__) || void 0 === OO || null === (OO = OO.rrwebPlugins) || void 0 === OO ? void 0 : OO.getRecordConsolePlugin;
          LO && this.hn && EO.push(LO());
          const zO = null === (yO = zL.__PosthogExtensions__) || void 0 === yO || null === (yO = yO.rrwebPlugins) || void 0 === yO ? void 0 : yO.getRecordNetworkPlugin;
          if (this.bh && QL(zO))
            if (!TL.includes(kL.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const OO = QL(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              EO.push(zO(kO(kO({}, ((OO, yO, EO) => {
                const LO = {
                    payloadSizeLimitBytes: Oz.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...Oz.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...yO.payloadHostDenyList || [], ...Oz.payloadHostDenyList]
                  },
                  zO = !1 !== OO.session_recording.recordHeaders && yO.recordHeaders,
                  nO = !1 !== OO.session_recording.recordBody && yO.recordBody,
                  dO = !1 !== OO.capture_performance && yO.recordPerformance,
                  BO = (OO => {
                    const yO = ML(OO);
                    return OO => ((null == OO ? void 0 : OO.requestBody) && (OO.requestBody = nz(OO.requestBody, OO.requestHeaders, yO, "Request")), (null == OO ? void 0 : OO.responseBody) && (OO.responseBody = nz(OO.responseBody, OO.responseHeaders, yO, "Response")), OO)
                  })(LO),
                  HO = yO => {
                    return BO(((OO, yO, EO) => {
                      var kO;
                      if (null == EO ? void 0 : EO(OO.name)) return;
                      const LO = uL(OO.name);
                      let zO = 0 === yO.indexOf("http") ? null === (kO = uL(yO)) || void 0 === kO ? void 0 : kO.pathname : yO;
                      "/" === zO && (zO = "");
                      const nO = null == LO ? void 0 : LO.pathname.replace(zO || "", "");
                      return LO && nO && zz.some((OO => 0 === nO.indexOf(OO))) ? void 0 : OO
                    })((Lz((kO = yO).requestHeaders), Lz(kO.responseHeaders), kO), OO.api_host, EO));
                    var kO
                  },
                  QO = QL(OO.session_recording.maskNetworkRequestFn);
                return QO && QL(OO.session_recording.maskCapturedNetworkRequestFn) ? sL.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : QO && (OO.session_recording.maskCapturedNetworkRequestFn = yO => {
                  const EO = OO.session_recording.maskNetworkRequestFn({
                    url: yO.name
                  });
                  return !EO && yO.isInitial ? EO : kO(kO({}, yO), {}, {
                    name: null == EO ? void 0 : EO.url
                  })
                }), LO.maskRequestFn = QL(OO.session_recording.maskCapturedNetworkRequestFn) ? yO => {
                  var EO, kO;
                  const LO = HO(yO);
                  if (!LO) return;
                  const zO = LO.isInitial ? {
                      name: "",
                      entryType: LO.entryType,
                      startTime: LO.startTime,
                      duration: LO.duration,
                      endTime: LO.endTime,
                      timeOrigin: LO.timeOrigin,
                      timestamp: LO.timestamp,
                      isInitial: !0
                    } : void 0,
                    nO = null === (EO = (kO = OO.session_recording).maskCapturedNetworkRequestFn) || void 0 === EO ? void 0 : EO.call(kO, LO);
                  return wL(nO) && zO ? (Bz.add(zO), zO) : null != nO ? nO : void 0
                } : OO => function(OO) {
                  if (!VL(OO)) return OO.requestBody = dz(OO.requestBody, "Request"), OO.responseBody = dz(OO.responseBody, "Response"), OO
                }(HO(OO)), kO(kO(kO({}, Oz), LO), {}, {
                  recordHeaders: zO,
                  recordBody: nO,
                  recordPerformance: dO,
                  recordInitialRequests: dO,
                  streamNetworkBody: !0 === OO.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.bh, OO)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else nB.info("NetworkCapture not started because we are on localhost.");
          return EO
        }
        pn(OO) {
          return this._instance.config.disable_capture_url_hashes ? cL(OO) : OO
        }
        mn(OO) {
          const yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? cL(OO) : this.pn(OO),
            EO = this._instance.config.mask_personal_data_properties ? [...jd, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(OO, yO) {
            if (!OO || !yO || !yO.length) return OO;
            const EO = OO.split("#"),
              kO = EO[1],
              LO = (EO[0] || "").split("?"),
              zO = LO[1],
              nO = LO[0],
              dO = (zO || "").split("&"),
              BO = [];
            for (let QO = 0; dO.length > QO; QO++) {
              const OO = dO[QO].split("=");
              HL(OO) && (yO.includes(OO[0]) ? BO.push(OO[0] + "=<masked>") : BO.push(dO[QO]))
            }
            let HO = nO;
            return null != zO && (HO += "?" + BO.join("&")), null != kO && (HO += "#" + kO), HO
          }(yO, EO))
        }
        gn(OO) {
          const yO = this._instance.config.session_recording;
          if (yO.maskCapturedNetworkRequestFn) {
            var EO;
            const kO = yO.maskCapturedNetworkRequestFn({
              name: OO
            });
            return null !== (EO = null == kO ? void 0 : kO.name) && void 0 !== EO ? EO : null == kO ? void 0 : kO.url
          }
          if (yO.maskNetworkRequestFn) {
            const EO = yO.maskNetworkRequestFn({
              url: OO
            });
            return null == EO ? void 0 : EO.url
          }
          return OO
        }
        yn(OO) {
          try {
            return OO.rrwebMethod(), !0
          } catch (yO) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: OO.enqueuedAt || Date.now(),
              attempt: OO.attempt + 1,
              rrwebMethod: OO.rrwebMethod
            }) : nB.warn("could not emit queued rrweb event.", yO, OO), !1
          }
        }
        Vt(OO, yO) {
          return this.yn(BB((() => QB().addCustomEvent(OO, yO))))
        }
        bn() {
          var OO;
          return this.ae && !0 === (null === (OO = this._instance.config.session_recording) || void 0 === OO ? void 0 : OO.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(OO) {
          if (!this.bn()) return !1;
          try {
            const yO = QB();
            return !!yO && (yO.addCustomEvent("$json_ld", OO), this.bn())
          } catch (OO) {
            return !1
          }
        }
        kn() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var yO;
            return null === (yO = this._n) || void 0 === yO ? void 0 : yO.scan(OO)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !OL) return;
            const OO = new URL(OL.location.href),
              yO = this.mn(OO.origin + OO.pathname + OO.search);
            this.xn !== yO && (this.xn = yO, this.Vt("$url_changed", {
              href: yO
            }))
          } catch (OO) {}
        }
        Cn() {
          if (this.ce.length) {
            const OO = [...this.ce];
            this.ce = [], OO.forEach((OO => {
              Date.now() - OO.enqueuedAt > 2e3 || this.yn(OO)
            }))
          }
        }
        jt() {
          return this.yn(BB((() => QB().takeFullSnapshot())))
        }
        get In() {
          var OO, yO, EO;
          if ((null === (OO = this.re) || void 0 === OO ? void 0 : OO.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var kO;
            const OO = null === (kO = this._instance.config.session_recording) || void 0 === kO ? void 0 : kO.trigger_pending_buffer_interval_millis;
            return bL(OO) && Number.isFinite(OO) && OO >= 1e3 && 36e5 >= OO ? OO : 6e4
          }
          return null !== (yO = null === (EO = this._instance.config.session_recording) || void 0 === EO ? void 0 : EO.full_snapshot_interval_millis) && void 0 !== yO ? yO : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const OO = this.In;
          OO && (this.Tn = setInterval((() => {
            this.jt()
          }), OO))
        }
        Bt(OO) {
          "event" === OO && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var OO;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (OO = this._n) || void 0 === OO || OO.scan(), clearInterval(this.Tn), nB.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var OO;
          this.Y.urlBlocked && (null === (OO = this._n) || void 0 === OO || OO.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), nB.info("recording resumed"))
        }
        $n(OO, yO) {
          var EO;
          if ("event" === OO && this.Rn(), !this.ue && (null === (EO = this.re) || void 0 === EO ? void 0 : EO.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var kO, LO;
              const EO = "url" === OO ? Yz : Xz;
              null === (kO = this._instance.persistence) || void 0 === kO || kO.register({
                [EO]: this.sessionId
              }), null === (LO = this.re) || void 0 === LO || LO.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(OO + "_trigger_matched", {
                ["url" === OO ? "matchedUrl" : "matchedEvent"]: yO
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
          const OO = this._instance.get_property("$session_recording_remote_config");
          if (!OO) return;
          let yO;
          try {
            yO = hL(OO) ? OO : JSON.parse(OO)
          } catch (OO) {
            return void nB.warn("persisted remote config for session recording is invalid and will be ignored", OO)
          }
          if (!this.isStarted && !this.Ue) {
            var EO;
            const kO = null !== (EO = yO.cache_timestamp) && void 0 !== EO ? EO : Date.now();
            if (Date.now() - kO > 36e5) return void nB.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: kO,
              persistedConfig: OO
            })
          }
          return yO
        }
        On(OO, yO, EO) {
          this._instance.get_property(OO) && (yO(), EO())
        }
        start(OO) {
          var yO, EO;
          const kO = this.ne;
          if (!kO) return void nB.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const OO = !1 !== this.de && !this.we;
            this.Ke(OO ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = OO, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: LO,
            windowId: zO,
            sessionStartTimestamp: nO
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = LO, this.je = zO, this._sessionStartTimestamp = nO, this.Ln(), null === (yO = this._instance.persistence) || void 0 === yO || yO.unregister("$debug_first_full_snapshot_timestamp"), (null == kO ? void 0 : kO.endpoint) && (this.oe = null == kO ? void 0 : kO.endpoint), this.re = 2 === (null == kO ? void 0 : kO.version) && (null == kO ? void 0 : kO.triggerGroups) && kO.triggerGroups.length > 0 ? new md(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new pd(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(kO), null === (EO = this.Wt) || void 0 === EO || EO.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((OO, yO) => this.$n(OO, yO))), this.On(uz, (() => {
            this.overrideSampling()
          }), (() => {
            var OO;
            return null === (OO = this._instance.persistence) || void 0 === OO ? void 0 : OO.unregister(uz)
          })), this.On(qz, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var OO;
            return null === (OO = this._instance.persistence) || void 0 === OO ? void 0 : OO.unregister(qz)
          })), this.On(Nz, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var OO;
            return null === (OO = this._instance.persistence) || void 0 === OO ? void 0 : OO.unregister(Nz)
          })), this.On(xz, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var OO;
            return null === (OO = this._instance.persistence) || void 0 === OO ? void 0 : OO.unregister(xz)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (lL(OL, "beforeunload", this.Ze), lL(OL, "pagehide", this.en), lL(OL, "offline", this.nn), lL(OL, "online", this.rn), lL(EL, "visibilitychange", this.sn), !this.De && QL(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && QL(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((OO, yO, EO) => {
              var kO;
              null === (kO = this.Ne) || void 0 === kO || kO.call(this), this.Ne = void 0, this.qe(OO, yO, EO)
            }))
          })) : QL(this.Yt.on) || nB.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), wL(this.Le) && (this.Le = this._instance.on("eventCaptured", (OO => {
            try {
              if ("$pageview" === OO.event) {
                const yO = (null == OO ? void 0 : OO.properties.$current_url) ? this.mn(OO.properties.$current_url) : "";
                if (!yO) return;
                this.Vt("$pageview", {
                  href: yO
                })
              }
            } catch (OO) {
              nB.error("Could not add $pageview to rrweb session", OO)
            }
          }))), "active" === this.status && this.qt(OO || "recording_initialized"))
        }
        Fn() {
          var OO, yO, EO, kO, LO, zO;
          null == OL || OL.removeEventListener("beforeunload", this.Ze), null == OL || OL.removeEventListener("pagehide", this.en), null == OL || OL.removeEventListener("offline", this.nn), null == OL || OL.removeEventListener("online", this.rn), null == EL || EL.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (OO = this.Le) || void 0 === OO || OO.call(this), this.Le = void 0, null === (yO = this.Wt) || void 0 === yO || yO.call(this), this.Wt = void 0, null === (EO = this.De) || void 0 === EO || EO.call(this), this.De = void 0, null === (kO = this.Fe) || void 0 === kO || kO.call(this), this.Fe = void 0, null === (LO = this.Ne) || void 0 === LO || LO.call(this), this.Ne = void 0, null === (zO = this.re) || void 0 === zO || zO.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var OO, yO;
          null === (OO = this.Bn) || void 0 === OO || OO.stop(), this.ce = [], null === (yO = this._n) || void 0 === yO || yO.stop(), this._n = void 0, this.ae = !1;
          try {
            var EO;
            null === (EO = this.se) || void 0 === EO || EO.call(this)
          } catch (OO) {
            nB.warn("could not stop rrweb", OO)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const OO = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            OO === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), nB.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), nB.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), nB.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(OO) {
          this.Ue = !0, this.le = Date.now();
          try {
            var yO, EO;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (yO = HB()) || void 0 === yO || null === (EO = yO.resetSnapshotCostState) || void 0 === EO || EO.call(yO), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(OO ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(OO) {
          let {
            preserveLogDedup: yO = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !VL(OO), this.Hn = OO, VL(OO)) return void(yO || (this.Vn = void 0));
          if (this.Ue) return;
          const EO = `${this.sessionId}:${OO}`;
          EO !== this.Vn && (this.Vn = EO, nB.info(`holding buffer: ${OO}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: OO = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, OO && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), nB.info("discarded")
        }
        Qn(OO, yO, EO, kO, LO) {
          if (-1 === EO) return this.me += 1, void nB.warn("could not stringify event - dropping it to keep the rest of the recording");
          const zO = {
            $snapshot_bytes: EO,
            $snapshot_data: yO,
            $session_id: kO,
            $window_id: LO
          };
          "disabled" !== this.status ? (this.Zn(OO, kO), this.Jn(zO)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (OO) {
            this.Se || (this.Se = !0, nB.error("could not track full snapshot cost", OO))
          }
        }
        Xn() {
          var OO, yO;
          const EO = null === (OO = HB()) || void 0 === OO || null === (yO = OO.getLastSnapshotCost) || void 0 === yO ? void 0 : yO.call(OO);
          EO && EO !== this.Wn && (this.Wn = EO, 500 > EO.durationMs || nB.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(EO.durationMs),
            stylesheetMs: Math.round(EO.stylesheetMs),
            nodeCount: EO.nodeCount,
            cssRuleCount: EO.cssRuleCount,
            nonDeferrableCssRuleCount: EO.nonDeferrableCssRuleCount,
            deferredStylesheetCount: EO.deferredStylesheetCount
          }))
        }
        Zn(OO, yO) {
          2 !== OO.type ? 3 === OO.type && (VL(this.Te) || this.Te === yO || this.Re === yO || (this.Re = yO, nB.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: yO
          }), this.jt())) : this.Te = yO
        }
        Yn(OO) {
          OO.counted && OO.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), OO.counted = !1, this.Ae = this.Ae.filter((yO => yO !== OO))
        }
        ti(OO, yO, EO) {
          OO.processed || OO.generation !== this.Oe || (OO.processed = !0, this.Qn(OO.event, yO, EO, OO.targetSessionId, OO.targetWindowId))
        }
        ei(OO) {
          try {
            let yO, EO = OO.event;
            if (OO.compressionEnabled) try {
              ({
                event: EO,
                size: yO
              } = vB(OO.event))
            } catch (OO) {
              nB.warn("could not process queued compression event - will use uncompressed event", OO)
            }
            VL(yO) && (yO = pn(OO.event));
            try {
              this.ti(OO, EO, yO)
            } catch (OO) {
              nB.warn("could not capture queued compression event", OO)
            }
          } finally {
            this.Yn(OO)
          }
        }
        Xe() {
          [...this.Ae].forEach((OO => {
            try {
              this.ei(OO)
            } catch (OO) {
              nB.warn("could not drain queued compression event", OO)
            }
          }))
        }
        ni(OO, yO, EO, kO) {
          var LO = this;
          const nO = {
            event: OO,
            compressionEnabled: yO,
            targetSessionId: EO,
            targetWindowId: kO,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(nO), this.$e += 1;
          const dO = (BO = zO((function*() {
            try {
              if (nO.processed) return;
              let EO, kO;
              try {
                const LO = yO ? FB(OO) ? yield function(OO) {
                  return JB.apply(this, arguments)
                }(OO): vB(OO): {
                  event: OO,
                  size: pn(OO)
                };
                EO = LO.event, kO = LO.size
              } catch (yO) {
                nB.warn("could not process queued compression event - will use uncompressed event", yO), EO = OO, kO = pn(OO)
              }
              LO.ti(nO, EO, kO)
            } finally {
              LO.Yn(nO)
            }
          })), function() {
            return BO.apply(this, arguments)
          });
          var BO;
          this.jn = this.jn ? this.jn.catch((() => {})).then(dO) : dO()
        }
        onRRwebEmit(OO) {
          var yO, EO, kO, LO, zO, nO, dO, BO, HO, QO, hO, VO;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !OO || !hL(OO)) return;
          if (4 === OO.type) {
            const yO = this.mn(OO.data.href);
            if (this.xn = yO, !yO) return;
            OO.data.href = yO
          } else this.Sn();
          if (null === (yO = this.re) || void 0 === yO || yO.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((OO, yO) => this.$n(OO, yO))), this.Y.urlBlocked && (5 !== (QO = OO).type || "recording paused" !== QO.data.tag)) return;
          2 === OO.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (hO = this.Bn) || void 0 === hO || hO.reset(), null === (VO = this._instance.persistence) || void 0 === VO || VO.register_once({
            $debug_first_full_snapshot_timestamp: OO.timestamp
          }, void 0));
          const tO = 2 === OO.type && (null === (EO = this.re) || void 0 === EO ? void 0 : EO.hasPendingTriggers(this.sessionId));
          tO && this.ii();
          const gO = this.Bn ? this.Bn.throttleMutations(OO) : OO;
          if (!gO) return void(!0 === this.de && this.he++);
          const wO = function(OO) {
              const yO = OO;
              if (yO && hL(yO) && 6 === yO.type && hL(yO.data) && "rrweb/console@1" === yO.data.plugin) {
                yO.data.payload.payload.length > 10 && (yO.data.payload.payload = yO.data.payload.payload.slice(0, 10), yO.data.payload.payload.push("...[truncated]"));
                const EO = [];
                for (let OO = 0; yO.data.payload.payload.length > OO; OO++) EO.push(yO.data.payload.payload[OO] && yO.data.payload.payload[OO].length > 2e3 ? yO.data.payload.payload[OO].slice(0, 2e3) + "...[truncated]" : yO.data.payload.payload[OO]);
                return yO.data.payload.payload = EO, OO
              }
              return OO
            }(gO),
            bO = function(OO) {
              return jB(OO) ? OO.data.payload : null
            }(wO),
            DO = function(OO) {
              return sB(OO) ? OO.data.payload : null
            }(wO),
            UO = function(OO) {
              return mB(OO) ? OO.data.payload : null
            }(wO);
          bO || DO ? (null == bO ? void 0 : bO.lastActivityTimestamp) && (wO.timestamp = bO.lastActivityTimestamp) : (null == UO ? void 0 : UO.sessionId) || this.ri(wO);
          const RO = null !== (kO = null !== (LO = null !== (zO = null == bO ? void 0 : bO.currentSessionId) && void 0 !== zO ? zO : null == DO ? void 0 : DO.nextSessionId) && void 0 !== LO ? LO : null == UO ? void 0 : UO.sessionId) && void 0 !== kO ? kO : this.Xt,
            KO = null !== (nO = null !== (dO = null !== (BO = null == bO ? void 0 : bO.currentWindowId) && void 0 !== BO ? BO : null == DO ? void 0 : DO.nextWindowId) && void 0 !== dO ? dO : null == UO ? void 0 : UO.windowId) && void 0 !== nO ? nO : this.je;
          if (!0 === this.de && ! function(OO) {
              return mB(OO) || jB(OO) || sB(OO)
            }(wO)) return void(function(OO) {
            return 2 === OO.type || 4 === OO.type || 3 === OO.type && 9 !== OO.data.source
          }(wO) && this.he++);
          2 === wO.type && (this.he = 0), UO && (wO.timestamp = UO.lastActivityTimestamp + UO.threshold);
          const cO = this.ae;
          this.ae = !0, tO ? this.kn(!0) : cO || this.kn();
          const FO = null === (HO = this._instance.config.session_recording.compress_events) || void 0 === HO || HO;
          if (5 === wO.type && "$json_ld" === wO.data.tag) {
            let yO;
            try {
              yO = OL ? this.mn(OL.location.href) : void 0
            } catch (OO) {}
            wO.data.href = yO
          }
          if (this.$e > 0 || FO && FB(wO)) return void this.ni(wO, FO, RO, KO);
          const {
            event: fO,
            size: GO
          } = FO ? vB(wO) : {
            event: wO,
            size: pn(wO)
          };
          this.Qn(wO, fO, GO, RO, KO)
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
          }) : Ln
        }
        log(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var EO;
          null === (EO = this._instance.sessionRecording) || void 0 === EO || EO.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: yO,
                trace: [],
                payload: [JSON.stringify(OO)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var OO;
          null === (OO = this._instance.persistence) || void 0 === OO || OO.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(OO) {
          this.$n(OO), this.Rn()
        }
        oi() {
          try {
            var OO;
            const yO = null == OL || null === (OO = OL.location) || void 0 === OO ? void 0 : OO.href;
            if (!yO) return;
            const EO = this.mn(yO);
            if (!EO) return;
            return new URL(EO).hostname || void 0
          } catch (OO) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((OO => 5 === (null == OO ? void 0 : OO.type) && !jB(OO) && !sB(OO)))
        }
        li() {
          var OO, yO;
          return null !== (OO = null === (yO = this.re) || void 0 === yO ? void 0 : yO.getPendingTriggerConditions(this.sessionId)) && void 0 !== OO ? OO : []
        }
        ui(OO) {
          if ("buffering" !== OO) return VL(this.ci) || this._instance.register_for_session({
            [ez]: []
          }), void(this.ci = void 0);
          const yO = this.li();
          if (0 === yO.length) return VL(this.ci) || this._instance.register_for_session({
            [ez]: []
          }), void(this.ci = void 0);
          const EO = yO.join(", "),
            kO = `${this.sessionId}:${EO}`;
          kO !== this.ci && (this.ci = kO, this._instance.register_for_session({
            [ez]: yO
          }), nB.info(`buffering: ${EO}`))
        }
        di() {
          var OO;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (OO = this._instance.persistence) || void 0 === OO ? void 0 : OO.hi) && bd.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, bd.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const OO = bd.Dt(this.an);
          bd.Pt(this.an), hL(OO) && HL(OO.data) && 0 !== OO.data.length && HL(OO.sizes) && OO.sizes.length === OO.data.length && bL(OO.size) && OO.sessionId === this.Xt && OO.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = OO))
        }
        Ye() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var yO;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (OO && this.fi(), this.Rt);
          const EO = this.Rt;
          null === (yO = this.re) || void 0 === yO || yO.ensureSamplingDecision(this.sessionId);
          const LO = this.Ge(),
            zO = this.status;
          if (this.ui(zO), "buffering" === zO || "paused" === zO || "disabled" === zO || LO) return !OO || "active" !== zO && "sampled" !== zO || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== EO) return this.Rt;
          if (EO.data.length > 0) {
            var nO;
            const OO = this.oi();
            jn(EO).forEach((yO => {
              try {
                var EO;
                null === (EO = this.Be) || void 0 === EO || EO.trackSize(yO.sessionId, yO.size), this.mi(kO(kO(kO(kO({
                  $snapshot_bytes: yO.size,
                  $snapshot_data: yO.data,
                  $session_id: yO.sessionId,
                  $window_id: yO.windowId,
                  $lib: Dd.LIB_NAME,
                  $lib_version: Dd.LIB_VERSION,
                  $snapshot_host: OO
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (OO) {
                nB.warn("could not capture snapshot chunk - skipping it", OO)
              }
            })), VL(this.pi) || (bd.Pt(this.an), this.pi = void 0), null === (nO = this.re) || void 0 === nO || nO.onFlushComplete()
          }
          return this.tn()
        }
        Jn(OO) {
          var yO;
          const EO = 2 + ((null === (yO = this.Rt) || void 0 === yO ? void 0 : yO.data.length) || 0),
            kO = OO.$session_id,
            LO = this.Rt.sessionId !== kO;
          if (LO || !0 !== this.de && !this.ge && this.Rt.size + OO.$snapshot_bytes + EO > 943718.4) {
            const yO = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== yO) return;
            LO && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = kO, this.Rt.windowId = OO.$window_id
          }
          this.ge && (this.be || this.Rt.size + OO.$snapshot_bytes + EO > 943718.4) ? this.be = !0 : (this.Rt.size += OO.$snapshot_bytes, this.Rt.data.push(OO.$snapshot_data), this.Rt.sizes.push(OO.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(OO) {
          this._instance.capture("$snapshot", OO, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var OO, yO;
          const EO = null === (OO = this.Rt) || void 0 === OO ? void 0 : OO.data[(null === (yO = this.Rt) || void 0 === yO ? void 0 : yO.data.length) - 1];
          return EO ? EO.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let OO = -1;
          for (let yO = this.Rt.data.length - 1; yO >= 0; yO--)
            if (4 === this.Rt.data[yO].type) {
              OO = yO;
              break
            } return 0 > OO ? this.tn() : (this.Rt.data = this.Rt.data.slice(OO), this.Rt.sizes = this.Rt.sizes.slice(OO), this.Rt.size = this.Rt.sizes.reduce(((OO, yO) => OO + yO), 0), this.Rt)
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
        qt(OO, yO) {
          this._instance.register_for_session({
            [kn]: OO
          }), nB.info(OO.replace("_", " "), yO), "session_id_changed" !== OO && this.Vt("$recording_started", kO({
            reason: OO
          }, yO))
        }
        gi(OO) {
          var yO;
          return 3 === OO.type && -1 !== dB.indexOf(null === (yO = OO.data) || void 0 === yO ? void 0 : yO.source)
        }
        ri(OO) {
          const yO = this.gi(OO);
          yO || !0 === this.de || OO.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: OO.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: EO,
            sessionId: kO
          } = this.Yt.checkAndGetSessionAndWindowId(!yO, OO.timestamp);
          let LO = !1;
          if (yO && (this.le = OO.timestamp, this.de)) {
            const yO = "unknown" === this.de;
            this.de = !1, yO || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: OO.type
            }), LO = !0)
          }
          const zO = this.Xt !== kO,
            nO = this.je !== EO;
          if (this.je = EO, this.Xt = kO, zO || nO) {
            const OO = zO && !1 !== this.de;
            OO && (this.de = "unknown"), this.He(OO)
          } else if (yO && this.Rn(), LO) {
            var dO;
            const OO = ["sampled", "active"].includes(this.status) || (null === (dO = this.re) || void 0 === dO ? void 0 : dO.hasPendingTriggers(this.sessionId));
            this.he > 0 && OO && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var OO;
          null === (OO = this.re) || void 0 === OO || OO.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var OO;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (OO = this.Be) || void 0 === OO ? void 0 : OO.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [yn]: this.yi,
            [En]: this._e
          }
        }
        get yi() {
          var OO, yO, EO;
          return !!this.se && (null === (OO = null === (yO = QB()) || void 0 === yO || null === (EO = yO.isRecording) || void 0 === EO ? void 0 : EO.call(yO)) || void 0 === OO || OO)
        }
        Dn() {
          var OO;
          if (this.se) return;
          this._e = !0;
          const yO = {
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
            EO = this._instance.config.session_recording;
          for (const [QO, hO] of Object.entries(EO || {}))
            if (QO in yO)
              if ("maskInputOptions" === QO) yO.maskInputOptions = kO({
                password: !0
              }, hO);
              else if ("sampling" === QO) {
            const OO = null != hO ? hO : {},
              EO = {};
            VL(OO.mousemove) || (EO.mousemove = OO.mousemove), VL(OO.mouseInteraction) || (EO.mouseInteraction = OO.mouseInteraction), yO.sampling = EO
          } else yO[QO] = hO;
          var LO, zO, nO, dO;
          !0 === (null == EO ? void 0 : EO.captureJsonLd) && !0 !== yO.slimDOMOptions && "all" !== yO.slimDOMOptions && (yO.slimDOMOptions = kO(kO({}, yO.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (yO.recordCanvas = !0, yO.sampling = kO(kO({}, yO.sampling), {}, {
            canvas: this.dn.fps
          }), yO.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, yO.canvasResolutionScale = this.cn, yO.canvasMasking = {
            configured: () => {
              var OO;
              return QL(null === (OO = this._instance.config.session_recording) || void 0 === OO || null === (OO = OO.canvasCapture) || void 0 === OO ? void 0 : OO.maskRegionsFn)
            },
            regionsFn: OO => {
              var yO;
              const EO = null === (yO = this._instance.config.session_recording) || void 0 === yO || null === (yO = yO.canvasCapture) || void 0 === yO ? void 0 : yO.maskRegionsFn;
              if (QL(EO)) try {
                var kO;
                return null !== (kO = EO(OO)) && void 0 !== kO ? kO : null
              } catch (OO) {
                return this.Ie || (this.Ie = !0, nB.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", OO)), null
              }
            }
          }), this.ln && (yO.maskAllInputs = null === (LO = this.ln.maskAllInputs) || void 0 === LO || LO, yO.maskTextSelector = null !== (zO = this.ln.maskTextSelector) && void 0 !== zO ? zO : void 0, yO.blockSelector = null !== (nO = this.ln.blockSelector) && void 0 !== nO ? nO : void 0, yO.maskAllElementAttributes = null !== (dO = this.ln.maskAllElementAttributes) && void 0 !== dO && dO), yO.maskAllElementAttributes && yO.maskAttributeFn && (yO.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, nB.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const BO = QB();
          if (!BO) return void nB.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (OO = this.Bn) && void 0 !== OO ? OO : new gd(BO, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (OO, yO) => {
              const EO = `Too many mutations on node '${OO}'. Rate limiting. This could be due to SVG animations or something similar`;
              nB.info(EO, {
                node: yO
              }), this.log("[SessionRecording] " + EO, "warn")
            },
            onDroppedAttributeMutations: OO => this.fe += OO,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: OO => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += OO
            },
            requestFullSnapshot: () => this.jt()
          });
          const HO = this.vn();
          if (this.se = BO(kO(kO({
              emit: OO => {
                this.onRRwebEmit(OO)
              },
              plugins: HO,
              errorHandler: (OO, yO) => "rrweb" === yO && (this.Me || (this.Me = !0, nB.error("rrweb internal error - recording will continue but may be incomplete", OO)), !0)
            }, yO), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void nB.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == EO ? void 0 : EO.captureJsonLd) && EL && (null == OL ? void 0 : OL.MutationObserver) && !this._n && (this._n = function(OO, yO, EO) {
            const kO = new WeakMap,
              LO = EO.getCaptureState || (() => !0);
            let zO = sd;
            const nO = function(OO, yO) {
                const EO = yO.attributeFilter;
                return yO.maskAllElementAttributes || yO.maskAttributeFn || (null == EO ? void 0 : EO.length) && !EO.includes("id") ? Td : EO => {
                  const kO = OO.getElementById(EO);
                  return !!kO && "SCRIPT" !== kO.nodeName && (!yO.isRecordedElement || yO.isRecordedElement(kO)) && !kB(kO, yO.blockClass, yO.blockSelector)
                }
              }(OO, EO),
              dO = yO => {
                try {
                  const dO = LO();
                  if (!zO || !1 === dO || !yO.isConnected || yO.ownerDocument !== OO || function(OO, yO) {
                      return kB(OO, yO.blockClass, yO.blockSelector) || kB(OO, yO.maskTextClass, yO.maskTextSelector)
                    }(yO, EO)) return;
                  const BO = function(OO) {
                    let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Td,
                      EO = arguments.length > 2 ? arguments[2] : void 0;
                    if (!OO || OO.length > sd) return null;
                    try {
                      const kO = JSON.parse(OO),
                        LO = {
                          maskUrl: EO,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        zO = HL(kO) ? kO.map((OO => OB(OO, yO, LO))) : OB(kO, yO, LO);
                      if (LO.exceeded || gL(zO) || HL(zO) && (!zO.length || zO.some(gL))) return null;
                      const nO = JSON.stringify(zO);
                      return nO.length > 2e4 ? null : [zO, nO]
                    } catch (OO) {
                      return null
                    }
                  }(yO.text, nO, EO.maskUrl);
                  if (!BO) return void kO.delete(yO);
                  const [HO, QO] = BO;
                  if (gL(dO)) return void kO.set(yO, QO);
                  if (kO.get(yO) !== QO) {
                    if (QO.length > zO) return void(zO = 0);
                    EO.emit(HO) && (kO.set(yO, QO), zO -= QO.length)
                  }
                } catch (OO) {
                  return
                }
              };
            try {
              const EO = new yO((OO => {
                try {
                  if (!zO || !1 === LO()) return;
                  const yO = OO => {
                    for (const yO of LB(OO)) dO(yO)
                  };
                  for (const EO of OO)
                    if ("childList" === EO.type) yB(EO.target) && dO(EO.target), EO.addedNodes.forEach(yO);
                    else if ("characterData" === EO.type) {
                    const OO = EO.target.parentNode;
                    OO && yB(OO) && dO(OO)
                  } else "attributes" === EO.type && yB(EO.target) && dO(EO.target)
                } catch (OO) {
                  return
                }
              }));
              return EO.observe(OO, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let yO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  zO && !1 !== LO() && LB(OO.documentElement).forEach((OO => {
                    yO && kO.delete(OO), dO(OO)
                  }))
                },
                stop: () => EO.disconnect()
              }
            } catch (OO) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(EL, OL.MutationObserver, {
            maskUrl: OO => this.mn(OO),
            attributeFilter: yO.attributeFilter,
            blockClass: yO.blockClass,
            blockSelector: yO.blockSelector,
            isRecordedElement: OO => BO.mirror.getId(OO) > 0,
            maskAllElementAttributes: yO.maskAllElementAttributes,
            maskAttributeFn: yO.maskAttributeFn,
            maskTextClass: yO.maskTextClass,
            maskTextSelector: yO.maskTextSelector,
            getCaptureState: () => {
              var OO;
              return !0 !== (null === (OO = this._instance.config.session_recording) || void 0 === OO ? void 0 : OO.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: OO => this.wn(OO)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = DL(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: yO,
            activePlugins: HO.map((OO => null == OO ? void 0 : OO.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(OO, yO) {
          return this.Vt(OO, yO)
        }
      };
      zL.__PosthogExtensions__ = zL.__PosthogExtensions__ || {}, zL.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: OO => ({
          name: "rrweb/console@1",
          observer: Mk,
          options: OO
        }),
        getRecordNetworkPlugin: OO => ({
          name: "rrweb/network@1",
          observer: Tz,
          options: OO
        })
      }, zL.__PosthogExtensions__.rrweb = {
        record: Tk,
        version: "v2",
        wasMaxDepthReached: () => yE,
        resetMaxDepthState() {
          yE = !1, OE = !1
        },
        getLastSnapshotCost: () => xO,
        getMutationCost: () => kO({}, aO),
        getDeferredStylesheetStats: () => kO({}, CO),
        getDiscardedDurationSamples: () => jO,
        getObserverInitFailures: () => WE.size ? Array.from(WE) : void 0,
        resetSnapshotCostState() {
          lO = 0, TO = 0, uO = 0, mO = 0, jO = 0, qO = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, xO = null, NO = null, IO = [], YO = 0, XO = 0, aO = {
            slowestBatchMs: 0
          }, CO = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, zL.__PosthogExtensions__.initSessionRecording = (OO, yO) => new oB(OO, yO)
    }()
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);