export const id = 69;
export const ids = [69];
export const modules = {
  42983: () => {
    ! function() {
      function FF(cF) {
        return (FF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
          return typeof FF
        } : function(FF) {
          return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
        })(cF)
      }

      function cF(cF, IF, KF) {
        return (IF = function(cF) {
          var IF = function(cF) {
            if ("object" != FF(cF) || !cF) return cF;
            var IF = cF[Symbol.toPrimitive];
            if (void 0 !== IF) {
              var KF = IF.call(cF, "string");
              if ("object" != FF(KF)) return KF;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(cF)
          }(cF);
          return "symbol" == FF(IF) ? IF : IF + ""
        }(IF)) in cF ? Object.defineProperty(cF, IF, {
          value: KF,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : cF[IF] = KF, cF
      }

      function IF(FF, cF) {
        var IF = Object.keys(FF);
        if (Object.getOwnPropertySymbols) {
          var KF = Object.getOwnPropertySymbols(FF);
          cF && (KF = KF.filter((function(cF) {
            return Object.getOwnPropertyDescriptor(FF, cF).enumerable
          }))), IF.push.apply(IF, KF)
        }
        return IF
      }

      function KF(FF) {
        for (var KF = 1; arguments.length > KF; KF++) {
          var sF = null != arguments[KF] ? arguments[KF] : {};
          KF % 2 ? IF(Object(sF), !0).forEach((function(IF) {
            cF(FF, IF, sF[IF])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(sF)) : IF(Object(sF)).forEach((function(cF) {
            Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(sF, cF))
          }))
        }
        return FF
      }

      function sF(FF, cF, IF, KF, sF, AF, uF) {
        try {
          var iF = FF[AF](uF),
            bF = iF.value
        } catch (FF) {
          return void IF(FF)
        }
        iF.done ? cF(bF) : Promise.resolve(bF).then(KF, sF)
      }

      function AF(FF) {
        return function() {
          var cF = this,
            IF = arguments;
          return new Promise((function(KF, AF) {
            var uF = FF.apply(cF, IF);

            function iF(FF) {
              sF(uF, KF, AF, iF, bF, "next", FF)
            }

            function bF(FF) {
              sF(uF, KF, AF, iF, bF, "throw", FF)
            }
            iF(void 0)
          }))
        }
      }
      const uF = ["type"];
      var iF = function(FF) {
          return FF[FF.DomContentLoaded = 0] = "DomContentLoaded", FF[FF.Load = 1] = "Load", FF[FF.FullSnapshot = 2] = "FullSnapshot", FF[FF.IncrementalSnapshot = 3] = "IncrementalSnapshot", FF[FF.Meta = 4] = "Meta", FF[FF.Custom = 5] = "Custom", FF[FF.Plugin = 6] = "Plugin", FF
        }({}),
        bF = function(FF) {
          return FF[FF.Mutation = 0] = "Mutation", FF[FF.MouseMove = 1] = "MouseMove", FF[FF.MouseInteraction = 2] = "MouseInteraction", FF[FF.Scroll = 3] = "Scroll", FF[FF.ViewportResize = 4] = "ViewportResize", FF[FF.Input = 5] = "Input", FF[FF.TouchMove = 6] = "TouchMove", FF[FF.MediaInteraction = 7] = "MediaInteraction", FF[FF.StyleSheetRule = 8] = "StyleSheetRule", FF[FF.CanvasMutation = 9] = "CanvasMutation", FF[FF.Font = 10] = "Font", FF[FF.Log = 11] = "Log", FF[FF.Drag = 12] = "Drag", FF[FF.StyleDeclaration = 13] = "StyleDeclaration", FF[FF.Selection = 14] = "Selection", FF[FF.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", FF[FF.CustomElement = 16] = "CustomElement", FF
        }({}),
        oF = function(FF) {
          return FF[FF.MouseUp = 0] = "MouseUp", FF[FF.MouseDown = 1] = "MouseDown", FF[FF.Click = 2] = "Click", FF[FF.ContextMenu = 3] = "ContextMenu", FF[FF.DblClick = 4] = "DblClick", FF[FF.Focus = 5] = "Focus", FF[FF.Blur = 6] = "Blur", FF[FF.TouchStart = 7] = "TouchStart", FF[FF.TouchMove_Departed = 8] = "TouchMove_Departed", FF[FF.TouchEnd = 9] = "TouchEnd", FF[FF.TouchCancel = 10] = "TouchCancel", FF
        }({}),
        rF = function(FF) {
          return FF[FF.Mouse = 0] = "Mouse", FF[FF.Pen = 1] = "Pen", FF[FF.Touch = 2] = "Touch", FF
        }({}),
        GF = function(FF) {
          return FF[FF["2D"] = 0] = "2D", FF[FF.WebGL = 1] = "WebGL", FF[FF.WebGL2 = 2] = "WebGL2", FF
        }({}),
        kF = function(FF) {
          return FF[FF.Play = 0] = "Play", FF[FF.Pause = 1] = "Pause", FF[FF.Seeked = 2] = "Seeked", FF[FF.VolumeChange = 3] = "VolumeChange", FF[FF.RateChange = 4] = "RateChange", FF
        }({}),
        QF = function(FF) {
          return FF[FF.Document = 0] = "Document", FF[FF.DocumentType = 1] = "DocumentType", FF[FF.Element = 2] = "Element", FF[FF.Text = 3] = "Text", FF[FF.CDATA = 4] = "CDATA", FF[FF.Comment = 5] = "Comment", FF
        }({});

      function YF(FF, cF) {
        return -1 !== FF.indexOf(cF)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var zF = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${zF.source}`, "i"), new RegExp(zF.source, "gi"), "0".repeat(32), "0".repeat(16);
      var BF = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        JF = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        SF = {};

      function VF(FF) {
        if (SF[FF]) return SF[FF];
        const cF = function(FF) {
            var cF, IF;
            const KF = null === (cF = globalThis) || void 0 === cF || null === (cF = cF.Zone) || void 0 === cF || null === (IF = cF.__symbol__) || void 0 === IF ? void 0 : IF.call(cF, FF);
            return KF && globalThis[KF] ? globalThis[KF] : void 0
          }(FF) || globalThis[FF],
          IF = cF.prototype,
          KF = FF in BF ? BF[FF] : void 0,
          sF = Boolean(KF && KF.every((FF => {
            var cF;
            return Boolean(null === (cF = Object.getOwnPropertyDescriptor(IF, FF)) || void 0 === cF || null === (cF = cF.get) || void 0 === cF ? void 0 : cF.toString().includes("[native code]"))
          }))),
          AF = FF in JF ? JF[FF] : void 0,
          uF = Boolean(AF && AF.every((FF => {
            var cF;
            return "function" == typeof IF[FF] && (null === (cF = IF[FF]) || void 0 === cF ? void 0 : cF.toString().includes("[native code]"))
          })));
        if (sF && uF) return SF[FF] = cF.prototype, cF.prototype;
        const iF = document.createElement("iframe");
        iF.style.display = "none";
        let bF = !1;
        try {
          document.body.appendChild(iF);
          const KF = iF.contentWindow;
          if (!KF) return cF.prototype;
          const sF = KF[FF].prototype;
          return sF ? (YF(oF = navigator.userAgent, "AppleWebKit") && !YF(oF, "Chrome") && (iF.classList.add("rr-block", "ph-no-capture"), iF.setAttribute("__rrwebUntaintedPrototype", FF), bF = !0), SF[FF] = sF) : IF
        } catch (FF) {
          return IF
        } finally {
          !bF && iF.parentNode && document.body.removeChild(iF)
        }
        var oF
      }
      var tF = Object.create(null);

      function RF(FF, cF, IF) {
        var KF;
        const sF = tF[FF],
          AF = sF[IF];
        if (AF) return AF.call(cF);
        const uF = VF(FF),
          iF = null === (KF = Object.getOwnPropertyDescriptor(uF, IF)) || void 0 === KF ? void 0 : KF.get;
        return iF ? (sF[IF] = iF, iF.call(cF)) : cF[IF]
      }
      tF.Node = Object.create(null), tF.ShadowRoot = Object.create(null), tF.MutationObserver = Object.create(null), tF.Element = Object.create(null);
      var pF, fF = {};

      function MF(FF, cF, IF) {
        const KF = `${FF}.${String(IF)}`;
        if (fF[KF]) return fF[KF].bind(cF);
        const sF = VF(FF)[IF];
        return "function" != typeof sF ? cF[IF] : (fF[KF] = sF, sF.bind(cF))
      }

      function eF() {
        return VF("MutationObserver").constructor
      }

      function DF(FF, cF, IF) {
        try {
          if (!(cF in FF)) return () => {};
          const KF = FF[cF],
            sF = {
              next: KF
            },
            AF = IF((function() {
              for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
              return sF.next.apply(this, cF)
            }));
          return "function" == typeof AF && (AF.prototype = AF.prototype || {}, Object.defineProperties(AF, {
            __rrweb_original__: {
              enumerable: !1,
              value: KF
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: sF
            }
          })), FF[cF] = AF, () => {
            if (FF[cF] === AF) return void(FF[cF] = sF.next);
            const IF = FF => {
              var cF;
              return "function" == typeof FF ? null !== (cF = FF.__rrweb_layer__) && void 0 !== cF ? cF : FF.__posthog_layer__ : void 0
            };
            let KF = FF[cF],
              uF = IF(KF);
            for (; uF;) {
              if (uF.next === AF) return void(uF.next = sF.next);
              KF = uF.next, uF = IF(KF)
            }
          }
        } catch (FF) {
          return () => {}
        }
      }
      var LF = {
        childNodes: FF => RF("Node", FF, "childNodes"),
        parentNode: FF => RF("Node", FF, "parentNode"),
        parentElement: FF => RF("Node", FF, "parentElement"),
        textContent: FF => RF("Node", FF, "textContent"),
        isConnected(FF) {
          if (void 0 === pF) {
            var cF;
            const FF = null === (cF = Object.getOwnPropertyDescriptor(VF("Node"), "isConnected")) || void 0 === cF ? void 0 : cF.get;
            pF = (null == FF ? void 0 : FF.toString().includes("[native code]")) ? FF : null
          }
          return null == pF ? void 0 : pF.call(FF)
        },
        contains: (FF, cF) => MF("Node", FF, "contains")(cF),
        getRootNode: FF => MF("Node", FF, "getRootNode")(),
        host: FF => FF && "host" in FF ? RF("ShadowRoot", FF, "host") : null,
        styleSheets: FF => FF.styleSheets,
        shadowRoot: FF => FF && "shadowRoot" in FF ? RF("Element", FF, "shadowRoot") : null,
        querySelector: (FF, cF) => MF("Element", FF, "querySelector")(cF),
        querySelectorAll: (FF, cF) => MF("Element", FF, "querySelectorAll")(cF),
        mutationObserver: eF,
        patch: DF
      };

      function CF() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (FF) {}
        return Date.now()
      }
      var xF = 0,
        aF = 0;

      function qF() {
        xF += 1
      }

      function PF() {
        return xF
      }

      function TF(FF, cF) {
        return (cF !== xF || FF > 6e4) && (aF += 1, !0)
      }
      var dF = 0,
        XF = 0,
        yF = 0,
        lF = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        HF = null,
        OF = null,
        UF = [],
        hF = 0,
        mF = 0,
        nF = {
          slowestBatchMs: 0
        },
        ZF = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function jF(FF) {
        var cF;
        (dF += 1) > 1 || (lF = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, UF = [], hF = 0, OF = (cF = FF) && cF > 0 ? cF : null, XF = CF(), yF = xF)
      }

      function NF() {
        return 0 === dF ? HF || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (dF -= 1) > 0 ? lF : (lF.durationMs = CF() - XF, lF.deferredStylesheetCount = hF, ZF.deferredCount += hF, OF = null, TF(lF.durationMs, yF) ? lF : HF = lF)
      }

      function wF(FF, cF, IF) {
        let KF = FF.length;
        if (IF >= 32) return KF;
        for (let sF = 0; FF.length > sF; sF++) {
          const AF = FF[sF];
          try {
            const FF = AF.cssRules;
            if (FF && FF.length) KF += wF(FF, cF, IF + 1);
            else if (cF && AF.styleSheet) {
              const FF = AF.styleSheet;
              if (!cF.has(FF)) {
                cF.add(FF);
                const sF = FF.rules || FF.cssRules;
                sF && (KF += wF(sF, cF, IF + 1))
              }
            }
          } catch (FF) {}
        }
        return KF
      }

      function EF(FF) {
        if (0 === dF) return;
        const cF = wF(FF, null, 0);
        lF.cssRuleCount += cF, mF > 0 && (lF.nonDeferrableCssRuleCount += cF)
      }

      function gF(FF) {
        mF += 1;
        try {
          return FF()
        } finally {
          mF -= 1
        }
      }

      function WF(FF) {
        dF > 0 && (lF.stylesheetMs += FF)
      }

      function vF(FF) {
        if (0 === dF || null === OF) return !1;
        const cF = lF.cssRuleCount - lF.nonDeferrableCssRuleCount;
        return cF >= OF || cF + function(FF) {
          try {
            const cF = FF && (FF.rules || FF.cssRules);
            if (!cF) return 0;
            const IF = new WeakSet;
            return IF.add(FF), wF(cF, IF, 0)
          } catch (FF) {
            return 0
          }
        }(FF) > OF
      }

      function Fc() {
        const FF = UF;
        return UF = [], FF
      }

      function cc() {
        ZF.failedCount += 1
      }

      function Ic(FF) {
        FF > 0 && (ZF.abandonedCount += FF)
      }

      function Kc(FF) {
        return Kc = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
          return typeof FF
        } : function(FF) {
          return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
        }, Kc(FF)
      }

      function sc(FF, cF, IF) {
        return (cF = function(FF) {
          var cF = function(FF) {
            if ("object" != Kc(FF) || !FF) return FF;
            var cF = FF[Symbol.toPrimitive];
            if (void 0 !== cF) {
              var IF = cF.call(FF, "string");
              if ("object" != Kc(IF)) return IF;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(FF)
          }(FF);
          return "symbol" == Kc(cF) ? cF : cF + ""
        }(cF)) in FF ? Object.defineProperty(FF, cF, {
          value: IF,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : FF[cF] = IF, FF
      }

      function Ac(FF) {
        return FF.nodeType === FF.ELEMENT_NODE
      }

      function uc(FF) {
        const cF = FF && "host" in FF && "mode" in FF && LF.host(FF) || null;
        return Boolean(cF && "shadowRoot" in cF && LF.shadowRoot(cF) === FF)
      }

      function ic(FF) {
        return "[object ShadowRoot]" === {}.toString.call(FF)
      }

      function bc(FF) {
        return FF.includes(" background-clip: text;") && !FF.includes(" -webkit-background-clip: text;") && (FF = FF.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), FF
      }

      function oc(FF) {
        const {
          cssText: cF
        } = FF;
        if (3 > cF.split('"').length) return cF;
        const IF = ["@import", `url(${JSON.stringify(FF.href)})`];
        return "" === FF.layerName ? IF.push("layer") : FF.layerName && IF.push(`layer(${FF.layerName})`), FF.supportsText && IF.push(`supports(${FF.supportsText})`), FF.media.length && IF.push(FF.media.mediaText), IF.join(" ") + ";"
      }
      var rc = 0;

      function Gc(FF) {
        const cF = 0 === rc,
          IF = cF ? CF() : 0;
        rc += 1;
        try {
          const cF = FF.rules || FF.cssRules;
          if (!cF) return null;
          EF(cF);
          let IF = FF.href;
          return !IF && FF.ownerNode && (IF = FF.ownerNode.baseURI), bc(Array.from(cF, (FF => kc(FF, IF))).join(""))
        } catch (FF) {
          return null
        } finally {
          rc -= 1, cF && WF(CF() - IF)
        }
      }

      function kc(FF, cF) {
        if (Yc(FF)) {
          let cF;
          try {
            cF = Gc(FF.styleSheet) || oc(FF)
          } catch (IF) {
            cF = FF.cssText
          }
          try {
            var IF;
            if (cF && (null === (IF = FF.styleSheet) || void 0 === IF ? void 0 : IF.href)) return xc(cF, FF.styleSheet.href)
          } catch (FF) {}
          return cF
        } {
          let IF = FF.cssText;
          return zc(FF) && FF.selectorText.includes(":") && (IF = Qc(IF)), cF ? xc(IF, cF) : IF
        }
      }

      function Qc(FF) {
        return FF.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function Yc(FF) {
        return "styleSheet" in FF
      }

      function zc(FF) {
        return "selectorText" in FF
      }
      var Bc = /^-?[A-Za-z_][\w-]*$/,
        Jc = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var Sc = class {
        constructor() {
          sc(this, "idNodeMap", new Map), sc(this, "nodeMetaMap", new WeakMap)
        }
        getId(FF) {
          var cF, IF;
          return FF && null !== (cF = null === (IF = this.getMeta(FF)) || void 0 === IF ? void 0 : IF.id) && void 0 !== cF ? cF : -1
        }
        NAF(FF) {
          return this.idNodeMap.get(FF) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(FF) {
          return this.nodeMetaMap.get(FF) || null
        }
        removeNodeFromMap(FF) {
          const cF = this.getId(FF);
          if (this.idNodeMap.delete(cF), FF.childNodes && FF.childNodes.forEach((FF => this.removeNodeFromMap(FF))), Ac(FF)) {
            const cF = LF.shadowRoot(FF);
            cF && this.removeNodeFromMap(cF), "IFRAME" === FF.nodeName && FF.contentDocument && this.removeNodeFromMap(FF.contentDocument)
          }
        }
        has(FF) {
          return this.idNodeMap.has(FF)
        }
        hasNode(FF) {
          return this.nodeMetaMap.has(FF)
        }
        add(FF, cF) {
          this.idNodeMap.set(cF.id, FF), this.nodeMetaMap.set(FF, cF)
        }
        replace(FF, cF) {
          const IF = this.NAF(FF);
          if (IF) {
            const FF = this.nodeMetaMap.get(IF);
            FF && this.nodeMetaMap.set(cF, FF)
          }
          this.idNodeMap.set(FF, cF)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function Vc(FF) {
        let {
          element: cF,
          maskInputOptions: IF,
          tagName: KF,
          type: sF,
          value: AF,
          maskInputFn: uF
        } = FF, iF = AF || "";
        const bF = sF && tc(sF);
        return (IF[KF.toLowerCase()] || bF && IF[bF]) && (iF = uF ? uF(iF, cF) : "*".repeat(iF.length)), iF
      }

      function tc(FF) {
        return FF.toLowerCase()
      }
      var Rc = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function pc(FF) {
        let {
          element: cF,
          name: IF,
          value: KF,
          maskAllElementAttributes: sF,
          maskAttributeFn: AF,
          isGenerated: uF = !1
        } = FF;
        return KF ? sF ? uF && Rc.has(tc(IF)) ? KF : "*".repeat(KF.length) : AF ? AF(IF, KF, cF) : KF : KF
      }
      var fc = "__rrweb_original__";

      function Mc(FF) {
        try {
          const cF = FF.type;
          return FF.hasAttribute("data-rr-is-password") ? "password" : cF ? tc(cF) : null
        } catch (FF) {
          return null
        }
      }
      var ec = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        Dc = /^(?:[a-z+]+:)?\/\//i,
        Lc = /^www\..*/i,
        Cc = /^(data:)([^,]*),(.*)/i;

      function xc(FF, cF) {
        return (FF || "").replace(ec, ((FF, IF, KF, sF, AF, uF) => {
          const iF = KF || AF || uF,
            bF = IF || sF || "";
          if (!iF) return FF;
          if (Dc.test(iF) || Lc.test(iF)) return `url(${bF}${iF}${bF})`;
          if (Cc.test(iF)) return `url(${bF}${iF}${bF})`;
          if ("/" === iF[0]) return `url(${bF}${function(FF){let cF="";return cF=FF.indexOf("//")>-1?FF.split("/").slice(0,3).join("/"):FF.split("/")[0],cF=cF.split("?")[0],cF}(cF)+iF}${bF})`;
          const oF = cF.split("/"),
            rF = iF.split("/");
          oF.pop();
          for (const cF of rF) "." !== cF && (".." === cF ? oF.pop() : oF.push(cF));
          return `url(${bF}${oF.join("/")}${bF})`
        }))
      }
      var ac, qc, Pc = new Map,
        Tc = 1,
        dc = new RegExp("[^a-z0-9-_:]");

      function Xc() {
        return Tc++
      }
      var yc = !1,
        lc = /^[^ \t\n\r\u000c]+/,
        Hc = /^[, \t\n\r\u000c]+/,
        Oc = new WeakMap;

      function Uc(FF, cF) {
        return cF && "" !== cF.trim() ? hc(FF, cF) : cF
      }

      function hc(FF, cF) {
        let IF = Oc.get(FF);
        if (IF || (IF = FF.createElement("a"), Oc.set(FF, IF)), cF) {
          if (cF.startsWith("blob:") || cF.startsWith("data:")) return cF
        } else cF = "";
        return IF.setAttribute("href", cF), IF.href
      }

      function mc(FF, cF) {
        return (null == cF ? void 0 : cF.maxBase64ImageLength) ? function(FF, cF) {
          return cF && FF.length > cF ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : FF
        }(FF, cF.maxBase64ImageLength) : FF
      }

      function nc(FF, cF, IF, KF, sF, AF) {
        if (!KF) return KF;
        if ("src" === IF || "href" === IF && ("use" !== cF || "#" !== KF[0])) {
          if ("link" === cF && sF) {
            var uF;
            const FF = null === (uF = sF.sheet) || void 0 === uF ? void 0 : uF.href;
            if (FF) return FF
          }
          const IF = Uc(FF, KF);
          if (IF.startsWith("data:")) {
            if ("img" === cF && sF) {
              let FF = IF;
              return ((null == AF ? void 0 : AF.type) || void 0 !== (null == AF ? void 0 : AF.quality)) && (FF = function(FF, cF, IF, KF) {
                if (1e5 > cF.length) return cF;
                if (!FF.complete || 0 === FF.naturalWidth) return cF;
                if (FF.naturalWidth > 4096 || FF.naturalHeight > 4096) return cF;
                const sF = Pc.get(cF);
                if (sF && sF.type === IF && sF.quality === KF) return sF.result;
                try {
                  const sF = document.createElement("canvas");
                  sF.width = FF.naturalWidth, sF.height = FF.naturalHeight;
                  const AF = sF.getContext("2d");
                  if (!AF) return cF;
                  AF.drawImage(FF, 0, 0);
                  const uF = sF.toDataURL(IF || "image/webp", null != KF ? KF : .4),
                    iF = cF.length > uF.length ? uF : cF;
                  if (Pc.size >= 10) {
                    const FF = Pc.keys().next().value;
                    void 0 !== FF && Pc.delete(FF)
                  }
                  return Pc.set(cF, {
                    type: IF,
                    quality: KF,
                    result: iF
                  }), iF
                } catch (FF) {
                  return cF
                }
              }(sF, IF, AF.type, AF.quality)), mc(FF, AF)
            }
            if ("image" === cF) return mc(IF, AF)
          }
          return IF
        }
        if ("xlink:href" === IF && "#" !== KF[0]) {
          const IF = Uc(FF, KF);
          return "image" === cF && IF.startsWith("data:") ? mc(IF, AF) : IF
        }
        return "background" !== IF || "table" !== cF && "td" !== cF && "th" !== cF ? "srcset" === IF ? function(FF, cF) {
          if ("" === cF.trim()) return cF;
          let IF = 0;

          function KF(FF) {
            let KF;
            const sF = FF.exec(cF.substring(IF));
            return sF ? (KF = sF[0], IF += KF.length, KF) : ""
          }
          const sF = [];
          for (; KF(Hc), cF.length > IF;) {
            let AF = KF(lc);
            if ("," === AF.slice(-1)) AF = Uc(FF, AF.substring(0, AF.length - 1)), sF.push(AF);
            else {
              let KF = "";
              AF = Uc(FF, AF);
              let uF = !1;
              for (;;) {
                const FF = cF.charAt(IF);
                if ("" === FF) {
                  sF.push((AF + KF).trim());
                  break
                }
                if (uF) ")" === FF && (uF = !1);
                else {
                  if ("," === FF) {
                    IF += 1, sF.push((AF + KF).trim());
                    break
                  }
                  "(" === FF && (uF = !0)
                }
                KF += FF, IF += 1
              }
            }
          }
          return sF.join(", ")
        }(FF, KF) : "style" === IF ? xc(KF, hc(FF)) : "object" === cF && "data" === IF ? Uc(FF, KF) : KF : Uc(FF, KF)
      }

      function Zc(FF, cF, IF) {
        return ("video" === FF || "audio" === FF) && "autoplay" === tc(cF)
      }

      function jc(FF) {
        return "string" == typeof FF && tc(FF).split(/\s+/).includes("stylesheet")
      }

      function Nc(FF, cF, IF) {
        if (!FF) return !1;
        if (FF.nodeType !== FF.ELEMENT_NODE) return !!IF && Nc(LF.parentNode(FF), cF, IF);
        for (let KF = FF.classList.length; KF--;)
          if (cF.test(FF.classList[KF])) return !0;
        return !!IF && Nc(LF.parentNode(FF), cF, IF)
      }

      function wc(FF, cF, IF, KF) {
        let sF;
        if (Ac(FF)) {
          if (sF = FF, !LF.childNodes(sF).length) return !1
        } else {
          if (null === LF.parentElement(FF)) return !1;
          sF = LF.parentElement(FF)
        }
        try {
          if ("string" == typeof cF) {
            if (KF) {
              if (sF.closest(`.${cF}`)) return !0
            } else if (sF.classList.contains(cF)) return !0
          } else if (Nc(sF, cF, KF)) return !0;
          if (IF)
            if (KF) {
              if (sF.closest(IF)) return !0
            } else if (sF.matches(IF)) return !0
        } catch (FF) {}
        return !1
      }

      function Ec(FF, cF, IF) {
        const KF = FF.removeEventListener;
        "function" == typeof KF && KF.call(FF, cF, IF)
      }
      var gc = new Map;

      function Wc(FF, cF) {
        return Array.from(FF.styleSheets).find((FF => FF.href === cF))
      }

      function vc(FF) {
        return null == FF ? "" : FF.toLowerCase()
      }
      var FI = !1,
        cI = !1;

      function II(FF, cF) {
        const {
          doc: IF,
          mirror: KF,
          blockClass: sF,
          blockSelector: AF,
          maskTextClass: uF,
          maskTextSelector: iF,
          skipChild: bF = !1,
          inlineStylesheet: oF = !0,
          maskInputOptions: rF = {},
          maskTextFn: GF,
          maskInputFn: kF,
          maskAllElementAttributes: YF = !1,
          maskAttributeFn: zF,
          slimDOMOptions: BF,
          dataURLOptions: JF = {},
          inlineImages: SF = !1,
          recordCanvas: VF = !1,
          canvasMaskingConfigured: tF,
          onSerialize: RF,
          onIframeLoad: pF,
          iframeLoadTimeout: fF = 5e3,
          onIframeListenerRegistered: MF,
          onStylesheetLoad: eF,
          stylesheetLoadTimeout: DF = 5e3,
          keepIframeSrcFn: CF = () => !1,
          newlyAddedElement: xF = !1,
          depth: aF = 0,
          maxDepth: qF = 50
        } = cF;
        let {
          needsMask: PF
        } = cF, {
          preserveWhiteSpace: TF = !0
        } = cF;
        if (aF >= qF) return cI = !0, FI || (FI = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${qF}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        PF || (PF = wc(FF, uF, iF, void 0 === PF)), dF > 0 && (lF.nodeCount += 1);
        const XF = function(FF, cF) {
          const {
            doc: IF,
            mirror: KF,
            blockClass: sF,
            blockSelector: AF,
            needsMask: uF,
            inlineStylesheet: iF,
            maskInputOptions: bF = {},
            maskTextFn: oF,
            maskInputFn: rF,
            maskAllElementAttributes: GF = !1,
            maskAttributeFn: kF,
            dataURLOptions: YF = {},
            inlineImages: zF,
            recordCanvas: BF,
            canvasMaskingConfigured: JF,
            keepIframeSrcFn: SF,
            newlyAddedElement: VF = !1
          } = cF, tF = function(FF, cF) {
            if (!cF.hasNode(FF)) return;
            const IF = cF.getId(FF);
            return 1 === IF ? void 0 : IF
          }(IF, KF);
          switch (FF.nodeType) {
            case FF.DOCUMENT_NODE:
              return "CSS1Compat" !== FF.compatMode ? {
                type: QF.Document,
                childNodes: [],
                compatMode: FF.compatMode
              } : {
                type: QF.Document,
                childNodes: []
              };
            case FF.DOCUMENT_TYPE_NODE:
              return {
                type: QF.DocumentType, name: FF.name, publicId: FF.publicId, systemId: FF.systemId, rootId: tF
              };
            case FF.ELEMENT_NODE:
              return function(FF, cF) {
                const {
                  doc: IF,
                  blockClass: KF,
                  blockSelector: sF,
                  inlineStylesheet: AF,
                  maskInputOptions: uF = {},
                  maskInputFn: iF,
                  maskAllElementAttributes: bF = !1,
                  maskAttributeFn: oF,
                  dataURLOptions: rF = {},
                  inlineImages: GF,
                  recordCanvas: kF,
                  canvasMaskingConfigured: YF,
                  keepIframeSrcFn: zF,
                  newlyAddedElement: BF = !1,
                  rootId: JF
                } = cF, SF = function(FF, cF, IF) {
                  try {
                    if ("string" == typeof cF) {
                      if (FF.classList.contains(cF)) return !0
                    } else
                      for (let IF = FF.classList.length; IF--;)
                        if (cF.test(FF.classList[IF])) return !0;
                    if (IF) return FF.matches(IF)
                  } catch (FF) {}
                  return !1
                }(FF, KF, sF), VF = function(FF) {
                  if (FF instanceof HTMLFormElement) return "form";
                  const cF = tc(FF.tagName);
                  return dc.test(cF) ? "div" : cF
                }(FF), tF = new Set;
                let RF = {};
                const pF = FF.attributes.length;
                for (let QF = 0; pF > QF; QF++) {
                  const cF = FF.attributes[QF];
                  Zc(VF, cF.name) || (RF[cF.name] = nc(IF, VF, tc(cF.name), cF.value, FF, rF))
                }
                if ("link" === VF && AF && !SF && jc(RF.rel)) {
                  let cF = FF.sheet;
                  if (!cF) {
                    const KF = function(FF) {
                      return FF.href
                    }(FF);
                    KF && (cF = Wc(IF, KF), !cF && KF.includes(".css")) && (cF = Wc(IF, window.location.origin + "/" + KF.replace(window.location.href, "")))
                  }
                  let KF = null;
                  cF && (vF(cF) ? dF > 0 && (UF.push(FF), hF += 1) : KF = Gc(cF)), KF && (delete RF.rel, delete RF.href, RF._cssText = KF)
                }
                var fF;
                if ("style" === VF && FF.sheet && !(FF.innerText || LF.textContent(FF) || "").trim().length) {
                  const cF = gF((() => Gc(FF.sheet)));
                  cF && (RF._cssText = cF)
                }
                if ("input" === VF || "textarea" === VF || "select" === VF) {
                  const cF = FF.value,
                    IF = FF.checked;
                  "radio" !== RF.type && "checkbox" !== RF.type && "submit" !== RF.type && "button" !== RF.type && cF ? RF.value = Vc({
                    element: FF,
                    type: Mc(FF),
                    tagName: VF,
                    value: cF,
                    maskInputOptions: uF,
                    maskInputFn: iF
                  }) : IF && (RF.checked = IF)
                }
                if ("option" === VF && (FF.selected && !uF.select ? RF.selected = !0 : delete RF.selected), "dialog" === VF && FF.open) {
                  try {
                    RF.rr_open_mode = FF.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (FF) {
                    RF.rr_open_mode = "modal", RF.ph_rr_could_not_detect_modal = !0
                  }
                  tF.add("rr_open_mode")
                }
                if ("canvas" === VF && kF && !(null == YF ? void 0 : YF())) try {
                  if ("2d" === FF.__context)(function(FF) {
                    const cF = FF.getContext("2d");
                    if (!cF) return !0;
                    for (let IF = 0; FF.width > IF; IF += 50)
                      for (let KF = 0; FF.height > KF; KF += 50) {
                        const sF = cF.getImageData,
                          AF = fc in sF ? sF[fc] : sF;
                        let uF;
                        try {
                          uF = AF.call(cF, IF, KF, Math.min(50, FF.width - IF), Math.min(50, FF.height - KF))
                        } catch (FF) {
                          return !1
                        }
                        if (new Uint32Array(uF.data.buffer).some((FF => 0 !== FF))) return !1
                      }
                    return !0
                  })(FF) || (RF.rr_dataURL = FF.toDataURL(rF.type, rF.quality));
                  else if (!("__context" in FF)) {
                    const cF = FF.toDataURL(rF.type, rF.quality),
                      KF = IF.createElement("canvas");
                    KF.width = FF.width, KF.height = FF.height, cF !== KF.toDataURL(rF.type, rF.quality) && (RF.rr_dataURL = cF)
                  }
                } catch (FF) {
                  "SecurityError" === (null == (fF = FF) ? void 0 : fF.name) ? yc || (yc = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", fF)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", fF)
                }
                let MF, eF = !1;
                if ("img" === VF && GF) {
                  ac || (ac = IF.createElement("canvas"), qc = ac.getContext("2d"));
                  const cF = FF,
                    KF = cF.currentSrc || cF.getAttribute("src") || "<unknown-src>",
                    sF = cF.crossOrigin,
                    AF = (cF, IF) => eF ? pc({
                      element: FF,
                      name: cF,
                      value: IF,
                      maskAllElementAttributes: bF,
                      maskAttributeFn: oF
                    }) : IF,
                    uF = () => {
                      Ec(cF, "load", uF);
                      try {
                        ac.width = cF.naturalWidth, ac.height = cF.naturalHeight, qc.drawImage(cF, 0, 0);
                        const FF = ac.toDataURL(rF.type, rF.quality);
                        RF.rr_dataURL = AF("rr_dataURL", FF)
                      } catch (FF) {
                        if ("anonymous" !== cF.crossOrigin) return cF.crossOrigin = "anonymous", void(cF.complete && 0 !== cF.naturalWidth ? uF() : cF.addEventListener("load", uF));
                        console.warn(`Cannot inline img src=${KF}! Error: ${FF}`)
                      }
                      "anonymous" === cF.crossOrigin && (sF ? RF.crossOrigin = AF("crossOrigin", sF) : cF.removeAttribute("crossorigin"))
                    };
                  cF.complete && 0 !== cF.naturalWidth ? uF() : cF.addEventListener("load", uF)
                }
                if ("audio" === VF || "video" === VF) {
                  const cF = RF;
                  cF.rr_mediaState = FF.paused ? "paused" : "played", tF.add("rr_mediaState"), cF.rr_mediaCurrentTime = FF.currentTime, cF.rr_mediaPlaybackRate = FF.playbackRate, cF.rr_mediaMuted = FF.muted, cF.rr_mediaLoop = FF.loop, cF.rr_mediaVolume = FF.volume
                }
                if (BF || (FF.scrollLeft && (RF.rr_scrollLeft = FF.scrollLeft), FF.scrollTop && (RF.rr_scrollTop = FF.scrollTop)), SF) {
                  var DF, CF, xF;
                  const {
                    width: cF,
                    height: KF,
                    left: sF,
                    top: AF
                  } = FF.getBoundingClientRect(), uF = null === (DF = IF.defaultView) || void 0 === DF ? void 0 : DF.getComputedStyle(FF);
                  RF = {
                    class: RF.class,
                    rr_width: `${cF}px`,
                    rr_height: `${KF}px`,
                    rr_left: `${Math.floor(sF+((null===(CF=IF.defaultView)||void 0===CF?void 0:CF.scrollX)||0))}px`,
                    rr_top: `${Math.floor(AF+((null===(xF=IF.defaultView)||void 0===xF?void 0:xF.scrollY)||0))}px`
                  }, tF.add("rr_width"), tF.add("rr_height"), tF.add("rr_left"), tF.add("rr_top"), uF && (RF.rr_position = uF.position || "static", tF.add("rr_position"), uF.transform && "none" !== uF.transform && (RF.rr_transform = uF.transform, tF.add("rr_transform")), uF.display && uF.display.startsWith("inline") && (RF.rr_display = uF.display, tF.add("rr_display")))
                }
                if ("iframe" !== VF || zF(RF.src) || (FF.contentDocument || (RF.rr_src = RF.src), delete RF.src), bF || oF)
                  for (const [QF, LF] of Object.entries(RF)) "string" != typeof LF && null !== LF || (RF[QF] = pc({
                    element: FF,
                    name: QF,
                    value: LF,
                    maskAllElementAttributes: bF,
                    maskAttributeFn: oF,
                    isGenerated: tF.has(QF)
                  }));
                eF = !0;
                try {
                  customElements.get(VF) && (MF = !0)
                } catch (FF) {}
                return {
                  type: QF.Element,
                  tagName: VF,
                  attributes: RF,
                  childNodes: [],
                  isSVG: (aF = FF, Boolean("svg" === aF.tagName || aF.ownerSVGElement) || void 0),
                  needBlock: SF,
                  rootId: JF,
                  isCustom: MF
                };
                var aF
              }(FF, {
                doc: IF,
                blockClass: sF,
                blockSelector: AF,
                inlineStylesheet: iF,
                maskInputOptions: bF,
                maskInputFn: rF,
                maskAllElementAttributes: GF,
                maskAttributeFn: kF,
                dataURLOptions: YF,
                inlineImages: zF,
                recordCanvas: BF,
                canvasMaskingConfigured: JF,
                keepIframeSrcFn: SF,
                newlyAddedElement: VF,
                rootId: tF
              });
            case FF.TEXT_NODE:
              return function(FF, cF) {
                const {
                  needsMask: IF,
                  maskTextFn: KF,
                  rootId: sF
                } = cF, AF = LF.parentNode(FF), uF = AF && AF.tagName;
                let iF = LF.textContent(FF);
                const bF = "STYLE" === uF || void 0,
                  oF = "SCRIPT" === uF || void 0;
                if (bF && iF) {
                  try {
                    var rF;
                    if (FF.nextSibling || FF.previousSibling);
                    else if (vF(AF.sheet));
                    else if (null === (rF = AF.sheet) || void 0 === rF ? void 0 : rF.cssRules) {
                      const FF = Gc(AF.sheet);
                      FF && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(FF) && (iF = FF)
                    }
                  } catch (cF) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${cF}`, FF)
                  }
                  iF = xc(iF, hc(cF.doc))
                }
                return oF && (iF = "SCRIPT_PLACEHOLDER"), !bF && !oF && iF && IF && (iF = KF ? KF(iF, LF.parentElement(FF)) : iF.replace(/[\S]/g, "*")), {
                  type: QF.Text,
                  textContent: iF || "",
                  isStyle: bF,
                  rootId: sF
                }
              }(FF, {
                doc: IF,
                needsMask: uF,
                maskTextFn: oF,
                rootId: tF
              });
            case FF.CDATA_SECTION_NODE:
              return {
                type: QF.CDATA, textContent: "", rootId: tF
              };
            case FF.COMMENT_NODE:
              return {
                type: QF.Comment, textContent: LF.textContent(FF) || "", rootId: tF
              };
            default:
              return !1
          }
        }(FF, {
          doc: IF,
          mirror: KF,
          blockClass: sF,
          blockSelector: AF,
          needsMask: PF,
          inlineStylesheet: oF,
          maskInputOptions: rF,
          maskTextFn: GF,
          maskInputFn: kF,
          maskAllElementAttributes: YF,
          maskAttributeFn: zF,
          dataURLOptions: JF,
          inlineImages: SF,
          recordCanvas: VF,
          canvasMaskingConfigured: tF,
          keepIframeSrcFn: CF,
          newlyAddedElement: xF
        });
        if (!XF) return console.warn(FF, "not serialized"), null;
        let yF;
        yF = KF.hasNode(FF) ? KF.getId(FF) : function(FF, cF) {
          if (cF.comment && FF.type === QF.Comment) return !0;
          if (FF.type === QF.Element) {
            if (cF.script && ("script" === FF.tagName || "link" === FF.tagName && ("preload" === FF.attributes.rel && "script" === FF.attributes.as || "modulepreload" === FF.attributes.rel) || "link" === FF.tagName && "prefetch" === FF.attributes.rel && "string" == typeof FF.attributes.href && "js" === function(FF) {
                var cF;
                let IF;
                try {
                  IF = new URL(FF, window.location.href)
                } catch (FF) {
                  return null
                }
                const KF = IF.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (cF = null == KF ? void 0 : KF[1]) && void 0 !== cF ? cF : null
              }(FF.attributes.href))) return !0;
            if (cF.headFavicon && ("link" === FF.tagName && "shortcut icon" === FF.attributes.rel || "meta" === FF.tagName && (vc(FF.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === vc(FF.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(vc(FF.attributes.rel))))) return !0;
            if ("meta" === FF.tagName) {
              if (cF.headMetaDescKeywords && vc(FF.attributes.name).match(/^description|keywords$/)) return !0;
              if (cF.headMetaSocial && (vc(FF.attributes.property).match(/^(og|twitter|fb):/) || vc(FF.attributes.name).match(/^(og|twitter):/) || "pinterest" === vc(FF.attributes.name))) return !0;
              if (cF.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(vc(FF.attributes.name))) return !0;
              if (cF.headMetaHttpEquiv && void 0 !== FF.attributes["http-equiv"]) return !0;
              if (cF.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(vc(FF.attributes.name)) || vc(FF.attributes.property).match(/^article:/) || vc(FF.attributes.property).match(/^product:/))) return !0;
              if (cF.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(vc(FF.attributes.name))) return !0
            }
          }
          return !1
        }(XF, BF) || !TF && XF.type === QF.Text && !XF.isStyle && !XF.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Xc();
        const HF = Object.assign(XF, {
          id: yF
        });
        if (KF.add(FF, HF), -2 === yF) return null;
        RF && RF(FF);
        let OF = !bF;
        if (HF.type === QF.Element) {
          OF = OF && !HF.needBlock, delete HF.needBlock;
          const cF = LF.shadowRoot(FF);
          cF && ic(cF) && (HF.isShadowHost = !0)
        }
        if ((HF.type === QF.Document || HF.type === QF.Element) && OF) {
          BF.headWhitespace && HF.type === QF.Element && "head" === HF.tagName && (TF = !1);
          const cF = {
            doc: IF,
            mirror: KF,
            blockClass: sF,
            blockSelector: AF,
            needsMask: PF,
            maskTextClass: uF,
            maskTextSelector: iF,
            skipChild: bF,
            inlineStylesheet: oF,
            maskInputOptions: rF,
            maskTextFn: GF,
            maskInputFn: kF,
            maskAllElementAttributes: YF,
            maskAttributeFn: zF,
            slimDOMOptions: BF,
            dataURLOptions: JF,
            inlineImages: SF,
            recordCanvas: VF,
            canvasMaskingConfigured: tF,
            preserveWhiteSpace: TF,
            onSerialize: RF,
            onIframeLoad: pF,
            iframeLoadTimeout: fF,
            onIframeListenerRegistered: MF,
            onStylesheetLoad: eF,
            stylesheetLoadTimeout: DF,
            keepIframeSrcFn: CF,
            depth: aF + 1,
            maxDepth: qF
          };
          if (HF.type === QF.Element && "textarea" === HF.tagName && void 0 !== HF.attributes.value);
          else
            for (const IF of Array.from(LF.childNodes(FF))) {
              const FF = II(IF, cF);
              FF && HF.childNodes.push(FF)
            }
          let xF = null;
          if (Ac(FF) && (xF = LF.shadowRoot(FF)))
            for (const FF of Array.from(LF.childNodes(xF))) {
              const IF = II(FF, cF);
              IF && (ic(xF) && (IF.isShadow = !0), HF.childNodes.push(IF))
            }
        }
        const mF = LF.parentNode(FF);
        if (mF && uc(mF) && ic(mF) && (HF.isShadow = !0), HF.type === QF.Element && "iframe" === HF.tagName) {
          const cF = function(FF, cF, IF) {
            const KF = () => {},
              sF = FF.contentWindow;
            if (!sF) return KF;
            let AF;
            try {
              AF = sF.document.readyState
            } catch (FF) {
              return KF
            }
            const uF = () => cF();
            if ("complete" !== AF) {
              let KF = !1,
                sF = null;
              const AF = () => {
                  KF || (KF = !0, null !== sF && (clearTimeout(sF), sF = null), Ec(FF, "load", iF), FF.addEventListener("load", uF), cF())
                },
                iF = () => AF();
              return sF = setTimeout(AF, IF), FF.addEventListener("load", iF), () => {
                null !== sF && (clearTimeout(sF), sF = null), KF ? Ec(FF, "load", uF) : (KF = !0, Ec(FF, "load", iF))
              }
            }
            const iF = "about:blank";
            let bF;
            try {
              bF = sF.location.href
            } catch (FF) {
              return KF
            }
            if (bF !== iF || FF.src === iF || "" === FF.src) {
              const IF = setTimeout(cF, 0);
              return FF.addEventListener("load", uF), () => {
                clearTimeout(IF), Ec(FF, "load", uF)
              }
            }
            return FF.addEventListener("load", uF), () => {
              Ec(FF, "load", uF)
            }
          }(FF, (() => {
            const cF = FF.contentDocument;
            if (cF && pF) {
              const IF = II(cF, {
                doc: cF,
                mirror: KF,
                blockClass: sF,
                blockSelector: AF,
                needsMask: PF,
                maskTextClass: uF,
                maskTextSelector: iF,
                skipChild: !1,
                inlineStylesheet: oF,
                maskInputOptions: rF,
                maskTextFn: GF,
                maskInputFn: kF,
                maskAllElementAttributes: YF,
                maskAttributeFn: zF,
                slimDOMOptions: BF,
                dataURLOptions: JF,
                inlineImages: SF,
                recordCanvas: VF,
                canvasMaskingConfigured: tF,
                preserveWhiteSpace: TF,
                onSerialize: RF,
                onIframeLoad: pF,
                iframeLoadTimeout: fF,
                onIframeListenerRegistered: MF,
                onStylesheetLoad: eF,
                stylesheetLoadTimeout: DF,
                keepIframeSrcFn: CF,
                depth: aF + 1,
                maxDepth: qF
              });
              IF && pF(FF, IF)
            }
          }), fF);
          null == MF || MF(FF, cF)
        }
        return HF.type === QF.Element && "link" === HF.tagName && jc(HF.attributes.rel) && function(cF, bF, QF) {
          if (gc.has(cF)) return;
          let MF;
          try {
            MF = cF.sheet
          } catch (FF) {
            return
          }
          if (MF) return;
          const LF = new AbortController;
          let xF = !1;
          const dF = () => {
              if (!xF) {
                xF = !0;
                try {
                  (() => {
                    if (eF) {
                      const cF = II(FF, {
                        doc: IF,
                        mirror: KF,
                        blockClass: sF,
                        blockSelector: AF,
                        needsMask: PF,
                        maskTextClass: uF,
                        maskTextSelector: iF,
                        skipChild: !1,
                        inlineStylesheet: oF,
                        maskInputOptions: rF,
                        maskTextFn: GF,
                        maskInputFn: kF,
                        maskAllElementAttributes: YF,
                        maskAttributeFn: zF,
                        slimDOMOptions: BF,
                        dataURLOptions: JF,
                        inlineImages: SF,
                        recordCanvas: VF,
                        canvasMaskingConfigured: tF,
                        preserveWhiteSpace: TF,
                        onSerialize: RF,
                        onIframeLoad: pF,
                        iframeLoadTimeout: fF,
                        onStylesheetLoad: eF,
                        stylesheetLoadTimeout: DF,
                        keepIframeSrcFn: CF,
                        depth: aF,
                        maxDepth: qF
                      });
                      cF && eF(FF, cF)
                    }
                  })()
                } finally {
                  gc.delete(cF), LF.abort()
                }
              }
            },
            XF = setTimeout(dF, QF);
          LF.signal.addEventListener("abort", (() => clearTimeout(XF)), {
            once: !0
          }), cF.addEventListener("load", dF, {
            signal: LF.signal,
            once: !0
          }), gc.set(cF, LF)
        }(FF, 0, DF), HF
      }

      function KI(FF) {
        return !0 === FF || "all" === FF ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === FF,
          headMetaDescKeywords: "all" === FF,
          headTitleMutations: "all" === FF
        } : !1 === FF ? {} : FF
      }
      var sI = class FF {
        constructor() {
          sc(this, "parentElement", null), sc(this, "parentNode", null), sc(this, "ownerDocument", void 0), sc(this, "firstChild", null), sc(this, "lastChild", null), sc(this, "previousSibling", null), sc(this, "nextSibling", null), sc(this, "ELEMENT_NODE", 1), sc(this, "TEXT_NODE", 3), sc(this, "nodeType", void 0), sc(this, "nodeName", void 0), sc(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const FF = [];
          let cF = this.firstChild;
          for (; cF;) FF.push(cF), cF = cF.nextSibling;
          return FF
        }
        contains(cF) {
          if (!(cF instanceof FF)) return !1;
          if (cF.ownerDocument !== this.ownerDocument) return !1;
          if (cF === this) return !0;
          for (; cF.parentNode;) {
            if (cF.parentNode === this) return !0;
            cF = cF.parentNode
          }
          return !1
        }
        appendChild(FF) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(FF, cF) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(FF) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function AI(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const KF = {
          capture: !0,
          passive: !0
        };
        return IF.addEventListener(FF, cF, KF), () => uI(IF, FF, cF, KF)
      }

      function uI(FF, cF, IF, KF) {
        iI((() => {
          const sF = FF.removeEventListener;
          "function" == typeof sF && (void 0 !== KF ? sF.call(FF, cF, IF, KF) : sF.call(FF, cF, IF))
        }))
      }

      function iI(FF) {
        try {
          FF()
        } catch (FF) {
          if (!(FF instanceof DOMException && "SecurityError" === FF.name)) throw FF
        }
      }

      function bI(FF) {
        FF.forEach((FF => {
          if ("function" == typeof FF) try {
            FF()
          } catch (FF) {}
        }))
      }
      var oI = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        rI = {
          map: {},
          getId: () => (console.warn(oI), -1),
          NAF: () => (console.warn(oI), null),
          removeNodeFromMap() {
            console.warn(oI)
          },
          has: () => (console.warn(oI), !1),
          reset() {
            console.warn(oI)
          }
        };

      function GI(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          KF = null,
          sF = 0;
        return function() {
          for (var AF = arguments.length, uF = new Array(AF), iF = 0; iF < AF; iF++) uF[iF] = arguments[iF];
          const bF = Date.now();
          sF || !1 !== IF.leading || (sF = bF);
          const oF = cF - (bF - sF),
            rF = this;
          0 >= oF || oF > cF ? (KF && (clearTimeout(KF), KF = null), sF = bF, FF.apply(rF, uF)) : KF || !1 === IF.trailing || (KF = setTimeout((() => {
            sF = !1 === IF.leading ? 0 : Date.now(), KF = null, FF.apply(rF, uF)
          }), oF))
        }
      }

      function kI(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const AF = sF.Object.getOwnPropertyDescriptor(FF, cF),
          uF = () => kI(FF, cF, AF || {}, !0);
        if (KF) return sF.Object.defineProperty(FF, cF, IF), uF;
        const iF = function(FF) {
          let cF = "function" == typeof FF.setTimeout ? FF.setTimeout : void 0;
          try {
            var IF, KF;
            const sF = null === (IF = FF.Zone) || void 0 === IF || null === (KF = IF.__symbol__) || void 0 === KF ? void 0 : KF.call(IF, "setTimeout"),
              AF = sF ? FF[sF] : void 0;
            "function" == typeof AF && (cF = AF)
          } catch (FF) {}
          if (!cF) return () => {};
          const sF = cF;
          return cF => {
            try {
              sF.call(FF, cF, 0)
            } catch (FF) {}
          }
        }(sF);
        return sF.Object.defineProperty(FF, cF, {
          set(FF) {
            if (iF((() => {
                try {
                  IF.set.call(this, FF)
                } catch (FF) {}
              })), AF && AF.set) {
              if (AF.get) try {
                AF.get.call(this)
              } catch (FF) {
                return
              }
              AF.set.call(this, FF)
            }
          }
        }), uF
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (rI = new Proxy(rI, {
        get: (FF, cF, IF) => ("map" === cF && console.warn(oI), Reflect.get(FF, cF, IF))
      }));
      var QI = Date.now;

      function YI(FF) {
        var cF, IF, KF, sF;
        const AF = FF.document;
        return {
          left: AF.scrollingElement ? AF.scrollingElement.scrollLeft : void 0 !== FF.pageXOffset ? FF.pageXOffset : AF.documentElement.scrollLeft || (null == AF ? void 0 : AF.body) && (null === (cF = LF.parentElement(AF.body)) || void 0 === cF ? void 0 : cF.scrollLeft) || (null == AF || null === (IF = AF.body) || void 0 === IF ? void 0 : IF.scrollLeft) || 0,
          top: AF.scrollingElement ? AF.scrollingElement.scrollTop : void 0 !== FF.pageYOffset ? FF.pageYOffset : (null == AF ? void 0 : AF.documentElement.scrollTop) || (null == AF ? void 0 : AF.body) && (null === (KF = LF.parentElement(AF.body)) || void 0 === KF ? void 0 : KF.scrollTop) || (null == AF || null === (sF = AF.body) || void 0 === sF ? void 0 : sF.scrollTop) || 0
        }
      }

      function zI() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function BI() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function JI(FF) {
        return FF ? FF.nodeType === FF.ELEMENT_NODE ? FF : LF.parentElement(FF) : null
      }

      function SI(FF, cF, IF, KF) {
        if (!FF) return !1;
        const sF = JI(FF);
        if (!sF) return !1;
        try {
          if ("string" == typeof cF) {
            if (sF.classList.contains(cF)) return !0;
            if (KF && null !== sF.closest("." + cF)) return !0
          } else if (Nc(sF, cF, KF)) return !0
        } catch (FF) {}
        if (IF) {
          if (sF.matches(IF)) return !0;
          if (KF && null !== sF.closest(IF)) return !0
        }
        return !1
      }

      function VI(FF, cF, IF) {
        return !("TITLE" !== FF.tagName || !IF.headTitleMutations) || -2 === cF.getId(FF)
      }

      function tI(FF, cF) {
        if (uc(FF)) return !1;
        const IF = cF.getId(FF);
        if (!cF.has(IF)) return !0;
        const KF = LF.parentNode(FF);
        return (!KF || KF.nodeType !== FF.DOCUMENT_NODE) && (!KF || tI(KF, cF))
      }

      function RI(FF) {
        return Boolean(FF.changedTouches)
      }

      function pI(FF, cF) {
        return Boolean("IFRAME" === FF.nodeName && cF.getMeta(FF))
      }

      function fI(FF, cF) {
        return Boolean("LINK" === FF.nodeName && FF.nodeType === FF.ELEMENT_NODE && FF.getAttribute && "stylesheet" === FF.getAttribute("rel") && cF.getMeta(FF))
      }

      function MI(FF) {
        return !!FF && (FF instanceof sI && "shadowRoot" in FF ? Boolean(FF.shadowRoot) : Boolean(LF.shadowRoot(FF)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (QI = () => (new Date).getTime());
      var eI = class {
        constructor() {
          sc(this, "id", 1), sc(this, "styleIDMap", new WeakMap), sc(this, "idStyleMap", new Map)
        }
        getId(FF) {
          var cF;
          return null !== (cF = this.styleIDMap.get(FF)) && void 0 !== cF ? cF : -1
        }
        has(FF) {
          return this.styleIDMap.has(FF)
        }
        add(FF, cF) {
          if (this.has(FF)) return this.getId(FF);
          let IF;
          return IF = void 0 === cF ? this.id++ : cF, this.styleIDMap.set(FF, IF), this.idStyleMap.set(IF, FF), IF
        }
        getStyle(FF) {
          return this.idStyleMap.get(FF) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function DI(FF) {
        var cF;
        let IF = null;
        return "getRootNode" in FF && (null === (cF = LF.getRootNode(FF)) || void 0 === cF ? void 0 : cF.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && LF.host(LF.getRootNode(FF)) && (IF = LF.host(LF.getRootNode(FF))), IF
      }

      function LI(FF) {
        const cF = FF.ownerDocument;
        if (!cF) return !1;
        if (LF.contains(cF, FF)) return !0;
        const IF = LF.isConnected(FF);
        return "boolean" == typeof IF ? IF : function(FF) {
          const cF = FF.ownerDocument;
          if (!cF) return !1;
          const IF = function(FF) {
            let cF, IF = FF;
            for (; cF = DI(IF);) IF = cF;
            return IF
          }(FF);
          return LF.contains(cF, IF)
        }(FF)
      }

      function CI(FF) {
        return "__ln" in FF
      }
      var xI, aI = class {
          constructor() {
            sc(this, "length", 0), sc(this, "head", null), sc(this, "tail", null)
          }
          get(FF) {
            if (FF >= this.length) throw new Error("Position outside of list range");
            let cF = this.head;
            for (let IF = 0; FF > IF; IF++) cF = (null == cF ? void 0 : cF.next) || null;
            return cF
          }
          addNode(FF) {
            const cF = {
              value: FF,
              previous: null,
              next: null
            };
            if (FF.__ln = cF, FF.previousSibling && CI(FF.previousSibling)) {
              const IF = FF.previousSibling.__ln.next;
              cF.next = IF, cF.previous = FF.previousSibling.__ln, FF.previousSibling.__ln.next = cF, IF && (IF.previous = cF)
            } else if (FF.nextSibling && CI(FF.nextSibling) && FF.nextSibling.__ln.previous) {
              const IF = FF.nextSibling.__ln.previous;
              cF.previous = IF, cF.next = FF.nextSibling.__ln, FF.nextSibling.__ln.previous = cF, IF && (IF.next = cF)
            } else this.head && (this.head.previous = cF), cF.next = this.head, this.head = cF;
            null === cF.next && (this.tail = cF), this.length++
          }
          removeNode(FF) {
            const cF = FF.__ln;
            this.head && (cF.previous ? (cF.previous.next = cF.next, cF.next ? cF.next.previous = cF.previous : this.tail = cF.previous) : (this.head = cF.next, this.head ? this.head.previous = null : this.tail = null), FF.__ln && delete FF.__ln, this.length--)
          }
        },
        qI = (FF, cF) => `${FF}@${cF}`,
        PI = class {
          constructor() {
            sc(this, "frozen", !1), sc(this, "locked", !1), sc(this, "texts", []), sc(this, "attributes", []), sc(this, "attributeMap", new WeakMap), sc(this, "generatedAttributes", new WeakMap), sc(this, "removes", []), sc(this, "mapRemoves", new Set), sc(this, "movedMap", {}), sc(this, "addedSet", new Set), sc(this, "movedSet", new Set), sc(this, "droppedSet", new Set), sc(this, "removesSubTreeCache", new Set), sc(this, "mutationCb", void 0), sc(this, "blockClass", void 0), sc(this, "blockSelector", void 0), sc(this, "maskTextClass", void 0), sc(this, "maskTextSelector", void 0), sc(this, "inlineStylesheet", void 0), sc(this, "maskInputOptions", void 0), sc(this, "maskTextFn", void 0), sc(this, "maskInputFn", void 0), sc(this, "maskAllElementAttributes", void 0), sc(this, "maskAttributeFn", void 0), sc(this, "keepIframeSrcFn", void 0), sc(this, "recordCanvas", void 0), sc(this, "canvasMaskingConfigured", void 0), sc(this, "inlineImages", void 0), sc(this, "slimDOMOptions", void 0), sc(this, "dataURLOptions", void 0), sc(this, "doc", void 0), sc(this, "mirror", void 0), sc(this, "iframeManager", void 0), sc(this, "stylesheetManager", void 0), sc(this, "shadowDomManager", void 0), sc(this, "canvasManager", void 0), sc(this, "processedNodeManager", void 0), sc(this, "unattachedDoc", void 0), sc(this, "canvasManagerReleased", !1), sc(this, "processMutations", (FF => {
              FF.forEach(this.processMutation), this.emit()
            })), sc(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const FF = CF(),
                cF = PF();
              try {
                this.processBufferedMutations()
              } finally {
                IF = CF() - FF, KF = cF, dF > 0 || TF(IF, null != KF ? KF : xF) || IF > nF.slowestBatchMs && (nF.slowestBatchMs = IF)
              }
              var IF, KF
            })), sc(this, "processBufferedMutations", (() => {
              const FF = [],
                cF = new Set,
                IF = new aI,
                KF = FF => {
                  let cF = FF,
                    IF = -2;
                  for (; - 2 === IF;) cF = cF && cF.nextSibling, IF = cF && this.mirror.getId(cF);
                  return IF
                };
              let sF;
              const AF = AF => {
                var uF;
                const iF = LF.parentNode(AF);
                if (!iF || !LI(AF) || "TEXTAREA" === iF.tagName) return;
                if (this.isBlockedAtEmission(iF)) return;
                const bF = uc(iF) ? this.mirror.getId(DI(AF)) : this.mirror.getId(iF),
                  oF = KF(AF);
                if (-1 === bF || -1 === oF) return IF.addNode(AF);
                null !== (uF = sF) && void 0 !== uF || (sF = {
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
                  onSerialize: FF => {
                    pI(FF, this.mirror) && this.iframeManager.addIframe(FF), fI(FF, this.mirror) && this.stylesheetManager.trackLinkElement(FF), MI(FF) && !SI(FF, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(LF.shadowRoot(FF), this.doc)
                  },
                  onIframeLoad: (FF, cF) => {
                    this.iframeManager.attachIframe(FF, cF), this.shadowDomManager.observeAttachShadow(FF)
                  },
                  onIframeListenerRegistered: (FF, cF) => {
                    this.iframeManager.registerLoadListenerDisposer(FF, cF)
                  },
                  onStylesheetLoad: (FF, cF) => {
                    this.stylesheetManager.attachLinkElement(FF, cF)
                  }
                });
                const rF = II(AF, sF);
                rF && (FF.push({
                  parentId: bF,
                  nextId: oF,
                  node: rF
                }), cF.add(rF.id))
              };
              for (const bF of this.mapRemoves) this.mapRemoves.delete(bF), this.mirror.removeNodeFromMap(bF);
              for (const bF of this.movedSet) dI(this.removesSubTreeCache, bF) && !this.movedSet.has(LF.parentNode(bF)) || AF(bF);
              for (const bF of this.addedSet) XI(this.droppedSet, bF) || dI(this.removesSubTreeCache, bF) ? XI(this.movedSet, bF) ? AF(bF) : this.droppedSet.add(bF) : AF(bF);
              let uF = null;
              for (; IF.length;) {
                let FF = null;
                if (uF) {
                  const cF = this.mirror.getId(LF.parentNode(uF.value)),
                    IF = KF(uF.value); - 1 !== cF && -1 !== IF && (FF = uF)
                }
                if (!FF) {
                  let cF = IF.tail;
                  for (; cF;) {
                    const IF = cF;
                    if (cF = cF.previous, IF) {
                      const cF = this.mirror.getId(LF.parentNode(IF.value));
                      if (-1 === KF(IF.value)) continue;
                      if (-1 !== cF) {
                        FF = IF;
                        break
                      } {
                        const cF = LF.parentNode(IF.value);
                        if (cF && cF.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const KF = LF.host(cF);
                          if (-1 !== this.mirror.getId(KF)) {
                            FF = IF;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!FF) {
                  for (; IF.head;) IF.removeNode(IF.head.value);
                  break
                }
                uF = FF.previous, IF.removeNode(FF.value), AF(FF.value)
              }
              const iF = {
                texts: this.texts.filter((FF => !this.isBlockedAtEmission(FF.node))).map((FF => {
                  const cF = FF.node,
                    IF = LF.parentNode(cF);
                  return IF && "TEXTAREA" === IF.tagName && this.genTextAreaValueMutation(IF), {
                    id: this.mirror.getId(cF),
                    value: FF.value
                  }
                })).filter((FF => !cF.has(FF.id))).filter((FF => this.mirror.has(FF.id))),
                attributes: this.attributes.filter((FF => !this.isBlockedAtEmission(FF.node))).map((FF => {
                  const {
                    attributes: cF
                  } = FF;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof cF.style) {
                    const IF = JSON.stringify(FF.styleDiff),
                      KF = JSON.stringify(FF._unchangedStyles);
                    cF.style.length > IF.length && (IF + KF).split("var(").length === cF.style.split("var(").length && (cF.style = FF.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [KF, sF] of Object.entries(cF))
                      if ("string" == typeof sF || null === sF) {
                        var IF;
                        cF[KF] = pc({
                          element: FF.node,
                          name: KF,
                          value: sF,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (IF = this.generatedAttributes.get(FF.node)) || void 0 === IF ? void 0 : IF.has(KF)
                        })
                      } return {
                    id: this.mirror.getId(FF.node),
                    attributes: cF
                  }
                })).filter((FF => !cF.has(FF.id))).filter((FF => this.mirror.has(FF.id))),
                removes: this.removes,
                adds: FF
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (iF.texts.length || iF.attributes.length || iF.removes.length || iF.adds.length) && this.mutationCb(iF)
            })), sc(this, "bufferBelongsToIframe", (FF => this.doc === FF.contentDocument)), sc(this, "genTextAreaValueMutation", (FF => {
              let cF = this.attributeMap.get(FF);
              cF || (cF = {
                node: FF,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(cF), this.attributeMap.set(FF, cF));
              const IF = Array.from(LF.childNodes(FF), (FF => LF.textContent(FF) || "")).join("");
              cF.attributes.value = Vc({
                element: FF,
                maskInputOptions: this.maskInputOptions,
                tagName: FF.tagName,
                type: Mc(FF),
                value: IF,
                maskInputFn: this.maskInputFn
              })
            })), sc(this, "processMutation", (FF => {
              if (!VI(FF.target, this.mirror, this.slimDOMOptions)) switch (FF.type) {
                case "characterData": {
                  const cF = LF.textContent(FF.target);
                  SI(FF.target, this.blockClass, this.blockSelector, !1) || cF === FF.oldValue || this.texts.push({
                    value: wc(FF.target, this.maskTextClass, this.maskTextSelector, !0) && cF ? this.maskTextFn ? this.maskTextFn(cF, JI(FF.target)) : cF.replace(/[\S]/g, "*") : cF,
                    node: FF.target
                  });
                  break
                }
                case "attributes": {
                  var cF;
                  const KF = FF.target,
                    sF = tc(KF.tagName),
                    AF = FF.attributeName,
                    uF = null !== (cF = FF.attributeNamespace) && void 0 !== cF ? cF : null;
                  let iF = function(FF, cF, IF) {
                      if (!IF) return cF;
                      const KF = FF.getAttributeNodeNS(IF, cF);
                      if (KF) return KF.name;
                      if ("http://www.w3.org/1999/xlink" === IF) return `xlink:${cF}`;
                      if ("http://www.w3.org/XML/1998/namespace" === IF) return `xml:${cF}`;
                      if ("http://www.w3.org/2000/xmlns/" === IF) return "xmlns" === cF ? cF : `xmlns:${cF}`;
                      const sF = FF.lookupPrefix(IF);
                      return sF ? `${sF}:${cF}` : cF
                    }(KF, AF, uF),
                    bF = uF ? KF.getAttributeNS(uF, AF) : FF.target.getAttribute(AF);
                  if ("value" === iF) {
                    const FF = KF,
                      cF = Mc(FF);
                    bF = Vc({
                      element: FF,
                      maskInputOptions: this.maskInputOptions,
                      tagName: KF.tagName,
                      type: cF,
                      value: bF,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (SI(FF.target, this.blockClass, this.blockSelector, !1) || bF === FF.oldValue) return;
                  let oF = this.attributeMap.get(FF.target);
                  const rF = "iframe" === sF && "src" === iF;
                  if (rF && !this.keepIframeSrcFn(bF) && KF.contentDocument) return;
                  if ("type" === iF && "input" === sF && "password" === (FF.oldValue || "").toLowerCase() && KF.setAttribute("data-rr-is-password", "true"), !Zc(sF, iF)) {
                    var IF;
                    oF || (oF = {
                      node: FF.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(oF), this.attributeMap.set(FF.target, oF));
                    const cF = nc(this.doc, sF, tc(iF), bF, KF, this.dataURLOptions);
                    if (rF && !this.keepIframeSrcFn(bF) && (iF = "rr_src"), oF.attributes[iF] = cF, null === (IF = this.generatedAttributes.get(FF.target)) || void 0 === IF || IF.delete(iF), "style" === iF) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (FF) {
                        this.unattachedDoc = this.doc
                      }
                      const cF = this.unattachedDoc.createElement("span"),
                        IF = KF.style;
                      FF.oldValue && (cF.style.cssText = FF.oldValue);
                      for (const FF of Array.from(IF)) {
                        const KF = IF.getPropertyValue(FF),
                          sF = IF.getPropertyPriority(FF);
                        KF !== cF.style.getPropertyValue(FF) || sF !== cF.style.getPropertyPriority(FF) ? oF.styleDiff[FF] = "" === sF ? KF : [KF, sF] : oF._unchangedStyles[FF] = [KF, sF]
                      }
                      for (const FF of Array.from(cF.style)) "" === IF.getPropertyValue(FF) && (oF.styleDiff[FF] = !1)
                    } else if ("open" === iF && "dialog" === sF) {
                      oF.attributes.rr_open_mode = KF.matches("dialog:modal") ? "modal" : "non-modal";
                      let cF = this.generatedAttributes.get(FF.target);
                      cF || (cF = new Set, this.generatedAttributes.set(FF.target, cF)), cF.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (SI(FF.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === FF.target.tagName) return void this.genTextAreaValueMutation(FF.target);
                  FF.addedNodes.forEach((cF => this.genAdds(cF, FF.target))), FF.removedNodes.forEach((cF => {
                    const IF = this.mirror.getId(cF),
                      KF = uc(FF.target) ? this.mirror.getId(LF.host(FF.target)) : this.mirror.getId(FF.target);
                    SI(FF.target, this.blockClass, this.blockSelector, !1) || VI(cF, this.mirror, this.slimDOMOptions) || ! function(FF, cF) {
                      return -1 !== cF.getId(FF)
                    }(cF, this.mirror) || (this.addedSet.has(cF) ? (TI(this.addedSet, cF), this.droppedSet.add(cF)) : this.addedSet.has(FF.target) && -1 === IF || tI(FF.target, this.mirror) || (this.movedSet.has(cF) && this.movedMap[qI(IF, KF)] ? TI(this.movedSet, cF) : (this.removes.push({
                      parentId: KF,
                      id: IF,
                      isShadow: !(!uc(FF.target) || !ic(FF.target)) || void 0
                    }), function(FF, cF) {
                      const IF = [FF];
                      for (; IF.length;) {
                        const FF = IF.pop();
                        cF.has(FF) || (cF.add(FF), LF.childNodes(FF).forEach((FF => IF.push(FF))))
                      }
                    }(cF, this.removesSubTreeCache))), this.mapRemoves.add(cF))
                  }))
              }
            })), sc(this, "genAdds", ((FF, cF) => {
              if (!this.processedNodeManager.inOtherBuffer(FF, this)) {
                if (this.addedSet.has(FF)) return this.addedSet.delete(FF), void this.addedSet.add(FF);
                if (!this.movedSet.has(FF)) {
                  if (this.mirror.hasNode(FF)) {
                    if (VI(FF, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(FF);
                    let IF = null;
                    cF && this.mirror.hasNode(cF) && (IF = this.mirror.getId(cF)), IF && -1 !== IF && (this.movedMap[qI(this.mirror.getId(FF), IF)] = !0)
                  } else this.addedSet.add(FF), this.droppedSet.delete(FF);
                  if (!SI(FF, this.blockClass, this.blockSelector, !1)) {
                    if (FF.nodeType === FF.TEXT_NODE) return;
                    const cF = LF.childNodes(FF);
                    for (let FF = 0, IF = cF.length; IF > FF; FF++) {
                      const IF = cF[FF];
                      IF && this.genAdds(IF)
                    }
                    if (MI(FF)) {
                      const cF = LF.childNodes(LF.shadowRoot(FF));
                      for (let IF = 0, KF = cF.length; KF > IF; IF++) {
                        const KF = cF[IF];
                        KF && (this.processedNodeManager.add(KF, this), this.genAdds(KF, FF))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(FF) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((cF => {
              this[cF] = FF[cF]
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
            for (const FF of this.mapRemoves) this.mapRemoves.delete(FF), this.mirror.removeNodeFromMap(FF)
          }
          isBlockedAtEmission(FF) {
            const cF = this.blockClass,
              IF = cF && "string" != typeof cF && (cF.global || cF.sticky) ? new RegExp(cF) : null;
            for (; FF;) {
              if (IF && (IF.lastIndex = 0), SI(FF, IF || cF, this.blockSelector, !0)) return !0;
              const KF = "getRootNode" in FF ? LF.getRootNode(FF) : null;
              FF = (null == KF ? void 0 : KF.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? LF.host(KF) : null
            }
            return !1
          }
        };

      function TI(FF, cF) {
        const IF = [cF];
        for (; IF.length;) {
          const cF = IF.pop();
          if (FF.delete(cF), cF.nodeType === cF.TEXT_NODE) continue;
          const KF = LF.childNodes(cF);
          for (let FF = 0, sF = KF.length; sF > FF; FF++) {
            const cF = KF[FF];
            cF && IF.push(cF)
          }
        }
      }

      function dI(FF, cF, IF) {
        return 0 !== FF.size && function(FF, cF) {
          const IF = LF.parentNode(cF);
          return !!IF && FF.has(IF)
        }(FF, cF)
      }

      function XI(FF, cF) {
        if (0 === FF.size) return !1;
        let IF = LF.parentNode(cF);
        for (; IF;) {
          if (FF.has(IF)) return !0;
          IF = LF.parentNode(IF)
        }
        return !1
      }
      var yI = function(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return xI ? function() {
            try {
              return FF(...arguments)
            } catch (FF) {
              if (xI && !0 === xI(FF, cF)) return;
              throw FF
            }
          } : FF
        },
        lI = [];

      function HI(FF) {
        try {
          if ("composedPath" in FF) {
            const cF = FF.composedPath();
            if (cF.length) return cF[0]
          } else if ("path" in FF && FF.path.length) return FF.path[0]
        } catch (FF) {}
        return FF && FF.target
      }

      function OI(FF, cF) {
        const IF = new PI;
        let KF;
        IF.init(FF);
        try {
          KF = new(eF())(yI(IF.processMutations.bind(IF)));
          const sF = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return FF.attributeFilter && FF.attributeFilter.length > 0 && (sF.attributeFilter = FF.attributeFilter), KF.observe(cF, sF), lI.push(IF), {
            observer: KF,
            buffer: IF
          }
        } catch (FF) {
          try {
            null == KF || KF.disconnect(), IF.destroy(), IF.reset()
          } catch (FF) {}
          throw FF
        }
      }

      function UI(FF) {
        let {
          scrollCb: cF,
          doc: IF,
          mirror: KF,
          blockClass: sF,
          blockSelector: AF,
          sampling: uF
        } = FF;
        const iF = new Map,
          bF = FF => {
            const uF = HI(FF);
            if (!uF || SI(uF, sF, AF, !0)) return;
            const bF = KF.getId(uF);
            let oF, rF;
            if (uF === IF && IF.defaultView) {
              const FF = YI(IF.defaultView);
              oF = FF.left, rF = FF.top
            } else oF = uF.scrollLeft, rF = uF.scrollTop;
            const GF = `${oF},${rF}`;
            iF.get(bF) !== GF && (iF.set(bF, GF), cF({
              id: bF,
              x: oF,
              y: rF
            }))
          },
          oF = [AI("scroll", yI(GI(yI((FF => bF(FF))), uF.scroll || 100)), IF)];
        return "onscrollend" in IF && oF.push(AI("scrollend", yI(bF), IF)), () => oF.forEach((FF => FF()))
      }

      function hI(FF, cF) {
        for (let IF = lI.length - 1; IF >= 0; IF--) {
          const KF = lI[IF];
          if (!KF) continue;
          let sF = KF.bufferBelongsToIframe(FF);
          !sF && cF && cF.has(KF.bufferDoc()) && (sF = !0), sF && (KF.reset(), lI.splice(IF, 1))
        }
      }
      var mI = ["INPUT", "TEXTAREA", "SELECT"],
        nI = new WeakMap;

      function ZI(FF) {
        return function FF(cF, IF) {
          if (gI("CSSGroupingRule") && cF.parentRule instanceof CSSGroupingRule || gI("CSSMediaRule") && cF.parentRule instanceof CSSMediaRule || gI("CSSSupportsRule") && cF.parentRule instanceof CSSSupportsRule || gI("CSSConditionRule") && cF.parentRule instanceof CSSConditionRule) {
            const KF = Array.from(cF.parentRule.cssRules).indexOf(cF);
            return IF.unshift(KF), FF(cF.parentRule, IF)
          }
          if (cF.parentStyleSheet) {
            const FF = Array.from(cF.parentStyleSheet.cssRules).indexOf(cF);
            IF.unshift(FF)
          }
          return IF
        }(FF, [])
      }

      function jI(FF, cF, IF) {
        let KF, sF;
        return FF ? (FF.ownerNode ? KF = cF.getId(FF.ownerNode) : sF = IF.getId(FF), {
          styleId: sF,
          id: KF
        }) : {}
      }

      function NI(FF, cF) {
        let {
          mirror: IF,
          stylesheetManager: KF
        } = FF;
        var sF, AF;
        let uF = null;
        uF = IF.getId("#document" === cF.nodeName ? cF : LF.host(cF));
        const iF = "#document" === cF.nodeName ? null === (sF = cF.defaultView) || void 0 === sF ? void 0 : sF.Document : null === (AF = cF.ownerDocument) || void 0 === AF || null === (AF = AF.defaultView) || void 0 === AF ? void 0 : AF.ShadowRoot,
          bF = (null == iF ? void 0 : iF.prototype) ? Object.getOwnPropertyDescriptor(null == iF ? void 0 : iF.prototype, "adoptedStyleSheets") : void 0;
        return null !== uF && -1 !== uF && iF && bF ? (Object.defineProperty(cF, "adoptedStyleSheets", {
          configurable: bF.configurable,
          enumerable: bF.enumerable,
          get() {
            var FF;
            return null === (FF = bF.get) || void 0 === FF ? void 0 : FF.call(this)
          },
          set(FF) {
            let cF;
            try {
              var IF;
              cF = null === (IF = bF.set) || void 0 === IF ? void 0 : IF.call(this, FF)
            } catch (FF) {
              if (FF && "object" == typeof FF && "NotAllowedError" === FF.name) return;
              throw FF
            }
            if (null !== uF && -1 !== uF) try {
              KF.adoptStyleSheets(FF, uF)
            } catch (FF) {}
            return cF
          }
        }), yI((() => {
          Object.defineProperty(cF, "adoptedStyleSheets", {
            configurable: bF.configurable,
            enumerable: bF.enumerable,
            get: bF.get,
            set: bF.set
          })
        }))) : () => {}
      }
      var wI = new Set;

      function EI(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const IF = FF.doc.defaultView;
        if (!IF) return () => {};
        let sF, AF;
        ! function(FF, cF) {
          const {
            mutationCb: IF,
            mousemoveCb: KF,
            mouseInteractionCb: sF,
            scrollCb: AF,
            viewportResizeCb: uF,
            inputCb: iF,
            mediaInteractionCb: bF,
            styleSheetRuleCb: oF,
            styleDeclarationCb: rF,
            canvasMutationCb: GF,
            fontCb: kF,
            selectionCb: QF,
            customElementCb: YF
          } = FF;
          FF.mutationCb = function() {
            cF.mutation && cF.mutation(...arguments), IF(...arguments)
          }, FF.mousemoveCb = function() {
            cF.mousemove && cF.mousemove(...arguments), KF(...arguments)
          }, FF.mouseInteractionCb = function() {
            cF.mouseInteraction && cF.mouseInteraction(...arguments), sF(...arguments)
          }, FF.scrollCb = function() {
            cF.scroll && cF.scroll(...arguments), AF(...arguments)
          }, FF.viewportResizeCb = function() {
            cF.viewportResize && cF.viewportResize(...arguments), uF(...arguments)
          }, FF.inputCb = function() {
            cF.input && cF.input(...arguments), iF(...arguments)
          }, FF.mediaInteractionCb = function() {
            cF.mediaInteaction && cF.mediaInteaction(...arguments), bF(...arguments)
          }, FF.styleSheetRuleCb = function() {
            cF.styleSheetRule && cF.styleSheetRule(...arguments), oF(...arguments)
          }, FF.styleDeclarationCb = function() {
            cF.styleDeclaration && cF.styleDeclaration(...arguments), rF(...arguments)
          }, FF.canvasMutationCb = function() {
            cF.canvasMutation && cF.canvasMutation(...arguments), GF(...arguments)
          }, FF.fontCb = function() {
            cF.font && cF.font(...arguments), kF(...arguments)
          }, FF.selectionCb = function() {
            cF.selection && cF.selection(...arguments), QF(...arguments)
          }, FF.customElementCb = function() {
            cF.customElement && cF.customElement(...arguments), YF(...arguments)
          }
        }(FF, cF);
        const uF = [],
          iF = yI((() => {
            try {
              if (AF) try {
                AF.destroy(), AF.reset()
              } finally {
                const FF = lI.indexOf(AF); - 1 !== FF && lI.splice(FF, 1)
              }
              FF.shadowDomManager.resetForDoc(FF.doc), null == sF || sF.disconnect()
            } finally {
              bI(uF)
            }
          })),
          GF = (FF, cF) => {
            const IF = yI((() => {
              try {
                return cF()
              } catch (cF) {
                throw wI.add(FF), cF
              }
            }))();
            "function" == typeof IF && uF.push(IF)
          };
        try {
          if (FF.recordDOM && GF("mutation", (() => {
              const cF = OI(FF, FF.doc);
              sF = cF.observer, AF = cF.buffer
            })), GF("move", (() => function(FF) {
              let {
                mousemoveCb: cF,
                sampling: IF,
                doc: KF,
                mirror: sF
              } = FF;
              if (!1 === IF.mousemove) return () => {};
              const AF = "number" == typeof IF.mousemove ? IF.mousemove : 50,
                uF = "number" == typeof IF.mousemoveCallback ? IF.mousemoveCallback : 500;
              let iF, oF = [];
              const rF = GI(yI((FF => {
                  const IF = Date.now() - iF;
                  cF(oF.map((FF => (FF.timeOffset -= IF, FF))), FF), oF = [], iF = null
                })), uF),
                GF = yI(GI(yI((FF => {
                  const cF = HI(FF),
                    {
                      clientX: IF,
                      clientY: KF
                    } = RI(FF) ? FF.changedTouches[0] : FF;
                  iF || (iF = QI()), oF.push({
                    x: IF,
                    y: KF,
                    id: sF.getId(cF),
                    timeOffset: QI() - iF
                  }), rF("undefined" != typeof DragEvent && FF instanceof DragEvent ? bF.Drag : FF instanceof MouseEvent ? bF.MouseMove : bF.TouchMove)
                })), AF, {
                  trailing: !1
                })),
                kF = [AI("mousemove", GF, KF), AI("touchmove", GF, KF), AI("drag", GF, KF)];
              return yI((() => {
                kF.forEach((FF => FF()))
              }))
            }(FF))), GF("mouseInteraction", (() => function(FF) {
              let {
                mouseInteractionCb: cF,
                doc: IF,
                mirror: sF,
                blockClass: AF,
                blockSelector: uF,
                sampling: iF
              } = FF;
              if (!1 === iF.mouseInteraction) return () => {};
              const bF = !0 === iF.mouseInteraction || void 0 === iF.mouseInteraction ? {} : iF.mouseInteraction,
                GF = [];
              let kF = null;
              return Object.keys(oF).filter((FF => Number.isNaN(Number(FF)) && !FF.endsWith("_Departed") && !1 !== bF[FF])).forEach((FF => {
                let iF = tc(FF);
                const bF = (FF => IF => {
                  const iF = HI(IF);
                  if (SI(iF, AF, uF, !0)) return;
                  let bF = null,
                    GF = FF;
                  if ("pointerType" in IF) {
                    switch (IF.pointerType) {
                      case "mouse":
                        bF = rF.Mouse;
                        break;
                      case "touch":
                        bF = rF.Touch;
                        break;
                      case "pen":
                        bF = rF.Pen
                    }
                    bF === rF.Touch && (oF[FF] === oF.MouseDown ? GF = "TouchStart" : oF[FF] === oF.MouseUp && (GF = "TouchEnd"))
                  } else RI(IF) && (bF = rF.Touch);
                  null !== bF ? (kF = bF, (GF.startsWith("Touch") && bF === rF.Touch || GF.startsWith("Mouse") && bF === rF.Mouse) && (bF = null)) : oF[FF] === oF.Click && (bF = kF, kF = null);
                  const QF = RI(IF) ? IF.changedTouches[0] : IF;
                  if (!QF) return;
                  const YF = sF.getId(iF),
                    {
                      clientX: zF,
                      clientY: BF
                    } = QF;
                  yI(cF)(KF({
                    type: oF[GF],
                    id: YF,
                    x: zF,
                    y: BF
                  }, null !== bF && {
                    pointerType: bF
                  }))
                })(FF);
                if (window.PointerEvent) switch (oF[FF]) {
                  case oF.MouseDown:
                  case oF.MouseUp:
                    iF = iF.replace("mouse", "pointer");
                    break;
                  case oF.TouchStart:
                  case oF.TouchEnd:
                    return
                }
                GF.push(AI(iF, bF, IF))
              })), yI((() => {
                GF.forEach((FF => FF()))
              }))
            }(FF))), GF("scroll", (() => UI(FF))), GF("viewportResize", (() => function(FF, cF) {
              let {
                viewportResizeCb: IF
              } = FF, {
                win: KF
              } = cF, sF = -1, AF = -1;
              return AI("resize", yI(GI(yI((() => {
                const FF = zI(),
                  cF = BI();
                sF === FF && AF === cF || (IF({
                  width: Number(cF),
                  height: Number(FF)
                }), sF = FF, AF = cF)
              })), 200)), KF)
            }(FF, {
              win: IF
            }))), GF("input", (() => function(FF) {
              let {
                inputCb: cF,
                doc: IF,
                mirror: sF,
                blockClass: AF,
                blockSelector: uF,
                ignoreClass: iF,
                ignoreSelector: bF,
                maskInputOptions: oF,
                maskInputFn: rF,
                sampling: GF,
                userTriggeredOnInput: kF
              } = FF;

              function QF(FF) {
                let cF = HI(FF);
                const KF = FF.isTrusted,
                  sF = IF.defaultView;
                if (cF && sF && !(cF instanceof sF.HTMLElement)) return;
                const GF = cF && cF.tagName;
                if (cF && "OPTION" === GF && (cF = LF.parentElement(cF)), !cF || !GF || 0 > mI.indexOf(GF) || SI(cF, AF, uF, !0)) return;
                if (cF.classList.contains(iF) || bF && cF.matches(bF)) return;
                let QF = cF.value,
                  zF = !1;
                const BF = Mc(cF) || "";
                "radio" === BF || "checkbox" === BF ? zF = cF.checked : (oF[GF.toLowerCase()] || oF[BF]) && (QF = Vc({
                  element: cF,
                  maskInputOptions: oF,
                  tagName: GF,
                  type: BF,
                  value: QF,
                  maskInputFn: rF
                })), YF(cF, kF ? {
                  text: QF,
                  isChecked: zF,
                  userTriggered: KF
                } : {
                  text: QF,
                  isChecked: zF
                });
                const JF = cF.name;
                "radio" === BF && JF && zF && IF.querySelectorAll(`input[type="radio"][name="${JF}"]`).forEach((FF => {
                  if (FF !== cF) {
                    const cF = FF.value;
                    YF(FF, kF ? {
                      text: cF,
                      isChecked: !zF,
                      userTriggered: !1
                    } : {
                      text: cF,
                      isChecked: !zF
                    })
                  }
                }))
              }

              function YF(FF, IF) {
                const AF = nI.get(FF);
                if (!AF || AF.text !== IF.text || AF.isChecked !== IF.isChecked) {
                  nI.set(FF, IF);
                  const AF = sF.getId(FF);
                  yI(cF)(KF(KF({}, IF), {}, {
                    id: AF
                  }))
                }
              }
              const zF = ("last" === GF.input ? ["change"] : ["input", "change"]).map((FF => AI(FF, yI(QF), IF))),
                BF = IF.defaultView;
              if (!BF) return () => {
                zF.forEach((FF => FF()))
              };
              const JF = BF.Object.getOwnPropertyDescriptor(BF.HTMLInputElement.prototype, "value");
              return JF && JF.set && zF.push(...[
                [BF.HTMLInputElement.prototype, "value"],
                [BF.HTMLInputElement.prototype, "checked"],
                [BF.HTMLSelectElement.prototype, "value"],
                [BF.HTMLTextAreaElement.prototype, "value"],
                [BF.HTMLSelectElement.prototype, "selectedIndex"],
                [BF.HTMLOptionElement.prototype, "selected"]
              ].map((FF => kI(FF[0], FF[1], {
                set() {
                  yI(QF)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, BF)))), yI((() => {
                bI(zF)
              }))
            }(FF))), GF("mediaInteraction", (() => function(FF) {
              let {
                mediaInteractionCb: cF,
                blockClass: IF,
                blockSelector: KF,
                mirror: sF,
                sampling: AF,
                doc: uF
              } = FF;
              const iF = yI((FF => GI(yI((AF => {
                  const uF = HI(AF);
                  if (!uF || SI(uF, IF, KF, !0)) return;
                  const {
                    currentTime: iF,
                    volume: bF,
                    muted: oF,
                    playbackRate: rF,
                    loop: GF
                  } = uF;
                  cF({
                    type: FF,
                    id: sF.getId(uF),
                    currentTime: iF,
                    volume: bF,
                    muted: oF,
                    playbackRate: rF,
                    loop: GF
                  })
                })), AF.media || 500))),
                bF = [AI("play", iF(kF.Play), uF), AI("pause", iF(kF.Pause), uF), AI("seeked", iF(kF.Seeked), uF), AI("volumechange", iF(kF.VolumeChange), uF), AI("ratechange", iF(kF.RateChange), uF)];
              return yI((() => {
                bF.forEach((FF => FF()))
              }))
            }(FF))), FF.recordDOM) {
            const cF = function(FF) {
              const cF = new Map,
                IF = new Set;
              let KF = !0;
              const sF = FF => {
                  if (KF) try {
                    FF()
                  } catch (FF) {}
                },
                AF = FF => {
                  var IF;
                  const KF = cF.get(FF);
                  if (KF) {
                    for (; null === (IF = KF[0]) || void 0 === IF ? void 0 : IF.ready;) {
                      const FF = KF.shift();
                      (null == FF ? void 0 : FF.emit) && sF(FF.emit)
                    }
                    0 === KF.length && cF.delete(FF)
                  }
                };
              return {
                queueMutation(FF, IF) {
                  if (!FF) return void sF(IF);
                  const KF = cF.get(FF);
                  KF ? (KF.push({
                    emit: IF,
                    ready: !0
                  }), AF(FF)) : sF(IF)
                },
                queuePendingMutation(uF, iF, bF) {
                  if (!KF) return () => {};
                  let oF = cF.get(uF);
                  oF || (oF = [], cF.set(uF, oF));
                  const rF = {
                    emit: iF,
                    ready: !1
                  };
                  oF.push(rF);
                  let GF, kF = !1,
                    QF = !1;
                  const YF = () => {
                    kF || QF || (kF = !0, void 0 !== GF && IF.delete(GF), rF.ready = !0, rF.emit = void 0, AF(uF))
                  };
                  try {
                    GF = FF.setTimeout(YF, 5e3), kF || QF ? FF.clearTimeout(GF) : IF.add(GF)
                  } catch (FF) {
                    YF()
                  }
                  return cF => {
                    !QF && KF && (QF = !0, void 0 !== GF && (FF.clearTimeout(GF), IF.delete(GF)), kF ? cF && sF(bF) : (rF.ready = !0, cF || (rF.emit = void 0), AF(uF)))
                  }
                },
                reset() {
                  KF = !1, IF.forEach((cF => FF.clearTimeout(cF))), IF.clear(), cF.clear()
                }
              }
            }(IF);
            uF.push(cF.reset), GF("styleSheet", (() => function(FF, cF) {
              let {
                styleSheetRuleCb: IF,
                mirror: KF,
                stylesheetManager: sF
              } = FF, {
                win: AF,
                mutationQueue: uF
              } = cF;
              if (!AF.CSSStyleSheet || !AF.CSSStyleSheet.prototype) return () => {};
              const iF = AF.CSSStyleSheet.prototype.insertRule;
              AF.CSSStyleSheet.prototype.insertRule = new Proxy(iF, {
                apply: yI(((FF, cF, AF) => {
                  const [iF] = AF, bF = FF.apply(cF, AF);
                  sF.onCssomSheetMutation(cF);
                  const {
                    id: oF,
                    styleId: rF
                  } = jI(cF, KF, sF.styleMirror);
                  return (oF && -1 !== oF || rF && -1 !== rF) && uF.queueMutation(cF, (() => IF({
                    id: oF,
                    styleId: rF,
                    adds: [{
                      rule: iF,
                      index: bF
                    }]
                  }))), bF
                }), "host")
              }), AF.CSSStyleSheet.prototype.addRule = function(FF, cF) {
                let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return AF.CSSStyleSheet.prototype.insertRule.apply(this, [`${FF} { ${cF} }`, IF])
              };
              const bF = AF.CSSStyleSheet.prototype.deleteRule;
              let oF, rF;
              AF.CSSStyleSheet.prototype.deleteRule = new Proxy(bF, {
                apply: yI(((FF, cF, AF) => {
                  const [iF] = AF, bF = FF.apply(cF, AF);
                  sF.onCssomSheetMutation(cF);
                  const {
                    id: oF,
                    styleId: rF
                  } = jI(cF, KF, sF.styleMirror);
                  return (oF && -1 !== oF || rF && -1 !== rF) && uF.queueMutation(cF, (() => IF({
                    id: oF,
                    styleId: rF,
                    removes: [{
                      index: iF
                    }]
                  }))), bF
                }), "host")
              }), AF.CSSStyleSheet.prototype.removeRule = function(FF) {
                return AF.CSSStyleSheet.prototype.deleteRule.apply(this, [FF])
              }, AF.CSSStyleSheet.prototype.replace && (oF = AF.CSSStyleSheet.prototype.replace, AF.CSSStyleSheet.prototype.replace = new Proxy(oF, {
                apply: yI(((FF, cF, AF) => {
                  const [iF] = AF, bF = FF.apply(cF, AF);
                  try {
                    const FF = null == bF ? void 0 : bF.then;
                    if (cF.ownerNode || !bF || "function" != typeof FF) return bF;
                    sF.onCssomSheetMutation(cF);
                    const {
                      id: AF,
                      styleId: oF
                    } = jI(cF, KF, sF.styleMirror);
                    if (!(AF && -1 !== AF || oF && -1 !== oF)) return bF;
                    const rF = uF.queuePendingMutation(cF, (() => IF({
                      id: AF,
                      styleId: oF,
                      replace: iF
                    })), (() => {
                      const FF = Gc(cF);
                      null !== FF && IF({
                        id: AF,
                        styleId: oF,
                        replace: FF
                      })
                    }));
                    try {
                      FF.call(bF, (() => rF(!0)), (() => rF(!1)))
                    } catch (IF) {
                      rF(!1)
                    }
                  } catch (IF) {}
                  return bF
                }), "host")
              })), AF.CSSStyleSheet.prototype.replaceSync && (rF = AF.CSSStyleSheet.prototype.replaceSync, AF.CSSStyleSheet.prototype.replaceSync = new Proxy(rF, {
                apply: yI(((FF, cF, AF) => {
                  const [iF] = AF, bF = FF.apply(cF, AF);
                  sF.onCssomSheetMutation(cF);
                  const {
                    id: oF,
                    styleId: rF
                  } = jI(cF, KF, sF.styleMirror);
                  return (oF && -1 !== oF || rF && -1 !== rF) && uF.queueMutation(cF, (() => IF({
                    id: oF,
                    styleId: rF,
                    replaceSync: iF
                  }))), bF
                }), "host")
              }));
              const GF = {};
              WI("CSSGroupingRule") ? GF.CSSGroupingRule = AF.CSSGroupingRule : (WI("CSSMediaRule") && (GF.CSSMediaRule = AF.CSSMediaRule), WI("CSSConditionRule") && (GF.CSSConditionRule = AF.CSSConditionRule), WI("CSSSupportsRule") && (GF.CSSSupportsRule = AF.CSSSupportsRule));
              const kF = {};
              return Object.entries(GF).forEach((FF => {
                let [cF, AF] = FF;
                kF[cF] = {
                  insertRule: AF.prototype.insertRule,
                  deleteRule: AF.prototype.deleteRule
                }, AF.prototype.insertRule = new Proxy(kF[cF].insertRule, {
                  apply: yI(((FF, cF, AF) => {
                    const [iF] = AF, bF = FF.apply(cF, AF);
                    sF.onCssomSheetMutation(cF.parentStyleSheet);
                    const {
                      id: oF,
                      styleId: rF
                    } = jI(cF.parentStyleSheet, KF, sF.styleMirror);
                    if (cF.parentStyleSheet && (oF && -1 !== oF || rF && -1 !== rF)) {
                      const FF = [...ZI(cF), bF];
                      uF.queueMutation(cF.parentStyleSheet, (() => IF({
                        id: oF,
                        styleId: rF,
                        adds: [{
                          rule: iF,
                          index: FF
                        }]
                      })))
                    }
                    return bF
                  }), "host")
                }), AF.prototype.deleteRule = new Proxy(kF[cF].deleteRule, {
                  apply: yI(((FF, cF, AF) => {
                    const [iF] = AF, bF = FF.apply(cF, AF);
                    sF.onCssomSheetMutation(cF.parentStyleSheet);
                    const {
                      id: oF,
                      styleId: rF
                    } = jI(cF.parentStyleSheet, KF, sF.styleMirror);
                    if (cF.parentStyleSheet && (oF && -1 !== oF || rF && -1 !== rF)) {
                      const FF = [...ZI(cF), iF];
                      uF.queueMutation(cF.parentStyleSheet, (() => IF({
                        id: oF,
                        styleId: rF,
                        removes: [{
                          index: FF
                        }]
                      })))
                    }
                    return bF
                  }), "host")
                })
              })), yI((() => {
                AF.CSSStyleSheet.prototype.insertRule = iF, AF.CSSStyleSheet.prototype.deleteRule = bF, oF && (AF.CSSStyleSheet.prototype.replace = oF), rF && (AF.CSSStyleSheet.prototype.replaceSync = rF), Object.entries(GF).forEach((FF => {
                  let [cF, IF] = FF;
                  IF.prototype.insertRule = kF[cF].insertRule, IF.prototype.deleteRule = kF[cF].deleteRule
                }))
              }))
            }(FF, {
              win: IF,
              mutationQueue: cF
            }))), GF("adoptedStyleSheet", (() => NI(FF, FF.doc))), GF("styleDeclaration", (() => function(FF, cF) {
              let {
                styleDeclarationCb: IF,
                mirror: KF,
                ignoreCSSAttributes: sF,
                stylesheetManager: AF
              } = FF, {
                win: uF,
                mutationQueue: iF
              } = cF;
              const bF = uF.CSSStyleDeclaration.prototype.setProperty;
              uF.CSSStyleDeclaration.prototype.setProperty = new Proxy(bF, {
                apply: yI(((FF, cF, uF) => {
                  var bF;
                  const [oF, rF, GF] = uF, kF = FF.apply(cF, uF);
                  if (sF.has(oF)) return kF;
                  const QF = null === (bF = cF.parentRule) || void 0 === bF ? void 0 : bF.parentStyleSheet;
                  AF.onCssomSheetMutation(QF);
                  const {
                    id: YF,
                    styleId: zF
                  } = jI(QF, KF, AF.styleMirror);
                  if (YF && -1 !== YF || zF && -1 !== zF) {
                    const FF = ZI(cF.parentRule);
                    iF.queueMutation(QF, (() => IF({
                      id: YF,
                      styleId: zF,
                      set: {
                        property: oF,
                        value: rF,
                        priority: GF
                      },
                      index: FF
                    })))
                  }
                  return kF
                }), "host")
              });
              const oF = uF.CSSStyleDeclaration.prototype.removeProperty;
              return uF.CSSStyleDeclaration.prototype.removeProperty = new Proxy(oF, {
                apply: yI(((FF, cF, uF) => {
                  var bF;
                  const [oF] = uF, rF = FF.apply(cF, uF);
                  if (sF.has(oF)) return rF;
                  const GF = null === (bF = cF.parentRule) || void 0 === bF ? void 0 : bF.parentStyleSheet;
                  AF.onCssomSheetMutation(GF);
                  const {
                    id: kF,
                    styleId: QF
                  } = jI(GF, KF, AF.styleMirror);
                  if (kF && -1 !== kF || QF && -1 !== QF) {
                    const FF = ZI(cF.parentRule);
                    iF.queueMutation(GF, (() => IF({
                      id: kF,
                      styleId: QF,
                      remove: {
                        property: oF
                      },
                      index: FF
                    })))
                  }
                  return rF
                }), "host")
              }), yI((() => {
                uF.CSSStyleDeclaration.prototype.setProperty = bF, uF.CSSStyleDeclaration.prototype.removeProperty = oF
              }))
            }(FF, {
              win: IF,
              mutationQueue: cF
            }))), FF.collectFonts && GF("font", (() => function(FF) {
              let {
                fontCb: cF,
                doc: IF
              } = FF;
              const KF = IF.defaultView;
              if (!KF) return () => {};
              const sF = [],
                AF = new WeakMap,
                uF = KF.FontFace;
              KF.FontFace = function(FF, cF, IF) {
                const KF = new uF(FF, cF, IF);
                return AF.set(KF, {
                  family: FF,
                  buffer: "string" != typeof cF,
                  descriptors: IF,
                  fontSource: "string" == typeof cF ? cF : JSON.stringify(Array.from(new Uint8Array(cF)))
                }), KF
              };
              const iF = DF(IF.fonts, "add", (function(FF) {
                return function(IF) {
                  return setTimeout(yI((() => {
                    const FF = AF.get(IF);
                    FF && (cF(FF), AF.delete(IF))
                  })), 0), FF.apply(this, [IF])
                }
              }));
              return sF.push((() => {
                KF.FontFace = uF
              })), sF.push(iF), yI((() => {
                sF.forEach((FF => FF()))
              }))
            }(FF)))
          }
          GF("selection", (() => function(FF) {
            const {
              doc: cF,
              mirror: IF,
              blockClass: KF,
              blockSelector: sF,
              selectionCb: AF
            } = FF;
            let uF = !0;
            const iF = yI((() => {
              const FF = cF.getSelection();
              if (!FF || uF && (null == FF ? void 0 : FF.isCollapsed)) return;
              uF = FF.isCollapsed || !1;
              const iF = [],
                bF = FF.rangeCount || 0;
              for (let cF = 0; bF > cF; cF++) {
                const {
                  startContainer: AF,
                  startOffset: uF,
                  endContainer: bF,
                  endOffset: oF
                } = FF.getRangeAt(cF);
                SI(AF, KF, sF, !0) || SI(bF, KF, sF, !0) || iF.push({
                  start: IF.getId(AF),
                  startOffset: uF,
                  end: IF.getId(bF),
                  endOffset: oF
                })
              }
              AF({
                xB: iF
              })
            }));
            return iF(), AI("selectionchange", iF)
          }(FF))), GF("customElement", (() => function(FF) {
            let {
              doc: cF,
              customElementCb: IF
            } = FF;
            const KF = cF.defaultView;
            return KF && KF.customElements ? DF(KF.customElements, "define", (function(FF) {
              return function(cF, KF, sF) {
                try {
                  IF({
                    define: {
                      name: cF
                    }
                  })
                } catch (FF) {
                  console.warn(`Custom element callback failed for ${cF}`)
                }
                return FF.apply(this, [cF, KF, sF])
              }
            })) : () => {}
          }(FF)));
          for (const cF of FF.plugins) GF(`plugin:${cF.name}`, (() => cF.observer(cF.callback, IF, cF.options)))
        } catch (FF) {
          try {
            iF()
          } catch (FF) {}
          throw FF
        }
        return iF
      }

      function gI(FF) {
        return void 0 !== window[FF]
      }

      function WI(FF) {
        return Boolean(void 0 !== window[FF] && window[FF].prototype && "insertRule" in window[FF].prototype && "deleteRule" in window[FF].prototype)
      }
      var vI = class {
          constructor(FF) {
            sc(this, "generateIdFn", void 0), sc(this, "iframeRemoteIdToLocalIdMap", new WeakMap), sc(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = FF
          }
          getId(FF, cF, IF, KF) {
            if (0 > cF) return cF;
            const sF = IF || this.getRemoteIdToLocalIdMap(FF),
              AF = KF || this.getLocalIdToRemoteIdMap(FF);
            let uF = sF.get(cF);
            return void 0 === uF && (uF = this.generateIdFn(), sF.set(cF, uF), AF.set(uF, cF)), uF
          }
          getIds(FF, cF) {
            const IF = this.getRemoteIdToLocalIdMap(FF),
              KF = this.getLocalIdToRemoteIdMap(FF);
            return cF.map((cF => this.getId(FF, cF, IF, KF)))
          }
          getRemoteId(FF, cF, IF) {
            var KF;
            return "number" != typeof cF || 0 > cF ? cF : null !== (KF = (IF || this.getLocalIdToRemoteIdMap(FF)).get(cF)) && void 0 !== KF ? KF : -1
          }
          getRemoteIds(FF, cF) {
            const IF = this.getLocalIdToRemoteIdMap(FF);
            return cF.map((cF => this.getRemoteId(FF, cF, IF)))
          }
          reset(FF) {
            if (!FF) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(FF), this.iframeLocalIdToRemoteIdMap.delete(FF)
          }
          getRemoteIdToLocalIdMap(FF) {
            let cF = this.iframeRemoteIdToLocalIdMap.get(FF);
            return cF || (cF = new Map, this.iframeRemoteIdToLocalIdMap.set(FF, cF)), cF
          }
          getLocalIdToRemoteIdMap(FF) {
            let cF = this.iframeLocalIdToRemoteIdMap.get(FF);
            return cF || (cF = new Map, this.iframeLocalIdToRemoteIdMap.set(FF, cF)), cF
          }
        },
        FK = class {
          constructor(FF) {
            sc(this, "iframes", new WeakMap), sc(this, "crossOriginIframeMap", new WeakMap), sc(this, "crossOriginIframeMirror", new vI(Xc)), sc(this, "crossOriginIframeStyleMirror", void 0), sc(this, "crossOriginIframeRootIdMap", new WeakMap), sc(this, "mirror", void 0), sc(this, "mutationCb", void 0), sc(this, "wrappedEmit", void 0), sc(this, "loadListener", void 0), sc(this, "pageHideListener", void 0), sc(this, "stylesheetManager", void 0), sc(this, "recordCrossOriginIframes", void 0), sc(this, "messageHandler", void 0), sc(this, "nestedIframeListeners", new Map), sc(this, "attachedWindows", new WeakMap), sc(this, "attachedDocuments", new WeakMap), sc(this, "attachedIframes", new Map), sc(this, "loadListenerDisposers", new WeakMap), sc(this, "iframeElementsById", new Map), sc(this, "pageHideHandlers", new WeakMap), this.mutationCb = FF.mutationCb, this.wrappedEmit = FF.wrappedEmit, this.stylesheetManager = FF.stylesheetManager, this.recordCrossOriginIframes = FF.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new vI(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = FF.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(FF) {
            this.iframes.set(FF, !0), FF.contentWindow && this.crossOriginIframeMap.set(FF.contentWindow, FF)
          }
          registerLoadListenerDisposer(FF, cF) {
            let IF = this.loadListenerDisposers.get(FF);
            IF || (IF = new Set, this.loadListenerDisposers.set(FF, IF)), IF.add(cF);
            const KF = this.mirror.getId(FF); - 1 !== KF && this.iframeElementsById.set(KF, FF)
          }
          getIframeElementById(FF) {
            var cF, IF, KF;
            return null !== (cF = null !== (IF = null === (KF = this.attachedIframes.get(FF)) || void 0 === KF ? void 0 : KF.element) && void 0 !== IF ? IF : this.iframeElementsById.get(FF)) && void 0 !== cF ? cF : null
          }
          forgetIframeId(FF) {
            this.attachedIframes.delete(FF), this.iframeElementsById.delete(FF)
          }
          disposeLoadListeners(FF) {
            const cF = this.loadListenerDisposers.get(FF);
            cF && (cF.forEach((FF => iI(FF))), this.loadListenerDisposers.delete(FF))
          }
          removePageHideListener(FF) {
            const cF = this.pageHideHandlers.get(FF);
            cF && (cF.forEach((FF => {
              let {
                win: cF,
                handler: IF
              } = FF;
              uI(cF, "pagehide", IF)
            })), this.pageHideHandlers.delete(FF))
          }
          addLoadListener(FF) {
            this.loadListener = FF
          }
          addPageHideListener(FF) {
            this.pageHideListener = FF
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(FF, cF) {
            const IF = this.mirror.getId(FF);
            return this.attachedIframes.set(IF, {
              element: FF,
              content: cF
            }), IF
          }
          attachIframe(FF, cF) {
            var IF;
            const KF = this.trackIframeContent(FF, cF);
            if (FF.contentDocument) {
              let cF = this.attachedDocuments.get(FF);
              cF || (cF = new Set, this.attachedDocuments.set(FF, cF)), cF.add(FF.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: KF,
                nextId: null,
                node: cF
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const sF = FF.contentWindow;
            if (this.recordCrossOriginIframes && sF && !this.nestedIframeListeners.has(sF)) {
              const cF = this.handleMessage.bind(this);
              iI((() => {
                sF.addEventListener("message", cF), this.nestedIframeListeners.set(sF, cF);
                let IF = this.attachedWindows.get(FF);
                IF || (IF = new Set, this.attachedWindows.set(FF, IF)), IF.add(sF)
              }))
            }
            iI((() => {
              const cF = FF.contentWindow;
              if (!cF) return;
              let IF = this.pageHideHandlers.get(FF);
              if (IF)
                for (const FF of IF)
                  if (FF.win === cF) return;
              const KF = () => {
                var cF;
                null === (cF = this.pageHideListener) || void 0 === cF || cF.call(this, FF), FF.contentDocument && this.mirror.removeNodeFromMap(FF.contentDocument)
              };
              cF.addEventListener("pagehide", KF), IF || (IF = new Set, this.pageHideHandlers.set(FF, IF)), IF.add({
                win: cF,
                handler: KF
              })
            })), null === (IF = this.loadListener) || void 0 === IF || IF.call(this, FF), FF.contentDocument && FF.contentDocument.adoptedStyleSheets && FF.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(FF.contentDocument.adoptedStyleSheets, this.mirror.getId(FF.contentDocument))
          }
          handleMessage(FF) {
            const cF = FF;
            if ("rrweb" !== cF.data.type || cF.origin !== cF.data.origin) return;
            if (!FF.source) return;
            const IF = this.crossOriginIframeMap.get(FF.source);
            if (!IF) return;
            const KF = this.transformCrossOriginEvent(IF, cF.data.event);
            KF && this.wrappedEmit(KF, cF.data.isCheckout)
          }
          transformCrossOriginEvent(FF, cF) {
            switch (cF.type) {
              case iF.FullSnapshot: {
                this.crossOriginIframeMirror.reset(FF), this.crossOriginIframeStyleMirror.reset(FF), this.replaceIdOnNode(cF.data.node, FF);
                const IF = cF.data.node.id;
                return this.crossOriginIframeRootIdMap.set(FF, IF), this.patchRootIdOnNode(cF.data.node, IF), this.trackIframeContent(FF, cF.data.node), {
                  timestamp: cF.timestamp,
                  type: iF.IncrementalSnapshot,
                  data: {
                    source: bF.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(FF),
                      nextId: null,
                      node: cF.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case iF.Meta:
              case iF.Load:
              case iF.DomContentLoaded:
                return !1;
              case iF.Plugin:
                return cF;
              case iF.Custom:
                return this.replaceIds(cF.data.payload, FF, ["id", "parentId", "previousId", "nextId"]), cF;
              case iF.IncrementalSnapshot:
                switch (cF.data.source) {
                  case bF.Mutation:
                    return cF.data.adds.forEach((cF => {
                      this.replaceIds(cF, FF, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(cF.node, FF);
                      const IF = this.crossOriginIframeRootIdMap.get(FF);
                      IF && this.patchRootIdOnNode(cF.node, IF)
                    })), cF.data.removes.forEach((cF => {
                      this.replaceIds(cF, FF, ["parentId", "id"])
                    })), cF.data.attributes.forEach((cF => {
                      this.replaceIds(cF, FF, ["id"])
                    })), cF.data.texts.forEach((cF => {
                      this.replaceIds(cF, FF, ["id"])
                    })), cF;
                  case bF.Drag:
                  case bF.TouchMove:
                  case bF.MouseMove:
                    return cF.data.positions.forEach((cF => {
                      this.replaceIds(cF, FF, ["id"])
                    })), cF;
                  case bF.ViewportResize:
                    return !1;
                  case bF.MediaInteraction:
                  case bF.MouseInteraction:
                  case bF.Scroll:
                  case bF.CanvasMutation:
                  case bF.Input:
                    return this.replaceIds(cF.data, FF, ["id"]), cF;
                  case bF.StyleSheetRule:
                  case bF.StyleDeclaration:
                    return this.replaceIds(cF.data, FF, ["id"]), this.replaceStyleIds(cF.data, FF, ["styleId"]), cF;
                  case bF.Font:
                    return cF;
                  case bF.Selection:
                    return cF.data.xB.forEach((cF => {
                      this.replaceIds(cF, FF, ["start", "end"])
                    })), cF;
                  case bF.AdoptedStyleSheet:
                    var IF;
                    return this.replaceIds(cF.data, FF, ["id"]), this.replaceStyleIds(cF.data, FF, ["styleIds"]), null === (IF = cF.data.styles) || void 0 === IF || IF.forEach((cF => {
                      this.replaceStyleIds(cF, FF, ["styleId"])
                    })), cF
                }
            }
            return !1
          }
          replace(FF, cF, IF, KF) {
            for (const sF of KF)(Array.isArray(cF[sF]) || "number" == typeof cF[sF]) && (cF[sF] = Array.isArray(cF[sF]) ? FF.getIds(IF, cF[sF]) : FF.getId(IF, cF[sF]));
            return cF
          }
          replaceIds(FF, cF, IF) {
            return this.replace(this.crossOriginIframeMirror, FF, cF, IF)
          }
          replaceStyleIds(FF, cF, IF) {
            return this.replace(this.crossOriginIframeStyleMirror, FF, cF, IF)
          }
          replaceIdOnNode(FF, cF) {
            this.replaceIds(FF, cF, ["id", "rootId"]), "childNodes" in FF && FF.childNodes.forEach((FF => {
              this.replaceIdOnNode(FF, cF)
            }))
          }
          patchRootIdOnNode(FF, cF) {
            FF.type === QF.Document || FF.rootId || (FF.rootId = cF), "childNodes" in FF && FF.childNodes.forEach((FF => {
              this.patchRootIdOnNode(FF, cF)
            }))
          }
          removeIframeById(FF) {
            const cF = this.attachedIframes.get(FF),
              IF = (null == cF ? void 0 : cF.element) || this.iframeElementsById.get(FF) || this.mirror.NAF(FF);
            if (this.iframeElementsById.delete(FF), IF) {
              const FF = IF.contentWindow,
                cF = this.attachedWindows.get(IF);
              cF && (cF.forEach((FF => {
                const cF = this.nestedIframeListeners.get(FF);
                cF && (uI(FF, "message", cF), this.nestedIframeListeners.delete(FF)), this.crossOriginIframeMap.delete(FF)
              })), this.attachedWindows.delete(IF)), FF && this.nestedIframeListeners.has(FF) && (uI(FF, "message", this.nestedIframeListeners.get(FF)), this.nestedIframeListeners.delete(FF)), FF && this.crossOriginIframeMap.delete(FF), this.iframes.delete(IF), this.disposeLoadListeners(IF), this.removePageHideListener(IF);
              const KF = this.attachedDocuments.get(IF);
              KF && (KF.forEach((FF => {
                iI((() => this.mirror.removeNodeFromMap(FF)))
              })), iI((() => hI(IF, KF))), this.attachedDocuments.delete(IF))
            }
            cF && this.attachedIframes.delete(FF)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const FF = [];
            this.attachedIframes.forEach(((cF, IF) => {
              this.mirror.has(IF) || FF.push(IF)
            })), FF.forEach((FF => this.removeIframeById(FF)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((FF, cF) => {
              let {
                content: IF
              } = FF;
              this.mirror.has(cF) ? this.mutationCb({
                adds: [{
                  parentId: cF,
                  nextId: null,
                  node: IF
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(cF)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && uI(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((FF, cF) => {
              uI(cF, "message", FF)
            })), this.nestedIframeListeners.clear();
            const FF = new Set;
            this.iframeElementsById.forEach((cF => FF.add(cF))), this.attachedIframes.forEach((cF => {
              let {
                element: IF
              } = cF;
              return FF.add(IF)
            })), FF.forEach((FF => {
              this.disposeLoadListeners(FF), this.removePageHideListener(FF)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        cK = class {
          constructor(FF) {
            sc(this, "shadowDoms", new WeakSet), sc(this, "mutationCb", void 0), sc(this, "scrollCb", void 0), sc(this, "bypassOptions", void 0), sc(this, "mirror", void 0), sc(this, "restoreHandlers", []), this.mutationCb = FF.mutationCb, this.scrollCb = FF.scrollCb, this.bypassOptions = FF.bypassOptions, this.mirror = FF.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(FF, cF) {
            var IF, sF;
            if (!ic(FF)) return;
            if (this.shadowDoms.has(FF)) return;
            this.shadowDoms.add(FF);
            const AF = null !== (IF = null === (sF = LF.host(FF)) || void 0 === sF ? void 0 : sF.ownerDocument) && void 0 !== IF ? IF : cF,
              {
                observer: uF,
                buffer: iF
              } = OI(KF(KF({}, this.bypassOptions), {}, {
                doc: AF,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), FF);
            this.restoreHandlers.push({
              doc: AF,
              handler() {
                uF.disconnect(), iF.destroy(), iF.releaseCanvasManager();
                const FF = lI.indexOf(iF); - 1 !== FF && lI.splice(FF, 1)
              }
            }), this.restoreHandlers.push({
              doc: AF,
              handler: UI(KF(KF({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: FF,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              FF.adoptedStyleSheets && FF.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(FF.adoptedStyleSheets, this.mirror.getId(LF.host(FF))), this.restoreHandlers.push({
                doc: AF,
                handler: NI({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, FF)
              })
            }), 0)
          }
          observeAttachShadow(FF) {
            iI((() => {
              const cF = FF.contentWindow,
                IF = FF.contentDocument;
              cF && IF && this.patchAttachShadow(cF.Element, IF)
            }))
          }
          patchAttachShadow(FF, cF) {
            const IF = this;
            this.restoreHandlers.push({
              doc: cF,
              handler: DF(FF.prototype, "attachShadow", (function(FF) {
                return function(KF) {
                  const sF = FF.call(this, KF),
                    AF = LF.shadowRoot(this);
                  return AF && LI(this) && IF.addShadowRoot(AF, cF), sF
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((FF => {
              let {
                handler: cF
              } = FF;
              try {
                cF()
              } catch (cF) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(FF) {
            const cF = [];
            for (const IF of this.restoreHandlers)
              if (IF.doc === FF) try {
                IF.handler()
              } catch (FF) {} else cF.push(IF);
            this.restoreHandlers = cF
          }
        },
        IK = "skip-frame";

      function KK(FF) {
        if ("object" != typeof FF || null === FF) return !1;
        const {
          x: cF,
          y: IF,
          width: KF,
          height: sF
        } = FF;
        return Number.isFinite(cF) && Number.isFinite(IF) && Number.isFinite(KF) && Number.isFinite(sF) && KF >= 0 && sF >= 0
      }
      for (var sK = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", AK = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), uK = 0; 64 > uK; uK++) AK[sK.charCodeAt(uK)] = uK;
      var iK = function(FF) {
          var cF, IF = new Uint8Array(FF),
            KF = IF.length,
            sF = "";
          for (cF = 0; KF > cF; cF += 3) sF += sK[IF[cF] >> 2], sF += sK[(3 & IF[cF]) << 4 | IF[cF + 1] >> 4], sF += sK[(15 & IF[cF + 1]) << 2 | IF[cF + 2] >> 6], sF += sK[63 & IF[cF + 2]];
          return KF % 3 == 2 ? sF = sF.substring(0, sF.length - 1) + "=" : KF % 3 == 1 && (sF = sF.substring(0, sF.length - 2) + "=="), sF
        },
        bK = !1,
        oK = new Map,
        rK = (FF, cF, IF) => {
          if (!FF || !QK(FF, cF) && "object" != typeof FF) return;
          const KF = function(FF, cF) {
            let IF = oK.get(FF);
            return IF || (IF = new Map, oK.set(FF, IF)), IF.has(cF) || IF.set(cF, []), IF.get(cF)
          }(IF, FF.constructor.name);
          let sF = KF.indexOf(FF);
          return -1 === sF && (sF = KF.length, KF.push(FF)), sF
        };

      function GK(FF, cF, IF, KF) {
        if (FF instanceof Array) return FF.map((FF => GK(FF, cF, IF, KF)));
        if (null === FF) return FF;
        if (FF instanceof Float32Array || FF instanceof Float64Array || FF instanceof Int32Array || FF instanceof Uint32Array || FF instanceof Uint8Array || FF instanceof Uint16Array || FF instanceof Int16Array || FF instanceof Int8Array || FF instanceof Uint8ClampedArray) return {
          rr_type: FF.constructor.name,
          args: [Object.values(FF)]
        };
        if (FF instanceof ArrayBuffer) return {
          rr_type: FF.constructor.name,
          base64: iK(FF)
        };
        if (FF instanceof DataView) return {
          rr_type: FF.constructor.name,
          args: [GK(FF.buffer, cF, IF, KF), FF.byteOffset, FF.byteLength]
        };
        if (FF instanceof HTMLImageElement) {
          const cF = FF.constructor.name,
            {
              src: IF
            } = FF;
          return {
            rr_type: cF,
            src: IF
          }
        }
        if (FF instanceof HTMLCanvasElement) {
          const cF = "HTMLImageElement";
          let IF;
          try {
            IF = FF.toDataURL(KF.type, KF.quality)
          } catch (FF) {
            throw function(FF) {
              "SecurityError" === (null == FF ? void 0 : FF.name) ? bK || (bK = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", FF)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", FF)
            }(FF), FF
          }
          return {
            rr_type: cF,
            src: IF
          }
        }
        return FF instanceof ImageData ? {
          rr_type: FF.constructor.name,
          args: [GK(FF.data, cF, IF, KF), FF.width, FF.height]
        } : QK(FF, cF) || "object" == typeof FF ? {
          rr_type: FF.constructor.name,
          index: rK(FF, cF, IF)
        } : FF
      }
      var kK = (FF, cF, IF, KF) => FF.map((FF => GK(FF, cF, IF, KF))),
        QK = (FF, cF) => {
          const IF = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((FF => "function" == typeof cF[FF]));
          return Boolean(IF.find((IF => FF instanceof cF[IF])))
        },
        YK = ["webgl", "webgl2"];

      function zK(FF) {
        return "nodeType" in FF
      }

      function BK(FF, cF, IF, sF) {
        const AF = [];
        try {
          if (sF) {
            const sF = function(FF, cF, IF) {
              const sF = FF.GPUCanvasContext;
              if ((null == sF ? void 0 : sF.prototype) && "function" == typeof sF.prototype.configure) return DF(sF.prototype, "configure", (function(sF) {
                return function(AF) {
                  const uF = function(FF) {
                    const {
                      canvas: cF
                    } = FF;
                    return cF && "object" == typeof cF ? cF : null
                  }(this);
                  if (!uF || zK(uF) && SI(uF, cF, IF, !0)) return sF.call(this, AF);
                  zK(uF) && !("__context" in uF) && (uF.__context = "webgpu");
                  const iF = function(FF) {
                    const cF = FF.GPUTextureUsage;
                    return cF ? cF.COPY_SRC | cF.RENDER_ATTACHMENT : null
                  }(FF);
                  return sF.call(this, null !== iF && AF ? KF(KF({}, AF), {}, {
                    usage: "number" == typeof AF.usage ? AF.usage | iF : iF
                  }) : AF)
                }
              }))
            }(FF, cF, IF);
            sF && AF.push(sF)
          }
          const uF = DF(FF.HTMLCanvasElement.prototype, "getContext", (function(FF) {
            return function(KF) {
              const AF = function(FF) {
                return "experimental-webgl" === FF ? "webgl" : FF
              }(KF);
              for (var uF = arguments.length, iF = new Array(uF > 1 ? uF - 1 : 0), bF = 1; bF < uF; bF++) iF[bF - 1] = arguments[bF];
              if (!SI(this, cF, IF, !0) && ("__context" in this || (this.__context = AF), sF && YK.includes(AF)))
                if (iF[0] && "object" == typeof iF[0]) {
                  const FF = iF[0];
                  FF.preserveDrawingBuffer || (FF.preserveDrawingBuffer = !0)
                } else iF.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return FF.apply(this, [KF, ...iF])
            }
          }));
          AF.push(uF)
        } catch (FF) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          AF.forEach((FF => FF()))
        }
      }

      function JK(FF, cF, IF, KF, sF, AF, uF) {
        const iF = [],
          bF = Object.getOwnPropertyNames(FF);
        for (const oF of bF)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(oF)) try {
            if ("function" != typeof FF[oF]) continue;
            const bF = DF(FF, oF, (function(FF) {
              return function() {
                for (var iF = arguments.length, bF = new Array(iF), rF = 0; rF < iF; rF++) bF[rF] = arguments[rF];
                const GF = FF.apply(this, bF);
                if (rK(GF, AF, this), this.canvas && "tagName" in this.canvas && !SI(this.canvas, KF, sF, !0)) {
                  let KF;
                  try {
                    KF = kK(bF, AF, this, uF)
                  } catch (FF) {}
                  KF && IF(this.canvas, {
                    type: cF,
                    property: oF,
                    args: KF
                  })
                }
                return GF
              }
            }));
            iF.push(bF)
          } catch (AF) {
            const uF = kI(FF, oF, {
              set(FF) {
                this.canvas && "tagName" in this.canvas && !SI(this.canvas, KF, sF, !0) && IF(this.canvas, {
                  type: cF,
                  property: oF,
                  args: [FF],
                  setter: !0
                })
              }
            });
            iF.push(uF)
          }
        return iF
      }
      var SK = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        VK = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", SK], {
          type: "text/javascript;charset=utf-8"
        });

      function tK(FF) {
        let cF;
        try {
          if (cF = VK && (self.URL || self.webkitURL).createObjectURL(VK), !cF) throw "";
          const IF = new Worker(cF, {
            name: null == FF ? void 0 : FF.name
          });
          return IF.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(cF)
          })), IF
        } catch (cF) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(SK), {
            name: null == FF ? void 0 : FF.name
          })
        }
      }
      var RK = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function pK(FF) {
        for (var cF = arguments.length, IF = new Array(cF > 1 ? cF - 1 : 0), KF = 1; KF < cF; KF++) IF[KF - 1] = arguments[KF];
        console.warn(`[replay] canvas capture: ${FF}`, ...IF)
      }
      var fK, MK, eK, DK = class {
          onFullSnapshot() {
            var FF;
            null === (FF = this.resetFrameDedup) || void 0 === FF || FF.call(this)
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
          constructor(FF) {
            sc(this, "pendingCanvasMutations", new Map), sc(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), sc(this, "mirror", void 0), sc(this, "mutationCb", void 0), sc(this, "resetObservers", void 0), sc(this, "frozen", !1), sc(this, "locked", !1), sc(this, "rafIdTimestamp", null), sc(this, "rafIdFlush", null), sc(this, "refCount", 0), sc(this, "torndown", !1), sc(this, "resetFrameDedup", null), sc(this, "processMutation", ((FF, cF) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(FF) || this.pendingCanvasMutations.set(FF, []), this.pendingCanvasMutations.get(FF).push(cF)
            }));
            const {
              sampling: cF = "all",
              win: IF,
              blockClass: KF,
              blockSelector: sF,
              recordCanvas: AF,
              dataURLOptions: uF,
              resolutionScale: iF,
              canvasMasking: bF
            } = FF;
            this.mutationCb = FF.mutationCb, this.mirror = FF.mirror, AF && "all" === cF && this.initCanvasMutationObserver(IF, KF, sF, uF), AF && "number" == typeof cF && this.initCanvasFPSObserver(cF, IF, KF, sF, {
              dataURLOptions: uF,
              resolutionScale: iF,
              canvasMasking: bF
            })
          }
          initCanvasFPSObserver(FF, cF, IF, KF, sF) {
            var uF = this;
            if (!("OffscreenCanvas" in cF)) return void pK("disabled because this browser does not support OffscreenCanvas");
            const iF = "number" == typeof sF.resolutionScale && Number.isFinite(sF.resolutionScale) ? Math.min(1, Math.max(.1, sF.resolutionScale)) : 1,
              bF = BK(cF, IF, KF, !0),
              oF = new Map;
            let rF;
            try {
              rF = new tK
            } catch (FF) {
              return pK(`disabled because the encode worker did not start. ${RK}`, FF), void bF()
            }
            let kF = !1;
            rF.onerror = FF => {
              var cF;
              kF = !0, pK(`stopped because the encode worker failed. ${RK}`, FF), cancelAnimationFrame(BF), null === (cF = rF.terminate) || void 0 === cF || cF.call(rF), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              rF.postMessage({
                resetFrameDedup: !0
              })
            }, rF.onmessage = FF => {
              const {
                id: cF
              } = FF.data;
              if (oF.set(cF, !1), !("base64" in FF.data)) return;
              const {
                base64: IF,
                type: KF,
                displayWidth: sF,
                displayHeight: AF
              } = FF.data;
              this.mutationCb({
                id: cF,
                type: GF["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, sF, AF]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: IF
                      }],
                      type: KF
                    }]
                  }, 0, 0, sF, AF]
                }],
                displayWidth: sF,
                displayHeight: AF
              })
            };
            let QF = !1,
              YF = !1;
            const zF = 1e3 / FF;
            let BF, JF = 0;
            const SF = FF => {
              var bF;
              kF || (JF && zF > FF - JF || (JF = FF, (() => {
                const FF = [],
                  sF = cF => {
                    try {
                      cF.querySelectorAll("canvas").forEach((cF => {
                        SI(cF, IF, KF, !0) || FF.push(cF)
                      })), cF.querySelectorAll("*").forEach((FF => {
                        FF.shadowRoot && sF(FF.shadowRoot)
                      }))
                    } catch (FF) {}
                  };
                return sF(cF.document), FF
              })().forEach((bF = AF((function*(FF) {
                const cF = uF.mirror.getId(FF);
                if (-1 !== cF && !oF.get(cF) && 0 !== FF.width && 0 !== FF.height) {
                  oF.set(cF, !0);
                  try {
                    if (["webgl", "webgl2"].includes(FF.__context)) {
                      var IF, KF;
                      const sF = FF.getContext(FF.__context);
                      if (null == sF || null === (IF = sF.isContextLost) || void 0 === IF ? void 0 : IF.call(sF)) return void oF.set(cF, !1);
                      !1 === (null == sF || null === (KF = sF.getContextAttributes()) || void 0 === KF ? void 0 : KF.preserveDrawingBuffer) && sF.clear(sF.COLOR_BUFFER_BIT)
                    }
                    const AF = FF.clientWidth || FF.width,
                      uF = FF.clientHeight || FF.height,
                      bF = Math.max(1, Math.round(AF * iF)),
                      GF = Math.max(1, Math.round(uF * iF)),
                      kF = function(FF, cF, IF, KF, sF, AF) {
                        if (!FF || "function" != typeof FF.regionsFn) return;
                        let uF;
                        try {
                          uF = FF.regionsFn(cF)
                        } catch (FF) {
                          return IK
                        }
                        if (void 0 === uF) return;
                        if (!Array.isArray(uF) || !uF.every(KK)) return IK;
                        const iF = IF / sF,
                          bF = KF / AF;
                        return uF.filter((FF => FF.width > 0 && FF.height > 0)).map((FF => {
                          const cF = Math.floor(FF.x * iF),
                            IF = Math.floor(FF.y * bF);
                          return {
                            x: cF,
                            y: IF,
                            width: Math.ceil((FF.x + FF.width) * iF) - cF,
                            height: Math.ceil((FF.y + FF.height) * bF) - IF
                          }
                        }))
                      }(sF.canvasMasking, FF, bF, GF, AF, uF);
                    if ("skip-frame" === kF) return QF || (QF = !0, pK("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void oF.set(cF, !1);
                    const YF = yield createImageBitmap(FF, 1 > iF ? {
                      resizeWidth: bF,
                      resizeHeight: GF,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: bF,
                      resizeHeight: GF
                    });
                    rF.postMessage({
                      id: cF,
                      bitmap: YF,
                      width: bF,
                      height: GF,
                      displayWidth: AF,
                      displayHeight: uF,
                      dataURLOptions: sF.dataURLOptions,
                      maskRegions: kF
                    }, [YF])
                  } catch (FF) {
                    YF || (YF = !0, pK("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", FF)), oF.set(cF, !1)
                  }
                }
              })), function(FF) {
                return bF.apply(this, arguments)
              }))), BF = requestAnimationFrame(SF))
            };
            BF = requestAnimationFrame(SF), this.resetObservers = () => {
              var FF;
              bF(), cancelAnimationFrame(BF), null === (FF = rF.terminate) || void 0 === FF || FF.call(rF), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(FF, cF, IF, KF) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const sF = BK(FF, cF, IF, !1),
              AF = function(FF, cF, IF, KF, sF) {
                const AF = [],
                  uF = Object.getOwnPropertyNames(cF.CanvasRenderingContext2D.prototype);
                for (const iF of uF) try {
                  if ("function" != typeof cF.CanvasRenderingContext2D.prototype[iF]) continue;
                  const uF = DF(cF.CanvasRenderingContext2D.prototype, iF, (function(AF) {
                    return function() {
                      for (var uF = arguments.length, bF = new Array(uF), oF = 0; oF < uF; oF++) bF[oF] = arguments[oF];
                      return SI(this.canvas, IF, KF, !0) || setTimeout((() => {
                        let IF;
                        try {
                          IF = kK(bF, cF, this, sF)
                        } catch (FF) {
                          return
                        }
                        FF(this.canvas, {
                          type: GF["2D"],
                          property: iF,
                          args: IF
                        })
                      }), 0), AF.apply(this, bF)
                    }
                  }));
                  AF.push(uF)
                } catch (sF) {
                  const uF = kI(cF.CanvasRenderingContext2D.prototype, iF, {
                    set(cF) {
                      SI(this.canvas, IF, KF, !0) || FF(this.canvas, {
                        type: GF["2D"],
                        property: iF,
                        args: [cF],
                        setter: !0
                      })
                    }
                  });
                  AF.push(uF)
                }
                return () => {
                  AF.forEach((FF => FF()))
                }
              }(this.processMutation.bind(this), FF, cF, IF, KF),
              uF = function(FF, cF, IF, KF, sF) {
                const AF = [];
                return void 0 !== cF.WebGLRenderingContext && AF.push(...JK(cF.WebGLRenderingContext.prototype, GF.WebGL, FF, IF, KF, cF, sF)), void 0 !== cF.WebGL2RenderingContext && AF.push(...JK(cF.WebGL2RenderingContext.prototype, GF.WebGL2, FF, IF, KF, cF, sF)), () => {
                  AF.forEach((FF => FF()))
                }
              }(this.processMutation.bind(this), FF, cF, IF, KF);
            this.resetObservers = () => {
              sF(), AF(), uF()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const FF = cF => {
              this.rafStamps.latestId = cF, this.rafIdTimestamp = requestAnimationFrame(FF)
            };
            this.rafIdTimestamp = requestAnimationFrame(FF)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((FF, cF) => {
              const IF = this.mirror.getId(cF);
              this.flushPendingCanvasMutationFor(cF, IF)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(FF, cF) {
            if (this.frozen || this.locked) return;
            const IF = this.pendingCanvasMutations.get(FF);
            if (!IF || -1 === cF) return;
            const KF = IF.map((FF => function(FF, cF) {
                if (null == FF) return {};
                var IF, KF, sF = function(FF, cF) {
                  if (null == FF) return {};
                  var IF = {};
                  for (var KF in FF)
                    if ({}.hasOwnProperty.call(FF, KF)) {
                      if (cF.includes(KF)) continue;
                      IF[KF] = FF[KF]
                    } return IF
                }(FF, cF);
                if (Object.getOwnPropertySymbols) {
                  var AF = Object.getOwnPropertySymbols(FF);
                  for (KF = 0; AF.length > KF; KF++) cF.includes(IF = AF[KF]) || {}.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
                }
                return sF
              }(FF, uF))),
              {
                type: sF
              } = IF[0];
            this.mutationCb({
              id: cF,
              type: sF,
              commands: KF
            }), this.pendingCanvasMutations.delete(FF)
          }
        },
        LK = class {
          constructor(FF) {
            var cF;
            sc(this, "trackedLinkElements", new WeakSet), sc(this, "pendingDeferredSheets", new Set), sc(this, "mutationCb", void 0), sc(this, "adoptedStyleSheetCb", void 0), sc(this, "maskAllElementAttributes", void 0), sc(this, "maskAttributeFn", void 0), sc(this, "styleMirror", new eI), this.mutationCb = FF.mutationCb, this.adoptedStyleSheetCb = FF.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (cF = FF.maskAllElementAttributes) && void 0 !== cF && cF, this.maskAttributeFn = FF.maskAttributeFn
          }
          attachLinkElement(FF, cF) {
            "_cssText" in cF.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: cF.id,
                attributes: cF.attributes
              }]
            }), this.trackLinkElement(FF)
          }
          beginDeferredLinkInlining(FF, cF) {
            if (-1 === cF || !FF.isConnected) return null;
            let IF = null,
              KF = null;
            try {
              KF = FF.sheet, KF && (IF = function(FF) {
                const cF = [];
                let IF = !1,
                  KF = null;
                const sF = new Map;

                function AF(FF) {
                  const sF = cF.pop();
                  if ("group" === sF.kind) {
                    if (null === FF) {
                      for (; cF.length > 0 && "group" === cF[cF.length - 1].kind;) cF.pop();
                      return void AF(null)
                    }
                    const IF = cF[cF.length - 1];
                    return IF.parts.push(FF), void(IF.index += 1)
                  }
                  if (!sF.importRule) return IF = !0, void(KF = FF);
                  uF(cF[cF.length - 1], sF.importRule, FF)
                }

                function uF(FF, cF, IF) {
                  try {
                    let sF;
                    try {
                      sF = IF || oc(cF)
                    } catch (FF) {
                      sF = cF.cssText
                    }
                    try {
                      var KF;
                      sF && (null === (KF = cF.styleSheet) || void 0 === KF ? void 0 : KF.href) && (sF = xc(sF, cF.styleSheet.href))
                    } catch (FF) {}
                    sF && FF.parts.push(sF), FF.index += 1
                  } catch (FF) {
                    AF(null)
                  }
                }

                function iF(FF) {
                  const IF = FF.rules[FF.index];
                  if ("sheet" === FF.kind && Yc(IF)) {
                    const KF = sF.get(IF);
                    return null === KF ? (FF.parts.push(IF.cssText), void(FF.index += 1)) : KF ? void cF.push({
                      kind: "sheet",
                      sheet: KF.sheet,
                      rules: KF.rules,
                      sheetHref: KF.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: IF
                    }) : void uF(FF, IF, null)
                  }
                  if (function(FF, IF) {
                      try {
                        const KF = function(FF) {
                          const cF = FF;
                          if (!cF.cssRules || 0 === cF.cssRules.length) return null;
                          if (cF.media && "string" == typeof cF.media.mediaText) return `@media ${cF.media.mediaText} {`;
                          if (zc(FF)) {
                            if ("number" == typeof cF.type && 1 !== cF.type) return null;
                            const IF = cF.style ? cF.style.cssText : "";
                            return `${FF.selectorText} {${IF?" "+IF:""}`
                          }
                          if ("containerName" in cF) return "string" != typeof cF.containerQuery || cF.containerName && !Bc.test(cF.containerName) ? null : `@container ${cF.containerName?`${cF.containerName} `:""}${cF.containerQuery} {`;
                          if ("string" == typeof cF.conditionText) {
                            let KF = "";
                            try {
                              var IF;
                              KF = (null === (IF = FF.constructor) || void 0 === IF ? void 0 : IF.name) || ""
                            } catch (FF) {
                              return null
                            }
                            return "" === KF || "Object" === KF || "CSSSupportsRule" === KF ? `@supports ${cF.conditionText} {` : null
                          }
                          return "string" == typeof cF.name ? "keyText" in cF.cssRules[0] ? Bc.test(cF.name) ? `@keyframes ${cF.name} {` : null : "" === cF.name ? "@layer {" : Jc.test(cF.name) ? `@layer ${cF.name} {` : null : null
                        }(FF);
                        if (null === KF) return !1;
                        const sF = IF.sheetHref;
                        return cF.push({
                          kind: "group",
                          rules: Array.from(FF.cssRules),
                          sheetHref: sF,
                          index: 0,
                          parts: [],
                          prelude: sF ? xc(KF, sF) : KF,
                          fixColons: "sheet" === IF.kind && zc(FF) && FF.selectorText.includes(":")
                        }), !0
                      } catch (FF) {
                        return !1
                      }
                    }(IF, FF)) return;
                  let KF = IF.cssText;
                  "sheet" === FF.kind && zc(IF) && IF.selectorText.includes(":") && (KF = Qc(KF)), FF.parts.push(FF.sheetHref ? xc(KF, FF.sheetHref) : KF), FF.index += 1
                }
                return function(FF) {
                  try {
                    const IF = FF.rules || FF.cssRules;
                    if (!IF) return !1;
                    EF(IF);
                    let KF = FF.href;
                    !KF && FF.ownerNode && (KF = FF.ownerNode.baseURI);
                    const AF = Array.from(IF);
                    return cF.push({
                        kind: "sheet",
                        sheet: FF,
                        rules: AF,
                        sheetHref: KF,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(FF, cF) {
                        const IF = [{
                          sheet: cF,
                          rules: FF,
                          index: 0
                        }];
                        for (; IF.length > 0;) {
                          const cF = IF[IF.length - 1];
                          if (cF.index >= cF.rules.length) {
                            IF.pop();
                            continue
                          }
                          const KF = cF.rules[cF.index];
                          if (cF.index += 1, !Yc(KF) || sF.has(KF)) continue;
                          let AF = null;
                          try {
                            AF = KF.styleSheet
                          } catch (FF) {
                            sF.set(KF, null);
                            continue
                          }
                          if (AF && !IF.some((FF => FF.sheet === AF))) try {
                            const FF = AF.rules || AF.cssRules;
                            if (!FF) continue;
                            EF(FF);
                            let cF = AF.href;
                            !cF && AF.ownerNode && (cF = AF.ownerNode.baseURI);
                            const uF = Array.from(FF);
                            sF.set(KF, {
                              sheet: AF,
                              rules: uF,
                              sheetHref: cF
                            }), IF.push({
                              sheet: AF,
                              rules: uF,
                              index: 0
                            })
                          } catch (FF) {}
                        }
                      }(AF, FF), !0
                  } catch (FF) {
                    return !1
                  }
                }(FF) || (IF = !0), {
                  advance(FF) {
                    if (IF) return !0;
                    const sF = CF();
                    let uF = FF > 0 ? FF : 1;
                    try {
                      for (; !IF && uF > 0;) {
                        const IF = cF[cF.length - 1];
                        if (IF.index >= IF.rules.length) {
                          let cF = null;
                          try {
                            if ("group" === IF.kind) {
                              const FF = IF.prelude + IF.parts.join("") + "}";
                              cF = IF.fixColons ? Qc(FF) : FF
                            } else cF = bc(IF.parts.join(""))
                          } catch (FF) {}
                          AF(cF)
                        } else {
                          uF -= 1;
                          try {
                            iF(IF)
                          } catch (FF) {
                            AF(null)
                          }
                        }
                      }
                    } catch (FF) {
                      IF = !0, KF = null
                    } finally {
                      WF(CF() - sF)
                    }
                    return IF
                  },
                  text: () => IF ? KF : null,
                  remainingRules() {
                    if (IF) return 0;
                    let FF = 0;
                    for (const IF of cF) FF += IF.rules.length - IF.index;
                    return FF
                  }
                }
              }(KF))
            } catch (FF) {}
            if (!IF || !KF) return cc(), null;
            const sF = IF;
            let AF = !1;
            const uF = {
              sheet: KF,
              invalidate() {
                AF = !0
              }
            };
            this.pendingDeferredSheets.add(uF);
            let iF = !1;
            return {
              advance: IF => {
                if (iF) return !0;
                const bF = CF(),
                  oF = PF();
                let rF = !0;
                try {
                  if (AF) return iF = !0, cc(), !0;
                  if (!sF.advance(IF)) return rF = !1, !1;
                  iF = !0;
                  const uF = sF.text();
                  if (!FF.isConnected) return !0;
                  let bF = null;
                  try {
                    bF = FF.sheet
                  } catch (FF) {}
                  return bF !== KF ? (cc(), !0) : uF ? (this.emitCssTextMutation(FF, cF, uF), !0) : (cc(), !0)
                } finally {
                  rF && this.pendingDeferredSheets.delete(uF), TF(GF = CF() - bF, null != (kF = oF) ? kF : xF) || (ZF.totalMs += GF, GF > ZF.slowestSliceMs && (ZF.slowestSliceMs = GF))
                }
                var GF, kF
              },
              remainingRules: () => sF.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(uF)
              }
            }
          }
          onCssomSheetMutation(FF) {
            if (FF && 0 !== this.pendingDeferredSheets.size)
              for (const cF of this.pendingDeferredSheets) cF.sheet === FF && (this.pendingDeferredSheets.delete(cF), cF.invalidate())
          }
          inlineDeferredLinkElement(FF, cF) {
            var IF;
            null === (IF = this.beginDeferredLinkInlining(FF, cF)) || void 0 === IF || IF.advance(1 / 0)
          }
          emitCssTextMutation(FF, cF, IF) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: cF,
                attributes: {
                  _cssText: pc({
                    element: FF,
                    name: "_cssText",
                    value: IF,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(FF) {
            this.trackedLinkElements.has(FF) || (this.trackedLinkElements.add(FF), this.trackStylesheetInLinkElement(FF))
          }
          adoptStyleSheets(FF, cF) {
            if (0 === FF.length) return;
            const IF = {
                id: cF,
                styleIds: []
              },
              KF = [];
            for (const sF of FF) {
              let FF;
              if (this.styleMirror.has(sF)) FF = this.styleMirror.getId(sF);
              else {
                const cF = this.styleMirror.add(sF);
                FF = cF;
                const IF = CF();
                try {
                  gF((() => {
                    try {
                      const FF = sF.rules || sF.cssRules;
                      FF && EF(FF)
                    } catch (FF) {}
                    KF.push({
                      styleId: cF,
                      rules: Array.from(sF.rules || CSSRule, ((FF, cF) => ({
                        rule: kc(FF, sF.href),
                        index: cF
                      })))
                    })
                  }))
                } finally {
                  WF(CF() - IF)
                }
              }
              IF.styleIds.push(FF)
            }
            KF.length > 0 && (IF.styles = KF), this.adoptedStyleSheetCb(IF)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), gc.forEach((FF => FF.abort())), gc.clear()
          }
          trackStylesheetInLinkElement(FF) {}
        },
        CK = class {
          constructor() {
            sc(this, "nodeMap", new WeakMap), sc(this, "active", !1)
          }
          inOtherBuffer(FF, cF) {
            const IF = this.nodeMap.get(FF);
            return IF && Array.from(IF).some((FF => FF !== cF))
          }
          add(FF, cF) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(FF, (this.nodeMap.get(FF) || new Set).add(cF))
          }
          destroy() {}
        },
        xK = !1;
      try {
        if (2 !== Array.from([1], (FF => 2 * FF))[0]) {
          var aK;
          const FF = document.createElement("iframe");
          document.body.appendChild(FF), Array.from = (null === (aK = FF.contentWindow) || void 0 === aK ? void 0 : aK.Array.from) || Array.from, document.body.removeChild(FF)
        }
      } catch (FF) {
        console.debug("Unable to override Array.from", FF)
      }
      var qK = new Sc,
        PK = new Set([bF.Mutation, bF.MediaInteraction, bF.StyleSheetRule, bF.CanvasMutation, bF.Font, bF.Log, bF.StyleDeclaration, bF.AdoptedStyleSheet]);

      function TK(FF) {
        const cF = window;
        if ("function" == typeof cF.requestIdleCallback) {
          const IF = cF.requestIdleCallback(FF, {
            timeout: 2e3
          });
          return {
            cancel() {
              var FF;
              return null === (FF = cF.cancelIdleCallback) || void 0 === FF ? void 0 : FF.call(cF, IF)
            }
          }
        }
        const IF = setTimeout(FF, 250);
        return {
          cancel: () => clearTimeout(IF)
        }
      }

      function dK() {
        let FF, cF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          IF = !1,
          sF = !1;
        const {
          emit: AF,
          checkoutEveryNms: uF,
          checkoutEveryNth: oF,
          blockClass: rF = "rr-block",
          blockSelector: GF = null,
          ignoreClass: kF = "rr-ignore",
          ignoreSelector: QF = null,
          maskTextClass: YF = "rr-mask",
          maskTextSelector: zF = null,
          inlineStylesheet: BF = !0,
          inlineStylesheetBudgetRules: JF,
          maskAllInputs: SF,
          maskInputOptions: VF,
          slimDOMOptions: tF,
          maskInputFn: RF,
          maskTextFn: pF,
          maskAllElementAttributes: fF = !1,
          maskAttributeFn: MF,
          hooks: eF,
          packFn: DF,
          sampling: CF = {},
          dataURLOptions: xF = {},
          canvasResolutionScale: aF,
          canvasMasking: PF,
          mousemoveWait: TF,
          recordDOM: dF = !0,
          recordCanvas: XF = !1,
          recordCrossOriginIframes: yF = !1,
          recordAfter: lF = ("DOMContentLoaded" === cF.recordAfter ? cF.recordAfter : "load"),
          userTriggeredOnInput: HF = !1,
          collectFonts: OF = !1,
          inlineImages: UF = !1,
          plugins: hF,
          keepIframeSrcFn: mF = () => !1,
          ignoreCSSAttributes: nF = new Set([]),
          attributeFilter: ZF,
          errorHandler: wF
        } = cF;
        ! function(FF) {
          xI = FF
        }(wF);
        const EF = KF({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, xF),
          gF = !yF || window.parent === window;
        let WF = !1;
        if (!gF) try {
          window.parent.document && (WF = !1)
        } catch (cF) {
          WF = !0
        }
        if (gF && !AF) throw new Error("emit function is required");
        if (!gF && !WF) return () => {};
        void 0 !== TF && void 0 === CF.mousemove && (CF.mousemove = TF), qK.reset();
        const vF = !0 === SF ? {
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
          } : void 0 !== VF ? VF : {
            password: !0
          },
          cc = KI(void 0 !== tF && tF);
        let Kc;
        ! function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in FF && !FF.NodeList.prototype.forEach && (FF.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in FF && !FF.DOMTokenList.prototype.forEach && (FF.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let sc = 0;
        const Ac = new Map;
        let uc, ic;
        const bc = FF => {
          for (const cF of hF || []) cF.eventProcessor && (FF = cF.eventProcessor(FF));
          return DF && !WF && (FF = DF(FF)), FF
        };
        fK = (FF, cF) => {
          var IF;
          const KF = FF;
          if (KF.timestamp = QI(), !(null === (IF = lI[0]) || void 0 === IF ? void 0 : IF.isFrozen()) || KF.type === iF.FullSnapshot || KF.type === iF.IncrementalSnapshot && PK.has(KF.data.source) || lI.forEach((FF => FF.unfreeze())), gF) null == AF || AF(bc(KF), cF);
          else if (WF) {
            const FF = {
              type: "rrweb",
              event: bc(KF),
              origin: window.location.origin,
              isCheckout: cF
            };
            window.parent.postMessage(FF, "*")
          }
          if (KF.type === iF.FullSnapshot) Kc = KF, sc = 0;
          else if (KF.type === iF.IncrementalSnapshot) {
            if (KF.data.source === bF.Mutation && KF.data.isAttachIframe) return;
            sc++, (oF && sc >= oF || uF && KF.timestamp - Kc.timestamp > uF) && MK(!0)
          }
        };
        const oc = FF => {
            if (FF.removes && FF.removes.length > 0) {
              const cF = FF.adds.length > 0 ? new Set(FF.adds.map((FF => FF.node.id))) : null,
                IF = new Set;
              if (FF.adds.length > 0)
                for (const KF of FF.adds) {
                  const FF = qK.NAF(KF.node.id);
                  FF && "IFRAME" === FF.nodeName && IF.add(FF)
                }
              FF.removes.forEach((FF => {
                let {
                  id: KF
                } = FF;
                if (cF && cF.has(KF)) return;
                const sF = Qc.getIframeElementById(KF);
                sF && IF.has(sF) ? Qc.forgetIframeId(KF) : (null == uc || uc(KF), Qc.removeIframeById(KF))
              })), null == ic || ic(), Qc.cleanupDetachedIframes()
            }
            fK({
              type: iF.IncrementalSnapshot,
              data: KF({
                source: bF.Mutation
              }, FF)
            })
          },
          rc = FF => fK({
            type: iF.IncrementalSnapshot,
            data: KF({
              source: bF.Scroll
            }, FF)
          }),
          Gc = FF => fK({
            type: iF.IncrementalSnapshot,
            data: KF({
              source: bF.CanvasMutation
            }, FF)
          }),
          kc = new LK({
            mutationCb: oc,
            adoptedStyleSheetCb: FF => fK({
              type: iF.IncrementalSnapshot,
              data: KF({
                source: bF.AdoptedStyleSheet
              }, FF)
            }),
            maskAllElementAttributes: fF,
            maskAttributeFn: MF
          }),
          Qc = new FK({
            mirror: qK,
            mutationCb: oc,
            stylesheetManager: kc,
            recordCrossOriginIframes: yF,
            wrappedEmit: fK
          });
        for (const KF of hF || []) KF.getMirror && KF.getMirror({
          nodeMirror: qK,
          crossOriginIframeMirror: Qc.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: Qc.crossOriginIframeStyleMirror
        });
        const Yc = new CK,
          zc = null == PF ? void 0 : PF.configured;
        eK = new DK({
          recordCanvas: XF,
          mutationCb: Gc,
          win: window,
          blockClass: rF,
          blockSelector: GF,
          mirror: qK,
          sampling: CF.canvas,
          dataURLOptions: EF,
          resolutionScale: aF,
          canvasMasking: PF
        });
        const Bc = new cK({
          mutationCb: oc,
          scrollCb: rc,
          bypassOptions: {
            blockClass: rF,
            blockSelector: GF,
            maskTextClass: YF,
            maskTextSelector: zF,
            inlineStylesheet: BF,
            maskInputOptions: vF,
            dataURLOptions: EF,
            maskTextFn: pF,
            maskInputFn: RF,
            maskAllElementAttributes: fF,
            maskAttributeFn: MF,
            recordCanvas: XF,
            canvasMaskingConfigured: zc,
            inlineImages: UF,
            sampling: CF,
            slimDOMOptions: cc,
            iframeManager: Qc,
            stylesheetManager: kc,
            canvasManager: eK,
            keepIframeSrcFn: mF,
            processedNodeManager: Yc,
            attributeFilter: ZF
          },
          mirror: qK
        });
        MK = function() {
          let cF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (dF) {
            jF(JF);
            try {
              if (fK({
                  type: iF.Meta,
                  data: {
                    href: window.location.href,
                    width: BI(),
                    height: zI()
                  }
                }, cF), IF) return;
              null == FF || FF.cancel(), FF = void 0, kc.reset(), Bc.init(), lI.forEach((FF => FF.lock()));
              let KF = null,
                sF = [];
              try {
                KF = function(FF, cF) {
                  const {
                    mirror: IF = new Sc,
                    blockClass: KF = "rr-block",
                    blockSelector: sF = null,
                    maskTextClass: AF = "rr-mask",
                    maskTextSelector: uF = null,
                    inlineStylesheet: iF = !0,
                    inlineImages: bF = !1,
                    recordCanvas: oF = !1,
                    canvasMaskingConfigured: rF,
                    maskAllInputs: GF = !1,
                    maskTextFn: kF,
                    maskInputFn: QF,
                    maskAllElementAttributes: YF = !1,
                    maskAttributeFn: zF,
                    slimDOM: BF = !1,
                    dataURLOptions: JF,
                    preserveWhiteSpace: SF,
                    onSerialize: VF,
                    onIframeLoad: tF,
                    iframeLoadTimeout: RF,
                    onIframeListenerRegistered: pF,
                    onStylesheetLoad: fF,
                    stylesheetLoadTimeout: MF,
                    keepIframeSrcFn: eF = () => !1,
                    maxDepth: DF,
                    inlineStylesheetBudgetRules: LF
                  } = cF || {}, CF = !0 === GF ? {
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
                  } : !1 === GF ? {
                    password: !0
                  } : GF, xF = KI(BF);
                  jF(LF);
                  try {
                    return II(FF, {
                      doc: FF,
                      mirror: IF,
                      blockClass: KF,
                      blockSelector: sF,
                      maskTextClass: AF,
                      maskTextSelector: uF,
                      skipChild: !1,
                      inlineStylesheet: iF,
                      maskInputOptions: CF,
                      maskTextFn: kF,
                      maskInputFn: QF,
                      maskAllElementAttributes: YF,
                      maskAttributeFn: zF,
                      slimDOMOptions: xF,
                      dataURLOptions: JF,
                      inlineImages: bF,
                      recordCanvas: oF,
                      canvasMaskingConfigured: rF,
                      preserveWhiteSpace: SF,
                      onSerialize: VF,
                      onIframeLoad: tF,
                      iframeLoadTimeout: RF,
                      onIframeListenerRegistered: pF,
                      onStylesheetLoad: fF,
                      stylesheetLoadTimeout: MF,
                      keepIframeSrcFn: eF,
                      newlyAddedElement: !1,
                      maxDepth: DF
                    })
                  } finally {
                    NF()
                  }
                }(document, {
                  mirror: qK,
                  blockClass: rF,
                  blockSelector: GF,
                  maskTextClass: YF,
                  maskTextSelector: zF,
                  inlineStylesheet: BF,
                  maskAllInputs: vF,
                  inlineStylesheetBudgetRules: JF,
                  maskTextFn: pF,
                  maskInputFn: RF,
                  maskAllElementAttributes: fF,
                  maskAttributeFn: MF,
                  slimDOM: cc,
                  dataURLOptions: EF,
                  recordCanvas: XF,
                  canvasMaskingConfigured: zc,
                  inlineImages: UF,
                  onSerialize(FF) {
                    pI(FF, qK) && Qc.addIframe(FF), fI(FF, qK) && kc.trackLinkElement(FF), MI(FF) && Bc.addShadowRoot(LF.shadowRoot(FF), document)
                  },
                  onIframeLoad(FF, cF) {
                    Qc.attachIframe(FF, cF), Bc.observeAttachShadow(FF)
                  },
                  onIframeListenerRegistered(FF, cF) {
                    Qc.registerLoadListenerDisposer(FF, cF)
                  },
                  onStylesheetLoad(FF, cF) {
                    kc.attachLinkElement(FF, cF)
                  },
                  keepIframeSrcFn: mF
                })
              } finally {
                sF = Fc()
              }
              if (IF) return;
              if (!KF) return console.warn("Failed to snapshot the document");
              if (fK({
                  type: iF.FullSnapshot,
                  data: {
                    node: KF,
                    initialOffset: YI(window)
                  }
                }, cF), IF) return;
              if (lI.forEach((FF => FF.unlock())), eK.onFullSnapshot(), sF.length) {
                const cF = function(FF, cF, IF) {
                  let KF = !1,
                    sF = null,
                    AF = 0,
                    uF = null;
                  const iF = () => null !== uF || FF.length > AF,
                    bF = () => {
                      const IF = FF[AF];
                      FF[AF] = null, AF += 1, IF && iI((() => {
                        uF = cF.beginDeferredLinkInlining(IF, qK.getId(IF))
                      }))
                    },
                    oF = () => {
                      if (!uF) return;
                      const FF = uF;
                      let cF = !0;
                      iI((() => {
                        cF = FF.advance(200)
                      })), cF && (uF = null)
                    },
                    rF = FF => {
                      if (sF = null, KF) return;
                      let cF = 0;
                      do {
                        try {
                          uF || bF(), oF()
                        } catch (FF) {
                          null == uF || uF.discard(), uF = null, Ic(1)
                        }
                        cF += 1
                      } while (!KF && iF() && (FF ? !FF.didTimeout && FF.timeRemaining() > 5 : 10 > cF));
                      KF || (iF() ? sF = TK(rF) : IF())
                    };
                  return sF = TK(rF), {
                    cancel() {
                      KF = !0, null == uF || uF.discard(), uF = null, null == sF || sF.cancel(), sF = null
                    },
                    flush() {
                      if (KF) return;
                      KF = !0, null == sF || sF.cancel(), sF = null;
                      let cF = 0,
                        rF = 0;
                      for (; iF() && 50 > cF;) {
                        uF || bF();
                        const IF = uF;
                        if (IF)
                          if (Math.floor(IF.remainingRules() / 200) + 1 > 50 - cF) IF.discard(), uF = null, rF += 1;
                          else {
                            try {
                              oF()
                            } catch (FF) {
                              null == uF || uF.discard(), uF = null, rF += 1
                            }
                            cF += 1
                          }
                      }
                      if (iF() || rF > 0) {
                        let cF = rF + (null !== uF ? 1 : 0);
                        for (let IF = AF; FF.length > IF; IF++) null !== FF[IF] && (cF += 1);
                        Ic(cF), null == uF || uF.discard(), uF = null
                      }
                      IF()
                    }
                  }
                }(sF, kc, (() => {
                  FF === cF && (FF = void 0)
                }));
                FF = cF
              }
              yF && Qc.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && kc.adoptStyleSheets(document.adoptedStyleSheets, qK.getId(document))
            } finally {
              NF()
            }
          }
        };
        try {
          const cF = [];
          cF.push(AI("pagehide", (() => {
            try {
              null == FF || FF.flush()
            } catch (cF) {}
            FF = void 0
          }), window));
          for (const FF of ["visibilitychange", "freeze", "resume"]) cF.push(AI(FF, qF, document));
          uc = FF => {
            const IF = Ac.get(FF);
            IF && (IF.forEach((FF => {
              iI(FF);
              const IF = cF.indexOf(FF); - 1 !== IF && cF.splice(IF, 1)
            })), Ac.delete(FF))
          }, ic = () => {
            for (const [cF] of Ac) {
              const IF = qK.NAF(cF);
              if (IF) try {
                IF.contentDocument && IF.contentDocument.defaultView || null == uc || uc(cF)
              } catch (FF) {
                null == uc || uc(cF)
              } else null == uc || uc(cF)
            }
          };
          const AF = FF => {
            var cF;
            return yI(EI)({
              mutationCb: oc,
              mousemoveCb: (FF, cF) => fK({
                type: iF.IncrementalSnapshot,
                data: {
                  source: cF,
                  positions: FF
                }
              }),
              mouseInteractionCb: FF => fK({
                type: iF.IncrementalSnapshot,
                data: KF({
                  source: bF.MouseInteraction
                }, FF)
              }),
              scrollCb: rc,
              viewportResizeCb: FF => fK({
                type: iF.IncrementalSnapshot,
                data: KF({
                  source: bF.ViewportResize
                }, FF)
              }),
              inputCb: FF => fK({
                type: iF.IncrementalSnapshot,
                data: KF({
                  source: bF.Input
                }, FF)
              }),
              mediaInteractionCb: FF => fK({
                type: iF.IncrementalSnapshot,
                data: KF({
                  source: bF.MediaInteraction
                }, FF)
              }),
              styleSheetRuleCb: FF => fK({
                type: iF.IncrementalSnapshot,
                data: KF({
                  source: bF.StyleSheetRule
                }, FF)
              }),
              styleDeclarationCb: FF => fK({
                type: iF.IncrementalSnapshot,
                data: KF({
                  source: bF.StyleDeclaration
                }, FF)
              }),
              canvasMutationCb: Gc,
              fontCb: FF => fK({
                type: iF.IncrementalSnapshot,
                data: KF({
                  source: bF.Font
                }, FF)
              }),
              selectionCb(FF) {
                fK({
                  type: iF.IncrementalSnapshot,
                  data: KF({
                    source: bF.Selection
                  }, FF)
                })
              },
              customElementCb(FF) {
                fK({
                  type: iF.IncrementalSnapshot,
                  data: KF({
                    source: bF.CustomElement
                  }, FF)
                })
              },
              blockClass: rF,
              ignoreClass: kF,
              ignoreSelector: QF,
              maskTextClass: YF,
              maskTextSelector: zF,
              maskInputOptions: vF,
              inlineStylesheet: BF,
              sampling: CF,
              recordDOM: dF,
              recordCanvas: XF,
              canvasMaskingConfigured: zc,
              inlineImages: UF,
              userTriggeredOnInput: HF,
              collectFonts: OF,
              doc: FF,
              maskInputFn: RF,
              maskTextFn: pF,
              maskAllElementAttributes: fF,
              maskAttributeFn: MF,
              keepIframeSrcFn: mF,
              blockSelector: GF,
              slimDOMOptions: cc,
              dataURLOptions: EF,
              mirror: qK,
              iframeManager: Qc,
              stylesheetManager: kc,
              shadowDomManager: Bc,
              processedNodeManager: Yc,
              canvasManager: eK,
              ignoreCSSAttributes: nF,
              attributeFilter: ZF,
              plugins: (null == hF || null === (cF = hF.filter((FF => FF.observer))) || void 0 === cF ? void 0 : cF.map((FF => ({
                name: FF.name,
                observer: FF.observer,
                options: FF.options,
                callback: cF => fK({
                  type: iF.Plugin,
                  data: {
                    plugin: FF.name,
                    payload: cF
                  }
                })
              })))) || []
            }, eF)
          };
          Qc.addLoadListener((FF => {
            try {
              const IF = qK.getId(FF),
                KF = AF(FF.contentDocument);
              if ("function" == typeof KF && (cF.push(KF), -1 !== IF)) {
                let FF = Ac.get(IF);
                FF || (FF = new Set, Ac.set(IF, FF)), FF.add(KF)
              }
            } catch (cF) {
              console.warn(cF)
            }
          })), Qc.addPageHideListener((FF => {
            const cF = qK.getId(FF);
            null == uc || uc(cF), hI(FF)
          }));
          let uF = -1;
          const oF = FF => fK({
              type: iF.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: FF
              }
            }),
            JF = () => {
              var FF, cF, IF, KF;
              const sF = document,
                AF = null !== (FF = null !== (cF = null !== (IF = null !== (KF = sF.fullscreenElement) && void 0 !== KF ? KF : sF.webkitFullscreenElement) && void 0 !== IF ? IF : sF.mozFullScreenElement) && void 0 !== cF ? cF : sF.msFullscreenElement) && void 0 !== FF ? FF : null,
                iF = AF ? qK.getId(AF) : -1;
              iF !== uF && (-1 !== uF && oF({
                id: uF,
                enter: !1
              }), uF = iF, -1 !== iF && oF({
                id: iF,
                enter: !0
              }))
            },
            SF = () => {
              if (IF || sF) return;
              if (sF = !0, MK(), IF) return;
              const FF = AF(document);
              IF ? "function" == typeof FF && bI([FF]) : ("function" == typeof FF && cF.push(FF), cF.push(AI("fullscreenchange", JF)), cF.push(AI("webkitfullscreenchange", JF)), cF.push(AI("mozfullscreenchange", JF)), cF.push(AI("MSFullscreenChange", JF)), xK = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? SF() : (cF.push(AI("DOMContentLoaded", (() => {
            fK({
              type: iF.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === lF && setTimeout(SF, 0)
          }))), cF.push(AI("load", (() => {
            fK({
              type: iF.Load,
              data: {}
            }), "load" === lF && SF()
          }), window))), () => {
            IF = !0;
            try {
              null == FF || FF.flush()
            } catch (cF) {}
            FF = void 0, bI(cF), Yc.destroy(), Qc.removeLoadListener(), Qc.destroy(), Ac.clear(), Bc.reset(), qK.reset(), xK = !1, xI = void 0
          }
        } catch (cF) {
          console.warn(cF)
        }
      }
      dK.addCustomEvent = (FF, cF) => {
        if (!xK) throw new Error("please add custom event after start recording");
        fK({
          type: iF.Custom,
          data: {
            tag: FF,
            payload: cF
          }
        })
      }, dK.freezePage = () => {
        lI.forEach((FF => FF.freeze()))
      }, dK.takeFullSnapshot = FF => {
        if (!xK) throw new Error("please take full snapshot after start recording");
        MK(FF)
      }, dK.isRecording = () => xK, dK.mirror = qK, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var XK = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${XK.source}`, "i"), new RegExp(XK.source, "gi"), "0".repeat(32), "0".repeat(16);
      var yK = Object.create(null);

      function lK(FF) {
        return lK = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
          return typeof FF
        } : function(FF) {
          return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
        }, lK(FF)
      }

      function HK(FF, cF, IF) {
        return (cF = function(FF) {
          var cF = function(FF) {
            if ("object" != lK(FF) || !FF) return FF;
            var cF = FF[Symbol.toPrimitive];
            if (void 0 !== cF) {
              var IF = cF.call(FF, "string");
              if ("object" != lK(IF)) return IF;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(FF)
          }(FF);
          return "symbol" == lK(cF) ? cF : cF + ""
        }(cF)) in FF ? Object.defineProperty(FF, cF, {
          value: IF,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : FF[cF] = IF, FF
      }
      yK.Node = Object.create(null), yK.ShadowRoot = Object.create(null), yK.MutationObserver = Object.create(null), yK.Element = Object.create(null);
      var OK = class {
          constructor(FF) {
            HK(this, "fileName", void 0), HK(this, "functionName", void 0), HK(this, "lineNumber", void 0), HK(this, "columnNumber", void 0), this.fileName = FF.fileName || "", this.functionName = FF.functionName || "", this.lineNumber = FF.lineNumber, this.columnNumber = FF.columnNumber
          }
          toString() {
            const FF = this.lineNumber || "",
              cF = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${FF}:${cF})` : `${this.fileName}:${FF}:${cF}`
          }
        },
        UK = /(^|@)\S+:\d+/,
        hK = /^\s*at .*(\S+:\d+|\(native\))/m,
        mK = /^(eval@)?(\[native code])?$/,
        nK = {
          parse(FF) {
            return FF ? void 0 !== FF.stacktrace || void 0 !== FF["opera#sourceloc"] ? this.parseOpera(FF) : FF.stack && FF.stack.match(hK) ? this.parseV8OrIE(FF) : FF.stack ? this.parseFFOrSafari(FF) : [] : []
          },
          extractLocation(FF) {
            if (-1 === FF.indexOf(":")) return [FF];
            const cF = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(FF.replace(/[()]/g, ""));
            if (!cF) throw new Error(`Cannot parse given url: ${FF}`);
            return [cF[1], cF[2] || void 0, cF[3] || void 0]
          },
          parseV8OrIE(FF) {
            return FF.stack.split("\n").filter((function(FF) {
              return !!FF.match(hK)
            }), this).map((function(FF) {
              FF.indexOf("(eval ") > -1 && (FF = FF.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let cF = FF.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const IF = cF.match(/ (\((.+):(\d+):(\d+)\)$)/);
              cF = IF ? cF.replace(IF[0], "") : cF;
              const KF = cF.split(/\s+/).slice(1),
                sF = this.extractLocation(IF ? IF[1] : KF.pop());
              return new OK({
                functionName: KF.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(sF[0]) > -1 ? void 0 : sF[0],
                lineNumber: sF[1],
                columnNumber: sF[2]
              })
            }), this)
          },
          parseFFOrSafari(FF) {
            return FF.stack.split("\n").filter((function(FF) {
              return !FF.match(mK)
            }), this).map((function(FF) {
              if (FF.indexOf(" > eval") > -1 && (FF = FF.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === FF.indexOf("@") && -1 === FF.indexOf(":")) return new OK({
                functionName: FF
              });
              {
                const cF = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  IF = FF.match(cF),
                  KF = IF && IF[1] ? IF[1] : void 0,
                  sF = this.extractLocation(FF.replace(cF, ""));
                return new OK({
                  functionName: KF,
                  fileName: sF[0],
                  lineNumber: sF[1],
                  columnNumber: sF[2]
                })
              }
            }), this)
          },
          parseOpera(FF) {
            return !FF.stacktrace || FF.message.indexOf("\n") > -1 && FF.message.split("\n").length > FF.stacktrace.split("\n").length ? this.parseOpera9(FF) : FF.stack ? this.parseOpera11(FF) : this.parseOpera10(FF)
          },
          parseOpera9(FF) {
            const cF = /Line (\d+).*script (?:in )?(\S+)/i,
              IF = FF.message.split("\n"),
              KF = [];
            for (let sF = 2, AF = IF.length; AF > sF; sF += 2) {
              const FF = cF.exec(IF[sF]);
              FF && KF.push(new OK({
                fileName: FF[2],
                lineNumber: parseFloat(FF[1])
              }))
            }
            return KF
          },
          parseOpera10(FF) {
            const cF = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              IF = FF.stacktrace.split("\n"),
              KF = [];
            for (let sF = 0, AF = IF.length; AF > sF; sF += 2) {
              const FF = cF.exec(IF[sF]);
              FF && KF.push(new OK({
                functionName: FF[3] || void 0,
                fileName: FF[2],
                lineNumber: parseFloat(FF[1])
              }))
            }
            return KF
          },
          parseOpera11(FF) {
            return FF.stack.split("\n").filter((function(FF) {
              return !!FF.match(UK) && !FF.match(/^Error created at/)
            }), this).map((function(FF) {
              const cF = FF.split("@"),
                IF = this.extractLocation(cF.pop());
              return new OK({
                functionName: (cF.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: IF[0],
                lineNumber: IF[1],
                columnNumber: IF[2]
              })
            }), this)
          }
        };

      function ZK(FF) {
        if (!FF || !FF.outerHTML) return "";
        let cF = "";
        for (; FF.parentElement;) {
          let IF = FF.localName;
          if (!IF) break;
          IF = IF.toLowerCase();
          const KF = FF.parentElement,
            sF = [];
          if (KF.children && KF.children.length > 0)
            for (let FF = 0; KF.children.length > FF; FF++) {
              const cF = KF.children[FF];
              cF.localName && cF.localName.toLowerCase && cF.localName.toLowerCase() === IF && sF.push(cF)
            }
          sF.length > 1 && (IF += `:eq(${sF.indexOf(FF)})`), cF = IF + (cF ? ">" + cF : ""), FF = KF
        }
        return cF
      }

      function jK(FF) {
        return Array.isArray(FF)
      }

      function NK(FF) {
        return "object" == typeof FF && null !== FF && !jK(FF)
      }

      function wK(FF, cF) {
        if (0 === cF) return !0;
        const IF = Object.keys(FF);
        for (const KF of IF)
          if (NK(FF[KF]) && wK(FF[KF], cF - 1)) return !0;
        return !1
      }

      function EK(FF, cF) {
        const IF = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(IF, cF);
        const KF = [],
          sF = [];
        return JSON.stringify(FF, (function(FF, cF) {
          if (KF.length > 0) {
            const IF = KF.indexOf(this);
            ~IF ? KF.splice(IF + 1) : KF.push(this), ~IF ? sF.splice(IF, 1 / 0, FF) : sF.push(FF), ~KF.indexOf(cF) && (cF = KF[0] === cF ? "[Circular ~]" : "[Circular ~." + sF.slice(0, KF.indexOf(cF)).join(".") + "]")
          } else KF.push(cF);
          if (null === cF) return cF;
          if (void 0 === cF) return "undefined";
          if (NK(AF = cF) && Object.keys(AF).length > IF.numOfKeysLimit || "function" == typeof AF || NK(AF) && wK(AF, IF.depthOfLimit)) return function(FF) {
            let cF = FF.toString();
            return IF.stringLengthLimit && cF.length > IF.stringLengthLimit && (cF = `${cF.slice(0,IF.stringLengthLimit)}...`), cF
          }(cF);
          var AF;
          if ("bigint" == typeof cF) return cF.toString() + "n";
          if (cF instanceof Event) {
            const FF = {};
            for (const IF in cF) {
              const KF = cF[IF];
              FF[IF] = jK(KF) ? ZK(KF.length ? KF[0] : null) : KF
            }
            return FF
          }
          return cF instanceof Node ? cF instanceof HTMLElement ? cF ? cF.outerHTML : "" : cF.nodeName : cF instanceof Error ? cF.stack ? cF.stack + "\nEnd of stack for Error object" : cF.name + ": " + cF.message : cF
        }))
      }
      var gK = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function WK(FF, cF, IF) {
        const KF = IF ? Object.assign({}, gK, IF) : gK,
          sF = KF.logger;
        if (!sF) return () => {};
        let AF;
        AF = "string" == typeof sF ? cF[sF] : sF;
        let uF = 0,
          iF = !1,
          bF = !0;
        const oF = [];
        if (KF.level.includes("error")) {
          const IF = cF => {
            const IF = cF.message;
            FF({
              level: "error",
              trace: nK.parse(cF.error).map((FF => FF.toString())),
              payload: [EK(IF, KF.stringifyOptions)]
            })
          };
          cF.addEventListener("error", IF), oF.push((() => {
            cF.removeEventListener("error", IF)
          }));
          const sF = cF => {
            let IF, sF;
            cF.reason instanceof Error ? (IF = cF.reason, sF = [EK(`Uncaught (in promise) ${IF.name}: ${IF.message}`, KF.stringifyOptions)]) : (IF = new Error, sF = [EK("Uncaught (in promise)", KF.stringifyOptions), EK(cF.reason, KF.stringifyOptions)]), FF({
              level: "error",
              trace: nK.parse(IF).map((FF => FF.toString())),
              payload: sF
            })
          };
          cF.addEventListener("unhandledrejection", sF), oF.push((() => {
            cF.removeEventListener("unhandledrejection", sF)
          }))
        }
        for (const GF of KF.level) oF.push(rF(AF, GF));
        return () => {
          bF = !1, oF.forEach((FF => FF()))
        };

        function rF(cF, IF) {
          return cF[IF] ? function(sF, AF) {
            try {
              if (!(AF in sF)) return () => {};
              const oF = sF[AF],
                rF = {
                  next: oF
                },
                GF = (sF => function() {
                  for (var AF = arguments.length, oF = new Array(AF), rF = 0; rF < AF; rF++) oF[rF] = arguments[rF];
                  if (sF.apply(cF, oF), bF && !("assert" === IF && oF[0] || iF)) {
                    iF = !0;
                    try {
                      const cF = nK.parse(new Error).map((FF => FF.toString())).splice(1),
                        sF = ("assert" === IF ? oF.slice(1) : oF).map((FF => EK(FF, KF.stringifyOptions)));
                      uF++, KF.lengthThreshold > uF ? FF({
                        level: IF,
                        trace: cF,
                        payload: sF
                      }) : uF === KF.lengthThreshold && FF({
                        level: "warn",
                        trace: [],
                        payload: [EK("The number of log records reached the threshold.")]
                      })
                    } catch (FF) {
                      sF.apply(cF, ["rrweb logger error:", FF, ...oF])
                    } finally {
                      iF = !1
                    }
                  }
                })((function() {
                  for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
                  return rF.next.apply(this, cF)
                }));
              return "function" == typeof GF && (GF.prototype = GF.prototype || {}, Object.defineProperties(GF, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: oF
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: rF
                }
              })), sF[AF] = GF, () => {
                if (sF[AF] === GF) return void(sF[AF] = rF.next);
                const FF = FF => {
                  var cF;
                  return "function" == typeof FF ? null !== (cF = FF.__rrweb_layer__) && void 0 !== cF ? cF : FF.__posthog_layer__ : void 0
                };
                let cF = sF[AF],
                  IF = FF(cF);
                for (; IF;) {
                  if (IF.next === GF) return void(IF.next = rF.next);
                  cF = IF.next, IF = FF(cF)
                }
              }
            } catch (FF) {
              return () => {}
            }
          }(cF, IF) : () => {}
        }
      }
      const vK = "u" > typeof window ? window : void 0,
        Fs = "u" > typeof globalThis ? globalThis : vK,
        cs = null == Fs ? void 0 : Fs.document,
        Is = null == Fs ? void 0 : Fs.location;
      null != Fs && Fs.XMLHttpRequest && new Fs.XMLHttpRequest;
      const Ks = "undefined" != typeof globalThis ? globalThis : vK;
      Ks && "undefined" == typeof self && (Ks.self = Ks), Ks && "undefined" == typeof File && (Ks.File = function() {});
      const ss = null != vK ? vK : {},
        As = Object.prototype,
        us = As.hasOwnProperty,
        is = As.toString,
        bs = Array.isArray || function(FF) {
          return "[object Array]" === is.call(FF)
        },
        os = FF => "function" == typeof FF,
        rs = FF => FF === Object(FF) && !bs(FF),
        Gs = FF => void 0 === FF,
        ks = FF => "[object String]" == is.call(FF),
        Qs = FF => null === FF,
        Ys = FF => Gs(FF) || Qs(FF),
        zs = FF => "[object Number]" == is.call(FF) && FF == FF,
        Bs = FF => "[object Boolean]" === is.call(FF),
        Ss = FF => FF instanceof FormData;

      function Vs(FF, cF, IF, KF, sF) {
        return cF > IF && (KF.warn("min cannot be greater than max."), cF = IF), zs(FF) ? FF > IF ? (KF.warn(" cannot be  greater than max: " + IF + ". Using max value instead."), IF) : cF > FF ? (KF.warn(" cannot be less than min: " + cF + ". Using min value instead."), cF) : FF : (KF.warn(" must be a number. using max or fallback. max: " + IF + ", fallback: " + sF), Vs(null != sF ? sF : IF, cF, IF, KF))
      }
      var ts = class {
        constructor(FF) {
          this.C = {}, this.I = FF.I, this.R = Vs(FF.bucketSize, 0, 100, FF.A), this.$ = Vs(FF.refillRate, 0, this.R, FF.A), this.O = Vs(FF.refillInterval, 0, 864e5, FF.A)
        }
        F(FF, cF) {
          const IF = Math.floor((cF - FF.lastAccess) / this.O);
          IF > 0 && (FF.tokens = Math.min(FF.tokens + IF * this.$, this.R), FF.lastAccess = FF.lastAccess + IF * this.O)
        }
        consumeRateLimit(FF) {
          var cF;
          const IF = Date.now(),
            KF = String(FF);
          let sF = this.C[KF];
          return sF ? this.F(sF, IF) : (sF = {
            tokens: this.R,
            lastAccess: IF
          }, this.C[KF] = sF), 0 === sF.tokens || (sF.tokens--, 0 === sF.tokens && (null === (cF = this.I) || void 0 === cF || cF.call(this, FF)), 0 === sF.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function Rs(FF) {
        return FF ? FF.split("#")[0] : FF
      }
      const ps = "NativeGzipValidationError";
      let fs;
      const Ms = FF => {
          throw function(FF, cF) {
            const IF = new Error(cF);
            try {
              Object.defineProperty(IF, "name", {
                value: FF,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (FF) {}
            return IF
          }(ps, `Native gzip produced invalid output: ${FF}`)
        },
        es = (Ds = AF((function*(FF, cF) {
          18 > FF.size && Ms("too-short");
          const IF = new Uint8Array(yield FF.slice(0, 10).arrayBuffer());
          var KF;
          (2 > (KF = IF).length || 31 !== KF[0] || 139 !== KF[1] || 8 !== IF[2]) && Ms("invalid-header");
          const sF = new DataView(yield FF.slice(FF.size - 8).arrayBuffer());
          sF.getUint32(0, !0) !== (FF => {
            const cF = (() => {
              if (fs) return fs;
              fs = [];
              for (let FF = 0; 256 > FF; FF++) {
                let cF = FF;
                for (let FF = 0; 8 > FF; FF++) cF = 1 & cF ? 3988292384 ^ cF >>> 1 : cF >>> 1;
                fs[FF] = cF >>> 0
              }
              return fs
            })();
            let IF = 4294967295;
            for (let KF = 0; FF.length > KF; KF++) IF = cF[255 & (IF ^ FF[KF])] ^ IF >>> 8;
            return (4294967295 ^ IF) >>> 0
          })(cF) && Ms("invalid-crc");
          const AF = cF.length >>> 0;
          sF.getUint32(4, !0) !== AF && Ms("invalid-size")
        })), function(FF, cF) {
          return Ds.apply(this, arguments)
        });
      var Ds;

      function Ls() {
        return Ls = AF((function*(FF) {
          let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            IF = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const cF = (new TextEncoder).encode(FF),
              IF = new globalThis.CompressionStream("gzip"),
              sF = IF.writable.getWriter(),
              uF = sF.write(cF).then((() => sF.close())).catch((KF = AF((function*(FF) {
                try {
                  yield sF.abort(FF)
                } catch (FF) {}
                throw FF
              })), function(FF) {
                return KF.apply(this, arguments)
              })),
              iF = new Response(IF.readable).blob(),
              [bF] = yield Promise.all([iF, uF]);
            return yield es(bF, cF), bF
          } catch (FF) {
            if (null == IF ? void 0 : IF.rethrow) throw FF;
            return cF && console.error("Failed to gzip compress data", FF), null
          }
          var KF
        })), Ls.apply(this, arguments)
      }
      const Cs = "0.9.4",
        xs = {
          DEBUG: !1,
          LIB_VERSION: Cs,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: Cs
        },
        as = function(FF) {
          let {
            debugEnabled: cF
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const IF = {
            N(IF) {
              let KF;
              try {
                KF = typeof window > "u" ? void 0 : window
              } catch (FF) {
                return
              }
              for (var sF = arguments.length, AF = new Array(sF > 1 ? sF - 1 : 0), uF = 1; uF < sF; uF++) AF[uF - 1] = arguments[uF];
              KF && (xs.DEBUG || KF.POSTHOG_DEBUG || cF) && !Gs(KF.console) && KF.console && ("__rrweb_original__" in KF.console[IF] ? KF.console[IF].__rrweb_original__ : KF.console[IF])(FF, ...AF)
            },
            debug() {
              for (var FF = arguments.length, cF = new Array(FF), KF = 0; KF < FF; KF++) cF[KF] = arguments[KF];
              IF.N("debug", ...cF)
            },
            info() {
              for (var FF = arguments.length, cF = new Array(FF), KF = 0; KF < FF; KF++) cF[KF] = arguments[KF];
              IF.N("log", ...cF)
            },
            warn() {
              for (var FF = arguments.length, cF = new Array(FF), KF = 0; KF < FF; KF++) cF[KF] = arguments[KF];
              IF.N("warn", ...cF)
            },
            error() {
              for (var FF = arguments.length, cF = new Array(FF), KF = 0; KF < FF; KF++) cF[KF] = arguments[KF];
              IF.N("error", ...cF)
            },
            critical() {
              for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
              console.error(FF, ...IF)
            },
            uninitializedWarning(FF) {
              IF.error(`You must initialize PostHog before calling ${FF}`)
            },
            createLogger: (cF, IF) => as(`${FF} ${cF}`, IF)
          };
          return IF
        },
        qs = as("[PostHog.js]"),
        Ps = qs.createLogger;

      function Ts(FF, cF) {
        if (!Ys(FF))
          if (bs(FF)) FF.forEach(cF);
          else if (Ss(FF)) FF.forEach(((FF, IF) => cF(FF, IF)));
        else
          for (const IF in FF) us.call(FF, IF) && cF(FF[IF], IF)
      }

      function ds(FF, cF, IF, KF) {
        const {
          capture: sF = !1,
          passive: AF = !0
        } = null != KF ? KF : {};
        null == FF || FF.addEventListener(cF, IF, {
          capture: sF,
          passive: AF
        })
      }
      const Xs = ["localhost", "127.0.0.1"],
        ys = FF => {
          const cF = null == cs ? void 0 : cs.createElement("a");
          return Gs(cF) ? null : (cF.href = FF, cF)
        },
        ls = () => {},
        Hs = FF => {
          var cF;
          if (os(FF)) return null !== (cF = FF.__posthog_layer__) && void 0 !== cF ? cF : FF.__rrweb_layer__
        };

      function Os(FF, cF, IF) {
        try {
          if (!(cF in FF)) return ls;
          const KF = {
              next: FF[cF]
            },
            sF = IF((function() {
              for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
              return KF.next.apply(this, cF)
            }));
          return os(sF) && (sF.prototype = sF.prototype || {}, Object.defineProperties(sF, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: KF
            }
          })), FF[cF] = sF, () => {
            if (FF[cF] === sF) return void(FF[cF] = KF.next);
            let IF = FF[cF],
              AF = Hs(IF);
            for (; AF;) {
              if (AF.next === sF) return void(AF.next = KF.next);
              IF = AF.next, AF = Hs(IF)
            }
          }
        } catch (FF) {
          return ls
        }
      }

      function Us(FF, cF) {
        var IF;
        const KF = function(FF) {
            try {
              return "string" == typeof FF ? new URL(FF).hostname : "url" in FF ? new URL(FF.url).hostname : FF.hostname
            } catch (FF) {
              return null
            }
          }(FF),
          sF = {
            hostname: KF,
            isHostDenied: !1
          };
        if (!(null === (IF = cF.payloadHostDenyList) || void 0 === IF ? void 0 : IF.length) || !(null == KF ? void 0 : KF.trim().length)) return sF;
        for (const AF of cF.payloadHostDenyList)
          if (KF.endsWith(AF)) return {
            hostname: KF,
            isHostDenied: !0
          };
        return sF
      }

      function hs(FF) {
        var cF;
        const IF = null == vK || null === (cF = vK.location) || void 0 === cF ? void 0 : cF.href;
        return Gs(IF) ? void 0 : function(FF, cF) {
          var IF;
          const KF = null == FF || null === (IF = FF.config) || void 0 === IF ? void 0 : IF.get_current_url;
          if (!os(KF)) return cF;
          try {
            const FF = KF(cF);
            return ks(FF) && FF ? FF : cF
          } catch (FF) {
            return qs.error("Error in get_current_url, falling back to window.location.href", FF), cF
          }
        }(FF, IF)
      }
      const ms = "$stored_person_properties",
        ns = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        Zs = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        Ns = [16, 15, 14, 13],
        ws = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        Es = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        gs = /[0-9A-Za-z_]/;

      function Ws(FF) {
        let cF = 0,
          IF = !1;
        for (let KF = FF.length - 1; KF >= 0; KF--) {
          let sF = FF.charCodeAt(KF) - 48;
          IF && (sF *= 2, sF > 9 && (sF -= 9)), cF += sF, IF = !IF
        }
        return cF % 10 == 0
      }
      const vs = 1e6;

      function FA(FF) {
        var cF;
        return Math.min(vs, null !== (cF = FF.payloadSizeLimitBytes) && void 0 !== cF ? cF : vs)
      }
      const cA = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: FF => FF,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: vs,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        IA = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        KA = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        sA = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        AA = FF => {
          Ys(FF) || Ts(Object.keys(FF), (cF => {
            (FF => {
              const cF = FF.toLowerCase();
              return IA.includes(cF) || sA.some((FF => cF.includes(FF)))
            })(cF) && (FF[cF] = "redacted")
          }))
        },
        uA = ["/s/", "/e/", "/i/"];

      function iA(FF, cF, IF, KF) {
        if (Ys(FF)) return FF;
        let sF = (null == cF ? void 0 : cF["content-length"]) || function(FF) {
          return new Blob([FF]).size
        }(FF);
        return ks(sF) && (sF = parseInt(sF)), sF > IF ? `[SessionRecording] ${KF} body too large to record (${sF} bytes)` : FF
      }

      function bA(FF, cF) {
        if (Ys(FF)) return FF;
        let IF = FF;
        return function(FF) {
          let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (Ys(FF)) return !1;
          if (ks(FF)) {
            if (FF = FF.trim(), cF ? ns.test((FF || "").replace(/[- ]/g, "")) : function(FF) {
                let cF;
                for (Zs.lastIndex = 0; cF = Zs.exec(FF);) {
                  const FF = cF[2];
                  if (!FF) continue;
                  const IF = FF.replace(/[- ]/g, "");
                  for (let cF = 0; IF.length > cF; cF++)
                    for (const FF of Ns) {
                      const KF = cF + FF;
                      if (IF.length >= KF) {
                        const FF = IF.slice(cF, KF);
                        if (ns.test(FF) && Ws(FF)) return !0
                      }
                    }
                }
                return !1
              }(FF)) return !1;
            if (cF ? ws.test(FF) : function(FF) {
                let cF;
                for (Es.lastIndex = 0; cF = Es.exec(FF);) {
                  const FF = cF[1],
                    IF = cF[3];
                  if (!(FF && IF && gs.test(FF) && gs.test(IF))) return !0
                }
                return !1
              }(FF)) return !1
          }
          return !0
        }(IF, !1) || (IF = "[SessionRecording] " + cF + " body redacted"), Ts(KA, (FF => {
          (null == IF ? void 0 : IF.length) && -1 !== (null == IF ? void 0 : IF.indexOf(FF)) && (IF = "[SessionRecording] " + cF + " body redacted as might contain: " + FF)
        })), IF
      }
      const oA = new WeakSet,
        rA = Ps("[Recorder]"),
        GA = FF => "navigation" === FF.entryType,
        kA = FF => "resource" === FF.entryType,
        QA = () => {};

      function YA(FF, cF) {
        var IF;
        return GA(cF) && "complete" === (null === (IF = FF.document) || void 0 === IF ? void 0 : IF.readyState) && cF.loadEventEnd > 0
      }

      function zA(FF, cF) {
        return cF.recordInitialRequests ? FF.performance.getEntries().filter((IF => YA(FF, IF) || kA(IF) && cF.initiatorTypes.includes(IF.initiatorType))) : cF.performanceEntryTypeToObserve.includes("navigation") ? function(FF) {
          var cF;
          return "complete" !== (null === (cF = FF.document) || void 0 === cF ? void 0 : cF.readyState) ? [] : FF.performance.getEntriesByType("navigation").filter((cF => YA(FF, cF)))
        }(FF) : []
      }

      function BA(FF, cF) {
        return !!cF && (Bs(cF) || cF[FF])
      }

      function JA(FF) {
        if ("undefined" == typeof Request) return !1;
        if (FF instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(FF)
        } catch (FF) {
          return !1
        }
      }
      const SA = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function VA(FF) {
        let {
          type: cF,
          recordBody: IF,
          headers: KF,
          url: sF
        } = FF;

        function AF(FF) {
          const cF = Object.keys(KF).find((FF => "content-type" === FF.toLowerCase())),
            IF = cF && KF[cF];
          return FF.some((FF => null == IF ? void 0 : IF.toLowerCase().includes(FF)))
        }
        if (!IF) return !1;
        if (function FF(cF) {
            try {
              return "string" == typeof cF ? cF.startsWith("blob:") : cF instanceof URL ? "blob:" === cF.protocol : !!JA(cF) && FF(cF.url)
            } catch (FF) {
              return !1
            }
          }(sF)) return !1;
        if (AF(SA)) return !1;
        if (Bs(IF)) return !0;
        if (bs(IF)) return AF(IF);
        const uF = IF[cF];
        return Bs(uF) ? uF : AF(uF)
      }

      function tA(FF, cF, IF, KF, sF) {
        return RA.apply(this, arguments)
      }

      function RA() {
        return RA = AF((function*(FF, cF, IF, KF, sF) {
          let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (AF > 10) return rA.warn("Failed to get performance entry for request", {
            url: IF,
            initiatorType: cF
          }), null;
          const uF = function(FF, cF) {
            for (let IF = FF.length - 1; IF >= 0; IF -= 1)
              if (cF(FF[IF])) return FF[IF]
          }(FF.performance.getEntriesByName(IF), (FF => kA(FF) && FF.initiatorType === cF && (Gs(KF) || FF.startTime >= KF) && (Gs(sF) || sF >= FF.startTime)));
          return uF || (yield new Promise((FF => setTimeout(FF, 50 * AF))), tA(FF, cF, IF, KF, sF, AF + 1))
        })), RA.apply(this, arguments)
      }

      function pA(FF) {
        let {
          body: cF,
          options: IF,
          url: KF
        } = FF;
        if (Ys(cF)) return null;
        const {
          hostname: sF,
          isHostDenied: AF
        } = Us(KF, IF);
        if (AF) return sF + " is in deny list";
        if (ks(cF)) return cF;
        if ((FF => "u" > typeof Document && FF instanceof Document)(cF)) return cF.textContent;
        if (Ss(cF)) return function(FF) {
          let cF, IF, KF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const sF = [];
          return Ts(FF, (function(FF, KF) {
            Gs(FF) || Gs(KF) || "undefined" === KF || (cF = encodeURIComponent((FF => FF instanceof File)(FF) ? FF.name : FF.toString()), IF = encodeURIComponent(KF), sF[sF.length] = IF + "=" + cF)
          })), sF.join(KF)
        }(cF);
        if (rs(cF)) try {
          return JSON.stringify(cF)
        } catch (cF) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(cF)
      }

      function fA(FF, cF) {
        let {
          entry: IF,
          method: sF,
          status: AF,
          networkRequest: uF,
          isInitial: iF,
          start: bF,
          end: oF,
          url: rF,
          initiatorType: GF
        } = cF;
        bF = IF ? IF.startTime : bF, oF = IF ? IF.responseEnd : oF;
        const kF = Math.floor(Date.now() - FF.performance.now()),
          QF = Math.floor(kF + (bF || 0)),
          YF = [KF(KF({}, IF ? JSON.parse(JSON.stringify(IF.toJSON())) : {
            name: rF
          }), {}, {
            startTime: Gs(bF) ? void 0 : Math.round(bF),
            endTime: Gs(oF) ? void 0 : Math.round(oF),
            timeOrigin: kF,
            timestamp: QF,
            method: sF,
            initiatorType: GF || (IF ? IF.initiatorType : void 0),
            status: AF,
            requestHeaders: uF.requestHeaders,
            requestBody: uF.requestBody,
            responseHeaders: uF.responseHeaders,
            responseBody: uF.responseBody,
            isInitial: iF
          })];
        if ((FF => !Qs(FF) && ("navigation" === FF.entryType || "resource" === FF.entryType))(IF))
          for (const KF of IF.serverTiming || []) YF.push({
            timeOrigin: kF,
            timestamp: QF,
            startTime: Math.round(IF.startTime),
            name: KF.name,
            duration: KF.duration,
            entryType: "serverTiming"
          });
        return YF
      }
      const MA = ["video/", "audio/"];

      function eA(FF) {
        return rs(FF) && os(FF.getReader) && os(FF.tee)
      }
      const DA = "[SessionReplay] Timeout while trying to read body",
        LA = "[SessionReplay] Failed to read body";

      function CA(FF) {
        return `${LA}: ${FF}`
      }

      function xA(FF) {
        return `[SessionReplay] Body too large to record (> ${FF} bytes)`
      }

      function aA(FF, cF) {
        if (!cF.streamNetworkBody) return function(FF) {
          return new Promise((cF => {
            const IF = setTimeout((() => cF(DA)), 500);
            try {
              FF.clone().text().then((FF => cF(FF)), (FF => cF(CA(FF)))).finally((() => clearTimeout(IF)))
            } catch (FF) {
              clearTimeout(IF), cF(LA)
            }
          }))
        }(FF);
        const IF = FA(cF);
        return function(FF, cF) {
          try {
            var IF, KF;
            const sF = null === (IF = FF.headers) || void 0 === IF || null === (KF = IF.get) || void 0 === KF ? void 0 : KF.call(IF, "content-length");
            if (!sF) return !1;
            const AF = parseInt(sF, 10);
            return Number.isFinite(AF) && AF > cF
          } catch (FF) {
            return !1
          }
        }(FF, IF) ? Promise.resolve(xA(IF)) : function(FF, cF) {
          return new Promise((IF => {
            let KF, sF = !1;

            function AF() {
              try {
                null == KF || KF.cancel().catch((() => {}))
              } catch (FF) {}
            }

            function uF(FF) {
              sF || (sF = !0, clearTimeout(iF), AF(), IF(FF))
            }
            const iF = setTimeout((() => uF(DA)), 500);
            let bF;
            try {
              bF = FF.clone()
            } catch (FF) {
              return void uF(LA)
            }
            const oF = bF.body;
            if (!eA(oF) || "undefined" == typeof TextDecoder) {
              try {
                bF.text().then((FF => uF(FF)), (FF => uF(CA(FF))))
              } catch (FF) {
                uF(LA)
              }
              return
            }
            try {
              KF = oF.getReader()
            } catch (FF) {
              return void uF(LA)
            }
            const rF = [];
            let GF = 0;
            ! function FF() {
              KF.read().then((IF => {
                let {
                  done: KF,
                  value: iF
                } = IF;
                if (sF) AF();
                else if (KF) uF((new TextDecoder).decode(function(FF, cF) {
                  const IF = new Uint8Array(cF);
                  let KF = 0;
                  for (const sF of FF) IF.set(sF, KF), KF += sF.byteLength;
                  return IF
                }(rF, GF)));
                else {
                  if (iF) {
                    if (GF + iF.byteLength > cF) return void uF(xA(cF));
                    GF += iF.byteLength, rF.push(iF)
                  }
                  FF()
                }
              }), (FF => uF(CA(FF))))
            }()
          }))
        }(FF, IF)
      }

      function qA(FF) {
        return PA.apply(this, arguments)
      }

      function PA() {
        return (PA = AF((function*(FF) {
          let {
            r: cF,
            options: IF,
            url: KF
          } = FF;
          const {
            hostname: sF,
            isHostDenied: AF
          } = Us(KF, IF);
          return AF ? Promise.resolve(sF + " is in deny list") : aA(cF, IF)
        }))).apply(this, arguments)
      }

      function TA(FF) {
        return dA.apply(this, arguments)
      }

      function dA() {
        return (dA = AF((function*(FF) {
          let {
            r: cF,
            options: IF,
            url: KF
          } = FF;
          const sF = function(FF) {
            let {
              r: cF,
              options: IF,
              url: KF
            } = FF;
            var sF;
            if ("chunked" === cF.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const AF = null === (sF = cF.headers.get("Content-Type")) || void 0 === sF ? void 0 : sF.toLowerCase(),
              uF = MA.some((FF => null == AF ? void 0 : AF.startsWith(FF)));
            if (AF && uF) return `Content-Type ${AF} is not supported`;
            const {
              hostname: iF,
              isHostDenied: bF
            } = Us(KF, IF);
            return bF ? iF + " is in deny list" : null
          }({
            r: cF,
            options: IF,
            url: KF
          });
          return Qs(sF) ? aA(cF, IF) : Promise.resolve(sF)
        }))).apply(this, arguments)
      }
      let XA = null;

      function yA(FF, cF, IF) {
        if (!("performance" in cF)) return () => {};
        if (XA) return rA.warn("Network observer already initialised, doing nothing"), () => {};
        const sF = IF ? Object.assign({}, cA, IF) : cA;
        let uF = !0,
          iF = !1;
        const bF = cF => {
            if (!uF) return;
            const IF = [];
            let AF = !1;
            cF.requests.forEach((FF => {
              const cF = "serverTiming" === FF.entryType;
              if (cF && AF) return;
              let KF;
              try {
                KF = sF.maskRequestFn(FF)
              } catch (FF) {
                return iF || (iF = !0, rA.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(cF || (AF = !0))
              }
              cF || (AF = !KF || (FF => !!FF && oA.has(FF))(KF)), KF && IF.push(KF)
            })), IF.length > 0 && FF(KF(KF({}, cF), {}, {
              requests: IF
            }))
          },
          oF = function(FF, cF, IF) {
            try {
              FF({
                requests: zA(cF, IF).flatMap((FF => fA(cF, {
                  entry: FF,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (FF) {
              rA.error("Failed to capture initial performance entries for network capture", FF)
            }
            const KF = cF.PerformanceObserver,
              sF = null == KF ? void 0 : KF.supportedEntryTypes;
            if (!KF || !bs(sF)) return;
            const AF = sF.filter((FF => IF.performanceEntryTypeToObserve.includes(FF)));
            if (!AF.length) return;
            const uF = new KF((KF => {
              FF({
                requests: KF.getEntries().filter((FF => GA(FF) || kA(FF) && IF.initiatorTypes.includes(FF.initiatorType) && (FF => !IF.recordBody && !IF.recordHeaders || "xmlhttprequest" !== FF.initiatorType && "fetch" !== FF.initiatorType)(FF))).flatMap((FF => fA(cF, {
                  entry: FF,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return uF.observe({
              entryTypes: AF
            }), () => {
              uF.disconnect()
            }
          }(bF, cF, sF),
          rF = sF.recordHeaders || sF.recordBody;
        if (!oF && !rF) return uF = !1, QA;
        let GF = () => {},
          kF = () => {};
        return rF && (GF = function(FF, cF, IF) {
          if (!IF.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const KF = BA("request", IF.recordHeaders),
            sF = BA("response", IF.recordHeaders),
            AF = Os(cF.XMLHttpRequest.prototype, "open", (AF => function(uF, iF) {
              let bF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                oF = arguments.length > 3 ? arguments[3] : void 0,
                rF = arguments.length > 4 ? arguments[4] : void 0;
              const GF = this;
              try {
                const AF = new Request(iF),
                  bF = {};
                let oF, rF;
                const kF = {},
                  QF = GF.setRequestHeader.bind(GF);
                GF.setRequestHeader = (FF, cF) => (kF[FF] = cF, QF(FF, cF)), KF && (bF.requestHeaders = kF);
                const YF = GF.send.bind(GF);
                GF.send = FF => (VA({
                  type: "request",
                  headers: kF,
                  url: iF,
                  recordBody: IF.recordBody
                }) && (bF.requestBody = pA({
                  body: FF,
                  options: IF,
                  url: iF
                })), oF = cF.performance.now(), YF(FF));
                const zF = () => {
                    GF.removeEventListener("readystatechange", BF), GF.removeEventListener("error", zF), GF.removeEventListener("abort", zF), GF.removeEventListener("timeout", zF)
                  },
                  BF = () => {
                    if (GF.readyState !== GF.DONE) return;
                    zF(), rF = cF.performance.now();
                    const KF = {};
                    GF.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((FF => {
                      const cF = FF.split(": "),
                        IF = cF.shift(),
                        sF = cF.join(": ");
                      IF && (KF[IF] = sF)
                    })), sF && (bF.responseHeaders = KF), VA({
                      type: "response",
                      headers: KF,
                      url: iF,
                      recordBody: IF.recordBody
                    }) && (bF.responseBody = pA({
                      body: GF.response,
                      options: IF,
                      url: iF
                    })), tA(cF, "xmlhttprequest", AF.url, oF, rF).then((IF => {
                      FF({
                        requests: fA(cF, {
                          entry: IF,
                          method: uF,
                          status: null == GF ? void 0 : GF.status,
                          networkRequest: bF,
                          start: oF,
                          end: rF,
                          url: iF.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                GF.addEventListener("readystatechange", BF), GF.addEventListener("error", zF), GF.addEventListener("abort", zF), GF.addEventListener("timeout", zF)
              } catch (FF) {
                rA.error("Failed to instrument XHR for network capture", FF)
              }
              AF.call(GF, uF, iF.toString(), bF, oF, rF)
            }));
          return () => {
            AF()
          }
        }(bF, cF, sF), kF = !0 === sF.captureFetchSynchronously ? function(FF, cF, IF) {
          if (!IF.initiatorTypes.includes("fetch")) return () => {};
          const KF = BA("request", IF.recordHeaders),
            sF = BA("response", IF.recordHeaders),
            uF = Os(cF, "fetch", (uF => function(iF, bF) {
              let oF;
              try {
                oF = new Request(iF, bF)
              } catch (FF) {
                rA.error("Failed to instrument fetch for network capture", FF);
                try {
                  return Promise.resolve(uF(iF, bF))
                } catch (FF) {
                  return new Promise(((IF, KF) => KF(FF)))
                }
              }
              const rF = {};
              let GF, kF;
              const QF = AF((function*() {
                  try {
                    const FF = {};
                    oF.headers.forEach(((cF, IF) => {
                      FF[IF] = cF
                    })), KF && (rF.requestHeaders = FF), !eA(null == bF ? void 0 : bF.body) && VA({
                      type: "request",
                      headers: FF,
                      url: iF,
                      recordBody: IF.recordBody
                    }) && (rF.requestBody = yield qA({
                      r: oF,
                      options: IF,
                      url: iF
                    }))
                  } catch (FF) {
                    rA.error("Failed to record fetch request for network capture", FF)
                  }
                }))(),
                YF = (zF = AF((function*(FF) {
                  try {
                    const cF = {};
                    FF.headers.forEach(((FF, IF) => {
                      cF[IF] = FF
                    })), sF && (rF.responseHeaders = cF), VA({
                      type: "response",
                      headers: cF,
                      url: iF,
                      recordBody: IF.recordBody
                    }) && (rF.responseBody = yield TA({
                      r: FF,
                      options: IF,
                      url: iF
                    }))
                  } catch (FF) {
                    rA.error("Failed to record fetch response for network capture", FF)
                  }
                })), function(FF) {
                  return zF.apply(this, arguments)
                });
              var zF;
              try {
                GF = cF.performance.now()
              } catch (FF) {}
              let BF;
              try {
                BF = JA(iF) ? uF(oF) : uF(iF, bF)
              } catch (FF) {
                BF = new Promise(((IF, KF) => KF(FF)))
              }
              const JF = Promise.resolve(BF).then((FF => {
                try {
                  kF = cF.performance.now()
                } catch (FF) {}
                return {
                  status: "fulfilled",
                  response: FF
                }
              }), (FF => ({
                status: "rejected",
                error: FF
              })));
              return AF((function*() {
                let IF;
                try {
                  yield QF;
                  const FF = yield JF;
                  if ("rejected" === FF.status) throw FF.error;
                  return IF = FF.response, yield YF(IF), IF
                } finally {
                  (KF = IF, tA(cF, "fetch", oF.url, GF, kF).then((IF => {
                    FF({
                      requests: fA(cF, {
                        entry: IF,
                        method: oF.method,
                        status: null == KF ? void 0 : KF.status,
                        networkRequest: rF,
                        start: GF,
                        end: kF,
                        url: oF.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var KF
              }))()
            }));
          return () => {
            uF()
          }
        }(bF, cF, sF) : function(FF, cF, IF) {
          if (!IF.initiatorTypes.includes("fetch")) return () => {};
          const KF = BA("request", IF.recordHeaders),
            sF = BA("response", IF.recordHeaders),
            uF = Os(cF, "fetch", (uF => function() {
              var iF = AF((function*(AF, iF) {
                let bF, oF;
                try {
                  bF = new Request(AF, iF)
                } catch (FF) {
                  return rA.error("Failed to instrument fetch for network capture", FF), uF(AF, iF)
                }
                const rF = {};
                let GF, kF;
                try {
                  try {
                    const FF = {};
                    bF.headers.forEach(((cF, IF) => {
                      FF[IF] = cF
                    })), KF && (rF.requestHeaders = FF), !eA(null == iF ? void 0 : iF.body) && VA({
                      type: "request",
                      headers: FF,
                      url: AF,
                      recordBody: IF.recordBody
                    }) && (rF.requestBody = yield qA({
                      r: bF,
                      options: IF,
                      url: AF
                    }))
                  } catch (FF) {
                    rA.error("Failed to record fetch request for network capture", FF)
                  }
                  GF = cF.performance.now(), oF = JA(AF) ? yield uF(bF): yield uF(AF, iF), kF = cF.performance.now();
                  try {
                    const FF = {};
                    oF.headers.forEach(((cF, IF) => {
                      FF[IF] = cF
                    })), sF && (rF.responseHeaders = FF), VA({
                      type: "response",
                      headers: FF,
                      url: AF,
                      recordBody: IF.recordBody
                    }) && (rF.responseBody = yield TA({
                      r: oF,
                      options: IF,
                      url: AF
                    }))
                  } catch (FF) {
                    rA.error("Failed to record fetch response for network capture", FF)
                  }
                  return oF
                } finally {
                  tA(cF, "fetch", bF.url, GF, kF).then((IF => {
                    FF({
                      requests: fA(cF, {
                        entry: IF,
                        method: bF.method,
                        status: null == oF ? void 0 : oF.status,
                        networkRequest: rF,
                        start: GF,
                        end: kF,
                        url: bF.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(FF, cF) {
                return iF.apply(this, arguments)
              }
            }()));
          return () => {
            uF()
          }
        }(bF, cF, sF)), XA = () => {
          uF = !1, null == oF || oF(), GF(), kF(), XA = null
        }, XA
      }
      const lA = "$replay_override_sampling",
        HA = "$replay_override_linked_flag",
        OA = "$replay_override_url_trigger",
        UA = "$replay_override_event_trigger",
        hA = "$session_is_sampled",
        mA = "$session_recording_url_trigger_activated_session",
        nA = "$session_recording_event_trigger_activated_session",
        ZA = "$posthog_sr_group_event_trigger_",
        jA = "$posthog_sr_group_url_trigger_",
        NA = "$sess_rec_flush_size",
        wA = "$sdk_debug_replay_event_trigger_status",
        EA = "$sdk_debug_replay_linked_flag_trigger_status",
        gA = "$sdk_debug_replay_matched_recording_trigger_groups",
        WA = "$sdk_debug_replay_pending_trigger_conditions",
        vA = "$sdk_debug_replay_remote_trigger_matching_config",
        Fu = "$sdk_debug_replay_trigger_groups_count",
        cu = "$sdk_debug_replay_url_trigger_status",
        Iu = "$sdk_debug_rrweb_attached",
        Ku = "$sdk_debug_rrweb_start_attempted",
        su = "$session_recording_start_reason",
        Au = "disabled",
        uu = "sampled",
        iu = "active",
        bu = "buffering",
        ou = "paused",
        ru = "rrweb_error",
        Gu = "trigger_activated",
        ku = "trigger_pending",
        Qu = "trigger_disabled";

      function Yu(FF, cF, IF, KF, sF, AF) {
        return 0 === cF ? Qu : (null == FF ? void 0 : FF.get_property(IF ? KF + IF : sF)) === AF ? Gu : ku
      }

      function zu(FF, cF, IF) {
        return cF.some((cF => {
          var KF;
          return "regex" === cF.matching && (null !== (KF = null == IF ? void 0 : IF.get(cF.url)) && void 0 !== KF ? KF : new RegExp(cF.url)).test(FF)
        }))
      }

      function Bu(FF) {
        return FF.includes("trigger_activated") ? Gu : FF.includes("trigger_pending") ? ku : Qu
      }

      function Ju(FF) {
        const cF = new Set(FF);
        switch (cF.delete(Qu), cF.size) {
          case 0:
            return Qu;
          case 1:
            return Array.from(cF)[0];
          default:
            return ku
        }
      }
      var Su = class {
          constructor(FF) {
            this.q = FF
          }
          triggerStatus(FF) {
            return Bu(this.q.map((cF => cF.triggerStatus(FF))))
          }
          triggerStatusNoSideEffects(FF) {
            return Bu(this.q.map((cF => cF.triggerStatusNoSideEffects(FF))))
          }
          stop() {
            this.q.forEach((FF => FF.stop()))
          }
        },
        Vu = class {
          constructor(FF) {
            this.q = FF
          }
          triggerStatus(FF) {
            return Ju(this.q.map((cF => cF.triggerStatus(FF))))
          }
          triggerStatusNoSideEffects(FF) {
            return Ju(this.q.map((cF => cF.triggerStatusNoSideEffects(FF))))
          }
          stop() {
            this.q.forEach((FF => FF.stop()))
          }
        },
        tu = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return Gu
          }
          stop() {}
        };
      const Ru = FF => "sessionRecording" in FF;
      var pu = class {
          constructor(FF, cF) {
            this._instance = FF, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = cF
          }
          onConfig(FF) {
            var cF, IF;
            this.j = (Ru(FF) ? rs(FF.sessionRecording) ? null === (cF = FF.sessionRecording) || void 0 === cF ? void 0 : cF.urlTriggers : [] : null == FF ? void 0 : FF.urlTriggers) || [], this.B = (Ru(FF) ? rs(FF.sessionRecording) ? null === (IF = FF.sessionRecording) || void 0 === IF ? void 0 : IF.urlBlocklist : [] : null == FF ? void 0 : FF.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const FF of this.j)
              if ("regex" === FF.matching && !this.H.has(FF.url)) try {
                this.H.set(FF.url, new RegExp(FF.url))
              } catch (cF) {
                qs.error("Invalid URL trigger regex pattern:", FF.url, cF)
              }
            for (const FF of this.B)
              if ("regex" === FF.matching && !this.U.has(FF.url)) try {
                this.U.set(FF.url, new RegExp(FF.url))
              } catch (cF) {
                qs.error("Invalid URL blocklist regex pattern:", FF.url, cF)
              }
          }
          onRemoteConfig(FF) {
            this.onConfig(FF)
          }
          Z(FF) {
            return Yu(this._instance, this.j.length, this.V, jA, mA, FF)
          }
          triggerStatus(FF) {
            const cF = this.triggerStatusNoSideEffects(FF);
            return this._instance.register_for_session({
              [cu]: cF
            }), cF
          }
          triggerStatusNoSideEffects(FF) {
            return this.Z(FF)
          }
          isCurrentUrlBlocked() {
            const FF = hs(this._instance);
            if (!FF) return !1;
            try {
              return zu(FF, this.B, this.U)
            } catch (FF) {
              return !0
            }
          }
          checkUrlBlocklist(FF, cF) {
            const IF = hs(this._instance);
            if (!IF) return;
            if (IF === this.W) return;
            this.W = IF;
            const KF = this.urlBlocked,
              sF = zu(IF, this.B, this.U);
            KF && sF || (sF && !KF ? FF() : !sF && KF && cF())
          }
          checkUrlTriggerConditions(FF, cF, IF, KF) {
            const sF = hs(this._instance);
            if (!sF) return;
            if (sF === this.W) return;
            this.W = sF;
            const AF = this.urlBlocked,
              uF = zu(sF, this.B, this.U);
            uF && !AF ? FF() : !uF && AF && cF();
            const iF = this.Z(KF) === Gu,
              bF = zu(sF, this.j, this.H);
            !iF && bF && IF("url", sF)
          }
          stop() {
            this.W = ""
          }
        },
        fu = class {
          constructor(FF) {
            this._instance = FF, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const FF = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [EA]: FF
            }), FF
          }
          triggerStatusNoSideEffects() {
            let FF = ku;
            return Ys(this.linkedFlag) && (FF = Qu), this.linkedFlagSeen && (FF = Gu), FF
          }
          onConfig(FF, cF) {
            var IF;
            if (this.linkedFlag = (Ru(FF) ? rs(FF.sessionRecording) ? null === (IF = FF.sessionRecording) || void 0 === IF ? void 0 : IF.linkedFlag : null : null == FF ? void 0 : FF.linkedFlag) || null, !Ys(this.linkedFlag) && !this.linkedFlagSeen) {
              const FF = ks(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                IF = ks(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((KF, sF) => {
                let AF = !1;
                if (rs(sF) && FF in sF) {
                  const cF = sF[FF];
                  AF = Bs(cF) ? !0 === cF : IF ? cF === IF : !!cF
                }
                const uF = AF && !this.linkedFlagSeen;
                this.linkedFlagSeen = AF, uF && cF(FF, IF)
              }))
            }
          }
          onRemoteConfig(FF, cF) {
            this.onConfig(FF, cF)
          }
          stop() {
            this.J()
          }
        },
        Mu = class {
          constructor(FF, cF) {
            this._instance = FF, this.K = [], this.V = cF
          }
          onConfig(FF) {
            var cF;
            this.K = (Ru(FF) ? rs(FF.sessionRecording) ? null === (cF = FF.sessionRecording) || void 0 === cF ? void 0 : cF.eventTriggers : [] : null == FF ? void 0 : FF.eventTriggers) || []
          }
          onRemoteConfig(FF) {
            this.onConfig(FF)
          }
          X(FF) {
            return Yu(this._instance, this.K.length, this.V, ZA, nA, FF)
          }
          triggerStatus(FF) {
            const cF = this.triggerStatusNoSideEffects(FF);
            return this._instance.register_for_session({
              [wA]: cF
            }), cF
          }
          triggerStatusNoSideEffects(FF) {
            return this.X(FF)
          }
          checkEventTriggerConditions(FF, cF, IF) {
            if (0 === this.K.length) return;
            const KF = this.X(IF) === Gu,
              sF = this.K.includes(FF);
            !KF && sF && cF("event", FF)
          }
          stop() {}
        },
        eu = class {
          constructor(FF, cF, IF) {
            if (this._instance = FF, this.group = cF, this.Y = new pu(FF, cF.id), this.tt = new Mu(FF, cF.id), this.et = new fu(FF), cF.conditions.events && cF.conditions.events.length > 0 || cF.conditions.urls && cF.conditions.urls.length > 0 || cF.conditions.flag) {
              const FF = (cF.conditions.events || []).map((FF => FF.name)),
                KF = {
                  urlTriggers: cF.conditions.urls || [],
                  eventTriggers: FF,
                  linkedFlag: cF.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(KF), this.tt.onConfig(KF), this.et.onConfig(KF, IF);
              const sF = [this.tt, this.Y, this.et];
              this.nt = "any" === cF.conditions.matchType ? new Su(sF) : new Vu(sF)
            } else this.nt = new tu
          }
          triggerStatus(FF) {
            return this.nt.triggerStatus(FF)
          }
          triggerStatusNoSideEffects(FF) {
            return this.nt.triggerStatusNoSideEffects(FF)
          }
          getPendingTriggerConditions(FF) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(FF) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(FF)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(FF)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((FF => {
              let {
                status: cF
              } = FF;
              return cF === ku
            })).map((FF => {
              let {
                label: cF
              } = FF;
              return cF
            }))
          }
          checkEventTriggerConditions(FF, cF, IF) {
            this.tt.checkEventTriggerConditions(FF, cF, IF)
          }
          checkUrlTriggerConditions(FF, cF, IF, KF) {
            this.Y.checkUrlTriggerConditions(FF, cF, IF, KF)
          }
          activateTrigger(FF, cF) {
            var IF;
            const KF = "url" === FF ? jA + this.group.id : ZA + this.group.id;
            null === (IF = this._instance.persistence) || void 0 === IF || IF.register({
              [KF]: cF
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function Du(FF) {
        if (FF.rrwebError) return ru;
        if (!FF.receivedFlags) return bu;
        if (!FF.isRecordingEnabled) return Au;
        if (FF.urlTriggerMatching.urlBlocked) return ou;
        const cF = !0 === FF.isSampled,
          IF = new Su([FF.eventTriggerMatching, FF.urlTriggerMatching, FF.linkedFlagMatching]).triggerStatus(FF.sessionId);
        return cF ? uu : "trigger_activated" === IF ? iu : "trigger_pending" === IF ? bu : !1 === FF.isSampled ? Au : iu
      }

      function Lu(FF) {
        if (FF.rrwebError) return ru;
        if (!FF.receivedFlags) return bu;
        if (!FF.isRecordingEnabled) return Au;
        if (FF.urlTriggerMatching.urlBlocked) return ou;
        const cF = new Vu([FF.eventTriggerMatching, FF.urlTriggerMatching, FF.linkedFlagMatching]).triggerStatus(FF.sessionId),
          IF = cF !== Qu,
          KF = Bs(FF.isSampled);
        return IF && "trigger_pending" === cF ? bu : IF && "trigger_disabled" === cF || KF && !FF.isSampled ? Au : !0 === FF.isSampled ? uu : iu
      }

      function Cu() {
        const FF = [];
        return function(cF, IF) {
          if (rs(IF) || bs(IF)) {
            for (; FF.length > 0 && FF[FF.length - 1] !== this;) FF.pop();
            return FF.includes(IF) ? "[Circular]" : (FF.push(IF), IF)
          }
          return IF
        }
      }

      function xu(FF) {
        try {
          const cF = JSON.stringify(FF, Cu());
          return cF ? new Blob([cF]).size : 0
        } catch (FF) {
          return -1
        }
      }

      function au(FF) {
        if (Qs(FF)) return 4;
        if (Gs(FF)) return 0;
        switch (typeof FF) {
          case "string":
            return FF.length + 2;
          case "number":
            return String(FF).length;
          case "boolean":
            return FF ? 4 : 5;
          case "object": {
            if (bs(FF)) {
              let cF = 2;
              for (let IF = 0; FF.length > IF; IF++) {
                IF > 0 && (cF += 1);
                const KF = FF[IF];
                cF += Gs(KF) || Qs(KF) ? 4 : au(KF)
              }
              return cF
            }
            const cF = FF;
            let IF = 2,
              KF = !0;
            for (const FF in cF) {
              if (!{}.hasOwnProperty.call(cF, FF)) continue;
              const sF = cF[FF];
              Gs(sF) || (KF || (IF += 1), KF = !1, IF += FF.length + 3 + au(sF))
            }
            return IF
          }
          default:
            return 0
        }
      }

      function qu(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (FF.size >= cF && FF.data.length > 1) {
          const cF = Math.floor(FF.data.length / 2),
            IF = FF.sizes.slice(0, cF),
            KF = FF.sizes.slice(cF);
          return [qu({
            size: IF.reduce(((FF, cF) => FF + cF), 0),
            data: FF.data.slice(0, cF),
            sizes: IF,
            sessionId: FF.sessionId,
            windowId: FF.windowId
          }), qu({
            size: KF.reduce(((FF, cF) => FF + cF), 0),
            data: FF.data.slice(cF),
            sizes: KF,
            sessionId: FF.sessionId,
            windowId: FF.windowId
          })].flatMap((FF => FF))
        }
        return [FF]
      }
      var Pu = Uint8Array,
        Tu = Uint16Array,
        du = Uint32Array,
        Xu = new Pu([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        yu = new Pu([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        lu = new Pu([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        Hu = function(FF, cF) {
          for (var IF = new Tu(31), KF = 0; 31 > KF; ++KF) IF[KF] = cF += 1 << FF[KF - 1];
          var sF = new du(IF[30]);
          for (KF = 1; 30 > KF; ++KF)
            for (var AF = IF[KF]; IF[KF + 1] > AF; ++AF) sF[AF] = AF - IF[KF] << 5 | KF;
          return [IF, sF]
        },
        Ou = Hu(Xu, 2),
        Uu = Ou[1];
      Ou[0][28] = 258, Uu[258] = 28;
      for (var hu = Hu(yu, 0)[1], mu = new Tu(32768), nu = 0; 32768 > nu; ++nu) {
        var Zu = (43690 & nu) >>> 1 | (21845 & nu) << 1;
        mu[nu] = ((65280 & (Zu = (61680 & (Zu = (52428 & Zu) >>> 2 | (13107 & Zu) << 2)) >>> 4 | (3855 & Zu) << 4)) >>> 8 | (255 & Zu) << 8) >>> 1
      }
      var ju = function(FF, cF, IF) {
          for (var KF = FF.length, sF = 0, AF = new Tu(cF); KF > sF; ++sF) ++AF[FF[sF] - 1];
          var uF, iF = new Tu(cF);
          for (sF = 0; cF > sF; ++sF) iF[sF] = iF[sF - 1] + AF[sF - 1] << 1;
          if (IF) {
            uF = new Tu(1 << cF);
            var bF = 15 - cF;
            for (sF = 0; KF > sF; ++sF)
              if (FF[sF])
                for (var oF = sF << 4 | FF[sF], rF = cF - FF[sF], GF = iF[FF[sF] - 1]++ << rF, kF = GF | (1 << rF) - 1; kF >= GF; ++GF) uF[mu[GF] >>> bF] = oF
          } else
            for (uF = new Tu(KF), sF = 0; KF > sF; ++sF) uF[sF] = mu[iF[FF[sF] - 1]++] >>> 15 - FF[sF];
          return uF
        },
        Nu = new Pu(288);
      for (nu = 0; 144 > nu; ++nu) Nu[nu] = 8;
      for (nu = 144; 256 > nu; ++nu) Nu[nu] = 9;
      for (nu = 256; 280 > nu; ++nu) Nu[nu] = 7;
      for (nu = 280; 288 > nu; ++nu) Nu[nu] = 8;
      var wu = new Pu(32);
      for (nu = 0; 32 > nu; ++nu) wu[nu] = 5;
      var Eu = ju(Nu, 9, 0),
        gu = ju(wu, 5, 0),
        Wu = function(FF) {
          return (FF / 8 | 0) + (7 & FF && 1)
        },
        vu = function(FF, cF, IF) {
          (null == cF || 0 > cF) && (cF = 0), (null == IF || IF > FF.length) && (IF = FF.length);
          var KF = new(FF instanceof Tu ? Tu : FF instanceof du ? du : Pu)(IF - cF);
          return KF.set(FF.subarray(cF, IF)), KF
        },
        Fi = function(FF, cF, IF) {
          var KF = cF / 8 | 0;
          FF[KF] |= IF <<= 7 & cF, FF[KF + 1] |= IF >>> 8
        },
        ci = function(FF, cF, IF) {
          var KF = cF / 8 | 0;
          FF[KF] |= IF <<= 7 & cF, FF[KF + 1] |= IF >>> 8, FF[KF + 2] |= IF >>> 16
        },
        Ii = function(FF, cF) {
          for (var IF = [], KF = 0; FF.length > KF; ++KF) FF[KF] && IF.push({
            s: KF,
            f: FF[KF]
          });
          var sF = IF.length,
            AF = IF.slice();
          if (!sF) return [new Pu(0), 0];
          if (1 == sF) {
            var uF = new Pu(IF[0].s + 1);
            return uF[IF[0].s] = 1, [uF, 1]
          }
          IF.sort((function(FF, cF) {
            return FF.f - cF.f
          })), IF.push({
            s: -1,
            f: 25001
          });
          var iF = IF[0],
            bF = IF[1],
            oF = 0,
            rF = 1,
            GF = 2;
          for (IF[0] = {
              s: -1,
              f: iF.f + bF.f,
              l: iF,
              r: bF
            }; rF != sF - 1;) iF = IF[IF[GF].f > IF[oF].f ? oF++ : GF++], bF = IF[oF != rF && IF[GF].f > IF[oF].f ? oF++ : GF++], IF[rF++] = {
            s: -1,
            f: iF.f + bF.f,
            l: iF,
            r: bF
          };
          var kF = AF[0].s;
          for (KF = 1; sF > KF; ++KF) AF[KF].s > kF && (kF = AF[KF].s);
          var QF = new Tu(kF + 1),
            YF = Ki(IF[rF - 1], QF, 0);
          if (YF > cF) {
            KF = 0;
            var zF = 0,
              BF = YF - cF,
              JF = 1 << BF;
            for (AF.sort((function(FF, cF) {
                return QF[cF.s] - QF[FF.s] || FF.f - cF.f
              })); sF > KF; ++KF) {
              var SF = AF[KF].s;
              if (cF >= QF[SF]) break;
              zF += JF - (1 << YF - QF[SF]), QF[SF] = cF
            }
            for (zF >>>= BF; zF > 0;) {
              var VF = AF[KF].s;
              cF > QF[VF] ? zF -= 1 << cF - QF[VF]++ - 1 : ++KF
            }
            for (; KF >= 0 && zF; --KF) {
              var tF = AF[KF].s;
              QF[tF] == cF && (--QF[tF], ++zF)
            }
            YF = cF
          }
          return [new Pu(QF), YF]
        },
        Ki = function(FF, cF, IF) {
          return -1 == FF.s ? Math.max(Ki(FF.l, cF, IF + 1), Ki(FF.r, cF, IF + 1)) : cF[FF.s] = IF
        },
        si = function(FF) {
          for (var cF = FF.length; cF && !FF[--cF];);
          for (var IF = new Tu(++cF), KF = 0, sF = FF[0], AF = 1, uF = function(FF) {
              IF[KF++] = FF
            }, iF = 1; cF >= iF; ++iF)
            if (FF[iF] == sF && iF != cF) ++AF;
            else {
              if (!sF && AF > 2) {
                for (; AF > 138; AF -= 138) uF(32754);
                AF > 2 && (uF(AF > 10 ? AF - 11 << 5 | 28690 : AF - 3 << 5 | 12305), AF = 0)
              } else if (AF > 3) {
                for (uF(sF), --AF; AF > 6; AF -= 6) uF(8304);
                AF > 2 && (uF(AF - 3 << 5 | 8208), AF = 0)
              }
              for (; AF--;) uF(sF);
              AF = 1, sF = FF[iF]
            } return [IF.subarray(0, KF), cF]
        },
        Ai = function(FF, cF) {
          for (var IF = 0, KF = 0; cF.length > KF; ++KF) IF += FF[KF] * cF[KF];
          return IF
        },
        ui = function(FF, cF, IF) {
          var KF = IF.length,
            sF = Wu(cF + 2);
          FF[sF] = 255 & KF, FF[sF + 1] = KF >>> 8, FF[sF + 2] = 255 ^ FF[sF], FF[sF + 3] = 255 ^ FF[sF + 1];
          for (var AF = 0; KF > AF; ++AF) FF[sF + AF + 4] = IF[AF];
          return 8 * (sF + 4 + KF)
        },
        ii = function(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF) {
          Fi(cF, rF++, IF), ++sF[256];
          for (var GF = Ii(sF, 15), kF = GF[0], QF = GF[1], YF = Ii(AF, 15), zF = YF[0], BF = YF[1], JF = si(kF), SF = JF[0], VF = JF[1], tF = si(zF), RF = tF[0], pF = tF[1], fF = new Tu(19), MF = 0; SF.length > MF; ++MF) fF[31 & SF[MF]]++;
          for (MF = 0; RF.length > MF; ++MF) fF[31 & RF[MF]]++;
          for (var eF = Ii(fF, 7), DF = eF[0], LF = eF[1], CF = 19; CF > 4 && !DF[lu[CF - 1]]; --CF);
          var xF, aF, qF, PF, TF = oF + 5 << 3,
            dF = Ai(sF, Nu) + Ai(AF, wu) + uF,
            XF = Ai(sF, kF) + Ai(AF, zF) + uF + 14 + 3 * CF + Ai(fF, DF) + (2 * fF[16] + 3 * fF[17] + 7 * fF[18]);
          if (dF >= TF && XF >= TF) return ui(cF, rF, FF.subarray(bF, bF + oF));
          if (Fi(cF, rF, 1 + (dF > XF)), rF += 2, dF > XF) {
            xF = ju(kF, QF, 0), aF = kF, qF = ju(zF, BF, 0), PF = zF;
            var yF = ju(DF, LF, 0);
            for (Fi(cF, rF, VF - 257), Fi(cF, rF + 5, pF - 1), Fi(cF, rF + 10, CF - 4), rF += 14, MF = 0; CF > MF; ++MF) Fi(cF, rF + 3 * MF, DF[lu[MF]]);
            rF += 3 * CF;
            for (var lF = [SF, RF], HF = 0; 2 > HF; ++HF) {
              var OF = lF[HF];
              for (MF = 0; OF.length > MF; ++MF) Fi(cF, rF, yF[UF = 31 & OF[MF]]), rF += DF[UF], UF > 15 && (Fi(cF, rF, OF[MF] >>> 5 & 127), rF += OF[MF] >>> 12)
            }
          } else xF = Eu, aF = Nu, qF = gu, PF = wu;
          for (MF = 0; iF > MF; ++MF)
            if (KF[MF] > 255) {
              var UF;
              ci(cF, rF, xF[257 + (UF = KF[MF] >>> 18 & 31)]), rF += aF[UF + 257], UF > 7 && (Fi(cF, rF, KF[MF] >>> 23 & 31), rF += Xu[UF]);
              var hF = 31 & KF[MF];
              ci(cF, rF, qF[hF]), rF += PF[hF], hF > 3 && (ci(cF, rF, KF[MF] >>> 5 & 8191), rF += yu[hF])
            } else ci(cF, rF, xF[KF[MF]]), rF += aF[KF[MF]];
          return ci(cF, rF, xF[256]), rF + aF[256]
        },
        bi = new du([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        oi = (new Pu(0), function() {
          for (var FF = new du(256), cF = 0; 256 > cF; ++cF) {
            for (var IF = cF, KF = 9; --KF;) IF = (1 & IF && 3988292384) ^ IF >>> 1;
            FF[cF] = IF
          }
          return FF
        }()),
        ri = function(FF, cF, IF) {
          for (; IF; ++cF) FF[cF] = IF, IF >>>= 8
        };

      function Gi(FF, cF) {
        var IF = "";
        if (!cF && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(FF);
        for (var KF = 0; FF.length > KF;) {
          var sF = FF[KF++];
          128 > sF || cF ? IF += String.fromCharCode(sF) : 224 > sF ? IF += String.fromCharCode((31 & sF) << 6 | 63 & FF[KF++]) : 240 > sF ? IF += String.fromCharCode((15 & sF) << 12 | (63 & FF[KF++]) << 6 | 63 & FF[KF++]) : (sF = ((15 & sF) << 18 | (63 & FF[KF++]) << 12 | (63 & FF[KF++]) << 6 | 63 & FF[KF++]) - 65536, IF += String.fromCharCode(55296 | sF >> 10, 56320 | 1023 & sF))
        }
        return IF
      }
      var ki = class {
        constructor(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var IF, KF, sF, AF;
          this._rrweb = FF, this.it = cF, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const FF = Date.now(),
              cF = FF - this.ot;
            cF > 0 ? (this.ct = Math.min(this.dt, this.ct + cF / 1e3 * this.ht), this.ot = FF) : this.ot = FF
          }, this.ft = FF => {
            if (!this.rt[FF]) {
              var cF, IF;
              this.rt[FF] = !0;
              const KF = this.vt(FF);
              null === (cF = (IF = this.it).onBlockedNode) || void 0 === cF || cF.call(IF, FF, KF)
            }
          }, this.yt = FF => {
            const cF = this.vt(FF);
            if ("svg" !== (null == cF ? void 0 : cF.nodeName) && cF instanceof Element) {
              const FF = cF.closest("svg");
              if (FF) return [this._rrweb.mirror.getId(FF), FF]
            }
            return [FF, cF]
          }, this.vt = FF => this._rrweb.mirror.NAF(FF), this.bt = FF => {
            var cF, IF, KF, sF, AF, uF, iF, bF;
            return (null !== (cF = null === (IF = FF.removes) || void 0 === IF ? void 0 : IF.length) && void 0 !== cF ? cF : 0) + (null !== (KF = null === (sF = FF.attributes) || void 0 === sF ? void 0 : sF.length) && void 0 !== KF ? KF : 0) + (null !== (AF = null === (uF = FF.texts) || void 0 === uF ? void 0 : uF.length) && void 0 !== AF ? AF : 0) + (null !== (iF = null === (bF = FF.adds) || void 0 === bF ? void 0 : bF.length) && void 0 !== iF ? iF : 0)
          }, this.throttleMutations = FF => {
            if (3 !== FF.type || 0 !== FF.data.source) return FF;
            const cF = FF.data,
              IF = this.bt(cF);
            if (cF.attributes) {
              const FF = cF.attributes.length;
              cF.attributes = cF.attributes.filter((FF => {
                const [cF] = this.yt(FF.id);
                return !this.wt.consumeRateLimit(cF) && FF
              }));
              const IF = FF - cF.attributes.length;
              var KF, sF;
              IF > 0 && (null === (KF = (sF = this.it).onDroppedAttributeMutations) || void 0 === KF || KF.call(sF, IF))
            }
            const AF = this.bt(cF);
            if (0 === AF && IF !== AF) return;
            if (this.kt) return FF;
            this.ut();
            const uF = au(FF);
            var iF, bF;
            return uF > this.ct ? (null === (iF = (bF = this.it).onDroppedOversizedMutation) || void 0 === iF || iF.call(bF, uF), void this._t()) : (this.ct -= uF, FF)
          }, this._t = () => {
            if (this.St) return;
            const FF = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var FF, cF;
              this.St = void 0, this.st = Date.now(), null === (FF = (cF = this.it).requestFullSnapshot) || void 0 === FF || FF.call(cF)
            }), FF)
          }, this.wt = new ts({
            bucketSize: null !== (IF = this.it.bucketSize) && void 0 !== IF ? IF : 100,
            refillRate: null !== (KF = this.it.refillRate) && void 0 !== KF ? KF : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: qs
          }), this.dt = null !== (sF = this.it.bytesBucketSize) && void 0 !== sF ? sF : 0, this.ht = null !== (AF = this.it.bytesRefillRate) && void 0 !== AF ? AF : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const uF = this.it.resyncIntervalMs;
          this.xt = zs(uF) && Number.isFinite(uF) && uF > 0 ? uF : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(FF) {
        return 0 > FF ? Math.ceil(FF) : Math.floor(FF)
      }), Number.isInteger || (Number.isInteger = function(FF) {
        return zs(FF) && isFinite(FF) && Math.floor(FF) === FF
      }), vK && !Gs(vK.crypto) && crypto;
      let Qi = null;
      const Yi = {
        At() {
          if (!Qs(Qi)) return Qi;
          if (Qi = !0, Gs(vK)) Qi = !1;
          else try {
            const FF = "__support__";
            Yi.$t(FF, "xyz"), '"xyz"' !== Yi.Ot(FF) && (Qi = !1), Yi.Pt(FF)
          } catch (FF) {
            Qi = !1
          }
          return Qi
        },
        Lt(FF) {
          qs.error("sessionStorage error: ", FF)
        },
        Ot(FF) {
          try {
            return null == vK ? void 0 : vK.sessionStorage.getItem(FF)
          } catch (FF) {
            Yi.Lt(FF)
          }
          return null
        },
        Dt(FF) {
          try {
            return JSON.parse(Yi.Ot(FF)) || null
          } catch (FF) {}
          return null
        },
        $t(FF, cF) {
          try {
            return null == vK || vK.sessionStorage.setItem(FF, JSON.stringify(cF)), !0
          } catch (FF) {
            Yi.Lt(FF)
          }
          return !1
        },
        Pt(FF) {
          try {
            null == vK || vK.sessionStorage.removeItem(FF)
          } catch (FF) {
            Yi.Lt(FF)
          }
        }
      };
      xs.DEBUG = !1, xs.LIB_VERSION = "1.438.7", xs.LIB_NAME = "web";
      var zi = xs,
        Bi = class {
          constructor(FF) {
            if (!FF.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = FF.get_property.bind(FF), this.Nt = FF.persistence.set_property.bind(FF.persistence)
          }
          trackSize(FF, cF) {
            this.Nt(NA, {
              sessionId: FF,
              size: this.currentTrackedSize(FF) + cF
            })
          }
          currentTrackedSize(FF) {
            const cF = this.Ft(NA);
            return rs(IF = cF) && ks(IF.sessionId) && zs(IF.size) && cF.sessionId === FF ? cF.size : 0;
            var IF
          }
        };

      function Ji(FF, cF) {
        return function(FF) {
          let cF = 0;
          for (let IF = 0; FF.length > IF; IF++) cF = (cF << 5) - cF + FF.charCodeAt(IF), cF |= 0;
          return Math.abs(cF)
        }(FF) % 100 < Vs(100 * cF, 0, 100, qs)
      }
      const Si = (FF, cF) => {
          if (!(FF => {
              try {
                new RegExp(FF)
              } catch (FF) {
                return !1
              }
              return !0
            })(cF)) return !1;
          try {
            return new RegExp(cF).test(FF)
          } catch (FF) {
            return !1
          }
        },
        Vi = FF => FF.toLowerCase(),
        ti = {
          exact: (FF, cF) => cF.some((cF => FF.some((FF => cF === FF)))),
          is_not: (FF, cF) => cF.every((cF => FF.every((FF => cF !== FF)))),
          regex: (FF, cF) => cF.some((cF => FF.some((FF => Si(cF, FF))))),
          not_regex: (FF, cF) => cF.every((cF => FF.every((FF => !Si(cF, FF))))),
          icontains: (FF, cF) => cF.map(Vi).some((cF => FF.map(Vi).some((FF => cF.includes(FF))))),
          not_icontains: (FF, cF) => cF.map(Vi).every((cF => FF.map(Vi).every((FF => !cF.includes(FF))))),
          gt: (FF, cF) => cF.some((cF => {
            const IF = parseFloat(cF);
            return !isNaN(IF) && FF.some((FF => IF > parseFloat(FF)))
          })),
          lt: (FF, cF) => cF.some((cF => {
            const IF = parseFloat(cF);
            return !isNaN(IF) && FF.some((FF => IF < parseFloat(FF)))
          }))
        },
        Ri = new Set(["is_not", "not_icontains", "not_regex"]);

      function fi(FF, cF, IF) {
        return !FF || 0 === FF.length || FF.every((FF => {
          const KF = "person" === FF.type ? IF : cF,
            sF = null == KF ? void 0 : KF[FF.key],
            AF = FF.operator || "exact";
          if (Gs(sF) || Qs(sF)) return Ri.has(AF);
          const uF = ti[AF];
          return !!uF && !Gs(FF.value) && !Qs(FF.value) && uF(bs(FF.value) ? FF.value.map(String) : [String(FF.value)], bs(sF) ? sF.map(String) : [String(sF)])
        }))
      }
      const Mi = Ps("[SessionRecording]");

      function ei(FF, cF) {
        return cF ? FF : "!" + FF
      }

      function Di(FF, cF) {
        return FF === cF || FF !== "!" + cF && null
      }
      var Li = class {
          constructor(FF, cF, IF, KF, sF, AF, uF) {
            this._instance = FF, this.Y = cF, this.tt = IF, this.et = KF, this.qt = sF, this.jt = AF, this.Bt = uF, this.zt = null, this.Ht = Lu
          }
          onRemoteConfig(FF) {
            this.zt = zs(FF.sampleRate) ? FF.sampleRate : null, "any" === FF.triggerMatchType ? (this.Ut = new Su([this.tt, this.Y]), this.Ht = Du) : (this.Ut = new Vu([this.tt, this.Y]), this.Ht = Lu), this._instance.register_for_session({
              [vA]: FF.triggerMatchType
            }), this.Y.onConfig(FF), this.tt.onConfig(FF), this.et.onConfig(FF, ((FF, cF) => {
              this.qt("linked_flag_matched", {
                flag: FF,
                variant: cF
              }), this.Bt()
            }))
          }
          getStatus(FF) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: FF.isSampled,
              rrwebError: FF.rrwebError,
              urlTriggerMatching: FF.urlTriggerMatching,
              eventTriggerMatching: FF.eventTriggerMatching,
              linkedFlagMatching: FF.linkedFlagMatching,
              sessionId: FF.sessionId
            })
          }
          getMinimumDuration(FF) {
            const cF = this._instance.get_property("$session_recording_remote_config"),
              IF = null == cF ? void 0 : cF.minimumDurationMilliseconds;
            return zs(IF) ? IF : null
          }
          checkUrlTriggers(FF, cF, IF, KF) {
            this.Y.checkUrlTriggerConditions(cF, IF, KF, FF)
          }
          setupEventTriggerListeners(FF, cF, IF) {
            if (0 !== this.tt.K.length && Ys(this.Wt)) return this.Wt = FF((FF => {
              try {
                this.tt.checkEventTriggerConditions(FF.event, IF, cF)
              } catch (FF) {
                Mi.error("Could not activate event trigger", FF)
              }
            })), this.Wt
          }
          makeSamplingDecisions(FF) {
            var cF;
            const IF = this.zt;
            var KF, sF;
            if (!zs(IF)) return null === (KF = this._instance.persistence) || void 0 === KF || KF.unregister("$session_is_sampled"), void(null === (sF = this._instance.persistence) || void 0 === sF || sF.unregister("$replay_sample_rate"));
            const AF = this._instance.get_property(hA),
              uF = this._instance.get_property("$replay_sample_rate"),
              iF = Di(AF, FF),
              bF = zs(uF) && uF !== IF,
              oF = Gs(uF) && AF === FF,
              rF = bF || oF || !Bs(iF),
              GF = rF ? Ji(FF, IF) : iF;
            rF && (GF ? this.qt("sampled") : Mi.warn(`Sample rate (${IF}) has determined that this sessionId (${FF}) will not be sent to the server.`)), null === (cF = this._instance.persistence) || void 0 === cF || cF.register({
              $session_is_sampled: ei(FF, GF),
              $replay_sample_rate: Qs(uF) && AF === FF ? null : IF
            })
          }
          ensureSamplingDecision(FF) {
            if (!zs(this.zt)) return;
            const cF = this._instance.get_property(hA);
            Bs(Di(cF, FF)) || this.makeSamplingDecisions(FF)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var FF, cF, IF, KF, sF;
            null === (FF = this._instance.persistence) || void 0 === FF || FF.unregister("$session_recording_event_trigger_activated_session"), null === (cF = this._instance.persistence) || void 0 === cF || cF.unregister("$session_recording_url_trigger_activated_session"), null === (IF = this._instance.persistence) || void 0 === IF || IF.unregister("$session_is_sampled"), null === (KF = this._instance.persistence) || void 0 === KF || KF.unregister("$replay_sample_rate"), null === (sF = this._instance.persistence) || void 0 === sF || sF.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(FF) {}
          hasPendingTriggers(FF) {
            var cF;
            return (null === (cF = this.Ut) || void 0 === cF ? void 0 : cF.triggerStatus(FF)) === ku
          }
          getPendingTriggerConditions(FF) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(FF)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(FF)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((FF => {
              let {
                status: cF
              } = FF;
              return cF === ku
            })).map((FF => {
              let {
                label: cF
              } = FF;
              return cF
            }))
          }
          stop() {
            var FF;
            null === (FF = this.Wt) || void 0 === FF || FF.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        Ci = class {
          constructor(FF, cF, IF, KF, sF) {
            this._instance = FF, this.Y = cF, this.qt = IF, this.Vt = KF, this.Bt = sF, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(FF) {
            FF.triggerGroups && 0 !== FF.triggerGroups.length ? (this.Jt(FF.triggerGroups), this._instance.register_for_session({
              [vA]: "v2_trigger_groups",
              [Fu]: FF.triggerGroups.length
            }), this.Y.onConfig(FF)) : Mi.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(FF) {
            return function(FF) {
              if (FF.rrwebError) return ru;
              if (!FF.receivedFlags) return bu;
              if (!FF.isRecordingEnabled) return Au;
              if (FF.urlTriggerMatching.urlBlocked) return ou;
              const cF = FF.triggerGroupMatchers,
                IF = FF.triggerGroupSamplingResults;
              if (0 === cF.length) return Au;
              let KF = !1,
                sF = !1;
              for (const AF of cF) {
                const cF = AF.triggerStatus(FF.sessionId);
                if ("trigger_activated" === cF) {
                  const FF = AF.group.id,
                    cF = IF.get(FF);
                  Gs(cF) ? qs.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: FF
                  }) : !0 === cF && (sF = !0)
                } else "trigger_pending" === cF && (KF = !0)
              }
              return sF ? uu : KF ? bu : Au
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: FF.isSampled,
              rrwebError: FF.rrwebError,
              urlTriggerMatching: FF.urlTriggerMatching,
              eventTriggerMatching: FF.eventTriggerMatching,
              linkedFlagMatching: FF.linkedFlagMatching,
              sessionId: FF.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(FF.sessionId)
            })
          }
          getMinimumDuration(FF) {
            let cF = null;
            for (const IF of this.Gt)
              if ("trigger_activated" === IF.triggerStatus(FF)) {
                const FF = IF.group.minDurationMs;
                zs(FF) && (Qs(cF) || cF > FF) && (cF = FF)
              } return cF
          }
          checkUrlTriggers(FF, cF, IF, KF) {
            this.Y.checkUrlBlocklist(cF, IF);
            for (const sF of this.Gt) sF.checkUrlTriggerConditions(cF, IF, (cF => {
              this.Kt(sF, void 0) && (sF.activateTrigger(cF, FF), this.updateActiveTriggers(FF), this.Bt(cF))
            }), FF)
          }
          setupEventTriggerListeners(FF, cF, IF) {
            return this.Wt = FF((FF => {
              var IF;
              if (this.Zt) return Mi.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (IF = this.Wt) || void 0 === IF || IF.call(this), void(this.Wt = void 0);
              try {
                for (const IF of this.Gt) IF.checkEventTriggerConditions(FF.event, (KF => {
                  if (!this.Kt(IF, FF.properties)) return;
                  const sF = (IF.group.conditions.events || []).filter((cF => cF.name === FF.event)),
                    AF = this._instance.get_property(ms);
                  sF.some((cF => !cF.properties || 0 === cF.properties.length || fi(cF.properties, FF.properties, AF))) && (IF.activateTrigger(KF, cF), this.updateActiveTriggers(cF), this.Bt(KF))
                }), cF)
              } catch (FF) {
                Mi.error("Could not activate event trigger for trigger groups", FF)
              }
            })), this.Wt
          }
          makeSamplingDecisions(FF) {
            for (const IF of this.Gt) {
              var cF;
              const KF = IF.group,
                sF = KF.id,
                AF = KF.sampleRate,
                uF = "$posthog_sr_group_sampling_" + sF,
                iF = this._instance.get_property(uF);
              let bF = null,
                oF = !1,
                rF = !1,
                GF = !1;
              if (rs(iF)) {
                const cF = iF.sessionId,
                  IF = iF.sampleRate,
                  KF = iF.sampled;
                oF = "string" == typeof cF && cF !== FF, rF = zs(IF) && IF !== AF, bF = cF === FF && zs(IF) && IF === AF && Bs(KF) ? KF : null
              } else bF = iF === FF || null, oF = "string" == typeof iF && iF !== FF, GF = iF === FF;
              const kF = oF || rF || GF || !Bs(bF),
                QF = kF ? Ji(FF + sF, AF) : bF;
              kF && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: sF,
                group_name: KF.name,
                sampleRate: AF,
                isSampled: QF
              }), this.Qt.set(sF, QF), null === (cF = this._instance.persistence) || void 0 === cF || cF.register({
                [uF]: {
                  sessionId: FF,
                  sampleRate: AF,
                  sampled: QF
                }
              })
            }
            this.updateActiveTriggers(FF)
          }
          ensureSamplingDecision(FF) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var FF, cF, IF;
            null === (FF = this._instance.persistence) || void 0 === FF || FF.unregister("$session_is_sampled"), null === (cF = this._instance.persistence) || void 0 === cF || cF.unregister("$replay_sample_rate"), null === (IF = this._instance.persistence) || void 0 === IF || IF.unregister("$session_past_minimum_duration");
            for (const uF of this.Gt) {
              var KF, sF, AF;
              const FF = uF.group.id;
              null === (KF = this._instance.persistence) || void 0 === KF || KF.unregister("$posthog_sr_group_event_trigger_" + FF), null === (sF = this._instance.persistence) || void 0 === sF || sF.unregister("$posthog_sr_group_url_trigger_" + FF), null === (AF = this._instance.persistence) || void 0 === AF || AF.unregister("$posthog_sr_group_sampling_" + FF)
            }
          }
          updateActiveTriggers(FF) {
            const cF = [];
            for (const IF of this.Gt) {
              const KF = IF.group,
                sF = KF.id,
                AF = "trigger_activated" === IF.triggerStatus(FF),
                uF = !0 === this.Qt.get(sF);
              AF && cF.push({
                id: sF,
                name: KF.name,
                matched: !0,
                sampled: uF
              })
            }
            this._instance.register_for_session({
              [gA]: cF
            })
          }
          hasPendingTriggers(FF) {
            for (const cF of this.Gt)
              if ("trigger_pending" === cF.triggerStatus(FF)) return !0;
            return !1
          }
          getPendingTriggerConditions(FF) {
            return this.Gt.flatMap((cF => "trigger_pending" !== cF.triggerStatusNoSideEffects(FF) ? [] : cF.getPendingTriggerConditions(FF).map((FF => `trigger group "${cF.group.name}": ${FF}`))))
          }
          stop() {
            var FF;
            null === (FF = this.Wt) || void 0 === FF || FF.call(this), this.Wt = void 0, this.Gt.forEach((FF => FF.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(FF, cF) {
            const IF = FF.group.conditions.properties;
            return !IF || 0 === IF.length || fi(IF, cF, this._instance.get_property(ms))
          }
          Jt(FF) {
            this.Gt.forEach((FF => FF.stop())), this.Gt = [], this.Qt.clear();
            for (const cF of FF) {
              const FF = new eu(this._instance, cF, ((FF, IF) => {
                this.qt("linked_flag_matched", {
                  flag: FF,
                  variant: IF,
                  group_id: cF.id,
                  group_name: cF.name
                }), this.Bt()
              }));
              this.Gt.push(FF)
            }
          }
        };
      const xi = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        ai = 1e5,
        qi = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        Pi = [],
        Ti = () => !1,
        di = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        Xi = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        yi = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        li = "Accommodation AdministrativeArea Country Place State".split(" "),
        Hi = {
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
            potentialAction: Xi,
            publisher: yi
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
            item: Pi
          },
          Offer: {
            seller: yi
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
            manufacturer: yi,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: yi,
            areaServed: li,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: Pi
          }
        },
        Oi = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), Hi.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), Hi.Event],
          [yi, Hi.Organization],
          [li, Hi.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), Hi.Product]
        ];

      function Ui(FF, cF) {
        return us.call(FF, cF) ? FF[cF] : void 0
      }

      function mi(FF) {
        const cF = typeof FF;
        return Qs(FF) || "string" === cF || "number" === cF || "boolean" === cF
      }

      function ni(FF, cF) {
        return cF && function(FF) {
          return ks(FF) && /^(https?:\/\/|\/|\.\.?\/)/i.test(FF.trim())
        }(FF) ? cF(FF.trim()) || void 0 : FF
      }

      function Zi(FF, cF) {
        return bs(FF) && FF.every(mi) ? FF.map((FF => ni(FF, cF))).filter((FF => !Gs(FF))) : mi(FF) ? ni(FF, cF) : void 0
      }

      function ji(FF, cF) {
        if ("string" != typeof FF) return;
        const IF = FF.trim(),
          KF = IF.indexOf("#"),
          sF = 0 > KF ? IF : IF.slice(KF + 1);
        if (sF && !(0 > KF && (/^[a-z][a-z\d+.-]*:/i.test(IF) || IF.includes("/") || IF.includes("?")))) try {
          return cF(sF) ? sF : void 0
        } catch (FF) {
          return
        }
      }

      function Ni(FF) {
        if (us.call(Hi, FF)) return Hi[FF];
        for (const [cF, IF] of Oi)
          if (cF.includes(FF)) return IF
      }

      function wi(FF, cF, IF) {
        Object.defineProperty(FF, cF, {
          configurable: !0,
          enumerable: !0,
          value: IF,
          writable: !0
        })
      }

      function Ei(FF, cF, IF, KF) {
        if (bs(FF)) {
          const sF = FF.map((FF => Ei(FF, cF, IF, KF))).filter((FF => !Gs(FF)));
          return sF.length ? sF : void 0
        }
        return gi(FF, cF, IF, KF) || void 0
      }

      function gi(FF, cF, IF, KF) {
        if (!rs(FF) || ! function(FF) {
            return FF.remainingNodes ? (FF.remainingNodes--, !0) : (FF.exceeded = !0, !1)
          }(IF)) return null;
        const sF = Ui(FF, "@type"),
          AF = function(FF) {
            const cF = new Set,
              IF = "string" == typeof FF ? [FF] : bs(FF) ? FF : [],
              KF = [];
            for (const sF of IF) {
              if ("string" != typeof sF) continue;
              const FF = sF.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= FF.length && qi.test(FF) && !cF.has(FF) && (cF.add(FF), KF.push(FF), 20 === KF.length)) break
            }
            return KF
          }(sF),
          uF = AF.filter((FF => !!Ni(FF) && (!KF || !KF.length || KF.includes(FF)))),
          iF = {};
        for (const oF of di) {
          const KF = "@type" === oF ? AF.length ? "string" == typeof sF ? AF[0] : AF : void 0 : "@id" === oF ? ji(Ui(FF, oF), cF) : Zi(Ui(FF, oF), IF.maskUrl);
          Gs(KF) || wi(iF, oF, KF)
        }
        for (const oF of uF) {
          const KF = Ni(oF);
          for (const sF of Object.keys(KF)) {
            const AF = Ui(FF, sF),
              uF = KF[sF];
            if (!0 === uF) {
              const FF = Zi(AF, IF.maskUrl);
              Gs(FF) || wi(iF, sF, FF)
            } else {
              const FF = Ei(AF, cF, IF, uF);
              Gs(FF) || wi(iF, sF, FF)
            }
          }
        }
        const bF = Ei(Ui(FF, "@graph"), cF, IF);
        return Gs(bF) || wi(iF, "@graph", bF), Object.keys(iF).length ? iF : null
      }

      function Wi(FF, cF, IF) {
        if (!rs(FF)) return null;
        const sF = Ui(FF, "@context");
        if ("string" != typeof sF || !/^https?:\/\/schema\.org\/?$/.test(sF)) return null;
        const AF = gi(FF, cF, IF);
        return AF ? KF({
          "@context": "https://schema.org"
        }, AF) : null
      }

      function vi(FF) {
        var cF;
        return "SCRIPT" === FF.nodeName && "application/ld+json" === (null === (cF = FF.getAttribute("type")) || void 0 === cF ? void 0 : cF.trim().toLowerCase())
      }

      function Fb(FF, cF, IF) {
        if ("string" == typeof cF ? FF.classList.contains(cF) : cF && Array.from(FF.classList).some((FF => (cF.lastIndex = 0, cF.test(FF))))) return !0;
        try {
          return !!IF && FF.matches(IF)
        } catch (FF) {
          return !1
        }
      }

      function cb(FF, cF, IF) {
        for (let KF = FF; KF;) {
          if (Fb(KF, cF, IF)) return !0;
          const FF = KF.parentNode;
          KF = KF.parentElement || (FF && FF.nodeType === FF.DOCUMENT_FRAGMENT_NODE ? FF.host : null)
        }
        return !1
      }

      function Ib(FF) {
        return vi(FF) ? [FF] : FF.nodeType !== FF.ELEMENT_NODE ? [] : Array.from(FF.querySelectorAll("script")).filter(vi)
      }

      function Kb(FF) {
        return rs(FF) ? FF.network_timing : FF
      }
      const sb = Ps("[SessionRecording]"),
        Ab = [1, 2, 3, 4, 5, 6, 7, 12],
        ub = FF => ({
          rrwebMethod: FF,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function ib() {
        var FF;
        return null == ss || null === (FF = ss.__PosthogExtensions__) || void 0 === FF ? void 0 : FF.rrweb
      }

      function bb() {
        var FF;
        return null === (FF = ib()) || void 0 === FF ? void 0 : FF.record
      }

      function ob(FF) {
        try {
          return JSON.stringify(FF)
        } catch (cF) {
          if (cF instanceof RangeError) throw cF;
          return JSON.stringify(FF, Cu())
        }
      }

      function rb(FF) {
        return Gi(function(FF, cF) {
          void 0 === cF && (cF = {});
          var IF = function() {
              var FF = 4294967295;
              return {
                p(cF) {
                  for (var IF = FF, KF = 0; cF.length > KF; ++KF) IF = oi[255 & IF ^ cF[KF]] ^ IF >>> 8;
                  FF = IF
                },
                d: () => 4294967295 ^ FF
              }
            }(),
            KF = FF.length;
          IF.p(FF);
          var sF, AF, uF, iF, bF = (iF = 10 + ((sF = cF).filename && sF.filename.length + 1 || 0), function(FF, cF, IF, KF, sF, AF) {
              var uF = FF.length,
                iF = new Pu(KF + uF + 5 * (1 + Math.floor(uF / 7e3)) + 8),
                bF = iF.subarray(KF, iF.length - 8),
                oF = 0;
              if (!cF || 8 > uF)
                for (var rF = 0; uF >= rF; rF += 65535) {
                  var GF = rF + 65535;
                  uF > GF ? oF = ui(bF, oF, FF.subarray(rF, GF)) : (bF[rF] = AF, oF = ui(bF, oF, FF.subarray(rF, uF)))
                } else {
                  for (var kF = bi[cF - 1], QF = kF >>> 13, YF = 8191 & kF, zF = (1 << IF) - 1, BF = new Tu(32768), JF = new Tu(zF + 1), SF = Math.ceil(IF / 3), VF = 2 * SF, tF = function(cF) {
                      return (FF[cF] ^ FF[cF + 1] << SF ^ FF[cF + 2] << VF) & zF
                    }, RF = new du(25e3), pF = new Tu(288), fF = new Tu(32), MF = 0, eF = 0, DF = (rF = 0, 0), LF = 0, CF = 0; uF > rF; ++rF) {
                    var xF = tF(rF),
                      aF = 32767 & rF,
                      qF = JF[xF];
                    if (BF[aF] = qF, JF[xF] = aF, rF >= LF) {
                      var PF = uF - rF;
                      if ((MF > 7e3 || DF > 24576) && PF > 423) {
                        oF = ii(FF, bF, 0, RF, pF, fF, eF, DF, CF, rF - CF, oF), DF = MF = eF = 0, CF = rF;
                        for (var TF = 0; 286 > TF; ++TF) pF[TF] = 0;
                        for (TF = 0; 30 > TF; ++TF) fF[TF] = 0
                      }
                      var dF = 2,
                        XF = 0,
                        yF = YF,
                        lF = aF - qF & 32767;
                      if (PF > 2 && xF == tF(rF - lF))
                        for (var HF = Math.min(QF, PF) - 1, OF = Math.min(32767, rF), UF = Math.min(258, PF); OF >= lF && --yF && aF != qF;) {
                          if (FF[rF + dF] == FF[rF + dF - lF]) {
                            for (var hF = 0; UF > hF && FF[rF + hF] == FF[rF + hF - lF]; ++hF);
                            if (hF > dF) {
                              if (dF = hF, XF = lF, hF > HF) break;
                              var mF = Math.min(lF, hF - 2),
                                nF = 0;
                              for (TF = 0; mF > TF; ++TF) {
                                var ZF = rF - lF + TF + 32768 & 32767,
                                  jF = ZF - BF[ZF] + 32768 & 32767;
                                jF > nF && (nF = jF, qF = ZF)
                              }
                            }
                          }
                          lF += (aF = qF) - (qF = BF[aF]) + 32768 & 32767
                        }
                      if (XF) {
                        RF[DF++] = 268435456 | Uu[dF] << 18 | hu[XF];
                        var NF = 31 & Uu[dF],
                          wF = 31 & hu[XF];
                        eF += Xu[NF] + yu[wF], ++pF[257 + NF], ++fF[wF], LF = rF + dF, ++MF
                      } else RF[DF++] = FF[rF], ++pF[FF[rF]]
                    }
                  }
                  oF = ii(FF, bF, AF, RF, pF, fF, eF, DF, CF, rF - CF, oF)
                }
              return vu(iF, 0, KF + Wu(oF) + 8)
            }(AF = FF, null == (uF = cF).level ? 6 : uF.level, null == uF.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(AF.length)))) : 12 + uF.mem, iF, 0, !0)),
            oF = bF.length;
          return function(FF, cF) {
            var IF = cF.filename;
            if (FF[0] = 31, FF[1] = 139, FF[2] = 8, FF[8] = 2 > cF.level ? 4 : 9 == cF.level ? 2 : 0, FF[9] = 3, 0 != cF.mtime && ri(FF, 4, Math.floor(new Date(cF.mtime || Date.now()) / 1e3)), IF) {
              FF[3] = 8;
              for (var KF = 0; IF.length >= KF; ++KF) FF[KF + 10] = IF.charCodeAt(KF)
            }
          }(bF, cF), ri(bF, oF - 8, IF.d()), ri(bF, oF - 4, KF), bF
        }(function(FF) {
          var cF = FF.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(FF);
          for (var IF = new Pu(FF.length + (FF.length >>> 1)), KF = 0, sF = function(FF) {
              IF[KF++] = FF
            }, AF = 0; cF > AF; ++AF) {
            if (KF + 5 > IF.length) {
              var uF = new Pu(KF + 8 + (cF - AF << 1));
              uF.set(IF), IF = uF
            }
            var iF = FF.charCodeAt(AF);
            128 > iF ? sF(iF) : 2048 > iF ? (sF(192 | iF >>> 6), sF(128 | 63 & iF)) : iF > 55295 && 57344 > iF ? (sF(240 | (iF = 65536 + (1047552 & iF) | 1023 & FF.charCodeAt(++AF)) >>> 18), sF(128 | iF >>> 12 & 63), sF(128 | iF >>> 6 & 63), sF(128 | 63 & iF)) : (sF(224 | iF >>> 12), sF(128 | iF >>> 6 & 63), sF(128 | 63 & iF))
          }
          return vu(IF, 0, KF)
        }(ob(FF))), !0)
      }

      function Gb(FF) {
        return kb.apply(this, arguments)
      }

      function kb() {
        return kb = AF((function*(FF) {
          const cF = yield function(FF) {
            return Ls.apply(this, arguments)
          }(ob(FF), zi.DEBUG, {
            rethrow: !0
          });
          return Gi(new Uint8Array(yield cF.arrayBuffer()), !0)
        })), kb.apply(this, arguments)
      }
      let Qb, Yb;
      const zb = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let Bb = !1;

      function Jb(FF) {
        var cF;
        return bs(FF) && 0 === FF.length ? (Qb = null !== (cF = Qb) && void 0 !== cF ? cF : rb([]), Qb) : rb(FF)
      }

      function Sb(FF) {
        return Vb.apply(this, arguments)
      }

      function Vb() {
        return (Vb = AF((function*(FF) {
          var cF;
          return bs(FF) && 0 === FF.length ? Qb || (Yb = null !== (cF = Yb) && void 0 !== cF ? cF : Gb([]).then((FF => (Qb = FF, FF))).catch((FF => {
            throw Qb = void 0, Yb = void 0, FF
          })), Yb) : Gb(FF)
        }))).apply(this, arguments)
      }

      function tb(FF) {
        return zb && !Bb && function(FF) {
          return 2 === FF.type || 3 === FF.type && (0 === FF.data.source || 8 === FF.data.source)
        }(FF)
      }

      function Rb(FF) {
        return {
          event: FF,
          size: au(FF)
        }
      }

      function pb(FF, cF) {
        return KF(KF({}, FF), {}, {
          data: cF,
          cv: "2024-10"
        })
      }

      function fb(FF, cF) {
        return KF(KF({}, FF), {}, {
          cv: "2024-10",
          data: KF(KF({}, FF.data), cF)
        })
      }

      function Mb(FF) {
        try {
          if (2 === FF.type) return Rb(pb(FF, rb(FF.data)));
          if (3 === FF.type && 0 === FF.data.source) return Rb(fb(FF, {
            texts: Jb(FF.data.texts),
            attributes: Jb(FF.data.attributes),
            removes: Jb(FF.data.removes),
            adds: Jb(FF.data.adds)
          }));
          if (3 === FF.type && 8 === FF.data.source) return Rb(fb(FF, {
            adds: FF.data.adds ? rb(FF.data.adds) : void 0,
            removes: FF.data.removes ? rb(FF.data.removes) : void 0
          }))
        } catch (FF) {
          sb.warn("could not compress event - will use uncompressed event", FF)
        }
        return {
          event: FF,
          size: xu(FF)
        }
      }

      function eb() {
        return (eb = AF((function*(FF) {
          try {
            if (2 === FF.type) return Rb(pb(FF, yield Gb(FF.data)));
            if (3 === FF.type && 0 === FF.data.source) {
              const [cF, IF, KF, sF] = yield Promise.all([Sb(FF.data.texts), Sb(FF.data.attributes), Sb(FF.data.removes), Sb(FF.data.adds)]);
              return Rb(fb(FF, {
                texts: cF,
                attributes: IF,
                removes: KF,
                adds: sF
              }))
            }
            if (3 === FF.type && 8 === FF.data.source) {
              const [cF, IF] = yield Promise.all([FF.data.adds ? Gb(FF.data.adds) : void 0, FF.data.removes ? Gb(FF.data.removes) : void 0]);
              return Rb(fb(FF, {
                adds: cF,
                removes: IF
              }))
            }
          } catch (cF) {
            return (FF => {
              if (!FF || "object" != typeof FF) return !1;
              const cF = "name" in FF ? String(FF.name) : "";
              return (FF => !(!FF || "object" != typeof FF) && "NotReadableError" === ("name" in FF ? String(FF.name) : ""))(FF) || cF === ps
            })(cF) && (Bb = !0), sb.warn("could not compress event asynchronously - trying synchronous compression", cF), Mb(FF)
          }
          return {
            event: FF,
            size: xu(FF)
          }
        }))).apply(this, arguments)
      }

      function Db(FF, cF) {
        return 5 === FF.type && FF.data.tag === cF
      }

      function Lb(FF) {
        return Db(FF, "sessionIdle")
      }

      function Cb(FF) {
        return Db(FF, "$session_ending")
      }

      function xb(FF) {
        return Db(FF, "$session_starting")
      }
      var ab = class {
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
          return Di(this._instance.get_property(hA), this.sessionId)
        }
        get zt() {
          var FF;
          const cF = null === (FF = this.ne) || void 0 === FF ? void 0 : FF.sampleRate;
          return zs(cF) ? cF : null
        }
        get ie() {
          var FF, cF;
          return null !== (FF = null === (cF = this.re) || void 0 === cF ? void 0 : cF.getMinimumDuration(this.sessionId)) && void 0 !== FF ? FF : null
        }
        constructor(FF, cF) {
          this._instance = FF, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (FF, cF, IF) => {
            var KF, sF, AF, uF;
            if (!IF) return;
            if (FF === this.Xt && cF === this.je) return;
            const iF = !IF.noSessionId && (IF.activityTimeout || IF.sessionPastMaximumLength),
              bF = this.Xt,
              oF = this.je;
            var rF;
            if (iF && this.Vt("$session_ending", {
                currentSessionId: bF,
                currentWindowId: oF,
                nextSessionId: FF,
                nextWindowId: cF,
                changeReason: IF,
                lastActivityTimestamp: this.le,
                flushed_size: null === (rF = this.Be) || void 0 === rF ? void 0 : rF.currentTrackedSize(bF)
              }), null === (KF = this._instance.persistence) || void 0 === KF || KF.unregister("$debug_first_full_snapshot_timestamp"), null === (sF = ib()) || void 0 === sF || null === (AF = sF.resetMaxDepthState) || void 0 === AF || AF.call(sF), this.Vt("$session_id_change", {
                sessionId: FF,
                windowId: cF,
                changeReason: IF
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === FF && this.je === cF)) {
              const cF = this.Xt !== FF && !1 !== this.de;
              this.de = "unknown", this.He(cF)
            }
            iF && this.Vt("$session_starting", {
              previousSessionId: bF,
              previousWindowId: oF,
              nextSessionId: FF,
              nextWindowId: cF,
              changeReason: IF,
              lastActivityTimestamp: this.le
            }), null === (uF = this.re) || void 0 === uF || uF.makeSamplingDecisions(FF)
          }, this.Ue = !1, this.We = () => {
            var FF;
            return (null === (FF = this._instance.persistence) || void 0 === FF ? void 0 : FF.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var FF, cF;
            if (0 === this.Rt.data.length) return null;
            const IF = null === (FF = this.Rt.data[0]) || void 0 === FF ? void 0 : FF.timestamp,
              KF = null === (cF = this.Rt.data[this.Rt.data.length - 1]) || void 0 === cF ? void 0 : cF.timestamp;
            return zs(IF) && zs(KF) ? KF - IF : null
          }, this.Ge = () => {
            var FF, cF;
            const IF = this.ie;
            if (!zs(IF)) return !1;
            if (null === (FF = null === (cF = this._instance.config.session_recording) || void 0 === cF ? void 0 : cF.strictMinimumDuration) || void 0 === FF || !FF) {
              const FF = this.Qe;
              return zs(FF) && FF >= 0 && IF > FF
            }
            if (this.We()) return !1;
            const KF = this.Ve();
            return !!Qs(KF) || IF > KF || (null === (sF = this._instance.persistence) || void 0 === sF || sF.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var sF
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == cs ? void 0 : cs.visibilityState) && ("visible" === cs.visibilityState && (this.Je = !0), this.Vt("window " + cs.visibilityState, {}))
          }, this.Je = null == cF || cF;
          const {
            sessionId: IF,
            windowId: KF,
            sessionStartTimestamp: sF
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = IF, this.je = KF, this._sessionStartTimestamp = sF, this.et = new fu(this._instance), this.Y = new pu(this._instance), this.tt = new Mu(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || sb.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new Bi(this._instance)
        }
        setDocumentWasEverVisible(FF) {
          FF && (this.Je = !0)
        }
        get ln() {
          var FF, cF, IF, KF, sF, AF, uF, iF, bF;
          const oF = null === (FF = this.ne) || void 0 === FF ? void 0 : FF.masking,
            rF = {
              maskAllInputs: null === (cF = this._instance.config.session_recording) || void 0 === cF ? void 0 : cF.maskAllInputs,
              maskTextSelector: null === (IF = this._instance.config.session_recording) || void 0 === IF ? void 0 : IF.maskTextSelector,
              blockSelector: null === (KF = this._instance.config.session_recording) || void 0 === KF ? void 0 : KF.blockSelector,
              maskAllElementAttributes: null === (sF = this._instance.config.session_recording) || void 0 === sF ? void 0 : sF.maskAllElementAttributes
            },
            GF = null !== (AF = null == rF ? void 0 : rF.maskAllInputs) && void 0 !== AF ? AF : null == oF ? void 0 : oF.maskAllInputs,
            kF = null !== (uF = null == rF ? void 0 : rF.maskTextSelector) && void 0 !== uF ? uF : null == oF ? void 0 : oF.maskTextSelector,
            QF = null !== (iF = null == rF ? void 0 : rF.blockSelector) && void 0 !== iF ? iF : null == oF ? void 0 : oF.blockSelector,
            YF = null !== (bF = null == rF ? void 0 : rF.maskAllElementAttributes) && void 0 !== bF ? bF : null == oF ? void 0 : oF.maskAllElementAttributes;
          return Gs(GF) && Gs(kF) && Gs(QF) && Gs(YF) ? void 0 : {
            maskAllInputs: null == GF || GF,
            maskTextSelector: kF,
            blockSelector: QF,
            maskAllElementAttributes: YF
          }
        }
        un() {
          var FF;
          if (this.xe) return;
          const cF = null === (FF = this.ne) || void 0 === FF ? void 0 : FF.masking;
          if (Ys(cF)) return;
          const IF = this._instance.config.session_recording,
            KF = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((FF => {
              const KF = null == IF ? void 0 : IF[FF],
                sF = cF[FF];
              return !Gs(KF) && KF !== sF
            }));
          0 !== KF.length && (this.xe = !0, sb.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + KF.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == IF ? void 0 : IF.maskAllInputs,
              maskTextSelector: null == IF ? void 0 : IF.maskTextSelector,
              blockSelector: null == IF ? void 0 : IF.blockSelector,
              maskAllElementAttributes: null == IF ? void 0 : IF.maskAllElementAttributes
            },
            project: cF
          }))
        }
        get cn() {
          var FF;
          return Vs(null === (FF = this._instance.config.session_recording.canvasCapture) || void 0 === FF ? void 0 : FF.resolutionScale, .1, 1, Ps("canvas recording resolution scale"), 1)
        }
        get dn() {
          var FF, cF, IF, KF, sF, AF, uF;
          const iF = this._instance.config.session_recording.captureCanvas,
            bF = null === (FF = this.ne) || void 0 === FF ? void 0 : FF.canvasRecording,
            oF = null !== (cF = null !== (IF = null == iF ? void 0 : iF.recordCanvas) && void 0 !== IF ? IF : null == bF ? void 0 : bF.enabled) && void 0 !== cF && cF,
            rF = null !== (KF = null !== (sF = null == iF ? void 0 : iF.canvasFps) && void 0 !== sF ? sF : null == bF ? void 0 : bF.fps) && void 0 !== KF ? KF : 4;
          let GF = null !== (AF = null !== (uF = null == iF ? void 0 : iF.canvasQuality) && void 0 !== uF ? uF : null == bF ? void 0 : bF.quality) && void 0 !== AF ? AF : .4;
          if ("string" == typeof GF) {
            const FF = parseFloat(GF);
            GF = isNaN(FF) ? .4 : FF
          }
          return {
            enabled: oF,
            fps: Vs(rF, 0, 12, Ps("canvas recording fps"), 4),
            quality: Vs(GF, 0, 1, Ps("canvas recording quality"), .4)
          }
        }
        get hn() {
          var FF;
          const cF = !!(null === (FF = this.ne) || void 0 === FF ? void 0 : FF.consoleLogRecordingEnabled),
            IF = this._instance.config.enable_recording_console_log;
          return null != IF ? IF : cF
        }
        get fG() {
          var FF, cF, IF;
          const KF = null === (FF = this.ne) || void 0 === FF ? void 0 : FF.networkPayloadCapture,
            sF = {
              recordHeaders: null === (cF = this._instance.config.session_recording) || void 0 === cF ? void 0 : cF.recordHeaders,
              recordBody: null === (IF = this._instance.config.session_recording) || void 0 === IF ? void 0 : IF.recordBody
            },
            AF = (null == sF ? void 0 : sF.recordHeaders) || (null == KF ? void 0 : KF.recordHeaders),
            uF = (null == sF ? void 0 : sF.recordBody) || (null == KF ? void 0 : KF.recordBody),
            iF = Kb(this._instance.config.capture_performance),
            bF = Kb(null == KF ? void 0 : KF.capturePerformance),
            oF = !!(Bs(iF) ? iF : bF);
          return AF || uF || oF ? {
            recordHeaders: AF,
            recordBody: uF,
            recordPerformance: oF
          } : void 0
        }
        vn() {
          var FF, cF;
          const IF = [],
            sF = null === (FF = ss.__PosthogExtensions__) || void 0 === FF || null === (FF = FF.rrwebPlugins) || void 0 === FF ? void 0 : FF.getRecordConsolePlugin;
          sF && this.hn && IF.push(sF());
          const AF = null === (cF = ss.__PosthogExtensions__) || void 0 === cF || null === (cF = cF.rrwebPlugins) || void 0 === cF ? void 0 : cF.getRecordNetworkPlugin;
          if (this.fG && os(AF))
            if (!Xs.includes(Is.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const FF = os(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              IF.push(AF(KF(KF({}, ((FF, cF, IF) => {
                const sF = {
                    payloadSizeLimitBytes: cA.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...cA.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...cF.payloadHostDenyList || [], ...cA.payloadHostDenyList]
                  },
                  AF = !1 !== FF.session_recording.recordHeaders && cF.recordHeaders,
                  uF = !1 !== FF.session_recording.recordBody && cF.recordBody,
                  iF = !1 !== FF.capture_performance && cF.recordPerformance,
                  bF = (FF => {
                    const cF = FA(FF);
                    return FF => ((null == FF ? void 0 : FF.requestBody) && (FF.requestBody = iA(FF.requestBody, FF.requestHeaders, cF, "Request")), (null == FF ? void 0 : FF.responseBody) && (FF.responseBody = iA(FF.responseBody, FF.responseHeaders, cF, "Response")), FF)
                  })(sF),
                  oF = cF => {
                    return bF(((FF, cF, IF) => {
                      var KF;
                      if (null == IF ? void 0 : IF(FF.name)) return;
                      const sF = ys(FF.name);
                      let AF = 0 === cF.indexOf("http") ? null === (KF = ys(cF)) || void 0 === KF ? void 0 : KF.pathname : cF;
                      "/" === AF && (AF = "");
                      const uF = null == sF ? void 0 : sF.pathname.replace(AF || "", "");
                      return sF && uF && uA.some((FF => 0 === uF.indexOf(FF))) ? void 0 : FF
                    })((AA((KF = cF).requestHeaders), AA(KF.responseHeaders), KF), FF.api_host, IF));
                    var KF
                  },
                  rF = os(FF.session_recording.maskNetworkRequestFn);
                return rF && os(FF.session_recording.maskCapturedNetworkRequestFn) ? qs.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : rF && (FF.session_recording.maskCapturedNetworkRequestFn = cF => {
                  const IF = FF.session_recording.maskNetworkRequestFn({
                    url: cF.name
                  });
                  return !IF && cF.isInitial ? IF : KF(KF({}, cF), {}, {
                    name: null == IF ? void 0 : IF.url
                  })
                }), sF.maskRequestFn = os(FF.session_recording.maskCapturedNetworkRequestFn) ? cF => {
                  var IF, KF;
                  const sF = oF(cF);
                  if (!sF) return;
                  const AF = sF.isInitial ? {
                      name: "",
                      entryType: sF.entryType,
                      startTime: sF.startTime,
                      duration: sF.duration,
                      endTime: sF.endTime,
                      timeOrigin: sF.timeOrigin,
                      timestamp: sF.timestamp,
                      isInitial: !0
                    } : void 0,
                    uF = null === (IF = (KF = FF.session_recording).maskCapturedNetworkRequestFn) || void 0 === IF ? void 0 : IF.call(KF, sF);
                  return Ys(uF) && AF ? (oA.add(AF), AF) : null != uF ? uF : void 0
                } : FF => function(FF) {
                  if (!Gs(FF)) return FF.requestBody = bA(FF.requestBody, "Request"), FF.responseBody = bA(FF.responseBody, "Response"), FF
                }(oF(FF)), KF(KF(KF({}, cA), sF), {}, {
                  recordHeaders: AF,
                  recordBody: uF,
                  recordPerformance: iF,
                  recordInitialRequests: iF,
                  streamNetworkBody: !0 === FF.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.fG, FF)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else sb.info("NetworkCapture not started because we are on localhost.");
          return IF
        }
        pn(FF) {
          return this._instance.config.disable_capture_url_hashes ? Rs(FF) : FF
        }
        mn(FF) {
          const cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? Rs(FF) : this.pn(FF),
            IF = this._instance.config.mask_personal_data_properties ? [...xi, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(FF, cF) {
            if (!FF || !cF || !cF.length) return FF;
            const IF = FF.split("#"),
              KF = IF[1],
              sF = (IF[0] || "").split("?"),
              AF = sF[1],
              uF = sF[0],
              iF = (AF || "").split("&"),
              bF = [];
            for (let rF = 0; iF.length > rF; rF++) {
              const FF = iF[rF].split("=");
              bs(FF) && (cF.includes(FF[0]) ? bF.push(FF[0] + "=<masked>") : bF.push(iF[rF]))
            }
            let oF = uF;
            return null != AF && (oF += "?" + bF.join("&")), null != KF && (oF += "#" + KF), oF
          }(cF, IF))
        }
        gn(FF) {
          const cF = this._instance.config.session_recording;
          if (cF.maskCapturedNetworkRequestFn) {
            var IF;
            const KF = cF.maskCapturedNetworkRequestFn({
              name: FF
            });
            return null !== (IF = null == KF ? void 0 : KF.name) && void 0 !== IF ? IF : null == KF ? void 0 : KF.url
          }
          if (cF.maskNetworkRequestFn) {
            const IF = cF.maskNetworkRequestFn({
              url: FF
            });
            return null == IF ? void 0 : IF.url
          }
          return FF
        }
        yn(FF) {
          try {
            return FF.rrwebMethod(), !0
          } catch (cF) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: FF.enqueuedAt || Date.now(),
              attempt: FF.attempt + 1,
              rrwebMethod: FF.rrwebMethod
            }) : sb.warn("could not emit queued rrweb event.", cF, FF), !1
          }
        }
        Vt(FF, cF) {
          return this.yn(ub((() => bb().addCustomEvent(FF, cF))))
        }
        bn() {
          var FF;
          return this.ae && !0 === (null === (FF = this._instance.config.session_recording) || void 0 === FF ? void 0 : FF.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(FF) {
          if (!this.bn()) return !1;
          try {
            const cF = bb();
            return !!cF && (cF.addCustomEvent("$json_ld", FF), this.bn())
          } catch (FF) {
            return !1
          }
        }
        kn() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var cF;
            return null === (cF = this._n) || void 0 === cF ? void 0 : cF.scan(FF)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !vK) return;
            const FF = new URL(vK.location.href),
              cF = this.mn(FF.origin + FF.pathname + FF.search);
            this.xn !== cF && (this.xn = cF, this.Vt("$url_changed", {
              href: cF
            }))
          } catch (FF) {}
        }
        Cn() {
          if (this.ce.length) {
            const FF = [...this.ce];
            this.ce = [], FF.forEach((FF => {
              Date.now() - FF.enqueuedAt > 2e3 || this.yn(FF)
            }))
          }
        }
        jt() {
          return this.yn(ub((() => bb().takeFullSnapshot())))
        }
        get In() {
          var FF, cF, IF;
          if ((null === (FF = this.re) || void 0 === FF ? void 0 : FF.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var KF;
            const FF = null === (KF = this._instance.config.session_recording) || void 0 === KF ? void 0 : KF.trigger_pending_buffer_interval_millis;
            return zs(FF) && Number.isFinite(FF) && FF >= 1e3 && 36e5 >= FF ? FF : 6e4
          }
          return null !== (cF = null === (IF = this._instance.config.session_recording) || void 0 === IF ? void 0 : IF.full_snapshot_interval_millis) && void 0 !== cF ? cF : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const FF = this.In;
          FF && (this.Tn = setInterval((() => {
            this.jt()
          }), FF))
        }
        Bt(FF) {
          "event" === FF && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var FF;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (FF = this._n) || void 0 === FF || FF.scan(), clearInterval(this.Tn), sb.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var FF;
          this.Y.urlBlocked && (null === (FF = this._n) || void 0 === FF || FF.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), sb.info("recording resumed"))
        }
        $n(FF, cF) {
          var IF;
          if ("event" === FF && this.Rn(), !this.ue && (null === (IF = this.re) || void 0 === IF ? void 0 : IF.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var KF, sF;
              const IF = "url" === FF ? mA : nA;
              null === (KF = this._instance.persistence) || void 0 === KF || KF.register({
                [IF]: this.sessionId
              }), null === (sF = this.re) || void 0 === sF || sF.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(FF + "_trigger_matched", {
                ["url" === FF ? "matchedUrl" : "matchedEvent"]: cF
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
          const FF = this._instance.get_property("$session_recording_remote_config");
          if (!FF) return;
          let cF;
          try {
            cF = rs(FF) ? FF : JSON.parse(FF)
          } catch (FF) {
            return void sb.warn("persisted remote config for session recording is invalid and will be ignored", FF)
          }
          if (!this.isStarted && !this.Ue) {
            var IF;
            const KF = null !== (IF = cF.cache_timestamp) && void 0 !== IF ? IF : Date.now();
            if (Date.now() - KF > 36e5) return void sb.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: KF,
              persistedConfig: FF
            })
          }
          return cF
        }
        On(FF, cF, IF) {
          this._instance.get_property(FF) && (cF(), IF())
        }
        start(FF) {
          var cF, IF;
          const KF = this.ne;
          if (!KF) return void sb.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const FF = !1 !== this.de && !this.we;
            this.Ke(FF ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = FF, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: sF,
            windowId: AF,
            sessionStartTimestamp: uF
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = sF, this.je = AF, this._sessionStartTimestamp = uF, this.Ln(), null === (cF = this._instance.persistence) || void 0 === cF || cF.unregister("$debug_first_full_snapshot_timestamp"), (null == KF ? void 0 : KF.endpoint) && (this.oe = null == KF ? void 0 : KF.endpoint), this.re = 2 === (null == KF ? void 0 : KF.version) && (null == KF ? void 0 : KF.triggerGroups) && KF.triggerGroups.length > 0 ? new Ci(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new Li(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(KF), null === (IF = this.Wt) || void 0 === IF || IF.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((FF, cF) => this.$n(FF, cF))), this.On(lA, (() => {
            this.overrideSampling()
          }), (() => {
            var FF;
            return null === (FF = this._instance.persistence) || void 0 === FF ? void 0 : FF.unregister(lA)
          })), this.On(HA, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var FF;
            return null === (FF = this._instance.persistence) || void 0 === FF ? void 0 : FF.unregister(HA)
          })), this.On(UA, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var FF;
            return null === (FF = this._instance.persistence) || void 0 === FF ? void 0 : FF.unregister(UA)
          })), this.On(OA, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var FF;
            return null === (FF = this._instance.persistence) || void 0 === FF ? void 0 : FF.unregister(OA)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (ds(vK, "beforeunload", this.Ze), ds(vK, "pagehide", this.en), ds(vK, "offline", this.nn), ds(vK, "online", this.rn), ds(cs, "visibilitychange", this.sn), !this.De && os(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && os(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((FF, cF, IF) => {
              var KF;
              null === (KF = this.Ne) || void 0 === KF || KF.call(this), this.Ne = void 0, this.qe(FF, cF, IF)
            }))
          })) : os(this.Yt.on) || sb.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), Ys(this.Le) && (this.Le = this._instance.on("eventCaptured", (FF => {
            try {
              if ("$pageview" === FF.event) {
                const cF = (null == FF ? void 0 : FF.properties.$current_url) ? this.mn(FF.properties.$current_url) : "";
                if (!cF) return;
                this.Vt("$pageview", {
                  href: cF
                })
              }
            } catch (FF) {
              sb.error("Could not add $pageview to rrweb session", FF)
            }
          }))), "active" === this.status && this.qt(FF || "recording_initialized"))
        }
        Fn() {
          var FF, cF, IF, KF, sF, AF;
          null == vK || vK.removeEventListener("beforeunload", this.Ze), null == vK || vK.removeEventListener("pagehide", this.en), null == vK || vK.removeEventListener("offline", this.nn), null == vK || vK.removeEventListener("online", this.rn), null == cs || cs.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (FF = this.Le) || void 0 === FF || FF.call(this), this.Le = void 0, null === (cF = this.Wt) || void 0 === cF || cF.call(this), this.Wt = void 0, null === (IF = this.De) || void 0 === IF || IF.call(this), this.De = void 0, null === (KF = this.Fe) || void 0 === KF || KF.call(this), this.Fe = void 0, null === (sF = this.Ne) || void 0 === sF || sF.call(this), this.Ne = void 0, null === (AF = this.re) || void 0 === AF || AF.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var FF, cF;
          null === (FF = this.Bn) || void 0 === FF || FF.stop(), this.ce = [], null === (cF = this._n) || void 0 === cF || cF.stop(), this._n = void 0, this.ae = !1;
          try {
            var IF;
            null === (IF = this.se) || void 0 === IF || IF.call(this)
          } catch (FF) {
            sb.warn("could not stop rrweb", FF)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const FF = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            FF === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), sb.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), sb.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), sb.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(FF) {
          this.Ue = !0, this.le = Date.now();
          try {
            var cF, IF;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (cF = ib()) || void 0 === cF || null === (IF = cF.resetSnapshotCostState) || void 0 === IF || IF.call(cF), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(FF ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(FF) {
          let {
            preserveLogDedup: cF = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !Gs(FF), this.Hn = FF, Gs(FF)) return void(cF || (this.Vn = void 0));
          if (this.Ue) return;
          const IF = `${this.sessionId}:${FF}`;
          IF !== this.Vn && (this.Vn = IF, sb.info(`holding buffer: ${FF}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: FF = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, FF && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), sb.info("discarded")
        }
        Qn(FF, cF, IF, KF, sF) {
          if (-1 === IF) return this.me += 1, void sb.warn("could not stringify event - dropping it to keep the rest of the recording");
          const AF = {
            $snapshot_bytes: IF,
            $snapshot_data: cF,
            $session_id: KF,
            $window_id: sF
          };
          "disabled" !== this.status ? (this.Zn(FF, KF), this.Jn(AF)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (FF) {
            this.Se || (this.Se = !0, sb.error("could not track full snapshot cost", FF))
          }
        }
        Xn() {
          var FF, cF;
          const IF = null === (FF = ib()) || void 0 === FF || null === (cF = FF.getLastSnapshotCost) || void 0 === cF ? void 0 : cF.call(FF);
          IF && IF !== this.Wn && (this.Wn = IF, 500 > IF.durationMs || sb.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(IF.durationMs),
            stylesheetMs: Math.round(IF.stylesheetMs),
            nodeCount: IF.nodeCount,
            cssRuleCount: IF.cssRuleCount,
            nonDeferrableCssRuleCount: IF.nonDeferrableCssRuleCount,
            deferredStylesheetCount: IF.deferredStylesheetCount
          }))
        }
        Zn(FF, cF) {
          2 !== FF.type ? 3 === FF.type && (Gs(this.Te) || this.Te === cF || this.Re === cF || (this.Re = cF, sb.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: cF
          }), this.jt())) : this.Te = cF
        }
        Yn(FF) {
          FF.counted && FF.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), FF.counted = !1, this.Ae = this.Ae.filter((cF => cF !== FF))
        }
        ti(FF, cF, IF) {
          FF.processed || FF.generation !== this.Oe || (FF.processed = !0, this.Qn(FF.event, cF, IF, FF.targetSessionId, FF.targetWindowId))
        }
        ei(FF) {
          try {
            let cF, IF = FF.event;
            if (FF.compressionEnabled) try {
              ({
                event: IF,
                size: cF
              } = Mb(FF.event))
            } catch (FF) {
              sb.warn("could not process queued compression event - will use uncompressed event", FF)
            }
            Gs(cF) && (cF = xu(FF.event));
            try {
              this.ti(FF, IF, cF)
            } catch (FF) {
              sb.warn("could not capture queued compression event", FF)
            }
          } finally {
            this.Yn(FF)
          }
        }
        Xe() {
          [...this.Ae].forEach((FF => {
            try {
              this.ei(FF)
            } catch (FF) {
              sb.warn("could not drain queued compression event", FF)
            }
          }))
        }
        ni(FF, cF, IF, KF) {
          var sF = this;
          const uF = {
            event: FF,
            compressionEnabled: cF,
            targetSessionId: IF,
            targetWindowId: KF,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(uF), this.$e += 1;
          const iF = (bF = AF((function*() {
            try {
              if (uF.processed) return;
              let IF, KF;
              try {
                const sF = cF ? tb(FF) ? yield function(FF) {
                  return eb.apply(this, arguments)
                }(FF): Mb(FF): {
                  event: FF,
                  size: xu(FF)
                };
                IF = sF.event, KF = sF.size
              } catch (cF) {
                sb.warn("could not process queued compression event - will use uncompressed event", cF), IF = FF, KF = xu(FF)
              }
              sF.ti(uF, IF, KF)
            } finally {
              sF.Yn(uF)
            }
          })), function() {
            return bF.apply(this, arguments)
          });
          var bF;
          this.jn = this.jn ? this.jn.catch((() => {})).then(iF) : iF()
        }
        onRRwebEmit(FF) {
          var cF, IF, KF, sF, AF, uF, iF, bF, oF, rF, GF, kF;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !FF || !rs(FF)) return;
          if (4 === FF.type) {
            const cF = this.mn(FF.data.href);
            if (this.xn = cF, !cF) return;
            FF.data.href = cF
          } else this.Sn();
          if (null === (cF = this.re) || void 0 === cF || cF.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((FF, cF) => this.$n(FF, cF))), this.Y.urlBlocked && (5 !== (rF = FF).type || "recording paused" !== rF.data.tag)) return;
          2 === FF.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (GF = this.Bn) || void 0 === GF || GF.reset(), null === (kF = this._instance.persistence) || void 0 === kF || kF.register_once({
            $debug_first_full_snapshot_timestamp: FF.timestamp
          }, void 0));
          const QF = 2 === FF.type && (null === (IF = this.re) || void 0 === IF ? void 0 : IF.hasPendingTriggers(this.sessionId));
          QF && this.ii();
          const YF = this.Bn ? this.Bn.throttleMutations(FF) : FF;
          if (!YF) return void(!0 === this.de && this.he++);
          const zF = function(FF) {
              const cF = FF;
              if (cF && rs(cF) && 6 === cF.type && rs(cF.data) && "rrweb/console@1" === cF.data.plugin) {
                cF.data.payload.payload.length > 10 && (cF.data.payload.payload = cF.data.payload.payload.slice(0, 10), cF.data.payload.payload.push("...[truncated]"));
                const IF = [];
                for (let FF = 0; cF.data.payload.payload.length > FF; FF++) IF.push(cF.data.payload.payload[FF] && cF.data.payload.payload[FF].length > 2e3 ? cF.data.payload.payload[FF].slice(0, 2e3) + "...[truncated]" : cF.data.payload.payload[FF]);
                return cF.data.payload.payload = IF, FF
              }
              return FF
            }(YF),
            BF = function(FF) {
              return Cb(FF) ? FF.data.payload : null
            }(zF),
            JF = function(FF) {
              return xb(FF) ? FF.data.payload : null
            }(zF),
            SF = function(FF) {
              return Lb(FF) ? FF.data.payload : null
            }(zF);
          BF || JF ? (null == BF ? void 0 : BF.lastActivityTimestamp) && (zF.timestamp = BF.lastActivityTimestamp) : (null == SF ? void 0 : SF.sessionId) || this.ri(zF);
          const VF = null !== (KF = null !== (sF = null !== (AF = null == BF ? void 0 : BF.currentSessionId) && void 0 !== AF ? AF : null == JF ? void 0 : JF.nextSessionId) && void 0 !== sF ? sF : null == SF ? void 0 : SF.sessionId) && void 0 !== KF ? KF : this.Xt,
            tF = null !== (uF = null !== (iF = null !== (bF = null == BF ? void 0 : BF.currentWindowId) && void 0 !== bF ? bF : null == JF ? void 0 : JF.nextWindowId) && void 0 !== iF ? iF : null == SF ? void 0 : SF.windowId) && void 0 !== uF ? uF : this.je;
          if (!0 === this.de && ! function(FF) {
              return Lb(FF) || Cb(FF) || xb(FF)
            }(zF)) return void(function(FF) {
            return 2 === FF.type || 4 === FF.type || 3 === FF.type && 9 !== FF.data.source
          }(zF) && this.he++);
          2 === zF.type && (this.he = 0), SF && (zF.timestamp = SF.lastActivityTimestamp + SF.threshold);
          const RF = this.ae;
          this.ae = !0, QF ? this.kn(!0) : RF || this.kn();
          const pF = null === (oF = this._instance.config.session_recording.compress_events) || void 0 === oF || oF;
          if (5 === zF.type && "$json_ld" === zF.data.tag) {
            let cF;
            try {
              cF = vK ? this.mn(vK.location.href) : void 0
            } catch (FF) {}
            zF.data.href = cF
          }
          if (this.$e > 0 || pF && tb(zF)) return void this.ni(zF, pF, VF, tF);
          const {
            event: fF,
            size: MF
          } = pF ? Mb(zF) : {
            event: zF,
            size: xu(zF)
          };
          this.Qn(zF, fF, MF, VF, tF)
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
          }) : Au
        }
        log(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var IF;
          null === (IF = this._instance.sessionRecording) || void 0 === IF || IF.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: cF,
                trace: [],
                payload: [JSON.stringify(FF)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var FF;
          null === (FF = this._instance.persistence) || void 0 === FF || FF.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(FF) {
          this.$n(FF), this.Rn()
        }
        oi() {
          try {
            var FF;
            const cF = null == vK || null === (FF = vK.location) || void 0 === FF ? void 0 : FF.href;
            if (!cF) return;
            const IF = this.mn(cF);
            if (!IF) return;
            return new URL(IF).hostname || void 0
          } catch (FF) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((FF => 5 === (null == FF ? void 0 : FF.type) && !Cb(FF) && !xb(FF)))
        }
        li() {
          var FF, cF;
          return null !== (FF = null === (cF = this.re) || void 0 === cF ? void 0 : cF.getPendingTriggerConditions(this.sessionId)) && void 0 !== FF ? FF : []
        }
        ui(FF) {
          if ("buffering" !== FF) return Gs(this.ci) || this._instance.register_for_session({
            [WA]: []
          }), void(this.ci = void 0);
          const cF = this.li();
          if (0 === cF.length) return Gs(this.ci) || this._instance.register_for_session({
            [WA]: []
          }), void(this.ci = void 0);
          const IF = cF.join(", "),
            KF = `${this.sessionId}:${IF}`;
          KF !== this.ci && (this.ci = KF, this._instance.register_for_session({
            [WA]: cF
          }), sb.info(`buffering: ${IF}`))
        }
        di() {
          var FF;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (FF = this._instance.persistence) || void 0 === FF ? void 0 : FF.hi) && Yi.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, Yi.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const FF = Yi.Dt(this.an);
          Yi.Pt(this.an), rs(FF) && bs(FF.data) && 0 !== FF.data.length && bs(FF.sizes) && FF.sizes.length === FF.data.length && zs(FF.size) && FF.sessionId === this.Xt && FF.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = FF))
        }
        Ye() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var cF;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (FF && this.fi(), this.Rt);
          const IF = this.Rt;
          null === (cF = this.re) || void 0 === cF || cF.ensureSamplingDecision(this.sessionId);
          const sF = this.Ge(),
            AF = this.status;
          if (this.ui(AF), "buffering" === AF || "paused" === AF || "disabled" === AF || sF) return !FF || "active" !== AF && "sampled" !== AF || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== IF) return this.Rt;
          if (IF.data.length > 0) {
            var uF;
            const FF = this.oi();
            qu(IF).forEach((cF => {
              try {
                var IF;
                null === (IF = this.Be) || void 0 === IF || IF.trackSize(cF.sessionId, cF.size), this.mi(KF(KF(KF(KF({
                  $snapshot_bytes: cF.size,
                  $snapshot_data: cF.data,
                  $session_id: cF.sessionId,
                  $window_id: cF.windowId,
                  $lib: zi.LIB_NAME,
                  $lib_version: zi.LIB_VERSION,
                  $snapshot_host: FF
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (FF) {
                sb.warn("could not capture snapshot chunk - skipping it", FF)
              }
            })), Gs(this.pi) || (Yi.Pt(this.an), this.pi = void 0), null === (uF = this.re) || void 0 === uF || uF.onFlushComplete()
          }
          return this.tn()
        }
        Jn(FF) {
          var cF;
          const IF = 2 + ((null === (cF = this.Rt) || void 0 === cF ? void 0 : cF.data.length) || 0),
            KF = FF.$session_id,
            sF = this.Rt.sessionId !== KF;
          if (sF || !0 !== this.de && !this.ge && this.Rt.size + FF.$snapshot_bytes + IF > 943718.4) {
            const cF = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== cF) return;
            sF && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = KF, this.Rt.windowId = FF.$window_id
          }
          this.ge && (this.be || this.Rt.size + FF.$snapshot_bytes + IF > 943718.4) ? this.be = !0 : (this.Rt.size += FF.$snapshot_bytes, this.Rt.data.push(FF.$snapshot_data), this.Rt.sizes.push(FF.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(FF) {
          this._instance.capture("$snapshot", FF, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var FF, cF;
          const IF = null === (FF = this.Rt) || void 0 === FF ? void 0 : FF.data[(null === (cF = this.Rt) || void 0 === cF ? void 0 : cF.data.length) - 1];
          return IF ? IF.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let FF = -1;
          for (let cF = this.Rt.data.length - 1; cF >= 0; cF--)
            if (4 === this.Rt.data[cF].type) {
              FF = cF;
              break
            } return 0 > FF ? this.tn() : (this.Rt.data = this.Rt.data.slice(FF), this.Rt.sizes = this.Rt.sizes.slice(FF), this.Rt.size = this.Rt.sizes.reduce(((FF, cF) => FF + cF), 0), this.Rt)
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
        qt(FF, cF) {
          this._instance.register_for_session({
            [su]: FF
          }), sb.info(FF.replace("_", " "), cF), "session_id_changed" !== FF && this.Vt("$recording_started", KF({
            reason: FF
          }, cF))
        }
        gi(FF) {
          var cF;
          return 3 === FF.type && -1 !== Ab.indexOf(null === (cF = FF.data) || void 0 === cF ? void 0 : cF.source)
        }
        ri(FF) {
          const cF = this.gi(FF);
          cF || !0 === this.de || FF.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: FF.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: IF,
            sessionId: KF
          } = this.Yt.checkAndGetSessionAndWindowId(!cF, FF.timestamp);
          let sF = !1;
          if (cF && (this.le = FF.timestamp, this.de)) {
            const cF = "unknown" === this.de;
            this.de = !1, cF || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: FF.type
            }), sF = !0)
          }
          const AF = this.Xt !== KF,
            uF = this.je !== IF;
          if (this.je = IF, this.Xt = KF, AF || uF) {
            const FF = AF && !1 !== this.de;
            FF && (this.de = "unknown"), this.He(FF)
          } else if (cF && this.Rn(), sF) {
            var iF;
            const FF = ["sampled", "active"].includes(this.status) || (null === (iF = this.re) || void 0 === iF ? void 0 : iF.hasPendingTriggers(this.sessionId));
            this.he > 0 && FF && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var FF;
          null === (FF = this.re) || void 0 === FF || FF.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var FF;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (FF = this.Be) || void 0 === FF ? void 0 : FF.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [Iu]: this.yi,
            [Ku]: this._e
          }
        }
        get yi() {
          var FF, cF, IF;
          return !!this.se && (null === (FF = null === (cF = bb()) || void 0 === cF || null === (IF = cF.isRecording) || void 0 === IF ? void 0 : IF.call(cF)) || void 0 === FF || FF)
        }
        Dn() {
          var FF;
          if (this.se) return;
          this._e = !0;
          const cF = {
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
            IF = this._instance.config.session_recording;
          for (const [rF, GF] of Object.entries(IF || {}))
            if (rF in cF)
              if ("maskInputOptions" === rF) cF.maskInputOptions = KF({
                password: !0
              }, GF);
              else if ("sampling" === rF) {
            const FF = null != GF ? GF : {},
              IF = {};
            Gs(FF.mousemove) || (IF.mousemove = FF.mousemove), Gs(FF.mouseInteraction) || (IF.mouseInteraction = FF.mouseInteraction), cF.sampling = IF
          } else cF[rF] = GF;
          var sF, AF, uF, iF;
          !0 === (null == IF ? void 0 : IF.captureJsonLd) && !0 !== cF.slimDOMOptions && "all" !== cF.slimDOMOptions && (cF.slimDOMOptions = KF(KF({}, cF.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (cF.recordCanvas = !0, cF.sampling = KF(KF({}, cF.sampling), {}, {
            canvas: this.dn.fps
          }), cF.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, cF.canvasResolutionScale = this.cn, cF.canvasMasking = {
            configured: () => {
              var FF;
              return os(null === (FF = this._instance.config.session_recording) || void 0 === FF || null === (FF = FF.canvasCapture) || void 0 === FF ? void 0 : FF.maskRegionsFn)
            },
            regionsFn: FF => {
              var cF;
              const IF = null === (cF = this._instance.config.session_recording) || void 0 === cF || null === (cF = cF.canvasCapture) || void 0 === cF ? void 0 : cF.maskRegionsFn;
              if (os(IF)) try {
                var KF;
                return null !== (KF = IF(FF)) && void 0 !== KF ? KF : null
              } catch (FF) {
                return this.Ie || (this.Ie = !0, sb.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", FF)), null
              }
            }
          }), this.ln && (cF.maskAllInputs = null === (sF = this.ln.maskAllInputs) || void 0 === sF || sF, cF.maskTextSelector = null !== (AF = this.ln.maskTextSelector) && void 0 !== AF ? AF : void 0, cF.blockSelector = null !== (uF = this.ln.blockSelector) && void 0 !== uF ? uF : void 0, cF.maskAllElementAttributes = null !== (iF = this.ln.maskAllElementAttributes) && void 0 !== iF && iF), cF.maskAllElementAttributes && cF.maskAttributeFn && (cF.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, sb.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const bF = bb();
          if (!bF) return void sb.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (FF = this.Bn) && void 0 !== FF ? FF : new ki(bF, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (FF, cF) => {
              const IF = `Too many mutations on node '${FF}'. Rate limiting. This could be due to SVG animations or something similar`;
              sb.info(IF, {
                node: cF
              }), this.log("[SessionRecording] " + IF, "warn")
            },
            onDroppedAttributeMutations: FF => this.fe += FF,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: FF => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += FF
            },
            requestFullSnapshot: () => this.jt()
          });
          const oF = this.vn();
          if (this.se = bF(KF(KF({
              emit: FF => {
                this.onRRwebEmit(FF)
              },
              plugins: oF,
              errorHandler: (FF, cF) => "rrweb" === cF && (this.Me || (this.Me = !0, sb.error("rrweb internal error - recording will continue but may be incomplete", FF)), !0)
            }, cF), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void sb.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == IF ? void 0 : IF.captureJsonLd) && cs && (null == vK ? void 0 : vK.MutationObserver) && !this._n && (this._n = function(FF, cF, IF) {
            const KF = new WeakMap,
              sF = IF.getCaptureState || (() => !0);
            let AF = ai;
            const uF = function(FF, cF) {
                const IF = cF.attributeFilter;
                return cF.maskAllElementAttributes || cF.maskAttributeFn || (null == IF ? void 0 : IF.length) && !IF.includes("id") ? Ti : IF => {
                  const KF = FF.getElementById(IF);
                  return !!KF && "SCRIPT" !== KF.nodeName && (!cF.isRecordedElement || cF.isRecordedElement(KF)) && !cb(KF, cF.blockClass, cF.blockSelector)
                }
              }(FF, IF),
              iF = cF => {
                try {
                  const iF = sF();
                  if (!AF || !1 === iF || !cF.isConnected || cF.ownerDocument !== FF || function(FF, cF) {
                      return cb(FF, cF.blockClass, cF.blockSelector) || cb(FF, cF.maskTextClass, cF.maskTextSelector)
                    }(cF, IF)) return;
                  const bF = function(FF) {
                    let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ti,
                      IF = arguments.length > 2 ? arguments[2] : void 0;
                    if (!FF || FF.length > ai) return null;
                    try {
                      const KF = JSON.parse(FF),
                        sF = {
                          maskUrl: IF,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        AF = bs(KF) ? KF.map((FF => Wi(FF, cF, sF))) : Wi(KF, cF, sF);
                      if (sF.exceeded || Qs(AF) || bs(AF) && (!AF.length || AF.some(Qs))) return null;
                      const uF = JSON.stringify(AF);
                      return uF.length > 2e4 ? null : [AF, uF]
                    } catch (FF) {
                      return null
                    }
                  }(cF.text, uF, IF.maskUrl);
                  if (!bF) return void KF.delete(cF);
                  const [oF, rF] = bF;
                  if (Qs(iF)) return void KF.set(cF, rF);
                  if (KF.get(cF) !== rF) {
                    if (rF.length > AF) return void(AF = 0);
                    IF.emit(oF) && (KF.set(cF, rF), AF -= rF.length)
                  }
                } catch (FF) {
                  return
                }
              };
            try {
              const IF = new cF((FF => {
                try {
                  if (!AF || !1 === sF()) return;
                  const cF = FF => {
                    for (const cF of Ib(FF)) iF(cF)
                  };
                  for (const IF of FF)
                    if ("childList" === IF.type) vi(IF.target) && iF(IF.target), IF.addedNodes.forEach(cF);
                    else if ("characterData" === IF.type) {
                    const FF = IF.target.parentNode;
                    FF && vi(FF) && iF(FF)
                  } else "attributes" === IF.type && vi(IF.target) && iF(IF.target)
                } catch (FF) {
                  return
                }
              }));
              return IF.observe(FF, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let cF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  AF && !1 !== sF() && Ib(FF.documentElement).forEach((FF => {
                    cF && KF.delete(FF), iF(FF)
                  }))
                },
                stop: () => IF.disconnect()
              }
            } catch (FF) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(cs, vK.MutationObserver, {
            maskUrl: FF => this.mn(FF),
            attributeFilter: cF.attributeFilter,
            blockClass: cF.blockClass,
            blockSelector: cF.blockSelector,
            isRecordedElement: FF => bF.mirror.getId(FF) > 0,
            maskAllElementAttributes: cF.maskAllElementAttributes,
            maskAttributeFn: cF.maskAttributeFn,
            maskTextClass: cF.maskTextClass,
            maskTextSelector: cF.maskTextSelector,
            getCaptureState: () => {
              var FF;
              return !0 !== (null === (FF = this._instance.config.session_recording) || void 0 === FF ? void 0 : FF.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: FF => this.wn(FF)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = Bs(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: cF,
            activePlugins: oF.map((FF => null == FF ? void 0 : FF.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(FF, cF) {
          return this.Vt(FF, cF)
        }
      };
      ss.__PosthogExtensions__ = ss.__PosthogExtensions__ || {}, ss.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: FF => ({
          name: "rrweb/console@1",
          observer: WK,
          options: FF
        }),
        getRecordNetworkPlugin: FF => ({
          name: "rrweb/network@1",
          observer: yA,
          options: FF
        })
      }, ss.__PosthogExtensions__.rrweb = {
        record: dK,
        version: "v2",
        wasMaxDepthReached: () => cI,
        resetMaxDepthState() {
          cI = !1, FI = !1
        },
        getLastSnapshotCost: () => HF,
        getMutationCost: () => KF({}, nF),
        getDeferredStylesheetStats: () => KF({}, ZF),
        getDiscardedDurationSamples: () => aF,
        getObserverInitFailures: () => wI.size ? Array.from(wI) : void 0,
        resetSnapshotCostState() {
          dF = 0, XF = 0, yF = 0, xF = 0, aF = 0, lF = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, HF = null, OF = null, UF = [], hF = 0, mF = 0, nF = {
            slowestBatchMs: 0
          }, ZF = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, ss.__PosthogExtensions__.initSessionRecording = (FF, cF) => new ab(FF, cF)
    }()
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);