export const id = 66;
export const ids = [66];
export const modules = {
  42861: () => {
    ! function() {
      function VV(XV) {
        return (VV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
          return typeof VV
        } : function(VV) {
          return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
        })(XV)
      }

      function XV(XV, PV, tV) {
        return (PV = function(XV) {
          var PV = function(XV) {
            if ("object" != VV(XV) || !XV) return XV;
            var PV = XV[Symbol.toPrimitive];
            if (void 0 !== PV) {
              var tV = PV.call(XV, "string");
              if ("object" != VV(tV)) return tV;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(XV)
          }(XV);
          return "symbol" == VV(PV) ? PV : PV + ""
        }(PV)) in XV ? Object.defineProperty(XV, PV, {
          value: tV,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : XV[PV] = tV, XV
      }

      function PV(VV, XV) {
        var PV = Object.keys(VV);
        if (Object.getOwnPropertySymbols) {
          var tV = Object.getOwnPropertySymbols(VV);
          XV && (tV = tV.filter((function(XV) {
            return Object.getOwnPropertyDescriptor(VV, XV).enumerable
          }))), PV.push.apply(PV, tV)
        }
        return PV
      }

      function tV(VV) {
        for (var tV = 1; arguments.length > tV; tV++) {
          var pV = null != arguments[tV] ? arguments[tV] : {};
          tV % 2 ? PV(Object(pV), !0).forEach((function(PV) {
            XV(VV, PV, pV[PV])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(pV)) : PV(Object(pV)).forEach((function(XV) {
            Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(pV, XV))
          }))
        }
        return VV
      }

      function pV(VV, XV, PV, tV, pV, fV, IV) {
        try {
          var SV = VV[fV](IV),
            gV = SV.value
        } catch (VV) {
          return void PV(VV)
        }
        SV.done ? XV(gV) : Promise.resolve(gV).then(tV, pV)
      }

      function fV(VV) {
        return function() {
          var XV = this,
            PV = arguments;
          return new Promise((function(tV, fV) {
            var IV = VV.apply(XV, PV);

            function SV(VV) {
              pV(IV, tV, fV, SV, gV, "next", VV)
            }

            function gV(VV) {
              pV(IV, tV, fV, SV, gV, "throw", VV)
            }
            SV(void 0)
          }))
        }
      }
      const IV = ["type"];
      var SV = function(VV) {
          return VV[VV.DomContentLoaded = 0] = "DomContentLoaded", VV[VV.Load = 1] = "Load", VV[VV.FullSnapshot = 2] = "FullSnapshot", VV[VV.IncrementalSnapshot = 3] = "IncrementalSnapshot", VV[VV.Meta = 4] = "Meta", VV[VV.Custom = 5] = "Custom", VV[VV.Plugin = 6] = "Plugin", VV
        }({}),
        gV = function(VV) {
          return VV[VV.Mutation = 0] = "Mutation", VV[VV.MouseMove = 1] = "MouseMove", VV[VV.MouseInteraction = 2] = "MouseInteraction", VV[VV.Scroll = 3] = "Scroll", VV[VV.ViewportResize = 4] = "ViewportResize", VV[VV.Input = 5] = "Input", VV[VV.TouchMove = 6] = "TouchMove", VV[VV.MediaInteraction = 7] = "MediaInteraction", VV[VV.StyleSheetRule = 8] = "StyleSheetRule", VV[VV.CanvasMutation = 9] = "CanvasMutation", VV[VV.Font = 10] = "Font", VV[VV.Log = 11] = "Log", VV[VV.Drag = 12] = "Drag", VV[VV.StyleDeclaration = 13] = "StyleDeclaration", VV[VV.Selection = 14] = "Selection", VV[VV.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", VV[VV.CustomElement = 16] = "CustomElement", VV
        }({}),
        jV = function(VV) {
          return VV[VV.MouseUp = 0] = "MouseUp", VV[VV.MouseDown = 1] = "MouseDown", VV[VV.Click = 2] = "Click", VV[VV.ContextMenu = 3] = "ContextMenu", VV[VV.DblClick = 4] = "DblClick", VV[VV.Focus = 5] = "Focus", VV[VV.Blur = 6] = "Blur", VV[VV.TouchStart = 7] = "TouchStart", VV[VV.TouchMove_Departed = 8] = "TouchMove_Departed", VV[VV.TouchEnd = 9] = "TouchEnd", VV[VV.TouchCancel = 10] = "TouchCancel", VV
        }({}),
        ZV = function(VV) {
          return VV[VV.Mouse = 0] = "Mouse", VV[VV.Pen = 1] = "Pen", VV[VV.Touch = 2] = "Touch", VV
        }({}),
        cV = function(VV) {
          return VV[VV["2D"] = 0] = "2D", VV[VV.WebGL = 1] = "WebGL", VV[VV.WebGL2 = 2] = "WebGL2", VV
        }({}),
        bV = function(VV) {
          return VV[VV.Play = 0] = "Play", VV[VV.Pause = 1] = "Pause", VV[VV.Seeked = 2] = "Seeked", VV[VV.VolumeChange = 3] = "VolumeChange", VV[VV.RateChange = 4] = "RateChange", VV
        }({}),
        kV = function(VV) {
          return VV[VV.Document = 0] = "Document", VV[VV.DocumentType = 1] = "DocumentType", VV[VV.Element = 2] = "Element", VV[VV.Text = 3] = "Text", VV[VV.CDATA = 4] = "CDATA", VV[VV.Comment = 5] = "Comment", VV
        }({});

      function LV(VV, XV) {
        return -1 !== VV.indexOf(XV)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var TV = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${TV.source}`, "i"), new RegExp(TV.source, "gi"), "0".repeat(32), "0".repeat(16);
      var wV = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        nV = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        eV = {};

      function sV(VV) {
        if (eV[VV]) return eV[VV];
        const XV = function(VV) {
            var XV, PV;
            const tV = null === (XV = globalThis) || void 0 === XV || null === (XV = XV.Zone) || void 0 === XV || null === (PV = XV.__symbol__) || void 0 === PV ? void 0 : PV.call(XV, VV);
            return tV && globalThis[tV] ? globalThis[tV] : void 0
          }(VV) || globalThis[VV],
          PV = XV.prototype,
          tV = VV in wV ? wV[VV] : void 0,
          pV = Boolean(tV && tV.every((VV => {
            var XV;
            return Boolean(null === (XV = Object.getOwnPropertyDescriptor(PV, VV)) || void 0 === XV || null === (XV = XV.get) || void 0 === XV ? void 0 : XV.toString().includes("[native code]"))
          }))),
          fV = VV in nV ? nV[VV] : void 0,
          IV = Boolean(fV && fV.every((VV => {
            var XV;
            return "function" == typeof PV[VV] && (null === (XV = PV[VV]) || void 0 === XV ? void 0 : XV.toString().includes("[native code]"))
          })));
        if (pV && IV) return eV[VV] = XV.prototype, XV.prototype;
        const SV = document.createElement("iframe");
        SV.style.display = "none";
        let gV = !1;
        try {
          document.body.appendChild(SV);
          const tV = SV.contentWindow;
          if (!tV) return XV.prototype;
          const pV = tV[VV].prototype;
          return pV ? (LV(jV = navigator.userAgent, "AppleWebKit") && !LV(jV, "Chrome") && (SV.classList.add("rr-block", "ph-no-capture"), SV.setAttribute("__rrwebUntaintedPrototype", VV), gV = !0), eV[VV] = pV) : PV
        } catch (VV) {
          return PV
        } finally {
          !gV && SV.parentNode && document.body.removeChild(SV)
        }
        var jV
      }
      var YV = Object.create(null);

      function UV(VV, XV, PV) {
        var tV;
        const pV = YV[VV],
          fV = pV[PV];
        if (fV) return fV.call(XV);
        const IV = sV(VV),
          SV = null === (tV = Object.getOwnPropertyDescriptor(IV, PV)) || void 0 === tV ? void 0 : tV.get;
        return SV ? (pV[PV] = SV, SV.call(XV)) : XV[PV]
      }
      YV.Node = Object.create(null), YV.ShadowRoot = Object.create(null), YV.MutationObserver = Object.create(null), YV.Element = Object.create(null);
      var CV, lV = {};

      function EV(VV, XV, PV) {
        const tV = `${VV}.${String(PV)}`;
        if (lV[tV]) return lV[tV].bind(XV);
        const pV = sV(VV)[PV];
        return "function" != typeof pV ? XV[PV] : (lV[tV] = pV, pV.bind(XV))
      }

      function OV() {
        return sV("MutationObserver").constructor
      }

      function FV(VV, XV, PV) {
        try {
          if (!(XV in VV)) return () => {};
          const tV = VV[XV],
            pV = {
              next: tV
            },
            fV = PV((function() {
              for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
              return pV.next.apply(this, XV)
            }));
          return "function" == typeof fV && (fV.prototype = fV.prototype || {}, Object.defineProperties(fV, {
            __rrweb_original__: {
              enumerable: !1,
              value: tV
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: pV
            }
          })), VV[XV] = fV, () => {
            if (VV[XV] === fV) return void(VV[XV] = pV.next);
            const PV = VV => {
              var XV;
              return "function" == typeof VV ? null !== (XV = VV.__rrweb_layer__) && void 0 !== XV ? XV : VV.__posthog_layer__ : void 0
            };
            let tV = VV[XV],
              IV = PV(tV);
            for (; IV;) {
              if (IV.next === fV) return void(IV.next = pV.next);
              tV = IV.next, IV = PV(tV)
            }
          }
        } catch (VV) {
          return () => {}
        }
      }
      var KV = {
        childNodes: VV => UV("Node", VV, "childNodes"),
        parentNode: VV => UV("Node", VV, "parentNode"),
        parentElement: VV => UV("Node", VV, "parentElement"),
        textContent: VV => UV("Node", VV, "textContent"),
        isConnected(VV) {
          if (void 0 === CV) {
            var XV;
            const VV = null === (XV = Object.getOwnPropertyDescriptor(sV("Node"), "isConnected")) || void 0 === XV ? void 0 : XV.get;
            CV = (null == VV ? void 0 : VV.toString().includes("[native code]")) ? VV : null
          }
          return null == CV ? void 0 : CV.call(VV)
        },
        contains: (VV, XV) => EV("Node", VV, "contains")(XV),
        getRootNode: VV => EV("Node", VV, "getRootNode")(),
        host: VV => VV && "host" in VV ? UV("ShadowRoot", VV, "host") : null,
        styleSheets: VV => VV.styleSheets,
        shadowRoot: VV => VV && "shadowRoot" in VV ? UV("Element", VV, "shadowRoot") : null,
        querySelector: (VV, XV) => EV("Element", VV, "querySelector")(XV),
        querySelectorAll: (VV, XV) => EV("Element", VV, "querySelectorAll")(XV),
        mutationObserver: OV,
        patch: FV
      };

      function rV() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (VV) {}
        return Date.now()
      }
      var WV = 0,
        dV = 0;

      function aV() {
        WV += 1
      }

      function iV() {
        return WV
      }

      function zV(VV, XV) {
        return (XV !== WV || VV > 6e4) && (dV += 1, !0)
      }
      var uV = 0,
        vV = 0,
        DV = 0,
        BV = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        QV = null,
        oV = null,
        hV = [],
        qV = 0,
        GV = 0,
        JV = {
          slowestBatchMs: 0
        },
        NV = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function RV(VV) {
        var XV;
        (uV += 1) > 1 || (BV = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, hV = [], qV = 0, oV = (XV = VV) && XV > 0 ? XV : null, vV = rV(), DV = WV)
      }

      function MV() {
        return 0 === uV ? QV || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (uV -= 1) > 0 ? BV : (BV.durationMs = rV() - vV, BV.deferredStylesheetCount = qV, NV.deferredCount += qV, oV = null, zV(BV.durationMs, DV) ? BV : QV = BV)
      }

      function AV(VV, XV, PV) {
        let tV = VV.length;
        if (PV >= 32) return tV;
        for (let pV = 0; VV.length > pV; pV++) {
          const fV = VV[pV];
          try {
            const VV = fV.cssRules;
            if (VV && VV.length) tV += AV(VV, XV, PV + 1);
            else if (XV && fV.styleSheet) {
              const VV = fV.styleSheet;
              if (!XV.has(VV)) {
                XV.add(VV);
                const pV = VV.rules || VV.cssRules;
                pV && (tV += AV(pV, XV, PV + 1))
              }
            }
          } catch (VV) {}
        }
        return tV
      }

      function yV(VV) {
        if (0 === uV) return;
        const XV = AV(VV, null, 0);
        BV.cssRuleCount += XV, GV > 0 && (BV.nonDeferrableCssRuleCount += XV)
      }

      function xV(VV) {
        GV += 1;
        try {
          return VV()
        } finally {
          GV -= 1
        }
      }

      function HV(VV) {
        uV > 0 && (BV.stylesheetMs += VV)
      }

      function mV(VV) {
        if (0 === uV || null === oV) return !1;
        const XV = BV.cssRuleCount - BV.nonDeferrableCssRuleCount;
        return XV >= oV || XV + function(VV) {
          try {
            const XV = VV && (VV.rules || VV.cssRules);
            if (!XV) return 0;
            const PV = new WeakSet;
            return PV.add(VV), AV(XV, PV, 0)
          } catch (VV) {
            return 0
          }
        }(VV) > oV
      }

      function VX() {
        const VV = hV;
        return hV = [], VV
      }

      function XX() {
        NV.failedCount += 1
      }

      function PX(VV) {
        VV > 0 && (NV.abandonedCount += VV)
      }

      function tX(VV) {
        return tX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
          return typeof VV
        } : function(VV) {
          return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
        }, tX(VV)
      }

      function pX(VV, XV, PV) {
        return (XV = function(VV) {
          var XV = function(VV) {
            if ("object" != tX(VV) || !VV) return VV;
            var XV = VV[Symbol.toPrimitive];
            if (void 0 !== XV) {
              var PV = XV.call(VV, "string");
              if ("object" != tX(PV)) return PV;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(VV)
          }(VV);
          return "symbol" == tX(XV) ? XV : XV + ""
        }(XV)) in VV ? Object.defineProperty(VV, XV, {
          value: PV,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : VV[XV] = PV, VV
      }

      function fX(VV) {
        return VV.nodeType === VV.ELEMENT_NODE
      }

      function IX(VV) {
        const XV = VV && "host" in VV && "mode" in VV && KV.host(VV) || null;
        return Boolean(XV && "shadowRoot" in XV && KV.shadowRoot(XV) === VV)
      }

      function SX(VV) {
        return "[object ShadowRoot]" === {}.toString.call(VV)
      }

      function gX(VV) {
        return VV.includes(" background-clip: text;") && !VV.includes(" -webkit-background-clip: text;") && (VV = VV.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), VV
      }

      function jX(VV) {
        const {
          cssText: XV
        } = VV;
        if (3 > XV.split('"').length) return XV;
        const PV = ["@import", `url(${JSON.stringify(VV.href)})`];
        return "" === VV.layerName ? PV.push("layer") : VV.layerName && PV.push(`layer(${VV.layerName})`), VV.supportsText && PV.push(`supports(${VV.supportsText})`), VV.media.length && PV.push(VV.media.mediaText), PV.join(" ") + ";"
      }
      var ZX = 0;

      function cX(VV) {
        const XV = 0 === ZX,
          PV = XV ? rV() : 0;
        ZX += 1;
        try {
          const XV = VV.rules || VV.cssRules;
          if (!XV) return null;
          yV(XV);
          let PV = VV.href;
          return !PV && VV.ownerNode && (PV = VV.ownerNode.baseURI), gX(Array.from(XV, (VV => bX(VV, PV))).join(""))
        } catch (VV) {
          return null
        } finally {
          ZX -= 1, XV && HV(rV() - PV)
        }
      }

      function bX(VV, XV) {
        if (LX(VV)) {
          let XV;
          try {
            XV = cX(VV.styleSheet) || jX(VV)
          } catch (PV) {
            XV = VV.cssText
          }
          try {
            var PV;
            if (XV && (null === (PV = VV.styleSheet) || void 0 === PV ? void 0 : PV.href)) return WX(XV, VV.styleSheet.href)
          } catch (VV) {}
          return XV
        } {
          let PV = VV.cssText;
          return TX(VV) && VV.selectorText.includes(":") && (PV = kX(PV)), XV ? WX(PV, XV) : PV
        }
      }

      function kX(VV) {
        return VV.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function LX(VV) {
        return "styleSheet" in VV
      }

      function TX(VV) {
        return "selectorText" in VV
      }
      var wX = /^-?[A-Za-z_][\w-]*$/,
        nX = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var eX = class {
        constructor() {
          pX(this, "idNodeMap", new Map), pX(this, "nodeMetaMap", new WeakMap)
        }
        getId(VV) {
          var XV, PV;
          return VV && null !== (XV = null === (PV = this.getMeta(VV)) || void 0 === PV ? void 0 : PV.id) && void 0 !== XV ? XV : -1
        }
        xpV(VV) {
          return this.idNodeMap.get(VV) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(VV) {
          return this.nodeMetaMap.get(VV) || null
        }
        removeNodeFromMap(VV) {
          const XV = this.getId(VV);
          if (this.idNodeMap.delete(XV), VV.childNodes && VV.childNodes.forEach((VV => this.removeNodeFromMap(VV))), fX(VV)) {
            const XV = KV.shadowRoot(VV);
            XV && this.removeNodeFromMap(XV), "IFRAME" === VV.nodeName && VV.contentDocument && this.removeNodeFromMap(VV.contentDocument)
          }
        }
        has(VV) {
          return this.idNodeMap.has(VV)
        }
        hasNode(VV) {
          return this.nodeMetaMap.has(VV)
        }
        add(VV, XV) {
          this.idNodeMap.set(XV.id, VV), this.nodeMetaMap.set(VV, XV)
        }
        replace(VV, XV) {
          const PV = this.xpV(VV);
          if (PV) {
            const VV = this.nodeMetaMap.get(PV);
            VV && this.nodeMetaMap.set(XV, VV)
          }
          this.idNodeMap.set(VV, XV)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function sX(VV) {
        let {
          element: XV,
          maskInputOptions: PV,
          tagName: tV,
          type: pV,
          value: fV,
          maskInputFn: IV
        } = VV, SV = fV || "";
        const gV = pV && YX(pV);
        return (PV[tV.toLowerCase()] || gV && PV[gV]) && (SV = IV ? IV(SV, XV) : "*".repeat(SV.length)), SV
      }

      function YX(VV) {
        return VV.toLowerCase()
      }
      var UX = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function CX(VV) {
        let {
          element: XV,
          name: PV,
          value: tV,
          maskAllElementAttributes: pV,
          maskAttributeFn: fV,
          isGenerated: IV = !1
        } = VV;
        return tV ? pV ? IV && UX.has(YX(PV)) ? tV : "*".repeat(tV.length) : fV ? fV(PV, tV, XV) : tV : tV
      }
      var lX = "__rrweb_original__";

      function EX(VV) {
        try {
          const XV = VV.type;
          return VV.hasAttribute("data-rr-is-password") ? "password" : XV ? YX(XV) : null
        } catch (VV) {
          return null
        }
      }
      var OX = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        FX = /^(?:[a-z+]+:)?\/\//i,
        KX = /^www\..*/i,
        rX = /^(data:)([^,]*),(.*)/i;

      function WX(VV, XV) {
        return (VV || "").replace(OX, ((VV, PV, tV, pV, fV, IV) => {
          const SV = tV || fV || IV,
            gV = PV || pV || "";
          if (!SV) return VV;
          if (FX.test(SV) || KX.test(SV)) return `url(${gV}${SV}${gV})`;
          if (rX.test(SV)) return `url(${gV}${SV}${gV})`;
          if ("/" === SV[0]) return `url(${gV}${function(VV){let XV="";return XV=VV.indexOf("//")>-1?VV.split("/").slice(0,3).join("/"):VV.split("/")[0],XV=XV.split("?")[0],XV}(XV)+SV}${gV})`;
          const jV = XV.split("/"),
            ZV = SV.split("/");
          jV.pop();
          for (const XV of ZV) "." !== XV && (".." === XV ? jV.pop() : jV.push(XV));
          return `url(${gV}${jV.join("/")}${gV})`
        }))
      }
      var dX, aX, iX = new Map,
        zX = 1,
        uX = new RegExp("[^a-z0-9-_:]");

      function vX() {
        return zX++
      }
      var DX = !1,
        BX = /^[^ \t\n\r\u000c]+/,
        QX = /^[, \t\n\r\u000c]+/,
        oX = new WeakMap;

      function hX(VV, XV) {
        return XV && "" !== XV.trim() ? qX(VV, XV) : XV
      }

      function qX(VV, XV) {
        let PV = oX.get(VV);
        if (PV || (PV = VV.createElement("a"), oX.set(VV, PV)), XV) {
          if (XV.startsWith("blob:") || XV.startsWith("data:")) return XV
        } else XV = "";
        return PV.setAttribute("href", XV), PV.href
      }

      function GX(VV, XV) {
        return (null == XV ? void 0 : XV.maxBase64ImageLength) ? function(VV, XV) {
          return XV && VV.length > XV ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : VV
        }(VV, XV.maxBase64ImageLength) : VV
      }

      function JX(VV, XV, PV, tV, pV, fV) {
        if (!tV) return tV;
        if ("src" === PV || "href" === PV && ("use" !== XV || "#" !== tV[0])) {
          if ("link" === XV && pV) {
            var IV;
            const VV = null === (IV = pV.sheet) || void 0 === IV ? void 0 : IV.href;
            if (VV) return VV
          }
          const PV = hX(VV, tV);
          if (PV.startsWith("data:")) {
            if ("img" === XV && pV) {
              let VV = PV;
              return ((null == fV ? void 0 : fV.type) || void 0 !== (null == fV ? void 0 : fV.quality)) && (VV = function(VV, XV, PV, tV) {
                if (1e5 > XV.length) return XV;
                if (!VV.complete || 0 === VV.naturalWidth) return XV;
                if (VV.naturalWidth > 4096 || VV.naturalHeight > 4096) return XV;
                const pV = iX.get(XV);
                if (pV && pV.type === PV && pV.quality === tV) return pV.result;
                try {
                  const pV = document.createElement("canvas");
                  pV.width = VV.naturalWidth, pV.height = VV.naturalHeight;
                  const fV = pV.getContext("2d");
                  if (!fV) return XV;
                  fV.drawImage(VV, 0, 0);
                  const IV = pV.toDataURL(PV || "image/webp", null != tV ? tV : .4),
                    SV = XV.length > IV.length ? IV : XV;
                  if (iX.size >= 10) {
                    const VV = iX.keys().next().value;
                    void 0 !== VV && iX.delete(VV)
                  }
                  return iX.set(XV, {
                    type: PV,
                    quality: tV,
                    result: SV
                  }), SV
                } catch (VV) {
                  return XV
                }
              }(pV, PV, fV.type, fV.quality)), GX(VV, fV)
            }
            if ("image" === XV) return GX(PV, fV)
          }
          return PV
        }
        if ("xlink:href" === PV && "#" !== tV[0]) {
          const PV = hX(VV, tV);
          return "image" === XV && PV.startsWith("data:") ? GX(PV, fV) : PV
        }
        return "background" !== PV || "table" !== XV && "td" !== XV && "th" !== XV ? "srcset" === PV ? function(VV, XV) {
          if ("" === XV.trim()) return XV;
          let PV = 0;

          function tV(VV) {
            let tV;
            const pV = VV.exec(XV.substring(PV));
            return pV ? (tV = pV[0], PV += tV.length, tV) : ""
          }
          const pV = [];
          for (; tV(QX), XV.length > PV;) {
            let fV = tV(BX);
            if ("," === fV.slice(-1)) fV = hX(VV, fV.substring(0, fV.length - 1)), pV.push(fV);
            else {
              let tV = "";
              fV = hX(VV, fV);
              let IV = !1;
              for (;;) {
                const VV = XV.charAt(PV);
                if ("" === VV) {
                  pV.push((fV + tV).trim());
                  break
                }
                if (IV) ")" === VV && (IV = !1);
                else {
                  if ("," === VV) {
                    PV += 1, pV.push((fV + tV).trim());
                    break
                  }
                  "(" === VV && (IV = !0)
                }
                tV += VV, PV += 1
              }
            }
          }
          return pV.join(", ")
        }(VV, tV) : "style" === PV ? WX(tV, qX(VV)) : "object" === XV && "data" === PV ? hX(VV, tV) : tV : hX(VV, tV)
      }

      function NX(VV, XV, PV) {
        return ("video" === VV || "audio" === VV) && "autoplay" === YX(XV)
      }

      function RX(VV) {
        return "string" == typeof VV && YX(VV).split(/\s+/).includes("stylesheet")
      }

      function MX(VV, XV, PV) {
        if (!VV) return !1;
        if (VV.nodeType !== VV.ELEMENT_NODE) return !!PV && MX(KV.parentNode(VV), XV, PV);
        for (let tV = VV.classList.length; tV--;)
          if (XV.test(VV.classList[tV])) return !0;
        return !!PV && MX(KV.parentNode(VV), XV, PV)
      }

      function AX(VV, XV, PV, tV) {
        let pV;
        if (fX(VV)) {
          if (pV = VV, !KV.childNodes(pV).length) return !1
        } else {
          if (null === KV.parentElement(VV)) return !1;
          pV = KV.parentElement(VV)
        }
        try {
          if ("string" == typeof XV) {
            if (tV) {
              if (pV.closest(`.${XV}`)) return !0
            } else if (pV.classList.contains(XV)) return !0
          } else if (MX(pV, XV, tV)) return !0;
          if (PV)
            if (tV) {
              if (pV.closest(PV)) return !0
            } else if (pV.matches(PV)) return !0
        } catch (VV) {}
        return !1
      }

      function yX(VV, XV, PV) {
        const tV = VV.removeEventListener;
        "function" == typeof tV && tV.call(VV, XV, PV)
      }
      var xX = new Map;

      function HX(VV, XV) {
        return Array.from(VV.styleSheets).find((VV => VV.href === XV))
      }

      function mX(VV) {
        return null == VV ? "" : VV.toLowerCase()
      }
      var VP = !1,
        XP = !1;

      function PP(VV, XV) {
        const {
          doc: PV,
          mirror: tV,
          blockClass: pV,
          blockSelector: fV,
          maskTextClass: IV,
          maskTextSelector: SV,
          skipChild: gV = !1,
          inlineStylesheet: jV = !0,
          maskInputOptions: ZV = {},
          maskTextFn: cV,
          maskInputFn: bV,
          maskAllElementAttributes: LV = !1,
          maskAttributeFn: TV,
          slimDOMOptions: wV,
          dataURLOptions: nV = {},
          inlineImages: eV = !1,
          recordCanvas: sV = !1,
          canvasMaskingConfigured: YV,
          onSerialize: UV,
          onIframeLoad: CV,
          iframeLoadTimeout: lV = 5e3,
          onIframeListenerRegistered: EV,
          onStylesheetLoad: OV,
          stylesheetLoadTimeout: FV = 5e3,
          keepIframeSrcFn: rV = () => !1,
          newlyAddedElement: WV = !1,
          depth: dV = 0,
          maxDepth: aV = 50
        } = XV;
        let {
          needsMask: iV
        } = XV, {
          preserveWhiteSpace: zV = !0
        } = XV;
        if (dV >= aV) return XP = !0, VP || (VP = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${aV}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        iV || (iV = AX(VV, IV, SV, void 0 === iV)), uV > 0 && (BV.nodeCount += 1);
        const vV = function(VV, XV) {
          const {
            doc: PV,
            mirror: tV,
            blockClass: pV,
            blockSelector: fV,
            needsMask: IV,
            inlineStylesheet: SV,
            maskInputOptions: gV = {},
            maskTextFn: jV,
            maskInputFn: ZV,
            maskAllElementAttributes: cV = !1,
            maskAttributeFn: bV,
            dataURLOptions: LV = {},
            inlineImages: TV,
            recordCanvas: wV,
            canvasMaskingConfigured: nV,
            keepIframeSrcFn: eV,
            newlyAddedElement: sV = !1
          } = XV, YV = function(VV, XV) {
            if (!XV.hasNode(VV)) return;
            const PV = XV.getId(VV);
            return 1 === PV ? void 0 : PV
          }(PV, tV);
          switch (VV.nodeType) {
            case VV.DOCUMENT_NODE:
              return "CSS1Compat" !== VV.compatMode ? {
                type: kV.Document,
                childNodes: [],
                compatMode: VV.compatMode
              } : {
                type: kV.Document,
                childNodes: []
              };
            case VV.DOCUMENT_TYPE_NODE:
              return {
                type: kV.DocumentType, name: VV.name, publicId: VV.publicId, systemId: VV.systemId, rootId: YV
              };
            case VV.ELEMENT_NODE:
              return function(VV, XV) {
                const {
                  doc: PV,
                  blockClass: tV,
                  blockSelector: pV,
                  inlineStylesheet: fV,
                  maskInputOptions: IV = {},
                  maskInputFn: SV,
                  maskAllElementAttributes: gV = !1,
                  maskAttributeFn: jV,
                  dataURLOptions: ZV = {},
                  inlineImages: cV,
                  recordCanvas: bV,
                  canvasMaskingConfigured: LV,
                  keepIframeSrcFn: TV,
                  newlyAddedElement: wV = !1,
                  rootId: nV
                } = XV, eV = function(VV, XV, PV) {
                  try {
                    if ("string" == typeof XV) {
                      if (VV.classList.contains(XV)) return !0
                    } else
                      for (let PV = VV.classList.length; PV--;)
                        if (XV.test(VV.classList[PV])) return !0;
                    if (PV) return VV.matches(PV)
                  } catch (VV) {}
                  return !1
                }(VV, tV, pV), sV = function(VV) {
                  if (VV instanceof HTMLFormElement) return "form";
                  const XV = YX(VV.tagName);
                  return uX.test(XV) ? "div" : XV
                }(VV), YV = new Set;
                let UV = {};
                const CV = VV.attributes.length;
                for (let kV = 0; CV > kV; kV++) {
                  const XV = VV.attributes[kV];
                  NX(sV, XV.name) || (UV[XV.name] = JX(PV, sV, YX(XV.name), XV.value, VV, ZV))
                }
                if ("link" === sV && fV && !eV && RX(UV.rel)) {
                  let XV = VV.sheet;
                  if (!XV) {
                    const tV = function(VV) {
                      return VV.href
                    }(VV);
                    tV && (XV = HX(PV, tV), !XV && tV.includes(".css")) && (XV = HX(PV, window.location.origin + "/" + tV.replace(window.location.href, "")))
                  }
                  let tV = null;
                  XV && (mV(XV) ? uV > 0 && (hV.push(VV), qV += 1) : tV = cX(XV)), tV && (delete UV.rel, delete UV.href, UV._cssText = tV)
                }
                var lV;
                if ("style" === sV && VV.sheet && !(VV.innerText || KV.textContent(VV) || "").trim().length) {
                  const XV = xV((() => cX(VV.sheet)));
                  XV && (UV._cssText = XV)
                }
                if ("input" === sV || "textarea" === sV || "select" === sV) {
                  const XV = VV.value,
                    PV = VV.checked;
                  "radio" !== UV.type && "checkbox" !== UV.type && "submit" !== UV.type && "button" !== UV.type && XV ? UV.value = sX({
                    element: VV,
                    type: EX(VV),
                    tagName: sV,
                    value: XV,
                    maskInputOptions: IV,
                    maskInputFn: SV
                  }) : PV && (UV.checked = PV)
                }
                if ("option" === sV && (VV.selected && !IV.select ? UV.selected = !0 : delete UV.selected), "dialog" === sV && VV.open) {
                  try {
                    UV.rr_open_mode = VV.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (VV) {
                    UV.rr_open_mode = "modal", UV.ph_rr_could_not_detect_modal = !0
                  }
                  YV.add("rr_open_mode")
                }
                if ("canvas" === sV && bV && !(null == LV ? void 0 : LV())) try {
                  if ("2d" === VV.__context)(function(VV) {
                    const XV = VV.getContext("2d");
                    if (!XV) return !0;
                    for (let PV = 0; VV.width > PV; PV += 50)
                      for (let tV = 0; VV.height > tV; tV += 50) {
                        const pV = XV.getImageData,
                          fV = lX in pV ? pV[lX] : pV;
                        let IV;
                        try {
                          IV = fV.call(XV, PV, tV, Math.min(50, VV.width - PV), Math.min(50, VV.height - tV))
                        } catch (VV) {
                          return !1
                        }
                        if (new Uint32Array(IV.data.buffer).some((VV => 0 !== VV))) return !1
                      }
                    return !0
                  })(VV) || (UV.rr_dataURL = VV.toDataURL(ZV.type, ZV.quality));
                  else if (!("__context" in VV)) {
                    const XV = VV.toDataURL(ZV.type, ZV.quality),
                      tV = PV.createElement("canvas");
                    tV.width = VV.width, tV.height = VV.height, XV !== tV.toDataURL(ZV.type, ZV.quality) && (UV.rr_dataURL = XV)
                  }
                } catch (VV) {
                  "SecurityError" === (null == (lV = VV) ? void 0 : lV.name) ? DX || (DX = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", lV)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", lV)
                }
                let EV, OV = !1;
                if ("img" === sV && cV) {
                  dX || (dX = PV.createElement("canvas"), aX = dX.getContext("2d"));
                  const XV = VV,
                    tV = XV.currentSrc || XV.getAttribute("src") || "<unknown-src>",
                    pV = XV.crossOrigin,
                    fV = (XV, PV) => OV ? CX({
                      element: VV,
                      name: XV,
                      value: PV,
                      maskAllElementAttributes: gV,
                      maskAttributeFn: jV
                    }) : PV,
                    IV = () => {
                      yX(XV, "load", IV);
                      try {
                        dX.width = XV.naturalWidth, dX.height = XV.naturalHeight, aX.drawImage(XV, 0, 0);
                        const VV = dX.toDataURL(ZV.type, ZV.quality);
                        UV.rr_dataURL = fV("rr_dataURL", VV)
                      } catch (VV) {
                        if ("anonymous" !== XV.crossOrigin) return XV.crossOrigin = "anonymous", void(XV.complete && 0 !== XV.naturalWidth ? IV() : XV.addEventListener("load", IV));
                        console.warn(`Cannot inline img src=${tV}! Error: ${VV}`)
                      }
                      "anonymous" === XV.crossOrigin && (pV ? UV.crossOrigin = fV("crossOrigin", pV) : XV.removeAttribute("crossorigin"))
                    };
                  XV.complete && 0 !== XV.naturalWidth ? IV() : XV.addEventListener("load", IV)
                }
                if ("audio" === sV || "video" === sV) {
                  const XV = UV;
                  XV.rr_mediaState = VV.paused ? "paused" : "played", YV.add("rr_mediaState"), XV.rr_mediaCurrentTime = VV.currentTime, XV.rr_mediaPlaybackRate = VV.playbackRate, XV.rr_mediaMuted = VV.muted, XV.rr_mediaLoop = VV.loop, XV.rr_mediaVolume = VV.volume
                }
                if (wV || (VV.scrollLeft && (UV.rr_scrollLeft = VV.scrollLeft), VV.scrollTop && (UV.rr_scrollTop = VV.scrollTop)), eV) {
                  var FV, rV, WV;
                  const {
                    width: XV,
                    height: tV,
                    left: pV,
                    top: fV
                  } = VV.getBoundingClientRect(), IV = null === (FV = PV.defaultView) || void 0 === FV ? void 0 : FV.getComputedStyle(VV);
                  UV = {
                    class: UV.class,
                    rr_width: `${XV}px`,
                    rr_height: `${tV}px`,
                    rr_left: `${Math.floor(pV+((null===(rV=PV.defaultView)||void 0===rV?void 0:rV.scrollX)||0))}px`,
                    rr_top: `${Math.floor(fV+((null===(WV=PV.defaultView)||void 0===WV?void 0:WV.scrollY)||0))}px`
                  }, YV.add("rr_width"), YV.add("rr_height"), YV.add("rr_left"), YV.add("rr_top"), IV && (UV.rr_position = IV.position || "static", YV.add("rr_position"), IV.transform && "none" !== IV.transform && (UV.rr_transform = IV.transform, YV.add("rr_transform")), IV.display && IV.display.startsWith("inline") && (UV.rr_display = IV.display, YV.add("rr_display")))
                }
                if ("iframe" !== sV || TV(UV.src) || (VV.contentDocument || (UV.rr_src = UV.src), delete UV.src), gV || jV)
                  for (const [kV, KV] of Object.entries(UV)) "string" != typeof KV && null !== KV || (UV[kV] = CX({
                    element: VV,
                    name: kV,
                    value: KV,
                    maskAllElementAttributes: gV,
                    maskAttributeFn: jV,
                    isGenerated: YV.has(kV)
                  }));
                OV = !0;
                try {
                  customElements.get(sV) && (EV = !0)
                } catch (VV) {}
                return {
                  type: kV.Element,
                  tagName: sV,
                  attributes: UV,
                  childNodes: [],
                  isSVG: (dV = VV, Boolean("svg" === dV.tagName || dV.ownerSVGElement) || void 0),
                  needBlock: eV,
                  rootId: nV,
                  isCustom: EV
                };
                var dV
              }(VV, {
                doc: PV,
                blockClass: pV,
                blockSelector: fV,
                inlineStylesheet: SV,
                maskInputOptions: gV,
                maskInputFn: ZV,
                maskAllElementAttributes: cV,
                maskAttributeFn: bV,
                dataURLOptions: LV,
                inlineImages: TV,
                recordCanvas: wV,
                canvasMaskingConfigured: nV,
                keepIframeSrcFn: eV,
                newlyAddedElement: sV,
                rootId: YV
              });
            case VV.TEXT_NODE:
              return function(VV, XV) {
                const {
                  needsMask: PV,
                  maskTextFn: tV,
                  rootId: pV
                } = XV, fV = KV.parentNode(VV), IV = fV && fV.tagName;
                let SV = KV.textContent(VV);
                const gV = "STYLE" === IV || void 0,
                  jV = "SCRIPT" === IV || void 0;
                if (gV && SV) {
                  try {
                    var ZV;
                    if (VV.nextSibling || VV.previousSibling);
                    else if (mV(fV.sheet));
                    else if (null === (ZV = fV.sheet) || void 0 === ZV ? void 0 : ZV.cssRules) {
                      const VV = cX(fV.sheet);
                      VV && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(VV) && (SV = VV)
                    }
                  } catch (XV) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${XV}`, VV)
                  }
                  SV = WX(SV, qX(XV.doc))
                }
                return jV && (SV = "SCRIPT_PLACEHOLDER"), !gV && !jV && SV && PV && (SV = tV ? tV(SV, KV.parentElement(VV)) : SV.replace(/[\S]/g, "*")), {
                  type: kV.Text,
                  textContent: SV || "",
                  isStyle: gV,
                  rootId: pV
                }
              }(VV, {
                doc: PV,
                needsMask: IV,
                maskTextFn: jV,
                rootId: YV
              });
            case VV.CDATA_SECTION_NODE:
              return {
                type: kV.CDATA, textContent: "", rootId: YV
              };
            case VV.COMMENT_NODE:
              return {
                type: kV.Comment, textContent: KV.textContent(VV) || "", rootId: YV
              };
            default:
              return !1
          }
        }(VV, {
          doc: PV,
          mirror: tV,
          blockClass: pV,
          blockSelector: fV,
          needsMask: iV,
          inlineStylesheet: jV,
          maskInputOptions: ZV,
          maskTextFn: cV,
          maskInputFn: bV,
          maskAllElementAttributes: LV,
          maskAttributeFn: TV,
          dataURLOptions: nV,
          inlineImages: eV,
          recordCanvas: sV,
          canvasMaskingConfigured: YV,
          keepIframeSrcFn: rV,
          newlyAddedElement: WV
        });
        if (!vV) return console.warn(VV, "not serialized"), null;
        let DV;
        DV = tV.hasNode(VV) ? tV.getId(VV) : function(VV, XV) {
          if (XV.comment && VV.type === kV.Comment) return !0;
          if (VV.type === kV.Element) {
            if (XV.script && ("script" === VV.tagName || "link" === VV.tagName && ("preload" === VV.attributes.rel && "script" === VV.attributes.as || "modulepreload" === VV.attributes.rel) || "link" === VV.tagName && "prefetch" === VV.attributes.rel && "string" == typeof VV.attributes.href && "js" === function(VV) {
                var XV;
                let PV;
                try {
                  PV = new URL(VV, window.location.href)
                } catch (VV) {
                  return null
                }
                const tV = PV.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (XV = null == tV ? void 0 : tV[1]) && void 0 !== XV ? XV : null
              }(VV.attributes.href))) return !0;
            if (XV.headFavicon && ("link" === VV.tagName && "shortcut icon" === VV.attributes.rel || "meta" === VV.tagName && (mX(VV.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === mX(VV.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(mX(VV.attributes.rel))))) return !0;
            if ("meta" === VV.tagName) {
              if (XV.headMetaDescKeywords && mX(VV.attributes.name).match(/^description|keywords$/)) return !0;
              if (XV.headMetaSocial && (mX(VV.attributes.property).match(/^(og|twitter|fb):/) || mX(VV.attributes.name).match(/^(og|twitter):/) || "pinterest" === mX(VV.attributes.name))) return !0;
              if (XV.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(mX(VV.attributes.name))) return !0;
              if (XV.headMetaHttpEquiv && void 0 !== VV.attributes["http-equiv"]) return !0;
              if (XV.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(mX(VV.attributes.name)) || mX(VV.attributes.property).match(/^article:/) || mX(VV.attributes.property).match(/^product:/))) return !0;
              if (XV.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(mX(VV.attributes.name))) return !0
            }
          }
          return !1
        }(vV, wV) || !zV && vV.type === kV.Text && !vV.isStyle && !vV.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : vX();
        const QV = Object.assign(vV, {
          id: DV
        });
        if (tV.add(VV, QV), -2 === DV) return null;
        UV && UV(VV);
        let oV = !gV;
        if (QV.type === kV.Element) {
          oV = oV && !QV.needBlock, delete QV.needBlock;
          const XV = KV.shadowRoot(VV);
          XV && SX(XV) && (QV.isShadowHost = !0)
        }
        if ((QV.type === kV.Document || QV.type === kV.Element) && oV) {
          wV.headWhitespace && QV.type === kV.Element && "head" === QV.tagName && (zV = !1);
          const XV = {
            doc: PV,
            mirror: tV,
            blockClass: pV,
            blockSelector: fV,
            needsMask: iV,
            maskTextClass: IV,
            maskTextSelector: SV,
            skipChild: gV,
            inlineStylesheet: jV,
            maskInputOptions: ZV,
            maskTextFn: cV,
            maskInputFn: bV,
            maskAllElementAttributes: LV,
            maskAttributeFn: TV,
            slimDOMOptions: wV,
            dataURLOptions: nV,
            inlineImages: eV,
            recordCanvas: sV,
            canvasMaskingConfigured: YV,
            preserveWhiteSpace: zV,
            onSerialize: UV,
            onIframeLoad: CV,
            iframeLoadTimeout: lV,
            onIframeListenerRegistered: EV,
            onStylesheetLoad: OV,
            stylesheetLoadTimeout: FV,
            keepIframeSrcFn: rV,
            depth: dV + 1,
            maxDepth: aV
          };
          if (QV.type === kV.Element && "textarea" === QV.tagName && void 0 !== QV.attributes.value);
          else
            for (const PV of Array.from(KV.childNodes(VV))) {
              const VV = PP(PV, XV);
              VV && QV.childNodes.push(VV)
            }
          let WV = null;
          if (fX(VV) && (WV = KV.shadowRoot(VV)))
            for (const VV of Array.from(KV.childNodes(WV))) {
              const PV = PP(VV, XV);
              PV && (SX(WV) && (PV.isShadow = !0), QV.childNodes.push(PV))
            }
        }
        const GV = KV.parentNode(VV);
        if (GV && IX(GV) && SX(GV) && (QV.isShadow = !0), QV.type === kV.Element && "iframe" === QV.tagName) {
          const XV = function(VV, XV, PV) {
            const tV = () => {},
              pV = VV.contentWindow;
            if (!pV) return tV;
            let fV;
            try {
              fV = pV.document.readyState
            } catch (VV) {
              return tV
            }
            const IV = () => XV();
            if ("complete" !== fV) {
              let tV = !1,
                pV = null;
              const fV = () => {
                  tV || (tV = !0, null !== pV && (clearTimeout(pV), pV = null), yX(VV, "load", SV), VV.addEventListener("load", IV), XV())
                },
                SV = () => fV();
              return pV = setTimeout(fV, PV), VV.addEventListener("load", SV), () => {
                null !== pV && (clearTimeout(pV), pV = null), tV ? yX(VV, "load", IV) : (tV = !0, yX(VV, "load", SV))
              }
            }
            const SV = "about:blank";
            let gV;
            try {
              gV = pV.location.href
            } catch (VV) {
              return tV
            }
            if (gV !== SV || VV.src === SV || "" === VV.src) {
              const PV = setTimeout(XV, 0);
              return VV.addEventListener("load", IV), () => {
                clearTimeout(PV), yX(VV, "load", IV)
              }
            }
            return VV.addEventListener("load", IV), () => {
              yX(VV, "load", IV)
            }
          }(VV, (() => {
            const XV = VV.contentDocument;
            if (XV && CV) {
              const PV = PP(XV, {
                doc: XV,
                mirror: tV,
                blockClass: pV,
                blockSelector: fV,
                needsMask: iV,
                maskTextClass: IV,
                maskTextSelector: SV,
                skipChild: !1,
                inlineStylesheet: jV,
                maskInputOptions: ZV,
                maskTextFn: cV,
                maskInputFn: bV,
                maskAllElementAttributes: LV,
                maskAttributeFn: TV,
                slimDOMOptions: wV,
                dataURLOptions: nV,
                inlineImages: eV,
                recordCanvas: sV,
                canvasMaskingConfigured: YV,
                preserveWhiteSpace: zV,
                onSerialize: UV,
                onIframeLoad: CV,
                iframeLoadTimeout: lV,
                onIframeListenerRegistered: EV,
                onStylesheetLoad: OV,
                stylesheetLoadTimeout: FV,
                keepIframeSrcFn: rV,
                depth: dV + 1,
                maxDepth: aV
              });
              PV && CV(VV, PV)
            }
          }), lV);
          null == EV || EV(VV, XV)
        }
        return QV.type === kV.Element && "link" === QV.tagName && RX(QV.attributes.rel) && function(XV, gV, kV) {
          if (xX.has(XV)) return;
          let EV;
          try {
            EV = XV.sheet
          } catch (VV) {
            return
          }
          if (EV) return;
          const KV = new AbortController;
          let WV = !1;
          const uV = () => {
              if (!WV) {
                WV = !0;
                try {
                  (() => {
                    if (OV) {
                      const XV = PP(VV, {
                        doc: PV,
                        mirror: tV,
                        blockClass: pV,
                        blockSelector: fV,
                        needsMask: iV,
                        maskTextClass: IV,
                        maskTextSelector: SV,
                        skipChild: !1,
                        inlineStylesheet: jV,
                        maskInputOptions: ZV,
                        maskTextFn: cV,
                        maskInputFn: bV,
                        maskAllElementAttributes: LV,
                        maskAttributeFn: TV,
                        slimDOMOptions: wV,
                        dataURLOptions: nV,
                        inlineImages: eV,
                        recordCanvas: sV,
                        canvasMaskingConfigured: YV,
                        preserveWhiteSpace: zV,
                        onSerialize: UV,
                        onIframeLoad: CV,
                        iframeLoadTimeout: lV,
                        onStylesheetLoad: OV,
                        stylesheetLoadTimeout: FV,
                        keepIframeSrcFn: rV,
                        depth: dV,
                        maxDepth: aV
                      });
                      XV && OV(VV, XV)
                    }
                  })()
                } finally {
                  xX.delete(XV), KV.abort()
                }
              }
            },
            vV = setTimeout(uV, kV);
          KV.signal.addEventListener("abort", (() => clearTimeout(vV)), {
            once: !0
          }), XV.addEventListener("load", uV, {
            signal: KV.signal,
            once: !0
          }), xX.set(XV, KV)
        }(VV, 0, FV), QV
      }

      function tP(VV) {
        return !0 === VV || "all" === VV ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === VV,
          headMetaDescKeywords: "all" === VV,
          headTitleMutations: "all" === VV
        } : !1 === VV ? {} : VV
      }
      var pP = class VV {
        constructor() {
          pX(this, "parentElement", null), pX(this, "parentNode", null), pX(this, "ownerDocument", void 0), pX(this, "firstChild", null), pX(this, "lastChild", null), pX(this, "previousSibling", null), pX(this, "nextSibling", null), pX(this, "ELEMENT_NODE", 1), pX(this, "TEXT_NODE", 3), pX(this, "nodeType", void 0), pX(this, "nodeName", void 0), pX(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const VV = [];
          let XV = this.firstChild;
          for (; XV;) VV.push(XV), XV = XV.nextSibling;
          return VV
        }
        contains(XV) {
          if (!(XV instanceof VV)) return !1;
          if (XV.ownerDocument !== this.ownerDocument) return !1;
          if (XV === this) return !0;
          for (; XV.parentNode;) {
            if (XV.parentNode === this) return !0;
            XV = XV.parentNode
          }
          return !1
        }
        appendChild(VV) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(VV, XV) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(VV) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function fP(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const tV = {
          capture: !0,
          passive: !0
        };
        return PV.addEventListener(VV, XV, tV), () => IP(PV, VV, XV, tV)
      }

      function IP(VV, XV, PV, tV) {
        SP((() => {
          const pV = VV.removeEventListener;
          "function" == typeof pV && (void 0 !== tV ? pV.call(VV, XV, PV, tV) : pV.call(VV, XV, PV))
        }))
      }

      function SP(VV) {
        try {
          VV()
        } catch (VV) {
          if (!(VV instanceof DOMException && "SecurityError" === VV.name)) throw VV
        }
      }

      function gP(VV) {
        VV.forEach((VV => {
          if ("function" == typeof VV) try {
            VV()
          } catch (VV) {}
        }))
      }
      var jP = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        ZP = {
          map: {},
          getId: () => (console.warn(jP), -1),
          xpV: () => (console.warn(jP), null),
          removeNodeFromMap() {
            console.warn(jP)
          },
          has: () => (console.warn(jP), !1),
          reset() {
            console.warn(jP)
          }
        };

      function cP(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          tV = null,
          pV = 0;
        return function() {
          for (var fV = arguments.length, IV = new Array(fV), SV = 0; SV < fV; SV++) IV[SV] = arguments[SV];
          const gV = Date.now();
          pV || !1 !== PV.leading || (pV = gV);
          const jV = XV - (gV - pV),
            ZV = this;
          0 >= jV || jV > XV ? (tV && (clearTimeout(tV), tV = null), pV = gV, VV.apply(ZV, IV)) : tV || !1 === PV.trailing || (tV = setTimeout((() => {
            pV = !1 === PV.leading ? 0 : Date.now(), tV = null, VV.apply(ZV, IV)
          }), jV))
        }
      }

      function bP(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const fV = pV.Object.getOwnPropertyDescriptor(VV, XV),
          IV = () => bP(VV, XV, fV || {}, !0);
        if (tV) return pV.Object.defineProperty(VV, XV, PV), IV;
        const SV = function(VV) {
          let XV = "function" == typeof VV.setTimeout ? VV.setTimeout : void 0;
          try {
            var PV, tV;
            const pV = null === (PV = VV.Zone) || void 0 === PV || null === (tV = PV.__symbol__) || void 0 === tV ? void 0 : tV.call(PV, "setTimeout"),
              fV = pV ? VV[pV] : void 0;
            "function" == typeof fV && (XV = fV)
          } catch (VV) {}
          if (!XV) return () => {};
          const pV = XV;
          return XV => {
            try {
              pV.call(VV, XV, 0)
            } catch (VV) {}
          }
        }(pV);
        return pV.Object.defineProperty(VV, XV, {
          set(VV) {
            if (SV((() => {
                try {
                  PV.set.call(this, VV)
                } catch (VV) {}
              })), fV && fV.set) {
              if (fV.get) try {
                fV.get.call(this)
              } catch (VV) {
                return
              }
              fV.set.call(this, VV)
            }
          }
        }), IV
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (ZP = new Proxy(ZP, {
        get: (VV, XV, PV) => ("map" === XV && console.warn(jP), Reflect.get(VV, XV, PV))
      }));
      var kP = Date.now;

      function LP(VV) {
        var XV, PV, tV, pV;
        const fV = VV.document;
        return {
          left: fV.scrollingElement ? fV.scrollingElement.scrollLeft : void 0 !== VV.pageXOffset ? VV.pageXOffset : fV.documentElement.scrollLeft || (null == fV ? void 0 : fV.body) && (null === (XV = KV.parentElement(fV.body)) || void 0 === XV ? void 0 : XV.scrollLeft) || (null == fV || null === (PV = fV.body) || void 0 === PV ? void 0 : PV.scrollLeft) || 0,
          top: fV.scrollingElement ? fV.scrollingElement.scrollTop : void 0 !== VV.pageYOffset ? VV.pageYOffset : (null == fV ? void 0 : fV.documentElement.scrollTop) || (null == fV ? void 0 : fV.body) && (null === (tV = KV.parentElement(fV.body)) || void 0 === tV ? void 0 : tV.scrollTop) || (null == fV || null === (pV = fV.body) || void 0 === pV ? void 0 : pV.scrollTop) || 0
        }
      }

      function TP() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function wP() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function nP(VV) {
        return VV ? VV.nodeType === VV.ELEMENT_NODE ? VV : KV.parentElement(VV) : null
      }

      function eP(VV, XV, PV, tV) {
        if (!VV) return !1;
        const pV = nP(VV);
        if (!pV) return !1;
        try {
          if ("string" == typeof XV) {
            if (pV.classList.contains(XV)) return !0;
            if (tV && null !== pV.closest("." + XV)) return !0
          } else if (MX(pV, XV, tV)) return !0
        } catch (VV) {}
        if (PV) {
          if (pV.matches(PV)) return !0;
          if (tV && null !== pV.closest(PV)) return !0
        }
        return !1
      }

      function sP(VV, XV, PV) {
        return !("TITLE" !== VV.tagName || !PV.headTitleMutations) || -2 === XV.getId(VV)
      }

      function YP(VV, XV) {
        if (IX(VV)) return !1;
        const PV = XV.getId(VV);
        if (!XV.has(PV)) return !0;
        const tV = KV.parentNode(VV);
        return (!tV || tV.nodeType !== VV.DOCUMENT_NODE) && (!tV || YP(tV, XV))
      }

      function UP(VV) {
        return Boolean(VV.changedTouches)
      }

      function CP(VV, XV) {
        return Boolean("IFRAME" === VV.nodeName && XV.getMeta(VV))
      }

      function lP(VV, XV) {
        return Boolean("LINK" === VV.nodeName && VV.nodeType === VV.ELEMENT_NODE && VV.getAttribute && "stylesheet" === VV.getAttribute("rel") && XV.getMeta(VV))
      }

      function EP(VV) {
        return !!VV && (VV instanceof pP && "shadowRoot" in VV ? Boolean(VV.shadowRoot) : Boolean(KV.shadowRoot(VV)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (kP = () => (new Date).getTime());
      var OP = class {
        constructor() {
          pX(this, "id", 1), pX(this, "styleIDMap", new WeakMap), pX(this, "idStyleMap", new Map)
        }
        getId(VV) {
          var XV;
          return null !== (XV = this.styleIDMap.get(VV)) && void 0 !== XV ? XV : -1
        }
        has(VV) {
          return this.styleIDMap.has(VV)
        }
        add(VV, XV) {
          if (this.has(VV)) return this.getId(VV);
          let PV;
          return PV = void 0 === XV ? this.id++ : XV, this.styleIDMap.set(VV, PV), this.idStyleMap.set(PV, VV), PV
        }
        getStyle(VV) {
          return this.idStyleMap.get(VV) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function FP(VV) {
        var XV;
        let PV = null;
        return "getRootNode" in VV && (null === (XV = KV.getRootNode(VV)) || void 0 === XV ? void 0 : XV.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && KV.host(KV.getRootNode(VV)) && (PV = KV.host(KV.getRootNode(VV))), PV
      }

      function KP(VV) {
        const XV = VV.ownerDocument;
        if (!XV) return !1;
        if (KV.contains(XV, VV)) return !0;
        const PV = KV.isConnected(VV);
        return "boolean" == typeof PV ? PV : function(VV) {
          const XV = VV.ownerDocument;
          if (!XV) return !1;
          const PV = function(VV) {
            let XV, PV = VV;
            for (; XV = FP(PV);) PV = XV;
            return PV
          }(VV);
          return KV.contains(XV, PV)
        }(VV)
      }

      function rP(VV) {
        return "__ln" in VV
      }
      var WP, dP = class {
          constructor() {
            pX(this, "length", 0), pX(this, "head", null), pX(this, "tail", null)
          }
          get(VV) {
            if (VV >= this.length) throw new Error("Position outside of list range");
            let XV = this.head;
            for (let PV = 0; VV > PV; PV++) XV = (null == XV ? void 0 : XV.next) || null;
            return XV
          }
          addNode(VV) {
            const XV = {
              value: VV,
              previous: null,
              next: null
            };
            if (VV.__ln = XV, VV.previousSibling && rP(VV.previousSibling)) {
              const PV = VV.previousSibling.__ln.next;
              XV.next = PV, XV.previous = VV.previousSibling.__ln, VV.previousSibling.__ln.next = XV, PV && (PV.previous = XV)
            } else if (VV.nextSibling && rP(VV.nextSibling) && VV.nextSibling.__ln.previous) {
              const PV = VV.nextSibling.__ln.previous;
              XV.previous = PV, XV.next = VV.nextSibling.__ln, VV.nextSibling.__ln.previous = XV, PV && (PV.next = XV)
            } else this.head && (this.head.previous = XV), XV.next = this.head, this.head = XV;
            null === XV.next && (this.tail = XV), this.length++
          }
          removeNode(VV) {
            const XV = VV.__ln;
            this.head && (XV.previous ? (XV.previous.next = XV.next, XV.next ? XV.next.previous = XV.previous : this.tail = XV.previous) : (this.head = XV.next, this.head ? this.head.previous = null : this.tail = null), VV.__ln && delete VV.__ln, this.length--)
          }
        },
        aP = (VV, XV) => `${VV}@${XV}`,
        iP = class {
          constructor() {
            pX(this, "frozen", !1), pX(this, "locked", !1), pX(this, "texts", []), pX(this, "attributes", []), pX(this, "attributeMap", new WeakMap), pX(this, "generatedAttributes", new WeakMap), pX(this, "removes", []), pX(this, "mapRemoves", new Set), pX(this, "movedMap", {}), pX(this, "addedSet", new Set), pX(this, "movedSet", new Set), pX(this, "droppedSet", new Set), pX(this, "removesSubTreeCache", new Set), pX(this, "mutationCb", void 0), pX(this, "blockClass", void 0), pX(this, "blockSelector", void 0), pX(this, "maskTextClass", void 0), pX(this, "maskTextSelector", void 0), pX(this, "inlineStylesheet", void 0), pX(this, "maskInputOptions", void 0), pX(this, "maskTextFn", void 0), pX(this, "maskInputFn", void 0), pX(this, "maskAllElementAttributes", void 0), pX(this, "maskAttributeFn", void 0), pX(this, "keepIframeSrcFn", void 0), pX(this, "recordCanvas", void 0), pX(this, "canvasMaskingConfigured", void 0), pX(this, "inlineImages", void 0), pX(this, "slimDOMOptions", void 0), pX(this, "dataURLOptions", void 0), pX(this, "doc", void 0), pX(this, "mirror", void 0), pX(this, "iframeManager", void 0), pX(this, "stylesheetManager", void 0), pX(this, "shadowDomManager", void 0), pX(this, "canvasManager", void 0), pX(this, "processedNodeManager", void 0), pX(this, "unattachedDoc", void 0), pX(this, "canvasManagerReleased", !1), pX(this, "processMutations", (VV => {
              VV.forEach(this.processMutation), this.emit()
            })), pX(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const VV = rV(),
                XV = iV();
              try {
                this.processBufferedMutations()
              } finally {
                PV = rV() - VV, tV = XV, uV > 0 || zV(PV, null != tV ? tV : WV) || PV > JV.slowestBatchMs && (JV.slowestBatchMs = PV)
              }
              var PV, tV
            })), pX(this, "processBufferedMutations", (() => {
              const VV = [],
                XV = new Set,
                PV = new dP,
                tV = VV => {
                  let XV = VV,
                    PV = -2;
                  for (; - 2 === PV;) XV = XV && XV.nextSibling, PV = XV && this.mirror.getId(XV);
                  return PV
                };
              let pV;
              const fV = fV => {
                var IV;
                const SV = KV.parentNode(fV);
                if (!SV || !KP(fV) || "TEXTAREA" === SV.tagName) return;
                if (this.isBlockedAtEmission(SV)) return;
                const gV = IX(SV) ? this.mirror.getId(FP(fV)) : this.mirror.getId(SV),
                  jV = tV(fV);
                if (-1 === gV || -1 === jV) return PV.addNode(fV);
                null !== (IV = pV) && void 0 !== IV || (pV = {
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
                  onSerialize: VV => {
                    CP(VV, this.mirror) && this.iframeManager.addIframe(VV), lP(VV, this.mirror) && this.stylesheetManager.trackLinkElement(VV), EP(VV) && !eP(VV, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(KV.shadowRoot(VV), this.doc)
                  },
                  onIframeLoad: (VV, XV) => {
                    this.iframeManager.attachIframe(VV, XV), this.shadowDomManager.observeAttachShadow(VV)
                  },
                  onIframeListenerRegistered: (VV, XV) => {
                    this.iframeManager.registerLoadListenerDisposer(VV, XV)
                  },
                  onStylesheetLoad: (VV, XV) => {
                    this.stylesheetManager.attachLinkElement(VV, XV)
                  }
                });
                const ZV = PP(fV, pV);
                ZV && (VV.push({
                  parentId: gV,
                  nextId: jV,
                  node: ZV
                }), XV.add(ZV.id))
              };
              for (const gV of this.mapRemoves) this.mapRemoves.delete(gV), this.mirror.removeNodeFromMap(gV);
              for (const gV of this.movedSet) uP(this.removesSubTreeCache, gV) && !this.movedSet.has(KV.parentNode(gV)) || fV(gV);
              for (const gV of this.addedSet) vP(this.droppedSet, gV) || uP(this.removesSubTreeCache, gV) ? vP(this.movedSet, gV) ? fV(gV) : this.droppedSet.add(gV) : fV(gV);
              let IV = null;
              for (; PV.length;) {
                let VV = null;
                if (IV) {
                  const XV = this.mirror.getId(KV.parentNode(IV.value)),
                    PV = tV(IV.value); - 1 !== XV && -1 !== PV && (VV = IV)
                }
                if (!VV) {
                  let XV = PV.tail;
                  for (; XV;) {
                    const PV = XV;
                    if (XV = XV.previous, PV) {
                      const XV = this.mirror.getId(KV.parentNode(PV.value));
                      if (-1 === tV(PV.value)) continue;
                      if (-1 !== XV) {
                        VV = PV;
                        break
                      } {
                        const XV = KV.parentNode(PV.value);
                        if (XV && XV.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const tV = KV.host(XV);
                          if (-1 !== this.mirror.getId(tV)) {
                            VV = PV;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!VV) {
                  for (; PV.head;) PV.removeNode(PV.head.value);
                  break
                }
                IV = VV.previous, PV.removeNode(VV.value), fV(VV.value)
              }
              const SV = {
                texts: this.texts.filter((VV => !this.isBlockedAtEmission(VV.node))).map((VV => {
                  const XV = VV.node,
                    PV = KV.parentNode(XV);
                  return PV && "TEXTAREA" === PV.tagName && this.genTextAreaValueMutation(PV), {
                    id: this.mirror.getId(XV),
                    value: VV.value
                  }
                })).filter((VV => !XV.has(VV.id))).filter((VV => this.mirror.has(VV.id))),
                attributes: this.attributes.filter((VV => !this.isBlockedAtEmission(VV.node))).map((VV => {
                  const {
                    attributes: XV
                  } = VV;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof XV.style) {
                    const PV = JSON.stringify(VV.styleDiff),
                      tV = JSON.stringify(VV._unchangedStyles);
                    XV.style.length > PV.length && (PV + tV).split("var(").length === XV.style.split("var(").length && (XV.style = VV.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [tV, pV] of Object.entries(XV))
                      if ("string" == typeof pV || null === pV) {
                        var PV;
                        XV[tV] = CX({
                          element: VV.node,
                          name: tV,
                          value: pV,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (PV = this.generatedAttributes.get(VV.node)) || void 0 === PV ? void 0 : PV.has(tV)
                        })
                      } return {
                    id: this.mirror.getId(VV.node),
                    attributes: XV
                  }
                })).filter((VV => !XV.has(VV.id))).filter((VV => this.mirror.has(VV.id))),
                removes: this.removes,
                adds: VV
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (SV.texts.length || SV.attributes.length || SV.removes.length || SV.adds.length) && this.mutationCb(SV)
            })), pX(this, "bufferBelongsToIframe", (VV => this.doc === VV.contentDocument)), pX(this, "genTextAreaValueMutation", (VV => {
              let XV = this.attributeMap.get(VV);
              XV || (XV = {
                node: VV,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(XV), this.attributeMap.set(VV, XV));
              const PV = Array.from(KV.childNodes(VV), (VV => KV.textContent(VV) || "")).join("");
              XV.attributes.value = sX({
                element: VV,
                maskInputOptions: this.maskInputOptions,
                tagName: VV.tagName,
                type: EX(VV),
                value: PV,
                maskInputFn: this.maskInputFn
              })
            })), pX(this, "processMutation", (VV => {
              if (!sP(VV.target, this.mirror, this.slimDOMOptions)) switch (VV.type) {
                case "characterData": {
                  const XV = KV.textContent(VV.target);
                  eP(VV.target, this.blockClass, this.blockSelector, !1) || XV === VV.oldValue || this.texts.push({
                    value: AX(VV.target, this.maskTextClass, this.maskTextSelector, !0) && XV ? this.maskTextFn ? this.maskTextFn(XV, nP(VV.target)) : XV.replace(/[\S]/g, "*") : XV,
                    node: VV.target
                  });
                  break
                }
                case "attributes": {
                  var XV;
                  const tV = VV.target,
                    pV = YX(tV.tagName),
                    fV = VV.attributeName,
                    IV = null !== (XV = VV.attributeNamespace) && void 0 !== XV ? XV : null;
                  let SV = function(VV, XV, PV) {
                      if (!PV) return XV;
                      const tV = VV.getAttributeNodeNS(PV, XV);
                      if (tV) return tV.name;
                      if ("http://www.w3.org/1999/xlink" === PV) return `xlink:${XV}`;
                      if ("http://www.w3.org/XML/1998/namespace" === PV) return `xml:${XV}`;
                      if ("http://www.w3.org/2000/xmlns/" === PV) return "xmlns" === XV ? XV : `xmlns:${XV}`;
                      const pV = VV.lookupPrefix(PV);
                      return pV ? `${pV}:${XV}` : XV
                    }(tV, fV, IV),
                    gV = IV ? tV.getAttributeNS(IV, fV) : VV.target.getAttribute(fV);
                  if ("value" === SV) {
                    const VV = tV,
                      XV = EX(VV);
                    gV = sX({
                      element: VV,
                      maskInputOptions: this.maskInputOptions,
                      tagName: tV.tagName,
                      type: XV,
                      value: gV,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (eP(VV.target, this.blockClass, this.blockSelector, !1) || gV === VV.oldValue) return;
                  let jV = this.attributeMap.get(VV.target);
                  const ZV = "iframe" === pV && "src" === SV;
                  if (ZV && !this.keepIframeSrcFn(gV) && tV.contentDocument) return;
                  if ("type" === SV && "input" === pV && "password" === (VV.oldValue || "").toLowerCase() && tV.setAttribute("data-rr-is-password", "true"), !NX(pV, SV)) {
                    var PV;
                    jV || (jV = {
                      node: VV.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(jV), this.attributeMap.set(VV.target, jV));
                    const XV = JX(this.doc, pV, YX(SV), gV, tV, this.dataURLOptions);
                    if (ZV && !this.keepIframeSrcFn(gV) && (SV = "rr_src"), jV.attributes[SV] = XV, null === (PV = this.generatedAttributes.get(VV.target)) || void 0 === PV || PV.delete(SV), "style" === SV) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (VV) {
                        this.unattachedDoc = this.doc
                      }
                      const XV = this.unattachedDoc.createElement("span"),
                        PV = tV.style;
                      VV.oldValue && (XV.style.cssText = VV.oldValue);
                      for (const VV of Array.from(PV)) {
                        const tV = PV.getPropertyValue(VV),
                          pV = PV.getPropertyPriority(VV);
                        tV !== XV.style.getPropertyValue(VV) || pV !== XV.style.getPropertyPriority(VV) ? jV.styleDiff[VV] = "" === pV ? tV : [tV, pV] : jV._unchangedStyles[VV] = [tV, pV]
                      }
                      for (const VV of Array.from(XV.style)) "" === PV.getPropertyValue(VV) && (jV.styleDiff[VV] = !1)
                    } else if ("open" === SV && "dialog" === pV) {
                      jV.attributes.rr_open_mode = tV.matches("dialog:modal") ? "modal" : "non-modal";
                      let XV = this.generatedAttributes.get(VV.target);
                      XV || (XV = new Set, this.generatedAttributes.set(VV.target, XV)), XV.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (eP(VV.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === VV.target.tagName) return void this.genTextAreaValueMutation(VV.target);
                  VV.addedNodes.forEach((XV => this.genAdds(XV, VV.target))), VV.removedNodes.forEach((XV => {
                    const PV = this.mirror.getId(XV),
                      tV = IX(VV.target) ? this.mirror.getId(KV.host(VV.target)) : this.mirror.getId(VV.target);
                    eP(VV.target, this.blockClass, this.blockSelector, !1) || sP(XV, this.mirror, this.slimDOMOptions) || ! function(VV, XV) {
                      return -1 !== XV.getId(VV)
                    }(XV, this.mirror) || (this.addedSet.has(XV) ? (zP(this.addedSet, XV), this.droppedSet.add(XV)) : this.addedSet.has(VV.target) && -1 === PV || YP(VV.target, this.mirror) || (this.movedSet.has(XV) && this.movedMap[aP(PV, tV)] ? zP(this.movedSet, XV) : (this.removes.push({
                      parentId: tV,
                      id: PV,
                      isShadow: !(!IX(VV.target) || !SX(VV.target)) || void 0
                    }), function(VV, XV) {
                      const PV = [VV];
                      for (; PV.length;) {
                        const VV = PV.pop();
                        XV.has(VV) || (XV.add(VV), KV.childNodes(VV).forEach((VV => PV.push(VV))))
                      }
                    }(XV, this.removesSubTreeCache))), this.mapRemoves.add(XV))
                  }))
              }
            })), pX(this, "genAdds", ((VV, XV) => {
              if (!this.processedNodeManager.inOtherBuffer(VV, this)) {
                if (this.addedSet.has(VV)) return this.addedSet.delete(VV), void this.addedSet.add(VV);
                if (!this.movedSet.has(VV)) {
                  if (this.mirror.hasNode(VV)) {
                    if (sP(VV, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(VV);
                    let PV = null;
                    XV && this.mirror.hasNode(XV) && (PV = this.mirror.getId(XV)), PV && -1 !== PV && (this.movedMap[aP(this.mirror.getId(VV), PV)] = !0)
                  } else this.addedSet.add(VV), this.droppedSet.delete(VV);
                  if (!eP(VV, this.blockClass, this.blockSelector, !1)) {
                    if (VV.nodeType === VV.TEXT_NODE) return;
                    const XV = KV.childNodes(VV);
                    for (let VV = 0, PV = XV.length; PV > VV; VV++) {
                      const PV = XV[VV];
                      PV && this.genAdds(PV)
                    }
                    if (EP(VV)) {
                      const XV = KV.childNodes(KV.shadowRoot(VV));
                      for (let PV = 0, tV = XV.length; tV > PV; PV++) {
                        const tV = XV[PV];
                        tV && (this.processedNodeManager.add(tV, this), this.genAdds(tV, VV))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(VV) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((XV => {
              this[XV] = VV[XV]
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
            for (const VV of this.mapRemoves) this.mapRemoves.delete(VV), this.mirror.removeNodeFromMap(VV)
          }
          isBlockedAtEmission(VV) {
            const XV = this.blockClass,
              PV = XV && "string" != typeof XV && (XV.global || XV.sticky) ? new RegExp(XV) : null;
            for (; VV;) {
              if (PV && (PV.lastIndex = 0), eP(VV, PV || XV, this.blockSelector, !0)) return !0;
              const tV = "getRootNode" in VV ? KV.getRootNode(VV) : null;
              VV = (null == tV ? void 0 : tV.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? KV.host(tV) : null
            }
            return !1
          }
        };

      function zP(VV, XV) {
        const PV = [XV];
        for (; PV.length;) {
          const XV = PV.pop();
          if (VV.delete(XV), XV.nodeType === XV.TEXT_NODE) continue;
          const tV = KV.childNodes(XV);
          for (let VV = 0, pV = tV.length; pV > VV; VV++) {
            const XV = tV[VV];
            XV && PV.push(XV)
          }
        }
      }

      function uP(VV, XV, PV) {
        return 0 !== VV.size && function(VV, XV) {
          const PV = KV.parentNode(XV);
          return !!PV && VV.has(PV)
        }(VV, XV)
      }

      function vP(VV, XV) {
        if (0 === VV.size) return !1;
        let PV = KV.parentNode(XV);
        for (; PV;) {
          if (VV.has(PV)) return !0;
          PV = KV.parentNode(PV)
        }
        return !1
      }
      var DP = function(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return WP ? function() {
            try {
              return VV(...arguments)
            } catch (VV) {
              if (WP && !0 === WP(VV, XV)) return;
              throw VV
            }
          } : VV
        },
        BP = [];

      function QP(VV) {
        try {
          if ("composedPath" in VV) {
            const XV = VV.composedPath();
            if (XV.length) return XV[0]
          } else if ("path" in VV && VV.path.length) return VV.path[0]
        } catch (VV) {}
        return VV && VV.target
      }

      function oP(VV, XV) {
        const PV = new iP;
        let tV;
        PV.init(VV);
        try {
          tV = new(OV())(DP(PV.processMutations.bind(PV)));
          const pV = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return VV.attributeFilter && VV.attributeFilter.length > 0 && (pV.attributeFilter = VV.attributeFilter), tV.observe(XV, pV), BP.push(PV), {
            observer: tV,
            buffer: PV
          }
        } catch (VV) {
          try {
            null == tV || tV.disconnect(), PV.destroy(), PV.reset()
          } catch (VV) {}
          throw VV
        }
      }

      function hP(VV) {
        let {
          scrollCb: XV,
          doc: PV,
          mirror: tV,
          blockClass: pV,
          blockSelector: fV,
          sampling: IV
        } = VV;
        const SV = new Map,
          gV = VV => {
            const IV = QP(VV);
            if (!IV || eP(IV, pV, fV, !0)) return;
            const gV = tV.getId(IV);
            let jV, ZV;
            if (IV === PV && PV.defaultView) {
              const VV = LP(PV.defaultView);
              jV = VV.left, ZV = VV.top
            } else jV = IV.scrollLeft, ZV = IV.scrollTop;
            const cV = `${jV},${ZV}`;
            SV.get(gV) !== cV && (SV.set(gV, cV), XV({
              id: gV,
              x: jV,
              y: ZV
            }))
          },
          jV = [fP("scroll", DP(cP(DP((VV => gV(VV))), IV.scroll || 100)), PV)];
        return "onscrollend" in PV && jV.push(fP("scrollend", DP(gV), PV)), () => jV.forEach((VV => VV()))
      }

      function qP(VV, XV) {
        for (let PV = BP.length - 1; PV >= 0; PV--) {
          const tV = BP[PV];
          if (!tV) continue;
          let pV = tV.bufferBelongsToIframe(VV);
          !pV && XV && XV.has(tV.bufferDoc()) && (pV = !0), pV && (tV.reset(), BP.splice(PV, 1))
        }
      }
      var GP = ["INPUT", "TEXTAREA", "SELECT"],
        JP = new WeakMap;

      function NP(VV) {
        return function VV(XV, PV) {
          if (xP("CSSGroupingRule") && XV.parentRule instanceof CSSGroupingRule || xP("CSSMediaRule") && XV.parentRule instanceof CSSMediaRule || xP("CSSSupportsRule") && XV.parentRule instanceof CSSSupportsRule || xP("CSSConditionRule") && XV.parentRule instanceof CSSConditionRule) {
            const tV = Array.from(XV.parentRule.cssRules).indexOf(XV);
            return PV.unshift(tV), VV(XV.parentRule, PV)
          }
          if (XV.parentStyleSheet) {
            const VV = Array.from(XV.parentStyleSheet.cssRules).indexOf(XV);
            PV.unshift(VV)
          }
          return PV
        }(VV, [])
      }

      function RP(VV, XV, PV) {
        let tV, pV;
        return VV ? (VV.ownerNode ? tV = XV.getId(VV.ownerNode) : pV = PV.getId(VV), {
          styleId: pV,
          id: tV
        }) : {}
      }

      function MP(VV, XV) {
        let {
          mirror: PV,
          stylesheetManager: tV
        } = VV;
        var pV, fV;
        let IV = null;
        IV = PV.getId("#document" === XV.nodeName ? XV : KV.host(XV));
        const SV = "#document" === XV.nodeName ? null === (pV = XV.defaultView) || void 0 === pV ? void 0 : pV.Document : null === (fV = XV.ownerDocument) || void 0 === fV || null === (fV = fV.defaultView) || void 0 === fV ? void 0 : fV.ShadowRoot,
          gV = (null == SV ? void 0 : SV.prototype) ? Object.getOwnPropertyDescriptor(null == SV ? void 0 : SV.prototype, "adoptedStyleSheets") : void 0;
        return null !== IV && -1 !== IV && SV && gV ? (Object.defineProperty(XV, "adoptedStyleSheets", {
          configurable: gV.configurable,
          enumerable: gV.enumerable,
          get() {
            var VV;
            return null === (VV = gV.get) || void 0 === VV ? void 0 : VV.call(this)
          },
          set(VV) {
            let XV;
            try {
              var PV;
              XV = null === (PV = gV.set) || void 0 === PV ? void 0 : PV.call(this, VV)
            } catch (VV) {
              if (VV && "object" == typeof VV && "NotAllowedError" === VV.name) return;
              throw VV
            }
            if (null !== IV && -1 !== IV) try {
              tV.adoptStyleSheets(VV, IV)
            } catch (VV) {}
            return XV
          }
        }), DP((() => {
          Object.defineProperty(XV, "adoptedStyleSheets", {
            configurable: gV.configurable,
            enumerable: gV.enumerable,
            get: gV.get,
            set: gV.set
          })
        }))) : () => {}
      }
      var AP = new Set;

      function yP(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const PV = VV.doc.defaultView;
        if (!PV) return () => {};
        let pV, fV;
        ! function(VV, XV) {
          const {
            mutationCb: PV,
            mousemoveCb: tV,
            mouseInteractionCb: pV,
            scrollCb: fV,
            viewportResizeCb: IV,
            inputCb: SV,
            mediaInteractionCb: gV,
            styleSheetRuleCb: jV,
            styleDeclarationCb: ZV,
            canvasMutationCb: cV,
            fontCb: bV,
            selectionCb: kV,
            customElementCb: LV
          } = VV;
          VV.mutationCb = function() {
            XV.mutation && XV.mutation(...arguments), PV(...arguments)
          }, VV.mousemoveCb = function() {
            XV.mousemove && XV.mousemove(...arguments), tV(...arguments)
          }, VV.mouseInteractionCb = function() {
            XV.mouseInteraction && XV.mouseInteraction(...arguments), pV(...arguments)
          }, VV.scrollCb = function() {
            XV.scroll && XV.scroll(...arguments), fV(...arguments)
          }, VV.viewportResizeCb = function() {
            XV.viewportResize && XV.viewportResize(...arguments), IV(...arguments)
          }, VV.inputCb = function() {
            XV.input && XV.input(...arguments), SV(...arguments)
          }, VV.mediaInteractionCb = function() {
            XV.mediaInteaction && XV.mediaInteaction(...arguments), gV(...arguments)
          }, VV.styleSheetRuleCb = function() {
            XV.styleSheetRule && XV.styleSheetRule(...arguments), jV(...arguments)
          }, VV.styleDeclarationCb = function() {
            XV.styleDeclaration && XV.styleDeclaration(...arguments), ZV(...arguments)
          }, VV.canvasMutationCb = function() {
            XV.canvasMutation && XV.canvasMutation(...arguments), cV(...arguments)
          }, VV.fontCb = function() {
            XV.font && XV.font(...arguments), bV(...arguments)
          }, VV.selectionCb = function() {
            XV.selection && XV.selection(...arguments), kV(...arguments)
          }, VV.customElementCb = function() {
            XV.customElement && XV.customElement(...arguments), LV(...arguments)
          }
        }(VV, XV);
        const IV = [],
          SV = DP((() => {
            try {
              if (fV) try {
                fV.destroy(), fV.reset()
              } finally {
                const VV = BP.indexOf(fV); - 1 !== VV && BP.splice(VV, 1)
              }
              VV.shadowDomManager.resetForDoc(VV.doc), null == pV || pV.disconnect()
            } finally {
              gP(IV)
            }
          })),
          cV = (VV, XV) => {
            const PV = DP((() => {
              try {
                return XV()
              } catch (XV) {
                throw AP.add(VV), XV
              }
            }))();
            "function" == typeof PV && IV.push(PV)
          };
        try {
          if (VV.recordDOM && cV("mutation", (() => {
              const XV = oP(VV, VV.doc);
              pV = XV.observer, fV = XV.buffer
            })), cV("move", (() => function(VV) {
              let {
                mousemoveCb: XV,
                sampling: PV,
                doc: tV,
                mirror: pV
              } = VV;
              if (!1 === PV.mousemove) return () => {};
              const fV = "number" == typeof PV.mousemove ? PV.mousemove : 50,
                IV = "number" == typeof PV.mousemoveCallback ? PV.mousemoveCallback : 500;
              let SV, jV = [];
              const ZV = cP(DP((VV => {
                  const PV = Date.now() - SV;
                  XV(jV.map((VV => (VV.timeOffset -= PV, VV))), VV), jV = [], SV = null
                })), IV),
                cV = DP(cP(DP((VV => {
                  const XV = QP(VV),
                    {
                      clientX: PV,
                      clientY: tV
                    } = UP(VV) ? VV.changedTouches[0] : VV;
                  SV || (SV = kP()), jV.push({
                    x: PV,
                    y: tV,
                    id: pV.getId(XV),
                    timeOffset: kP() - SV
                  }), ZV("undefined" != typeof DragEvent && VV instanceof DragEvent ? gV.Drag : VV instanceof MouseEvent ? gV.MouseMove : gV.TouchMove)
                })), fV, {
                  trailing: !1
                })),
                bV = [fP("mousemove", cV, tV), fP("touchmove", cV, tV), fP("drag", cV, tV)];
              return DP((() => {
                bV.forEach((VV => VV()))
              }))
            }(VV))), cV("mouseInteraction", (() => function(VV) {
              let {
                mouseInteractionCb: XV,
                doc: PV,
                mirror: pV,
                blockClass: fV,
                blockSelector: IV,
                sampling: SV
              } = VV;
              if (!1 === SV.mouseInteraction) return () => {};
              const gV = !0 === SV.mouseInteraction || void 0 === SV.mouseInteraction ? {} : SV.mouseInteraction,
                cV = [];
              let bV = null;
              return Object.keys(jV).filter((VV => Number.isNaN(Number(VV)) && !VV.endsWith("_Departed") && !1 !== gV[VV])).forEach((VV => {
                let SV = YX(VV);
                const gV = (VV => PV => {
                  const SV = QP(PV);
                  if (eP(SV, fV, IV, !0)) return;
                  let gV = null,
                    cV = VV;
                  if ("pointerType" in PV) {
                    switch (PV.pointerType) {
                      case "mouse":
                        gV = ZV.Mouse;
                        break;
                      case "touch":
                        gV = ZV.Touch;
                        break;
                      case "pen":
                        gV = ZV.Pen
                    }
                    gV === ZV.Touch && (jV[VV] === jV.MouseDown ? cV = "TouchStart" : jV[VV] === jV.MouseUp && (cV = "TouchEnd"))
                  } else UP(PV) && (gV = ZV.Touch);
                  null !== gV ? (bV = gV, (cV.startsWith("Touch") && gV === ZV.Touch || cV.startsWith("Mouse") && gV === ZV.Mouse) && (gV = null)) : jV[VV] === jV.Click && (gV = bV, bV = null);
                  const kV = UP(PV) ? PV.changedTouches[0] : PV;
                  if (!kV) return;
                  const LV = pV.getId(SV),
                    {
                      clientX: TV,
                      clientY: wV
                    } = kV;
                  DP(XV)(tV({
                    type: jV[cV],
                    id: LV,
                    x: TV,
                    y: wV
                  }, null !== gV && {
                    pointerType: gV
                  }))
                })(VV);
                if (window.PointerEvent) switch (jV[VV]) {
                  case jV.MouseDown:
                  case jV.MouseUp:
                    SV = SV.replace("mouse", "pointer");
                    break;
                  case jV.TouchStart:
                  case jV.TouchEnd:
                    return
                }
                cV.push(fP(SV, gV, PV))
              })), DP((() => {
                cV.forEach((VV => VV()))
              }))
            }(VV))), cV("scroll", (() => hP(VV))), cV("viewportResize", (() => function(VV, XV) {
              let {
                viewportResizeCb: PV
              } = VV, {
                win: tV
              } = XV, pV = -1, fV = -1;
              return fP("resize", DP(cP(DP((() => {
                const VV = TP(),
                  XV = wP();
                pV === VV && fV === XV || (PV({
                  width: Number(XV),
                  height: Number(VV)
                }), pV = VV, fV = XV)
              })), 200)), tV)
            }(VV, {
              win: PV
            }))), cV("input", (() => function(VV) {
              let {
                inputCb: XV,
                doc: PV,
                mirror: pV,
                blockClass: fV,
                blockSelector: IV,
                ignoreClass: SV,
                ignoreSelector: gV,
                maskInputOptions: jV,
                maskInputFn: ZV,
                sampling: cV,
                userTriggeredOnInput: bV
              } = VV;

              function kV(VV) {
                let XV = QP(VV);
                const tV = VV.isTrusted,
                  pV = PV.defaultView;
                if (XV && pV && !(XV instanceof pV.HTMLElement)) return;
                const cV = XV && XV.tagName;
                if (XV && "OPTION" === cV && (XV = KV.parentElement(XV)), !XV || !cV || 0 > GP.indexOf(cV) || eP(XV, fV, IV, !0)) return;
                if (XV.classList.contains(SV) || gV && XV.matches(gV)) return;
                let kV = XV.value,
                  TV = !1;
                const wV = EX(XV) || "";
                "radio" === wV || "checkbox" === wV ? TV = XV.checked : (jV[cV.toLowerCase()] || jV[wV]) && (kV = sX({
                  element: XV,
                  maskInputOptions: jV,
                  tagName: cV,
                  type: wV,
                  value: kV,
                  maskInputFn: ZV
                })), LV(XV, bV ? {
                  text: kV,
                  isChecked: TV,
                  userTriggered: tV
                } : {
                  text: kV,
                  isChecked: TV
                });
                const nV = XV.name;
                "radio" === wV && nV && TV && PV.querySelectorAll(`input[type="radio"][name="${nV}"]`).forEach((VV => {
                  if (VV !== XV) {
                    const XV = VV.value;
                    LV(VV, bV ? {
                      text: XV,
                      isChecked: !TV,
                      userTriggered: !1
                    } : {
                      text: XV,
                      isChecked: !TV
                    })
                  }
                }))
              }

              function LV(VV, PV) {
                const fV = JP.get(VV);
                if (!fV || fV.text !== PV.text || fV.isChecked !== PV.isChecked) {
                  JP.set(VV, PV);
                  const fV = pV.getId(VV);
                  DP(XV)(tV(tV({}, PV), {}, {
                    id: fV
                  }))
                }
              }
              const TV = ("last" === cV.input ? ["change"] : ["input", "change"]).map((VV => fP(VV, DP(kV), PV))),
                wV = PV.defaultView;
              if (!wV) return () => {
                TV.forEach((VV => VV()))
              };
              const nV = wV.Object.getOwnPropertyDescriptor(wV.HTMLInputElement.prototype, "value");
              return nV && nV.set && TV.push(...[
                [wV.HTMLInputElement.prototype, "value"],
                [wV.HTMLInputElement.prototype, "checked"],
                [wV.HTMLSelectElement.prototype, "value"],
                [wV.HTMLTextAreaElement.prototype, "value"],
                [wV.HTMLSelectElement.prototype, "selectedIndex"],
                [wV.HTMLOptionElement.prototype, "selected"]
              ].map((VV => bP(VV[0], VV[1], {
                set() {
                  DP(kV)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, wV)))), DP((() => {
                gP(TV)
              }))
            }(VV))), cV("mediaInteraction", (() => function(VV) {
              let {
                mediaInteractionCb: XV,
                blockClass: PV,
                blockSelector: tV,
                mirror: pV,
                sampling: fV,
                doc: IV
              } = VV;
              const SV = DP((VV => cP(DP((fV => {
                  const IV = QP(fV);
                  if (!IV || eP(IV, PV, tV, !0)) return;
                  const {
                    currentTime: SV,
                    volume: gV,
                    muted: jV,
                    playbackRate: ZV,
                    loop: cV
                  } = IV;
                  XV({
                    type: VV,
                    id: pV.getId(IV),
                    currentTime: SV,
                    volume: gV,
                    muted: jV,
                    playbackRate: ZV,
                    loop: cV
                  })
                })), fV.media || 500))),
                gV = [fP("play", SV(bV.Play), IV), fP("pause", SV(bV.Pause), IV), fP("seeked", SV(bV.Seeked), IV), fP("volumechange", SV(bV.VolumeChange), IV), fP("ratechange", SV(bV.RateChange), IV)];
              return DP((() => {
                gV.forEach((VV => VV()))
              }))
            }(VV))), VV.recordDOM) {
            const XV = function(VV) {
              const XV = new Map,
                PV = new Set;
              let tV = !0;
              const pV = VV => {
                  if (tV) try {
                    VV()
                  } catch (VV) {}
                },
                fV = VV => {
                  var PV;
                  const tV = XV.get(VV);
                  if (tV) {
                    for (; null === (PV = tV[0]) || void 0 === PV ? void 0 : PV.ready;) {
                      const VV = tV.shift();
                      (null == VV ? void 0 : VV.emit) && pV(VV.emit)
                    }
                    0 === tV.length && XV.delete(VV)
                  }
                };
              return {
                queueMutation(VV, PV) {
                  if (!VV) return void pV(PV);
                  const tV = XV.get(VV);
                  tV ? (tV.push({
                    emit: PV,
                    ready: !0
                  }), fV(VV)) : pV(PV)
                },
                queuePendingMutation(IV, SV, gV) {
                  if (!tV) return () => {};
                  let jV = XV.get(IV);
                  jV || (jV = [], XV.set(IV, jV));
                  const ZV = {
                    emit: SV,
                    ready: !1
                  };
                  jV.push(ZV);
                  let cV, bV = !1,
                    kV = !1;
                  const LV = () => {
                    bV || kV || (bV = !0, void 0 !== cV && PV.delete(cV), ZV.ready = !0, ZV.emit = void 0, fV(IV))
                  };
                  try {
                    cV = VV.setTimeout(LV, 5e3), bV || kV ? VV.clearTimeout(cV) : PV.add(cV)
                  } catch (VV) {
                    LV()
                  }
                  return XV => {
                    !kV && tV && (kV = !0, void 0 !== cV && (VV.clearTimeout(cV), PV.delete(cV)), bV ? XV && pV(gV) : (ZV.ready = !0, XV || (ZV.emit = void 0), fV(IV)))
                  }
                },
                reset() {
                  tV = !1, PV.forEach((XV => VV.clearTimeout(XV))), PV.clear(), XV.clear()
                }
              }
            }(PV);
            IV.push(XV.reset), cV("styleSheet", (() => function(VV, XV) {
              let {
                styleSheetRuleCb: PV,
                mirror: tV,
                stylesheetManager: pV
              } = VV, {
                win: fV,
                mutationQueue: IV
              } = XV;
              if (!fV.CSSStyleSheet || !fV.CSSStyleSheet.prototype) return () => {};
              const SV = fV.CSSStyleSheet.prototype.insertRule;
              fV.CSSStyleSheet.prototype.insertRule = new Proxy(SV, {
                apply: DP(((VV, XV, fV) => {
                  const [SV] = fV, gV = VV.apply(XV, fV);
                  pV.onCssomSheetMutation(XV);
                  const {
                    id: jV,
                    styleId: ZV
                  } = RP(XV, tV, pV.styleMirror);
                  return (jV && -1 !== jV || ZV && -1 !== ZV) && IV.queueMutation(XV, (() => PV({
                    id: jV,
                    styleId: ZV,
                    adds: [{
                      rule: SV,
                      index: gV
                    }]
                  }))), gV
                }), "host")
              }), fV.CSSStyleSheet.prototype.addRule = function(VV, XV) {
                let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return fV.CSSStyleSheet.prototype.insertRule.apply(this, [`${VV} { ${XV} }`, PV])
              };
              const gV = fV.CSSStyleSheet.prototype.deleteRule;
              let jV, ZV;
              fV.CSSStyleSheet.prototype.deleteRule = new Proxy(gV, {
                apply: DP(((VV, XV, fV) => {
                  const [SV] = fV, gV = VV.apply(XV, fV);
                  pV.onCssomSheetMutation(XV);
                  const {
                    id: jV,
                    styleId: ZV
                  } = RP(XV, tV, pV.styleMirror);
                  return (jV && -1 !== jV || ZV && -1 !== ZV) && IV.queueMutation(XV, (() => PV({
                    id: jV,
                    styleId: ZV,
                    removes: [{
                      index: SV
                    }]
                  }))), gV
                }), "host")
              }), fV.CSSStyleSheet.prototype.removeRule = function(VV) {
                return fV.CSSStyleSheet.prototype.deleteRule.apply(this, [VV])
              }, fV.CSSStyleSheet.prototype.replace && (jV = fV.CSSStyleSheet.prototype.replace, fV.CSSStyleSheet.prototype.replace = new Proxy(jV, {
                apply: DP(((VV, XV, fV) => {
                  const [SV] = fV, gV = VV.apply(XV, fV);
                  try {
                    const VV = null == gV ? void 0 : gV.then;
                    if (XV.ownerNode || !gV || "function" != typeof VV) return gV;
                    pV.onCssomSheetMutation(XV);
                    const {
                      id: fV,
                      styleId: jV
                    } = RP(XV, tV, pV.styleMirror);
                    if (!(fV && -1 !== fV || jV && -1 !== jV)) return gV;
                    const ZV = IV.queuePendingMutation(XV, (() => PV({
                      id: fV,
                      styleId: jV,
                      replace: SV
                    })), (() => {
                      const VV = cX(XV);
                      null !== VV && PV({
                        id: fV,
                        styleId: jV,
                        replace: VV
                      })
                    }));
                    try {
                      VV.call(gV, (() => ZV(!0)), (() => ZV(!1)))
                    } catch (PV) {
                      ZV(!1)
                    }
                  } catch (PV) {}
                  return gV
                }), "host")
              })), fV.CSSStyleSheet.prototype.replaceSync && (ZV = fV.CSSStyleSheet.prototype.replaceSync, fV.CSSStyleSheet.prototype.replaceSync = new Proxy(ZV, {
                apply: DP(((VV, XV, fV) => {
                  const [SV] = fV, gV = VV.apply(XV, fV);
                  pV.onCssomSheetMutation(XV);
                  const {
                    id: jV,
                    styleId: ZV
                  } = RP(XV, tV, pV.styleMirror);
                  return (jV && -1 !== jV || ZV && -1 !== ZV) && IV.queueMutation(XV, (() => PV({
                    id: jV,
                    styleId: ZV,
                    replaceSync: SV
                  }))), gV
                }), "host")
              }));
              const cV = {};
              HP("CSSGroupingRule") ? cV.CSSGroupingRule = fV.CSSGroupingRule : (HP("CSSMediaRule") && (cV.CSSMediaRule = fV.CSSMediaRule), HP("CSSConditionRule") && (cV.CSSConditionRule = fV.CSSConditionRule), HP("CSSSupportsRule") && (cV.CSSSupportsRule = fV.CSSSupportsRule));
              const bV = {};
              return Object.entries(cV).forEach((VV => {
                let [XV, fV] = VV;
                bV[XV] = {
                  insertRule: fV.prototype.insertRule,
                  deleteRule: fV.prototype.deleteRule
                }, fV.prototype.insertRule = new Proxy(bV[XV].insertRule, {
                  apply: DP(((VV, XV, fV) => {
                    const [SV] = fV, gV = VV.apply(XV, fV);
                    pV.onCssomSheetMutation(XV.parentStyleSheet);
                    const {
                      id: jV,
                      styleId: ZV
                    } = RP(XV.parentStyleSheet, tV, pV.styleMirror);
                    if (XV.parentStyleSheet && (jV && -1 !== jV || ZV && -1 !== ZV)) {
                      const VV = [...NP(XV), gV];
                      IV.queueMutation(XV.parentStyleSheet, (() => PV({
                        id: jV,
                        styleId: ZV,
                        adds: [{
                          rule: SV,
                          index: VV
                        }]
                      })))
                    }
                    return gV
                  }), "host")
                }), fV.prototype.deleteRule = new Proxy(bV[XV].deleteRule, {
                  apply: DP(((VV, XV, fV) => {
                    const [SV] = fV, gV = VV.apply(XV, fV);
                    pV.onCssomSheetMutation(XV.parentStyleSheet);
                    const {
                      id: jV,
                      styleId: ZV
                    } = RP(XV.parentStyleSheet, tV, pV.styleMirror);
                    if (XV.parentStyleSheet && (jV && -1 !== jV || ZV && -1 !== ZV)) {
                      const VV = [...NP(XV), SV];
                      IV.queueMutation(XV.parentStyleSheet, (() => PV({
                        id: jV,
                        styleId: ZV,
                        removes: [{
                          index: VV
                        }]
                      })))
                    }
                    return gV
                  }), "host")
                })
              })), DP((() => {
                fV.CSSStyleSheet.prototype.insertRule = SV, fV.CSSStyleSheet.prototype.deleteRule = gV, jV && (fV.CSSStyleSheet.prototype.replace = jV), ZV && (fV.CSSStyleSheet.prototype.replaceSync = ZV), Object.entries(cV).forEach((VV => {
                  let [XV, PV] = VV;
                  PV.prototype.insertRule = bV[XV].insertRule, PV.prototype.deleteRule = bV[XV].deleteRule
                }))
              }))
            }(VV, {
              win: PV,
              mutationQueue: XV
            }))), cV("adoptedStyleSheet", (() => MP(VV, VV.doc))), cV("styleDeclaration", (() => function(VV, XV) {
              let {
                styleDeclarationCb: PV,
                mirror: tV,
                ignoreCSSAttributes: pV,
                stylesheetManager: fV
              } = VV, {
                win: IV,
                mutationQueue: SV
              } = XV;
              const gV = IV.CSSStyleDeclaration.prototype.setProperty;
              IV.CSSStyleDeclaration.prototype.setProperty = new Proxy(gV, {
                apply: DP(((VV, XV, IV) => {
                  var gV;
                  const [jV, ZV, cV] = IV, bV = VV.apply(XV, IV);
                  if (pV.has(jV)) return bV;
                  const kV = null === (gV = XV.parentRule) || void 0 === gV ? void 0 : gV.parentStyleSheet;
                  fV.onCssomSheetMutation(kV);
                  const {
                    id: LV,
                    styleId: TV
                  } = RP(kV, tV, fV.styleMirror);
                  if (LV && -1 !== LV || TV && -1 !== TV) {
                    const VV = NP(XV.parentRule);
                    SV.queueMutation(kV, (() => PV({
                      id: LV,
                      styleId: TV,
                      set: {
                        property: jV,
                        value: ZV,
                        priority: cV
                      },
                      index: VV
                    })))
                  }
                  return bV
                }), "host")
              });
              const jV = IV.CSSStyleDeclaration.prototype.removeProperty;
              return IV.CSSStyleDeclaration.prototype.removeProperty = new Proxy(jV, {
                apply: DP(((VV, XV, IV) => {
                  var gV;
                  const [jV] = IV, ZV = VV.apply(XV, IV);
                  if (pV.has(jV)) return ZV;
                  const cV = null === (gV = XV.parentRule) || void 0 === gV ? void 0 : gV.parentStyleSheet;
                  fV.onCssomSheetMutation(cV);
                  const {
                    id: bV,
                    styleId: kV
                  } = RP(cV, tV, fV.styleMirror);
                  if (bV && -1 !== bV || kV && -1 !== kV) {
                    const VV = NP(XV.parentRule);
                    SV.queueMutation(cV, (() => PV({
                      id: bV,
                      styleId: kV,
                      remove: {
                        property: jV
                      },
                      index: VV
                    })))
                  }
                  return ZV
                }), "host")
              }), DP((() => {
                IV.CSSStyleDeclaration.prototype.setProperty = gV, IV.CSSStyleDeclaration.prototype.removeProperty = jV
              }))
            }(VV, {
              win: PV,
              mutationQueue: XV
            }))), VV.collectFonts && cV("font", (() => function(VV) {
              let {
                fontCb: XV,
                doc: PV
              } = VV;
              const tV = PV.defaultView;
              if (!tV) return () => {};
              const pV = [],
                fV = new WeakMap,
                IV = tV.FontFace;
              tV.FontFace = function(VV, XV, PV) {
                const tV = new IV(VV, XV, PV);
                return fV.set(tV, {
                  family: VV,
                  buffer: "string" != typeof XV,
                  descriptors: PV,
                  fontSource: "string" == typeof XV ? XV : JSON.stringify(Array.from(new Uint8Array(XV)))
                }), tV
              };
              const SV = FV(PV.fonts, "add", (function(VV) {
                return function(PV) {
                  return setTimeout(DP((() => {
                    const VV = fV.get(PV);
                    VV && (XV(VV), fV.delete(PV))
                  })), 0), VV.apply(this, [PV])
                }
              }));
              return pV.push((() => {
                tV.FontFace = IV
              })), pV.push(SV), DP((() => {
                pV.forEach((VV => VV()))
              }))
            }(VV)))
          }
          cV("selection", (() => function(VV) {
            const {
              doc: XV,
              mirror: PV,
              blockClass: tV,
              blockSelector: pV,
              selectionCb: fV
            } = VV;
            let IV = !0;
            const SV = DP((() => {
              const VV = XV.getSelection();
              if (!VV || IV && (null == VV ? void 0 : VV.isCollapsed)) return;
              IV = VV.isCollapsed || !1;
              const SV = [],
                gV = VV.rangeCount || 0;
              for (let XV = 0; gV > XV; XV++) {
                const {
                  startContainer: fV,
                  startOffset: IV,
                  endContainer: gV,
                  endOffset: jV
                } = VV.getRangeAt(XV);
                eP(fV, tV, pV, !0) || eP(gV, tV, pV, !0) || SV.push({
                  start: PV.getId(fV),
                  startOffset: IV,
                  end: PV.getId(gV),
                  endOffset: jV
                })
              }
              fV({
                Lw: SV
              })
            }));
            return SV(), fP("selectionchange", SV)
          }(VV))), cV("customElement", (() => function(VV) {
            let {
              doc: XV,
              customElementCb: PV
            } = VV;
            const tV = XV.defaultView;
            return tV && tV.customElements ? FV(tV.customElements, "define", (function(VV) {
              return function(XV, tV, pV) {
                try {
                  PV({
                    define: {
                      name: XV
                    }
                  })
                } catch (VV) {
                  console.warn(`Custom element callback failed for ${XV}`)
                }
                return VV.apply(this, [XV, tV, pV])
              }
            })) : () => {}
          }(VV)));
          for (const XV of VV.plugins) cV(`plugin:${XV.name}`, (() => XV.observer(XV.callback, PV, XV.options)))
        } catch (VV) {
          try {
            SV()
          } catch (VV) {}
          throw VV
        }
        return SV
      }

      function xP(VV) {
        return void 0 !== window[VV]
      }

      function HP(VV) {
        return Boolean(void 0 !== window[VV] && window[VV].prototype && "insertRule" in window[VV].prototype && "deleteRule" in window[VV].prototype)
      }
      var mP = class {
          constructor(VV) {
            pX(this, "generateIdFn", void 0), pX(this, "iframeRemoteIdToLocalIdMap", new WeakMap), pX(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = VV
          }
          getId(VV, XV, PV, tV) {
            if (0 > XV) return XV;
            const pV = PV || this.getRemoteIdToLocalIdMap(VV),
              fV = tV || this.getLocalIdToRemoteIdMap(VV);
            let IV = pV.get(XV);
            return void 0 === IV && (IV = this.generateIdFn(), pV.set(XV, IV), fV.set(IV, XV)), IV
          }
          getIds(VV, XV) {
            const PV = this.getRemoteIdToLocalIdMap(VV),
              tV = this.getLocalIdToRemoteIdMap(VV);
            return XV.map((XV => this.getId(VV, XV, PV, tV)))
          }
          getRemoteId(VV, XV, PV) {
            var tV;
            return "number" != typeof XV || 0 > XV ? XV : null !== (tV = (PV || this.getLocalIdToRemoteIdMap(VV)).get(XV)) && void 0 !== tV ? tV : -1
          }
          getRemoteIds(VV, XV) {
            const PV = this.getLocalIdToRemoteIdMap(VV);
            return XV.map((XV => this.getRemoteId(VV, XV, PV)))
          }
          reset(VV) {
            if (!VV) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(VV), this.iframeLocalIdToRemoteIdMap.delete(VV)
          }
          getRemoteIdToLocalIdMap(VV) {
            let XV = this.iframeRemoteIdToLocalIdMap.get(VV);
            return XV || (XV = new Map, this.iframeRemoteIdToLocalIdMap.set(VV, XV)), XV
          }
          getLocalIdToRemoteIdMap(VV) {
            let XV = this.iframeLocalIdToRemoteIdMap.get(VV);
            return XV || (XV = new Map, this.iframeLocalIdToRemoteIdMap.set(VV, XV)), XV
          }
        },
        Vt = class {
          constructor(VV) {
            pX(this, "iframes", new WeakMap), pX(this, "crossOriginIframeMap", new WeakMap), pX(this, "crossOriginIframeMirror", new mP(vX)), pX(this, "crossOriginIframeStyleMirror", void 0), pX(this, "crossOriginIframeRootIdMap", new WeakMap), pX(this, "mirror", void 0), pX(this, "mutationCb", void 0), pX(this, "wrappedEmit", void 0), pX(this, "loadListener", void 0), pX(this, "pageHideListener", void 0), pX(this, "stylesheetManager", void 0), pX(this, "recordCrossOriginIframes", void 0), pX(this, "messageHandler", void 0), pX(this, "nestedIframeListeners", new Map), pX(this, "attachedWindows", new WeakMap), pX(this, "attachedDocuments", new WeakMap), pX(this, "attachedIframes", new Map), pX(this, "loadListenerDisposers", new WeakMap), pX(this, "iframeElementsById", new Map), pX(this, "pageHideHandlers", new WeakMap), this.mutationCb = VV.mutationCb, this.wrappedEmit = VV.wrappedEmit, this.stylesheetManager = VV.stylesheetManager, this.recordCrossOriginIframes = VV.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new mP(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = VV.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(VV) {
            this.iframes.set(VV, !0), VV.contentWindow && this.crossOriginIframeMap.set(VV.contentWindow, VV)
          }
          registerLoadListenerDisposer(VV, XV) {
            let PV = this.loadListenerDisposers.get(VV);
            PV || (PV = new Set, this.loadListenerDisposers.set(VV, PV)), PV.add(XV);
            const tV = this.mirror.getId(VV); - 1 !== tV && this.iframeElementsById.set(tV, VV)
          }
          getIframeElementById(VV) {
            var XV, PV, tV;
            return null !== (XV = null !== (PV = null === (tV = this.attachedIframes.get(VV)) || void 0 === tV ? void 0 : tV.element) && void 0 !== PV ? PV : this.iframeElementsById.get(VV)) && void 0 !== XV ? XV : null
          }
          forgetIframeId(VV) {
            this.attachedIframes.delete(VV), this.iframeElementsById.delete(VV)
          }
          disposeLoadListeners(VV) {
            const XV = this.loadListenerDisposers.get(VV);
            XV && (XV.forEach((VV => SP(VV))), this.loadListenerDisposers.delete(VV))
          }
          removePageHideListener(VV) {
            const XV = this.pageHideHandlers.get(VV);
            XV && (XV.forEach((VV => {
              let {
                win: XV,
                handler: PV
              } = VV;
              IP(XV, "pagehide", PV)
            })), this.pageHideHandlers.delete(VV))
          }
          addLoadListener(VV) {
            this.loadListener = VV
          }
          addPageHideListener(VV) {
            this.pageHideListener = VV
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(VV, XV) {
            const PV = this.mirror.getId(VV);
            return this.attachedIframes.set(PV, {
              element: VV,
              content: XV
            }), PV
          }
          attachIframe(VV, XV) {
            var PV;
            const tV = this.trackIframeContent(VV, XV);
            if (VV.contentDocument) {
              let XV = this.attachedDocuments.get(VV);
              XV || (XV = new Set, this.attachedDocuments.set(VV, XV)), XV.add(VV.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: tV,
                nextId: null,
                node: XV
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const pV = VV.contentWindow;
            if (this.recordCrossOriginIframes && pV && !this.nestedIframeListeners.has(pV)) {
              const XV = this.handleMessage.bind(this);
              SP((() => {
                pV.addEventListener("message", XV), this.nestedIframeListeners.set(pV, XV);
                let PV = this.attachedWindows.get(VV);
                PV || (PV = new Set, this.attachedWindows.set(VV, PV)), PV.add(pV)
              }))
            }
            SP((() => {
              const XV = VV.contentWindow;
              if (!XV) return;
              let PV = this.pageHideHandlers.get(VV);
              if (PV)
                for (const VV of PV)
                  if (VV.win === XV) return;
              const tV = () => {
                var XV;
                null === (XV = this.pageHideListener) || void 0 === XV || XV.call(this, VV), VV.contentDocument && this.mirror.removeNodeFromMap(VV.contentDocument)
              };
              XV.addEventListener("pagehide", tV), PV || (PV = new Set, this.pageHideHandlers.set(VV, PV)), PV.add({
                win: XV,
                handler: tV
              })
            })), null === (PV = this.loadListener) || void 0 === PV || PV.call(this, VV), VV.contentDocument && VV.contentDocument.adoptedStyleSheets && VV.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(VV.contentDocument.adoptedStyleSheets, this.mirror.getId(VV.contentDocument))
          }
          handleMessage(VV) {
            const XV = VV;
            if ("rrweb" !== XV.data.type || XV.origin !== XV.data.origin) return;
            if (!VV.source) return;
            const PV = this.crossOriginIframeMap.get(VV.source);
            if (!PV) return;
            const tV = this.transformCrossOriginEvent(PV, XV.data.event);
            tV && this.wrappedEmit(tV, XV.data.isCheckout)
          }
          transformCrossOriginEvent(VV, XV) {
            switch (XV.type) {
              case SV.FullSnapshot: {
                this.crossOriginIframeMirror.reset(VV), this.crossOriginIframeStyleMirror.reset(VV), this.replaceIdOnNode(XV.data.node, VV);
                const PV = XV.data.node.id;
                return this.crossOriginIframeRootIdMap.set(VV, PV), this.patchRootIdOnNode(XV.data.node, PV), this.trackIframeContent(VV, XV.data.node), {
                  timestamp: XV.timestamp,
                  type: SV.IncrementalSnapshot,
                  data: {
                    source: gV.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(VV),
                      nextId: null,
                      node: XV.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case SV.Meta:
              case SV.Load:
              case SV.DomContentLoaded:
                return !1;
              case SV.Plugin:
                return XV;
              case SV.Custom:
                return this.replaceIds(XV.data.payload, VV, ["id", "parentId", "previousId", "nextId"]), XV;
              case SV.IncrementalSnapshot:
                switch (XV.data.source) {
                  case gV.Mutation:
                    return XV.data.adds.forEach((XV => {
                      this.replaceIds(XV, VV, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(XV.node, VV);
                      const PV = this.crossOriginIframeRootIdMap.get(VV);
                      PV && this.patchRootIdOnNode(XV.node, PV)
                    })), XV.data.removes.forEach((XV => {
                      this.replaceIds(XV, VV, ["parentId", "id"])
                    })), XV.data.attributes.forEach((XV => {
                      this.replaceIds(XV, VV, ["id"])
                    })), XV.data.texts.forEach((XV => {
                      this.replaceIds(XV, VV, ["id"])
                    })), XV;
                  case gV.Drag:
                  case gV.TouchMove:
                  case gV.MouseMove:
                    return XV.data.positions.forEach((XV => {
                      this.replaceIds(XV, VV, ["id"])
                    })), XV;
                  case gV.ViewportResize:
                    return !1;
                  case gV.MediaInteraction:
                  case gV.MouseInteraction:
                  case gV.Scroll:
                  case gV.CanvasMutation:
                  case gV.Input:
                    return this.replaceIds(XV.data, VV, ["id"]), XV;
                  case gV.StyleSheetRule:
                  case gV.StyleDeclaration:
                    return this.replaceIds(XV.data, VV, ["id"]), this.replaceStyleIds(XV.data, VV, ["styleId"]), XV;
                  case gV.Font:
                    return XV;
                  case gV.Selection:
                    return XV.data.Lw.forEach((XV => {
                      this.replaceIds(XV, VV, ["start", "end"])
                    })), XV;
                  case gV.AdoptedStyleSheet:
                    var PV;
                    return this.replaceIds(XV.data, VV, ["id"]), this.replaceStyleIds(XV.data, VV, ["styleIds"]), null === (PV = XV.data.styles) || void 0 === PV || PV.forEach((XV => {
                      this.replaceStyleIds(XV, VV, ["styleId"])
                    })), XV
                }
            }
            return !1
          }
          replace(VV, XV, PV, tV) {
            for (const pV of tV)(Array.isArray(XV[pV]) || "number" == typeof XV[pV]) && (XV[pV] = Array.isArray(XV[pV]) ? VV.getIds(PV, XV[pV]) : VV.getId(PV, XV[pV]));
            return XV
          }
          replaceIds(VV, XV, PV) {
            return this.replace(this.crossOriginIframeMirror, VV, XV, PV)
          }
          replaceStyleIds(VV, XV, PV) {
            return this.replace(this.crossOriginIframeStyleMirror, VV, XV, PV)
          }
          replaceIdOnNode(VV, XV) {
            this.replaceIds(VV, XV, ["id", "rootId"]), "childNodes" in VV && VV.childNodes.forEach((VV => {
              this.replaceIdOnNode(VV, XV)
            }))
          }
          patchRootIdOnNode(VV, XV) {
            VV.type === kV.Document || VV.rootId || (VV.rootId = XV), "childNodes" in VV && VV.childNodes.forEach((VV => {
              this.patchRootIdOnNode(VV, XV)
            }))
          }
          removeIframeById(VV) {
            const XV = this.attachedIframes.get(VV),
              PV = (null == XV ? void 0 : XV.element) || this.iframeElementsById.get(VV) || this.mirror.xpV(VV);
            if (this.iframeElementsById.delete(VV), PV) {
              const VV = PV.contentWindow,
                XV = this.attachedWindows.get(PV);
              XV && (XV.forEach((VV => {
                const XV = this.nestedIframeListeners.get(VV);
                XV && (IP(VV, "message", XV), this.nestedIframeListeners.delete(VV)), this.crossOriginIframeMap.delete(VV)
              })), this.attachedWindows.delete(PV)), VV && this.nestedIframeListeners.has(VV) && (IP(VV, "message", this.nestedIframeListeners.get(VV)), this.nestedIframeListeners.delete(VV)), VV && this.crossOriginIframeMap.delete(VV), this.iframes.delete(PV), this.disposeLoadListeners(PV), this.removePageHideListener(PV);
              const tV = this.attachedDocuments.get(PV);
              tV && (tV.forEach((VV => {
                SP((() => this.mirror.removeNodeFromMap(VV)))
              })), SP((() => qP(PV, tV))), this.attachedDocuments.delete(PV))
            }
            XV && this.attachedIframes.delete(VV)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const VV = [];
            this.attachedIframes.forEach(((XV, PV) => {
              this.mirror.has(PV) || VV.push(PV)
            })), VV.forEach((VV => this.removeIframeById(VV)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((VV, XV) => {
              let {
                content: PV
              } = VV;
              this.mirror.has(XV) ? this.mutationCb({
                adds: [{
                  parentId: XV,
                  nextId: null,
                  node: PV
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(XV)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && IP(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((VV, XV) => {
              IP(XV, "message", VV)
            })), this.nestedIframeListeners.clear();
            const VV = new Set;
            this.iframeElementsById.forEach((XV => VV.add(XV))), this.attachedIframes.forEach((XV => {
              let {
                element: PV
              } = XV;
              return VV.add(PV)
            })), VV.forEach((VV => {
              this.disposeLoadListeners(VV), this.removePageHideListener(VV)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        Xt = class {
          constructor(VV) {
            pX(this, "shadowDoms", new WeakSet), pX(this, "mutationCb", void 0), pX(this, "scrollCb", void 0), pX(this, "bypassOptions", void 0), pX(this, "mirror", void 0), pX(this, "restoreHandlers", []), this.mutationCb = VV.mutationCb, this.scrollCb = VV.scrollCb, this.bypassOptions = VV.bypassOptions, this.mirror = VV.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(VV, XV) {
            var PV, pV;
            if (!SX(VV)) return;
            if (this.shadowDoms.has(VV)) return;
            this.shadowDoms.add(VV);
            const fV = null !== (PV = null === (pV = KV.host(VV)) || void 0 === pV ? void 0 : pV.ownerDocument) && void 0 !== PV ? PV : XV,
              {
                observer: IV,
                buffer: SV
              } = oP(tV(tV({}, this.bypassOptions), {}, {
                doc: fV,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), VV);
            this.restoreHandlers.push({
              doc: fV,
              handler() {
                IV.disconnect(), SV.destroy(), SV.releaseCanvasManager();
                const VV = BP.indexOf(SV); - 1 !== VV && BP.splice(VV, 1)
              }
            }), this.restoreHandlers.push({
              doc: fV,
              handler: hP(tV(tV({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: VV,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              VV.adoptedStyleSheets && VV.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(VV.adoptedStyleSheets, this.mirror.getId(KV.host(VV))), this.restoreHandlers.push({
                doc: fV,
                handler: MP({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, VV)
              })
            }), 0)
          }
          observeAttachShadow(VV) {
            SP((() => {
              const XV = VV.contentWindow,
                PV = VV.contentDocument;
              XV && PV && this.patchAttachShadow(XV.Element, PV)
            }))
          }
          patchAttachShadow(VV, XV) {
            const PV = this;
            this.restoreHandlers.push({
              doc: XV,
              handler: FV(VV.prototype, "attachShadow", (function(VV) {
                return function(tV) {
                  const pV = VV.call(this, tV),
                    fV = KV.shadowRoot(this);
                  return fV && KP(this) && PV.addShadowRoot(fV, XV), pV
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((VV => {
              let {
                handler: XV
              } = VV;
              try {
                XV()
              } catch (XV) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(VV) {
            const XV = [];
            for (const PV of this.restoreHandlers)
              if (PV.doc === VV) try {
                PV.handler()
              } catch (VV) {} else XV.push(PV);
            this.restoreHandlers = XV
          }
        },
        Pt = "skip-frame";

      function tt(VV) {
        if ("object" != typeof VV || null === VV) return !1;
        const {
          x: XV,
          y: PV,
          width: tV,
          height: pV
        } = VV;
        return Number.isFinite(XV) && Number.isFinite(PV) && Number.isFinite(tV) && Number.isFinite(pV) && tV >= 0 && pV >= 0
      }
      for (var pt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", ft = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), It = 0; 64 > It; It++) ft[pt.charCodeAt(It)] = It;
      var St = function(VV) {
          var XV, PV = new Uint8Array(VV),
            tV = PV.length,
            pV = "";
          for (XV = 0; tV > XV; XV += 3) pV += pt[PV[XV] >> 2], pV += pt[(3 & PV[XV]) << 4 | PV[XV + 1] >> 4], pV += pt[(15 & PV[XV + 1]) << 2 | PV[XV + 2] >> 6], pV += pt[63 & PV[XV + 2]];
          return tV % 3 == 2 ? pV = pV.substring(0, pV.length - 1) + "=" : tV % 3 == 1 && (pV = pV.substring(0, pV.length - 2) + "=="), pV
        },
        gt = !1,
        jt = new Map,
        Zt = (VV, XV, PV) => {
          if (!VV || !kt(VV, XV) && "object" != typeof VV) return;
          const tV = function(VV, XV) {
            let PV = jt.get(VV);
            return PV || (PV = new Map, jt.set(VV, PV)), PV.has(XV) || PV.set(XV, []), PV.get(XV)
          }(PV, VV.constructor.name);
          let pV = tV.indexOf(VV);
          return -1 === pV && (pV = tV.length, tV.push(VV)), pV
        };

      function ct(VV, XV, PV, tV) {
        if (VV instanceof Array) return VV.map((VV => ct(VV, XV, PV, tV)));
        if (null === VV) return VV;
        if (VV instanceof Float32Array || VV instanceof Float64Array || VV instanceof Int32Array || VV instanceof Uint32Array || VV instanceof Uint8Array || VV instanceof Uint16Array || VV instanceof Int16Array || VV instanceof Int8Array || VV instanceof Uint8ClampedArray) return {
          rr_type: VV.constructor.name,
          args: [Object.values(VV)]
        };
        if (VV instanceof ArrayBuffer) return {
          rr_type: VV.constructor.name,
          base64: St(VV)
        };
        if (VV instanceof DataView) return {
          rr_type: VV.constructor.name,
          args: [ct(VV.buffer, XV, PV, tV), VV.byteOffset, VV.byteLength]
        };
        if (VV instanceof HTMLImageElement) {
          const XV = VV.constructor.name,
            {
              src: PV
            } = VV;
          return {
            rr_type: XV,
            src: PV
          }
        }
        if (VV instanceof HTMLCanvasElement) {
          const XV = "HTMLImageElement";
          let PV;
          try {
            PV = VV.toDataURL(tV.type, tV.quality)
          } catch (VV) {
            throw function(VV) {
              "SecurityError" === (null == VV ? void 0 : VV.name) ? gt || (gt = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", VV)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", VV)
            }(VV), VV
          }
          return {
            rr_type: XV,
            src: PV
          }
        }
        return VV instanceof ImageData ? {
          rr_type: VV.constructor.name,
          args: [ct(VV.data, XV, PV, tV), VV.width, VV.height]
        } : kt(VV, XV) || "object" == typeof VV ? {
          rr_type: VV.constructor.name,
          index: Zt(VV, XV, PV)
        } : VV
      }
      var bt = (VV, XV, PV, tV) => VV.map((VV => ct(VV, XV, PV, tV))),
        kt = (VV, XV) => {
          const PV = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((VV => "function" == typeof XV[VV]));
          return Boolean(PV.find((PV => VV instanceof XV[PV])))
        },
        Lt = ["webgl", "webgl2"];

      function Tt(VV) {
        return "nodeType" in VV
      }

      function wt(VV, XV, PV, pV) {
        const fV = [];
        try {
          if (pV) {
            const pV = function(VV, XV, PV) {
              const pV = VV.GPUCanvasContext;
              if ((null == pV ? void 0 : pV.prototype) && "function" == typeof pV.prototype.configure) return FV(pV.prototype, "configure", (function(pV) {
                return function(fV) {
                  const IV = function(VV) {
                    const {
                      canvas: XV
                    } = VV;
                    return XV && "object" == typeof XV ? XV : null
                  }(this);
                  if (!IV || Tt(IV) && eP(IV, XV, PV, !0)) return pV.call(this, fV);
                  Tt(IV) && !("__context" in IV) && (IV.__context = "webgpu");
                  const SV = function(VV) {
                    const XV = VV.GPUTextureUsage;
                    return XV ? XV.COPY_SRC | XV.RENDER_ATTACHMENT : null
                  }(VV);
                  return pV.call(this, null !== SV && fV ? tV(tV({}, fV), {}, {
                    usage: "number" == typeof fV.usage ? fV.usage | SV : SV
                  }) : fV)
                }
              }))
            }(VV, XV, PV);
            pV && fV.push(pV)
          }
          const IV = FV(VV.HTMLCanvasElement.prototype, "getContext", (function(VV) {
            return function(tV) {
              const fV = function(VV) {
                return "experimental-webgl" === VV ? "webgl" : VV
              }(tV);
              for (var IV = arguments.length, SV = new Array(IV > 1 ? IV - 1 : 0), gV = 1; gV < IV; gV++) SV[gV - 1] = arguments[gV];
              if (!eP(this, XV, PV, !0) && ("__context" in this || (this.__context = fV), pV && Lt.includes(fV)))
                if (SV[0] && "object" == typeof SV[0]) {
                  const VV = SV[0];
                  VV.preserveDrawingBuffer || (VV.preserveDrawingBuffer = !0)
                } else SV.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return VV.apply(this, [tV, ...SV])
            }
          }));
          fV.push(IV)
        } catch (VV) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          fV.forEach((VV => VV()))
        }
      }

      function nt(VV, XV, PV, tV, pV, fV, IV) {
        const SV = [],
          gV = Object.getOwnPropertyNames(VV);
        for (const jV of gV)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(jV)) try {
            if ("function" != typeof VV[jV]) continue;
            const gV = FV(VV, jV, (function(VV) {
              return function() {
                for (var SV = arguments.length, gV = new Array(SV), ZV = 0; ZV < SV; ZV++) gV[ZV] = arguments[ZV];
                const cV = VV.apply(this, gV);
                if (Zt(cV, fV, this), this.canvas && "tagName" in this.canvas && !eP(this.canvas, tV, pV, !0)) {
                  let tV;
                  try {
                    tV = bt(gV, fV, this, IV)
                  } catch (VV) {}
                  tV && PV(this.canvas, {
                    type: XV,
                    property: jV,
                    args: tV
                  })
                }
                return cV
              }
            }));
            SV.push(gV)
          } catch (fV) {
            const IV = bP(VV, jV, {
              set(VV) {
                this.canvas && "tagName" in this.canvas && !eP(this.canvas, tV, pV, !0) && PV(this.canvas, {
                  type: XV,
                  property: jV,
                  args: [VV],
                  setter: !0
                })
              }
            });
            SV.push(IV)
          }
        return SV
      }
      var et = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        st = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", et], {
          type: "text/javascript;charset=utf-8"
        });

      function Yt(VV) {
        let XV;
        try {
          if (XV = st && (self.URL || self.webkitURL).createObjectURL(st), !XV) throw "";
          const PV = new Worker(XV, {
            name: null == VV ? void 0 : VV.name
          });
          return PV.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(XV)
          })), PV
        } catch (XV) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(et), {
            name: null == VV ? void 0 : VV.name
          })
        }
      }
      var Ut = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function Ct(VV) {
        for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
        console.warn(`[replay] canvas capture: ${VV}`, ...PV)
      }
      var lt, Et, Ot, Ft = class {
          onFullSnapshot() {
            var VV;
            null === (VV = this.resetFrameDedup) || void 0 === VV || VV.call(this)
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
          constructor(VV) {
            pX(this, "pendingCanvasMutations", new Map), pX(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), pX(this, "mirror", void 0), pX(this, "mutationCb", void 0), pX(this, "resetObservers", void 0), pX(this, "frozen", !1), pX(this, "locked", !1), pX(this, "rafIdTimestamp", null), pX(this, "rafIdFlush", null), pX(this, "refCount", 0), pX(this, "torndown", !1), pX(this, "resetFrameDedup", null), pX(this, "processMutation", ((VV, XV) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(VV) || this.pendingCanvasMutations.set(VV, []), this.pendingCanvasMutations.get(VV).push(XV)
            }));
            const {
              sampling: XV = "all",
              win: PV,
              blockClass: tV,
              blockSelector: pV,
              recordCanvas: fV,
              dataURLOptions: IV,
              resolutionScale: SV,
              canvasMasking: gV
            } = VV;
            this.mutationCb = VV.mutationCb, this.mirror = VV.mirror, fV && "all" === XV && this.initCanvasMutationObserver(PV, tV, pV, IV), fV && "number" == typeof XV && this.initCanvasFPSObserver(XV, PV, tV, pV, {
              dataURLOptions: IV,
              resolutionScale: SV,
              canvasMasking: gV
            })
          }
          initCanvasFPSObserver(VV, XV, PV, tV, pV) {
            var IV = this;
            if (!("OffscreenCanvas" in XV)) return void Ct("disabled because this browser does not support OffscreenCanvas");
            const SV = "number" == typeof pV.resolutionScale && Number.isFinite(pV.resolutionScale) ? Math.min(1, Math.max(.1, pV.resolutionScale)) : 1,
              gV = wt(XV, PV, tV, !0),
              jV = new Map;
            let ZV;
            try {
              ZV = new Yt
            } catch (VV) {
              return Ct(`disabled because the encode worker did not start. ${Ut}`, VV), void gV()
            }
            let bV = !1;
            ZV.onerror = VV => {
              var XV;
              bV = !0, Ct(`stopped because the encode worker failed. ${Ut}`, VV), cancelAnimationFrame(wV), null === (XV = ZV.terminate) || void 0 === XV || XV.call(ZV), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              ZV.postMessage({
                resetFrameDedup: !0
              })
            }, ZV.onmessage = VV => {
              const {
                id: XV
              } = VV.data;
              if (jV.set(XV, !1), !("base64" in VV.data)) return;
              const {
                base64: PV,
                type: tV,
                displayWidth: pV,
                displayHeight: fV
              } = VV.data;
              this.mutationCb({
                id: XV,
                type: cV["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, pV, fV]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: PV
                      }],
                      type: tV
                    }]
                  }, 0, 0, pV, fV]
                }],
                displayWidth: pV,
                displayHeight: fV
              })
            };
            let kV = !1,
              LV = !1;
            const TV = 1e3 / VV;
            let wV, nV = 0;
            const eV = VV => {
              var gV;
              bV || (nV && TV > VV - nV || (nV = VV, (() => {
                const VV = [],
                  pV = XV => {
                    try {
                      XV.querySelectorAll("canvas").forEach((XV => {
                        eP(XV, PV, tV, !0) || VV.push(XV)
                      })), XV.querySelectorAll("*").forEach((VV => {
                        VV.shadowRoot && pV(VV.shadowRoot)
                      }))
                    } catch (VV) {}
                  };
                return pV(XV.document), VV
              })().forEach((gV = fV((function*(VV) {
                const XV = IV.mirror.getId(VV);
                if (-1 !== XV && !jV.get(XV) && 0 !== VV.width && 0 !== VV.height) {
                  jV.set(XV, !0);
                  try {
                    if (["webgl", "webgl2"].includes(VV.__context)) {
                      var PV, tV;
                      const pV = VV.getContext(VV.__context);
                      if (null == pV || null === (PV = pV.isContextLost) || void 0 === PV ? void 0 : PV.call(pV)) return void jV.set(XV, !1);
                      !1 === (null == pV || null === (tV = pV.getContextAttributes()) || void 0 === tV ? void 0 : tV.preserveDrawingBuffer) && pV.clear(pV.COLOR_BUFFER_BIT)
                    }
                    const fV = VV.clientWidth || VV.width,
                      IV = VV.clientHeight || VV.height,
                      gV = Math.max(1, Math.round(fV * SV)),
                      cV = Math.max(1, Math.round(IV * SV)),
                      bV = function(VV, XV, PV, tV, pV, fV) {
                        if (!VV || "function" != typeof VV.regionsFn) return;
                        let IV;
                        try {
                          IV = VV.regionsFn(XV)
                        } catch (VV) {
                          return Pt
                        }
                        if (void 0 === IV) return;
                        if (!Array.isArray(IV) || !IV.every(tt)) return Pt;
                        const SV = PV / pV,
                          gV = tV / fV;
                        return IV.filter((VV => VV.width > 0 && VV.height > 0)).map((VV => {
                          const XV = Math.floor(VV.x * SV),
                            PV = Math.floor(VV.y * gV);
                          return {
                            x: XV,
                            y: PV,
                            width: Math.ceil((VV.x + VV.width) * SV) - XV,
                            height: Math.ceil((VV.y + VV.height) * gV) - PV
                          }
                        }))
                      }(pV.canvasMasking, VV, gV, cV, fV, IV);
                    if ("skip-frame" === bV) return kV || (kV = !0, Ct("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void jV.set(XV, !1);
                    const LV = yield createImageBitmap(VV, 1 > SV ? {
                      resizeWidth: gV,
                      resizeHeight: cV,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: gV,
                      resizeHeight: cV
                    });
                    ZV.postMessage({
                      id: XV,
                      bitmap: LV,
                      width: gV,
                      height: cV,
                      displayWidth: fV,
                      displayHeight: IV,
                      dataURLOptions: pV.dataURLOptions,
                      maskRegions: bV
                    }, [LV])
                  } catch (VV) {
                    LV || (LV = !0, Ct("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", VV)), jV.set(XV, !1)
                  }
                }
              })), function(VV) {
                return gV.apply(this, arguments)
              }))), wV = requestAnimationFrame(eV))
            };
            wV = requestAnimationFrame(eV), this.resetObservers = () => {
              var VV;
              gV(), cancelAnimationFrame(wV), null === (VV = ZV.terminate) || void 0 === VV || VV.call(ZV), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(VV, XV, PV, tV) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const pV = wt(VV, XV, PV, !1),
              fV = function(VV, XV, PV, tV, pV) {
                const fV = [],
                  IV = Object.getOwnPropertyNames(XV.CanvasRenderingContext2D.prototype);
                for (const SV of IV) try {
                  if ("function" != typeof XV.CanvasRenderingContext2D.prototype[SV]) continue;
                  const IV = FV(XV.CanvasRenderingContext2D.prototype, SV, (function(fV) {
                    return function() {
                      for (var IV = arguments.length, gV = new Array(IV), jV = 0; jV < IV; jV++) gV[jV] = arguments[jV];
                      return eP(this.canvas, PV, tV, !0) || setTimeout((() => {
                        let PV;
                        try {
                          PV = bt(gV, XV, this, pV)
                        } catch (VV) {
                          return
                        }
                        VV(this.canvas, {
                          type: cV["2D"],
                          property: SV,
                          args: PV
                        })
                      }), 0), fV.apply(this, gV)
                    }
                  }));
                  fV.push(IV)
                } catch (pV) {
                  const IV = bP(XV.CanvasRenderingContext2D.prototype, SV, {
                    set(XV) {
                      eP(this.canvas, PV, tV, !0) || VV(this.canvas, {
                        type: cV["2D"],
                        property: SV,
                        args: [XV],
                        setter: !0
                      })
                    }
                  });
                  fV.push(IV)
                }
                return () => {
                  fV.forEach((VV => VV()))
                }
              }(this.processMutation.bind(this), VV, XV, PV, tV),
              IV = function(VV, XV, PV, tV, pV) {
                const fV = [];
                return void 0 !== XV.WebGLRenderingContext && fV.push(...nt(XV.WebGLRenderingContext.prototype, cV.WebGL, VV, PV, tV, XV, pV)), void 0 !== XV.WebGL2RenderingContext && fV.push(...nt(XV.WebGL2RenderingContext.prototype, cV.WebGL2, VV, PV, tV, XV, pV)), () => {
                  fV.forEach((VV => VV()))
                }
              }(this.processMutation.bind(this), VV, XV, PV, tV);
            this.resetObservers = () => {
              pV(), fV(), IV()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const VV = XV => {
              this.rafStamps.latestId = XV, this.rafIdTimestamp = requestAnimationFrame(VV)
            };
            this.rafIdTimestamp = requestAnimationFrame(VV)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((VV, XV) => {
              const PV = this.mirror.getId(XV);
              this.flushPendingCanvasMutationFor(XV, PV)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(VV, XV) {
            if (this.frozen || this.locked) return;
            const PV = this.pendingCanvasMutations.get(VV);
            if (!PV || -1 === XV) return;
            const tV = PV.map((VV => function(VV, XV) {
                if (null == VV) return {};
                var PV, tV, pV = function(VV, XV) {
                  if (null == VV) return {};
                  var PV = {};
                  for (var tV in VV)
                    if ({}.hasOwnProperty.call(VV, tV)) {
                      if (XV.includes(tV)) continue;
                      PV[tV] = VV[tV]
                    } return PV
                }(VV, XV);
                if (Object.getOwnPropertySymbols) {
                  var fV = Object.getOwnPropertySymbols(VV);
                  for (tV = 0; fV.length > tV; tV++) XV.includes(PV = fV[tV]) || {}.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
                }
                return pV
              }(VV, IV))),
              {
                type: pV
              } = PV[0];
            this.mutationCb({
              id: XV,
              type: pV,
              commands: tV
            }), this.pendingCanvasMutations.delete(VV)
          }
        },
        Kt = class {
          constructor(VV) {
            var XV;
            pX(this, "trackedLinkElements", new WeakSet), pX(this, "pendingDeferredSheets", new Set), pX(this, "mutationCb", void 0), pX(this, "adoptedStyleSheetCb", void 0), pX(this, "maskAllElementAttributes", void 0), pX(this, "maskAttributeFn", void 0), pX(this, "styleMirror", new OP), this.mutationCb = VV.mutationCb, this.adoptedStyleSheetCb = VV.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (XV = VV.maskAllElementAttributes) && void 0 !== XV && XV, this.maskAttributeFn = VV.maskAttributeFn
          }
          attachLinkElement(VV, XV) {
            "_cssText" in XV.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: XV.id,
                attributes: XV.attributes
              }]
            }), this.trackLinkElement(VV)
          }
          beginDeferredLinkInlining(VV, XV) {
            if (-1 === XV || !VV.isConnected) return null;
            let PV = null,
              tV = null;
            try {
              tV = VV.sheet, tV && (PV = function(VV) {
                const XV = [];
                let PV = !1,
                  tV = null;
                const pV = new Map;

                function fV(VV) {
                  const pV = XV.pop();
                  if ("group" === pV.kind) {
                    if (null === VV) {
                      for (; XV.length > 0 && "group" === XV[XV.length - 1].kind;) XV.pop();
                      return void fV(null)
                    }
                    const PV = XV[XV.length - 1];
                    return PV.parts.push(VV), void(PV.index += 1)
                  }
                  if (!pV.importRule) return PV = !0, void(tV = VV);
                  IV(XV[XV.length - 1], pV.importRule, VV)
                }

                function IV(VV, XV, PV) {
                  try {
                    let pV;
                    try {
                      pV = PV || jX(XV)
                    } catch (VV) {
                      pV = XV.cssText
                    }
                    try {
                      var tV;
                      pV && (null === (tV = XV.styleSheet) || void 0 === tV ? void 0 : tV.href) && (pV = WX(pV, XV.styleSheet.href))
                    } catch (VV) {}
                    pV && VV.parts.push(pV), VV.index += 1
                  } catch (VV) {
                    fV(null)
                  }
                }

                function SV(VV) {
                  const PV = VV.rules[VV.index];
                  if ("sheet" === VV.kind && LX(PV)) {
                    const tV = pV.get(PV);
                    return null === tV ? (VV.parts.push(PV.cssText), void(VV.index += 1)) : tV ? void XV.push({
                      kind: "sheet",
                      sheet: tV.sheet,
                      rules: tV.rules,
                      sheetHref: tV.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: PV
                    }) : void IV(VV, PV, null)
                  }
                  if (function(VV, PV) {
                      try {
                        const tV = function(VV) {
                          const XV = VV;
                          if (!XV.cssRules || 0 === XV.cssRules.length) return null;
                          if (XV.media && "string" == typeof XV.media.mediaText) return `@media ${XV.media.mediaText} {`;
                          if (TX(VV)) {
                            if ("number" == typeof XV.type && 1 !== XV.type) return null;
                            const PV = XV.style ? XV.style.cssText : "";
                            return `${VV.selectorText} {${PV?" "+PV:""}`
                          }
                          if ("containerName" in XV) return "string" != typeof XV.containerQuery || XV.containerName && !wX.test(XV.containerName) ? null : `@container ${XV.containerName?`${XV.containerName} `:""}${XV.containerQuery} {`;
                          if ("string" == typeof XV.conditionText) {
                            let tV = "";
                            try {
                              var PV;
                              tV = (null === (PV = VV.constructor) || void 0 === PV ? void 0 : PV.name) || ""
                            } catch (VV) {
                              return null
                            }
                            return "" === tV || "Object" === tV || "CSSSupportsRule" === tV ? `@supports ${XV.conditionText} {` : null
                          }
                          return "string" == typeof XV.name ? "keyText" in XV.cssRules[0] ? wX.test(XV.name) ? `@keyframes ${XV.name} {` : null : "" === XV.name ? "@layer {" : nX.test(XV.name) ? `@layer ${XV.name} {` : null : null
                        }(VV);
                        if (null === tV) return !1;
                        const pV = PV.sheetHref;
                        return XV.push({
                          kind: "group",
                          rules: Array.from(VV.cssRules),
                          sheetHref: pV,
                          index: 0,
                          parts: [],
                          prelude: pV ? WX(tV, pV) : tV,
                          fixColons: "sheet" === PV.kind && TX(VV) && VV.selectorText.includes(":")
                        }), !0
                      } catch (VV) {
                        return !1
                      }
                    }(PV, VV)) return;
                  let tV = PV.cssText;
                  "sheet" === VV.kind && TX(PV) && PV.selectorText.includes(":") && (tV = kX(tV)), VV.parts.push(VV.sheetHref ? WX(tV, VV.sheetHref) : tV), VV.index += 1
                }
                return function(VV) {
                  try {
                    const PV = VV.rules || VV.cssRules;
                    if (!PV) return !1;
                    yV(PV);
                    let tV = VV.href;
                    !tV && VV.ownerNode && (tV = VV.ownerNode.baseURI);
                    const fV = Array.from(PV);
                    return XV.push({
                        kind: "sheet",
                        sheet: VV,
                        rules: fV,
                        sheetHref: tV,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(VV, XV) {
                        const PV = [{
                          sheet: XV,
                          rules: VV,
                          index: 0
                        }];
                        for (; PV.length > 0;) {
                          const XV = PV[PV.length - 1];
                          if (XV.index >= XV.rules.length) {
                            PV.pop();
                            continue
                          }
                          const tV = XV.rules[XV.index];
                          if (XV.index += 1, !LX(tV) || pV.has(tV)) continue;
                          let fV = null;
                          try {
                            fV = tV.styleSheet
                          } catch (VV) {
                            pV.set(tV, null);
                            continue
                          }
                          if (fV && !PV.some((VV => VV.sheet === fV))) try {
                            const VV = fV.rules || fV.cssRules;
                            if (!VV) continue;
                            yV(VV);
                            let XV = fV.href;
                            !XV && fV.ownerNode && (XV = fV.ownerNode.baseURI);
                            const IV = Array.from(VV);
                            pV.set(tV, {
                              sheet: fV,
                              rules: IV,
                              sheetHref: XV
                            }), PV.push({
                              sheet: fV,
                              rules: IV,
                              index: 0
                            })
                          } catch (VV) {}
                        }
                      }(fV, VV), !0
                  } catch (VV) {
                    return !1
                  }
                }(VV) || (PV = !0), {
                  advance(VV) {
                    if (PV) return !0;
                    const pV = rV();
                    let IV = VV > 0 ? VV : 1;
                    try {
                      for (; !PV && IV > 0;) {
                        const PV = XV[XV.length - 1];
                        if (PV.index >= PV.rules.length) {
                          let XV = null;
                          try {
                            if ("group" === PV.kind) {
                              const VV = PV.prelude + PV.parts.join("") + "}";
                              XV = PV.fixColons ? kX(VV) : VV
                            } else XV = gX(PV.parts.join(""))
                          } catch (VV) {}
                          fV(XV)
                        } else {
                          IV -= 1;
                          try {
                            SV(PV)
                          } catch (VV) {
                            fV(null)
                          }
                        }
                      }
                    } catch (VV) {
                      PV = !0, tV = null
                    } finally {
                      HV(rV() - pV)
                    }
                    return PV
                  },
                  text: () => PV ? tV : null,
                  remainingRules() {
                    if (PV) return 0;
                    let VV = 0;
                    for (const PV of XV) VV += PV.rules.length - PV.index;
                    return VV
                  }
                }
              }(tV))
            } catch (VV) {}
            if (!PV || !tV) return XX(), null;
            const pV = PV;
            let fV = !1;
            const IV = {
              sheet: tV,
              invalidate() {
                fV = !0
              }
            };
            this.pendingDeferredSheets.add(IV);
            let SV = !1;
            return {
              advance: PV => {
                if (SV) return !0;
                const gV = rV(),
                  jV = iV();
                let ZV = !0;
                try {
                  if (fV) return SV = !0, XX(), !0;
                  if (!pV.advance(PV)) return ZV = !1, !1;
                  SV = !0;
                  const IV = pV.text();
                  if (!VV.isConnected) return !0;
                  let gV = null;
                  try {
                    gV = VV.sheet
                  } catch (VV) {}
                  return gV !== tV ? (XX(), !0) : IV ? (this.emitCssTextMutation(VV, XV, IV), !0) : (XX(), !0)
                } finally {
                  ZV && this.pendingDeferredSheets.delete(IV), zV(cV = rV() - gV, null != (bV = jV) ? bV : WV) || (NV.totalMs += cV, cV > NV.slowestSliceMs && (NV.slowestSliceMs = cV))
                }
                var cV, bV
              },
              remainingRules: () => pV.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(IV)
              }
            }
          }
          onCssomSheetMutation(VV) {
            if (VV && 0 !== this.pendingDeferredSheets.size)
              for (const XV of this.pendingDeferredSheets) XV.sheet === VV && (this.pendingDeferredSheets.delete(XV), XV.invalidate())
          }
          inlineDeferredLinkElement(VV, XV) {
            var PV;
            null === (PV = this.beginDeferredLinkInlining(VV, XV)) || void 0 === PV || PV.advance(1 / 0)
          }
          emitCssTextMutation(VV, XV, PV) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: XV,
                attributes: {
                  _cssText: CX({
                    element: VV,
                    name: "_cssText",
                    value: PV,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(VV) {
            this.trackedLinkElements.has(VV) || (this.trackedLinkElements.add(VV), this.trackStylesheetInLinkElement(VV))
          }
          adoptStyleSheets(VV, XV) {
            if (0 === VV.length) return;
            const PV = {
                id: XV,
                styleIds: []
              },
              tV = [];
            for (const pV of VV) {
              let VV;
              if (this.styleMirror.has(pV)) VV = this.styleMirror.getId(pV);
              else {
                const XV = this.styleMirror.add(pV);
                VV = XV;
                const PV = rV();
                try {
                  xV((() => {
                    try {
                      const VV = pV.rules || pV.cssRules;
                      VV && yV(VV)
                    } catch (VV) {}
                    tV.push({
                      styleId: XV,
                      rules: Array.from(pV.rules || CSSRule, ((VV, XV) => ({
                        rule: bX(VV, pV.href),
                        index: XV
                      })))
                    })
                  }))
                } finally {
                  HV(rV() - PV)
                }
              }
              PV.styleIds.push(VV)
            }
            tV.length > 0 && (PV.styles = tV), this.adoptedStyleSheetCb(PV)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), xX.forEach((VV => VV.abort())), xX.clear()
          }
          trackStylesheetInLinkElement(VV) {}
        },
        rt = class {
          constructor() {
            pX(this, "nodeMap", new WeakMap), pX(this, "active", !1)
          }
          inOtherBuffer(VV, XV) {
            const PV = this.nodeMap.get(VV);
            return PV && Array.from(PV).some((VV => VV !== XV))
          }
          add(VV, XV) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(VV, (this.nodeMap.get(VV) || new Set).add(XV))
          }
          destroy() {}
        },
        Wt = !1;
      try {
        if (2 !== Array.from([1], (VV => 2 * VV))[0]) {
          var dt;
          const VV = document.createElement("iframe");
          document.body.appendChild(VV), Array.from = (null === (dt = VV.contentWindow) || void 0 === dt ? void 0 : dt.Array.from) || Array.from, document.body.removeChild(VV)
        }
      } catch (VV) {
        console.debug("Unable to override Array.from", VV)
      }
      var it = new eX,
        zt = new Set([gV.Mutation, gV.MediaInteraction, gV.StyleSheetRule, gV.CanvasMutation, gV.Font, gV.Log, gV.StyleDeclaration, gV.AdoptedStyleSheet]);

      function ut(VV) {
        const XV = window;
        if ("function" == typeof XV.requestIdleCallback) {
          const PV = XV.requestIdleCallback(VV, {
            timeout: 2e3
          });
          return {
            cancel() {
              var VV;
              return null === (VV = XV.cancelIdleCallback) || void 0 === VV ? void 0 : VV.call(XV, PV)
            }
          }
        }
        const PV = setTimeout(VV, 250);
        return {
          cancel: () => clearTimeout(PV)
        }
      }

      function vt() {
        let VV, XV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          PV = !1,
          pV = !1;
        const {
          emit: fV,
          checkoutEveryNms: IV,
          checkoutEveryNth: jV,
          blockClass: ZV = "rr-block",
          blockSelector: cV = null,
          ignoreClass: bV = "rr-ignore",
          ignoreSelector: kV = null,
          maskTextClass: LV = "rr-mask",
          maskTextSelector: TV = null,
          inlineStylesheet: wV = !0,
          inlineStylesheetBudgetRules: nV,
          maskAllInputs: eV,
          maskInputOptions: sV,
          slimDOMOptions: YV,
          maskInputFn: UV,
          maskTextFn: CV,
          maskAllElementAttributes: lV = !1,
          maskAttributeFn: EV,
          hooks: OV,
          packFn: FV,
          sampling: rV = {},
          dataURLOptions: WV = {},
          canvasResolutionScale: dV,
          canvasMasking: iV,
          mousemoveWait: zV,
          recordDOM: uV = !0,
          recordCanvas: vV = !1,
          recordCrossOriginIframes: DV = !1,
          recordAfter: BV = ("DOMContentLoaded" === XV.recordAfter ? XV.recordAfter : "load"),
          userTriggeredOnInput: QV = !1,
          collectFonts: oV = !1,
          inlineImages: hV = !1,
          plugins: qV,
          keepIframeSrcFn: GV = () => !1,
          ignoreCSSAttributes: JV = new Set([]),
          attributeFilter: NV,
          errorHandler: AV
        } = XV;
        ! function(VV) {
          WP = VV
        }(AV);
        const yV = tV({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, WV),
          xV = !DV || window.parent === window;
        let HV = !1;
        if (!xV) try {
          window.parent.document && (HV = !1)
        } catch (XV) {
          HV = !0
        }
        if (xV && !fV) throw new Error("emit function is required");
        if (!xV && !HV) return () => {};
        void 0 !== zV && void 0 === rV.mousemove && (rV.mousemove = zV), it.reset();
        const mV = !0 === eV ? {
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
          } : void 0 !== sV ? sV : {
            password: !0
          },
          XX = tP(void 0 !== YV && YV);
        let tX;
        ! function() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in VV && !VV.NodeList.prototype.forEach && (VV.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in VV && !VV.DOMTokenList.prototype.forEach && (VV.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let pX = 0;
        const fX = new Map;
        let IX, SX;
        const gX = VV => {
          for (const XV of qV || []) XV.eventProcessor && (VV = XV.eventProcessor(VV));
          return FV && !HV && (VV = FV(VV)), VV
        };
        lt = (VV, XV) => {
          var PV;
          const tV = VV;
          if (tV.timestamp = kP(), !(null === (PV = BP[0]) || void 0 === PV ? void 0 : PV.isFrozen()) || tV.type === SV.FullSnapshot || tV.type === SV.IncrementalSnapshot && zt.has(tV.data.source) || BP.forEach((VV => VV.unfreeze())), xV) null == fV || fV(gX(tV), XV);
          else if (HV) {
            const VV = {
              type: "rrweb",
              event: gX(tV),
              origin: window.location.origin,
              isCheckout: XV
            };
            window.parent.postMessage(VV, "*")
          }
          if (tV.type === SV.FullSnapshot) tX = tV, pX = 0;
          else if (tV.type === SV.IncrementalSnapshot) {
            if (tV.data.source === gV.Mutation && tV.data.isAttachIframe) return;
            pX++, (jV && pX >= jV || IV && tV.timestamp - tX.timestamp > IV) && Et(!0)
          }
        };
        const jX = VV => {
            if (VV.removes && VV.removes.length > 0) {
              const XV = VV.adds.length > 0 ? new Set(VV.adds.map((VV => VV.node.id))) : null,
                PV = new Set;
              if (VV.adds.length > 0)
                for (const tV of VV.adds) {
                  const VV = it.xpV(tV.node.id);
                  VV && "IFRAME" === VV.nodeName && PV.add(VV)
                }
              VV.removes.forEach((VV => {
                let {
                  id: tV
                } = VV;
                if (XV && XV.has(tV)) return;
                const pV = kX.getIframeElementById(tV);
                pV && PV.has(pV) ? kX.forgetIframeId(tV) : (null == IX || IX(tV), kX.removeIframeById(tV))
              })), null == SX || SX(), kX.cleanupDetachedIframes()
            }
            lt({
              type: SV.IncrementalSnapshot,
              data: tV({
                source: gV.Mutation
              }, VV)
            })
          },
          ZX = VV => lt({
            type: SV.IncrementalSnapshot,
            data: tV({
              source: gV.Scroll
            }, VV)
          }),
          cX = VV => lt({
            type: SV.IncrementalSnapshot,
            data: tV({
              source: gV.CanvasMutation
            }, VV)
          }),
          bX = new Kt({
            mutationCb: jX,
            adoptedStyleSheetCb: VV => lt({
              type: SV.IncrementalSnapshot,
              data: tV({
                source: gV.AdoptedStyleSheet
              }, VV)
            }),
            maskAllElementAttributes: lV,
            maskAttributeFn: EV
          }),
          kX = new Vt({
            mirror: it,
            mutationCb: jX,
            stylesheetManager: bX,
            recordCrossOriginIframes: DV,
            wrappedEmit: lt
          });
        for (const tV of qV || []) tV.getMirror && tV.getMirror({
          nodeMirror: it,
          crossOriginIframeMirror: kX.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: kX.crossOriginIframeStyleMirror
        });
        const LX = new rt,
          TX = null == iV ? void 0 : iV.configured;
        Ot = new Ft({
          recordCanvas: vV,
          mutationCb: cX,
          win: window,
          blockClass: ZV,
          blockSelector: cV,
          mirror: it,
          sampling: rV.canvas,
          dataURLOptions: yV,
          resolutionScale: dV,
          canvasMasking: iV
        });
        const wX = new Xt({
          mutationCb: jX,
          scrollCb: ZX,
          bypassOptions: {
            blockClass: ZV,
            blockSelector: cV,
            maskTextClass: LV,
            maskTextSelector: TV,
            inlineStylesheet: wV,
            maskInputOptions: mV,
            dataURLOptions: yV,
            maskTextFn: CV,
            maskInputFn: UV,
            maskAllElementAttributes: lV,
            maskAttributeFn: EV,
            recordCanvas: vV,
            canvasMaskingConfigured: TX,
            inlineImages: hV,
            sampling: rV,
            slimDOMOptions: XX,
            iframeManager: kX,
            stylesheetManager: bX,
            canvasManager: Ot,
            keepIframeSrcFn: GV,
            processedNodeManager: LX,
            attributeFilter: NV
          },
          mirror: it
        });
        Et = function() {
          let XV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (uV) {
            RV(nV);
            try {
              if (lt({
                  type: SV.Meta,
                  data: {
                    href: window.location.href,
                    width: wP(),
                    height: TP()
                  }
                }, XV), PV) return;
              null == VV || VV.cancel(), VV = void 0, bX.reset(), wX.init(), BP.forEach((VV => VV.lock()));
              let tV = null,
                pV = [];
              try {
                tV = function(VV, XV) {
                  const {
                    mirror: PV = new eX,
                    blockClass: tV = "rr-block",
                    blockSelector: pV = null,
                    maskTextClass: fV = "rr-mask",
                    maskTextSelector: IV = null,
                    inlineStylesheet: SV = !0,
                    inlineImages: gV = !1,
                    recordCanvas: jV = !1,
                    canvasMaskingConfigured: ZV,
                    maskAllInputs: cV = !1,
                    maskTextFn: bV,
                    maskInputFn: kV,
                    maskAllElementAttributes: LV = !1,
                    maskAttributeFn: TV,
                    slimDOM: wV = !1,
                    dataURLOptions: nV,
                    preserveWhiteSpace: eV,
                    onSerialize: sV,
                    onIframeLoad: YV,
                    iframeLoadTimeout: UV,
                    onIframeListenerRegistered: CV,
                    onStylesheetLoad: lV,
                    stylesheetLoadTimeout: EV,
                    keepIframeSrcFn: OV = () => !1,
                    maxDepth: FV,
                    inlineStylesheetBudgetRules: KV
                  } = XV || {}, rV = !0 === cV ? {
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
                  } : !1 === cV ? {
                    password: !0
                  } : cV, WV = tP(wV);
                  RV(KV);
                  try {
                    return PP(VV, {
                      doc: VV,
                      mirror: PV,
                      blockClass: tV,
                      blockSelector: pV,
                      maskTextClass: fV,
                      maskTextSelector: IV,
                      skipChild: !1,
                      inlineStylesheet: SV,
                      maskInputOptions: rV,
                      maskTextFn: bV,
                      maskInputFn: kV,
                      maskAllElementAttributes: LV,
                      maskAttributeFn: TV,
                      slimDOMOptions: WV,
                      dataURLOptions: nV,
                      inlineImages: gV,
                      recordCanvas: jV,
                      canvasMaskingConfigured: ZV,
                      preserveWhiteSpace: eV,
                      onSerialize: sV,
                      onIframeLoad: YV,
                      iframeLoadTimeout: UV,
                      onIframeListenerRegistered: CV,
                      onStylesheetLoad: lV,
                      stylesheetLoadTimeout: EV,
                      keepIframeSrcFn: OV,
                      newlyAddedElement: !1,
                      maxDepth: FV
                    })
                  } finally {
                    MV()
                  }
                }(document, {
                  mirror: it,
                  blockClass: ZV,
                  blockSelector: cV,
                  maskTextClass: LV,
                  maskTextSelector: TV,
                  inlineStylesheet: wV,
                  maskAllInputs: mV,
                  inlineStylesheetBudgetRules: nV,
                  maskTextFn: CV,
                  maskInputFn: UV,
                  maskAllElementAttributes: lV,
                  maskAttributeFn: EV,
                  slimDOM: XX,
                  dataURLOptions: yV,
                  recordCanvas: vV,
                  canvasMaskingConfigured: TX,
                  inlineImages: hV,
                  onSerialize(VV) {
                    CP(VV, it) && kX.addIframe(VV), lP(VV, it) && bX.trackLinkElement(VV), EP(VV) && wX.addShadowRoot(KV.shadowRoot(VV), document)
                  },
                  onIframeLoad(VV, XV) {
                    kX.attachIframe(VV, XV), wX.observeAttachShadow(VV)
                  },
                  onIframeListenerRegistered(VV, XV) {
                    kX.registerLoadListenerDisposer(VV, XV)
                  },
                  onStylesheetLoad(VV, XV) {
                    bX.attachLinkElement(VV, XV)
                  },
                  keepIframeSrcFn: GV
                })
              } finally {
                pV = VX()
              }
              if (PV) return;
              if (!tV) return console.warn("Failed to snapshot the document");
              if (lt({
                  type: SV.FullSnapshot,
                  data: {
                    node: tV,
                    initialOffset: LP(window)
                  }
                }, XV), PV) return;
              if (BP.forEach((VV => VV.unlock())), Ot.onFullSnapshot(), pV.length) {
                const XV = function(VV, XV, PV) {
                  let tV = !1,
                    pV = null,
                    fV = 0,
                    IV = null;
                  const SV = () => null !== IV || VV.length > fV,
                    gV = () => {
                      const PV = VV[fV];
                      VV[fV] = null, fV += 1, PV && SP((() => {
                        IV = XV.beginDeferredLinkInlining(PV, it.getId(PV))
                      }))
                    },
                    jV = () => {
                      if (!IV) return;
                      const VV = IV;
                      let XV = !0;
                      SP((() => {
                        XV = VV.advance(200)
                      })), XV && (IV = null)
                    },
                    ZV = VV => {
                      if (pV = null, tV) return;
                      let XV = 0;
                      do {
                        try {
                          IV || gV(), jV()
                        } catch (VV) {
                          null == IV || IV.discard(), IV = null, PX(1)
                        }
                        XV += 1
                      } while (!tV && SV() && (VV ? !VV.didTimeout && VV.timeRemaining() > 5 : 10 > XV));
                      tV || (SV() ? pV = ut(ZV) : PV())
                    };
                  return pV = ut(ZV), {
                    cancel() {
                      tV = !0, null == IV || IV.discard(), IV = null, null == pV || pV.cancel(), pV = null
                    },
                    flush() {
                      if (tV) return;
                      tV = !0, null == pV || pV.cancel(), pV = null;
                      let XV = 0,
                        ZV = 0;
                      for (; SV() && 50 > XV;) {
                        IV || gV();
                        const PV = IV;
                        if (PV)
                          if (Math.floor(PV.remainingRules() / 200) + 1 > 50 - XV) PV.discard(), IV = null, ZV += 1;
                          else {
                            try {
                              jV()
                            } catch (VV) {
                              null == IV || IV.discard(), IV = null, ZV += 1
                            }
                            XV += 1
                          }
                      }
                      if (SV() || ZV > 0) {
                        let XV = ZV + (null !== IV ? 1 : 0);
                        for (let PV = fV; VV.length > PV; PV++) null !== VV[PV] && (XV += 1);
                        PX(XV), null == IV || IV.discard(), IV = null
                      }
                      PV()
                    }
                  }
                }(pV, bX, (() => {
                  VV === XV && (VV = void 0)
                }));
                VV = XV
              }
              DV && kX.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && bX.adoptStyleSheets(document.adoptedStyleSheets, it.getId(document))
            } finally {
              MV()
            }
          }
        };
        try {
          const XV = [];
          XV.push(fP("pagehide", (() => {
            try {
              null == VV || VV.flush()
            } catch (XV) {}
            VV = void 0
          }), window));
          for (const VV of ["visibilitychange", "freeze", "resume"]) XV.push(fP(VV, aV, document));
          IX = VV => {
            const PV = fX.get(VV);
            PV && (PV.forEach((VV => {
              SP(VV);
              const PV = XV.indexOf(VV); - 1 !== PV && XV.splice(PV, 1)
            })), fX.delete(VV))
          }, SX = () => {
            for (const [XV] of fX) {
              const PV = it.xpV(XV);
              if (PV) try {
                PV.contentDocument && PV.contentDocument.defaultView || null == IX || IX(XV)
              } catch (VV) {
                null == IX || IX(XV)
              } else null == IX || IX(XV)
            }
          };
          const fV = VV => {
            var XV;
            return DP(yP)({
              mutationCb: jX,
              mousemoveCb: (VV, XV) => lt({
                type: SV.IncrementalSnapshot,
                data: {
                  source: XV,
                  positions: VV
                }
              }),
              mouseInteractionCb: VV => lt({
                type: SV.IncrementalSnapshot,
                data: tV({
                  source: gV.MouseInteraction
                }, VV)
              }),
              scrollCb: ZX,
              viewportResizeCb: VV => lt({
                type: SV.IncrementalSnapshot,
                data: tV({
                  source: gV.ViewportResize
                }, VV)
              }),
              inputCb: VV => lt({
                type: SV.IncrementalSnapshot,
                data: tV({
                  source: gV.Input
                }, VV)
              }),
              mediaInteractionCb: VV => lt({
                type: SV.IncrementalSnapshot,
                data: tV({
                  source: gV.MediaInteraction
                }, VV)
              }),
              styleSheetRuleCb: VV => lt({
                type: SV.IncrementalSnapshot,
                data: tV({
                  source: gV.StyleSheetRule
                }, VV)
              }),
              styleDeclarationCb: VV => lt({
                type: SV.IncrementalSnapshot,
                data: tV({
                  source: gV.StyleDeclaration
                }, VV)
              }),
              canvasMutationCb: cX,
              fontCb: VV => lt({
                type: SV.IncrementalSnapshot,
                data: tV({
                  source: gV.Font
                }, VV)
              }),
              selectionCb(VV) {
                lt({
                  type: SV.IncrementalSnapshot,
                  data: tV({
                    source: gV.Selection
                  }, VV)
                })
              },
              customElementCb(VV) {
                lt({
                  type: SV.IncrementalSnapshot,
                  data: tV({
                    source: gV.CustomElement
                  }, VV)
                })
              },
              blockClass: ZV,
              ignoreClass: bV,
              ignoreSelector: kV,
              maskTextClass: LV,
              maskTextSelector: TV,
              maskInputOptions: mV,
              inlineStylesheet: wV,
              sampling: rV,
              recordDOM: uV,
              recordCanvas: vV,
              canvasMaskingConfigured: TX,
              inlineImages: hV,
              userTriggeredOnInput: QV,
              collectFonts: oV,
              doc: VV,
              maskInputFn: UV,
              maskTextFn: CV,
              maskAllElementAttributes: lV,
              maskAttributeFn: EV,
              keepIframeSrcFn: GV,
              blockSelector: cV,
              slimDOMOptions: XX,
              dataURLOptions: yV,
              mirror: it,
              iframeManager: kX,
              stylesheetManager: bX,
              shadowDomManager: wX,
              processedNodeManager: LX,
              canvasManager: Ot,
              ignoreCSSAttributes: JV,
              attributeFilter: NV,
              plugins: (null == qV || null === (XV = qV.filter((VV => VV.observer))) || void 0 === XV ? void 0 : XV.map((VV => ({
                name: VV.name,
                observer: VV.observer,
                options: VV.options,
                callback: XV => lt({
                  type: SV.Plugin,
                  data: {
                    plugin: VV.name,
                    payload: XV
                  }
                })
              })))) || []
            }, OV)
          };
          kX.addLoadListener((VV => {
            try {
              const PV = it.getId(VV),
                tV = fV(VV.contentDocument);
              if ("function" == typeof tV && (XV.push(tV), -1 !== PV)) {
                let VV = fX.get(PV);
                VV || (VV = new Set, fX.set(PV, VV)), VV.add(tV)
              }
            } catch (XV) {
              console.warn(XV)
            }
          })), kX.addPageHideListener((VV => {
            const XV = it.getId(VV);
            null == IX || IX(XV), qP(VV)
          }));
          let IV = -1;
          const jV = VV => lt({
              type: SV.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: VV
              }
            }),
            nV = () => {
              var VV, XV, PV, tV;
              const pV = document,
                fV = null !== (VV = null !== (XV = null !== (PV = null !== (tV = pV.fullscreenElement) && void 0 !== tV ? tV : pV.webkitFullscreenElement) && void 0 !== PV ? PV : pV.mozFullScreenElement) && void 0 !== XV ? XV : pV.msFullscreenElement) && void 0 !== VV ? VV : null,
                SV = fV ? it.getId(fV) : -1;
              SV !== IV && (-1 !== IV && jV({
                id: IV,
                enter: !1
              }), IV = SV, -1 !== SV && jV({
                id: SV,
                enter: !0
              }))
            },
            eV = () => {
              if (PV || pV) return;
              if (pV = !0, Et(), PV) return;
              const VV = fV(document);
              PV ? "function" == typeof VV && gP([VV]) : ("function" == typeof VV && XV.push(VV), XV.push(fP("fullscreenchange", nV)), XV.push(fP("webkitfullscreenchange", nV)), XV.push(fP("mozfullscreenchange", nV)), XV.push(fP("MSFullscreenChange", nV)), Wt = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? eV() : (XV.push(fP("DOMContentLoaded", (() => {
            lt({
              type: SV.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === BV && setTimeout(eV, 0)
          }))), XV.push(fP("load", (() => {
            lt({
              type: SV.Load,
              data: {}
            }), "load" === BV && eV()
          }), window))), () => {
            PV = !0;
            try {
              null == VV || VV.flush()
            } catch (XV) {}
            VV = void 0, gP(XV), LX.destroy(), kX.removeLoadListener(), kX.destroy(), fX.clear(), wX.reset(), it.reset(), Wt = !1, WP = void 0
          }
        } catch (XV) {
          console.warn(XV)
        }
      }
      vt.addCustomEvent = (VV, XV) => {
        if (!Wt) throw new Error("please add custom event after start recording");
        lt({
          type: SV.Custom,
          data: {
            tag: VV,
            payload: XV
          }
        })
      }, vt.freezePage = () => {
        BP.forEach((VV => VV.freeze()))
      }, vt.takeFullSnapshot = VV => {
        if (!Wt) throw new Error("please take full snapshot after start recording");
        Et(VV)
      }, vt.isRecording = () => Wt, vt.mirror = it, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Dt = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Dt.source}`, "i"), new RegExp(Dt.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Bt = Object.create(null);

      function Qt(VV) {
        return Qt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
          return typeof VV
        } : function(VV) {
          return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
        }, Qt(VV)
      }

      function ot(VV, XV, PV) {
        return (XV = function(VV) {
          var XV = function(VV) {
            if ("object" != Qt(VV) || !VV) return VV;
            var XV = VV[Symbol.toPrimitive];
            if (void 0 !== XV) {
              var PV = XV.call(VV, "string");
              if ("object" != Qt(PV)) return PV;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(VV)
          }(VV);
          return "symbol" == Qt(XV) ? XV : XV + ""
        }(XV)) in VV ? Object.defineProperty(VV, XV, {
          value: PV,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : VV[XV] = PV, VV
      }
      Bt.Node = Object.create(null), Bt.ShadowRoot = Object.create(null), Bt.MutationObserver = Object.create(null), Bt.Element = Object.create(null);
      var ht = class {
          constructor(VV) {
            ot(this, "fileName", void 0), ot(this, "functionName", void 0), ot(this, "lineNumber", void 0), ot(this, "columnNumber", void 0), this.fileName = VV.fileName || "", this.functionName = VV.functionName || "", this.lineNumber = VV.lineNumber, this.columnNumber = VV.columnNumber
          }
          toString() {
            const VV = this.lineNumber || "",
              XV = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${VV}:${XV})` : `${this.fileName}:${VV}:${XV}`
          }
        },
        qt = /(^|@)\S+:\d+/,
        Gt = /^\s*at .*(\S+:\d+|\(native\))/m,
        Jt = /^(eval@)?(\[native code])?$/,
        Nt = {
          parse(VV) {
            return VV ? void 0 !== VV.stacktrace || void 0 !== VV["opera#sourceloc"] ? this.parseOpera(VV) : VV.stack && VV.stack.match(Gt) ? this.parseV8OrIE(VV) : VV.stack ? this.parseFFOrSafari(VV) : [] : []
          },
          extractLocation(VV) {
            if (-1 === VV.indexOf(":")) return [VV];
            const XV = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(VV.replace(/[()]/g, ""));
            if (!XV) throw new Error(`Cannot parse given url: ${VV}`);
            return [XV[1], XV[2] || void 0, XV[3] || void 0]
          },
          parseV8OrIE(VV) {
            return VV.stack.split("\n").filter((function(VV) {
              return !!VV.match(Gt)
            }), this).map((function(VV) {
              VV.indexOf("(eval ") > -1 && (VV = VV.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let XV = VV.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const PV = XV.match(/ (\((.+):(\d+):(\d+)\)$)/);
              XV = PV ? XV.replace(PV[0], "") : XV;
              const tV = XV.split(/\s+/).slice(1),
                pV = this.extractLocation(PV ? PV[1] : tV.pop());
              return new ht({
                functionName: tV.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(pV[0]) > -1 ? void 0 : pV[0],
                lineNumber: pV[1],
                columnNumber: pV[2]
              })
            }), this)
          },
          parseFFOrSafari(VV) {
            return VV.stack.split("\n").filter((function(VV) {
              return !VV.match(Jt)
            }), this).map((function(VV) {
              if (VV.indexOf(" > eval") > -1 && (VV = VV.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === VV.indexOf("@") && -1 === VV.indexOf(":")) return new ht({
                functionName: VV
              });
              {
                const XV = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  PV = VV.match(XV),
                  tV = PV && PV[1] ? PV[1] : void 0,
                  pV = this.extractLocation(VV.replace(XV, ""));
                return new ht({
                  functionName: tV,
                  fileName: pV[0],
                  lineNumber: pV[1],
                  columnNumber: pV[2]
                })
              }
            }), this)
          },
          parseOpera(VV) {
            return !VV.stacktrace || VV.message.indexOf("\n") > -1 && VV.message.split("\n").length > VV.stacktrace.split("\n").length ? this.parseOpera9(VV) : VV.stack ? this.parseOpera11(VV) : this.parseOpera10(VV)
          },
          parseOpera9(VV) {
            const XV = /Line (\d+).*script (?:in )?(\S+)/i,
              PV = VV.message.split("\n"),
              tV = [];
            for (let pV = 2, fV = PV.length; fV > pV; pV += 2) {
              const VV = XV.exec(PV[pV]);
              VV && tV.push(new ht({
                fileName: VV[2],
                lineNumber: parseFloat(VV[1])
              }))
            }
            return tV
          },
          parseOpera10(VV) {
            const XV = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              PV = VV.stacktrace.split("\n"),
              tV = [];
            for (let pV = 0, fV = PV.length; fV > pV; pV += 2) {
              const VV = XV.exec(PV[pV]);
              VV && tV.push(new ht({
                functionName: VV[3] || void 0,
                fileName: VV[2],
                lineNumber: parseFloat(VV[1])
              }))
            }
            return tV
          },
          parseOpera11(VV) {
            return VV.stack.split("\n").filter((function(VV) {
              return !!VV.match(qt) && !VV.match(/^Error created at/)
            }), this).map((function(VV) {
              const XV = VV.split("@"),
                PV = this.extractLocation(XV.pop());
              return new ht({
                functionName: (XV.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: PV[0],
                lineNumber: PV[1],
                columnNumber: PV[2]
              })
            }), this)
          }
        };

      function Rt(VV) {
        if (!VV || !VV.outerHTML) return "";
        let XV = "";
        for (; VV.parentElement;) {
          let PV = VV.localName;
          if (!PV) break;
          PV = PV.toLowerCase();
          const tV = VV.parentElement,
            pV = [];
          if (tV.children && tV.children.length > 0)
            for (let VV = 0; tV.children.length > VV; VV++) {
              const XV = tV.children[VV];
              XV.localName && XV.localName.toLowerCase && XV.localName.toLowerCase() === PV && pV.push(XV)
            }
          pV.length > 1 && (PV += `:eq(${pV.indexOf(VV)})`), XV = PV + (XV ? ">" + XV : ""), VV = tV
        }
        return XV
      }

      function Mt(VV) {
        return Array.isArray(VV)
      }

      function At(VV) {
        return "object" == typeof VV && null !== VV && !Mt(VV)
      }

      function yt(VV, XV) {
        if (0 === XV) return !0;
        const PV = Object.keys(VV);
        for (const tV of PV)
          if (At(VV[tV]) && yt(VV[tV], XV - 1)) return !0;
        return !1
      }

      function xt(VV, XV) {
        const PV = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(PV, XV);
        const tV = [],
          pV = [];
        return JSON.stringify(VV, (function(VV, XV) {
          if (tV.length > 0) {
            const PV = tV.indexOf(this);
            ~PV ? tV.splice(PV + 1) : tV.push(this), ~PV ? pV.splice(PV, 1 / 0, VV) : pV.push(VV), ~tV.indexOf(XV) && (XV = tV[0] === XV ? "[Circular ~]" : "[Circular ~." + pV.slice(0, tV.indexOf(XV)).join(".") + "]")
          } else tV.push(XV);
          if (null === XV) return XV;
          if (void 0 === XV) return "undefined";
          if (At(fV = XV) && Object.keys(fV).length > PV.numOfKeysLimit || "function" == typeof fV || At(fV) && yt(fV, PV.depthOfLimit)) return function(VV) {
            let XV = VV.toString();
            return PV.stringLengthLimit && XV.length > PV.stringLengthLimit && (XV = `${XV.slice(0,PV.stringLengthLimit)}...`), XV
          }(XV);
          var fV;
          if ("bigint" == typeof XV) return XV.toString() + "n";
          if (XV instanceof Event) {
            const VV = {};
            for (const PV in XV) {
              const tV = XV[PV];
              VV[PV] = Mt(tV) ? Rt(tV.length ? tV[0] : null) : tV
            }
            return VV
          }
          return XV instanceof Node ? XV instanceof HTMLElement ? XV ? XV.outerHTML : "" : XV.nodeName : XV instanceof Error ? XV.stack ? XV.stack + "\nEnd of stack for Error object" : XV.name + ": " + XV.message : XV
        }))
      }
      var Ht = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function mt(VV, XV, PV) {
        const tV = PV ? Object.assign({}, Ht, PV) : Ht,
          pV = tV.logger;
        if (!pV) return () => {};
        let fV;
        fV = "string" == typeof pV ? XV[pV] : pV;
        let IV = 0,
          SV = !1,
          gV = !0;
        const jV = [];
        if (tV.level.includes("error")) {
          const PV = XV => {
            const PV = XV.message;
            VV({
              level: "error",
              trace: Nt.parse(XV.error).map((VV => VV.toString())),
              payload: [xt(PV, tV.stringifyOptions)]
            })
          };
          XV.addEventListener("error", PV), jV.push((() => {
            XV.removeEventListener("error", PV)
          }));
          const pV = XV => {
            let PV, pV;
            XV.reason instanceof Error ? (PV = XV.reason, pV = [xt(`Uncaught (in promise) ${PV.name}: ${PV.message}`, tV.stringifyOptions)]) : (PV = new Error, pV = [xt("Uncaught (in promise)", tV.stringifyOptions), xt(XV.reason, tV.stringifyOptions)]), VV({
              level: "error",
              trace: Nt.parse(PV).map((VV => VV.toString())),
              payload: pV
            })
          };
          XV.addEventListener("unhandledrejection", pV), jV.push((() => {
            XV.removeEventListener("unhandledrejection", pV)
          }))
        }
        for (const cV of tV.level) jV.push(ZV(fV, cV));
        return () => {
          gV = !1, jV.forEach((VV => VV()))
        };

        function ZV(XV, PV) {
          return XV[PV] ? function(pV, fV) {
            try {
              if (!(fV in pV)) return () => {};
              const jV = pV[fV],
                ZV = {
                  next: jV
                },
                cV = (pV => function() {
                  for (var fV = arguments.length, jV = new Array(fV), ZV = 0; ZV < fV; ZV++) jV[ZV] = arguments[ZV];
                  if (pV.apply(XV, jV), gV && !("assert" === PV && jV[0] || SV)) {
                    SV = !0;
                    try {
                      const XV = Nt.parse(new Error).map((VV => VV.toString())).splice(1),
                        pV = ("assert" === PV ? jV.slice(1) : jV).map((VV => xt(VV, tV.stringifyOptions)));
                      IV++, tV.lengthThreshold > IV ? VV({
                        level: PV,
                        trace: XV,
                        payload: pV
                      }) : IV === tV.lengthThreshold && VV({
                        level: "warn",
                        trace: [],
                        payload: [xt("The number of log records reached the threshold.")]
                      })
                    } catch (VV) {
                      pV.apply(XV, ["rrweb logger error:", VV, ...jV])
                    } finally {
                      SV = !1
                    }
                  }
                })((function() {
                  for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
                  return ZV.next.apply(this, XV)
                }));
              return "function" == typeof cV && (cV.prototype = cV.prototype || {}, Object.defineProperties(cV, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: jV
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: ZV
                }
              })), pV[fV] = cV, () => {
                if (pV[fV] === cV) return void(pV[fV] = ZV.next);
                const VV = VV => {
                  var XV;
                  return "function" == typeof VV ? null !== (XV = VV.__rrweb_layer__) && void 0 !== XV ? XV : VV.__posthog_layer__ : void 0
                };
                let XV = pV[fV],
                  PV = VV(XV);
                for (; PV;) {
                  if (PV.next === cV) return void(PV.next = ZV.next);
                  XV = PV.next, PV = VV(XV)
                }
              }
            } catch (VV) {
              return () => {}
            }
          }(XV, PV) : () => {}
        }
      }
      const Vp = "u" > typeof window ? window : void 0,
        Xp = "u" > typeof globalThis ? globalThis : Vp,
        Pp = null == Xp ? void 0 : Xp.document,
        tp = null == Xp ? void 0 : Xp.location;
      null != Xp && Xp.XMLHttpRequest && new Xp.XMLHttpRequest;
      const pp = "undefined" != typeof globalThis ? globalThis : Vp;
      pp && "undefined" == typeof self && (pp.self = pp), pp && "undefined" == typeof File && (pp.File = function() {});
      const fp = null != Vp ? Vp : {},
        Ip = Object.prototype,
        Sp = Ip.hasOwnProperty,
        gp = Ip.toString,
        jp = Array.isArray || function(VV) {
          return "[object Array]" === gp.call(VV)
        },
        Zp = VV => "function" == typeof VV,
        cp = VV => VV === Object(VV) && !jp(VV),
        bp = VV => void 0 === VV,
        kp = VV => "[object String]" == gp.call(VV),
        Lp = VV => null === VV,
        Tp = VV => bp(VV) || Lp(VV),
        wp = VV => "[object Number]" == gp.call(VV) && VV == VV,
        np = VV => "[object Boolean]" === gp.call(VV),
        ep = VV => VV instanceof FormData;

      function sp(VV, XV, PV, tV, pV) {
        return XV > PV && (tV.warn("min cannot be greater than max."), XV = PV), wp(VV) ? VV > PV ? (tV.warn(" cannot be  greater than max: " + PV + ". Using max value instead."), PV) : XV > VV ? (tV.warn(" cannot be less than min: " + XV + ". Using min value instead."), XV) : VV : (tV.warn(" must be a number. using max or fallback. max: " + PV + ", fallback: " + pV), sp(null != pV ? pV : PV, XV, PV, tV))
      }
      var Yp = class {
        constructor(VV) {
          this.C = {}, this.I = VV.I, this.R = sp(VV.bucketSize, 0, 100, VV.A), this.$ = sp(VV.refillRate, 0, this.R, VV.A), this.O = sp(VV.refillInterval, 0, 864e5, VV.A)
        }
        F(VV, XV) {
          const PV = Math.floor((XV - VV.lastAccess) / this.O);
          PV > 0 && (VV.tokens = Math.min(VV.tokens + PV * this.$, this.R), VV.lastAccess = VV.lastAccess + PV * this.O)
        }
        consumeRateLimit(VV) {
          var XV;
          const PV = Date.now(),
            tV = String(VV);
          let pV = this.C[tV];
          return pV ? this.F(pV, PV) : (pV = {
            tokens: this.R,
            lastAccess: PV
          }, this.C[tV] = pV), 0 === pV.tokens || (pV.tokens--, 0 === pV.tokens && (null === (XV = this.I) || void 0 === XV || XV.call(this, VV)), 0 === pV.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function Up(VV) {
        return VV ? VV.split("#")[0] : VV
      }
      const Cp = "NativeGzipValidationError";
      let lp;
      const Ep = VV => {
          throw function(VV, XV) {
            const PV = new Error(XV);
            try {
              Object.defineProperty(PV, "name", {
                value: VV,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (VV) {}
            return PV
          }(Cp, `Native gzip produced invalid output: ${VV}`)
        },
        Op = (Fp = fV((function*(VV, XV) {
          18 > VV.size && Ep("too-short");
          const PV = new Uint8Array(yield VV.slice(0, 10).arrayBuffer());
          var tV;
          (2 > (tV = PV).length || 31 !== tV[0] || 139 !== tV[1] || 8 !== PV[2]) && Ep("invalid-header");
          const pV = new DataView(yield VV.slice(VV.size - 8).arrayBuffer());
          pV.getUint32(0, !0) !== (VV => {
            const XV = (() => {
              if (lp) return lp;
              lp = [];
              for (let VV = 0; 256 > VV; VV++) {
                let XV = VV;
                for (let VV = 0; 8 > VV; VV++) XV = 1 & XV ? 3988292384 ^ XV >>> 1 : XV >>> 1;
                lp[VV] = XV >>> 0
              }
              return lp
            })();
            let PV = 4294967295;
            for (let tV = 0; VV.length > tV; tV++) PV = XV[255 & (PV ^ VV[tV])] ^ PV >>> 8;
            return (4294967295 ^ PV) >>> 0
          })(XV) && Ep("invalid-crc");
          const fV = XV.length >>> 0;
          pV.getUint32(4, !0) !== fV && Ep("invalid-size")
        })), function(VV, XV) {
          return Fp.apply(this, arguments)
        });
      var Fp;

      function Kp() {
        return Kp = fV((function*(VV) {
          let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            PV = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const XV = (new TextEncoder).encode(VV),
              PV = new globalThis.CompressionStream("gzip"),
              pV = PV.writable.getWriter(),
              IV = pV.write(XV).then((() => pV.close())).catch((tV = fV((function*(VV) {
                try {
                  yield pV.abort(VV)
                } catch (VV) {}
                throw VV
              })), function(VV) {
                return tV.apply(this, arguments)
              })),
              SV = new Response(PV.readable).blob(),
              [gV] = yield Promise.all([SV, IV]);
            return yield Op(gV, XV), gV
          } catch (VV) {
            if (null == PV ? void 0 : PV.rethrow) throw VV;
            return XV && console.error("Failed to gzip compress data", VV), null
          }
          var tV
        })), Kp.apply(this, arguments)
      }
      const rp = "0.9.4",
        Wp = {
          DEBUG: !1,
          LIB_VERSION: rp,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: rp
        },
        dp = function(VV) {
          let {
            debugEnabled: XV
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const PV = {
            N(PV) {
              let tV;
              try {
                tV = typeof window > "u" ? void 0 : window
              } catch (VV) {
                return
              }
              for (var pV = arguments.length, fV = new Array(pV > 1 ? pV - 1 : 0), IV = 1; IV < pV; IV++) fV[IV - 1] = arguments[IV];
              tV && (Wp.DEBUG || tV.POSTHOG_DEBUG || XV) && !bp(tV.console) && tV.console && ("__rrweb_original__" in tV.console[PV] ? tV.console[PV].__rrweb_original__ : tV.console[PV])(VV, ...fV)
            },
            debug() {
              for (var VV = arguments.length, XV = new Array(VV), tV = 0; tV < VV; tV++) XV[tV] = arguments[tV];
              PV.N("debug", ...XV)
            },
            info() {
              for (var VV = arguments.length, XV = new Array(VV), tV = 0; tV < VV; tV++) XV[tV] = arguments[tV];
              PV.N("log", ...XV)
            },
            warn() {
              for (var VV = arguments.length, XV = new Array(VV), tV = 0; tV < VV; tV++) XV[tV] = arguments[tV];
              PV.N("warn", ...XV)
            },
            error() {
              for (var VV = arguments.length, XV = new Array(VV), tV = 0; tV < VV; tV++) XV[tV] = arguments[tV];
              PV.N("error", ...XV)
            },
            critical() {
              for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
              console.error(VV, ...PV)
            },
            uninitializedWarning(VV) {
              PV.error(`You must initialize PostHog before calling ${VV}`)
            },
            createLogger: (XV, PV) => dp(`${VV} ${XV}`, PV)
          };
          return PV
        },
        ap = dp("[PostHog.js]"),
        ip = ap.createLogger;

      function zp(VV, XV) {
        if (!Tp(VV))
          if (jp(VV)) VV.forEach(XV);
          else if (ep(VV)) VV.forEach(((VV, PV) => XV(VV, PV)));
        else
          for (const PV in VV) Sp.call(VV, PV) && XV(VV[PV], PV)
      }

      function vp(VV, XV, PV, tV) {
        const {
          capture: pV = !1,
          passive: fV = !0
        } = null != tV ? tV : {};
        null == VV || VV.addEventListener(XV, PV, {
          capture: pV,
          passive: fV
        })
      }
      const Dp = ["localhost", "127.0.0.1"],
        Bp = VV => {
          const XV = null == Pp ? void 0 : Pp.createElement("a");
          return bp(XV) ? null : (XV.href = VV, XV)
        },
        Qp = () => {},
        op = VV => {
          var XV;
          if (Zp(VV)) return null !== (XV = VV.__posthog_layer__) && void 0 !== XV ? XV : VV.__rrweb_layer__
        };

      function hp(VV, XV, PV) {
        try {
          if (!(XV in VV)) return Qp;
          const tV = {
              next: VV[XV]
            },
            pV = PV((function() {
              for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
              return tV.next.apply(this, XV)
            }));
          return Zp(pV) && (pV.prototype = pV.prototype || {}, Object.defineProperties(pV, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: tV
            }
          })), VV[XV] = pV, () => {
            if (VV[XV] === pV) return void(VV[XV] = tV.next);
            let PV = VV[XV],
              fV = op(PV);
            for (; fV;) {
              if (fV.next === pV) return void(fV.next = tV.next);
              PV = fV.next, fV = op(PV)
            }
          }
        } catch (VV) {
          return Qp
        }
      }

      function qp(VV, XV) {
        var PV;
        const tV = function(VV) {
            try {
              return "string" == typeof VV ? new URL(VV).hostname : "url" in VV ? new URL(VV.url).hostname : VV.hostname
            } catch (VV) {
              return null
            }
          }(VV),
          pV = {
            hostname: tV,
            isHostDenied: !1
          };
        if (!(null === (PV = XV.payloadHostDenyList) || void 0 === PV ? void 0 : PV.length) || !(null == tV ? void 0 : tV.trim().length)) return pV;
        for (const fV of XV.payloadHostDenyList)
          if (tV.endsWith(fV)) return {
            hostname: tV,
            isHostDenied: !0
          };
        return pV
      }

      function Gp(VV) {
        var XV;
        const PV = null == Vp || null === (XV = Vp.location) || void 0 === XV ? void 0 : XV.href;
        return bp(PV) ? void 0 : function(VV, XV) {
          var PV;
          const tV = null == VV || null === (PV = VV.config) || void 0 === PV ? void 0 : PV.get_current_url;
          if (!Zp(tV)) return XV;
          try {
            const VV = tV(XV);
            return kp(VV) && VV ? VV : XV
          } catch (VV) {
            return ap.error("Error in get_current_url, falling back to window.location.href", VV), XV
          }
        }(VV, PV)
      }
      const Jp = "$stored_person_properties",
        Np = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        Rp = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        Mp = [16, 15, 14, 13],
        Ap = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        yp = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        xp = /[0-9A-Za-z_]/;

      function Hp(VV) {
        let XV = 0,
          PV = !1;
        for (let tV = VV.length - 1; tV >= 0; tV--) {
          let pV = VV.charCodeAt(tV) - 48;
          PV && (pV *= 2, pV > 9 && (pV -= 9)), XV += pV, PV = !PV
        }
        return XV % 10 == 0
      }
      const mp = 1e6;

      function Vf(VV) {
        var XV;
        return Math.min(mp, null !== (XV = VV.payloadSizeLimitBytes) && void 0 !== XV ? XV : mp)
      }
      const Xf = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: VV => VV,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: mp,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        Pf = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        tf = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        pf = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        ff = VV => {
          Tp(VV) || zp(Object.keys(VV), (XV => {
            (VV => {
              const XV = VV.toLowerCase();
              return Pf.includes(XV) || pf.some((VV => XV.includes(VV)))
            })(XV) && (VV[XV] = "redacted")
          }))
        },
        If = ["/s/", "/e/", "/i/"];

      function Sf(VV, XV, PV, tV) {
        if (Tp(VV)) return VV;
        let pV = (null == XV ? void 0 : XV["content-length"]) || function(VV) {
          return new Blob([VV]).size
        }(VV);
        return kp(pV) && (pV = parseInt(pV)), pV > PV ? `[SessionRecording] ${tV} body too large to record (${pV} bytes)` : VV
      }

      function gf(VV, XV) {
        if (Tp(VV)) return VV;
        let PV = VV;
        return function(VV) {
          let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (Tp(VV)) return !1;
          if (kp(VV)) {
            if (VV = VV.trim(), XV ? Np.test((VV || "").replace(/[- ]/g, "")) : function(VV) {
                let XV;
                for (Rp.lastIndex = 0; XV = Rp.exec(VV);) {
                  const VV = XV[2];
                  if (!VV) continue;
                  const PV = VV.replace(/[- ]/g, "");
                  for (let XV = 0; PV.length > XV; XV++)
                    for (const VV of Mp) {
                      const tV = XV + VV;
                      if (PV.length >= tV) {
                        const VV = PV.slice(XV, tV);
                        if (Np.test(VV) && Hp(VV)) return !0
                      }
                    }
                }
                return !1
              }(VV)) return !1;
            if (XV ? Ap.test(VV) : function(VV) {
                let XV;
                for (yp.lastIndex = 0; XV = yp.exec(VV);) {
                  const VV = XV[1],
                    PV = XV[3];
                  if (!(VV && PV && xp.test(VV) && xp.test(PV))) return !0
                }
                return !1
              }(VV)) return !1
          }
          return !0
        }(PV, !1) || (PV = "[SessionRecording] " + XV + " body redacted"), zp(tf, (VV => {
          (null == PV ? void 0 : PV.length) && -1 !== (null == PV ? void 0 : PV.indexOf(VV)) && (PV = "[SessionRecording] " + XV + " body redacted as might contain: " + VV)
        })), PV
      }
      const jf = new WeakSet,
        Zf = ip("[Recorder]"),
        bf = VV => "navigation" === VV.entryType,
        kf = VV => "resource" === VV.entryType,
        Lf = () => {};

      function Tf(VV, XV) {
        var PV;
        return bf(XV) && "complete" === (null === (PV = VV.document) || void 0 === PV ? void 0 : PV.readyState) && XV.loadEventEnd > 0
      }

      function wf(VV, XV) {
        return XV.recordInitialRequests ? VV.performance.getEntries().filter((PV => Tf(VV, PV) || kf(PV) && XV.initiatorTypes.includes(PV.initiatorType))) : XV.performanceEntryTypeToObserve.includes("navigation") ? function(VV) {
          var XV;
          return "complete" !== (null === (XV = VV.document) || void 0 === XV ? void 0 : XV.readyState) ? [] : VV.performance.getEntriesByType("navigation").filter((XV => Tf(VV, XV)))
        }(VV) : []
      }

      function nf(VV, XV) {
        return !!XV && (np(XV) || XV[VV])
      }

      function ef(VV) {
        if ("undefined" == typeof Request) return !1;
        if (VV instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(VV)
        } catch (VV) {
          return !1
        }
      }
      const sf = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function Yf(VV) {
        let {
          type: XV,
          recordBody: PV,
          headers: tV,
          url: pV
        } = VV;

        function fV(VV) {
          const XV = Object.keys(tV).find((VV => "content-type" === VV.toLowerCase())),
            PV = XV && tV[XV];
          return VV.some((VV => null == PV ? void 0 : PV.toLowerCase().includes(VV)))
        }
        if (!PV) return !1;
        if (function VV(XV) {
            try {
              return "string" == typeof XV ? XV.startsWith("blob:") : XV instanceof URL ? "blob:" === XV.protocol : !!ef(XV) && VV(XV.url)
            } catch (VV) {
              return !1
            }
          }(pV)) return !1;
        if (fV(sf)) return !1;
        if (np(PV)) return !0;
        if (jp(PV)) return fV(PV);
        const IV = PV[XV];
        return np(IV) ? IV : fV(IV)
      }

      function Uf(VV, XV, PV, tV, pV) {
        return Cf.apply(this, arguments)
      }

      function Cf() {
        return Cf = fV((function*(VV, XV, PV, tV, pV) {
          let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (fV > 10) return Zf.warn("Failed to get performance entry for request", {
            url: PV,
            initiatorType: XV
          }), null;
          const IV = function(VV, XV) {
            for (let PV = VV.length - 1; PV >= 0; PV -= 1)
              if (XV(VV[PV])) return VV[PV]
          }(VV.performance.getEntriesByName(PV), (VV => kf(VV) && VV.initiatorType === XV && (bp(tV) || VV.startTime >= tV) && (bp(pV) || pV >= VV.startTime)));
          return IV || (yield new Promise((VV => setTimeout(VV, 50 * fV))), Uf(VV, XV, PV, tV, pV, fV + 1))
        })), Cf.apply(this, arguments)
      }

      function lf(VV) {
        let {
          body: XV,
          options: PV,
          url: tV
        } = VV;
        if (Tp(XV)) return null;
        const {
          hostname: pV,
          isHostDenied: fV
        } = qp(tV, PV);
        if (fV) return pV + " is in deny list";
        if (kp(XV)) return XV;
        if ((VV => "u" > typeof Document && VV instanceof Document)(XV)) return XV.textContent;
        if (ep(XV)) return function(VV) {
          let XV, PV, tV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const pV = [];
          return zp(VV, (function(VV, tV) {
            bp(VV) || bp(tV) || "undefined" === tV || (XV = encodeURIComponent((VV => VV instanceof File)(VV) ? VV.name : VV.toString()), PV = encodeURIComponent(tV), pV[pV.length] = PV + "=" + XV)
          })), pV.join(tV)
        }(XV);
        if (cp(XV)) try {
          return JSON.stringify(XV)
        } catch (XV) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(XV)
      }

      function Ef(VV, XV) {
        let {
          entry: PV,
          method: pV,
          status: fV,
          networkRequest: IV,
          isInitial: SV,
          start: gV,
          end: jV,
          url: ZV,
          initiatorType: cV
        } = XV;
        gV = PV ? PV.startTime : gV, jV = PV ? PV.responseEnd : jV;
        const bV = Math.floor(Date.now() - VV.performance.now()),
          kV = Math.floor(bV + (gV || 0)),
          LV = [tV(tV({}, PV ? JSON.parse(JSON.stringify(PV.toJSON())) : {
            name: ZV
          }), {}, {
            startTime: bp(gV) ? void 0 : Math.round(gV),
            endTime: bp(jV) ? void 0 : Math.round(jV),
            timeOrigin: bV,
            timestamp: kV,
            method: pV,
            initiatorType: cV || (PV ? PV.initiatorType : void 0),
            status: fV,
            requestHeaders: IV.requestHeaders,
            requestBody: IV.requestBody,
            responseHeaders: IV.responseHeaders,
            responseBody: IV.responseBody,
            isInitial: SV
          })];
        if ((VV => !Lp(VV) && ("navigation" === VV.entryType || "resource" === VV.entryType))(PV))
          for (const tV of PV.serverTiming || []) LV.push({
            timeOrigin: bV,
            timestamp: kV,
            startTime: Math.round(PV.startTime),
            name: tV.name,
            duration: tV.duration,
            entryType: "serverTiming"
          });
        return LV
      }
      const Of = ["video/", "audio/"];

      function Ff(VV) {
        return cp(VV) && Zp(VV.getReader) && Zp(VV.tee)
      }
      const Kf = "[SessionReplay] Timeout while trying to read body",
        rf = "[SessionReplay] Failed to read body";

      function Wf(VV) {
        return `${rf}: ${VV}`
      }

      function df(VV) {
        return `[SessionReplay] Body too large to record (> ${VV} bytes)`
      }

      function af(VV, XV) {
        if (!XV.streamNetworkBody) return function(VV) {
          return new Promise((XV => {
            const PV = setTimeout((() => XV(Kf)), 500);
            try {
              VV.clone().text().then((VV => XV(VV)), (VV => XV(Wf(VV)))).finally((() => clearTimeout(PV)))
            } catch (VV) {
              clearTimeout(PV), XV(rf)
            }
          }))
        }(VV);
        const PV = Vf(XV);
        return function(VV, XV) {
          try {
            var PV, tV;
            const pV = null === (PV = VV.headers) || void 0 === PV || null === (tV = PV.get) || void 0 === tV ? void 0 : tV.call(PV, "content-length");
            if (!pV) return !1;
            const fV = parseInt(pV, 10);
            return Number.isFinite(fV) && fV > XV
          } catch (VV) {
            return !1
          }
        }(VV, PV) ? Promise.resolve(df(PV)) : function(VV, XV) {
          return new Promise((PV => {
            let tV, pV = !1;

            function fV() {
              try {
                null == tV || tV.cancel().catch((() => {}))
              } catch (VV) {}
            }

            function IV(VV) {
              pV || (pV = !0, clearTimeout(SV), fV(), PV(VV))
            }
            const SV = setTimeout((() => IV(Kf)), 500);
            let gV;
            try {
              gV = VV.clone()
            } catch (VV) {
              return void IV(rf)
            }
            const jV = gV.body;
            if (!Ff(jV) || "undefined" == typeof TextDecoder) {
              try {
                gV.text().then((VV => IV(VV)), (VV => IV(Wf(VV))))
              } catch (VV) {
                IV(rf)
              }
              return
            }
            try {
              tV = jV.getReader()
            } catch (VV) {
              return void IV(rf)
            }
            const ZV = [];
            let cV = 0;
            ! function VV() {
              tV.read().then((PV => {
                let {
                  done: tV,
                  value: SV
                } = PV;
                if (pV) fV();
                else if (tV) IV((new TextDecoder).decode(function(VV, XV) {
                  const PV = new Uint8Array(XV);
                  let tV = 0;
                  for (const pV of VV) PV.set(pV, tV), tV += pV.byteLength;
                  return PV
                }(ZV, cV)));
                else {
                  if (SV) {
                    if (cV + SV.byteLength > XV) return void IV(df(XV));
                    cV += SV.byteLength, ZV.push(SV)
                  }
                  VV()
                }
              }), (VV => IV(Wf(VV))))
            }()
          }))
        }(VV, PV)
      }

      function zf(VV) {
        return uf.apply(this, arguments)
      }

      function uf() {
        return (uf = fV((function*(VV) {
          let {
            r: XV,
            options: PV,
            url: tV
          } = VV;
          const {
            hostname: pV,
            isHostDenied: fV
          } = qp(tV, PV);
          return fV ? Promise.resolve(pV + " is in deny list") : af(XV, PV)
        }))).apply(this, arguments)
      }

      function vf(VV) {
        return Df.apply(this, arguments)
      }

      function Df() {
        return (Df = fV((function*(VV) {
          let {
            r: XV,
            options: PV,
            url: tV
          } = VV;
          const pV = function(VV) {
            let {
              r: XV,
              options: PV,
              url: tV
            } = VV;
            var pV;
            if ("chunked" === XV.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const fV = null === (pV = XV.headers.get("Content-Type")) || void 0 === pV ? void 0 : pV.toLowerCase(),
              IV = Of.some((VV => null == fV ? void 0 : fV.startsWith(VV)));
            if (fV && IV) return `Content-Type ${fV} is not supported`;
            const {
              hostname: SV,
              isHostDenied: gV
            } = qp(tV, PV);
            return gV ? SV + " is in deny list" : null
          }({
            r: XV,
            options: PV,
            url: tV
          });
          return Lp(pV) ? af(XV, PV) : Promise.resolve(pV)
        }))).apply(this, arguments)
      }
      let Bf = null;

      function Qf(VV, XV, PV) {
        if (!("performance" in XV)) return () => {};
        if (Bf) return Zf.warn("Network observer already initialised, doing nothing"), () => {};
        const pV = PV ? Object.assign({}, Xf, PV) : Xf;
        let IV = !0,
          SV = !1;
        const gV = XV => {
            if (!IV) return;
            const PV = [];
            let fV = !1;
            XV.requests.forEach((VV => {
              const XV = "serverTiming" === VV.entryType;
              if (XV && fV) return;
              let tV;
              try {
                tV = pV.maskRequestFn(VV)
              } catch (VV) {
                return SV || (SV = !0, Zf.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(XV || (fV = !0))
              }
              XV || (fV = !tV || (VV => !!VV && jf.has(VV))(tV)), tV && PV.push(tV)
            })), PV.length > 0 && VV(tV(tV({}, XV), {}, {
              requests: PV
            }))
          },
          jV = function(VV, XV, PV) {
            try {
              VV({
                requests: wf(XV, PV).flatMap((VV => Ef(XV, {
                  entry: VV,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (VV) {
              Zf.error("Failed to capture initial performance entries for network capture", VV)
            }
            const tV = XV.PerformanceObserver,
              pV = null == tV ? void 0 : tV.supportedEntryTypes;
            if (!tV || !jp(pV)) return;
            const fV = pV.filter((VV => PV.performanceEntryTypeToObserve.includes(VV)));
            if (!fV.length) return;
            const IV = new tV((tV => {
              VV({
                requests: tV.getEntries().filter((VV => bf(VV) || kf(VV) && PV.initiatorTypes.includes(VV.initiatorType) && (VV => !PV.recordBody && !PV.recordHeaders || "xmlhttprequest" !== VV.initiatorType && "fetch" !== VV.initiatorType)(VV))).flatMap((VV => Ef(XV, {
                  entry: VV,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return IV.observe({
              entryTypes: fV
            }), () => {
              IV.disconnect()
            }
          }(gV, XV, pV),
          ZV = pV.recordHeaders || pV.recordBody;
        if (!jV && !ZV) return IV = !1, Lf;
        let cV = () => {},
          bV = () => {};
        return ZV && (cV = function(VV, XV, PV) {
          if (!PV.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const tV = nf("request", PV.recordHeaders),
            pV = nf("response", PV.recordHeaders),
            fV = hp(XV.XMLHttpRequest.prototype, "open", (fV => function(IV, SV) {
              let gV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                jV = arguments.length > 3 ? arguments[3] : void 0,
                ZV = arguments.length > 4 ? arguments[4] : void 0;
              const cV = this;
              try {
                const fV = new Request(SV),
                  gV = {};
                let jV, ZV;
                const bV = {},
                  kV = cV.setRequestHeader.bind(cV);
                cV.setRequestHeader = (VV, XV) => (bV[VV] = XV, kV(VV, XV)), tV && (gV.requestHeaders = bV);
                const LV = cV.send.bind(cV);
                cV.send = VV => (Yf({
                  type: "request",
                  headers: bV,
                  url: SV,
                  recordBody: PV.recordBody
                }) && (gV.requestBody = lf({
                  body: VV,
                  options: PV,
                  url: SV
                })), jV = XV.performance.now(), LV(VV));
                const TV = () => {
                    cV.removeEventListener("readystatechange", wV), cV.removeEventListener("error", TV), cV.removeEventListener("abort", TV), cV.removeEventListener("timeout", TV)
                  },
                  wV = () => {
                    if (cV.readyState !== cV.DONE) return;
                    TV(), ZV = XV.performance.now();
                    const tV = {};
                    cV.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((VV => {
                      const XV = VV.split(": "),
                        PV = XV.shift(),
                        pV = XV.join(": ");
                      PV && (tV[PV] = pV)
                    })), pV && (gV.responseHeaders = tV), Yf({
                      type: "response",
                      headers: tV,
                      url: SV,
                      recordBody: PV.recordBody
                    }) && (gV.responseBody = lf({
                      body: cV.response,
                      options: PV,
                      url: SV
                    })), Uf(XV, "xmlhttprequest", fV.url, jV, ZV).then((PV => {
                      VV({
                        requests: Ef(XV, {
                          entry: PV,
                          method: IV,
                          status: null == cV ? void 0 : cV.status,
                          networkRequest: gV,
                          start: jV,
                          end: ZV,
                          url: SV.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                cV.addEventListener("readystatechange", wV), cV.addEventListener("error", TV), cV.addEventListener("abort", TV), cV.addEventListener("timeout", TV)
              } catch (VV) {
                Zf.error("Failed to instrument XHR for network capture", VV)
              }
              fV.call(cV, IV, SV.toString(), gV, jV, ZV)
            }));
          return () => {
            fV()
          }
        }(gV, XV, pV), bV = !0 === pV.captureFetchSynchronously ? function(VV, XV, PV) {
          if (!PV.initiatorTypes.includes("fetch")) return () => {};
          const tV = nf("request", PV.recordHeaders),
            pV = nf("response", PV.recordHeaders),
            IV = hp(XV, "fetch", (IV => function(SV, gV) {
              let jV;
              try {
                jV = new Request(SV, gV)
              } catch (VV) {
                Zf.error("Failed to instrument fetch for network capture", VV);
                try {
                  return Promise.resolve(IV(SV, gV))
                } catch (VV) {
                  return new Promise(((PV, tV) => tV(VV)))
                }
              }
              const ZV = {};
              let cV, bV;
              const kV = fV((function*() {
                  try {
                    const VV = {};
                    jV.headers.forEach(((XV, PV) => {
                      VV[PV] = XV
                    })), tV && (ZV.requestHeaders = VV), !Ff(null == gV ? void 0 : gV.body) && Yf({
                      type: "request",
                      headers: VV,
                      url: SV,
                      recordBody: PV.recordBody
                    }) && (ZV.requestBody = yield zf({
                      r: jV,
                      options: PV,
                      url: SV
                    }))
                  } catch (VV) {
                    Zf.error("Failed to record fetch request for network capture", VV)
                  }
                }))(),
                LV = (TV = fV((function*(VV) {
                  try {
                    const XV = {};
                    VV.headers.forEach(((VV, PV) => {
                      XV[PV] = VV
                    })), pV && (ZV.responseHeaders = XV), Yf({
                      type: "response",
                      headers: XV,
                      url: SV,
                      recordBody: PV.recordBody
                    }) && (ZV.responseBody = yield vf({
                      r: VV,
                      options: PV,
                      url: SV
                    }))
                  } catch (VV) {
                    Zf.error("Failed to record fetch response for network capture", VV)
                  }
                })), function(VV) {
                  return TV.apply(this, arguments)
                });
              var TV;
              try {
                cV = XV.performance.now()
              } catch (VV) {}
              let wV;
              try {
                wV = ef(SV) ? IV(jV) : IV(SV, gV)
              } catch (VV) {
                wV = new Promise(((PV, tV) => tV(VV)))
              }
              const nV = Promise.resolve(wV).then((VV => {
                try {
                  bV = XV.performance.now()
                } catch (VV) {}
                return {
                  status: "fulfilled",
                  response: VV
                }
              }), (VV => ({
                status: "rejected",
                error: VV
              })));
              return fV((function*() {
                let PV;
                try {
                  yield kV;
                  const VV = yield nV;
                  if ("rejected" === VV.status) throw VV.error;
                  return PV = VV.response, yield LV(PV), PV
                } finally {
                  (tV = PV, Uf(XV, "fetch", jV.url, cV, bV).then((PV => {
                    VV({
                      requests: Ef(XV, {
                        entry: PV,
                        method: jV.method,
                        status: null == tV ? void 0 : tV.status,
                        networkRequest: ZV,
                        start: cV,
                        end: bV,
                        url: jV.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var tV
              }))()
            }));
          return () => {
            IV()
          }
        }(gV, XV, pV) : function(VV, XV, PV) {
          if (!PV.initiatorTypes.includes("fetch")) return () => {};
          const tV = nf("request", PV.recordHeaders),
            pV = nf("response", PV.recordHeaders),
            IV = hp(XV, "fetch", (IV => function() {
              var SV = fV((function*(fV, SV) {
                let gV, jV;
                try {
                  gV = new Request(fV, SV)
                } catch (VV) {
                  return Zf.error("Failed to instrument fetch for network capture", VV), IV(fV, SV)
                }
                const ZV = {};
                let cV, bV;
                try {
                  try {
                    const VV = {};
                    gV.headers.forEach(((XV, PV) => {
                      VV[PV] = XV
                    })), tV && (ZV.requestHeaders = VV), !Ff(null == SV ? void 0 : SV.body) && Yf({
                      type: "request",
                      headers: VV,
                      url: fV,
                      recordBody: PV.recordBody
                    }) && (ZV.requestBody = yield zf({
                      r: gV,
                      options: PV,
                      url: fV
                    }))
                  } catch (VV) {
                    Zf.error("Failed to record fetch request for network capture", VV)
                  }
                  cV = XV.performance.now(), jV = ef(fV) ? yield IV(gV): yield IV(fV, SV), bV = XV.performance.now();
                  try {
                    const VV = {};
                    jV.headers.forEach(((XV, PV) => {
                      VV[PV] = XV
                    })), pV && (ZV.responseHeaders = VV), Yf({
                      type: "response",
                      headers: VV,
                      url: fV,
                      recordBody: PV.recordBody
                    }) && (ZV.responseBody = yield vf({
                      r: jV,
                      options: PV,
                      url: fV
                    }))
                  } catch (VV) {
                    Zf.error("Failed to record fetch response for network capture", VV)
                  }
                  return jV
                } finally {
                  Uf(XV, "fetch", gV.url, cV, bV).then((PV => {
                    VV({
                      requests: Ef(XV, {
                        entry: PV,
                        method: gV.method,
                        status: null == jV ? void 0 : jV.status,
                        networkRequest: ZV,
                        start: cV,
                        end: bV,
                        url: gV.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(VV, XV) {
                return SV.apply(this, arguments)
              }
            }()));
          return () => {
            IV()
          }
        }(gV, XV, pV)), Bf = () => {
          IV = !1, null == jV || jV(), cV(), bV(), Bf = null
        }, Bf
      }
      const of = "$replay_override_sampling", hf = "$replay_override_linked_flag", qf = "$replay_override_url_trigger", Gf = "$replay_override_event_trigger", Jf = "$session_is_sampled", Nf = "$session_recording_url_trigger_activated_session", Rf = "$session_recording_event_trigger_activated_session", Mf = "$posthog_sr_group_event_trigger_", Af = "$posthog_sr_group_url_trigger_", yf = "$sess_rec_flush_size", xf = "$sdk_debug_replay_event_trigger_status", Hf = "$sdk_debug_replay_linked_flag_trigger_status", mf = "$sdk_debug_replay_matched_recording_trigger_groups", VI = "$sdk_debug_replay_pending_trigger_conditions", XI = "$sdk_debug_replay_remote_trigger_matching_config", PI = "$sdk_debug_replay_trigger_groups_count", tI = "$sdk_debug_replay_url_trigger_status", pI = "$sdk_debug_rrweb_attached", fI = "$sdk_debug_rrweb_start_attempted", II = "$session_recording_start_reason", SI = "disabled", gI = "sampled", jI = "active", ZI = "buffering", cI = "paused", bI = "rrweb_error", kI = "trigger_activated", LI = "trigger_pending", TI = "trigger_disabled";

      function wI(VV, XV, PV, tV, pV, fV) {
        return 0 === XV ? TI : (null == VV ? void 0 : VV.get_property(PV ? tV + PV : pV)) === fV ? kI : LI
      }

      function nI(VV, XV, PV) {
        return XV.some((XV => {
          var tV;
          return "regex" === XV.matching && (null !== (tV = null == PV ? void 0 : PV.get(XV.url)) && void 0 !== tV ? tV : new RegExp(XV.url)).test(VV)
        }))
      }

      function eI(VV) {
        return VV.includes("trigger_activated") ? kI : VV.includes("trigger_pending") ? LI : TI
      }

      function sI(VV) {
        const XV = new Set(VV);
        switch (XV.delete(TI), XV.size) {
          case 0:
            return TI;
          case 1:
            return Array.from(XV)[0];
          default:
            return LI
        }
      }
      var YI = class {
          constructor(VV) {
            this.q = VV
          }
          triggerStatus(VV) {
            return eI(this.q.map((XV => XV.triggerStatus(VV))))
          }
          triggerStatusNoSideEffects(VV) {
            return eI(this.q.map((XV => XV.triggerStatusNoSideEffects(VV))))
          }
          stop() {
            this.q.forEach((VV => VV.stop()))
          }
        },
        UI = class {
          constructor(VV) {
            this.q = VV
          }
          triggerStatus(VV) {
            return sI(this.q.map((XV => XV.triggerStatus(VV))))
          }
          triggerStatusNoSideEffects(VV) {
            return sI(this.q.map((XV => XV.triggerStatusNoSideEffects(VV))))
          }
          stop() {
            this.q.forEach((VV => VV.stop()))
          }
        },
        CI = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return kI
          }
          stop() {}
        };
      const lI = VV => "sessionRecording" in VV;
      var EI = class {
          constructor(VV, XV) {
            this._instance = VV, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = XV
          }
          onConfig(VV) {
            var XV, PV;
            this.j = (lI(VV) ? cp(VV.sessionRecording) ? null === (XV = VV.sessionRecording) || void 0 === XV ? void 0 : XV.urlTriggers : [] : null == VV ? void 0 : VV.urlTriggers) || [], this.B = (lI(VV) ? cp(VV.sessionRecording) ? null === (PV = VV.sessionRecording) || void 0 === PV ? void 0 : PV.urlBlocklist : [] : null == VV ? void 0 : VV.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const VV of this.j)
              if ("regex" === VV.matching && !this.H.has(VV.url)) try {
                this.H.set(VV.url, new RegExp(VV.url))
              } catch (XV) {
                ap.error("Invalid URL trigger regex pattern:", VV.url, XV)
              }
            for (const VV of this.B)
              if ("regex" === VV.matching && !this.U.has(VV.url)) try {
                this.U.set(VV.url, new RegExp(VV.url))
              } catch (XV) {
                ap.error("Invalid URL blocklist regex pattern:", VV.url, XV)
              }
          }
          onRemoteConfig(VV) {
            this.onConfig(VV)
          }
          Z(VV) {
            return wI(this._instance, this.j.length, this.V, Af, Nf, VV)
          }
          triggerStatus(VV) {
            const XV = this.triggerStatusNoSideEffects(VV);
            return this._instance.register_for_session({
              [tI]: XV
            }), XV
          }
          triggerStatusNoSideEffects(VV) {
            return this.Z(VV)
          }
          isCurrentUrlBlocked() {
            const VV = Gp(this._instance);
            if (!VV) return !1;
            try {
              return nI(VV, this.B, this.U)
            } catch (VV) {
              return !0
            }
          }
          checkUrlBlocklist(VV, XV) {
            const PV = Gp(this._instance);
            if (!PV) return;
            if (PV === this.W) return;
            this.W = PV;
            const tV = this.urlBlocked,
              pV = nI(PV, this.B, this.U);
            tV && pV || (pV && !tV ? VV() : !pV && tV && XV())
          }
          checkUrlTriggerConditions(VV, XV, PV, tV) {
            const pV = Gp(this._instance);
            if (!pV) return;
            if (pV === this.W) return;
            this.W = pV;
            const fV = this.urlBlocked,
              IV = nI(pV, this.B, this.U);
            IV && !fV ? VV() : !IV && fV && XV();
            const SV = this.Z(tV) === kI,
              gV = nI(pV, this.j, this.H);
            !SV && gV && PV("url", pV)
          }
          stop() {
            this.W = ""
          }
        },
        OI = class {
          constructor(VV) {
            this._instance = VV, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const VV = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [Hf]: VV
            }), VV
          }
          triggerStatusNoSideEffects() {
            let VV = LI;
            return Tp(this.linkedFlag) && (VV = TI), this.linkedFlagSeen && (VV = kI), VV
          }
          onConfig(VV, XV) {
            var PV;
            if (this.linkedFlag = (lI(VV) ? cp(VV.sessionRecording) ? null === (PV = VV.sessionRecording) || void 0 === PV ? void 0 : PV.linkedFlag : null : null == VV ? void 0 : VV.linkedFlag) || null, !Tp(this.linkedFlag) && !this.linkedFlagSeen) {
              const VV = kp(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                PV = kp(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((tV, pV) => {
                let fV = !1;
                if (cp(pV) && VV in pV) {
                  const XV = pV[VV];
                  fV = np(XV) ? !0 === XV : PV ? XV === PV : !!XV
                }
                const IV = fV && !this.linkedFlagSeen;
                this.linkedFlagSeen = fV, IV && XV(VV, PV)
              }))
            }
          }
          onRemoteConfig(VV, XV) {
            this.onConfig(VV, XV)
          }
          stop() {
            this.J()
          }
        },
        FI = class {
          constructor(VV, XV) {
            this._instance = VV, this.K = [], this.V = XV
          }
          onConfig(VV) {
            var XV;
            this.K = (lI(VV) ? cp(VV.sessionRecording) ? null === (XV = VV.sessionRecording) || void 0 === XV ? void 0 : XV.eventTriggers : [] : null == VV ? void 0 : VV.eventTriggers) || []
          }
          onRemoteConfig(VV) {
            this.onConfig(VV)
          }
          X(VV) {
            return wI(this._instance, this.K.length, this.V, Mf, Rf, VV)
          }
          triggerStatus(VV) {
            const XV = this.triggerStatusNoSideEffects(VV);
            return this._instance.register_for_session({
              [xf]: XV
            }), XV
          }
          triggerStatusNoSideEffects(VV) {
            return this.X(VV)
          }
          checkEventTriggerConditions(VV, XV, PV) {
            if (0 === this.K.length) return;
            const tV = this.X(PV) === kI,
              pV = this.K.includes(VV);
            !tV && pV && XV("event", VV)
          }
          stop() {}
        },
        KI = class {
          constructor(VV, XV, PV) {
            if (this._instance = VV, this.group = XV, this.Y = new EI(VV, XV.id), this.tt = new FI(VV, XV.id), this.et = new OI(VV), XV.conditions.events && XV.conditions.events.length > 0 || XV.conditions.urls && XV.conditions.urls.length > 0 || XV.conditions.flag) {
              const VV = (XV.conditions.events || []).map((VV => VV.name)),
                tV = {
                  urlTriggers: XV.conditions.urls || [],
                  eventTriggers: VV,
                  linkedFlag: XV.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(tV), this.tt.onConfig(tV), this.et.onConfig(tV, PV);
              const pV = [this.tt, this.Y, this.et];
              this.nt = "any" === XV.conditions.matchType ? new YI(pV) : new UI(pV)
            } else this.nt = new CI
          }
          triggerStatus(VV) {
            return this.nt.triggerStatus(VV)
          }
          triggerStatusNoSideEffects(VV) {
            return this.nt.triggerStatusNoSideEffects(VV)
          }
          getPendingTriggerConditions(VV) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(VV) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(VV)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(VV)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((VV => {
              let {
                status: XV
              } = VV;
              return XV === LI
            })).map((VV => {
              let {
                label: XV
              } = VV;
              return XV
            }))
          }
          checkEventTriggerConditions(VV, XV, PV) {
            this.tt.checkEventTriggerConditions(VV, XV, PV)
          }
          checkUrlTriggerConditions(VV, XV, PV, tV) {
            this.Y.checkUrlTriggerConditions(VV, XV, PV, tV)
          }
          activateTrigger(VV, XV) {
            var PV;
            const tV = "url" === VV ? Af + this.group.id : Mf + this.group.id;
            null === (PV = this._instance.persistence) || void 0 === PV || PV.register({
              [tV]: XV
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function rI(VV) {
        if (VV.rrwebError) return bI;
        if (!VV.receivedFlags) return ZI;
        if (!VV.isRecordingEnabled) return SI;
        if (VV.urlTriggerMatching.urlBlocked) return cI;
        const XV = !0 === VV.isSampled,
          PV = new YI([VV.eventTriggerMatching, VV.urlTriggerMatching, VV.linkedFlagMatching]).triggerStatus(VV.sessionId);
        return XV ? gI : "trigger_activated" === PV ? jI : "trigger_pending" === PV ? ZI : !1 === VV.isSampled ? SI : jI
      }

      function WI(VV) {
        if (VV.rrwebError) return bI;
        if (!VV.receivedFlags) return ZI;
        if (!VV.isRecordingEnabled) return SI;
        if (VV.urlTriggerMatching.urlBlocked) return cI;
        const XV = new UI([VV.eventTriggerMatching, VV.urlTriggerMatching, VV.linkedFlagMatching]).triggerStatus(VV.sessionId),
          PV = XV !== TI,
          tV = np(VV.isSampled);
        return PV && "trigger_pending" === XV ? ZI : PV && "trigger_disabled" === XV || tV && !VV.isSampled ? SI : !0 === VV.isSampled ? gI : jI
      }

      function dI() {
        const VV = [];
        return function(XV, PV) {
          if (cp(PV) || jp(PV)) {
            for (; VV.length > 0 && VV[VV.length - 1] !== this;) VV.pop();
            return VV.includes(PV) ? "[Circular]" : (VV.push(PV), PV)
          }
          return PV
        }
      }

      function aI(VV) {
        try {
          const XV = JSON.stringify(VV, dI());
          return XV ? new Blob([XV]).size : 0
        } catch (VV) {
          return -1
        }
      }

      function iI(VV) {
        if (Lp(VV)) return 4;
        if (bp(VV)) return 0;
        switch (typeof VV) {
          case "string":
            return VV.length + 2;
          case "number":
            return String(VV).length;
          case "boolean":
            return VV ? 4 : 5;
          case "object": {
            if (jp(VV)) {
              let XV = 2;
              for (let PV = 0; VV.length > PV; PV++) {
                PV > 0 && (XV += 1);
                const tV = VV[PV];
                XV += bp(tV) || Lp(tV) ? 4 : iI(tV)
              }
              return XV
            }
            const XV = VV;
            let PV = 2,
              tV = !0;
            for (const VV in XV) {
              if (!{}.hasOwnProperty.call(XV, VV)) continue;
              const pV = XV[VV];
              bp(pV) || (tV || (PV += 1), tV = !1, PV += VV.length + 3 + iI(pV))
            }
            return PV
          }
          default:
            return 0
        }
      }

      function zI(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (VV.size >= XV && VV.data.length > 1) {
          const XV = Math.floor(VV.data.length / 2),
            PV = VV.sizes.slice(0, XV),
            tV = VV.sizes.slice(XV);
          return [zI({
            size: PV.reduce(((VV, XV) => VV + XV), 0),
            data: VV.data.slice(0, XV),
            sizes: PV,
            sessionId: VV.sessionId,
            windowId: VV.windowId
          }), zI({
            size: tV.reduce(((VV, XV) => VV + XV), 0),
            data: VV.data.slice(XV),
            sizes: tV,
            sessionId: VV.sessionId,
            windowId: VV.windowId
          })].flatMap((VV => VV))
        }
        return [VV]
      }
      var uI = Uint8Array,
        vI = Uint16Array,
        DI = Uint32Array,
        BI = new uI([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        QI = new uI([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        oI = new uI([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        hI = function(VV, XV) {
          for (var PV = new vI(31), tV = 0; 31 > tV; ++tV) PV[tV] = XV += 1 << VV[tV - 1];
          var pV = new DI(PV[30]);
          for (tV = 1; 30 > tV; ++tV)
            for (var fV = PV[tV]; PV[tV + 1] > fV; ++fV) pV[fV] = fV - PV[tV] << 5 | tV;
          return [PV, pV]
        },
        qI = hI(BI, 2),
        GI = qI[1];
      qI[0][28] = 258, GI[258] = 28;
      for (var JI = hI(QI, 0)[1], NI = new vI(32768), RI = 0; 32768 > RI; ++RI) {
        var MI = (43690 & RI) >>> 1 | (21845 & RI) << 1;
        NI[RI] = ((65280 & (MI = (61680 & (MI = (52428 & MI) >>> 2 | (13107 & MI) << 2)) >>> 4 | (3855 & MI) << 4)) >>> 8 | (255 & MI) << 8) >>> 1
      }
      var AI = function(VV, XV, PV) {
          for (var tV = VV.length, pV = 0, fV = new vI(XV); tV > pV; ++pV) ++fV[VV[pV] - 1];
          var IV, SV = new vI(XV);
          for (pV = 0; XV > pV; ++pV) SV[pV] = SV[pV - 1] + fV[pV - 1] << 1;
          if (PV) {
            IV = new vI(1 << XV);
            var gV = 15 - XV;
            for (pV = 0; tV > pV; ++pV)
              if (VV[pV])
                for (var jV = pV << 4 | VV[pV], ZV = XV - VV[pV], cV = SV[VV[pV] - 1]++ << ZV, bV = cV | (1 << ZV) - 1; bV >= cV; ++cV) IV[NI[cV] >>> gV] = jV
          } else
            for (IV = new vI(tV), pV = 0; tV > pV; ++pV) IV[pV] = NI[SV[VV[pV] - 1]++] >>> 15 - VV[pV];
          return IV
        },
        yI = new uI(288);
      for (RI = 0; 144 > RI; ++RI) yI[RI] = 8;
      for (RI = 144; 256 > RI; ++RI) yI[RI] = 9;
      for (RI = 256; 280 > RI; ++RI) yI[RI] = 7;
      for (RI = 280; 288 > RI; ++RI) yI[RI] = 8;
      var xI = new uI(32);
      for (RI = 0; 32 > RI; ++RI) xI[RI] = 5;
      var HI = AI(yI, 9, 0),
        mI = AI(xI, 5, 0),
        VS = function(VV) {
          return (VV / 8 | 0) + (7 & VV && 1)
        },
        XS = function(VV, XV, PV) {
          (null == XV || 0 > XV) && (XV = 0), (null == PV || PV > VV.length) && (PV = VV.length);
          var tV = new(VV instanceof vI ? vI : VV instanceof DI ? DI : uI)(PV - XV);
          return tV.set(VV.subarray(XV, PV)), tV
        },
        PS = function(VV, XV, PV) {
          var tV = XV / 8 | 0;
          VV[tV] |= PV <<= 7 & XV, VV[tV + 1] |= PV >>> 8
        },
        tS = function(VV, XV, PV) {
          var tV = XV / 8 | 0;
          VV[tV] |= PV <<= 7 & XV, VV[tV + 1] |= PV >>> 8, VV[tV + 2] |= PV >>> 16
        },
        pS = function(VV, XV) {
          for (var PV = [], tV = 0; VV.length > tV; ++tV) VV[tV] && PV.push({
            s: tV,
            f: VV[tV]
          });
          var pV = PV.length,
            fV = PV.slice();
          if (!pV) return [new uI(0), 0];
          if (1 == pV) {
            var IV = new uI(PV[0].s + 1);
            return IV[PV[0].s] = 1, [IV, 1]
          }
          PV.sort((function(VV, XV) {
            return VV.f - XV.f
          })), PV.push({
            s: -1,
            f: 25001
          });
          var SV = PV[0],
            gV = PV[1],
            jV = 0,
            ZV = 1,
            cV = 2;
          for (PV[0] = {
              s: -1,
              f: SV.f + gV.f,
              l: SV,
              r: gV
            }; ZV != pV - 1;) SV = PV[PV[cV].f > PV[jV].f ? jV++ : cV++], gV = PV[jV != ZV && PV[cV].f > PV[jV].f ? jV++ : cV++], PV[ZV++] = {
            s: -1,
            f: SV.f + gV.f,
            l: SV,
            r: gV
          };
          var bV = fV[0].s;
          for (tV = 1; pV > tV; ++tV) fV[tV].s > bV && (bV = fV[tV].s);
          var kV = new vI(bV + 1),
            LV = fS(PV[ZV - 1], kV, 0);
          if (LV > XV) {
            tV = 0;
            var TV = 0,
              wV = LV - XV,
              nV = 1 << wV;
            for (fV.sort((function(VV, XV) {
                return kV[XV.s] - kV[VV.s] || VV.f - XV.f
              })); pV > tV; ++tV) {
              var eV = fV[tV].s;
              if (XV >= kV[eV]) break;
              TV += nV - (1 << LV - kV[eV]), kV[eV] = XV
            }
            for (TV >>>= wV; TV > 0;) {
              var sV = fV[tV].s;
              XV > kV[sV] ? TV -= 1 << XV - kV[sV]++ - 1 : ++tV
            }
            for (; tV >= 0 && TV; --tV) {
              var YV = fV[tV].s;
              kV[YV] == XV && (--kV[YV], ++TV)
            }
            LV = XV
          }
          return [new uI(kV), LV]
        },
        fS = function(VV, XV, PV) {
          return -1 == VV.s ? Math.max(fS(VV.l, XV, PV + 1), fS(VV.r, XV, PV + 1)) : XV[VV.s] = PV
        },
        IS = function(VV) {
          for (var XV = VV.length; XV && !VV[--XV];);
          for (var PV = new vI(++XV), tV = 0, pV = VV[0], fV = 1, IV = function(VV) {
              PV[tV++] = VV
            }, SV = 1; XV >= SV; ++SV)
            if (VV[SV] == pV && SV != XV) ++fV;
            else {
              if (!pV && fV > 2) {
                for (; fV > 138; fV -= 138) IV(32754);
                fV > 2 && (IV(fV > 10 ? fV - 11 << 5 | 28690 : fV - 3 << 5 | 12305), fV = 0)
              } else if (fV > 3) {
                for (IV(pV), --fV; fV > 6; fV -= 6) IV(8304);
                fV > 2 && (IV(fV - 3 << 5 | 8208), fV = 0)
              }
              for (; fV--;) IV(pV);
              fV = 1, pV = VV[SV]
            } return [PV.subarray(0, tV), XV]
        },
        SS = function(VV, XV) {
          for (var PV = 0, tV = 0; XV.length > tV; ++tV) PV += VV[tV] * XV[tV];
          return PV
        },
        gS = function(VV, XV, PV) {
          var tV = PV.length,
            pV = VS(XV + 2);
          VV[pV] = 255 & tV, VV[pV + 1] = tV >>> 8, VV[pV + 2] = 255 ^ VV[pV], VV[pV + 3] = 255 ^ VV[pV + 1];
          for (var fV = 0; tV > fV; ++fV) VV[pV + fV + 4] = PV[fV];
          return 8 * (pV + 4 + tV)
        },
        jS = function(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV) {
          PS(XV, ZV++, PV), ++pV[256];
          for (var cV = pS(pV, 15), bV = cV[0], kV = cV[1], LV = pS(fV, 15), TV = LV[0], wV = LV[1], nV = IS(bV), eV = nV[0], sV = nV[1], YV = IS(TV), UV = YV[0], CV = YV[1], lV = new vI(19), EV = 0; eV.length > EV; ++EV) lV[31 & eV[EV]]++;
          for (EV = 0; UV.length > EV; ++EV) lV[31 & UV[EV]]++;
          for (var OV = pS(lV, 7), FV = OV[0], KV = OV[1], rV = 19; rV > 4 && !FV[oI[rV - 1]]; --rV);
          var WV, dV, aV, iV, zV = jV + 5 << 3,
            uV = SS(pV, yI) + SS(fV, xI) + IV,
            vV = SS(pV, bV) + SS(fV, TV) + IV + 14 + 3 * rV + SS(lV, FV) + (2 * lV[16] + 3 * lV[17] + 7 * lV[18]);
          if (uV >= zV && vV >= zV) return gS(XV, ZV, VV.subarray(gV, gV + jV));
          if (PS(XV, ZV, 1 + (uV > vV)), ZV += 2, uV > vV) {
            WV = AI(bV, kV, 0), dV = bV, aV = AI(TV, wV, 0), iV = TV;
            var DV = AI(FV, KV, 0);
            for (PS(XV, ZV, sV - 257), PS(XV, ZV + 5, CV - 1), PS(XV, ZV + 10, rV - 4), ZV += 14, EV = 0; rV > EV; ++EV) PS(XV, ZV + 3 * EV, FV[oI[EV]]);
            ZV += 3 * rV;
            for (var BV = [eV, UV], QV = 0; 2 > QV; ++QV) {
              var oV = BV[QV];
              for (EV = 0; oV.length > EV; ++EV) PS(XV, ZV, DV[hV = 31 & oV[EV]]), ZV += FV[hV], hV > 15 && (PS(XV, ZV, oV[EV] >>> 5 & 127), ZV += oV[EV] >>> 12)
            }
          } else WV = HI, dV = yI, aV = mI, iV = xI;
          for (EV = 0; SV > EV; ++EV)
            if (tV[EV] > 255) {
              var hV;
              tS(XV, ZV, WV[257 + (hV = tV[EV] >>> 18 & 31)]), ZV += dV[hV + 257], hV > 7 && (PS(XV, ZV, tV[EV] >>> 23 & 31), ZV += BI[hV]);
              var qV = 31 & tV[EV];
              tS(XV, ZV, aV[qV]), ZV += iV[qV], qV > 3 && (tS(XV, ZV, tV[EV] >>> 5 & 8191), ZV += QI[qV])
            } else tS(XV, ZV, WV[tV[EV]]), ZV += dV[tV[EV]];
          return tS(XV, ZV, WV[256]), ZV + dV[256]
        },
        ZS = new DI([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        cS = (new uI(0), function() {
          for (var VV = new DI(256), XV = 0; 256 > XV; ++XV) {
            for (var PV = XV, tV = 9; --tV;) PV = (1 & PV && 3988292384) ^ PV >>> 1;
            VV[XV] = PV
          }
          return VV
        }()),
        bS = function(VV, XV, PV) {
          for (; PV; ++XV) VV[XV] = PV, PV >>>= 8
        };

      function kS(VV, XV) {
        var PV = "";
        if (!XV && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(VV);
        for (var tV = 0; VV.length > tV;) {
          var pV = VV[tV++];
          128 > pV || XV ? PV += String.fromCharCode(pV) : 224 > pV ? PV += String.fromCharCode((31 & pV) << 6 | 63 & VV[tV++]) : 240 > pV ? PV += String.fromCharCode((15 & pV) << 12 | (63 & VV[tV++]) << 6 | 63 & VV[tV++]) : (pV = ((15 & pV) << 18 | (63 & VV[tV++]) << 12 | (63 & VV[tV++]) << 6 | 63 & VV[tV++]) - 65536, PV += String.fromCharCode(55296 | pV >> 10, 56320 | 1023 & pV))
        }
        return PV
      }
      var LS = class {
        constructor(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var PV, tV, pV, fV;
          this._rrweb = VV, this.it = XV, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const VV = Date.now(),
              XV = VV - this.ot;
            XV > 0 ? (this.ct = Math.min(this.dt, this.ct + XV / 1e3 * this.ht), this.ot = VV) : this.ot = VV
          }, this.ft = VV => {
            if (!this.rt[VV]) {
              var XV, PV;
              this.rt[VV] = !0;
              const tV = this.vt(VV);
              null === (XV = (PV = this.it).onBlockedNode) || void 0 === XV || XV.call(PV, VV, tV)
            }
          }, this.yt = VV => {
            const XV = this.vt(VV);
            if ("svg" !== (null == XV ? void 0 : XV.nodeName) && XV instanceof Element) {
              const VV = XV.closest("svg");
              if (VV) return [this._rrweb.mirror.getId(VV), VV]
            }
            return [VV, XV]
          }, this.vt = VV => this._rrweb.mirror.xpV(VV), this.bt = VV => {
            var XV, PV, tV, pV, fV, IV, SV, gV;
            return (null !== (XV = null === (PV = VV.removes) || void 0 === PV ? void 0 : PV.length) && void 0 !== XV ? XV : 0) + (null !== (tV = null === (pV = VV.attributes) || void 0 === pV ? void 0 : pV.length) && void 0 !== tV ? tV : 0) + (null !== (fV = null === (IV = VV.texts) || void 0 === IV ? void 0 : IV.length) && void 0 !== fV ? fV : 0) + (null !== (SV = null === (gV = VV.adds) || void 0 === gV ? void 0 : gV.length) && void 0 !== SV ? SV : 0)
          }, this.throttleMutations = VV => {
            if (3 !== VV.type || 0 !== VV.data.source) return VV;
            const XV = VV.data,
              PV = this.bt(XV);
            if (XV.attributes) {
              const VV = XV.attributes.length;
              XV.attributes = XV.attributes.filter((VV => {
                const [XV] = this.yt(VV.id);
                return !this.wt.consumeRateLimit(XV) && VV
              }));
              const PV = VV - XV.attributes.length;
              var tV, pV;
              PV > 0 && (null === (tV = (pV = this.it).onDroppedAttributeMutations) || void 0 === tV || tV.call(pV, PV))
            }
            const fV = this.bt(XV);
            if (0 === fV && PV !== fV) return;
            if (this.kt) return VV;
            this.ut();
            const IV = iI(VV);
            var SV, gV;
            return IV > this.ct ? (null === (SV = (gV = this.it).onDroppedOversizedMutation) || void 0 === SV || SV.call(gV, IV), void this._t()) : (this.ct -= IV, VV)
          }, this._t = () => {
            if (this.St) return;
            const VV = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var VV, XV;
              this.St = void 0, this.st = Date.now(), null === (VV = (XV = this.it).requestFullSnapshot) || void 0 === VV || VV.call(XV)
            }), VV)
          }, this.wt = new Yp({
            bucketSize: null !== (PV = this.it.bucketSize) && void 0 !== PV ? PV : 100,
            refillRate: null !== (tV = this.it.refillRate) && void 0 !== tV ? tV : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: ap
          }), this.dt = null !== (pV = this.it.bytesBucketSize) && void 0 !== pV ? pV : 0, this.ht = null !== (fV = this.it.bytesRefillRate) && void 0 !== fV ? fV : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const IV = this.it.resyncIntervalMs;
          this.xt = wp(IV) && Number.isFinite(IV) && IV > 0 ? IV : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(VV) {
        return 0 > VV ? Math.ceil(VV) : Math.floor(VV)
      }), Number.isInteger || (Number.isInteger = function(VV) {
        return wp(VV) && isFinite(VV) && Math.floor(VV) === VV
      }), Vp && !bp(Vp.crypto) && crypto;
      let TS = null;
      const wS = {
        At() {
          if (!Lp(TS)) return TS;
          if (TS = !0, bp(Vp)) TS = !1;
          else try {
            const VV = "__support__";
            wS.$t(VV, "xyz"), '"xyz"' !== wS.Ot(VV) && (TS = !1), wS.Pt(VV)
          } catch (VV) {
            TS = !1
          }
          return TS
        },
        Lt(VV) {
          ap.error("sessionStorage error: ", VV)
        },
        Ot(VV) {
          try {
            return null == Vp ? void 0 : Vp.sessionStorage.getItem(VV)
          } catch (VV) {
            wS.Lt(VV)
          }
          return null
        },
        Dt(VV) {
          try {
            return JSON.parse(wS.Ot(VV)) || null
          } catch (VV) {}
          return null
        },
        $t(VV, XV) {
          try {
            return null == Vp || Vp.sessionStorage.setItem(VV, JSON.stringify(XV)), !0
          } catch (VV) {
            wS.Lt(VV)
          }
          return !1
        },
        Pt(VV) {
          try {
            null == Vp || Vp.sessionStorage.removeItem(VV)
          } catch (VV) {
            wS.Lt(VV)
          }
        }
      };
      Wp.DEBUG = !1, Wp.LIB_VERSION = "1.438.7", Wp.LIB_NAME = "web";
      var nS = Wp,
        eS = class {
          constructor(VV) {
            if (!VV.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = VV.get_property.bind(VV), this.Nt = VV.persistence.set_property.bind(VV.persistence)
          }
          trackSize(VV, XV) {
            this.Nt(yf, {
              sessionId: VV,
              size: this.currentTrackedSize(VV) + XV
            })
          }
          currentTrackedSize(VV) {
            const XV = this.Ft(yf);
            return cp(PV = XV) && kp(PV.sessionId) && wp(PV.size) && XV.sessionId === VV ? XV.size : 0;
            var PV
          }
        };

      function sS(VV, XV) {
        return function(VV) {
          let XV = 0;
          for (let PV = 0; VV.length > PV; PV++) XV = (XV << 5) - XV + VV.charCodeAt(PV), XV |= 0;
          return Math.abs(XV)
        }(VV) % 100 < sp(100 * XV, 0, 100, ap)
      }
      const YS = (VV, XV) => {
          if (!(VV => {
              try {
                new RegExp(VV)
              } catch (VV) {
                return !1
              }
              return !0
            })(XV)) return !1;
          try {
            return new RegExp(XV).test(VV)
          } catch (VV) {
            return !1
          }
        },
        US = VV => VV.toLowerCase(),
        CS = {
          exact: (VV, XV) => XV.some((XV => VV.some((VV => XV === VV)))),
          is_not: (VV, XV) => XV.every((XV => VV.every((VV => XV !== VV)))),
          regex: (VV, XV) => XV.some((XV => VV.some((VV => YS(XV, VV))))),
          not_regex: (VV, XV) => XV.every((XV => VV.every((VV => !YS(XV, VV))))),
          icontains: (VV, XV) => XV.map(US).some((XV => VV.map(US).some((VV => XV.includes(VV))))),
          not_icontains: (VV, XV) => XV.map(US).every((XV => VV.map(US).every((VV => !XV.includes(VV))))),
          gt: (VV, XV) => XV.some((XV => {
            const PV = parseFloat(XV);
            return !isNaN(PV) && VV.some((VV => PV > parseFloat(VV)))
          })),
          lt: (VV, XV) => XV.some((XV => {
            const PV = parseFloat(XV);
            return !isNaN(PV) && VV.some((VV => PV < parseFloat(VV)))
          }))
        },
        lS = new Set(["is_not", "not_icontains", "not_regex"]);

      function ES(VV, XV, PV) {
        return !VV || 0 === VV.length || VV.every((VV => {
          const tV = "person" === VV.type ? PV : XV,
            pV = null == tV ? void 0 : tV[VV.key],
            fV = VV.operator || "exact";
          if (bp(pV) || Lp(pV)) return lS.has(fV);
          const IV = CS[fV];
          return !!IV && !bp(VV.value) && !Lp(VV.value) && IV(jp(VV.value) ? VV.value.map(String) : [String(VV.value)], jp(pV) ? pV.map(String) : [String(pV)])
        }))
      }
      const OS = ip("[SessionRecording]");

      function FS(VV, XV) {
        return XV ? VV : "!" + VV
      }

      function KS(VV, XV) {
        return VV === XV || VV !== "!" + XV && null
      }
      var rS = class {
          constructor(VV, XV, PV, tV, pV, fV, IV) {
            this._instance = VV, this.Y = XV, this.tt = PV, this.et = tV, this.qt = pV, this.jt = fV, this.Bt = IV, this.zt = null, this.Ht = WI
          }
          onRemoteConfig(VV) {
            this.zt = wp(VV.sampleRate) ? VV.sampleRate : null, "any" === VV.triggerMatchType ? (this.Ut = new YI([this.tt, this.Y]), this.Ht = rI) : (this.Ut = new UI([this.tt, this.Y]), this.Ht = WI), this._instance.register_for_session({
              [XI]: VV.triggerMatchType
            }), this.Y.onConfig(VV), this.tt.onConfig(VV), this.et.onConfig(VV, ((VV, XV) => {
              this.qt("linked_flag_matched", {
                flag: VV,
                variant: XV
              }), this.Bt()
            }))
          }
          getStatus(VV) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: VV.isSampled,
              rrwebError: VV.rrwebError,
              urlTriggerMatching: VV.urlTriggerMatching,
              eventTriggerMatching: VV.eventTriggerMatching,
              linkedFlagMatching: VV.linkedFlagMatching,
              sessionId: VV.sessionId
            })
          }
          getMinimumDuration(VV) {
            const XV = this._instance.get_property("$session_recording_remote_config"),
              PV = null == XV ? void 0 : XV.minimumDurationMilliseconds;
            return wp(PV) ? PV : null
          }
          checkUrlTriggers(VV, XV, PV, tV) {
            this.Y.checkUrlTriggerConditions(XV, PV, tV, VV)
          }
          setupEventTriggerListeners(VV, XV, PV) {
            if (0 !== this.tt.K.length && Tp(this.Wt)) return this.Wt = VV((VV => {
              try {
                this.tt.checkEventTriggerConditions(VV.event, PV, XV)
              } catch (VV) {
                OS.error("Could not activate event trigger", VV)
              }
            })), this.Wt
          }
          makeSamplingDecisions(VV) {
            var XV;
            const PV = this.zt;
            var tV, pV;
            if (!wp(PV)) return null === (tV = this._instance.persistence) || void 0 === tV || tV.unregister("$session_is_sampled"), void(null === (pV = this._instance.persistence) || void 0 === pV || pV.unregister("$replay_sample_rate"));
            const fV = this._instance.get_property(Jf),
              IV = this._instance.get_property("$replay_sample_rate"),
              SV = KS(fV, VV),
              gV = wp(IV) && IV !== PV,
              jV = bp(IV) && fV === VV,
              ZV = gV || jV || !np(SV),
              cV = ZV ? sS(VV, PV) : SV;
            ZV && (cV ? this.qt("sampled") : OS.warn(`Sample rate (${PV}) has determined that this sessionId (${VV}) will not be sent to the server.`)), null === (XV = this._instance.persistence) || void 0 === XV || XV.register({
              $session_is_sampled: FS(VV, cV),
              $replay_sample_rate: Lp(IV) && fV === VV ? null : PV
            })
          }
          ensureSamplingDecision(VV) {
            if (!wp(this.zt)) return;
            const XV = this._instance.get_property(Jf);
            np(KS(XV, VV)) || this.makeSamplingDecisions(VV)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var VV, XV, PV, tV, pV;
            null === (VV = this._instance.persistence) || void 0 === VV || VV.unregister("$session_recording_event_trigger_activated_session"), null === (XV = this._instance.persistence) || void 0 === XV || XV.unregister("$session_recording_url_trigger_activated_session"), null === (PV = this._instance.persistence) || void 0 === PV || PV.unregister("$session_is_sampled"), null === (tV = this._instance.persistence) || void 0 === tV || tV.unregister("$replay_sample_rate"), null === (pV = this._instance.persistence) || void 0 === pV || pV.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(VV) {}
          hasPendingTriggers(VV) {
            var XV;
            return (null === (XV = this.Ut) || void 0 === XV ? void 0 : XV.triggerStatus(VV)) === LI
          }
          getPendingTriggerConditions(VV) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(VV)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(VV)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((VV => {
              let {
                status: XV
              } = VV;
              return XV === LI
            })).map((VV => {
              let {
                label: XV
              } = VV;
              return XV
            }))
          }
          stop() {
            var VV;
            null === (VV = this.Wt) || void 0 === VV || VV.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        WS = class {
          constructor(VV, XV, PV, tV, pV) {
            this._instance = VV, this.Y = XV, this.qt = PV, this.Vt = tV, this.Bt = pV, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(VV) {
            VV.triggerGroups && 0 !== VV.triggerGroups.length ? (this.Jt(VV.triggerGroups), this._instance.register_for_session({
              [XI]: "v2_trigger_groups",
              [PI]: VV.triggerGroups.length
            }), this.Y.onConfig(VV)) : OS.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(VV) {
            return function(VV) {
              if (VV.rrwebError) return bI;
              if (!VV.receivedFlags) return ZI;
              if (!VV.isRecordingEnabled) return SI;
              if (VV.urlTriggerMatching.urlBlocked) return cI;
              const XV = VV.triggerGroupMatchers,
                PV = VV.triggerGroupSamplingResults;
              if (0 === XV.length) return SI;
              let tV = !1,
                pV = !1;
              for (const fV of XV) {
                const XV = fV.triggerStatus(VV.sessionId);
                if ("trigger_activated" === XV) {
                  const VV = fV.group.id,
                    XV = PV.get(VV);
                  bp(XV) ? ap.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: VV
                  }) : !0 === XV && (pV = !0)
                } else "trigger_pending" === XV && (tV = !0)
              }
              return pV ? gI : tV ? ZI : SI
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: VV.isSampled,
              rrwebError: VV.rrwebError,
              urlTriggerMatching: VV.urlTriggerMatching,
              eventTriggerMatching: VV.eventTriggerMatching,
              linkedFlagMatching: VV.linkedFlagMatching,
              sessionId: VV.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(VV.sessionId)
            })
          }
          getMinimumDuration(VV) {
            let XV = null;
            for (const PV of this.Gt)
              if ("trigger_activated" === PV.triggerStatus(VV)) {
                const VV = PV.group.minDurationMs;
                wp(VV) && (Lp(XV) || XV > VV) && (XV = VV)
              } return XV
          }
          checkUrlTriggers(VV, XV, PV, tV) {
            this.Y.checkUrlBlocklist(XV, PV);
            for (const pV of this.Gt) pV.checkUrlTriggerConditions(XV, PV, (XV => {
              this.Kt(pV, void 0) && (pV.activateTrigger(XV, VV), this.updateActiveTriggers(VV), this.Bt(XV))
            }), VV)
          }
          setupEventTriggerListeners(VV, XV, PV) {
            return this.Wt = VV((VV => {
              var PV;
              if (this.Zt) return OS.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (PV = this.Wt) || void 0 === PV || PV.call(this), void(this.Wt = void 0);
              try {
                for (const PV of this.Gt) PV.checkEventTriggerConditions(VV.event, (tV => {
                  if (!this.Kt(PV, VV.properties)) return;
                  const pV = (PV.group.conditions.events || []).filter((XV => XV.name === VV.event)),
                    fV = this._instance.get_property(Jp);
                  pV.some((XV => !XV.properties || 0 === XV.properties.length || ES(XV.properties, VV.properties, fV))) && (PV.activateTrigger(tV, XV), this.updateActiveTriggers(XV), this.Bt(tV))
                }), XV)
              } catch (VV) {
                OS.error("Could not activate event trigger for trigger groups", VV)
              }
            })), this.Wt
          }
          makeSamplingDecisions(VV) {
            for (const PV of this.Gt) {
              var XV;
              const tV = PV.group,
                pV = tV.id,
                fV = tV.sampleRate,
                IV = "$posthog_sr_group_sampling_" + pV,
                SV = this._instance.get_property(IV);
              let gV = null,
                jV = !1,
                ZV = !1,
                cV = !1;
              if (cp(SV)) {
                const XV = SV.sessionId,
                  PV = SV.sampleRate,
                  tV = SV.sampled;
                jV = "string" == typeof XV && XV !== VV, ZV = wp(PV) && PV !== fV, gV = XV === VV && wp(PV) && PV === fV && np(tV) ? tV : null
              } else gV = SV === VV || null, jV = "string" == typeof SV && SV !== VV, cV = SV === VV;
              const bV = jV || ZV || cV || !np(gV),
                kV = bV ? sS(VV + pV, fV) : gV;
              bV && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: pV,
                group_name: tV.name,
                sampleRate: fV,
                isSampled: kV
              }), this.Qt.set(pV, kV), null === (XV = this._instance.persistence) || void 0 === XV || XV.register({
                [IV]: {
                  sessionId: VV,
                  sampleRate: fV,
                  sampled: kV
                }
              })
            }
            this.updateActiveTriggers(VV)
          }
          ensureSamplingDecision(VV) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var VV, XV, PV;
            null === (VV = this._instance.persistence) || void 0 === VV || VV.unregister("$session_is_sampled"), null === (XV = this._instance.persistence) || void 0 === XV || XV.unregister("$replay_sample_rate"), null === (PV = this._instance.persistence) || void 0 === PV || PV.unregister("$session_past_minimum_duration");
            for (const IV of this.Gt) {
              var tV, pV, fV;
              const VV = IV.group.id;
              null === (tV = this._instance.persistence) || void 0 === tV || tV.unregister("$posthog_sr_group_event_trigger_" + VV), null === (pV = this._instance.persistence) || void 0 === pV || pV.unregister("$posthog_sr_group_url_trigger_" + VV), null === (fV = this._instance.persistence) || void 0 === fV || fV.unregister("$posthog_sr_group_sampling_" + VV)
            }
          }
          updateActiveTriggers(VV) {
            const XV = [];
            for (const PV of this.Gt) {
              const tV = PV.group,
                pV = tV.id,
                fV = "trigger_activated" === PV.triggerStatus(VV),
                IV = !0 === this.Qt.get(pV);
              fV && XV.push({
                id: pV,
                name: tV.name,
                matched: !0,
                sampled: IV
              })
            }
            this._instance.register_for_session({
              [mf]: XV
            })
          }
          hasPendingTriggers(VV) {
            for (const XV of this.Gt)
              if ("trigger_pending" === XV.triggerStatus(VV)) return !0;
            return !1
          }
          getPendingTriggerConditions(VV) {
            return this.Gt.flatMap((XV => "trigger_pending" !== XV.triggerStatusNoSideEffects(VV) ? [] : XV.getPendingTriggerConditions(VV).map((VV => `trigger group "${XV.group.name}": ${VV}`))))
          }
          stop() {
            var VV;
            null === (VV = this.Wt) || void 0 === VV || VV.call(this), this.Wt = void 0, this.Gt.forEach((VV => VV.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(VV, XV) {
            const PV = VV.group.conditions.properties;
            return !PV || 0 === PV.length || ES(PV, XV, this._instance.get_property(Jp))
          }
          Jt(VV) {
            this.Gt.forEach((VV => VV.stop())), this.Gt = [], this.Qt.clear();
            for (const XV of VV) {
              const VV = new KI(this._instance, XV, ((VV, PV) => {
                this.qt("linked_flag_matched", {
                  flag: VV,
                  variant: PV,
                  group_id: XV.id,
                  group_name: XV.name
                }), this.Bt()
              }));
              this.Gt.push(VV)
            }
          }
        };
      const dS = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        aS = 1e5,
        iS = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        zS = [],
        uS = () => !1,
        vS = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        DS = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        BS = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        QS = "Accommodation AdministrativeArea Country Place State".split(" "),
        oS = {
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
            potentialAction: DS,
            publisher: BS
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
            item: zS
          },
          Offer: {
            seller: BS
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
            manufacturer: BS,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: BS,
            areaServed: QS,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: zS
          }
        },
        hS = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), oS.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), oS.Event],
          [BS, oS.Organization],
          [QS, oS.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), oS.Product]
        ];

      function qS(VV, XV) {
        return Sp.call(VV, XV) ? VV[XV] : void 0
      }

      function GS(VV) {
        const XV = typeof VV;
        return Lp(VV) || "string" === XV || "number" === XV || "boolean" === XV
      }

      function JS(VV, XV) {
        return XV && function(VV) {
          return kp(VV) && /^(https?:\/\/|\/|\.\.?\/)/i.test(VV.trim())
        }(VV) ? XV(VV.trim()) || void 0 : VV
      }

      function NS(VV, XV) {
        return jp(VV) && VV.every(GS) ? VV.map((VV => JS(VV, XV))).filter((VV => !bp(VV))) : GS(VV) ? JS(VV, XV) : void 0
      }

      function RS(VV, XV) {
        if ("string" != typeof VV) return;
        const PV = VV.trim(),
          tV = PV.indexOf("#"),
          pV = 0 > tV ? PV : PV.slice(tV + 1);
        if (pV && !(0 > tV && (/^[a-z][a-z\d+.-]*:/i.test(PV) || PV.includes("/") || PV.includes("?")))) try {
          return XV(pV) ? pV : void 0
        } catch (VV) {
          return
        }
      }

      function MS(VV) {
        if (Sp.call(oS, VV)) return oS[VV];
        for (const [XV, PV] of hS)
          if (XV.includes(VV)) return PV
      }

      function AS(VV, XV, PV) {
        Object.defineProperty(VV, XV, {
          configurable: !0,
          enumerable: !0,
          value: PV,
          writable: !0
        })
      }

      function yS(VV, XV, PV, tV) {
        if (jp(VV)) {
          const pV = VV.map((VV => yS(VV, XV, PV, tV))).filter((VV => !bp(VV)));
          return pV.length ? pV : void 0
        }
        return xS(VV, XV, PV, tV) || void 0
      }

      function xS(VV, XV, PV, tV) {
        if (!cp(VV) || ! function(VV) {
            return VV.remainingNodes ? (VV.remainingNodes--, !0) : (VV.exceeded = !0, !1)
          }(PV)) return null;
        const pV = qS(VV, "@type"),
          fV = function(VV) {
            const XV = new Set,
              PV = "string" == typeof VV ? [VV] : jp(VV) ? VV : [],
              tV = [];
            for (const pV of PV) {
              if ("string" != typeof pV) continue;
              const VV = pV.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= VV.length && iS.test(VV) && !XV.has(VV) && (XV.add(VV), tV.push(VV), 20 === tV.length)) break
            }
            return tV
          }(pV),
          IV = fV.filter((VV => !!MS(VV) && (!tV || !tV.length || tV.includes(VV)))),
          SV = {};
        for (const jV of vS) {
          const tV = "@type" === jV ? fV.length ? "string" == typeof pV ? fV[0] : fV : void 0 : "@id" === jV ? RS(qS(VV, jV), XV) : NS(qS(VV, jV), PV.maskUrl);
          bp(tV) || AS(SV, jV, tV)
        }
        for (const jV of IV) {
          const tV = MS(jV);
          for (const pV of Object.keys(tV)) {
            const fV = qS(VV, pV),
              IV = tV[pV];
            if (!0 === IV) {
              const VV = NS(fV, PV.maskUrl);
              bp(VV) || AS(SV, pV, VV)
            } else {
              const VV = yS(fV, XV, PV, IV);
              bp(VV) || AS(SV, pV, VV)
            }
          }
        }
        const gV = yS(qS(VV, "@graph"), XV, PV);
        return bp(gV) || AS(SV, "@graph", gV), Object.keys(SV).length ? SV : null
      }

      function HS(VV, XV, PV) {
        if (!cp(VV)) return null;
        const pV = qS(VV, "@context");
        if ("string" != typeof pV || !/^https?:\/\/schema\.org\/?$/.test(pV)) return null;
        const fV = xS(VV, XV, PV);
        return fV ? tV({
          "@context": "https://schema.org"
        }, fV) : null
      }

      function mS(VV) {
        var XV;
        return "SCRIPT" === VV.nodeName && "application/ld+json" === (null === (XV = VV.getAttribute("type")) || void 0 === XV ? void 0 : XV.trim().toLowerCase())
      }

      function Vg(VV, XV, PV) {
        if ("string" == typeof XV ? VV.classList.contains(XV) : XV && Array.from(VV.classList).some((VV => (XV.lastIndex = 0, XV.test(VV))))) return !0;
        try {
          return !!PV && VV.matches(PV)
        } catch (VV) {
          return !1
        }
      }

      function Xg(VV, XV, PV) {
        for (let tV = VV; tV;) {
          if (Vg(tV, XV, PV)) return !0;
          const VV = tV.parentNode;
          tV = tV.parentElement || (VV && VV.nodeType === VV.DOCUMENT_FRAGMENT_NODE ? VV.host : null)
        }
        return !1
      }

      function Pg(VV) {
        return mS(VV) ? [VV] : VV.nodeType !== VV.ELEMENT_NODE ? [] : Array.from(VV.querySelectorAll("script")).filter(mS)
      }

      function tg(VV) {
        return cp(VV) ? VV.network_timing : VV
      }
      const pg = ip("[SessionRecording]"),
        fg = [1, 2, 3, 4, 5, 6, 7, 12],
        Ig = VV => ({
          rrwebMethod: VV,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function Sg() {
        var VV;
        return null == fp || null === (VV = fp.__PosthogExtensions__) || void 0 === VV ? void 0 : VV.rrweb
      }

      function gg() {
        var VV;
        return null === (VV = Sg()) || void 0 === VV ? void 0 : VV.record
      }

      function jg(VV) {
        try {
          return JSON.stringify(VV)
        } catch (XV) {
          if (XV instanceof RangeError) throw XV;
          return JSON.stringify(VV, dI())
        }
      }

      function Zg(VV) {
        return kS(function(VV, XV) {
          void 0 === XV && (XV = {});
          var PV = function() {
              var VV = 4294967295;
              return {
                p(XV) {
                  for (var PV = VV, tV = 0; XV.length > tV; ++tV) PV = cS[255 & PV ^ XV[tV]] ^ PV >>> 8;
                  VV = PV
                },
                d: () => 4294967295 ^ VV
              }
            }(),
            tV = VV.length;
          PV.p(VV);
          var pV, fV, IV, SV, gV = (SV = 10 + ((pV = XV).filename && pV.filename.length + 1 || 0), function(VV, XV, PV, tV, pV, fV) {
              var IV = VV.length,
                SV = new uI(tV + IV + 5 * (1 + Math.floor(IV / 7e3)) + 8),
                gV = SV.subarray(tV, SV.length - 8),
                jV = 0;
              if (!XV || 8 > IV)
                for (var ZV = 0; IV >= ZV; ZV += 65535) {
                  var cV = ZV + 65535;
                  IV > cV ? jV = gS(gV, jV, VV.subarray(ZV, cV)) : (gV[ZV] = fV, jV = gS(gV, jV, VV.subarray(ZV, IV)))
                } else {
                  for (var bV = ZS[XV - 1], kV = bV >>> 13, LV = 8191 & bV, TV = (1 << PV) - 1, wV = new vI(32768), nV = new vI(TV + 1), eV = Math.ceil(PV / 3), sV = 2 * eV, YV = function(XV) {
                      return (VV[XV] ^ VV[XV + 1] << eV ^ VV[XV + 2] << sV) & TV
                    }, UV = new DI(25e3), CV = new vI(288), lV = new vI(32), EV = 0, OV = 0, FV = (ZV = 0, 0), KV = 0, rV = 0; IV > ZV; ++ZV) {
                    var WV = YV(ZV),
                      dV = 32767 & ZV,
                      aV = nV[WV];
                    if (wV[dV] = aV, nV[WV] = dV, ZV >= KV) {
                      var iV = IV - ZV;
                      if ((EV > 7e3 || FV > 24576) && iV > 423) {
                        jV = jS(VV, gV, 0, UV, CV, lV, OV, FV, rV, ZV - rV, jV), FV = EV = OV = 0, rV = ZV;
                        for (var zV = 0; 286 > zV; ++zV) CV[zV] = 0;
                        for (zV = 0; 30 > zV; ++zV) lV[zV] = 0
                      }
                      var uV = 2,
                        vV = 0,
                        DV = LV,
                        BV = dV - aV & 32767;
                      if (iV > 2 && WV == YV(ZV - BV))
                        for (var QV = Math.min(kV, iV) - 1, oV = Math.min(32767, ZV), hV = Math.min(258, iV); oV >= BV && --DV && dV != aV;) {
                          if (VV[ZV + uV] == VV[ZV + uV - BV]) {
                            for (var qV = 0; hV > qV && VV[ZV + qV] == VV[ZV + qV - BV]; ++qV);
                            if (qV > uV) {
                              if (uV = qV, vV = BV, qV > QV) break;
                              var GV = Math.min(BV, qV - 2),
                                JV = 0;
                              for (zV = 0; GV > zV; ++zV) {
                                var NV = ZV - BV + zV + 32768 & 32767,
                                  RV = NV - wV[NV] + 32768 & 32767;
                                RV > JV && (JV = RV, aV = NV)
                              }
                            }
                          }
                          BV += (dV = aV) - (aV = wV[dV]) + 32768 & 32767
                        }
                      if (vV) {
                        UV[FV++] = 268435456 | GI[uV] << 18 | JI[vV];
                        var MV = 31 & GI[uV],
                          AV = 31 & JI[vV];
                        OV += BI[MV] + QI[AV], ++CV[257 + MV], ++lV[AV], KV = ZV + uV, ++EV
                      } else UV[FV++] = VV[ZV], ++CV[VV[ZV]]
                    }
                  }
                  jV = jS(VV, gV, fV, UV, CV, lV, OV, FV, rV, ZV - rV, jV)
                }
              return XS(SV, 0, tV + VS(jV) + 8)
            }(fV = VV, null == (IV = XV).level ? 6 : IV.level, null == IV.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(fV.length)))) : 12 + IV.mem, SV, 0, !0)),
            jV = gV.length;
          return function(VV, XV) {
            var PV = XV.filename;
            if (VV[0] = 31, VV[1] = 139, VV[2] = 8, VV[8] = 2 > XV.level ? 4 : 9 == XV.level ? 2 : 0, VV[9] = 3, 0 != XV.mtime && bS(VV, 4, Math.floor(new Date(XV.mtime || Date.now()) / 1e3)), PV) {
              VV[3] = 8;
              for (var tV = 0; PV.length >= tV; ++tV) VV[tV + 10] = PV.charCodeAt(tV)
            }
          }(gV, XV), bS(gV, jV - 8, PV.d()), bS(gV, jV - 4, tV), gV
        }(function(VV) {
          var XV = VV.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(VV);
          for (var PV = new uI(VV.length + (VV.length >>> 1)), tV = 0, pV = function(VV) {
              PV[tV++] = VV
            }, fV = 0; XV > fV; ++fV) {
            if (tV + 5 > PV.length) {
              var IV = new uI(tV + 8 + (XV - fV << 1));
              IV.set(PV), PV = IV
            }
            var SV = VV.charCodeAt(fV);
            128 > SV ? pV(SV) : 2048 > SV ? (pV(192 | SV >>> 6), pV(128 | 63 & SV)) : SV > 55295 && 57344 > SV ? (pV(240 | (SV = 65536 + (1047552 & SV) | 1023 & VV.charCodeAt(++fV)) >>> 18), pV(128 | SV >>> 12 & 63), pV(128 | SV >>> 6 & 63), pV(128 | 63 & SV)) : (pV(224 | SV >>> 12), pV(128 | SV >>> 6 & 63), pV(128 | 63 & SV))
          }
          return XS(PV, 0, tV)
        }(jg(VV))), !0)
      }

      function cg(VV) {
        return bg.apply(this, arguments)
      }

      function bg() {
        return bg = fV((function*(VV) {
          const XV = yield function(VV) {
            return Kp.apply(this, arguments)
          }(jg(VV), nS.DEBUG, {
            rethrow: !0
          });
          return kS(new Uint8Array(yield XV.arrayBuffer()), !0)
        })), bg.apply(this, arguments)
      }
      let kg, Lg;
      const Tg = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let wg = !1;

      function ng(VV) {
        var XV;
        return jp(VV) && 0 === VV.length ? (kg = null !== (XV = kg) && void 0 !== XV ? XV : Zg([]), kg) : Zg(VV)
      }

      function eg(VV) {
        return sg.apply(this, arguments)
      }

      function sg() {
        return (sg = fV((function*(VV) {
          var XV;
          return jp(VV) && 0 === VV.length ? kg || (Lg = null !== (XV = Lg) && void 0 !== XV ? XV : cg([]).then((VV => (kg = VV, VV))).catch((VV => {
            throw kg = void 0, Lg = void 0, VV
          })), Lg) : cg(VV)
        }))).apply(this, arguments)
      }

      function Yg(VV) {
        return Tg && !wg && function(VV) {
          return 2 === VV.type || 3 === VV.type && (0 === VV.data.source || 8 === VV.data.source)
        }(VV)
      }

      function Ug(VV) {
        return {
          event: VV,
          size: iI(VV)
        }
      }

      function Cg(VV, XV) {
        return tV(tV({}, VV), {}, {
          data: XV,
          cv: "2024-10"
        })
      }

      function lg(VV, XV) {
        return tV(tV({}, VV), {}, {
          cv: "2024-10",
          data: tV(tV({}, VV.data), XV)
        })
      }

      function Eg(VV) {
        try {
          if (2 === VV.type) return Ug(Cg(VV, Zg(VV.data)));
          if (3 === VV.type && 0 === VV.data.source) return Ug(lg(VV, {
            texts: ng(VV.data.texts),
            attributes: ng(VV.data.attributes),
            removes: ng(VV.data.removes),
            adds: ng(VV.data.adds)
          }));
          if (3 === VV.type && 8 === VV.data.source) return Ug(lg(VV, {
            adds: VV.data.adds ? Zg(VV.data.adds) : void 0,
            removes: VV.data.removes ? Zg(VV.data.removes) : void 0
          }))
        } catch (VV) {
          pg.warn("could not compress event - will use uncompressed event", VV)
        }
        return {
          event: VV,
          size: aI(VV)
        }
      }

      function Og() {
        return (Og = fV((function*(VV) {
          try {
            if (2 === VV.type) return Ug(Cg(VV, yield cg(VV.data)));
            if (3 === VV.type && 0 === VV.data.source) {
              const [XV, PV, tV, pV] = yield Promise.all([eg(VV.data.texts), eg(VV.data.attributes), eg(VV.data.removes), eg(VV.data.adds)]);
              return Ug(lg(VV, {
                texts: XV,
                attributes: PV,
                removes: tV,
                adds: pV
              }))
            }
            if (3 === VV.type && 8 === VV.data.source) {
              const [XV, PV] = yield Promise.all([VV.data.adds ? cg(VV.data.adds) : void 0, VV.data.removes ? cg(VV.data.removes) : void 0]);
              return Ug(lg(VV, {
                adds: XV,
                removes: PV
              }))
            }
          } catch (XV) {
            return (VV => {
              if (!VV || "object" != typeof VV) return !1;
              const XV = "name" in VV ? String(VV.name) : "";
              return (VV => !(!VV || "object" != typeof VV) && "NotReadableError" === ("name" in VV ? String(VV.name) : ""))(VV) || XV === Cp
            })(XV) && (wg = !0), pg.warn("could not compress event asynchronously - trying synchronous compression", XV), Eg(VV)
          }
          return {
            event: VV,
            size: aI(VV)
          }
        }))).apply(this, arguments)
      }

      function Fg(VV, XV) {
        return 5 === VV.type && VV.data.tag === XV
      }

      function Kg(VV) {
        return Fg(VV, "sessionIdle")
      }

      function rg(VV) {
        return Fg(VV, "$session_ending")
      }

      function Wg(VV) {
        return Fg(VV, "$session_starting")
      }
      var dg = class {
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
          return KS(this._instance.get_property(Jf), this.sessionId)
        }
        get zt() {
          var VV;
          const XV = null === (VV = this.ne) || void 0 === VV ? void 0 : VV.sampleRate;
          return wp(XV) ? XV : null
        }
        get ie() {
          var VV, XV;
          return null !== (VV = null === (XV = this.re) || void 0 === XV ? void 0 : XV.getMinimumDuration(this.sessionId)) && void 0 !== VV ? VV : null
        }
        constructor(VV, XV) {
          this._instance = VV, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (VV, XV, PV) => {
            var tV, pV, fV, IV;
            if (!PV) return;
            if (VV === this.Xt && XV === this.je) return;
            const SV = !PV.noSessionId && (PV.activityTimeout || PV.sessionPastMaximumLength),
              gV = this.Xt,
              jV = this.je;
            var ZV;
            if (SV && this.Vt("$session_ending", {
                currentSessionId: gV,
                currentWindowId: jV,
                nextSessionId: VV,
                nextWindowId: XV,
                changeReason: PV,
                lastActivityTimestamp: this.le,
                flushed_size: null === (ZV = this.Be) || void 0 === ZV ? void 0 : ZV.currentTrackedSize(gV)
              }), null === (tV = this._instance.persistence) || void 0 === tV || tV.unregister("$debug_first_full_snapshot_timestamp"), null === (pV = Sg()) || void 0 === pV || null === (fV = pV.resetMaxDepthState) || void 0 === fV || fV.call(pV), this.Vt("$session_id_change", {
                sessionId: VV,
                windowId: XV,
                changeReason: PV
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === VV && this.je === XV)) {
              const XV = this.Xt !== VV && !1 !== this.de;
              this.de = "unknown", this.He(XV)
            }
            SV && this.Vt("$session_starting", {
              previousSessionId: gV,
              previousWindowId: jV,
              nextSessionId: VV,
              nextWindowId: XV,
              changeReason: PV,
              lastActivityTimestamp: this.le
            }), null === (IV = this.re) || void 0 === IV || IV.makeSamplingDecisions(VV)
          }, this.Ue = !1, this.We = () => {
            var VV;
            return (null === (VV = this._instance.persistence) || void 0 === VV ? void 0 : VV.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var VV, XV;
            if (0 === this.Rt.data.length) return null;
            const PV = null === (VV = this.Rt.data[0]) || void 0 === VV ? void 0 : VV.timestamp,
              tV = null === (XV = this.Rt.data[this.Rt.data.length - 1]) || void 0 === XV ? void 0 : XV.timestamp;
            return wp(PV) && wp(tV) ? tV - PV : null
          }, this.Ge = () => {
            var VV, XV;
            const PV = this.ie;
            if (!wp(PV)) return !1;
            if (null === (VV = null === (XV = this._instance.config.session_recording) || void 0 === XV ? void 0 : XV.strictMinimumDuration) || void 0 === VV || !VV) {
              const VV = this.Qe;
              return wp(VV) && VV >= 0 && PV > VV
            }
            if (this.We()) return !1;
            const tV = this.Ve();
            return !!Lp(tV) || PV > tV || (null === (pV = this._instance.persistence) || void 0 === pV || pV.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var pV
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == Pp ? void 0 : Pp.visibilityState) && ("visible" === Pp.visibilityState && (this.Je = !0), this.Vt("window " + Pp.visibilityState, {}))
          }, this.Je = null == XV || XV;
          const {
            sessionId: PV,
            windowId: tV,
            sessionStartTimestamp: pV
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = PV, this.je = tV, this._sessionStartTimestamp = pV, this.et = new OI(this._instance), this.Y = new EI(this._instance), this.tt = new FI(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || pg.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new eS(this._instance)
        }
        setDocumentWasEverVisible(VV) {
          VV && (this.Je = !0)
        }
        get ln() {
          var VV, XV, PV, tV, pV, fV, IV, SV, gV;
          const jV = null === (VV = this.ne) || void 0 === VV ? void 0 : VV.masking,
            ZV = {
              maskAllInputs: null === (XV = this._instance.config.session_recording) || void 0 === XV ? void 0 : XV.maskAllInputs,
              maskTextSelector: null === (PV = this._instance.config.session_recording) || void 0 === PV ? void 0 : PV.maskTextSelector,
              blockSelector: null === (tV = this._instance.config.session_recording) || void 0 === tV ? void 0 : tV.blockSelector,
              maskAllElementAttributes: null === (pV = this._instance.config.session_recording) || void 0 === pV ? void 0 : pV.maskAllElementAttributes
            },
            cV = null !== (fV = null == ZV ? void 0 : ZV.maskAllInputs) && void 0 !== fV ? fV : null == jV ? void 0 : jV.maskAllInputs,
            bV = null !== (IV = null == ZV ? void 0 : ZV.maskTextSelector) && void 0 !== IV ? IV : null == jV ? void 0 : jV.maskTextSelector,
            kV = null !== (SV = null == ZV ? void 0 : ZV.blockSelector) && void 0 !== SV ? SV : null == jV ? void 0 : jV.blockSelector,
            LV = null !== (gV = null == ZV ? void 0 : ZV.maskAllElementAttributes) && void 0 !== gV ? gV : null == jV ? void 0 : jV.maskAllElementAttributes;
          return bp(cV) && bp(bV) && bp(kV) && bp(LV) ? void 0 : {
            maskAllInputs: null == cV || cV,
            maskTextSelector: bV,
            blockSelector: kV,
            maskAllElementAttributes: LV
          }
        }
        un() {
          var VV;
          if (this.xe) return;
          const XV = null === (VV = this.ne) || void 0 === VV ? void 0 : VV.masking;
          if (Tp(XV)) return;
          const PV = this._instance.config.session_recording,
            tV = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((VV => {
              const tV = null == PV ? void 0 : PV[VV],
                pV = XV[VV];
              return !bp(tV) && tV !== pV
            }));
          0 !== tV.length && (this.xe = !0, pg.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + tV.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == PV ? void 0 : PV.maskAllInputs,
              maskTextSelector: null == PV ? void 0 : PV.maskTextSelector,
              blockSelector: null == PV ? void 0 : PV.blockSelector,
              maskAllElementAttributes: null == PV ? void 0 : PV.maskAllElementAttributes
            },
            project: XV
          }))
        }
        get cn() {
          var VV;
          return sp(null === (VV = this._instance.config.session_recording.canvasCapture) || void 0 === VV ? void 0 : VV.resolutionScale, .1, 1, ip("canvas recording resolution scale"), 1)
        }
        get dn() {
          var VV, XV, PV, tV, pV, fV, IV;
          const SV = this._instance.config.session_recording.captureCanvas,
            gV = null === (VV = this.ne) || void 0 === VV ? void 0 : VV.canvasRecording,
            jV = null !== (XV = null !== (PV = null == SV ? void 0 : SV.recordCanvas) && void 0 !== PV ? PV : null == gV ? void 0 : gV.enabled) && void 0 !== XV && XV,
            ZV = null !== (tV = null !== (pV = null == SV ? void 0 : SV.canvasFps) && void 0 !== pV ? pV : null == gV ? void 0 : gV.fps) && void 0 !== tV ? tV : 4;
          let cV = null !== (fV = null !== (IV = null == SV ? void 0 : SV.canvasQuality) && void 0 !== IV ? IV : null == gV ? void 0 : gV.quality) && void 0 !== fV ? fV : .4;
          if ("string" == typeof cV) {
            const VV = parseFloat(cV);
            cV = isNaN(VV) ? .4 : VV
          }
          return {
            enabled: jV,
            fps: sp(ZV, 0, 12, ip("canvas recording fps"), 4),
            quality: sp(cV, 0, 1, ip("canvas recording quality"), .4)
          }
        }
        get hn() {
          var VV;
          const XV = !!(null === (VV = this.ne) || void 0 === VV ? void 0 : VV.consoleLogRecordingEnabled),
            PV = this._instance.config.enable_recording_console_log;
          return null != PV ? PV : XV
        }
        get Sc() {
          var VV, XV, PV;
          const tV = null === (VV = this.ne) || void 0 === VV ? void 0 : VV.networkPayloadCapture,
            pV = {
              recordHeaders: null === (XV = this._instance.config.session_recording) || void 0 === XV ? void 0 : XV.recordHeaders,
              recordBody: null === (PV = this._instance.config.session_recording) || void 0 === PV ? void 0 : PV.recordBody
            },
            fV = (null == pV ? void 0 : pV.recordHeaders) || (null == tV ? void 0 : tV.recordHeaders),
            IV = (null == pV ? void 0 : pV.recordBody) || (null == tV ? void 0 : tV.recordBody),
            SV = tg(this._instance.config.capture_performance),
            gV = tg(null == tV ? void 0 : tV.capturePerformance),
            jV = !!(np(SV) ? SV : gV);
          return fV || IV || jV ? {
            recordHeaders: fV,
            recordBody: IV,
            recordPerformance: jV
          } : void 0
        }
        vn() {
          var VV, XV;
          const PV = [],
            pV = null === (VV = fp.__PosthogExtensions__) || void 0 === VV || null === (VV = VV.rrwebPlugins) || void 0 === VV ? void 0 : VV.getRecordConsolePlugin;
          pV && this.hn && PV.push(pV());
          const fV = null === (XV = fp.__PosthogExtensions__) || void 0 === XV || null === (XV = XV.rrwebPlugins) || void 0 === XV ? void 0 : XV.getRecordNetworkPlugin;
          if (this.Sc && Zp(fV))
            if (!Dp.includes(tp.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const VV = Zp(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              PV.push(fV(tV(tV({}, ((VV, XV, PV) => {
                const pV = {
                    payloadSizeLimitBytes: Xf.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...Xf.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...XV.payloadHostDenyList || [], ...Xf.payloadHostDenyList]
                  },
                  fV = !1 !== VV.session_recording.recordHeaders && XV.recordHeaders,
                  IV = !1 !== VV.session_recording.recordBody && XV.recordBody,
                  SV = !1 !== VV.capture_performance && XV.recordPerformance,
                  gV = (VV => {
                    const XV = Vf(VV);
                    return VV => ((null == VV ? void 0 : VV.requestBody) && (VV.requestBody = Sf(VV.requestBody, VV.requestHeaders, XV, "Request")), (null == VV ? void 0 : VV.responseBody) && (VV.responseBody = Sf(VV.responseBody, VV.responseHeaders, XV, "Response")), VV)
                  })(pV),
                  jV = XV => {
                    return gV(((VV, XV, PV) => {
                      var tV;
                      if (null == PV ? void 0 : PV(VV.name)) return;
                      const pV = Bp(VV.name);
                      let fV = 0 === XV.indexOf("http") ? null === (tV = Bp(XV)) || void 0 === tV ? void 0 : tV.pathname : XV;
                      "/" === fV && (fV = "");
                      const IV = null == pV ? void 0 : pV.pathname.replace(fV || "", "");
                      return pV && IV && If.some((VV => 0 === IV.indexOf(VV))) ? void 0 : VV
                    })((ff((tV = XV).requestHeaders), ff(tV.responseHeaders), tV), VV.api_host, PV));
                    var tV
                  },
                  ZV = Zp(VV.session_recording.maskNetworkRequestFn);
                return ZV && Zp(VV.session_recording.maskCapturedNetworkRequestFn) ? ap.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : ZV && (VV.session_recording.maskCapturedNetworkRequestFn = XV => {
                  const PV = VV.session_recording.maskNetworkRequestFn({
                    url: XV.name
                  });
                  return !PV && XV.isInitial ? PV : tV(tV({}, XV), {}, {
                    name: null == PV ? void 0 : PV.url
                  })
                }), pV.maskRequestFn = Zp(VV.session_recording.maskCapturedNetworkRequestFn) ? XV => {
                  var PV, tV;
                  const pV = jV(XV);
                  if (!pV) return;
                  const fV = pV.isInitial ? {
                      name: "",
                      entryType: pV.entryType,
                      startTime: pV.startTime,
                      duration: pV.duration,
                      endTime: pV.endTime,
                      timeOrigin: pV.timeOrigin,
                      timestamp: pV.timestamp,
                      isInitial: !0
                    } : void 0,
                    IV = null === (PV = (tV = VV.session_recording).maskCapturedNetworkRequestFn) || void 0 === PV ? void 0 : PV.call(tV, pV);
                  return Tp(IV) && fV ? (jf.add(fV), fV) : null != IV ? IV : void 0
                } : VV => function(VV) {
                  if (!bp(VV)) return VV.requestBody = gf(VV.requestBody, "Request"), VV.responseBody = gf(VV.responseBody, "Response"), VV
                }(jV(VV)), tV(tV(tV({}, Xf), pV), {}, {
                  recordHeaders: fV,
                  recordBody: IV,
                  recordPerformance: SV,
                  recordInitialRequests: SV,
                  streamNetworkBody: !0 === VV.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.Sc, VV)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else pg.info("NetworkCapture not started because we are on localhost.");
          return PV
        }
        pn(VV) {
          return this._instance.config.disable_capture_url_hashes ? Up(VV) : VV
        }
        mn(VV) {
          const XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? Up(VV) : this.pn(VV),
            PV = this._instance.config.mask_personal_data_properties ? [...dS, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(VV, XV) {
            if (!VV || !XV || !XV.length) return VV;
            const PV = VV.split("#"),
              tV = PV[1],
              pV = (PV[0] || "").split("?"),
              fV = pV[1],
              IV = pV[0],
              SV = (fV || "").split("&"),
              gV = [];
            for (let ZV = 0; SV.length > ZV; ZV++) {
              const VV = SV[ZV].split("=");
              jp(VV) && (XV.includes(VV[0]) ? gV.push(VV[0] + "=<masked>") : gV.push(SV[ZV]))
            }
            let jV = IV;
            return null != fV && (jV += "?" + gV.join("&")), null != tV && (jV += "#" + tV), jV
          }(XV, PV))
        }
        gn(VV) {
          const XV = this._instance.config.session_recording;
          if (XV.maskCapturedNetworkRequestFn) {
            var PV;
            const tV = XV.maskCapturedNetworkRequestFn({
              name: VV
            });
            return null !== (PV = null == tV ? void 0 : tV.name) && void 0 !== PV ? PV : null == tV ? void 0 : tV.url
          }
          if (XV.maskNetworkRequestFn) {
            const PV = XV.maskNetworkRequestFn({
              url: VV
            });
            return null == PV ? void 0 : PV.url
          }
          return VV
        }
        yn(VV) {
          try {
            return VV.rrwebMethod(), !0
          } catch (XV) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: VV.enqueuedAt || Date.now(),
              attempt: VV.attempt + 1,
              rrwebMethod: VV.rrwebMethod
            }) : pg.warn("could not emit queued rrweb event.", XV, VV), !1
          }
        }
        Vt(VV, XV) {
          return this.yn(Ig((() => gg().addCustomEvent(VV, XV))))
        }
        bn() {
          var VV;
          return this.ae && !0 === (null === (VV = this._instance.config.session_recording) || void 0 === VV ? void 0 : VV.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(VV) {
          if (!this.bn()) return !1;
          try {
            const XV = gg();
            return !!XV && (XV.addCustomEvent("$json_ld", VV), this.bn())
          } catch (VV) {
            return !1
          }
        }
        kn() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var XV;
            return null === (XV = this._n) || void 0 === XV ? void 0 : XV.scan(VV)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !Vp) return;
            const VV = new URL(Vp.location.href),
              XV = this.mn(VV.origin + VV.pathname + VV.search);
            this.xn !== XV && (this.xn = XV, this.Vt("$url_changed", {
              href: XV
            }))
          } catch (VV) {}
        }
        Cn() {
          if (this.ce.length) {
            const VV = [...this.ce];
            this.ce = [], VV.forEach((VV => {
              Date.now() - VV.enqueuedAt > 2e3 || this.yn(VV)
            }))
          }
        }
        jt() {
          return this.yn(Ig((() => gg().takeFullSnapshot())))
        }
        get In() {
          var VV, XV, PV;
          if ((null === (VV = this.re) || void 0 === VV ? void 0 : VV.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var tV;
            const VV = null === (tV = this._instance.config.session_recording) || void 0 === tV ? void 0 : tV.trigger_pending_buffer_interval_millis;
            return wp(VV) && Number.isFinite(VV) && VV >= 1e3 && 36e5 >= VV ? VV : 6e4
          }
          return null !== (XV = null === (PV = this._instance.config.session_recording) || void 0 === PV ? void 0 : PV.full_snapshot_interval_millis) && void 0 !== XV ? XV : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const VV = this.In;
          VV && (this.Tn = setInterval((() => {
            this.jt()
          }), VV))
        }
        Bt(VV) {
          "event" === VV && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var VV;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (VV = this._n) || void 0 === VV || VV.scan(), clearInterval(this.Tn), pg.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var VV;
          this.Y.urlBlocked && (null === (VV = this._n) || void 0 === VV || VV.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), pg.info("recording resumed"))
        }
        $n(VV, XV) {
          var PV;
          if ("event" === VV && this.Rn(), !this.ue && (null === (PV = this.re) || void 0 === PV ? void 0 : PV.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var tV, pV;
              const PV = "url" === VV ? Nf : Rf;
              null === (tV = this._instance.persistence) || void 0 === tV || tV.register({
                [PV]: this.sessionId
              }), null === (pV = this.re) || void 0 === pV || pV.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(VV + "_trigger_matched", {
                ["url" === VV ? "matchedUrl" : "matchedEvent"]: XV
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
          const VV = this._instance.get_property("$session_recording_remote_config");
          if (!VV) return;
          let XV;
          try {
            XV = cp(VV) ? VV : JSON.parse(VV)
          } catch (VV) {
            return void pg.warn("persisted remote config for session recording is invalid and will be ignored", VV)
          }
          if (!this.isStarted && !this.Ue) {
            var PV;
            const tV = null !== (PV = XV.cache_timestamp) && void 0 !== PV ? PV : Date.now();
            if (Date.now() - tV > 36e5) return void pg.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: tV,
              persistedConfig: VV
            })
          }
          return XV
        }
        On(VV, XV, PV) {
          this._instance.get_property(VV) && (XV(), PV())
        }
        start(VV) {
          var XV, PV;
          const tV = this.ne;
          if (!tV) return void pg.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const VV = !1 !== this.de && !this.we;
            this.Ke(VV ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = VV, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: pV,
            windowId: fV,
            sessionStartTimestamp: IV
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = pV, this.je = fV, this._sessionStartTimestamp = IV, this.Ln(), null === (XV = this._instance.persistence) || void 0 === XV || XV.unregister("$debug_first_full_snapshot_timestamp"), (null == tV ? void 0 : tV.endpoint) && (this.oe = null == tV ? void 0 : tV.endpoint), this.re = 2 === (null == tV ? void 0 : tV.version) && (null == tV ? void 0 : tV.triggerGroups) && tV.triggerGroups.length > 0 ? new WS(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new rS(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(tV), null === (PV = this.Wt) || void 0 === PV || PV.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((VV, XV) => this.$n(VV, XV))), this.On(of, (() => {
            this.overrideSampling()
          }), (() => {
            var VV;
            return null === (VV = this._instance.persistence) || void 0 === VV ? void 0 : VV.unregister(of)
          })), this.On(hf, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var VV;
            return null === (VV = this._instance.persistence) || void 0 === VV ? void 0 : VV.unregister(hf)
          })), this.On(Gf, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var VV;
            return null === (VV = this._instance.persistence) || void 0 === VV ? void 0 : VV.unregister(Gf)
          })), this.On(qf, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var VV;
            return null === (VV = this._instance.persistence) || void 0 === VV ? void 0 : VV.unregister(qf)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (vp(Vp, "beforeunload", this.Ze), vp(Vp, "pagehide", this.en), vp(Vp, "offline", this.nn), vp(Vp, "online", this.rn), vp(Pp, "visibilitychange", this.sn), !this.De && Zp(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && Zp(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((VV, XV, PV) => {
              var tV;
              null === (tV = this.Ne) || void 0 === tV || tV.call(this), this.Ne = void 0, this.qe(VV, XV, PV)
            }))
          })) : Zp(this.Yt.on) || pg.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), Tp(this.Le) && (this.Le = this._instance.on("eventCaptured", (VV => {
            try {
              if ("$pageview" === VV.event) {
                const XV = (null == VV ? void 0 : VV.properties.$current_url) ? this.mn(VV.properties.$current_url) : "";
                if (!XV) return;
                this.Vt("$pageview", {
                  href: XV
                })
              }
            } catch (VV) {
              pg.error("Could not add $pageview to rrweb session", VV)
            }
          }))), "active" === this.status && this.qt(VV || "recording_initialized"))
        }
        Fn() {
          var VV, XV, PV, tV, pV, fV;
          null == Vp || Vp.removeEventListener("beforeunload", this.Ze), null == Vp || Vp.removeEventListener("pagehide", this.en), null == Vp || Vp.removeEventListener("offline", this.nn), null == Vp || Vp.removeEventListener("online", this.rn), null == Pp || Pp.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (VV = this.Le) || void 0 === VV || VV.call(this), this.Le = void 0, null === (XV = this.Wt) || void 0 === XV || XV.call(this), this.Wt = void 0, null === (PV = this.De) || void 0 === PV || PV.call(this), this.De = void 0, null === (tV = this.Fe) || void 0 === tV || tV.call(this), this.Fe = void 0, null === (pV = this.Ne) || void 0 === pV || pV.call(this), this.Ne = void 0, null === (fV = this.re) || void 0 === fV || fV.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var VV, XV;
          null === (VV = this.Bn) || void 0 === VV || VV.stop(), this.ce = [], null === (XV = this._n) || void 0 === XV || XV.stop(), this._n = void 0, this.ae = !1;
          try {
            var PV;
            null === (PV = this.se) || void 0 === PV || PV.call(this)
          } catch (VV) {
            pg.warn("could not stop rrweb", VV)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const VV = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            VV === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), pg.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), pg.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), pg.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(VV) {
          this.Ue = !0, this.le = Date.now();
          try {
            var XV, PV;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (XV = Sg()) || void 0 === XV || null === (PV = XV.resetSnapshotCostState) || void 0 === PV || PV.call(XV), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(VV ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(VV) {
          let {
            preserveLogDedup: XV = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !bp(VV), this.Hn = VV, bp(VV)) return void(XV || (this.Vn = void 0));
          if (this.Ue) return;
          const PV = `${this.sessionId}:${VV}`;
          PV !== this.Vn && (this.Vn = PV, pg.info(`holding buffer: ${VV}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: VV = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, VV && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), pg.info("discarded")
        }
        Qn(VV, XV, PV, tV, pV) {
          if (-1 === PV) return this.me += 1, void pg.warn("could not stringify event - dropping it to keep the rest of the recording");
          const fV = {
            $snapshot_bytes: PV,
            $snapshot_data: XV,
            $session_id: tV,
            $window_id: pV
          };
          "disabled" !== this.status ? (this.Zn(VV, tV), this.Jn(fV)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (VV) {
            this.Se || (this.Se = !0, pg.error("could not track full snapshot cost", VV))
          }
        }
        Xn() {
          var VV, XV;
          const PV = null === (VV = Sg()) || void 0 === VV || null === (XV = VV.getLastSnapshotCost) || void 0 === XV ? void 0 : XV.call(VV);
          PV && PV !== this.Wn && (this.Wn = PV, 500 > PV.durationMs || pg.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(PV.durationMs),
            stylesheetMs: Math.round(PV.stylesheetMs),
            nodeCount: PV.nodeCount,
            cssRuleCount: PV.cssRuleCount,
            nonDeferrableCssRuleCount: PV.nonDeferrableCssRuleCount,
            deferredStylesheetCount: PV.deferredStylesheetCount
          }))
        }
        Zn(VV, XV) {
          2 !== VV.type ? 3 === VV.type && (bp(this.Te) || this.Te === XV || this.Re === XV || (this.Re = XV, pg.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: XV
          }), this.jt())) : this.Te = XV
        }
        Yn(VV) {
          VV.counted && VV.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), VV.counted = !1, this.Ae = this.Ae.filter((XV => XV !== VV))
        }
        ti(VV, XV, PV) {
          VV.processed || VV.generation !== this.Oe || (VV.processed = !0, this.Qn(VV.event, XV, PV, VV.targetSessionId, VV.targetWindowId))
        }
        ei(VV) {
          try {
            let XV, PV = VV.event;
            if (VV.compressionEnabled) try {
              ({
                event: PV,
                size: XV
              } = Eg(VV.event))
            } catch (VV) {
              pg.warn("could not process queued compression event - will use uncompressed event", VV)
            }
            bp(XV) && (XV = aI(VV.event));
            try {
              this.ti(VV, PV, XV)
            } catch (VV) {
              pg.warn("could not capture queued compression event", VV)
            }
          } finally {
            this.Yn(VV)
          }
        }
        Xe() {
          [...this.Ae].forEach((VV => {
            try {
              this.ei(VV)
            } catch (VV) {
              pg.warn("could not drain queued compression event", VV)
            }
          }))
        }
        ni(VV, XV, PV, tV) {
          var pV = this;
          const IV = {
            event: VV,
            compressionEnabled: XV,
            targetSessionId: PV,
            targetWindowId: tV,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(IV), this.$e += 1;
          const SV = (gV = fV((function*() {
            try {
              if (IV.processed) return;
              let PV, tV;
              try {
                const pV = XV ? Yg(VV) ? yield function(VV) {
                  return Og.apply(this, arguments)
                }(VV): Eg(VV): {
                  event: VV,
                  size: aI(VV)
                };
                PV = pV.event, tV = pV.size
              } catch (XV) {
                pg.warn("could not process queued compression event - will use uncompressed event", XV), PV = VV, tV = aI(VV)
              }
              pV.ti(IV, PV, tV)
            } finally {
              pV.Yn(IV)
            }
          })), function() {
            return gV.apply(this, arguments)
          });
          var gV;
          this.jn = this.jn ? this.jn.catch((() => {})).then(SV) : SV()
        }
        onRRwebEmit(VV) {
          var XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV, cV, bV;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !VV || !cp(VV)) return;
          if (4 === VV.type) {
            const XV = this.mn(VV.data.href);
            if (this.xn = XV, !XV) return;
            VV.data.href = XV
          } else this.Sn();
          if (null === (XV = this.re) || void 0 === XV || XV.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((VV, XV) => this.$n(VV, XV))), this.Y.urlBlocked && (5 !== (ZV = VV).type || "recording paused" !== ZV.data.tag)) return;
          2 === VV.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (cV = this.Bn) || void 0 === cV || cV.reset(), null === (bV = this._instance.persistence) || void 0 === bV || bV.register_once({
            $debug_first_full_snapshot_timestamp: VV.timestamp
          }, void 0));
          const kV = 2 === VV.type && (null === (PV = this.re) || void 0 === PV ? void 0 : PV.hasPendingTriggers(this.sessionId));
          kV && this.ii();
          const LV = this.Bn ? this.Bn.throttleMutations(VV) : VV;
          if (!LV) return void(!0 === this.de && this.he++);
          const TV = function(VV) {
              const XV = VV;
              if (XV && cp(XV) && 6 === XV.type && cp(XV.data) && "rrweb/console@1" === XV.data.plugin) {
                XV.data.payload.payload.length > 10 && (XV.data.payload.payload = XV.data.payload.payload.slice(0, 10), XV.data.payload.payload.push("...[truncated]"));
                const PV = [];
                for (let VV = 0; XV.data.payload.payload.length > VV; VV++) PV.push(XV.data.payload.payload[VV] && XV.data.payload.payload[VV].length > 2e3 ? XV.data.payload.payload[VV].slice(0, 2e3) + "...[truncated]" : XV.data.payload.payload[VV]);
                return XV.data.payload.payload = PV, VV
              }
              return VV
            }(LV),
            wV = function(VV) {
              return rg(VV) ? VV.data.payload : null
            }(TV),
            nV = function(VV) {
              return Wg(VV) ? VV.data.payload : null
            }(TV),
            eV = function(VV) {
              return Kg(VV) ? VV.data.payload : null
            }(TV);
          wV || nV ? (null == wV ? void 0 : wV.lastActivityTimestamp) && (TV.timestamp = wV.lastActivityTimestamp) : (null == eV ? void 0 : eV.sessionId) || this.ri(TV);
          const sV = null !== (tV = null !== (pV = null !== (fV = null == wV ? void 0 : wV.currentSessionId) && void 0 !== fV ? fV : null == nV ? void 0 : nV.nextSessionId) && void 0 !== pV ? pV : null == eV ? void 0 : eV.sessionId) && void 0 !== tV ? tV : this.Xt,
            YV = null !== (IV = null !== (SV = null !== (gV = null == wV ? void 0 : wV.currentWindowId) && void 0 !== gV ? gV : null == nV ? void 0 : nV.nextWindowId) && void 0 !== SV ? SV : null == eV ? void 0 : eV.windowId) && void 0 !== IV ? IV : this.je;
          if (!0 === this.de && ! function(VV) {
              return Kg(VV) || rg(VV) || Wg(VV)
            }(TV)) return void(function(VV) {
            return 2 === VV.type || 4 === VV.type || 3 === VV.type && 9 !== VV.data.source
          }(TV) && this.he++);
          2 === TV.type && (this.he = 0), eV && (TV.timestamp = eV.lastActivityTimestamp + eV.threshold);
          const UV = this.ae;
          this.ae = !0, kV ? this.kn(!0) : UV || this.kn();
          const CV = null === (jV = this._instance.config.session_recording.compress_events) || void 0 === jV || jV;
          if (5 === TV.type && "$json_ld" === TV.data.tag) {
            let XV;
            try {
              XV = Vp ? this.mn(Vp.location.href) : void 0
            } catch (VV) {}
            TV.data.href = XV
          }
          if (this.$e > 0 || CV && Yg(TV)) return void this.ni(TV, CV, sV, YV);
          const {
            event: lV,
            size: EV
          } = CV ? Eg(TV) : {
            event: TV,
            size: aI(TV)
          };
          this.Qn(TV, lV, EV, sV, YV)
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
          }) : SI
        }
        log(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var PV;
          null === (PV = this._instance.sessionRecording) || void 0 === PV || PV.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: XV,
                trace: [],
                payload: [JSON.stringify(VV)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var VV;
          null === (VV = this._instance.persistence) || void 0 === VV || VV.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(VV) {
          this.$n(VV), this.Rn()
        }
        oi() {
          try {
            var VV;
            const XV = null == Vp || null === (VV = Vp.location) || void 0 === VV ? void 0 : VV.href;
            if (!XV) return;
            const PV = this.mn(XV);
            if (!PV) return;
            return new URL(PV).hostname || void 0
          } catch (VV) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((VV => 5 === (null == VV ? void 0 : VV.type) && !rg(VV) && !Wg(VV)))
        }
        li() {
          var VV, XV;
          return null !== (VV = null === (XV = this.re) || void 0 === XV ? void 0 : XV.getPendingTriggerConditions(this.sessionId)) && void 0 !== VV ? VV : []
        }
        ui(VV) {
          if ("buffering" !== VV) return bp(this.ci) || this._instance.register_for_session({
            [VI]: []
          }), void(this.ci = void 0);
          const XV = this.li();
          if (0 === XV.length) return bp(this.ci) || this._instance.register_for_session({
            [VI]: []
          }), void(this.ci = void 0);
          const PV = XV.join(", "),
            tV = `${this.sessionId}:${PV}`;
          tV !== this.ci && (this.ci = tV, this._instance.register_for_session({
            [VI]: XV
          }), pg.info(`buffering: ${PV}`))
        }
        di() {
          var VV;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (VV = this._instance.persistence) || void 0 === VV ? void 0 : VV.hi) && wS.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, wS.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const VV = wS.Dt(this.an);
          wS.Pt(this.an), cp(VV) && jp(VV.data) && 0 !== VV.data.length && jp(VV.sizes) && VV.sizes.length === VV.data.length && wp(VV.size) && VV.sessionId === this.Xt && VV.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = VV))
        }
        Ye() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var XV;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (VV && this.fi(), this.Rt);
          const PV = this.Rt;
          null === (XV = this.re) || void 0 === XV || XV.ensureSamplingDecision(this.sessionId);
          const pV = this.Ge(),
            fV = this.status;
          if (this.ui(fV), "buffering" === fV || "paused" === fV || "disabled" === fV || pV) return !VV || "active" !== fV && "sampled" !== fV || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== PV) return this.Rt;
          if (PV.data.length > 0) {
            var IV;
            const VV = this.oi();
            zI(PV).forEach((XV => {
              try {
                var PV;
                null === (PV = this.Be) || void 0 === PV || PV.trackSize(XV.sessionId, XV.size), this.mi(tV(tV(tV(tV({
                  $snapshot_bytes: XV.size,
                  $snapshot_data: XV.data,
                  $session_id: XV.sessionId,
                  $window_id: XV.windowId,
                  $lib: nS.LIB_NAME,
                  $lib_version: nS.LIB_VERSION,
                  $snapshot_host: VV
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (VV) {
                pg.warn("could not capture snapshot chunk - skipping it", VV)
              }
            })), bp(this.pi) || (wS.Pt(this.an), this.pi = void 0), null === (IV = this.re) || void 0 === IV || IV.onFlushComplete()
          }
          return this.tn()
        }
        Jn(VV) {
          var XV;
          const PV = 2 + ((null === (XV = this.Rt) || void 0 === XV ? void 0 : XV.data.length) || 0),
            tV = VV.$session_id,
            pV = this.Rt.sessionId !== tV;
          if (pV || !0 !== this.de && !this.ge && this.Rt.size + VV.$snapshot_bytes + PV > 943718.4) {
            const XV = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== XV) return;
            pV && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = tV, this.Rt.windowId = VV.$window_id
          }
          this.ge && (this.be || this.Rt.size + VV.$snapshot_bytes + PV > 943718.4) ? this.be = !0 : (this.Rt.size += VV.$snapshot_bytes, this.Rt.data.push(VV.$snapshot_data), this.Rt.sizes.push(VV.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(VV) {
          this._instance.capture("$snapshot", VV, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var VV, XV;
          const PV = null === (VV = this.Rt) || void 0 === VV ? void 0 : VV.data[(null === (XV = this.Rt) || void 0 === XV ? void 0 : XV.data.length) - 1];
          return PV ? PV.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let VV = -1;
          for (let XV = this.Rt.data.length - 1; XV >= 0; XV--)
            if (4 === this.Rt.data[XV].type) {
              VV = XV;
              break
            } return 0 > VV ? this.tn() : (this.Rt.data = this.Rt.data.slice(VV), this.Rt.sizes = this.Rt.sizes.slice(VV), this.Rt.size = this.Rt.sizes.reduce(((VV, XV) => VV + XV), 0), this.Rt)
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
        qt(VV, XV) {
          this._instance.register_for_session({
            [II]: VV
          }), pg.info(VV.replace("_", " "), XV), "session_id_changed" !== VV && this.Vt("$recording_started", tV({
            reason: VV
          }, XV))
        }
        gi(VV) {
          var XV;
          return 3 === VV.type && -1 !== fg.indexOf(null === (XV = VV.data) || void 0 === XV ? void 0 : XV.source)
        }
        ri(VV) {
          const XV = this.gi(VV);
          XV || !0 === this.de || VV.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: VV.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: PV,
            sessionId: tV
          } = this.Yt.checkAndGetSessionAndWindowId(!XV, VV.timestamp);
          let pV = !1;
          if (XV && (this.le = VV.timestamp, this.de)) {
            const XV = "unknown" === this.de;
            this.de = !1, XV || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: VV.type
            }), pV = !0)
          }
          const fV = this.Xt !== tV,
            IV = this.je !== PV;
          if (this.je = PV, this.Xt = tV, fV || IV) {
            const VV = fV && !1 !== this.de;
            VV && (this.de = "unknown"), this.He(VV)
          } else if (XV && this.Rn(), pV) {
            var SV;
            const VV = ["sampled", "active"].includes(this.status) || (null === (SV = this.re) || void 0 === SV ? void 0 : SV.hasPendingTriggers(this.sessionId));
            this.he > 0 && VV && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var VV;
          null === (VV = this.re) || void 0 === VV || VV.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var VV;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (VV = this.Be) || void 0 === VV ? void 0 : VV.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [pI]: this.yi,
            [fI]: this._e
          }
        }
        get yi() {
          var VV, XV, PV;
          return !!this.se && (null === (VV = null === (XV = gg()) || void 0 === XV || null === (PV = XV.isRecording) || void 0 === PV ? void 0 : PV.call(XV)) || void 0 === VV || VV)
        }
        Dn() {
          var VV;
          if (this.se) return;
          this._e = !0;
          const XV = {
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
            PV = this._instance.config.session_recording;
          for (const [ZV, cV] of Object.entries(PV || {}))
            if (ZV in XV)
              if ("maskInputOptions" === ZV) XV.maskInputOptions = tV({
                password: !0
              }, cV);
              else if ("sampling" === ZV) {
            const VV = null != cV ? cV : {},
              PV = {};
            bp(VV.mousemove) || (PV.mousemove = VV.mousemove), bp(VV.mouseInteraction) || (PV.mouseInteraction = VV.mouseInteraction), XV.sampling = PV
          } else XV[ZV] = cV;
          var pV, fV, IV, SV;
          !0 === (null == PV ? void 0 : PV.captureJsonLd) && !0 !== XV.slimDOMOptions && "all" !== XV.slimDOMOptions && (XV.slimDOMOptions = tV(tV({}, XV.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (XV.recordCanvas = !0, XV.sampling = tV(tV({}, XV.sampling), {}, {
            canvas: this.dn.fps
          }), XV.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, XV.canvasResolutionScale = this.cn, XV.canvasMasking = {
            configured: () => {
              var VV;
              return Zp(null === (VV = this._instance.config.session_recording) || void 0 === VV || null === (VV = VV.canvasCapture) || void 0 === VV ? void 0 : VV.maskRegionsFn)
            },
            regionsFn: VV => {
              var XV;
              const PV = null === (XV = this._instance.config.session_recording) || void 0 === XV || null === (XV = XV.canvasCapture) || void 0 === XV ? void 0 : XV.maskRegionsFn;
              if (Zp(PV)) try {
                var tV;
                return null !== (tV = PV(VV)) && void 0 !== tV ? tV : null
              } catch (VV) {
                return this.Ie || (this.Ie = !0, pg.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", VV)), null
              }
            }
          }), this.ln && (XV.maskAllInputs = null === (pV = this.ln.maskAllInputs) || void 0 === pV || pV, XV.maskTextSelector = null !== (fV = this.ln.maskTextSelector) && void 0 !== fV ? fV : void 0, XV.blockSelector = null !== (IV = this.ln.blockSelector) && void 0 !== IV ? IV : void 0, XV.maskAllElementAttributes = null !== (SV = this.ln.maskAllElementAttributes) && void 0 !== SV && SV), XV.maskAllElementAttributes && XV.maskAttributeFn && (XV.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, pg.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const gV = gg();
          if (!gV) return void pg.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (VV = this.Bn) && void 0 !== VV ? VV : new LS(gV, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (VV, XV) => {
              const PV = `Too many mutations on node '${VV}'. Rate limiting. This could be due to SVG animations or something similar`;
              pg.info(PV, {
                node: XV
              }), this.log("[SessionRecording] " + PV, "warn")
            },
            onDroppedAttributeMutations: VV => this.fe += VV,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: VV => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += VV
            },
            requestFullSnapshot: () => this.jt()
          });
          const jV = this.vn();
          if (this.se = gV(tV(tV({
              emit: VV => {
                this.onRRwebEmit(VV)
              },
              plugins: jV,
              errorHandler: (VV, XV) => "rrweb" === XV && (this.Me || (this.Me = !0, pg.error("rrweb internal error - recording will continue but may be incomplete", VV)), !0)
            }, XV), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void pg.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == PV ? void 0 : PV.captureJsonLd) && Pp && (null == Vp ? void 0 : Vp.MutationObserver) && !this._n && (this._n = function(VV, XV, PV) {
            const tV = new WeakMap,
              pV = PV.getCaptureState || (() => !0);
            let fV = aS;
            const IV = function(VV, XV) {
                const PV = XV.attributeFilter;
                return XV.maskAllElementAttributes || XV.maskAttributeFn || (null == PV ? void 0 : PV.length) && !PV.includes("id") ? uS : PV => {
                  const tV = VV.getElementById(PV);
                  return !!tV && "SCRIPT" !== tV.nodeName && (!XV.isRecordedElement || XV.isRecordedElement(tV)) && !Xg(tV, XV.blockClass, XV.blockSelector)
                }
              }(VV, PV),
              SV = XV => {
                try {
                  const SV = pV();
                  if (!fV || !1 === SV || !XV.isConnected || XV.ownerDocument !== VV || function(VV, XV) {
                      return Xg(VV, XV.blockClass, XV.blockSelector) || Xg(VV, XV.maskTextClass, XV.maskTextSelector)
                    }(XV, PV)) return;
                  const gV = function(VV) {
                    let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uS,
                      PV = arguments.length > 2 ? arguments[2] : void 0;
                    if (!VV || VV.length > aS) return null;
                    try {
                      const tV = JSON.parse(VV),
                        pV = {
                          maskUrl: PV,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        fV = jp(tV) ? tV.map((VV => HS(VV, XV, pV))) : HS(tV, XV, pV);
                      if (pV.exceeded || Lp(fV) || jp(fV) && (!fV.length || fV.some(Lp))) return null;
                      const IV = JSON.stringify(fV);
                      return IV.length > 2e4 ? null : [fV, IV]
                    } catch (VV) {
                      return null
                    }
                  }(XV.text, IV, PV.maskUrl);
                  if (!gV) return void tV.delete(XV);
                  const [jV, ZV] = gV;
                  if (Lp(SV)) return void tV.set(XV, ZV);
                  if (tV.get(XV) !== ZV) {
                    if (ZV.length > fV) return void(fV = 0);
                    PV.emit(jV) && (tV.set(XV, ZV), fV -= ZV.length)
                  }
                } catch (VV) {
                  return
                }
              };
            try {
              const PV = new XV((VV => {
                try {
                  if (!fV || !1 === pV()) return;
                  const XV = VV => {
                    for (const XV of Pg(VV)) SV(XV)
                  };
                  for (const PV of VV)
                    if ("childList" === PV.type) mS(PV.target) && SV(PV.target), PV.addedNodes.forEach(XV);
                    else if ("characterData" === PV.type) {
                    const VV = PV.target.parentNode;
                    VV && mS(VV) && SV(VV)
                  } else "attributes" === PV.type && mS(PV.target) && SV(PV.target)
                } catch (VV) {
                  return
                }
              }));
              return PV.observe(VV, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let XV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  fV && !1 !== pV() && Pg(VV.documentElement).forEach((VV => {
                    XV && tV.delete(VV), SV(VV)
                  }))
                },
                stop: () => PV.disconnect()
              }
            } catch (VV) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(Pp, Vp.MutationObserver, {
            maskUrl: VV => this.mn(VV),
            attributeFilter: XV.attributeFilter,
            blockClass: XV.blockClass,
            blockSelector: XV.blockSelector,
            isRecordedElement: VV => gV.mirror.getId(VV) > 0,
            maskAllElementAttributes: XV.maskAllElementAttributes,
            maskAttributeFn: XV.maskAttributeFn,
            maskTextClass: XV.maskTextClass,
            maskTextSelector: XV.maskTextSelector,
            getCaptureState: () => {
              var VV;
              return !0 !== (null === (VV = this._instance.config.session_recording) || void 0 === VV ? void 0 : VV.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: VV => this.wn(VV)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = np(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: XV,
            activePlugins: jV.map((VV => null == VV ? void 0 : VV.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(VV, XV) {
          return this.Vt(VV, XV)
        }
      };
      fp.__PosthogExtensions__ = fp.__PosthogExtensions__ || {}, fp.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: VV => ({
          name: "rrweb/console@1",
          observer: mt,
          options: VV
        }),
        getRecordNetworkPlugin: VV => ({
          name: "rrweb/network@1",
          observer: Qf,
          options: VV
        })
      }, fp.__PosthogExtensions__.rrweb = {
        record: vt,
        version: "v2",
        wasMaxDepthReached: () => XP,
        resetMaxDepthState() {
          XP = !1, VP = !1
        },
        getLastSnapshotCost: () => QV,
        getMutationCost: () => tV({}, JV),
        getDeferredStylesheetStats: () => tV({}, NV),
        getDiscardedDurationSamples: () => dV,
        getObserverInitFailures: () => AP.size ? Array.from(AP) : void 0,
        resetSnapshotCostState() {
          uV = 0, vV = 0, DV = 0, WV = 0, dV = 0, BV = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, QV = null, oV = null, hV = [], qV = 0, GV = 0, JV = {
            slowestBatchMs: 0
          }, NV = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, fp.__PosthogExtensions__.initSessionRecording = (VV, XV) => new dg(VV, XV)
    }()
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);