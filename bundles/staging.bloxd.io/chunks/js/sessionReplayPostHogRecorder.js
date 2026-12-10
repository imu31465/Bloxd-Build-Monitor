export const id = 69;
export const ids = [69];
export const modules = {
  44324: () => {
    ! function() {
      function NN(nN) {
        return (NN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
          return typeof NN
        } : function(NN) {
          return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
        })(nN)
      }

      function nN(nN, eN, tN) {
        return (eN = function(nN) {
          var eN = function(nN) {
            if ("object" != NN(nN) || !nN) return nN;
            var eN = nN[Symbol.toPrimitive];
            if (void 0 !== eN) {
              var tN = eN.call(nN, "string");
              if ("object" != NN(tN)) return tN;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(nN)
          }(nN);
          return "symbol" == NN(eN) ? eN : eN + ""
        }(eN)) in nN ? Object.defineProperty(nN, eN, {
          value: tN,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : nN[eN] = tN, nN
      }

      function eN(NN, nN) {
        var eN = Object.keys(NN);
        if (Object.getOwnPropertySymbols) {
          var tN = Object.getOwnPropertySymbols(NN);
          nN && (tN = tN.filter((function(nN) {
            return Object.getOwnPropertyDescriptor(NN, nN).enumerable
          }))), eN.push.apply(eN, tN)
        }
        return eN
      }

      function tN(NN) {
        for (var tN = 1; arguments.length > tN; tN++) {
          var ON = null != arguments[tN] ? arguments[tN] : {};
          tN % 2 ? eN(Object(ON), !0).forEach((function(eN) {
            nN(NN, eN, ON[eN])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(ON)) : eN(Object(ON)).forEach((function(nN) {
            Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(ON, nN))
          }))
        }
        return NN
      }

      function ON(NN, nN, eN, tN, ON, VN, uN) {
        try {
          var KN = NN[VN](uN),
            HN = KN.value
        } catch (NN) {
          return void eN(NN)
        }
        KN.done ? nN(HN) : Promise.resolve(HN).then(tN, ON)
      }

      function VN(NN) {
        return function() {
          var nN = this,
            eN = arguments;
          return new Promise((function(tN, VN) {
            var uN = NN.apply(nN, eN);

            function KN(NN) {
              ON(uN, tN, VN, KN, HN, "next", NN)
            }

            function HN(NN) {
              ON(uN, tN, VN, KN, HN, "throw", NN)
            }
            KN(void 0)
          }))
        }
      }
      const uN = ["type"];
      var KN = function(NN) {
          return NN[NN.DomContentLoaded = 0] = "DomContentLoaded", NN[NN.Load = 1] = "Load", NN[NN.FullSnapshot = 2] = "FullSnapshot", NN[NN.IncrementalSnapshot = 3] = "IncrementalSnapshot", NN[NN.Meta = 4] = "Meta", NN[NN.Custom = 5] = "Custom", NN[NN.Plugin = 6] = "Plugin", NN
        }({}),
        HN = function(NN) {
          return NN[NN.Mutation = 0] = "Mutation", NN[NN.MouseMove = 1] = "MouseMove", NN[NN.MouseInteraction = 2] = "MouseInteraction", NN[NN.Scroll = 3] = "Scroll", NN[NN.ViewportResize = 4] = "ViewportResize", NN[NN.Input = 5] = "Input", NN[NN.TouchMove = 6] = "TouchMove", NN[NN.MediaInteraction = 7] = "MediaInteraction", NN[NN.StyleSheetRule = 8] = "StyleSheetRule", NN[NN.CanvasMutation = 9] = "CanvasMutation", NN[NN.Font = 10] = "Font", NN[NN.Log = 11] = "Log", NN[NN.Drag = 12] = "Drag", NN[NN.StyleDeclaration = 13] = "StyleDeclaration", NN[NN.Selection = 14] = "Selection", NN[NN.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", NN[NN.CustomElement = 16] = "CustomElement", NN
        }({}),
        FN = function(NN) {
          return NN[NN.MouseUp = 0] = "MouseUp", NN[NN.MouseDown = 1] = "MouseDown", NN[NN.Click = 2] = "Click", NN[NN.ContextMenu = 3] = "ContextMenu", NN[NN.DblClick = 4] = "DblClick", NN[NN.Focus = 5] = "Focus", NN[NN.Blur = 6] = "Blur", NN[NN.TouchStart = 7] = "TouchStart", NN[NN.TouchMove_Departed = 8] = "TouchMove_Departed", NN[NN.TouchEnd = 9] = "TouchEnd", NN[NN.TouchCancel = 10] = "TouchCancel", NN
        }({}),
        fN = function(NN) {
          return NN[NN.Mouse = 0] = "Mouse", NN[NN.Pen = 1] = "Pen", NN[NN.Touch = 2] = "Touch", NN
        }({}),
        rN = function(NN) {
          return NN[NN["2D"] = 0] = "2D", NN[NN.WebGL = 1] = "WebGL", NN[NN.WebGL2 = 2] = "WebGL2", NN
        }({}),
        dN = function(NN) {
          return NN[NN.Play = 0] = "Play", NN[NN.Pause = 1] = "Pause", NN[NN.Seeked = 2] = "Seeked", NN[NN.VolumeChange = 3] = "VolumeChange", NN[NN.RateChange = 4] = "RateChange", NN
        }({}),
        LN = function(NN) {
          return NN[NN.Document = 0] = "Document", NN[NN.DocumentType = 1] = "DocumentType", NN[NN.Element = 2] = "Element", NN[NN.Text = 3] = "Text", NN[NN.CDATA = 4] = "CDATA", NN[NN.Comment = 5] = "Comment", NN
        }({});

      function BN(NN, nN) {
        return -1 !== NN.indexOf(nN)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var jN = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${jN.source}`, "i"), new RegExp(jN.source, "gi"), "0".repeat(32), "0".repeat(16);
      var TN = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        hN = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        RN = {};

      function XN(NN) {
        if (RN[NN]) return RN[NN];
        const nN = function(NN) {
            var nN, eN;
            const tN = null === (nN = globalThis) || void 0 === nN || null === (nN = nN.Zone) || void 0 === nN || null === (eN = nN.__symbol__) || void 0 === eN ? void 0 : eN.call(nN, NN);
            return tN && globalThis[tN] ? globalThis[tN] : void 0
          }(NN) || globalThis[NN],
          eN = nN.prototype,
          tN = NN in TN ? TN[NN] : void 0,
          ON = Boolean(tN && tN.every((NN => {
            var nN;
            return Boolean(null === (nN = Object.getOwnPropertyDescriptor(eN, NN)) || void 0 === nN || null === (nN = nN.get) || void 0 === nN ? void 0 : nN.toString().includes("[native code]"))
          }))),
          VN = NN in hN ? hN[NN] : void 0,
          uN = Boolean(VN && VN.every((NN => {
            var nN;
            return "function" == typeof eN[NN] && (null === (nN = eN[NN]) || void 0 === nN ? void 0 : nN.toString().includes("[native code]"))
          })));
        if (ON && uN) return RN[NN] = nN.prototype, nN.prototype;
        const KN = document.createElement("iframe");
        KN.style.display = "none";
        let HN = !1;
        try {
          document.body.appendChild(KN);
          const tN = KN.contentWindow;
          if (!tN) return nN.prototype;
          const ON = tN[NN].prototype;
          return ON ? (BN(FN = navigator.userAgent, "AppleWebKit") && !BN(FN, "Chrome") && (KN.classList.add("rr-block", "ph-no-capture"), KN.setAttribute("__rrwebUntaintedPrototype", NN), HN = !0), RN[NN] = ON) : eN
        } catch (NN) {
          return eN
        } finally {
          !HN && KN.parentNode && document.body.removeChild(KN)
        }
        var FN
      }
      var YN = Object.create(null);

      function gN(NN, nN, eN) {
        var tN;
        const ON = YN[NN],
          VN = ON[eN];
        if (VN) return VN.call(nN);
        const uN = XN(NN),
          KN = null === (tN = Object.getOwnPropertyDescriptor(uN, eN)) || void 0 === tN ? void 0 : tN.get;
        return KN ? (ON[eN] = KN, KN.call(nN)) : nN[eN]
      }
      YN.Node = Object.create(null), YN.ShadowRoot = Object.create(null), YN.MutationObserver = Object.create(null), YN.Element = Object.create(null);
      var JN, iN = {};

      function wN(NN, nN, eN) {
        const tN = `${NN}.${String(eN)}`;
        if (iN[tN]) return iN[tN].bind(nN);
        const ON = XN(NN)[eN];
        return "function" != typeof ON ? nN[eN] : (iN[tN] = ON, ON.bind(nN))
      }

      function ZN() {
        return XN("MutationObserver").constructor
      }

      function bN(NN, nN, eN) {
        try {
          if (!(nN in NN)) return () => {};
          const tN = NN[nN],
            ON = {
              next: tN
            },
            VN = eN((function() {
              for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
              return ON.next.apply(this, nN)
            }));
          return "function" == typeof VN && (VN.prototype = VN.prototype || {}, Object.defineProperties(VN, {
            __rrweb_original__: {
              enumerable: !1,
              value: tN
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: ON
            }
          })), NN[nN] = VN, () => {
            if (NN[nN] === VN) return void(NN[nN] = ON.next);
            const eN = NN => {
              var nN;
              return "function" == typeof NN ? null !== (nN = NN.__rrweb_layer__) && void 0 !== nN ? nN : NN.__posthog_layer__ : void 0
            };
            let tN = NN[nN],
              uN = eN(tN);
            for (; uN;) {
              if (uN.next === VN) return void(uN.next = ON.next);
              tN = uN.next, uN = eN(tN)
            }
          }
        } catch (NN) {
          return () => {}
        }
      }
      var GN = {
        childNodes: NN => gN("Node", NN, "childNodes"),
        parentNode: NN => gN("Node", NN, "parentNode"),
        parentElement: NN => gN("Node", NN, "parentElement"),
        textContent: NN => gN("Node", NN, "textContent"),
        isConnected(NN) {
          if (void 0 === JN) {
            var nN;
            const NN = null === (nN = Object.getOwnPropertyDescriptor(XN("Node"), "isConnected")) || void 0 === nN ? void 0 : nN.get;
            JN = (null == NN ? void 0 : NN.toString().includes("[native code]")) ? NN : null
          }
          return null == JN ? void 0 : JN.call(NN)
        },
        contains: (NN, nN) => wN("Node", NN, "contains")(nN),
        getRootNode: NN => wN("Node", NN, "getRootNode")(),
        host: NN => NN && "host" in NN ? gN("ShadowRoot", NN, "host") : null,
        styleSheets: NN => NN.styleSheets,
        shadowRoot: NN => NN && "shadowRoot" in NN ? gN("Element", NN, "shadowRoot") : null,
        querySelector: (NN, nN) => wN("Element", NN, "querySelector")(nN),
        querySelectorAll: (NN, nN) => wN("Element", NN, "querySelectorAll")(nN),
        mutationObserver: ZN,
        patch: bN
      };

      function sN() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (NN) {}
        return Date.now()
      }
      var cN = 0,
        oN = 0;

      function yN() {
        cN += 1
      }

      function CN() {
        return cN
      }

      function MN(NN, nN) {
        return (nN !== cN || NN > 6e4) && (oN += 1, !0)
      }
      var DN = 0,
        pN = 0,
        vN = 0,
        IN = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        SN = null,
        kN = null,
        UN = [],
        QN = 0,
        lN = 0,
        xN = {
          slowestBatchMs: 0
        },
        aN = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function PN(NN) {
        var nN;
        (DN += 1) > 1 || (IN = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, UN = [], QN = 0, kN = (nN = NN) && nN > 0 ? nN : null, pN = sN(), vN = cN)
      }

      function EN() {
        return 0 === DN ? SN || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (DN -= 1) > 0 ? IN : (IN.durationMs = sN() - pN, IN.deferredStylesheetCount = QN, aN.deferredCount += QN, kN = null, MN(IN.durationMs, vN) ? IN : SN = IN)
      }

      function mN(NN, nN, eN) {
        let tN = NN.length;
        if (eN >= 32) return tN;
        for (let ON = 0; NN.length > ON; ON++) {
          const VN = NN[ON];
          try {
            const NN = VN.cssRules;
            if (NN && NN.length) tN += mN(NN, nN, eN + 1);
            else if (nN && VN.styleSheet) {
              const NN = VN.styleSheet;
              if (!nN.has(NN)) {
                nN.add(NN);
                const ON = NN.rules || NN.cssRules;
                ON && (tN += mN(ON, nN, eN + 1))
              }
            }
          } catch (NN) {}
        }
        return tN
      }

      function WN(NN) {
        if (0 === DN) return;
        const nN = mN(NN, null, 0);
        IN.cssRuleCount += nN, lN > 0 && (IN.nonDeferrableCssRuleCount += nN)
      }

      function zN(NN) {
        lN += 1;
        try {
          return NN()
        } finally {
          lN -= 1
        }
      }

      function qN(NN) {
        DN > 0 && (IN.stylesheetMs += NN)
      }

      function AN(NN) {
        if (0 === DN || null === kN) return !1;
        const nN = IN.cssRuleCount - IN.nonDeferrableCssRuleCount;
        return nN >= kN || nN + function(NN) {
          try {
            const nN = NN && (NN.rules || NN.cssRules);
            if (!nN) return 0;
            const eN = new WeakSet;
            return eN.add(NN), mN(nN, eN, 0)
          } catch (NN) {
            return 0
          }
        }(NN) > kN
      }

      function Nn() {
        const NN = UN;
        return UN = [], NN
      }

      function nn() {
        aN.failedCount += 1
      }

      function en(NN) {
        NN > 0 && (aN.abandonedCount += NN)
      }

      function tn(NN) {
        return tn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
          return typeof NN
        } : function(NN) {
          return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
        }, tn(NN)
      }

      function On(NN, nN, eN) {
        return (nN = function(NN) {
          var nN = function(NN) {
            if ("object" != tn(NN) || !NN) return NN;
            var nN = NN[Symbol.toPrimitive];
            if (void 0 !== nN) {
              var eN = nN.call(NN, "string");
              if ("object" != tn(eN)) return eN;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(NN)
          }(NN);
          return "symbol" == tn(nN) ? nN : nN + ""
        }(nN)) in NN ? Object.defineProperty(NN, nN, {
          value: eN,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : NN[nN] = eN, NN
      }

      function Vn(NN) {
        return NN.nodeType === NN.ELEMENT_NODE
      }

      function un(NN) {
        const nN = NN && "host" in NN && "mode" in NN && GN.host(NN) || null;
        return Boolean(nN && "shadowRoot" in nN && GN.shadowRoot(nN) === NN)
      }

      function Kn(NN) {
        return "[object ShadowRoot]" === {}.toString.call(NN)
      }

      function Hn(NN) {
        return NN.includes(" background-clip: text;") && !NN.includes(" -webkit-background-clip: text;") && (NN = NN.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), NN
      }

      function Fn(NN) {
        const {
          cssText: nN
        } = NN;
        if (3 > nN.split('"').length) return nN;
        const eN = ["@import", `url(${JSON.stringify(NN.href)})`];
        return "" === NN.layerName ? eN.push("layer") : NN.layerName && eN.push(`layer(${NN.layerName})`), NN.supportsText && eN.push(`supports(${NN.supportsText})`), NN.media.length && eN.push(NN.media.mediaText), eN.join(" ") + ";"
      }
      var fn = 0;

      function rn(NN) {
        const nN = 0 === fn,
          eN = nN ? sN() : 0;
        fn += 1;
        try {
          const nN = NN.rules || NN.cssRules;
          if (!nN) return null;
          WN(nN);
          let eN = NN.href;
          return !eN && NN.ownerNode && (eN = NN.ownerNode.baseURI), Hn(Array.from(nN, (NN => dn(NN, eN))).join(""))
        } catch (NN) {
          return null
        } finally {
          fn -= 1, nN && qN(sN() - eN)
        }
      }

      function dn(NN, nN) {
        if (Bn(NN)) {
          let nN;
          try {
            nN = rn(NN.styleSheet) || Fn(NN)
          } catch (eN) {
            nN = NN.cssText
          }
          try {
            var eN;
            if (nN && (null === (eN = NN.styleSheet) || void 0 === eN ? void 0 : eN.href)) return yn(nN, NN.styleSheet.href)
          } catch (NN) {}
          return nN
        } {
          let eN = NN.cssText;
          return jn(NN) && NN.selectorText.includes(":") && (eN = Ln(eN)), nN ? yn(eN, nN) : eN
        }
      }

      function Ln(NN) {
        return NN.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function Bn(NN) {
        return "styleSheet" in NN
      }

      function jn(NN) {
        return "selectorText" in NN
      }
      var Tn = /^-?[A-Za-z_][\w-]*$/,
        hn = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var Rn = class {
        constructor() {
          On(this, "idNodeMap", new Map), On(this, "nodeMetaMap", new WeakMap)
        }
        getId(NN) {
          var nN, eN;
          return NN && null !== (nN = null === (eN = this.getMeta(NN)) || void 0 === eN ? void 0 : eN.id) && void 0 !== nN ? nN : -1
        }
        juN(NN) {
          return this.idNodeMap.get(NN) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(NN) {
          return this.nodeMetaMap.get(NN) || null
        }
        removeNodeFromMap(NN) {
          const nN = this.getId(NN);
          if (this.idNodeMap.delete(nN), NN.childNodes && NN.childNodes.forEach((NN => this.removeNodeFromMap(NN))), Vn(NN)) {
            const nN = GN.shadowRoot(NN);
            nN && this.removeNodeFromMap(nN), "IFRAME" === NN.nodeName && NN.contentDocument && this.removeNodeFromMap(NN.contentDocument)
          }
        }
        has(NN) {
          return this.idNodeMap.has(NN)
        }
        hasNode(NN) {
          return this.nodeMetaMap.has(NN)
        }
        add(NN, nN) {
          this.idNodeMap.set(nN.id, NN), this.nodeMetaMap.set(NN, nN)
        }
        replace(NN, nN) {
          const eN = this.juN(NN);
          if (eN) {
            const NN = this.nodeMetaMap.get(eN);
            NN && this.nodeMetaMap.set(nN, NN)
          }
          this.idNodeMap.set(NN, nN)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function Xn(NN) {
        let {
          element: nN,
          maskInputOptions: eN,
          tagName: tN,
          type: ON,
          value: VN,
          maskInputFn: uN
        } = NN, KN = VN || "";
        const HN = ON && Yn(ON);
        return (eN[tN.toLowerCase()] || HN && eN[HN]) && (KN = uN ? uN(KN, nN) : "*".repeat(KN.length)), KN
      }

      function Yn(NN) {
        return NN.toLowerCase()
      }
      var gn = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function Jn(NN) {
        let {
          element: nN,
          name: eN,
          value: tN,
          maskAllElementAttributes: ON,
          maskAttributeFn: VN,
          isGenerated: uN = !1
        } = NN;
        return tN ? ON ? uN && gn.has(Yn(eN)) ? tN : "*".repeat(tN.length) : VN ? VN(eN, tN, nN) : tN : tN
      }
      var wn = "__rrweb_original__";

      function Zn(NN) {
        try {
          const nN = NN.type;
          return NN.hasAttribute("data-rr-is-password") ? "password" : nN ? Yn(nN) : null
        } catch (NN) {
          return null
        }
      }
      var bn = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        Gn = /^(?:[a-z+]+:)?\/\//i,
        sn = /^www\..*/i,
        cn = /^(data:)([^,]*),(.*)/i;

      function yn(NN, nN) {
        return (NN || "").replace(bn, ((NN, eN, tN, ON, VN, uN) => {
          const KN = tN || VN || uN,
            HN = eN || ON || "";
          if (!KN) return NN;
          if (Gn.test(KN) || sn.test(KN)) return `url(${HN}${KN}${HN})`;
          if (cn.test(KN)) return `url(${HN}${KN}${HN})`;
          if ("/" === KN[0]) return `url(${HN}${function(NN){let nN="";return nN=NN.indexOf("//")>-1?NN.split("/").slice(0,3).join("/"):NN.split("/")[0],nN=nN.split("?")[0],nN}(nN)+KN}${HN})`;
          const FN = nN.split("/"),
            fN = KN.split("/");
          FN.pop();
          for (const nN of fN) "." !== nN && (".." === nN ? FN.pop() : FN.push(nN));
          return `url(${HN}${FN.join("/")}${HN})`
        }))
      }
      var Cn, Mn, Dn = new Map,
        pn = 1,
        vn = new RegExp("[^a-z0-9-_:]");

      function In() {
        return pn++
      }
      var Sn = !1,
        kn = /^[^ \t\n\r\u000c]+/,
        Un = /^[, \t\n\r\u000c]+/,
        Qn = new WeakMap;

      function xn(NN, nN) {
        return nN && "" !== nN.trim() ? an(NN, nN) : nN
      }

      function an(NN, nN) {
        let eN = Qn.get(NN);
        if (eN || (eN = NN.createElement("a"), Qn.set(NN, eN)), nN) {
          if (nN.startsWith("blob:") || nN.startsWith("data:")) return nN
        } else nN = "";
        return eN.setAttribute("href", nN), eN.href
      }

      function Pn(NN, nN) {
        return (null == nN ? void 0 : nN.maxBase64ImageLength) ? function(NN, nN) {
          return nN && NN.length > nN ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : NN
        }(NN, nN.maxBase64ImageLength) : NN
      }

      function En(NN, nN, eN, tN, ON, VN) {
        if (!tN) return tN;
        if ("src" === eN || "href" === eN && ("use" !== nN || "#" !== tN[0])) {
          if ("link" === nN && ON) {
            var uN;
            const NN = null === (uN = ON.sheet) || void 0 === uN ? void 0 : uN.href;
            if (NN) return NN
          }
          const eN = xn(NN, tN);
          if (eN.startsWith("data:")) {
            if ("img" === nN && ON) {
              let NN = eN;
              return ((null == VN ? void 0 : VN.type) || void 0 !== (null == VN ? void 0 : VN.quality)) && (NN = function(NN, nN, eN, tN) {
                if (1e5 > nN.length) return nN;
                if (!NN.complete || 0 === NN.naturalWidth) return nN;
                if (NN.naturalWidth > 4096 || NN.naturalHeight > 4096) return nN;
                const ON = Dn.get(nN);
                if (ON && ON.type === eN && ON.quality === tN) return ON.result;
                try {
                  const ON = document.createElement("canvas");
                  ON.width = NN.naturalWidth, ON.height = NN.naturalHeight;
                  const VN = ON.getContext("2d");
                  if (!VN) return nN;
                  VN.drawImage(NN, 0, 0);
                  const uN = ON.toDataURL(eN || "image/webp", null != tN ? tN : .4),
                    KN = nN.length > uN.length ? uN : nN;
                  if (Dn.size >= 10) {
                    const NN = Dn.keys().next().value;
                    void 0 !== NN && Dn.delete(NN)
                  }
                  return Dn.set(nN, {
                    type: eN,
                    quality: tN,
                    result: KN
                  }), KN
                } catch (NN) {
                  return nN
                }
              }(ON, eN, VN.type, VN.quality)), Pn(NN, VN)
            }
            if ("image" === nN) return Pn(eN, VN)
          }
          return eN
        }
        if ("xlink:href" === eN && "#" !== tN[0]) {
          const eN = xn(NN, tN);
          return "image" === nN && eN.startsWith("data:") ? Pn(eN, VN) : eN
        }
        return "background" !== eN || "table" !== nN && "td" !== nN && "th" !== nN ? "srcset" === eN ? function(NN, nN) {
          if ("" === nN.trim()) return nN;
          let eN = 0;

          function tN(NN) {
            let tN;
            const ON = NN.exec(nN.substring(eN));
            return ON ? (tN = ON[0], eN += tN.length, tN) : ""
          }
          const ON = [];
          for (; tN(Un), nN.length > eN;) {
            let VN = tN(kn);
            if ("," === VN.slice(-1)) VN = xn(NN, VN.substring(0, VN.length - 1)), ON.push(VN);
            else {
              let tN = "";
              VN = xn(NN, VN);
              let uN = !1;
              for (;;) {
                const NN = nN.charAt(eN);
                if ("" === NN) {
                  ON.push((VN + tN).trim());
                  break
                }
                if (uN) ")" === NN && (uN = !1);
                else {
                  if ("," === NN) {
                    eN += 1, ON.push((VN + tN).trim());
                    break
                  }
                  "(" === NN && (uN = !0)
                }
                tN += NN, eN += 1
              }
            }
          }
          return ON.join(", ")
        }(NN, tN) : "style" === eN ? yn(tN, an(NN)) : "object" === nN && "data" === eN ? xn(NN, tN) : tN : xn(NN, tN)
      }

      function mn(NN, nN, eN) {
        return ("video" === NN || "audio" === NN) && "autoplay" === Yn(nN)
      }

      function Wn(NN) {
        return "string" == typeof NN && Yn(NN).split(/\s+/).includes("stylesheet")
      }

      function zn(NN, nN, eN) {
        if (!NN) return !1;
        if (NN.nodeType !== NN.ELEMENT_NODE) return !!eN && zn(GN.parentNode(NN), nN, eN);
        for (let tN = NN.classList.length; tN--;)
          if (nN.test(NN.classList[tN])) return !0;
        return !!eN && zn(GN.parentNode(NN), nN, eN)
      }

      function qn(NN, nN, eN, tN) {
        let ON;
        if (Vn(NN)) {
          if (ON = NN, !GN.childNodes(ON).length) return !1
        } else {
          if (null === GN.parentElement(NN)) return !1;
          ON = GN.parentElement(NN)
        }
        try {
          if ("string" == typeof nN) {
            if (tN) {
              if (ON.closest(`.${nN}`)) return !0
            } else if (ON.classList.contains(nN)) return !0
          } else if (zn(ON, nN, tN)) return !0;
          if (eN)
            if (tN) {
              if (ON.closest(eN)) return !0
            } else if (ON.matches(eN)) return !0
        } catch (NN) {}
        return !1
      }

      function An(NN, nN, eN) {
        const tN = NN.removeEventListener;
        "function" == typeof tN && tN.call(NN, nN, eN)
      }
      var Ne = new Map;

      function ne(NN, nN) {
        return Array.from(NN.styleSheets).find((NN => NN.href === nN))
      }

      function ee(NN) {
        return null == NN ? "" : NN.toLowerCase()
      }
      var te = !1,
        Oe = !1;

      function Ve(NN, nN) {
        const {
          doc: eN,
          mirror: tN,
          blockClass: ON,
          blockSelector: VN,
          maskTextClass: uN,
          maskTextSelector: KN,
          skipChild: HN = !1,
          inlineStylesheet: FN = !0,
          maskInputOptions: fN = {},
          maskTextFn: rN,
          maskInputFn: dN,
          maskAllElementAttributes: BN = !1,
          maskAttributeFn: jN,
          slimDOMOptions: TN,
          dataURLOptions: hN = {},
          inlineImages: RN = !1,
          recordCanvas: XN = !1,
          canvasMaskingConfigured: YN,
          onSerialize: gN,
          onIframeLoad: JN,
          iframeLoadTimeout: iN = 5e3,
          onIframeListenerRegistered: wN,
          onStylesheetLoad: ZN,
          stylesheetLoadTimeout: bN = 5e3,
          keepIframeSrcFn: sN = () => !1,
          newlyAddedElement: cN = !1,
          depth: oN = 0,
          maxDepth: yN = 50
        } = nN;
        let {
          needsMask: CN
        } = nN, {
          preserveWhiteSpace: MN = !0
        } = nN;
        if (oN >= yN) return Oe = !0, te || (te = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${yN}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        CN || (CN = qn(NN, uN, KN, void 0 === CN)), DN > 0 && (IN.nodeCount += 1);
        const pN = function(NN, nN) {
          const {
            doc: eN,
            mirror: tN,
            blockClass: ON,
            blockSelector: VN,
            needsMask: uN,
            inlineStylesheet: KN,
            maskInputOptions: HN = {},
            maskTextFn: FN,
            maskInputFn: fN,
            maskAllElementAttributes: rN = !1,
            maskAttributeFn: dN,
            dataURLOptions: BN = {},
            inlineImages: jN,
            recordCanvas: TN,
            canvasMaskingConfigured: hN,
            keepIframeSrcFn: RN,
            newlyAddedElement: XN = !1
          } = nN, YN = function(NN, nN) {
            if (!nN.hasNode(NN)) return;
            const eN = nN.getId(NN);
            return 1 === eN ? void 0 : eN
          }(eN, tN);
          switch (NN.nodeType) {
            case NN.DOCUMENT_NODE:
              return "CSS1Compat" !== NN.compatMode ? {
                type: LN.Document,
                childNodes: [],
                compatMode: NN.compatMode
              } : {
                type: LN.Document,
                childNodes: []
              };
            case NN.DOCUMENT_TYPE_NODE:
              return {
                type: LN.DocumentType, name: NN.name, publicId: NN.publicId, systemId: NN.systemId, rootId: YN
              };
            case NN.ELEMENT_NODE:
              return function(NN, nN) {
                const {
                  doc: eN,
                  blockClass: tN,
                  blockSelector: ON,
                  inlineStylesheet: VN,
                  maskInputOptions: uN = {},
                  maskInputFn: KN,
                  maskAllElementAttributes: HN = !1,
                  maskAttributeFn: FN,
                  dataURLOptions: fN = {},
                  inlineImages: rN,
                  recordCanvas: dN,
                  canvasMaskingConfigured: BN,
                  keepIframeSrcFn: jN,
                  newlyAddedElement: TN = !1,
                  rootId: hN
                } = nN, RN = function(NN, nN, eN) {
                  try {
                    if ("string" == typeof nN) {
                      if (NN.classList.contains(nN)) return !0
                    } else
                      for (let eN = NN.classList.length; eN--;)
                        if (nN.test(NN.classList[eN])) return !0;
                    if (eN) return NN.matches(eN)
                  } catch (NN) {}
                  return !1
                }(NN, tN, ON), XN = function(NN) {
                  if (NN instanceof HTMLFormElement) return "form";
                  const nN = Yn(NN.tagName);
                  return vn.test(nN) ? "div" : nN
                }(NN), YN = new Set;
                let gN = {};
                const JN = NN.attributes.length;
                for (let LN = 0; JN > LN; LN++) {
                  const nN = NN.attributes[LN];
                  mn(XN, nN.name) || (gN[nN.name] = En(eN, XN, Yn(nN.name), nN.value, NN, fN))
                }
                if ("link" === XN && VN && !RN && Wn(gN.rel)) {
                  let nN = NN.sheet;
                  if (!nN) {
                    const tN = function(NN) {
                      return NN.href
                    }(NN);
                    tN && (nN = ne(eN, tN), !nN && tN.includes(".css")) && (nN = ne(eN, window.location.origin + "/" + tN.replace(window.location.href, "")))
                  }
                  let tN = null;
                  nN && (AN(nN) ? DN > 0 && (UN.push(NN), QN += 1) : tN = rn(nN)), tN && (delete gN.rel, delete gN.href, gN._cssText = tN)
                }
                var iN;
                if ("style" === XN && NN.sheet && !(NN.innerText || GN.textContent(NN) || "").trim().length) {
                  const nN = zN((() => rn(NN.sheet)));
                  nN && (gN._cssText = nN)
                }
                if ("input" === XN || "textarea" === XN || "select" === XN) {
                  const nN = NN.value,
                    eN = NN.checked;
                  "radio" !== gN.type && "checkbox" !== gN.type && "submit" !== gN.type && "button" !== gN.type && nN ? gN.value = Xn({
                    element: NN,
                    type: Zn(NN),
                    tagName: XN,
                    value: nN,
                    maskInputOptions: uN,
                    maskInputFn: KN
                  }) : eN && (gN.checked = eN)
                }
                if ("option" === XN && (NN.selected && !uN.select ? gN.selected = !0 : delete gN.selected), "dialog" === XN && NN.open) {
                  try {
                    gN.rr_open_mode = NN.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (NN) {
                    gN.rr_open_mode = "modal", gN.ph_rr_could_not_detect_modal = !0
                  }
                  YN.add("rr_open_mode")
                }
                if ("canvas" === XN && dN && !(null == BN ? void 0 : BN())) try {
                  if ("2d" === NN.__context)(function(NN) {
                    const nN = NN.getContext("2d");
                    if (!nN) return !0;
                    for (let eN = 0; NN.width > eN; eN += 50)
                      for (let tN = 0; NN.height > tN; tN += 50) {
                        const ON = nN.getImageData,
                          VN = wn in ON ? ON[wn] : ON;
                        let uN;
                        try {
                          uN = VN.call(nN, eN, tN, Math.min(50, NN.width - eN), Math.min(50, NN.height - tN))
                        } catch (NN) {
                          return !1
                        }
                        if (new Uint32Array(uN.data.buffer).some((NN => 0 !== NN))) return !1
                      }
                    return !0
                  })(NN) || (gN.rr_dataURL = NN.toDataURL(fN.type, fN.quality));
                  else if (!("__context" in NN)) {
                    const nN = NN.toDataURL(fN.type, fN.quality),
                      tN = eN.createElement("canvas");
                    tN.width = NN.width, tN.height = NN.height, nN !== tN.toDataURL(fN.type, fN.quality) && (gN.rr_dataURL = nN)
                  }
                } catch (NN) {
                  "SecurityError" === (null == (iN = NN) ? void 0 : iN.name) ? Sn || (Sn = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", iN)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", iN)
                }
                let wN, ZN = !1;
                if ("img" === XN && rN) {
                  Cn || (Cn = eN.createElement("canvas"), Mn = Cn.getContext("2d"));
                  const nN = NN,
                    tN = nN.currentSrc || nN.getAttribute("src") || "<unknown-src>",
                    ON = nN.crossOrigin,
                    VN = (nN, eN) => ZN ? Jn({
                      element: NN,
                      name: nN,
                      value: eN,
                      maskAllElementAttributes: HN,
                      maskAttributeFn: FN
                    }) : eN,
                    uN = () => {
                      An(nN, "load", uN);
                      try {
                        Cn.width = nN.naturalWidth, Cn.height = nN.naturalHeight, Mn.drawImage(nN, 0, 0);
                        const NN = Cn.toDataURL(fN.type, fN.quality);
                        gN.rr_dataURL = VN("rr_dataURL", NN)
                      } catch (NN) {
                        if ("anonymous" !== nN.crossOrigin) return nN.crossOrigin = "anonymous", void(nN.complete && 0 !== nN.naturalWidth ? uN() : nN.addEventListener("load", uN));
                        console.warn(`Cannot inline img src=${tN}! Error: ${NN}`)
                      }
                      "anonymous" === nN.crossOrigin && (ON ? gN.crossOrigin = VN("crossOrigin", ON) : nN.removeAttribute("crossorigin"))
                    };
                  nN.complete && 0 !== nN.naturalWidth ? uN() : nN.addEventListener("load", uN)
                }
                if ("audio" === XN || "video" === XN) {
                  const nN = gN;
                  nN.rr_mediaState = NN.paused ? "paused" : "played", YN.add("rr_mediaState"), nN.rr_mediaCurrentTime = NN.currentTime, nN.rr_mediaPlaybackRate = NN.playbackRate, nN.rr_mediaMuted = NN.muted, nN.rr_mediaLoop = NN.loop, nN.rr_mediaVolume = NN.volume
                }
                if (TN || (NN.scrollLeft && (gN.rr_scrollLeft = NN.scrollLeft), NN.scrollTop && (gN.rr_scrollTop = NN.scrollTop)), RN) {
                  var bN, sN, cN;
                  const {
                    width: nN,
                    height: tN,
                    left: ON,
                    top: VN
                  } = NN.getBoundingClientRect(), uN = null === (bN = eN.defaultView) || void 0 === bN ? void 0 : bN.getComputedStyle(NN);
                  gN = {
                    class: gN.class,
                    rr_width: `${nN}px`,
                    rr_height: `${tN}px`,
                    rr_left: `${Math.floor(ON+((null===(sN=eN.defaultView)||void 0===sN?void 0:sN.scrollX)||0))}px`,
                    rr_top: `${Math.floor(VN+((null===(cN=eN.defaultView)||void 0===cN?void 0:cN.scrollY)||0))}px`
                  }, YN.add("rr_width"), YN.add("rr_height"), YN.add("rr_left"), YN.add("rr_top"), uN && (gN.rr_position = uN.position || "static", YN.add("rr_position"), uN.transform && "none" !== uN.transform && (gN.rr_transform = uN.transform, YN.add("rr_transform")), uN.display && uN.display.startsWith("inline") && (gN.rr_display = uN.display, YN.add("rr_display")))
                }
                if ("iframe" !== XN || jN(gN.src) || (NN.contentDocument || (gN.rr_src = gN.src), delete gN.src), HN || FN)
                  for (const [LN, GN] of Object.entries(gN)) "string" != typeof GN && null !== GN || (gN[LN] = Jn({
                    element: NN,
                    name: LN,
                    value: GN,
                    maskAllElementAttributes: HN,
                    maskAttributeFn: FN,
                    isGenerated: YN.has(LN)
                  }));
                ZN = !0;
                try {
                  customElements.get(XN) && (wN = !0)
                } catch (NN) {}
                return {
                  type: LN.Element,
                  tagName: XN,
                  attributes: gN,
                  childNodes: [],
                  isSVG: (oN = NN, Boolean("svg" === oN.tagName || oN.ownerSVGElement) || void 0),
                  needBlock: RN,
                  rootId: hN,
                  isCustom: wN
                };
                var oN
              }(NN, {
                doc: eN,
                blockClass: ON,
                blockSelector: VN,
                inlineStylesheet: KN,
                maskInputOptions: HN,
                maskInputFn: fN,
                maskAllElementAttributes: rN,
                maskAttributeFn: dN,
                dataURLOptions: BN,
                inlineImages: jN,
                recordCanvas: TN,
                canvasMaskingConfigured: hN,
                keepIframeSrcFn: RN,
                newlyAddedElement: XN,
                rootId: YN
              });
            case NN.TEXT_NODE:
              return function(NN, nN) {
                const {
                  needsMask: eN,
                  maskTextFn: tN,
                  rootId: ON
                } = nN, VN = GN.parentNode(NN), uN = VN && VN.tagName;
                let KN = GN.textContent(NN);
                const HN = "STYLE" === uN || void 0,
                  FN = "SCRIPT" === uN || void 0;
                if (HN && KN) {
                  try {
                    var fN;
                    if (NN.nextSibling || NN.previousSibling);
                    else if (AN(VN.sheet));
                    else if (null === (fN = VN.sheet) || void 0 === fN ? void 0 : fN.cssRules) {
                      const NN = rn(VN.sheet);
                      NN && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(NN) && (KN = NN)
                    }
                  } catch (nN) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${nN}`, NN)
                  }
                  KN = yn(KN, an(nN.doc))
                }
                return FN && (KN = "SCRIPT_PLACEHOLDER"), !HN && !FN && KN && eN && (KN = tN ? tN(KN, GN.parentElement(NN)) : KN.replace(/[\S]/g, "*")), {
                  type: LN.Text,
                  textContent: KN || "",
                  isStyle: HN,
                  rootId: ON
                }
              }(NN, {
                doc: eN,
                needsMask: uN,
                maskTextFn: FN,
                rootId: YN
              });
            case NN.CDATA_SECTION_NODE:
              return {
                type: LN.CDATA, textContent: "", rootId: YN
              };
            case NN.COMMENT_NODE:
              return {
                type: LN.Comment, textContent: GN.textContent(NN) || "", rootId: YN
              };
            default:
              return !1
          }
        }(NN, {
          doc: eN,
          mirror: tN,
          blockClass: ON,
          blockSelector: VN,
          needsMask: CN,
          inlineStylesheet: FN,
          maskInputOptions: fN,
          maskTextFn: rN,
          maskInputFn: dN,
          maskAllElementAttributes: BN,
          maskAttributeFn: jN,
          dataURLOptions: hN,
          inlineImages: RN,
          recordCanvas: XN,
          canvasMaskingConfigured: YN,
          keepIframeSrcFn: sN,
          newlyAddedElement: cN
        });
        if (!pN) return console.warn(NN, "not serialized"), null;
        let vN;
        vN = tN.hasNode(NN) ? tN.getId(NN) : function(NN, nN) {
          if (nN.comment && NN.type === LN.Comment) return !0;
          if (NN.type === LN.Element) {
            if (nN.script && ("script" === NN.tagName || "link" === NN.tagName && ("preload" === NN.attributes.rel && "script" === NN.attributes.as || "modulepreload" === NN.attributes.rel) || "link" === NN.tagName && "prefetch" === NN.attributes.rel && "string" == typeof NN.attributes.href && "js" === function(NN) {
                var nN;
                let eN;
                try {
                  eN = new URL(NN, window.location.href)
                } catch (NN) {
                  return null
                }
                const tN = eN.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (nN = null == tN ? void 0 : tN[1]) && void 0 !== nN ? nN : null
              }(NN.attributes.href))) return !0;
            if (nN.headFavicon && ("link" === NN.tagName && "shortcut icon" === NN.attributes.rel || "meta" === NN.tagName && (ee(NN.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === ee(NN.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(ee(NN.attributes.rel))))) return !0;
            if ("meta" === NN.tagName) {
              if (nN.headMetaDescKeywords && ee(NN.attributes.name).match(/^description|keywords$/)) return !0;
              if (nN.headMetaSocial && (ee(NN.attributes.property).match(/^(og|twitter|fb):/) || ee(NN.attributes.name).match(/^(og|twitter):/) || "pinterest" === ee(NN.attributes.name))) return !0;
              if (nN.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(ee(NN.attributes.name))) return !0;
              if (nN.headMetaHttpEquiv && void 0 !== NN.attributes["http-equiv"]) return !0;
              if (nN.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(ee(NN.attributes.name)) || ee(NN.attributes.property).match(/^article:/) || ee(NN.attributes.property).match(/^product:/))) return !0;
              if (nN.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(ee(NN.attributes.name))) return !0
            }
          }
          return !1
        }(pN, TN) || !MN && pN.type === LN.Text && !pN.isStyle && !pN.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : In();
        const SN = Object.assign(pN, {
          id: vN
        });
        if (tN.add(NN, SN), -2 === vN) return null;
        gN && gN(NN);
        let kN = !HN;
        if (SN.type === LN.Element) {
          kN = kN && !SN.needBlock, delete SN.needBlock;
          const nN = GN.shadowRoot(NN);
          nN && Kn(nN) && (SN.isShadowHost = !0)
        }
        if ((SN.type === LN.Document || SN.type === LN.Element) && kN) {
          TN.headWhitespace && SN.type === LN.Element && "head" === SN.tagName && (MN = !1);
          const nN = {
            doc: eN,
            mirror: tN,
            blockClass: ON,
            blockSelector: VN,
            needsMask: CN,
            maskTextClass: uN,
            maskTextSelector: KN,
            skipChild: HN,
            inlineStylesheet: FN,
            maskInputOptions: fN,
            maskTextFn: rN,
            maskInputFn: dN,
            maskAllElementAttributes: BN,
            maskAttributeFn: jN,
            slimDOMOptions: TN,
            dataURLOptions: hN,
            inlineImages: RN,
            recordCanvas: XN,
            canvasMaskingConfigured: YN,
            preserveWhiteSpace: MN,
            onSerialize: gN,
            onIframeLoad: JN,
            iframeLoadTimeout: iN,
            onIframeListenerRegistered: wN,
            onStylesheetLoad: ZN,
            stylesheetLoadTimeout: bN,
            keepIframeSrcFn: sN,
            depth: oN + 1,
            maxDepth: yN
          };
          if (SN.type === LN.Element && "textarea" === SN.tagName && void 0 !== SN.attributes.value);
          else
            for (const eN of Array.from(GN.childNodes(NN))) {
              const NN = Ve(eN, nN);
              NN && SN.childNodes.push(NN)
            }
          let cN = null;
          if (Vn(NN) && (cN = GN.shadowRoot(NN)))
            for (const NN of Array.from(GN.childNodes(cN))) {
              const eN = Ve(NN, nN);
              eN && (Kn(cN) && (eN.isShadow = !0), SN.childNodes.push(eN))
            }
        }
        const lN = GN.parentNode(NN);
        if (lN && un(lN) && Kn(lN) && (SN.isShadow = !0), SN.type === LN.Element && "iframe" === SN.tagName) {
          const nN = function(NN, nN, eN) {
            const tN = () => {},
              ON = NN.contentWindow;
            if (!ON) return tN;
            let VN;
            try {
              VN = ON.document.readyState
            } catch (NN) {
              return tN
            }
            const uN = () => nN();
            if ("complete" !== VN) {
              let tN = !1,
                ON = null;
              const VN = () => {
                  tN || (tN = !0, null !== ON && (clearTimeout(ON), ON = null), An(NN, "load", KN), NN.addEventListener("load", uN), nN())
                },
                KN = () => VN();
              return ON = setTimeout(VN, eN), NN.addEventListener("load", KN), () => {
                null !== ON && (clearTimeout(ON), ON = null), tN ? An(NN, "load", uN) : (tN = !0, An(NN, "load", KN))
              }
            }
            const KN = "about:blank";
            let HN;
            try {
              HN = ON.location.href
            } catch (NN) {
              return tN
            }
            if (HN !== KN || NN.src === KN || "" === NN.src) {
              const eN = setTimeout(nN, 0);
              return NN.addEventListener("load", uN), () => {
                clearTimeout(eN), An(NN, "load", uN)
              }
            }
            return NN.addEventListener("load", uN), () => {
              An(NN, "load", uN)
            }
          }(NN, (() => {
            const nN = NN.contentDocument;
            if (nN && JN) {
              const eN = Ve(nN, {
                doc: nN,
                mirror: tN,
                blockClass: ON,
                blockSelector: VN,
                needsMask: CN,
                maskTextClass: uN,
                maskTextSelector: KN,
                skipChild: !1,
                inlineStylesheet: FN,
                maskInputOptions: fN,
                maskTextFn: rN,
                maskInputFn: dN,
                maskAllElementAttributes: BN,
                maskAttributeFn: jN,
                slimDOMOptions: TN,
                dataURLOptions: hN,
                inlineImages: RN,
                recordCanvas: XN,
                canvasMaskingConfigured: YN,
                preserveWhiteSpace: MN,
                onSerialize: gN,
                onIframeLoad: JN,
                iframeLoadTimeout: iN,
                onIframeListenerRegistered: wN,
                onStylesheetLoad: ZN,
                stylesheetLoadTimeout: bN,
                keepIframeSrcFn: sN,
                depth: oN + 1,
                maxDepth: yN
              });
              eN && JN(NN, eN)
            }
          }), iN);
          null == wN || wN(NN, nN)
        }
        return SN.type === LN.Element && "link" === SN.tagName && Wn(SN.attributes.rel) && function(nN, HN, LN) {
          if (Ne.has(nN)) return;
          let wN;
          try {
            wN = nN.sheet
          } catch (NN) {
            return
          }
          if (wN) return;
          const GN = new AbortController;
          let cN = !1;
          const DN = () => {
              if (!cN) {
                cN = !0;
                try {
                  (() => {
                    if (ZN) {
                      const nN = Ve(NN, {
                        doc: eN,
                        mirror: tN,
                        blockClass: ON,
                        blockSelector: VN,
                        needsMask: CN,
                        maskTextClass: uN,
                        maskTextSelector: KN,
                        skipChild: !1,
                        inlineStylesheet: FN,
                        maskInputOptions: fN,
                        maskTextFn: rN,
                        maskInputFn: dN,
                        maskAllElementAttributes: BN,
                        maskAttributeFn: jN,
                        slimDOMOptions: TN,
                        dataURLOptions: hN,
                        inlineImages: RN,
                        recordCanvas: XN,
                        canvasMaskingConfigured: YN,
                        preserveWhiteSpace: MN,
                        onSerialize: gN,
                        onIframeLoad: JN,
                        iframeLoadTimeout: iN,
                        onStylesheetLoad: ZN,
                        stylesheetLoadTimeout: bN,
                        keepIframeSrcFn: sN,
                        depth: oN,
                        maxDepth: yN
                      });
                      nN && ZN(NN, nN)
                    }
                  })()
                } finally {
                  Ne.delete(nN), GN.abort()
                }
              }
            },
            pN = setTimeout(DN, LN);
          GN.signal.addEventListener("abort", (() => clearTimeout(pN)), {
            once: !0
          }), nN.addEventListener("load", DN, {
            signal: GN.signal,
            once: !0
          }), Ne.set(nN, GN)
        }(NN, 0, bN), SN
      }

      function ue(NN) {
        return !0 === NN || "all" === NN ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === NN,
          headMetaDescKeywords: "all" === NN,
          headTitleMutations: "all" === NN
        } : !1 === NN ? {} : NN
      }
      var Ke = class NN {
        constructor() {
          On(this, "parentElement", null), On(this, "parentNode", null), On(this, "ownerDocument", void 0), On(this, "firstChild", null), On(this, "lastChild", null), On(this, "previousSibling", null), On(this, "nextSibling", null), On(this, "ELEMENT_NODE", 1), On(this, "TEXT_NODE", 3), On(this, "nodeType", void 0), On(this, "nodeName", void 0), On(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const NN = [];
          let nN = this.firstChild;
          for (; nN;) NN.push(nN), nN = nN.nextSibling;
          return NN
        }
        contains(nN) {
          if (!(nN instanceof NN)) return !1;
          if (nN.ownerDocument !== this.ownerDocument) return !1;
          if (nN === this) return !0;
          for (; nN.parentNode;) {
            if (nN.parentNode === this) return !0;
            nN = nN.parentNode
          }
          return !1
        }
        appendChild(NN) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(NN, nN) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(NN) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function He(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const tN = {
          capture: !0,
          passive: !0
        };
        return eN.addEventListener(NN, nN, tN), () => Fe(eN, NN, nN, tN)
      }

      function Fe(NN, nN, eN, tN) {
        fe((() => {
          const ON = NN.removeEventListener;
          "function" == typeof ON && (void 0 !== tN ? ON.call(NN, nN, eN, tN) : ON.call(NN, nN, eN))
        }))
      }

      function fe(NN) {
        try {
          NN()
        } catch (NN) {
          if (!(NN instanceof DOMException && "SecurityError" === NN.name)) throw NN
        }
      }

      function re(NN) {
        NN.forEach((NN => {
          if ("function" == typeof NN) try {
            NN()
          } catch (NN) {}
        }))
      }
      var de = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        Le = {
          map: {},
          getId: () => (console.warn(de), -1),
          juN: () => (console.warn(de), null),
          removeNodeFromMap() {
            console.warn(de)
          },
          has: () => (console.warn(de), !1),
          reset() {
            console.warn(de)
          }
        };

      function Be(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          tN = null,
          ON = 0;
        return function() {
          for (var VN = arguments.length, uN = new Array(VN), KN = 0; KN < VN; KN++) uN[KN] = arguments[KN];
          const HN = Date.now();
          ON || !1 !== eN.leading || (ON = HN);
          const FN = nN - (HN - ON),
            fN = this;
          0 >= FN || FN > nN ? (tN && (clearTimeout(tN), tN = null), ON = HN, NN.apply(fN, uN)) : tN || !1 === eN.trailing || (tN = setTimeout((() => {
            ON = !1 === eN.leading ? 0 : Date.now(), tN = null, NN.apply(fN, uN)
          }), FN))
        }
      }

      function je(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const VN = ON.Object.getOwnPropertyDescriptor(NN, nN),
          uN = () => je(NN, nN, VN || {}, !0);
        if (tN) return ON.Object.defineProperty(NN, nN, eN), uN;
        const KN = function(NN) {
          let nN = "function" == typeof NN.setTimeout ? NN.setTimeout : void 0;
          try {
            var eN, tN;
            const ON = null === (eN = NN.Zone) || void 0 === eN || null === (tN = eN.__symbol__) || void 0 === tN ? void 0 : tN.call(eN, "setTimeout"),
              VN = ON ? NN[ON] : void 0;
            "function" == typeof VN && (nN = VN)
          } catch (NN) {}
          if (!nN) return () => {};
          const ON = nN;
          return nN => {
            try {
              ON.call(NN, nN, 0)
            } catch (NN) {}
          }
        }(ON);
        return ON.Object.defineProperty(NN, nN, {
          set(NN) {
            if (KN((() => {
                try {
                  eN.set.call(this, NN)
                } catch (NN) {}
              })), VN && VN.set) {
              if (VN.get) try {
                VN.get.call(this)
              } catch (NN) {
                return
              }
              VN.set.call(this, NN)
            }
          }
        }), uN
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (Le = new Proxy(Le, {
        get: (NN, nN, eN) => ("map" === nN && console.warn(de), Reflect.get(NN, nN, eN))
      }));
      var Te = Date.now;

      function he(NN) {
        var nN, eN, tN, ON;
        const VN = NN.document;
        return {
          left: VN.scrollingElement ? VN.scrollingElement.scrollLeft : void 0 !== NN.pageXOffset ? NN.pageXOffset : VN.documentElement.scrollLeft || (null == VN ? void 0 : VN.body) && (null === (nN = GN.parentElement(VN.body)) || void 0 === nN ? void 0 : nN.scrollLeft) || (null == VN || null === (eN = VN.body) || void 0 === eN ? void 0 : eN.scrollLeft) || 0,
          top: VN.scrollingElement ? VN.scrollingElement.scrollTop : void 0 !== NN.pageYOffset ? NN.pageYOffset : (null == VN ? void 0 : VN.documentElement.scrollTop) || (null == VN ? void 0 : VN.body) && (null === (tN = GN.parentElement(VN.body)) || void 0 === tN ? void 0 : tN.scrollTop) || (null == VN || null === (ON = VN.body) || void 0 === ON ? void 0 : ON.scrollTop) || 0
        }
      }

      function Re() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function Xe() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function Ye(NN) {
        return NN ? NN.nodeType === NN.ELEMENT_NODE ? NN : GN.parentElement(NN) : null
      }

      function ge(NN, nN, eN, tN) {
        if (!NN) return !1;
        const ON = Ye(NN);
        if (!ON) return !1;
        try {
          if ("string" == typeof nN) {
            if (ON.classList.contains(nN)) return !0;
            if (tN && null !== ON.closest("." + nN)) return !0
          } else if (zn(ON, nN, tN)) return !0
        } catch (NN) {}
        if (eN) {
          if (ON.matches(eN)) return !0;
          if (tN && null !== ON.closest(eN)) return !0
        }
        return !1
      }

      function Je(NN, nN, eN) {
        return !("TITLE" !== NN.tagName || !eN.headTitleMutations) || -2 === nN.getId(NN)
      }

      function ie(NN, nN) {
        if (un(NN)) return !1;
        const eN = nN.getId(NN);
        if (!nN.has(eN)) return !0;
        const tN = GN.parentNode(NN);
        return (!tN || tN.nodeType !== NN.DOCUMENT_NODE) && (!tN || ie(tN, nN))
      }

      function we(NN) {
        return Boolean(NN.changedTouches)
      }

      function Ze(NN, nN) {
        return Boolean("IFRAME" === NN.nodeName && nN.getMeta(NN))
      }

      function be(NN, nN) {
        return Boolean("LINK" === NN.nodeName && NN.nodeType === NN.ELEMENT_NODE && NN.getAttribute && "stylesheet" === NN.getAttribute("rel") && nN.getMeta(NN))
      }

      function Ge(NN) {
        return !!NN && (NN instanceof Ke && "shadowRoot" in NN ? Boolean(NN.shadowRoot) : Boolean(GN.shadowRoot(NN)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (Te = () => (new Date).getTime());
      var se = class {
        constructor() {
          On(this, "id", 1), On(this, "styleIDMap", new WeakMap), On(this, "idStyleMap", new Map)
        }
        getId(NN) {
          var nN;
          return null !== (nN = this.styleIDMap.get(NN)) && void 0 !== nN ? nN : -1
        }
        has(NN) {
          return this.styleIDMap.has(NN)
        }
        add(NN, nN) {
          if (this.has(NN)) return this.getId(NN);
          let eN;
          return eN = void 0 === nN ? this.id++ : nN, this.styleIDMap.set(NN, eN), this.idStyleMap.set(eN, NN), eN
        }
        getStyle(NN) {
          return this.idStyleMap.get(NN) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function ce(NN) {
        var nN;
        let eN = null;
        return "getRootNode" in NN && (null === (nN = GN.getRootNode(NN)) || void 0 === nN ? void 0 : nN.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && GN.host(GN.getRootNode(NN)) && (eN = GN.host(GN.getRootNode(NN))), eN
      }

      function oe(NN) {
        const nN = NN.ownerDocument;
        if (!nN) return !1;
        if (GN.contains(nN, NN)) return !0;
        const eN = GN.isConnected(NN);
        return "boolean" == typeof eN ? eN : function(NN) {
          const nN = NN.ownerDocument;
          if (!nN) return !1;
          const eN = function(NN) {
            let nN, eN = NN;
            for (; nN = ce(eN);) eN = nN;
            return eN
          }(NN);
          return GN.contains(nN, eN)
        }(NN)
      }

      function ye(NN) {
        return "__ln" in NN
      }
      var Ce, Me = class {
          constructor() {
            On(this, "length", 0), On(this, "head", null), On(this, "tail", null)
          }
          get(NN) {
            if (NN >= this.length) throw new Error("Position outside of list range");
            let nN = this.head;
            for (let eN = 0; NN > eN; eN++) nN = (null == nN ? void 0 : nN.next) || null;
            return nN
          }
          addNode(NN) {
            const nN = {
              value: NN,
              previous: null,
              next: null
            };
            if (NN.__ln = nN, NN.previousSibling && ye(NN.previousSibling)) {
              const eN = NN.previousSibling.__ln.next;
              nN.next = eN, nN.previous = NN.previousSibling.__ln, NN.previousSibling.__ln.next = nN, eN && (eN.previous = nN)
            } else if (NN.nextSibling && ye(NN.nextSibling) && NN.nextSibling.__ln.previous) {
              const eN = NN.nextSibling.__ln.previous;
              nN.previous = eN, nN.next = NN.nextSibling.__ln, NN.nextSibling.__ln.previous = nN, eN && (eN.next = nN)
            } else this.head && (this.head.previous = nN), nN.next = this.head, this.head = nN;
            null === nN.next && (this.tail = nN), this.length++
          }
          removeNode(NN) {
            const nN = NN.__ln;
            this.head && (nN.previous ? (nN.previous.next = nN.next, nN.next ? nN.next.previous = nN.previous : this.tail = nN.previous) : (this.head = nN.next, this.head ? this.head.previous = null : this.tail = null), NN.__ln && delete NN.__ln, this.length--)
          }
        },
        De = (NN, nN) => `${NN}@${nN}`,
        pe = class {
          constructor() {
            On(this, "frozen", !1), On(this, "locked", !1), On(this, "texts", []), On(this, "attributes", []), On(this, "attributeMap", new WeakMap), On(this, "generatedAttributes", new WeakMap), On(this, "removes", []), On(this, "mapRemoves", new Set), On(this, "movedMap", {}), On(this, "addedSet", new Set), On(this, "movedSet", new Set), On(this, "droppedSet", new Set), On(this, "removesSubTreeCache", new Set), On(this, "mutationCb", void 0), On(this, "blockClass", void 0), On(this, "blockSelector", void 0), On(this, "maskTextClass", void 0), On(this, "maskTextSelector", void 0), On(this, "inlineStylesheet", void 0), On(this, "maskInputOptions", void 0), On(this, "maskTextFn", void 0), On(this, "maskInputFn", void 0), On(this, "maskAllElementAttributes", void 0), On(this, "maskAttributeFn", void 0), On(this, "keepIframeSrcFn", void 0), On(this, "recordCanvas", void 0), On(this, "canvasMaskingConfigured", void 0), On(this, "inlineImages", void 0), On(this, "slimDOMOptions", void 0), On(this, "dataURLOptions", void 0), On(this, "doc", void 0), On(this, "mirror", void 0), On(this, "iframeManager", void 0), On(this, "stylesheetManager", void 0), On(this, "shadowDomManager", void 0), On(this, "canvasManager", void 0), On(this, "processedNodeManager", void 0), On(this, "unattachedDoc", void 0), On(this, "canvasManagerReleased", !1), On(this, "processMutations", (NN => {
              NN.forEach(this.processMutation), this.emit()
            })), On(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const NN = sN(),
                nN = CN();
              try {
                this.processBufferedMutations()
              } finally {
                eN = sN() - NN, tN = nN, DN > 0 || MN(eN, null != tN ? tN : cN) || eN > xN.slowestBatchMs && (xN.slowestBatchMs = eN)
              }
              var eN, tN
            })), On(this, "processBufferedMutations", (() => {
              const NN = [],
                nN = new Set,
                eN = new Me,
                tN = NN => {
                  let nN = NN,
                    eN = -2;
                  for (; - 2 === eN;) nN = nN && nN.nextSibling, eN = nN && this.mirror.getId(nN);
                  return eN
                };
              let ON;
              const VN = VN => {
                var uN;
                const KN = GN.parentNode(VN);
                if (!KN || !oe(VN) || "TEXTAREA" === KN.tagName) return;
                if (this.isBlockedAtEmission(KN)) return;
                const HN = un(KN) ? this.mirror.getId(ce(VN)) : this.mirror.getId(KN),
                  FN = tN(VN);
                if (-1 === HN || -1 === FN) return eN.addNode(VN);
                null !== (uN = ON) && void 0 !== uN || (ON = {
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
                  onSerialize: NN => {
                    Ze(NN, this.mirror) && this.iframeManager.addIframe(NN), be(NN, this.mirror) && this.stylesheetManager.trackLinkElement(NN), Ge(NN) && !ge(NN, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(GN.shadowRoot(NN), this.doc)
                  },
                  onIframeLoad: (NN, nN) => {
                    this.iframeManager.attachIframe(NN, nN), this.shadowDomManager.observeAttachShadow(NN)
                  },
                  onIframeListenerRegistered: (NN, nN) => {
                    this.iframeManager.registerLoadListenerDisposer(NN, nN)
                  },
                  onStylesheetLoad: (NN, nN) => {
                    this.stylesheetManager.attachLinkElement(NN, nN)
                  }
                });
                const fN = Ve(VN, ON);
                fN && (NN.push({
                  parentId: HN,
                  nextId: FN,
                  node: fN
                }), nN.add(fN.id))
              };
              for (const HN of this.mapRemoves) this.mapRemoves.delete(HN), this.mirror.removeNodeFromMap(HN);
              for (const HN of this.movedSet) Ie(this.removesSubTreeCache, HN) && !this.movedSet.has(GN.parentNode(HN)) || VN(HN);
              for (const HN of this.addedSet) Se(this.droppedSet, HN) || Ie(this.removesSubTreeCache, HN) ? Se(this.movedSet, HN) ? VN(HN) : this.droppedSet.add(HN) : VN(HN);
              let uN = null;
              for (; eN.length;) {
                let NN = null;
                if (uN) {
                  const nN = this.mirror.getId(GN.parentNode(uN.value)),
                    eN = tN(uN.value); - 1 !== nN && -1 !== eN && (NN = uN)
                }
                if (!NN) {
                  let nN = eN.tail;
                  for (; nN;) {
                    const eN = nN;
                    if (nN = nN.previous, eN) {
                      const nN = this.mirror.getId(GN.parentNode(eN.value));
                      if (-1 === tN(eN.value)) continue;
                      if (-1 !== nN) {
                        NN = eN;
                        break
                      } {
                        const nN = GN.parentNode(eN.value);
                        if (nN && nN.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const tN = GN.host(nN);
                          if (-1 !== this.mirror.getId(tN)) {
                            NN = eN;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!NN) {
                  for (; eN.head;) eN.removeNode(eN.head.value);
                  break
                }
                uN = NN.previous, eN.removeNode(NN.value), VN(NN.value)
              }
              const KN = {
                texts: this.texts.filter((NN => !this.isBlockedAtEmission(NN.node))).map((NN => {
                  const nN = NN.node,
                    eN = GN.parentNode(nN);
                  return eN && "TEXTAREA" === eN.tagName && this.genTextAreaValueMutation(eN), {
                    id: this.mirror.getId(nN),
                    value: NN.value
                  }
                })).filter((NN => !nN.has(NN.id))).filter((NN => this.mirror.has(NN.id))),
                attributes: this.attributes.filter((NN => !this.isBlockedAtEmission(NN.node))).map((NN => {
                  const {
                    attributes: nN
                  } = NN;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof nN.style) {
                    const eN = JSON.stringify(NN.styleDiff),
                      tN = JSON.stringify(NN._unchangedStyles);
                    nN.style.length > eN.length && (eN + tN).split("var(").length === nN.style.split("var(").length && (nN.style = NN.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [tN, ON] of Object.entries(nN))
                      if ("string" == typeof ON || null === ON) {
                        var eN;
                        nN[tN] = Jn({
                          element: NN.node,
                          name: tN,
                          value: ON,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (eN = this.generatedAttributes.get(NN.node)) || void 0 === eN ? void 0 : eN.has(tN)
                        })
                      } return {
                    id: this.mirror.getId(NN.node),
                    attributes: nN
                  }
                })).filter((NN => !nN.has(NN.id))).filter((NN => this.mirror.has(NN.id))),
                removes: this.removes,
                adds: NN
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (KN.texts.length || KN.attributes.length || KN.removes.length || KN.adds.length) && this.mutationCb(KN)
            })), On(this, "bufferBelongsToIframe", (NN => this.doc === NN.contentDocument)), On(this, "genTextAreaValueMutation", (NN => {
              let nN = this.attributeMap.get(NN);
              nN || (nN = {
                node: NN,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(nN), this.attributeMap.set(NN, nN));
              const eN = Array.from(GN.childNodes(NN), (NN => GN.textContent(NN) || "")).join("");
              nN.attributes.value = Xn({
                element: NN,
                maskInputOptions: this.maskInputOptions,
                tagName: NN.tagName,
                type: Zn(NN),
                value: eN,
                maskInputFn: this.maskInputFn
              })
            })), On(this, "processMutation", (NN => {
              if (!Je(NN.target, this.mirror, this.slimDOMOptions)) switch (NN.type) {
                case "characterData": {
                  const nN = GN.textContent(NN.target);
                  ge(NN.target, this.blockClass, this.blockSelector, !1) || nN === NN.oldValue || this.texts.push({
                    value: qn(NN.target, this.maskTextClass, this.maskTextSelector, !0) && nN ? this.maskTextFn ? this.maskTextFn(nN, Ye(NN.target)) : nN.replace(/[\S]/g, "*") : nN,
                    node: NN.target
                  });
                  break
                }
                case "attributes": {
                  var nN;
                  const tN = NN.target,
                    ON = Yn(tN.tagName),
                    VN = NN.attributeName,
                    uN = null !== (nN = NN.attributeNamespace) && void 0 !== nN ? nN : null;
                  let KN = function(NN, nN, eN) {
                      if (!eN) return nN;
                      const tN = NN.getAttributeNodeNS(eN, nN);
                      if (tN) return tN.name;
                      if ("http://www.w3.org/1999/xlink" === eN) return `xlink:${nN}`;
                      if ("http://www.w3.org/XML/1998/namespace" === eN) return `xml:${nN}`;
                      if ("http://www.w3.org/2000/xmlns/" === eN) return "xmlns" === nN ? nN : `xmlns:${nN}`;
                      const ON = NN.lookupPrefix(eN);
                      return ON ? `${ON}:${nN}` : nN
                    }(tN, VN, uN),
                    HN = uN ? tN.getAttributeNS(uN, VN) : NN.target.getAttribute(VN);
                  if ("value" === KN) {
                    const NN = tN,
                      nN = Zn(NN);
                    HN = Xn({
                      element: NN,
                      maskInputOptions: this.maskInputOptions,
                      tagName: tN.tagName,
                      type: nN,
                      value: HN,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (ge(NN.target, this.blockClass, this.blockSelector, !1) || HN === NN.oldValue) return;
                  let FN = this.attributeMap.get(NN.target);
                  const fN = "iframe" === ON && "src" === KN;
                  if (fN && !this.keepIframeSrcFn(HN) && tN.contentDocument) return;
                  if ("type" === KN && "input" === ON && "password" === (NN.oldValue || "").toLowerCase() && tN.setAttribute("data-rr-is-password", "true"), !mn(ON, KN)) {
                    var eN;
                    FN || (FN = {
                      node: NN.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(FN), this.attributeMap.set(NN.target, FN));
                    const nN = En(this.doc, ON, Yn(KN), HN, tN, this.dataURLOptions);
                    if (fN && !this.keepIframeSrcFn(HN) && (KN = "rr_src"), FN.attributes[KN] = nN, null === (eN = this.generatedAttributes.get(NN.target)) || void 0 === eN || eN.delete(KN), "style" === KN) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (NN) {
                        this.unattachedDoc = this.doc
                      }
                      const nN = this.unattachedDoc.createElement("span"),
                        eN = tN.style;
                      NN.oldValue && (nN.style.cssText = NN.oldValue);
                      for (const NN of Array.from(eN)) {
                        const tN = eN.getPropertyValue(NN),
                          ON = eN.getPropertyPriority(NN);
                        tN !== nN.style.getPropertyValue(NN) || ON !== nN.style.getPropertyPriority(NN) ? FN.styleDiff[NN] = "" === ON ? tN : [tN, ON] : FN._unchangedStyles[NN] = [tN, ON]
                      }
                      for (const NN of Array.from(nN.style)) "" === eN.getPropertyValue(NN) && (FN.styleDiff[NN] = !1)
                    } else if ("open" === KN && "dialog" === ON) {
                      FN.attributes.rr_open_mode = tN.matches("dialog:modal") ? "modal" : "non-modal";
                      let nN = this.generatedAttributes.get(NN.target);
                      nN || (nN = new Set, this.generatedAttributes.set(NN.target, nN)), nN.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (ge(NN.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === NN.target.tagName) return void this.genTextAreaValueMutation(NN.target);
                  NN.addedNodes.forEach((nN => this.genAdds(nN, NN.target))), NN.removedNodes.forEach((nN => {
                    const eN = this.mirror.getId(nN),
                      tN = un(NN.target) ? this.mirror.getId(GN.host(NN.target)) : this.mirror.getId(NN.target);
                    ge(NN.target, this.blockClass, this.blockSelector, !1) || Je(nN, this.mirror, this.slimDOMOptions) || ! function(NN, nN) {
                      return -1 !== nN.getId(NN)
                    }(nN, this.mirror) || (this.addedSet.has(nN) ? (ve(this.addedSet, nN), this.droppedSet.add(nN)) : this.addedSet.has(NN.target) && -1 === eN || ie(NN.target, this.mirror) || (this.movedSet.has(nN) && this.movedMap[De(eN, tN)] ? ve(this.movedSet, nN) : (this.removes.push({
                      parentId: tN,
                      id: eN,
                      isShadow: !(!un(NN.target) || !Kn(NN.target)) || void 0
                    }), function(NN, nN) {
                      const eN = [NN];
                      for (; eN.length;) {
                        const NN = eN.pop();
                        nN.has(NN) || (nN.add(NN), GN.childNodes(NN).forEach((NN => eN.push(NN))))
                      }
                    }(nN, this.removesSubTreeCache))), this.mapRemoves.add(nN))
                  }))
              }
            })), On(this, "genAdds", ((NN, nN) => {
              if (!this.processedNodeManager.inOtherBuffer(NN, this)) {
                if (this.addedSet.has(NN)) return this.addedSet.delete(NN), void this.addedSet.add(NN);
                if (!this.movedSet.has(NN)) {
                  if (this.mirror.hasNode(NN)) {
                    if (Je(NN, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(NN);
                    let eN = null;
                    nN && this.mirror.hasNode(nN) && (eN = this.mirror.getId(nN)), eN && -1 !== eN && (this.movedMap[De(this.mirror.getId(NN), eN)] = !0)
                  } else this.addedSet.add(NN), this.droppedSet.delete(NN);
                  if (!ge(NN, this.blockClass, this.blockSelector, !1)) {
                    if (NN.nodeType === NN.TEXT_NODE) return;
                    const nN = GN.childNodes(NN);
                    for (let NN = 0, eN = nN.length; eN > NN; NN++) {
                      const eN = nN[NN];
                      eN && this.genAdds(eN)
                    }
                    if (Ge(NN)) {
                      const nN = GN.childNodes(GN.shadowRoot(NN));
                      for (let eN = 0, tN = nN.length; tN > eN; eN++) {
                        const tN = nN[eN];
                        tN && (this.processedNodeManager.add(tN, this), this.genAdds(tN, NN))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(NN) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((nN => {
              this[nN] = NN[nN]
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
            for (const NN of this.mapRemoves) this.mapRemoves.delete(NN), this.mirror.removeNodeFromMap(NN)
          }
          isBlockedAtEmission(NN) {
            const nN = this.blockClass,
              eN = nN && "string" != typeof nN && (nN.global || nN.sticky) ? new RegExp(nN) : null;
            for (; NN;) {
              if (eN && (eN.lastIndex = 0), ge(NN, eN || nN, this.blockSelector, !0)) return !0;
              const tN = "getRootNode" in NN ? GN.getRootNode(NN) : null;
              NN = (null == tN ? void 0 : tN.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? GN.host(tN) : null
            }
            return !1
          }
        };

      function ve(NN, nN) {
        const eN = [nN];
        for (; eN.length;) {
          const nN = eN.pop();
          if (NN.delete(nN), nN.nodeType === nN.TEXT_NODE) continue;
          const tN = GN.childNodes(nN);
          for (let NN = 0, ON = tN.length; ON > NN; NN++) {
            const nN = tN[NN];
            nN && eN.push(nN)
          }
        }
      }

      function Ie(NN, nN, eN) {
        return 0 !== NN.size && function(NN, nN) {
          const eN = GN.parentNode(nN);
          return !!eN && NN.has(eN)
        }(NN, nN)
      }

      function Se(NN, nN) {
        if (0 === NN.size) return !1;
        let eN = GN.parentNode(nN);
        for (; eN;) {
          if (NN.has(eN)) return !0;
          eN = GN.parentNode(eN)
        }
        return !1
      }
      var ke = function(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return Ce ? function() {
            try {
              return NN(...arguments)
            } catch (NN) {
              if (Ce && !0 === Ce(NN, nN)) return;
              throw NN
            }
          } : NN
        },
        Ue = [];

      function Qe(NN) {
        try {
          if ("composedPath" in NN) {
            const nN = NN.composedPath();
            if (nN.length) return nN[0]
          } else if ("path" in NN && NN.path.length) return NN.path[0]
        } catch (NN) {}
        return NN && NN.target
      }

      function le(NN, nN) {
        const eN = new pe;
        let tN;
        eN.init(NN);
        try {
          tN = new(ZN())(ke(eN.processMutations.bind(eN)));
          const ON = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return NN.attributeFilter && NN.attributeFilter.length > 0 && (ON.attributeFilter = NN.attributeFilter), tN.observe(nN, ON), Ue.push(eN), {
            observer: tN,
            buffer: eN
          }
        } catch (NN) {
          try {
            null == tN || tN.disconnect(), eN.destroy(), eN.reset()
          } catch (NN) {}
          throw NN
        }
      }

      function xe(NN) {
        let {
          scrollCb: nN,
          doc: eN,
          mirror: tN,
          blockClass: ON,
          blockSelector: VN,
          sampling: uN
        } = NN;
        const KN = new Map,
          HN = NN => {
            const uN = Qe(NN);
            if (!uN || ge(uN, ON, VN, !0)) return;
            const HN = tN.getId(uN);
            let FN, fN;
            if (uN === eN && eN.defaultView) {
              const NN = he(eN.defaultView);
              FN = NN.left, fN = NN.top
            } else FN = uN.scrollLeft, fN = uN.scrollTop;
            const rN = `${FN},${fN}`;
            KN.get(HN) !== rN && (KN.set(HN, rN), nN({
              id: HN,
              x: FN,
              y: fN
            }))
          },
          FN = [He("scroll", ke(Be(ke((NN => HN(NN))), uN.scroll || 100)), eN)];
        return "onscrollend" in eN && FN.push(He("scrollend", ke(HN), eN)), () => FN.forEach((NN => NN()))
      }

      function ae(NN, nN) {
        for (let eN = Ue.length - 1; eN >= 0; eN--) {
          const tN = Ue[eN];
          if (!tN) continue;
          let ON = tN.bufferBelongsToIframe(NN);
          !ON && nN && nN.has(tN.bufferDoc()) && (ON = !0), ON && (tN.reset(), Ue.splice(eN, 1))
        }
      }
      var Pe = ["INPUT", "TEXTAREA", "SELECT"],
        Ee = new WeakMap;

      function me(NN) {
        return function NN(nN, eN) {
          if (Nt("CSSGroupingRule") && nN.parentRule instanceof CSSGroupingRule || Nt("CSSMediaRule") && nN.parentRule instanceof CSSMediaRule || Nt("CSSSupportsRule") && nN.parentRule instanceof CSSSupportsRule || Nt("CSSConditionRule") && nN.parentRule instanceof CSSConditionRule) {
            const tN = Array.from(nN.parentRule.cssRules).indexOf(nN);
            return eN.unshift(tN), NN(nN.parentRule, eN)
          }
          if (nN.parentStyleSheet) {
            const NN = Array.from(nN.parentStyleSheet.cssRules).indexOf(nN);
            eN.unshift(NN)
          }
          return eN
        }(NN, [])
      }

      function We(NN, nN, eN) {
        let tN, ON;
        return NN ? (NN.ownerNode ? tN = nN.getId(NN.ownerNode) : ON = eN.getId(NN), {
          styleId: ON,
          id: tN
        }) : {}
      }

      function ze(NN, nN) {
        let {
          mirror: eN,
          stylesheetManager: tN
        } = NN;
        var ON, VN;
        let uN = null;
        uN = eN.getId("#document" === nN.nodeName ? nN : GN.host(nN));
        const KN = "#document" === nN.nodeName ? null === (ON = nN.defaultView) || void 0 === ON ? void 0 : ON.Document : null === (VN = nN.ownerDocument) || void 0 === VN || null === (VN = VN.defaultView) || void 0 === VN ? void 0 : VN.ShadowRoot,
          HN = (null == KN ? void 0 : KN.prototype) ? Object.getOwnPropertyDescriptor(null == KN ? void 0 : KN.prototype, "adoptedStyleSheets") : void 0;
        return null !== uN && -1 !== uN && KN && HN ? (Object.defineProperty(nN, "adoptedStyleSheets", {
          configurable: HN.configurable,
          enumerable: HN.enumerable,
          get() {
            var NN;
            return null === (NN = HN.get) || void 0 === NN ? void 0 : NN.call(this)
          },
          set(NN) {
            let nN;
            try {
              var eN;
              nN = null === (eN = HN.set) || void 0 === eN ? void 0 : eN.call(this, NN)
            } catch (NN) {
              if (NN && "object" == typeof NN && "NotAllowedError" === NN.name) return;
              throw NN
            }
            if (null !== uN && -1 !== uN) try {
              tN.adoptStyleSheets(NN, uN)
            } catch (NN) {}
            return nN
          }
        }), ke((() => {
          Object.defineProperty(nN, "adoptedStyleSheets", {
            configurable: HN.configurable,
            enumerable: HN.enumerable,
            get: HN.get,
            set: HN.set
          })
        }))) : () => {}
      }
      var qe = new Set;

      function Ae(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const eN = NN.doc.defaultView;
        if (!eN) return () => {};
        let ON, VN;
        ! function(NN, nN) {
          const {
            mutationCb: eN,
            mousemoveCb: tN,
            mouseInteractionCb: ON,
            scrollCb: VN,
            viewportResizeCb: uN,
            inputCb: KN,
            mediaInteractionCb: HN,
            styleSheetRuleCb: FN,
            styleDeclarationCb: fN,
            canvasMutationCb: rN,
            fontCb: dN,
            selectionCb: LN,
            customElementCb: BN
          } = NN;
          NN.mutationCb = function() {
            nN.mutation && nN.mutation(...arguments), eN(...arguments)
          }, NN.mousemoveCb = function() {
            nN.mousemove && nN.mousemove(...arguments), tN(...arguments)
          }, NN.mouseInteractionCb = function() {
            nN.mouseInteraction && nN.mouseInteraction(...arguments), ON(...arguments)
          }, NN.scrollCb = function() {
            nN.scroll && nN.scroll(...arguments), VN(...arguments)
          }, NN.viewportResizeCb = function() {
            nN.viewportResize && nN.viewportResize(...arguments), uN(...arguments)
          }, NN.inputCb = function() {
            nN.input && nN.input(...arguments), KN(...arguments)
          }, NN.mediaInteractionCb = function() {
            nN.mediaInteaction && nN.mediaInteaction(...arguments), HN(...arguments)
          }, NN.styleSheetRuleCb = function() {
            nN.styleSheetRule && nN.styleSheetRule(...arguments), FN(...arguments)
          }, NN.styleDeclarationCb = function() {
            nN.styleDeclaration && nN.styleDeclaration(...arguments), fN(...arguments)
          }, NN.canvasMutationCb = function() {
            nN.canvasMutation && nN.canvasMutation(...arguments), rN(...arguments)
          }, NN.fontCb = function() {
            nN.font && nN.font(...arguments), dN(...arguments)
          }, NN.selectionCb = function() {
            nN.selection && nN.selection(...arguments), LN(...arguments)
          }, NN.customElementCb = function() {
            nN.customElement && nN.customElement(...arguments), BN(...arguments)
          }
        }(NN, nN);
        const uN = [],
          KN = ke((() => {
            try {
              if (VN) try {
                VN.destroy(), VN.reset()
              } finally {
                const NN = Ue.indexOf(VN); - 1 !== NN && Ue.splice(NN, 1)
              }
              NN.shadowDomManager.resetForDoc(NN.doc), null == ON || ON.disconnect()
            } finally {
              re(uN)
            }
          })),
          rN = (NN, nN) => {
            const eN = ke((() => {
              try {
                return nN()
              } catch (nN) {
                throw qe.add(NN), nN
              }
            }))();
            "function" == typeof eN && uN.push(eN)
          };
        try {
          if (NN.recordDOM && rN("mutation", (() => {
              const nN = le(NN, NN.doc);
              ON = nN.observer, VN = nN.buffer
            })), rN("move", (() => function(NN) {
              let {
                mousemoveCb: nN,
                sampling: eN,
                doc: tN,
                mirror: ON
              } = NN;
              if (!1 === eN.mousemove) return () => {};
              const VN = "number" == typeof eN.mousemove ? eN.mousemove : 50,
                uN = "number" == typeof eN.mousemoveCallback ? eN.mousemoveCallback : 500;
              let KN, FN = [];
              const fN = Be(ke((NN => {
                  const eN = Date.now() - KN;
                  nN(FN.map((NN => (NN.timeOffset -= eN, NN))), NN), FN = [], KN = null
                })), uN),
                rN = ke(Be(ke((NN => {
                  const nN = Qe(NN),
                    {
                      clientX: eN,
                      clientY: tN
                    } = we(NN) ? NN.changedTouches[0] : NN;
                  KN || (KN = Te()), FN.push({
                    x: eN,
                    y: tN,
                    id: ON.getId(nN),
                    timeOffset: Te() - KN
                  }), fN("undefined" != typeof DragEvent && NN instanceof DragEvent ? HN.Drag : NN instanceof MouseEvent ? HN.MouseMove : HN.TouchMove)
                })), VN, {
                  trailing: !1
                })),
                dN = [He("mousemove", rN, tN), He("touchmove", rN, tN), He("drag", rN, tN)];
              return ke((() => {
                dN.forEach((NN => NN()))
              }))
            }(NN))), rN("mouseInteraction", (() => function(NN) {
              let {
                mouseInteractionCb: nN,
                doc: eN,
                mirror: ON,
                blockClass: VN,
                blockSelector: uN,
                sampling: KN
              } = NN;
              if (!1 === KN.mouseInteraction) return () => {};
              const HN = !0 === KN.mouseInteraction || void 0 === KN.mouseInteraction ? {} : KN.mouseInteraction,
                rN = [];
              let dN = null;
              return Object.keys(FN).filter((NN => Number.isNaN(Number(NN)) && !NN.endsWith("_Departed") && !1 !== HN[NN])).forEach((NN => {
                let KN = Yn(NN);
                const HN = (NN => eN => {
                  const KN = Qe(eN);
                  if (ge(KN, VN, uN, !0)) return;
                  let HN = null,
                    rN = NN;
                  if ("pointerType" in eN) {
                    switch (eN.pointerType) {
                      case "mouse":
                        HN = fN.Mouse;
                        break;
                      case "touch":
                        HN = fN.Touch;
                        break;
                      case "pen":
                        HN = fN.Pen
                    }
                    HN === fN.Touch && (FN[NN] === FN.MouseDown ? rN = "TouchStart" : FN[NN] === FN.MouseUp && (rN = "TouchEnd"))
                  } else we(eN) && (HN = fN.Touch);
                  null !== HN ? (dN = HN, (rN.startsWith("Touch") && HN === fN.Touch || rN.startsWith("Mouse") && HN === fN.Mouse) && (HN = null)) : FN[NN] === FN.Click && (HN = dN, dN = null);
                  const LN = we(eN) ? eN.changedTouches[0] : eN;
                  if (!LN) return;
                  const BN = ON.getId(KN),
                    {
                      clientX: jN,
                      clientY: TN
                    } = LN;
                  ke(nN)(tN({
                    type: FN[rN],
                    id: BN,
                    x: jN,
                    y: TN
                  }, null !== HN && {
                    pointerType: HN
                  }))
                })(NN);
                if (window.PointerEvent) switch (FN[NN]) {
                  case FN.MouseDown:
                  case FN.MouseUp:
                    KN = KN.replace("mouse", "pointer");
                    break;
                  case FN.TouchStart:
                  case FN.TouchEnd:
                    return
                }
                rN.push(He(KN, HN, eN))
              })), ke((() => {
                rN.forEach((NN => NN()))
              }))
            }(NN))), rN("scroll", (() => xe(NN))), rN("viewportResize", (() => function(NN, nN) {
              let {
                viewportResizeCb: eN
              } = NN, {
                win: tN
              } = nN, ON = -1, VN = -1;
              return He("resize", ke(Be(ke((() => {
                const NN = Re(),
                  nN = Xe();
                ON === NN && VN === nN || (eN({
                  width: Number(nN),
                  height: Number(NN)
                }), ON = NN, VN = nN)
              })), 200)), tN)
            }(NN, {
              win: eN
            }))), rN("input", (() => function(NN) {
              let {
                inputCb: nN,
                doc: eN,
                mirror: ON,
                blockClass: VN,
                blockSelector: uN,
                ignoreClass: KN,
                ignoreSelector: HN,
                maskInputOptions: FN,
                maskInputFn: fN,
                sampling: rN,
                userTriggeredOnInput: dN
              } = NN;

              function LN(NN) {
                let nN = Qe(NN);
                const tN = NN.isTrusted,
                  ON = eN.defaultView;
                if (nN && ON && !(nN instanceof ON.HTMLElement)) return;
                const rN = nN && nN.tagName;
                if (nN && "OPTION" === rN && (nN = GN.parentElement(nN)), !nN || !rN || 0 > Pe.indexOf(rN) || ge(nN, VN, uN, !0)) return;
                if (nN.classList.contains(KN) || HN && nN.matches(HN)) return;
                let LN = nN.value,
                  jN = !1;
                const TN = Zn(nN) || "";
                "radio" === TN || "checkbox" === TN ? jN = nN.checked : (FN[rN.toLowerCase()] || FN[TN]) && (LN = Xn({
                  element: nN,
                  maskInputOptions: FN,
                  tagName: rN,
                  type: TN,
                  value: LN,
                  maskInputFn: fN
                })), BN(nN, dN ? {
                  text: LN,
                  isChecked: jN,
                  userTriggered: tN
                } : {
                  text: LN,
                  isChecked: jN
                });
                const hN = nN.name;
                "radio" === TN && hN && jN && eN.querySelectorAll(`input[type="radio"][name="${hN}"]`).forEach((NN => {
                  if (NN !== nN) {
                    const nN = NN.value;
                    BN(NN, dN ? {
                      text: nN,
                      isChecked: !jN,
                      userTriggered: !1
                    } : {
                      text: nN,
                      isChecked: !jN
                    })
                  }
                }))
              }

              function BN(NN, eN) {
                const VN = Ee.get(NN);
                if (!VN || VN.text !== eN.text || VN.isChecked !== eN.isChecked) {
                  Ee.set(NN, eN);
                  const VN = ON.getId(NN);
                  ke(nN)(tN(tN({}, eN), {}, {
                    id: VN
                  }))
                }
              }
              const jN = ("last" === rN.input ? ["change"] : ["input", "change"]).map((NN => He(NN, ke(LN), eN))),
                TN = eN.defaultView;
              if (!TN) return () => {
                jN.forEach((NN => NN()))
              };
              const hN = TN.Object.getOwnPropertyDescriptor(TN.HTMLInputElement.prototype, "value");
              return hN && hN.set && jN.push(...[
                [TN.HTMLInputElement.prototype, "value"],
                [TN.HTMLInputElement.prototype, "checked"],
                [TN.HTMLSelectElement.prototype, "value"],
                [TN.HTMLTextAreaElement.prototype, "value"],
                [TN.HTMLSelectElement.prototype, "selectedIndex"],
                [TN.HTMLOptionElement.prototype, "selected"]
              ].map((NN => je(NN[0], NN[1], {
                set() {
                  ke(LN)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, TN)))), ke((() => {
                re(jN)
              }))
            }(NN))), rN("mediaInteraction", (() => function(NN) {
              let {
                mediaInteractionCb: nN,
                blockClass: eN,
                blockSelector: tN,
                mirror: ON,
                sampling: VN,
                doc: uN
              } = NN;
              const KN = ke((NN => Be(ke((VN => {
                  const uN = Qe(VN);
                  if (!uN || ge(uN, eN, tN, !0)) return;
                  const {
                    currentTime: KN,
                    volume: HN,
                    muted: FN,
                    playbackRate: fN,
                    loop: rN
                  } = uN;
                  nN({
                    type: NN,
                    id: ON.getId(uN),
                    currentTime: KN,
                    volume: HN,
                    muted: FN,
                    playbackRate: fN,
                    loop: rN
                  })
                })), VN.media || 500))),
                HN = [He("play", KN(dN.Play), uN), He("pause", KN(dN.Pause), uN), He("seeked", KN(dN.Seeked), uN), He("volumechange", KN(dN.VolumeChange), uN), He("ratechange", KN(dN.RateChange), uN)];
              return ke((() => {
                HN.forEach((NN => NN()))
              }))
            }(NN))), NN.recordDOM) {
            const nN = function(NN) {
              const nN = new Map,
                eN = new Set;
              let tN = !0;
              const ON = NN => {
                  if (tN) try {
                    NN()
                  } catch (NN) {}
                },
                VN = NN => {
                  var eN;
                  const tN = nN.get(NN);
                  if (tN) {
                    for (; null === (eN = tN[0]) || void 0 === eN ? void 0 : eN.ready;) {
                      const NN = tN.shift();
                      (null == NN ? void 0 : NN.emit) && ON(NN.emit)
                    }
                    0 === tN.length && nN.delete(NN)
                  }
                };
              return {
                queueMutation(NN, eN) {
                  if (!NN) return void ON(eN);
                  const tN = nN.get(NN);
                  tN ? (tN.push({
                    emit: eN,
                    ready: !0
                  }), VN(NN)) : ON(eN)
                },
                queuePendingMutation(uN, KN, HN) {
                  if (!tN) return () => {};
                  let FN = nN.get(uN);
                  FN || (FN = [], nN.set(uN, FN));
                  const fN = {
                    emit: KN,
                    ready: !1
                  };
                  FN.push(fN);
                  let rN, dN = !1,
                    LN = !1;
                  const BN = () => {
                    dN || LN || (dN = !0, void 0 !== rN && eN.delete(rN), fN.ready = !0, fN.emit = void 0, VN(uN))
                  };
                  try {
                    rN = NN.setTimeout(BN, 5e3), dN || LN ? NN.clearTimeout(rN) : eN.add(rN)
                  } catch (NN) {
                    BN()
                  }
                  return nN => {
                    !LN && tN && (LN = !0, void 0 !== rN && (NN.clearTimeout(rN), eN.delete(rN)), dN ? nN && ON(HN) : (fN.ready = !0, nN || (fN.emit = void 0), VN(uN)))
                  }
                },
                reset() {
                  tN = !1, eN.forEach((nN => NN.clearTimeout(nN))), eN.clear(), nN.clear()
                }
              }
            }(eN);
            uN.push(nN.reset), rN("styleSheet", (() => function(NN, nN) {
              let {
                styleSheetRuleCb: eN,
                mirror: tN,
                stylesheetManager: ON
              } = NN, {
                win: VN,
                mutationQueue: uN
              } = nN;
              if (!VN.CSSStyleSheet || !VN.CSSStyleSheet.prototype) return () => {};
              const KN = VN.CSSStyleSheet.prototype.insertRule;
              VN.CSSStyleSheet.prototype.insertRule = new Proxy(KN, {
                apply: ke(((NN, nN, VN) => {
                  const [KN] = VN, HN = NN.apply(nN, VN);
                  ON.onCssomSheetMutation(nN);
                  const {
                    id: FN,
                    styleId: fN
                  } = We(nN, tN, ON.styleMirror);
                  return (FN && -1 !== FN || fN && -1 !== fN) && uN.queueMutation(nN, (() => eN({
                    id: FN,
                    styleId: fN,
                    adds: [{
                      rule: KN,
                      index: HN
                    }]
                  }))), HN
                }), "host")
              }), VN.CSSStyleSheet.prototype.addRule = function(NN, nN) {
                let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return VN.CSSStyleSheet.prototype.insertRule.apply(this, [`${NN} { ${nN} }`, eN])
              };
              const HN = VN.CSSStyleSheet.prototype.deleteRule;
              let FN, fN;
              VN.CSSStyleSheet.prototype.deleteRule = new Proxy(HN, {
                apply: ke(((NN, nN, VN) => {
                  const [KN] = VN, HN = NN.apply(nN, VN);
                  ON.onCssomSheetMutation(nN);
                  const {
                    id: FN,
                    styleId: fN
                  } = We(nN, tN, ON.styleMirror);
                  return (FN && -1 !== FN || fN && -1 !== fN) && uN.queueMutation(nN, (() => eN({
                    id: FN,
                    styleId: fN,
                    removes: [{
                      index: KN
                    }]
                  }))), HN
                }), "host")
              }), VN.CSSStyleSheet.prototype.removeRule = function(NN) {
                return VN.CSSStyleSheet.prototype.deleteRule.apply(this, [NN])
              }, VN.CSSStyleSheet.prototype.replace && (FN = VN.CSSStyleSheet.prototype.replace, VN.CSSStyleSheet.prototype.replace = new Proxy(FN, {
                apply: ke(((NN, nN, VN) => {
                  const [KN] = VN, HN = NN.apply(nN, VN);
                  try {
                    const NN = null == HN ? void 0 : HN.then;
                    if (nN.ownerNode || !HN || "function" != typeof NN) return HN;
                    ON.onCssomSheetMutation(nN);
                    const {
                      id: VN,
                      styleId: FN
                    } = We(nN, tN, ON.styleMirror);
                    if (!(VN && -1 !== VN || FN && -1 !== FN)) return HN;
                    const fN = uN.queuePendingMutation(nN, (() => eN({
                      id: VN,
                      styleId: FN,
                      replace: KN
                    })), (() => {
                      const NN = rn(nN);
                      null !== NN && eN({
                        id: VN,
                        styleId: FN,
                        replace: NN
                      })
                    }));
                    try {
                      NN.call(HN, (() => fN(!0)), (() => fN(!1)))
                    } catch (eN) {
                      fN(!1)
                    }
                  } catch (eN) {}
                  return HN
                }), "host")
              })), VN.CSSStyleSheet.prototype.replaceSync && (fN = VN.CSSStyleSheet.prototype.replaceSync, VN.CSSStyleSheet.prototype.replaceSync = new Proxy(fN, {
                apply: ke(((NN, nN, VN) => {
                  const [KN] = VN, HN = NN.apply(nN, VN);
                  ON.onCssomSheetMutation(nN);
                  const {
                    id: FN,
                    styleId: fN
                  } = We(nN, tN, ON.styleMirror);
                  return (FN && -1 !== FN || fN && -1 !== fN) && uN.queueMutation(nN, (() => eN({
                    id: FN,
                    styleId: fN,
                    replaceSync: KN
                  }))), HN
                }), "host")
              }));
              const rN = {};
              nt("CSSGroupingRule") ? rN.CSSGroupingRule = VN.CSSGroupingRule : (nt("CSSMediaRule") && (rN.CSSMediaRule = VN.CSSMediaRule), nt("CSSConditionRule") && (rN.CSSConditionRule = VN.CSSConditionRule), nt("CSSSupportsRule") && (rN.CSSSupportsRule = VN.CSSSupportsRule));
              const dN = {};
              return Object.entries(rN).forEach((NN => {
                let [nN, VN] = NN;
                dN[nN] = {
                  insertRule: VN.prototype.insertRule,
                  deleteRule: VN.prototype.deleteRule
                }, VN.prototype.insertRule = new Proxy(dN[nN].insertRule, {
                  apply: ke(((NN, nN, VN) => {
                    const [KN] = VN, HN = NN.apply(nN, VN);
                    ON.onCssomSheetMutation(nN.parentStyleSheet);
                    const {
                      id: FN,
                      styleId: fN
                    } = We(nN.parentStyleSheet, tN, ON.styleMirror);
                    if (nN.parentStyleSheet && (FN && -1 !== FN || fN && -1 !== fN)) {
                      const NN = [...me(nN), HN];
                      uN.queueMutation(nN.parentStyleSheet, (() => eN({
                        id: FN,
                        styleId: fN,
                        adds: [{
                          rule: KN,
                          index: NN
                        }]
                      })))
                    }
                    return HN
                  }), "host")
                }), VN.prototype.deleteRule = new Proxy(dN[nN].deleteRule, {
                  apply: ke(((NN, nN, VN) => {
                    const [KN] = VN, HN = NN.apply(nN, VN);
                    ON.onCssomSheetMutation(nN.parentStyleSheet);
                    const {
                      id: FN,
                      styleId: fN
                    } = We(nN.parentStyleSheet, tN, ON.styleMirror);
                    if (nN.parentStyleSheet && (FN && -1 !== FN || fN && -1 !== fN)) {
                      const NN = [...me(nN), KN];
                      uN.queueMutation(nN.parentStyleSheet, (() => eN({
                        id: FN,
                        styleId: fN,
                        removes: [{
                          index: NN
                        }]
                      })))
                    }
                    return HN
                  }), "host")
                })
              })), ke((() => {
                VN.CSSStyleSheet.prototype.insertRule = KN, VN.CSSStyleSheet.prototype.deleteRule = HN, FN && (VN.CSSStyleSheet.prototype.replace = FN), fN && (VN.CSSStyleSheet.prototype.replaceSync = fN), Object.entries(rN).forEach((NN => {
                  let [nN, eN] = NN;
                  eN.prototype.insertRule = dN[nN].insertRule, eN.prototype.deleteRule = dN[nN].deleteRule
                }))
              }))
            }(NN, {
              win: eN,
              mutationQueue: nN
            }))), rN("adoptedStyleSheet", (() => ze(NN, NN.doc))), rN("styleDeclaration", (() => function(NN, nN) {
              let {
                styleDeclarationCb: eN,
                mirror: tN,
                ignoreCSSAttributes: ON,
                stylesheetManager: VN
              } = NN, {
                win: uN,
                mutationQueue: KN
              } = nN;
              const HN = uN.CSSStyleDeclaration.prototype.setProperty;
              uN.CSSStyleDeclaration.prototype.setProperty = new Proxy(HN, {
                apply: ke(((NN, nN, uN) => {
                  var HN;
                  const [FN, fN, rN] = uN, dN = NN.apply(nN, uN);
                  if (ON.has(FN)) return dN;
                  const LN = null === (HN = nN.parentRule) || void 0 === HN ? void 0 : HN.parentStyleSheet;
                  VN.onCssomSheetMutation(LN);
                  const {
                    id: BN,
                    styleId: jN
                  } = We(LN, tN, VN.styleMirror);
                  if (BN && -1 !== BN || jN && -1 !== jN) {
                    const NN = me(nN.parentRule);
                    KN.queueMutation(LN, (() => eN({
                      id: BN,
                      styleId: jN,
                      set: {
                        property: FN,
                        value: fN,
                        priority: rN
                      },
                      index: NN
                    })))
                  }
                  return dN
                }), "host")
              });
              const FN = uN.CSSStyleDeclaration.prototype.removeProperty;
              return uN.CSSStyleDeclaration.prototype.removeProperty = new Proxy(FN, {
                apply: ke(((NN, nN, uN) => {
                  var HN;
                  const [FN] = uN, fN = NN.apply(nN, uN);
                  if (ON.has(FN)) return fN;
                  const rN = null === (HN = nN.parentRule) || void 0 === HN ? void 0 : HN.parentStyleSheet;
                  VN.onCssomSheetMutation(rN);
                  const {
                    id: dN,
                    styleId: LN
                  } = We(rN, tN, VN.styleMirror);
                  if (dN && -1 !== dN || LN && -1 !== LN) {
                    const NN = me(nN.parentRule);
                    KN.queueMutation(rN, (() => eN({
                      id: dN,
                      styleId: LN,
                      remove: {
                        property: FN
                      },
                      index: NN
                    })))
                  }
                  return fN
                }), "host")
              }), ke((() => {
                uN.CSSStyleDeclaration.prototype.setProperty = HN, uN.CSSStyleDeclaration.prototype.removeProperty = FN
              }))
            }(NN, {
              win: eN,
              mutationQueue: nN
            }))), NN.collectFonts && rN("font", (() => function(NN) {
              let {
                fontCb: nN,
                doc: eN
              } = NN;
              const tN = eN.defaultView;
              if (!tN) return () => {};
              const ON = [],
                VN = new WeakMap,
                uN = tN.FontFace;
              tN.FontFace = function(NN, nN, eN) {
                const tN = new uN(NN, nN, eN);
                return VN.set(tN, {
                  family: NN,
                  buffer: "string" != typeof nN,
                  descriptors: eN,
                  fontSource: "string" == typeof nN ? nN : JSON.stringify(Array.from(new Uint8Array(nN)))
                }), tN
              };
              const KN = bN(eN.fonts, "add", (function(NN) {
                return function(eN) {
                  return setTimeout(ke((() => {
                    const NN = VN.get(eN);
                    NN && (nN(NN), VN.delete(eN))
                  })), 0), NN.apply(this, [eN])
                }
              }));
              return ON.push((() => {
                tN.FontFace = uN
              })), ON.push(KN), ke((() => {
                ON.forEach((NN => NN()))
              }))
            }(NN)))
          }
          rN("selection", (() => function(NN) {
            const {
              doc: nN,
              mirror: eN,
              blockClass: tN,
              blockSelector: ON,
              selectionCb: VN
            } = NN;
            let uN = !0;
            const KN = ke((() => {
              const NN = nN.getSelection();
              if (!NN || uN && (null == NN ? void 0 : NN.isCollapsed)) return;
              uN = NN.isCollapsed || !1;
              const KN = [],
                HN = NN.rangeCount || 0;
              for (let nN = 0; HN > nN; nN++) {
                const {
                  startContainer: VN,
                  startOffset: uN,
                  endContainer: HN,
                  endOffset: FN
                } = NN.getRangeAt(nN);
                ge(VN, tN, ON, !0) || ge(HN, tN, ON, !0) || KN.push({
                  start: eN.getId(VN),
                  startOffset: uN,
                  end: eN.getId(HN),
                  endOffset: FN
                })
              }
              VN({
                bT: KN
              })
            }));
            return KN(), He("selectionchange", KN)
          }(NN))), rN("customElement", (() => function(NN) {
            let {
              doc: nN,
              customElementCb: eN
            } = NN;
            const tN = nN.defaultView;
            return tN && tN.customElements ? bN(tN.customElements, "define", (function(NN) {
              return function(nN, tN, ON) {
                try {
                  eN({
                    define: {
                      name: nN
                    }
                  })
                } catch (NN) {
                  console.warn(`Custom element callback failed for ${nN}`)
                }
                return NN.apply(this, [nN, tN, ON])
              }
            })) : () => {}
          }(NN)));
          for (const nN of NN.plugins) rN(`plugin:${nN.name}`, (() => nN.observer(nN.callback, eN, nN.options)))
        } catch (NN) {
          try {
            KN()
          } catch (NN) {}
          throw NN
        }
        return KN
      }

      function Nt(NN) {
        return void 0 !== window[NN]
      }

      function nt(NN) {
        return Boolean(void 0 !== window[NN] && window[NN].prototype && "insertRule" in window[NN].prototype && "deleteRule" in window[NN].prototype)
      }
      var et = class {
          constructor(NN) {
            On(this, "generateIdFn", void 0), On(this, "iframeRemoteIdToLocalIdMap", new WeakMap), On(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = NN
          }
          getId(NN, nN, eN, tN) {
            if (0 > nN) return nN;
            const ON = eN || this.getRemoteIdToLocalIdMap(NN),
              VN = tN || this.getLocalIdToRemoteIdMap(NN);
            let uN = ON.get(nN);
            return void 0 === uN && (uN = this.generateIdFn(), ON.set(nN, uN), VN.set(uN, nN)), uN
          }
          getIds(NN, nN) {
            const eN = this.getRemoteIdToLocalIdMap(NN),
              tN = this.getLocalIdToRemoteIdMap(NN);
            return nN.map((nN => this.getId(NN, nN, eN, tN)))
          }
          getRemoteId(NN, nN, eN) {
            var tN;
            return "number" != typeof nN || 0 > nN ? nN : null !== (tN = (eN || this.getLocalIdToRemoteIdMap(NN)).get(nN)) && void 0 !== tN ? tN : -1
          }
          getRemoteIds(NN, nN) {
            const eN = this.getLocalIdToRemoteIdMap(NN);
            return nN.map((nN => this.getRemoteId(NN, nN, eN)))
          }
          reset(NN) {
            if (!NN) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(NN), this.iframeLocalIdToRemoteIdMap.delete(NN)
          }
          getRemoteIdToLocalIdMap(NN) {
            let nN = this.iframeRemoteIdToLocalIdMap.get(NN);
            return nN || (nN = new Map, this.iframeRemoteIdToLocalIdMap.set(NN, nN)), nN
          }
          getLocalIdToRemoteIdMap(NN) {
            let nN = this.iframeLocalIdToRemoteIdMap.get(NN);
            return nN || (nN = new Map, this.iframeLocalIdToRemoteIdMap.set(NN, nN)), nN
          }
        },
        tt = class {
          constructor(NN) {
            On(this, "iframes", new WeakMap), On(this, "crossOriginIframeMap", new WeakMap), On(this, "crossOriginIframeMirror", new et(In)), On(this, "crossOriginIframeStyleMirror", void 0), On(this, "crossOriginIframeRootIdMap", new WeakMap), On(this, "mirror", void 0), On(this, "mutationCb", void 0), On(this, "wrappedEmit", void 0), On(this, "loadListener", void 0), On(this, "pageHideListener", void 0), On(this, "stylesheetManager", void 0), On(this, "recordCrossOriginIframes", void 0), On(this, "messageHandler", void 0), On(this, "nestedIframeListeners", new Map), On(this, "attachedWindows", new WeakMap), On(this, "attachedDocuments", new WeakMap), On(this, "attachedIframes", new Map), On(this, "loadListenerDisposers", new WeakMap), On(this, "iframeElementsById", new Map), On(this, "pageHideHandlers", new WeakMap), this.mutationCb = NN.mutationCb, this.wrappedEmit = NN.wrappedEmit, this.stylesheetManager = NN.stylesheetManager, this.recordCrossOriginIframes = NN.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new et(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = NN.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(NN) {
            this.iframes.set(NN, !0), NN.contentWindow && this.crossOriginIframeMap.set(NN.contentWindow, NN)
          }
          registerLoadListenerDisposer(NN, nN) {
            let eN = this.loadListenerDisposers.get(NN);
            eN || (eN = new Set, this.loadListenerDisposers.set(NN, eN)), eN.add(nN);
            const tN = this.mirror.getId(NN); - 1 !== tN && this.iframeElementsById.set(tN, NN)
          }
          getIframeElementById(NN) {
            var nN, eN, tN;
            return null !== (nN = null !== (eN = null === (tN = this.attachedIframes.get(NN)) || void 0 === tN ? void 0 : tN.element) && void 0 !== eN ? eN : this.iframeElementsById.get(NN)) && void 0 !== nN ? nN : null
          }
          forgetIframeId(NN) {
            this.attachedIframes.delete(NN), this.iframeElementsById.delete(NN)
          }
          disposeLoadListeners(NN) {
            const nN = this.loadListenerDisposers.get(NN);
            nN && (nN.forEach((NN => fe(NN))), this.loadListenerDisposers.delete(NN))
          }
          removePageHideListener(NN) {
            const nN = this.pageHideHandlers.get(NN);
            nN && (nN.forEach((NN => {
              let {
                win: nN,
                handler: eN
              } = NN;
              Fe(nN, "pagehide", eN)
            })), this.pageHideHandlers.delete(NN))
          }
          addLoadListener(NN) {
            this.loadListener = NN
          }
          addPageHideListener(NN) {
            this.pageHideListener = NN
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(NN, nN) {
            const eN = this.mirror.getId(NN);
            return this.attachedIframes.set(eN, {
              element: NN,
              content: nN
            }), eN
          }
          attachIframe(NN, nN) {
            var eN;
            const tN = this.trackIframeContent(NN, nN);
            if (NN.contentDocument) {
              let nN = this.attachedDocuments.get(NN);
              nN || (nN = new Set, this.attachedDocuments.set(NN, nN)), nN.add(NN.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: tN,
                nextId: null,
                node: nN
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const ON = NN.contentWindow;
            if (this.recordCrossOriginIframes && ON && !this.nestedIframeListeners.has(ON)) {
              const nN = this.handleMessage.bind(this);
              fe((() => {
                ON.addEventListener("message", nN), this.nestedIframeListeners.set(ON, nN);
                let eN = this.attachedWindows.get(NN);
                eN || (eN = new Set, this.attachedWindows.set(NN, eN)), eN.add(ON)
              }))
            }
            fe((() => {
              const nN = NN.contentWindow;
              if (!nN) return;
              let eN = this.pageHideHandlers.get(NN);
              if (eN)
                for (const NN of eN)
                  if (NN.win === nN) return;
              const tN = () => {
                var nN;
                null === (nN = this.pageHideListener) || void 0 === nN || nN.call(this, NN), NN.contentDocument && this.mirror.removeNodeFromMap(NN.contentDocument)
              };
              nN.addEventListener("pagehide", tN), eN || (eN = new Set, this.pageHideHandlers.set(NN, eN)), eN.add({
                win: nN,
                handler: tN
              })
            })), null === (eN = this.loadListener) || void 0 === eN || eN.call(this, NN), NN.contentDocument && NN.contentDocument.adoptedStyleSheets && NN.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(NN.contentDocument.adoptedStyleSheets, this.mirror.getId(NN.contentDocument))
          }
          handleMessage(NN) {
            const nN = NN;
            if ("rrweb" !== nN.data.type || nN.origin !== nN.data.origin) return;
            if (!NN.source) return;
            const eN = this.crossOriginIframeMap.get(NN.source);
            if (!eN) return;
            const tN = this.transformCrossOriginEvent(eN, nN.data.event);
            tN && this.wrappedEmit(tN, nN.data.isCheckout)
          }
          transformCrossOriginEvent(NN, nN) {
            switch (nN.type) {
              case KN.FullSnapshot: {
                this.crossOriginIframeMirror.reset(NN), this.crossOriginIframeStyleMirror.reset(NN), this.replaceIdOnNode(nN.data.node, NN);
                const eN = nN.data.node.id;
                return this.crossOriginIframeRootIdMap.set(NN, eN), this.patchRootIdOnNode(nN.data.node, eN), this.trackIframeContent(NN, nN.data.node), {
                  timestamp: nN.timestamp,
                  type: KN.IncrementalSnapshot,
                  data: {
                    source: HN.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(NN),
                      nextId: null,
                      node: nN.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case KN.Meta:
              case KN.Load:
              case KN.DomContentLoaded:
                return !1;
              case KN.Plugin:
                return nN;
              case KN.Custom:
                return this.replaceIds(nN.data.payload, NN, ["id", "parentId", "previousId", "nextId"]), nN;
              case KN.IncrementalSnapshot:
                switch (nN.data.source) {
                  case HN.Mutation:
                    return nN.data.adds.forEach((nN => {
                      this.replaceIds(nN, NN, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(nN.node, NN);
                      const eN = this.crossOriginIframeRootIdMap.get(NN);
                      eN && this.patchRootIdOnNode(nN.node, eN)
                    })), nN.data.removes.forEach((nN => {
                      this.replaceIds(nN, NN, ["parentId", "id"])
                    })), nN.data.attributes.forEach((nN => {
                      this.replaceIds(nN, NN, ["id"])
                    })), nN.data.texts.forEach((nN => {
                      this.replaceIds(nN, NN, ["id"])
                    })), nN;
                  case HN.Drag:
                  case HN.TouchMove:
                  case HN.MouseMove:
                    return nN.data.positions.forEach((nN => {
                      this.replaceIds(nN, NN, ["id"])
                    })), nN;
                  case HN.ViewportResize:
                    return !1;
                  case HN.MediaInteraction:
                  case HN.MouseInteraction:
                  case HN.Scroll:
                  case HN.CanvasMutation:
                  case HN.Input:
                    return this.replaceIds(nN.data, NN, ["id"]), nN;
                  case HN.StyleSheetRule:
                  case HN.StyleDeclaration:
                    return this.replaceIds(nN.data, NN, ["id"]), this.replaceStyleIds(nN.data, NN, ["styleId"]), nN;
                  case HN.Font:
                    return nN;
                  case HN.Selection:
                    return nN.data.bT.forEach((nN => {
                      this.replaceIds(nN, NN, ["start", "end"])
                    })), nN;
                  case HN.AdoptedStyleSheet:
                    var eN;
                    return this.replaceIds(nN.data, NN, ["id"]), this.replaceStyleIds(nN.data, NN, ["styleIds"]), null === (eN = nN.data.styles) || void 0 === eN || eN.forEach((nN => {
                      this.replaceStyleIds(nN, NN, ["styleId"])
                    })), nN
                }
            }
            return !1
          }
          replace(NN, nN, eN, tN) {
            for (const ON of tN)(Array.isArray(nN[ON]) || "number" == typeof nN[ON]) && (nN[ON] = Array.isArray(nN[ON]) ? NN.getIds(eN, nN[ON]) : NN.getId(eN, nN[ON]));
            return nN
          }
          replaceIds(NN, nN, eN) {
            return this.replace(this.crossOriginIframeMirror, NN, nN, eN)
          }
          replaceStyleIds(NN, nN, eN) {
            return this.replace(this.crossOriginIframeStyleMirror, NN, nN, eN)
          }
          replaceIdOnNode(NN, nN) {
            this.replaceIds(NN, nN, ["id", "rootId"]), "childNodes" in NN && NN.childNodes.forEach((NN => {
              this.replaceIdOnNode(NN, nN)
            }))
          }
          patchRootIdOnNode(NN, nN) {
            NN.type === LN.Document || NN.rootId || (NN.rootId = nN), "childNodes" in NN && NN.childNodes.forEach((NN => {
              this.patchRootIdOnNode(NN, nN)
            }))
          }
          removeIframeById(NN) {
            const nN = this.attachedIframes.get(NN),
              eN = (null == nN ? void 0 : nN.element) || this.iframeElementsById.get(NN) || this.mirror.juN(NN);
            if (this.iframeElementsById.delete(NN), eN) {
              const NN = eN.contentWindow,
                nN = this.attachedWindows.get(eN);
              nN && (nN.forEach((NN => {
                const nN = this.nestedIframeListeners.get(NN);
                nN && (Fe(NN, "message", nN), this.nestedIframeListeners.delete(NN)), this.crossOriginIframeMap.delete(NN)
              })), this.attachedWindows.delete(eN)), NN && this.nestedIframeListeners.has(NN) && (Fe(NN, "message", this.nestedIframeListeners.get(NN)), this.nestedIframeListeners.delete(NN)), NN && this.crossOriginIframeMap.delete(NN), this.iframes.delete(eN), this.disposeLoadListeners(eN), this.removePageHideListener(eN);
              const tN = this.attachedDocuments.get(eN);
              tN && (tN.forEach((NN => {
                fe((() => this.mirror.removeNodeFromMap(NN)))
              })), fe((() => ae(eN, tN))), this.attachedDocuments.delete(eN))
            }
            nN && this.attachedIframes.delete(NN)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const NN = [];
            this.attachedIframes.forEach(((nN, eN) => {
              this.mirror.has(eN) || NN.push(eN)
            })), NN.forEach((NN => this.removeIframeById(NN)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((NN, nN) => {
              let {
                content: eN
              } = NN;
              this.mirror.has(nN) ? this.mutationCb({
                adds: [{
                  parentId: nN,
                  nextId: null,
                  node: eN
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(nN)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && Fe(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((NN, nN) => {
              Fe(nN, "message", NN)
            })), this.nestedIframeListeners.clear();
            const NN = new Set;
            this.iframeElementsById.forEach((nN => NN.add(nN))), this.attachedIframes.forEach((nN => {
              let {
                element: eN
              } = nN;
              return NN.add(eN)
            })), NN.forEach((NN => {
              this.disposeLoadListeners(NN), this.removePageHideListener(NN)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        Ot = class {
          constructor(NN) {
            On(this, "shadowDoms", new WeakSet), On(this, "mutationCb", void 0), On(this, "scrollCb", void 0), On(this, "bypassOptions", void 0), On(this, "mirror", void 0), On(this, "restoreHandlers", []), this.mutationCb = NN.mutationCb, this.scrollCb = NN.scrollCb, this.bypassOptions = NN.bypassOptions, this.mirror = NN.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(NN, nN) {
            var eN, ON;
            if (!Kn(NN)) return;
            if (this.shadowDoms.has(NN)) return;
            this.shadowDoms.add(NN);
            const VN = null !== (eN = null === (ON = GN.host(NN)) || void 0 === ON ? void 0 : ON.ownerDocument) && void 0 !== eN ? eN : nN,
              {
                observer: uN,
                buffer: KN
              } = le(tN(tN({}, this.bypassOptions), {}, {
                doc: VN,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), NN);
            this.restoreHandlers.push({
              doc: VN,
              handler() {
                uN.disconnect(), KN.destroy(), KN.releaseCanvasManager();
                const NN = Ue.indexOf(KN); - 1 !== NN && Ue.splice(NN, 1)
              }
            }), this.restoreHandlers.push({
              doc: VN,
              handler: xe(tN(tN({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: NN,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              NN.adoptedStyleSheets && NN.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(NN.adoptedStyleSheets, this.mirror.getId(GN.host(NN))), this.restoreHandlers.push({
                doc: VN,
                handler: ze({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, NN)
              })
            }), 0)
          }
          observeAttachShadow(NN) {
            fe((() => {
              const nN = NN.contentWindow,
                eN = NN.contentDocument;
              nN && eN && this.patchAttachShadow(nN.Element, eN)
            }))
          }
          patchAttachShadow(NN, nN) {
            const eN = this;
            this.restoreHandlers.push({
              doc: nN,
              handler: bN(NN.prototype, "attachShadow", (function(NN) {
                return function(tN) {
                  const ON = NN.call(this, tN),
                    VN = GN.shadowRoot(this);
                  return VN && oe(this) && eN.addShadowRoot(VN, nN), ON
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((NN => {
              let {
                handler: nN
              } = NN;
              try {
                nN()
              } catch (nN) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(NN) {
            const nN = [];
            for (const eN of this.restoreHandlers)
              if (eN.doc === NN) try {
                eN.handler()
              } catch (NN) {} else nN.push(eN);
            this.restoreHandlers = nN
          }
        },
        Vt = "skip-frame";

      function ut(NN) {
        if ("object" != typeof NN || null === NN) return !1;
        const {
          x: nN,
          y: eN,
          width: tN,
          height: ON
        } = NN;
        return Number.isFinite(nN) && Number.isFinite(eN) && Number.isFinite(tN) && Number.isFinite(ON) && tN >= 0 && ON >= 0
      }
      for (var Kt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Ht = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), Ft = 0; 64 > Ft; Ft++) Ht[Kt.charCodeAt(Ft)] = Ft;
      var ft = function(NN) {
          var nN, eN = new Uint8Array(NN),
            tN = eN.length,
            ON = "";
          for (nN = 0; tN > nN; nN += 3) ON += Kt[eN[nN] >> 2], ON += Kt[(3 & eN[nN]) << 4 | eN[nN + 1] >> 4], ON += Kt[(15 & eN[nN + 1]) << 2 | eN[nN + 2] >> 6], ON += Kt[63 & eN[nN + 2]];
          return tN % 3 == 2 ? ON = ON.substring(0, ON.length - 1) + "=" : tN % 3 == 1 && (ON = ON.substring(0, ON.length - 2) + "=="), ON
        },
        rt = !1,
        dt = new Map,
        Lt = (NN, nN, eN) => {
          if (!NN || !Tt(NN, nN) && "object" != typeof NN) return;
          const tN = function(NN, nN) {
            let eN = dt.get(NN);
            return eN || (eN = new Map, dt.set(NN, eN)), eN.has(nN) || eN.set(nN, []), eN.get(nN)
          }(eN, NN.constructor.name);
          let ON = tN.indexOf(NN);
          return -1 === ON && (ON = tN.length, tN.push(NN)), ON
        };

      function Bt(NN, nN, eN, tN) {
        if (NN instanceof Array) return NN.map((NN => Bt(NN, nN, eN, tN)));
        if (null === NN) return NN;
        if (NN instanceof Float32Array || NN instanceof Float64Array || NN instanceof Int32Array || NN instanceof Uint32Array || NN instanceof Uint8Array || NN instanceof Uint16Array || NN instanceof Int16Array || NN instanceof Int8Array || NN instanceof Uint8ClampedArray) return {
          rr_type: NN.constructor.name,
          args: [Object.values(NN)]
        };
        if (NN instanceof ArrayBuffer) return {
          rr_type: NN.constructor.name,
          base64: ft(NN)
        };
        if (NN instanceof DataView) return {
          rr_type: NN.constructor.name,
          args: [Bt(NN.buffer, nN, eN, tN), NN.byteOffset, NN.byteLength]
        };
        if (NN instanceof HTMLImageElement) {
          const nN = NN.constructor.name,
            {
              src: eN
            } = NN;
          return {
            rr_type: nN,
            src: eN
          }
        }
        if (NN instanceof HTMLCanvasElement) {
          const nN = "HTMLImageElement";
          let eN;
          try {
            eN = NN.toDataURL(tN.type, tN.quality)
          } catch (NN) {
            throw function(NN) {
              "SecurityError" === (null == NN ? void 0 : NN.name) ? rt || (rt = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", NN)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", NN)
            }(NN), NN
          }
          return {
            rr_type: nN,
            src: eN
          }
        }
        return NN instanceof ImageData ? {
          rr_type: NN.constructor.name,
          args: [Bt(NN.data, nN, eN, tN), NN.width, NN.height]
        } : Tt(NN, nN) || "object" == typeof NN ? {
          rr_type: NN.constructor.name,
          index: Lt(NN, nN, eN)
        } : NN
      }
      var jt = (NN, nN, eN, tN) => NN.map((NN => Bt(NN, nN, eN, tN))),
        Tt = (NN, nN) => {
          const eN = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((NN => "function" == typeof nN[NN]));
          return Boolean(eN.find((eN => NN instanceof nN[eN])))
        },
        ht = ["webgl", "webgl2"];

      function Rt(NN) {
        return "nodeType" in NN
      }

      function Xt(NN, nN, eN, ON) {
        const VN = [];
        try {
          if (ON) {
            const ON = function(NN, nN, eN) {
              const ON = NN.GPUCanvasContext;
              if ((null == ON ? void 0 : ON.prototype) && "function" == typeof ON.prototype.configure) return bN(ON.prototype, "configure", (function(ON) {
                return function(VN) {
                  const uN = function(NN) {
                    const {
                      canvas: nN
                    } = NN;
                    return nN && "object" == typeof nN ? nN : null
                  }(this);
                  if (!uN || Rt(uN) && ge(uN, nN, eN, !0)) return ON.call(this, VN);
                  Rt(uN) && !("__context" in uN) && (uN.__context = "webgpu");
                  const KN = function(NN) {
                    const nN = NN.GPUTextureUsage;
                    return nN ? nN.COPY_SRC | nN.RENDER_ATTACHMENT : null
                  }(NN);
                  return ON.call(this, null !== KN && VN ? tN(tN({}, VN), {}, {
                    usage: "number" == typeof VN.usage ? VN.usage | KN : KN
                  }) : VN)
                }
              }))
            }(NN, nN, eN);
            ON && VN.push(ON)
          }
          const uN = bN(NN.HTMLCanvasElement.prototype, "getContext", (function(NN) {
            return function(tN) {
              const VN = function(NN) {
                return "experimental-webgl" === NN ? "webgl" : NN
              }(tN);
              for (var uN = arguments.length, KN = new Array(uN > 1 ? uN - 1 : 0), HN = 1; HN < uN; HN++) KN[HN - 1] = arguments[HN];
              if (!ge(this, nN, eN, !0) && ("__context" in this || (this.__context = VN), ON && ht.includes(VN)))
                if (KN[0] && "object" == typeof KN[0]) {
                  const NN = KN[0];
                  NN.preserveDrawingBuffer || (NN.preserveDrawingBuffer = !0)
                } else KN.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return NN.apply(this, [tN, ...KN])
            }
          }));
          VN.push(uN)
        } catch (NN) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          VN.forEach((NN => NN()))
        }
      }

      function Yt(NN, nN, eN, tN, ON, VN, uN) {
        const KN = [],
          HN = Object.getOwnPropertyNames(NN);
        for (const FN of HN)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(FN)) try {
            if ("function" != typeof NN[FN]) continue;
            const HN = bN(NN, FN, (function(NN) {
              return function() {
                for (var KN = arguments.length, HN = new Array(KN), fN = 0; fN < KN; fN++) HN[fN] = arguments[fN];
                const rN = NN.apply(this, HN);
                if (Lt(rN, VN, this), this.canvas && "tagName" in this.canvas && !ge(this.canvas, tN, ON, !0)) {
                  let tN;
                  try {
                    tN = jt(HN, VN, this, uN)
                  } catch (NN) {}
                  tN && eN(this.canvas, {
                    type: nN,
                    property: FN,
                    args: tN
                  })
                }
                return rN
              }
            }));
            KN.push(HN)
          } catch (VN) {
            const uN = je(NN, FN, {
              set(NN) {
                this.canvas && "tagName" in this.canvas && !ge(this.canvas, tN, ON, !0) && eN(this.canvas, {
                  type: nN,
                  property: FN,
                  args: [NN],
                  setter: !0
                })
              }
            });
            KN.push(uN)
          }
        return KN
      }
      var gt = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        Jt = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", gt], {
          type: "text/javascript;charset=utf-8"
        });

      function it(NN) {
        let nN;
        try {
          if (nN = Jt && (self.URL || self.webkitURL).createObjectURL(Jt), !nN) throw "";
          const eN = new Worker(nN, {
            name: null == NN ? void 0 : NN.name
          });
          return eN.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(nN)
          })), eN
        } catch (nN) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(gt), {
            name: null == NN ? void 0 : NN.name
          })
        }
      }
      var wt = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function Zt(NN) {
        for (var nN = arguments.length, eN = new Array(nN > 1 ? nN - 1 : 0), tN = 1; tN < nN; tN++) eN[tN - 1] = arguments[tN];
        console.warn(`[replay] canvas capture: ${NN}`, ...eN)
      }
      var bt, Gt, st, ct = class {
          onFullSnapshot() {
            var NN;
            null === (NN = this.resetFrameDedup) || void 0 === NN || NN.call(this)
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
          constructor(NN) {
            On(this, "pendingCanvasMutations", new Map), On(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), On(this, "mirror", void 0), On(this, "mutationCb", void 0), On(this, "resetObservers", void 0), On(this, "frozen", !1), On(this, "locked", !1), On(this, "rafIdTimestamp", null), On(this, "rafIdFlush", null), On(this, "refCount", 0), On(this, "torndown", !1), On(this, "resetFrameDedup", null), On(this, "processMutation", ((NN, nN) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(NN) || this.pendingCanvasMutations.set(NN, []), this.pendingCanvasMutations.get(NN).push(nN)
            }));
            const {
              sampling: nN = "all",
              win: eN,
              blockClass: tN,
              blockSelector: ON,
              recordCanvas: VN,
              dataURLOptions: uN,
              resolutionScale: KN,
              canvasMasking: HN
            } = NN;
            this.mutationCb = NN.mutationCb, this.mirror = NN.mirror, VN && "all" === nN && this.initCanvasMutationObserver(eN, tN, ON, uN), VN && "number" == typeof nN && this.initCanvasFPSObserver(nN, eN, tN, ON, {
              dataURLOptions: uN,
              resolutionScale: KN,
              canvasMasking: HN
            })
          }
          initCanvasFPSObserver(NN, nN, eN, tN, ON) {
            var uN = this;
            if (!("OffscreenCanvas" in nN)) return void Zt("disabled because this browser does not support OffscreenCanvas");
            const KN = "number" == typeof ON.resolutionScale && Number.isFinite(ON.resolutionScale) ? Math.min(1, Math.max(.1, ON.resolutionScale)) : 1,
              HN = Xt(nN, eN, tN, !0),
              FN = new Map;
            let fN;
            try {
              fN = new it
            } catch (NN) {
              return Zt(`disabled because the encode worker did not start. ${wt}`, NN), void HN()
            }
            let dN = !1;
            fN.onerror = NN => {
              var nN;
              dN = !0, Zt(`stopped because the encode worker failed. ${wt}`, NN), cancelAnimationFrame(TN), null === (nN = fN.terminate) || void 0 === nN || nN.call(fN), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              fN.postMessage({
                resetFrameDedup: !0
              })
            }, fN.onmessage = NN => {
              const {
                id: nN
              } = NN.data;
              if (FN.set(nN, !1), !("base64" in NN.data)) return;
              const {
                base64: eN,
                type: tN,
                displayWidth: ON,
                displayHeight: VN
              } = NN.data;
              this.mutationCb({
                id: nN,
                type: rN["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, ON, VN]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: eN
                      }],
                      type: tN
                    }]
                  }, 0, 0, ON, VN]
                }],
                displayWidth: ON,
                displayHeight: VN
              })
            };
            let LN = !1,
              BN = !1;
            const jN = 1e3 / NN;
            let TN, hN = 0;
            const RN = NN => {
              var HN;
              dN || (hN && jN > NN - hN || (hN = NN, (() => {
                const NN = [],
                  ON = nN => {
                    try {
                      nN.querySelectorAll("canvas").forEach((nN => {
                        ge(nN, eN, tN, !0) || NN.push(nN)
                      })), nN.querySelectorAll("*").forEach((NN => {
                        NN.shadowRoot && ON(NN.shadowRoot)
                      }))
                    } catch (NN) {}
                  };
                return ON(nN.document), NN
              })().forEach((HN = VN((function*(NN) {
                const nN = uN.mirror.getId(NN);
                if (-1 !== nN && !FN.get(nN) && 0 !== NN.width && 0 !== NN.height) {
                  FN.set(nN, !0);
                  try {
                    if (["webgl", "webgl2"].includes(NN.__context)) {
                      var eN, tN;
                      const ON = NN.getContext(NN.__context);
                      if (null == ON || null === (eN = ON.isContextLost) || void 0 === eN ? void 0 : eN.call(ON)) return void FN.set(nN, !1);
                      !1 === (null == ON || null === (tN = ON.getContextAttributes()) || void 0 === tN ? void 0 : tN.preserveDrawingBuffer) && ON.clear(ON.COLOR_BUFFER_BIT)
                    }
                    const VN = NN.clientWidth || NN.width,
                      uN = NN.clientHeight || NN.height,
                      HN = Math.max(1, Math.round(VN * KN)),
                      rN = Math.max(1, Math.round(uN * KN)),
                      dN = function(NN, nN, eN, tN, ON, VN) {
                        if (!NN || "function" != typeof NN.regionsFn) return;
                        let uN;
                        try {
                          uN = NN.regionsFn(nN)
                        } catch (NN) {
                          return Vt
                        }
                        if (void 0 === uN) return;
                        if (!Array.isArray(uN) || !uN.every(ut)) return Vt;
                        const KN = eN / ON,
                          HN = tN / VN;
                        return uN.filter((NN => NN.width > 0 && NN.height > 0)).map((NN => {
                          const nN = Math.floor(NN.x * KN),
                            eN = Math.floor(NN.y * HN);
                          return {
                            x: nN,
                            y: eN,
                            width: Math.ceil((NN.x + NN.width) * KN) - nN,
                            height: Math.ceil((NN.y + NN.height) * HN) - eN
                          }
                        }))
                      }(ON.canvasMasking, NN, HN, rN, VN, uN);
                    if ("skip-frame" === dN) return LN || (LN = !0, Zt("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void FN.set(nN, !1);
                    const BN = yield createImageBitmap(NN, 1 > KN ? {
                      resizeWidth: HN,
                      resizeHeight: rN,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: HN,
                      resizeHeight: rN
                    });
                    fN.postMessage({
                      id: nN,
                      bitmap: BN,
                      width: HN,
                      height: rN,
                      displayWidth: VN,
                      displayHeight: uN,
                      dataURLOptions: ON.dataURLOptions,
                      maskRegions: dN
                    }, [BN])
                  } catch (NN) {
                    BN || (BN = !0, Zt("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", NN)), FN.set(nN, !1)
                  }
                }
              })), function(NN) {
                return HN.apply(this, arguments)
              }))), TN = requestAnimationFrame(RN))
            };
            TN = requestAnimationFrame(RN), this.resetObservers = () => {
              var NN;
              HN(), cancelAnimationFrame(TN), null === (NN = fN.terminate) || void 0 === NN || NN.call(fN), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(NN, nN, eN, tN) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const ON = Xt(NN, nN, eN, !1),
              VN = function(NN, nN, eN, tN, ON) {
                const VN = [],
                  uN = Object.getOwnPropertyNames(nN.CanvasRenderingContext2D.prototype);
                for (const KN of uN) try {
                  if ("function" != typeof nN.CanvasRenderingContext2D.prototype[KN]) continue;
                  const uN = bN(nN.CanvasRenderingContext2D.prototype, KN, (function(VN) {
                    return function() {
                      for (var uN = arguments.length, HN = new Array(uN), FN = 0; FN < uN; FN++) HN[FN] = arguments[FN];
                      return ge(this.canvas, eN, tN, !0) || setTimeout((() => {
                        let eN;
                        try {
                          eN = jt(HN, nN, this, ON)
                        } catch (NN) {
                          return
                        }
                        NN(this.canvas, {
                          type: rN["2D"],
                          property: KN,
                          args: eN
                        })
                      }), 0), VN.apply(this, HN)
                    }
                  }));
                  VN.push(uN)
                } catch (ON) {
                  const uN = je(nN.CanvasRenderingContext2D.prototype, KN, {
                    set(nN) {
                      ge(this.canvas, eN, tN, !0) || NN(this.canvas, {
                        type: rN["2D"],
                        property: KN,
                        args: [nN],
                        setter: !0
                      })
                    }
                  });
                  VN.push(uN)
                }
                return () => {
                  VN.forEach((NN => NN()))
                }
              }(this.processMutation.bind(this), NN, nN, eN, tN),
              uN = function(NN, nN, eN, tN, ON) {
                const VN = [];
                return void 0 !== nN.WebGLRenderingContext && VN.push(...Yt(nN.WebGLRenderingContext.prototype, rN.WebGL, NN, eN, tN, nN, ON)), void 0 !== nN.WebGL2RenderingContext && VN.push(...Yt(nN.WebGL2RenderingContext.prototype, rN.WebGL2, NN, eN, tN, nN, ON)), () => {
                  VN.forEach((NN => NN()))
                }
              }(this.processMutation.bind(this), NN, nN, eN, tN);
            this.resetObservers = () => {
              ON(), VN(), uN()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const NN = nN => {
              this.rafStamps.latestId = nN, this.rafIdTimestamp = requestAnimationFrame(NN)
            };
            this.rafIdTimestamp = requestAnimationFrame(NN)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((NN, nN) => {
              const eN = this.mirror.getId(nN);
              this.flushPendingCanvasMutationFor(nN, eN)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(NN, nN) {
            if (this.frozen || this.locked) return;
            const eN = this.pendingCanvasMutations.get(NN);
            if (!eN || -1 === nN) return;
            const tN = eN.map((NN => function(NN, nN) {
                if (null == NN) return {};
                var eN, tN, ON = function(NN, nN) {
                  if (null == NN) return {};
                  var eN = {};
                  for (var tN in NN)
                    if ({}.hasOwnProperty.call(NN, tN)) {
                      if (nN.includes(tN)) continue;
                      eN[tN] = NN[tN]
                    } return eN
                }(NN, nN);
                if (Object.getOwnPropertySymbols) {
                  var VN = Object.getOwnPropertySymbols(NN);
                  for (tN = 0; VN.length > tN; tN++) nN.includes(eN = VN[tN]) || {}.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
                }
                return ON
              }(NN, uN))),
              {
                type: ON
              } = eN[0];
            this.mutationCb({
              id: nN,
              type: ON,
              commands: tN
            }), this.pendingCanvasMutations.delete(NN)
          }
        },
        ot = class {
          constructor(NN) {
            var nN;
            On(this, "trackedLinkElements", new WeakSet), On(this, "pendingDeferredSheets", new Set), On(this, "mutationCb", void 0), On(this, "adoptedStyleSheetCb", void 0), On(this, "maskAllElementAttributes", void 0), On(this, "maskAttributeFn", void 0), On(this, "styleMirror", new se), this.mutationCb = NN.mutationCb, this.adoptedStyleSheetCb = NN.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (nN = NN.maskAllElementAttributes) && void 0 !== nN && nN, this.maskAttributeFn = NN.maskAttributeFn
          }
          attachLinkElement(NN, nN) {
            "_cssText" in nN.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: nN.id,
                attributes: nN.attributes
              }]
            }), this.trackLinkElement(NN)
          }
          beginDeferredLinkInlining(NN, nN) {
            if (-1 === nN || !NN.isConnected) return null;
            let eN = null,
              tN = null;
            try {
              tN = NN.sheet, tN && (eN = function(NN) {
                const nN = [];
                let eN = !1,
                  tN = null;
                const ON = new Map;

                function VN(NN) {
                  const ON = nN.pop();
                  if ("group" === ON.kind) {
                    if (null === NN) {
                      for (; nN.length > 0 && "group" === nN[nN.length - 1].kind;) nN.pop();
                      return void VN(null)
                    }
                    const eN = nN[nN.length - 1];
                    return eN.parts.push(NN), void(eN.index += 1)
                  }
                  if (!ON.importRule) return eN = !0, void(tN = NN);
                  uN(nN[nN.length - 1], ON.importRule, NN)
                }

                function uN(NN, nN, eN) {
                  try {
                    let ON;
                    try {
                      ON = eN || Fn(nN)
                    } catch (NN) {
                      ON = nN.cssText
                    }
                    try {
                      var tN;
                      ON && (null === (tN = nN.styleSheet) || void 0 === tN ? void 0 : tN.href) && (ON = yn(ON, nN.styleSheet.href))
                    } catch (NN) {}
                    ON && NN.parts.push(ON), NN.index += 1
                  } catch (NN) {
                    VN(null)
                  }
                }

                function KN(NN) {
                  const eN = NN.rules[NN.index];
                  if ("sheet" === NN.kind && Bn(eN)) {
                    const tN = ON.get(eN);
                    return null === tN ? (NN.parts.push(eN.cssText), void(NN.index += 1)) : tN ? void nN.push({
                      kind: "sheet",
                      sheet: tN.sheet,
                      rules: tN.rules,
                      sheetHref: tN.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: eN
                    }) : void uN(NN, eN, null)
                  }
                  if (function(NN, eN) {
                      try {
                        const tN = function(NN) {
                          const nN = NN;
                          if (!nN.cssRules || 0 === nN.cssRules.length) return null;
                          if (nN.media && "string" == typeof nN.media.mediaText) return `@media ${nN.media.mediaText} {`;
                          if (jn(NN)) {
                            if ("number" == typeof nN.type && 1 !== nN.type) return null;
                            const eN = nN.style ? nN.style.cssText : "";
                            return `${NN.selectorText} {${eN?" "+eN:""}`
                          }
                          if ("containerName" in nN) return "string" != typeof nN.containerQuery || nN.containerName && !Tn.test(nN.containerName) ? null : `@container ${nN.containerName?`${nN.containerName} `:""}${nN.containerQuery} {`;
                          if ("string" == typeof nN.conditionText) {
                            let tN = "";
                            try {
                              var eN;
                              tN = (null === (eN = NN.constructor) || void 0 === eN ? void 0 : eN.name) || ""
                            } catch (NN) {
                              return null
                            }
                            return "" === tN || "Object" === tN || "CSSSupportsRule" === tN ? `@supports ${nN.conditionText} {` : null
                          }
                          return "string" == typeof nN.name ? "keyText" in nN.cssRules[0] ? Tn.test(nN.name) ? `@keyframes ${nN.name} {` : null : "" === nN.name ? "@layer {" : hn.test(nN.name) ? `@layer ${nN.name} {` : null : null
                        }(NN);
                        if (null === tN) return !1;
                        const ON = eN.sheetHref;
                        return nN.push({
                          kind: "group",
                          rules: Array.from(NN.cssRules),
                          sheetHref: ON,
                          index: 0,
                          parts: [],
                          prelude: ON ? yn(tN, ON) : tN,
                          fixColons: "sheet" === eN.kind && jn(NN) && NN.selectorText.includes(":")
                        }), !0
                      } catch (NN) {
                        return !1
                      }
                    }(eN, NN)) return;
                  let tN = eN.cssText;
                  "sheet" === NN.kind && jn(eN) && eN.selectorText.includes(":") && (tN = Ln(tN)), NN.parts.push(NN.sheetHref ? yn(tN, NN.sheetHref) : tN), NN.index += 1
                }
                return function(NN) {
                  try {
                    const eN = NN.rules || NN.cssRules;
                    if (!eN) return !1;
                    WN(eN);
                    let tN = NN.href;
                    !tN && NN.ownerNode && (tN = NN.ownerNode.baseURI);
                    const VN = Array.from(eN);
                    return nN.push({
                        kind: "sheet",
                        sheet: NN,
                        rules: VN,
                        sheetHref: tN,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(NN, nN) {
                        const eN = [{
                          sheet: nN,
                          rules: NN,
                          index: 0
                        }];
                        for (; eN.length > 0;) {
                          const nN = eN[eN.length - 1];
                          if (nN.index >= nN.rules.length) {
                            eN.pop();
                            continue
                          }
                          const tN = nN.rules[nN.index];
                          if (nN.index += 1, !Bn(tN) || ON.has(tN)) continue;
                          let VN = null;
                          try {
                            VN = tN.styleSheet
                          } catch (NN) {
                            ON.set(tN, null);
                            continue
                          }
                          if (VN && !eN.some((NN => NN.sheet === VN))) try {
                            const NN = VN.rules || VN.cssRules;
                            if (!NN) continue;
                            WN(NN);
                            let nN = VN.href;
                            !nN && VN.ownerNode && (nN = VN.ownerNode.baseURI);
                            const uN = Array.from(NN);
                            ON.set(tN, {
                              sheet: VN,
                              rules: uN,
                              sheetHref: nN
                            }), eN.push({
                              sheet: VN,
                              rules: uN,
                              index: 0
                            })
                          } catch (NN) {}
                        }
                      }(VN, NN), !0
                  } catch (NN) {
                    return !1
                  }
                }(NN) || (eN = !0), {
                  advance(NN) {
                    if (eN) return !0;
                    const ON = sN();
                    let uN = NN > 0 ? NN : 1;
                    try {
                      for (; !eN && uN > 0;) {
                        const eN = nN[nN.length - 1];
                        if (eN.index >= eN.rules.length) {
                          let nN = null;
                          try {
                            if ("group" === eN.kind) {
                              const NN = eN.prelude + eN.parts.join("") + "}";
                              nN = eN.fixColons ? Ln(NN) : NN
                            } else nN = Hn(eN.parts.join(""))
                          } catch (NN) {}
                          VN(nN)
                        } else {
                          uN -= 1;
                          try {
                            KN(eN)
                          } catch (NN) {
                            VN(null)
                          }
                        }
                      }
                    } catch (NN) {
                      eN = !0, tN = null
                    } finally {
                      qN(sN() - ON)
                    }
                    return eN
                  },
                  text: () => eN ? tN : null,
                  remainingRules() {
                    if (eN) return 0;
                    let NN = 0;
                    for (const eN of nN) NN += eN.rules.length - eN.index;
                    return NN
                  }
                }
              }(tN))
            } catch (NN) {}
            if (!eN || !tN) return nn(), null;
            const ON = eN;
            let VN = !1;
            const uN = {
              sheet: tN,
              invalidate() {
                VN = !0
              }
            };
            this.pendingDeferredSheets.add(uN);
            let KN = !1;
            return {
              advance: eN => {
                if (KN) return !0;
                const HN = sN(),
                  FN = CN();
                let fN = !0;
                try {
                  if (VN) return KN = !0, nn(), !0;
                  if (!ON.advance(eN)) return fN = !1, !1;
                  KN = !0;
                  const uN = ON.text();
                  if (!NN.isConnected) return !0;
                  let HN = null;
                  try {
                    HN = NN.sheet
                  } catch (NN) {}
                  return HN !== tN ? (nn(), !0) : uN ? (this.emitCssTextMutation(NN, nN, uN), !0) : (nn(), !0)
                } finally {
                  fN && this.pendingDeferredSheets.delete(uN), MN(rN = sN() - HN, null != (dN = FN) ? dN : cN) || (aN.totalMs += rN, rN > aN.slowestSliceMs && (aN.slowestSliceMs = rN))
                }
                var rN, dN
              },
              remainingRules: () => ON.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(uN)
              }
            }
          }
          onCssomSheetMutation(NN) {
            if (NN && 0 !== this.pendingDeferredSheets.size)
              for (const nN of this.pendingDeferredSheets) nN.sheet === NN && (this.pendingDeferredSheets.delete(nN), nN.invalidate())
          }
          inlineDeferredLinkElement(NN, nN) {
            var eN;
            null === (eN = this.beginDeferredLinkInlining(NN, nN)) || void 0 === eN || eN.advance(1 / 0)
          }
          emitCssTextMutation(NN, nN, eN) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: nN,
                attributes: {
                  _cssText: Jn({
                    element: NN,
                    name: "_cssText",
                    value: eN,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(NN) {
            this.trackedLinkElements.has(NN) || (this.trackedLinkElements.add(NN), this.trackStylesheetInLinkElement(NN))
          }
          adoptStyleSheets(NN, nN) {
            if (0 === NN.length) return;
            const eN = {
                id: nN,
                styleIds: []
              },
              tN = [];
            for (const ON of NN) {
              let NN;
              if (this.styleMirror.has(ON)) NN = this.styleMirror.getId(ON);
              else {
                const nN = this.styleMirror.add(ON);
                NN = nN;
                const eN = sN();
                try {
                  zN((() => {
                    try {
                      const NN = ON.rules || ON.cssRules;
                      NN && WN(NN)
                    } catch (NN) {}
                    tN.push({
                      styleId: nN,
                      rules: Array.from(ON.rules || CSSRule, ((NN, nN) => ({
                        rule: dn(NN, ON.href),
                        index: nN
                      })))
                    })
                  }))
                } finally {
                  qN(sN() - eN)
                }
              }
              eN.styleIds.push(NN)
            }
            tN.length > 0 && (eN.styles = tN), this.adoptedStyleSheetCb(eN)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), Ne.forEach((NN => NN.abort())), Ne.clear()
          }
          trackStylesheetInLinkElement(NN) {}
        },
        yt = class {
          constructor() {
            On(this, "nodeMap", new WeakMap), On(this, "active", !1)
          }
          inOtherBuffer(NN, nN) {
            const eN = this.nodeMap.get(NN);
            return eN && Array.from(eN).some((NN => NN !== nN))
          }
          add(NN, nN) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(NN, (this.nodeMap.get(NN) || new Set).add(nN))
          }
          destroy() {}
        },
        Ct = !1;
      try {
        if (2 !== Array.from([1], (NN => 2 * NN))[0]) {
          var Mt;
          const NN = document.createElement("iframe");
          document.body.appendChild(NN), Array.from = (null === (Mt = NN.contentWindow) || void 0 === Mt ? void 0 : Mt.Array.from) || Array.from, document.body.removeChild(NN)
        }
      } catch (NN) {
        console.debug("Unable to override Array.from", NN)
      }
      var Dt = new Rn,
        pt = new Set([HN.Mutation, HN.MediaInteraction, HN.StyleSheetRule, HN.CanvasMutation, HN.Font, HN.Log, HN.StyleDeclaration, HN.AdoptedStyleSheet]);

      function vt(NN) {
        const nN = window;
        if ("function" == typeof nN.requestIdleCallback) {
          const eN = nN.requestIdleCallback(NN, {
            timeout: 2e3
          });
          return {
            cancel() {
              var NN;
              return null === (NN = nN.cancelIdleCallback) || void 0 === NN ? void 0 : NN.call(nN, eN)
            }
          }
        }
        const eN = setTimeout(NN, 250);
        return {
          cancel: () => clearTimeout(eN)
        }
      }

      function It() {
        let NN, nN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          eN = !1,
          ON = !1;
        const {
          emit: VN,
          checkoutEveryNms: uN,
          checkoutEveryNth: FN,
          blockClass: fN = "rr-block",
          blockSelector: rN = null,
          ignoreClass: dN = "rr-ignore",
          ignoreSelector: LN = null,
          maskTextClass: BN = "rr-mask",
          maskTextSelector: jN = null,
          inlineStylesheet: TN = !0,
          inlineStylesheetBudgetRules: hN,
          maskAllInputs: RN,
          maskInputOptions: XN,
          slimDOMOptions: YN,
          maskInputFn: gN,
          maskTextFn: JN,
          maskAllElementAttributes: iN = !1,
          maskAttributeFn: wN,
          hooks: ZN,
          packFn: bN,
          sampling: sN = {},
          dataURLOptions: cN = {},
          canvasResolutionScale: oN,
          canvasMasking: CN,
          mousemoveWait: MN,
          recordDOM: DN = !0,
          recordCanvas: pN = !1,
          recordCrossOriginIframes: vN = !1,
          recordAfter: IN = ("DOMContentLoaded" === nN.recordAfter ? nN.recordAfter : "load"),
          userTriggeredOnInput: SN = !1,
          collectFonts: kN = !1,
          inlineImages: UN = !1,
          plugins: QN,
          keepIframeSrcFn: lN = () => !1,
          ignoreCSSAttributes: xN = new Set([]),
          attributeFilter: aN,
          errorHandler: mN
        } = nN;
        ! function(NN) {
          Ce = NN
        }(mN);
        const WN = tN({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, cN),
          zN = !vN || window.parent === window;
        let qN = !1;
        if (!zN) try {
          window.parent.document && (qN = !1)
        } catch (nN) {
          qN = !0
        }
        if (zN && !VN) throw new Error("emit function is required");
        if (!zN && !qN) return () => {};
        void 0 !== MN && void 0 === sN.mousemove && (sN.mousemove = MN), Dt.reset();
        const AN = !0 === RN ? {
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
          } : void 0 !== XN ? XN : {
            password: !0
          },
          nn = ue(void 0 !== YN && YN);
        let tn;
        ! function() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in NN && !NN.NodeList.prototype.forEach && (NN.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in NN && !NN.DOMTokenList.prototype.forEach && (NN.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let On = 0;
        const Vn = new Map;
        let un, Kn;
        const Hn = NN => {
          for (const nN of QN || []) nN.eventProcessor && (NN = nN.eventProcessor(NN));
          return bN && !qN && (NN = bN(NN)), NN
        };
        bt = (NN, nN) => {
          var eN;
          const tN = NN;
          if (tN.timestamp = Te(), !(null === (eN = Ue[0]) || void 0 === eN ? void 0 : eN.isFrozen()) || tN.type === KN.FullSnapshot || tN.type === KN.IncrementalSnapshot && pt.has(tN.data.source) || Ue.forEach((NN => NN.unfreeze())), zN) null == VN || VN(Hn(tN), nN);
          else if (qN) {
            const NN = {
              type: "rrweb",
              event: Hn(tN),
              origin: window.location.origin,
              isCheckout: nN
            };
            window.parent.postMessage(NN, "*")
          }
          if (tN.type === KN.FullSnapshot) tn = tN, On = 0;
          else if (tN.type === KN.IncrementalSnapshot) {
            if (tN.data.source === HN.Mutation && tN.data.isAttachIframe) return;
            On++, (FN && On >= FN || uN && tN.timestamp - tn.timestamp > uN) && Gt(!0)
          }
        };
        const Fn = NN => {
            if (NN.removes && NN.removes.length > 0) {
              const nN = NN.adds.length > 0 ? new Set(NN.adds.map((NN => NN.node.id))) : null,
                eN = new Set;
              if (NN.adds.length > 0)
                for (const tN of NN.adds) {
                  const NN = Dt.juN(tN.node.id);
                  NN && "IFRAME" === NN.nodeName && eN.add(NN)
                }
              NN.removes.forEach((NN => {
                let {
                  id: tN
                } = NN;
                if (nN && nN.has(tN)) return;
                const ON = Ln.getIframeElementById(tN);
                ON && eN.has(ON) ? Ln.forgetIframeId(tN) : (null == un || un(tN), Ln.removeIframeById(tN))
              })), null == Kn || Kn(), Ln.cleanupDetachedIframes()
            }
            bt({
              type: KN.IncrementalSnapshot,
              data: tN({
                source: HN.Mutation
              }, NN)
            })
          },
          fn = NN => bt({
            type: KN.IncrementalSnapshot,
            data: tN({
              source: HN.Scroll
            }, NN)
          }),
          rn = NN => bt({
            type: KN.IncrementalSnapshot,
            data: tN({
              source: HN.CanvasMutation
            }, NN)
          }),
          dn = new ot({
            mutationCb: Fn,
            adoptedStyleSheetCb: NN => bt({
              type: KN.IncrementalSnapshot,
              data: tN({
                source: HN.AdoptedStyleSheet
              }, NN)
            }),
            maskAllElementAttributes: iN,
            maskAttributeFn: wN
          }),
          Ln = new tt({
            mirror: Dt,
            mutationCb: Fn,
            stylesheetManager: dn,
            recordCrossOriginIframes: vN,
            wrappedEmit: bt
          });
        for (const tN of QN || []) tN.getMirror && tN.getMirror({
          nodeMirror: Dt,
          crossOriginIframeMirror: Ln.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: Ln.crossOriginIframeStyleMirror
        });
        const Bn = new yt,
          jn = null == CN ? void 0 : CN.configured;
        st = new ct({
          recordCanvas: pN,
          mutationCb: rn,
          win: window,
          blockClass: fN,
          blockSelector: rN,
          mirror: Dt,
          sampling: sN.canvas,
          dataURLOptions: WN,
          resolutionScale: oN,
          canvasMasking: CN
        });
        const Tn = new Ot({
          mutationCb: Fn,
          scrollCb: fn,
          bypassOptions: {
            blockClass: fN,
            blockSelector: rN,
            maskTextClass: BN,
            maskTextSelector: jN,
            inlineStylesheet: TN,
            maskInputOptions: AN,
            dataURLOptions: WN,
            maskTextFn: JN,
            maskInputFn: gN,
            maskAllElementAttributes: iN,
            maskAttributeFn: wN,
            recordCanvas: pN,
            canvasMaskingConfigured: jn,
            inlineImages: UN,
            sampling: sN,
            slimDOMOptions: nn,
            iframeManager: Ln,
            stylesheetManager: dn,
            canvasManager: st,
            keepIframeSrcFn: lN,
            processedNodeManager: Bn,
            attributeFilter: aN
          },
          mirror: Dt
        });
        Gt = function() {
          let nN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (DN) {
            PN(hN);
            try {
              if (bt({
                  type: KN.Meta,
                  data: {
                    href: window.location.href,
                    width: Xe(),
                    height: Re()
                  }
                }, nN), eN) return;
              null == NN || NN.cancel(), NN = void 0, dn.reset(), Tn.init(), Ue.forEach((NN => NN.lock()));
              let tN = null,
                ON = [];
              try {
                tN = function(NN, nN) {
                  const {
                    mirror: eN = new Rn,
                    blockClass: tN = "rr-block",
                    blockSelector: ON = null,
                    maskTextClass: VN = "rr-mask",
                    maskTextSelector: uN = null,
                    inlineStylesheet: KN = !0,
                    inlineImages: HN = !1,
                    recordCanvas: FN = !1,
                    canvasMaskingConfigured: fN,
                    maskAllInputs: rN = !1,
                    maskTextFn: dN,
                    maskInputFn: LN,
                    maskAllElementAttributes: BN = !1,
                    maskAttributeFn: jN,
                    slimDOM: TN = !1,
                    dataURLOptions: hN,
                    preserveWhiteSpace: RN,
                    onSerialize: XN,
                    onIframeLoad: YN,
                    iframeLoadTimeout: gN,
                    onIframeListenerRegistered: JN,
                    onStylesheetLoad: iN,
                    stylesheetLoadTimeout: wN,
                    keepIframeSrcFn: ZN = () => !1,
                    maxDepth: bN,
                    inlineStylesheetBudgetRules: GN
                  } = nN || {}, sN = !0 === rN ? {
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
                  } : !1 === rN ? {
                    password: !0
                  } : rN, cN = ue(TN);
                  PN(GN);
                  try {
                    return Ve(NN, {
                      doc: NN,
                      mirror: eN,
                      blockClass: tN,
                      blockSelector: ON,
                      maskTextClass: VN,
                      maskTextSelector: uN,
                      skipChild: !1,
                      inlineStylesheet: KN,
                      maskInputOptions: sN,
                      maskTextFn: dN,
                      maskInputFn: LN,
                      maskAllElementAttributes: BN,
                      maskAttributeFn: jN,
                      slimDOMOptions: cN,
                      dataURLOptions: hN,
                      inlineImages: HN,
                      recordCanvas: FN,
                      canvasMaskingConfigured: fN,
                      preserveWhiteSpace: RN,
                      onSerialize: XN,
                      onIframeLoad: YN,
                      iframeLoadTimeout: gN,
                      onIframeListenerRegistered: JN,
                      onStylesheetLoad: iN,
                      stylesheetLoadTimeout: wN,
                      keepIframeSrcFn: ZN,
                      newlyAddedElement: !1,
                      maxDepth: bN
                    })
                  } finally {
                    EN()
                  }
                }(document, {
                  mirror: Dt,
                  blockClass: fN,
                  blockSelector: rN,
                  maskTextClass: BN,
                  maskTextSelector: jN,
                  inlineStylesheet: TN,
                  maskAllInputs: AN,
                  inlineStylesheetBudgetRules: hN,
                  maskTextFn: JN,
                  maskInputFn: gN,
                  maskAllElementAttributes: iN,
                  maskAttributeFn: wN,
                  slimDOM: nn,
                  dataURLOptions: WN,
                  recordCanvas: pN,
                  canvasMaskingConfigured: jn,
                  inlineImages: UN,
                  onSerialize(NN) {
                    Ze(NN, Dt) && Ln.addIframe(NN), be(NN, Dt) && dn.trackLinkElement(NN), Ge(NN) && Tn.addShadowRoot(GN.shadowRoot(NN), document)
                  },
                  onIframeLoad(NN, nN) {
                    Ln.attachIframe(NN, nN), Tn.observeAttachShadow(NN)
                  },
                  onIframeListenerRegistered(NN, nN) {
                    Ln.registerLoadListenerDisposer(NN, nN)
                  },
                  onStylesheetLoad(NN, nN) {
                    dn.attachLinkElement(NN, nN)
                  },
                  keepIframeSrcFn: lN
                })
              } finally {
                ON = Nn()
              }
              if (eN) return;
              if (!tN) return console.warn("Failed to snapshot the document");
              if (bt({
                  type: KN.FullSnapshot,
                  data: {
                    node: tN,
                    initialOffset: he(window)
                  }
                }, nN), eN) return;
              if (Ue.forEach((NN => NN.unlock())), st.onFullSnapshot(), ON.length) {
                const nN = function(NN, nN, eN) {
                  let tN = !1,
                    ON = null,
                    VN = 0,
                    uN = null;
                  const KN = () => null !== uN || NN.length > VN,
                    HN = () => {
                      const eN = NN[VN];
                      NN[VN] = null, VN += 1, eN && fe((() => {
                        uN = nN.beginDeferredLinkInlining(eN, Dt.getId(eN))
                      }))
                    },
                    FN = () => {
                      if (!uN) return;
                      const NN = uN;
                      let nN = !0;
                      fe((() => {
                        nN = NN.advance(200)
                      })), nN && (uN = null)
                    },
                    fN = NN => {
                      if (ON = null, tN) return;
                      let nN = 0;
                      do {
                        try {
                          uN || HN(), FN()
                        } catch (NN) {
                          null == uN || uN.discard(), uN = null, en(1)
                        }
                        nN += 1
                      } while (!tN && KN() && (NN ? !NN.didTimeout && NN.timeRemaining() > 5 : 10 > nN));
                      tN || (KN() ? ON = vt(fN) : eN())
                    };
                  return ON = vt(fN), {
                    cancel() {
                      tN = !0, null == uN || uN.discard(), uN = null, null == ON || ON.cancel(), ON = null
                    },
                    flush() {
                      if (tN) return;
                      tN = !0, null == ON || ON.cancel(), ON = null;
                      let nN = 0,
                        fN = 0;
                      for (; KN() && 50 > nN;) {
                        uN || HN();
                        const eN = uN;
                        if (eN)
                          if (Math.floor(eN.remainingRules() / 200) + 1 > 50 - nN) eN.discard(), uN = null, fN += 1;
                          else {
                            try {
                              FN()
                            } catch (NN) {
                              null == uN || uN.discard(), uN = null, fN += 1
                            }
                            nN += 1
                          }
                      }
                      if (KN() || fN > 0) {
                        let nN = fN + (null !== uN ? 1 : 0);
                        for (let eN = VN; NN.length > eN; eN++) null !== NN[eN] && (nN += 1);
                        en(nN), null == uN || uN.discard(), uN = null
                      }
                      eN()
                    }
                  }
                }(ON, dn, (() => {
                  NN === nN && (NN = void 0)
                }));
                NN = nN
              }
              vN && Ln.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && dn.adoptStyleSheets(document.adoptedStyleSheets, Dt.getId(document))
            } finally {
              EN()
            }
          }
        };
        try {
          const nN = [];
          nN.push(He("pagehide", (() => {
            try {
              null == NN || NN.flush()
            } catch (nN) {}
            NN = void 0
          }), window));
          for (const NN of ["visibilitychange", "freeze", "resume"]) nN.push(He(NN, yN, document));
          un = NN => {
            const eN = Vn.get(NN);
            eN && (eN.forEach((NN => {
              fe(NN);
              const eN = nN.indexOf(NN); - 1 !== eN && nN.splice(eN, 1)
            })), Vn.delete(NN))
          }, Kn = () => {
            for (const [nN] of Vn) {
              const eN = Dt.juN(nN);
              if (eN) try {
                eN.contentDocument && eN.contentDocument.defaultView || null == un || un(nN)
              } catch (NN) {
                null == un || un(nN)
              } else null == un || un(nN)
            }
          };
          const VN = NN => {
            var nN;
            return ke(Ae)({
              mutationCb: Fn,
              mousemoveCb: (NN, nN) => bt({
                type: KN.IncrementalSnapshot,
                data: {
                  source: nN,
                  positions: NN
                }
              }),
              mouseInteractionCb: NN => bt({
                type: KN.IncrementalSnapshot,
                data: tN({
                  source: HN.MouseInteraction
                }, NN)
              }),
              scrollCb: fn,
              viewportResizeCb: NN => bt({
                type: KN.IncrementalSnapshot,
                data: tN({
                  source: HN.ViewportResize
                }, NN)
              }),
              inputCb: NN => bt({
                type: KN.IncrementalSnapshot,
                data: tN({
                  source: HN.Input
                }, NN)
              }),
              mediaInteractionCb: NN => bt({
                type: KN.IncrementalSnapshot,
                data: tN({
                  source: HN.MediaInteraction
                }, NN)
              }),
              styleSheetRuleCb: NN => bt({
                type: KN.IncrementalSnapshot,
                data: tN({
                  source: HN.StyleSheetRule
                }, NN)
              }),
              styleDeclarationCb: NN => bt({
                type: KN.IncrementalSnapshot,
                data: tN({
                  source: HN.StyleDeclaration
                }, NN)
              }),
              canvasMutationCb: rn,
              fontCb: NN => bt({
                type: KN.IncrementalSnapshot,
                data: tN({
                  source: HN.Font
                }, NN)
              }),
              selectionCb(NN) {
                bt({
                  type: KN.IncrementalSnapshot,
                  data: tN({
                    source: HN.Selection
                  }, NN)
                })
              },
              customElementCb(NN) {
                bt({
                  type: KN.IncrementalSnapshot,
                  data: tN({
                    source: HN.CustomElement
                  }, NN)
                })
              },
              blockClass: fN,
              ignoreClass: dN,
              ignoreSelector: LN,
              maskTextClass: BN,
              maskTextSelector: jN,
              maskInputOptions: AN,
              inlineStylesheet: TN,
              sampling: sN,
              recordDOM: DN,
              recordCanvas: pN,
              canvasMaskingConfigured: jn,
              inlineImages: UN,
              userTriggeredOnInput: SN,
              collectFonts: kN,
              doc: NN,
              maskInputFn: gN,
              maskTextFn: JN,
              maskAllElementAttributes: iN,
              maskAttributeFn: wN,
              keepIframeSrcFn: lN,
              blockSelector: rN,
              slimDOMOptions: nn,
              dataURLOptions: WN,
              mirror: Dt,
              iframeManager: Ln,
              stylesheetManager: dn,
              shadowDomManager: Tn,
              processedNodeManager: Bn,
              canvasManager: st,
              ignoreCSSAttributes: xN,
              attributeFilter: aN,
              plugins: (null == QN || null === (nN = QN.filter((NN => NN.observer))) || void 0 === nN ? void 0 : nN.map((NN => ({
                name: NN.name,
                observer: NN.observer,
                options: NN.options,
                callback: nN => bt({
                  type: KN.Plugin,
                  data: {
                    plugin: NN.name,
                    payload: nN
                  }
                })
              })))) || []
            }, ZN)
          };
          Ln.addLoadListener((NN => {
            try {
              const eN = Dt.getId(NN),
                tN = VN(NN.contentDocument);
              if ("function" == typeof tN && (nN.push(tN), -1 !== eN)) {
                let NN = Vn.get(eN);
                NN || (NN = new Set, Vn.set(eN, NN)), NN.add(tN)
              }
            } catch (nN) {
              console.warn(nN)
            }
          })), Ln.addPageHideListener((NN => {
            const nN = Dt.getId(NN);
            null == un || un(nN), ae(NN)
          }));
          let uN = -1;
          const FN = NN => bt({
              type: KN.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: NN
              }
            }),
            hN = () => {
              var NN, nN, eN, tN;
              const ON = document,
                VN = null !== (NN = null !== (nN = null !== (eN = null !== (tN = ON.fullscreenElement) && void 0 !== tN ? tN : ON.webkitFullscreenElement) && void 0 !== eN ? eN : ON.mozFullScreenElement) && void 0 !== nN ? nN : ON.msFullscreenElement) && void 0 !== NN ? NN : null,
                KN = VN ? Dt.getId(VN) : -1;
              KN !== uN && (-1 !== uN && FN({
                id: uN,
                enter: !1
              }), uN = KN, -1 !== KN && FN({
                id: KN,
                enter: !0
              }))
            },
            RN = () => {
              if (eN || ON) return;
              if (ON = !0, Gt(), eN) return;
              const NN = VN(document);
              eN ? "function" == typeof NN && re([NN]) : ("function" == typeof NN && nN.push(NN), nN.push(He("fullscreenchange", hN)), nN.push(He("webkitfullscreenchange", hN)), nN.push(He("mozfullscreenchange", hN)), nN.push(He("MSFullscreenChange", hN)), Ct = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? RN() : (nN.push(He("DOMContentLoaded", (() => {
            bt({
              type: KN.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === IN && setTimeout(RN, 0)
          }))), nN.push(He("load", (() => {
            bt({
              type: KN.Load,
              data: {}
            }), "load" === IN && RN()
          }), window))), () => {
            eN = !0;
            try {
              null == NN || NN.flush()
            } catch (nN) {}
            NN = void 0, re(nN), Bn.destroy(), Ln.removeLoadListener(), Ln.destroy(), Vn.clear(), Tn.reset(), Dt.reset(), Ct = !1, Ce = void 0
          }
        } catch (nN) {
          console.warn(nN)
        }
      }
      It.addCustomEvent = (NN, nN) => {
        if (!Ct) throw new Error("please add custom event after start recording");
        bt({
          type: KN.Custom,
          data: {
            tag: NN,
            payload: nN
          }
        })
      }, It.freezePage = () => {
        Ue.forEach((NN => NN.freeze()))
      }, It.takeFullSnapshot = NN => {
        if (!Ct) throw new Error("please take full snapshot after start recording");
        Gt(NN)
      }, It.isRecording = () => Ct, It.mirror = Dt, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var St = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${St.source}`, "i"), new RegExp(St.source, "gi"), "0".repeat(32), "0".repeat(16);
      var kt = Object.create(null);

      function Ut(NN) {
        return Ut = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
          return typeof NN
        } : function(NN) {
          return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
        }, Ut(NN)
      }

      function Qt(NN, nN, eN) {
        return (nN = function(NN) {
          var nN = function(NN) {
            if ("object" != Ut(NN) || !NN) return NN;
            var nN = NN[Symbol.toPrimitive];
            if (void 0 !== nN) {
              var eN = nN.call(NN, "string");
              if ("object" != Ut(eN)) return eN;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(NN)
          }(NN);
          return "symbol" == Ut(nN) ? nN : nN + ""
        }(nN)) in NN ? Object.defineProperty(NN, nN, {
          value: eN,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : NN[nN] = eN, NN
      }
      kt.Node = Object.create(null), kt.ShadowRoot = Object.create(null), kt.MutationObserver = Object.create(null), kt.Element = Object.create(null);
      var lt = class {
          constructor(NN) {
            Qt(this, "fileName", void 0), Qt(this, "functionName", void 0), Qt(this, "lineNumber", void 0), Qt(this, "columnNumber", void 0), this.fileName = NN.fileName || "", this.functionName = NN.functionName || "", this.lineNumber = NN.lineNumber, this.columnNumber = NN.columnNumber
          }
          toString() {
            const NN = this.lineNumber || "",
              nN = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${NN}:${nN})` : `${this.fileName}:${NN}:${nN}`
          }
        },
        xt = /(^|@)\S+:\d+/,
        Pt = /^\s*at .*(\S+:\d+|\(native\))/m,
        Et = /^(eval@)?(\[native code])?$/,
        mt = {
          parse(NN) {
            return NN ? void 0 !== NN.stacktrace || void 0 !== NN["opera#sourceloc"] ? this.parseOpera(NN) : NN.stack && NN.stack.match(Pt) ? this.parseV8OrIE(NN) : NN.stack ? this.parseFFOrSafari(NN) : [] : []
          },
          extractLocation(NN) {
            if (-1 === NN.indexOf(":")) return [NN];
            const nN = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(NN.replace(/[()]/g, ""));
            if (!nN) throw new Error(`Cannot parse given url: ${NN}`);
            return [nN[1], nN[2] || void 0, nN[3] || void 0]
          },
          parseV8OrIE(NN) {
            return NN.stack.split("\n").filter((function(NN) {
              return !!NN.match(Pt)
            }), this).map((function(NN) {
              NN.indexOf("(eval ") > -1 && (NN = NN.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let nN = NN.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const eN = nN.match(/ (\((.+):(\d+):(\d+)\)$)/);
              nN = eN ? nN.replace(eN[0], "") : nN;
              const tN = nN.split(/\s+/).slice(1),
                ON = this.extractLocation(eN ? eN[1] : tN.pop());
              return new lt({
                functionName: tN.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(ON[0]) > -1 ? void 0 : ON[0],
                lineNumber: ON[1],
                columnNumber: ON[2]
              })
            }), this)
          },
          parseFFOrSafari(NN) {
            return NN.stack.split("\n").filter((function(NN) {
              return !NN.match(Et)
            }), this).map((function(NN) {
              if (NN.indexOf(" > eval") > -1 && (NN = NN.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === NN.indexOf("@") && -1 === NN.indexOf(":")) return new lt({
                functionName: NN
              });
              {
                const nN = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  eN = NN.match(nN),
                  tN = eN && eN[1] ? eN[1] : void 0,
                  ON = this.extractLocation(NN.replace(nN, ""));
                return new lt({
                  functionName: tN,
                  fileName: ON[0],
                  lineNumber: ON[1],
                  columnNumber: ON[2]
                })
              }
            }), this)
          },
          parseOpera(NN) {
            return !NN.stacktrace || NN.message.indexOf("\n") > -1 && NN.message.split("\n").length > NN.stacktrace.split("\n").length ? this.parseOpera9(NN) : NN.stack ? this.parseOpera11(NN) : this.parseOpera10(NN)
          },
          parseOpera9(NN) {
            const nN = /Line (\d+).*script (?:in )?(\S+)/i,
              eN = NN.message.split("\n"),
              tN = [];
            for (let ON = 2, VN = eN.length; VN > ON; ON += 2) {
              const NN = nN.exec(eN[ON]);
              NN && tN.push(new lt({
                fileName: NN[2],
                lineNumber: parseFloat(NN[1])
              }))
            }
            return tN
          },
          parseOpera10(NN) {
            const nN = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              eN = NN.stacktrace.split("\n"),
              tN = [];
            for (let ON = 0, VN = eN.length; VN > ON; ON += 2) {
              const NN = nN.exec(eN[ON]);
              NN && tN.push(new lt({
                functionName: NN[3] || void 0,
                fileName: NN[2],
                lineNumber: parseFloat(NN[1])
              }))
            }
            return tN
          },
          parseOpera11(NN) {
            return NN.stack.split("\n").filter((function(NN) {
              return !!NN.match(xt) && !NN.match(/^Error created at/)
            }), this).map((function(NN) {
              const nN = NN.split("@"),
                eN = this.extractLocation(nN.pop());
              return new lt({
                functionName: (nN.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: eN[0],
                lineNumber: eN[1],
                columnNumber: eN[2]
              })
            }), this)
          }
        };

      function Wt(NN) {
        if (!NN || !NN.outerHTML) return "";
        let nN = "";
        for (; NN.parentElement;) {
          let eN = NN.localName;
          if (!eN) break;
          eN = eN.toLowerCase();
          const tN = NN.parentElement,
            ON = [];
          if (tN.children && tN.children.length > 0)
            for (let NN = 0; tN.children.length > NN; NN++) {
              const nN = tN.children[NN];
              nN.localName && nN.localName.toLowerCase && nN.localName.toLowerCase() === eN && ON.push(nN)
            }
          ON.length > 1 && (eN += `:eq(${ON.indexOf(NN)})`), nN = eN + (nN ? ">" + nN : ""), NN = tN
        }
        return nN
      }

      function zt(NN) {
        return Array.isArray(NN)
      }

      function qt(NN) {
        return "object" == typeof NN && null !== NN && !zt(NN)
      }

      function At(NN, nN) {
        if (0 === nN) return !0;
        const eN = Object.keys(NN);
        for (const tN of eN)
          if (qt(NN[tN]) && At(NN[tN], nN - 1)) return !0;
        return !1
      }

      function NO(NN, nN) {
        const eN = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(eN, nN);
        const tN = [],
          ON = [];
        return JSON.stringify(NN, (function(NN, nN) {
          if (tN.length > 0) {
            const eN = tN.indexOf(this);
            ~eN ? tN.splice(eN + 1) : tN.push(this), ~eN ? ON.splice(eN, 1 / 0, NN) : ON.push(NN), ~tN.indexOf(nN) && (nN = tN[0] === nN ? "[Circular ~]" : "[Circular ~." + ON.slice(0, tN.indexOf(nN)).join(".") + "]")
          } else tN.push(nN);
          if (null === nN) return nN;
          if (void 0 === nN) return "undefined";
          if (qt(VN = nN) && Object.keys(VN).length > eN.numOfKeysLimit || "function" == typeof VN || qt(VN) && At(VN, eN.depthOfLimit)) return function(NN) {
            let nN = NN.toString();
            return eN.stringLengthLimit && nN.length > eN.stringLengthLimit && (nN = `${nN.slice(0,eN.stringLengthLimit)}...`), nN
          }(nN);
          var VN;
          if ("bigint" == typeof nN) return nN.toString() + "n";
          if (nN instanceof Event) {
            const NN = {};
            for (const eN in nN) {
              const tN = nN[eN];
              NN[eN] = zt(tN) ? Wt(tN.length ? tN[0] : null) : tN
            }
            return NN
          }
          return nN instanceof Node ? nN instanceof HTMLElement ? nN ? nN.outerHTML : "" : nN.nodeName : nN instanceof Error ? nN.stack ? nN.stack + "\nEnd of stack for Error object" : nN.name + ": " + nN.message : nN
        }))
      }
      var nO = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function eO(NN, nN, eN) {
        const tN = eN ? Object.assign({}, nO, eN) : nO,
          ON = tN.logger;
        if (!ON) return () => {};
        let VN;
        VN = "string" == typeof ON ? nN[ON] : ON;
        let uN = 0,
          KN = !1,
          HN = !0;
        const FN = [];
        if (tN.level.includes("error")) {
          const eN = nN => {
            const eN = nN.message;
            NN({
              level: "error",
              trace: mt.parse(nN.error).map((NN => NN.toString())),
              payload: [NO(eN, tN.stringifyOptions)]
            })
          };
          nN.addEventListener("error", eN), FN.push((() => {
            nN.removeEventListener("error", eN)
          }));
          const ON = nN => {
            let eN, ON;
            nN.reason instanceof Error ? (eN = nN.reason, ON = [NO(`Uncaught (in promise) ${eN.name}: ${eN.message}`, tN.stringifyOptions)]) : (eN = new Error, ON = [NO("Uncaught (in promise)", tN.stringifyOptions), NO(nN.reason, tN.stringifyOptions)]), NN({
              level: "error",
              trace: mt.parse(eN).map((NN => NN.toString())),
              payload: ON
            })
          };
          nN.addEventListener("unhandledrejection", ON), FN.push((() => {
            nN.removeEventListener("unhandledrejection", ON)
          }))
        }
        for (const rN of tN.level) FN.push(fN(VN, rN));
        return () => {
          HN = !1, FN.forEach((NN => NN()))
        };

        function fN(nN, eN) {
          return nN[eN] ? function(ON, VN) {
            try {
              if (!(VN in ON)) return () => {};
              const FN = ON[VN],
                fN = {
                  next: FN
                },
                rN = (ON => function() {
                  for (var VN = arguments.length, FN = new Array(VN), fN = 0; fN < VN; fN++) FN[fN] = arguments[fN];
                  if (ON.apply(nN, FN), HN && !("assert" === eN && FN[0] || KN)) {
                    KN = !0;
                    try {
                      const nN = mt.parse(new Error).map((NN => NN.toString())).splice(1),
                        ON = ("assert" === eN ? FN.slice(1) : FN).map((NN => NO(NN, tN.stringifyOptions)));
                      uN++, tN.lengthThreshold > uN ? NN({
                        level: eN,
                        trace: nN,
                        payload: ON
                      }) : uN === tN.lengthThreshold && NN({
                        level: "warn",
                        trace: [],
                        payload: [NO("The number of log records reached the threshold.")]
                      })
                    } catch (NN) {
                      ON.apply(nN, ["rrweb logger error:", NN, ...FN])
                    } finally {
                      KN = !1
                    }
                  }
                })((function() {
                  for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
                  return fN.next.apply(this, nN)
                }));
              return "function" == typeof rN && (rN.prototype = rN.prototype || {}, Object.defineProperties(rN, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: FN
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: fN
                }
              })), ON[VN] = rN, () => {
                if (ON[VN] === rN) return void(ON[VN] = fN.next);
                const NN = NN => {
                  var nN;
                  return "function" == typeof NN ? null !== (nN = NN.__rrweb_layer__) && void 0 !== nN ? nN : NN.__posthog_layer__ : void 0
                };
                let nN = ON[VN],
                  eN = NN(nN);
                for (; eN;) {
                  if (eN.next === rN) return void(eN.next = fN.next);
                  nN = eN.next, eN = NN(nN)
                }
              }
            } catch (NN) {
              return () => {}
            }
          }(nN, eN) : () => {}
        }
      }
      const tO = "u" > typeof window ? window : void 0,
        OO = "u" > typeof globalThis ? globalThis : tO,
        VO = null == OO ? void 0 : OO.document,
        uO = null == OO ? void 0 : OO.location;
      null != OO && OO.XMLHttpRequest && new OO.XMLHttpRequest;
      const KO = "undefined" != typeof globalThis ? globalThis : tO;
      KO && "undefined" == typeof self && (KO.self = KO), KO && "undefined" == typeof File && (KO.File = function() {});
      const HO = null != tO ? tO : {},
        FO = Object.prototype,
        fO = FO.hasOwnProperty,
        rO = FO.toString,
        dO = Array.isArray || function(NN) {
          return "[object Array]" === rO.call(NN)
        },
        LO = NN => "function" == typeof NN,
        BO = NN => NN === Object(NN) && !dO(NN),
        jO = NN => void 0 === NN,
        TO = NN => "[object String]" == rO.call(NN),
        hO = NN => null === NN,
        RO = NN => jO(NN) || hO(NN),
        XO = NN => "[object Number]" == rO.call(NN) && NN == NN,
        YO = NN => "[object Boolean]" === rO.call(NN),
        gO = NN => NN instanceof FormData;

      function JO(NN, nN, eN, tN, ON) {
        return nN > eN && (tN.warn("min cannot be greater than max."), nN = eN), XO(NN) ? NN > eN ? (tN.warn(" cannot be  greater than max: " + eN + ". Using max value instead."), eN) : nN > NN ? (tN.warn(" cannot be less than min: " + nN + ". Using min value instead."), nN) : NN : (tN.warn(" must be a number. using max or fallback. max: " + eN + ", fallback: " + ON), JO(null != ON ? ON : eN, nN, eN, tN))
      }
      var iO = class {
        constructor(NN) {
          this.C = {}, this.I = NN.I, this.R = JO(NN.bucketSize, 0, 100, NN.A), this.$ = JO(NN.refillRate, 0, this.R, NN.A), this.O = JO(NN.refillInterval, 0, 864e5, NN.A)
        }
        F(NN, nN) {
          const eN = Math.floor((nN - NN.lastAccess) / this.O);
          eN > 0 && (NN.tokens = Math.min(NN.tokens + eN * this.$, this.R), NN.lastAccess = NN.lastAccess + eN * this.O)
        }
        consumeRateLimit(NN) {
          var nN;
          const eN = Date.now(),
            tN = String(NN);
          let ON = this.C[tN];
          return ON ? this.F(ON, eN) : (ON = {
            tokens: this.R,
            lastAccess: eN
          }, this.C[tN] = ON), 0 === ON.tokens || (ON.tokens--, 0 === ON.tokens && (null === (nN = this.I) || void 0 === nN || nN.call(this, NN)), 0 === ON.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function wO(NN) {
        return NN ? NN.split("#")[0] : NN
      }
      const ZO = "NativeGzipValidationError";
      let bO;
      const GO = NN => {
          throw function(NN, nN) {
            const eN = new Error(nN);
            try {
              Object.defineProperty(eN, "name", {
                value: NN,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (NN) {}
            return eN
          }(ZO, `Native gzip produced invalid output: ${NN}`)
        },
        sO = (cO = VN((function*(NN, nN) {
          18 > NN.size && GO("too-short");
          const eN = new Uint8Array(yield NN.slice(0, 10).arrayBuffer());
          var tN;
          (2 > (tN = eN).length || 31 !== tN[0] || 139 !== tN[1] || 8 !== eN[2]) && GO("invalid-header");
          const ON = new DataView(yield NN.slice(NN.size - 8).arrayBuffer());
          ON.getUint32(0, !0) !== (NN => {
            const nN = (() => {
              if (bO) return bO;
              bO = [];
              for (let NN = 0; 256 > NN; NN++) {
                let nN = NN;
                for (let NN = 0; 8 > NN; NN++) nN = 1 & nN ? 3988292384 ^ nN >>> 1 : nN >>> 1;
                bO[NN] = nN >>> 0
              }
              return bO
            })();
            let eN = 4294967295;
            for (let tN = 0; NN.length > tN; tN++) eN = nN[255 & (eN ^ NN[tN])] ^ eN >>> 8;
            return (4294967295 ^ eN) >>> 0
          })(nN) && GO("invalid-crc");
          const VN = nN.length >>> 0;
          ON.getUint32(4, !0) !== VN && GO("invalid-size")
        })), function(NN, nN) {
          return cO.apply(this, arguments)
        });
      var cO;

      function oO() {
        return oO = VN((function*(NN) {
          let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            eN = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const nN = (new TextEncoder).encode(NN),
              eN = new globalThis.CompressionStream("gzip"),
              ON = eN.writable.getWriter(),
              uN = ON.write(nN).then((() => ON.close())).catch((tN = VN((function*(NN) {
                try {
                  yield ON.abort(NN)
                } catch (NN) {}
                throw NN
              })), function(NN) {
                return tN.apply(this, arguments)
              })),
              KN = new Response(eN.readable).blob(),
              [HN] = yield Promise.all([KN, uN]);
            return yield sO(HN, nN), HN
          } catch (NN) {
            if (null == eN ? void 0 : eN.rethrow) throw NN;
            return nN && console.error("Failed to gzip compress data", NN), null
          }
          var tN
        })), oO.apply(this, arguments)
      }
      const yO = "0.9.4",
        CO = {
          DEBUG: !1,
          LIB_VERSION: yO,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: yO
        },
        MO = function(NN) {
          let {
            debugEnabled: nN
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const eN = {
            N(eN) {
              let tN;
              try {
                tN = typeof window > "u" ? void 0 : window
              } catch (NN) {
                return
              }
              for (var ON = arguments.length, VN = new Array(ON > 1 ? ON - 1 : 0), uN = 1; uN < ON; uN++) VN[uN - 1] = arguments[uN];
              tN && (CO.DEBUG || tN.POSTHOG_DEBUG || nN) && !jO(tN.console) && tN.console && ("__rrweb_original__" in tN.console[eN] ? tN.console[eN].__rrweb_original__ : tN.console[eN])(NN, ...VN)
            },
            debug() {
              for (var NN = arguments.length, nN = new Array(NN), tN = 0; tN < NN; tN++) nN[tN] = arguments[tN];
              eN.N("debug", ...nN)
            },
            info() {
              for (var NN = arguments.length, nN = new Array(NN), tN = 0; tN < NN; tN++) nN[tN] = arguments[tN];
              eN.N("log", ...nN)
            },
            warn() {
              for (var NN = arguments.length, nN = new Array(NN), tN = 0; tN < NN; tN++) nN[tN] = arguments[tN];
              eN.N("warn", ...nN)
            },
            error() {
              for (var NN = arguments.length, nN = new Array(NN), tN = 0; tN < NN; tN++) nN[tN] = arguments[tN];
              eN.N("error", ...nN)
            },
            critical() {
              for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
              console.error(NN, ...eN)
            },
            uninitializedWarning(NN) {
              eN.error(`You must initialize PostHog before calling ${NN}`)
            },
            createLogger: (nN, eN) => MO(`${NN} ${nN}`, eN)
          };
          return eN
        },
        DO = MO("[PostHog.js]"),
        pO = DO.createLogger;

      function vO(NN, nN) {
        if (!RO(NN))
          if (dO(NN)) NN.forEach(nN);
          else if (gO(NN)) NN.forEach(((NN, eN) => nN(NN, eN)));
        else
          for (const eN in NN) fO.call(NN, eN) && nN(NN[eN], eN)
      }

      function IO(NN, nN, eN, tN) {
        const {
          capture: ON = !1,
          passive: VN = !0
        } = null != tN ? tN : {};
        null == NN || NN.addEventListener(nN, eN, {
          capture: ON,
          passive: VN
        })
      }
      const SO = ["localhost", "127.0.0.1"],
        kO = NN => {
          const nN = null == VO ? void 0 : VO.createElement("a");
          return jO(nN) ? null : (nN.href = NN, nN)
        },
        UO = () => {},
        QO = NN => {
          var nN;
          if (LO(NN)) return null !== (nN = NN.__posthog_layer__) && void 0 !== nN ? nN : NN.__rrweb_layer__
        };

      function lO(NN, nN, eN) {
        try {
          if (!(nN in NN)) return UO;
          const tN = {
              next: NN[nN]
            },
            ON = eN((function() {
              for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
              return tN.next.apply(this, nN)
            }));
          return LO(ON) && (ON.prototype = ON.prototype || {}, Object.defineProperties(ON, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: tN
            }
          })), NN[nN] = ON, () => {
            if (NN[nN] === ON) return void(NN[nN] = tN.next);
            let eN = NN[nN],
              VN = QO(eN);
            for (; VN;) {
              if (VN.next === ON) return void(VN.next = tN.next);
              eN = VN.next, VN = QO(eN)
            }
          }
        } catch (NN) {
          return UO
        }
      }

      function xO(NN, nN) {
        var eN;
        const tN = function(NN) {
            try {
              return "string" == typeof NN ? new URL(NN).hostname : "url" in NN ? new URL(NN.url).hostname : NN.hostname
            } catch (NN) {
              return null
            }
          }(NN),
          ON = {
            hostname: tN,
            isHostDenied: !1
          };
        if (!(null === (eN = nN.payloadHostDenyList) || void 0 === eN ? void 0 : eN.length) || !(null == tN ? void 0 : tN.trim().length)) return ON;
        for (const VN of nN.payloadHostDenyList)
          if (tN.endsWith(VN)) return {
            hostname: tN,
            isHostDenied: !0
          };
        return ON
      }

      function aO(NN) {
        var nN;
        const eN = null == tO || null === (nN = tO.location) || void 0 === nN ? void 0 : nN.href;
        return jO(eN) ? void 0 : function(NN, nN) {
          var eN;
          const tN = null == NN || null === (eN = NN.config) || void 0 === eN ? void 0 : eN.get_current_url;
          if (!LO(tN)) return nN;
          try {
            const NN = tN(nN);
            return TO(NN) && NN ? NN : nN
          } catch (NN) {
            return DO.error("Error in get_current_url, falling back to window.location.href", NN), nN
          }
        }(NN, eN)
      }
      const PO = "$stored_person_properties",
        EO = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        mO = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        WO = [16, 15, 14, 13],
        zO = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        qO = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        AO = /[0-9A-Za-z_]/;

      function NV(NN) {
        let nN = 0,
          eN = !1;
        for (let tN = NN.length - 1; tN >= 0; tN--) {
          let ON = NN.charCodeAt(tN) - 48;
          eN && (ON *= 2, ON > 9 && (ON -= 9)), nN += ON, eN = !eN
        }
        return nN % 10 == 0
      }
      const nV = 1e6;

      function eV(NN) {
        var nN;
        return Math.min(nV, null !== (nN = NN.payloadSizeLimitBytes) && void 0 !== nN ? nN : nV)
      }
      const tV = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: NN => NN,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: nV,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        OV = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        VV = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        uV = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        KV = NN => {
          RO(NN) || vO(Object.keys(NN), (nN => {
            (NN => {
              const nN = NN.toLowerCase();
              return OV.includes(nN) || uV.some((NN => nN.includes(NN)))
            })(nN) && (NN[nN] = "redacted")
          }))
        },
        HV = ["/s/", "/e/", "/i/"];

      function FV(NN, nN, eN, tN) {
        if (RO(NN)) return NN;
        let ON = (null == nN ? void 0 : nN["content-length"]) || function(NN) {
          return new Blob([NN]).size
        }(NN);
        return TO(ON) && (ON = parseInt(ON)), ON > eN ? `[SessionRecording] ${tN} body too large to record (${ON} bytes)` : NN
      }

      function fV(NN, nN) {
        if (RO(NN)) return NN;
        let eN = NN;
        return function(NN) {
          let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (RO(NN)) return !1;
          if (TO(NN)) {
            if (NN = NN.trim(), nN ? EO.test((NN || "").replace(/[- ]/g, "")) : function(NN) {
                let nN;
                for (mO.lastIndex = 0; nN = mO.exec(NN);) {
                  const NN = nN[2];
                  if (!NN) continue;
                  const eN = NN.replace(/[- ]/g, "");
                  for (let nN = 0; eN.length > nN; nN++)
                    for (const NN of WO) {
                      const tN = nN + NN;
                      if (eN.length >= tN) {
                        const NN = eN.slice(nN, tN);
                        if (EO.test(NN) && NV(NN)) return !0
                      }
                    }
                }
                return !1
              }(NN)) return !1;
            if (nN ? zO.test(NN) : function(NN) {
                let nN;
                for (qO.lastIndex = 0; nN = qO.exec(NN);) {
                  const NN = nN[1],
                    eN = nN[3];
                  if (!(NN && eN && AO.test(NN) && AO.test(eN))) return !0
                }
                return !1
              }(NN)) return !1
          }
          return !0
        }(eN, !1) || (eN = "[SessionRecording] " + nN + " body redacted"), vO(VV, (NN => {
          (null == eN ? void 0 : eN.length) && -1 !== (null == eN ? void 0 : eN.indexOf(NN)) && (eN = "[SessionRecording] " + nN + " body redacted as might contain: " + NN)
        })), eN
      }
      const rV = new WeakSet,
        dV = pO("[Recorder]"),
        LV = NN => "navigation" === NN.entryType,
        BV = NN => "resource" === NN.entryType,
        jV = () => {};

      function TV(NN, nN) {
        var eN;
        return LV(nN) && "complete" === (null === (eN = NN.document) || void 0 === eN ? void 0 : eN.readyState) && nN.loadEventEnd > 0
      }

      function hV(NN, nN) {
        return nN.recordInitialRequests ? NN.performance.getEntries().filter((eN => TV(NN, eN) || BV(eN) && nN.initiatorTypes.includes(eN.initiatorType))) : nN.performanceEntryTypeToObserve.includes("navigation") ? function(NN) {
          var nN;
          return "complete" !== (null === (nN = NN.document) || void 0 === nN ? void 0 : nN.readyState) ? [] : NN.performance.getEntriesByType("navigation").filter((nN => TV(NN, nN)))
        }(NN) : []
      }

      function RV(NN, nN) {
        return !!nN && (YO(nN) || nN[NN])
      }

      function XV(NN) {
        if ("undefined" == typeof Request) return !1;
        if (NN instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(NN)
        } catch (NN) {
          return !1
        }
      }
      const YV = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function gV(NN) {
        let {
          type: nN,
          recordBody: eN,
          headers: tN,
          url: ON
        } = NN;

        function VN(NN) {
          const nN = Object.keys(tN).find((NN => "content-type" === NN.toLowerCase())),
            eN = nN && tN[nN];
          return NN.some((NN => null == eN ? void 0 : eN.toLowerCase().includes(NN)))
        }
        if (!eN) return !1;
        if (function NN(nN) {
            try {
              return "string" == typeof nN ? nN.startsWith("blob:") : nN instanceof URL ? "blob:" === nN.protocol : !!XV(nN) && NN(nN.url)
            } catch (NN) {
              return !1
            }
          }(ON)) return !1;
        if (VN(YV)) return !1;
        if (YO(eN)) return !0;
        if (dO(eN)) return VN(eN);
        const uN = eN[nN];
        return YO(uN) ? uN : VN(uN)
      }

      function JV(NN, nN, eN, tN, ON) {
        return iV.apply(this, arguments)
      }

      function iV() {
        return iV = VN((function*(NN, nN, eN, tN, ON) {
          let VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (VN > 10) return dV.warn("Failed to get performance entry for request", {
            url: eN,
            initiatorType: nN
          }), null;
          const uN = function(NN, nN) {
            for (let eN = NN.length - 1; eN >= 0; eN -= 1)
              if (nN(NN[eN])) return NN[eN]
          }(NN.performance.getEntriesByName(eN), (NN => BV(NN) && NN.initiatorType === nN && (jO(tN) || NN.startTime >= tN) && (jO(ON) || ON >= NN.startTime)));
          return uN || (yield new Promise((NN => setTimeout(NN, 50 * VN))), JV(NN, nN, eN, tN, ON, VN + 1))
        })), iV.apply(this, arguments)
      }

      function wV(NN) {
        let {
          body: nN,
          options: eN,
          url: tN
        } = NN;
        if (RO(nN)) return null;
        const {
          hostname: ON,
          isHostDenied: VN
        } = xO(tN, eN);
        if (VN) return ON + " is in deny list";
        if (TO(nN)) return nN;
        if ((NN => "u" > typeof Document && NN instanceof Document)(nN)) return nN.textContent;
        if (gO(nN)) return function(NN) {
          let nN, eN, tN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const ON = [];
          return vO(NN, (function(NN, tN) {
            jO(NN) || jO(tN) || "undefined" === tN || (nN = encodeURIComponent((NN => NN instanceof File)(NN) ? NN.name : NN.toString()), eN = encodeURIComponent(tN), ON[ON.length] = eN + "=" + nN)
          })), ON.join(tN)
        }(nN);
        if (BO(nN)) try {
          return JSON.stringify(nN)
        } catch (nN) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(nN)
      }

      function ZV(NN, nN) {
        let {
          entry: eN,
          method: ON,
          status: VN,
          networkRequest: uN,
          isInitial: KN,
          start: HN,
          end: FN,
          url: fN,
          initiatorType: rN
        } = nN;
        HN = eN ? eN.startTime : HN, FN = eN ? eN.responseEnd : FN;
        const dN = Math.floor(Date.now() - NN.performance.now()),
          LN = Math.floor(dN + (HN || 0)),
          BN = [tN(tN({}, eN ? JSON.parse(JSON.stringify(eN.toJSON())) : {
            name: fN
          }), {}, {
            startTime: jO(HN) ? void 0 : Math.round(HN),
            endTime: jO(FN) ? void 0 : Math.round(FN),
            timeOrigin: dN,
            timestamp: LN,
            method: ON,
            initiatorType: rN || (eN ? eN.initiatorType : void 0),
            status: VN,
            requestHeaders: uN.requestHeaders,
            requestBody: uN.requestBody,
            responseHeaders: uN.responseHeaders,
            responseBody: uN.responseBody,
            isInitial: KN
          })];
        if ((NN => !hO(NN) && ("navigation" === NN.entryType || "resource" === NN.entryType))(eN))
          for (const tN of eN.serverTiming || []) BN.push({
            timeOrigin: dN,
            timestamp: LN,
            startTime: Math.round(eN.startTime),
            name: tN.name,
            duration: tN.duration,
            entryType: "serverTiming"
          });
        return BN
      }
      const bV = ["video/", "audio/"];

      function GV(NN) {
        return BO(NN) && LO(NN.getReader) && LO(NN.tee)
      }
      const sV = "[SessionReplay] Timeout while trying to read body",
        cV = "[SessionReplay] Failed to read body";

      function oV(NN) {
        return `${cV}: ${NN}`
      }

      function yV(NN) {
        return `[SessionReplay] Body too large to record (> ${NN} bytes)`
      }

      function CV(NN, nN) {
        if (!nN.streamNetworkBody) return function(NN) {
          return new Promise((nN => {
            const eN = setTimeout((() => nN(sV)), 500);
            try {
              NN.clone().text().then((NN => nN(NN)), (NN => nN(oV(NN)))).finally((() => clearTimeout(eN)))
            } catch (NN) {
              clearTimeout(eN), nN(cV)
            }
          }))
        }(NN);
        const eN = eV(nN);
        return function(NN, nN) {
          try {
            var eN, tN;
            const ON = null === (eN = NN.headers) || void 0 === eN || null === (tN = eN.get) || void 0 === tN ? void 0 : tN.call(eN, "content-length");
            if (!ON) return !1;
            const VN = parseInt(ON, 10);
            return Number.isFinite(VN) && VN > nN
          } catch (NN) {
            return !1
          }
        }(NN, eN) ? Promise.resolve(yV(eN)) : function(NN, nN) {
          return new Promise((eN => {
            let tN, ON = !1;

            function VN() {
              try {
                null == tN || tN.cancel().catch((() => {}))
              } catch (NN) {}
            }

            function uN(NN) {
              ON || (ON = !0, clearTimeout(KN), VN(), eN(NN))
            }
            const KN = setTimeout((() => uN(sV)), 500);
            let HN;
            try {
              HN = NN.clone()
            } catch (NN) {
              return void uN(cV)
            }
            const FN = HN.body;
            if (!GV(FN) || "undefined" == typeof TextDecoder) {
              try {
                HN.text().then((NN => uN(NN)), (NN => uN(oV(NN))))
              } catch (NN) {
                uN(cV)
              }
              return
            }
            try {
              tN = FN.getReader()
            } catch (NN) {
              return void uN(cV)
            }
            const fN = [];
            let rN = 0;
            ! function NN() {
              tN.read().then((eN => {
                let {
                  done: tN,
                  value: KN
                } = eN;
                if (ON) VN();
                else if (tN) uN((new TextDecoder).decode(function(NN, nN) {
                  const eN = new Uint8Array(nN);
                  let tN = 0;
                  for (const ON of NN) eN.set(ON, tN), tN += ON.byteLength;
                  return eN
                }(fN, rN)));
                else {
                  if (KN) {
                    if (rN + KN.byteLength > nN) return void uN(yV(nN));
                    rN += KN.byteLength, fN.push(KN)
                  }
                  NN()
                }
              }), (NN => uN(oV(NN))))
            }()
          }))
        }(NN, eN)
      }

      function MV(NN) {
        return DV.apply(this, arguments)
      }

      function DV() {
        return (DV = VN((function*(NN) {
          let {
            r: nN,
            options: eN,
            url: tN
          } = NN;
          const {
            hostname: ON,
            isHostDenied: VN
          } = xO(tN, eN);
          return VN ? Promise.resolve(ON + " is in deny list") : CV(nN, eN)
        }))).apply(this, arguments)
      }

      function pV(NN) {
        return vV.apply(this, arguments)
      }

      function vV() {
        return (vV = VN((function*(NN) {
          let {
            r: nN,
            options: eN,
            url: tN
          } = NN;
          const ON = function(NN) {
            let {
              r: nN,
              options: eN,
              url: tN
            } = NN;
            var ON;
            if ("chunked" === nN.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const VN = null === (ON = nN.headers.get("Content-Type")) || void 0 === ON ? void 0 : ON.toLowerCase(),
              uN = bV.some((NN => null == VN ? void 0 : VN.startsWith(NN)));
            if (VN && uN) return `Content-Type ${VN} is not supported`;
            const {
              hostname: KN,
              isHostDenied: HN
            } = xO(tN, eN);
            return HN ? KN + " is in deny list" : null
          }({
            r: nN,
            options: eN,
            url: tN
          });
          return hO(ON) ? CV(nN, eN) : Promise.resolve(ON)
        }))).apply(this, arguments)
      }
      let IV = null;

      function SV(NN, nN, eN) {
        if (!("performance" in nN)) return () => {};
        if (IV) return dV.warn("Network observer already initialised, doing nothing"), () => {};
        const ON = eN ? Object.assign({}, tV, eN) : tV;
        let uN = !0,
          KN = !1;
        const HN = nN => {
            if (!uN) return;
            const eN = [];
            let VN = !1;
            nN.requests.forEach((NN => {
              const nN = "serverTiming" === NN.entryType;
              if (nN && VN) return;
              let tN;
              try {
                tN = ON.maskRequestFn(NN)
              } catch (NN) {
                return KN || (KN = !0, dV.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(nN || (VN = !0))
              }
              nN || (VN = !tN || (NN => !!NN && rV.has(NN))(tN)), tN && eN.push(tN)
            })), eN.length > 0 && NN(tN(tN({}, nN), {}, {
              requests: eN
            }))
          },
          FN = function(NN, nN, eN) {
            try {
              NN({
                requests: hV(nN, eN).flatMap((NN => ZV(nN, {
                  entry: NN,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (NN) {
              dV.error("Failed to capture initial performance entries for network capture", NN)
            }
            const tN = nN.PerformanceObserver,
              ON = null == tN ? void 0 : tN.supportedEntryTypes;
            if (!tN || !dO(ON)) return;
            const VN = ON.filter((NN => eN.performanceEntryTypeToObserve.includes(NN)));
            if (!VN.length) return;
            const uN = new tN((tN => {
              NN({
                requests: tN.getEntries().filter((NN => LV(NN) || BV(NN) && eN.initiatorTypes.includes(NN.initiatorType) && (NN => !eN.recordBody && !eN.recordHeaders || "xmlhttprequest" !== NN.initiatorType && "fetch" !== NN.initiatorType)(NN))).flatMap((NN => ZV(nN, {
                  entry: NN,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return uN.observe({
              entryTypes: VN
            }), () => {
              uN.disconnect()
            }
          }(HN, nN, ON),
          fN = ON.recordHeaders || ON.recordBody;
        if (!FN && !fN) return uN = !1, jV;
        let rN = () => {},
          dN = () => {};
        return fN && (rN = function(NN, nN, eN) {
          if (!eN.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const tN = RV("request", eN.recordHeaders),
            ON = RV("response", eN.recordHeaders),
            VN = lO(nN.XMLHttpRequest.prototype, "open", (VN => function(uN, KN) {
              let HN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                FN = arguments.length > 3 ? arguments[3] : void 0,
                fN = arguments.length > 4 ? arguments[4] : void 0;
              const rN = this;
              try {
                const VN = new Request(KN),
                  HN = {};
                let FN, fN;
                const dN = {},
                  LN = rN.setRequestHeader.bind(rN);
                rN.setRequestHeader = (NN, nN) => (dN[NN] = nN, LN(NN, nN)), tN && (HN.requestHeaders = dN);
                const BN = rN.send.bind(rN);
                rN.send = NN => (gV({
                  type: "request",
                  headers: dN,
                  url: KN,
                  recordBody: eN.recordBody
                }) && (HN.requestBody = wV({
                  body: NN,
                  options: eN,
                  url: KN
                })), FN = nN.performance.now(), BN(NN));
                const jN = () => {
                    rN.removeEventListener("readystatechange", TN), rN.removeEventListener("error", jN), rN.removeEventListener("abort", jN), rN.removeEventListener("timeout", jN)
                  },
                  TN = () => {
                    if (rN.readyState !== rN.DONE) return;
                    jN(), fN = nN.performance.now();
                    const tN = {};
                    rN.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((NN => {
                      const nN = NN.split(": "),
                        eN = nN.shift(),
                        ON = nN.join(": ");
                      eN && (tN[eN] = ON)
                    })), ON && (HN.responseHeaders = tN), gV({
                      type: "response",
                      headers: tN,
                      url: KN,
                      recordBody: eN.recordBody
                    }) && (HN.responseBody = wV({
                      body: rN.response,
                      options: eN,
                      url: KN
                    })), JV(nN, "xmlhttprequest", VN.url, FN, fN).then((eN => {
                      NN({
                        requests: ZV(nN, {
                          entry: eN,
                          method: uN,
                          status: null == rN ? void 0 : rN.status,
                          networkRequest: HN,
                          start: FN,
                          end: fN,
                          url: KN.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                rN.addEventListener("readystatechange", TN), rN.addEventListener("error", jN), rN.addEventListener("abort", jN), rN.addEventListener("timeout", jN)
              } catch (NN) {
                dV.error("Failed to instrument XHR for network capture", NN)
              }
              VN.call(rN, uN, KN.toString(), HN, FN, fN)
            }));
          return () => {
            VN()
          }
        }(HN, nN, ON), dN = !0 === ON.captureFetchSynchronously ? function(NN, nN, eN) {
          if (!eN.initiatorTypes.includes("fetch")) return () => {};
          const tN = RV("request", eN.recordHeaders),
            ON = RV("response", eN.recordHeaders),
            uN = lO(nN, "fetch", (uN => function(KN, HN) {
              let FN;
              try {
                FN = new Request(KN, HN)
              } catch (NN) {
                dV.error("Failed to instrument fetch for network capture", NN);
                try {
                  return Promise.resolve(uN(KN, HN))
                } catch (NN) {
                  return new Promise(((eN, tN) => tN(NN)))
                }
              }
              const fN = {};
              let rN, dN;
              const LN = VN((function*() {
                  try {
                    const NN = {};
                    FN.headers.forEach(((nN, eN) => {
                      NN[eN] = nN
                    })), tN && (fN.requestHeaders = NN), !GV(null == HN ? void 0 : HN.body) && gV({
                      type: "request",
                      headers: NN,
                      url: KN,
                      recordBody: eN.recordBody
                    }) && (fN.requestBody = yield MV({
                      r: FN,
                      options: eN,
                      url: KN
                    }))
                  } catch (NN) {
                    dV.error("Failed to record fetch request for network capture", NN)
                  }
                }))(),
                BN = (jN = VN((function*(NN) {
                  try {
                    const nN = {};
                    NN.headers.forEach(((NN, eN) => {
                      nN[eN] = NN
                    })), ON && (fN.responseHeaders = nN), gV({
                      type: "response",
                      headers: nN,
                      url: KN,
                      recordBody: eN.recordBody
                    }) && (fN.responseBody = yield pV({
                      r: NN,
                      options: eN,
                      url: KN
                    }))
                  } catch (NN) {
                    dV.error("Failed to record fetch response for network capture", NN)
                  }
                })), function(NN) {
                  return jN.apply(this, arguments)
                });
              var jN;
              try {
                rN = nN.performance.now()
              } catch (NN) {}
              let TN;
              try {
                TN = XV(KN) ? uN(FN) : uN(KN, HN)
              } catch (NN) {
                TN = new Promise(((eN, tN) => tN(NN)))
              }
              const hN = Promise.resolve(TN).then((NN => {
                try {
                  dN = nN.performance.now()
                } catch (NN) {}
                return {
                  status: "fulfilled",
                  response: NN
                }
              }), (NN => ({
                status: "rejected",
                error: NN
              })));
              return VN((function*() {
                let eN;
                try {
                  yield LN;
                  const NN = yield hN;
                  if ("rejected" === NN.status) throw NN.error;
                  return eN = NN.response, yield BN(eN), eN
                } finally {
                  (tN = eN, JV(nN, "fetch", FN.url, rN, dN).then((eN => {
                    NN({
                      requests: ZV(nN, {
                        entry: eN,
                        method: FN.method,
                        status: null == tN ? void 0 : tN.status,
                        networkRequest: fN,
                        start: rN,
                        end: dN,
                        url: FN.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var tN
              }))()
            }));
          return () => {
            uN()
          }
        }(HN, nN, ON) : function(NN, nN, eN) {
          if (!eN.initiatorTypes.includes("fetch")) return () => {};
          const tN = RV("request", eN.recordHeaders),
            ON = RV("response", eN.recordHeaders),
            uN = lO(nN, "fetch", (uN => function() {
              var KN = VN((function*(VN, KN) {
                let HN, FN;
                try {
                  HN = new Request(VN, KN)
                } catch (NN) {
                  return dV.error("Failed to instrument fetch for network capture", NN), uN(VN, KN)
                }
                const fN = {};
                let rN, dN;
                try {
                  try {
                    const NN = {};
                    HN.headers.forEach(((nN, eN) => {
                      NN[eN] = nN
                    })), tN && (fN.requestHeaders = NN), !GV(null == KN ? void 0 : KN.body) && gV({
                      type: "request",
                      headers: NN,
                      url: VN,
                      recordBody: eN.recordBody
                    }) && (fN.requestBody = yield MV({
                      r: HN,
                      options: eN,
                      url: VN
                    }))
                  } catch (NN) {
                    dV.error("Failed to record fetch request for network capture", NN)
                  }
                  rN = nN.performance.now(), FN = XV(VN) ? yield uN(HN): yield uN(VN, KN), dN = nN.performance.now();
                  try {
                    const NN = {};
                    FN.headers.forEach(((nN, eN) => {
                      NN[eN] = nN
                    })), ON && (fN.responseHeaders = NN), gV({
                      type: "response",
                      headers: NN,
                      url: VN,
                      recordBody: eN.recordBody
                    }) && (fN.responseBody = yield pV({
                      r: FN,
                      options: eN,
                      url: VN
                    }))
                  } catch (NN) {
                    dV.error("Failed to record fetch response for network capture", NN)
                  }
                  return FN
                } finally {
                  JV(nN, "fetch", HN.url, rN, dN).then((eN => {
                    NN({
                      requests: ZV(nN, {
                        entry: eN,
                        method: HN.method,
                        status: null == FN ? void 0 : FN.status,
                        networkRequest: fN,
                        start: rN,
                        end: dN,
                        url: HN.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(NN, nN) {
                return KN.apply(this, arguments)
              }
            }()));
          return () => {
            uN()
          }
        }(HN, nN, ON)), IV = () => {
          uN = !1, null == FN || FN(), rN(), dN(), IV = null
        }, IV
      }
      const kV = "$replay_override_sampling",
        UV = "$replay_override_linked_flag",
        QV = "$replay_override_url_trigger",
        lV = "$replay_override_event_trigger",
        xV = "$session_is_sampled",
        aV = "$session_recording_url_trigger_activated_session",
        PV = "$session_recording_event_trigger_activated_session",
        EV = "$posthog_sr_group_event_trigger_",
        mV = "$posthog_sr_group_url_trigger_",
        WV = "$sess_rec_flush_size",
        zV = "$sdk_debug_replay_event_trigger_status",
        qV = "$sdk_debug_replay_linked_flag_trigger_status",
        AV = "$sdk_debug_replay_matched_recording_trigger_groups",
        Nu = "$sdk_debug_replay_pending_trigger_conditions",
        nu = "$sdk_debug_replay_remote_trigger_matching_config",
        eu = "$sdk_debug_replay_trigger_groups_count",
        tu = "$sdk_debug_replay_url_trigger_status",
        Ou = "$sdk_debug_rrweb_attached",
        Vu = "$sdk_debug_rrweb_start_attempted",
        uu = "$session_recording_start_reason",
        Ku = "disabled",
        Hu = "sampled",
        Fu = "active",
        fu = "buffering",
        ru = "paused",
        du = "rrweb_error",
        Lu = "trigger_activated",
        Bu = "trigger_pending",
        ju = "trigger_disabled";

      function Tu(NN, nN, eN, tN, ON, VN) {
        return 0 === nN ? ju : (null == NN ? void 0 : NN.get_property(eN ? tN + eN : ON)) === VN ? Lu : Bu
      }

      function hu(NN, nN, eN) {
        return nN.some((nN => {
          var tN;
          return "regex" === nN.matching && (null !== (tN = null == eN ? void 0 : eN.get(nN.url)) && void 0 !== tN ? tN : new RegExp(nN.url)).test(NN)
        }))
      }

      function Ru(NN) {
        return NN.includes("trigger_activated") ? Lu : NN.includes("trigger_pending") ? Bu : ju
      }

      function Xu(NN) {
        const nN = new Set(NN);
        switch (nN.delete(ju), nN.size) {
          case 0:
            return ju;
          case 1:
            return Array.from(nN)[0];
          default:
            return Bu
        }
      }
      var Yu = class {
          constructor(NN) {
            this.q = NN
          }
          triggerStatus(NN) {
            return Ru(this.q.map((nN => nN.triggerStatus(NN))))
          }
          triggerStatusNoSideEffects(NN) {
            return Ru(this.q.map((nN => nN.triggerStatusNoSideEffects(NN))))
          }
          stop() {
            this.q.forEach((NN => NN.stop()))
          }
        },
        gu = class {
          constructor(NN) {
            this.q = NN
          }
          triggerStatus(NN) {
            return Xu(this.q.map((nN => nN.triggerStatus(NN))))
          }
          triggerStatusNoSideEffects(NN) {
            return Xu(this.q.map((nN => nN.triggerStatusNoSideEffects(NN))))
          }
          stop() {
            this.q.forEach((NN => NN.stop()))
          }
        },
        Ju = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return Lu
          }
          stop() {}
        };
      const iu = NN => "sessionRecording" in NN;
      var wu = class {
          constructor(NN, nN) {
            this._instance = NN, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = nN
          }
          onConfig(NN) {
            var nN, eN;
            this.j = (iu(NN) ? BO(NN.sessionRecording) ? null === (nN = NN.sessionRecording) || void 0 === nN ? void 0 : nN.urlTriggers : [] : null == NN ? void 0 : NN.urlTriggers) || [], this.B = (iu(NN) ? BO(NN.sessionRecording) ? null === (eN = NN.sessionRecording) || void 0 === eN ? void 0 : eN.urlBlocklist : [] : null == NN ? void 0 : NN.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const NN of this.j)
              if ("regex" === NN.matching && !this.H.has(NN.url)) try {
                this.H.set(NN.url, new RegExp(NN.url))
              } catch (nN) {
                DO.error("Invalid URL trigger regex pattern:", NN.url, nN)
              }
            for (const NN of this.B)
              if ("regex" === NN.matching && !this.U.has(NN.url)) try {
                this.U.set(NN.url, new RegExp(NN.url))
              } catch (nN) {
                DO.error("Invalid URL blocklist regex pattern:", NN.url, nN)
              }
          }
          onRemoteConfig(NN) {
            this.onConfig(NN)
          }
          Z(NN) {
            return Tu(this._instance, this.j.length, this.V, mV, aV, NN)
          }
          triggerStatus(NN) {
            const nN = this.triggerStatusNoSideEffects(NN);
            return this._instance.register_for_session({
              [tu]: nN
            }), nN
          }
          triggerStatusNoSideEffects(NN) {
            return this.Z(NN)
          }
          isCurrentUrlBlocked() {
            const NN = aO(this._instance);
            if (!NN) return !1;
            try {
              return hu(NN, this.B, this.U)
            } catch (NN) {
              return !0
            }
          }
          checkUrlBlocklist(NN, nN) {
            const eN = aO(this._instance);
            if (!eN) return;
            if (eN === this.W) return;
            this.W = eN;
            const tN = this.urlBlocked,
              ON = hu(eN, this.B, this.U);
            tN && ON || (ON && !tN ? NN() : !ON && tN && nN())
          }
          checkUrlTriggerConditions(NN, nN, eN, tN) {
            const ON = aO(this._instance);
            if (!ON) return;
            if (ON === this.W) return;
            this.W = ON;
            const VN = this.urlBlocked,
              uN = hu(ON, this.B, this.U);
            uN && !VN ? NN() : !uN && VN && nN();
            const KN = this.Z(tN) === Lu,
              HN = hu(ON, this.j, this.H);
            !KN && HN && eN("url", ON)
          }
          stop() {
            this.W = ""
          }
        },
        Zu = class {
          constructor(NN) {
            this._instance = NN, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const NN = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [qV]: NN
            }), NN
          }
          triggerStatusNoSideEffects() {
            let NN = Bu;
            return RO(this.linkedFlag) && (NN = ju), this.linkedFlagSeen && (NN = Lu), NN
          }
          onConfig(NN, nN) {
            var eN;
            if (this.linkedFlag = (iu(NN) ? BO(NN.sessionRecording) ? null === (eN = NN.sessionRecording) || void 0 === eN ? void 0 : eN.linkedFlag : null : null == NN ? void 0 : NN.linkedFlag) || null, !RO(this.linkedFlag) && !this.linkedFlagSeen) {
              const NN = TO(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                eN = TO(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((tN, ON) => {
                let VN = !1;
                if (BO(ON) && NN in ON) {
                  const nN = ON[NN];
                  VN = YO(nN) ? !0 === nN : eN ? nN === eN : !!nN
                }
                const uN = VN && !this.linkedFlagSeen;
                this.linkedFlagSeen = VN, uN && nN(NN, eN)
              }))
            }
          }
          onRemoteConfig(NN, nN) {
            this.onConfig(NN, nN)
          }
          stop() {
            this.J()
          }
        },
        bu = class {
          constructor(NN, nN) {
            this._instance = NN, this.K = [], this.V = nN
          }
          onConfig(NN) {
            var nN;
            this.K = (iu(NN) ? BO(NN.sessionRecording) ? null === (nN = NN.sessionRecording) || void 0 === nN ? void 0 : nN.eventTriggers : [] : null == NN ? void 0 : NN.eventTriggers) || []
          }
          onRemoteConfig(NN) {
            this.onConfig(NN)
          }
          X(NN) {
            return Tu(this._instance, this.K.length, this.V, EV, PV, NN)
          }
          triggerStatus(NN) {
            const nN = this.triggerStatusNoSideEffects(NN);
            return this._instance.register_for_session({
              [zV]: nN
            }), nN
          }
          triggerStatusNoSideEffects(NN) {
            return this.X(NN)
          }
          checkEventTriggerConditions(NN, nN, eN) {
            if (0 === this.K.length) return;
            const tN = this.X(eN) === Lu,
              ON = this.K.includes(NN);
            !tN && ON && nN("event", NN)
          }
          stop() {}
        },
        Gu = class {
          constructor(NN, nN, eN) {
            if (this._instance = NN, this.group = nN, this.Y = new wu(NN, nN.id), this.tt = new bu(NN, nN.id), this.et = new Zu(NN), nN.conditions.events && nN.conditions.events.length > 0 || nN.conditions.urls && nN.conditions.urls.length > 0 || nN.conditions.flag) {
              const NN = (nN.conditions.events || []).map((NN => NN.name)),
                tN = {
                  urlTriggers: nN.conditions.urls || [],
                  eventTriggers: NN,
                  linkedFlag: nN.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(tN), this.tt.onConfig(tN), this.et.onConfig(tN, eN);
              const ON = [this.tt, this.Y, this.et];
              this.nt = "any" === nN.conditions.matchType ? new Yu(ON) : new gu(ON)
            } else this.nt = new Ju
          }
          triggerStatus(NN) {
            return this.nt.triggerStatus(NN)
          }
          triggerStatusNoSideEffects(NN) {
            return this.nt.triggerStatusNoSideEffects(NN)
          }
          getPendingTriggerConditions(NN) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(NN) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(NN)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(NN)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((NN => {
              let {
                status: nN
              } = NN;
              return nN === Bu
            })).map((NN => {
              let {
                label: nN
              } = NN;
              return nN
            }))
          }
          checkEventTriggerConditions(NN, nN, eN) {
            this.tt.checkEventTriggerConditions(NN, nN, eN)
          }
          checkUrlTriggerConditions(NN, nN, eN, tN) {
            this.Y.checkUrlTriggerConditions(NN, nN, eN, tN)
          }
          activateTrigger(NN, nN) {
            var eN;
            const tN = "url" === NN ? mV + this.group.id : EV + this.group.id;
            null === (eN = this._instance.persistence) || void 0 === eN || eN.register({
              [tN]: nN
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function su(NN) {
        if (NN.rrwebError) return du;
        if (!NN.receivedFlags) return fu;
        if (!NN.isRecordingEnabled) return Ku;
        if (NN.urlTriggerMatching.urlBlocked) return ru;
        const nN = !0 === NN.isSampled,
          eN = new Yu([NN.eventTriggerMatching, NN.urlTriggerMatching, NN.linkedFlagMatching]).triggerStatus(NN.sessionId);
        return nN ? Hu : "trigger_activated" === eN ? Fu : "trigger_pending" === eN ? fu : !1 === NN.isSampled ? Ku : Fu
      }

      function cu(NN) {
        if (NN.rrwebError) return du;
        if (!NN.receivedFlags) return fu;
        if (!NN.isRecordingEnabled) return Ku;
        if (NN.urlTriggerMatching.urlBlocked) return ru;
        const nN = new gu([NN.eventTriggerMatching, NN.urlTriggerMatching, NN.linkedFlagMatching]).triggerStatus(NN.sessionId),
          eN = nN !== ju,
          tN = YO(NN.isSampled);
        return eN && "trigger_pending" === nN ? fu : eN && "trigger_disabled" === nN || tN && !NN.isSampled ? Ku : !0 === NN.isSampled ? Hu : Fu
      }

      function ou() {
        const NN = [];
        return function(nN, eN) {
          if (BO(eN) || dO(eN)) {
            for (; NN.length > 0 && NN[NN.length - 1] !== this;) NN.pop();
            return NN.includes(eN) ? "[Circular]" : (NN.push(eN), eN)
          }
          return eN
        }
      }

      function yu(NN) {
        try {
          const nN = JSON.stringify(NN, ou());
          return nN ? new Blob([nN]).size : 0
        } catch (NN) {
          return -1
        }
      }

      function Cu(NN) {
        if (hO(NN)) return 4;
        if (jO(NN)) return 0;
        switch (typeof NN) {
          case "string":
            return NN.length + 2;
          case "number":
            return String(NN).length;
          case "boolean":
            return NN ? 4 : 5;
          case "object": {
            if (dO(NN)) {
              let nN = 2;
              for (let eN = 0; NN.length > eN; eN++) {
                eN > 0 && (nN += 1);
                const tN = NN[eN];
                nN += jO(tN) || hO(tN) ? 4 : Cu(tN)
              }
              return nN
            }
            const nN = NN;
            let eN = 2,
              tN = !0;
            for (const NN in nN) {
              if (!{}.hasOwnProperty.call(nN, NN)) continue;
              const ON = nN[NN];
              jO(ON) || (tN || (eN += 1), tN = !1, eN += NN.length + 3 + Cu(ON))
            }
            return eN
          }
          default:
            return 0
        }
      }

      function Mu(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (NN.size >= nN && NN.data.length > 1) {
          const nN = Math.floor(NN.data.length / 2),
            eN = NN.sizes.slice(0, nN),
            tN = NN.sizes.slice(nN);
          return [Mu({
            size: eN.reduce(((NN, nN) => NN + nN), 0),
            data: NN.data.slice(0, nN),
            sizes: eN,
            sessionId: NN.sessionId,
            windowId: NN.windowId
          }), Mu({
            size: tN.reduce(((NN, nN) => NN + nN), 0),
            data: NN.data.slice(nN),
            sizes: tN,
            sessionId: NN.sessionId,
            windowId: NN.windowId
          })].flatMap((NN => NN))
        }
        return [NN]
      }
      var Du = Uint8Array,
        pu = Uint16Array,
        vu = Uint32Array,
        Iu = new Du([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        Su = new Du([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        ku = new Du([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        Uu = function(NN, nN) {
          for (var eN = new pu(31), tN = 0; 31 > tN; ++tN) eN[tN] = nN += 1 << NN[tN - 1];
          var ON = new vu(eN[30]);
          for (tN = 1; 30 > tN; ++tN)
            for (var VN = eN[tN]; eN[tN + 1] > VN; ++VN) ON[VN] = VN - eN[tN] << 5 | tN;
          return [eN, ON]
        },
        Qu = Uu(Iu, 2),
        lu = Qu[1];
      Qu[0][28] = 258, lu[258] = 28;
      for (var xu = Uu(Su, 0)[1], au = new pu(32768), Pu = 0; 32768 > Pu; ++Pu) {
        var Eu = (43690 & Pu) >>> 1 | (21845 & Pu) << 1;
        au[Pu] = ((65280 & (Eu = (61680 & (Eu = (52428 & Eu) >>> 2 | (13107 & Eu) << 2)) >>> 4 | (3855 & Eu) << 4)) >>> 8 | (255 & Eu) << 8) >>> 1
      }
      var mu = function(NN, nN, eN) {
          for (var tN = NN.length, ON = 0, VN = new pu(nN); tN > ON; ++ON) ++VN[NN[ON] - 1];
          var uN, KN = new pu(nN);
          for (ON = 0; nN > ON; ++ON) KN[ON] = KN[ON - 1] + VN[ON - 1] << 1;
          if (eN) {
            uN = new pu(1 << nN);
            var HN = 15 - nN;
            for (ON = 0; tN > ON; ++ON)
              if (NN[ON])
                for (var FN = ON << 4 | NN[ON], fN = nN - NN[ON], rN = KN[NN[ON] - 1]++ << fN, dN = rN | (1 << fN) - 1; dN >= rN; ++rN) uN[au[rN] >>> HN] = FN
          } else
            for (uN = new pu(tN), ON = 0; tN > ON; ++ON) uN[ON] = au[KN[NN[ON] - 1]++] >>> 15 - NN[ON];
          return uN
        },
        Wu = new Du(288);
      for (Pu = 0; 144 > Pu; ++Pu) Wu[Pu] = 8;
      for (Pu = 144; 256 > Pu; ++Pu) Wu[Pu] = 9;
      for (Pu = 256; 280 > Pu; ++Pu) Wu[Pu] = 7;
      for (Pu = 280; 288 > Pu; ++Pu) Wu[Pu] = 8;
      var zu = new Du(32);
      for (Pu = 0; 32 > Pu; ++Pu) zu[Pu] = 5;
      var qu = mu(Wu, 9, 0),
        Au = mu(zu, 5, 0),
        NK = function(NN) {
          return (NN / 8 | 0) + (7 & NN && 1)
        },
        nK = function(NN, nN, eN) {
          (null == nN || 0 > nN) && (nN = 0), (null == eN || eN > NN.length) && (eN = NN.length);
          var tN = new(NN instanceof pu ? pu : NN instanceof vu ? vu : Du)(eN - nN);
          return tN.set(NN.subarray(nN, eN)), tN
        },
        eK = function(NN, nN, eN) {
          var tN = nN / 8 | 0;
          NN[tN] |= eN <<= 7 & nN, NN[tN + 1] |= eN >>> 8
        },
        tK = function(NN, nN, eN) {
          var tN = nN / 8 | 0;
          NN[tN] |= eN <<= 7 & nN, NN[tN + 1] |= eN >>> 8, NN[tN + 2] |= eN >>> 16
        },
        OK = function(NN, nN) {
          for (var eN = [], tN = 0; NN.length > tN; ++tN) NN[tN] && eN.push({
            s: tN,
            f: NN[tN]
          });
          var ON = eN.length,
            VN = eN.slice();
          if (!ON) return [new Du(0), 0];
          if (1 == ON) {
            var uN = new Du(eN[0].s + 1);
            return uN[eN[0].s] = 1, [uN, 1]
          }
          eN.sort((function(NN, nN) {
            return NN.f - nN.f
          })), eN.push({
            s: -1,
            f: 25001
          });
          var KN = eN[0],
            HN = eN[1],
            FN = 0,
            fN = 1,
            rN = 2;
          for (eN[0] = {
              s: -1,
              f: KN.f + HN.f,
              l: KN,
              r: HN
            }; fN != ON - 1;) KN = eN[eN[rN].f > eN[FN].f ? FN++ : rN++], HN = eN[FN != fN && eN[rN].f > eN[FN].f ? FN++ : rN++], eN[fN++] = {
            s: -1,
            f: KN.f + HN.f,
            l: KN,
            r: HN
          };
          var dN = VN[0].s;
          for (tN = 1; ON > tN; ++tN) VN[tN].s > dN && (dN = VN[tN].s);
          var LN = new pu(dN + 1),
            BN = VK(eN[fN - 1], LN, 0);
          if (BN > nN) {
            tN = 0;
            var jN = 0,
              TN = BN - nN,
              hN = 1 << TN;
            for (VN.sort((function(NN, nN) {
                return LN[nN.s] - LN[NN.s] || NN.f - nN.f
              })); ON > tN; ++tN) {
              var RN = VN[tN].s;
              if (nN >= LN[RN]) break;
              jN += hN - (1 << BN - LN[RN]), LN[RN] = nN
            }
            for (jN >>>= TN; jN > 0;) {
              var XN = VN[tN].s;
              nN > LN[XN] ? jN -= 1 << nN - LN[XN]++ - 1 : ++tN
            }
            for (; tN >= 0 && jN; --tN) {
              var YN = VN[tN].s;
              LN[YN] == nN && (--LN[YN], ++jN)
            }
            BN = nN
          }
          return [new Du(LN), BN]
        },
        VK = function(NN, nN, eN) {
          return -1 == NN.s ? Math.max(VK(NN.l, nN, eN + 1), VK(NN.r, nN, eN + 1)) : nN[NN.s] = eN
        },
        uK = function(NN) {
          for (var nN = NN.length; nN && !NN[--nN];);
          for (var eN = new pu(++nN), tN = 0, ON = NN[0], VN = 1, uN = function(NN) {
              eN[tN++] = NN
            }, KN = 1; nN >= KN; ++KN)
            if (NN[KN] == ON && KN != nN) ++VN;
            else {
              if (!ON && VN > 2) {
                for (; VN > 138; VN -= 138) uN(32754);
                VN > 2 && (uN(VN > 10 ? VN - 11 << 5 | 28690 : VN - 3 << 5 | 12305), VN = 0)
              } else if (VN > 3) {
                for (uN(ON), --VN; VN > 6; VN -= 6) uN(8304);
                VN > 2 && (uN(VN - 3 << 5 | 8208), VN = 0)
              }
              for (; VN--;) uN(ON);
              VN = 1, ON = NN[KN]
            } return [eN.subarray(0, tN), nN]
        },
        KK = function(NN, nN) {
          for (var eN = 0, tN = 0; nN.length > tN; ++tN) eN += NN[tN] * nN[tN];
          return eN
        },
        HK = function(NN, nN, eN) {
          var tN = eN.length,
            ON = NK(nN + 2);
          NN[ON] = 255 & tN, NN[ON + 1] = tN >>> 8, NN[ON + 2] = 255 ^ NN[ON], NN[ON + 3] = 255 ^ NN[ON + 1];
          for (var VN = 0; tN > VN; ++VN) NN[ON + VN + 4] = eN[VN];
          return 8 * (ON + 4 + tN)
        },
        FK = function(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN, fN) {
          eK(nN, fN++, eN), ++ON[256];
          for (var rN = OK(ON, 15), dN = rN[0], LN = rN[1], BN = OK(VN, 15), jN = BN[0], TN = BN[1], hN = uK(dN), RN = hN[0], XN = hN[1], YN = uK(jN), gN = YN[0], JN = YN[1], iN = new pu(19), wN = 0; RN.length > wN; ++wN) iN[31 & RN[wN]]++;
          for (wN = 0; gN.length > wN; ++wN) iN[31 & gN[wN]]++;
          for (var ZN = OK(iN, 7), bN = ZN[0], GN = ZN[1], sN = 19; sN > 4 && !bN[ku[sN - 1]]; --sN);
          var cN, oN, yN, CN, MN = FN + 5 << 3,
            DN = KK(ON, Wu) + KK(VN, zu) + uN,
            pN = KK(ON, dN) + KK(VN, jN) + uN + 14 + 3 * sN + KK(iN, bN) + (2 * iN[16] + 3 * iN[17] + 7 * iN[18]);
          if (DN >= MN && pN >= MN) return HK(nN, fN, NN.subarray(HN, HN + FN));
          if (eK(nN, fN, 1 + (DN > pN)), fN += 2, DN > pN) {
            cN = mu(dN, LN, 0), oN = dN, yN = mu(jN, TN, 0), CN = jN;
            var vN = mu(bN, GN, 0);
            for (eK(nN, fN, XN - 257), eK(nN, fN + 5, JN - 1), eK(nN, fN + 10, sN - 4), fN += 14, wN = 0; sN > wN; ++wN) eK(nN, fN + 3 * wN, bN[ku[wN]]);
            fN += 3 * sN;
            for (var IN = [RN, gN], SN = 0; 2 > SN; ++SN) {
              var kN = IN[SN];
              for (wN = 0; kN.length > wN; ++wN) eK(nN, fN, vN[UN = 31 & kN[wN]]), fN += bN[UN], UN > 15 && (eK(nN, fN, kN[wN] >>> 5 & 127), fN += kN[wN] >>> 12)
            }
          } else cN = qu, oN = Wu, yN = Au, CN = zu;
          for (wN = 0; KN > wN; ++wN)
            if (tN[wN] > 255) {
              var UN;
              tK(nN, fN, cN[257 + (UN = tN[wN] >>> 18 & 31)]), fN += oN[UN + 257], UN > 7 && (eK(nN, fN, tN[wN] >>> 23 & 31), fN += Iu[UN]);
              var QN = 31 & tN[wN];
              tK(nN, fN, yN[QN]), fN += CN[QN], QN > 3 && (tK(nN, fN, tN[wN] >>> 5 & 8191), fN += Su[QN])
            } else tK(nN, fN, cN[tN[wN]]), fN += oN[tN[wN]];
          return tK(nN, fN, cN[256]), fN + oN[256]
        },
        fK = new vu([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        rK = (new Du(0), function() {
          for (var NN = new vu(256), nN = 0; 256 > nN; ++nN) {
            for (var eN = nN, tN = 9; --tN;) eN = (1 & eN && 3988292384) ^ eN >>> 1;
            NN[nN] = eN
          }
          return NN
        }()),
        dK = function(NN, nN, eN) {
          for (; eN; ++nN) NN[nN] = eN, eN >>>= 8
        };

      function LK(NN, nN) {
        var eN = "";
        if (!nN && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(NN);
        for (var tN = 0; NN.length > tN;) {
          var ON = NN[tN++];
          128 > ON || nN ? eN += String.fromCharCode(ON) : 224 > ON ? eN += String.fromCharCode((31 & ON) << 6 | 63 & NN[tN++]) : 240 > ON ? eN += String.fromCharCode((15 & ON) << 12 | (63 & NN[tN++]) << 6 | 63 & NN[tN++]) : (ON = ((15 & ON) << 18 | (63 & NN[tN++]) << 12 | (63 & NN[tN++]) << 6 | 63 & NN[tN++]) - 65536, eN += String.fromCharCode(55296 | ON >> 10, 56320 | 1023 & ON))
        }
        return eN
      }
      var BK = class {
        constructor(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var eN, tN, ON, VN;
          this._rrweb = NN, this.it = nN, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const NN = Date.now(),
              nN = NN - this.ot;
            nN > 0 ? (this.ct = Math.min(this.dt, this.ct + nN / 1e3 * this.ht), this.ot = NN) : this.ot = NN
          }, this.ft = NN => {
            if (!this.rt[NN]) {
              var nN, eN;
              this.rt[NN] = !0;
              const tN = this.vt(NN);
              null === (nN = (eN = this.it).onBlockedNode) || void 0 === nN || nN.call(eN, NN, tN)
            }
          }, this.yt = NN => {
            const nN = this.vt(NN);
            if ("svg" !== (null == nN ? void 0 : nN.nodeName) && nN instanceof Element) {
              const NN = nN.closest("svg");
              if (NN) return [this._rrweb.mirror.getId(NN), NN]
            }
            return [NN, nN]
          }, this.vt = NN => this._rrweb.mirror.juN(NN), this.bt = NN => {
            var nN, eN, tN, ON, VN, uN, KN, HN;
            return (null !== (nN = null === (eN = NN.removes) || void 0 === eN ? void 0 : eN.length) && void 0 !== nN ? nN : 0) + (null !== (tN = null === (ON = NN.attributes) || void 0 === ON ? void 0 : ON.length) && void 0 !== tN ? tN : 0) + (null !== (VN = null === (uN = NN.texts) || void 0 === uN ? void 0 : uN.length) && void 0 !== VN ? VN : 0) + (null !== (KN = null === (HN = NN.adds) || void 0 === HN ? void 0 : HN.length) && void 0 !== KN ? KN : 0)
          }, this.throttleMutations = NN => {
            if (3 !== NN.type || 0 !== NN.data.source) return NN;
            const nN = NN.data,
              eN = this.bt(nN);
            if (nN.attributes) {
              const NN = nN.attributes.length;
              nN.attributes = nN.attributes.filter((NN => {
                const [nN] = this.yt(NN.id);
                return !this.wt.consumeRateLimit(nN) && NN
              }));
              const eN = NN - nN.attributes.length;
              var tN, ON;
              eN > 0 && (null === (tN = (ON = this.it).onDroppedAttributeMutations) || void 0 === tN || tN.call(ON, eN))
            }
            const VN = this.bt(nN);
            if (0 === VN && eN !== VN) return;
            if (this.kt) return NN;
            this.ut();
            const uN = Cu(NN);
            var KN, HN;
            return uN > this.ct ? (null === (KN = (HN = this.it).onDroppedOversizedMutation) || void 0 === KN || KN.call(HN, uN), void this._t()) : (this.ct -= uN, NN)
          }, this._t = () => {
            if (this.St) return;
            const NN = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var NN, nN;
              this.St = void 0, this.st = Date.now(), null === (NN = (nN = this.it).requestFullSnapshot) || void 0 === NN || NN.call(nN)
            }), NN)
          }, this.wt = new iO({
            bucketSize: null !== (eN = this.it.bucketSize) && void 0 !== eN ? eN : 100,
            refillRate: null !== (tN = this.it.refillRate) && void 0 !== tN ? tN : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: DO
          }), this.dt = null !== (ON = this.it.bytesBucketSize) && void 0 !== ON ? ON : 0, this.ht = null !== (VN = this.it.bytesRefillRate) && void 0 !== VN ? VN : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const uN = this.it.resyncIntervalMs;
          this.xt = XO(uN) && Number.isFinite(uN) && uN > 0 ? uN : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(NN) {
        return 0 > NN ? Math.ceil(NN) : Math.floor(NN)
      }), Number.isInteger || (Number.isInteger = function(NN) {
        return XO(NN) && isFinite(NN) && Math.floor(NN) === NN
      }), tO && !jO(tO.crypto) && crypto;
      let jK = null;
      const TK = {
        At() {
          if (!hO(jK)) return jK;
          if (jK = !0, jO(tO)) jK = !1;
          else try {
            const NN = "__support__";
            TK.$t(NN, "xyz"), '"xyz"' !== TK.Ot(NN) && (jK = !1), TK.Pt(NN)
          } catch (NN) {
            jK = !1
          }
          return jK
        },
        Lt(NN) {
          DO.error("sessionStorage error: ", NN)
        },
        Ot(NN) {
          try {
            return null == tO ? void 0 : tO.sessionStorage.getItem(NN)
          } catch (NN) {
            TK.Lt(NN)
          }
          return null
        },
        Dt(NN) {
          try {
            return JSON.parse(TK.Ot(NN)) || null
          } catch (NN) {}
          return null
        },
        $t(NN, nN) {
          try {
            return null == tO || tO.sessionStorage.setItem(NN, JSON.stringify(nN)), !0
          } catch (NN) {
            TK.Lt(NN)
          }
          return !1
        },
        Pt(NN) {
          try {
            null == tO || tO.sessionStorage.removeItem(NN)
          } catch (NN) {
            TK.Lt(NN)
          }
        }
      };
      CO.DEBUG = !1, CO.LIB_VERSION = "1.438.7", CO.LIB_NAME = "web";
      var hK = CO,
        RK = class {
          constructor(NN) {
            if (!NN.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = NN.get_property.bind(NN), this.Nt = NN.persistence.set_property.bind(NN.persistence)
          }
          trackSize(NN, nN) {
            this.Nt(WV, {
              sessionId: NN,
              size: this.currentTrackedSize(NN) + nN
            })
          }
          currentTrackedSize(NN) {
            const nN = this.Ft(WV);
            return BO(eN = nN) && TO(eN.sessionId) && XO(eN.size) && nN.sessionId === NN ? nN.size : 0;
            var eN
          }
        };

      function XK(NN, nN) {
        return function(NN) {
          let nN = 0;
          for (let eN = 0; NN.length > eN; eN++) nN = (nN << 5) - nN + NN.charCodeAt(eN), nN |= 0;
          return Math.abs(nN)
        }(NN) % 100 < JO(100 * nN, 0, 100, DO)
      }
      const YK = (NN, nN) => {
          if (!(NN => {
              try {
                new RegExp(NN)
              } catch (NN) {
                return !1
              }
              return !0
            })(nN)) return !1;
          try {
            return new RegExp(nN).test(NN)
          } catch (NN) {
            return !1
          }
        },
        gK = NN => NN.toLowerCase(),
        JK = {
          exact: (NN, nN) => nN.some((nN => NN.some((NN => nN === NN)))),
          is_not: (NN, nN) => nN.every((nN => NN.every((NN => nN !== NN)))),
          regex: (NN, nN) => nN.some((nN => NN.some((NN => YK(nN, NN))))),
          not_regex: (NN, nN) => nN.every((nN => NN.every((NN => !YK(nN, NN))))),
          icontains: (NN, nN) => nN.map(gK).some((nN => NN.map(gK).some((NN => nN.includes(NN))))),
          not_icontains: (NN, nN) => nN.map(gK).every((nN => NN.map(gK).every((NN => !nN.includes(NN))))),
          gt: (NN, nN) => nN.some((nN => {
            const eN = parseFloat(nN);
            return !isNaN(eN) && NN.some((NN => eN > parseFloat(NN)))
          })),
          lt: (NN, nN) => nN.some((nN => {
            const eN = parseFloat(nN);
            return !isNaN(eN) && NN.some((NN => eN < parseFloat(NN)))
          }))
        },
        iK = new Set(["is_not", "not_icontains", "not_regex"]);

      function wK(NN, nN, eN) {
        return !NN || 0 === NN.length || NN.every((NN => {
          const tN = "person" === NN.type ? eN : nN,
            ON = null == tN ? void 0 : tN[NN.key],
            VN = NN.operator || "exact";
          if (jO(ON) || hO(ON)) return iK.has(VN);
          const uN = JK[VN];
          return !!uN && !jO(NN.value) && !hO(NN.value) && uN(dO(NN.value) ? NN.value.map(String) : [String(NN.value)], dO(ON) ? ON.map(String) : [String(ON)])
        }))
      }
      const ZK = pO("[SessionRecording]");

      function bK(NN, nN) {
        return nN ? NN : "!" + NN
      }

      function GK(NN, nN) {
        return NN === nN || NN !== "!" + nN && null
      }
      var sK = class {
          constructor(NN, nN, eN, tN, ON, VN, uN) {
            this._instance = NN, this.Y = nN, this.tt = eN, this.et = tN, this.qt = ON, this.jt = VN, this.Bt = uN, this.zt = null, this.Ht = cu
          }
          onRemoteConfig(NN) {
            this.zt = XO(NN.sampleRate) ? NN.sampleRate : null, "any" === NN.triggerMatchType ? (this.Ut = new Yu([this.tt, this.Y]), this.Ht = su) : (this.Ut = new gu([this.tt, this.Y]), this.Ht = cu), this._instance.register_for_session({
              [nu]: NN.triggerMatchType
            }), this.Y.onConfig(NN), this.tt.onConfig(NN), this.et.onConfig(NN, ((NN, nN) => {
              this.qt("linked_flag_matched", {
                flag: NN,
                variant: nN
              }), this.Bt()
            }))
          }
          getStatus(NN) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: NN.isSampled,
              rrwebError: NN.rrwebError,
              urlTriggerMatching: NN.urlTriggerMatching,
              eventTriggerMatching: NN.eventTriggerMatching,
              linkedFlagMatching: NN.linkedFlagMatching,
              sessionId: NN.sessionId
            })
          }
          getMinimumDuration(NN) {
            const nN = this._instance.get_property("$session_recording_remote_config"),
              eN = null == nN ? void 0 : nN.minimumDurationMilliseconds;
            return XO(eN) ? eN : null
          }
          checkUrlTriggers(NN, nN, eN, tN) {
            this.Y.checkUrlTriggerConditions(nN, eN, tN, NN)
          }
          setupEventTriggerListeners(NN, nN, eN) {
            if (0 !== this.tt.K.length && RO(this.Wt)) return this.Wt = NN((NN => {
              try {
                this.tt.checkEventTriggerConditions(NN.event, eN, nN)
              } catch (NN) {
                ZK.error("Could not activate event trigger", NN)
              }
            })), this.Wt
          }
          makeSamplingDecisions(NN) {
            var nN;
            const eN = this.zt;
            var tN, ON;
            if (!XO(eN)) return null === (tN = this._instance.persistence) || void 0 === tN || tN.unregister("$session_is_sampled"), void(null === (ON = this._instance.persistence) || void 0 === ON || ON.unregister("$replay_sample_rate"));
            const VN = this._instance.get_property(xV),
              uN = this._instance.get_property("$replay_sample_rate"),
              KN = GK(VN, NN),
              HN = XO(uN) && uN !== eN,
              FN = jO(uN) && VN === NN,
              fN = HN || FN || !YO(KN),
              rN = fN ? XK(NN, eN) : KN;
            fN && (rN ? this.qt("sampled") : ZK.warn(`Sample rate (${eN}) has determined that this sessionId (${NN}) will not be sent to the server.`)), null === (nN = this._instance.persistence) || void 0 === nN || nN.register({
              $session_is_sampled: bK(NN, rN),
              $replay_sample_rate: hO(uN) && VN === NN ? null : eN
            })
          }
          ensureSamplingDecision(NN) {
            if (!XO(this.zt)) return;
            const nN = this._instance.get_property(xV);
            YO(GK(nN, NN)) || this.makeSamplingDecisions(NN)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var NN, nN, eN, tN, ON;
            null === (NN = this._instance.persistence) || void 0 === NN || NN.unregister("$session_recording_event_trigger_activated_session"), null === (nN = this._instance.persistence) || void 0 === nN || nN.unregister("$session_recording_url_trigger_activated_session"), null === (eN = this._instance.persistence) || void 0 === eN || eN.unregister("$session_is_sampled"), null === (tN = this._instance.persistence) || void 0 === tN || tN.unregister("$replay_sample_rate"), null === (ON = this._instance.persistence) || void 0 === ON || ON.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(NN) {}
          hasPendingTriggers(NN) {
            var nN;
            return (null === (nN = this.Ut) || void 0 === nN ? void 0 : nN.triggerStatus(NN)) === Bu
          }
          getPendingTriggerConditions(NN) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(NN)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(NN)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((NN => {
              let {
                status: nN
              } = NN;
              return nN === Bu
            })).map((NN => {
              let {
                label: nN
              } = NN;
              return nN
            }))
          }
          stop() {
            var NN;
            null === (NN = this.Wt) || void 0 === NN || NN.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        cK = class {
          constructor(NN, nN, eN, tN, ON) {
            this._instance = NN, this.Y = nN, this.qt = eN, this.Vt = tN, this.Bt = ON, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(NN) {
            NN.triggerGroups && 0 !== NN.triggerGroups.length ? (this.Jt(NN.triggerGroups), this._instance.register_for_session({
              [nu]: "v2_trigger_groups",
              [eu]: NN.triggerGroups.length
            }), this.Y.onConfig(NN)) : ZK.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(NN) {
            return function(NN) {
              if (NN.rrwebError) return du;
              if (!NN.receivedFlags) return fu;
              if (!NN.isRecordingEnabled) return Ku;
              if (NN.urlTriggerMatching.urlBlocked) return ru;
              const nN = NN.triggerGroupMatchers,
                eN = NN.triggerGroupSamplingResults;
              if (0 === nN.length) return Ku;
              let tN = !1,
                ON = !1;
              for (const VN of nN) {
                const nN = VN.triggerStatus(NN.sessionId);
                if ("trigger_activated" === nN) {
                  const NN = VN.group.id,
                    nN = eN.get(NN);
                  jO(nN) ? DO.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: NN
                  }) : !0 === nN && (ON = !0)
                } else "trigger_pending" === nN && (tN = !0)
              }
              return ON ? Hu : tN ? fu : Ku
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: NN.isSampled,
              rrwebError: NN.rrwebError,
              urlTriggerMatching: NN.urlTriggerMatching,
              eventTriggerMatching: NN.eventTriggerMatching,
              linkedFlagMatching: NN.linkedFlagMatching,
              sessionId: NN.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(NN.sessionId)
            })
          }
          getMinimumDuration(NN) {
            let nN = null;
            for (const eN of this.Gt)
              if ("trigger_activated" === eN.triggerStatus(NN)) {
                const NN = eN.group.minDurationMs;
                XO(NN) && (hO(nN) || nN > NN) && (nN = NN)
              } return nN
          }
          checkUrlTriggers(NN, nN, eN, tN) {
            this.Y.checkUrlBlocklist(nN, eN);
            for (const ON of this.Gt) ON.checkUrlTriggerConditions(nN, eN, (nN => {
              this.Kt(ON, void 0) && (ON.activateTrigger(nN, NN), this.updateActiveTriggers(NN), this.Bt(nN))
            }), NN)
          }
          setupEventTriggerListeners(NN, nN, eN) {
            return this.Wt = NN((NN => {
              var eN;
              if (this.Zt) return ZK.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (eN = this.Wt) || void 0 === eN || eN.call(this), void(this.Wt = void 0);
              try {
                for (const eN of this.Gt) eN.checkEventTriggerConditions(NN.event, (tN => {
                  if (!this.Kt(eN, NN.properties)) return;
                  const ON = (eN.group.conditions.events || []).filter((nN => nN.name === NN.event)),
                    VN = this._instance.get_property(PO);
                  ON.some((nN => !nN.properties || 0 === nN.properties.length || wK(nN.properties, NN.properties, VN))) && (eN.activateTrigger(tN, nN), this.updateActiveTriggers(nN), this.Bt(tN))
                }), nN)
              } catch (NN) {
                ZK.error("Could not activate event trigger for trigger groups", NN)
              }
            })), this.Wt
          }
          makeSamplingDecisions(NN) {
            for (const eN of this.Gt) {
              var nN;
              const tN = eN.group,
                ON = tN.id,
                VN = tN.sampleRate,
                uN = "$posthog_sr_group_sampling_" + ON,
                KN = this._instance.get_property(uN);
              let HN = null,
                FN = !1,
                fN = !1,
                rN = !1;
              if (BO(KN)) {
                const nN = KN.sessionId,
                  eN = KN.sampleRate,
                  tN = KN.sampled;
                FN = "string" == typeof nN && nN !== NN, fN = XO(eN) && eN !== VN, HN = nN === NN && XO(eN) && eN === VN && YO(tN) ? tN : null
              } else HN = KN === NN || null, FN = "string" == typeof KN && KN !== NN, rN = KN === NN;
              const dN = FN || fN || rN || !YO(HN),
                LN = dN ? XK(NN + ON, VN) : HN;
              dN && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: ON,
                group_name: tN.name,
                sampleRate: VN,
                isSampled: LN
              }), this.Qt.set(ON, LN), null === (nN = this._instance.persistence) || void 0 === nN || nN.register({
                [uN]: {
                  sessionId: NN,
                  sampleRate: VN,
                  sampled: LN
                }
              })
            }
            this.updateActiveTriggers(NN)
          }
          ensureSamplingDecision(NN) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var NN, nN, eN;
            null === (NN = this._instance.persistence) || void 0 === NN || NN.unregister("$session_is_sampled"), null === (nN = this._instance.persistence) || void 0 === nN || nN.unregister("$replay_sample_rate"), null === (eN = this._instance.persistence) || void 0 === eN || eN.unregister("$session_past_minimum_duration");
            for (const uN of this.Gt) {
              var tN, ON, VN;
              const NN = uN.group.id;
              null === (tN = this._instance.persistence) || void 0 === tN || tN.unregister("$posthog_sr_group_event_trigger_" + NN), null === (ON = this._instance.persistence) || void 0 === ON || ON.unregister("$posthog_sr_group_url_trigger_" + NN), null === (VN = this._instance.persistence) || void 0 === VN || VN.unregister("$posthog_sr_group_sampling_" + NN)
            }
          }
          updateActiveTriggers(NN) {
            const nN = [];
            for (const eN of this.Gt) {
              const tN = eN.group,
                ON = tN.id,
                VN = "trigger_activated" === eN.triggerStatus(NN),
                uN = !0 === this.Qt.get(ON);
              VN && nN.push({
                id: ON,
                name: tN.name,
                matched: !0,
                sampled: uN
              })
            }
            this._instance.register_for_session({
              [AV]: nN
            })
          }
          hasPendingTriggers(NN) {
            for (const nN of this.Gt)
              if ("trigger_pending" === nN.triggerStatus(NN)) return !0;
            return !1
          }
          getPendingTriggerConditions(NN) {
            return this.Gt.flatMap((nN => "trigger_pending" !== nN.triggerStatusNoSideEffects(NN) ? [] : nN.getPendingTriggerConditions(NN).map((NN => `trigger group "${nN.group.name}": ${NN}`))))
          }
          stop() {
            var NN;
            null === (NN = this.Wt) || void 0 === NN || NN.call(this), this.Wt = void 0, this.Gt.forEach((NN => NN.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(NN, nN) {
            const eN = NN.group.conditions.properties;
            return !eN || 0 === eN.length || wK(eN, nN, this._instance.get_property(PO))
          }
          Jt(NN) {
            this.Gt.forEach((NN => NN.stop())), this.Gt = [], this.Qt.clear();
            for (const nN of NN) {
              const NN = new Gu(this._instance, nN, ((NN, eN) => {
                this.qt("linked_flag_matched", {
                  flag: NN,
                  variant: eN,
                  group_id: nN.id,
                  group_name: nN.name
                }), this.Bt()
              }));
              this.Gt.push(NN)
            }
          }
        };
      const oK = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        yK = 1e5,
        CK = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        MK = [],
        DK = () => !1,
        pK = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        vK = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        IK = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        SK = "Accommodation AdministrativeArea Country Place State".split(" "),
        kK = {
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
            potentialAction: vK,
            publisher: IK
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
            item: MK
          },
          Offer: {
            seller: IK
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
            manufacturer: IK,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: IK,
            areaServed: SK,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: MK
          }
        },
        UK = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), kK.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), kK.Event],
          [IK, kK.Organization],
          [SK, kK.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), kK.Product]
        ];

      function QK(NN, nN) {
        return fO.call(NN, nN) ? NN[nN] : void 0
      }

      function lK(NN) {
        const nN = typeof NN;
        return hO(NN) || "string" === nN || "number" === nN || "boolean" === nN
      }

      function xK(NN, nN) {
        return nN && function(NN) {
          return TO(NN) && /^(https?:\/\/|\/|\.\.?\/)/i.test(NN.trim())
        }(NN) ? nN(NN.trim()) || void 0 : NN
      }

      function aK(NN, nN) {
        return dO(NN) && NN.every(lK) ? NN.map((NN => xK(NN, nN))).filter((NN => !jO(NN))) : lK(NN) ? xK(NN, nN) : void 0
      }

      function PK(NN, nN) {
        if ("string" != typeof NN) return;
        const eN = NN.trim(),
          tN = eN.indexOf("#"),
          ON = 0 > tN ? eN : eN.slice(tN + 1);
        if (ON && !(0 > tN && (/^[a-z][a-z\d+.-]*:/i.test(eN) || eN.includes("/") || eN.includes("?")))) try {
          return nN(ON) ? ON : void 0
        } catch (NN) {
          return
        }
      }

      function EK(NN) {
        if (fO.call(kK, NN)) return kK[NN];
        for (const [nN, eN] of UK)
          if (nN.includes(NN)) return eN
      }

      function mK(NN, nN, eN) {
        Object.defineProperty(NN, nN, {
          configurable: !0,
          enumerable: !0,
          value: eN,
          writable: !0
        })
      }

      function WK(NN, nN, eN, tN) {
        if (dO(NN)) {
          const ON = NN.map((NN => WK(NN, nN, eN, tN))).filter((NN => !jO(NN)));
          return ON.length ? ON : void 0
        }
        return zK(NN, nN, eN, tN) || void 0
      }

      function zK(NN, nN, eN, tN) {
        if (!BO(NN) || ! function(NN) {
            return NN.remainingNodes ? (NN.remainingNodes--, !0) : (NN.exceeded = !0, !1)
          }(eN)) return null;
        const ON = QK(NN, "@type"),
          VN = function(NN) {
            const nN = new Set,
              eN = "string" == typeof NN ? [NN] : dO(NN) ? NN : [],
              tN = [];
            for (const ON of eN) {
              if ("string" != typeof ON) continue;
              const NN = ON.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= NN.length && CK.test(NN) && !nN.has(NN) && (nN.add(NN), tN.push(NN), 20 === tN.length)) break
            }
            return tN
          }(ON),
          uN = VN.filter((NN => !!EK(NN) && (!tN || !tN.length || tN.includes(NN)))),
          KN = {};
        for (const FN of pK) {
          const tN = "@type" === FN ? VN.length ? "string" == typeof ON ? VN[0] : VN : void 0 : "@id" === FN ? PK(QK(NN, FN), nN) : aK(QK(NN, FN), eN.maskUrl);
          jO(tN) || mK(KN, FN, tN)
        }
        for (const FN of uN) {
          const tN = EK(FN);
          for (const ON of Object.keys(tN)) {
            const VN = QK(NN, ON),
              uN = tN[ON];
            if (!0 === uN) {
              const NN = aK(VN, eN.maskUrl);
              jO(NN) || mK(KN, ON, NN)
            } else {
              const NN = WK(VN, nN, eN, uN);
              jO(NN) || mK(KN, ON, NN)
            }
          }
        }
        const HN = WK(QK(NN, "@graph"), nN, eN);
        return jO(HN) || mK(KN, "@graph", HN), Object.keys(KN).length ? KN : null
      }

      function qK(NN, nN, eN) {
        if (!BO(NN)) return null;
        const ON = QK(NN, "@context");
        if ("string" != typeof ON || !/^https?:\/\/schema\.org\/?$/.test(ON)) return null;
        const VN = zK(NN, nN, eN);
        return VN ? tN({
          "@context": "https://schema.org"
        }, VN) : null
      }

      function AK(NN) {
        var nN;
        return "SCRIPT" === NN.nodeName && "application/ld+json" === (null === (nN = NN.getAttribute("type")) || void 0 === nN ? void 0 : nN.trim().toLowerCase())
      }

      function NH(NN, nN, eN) {
        if ("string" == typeof nN ? NN.classList.contains(nN) : nN && Array.from(NN.classList).some((NN => (nN.lastIndex = 0, nN.test(NN))))) return !0;
        try {
          return !!eN && NN.matches(eN)
        } catch (NN) {
          return !1
        }
      }

      function nH(NN, nN, eN) {
        for (let tN = NN; tN;) {
          if (NH(tN, nN, eN)) return !0;
          const NN = tN.parentNode;
          tN = tN.parentElement || (NN && NN.nodeType === NN.DOCUMENT_FRAGMENT_NODE ? NN.host : null)
        }
        return !1
      }

      function eH(NN) {
        return AK(NN) ? [NN] : NN.nodeType !== NN.ELEMENT_NODE ? [] : Array.from(NN.querySelectorAll("script")).filter(AK)
      }

      function tH(NN) {
        return BO(NN) ? NN.network_timing : NN
      }
      const OH = pO("[SessionRecording]"),
        VH = [1, 2, 3, 4, 5, 6, 7, 12],
        uH = NN => ({
          rrwebMethod: NN,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function KH() {
        var NN;
        return null == HO || null === (NN = HO.__PosthogExtensions__) || void 0 === NN ? void 0 : NN.rrweb
      }

      function HH() {
        var NN;
        return null === (NN = KH()) || void 0 === NN ? void 0 : NN.record
      }

      function FH(NN) {
        try {
          return JSON.stringify(NN)
        } catch (nN) {
          if (nN instanceof RangeError) throw nN;
          return JSON.stringify(NN, ou())
        }
      }

      function fH(NN) {
        return LK(function(NN, nN) {
          void 0 === nN && (nN = {});
          var eN = function() {
              var NN = 4294967295;
              return {
                p(nN) {
                  for (var eN = NN, tN = 0; nN.length > tN; ++tN) eN = rK[255 & eN ^ nN[tN]] ^ eN >>> 8;
                  NN = eN
                },
                d: () => 4294967295 ^ NN
              }
            }(),
            tN = NN.length;
          eN.p(NN);
          var ON, VN, uN, KN, HN = (KN = 10 + ((ON = nN).filename && ON.filename.length + 1 || 0), function(NN, nN, eN, tN, ON, VN) {
              var uN = NN.length,
                KN = new Du(tN + uN + 5 * (1 + Math.floor(uN / 7e3)) + 8),
                HN = KN.subarray(tN, KN.length - 8),
                FN = 0;
              if (!nN || 8 > uN)
                for (var fN = 0; uN >= fN; fN += 65535) {
                  var rN = fN + 65535;
                  uN > rN ? FN = HK(HN, FN, NN.subarray(fN, rN)) : (HN[fN] = VN, FN = HK(HN, FN, NN.subarray(fN, uN)))
                } else {
                  for (var dN = fK[nN - 1], LN = dN >>> 13, BN = 8191 & dN, jN = (1 << eN) - 1, TN = new pu(32768), hN = new pu(jN + 1), RN = Math.ceil(eN / 3), XN = 2 * RN, YN = function(nN) {
                      return (NN[nN] ^ NN[nN + 1] << RN ^ NN[nN + 2] << XN) & jN
                    }, gN = new vu(25e3), JN = new pu(288), iN = new pu(32), wN = 0, ZN = 0, bN = (fN = 0, 0), GN = 0, sN = 0; uN > fN; ++fN) {
                    var cN = YN(fN),
                      oN = 32767 & fN,
                      yN = hN[cN];
                    if (TN[oN] = yN, hN[cN] = oN, fN >= GN) {
                      var CN = uN - fN;
                      if ((wN > 7e3 || bN > 24576) && CN > 423) {
                        FN = FK(NN, HN, 0, gN, JN, iN, ZN, bN, sN, fN - sN, FN), bN = wN = ZN = 0, sN = fN;
                        for (var MN = 0; 286 > MN; ++MN) JN[MN] = 0;
                        for (MN = 0; 30 > MN; ++MN) iN[MN] = 0
                      }
                      var DN = 2,
                        pN = 0,
                        vN = BN,
                        IN = oN - yN & 32767;
                      if (CN > 2 && cN == YN(fN - IN))
                        for (var SN = Math.min(LN, CN) - 1, kN = Math.min(32767, fN), UN = Math.min(258, CN); kN >= IN && --vN && oN != yN;) {
                          if (NN[fN + DN] == NN[fN + DN - IN]) {
                            for (var QN = 0; UN > QN && NN[fN + QN] == NN[fN + QN - IN]; ++QN);
                            if (QN > DN) {
                              if (DN = QN, pN = IN, QN > SN) break;
                              var lN = Math.min(IN, QN - 2),
                                xN = 0;
                              for (MN = 0; lN > MN; ++MN) {
                                var aN = fN - IN + MN + 32768 & 32767,
                                  PN = aN - TN[aN] + 32768 & 32767;
                                PN > xN && (xN = PN, yN = aN)
                              }
                            }
                          }
                          IN += (oN = yN) - (yN = TN[oN]) + 32768 & 32767
                        }
                      if (pN) {
                        gN[bN++] = 268435456 | lu[DN] << 18 | xu[pN];
                        var EN = 31 & lu[DN],
                          mN = 31 & xu[pN];
                        ZN += Iu[EN] + Su[mN], ++JN[257 + EN], ++iN[mN], GN = fN + DN, ++wN
                      } else gN[bN++] = NN[fN], ++JN[NN[fN]]
                    }
                  }
                  FN = FK(NN, HN, VN, gN, JN, iN, ZN, bN, sN, fN - sN, FN)
                }
              return nK(KN, 0, tN + NK(FN) + 8)
            }(VN = NN, null == (uN = nN).level ? 6 : uN.level, null == uN.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(VN.length)))) : 12 + uN.mem, KN, 0, !0)),
            FN = HN.length;
          return function(NN, nN) {
            var eN = nN.filename;
            if (NN[0] = 31, NN[1] = 139, NN[2] = 8, NN[8] = 2 > nN.level ? 4 : 9 == nN.level ? 2 : 0, NN[9] = 3, 0 != nN.mtime && dK(NN, 4, Math.floor(new Date(nN.mtime || Date.now()) / 1e3)), eN) {
              NN[3] = 8;
              for (var tN = 0; eN.length >= tN; ++tN) NN[tN + 10] = eN.charCodeAt(tN)
            }
          }(HN, nN), dK(HN, FN - 8, eN.d()), dK(HN, FN - 4, tN), HN
        }(function(NN) {
          var nN = NN.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(NN);
          for (var eN = new Du(NN.length + (NN.length >>> 1)), tN = 0, ON = function(NN) {
              eN[tN++] = NN
            }, VN = 0; nN > VN; ++VN) {
            if (tN + 5 > eN.length) {
              var uN = new Du(tN + 8 + (nN - VN << 1));
              uN.set(eN), eN = uN
            }
            var KN = NN.charCodeAt(VN);
            128 > KN ? ON(KN) : 2048 > KN ? (ON(192 | KN >>> 6), ON(128 | 63 & KN)) : KN > 55295 && 57344 > KN ? (ON(240 | (KN = 65536 + (1047552 & KN) | 1023 & NN.charCodeAt(++VN)) >>> 18), ON(128 | KN >>> 12 & 63), ON(128 | KN >>> 6 & 63), ON(128 | 63 & KN)) : (ON(224 | KN >>> 12), ON(128 | KN >>> 6 & 63), ON(128 | 63 & KN))
          }
          return nK(eN, 0, tN)
        }(FH(NN))), !0)
      }

      function rH(NN) {
        return dH.apply(this, arguments)
      }

      function dH() {
        return dH = VN((function*(NN) {
          const nN = yield function(NN) {
            return oO.apply(this, arguments)
          }(FH(NN), hK.DEBUG, {
            rethrow: !0
          });
          return LK(new Uint8Array(yield nN.arrayBuffer()), !0)
        })), dH.apply(this, arguments)
      }
      let LH, BH;
      const jH = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let TH = !1;

      function hH(NN) {
        var nN;
        return dO(NN) && 0 === NN.length ? (LH = null !== (nN = LH) && void 0 !== nN ? nN : fH([]), LH) : fH(NN)
      }

      function RH(NN) {
        return XH.apply(this, arguments)
      }

      function XH() {
        return (XH = VN((function*(NN) {
          var nN;
          return dO(NN) && 0 === NN.length ? LH || (BH = null !== (nN = BH) && void 0 !== nN ? nN : rH([]).then((NN => (LH = NN, NN))).catch((NN => {
            throw LH = void 0, BH = void 0, NN
          })), BH) : rH(NN)
        }))).apply(this, arguments)
      }

      function YH(NN) {
        return jH && !TH && function(NN) {
          return 2 === NN.type || 3 === NN.type && (0 === NN.data.source || 8 === NN.data.source)
        }(NN)
      }

      function gH(NN) {
        return {
          event: NN,
          size: Cu(NN)
        }
      }

      function JH(NN, nN) {
        return tN(tN({}, NN), {}, {
          data: nN,
          cv: "2024-10"
        })
      }

      function iH(NN, nN) {
        return tN(tN({}, NN), {}, {
          cv: "2024-10",
          data: tN(tN({}, NN.data), nN)
        })
      }

      function wH(NN) {
        try {
          if (2 === NN.type) return gH(JH(NN, fH(NN.data)));
          if (3 === NN.type && 0 === NN.data.source) return gH(iH(NN, {
            texts: hH(NN.data.texts),
            attributes: hH(NN.data.attributes),
            removes: hH(NN.data.removes),
            adds: hH(NN.data.adds)
          }));
          if (3 === NN.type && 8 === NN.data.source) return gH(iH(NN, {
            adds: NN.data.adds ? fH(NN.data.adds) : void 0,
            removes: NN.data.removes ? fH(NN.data.removes) : void 0
          }))
        } catch (NN) {
          OH.warn("could not compress event - will use uncompressed event", NN)
        }
        return {
          event: NN,
          size: yu(NN)
        }
      }

      function ZH() {
        return (ZH = VN((function*(NN) {
          try {
            if (2 === NN.type) return gH(JH(NN, yield rH(NN.data)));
            if (3 === NN.type && 0 === NN.data.source) {
              const [nN, eN, tN, ON] = yield Promise.all([RH(NN.data.texts), RH(NN.data.attributes), RH(NN.data.removes), RH(NN.data.adds)]);
              return gH(iH(NN, {
                texts: nN,
                attributes: eN,
                removes: tN,
                adds: ON
              }))
            }
            if (3 === NN.type && 8 === NN.data.source) {
              const [nN, eN] = yield Promise.all([NN.data.adds ? rH(NN.data.adds) : void 0, NN.data.removes ? rH(NN.data.removes) : void 0]);
              return gH(iH(NN, {
                adds: nN,
                removes: eN
              }))
            }
          } catch (nN) {
            return (NN => {
              if (!NN || "object" != typeof NN) return !1;
              const nN = "name" in NN ? String(NN.name) : "";
              return (NN => !(!NN || "object" != typeof NN) && "NotReadableError" === ("name" in NN ? String(NN.name) : ""))(NN) || nN === ZO
            })(nN) && (TH = !0), OH.warn("could not compress event asynchronously - trying synchronous compression", nN), wH(NN)
          }
          return {
            event: NN,
            size: yu(NN)
          }
        }))).apply(this, arguments)
      }

      function bH(NN, nN) {
        return 5 === NN.type && NN.data.tag === nN
      }

      function GH(NN) {
        return bH(NN, "sessionIdle")
      }

      function sH(NN) {
        return bH(NN, "$session_ending")
      }

      function cH(NN) {
        return bH(NN, "$session_starting")
      }
      var oH = class {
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
          return GK(this._instance.get_property(xV), this.sessionId)
        }
        get zt() {
          var NN;
          const nN = null === (NN = this.ne) || void 0 === NN ? void 0 : NN.sampleRate;
          return XO(nN) ? nN : null
        }
        get ie() {
          var NN, nN;
          return null !== (NN = null === (nN = this.re) || void 0 === nN ? void 0 : nN.getMinimumDuration(this.sessionId)) && void 0 !== NN ? NN : null
        }
        constructor(NN, nN) {
          this._instance = NN, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (NN, nN, eN) => {
            var tN, ON, VN, uN;
            if (!eN) return;
            if (NN === this.Xt && nN === this.je) return;
            const KN = !eN.noSessionId && (eN.activityTimeout || eN.sessionPastMaximumLength),
              HN = this.Xt,
              FN = this.je;
            var fN;
            if (KN && this.Vt("$session_ending", {
                currentSessionId: HN,
                currentWindowId: FN,
                nextSessionId: NN,
                nextWindowId: nN,
                changeReason: eN,
                lastActivityTimestamp: this.le,
                flushed_size: null === (fN = this.Be) || void 0 === fN ? void 0 : fN.currentTrackedSize(HN)
              }), null === (tN = this._instance.persistence) || void 0 === tN || tN.unregister("$debug_first_full_snapshot_timestamp"), null === (ON = KH()) || void 0 === ON || null === (VN = ON.resetMaxDepthState) || void 0 === VN || VN.call(ON), this.Vt("$session_id_change", {
                sessionId: NN,
                windowId: nN,
                changeReason: eN
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === NN && this.je === nN)) {
              const nN = this.Xt !== NN && !1 !== this.de;
              this.de = "unknown", this.He(nN)
            }
            KN && this.Vt("$session_starting", {
              previousSessionId: HN,
              previousWindowId: FN,
              nextSessionId: NN,
              nextWindowId: nN,
              changeReason: eN,
              lastActivityTimestamp: this.le
            }), null === (uN = this.re) || void 0 === uN || uN.makeSamplingDecisions(NN)
          }, this.Ue = !1, this.We = () => {
            var NN;
            return (null === (NN = this._instance.persistence) || void 0 === NN ? void 0 : NN.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var NN, nN;
            if (0 === this.Rt.data.length) return null;
            const eN = null === (NN = this.Rt.data[0]) || void 0 === NN ? void 0 : NN.timestamp,
              tN = null === (nN = this.Rt.data[this.Rt.data.length - 1]) || void 0 === nN ? void 0 : nN.timestamp;
            return XO(eN) && XO(tN) ? tN - eN : null
          }, this.Ge = () => {
            var NN, nN;
            const eN = this.ie;
            if (!XO(eN)) return !1;
            if (null === (NN = null === (nN = this._instance.config.session_recording) || void 0 === nN ? void 0 : nN.strictMinimumDuration) || void 0 === NN || !NN) {
              const NN = this.Qe;
              return XO(NN) && NN >= 0 && eN > NN
            }
            if (this.We()) return !1;
            const tN = this.Ve();
            return !!hO(tN) || eN > tN || (null === (ON = this._instance.persistence) || void 0 === ON || ON.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var ON
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == VO ? void 0 : VO.visibilityState) && ("visible" === VO.visibilityState && (this.Je = !0), this.Vt("window " + VO.visibilityState, {}))
          }, this.Je = null == nN || nN;
          const {
            sessionId: eN,
            windowId: tN,
            sessionStartTimestamp: ON
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = eN, this.je = tN, this._sessionStartTimestamp = ON, this.et = new Zu(this._instance), this.Y = new wu(this._instance), this.tt = new bu(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || OH.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new RK(this._instance)
        }
        setDocumentWasEverVisible(NN) {
          NN && (this.Je = !0)
        }
        get ln() {
          var NN, nN, eN, tN, ON, VN, uN, KN, HN;
          const FN = null === (NN = this.ne) || void 0 === NN ? void 0 : NN.masking,
            fN = {
              maskAllInputs: null === (nN = this._instance.config.session_recording) || void 0 === nN ? void 0 : nN.maskAllInputs,
              maskTextSelector: null === (eN = this._instance.config.session_recording) || void 0 === eN ? void 0 : eN.maskTextSelector,
              blockSelector: null === (tN = this._instance.config.session_recording) || void 0 === tN ? void 0 : tN.blockSelector,
              maskAllElementAttributes: null === (ON = this._instance.config.session_recording) || void 0 === ON ? void 0 : ON.maskAllElementAttributes
            },
            rN = null !== (VN = null == fN ? void 0 : fN.maskAllInputs) && void 0 !== VN ? VN : null == FN ? void 0 : FN.maskAllInputs,
            dN = null !== (uN = null == fN ? void 0 : fN.maskTextSelector) && void 0 !== uN ? uN : null == FN ? void 0 : FN.maskTextSelector,
            LN = null !== (KN = null == fN ? void 0 : fN.blockSelector) && void 0 !== KN ? KN : null == FN ? void 0 : FN.blockSelector,
            BN = null !== (HN = null == fN ? void 0 : fN.maskAllElementAttributes) && void 0 !== HN ? HN : null == FN ? void 0 : FN.maskAllElementAttributes;
          return jO(rN) && jO(dN) && jO(LN) && jO(BN) ? void 0 : {
            maskAllInputs: null == rN || rN,
            maskTextSelector: dN,
            blockSelector: LN,
            maskAllElementAttributes: BN
          }
        }
        un() {
          var NN;
          if (this.xe) return;
          const nN = null === (NN = this.ne) || void 0 === NN ? void 0 : NN.masking;
          if (RO(nN)) return;
          const eN = this._instance.config.session_recording,
            tN = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((NN => {
              const tN = null == eN ? void 0 : eN[NN],
                ON = nN[NN];
              return !jO(tN) && tN !== ON
            }));
          0 !== tN.length && (this.xe = !0, OH.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + tN.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == eN ? void 0 : eN.maskAllInputs,
              maskTextSelector: null == eN ? void 0 : eN.maskTextSelector,
              blockSelector: null == eN ? void 0 : eN.blockSelector,
              maskAllElementAttributes: null == eN ? void 0 : eN.maskAllElementAttributes
            },
            project: nN
          }))
        }
        get cn() {
          var NN;
          return JO(null === (NN = this._instance.config.session_recording.canvasCapture) || void 0 === NN ? void 0 : NN.resolutionScale, .1, 1, pO("canvas recording resolution scale"), 1)
        }
        get dn() {
          var NN, nN, eN, tN, ON, VN, uN;
          const KN = this._instance.config.session_recording.captureCanvas,
            HN = null === (NN = this.ne) || void 0 === NN ? void 0 : NN.canvasRecording,
            FN = null !== (nN = null !== (eN = null == KN ? void 0 : KN.recordCanvas) && void 0 !== eN ? eN : null == HN ? void 0 : HN.enabled) && void 0 !== nN && nN,
            fN = null !== (tN = null !== (ON = null == KN ? void 0 : KN.canvasFps) && void 0 !== ON ? ON : null == HN ? void 0 : HN.fps) && void 0 !== tN ? tN : 4;
          let rN = null !== (VN = null !== (uN = null == KN ? void 0 : KN.canvasQuality) && void 0 !== uN ? uN : null == HN ? void 0 : HN.quality) && void 0 !== VN ? VN : .4;
          if ("string" == typeof rN) {
            const NN = parseFloat(rN);
            rN = isNaN(NN) ? .4 : NN
          }
          return {
            enabled: FN,
            fps: JO(fN, 0, 12, pO("canvas recording fps"), 4),
            quality: JO(rN, 0, 1, pO("canvas recording quality"), .4)
          }
        }
        get hn() {
          var NN;
          const nN = !!(null === (NN = this.ne) || void 0 === NN ? void 0 : NN.consoleLogRecordingEnabled),
            eN = this._instance.config.enable_recording_console_log;
          return null != eN ? eN : nN
        }
        get Xr() {
          var NN, nN, eN;
          const tN = null === (NN = this.ne) || void 0 === NN ? void 0 : NN.networkPayloadCapture,
            ON = {
              recordHeaders: null === (nN = this._instance.config.session_recording) || void 0 === nN ? void 0 : nN.recordHeaders,
              recordBody: null === (eN = this._instance.config.session_recording) || void 0 === eN ? void 0 : eN.recordBody
            },
            VN = (null == ON ? void 0 : ON.recordHeaders) || (null == tN ? void 0 : tN.recordHeaders),
            uN = (null == ON ? void 0 : ON.recordBody) || (null == tN ? void 0 : tN.recordBody),
            KN = tH(this._instance.config.capture_performance),
            HN = tH(null == tN ? void 0 : tN.capturePerformance),
            FN = !!(YO(KN) ? KN : HN);
          return VN || uN || FN ? {
            recordHeaders: VN,
            recordBody: uN,
            recordPerformance: FN
          } : void 0
        }
        vn() {
          var NN, nN;
          const eN = [],
            ON = null === (NN = HO.__PosthogExtensions__) || void 0 === NN || null === (NN = NN.rrwebPlugins) || void 0 === NN ? void 0 : NN.getRecordConsolePlugin;
          ON && this.hn && eN.push(ON());
          const VN = null === (nN = HO.__PosthogExtensions__) || void 0 === nN || null === (nN = nN.rrwebPlugins) || void 0 === nN ? void 0 : nN.getRecordNetworkPlugin;
          if (this.Xr && LO(VN))
            if (!SO.includes(uO.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const NN = LO(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              eN.push(VN(tN(tN({}, ((NN, nN, eN) => {
                const ON = {
                    payloadSizeLimitBytes: tV.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...tV.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...nN.payloadHostDenyList || [], ...tV.payloadHostDenyList]
                  },
                  VN = !1 !== NN.session_recording.recordHeaders && nN.recordHeaders,
                  uN = !1 !== NN.session_recording.recordBody && nN.recordBody,
                  KN = !1 !== NN.capture_performance && nN.recordPerformance,
                  HN = (NN => {
                    const nN = eV(NN);
                    return NN => ((null == NN ? void 0 : NN.requestBody) && (NN.requestBody = FV(NN.requestBody, NN.requestHeaders, nN, "Request")), (null == NN ? void 0 : NN.responseBody) && (NN.responseBody = FV(NN.responseBody, NN.responseHeaders, nN, "Response")), NN)
                  })(ON),
                  FN = nN => {
                    return HN(((NN, nN, eN) => {
                      var tN;
                      if (null == eN ? void 0 : eN(NN.name)) return;
                      const ON = kO(NN.name);
                      let VN = 0 === nN.indexOf("http") ? null === (tN = kO(nN)) || void 0 === tN ? void 0 : tN.pathname : nN;
                      "/" === VN && (VN = "");
                      const uN = null == ON ? void 0 : ON.pathname.replace(VN || "", "");
                      return ON && uN && HV.some((NN => 0 === uN.indexOf(NN))) ? void 0 : NN
                    })((KV((tN = nN).requestHeaders), KV(tN.responseHeaders), tN), NN.api_host, eN));
                    var tN
                  },
                  fN = LO(NN.session_recording.maskNetworkRequestFn);
                return fN && LO(NN.session_recording.maskCapturedNetworkRequestFn) ? DO.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : fN && (NN.session_recording.maskCapturedNetworkRequestFn = nN => {
                  const eN = NN.session_recording.maskNetworkRequestFn({
                    url: nN.name
                  });
                  return !eN && nN.isInitial ? eN : tN(tN({}, nN), {}, {
                    name: null == eN ? void 0 : eN.url
                  })
                }), ON.maskRequestFn = LO(NN.session_recording.maskCapturedNetworkRequestFn) ? nN => {
                  var eN, tN;
                  const ON = FN(nN);
                  if (!ON) return;
                  const VN = ON.isInitial ? {
                      name: "",
                      entryType: ON.entryType,
                      startTime: ON.startTime,
                      duration: ON.duration,
                      endTime: ON.endTime,
                      timeOrigin: ON.timeOrigin,
                      timestamp: ON.timestamp,
                      isInitial: !0
                    } : void 0,
                    uN = null === (eN = (tN = NN.session_recording).maskCapturedNetworkRequestFn) || void 0 === eN ? void 0 : eN.call(tN, ON);
                  return RO(uN) && VN ? (rV.add(VN), VN) : null != uN ? uN : void 0
                } : NN => function(NN) {
                  if (!jO(NN)) return NN.requestBody = fV(NN.requestBody, "Request"), NN.responseBody = fV(NN.responseBody, "Response"), NN
                }(FN(NN)), tN(tN(tN({}, tV), ON), {}, {
                  recordHeaders: VN,
                  recordBody: uN,
                  recordPerformance: KN,
                  recordInitialRequests: KN,
                  streamNetworkBody: !0 === NN.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.Xr, NN)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else OH.info("NetworkCapture not started because we are on localhost.");
          return eN
        }
        pn(NN) {
          return this._instance.config.disable_capture_url_hashes ? wO(NN) : NN
        }
        mn(NN) {
          const nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? wO(NN) : this.pn(NN),
            eN = this._instance.config.mask_personal_data_properties ? [...oK, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(NN, nN) {
            if (!NN || !nN || !nN.length) return NN;
            const eN = NN.split("#"),
              tN = eN[1],
              ON = (eN[0] || "").split("?"),
              VN = ON[1],
              uN = ON[0],
              KN = (VN || "").split("&"),
              HN = [];
            for (let fN = 0; KN.length > fN; fN++) {
              const NN = KN[fN].split("=");
              dO(NN) && (nN.includes(NN[0]) ? HN.push(NN[0] + "=<masked>") : HN.push(KN[fN]))
            }
            let FN = uN;
            return null != VN && (FN += "?" + HN.join("&")), null != tN && (FN += "#" + tN), FN
          }(nN, eN))
        }
        gn(NN) {
          const nN = this._instance.config.session_recording;
          if (nN.maskCapturedNetworkRequestFn) {
            var eN;
            const tN = nN.maskCapturedNetworkRequestFn({
              name: NN
            });
            return null !== (eN = null == tN ? void 0 : tN.name) && void 0 !== eN ? eN : null == tN ? void 0 : tN.url
          }
          if (nN.maskNetworkRequestFn) {
            const eN = nN.maskNetworkRequestFn({
              url: NN
            });
            return null == eN ? void 0 : eN.url
          }
          return NN
        }
        yn(NN) {
          try {
            return NN.rrwebMethod(), !0
          } catch (nN) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: NN.enqueuedAt || Date.now(),
              attempt: NN.attempt + 1,
              rrwebMethod: NN.rrwebMethod
            }) : OH.warn("could not emit queued rrweb event.", nN, NN), !1
          }
        }
        Vt(NN, nN) {
          return this.yn(uH((() => HH().addCustomEvent(NN, nN))))
        }
        bn() {
          var NN;
          return this.ae && !0 === (null === (NN = this._instance.config.session_recording) || void 0 === NN ? void 0 : NN.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(NN) {
          if (!this.bn()) return !1;
          try {
            const nN = HH();
            return !!nN && (nN.addCustomEvent("$json_ld", NN), this.bn())
          } catch (NN) {
            return !1
          }
        }
        kn() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var nN;
            return null === (nN = this._n) || void 0 === nN ? void 0 : nN.scan(NN)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !tO) return;
            const NN = new URL(tO.location.href),
              nN = this.mn(NN.origin + NN.pathname + NN.search);
            this.xn !== nN && (this.xn = nN, this.Vt("$url_changed", {
              href: nN
            }))
          } catch (NN) {}
        }
        Cn() {
          if (this.ce.length) {
            const NN = [...this.ce];
            this.ce = [], NN.forEach((NN => {
              Date.now() - NN.enqueuedAt > 2e3 || this.yn(NN)
            }))
          }
        }
        jt() {
          return this.yn(uH((() => HH().takeFullSnapshot())))
        }
        get In() {
          var NN, nN, eN;
          if ((null === (NN = this.re) || void 0 === NN ? void 0 : NN.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var tN;
            const NN = null === (tN = this._instance.config.session_recording) || void 0 === tN ? void 0 : tN.trigger_pending_buffer_interval_millis;
            return XO(NN) && Number.isFinite(NN) && NN >= 1e3 && 36e5 >= NN ? NN : 6e4
          }
          return null !== (nN = null === (eN = this._instance.config.session_recording) || void 0 === eN ? void 0 : eN.full_snapshot_interval_millis) && void 0 !== nN ? nN : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const NN = this.In;
          NN && (this.Tn = setInterval((() => {
            this.jt()
          }), NN))
        }
        Bt(NN) {
          "event" === NN && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var NN;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (NN = this._n) || void 0 === NN || NN.scan(), clearInterval(this.Tn), OH.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var NN;
          this.Y.urlBlocked && (null === (NN = this._n) || void 0 === NN || NN.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), OH.info("recording resumed"))
        }
        $n(NN, nN) {
          var eN;
          if ("event" === NN && this.Rn(), !this.ue && (null === (eN = this.re) || void 0 === eN ? void 0 : eN.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var tN, ON;
              const eN = "url" === NN ? aV : PV;
              null === (tN = this._instance.persistence) || void 0 === tN || tN.register({
                [eN]: this.sessionId
              }), null === (ON = this.re) || void 0 === ON || ON.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(NN + "_trigger_matched", {
                ["url" === NN ? "matchedUrl" : "matchedEvent"]: nN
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
          const NN = this._instance.get_property("$session_recording_remote_config");
          if (!NN) return;
          let nN;
          try {
            nN = BO(NN) ? NN : JSON.parse(NN)
          } catch (NN) {
            return void OH.warn("persisted remote config for session recording is invalid and will be ignored", NN)
          }
          if (!this.isStarted && !this.Ue) {
            var eN;
            const tN = null !== (eN = nN.cache_timestamp) && void 0 !== eN ? eN : Date.now();
            if (Date.now() - tN > 36e5) return void OH.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: tN,
              persistedConfig: NN
            })
          }
          return nN
        }
        On(NN, nN, eN) {
          this._instance.get_property(NN) && (nN(), eN())
        }
        start(NN) {
          var nN, eN;
          const tN = this.ne;
          if (!tN) return void OH.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const NN = !1 !== this.de && !this.we;
            this.Ke(NN ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = NN, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: ON,
            windowId: VN,
            sessionStartTimestamp: uN
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = ON, this.je = VN, this._sessionStartTimestamp = uN, this.Ln(), null === (nN = this._instance.persistence) || void 0 === nN || nN.unregister("$debug_first_full_snapshot_timestamp"), (null == tN ? void 0 : tN.endpoint) && (this.oe = null == tN ? void 0 : tN.endpoint), this.re = 2 === (null == tN ? void 0 : tN.version) && (null == tN ? void 0 : tN.triggerGroups) && tN.triggerGroups.length > 0 ? new cK(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new sK(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(tN), null === (eN = this.Wt) || void 0 === eN || eN.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((NN, nN) => this.$n(NN, nN))), this.On(kV, (() => {
            this.overrideSampling()
          }), (() => {
            var NN;
            return null === (NN = this._instance.persistence) || void 0 === NN ? void 0 : NN.unregister(kV)
          })), this.On(UV, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var NN;
            return null === (NN = this._instance.persistence) || void 0 === NN ? void 0 : NN.unregister(UV)
          })), this.On(lV, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var NN;
            return null === (NN = this._instance.persistence) || void 0 === NN ? void 0 : NN.unregister(lV)
          })), this.On(QV, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var NN;
            return null === (NN = this._instance.persistence) || void 0 === NN ? void 0 : NN.unregister(QV)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (IO(tO, "beforeunload", this.Ze), IO(tO, "pagehide", this.en), IO(tO, "offline", this.nn), IO(tO, "online", this.rn), IO(VO, "visibilitychange", this.sn), !this.De && LO(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && LO(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((NN, nN, eN) => {
              var tN;
              null === (tN = this.Ne) || void 0 === tN || tN.call(this), this.Ne = void 0, this.qe(NN, nN, eN)
            }))
          })) : LO(this.Yt.on) || OH.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), RO(this.Le) && (this.Le = this._instance.on("eventCaptured", (NN => {
            try {
              if ("$pageview" === NN.event) {
                const nN = (null == NN ? void 0 : NN.properties.$current_url) ? this.mn(NN.properties.$current_url) : "";
                if (!nN) return;
                this.Vt("$pageview", {
                  href: nN
                })
              }
            } catch (NN) {
              OH.error("Could not add $pageview to rrweb session", NN)
            }
          }))), "active" === this.status && this.qt(NN || "recording_initialized"))
        }
        Fn() {
          var NN, nN, eN, tN, ON, VN;
          null == tO || tO.removeEventListener("beforeunload", this.Ze), null == tO || tO.removeEventListener("pagehide", this.en), null == tO || tO.removeEventListener("offline", this.nn), null == tO || tO.removeEventListener("online", this.rn), null == VO || VO.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (NN = this.Le) || void 0 === NN || NN.call(this), this.Le = void 0, null === (nN = this.Wt) || void 0 === nN || nN.call(this), this.Wt = void 0, null === (eN = this.De) || void 0 === eN || eN.call(this), this.De = void 0, null === (tN = this.Fe) || void 0 === tN || tN.call(this), this.Fe = void 0, null === (ON = this.Ne) || void 0 === ON || ON.call(this), this.Ne = void 0, null === (VN = this.re) || void 0 === VN || VN.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var NN, nN;
          null === (NN = this.Bn) || void 0 === NN || NN.stop(), this.ce = [], null === (nN = this._n) || void 0 === nN || nN.stop(), this._n = void 0, this.ae = !1;
          try {
            var eN;
            null === (eN = this.se) || void 0 === eN || eN.call(this)
          } catch (NN) {
            OH.warn("could not stop rrweb", NN)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const NN = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            NN === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), OH.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), OH.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), OH.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(NN) {
          this.Ue = !0, this.le = Date.now();
          try {
            var nN, eN;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (nN = KH()) || void 0 === nN || null === (eN = nN.resetSnapshotCostState) || void 0 === eN || eN.call(nN), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(NN ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(NN) {
          let {
            preserveLogDedup: nN = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !jO(NN), this.Hn = NN, jO(NN)) return void(nN || (this.Vn = void 0));
          if (this.Ue) return;
          const eN = `${this.sessionId}:${NN}`;
          eN !== this.Vn && (this.Vn = eN, OH.info(`holding buffer: ${NN}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: NN = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, NN && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), OH.info("discarded")
        }
        Qn(NN, nN, eN, tN, ON) {
          if (-1 === eN) return this.me += 1, void OH.warn("could not stringify event - dropping it to keep the rest of the recording");
          const VN = {
            $snapshot_bytes: eN,
            $snapshot_data: nN,
            $session_id: tN,
            $window_id: ON
          };
          "disabled" !== this.status ? (this.Zn(NN, tN), this.Jn(VN)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (NN) {
            this.Se || (this.Se = !0, OH.error("could not track full snapshot cost", NN))
          }
        }
        Xn() {
          var NN, nN;
          const eN = null === (NN = KH()) || void 0 === NN || null === (nN = NN.getLastSnapshotCost) || void 0 === nN ? void 0 : nN.call(NN);
          eN && eN !== this.Wn && (this.Wn = eN, 500 > eN.durationMs || OH.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(eN.durationMs),
            stylesheetMs: Math.round(eN.stylesheetMs),
            nodeCount: eN.nodeCount,
            cssRuleCount: eN.cssRuleCount,
            nonDeferrableCssRuleCount: eN.nonDeferrableCssRuleCount,
            deferredStylesheetCount: eN.deferredStylesheetCount
          }))
        }
        Zn(NN, nN) {
          2 !== NN.type ? 3 === NN.type && (jO(this.Te) || this.Te === nN || this.Re === nN || (this.Re = nN, OH.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: nN
          }), this.jt())) : this.Te = nN
        }
        Yn(NN) {
          NN.counted && NN.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), NN.counted = !1, this.Ae = this.Ae.filter((nN => nN !== NN))
        }
        ti(NN, nN, eN) {
          NN.processed || NN.generation !== this.Oe || (NN.processed = !0, this.Qn(NN.event, nN, eN, NN.targetSessionId, NN.targetWindowId))
        }
        ei(NN) {
          try {
            let nN, eN = NN.event;
            if (NN.compressionEnabled) try {
              ({
                event: eN,
                size: nN
              } = wH(NN.event))
            } catch (NN) {
              OH.warn("could not process queued compression event - will use uncompressed event", NN)
            }
            jO(nN) && (nN = yu(NN.event));
            try {
              this.ti(NN, eN, nN)
            } catch (NN) {
              OH.warn("could not capture queued compression event", NN)
            }
          } finally {
            this.Yn(NN)
          }
        }
        Xe() {
          [...this.Ae].forEach((NN => {
            try {
              this.ei(NN)
            } catch (NN) {
              OH.warn("could not drain queued compression event", NN)
            }
          }))
        }
        ni(NN, nN, eN, tN) {
          var ON = this;
          const uN = {
            event: NN,
            compressionEnabled: nN,
            targetSessionId: eN,
            targetWindowId: tN,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(uN), this.$e += 1;
          const KN = (HN = VN((function*() {
            try {
              if (uN.processed) return;
              let eN, tN;
              try {
                const ON = nN ? YH(NN) ? yield function(NN) {
                  return ZH.apply(this, arguments)
                }(NN): wH(NN): {
                  event: NN,
                  size: yu(NN)
                };
                eN = ON.event, tN = ON.size
              } catch (nN) {
                OH.warn("could not process queued compression event - will use uncompressed event", nN), eN = NN, tN = yu(NN)
              }
              ON.ti(uN, eN, tN)
            } finally {
              ON.Yn(uN)
            }
          })), function() {
            return HN.apply(this, arguments)
          });
          var HN;
          this.jn = this.jn ? this.jn.catch((() => {})).then(KN) : KN()
        }
        onRRwebEmit(NN) {
          var nN, eN, tN, ON, VN, uN, KN, HN, FN, fN, rN, dN;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !NN || !BO(NN)) return;
          if (4 === NN.type) {
            const nN = this.mn(NN.data.href);
            if (this.xn = nN, !nN) return;
            NN.data.href = nN
          } else this.Sn();
          if (null === (nN = this.re) || void 0 === nN || nN.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((NN, nN) => this.$n(NN, nN))), this.Y.urlBlocked && (5 !== (fN = NN).type || "recording paused" !== fN.data.tag)) return;
          2 === NN.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (rN = this.Bn) || void 0 === rN || rN.reset(), null === (dN = this._instance.persistence) || void 0 === dN || dN.register_once({
            $debug_first_full_snapshot_timestamp: NN.timestamp
          }, void 0));
          const LN = 2 === NN.type && (null === (eN = this.re) || void 0 === eN ? void 0 : eN.hasPendingTriggers(this.sessionId));
          LN && this.ii();
          const BN = this.Bn ? this.Bn.throttleMutations(NN) : NN;
          if (!BN) return void(!0 === this.de && this.he++);
          const jN = function(NN) {
              const nN = NN;
              if (nN && BO(nN) && 6 === nN.type && BO(nN.data) && "rrweb/console@1" === nN.data.plugin) {
                nN.data.payload.payload.length > 10 && (nN.data.payload.payload = nN.data.payload.payload.slice(0, 10), nN.data.payload.payload.push("...[truncated]"));
                const eN = [];
                for (let NN = 0; nN.data.payload.payload.length > NN; NN++) eN.push(nN.data.payload.payload[NN] && nN.data.payload.payload[NN].length > 2e3 ? nN.data.payload.payload[NN].slice(0, 2e3) + "...[truncated]" : nN.data.payload.payload[NN]);
                return nN.data.payload.payload = eN, NN
              }
              return NN
            }(BN),
            TN = function(NN) {
              return sH(NN) ? NN.data.payload : null
            }(jN),
            hN = function(NN) {
              return cH(NN) ? NN.data.payload : null
            }(jN),
            RN = function(NN) {
              return GH(NN) ? NN.data.payload : null
            }(jN);
          TN || hN ? (null == TN ? void 0 : TN.lastActivityTimestamp) && (jN.timestamp = TN.lastActivityTimestamp) : (null == RN ? void 0 : RN.sessionId) || this.ri(jN);
          const XN = null !== (tN = null !== (ON = null !== (VN = null == TN ? void 0 : TN.currentSessionId) && void 0 !== VN ? VN : null == hN ? void 0 : hN.nextSessionId) && void 0 !== ON ? ON : null == RN ? void 0 : RN.sessionId) && void 0 !== tN ? tN : this.Xt,
            YN = null !== (uN = null !== (KN = null !== (HN = null == TN ? void 0 : TN.currentWindowId) && void 0 !== HN ? HN : null == hN ? void 0 : hN.nextWindowId) && void 0 !== KN ? KN : null == RN ? void 0 : RN.windowId) && void 0 !== uN ? uN : this.je;
          if (!0 === this.de && ! function(NN) {
              return GH(NN) || sH(NN) || cH(NN)
            }(jN)) return void(function(NN) {
            return 2 === NN.type || 4 === NN.type || 3 === NN.type && 9 !== NN.data.source
          }(jN) && this.he++);
          2 === jN.type && (this.he = 0), RN && (jN.timestamp = RN.lastActivityTimestamp + RN.threshold);
          const gN = this.ae;
          this.ae = !0, LN ? this.kn(!0) : gN || this.kn();
          const JN = null === (FN = this._instance.config.session_recording.compress_events) || void 0 === FN || FN;
          if (5 === jN.type && "$json_ld" === jN.data.tag) {
            let nN;
            try {
              nN = tO ? this.mn(tO.location.href) : void 0
            } catch (NN) {}
            jN.data.href = nN
          }
          if (this.$e > 0 || JN && YH(jN)) return void this.ni(jN, JN, XN, YN);
          const {
            event: iN,
            size: wN
          } = JN ? wH(jN) : {
            event: jN,
            size: yu(jN)
          };
          this.Qn(jN, iN, wN, XN, YN)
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
          }) : Ku
        }
        log(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var eN;
          null === (eN = this._instance.sessionRecording) || void 0 === eN || eN.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: nN,
                trace: [],
                payload: [JSON.stringify(NN)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var NN;
          null === (NN = this._instance.persistence) || void 0 === NN || NN.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(NN) {
          this.$n(NN), this.Rn()
        }
        oi() {
          try {
            var NN;
            const nN = null == tO || null === (NN = tO.location) || void 0 === NN ? void 0 : NN.href;
            if (!nN) return;
            const eN = this.mn(nN);
            if (!eN) return;
            return new URL(eN).hostname || void 0
          } catch (NN) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((NN => 5 === (null == NN ? void 0 : NN.type) && !sH(NN) && !cH(NN)))
        }
        li() {
          var NN, nN;
          return null !== (NN = null === (nN = this.re) || void 0 === nN ? void 0 : nN.getPendingTriggerConditions(this.sessionId)) && void 0 !== NN ? NN : []
        }
        ui(NN) {
          if ("buffering" !== NN) return jO(this.ci) || this._instance.register_for_session({
            [Nu]: []
          }), void(this.ci = void 0);
          const nN = this.li();
          if (0 === nN.length) return jO(this.ci) || this._instance.register_for_session({
            [Nu]: []
          }), void(this.ci = void 0);
          const eN = nN.join(", "),
            tN = `${this.sessionId}:${eN}`;
          tN !== this.ci && (this.ci = tN, this._instance.register_for_session({
            [Nu]: nN
          }), OH.info(`buffering: ${eN}`))
        }
        di() {
          var NN;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (NN = this._instance.persistence) || void 0 === NN ? void 0 : NN.hi) && TK.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, TK.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const NN = TK.Dt(this.an);
          TK.Pt(this.an), BO(NN) && dO(NN.data) && 0 !== NN.data.length && dO(NN.sizes) && NN.sizes.length === NN.data.length && XO(NN.size) && NN.sessionId === this.Xt && NN.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = NN))
        }
        Ye() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var nN;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (NN && this.fi(), this.Rt);
          const eN = this.Rt;
          null === (nN = this.re) || void 0 === nN || nN.ensureSamplingDecision(this.sessionId);
          const ON = this.Ge(),
            VN = this.status;
          if (this.ui(VN), "buffering" === VN || "paused" === VN || "disabled" === VN || ON) return !NN || "active" !== VN && "sampled" !== VN || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== eN) return this.Rt;
          if (eN.data.length > 0) {
            var uN;
            const NN = this.oi();
            Mu(eN).forEach((nN => {
              try {
                var eN;
                null === (eN = this.Be) || void 0 === eN || eN.trackSize(nN.sessionId, nN.size), this.mi(tN(tN(tN(tN({
                  $snapshot_bytes: nN.size,
                  $snapshot_data: nN.data,
                  $session_id: nN.sessionId,
                  $window_id: nN.windowId,
                  $lib: hK.LIB_NAME,
                  $lib_version: hK.LIB_VERSION,
                  $snapshot_host: NN
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (NN) {
                OH.warn("could not capture snapshot chunk - skipping it", NN)
              }
            })), jO(this.pi) || (TK.Pt(this.an), this.pi = void 0), null === (uN = this.re) || void 0 === uN || uN.onFlushComplete()
          }
          return this.tn()
        }
        Jn(NN) {
          var nN;
          const eN = 2 + ((null === (nN = this.Rt) || void 0 === nN ? void 0 : nN.data.length) || 0),
            tN = NN.$session_id,
            ON = this.Rt.sessionId !== tN;
          if (ON || !0 !== this.de && !this.ge && this.Rt.size + NN.$snapshot_bytes + eN > 943718.4) {
            const nN = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== nN) return;
            ON && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = tN, this.Rt.windowId = NN.$window_id
          }
          this.ge && (this.be || this.Rt.size + NN.$snapshot_bytes + eN > 943718.4) ? this.be = !0 : (this.Rt.size += NN.$snapshot_bytes, this.Rt.data.push(NN.$snapshot_data), this.Rt.sizes.push(NN.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(NN) {
          this._instance.capture("$snapshot", NN, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var NN, nN;
          const eN = null === (NN = this.Rt) || void 0 === NN ? void 0 : NN.data[(null === (nN = this.Rt) || void 0 === nN ? void 0 : nN.data.length) - 1];
          return eN ? eN.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let NN = -1;
          for (let nN = this.Rt.data.length - 1; nN >= 0; nN--)
            if (4 === this.Rt.data[nN].type) {
              NN = nN;
              break
            } return 0 > NN ? this.tn() : (this.Rt.data = this.Rt.data.slice(NN), this.Rt.sizes = this.Rt.sizes.slice(NN), this.Rt.size = this.Rt.sizes.reduce(((NN, nN) => NN + nN), 0), this.Rt)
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
        qt(NN, nN) {
          this._instance.register_for_session({
            [uu]: NN
          }), OH.info(NN.replace("_", " "), nN), "session_id_changed" !== NN && this.Vt("$recording_started", tN({
            reason: NN
          }, nN))
        }
        gi(NN) {
          var nN;
          return 3 === NN.type && -1 !== VH.indexOf(null === (nN = NN.data) || void 0 === nN ? void 0 : nN.source)
        }
        ri(NN) {
          const nN = this.gi(NN);
          nN || !0 === this.de || NN.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: NN.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: eN,
            sessionId: tN
          } = this.Yt.checkAndGetSessionAndWindowId(!nN, NN.timestamp);
          let ON = !1;
          if (nN && (this.le = NN.timestamp, this.de)) {
            const nN = "unknown" === this.de;
            this.de = !1, nN || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: NN.type
            }), ON = !0)
          }
          const VN = this.Xt !== tN,
            uN = this.je !== eN;
          if (this.je = eN, this.Xt = tN, VN || uN) {
            const NN = VN && !1 !== this.de;
            NN && (this.de = "unknown"), this.He(NN)
          } else if (nN && this.Rn(), ON) {
            var KN;
            const NN = ["sampled", "active"].includes(this.status) || (null === (KN = this.re) || void 0 === KN ? void 0 : KN.hasPendingTriggers(this.sessionId));
            this.he > 0 && NN && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var NN;
          null === (NN = this.re) || void 0 === NN || NN.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var NN;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (NN = this.Be) || void 0 === NN ? void 0 : NN.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [Ou]: this.yi,
            [Vu]: this._e
          }
        }
        get yi() {
          var NN, nN, eN;
          return !!this.se && (null === (NN = null === (nN = HH()) || void 0 === nN || null === (eN = nN.isRecording) || void 0 === eN ? void 0 : eN.call(nN)) || void 0 === NN || NN)
        }
        Dn() {
          var NN;
          if (this.se) return;
          this._e = !0;
          const nN = {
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
            eN = this._instance.config.session_recording;
          for (const [fN, rN] of Object.entries(eN || {}))
            if (fN in nN)
              if ("maskInputOptions" === fN) nN.maskInputOptions = tN({
                password: !0
              }, rN);
              else if ("sampling" === fN) {
            const NN = null != rN ? rN : {},
              eN = {};
            jO(NN.mousemove) || (eN.mousemove = NN.mousemove), jO(NN.mouseInteraction) || (eN.mouseInteraction = NN.mouseInteraction), nN.sampling = eN
          } else nN[fN] = rN;
          var ON, VN, uN, KN;
          !0 === (null == eN ? void 0 : eN.captureJsonLd) && !0 !== nN.slimDOMOptions && "all" !== nN.slimDOMOptions && (nN.slimDOMOptions = tN(tN({}, nN.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (nN.recordCanvas = !0, nN.sampling = tN(tN({}, nN.sampling), {}, {
            canvas: this.dn.fps
          }), nN.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, nN.canvasResolutionScale = this.cn, nN.canvasMasking = {
            configured: () => {
              var NN;
              return LO(null === (NN = this._instance.config.session_recording) || void 0 === NN || null === (NN = NN.canvasCapture) || void 0 === NN ? void 0 : NN.maskRegionsFn)
            },
            regionsFn: NN => {
              var nN;
              const eN = null === (nN = this._instance.config.session_recording) || void 0 === nN || null === (nN = nN.canvasCapture) || void 0 === nN ? void 0 : nN.maskRegionsFn;
              if (LO(eN)) try {
                var tN;
                return null !== (tN = eN(NN)) && void 0 !== tN ? tN : null
              } catch (NN) {
                return this.Ie || (this.Ie = !0, OH.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", NN)), null
              }
            }
          }), this.ln && (nN.maskAllInputs = null === (ON = this.ln.maskAllInputs) || void 0 === ON || ON, nN.maskTextSelector = null !== (VN = this.ln.maskTextSelector) && void 0 !== VN ? VN : void 0, nN.blockSelector = null !== (uN = this.ln.blockSelector) && void 0 !== uN ? uN : void 0, nN.maskAllElementAttributes = null !== (KN = this.ln.maskAllElementAttributes) && void 0 !== KN && KN), nN.maskAllElementAttributes && nN.maskAttributeFn && (nN.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, OH.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const HN = HH();
          if (!HN) return void OH.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (NN = this.Bn) && void 0 !== NN ? NN : new BK(HN, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (NN, nN) => {
              const eN = `Too many mutations on node '${NN}'. Rate limiting. This could be due to SVG animations or something similar`;
              OH.info(eN, {
                node: nN
              }), this.log("[SessionRecording] " + eN, "warn")
            },
            onDroppedAttributeMutations: NN => this.fe += NN,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: NN => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += NN
            },
            requestFullSnapshot: () => this.jt()
          });
          const FN = this.vn();
          if (this.se = HN(tN(tN({
              emit: NN => {
                this.onRRwebEmit(NN)
              },
              plugins: FN,
              errorHandler: (NN, nN) => "rrweb" === nN && (this.Me || (this.Me = !0, OH.error("rrweb internal error - recording will continue but may be incomplete", NN)), !0)
            }, nN), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void OH.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == eN ? void 0 : eN.captureJsonLd) && VO && (null == tO ? void 0 : tO.MutationObserver) && !this._n && (this._n = function(NN, nN, eN) {
            const tN = new WeakMap,
              ON = eN.getCaptureState || (() => !0);
            let VN = yK;
            const uN = function(NN, nN) {
                const eN = nN.attributeFilter;
                return nN.maskAllElementAttributes || nN.maskAttributeFn || (null == eN ? void 0 : eN.length) && !eN.includes("id") ? DK : eN => {
                  const tN = NN.getElementById(eN);
                  return !!tN && "SCRIPT" !== tN.nodeName && (!nN.isRecordedElement || nN.isRecordedElement(tN)) && !nH(tN, nN.blockClass, nN.blockSelector)
                }
              }(NN, eN),
              KN = nN => {
                try {
                  const KN = ON();
                  if (!VN || !1 === KN || !nN.isConnected || nN.ownerDocument !== NN || function(NN, nN) {
                      return nH(NN, nN.blockClass, nN.blockSelector) || nH(NN, nN.maskTextClass, nN.maskTextSelector)
                    }(nN, eN)) return;
                  const HN = function(NN) {
                    let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DK,
                      eN = arguments.length > 2 ? arguments[2] : void 0;
                    if (!NN || NN.length > yK) return null;
                    try {
                      const tN = JSON.parse(NN),
                        ON = {
                          maskUrl: eN,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        VN = dO(tN) ? tN.map((NN => qK(NN, nN, ON))) : qK(tN, nN, ON);
                      if (ON.exceeded || hO(VN) || dO(VN) && (!VN.length || VN.some(hO))) return null;
                      const uN = JSON.stringify(VN);
                      return uN.length > 2e4 ? null : [VN, uN]
                    } catch (NN) {
                      return null
                    }
                  }(nN.text, uN, eN.maskUrl);
                  if (!HN) return void tN.delete(nN);
                  const [FN, fN] = HN;
                  if (hO(KN)) return void tN.set(nN, fN);
                  if (tN.get(nN) !== fN) {
                    if (fN.length > VN) return void(VN = 0);
                    eN.emit(FN) && (tN.set(nN, fN), VN -= fN.length)
                  }
                } catch (NN) {
                  return
                }
              };
            try {
              const eN = new nN((NN => {
                try {
                  if (!VN || !1 === ON()) return;
                  const nN = NN => {
                    for (const nN of eH(NN)) KN(nN)
                  };
                  for (const eN of NN)
                    if ("childList" === eN.type) AK(eN.target) && KN(eN.target), eN.addedNodes.forEach(nN);
                    else if ("characterData" === eN.type) {
                    const NN = eN.target.parentNode;
                    NN && AK(NN) && KN(NN)
                  } else "attributes" === eN.type && AK(eN.target) && KN(eN.target)
                } catch (NN) {
                  return
                }
              }));
              return eN.observe(NN, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let nN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  VN && !1 !== ON() && eH(NN.documentElement).forEach((NN => {
                    nN && tN.delete(NN), KN(NN)
                  }))
                },
                stop: () => eN.disconnect()
              }
            } catch (NN) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(VO, tO.MutationObserver, {
            maskUrl: NN => this.mn(NN),
            attributeFilter: nN.attributeFilter,
            blockClass: nN.blockClass,
            blockSelector: nN.blockSelector,
            isRecordedElement: NN => HN.mirror.getId(NN) > 0,
            maskAllElementAttributes: nN.maskAllElementAttributes,
            maskAttributeFn: nN.maskAttributeFn,
            maskTextClass: nN.maskTextClass,
            maskTextSelector: nN.maskTextSelector,
            getCaptureState: () => {
              var NN;
              return !0 !== (null === (NN = this._instance.config.session_recording) || void 0 === NN ? void 0 : NN.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: NN => this.wn(NN)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = YO(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: nN,
            activePlugins: FN.map((NN => null == NN ? void 0 : NN.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(NN, nN) {
          return this.Vt(NN, nN)
        }
      };
      HO.__PosthogExtensions__ = HO.__PosthogExtensions__ || {}, HO.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: NN => ({
          name: "rrweb/console@1",
          observer: eO,
          options: NN
        }),
        getRecordNetworkPlugin: NN => ({
          name: "rrweb/network@1",
          observer: SV,
          options: NN
        })
      }, HO.__PosthogExtensions__.rrweb = {
        record: It,
        version: "v2",
        wasMaxDepthReached: () => Oe,
        resetMaxDepthState() {
          Oe = !1, te = !1
        },
        getLastSnapshotCost: () => SN,
        getMutationCost: () => tN({}, xN),
        getDeferredStylesheetStats: () => tN({}, aN),
        getDiscardedDurationSamples: () => oN,
        getObserverInitFailures: () => qe.size ? Array.from(qe) : void 0,
        resetSnapshotCostState() {
          DN = 0, pN = 0, vN = 0, cN = 0, oN = 0, IN = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, SN = null, kN = null, UN = [], QN = 0, lN = 0, xN = {
            slowestBatchMs: 0
          }, aN = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, HO.__PosthogExtensions__.initSessionRecording = (NN, nN) => new oH(NN, nN)
    }()
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);